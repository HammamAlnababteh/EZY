import React from "react";

export default function Table({ columns, data, actions }) {
    return (
        <table className="min-w-full bg-white shadow-md rounded-lg overflow-hidden">
            <thead className="bg-[#003F7D] text-white">
                <tr>
                    {columns.map((col) => (
                        <th key={col} className="py-3 px-4 text-left">{col}</th>
                    ))}
                    {actions && <th className="py-3 px-4">Actions</th>}
                </tr>
            </thead>
            <tbody>
                {data.map((row, idx) => (
                    <tr key={idx} className="border-b">
                        {columns.map((col) => (
                            <td key={col} className="py-3 px-4 text-[#5A7184]">{row[col]}</td>
                        ))}
                        {actions && (
                            <td className="py-3 px-4 space-x-2">
                                {actions.map((act) => (
                                    <button
                                        key={act.name}
                                        className="bg-[#F98149] text-white px-3 py-1 rounded hover:opacity-90"
                                        onClick={() => act.onClick(row)}
                                    >
                                        {act.name}
                                    </button>
                                ))}
                            </td>
                        )}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
