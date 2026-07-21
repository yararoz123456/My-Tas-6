"use client";
import { useState } from "react";
import Link from "next/link";

export default function UserLayout({ children }) {
  const [bgColor, setBgColor] = useState("white");

  return (
    <div className="min-h-screen" style={{ backgroundColor: bgColor }}>
      
      {/* Navbar */}
      <nav className="flex items-center justify-between px-6 py-4 border-b bg-gray-100">
        
        {/* Title */}
        <h2 className="text-xl font-semibold text-black">User Navbar</h2>

        {/* Navigation Links */}
        <div className="flex gap-4">
         
          <Link href="/Admin" className="text-black border p-2 hover:bg-red-400 hover:text-white border-gray-300">
            Go to Admin
          </Link>
        </div>

        {/* Color Buttons */}
        <div className="flex gap-2 *:cursor-pointer">
          <button
            onClick={() => setBgColor("red")}
            className="px-3 py-1 bg-red-500 text-white rounded"
          >
            Red
          </button>

          <button
            onClick={() => setBgColor("green")}
            className="px-3 py-1 bg-green-500 text-white rounded"
          >
            Green
          </button>

          <button
            onClick={() => setBgColor("blue")}
            className="px-3 py-1 bg-blue-500 text-white rounded"
          >
            Blue
          </button>

          <button
            onClick={() => setBgColor("black")}
            className="px-3 py-1 bg-black text-white rounded"
          >
            Black
          </button>

          <button
            onClick={() => setBgColor("white")}
            className="px-3 py-1 bg-gray-300 text-black rounded"
          >
            Reset
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-6">
        {children}
      </main>
    </div>
  );
}
