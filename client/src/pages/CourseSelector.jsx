import React from "react";
import useNavigateWithScroll from "../Hooks/useNavigateWithScroll";
import img14 from "../assets/img14.png";

export default function CourseSelector() {
    const navigate = useNavigateWithScroll();

    return (
        <section className="min-h-screen bg-white flex items-center">
            <div className="container mx-auto px-6">

                {/* Center Title */}
                <div className="mb-16 pt-20 text-center">
                    <h3 className="text-[#003F7D] text-4xl md:text-5xl font-bold inline-block mr-2">
                        Choose The
                    </h3>
                    <h2 className="text-orange-500 text-4xl md:text-5xl font-bold inline-block">
                        Course
                    </h2>
                </div>

                {/* Content */}
                <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-12 mb-24">

                    {/* Left Buttons */}
                    <div className="bg-gray-50 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.15)] p-16 min-h-[550px] order-2 md:order-1 flex flex-col items-center relative z-10">
                        <h4 className="text-3xl font-semibold text-[#000000] mb-10 text-center">
                            Okay, let me help you
                        </h4>

                        <div className="flex gap-6 justify-center mt-auto w-full max-w-md">
                            <button
                                type="button"
                                onClick={() => navigate("/courses")}
                                className="flex-1 px-12 py-6 text-2xl font-semibold bg-orange-500 text-white rounded-3xl hover:bg-orange-600 transition shadow-lg"
                            >
                                Discover Course
                            </button>

                            <button
                                type="button"
                                onClick={() => navigate("/suggest-course")}
                                className="flex-1 px-12 py-6 text-2xl font-semibold bg-white text-[#003F7D] border-2 border-[#003F7D] rounded-3xl hover:bg-[#003F7D] hover:text-white transition shadow-lg"
                            >
                                Suggest Course
                            </button>
                        </div>
                    </div>

                    {/* Right Image */}
                    <div className="flex justify-center order-1 md:order-2">
                        <img
                            src={img14}
                            alt="Course selector illustration"
                            className="w-full max-w-md"
                        />
                    </div>

                </div>

            </div>
        </section>
    );
}