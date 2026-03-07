"use client";
import { useMemo } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { stageLabels, stageColors } from "@/lib/types";

function StatCard({ label, value, sub, valueColor = "text-slate-900" }: { label: string; value: string; sub: string; valueColor?: string }) {
  return (
    <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
      <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">{label}</p>
      <p className={`text-3xl font-bold mt-1 ${valueColor}`}>{value}</p>
      <p className="text-xs text-slate-400 mt-1">{sub}</p>
    </div>
  );
}

export function SCDashboard() {
  const orders = useStore((s) => s.orders);
  const allTasks = useStore((s) => s.tasks);
  const completeTask = useStore((s) => s.completeTask);
  const tasks = useMemo(() => allTasks.filter((t) => t.assignedRole === "sc" && t.status === "pending"), [allTasks]);

  const activeOrders = orders.filter(o => o.stage !== "delivered");
  const atRiskOrders = orders.filter(o => o.atRisk);
  const shippedOrders = orders.filter(o => o.stage === "shipped");
  const overdueTasks = tasks.filter(t => t.overdue);
  const totalSpend = orders.reduce((sum, o) => sum + o.amountNum, 0);
  const pendingSpend = orders.filter(o => o.stage !== "delivered" && o.stage !== "shipped").reduce((sum, o) => sum + o.amountNum, 0);

  const formatMoney = (n: number) => n >= 1000 ? `$${(n / 1000).toFixed(1)}K` : `$${n}`;

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-4 gap-4">
        <StatCard
          label="Action Needed"
          value={String(tasks.length)}
          sub={`${overdueTasks.length} overdue`}
          valueColor={tasks.length > 0 ? "text-red-500" : "text-slate-900"}
        />
        <StatCard label="In Transit" value={String(shippedOrders.length)} sub={`${atRiskOrders.filter(o => o.stage === "shipped").length} at risk`} valueColor="text-emerald-600" />
        <StatCard label="Active Orders" value={String(activeOrders.length)} sub={`${orders.length} total`} />
        <StatCard label="Total Spend" value={formatMoney(totalSpend)} sub={`${formatMoney(pendingSpend)} pending`} />
      </div>

      {/* Action Needed */}
      {tasks.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse"></span>
              Action Needed
            </h2>
            <span className="text-xs text-slate-400">{tasks.length} tasks</span>
          </div>
          <div className="divide-y divide-slate-50">
            {tasks.map((task) => (
              <div key={task.id} className="px-5 py-3 flex items-center gap-4 hover:bg-slate-50 group">
                <div className={`w-2 h-2 rounded-full ${task.priority === "urgent" ? "bg-red-400" : task.priority === "warning" ? "bg-amber-400" : "bg-blue-400"}`}></div>
                <Link href={`/orders/${task.orderId}`} className="flex-1 min-w-0">
                  <p className="text-sm text-slate-800 font-medium">{task.title}</p>
                  <p className="text-xs text-slate-400">{task.subtitle}</p>
                </Link>
                <div className="text-right shrink-0 flex items-center gap-3">
                  <div>
                    <p className={`text-xs font-medium ${task.overdue ? "text-red-500" : "text-amber-500"}`}>
                      {task.overdue ? "Overdue" : task.createdAt}
                    </p>
                  </div>
                  <button
                    onClick={() => completeTask(task.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded-md hover:bg-emerald-100 font-medium"
                  >
                    Done
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Two columns */}
      <div className="grid grid-cols-2 gap-4">
        {/* At Risk */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <span className="text-red-500">⚠</span> At Risk
            </h2>
          </div>
          <div className="divide-y divide-slate-50">
            {atRiskOrders.length === 0 && (
              <div className="px-5 py-6 text-center text-sm text-slate-400">No at-risk orders</div>
            )}
            {atRiskOrders.map((o) => (
              <Link key={o.id} href={`/orders/${o.id}`} className="px-5 py-3 block hover:bg-slate-50">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-slate-800 font-medium">{o.id}</p>
                  <span className="text-xs bg-red-50 text-red-600 px-2 py-0.5 rounded-full font-medium">Late</span>
                </div>
                <p className="text-xs text-slate-400">{o.vendor} · {o.items}</p>
                <div className="flex items-center gap-4 mt-2 text-xs">
                  <span className="text-slate-400">Needed: <span className="text-red-500 font-medium">{o.neededBy}</span></span>
                  <span className="text-slate-400">ETA: <span className="text-red-500 font-medium">{o.eta}</span></span>
                  {o.tracking && <span className="text-slate-400">Carrier: {o.tracking.carrier}</span>}
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Tracking */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">Shipment Tracking</h2>
            <span className="text-xs text-slate-400">{shippedOrders.length} in transit</span>
          </div>
          <div className="divide-y divide-slate-50">
            {shippedOrders.length === 0 && (
              <div className="px-5 py-6 text-center text-sm text-slate-400">No shipments in transit</div>
            )}
            {shippedOrders.map((o) => (
              <Link key={o.id} href={`/orders/${o.id}`} className="px-5 py-2.5 flex items-center gap-3 hover:bg-slate-50 block">
                <div className={`w-2 h-2 rounded-full ${
                  o.tracking?.health === "good" ? "bg-emerald-400" :
                  o.tracking?.health === "warning" ? "bg-amber-400" :
                  o.tracking?.health === "danger" ? "bg-red-400" :
                  "bg-slate-300"
                }`}></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-slate-700 truncate">{o.id} · {o.vendor}</p>
                  <p className="text-xs text-slate-400">{o.tracking?.carrier || "-"} · {o.tracking?.status || "Pending"}</p>
                </div>
                <p className={`text-xs font-medium shrink-0 ${
                  o.tracking?.health === "danger" ? "text-red-500" :
                  o.eta === "Today" ? "text-emerald-600" : "text-emerald-500"
                }`}>{o.eta}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recent Orders Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-slate-800">Recent Orders</h2>
          <Link href="/orders" className="text-xs text-emerald-600 hover:text-emerald-700 font-medium">
            View all →
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
                <th className="px-5 py-3 text-left font-medium">Order</th>
                <th className="px-5 py-3 text-left font-medium">Type</th>
                <th className="px-5 py-3 text-left font-medium">Vendor</th>
                <th className="px-5 py-3 text-left font-medium">Items</th>
                <th className="px-5 py-3 text-left font-medium">Stage</th>
                <th className="px-5 py-3 text-left font-medium">Time</th>
                <th className="px-5 py-3 text-left font-medium">ETA</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {activeOrders.slice(0, 8).map((o) => (
                <tr key={o.id} className="hover:bg-slate-50/50 cursor-pointer" onClick={() => window.location.href = `/orders/${o.id}`}>
                  <td className="px-5 py-3"><span className="text-sm font-medium text-slate-800">{o.id}</span></td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${o.type === "vendor" ? "bg-slate-100 text-slate-500" : "bg-emerald-50 text-emerald-600"}`}>
                      {o.type === "vendor" ? "Vendor" : "Market"}
                    </span>
                  </td>
                  <td className="px-5 py-3"><span className="text-sm text-slate-600">{o.vendor}</span></td>
                  <td className="px-5 py-3"><span className="text-sm text-slate-500">{o.items}</span></td>
                  <td className="px-5 py-3">
                    <span className={`text-xs px-2 py-1 rounded-full font-medium ${stageColors[o.stage]}`}>
                      {stageLabels[o.stage]}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-sm ${o.overdue ? "text-red-500" : "text-slate-500"}`}>
                      {o.overdue ? `${o.timeInStage} overdue` : o.timeInStage}
                    </span>
                  </td>
                  <td className="px-5 py-3">
                    <span className={`text-sm ${o.atRisk ? "text-red-500" : o.eta === "Today" ? "text-emerald-600 font-medium" : "text-emerald-500"}`}>
                      {o.eta}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
