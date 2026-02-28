"use client";
import { Header } from "@/components/Header";

const templates = [
  { name: "Purchase Order", desc: "Standard PO sent to vendors after quote approval", category: "Vendor", lastUsed: "2 days ago" },
  { name: "Request for Quote (RFQ)", desc: "Initial quote request to vendors with specifications", category: "Vendor", lastUsed: "3 days ago" },
  { name: "PO Acknowledgment Follow-up", desc: "Reminder when vendor hasn't acknowledged PO", category: "Vendor", lastUsed: "1 week ago" },
  { name: "Shipping Status Inquiry", desc: "Ask vendor for shipping timeline or tracking info", category: "Vendor", lastUsed: "4 days ago" },
  { name: "Invoice Discrepancy", desc: "Notify vendor of PO/invoice mismatch", category: "Finance", lastUsed: "2 weeks ago" },
  { name: "New Request Notification", desc: "Internal notification when new purchase request is submitted", category: "Internal", lastUsed: "Today" },
];

export default function TemplatesPage() {
  return (
    <div>
      <Header title="Email Templates" subtitle="Manage communication templates" />
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-2">
            {["All", "Vendor", "Finance", "Internal"].map((tab) => (
              <button key={tab} className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${tab === "All" ? "bg-emerald-500 text-white" : "text-slate-500 hover:bg-slate-100"}`}>
                {tab}
              </button>
            ))}
          </div>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
            + New Template
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {templates.map((t) => (
            <div key={t.name} className="bg-white rounded-xl border border-slate-200 p-5 hover:border-emerald-200 hover:shadow-sm transition-all cursor-pointer">
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-slate-900">{t.name}</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-500">{t.category}</span>
              </div>
              <p className="text-sm text-slate-500 mb-3">{t.desc}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Last used: {t.lastUsed}</span>
                <div className="flex gap-2">
                  <button className="text-xs text-emerald-600 hover:text-emerald-700 font-medium">Edit</button>
                  <button className="text-xs text-slate-400 hover:text-slate-600 font-medium">Preview</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
