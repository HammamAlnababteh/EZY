import React, { useState } from "react";
import { NavLink, Link, useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { FiUser, FiSettings } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
    const [open, setOpen] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate("/");
        setShowDropdown(false);
    };


    return (
        <nav className="px-5 pt-5 flex justify-between md:justify-around items-center relative pb-4 bg-white text-gray-800">
            {/* Logo */}
            <img
                src={logo}
                alt="Logo"
                className="w-[190px] h-[90px] opacity-100 relative left-[67px]"
            />




            {/* Mobile menu toggle button */}
            <button
                onClick={() => setOpen(!open)}
                className="md:hidden focus:outline-none text-gray-800"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth={2}
                    stroke="currentColor"
                    className="w-8 h-8"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M4 6h16M4 12h16m-7 6h7"
                    />
                </svg>
            </button>

            {/* Desktop menu links */}
            <div className="hidden md:flex space-x-10">
                <NavLink to="/" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold transition' : 'text-gray-500 hover:text-orange-500 transition'}>
                    Home
                </NavLink>
                <NavLink to="/services" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold transition' : 'text-gray-500 hover:text-orange-500 transition'}>
                    Course Selector
                </NavLink>
                <NavLink to="/courses" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold transition' : 'text-gray-500 hover:text-orange-500 transition'}>
                    Courses
                </NavLink>
                <NavLink to="/pricing" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold transition' : 'text-gray-500 hover:text-orange-500 transition'}>
                    Pricing
                </NavLink>
                <NavLink to="/faq" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold transition' : 'text-gray-500 hover:text-orange-500 transition'}>
                    FAQ
                </NavLink>
                <NavLink to="/contact-us" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold transition' : 'text-gray-500 hover:text-orange-500 transition'}>
                    Contact
                </NavLink>
                <NavLink to="/about-us" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold transition' : 'text-gray-500 hover:text-orange-500 transition'}>
                    About Us
                </NavLink>
            </div>

            <div className="hidden md:flex items-center space-x-4">
                {!user ? (
                    <>
                        <Link
                            className="rounded-xl p-3 border-2 border-orange-500 text-orange-500 hover:bg-orange-500 hover:text-white transition"
                            to="/login"
                        >
                            Log in
                        </Link>

                        <Link
                            className="rounded-xl p-3 bg-orange-500 text-white hover:bg-orange-600 transition"
                            to="/signup"
                        >
                            Create Account
                        </Link>
                    </>
                ) : (
                    <div className="flex items-center space-x-4 relative">
                        {/* أيقونة المستخدم */}


                        {/* أيقونة الإعدادات */}
                        <FiSettings
                            size={24}
                            className="text-orange-500 cursor-pointer"
                            onClick={() => setShowDropdown(!showDropdown)}
                        />
                        <FiUser size={24} className="text-orange-500" />

                        {/* Dropdown عند الضغط على الإعدادات */}
                        {showDropdown && (
                            <div className="absolute right-0 top-full mt-2 translate-y-2 bg-white shadow-lg rounded-lg py-2 w-32 z-50">
                                <button
                                    className="w-full text-left px-4 py-2 hover:bg-gray-100"
                                    onClick={handleLogout}
                                >
                                    Log out
                                </button>
                                {user?.role === "student" && (
                                    <Link
                                        to="/my-plan"
                                        className="block w-full text-left px-4 py-2 hover:bg-gray-100"
                                        onClick={() => setShowDropdown(false)}
                                    >
                                        My Plan
                                    </Link>
                                )}
                            </div>

                        )}
                    </div>
                )}
            </div>

            {/* Mobile menu dropdown */}
            {open && (
                <div className="absolute top-full left-0 w-full bg-gray-800 lg:hidden flex flex-col items-center py-5 space-y-6">
                    {/* Mobile menu links */}
                    <NavLink to="/" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold' : 'text-white hover:text-orange-500'}>
                        Home
                    </NavLink>
                    <NavLink to="/services" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold' : 'text-white hover:text-orange-500'}>
                        Course Selector
                    </NavLink>
                    <NavLink to="/courses" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold' : 'text-white hover:text-orange-500'}>
                        Courses
                    </NavLink>
                    <NavLink to="/pricing" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold' : 'text-white hover:text-orange-500'}>
                        Pricing
                    </NavLink>
                    <NavLink to="/faq" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold' : 'text-white hover:text-orange-500'}>
                        FAQ
                    </NavLink>
                    <NavLink to="/contact-us" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold' : 'text-white hover:text-orange-500'}>
                        Contact Us
                    </NavLink>
                    <NavLink to="/about-us" className={({ isActive }) => isActive ? 'text-orange-500 font-semibold' : 'text-white hover:text-orange-500'}>
                        About Us
                    </NavLink>

                    {/* Mobile action buttons */}
                    <Link
                        className="rounded-xl p-3 border-2 border-white text-white hover:bg-white hover:text-black w-3/4 text-center"
                        to="/login"
                    >
                        Log in
                    </Link>
                    <Link
                        className="rounded-xl p-3 bg-orange-500 text-white hover:bg-orange-600 w-3/4 text-center"
                        to="/signup"
                    >
                        Create Account
                    </Link>
                </div>
            )}
        </nav>
    );
}