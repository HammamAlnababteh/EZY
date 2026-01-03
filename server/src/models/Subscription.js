import { DataTypes } from "sequelize";
import sequelize from "../config/sequelize.js";

const Subscription = sequelize.define("subscriptions", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
    },
    student_id: {
        type: DataTypes.INTEGER,
        allowNull: false,
    },
    plan_id: {
        type: DataTypes.INTEGER,
        allowNull: true,
    },
    remaining_quota: {
        type: DataTypes.INTEGER,
        allowNull: false,
        defaultValue: 0,
    },
    status: {
        type: DataTypes.STRING(50),
        defaultValue: "active",
        validate: {
            isIn: [["active", "expired", "cancelled"]],
        },
    },
    start_date: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
    end_date: {
        type: DataTypes.DATE,
        allowNull: true,
    },
    created_at: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW,
    },
}, {
    timestamps: false,
});

export default Subscription;
