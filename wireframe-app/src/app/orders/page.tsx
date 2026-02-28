"use client";
import { useState, useMemo } from "react";
import { Header } from "@/components/Header";
import { useStore } from "@/lib/store";
import { stageLabels, stageColors } from "@/lib/types";

export default function OrdersPage() {
  const orders = useStore((s) => s.orders);
  const searchQuery = useStore((s) => s.searchQuery);
  const setSearchQuery = useStore((s) => s.setSearchQuery);
  const orderTypeFilter = useStore((s) => s.orderTypeFilter);
  const setOrderTypeFilter = useStore((s) => s.setOrderTypeFilter);
  const [showAtRisk, setShowAtRisk] = useState(false);

  const filtered = useMemo(() => {
    let f = orders;
    if (orderTypeFilter !== "all") f = f.filter((o) => o.type === orderTypeFilter);
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      f = f.filter(
        (o) =>
          o.id.toLowerCase().includes(q) ||
          o.vendor.toLowerCase().includes(q) ||
          o.items.toLowerCase().includes(q) ||
          o.project.toLowerCase().includes(q) ||
          o.requestedBy.toLowerCase().includes(q)
      );
    }
    return f;
  }, [orders, orderTypeFilter, searchQuery]);
  const vendorCount = orders.filter((o) => o.type === "vendor").length;
  const marketplaceCount = orders.filter((o) => o.type === "marketplace").length;
  const atRiskCount = orders.filter((o) => o.atRisk).length;

  const tabs = [
    { key: "all", label: "All Orders", count: orders.length },
    { key: "vendor", label: "Vendor", count: vendorCount },
    { key: "marketplace", label: "Marketplace", count: marketplaceCount },
    { key: "risk", label: "At Risk", count: atRiskCount },
  ];

  const displayOrders = showAtRisk ? filtered.filter((o) => o.atRisk) : filtered;

  return (
    <>
      <Header title="All Orders" subtitle={`${orders.length} orders`} />
      <div className="p-6">
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div className="flex gap-1 bg-slate-100 rounded-lg p-0.5">
              {tabs.map((tab) => {
                const isActive =
                  tab.key === "risk"
                    ? showAtRisk
                    : !showAtRisk && orderTypeFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    onClick={() => {
                      if (tab.key === "risk") {
                        setShowAtRisk(true);
                        setOrderTypeFilter("all");
                      } else {
                        setShowAtRisk(false);
                        setOrderTypeFilter(tab.key as "all" | "vendor" | "marketplace");
                      }
                    }}
                    className={`text-sm px-3 py-1.5 rounded-md transition-colors font-medium ${
                      isActive
                        ? "bg-white shadow-sm text-slate-700"
                        : "text-slate-500 hover:text-slate-600"
                    }`}
                  >
                    {tab.label} ({tab.count})
                  </button>
                );
              })}
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search orders..."
              className="bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 text-sm text-slate-600 w-64 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
            />
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                  <th className="px-5 py-3 text-left font-medium">Order</th>
                  <th className="px-5 py-3 text-left font-medium">Type</th>
                  <th className="px-5 py-3 text-left font-medium">Vendor</th>
                  <th className="px-5 py-3 text-left font-medium">Items</th>
                  <th className="px-5 py-3 text-left font-medium">Amount</th>
                  <th className="px-5 py-3 text-left font-medium">Stage</th>
                  <th className="px-5 py-3 text-left font-medium">Assigned</th>
                  <th className="px-5 py-3 text-left font-medium">Time</th>
                  <th className="px-5 py-3 text-left font-medium">Needed By</th>
                  <th className="px-5 py-3 text-left font-medium">ETA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {displayOrders.map((o) => (
                  <tr
                    key={o.id}
                    className="hover:bg-slate-50/50 cursor-pointer"
                    onClick={() => (window.location.href = `/orders/${o.id}`)}
                  >
                    <td className="px-5 py-3 text-sm font-medium text-slate-800">{o.id}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                        o.type === "vendor" ? "bg-slate-100 text-slate-500" : "bg-emerald-50 text-emerald-600"
                      }`}>
                        {o.type === "vendor" ? "Vendor" : "Market"}
                      </span>
                    </td>
                    <td className="px-5 py-3 text-sm text-slate-600">{o.vendor}</td>
                    <td className="px-5 py-3 text-sm text-slate-500">{o.items} ({o.quantity})</td>
                    <td className="px-5 py-3 text-sm text-slate-700">{o.amount}</td>
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${stageColors[o.stage]}`}>
                        {stageLabels[o.stage]}
                      </span>
                    </td>
                    <td className={`px-5 py-3 text-sm ${o.overdue ? "text-red-500 font-medium" : "text-slate-500"}`}>
                      {o.assignedTo}
                    </td>
                    <td className={`px-5 py-3 text-sm ${o.overdue ? "text-red-500" : "text-slate-500"}`}>
                      {o.overdue ? `${o.timeInStage} late` : o.timeInStage}
                    </td>
                    <td className={`px-5 py-3 text-sm ${o.atRisk ? "text-red-500 font-medium" : "text-slate-600"}`}>
                      {o.neededBy}
                    </td>
                    <td className={`px-5 py-3 text-sm ${
                      o.atRisk ? "text-red-500" : o.eta === "Today" ? "text-emerald-600 font-medium" : "text-emerald-500"
                    }`}>
                      {o.eta}
                    </td>
                  </tr>
                ))}
                {displayOrders.length === 0 && (
                  <tr>
                    <td colSpan={10} className="px-5 py-12 text-center text-sm text-slate-400">
                      No orders found
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  );
}
