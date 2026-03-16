"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronRight } from "lucide-react";

const navItems = [
    { name: "Home", href: "/" },
    { name: "Dashboard", href: "/dashboard" },
    { name: "About Us", href: "/about" },
];

export const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

    return (
        <>
            <nav className="fixed top-0 inset-x-0 z-50 h-20 flex items-center justify-between px-6 lg:px-12 backdrop-blur-md bg-white/70 dark:bg-black/70 border-b border-black/5 dark:border-white/10 transition-all duration-300">
                {/* Logo */}
                <div className="flex items-center gap-2 cursor-pointer">
                    <div className="w-8 h-8 bg-gradient-to-tr from-blue-600 to-indigo-500 rounded-lg flex items-center justify-center text-white font-bold">
                        E
                    </div>
                    <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                        Expense<span className="text-blue-600">.io</span>
                    </span>
                </div>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-6 bg-black/5 dark:bg-white/5 px-4 py-2 rounded-full border border-black/5 dark:border-white/5 backdrop-blur-sm">
                    {navItems.map((item, index) => (
                        <Link
                            key={item.name}
                            href={item.href}
                            className="relative text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors px-3 py-1"
                            onMouseEnter={() => setHoveredIndex(index)}
                            onMouseLeave={() => setHoveredIndex(null)}
                        >
                            <AnimatePresence>
                                {hoveredIndex === index && (
                                    <motion.span
                                        className="absolute inset-0 bg-white dark:bg-zinc-800 rounded-full shadow-sm -z-10"
                                        layoutId="hoverBackground"
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 0.8 }}
                                        transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
                                    />
                                )}
                            </AnimatePresence>
                            <span className="relative z-10">{item.name}</span>
                        </Link>
                    ))}
                </div>

                {/* Login Button */}
                <div className="hidden md:flex items-center gap-4">
                    <Link
                        href="/login"
                        className="group relative px-6 py-2 rounded-full bg-zinc-900 dark:bg-white text-zinc-50 dark:text-zinc-900 font-semibold text-sm hover:scale-105 transition-transform duration-200"
                    >
                        Log In
                        <span className="absolute inset-0 rounded-full ring-2 ring-white/20 group-hover:ring-white/40 transition-all" />
                    </Link>
                </div>

                {/* Mobile Menu Toggle */}
                <div className="md:hidden flex items-center">
                    <button
                        onClick={() => setIsOpen(!isOpen)}
                        className="p-2 text-zinc-600 dark:text-zinc-300 hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                    >
                        {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>
            </nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden fixed top-20 left-0 w-full bg-white dark:bg-zinc-950 border-b border-black/5 dark:border-white/10 overflow-hidden z-40"
                    >
                        <div className="flex flex-col p-6 gap-4">
                            {navItems.map((item) => (
                                <Link
                                    key={item.name}
                                    href={item.href}
                                    className="flex items-center justify-between text-lg font-medium text-zinc-600 dark:text-zinc-400 py-2 border-b border-zinc-100 dark:border-zinc-800"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {item.name}
                                    <ChevronRight className="w-4 h-4" />
                                </Link>
                            ))}
                            <Link
                                href="/login"
                                className="mt-4 w-full py-3 bg-blue-600 text-white rounded-xl font-bold text-center"
                                onClick={() => setIsOpen(false)}
                            >
                                Log In
                            </Link>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};
