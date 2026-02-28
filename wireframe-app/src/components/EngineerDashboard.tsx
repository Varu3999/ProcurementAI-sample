"use client";
import { useMemo } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";
import { stageLabels, stageColors } from "@/lib/types";

export function EngineerDashboard() {
  const orders = useStore((s) => s.orders);
  const allTasks = useStore((s) => s.tasks);
  const completeTask = useStore((s) => s.completeTask);
  const tasks = useMemo(() => allTasks.filter((t) => t.assignedRole === "engineer" && t.status === "pending"), [allTasks]);

  const myOrders = orders.filter(o => o.requestedByRole === "engineer");
  const activeOrders = myOrders.filter(o => o.stage !== "delivered");
  const shippedOrders = myOrders.filter(o => o.stage === "shipped");

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">My Active Orders</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">{activeOrders.length}</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Action Needed</p>
          <p className="text-3xl font-bold text-amber-500 mt-1">{tasks.length}</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Arriving Soon</p>
          <p className="text-3xl font-bold text-emerald-600 mt-1">{shippedOrders.length}</p>
        </div>
      </div>

      {/* Action Needed */}
      {tasks.length > 0 && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
          <div className="px-5 py-4 border-b border-slate-100">
            <h2 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-amber-400"></span>
              Action Needed
            </h2>
          </div>
          <div className="divide-y divide-slate-50">
            {tasks.map((task) => (
              <div key={task.id} className="px-5 py-3 flex items-center gap-4 hover:bg-slate-50 group">
                <div className={`w-2 h-2 rounded-full ${task.priority === "normal" ? "bg-emerald-400" : "bg-amber-400"}`}></div>
                <Link href={`/orders/${task.orderId}`} className="flex-1">
                  <p className="text-sm text-slate-800 font-medium">{task.title}</p>
                  <p className="text-xs text-slate-400">{task.subtitle}</p>
                </Link>
                <div className="text-right shrink-0 flex items-center gap-2">
                  <p className="text-xs text-amber-500">{task.createdAt}</p>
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

      {/* My Orders */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">My Orders</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
              <th className="px-5 py-3 text-left font-medium">Order</th>
              <th className="px-5 py-3 text-left font-medium">Item</th>
              <th className="px-5 py-3 text-left font-medium">Vendor</th>
              <th className="px-5 py-3 text-left font-medium">Stage</th>
              <th className="px-5 py-3 text-left font-medium">ETA</th>
              <th className="px-5 py-3 text-left font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {myOrders.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50/50 cursor-pointer" onClick={() => window.location.href = `/orders/${o.id}`}>
                <td className="px-5 py-3 text-sm font-medium text-slate-800">{o.id}</td>
                <td className="px-5 py-3 text-sm text-slate-600">{o.items} ({o.quantity})</td>
                <td className="px-5 py-3 text-sm text-slate-500">{o.vendor}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs px-2 py-1 rounded-full font-medium ${stageColors[o.stage]}`}>
                    {stageLabels[o.stage]}
                  </span>
                </td>
                <td className="px-5 py-3 text-sm text-emerald-500">{o.eta}</td>
                <td className="px-5 py-3">
                  {o.atRisk ? (
                    <span className="text-xs text-red-500 font-medium">At risk</span>
                  ) : o.stage === "delivered" ? (
                    <span className="text-xs text-emerald-600">Delivered</span>
                  ) : (
                    <span className="text-xs text-emerald-500">On track</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
