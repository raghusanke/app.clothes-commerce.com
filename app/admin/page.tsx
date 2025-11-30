"use client";

import { useState } from "react";
import {
  Menu,
  X,
  LayoutDashboard,
  Package,
  ShoppingBag,
  Users,
  Settings,
  LogOut,
} from "lucide-react";

export default function AdminDashboard() {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen w-full bg-[#f5f6fa] flex relative">
      {/* 🔹 MOBILE TOP NAVBAR */}
      <div className="md:hidden fixed top-0 left-0 right-0 bg-white shadow z-50 flex items-center justify-between px-5 py-4">
        <h1 className="text-xl font-bold text-[#4c3ddb]">BluffCore Admin</h1>
        <button onClick={() => setOpen(true)}>
          <Menu size={26} />
        </button>
      </div>

      {/* 🔹 MOBILE SIDEBAR OVERLAY */}
      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
        ></div>
      )}

      {/* 🔹 SIDEBAR (MOBILE SLIDE-IN + DESKTOP STATIC) */}
      <aside
        className={`
          fixed md:static top-0 left-0 h-full w-64 bg-white border-r shadow-sm p-6 z-50
          transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full md:translate-x-0"}
        `}
      >
        {/* CLOSE BUTTON - MOBILE ONLY */}
        <button className="md:hidden mb-6" onClick={() => setOpen(false)}>
          <X size={26} />
        </button>

        {/* LOGO */}
        <h1 className="text-2xl font-extrabold text-[#4c3ddb] mb-10 hidden md:block">
          BluffCore Admin
        </h1>

        {/* NAV LINKS */}
        <nav className="flex flex-col gap-6 text-lg font-medium mt-6 md:mt-0">
          <a className="flex items-center gap-3 text-gray-700 hover:text-[#4c3ddb] cursor-pointer">
            <LayoutDashboard size={22} /> Dashboard
          </a>
          <a className="flex items-center gap-3 text-gray-700 hover:text-[#4c3ddb] cursor-pointer">
            <Package size={22} /> Products
          </a>
          <a className="flex items-center gap-3 text-gray-700 hover:text-[#4c3ddb] cursor-pointer">
            <ShoppingBag size={22} /> Orders
          </a>
          <a className="flex items-center gap-3 text-gray-700 hover:text-[#4c3ddb] cursor-pointer">
            <Users size={22} /> Users
          </a>
          <a className="flex items-center gap-3 text-gray-700 hover:text-[#4c3ddb] cursor-pointer">
            <Settings size={22} /> Settings
          </a>
        </nav>

        {/* LOGOUT BUTTON */}
        <button className="mt-auto flex items-center gap-3 text-red-600 cursor-pointer">
          <LogOut size={22} /> Logout
        </button>
      </aside>

      {/* 🔹 MAIN CONTENT */}
      <main className="flex-1 p-8 md:ml-0 mt-16 md:mt-0 md:p-12">
        {/* PAGE HEADER */}
        <div>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1d]">
            Dashboard
          </h2>
          <p className="text-gray-600 mt-1">Monitor your store’s performance</p>
        </div>

        {/* STAT CARDS */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6 mt-10">
          <div className="p-6 rounded-2xl shadow-md bg-[#f0eaff] border border-[#e2d6ff]">
            <p className="text-[#6b4fdd] text-sm font-medium">Total Users</p>
            <h3 className="text-3xl font-bold text-[#1a1a1d] mt-2">1,248</h3>
          </div>

          <div className="p-6 rounded-2xl shadow-md bg-[#e1f4ff] border border-[#c9e9ff]">
            <p className="text-[#0a6da8] text-sm font-medium">Orders</p>
            <h3 className="text-3xl font-bold text-[#1a1a1d] mt-2">532</h3>
          </div>

          <div className="p-6 rounded-2xl shadow-md bg-[#ffe7d6] border border-[#ffd6b8]">
            <p className="text-[#b05b2c] text-sm font-medium">Products</p>
            <h3 className="text-3xl font-bold text-[#1a1a1d] mt-2">158</h3>
          </div>

          <div className="p-6 rounded-2xl shadow-md bg-[#d6ffdf] border border-[#b9f5c5]">
            <p className="text-[#1f8a36] text-sm font-medium">Revenue</p>
            <h3 className="text-3xl font-bold text-[#1a1a1d] mt-2">
              ₹4,21,900
            </h3>
          </div>
        </div>

        {/* MANAGEMENT CARDS */}
        <h3 className="text-2xl font-bold mt-12 mb-6">Manage Your Store</h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-md border hover:shadow-xl cursor-pointer transition">
            <h4 className="text-xl font-semibold">Product Management</h4>
            <p className="text-gray-600 mt-2">
              Create, update, or delete products.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md border hover:shadow-xl cursor-pointer transition">
            <h4 className="text-xl font-semibold">Orders</h4>
            <p className="text-gray-600 mt-2">
              Track order activity and manage shipping.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-md border hover:shadow-xl cursor-pointer transition">
            <h4 className="text-xl font-semibold">Users</h4>
            <p className="text-gray-600 mt-2">Manage registered customers.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
