import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Swal from 'sweetalert2';
import { useAuth } from '../../context/AuthContext';
import { FaCheck, FaTimes } from 'react-icons/fa';

const TeacherEnrollments = () => {
    const [enrollments, setEnrollments] = useState([]);
    const { user } = useAuth();
    const token = user?.token || localStorage.getItem('token');

    const fetchEnrollments = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/teacher/enrollments', {
                headers: { Authorization: `Bearer ${token}` }
            });
            setEnrollments(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    useEffect(() => {
        fetchEnrollments();
    }, []);

    const handleStatusUpdate = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/api/teacher/enrollments/${id}`, { status }, {
                headers: { Authorization: `Bearer ${token}` }
            });
            Swal.fire('Success', `Enrollment ${status}`, 'success');
            fetchEnrollments();
        } catch (err) {
            Swal.fire('Error', 'Failed to update status', 'error');
        }
    };

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Manage Enrollments</h2>
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {enrollments.map((enr) => (
                            <tr key={enr.id}>
                                <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{enr.student_name}</td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500">{enr.course_title}</td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${enr.status === 'approved' ? 'bg-green-100 text-green-800' :
                                        enr.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-red-100 text-red-800'
                                        }`}>
                                        {enr.status}
                                    </span>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-gray-500 text-sm">
                                    {new Date(enr.enrolled_at).toLocaleDateString()}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                    {enr.status === 'pending' && (
                                        <div className="flex justify-end gap-2">
                                            <button
                                                onClick={() => handleStatusUpdate(enr.id, 'approved')}
                                                className="flex items-center gap-1 font-semibold text-green-600 hover:text-green-900 border border-green-600 rounded px-3 py-1 hover:bg-green-50 transition"
                                            >
                                                <FaCheck /> Confirm
                                            </button>
                                            <button
                                                onClick={() => handleStatusUpdate(enr.id, 'rejected')}
                                                className="flex items-center gap-1 font-semibold text-red-600 hover:text-red-900 border border-red-600 rounded px-3 py-1 hover:bg-red-50 transition"
                                            >
                                                <FaTimes /> Reject
                                            </button>
                                        </div>
                                    )}
                                </td>
                            </tr>
                        ))}
                        {enrollments.length === 0 && (
                            <tr>
                                <td colSpan="5" className="px-6 py-4 text-center text-gray-500">No enrollment requests found.</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TeacherEnrollments;
