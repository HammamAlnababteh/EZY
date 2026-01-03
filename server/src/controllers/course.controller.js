import { Course, Teacher } from "../models/index.js";

export const getAllCourses = async (req, res) => {
    try {
        // Fetch all published courses
        const courses = await Course.findAll({
            order: [
                ['popularity', 'DESC'],
                ['created_at', 'DESC'],
            ],
            raw: true,
        });
        res.json(courses);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
