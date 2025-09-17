"use client";
import { useState } from "react";
import "./pres.css";

export default function Keterangan(){
    return(
        <>
            <div className="ket rounded-2xl shadow-md">
                <p>total sakit hari ini</p>
            </div>
            <div className="ket rounded-2xl shadow-md">
                <p>total izin hari ini</p>
            </div>
            <div className="ket rounded-2xl shadow-md">
                <p>total Alfa hari ini</p>
            </div>
        </>
    )
}