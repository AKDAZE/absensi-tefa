"use client";
import "./pres.css";
import Keterangan from "./keterangan";

export default function SumSiswa() {
    return (
        <div className="space-y-6">
            {/* Summary cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="sum p-4 rounded-2xl shadow-md">
                    <h2 className="text-lg font-semibold">Total Siswa</h2>
                </div>
                <div className="sum p-4 rounded-2xl shadow-md">
                    <h2 className="text-lg font-semibold">Total Siswa berdasarkan Gender</h2>
                </div>
            </div>

            {/* Keterangan section (always under summary) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                <Keterangan />
            </div>
        </div>
    );
}
