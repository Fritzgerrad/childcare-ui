"use client";

export default function Sidebar() {
  return (
    <div className="w-64 bg-blue-50 shadow-md p-4 h-full">
      <h2 className="font-bold text-lg mb-4 text-blue-700">Menu</h2>
      <ul>
        <li className="mb-2 text-blue-600 hover:text-blue-800 cursor-pointer">Parents</li>
        <li className="mb-2 text-blue-600 hover:text-blue-800 cursor-pointer">Staff</li>
        <li className="mb-2 text-blue-600 hover:text-blue-800 cursor-pointer">Management</li>
      </ul>
    </div>
  );
}