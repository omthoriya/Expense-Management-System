"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  Wallet,
  DollarSign,
  MoreHorizontal,
  Calendar,
  Filter,
  Download,
  ShoppingBag,
  Coffee,
  Car,
  Home as HomeIcon,
  CreditCard,
  PieChart,
  Activity
} from "lucide-react";

const cards = [
  { type: "Visa", number: "**** 4589", balance: "$12,450", color: "from-zinc-900 to-black", icon: CreditCard },
  { type: "Mastercard", number: "**** 9012", balance: "$3,820", color: "from-[#83eb85] to-emerald-600", icon: Wallet },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1 }
};

export default function Dashboard() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const userStr = localStorage.getItem("user");
        if (!userStr) return;
        const user = JSON.parse(userStr);

        const res = await fetch(`/api/dashboard?userId=${user.UserID}`);
        if (res.ok) {
          const result = await res.json();
          setData(result);
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Total Balance",
      amount: `$${data?.stats?.totalBalance?.toLocaleString(undefined, { minimumFractionDigits: 2 }) || "0.00"}`,
      change: "+2.5%",
      trend: "up",
      icon: Wallet,
      color: "from-emerald-400 to-emerald-600",
      bg: "bg-emerald-500/10",
    },
    {
      title: "Total Income",
      amount: `$${data?.stats?.totalIncome?.toLocaleString(undefined, { minimumFractionDigits: 2 }) || "0.00"}`,
      change: "+12%",
      trend: "up",
      icon: ArrowDownRight,
      color: "from-blue-400 to-blue-600",
      bg: "bg-blue-500/10",
    },
    {
      title: "Total Expenses",
      amount: `$${data?.stats?.totalExpenses?.toLocaleString(undefined, { minimumFractionDigits: 2 }) || "0.00"}`,
      change: "-4.2%",
      trend: "down",
      icon: ArrowUpRight,
      color: "from-red-400 to-red-600",
      bg: "bg-red-500/10",
    },
    {
      title: "Total Savings",
      amount: `$${data?.stats?.totalSavings?.toLocaleString(undefined, { minimumFractionDigits: 2 }) || "0.00"}`,
      change: "+8.1%",
      trend: "up",
      icon: DollarSign,
      color: "from-purple-400 to-purple-600",
      bg: "bg-purple-500/10",
    },
  ];

  const transactions = data?.transactions?.map((tx: any, index: number) => {
    const isIncome = tx.type === "income";
    const Icon = isIncome ? Wallet : ShoppingBag;
    const colors = [
      "bg-orange-500/10 text-orange-400 border-orange-500/20",
      "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
      "bg-amber-500/10 text-amber-400 border-amber-500/20",
      "bg-blue-500/10 text-blue-400 border-blue-500/20",
      "bg-indigo-500/10 text-indigo-400 border-indigo-500/20"
    ];

    return {
      id: tx.id,
      name: tx.name,
      date: new Date(tx.date).toLocaleString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
      amount: `${isIncome ? "+" : "-"}$${Math.abs(tx.amount).toLocaleString(undefined, { minimumFractionDigits: 2 })}`,
      type: tx.type,
      category: tx.category,
      icon: Icon,
      color: colors[index % colors.length]
    };
  }) || [];

  return (
    <div className="min-h-screen p-6 space-y-8 text-zinc-100">

      {/* Header Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
      >
        <div>
          <h2 className="text-2xl font-bold">Financial Overview</h2>
          <p className="text-zinc-400 text-sm">Track your efficient growth</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="flex items-center gap-2 px-4 py-2 bg-zinc-900/50 border border-white/5 rounded-xl text-sm font-medium hover:bg-white/5 transition-colors text-zinc-300">
            <Calendar className="w-4 h-4 text-zinc-500" />
            <span>{new Date().toLocaleString('default', { month: 'short', year: 'numeric' })}</span>
          </button>
          <button className="flex items-center gap-2 px-4 py-2 bg-[#83eb85] text-black rounded-xl text-sm font-bold hover:opacity-90 transition-all shadow-lg shadow-[#83eb85]/20">
            <Download className="w-4 h-4" />
            <span>Export Report</span>
          </button>
        </div>
      </motion.div>

      {/* Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid gap-6 md:grid-cols-2 lg:grid-cols-4"
      >
        {stats.map((stat, i) => (
          <motion.div
            variants={item}
            key={i}
            className="p-6 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-xl hover:border-white/10 transition-all duration-300 group"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`p-3 rounded-2xl bg-gradient-to-br ${stat.color} text-white shadow-lg`}>
                <stat.icon className="w-5 h-5" />
              </div>
              <span className={`flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-full border border-white/5 ${stat.trend === "up" ? "text-emerald-400 bg-emerald-500/10" : "text-red-400 bg-red-500/10"}`}>
                {stat.trend === "up" ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                {stat.change}
              </span>
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-400">{stat.title}</p>
              <h3 className="text-2xl font-bold mt-1 text-white tracking-tight">
                {loading ? "..." : stat.amount}
              </h3>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Main Content Split */}
      <div className="grid lg:grid-cols-3 gap-8">

        {/* Left Column: Analytics & Cards */}
        <div className="lg:col-span-2 space-y-8">
          {/* Chart Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="p-6 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-xl"
          >
            <div className="flex items-center justify-between mb-8">
              <div>
                <h3 className="font-bold text-lg flex items-center gap-2">
                  <Activity className="w-5 h-5 text-[#83eb85]" />
                  Analytics
                </h3>
                <p className="text-sm text-zinc-500">Income vs Expenses</p>
              </div>
              <button className="p-2 hover:bg-white/5 rounded-lg transition-colors">
                <MoreHorizontal className="w-5 h-5 text-zinc-500" />
              </button>
            </div>

            {/* Real Chart Data from Database */}
            <div className="h-64 flex items-end justify-between gap-3 px-2">
              {(data?.chartData || Array(12).fill({ heightPercent: 10, rawIncome: 0 })).map((monthData: any, i: number) => (
                <div key={i} className="group relative flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  {/* Tooltip on hover */}
                  <div className="absolute -top-10 bg-zinc-800 text-white text-xs px-2 py-1 rounded shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all whitespace-nowrap z-10">
                    ${Math.round(monthData.rawIncome || 0).toLocaleString()}
                  </div>

                  <div
                    className="w-full bg-zinc-800/50 rounded-t-lg relative overflow-hidden group-hover:bg-[#83eb85]/10 transition-all duration-500"
                    style={{ height: `${monthData.heightPercent}%` }}
                  >
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#83eb85] to-emerald-500 opacity-60 group-hover:opacity-100 transition-opacity h-full rounded-t-lg" />
                  </div>
                  <span className="text-[10px] text-zinc-500 font-medium hidden sm:block">
                    {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* My Cards Section - Keeping static as there are no database tables for cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {cards.map((card, i) => (
              <div key={i} className={`p-6 rounded-3xl bg-gradient-to-br ${card.color} text-white relative overflow-hidden group shadow-xl`}>
                <div className="absolute top-0 right-0 p-32 bg-white/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
                <div className="relative z-10 flex justify-between items-start">
                  <div>
                    <p className="text-white/60 text-sm font-medium mb-1">Current Balance</p>
                    <h3 className="text-2xl font-bold tracking-tight">{card.balance}</h3>
                  </div>
                  <card.icon className="w-8 h-8 text-white/80" />
                </div>
                <div className="relative z-10 mt-8 flex justify-between items-end">
                  <div>
                    <p className="text-xs text-white/50 mb-1">{card.type}</p>
                    <p className="font-mono text-lg tracking-wider opacity-90">{card.number}</p>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
                    <div className="w-2 h-2 rounded-full bg-white animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Right Column: Transactions */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.6 }}
          className="p-6 rounded-3xl bg-zinc-900/40 border border-white/5 backdrop-blur-xl h-fit sticky top-24"
        >
          <div className="flex items-center justify-between mb-8">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <PieChart className="w-5 h-5 text-blue-400" />
              Transactions
            </h3>
            <button className="text-xs font-bold text-[#83eb85] hover:text-[#83eb85]/80 transition-colors uppercase tracking-wider">View All</button>
          </div>

          <div className="space-y-2">
            {loading ? (
              <p className="text-zinc-500 text-sm text-center py-4">Loading transactions...</p>
            ) : transactions.length > 0 ? (
              transactions.map((tx: any) => (
                <div key={tx.id} className="flex items-center justify-between group cursor-pointer p-4 hover:bg-white/5 rounded-2xl transition-all border border-transparent hover:border-white/5">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${tx.color} border shadow-lg group-hover:scale-105 transition-transform`}>
                      <tx.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-zinc-200 group-hover:text-white transition-colors">{tx.name}</h4>
                      <p className="text-xs text-zinc-500 mt-0.5">{tx.date}</p>
                    </div>
                  </div>
                  <div className={`text-right font-bold text-sm ${tx.type === 'income' ? 'text-emerald-400' : 'text-zinc-200'}`}>
                    {tx.amount}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-zinc-500 text-sm py-4 text-center">No recent transactions.</p>
            )}
          </div>

          <button className="w-full mt-8 py-4 rounded-2xl border border-dashed border-zinc-700 text-sm font-medium text-zinc-500 hover:bg-white/5 hover:text-white hover:border-[#83eb85]/30 transition-all flex items-center justify-center gap-2 group">
            <Filter className="w-4 h-4 group-hover:text-[#83eb85] transition-colors" />
            Filter Transactions
          </button>
        </motion.div>

      </div>
    </div>
  );
}