import { jsPDF } from "jspdf";
import type { Order } from "./types";

interface DocumentData {
  name: string;
  type: string;
  date: string;
  color: string;
}

// ── Colors ──────────────────────────────────────────────────────────────────
const SLATE_900 = [30, 41, 59];
const SLATE_600 = [71, 85, 105];
const SLATE_400 = [148, 163, 184];
const EMERALD = [16, 185, 129];
const PURPLE = [147, 51, 234];
const AMBER = [245, 158, 11];
const INDIGO = [99, 102, 241];
const WHITE = [255, 255, 255];

function setColor(pdf: jsPDF, rgb: number[]) {
  pdf.setTextColor(rgb[0], rgb[1], rgb[2]);
}

function setDrawColor(pdf: jsPDF, rgb: number[]) {
  pdf.setDrawColor(rgb[0], rgb[1], rgb[2]);
}

function setFillColor(pdf: jsPDF, rgb: number[]) {
  pdf.setFillColor(rgb[0], rgb[1], rgb[2]);
}

// ── Shared Helpers ──────────────────────────────────────────────────────────

function drawHeader(pdf: jsPDF, docType: string, accentColor: number[], docRef: string, date: string) {
  // Company name
  setColor(pdf, SLATE_900);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.text("APEX MANUFACTURING", 20, 25);

  setColor(pdf, SLATE_400);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.text("4500 Industrial Blvd, Columbus OH 43228", 20, 32);
  pdf.text("procurement@apexmfg.com | (614) 555-0100", 20, 37);

  // Document type badge
  setColor(pdf, accentColor);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(22);
  pdf.text(docType, 190, 25, { align: "right" });

  // Reference + date
  setColor(pdf, SLATE_600);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.text(docRef, 190, 33, { align: "right" });
  pdf.text(`Date: ${date}`, 190, 39, { align: "right" });

  // Divider
  setDrawColor(pdf, SLATE_400);
  pdf.setLineWidth(0.5);
  pdf.line(20, 44, 190, 44);

  return 52; // next Y position
}

function drawInfoBlock(pdf: jsPDF, label: string, lines: string[], x: number, y: number): number {
  setColor(pdf, SLATE_400);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.text(label.toUpperCase(), x, y);

  setColor(pdf, SLATE_900);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  lines.forEach((line, i) => {
    pdf.text(line, x, y + 6 + i * 5);
  });

  return y + 6 + lines.length * 5 + 4;
}

function drawTable(
  pdf: jsPDF,
  startY: number,
  headers: string[],
  rows: string[][],
  colWidths: number[],
  alignRight: number[] = []
): number {
  const startX = 20;
  let y = startY;

  // Header row background
  setFillColor(pdf, [241, 245, 249]); // slate-100
  pdf.rect(startX, y - 4, 170, 8, "F");

  // Header text
  setColor(pdf, SLATE_600);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  let x = startX + 2;
  headers.forEach((h, i) => {
    if (alignRight.includes(i)) {
      pdf.text(h, x + colWidths[i] - 4, y, { align: "right" });
    } else {
      pdf.text(h, x, y);
    }
    x += colWidths[i];
  });

  y += 8;

  // Data rows
  setColor(pdf, SLATE_900);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  rows.forEach((row) => {
    x = startX + 2;
    row.forEach((cell, i) => {
      if (alignRight.includes(i)) {
        pdf.text(cell, x + colWidths[i] - 4, y, { align: "right" });
      } else {
        // Truncate long text to fit column
        const maxWidth = colWidths[i] - 6;
        let text = cell;
        while (pdf.getTextWidth(text) > maxWidth && text.length > 3) {
          text = text.slice(0, -4) + "...";
        }
        pdf.text(text, x, y);
      }
      x += colWidths[i];
    });
    y += 7;
  });

  // Bottom line
  setDrawColor(pdf, SLATE_400);
  pdf.setLineWidth(0.3);
  pdf.line(startX, y, 190, y);

  return y + 4;
}

function drawTotalBlock(pdf: jsPDF, y: number, items: { label: string; value: string; bold?: boolean }[]): number {
  items.forEach((item) => {
    setColor(pdf, item.bold ? SLATE_900 : SLATE_600);
    pdf.setFont("helvetica", item.bold ? "bold" : "normal");
    pdf.setFontSize(item.bold ? 12 : 10);
    pdf.text(item.label, 140, y, { align: "right" });
    pdf.text(item.value, 188, y, { align: "right" });
    y += 7;
  });
  return y + 2;
}

// ── Document Generators ─────────────────────────────────────────────────────

function generateQuotePDF(pdf: jsPDF, doc: DocumentData, order: Order) {
  let y = drawHeader(pdf, "QUOTATION", AMBER, `Ref: ${order.id}`, doc.date);

  // From (Vendor)
  y = drawInfoBlock(pdf, "From", [
    order.vendor,
    order.vendorContact || "",
    order.vendorEmail || "",
  ].filter(Boolean), 20, y);

  // To (Apex)
  drawInfoBlock(pdf, "To", [
    "Apex Manufacturing",
    "Dana Rivera, Supply Chain",
    "4500 Industrial Blvd, Columbus OH 43228",
  ], 110, y - (order.vendorEmail ? 19 : 14));

  y += 8;

  // Items table
  y = drawTable(
    pdf,
    y,
    ["Description", "Specifications", "Qty", "Amount"],
    [[order.items, order.specs || "-", order.quantity, order.amount]],
    [55, 60, 25, 30],
    [3]
  );

  y += 4;

  // Total
  y = drawTotalBlock(pdf, y, [
    { label: "Subtotal:", value: order.amount },
    { label: "Tax:", value: "$0.00" },
    { label: "Total:", value: order.amount, bold: true },
  ]);

  y += 6;

  // Terms
  setColor(pdf, SLATE_400);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.text("TERMS & CONDITIONS", 20, y);
  y += 6;
  setColor(pdf, SLATE_600);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.text("Payment Terms: Net 30", 20, y);
  y += 5;
  pdf.text(`Delivery: ${order.neededBy ? "Requested by " + order.neededBy : "TBD"}`, 20, y);
  y += 5;
  pdf.text("This quotation is valid for 30 days from the date above.", 20, y);

  // Footer
  setColor(pdf, SLATE_400);
  pdf.setFontSize(8);
  pdf.text(`Generated for demo purposes - ${order.vendor}`, 105, 285, { align: "center" });
}

function generatePurchaseOrderPDF(pdf: jsPDF, doc: DocumentData, order: Order) {
  let y = drawHeader(pdf, "PURCHASE ORDER", PURPLE, order.id, doc.date);

  // Vendor info
  y = drawInfoBlock(pdf, "Vendor", [
    order.vendor,
    order.vendorContact || "",
    order.vendorEmail || "",
  ].filter(Boolean), 20, y);

  // Ship to
  drawInfoBlock(pdf, "Ship To", [
    "Apex Manufacturing",
    "Attn: Receiving Dept.",
    "4500 Industrial Blvd",
    "Columbus, OH 43228",
  ], 110, y - (order.vendorEmail ? 19 : 14));

  y += 12;

  // Items table
  const unitPrice = order.amountNum > 0 && order.quantity
    ? `$${(order.amountNum / (parseInt(order.quantity) || 1)).toFixed(2)}`
    : order.amount;

  y = drawTable(
    pdf,
    y,
    ["Item", "Specifications", "Qty", "Unit Price", "Total"],
    [[order.items, order.specs || "-", order.quantity, unitPrice, order.amount]],
    [45, 45, 20, 30, 30],
    [3, 4]
  );

  y += 4;

  // Total
  y = drawTotalBlock(pdf, y, [
    { label: "Subtotal:", value: order.amount },
    { label: "Shipping:", value: "TBD" },
    { label: "Tax:", value: "$0.00" },
    { label: "Total:", value: order.amount, bold: true },
  ]);

  y += 6;

  // Terms
  setColor(pdf, SLATE_400);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.text("TERMS", 20, y);
  y += 6;
  setColor(pdf, SLATE_600);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.text("Payment Terms: Net 30", 20, y);
  y += 5;
  pdf.text(`Required By: ${order.neededBy || "TBD"}`, 20, y);
  y += 5;
  pdf.text("Please confirm receipt of this PO and provide expected ship date.", 20, y);

  y += 16;

  // Signature
  setDrawColor(pdf, SLATE_400);
  pdf.line(20, y, 80, y);
  y += 5;
  setColor(pdf, SLATE_600);
  pdf.setFontSize(9);
  pdf.text("Authorized by: Dana Rivera", 20, y);
  y += 4;
  pdf.text("Supply Chain, Apex Manufacturing", 20, y);

  // Footer
  setColor(pdf, SLATE_400);
  pdf.setFontSize(8);
  pdf.text(`${order.id} - Apex Manufacturing`, 105, 285, { align: "center" });
}

function generateInvoicePDF(pdf: jsPDF, doc: DocumentData, order: Order) {
  // Extract invoice number from filename (e.g., "INV-90201.pdf" -> "INV-90201")
  const invoiceNum = doc.name.replace(".pdf", "");

  let y = drawHeader(pdf, "INVOICE", INDIGO, invoiceNum, doc.date);

  // From (Vendor)
  y = drawInfoBlock(pdf, "From", [
    order.vendor,
    order.vendorContact || "",
    order.vendorEmail || "",
  ].filter(Boolean), 20, y);

  // Bill to
  drawInfoBlock(pdf, "Bill To", [
    "Apex Manufacturing",
    "Accounts Payable",
    "4500 Industrial Blvd, Columbus OH 43228",
  ], 110, y - (order.vendorEmail ? 19 : 14));

  y += 8;

  // PO Reference
  setColor(pdf, SLATE_600);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(10);
  pdf.text(`PO Reference: ${order.id}`, 20, y);
  y += 10;

  // Items table
  y = drawTable(
    pdf,
    y,
    ["Description", "Qty", "Unit Price", "Amount"],
    [[
      order.items,
      order.quantity,
      order.amountNum > 0 ? `$${(order.amountNum / (parseInt(order.quantity) || 1)).toFixed(2)}` : order.amount,
      order.amount,
    ]],
    [70, 25, 35, 40],
    [2, 3]
  );

  y += 4;

  // Total
  y = drawTotalBlock(pdf, y, [
    { label: "Subtotal:", value: order.amount },
    { label: "Tax:", value: "$0.00" },
    { label: "Amount Due:", value: order.amount, bold: true },
  ]);

  y += 6;

  // Payment info
  setColor(pdf, SLATE_400);
  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(8);
  pdf.text("PAYMENT INFORMATION", 20, y);
  y += 6;
  setColor(pdf, SLATE_600);
  pdf.setFont("helvetica", "normal");
  pdf.setFontSize(9);
  pdf.text("Payment Terms: Net 30", 20, y);
  y += 5;
  pdf.text("Please reference invoice number on payment.", 20, y);
  y += 10;
  pdf.text("Thank you for your business.", 20, y);

  // Footer
  setColor(pdf, SLATE_400);
  pdf.setFontSize(8);
  pdf.text(`${invoiceNum} - ${order.vendor}`, 105, 285, { align: "center" });
}

function generateGenericPDF(pdf: jsPDF, doc: DocumentData, order: Order) {
  let y = drawHeader(pdf, "DOCUMENT", SLATE_600, doc.name.replace(".pdf", ""), doc.date);

  y = drawInfoBlock(pdf, "Related Order", [
    `Order: ${order.id}`,
    `Vendor: ${order.vendor}`,
    `Items: ${order.items}`,
    `Amount: ${order.amount}`,
  ], 20, y);

  setColor(pdf, SLATE_400);
  pdf.setFontSize(8);
  pdf.text("Generated for demo purposes", 105, 285, { align: "center" });
}

// ── Public API ──────────────────────────────────────────────────────────────

export function generateAndDownloadPDF(doc: DocumentData, order: Order): void {
  const pdf = new jsPDF({ unit: "mm", format: "a4" });

  switch (doc.type) {
    case "Quote":
      generateQuotePDF(pdf, doc, order);
      break;
    case "Purchase Order":
      generatePurchaseOrderPDF(pdf, doc, order);
      break;
    case "Invoice":
      generateInvoicePDF(pdf, doc, order);
      break;
    default:
      generateGenericPDF(pdf, doc, order);
  }

  pdf.save(doc.name);
}
