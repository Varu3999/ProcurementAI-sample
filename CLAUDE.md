# Procurement AI — Automated Procurement for Manufacturing

## One-liner
AI-powered platform that automates procurement communication, order tracking, and vendor management for manufacturing companies.

## The Problem
Manufacturing procurement teams:
- Manage dozens of vendor relationships across email, phone, Slack
- Manually track order statuses by digging through email threads
- Spend hours replying to the same vendor queries repeatedly
- Struggle to route technical questions to the right internal people
- Have no single source of truth for "where is my order and who needs to act"

## Core Features (Initial Vision)
1. **Central Order Dashboard** — Auto-extracts order statuses from emails. Shows every order, current status, and who the action is pending on (vendor or internal team). No manual entry.
2. **Unified Communication Hub** — Single interface for all vendor communication regardless of channel (email, etc.). Procurement team sees everything in one place.
3. **Auto-Reply for Repeated Queries** — AI identifies recurring vendor questions (delivery dates, payment status, specs confirmations) and drafts/sends replies automatically based on past patterns.
4. **Smart Escalation & Routing** — When a vendor asks a technical/engineering question, the system auto-routes it to the right internal person (e.g., Slack an engineer), gets their answer, and replies to the vendor. Procurement team doesn't bottleneck.
5. **Order Tracking Aggregation** — Pulls shipping/delivery tracking info from multiple sources (carrier notification emails, supplier shipping updates, forwarder emails) and displays unified tracking status tied to POs. MVP: parse tracking numbers from emails + link to carrier pages. Later: carrier API integrations for real-time status.

## Current Phase
**Product Design** — First customer interview done (Coreshell). Full product overview designed. Ready for MVP build.

## Competitive Landscape (Researched 2026-02-16)

### Big Players — NOT doing this
Coupa, SAP Ariba, Zip, Procurify, JAGGAER, GEP, Ivalua, Precoro — all focused on internal procurement workflows (approvals, invoices, spend analytics). Their AI is inward-facing. None have intelligent vendor communication. Supplier portals are transactional, not communication hubs.

**Precoro specifically:** OCR for invoices, internal chatbot for spend analytics. No vendor communication intelligence. Bootstrapped, ~$3.5-10.5M revenue.

### Direct Competitors — Startups in this space
- **Didero** (didero.ai) — CLOSEST COMPETITOR. $37M total funding (Series A Feb 2026, Microsoft M12). Agentic AI for manufacturers — reads vendor emails/WeChat, auto-updates ERPs, automates vendor chasing. 30+ customers. Covers Features 1, 2, 3.
- **Turian AI** (Germany) — Email parsing for procurement. Classifies emails (order confirmations vs inquiries), extracts PO data, validates against orders. Outlook add-in. Covers Features 1, 3.
- **Leverage AI** (tryleverage.ai) — PO visibility for manufacturers. Smart digital POs, auto-processes acknowledgments, auto-sends status requests. Covers Feature 1, partial 3. **Also the only startup doing shipment tracking** — carrier API integrations + unified tracking dashboard tied to PO line items. But tracking only starts when supplier provides tracking # through their portal (no passive email ingestion). Covers Feature 5 partially.
- **Lighthouz AI** (YC S24) — 3-person team. Extracts data from quotes/invoices/emails into ERPs. Covers Feature 1.
- **askLio** (YC S23) — 500K+ users. Procurement copilot with agents for vendor research, negotiation, delivery tracking. Covers partial 3, 4.
- **Mails AI** — Vendor email correspondence automation. Auto-drafts to vendors, sends follow-ups, extracts cost/technical data. Covers Features 1, 3.

### Adjacent Players
- **Omnea** ($75M raised) — Procurement orchestration, internal routing focus
- **Procure AI** ($13M) — 50+ AI agents, broad procurement automation
- **Tonkean** — ProcurementGPT for internal request routing
- **Pactum AI** — AI negotiation chatbot (Walmart, Maersk)

## Key Gaps in the Market (Our Opportunity)
1. **Feature 4 (Smart Routing)** — Nobody routes vendor questions to the right internal team via Slack/Teams. This is genuinely unique.
2. **Unified Communication Hub** — Everyone has portals, nobody has a true unified conversation view across channels.
3. **No single product covers all 5 features** — space is fragmented.
4. **"AI reads vendor emails" alone is NOT a differentiator** — Didero has $37M and is doing this.
5. **Feature 5 (Tracking Aggregation) gap** — Nobody passively parses carrier tracking from emails + queries carrier APIs + shows unified dashboard tied to POs. Leverage AI is closest but requires supplier portal input. project44/FourKites do carrier APIs but are $100K+ logistics platforms, not procurement tools. Coupa/Ariba have minimal tracking that depends on supplier compliance.

### Order Tracking Competitive Detail (Researched 2026-02-17)
- **Leverage AI** — Only AI procurement startup with carrier API tracking. Dashboard tied to PO line items. Gap: no passive email ingestion, relies on supplier portal.
- **project44 / FourKites** — Full carrier API aggregation (thousands of carriers) but enterprise logistics platforms ($100K+/yr), not procurement tools.
- **Anvyl (acquired by Sage)** — Tracks orders pre-production through delivery with carrier integrations. Focused on consumer brands sourcing overseas.
- **GoComet** — Mid-market supply chain visibility with freight procurement. More affordable than project44/FourKites.
- **Coupa** — Supplier manually enters tracking # in portal. Low compliance in practice.
- **SAP Ariba / Procurify / Precoro** — No meaningful carrier tracking.
- **Didero / Turian / askLio / Lighthouz / Mails AI** — No carrier tracking features.
- **Caveat:** Multi-modal tracking (ocean, LTL, parcel, air) is technically complex — different tracking systems per mode. This is why project44/FourKites are billion-dollar companies. Building this as a feature, not a platform, needs a scoped MVP approach (start with email parsing + parcel carriers).

## Key Questions to Answer
- ~~How big is this market? Who are the existing players?~~ (Answered — market is hot, many players)
- What tools do procurement teams currently use? (ERPs, email, spreadsheets?)
- What's the typical procurement workflow in a mid-size manufacturer?
- Would teams trust AI to auto-reply to vendors?
- **What's our wedge vs Didero and others?** — Smart routing? Unified hub? Vertical niche?
- Pricing model — per seat? per transaction? per company?
- Should we talk to Didero's customers to understand gaps?

## Decisions Made
- **Product name:** Valued AI (working name for customer-facing materials)
- **Pitch focus:** Lead with Smart Routing, Order Tracking, and Central Dashboard as the 3 hero features. Auto-reply and unified inbox are supporting features.

## Contacts & Outreach
- **Coreshell** (battery manufacturer) — spoke with procurement team member (Prisha is SC/procurement person)
  - Mapped their full procurement process (vendor POs + marketplace orders)
  - Got 7 feature requests prioritized
  - Flowchart: `Coreshell_Procurement_Flow.png`
  - Key insight: "Where's my order?" is the biggest daily pain — engineers constantly ask Prisha, she manually looks up on Amazon/carrier sites
  - They use QuickBooks for POs + invoices
  - They use Slack for internal comms
  - They use Excel for purchase requisitions

## Session Log
### Session 1 — 2026-02-16
- Initial idea captured and directory set up
- Deep competitive research completed:
  - 9 major players analyzed (none building our features)
  - 15+ AI-native startups mapped
  - Didero identified as closest competitor ($37M, Microsoft backing)
- Key insight: Feature 4 (smart routing) and the unified hub are the differentiated angles
- Next: Decide positioning — go deeper on Didero's gaps, or rethink the wedge

### Session 2 — 2026-02-17
- Added Feature 5: Order Tracking Aggregation — pull tracking info from carrier emails, supplier updates, forwarder emails into unified dashboard tied to POs
- Deep competitive research on tracking capabilities across all mapped competitors:
  - Leverage AI is the only AI procurement startup with carrier tracking, but requires supplier portal input (no email parsing)
  - project44/FourKites do full carrier tracking but are $100K+ enterprise logistics platforms
  - Anvyl/Sage does tracking for consumer brands
  - Nobody does passive email-based tracking extraction + carrier API queries + unified PO-tied dashboard
- Key insight: Tracking aggregation is a strong stickiness/expansion feature, but probably not the wedge. Smart routing (Feature 4) remains the most differentiated angle.
- MVP approach for tracking: start with email parsing only (extract tracking #s from carrier notification emails), link to carrier tracking pages. No carrier API integrations on day 1.
- Next: Decide positioning/wedge, start people phase (find procurement managers to talk to)
- Created customer pitch deck: `Valued_AI_Customer_Pitch.pptx` (11 slides)
  - Startup-casual tone, targeting manufacturing procurement teams
  - Slide flow: Title → Pain points → Cost of inaction → Vision → How it works → Smart Routing deep dive → Order Tracking deep dive → Dashboard/Auto-reply → What we're NOT → Timeline → CTA (15-min feedback call)
  - Focused on top 3 features: Smart Routing, Order Tracking, Central Dashboard
  - Deck generator script: `create_deck.py` (can re-run to iterate)
- Next: Get feedback on deck, find procurement managers to pitch to, start outreach

### Session 2 (continued) — 2026-02-17
- Deep technical research on carrier APIs, MCP servers, and aggregators for order tracking feature
- Full research saved to `research/carrier-api-research.md`
- Key findings:
  - **UPS** has a FREE tracking API (OAuth2) and an OFFICIAL MCP server (github.com/UPS-API/ups-mcp) — best starting point
  - **DHL Unified Tracking** is FREE (API key, 250 calls/day default, upgradeable) — covers all DHL divisions
  - **FedEx** has free tier (10K calls/day) but Advanced visibility (signatures, PII) is PAID subscription
  - **USPS** migrated to OAuth2 v3.2 (Jan 2026), only 60 calls/hour — very restrictive
  - **Amazon Business** has a buyer-side Ordering API (OAuth2/LWA) with tracking data, but 4-6 week onboarding
  - **Maersk** has a free developer portal with OAuth2 tracking API — best ocean carrier for direct integration
  - **MSC** has NO public API — must use aggregators (Vizion, ShipsGo, JSONCargo)
  - **LTL carriers** (XPO, ODFL, Estes) all have REST APIs with OAuth2, but require contacting sales/support
  - **MCP servers exist:** UPS official, Shippo multi-carrier, TrackMage (1600+ carriers), ShipStation
  - **Best aggregators:** ShipEngine (200+ carriers, LTL support, free tier), Shippo ($0.01/track, has MCP), AfterShip (1200+ carriers), 17track (3100+ carriers, cheapest bulk)
  - **Enterprise platforms** (project44, FourKites, Vizion) are $500-6000+/month — not for MVP
- Recommended phased approach:
  1. MVP: Email parsing only (regex extract tracking #s, link to carrier pages) — $0
  2. Phase 2: Direct APIs for Big 4 (UPS free, DHL free, FedEx free tier, USPS free) + Shippo fallback — ~$0-50/mo
  3. Phase 3: ShipEngine/AfterShip for 200-1200 carriers + LTL + ocean — $200-500/mo
- Next: Decide positioning/wedge, start people phase, begin outreach with deck

### Session 3 — 2026-02-22
- First customer interview: Coreshell (battery manufacturer)
  - Mapped their full procurement process from handwritten notes
  - Two flows: Vendor POs (9 steps) and Marketplace orders (Amazon/eBay, 5 steps)
  - Prisha = procurement person, engineers ask her "where's my order?", she manually looks up tracking
  - They want: task automation on Slack, QuickBooks auto-PO, tracking dashboard, email templates, cart auto-fill
  - Created process flowchart: `Coreshell_Procurement_Flow.png`
- Product concept evolved significantly:
  - Single dashboard replacing email for all procurement communication
  - Pipeline-based order tracking (every order moves through stages with assigned owner + timer)
  - Four engines: Pipeline, Task, AI, Comms
  - All vendor communication flows through portal (email is transport layer)
  - Role-based views: Engineer (my orders), SC (all orders + pipeline), Finance (invoices)
- Created full product overview: `PRODUCT_OVERVIEW.md`
  - System architecture, four engines detailed
  - Full step-by-step flows for both vendor and marketplace orders
  - Dashboard wireframes (Engineer, SC, Finance views)
  - Order detail page design
  - Data model, tech stack, integration specs
  - 5-phase MVP roadmap (11 weeks)
- Decisions made:
  - Product is a pipeline-based procurement dashboard, not just email automation
  - All communication flows through the system (email invisible to users)
  - Task engine with assignment + timers is core differentiator
  - Configurable per company (stages, SLAs, approval chains, templates)
  - Generic product, Coreshell is first design partner
- Next: Review product overview, decide on MVP scope, start building

### Sessions 4-6 — 2026-02-24 (MVP Build — Tier 3 Complete)
- Built fully interactive demo-ready MVP wireframe app
- **Tech stack:** Next.js 16 + React 19 + Tailwind CSS 4 + Zustand (persisted to localStorage) + Turbopack
- **Architecture:** All state in Zustand store with `persist` middleware. No API/backend needed — full in-memory simulation with realistic Coreshell data.
- **What was built:**
  - **Zustand store** (`src/lib/store.ts`) — orders, tasks, notifications, vendors, templates, email threads. Actions: advanceStage, addOrder, addEmail, completeTask, etc.
  - **Seed data** (`src/lib/seed-data.ts`) — 8 orders (5 vendor PO + 3 marketplace), 6 Coreshell-realistic vendors, full email threads per order, tasks, notifications
  - **Type system** (`src/lib/types.ts`) — Order, EmailMessage, CartItem, TrackingInfo, Task, Notification, Vendor, etc.
  - **Role-based dashboards** — SC (Prisha): pipeline stats, action items, at-risk orders, tracking. Engineer (James): my requests, specs review. Finance (Sarah): invoices, payments, recently paid.
  - **Dual pipeline** — Vendor (7 stages: request→quoting→PO→invoicing→payment→shipped→delivered) and Marketplace (6 stages: request→approval→cart→ordered→shipped→delivered)
  - **Pipeline/Kanban view** — toggle between vendor and marketplace, drag-style columns
  - **Order detail page** — pipeline progress visualization, email thread (newest first), AI draft reply with typing animation, stage advancement button, classification badges, document list, cart items display, tracking info
  - **New Request form** — vendor PO mode (vendor selector, specs) + marketplace mode (cart builder with Amazon/McMaster/eBay, URL/title/qty/price per item, running total). Creates real order in store.
  - **Notification system** — bell icon with unread count, dropdown, mark-all-read, role-filtered
  - **Analytics page** — KPI cards, spend by vendor bar chart, order type donut chart, pipeline distribution bars, spend by project, vendor performance table, AI insights section
  - **Orders list** — filterable table (All/Vendor/Marketplace/At Risk tabs), search, type badges, stage labels
  - **Vendors page** — searchable vendor table with ratings, lead times, category, dynamic order counts
  - **Role switcher** — switch between Prisha (SC), James (Engineer), Sarah (Finance) + Reset Demo Data
- **Running at:** `http://localhost:3001` (in wireframe-app directory)
- **0 TypeScript errors**, all pages compile clean

### Session 7 — 2026-02-27 (Bug Fixes + Analytics)
- Fixed critical React 19 + Zustand infinite loop bug:
  - `getServerSnapshot` was returning new object references each call, causing infinite re-renders
  - Fix: `skipHydration: true` in Zustand persist config + `StoreHydration` client wrapper component for manual hydration
  - Pattern: all `useStore()` calls must select simple properties, not call functions
- Built Analytics page with KPI cards, charts, vendor performance table, AI insights
- All pages verified working with no hydration mismatches

### Session 8 — 2026-02-28 (Demo Deck)
- Captured 15 high-res screenshots (2x retina, 1400x900) of all app pages using Playwright Python
  - Screenshots saved to `demo_screenshots/` directory (15 PNGs, 130K-427K each)
  - Capture script: `capture_screenshots.py`
- Created flow-based demo deck: `Valued_AI_Demo_Deck.pptx` (17 slides, 3.0MB)
  - Script: `create_demo_deck_v3.py`
  - Structure: Title → Problem → "Let's follow a real order" → 12 flow steps → Analytics deep dive → What's Next
  - Each flow slide has: step badge, title, screenshot, callout bullets, "Demo Script" narration panel, progress bar
  - Flow follows PO-2024-1861 (Slot Die Coating Head) through the entire system
  - Roles covered: Engineer submits → SC manages → Vendor responds → Finance reviews → Analytics
- Key files:
  - `demo_screenshots/` — 15 PNG screenshots
  - `capture_screenshots.py` — Playwright screenshot capture script
  - `create_demo_deck_v3.py` — PPT generation script (flow-based v3)
  - `Valued_AI_Demo_Deck.pptx` — final demo deck
- Next: Demo to Prisha at Coreshell, gather feedback, iterate
