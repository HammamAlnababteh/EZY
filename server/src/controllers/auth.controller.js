import pool from "../config/db.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

/* ================= REGISTER ================= */
export const register = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        const userExists = await pool.query(
            "SELECT id FROM users WHERE email = $1",
            [email]
        );

        if (userExists.rows.length > 0) {
            return res.status(400).json({ message: "User already exists" });
        }

        const allowedRoles = ["admin", "teacher", "student"];
        const userRole = allowedRoles.includes(role) ? role : "student";

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await pool.query(
            `INSERT INTO users (email, password, role)
       VALUES ($1, $2, $3)
       RETURNING id, email, role`,
            [email, hashedPassword, userRole]
        );

        const newUserId = newUser.rows[0].id;

        // Auto-create profile based on role
        if (userRole === 'student') {
            await pool.query("INSERT INTO students (user_id, name) VALUES ($1, $2)", [newUserId, email]);
        } else if (userRole === 'teacher') {
            const tRes = await pool.query("INSERT INTO teachers (user_id, name) VALUES ($1, $2) RETURNING id", [newUserId, email]);
            // Auto-assign orphans
            await pool.query("UPDATE courses SET teacher_id = $1 WHERE teacher_id IS NULL", [tRes.rows[0].id]);
        }

        res.status(201).json({
            message: "User registered successfully",
            user: newUser.rows[0],
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

/* ================= LOGIN ================= */
export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        const result = await pool.query(
            "SELECT * FROM users WHERE email = $1",
            [email]
        );

        if (result.rows.length === 0) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const user = result.rows[0];

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Fetch role specific ID
        let profileId = null;
        if (user.role === 'teacher') {
            const tRes = await pool.query("SELECT id FROM teachers WHERE user_id = $1", [user.id]);
            if (tRes.rows.length > 0) profileId = tRes.rows[0].id;
        } else if (user.role === 'student') {
            const sRes = await pool.query("SELECT id FROM students WHERE user_id = $1", [user.id]);
            if (sRes.rows.length > 0) profileId = sRes.rows[0].id;
        }

        const token = jwt.sign(
            { id: user.id, role: user.role, profileId },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.json({
            token,
            user: {
                id: user.id,
                email: user.email,
                role: user.role,
                profileId // Important for socket room joining
            },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
