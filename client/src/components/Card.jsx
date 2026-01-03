import React from "react";

export default function Card({ title, value }) {
    return (
        <div className="bg-[#F8EEE7] p-6 rounded-xl shadow-md w-full">
            <h3 className="text-[#003F7D] font-bold text-lg mb-2">{title}</h3>
            <p className="text-[#5A7184] text-2xl font-semibold">{value}</p>
        </div>
    );
}
