import pool from "../config/db.js";
import bcrypt from "bcrypt";

// Get Global Stats
export const getStats = async (req, res) => {
    try {
        const studentCount = await pool.query("SELECT COUNT(*) FROM users WHERE role = 'student'");
        const teacherCount = await pool.query("SELECT COUNT(*) FROM users WHERE role = 'teacher'");
        const courseCount = await pool.query("SELECT COUNT(*) FROM courses");

        // Plans overview (optional: count subscriptions per plan)
        const plansStats = await pool.query(`
            SELECT p.name, COUNT(s.id) as count 
            FROM plans p 
            LEFT JOIN subscriptions s ON p.id = s.plan_id 
            GROUP BY p.id
        `);

        res.json({
            students: parseInt(studentCount.rows[0].count),
            teachers: parseInt(teacherCount.rows[0].count),
            courses: parseInt(courseCount.rows[0].count),
            plans: plansStats.rows
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Manage Teachers
export const getTeachers = async (req, res) => {
    try {
        const teachers = await pool.query(`
            SELECT t.*, u.email 
            FROM teachers t 
            JOIN users u ON t.user_id = u.id
        `);
        res.json(teachers.rows);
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
        const userRes = await pool.query(
            "INSERT INTO users (email, password, role) VALUES ($1, $2, 'teacher') RETURNING id",
            [email, hashedPassword]
        );
        const userId = userRes.rows[0].id;

        // 2. Create Teacher Profile
        const teacherRes = await pool.query(
            "INSERT INTO teachers (user_id, name, bio, phone) VALUES ($1, $2, $3, $4) RETURNING *",
            [userId, name, bio, phone]
        );
        const newTeacherId = teacherRes.rows[0].id;

        // Auto-assign orphaned courses to this new teacher (as requested)
        await pool.query("UPDATE courses SET teacher_id = $1 WHERE teacher_id IS NULL", [newTeacherId]);

        res.status(201).json({ message: "Teacher added", teacher: teacherRes.rows[0] });
    } catch (err) {
        console.error(err);
        if (err.code === '23505') { // Unique violation
            return res.status(400).json({ message: "Email already exists" });
        }
        res.status(500).json({ message: "Server error" });
    }
};

export const deleteTeacher = async (req, res) => {
    try {
        const { id } = req.params; // teacher id
        // Get user_id first
        const teacher = await pool.query("SELECT user_id FROM teachers WHERE id = $1", [id]);
        if (teacher.rows.length === 0) return res.status(404).json({ message: "Teacher not found" });

        const userId = teacher.rows[0].user_id;

        // Cascading delete should handle teachers table if configured, but best to delete user
        await pool.query("DELETE FROM users WHERE id = $1", [userId]);

        res.json({ message: "Teacher deleted successfully" });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Manage Courses (Admin View)
export const getAllCourses = async (req, res) => {
    try {
        const courses = await pool.query(`
            SELECT c.*, t.name as teacher_name 
            FROM courses c 
            LEFT JOIN teachers t ON c.teacher_id = t.id
            ORDER BY c.created_at DESC
        `);
        res.json(courses.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Get Student Enrollments
export const getAllEnrollments = async (req, res) => {
    try {
        const enrollments = await pool.query(`
            SELECT e.*, s.name as student_name, c.title as course_title 
            FROM enrollments e 
            JOIN students s ON e.student_id = s.id 
            JOIN courses c ON e.course_id = c.id
            ORDER BY e.enrolled_at DESC
        `);
        res.json(enrollments.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
