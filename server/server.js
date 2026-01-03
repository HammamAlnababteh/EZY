import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Import Sequelize and models (initializes associations)
import sequelize, { testSequelizeConnection } from "./src/config/sequelize.js";
import "./src/models/index.js";

// Import routes
import authRoutes from "./src/routes/auth.routes.js";
import adminRoutes from "./src/routes/admin.routes.js";
import teacherRoutes from "./src/routes/teacher.routes.js";
import studentRoutes from "./src/routes/student.routes.js";
import courseRoutes from "./src/routes/course.routes.js";


import { createServer } from "http";
import { Server } from "socket.io";

const app = express();
const server = createServer(app);

// Setup Socket.io
const io = new Server(server, {
    cors: {
        origin: ["http://localhost:5173", "http://localhost:3000"], // Allow frontend ports
        methods: ["GET", "POST", "PUT", "DELETE"]
    }
});

// Socket connection logic
io.on("connection", (socket) => {
    // console.log(`User Connected: ${socket.id}`);

    // Join room based on user role/id sent from client
    socket.on("join_room", (data) => {
        // data: { role: 'student'|'teacher'|'admin', id: number }
        if (data.role === 'admin') {
            socket.join('admin');
            // console.log(`Socket ${socket.id} joined admin room`);
        } else if (data.role === 'teacher' && data.id) {
            const room = `teacher_${data.id}`;
            socket.join(room);
            // console.log(`Socket ${socket.id} joined ${room}`);
        } else if (data.role === 'student' && data.id) {
            const room = `student_${data.id}`;
            socket.join(room);
            // console.log(`Socket ${socket.id} joined ${room}`);
        }
    });

    socket.on("disconnect", () => {
        // console.log("User Disconnected", socket.id);
    });
});

app.use(express.json());
app.use(cors());
dotenv.config();

// Make io accessible in routes
app.use((req, res, next) => {
    req.io = io;
    next();
});

// Use routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/teacher", teacherRoutes);
app.use("/api/student", studentRoutes);
app.use("/api/courses", courseRoutes);




// Test Sequelize connection on server start
testSequelizeConnection();



const PORT = process.env.PORT || 5000;
server.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
});
