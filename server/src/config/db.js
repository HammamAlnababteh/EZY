import pkg from "pg";
import dotenv from "dotenv";

dotenv.config();

const { Pool } = pkg;

const pool = new Pool({
    host: process.env.PGHOST,
    user: process.env.PGUSER,
    password: process.env.PGPASSWORD,
    database: process.env.PGDATABASE,
    port: Number(process.env.PGPORT),
});

export const testDBConnection = async () => {
    try {
        const result = await pool.query("SELECT NOW()");
        console.log("✅ Database connected:", result.rows[0].now);
    } catch (error) {
        console.error("❌ Database connection failed:", error.message);
    }
};

export default pool;
