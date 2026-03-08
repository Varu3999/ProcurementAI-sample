"use client";
import { useState } from "react";
import { Header } from "@/components/Header";
import { useStore } from "@/lib/store";

export default function VendorsPage() {
  const vendors = useStore((s) => s.vendors);
  const addVendor = useStore((s) => s.addVendor);
  const orders = useStore((s) => s.orders);
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Form state
  const [formName, setFormName] = useState("");
  const [formContact, setFormContact] = useState("");
  const [formEmail, setFormEmail] = useState("");
  const [formPhone, setFormPhone] = useState("");
  const [formCategory, setFormCategory] = useState("");
  const [formAddress, setFormAddress] = useState("");

  const filtered = search
    ? vendors.filter(
        (v) =>
          v.name.toLowerCase().includes(search.toLowerCase()) ||
          v.contact.toLowerCase().includes(search.toLowerCase()) ||
          v.email.toLowerCase().includes(search.toLowerCase()) ||
          (v.category || "").toLowerCase().includes(search.toLowerCase())
      )
    : vendors;

  const resetForm = () => {
    setFormName("");
    setFormContact("");
    setFormEmail("");
    setFormPhone("");
    setFormCategory("");
    setFormAddress("");
    setShowForm(false);
  };

  const handleSubmit = () => {
    if (!formName || !formContact || !formEmail) return;
    addVendor({
      id: `v-${Date.now()}`,
      name: formName,
      contact: formContact,
      email: formEmail,
      phone: formPhone || undefined,
      address: formAddress || undefined,
      category: formCategory || undefined,
      orders: 0,
      spent: "$0",
      spentNum: 0,
      status: "new",
      avgLeadTime: "-",
    });
    resetForm();
  };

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
          <button
            onClick={() => setShowForm(true)}
            className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
          >
            + Add Vendor
          </button>
        </div>

        {/* Add Vendor Form */}
        {showForm && (
          <div className="bg-white rounded-xl border border-emerald-200 shadow-sm p-5 mb-6">
            <h3 className="font-semibold text-slate-900 mb-4">Add New Vendor</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. McMaster-Carr"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Contact Name</label>
                <input
                  type="text"
                  value={formContact}
                  onChange={(e) => setFormContact(e.target.value)}
                  placeholder="e.g. John Smith"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email</label>
                <input
                  type="email"
                  value={formEmail}
                  onChange={(e) => setFormEmail(e.target.value)}
                  placeholder="e.g. sales@vendor.com"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                <input
                  type="text"
                  value={formPhone}
                  onChange={(e) => setFormPhone(e.target.value)}
                  placeholder="e.g. (555) 123-4567"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                <input
                  type="text"
                  value={formCategory}
                  onChange={(e) => setFormCategory(e.target.value)}
                  placeholder="e.g. Fasteners & Hardware"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Address</label>
                <input
                  type="text"
                  value={formAddress}
                  onChange={(e) => setFormAddress(e.target.value)}
                  placeholder="e.g. 123 Industrial Pkwy, Cleveland OH"
                  className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
                />
              </div>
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
                disabled={!formName || !formContact || !formEmail}
                className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
              >
                Add Vendor
              </button>
            </div>
          </div>
        )}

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
              </tr>
            </thead>
            <tbody>
              {filtered.map((v) => {
                const vendorOrders = orders.filter((o) => o.vendor === v.name);
                return (
                  <tr
                    key={v.id}
                    className="border-b border-slate-50 hover:bg-slate-50/50 transition-colors cursor-pointer"
                    onClick={() => (window.location.href = `/vendors/${v.id}`)}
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
                    <td className="px-5 py-3 text-slate-600">{v.avgLeadTime || "-"}</td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-5 py-12 text-center text-sm text-slate-400">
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
