"use client";

import { FileText } from "lucide-react";

export default function ReportsPage() {
    return (
        <div className="space-y-6">
            <div>
                <h1 className="text-3xl font-bold text-white">Reports</h1>
                <p className="text-zinc-400 mt-1">Generate and view system reports.</p>
            </div>

            <div className="flex items-center justify-center h-64 border border-dashed border-white/10 rounded-2xl bg-white/5">
                <div className="flex flex-col items-center text-zinc-500">
                    <FileText className="w-10 h-10 mb-2 opacity-50" />
                    <p>No reports generated.</p>
                </div>
            </div>
        </div>
    );
}
