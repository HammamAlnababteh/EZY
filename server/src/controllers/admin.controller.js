import { User, Teacher, Student, Course, Plan, Subscription, Enrollment } from "../models/index.js";
import bcrypt from "bcrypt";
import sequelize from "../config/sequelize.js";
import { fn, col, literal } from "sequelize";

// Get Global Stats
export const getStats = async (req, res) => {
    try {
        const studentCount = await User.count({ where: { role: 'student' } });
        const teacherCount = await User.count({ where: { role: 'teacher' } });
        const courseCount = await Course.count();

        // Plans overview (count subscriptions per plan)
        const plansStats = await Plan.findAll({
            attributes: [
                'name',
                [fn('COUNT', col('subscriptions.id')), 'count']
            ],
            include: [{
                model: Subscription,
                attributes: [],
            }],
            group: ['plans.id'],
            raw: true,
        });

        res.json({
            students: parseInt(studentCount),
            teachers: parseInt(teacherCount),
            courses: parseInt(courseCount),
            plans: plansStats
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Manage Teachers
export const getTeachers = async (req, res) => {
    try {
        const teachers = await Teacher.findAll({
            include: [{
                model: User,
                attributes: ['email'],
            }],
            raw: true,
            nest: true,
        });

        // Flatten the response to match original format
        const result = teachers.map(t => ({
            id: t.id,
            user_id: t.user_id,
            name: t.name,
            bio: t.bio,
            phone: t.phone,
            created_at: t.created_at,
            email: t.user.email,
        }));

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

export const addTeacher = async (req, res) => {
    try {
        const { email, password, name, bio, phone } = req.body;

        // 1. Create User
        const hashedPassword = await bcrypt.hash(password, 10);
        const newUser = await User.create({
            email,
            password: hashedPassword,
            role: 'teacher',
        });

        // 2. Create Teacher Profile
        const newTeacher = await Teacher.create({
            user_id: newUser.id,
            name,
            bio,
            phone,
        });

        // Auto-assign orphaned courses to this new teacher
        await Course.update(
            { teacher_id: newTeacher.id },
            { where: { teacher_id: null } }
        );

        res.status(201).json({ message: "Teacher added", teacher: newTeacher.toJSON() });
    } catch (err) {
        console.error(err);
        if (err.name === 'SequelizeUniqueConstraintError') {
            return res.status(400).json({ message: "Email already exists" });
        }
        res.status(500).json({ message: "Server error" });
    }
};

export const deleteTeacher = async (req, res) => {
    try {
        const { id } = req.params; // teacher id

        // Get user_id first
        const teacher = await Teacher.findByPk(id);
        if (!teacher) return res.status(404).json({ message: "Teacher not found" });

        const userId = teacher.user_id;

        // Cascading delete should handle teachers table
        await User.destroy({ where: { id: userId } });

        res.json({ message: "Teacher deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Manage Courses (Admin View)
export const getAllCourses = async (req, res) => {
    try {
        const courses = await Course.findAll({
            include: [{
                model: Teacher,
                attributes: ['name'],
            }],
            order: [['created_at', 'DESC']],
            raw: true,
            nest: true,
        });

        // Flatten to match original format
        const result = courses.map(c => ({
            ...c,
            teacher_name: c.teacher?.name || null,
            teacher: undefined,
        }));

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Get Student Enrollments
export const getAllEnrollments = async (req, res) => {
    try {
        const enrollments = await Enrollment.findAll({
            include: [
                {
                    model: Student,
                    attributes: ['name'],
                },
                {
                    model: Course,
                    attributes: ['title'],
                },
            ],
            order: [['enrolled_at', 'DESC']],
            raw: true,
            nest: true,
        });

        // Flatten to match original format
        const result = enrollments.map(e => ({
            id: e.id,
            student_id: e.student_id,
            course_id: e.course_id,
            status: e.status,
            enrolled_at: e.enrolled_at,
            student_name: e.student?.name || null,
            course_title: e.course?.title || null,
        }));

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
