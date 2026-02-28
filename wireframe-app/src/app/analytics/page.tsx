"use client";
import { useMemo } from "react";
import { Header } from "@/components/Header";
import { useStore } from "@/lib/store";
import { stageLabels, vendorStages, marketplaceStages } from "@/lib/types";

// ── Helpers ──────────────────────────────────────────────────────────────────

function fmtCurrency(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(1)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(1)}K`;
  return `$${n.toFixed(0)}`;
}

const BAR_COLORS = [
  "bg-emerald-500",
  "bg-blue-500",
  "bg-amber-500",
  "bg-purple-500",
  "bg-cyan-500",
  "bg-rose-500",
  "bg-indigo-500",
  "bg-orange-500",
];

const PIE_COLORS = [
  "#10b981",
  "#3b82f6",
  "#f59e0b",
  "#8b5cf6",
  "#06b6d4",
  "#f43f5e",
  "#6366f1",
  "#f97316",
];

// ── Component ────────────────────────────────────────────────────────────────

export default function AnalyticsPage() {
  const orders = useStore((s) => s.orders);
  const vendors = useStore((s) => s.vendors);

  const stats = useMemo(() => {
    const totalSpend = orders.reduce((s, o) => s + o.amountNum, 0);
    const vendorOrders = orders.filter((o) => o.type === "vendor");
    const marketplaceOrders = orders.filter((o) => o.type === "marketplace");
    const activeOrders = orders.filter((o) => o.stage !== "delivered");
    const deliveredOrders = orders.filter((o) => o.stage === "delivered");
    const atRiskOrders = orders.filter((o) => o.atRisk);
    const overdueOrders = orders.filter((o) => o.overdue);

    // Spend by vendor
    const vendorSpend: Record<string, number> = {};
    orders.forEach((o) => {
      vendorSpend[o.vendor] = (vendorSpend[o.vendor] || 0) + o.amountNum;
    });
    const vendorSpendSorted = Object.entries(vendorSpend)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6);

    // Spend by type
    const vendorSpendTotal = vendorOrders.reduce((s, o) => s + o.amountNum, 0);
    const marketplaceSpendTotal = marketplaceOrders.reduce(
      (s, o) => s + o.amountNum,
      0
    );

    // Orders by stage (vendor pipeline)
    const vendorStageCounts = vendorStages.map((stage) => ({
      stage,
      label: stageLabels[stage],
      count: vendorOrders.filter((o) => o.stage === stage).length,
    }));

    // Orders by stage (marketplace pipeline)
    const marketplaceStageCounts = marketplaceStages.map((stage) => ({
      stage,
      label: stageLabels[stage],
      count: marketplaceOrders.filter((o) => o.stage === stage).length,
    }));

    // Spend by project
    const projectSpend: Record<string, number> = {};
    orders.forEach((o) => {
      projectSpend[o.project] = (projectSpend[o.project] || 0) + o.amountNum;
    });
    const projectSpendSorted = Object.entries(projectSpend)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 5);

    // On-time delivery rate
    const onTimeRate =
      deliveredOrders.length > 0
        ? Math.round(
            (deliveredOrders.filter((o) => !o.atRisk).length /
              deliveredOrders.length) *
              100
          )
        : 100;

    // Average amount per order
    const avgOrderValue =
      orders.length > 0
        ? Math.round(totalSpend / orders.length)
        : 0;

    return {
      totalSpend,
      vendorOrders,
      marketplaceOrders,
      activeOrders,
      deliveredOrders,
      atRiskOrders,
      overdueOrders,
      vendorSpendSorted,
      vendorSpendTotal,
      marketplaceSpendTotal,
      vendorStageCounts,
      marketplaceStageCounts,
      projectSpendSorted,
      onTimeRate,
      avgOrderValue,
    };
  }, [orders]);

  const maxVendorSpend = stats.vendorSpendSorted.length
    ? stats.vendorSpendSorted[0][1]
    : 1;

  const maxProjectSpend = stats.projectSpendSorted.length
    ? stats.projectSpendSorted[0][1]
    : 1;

  const maxVendorStageCount = Math.max(
    ...stats.vendorStageCounts.map((s) => s.count),
    1
  );
  const maxMarketplaceStageCount = Math.max(
    ...stats.marketplaceStageCounts.map((s) => s.count),
    1
  );

  const typeSpendTotal = stats.vendorSpendTotal + stats.marketplaceSpendTotal;

  return (
    <>
      <Header
        title="Analytics"
        subtitle="Procurement performance insights"
      />
      <div className="p-6 space-y-6">
        {/* ── KPI Cards ─────────────────────────────────────────────── */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <KpiCard
            label="Total Spend"
            value={fmtCurrency(stats.totalSpend)}
            sub={`${orders.length} orders`}
            color="text-slate-900"
          />
          <KpiCard
            label="Active Orders"
            value={String(stats.activeOrders.length)}
            sub={`${stats.deliveredOrders.length} delivered`}
            color="text-emerald-600"
          />
          <KpiCard
            label="At Risk"
            value={String(stats.atRiskOrders.length)}
            sub={`${stats.overdueOrders.length} overdue`}
            color={stats.atRiskOrders.length > 0 ? "text-red-500" : "text-slate-900"}
          />
          <KpiCard
            label="On-Time Delivery"
            value={`${stats.onTimeRate}%`}
            sub={`Avg order ${fmtCurrency(stats.avgOrderValue)}`}
            color="text-emerald-600"
          />
        </div>

        {/* ── Row 2: Spend by Vendor + Type Split ────────────────── */}
        <div className="grid grid-cols-3 gap-4">
          {/* Spend by Vendor */}
          <div className="col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">
              Spend by Vendor
            </h3>
            <div className="space-y-3">
              {stats.vendorSpendSorted.map(([vendor, amount], i) => (
                <div key={vendor}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-slate-600 truncate max-w-[200px]">
                      {vendor}
                    </span>
                    <span className="text-sm font-medium text-slate-800">
                      {fmtCurrency(amount)}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${BAR_COLORS[i % BAR_COLORS.length]}`}
                      style={{
                        width: `${(amount / maxVendorSpend) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
              {stats.vendorSpendSorted.length === 0 && (
                <p className="text-sm text-slate-400">No order data</p>
              )}
            </div>
          </div>

          {/* Type Split — Donut style */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">
              Order Type Split
            </h3>
            <div className="flex flex-col items-center gap-4">
              {/* Simple donut */}
              <div className="relative w-36 h-36">
                <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                  <circle
                    cx="18"
                    cy="18"
                    r="15.9155"
                    fill="none"
                    stroke="#e2e8f0"
                    strokeWidth="3"
                  />
                  {typeSpendTotal > 0 && (
                    <>
                      <circle
                        cx="18"
                        cy="18"
                        r="15.9155"
                        fill="none"
                        stroke="#10b981"
                        strokeWidth="3"
                        strokeDasharray={`${(stats.vendorSpendTotal / typeSpendTotal) * 100} ${100 - (stats.vendorSpendTotal / typeSpendTotal) * 100}`}
                        strokeDashoffset="0"
                      />
                      <circle
                        cx="18"
                        cy="18"
                        r="15.9155"
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="3"
                        strokeDasharray={`${(stats.marketplaceSpendTotal / typeSpendTotal) * 100} ${100 - (stats.marketplaceSpendTotal / typeSpendTotal) * 100}`}
                        strokeDashoffset={`${-((stats.vendorSpendTotal / typeSpendTotal) * 100)}`}
                      />
                    </>
                  )}
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-lg font-bold text-slate-900">
                    {orders.length}
                  </span>
                  <span className="text-xs text-slate-400">total</span>
                </div>
              </div>
              <div className="space-y-2 w-full">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-emerald-500"></div>
                    <span className="text-xs text-slate-600">Vendor PO</span>
                  </div>
                  <span className="text-xs font-medium text-slate-800">
                    {stats.vendorOrders.length} ({fmtCurrency(stats.vendorSpendTotal)})
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-blue-500"></div>
                    <span className="text-xs text-slate-600">Marketplace</span>
                  </div>
                  <span className="text-xs font-medium text-slate-800">
                    {stats.marketplaceOrders.length} ({fmtCurrency(stats.marketplaceSpendTotal)})
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ── Row 3: Pipeline Distribution ────────────────────────── */}
        <div className="grid grid-cols-2 gap-4">
          {/* Vendor Pipeline */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">
              Vendor Pipeline Distribution
            </h3>
            <div className="flex items-end gap-2 h-40">
              {stats.vendorStageCounts.map((s, i) => (
                <div
                  key={s.stage}
                  className="flex-1 flex flex-col items-center gap-1"
                >
                  <span className="text-xs font-medium text-slate-700">
                    {s.count}
                  </span>
                  <div
                    className={`w-full rounded-t transition-all ${BAR_COLORS[i % BAR_COLORS.length]}`}
                    style={{
                      height: `${s.count > 0 ? Math.max((s.count / maxVendorStageCount) * 100, 8) : 4}%`,
                      opacity: s.count > 0 ? 1 : 0.2,
                    }}
                  />
                  <span className="text-[10px] text-slate-400 text-center leading-tight">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Marketplace Pipeline */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">
              Marketplace Pipeline Distribution
            </h3>
            <div className="flex items-end gap-2 h-40">
              {stats.marketplaceStageCounts.map((s, i) => (
                <div
                  key={s.stage}
                  className="flex-1 flex flex-col items-center gap-1"
                >
                  <span className="text-xs font-medium text-slate-700">
                    {s.count}
                  </span>
                  <div
                    className={`w-full rounded-t transition-all ${BAR_COLORS[(i + 3) % BAR_COLORS.length]}`}
                    style={{
                      height: `${s.count > 0 ? Math.max((s.count / maxMarketplaceStageCount) * 100, 8) : 4}%`,
                      opacity: s.count > 0 ? 1 : 0.2,
                    }}
                  />
                  <span className="text-[10px] text-slate-400 text-center leading-tight">
                    {s.label}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── Row 4: Spend by Project + Top Vendors Table ─────────── */}
        <div className="grid grid-cols-2 gap-4">
          {/* Spend by Project */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">
              Spend by Project
            </h3>
            <div className="space-y-3">
              {stats.projectSpendSorted.map(([project, amount], i) => (
                <div key={project}>
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-sm text-slate-600">{project}</span>
                    <span className="text-sm font-medium text-slate-800">
                      {fmtCurrency(amount)}
                    </span>
                  </div>
                  <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all ${PIE_COLORS[i % PIE_COLORS.length] === "#10b981" ? "bg-emerald-500" : PIE_COLORS[i % PIE_COLORS.length] === "#3b82f6" ? "bg-blue-500" : PIE_COLORS[i % PIE_COLORS.length] === "#f59e0b" ? "bg-amber-500" : PIE_COLORS[i % PIE_COLORS.length] === "#8b5cf6" ? "bg-purple-500" : "bg-cyan-500"}`}
                      style={{
                        width: `${(amount / maxProjectSpend) * 100}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
              {stats.projectSpendSorted.length === 0 && (
                <p className="text-sm text-slate-400">No project data</p>
              )}
            </div>
          </div>

          {/* Top Vendors Table */}
          <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-semibold text-slate-800 mb-4">
              Vendor Performance
            </h3>
            <table className="w-full">
              <thead>
                <tr className="text-xs text-slate-400 uppercase tracking-wide">
                  <th className="pb-2 text-left font-medium">#</th>
                  <th className="pb-2 text-left font-medium">Vendor</th>
                  <th className="pb-2 text-right font-medium">Orders</th>
                  <th className="pb-2 text-right font-medium">Spent</th>
                  <th className="pb-2 text-right font-medium">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {vendors
                  .sort((a, b) => b.spentNum - a.spentNum)
                  .slice(0, 6)
                  .map((v, i) => {
                    const orderCount = orders.filter(
                      (o) => o.vendor === v.name
                    ).length;
                    return (
                      <tr key={v.id} className="text-sm">
                        <td className="py-2 text-slate-400 font-medium">
                          {i + 1}
                        </td>
                        <td className="py-2 text-slate-700 font-medium">
                          {v.name}
                        </td>
                        <td className="py-2 text-right text-slate-500">
                          {orderCount > 0 ? orderCount : v.orders}
                        </td>
                        <td className="py-2 text-right font-medium text-slate-800">
                          {v.spent}
                        </td>
                        <td className="py-2 text-right">
                          <span className="inline-flex items-center gap-0.5">
                            {Array.from({ length: v.rating || 0 }).map(
                              (_, j) => (
                                <svg
                                  key={j}
                                  className="w-3 h-3 text-amber-400"
                                  fill="currentColor"
                                  viewBox="0 0 20 20"
                                >
                                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                </svg>
                              )
                            )}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
              </tbody>
            </table>
          </div>
        </div>

        {/* ── Row 5: AI Insights ───────────────────────────────────── */}
        <div className="bg-gradient-to-r from-emerald-50 to-blue-50 rounded-xl border border-emerald-200/50 p-5">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center flex-shrink-0 mt-0.5">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-slate-800 mb-2">
                AI Procurement Insights
              </h3>
              <div className="space-y-2 text-sm text-slate-600">
                {stats.atRiskOrders.length > 0 && (
                  <p>
                    <span className="font-medium text-red-600">
                      {stats.atRiskOrders.length} order{stats.atRiskOrders.length !== 1 ? "s" : ""} at risk
                    </span>{" "}
                    — consider following up with vendors to prevent delays on{" "}
                    {stats.atRiskOrders.slice(0, 2).map((o) => o.id).join(", ")}
                    {stats.atRiskOrders.length > 2 ? ` and ${stats.atRiskOrders.length - 2} more` : ""}.
                  </p>
                )}
                {stats.vendorSpendSorted.length > 0 && (
                  <p>
                    Top vendor <span className="font-medium">{stats.vendorSpendSorted[0][0]}</span>{" "}
                    accounts for{" "}
                    <span className="font-medium">
                      {stats.totalSpend > 0
                        ? Math.round(
                            (stats.vendorSpendSorted[0][1] / stats.totalSpend) *
                              100
                          )
                        : 0}
                      %
                    </span>{" "}
                    of total spend. Consider diversifying supply base for better risk management.
                  </p>
                )}
                {stats.marketplaceOrders.length > 0 && (
                  <p>
                    Marketplace orders ({stats.marketplaceOrders.length}) have faster
                    fulfillment cycles — evaluate shifting more MRO purchases to
                    marketplace channels.
                  </p>
                )}
                {stats.deliveredOrders.length > 0 && stats.onTimeRate < 90 && (
                  <p>
                    On-time delivery rate is{" "}
                    <span className="font-medium text-amber-600">
                      {stats.onTimeRate}%
                    </span>{" "}
                    — below 90% target. Review vendor SLAs and consider
                    alternative suppliers.
                  </p>
                )}
                {stats.overdueOrders.length > 0 && (
                  <p>
                    <span className="font-medium text-red-600">
                      {stats.overdueOrders.length} overdue{" "}
                      {stats.overdueOrders.length === 1 ? "order" : "orders"}
                    </span>{" "}
                    requiring immediate attention.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

// ── Sub-components ───────────────────────────────────────────────────────────

function KpiCard({
  label,
  value,
  sub,
  color,
}: {
  label: string;
  value: string;
  sub: string;
  color: string;
}) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
      <p className="text-xs text-slate-400 uppercase tracking-wide font-medium">
        {label}
      </p>
      <p className={`text-3xl font-bold mt-1 ${color}`}>{value}</p>
      <p className="text-xs text-slate-400 mt-1">{sub}</p>
    </div>
  );
}
