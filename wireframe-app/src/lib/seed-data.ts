import type {
  Order, Task, Notification, Vendor, EmailTemplate, EmailMessage,
  TrackingEvent, StageHistoryEntry, CartItem,
} from "./types";

// ── Helpers ─────────────────────────────────────────────────────────────────

let emailIdCounter = 100;
const eid = () => `email-${emailIdCounter++}`;

// ── Vendor Seed Data ────────────────────────────────────────────────────────

export const seedVendors: Vendor[] = [
  {
    id: "v1", name: "Fastenal", contact: "Tom Bradley", email: "t.bradley@fastenal.com", phone: "+1-507-454-5374",
    address: "2001 Theurer Blvd, Winona, MN 55987", category: "Fasteners & Hardware",
    orders: 18, spent: "$34,200", spentNum: 34200, status: "active", avgLeadTime: "1 week", rating: 5,
    billingAddress: { street: "2001 Theurer Blvd", city: "Winona", state: "MN", zip: "55987", country: "United States" },
    taxId: "41-0948415",
    website: "https://www.fastenal.com",
    paymentTerms: "Net 30",
    notes: "Preferred fastener supplier. Volume discount negotiated for orders > $500. Free freight on qualifying orders.",
    contacts: [
      { name: "Tom Bradley", role: "Account Manager", email: "t.bradley@fastenal.com", phone: "+1-507-454-5374" },
      { name: "Jessica Miller", role: "Billing / AR", email: "j.miller@fastenal.com", phone: "+1-507-454-5400" },
    ],
    documents: [
      { id: "doc-v1-1", name: "Fastenal_NDA_2025.pdf", type: "nda", uploadedAt: "Jan 10, 2025", uploadedAtMs: 1736524800000, size: "1.2 MB" },
      { id: "doc-v1-2", name: "Fastenal_W9_2025.pdf", type: "w9", uploadedAt: "Jan 10, 2025", uploadedAtMs: 1736524800000, size: "340 KB" },
      { id: "doc-v1-3", name: "Fastenal_MSA_2024.pdf", type: "contract", uploadedAt: "Nov 15, 2024", uploadedAtMs: 1731628800000, size: "4.8 MB" },
    ],
  },
  {
    id: "v2", name: "Parker Hannifin", contact: "Rachel Adams", email: "r.adams@parker.com", phone: "+1-216-896-3000",
    address: "6035 Parkland Blvd, Cleveland, OH 44124", category: "Hydraulics & Pneumatics",
    orders: 9, spent: "$87,600", spentNum: 87600, status: "active", avgLeadTime: "3 weeks", rating: 4,
    billingAddress: { street: "6035 Parkland Blvd", city: "Cleveland", state: "OH", zip: "44124", country: "United States" },
    taxId: "34-0451060",
    website: "https://www.parker.com",
    paymentTerms: "Net 30",
    notes: "Primary hydraulics vendor. Lead times can extend during Q4 due to high demand. Require PO for all orders.",
    contacts: [
      { name: "Rachel Adams", role: "Sales Representative", email: "r.adams@parker.com", phone: "+1-216-896-3000" },
      { name: "David Chen", role: "Finance / AP", email: "d.chen@parker.com", phone: "+1-216-896-3100" },
    ],
    documents: [
      { id: "doc-v2-1", name: "Parker_NDA_2024.pdf", type: "nda", uploadedAt: "Mar 5, 2024", uploadedAtMs: 1709596800000, size: "980 KB" },
      { id: "doc-v2-2", name: "Parker_Distribution_Agreement.pdf", type: "contract", uploadedAt: "Mar 5, 2024", uploadedAtMs: 1709596800000, size: "3.2 MB" },
    ],
  },
  {
    id: "v3", name: "Misumi USA", contact: "Kevin Tanaka", email: "k.tanaka@misumi.com", phone: "+1-800-681-7475",
    address: "1717 Penny Ln, Schaumburg, IL 60173", category: "Precision Components",
    orders: 12, spent: "$52,300", spentNum: 52300, status: "active", avgLeadTime: "2 weeks", rating: 5,
    billingAddress: { street: "1717 Penny Ln", city: "Schaumburg", state: "IL", zip: "60173", country: "United States" },
    taxId: "36-4112940",
    website: "https://us.misumi-ec.com",
    paymentTerms: "Net 30",
    notes: "Excellent for custom linear guides and precision parts. Online configurator reduces lead time. RMA process is straightforward.",
    contacts: [
      { name: "Kevin Tanaka", role: "Account Manager", email: "k.tanaka@misumi.com", phone: "+1-800-681-7475" },
      { name: "Amy Nakamura", role: "Technical Support", email: "a.nakamura@misumi.com", phone: "+1-800-681-7476" },
      { name: "Robert Liu", role: "Billing", email: "r.liu@misumi.com" },
    ],
    documents: [
      { id: "doc-v3-1", name: "Misumi_MSA_2025.pdf", type: "contract", uploadedAt: "Jan 15, 2025", uploadedAtMs: 1736956800000, size: "2.1 MB" },
      { id: "doc-v3-2", name: "Misumi_W9_2025.pdf", type: "w9", uploadedAt: "Jan 15, 2025", uploadedAtMs: 1736956800000, size: "290 KB" },
    ],
  },
  {
    id: "v4", name: "Grainger", contact: "Lisa Monroe", email: "l.monroe@grainger.com", phone: "+1-800-472-4643",
    address: "100 Grainger Pkwy, Lake Forest, IL 60045", category: "MRO Supplies",
    orders: 25, spent: "$41,900", spentNum: 41900, status: "active", avgLeadTime: "3 days", rating: 4,
    billingAddress: { street: "100 Grainger Pkwy", city: "Lake Forest", state: "IL", zip: "60045", country: "United States" },
    taxId: "36-1150280",
    website: "https://www.grainger.com",
    paymentTerms: "Net 30",
    notes: "Go-to MRO supplier. Same-day shipping on most items. Dedicated account rep. Annual spend review in Q1.",
    contacts: [
      { name: "Lisa Monroe", role: "Account Manager", email: "l.monroe@grainger.com", phone: "+1-800-472-4643" },
      { name: "Mike Patterson", role: "Billing / AR", email: "m.patterson@grainger.com", phone: "+1-800-472-4650" },
      { name: "Karen O'Brien", role: "Technical Support", email: "k.obrien@grainger.com", phone: "+1-800-472-4660" },
    ],
    documents: [
      { id: "doc-v4-1", name: "Grainger_NDA_2024.pdf", type: "nda", uploadedAt: "Jun 1, 2024", uploadedAtMs: 1717200000000, size: "1.1 MB" },
      { id: "doc-v4-2", name: "Grainger_Master_Agreement_2024.pdf", type: "contract", uploadedAt: "Jun 1, 2024", uploadedAtMs: 1717200000000, size: "5.6 MB" },
      { id: "doc-v4-3", name: "Grainger_Insurance_Cert.pdf", type: "insurance", uploadedAt: "Jun 1, 2024", uploadedAtMs: 1717200000000, size: "780 KB" },
    ],
  },
  {
    id: "v5", name: "Allied Machine & Tool", contact: "Steve Kowalski", email: "s.kowalski@alliedmachine.com", phone: "+1-330-343-4283",
    category: "Cutting Tools",
    orders: 6, spent: "$28,700", spentNum: 28700, status: "active", avgLeadTime: "2 weeks", rating: 4,
  },
  {
    id: "v6", name: "Rexroth (Bosch)", contact: "Hans Weber", email: "h.weber@boschrexroth.com", phone: "+49-9352-18-0",
    address: "Bgm.-Dr.-Nebel-Str. 2, 97816 Lohr am Main, Germany", category: "Linear Motion & Drives",
    orders: 4, spent: "$115,800", spentNum: 115800, status: "active", avgLeadTime: "5 weeks", rating: 5,
    billingAddress: { street: "Bgm.-Dr.-Nebel-Str. 2", city: "Lohr am Main", state: "Bavaria", zip: "97816", country: "Germany" },
    taxId: "DE 811 125 848",
    website: "https://www.boschrexroth.com",
    paymentTerms: "Net 45",
    notes: "European vendor — longer lead times due to international shipping. High-precision linear motion systems. Customs clearance handled by their logistics partner.",
    contacts: [
      { name: "Hans Weber", role: "Sales Engineer", email: "h.weber@boschrexroth.com", phone: "+49-9352-18-0" },
      { name: "Claudia Müller", role: "Logistics Coordinator", email: "c.mueller@boschrexroth.com", phone: "+49-9352-18-200" },
    ],
    documents: [
      { id: "doc-v6-1", name: "Rexroth_NDA_2024.pdf", type: "nda", uploadedAt: "Apr 20, 2024", uploadedAtMs: 1713571200000, size: "1.5 MB" },
      { id: "doc-v6-2", name: "Rexroth_Framework_Agreement.pdf", type: "contract", uploadedAt: "Apr 20, 2024", uploadedAtMs: 1713571200000, size: "6.2 MB" },
    ],
  },
];

// ── Email Threads per Order ─────────────────────────────────────────────────

function fastenalEmails(): EmailMessage[] {
  return [
    {
      id: eid(), orderId: "PO-2024-1847", from: "James Chen", fromRole: "engineer", fromInitials: "JC", fromColor: "bg-blue-100 text-blue-700",
      to: "Dana Rivera", subject: "Need M8 hex bolts for assembly line",
      body: "Hi Dana,\n\nWe need a batch of M8 x 25mm hex head bolts for the Production Line A fixtures. Stainless steel, A2-70 grade. We've been sourcing through Fastenal - same grade as last time.\n\nNeed 5,000 pcs by March 10 for the fixture rebuild.\n\nThanks,\nJames",
      timestamp: "Jan 20, 2:00 PM", timestampMs: 1705776000000, classification: "general",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Dana Rivera (You)", fromRole: "sc", fromInitials: "DR", fromColor: "bg-emerald-100 text-emerald-700",
      to: "Tom Bradley (Fastenal)", subject: "RFQ - M8 x 25mm Hex Bolts, SS A2-70, 5000 pcs",
      body: "Hi Tom,\n\nHope you're doing well. We'd like to get a quote for the following:\n\n- Product: M8 x 25mm Hex Head Bolts, DIN 933\n- Material: Stainless Steel A2-70\n- Quantity: 5,000 pieces\n- Delivery: Need by March 10, 2026\n- Ship to: Apex Manufacturing, 4500 Industrial Blvd, Columbus OH 43228\n\nCould you send over pricing and lead time?\n\nBest,\nDana Rivera\nSupply Chain, Apex Manufacturing",
      timestamp: "Jan 21, 9:15 AM", timestampMs: 1705845300000, classification: "rfq",
      aiNote: "AI auto-generated RFQ from request + Fastenal template",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Fastenal", fromRole: "vendor", fromInitials: "FN", fromColor: "bg-amber-100 text-amber-700",
      to: "Dana Rivera", subject: "RE: RFQ - M8 Hex Bolts SS A2-70",
      body: "Hi Dana,\n\nThanks for reaching out. Here's our quote:\n\n- M8 x 25mm Hex Head Bolts, DIN 933, A2-70\n- Unit price: $0.18/pc\n- Total: $900.00\n- Lead time: 5 business days from PO\n- Payment terms: Net 30\n- Shipping: Free freight (order > $500)\n\nLet me know if you'd like to proceed.\n\nBest regards,\nTom Bradley\nFastenal Company",
      timestamp: "Jan 23, 3:45 PM", timestampMs: 1706046300000, classification: "quote",
      isQuote: true, quoteData: { price: "$900", leadTime: "5 days", terms: "Net 30" },
      aiNote: "AI parsed: Price $900, Lead time 5 days, Terms Net 30",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Dana Rivera (You)", fromRole: "sc", fromInitials: "DR", fromColor: "bg-emerald-100 text-emerald-700",
      to: "Tom Bradley (Fastenal)", subject: "PO-2024-1847 - M8 Hex Bolts 5000 pcs",
      body: "Hi Tom,\n\nQuote approved. Please find the attached purchase order PO-2024-1847.\n\nPlease confirm receipt and expected ship date.\n\nThank you,\nDana",
      timestamp: "Jan 25, 10:30 AM", timestampMs: 1706202600000, classification: "po",
      isDocument: true, documentName: "PO-2024-1847.pdf", documentDetail: "5000 pcs M8 Hex Bolts - $900 - Net 30",
      aiNote: "PO auto-generated from quote + synced to QuickBooks",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Fastenal", fromRole: "vendor", fromInitials: "FN", fromColor: "bg-amber-100 text-amber-700",
      to: "Dana Rivera", subject: "RE: PO-2024-1847 - Confirmed",
      body: "Hi Dana,\n\nPO received and confirmed. We'll ship by Feb 5.\n\nBest,\nTom",
      timestamp: "Jan 25, 4:20 PM", timestampMs: 1706223600000, classification: "acknowledgment",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Fastenal", fromRole: "vendor", fromInitials: "FN", fromColor: "bg-amber-100 text-amber-700",
      to: "Dana Rivera", subject: "Invoice INV-90201 for PO-2024-1847",
      body: "Hi Dana,\n\nPlease find attached invoice INV-90201 for your order PO-2024-1847.\n\nAmount: $900.00\nPayment terms: Net 30\nDue date: Feb 24, 2026\n\nPlease let us know if you have any questions.\n\nBest,\nTom Bradley",
      timestamp: "Feb 3, 11:00 AM", timestampMs: 1706979600000, classification: "invoice",
      isDocument: true, documentName: "INV-90201.pdf", documentDetail: "$900 - Net 30 - Due Feb 24",
      aiNote: "AI parsed: Invoice $900 - matched to PO-2024-1847",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "System", fromRole: "system", fromInitials: "SY", fromColor: "bg-purple-100 text-purple-700",
      to: "Finance", subject: "Payment processed for INV-90201",
      body: "Payment of $900.00 processed for invoice INV-90201 (PO-2024-1847, Fastenal). Recorded in QuickBooks.",
      timestamp: "Feb 10, 3:00 PM", timestampMs: 1707588000000, classification: "payment_confirmation",
    },
    {
      id: eid(), orderId: "PO-2024-1847", from: "Fastenal", fromRole: "vendor", fromInitials: "FN", fromColor: "bg-amber-100 text-amber-700",
      to: "Dana Rivera", subject: "Shipment Notification - PO-2024-1847",
      body: "Hi Dana,\n\nYour order PO-2024-1847 has been shipped.\n\nCarrier: FedEx Ground\nTracking Number: 794644790138\nEstimated Delivery: February 22, 2026\n\nBest,\nTom Bradley",
      timestamp: "Feb 12, 2:15 PM", timestampMs: 1707760500000, classification: "shipping",
      aiNote: "AI extracted: Carrier = FedEx Ground, Tracking # = 794644790138, ETA = Feb 22",
    },
  ];
}

function parkerEmails(): EmailMessage[] {
  return [
    {
      id: eid(), orderId: "PO-2024-1852", from: "Maria Lopez", fromRole: "engineer", fromInitials: "ML", fromColor: "bg-pink-100 text-pink-700",
      to: "Dana Rivera", subject: "Need hydraulic cylinder seals for press #3",
      body: "Hi Dana,\n\nWe need Parker hydraulic cylinder seal kits for press #3 - it's starting to leak. Part number RK2AHL0201. Need 10 kits.\n\nNeed by March 15.\n\nThanks,\nMaria",
      timestamp: "Feb 1, 10:00 AM", timestampMs: 1706810400000, classification: "general",
    },
    {
      id: eid(), orderId: "PO-2024-1852", from: "Dana Rivera (You)", fromRole: "sc", fromInitials: "DR", fromColor: "bg-emerald-100 text-emerald-700",
      to: "Rachel Adams (Parker)", subject: "RFQ - Hydraulic Cylinder Seal Kits x10",
      body: "Hi Rachel,\n\nWe'd like a quote for:\n\n- Parker Seal Kit RK2AHL0201\n- Quantity: 10 kits\n- Delivery needed by March 15, 2026\n\nThanks,\nDana Rivera\nApex Manufacturing",
      timestamp: "Feb 1, 2:30 PM", timestampMs: 1706826600000, classification: "rfq",
    },
    {
      id: eid(), orderId: "PO-2024-1852", from: "Parker Hannifin", fromRole: "vendor", fromInitials: "PH", fromColor: "bg-teal-100 text-teal-700",
      to: "Dana Rivera", subject: "RE: RFQ - Seal Kits RK2AHL0201",
      body: "Hi Dana,\n\nHere's our pricing:\n\n- Parker Seal Kit RK2AHL0201 x 10\n- Price: $185/kit = Total: $1,850\n- Lead time: 3 weeks\n- Terms: Net 30\n\nNote: We have 6 in stock and 4 on backorder. If you can confirm by end of week, we can ship the 6 immediately and the remaining 4 within 3 weeks.\n\nBest,\nRachel Adams\nParker Hannifin",
      timestamp: "Feb 3, 9:00 AM", timestampMs: 1706972400000, classification: "quote",
      isQuote: true, quoteData: { price: "$1,850", leadTime: "3 weeks", terms: "Net 30" },
      aiNote: "AI parsed: $1,850, 3 weeks lead. Partial stock - 6 immediate, 4 backorder",
    },
    {
      id: eid(), orderId: "PO-2024-1852", from: "Dana Rivera (You)", fromRole: "sc", fromInitials: "DR", fromColor: "bg-emerald-100 text-emerald-700",
      to: "Rachel Adams (Parker)", subject: "PO-2024-1852 - Seal Kits",
      body: "Hi Rachel,\n\nApproved. PO attached. Please ship the 6 in stock ASAP and the rest when available.\n\nThank you,\nDana",
      timestamp: "Feb 4, 11:00 AM", timestampMs: 1707066000000, classification: "po",
      isDocument: true, documentName: "PO-2024-1852.pdf", documentDetail: "10x Seal Kit RK2AHL0201 - $1,850 - Net 30",
    },
    {
      id: eid(), orderId: "PO-2024-1852", from: "Parker Hannifin", fromRole: "vendor", fromInitials: "PH", fromColor: "bg-teal-100 text-teal-700",
      to: "Dana Rivera", subject: "RE: PO-2024-1852 - Question about bore size",
      body: "Hi Dana,\n\nPO received, thank you. Quick question - we have two bore sizes for the RK2AHL0201: 2\" and 2.5\". Your last order was the 2\" bore. Can you confirm this is correct for press #3?\n\nBest,\nRachel",
      timestamp: "Feb 5, 10:15 AM", timestampMs: 1707149700000, classification: "question_technical",
      aiNote: "AI detected: Technical question - routing to Maria Lopez (Engineer)",
    },
  ];
}

function misumiEmails(): EmailMessage[] {
  return [
    {
      id: eid(), orderId: "PO-2024-1861", from: "James Chen", fromRole: "engineer", fromInitials: "JC", fromColor: "bg-blue-100 text-blue-700",
      to: "Dana Rivera", subject: "Linear guide rails needed for CNC retrofit",
      body: "Dana,\n\nWe're retrofitting CNC machine #7 and need replacement linear guide rails from Misumi:\n- Linear guide rail, 500mm, 20mm wide\n- Guide block (matching)\n\nThis is urgent - machine is down. Need by Feb 28 if possible.\n\nJames",
      timestamp: "Feb 5, 8:00 AM", timestampMs: 1707141600000, classification: "general",
    },
    {
      id: eid(), orderId: "PO-2024-1861", from: "Dana Rivera (You)", fromRole: "sc", fromInitials: "DR", fromColor: "bg-emerald-100 text-emerald-700",
      to: "Kevin Tanaka (Misumi)", subject: "RFQ - Linear Guide Rail + Block, 500mm",
      body: "Hi Kevin,\n\nWe need quotes on the following for a CNC retrofit:\n\n1. Linear guide rail, 500mm length, 20mm width\n2. Matching guide block\n\nThis is somewhat urgent - needed by Feb 28. Can you confirm availability?\n\nThanks,\nDana Rivera\nApex Manufacturing",
      timestamp: "Feb 5, 10:00 AM", timestampMs: 1707148800000, classification: "rfq",
    },
    {
      id: eid(), orderId: "PO-2024-1861", from: "Misumi USA", fromRole: "vendor", fromInitials: "MI", fromColor: "bg-orange-100 text-orange-700",
      to: "Dana Rivera", subject: "RE: RFQ - Linear Guide Rail",
      body: "Hi Dana,\n\nThanks for reaching out. Quote below:\n\n1. Linear guide rail (500mm, 20mm) - $320\n2. Guide block (matching) - $180\n\nTotal: $500\nLead time: Standard lead time is 4 weeks, but I might be able to expedite to 3 weeks for a $50 rush fee.\n\nLet me know how you'd like to proceed.\n\nBest,\nKevin Tanaka\nMisumi USA",
      timestamp: "Feb 7, 11:30 AM", timestampMs: 1707327000000, classification: "quote",
      isQuote: true, quoteData: { price: "$500", leadTime: "4 weeks (3 w/ rush)", terms: "Net 30" },
      aiNote: "AI parsed: $500, 4 wk lead. At risk - 4 weeks from today = Mar 7, needed Feb 28",
    },
  ];
}

// ── Seed Orders ─────────────────────────────────────────────────────────────

export const seedOrders: Order[] = [
  {
    id: "PO-2024-1847", type: "vendor", vendor: "Fastenal", vendorContact: "Tom Bradley", vendorEmail: "t.bradley@fastenal.com",
    items: "M8 x 25mm Hex Bolts (SS A2-70)", specs: "DIN 933, stainless steel A2-70, zinc-plated",
    quantity: "5,000 pcs", amount: "$900", amountNum: 900,
    stage: "shipped", assignedTo: "System", assignedRole: "system", timeInStage: "4d",
    overdue: false, neededBy: "Mar 10", neededByMs: 1710057600000, eta: "Feb 22", atRisk: false,
    requestedBy: "James Chen", requestedByRole: "engineer", project: "Production Line A",
    tracking: {
      carrier: "FedEx Ground", trackingNumber: "794644790138",
      status: "In transit", eta: "Feb 22", lastUpdated: "2 min ago",
      health: "good", progress: 75, trackingUrl: "https://www.fedex.com/fedextrack/?trknbr=794644790138",
      events: [
        { status: "In transit - Columbus hub", location: "Columbus, OH", timestamp: "Feb 20, 2:30 PM", timestampMs: 1708454200000, active: true },
        { status: "Departed facility", location: "Indianapolis, IN", timestamp: "Feb 19, 8:15 AM", timestampMs: 1708345500000 },
        { status: "Arrived at facility", location: "Indianapolis, IN", timestamp: "Feb 18, 11:00 PM", timestampMs: 1708312800000 },
        { status: "Picked up", location: "Winona, MN", timestamp: "Feb 12, 4:00 PM", timestampMs: 1707768000000 },
        { status: "Label created", location: "Winona, MN", timestamp: "Feb 12, 11:00 AM", timestampMs: 1707750000000 },
      ],
    },
    emails: fastenalEmails(),
    stageHistory: [
      { stage: "request", enteredAt: "Jan 20", enteredAtMs: 1705776000000, exitedAt: "Jan 21", exitedAtMs: 1705845300000, duration: "1 day", assignedTo: "Dana" },
      { stage: "quoting", enteredAt: "Jan 21", enteredAtMs: 1705845300000, exitedAt: "Jan 25", exitedAtMs: 1706202600000, duration: "4 days", assignedTo: "Fastenal" },
      { stage: "po_created", enteredAt: "Jan 25", enteredAtMs: 1706202600000, exitedAt: "Jan 25", exitedAtMs: 1706223600000, duration: "same day", assignedTo: "Dana" },
      { stage: "invoicing", enteredAt: "Feb 3", enteredAtMs: 1706979600000, exitedAt: "Feb 10", exitedAtMs: 1707588000000, duration: "7 days", assignedTo: "Finance" },
      { stage: "payment", enteredAt: "Feb 10", enteredAtMs: 1707588000000, exitedAt: "Feb 12", exitedAtMs: 1707760500000, duration: "2 days", assignedTo: "Finance" },
      { stage: "shipped", enteredAt: "Feb 12", enteredAtMs: 1707760500000, assignedTo: "System" },
    ],
    documents: [
      { name: "Quote_Fastenal_Jan23.pdf", type: "Quote", date: "Jan 23", color: "text-amber-500" },
      { name: "PO-2024-1847.pdf", type: "Purchase Order", date: "Jan 25", color: "text-purple-500" },
      { name: "INV-90201.pdf", type: "Invoice", date: "Feb 3", color: "text-indigo-500" },
    ],
    createdAt: "Jan 20, 2026", createdAtMs: 1705776000000, updatedAt: "Feb 20, 2026", updatedAtMs: 1708454200000,
  },

  {
    id: "PO-2024-1852", type: "vendor", vendor: "Parker Hannifin", vendorContact: "Rachel Adams", vendorEmail: "r.adams@parker.com",
    items: "Hydraulic Cylinder Seal Kit RK2AHL0201", specs: "Nitrile seals, 2\" bore, for hydraulic press #3",
    quantity: "10 kits", amount: "$1,850", amountNum: 1850,
    stage: "po_created", assignedTo: "Engineer", assignedRole: "engineer", timeInStage: "1d",
    overdue: false, neededBy: "Mar 15", neededByMs: 1710489600000, eta: "Mar 5", atRisk: false,
    requestedBy: "Maria Lopez", requestedByRole: "engineer", project: "CNC maintenance",
    emails: parkerEmails(),
    stageHistory: [
      { stage: "request", enteredAt: "Feb 1", enteredAtMs: 1706810400000, exitedAt: "Feb 1", exitedAtMs: 1706826600000, duration: "4 hours", assignedTo: "Dana" },
      { stage: "quoting", enteredAt: "Feb 1", enteredAtMs: 1706826600000, exitedAt: "Feb 4", exitedAtMs: 1707066000000, duration: "3 days", assignedTo: "Parker" },
      { stage: "po_created", enteredAt: "Feb 4", enteredAtMs: 1707066000000, assignedTo: "Parker > Engineer" },
    ],
    documents: [
      { name: "Quote_Parker_Feb3.pdf", type: "Quote", date: "Feb 3", color: "text-amber-500" },
      { name: "PO-2024-1852.pdf", type: "Purchase Order", date: "Feb 4", color: "text-purple-500" },
    ],
    createdAt: "Feb 1, 2026", createdAtMs: 1706810400000, updatedAt: "Feb 5, 2026", updatedAtMs: 1707149700000,
  },

  {
    id: "PO-2024-1861", type: "vendor", vendor: "Misumi USA", vendorContact: "Kevin Tanaka", vendorEmail: "k.tanaka@misumi.com",
    items: "Linear Guide Rail + Block (500mm)", specs: "20mm width, matching guide block, for CNC #7 retrofit",
    quantity: "1 set", amount: "$500", amountNum: 500,
    stage: "quoting", assignedTo: "Dana", assignedRole: "sc", timeInStage: "2d",
    overdue: true, neededBy: "Feb 28", neededByMs: 1709110400000, eta: "Mar 7", atRisk: true,
    requestedBy: "James Chen", requestedByRole: "engineer", project: "CNC maintenance",
    emails: misumiEmails(),
    stageHistory: [
      { stage: "request", enteredAt: "Feb 5", enteredAtMs: 1707141600000, exitedAt: "Feb 5", exitedAtMs: 1707148800000, duration: "2 hours", assignedTo: "Dana" },
      { stage: "quoting", enteredAt: "Feb 5", enteredAtMs: 1707148800000, assignedTo: "Dana / Misumi" },
    ],
    documents: [
      { name: "Quote_Misumi_Feb7.pdf", type: "Quote", date: "Feb 7", color: "text-amber-500" },
    ],
    createdAt: "Feb 5, 2026", createdAtMs: 1707141600000, updatedAt: "Feb 7, 2026", updatedAtMs: 1707327000000,
  },

  {
    id: "PO-2024-1839", type: "vendor", vendor: "Grainger", vendorContact: "Lisa Monroe", vendorEmail: "l.monroe@grainger.com",
    items: "Safety goggles + ear plugs (bulk)", specs: "ANSI Z87.1 goggles, NRR 32 ear plugs, 100-pack each",
    quantity: "200 pcs", amount: "$1,240", amountNum: 1240,
    stage: "delivered", assignedTo: "-", assignedRole: "done", timeInStage: "-",
    overdue: false, neededBy: "Feb 18", neededByMs: 1708243200000, eta: "Feb 17", atRisk: false,
    requestedBy: "James Chen", requestedByRole: "engineer", project: "Quality testing station",
    tracking: {
      carrier: "UPS", trackingNumber: "1Z999AA10394857623", status: "Delivered", eta: "Feb 17", lastUpdated: "Feb 17",
      health: "good", progress: 100,
      events: [
        { status: "Delivered", location: "Columbus, OH", timestamp: "Feb 17, 10:30 AM", timestampMs: 1708191000000, active: true },
        { status: "Out for delivery", location: "Columbus, OH", timestamp: "Feb 17, 7:00 AM", timestampMs: 1708178400000 },
        { status: "In transit", location: "Dayton, OH", timestamp: "Feb 16, 2:00 PM", timestampMs: 1708117200000 },
      ],
    },
    emails: [
      {
        id: eid(), orderId: "PO-2024-1839", from: "System", fromRole: "system", fromInitials: "SY", fromColor: "bg-purple-100 text-purple-700",
        to: "James Chen", subject: "Order Delivered - PO-2024-1839",
        body: "PO-2024-1839 (Safety goggles + ear plugs) from Grainger has been delivered. Please confirm receipt.",
        timestamp: "Feb 17, 10:30 AM", timestampMs: 1708191000000, classification: "general",
      },
    ],
    stageHistory: [
      { stage: "request", enteredAt: "Jan 28", enteredAtMs: 1706443200000, exitedAt: "Jan 28", exitedAtMs: 1706450400000, duration: "2 hours", assignedTo: "Dana" },
      { stage: "quoting", enteredAt: "Jan 28", enteredAtMs: 1706450400000, exitedAt: "Jan 30", exitedAtMs: 1706630400000, duration: "2 days", assignedTo: "Grainger" },
      { stage: "po_created", enteredAt: "Jan 30", enteredAtMs: 1706630400000, exitedAt: "Jan 30", exitedAtMs: 1706637600000, duration: "same day", assignedTo: "Dana" },
      { stage: "invoicing", enteredAt: "Feb 5", enteredAtMs: 1707148800000, exitedAt: "Feb 7", exitedAtMs: 1707321600000, duration: "2 days", assignedTo: "Finance" },
      { stage: "payment", enteredAt: "Feb 7", enteredAtMs: 1707321600000, exitedAt: "Feb 10", exitedAtMs: 1707580800000, duration: "3 days", assignedTo: "Finance" },
      { stage: "shipped", enteredAt: "Feb 14", enteredAtMs: 1707912000000, exitedAt: "Feb 17", exitedAtMs: 1708191000000, duration: "3 days", assignedTo: "System" },
      { stage: "delivered", enteredAt: "Feb 17", enteredAtMs: 1708191000000, assignedTo: "-" },
    ],
    documents: [],
    createdAt: "Jan 28, 2026", createdAtMs: 1706443200000, updatedAt: "Feb 17, 2026", updatedAtMs: 1708191000000,
  },

  {
    id: "PO-2024-1855", type: "vendor", vendor: "Rexroth (Bosch)", vendorContact: "Hans Weber", vendorEmail: "h.weber@boschrexroth.com",
    items: "Ball Screw Assembly, 1605 series", specs: "Diameter 16mm, lead 5mm, 600mm stroke, preloaded nut",
    quantity: "2 assemblies", amount: "$4,200", amountNum: 4200,
    stage: "invoicing", assignedTo: "Finance", assignedRole: "finance", timeInStage: "1d",
    overdue: false, neededBy: "Mar 20", neededByMs: 1710921600000, eta: "Mar 12", atRisk: false,
    requestedBy: "Maria Lopez", requestedByRole: "engineer", project: "Assembly station upgrade",
    emails: [
      {
        id: eid(), orderId: "PO-2024-1855", from: "Rexroth (Bosch)", fromRole: "vendor", fromInitials: "RX", fromColor: "bg-violet-100 text-violet-700",
        to: "Dana Rivera", subject: "Invoice REX-2024-5521 for PO-2024-1855",
        body: "Dear Dana,\n\nPlease find attached invoice REX-2024-5521.\n\nAmount: $4,200.00\nTerms: Net 45\nDue: March 25, 2026\n\nRegards,\nHans Weber\nBosch Rexroth AG",
        timestamp: "Feb 8, 9:00 AM", timestampMs: 1707397200000, classification: "invoice",
        isDocument: true, documentName: "REX-2024-5521.pdf", documentDetail: "$4,200 - Net 45 - Due Mar 25",
        aiNote: "AI parsed: Invoice $4,200 - matched to PO-2024-1855",
      },
    ],
    stageHistory: [
      { stage: "request", enteredAt: "Jan 15", enteredAtMs: 1705344000000, exitedAt: "Jan 15", exitedAtMs: 1705351200000, duration: "2 hours", assignedTo: "Dana" },
      { stage: "quoting", enteredAt: "Jan 15", enteredAtMs: 1705351200000, exitedAt: "Jan 22", exitedAtMs: 1705958400000, duration: "7 days", assignedTo: "Rexroth" },
      { stage: "po_created", enteredAt: "Jan 22", enteredAtMs: 1705958400000, exitedAt: "Jan 23", exitedAtMs: 1706044800000, duration: "1 day", assignedTo: "Dana" },
      { stage: "invoicing", enteredAt: "Feb 8", enteredAtMs: 1707397200000, assignedTo: "Finance" },
    ],
    documents: [
      { name: "Quote_Rexroth_Jan22.pdf", type: "Quote", date: "Jan 22", color: "text-amber-500" },
      { name: "PO-2024-1855.pdf", type: "Purchase Order", date: "Jan 22", color: "text-purple-500" },
      { name: "REX-2024-5521.pdf", type: "Invoice", date: "Feb 8", color: "text-indigo-500" },
    ],
    createdAt: "Jan 15, 2026", createdAtMs: 1705344000000, updatedAt: "Feb 8, 2026", updatedAtMs: 1707397200000,
  },

  {
    id: "MKT-2024-042", type: "marketplace", vendor: "Amazon Business",
    items: "Shop supplies bundle", quantity: "Multiple items", amount: "$342", amountNum: 342,
    stage: "shipped", assignedTo: "System", assignedRole: "system", timeInStage: "1d",
    overdue: false, neededBy: "Feb 26", neededByMs: 1708934400000, eta: "Feb 24", atRisk: false,
    requestedBy: "James Chen", requestedByRole: "engineer", project: "Lab equipment refresh",
    cartItems: [
      { id: "c1", marketplace: "amazon", url: "#", title: "WD-40 Multi-Use Spray (12 oz) - 6 Pack", quantity: 2, unitPrice: 24.99, totalPrice: 49.98 },
      { id: "c2", marketplace: "amazon", url: "#", title: "Nitrile Gloves, Powder-Free, Large (Box of 100)", quantity: 3, unitPrice: 14.99, totalPrice: 44.97 },
      { id: "c3", marketplace: "amazon", url: "#", title: "Digital Caliper, Stainless Steel, 0-6\"", quantity: 2, unitPrice: 29.99, totalPrice: 59.98 },
      { id: "c4", marketplace: "amazon", url: "#", title: "Shop Towels, Blue Roll (6 pack)", quantity: 4, unitPrice: 46.77, totalPrice: 187.08 },
    ],
    tracking: {
      carrier: "Amazon Logistics", trackingNumber: "TBA934857201", status: "In transit", eta: "Feb 24",
      lastUpdated: "5 min ago", health: "good", progress: 60,
      events: [
        { status: "Out for delivery", location: "Columbus, OH", timestamp: "Feb 24, 6:30 AM", timestampMs: 1708782600000, active: true },
        { status: "Arrived at delivery facility", location: "Columbus, OH", timestamp: "Feb 23, 11:00 PM", timestampMs: 1708755600000 },
        { status: "Shipped", location: "Akron, OH", timestamp: "Feb 22, 2:00 PM", timestampMs: 1708639200000 },
      ],
    },
    emails: [
      {
        id: eid(), orderId: "MKT-2024-042", from: "System", fromRole: "system", fromInitials: "SY", fromColor: "bg-purple-100 text-purple-700",
        to: "Dana Rivera", subject: "Amazon order placed - MKT-2024-042",
        body: "Amazon Business order placed for James Chen's request:\n\n- 2x WD-40 6-pack - $49.98\n- 3x Nitrile Gloves - $44.97\n- 2x Digital Caliper - $59.98\n- 4x Shop Towels - $187.08\n\nTotal: $342.01\nEstimated delivery: Feb 24",
        timestamp: "Feb 21, 3:00 PM", timestampMs: 1708556400000, classification: "general",
        aiNote: "Cart auto-built from engineer's request. Order placed after Dana approved.",
      },
    ],
    stageHistory: [
      { stage: "request", enteredAt: "Feb 20", enteredAtMs: 1708473600000, exitedAt: "Feb 20", exitedAtMs: 1708480800000, duration: "2 hours", assignedTo: "Dana" },
      { stage: "approval", enteredAt: "Feb 20", enteredAtMs: 1708480800000, exitedAt: "Feb 21", exitedAtMs: 1708549200000, duration: "1 day", assignedTo: "Dana" },
      { stage: "cart_created", enteredAt: "Feb 21", enteredAtMs: 1708549200000, exitedAt: "Feb 21", exitedAtMs: 1708556400000, duration: "2 hours", assignedTo: "System" },
      { stage: "ordered", enteredAt: "Feb 21", enteredAtMs: 1708556400000, exitedAt: "Feb 22", exitedAtMs: 1708639200000, duration: "1 day", assignedTo: "Amazon" },
      { stage: "shipped", enteredAt: "Feb 22", enteredAtMs: 1708639200000, assignedTo: "System" },
    ],
    documents: [],
    createdAt: "Feb 20, 2026", createdAtMs: 1708473600000, updatedAt: "Feb 24, 2026", updatedAtMs: 1708782600000,
  },

  {
    id: "MKT-2024-039", type: "marketplace", vendor: "McMaster-Carr",
    items: "Viton O-rings assortment", quantity: "1 kit", amount: "$189", amountNum: 189,
    stage: "delivered", assignedTo: "-", assignedRole: "done", timeInStage: "-",
    overdue: false, neededBy: "Feb 18", neededByMs: 1708243200000, eta: "Feb 16", atRisk: false,
    requestedBy: "James Chen", requestedByRole: "engineer", project: "CNC maintenance",
    cartItems: [
      { id: "c5", marketplace: "mcmaster", url: "#", title: "Viton O-Ring Assortment, 382 pcs (Metric)", quantity: 1, unitPrice: 159.99, totalPrice: 159.99 },
      { id: "c6", marketplace: "mcmaster", url: "#", title: "O-Ring Pick Set, 4-piece", quantity: 1, unitPrice: 28.99, totalPrice: 28.99 },
    ],
    tracking: {
      carrier: "UPS", trackingNumber: "1Z999AA10394857624", status: "Delivered", eta: "Feb 16",
      lastUpdated: "Feb 16", health: "good", progress: 100,
      events: [
        { status: "Delivered", location: "Columbus, OH", timestamp: "Feb 16, 1:30 PM", timestampMs: 1708114200000, active: true },
      ],
    },
    emails: [],
    stageHistory: [
      { stage: "request", enteredAt: "Feb 10", enteredAtMs: 1707580800000, exitedAt: "Feb 10", exitedAtMs: 1707584400000, duration: "1 hour", assignedTo: "Dana" },
      { stage: "approval", enteredAt: "Feb 10", enteredAtMs: 1707584400000, exitedAt: "Feb 11", exitedAtMs: 1707667200000, duration: "1 day", assignedTo: "Dana" },
      { stage: "ordered", enteredAt: "Feb 11", enteredAtMs: 1707667200000, exitedAt: "Feb 13", exitedAtMs: 1707840000000, duration: "2 days", assignedTo: "McMaster" },
      { stage: "shipped", enteredAt: "Feb 13", enteredAtMs: 1707840000000, exitedAt: "Feb 16", exitedAtMs: 1708114200000, duration: "3 days", assignedTo: "System" },
      { stage: "delivered", enteredAt: "Feb 16", enteredAtMs: 1708114200000, assignedTo: "-" },
    ],
    documents: [],
    createdAt: "Feb 10, 2026", createdAtMs: 1707580800000, updatedAt: "Feb 16, 2026", updatedAtMs: 1708114200000,
  },

  {
    id: "MKT-2024-044", type: "marketplace", vendor: "Amazon Business",
    items: "Carbide drill bit set", quantity: "3 sets", amount: "$450", amountNum: 450,
    stage: "shipped", assignedTo: "System", assignedRole: "system", timeInStage: "3d",
    overdue: false, neededBy: "Feb 22", neededByMs: 1708588800000, eta: "Feb 25", atRisk: true,
    requestedBy: "Alex Wu", requestedByRole: "engineer", project: "Production Line A",
    cartItems: [
      { id: "c7", marketplace: "amazon", url: "#", title: "Accusize 115-pc Cobalt Drill Bit Set (1/16\"-1/2\")", quantity: 3, unitPrice: 149.99, totalPrice: 449.97 },
    ],
    tracking: {
      carrier: "UPS", trackingNumber: "1Z999AA10394857623", status: "In transit - delayed", eta: "Feb 25",
      lastUpdated: "1 hr ago", health: "danger", progress: 40,
      events: [
        { status: "In transit - weather delay", location: "Salt Lake City, UT", timestamp: "Feb 21, 6:00 PM", timestampMs: 1708563600000, active: true },
        { status: "Departed facility", location: "Ontario, CA", timestamp: "Feb 20, 2:00 AM", timestampMs: 1708419600000 },
        { status: "Shipped", location: "Los Angeles, CA", timestamp: "Feb 19, 10:00 AM", timestampMs: 1708362000000 },
      ],
    },
    emails: [
      {
        id: eid(), orderId: "MKT-2024-044", from: "System", fromRole: "system", fromInitials: "SY", fromColor: "bg-purple-100 text-purple-700",
        to: "Dana Rivera", subject: "Delay Alert - MKT-2024-044",
        body: "Shipment for MKT-2024-044 (Carbide drill bit set) is delayed.\n\nOriginal ETA: Feb 22\nNew ETA: Feb 25\nReason: Weather delay in Salt Lake City\n\nThis order is now AT RISK - needed by Feb 22.\n\nAlex Wu has been notified.",
        timestamp: "Feb 21, 7:00 PM", timestampMs: 1708567200000, classification: "delay",
        aiNote: "AI detected delay from UPS tracking. Auto-notified requestor via Slack.",
      },
    ],
    stageHistory: [
      { stage: "request", enteredAt: "Feb 15", enteredAtMs: 1707984000000, exitedAt: "Feb 15", exitedAtMs: 1707991200000, duration: "2 hours", assignedTo: "Dana" },
      { stage: "approval", enteredAt: "Feb 15", enteredAtMs: 1707991200000, exitedAt: "Feb 16", exitedAtMs: 1708074000000, duration: "1 day", assignedTo: "Dana" },
      { stage: "ordered", enteredAt: "Feb 16", enteredAtMs: 1708074000000, exitedAt: "Feb 19", exitedAtMs: 1708362000000, duration: "3 days", assignedTo: "Amazon" },
      { stage: "shipped", enteredAt: "Feb 19", enteredAtMs: 1708362000000, assignedTo: "System" },
    ],
    documents: [],
    createdAt: "Feb 15, 2026", createdAtMs: 1707984000000, updatedAt: "Feb 21, 2026", updatedAtMs: 1708567200000,
  },

  {
    id: "PO-2024-1865", type: "vendor", vendor: "Allied Machine & Tool", vendorContact: "Steve Kowalski", vendorEmail: "s.kowalski@alliedmachine.com",
    items: "Carbide end mills, 4-flute, 1/2\" dia", specs: "AlTiN coated, 4-flute, 1/2\" x 1\" LOC, for steel",
    quantity: "20 pieces", amount: "$1,480", amountNum: 1480,
    stage: "po_created", assignedTo: "Vendor", assignedRole: "vendor", timeInStage: "3d",
    overdue: false, neededBy: "Mar 20", neededByMs: 1710921600000, eta: "-", atRisk: false,
    requestedBy: "Maria Lopez", requestedByRole: "engineer", project: "Production Line A",
    emails: [
      {
        id: eid(), orderId: "PO-2024-1865", from: "Dana Rivera (You)", fromRole: "sc", fromInitials: "DR", fromColor: "bg-emerald-100 text-emerald-700",
        to: "Steve Kowalski (Allied Machine)", subject: "PO-2024-1865 - Carbide End Mills",
        body: "Hi Steve,\n\nPlease find the attached PO for 20 carbide end mills per our agreed quote.\n\nCould you confirm receipt and expected ship date?\n\nThanks,\nDana",
        timestamp: "Feb 6, 11:00 AM", timestampMs: 1707238800000, classification: "po",
        isDocument: true, documentName: "PO-2024-1865.pdf", documentDetail: "20 carbide end mills - $1,480 - Net 30",
      },
    ],
    stageHistory: [
      { stage: "request", enteredAt: "Feb 2", enteredAtMs: 1706896800000, exitedAt: "Feb 3", exitedAtMs: 1706976000000, duration: "1 day", assignedTo: "Dana" },
      { stage: "quoting", enteredAt: "Feb 3", enteredAtMs: 1706976000000, exitedAt: "Feb 6", exitedAtMs: 1707238800000, duration: "3 days", assignedTo: "Allied Machine" },
      { stage: "po_created", enteredAt: "Feb 6", enteredAtMs: 1707238800000, assignedTo: "Allied Machine" },
    ],
    documents: [
      { name: "Quote_AlliedMachine_Feb5.pdf", type: "Quote", date: "Feb 5", color: "text-amber-500" },
      { name: "PO-2024-1865.pdf", type: "Purchase Order", date: "Feb 6", color: "text-purple-500" },
    ],
    createdAt: "Feb 2, 2026", createdAtMs: 1706896800000, updatedAt: "Feb 6, 2026", updatedAtMs: 1707238800000,
  },
];

// ── Seed Tasks ──────────────────────────────────────────────────────────────

export const seedTasks: Task[] = [
  {
    id: "t1", title: "Review quote from Misumi - linear guide rail", subtitle: "PO-2024-1861 · $500 · At risk - lead time exceeds need date",
    orderId: "PO-2024-1861", assignedTo: "Dana", assignedRole: "sc",
    createdAt: "Feb 7", createdAtMs: 1707327000000, priority: "urgent", overdue: true, status: "pending", type: "review_quote",
  },
  {
    id: "t2", title: "Follow up - Allied Machine hasn't acknowledged PO", subtitle: "PO-2024-1865 · Carbide end mills · Sent 3 days ago, no response",
    orderId: "PO-2024-1865", assignedTo: "Dana", assignedRole: "sc",
    createdAt: "Feb 9", createdAtMs: 1707480000000, priority: "warning", overdue: false, status: "pending", type: "follow_up",
  },
  {
    id: "t3", title: "Delay alert - Drill bit set won't arrive on time", subtitle: "MKT-2024-044 · Amazon · New ETA Feb 25, needed Feb 22",
    orderId: "MKT-2024-044", assignedTo: "Dana", assignedRole: "sc",
    createdAt: "Feb 21", createdAtMs: 1708567200000, priority: "urgent", overdue: true, status: "pending", type: "delay_alert",
  },
  {
    id: "t4", title: "Reply to Parker - asking about cylinder bore size", subtitle: "PO-2024-1852 · Vendor needs bore confirmation (2\" vs 2.5\")",
    orderId: "PO-2024-1852", assignedTo: "Maria Lopez", assignedRole: "engineer",
    createdAt: "Feb 5", createdAtMs: 1707149700000, priority: "warning", overdue: false, status: "pending", type: "reply_vendor",
  },
  {
    id: "t5", title: "Confirm receipt - Safety supplies from Grainger", subtitle: "PO-2024-1839 · Delivered Feb 17 · Check packaging integrity",
    orderId: "PO-2024-1839", assignedTo: "James Chen", assignedRole: "engineer",
    createdAt: "Feb 17", createdAtMs: 1708191000000, priority: "normal", overdue: false, status: "pending", type: "confirm_receipt",
  },
  {
    id: "t6", title: "Review and approve invoice - Rexroth ball screw assemblies", subtitle: "PO-2024-1855 · $4,200 · Net 45 · Due Mar 25",
    orderId: "PO-2024-1855", assignedTo: "Sarah Kim", assignedRole: "finance",
    createdAt: "Feb 8", createdAtMs: 1707397200000, priority: "normal", overdue: false, status: "pending", type: "review_invoice",
  },
];

// ── Seed Notifications ──────────────────────────────────────────────────────

export const seedNotifications: Notification[] = [
  { id: "n1", title: "Delay detected - MKT-2024-044", body: "Drill bit set delayed. New ETA Feb 25 (was Feb 22). Alex Wu notified.", orderId: "MKT-2024-044", type: "alert", read: false, timestamp: "2h ago", timestampMs: 1708567200000, forRole: "sc" },
  { id: "n2", title: "Technical question from Parker", body: "Rachel Adams is asking about cylinder bore size - routed to Maria Lopez.", orderId: "PO-2024-1852", type: "message", read: false, timestamp: "3h ago", timestampMs: 1707149700000, forRole: "sc" },
  { id: "n3", title: "AI: Quote analysis for Misumi parts", body: "Misumi quoted $500, 4-week lead. This will miss the Feb 28 deadline. Rush option available for +$50.", orderId: "PO-2024-1861", type: "ai", read: false, timestamp: "Yesterday", timestampMs: 1707327000000, forRole: "sc" },
  { id: "n4", title: "Allied Machine - no response to PO", body: "PO-2024-1865 sent 3 days ago, vendor hasn't acknowledged. Auto follow-up scheduled.", orderId: "PO-2024-1865", type: "alert", read: false, timestamp: "Today", timestampMs: 1707480000000, forRole: "sc" },
  { id: "n5", title: "Shipment update - Hex Bolts", body: "PO-2024-1847 in transit via FedEx. Currently in Columbus hub. ETA Feb 22.", orderId: "PO-2024-1847", type: "update", read: true, timestamp: "4h ago", timestampMs: 1708454200000, forRole: "all" },
  { id: "n6", title: "Vendor question - reply needed", body: "Parker is asking about bore size for seal kit order. Please reply.", orderId: "PO-2024-1852", type: "task", read: false, timestamp: "3h ago", timestampMs: 1707149700000, forRole: "engineer" },
  { id: "n7", title: "Invoice ready for review", body: "Rexroth submitted invoice REX-2024-5521 for $4,200. PO match confirmed.", orderId: "PO-2024-1855", type: "task", read: false, timestamp: "1d ago", timestampMs: 1707397200000, forRole: "finance" },
];

// ── Seed Email Templates ────────────────────────────────────────────────────

export const seedTemplates: EmailTemplate[] = [
  {
    id: "tpl1", name: "Request for Quote (RFQ)", type: "rfq",
    subject: "RFQ - {product} ({quantity})",
    body: "Hi {vendor_contact},\n\nWe'd like to get a quote for the following:\n\n- Product: {product}\n- Specifications: {specs}\n- Quantity: {quantity}\n- Delivery needed by: {needed_by}\n- Ship to: Apex Manufacturing, 4500 Industrial Blvd, Columbus OH 43228\n\nCould you send over pricing and lead time?\n\nBest,\n{user_name}\nSupply Chain, Apex Manufacturing",
    variables: ["vendor_contact", "product", "specs", "quantity", "needed_by", "user_name"],
  },
  {
    id: "tpl2", name: "Purchase Order", type: "po",
    subject: "{po_number} - {product}",
    body: "Hi {vendor_contact},\n\nPlease find the attached purchase order {po_number}.\n\nOrder Details:\n- Item: {product}\n- Quantity: {quantity}\n- Total: {amount}\n- Terms: {payment_terms}\n\nPlease confirm receipt and expected ship date.\n\nThank you,\n{user_name}\nApex Manufacturing",
    variables: ["vendor_contact", "po_number", "product", "quantity", "amount", "payment_terms", "user_name"],
  },
  {
    id: "tpl3", name: "Quote Acceptance", type: "quote_acceptance",
    subject: "Quote Accepted - {product}",
    body: "Hi {vendor_contact},\n\nThank you for your quote on {product}. We're happy to accept the pricing of {amount} with the {lead_time} lead time.\n\nWe'll issue a formal PO shortly. Please hold the quoted pricing.\n\nBest,\n{user_name}\nApex Manufacturing",
    variables: ["vendor_contact", "product", "amount", "lead_time", "user_name"],
  },
  {
    id: "tpl4", name: "Invoice Acknowledgment", type: "invoice",
    subject: "Invoice Received - {invoice_number}",
    body: "Hi {vendor_contact},\n\nWe've received invoice {invoice_number} for PO {po_number}.\n\nAmount: {amount}\nTerms: {payment_terms}\n\nOur finance team will review and process payment per the agreed terms. Please allow 2-3 business days for processing.\n\nBest,\n{user_name}\nApex Manufacturing",
    variables: ["vendor_contact", "invoice_number", "po_number", "amount", "payment_terms", "user_name"],
  },
  {
    id: "tpl5", name: "Shipping Follow-up", type: "shipping",
    subject: "Shipping status - {po_number}",
    body: "Hi {vendor_contact},\n\nJust checking in on PO {po_number}. Could you provide a shipping update and tracking number?\n\nWe need this delivered by {needed_by}.\n\nThanks,\n{user_name}\nApex Manufacturing",
    variables: ["vendor_contact", "po_number", "needed_by", "user_name"],
  },
  {
    id: "tpl6", name: "Payment Confirmation", type: "payment",
    subject: "Payment processed - {invoice_number}",
    body: "Hi {vendor_contact},\n\nPayment of {amount} for invoice {invoice_number} (PO {po_number}) has been processed via {payment_method}.\n\nPlease confirm receipt.\n\nBest,\n{user_name}\nApex Manufacturing",
    variables: ["vendor_contact", "invoice_number", "po_number", "amount", "payment_method", "user_name"],
  },
  {
    id: "tpl7", name: "PO Acknowledgment Follow-up", type: "follow_up",
    subject: "Following up - {po_number}",
    body: "Hi {vendor_contact},\n\nI wanted to follow up regarding PO {po_number} sent on {po_date}. We haven't received an acknowledgment yet.\n\nCould you please confirm receipt and provide an expected ship date?\n\nThanks,\n{user_name}\nApex Manufacturing",
    variables: ["vendor_contact", "po_number", "po_date", "user_name"],
  },
  {
    id: "tpl8", name: "Delivery Confirmation", type: "receipt",
    subject: "Delivery received - {po_number}",
    body: "Hi {vendor_contact},\n\nWe've received the shipment for PO {po_number}. Our team is inspecting the goods.\n\nWe'll notify you if there are any discrepancies. Otherwise, consider this delivery confirmed.\n\nThank you for the prompt fulfillment.\n\nBest,\n{user_name}\nApex Manufacturing",
    variables: ["vendor_contact", "po_number", "user_name"],
  },
];
