import pool from "./src/config/db.js";

const inspect = async () => {
    try {
        const res = await pool.query(`
            SELECT column_name, data_type 
            FROM information_schema.columns 
            WHERE table_name = 'courses'
        `);
        console.log("Courses Columns:", res.rows);
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

inspect();
