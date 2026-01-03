import pool from "./db.js";

const createRest = async () => {
    try {
        await pool.connect();
        console.log("Database connected for phase 2...");

        // 4. Plans Table
        try {
            await pool.query(`
                CREATE TABLE IF NOT EXISTS plans (
                    id SERIAL PRIMARY KEY,
                    name VARCHAR(100) NOT NULL,
                    price DECIMAL(10, 2) NOT NULL,
                    course_quota INTEGER NOT NULL DEFAULT 0,
                    description TEXT,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            `);
            console.log("✅ Plans table created/checked.");
        } catch (e) {
            console.error("❌ Plans table failed:", e.message);
        }

        // 5. Courses Table
        try {
            await pool.query(`
                CREATE TABLE IF NOT EXISTS courses (
                    id SERIAL PRIMARY KEY,
                    title VARCHAR(255) NOT NULL,
                    description TEXT,
                    price DECIMAL(10, 2) DEFAULT 0.00,
                    teacher_id INTEGER REFERENCES teachers(id) ON DELETE SET NULL,
                    image_url VARCHAR(255),
                    category VARCHAR(100),
                    status VARCHAR(50) DEFAULT 'draft' CHECK (status IN ('draft', 'published', 'archived')),
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            `);
            console.log("✅ Courses table created/checked.");
        } catch (e) {
            console.error("❌ Courses table failed:", e.message);
        }

        // 6. Subscriptions Table
        try {
            await pool.query(`
                CREATE TABLE IF NOT EXISTS subscriptions (
                    id SERIAL PRIMARY KEY,
                    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
                    plan_id INTEGER REFERENCES plans(id) ON DELETE SET NULL,
                    remaining_quota INTEGER NOT NULL DEFAULT 0,
                    status VARCHAR(50) DEFAULT 'active' CHECK (status IN ('active', 'expired', 'cancelled')),
                    start_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    end_date TIMESTAMP,
                    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
                );
            `);
            console.log("✅ Subscriptions table created/checked.");
        } catch (e) {
            console.error("❌ Subscriptions table failed:", e.message);
        }

        // 7. Enrollments Table
        try {
            await pool.query(`
                CREATE TABLE IF NOT EXISTS enrollments (
                    id SERIAL PRIMARY KEY,
                    student_id INTEGER REFERENCES students(id) ON DELETE CASCADE,
                    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE,
                    status VARCHAR(50) DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
                    enrolled_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                    UNIQUE(student_id, course_id)
                );
            `);
            console.log("✅ Enrollments table created/checked.");
        } catch (e) {
            console.error("❌ Enrollments table failed:", e.message);
        }

        console.log("🎉 Phase 2 setup finished.");
        process.exit();
    } catch (err) {
        console.error("❌ Phase 2 failed completely:", err);
        process.exit(1);
    }
};

createRest();
