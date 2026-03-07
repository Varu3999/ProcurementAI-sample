"use client";
import { useState } from "react";
import { Header } from "@/components/Header";
import { useStore } from "@/lib/store";

const categoryMap: Record<string, string> = {
  rfq: "Vendor",
  po: "Vendor",
  quote_acceptance: "Vendor",
  invoice: "Finance",
  shipping: "Vendor",
  payment: "Finance",
  follow_up: "Vendor",
  receipt: "Vendor",
};

const typeOptions = [
  { value: "rfq", label: "RFQ" },
  { value: "po", label: "Purchase Order" },
  { value: "quote_acceptance", label: "Quote Acceptance" },
  { value: "invoice", label: "Invoice" },
  { value: "shipping", label: "Shipping" },
  { value: "payment", label: "Payment" },
  { value: "follow_up", label: "Follow-up" },
  { value: "receipt", label: "Receipt" },
];

const categories = ["All", "Vendor", "Finance"];

export default function TemplatesPage() {
  const templates = useStore((s) => s.templates);
  const addTemplate = useStore((s) => s.addTemplate);
  const [activeTab, setActiveTab] = useState("All");
  const [previewId, setPreviewId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [formName, setFormName] = useState("");
  const [formType, setFormType] = useState("rfq");
  const [formSubject, setFormSubject] = useState("");
  const [formBody, setFormBody] = useState("");
  const [formVars, setFormVars] = useState("");

  const filtered = activeTab === "All"
    ? templates
    : templates.filter((t) => categoryMap[t.type] === activeTab);

  const resetForm = () => {
    setFormName("");
    setFormType("rfq");
    setFormSubject("");
    setFormBody("");
    setFormVars("");
    setShowForm(false);
  };

  const handleSubmit = () => {
    if (!formName || !formSubject || !formBody) return;
    const variables = formVars
      .split(",")
      .map((v) => v.trim())
      .filter(Boolean);
    addTemplate({
      id: `tpl-${Date.now()}`,
      name: formName,
      type: formType,
      subject: formSubject,
      body: formBody,
      variables,
    });
    resetForm();
  };

  return (
    <div>
      <Header title="Email Templates" subtitle="Manage communication templates" />
      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex gap-2">
            {categories.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  tab === activeTab
                    ? "bg-emerald-500 text-white"
                    : "text-slate-500 hover:bg-slate-100"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
          <button
            onClick={() => setShowForm(true)}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            + New Template
          </button>
        </div>

        {/* New Template Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-emerald-200 shadow-sm p-5 mb-6">
            <h3 className="font-semibold text-slate-900 mb-4">New Email Template</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Template Name</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Expedite Request"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                <select
                  value={formType}
                  onChange={(e) => setFormType(e.target.value)}
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                >
                  {typeOptions.map((o) => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">Subject Line</label>
              <input
                type="text"
                value={formSubject}
                onChange={(e) => setFormSubject(e.target.value)}
                placeholder="e.g. Expedite request - {po_number}"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">Body</label>
              <textarea
                value={formBody}
                onChange={(e) => setFormBody(e.target.value)}
                placeholder="Hi {vendor_contact},\n\n..."
                rows={6}
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 font-mono"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-slate-700 mb-1">Variables (comma-separated)</label>
              <input
                type="text"
                value={formVars}
                onChange={(e) => setFormVars(e.target.value)}
                placeholder="e.g. vendor_contact, po_number, user_name"
                className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
              />
            </div>
            <div className="flex gap-2 justify-end">
              <button
                onClick={resetForm}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmit}
                disabled={!formName || !formSubject || !formBody}
                className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Add Template
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((t) => (
            <div
              key={t.id}
              className="bg-white rounded-xl border border-slate-200 p-5 hover:border-emerald-200 hover:shadow-sm transition-all cursor-pointer"
            >
              <div className="flex items-start justify-between mb-2">
                <h3 className="font-medium text-slate-900">{t.name}</h3>
                <span className="px-2 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-500">
                  {categoryMap[t.type] || t.type}
                </span>
              </div>
              <p className="text-sm text-slate-500 mb-2 font-mono">{t.subject}</p>
              <div className="flex flex-wrap gap-1 mb-3">
                {t.variables.map((v) => (
                  <span
                    key={v}
                    className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-emerald-50 text-emerald-600"
                  >
                    {`{${v}}`}
                  </span>
                ))}
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">{t.variables.length} variables</span>
                <div className="flex gap-2">
                  <button className="text-xs text-emerald-600 hover:text-emerald-700 font-medium">
                    Edit
                  </button>
                  <button
                    onClick={() => setPreviewId(previewId === t.id ? null : t.id)}
                    className="text-xs text-slate-400 hover:text-slate-600 font-medium"
                  >
                    {previewId === t.id ? "Hide" : "Preview"}
                  </button>
                </div>
              </div>
              {previewId === t.id && (
                <div className="mt-3 pt-3 border-t border-slate-100">
                  <pre className="text-xs text-slate-600 whitespace-pre-wrap font-sans leading-relaxed">
                    {t.body}
                  </pre>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
