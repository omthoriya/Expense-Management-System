"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import {
  Users,
  Receipt,
  TrendingUp,
  Layers,
  ArrowUpRight,
  ArrowDownRight,
  Activity,
  ShieldCheck,
  Database,
  Server,
  Clock
} from "lucide-react";

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    users: 0,
    expenses: 0,
    incomes: 0,
    categories: 0,
    recentActivities: []
  });

  useEffect(() => {
    async function fetchStats() {
      try {
        const res = await fetch("/api/admin/stats");
        if (res.ok) {
          const data = await res.json();
          setStats(data);
        }
      } catch (error) {
        console.error("Failed to fetch stats", error);
      }
    }

    fetchStats();
  }, []);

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

  return (
    <div className="min-h-screen p-6 space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
            Admin Overview
          </h1>
          <p className="text-zinc-400 mt-1">Monitor system performance and user metrics</p>
        </div>
        <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-full text-emerald-400 text-sm font-medium">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          System Operational
        </div>
      </div>

      {/* Stats Grid */}
      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <StatCard
          title="Total Users"
          value={stats.users}
          icon={Users}
          trend="+12%"
          color="blue"
          variants={item}
        />
        <StatCard
          title="Total Expenses"
          value={stats.expenses}
          icon={Receipt}
          trend="+5%"
          color="red"
          variants={item}
        />
        <StatCard
          title="Total Income"
          value={stats.incomes}
          icon={TrendingUp}
          trend="+8%"
          color="emerald"
          variants={item}
        />
        <StatCard
          title="Categories"
          value={stats.categories}
          icon={Layers}
          trend="+2"
          color="purple"
          variants={item}
        />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Recent Activity */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="lg:col-span-2 bg-gradient-to-br from-zinc-900/50 to-zinc-900/80 backdrop-blur-xl border border-white/5 rounded-3xl p-6"
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Activity className="w-5 h-5 text-blue-400" />
              System Activity
            </h2>
            <button className="text-xs text-blue-400 hover:text-blue-300 transition-colors">View All</button>
          </div>

          <div className="space-y-4">
            {stats.recentActivities && stats.recentActivities.length > 0 ? (
              stats.recentActivities.map((act: any, i: number) => (
                <div key={i} className="flex items-start gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors">
                  <div className="p-2 rounded-lg bg-blue-500/10 text-blue-400 mt-1 shrink-0">
                    <Activity className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-medium text-white line-clamp-1">{act.ExpenseDetail || "Recent Expense Recorded"}</h3>
                    <p className="text-zinc-400 text-sm mt-1">User generated a system event by recording their activity.</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-zinc-500">
                      <Clock className="w-3 h-3" />
                      <span>{new Date(act.ExpenseDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))
            ) : (
                <p className="text-zinc-500 text-sm text-center py-4">No recent activity detected.</p>
            )}
          </div>
        </motion.div>

        {/* System Health */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-zinc-900/50 to-zinc-900/80 backdrop-blur-xl border border-white/5 rounded-3xl p-6"
        >
          <h2 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <Server className="w-5 h-5 text-emerald-400" />
            Server Status
          </h2>

          <div className="space-y-6">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">CPU Usage</span>
                <span className="text-emerald-400 font-medium">12%</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full w-[12%] bg-emerald-500 rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">Memory</span>
                <span className="text-blue-400 font-medium">45%</span>
              </div>
              <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                <div className="h-full w-[45%] bg-blue-500 rounded-full" />
              </div>
            </div>

            <div>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-zinc-400">Database</span>
                <span className="text-purple-400 font-medium">Healthy</span>
              </div>
              <div className="flex items-center gap-2 mt-2 p-3 bg-purple-500/10 rounded-xl border border-purple-500/20">
                <Database className="w-4 h-4 text-purple-400" />
                <span className="text-xs text-purple-300">Connected (Latency: 24ms)</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon: Icon, trend, color, variants }: any) {
  const colors: Record<string, string> = {
    blue: "text-blue-400 bg-blue-500/10 border-blue-500/20",
    red: "text-red-400 bg-red-500/10 border-red-500/20",
    emerald: "text-emerald-400 bg-emerald-500/10 border-emerald-500/20",
    purple: "text-purple-400 bg-purple-500/10 border-purple-500/20",
  };

  const trendColor = trend.startsWith("+") ? "text-emerald-400" : "text-red-400";
  const TrendIcon = trend.startsWith("+") ? ArrowUpRight : ArrowDownRight;

  return (
    <motion.div
      variants={variants}
      className="bg-gradient-to-br from-zinc-900/80 to-zinc-900/50 backdrop-blur-xl border border-white/5 p-6 rounded-3xl hover:border-white/10 transition-colors group"
    >
      <div className="flex justify-between items-start mb-4">
        <div className={`p-3 rounded-2xl ${colors[color]} transition-transform group-hover:scale-110 duration-300`}>
          <Icon className="w-6 h-6" />
        </div>
        <div className={`flex items-center gap-1 text-xs font-bold ${trendColor} bg-white/5 px-2 py-1 rounded-full`}>
          <TrendIcon className="w-3 h-3" />
          {trend}
        </div>
      </div>
      <div>
        <h3 className="text-zinc-400 text-sm font-medium">{title}</h3>
        <p className="text-3xl font-bold text-white mt-1">
          {title.includes("Total") && !title.includes("Users") ? "$" : ""}
          {value?.toLocaleString(undefined, title.includes("Total") && !title.includes("Users") ? { minimumFractionDigits: 2 } : undefined) || 0}
        </p>
      </div>
    </motion.div>
  );
}
