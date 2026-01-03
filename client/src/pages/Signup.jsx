import React from "react";
import { Link } from "react-router-dom";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaApple } from "react-icons/fa";
import hero from "../assets/hero.png";
import Swal from "sweetalert2";


export default function Signup() {
    const handleSubmit = async (e) => {
        e.preventDefault();
        const email = e.target[0].value;
        const password = e.target[1].value;
        const confirmPassword = e.target[2].value;
        // Radio buttons are indices 3 and 4 in the form elements list? 
        // Better to use querySelector or state.
        // Or find the checked one.
        const role = document.querySelector('input[name="role"]:checked').value;

        if (password !== confirmPassword) {
            Swal.fire({
                icon: 'error',
                title: 'Oops...',
                text: 'Passwords do not match'
            });
            return;
        }

        try {
            const res = await fetch("http://localhost:5000/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password, role })
            });

            const data = await res.json();

            if (res.ok) {
                Swal.fire({
                    icon: 'success',
                    title: 'Account Created!',
                    text: 'Your account has been created successfully',
                    showConfirmButton: false,
                    timer: 2000
                });
                setTimeout(() => {
                    window.location.href = "/login";
                }, 2000);
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Registration Failed',
                    text: data.error || 'Please try again'
                });
            }
        } catch (err) {
            console.error(err);
            Swal.fire({
                icon: 'error',
                title: 'Server Error',
                text: 'Something went wrong on the server'
            });
        }
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
            <div className="flex flex-col md:flex-row max-w-6xl w-full gap-12 items-center mb-16">

                {/* Registration form container with custom styles */}
                <div
                    className="md:w-1/2 p-6"
                    style={{
                        width: '558px',
                        height: '660px',  // صغرته أكثر
                        borderRadius: '43px',
                        background: 'rgba(253, 253, 253, 1)',
                        boxShadow: '3px 4px 7px 6px rgba(0, 0, 0, 0.09)',
                        opacity: 1
                    }}
                >
                    <h1 className="font-semibold text-3xl mb-6 text-center">
                        <span style={{ color: "#003F7D" }}>Create</span>
                        <span className="text-orange-500"> Account</span>
                    </h1>

                    <form className="space-y-4" onSubmit={handleSubmit}>

                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            className="w-full p-3 border-b-2 border-gray-300 bg-white text-gray-700 focus:outline-none focus:border-gray-700"
                        />

                        <input
                            type="password"
                            placeholder="Password"
                            required
                            className="w-full p-3 border-b-2 border-gray-300 bg-white text-gray-700 focus:outline-none focus:border-gray-700"
                        />

                        <input
                            type="password"
                            placeholder="Confirm Password"
                            required
                            className="w-full p-3 border-b-2 border-gray-300 bg-white text-gray-700 focus:outline-none focus:border-gray-700"
                        />


                        <div className="flex gap-4 mb-4">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="role"
                                    value="student"
                                    defaultChecked
                                    className="w-4 h-4 text-[#003F7D] border-gray-300 focus:ring-[#003F7D]"
                                />
                                <span className="text-gray-700">Student</span>
                            </label>
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input
                                    type="radio"
                                    name="role"
                                    value="teacher"
                                    className="w-4 h-4 text-[#003F7D] border-gray-300 focus:ring-[#003F7D]"
                                />
                                <span className="text-gray-700">Teacher</span>
                            </label>
                        </div>

                        <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" className="w-4 h-4 text-indigo-600 border-gray-300 rounded" />
                            <span className="text-gray-500">Remember Me</span>
                        </label>

                        <button
                            type="submit"
                            className="mt-2 px-6 py-2.5 bg-[#003F7D] text-white font-medium rounded-md hover:bg-[#002F5A] focus:outline-none focus:ring-2 focus:ring-[#003F7D] w-full"
                        >
                            Create Account
                        </button>
                    </form>

                    <p className="text-gray-400 text-sm mt-4 text-center">
                        Already have an account? <Link className="text-orange-500 hover:text-orange-400" to="/login">Login Here</Link>
                    </p>

                    <div className="flex items-center my-6">
                        <hr className="flex-1 border-t border-gray-300" />
                        <span className="mx-2 text-gray-500">or</span>
                        <hr className="flex-1 border-t border-gray-300" />
                    </div>

                    <div className="flex justify-center gap-4 mt-6">
                        <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition">
                            <FcGoogle className="w-5 h-5" />
                            <span className="text-gray-700 font-medium">Sign In</span>
                        </button>

                        <button className="flex items-center gap-2 px-4 py-2 bg-blue-600 border border-blue-600 rounded-md hover:bg-blue-700 transition">
                            <FaFacebookF className="w-5 h-5 text-white" />
                            <span className="text-white font-medium">Sign In</span>
                        </button>

                        <button className="flex items-center gap-2 px-4 py-2 bg-black border border-black rounded-md hover:bg-gray-800 transition">
                            <FaApple className="w-5 h-5 text-white" />
                            <span className="text-white font-medium">Sign In</span>
                        </button>
                    </div>

                    <p className="text-gray-400 text-xs mt-6 text-center">
                        By continuing, you agree to the{" "}
                        <Link className="text-orange-500 hover:text-orange-400">Terms of<br /> Service</Link> and{" "}
                        <Link className="text-orange-500 hover:text-orange-400">Privacy Policy</Link>
                    </p>
                </div>

                <img
                    src={hero}
                    alt="Hero illustration"
                    className="md:w-1/2 max-w-full max-h-[400px] object-contain"
                />
            </div>
        </div>
    );
}