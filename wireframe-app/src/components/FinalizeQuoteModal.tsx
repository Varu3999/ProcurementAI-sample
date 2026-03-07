"use client";
import { useState } from "react";
import type { Order, EmailMessage } from "@/lib/types";

interface FinalizeQuoteModalProps {
  order: Order;
  onConfirm: (
    email: EmailMessage,
    document: { name: string; type: string; date: string; color: string }
  ) => void;
  onCancel: () => void;
}

// Inline editable field - click to edit, blur to save
function EditableField({
  value,
  onChange,
  className = "",
  inputClassName = "",
  multiline = false,
  rows = 1,
}: {
  value: string;
  onChange: (v: string) => void;
  className?: string;
  inputClassName?: string;
  multiline?: boolean;
  rows?: number;
}) {
  const [editing, setEditing] = useState(false);

  if (editing) {
    if (multiline) {
      return (
        <textarea
          autoFocus
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onBlur={() => setEditing(false)}
          rows={rows}
          className={`w-full bg-white border border-purple-300 rounded px-2 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 resize-none ${inputClassName}`}
        />
      );
    }
    return (
      <input
        autoFocus
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={() => setEditing(false)}
        onKeyDown={(e) => e.key === "Enter" && setEditing(false)}
        className={`w-full bg-white border border-purple-300 rounded px-2 py-0.5 text-sm focus:outline-none focus:ring-2 focus:ring-purple-500/30 ${inputClassName}`}
      />
    );
  }

  return (
    <span
      onClick={() => setEditing(true)}
      className={`cursor-pointer hover:bg-purple-50 rounded px-1 -mx-1 transition-colors border border-transparent hover:border-purple-200 ${className}`}
      title="Click to edit"
    >
      {value || <span className="text-slate-300 italic">Click to edit</span>}
    </span>
  );
}

export function FinalizeQuoteModal({ order, onConfirm, onCancel }: FinalizeQuoteModalProps) {
  const [step, setStep] = useState<"preview" | "confirmed">("preview");
  const now = new Date();
  const nowStr = now.toLocaleDateString("en-US", { month: "short", day: "numeric" });

  // ── Editable PO fields ──
  const [poItem, setPoItem] = useState(order.items);
  const [poSpecs, setPoSpecs] = useState(order.specs || "");
  const [poQty, setPoQty] = useState(order.quantity);
  const [poAmount, setPoAmount] = useState(order.amount);
  const [poTerms, setPoTerms] = useState("Net 30");
  const [poNeededBy, setPoNeededBy] = useState(order.neededBy || "TBD");

  // ── Editable email fields ──
  const [emailTo, setEmailTo] = useState(`${order.vendorContact} <${order.vendorEmail}>`);
  const [emailSubject, setEmailSubject] = useState(`${order.id} - ${order.items}`);
  const [emailBodyText, setEmailBodyText] = useState(
    `Hi ${order.vendorContact || "there"},\n\nPlease find the attached purchase order ${order.id}.\n\nOrder Details:\n- Item: ${order.items}\n- Quantity: ${order.quantity}\n- Total: ${order.amount}\n- Terms: Net 30\n\nPlease confirm receipt and expected ship date.\n\nThank you,\nDana Rivera\nApex Manufacturing`
  );

  const handleApprove = () => {
    const poEmail: EmailMessage = {
      id: `email-${Date.now()}`,
      orderId: order.id,
      from: "Dana Rivera (You)",
      fromRole: "sc",
      fromInitials: "D",
      fromColor: "bg-emerald-100 text-emerald-700",
      to: emailTo,
      subject: emailSubject,
      body: emailBodyText,
      timestamp: nowStr,
      timestampMs: now.getTime(),
      classification: "po",
      isDocument: true,
      documentName: `${order.id}.pdf`,
      documentDetail: `${poQty} ${poItem} - ${poAmount} - ${poTerms}`,
      aiNote: "PO auto-generated from accepted quote",
    };

    const poDocument = {
      name: `${order.id}.pdf`,
      type: "Purchase Order",
      date: nowStr,
      color: "text-purple-500",
    };

    onConfirm(poEmail, poDocument);
    setStep("confirmed");
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onCancel} />

      {/* Modal */}
      <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col mx-4">
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between shrink-0">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Finalize Quote & Create PO</h2>
            <p className="text-sm text-slate-500">{order.id} · {order.vendor} · {order.items}</p>
          </div>
          <button
            onClick={onCancel}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        {step === "preview" ? (
          <>
            {/* Body - Two columns */}
            <div className="flex-1 overflow-auto p-6">
              {/* Edit hint */}
              <div className="mb-4 flex items-center gap-2 px-3 py-2 bg-purple-50 rounded-lg text-xs text-purple-700">
                <svg className="w-4 h-4 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                </svg>
                Click any highlighted value in the PO or email to edit it before sending.
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Left: PO Document Preview */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                    </svg>
                    Purchase Order Preview
                  </h3>
                  <div className="bg-white border border-slate-200 rounded-xl shadow-sm p-6 space-y-5">
                    {/* PO Header */}
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-xs font-bold text-slate-400 tracking-wider">APEX MANUFACTURING</p>
                        <p className="text-[10px] text-slate-400">4500 Industrial Blvd, Columbus OH 43228</p>
                      </div>
                      <div className="text-right">
                        <p className="text-lg font-bold text-purple-600">PURCHASE ORDER</p>
                        <p className="text-sm font-medium text-slate-700">{order.id}</p>
                        <p className="text-xs text-slate-400">Date: {nowStr}</p>
                      </div>
                    </div>

                    <hr className="border-slate-200" />

                    {/* Vendor + Ship To */}
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 tracking-wider mb-1">VENDOR</p>
                        <p className="text-sm font-medium text-slate-900">{order.vendor}</p>
                        <p className="text-xs text-slate-500">{order.vendorContact}</p>
                        <p className="text-xs text-slate-500">{order.vendorEmail}</p>
                      </div>
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 tracking-wider mb-1">SHIP TO</p>
                        <p className="text-sm font-medium text-slate-900">Apex Manufacturing</p>
                        <p className="text-xs text-slate-500">Attn: Receiving Dept.</p>
                        <p className="text-xs text-slate-500">4500 Industrial Blvd</p>
                        <p className="text-xs text-slate-500">Columbus, OH 43228</p>
                      </div>
                    </div>

                    {/* Line Items Table */}
                    <div>
                      <div className="bg-slate-50 rounded-t-lg px-3 py-2 grid grid-cols-12 gap-2 text-[10px] font-bold text-slate-500 tracking-wider">
                        <div className="col-span-5">ITEM</div>
                        <div className="col-span-3">SPECS</div>
                        <div className="col-span-2 text-right">QTY</div>
                        <div className="col-span-2 text-right">AMOUNT</div>
                      </div>
                      <div className="px-3 py-3 grid grid-cols-12 gap-2 text-sm border-b border-slate-100 items-center">
                        <div className="col-span-5 text-slate-900">
                          <EditableField value={poItem} onChange={setPoItem} />
                        </div>
                        <div className="col-span-3 text-slate-500 text-xs">
                          <EditableField value={poSpecs} onChange={setPoSpecs} />
                        </div>
                        <div className="col-span-2 text-right text-slate-600">
                          <EditableField value={poQty} onChange={setPoQty} />
                        </div>
                        <div className="col-span-2 text-right font-medium text-slate-900">
                          <EditableField value={poAmount} onChange={setPoAmount} />
                        </div>
                      </div>
                    </div>

                    {/* Totals */}
                    <div className="flex justify-end">
                      <div className="w-48 space-y-1">
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Subtotal</span>
                          <span className="text-slate-700">{poAmount}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-slate-500">Tax</span>
                          <span className="text-slate-700">$0.00</span>
                        </div>
                        <hr className="border-slate-200" />
                        <div className="flex justify-between text-sm font-bold">
                          <span className="text-slate-900">Total</span>
                          <span className="text-slate-900">{poAmount}</span>
                        </div>
                      </div>
                    </div>

                    {/* Terms */}
                    <div className="text-xs text-slate-500 space-y-1 pt-2 border-t border-slate-100">
                      <p>
                        <span className="font-medium text-slate-600">Payment Terms: </span>
                        <EditableField value={poTerms} onChange={setPoTerms} className="text-xs" />
                      </p>
                      <p>
                        <span className="font-medium text-slate-600">Required By: </span>
                        <EditableField value={poNeededBy} onChange={setPoNeededBy} className="text-xs" />
                      </p>
                      <p className="text-[10px] text-slate-400 pt-2">Authorized by: Dana Rivera, Supply Chain</p>
                    </div>
                  </div>
                </div>

                {/* Right: Email Draft */}
                <div>
                  <h3 className="text-sm font-semibold text-slate-800 mb-3 flex items-center gap-2">
                    <svg className="w-4 h-4 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    Email to Vendor
                  </h3>
                  <div className="bg-white border border-slate-200 rounded-xl shadow-sm overflow-hidden">
                    {/* Email header fields - editable */}
                    <div className="px-4 py-3 space-y-2 border-b border-slate-100">
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-slate-400 w-14 shrink-0">From:</span>
                        <span className="text-slate-700 font-medium">Dana Rivera &lt;dana@apexmfg.com&gt;</span>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-slate-400 w-14 shrink-0">To:</span>
                        <div className="flex-1">
                          <EditableField value={emailTo} onChange={setEmailTo} className="text-sm font-medium text-slate-700" />
                        </div>
                      </div>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-slate-400 w-14 shrink-0">Subject:</span>
                        <div className="flex-1">
                          <EditableField value={emailSubject} onChange={setEmailSubject} className="text-sm font-medium text-slate-700" />
                        </div>
                      </div>
                    </div>

                    {/* Email body - editable textarea */}
                    <div className="px-4 py-3">
                      <textarea
                        value={emailBodyText}
                        onChange={(e) => setEmailBodyText(e.target.value)}
                        rows={14}
                        className="w-full text-sm text-slate-700 leading-relaxed bg-transparent border border-transparent hover:border-slate-200 focus:border-purple-300 rounded-lg px-2 py-1 focus:outline-none focus:ring-2 focus:ring-purple-500/20 resize-none transition-colors"
                      />
                    </div>

                    {/* Attachment */}
                    <div className="px-4 py-3 border-t border-slate-100 bg-slate-50/50">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-lg bg-purple-50 flex items-center justify-center">
                          <svg className="w-5 h-5 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                          </svg>
                        </div>
                        <div>
                          <p className="text-sm font-medium text-slate-700">{order.id}.pdf</p>
                          <p className="text-xs text-slate-400">Purchase Order - will be attached</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AI note */}
                  <div className="mt-3 flex items-start gap-2 px-3 py-2 bg-emerald-50 rounded-lg">
                    <svg className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                    </svg>
                    <p className="text-xs text-emerald-700">
                      AI generated this PO from the accepted quote. You can edit any field before sending.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-slate-200 flex items-center justify-end gap-3 shrink-0 bg-slate-50/50">
              <button
                onClick={onCancel}
                className="px-4 py-2 rounded-lg text-sm font-medium text-slate-500 hover:bg-slate-100 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleApprove}
                className="bg-purple-600 hover:bg-purple-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition-colors shadow-sm flex items-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Approve & Send PO
              </button>
            </div>
          </>
        ) : (
          /* Confirmed state */
          <div className="flex-1 flex flex-col items-center justify-center py-16 px-6">
            <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-4">
              <svg className="w-8 h-8 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">PO Sent Successfully</h3>
            <p className="text-sm text-slate-500 mb-1">
              Purchase order {order.id} has been sent to {order.vendorContact} at {order.vendor}.
            </p>
            <p className="text-xs text-slate-400 mb-6">
              The PO document has been added to the order and the email thread has been updated.
            </p>
            <button
              onClick={onCancel}
              className="bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
