// Central export for all Sequelize models with associations
import User from "./User.js";
import Teacher from "./Teacher.js";
import Student from "./Student.js";
import Plan from "./Plan.js";
import Course from "./Course.js";
import Subscription from "./Subscription.js";
import Enrollment from "./Enrollment.js";

// ===== ASSOCIATIONS =====

// User <-> Teacher (1:1)
User.hasOne(Teacher, { foreignKey: "user_id", onDelete: "CASCADE" });
Teacher.belongsTo(User, { foreignKey: "user_id" });

// User <-> Student (1:1)
User.hasOne(Student, { foreignKey: "user_id", onDelete: "CASCADE" });
Student.belongsTo(User, { foreignKey: "user_id" });

// Teacher <-> Courses (1:N)
Teacher.hasMany(Course, { foreignKey: "teacher_id", onDelete: "SET NULL" });
Course.belongsTo(Teacher, { foreignKey: "teacher_id" });

// Plan <-> Subscriptions (1:N)
Plan.hasMany(Subscription, { foreignKey: "plan_id", onDelete: "SET NULL" });
Subscription.belongsTo(Plan, { foreignKey: "plan_id" });

// Student <-> Subscriptions (1:N)
Student.hasMany(Subscription, { foreignKey: "student_id", onDelete: "CASCADE" });
Subscription.belongsTo(Student, { foreignKey: "student_id" });

// Student <-> Enrollments (1:N)
Student.hasMany(Enrollment, { foreignKey: "student_id", onDelete: "CASCADE" });
Enrollment.belongsTo(Student, { foreignKey: "student_id" });

// Course <-> Enrollments (1:N)
Course.hasMany(Enrollment, { foreignKey: "course_id", onDelete: "CASCADE" });
Enrollment.belongsTo(Course, { foreignKey: "course_id" });

export {
    User,
    Teacher,
    Student,
    Plan,
    Course,
    Subscription,
    Enrollment,
};
