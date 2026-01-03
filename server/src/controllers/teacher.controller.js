import { Teacher, Course, Enrollment, Student, Subscription } from "../models/index.js";
import { Op } from "sequelize";

// My Courses
export const getMyCourses = async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ where: { user_id: req.user.id } });
        if (!teacher) return res.status(404).json({ message: "Teacher profile not found" });
        const teacherId = teacher.id;

        const courses = await Course.findAll({
            where: { teacher_id: teacherId },
            order: [['created_at', 'DESC']],
            raw: true,
        });
        res.json(courses);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Create Course
export const createCourse = async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ where: { user_id: req.user.id } });
        if (!teacher) return res.status(404).json({ message: "Teacher behavior error" });
        const teacherId = teacher.id;

        const { title, description, price, category, image_url } = req.body;

        const newCourse = await Course.create({
            title,
            description,
            price,
            teacher_id: teacherId,
            category,
            image_url,
            status: 'published',
        });

        res.status(201).json(newCourse.toJSON());
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Delete Course (Only own)
export const deleteCourse = async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ where: { user_id: req.user.id } });
        const teacherId = teacher.id;
        const courseId = req.params.id;

        const result = await Course.destroy({
            where: { id: courseId, teacher_id: teacherId },
        });

        if (result === 0) {
            return res.status(404).json({ message: "Course not found or unauthorized" });
        }

        res.json({ message: "Course deleted" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Get Enrollments for own courses
export const getMyEnrollments = async (req, res) => {
    try {
        const teacher = await Teacher.findOne({ where: { user_id: req.user.id } });
        const teacherId = teacher.id;

        const enrollments = await Enrollment.findAll({
            include: [
                {
                    model: Course,
                    where: { teacher_id: teacherId },
                    attributes: ['title'],
                },
                {
                    model: Student,
                    attributes: ['name'],
                },
            ],
            order: [['enrolled_at', 'DESC']],
            raw: true,
            nest: true,
        });

        // Flatten to match original format
        const result = enrollments.map(e => ({
            id: e.id,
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

// Approve/Reject Enrollment
export const updateEnrollmentStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body; // 'approved' or 'rejected'

        if (!['approved', 'rejected'].includes(status)) {
            return res.status(400).json({ message: "Invalid status" });
        }

        // Verify course belongs to teacher
        const teacher = await Teacher.findOne({ where: { user_id: req.user.id } });
        const teacherId = teacher.id;

        const enrollment = await Enrollment.findOne({
            where: { id },
            include: [{
                model: Course,
                where: { teacher_id: teacherId },
            }],
        });

        if (!enrollment) {
            return res.status(404).json({ message: "Enrollment not found or unauthorized" });
        }

        await enrollment.update({ status });

        // If rejected, refund quota
        if (status === 'rejected') {
            const subscription = await Subscription.findOne({
                include: [{
                    model: Student,
                    required: true,
                    include: [{
                        model: Enrollment,
                        where: { id },
                    }],
                }],
                where: { status: 'active' },
            });

            if (subscription) {
                await subscription.update({
                    remaining_quota: subscription.remaining_quota + 1,
                });
            }
        }

        const updated = await Enrollment.findByPk(id, { raw: true });
        res.json(updated);

        // Emit notification to Student
        const io = req.io;
        if (io) {
            const studentId = enrollment.student_id;
            const course = await Course.findByPk(enrollment.course_id);
            const courseTitle = course.title;

            io.to(`student_${studentId}`).emit("notification", {
                message: `Your enrollment for ${courseTitle} has been ${status}`,
                type: status === 'approved' ? 'success' : 'error'
            });
        }
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
