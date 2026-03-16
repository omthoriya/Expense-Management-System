"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Eye,
  EyeOff,
  Mail,
  Lock,
  Check,
  Wallet,
  ArrowRight,
  User,
  Phone,
  Upload,
} from "lucide-react";

export default function Signup() {
  const [showPassword, setShowPassword] = useState(false);
  const [agreeTerms, setAgreeTerms] = useState(false);

  // ✅ Form State
  const [form, setForm] = useState({
    UserName: "",
    EmailAddress: "",
    Password: "",
    MobileNo: "",
  });

  // ✅ UI State
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  // ✅ Handle Input Change
  function handleChange(e: any) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  // ✅ Register Submit
  async function handleRegister(e: any) {
    e.preventDefault();

    if (!agreeTerms) {
      alert("Please accept Terms & Conditions ❗");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setMessage(data.message || "Registration Failed ❌");
      } else {
        setMessage("User Registered Successfully ✅");

        // ✅ Clear form
        setForm({
          UserName: "",
          EmailAddress: "",
          Password: "",
          MobileNo: "",
        });
      }
    } catch (err) {
      setMessage("Server Error ❌");
    }

    setLoading(false);
  }

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground overflow-hidden">
      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 relative bg-zinc-900 flex-col justify-between p-12 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-indigo-900/40 via-background to-background z-0"></div>

        <div className="relative z-10 flex items-center justify-between w-full">
          <div className="flex items-center gap-2 font-bold text-2xl tracking-tight text-white">
            <Wallet className="w-8 h-8 text-violet-500" />
            <span>ExpenseMaster</span>
          </div>

          <Link
            href="/"
            className="px-4 py-2 rounded-full border border-white/10 text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-all flex items-center gap-2 group"
          >
            Back to website
            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
          </Link>
        </div>

        <div className="relative z-10 mb-12">
          <h2 className="text-5xl font-bold text-white mb-6 leading-tight">
            Start Your Journey,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-indigo-400">
              Master Your Finances.
            </span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-md">
            Join thousands of users who are taking control of their financial
            future.
          </p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 bg-zinc-950">
        <div className="w-full max-w-[420px]">
          <h1 className="text-4xl font-bold text-white mb-2">
            Create an account
          </h1>

          <p className="text-zinc-400 mb-6">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-violet-400 underline underline-offset-4"
            >
              Sign in
            </Link>
          </p>

          {/* ✅ Message */}
          {message && (
            <p className="mb-4 text-center text-sm text-violet-400">
              {message}
            </p>
          )}

          {/* ✅ Register Form */}
          <form onSubmit={handleRegister} className="space-y-5">
            {/* Full Name */}
            <input
              name="UserName"
              value={form.UserName}
              onChange={handleChange}
              placeholder="Full Name"
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white"
              required
            />

            {/* Email */}
            <input
              name="EmailAddress"
              value={form.EmailAddress}
              onChange={handleChange}
              placeholder="Email Address"
              type="email"
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white"
              required
            />

            {/* Password */}
            <div className="relative">
              <input
                name="Password"
                value={form.Password}
                onChange={handleChange}
                placeholder="Password"
                type={showPassword ? "text" : "password"}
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

            {/* Mobile */}
            <input
              name="MobileNo"
              value={form.MobileNo}
              onChange={handleChange}
              placeholder="Mobile Number"
              className="w-full px-4 py-3 rounded-xl bg-zinc-900 border border-zinc-700 text-white"
              required
            />

            {/* Terms */}
            <div className="flex gap-2 items-center">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={() => setAgreeTerms(!agreeTerms)}
              />
              <span className="text-sm text-zinc-400">
                I agree to Terms & Privacy Policy
              </span>
            </div>

            {/* Submit Button */}
            <button
              disabled={loading}
              className="w-full bg-violet-600 hover:bg-violet-700 py-3 rounded-xl text-white font-medium transition"
            >
              {loading ? "Creating Account..." : "Create Account"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
