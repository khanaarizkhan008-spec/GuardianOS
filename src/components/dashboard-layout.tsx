"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Shield,
  LayoutDashboard,
  PlusCircle,
  Search,
  MessageSquare,
  BarChart3,
  Settings,
  Users,
  Building,
  Bell,
  Menu,
  X,
  LogOut,
  User,
  Activity,
  Layers,
  MapPin,
  ChevronDown
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { api } from "@/lib/api";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export function DashboardLayout({ children }: DashboardLayoutProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [currentUser, setCurrentUser] = useState({ role: "citizen", name: "Mohammad Aariz" });
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isRoleDropdownOpen, setIsRoleDropdownOpen] = useState(false);
  const [notifications, setNotifications] = useState([
    { id: 1, text: "Complaint COMP-2026-001 updated to In Progress", unread: true },
    { id: 2, text: "Pothole hazard verification assigned to Works Dept", unread: true }
  ]);
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    setCurrentUser(api.getCurrentUser());
  }, []);

  const handleRoleChange = (role: "citizen" | "admin" | "department") => {
    const names = {
      citizen: "Aariz Khan (Citizen)",
      admin: "Sarah Jenkins (System Admin)",
      department: "Director Vance (Public Works)"
    };
    const updated = api.setCurrentUser(role, names[role]);
    setCurrentUser(updated);
    setIsRoleDropdownOpen(false);

    // Redirect to correct dashboard homepage for the role
    if (role === "citizen") router.push("/dashboard");
    else if (role === "admin") router.push("/dashboard/admin");
    else if (role === "department") router.push("/dashboard/department");
  };

  const menuItems = [
    // Citizen Items
    {
      name: "Dashboard",
      href: "/dashboard",
      icon: LayoutDashboard,
      roles: ["citizen"]
    },
    {
      name: "Submit Complaint",
      href: "/dashboard/submit",
      icon: PlusCircle,
      roles: ["citizen"]
    },
    {
      name: "Complaint Tracking",
      href: "/dashboard/track",
      icon: Search,
      roles: ["citizen"]
    },
    {
      name: "AI Assistant",
      href: "/dashboard/chat",
      icon: MessageSquare,
      roles: ["citizen", "admin", "department"]
    },
    // Admin Items
    {
      name: "Admin Center",
      href: "/dashboard/admin",
      icon: Shield,
      roles: ["admin"]
    },
    // Department Items
    {
      name: "Department Ops",
      href: "/dashboard/department",
      icon: Building,
      roles: ["department"]
    },
    // Shared / Manager Items
    {
      name: "Analytics & Health",
      href: "/dashboard/analytics",
      icon: BarChart3,
      roles: ["citizen", "admin", "department"]
    },
    {
      name: "Settings",
      href: "/dashboard/settings",
      icon: Settings,
      roles: ["citizen", "admin", "department"]
    }
  ];

  const filteredMenuItems = menuItems.filter(item =>
    item.roles.includes(currentUser.role)
  );

  return (
    <div className="min-h-screen bg-[#050505] text-zinc-100 flex flex-col font-sans selection:bg-white/20 selection:text-white">
      {/* Background radial gradient decoration */}
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top_right,rgba(124,58,237,0.06),transparent_40%),radial-gradient(circle_at_bottom_left,rgba(59,130,246,0.05),transparent_40%)] pointer-events-none z-0" />

      {/* TOP HEADER */}
      <header className="sticky top-0 z-40 w-full border-b border-white/5 bg-[#050505]/75 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500 to-blue-600 flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-105 transition-all">
              <Shield size={18} className="text-white" />
            </div>
            <div>
              <span className="font-bold tracking-tight text-white group-hover:text-zinc-200 transition-colors">
                Guardian<span className="text-indigo-400 font-semibold">OS</span>
              </span>
              <span className="block text-[9px] text-zinc-500 font-mono leading-none">
                MUNICIPAL SHIELD
              </span>
            </div>
          </Link>

          {/* Desktop Right items */}
          <div className="hidden md:flex items-center gap-4">
            {/* Quick Role Switcher Dropdown (Useful for testing FastAPI and components interaction) */}
            <div className="relative">
              <button
                onClick={() => setIsRoleDropdownOpen(!isRoleDropdownOpen)}
                className="flex items-center gap-2 bg-zinc-900 border border-white/10 hover:border-white/20 px-3 py-1.5 rounded-full text-xs font-medium cursor-pointer"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-zinc-400">Role:</span>
                <span className="text-white capitalize">{currentUser.role}</span>
                <ChevronDown size={12} className="text-zinc-500" />
              </button>

              <AnimatePresence>
                {isRoleDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 mt-2 w-48 bg-zinc-950/95 border border-white/10 rounded-2xl p-1.5 shadow-2xl z-50 backdrop-blur-xl"
                  >
                    <div className="text-[10px] text-zinc-500 px-3 py-1.5 font-mono">TEST ROLE VIEWS</div>
                    {(["citizen", "department", "admin"] as const).map(role => (
                      <button
                        key={role}
                        onClick={() => handleRoleChange(role)}
                        className={`w-full text-left px-3 py-2 rounded-xl text-xs capitalize cursor-pointer transition-all ${
                          currentUser.role === role
                            ? "bg-white text-zinc-950 font-semibold"
                            : "text-zinc-400 hover:text-white hover:bg-white/5"
                        }`}
                      >
                        {role === "department" ? "department staff" : role}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Notification Bell */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-9 h-9 rounded-full bg-white/[0.03] border border-white/5 hover:bg-white/[0.08] flex items-center justify-center relative cursor-pointer"
              >
                <Bell size={16} className="text-zinc-400 hover:text-white" />
                {notifications.length > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-500" />
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-zinc-950/95 border border-white/10 rounded-2xl p-4 shadow-2xl z-50 backdrop-blur-xl">
                  <div className="flex justify-between items-center mb-3">
                    <h5 className="text-xs font-semibold text-white">Notifications</h5>
                    <button
                      onClick={() => setNotifications([])}
                      className="text-[10px] text-zinc-500 hover:text-white"
                    >
                      Clear all
                    </button>
                  </div>
                  <div className="space-y-2.5">
                    {notifications.length === 0 ? (
                      <p className="text-xs text-zinc-500 text-center py-2">No new notifications</p>
                    ) : (
                      notifications.map(n => (
                        <div key={n.id} className="text-xs p-2 rounded-lg bg-white/[0.02] border border-white/5">
                          <p className="text-zinc-300">{n.text}</p>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* User Profile */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-white/10">
              <div className="w-8 h-8 rounded-full bg-indigo-500/10 border border-indigo-500/30 flex items-center justify-center">
                <User size={14} className="text-indigo-400" />
              </div>
              <div className="text-left">
                <span className="block text-xs font-semibold text-white leading-none">{currentUser.name}</span>
                <span className="text-[10px] text-zinc-500 leading-none block capitalize">{currentUser.role}</span>
              </div>
            </div>

            <Link href="/auth">
              <button className="w-9 h-9 rounded-full bg-red-500/10 hover:bg-red-500/20 flex items-center justify-center text-red-400 transition-all border border-red-500/20 cursor-pointer">
                <LogOut size={14} />
              </button>
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden w-10 h-10 rounded-full bg-white/[0.03] border border-white/5 flex items-center justify-center text-zinc-400"
          >
            {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </header>

      {/* DASHBOARD WORKSPACE */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 py-8 flex gap-8 z-10">
        {/* SIDE NAVIGATION (DESKTOP) */}
        <aside className="hidden md:block w-64 shrink-0">
          <nav className="sticky top-24 space-y-1.5">
            <div className="text-[10px] font-mono tracking-widest text-zinc-600 px-3.5 mb-2.5">
              NAVIGATION
            </div>
            {filteredMenuItems.map(item => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link key={item.name} href={item.href}>
                  <button
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                      isActive
                        ? "bg-white text-zinc-950 font-semibold shadow-[0_4px_12px_rgba(255,255,255,0.08)]"
                        : "text-zinc-400 hover:text-white hover:bg-white/[0.03]"
                    }`}
                  >
                    <Icon size={18} className={isActive ? "text-zinc-950" : "text-zinc-400 group-hover:text-white"} />
                    <span>{item.name}</span>
                  </button>
                </Link>
              );
            })}

            <div className="pt-8 mt-8 border-t border-white/5 space-y-4">
              <div className="text-[10px] font-mono tracking-widest text-zinc-600 px-3.5">
                SYSTEM HEALTH
              </div>
              <div className="px-3.5 space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500">API Connection</span>
                  <span className="flex items-center gap-1.5 text-emerald-400 font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    Online
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500">FastAPI Port</span>
                  <span className="font-mono text-zinc-400">:8000</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-zinc-500">Database Engine</span>
                  <span className="text-zinc-400 font-medium">Local/Hybrid</span>
                </div>
              </div>
            </div>
          </nav>
        </aside>

        {/* MAIN VIEW AREA */}
        <main className="flex-1 min-w-0">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          >
            {children}
          </motion.div>
        </main>
      </div>

      {/* MOBILE MENU NAVIGATION OVERLAY */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-0 top-16 bg-[#050505] border-b border-white/10 z-50 px-6 py-8 md:hidden flex flex-col gap-6"
          >
            <div className="flex flex-col gap-2">
              <div className="text-xs text-zinc-500 uppercase font-mono tracking-wider">Quick Switch Role</div>
              <div className="grid grid-cols-3 gap-2">
                {(["citizen", "department", "admin"] as const).map(role => (
                  <button
                    key={role}
                    onClick={() => {
                      handleRoleChange(role);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`px-3 py-2 rounded-lg text-xs capitalize text-center ${
                      currentUser.role === role
                        ? "bg-indigo-500 text-white font-semibold"
                        : "bg-zinc-900 text-zinc-400 hover:text-white"
                    }`}
                  >
                    {role}
                  </button>
                ))}
              </div>
            </div>

            <nav className="flex flex-col gap-1.5">
              <div className="text-[10px] font-mono tracking-widest text-zinc-600 mb-2">MENU</div>
              {filteredMenuItems.map(item => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <Link key={item.name} href={item.href} onClick={() => setIsMobileMenuOpen(false)}>
                    <button
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                        isActive ? "bg-white text-zinc-950" : "text-zinc-400 hover:text-white"
                      }`}
                    >
                      <Icon size={18} />
                      <span>{item.name}</span>
                    </button>
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-white/5 pt-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-zinc-900 flex items-center justify-center">
                  <User size={14} />
                </div>
                <div className="text-left">
                  <span className="block text-xs font-semibold text-white leading-none">{currentUser.name}</span>
                  <span className="text-[10px] text-zinc-500 uppercase leading-none block">{currentUser.role}</span>
                </div>
              </div>
              <Link href="/auth" onClick={() => setIsMobileMenuOpen(false)}>
                <button className="flex items-center gap-2 text-xs text-red-400 px-3 py-1.5 rounded-lg bg-red-500/10 border border-red-500/20">
                  <LogOut size={12} />
                  <span>Log out</span>
                </button>
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
