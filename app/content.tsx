"use client";
import { useState } from "react";
import Dashboard from "./main-component/dashboard/dashboard";
import InpAbsen from "./main-component/absen/inp-absen";

export default function Content({ isPage }: { isPage: number }) {
    return (
      <div className="p-4">
        {isPage === 1 && <Dashboard />}
        {isPage === 2 && <h1><InpAbsen /></h1>}
        {isPage === 3 && <h1>🛠 Services Page</h1>}
        {isPage === 4 && <h1>📞 Contact Page</h1>}
        {isPage === 0 && <h1>👋 Welcome</h1>}
      </div>
    );
  }