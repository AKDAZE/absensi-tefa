"use client";
import { useState } from "react";
import Image from "next/image";
import Sidebar from "./sidebar/sidebar"
import Content from "./content";

export default function Home() {
  const [isPage, setPage] = useState(0);
  return(
    <div className="h-max flex w-max">
      <Sidebar setPage={setPage}/>
      <div>
        <Content isPage={isPage}/>
      </div>
    </div>
  );
}
