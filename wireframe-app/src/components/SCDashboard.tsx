"use client";
import { useMemo } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { stageLabels, stageColors, vendorStages, marketplaceStages } from "@/lib/types";

export function SCDashboard() {
  const orders = useStore((s) => s.orders);
  const allTasks = useStore((s) => s.tasks);
  const completeTask = useStore((s) => s.completeTask);
  const tasks = useMemo(() => allTasks.filter((t) => t.assignedRole === "sc" && t.status === "pending"), [allTasks]);

  const orderMap = useMemo(() => new Map(orders.map((o) => [o.id, o])), [orders]);

  const activeOrders = orders.filter((o) => o.stage !== "delivered");
  const atRiskOrders = orders.filter((o) => o.atRisk);
  const shippedOrders = orders.filter((o) => o.stage === "shipped");
  const overdueTasks = tasks.filter((t) => t.overdue);
  const urgentTasks = tasks.filter((t) => t.priority === "urgent");
  const totalSpend = orders.reduce((sum, o) => sum + o.amountNum, 0);
  const pendingSpend = orders.filter((o) => o.stage !== "delivered" && o.stage !== "shipped").reduce((sum, o) => sum + o.amountNum, 0);
  const deliveredSpend = orders.filter((o) => o.stage === "delivered").reduce((sum, o) => sum + o.amountNum, 0);
  const arrivingSoon = shippedOrders.filter((o) => o.eta === "Today" || o.eta === "Tomorrow");
  const delayedShipments = atRiskOrders.filter((o) => o.stage === "shipped");

  const formatMoney = (n: number) => (n >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${n}`);

  // Build context banner snippets
  const bannerSnippets: { text: string; highlight?: "danger" | "normal" }[] = [];
  if (tasks.length > 0) bannerSnippets.push({ text: `${tasks.length} tasks pending`, highlight: "normal" });
  if (overdueTasks.length > 0) bannerSnippets.push({ text: `${overdueTasks.length} overdue`, highlight: "danger" });
  if (arrivingSoon.length > 0) bannerSnippets.push({ text: `${arrivingSoon.length} arriving soon`, highlight: "normal" });
  if (atRiskOrders.length > 0) bannerSnippets.push({ text: `${atRiskOrders.length} at risk`, highlight: "danger" });
  if (shippedOrders.length > 0) bannerSnippets.push({ text: `${shippedOrders.length} in transit`, highlight: "normal" });

  return (
    <div className="p-6 space-y-5">
      {/* Context Summary Banner */}
      <div className="bg-gradient-to-r from-blue-50/80 to-slate-50 rounded-xl border border-blue-100/60 px-5 py-3.5">
        <div className="flex items-center gap-3">
          <svg className="w-5 h-5 text-blue-500 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {bannerSnippets.length > 0 ? (
            <p className="text-sm text-slate-600 flex items-center gap-1.5 flex-wrap">
              {bannerSnippets.map((snippet, i) => (
                <span key={i} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-slate-300">·</span>}
                  <span className={snippet.highlight === "danger" ? "font-semibold text-red-600" : "font-semibold text-slate-800"}>
                    {snippet.text}
                  </span>
                </span>
              ))}
            </p>
          ) : (
            <p className="text-sm text-slate-500">All clear — no urgent items right now</p>
          )}
        </div>
      </div>

      {/* Enhanced KPI Cards */}
      <div className="grid grid-cols-4 gap-4">
        {/* Action Needed */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-red-400 transition-all hover:shadow-md">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-red-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
            </svg>
            <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Action(s) Needed</p>
          </div>
          <p className={`text-3xl font-bold mt-1 ${tasks.length > 0 ? "text-red-500" : "text-slate-900"}`}>{tasks.length}</p>
          <div className="mt-1 flex items-center gap-1.5 text-xs">
            {overdueTasks.length > 0 && <span className="text-red-500 font-medium">{overdueTasks.length} overdue</span>}
            {overdueTasks.length > 0 && urgentTasks.length > 0 && <span className="text-slate-300">·</span>}
            {urgentTasks.length > 0 && <span className="text-amber-500 font-medium">{urgentTasks.length} urgent</span>}
            {overdueTasks.length === 0 && urgentTasks.length === 0 && <span className="text-slate-400">No urgent items</span>}
          </div>
        </div>

        {/* In Transit */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-blue-400 transition-all hover:shadow-md">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16V6a1 1 0 00-1-1H4a1 1 0 00-1 1v10a1 1 0 001 1h1m8-1a1 1 0 01-1 1H9m4-1V8a1 1 0 011-1h2.586a1 1 0 01.707.293l3.414 3.414a1 1 0 01.293.707V16a1 1 0 01-1 1h-1m-6-1a1 1 0 001 1h1M5 17a2 2 0 104 0m-4 0a2 2 0 114 0m6 0a2 2 0 104 0m-4 0a2 2 0 114 0" />
            </svg>
            <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">In Transit</p>
          </div>
          <p className="text-3xl font-bold mt-1 text-blue-800">{shippedOrders.length}</p>
          <div className="mt-1 text-xs">
            {delayedShipments.length > 0 ? (
              <span className="text-amber-500 font-medium">{delayedShipments.length} delayed</span>
            ) : (
              <span className="text-slate-400">{shippedOrders.length > 0 ? "All on track" : "No shipments"}</span>
            )}
          </div>
        </div>

        {/* Active Orders */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-slate-300 transition-all hover:shadow-md">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
            </svg>
            <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Active Orders</p>
          </div>
          <p className="text-3xl font-bold mt-1 text-slate-900">{activeOrders.length}</p>
          <p className="text-xs text-slate-400 mt-1">
            {orders.length} total · {orders.filter((o) => o.type === "vendor").length} vendor, {orders.filter((o) => o.type === "marketplace").length} marketplace
          </p>
        </div>

        {/* Total Spend */}
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm border-l-4 border-l-blue-400 transition-all hover:shadow-md">
          <div className="flex items-center gap-2">
            <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Total Spend</p>
          </div>
          <p className="text-3xl font-bold mt-1 text-slate-900">{formatMoney(totalSpend)}</p>
          <p className="text-xs text-slate-400 mt-1">
            <span className="font-medium text-slate-500">{formatMoney(pendingSpend)}</span> pending · <span className="font-medium text-slate-500">{formatMoney(deliveredSpend)}</span> completed
          </p>
        </div>
      </div>

      {/* Action Needed — Redesigned */}
      {tasks.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
              Action(s) Needed
              <span className="ml-1 text-xs bg-red-100 text-red-600 px-2 py-0.5 rounded-full font-medium">{tasks.length}</span>
            </h2>
            {overdueTasks.length > 0 && (
              <span className="text-xs text-red-500 font-medium">{overdueTasks.length} overdue</span>
            )}
          </div>
          <div className="divide-y divide-slate-50">
            {tasks.map((task) => {
              const taskOrder = orderMap.get(task.orderId);
              return (
                <div key={task.id} className="px-5 py-3.5 flex items-start gap-3 hover:bg-slate-50/80 group transition-colors">
                  {/* Priority badge */}
                  <span
                    className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded shrink-0 mt-0.5 ${
                      task.priority === "urgent"
                        ? "bg-red-100 text-red-600"
                        : task.priority === "warning"
                        ? "bg-amber-100 text-amber-600"
                        : "bg-blue-50 text-blue-600"
                    }`}
                  >
                    {task.priority === "urgent" ? "Urgent" : task.priority === "warning" ? "Warning" : "Info"}
                  </span>

                  {/* Task content */}
                  <Link href={`/orders/${task.orderId}`} className="flex-1 min-w-0">
                    <p className="text-sm text-slate-800 font-medium">{task.title}</p>
                    <p className="text-xs text-slate-500 mt-0.5 flex items-center gap-1.5 flex-wrap">
                      <span className="text-slate-400">{task.orderId}</span>
                      {taskOrder && (
                        <>
                          <span className="text-slate-300">·</span>
                          <span>{taskOrder.vendor}</span>
                          <span className="text-slate-300">·</span>
                          <span className="font-medium text-slate-700">{taskOrder.amount}</span>
                        </>
                      )}
                    </p>
                  </Link>

                  {/* Status + action */}
                  <div className="shrink-0 flex items-center gap-2.5">
                    {task.overdue ? (
                      <span className="text-xs font-semibold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">Overdue</span>
                    ) : (
                      <span className="text-xs text-slate-400">{task.createdAt}</span>
                    )}
                    <button
                      onClick={() => completeTask(task.id)}
                      className="opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-blue-800 text-white px-3 py-1.5 rounded-lg hover:bg-blue-900 font-medium"
                    >
                      Done
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Two columns — At Risk + Shipment Tracking */}
      <div className="grid grid-cols-2 gap-4">
        {/* At Risk */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <span className="text-red-500">⚠</span> At Risk
              {atRiskOrders.length > 0 && (
                <span className="text-xs bg-red-100 text-red-600 px-1.5 py-0.5 rounded-full font-medium">{atRiskOrders.length}</span>
              )}
            </h2>
          </div>
          <div className="divide-y divide-slate-50">
            {atRiskOrders.length === 0 && (
              <div className="px-5 py-8 text-center">
                <p className="text-sm text-slate-400">No at-risk orders</p>
                <p className="text-xs text-slate-300 mt-1">All orders are on track</p>
              </div>
            )}
            {atRiskOrders.map((o) => (
              <Link key={o.id} href={`/orders/${o.id}`} className="block hover:bg-slate-50 transition-colors">
                <div className="px-5 py-3.5">
                  <div className="flex items-center justify-between">
                    <p className="text-sm text-slate-800 font-medium">{o.id}</p>
                    <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-medium">Late</span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{o.vendor} · {o.items}</p>
                  <div className="flex items-center gap-4 mt-2 text-xs">
                    <span className="text-slate-400">Needed: <span className="text-red-500 font-semibold">{o.neededBy}</span></span>
                    <span className="text-slate-400">ETA: <span className="text-red-500 font-semibold">{o.eta}</span></span>
                    <span className="text-slate-400 ml-auto font-medium text-slate-700">{o.amount}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Shipment Tracking — Enhanced with progress bars */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">Shipment Tracking</h2>
            <span className="text-xs text-slate-400">{shippedOrders.length} in transit</span>
          </div>
          <div className="divide-y divide-slate-50">
            {shippedOrders.length === 0 && (
              <div className="px-5 py-8 text-center">
                <p className="text-sm text-slate-400">No shipments in transit</p>
                <p className="text-xs text-slate-300 mt-1">Shipped orders will appear here</p>
              </div>
            )}
            {shippedOrders.map((o) => {
              const healthColor =
                o.tracking?.health === "good" ? "bg-blue-500" :
                o.tracking?.health === "warning" ? "bg-amber-400" :
                o.tracking?.health === "danger" ? "bg-red-400" :
                "bg-slate-300";
              return (
                <Link key={o.id} href={`/orders/${o.id}`} className="block px-5 py-3.5 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className={`w-2.5 h-2.5 rounded-full shrink-0 ${healthColor}`}></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <p className="text-sm text-slate-700 font-medium truncate">{o.id} · {o.vendor}</p>
                        <p className={`text-xs font-medium shrink-0 ml-2 ${
                          o.tracking?.health === "danger" ? "text-red-500" :
                          o.eta === "Today" ? "text-blue-900 font-semibold" : "text-blue-800"
                        }`}>{o.eta}</p>
                      </div>
                      <p className="text-xs text-slate-400 mt-0.5">{o.tracking?.carrier || "-"} · {o.tracking?.status || "Pending"}</p>
                    </div>
                  </div>
                  {/* Progress bar */}
                  <div className="mt-2.5 ml-[22px]">
                    <div className="h-1.5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full transition-all ${healthColor}`}
                        style={{ width: `${o.tracking?.progress || 0}%` }}
                      ></div>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <span className="text-[10px] text-slate-400">{o.items}</span>
                      <span className="text-[10px] text-slate-400 font-medium">{o.tracking?.progress || 0}%</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </div>

      {/* Recent Orders — Polished Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-800">Recent Orders</h2>
          <Link href="/orders" className="text-xs text-blue-800 hover:text-blue-900 font-medium flex items-center gap-1">
            View all
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                <th className="px-5 py-3 text-left font-medium">Order</th>
                <th className="px-5 py-3 text-left font-medium">Details</th>
                <th className="px-5 py-3 text-left font-medium">Amount</th>
                <th className="px-5 py-3 text-left font-medium">Stage</th>
                <th className="px-5 py-3 text-left font-medium">Progress</th>
                <th className="px-5 py-3 text-left font-medium">ETA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {activeOrders.slice(0, 8).map((o) => {
                const stages = o.type === "vendor" ? vendorStages : marketplaceStages;
                const currentIdx = stages.indexOf(o.stage as never);
                return (
                  <tr key={o.id} className="hover:bg-slate-50/50 cursor-pointer group" onClick={() => (window.location.href = `/orders/${o.id}`)}>
                    {/* Order ID + Type badge */}
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-sm font-medium text-blue-800">{o.id}</span>
                        <span className={`text-[10px] px-1.5 py-0.5 rounded font-medium ${o.type === "vendor" ? "bg-slate-100 text-slate-500" : "bg-blue-50 text-blue-800"}`}>
                          {o.type === "vendor" ? "PO" : "MKT"}
                        </span>
                      </div>
                    </td>
                    {/* Vendor + Item stacked */}
                    <td className="px-5 py-3">
                      <p className="text-sm text-slate-700">{o.vendor}</p>
                      <p className="text-xs text-slate-400 truncate max-w-[200px]">{o.items}</p>
                    </td>
                    {/* Amount */}
                    <td className="px-5 py-3">
                      <span className="text-sm font-medium text-slate-800">{o.amount}</span>
                    </td>
                    {/* Stage badge */}
                    <td className="px-5 py-3">
                      <span className={`text-xs px-2 py-1 rounded-full font-medium ${stageColors[o.stage]}`}>
                        {stageLabels[o.stage]}
                      </span>
                    </td>
                    {/* Mini pipeline dots */}
                    <td className="px-5 py-3">
                      <div className="flex items-center gap-1">
                        {stages.map((s, i) => (
                          <div
                            key={s}
                            className={`w-1.5 h-1.5 rounded-full ${
                              i < currentIdx
                                ? "bg-blue-800"
                                : i === currentIdx
                                ? "bg-blue-500 ring-2 ring-blue-200"
                                : "bg-slate-200"
                            }`}
                          />
                        ))}
                      </div>
                    </td>
                    {/* ETA */}
                    <td className="px-5 py-3">
                      <span
                        className={`text-sm ${
                          o.atRisk ? "text-red-500 font-medium" : o.eta === "Today" ? "text-blue-900 font-medium" : "text-slate-600"
                        }`}
                      >
                        {o.eta}
                      </span>
                      {o.overdue && <span className="block text-[10px] text-red-500 font-medium mt-0.5">{o.timeInStage} overdue</span>}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
