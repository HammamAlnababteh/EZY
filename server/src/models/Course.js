import { DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";

const Course = sequelize.define("courses", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    title: {
        type: DataTypes.STRING(255),
        allowNull: false,
    },
    description: {
        type: DataTypes.TEXT,
        allowNull: true,
    },
    price: {
        type: DataTypes.DECIMAL(10, 2),
        defaultValue: 0.00,
    },
    teacher_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    image_url: {
        type: DataTypes.STRING(255),
        allowNull: true,
    },
    category: {
        type: DataTypes.STRING(100),
        allowNull: true,
    },
    status: {
        type: DataTypes.STRING(50),
        defaultValue: "draft",
        validate: {
            isIn: [["draft", "published", "archived"]],
        },
    },
    popularity: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
}, {
    timestamps: false,
});

export default Course;
