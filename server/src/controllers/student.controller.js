import { User, Student, Plan, Subscription, Enrollment, Course, Teacher } from "../models/index.js";
import { Op, literal } from "sequelize";

// Get All Plans
export const getPlans = async (req, res) => {
    try {
        const plans = await Plan.findAll({
            order: [['price', 'ASC']],
            raw: true,
        });
        res.json(plans);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Subscribe to Plan
export const subscribe = async (req, res) => {
    try {
        const { plan_id } = req.body;

        // Check student profile
        let student = await Student.findOne({ where: { user_id: req.user.id } });
        if (!student) {
            // Auto-create student profile if missing
            const user = await User.findByPk(req.user.id);
            student = await Student.create({ user_id: req.user.id, name: user.email });
        }
        const studentId = student.id;

        const plan = await Plan.findByPk(plan_id);
        if (!plan) return res.status(404).json({ message: "Plan not found" });

        // Deactivate old active subscriptions
        await Subscription.update(
            { status: 'cancelled' },
            { where: { student_id: studentId, status: 'active' } }
        );

        // Create new subscription
        const newSub = await Subscription.create({
            student_id: studentId,
            plan_id: plan_id,
            remaining_quota: plan.course_quota,
            status: 'active',
            end_date: literal("NOW() + INTERVAL '30 days'"),
        });

        // Notify Admin
        const io = req.io;
        if (io) {
            const studentName = student.name || "Student";
            io.to("admin").emit("notification", {
                message: `New subscription: ${studentName} subscribed to ${plan.name}`,
                type: "success"
            });
        }

        // Refetch to get proper end_date
        const result = await Subscription.findByPk(newSub.id, { raw: true });
        res.status(201).json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Enroll in Course
export const enroll = async (req, res) => {
    try {
        const { course_id } = req.body;

        const student = await Student.findOne({ where: { user_id: req.user.id } });
        if (!student) return res.status(404).json({ message: "Student profile needed" });
        const studentId = student.id;

        // Check active subscription and quota
        const subscription = await Subscription.findOne({
            where: {
                student_id: studentId,
                status: 'active',
                end_date: { [Op.gt]: new Date() },
            },
        });

        if (!subscription) {
            return res.status(403).json({ message: "No active subscription" });
        }

        if (subscription.remaining_quota <= 0) {
            return res.status(403).json({ message: "Course quota exceeded" });
        }

        // Check if already enrolled
        const existing = await Enrollment.findOne({
            where: { student_id: studentId, course_id },
        });
        if (existing) {
            return res.status(400).json({ message: "Already enrolled" });
        }

        // Deduct quota
        await Subscription.update(
            { remaining_quota: subscription.remaining_quota - 1 },
            { where: { id: subscription.id } }
        );

        // Create enrollment
        const enrollment = await Enrollment.create({
            student_id: studentId,
            course_id,
            status: 'pending',
        });

        // Fetch course details for notification
        const course = await Course.findByPk(course_id);
        const studentName = student.name;

        // Emit notification to Teacher and Admin
        const io = req.io;
        if (io) {
            io.to(`teacher_${course.teacher_id}`).emit("notification", {
                message: `New enrollment request from ${studentName} for course ${course.title}`,
                type: "info"
            });
            io.to("admin").emit("notification", {
                message: `New enrollment request: ${studentName} -> ${course.title}`,
                type: "info"
            });
        }

        res.status(201).json(enrollment.toJSON());

    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

// Get My Enrollments (Student View)
export const getStudentEnrollments = async (req, res) => {
    try {
        const student = await Student.findOne({ where: { user_id: req.user.id } });
        if (!student) return res.json([]);
        const studentId = student.id;

        const enrollments = await Enrollment.findAll({
            where: { student_id: studentId },
            include: [
                {
                    model: Course,
                    attributes: ['title', 'description', 'image_url'],
                    include: [{
                        model: Teacher,
                        attributes: ['name'],
                    }],
                },
            ],
            raw: true,
            nest: true,
        });

        // Flatten to match original format
        const result = enrollments.map(e => ({
            id: e.id,
            student_id: e.student_id,
            course_id: e.course_id,
            status: e.status,
            enrolled_at: e.enrolled_at,
            title: e.course?.title || null,
            description: e.course?.description || null,
            image_url: e.course?.image_url || null,
            teacher_name: e.course?.teacher?.name || null,
        }));

        res.json(result);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};

export const getStudentStats = async (req, res) => {
    try {
        const student = await Student.findOne({ where: { user_id: req.user.id } });
        if (!student) return res.json({ quota: 0 });
        const studentId = student.id;

        const subscription = await Subscription.findOne({
            where: { student_id: studentId, status: 'active' },
            include: [{
                model: Plan,
                attributes: ['name'],
            }],
            raw: true,
            nest: true,
        });

        let result = null;
        if (subscription) {
            result = {
                remaining_quota: subscription.remaining_quota,
                plan_name: subscription.plan?.name || null,
            };
        }

        res.json({
            subscription: result
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server error" });
    }
};
