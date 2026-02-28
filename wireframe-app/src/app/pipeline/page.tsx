"use client";
import { useState } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { useStore } from "@/lib/store";
import { vendorStages, marketplaceStages, stageLabels } from "@/lib/types";
import type { Stage } from "@/lib/types";

const vendorDotColors: Record<string, string> = {
  request: "bg-slate-400",
  quoting: "bg-amber-400",
  po_created: "bg-purple-400",
  invoicing: "bg-indigo-400",
  payment: "bg-cyan-400",
  shipped: "bg-blue-400",
  delivered: "bg-emerald-400",
};

const marketplaceDotColors: Record<string, string> = {
  request: "bg-slate-400",
  approval: "bg-amber-400",
  cart_created: "bg-purple-400",
  ordered: "bg-cyan-400",
  shipped: "bg-blue-400",
  delivered: "bg-emerald-400",
};

export default function PipelinePage() {
  const orders = useStore((s) => s.orders);
  const [pipelineType, setPipelineType] = useState<"vendor" | "marketplace">("vendor");

  const stages = pipelineType === "vendor" ? vendorStages : marketplaceStages;
  const dotColors = pipelineType === "vendor" ? vendorDotColors : marketplaceDotColors;
  const filteredOrders = orders.filter((o) => o.type === pipelineType);

  return (
    <>
      <Header title="Pipeline" subtitle="All orders by stage" />
      <div className="p-6">
        {/* Pipeline type toggle */}
        <div className="flex items-center gap-4 mb-5">
          <div className="flex gap-1 bg-slate-100 rounded-lg p-0.5">
            <button
              onClick={() => setPipelineType("vendor")}
              className={`text-sm px-4 py-1.5 rounded-md transition-colors font-medium ${
                pipelineType === "vendor" ? "bg-white shadow-sm text-slate-700" : "text-slate-500"
              }`}
            >
              Vendor Pipeline
            </button>
            <button
              onClick={() => setPipelineType("marketplace")}
              className={`text-sm px-4 py-1.5 rounded-md transition-colors font-medium ${
                pipelineType === "marketplace" ? "bg-white shadow-sm text-slate-700" : "text-slate-500"
              }`}
            >
              Marketplace Pipeline
            </button>
          </div>
          <span className="text-xs text-slate-400">
            {filteredOrders.length} orders
          </span>
        </div>

        {/* Kanban Board */}
        <div className="flex gap-4 overflow-x-auto pb-4">
          {stages.map((stage) => {
            const stageOrders = filteredOrders.filter((o) => o.stage === stage);

            return (
              <div key={stage} className="flex-shrink-0 w-72">
                <div className="flex items-center gap-2 mb-3 px-1">
                  <div className={`w-3 h-3 rounded-full ${dotColors[stage] || "bg-slate-300"}`}></div>
                  <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider">
                    {stageLabels[stage] || stage}
                  </h3>
                  <span className="text-xs text-slate-400 ml-auto">{stageOrders.length}</span>
                </div>
                <div className="space-y-2 min-h-[200px]">
                  {stageOrders.map((o) => (
                    <Link
                      key={o.id}
                      href={`/orders/${o.id}`}
                      className="bg-white rounded-lg border p-3 hover:shadow-sm cursor-pointer transition-all block"
                      style={{
                        borderColor: o.overdue ? "#fca5a5" : o.atRisk ? "#fca5a5" : "#e2e8f0",
                      }}
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-medium text-slate-800">{o.id}</span>
                        <span
                          className={`text-xs ${
                            o.overdue
                              ? "text-red-500 font-medium"
                              : o.atRisk
                              ? "text-red-500"
                              : o.eta === "Today"
                              ? "text-emerald-600 font-medium"
                              : "text-slate-400"
                          }`}
                        >
                          {o.overdue
                            ? `${o.timeInStage} overdue`
                            : o.stage === "shipped"
                            ? o.eta
                            : o.timeInStage}
                        </span>
                      </div>
                      <p className="text-sm text-slate-600">
                        {o.items} ({o.quantity})
                      </p>
                      <p className="text-xs text-slate-400">{o.vendor}</p>

                      {o.stage === "shipped" && o.tracking && (
                        <div className="mt-2 flex items-center gap-1.5">
                          <div className="h-1.5 flex-1 rounded-full bg-slate-100">
                            <div
                              className={`h-1.5 rounded-full ${
                                o.atRisk ? "bg-red-400" : "bg-emerald-400"
                              }`}
                              style={{ width: `${o.tracking.progress}%` }}
                            ></div>
                          </div>
                          <span className="text-xs text-slate-400">{o.tracking.progress}%</span>
                        </div>
                      )}

                      {o.stage !== "shipped" && (
                        <div className="flex items-center justify-between mt-2">
                          <span className="text-xs text-slate-400">{o.amount}</span>
                          <span
                            className={`text-xs px-1.5 py-0.5 rounded font-medium ${
                              o.assignedRole === "vendor"
                                ? "bg-slate-100 text-slate-500"
                                : o.assignedRole === "sc"
                                ? "bg-amber-50 text-amber-600"
                                : o.assignedRole === "finance"
                                ? "bg-indigo-50 text-indigo-600"
                                : "bg-slate-100 text-slate-500"
                            }`}
                          >
                            @{o.assignedTo}
                          </span>
                        </div>
                      )}

                      {stage === "delivered" && (
                        <div className="mt-1">
                          <span className="text-xs text-emerald-500">Confirmed</span>
                        </div>
                      )}

                      {/* Cart items indicator for marketplace */}
                      {o.cartItems && o.cartItems.length > 0 && (
                        <div className="mt-2 flex items-center gap-1 text-xs text-purple-500">
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                          </svg>
                          {o.cartItems.length} items in cart
                        </div>
                      )}
                    </Link>
                  ))}
                  {stageOrders.length === 0 && (
                    <div className="py-8 text-center">
                      <p className="text-xs text-slate-300">No orders</p>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
}
