"use client";
import { useState } from "react";

export default function Sidebar({ setPage }) {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <>
      <button
        className="p-2 bg-gray-800 text-white fixed top-4 left-4 z-50 md:hidden"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? "←" : "☰"}
      </button>
      <div
        className={`h-screen w-64 bg-gray-800 text-white transform ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        } ${
            isOpen ? "fixed-block" : "fixed"
        } transition-transform md:translate-x-0`}
      >
        <div className="pt-7 p-4 text-lg font-bold text-center cursor-pointer" onClick={() => setPage(0)}>Absensi</div>
        <ul className="mt-4">
          <li className="p-2 hover:bg-gray-700 cursor-pointer" onClick={() => setPage(1)}>Dashboard</li>
          <li className="p-2 hover:bg-gray-700 cursor-pointer" onClick={() => setPage(2)}>Absensi</li>
          <li className="p-2 hover:bg-gray-700 cursor-pointer" onClick={() => setPage(3)}>Services</li>
          <li className="p-2 hover:bg-gray-700 cursor-pointer" onClick={() => setPage(4)}>Contact</li>
        </ul>
      </div>
    </>
  );
}