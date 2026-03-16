"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
    LayoutDashboard,
    Users,
    Settings,
    ShieldCheck,
    Activity,
    LogOut,
    Database,
    BarChart3,
    Receipt,
    TrendingUp,
    Layers,
    FolderTree,
    Briefcase,
    UserCheck,
    FileText
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: (string | undefined | null | false)[]) {
    return twMerge(clsx(inputs));
}

const adminNavItems = [
    { name: "Overview", href: "/admin-dashboard", icon: LayoutDashboard },
    { name: "Users", href: "/admin-dashboard/users", icon: Users },
    { name: "Expenses", href: "/admin-dashboard/expenses", icon: Receipt },
    { name: "Income", href: "/admin-dashboard/incomes", icon: TrendingUp },
    { name: "Projects", href: "/admin-dashboard/projects", icon: Briefcase },
    { name: "Reports", href: "/admin-dashboard/reports", icon: FileText },
    { name: "Settings", href: "/admin-dashboard/settings", icon: Settings },
];

export default function AdminSidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden lg:flex w-72 flex-col border-r border-white/10 bg-[#0A1016] text-white">
            <div className="h-20 flex items-center px-6 border-b border-white/10 bg-gradient-to-r from-blue-500/5 to-transparent">
                <div className="flex items-center gap-3 font-bold text-xl text-white">
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                        <ShieldCheck className="w-6 h-6 text-blue-400" />
                    </div>
                    <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                        AdminPanel
                    </span>
                </div>
            </div>

            <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                <div className="text-xs font-bold text-blue-400/80 uppercase tracking-widest mb-4 px-3">
                    Main Menu
                </div>

                {adminNavItems.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            className={cn(
                                "flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 group",
                                isActive
                                    ? "bg-blue-500/10 text-blue-400 shadow-lg shadow-blue-500/5 border border-blue-500/20"
                                    : "text-zinc-400 hover:bg-white/5 hover:text-white border border-transparent"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "w-5 h-5 transition-transform duration-300 group-hover:scale-110",
                                    isActive ? "text-blue-400" : "text-zinc-500 group-hover:text-zinc-300"
                                )}
                            />
                            {item.name}
                        </Link>
                    );
                })}


            </div>

            <div className="p-4 border-t border-white/10 bg-black/20">
                <div className="bg-gradient-to-br from-zinc-900 to-black rounded-xl p-4 mb-4 border border-white/5">
                    <div className="flex items-center gap-3 mb-2">
                        <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                            <span className="text-xs font-bold text-blue-400">AD</span>
                        </div>
                        <div>
                            <div className="text-sm font-medium text-white">Administrator</div>
                            <div className="text-xs text-zinc-500">super@admin.com</div>
                        </div>
                    </div>
                </div>

                <button className="flex w-full items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-all border border-red-500/10 hover:border-red-500/20">
                    <LogOut className="w-4 h-4" />
                    Sign Out
                </button>
            </div>
        </aside>
    );
}
