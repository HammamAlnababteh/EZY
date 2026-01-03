import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function MyPlan() {
    const { user } = useAuth();
    const [subscription, setSubscription] = useState(null);
    const [enrollments, setEnrollments] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const token = localStorage.getItem("token");
                const headers = { Authorization: `Bearer ${token}` };

                // Fetch stats (subscription)
                const statsRes = await fetch("http://localhost:5000/api/student/stats", { headers });
                const statsData = await statsRes.json();

                // Fetch enrollments
                const enrollRes = await fetch("http://localhost:5000/api/student/my-enrollments", { headers });
                const enrollData = await enrollRes.json();

                if (statsRes.ok) setSubscription(statsData.subscription);
                if (enrollRes.ok) setEnrollments(enrollData);

            } catch (error) {
                console.error("Error fetching plan data:", error);
            } finally {
                setLoading(false);
            }
        };

        if (user) {
            fetchData();
        }
    }, [user]);

    if (loading) return <div className="text-center mt-20">Loading...</div>;

    if (!subscription) {
        return (
            <div className="text-center mt-20 mb-20 px-6">
                <h2 className="text-2xl font-bold mb-4">No Active Plan</h2>
                <p className="text-gray-600 mb-6">You are not subscribed to any plan yet.</p>
                <Link to="/pricing" className="bg-orange-500 text-white px-6 py-3 rounded-xl hover:bg-orange-600 transition">
                    View Pricing
                </Link>
            </div>
        );
    }

    return (
        <div className="bg-slate-50 min-h-screen pb-20">
            {/* Header */}
            <div className="bg-white px-6 pt-16 pb-8 border-b border-gray-200">
                <div className="max-w-6xl mx-auto">
                    <h1 className="text-4xl font-bold text-[#003F7D]">My <span className="text-orange-500">Plan</span></h1>
                    <p className="text-gray-500 mt-2">Manage your subscription and courses.</p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-6 mt-8 grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Plan Details Card */}
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-fit">
                    <h3 className="text-xl font-bold text-gray-800 mb-4">Subscription Details</h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                            <span className="text-gray-500">Plan Name</span>
                            <span className="font-semibold text-[#003F7D]">{subscription.plan_name}</span>
                        </div>
                        <div className="flex justify-between items-center pb-2 border-b border-gray-100">
                            <span className="text-gray-500">Remaining Courses</span>
                            <span className="font-bold text-orange-500 text-xl">{subscription.remaining_quota}</span>
                        </div>
                        {/* Add more details if available like end_date */}
                    </div>
                </div>

                {/* Enrollments List */}
                <div className="md:col-span-2 space-y-6">
                    <h3 className="text-xl font-bold text-gray-800">My Courses</h3>

                    {enrollments.length === 0 ? (
                        <div className="text-center py-10 bg-white rounded-2xl border border-dashed border-gray-300">
                            <p className="text-gray-500 mb-4">You haven't added any courses yet.</p>
                            <Link to="/courses" className="text-orange-500 hover:underline">Browse Courses</Link>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 gap-4">
                            {enrollments.map((enrollment) => (
                                <div key={enrollment.course_id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-4">
                                    <img
                                        src={enrollment.image_url}
                                        alt={enrollment.title}
                                        className="w-20 h-20 object-contain rounded-lg bg-gray-50"
                                    />
                                    <div className="flex-1 text-center sm:text-left">
                                        <h4 className="font-bold text-gray-800">{enrollment.title}</h4>
                                        <p className="text-sm text-gray-500 line-clamp-2">{enrollment.description}</p>
                                    </div>
                                    <div className="flex flex-col items-center gap-2 min-w-[100px]">
                                        <span className={`px-3 py-1 rounded-full text-xs font-medium 
                                            ${enrollment.status === 'approved' ? 'bg-green-100 text-green-600' :
                                                enrollment.status === 'rejected' ? 'bg-red-100 text-red-600' :
                                                    'bg-yellow-100 text-yellow-600'}`}>
                                            {enrollment.status.charAt(0).toUpperCase() + enrollment.status.slice(1)}
                                        </span>
                                        {enrollment.status === 'approved' && (
                                            <button className="text-sm text-[#003F7D] hover:underline">
                                                Access Content
                                            </button>
                                        )}
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
