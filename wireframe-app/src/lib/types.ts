// ── Core Types ──────────────────────────────────────────────────────────────

export type OrderType = "vendor" | "marketplace";

export type VendorStage =
  | "request"
  | "quoting"
  | "po_created"
  | "invoicing"
  | "payment"
  | "shipped"
  | "delivered";

export type MarketplaceStage =
  | "request"
  | "approval"
  | "cart_created"
  | "ordered"
  | "shipped"
  | "delivered";

export type Stage = VendorStage | MarketplaceStage;

export type Role = "sc" | "engineer" | "finance";

export type Priority = "urgent" | "warning" | "normal";

// ── Email / Communication ───────────────────────────────────────────────────

export interface EmailMessage {
  id: string;
  orderId: string;
  from: string;
  fromRole: "vendor" | "sc" | "engineer" | "finance" | "system" | "ai";
  fromInitials: string;
  fromColor: string;
  to: string;
  subject: string;
  body: string;
  timestamp: string;
  timestampMs: number;
  classification?:
    | "quote"
    | "invoice"
    | "shipping"
    | "question_technical"
    | "question_logistics"
    | "acknowledgment"
    | "delay"
    | "customs"
    | "payment_confirmation"
    | "po"
    | "rfq"
    | "follow_up"
    | "general";
  aiNote?: string;
  isDocument?: boolean;
  documentName?: string;
  documentDetail?: string;
  isQuote?: boolean;
  quoteData?: { price: string; leadTime: string; terms: string };
  attachments?: string[];
}

// ── Cart / Marketplace ──────────────────────────────────────────────────────

export interface CartItem {
  id: string;
  marketplace: "amazon" | "ebay" | "mcmaster" | "other";
  url: string;
  title: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  imageUrl?: string;
  asin?: string;
}

// ── Tracking ────────────────────────────────────────────────────────────────

export interface TrackingEvent {
  status: string;
  location: string;
  timestamp: string;
  timestampMs: number;
  active?: boolean;
}

export interface TrackingInfo {
  carrier: string;
  trackingNumber: string;
  status: string;
  eta: string;
  lastUpdated: string;
  events: TrackingEvent[];
  health: "good" | "warning" | "danger";
  progress: number; // 0-100
  trackingUrl?: string;
}

// ── Orders ──────────────────────────────────────────────────────────────────

export interface StageHistoryEntry {
  stage: Stage;
  enteredAt: string;
  enteredAtMs: number;
  exitedAt?: string;
  exitedAtMs?: number;
  duration?: string;
  assignedTo: string;
}

export interface Order {
  id: string;
  type: OrderType;
  vendor: string;
  vendorContact?: string;
  vendorEmail?: string;
  items: string;
  specs?: string;
  quantity: string;
  amount: string;
  amountNum: number;
  stage: Stage;
  assignedTo: string;
  assignedRole: string;
  timeInStage: string;
  overdue: boolean;
  neededBy: string;
  neededByMs: number;
  eta: string;
  atRisk: boolean;
  requestedBy: string;
  requestedByRole: Role;
  project: string;
  notes?: string;

  // Tracking
  tracking?: TrackingInfo;

  // Marketplace specific
  cartItems?: CartItem[];
  marketplaceOrderId?: string;

  // Communication
  emails: EmailMessage[];

  // Pipeline history
  stageHistory: StageHistoryEntry[];

  // Documents
  documents?: { name: string; type: string; date: string; color: string }[];

  // Timestamps
  createdAt: string;
  createdAtMs: number;
  updatedAt: string;
  updatedAtMs: number;
}

// ── Tasks ────────────────────────────────────────────────────────────────────

export interface Task {
  id: string;
  title: string;
  subtitle: string;
  orderId: string;
  assignedTo: string;
  assignedRole: Role;
  createdAt: string;
  createdAtMs: number;
  completedAt?: string;
  priority: Priority;
  overdue: boolean;
  status: "pending" | "completed";
  type:
    | "review_request"
    | "review_quote"
    | "create_po"
    | "review_invoice"
    | "process_payment"
    | "reply_vendor"
    | "confirm_receipt"
    | "follow_up"
    | "customs"
    | "delay_alert"
    | "approve_marketplace"
    | "place_order"
    | "general";
}

// ── Notifications ───────────────────────────────────────────────────────────

export interface Notification {
  id: string;
  title: string;
  body: string;
  orderId?: string;
  type: "task" | "alert" | "update" | "message" | "ai";
  read: boolean;
  timestamp: string;
  timestampMs: number;
  icon?: string;
  forRole: Role | "all";
}

// ── Vendors ─────────────────────────────────────────────────────────────────

export interface BillingAddress {
  street: string;
  city: string;
  state: string;
  zip: string;
  country: string;
}

export interface VendorContact {
  name: string;
  role: string;
  email: string;
  phone?: string;
}

export interface VendorDocument {
  id: string;
  name: string;
  type: "nda" | "contract" | "w9" | "insurance" | "other";
  uploadedAt: string;
  uploadedAtMs: number;
  size: string;
}

export interface Vendor {
  id: string;
  name: string;
  contact: string;
  email: string;
  phone?: string;
  address?: string;
  category?: string;
  orders: number;
  spent: string;
  spentNum: number;
  status: "active" | "inactive" | "new";
  avgLeadTime?: string;
  rating?: number;
  billingAddress?: BillingAddress;
  taxId?: string;
  contacts?: VendorContact[];
  documents?: VendorDocument[];
  notes?: string;
  website?: string;
  paymentTerms?: string;
}

// ── Templates ───────────────────────────────────────────────────────────────

export interface EmailTemplate {
  id: string;
  name: string;
  type: string;
  subject: string;
  body: string;
  variables: string[];
}

// ── Users ───────────────────────────────────────────────────────────────────

export interface User {
  name: string;
  initials: string;
  role: string;
  email: string;
}

// ── Stage Config ────────────────────────────────────────────────────────────

export const vendorStages: VendorStage[] = [
  "request", "quoting", "po_created", "invoicing", "payment", "shipped", "delivered",
];

export const marketplaceStages: MarketplaceStage[] = [
  "request", "approval", "cart_created", "ordered", "shipped", "delivered",
];

export const stageLabels: Record<string, string> = {
  request: "Request",
  quoting: "Quoting",
  po_created: "PO Created",
  invoicing: "Invoicing",
  payment: "Payment",
  shipped: "Shipped",
  delivered: "Delivered",
  approval: "Approval",
  cart_created: "Cart Created",
  ordered: "Ordered",
};

export const stageColors: Record<string, string> = {
  request: "bg-slate-100 text-slate-600",
  quoting: "bg-amber-50 text-amber-600",
  po_created: "bg-purple-50 text-purple-600",
  invoicing: "bg-indigo-50 text-indigo-600",
  payment: "bg-cyan-50 text-cyan-600",
  shipped: "bg-blue-50 text-blue-600",
  delivered: "bg-emerald-50 text-emerald-600",
  approval: "bg-amber-50 text-amber-600",
  cart_created: "bg-purple-50 text-purple-600",
  ordered: "bg-cyan-50 text-cyan-600",
};

export const users: Record<Role, User> = {
  sc: { name: "Dana Rivera", initials: "D", role: "Supply Chain", email: "dana@apexmfg.com" },
  engineer: { name: "James Chen", initials: "J", role: "Engineer", email: "james@apexmfg.com" },
  finance: { name: "Sarah Kim", initials: "S", role: "Finance", email: "sarah@apexmfg.com" },
};
