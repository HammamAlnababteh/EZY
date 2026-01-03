import React from "react";
export default function TeacherNavbar() {
    return (
        <nav className="bg-[#003F7D] text-white px-6 py-4 flex justify-between items-center shadow-md">
            <h1 className="font-bold text-xl">Teacher Panel</h1>
            <button className="bg-[#F98149] px-4 py-1 rounded hover:opacity-90">Logout</button>
        </nav>
    );
}
