"use client";

import { useState } from "react";
import {
    AlertCircle,
    CheckCircle2,
    Info,
    Search,
    Filter,
    Trash2,
    Clock,
    Flag,
    ShieldCheck,
    Download
} from "lucide-react";

const logs = [
    { id: 1, type: "Error", message: "Database connection timed out", timestamp: "2023-10-24 10:45:00", source: "API Server", level: "Critical", icon: AlertCircle, color: "text-red-400 bg-red-500/10 border-red-500/20" },
    { id: 2, type: "Info", message: "User 'alice' successfully logged in", timestamp: "2023-10-24 10:42:15", source: "Auth Service", level: "Normal", icon: CheckCircle2, color: "text-blue-400 bg-blue-500/10 border-blue-500/20" },
    { id: 3, type: "Warning", message: "High memory usage detected on node-3", timestamp: "2023-10-24 10:30:00", source: "Monitoring Agent", level: "High", icon: AlertCircle, color: "text-orange-400 bg-orange-500/10 border-orange-500/20" },
    { id: 4, type: "System", message: "Scheduled backup completed successfully", timestamp: "2023-10-24 10:00:00", source: "Backup Service", level: "Normal", icon: CheckCircle2, color: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20" },
    { id: 5, type: "Security", message: "Failed login attempt for user 'admin'", timestamp: "2023-10-24 09:55:22", source: "Security Guard", level: "High", icon: ShieldCheck, color: "text-purple-400 bg-purple-500/10 border-purple-500/20" },
];



export default function LogsPage() {
    const [filterLevel, setFilterLevel] = useState("All");

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">System Logs</h1>
                    <p className="text-zinc-400 mt-1">Audit trail and system events monitoring</p>
                </div>
                <div className="flex items-center gap-3">
                    <button className="flex items-center gap-2 px-4 py-2 bg-zinc-800 text-zinc-300 hover:text-white rounded-lg border border-white/10 hover:border-white/20 transition-all text-sm font-medium">
                        <Download className="w-4 h-4" />
                        Export CSV
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-lg border border-red-500/20 transition-all text-sm font-medium">
                        <Trash2 className="w-4 h-4" />
                        Clear Logs
                    </button>
                </div>
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-2 pb-4 border-b border-white/5">
                {["All", "Critical", "High", "Normal", "Low"].map((level) => (
                    <button
                        key={level}
                        onClick={() => setFilterLevel(level)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all ${filterLevel === level
                            ? "bg-blue-500/20 text-blue-400 border-blue-500/30"
                            : "bg-white/5 text-zinc-400 border-white/10 hover:bg-white/10 hover:text-white"
                            }`}
                    >
                        {level}
                    </button>
                ))}
            </div>

            {/* Logs List */}
            <div className="bg-zinc-900/40 border border-white/5 rounded-2xl overflow-hidden backdrop-blur-xl">
                <div className="divide-y divide-white/5">
                    {logs.map((log) => (
                        <div key={log.id} className="p-4 hover:bg-white/5 transition-colors group flex items-start gap-4">
                            <div className={`mt-1 p-2 rounded-lg ${log.color}`}>
                                <log.icon className="w-4 h-4" />
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-1">
                                    <h3 className="text-sm font-medium text-white truncate pr-4">
                                        {log.message}
                                    </h3>
                                    <div className="flex items-center gap-2 text-xs text-zinc-500 shrink-0">
                                        <Clock className="w-3 h-3" />
                                        <span>{log.timestamp}</span>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-zinc-400 mt-1">
                                    <span className="flex items-center gap-1.5">
                                        <span className="w-1.5 h-1.5 rounded-full bg-zinc-500" />
                                        Source: {log.source}
                                    </span>
                                    <span className={`flex items-center gap-1.5 px-2 py-0.5 rounded border ${log.level === 'Critical' ? 'border-red-500/20 text-red-400 bg-red-500/10' :
                                        log.level === 'High' ? 'border-orange-500/20 text-orange-400 bg-orange-500/10' :
                                            'border-blue-500/20 text-blue-400 bg-blue-500/10'
                                        }`}>
                                        <Flag className="w-3 h-3" />
                                        {log.level}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}


