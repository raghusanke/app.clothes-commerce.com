"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/auth/signin", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();
      setLoading(false);

      if (!res.ok) {
        alert(data.message);
        return;
      }

      // save token
      localStorage.setItem("token", data.token);

      alert("Login successful!");
      router.push("/"); // redirect to homepage (change if needed)
    } catch (error) {
      setLoading(false);
      alert("Something went wrong.");
      console.error("SIGNIN ERROR:", error);
    }
  };

  return (
    <div className="flex h-screen bg-gray-100">
      {/* LEFT SECTION */}
      <div className="w-1/2 flex items-center justify-center bg-white rounded-r-3xl shadow-xl">
        <div className="w-96">
          {/* Logo */}
          <div className="mb-6">
            <img src="/logo.svg" alt="Brand Logo" className="h-10" />
          </div>

          {/* Heading */}
          <h1 className="text-3xl font-bold">Welcome Back</h1>
          <p className="text-gray-500 mb-8">
            Sign in to continue shopping your favourite styles.
          </p>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="flex flex-col space-y-5">
            {/* Email */}
            <div className="flex flex-col space-y-1">
              <label className="text-sm font-medium">Email</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-black/30 outline-none text-black"
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                required
              />
            </div>

            {/* Password */}
            <div className="flex flex-col space-y-1">
              <div className="flex justify-between">
                <label className="text-sm font-medium">Password</label>
                <a className="text-sm text-gray-500 hover:underline cursor-pointer">
                  Forgot?
                </a>
              </div>
              <input
                type="password"
                placeholder="Enter your password"
                className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-black/30 outline-none text-black"
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                required
              />
            </div>

            {/* Sign In Button */}
            <button
              type="submit"
              disabled={loading}
              className={`bg-black text-white py-2 rounded-lg font-medium hover:bg-gray-900 transition ${
                loading ? "opacity-70" : ""
              }`}
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          {/* FOOTER */}
          <p className="mt-6 text-sm text-gray-600">
            Don’t have an account?{" "}
            <a
              href="/signup"
              className="font-semibold text-black hover:underline"
            >
              Create one
            </a>
          </p>
        </div>
      </div>

      {/* RIGHT SECTION */}
      <div className="w-1/2 flex items-center justify-center p-6">
        <div className="h-full w-full rounded-3xl overflow-hidden relative">
          {/* Banner Image */}
          <img
            src="/fashion-banner.png"
            alt="Fashion Banner"
            className="w-full h-full object-cover"
          />

          {/* TEXT ON BANNER */}
          <div className="absolute top-14 left-12 text-white drop-shadow-lg">
            <h2 className="text-4xl font-light italic">Discover</h2>
            <h2 className="text-5xl font-bold">Your Style</h2>
            <p className="text-gray-200 text-lg mt-4 w-80 leading-relaxed">
              Shop the latest fashion trends and premium collections curated for
              you.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
