import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { FaUserGraduate, FaChalkboardTeacher, FaBook, FaMoneyBillWave } from 'react-icons/fa';
import { useAuth } from '../../context/AuthContext';

const AdminDashboard = () => {
    const [stats, setStats] = useState({ students: 0, teachers: 0, courses: 0, plans: [] });
    const { user } = useAuth();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const token = user.token || localStorage.getItem('token'); // Adjust based on AuthContext
                const res = await axios.get('http://localhost:5000/api/admin/stats', {
                    headers: { Authorization: `Bearer ${token}` }
                });
                setStats(res.data);
            } catch (err) {
                console.error("Error fetching stats", err);
            }
        };
        fetchStats();
    }, [user]);

    const StatCard = ({ title, value, icon, color }) => (
        <div className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${color} flex items-center justify-between`}>
            <div>
                <h3 className="text-gray-500 text-sm font-medium uppercase">{title}</h3>
                <p className="text-3xl font-bold text-gray-800 mt-1">{value}</p>
            </div>
            <div className={`p-3 rounded-full ${color.replace('border-', 'bg-').replace('-500', '-100')} text-2xl ${color.replace('border-', 'text-')}`}>
                {icon}
            </div>
        </div>
    );

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-800">Admin Dashboard</h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatCard title="Total Students" value={stats.students} icon={<FaUserGraduate />} color="border-indigo-500" />
                <StatCard title="Total Teachers" value={stats.teachers} icon={<FaChalkboardTeacher />} color="border-emerald-500" />
                <StatCard title="Total Courses" value={stats.courses} icon={<FaBook />} color="border-amber-500" />
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Subscription Plans Overview</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {stats.plans && stats.plans.map((plan, idx) => (
                        <div key={idx} className="border border-gray-200 p-4 rounded-lg">
                            <h4 className="font-semibold text-lg">{plan.name}</h4>
                            <p className="text-gray-500">Active Subscriptions: <span className="font-bold text-gray-800">{plan.count}</span></p>
                        </div>
                    ))}
                    {(!stats.plans || stats.plans.length === 0) && <p>No plans data available.</p>}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
