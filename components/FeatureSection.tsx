"use client";

import { motion } from "framer-motion";
import { Zap, Shield, Smartphone, Globe } from "lucide-react";

const features = [
    {
        title: "Instant Sync",
        description: "Your expenses sync across all devices in real-time.",
        icon: Zap,
        className: "col-span-1 md:col-span-2 lg:col-span-1 bg-blue-500 text-white",
    },
    {
        title: "Bank Grade Security",
        description: "We use 256-bit encryption to keep your data safe.",
        icon: Shield,
        className: "col-span-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800",
    },
    {
        title: "Mobile First",
        description: "Manage expenses on the go with our top-rated app.",
        icon: Smartphone,
        className: "col-span-1 bg-zinc-100 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800",
    },
    {
        title: "Global Currency",
        description: "Support for over 150 currencies worldwide.",
        icon: Globe,
        className: "col-span-1 md:col-span-3 lg:col-span-1 bg-purple-600 text-white",
    },
];

export const FeatureSection = () => {
    return (
        <section className="py-24 px-6 lg:px-12 bg-white dark:bg-black">
            <div className="max-w-7xl mx-auto">
                <div className="mb-16 text-center">
                    <h2 className="text-3xl md:text-5xl font-bold mb-4 text-zinc-900 dark:text-white">
                        Everything you need.
                    </h2>
                    <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto">
                        Powerful features to help you keep track of your spending habits and save more.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
                    <div className="md:col-span-2 row-span-2 rounded-3xl bg-zinc-950 dark:bg-zinc-900 p-8 relative overflow-hidden group">
                        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-blue-600/20 to-purple-600/20 blur-3xl rounded-full -mr-20 -mt-20" />

                        <div className="relative z-10 h-full flex flex-col justify-between">
                            <div>
                                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4 text-white">
                                    <Zap className="w-6 h-6" />
                                </div>
                                <h3 className="text-2xl font-bold text-white mb-2">AI-Powered Categorization</h3>
                                <p className="text-zinc-400 max-w-sm">Automatically categorizes your transactions so you don't have to manually sort them.</p>
                            </div>

                            <div className="w-full bg-white/5 rounded-xl p-4 border border-white/10 mt-8 backdrop-blur-sm group-hover:scale-[1.02] transition-transform duration-500">
                                <div className="flex items-center justify-between mb-3 border-b border-white/10 pb-2">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-xs">S</div>
                                        <span className="text-white text-sm">Starbucks</span>
                                    </div>
                                    <span className="text-white font-mono">-$5.40</span>
                                </div>
                                <div className="flex gap-2">
                                    <span className="px-2 py-1 rounded bg-blue-500/20 text-blue-300 text-xs">Coffee</span>
                                    <span className="px-2 py-1 rounded bg-white/10 text-zinc-400 text-xs">Personal</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="md:col-span-1 row-span-1 rounded-3xl bg-zinc-100 dark:bg-zinc-800 p-8 border border-zinc-200 dark:border-zinc-700 flex flex-col justify-end relative overflow-hidden">
                        <div className="absolute top-0 right-0 p-8 opacity-20">
                            <Globe className="w-32 h-32 text-zinc-900 dark:text-white" />
                        </div>
                        <h3 className="text-xl font-bold text-zinc-900 dark:text-white mb-1">Global Reach</h3>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400">150+ Currencies Supported</p>
                    </div>

                    <div className="md:col-span-1 row-span-1 rounded-3xl bg-gradient-to-br from-orange-400 to-pink-500 p-8 text-white flex flex-col justify-between">
                        <Shield className="w-10 h-10 text-white/80" />
                        <div>
                            <h3 className="text-xl font-bold mb-1">Secure</h3>
                            <p className="text-sm text-white/80">Bank-grade encryption.</p>
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};
