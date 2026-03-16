"use client";

import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Bell, Search, User, Menu, ChevronDown, LogOut } from "lucide-react";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const isAdmin = pathname.startsWith("/admin-dashboard");
  const title = isAdmin ? "Admin Dashboard" : "My Dashboard";

  const [userData, setUserData] = useState({
    name: "Loading...",
    role: isAdmin ? "Administrator" : "User"
  });

  const loadUser = () => {
    const userStr = localStorage.getItem("user");
    if (userStr) {
      const userObj = JSON.parse(userStr);
      setUserData({
        name: userObj.UserName || "User",
        role: userObj.Role || (isAdmin ? "Administrator" : "User")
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
    <header className="h-20 flex items-center justify-between px-6 md:px-8 border-b border-white/5 bg-[#050a09]/80 backdrop-blur-xl sticky top-0 z-30 transition-all">

      {/* Left Section: Mobile Menu & Title */}
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2 rounded-xl text-zinc-400 hover:text-white hover:bg-white/5 transition-colors">
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden md:block">
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-zinc-400">
            {title}
          </h1>
          <p className="text-xs text-zinc-500 font-medium">
            {isAdmin ? "System Overview" : "Financial Overview"}
          </p>
        </div>
      </div>

      {/* Center: Search (Hidden on Mobile) */}
      <div className="hidden md:flex flex-1 max-w-lg mx-8">
        <div className="relative w-full group">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-zinc-500 group-focus-within:text-[#83eb85] transition-colors" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2.5 bg-zinc-900/50 border border-white/5 rounded-xl text-sm text-zinc-200 placeholder-zinc-500 focus:outline-none focus:ring-1 focus:ring-[#83eb85]/50 focus:border-[#83eb85]/50 transition-all shadow-inner"
            placeholder="Search transactions, accounts..."
          />
          <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none">
            <span className="text-xs text-zinc-600 border border-zinc-800 rounded px-1.5 py-0.5">⌘K</span>
          </div>
        </div>
      </div>

      {/* Right Section: Actions & Profile */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <button className="relative p-2.5 rounded-full text-zinc-400 hover:text-white hover:bg-white/5 transition-all border border-transparent hover:border-white/5 group">
          <Bell className="w-5 h-5 group-hover:animate-swing" />
          <span className="absolute top-2 right-2.5 w-2 h-2 bg-red-500 rounded-full border-2 border-[#050a09]"></span>
        </button>

        <div className="h-8 w-px bg-white/5 mx-2 hidden sm:block"></div>

        {/* Profile Dropdown */}
        <div className="relative group/dropdown">
          <button className="flex items-center gap-3 pl-2 pr-1 py-1.5 rounded-full hover:bg-white/5 border border-transparent hover:border-white/5 transition-all group">
            <div className="hidden sm:flex flex-col items-end mr-1">
              <span className="text-xs font-bold leading-none text-white group-hover:text-[#83eb85] transition-colors">{userData.name}</span>
              <span className="text-[10px] text-zinc-500 leading-none mt-1 uppercase tracking-wide">{userData.role}</span>
            </div>
            <div className={`h-9 w-9 rounded-full flex items-center justify-center text-black shadow-lg ${isAdmin ? "bg-gradient-to-tr from-blue-400 to-indigo-500 shadow-blue-500/20" : "bg-gradient-to-tr from-[#83eb85] to-emerald-500 shadow-emerald-500/20"}`}>
              <User className="w-5 h-5" />
            </div>
            <ChevronDown className="w-4 h-4 text-zinc-500 group-hover:text-white transition-colors" />
          </button>

          {/* Hover Dropdown Menu */}
          <div className="absolute right-0 mt-2 w-48 bg-zinc-950 border border-white/10 rounded-xl shadow-2xl opacity-0 invisible group-hover/dropdown:opacity-100 group-hover/dropdown:visible transition-all duration-200 z-50">
            <div className="p-2">
              <button
                onClick={handleSignout}
                className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-400 hover:bg-red-500/10 rounded-lg transition-colors font-medium"
              >
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
