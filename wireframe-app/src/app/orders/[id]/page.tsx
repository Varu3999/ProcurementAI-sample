"use client";
import { use, useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { Header } from "@/components/Header";
import { useStore } from "@/lib/store";
import {
  stageLabels,
  stageColors,
  vendorStages,
  marketplaceStages,
} from "@/lib/types";
import type { Stage, EmailMessage } from "@/lib/types";
import { generateAndDownloadPDF } from "@/lib/generate-pdf";
import { FinalizeQuoteModal } from "@/components/FinalizeQuoteModal";

function classificationBadge(c?: string) {
  const map: Record<string, { label: string; color: string }> = {
    quote: { label: "Quote", color: "bg-amber-50 text-amber-600" },
    invoice: { label: "Invoice", color: "bg-indigo-50 text-indigo-600" },
    shipping: { label: "Shipping", color: "bg-blue-50 text-blue-600" },
    question_technical: { label: "Tech Q", color: "bg-purple-50 text-purple-600" },
    question_logistics: { label: "Logistics", color: "bg-cyan-50 text-cyan-600" },
    acknowledgment: { label: "Ack", color: "bg-slate-100 text-slate-500" },
    delay: { label: "Delay", color: "bg-red-50 text-red-600" },
    customs: { label: "Customs", color: "bg-orange-50 text-orange-600" },
    payment_confirmation: { label: "Payment", color: "bg-emerald-50 text-emerald-600" },
    po: { label: "PO", color: "bg-purple-50 text-purple-600" },
    rfq: { label: "RFQ", color: "bg-amber-50 text-amber-600" },
    follow_up: { label: "Follow-up", color: "bg-slate-100 text-slate-500" },
    general: { label: "General", color: "bg-slate-100 text-slate-500" },
  };
  const info = map[c || "general"] || map.general;
  return (
    <span className={`text-xs px-1.5 py-0.5 rounded font-medium ${info.color}`}>
      {info.label}
    </span>
  );
}

export default function OrderDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const orders = useStore((s) => s.orders);
  const order = useMemo(() => orders.find((o) => o.id === id), [orders, id]);
  const advanceStage = useStore((s) => s.advanceStage);
  const addEmail = useStore((s) => s.addEmail);
  const addDocument = useStore((s) => s.addDocument);

  // Finalize Quote modal state
  const [showFinalizeModal, setShowFinalizeModal] = useState(false);

  // AI Draft state
  const [draft, setDraft] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [fullDraft, setFullDraft] = useState("");
  const [showSendConfirm, setShowSendConfirm] = useState(false);

  const generateDraft = () => {
    if (!order) return;
    let text = "";
    if (order.stage === "quoting") {
      text = `Hi ${order.vendorContact || "there"},\n\nThank you for your quote on ${order.items}. The pricing looks reasonable. Could you confirm the lead time and whether you can meet our needed-by date of ${order.neededBy}?\n\nWe'd like to proceed quickly on this.\n\nBest regards,\nDana Rivera\nApex Manufacturing`;
    } else if (order.stage === "shipped") {
      text = `Hi ${order.vendorContact || "there"},\n\nThank you for the shipping confirmation. We're tracking the shipment and everything looks on schedule.\n\nCould you please confirm the packing list includes all ${order.quantity} as specified in ${order.id}?\n\nBest regards,\nDana Rivera\nApex Manufacturing`;
    } else if (order.stage === "invoicing") {
      text = `Hi ${order.vendorContact || "there"},\n\nWe've received the invoice for ${order.id}. Our finance team will review and process payment per the agreed terms.\n\nPlease allow 2-3 business days for processing.\n\nBest regards,\nDana Rivera\nApex Manufacturing`;
    } else {
      text = `Hi ${order.vendorContact || "there"},\n\nThank you for the update on ${order.id}. I've noted the information and will follow up if we have any questions.\n\nBest regards,\nDana Rivera\nApex Manufacturing`;
    }
    setFullDraft(text);
    setDraft("");
    setIsTyping(true);
  };

  useEffect(() => {
    if (!isTyping || !fullDraft) return;
    let idx = 0;
    const interval = setInterval(() => {
      idx++;
      setDraft(fullDraft.slice(0, idx));
      if (idx >= fullDraft.length) {
        setIsTyping(false);
        clearInterval(interval);
      }
    }, 12);
    return () => clearInterval(interval);
  }, [isTyping, fullDraft]);

  if (!order) {
    return (
      <>
        <Header title="Order Not Found" subtitle="" />
        <div className="p-6 text-center text-slate-400">
          <p className="text-lg mb-4">Order {id} not found</p>
          <Link href="/orders" className="text-emerald-600 hover:text-emerald-700 font-medium">
            ← Back to Orders
          </Link>
        </div>
      </>
    );
  }

  const stages: Stage[] =
    order.type === "vendor" ? [...vendorStages] : [...marketplaceStages];
  const currentStageIdx = stages.indexOf(order.stage as Stage);
  const isLastStage = currentStageIdx === stages.length - 1;
  const nextStageLabel = !isLastStage
    ? stageLabels[stages[currentStageIdx + 1]] || stages[currentStageIdx + 1]
    : null;

  const handleAdvance = () => advanceStage(order.id);

  const handleFinalizeConfirm = (
    email: EmailMessage,
    document: { name: string; type: string; date: string; color: string }
  ) => {
    addEmail(order.id, email);
    addDocument(order.id, document);
    advanceStage(order.id);
    setTimeout(() => setShowFinalizeModal(false), 2000);
  };

  const handleSendEmail = () => {
    if (!draft.trim()) return;
    const now = new Date();
    const email: EmailMessage = {
      id: `email-${Date.now()}`,
      orderId: order.id,
      from: "Dana Rivera",
      fromRole: "sc",
      fromInitials: "D",
      fromColor: "bg-emerald-100 text-emerald-700",
      to: order.vendorContact || order.vendor,
      subject: `Re: ${order.id} - ${order.items}`,
      body: draft,
      timestamp: now.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      timestampMs: now.getTime(),
      classification: "general",
    };
    addEmail(order.id, email);
    setDraft("");
    setShowSendConfirm(true);
    setTimeout(() => setShowSendConfirm(false), 3000);
  };

  return (
    <>
      <Header title={order.id} subtitle={`${order.vendor} · ${order.items}`} />
      <div className="p-6">
        <Link href="/" className="text-sm text-slate-400 hover:text-slate-600 mb-4 flex items-center gap-1 transition-colors">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Dashboard
        </Link>

        {/* Order Header */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5 mb-4">
          <div className="flex items-start justify-between">
            <div>
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-bold text-slate-900">{order.id}</h2>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${stageColors[order.stage]}`}>
                  {stageLabels[order.stage]}
                </span>
                <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${
                  order.type === "vendor" ? "bg-slate-100 text-slate-500" : "bg-emerald-50 text-emerald-600"
                }`}>
                  {order.type === "vendor" ? "Vendor RFQ" : "Marketplace"}
                </span>
                {order.atRisk && (
                  <span className="text-xs bg-red-50 text-red-600 px-2.5 py-1 rounded-full font-medium">At Risk</span>
                )}
                {!order.atRisk && order.stage === "shipped" && (
                  <span className="text-xs bg-emerald-50 text-emerald-600 px-2.5 py-1 rounded-full font-medium">On Track</span>
                )}
              </div>
              <p className="text-sm text-slate-400 mt-1">{order.vendor} · {order.items} · {order.quantity}</p>
            </div>
            <div className="text-right">
              <p className="text-xs text-slate-400">Requested by</p>
              <p className="text-sm text-slate-800 font-medium">{order.requestedBy}</p>
            </div>
          </div>

          {/* Pipeline Progress */}
          <div className="mt-5 flex items-center gap-1">
            {stages.map((stage, i) => {
              const done = i < currentStageIdx;
              const current = i === currentStageIdx;
              return (
                <div key={stage} className="flex items-center gap-1 flex-1">
                  <div className="flex items-center gap-1 shrink-0">
                    <div className={`w-2.5 h-2.5 rounded-full ${
                      done ? "bg-emerald-500" : current ? "bg-blue-500 ring-4 ring-blue-100" : "bg-slate-200"
                    }`}></div>
                    <span className={`text-xs font-medium ${
                      done ? "text-emerald-600" : current ? "text-blue-600 font-bold" : "text-slate-400"
                    }`}>
                      {stageLabels[stage]}
                    </span>
                  </div>
                  {i < stages.length - 1 && (
                    <div className={`h-0.5 flex-1 rounded ${done ? "bg-emerald-400" : current ? "bg-blue-300" : "bg-slate-200"}`}></div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Key Dates + Advance */}
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-8 text-xs">
              <div><span className="text-slate-400">Needed by: </span><span className="text-slate-700 font-medium">{order.neededBy}</span></div>
              <div><span className="text-slate-400">Expected: </span><span className={`font-medium ${order.atRisk ? "text-red-500" : "text-emerald-600"}`}>{order.eta}</span></div>
              <div><span className="text-slate-400">Total: </span><span className="text-slate-700 font-medium">{order.amount}</span></div>
              <div><span className="text-slate-400">Assigned to: </span><span className="text-blue-600 font-medium">{order.assignedTo}</span></div>
            </div>
            <div className="flex items-center gap-2">
              {order.stage === "quoting" && order.type === "vendor" && (
                <button onClick={() => setShowFinalizeModal(true)} className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  Finalize Quote &amp; Create PO
                </button>
              )}
              {order.stage !== "quoting" && !isLastStage && (
                <button onClick={handleAdvance} className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2">
                  Advance to {nextStageLabel}
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-5 gap-4">
          {/* LEFT: Email Thread (3 cols) */}
          <div className="col-span-3 space-y-4">
            {/* AI Draft / Reply Box */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4">
              <div className="flex items-center gap-2 mb-3">
                <h3 className="text-sm font-semibold text-slate-800">Reply</h3>
                <button onClick={generateDraft} disabled={isTyping}
                  className="text-xs bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full font-medium hover:bg-emerald-100 transition-colors disabled:opacity-50">
                  {isTyping ? "✨ Writing..." : "✨ AI Draft"}
                </button>
                {showSendConfirm && <span className="text-xs text-emerald-600 font-medium ml-auto">✓ Sent!</span>}
              </div>
              <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={6}
                placeholder="Type a reply or click AI Draft..."
                className={`w-full bg-slate-50 rounded-lg p-3 border border-slate-200 text-sm text-slate-600 resize-none focus:outline-none focus:ring-2 focus:ring-emerald-500/30 ${isTyping ? "animate-pulse" : ""}`}
              />
              <div className="flex items-center gap-2 mt-3">
                <button onClick={handleSendEmail} disabled={!draft.trim() || isTyping}
                  className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">
                  Send Email
                </button>
                <button onClick={generateDraft} disabled={isTyping}
                  className="border border-slate-200 text-slate-600 px-4 py-2 rounded-lg text-sm hover:bg-slate-50 transition-colors disabled:opacity-50">
                  Regenerate
                </button>
              </div>
            </div>

            {/* Email Thread */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm">
              <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
                <h3 className="text-sm font-semibold text-slate-800">Email Thread ({order.emails.length})</h3>
                <span className="text-xs text-slate-400">Newest first</span>
              </div>
              <div className="divide-y divide-slate-50">
                {[...order.emails].reverse().map((email) => (
                  <div key={email.id} className="px-5 py-4">
                    <div className="flex items-start gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-medium shrink-0 ${email.fromColor}`}>
                        {email.fromInitials}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="text-sm font-medium text-slate-800">{email.from}</span>
                          <span className="text-xs text-slate-400">{email.timestamp}</span>
                          {classificationBadge(email.classification)}
                          {email.fromRole === "ai" && (
                            <span className="text-xs bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded font-medium">AI</span>
                          )}
                        </div>
                        <p className="text-xs text-slate-400 mt-0.5">To: {email.to} · {email.subject}</p>

                        <div className="mt-2 bg-slate-50 rounded-lg p-3 border border-slate-100">
                          <p className="text-sm text-slate-600 whitespace-pre-line">{email.body}</p>
                        </div>

                        {email.isDocument && (
                          <div className="mt-2 flex items-center gap-3 bg-slate-50 rounded-lg p-3 border border-slate-100">
                            <svg className="w-8 h-8 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                            </svg>
                            <div>
                              <p className="text-sm text-slate-800 font-medium">{email.documentName}</p>
                              <p className="text-xs text-slate-400">{email.documentDetail}</p>
                            </div>
                          </div>
                        )}

                        {email.isQuote && email.quoteData && (
                          <div className="mt-2 bg-slate-50 rounded-lg p-3 border border-slate-100">
                            <div className="grid grid-cols-3 gap-4 text-sm">
                              <div><span className="text-slate-400">Price: </span><span className="text-slate-800 font-medium">{email.quoteData.price}</span></div>
                              <div><span className="text-slate-400">Lead time: </span><span className="text-slate-800 font-medium">{email.quoteData.leadTime}</span></div>
                              <div><span className="text-slate-400">Terms: </span><span className="text-slate-800 font-medium">{email.quoteData.terms}</span></div>
                            </div>
                          </div>
                        )}

                        {email.aiNote && (
                          <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                            </svg>
                            {email.aiNote}
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT: Details (2 cols) */}
          <div className="col-span-2 space-y-4">
            {/* Tracking */}
            {order.tracking && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-slate-800 mb-3">Live Tracking</h3>
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded font-medium">{order.tracking.carrier}</span>
                  <span className="text-xs text-slate-400">{order.tracking.trackingNumber}</span>
                </div>
                <div className="flex items-center gap-2 mb-4">
                  <div className="h-2 flex-1 rounded-full bg-slate-100">
                    <div className={`h-2 rounded-full ${order.atRisk ? "bg-red-400" : "bg-emerald-400"}`}
                      style={{ width: `${order.tracking.progress}%` }}></div>
                  </div>
                  <span className="text-xs text-slate-500 font-medium">{order.tracking.progress}%</span>
                </div>
                <div className="space-y-0">
                  {order.tracking.events.map((ev, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="flex flex-col items-center">
                        <div className={`w-3 h-3 rounded-full ${ev.active ? "bg-emerald-500 ring-4 ring-emerald-50" : "bg-emerald-400"}`}></div>
                        {i < order.tracking!.events.length - 1 && <div className="w-0.5 h-8 bg-emerald-200"></div>}
                      </div>
                      <div className="pb-2">
                        <p className={`text-sm ${ev.active ? "text-slate-800 font-medium" : "text-slate-600"}`}>{ev.status}</p>
                        <p className="text-xs text-slate-400">{ev.location} · {ev.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Cart Items (marketplace) */}
            {order.cartItems && order.cartItems.length > 0 && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-slate-800 mb-3">Cart Items</h3>
                <div className="space-y-3">
                  {order.cartItems.map((item) => (
                    <div key={item.id} className="flex items-start gap-3 p-2 rounded-lg bg-slate-50 border border-slate-100">
                      <div className="w-10 h-10 bg-white rounded border border-slate-200 flex items-center justify-center text-xs text-slate-400 shrink-0">
                        {item.marketplace === "amazon" ? "🅰" : item.marketplace === "mcmaster" ? "🔧" : "📦"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-800 font-medium truncate">{item.title}</p>
                        <p className="text-xs text-slate-400">{item.marketplace.charAt(0).toUpperCase() + item.marketplace.slice(1)} · Qty: {item.quantity}</p>
                      </div>
                      <div className="text-right shrink-0">
                        <p className="text-sm font-medium text-slate-800">${item.totalPrice.toFixed(2)}</p>
                        <p className="text-xs text-slate-400">${item.unitPrice.toFixed(2)} ea</p>
                      </div>
                    </div>
                  ))}
                  <div className="flex justify-between pt-2 border-t border-slate-100 text-sm">
                    <span className="text-slate-500">Total</span>
                    <span className="font-medium text-slate-800">${order.cartItems.reduce((s, i) => s + i.totalPrice, 0).toFixed(2)}</span>
                  </div>
                </div>
              </div>
            )}

            {/* Order Details */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Order Details</h3>
              <dl className="space-y-2.5 text-sm">
                {([
                  ["Type", order.type === "vendor" ? "Vendor RFQ" : "Marketplace"],
                  ["Vendor", order.vendor],
                  order.vendorContact ? ["Contact", order.vendorContact] : null,
                  ["Item", order.items],
                  order.specs ? ["Specs", order.specs] : null,
                  ["Quantity", order.quantity],
                  ["Amount", order.amount],
                  ["PO Number", order.id],
                  ["Project", order.project],
                  ["Requested By", order.requestedBy],
                  ["Created", order.createdAt],
                ] as (string[] | null)[]).filter(Boolean).map((pair) => (
                  <div key={pair![0]} className="flex justify-between">
                    <dt className="text-slate-400">{pair![0]}</dt>
                    <dd className="text-slate-800 text-right max-w-[60%]">{pair![1]}</dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Documents */}
            {order.documents && order.documents.length > 0 && (
              <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
                <h3 className="text-sm font-semibold text-slate-800 mb-3">Documents</h3>
                <div className="space-y-1">
                  {order.documents.map((doc) => (
                    <div
                      key={doc.name}
                      onClick={() => generateAndDownloadPDF(doc, order)}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-slate-50 cursor-pointer transition-colors group"
                    >
                      <svg className={`w-5 h-5 ${doc.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-slate-700">{doc.name}</p>
                        <p className="text-xs text-slate-400">{doc.type} · {doc.date}</p>
                      </div>
                      <svg className="w-4 h-4 text-slate-300 group-hover:text-slate-500 transition-colors shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
                      </svg>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Stage History */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-5">
              <h3 className="text-sm font-semibold text-slate-800 mb-3">Stage History</h3>
              <div className="space-y-0.5">
                {order.stageHistory.map((h, i) => {
                  const isCurrent = i === order.stageHistory.length - 1;
                  return (
                    <div key={i} className="flex items-center justify-between text-sm py-1.5">
                      <span className={isCurrent ? "text-blue-600 font-medium" : "text-slate-600"}>
                        {stageLabels[h.stage] || h.stage}
                      </span>
                      <span className="text-slate-400">{h.enteredAt}</span>
                      <span className={`text-xs w-24 text-right ${isCurrent ? "text-blue-500" : "text-slate-400"}`}>
                        {h.assignedTo}
                      </span>
                    </div>
                  );
                })}
              </div>
              {order.stageHistory.length > 1 && (
                <div className="mt-3 pt-3 border-t border-slate-100 flex justify-between text-xs">
                  <span className="text-slate-400">Stages completed</span>
                  <span className="text-slate-700 font-medium">{order.stageHistory.length - 1} of {stages.length - 1}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Finalize Quote Modal */}
      {showFinalizeModal && (
        <FinalizeQuoteModal
          order={order}
          onConfirm={handleFinalizeConfirm}
          onCancel={() => setShowFinalizeModal(false)}
        />
      )}
    </>
  );
}
