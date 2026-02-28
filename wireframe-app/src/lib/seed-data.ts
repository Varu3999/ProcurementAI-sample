import type {
  Order, Task, Notification, Vendor, EmailTemplate, EmailMessage,
  TrackingEvent, StageHistoryEntry, CartItem,
} from "./types";

// ── Helpers ─────────────────────────────────────────────────────────────────

let emailIdCounter = 100;
const eid = () => `email-${emailIdCounter++}`;

// ── Vendor Seed Data ────────────────────────────────────────────────────────

export const seedVendors: Vendor[] = [
  { id: "v1", name: "Targray Technology", contact: "David Wong", email: "d.wong@targray.com", phone: "+1-514-695-8095", category: "Battery Materials", orders: 14, spent: "$128,400", spentNum: 128400, status: "active", avgLeadTime: "3 weeks", rating: 5 },
  { id: "v2", name: "Celgard LLC", contact: "Mike Johnson", email: "m.johnson@celgard.com", phone: "+1-704-587-8888", category: "Separators", orders: 8, spent: "$94,200", spentNum: 94200, status: "active", avgLeadTime: "4 weeks", rating: 4 },
  { id: "v3", name: "MTI Corporation", contact: "Li Wei", email: "l.wei@mtixtl.com", phone: "+1-510-525-3070", category: "Lab Equipment", orders: 6, spent: "$45,600", spentNum: 45600, status: "active", avgLeadTime: "2 weeks", rating: 4 },
  { id: "v4", name: "Sigma-Aldrich", contact: "Tom Zhang", email: "t.zhang@sigmaaldrich.com", phone: "+1-800-325-3010", category: "Chemicals", orders: 22, spent: "$67,800", spentNum: 67800, status: "active", avgLeadTime: "1 week", rating: 5 },
  { id: "v5", name: "Precision Parts Ltd", contact: "Sarah Miller", email: "s.miller@precisionparts.com", phone: "+1-408-555-0192", category: "Custom Machining", orders: 5, spent: "$32,100", spentNum: 32100, status: "active", avgLeadTime: "3 weeks", rating: 3 },
  { id: "v6", name: "Umicore", contact: "Hans Mueller", email: "h.mueller@umicore.com", phone: "+32-2-227-7111", category: "Cathode Materials", orders: 3, spent: "$210,500", spentNum: 210500, status: "active", avgLeadTime: "6 weeks", rating: 5 },
];

// ── Email Threads per Order ─────────────────────────────────────────────────

function targrayEmails(): EmailMessage[] {
  return [
    {
      id: eid(), orderId: "PO-2024-1847", from: "James Chen", fromRole: "engineer", fromInitials: "JC", fromColor: "bg-blue-100 text-blue-700",
      to: "Prisha Patel", subject: "Need NMP solvent for electrode coating",
      body: "Hi Prisha,\n\nWe need 200L of NMP (N-Methyl-2-pyrrolidone) for the electrode coating line. We've been using Targray's supply — same grade as last time (battery grade, ≥99.9% purity).\n\nNeeded by March 10 for the next production run.\n\nThanks,\nJames",
      timestamp: "Jan 20, 2:00 PM", timestampMs: 1705776000000, classification: "general",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Prisha Patel (You)", fromRole: "sc", fromInitials: "PP", fromColor: "bg-emerald-100 text-emerald-700",
      to: "David Wong (Targray)", subject: "RFQ — NMP Solvent 200L (Battery Grade)",
      body: "Hi David,\n\nHope you're doing well. We'd like to get a quote for the following:\n\n• Product: NMP (N-Methyl-2-pyrrolidone), Battery Grade ≥99.9%\n• Quantity: 200 liters\n• Delivery: Need by March 10, 2026\n• Ship to: Coreshell Technologies, 2000 Allston Way, Berkeley CA 94704\n\nCould you send over pricing and lead time?\n\nBest,\nPrisha Patel\nSupply Chain, Coreshell Technologies",
      timestamp: "Jan 21, 9:15 AM", timestampMs: 1705845300000, classification: "rfq",
      aiNote: "AI auto-generated RFQ from request + Targray template",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Targray Technology", fromRole: "vendor", fromInitials: "TG", fromColor: "bg-amber-100 text-amber-700",
      to: "Prisha Patel", subject: "RE: RFQ — NMP Solvent 200L",
      body: "Hi Prisha,\n\nThanks for reaching out. Here's our quote:\n\n• NMP Battery Grade (≥99.9%) — 200L drums\n• Unit price: $62.50/L\n• Total: $12,500\n• Lead time: 2 weeks from PO\n• Payment terms: Net 30\n• Shipping: Included (FedEx Freight)\n\nLet me know if you'd like to proceed.\n\nBest regards,\nDavid Wong\nTargray Technology International",
      timestamp: "Jan 23, 3:45 PM", timestampMs: 1706046300000, classification: "quote",
      isQuote: true, quoteData: { price: "$12,500", leadTime: "2 weeks", terms: "Net 30" },
      aiNote: "AI parsed: Price $12,500, Lead time 2 weeks, Terms Net 30",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Prisha Patel (You)", fromRole: "sc", fromInitials: "PP", fromColor: "bg-emerald-100 text-emerald-700",
      to: "David Wong (Targray)", subject: "PO-2024-1847 — NMP Solvent 200L",
      body: "Hi David,\n\nQuote approved. Please find the attached purchase order PO-2024-1847.\n\nPlease confirm receipt and expected ship date.\n\nThank you,\nPrisha",
      timestamp: "Jan 25, 10:30 AM", timestampMs: 1706202600000, classification: "po",
      isDocument: true, documentName: "PO-2024-1847.pdf", documentDetail: "200L NMP Solvent · $12,500 · Net 30",
      aiNote: "PO auto-generated from quote + synced to QuickBooks",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Targray Technology", fromRole: "vendor", fromInitials: "TG", fromColor: "bg-amber-100 text-amber-700",
      to: "Prisha Patel", subject: "RE: PO-2024-1847 — Confirmed",
      body: "Hi Prisha,\n\nPO received and confirmed. We'll ship by Feb 5.\n\nBest,\nDavid",
      timestamp: "Jan 25, 4:20 PM", timestampMs: 1706223600000, classification: "acknowledgment",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Targray Technology", fromRole: "vendor", fromInitials: "TG", fromColor: "bg-amber-100 text-amber-700",
      to: "Prisha Patel", subject: "Invoice INV-90201 for PO-2024-1847",
      body: "Hi Prisha,\n\nPlease find attached invoice INV-90201 for your order PO-2024-1847.\n\nAmount: $12,500.00\nPayment terms: Net 30\nDue date: Feb 24, 2026\n\nPlease let us know if you have any questions.\n\nBest,\nDavid Wong",
      timestamp: "Feb 3, 11:00 AM", timestampMs: 1706979600000, classification: "invoice",
      isDocument: true, documentName: "INV-90201.pdf", documentDetail: "$12,500 · Net 30 · Due Feb 24",
      aiNote: "AI parsed: Invoice $12,500 — matched to PO-2024-1847 ✓",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "System", fromRole: "system", fromInitials: "SY", fromColor: "bg-purple-100 text-purple-700",
      to: "Finance", subject: "Payment processed for INV-90201",
      body: "Payment of $12,500.00 processed for invoice INV-90201 (PO-2024-1847, Targray Technology). Recorded in QuickBooks.",
      timestamp: "Feb 10, 3:00 PM", timestampMs: 1707588000000, classification: "payment_confirmation",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Targray Technology", fromRole: "vendor", fromInitials: "TG", fromColor: "bg-amber-100 text-amber-700",
      to: "Prisha Patel", subject: "Shipment Notification — PO-2024-1847",
      body: "Hi Prisha,\n\nYour order PO-2024-1847 has been shipped.\n\nCarrier: FedEx Freight\nTracking Number: 794644790138\nEstimated Delivery: February 22, 2026\n\nPlease note this shipment is classified as hazardous material (NMP). Your receiving team should be prepared for HAZMAT handling.\n\nBest,\nDavid Wong",
      timestamp: "Feb 12, 2:15 PM", timestampMs: 1707760500000, classification: "shipping",
      aiNote: "AI extracted: Carrier = FedEx Freight, Tracking # = 794644790138, ETA = Feb 22. ⚠ HAZMAT flagged.",
    },
  ];
}

function celgardEmails(): EmailMessage[] {
  return [
    {
      id: eid(), orderId: "PO-2024-1852", from: "Maria Lopez", fromRole: "engineer", fromInitials: "ML", fromColor: "bg-pink-100 text-pink-700",
      to: "Prisha Patel", subject: "Need separator film for cell assembly",
      body: "Hi Prisha,\n\nWe need Celgard 2500 separator membranes for the next cell assembly batch. 2000 meters, standard width (60mm).\n\nNeed by March 15.\n\nThanks,\nMaria",
      timestamp: "Feb 1, 10:00 AM", timestampMs: 1706810400000, classification: "general",
    },
    {
      id: eid(), orderId: "PO-2024-1852", from: "Prisha Patel (You)", fromRole: "sc", fromInitials: "PP", fromColor: "bg-emerald-100 text-emerald-700",
      to: "Mike Johnson (Celgard)", subject: "RFQ — Celgard 2500 Separator 2000m",
      body: "Hi Mike,\n\nWe'd like a quote for:\n\n• Celgard 2500 microporous membrane\n• Width: 60mm\n• Length: 2000 meters\n• Delivery needed by March 15, 2026\n\nThanks,\nPrisha Patel\nCoreshell Technologies",
      timestamp: "Feb 1, 2:30 PM", timestampMs: 1706826600000, classification: "rfq",
    },
    {
      id: eid(), orderId: "PO-2024-1852", from: "Celgard LLC", fromRole: "vendor", fromInitials: "CG", fromColor: "bg-teal-100 text-teal-700",
      to: "Prisha Patel", subject: "RE: RFQ — Celgard 2500",
      body: "Hi Prisha,\n\nHere's our pricing:\n\n• Celgard 2500, 60mm × 2000m\n• Price: $7.90/m → Total: $15,800\n• Lead time: 3 weeks\n• Terms: Net 30\n\nNote: We have limited stock on 60mm width. If you can confirm by end of week, we can guarantee the March 15 delivery.\n\nBest,\nMike Johnson\nCelgard LLC",
      timestamp: "Feb 3, 9:00 AM", timestampMs: 1706972400000, classification: "quote",
      isQuote: true, quoteData: { price: "$15,800", leadTime: "3 weeks", terms: "Net 30" },
      aiNote: "AI parsed: $15,800, 3 weeks lead, ⚠ Stock limited — confirm soon",
    },
    {
      id: eid(), orderId: "PO-2024-1852", from: "Prisha Patel (You)", fromRole: "sc", fromInitials: "PP", fromColor: "bg-emerald-100 text-emerald-700",
      to: "Mike Johnson (Celgard)", subject: "PO-2024-1852 — Celgard 2500",
      body: "Hi Mike,\n\nApproved. PO attached. Please confirm and hold the stock.\n\nThank you,\nPrisha",
      timestamp: "Feb 4, 11:00 AM", timestampMs: 1707066000000, classification: "po",
      isDocument: true, documentName: "PO-2024-1852.pdf", documentDetail: "2000m Celgard 2500 · $15,800 · Net 30",
    },
    {
      id: eid(), orderId: "PO-2024-1852", from: "Celgard LLC", fromRole: "vendor", fromInitials: "CG", fromColor: "bg-teal-100 text-teal-700",
      to: "Prisha Patel", subject: "RE: PO-2024-1852 — Question about specs",
      body: "Hi Prisha,\n\nPO received, thank you. Quick question — do you need the standard porosity (55%) or the high-porosity variant (64%) for the 2500 series? Your last order was the standard, but I wanted to double-check since some teams have been switching.\n\nBest,\nMike",
      timestamp: "Feb 5, 10:15 AM", timestampMs: 1707149700000, classification: "question_technical",
      aiNote: "AI detected: Technical question — routing to Maria Lopez (Engineer)",
    },
  ];
}

function mtiEmails(): EmailMessage[] {
  return [
    {
      id: eid(), orderId: "PO-2024-1861", from: "James Chen", fromRole: "engineer", fromInitials: "JC", fromColor: "bg-blue-100 text-blue-700",
      to: "Prisha Patel", subject: "Electrode coating machine parts needed",
      body: "Prisha,\n\nThe coating head on our electrode coater is worn. Need replacement parts from MTI:\n- Slot die coating head (200mm width)\n- Doctor blade assembly\n\nThis is getting urgent — the coating quality is degrading. Need by Feb 28 if possible.\n\nJames",
      timestamp: "Feb 5, 8:00 AM", timestampMs: 1707141600000, classification: "general",
    },
    {
      id: eid(), orderId: "PO-2024-1861", from: "Prisha Patel (You)", fromRole: "sc", fromInitials: "PP", fromColor: "bg-emerald-100 text-emerald-700",
      to: "Li Wei (MTI)", subject: "RFQ — Slot Die Coating Head + Doctor Blade",
      body: "Hi Li,\n\nWe need quotes on the following replacement parts for our MTI electrode coater:\n\n1. Slot die coating head, 200mm width\n2. Doctor blade assembly (compatible with MSK-AFA-III)\n\nThis is somewhat urgent — needed by Feb 28. Can you confirm availability?\n\nThanks,\nPrisha Patel\nCoreshell Technologies",
      timestamp: "Feb 5, 10:00 AM", timestampMs: 1707148800000, classification: "rfq",
    },
    {
      id: eid(), orderId: "PO-2024-1861", from: "MTI Corporation", fromRole: "vendor", fromInitials: "MT", fromColor: "bg-orange-100 text-orange-700",
      to: "Prisha Patel", subject: "RE: RFQ — Coating Head Parts",
      body: "Hi Prisha,\n\nThanks for reaching out. Quote below:\n\n1. Slot die coating head (200mm) — $2,400\n2. Doctor blade assembly — $800\n\nTotal: $3,200\nLead time: The coating head is a custom item. Standard lead time is 4 weeks, but I might be able to expedite to 3 weeks for a $200 rush fee.\n\nLet me know how you'd like to proceed.\n\nBest,\nLi Wei\nMTI Corporation",
      timestamp: "Feb 7, 11:30 AM", timestampMs: 1707327000000, classification: "quote",
      isQuote: true, quoteData: { price: "$3,200", leadTime: "4 weeks (3 w/ rush)", terms: "Net 30" },
      aiNote: "AI parsed: $3,200, 4 wk lead. ⚠ At risk — 4 weeks from today = Mar 7, needed Feb 28",
    },
  ];
}

// ── Seed Orders ─────────────────────────────────────────────────────────────

export const seedOrders: Order[] = [
  // ── Vendor Order 1: Targray NMP Solvent (Shipped) ──
  {
    id: "PO-2024-1847", type: "vendor", vendor: "Targray Technology", vendorContact: "David Wong", vendorEmail: "d.wong@targray.com",
    items: "NMP Solvent (Battery Grade)", specs: "N-Methyl-2-pyrrolidone, ≥99.9% purity, 200L drums",
    quantity: "200 liters", amount: "$12,500", amountNum: 12500,
    stage: "shipped", assignedTo: "System", assignedRole: "system", timeInStage: "4d",
    overdue: false, neededBy: "Mar 10", neededByMs: 1710057600000, eta: "Feb 22", atRisk: false,
    requestedBy: "James Chen", requestedByRole: "engineer", project: "Electrode coating line",
    tracking: {
      carrier: "FedEx Freight", trackingNumber: "794644790138",
      status: "In transit", eta: "Feb 22", lastUpdated: "2 min ago",
      health: "good", progress: 75, trackingUrl: "https://www.fedex.com/fedextrack/?trknbr=794644790138",
      events: [
        { status: "In transit — Memphis, TN", location: "Memphis, TN", timestamp: "Feb 20, 2:30 PM", timestampMs: 1708454200000, active: true },
        { status: "Departed facility", location: "Nashville, TN", timestamp: "Feb 19, 8:15 AM", timestampMs: 1708345500000 },
        { status: "Arrived at facility", location: "Nashville, TN", timestamp: "Feb 18, 11:00 PM", timestampMs: 1708312800000 },
        { status: "Picked up", location: "Montreal, QC", timestamp: "Feb 12, 4:00 PM", timestampMs: 1707768000000 },
        { status: "Label created", location: "Montreal, QC", timestamp: "Feb 12, 11:00 AM", timestampMs: 1707750000000 },
      ],
    },
    emails: targrayEmails(),
    stageHistory: [
      { stage: "request", enteredAt: "Jan 20", enteredAtMs: 1705776000000, exitedAt: "Jan 21", exitedAtMs: 1705845300000, duration: "1 day", assignedTo: "Prisha" },
      { stage: "quoting", enteredAt: "Jan 21", enteredAtMs: 1705845300000, exitedAt: "Jan 25", exitedAtMs: 1706202600000, duration: "4 days", assignedTo: "Targray" },
      { stage: "po_created", enteredAt: "Jan 25", enteredAtMs: 1706202600000, exitedAt: "Jan 25", exitedAtMs: 1706223600000, duration: "same day", assignedTo: "Prisha" },
      { stage: "invoicing", enteredAt: "Feb 3", enteredAtMs: 1706979600000, exitedAt: "Feb 10", exitedAtMs: 1707588000000, duration: "7 days", assignedTo: "Finance" },
      { stage: "payment", enteredAt: "Feb 10", enteredAtMs: 1707588000000, exitedAt: "Feb 12", exitedAtMs: 1707760500000, duration: "2 days", assignedTo: "Finance" },
      { stage: "shipped", enteredAt: "Feb 12", enteredAtMs: 1707760500000, assignedTo: "System" },
    ],
    documents: [
      { name: "Quote_Targray_Jan23.pdf", type: "Quote", date: "Jan 23", color: "text-amber-500" },
      { name: "PO-2024-1847.pdf", type: "Purchase Order", date: "Jan 25", color: "text-purple-500" },
      { name: "INV-90201.pdf", type: "Invoice", date: "Feb 3", color: "text-indigo-500" },
      { name: "SDS_NMP_BatteryGrade.pdf", type: "Safety Data Sheet", date: "Jan 25", color: "text-red-500" },
    ],
    createdAt: "Jan 20, 2026", createdAtMs: 1705776000000, updatedAt: "Feb 20, 2026", updatedAtMs: 1708454200000,
  },

  // ── Vendor Order 2: Celgard Separator (PO Created — waiting on vendor tech question) ──
  {
    id: "PO-2024-1852", type: "vendor", vendor: "Celgard LLC", vendorContact: "Mike Johnson", vendorEmail: "m.johnson@celgard.com",
    items: "Celgard 2500 Separator Membrane", specs: "Microporous polypropylene, 60mm width",
    quantity: "2000 meters", amount: "$15,800", amountNum: 15800,
    stage: "po_created", assignedTo: "Engineer", assignedRole: "engineer", timeInStage: "1d",
    overdue: false, neededBy: "Mar 15", neededByMs: 1710489600000, eta: "Mar 5", atRisk: false,
    requestedBy: "Maria Lopez", requestedByRole: "engineer", project: "Cell assembly line",
    emails: celgardEmails(),
    stageHistory: [
      { stage: "request", enteredAt: "Feb 1", enteredAtMs: 1706810400000, exitedAt: "Feb 1", exitedAtMs: 1706826600000, duration: "4 hours", assignedTo: "Prisha" },
      { stage: "quoting", enteredAt: "Feb 1", enteredAtMs: 1706826600000, exitedAt: "Feb 4", exitedAtMs: 1707066000000, duration: "3 days", assignedTo: "Celgard" },
      { stage: "po_created", enteredAt: "Feb 4", enteredAtMs: 1707066000000, assignedTo: "Celgard → Engineer" },
    ],
    documents: [
      { name: "Quote_Celgard_Feb3.pdf", type: "Quote", date: "Feb 3", color: "text-amber-500" },
      { name: "PO-2024-1852.pdf", type: "Purchase Order", date: "Feb 4", color: "text-purple-500" },
    ],
    createdAt: "Feb 1, 2026", createdAtMs: 1706810400000, updatedAt: "Feb 5, 2026", updatedAtMs: 1707149700000,
  },

  // ── Vendor Order 3: MTI Coating Parts (Quoting — at risk) ──
  {
    id: "PO-2024-1861", type: "vendor", vendor: "MTI Corporation", vendorContact: "Li Wei", vendorEmail: "l.wei@mtixtl.com",
    items: "Slot Die Coating Head + Doctor Blade", specs: "200mm width, compatible with MSK-AFA-III",
    quantity: "1 set", amount: "$3,200", amountNum: 3200,
    stage: "quoting", assignedTo: "Prisha", assignedRole: "sc", timeInStage: "2d",
    overdue: true, neededBy: "Feb 28", neededByMs: 1709110400000, eta: "Mar 7", atRisk: true,
    requestedBy: "James Chen", requestedByRole: "engineer", project: "Electrode coating line (maintenance)",
    emails: mtiEmails(),
    stageHistory: [
      { stage: "request", enteredAt: "Feb 5", enteredAtMs: 1707141600000, exitedAt: "Feb 5", exitedAtMs: 1707148800000, duration: "2 hours", assignedTo: "Prisha" },
      { stage: "quoting", enteredAt: "Feb 5", enteredAtMs: 1707148800000, assignedTo: "Prisha / MTI" },
    ],
    documents: [
      { name: "Quote_MTI_Feb7.pdf", type: "Quote", date: "Feb 7", color: "text-amber-500" },
    ],
    createdAt: "Feb 5, 2026", createdAtMs: 1707141600000, updatedAt: "Feb 7, 2026", updatedAtMs: 1707327000000,
  },

  // ── Vendor Order 4: Sigma-Aldrich (Delivered) ──
  {
    id: "PO-2024-1839", type: "vendor", vendor: "Sigma-Aldrich", vendorContact: "Tom Zhang", vendorEmail: "t.zhang@sigmaaldrich.com",
    items: "Lithium hexafluorophosphate (LiPF6)", specs: "Battery grade, 99.99%, 5kg",
    quantity: "5 kg", amount: "$8,100", amountNum: 8100,
    stage: "delivered", assignedTo: "—", assignedRole: "done", timeInStage: "—",
    overdue: false, neededBy: "Feb 18", neededByMs: 1708243200000, eta: "Feb 17", atRisk: false,
    requestedBy: "James Chen", requestedByRole: "engineer", project: "Electrolyte formulation",
    tracking: {
      carrier: "DHL", trackingNumber: "1234567890", status: "Delivered", eta: "Feb 17", lastUpdated: "Feb 17",
      health: "good", progress: 100,
      events: [
        { status: "Delivered", location: "Berkeley, CA", timestamp: "Feb 17, 10:30 AM", timestampMs: 1708191000000, active: true },
        { status: "Out for delivery", location: "Berkeley, CA", timestamp: "Feb 17, 7:00 AM", timestampMs: 1708178400000 },
        { status: "In transit", location: "San Francisco, CA", timestamp: "Feb 16, 2:00 PM", timestampMs: 1708117200000 },
      ],
    },
    emails: [
      {
        id: eid(), orderId: "PO-2024-1839", from: "System", fromRole: "system", fromInitials: "SY", fromColor: "bg-purple-100 text-purple-700",
        to: "James Chen", subject: "Order Delivered — PO-2024-1839",
        body: "PO-2024-1839 (LiPF6, 5kg) from Sigma-Aldrich has been delivered. Please confirm receipt.",
        timestamp: "Feb 17, 10:30 AM", timestampMs: 1708191000000, classification: "general",
      },
    ],
    stageHistory: [
      { stage: "request", enteredAt: "Jan 28", enteredAtMs: 1706443200000, exitedAt: "Jan 28", exitedAtMs: 1706450400000, duration: "2 hours", assignedTo: "Prisha" },
      { stage: "quoting", enteredAt: "Jan 28", enteredAtMs: 1706450400000, exitedAt: "Jan 30", exitedAtMs: 1706630400000, duration: "2 days", assignedTo: "Sigma-Aldrich" },
      { stage: "po_created", enteredAt: "Jan 30", enteredAtMs: 1706630400000, exitedAt: "Jan 30", exitedAtMs: 1706637600000, duration: "same day", assignedTo: "Prisha" },
      { stage: "invoicing", enteredAt: "Feb 5", enteredAtMs: 1707148800000, exitedAt: "Feb 7", exitedAtMs: 1707321600000, duration: "2 days", assignedTo: "Finance" },
      { stage: "payment", enteredAt: "Feb 7", enteredAtMs: 1707321600000, exitedAt: "Feb 10", exitedAtMs: 1707580800000, duration: "3 days", assignedTo: "Finance" },
      { stage: "shipped", enteredAt: "Feb 14", enteredAtMs: 1707912000000, exitedAt: "Feb 17", exitedAtMs: 1708191000000, duration: "3 days", assignedTo: "System" },
      { stage: "delivered", enteredAt: "Feb 17", enteredAtMs: 1708191000000, assignedTo: "—" },
    ],
    documents: [],
    createdAt: "Jan 28, 2026", createdAtMs: 1706443200000, updatedAt: "Feb 17, 2026", updatedAtMs: 1708191000000,
  },

  // ── Vendor Order 5: Umicore cathode (Invoicing) ──
  {
    id: "PO-2024-1855", type: "vendor", vendor: "Umicore", vendorContact: "Hans Mueller", vendorEmail: "h.mueller@umicore.com",
    items: "NMC 811 Cathode Powder", specs: "LiNi0.8Mn0.1Co0.1O2, D50 = 10-12μm",
    quantity: "50 kg", amount: "$22,500", amountNum: 22500,
    stage: "invoicing", assignedTo: "Finance", assignedRole: "finance", timeInStage: "1d",
    overdue: false, neededBy: "Mar 20", neededByMs: 1710921600000, eta: "Mar 12", atRisk: false,
    requestedBy: "Maria Lopez", requestedByRole: "engineer", project: "Cathode formulation R&D",
    emails: [
      {
        id: eid(), orderId: "PO-2024-1855", from: "Umicore", fromRole: "vendor", fromInitials: "UM", fromColor: "bg-violet-100 text-violet-700",
        to: "Prisha Patel", subject: "Invoice UMC-2024-5521 for PO-2024-1855",
        body: "Dear Prisha,\n\nPlease find attached invoice UMC-2024-5521.\n\nAmount: $22,500.00\nTerms: Net 45\nDue: March 25, 2026\n\nRegards,\nHans Mueller\nUmicore Rechargeable Battery Materials",
        timestamp: "Feb 8, 9:00 AM", timestampMs: 1707397200000, classification: "invoice",
        isDocument: true, documentName: "UMC-2024-5521.pdf", documentDetail: "$22,500 · Net 45 · Due Mar 25",
        aiNote: "AI parsed: Invoice $22,500 — matched to PO-2024-1855 ✓",
      },
    ],
    stageHistory: [
      { stage: "request", enteredAt: "Jan 15", enteredAtMs: 1705344000000, exitedAt: "Jan 15", exitedAtMs: 1705351200000, duration: "2 hours", assignedTo: "Prisha" },
      { stage: "quoting", enteredAt: "Jan 15", enteredAtMs: 1705351200000, exitedAt: "Jan 22", exitedAtMs: 1705958400000, duration: "7 days", assignedTo: "Umicore" },
      { stage: "po_created", enteredAt: "Jan 22", enteredAtMs: 1705958400000, exitedAt: "Jan 23", exitedAtMs: 1706044800000, duration: "1 day", assignedTo: "Prisha" },
      { stage: "invoicing", enteredAt: "Feb 8", enteredAtMs: 1707397200000, assignedTo: "Finance" },
    ],
    documents: [
      { name: "Quote_Umicore_Jan22.pdf", type: "Quote", date: "Jan 22", color: "text-amber-500" },
      { name: "PO-2024-1855.pdf", type: "Purchase Order", date: "Jan 22", color: "text-purple-500" },
      { name: "UMC-2024-5521.pdf", type: "Invoice", date: "Feb 8", color: "text-indigo-500" },
      { name: "COA_NMC811_Lot2024B.pdf", type: "Certificate of Analysis", date: "Feb 8", color: "text-green-500" },
    ],
    createdAt: "Jan 15, 2026", createdAtMs: 1705344000000, updatedAt: "Feb 8, 2026", updatedAtMs: 1707397200000,
  },

  // ── Marketplace Order 1: Amazon lab supplies (Shipped) ──
  {
    id: "MKT-2024-042", type: "marketplace", vendor: "Amazon Business",
    items: "Lab supplies bundle", quantity: "Multiple items", amount: "$342", amountNum: 342,
    stage: "shipped", assignedTo: "System", assignedRole: "system", timeInStage: "1d",
    overdue: false, neededBy: "Feb 26", neededByMs: 1708934400000, eta: "Feb 24", atRisk: false,
    requestedBy: "James Chen", requestedByRole: "engineer", project: "Testing lab setup",
    cartItems: [
      { id: "c1", marketplace: "amazon", url: "https://amazon.com/dp/B07XXXXX1", title: "Kapton Tape (1\" × 36yds) — High Temp Polyimide", quantity: 5, unitPrice: 12.99, totalPrice: 64.95, asin: "B07XXXXX1" },
      { id: "c2", marketplace: "amazon", url: "https://amazon.com/dp/B08XXXXX2", title: "Nitrile Gloves, Powder-Free, Medium (Box of 100)", quantity: 3, unitPrice: 14.99, totalPrice: 44.97, asin: "B08XXXXX2" },
      { id: "c3", marketplace: "amazon", url: "https://amazon.com/dp/B09XXXXX3", title: "Digital Caliper, Stainless Steel, 0-6\"", quantity: 2, unitPrice: 29.99, totalPrice: 59.98, asin: "B09XXXXX3" },
      { id: "c4", marketplace: "amazon", url: "https://amazon.com/dp/B06XXXXX4", title: "Isopropyl Alcohol 99.9%, 1 Gallon", quantity: 4, unitPrice: 42.99, totalPrice: 171.96, asin: "B06XXXXX4" },
    ],
    tracking: {
      carrier: "Amazon Logistics", trackingNumber: "TBA934857201", status: "In transit", eta: "Feb 24",
      lastUpdated: "5 min ago", health: "good", progress: 60,
      events: [
        { status: "Out for delivery", location: "Berkeley, CA", timestamp: "Feb 24, 6:30 AM", timestampMs: 1708782600000, active: true },
        { status: "Arrived at delivery facility", location: "Oakland, CA", timestamp: "Feb 23, 11:00 PM", timestampMs: 1708755600000 },
        { status: "Shipped", location: "Tracy, CA", timestamp: "Feb 22, 2:00 PM", timestampMs: 1708639200000 },
      ],
    },
    emails: [
      {
        id: eid(), orderId: "MKT-2024-042", from: "System", fromRole: "system", fromInitials: "SY", fromColor: "bg-purple-100 text-purple-700",
        to: "Prisha Patel", subject: "Amazon order placed — MKT-2024-042",
        body: "Amazon Business order placed for James Chen's request:\n\n• 5× Kapton Tape — $64.95\n• 3× Nitrile Gloves — $44.97\n• 2× Digital Caliper — $59.98\n• 4× IPA 99.9% — $171.96\n\nTotal: $341.86\nOrder #: 114-3847593-2847362\nEstimated delivery: Feb 24",
        timestamp: "Feb 21, 3:00 PM", timestampMs: 1708556400000, classification: "general",
        aiNote: "Cart auto-built from engineer's request links. Order placed after Prisha approved.",
      },
    ],
    stageHistory: [
      { stage: "request", enteredAt: "Feb 20", enteredAtMs: 1708473600000, exitedAt: "Feb 20", exitedAtMs: 1708480800000, duration: "2 hours", assignedTo: "Prisha" },
      { stage: "approval", enteredAt: "Feb 20", enteredAtMs: 1708480800000, exitedAt: "Feb 21", exitedAtMs: 1708549200000, duration: "1 day", assignedTo: "Prisha" },
      { stage: "cart_created", enteredAt: "Feb 21", enteredAtMs: 1708549200000, exitedAt: "Feb 21", exitedAtMs: 1708556400000, duration: "2 hours", assignedTo: "System" },
      { stage: "ordered", enteredAt: "Feb 21", enteredAtMs: 1708556400000, exitedAt: "Feb 22", exitedAtMs: 1708639200000, duration: "1 day", assignedTo: "Amazon" },
      { stage: "shipped", enteredAt: "Feb 22", enteredAtMs: 1708639200000, assignedTo: "System" },
    ],
    documents: [],
    createdAt: "Feb 20, 2026", createdAtMs: 1708473600000, updatedAt: "Feb 24, 2026", updatedAtMs: 1708782600000,
  },

  // ── Marketplace Order 2: eBay soldering equipment (Delivered) ──
  {
    id: "MKT-2024-039", type: "marketplace", vendor: "eBay",
    items: "Soldering station + tips", quantity: "1 set", amount: "$189", amountNum: 189,
    stage: "delivered", assignedTo: "—", assignedRole: "done", timeInStage: "—",
    overdue: false, neededBy: "Feb 18", neededByMs: 1708243200000, eta: "Feb 16", atRisk: false,
    requestedBy: "James Chen", requestedByRole: "engineer", project: "Lab maintenance",
    cartItems: [
      { id: "c5", marketplace: "ebay", url: "https://ebay.com/itm/123456", title: "Hakko FX-888D Soldering Station", quantity: 1, unitPrice: 159.99, totalPrice: 159.99 },
      { id: "c6", marketplace: "ebay", url: "https://ebay.com/itm/789012", title: "Soldering Tips Assortment (T18 series, 10pc)", quantity: 1, unitPrice: 28.99, totalPrice: 28.99 },
    ],
    tracking: {
      carrier: "USPS", trackingNumber: "9400111899223847650", status: "Delivered", eta: "Feb 16",
      lastUpdated: "Feb 16", health: "good", progress: 100,
      events: [
        { status: "Delivered", location: "Berkeley, CA", timestamp: "Feb 16, 1:30 PM", timestampMs: 1708114200000, active: true },
      ],
    },
    emails: [],
    stageHistory: [
      { stage: "request", enteredAt: "Feb 10", enteredAtMs: 1707580800000, exitedAt: "Feb 10", exitedAtMs: 1707584400000, duration: "1 hour", assignedTo: "Prisha" },
      { stage: "approval", enteredAt: "Feb 10", enteredAtMs: 1707584400000, exitedAt: "Feb 11", exitedAtMs: 1707667200000, duration: "1 day", assignedTo: "Prisha" },
      { stage: "ordered", enteredAt: "Feb 11", enteredAtMs: 1707667200000, exitedAt: "Feb 13", exitedAtMs: 1707840000000, duration: "2 days", assignedTo: "eBay" },
      { stage: "shipped", enteredAt: "Feb 13", enteredAtMs: 1707840000000, exitedAt: "Feb 16", exitedAtMs: 1708114200000, duration: "3 days", assignedTo: "System" },
      { stage: "delivered", enteredAt: "Feb 16", enteredAtMs: 1708114200000, assignedTo: "—" },
    ],
    documents: [],
    createdAt: "Feb 10, 2026", createdAtMs: 1707580800000, updatedAt: "Feb 16, 2026", updatedAtMs: 1708114200000,
  },

  // ── Marketplace Order 3: Amazon power supplies (Shipped — at risk) ──
  {
    id: "MKT-2024-044", type: "marketplace", vendor: "Amazon Business",
    items: "Lab power supplies", quantity: "3 units", amount: "$450", amountNum: 450,
    stage: "shipped", assignedTo: "System", assignedRole: "system", timeInStage: "3d",
    overdue: false, neededBy: "Feb 22", neededByMs: 1708588800000, eta: "Feb 25", atRisk: true,
    requestedBy: "Alex Wu", requestedByRole: "engineer", project: "Testing lab",
    cartItems: [
      { id: "c7", marketplace: "amazon", url: "https://amazon.com/dp/B0AXXXXX5", title: "Eventek DC Power Supply, 30V/10A Adjustable", quantity: 3, unitPrice: 149.99, totalPrice: 449.97, asin: "B0AXXXXX5" },
    ],
    tracking: {
      carrier: "UPS", trackingNumber: "1Z999AA10394857623", status: "In transit — delayed", eta: "Feb 25",
      lastUpdated: "1 hr ago", health: "danger", progress: 40,
      events: [
        { status: "In transit — weather delay", location: "Salt Lake City, UT", timestamp: "Feb 21, 6:00 PM", timestampMs: 1708563600000, active: true },
        { status: "Departed facility", location: "Ontario, CA", timestamp: "Feb 20, 2:00 AM", timestampMs: 1708419600000 },
        { status: "Shipped", location: "Los Angeles, CA", timestamp: "Feb 19, 10:00 AM", timestampMs: 1708362000000 },
      ],
    },
    emails: [
      {
        id: eid(), orderId: "MKT-2024-044", from: "System", fromRole: "system", fromInitials: "SY", fromColor: "bg-purple-100 text-purple-700",
        to: "Prisha Patel", subject: "⚠ Delay Alert — MKT-2024-044",
        body: "Shipment for MKT-2024-044 (Lab power supplies) is delayed.\n\nOriginal ETA: Feb 22\nNew ETA: Feb 25\nReason: Weather delay in Salt Lake City\n\nThis order is now AT RISK — needed by Feb 22.\n\nAlex Wu has been notified.",
        timestamp: "Feb 21, 7:00 PM", timestampMs: 1708567200000, classification: "delay",
        aiNote: "AI detected delay from UPS tracking. Auto-notified requestor via Slack.",
      },
    ],
    stageHistory: [
      { stage: "request", enteredAt: "Feb 15", enteredAtMs: 1707984000000, exitedAt: "Feb 15", exitedAtMs: 1707991200000, duration: "2 hours", assignedTo: "Prisha" },
      { stage: "approval", enteredAt: "Feb 15", enteredAtMs: 1707991200000, exitedAt: "Feb 16", exitedAtMs: 1708074000000, duration: "1 day", assignedTo: "Prisha" },
      { stage: "ordered", enteredAt: "Feb 16", enteredAtMs: 1708074000000, exitedAt: "Feb 19", exitedAtMs: 1708362000000, duration: "3 days", assignedTo: "Amazon" },
      { stage: "shipped", enteredAt: "Feb 19", enteredAtMs: 1708362000000, assignedTo: "System" },
    ],
    documents: [],
    createdAt: "Feb 15, 2026", createdAtMs: 1707984000000, updatedAt: "Feb 21, 2026", updatedAtMs: 1708567200000,
  },

  // ── Vendor Order 6: Precision Parts (PO Created — vendor hasn't acknowledged) ──
  {
    id: "PO-2024-1865", type: "vendor", vendor: "Precision Parts Ltd", vendorContact: "Sarah Miller", vendorEmail: "s.miller@precisionparts.com",
    items: "Custom electrode tabs", specs: "Nickel-plated copper, 50mm × 5mm × 0.2mm",
    quantity: "5000 pieces", amount: "$6,200", amountNum: 6200,
    stage: "po_created", assignedTo: "Vendor", assignedRole: "vendor", timeInStage: "3d",
    overdue: false, neededBy: "Mar 20", neededByMs: 1710921600000, eta: "—", atRisk: false,
    requestedBy: "Maria Lopez", requestedByRole: "engineer", project: "Cell assembly line",
    emails: [
      {
        id: eid(), orderId: "PO-2024-1865", from: "Prisha Patel (You)", fromRole: "sc", fromInitials: "PP", fromColor: "bg-emerald-100 text-emerald-700",
        to: "Sarah Miller (Precision Parts)", subject: "PO-2024-1865 — Custom Electrode Tabs",
        body: "Hi Sarah,\n\nPlease find the attached PO for 5000 electrode tabs per our agreed quote.\n\nCould you confirm receipt and expected ship date?\n\nThanks,\nPrisha",
        timestamp: "Feb 6, 11:00 AM", timestampMs: 1707238800000, classification: "po",
        isDocument: true, documentName: "PO-2024-1865.pdf", documentDetail: "5000 electrode tabs · $6,200 · Net 30",
      },
    ],
    stageHistory: [
      { stage: "request", enteredAt: "Feb 2", enteredAtMs: 1706896800000, exitedAt: "Feb 3", exitedAtMs: 1706976000000, duration: "1 day", assignedTo: "Prisha" },
      { stage: "quoting", enteredAt: "Feb 3", enteredAtMs: 1706976000000, exitedAt: "Feb 6", exitedAtMs: 1707238800000, duration: "3 days", assignedTo: "Precision Parts" },
      { stage: "po_created", enteredAt: "Feb 6", enteredAtMs: 1707238800000, assignedTo: "Precision Parts" },
    ],
    documents: [
      { name: "Quote_PrecisionParts_Feb5.pdf", type: "Quote", date: "Feb 5", color: "text-amber-500" },
      { name: "PO-2024-1865.pdf", type: "Purchase Order", date: "Feb 6", color: "text-purple-500" },
    ],
    createdAt: "Feb 2, 2026", createdAtMs: 1706896800000, updatedAt: "Feb 6, 2026", updatedAtMs: 1707238800000,
  },
];

// ── Seed Tasks ──────────────────────────────────────────────────────────────

export const seedTasks: Task[] = [
  // SC Tasks
  {
    id: "t1", title: "Review quote from MTI — coating head parts", subtitle: "PO-2024-1861 · $3,200 · ⚠ At risk — lead time exceeds need date",
    orderId: "PO-2024-1861", assignedTo: "Prisha", assignedRole: "sc",
    createdAt: "Feb 7", createdAtMs: 1707327000000, priority: "urgent", overdue: true, status: "pending", type: "review_quote",
  },
  {
    id: "t2", title: "Follow up — Precision Parts hasn't acknowledged PO", subtitle: "PO-2024-1865 · Electrode tabs · Sent 3 days ago, no response",
    orderId: "PO-2024-1865", assignedTo: "Prisha", assignedRole: "sc",
    createdAt: "Feb 9", createdAtMs: 1707480000000, priority: "warning", overdue: false, status: "pending", type: "follow_up",
  },
  {
    id: "t3", title: "Delay alert — Lab power supplies won't arrive on time", subtitle: "MKT-2024-044 · Amazon · New ETA Feb 25, needed Feb 22",
    orderId: "MKT-2024-044", assignedTo: "Prisha", assignedRole: "sc",
    createdAt: "Feb 21", createdAtMs: 1708567200000, priority: "urgent", overdue: true, status: "pending", type: "delay_alert",
  },
  // Engineer Tasks
  {
    id: "t4", title: "Reply to Celgard — asking about separator porosity specs", subtitle: "PO-2024-1852 · Vendor needs porosity confirmation (55% vs 64%)",
    orderId: "PO-2024-1852", assignedTo: "Maria Lopez", assignedRole: "engineer",
    createdAt: "Feb 5", createdAtMs: 1707149700000, priority: "warning", overdue: false, status: "pending", type: "reply_vendor",
  },
  {
    id: "t5", title: "Confirm receipt — LiPF6 from Sigma-Aldrich", subtitle: "PO-2024-1839 · Delivered Feb 17 · Check packaging integrity",
    orderId: "PO-2024-1839", assignedTo: "James Chen", assignedRole: "engineer",
    createdAt: "Feb 17", createdAtMs: 1708191000000, priority: "normal", overdue: false, status: "pending", type: "confirm_receipt",
  },
  // Finance Tasks
  {
    id: "t6", title: "Review and approve invoice — Umicore NMC 811 cathode", subtitle: "PO-2024-1855 · $22,500 · Net 45 · Due Mar 25",
    orderId: "PO-2024-1855", assignedTo: "Sarah Kim", assignedRole: "finance",
    createdAt: "Feb 8", createdAtMs: 1707397200000, priority: "normal", overdue: false, status: "pending", type: "review_invoice",
  },
];

// ── Seed Notifications ──────────────────────────────────────────────────────

export const seedNotifications: Notification[] = [
  {
    id: "n1", title: "Delay detected — MKT-2024-044", body: "Lab power supplies delayed. New ETA Feb 25 (was Feb 22). Alex Wu notified.",
    orderId: "MKT-2024-044", type: "alert", read: false, timestamp: "2h ago", timestampMs: 1708567200000, forRole: "sc",
  },
  {
    id: "n2", title: "Technical question from Celgard", body: "Mike Johnson is asking about separator porosity — routed to Maria Lopez.",
    orderId: "PO-2024-1852", type: "message", read: false, timestamp: "3h ago", timestampMs: 1707149700000, forRole: "sc",
  },
  {
    id: "n3", title: "AI: Quote analysis for MTI parts", body: "MTI quoted $3,200, 4-week lead. ⚠ This will miss the Feb 28 deadline. Rush option available for +$200.",
    orderId: "PO-2024-1861", type: "ai", read: false, timestamp: "Yesterday", timestampMs: 1707327000000, forRole: "sc",
  },
  {
    id: "n4", title: "Precision Parts — no response to PO", body: "PO-2024-1865 sent 3 days ago, vendor hasn't acknowledged. Auto follow-up scheduled.",
    orderId: "PO-2024-1865", type: "alert", read: false, timestamp: "Today", timestampMs: 1707480000000, forRole: "sc",
  },
  {
    id: "n5", title: "Shipment update — NMP Solvent", body: "PO-2024-1847 in transit via FedEx. Currently in Memphis, TN. ETA Feb 22.",
    orderId: "PO-2024-1847", type: "update", read: true, timestamp: "4h ago", timestampMs: 1708454200000, forRole: "all",
  },
  {
    id: "n6", title: "Vendor question — reply needed", body: "Celgard is asking about porosity specs for separator order. Please reply.",
    orderId: "PO-2024-1852", type: "task", read: false, timestamp: "3h ago", timestampMs: 1707149700000, forRole: "engineer",
  },
  {
    id: "n7", title: "Invoice ready for review", body: "Umicore submitted invoice UMC-2024-5521 for $22,500. PO match confirmed.",
    orderId: "PO-2024-1855", type: "task", read: false, timestamp: "1d ago", timestampMs: 1707397200000, forRole: "finance",
  },
];

// ── Seed Email Templates ────────────────────────────────────────────────────

export const seedTemplates: EmailTemplate[] = [
  {
    id: "tpl1", name: "Request for Quote", type: "rfq",
    subject: "RFQ — {product} ({quantity})",
    body: "Hi {vendor_contact},\n\nWe'd like to get a quote for the following:\n\n• Product: {product}\n• Specifications: {specs}\n• Quantity: {quantity}\n• Delivery needed by: {needed_by}\n• Ship to: Coreshell Technologies, 2000 Allston Way, Berkeley CA 94704\n\nCould you send over pricing and lead time?\n\nBest,\nPrisha Patel\nSupply Chain, Coreshell Technologies",
    variables: ["vendor_contact", "product", "specs", "quantity", "needed_by"],
  },
  {
    id: "tpl2", name: "Purchase Order", type: "po",
    subject: "{po_number} — {product}",
    body: "Hi {vendor_contact},\n\nPlease find the attached purchase order {po_number}.\n\nPlease confirm receipt and expected ship date.\n\nThank you,\nPrisha Patel\nCoreshell Technologies",
    variables: ["vendor_contact", "po_number", "product"],
  },
  {
    id: "tpl3", name: "Shipping Follow-up", type: "follow_up",
    subject: "Shipping status — {po_number}",
    body: "Hi {vendor_contact},\n\nJust checking in on PO {po_number}. Could you provide a shipping update and tracking number?\n\nWe need this delivered by {needed_by}.\n\nThanks,\nPrisha Patel",
    variables: ["vendor_contact", "po_number", "needed_by"],
  },
  {
    id: "tpl4", name: "Payment Confirmation", type: "payment",
    subject: "Payment processed — {invoice_number}",
    body: "Hi {vendor_contact},\n\nPayment of {amount} for invoice {invoice_number} has been processed.\n\nPlease confirm receipt.\n\nBest,\nPrisha Patel\nCoreshell Technologies",
    variables: ["vendor_contact", "invoice_number", "amount"],
  },
  {
    id: "tpl5", name: "General Follow-up", type: "follow_up",
    subject: "Following up — {po_number}",
    body: "Hi {vendor_contact},\n\nI wanted to follow up regarding {po_number}. It's been {days_waiting} days since our last communication.\n\n{context}\n\nCould you provide an update?\n\nThanks,\nPrisha Patel",
    variables: ["vendor_contact", "po_number", "days_waiting", "context"],
  },
];
