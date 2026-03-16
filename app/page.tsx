"use client";

import Link from "next/link";
import { ArrowRight, Wallet, PieChart, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-zinc-950 bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-white overflow-hidden relative font-sans">

      {/* Decorative Blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-violet-600/30 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-fuchsia-600/30 rounded-full blur-[120px]" />
      <div className="absolute top-[40%] left-[60%] w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[100px]" />

      {/* Navbar */}
      <nav className="relative z-50 flex items-center justify-between px-6 py-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-xl">
            <Wallet className="w-6 h-6 text-violet-300" />
          </div>
          <span className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-white/70">
            ExpenseFlow
          </span>
        </div>
        <div className="flex items-center gap-6">
          <Link href="/login" className="hidden md:block text-sm font-medium text-white/70 hover:text-white transition-colors">
            Sign In
          </Link>
          <Link
            href="/dashboard"
            className="px-5 py-2.5 rounded-full bg-white text-zinc-950 font-semibold text-sm hover:bg-white/90 transition-all shadow-lg hover:shadow-white/20"
          >
            Launch App
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-12 md:pt-20 pb-32 grid lg:grid-cols-2 gap-12 items-center">

        {/* Left: Text Content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm mb-6">
              <span className="flex h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-medium text-white/80 tracking-wide uppercase">New Features Available</span>
            </div>
            <h1 className="text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
              Master Your <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-300 via-fuchsia-300 to-purple-300">
                Financial Life
              </span>
            </h1>
            <p className="text-lg text-white/60 max-w-lg leading-relaxed">
              Experience the future of expense management. Real-time tracking, beautiful analytics, and glass-morphic design that makes finance feel weightless.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href="/dashboard"
              className="group flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-white/10 to-white/5 hover:from-white/20 hover:to-white/10 backdrop-blur-md border border-white/20 text-white font-semibold transition-all hover:scale-105"
            >
              Get Started Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
            <div className="flex items-center gap-4 px-6 py-4">
              <div className="flex -space-x-3">
                {[1, 2, 3].map(i => (
                  <div key={i} className={`w-10 h-10 rounded-full border-2 border-zinc-900 bg-zinc-800 flex items-center justify-center text-xs overflow-hidden`}>
                    <img src={`https://ui-avatars.com/api/?name=User+${i}&background=random`} alt="User" />
                  </div>
                ))}
              </div>
              <div className="text-sm">
                <p className="font-bold text-white">12k+ Users</p>
                <p className="text-white/50 text-xs">Trust our platform</p>
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-white/10">
            {[
              { icon: PieChart, label: "Smart Analytics" },
              { icon: ShieldCheck, label: "Secure Data" },
              { icon: Wallet, label: "Easy Savings" }
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-2">
                <item.icon className="w-5 h-5 text-violet-300" />
                <span className="text-sm font-medium text-white/70">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Glass Card Visuals */}
        <div className="relative perspective-1000">
          {/* Main Card */}
          <motion.div
            initial={{ opacity: 0, rotateX: 10, y: 40 }}
            animate={{ opacity: 1, rotateX: 0, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="relative z-20 bg-white/5 backdrop-blur-2xl border border-white/20 p-6 rounded-3xl shadow-2xl transform rotate-y-[-5deg] hover:rotate-y-0 transition-transform duration-500 ease-out"
          >
            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-white/50 text-xs uppercase tracking-wider">Total Balance</p>
                <h2 className="text-3xl font-bold text-white mt-1">$24,562.00</h2>
              </div>
              <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/10">
                <Wallet className="text-white" />
              </div>
            </div>

            <div className="space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-purple-500/50 to-blue-500/50 flex items-center justify-center">
                      <span className="text-xs font-bold">TX</span>
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Subscription</p>
                      <p className="text-xs text-white/50">Today, 10:00 AM</p>
                    </div>
                  </div>
                  <span className="text-sm font-bold text-white">-$15.00</span>
                </div>
              ))}
            </div>

            {/* Graph Line Mockup */}
            <div className="mt-8 h-24 flex items-end justify-between gap-1">
              {[4, 6, 3, 7, 5, 8, 6, 9, 7].map((h, i) => (
                <div key={i} className="w-full bg-gradient-to-t from-violet-500/50 to-transparent rounded-t-sm" style={{ height: `${h * 10}%` }} />
              ))}
            </div>
          </motion.div>

          {/* Floating Elements */}
          <motion.div
            animate={{ y: [0, -20, 0] }}
            transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
            className="absolute -top-6 -right-2 md:-top-10 md:-right-8 z-10 p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl hidden sm:block"
          >
            <div className="flex items-center gap-3">
              <div className="bg-emerald-500/20 p-2 rounded-lg">
                <ArrowRight className="w-5 h-5 text-emerald-400 rotate-[-45deg]" />
              </div>
              <div>
                <p className="text-xs text-white/60">Income</p>
                <p className="text-lg font-bold text-white">+$2,400</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            animate={{ y: [0, 20, 0] }}
            transition={{ repeat: Infinity, duration: 5, ease: "easeInOut", delay: 1 }}
            className="absolute -bottom-6 -left-2 md:-bottom-10 md:-left-8 z-30 p-4 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-xl hidden sm:block"
          >
            <div className="flex items-center gap-3">
              <div className="bg-rose-500/20 p-2 rounded-lg">
                <ShieldCheck className="w-5 h-5 text-rose-400" />
              </div>
              <div>
                <p className="text-xs text-white/60">Security</p>
                <p className="text-sm font-bold text-white">Encrypted</p>
              </div>
            </div>
          </motion.div>

        </div>
      </main>
    </div>
  );
}
