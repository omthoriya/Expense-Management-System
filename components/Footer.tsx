"use client";

import Link from "next/link";
import { Twitter, Instagram, Github } from "lucide-react";

export const Footer = () => {
    return (
        <footer className="bg-zinc-50 dark:bg-zinc-950 py-12 px-6 lg:px-12 border-t border-zinc-200 dark:border-zinc-800">
            <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col items-center md:items-start gap-2">
                    <span className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
                        Expense<span className="text-blue-600">.io</span>
                    </span>
                    <p className="text-sm text-zinc-500 text-center md:text-left">
                        © {new Date().getFullYear()} Expense.io Inc. All rights reserved.
                    </p>
                </div>

                <div className="flex gap-6">
                    <Link href="#" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                        <Twitter className="w-5 h-5" />
                    </Link>
                    <Link href="#" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                        <Instagram className="w-5 h-5" />
                    </Link>
                    <Link href="#" className="text-zinc-400 hover:text-zinc-900 dark:hover:text-white transition-colors">
                        <Github className="w-5 h-5" />
                    </Link>
                </div>

                <div className="flex gap-6 text-sm text-zinc-500">
                    <Link href="/privacy" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Privacy Policy</Link>
                    <Link href="/terms" className="hover:text-zinc-900 dark:hover:text-white transition-colors">Terms of Service</Link>
                </div>
            </div>
        </footer>
    );
};
