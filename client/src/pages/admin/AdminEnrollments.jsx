import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useAuth } from '../../context/AuthContext';

const AdminEnrollments = () => {
    const [enrollments, setEnrollments] = useState([]);
    const { user } = useAuth();
    const token = user?.token || localStorage.getItem('token');

    useEffect(() => {
        const fetchEnrollments = async () => {
            try {
                const res = await axios.get('http://localhost:5000/api/admin/enrollments', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setEnrollments(res.data);
            } catch (err) {
                console.error(err);
            }
        };
        fetchEnrollments();
    }, []);

    return (
        <div>
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Student Enrollments</h2>
            <div className="bg-white rounded-lg shadow overflow-hidden">
                <table className="min-w-full divide-y divide-gray-200">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Student</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Course</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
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
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminEnrollments;
