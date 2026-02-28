# Carrier API & Tracking Integration Research
## For B2B Procurement Tracking Feature (Researched 2026-02-17)

---

## 1. PARCEL CARRIERS — Direct APIs

### FedEx

**API:** Track API (part of "Basic Integrated Visibility") + Advanced Integrated Visibility (AIV)
**Portal:** https://developer.fedex.com/api/en-us/catalog/track.html
**Docs:** https://developer.fedex.com/api/en-us/catalog/track/docs.html

**Auth:** OAuth 2.0 client credentials flow
- POST to token endpoint with `grant_type=client_credentials`
- Token expires every 60 minutes, cache and reuse until 401
- Burst threshold: 3 hits/sec for 5 seconds on token endpoint
- Violating token threshold = 10-minute penalty (403 Forbidden)

**Pricing:**
- Free to create developer account and test in sandbox
- **Basic Track API:** Free tier exists, 10,000 API calls/day limit
- **Advanced Integrated Visibility (AIV):** PAID — monthly fee based on count of tracking numbers processed. 30-day free trial, then 12-month commitment. Exact $/tracking number not published (requires account setup). Paid products only available for US accounts.

**Rate limits:**
- Track capability: 100K requests/day per project (default PCPP quota)
- Transaction rate: 1,400 requests per 10 seconds per project
- Exceeding limits returns 429

**Data returned:**
- Basic: tracking status, scan events, estimated delivery time window (begins/ends), service type, weight, dimensions
- AIV: adds sender/recipient PII (name, address, contact info), signature image (SPOD), GPS coordinates, delivery options
- SPOD requires shipper billing account number in request; without it you get POD without signature

**Gotchas for B2B:**
- You need a FedEx shipping account number for full data access (PII, signatures)
- If you're tracking shipments YOU didn't ship (i.e., vendor shipped to you), basic tracking data works but no signature/PII without the shipper's account
- AIV subscription pricing makes high-volume tracking expensive

---

### UPS

**API:** UPS Tracking API
**Portal:** https://developer.ups.com/
**Docs:** https://github.com/UPS-API/api-documentation (OpenAPI specs)

**Auth:** OAuth 2.0 client credentials flow (MANDATORY as of Aug 2024 — old access key auth is dead)
- POST with `grant_type=client_credentials`, Content-Type `application/x-www-form-urlencoded`
- Also supports Authorization Code flow and PKCE for user-delegated access

**Pricing:** Free to license. No hidden fees or charges. You need a UPS.com account.

**Rate limits:** Not publicly documented in detail. Standard API rate limiting applies.

**Data returned:**
- Tracking status, scan events with timestamps and locations
- Expected delivery date and time
- Signature image (base64 encoded) via Signature Tracking
- Proof of Delivery letter
- Milestone events (when requested via `returnMilestones=true`)

**Gotchas for B2B:**
- Signature images cannot be stored, distributed to third parties, copied, or modified (except as part of POD letter) — legal restriction
- OAuth2 migration happened mid-2024; legacy code examples are obsolete
- Free = genuinely free, which is a major advantage over FedEx's paid tiers

---

### DHL (Multiple Divisions)

**Portal:** https://developer.dhl.com/api-catalog

#### DHL Unified Tracking API (covers DHL Express, DHL Parcel, DHL eCommerce, DHL Freight)
**Endpoint:** `https://api-eu.dhl.com/track/shipments`
**Docs:** https://developer.dhl.com/api-reference/shipment-tracking

**Auth:** API Key (passed as header `DHL-API-Key`)
- Register on developer portal, auto-creates app with API Key + Secret
- Takes ~24 hours for credentials to activate

**Pricing:** FREE

**Rate limits:**
- Default testing quota: 250 calls/day
- Can request upgrade by providing DHL customer account details (account number, country, business context)
- Upgraded limits not publicly specified — depends on your DHL business relationship

**Data returned:** Shipment status, events with timestamps and locations, estimated delivery, service info. Covers parcels shipped via any DHL division.

#### DHL Express — MyDHL API
**Docs:** https://developer.dhl.com/api-reference/mydhl-api-dhl-express
**Auth:** API Key + Secret (Basic Auth), requires active DHL Express customer account
**Use case:** Full shipping lifecycle (rates, labels, pickup, tracking)

#### DHL Supply Chain — Track & Trace API
**Docs:** https://developer.dhl.com/api-reference/track-and-trace-supply-chain
**Auth:** HTTP Basic Auth (API Key + Secret) for web apps; OAuth 2.0 Resource Owner Password grant for mobile/desktop apps
**Data:** Order-level tracking (Customer Order, Warehouse Order, Transport Order). Two-step: search for orders, then get details.
**Use case:** If your manufacturer uses DHL Supply Chain for warehousing/3PL, this gives order-level visibility.

#### DHL Freight APIs
**Docs:** https://developer.dhl.com/dhl-freight
**Covers:** LTL/freight shipments via DHL Freight (primarily European road freight)

**Gotchas for B2B:**
- Unified Tracking API is the easiest entry point — works across divisions, free, simple API key auth
- 250 calls/day default is very low for production; plan to request upgrade early
- DHL Supply Chain API is relevant if manufacturers use DHL for 3PL/warehousing
- Different DHL divisions have different APIs — can be confusing

---

### USPS

**API:** USPS Tracking API v3.2
**Portal:** https://developers.usps.com/trackingv3r2
**Docs:** https://developers.usps.com/

**Auth:** OAuth 2.0
- Token endpoints: TEM (test): `https://apis-tem.usps.com/oauth2/v3/token`, Production: `https://apis.usps.com/oauth2/v3/token`

**CRITICAL MIGRATION NOTE:** Legacy USPS Web Tools APIs (XML-based, UserID auth) were RETIRED January 25, 2026. Must use new v3.x REST APIs with OAuth 2.0.

**Pricing:** Free (government service). No per-call charges.

**Rate limits:**
- Default: 60 calls per hour per API (this is LOW)
- API Access Control initiative launching April 2026 will add more granular rate limiting
- Legacy APIs allowed 35 packages per transaction

**Data returned:** Tracking status, delivery confirmation, scan events, expected delivery

**Gotchas for B2B:**
- 60 calls/hour is extremely restrictive for any production use
- Recent migration (Jan 2026) means documentation/examples may be sparse
- Onboarding guide: https://www.usps.com/business/web-tools-apis/onboarding-guide.pdf
- No cost, but rate limits make it impractical as a primary tracking source at scale without caching/batching strategy

---

## 2. AMAZON BUSINESS

### Amazon Business Ordering API (Buyer-Side)
**Docs:** https://developer-docs.amazon.com/amazon-business/docs/ordering-api

**Auth:** OAuth 2.0 via Login With Amazon (LWA)
- User authorizes your app via Amazon Business account
- OpenAPI contract available for client code generation

**What it does:**
- Place orders programmatically from your purchasing system into Amazon Business
- Retrieve order status including expected delivery date range, shipment tracking ID, carrier name
- Optional SNS subscription for real-time order updates (push notifications)
- PO number support for B2B routing and reconciliation

**Onboarding:** 4-6 week process with Amazon Business team. Not self-service.

**Pricing:** Not publicly documented. Likely tied to Amazon Business account/program.

### Amazon SP-API (Seller/Vendor Side)
**Docs:** https://developer-docs.amazon.com/sp-api/docs/orders-api
- Orders API for order data, Shipping API for rates/labels/tracking
- Amazon Business Orders Use Case Guide: https://developer-docs.amazon.com/sp-api/docs/amazon-business-orders-use-case-guide
- This is the SELLER side — useful if you're an Amazon seller, not if you're a buyer

**Gotchas for B2B:**
- The Ordering API is the buyer-side API — this is what a procurement tool would use
- Onboarding is slow (4-6 weeks) and requires Amazon Business partnership
- Real-time updates via SNS require AWS integration
- Amazon Business PO number support is important for manufacturing procurement (packages undeliverable without PO labels)

---

## 3. OCEAN CARRIERS

### Maersk

**Portal:** https://developer.maersk.com/
**API Catalogue:** https://developer.maersk.com/api-catalogue
**Tracking docs:** https://delivers.maersk.com/developer/apis/tracking/

**Auth:** OAuth 2.0 (documented at https://developer.maersk.com/support/authorisation)
- Also supports basic username/password for some endpoints (legacy)

**Pricing:** FREE — Maersk reserves right to implement payment plans in the future

**Rate limits:** Limits exist but not publicly specified. Self-service portal.

**Data returned:** Container/shipment tracking status, events, locations. RESTful JSON responses.

**Gotchas for B2B:**
- You must be a Maersk customer (have active shipping account) for full API access
- Self-service developer portal is relatively mature for an ocean carrier
- Maersk is the world's largest container shipping line — this covers a huge portion of ocean freight

---

### MSC (Mediterranean Shipping Company)

**Direct API:** MSC does NOT appear to offer a public developer portal or direct tracking API

**How to get MSC tracking data:**
- **Vizion API** (https://www.vizionapi.com/carrier-tracking/msc) — enterprise pricing, custom quotes
- **JSONCargo** (https://jsoncargo.com/msc-container-tracking-api/) — subscription + API key model
- **ShipsGo** — claims unlimited API calls at no extra cost for MSC tracking
- **TRADLINX** (https://www.tradlinx.com/container-tracking/msc) — API integration with AI-driven ETA
- **17TRACK** — MSC tracking via their multi-carrier API
- **myMSC app** — MSC's proprietary platform for customers, not a developer API

**Gotchas for B2B:**
- No direct API = must use third-party aggregator or scraping
- MSC is the world's #2 container line — not having direct API access is a real gap
- Vizion/project44 are the enterprise-grade options but come with enterprise pricing

---

## 4. FREIGHT FORWARDERS

### 4PX (FourPX)

**Official Platform:** https://open.4px.com/apiInfo/api (documentation in Chinese/English)
**Auth:** Not well documented publicly; requires partnership/account

**Practical approach:** Use third-party aggregators (AfterShip, TrackingMore, Ship24) which all support 4PX tracking

---

## 5. LTL / FREIGHT CARRIERS

### XPO Logistics

**Portal:** https://developers.ltl-xpo.com/
**Tracking Guide:** https://www.xpo.com/cdn/files/s8/Shipment_Tracking_API_Implementation_Guide.pdf

**Auth:** OAuth 2.0
- Token endpoint: `https://api.ltl.xpo.com/token`
- POST with base64-encoded consumer key:secret
- Contact LTLWebAPISupport@xpo.com with Web User ID to get started

**Data returned:** Shipment tracking status, events, PRO number tracking

**Access:** Must contact XPO API Support team. Not fully self-service.

---

### Old Dominion Freight Line (ODFL)

**Portal:** https://developer.odfl.com/
**Docs:** https://www.odfl.com/content/dam/odfl/us/en/documents/web-services/Tracking%20API%20Development%20Guide.pdf

**API:** REST-based Tracking API (SOAP endpoints retiring Dec 31, 2025 — migrate to REST)

**Auth:** Details in developer portal (requires account setup)

**Data returned:** Shipment tracking status, freight movement data

**Also supports:** EDI via Cleo Clarify (AS2 communications). Many large manufacturers still prefer EDI.

**Access:** Email an expert via their shipping API integrations page.

---

### Estes Express

**Portal:** https://developer.estes-express.com/
**APIs:** Rate Quote, Bill of Lading, Pickup, Shipment Tracking, Image Retrieval

**Tracking:** Shipment Tracking Web Service v1.1 (v1.0 deprecated)
- Returns status information including Event Time Stamps

**Support:** websupport@estes-express.com or (804) 353-1900 ext 2600 press 3

---

### Other LTL Carriers (Saia, ABF, SEFL)

**Pattern:** Most LTL carriers offer:
- REST APIs (newer) through their own developer portals
- EDI integration (traditional)
- Web scraping as fallback (tracking URLs are public)

**Saia:** Has web integration services (https://www.saia.com/tools-and-resources/web-integration-services) but limited public API docs. Available via ShipEngine and AfterShip aggregators.

**ABF/SEFL:** No public developer APIs found. Web-based tracking only. Aggregators like AfterShip/ShipEngine may have integrations.

---

## 6. MCP SERVERS (Model Context Protocol)

### Official/First-Party MCP Servers

**UPS MCP Server** (OFFICIAL — by UPS-API team)
- GitHub: https://github.com/UPS-API/ups-mcp
- Status: Active development
- Tool: `track_package` — accepts inquiryNumber, optional locale, returnSignature, returnMilestones, returnPOD
- This is a first-party MCP server from UPS themselves

**FedEx MCP Server** (via Pipedream)
- URL: https://mcp.pipedream.com/app/fedex
- Status: Listed but no tools currently available. Placeholder.

**DHL MCP Servers:**
- DHL Deutsche Post Scraper (Apify): https://apify.com/anbusch/dhl-deutsche-post-parcel-tracking/api/mcp — scraping-based, not official API
- DHL Express Commerce MCP Server (Zapier): https://zapier.com/mcp/dhl-express-commerce-ca156439

### Third-Party / Aggregator MCP Servers

**Shippo MCP Server** (MOST MATURE)
- Docs: https://docs.goshippo.com/docs/guides_general/mcpserver/
- Multi-carrier: USPS, UPS, FedEx, DHL, and 85+ others
- Full shipping lifecycle: address validation, rates, labels, tracking, carrier management
- Works with Claude, Cursor, and other MCP clients

**TrackMage MCP Server** (1600+ CARRIERS)
- GitHub: https://github.com/trackmage/trackmage-mcp-server
- Supports 1600+ carriers worldwide
- Features: OAuth auth, carrier detection, real-time tracking, order management
- Most comprehensive carrier coverage of any shipping MCP server

**ShipStation MCP Server**
- GitHub: https://github.com/shipstation/mcp-shipstation-api
- ShipStation API v2 integration: shipments, labels, rates, carriers, inventory, warehouses

**Parcel Tracking MCP** (17track-based)
- GitHub: https://github.com/iamfiro/parcel-tracking-mcp
- Uses 17track.net API under the hood

**ShipXY MCP Server**
- Listed on PulseMCP: https://www.pulsemcp.com/servers/garrettxu-shipxy

---

## 7. AGGREGATOR APIs (Single API, Multiple Carriers)

### ShipEngine (by Auctane/ShipStation)

**URL:** https://www.shipengine.com/
**Docs:** https://shipengine.github.io/shipengine-openapi/

**Carriers:** 200+ carriers including UPS, USPS, FedEx, DHL, XPO, Old Dominion, Estes, Saia
**Auth:** API Key

**Pricing:**
- **Free plan:** Sandbox forever free + discounted carrier access, no API usage charges for shipping with discounted carriers
- **Advanced:** 1,000 / 5,000 / 10,000 API calls/month tiers (for bringing your own carrier accounts)
- **Enterprise:** 25,000+ shipments/month, custom pricing

**Rate limits:** 429 errors on excessive requests; third-party carrier rate limits also apply

**Best for B2B:** Has LTL carrier integrations (XPO, ODFL, Estes, Saia) which is rare among aggregators

---

### Shippo

**URL:** https://goshippo.com/
**Docs:** https://docs.goshippo.com/

**Carriers:** 85+ carriers (USPS, UPS, FedEx, DHL Express, regional/international)
**Auth:** API Key
**Has MCP Server:** Yes (see above)

**Pricing:**
- **Starter (Free):** $0/month, 5 cents/label with your own carriers (waived for Shippo's default USPS/UPS/DHL)
- **Tracking API:** $0.01 per unique tracking number (for tracking numbers NOT created via Shippo)
- **Pro:** From $10/month
- API access included on ALL plans

**Rate limits:** Per-minute limits varying by endpoint and HTTP method. 429 on exceeding.

**Best for B2B:** Cheapest tracking-only option at $0.01/tracking number. MCP server is a bonus.

---

### AfterShip

**URL:** https://www.aftership.com/
**Docs:** https://www.aftership.com/docs/tracking/quickstart/api-quick-start

**Carriers:** 1,200+ carriers globally (broadest coverage of any aggregator)
**Auth:** API Key (`as-api-key` header)

**Pricing:**
- **Free:** 50 shipments/month
- **Essentials:** $9/month (includes branded tracking page)
- **Pro:** Significant price jump from Essentials
- **Premium:** $199/month (multilingual, custom API rate limits)

**Rate limits:** 10 requests/sec per org (pre-2024); endpoint-specific limits post 2024-07

**Best for B2B:** Broadest carrier coverage. Good for tracking shipments from many different carriers. Expensive at scale.

---

### EasyPost

**URL:** https://www.easypost.com/
**Docs:** https://docs.easypost.com/

**Carriers:** 100+ carriers (USPS, UPS, FedEx, DHL)
**Auth:** API Key

**Pricing:**
- **Starter (Free):** 500+ API calls free, fees for additional
- **Growth:** $200/month for 3,000 calls
- **Enterprise:** Unlimited, custom pricing

**Features:** Real-time webhooks, SmartRate API, branded tracking pages

**Best for B2B:** Good developer experience. SmartRate for optimized shipping.

---

### 17track

**URL:** https://www.17track.net/en/api
**Docs:** https://api.17track.net/en/doc

**Carriers:** 3,100+ carriers (MOST carriers of any aggregator by count)
**Auth:** API Key

**Pricing:**
- 100 free tracking queries/month
- Paid plans for additional (specifics require account setup)

**Rate limits:** 3 requests/second, max 40 tracking numbers per request

**Best for B2B:** Cheapest high-volume option for pure tracking. Great for "track anything" feature.

---

## 8. ENTERPRISE VISIBILITY PLATFORMS (For Reference)

### project44
- **URL:** https://developers.project44.com/
- **Carriers:** 265+ carrier TMS integrations, 200+ proprietary carrier systems
- **Modes:** Ocean, truckload, LTL, parcel, air, rail, intermodal
- **Pricing:** Enterprise only. Starts ~$500/user/month or ~$6,250/month minimum. Custom quotes.
- **Best for:** Full supply chain visibility. Overkill (and too expensive) for a procurement tool MVP.

### Vizion API
- **URL:** https://www.vizionapi.com/
- **Focus:** Ocean container tracking specifically
- **Data sources:** API, EDI, AIS, web crawling — 7,000 raw data points standardized to 60+ milestones
- **Pricing:** Enterprise, custom quotes only. No public pricing.
- **Best for:** Deep ocean freight visibility. Relevant if your users ship containers.

### FourKites
- Similar to project44. Enterprise pricing. Full multi-modal visibility.

---

## 9. RECOMMENDED ARCHITECTURE FOR B2B PROCUREMENT TOOL

### Phase 1 — MVP (Email Parsing Only)
- Parse tracking numbers from carrier notification emails using regex
- Identify carrier from tracking number format (FedEx: starts with certain patterns, UPS: 1Z prefix, etc.)
- Link to carrier tracking pages (zero API cost)
- Cost: $0

### Phase 2 — Basic API Tracking
- **UPS:** Direct API (FREE, OAuth2, good data) — integrate first
- **DHL Unified:** Direct API (FREE, API key, 250/day then upgrade) — integrate second
- **FedEx:** Direct API (FREE tier at 10K/day) — integrate third
- **USPS:** Direct API (FREE but 60/hr limit) or use aggregator
- **Fallback for others:** Use Shippo ($0.01/tracking) or 17track (100 free/month then paid) for any carrier not directly integrated
- Cost: ~$0-50/month for low volume

### Phase 3 — Full Aggregation
- Use ShipEngine or AfterShip for 200-1200 carrier coverage
- Add LTL carriers (XPO, ODFL, Estes) via ShipEngine or direct APIs
- Add ocean tracking via Maersk direct API + Vizion/ShipsGo for MSC and others
- Amazon Business Ordering API for Amazon procurement tracking
- Cost: $200-500/month for moderate volume

### MCP Strategy
- The UPS MCP Server (official, by UPS-API) is production-ready for AI agent integration
- Shippo MCP Server gives multi-carrier MCP access
- TrackMage MCP Server covers 1600+ carriers
- These could power an AI agent that answers "where is my order?" questions directly

### Key Technical Decisions
1. **Aggregator vs Direct:** Start with direct APIs for the Big 4 (UPS, FedEx, DHL, USPS) — they're free or cheap. Use an aggregator as fallback for everything else.
2. **Push vs Pull:** FedEx AIV and Amazon SNS offer webhooks/push. UPS and DHL require polling. Build for both.
3. **Tracking number detection:** You need a regex library that identifies carrier from tracking number format. EasyPost has this built in. Or build your own — patterns are well-documented.
4. **LTL is different:** LTL carriers use PRO numbers, not tracking numbers. Different data model (freight class, weight, pieces). Don't try to unify parcel and LTL tracking UX on day 1.
5. **Ocean is different:** Container tracking uses Bill of Lading numbers, container numbers, booking references. Timeline is weeks not days. Different milestone vocabulary (vessel departure, transshipment, customs hold, etc.).
