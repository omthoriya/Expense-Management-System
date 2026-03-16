"use client";

import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowRight, BarChart3, CreditCard, PieChart } from "lucide-react";
import Link from "next/link";

export const Hero = () => {
    const { scrollY } = useScroll();
    const y = useTransform(scrollY, [0, 500], [0, 200]);
    const rotateX = useTransform(scrollY, [0, 500], [0, 15]);

    return (
        <section className="relative min-h-screen pt-32 pb-20 px-6 lg:px-12 flex flex-col items-center justify-center overflow-hidden">
            {/* Background Gradient Blurs */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-blue-500/20 blur-[120px] rounded-full -z-10" />
            <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/20 blur-[100px] rounded-full -z-10" />

            {/* Badge */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-600 dark:text-blue-400 text-sm font-medium mb-6"
            >
                <span className="relative flex h-2 w-2">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
                </span>
                v1.0 Now Available
            </motion.div>

            {/* Headline */}
            <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="text-5xl md:text-7xl font-bold text-center tracking-tight text-zinc-900 dark:text-zinc-50 max-w-4xl mb-6 leading-[1.1]"
            >
                Master your money with <br />
                <span className="bg-gradient-to-r from-blue-600 via-indigo-500 to-purple-600 bg-clip-text text-transparent">
                    Intelligent Insights
                </span>
            </motion.h1>

            {/* Subheadline */}
            <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-lg md:text-xl text-zinc-600 dark:text-zinc-400 text-center max-w-2xl mb-10"
            >
                Track expenses, set budgets, and achieve financial freedom with our
                AI-powered analytics platform. Beautifully designed for modern life.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="flex flex-col sm:flex-row items-center gap-4 mb-20"
            >
                <Link
                    href="/dashboard"
                    className="h-12 px-8 rounded-full bg-zinc-900 dark:bg-white text-zinc-50 dark:text-zinc-900 font-semibold flex items-center gap-2 hover:scale-105 transition-transform"
                >
                    Get Started
                    <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                    href="/about"
                    className="h-12 px-8 rounded-full border border-zinc-200 dark:border-zinc-800 text-zinc-900 dark:text-zinc-100 font-medium flex items-center gap-2 hover:bg-zinc-50 dark:hover:bg-zinc-900 transition-colors"
                >
                    See How It Works
                </Link>
            </motion.div>

            {/* Fake UI / Dashboard Visual */}
            <motion.div
                style={{ y: y, rotateX: rotateX }}
                className="relative w-full max-w-5xl aspect-[16/9] rounded-xl bg-zinc-900/5 dark:bg-white/5 border border-zinc-200 dark:border-zinc-800 p-2 md:p-4 backdrop-blur-sm shadow-2xl"
            >
                {/* Mockup Window Controls */}
                <div className="flex items-center gap-2 mb-4 px-2">
                    <div className="w-3 h-3 rounded-full bg-red-500/80" />
                    <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                    <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>

                {/* Dashboard Grid Mockup */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 h-[calc(100%-24px)]">
                    {/* Sidebar */}
                    <div className="hidden md:block col-span-1 rounded-lg bg-white/50 dark:bg-black/20 p-4 border border-zinc-200/50 dark:border-zinc-700/50">
                        <div className="w-32 h-6 bg-zinc-200 dark:bg-zinc-800 rounded mb-6" />
                        <div className="space-y-3">
                            {[1, 2, 3, 4].map(i => (
                                <div key={i} className="h-8 w-full bg-zinc-100 dark:bg-zinc-800/50 rounded flex items-center px-2">
                                    <div className="w-4 h-4 rounded bg-zinc-300 dark:bg-zinc-700 mr-2" />
                                    <div className="w-20 h-2 rounded bg-zinc-300 dark:bg-zinc-700" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="col-span-1 md:col-span-2 flex flex-col gap-4">
                        {/* Top Statistics */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white dark:bg-zinc-800 p-4 rounded-lg shadow-sm border border-zinc-100 dark:border-zinc-700 flex flex-col justify-between h-32">
                                <div className="p-2 bg-blue-100 dark:bg-blue-900/30 w-fit rounded-lg text-blue-600">
                                    <CreditCard className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-zinc-900 dark:text-white">$4,250</div>
                                    <div className="text-xs text-zinc-500">Total Spent</div>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-zinc-800 p-4 rounded-lg shadow-sm border border-zinc-100 dark:border-zinc-700 flex flex-col justify-between h-32">
                                <div className="p-2 bg-purple-100 dark:bg-purple-900/30 w-fit rounded-lg text-purple-600">
                                    <BarChart3 className="w-5 h-5" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-zinc-900 dark:text-white">+12%</div>
                                    <div className="text-xs text-zinc-500">vs Last Month</div>
                                </div>
                            </div>
                        </div>

                        {/* Chart Area */}
                        <div className="flex-1 bg-white dark:bg-zinc-800 rounded-lg shadow-sm border border-zinc-100 dark:border-zinc-700 p-4 flex items-center justify-center relative overflow-hidden">
                            {/* Abstract Chart Lines */}
                            <div className="absolute bottom-0 left-0 right-0 h-32 flex items-end justify-around px-4 opacity-50">
                                <div className="w-8 h-[60%] bg-blue-500 rounded-t" />
                                <div className="w-8 h-[40%] bg-blue-300 rounded-t" />
                                <div className="w-8 h-[80%] bg-indigo-500 rounded-t" />
                                <div className="w-8 h-[50%] bg-purple-500 rounded-t" />
                                <div className="w-8 h-[90%] bg-blue-600 rounded-t" />
                            </div>
                            <div className="z-10 text-center">
                                <PieChart className="w-12 h-12 mx-auto text-zinc-300 dark:text-zinc-600 mb-2" />
                                <span className="text-sm text-zinc-400">Spending Analysis</span>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </section>
    );
};
