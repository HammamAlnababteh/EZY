import pool from "../src/config/db.js";

const listConstraints = async () => {
    try {
        const res = await pool.query(`
            SELECT conname, pg_get_constraintdef(c.oid)
            FROM pg_constraint c 
            JOIN pg_namespace n ON n.oid = c.connamespace
            WHERE conrelid = 'courses'::regclass
        `);
        console.log("Constraints:", res.rows);
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

listConstraints();
