import { DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";

const Enrollment = sequelize.define("enrollments", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    course_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    status: {
        type: DataTypes.STRING(50),
        defaultValue: "pending",
        validate: {
            isIn: [["pending", "approved", "rejected"]],
        },
    },
    enrolled_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
}, {
    timestamps: false,
    indexes: [
        {
            unique: true,
            fields: ["student_id", "course_id"],
        },
    ],
});

export default Enrollment;
