"use client";

import Link from "next/link";

export default function Sidebar() {
  return (
    <div className="w-64 bg-blue-50 shadow-md p-4 h-full">
      <h2 className="font-bold text-lg mb-4 text-blue-700">Menu</h2>
      <ul>
        <li className="mb-2">
          <Link href="/dashboard" className="text-blue-600 hover:text-blue-800">
            Overview
          </Link>
        </li>
        <li className="mb-2">
          <Link href="/dashboard/staff" className="text-blue-600 hover:text-blue-800">
            Staff
          </Link>
        </li>
        <li className="mb-2">
          <Link href="/dashboard/parent" className="text-blue-600 hover:text-blue-800">
            Parents
          </Link>
        </li>
      </ul>
    </div>
  );
}
