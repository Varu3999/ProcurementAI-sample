"use client";
import { useMemo, useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useStore } from "@/lib/store";
import { users } from "@/lib/types";
import type { Role } from "@/lib/types";

const nav = [
  { href: "/", label: "Dashboard", icon: "M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zm10 0a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" },
  { href: "/pipeline", label: "Pipeline", icon: "M9 17V7m0 10a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2h2a2 2 0 012 2m0 10a2 2 0 002 2h2a2 2 0 002-2M9 7a2 2 0 012-2h2a2 2 0 012 2m0 10V7m0 10a2 2 0 002 2h2a2 2 0 002-2V7a2 2 0 00-2-2h-2a2 2 0 00-2 2" },
  { href: "/orders", label: "Orders", icon: "M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" },
  { href: "/vendors", label: "Vendors", icon: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z" },
  { href: "/new-request", label: "New Request", icon: "M12 4v16m8-8H4" },
  { href: "/analytics", label: "Analytics", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" },
];

export function Sidebar() {
  const pathname = usePathname();
  const role = useStore((s) => s.role);
  const setRole = useStore((s) => s.setRole);
  const orders = useStore((s) => s.orders);
  const vendors = useStore((s) => s.vendors);
  const notifications = useStore((s) => s.notifications);
  const unreadCount = useMemo(
    () => notifications.filter((n) => !n.read && (n.forRole === role || n.forRole === "all")).length,
    [notifications, role]
  );
  const resetToSeed = useStore((s) => s.resetToSeed);
  const user = users[role];
  const activeOrderCount = orders.filter(o => o.stage !== "delivered").length;

  const [collapsed, setCollapsed] = useState(true);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    setCollapsed(!mq.matches);
    const handler = (e: MediaQueryListEvent) => setCollapsed(!e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <aside
      className={`bg-white border-r border-slate-200 flex flex-col shrink-0 transition-all duration-200 ${
        collapsed ? "w-[68px]" : "w-64"
      }`}
    >
      {/* Logo + toggle */}
      <div className="p-3 border-b border-slate-100">
        <div className="flex items-center gap-2.5">
          <button
            onClick={() => setCollapsed(!collapsed)}
            className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-bold text-sm shrink-0 hover:bg-emerald-600 transition-colors"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            V
          </button>
          {!collapsed && (
            <span className="text-lg font-bold text-slate-900 whitespace-nowrap">Valued AI</span>
          )}
        </div>
        {!collapsed && (
          <p className="text-xs text-slate-400 mt-1">Apex Manufacturing</p>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 p-2 space-y-0.5">
        {nav.map(({ href, label, icon }) => {
          const active = pathname === href || (href !== "/" && pathname.startsWith(href));
          const isNewRequest = href === "/new-request";
          const badge =
            label === "Orders" ? String(activeOrderCount) :
            label === "Vendors" ? String(vendors.length) :
            undefined;

          return (
            <Link
              key={href}
              href={href}
              title={collapsed ? label : undefined}
              className={`flex items-center gap-3 rounded-lg text-sm font-medium transition-colors ${
                collapsed ? "justify-center px-2 py-2.5" : "px-3 py-2.5"
              } ${
                isNewRequest
                  ? "bg-emerald-500 text-white hover:bg-emerald-600 mt-2"
                  : active
                    ? "bg-emerald-50 text-emerald-700"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-700"
              }`}
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={icon} />
              </svg>
              {!collapsed && (
                <>
                  {label}
                  {badge && (
                    <span className={`ml-auto text-xs px-2 py-0.5 rounded-full ${
                      active ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-500"
                    }`}>
                      {badge}
                    </span>
                  )}
                </>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Role switcher */}
      {!collapsed ? (
        <div className="p-3 border-t border-slate-100">
          <p className="text-xs text-slate-400 mb-2 px-3">Demo: Switch View</p>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-600 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
          >
            <option value="sc">SC / Procurement (Dana)</option>
            <option value="engineer">Engineer (James)</option>
            <option value="finance">Finance (Sarah)</option>
          </select>
          <button
            onClick={resetToSeed}
            className="mt-2 w-full text-xs text-slate-400 hover:text-slate-600 transition-colors py-1"
          >
            Reset demo data
          </button>
        </div>
      ) : (
        <div className="p-2 border-t border-slate-100 flex flex-col items-center gap-1">
          <button
            onClick={resetToSeed}
            title="Reset demo data"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:bg-slate-100 hover:text-slate-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          </button>
        </div>
      )}

      {/* User */}
      <div className={`border-t border-slate-100 ${collapsed ? "p-2 flex justify-center" : "p-4"}`}>
        <div className={`flex items-center ${collapsed ? "justify-center" : "gap-3"}`}>
          <div className="w-8 h-8 rounded-full bg-emerald-500 flex items-center justify-center text-white text-sm font-medium shrink-0 relative">
            {user.initials}
            {collapsed && unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] flex items-center justify-center font-medium">
                {unreadCount}
              </span>
            )}
          </div>
          {!collapsed && (
            <>
              <div>
                <p className="text-sm font-medium text-slate-800">{user.name}</p>
                <p className="text-xs text-slate-400">{user.role}</p>
              </div>
              {unreadCount > 0 && (
                <span className="ml-auto w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center font-medium">
                  {unreadCount}
                </span>
              )}
            </>
          )}
        </div>
      </div>
    </aside>
  );
}
