#!/usr/bin/env python3
"""Create Valued AI demo deck WITH embedded screenshots."""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE
import os

# Brand colors
EMERALD = RGBColor(0x10, 0xB9, 0x81)
DARK = RGBColor(0x1E, 0x29, 0x3B)
SLATE = RGBColor(0x64, 0x74, 0x8B)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
LIGHT_BG = RGBColor(0xF8, 0xF9, 0xFB)
RED_ACCENT = RGBColor(0xEF, 0x44, 0x44)
BLUE_ACCENT = RGBColor(0x38, 0x82, 0xF6)
AMBER = RGBColor(0xF5, 0x9E, 0x0B)

SS = "/Users/varun/Downloads/startup_ideas/procurement-ai/demo_screenshots"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

def add_bg(slide, color=LIGHT_BG):
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color

def add_shape(slide, left, top, width, height, color):
    shape = slide.shapes.add_shape(MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()
    return shape

def add_rect(slide, left, top, width, height, color):
    shape = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, left, top, width, height)
    shape.fill.solid()
    shape.fill.fore_color.rgb = color
    shape.line.fill.background()
    return shape

def add_text_box(slide, left, top, width, height, text, font_size=18, color=DARK, bold=False, alignment=PP_ALIGN.LEFT):
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(font_size)
    p.font.color.rgb = color
    p.font.bold = bold
    p.alignment = alignment
    return txBox

def add_multiline_text(slide, left, top, width, height, lines, font_size=16, color=DARK):
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    for i, (text, bold, c) in enumerate(lines):
        if i == 0:
            p = tf.paragraphs[0]
        else:
            p = tf.add_paragraph()
        p.text = text
        p.font.size = Pt(font_size)
        p.font.color.rgb = c
        p.font.bold = bold
        p.space_after = Pt(4)
    return txBox

def add_screenshot_slide(title, subtitle, img_path, callouts=None):
    """Add a slide with title + full-width screenshot + optional callouts."""
    slide = prs.slides.add_slide(prs.slide_layouts[6])
    add_bg(slide)
    add_text_box(slide, Inches(0.5), Inches(0.15), Inches(10), Inches(0.5), title, 28, DARK, True)
    add_text_box(slide, Inches(0.5), Inches(0.6), Inches(10), Inches(0.35), subtitle, 14, SLATE)

    # Add screenshot image — scale to fit nicely
    if os.path.exists(img_path):
        # The images are 2800x1800 (retina). Display at ~12" wide to fill the slide.
        img_width = Inches(12.3)
        img_height = Inches(5.93)  # maintain 1400:675 aspect ratio roughly
        left = Inches(0.5)
        top = Inches(1.0)

        # Add subtle shadow background
        shadow = add_shape(slide, left - Inches(0.03), top - Inches(0.03),
                          img_width + Inches(0.06), img_height + Inches(0.06),
                          RGBColor(0xE2, 0xE8, 0xF0))

        slide.shapes.add_picture(img_path, left, top, img_width, img_height)

    if callouts:
        for i, text in enumerate(callouts):
            add_text_box(slide, Inches(0.5) + Inches(i * 4.1), Inches(7.1), Inches(4), Inches(0.3),
                        f"→ {text}", 11, EMERALD, True)

    return slide

# ============================================================
# SLIDE 1: Title Slide
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, DARK)

add_rect(slide, Inches(0), Inches(0), Inches(13.333), Inches(0.08), EMERALD)

logo = add_shape(slide, Inches(5.8), Inches(1.8), Inches(0.6), Inches(0.6), EMERALD)
tf = logo.text_frame
tf.paragraphs[0].text = "V"
tf.paragraphs[0].font.size = Pt(28)
tf.paragraphs[0].font.color.rgb = WHITE
tf.paragraphs[0].font.bold = True
tf.paragraphs[0].alignment = PP_ALIGN.CENTER
tf.vertical_anchor = MSO_ANCHOR.MIDDLE

add_text_box(slide, Inches(0), Inches(2.6), Inches(13.333), Inches(1),
             "Valued AI", 48, WHITE, True, PP_ALIGN.CENTER)
add_text_box(slide, Inches(0), Inches(3.4), Inches(13.333), Inches(0.6),
             "AI-Powered Procurement for Manufacturing", 24, EMERALD, False, PP_ALIGN.CENTER)
add_text_box(slide, Inches(0), Inches(4.4), Inches(13.333), Inches(0.6),
             "Product Demo — Coreshell Technologies", 18, SLATE, False, PP_ALIGN.CENTER)
add_text_box(slide, Inches(0), Inches(6.5), Inches(13.333), Inches(0.5),
             "February 2026", 14, SLATE, False, PP_ALIGN.CENTER)

# ============================================================
# SLIDE 2: The Problem
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(11), Inches(0.7),
             "The Problem: Procurement is Broken", 36, DARK, True)
add_rect(slide, Inches(0.8), Inches(1.15), Inches(2), Inches(0.05), EMERALD)

problems = [
    ("📧  Buried in Email", "Quotes, POs, invoices scattered across inboxes. No single source of truth for order status."),
    ("⏰  Manual Tracking", "Excel spreadsheets and sticky notes to track orders. Missed deadlines, duplicate orders, no visibility."),
    ("🔄  Two Worlds", "Vendor POs (custom parts) vs. marketplace (Amazon, McMaster). Completely different workflows, no unified view."),
    ("👥  Siloed Teams", "Engineers, procurement, and finance each see a different slice. No shared context, constant back-and-forth."),
]

for i, (title, desc) in enumerate(problems):
    y = Inches(1.6 + i * 1.35)
    card = add_shape(slide, Inches(0.8), y, Inches(11.7), Inches(1.15), WHITE)
    add_text_box(slide, Inches(1.1), y + Inches(0.1), Inches(10), Inches(0.4), title, 20, DARK, True)
    add_text_box(slide, Inches(1.1), y + Inches(0.5), Inches(10.5), Inches(0.6), desc, 15, SLATE)

# ============================================================
# SLIDE 3: The Solution
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(11), Inches(0.7),
             "Valued AI: One Platform for All Procurement", 36, DARK, True)
add_rect(slide, Inches(0.8), Inches(1.15), Inches(2), Inches(0.05), EMERALD)

features = [
    ("🎯  Unified Pipeline", "Both vendor POs and marketplace orders in one kanban view.\n7-stage vendor pipeline + 6-stage marketplace pipeline."),
    ("🤖  AI-Powered Comms", "Auto-draft emails to vendors based on order context.\nAI reads vendor replies and updates order status."),
    ("👁️  Role-Based Views", "SC/Procurement sees full pipeline + action items.\nEngineers see their orders. Finance sees invoices."),
    ("📊  Real-Time Analytics", "Spend by vendor, project, and order type.\nAI-generated procurement insights and risk alerts."),
]

for i, (title, desc) in enumerate(features):
    x = Inches(0.8 + (i % 2) * 6.2)
    y = Inches(1.6 + (i // 2) * 2.5)
    card = add_shape(slide, x, y, Inches(5.8), Inches(2.1), WHITE)
    add_text_box(slide, x + Inches(0.3), y + Inches(0.2), Inches(5.2), Inches(0.4), title, 22, DARK, True)
    add_text_box(slide, x + Inches(0.3), y + Inches(0.7), Inches(5.2), Inches(1.2), desc, 15, SLATE)

# ============================================================
# SLIDE 4: SC Dashboard (Screenshot)
# ============================================================
add_screenshot_slide(
    "SC / Procurement Dashboard",
    "Prisha's home screen — KPIs, action items, at-risk orders, and shipment tracking at a glance",
    f"{SS}/01_dashboard_sc.png",
    ["KPI cards: Action Needed, In Transit, Active Orders, Total Spend",
     "Action items with overdue alerts and direct links",
     "At Risk + Shipment Tracking panels"]
)

# ============================================================
# SLIDE 5: Pipeline - Vendor (Screenshot)
# ============================================================
add_screenshot_slide(
    "Pipeline: Vendor PO Kanban",
    "Track all vendor purchase orders through 7 stages — from Request to Delivered",
    f"{SS}/02_pipeline_vendor.png",
    ["Cards show order ID, items, vendor, amount, assignee",
     "Color-coded urgency: red for overdue, yellow for at-risk",
     "Click any card to open full order detail"]
)

# ============================================================
# SLIDE 6: Pipeline - Marketplace (Screenshot)
# ============================================================
add_screenshot_slide(
    "Pipeline: Marketplace Orders",
    "Amazon, McMaster, eBay orders with progress bars and cart tracking",
    f"{SS}/03b_pipeline_marketplace_shipped.png",
    ["Different stages: Request → Approval → Cart → Ordered → Shipped → Delivered",
     "Progress bars show fulfillment percentage",
     "Cart item count visible on each card"]
)

# ============================================================
# SLIDE 7: Orders List (Screenshot)
# ============================================================
add_screenshot_slide(
    "All Orders: Filterable Table View",
    "See every order at once — filter by type (Vendor/Marketplace), search, and sort",
    f"{SS}/04_orders_list.png",
    ["Filter tabs: All Orders, Vendor, Marketplace, At Risk",
     "Shows stage, assignee, time in stage, and need-by date",
     "Search by order ID, vendor, items, or project"]
)

# ============================================================
# SLIDE 8: Order Detail - Top (Screenshot)
# ============================================================
add_screenshot_slide(
    "Order Detail: Full Context in One Place",
    "PO-2024-1861 — MTI Corporation · Slot Die Coating Head (At Risk, Quoting stage)",
    f"{SS}/05_order_detail_top.png",
    ["Progress tracker shows current stage visually",
     "AI Draft reply with Send Email / Regenerate buttons",
     "Order Details panel with specs, quantity, amount, project"]
)

# ============================================================
# SLIDE 9: Order Detail - Email Thread (Screenshot)
# ============================================================
add_screenshot_slide(
    "Order Detail: Email Thread & Documents",
    "Full vendor communication history with auto-extracted quote details",
    f"{SS}/05b_order_detail_email.png",
    ["Email thread shows vendor quotes with pricing breakdown",
     "Documents panel: quotes and invoices auto-attached",
     "Stage History: full audit trail with timestamps"]
)

# ============================================================
# SLIDE 10: New Request - Vendor PO (Screenshot)
# ============================================================
add_screenshot_slide(
    "New Request: Vendor PO Form",
    "Engineers submit purchase requests with specs, quantities, and preferred vendors",
    f"{SS}/06_new_request_vendor.png",
    ["Item description with technical specs",
     "Preferred vendor selection from vendor database",
     "Budget estimate, needed-by date, and project assignment"]
)

# ============================================================
# SLIDE 11: New Request - Marketplace Cart (Screenshot)
# ============================================================
add_screenshot_slide(
    "New Request: Marketplace Cart Builder",
    "Build shopping carts from Amazon, McMaster, eBay — paste product URLs directly",
    f"{SS}/06b_new_request_marketplace.png",
    ["Select marketplace: Amazon, McMaster, eBay",
     "Paste product URLs or enter items manually",
     "Cart Builder with item name, quantity, and price fields"]
)

# ============================================================
# SLIDE 12: Vendors (Screenshot)
# ============================================================
add_screenshot_slide(
    "Vendor Management",
    "All vendors with contacts, categories, spend history, lead times, and performance ratings",
    f"{SS}/07_vendors.png",
    ["6 active vendors with email contacts",
     "Category tags: Battery Materials, Chemicals, Custom Machining...",
     "Star ratings based on delivery performance"]
)

# ============================================================
# SLIDE 13: Analytics - Top (Screenshot)
# ============================================================
add_screenshot_slide(
    "Analytics: Procurement Intelligence",
    "Real-time KPIs, spend breakdown, and order distribution",
    f"{SS}/08_analytics_top.png",
    ["KPI Cards: Total Spend $69.3K, 7 Active, 2 At Risk, 100% On-Time",
     "Spend by Vendor: horizontal bar chart",
     "Order Type Split: donut chart (Vendor PO vs Marketplace)"]
)

# ============================================================
# SLIDE 14: Analytics - AI Insights (Screenshot)
# ============================================================
add_screenshot_slide(
    "Analytics: AI-Powered Insights",
    "Vendor performance rankings, project spend tracking, and AI procurement recommendations",
    f"{SS}/08c_analytics_insights.png",
    ["Spend by Project: track costs per production line",
     "Vendor Performance table with star ratings",
     "AI Insights: risk alerts, concentration warnings, optimization suggestions"]
)

# ============================================================
# SLIDE 15: Engineer Dashboard (Screenshot)
# ============================================================
add_screenshot_slide(
    "Engineer View: My Orders",
    "James Chen sees only his orders — action items, order status, and ETA tracking",
    f"{SS}/09_engineer_dashboard.png",
    ["Simplified KPIs: My Active Orders, Action Needed, Arriving Soon",
     "Action items: confirm specs, receipt confirmations",
     "Order table with stage, ETA, and on-track status"]
)

# ============================================================
# SLIDE 16: Finance Dashboard (Screenshot)
# ============================================================
add_screenshot_slide(
    "Finance View: Invoices & Payments",
    "Sarah Kim manages invoicing and payments — review, approve, and track payment terms",
    f"{SS}/10_finance_dashboard.png",
    ["KPIs: Invoices to Review, Paid This Period, Pending Payment",
     "Invoices Pending Review with one-click approve button",
     "Recently Completed payments log"]
)

# ============================================================
# SLIDE 17: What's Next
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(11), Inches(0.7),
             "What's Next: From Demo to Production", 36, DARK, True)
add_rect(slide, Inches(0.8), Inches(0.95), Inches(2), Inches(0.05), EMERALD)

phases = [
    ("Now ✓", "Interactive Demo",
     ["Role-based dashboards (SC, Engineer, Finance)",
      "Dual pipeline: Vendor PO + Marketplace",
      "AI email drafting & vendor communication",
      "Order detail with full email thread",
      "Analytics with AI insights",
      "Cart builder for marketplace orders"],
     EMERALD),
    ("Next", "Production MVP",
     ["Real email integration (Gmail/Outlook)",
      "AI auto-parsing of vendor replies",
      "Actual marketplace API connections",
      "User authentication & permissions",
      "Real-time notifications",
      "Document storage (S3/GCS)"],
     BLUE_ACCENT),
    ("Future", "AI Superpowers",
     ["Auto-negotiate with vendors (AI agent)",
      "Price comparison across vendors",
      "Predictive lead time estimation",
      "Budget forecasting by project",
      "Supplier risk scoring",
      "Auto-reorder for recurring materials"],
     DARK),
]

for i, (phase, title, bullets, color) in enumerate(phases):
    x = Inches(0.5 + i * 4.2)

    phase_shape = add_shape(slide, x, Inches(1.3), Inches(1.2), Inches(0.45), color)
    tf = phase_shape.text_frame
    tf.paragraphs[0].text = phase
    tf.paragraphs[0].font.size = Pt(13)
    tf.paragraphs[0].font.color.rgb = WHITE
    tf.paragraphs[0].font.bold = True
    tf.paragraphs[0].alignment = PP_ALIGN.CENTER
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE

    add_text_box(slide, x + Inches(1.4), Inches(1.3), Inches(2.5), Inches(0.45), title, 18, color, True)

    card = add_shape(slide, x, Inches(1.9), Inches(3.9), Inches(4.5), WHITE)
    lines = [(f"✓  {b}", False, SLATE) for b in bullets]
    add_multiline_text(slide, x + Inches(0.2), Inches(2.1), Inches(3.5), Inches(4.0), lines, 14)

callout = add_shape(slide, Inches(0.8), Inches(6.7), Inches(11.7), Inches(0.5), EMERALD)
tf = callout.text_frame
tf.paragraphs[0].text = "Ready to pilot with Coreshell's procurement team? Let's discuss timeline and integration requirements."
tf.paragraphs[0].font.size = Pt(15)
tf.paragraphs[0].font.color.rgb = WHITE
tf.paragraphs[0].font.bold = True
tf.paragraphs[0].alignment = PP_ALIGN.CENTER
tf.vertical_anchor = MSO_ANCHOR.MIDDLE

# ============================================================
# Save
# ============================================================
output_path = "/Users/varun/Downloads/startup_ideas/procurement-ai/Valued_AI_Demo_Deck.pptx"
prs.save(output_path)
print(f"✅ Demo deck saved to: {output_path}")
print(f"   {len(prs.slides)} slides created")
print(f"   Screenshots embedded from: {SS}")
