"use client";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type {
  Order, Task, Notification, Vendor, EmailTemplate, EmailMessage,
  Role, Stage, VendorStage, MarketplaceStage, OrderType, CartItem,
} from "./types";
import { vendorStages, marketplaceStages } from "./types";
import {
  seedOrders, seedTasks, seedNotifications, seedVendors, seedTemplates,
} from "./seed-data";

// ── Store State ─────────────────────────────────────────────────────────────

interface AppState {
  // Data
  orders: Order[];
  tasks: Task[];
  notifications: Notification[];
  vendors: Vendor[];
  templates: EmailTemplate[];

  // UI state
  role: Role;
  searchQuery: string;
  orderTypeFilter: "all" | "vendor" | "marketplace";

  // Actions – Role
  setRole: (role: Role) => void;

  // Actions – Orders
  getOrder: (id: string) => Order | undefined;
  advanceStage: (orderId: string) => void;
  addOrder: (order: Order) => void;
  updateOrder: (orderId: string, updates: Partial<Order>) => void;

  // Actions – Tasks
  completeTask: (taskId: string) => void;
  addTask: (task: Task) => void;

  // Actions – Notifications
  markNotificationRead: (id: string) => void;
  markAllNotificationsRead: () => void;
  addNotification: (n: Notification) => void;
  getUnreadCount: (role: Role) => number;

  // Actions – Email
  addEmail: (orderId: string, email: EmailMessage) => void;

  // Actions – Documents
  addDocument: (orderId: string, doc: { name: string; type: string; date: string; color: string }) => void;

  // Actions – Vendors
  addVendor: (vendor: Vendor) => void;
  updateVendor: (vendorId: string, updates: Partial<Vendor>) => void;

  // Actions – Templates
  addTemplate: (template: EmailTemplate) => void;

  // Actions – Search / Filter
  setSearchQuery: (q: string) => void;
  setOrderTypeFilter: (f: "all" | "vendor" | "marketplace") => void;

  // Actions – Reset
  resetToSeed: () => void;

  // Computed helpers
  getFilteredOrders: () => Order[];
  getOrdersByStage: (stage: Stage) => Order[];
  getTasksForRole: (role: Role) => Task[];
  getNotificationsForRole: (role: Role) => Notification[];
  getActiveOrders: () => Order[];
  getAtRiskOrders: () => Order[];
  getShippedOrders: () => Order[];
}

// ── Next stage mapping ──────────────────────────────────────────────────────

function getNextStage(order: Order): Stage | null {
  const stages = order.type === "vendor" ? vendorStages : marketplaceStages;
  const idx = stages.indexOf(order.stage as any);
  if (idx === -1 || idx === stages.length - 1) return null;
  return stages[idx + 1] as Stage;
}

function getStageAssignment(stage: Stage, orderType: OrderType): { assignedTo: string; assignedRole: string } {
  if (orderType === "vendor") {
    switch (stage) {
      case "request": return { assignedTo: "Dana", assignedRole: "sc" };
      case "quoting": return { assignedTo: "Vendor", assignedRole: "vendor" };
      case "po_created": return { assignedTo: "Vendor", assignedRole: "vendor" };
      case "invoicing": return { assignedTo: "Finance", assignedRole: "finance" };
      case "payment": return { assignedTo: "Finance", assignedRole: "finance" };
      case "shipped": return { assignedTo: "System", assignedRole: "system" };
      case "delivered": return { assignedTo: "-", assignedRole: "done" };
      default: return { assignedTo: "Dana", assignedRole: "sc" };
    }
  } else {
    switch (stage) {
      case "request": return { assignedTo: "Dana", assignedRole: "sc" };
      case "approval": return { assignedTo: "Dana", assignedRole: "sc" };
      case "cart_created": return { assignedTo: "System", assignedRole: "system" };
      case "ordered": return { assignedTo: "System", assignedRole: "system" };
      case "shipped": return { assignedTo: "System", assignedRole: "system" };
      case "delivered": return { assignedTo: "-", assignedRole: "done" };
      default: return { assignedTo: "Dana", assignedRole: "sc" };
    }
  }
}

// ── ID generation ───────────────────────────────────────────────────────────

let idCounter = 1000;
const genId = (prefix: string) => `${prefix}-${idCounter++}`;

// ── Store ───────────────────────────────────────────────────────────────────

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Initial data
      orders: seedOrders,
      tasks: seedTasks,
      notifications: seedNotifications,
      vendors: seedVendors,
      templates: seedTemplates,

      // UI state
      role: "sc" as Role,
      searchQuery: "",
      orderTypeFilter: "all" as const,

      // ── Role ──
      setRole: (role) => set({ role }),

      // ── Orders ──
      getOrder: (id) => get().orders.find((o) => o.id === id),

      advanceStage: (orderId) =>
        set((state) => {
          const order = state.orders.find((o) => o.id === orderId);
          if (!order) return state;

          const nextStage = getNextStage(order);
          if (!nextStage) return state;

          const now = new Date();
          const nowStr = now.toLocaleDateString("en-US", { month: "short", day: "numeric" });
          const nowMs = now.getTime();
          const assignment = getStageAssignment(nextStage, order.type);

          // Close current stage in history
          const updatedHistory = order.stageHistory.map((h, i) =>
            i === order.stageHistory.length - 1
              ? { ...h, exitedAt: nowStr, exitedAtMs: nowMs }
              : h
          );

          // Add new stage
          updatedHistory.push({
            stage: nextStage,
            enteredAt: nowStr,
            enteredAtMs: nowMs,
            assignedTo: assignment.assignedTo,
          });

          const updatedOrders = state.orders.map((o) =>
            o.id === orderId
              ? {
                  ...o,
                  stage: nextStage,
                  assignedTo: assignment.assignedTo,
                  assignedRole: assignment.assignedRole,
                  timeInStage: "Just now",
                  overdue: false,
                  stageHistory: updatedHistory,
                  updatedAt: nowStr,
                  updatedAtMs: nowMs,
                }
              : o
          );

          // Auto-generate notification
          const newNotification: Notification = {
            id: genId("n"),
            title: `${orderId} moved to ${nextStage.replace("_", " ")}`,
            body: `Order ${orderId} has been advanced to ${nextStage.replace("_", " ").toUpperCase()}.`,
            orderId,
            type: "update",
            read: false,
            timestamp: "Just now",
            timestampMs: nowMs,
            forRole: "all",
          };

          return {
            orders: updatedOrders,
            notifications: [newNotification, ...state.notifications],
          };
        }),

      addOrder: (order) =>
        set((state) => ({
          orders: [order, ...state.orders],
          notifications: [
            {
              id: genId("n"),
              title: `New order created - ${order.id}`,
              body: `${order.items} for ${order.project}`,
              orderId: order.id,
              type: "update",
              read: false,
              timestamp: "Just now",
              timestampMs: Date.now(),
              forRole: "all",
            },
            ...state.notifications,
          ],
        })),

      updateOrder: (orderId, updates) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId ? { ...o, ...updates, updatedAtMs: Date.now() } : o
          ),
        })),

      // ── Tasks ──
      completeTask: (taskId) =>
        set((state) => ({
          tasks: state.tasks.map((t) =>
            t.id === taskId
              ? { ...t, status: "completed" as const, completedAt: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" }) }
              : t
          ),
        })),

      addTask: (task) =>
        set((state) => ({ tasks: [task, ...state.tasks] })),

      // ── Notifications ──
      markNotificationRead: (id) =>
        set((state) => ({
          notifications: state.notifications.map((n) =>
            n.id === id ? { ...n, read: true } : n
          ),
        })),

      markAllNotificationsRead: () =>
        set((state) => ({
          notifications: state.notifications.map((n) => ({
            ...n,
            read: state.role === "sc" || n.forRole === state.role || n.forRole === "all"
              ? true
              : n.read,
          })),
        })),

      addNotification: (n) =>
        set((state) => ({ notifications: [n, ...state.notifications] })),

      getUnreadCount: (role) => {
        return get().notifications.filter(
          (n) => !n.read && (n.forRole === role || n.forRole === "all")
        ).length;
      },

      // ── Email ──
      addEmail: (orderId, email) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId
              ? { ...o, emails: [...o.emails, email], updatedAtMs: Date.now() }
              : o
          ),
        })),

      // ── Documents ──
      addDocument: (orderId, doc) =>
        set((state) => ({
          orders: state.orders.map((o) =>
            o.id === orderId
              ? { ...o, documents: [...(o.documents || []), doc], updatedAtMs: Date.now() }
              : o
          ),
        })),

      // ── Vendors ──
      addVendor: (vendor) =>
        set((state) => ({ vendors: [vendor, ...state.vendors] })),
      updateVendor: (vendorId, updates) =>
        set((state) => ({
          vendors: state.vendors.map((v) =>
            v.id === vendorId ? { ...v, ...updates } : v
          ),
        })),

      // ── Templates ──
      addTemplate: (template) =>
        set((state) => ({ templates: [...state.templates, template] })),

      // ── Search / Filter ──
      setSearchQuery: (q) => set({ searchQuery: q }),
      setOrderTypeFilter: (f) => set({ orderTypeFilter: f }),

      // ── Reset ──
      resetToSeed: () =>
        set({
          orders: seedOrders,
          tasks: seedTasks,
          notifications: seedNotifications,
          vendors: seedVendors,
          templates: seedTemplates,
          searchQuery: "",
          orderTypeFilter: "all",
        }),

      // ── Computed helpers ──
      getFilteredOrders: () => {
        const { orders, searchQuery, orderTypeFilter } = get();
        let filtered = orders;

        if (orderTypeFilter !== "all") {
          filtered = filtered.filter((o) => o.type === orderTypeFilter);
        }

        if (searchQuery) {
          const q = searchQuery.toLowerCase();
          filtered = filtered.filter(
            (o) =>
              o.id.toLowerCase().includes(q) ||
              o.vendor.toLowerCase().includes(q) ||
              o.items.toLowerCase().includes(q) ||
              o.project.toLowerCase().includes(q) ||
              o.requestedBy.toLowerCase().includes(q)
          );
        }

        return filtered;
      },

      getOrdersByStage: (stage) =>
        get().orders.filter((o) => o.stage === stage),

      getTasksForRole: (role) =>
        get().tasks.filter((t) => t.assignedRole === role && t.status === "pending"),

      getNotificationsForRole: (role) =>
        get().notifications.filter((n) => n.forRole === role || n.forRole === "all"),

      getActiveOrders: () =>
        get().orders.filter((o) => o.stage !== "delivered"),

      getAtRiskOrders: () =>
        get().orders.filter((o) => o.atRisk),

      getShippedOrders: () =>
        get().orders.filter((o) => o.stage === "shipped"),
    }),
    {
      name: "valued-ai-store",
      // Only persist data, not functions or UI state
      partialize: (state) => ({
        orders: state.orders,
        tasks: state.tasks,
        notifications: state.notifications,
        vendors: state.vendors,
        templates: state.templates,
      }),
      skipHydration: true,
    }
  )
);

// ── Helper: Generate new order ID ───────────────────────────────────────────

export function generateOrderId(type: OrderType): string {
  const prefix = type === "vendor" ? "PO" : "MKT";
  const num = 2024_0000 + Math.floor(Math.random() * 9999);
  return `${prefix}-${num}`;
}

// ── Helper: Create a new order from form data ───────────────────────────────

export function createOrderFromForm(data: {
  type: OrderType;
  items: string;
  specs?: string;
  quantity: string;
  budget: string;
  neededBy: string;
  project: string;
  vendor?: string;
  notes?: string;
  requestedBy: string;
  requestedByRole: Role;
  cartItems?: CartItem[];
}): Order {
  const id = generateOrderId(data.type);
  const now = new Date();
  const nowStr = now.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  const nowMs = now.getTime();

  return {
    id,
    type: data.type,
    vendor: data.vendor || (data.type === "marketplace" ? "Amazon Business" : "TBD"),
    items: data.items,
    specs: data.specs,
    quantity: data.quantity,
    amount: data.budget,
    amountNum: parseFloat(data.budget.replace(/[^0-9.]/g, "")) || 0,
    stage: "request" as Stage,
    assignedTo: "Dana",
    assignedRole: "sc",
    timeInStage: "Just now",
    overdue: false,
    neededBy: data.neededBy,
    neededByMs: new Date(data.neededBy).getTime() || nowMs + 30 * 24 * 60 * 60 * 1000,
    eta: "-",
    atRisk: false,
    requestedBy: data.requestedBy,
    requestedByRole: data.requestedByRole,
    project: data.project,
    notes: data.notes,
    cartItems: data.cartItems,
    emails: [
      {
        id: `email-new-${id}`,
        orderId: id,
        from: data.requestedBy,
        fromRole: data.requestedByRole === "engineer" ? "engineer" : "sc",
        fromInitials: data.requestedBy.split(" ").map(w => w[0]).join(""),
        fromColor: data.requestedByRole === "engineer" ? "bg-blue-100 text-blue-700" : "bg-emerald-100 text-emerald-700",
        to: "Dana Rivera",
        subject: `New request: ${data.items}`,
        body: `New purchase request submitted.\n\nItem: ${data.items}\nQuantity: ${data.quantity}\nBudget: ${data.budget}\nNeeded by: ${data.neededBy}\nProject: ${data.project}${data.notes ? `\n\nNotes: ${data.notes}` : ""}`,
        timestamp: nowStr,
        timestampMs: nowMs,
        classification: "general" as const,
      },
    ],
    stageHistory: [
      {
        stage: "request" as Stage,
        enteredAt: nowStr,
        enteredAtMs: nowMs,
        assignedTo: "Dana",
      },
    ],
    documents: [],
    createdAt: nowStr,
    createdAtMs: nowMs,
    updatedAt: nowStr,
    updatedAtMs: nowMs,
  };
}
