import pool from "../src/config/db.js";
// import axios from "axios"; // Not available

const test = async () => {
    try {
        console.log("Setting up test data...");
        // 1. Orphan a course
        const course = await pool.query("SELECT id FROM courses LIMIT 1");
        if (course.rows.length === 0) {
            console.log("No courses to test with.");
            process.exit(0);
        }
        const courseId = course.rows[0].id;
        await pool.query("UPDATE courses SET teacher_id = NULL WHERE id = $1", [courseId]);
        console.log(`Orphaned Course ID: ${courseId}`);

        // 2. Register a new teacher
        const email = `auto_teacher_${Date.now()}@test.com`;
        const password = "password123";
        console.log(`Registering new teacher: ${email}`);

        try {
            const res = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    email,
                    password,
                    role: "teacher"
                })
            });

            const data = await res.json();

            if (!res.ok) {
                console.error("API Error:", data);
                process.exit(1);
            }

            console.log("Teacher Registered:", data.user.id);
            const teacherUserId = data.user.id;

            // 3. Verify Course assignment
            const tRes = await pool.query("SELECT id FROM teachers WHERE user_id = $1", [teacherUserId]);
            const teacherId = tRes.rows[0].id;

            const cRes = await pool.query("SELECT teacher_id FROM courses WHERE id = $1", [courseId]);
            const newOwner = cRes.rows[0].teacher_id;

            console.log(`Course ${courseId} Owner: ${newOwner}`);
            console.log(`New Teacher ID: ${teacherId}`);

            if (newOwner === teacherId) {
                console.log("SUCCESS: Course automatically assigned to new teacher.");
            } else {
                console.error("FAILURE: Course not assigned.");
            }

        } catch (e) {
            console.error("Fetch Error", e);
        }

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

test();
