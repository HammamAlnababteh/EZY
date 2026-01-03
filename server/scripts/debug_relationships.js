import pool from "../src/config/db.js";
import fs from "fs";

const debug = async () => {
    try {
        const data = {};

        // console.log("=== USERS ===");
        const users = await pool.query("SELECT id, email, role FROM users");
        data.users = users.rows;

        // console.log("\n=== TEACHERS ===");
        const teachers = await pool.query("SELECT id, user_id, name FROM teachers");
        data.teachers = teachers.rows;

        // console.log("\n=== STUDENTS ===");
        const students = await pool.query("SELECT id, user_id, name FROM students");
        data.students = students.rows;

        // console.log("\n=== COURSES ===");
        const courses = await pool.query("SELECT id, title, teacher_id FROM courses");
        data.courses = courses.rows;

        // console.log("\n=== ENROLLMENTS ===");
        const enrollments = await pool.query("SELECT id, student_id, course_id, status FROM enrollments");
        data.enrollments = enrollments.rows;

        // Check for orphaned courses (teacher_id not in teachers)
        const orphanedCourses = await pool.query(`
            SELECT c.id, c.title, c.teacher_id 
            FROM courses c 
            LEFT JOIN teachers t ON c.teacher_id = t.id 
            WHERE t.id IS NULL
        `);
        data.orphanedCourses = orphanedCourses.rows;

        // Check for broken enrollments
        const brokenEnrollments = await pool.query(`
            SELECT e.id, e.student_id, e.course_id 
            FROM enrollments e
            LEFT JOIN students s ON e.student_id = s.id
            LEFT JOIN courses c ON e.course_id = c.id
            WHERE s.id IS NULL OR c.id IS NULL
        `);
        data.brokenEnrollments = brokenEnrollments.rows;

        fs.writeFileSync("debug_log.json", JSON.stringify(data, null, 2));
        console.log("Debug data written to debug_log.json");

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

debug();
