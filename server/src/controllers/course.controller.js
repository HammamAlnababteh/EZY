import pool from "../config/db.js";

export const getAllCourses = async (req, res) => {
    try {
        // Fetch all published courses
        // Also fetch status? The UI shows "Opened", "Coming Soon", "Archived".
        // The DB has mapped constraints.
        const result = await pool.query("SELECT * FROM courses ORDER BY popularity DESC, created_at DESC");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
