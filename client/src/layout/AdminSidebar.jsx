import React from "react";
import { NavLink } from "react-router-dom";

export default function AdminSidebar() {
    const links = [
        { name: "Dashboard", path: "/admin/dashboard" },
        { name: "Teachers", path: "/admin/teachers" },
        { name: "Plans", path: "/admin/plans" },
        { name: "Courses", path: "/admin/courses" },
    ];

    return (
        <aside className="w-64 bg-[#5A7184] min-h-screen p-6 text-white">
            {links.map((link) => (
                <NavLink
                    key={link.name}
                    to={link.path}
                    className={({ isActive }) =>
                        `block py-3 px-4 rounded mb-2 ${isActive ? "bg-[#F98149] text-white" : "hover:bg-[#003F7D]"
                        }`
                    }
                >
                    {link.name}
                </NavLink>
            ))}
        </aside>
    );
}
