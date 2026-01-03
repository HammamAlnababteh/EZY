import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useAuth } from '../../context/AuthContext';
import { FaTrash, FaPlus, FaEye } from 'react-icons/fa';
import { Link } from 'react-router-dom';

const MyCourses = () => {
    const [courses, setCourses] = useState([]);
    const { user } = useAuth();
    const token = user?.token || localStorage.getItem('token');

    const fetchCourses = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/teacher/my-courses', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setCourses(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchCourses();
    }, []);

    const handleDelete = async (id) => {
        const confirmed = await Swal.fire({
            title: 'Are you sure?',
            text: "This will delete the course!",
            icon: 'warning',
            showCancelButton: true,
            confirmButtonColor: '#d33',
            confirmButtonText: 'Yes, delete it!'
        });

        if (confirmed.isConfirmed) {
            try {
                await axios.delete(`http://localhost:5000/api/teacher/courses/${id}`, {
                    headers: { Authorization: `Bearer ${token}` }
                });
                Swal.fire('Deleted!', 'Course has been deleted.', 'success');
                fetchCourses();
            } catch (err) {
                Swal.fire('Error', 'Failed to delete course', 'error');
            }
        }
    };

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold text-gray-800">My Courses</h2>
                <Link
                    to="/teacher/add-course"
                    className="bg-amber-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-amber-700 hover:shadow-lg transition-all"
                >
                    <FaPlus /> create New Course
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {courses.map((course) => (
                    <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
                        <img
                            src={course.image_url || 'https://via.placeholder.com/300x200?text=No+Image'}
                            alt={course.title}
                            className="w-full h-48 object-cover"
                        />
                        <div className="p-4">
                            <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">{course.title}</h3>
                            <div className="flex justify-between items-center text-sm text-gray-600 mb-4">
                                <span className="bg-gray-100 px-2 py-1 rounded">{course.category || 'General'}</span>
                                <span className="font-bold text-indigo-600">${course.price}</span>
                            </div>
                            <div className="flex justify-between">
                                <span className={`px-2 py-1 rounded text-xs font-semibold ${course.status === 'published' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'
                                    }`}>
                                    {course.status}
                                </span>
                                <button onClick={() => handleDelete(course.id)} className="text-red-600 hover:text-red-800">
                                    <FaTrash />
                                </button>
                            </div>
                        </div>
                    </div>
                ))}
                {courses.length === 0 && <p className="text-gray-500">No courses found. Create one!</p>}
            </div>
        </div>
    );
};

export default MyCourses;
