import { IoCloudDownloadOutline } from "react-icons/io5";
import { SlScreenDesktop } from "react-icons/sl";
import { LuPin } from "react-icons/lu";
import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import axios from "axios";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";


import backgroundImg from "../assets/Courses/group2145.png";
import backgroundImgWhite from "../assets/Courses/Shape.png";

export default function CourseCardItem({ course }) {
    const navigate = useNavigate();
    const { user } = useAuth();

    const handleEnroll = async () => {
        if (!user) {
            Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Please log in to add courses.',
                showConfirmButton: false,
                timer: 1500
            });
            navigate("/login");
            return;
        }

        try {
            // 1. Check if user has a plan (simulated by trying to enroll which checks quota)
            const token = localStorage.getItem("token");
            await axios.post("http://localhost:5000/api/student/enroll",
                { course_id: course.id },
                { headers: { Authorization: `Bearer ${token}` } }
            );
            Swal.fire({
                icon: 'success',
                title: 'Course added to your plan successfully!',
                showConfirmButton: false,
                timer: 1500
            });
            // Optionally trigger a refresh or state update
        } catch (error) {
            console.error(error);
            if (error.response && error.response.data.message) {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: error.response.data.message,
                    showConfirmButton: false,
                    timer: 1500
                });
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Error',
                    text: 'Failed to add course.',
                    showConfirmButton: false,
                    timer: 1500
                });
            }
        }
    };

    const handleDownload = () => {
        // Mock download - for now just alert or window.open
        // In real app, this would be a file URL
        Swal.fire({
            icon: 'success',
            title: `Downloading curriculum for ${course.title}...!`,
            showConfirmButton: false,
            timer: 1500
        });
        // window.open(course.curriculum_url); 
    };

    return (
        <div className="relative flex flex-col items-center">

            {/* Course Image Section */}
            <div className="relative flex items-center justify-center w-full" style={{ height: "300px" }}>
                <div
                    className="absolute"
                    style={{
                        top: 0, left: 0, right: 0, bottom: "-50px",
                        backgroundImage: `url(${backgroundImg})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        opacity: 1,
                        borderTopLeftRadius: "24px",
                        borderTopRightRadius: "24px",
                        borderBottomRightRadius: "1px",
                        borderBottomLeftRadius: "1px",
                    }}
                ></div>

                <img
                    src={course.image_url || course.image} // Handle API vs local data mismatch
                    alt={course.title}
                    className="h-32 w-32 object-contain relative z-10"
                    style={{ marginTop: "-50px" }}
                />
            </div>

            {/* Course Title + Description + Buttons */}
            <div
                className="relative flex flex-col items-center text-center w-11/12 mx-auto"
                style={{
                    marginTop: "-80px",
                    paddingBottom: "24px"
                }}
            >
                <div
                    className="absolute"
                    style={{
                        top: 0, left: 0, right: 0, bottom: 0,
                        backgroundImage: `url(${backgroundImgWhite})`,
                        backgroundSize: "cover",
                        backgroundPosition: "center",
                        opacity: 1,
                        borderRadius: "20px",
                    }}
                ></div>

                <div className="relative z-10 w-full flex flex-col items-center px-6 pt-6">
                    <h3 className="text-2xl font-bold mb-2">{course.title}</h3>
                    <p className="text-sm mb-4 text-gray-600 line-clamp-2">{course.description}</p>

                    <div className="flex justify-center gap-3 mb-4">
                        <button className="flex items-center gap-2 border-2 border-orange-500 px-3 py-2 rounded-2xl text-black text-sm hover:bg-orange-100 transition whitespace-nowrap">
                            <SlScreenDesktop className="text-orange-500 w-4 h-4" />
                            Live Demo
                        </button>

                        <button onClick={handleEnroll}
                            className="flex items-center gap-2 border-2 border-orange-500 px-3 py-2 rounded-2xl text-black text-sm hover:bg-orange-100 transition whitespace-nowrap">
                            <LuPin className="text-orange-500 w-4 h-4" />
                            Add to Plan
                        </button>
                    </div>

                    <div className="flex justify-center">
                        <button
                            onClick={handleDownload}
                            className="flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-6 py-3 rounded-3xl font-medium text-sm transition shadow-md">
                            <IoCloudDownloadOutline className="w-4 h-4" />
                            Download Curriculum
                        </button>
                    </div>
                </div>
            </div>

        </div>
    );
}
