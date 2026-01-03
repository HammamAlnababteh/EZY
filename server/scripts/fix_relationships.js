import pool from "../src/config/db.js";

const fix = async () => {
    try {
        console.log("Starting fix...");

        // 1. Ensure Teacher Profile for User 1 (u@example.com)
        // Check if user 1 exists and is teacher
        const user1 = await pool.query("SELECT * FROM users WHERE id = 1");
        if (user1.rows.length > 0 && user1.rows[0].role === 'teacher') {
            console.log("User 1 is teacher. Checking profile...");
            const teacher1 = await pool.query("SELECT * FROM teachers WHERE user_id = 1");
            let teacherId;
            if (teacher1.rows.length === 0) {
                console.log("Creating teacher profile for User 1...");
                const newTeacher = await pool.query("INSERT INTO teachers (user_id, name) VALUES (1, 'Main Teacher') RETURNING id");
                teacherId = newTeacher.rows[0].id;
                console.log("Created Teacher ID:", teacherId);
            } else {
                teacherId = teacher1.rows[0].id;
                console.log("Teacher ID exists:", teacherId);
            }

            // 2. Assign orphaned courses to this teacher
            console.log("Assigning orphaned courses to Teacher ID:", teacherId);
            const updateRes = await pool.query(`
                UPDATE courses 
                SET teacher_id = $1 
                WHERE teacher_id IS NULL
            `, [teacherId]);
            console.log(`Updated ${updateRes.rowCount} courses.`);
        } else {
            console.log("User 1 is not suitable. Checking User 2...");
            // Check if user 2 exists and is teacher
            const user2 = await pool.query("SELECT * FROM users WHERE id = 2");
            if (user2.rows.length > 0 && user2.rows[0].role === 'teacher') {
                const teacher2 = await pool.query("SELECT * FROM teachers WHERE user_id = 2");
                let teacherId;
                if (teacher2.rows.length === 0) {
                    console.log("Creating teacher profile for User 2...");
                    const newTeacher = await pool.query("INSERT INTO teachers (user_id, name) VALUES (2, 'Second Teacher') RETURNING id");
                    teacherId = newTeacher.rows[0].id;
                } else {
                    teacherId = teacher2.rows[0].id;
                }
                // Assign orphaned courses
                const updateRes = await pool.query(`
                    UPDATE courses 
                    SET teacher_id = $1 
                    WHERE teacher_id IS NULL
                `, [teacherId]);
                console.log(`Updated ${updateRes.rowCount} courses.`);
            }
        }

        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

fix();
