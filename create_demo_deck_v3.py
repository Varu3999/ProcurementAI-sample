#!/usr/bin/env python3
"""Valued AI demo deck v3 — Screenshot flow walkthrough."""

from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
import os

# Colors
EMERALD = RGBColor(0x10, 0xB9, 0x81)
DARK = RGBColor(0x1E, 0x29, 0x3B)
SLATE = RGBColor(0x64, 0x74, 0x8B)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
LIGHT_BG = RGBColor(0xF8, 0xF9, 0xFB)
RED_ACCENT = RGBColor(0xEF, 0x44, 0x44)
BLUE_ACCENT = RGBColor(0x38, 0x82, 0xF6)
AMBER = RGBColor(0xF5, 0x9E, 0x0B)
LIGHT_EMERALD = RGBColor(0xEC, 0xFD, 0xF5)

SS = "/Users/varun/Downloads/startup_ideas/procurement-ai/demo_screenshots"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

# ── Helpers ──────────────────────────────────────────────────────────────────

def add_bg(slide, color=LIGHT_BG):
    bg = slide.background; fill = bg.fill; fill.solid(); fill.fore_color.rgb = color

def add_rect(slide, l, t, w, h, color):
    s = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, l, t, w, h)
    s.fill.solid(); s.fill.fore_color.rgb = color; s.line.fill.background()
    return s

def add_rounded(slide, l, t, w, h, color):
    s = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, l, t, w, h)
    s.fill.solid(); s.fill.fore_color.rgb = color; s.line.fill.background()
    return s

def text(slide, l, t, w, h, txt, sz=18, color=DARK, bold=False, align=PP_ALIGN.LEFT):
    tb = slide.shapes.add_textbox(l, t, w, h)
    tf = tb.text_frame; tf.word_wrap = True
    p = tf.paragraphs[0]; p.text = txt; p.font.size = Pt(sz)
    p.font.color.rgb = color; p.font.bold = bold; p.alignment = align
    return tb

def bullet_box(slide, l, t, w, h, lines, sz=14):
    """lines = list of (text, bold, color)"""
    tb = slide.shapes.add_textbox(l, t, w, h)
    tf = tb.text_frame; tf.word_wrap = True
    for i, (txt, bold, c) in enumerate(lines):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.text = txt; p.font.size = Pt(sz); p.font.color.rgb = c
        p.font.bold = bold; p.space_after = Pt(3)
    return tb

def flow_slide(step_num, step_label, title, subtitle, img_path, callouts, narration=None):
    """A single flow slide: step badge + title + screenshot + callouts + optional narration."""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_bg(slide)

    # Step badge
    badge = add_rounded(slide, Inches(0.4), Inches(0.2), Inches(1.1), Inches(0.4), EMERALD)
    tf = badge.text_frame
    tf.paragraphs[0].text = f"Step {step_num}"
    tf.paragraphs[0].font.size = Pt(12); tf.paragraphs[0].font.color.rgb = WHITE
    tf.paragraphs[0].font.bold = True; tf.paragraphs[0].alignment = PP_ALIGN.CENTER
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE

    # Step label
    text(slide, Inches(1.65), Inches(0.2), Inches(4), Inches(0.4), step_label, 13, EMERALD, True)

    # Title
    text(slide, Inches(0.4), Inches(0.65), Inches(12), Inches(0.5), title, 28, DARK, True)

    # Subtitle
    text(slide, Inches(0.4), Inches(1.1), Inches(12), Inches(0.35), subtitle, 14, SLATE)

    # Screenshot
    if os.path.exists(img_path):
        img_w = Inches(9.5)
        img_h = Inches(4.57)  # ~1400:675 aspect
        img_left = Inches(0.4)
        img_top = Inches(1.55)

        # Shadow border
        add_rounded(slide, img_left - Inches(0.04), img_top - Inches(0.04),
                    img_w + Inches(0.08), img_h + Inches(0.08),
                    RGBColor(0xCB, 0xD5, 0xE1))
        slide.shapes.add_picture(img_path, img_left, img_top, img_w, img_h)

    # Right-side narration panel
    if narration:
        panel_left = Inches(10.15)
        panel_top = Inches(1.55)
        panel_w = Inches(2.95)
        panel_h = Inches(4.57)
        add_rounded(slide, panel_left, panel_top, panel_w, panel_h, WHITE)

        text(slide, panel_left + Inches(0.15), panel_top + Inches(0.1),
             panel_w - Inches(0.3), Inches(0.3), "💬 Demo Script", 12, EMERALD, True)

        bullet_box(slide, panel_left + Inches(0.15), panel_top + Inches(0.4),
                    panel_w - Inches(0.3), panel_h - Inches(0.5), narration, 11)

    # Bottom callouts
    if callouts:
        callout_y = Inches(6.3)
        callout_w = Inches(12.5 / len(callouts))
        for i, c in enumerate(callouts):
            x = Inches(0.4) + Inches(i * (12.5 / len(callouts)))
            # Green dot
            dot = add_rect(slide, x, callout_y + Inches(0.06), Inches(0.12), Inches(0.12), EMERALD)
            text(slide, x + Inches(0.2), callout_y, callout_w - Inches(0.3), Inches(0.5), c, 11, DARK, False)

    # Progress bar at bottom
    total_steps = 12
    bar_y = Inches(7.15)
    bar_w = Inches(12.5)
    bar_left = Inches(0.4)
    # Background bar
    add_rect(slide, bar_left, bar_y, bar_w, Inches(0.08), RGBColor(0xE2, 0xE8, 0xF0))
    # Progress fill
    fill_w = Inches(12.5 * step_num / total_steps)
    add_rect(slide, bar_left, bar_y, fill_w, Inches(0.08), EMERALD)
    text(slide, bar_left + bar_w + Inches(0.1), bar_y - Inches(0.05), Inches(0.8), Inches(0.2),
         f"{step_num}/{total_steps}", 9, SLATE)

    return slide


# ═════════════════════════════════════════════════════════════════════════════
# SLIDE 1: Title
# ═════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, DARK)
add_rect(slide, Inches(0), Inches(0), Inches(13.333), Inches(0.06), EMERALD)

logo = add_rounded(slide, Inches(6.0), Inches(1.5), Inches(0.7), Inches(0.7), EMERALD)
tf = logo.text_frame
tf.paragraphs[0].text = "V"; tf.paragraphs[0].font.size = Pt(32)
tf.paragraphs[0].font.color.rgb = WHITE; tf.paragraphs[0].font.bold = True
tf.paragraphs[0].alignment = PP_ALIGN.CENTER; tf.vertical_anchor = MSO_ANCHOR.MIDDLE

text(slide, Inches(0), Inches(2.5), Inches(13.333), Inches(1), "Valued AI", 52, WHITE, True, PP_ALIGN.CENTER)
text(slide, Inches(0), Inches(3.5), Inches(13.333), Inches(0.6),
     "AI-Powered Procurement for Manufacturing", 26, EMERALD, False, PP_ALIGN.CENTER)

# Separator line
add_rect(slide, Inches(5.5), Inches(4.3), Inches(2.3), Inches(0.02), EMERALD)

text(slide, Inches(0), Inches(4.6), Inches(13.333), Inches(0.5),
     "Product Walkthrough — Coreshell Technologies", 18, SLATE, False, PP_ALIGN.CENTER)
text(slide, Inches(0), Inches(5.3), Inches(13.333), Inches(0.5),
     "\"Let me show you how a real order flows through the system\"", 16,
     RGBColor(0x6E, 0xE7, 0xB7), False, PP_ALIGN.CENTER)
text(slide, Inches(0), Inches(6.6), Inches(13.333), Inches(0.4),
     "February 2026", 13, SLATE, False, PP_ALIGN.CENTER)

# ═════════════════════════════════════════════════════════════════════════════
# SLIDE 2: The Problem (quick)
# ═════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
text(slide, Inches(0.8), Inches(0.5), Inches(11), Inches(0.7),
     "Today's Procurement Reality", 36, DARK, True)
add_rect(slide, Inches(0.8), Inches(1.15), Inches(1.5), Inches(0.05), EMERALD)

probs = [
    ("📧", "Vendor Comms in Email", "Quotes, POs, invoices buried in inboxes. Copy-pasting between email and spreadsheets."),
    ("📊", "No Unified View", "Vendor POs and Amazon/McMaster orders tracked in completely different systems."),
    ("👥", "Team Silos", "Engineers request → SC procures → Finance pays. Each role has zero visibility into the others."),
    ("⏰", "Missed Deadlines", "No automated alerts. Orders go overdue because nobody noticed the lead time math."),
]
for i, (icon, title, desc) in enumerate(probs):
    x = Inches(0.6 + (i % 2) * 6.3)
    y = Inches(1.6 + (i // 2) * 2.6)
    card = add_rounded(slide, x, y, Inches(6), Inches(2.2), WHITE)
    text(slide, x + Inches(0.3), y + Inches(0.15), Inches(0.6), Inches(0.6), icon, 32, DARK)
    text(slide, x + Inches(1.0), y + Inches(0.2), Inches(4.7), Inches(0.4), title, 22, DARK, True)
    text(slide, x + Inches(1.0), y + Inches(0.7), Inches(4.7), Inches(1.3), desc, 15, SLATE)

# Arrow to solution
text(slide, Inches(0), Inches(6.8), Inches(13.333), Inches(0.5),
     "Let's see how Valued AI solves this →", 18, EMERALD, True, PP_ALIGN.CENTER)

# ═════════════════════════════════════════════════════════════════════════════
# SLIDE 3: "Let's follow a real order"
# ═════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, DARK)

text(slide, Inches(0), Inches(1.5), Inches(13.333), Inches(1),
     "Let's Follow a Real Order", 44, WHITE, True, PP_ALIGN.CENTER)
text(slide, Inches(0), Inches(2.5), Inches(13.333), Inches(0.8),
     "PO-2024-1861: Slot Die Coating Head + Doctor Blade", 22, EMERALD, False, PP_ALIGN.CENTER)

add_rect(slide, Inches(4), Inches(3.5), Inches(5.3), Inches(0.02), RGBColor(0x47, 0x55, 0x69))

# Flow summary
steps = [
    ("Engineer\nRequests", "1"),
    ("SC Sees It\non Dashboard", "2"),
    ("Pipeline\nBoard", "3"),
    ("Vendor\nQuotes", "4"),
    ("Order\nDetail", "5"),
    ("Finance\nReviews", "6"),
]
for i, (label, num) in enumerate(steps):
    x = Inches(0.8 + i * 2.05)
    y = Inches(4.0)
    circle = add_rounded(slide, x, y, Inches(0.5), Inches(0.5), EMERALD)
    tf = circle.text_frame
    tf.paragraphs[0].text = num; tf.paragraphs[0].font.size = Pt(16)
    tf.paragraphs[0].font.color.rgb = WHITE; tf.paragraphs[0].font.bold = True
    tf.paragraphs[0].alignment = PP_ALIGN.CENTER; tf.vertical_anchor = MSO_ANCHOR.MIDDLE

    text(slide, x - Inches(0.3), y + Inches(0.6), Inches(1.1), Inches(0.7),
         label, 12, RGBColor(0x94, 0xA3, 0xB8), False, PP_ALIGN.CENTER)

    if i < 5:
        text(slide, x + Inches(0.5), y + Inches(0.1), Inches(1.5), Inches(0.3),
             "→", 18, RGBColor(0x47, 0x55, 0x69), False, PP_ALIGN.CENTER)

text(slide, Inches(0), Inches(6.2), Inches(13.333), Inches(0.5),
     "Plus: Marketplace orders, vendor management, and AI analytics", 15, SLATE, False, PP_ALIGN.CENTER)

# ═════════════════════════════════════════════════════════════════════════════
# FLOW SLIDES (Steps 1-12)
# ═════════════════════════════════════════════════════════════════════════════

# Step 1: Engineer submits request
flow_slide(1, "ENGINEER REQUESTS",
    "James Chen Submits a Purchase Request",
    "He needs a Slot Die Coating Head + Doctor Blade for the electrode coating line",
    f"{SS}/06_new_request_vendor.png",
    ["Picks 'Vendor PO' for custom parts from MTI Corporation",
     "Enters specs: 200mm width, compatible with MSK-AFA-III",
     "Sets budget ($3,500) and need-by date (Feb 28)"],
    [("\"James is an engineer at Coreshell. He needs a custom coating head.\"", False, DARK),
     ("", False, DARK),
     ("\"He opens Valued AI, clicks New Request, fills in the specs.\"", False, DARK),
     ("", False, DARK),
     ("\"He picks MTI Corporation as the preferred vendor.\"", False, DARK),
     ("", False, DARK),
     ("\"Clicks submit — done. Now procurement takes over.\"", False, EMERALD)]
)

# Step 2: Prisha's dashboard lights up
flow_slide(2, "SC GETS NOTIFIED",
    "Prisha's Dashboard: New Action Item Appears",
    "The request flows to Prisha's supply chain dashboard with all context",
    f"{SS}/01_dashboard_sc.png",
    ["KPI cards update: Action Needed count goes up",
     "Action item appears: 'Review quote from MTI — coating head parts'",
     "At Risk panel flags overdue items automatically"],
    [("\"Prisha is Supply Chain lead. This is her home screen.\"", False, DARK),
     ("", False, DARK),
     ("\"She sees 3 action items — including James's new request.\"", False, DARK),
     ("", False, DARK),
     ("\"She also sees at-risk orders and shipments in transit.\"", False, DARK),
     ("", False, DARK),
     ("\"Everything she needs to know — one screen.\"", False, EMERALD)]
)

# Step 3: Pipeline view
flow_slide(3, "PIPELINE BOARD",
    "She Opens the Pipeline — Kanban View of All Orders",
    "Every vendor PO at every stage, draggable cards with key details",
    f"{SS}/02_pipeline_vendor.png",
    ["Each card shows: order ID, items, vendor, amount, assignee",
     "PO-2024-1861 is in QUOTING stage — waiting for MTI's quote",
     "Red badge = overdue, assignee tags show who owns each order"],
    [("\"This is the pipeline — like a Trello board for procurement.\"", False, DARK),
     ("", False, DARK),
     ("\"She can see every order at every stage.\"", False, DARK),
     ("", False, DARK),
     ("\"James's order is in Quoting — the RFQ email was auto-sent to MTI.\"", False, DARK),
     ("", False, DARK),
     ("\"Let's click into it...\"", False, EMERALD)]
)

# Step 4: Order detail — top
flow_slide(4, "ORDER DETAIL",
    "She Clicks Into PO-2024-1861",
    "Full order context: stage tracker, AI draft reply, order details — all in one place",
    f"{SS}/05_order_detail_top.png",
    ["Visual stage tracker shows exactly where this order is",
     "AI Draft: ready-to-send email reply to vendor",
     "Order Details panel: specs, quantity, amount, project, requester"],
    [("\"Here's the full order page.\"", False, DARK),
     ("", False, DARK),
     ("\"Stage tracker at the top — currently in Quoting.\"", False, DARK),
     ("", False, DARK),
     ("\"The AI has already drafted a reply to MTI.\"", False, DARK),
     ("", False, DARK),
     ("\"One click to send, or regenerate for a different tone.\"", False, EMERALD)]
)

# Step 5: Email thread — vendor responded
flow_slide(5, "VENDOR RESPONDS",
    "MTI Sends Back a Quote — AI Captures Everything",
    "The email thread shows the full conversation. AI extracts price, lead time, and terms.",
    f"{SS}/05b_order_detail_email.png",
    ["Full email thread with vendor quote: $2,400 + $800 = $3,200",
     "Lead time: 4 weeks — AI flags this as AT RISK (exceeds need date Feb 28)",
     "Documents auto-attached: Quote_MTI_Feb7.pdf"],
    [("\"MTI replied with a quote — $3,200 total.\"", False, DARK),
     ("", False, DARK),
     ("\"But look — lead time is 4 weeks.\"", False, DARK),
     ("\"James needs it by Feb 28.\"", False, DARK),
     ("\"AI flagged this as AT RISK automatically.\"", False, RED_ACCENT),
     ("", False, DARK),
     ("\"Prisha can now advance to PO Created or negotiate.\"", False, EMERALD)]
)

# Step 6: Orders list
flow_slide(6, "ALL ORDERS",
    "She Can See Every Order in a Table View",
    "Filter by type (Vendor/Marketplace), search by any field, see all stages at a glance",
    f"{SS}/04_orders_list.png",
    ["9 orders total: 6 vendor POs + 3 marketplace",
     "Filter tabs: All Orders, Vendor (6), Marketplace (3), At Risk (2)",
     "Each row: order ID, type, vendor, items, amount, stage, assignee"],
    [("\"She can also switch to the table view for a quick overview.\"", False, DARK),
     ("", False, DARK),
     ("\"Filter by vendor vs marketplace, search by anything.\"", False, DARK),
     ("", False, DARK),
     ("\"Click any row to jump into that order's detail page.\"", False, EMERALD)]
)

# Step 7: Vendors
flow_slide(7, "VENDOR MANAGEMENT",
    "Vendor Database with Performance Tracking",
    "6 active vendors with contacts, categories, spend, lead times, and star ratings",
    f"{SS}/07_vendors.png",
    ["Each vendor: name, email, contact person, category",
     "Total spend and average lead time tracked automatically",
     "Star ratings based on delivery performance history"],
    [("\"All vendors in one place.\"", False, DARK),
     ("", False, DARK),
     ("\"Prisha can see who's reliable, who's expensive.\"", False, DARK),
     ("", False, DARK),
     ("\"Umicore: $210K spent, 6-week lead, 5 stars.\"", False, DARK),
     ("\"Precision Parts: only 3 stars — maybe find an alternative.\"", False, EMERALD)]
)

# Step 8: Marketplace — cart builder
flow_slide(8, "MARKETPLACE FLOW",
    "Meanwhile: James Also Needs Lab Supplies from Amazon",
    "He builds a cart right in Valued AI — paste product URLs or enter items manually",
    f"{SS}/06b_new_request_marketplace.png",
    ["Selects Marketplace → picks Amazon Business",
     "Cart Builder: add items with name, quantity, price",
     "Paste Amazon product URLs directly — no copy-paste needed"],
    [("\"Not everything is a custom vendor order.\"", False, DARK),
     ("", False, DARK),
     ("\"For Amazon/McMaster/eBay, engineers build a cart.\"", False, DARK),
     ("", False, DARK),
     ("\"Paste the Amazon link, add qty and price.\"", False, DARK),
     ("", False, DARK),
     ("\"Submits for approval → Prisha reviews → places order.\"", False, EMERALD)]
)

# Step 9: Marketplace pipeline
flow_slide(9, "MARKETPLACE PIPELINE",
    "Marketplace Orders Have Their Own Pipeline",
    "Request → Approval → Cart Created → Ordered → Shipped → Delivered",
    f"{SS}/03b_pipeline_marketplace_shipped.png",
    ["Different stages than vendor POs — optimized for marketplace flow",
     "Progress bars show fulfillment percentage for each order",
     "Cart item count visible (e.g., '4 items in cart')"],
    [("\"Marketplace orders get their own pipeline.\"", False, DARK),
     ("", False, DARK),
     ("\"Simpler flow — no quoting or invoicing.\"", False, DARK),
     ("", False, DARK),
     ("\"Progress bars show how much of the order has arrived.\"", False, DARK),
     ("", False, DARK),
     ("\"Toggle between vendor and marketplace with one click.\"", False, EMERALD)]
)

# Step 10: Engineer view
flow_slide(10, "ENGINEER'S VIEW",
    "James Checks His Orders — Engineer Dashboard",
    "He only sees his own orders — action items, status, and arrival dates",
    f"{SS}/09_engineer_dashboard.png",
    ["'My Orders' — only orders James requested, not the full pipeline",
     "Action items: confirm specs, acknowledge delivery",
     "Simple table: order, item, vendor, stage, ETA, on-track status"],
    [("\"James doesn't need the full procurement view.\"", False, DARK),
     ("", False, DARK),
     ("\"He sees just his orders — is my stuff coming?\"", False, DARK),
     ("", False, DARK),
     ("\"Action items tell him what HE needs to do.\"", False, DARK),
     ("", False, DARK),
     ("\"No invoice details, no vendor negotiations. Clean.\"", False, EMERALD)]
)

# Step 11: Finance view
flow_slide(11, "FINANCE'S VIEW",
    "Sarah Reviews Invoices — Finance Dashboard",
    "She sees what needs to be paid, what's been paid, and pending payments",
    f"{SS}/10_finance_dashboard.png",
    ["KPIs: Invoices to Review ($22.5K pending), Paid This Period ($8.3K)",
     "One-click invoice review and approval",
     "Recently completed payments log with amounts and status"],
    [("\"Sarah in Finance has her own view.\"", False, DARK),
     ("", False, DARK),
     ("\"She sees invoices waiting for review.\"", False, DARK),
     ("", False, DARK),
     ("\"One click to review, one click to approve.\"", False, DARK),
     ("", False, DARK),
     ("\"No engineering details. Just the money stuff.\"", False, EMERALD)]
)

# Step 12: Analytics
flow_slide(12, "ANALYTICS",
    "Procurement Intelligence for Leadership",
    "Real-time spend analysis, vendor performance, and AI-powered recommendations",
    f"{SS}/08_analytics_top.png",
    ["Total Spend $69.3K across 9 orders, 2 at risk",
     "Spend by Vendor — see where money goes",
     "AI Insights: risk alerts, vendor concentration warnings"],
    [("\"Finally — the analytics page.\"", False, DARK),
     ("", False, DARK),
     ("\"Total spend, active orders, at-risk count.\"", False, DARK),
     ("", False, DARK),
     ("\"AI-generated insights at the bottom:\"", False, DARK),
     ("\"• 2 orders at risk — follow up\"", False, RED_ACCENT),
     ("\"• Umicore = 32% of spend — diversify\"", False, AMBER),
     ("\"• Marketplace is faster — shift MRO there\"", False, EMERALD)]
)

# ═════════════════════════════════════════════════════════════════════════════
# SLIDE: Analytics deep dive (bonus)
# ═════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)
text(slide, Inches(0.5), Inches(0.2), Inches(6), Inches(0.5), "Analytics Deep Dive", 28, DARK, True)
text(slide, Inches(0.5), Inches(0.65), Inches(10), Inches(0.3),
     "Vendor performance, project spend, pipeline distribution, and AI insights", 14, SLATE)

# Two screenshots side by side
imgs = [
    (f"{SS}/08b_analytics_middle.png", "Pipeline Distribution + Vendor Performance"),
    (f"{SS}/08c_analytics_insights.png", "Spend by Project + AI Procurement Insights"),
]
for i, (path, label) in enumerate(imgs):
    x = Inches(0.3 + i * 6.5)
    if os.path.exists(path):
        add_rounded(slide, x - Inches(0.03), Inches(1.05 - 0.03),
                    Inches(6.3 + 0.06), Inches(3.03 + 0.06), RGBColor(0xCB, 0xD5, 0xE1))
        slide.shapes.add_picture(path, x, Inches(1.05), Inches(6.3), Inches(3.03))
    text(slide, x, Inches(4.2), Inches(6.3), Inches(0.3), label, 12, EMERALD, True, PP_ALIGN.CENTER)

# AI Insights callout
insights_card = add_rounded(slide, Inches(0.5), Inches(4.7), Inches(12.3), Inches(2.5), WHITE)
text(slide, Inches(0.8), Inches(4.85), Inches(5), Inches(0.4), "🤖 AI Procurement Insights", 20, EMERALD, True)

insight_lines = [
    ("These are auto-generated from your procurement data — no manual analysis needed:", True, DARK),
    ("", False, DARK),
    ("⚠️  2 orders at risk — consider following up with vendors to prevent delays on PO-2024-1861, MKT-2024-044", False, RED_ACCENT),
    ("📊  Top vendor Umicore accounts for 32% of total spend. Consider diversifying for better risk management.", False, AMBER),
    ("🚀  Marketplace orders have faster fulfillment — evaluate shifting more MRO purchases to marketplace channels.", False, BLUE_ACCENT),
    ("🔴  1 overdue order requiring immediate attention.", False, RED_ACCENT),
]
bullet_box(slide, Inches(0.8), Inches(5.3), Inches(11.5), Inches(1.8), insight_lines, 13)

# ═════════════════════════════════════════════════════════════════════════════
# SLIDE: What's Next
# ═════════════════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

text(slide, Inches(0.8), Inches(0.3), Inches(11), Inches(0.7),
     "What's Next: From Demo to Production", 36, DARK, True)
add_rect(slide, Inches(0.8), Inches(0.95), Inches(1.5), Inches(0.05), EMERALD)

phases = [
    ("Now ✓", "Interactive Demo", [
        "Role-based dashboards (SC, Engineer, Finance)",
        "Dual pipeline: Vendor PO + Marketplace",
        "AI email drafting & vendor communication",
        "Order detail with email thread + documents",
        "Analytics with AI insights",
        "Cart builder for marketplace orders",
    ], EMERALD),
    ("Next", "Production MVP", [
        "Real email integration (Gmail / Outlook)",
        "AI auto-parsing of vendor replies",
        "Actual marketplace API connections",
        "User authentication & permissions",
        "Real-time push notifications",
        "Document storage (S3 / GCS)",
    ], BLUE_ACCENT),
    ("Future", "AI Superpowers", [
        "Auto-negotiate with vendors (AI agent)",
        "Price comparison across vendors",
        "Predictive lead time estimation",
        "Budget forecasting by project",
        "Supplier risk scoring",
        "Auto-reorder for recurring materials",
    ], DARK),
]

for i, (phase, title, bullets, color) in enumerate(phases):
    x = Inches(0.5 + i * 4.2)

    badge = add_rounded(slide, x, Inches(1.3), Inches(1.1), Inches(0.4), color)
    tf = badge.text_frame
    tf.paragraphs[0].text = phase; tf.paragraphs[0].font.size = Pt(12)
    tf.paragraphs[0].font.color.rgb = WHITE; tf.paragraphs[0].font.bold = True
    tf.paragraphs[0].alignment = PP_ALIGN.CENTER; tf.vertical_anchor = MSO_ANCHOR.MIDDLE

    text(slide, x + Inches(1.3), Inches(1.3), Inches(2.5), Inches(0.4), title, 18, color, True)

    card = add_rounded(slide, x, Inches(1.9), Inches(3.9), Inches(4.5), WHITE)
    lines = [(f"✓  {b}", False, SLATE) for b in bullets]
    bullet_box(slide, x + Inches(0.2), Inches(2.1), Inches(3.5), Inches(4.0), lines, 14)

cta = add_rounded(slide, Inches(0.8), Inches(6.7), Inches(11.7), Inches(0.5), EMERALD)
tf = cta.text_frame
tf.paragraphs[0].text = "Ready to pilot with Coreshell's procurement team? Let's discuss timeline and integration."
tf.paragraphs[0].font.size = Pt(15); tf.paragraphs[0].font.color.rgb = WHITE
tf.paragraphs[0].font.bold = True; tf.paragraphs[0].alignment = PP_ALIGN.CENTER
tf.vertical_anchor = MSO_ANCHOR.MIDDLE

# ═════════════════════════════════════════════════════════════════════════════
# Save
# ═════════════════════════════════════════════════════════════════════════════
out = "/Users/varun/Downloads/startup_ideas/procurement-ai/Valued_AI_Demo_Deck.pptx"
prs.save(out)
print(f"✅ Saved: {out}")
print(f"   {len(prs.slides)} slides")
