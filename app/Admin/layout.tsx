"use client";
import { ReactNode, useState } from "react";
import Link from "next/link";
interface AdminLayoutProps{
    children:ReactNode
}
export default function AdminLayout({ children }:AdminLayoutProps) {
  const [bgColor, setBgColor] = useState("white");

  return (
    <div  style={{ backgroundColor: bgColor, minHeight: "100vh", display: "flex" }}>
      <aside
        style={{
          width: "220px",
          padding: "20px",
          borderRight: "1px solid #ccc",
          background: "#f7f7f7",
        }}
      >
        <h2 className="text-black text-lg">Admin Sidebar</h2>

        <nav className="mt-5 mb-5">
          <ul >
            <li className="border p-1 rounded-md text-black text-center hover:bg-red-500 hover:text-white"><Link href="/User">Go to User</Link></li>
          </ul>
        </nav>

        <div className="flex flex-col gap-3 *:cursor-pointer *:rounded-lg text-black">
          <h4 className="font-bold">Change Background :</h4>
          <button className="bg-red-400 text-white" onClick={() => setBgColor("red")}>Red</button>
          <button className="bg-green-400 text-white" onClick={() => setBgColor("green")}>Green</button>
          <button className="bg-blue-400 text-white" onClick={() => setBgColor("blue")}>Blue</button>
          <button className="bg-black text-white" onClick={() => setBgColor("black")}>Black</button>
          <button className="border p-1" onClick={() => setBgColor("white")}>Reset</button>
        </div>
      </aside>

      <main style={{ flex: 1, padding: "20px" }}>
        {children}
      </main>
    </div>
  );
}