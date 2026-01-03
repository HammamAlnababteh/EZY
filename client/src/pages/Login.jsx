import React from "react";
import { Link } from "react-router-dom";
import hero from "../assets/hero.png";
import { FcGoogle } from "react-icons/fc";
import { FaFacebookF, FaApple } from "react-icons/fa";
import Swal from "sweetalert2";


import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const email = e.target[0].value;
        const password = e.target[1].value;

        try {
            const res = await fetch("http://localhost:5000/api/auth/login", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password })
            });

            const data = await res.json();

            if (res.ok) {
                // Update Context
                login(data.user);

                // Save to LocalStorage
                localStorage.setItem("token", data.token);
                localStorage.setItem("user", JSON.stringify(data.user));

                Swal.fire({
                    icon: 'success',
                    title: 'Login Successful!',
                    text: `Welcome back, ${data.user.role || "User"}!`,
                    showConfirmButton: false,
                    timer: 2000,
                    timerProgressBar: true
                });

                setTimeout(() => {
                    if (data.user.role === 'admin') {
                        navigate("/admin");
                    } else if (data.user.role === 'teacher') {
                        navigate("/teacher");
                    } else {
                        navigate("/");
                    }
                }, 2000);
            } else {
                Swal.fire({
                    icon: 'error',
                    title: 'Login Failed',
                    text: data.message || "Invalid email or password"
                });
            }
        } catch (err) {
            console.error(err);
            Swal.fire({
                icon: 'error',
                title: 'Server Error',
                text: 'Something went wrong. Please try again later.'
            });
        }
    };

    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4 py-12">
            <div className="flex flex-col md:flex-row max-w-6xl w-full gap-12 items-center mb-16">

                {/* Login form container with custom styles */}
                <div
                    className="md:w-1/2 p-6"
                    style={{
                        width: '558px',
                        height: '620px',  // صغرته أكثر
                        borderRadius: '43px',
                        background: 'rgba(253, 253, 253, 1)',
                        boxShadow: '3px 4px 7px 6px rgba(0, 0, 0, 0.09)',
                        opacity: 1
                    }}
                >
                    <h1 className="font-semibold text-3xl mb-6 text-[#003F7D] text-center">
                        Log In
                    </h1>

                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            className="w-full p-3 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400"
                        />
                        <input
                            type="password"
                            placeholder="Password"
                            required
                            className="w-full p-3 border border-gray-300 rounded-md bg-white text-gray-700 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:border-gray-400"
                        />

                        <label className="flex items-center gap-2 text-sm">
                            <input type="checkbox" className="w-4 h-4 text-indigo-600 border-gray-300 rounded" />
                            <span className="text-gray-500">Remember Me</span>
                        </label>

                        <button
                            type="submit"
                            className="mt-2 px-6 py-2.5 bg-[#003F7D] text-white font-medium rounded-md hover:bg-[#002F5A] focus:outline-none focus:ring-2 focus:ring-[#003F7D] w-full mx-auto block"
                        >
                            Log In
                        </button>
                    </form>

                    <div className="flex items-center my-6">
                        <hr className="flex-1 border-t border-gray-300" />
                        <span className="mx-2 text-gray-500">or</span>
                        <hr className="flex-1 border-t border-gray-300" />
                    </div>

                    <div className="flex flex-col items-center gap-4">
                        <button className="flex items-center justify-center gap-2 px-6 py-3 border border-gray-300 rounded-md hover:bg-gray-100 transition w-80">
                            <FcGoogle className="w-5 h-5" />
                            <span className="text-gray-700 font-medium">Login With Google</span>
                        </button>

                        <button className="flex items-center justify-center gap-2 px-6 py-3 bg-blue-600 border border-blue-600 rounded-md hover:bg-blue-700 transition w-80">
                            <FaFacebookF className="w-5 h-5 text-white" />
                            <span className="text-white font-medium">Login With Facebook</span>
                        </button>

                        <button className="flex items-center justify-center gap-2 px-6 py-3 bg-black border border-black rounded-md hover:bg-gray-800 transition w-80">
                            <FaApple className="w-5 h-5 text-white" />
                            <span className="text-white font-medium">Login With Apple</span>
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