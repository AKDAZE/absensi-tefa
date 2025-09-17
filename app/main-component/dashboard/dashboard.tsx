"use client";
import Percent from "./presentation/percent-w";
import SumSiswa from "./presentation/total-m";
import Diagram from "./presentation/diag";

export default function Dashboard() {
    return (
        <>
            <div className="flex flex-col lg:flex-row gap-5 p-2">
                <div className="flex-1">
                    <Percent />
                </div>
                <SumSiswa />
            </div>
            <div>
                <Diagram />
            </div>
        </>
    );
}
