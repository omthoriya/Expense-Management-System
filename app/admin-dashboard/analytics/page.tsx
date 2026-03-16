"use client";

import { BarChart3 } from "lucide-react";

export default function AnalyticsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Analytics</h1>
                <p className="text-zinc-400 mt-1">Detailed system insights and metrics.</p>
            </div>

            <div className="flex items-center justify-center h-64 border border-dashed border-white/10 rounded-2xl bg-white/5">
                <div className="flex flex-col items-center text-zinc-500">
                    <BarChart3 className="w-10 h-10 mb-2 opacity-50" />
                    <p>Analytics dashboard is being prepared.</p>
                </div>
            </div>
        </div>
    );
}
