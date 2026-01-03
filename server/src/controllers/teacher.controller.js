import pool from "../config/db.js";

// My Courses
export const getMyCourses = async (req, res) => {
    try {
        const teacherRes = await pool.query("SELECT id FROM teachers WHERE user_id = $1", [req.user.id]);
        if (teacherRes.rows.length === 0) return res.status(404).json({ message: "Teacher profile not found" });
        const teacherId = teacherRes.rows[0].id;

        const courses = await pool.query("SELECT * FROM courses WHERE teacher_id = $1 ORDER BY created_at DESC", [teacherId]);
        res.json(courses.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Create Course
export const createCourse = async (req, res) => {
    try {
        const teacherRes = await pool.query("SELECT id FROM teachers WHERE user_id = $1", [req.user.id]);
        if (teacherRes.rows.length === 0) return res.status(404).json({ message: "Teacher behavior error" });
        const teacherId = teacherRes.rows[0].id;

        const { title, description, price, category, image_url } = req.body;

        const result = await pool.query(
            `INSERT INTO courses (title, description, price, teacher_id, category, image_url, status) 
             VALUES ($1, $2, $3, $4, $5, $6, 'published') RETURNING *`,
            [title, description, price, teacherId, category, image_url]
        );

        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Delete Course (Only own)
export const deleteCourse = async (req, res) => {
    try {
        const teacherRes = await pool.query("SELECT id FROM teachers WHERE user_id = $1", [req.user.id]);
        const teacherId = teacherRes.rows[0].id;
        const courseId = req.params.id;

        const result = await pool.query("DELETE FROM courses WHERE id = $1 AND teacher_id = $2 RETURNING *", [courseId, teacherId]);

        if (result.rows.length === 0) {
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
        const teacherRes = await pool.query("SELECT id FROM teachers WHERE user_id = $1", [req.user.id]);
        const teacherId = teacherRes.rows[0].id;

        const enrollments = await pool.query(`
            SELECT e.id, e.status, e.enrolled_at, s.name as student_name, c.title as course_title 
            FROM enrollments e 
            JOIN courses c ON e.course_id = c.id 
            JOIN students s ON e.student_id = s.id 
            WHERE c.teacher_id = $1
            ORDER BY e.enrolled_at DESC
        `, [teacherId]);

        res.json(enrollments.rows);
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
        const teacherRes = await pool.query("SELECT id FROM teachers WHERE user_id = $1", [req.user.id]);
        const teacherId = teacherRes.rows[0].id;

        const enrollment = await pool.query(`
            SELECT e.id 
            FROM enrollments e 
            JOIN courses c ON e.course_id = c.id 
            WHERE e.id = $1 AND c.teacher_id = $2
        `, [id, teacherId]);

        if (enrollment.rows.length === 0) {
            return res.status(404).json({ message: "Enrollment not found or unauthorized" });
        }

        const updated = await pool.query(
            "UPDATE enrollments SET status = $1 WHERE id = $2 RETURNING *",
            [status, id]
        );

        // If rejected, maybe refund quota? The requirement says "The system decreases... when a student enrolls".
        // It prevents enrollment if no quota. If rejected, we should probably give it back.
        // Let's implement refund logic if rejected.
        if (status === 'rejected') {
            // Find student and plan to increment quota
            // For simplicity, we assume quota is consumed on 'enroll' call. If rejected, we add 1 back.
            // We need to find the subscription used? 
            // Logic: Enrollments track usage. If rejected, effectively it shouldn't count.
            // But the plan quota logic is usually "Active Enrollments count" vs "Allowed".
            // Req says: "decreases... from active plan". So we probably store "remaining_quota" in subscription.
            // So if rejected, we should increment remaining_quota.

            const subRes = await pool.query(`
                 SELECT s.id 
                 FROM subscriptions s 
                 JOIN students st ON s.student_id = st.id
                 JOIN enrollments e ON e.student_id = st.id
                 WHERE e.id = $1 AND s.status = 'active'
                 LIMIT 1
             `, [id]);

            if (subRes.rows.length > 0) {
                await pool.query("UPDATE subscriptions SET remaining_quota = remaining_quota + 1 WHERE id = $1", [subRes.rows[0].id]);
            }
        }

        res.json(updated.rows[0]);

        // Emit notification to Student
        const io = req.io;
        if (io) {
            const studentRes = await pool.query("SELECT student_id FROM enrollments WHERE id = $1", [id]);
            const studentId = studentRes.rows[0].student_id;

            const courseRes = await pool.query("SELECT title FROM courses JOIN enrollments ON courses.id = enrollments.course_id WHERE enrollments.id = $1", [id]);
            const courseTitle = courseRes.rows[0].title;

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
