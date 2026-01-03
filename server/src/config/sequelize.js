import { Sequelize } from "sequelize";
import dotenv from "dotenv";

dotenv.config();

const sequelize = new Sequelize(
    process.env.PGDATABASE,
    process.env.PGUSER,
    process.env.PGPASSWORD,
    {
        host: process.env.PGHOST,
        port: Number(process.env.PGPORT),
        dialect: "postgres",
        logging: false, // Set to console.log for debugging
        define: {
            underscored: true, // Use snake_case for columns
            freezeTableName: true, // Don't pluralize table names
        },
    }
);

export const testSequelizeConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log("✅ Sequelize connected to database");
    } catch (error) {
        console.error("❌ Sequelize connection failed:", error.message);
    }
};

export default sequelize;
