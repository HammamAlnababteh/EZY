import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

// Contexts
import { CourseProvider } from "./context/CourseContext";
import { AuthProvider } from "./context/AuthContext";

// // Layouts Admin/Teacher
import AdminLayout from "./layout/AdminLayout";
import TeacherLayout from "./layout/TeacherLayout";
import PublicLayout from "./layout/PublicLayout";

// // Pages Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import ManageTeachers from "./pages/admin/ManageTeachers";
import ManageCourses from "./pages/admin/ManageCourses";
import AdminEnrollments from "./pages/admin/AdminEnrollments";

// // Pages Teacher
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import MyCourses from "./pages/teacher/MyCourses";
import AddCourse from "./pages/teacher/AddCourse";
import TeacherEnrollments from "./pages/teacher/TeacherEnrollments";
import PrivateRoute from "./components/PrivateRoute";

// Pages Public
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import RouteScrollHandler from "./components/RouteScrollHandler";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import CourseSelector from "./pages/CourseSelector";
import SuggestCourse from "./pages/SuggestCourse";
import Courses from "./pages/Courses";
import DetailsCourse from "./pages/DetailsCourse";
import Pricing from "./pages/Pricing";
import Faq from "./pages/Faq";
import ContactUs from "./pages/ContactUs";
import AboutUs from "./pages/AboutUs";
import CourseAdmin from "./pages/CourseAdmin";
import MyPlan from "./pages/MyPlan";

import { SocketProvider } from "./context/SocketContext";

function App() {
    return (
        <AuthProvider>
            <SocketProvider>
                <CourseProvider>
                    <div className="flex flex-col min-h-screen">
                        <RouteScrollHandler />

                        <main className="flex-1">
                            <Routes>
                                {/* Public Routes - Wrapped in PublicLayout */}
                                <Route element={<PublicLayout />}>
                                    <Route path="/" element={<Home />} />
                                    <Route path="/services" element={<CourseSelector />} />
                                    <Route path="/suggest-course" element={<SuggestCourse />} />
                                    <Route path="/courses" element={<Courses />} />
                                    <Route path="/details-course" element={<DetailsCourse />} />
                                    <Route path="/pricing" element={<Pricing />} />
                                    <Route path="/faq" element={<Faq />} />
                                    <Route path="/contact-us" element={<ContactUs />} />
                                    <Route path="/about-us" element={<AboutUs />} />
                                    <Route path="/login" element={<Login />} />
                                    <Route path="/signup" element={<Signup />} />
                                    <Route path="/my-plan" element={<MyPlan />} />
                                </Route>

                                {/* Admin Protected Routes */}
                                <Route path="/admin" element={<PrivateRoute allowedRoles={['admin']} />}>
                                    <Route element={<AdminLayout />}>
                                        <Route index element={<AdminDashboard />} />
                                        <Route path="teachers" element={<ManageTeachers />} />
                                        <Route path="courses" element={<ManageCourses />} />
                                        <Route path="enrollments" element={<AdminEnrollments />} />
                                    </Route>
                                </Route>

                                {/* Teacher Protected Routes */}
                                <Route path="/teacher" element={<PrivateRoute allowedRoles={['teacher']} />}>
                                    <Route element={<TeacherLayout />}>
                                        <Route index element={<TeacherDashboard />} />
                                        <Route path="my-courses" element={<MyCourses />} />
                                        <Route path="add-course" element={<AddCourse />} />
                                        <Route path="enrollments" element={<TeacherEnrollments />} />
                                    </Route>
                                </Route>
                            </Routes>
                        </main>
                    </div>
                </CourseProvider>
            </SocketProvider>
        </AuthProvider >
    );
}

export default App;
