# Valued AI — Product Overview

## What Is It

A single dashboard that replaces email, spreadsheets, and manual tracking for manufacturing procurement. Engineers submit requests, vendors communicate, SC team manages orders, finance approves payments — all in one place. No one opens their email client for procurement.

Email becomes a transport layer. The dashboard is the interface.

---

## System Architecture (High Level)

```
┌─────────────────────────────────────────────────────────────────────┐
│                         VALUED AI PLATFORM                          │
│                                                                     │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                      WEB DASHBOARD                            │  │
│  │                                                               │  │
│  │  ┌─────────────┐  ┌─────────────┐  ┌──────────────────────┐   │  │
│  │  │  ENGINEER   │  │  SC / PROC  │  │  FINANCE             │   │  │
│  │  │  VIEW       │  │  VIEW       │  │  VIEW                │   │  │
│  │  │             │  │             │  │                      │   │  │
│  │  │ My Requests │  │ All Orders  │  │ Invoices to approve  │   │  │
│  │  │ My Orders   │  │ Pipeline    │  │ Payment status       │   │  │
│  │  │ Tracking    │  │ Tasks       │  │ Spend analytics      │   │  │
│  │  │             │  │ Vendors     │  │                      │   │  │
│  │  └─────────────┘  └─────────────┘  └──────────────────────┘   │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                              │                                      │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                      CORE ENGINE                              │  │
│  │                                                               │  │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌─────────────┐    │  │
│  │  │ PIPELINE │  │  TASK    │  │   AI     │  │  COMMS      │    │  │
│  │  │ ENGINE   │  │  ENGINE  │  │  ENGINE  │  │  ENGINE     │    │  │
│  │  │          │  │          │  │          │  │             │    │  │
│  │  │ Stages   │  │ Auto-    │  │ Email    │  │ Send/receive│    │  │
│  │  │ Tracking │  │ create   │  │ parsing  │  │ emails via  │    │  │
│  │  │ Timers   │  │ Assign   │  │ Draft    │  │ portal      │    │  │
│  │  │ Routing  │  │ Escalate │  │ Detect   │  │ Templates   │    │  │
│  │  └──────────┘  └──────────┘  └──────────┘  └─────────────┘    │  │
│  └───────────────────────────────────────────────────────────────┘  │
│                              │                                      │
│  ┌───────────────────────────────────────────────────────────────┐  │
│  │                     INTEGRATIONS                              │  │
│  │                                                               │  │
│  │  ┌────────┐ ┌───────┐ ┌─────────┐ ┌────────┐ ┌───────────┐    │  │
│  │  │ EMAIL  │ │ SLACK │ │QUICKBOOK│ │CARRIER │ │MARKETPLACE│    │  │
│  │  │Gmail/  │ │Teams  │ │Xero     │ │FedEx   │ │Amazon     │    │  │
│  │  │Outlook │ │       │ │NetSuite │ │UPS/DHL │ │eBay       │    │  │
│  │  └────────┘ └───────┘ └─────────┘ └────────┘ └───────────┘    │  │
│  └───────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────────┘
```

---

## The Four Engines

### 1. Pipeline Engine

Every order lives in a pipeline. It moves through stages. At every stage, there's an owner and a clock.

**Vendor Order Pipeline:**

```
REQUEST → QUOTING → PO CREATION → INVOICING → PAYMENT → SHIPMENT → TRACKING → DELIVERED
```

**Marketplace Order Pipeline:**

```
REQUEST → APPROVAL → ORDERED → TRACKING → DELIVERED
```

**What the pipeline tracks per order:**

| Field             | Description                                          |
| ----------------- | ---------------------------------------------------- |
| Current Stage     | Where the order is right now                         |
| Assigned To       | Who owns the current stage (person, team, or vendor) |
| Assigned At       | Timestamp when it entered this stage                 |
| Time in Stage     | Live counter — how long it's been here               |
| Needed By Date    | When the requestor needs this                        |
| Expected Delivery | From tracking data — when it'll actually arrive      |
| At Risk?          | Expected delivery > Needed by date = flagged         |
| Stage History     | Full log of every stage transition with timestamps   |

**Pipeline view on dashboard (Kanban-style):**

```
┌──────────┐ ┌──────────┐ ┌──────────┐ ┌───────────┐ ┌──────────┐
│ QUOTING  │ │ PO       │ │ INVOICING│ │ SHIPMENT  │ │DELIVERED │
│          │ │          │ │          │ │           │ │          │
│ PO-1847  │ │ PO-1852  │ │ PO-1861  │ │ PO-1839   │ │ PO-1820  │
│ Apex Stl │ │ Precision│ │ Chen Mfg │ │ Global    │ │ Apex Stl │
│ @Vendor  │ │ @SC Team │ │ @Finance │ │ @Vendor   │ │ Done     │
│ 2d ago   │ │ 4h ago   │ │ 1d ago   │ │ 3d ago    │ │ ✓        │
│          │ │          │ │          │ │           │ │          │
│ MKT-042  │ │          │ │          │ │ MKT-041   │ │ MKT-039  │
│ Amazon   │ │          │ │          │ │ Amazon    │ │ eBay     │
│ @Prisha  │ │          │ │          │ │ @System   │ │ Done     │
│ 1h ago   │ │          │ │          │ │ In transit│ │ ✓        │
└──────────┘ └──────────┘ └──────────┘ └───────────┘ └──────────┘
```

Both vendor orders and marketplace orders appear in the same pipeline view.

---

### 2. Task Engine

The task engine auto-creates tasks at each pipeline transition and assigns them to the right person. It also tracks overdue tasks and escalates.

**How tasks are created:**

```
Pipeline stage changes
        │
        ▼
Task engine checks: who owns this stage?
        │
        ▼
Creates task with:
  - Title (e.g., "Review quote from Apex Steel for PO-1847")
  - Assigned to (person or team)
  - Due date (based on SLA or needed-by date)
  - Priority (normal, urgent if at-risk)
  - Link to the order on dashboard
        │
        ▼
Notifications sent:
  - Slack/Teams message with task details
  - Dashboard shows in "Action Needed" section
        │
        ▼
Timer starts. If not completed within SLA:
  - Reminder at 80% of SLA
  - Escalation at 100% of SLA (notify manager or next person)
```

**Task types per stage:**

| Stage Transition             | Task Created               | Assigned To   |
| ---------------------------- | -------------------------- | ------------- |
| Request submitted            | Review and approve request | SC Team       |
| Vendor replies with question | Reply to vendor question   | Engineer      |
| Vendor sends quote           | Review quote               | SC Team       |
| Quote approved               | Create and send PO         | System + SC   |
| Vendor sends invoice         | Review and approve invoice | Finance       |
| Invoice approved             | Process payment            | Finance       |
| Order shipped                | —                          | System tracks |
| Customs needed               | Handle customs clearance   | SC Team       |
| Delay detected               | ALERT: Order delayed       | SC + Engineer |
| Order delivered              | Confirm receipt            | Engineer      |
| Marketplace req submitted    | Review and approve order   | SC / Prisha   |

**Special tasks (event-driven):**

- Vendor mentions "customs" or "clearance" in email → task auto-created for SC
- Tracking shows delay beyond needed-by date → alert task for SC + requestor
- Vendor hasn't responded in X days → follow-up task for SC
- Invoice doesn't match PO amount → review task for Finance

---

### 3. AI Engine

The AI layer sits on top of everything and handles detection, drafting, and parsing.

**What the AI does:**

```
INCOMING EMAIL FROM VENDOR
        │
        ▼
AI classifies the email:
  ┌─────────────────────────────────────┐
  │ What type of email is this?         │
  │                                     │
  │  □ Quote / pricing                  │
  │  □ Invoice                          │
  │  □ Shipping confirmation / tracking │
  │  □ Question (technical)             │
  │  □ Question (logistics)             │
  │  □ General acknowledgment           │
  │  □ Delay notification               │
  │  □ Customs / compliance             │
  └─────────────────────────────────────┘
        │
        ▼
Based on classification:
  - Quote → Parse price, lead time, terms → show on dashboard → assign to SC
  - Invoice → Parse line items, total, payment terms → match to PO → assign to Finance
  - Shipping → Extract tracking number, carrier → start tracking → update pipeline
  - Technical Q → Route to engineer → create reply task
  - Delay → Update expected delivery → check against needed-by → alert if at risk
  - Customs → Create customs task → assign to SC
```

**AI email drafting:**

```
User clicks "Reply" on dashboard
        │
        ▼
AI generates draft based on:
  - Email template (if one matches)
  - Conversation history
  - Order context (PO details, specs, etc.)
  - Tone matching (formal/informal based on past emails)
        │
        ▼
User reviews draft on dashboard
        │
        ▼
User edits if needed → clicks Send
        │
        ▼
System sends email to vendor
(from the user's email address or company procurement email)
```

**AI PO generation:**

```
SC clicks "Create PO" on a quote
        │
        ▼
AI generates PO using:
  - Company PO template
  - Vendor details (from approved vendor list)
  - Line items from the quote
  - Standard terms & conditions
  - Auto-generated PO number
        │
        ▼
SC reviews draft PO on dashboard
        │
        ▼
SC approves → PO sent to vendor + added to QuickBooks
```

---

### 4. Comms Engine

All vendor communication flows through the system. Email is the transport, dashboard is the interface.

**Outbound (user → vendor):**

```
User composes on dashboard (or AI drafts)
        │
        ▼
System sends email via:
  - Connected email account (Gmail/Outlook API)
  - OR company procurement email (procurement@company.com)
        │
        ▼
Email logged on the order's timeline
(everyone with access can see the full conversation)
```

**Inbound (vendor → user):**

```
Vendor sends email
        │
        ▼
System receives via email integration
        │
        ▼
AI matches to existing order (by PO number, subject, vendor, thread)
        │
        ▼
Email appears on the order's timeline on dashboard
        │
        ▼
AI classifies and creates appropriate task
        │
        ▼
Assigned person gets Slack notification
```

**Email Templates (user-managed):**

| Template Name        | Used For                     | Variables                         |
| -------------------- | ---------------------------- | --------------------------------- |
| Request for Quote    | Initial outreach to vendor   | {product}, {specs}, {qty}, {date} |
| Purchase Order       | Sending PO to vendor         | {po_number}, {items}, {terms}     |
| Shipping Follow-up   | Asking vendor for tracking   | {po_number}, {expected_date}      |
| Payment Confirmation | Confirming payment to vendor | {invoice_number}, {amount}        |
| General Follow-up    | Chasing vendor for response  | {days_waiting}, {context}         |
| Custom               | User-created templates       | User-defined variables            |

Users create and manage their own templates. AI uses them as the basis for drafts.

---

## Integration Layer

### Email (Gmail / Outlook)

```
Connection: OAuth2
What we do:
  - Read incoming emails from known vendors
  - Send emails on behalf of users
  - Match emails to orders by PO#, subject line, vendor address
  - Parse attachments (quotes as PDF, invoices as PDF)
What we DON'T do:
  - Read personal emails — only vendor communication
  - Send without user approval (except auto follow-ups user has configured)
```

### Slack / Microsoft Teams

```
Connection: OAuth2 / Bot token
What we do:
  - Send task notifications ("New quote from Apex Steel — review needed")
  - Send alerts ("PO-1847 delayed — expected delivery now Mar 5")
  - Send tracking updates (configurable — daily digest or real-time)
  - Allow quick actions from Slack ("Approve" / "View" buttons)
What we DON'T do:
  - Replace the dashboard — Slack is for notifications, dashboard is for action
```

### QuickBooks (/ Xero / NetSuite)

```
Connection: OAuth2 API
What we do:
  - Auto-create Purchase Orders when SC approves
  - Auto-record Invoices when Finance receives them
  - Record payments
  - Sync vendor list
What we DON'T do:
  - Replace QuickBooks — it stays as the financial system of record
```

### Carrier APIs (FedEx / UPS / DHL / USPS)

```
Connection: OAuth2 / API Key (per carrier)
What we do:
  - Query tracking status by tracking number
  - Get expected delivery date
  - Get scan events (picked up, in transit, out for delivery, etc.)
  - Detect delays (expected > needed-by date)
Fallback:
  - Parse tracking from vendor emails if no API match
  - Link to carrier tracking page for carriers we don't integrate with
```

### Marketplace (Amazon Business / eBay)

```
Connection: OAuth2 / Marketplace API
What we do:
  - Pull order status and tracking after SC places order
  - Auto-extract tracking numbers
  - Show delivery status on dashboard
Phase 2:
  - Auto-build cart from product links in request
  - One-click approve + place order
```

---

## User Roles & Permissions

| Role                 | Can Do                                                                | Sees                                     |
| -------------------- | --------------------------------------------------------------------- | ---------------------------------------- |
| **Engineer**         | Submit requests, reply to vendor Qs, confirm receipt                  | Their own orders, tracking, tasks        |
| **SC / Procurement** | Everything — approve, create POs, manage vendors, configure templates | All orders, all vendors, pipeline, spend |
| **Finance**          | Approve invoices, process payments                                    | Invoices, payments, spend reports        |
| **Admin**            | Configure integrations, templates, approval chains, vendor list       | Everything + settings                    |

---

## Order Detail View

When you click on any order, you see everything about it in one place:

```
┌─────────────────────────────────────────────────────────────────┐
│  PO-2024-1847  |  Apex Steel Co.  |  Stage: SHIPMENT           │
│  Requested by: James (Engineer)   |  Needed by: Feb 25         │
│  Expected delivery: Feb 22        |  Status: ON TRACK ✓        │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  PIPELINE PROGRESS                                              │
│  [Request ✓] → [Quote ✓] → [PO ✓] → [Invoice ✓] → [SHIPPED]  │
│   Jan 15       Jan 18      Jan 20    Jan 25         Feb 18     │
│                                                                 │
├──────────────────────────┬──────────────────────────────────────┤
│                          │                                      │
│  TIMELINE / COMMS        │  ORDER DETAILS                       │
│                          │                                      │
│  Feb 18 — Vendor         │  Items:                              │
│  "Shipped via FedEx"     │   - Steel rods 500 units             │
│  Tracking: 1Z999AA10...  │   - Grade: AISI 1045                 │
│                          │                                      │
│  Feb 15 — You (SC)       │  Quote: $12,500                      │
│  "Confirming payment..." │  PO: PO-2024-1847                    │
│                          │  Invoice: INV-88421                   │
│  Jan 25 — Vendor         │                                      │
│  Invoice #INV-88421      │  TRACKING                            │
│  [View PDF]              │  Carrier: FedEx Freight              │
│                          │  Status: In transit — Memphis hub    │
│  Jan 20 — You (SC)       │  Last update: Feb 20, 2:30 PM       │
│  "Please find PO..."     │  Expected: Feb 22                    │
│  [View PO]               │                                      │
│                          │  DOCUMENTS                           │
│  Jan 18 — Vendor         │   - Quote_Apex_Jan18.pdf             │
│  Quote: $12,500          │   - PO-2024-1847.pdf                 │
│  Lead time: 4 weeks      │   - Invoice_88421.pdf                │
│  [View Quote]            │                                      │
│                          │  STAGE HISTORY                       │
│  Jan 16 — James (Eng)    │   Request    Jan 15  (1d)            │
│  "Need 500 steel rods.." │   Quoting    Jan 16  (2d)            │
│                          │   PO Created Jan 20  (same day)      │
│  Jan 15 — James (Eng)    │   Invoicing  Jan 25  (2d)            │
│  Initial request         │   Payment    Jan 27  (same day)      │
│                          │   Shipment   Feb 18  (ongoing)       │
│                          │                                      │
└──────────────────────────┴──────────────────────────────────────┘
```

Key things here:

- **Left side** = full communication timeline (every email, every action, chronological)
- **Right side** = order details, tracking, documents, stage history with time spent per stage
- **Top** = pipeline progress bar showing which stages are done and current stage

---

## Dashboard Views

### Engineer Home

```
┌─────────────────────────────────────────────────────────────────┐
│  Hi James                                          [+ New Request]│
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ACTION NEEDED (2)                                              │
│  ┌───────────────────────────────────────────────────────┐      │
│  │  Reply to Apex Steel — asking about surface finish    │      │
│  │  Assigned 3h ago                              [Open]  │      │
│  ├───────────────────────────────────────────────────────┤      │
│  │  Confirm receipt — M8 bolts from Global Fasteners     │      │
│  │  Delivered yesterday                          [Open]  │      │
│  └───────────────────────────────────────────────────────┘      │
│                                                                 │
│  MY ORDERS (5 active)                                           │
│  ┌────────────┬──────────┬───────────┬─────────┬────────────┐   │
│  │ Order      │ Vendor   │ Stage     │ ETA     │ Status     │   │
│  ├────────────┼──────────┼───────────┼─────────┼────────────┤   │
│  │ PO-1847    │ Apex Stl │ Shipped   │ Feb 22  │ On track   │   │
│  │ PO-1852    │ Precision│ PO sent   │ Mar 1   │ On track   │   │
│  │ MKT-042   │ Amazon   │ Ordered   │ Feb 20  │ Arriving   │   │
│  │ PO-1861    │ Chen Mfg │ Quoting   │ —       │ Waiting    │   │
│  │ PO-1839    │ Global   │ Delivered │ —       │ Confirm ⚠  │   │
│  └────────────┴──────────┴───────────┴─────────┴────────────┘   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### SC / Procurement Home

```
┌─────────────────────────────────────────────────────────────────┐
│  Procurement Dashboard                    [+ New Order] [Settings]│
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  ACTION NEEDED (4)                                              │
│  ┌───────────────────────────────────────────────────────┐      │
│  │ 🔴 Review quote — Chen Mfg custom brackets   2d ago  │      │
│  │ 🔴 Customs clearance — PO-1839 from Taiwan   1d ago  │      │
│  │ 🟡 3 new purchase requests to review          Today  │      │
│  │ 🟡 Follow up — Precision hasn't acknowledged PO  3d  │      │
│  └───────────────────────────────────────────────────────┘      │
│                                                                 │
│  PIPELINE OVERVIEW                                              │
│  Quoting: 3  │  PO: 2  │  Invoice: 1  │  Shipped: 5  │ Done: 12│
│  [========= Kanban view toggle =========]                       │
│                                                                 │
│  AT RISK (2)                                                    │
│  ┌───────────────────────────────────────────────────────┐      │
│  │ PO-1861 Chen Mfg — ETA Mar 5, needed Feb 28  LATE    │      │
│  │ MKT-044 Amazon — ETA Feb 24, needed Feb 22   LATE    │      │
│  └───────────────────────────────────────────────────────┘      │
│                                                                 │
│  TRACKING (5 in transit)                                        │
│  PO-1847  FedEx   In transit    Feb 22  ✓                       │
│  PO-1839  DHL     Out for dlvry Today   ✓                       │
│  PO-1861  Ocean   Delayed       Mar 5   ⚠                       │
│  MKT-041  Amazon  In transit    Feb 21  ✓                       │
│  MKT-042  UPS     Shipped       Feb 23  ✓                       │
│                                                                 │
│  THIS MONTH                                                     │
│  Orders: 23  │  Spend: $67,400  │  Avg cycle: 18 days          │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Finance View

```
┌─────────────────────────────────────────────────────────────────┐
│  Finance Dashboard                                              │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  INVOICES TO APPROVE (3)                                        │
│  ┌────────────┬──────────┬──────────┬──────────┬────────────┐   │
│  │ Invoice    │ Vendor   │ PO Match │ Amount   │ Action     │   │
│  ├────────────┼──────────┼──────────┼──────────┼────────────┤   │
│  │ INV-88421  │ Apex Stl │ PO-1847 ✓│ $12,500 │ [Approve]  │   │
│  │ INV-90102  │ Chen Mfg │ PO-1861 ✓│ $3,200  │ [Approve]  │   │
│  │ INV-87655  │ Global   │ PO-1839 ⚠│ $8,100  │ [Review]   │   │
│  │            │          │ Amt diff │ vs $7,900│            │   │
│  └────────────┴──────────┴──────────┴──────────┴────────────┘   │
│                                                                 │
│  RECENT PAYMENTS                                                │
│  SPEND BY VENDOR (chart)                                        │
│  SPEND BY MONTH (chart)                                         │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## Vendor Order Flow — Step by Step Through the System

### Stage 1: Request

```
ENGINEER opens dashboard → clicks [+ New Request]
        │
        ▼
Fills out request form:
  - What: "Steel rods, AISI 1045, 12mm diameter"
  - Quantity: 500
  - Needed by: Feb 25
  - Project: Battery cell assembly line B
  - Vendor: [Select from approved list] → Apex Steel Co.
    OR [Request new vendor] → goes to SC for approval
        │
        ▼
Request submitted → appears on SC dashboard
Task created: "Review request from James — Steel rods"
SC gets Slack notification
        │
        ▼
Pipeline: [REQUEST] → ...
Assigned to: SC Team
Timer starts
```

### Stage 2: Quoting

```
SC reviews request → clicks [Send RFQ to Vendor]
        │
        ▼
System shows RFQ email draft (from template + request details)
SC reviews/edits → clicks [Send]
        │
        ▼
Email sent to Apex Steel from procurement@coreshell.com
Pipeline: Request ✓ → [QUOTING] → ...
Assigned to: Vendor (Apex Steel)
Timer starts
        │
        ▼
Vendor replies via email (to procurement@coreshell.com)
        │
        ▼
System receives email → AI classifies:
  - Is it a quote? → Parse price, terms, lead time
  - Is it a question? → Create task for engineer
  - Is it an acknowledgment? → Log it
        │
If QUESTION:
  ▼
  Task created: "Vendor asking about surface finish — reply needed"
  Assigned to: James (Engineer)
  Slack notification sent to James
  James opens dashboard → sees vendor Q + conversation
  AI drafts reply → James edits → sends from portal
  Assigned back to: Vendor
        │
If QUOTE:
  ▼
  AI parses: Price $12,500, Lead time 4 weeks, Terms Net 30
  Displayed on dashboard in structured format
  Task created: "Review quote from Apex Steel"
  Assigned to: SC Team
  Pipeline: Request ✓ → [QUOTING — quote received] → ...
```

### Stage 3: PO Creation

```
SC reviews quote on dashboard → clicks [Create PO]
        │
        ▼
AI generates PO draft:
  - Uses company PO template
  - Fills in vendor details, line items from quote
  - Generates PO number (PO-2024-1847)
  - Adds standard terms & conditions
        │
        ▼
SC reviews PO on dashboard → clicks [Approve & Send]
        │
        ▼
Two things happen simultaneously:
  1. PO created in QuickBooks (via API)
  2. PO emailed to vendor
        │
        ▼
Pipeline: Request ✓ → Quote ✓ → [PO SENT] → ...
Assigned to: Vendor (waiting for acknowledgment)
Timer starts
        │
If vendor doesn't acknowledge in 2 days:
  ▼
  System auto-sends follow-up email
  Task created: "Vendor hasn't acknowledged PO — follow up"
```

### Stage 4: Invoice

```
Vendor sends invoice via email
        │
        ▼
AI detects: this is an invoice
AI parses: Invoice #INV-88421, $12,500, Net 30
AI matches to PO-2024-1847 (by vendor + amount + items)
        │
        ▼
If amount matches PO:
  → Invoice displayed on dashboard with green "Matched ✓"
If amount differs:
  → Flagged with warning "Amount mismatch: Invoice $12,500 vs PO $12,000"
        │
        ▼
Task created: "Review and approve invoice from Apex Steel"
Assigned to: Finance Team
Slack notification to Finance
        │
        ▼
Pipeline: ... → PO ✓ → [INVOICING] → ...
Assigned to: Finance
Timer starts
```

### Stage 5: Payment

```
Finance reviews invoice on dashboard → clicks [Approve Payment]
        │
        ▼
Payment recorded in QuickBooks
Confirmation email sent to vendor (using template)
        │
        ▼
Pipeline: ... → Invoice ✓ → [PAYMENT ✓] → [AWAITING SHIPMENT]
Assigned to: Vendor
Timer starts
```

### Stage 6: Shipment & Tracking

```
Vendor ships order → sends email with tracking info
        │
        ▼
AI detects: shipping confirmation
AI extracts: Carrier = FedEx, Tracking # = 1Z999AA10...
        │
        ▼
System queries FedEx API:
  - Status: In transit
  - Location: Memphis hub
  - Expected delivery: Feb 22
        │
        ▼
Dashboard updated:
  - Tracking card shows live status
  - Expected delivery vs needed-by comparison
        │
        ▼
If expected > needed-by:
  → ALERT: "PO-1847 will arrive Feb 28, needed by Feb 25"
  → Task created for SC + notification to engineer
  → Marked as AT RISK on all views
        │
        ▼
If vendor mentions customs/clearance:
  → Task created: "Customs clearance needed for PO-1847"
  → Assigned to: SC team member who handles customs
        │
        ▼
System continues polling carrier API every few hours
Dashboard always shows latest status
        │
        ▼
When delivered:
  → Task created: "Confirm receipt of steel rods"
  → Assigned to: James (Engineer)
  → James confirms → order complete
```

---

## Marketplace Order Flow — Step by Step

```
ENGINEER opens dashboard → clicks [+ New Request]
        │
        ▼
Fills out request form:
  - Type: Marketplace order
  - Links: [Amazon link 1], [Amazon link 2], [eBay link 3]
  - Quantities: 5, 10, 2
  - Needed by: Feb 20
  - Project: Lab setup
        │
        ▼
Request submitted
Task created: "Review marketplace request from James — 3 items, $342"
Assigned to: Prisha (SC)
Slack notification
        │
        ▼
PHASE 1 (MVP): Prisha sees the links on dashboard
  → Opens each link, orders manually
  → Comes back, marks as "Ordered"
  → Enters tracking info if available

PHASE 2 (Future): System auto-builds cart
  → Shows Prisha: "3 items, total $342 — approve?"
  → One-click approve → system places order
        │
        ▼
Order placed → receipt auto-captured
PO auto-created in QuickBooks
        │
        ▼
System pulls tracking from Amazon order API / carrier emails
Dashboard shows delivery status
Engineer can see: "Lab supplies — arriving Thursday"
        │
        ▼
No more "Hey Prisha, where's my order?" on Slack
```

---

## Configurable Per Company

The product is built to be generic. Each company configures:

| Setting                | Example (Coreshell)                             | Example (Other Co)        |
| ---------------------- | ----------------------------------------------- | ------------------------- |
| Pipeline stages        | Request → Quote → PO → Invoice → Ship → Deliver | Could add: Inspection, QA |
| Approval chain         | SC approves POs, Finance approves invoices      | CEO approves > $10K       |
| Accounting system      | QuickBooks                                      | Xero, NetSuite, SAP B1    |
| Communication channel  | Slack                                           | Microsoft Teams           |
| Email provider         | Gmail                                           | Outlook / Exchange        |
| Vendor list            | Apex Steel, Chen Mfg, etc.                      | Their own vendors         |
| Email templates        | Their RFQ template, PO template                 | Their own templates       |
| Task SLAs              | Quote review: 2 days                            | Could be 1 day or 5 days  |
| Marketplace accounts   | Amazon Business                                 | Amazon + McMaster-Carr    |
| Custom pipeline stages | Customs clearance                               | Could add: Quality check  |
| Alert thresholds       | Alert if delivery > needed-by                   | Alert 3 days before due   |
| User roles             | Engineer, SC, Finance                           | Could add: Manager, QA    |

---

## Data Model (High Level)

```
COMPANY
  ├── Users (name, email, role, slack_id)
  ├── Vendors (name, contacts, email, approved status)
  ├── Templates (name, type, body, variables)
  └── Settings (accounting system, slack workspace, email config, SLAs)

ORDER
  ├── order_id, type (vendor / marketplace)
  ├── requestor (User)
  ├── vendor (Vendor)
  ├── items (product, qty, specs, links)
  ├── dates (requested, needed_by, expected_delivery)
  ├── financials (quote_amount, po_amount, invoice_amount, paid)
  ├── current_stage
  ├── assigned_to (User / Vendor / System)
  ├── assigned_at (timestamp)
  │
  ├── Pipeline History
  │     ├── stage, entered_at, exited_at, duration, assigned_to
  │     └── ...
  │
  ├── Communications
  │     ├── timestamp, from, to, subject, body, direction (in/out)
  │     ├── ai_classification (quote / invoice / question / tracking)
  │     └── ...
  │
  ├── Tasks
  │     ├── title, assigned_to, created_at, completed_at, status, sla
  │     └── ...
  │
  ├── Documents
  │     ├── type (quote / po / invoice / receipt), file, parsed_data
  │     └── ...
  │
  └── Tracking
        ├── carrier, tracking_number
        ├── status, last_updated
        ├── events (timestamp, location, description)
        └── expected_delivery
```

---

## Tech Stack (Recommended for MVP)

| Layer      | Choice                                             | Why                                     |
| ---------- | -------------------------------------------------- | --------------------------------------- |
| Frontend   | Next.js + React                                    | Fast to build, good for dashboards      |
| Backend    | Next.js API routes or Python FastAPI               | You can build either, pick comfort      |
| Database   | PostgreSQL                                         | Relational data (orders, users, stages) |
| AI         | Claude API                                         | Email classification, drafting, parsing |
| Email      | Gmail API / Microsoft Graph                        | Read/send on behalf of users            |
| Slack      | Slack Bolt SDK                                     | Notifications + quick actions           |
| QuickBooks | QuickBooks Online API                              | PO + invoice sync                       |
| Tracking   | UPS API (free) + DHL (free) + Shippo ($0.01/track) | Phase 1 carriers                        |
| Hosting    | Vercel + Railway / Render                          | Fast deploy, cheap at low scale         |
| Auth       | Clerk or NextAuth                                  | Multi-user, role-based                  |

---

## MVP Scope (Build for Coreshell first)

### Phase 1 — The Dashboard (Weeks 1-3)

- Request submission form (replace Excel)
- Order pipeline view (Kanban + list)
- Order detail page (timeline, docs, tracking, stage history)
- Role-based views (Engineer / SC)
- Basic tracking (parse from emails, display status)

### Phase 2 — Communication Layer (Weeks 3-5)

- Email integration (Gmail — read/send)
- All vendor emails shown on order timeline
- Reply from portal (AI draft + user edit + send)
- Email templates (create, manage, use)
- AI email classification (quote vs invoice vs question vs tracking)

### Phase 3 — Task Engine + Integrations (Weeks 5-7)

- Auto task creation on stage transitions
- Slack notifications for tasks + alerts
- Timer tracking (assigned_at, time in stage)
- QuickBooks integration (auto PO, auto invoice)
- Delay detection + alerts

### Phase 4 — Intelligence (Weeks 7-9)

- AI quote parsing (structured display)
- AI invoice parsing + PO matching
- AI PO generation from template
- Carrier API integration (UPS, DHL, FedEx)
- At-risk order detection

### Phase 5 — Marketplace (Weeks 9-11)

- Marketplace order flow
- Amazon order tracking via API
- Auto cart-fill (stretch goal)
