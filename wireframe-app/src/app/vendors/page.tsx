"use client";
import { useState } from "react";
import { Header } from "@/components/Header";
import { useStore } from "@/lib/store";

export default function VendorsPage() {
  const vendors = useStore((s) => s.vendors);
  const orders = useStore((s) => s.orders);
  const [search, setSearch] = useState("");

  const filtered = search
    ? vendors.filter(
        (v) =>
          v.name.toLowerCase().includes(search.toLowerCase()) ||
          v.contact.toLowerCase().includes(search.toLowerCase()) ||
          v.email.toLowerCase().includes(search.toLowerCase()) ||
          (v.category || "").toLowerCase().includes(search.toLowerCase())
      )
    : vendors;

  return (
    <div>
      <Header title="Vendors" subtitle={`${vendors.length} active vendors`} />
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="relative">
            <svg
              className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search vendors..."
              className="pl-10 pr-4 py-2 border border-slate-200 rounded-lg text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 w-72"
            />
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            + Add Vendor
          </button>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-100 bg-slate-50/50">
                <th className="text-left px-5 py-3 font-medium text-slate-500">Vendor</th>
                <th className="text-left px-5 py-3 font-medium text-slate-500">Contact</th>
                <th className="text-left px-5 py-3 font-medium text-slate-500">Category</th>
                <th className="text-right px-5 py-3 font-medium text-slate-500">Orders</th>
                <th className="text-right px-5 py-3 font-medium text-slate-500">Total Spent</th>
                <th className="text-left px-5 py-3 font-medium text-slate-500">Avg Lead Time</th>
                <th className="text-left px-5 py-3 font-medium text-slate-500">Rating</th>
                <th className="text-left px-5 py-3 font-medium text-slate-500">Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => {
                const vendorOrders = orders.filter((o) => o.vendor === v.name);
                return (
                  <tr
                    key={v.id}
                    className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors cursor-pointer"
                  >
                    <td className="px-5 py-3">
                      <div>
                        <p className="font-medium text-slate-900">{v.name}</p>
                        <p className="text-xs text-slate-400">{v.email}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3 text-slate-600">{v.contact}</td>
                    <td className="px-5 py-3">
                      {v.category && (
                        <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                          {v.category}
                        </span>
                      )}
                    </td>
                    <td className="px-5 py-3 text-right text-slate-600">
                      {vendorOrders.length > 0 ? vendorOrders.length : v.orders}
                    </td>
                    <td className="px-5 py-3 text-right font-medium text-slate-900">{v.spent}</td>
                    <td className="px-5 py-3 text-slate-600">{v.avgLeadTime || "—"}</td>
                    <td className="px-5 py-3">
                      {v.rating ? (
                        <div className="flex items-center gap-1">
                          <span className="text-amber-500">★</span>
                          <span className="text-slate-700 font-medium">{v.rating}</span>
                          <span className="text-slate-400">/5</span>
                        </div>
                      ) : (
                        <span className="text-slate-400">—</span>
                      )}
                    </td>
                    <td className="px-5 py-3">
                      <span
                        className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                          v.status === "active"
                            ? "bg-emerald-50 text-emerald-600"
                            : v.status === "new"
                            ? "bg-blue-50 text-blue-600"
                            : "bg-slate-100 text-slate-500"
                        }`}
                      >
                        {v.status.charAt(0).toUpperCase() + v.status.slice(1)}
                      </span>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-5 py-12 text-center text-sm text-slate-400">
                    No vendors found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
