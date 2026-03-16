"use client";

import { useState, useEffect } from "react";
import {
    TrendingUp,
    Search,
    Filter,
    Calendar,
    User,
    DollarSign,
    Wallet
} from "lucide-react";

export default function AdminIncomesPage() {
    const [searchTerm, setSearchTerm] = useState("");
    const [incomesData, setIncomesData] = useState<any[]>([]);
    const [stats, setStats] = useState({ totalCount: 0, totalAmount: 0 });
    const [loading, setLoading] = useState(true);

    const fetchIncomes = async () => {
        setLoading(true);
        try {
            const res = await fetch('/api/admin/incomes');
            if (res.ok) {
                const data = await res.json();
                setIncomesData(data.incomes || []);
                setStats(data.stats || { totalCount: 0, totalAmount: 0 });
            }
        } catch (error) {
            console.error("Failed to fetch incomes", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchIncomes();
    }, []);

    const filteredIncomes = incomesData.filter((inc) => 
        (inc.IncomeDetail || "").toLowerCase().includes(searchTerm.toLowerCase()) || 
        (inc.users?.UserName || "").toLowerCase().includes(searchTerm.toLowerCase()) ||
        (inc.categories?.CategoryName || "").toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="space-y-6">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white">All Incomes</h1>
                    <p className="text-zinc-400 mt-1">Review all system-wide user income streams.</p>
                </div>
            </div>

            <div className="grid gap-6 md:grid-cols-2 mb-8">
                {[
                    { label: "Total Transactions", value: stats.totalCount.toLocaleString(), icon: TrendingUp, color: "text-blue-400", bg: "bg-blue-500/10" },
                    { label: "Total Revenue Tracked", value: `$${stats.totalAmount.toLocaleString(undefined, { minimumFractionDigits: 2 })}`, icon: Wallet, color: "text-emerald-400", bg: "bg-emerald-500/10" },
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
                            placeholder="Search by user, category, or detail..."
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
                                <th className="px-6 py-4">Income Details</th>
                                <th className="px-6 py-4">User</th>
                                <th className="px-6 py-4">Category</th>
                                <th className="px-6 py-4">Date</th>
                                <th className="px-6 py-4 text-right">Amount</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-white/5">
                            {loading ? (
                                <tr>
                                    <td colSpan={5} className="py-8 text-center text-zinc-500">Loading incomes...</td>
                                </tr>
                            ) : filteredIncomes.length === 0 ? (
                                <tr>
                                    <td colSpan={5} className="py-8 text-center text-zinc-500">No incomes matched.</td>
                                </tr>
                            ) : (
                                filteredIncomes.map((inc) => (
                                    <tr key={inc.IncomeID} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-3">
                                                <div className="w-10 h-10 rounded-full flex items-center justify-center bg-emerald-500/10 text-emerald-400">
                                                    <TrendingUp className="w-5 h-5" />
                                                </div>
                                                <div className="font-medium text-white max-w-[200px] truncate">
                                                    {inc.IncomeDetail || "No Description"}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <User className="w-4 h-4 text-zinc-600" />
                                                <span className="text-zinc-300">{inc.users?.UserName || "Unknown user"}</span>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-white/5 border border-white/10 text-zinc-300">
                                               {inc.categories?.CategoryName || "Uncategorized"}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex items-center gap-2">
                                                <Calendar className="w-4 h-4 text-zinc-600" />
                                                {new Date(inc.IncomeDate).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' })}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right text-emerald-400 font-bold">
                                            +${Number(inc.Amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}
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
