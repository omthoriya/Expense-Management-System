"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Eye, EyeOff, Wallet, ArrowRight } from "lucide-react";

export default function Login() {
  const router = useRouter();

  const [showPassword, setShowPassword] = useState(false);

  // Form State
  const [EmailAddress, setEmail] = useState("");
  const [Password, setPassword] = useState("");

  // UI State
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  async function handleLogin(e: any) {
    e.preventDefault();

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          EmailAddress,
          Password,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Invalid Login");
      } else {
        setMessage("Login Successful");

        // Save session
        localStorage.setItem("user", JSON.stringify(data.user));

        // Redirect automatically based on Role
        if (data.user.Role === "Admin") {
          router.push("/admin-dashboard");
        } else {
          router.push("/dashboard");
        }
      }
    } catch (error) {
      setMessage("Server error");
    }

    setLoading(false);
  }

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground overflow-hidden">
      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 relative bg-zinc-900 flex-col justify-between p-12">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2 font-bold text-2xl text-white">
            <Wallet className="w-8 h-8 text-violet-500" />
            <span>ExpenseMaster</span>
          </div>

          <Link
            href="/"
            className="px-4 py-2 rounded-full border border-white/10 text-sm text-white/70 hover:bg-white/5"
          >
            Back to website <ArrowRight className="inline w-4 h-4 ml-1" />
          </Link>
        </div>

        <div className="mb-12 text-white">
          <h2 className="text-5xl font-bold mb-6">
            Managing Expenses,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
              Creating Wealth.
            </span>
          </h2>
        </div>
      </div>

      {/* Right Side */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-zinc-950">
        <div className="w-full max-w-[420px]">
          <h1 className="text-4xl font-bold text-white mb-2">Welcome back</h1>

          <p className="text-zinc-400 mb-6">
            Don't have an account?{" "}
            <Link
              href="/signup"
              className="text-violet-400 underline underline-offset-4"
            >
              Sign up
            </Link>
          </p>

          {message && (
            <p className="text-center mb-4 text-sm text-violet-400">
              {message}
            </p>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            {/* Email */}
            <input
              type="email"
              placeholder="Email Address"
              value={EmailAddress}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white"
              required
            />

            {/* Password */}
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Password"
                value={Password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-3 text-zinc-400"
              >
                {showPassword ? <EyeOff /> : <Eye />}
              </button>
            </div>

            <button
              disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-700 text-white py-3 rounded-xl transition"
            >
              {loading ? "Signing In..." : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
