"use client";
import { use, useState, useMemo } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { useStore } from "@/lib/store";
import { stageLabels, stageColors } from "@/lib/types";

// ── Document type colors ────────────────────────────────────────────────────

const docTypeColors: Record<string, string> = {
  nda: "text-red-400",
  contract: "text-purple-400",
  w9: "text-amber-400",
  insurance: "text-blue-400",
  other: "text-slate-400",
};

const docTypeLabels: Record<string, string> = {
  nda: "NDA",
  contract: "Contract",
  w9: "W-9",
  insurance: "Insurance",
  other: "Other",
};

// ── Star Rating ─────────────────────────────────────────────────────────────

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-4 h-4 ${star <= rating ? "text-amber-400" : "text-slate-200"}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

// ── Status badge ────────────────────────────────────────────────────────────

function StatusBadge({ status }: { status: string }) {
  const colors =
    status === "active"
      ? "bg-emerald-50 text-emerald-600"
      : status === "new"
        ? "bg-blue-50 text-blue-600"
        : "bg-slate-100 text-slate-500";
  return (
    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${colors}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
}

// ── Page Component ──────────────────────────────────────────────────────────

export default function VendorDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const vendors = useStore((s) => s.vendors);
  const orders = useStore((s) => s.orders);
  const updateVendor = useStore((s) => s.updateVendor);
  const vendor = useMemo(() => vendors.find((v) => v.id === id), [vendors, id]);

  const [isSaving, setIsSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [editingNotes, setEditingNotes] = useState(false);
  const [notesValue, setNotesValue] = useState("");

  const vendorOrders = useMemo(
    () => (vendor ? orders.filter((o) => o.vendor === vendor.name) : []),
    [orders, vendor]
  );

  // ── Not found ───────────────────────────────────────────────────────────

  if (!vendor) {
    return (
      <>
        <Header title="Vendor Not Found" subtitle="" />
        <div className="p-6 text-center text-slate-400">
          <p className="text-lg mb-4">Vendor not found</p>
          <Link
            href="/vendors"
            className="text-emerald-600 hover:text-emerald-700 font-medium"
          >
            &larr; Back to Vendors
          </Link>
        </div>
      </>
    );
  }

  // ── Save handler ────────────────────────────────────────────────────────

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    }, 1500);
  };

  // ── Render ──────────────────────────────────────────────────────────────

  return (
    <>
      <Header
        title={vendor.name}
        subtitle={`${vendor.category || "Vendor"} · ${vendor.contact}`}
      />
      <div className="p-6">
        {/* Back link */}
        <Link
          href="/vendors"
          className="text-sm text-slate-400 hover:text-slate-600 mb-4 flex items-center gap-1 transition-colors w-fit"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Vendors
        </Link>

        {/* ── Header Card ──────────────────────────────────────────────── */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mb-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {/* Vendor avatar */}
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center text-lg font-bold shrink-0">
              {vendor.name.charAt(0)}
            </div>
            <div>
              <div className="flex items-center gap-2 mb-1">
                <h2 className="text-xl font-bold text-slate-900">{vendor.name}</h2>
                <StatusBadge status={vendor.status} />
                {vendor.category && (
                  <span className="text-xs bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                    {vendor.category}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-3 text-sm text-slate-500">
                <span>{vendor.contact}</span>
                <span>·</span>
                <span>{vendor.email}</span>
                {vendor.rating && (
                  <>
                    <span>·</span>
                    <StarRating rating={vendor.rating} />
                  </>
                )}
              </div>
            </div>
          </div>
          {vendor.website && (
            <a
              href={vendor.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-emerald-600 hover:text-emerald-700 font-medium flex items-center gap-1 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              Website
            </a>
          )}
        </div>

        {/* ── Two-Column Layout ────────────────────────────────────────── */}
        <div className="grid grid-cols-5 gap-4">
          {/* LEFT COLUMN */}
          <div className="col-span-3 space-y-4">
            {/* Company Information */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900">Company Information</h3>
                <button className="text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 p-1.5 rounded-lg transition-colors" title="Edit company information">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
              </div>
              <div className="grid grid-cols-2 gap-x-8 gap-y-4">
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase mb-1">Company Name</p>
                  <p className="text-sm text-slate-900 font-medium">{vendor.name}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase mb-1">Email</p>
                  <p className="text-sm text-slate-900 font-medium">{vendor.email}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase mb-1">Phone</p>
                  <p className="text-sm text-slate-900 font-medium">{vendor.phone || "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase mb-1">Website</p>
                  {vendor.website ? (
                    <a
                      href={vendor.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-emerald-600 font-medium hover:text-emerald-700 transition-colors"
                    >
                      {vendor.website}
                    </a>
                  ) : (
                    <p className="text-sm text-slate-900 font-medium">—</p>
                  )}
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase mb-1">Address</p>
                  <p className="text-sm text-slate-900 font-medium">{vendor.address || "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase mb-1">Billing Address</p>
                  <p className="text-sm text-slate-900 font-medium">
                    {vendor.billingAddress
                      ? `${vendor.billingAddress.street}, ${vendor.billingAddress.city}, ${vendor.billingAddress.state} ${vendor.billingAddress.zip}, ${vendor.billingAddress.country}`
                      : "—"}
                  </p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase mb-1">Tax / VAT ID</p>
                  <p className="text-sm text-slate-900 font-medium">{vendor.taxId || "—"}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400 uppercase mb-1">Payment Terms</p>
                  <p className="text-sm text-slate-900 font-medium">{vendor.paymentTerms || "—"}</p>
                </div>
              </div>
            </div>

            {/* Contacts */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-slate-900">Contacts</h3>
                <button className="text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 p-1.5 rounded-lg transition-colors" title="Edit contacts">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                  </svg>
                </button>
              </div>
              {vendor.contacts && vendor.contacts.length > 0 ? (
                <div className="space-y-3">
                  {vendor.contacts.map((c, i) => (
                    <div
                      key={i}
                      className="flex items-center gap-4 p-3 rounded-lg bg-slate-50 border border-slate-100"
                    >
                      <div className="w-10 h-10 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-sm font-medium shrink-0">
                        {c.name
                          .split(" ")
                          .map((w) => w[0])
                          .join("")}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-slate-900">{c.name}</p>
                        <p className="text-xs text-slate-400">{c.role}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm text-slate-600">{c.email}</p>
                        {c.phone && (
                          <p className="text-xs text-slate-400">{c.phone}</p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-6">
                  <p className="text-sm text-slate-400">No contacts added yet</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Primary contact: {vendor.contact} ({vendor.email})
                  </p>
                </div>
              )}
            </div>

            {/* Notes */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-lg font-bold text-slate-900">Notes</h3>
                {editingNotes ? (
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() => setEditingNotes(false)}
                      className="text-slate-400 hover:text-slate-600 hover:bg-slate-100 p-1.5 rounded-lg transition-colors text-xs font-medium"
                      title="Cancel"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={() => {
                        updateVendor(vendor.id, { notes: notesValue });
                        setEditingNotes(false);
                      }}
                      className="text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 p-1.5 rounded-lg transition-colors text-xs font-medium"
                      title="Save notes"
                    >
                      Save
                    </button>
                  </div>
                ) : (
                  <button
                    onClick={() => {
                      setNotesValue(vendor.notes || "");
                      setEditingNotes(true);
                    }}
                    className="text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 p-1.5 rounded-lg transition-colors"
                    title="Edit notes"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                    </svg>
                  </button>
                )}
              </div>
              {editingNotes ? (
                <textarea
                  value={notesValue}
                  onChange={(e) => setNotesValue(e.target.value)}
                  rows={4}
                  autoFocus
                  className="w-full text-sm text-slate-900 border border-slate-200 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-colors resize-y leading-relaxed"
                  placeholder="Add notes about this vendor..."
                />
              ) : (
                <p className="text-sm text-slate-600 whitespace-pre-line leading-relaxed">
                  {vendor.notes || "No notes yet."}
                </p>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN */}
          <div className="col-span-2 space-y-4">
            {/* Quick Stats */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Quick Stats</h3>
              <dl className="space-y-2.5 text-sm">
                <div className="flex justify-between">
                  <dt className="text-slate-400">Status</dt>
                  <dd>
                    <StatusBadge status={vendor.status} />
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-400">Total Orders</dt>
                  <dd className="text-slate-800 font-medium">
                    {vendorOrders.length > 0 ? vendorOrders.length : vendor.orders}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-400">Total Spent</dt>
                  <dd className="text-slate-800 font-medium">{vendor.spent}</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-400">Avg Lead Time</dt>
                  <dd className="text-slate-800 font-medium">
                    {vendor.avgLeadTime || "—"}
                  </dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-slate-400">Payment Terms</dt>
                  <dd className="text-slate-800 font-medium">
                    {vendor.paymentTerms || "—"}
                  </dd>
                </div>
              </dl>
            </div>

            {/* Documents */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-semibold text-slate-800">Documents</h3>
                <button className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-lg hover:bg-slate-200 transition-colors font-medium">
                  + Upload
                </button>
              </div>
              {vendor.documents && vendor.documents.length > 0 ? (
                <div className="space-y-1">
                  {vendor.documents.map((doc) => (
                    <div
                      key={doc.id}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors group"
                    >
                      <svg
                        className={`w-5 h-5 shrink-0 ${docTypeColors[doc.type] || "text-slate-400"}`}
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                        />
                      </svg>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-700 truncate">{doc.name}</p>
                        <p className="text-xs text-slate-400">
                          {docTypeLabels[doc.type] || doc.type} · {doc.uploadedAt} · {doc.size}
                        </p>
                      </div>
                      <svg
                        className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0"
                        fill="none"
                        stroke="currentColor"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"
                        />
                      </svg>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400 text-center py-4">
                  No documents uploaded
                </p>
              )}
            </div>

            {/* Recent Orders */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Recent Orders</h3>
              {vendorOrders.length > 0 ? (
                <div className="space-y-2">
                  {vendorOrders.slice(0, 5).map((o) => (
                    <Link
                      key={o.id}
                      href={`/orders/${o.id}`}
                      className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 transition-colors"
                    >
                      <div>
                        <p className="text-sm font-medium text-slate-800">{o.id}</p>
                        <p className="text-xs text-slate-400 truncate max-w-[180px]">
                          {o.items}
                        </p>
                      </div>
                      <div className="text-right">
                        <span
                          className={`text-xs px-2 py-0.5 rounded-full font-medium ${stageColors[o.stage] || "bg-slate-100 text-slate-500"}`}
                        >
                          {stageLabels[o.stage] || o.stage}
                        </span>
                        <p className="text-xs text-slate-400 mt-0.5">{o.amount}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-slate-400 text-center py-4">
                  No orders yet
                </p>
              )}
            </div>
          </div>
        </div>

        {/* ── Save & Sync Button ──────────────────────────────────────── */}
        <div className="mt-6 flex justify-end items-center gap-3">
          {saveSuccess && (
            <span className="text-sm text-emerald-600 font-medium flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
              Saved &amp; synced with QuickBooks
            </span>
          )}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="bg-emerald-500 hover:bg-emerald-600 disabled:opacity-70 disabled:cursor-not-allowed text-white px-6 py-3 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2"
          >
            {isSaving ? (
              <>
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Syncing...
              </>
            ) : (
              <>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                  />
                </svg>
                Save &amp; Sync with QBO
              </>
            )}
          </button>
        </div>
      </div>
    </>
  );
}
