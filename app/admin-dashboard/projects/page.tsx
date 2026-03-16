"use client";

import { useState, useEffect } from "react";
import {
    Briefcase,
    Search,
    Filter,
    Calendar,
    User,
    CheckCircle2,
    XCircle
} from "lucide-react";

export default function AdminProjectsPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [projectsData, setProjectsData] = useState<any[]>([]);
    const [stats, setStats] = useState({ totalCount: 0, activeCount: 0 });
    const [loading, setLoading] = useState(true);

    const fetchProjects = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/admin/projects');
            if (res.ok) {
                const data = await res.json();
                setProjectsData(data.projects || []);
                setStats(data.stats || { totalCount: 0, activeCount: 0 });
            }
        } catch (error) {
            console.error("Failed to fetch projects", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProjects();
    }, []);

    const filteredProjects = projectsData.filter((proj) => 
        (proj.ProjectName || "").toLowerCase().includes(searchTerm.toLowerCase()) || 
        (proj.users?.UserName || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">All Projects</h1>
                    <p className="text-zinc-400 mt-1">Review all system-wide user projects and their status.</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 mb-8">
                {[
                    { label: "Total Projects", value: stats.totalCount.toLocaleString(), icon: Briefcase, color: "text-blue-400", bg: "bg-blue-500/10" },
                    { label: "Active Projects", value: stats.activeCount.toLocaleString(), icon: CheckCircle2, color: "text-emerald-400", bg: "bg-emerald-500/10" },
                ].map((stat, i) => (
                    <div key={i} className="bg-zinc-900/50 border border-white/5 p-4 rounded-2xl flex items-center gap-4">
                        <div className={`p-3 rounded-xl ${stat.bg} ${stat.color}`}>
                            <stat.icon className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-sm text-zinc-400">{stat.label}</p>
                            <p className="text-2xl font-bold text-white leading-none mt-1">{loading ? "..." : stat.value}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-zinc-900/50 border border-white/5 rounded-3xl overflow-hidden backdrop-blur-xl">
                <div className="p-4 border-b border-white/5 flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="relative w-full sm:w-96">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
                        <input
                            type="text"
                            placeholder="Search by user or project name..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="w-full bg-black/20 border border-white/10 rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:border-blue-500/50 transition-colors"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-black/20 border border-white/10 rounded-xl text-sm font-medium text-zinc-400 hover:text-white transition-colors">
                        <Filter className="w-4 h-4" />
                        Filter
                    </button>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-zinc-400">
                        <thead className="bg-white/5 text-zinc-200 uppercase tracking-wider text-xs font-semibold">
                            <tr>
                                <th className="px-6 py-4">Project Name</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Status</th>
                                <th className="px-6 py-4">Created Date</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={4} className="py-8 text-center text-zinc-500">Loading projects...</td>
                                </tr>
                            ) : filteredProjects.length === 0 ? (
                                <tr>
                                    <td colSpan={4} className="py-8 text-center text-zinc-500">No projects matched.</td>
                                </tr>
                            ) : (
                                filteredProjects.map((proj) => (
                                    <tr key={proj.ProjectID} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-blue-500/10 text-blue-400">
                                                    <Briefcase className="w-5 h-5" />
                                                </div>
                                                <div>
                                                    <div className="font-medium text-white max-w-[200px] truncate">
                                                        {proj.ProjectName || "Unnamed Project"}
                                                    </div>
                                                    <div className="text-xs text-zinc-500 max-w-[250px] truncate">
                                                        {proj.ProjectDetail || "No details provided"}
                                                    </div>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <User className="w-4 h-4 text-zinc-600" />
                                                <span className="text-zinc-300">{proj.users?.UserName || "Unknown user"}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {proj.IsActive !== false ? (
                                                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border bg-emerald-500/10 text-emerald-400 border-emerald-500/20">
                                                     <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                                                     Active
                                                 </span>
                                            ) : (
                                                 <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border bg-zinc-500/10 text-zinc-400 border-zinc-500/20">
                                                     <span className="w-1.5 h-1.5 rounded-full bg-zinc-400" />
                                                     Inactive
                                                 </span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-zinc-600" />
                                                {new Date(proj.Created).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                                            </div>
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
