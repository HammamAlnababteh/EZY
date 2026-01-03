import React, { useContext, useState, useMemo, useEffect } from "react";
import { FiSearch } from "react-icons/fi";
import CourseCardItem from "../components/CourseCardItem";
import axios from "axios";

export default function Courses() {

    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState("");
    const [filter, setFilter] = useState("All");
    const [sort, setSort] = useState("Popular");

    useEffect(() => {
        const fetchCourses = async () => {
            try {
                const res = await axios.get("http://localhost:5000/api/courses");
                setCourses(res.data);
            } catch (err) {
                console.error("Failed to fetch courses", err);
            } finally {
                setLoading(false);
            }
        };
        fetchCourses();
    }, []);

    // Filter & search courses based on searchQuery, filter, and sort
    const filteredCourses = useMemo(() => {
        return courses
            .filter(course =>
                course.title.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .filter(course => {
                if (filter === "All") return true;
                return course.status === filter; // assumes each course has a status field
            })
            .sort((a, b) => {
                if (sort === "Popular") return b.popularity - a.popularity; // assumes popularity field
                return 0;
            });
    }, [courses, searchQuery, filter, sort]);

    // Pagination Logic
    const [currentPage, setCurrentPage] = useState(1);
    const itemsPerPage = 10;

    // Reset to page 1 whenever filters change
    useEffect(() => {
        setCurrentPage(1);
    }, [searchQuery, filter, sort]);

    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentCourses = filteredCourses.slice(indexOfFirstItem, indexOfLastItem);
    const totalPages = Math.ceil(filteredCourses.length / itemsPerPage);

    return (
        <div className="relative bg-slate-50 min-h-screen">

            {/* ================= WHITE HEADER SECTION ================= */}
            <div id="courses" className="bg-white w-full px-6 pt-16 pb-8">
                {/* Page Title */}
                <h2 className="text-4xl font-bold text-center text-[#003F7D] mb-6">
                    Courses <span className="text-orange-500">List</span>
                </h2>

                {/* Search, Filters, Sort */}
                <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-4">

                    {/* Search Box */}
                    <div className="relative w-full md:w-1/3">
                        <FiSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                        <input
                            type="text"
                            placeholder="Search The Course Here"
                            value={searchQuery}
                            onChange={e => setSearchQuery(e.target.value)}
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-300 focus:outline-none"
                        />
                    </div>

                    {/* Filters Buttons */}
                    <div className="flex gap-4 flex-wrap">
                        {["All", "Opened", "Coming Soon", "Archived"].map(status => (
                            <button
                                key={status}
                                onClick={() => setFilter(status)}
                                className={`px-3 py-1 text-sm font-medium transition ${filter === status
                                    ? "text-orange-500 border-b-2 border-orange-500"
                                    : "text-gray-400 border-b-2 border-transparent hover:text-orange-500"
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>

                    {/* Sort Dropdown */}
                    <div>
                        <select
                            value={sort}
                            onChange={e => setSort(e.target.value)}
                            className="px-3 py-2 rounded-lg border text-gray-400 border-gray-300 focus:outline-none "
                        >
                            <option value="Popular">Sort by: Popular</option>
                            <option value="Newest">Sort by: Newest</option>
                        </select>
                    </div>
                </div>
            </div>

            {/* Spacer */}
            <div className="h-8"></div>

            {/* ================= COURSES GRID ================= */}
            <div className="px-6 pb-32">
                {currentCourses.length === 0 ? (
                    <p className="text-center text-gray-500">No courses found.</p>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {currentCourses.map((course, index) => (
                                <CourseCardItem key={index} course={course} />
                            ))}
                        </div>

                        {/* Pagination Controls */}
                        {totalPages > 1 && (
                            <div className="flex justify-center items-center mt-12 gap-2">
                                {/* Previous Button */}
                                <button
                                    onClick={() => {
                                        setCurrentPage(prev => Math.max(prev - 1, 1));
                                        setTimeout(() => {
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }, 50); // تأخير بسيط ليعمل بعد تحديث الصفحة
                                    }}
                                    disabled={currentPage === 1}
                                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${currentPage === 1
                                        ? "text-gray-300 border-gray-200 cursor-not-allowed"
                                        : "text-gray-600 border-gray-300 hover:bg-gray-50 hover:text-orange-500"
                                        }`}
                                >
                                    Previous
                                </button>

                                {/* Page Numbers */}
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                                    <button
                                        key={page}
                                        onClick={() => {
                                            setCurrentPage(page);
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }}
                                        className={`w-10 h-10 flex items-center justify-center rounded-lg border text-sm font-medium transition ${currentPage === page
                                            ? "bg-orange-500 text-white border-orange-500"
                                            : "text-gray-600 border-gray-300 hover:bg-gray-50 hover:text-orange-500"
                                            }`}
                                    >
                                        {page}
                                    </button>
                                ))}

                                {/* Next Button */}
                                <button
                                    onClick={() => {
                                        setCurrentPage(prev => Math.min(prev + 1, totalPages));
                                        setTimeout(() => {
                                            window.scrollTo({ top: 0, behavior: 'smooth' });
                                        }, 50);
                                    }}
                                    disabled={currentPage === totalPages}
                                    className={`px-4 py-2 rounded-lg border text-sm font-medium transition ${currentPage === totalPages
                                        ? "text-gray-300 border-gray-200 cursor-not-allowed"
                                        : "text-gray-600 border-gray-300 hover:bg-gray-50 hover:text-orange-500"
                                        }`}
                                >
                                    Next
                                </button>
                            </div>
                        )}

                    </>
                )}
            </div>


        </div>
    );
}