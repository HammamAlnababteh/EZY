import pool from "../src/config/db.js";

const fix = async () => {
    try {
        console.log("Fixing schema...");

        // 1. Find constraints on 'courses' table associated with 'status' check
        // We look for 'c' (check) constraints on the table.
        const res = await pool.query(`
            SELECT conname 
            FROM pg_constraint 
            WHERE conrelid = 'courses'::regclass AND contype = 'c'
        `);

        for (const row of res.rows) {
            console.log(`Dropping constraint: ${row.conname}`);
            await pool.query(`ALTER TABLE courses DROP CONSTRAINT "${row.conname}"`);
        }

        console.log("Adding new constraint...");
        await pool.query(`
            ALTER TABLE courses 
            ADD CONSTRAINT courses_status_check 
            CHECK (status IN ('draft', 'published', 'archived', 'Opened', 'Coming Soon'))
        `);

        console.log("✅ Schema fixed.");
        process.exit();
    } catch (err) {
        console.error("❌ Fix failed:", err);
        process.exit(1);
    }
};

fix();
