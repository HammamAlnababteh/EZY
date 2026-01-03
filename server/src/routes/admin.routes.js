import express from "express";
import { verifyToken, authorizeRoles } from "../middlewares/auth.middleware.js";
import {
    getStats,
    getTeachers,
    addTeacher,
    deleteTeacher,
    getAllCourses,
    getAllEnrollments
} from "../controllers/admin.controller.js";

const router = express.Router();

// All routes require Admin role
router.use(verifyToken, authorizeRoles("admin"));

router.get("/stats", getStats);
router.get("/teachers", getTeachers);
router.post("/teachers", addTeacher);
router.delete("/teachers/:id", deleteTeacher);
router.get("/courses", getAllCourses);
router.get("/enrollments", getAllEnrollments);

export default router;
