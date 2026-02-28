"use client";
import Link from "next/link";
import { useState, useRef, useEffect, useMemo } from "react";
import { useStore } from "@/lib/store";

export function Header({ title, subtitle }: { title: string; subtitle: string }) {
  const [showNotifications, setShowNotifications] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const role = useStore((s) => s.role);
  const allNotifications = useStore((s) => s.notifications);
  const markNotificationRead = useStore((s) => s.markNotificationRead);
  const markAllNotificationsRead = useStore((s) => s.markAllNotificationsRead);

  const notifications = useMemo(
    () => allNotifications.filter((n) => n.forRole === role || n.forRole === "all"),
    [allNotifications, role]
  );
  const unreadCount = useMemo(
    () => allNotifications.filter((n) => !n.read && (n.forRole === role || n.forRole === "all")).length,
    [allNotifications, role]
  );

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setShowNotifications(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const typeIcons: Record<string, string> = {
    alert: "text-red-500",
    task: "text-amber-500",
    update: "text-blue-500",
    message: "text-purple-500",
    ai: "text-emerald-500",
  };

  return (
    <header className="sticky top-0 z-10 bg-[#F8F9FB]/80 backdrop-blur-xl border-b border-slate-200/60 px-6 py-3 flex items-center justify-between">
      <div>
        <h1 className="text-lg font-semibold text-slate-900">{title}</h1>
        <p className="text-xs text-slate-400">{subtitle}</p>
      </div>
      <div className="flex items-center gap-3">
        {/* Notification bell */}
        <div className="relative" ref={ref}>
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg hover:bg-slate-100 text-slate-400 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[18px] h-[18px] bg-red-500 rounded-full text-white text-[10px] font-bold flex items-center justify-center px-1">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notification dropdown */}
          {showNotifications && (
            <div className="absolute right-0 top-full mt-2 w-96 bg-white rounded-xl border border-slate-200 shadow-xl overflow-hidden z-50">
              <div className="px-4 py-3 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">Notifications</h3>
                {unreadCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-xs text-emerald-600 hover:text-emerald-700 font-medium"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-96 overflow-y-auto divide-y divide-slate-50">
                {notifications.slice(0, 10).map((n) => (
                  <Link
                    key={n.id}
                    href={n.orderId ? `/orders/${n.orderId}` : "#"}
                    onClick={() => {
                      markNotificationRead(n.id);
                      setShowNotifications(false);
                    }}
                    className={`block px-4 py-3 hover:bg-slate-50 transition-colors ${
                      !n.read ? "bg-emerald-50/30" : ""
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                        n.type === "alert" ? "bg-red-400" :
                        n.type === "ai" ? "bg-emerald-400" :
                        n.type === "task" ? "bg-amber-400" :
                        n.type === "message" ? "bg-purple-400" :
                        "bg-blue-400"
                      }`} />
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm ${!n.read ? "font-medium text-slate-800" : "text-slate-600"}`}>
                          {n.title}
                        </p>
                        <p className="text-xs text-slate-400 mt-0.5 line-clamp-2">{n.body}</p>
                        <p className="text-xs text-slate-300 mt-1">{n.timestamp}</p>
                      </div>
                      {!n.read && (
                        <div className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 shrink-0" />
                      )}
                    </div>
                  </Link>
                ))}
                {notifications.length === 0 && (
                  <div className="px-4 py-8 text-center text-sm text-slate-400">
                    No notifications
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        <Link href="/new-request" className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium flex items-center gap-2 transition-colors shadow-sm">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Request
        </Link>
      </div>
    </header>
  );
}
