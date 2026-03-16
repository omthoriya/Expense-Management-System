"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  Users,
  Receipt,
  TrendingUp,
  PieChart,
  Wallet,
  LogOut,
  CreditCard,
  Briefcase,
  UserCheck,
  FileText,
  User as UserIcon
} from "lucide-react";
import { clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: (string | undefined | null | false)[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "My Expenses", href: "/dashboard/expenses", icon: Receipt },
  { name: "My Income", href: "/dashboard/incomes", icon: TrendingUp },
  { name: "Categories", href: "/dashboard/categories", icon: PieChart },
  { name: "Projects", href: "/dashboard/projects", icon: Briefcase },
  { name: "Peoples", href: "/dashboard/peoples", icon: UserCheck },
  { name: "Reports", href: "/dashboard/reports", icon: FileText },
  { name: "Profile", href: "/dashboard/profile", icon: UserIcon },
];

export default function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const [userData, setUserData] = useState({
    name: "Loading...",
    email: "loading...",
    initials: "U"
  });

  const loadUser = () => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const userObj = JSON.parse(userStr);
      setUserData({
        name: userObj.UserName || "User",
        email: userObj.EmailAddress || "user@example.com",
        initials: userObj.UserName ? userObj.UserName.substring(0, 2).toUpperCase() : "U"
      });
    }
  };

  useEffect(() => {
    loadUser();
    window.addEventListener('userUpdated', loadUser);
    return () => window.removeEventListener('userUpdated', loadUser);
  }, []);

  const handleSignout = () => {
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <aside className="hidden lg:flex w-72 flex-col border-r border-white/5 bg-[#050a09] text-white">
      {/* Logo Section */}
      <div className="h-20 flex items-center px-6 border-b border-white/5 bg-gradient-to-r from-emerald-500/5 to-transparent">
        <div className="flex items-center gap-3 font-bold text-xl text-white">
          <div className="p-2 bg-gradient-to-tr from-[#83eb85] to-emerald-500 rounded-lg shadow-lg shadow-emerald-500/20">
            <Wallet className="w-6 h-6 text-black" />
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-emerald-200">
            ExpenseFlow
          </span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
        <div className="text-xs font-bold text-emerald-500/80 uppercase tracking-widest mb-4 px-3">
          Dashboard
        </div>

        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium transition-all duration-300 group",
                isActive
                  ? "bg-emerald-500/10 text-[#83eb85] shadow-lg shadow-emerald-500/5 border border-emerald-500/20"
                  : "text-zinc-400 hover:bg-white/5 hover:text-white border border-transparent"
              )}
            >
              <item.icon
                className={cn(
                  "w-5 h-5 transition-transform duration-300 group-hover:scale-110",
                  isActive ? "text-[#83eb85]" : "text-zinc-500 group-hover:text-zinc-300"
                )}
              />
              {item.name}
            </Link>
          );
        })}
      </div>

      {/* User Footer */}
      <div className="p-4 border-t border-white/5 bg-black/20">
        <div className="bg-gradient-to-br from-zinc-900 to-black rounded-xl p-3 mb-3 border border-white/5 group hover:border-[#83eb85]/20 transition-colors cursor-pointer">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-emerald-500 to-[#83eb85] p-[1px]">
              <div className="w-full h-full rounded-full bg-black flex items-center justify-center">
                <span className="text-xs font-bold text-[#83eb85]">{userData.initials}</span>
              </div>
            </div>
            <div className="flex-1 min-w-0">
              <div className="text-sm font-medium text-white truncate">{userData.name}</div>
              <div className="text-xs text-zinc-500 truncate">{userData.email}</div>
            </div>
          </div>
        </div>

        <button
          onClick={handleSignout}
          className="flex w-full items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-sm font-medium text-zinc-400 hover:bg-red-500/10 hover:text-red-400 transition-all border border-transparent hover:border-red-500/10"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>
    </aside>
  );
}
