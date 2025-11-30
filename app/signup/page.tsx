"use client";

import { useState } from "react";

export default function SignupPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSubmit = async (e: any) => {
    e.preventDefault();

    const res = await fetch("/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();
    console.log(data);
    alert(data.message);
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* LEFT SECTION */}
      <div className="w-1/2 flex items-center justify-center bg-white rounded-r-3xl shadow-xl">
        <div className="w-96">
          {/* Logo */}
          <div className="mb-6">
            <img src="/logo.svg" alt="BluffCore Logo" className="h-10" />
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold">Create Your Account</h1>
          <p className="text-gray-500 mb-8">
            Join BluffCore and explore premium fashion collections.
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="flex flex-col space-y-6">
            {/* Name */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-black">
                Full Name
              </label>
              <input
                type="text"
                placeholder="Enter your full name"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-black
               placeholder-gray-400 focus:ring-2 focus:ring-black/30 outline-none"
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>

            {/* Email */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-black">Email</label>
              <input
                type="email"
                placeholder="Enter your email address"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-black
               placeholder-gray-400 focus:ring-2 focus:ring-black/30 outline-none"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>

            {/* Password */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium text-black">Password</label>
              <input
                type="password"
                placeholder="Create a secure password"
                required
                className="border border-gray-300 rounded-lg px-3 py-2 text-black
               placeholder-gray-400 focus:ring-2 focus:ring-black/30 outline-none"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
              />
            </div>

            {/* Button */}
            <button
              type="submit"
              className="bg-black text-white py-2 rounded-lg font-medium hover:bg-gray-900 transition"
            >
              Create Account
            </button>
          </form>

          {/* Footer */}
          <p className="mt-6 text-sm text-gray-600">
            Already have an account?{" "}
            <a
              href="/signin"
              className="font-semibold text-black hover:underline"
            >
              Sign in
            </a>
          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-1/2 p-6">
        <div className="h-full w-full rounded-3xl overflow-hidden relative">
          {/* Banner Image */}
          <img
            src="/fashion-banner.png"
            alt="Fashion Banner"
            className="w-full h-full object-cover"
          />

          {/* Text on Banner */}
          <div className="absolute top-10 left-10 text-white drop-shadow-lg">
            <h2 className="text-4xl font-light italic">BluffCore</h2>
            <h2 className="text-5xl font-bold">Premium Fashion</h2>
            <p className="text-gray-200 text-lg mt-4 w-80">
              Join us and explore curated fashion collections crafted for you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
