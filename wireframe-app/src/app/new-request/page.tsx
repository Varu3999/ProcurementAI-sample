"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Header } from "@/components/Header";
import { useStore, createOrderFromForm } from "@/lib/store";
import { users } from "@/lib/types";
import type { OrderType, CartItem } from "@/lib/types";

const projects = [
  "Production Line A",
  "Assembly station upgrade",
  "CNC maintenance",
  "Packaging line",
  "Lab equipment refresh",
  "Quality testing station",
  "Warehouse ops",
  "Other",
];

interface LineItem {
  id: string;
  sku: string;
  name: string;
  description: string;
  qty: string;
  uom: string;
}

const emptyLine = (): LineItem => ({
  id: `li-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
  sku: "",
  name: "",
  description: "",
  qty: "",
  uom: "pcs",
});

export default function NewRequestPage() {
  const router = useRouter();
  const role = useStore((s) => s.role);
  const addOrder = useStore((s) => s.addOrder);
  const vendors = useStore((s) => s.vendors);
  const user = users[role];

  const [type, setType] = useState<OrderType>("vendor");
  const [items, setItems] = useState("");
  const [specs, setSpecs] = useState("");
  const [quantity, setQuantity] = useState("");
  const [budget, setBudget] = useState("");
  const [neededBy, setNeededBy] = useState("");
  const [project, setProject] = useState(projects[0]);
  const [vendor, setVendor] = useState("");
  const [notes, setNotes] = useState("");

  // Line items state
  const [lineItems, setLineItems] = useState<LineItem[]>([emptyLine()]);

  const updateLineItem = (id: string, field: keyof LineItem, value: string) => {
    setLineItems((prev) =>
      prev.map((li) => (li.id === id ? { ...li, [field]: value } : li))
    );
  };

  const addLineItem = () => {
    setLineItems((prev) => [...prev, emptyLine()]);
  };

  const removeLineItem = (id: string) => {
    if (lineItems.length <= 1) return;
    setLineItems((prev) => prev.filter((li) => li.id !== id));
  };

  // Cart builder state
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [cartUrl, setCartUrl] = useState("");
  const [cartTitle, setCartTitle] = useState("");
  const [cartQty, setCartQty] = useState("1");
  const [cartPrice, setCartPrice] = useState("");
  const [cartMarketplace, setCartMarketplace] = useState<CartItem["marketplace"]>("amazon");

  const addCartItem = () => {
    if (!cartTitle || !cartPrice) return;
    const qty = parseInt(cartQty) || 1;
    const price = parseFloat(cartPrice.replace(/[^0-9.]/g, "")) || 0;
    const item: CartItem = {
      id: `cart-${Date.now()}`,
      marketplace: cartMarketplace,
      url: cartUrl || "#",
      title: cartTitle,
      quantity: qty,
      unitPrice: price,
      totalPrice: price * qty,
    };
    setCartItems([...cartItems, item]);
    setCartUrl("");
    setCartTitle("");
    setCartQty("1");
    setCartPrice("");
  };

  const removeCartItem = (id: string) => {
    setCartItems(cartItems.filter((i) => i.id !== id));
  };

  const cartTotal = cartItems.reduce((s, i) => s + i.totalPrice, 0);

  const filledLines = lineItems.filter((li) => li.name.trim() !== "");

  const handleSubmit = () => {
    if (type === "vendor" && filledLines.length === 0 && !items) return;
    if (type === "marketplace" && !items && cartItems.length === 0) return;

    const lineItemsSummary =
      type === "vendor" && filledLines.length > 0
        ? filledLines.map((li) => `${li.name}${li.sku ? ` (${li.sku})` : ""}`).join(", ")
        : items;

    const lineItemsQty =
      type === "vendor" && filledLines.length > 0
        ? filledLines.map((li) => `${li.qty} ${li.uom}`).join(", ")
        : quantity;

    const order = createOrderFromForm({
      type,
      items: type === "marketplace" && cartItems.length > 0
        ? cartItems.map((i) => i.title).join(", ")
        : lineItemsSummary,
      specs: type === "vendor" ? specs : undefined,
      quantity: type === "marketplace" && cartItems.length > 0
        ? `${cartItems.reduce((s, i) => s + i.quantity, 0)} items`
        : lineItemsQty,
      budget: type === "marketplace" && cartItems.length > 0
        ? `$${cartTotal.toFixed(2)}`
        : budget,
      neededBy,
      project,
      vendor: type === "vendor" ? vendor : undefined,
      notes,
      requestedBy: user.name,
      requestedByRole: role,
      cartItems: type === "marketplace" ? cartItems : undefined,
    });
    addOrder(order);
    router.push(`/orders/${order.id}`);
  };

  return (
    <div>
      <Header title="New Purchase Request" subtitle="Submit a new procurement request" />
      <div className="p-6">
        <div className="max-w-4xl mx-auto space-y-4">
          {/* Order Details */}
          <div>
            <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
              <div className="space-y-5">
                {/* Request type */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Request Type</label>
                  <div className="flex gap-3">
                    <label className={`flex-1 flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                      type === "vendor" ? "border-blue-400 bg-blue-50/50" : "border-slate-200 hover:border-slate-300"
                    }`}>
                      <input type="radio" name="type" checked={type === "vendor"} onChange={() => setType("vendor")} className="accent-blue-800" />
                      <div>
                        <p className="text-sm font-medium text-slate-900">Vendor RFQ</p>
                        <p className="text-xs text-slate-500">Request quote from a vendor</p>
                      </div>
                    </label>
                    <label className={`flex-1 flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${
                      type === "marketplace" ? "border-blue-400 bg-blue-50/50" : "border-slate-200 hover:border-slate-300"
                    }`}>
                      <input type="radio" name="type" checked={type === "marketplace"} onChange={() => setType("marketplace")} className="accent-blue-800" />
                      <div>
                        <p className="text-sm font-medium text-slate-900">Marketplace</p>
                        <p className="text-xs text-slate-500">Amazon, McMaster, eBay, etc.</p>
                      </div>
                    </label>
                  </div>
                </div>

                {/* Vendor PO Fields */}
                {type === "vendor" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Technical Specs (optional)</label>
                      <textarea value={specs} onChange={(e) => setSpecs(e.target.value)} rows={2}
                        placeholder="e.g. Grade A2-70, DIN 933, zinc-plated"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Estimated Budget</label>
                      <input type="text" value={budget} onChange={(e) => setBudget(e.target.value)}
                        placeholder="e.g. $12,500"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Preferred Vendor</label>
                      <select value={vendor} onChange={(e) => setVendor(e.target.value)}
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white">
                        <option value="">Select vendor or leave blank</option>
                        {vendors.map((v) => (<option key={v.id} value={v.name}>{v.name}</option>))}
                      </select>
                    </div>
                  </>
                )}

                {/* Marketplace Fields — Cart Builder */}
                {type === "marketplace" && (
                  <>
                    <div>
                      <label className="block text-sm font-medium text-slate-700 mb-1.5">Item Description</label>
                      <input type="text" value={items} onChange={(e) => setItems(e.target.value)}
                        placeholder="e.g. Shop supplies for assembly line B"
                        className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                    </div>
                    <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/50">
                      <div className="flex items-center justify-between mb-3">
                        <h4 className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                          <svg className="w-4 h-4 text-purple-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 100 4 2 2 0 000-4z" />
                          </svg>
                          Cart Builder
                        </h4>
                        {cartItems.length > 0 && (
                          <span className="text-xs text-slate-500">{cartItems.length} items · ${cartTotal.toFixed(2)}</span>
                        )}
                      </div>
                      <div className="space-y-2 mb-3">
                        <div className="flex gap-2">
                          <select value={cartMarketplace} onChange={(e) => setCartMarketplace(e.target.value as CartItem["marketplace"])}
                            className="px-2 py-1.5 border border-slate-200 rounded-lg text-sm bg-white w-32">
                            <option value="amazon">Amazon</option>
                            <option value="mcmaster">McMaster</option>
                            <option value="ebay">eBay</option>
                            <option value="other">Other</option>
                          </select>
                          <input type="text" value={cartUrl} onChange={(e) => setCartUrl(e.target.value)}
                            placeholder="Paste product URL..."
                            className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                        </div>
                        <div className="flex gap-2">
                          <input type="text" value={cartTitle} onChange={(e) => setCartTitle(e.target.value)}
                            placeholder="Item name" className="flex-1 px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                          <input type="text" value={cartQty} onChange={(e) => setCartQty(e.target.value)}
                            placeholder="Qty" className="w-16 px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-center focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                          <input type="text" value={cartPrice} onChange={(e) => setCartPrice(e.target.value)}
                            placeholder="Price" className="w-24 px-3 py-1.5 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20" />
                          <button onClick={addCartItem} disabled={!cartTitle || !cartPrice}
                            className="bg-purple-500 hover:bg-purple-600 text-white px-3 py-1.5 rounded-lg text-sm font-medium transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                            Add
                          </button>
                        </div>
                      </div>
                      {cartItems.length > 0 && (
                        <div className="space-y-1.5">
                          {cartItems.map((item) => (
                            <div key={item.id} className="flex items-center gap-3 bg-white rounded-lg border border-slate-200 p-2">
                              <div className="text-xs text-slate-400 w-16">
                                {item.marketplace === "amazon" ? "🅰 AMZ" : item.marketplace === "mcmaster" ? "🔧 MCM" : item.marketplace === "ebay" ? "📦 eBay" : "📦 Other"}
                              </div>
                              <div className="flex-1 min-w-0">
                                <p className="text-sm text-slate-700 truncate">{item.title}</p>
                              </div>
                              <span className="text-xs text-slate-400">×{item.quantity}</span>
                              <span className="text-sm font-medium text-slate-700">${item.totalPrice.toFixed(2)}</span>
                              <button onClick={() => removeCartItem(item.id)} className="text-slate-400 hover:text-red-500 transition-colors">
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                </svg>
                              </button>
                            </div>
                          ))}
                          <div className="flex justify-between text-sm pt-2 border-t border-slate-200">
                            <span className="text-slate-500">Cart Total</span>
                            <span className="font-semibold text-slate-800">${cartTotal.toFixed(2)}</span>
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Quantity (if not using cart)</label>
                        <input type="text" value={quantity} onChange={(e) => setQuantity(e.target.value)}
                          placeholder="e.g. 3 items"
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-slate-700 mb-1.5">Estimated Budget</label>
                        <input type="text" value={budget} onChange={(e) => setBudget(e.target.value)}
                          placeholder={cartTotal > 0 ? `$${cartTotal.toFixed(2)} from cart` : "e.g. $350"}
                          className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                      </div>
                    </div>
                  </>
                )}

                {/* Shared Fields */}
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Needed By</label>
                  <input type="date" value={neededBy} onChange={(e) => setNeededBy(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Project</label>
                  <select value={project} onChange={(e) => setProject(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 bg-white">
                    {projects.map((p) => (<option key={p} value={p}>{p}</option>))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1.5">Additional Notes</label>
                  <textarea value={notes} onChange={(e) => setNotes(e.target.value)} rows={3}
                    placeholder="Any specifications, links, or context..."
                    className="w-full px-3 py-2 border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 resize-none" />
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-lg p-3 flex items-start gap-2">
                  <svg className="w-4 h-4 text-blue-900 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <p className="text-xs text-blue-900">
                    {type === "vendor"
                      ? "AI will auto-route this to the right supply chain coordinator, suggest vendors based on past orders, and generate an RFQ email."
                      : "AI will auto-create a cart, compare prices across marketplaces, and route for approval."}
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-100 rounded-lg p-3 flex items-center gap-2">
                  <div className="w-6 h-6 rounded-full bg-blue-800 flex items-center justify-center text-white text-xs font-medium">{user.initials}</div>
                  <p className="text-xs text-slate-500">Submitting as <span className="font-medium text-slate-700">{user.name}</span> ({user.role})</p>
                </div>

                <div className="flex items-center gap-3 pt-2">
                  <button onClick={handleSubmit} disabled={type === "vendor" ? filledLines.length === 0 && !items : !items && cartItems.length === 0}
                    className="bg-blue-800 hover:bg-blue-900 text-white px-6 py-2.5 rounded-lg text-sm font-medium transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed">
                    Submit Request
                  </button>
                  <button onClick={() => router.push("/")} className="text-sm text-slate-500 hover:text-slate-700 transition-colors">Cancel</button>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN — Order Line Items (vendor only) */}
          {type === "vendor" && (
            <div>
              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold text-slate-900">Order Line Items</h3>
                  <span className="text-xs text-slate-400">
                    {filledLines.length} {filledLines.length === 1 ? "item" : "items"}
                  </span>
                </div>

                {/* Table */}
                <div className="border border-slate-200 rounded-lg overflow-hidden">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="bg-slate-50/80 border-b border-slate-200">
                        <th className="text-left px-3 py-2.5 font-medium text-slate-500 w-[100px]">SKU</th>
                        <th className="text-left px-3 py-2.5 font-medium text-slate-500">Name</th>
                        <th className="text-left px-3 py-2.5 font-medium text-slate-500">Description</th>
                        <th className="text-left px-3 py-2.5 font-medium text-slate-500 w-[70px]">Qty</th>
                        <th className="text-left px-3 py-2.5 font-medium text-slate-500 w-[100px]">UOM</th>
                        <th className="w-[40px]"></th>
                      </tr>
                    </thead>
                    <tbody>
                      {lineItems.map((li, idx) => (
                        <tr key={li.id} className={`border-b border-slate-100 ${idx % 2 === 1 ? "bg-slate-50/30" : ""}`}>
                          <td className="px-1.5 py-1.5">
                            <input
                              type="text"
                              value={li.sku}
                              onChange={(e) => updateLineItem(li.id, "sku", e.target.value)}
                              placeholder="—"
                              className="w-full px-2 py-1.5 border border-transparent rounded text-sm text-slate-900 hover:border-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors bg-transparent"
                            />
                          </td>
                          <td className="px-1.5 py-1.5">
                            <input
                              type="text"
                              value={li.name}
                              onChange={(e) => updateLineItem(li.id, "name", e.target.value)}
                              placeholder="Item name"
                              className="w-full px-2 py-1.5 border border-transparent rounded text-sm text-slate-900 hover:border-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors bg-transparent"
                            />
                          </td>
                          <td className="px-1.5 py-1.5">
                            <input
                              type="text"
                              value={li.description}
                              onChange={(e) => updateLineItem(li.id, "description", e.target.value)}
                              placeholder="Description"
                              className="w-full px-2 py-1.5 border border-transparent rounded text-sm text-slate-900 hover:border-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors bg-transparent"
                            />
                          </td>
                          <td className="px-1.5 py-1.5">
                            <input
                              type="text"
                              value={li.qty}
                              onChange={(e) => updateLineItem(li.id, "qty", e.target.value)}
                              placeholder="0"
                              className="w-full px-2 py-1.5 border border-transparent rounded text-sm text-slate-900 text-center hover:border-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors bg-transparent"
                            />
                          </td>
                          <td className="px-1.5 py-1.5">
                            <select
                              value={li.uom}
                              onChange={(e) => updateLineItem(li.id, "uom", e.target.value)}
                              className="w-full px-2 py-1.5 border border-transparent rounded text-sm text-slate-900 hover:border-slate-200 focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20 transition-colors bg-transparent cursor-pointer"
                            >
                              <option value="pcs">pcs</option>
                              <option value="kg">kg</option>
                              <option value="lbs">lbs</option>
                              <option value="m">m</option>
                              <option value="ft">ft</option>
                              <option value="box">box</option>
                              <option value="pack">pack</option>
                              <option value="set">set</option>
                              <option value="roll">roll</option>
                              <option value="ea">ea</option>
                            </select>
                          </td>
                          <td className="px-1.5 py-1.5 text-center">
                            <button
                              onClick={() => removeLineItem(li.id)}
                              disabled={lineItems.length <= 1}
                              className="text-slate-300 hover:text-red-500 disabled:opacity-30 disabled:cursor-not-allowed transition-colors p-0.5"
                              title="Remove line"
                            >
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                              </svg>
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                {/* Add row button */}
                <button
                  onClick={addLineItem}
                  className="mt-3 flex items-center gap-1.5 text-sm text-blue-900 hover:text-blue-900 font-medium transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Line Item
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
