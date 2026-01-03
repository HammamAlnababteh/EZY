import express from "express";
import { verifyToken, authorizeRoles } from "../middlewares/auth.middleware.js";
import {
    getPlans,
    subscribe,
    enroll,
    getStudentEnrollments,
    getStudentStats
} from "../controllers/student.controller.js";

const router = express.Router();

// Public route to see plans? Or student only? Let's make it public/student.
router.get("/plans", getPlans);

// Protected routes
router.use(verifyToken, authorizeRoles("student"));

router.post("/subscribe", subscribe);
router.post("/enroll", enroll);
router.get("/my-enrollments", getStudentEnrollments);
router.get("/stats", getStudentStats);

export default router;
