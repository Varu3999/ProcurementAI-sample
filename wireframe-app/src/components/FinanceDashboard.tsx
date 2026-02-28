"use client";
import { useMemo } from "react";
import Link from "next/link";
import { useStore } from "@/lib/store";

export function FinanceDashboard() {
  const orders = useStore((s) => s.orders);
  const allTasks = useStore((s) => s.tasks);
  const completeTask = useStore((s) => s.completeTask);
  const tasks = useMemo(() => allTasks.filter((t) => t.assignedRole === "finance" && t.status === "pending"), [allTasks]);

  const invoiceOrders = orders.filter(o => o.stage === "invoicing");
  const paymentOrders = orders.filter(o => o.stage === "payment");
  const deliveredOrders = orders.filter(o => o.stage === "delivered");
  const totalPaid = deliveredOrders.reduce((s, o) => s + o.amountNum, 0);
  const pendingAmount = [...invoiceOrders, ...paymentOrders].reduce((s, o) => s + o.amountNum, 0);

  return (
    <div className="p-6 space-y-6">
      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Invoices to Review</p>
          <p className="text-3xl font-bold text-amber-500 mt-1">{invoiceOrders.length}</p>
          <p className="text-xs text-slate-400 mt-1">${(pendingAmount / 1000).toFixed(1)}K pending</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Paid This Period</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">${(totalPaid / 1000).toFixed(1)}K</p>
          <p className="text-xs text-slate-400 mt-1">{deliveredOrders.length} orders</p>
        </div>
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm">
          <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">Pending Payment</p>
          <p className="text-3xl font-bold text-slate-900 mt-1">{paymentOrders.length}</p>
          <p className="text-xs text-slate-400 mt-1">In payment processing</p>
        </div>
      </div>

      {/* Tasks */}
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
                <div className="w-2 h-2 rounded-full bg-amber-400"></div>
                <Link href={`/orders/${task.orderId}`} className="flex-1">
                  <p className="text-sm text-slate-800 font-medium">{task.title}</p>
                  <p className="text-xs text-slate-400">{task.subtitle}</p>
                </Link>
                <button
                  onClick={() => completeTask(task.id)}
                  className="opacity-0 group-hover:opacity-100 transition-opacity text-xs bg-emerald-50 text-emerald-600 px-2 py-1 rounded-md hover:bg-emerald-100 font-medium"
                >
                  Done
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Invoices Pending */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
        <div className="px-5 py-4 border-b border-slate-100">
          <h2 className="text-sm font-semibold text-slate-800">Invoices Pending Review</h2>
        </div>
        <table className="w-full">
          <thead>
            <tr className="text-xs text-slate-400 uppercase tracking-wide border-b border-slate-100">
              <th className="px-5 py-3 text-left font-medium">Order</th>
              <th className="px-5 py-3 text-left font-medium">Vendor</th>
              <th className="px-5 py-3 text-left font-medium">Amount</th>
              <th className="px-5 py-3 text-left font-medium">Project</th>
              <th className="px-5 py-3 text-left font-medium">Needed By</th>
              <th className="px-5 py-3 text-left font-medium">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {invoiceOrders.map((o) => (
              <tr key={o.id} className="hover:bg-slate-50/50">
                <td className="px-5 py-3 text-sm font-medium text-slate-800">{o.id}</td>
                <td className="px-5 py-3 text-sm text-slate-600">{o.vendor}</td>
                <td className="px-5 py-3 text-sm font-medium text-slate-800">{o.amount}</td>
                <td className="px-5 py-3 text-sm text-slate-500">{o.project}</td>
                <td className="px-5 py-3 text-sm text-slate-500">{o.neededBy}</td>
                <td className="px-5 py-3">
                  <div className="flex gap-1">
                    <Link href={`/orders/${o.id}`} className="text-xs bg-emerald-500 text-white px-3 py-1.5 rounded-lg hover:bg-emerald-600 transition-colors">
                      Review
                    </Link>
                  </div>
                </td>
              </tr>
            ))}
            {invoiceOrders.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-8 text-center text-sm text-slate-400">No invoices pending review</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Recent Payments */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
        <h2 className="text-sm font-semibold text-slate-800 mb-3">Recently Completed</h2>
        <div className="space-y-2">
          {deliveredOrders.slice(0, 5).map((o) => (
            <Link key={o.id} href={`/orders/${o.id}`} className="flex items-center justify-between py-2 border-b border-slate-50 last:border-0 hover:bg-slate-50 -mx-2 px-2 rounded">
              <div>
                <p className="text-sm text-slate-700">{o.vendor}</p>
                <p className="text-xs text-slate-400">{o.id} · {o.items}</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-medium text-slate-800">{o.amount}</p>
                <p className="text-xs text-emerald-500">Paid</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
