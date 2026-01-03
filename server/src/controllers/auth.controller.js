import { User, Teacher, Student, Course } from "../models/index.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

/* ================= REGISTER ================= */
export const register = async (req, res) => {
    try {
        const { email, password, role } = req.body;

        if (!email || !password) {
            return res.status(400).json({ message: "Email and password required" });
        }

        const userExists = await User.findOne({ where: { email } });

        if (userExists) {
            return res.status(400).json({ message: "User already exists" });
        }

        const allowedRoles = ["admin", "teacher", "student"];
        const userRole = allowedRoles.includes(role) ? role : "student";

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await User.create({
            email,
            password: hashedPassword,
            role: userRole,
        });

        // Auto-create profile based on role
        if (userRole === 'student') {
            await Student.create({ user_id: newUser.id, name: email });
        } else if (userRole === 'teacher') {
            const newTeacher = await Teacher.create({ user_id: newUser.id, name: email });
            // Auto-assign orphans
            await Course.update(
                { teacher_id: newTeacher.id },
                { where: { teacher_id: null } }
            );
        }

        res.status(201).json({
            message: "User registered successfully",
            user: {
                id: newUser.id,
                email: newUser.email,
                role: newUser.role,
            },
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

        const user = await User.findOne({ where: { email } });

        if (!user) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid credentials" });
        }

        // Fetch role specific ID
        let profileId = null;
        if (user.role === 'teacher') {
            const teacher = await Teacher.findOne({ where: { user_id: user.id } });
            if (teacher) profileId = teacher.id;
        } else if (user.role === 'student') {
            const student = await Student.findOne({ where: { user_id: user.id } });
            if (student) profileId = student.id;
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
