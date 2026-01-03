import express from "express";
import { verifyToken, authorizeRoles } from "../middlewares/auth.middleware.js";
import {
    getMyCourses,
    createCourse,
    deleteCourse,
    getMyEnrollments,
    updateEnrollmentStatus
} from "../controllers/teacher.controller.js";

const router = express.Router();

router.use(verifyToken, authorizeRoles("teacher"));

router.get("/my-courses", getMyCourses);
router.post("/courses", createCourse);
router.delete("/courses/:id", deleteCourse);
router.get("/enrollments", getMyEnrollments);
router.put("/enrollments/:id", updateEnrollmentStatus);

export default router;
