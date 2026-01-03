import React from 'react';
import { FaBook, FaUserGraduate } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const TeacherDashboard = () => {
    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Teacher Dashboard</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Link to="/teacher/my-courses" className="bg-white p-6 rounded-lg shadow-md border-l-4 border-amber-500 hover:bg-amber-50 transition-colors">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-gray-500 text-sm font-medium uppercase">Manage Courses</h3>
                            <p className="text-lg font-semibold text-gray-800 mt-1">View & Add Courses</p>
                        </div>
                        <div className="p-3 rounded-full bg-amber-100 text-amber-600 text-2xl">
                            <FaBook />
                        </div>
                    </div>
                </Link>

                <Link to="/teacher/enrollments" className="bg-white p-6 rounded-lg shadow-md border-l-4 border-emerald-500 hover:bg-emerald-50 transition-colors">
                    <div className="flex items-center justify-between">
                        <div>
                            <h3 className="text-gray-500 text-sm font-medium uppercase">Enrollments</h3>
                            <p className="text-lg font-semibold text-gray-800 mt-1">Approve Student Requests</p>
                        </div>
                        <div className="p-3 rounded-full bg-emerald-100 text-emerald-600 text-2xl">
                            <FaUserGraduate />
                        </div>
                    </div>
                </Link>
            </div>

            <div className="bg-indigo-50 border-l-4 border-indigo-500 p-4">
                <p className="text-indigo-700">
                    <strong>Note:</strong> You can create unlimited courses, but they must be approved by students to join.
                </p>
            </div>
        </div>
    );
};

export default TeacherDashboard;
