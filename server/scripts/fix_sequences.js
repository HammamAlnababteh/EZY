import pool from "../src/config/db.js";

const fixSequences = async () => {
    try {
        console.log("Fixing sequences...");

        const tables = ['users', 'courses', 'teachers', 'students', 'plans', 'subscriptions', 'enrollments'];

        for (const table of tables) {
            const query = `SELECT setval(pg_get_serial_sequence('${table}', 'id'), COALESCE(MAX(id), 1) + 1, false) FROM ${table};`;
            try {
                await pool.query(query);
                console.log(`Updated sequence for ${table}`);
            } catch (e) {
                console.log(`Skipping ${table} (maybe no id column or empty):`, e.message);
            }
        }

        console.log("Sequences fixed.");
        process.exit();
    } catch (err) {
        console.error(err);
        process.exit(1);
    }
};

fixSequences();
