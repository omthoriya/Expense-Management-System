"use client";

import { useEffect, useState } from "react";
import { FileText, Download, TrendingUp, TrendingDown, Wallet, Calendar, PieChart as PieIcon, ArrowUpRight, ArrowDownRight } from "lucide-react";

export default function ReportsPage() {
    const [reportData, setReportData] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("all");

    const fetchReports = async () => {
        setLoading(true);
        try {
            const userStr = localStorage.getItem("user");
            if (!userStr) return;
            const user = JSON.parse(userStr);

            const res = await fetch(`/api/reports?userId=${user.UserID}&filter=${filter}`);
            if (res.ok) {
                const data = await res.json();
                setReportData(data);
            }
        } catch (error) {
            console.error("Error fetching reports", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchReports();
    }, [filter]);

    const handleExport = () => {
        if (!reportData) return;

        let csv = "Date,Type,Category,Description,Amount\n";
        reportData.transactions.forEach((tx: any) => {
            const date = new Date(tx.date).toLocaleDateString();
            csv += `${date},${tx.type},"${tx.category}","${tx.desc || ''}",${tx.amount}\n`;
        });

        const blob = new Blob([csv], { type: 'text/csv' });
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.setAttribute('href', url);
        a.setAttribute('download', `financial-report-${filter}.csv`);
        a.click();
    };

    return (
        <div className="space-y-6">
            {/* Header & Controls */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-3xl font-bold text-white flex items-center gap-3">
                        <FileText className="w-8 h-8 text-fuchsia-400" />
                        Financial Reports
                    </h1>
                    <p className="text-zinc-400 mt-2">Comprehensive breakdown of your finances.</p>
                </div>
                <div className="flex items-center gap-3">
                    <select
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="bg-zinc-900 border border-white/10 rounded-xl px-4 py-2 text-sm text-white focus:outline-none focus:border-fuchsia-400"
                    >
                        <option value="all">All Time</option>
                        <option value="this_month">This Month</option>
                        <option value="last_month">Last Month</option>
                        <option value="this_year">This Year</option>
                    </select>

                    <button
                        onClick={handleExport}
                        disabled={loading || !reportData || reportData.transactions.length === 0}
                        className="flex items-center gap-2 px-4 py-2 bg-fuchsia-500 text-white rounded-xl font-bold hover:bg-fuchsia-600 transition-colors shadow-lg shadow-fuchsia-500/20 disabled:opacity-50"
                    >
                        <Download className="w-4 h-4" />
                        Export CSV
                    </button>
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col items-center justify-center h-64 border border-white/5 rounded-2xl bg-zinc-900/50 backdrop-blur-xl">
                    <div className="w-8 h-8 border-2 border-fuchsia-500/20 border-t-fuchsia-500 rounded-full animate-spin mb-4"></div>
                    <p className="text-zinc-400">Generating report...</p>
                </div>
            ) : !reportData ? (
                <div className="flex items-center justify-center h-64 border border-dashed border-white/10 rounded-2xl bg-white/5">
                    <p className="text-zinc-500">Failed to load reports.</p>
                </div>
            ) : (
                <>
                    {/* Summary Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/5 backdrop-blur-xl">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
                                    <TrendingUp className="w-5 h-5" />
                                </div>
                                <span className="text-sm font-medium text-zinc-400">Total Income</span>
                            </div>
                            <h3 className="text-3xl font-bold text-white tracking-tight">
                                ${reportData.summary.totalIncome.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </h3>
                        </div>

                        <div className="p-6 rounded-3xl bg-gradient-to-br from-zinc-900/80 to-zinc-900/40 border border-white/5 backdrop-blur-xl">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-red-500/10 text-red-400 rounded-xl">
                                    <TrendingDown className="w-5 h-5" />
                                </div>
                                <span className="text-sm font-medium text-zinc-400">Total Expense</span>
                            </div>
                            <h3 className="text-3xl font-bold text-white tracking-tight">
                                ${reportData.summary.totalExpense.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </h3>
                        </div>

                        <div className="p-6 rounded-3xl bg-gradient-to-br from-fuchsia-900/20 to-zinc-900/40 border border-fuchsia-500/20 backdrop-blur-xl">
                            <div className="flex items-center gap-3 mb-4">
                                <div className="p-3 bg-fuchsia-500/10 text-fuchsia-400 rounded-xl">
                                    <Wallet className="w-5 h-5" />
                                </div>
                                <span className="text-sm font-medium text-zinc-400">Net Balance</span>
                            </div>
                            <h3 className="text-3xl font-bold text-white tracking-tight">
                                ${reportData.summary.balance.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                            </h3>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                        {/* Expense Breakdown */}
                        <div className="lg:col-span-1 p-6 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-xl h-fit">
                            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                <PieIcon className="w-5 h-5 text-fuchsia-400" />
                                Expense Breakdown
                            </h3>

                            {reportData.expenseBreakdown.length > 0 ? (
                                <div className="space-y-4">
                                    {reportData.expenseBreakdown.map((item: any, i: number) => (
                                        <div key={i}>
                                            <div className="flex justify-between items-end mb-2">
                                                <span className="text-sm font-medium text-zinc-300">{item.category}</span>
                                                <span className="text-sm font-bold text-white">${item.amount.toLocaleString()}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <div className="h-2 flex-grow bg-zinc-800 rounded-full overflow-hidden">
                                                    <div
                                                        className="h-full bg-fuchsia-500 rounded-full"
                                                        style={{ width: `${Math.max(item.percentage, 2)}%` }} // minimum 2% for visibility 
                                                    />
                                                </div>
                                                <span className="text-xs text-zinc-500 w-8">{item.percentage.toFixed(0)}%</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm text-zinc-500 text-center py-4">No expenses recorded for this period.</p>
                            )}
                        </div>

                        {/* Recent Summary Transactions */}
                        <div className="lg:col-span-2 p-6 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-xl">
                            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                <Calendar className="w-5 h-5 text-indigo-400" />
                                Activity Feed
                            </h3>

                            {reportData.transactions.length > 0 ? (
                                <div className="space-y-3">
                                    {reportData.transactions.map((tx: any) => (
                                        <div key={tx.id} className="flex items-center justify-between p-3 rounded-2xl bg-white/5 hover:bg-white/10 transition-colors border border-transparent hover:border-white/5">
                                            <div className="flex items-center gap-4">
                                                <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${tx.type === 'income'
                                                        ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                                                        : 'bg-red-500/10 text-red-400 border border-red-500/20'
                                                    }`}>
                                                    {tx.type === 'income' ? <ArrowDownRight className="w-5 h-5" /> : <ArrowUpRight className="w-5 h-5" />}
                                                </div>
                                                <div>
                                                    <p className="font-medium text-white text-sm">{tx.desc || tx.category}</p>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        <span className="text-[10px] font-medium px-2 py-0.5 roundedbg-white/10 bg-white/5 text-zinc-400 border border-white/5">
                                                            {tx.category}
                                                        </span>
                                                        <span className="text-xs text-zinc-500">
                                                            {new Date(tx.date).toLocaleDateString()}
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className={`font-bold text-sm ${tx.type === 'income' ? 'text-emerald-400' : 'text-zinc-300'}`}>
                                                {tx.type === 'income' ? '+' : '-'}${tx.amount.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="h-32 flex items-center justify-center text-zinc-500">
                                    No transaction activity found.
                                </div>
                            )}
                        </div>
                    </div>
                </>
            )}
        </div>
    );
}
