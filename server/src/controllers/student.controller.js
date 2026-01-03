import pool from "../config/db.js";

// Get All Plans
export const getPlans = async (req, res) => {
    try {
        const plans = await pool.query("SELECT * FROM plans ORDER BY price ASC");
        res.json(plans.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Subscribe to Plan
export const subscribe = async (req, res) => {
    try {
        const { plan_id } = req.body;

        // Check student profile
        let studentRes = await pool.query("SELECT id FROM students WHERE user_id = $1", [req.user.id]);
        if (studentRes.rows.length === 0) {
            // Auto-create student profile if missing (optional but good for UX)
            const user = await pool.query("SELECT email FROM users WHERE id = $1", [req.user.id]);
            const newStudent = await pool.query("INSERT INTO students (user_id, name) VALUES ($1, $2) RETURNING id", [req.user.id, user.rows[0].email]);
            studentRes = { rows: [newStudent.rows[0]] };
        }
        const studentId = studentRes.rows[0].id;

        const plan = await pool.query("SELECT * FROM plans WHERE id = $1", [plan_id]);
        if (plan.rows.length === 0) return res.status(404).json({ message: "Plan not found" });
        const planData = plan.rows[0];

        // Create subscription
        // In real app, process payment here.

        // Deactivate old active subscriptions?
        await pool.query("UPDATE subscriptions SET status = 'cancelled' WHERE student_id = $1 AND status = 'active'", [studentId]);

        const newSub = await pool.query(
            `INSERT INTO subscriptions (student_id, plan_id, remaining_quota, status, end_date) 
             VALUES ($1, $2, $3, 'active', NOW() + INTERVAL '30 days') RETURNING *`,
            [studentId, plan_id, planData.course_quota]
        );

        // Notify Admin
        const io = req.io;
        if (io) {
            // Fetch student name
            const studentNameRes = await pool.query("SELECT name FROM students WHERE id = $1", [studentId]);
            const studentName = studentNameRes.rows[0]?.name || "Student";

            io.to("admin").emit("notification", {
                message: `New subscription: ${studentName} subscribed to ${planData.name}`,
                type: "success"
            });
        }

        res.status(201).json(newSub.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Enroll in Course
export const enroll = async (req, res) => {
    try {
        const { course_id } = req.body;

        const studentRes = await pool.query("SELECT id FROM students WHERE user_id = $1", [req.user.id]);
        if (studentRes.rows.length === 0) return res.status(404).json({ message: "Student profile needed" });
        const studentId = studentRes.rows[0].id;

        // Check active subscription and quota
        const sub = await pool.query(
            "SELECT * FROM subscriptions WHERE student_id = $1 AND status = 'active' AND end_date > NOW()",
            [studentId]
        );

        if (sub.rows.length === 0) {
            return res.status(403).json({ message: "No active subscription" });
        }

        const subscription = sub.rows[0];
        if (subscription.remaining_quota <= 0) {
            return res.status(403).json({ message: "Course quota exceeded" });
        }

        // Check if already enrolled
        const existing = await pool.query("SELECT id FROM enrollments WHERE student_id = $1 AND course_id = $2", [studentId, course_id]);
        if (existing.rows.length > 0) {
            return res.status(400).json({ message: "Already enrolled" });
        }

        // Deduct quota
        await pool.query("UPDATE subscriptions SET remaining_quota = remaining_quota - 1 WHERE id = $1", [subscription.id]);

        // Create enrollment
        const enroll = await pool.query(
            "INSERT INTO enrollments (student_id, course_id, status) VALUES ($1, $2, 'pending') RETURNING *",
            [studentId, course_id]
        );

        // Fetch course details to get teacher_id and title for notification
        const courseRes = await pool.query("SELECT title, teacher_id FROM courses WHERE id = $1", [course_id]);
        const course = courseRes.rows[0];

        // Fetch student name
        const studentNameRes = await pool.query("SELECT name FROM students WHERE id = $1", [studentId]);
        const studentName = studentNameRes.rows[0].name;

        // Emit notification to Teacher and Admin
        const io = req.io;
        if (io) {
            // Notify Teacher
            io.to(`teacher_${course.teacher_id}`).emit("notification", {
                message: `New enrollment request from ${studentName} for course ${course.title}`,
                type: "info"
            });
            // Notify Admin
            io.to("admin").emit("notification", {
                message: `New enrollment request: ${studentName} -> ${course.title}`,
                type: "info"
            });
        }

        res.status(201).json(enroll.rows[0]);

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Get My Enrollments (Student View)
export const getStudentEnrollments = async (req, res) => {
    try {
        const studentRes = await pool.query("SELECT id FROM students WHERE user_id = $1", [req.user.id]);
        if (studentRes.rows.length === 0) return res.json([]);
        const studentId = studentRes.rows[0].id;

        const enrollments = await pool.query(`
            SELECT e.*, c.title, c.description, c.image_url, t.name as teacher_name 
            FROM enrollments e 
            JOIN courses c ON e.course_id = c.id 
            LEFT JOIN teachers t ON c.teacher_id = t.id 
            WHERE e.student_id = $1
        `, [studentId]);

        res.json(enrollments.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

export const getStudentStats = async (req, res) => {
    try {
        // Need to get quota info
        const studentRes = await pool.query("SELECT id FROM students WHERE user_id = $1", [req.user.id]);
        if (studentRes.rows.length === 0) return res.json({ quota: 0 });
        const studentId = studentRes.rows[0].id;

        const sub = await pool.query("SELECT remaining_quota, p.name as plan_name FROM subscriptions s JOIN plans p ON s.plan_id = p.id WHERE student_id = $1 AND status = 'active'", [studentId]);

        res.json({
            subscription: sub.rows[0] || null
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
}
