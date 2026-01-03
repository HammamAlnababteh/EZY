import React from "react";

export default function ConfirmButton({ text, onClick }) {
    return (
        <button
            className="bg-[#F98149] text-white px-4 py-2 rounded hover:opacity-90"
            onClick={onClick}
        >
            {text}
        </button>
    );
}
