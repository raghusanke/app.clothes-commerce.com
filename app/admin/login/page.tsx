"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLogin() {
  const [form, setForm] = useState({ email: "", password: "" });
  const router = useRouter();

  const submit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    if (!res.ok) return alert(data.message || "Login failed");

    document.cookie = `token=${data.token}; path=/; max-age=${
      7 * 24 * 60 * 60
    }`;
    router.push("/admin");
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* LEFT SIDE IMAGE */}
      <div className="hidden md:block w-1/2 h-full">
        <img
          src="/admin-login-banner.png"
          alt="Admin Banner"
          className="flex w-full h-full object-cover"
        />
      </div>

      {/* RIGHT SIDE */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6">
        <div className="bg-white w-full max-w-md p-10 rounded-2xl shadow-xl">
          {/* Logo */}
          <div className="flex justify-center mb-6">
            <img src="/logo.svg" className="h-10" alt="BluffCore Logo" />
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold text-center">Admin Login</h1>
          <p className="text-gray-500 text-center mb-8">
            Sign in to manage BluffCore store.
          </p>

          {/* Form */}
          <form onSubmit={submit} className="space-y-6">
            <div>
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="admin@bluffcore.com"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-black/30 outline-none"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            <div>
              <label className="text-sm font-medium">Password</label>
              <input
                type="password"
                placeholder="••••••••"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-black/30 outline-none"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            <button
              type="submit"
              className="w-full bg-black text-white py-2 rounded-lg font-medium text-lg hover:bg-gray-900 transition"
            >
              Sign In
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
