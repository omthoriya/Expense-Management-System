"use client";

import { Layers } from "lucide-react";

export default function CategoriesPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Categories</h1>
                <p className="text-zinc-400 mt-1">Manage expense and income categories.</p>
            </div>

            <div className="flex items-center justify-center h-64 border border-dashed border-white/10 rounded-2xl bg-white/5">
                <div className="flex flex-col items-center text-zinc-500">
                    <Layers className="w-10 h-10 mb-2 opacity-50" />
                    <p>No categories found.</p>
                </div>
            </div>
        </div>
    );
}
