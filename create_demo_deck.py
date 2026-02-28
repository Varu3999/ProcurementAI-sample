#!/usr/bin/env python3
"""Create Valued AI demo deck for Prisha & procurement team."""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.dml.color import RGBColor
from pptx.enum.shapes import MSO_SHAPE

# Brand colors
EMERALD = RGBColor(0x10, 0xB9, 0x81)
DARK = RGBColor(0x1E, 0x29, 0x3B)
SLATE = RGBColor(0x64, 0x74, 0x8B)
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
LIGHT_BG = RGBColor(0xF8, 0xF9, 0xFB)
RED_ACCENT = RGBColor(0xEF, 0x44, 0x44)
BLUE_ACCENT = RGBColor(0x38, 0x82, 0xF6)
AMBER = RGBColor(0xF5, 0x9E, 0x0B)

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
    """lines: list of (text, bold, color) tuples"""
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
        p.space_after = Pt(6)
    return txBox

# ============================================================
# SLIDE 1: Title Slide
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])  # blank
add_bg(slide, DARK)

# Green accent bar at top
bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0), Inches(0), Inches(13.333), Inches(0.08))
bar.fill.solid()
bar.fill.fore_color.rgb = EMERALD
bar.line.fill.background()

# Logo area
logo_shape = add_shape(slide, Inches(5.8), Inches(1.8), Inches(0.6), Inches(0.6), EMERALD)
tf = logo_shape.text_frame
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

bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.15), Inches(2), Inches(0.05))
bar.fill.solid(); bar.fill.fore_color.rgb = EMERALD; bar.line.fill.background()

problems = [
    ("📧  Buried in Email", "Quotes, POs, invoices scattered across inboxes.\nNo single source of truth for order status."),
    ("⏰  Manual Tracking", "Excel spreadsheets and sticky notes to track orders.\nMissed deadlines, duplicate orders, no visibility."),
    ("🔄  Two Worlds", "Vendor POs (custom parts) vs. marketplace purchases (Amazon, McMaster).\nCompletely different workflows, no unified view."),
    ("👥  Siloed Teams", "Engineers, procurement, and finance each see a different slice.\nNo shared context, constant back-and-forth."),
]

for i, (title, desc) in enumerate(problems):
    y = Inches(1.6 + i * 1.35)
    card = add_shape(slide, Inches(0.8), y, Inches(11.7), Inches(1.15), WHITE)
    add_text_box(slide, Inches(1.1), y + Inches(0.1), Inches(10), Inches(0.4), title, 20, DARK, True)
    add_text_box(slide, Inches(1.1), y + Inches(0.5), Inches(10.5), Inches(0.6), desc, 14, SLATE)

# ============================================================
# SLIDE 3: The Solution
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(11), Inches(0.7),
             "Valued AI: One Platform for All Procurement", 36, DARK, True)
bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(1.15), Inches(2), Inches(0.05))
bar.fill.solid(); bar.fill.fore_color.rgb = EMERALD; bar.line.fill.background()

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
# SLIDE 4: SC Dashboard
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(8), Inches(0.6),
             "SC / Procurement Dashboard", 32, DARK, True)
add_text_box(slide, Inches(0.8), Inches(0.85), Inches(10), Inches(0.4),
             "Prisha's home screen — action items, at-risk orders, and shipment tracking at a glance", 16, SLATE)

# Screenshot placeholder with border
card = add_shape(slide, Inches(0.8), Inches(1.5), Inches(11.7), Inches(5.5), WHITE)
add_text_box(slide, Inches(3), Inches(3.5), Inches(7), Inches(1),
             "[ Dashboard Screenshot — see app at localhost:3001 ]", 20, SLATE, False, PP_ALIGN.CENTER)

# Callout boxes
callouts = [
    (Inches(0.8), Inches(7.2), "KPI Cards: Action Needed, In Transit, Active Orders, Total Spend"),
    (Inches(5), Inches(7.2), "Action Items: Overdue tasks with direct links to orders"),
    (Inches(9.2), Inches(7.2), "At Risk + Shipment Tracking panels"),
]
for x, y, text in callouts:
    add_text_box(slide, x, y, Inches(4), Inches(0.3), "→ " + text, 11, EMERALD, True)

# ============================================================
# SLIDE 5: Flow Overview
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(11), Inches(0.7),
             "How It Works: Two Procurement Flows", 32, DARK, True)
bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(0.95), Inches(2), Inches(0.05))
bar.fill.solid(); bar.fill.fore_color.rgb = EMERALD; bar.line.fill.background()

# Vendor PO Flow
add_text_box(slide, Inches(0.8), Inches(1.3), Inches(5), Inches(0.5),
             "🏭  Vendor PO Flow (Custom Parts)", 22, DARK, True)
vendor_stages = [
    ("1. Request", "Engineer submits request\nfor custom part"),
    ("2. Quoting", "SC sends RFQ to vendor\nAI drafts the email"),
    ("3. PO Created", "Quote approved,\nPO issued to vendor"),
    ("4. Invoicing", "Vendor ships & invoices\nFinance reviews"),
    ("5. Payment", "Invoice approved\nPayment processed"),
    ("6. Shipped", "Vendor confirms shipment\nTracking info added"),
    ("7. Delivered", "Part received\nEngineer confirms"),
]

for i, (stage, desc) in enumerate(vendor_stages):
    x = Inches(0.5 + i * 1.75)
    y = Inches(1.9)
    card = add_shape(slide, x, y, Inches(1.55), Inches(1.6), WHITE)
    add_text_box(slide, x + Inches(0.08), y + Inches(0.08), Inches(1.4), Inches(0.35), stage, 11, EMERALD, True)
    add_text_box(slide, x + Inches(0.08), y + Inches(0.45), Inches(1.4), Inches(1.0), desc, 10, SLATE)
    if i < 6:
        arrow = add_text_box(slide, x + Inches(1.5), y + Inches(0.5), Inches(0.3), Inches(0.3), "→", 16, EMERALD, True)

# Marketplace Flow
add_text_box(slide, Inches(0.8), Inches(4.0), Inches(5), Inches(0.5),
             "🛒  Marketplace Flow (Amazon, McMaster, eBay)", 22, DARK, True)
mkt_stages = [
    ("1. Request", "Engineer builds cart\nfrom marketplace"),
    ("2. Approval", "SC reviews cart\nApproves or rejects"),
    ("3. Cart Created", "Approved cart ready\nfor purchase"),
    ("4. Ordered", "SC places order on\nmarketplace site"),
    ("5. Shipped", "Order shipped\nTracking updates auto"),
    ("6. Delivered", "Package received\nEngineer confirms"),
]

for i, (stage, desc) in enumerate(mkt_stages):
    x = Inches(0.5 + i * 2.05)
    y = Inches(4.6)
    card = add_shape(slide, x, y, Inches(1.85), Inches(1.6), WHITE)
    add_text_box(slide, x + Inches(0.08), y + Inches(0.08), Inches(1.7), Inches(0.35), stage, 11, BLUE_ACCENT, True)
    add_text_box(slide, x + Inches(0.08), y + Inches(0.45), Inches(1.7), Inches(1.0), desc, 10, SLATE)
    if i < 5:
        arrow = add_text_box(slide, x + Inches(1.8), y + Inches(0.5), Inches(0.3), Inches(0.3), "→", 16, BLUE_ACCENT, True)

# Key difference callout
callout = add_shape(slide, Inches(0.8), Inches(6.5), Inches(11.7), Inches(0.7), EMERALD)
tf = callout.text_frame
tf.paragraphs[0].text = "💡 Key Difference: Vendor POs involve email negotiation (AI-assisted). Marketplace orders go through a cart approval flow."
tf.paragraphs[0].font.size = Pt(15)
tf.paragraphs[0].font.color.rgb = WHITE
tf.paragraphs[0].font.bold = True
tf.paragraphs[0].alignment = PP_ALIGN.CENTER
tf.vertical_anchor = MSO_ANCHOR.MIDDLE

# ============================================================
# SLIDE 6: Example Flow — Vendor PO (Step 1: Engineer Request)
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(11), Inches(0.5),
             "Example: Vendor PO — Slot Die Coating Head", 32, DARK, True)

# Progress indicator
stages_labels = ["Request ✓", "Quoting ◀", "PO Created", "Invoicing", "Payment", "Shipped", "Delivered"]
for i, label in enumerate(stages_labels):
    x = Inches(0.5 + i * 1.75)
    c = EMERALD if i <= 1 else RGBColor(0xCB, 0xD5, 0xE1)
    dot = add_shape(slide, x, Inches(1.0), Inches(1.55), Inches(0.35), c)
    tf = dot.text_frame
    tf.paragraphs[0].text = label
    tf.paragraphs[0].font.size = Pt(10)
    tf.paragraphs[0].font.color.rgb = WHITE if i <= 1 else SLATE
    tf.paragraphs[0].font.bold = True
    tf.paragraphs[0].alignment = PP_ALIGN.CENTER
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE

# Step 1 detail
add_text_box(slide, Inches(0.8), Inches(1.7), Inches(5.5), Inches(0.5),
             "Step 1: Engineer Submits Request", 24, DARK, True)

lines = [
    ("James Chen (Engineer) needs a Slot Die Coating Head", False, DARK),
    ("+ Doctor Blade for the electrode coating line.", False, DARK),
    ("", False, DARK),
    ("He opens Valued AI → New Request → Vendor PO", False, SLATE),
    ("", False, DARK),
    ("Fills in:", True, DARK),
    ("• Item: Slot Die Coating Head + Doctor Blade (1 set)", False, SLATE),
    ("• Specs: 200mm width, compatible with MSK-AFA-III", False, SLATE),
    ("• Qty: 1 set  |  Budget: ~$3,500", False, SLATE),
    ("• Vendor: MTI Corporation (preferred)", False, SLATE),
    ("• Needed by: Feb 28, 2026", False, SLATE),
    ("• Project: Electrode coating line (maintenance)", False, SLATE),
]
add_multiline_text(slide, Inches(0.8), Inches(2.2), Inches(5.5), Inches(4.5), lines, 14)

# Right side - what happens next
card = add_shape(slide, Inches(7), Inches(1.7), Inches(5.5), Inches(5.3), WHITE)
add_text_box(slide, Inches(7.3), Inches(1.9), Inches(5), Inches(0.4),
             "🤖 What Valued AI Does:", 20, EMERALD, True)

ai_lines = [
    ("1. Creates order PO-2024-1861", True, DARK),
    ("   Assigned to Prisha (SC lead)", False, SLATE),
    ("", False, DARK),
    ("2. Auto-generates RFQ email to MTI", True, DARK),
    ("   Uses vendor contact: Li Wei (l.wei@mtixtl.com)", False, SLATE),
    ("   Includes specs, quantity, delivery requirements", False, SLATE),
    ("", False, DARK),
    ("3. Moves order to QUOTING stage", True, DARK),
    ("   Appears on Prisha's pipeline board", False, SLATE),
    ("   Shows up in her Action Needed list", False, SLATE),
    ("", False, DARK),
    ("4. Notifies Prisha", True, DARK),
    ("   \"New request from James Chen — coating head\"", False, SLATE),
    ("   Badge count updates in sidebar", False, SLATE),
]
add_multiline_text(slide, Inches(7.3), Inches(2.4), Inches(5), Inches(4.5), ai_lines, 13)

# ============================================================
# SLIDE 7: Example Flow — Vendor PO (Step 2: Vendor Responds)
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(11), Inches(0.5),
             "Example: Vendor Responds with Quote", 32, DARK, True)

# Progress indicator
for i, label in enumerate(stages_labels):
    x = Inches(0.5 + i * 1.75)
    c = EMERALD if i <= 1 else RGBColor(0xCB, 0xD5, 0xE1)
    dot = add_shape(slide, x, Inches(1.0), Inches(1.55), Inches(0.35), c)
    tf = dot.text_frame
    tf.paragraphs[0].text = label
    tf.paragraphs[0].font.size = Pt(10)
    tf.paragraphs[0].font.color.rgb = WHITE if i <= 1 else SLATE
    tf.paragraphs[0].font.bold = True
    tf.paragraphs[0].alignment = PP_ALIGN.CENTER
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE

# Email thread visualization
add_text_box(slide, Inches(0.8), Inches(1.7), Inches(5.5), Inches(0.5),
             "Email Thread (auto-captured in Valued AI)", 20, DARK, True)

# Email 1
card1 = add_shape(slide, Inches(0.8), Inches(2.3), Inches(5.5), Inches(1.4), WHITE)
add_text_box(slide, Inches(1.1), Inches(2.35), Inches(5), Inches(0.3),
             "📤 Prisha → MTI Corporation  |  Feb 5", 12, EMERALD, True)
email1_lines = [
    ("Subject: RFQ — Coating Head Parts", True, DARK),
    ("Hi Li Wei, We need a slot die coating head (200mm)", False, SLATE),
    ("and doctor blade for our MSK-AFA-III system...", False, SLATE),
    ("(AI-drafted, sent with one click)", False, EMERALD),
]
add_multiline_text(slide, Inches(1.1), Inches(2.65), Inches(5), Inches(1.0), email1_lines, 12)

# Email 2
card2 = add_shape(slide, Inches(0.8), Inches(3.9), Inches(5.5), Inches(2.0), WHITE)
add_text_box(slide, Inches(1.1), Inches(3.95), Inches(5), Inches(0.3),
             "📥 MTI Corporation → Prisha  |  Feb 7  [Quote]", 12, BLUE_ACCENT, True)
email2_lines = [
    ("Hi Prisha, Thanks for reaching out. Quote below:", True, DARK),
    ("", False, DARK),
    ("1. Slot die coating head (200mm) — $2,400", False, DARK),
    ("2. Doctor blade assembly — $800", False, DARK),
    ("Total: $3,200", True, DARK),
    ("", False, DARK),
    ("Lead time: 4 weeks (custom item)", False, SLATE),
    ("Can expedite to 3 weeks for $200 rush fee.", False, SLATE),
]
add_multiline_text(slide, Inches(1.1), Inches(4.25), Inches(5), Inches(1.5), email2_lines, 12)

# Right side — AI analysis
card = add_shape(slide, Inches(7), Inches(1.7), Inches(5.5), Inches(4.5), WHITE)
add_text_box(slide, Inches(7.3), Inches(1.9), Inches(5), Inches(0.4),
             "🤖 AI Automatically:", 20, EMERALD, True)

ai_lines = [
    ("Parses vendor email and extracts:", True, DARK),
    ("  • Price: $3,200 (within budget)", False, SLATE),
    ("  • Lead time: 4 weeks", False, SLATE),
    ("  • Terms: Net 30", False, SLATE),
    ("", False, DARK),
    ("⚠️  Flags Risk:", True, RED_ACCENT),
    ("  Lead time (4 weeks) exceeds need date (Feb 28)", False, RED_ACCENT),
    ("  Order marked AT RISK automatically", False, RED_ACCENT),
    ("", False, DARK),
    ("Drafts reply for Prisha:", True, DARK),
    ("  \"Can you confirm 3-week expedited delivery?\"", False, SLATE),
    ("  One click to send or regenerate", False, SLATE),
    ("", False, DARK),
    ("Attaches quote PDF to order docs", True, DARK),
    ("Updates stage history with timestamps", True, DARK),
]
add_multiline_text(slide, Inches(7.3), Inches(2.3), Inches(5), Inches(3.8), ai_lines, 13)

# Bottom callout
callout = add_shape(slide, Inches(0.8), Inches(6.4), Inches(11.7), Inches(0.7), DARK)
tf = callout.text_frame
tf.paragraphs[0].text = "💡 Prisha can advance to PO Created with one click → \"Advance to PO Created\" button on order detail page"
tf.paragraphs[0].font.size = Pt(14)
tf.paragraphs[0].font.color.rgb = EMERALD
tf.paragraphs[0].font.bold = True
tf.paragraphs[0].alignment = PP_ALIGN.CENTER
tf.vertical_anchor = MSO_ANCHOR.MIDDLE

# ============================================================
# SLIDE 8: Example Flow — Vendor PO continues through stages
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(11), Inches(0.5),
             "Example: Order Progresses Through Pipeline", 32, DARK, True)

stages_detail = [
    ("PO Created", "Prisha approves quote\nClicks 'Advance to PO Created'\nPO sent to MTI Corporation\nFinance notified of commitment", EMERALD),
    ("Invoicing", "MTI ships the coating head\nSends invoice for $3,200\nInvoice auto-attached to order\nFinance (Sarah) gets action item", BLUE_ACCENT),
    ("Payment", "Sarah reviews invoice\nin Finance Dashboard\nApproves payment (Net 30)\nPayment terms tracked", AMBER),
    ("Shipped", "Carrier: FedEx Freight\nTracking # auto-captured\nETA visible to all roles\nEngineer gets notification", EMERALD),
    ("Delivered", "James confirms receipt\nChecks packaging integrity\nOrder complete ✓\nVendor rating updated", DARK),
]

for i, (stage, desc, color) in enumerate(stages_detail):
    x = Inches(0.4 + i * 2.5)
    y = Inches(1.2)

    # Stage header
    header = add_shape(slide, x, y, Inches(2.3), Inches(0.5), color)
    tf = header.text_frame
    tf.paragraphs[0].text = f"Stage {i+3}: {stage}"
    tf.paragraphs[0].font.size = Pt(13)
    tf.paragraphs[0].font.color.rgb = WHITE
    tf.paragraphs[0].font.bold = True
    tf.paragraphs[0].alignment = PP_ALIGN.CENTER
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE

    # Detail card
    card = add_shape(slide, x, y + Inches(0.6), Inches(2.3), Inches(2.2), WHITE)
    add_text_box(slide, x + Inches(0.15), y + Inches(0.7), Inches(2.0), Inches(2.0), desc, 12, SLATE)

    # Arrow
    if i < 4:
        add_text_box(slide, x + Inches(2.2), y + Inches(1.2), Inches(0.4), Inches(0.4), "→", 20, color, True)

# Who sees what section
add_text_box(slide, Inches(0.8), Inches(4.5), Inches(5), Inches(0.5),
             "Who Sees What at Each Stage:", 22, DARK, True)

roles_data = [
    ("👩‍💼  Prisha (SC/Procurement)", "Full visibility across all stages. Drives the order from Request → Delivered.\nGets action items for overdue tasks, vendor follow-ups, risk alerts.", EMERALD),
    ("👨‍🔬  James (Engineer)", "Sees his orders in 'My Orders' dashboard. Gets notified on shipping and delivery.\nCan confirm receipt. Doesn't see invoice/payment details.", BLUE_ACCENT),
    ("💰  Sarah (Finance)", "Sees orders at Invoicing stage. Reviews and approves invoices.\nTracks payment terms (Net 30/45). Sees paid vs pending.", AMBER),
]

for i, (role, desc, color) in enumerate(roles_data):
    y = Inches(5.1 + i * 0.75)
    add_text_box(slide, Inches(0.8), y, Inches(3.5), Inches(0.35), role, 14, color, True)
    add_text_box(slide, Inches(4.5), y, Inches(8), Inches(0.6), desc, 12, SLATE)

# ============================================================
# SLIDE 9: Example Flow — Marketplace (Full)
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(11), Inches(0.5),
             "Example: Marketplace Order — Lab Supplies Bundle", 32, DARK, True)
bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(0.85), Inches(2), Inches(0.05))
bar.fill.solid(); bar.fill.fore_color.rgb = BLUE_ACCENT; bar.line.fill.background()

# Step-by-step flow
mkt_flow = [
    ("1️⃣  Engineer Builds Cart",
     "James needs lab supplies for electrode testing.\n\n"
     "Opens New Request → Marketplace\n"
     "Selects Amazon Business as source\n\n"
     "Adds items via Cart Builder:\n"
     "• Nitrile gloves (box of 100) — $24\n"
     "• Isopropyl alcohol 99% (1 gal) — $18\n"
     "• Electrode testing clips — $156\n"
     "• Lab notebook — $12\n\n"
     "Can paste Amazon product URLs directly!",
     BLUE_ACCENT),

    ("2️⃣  SC Reviews & Approves",
     "Prisha gets notification:\n"
     "\"New marketplace request from James\"\n\n"
     "Reviews the cart:\n"
     "• 4 items, total $342\n"
     "• All standard lab supplies ✓\n"
     "• Within budget ✓\n\n"
     "One click → Approve\n"
     "Order moves to Cart Created",
     EMERALD),

    ("3️⃣  Order → Ship → Deliver",
     "Prisha places order on Amazon Business\n"
     "Enters order confirmation # in Valued AI\n\n"
     "Tracking auto-updates:\n"
     "• Ordered → Feb 22\n"
     "• Shipped → Feb 23 (Amazon Logistics)\n"
     "• ETA: Feb 24\n\n"
     "James gets notified when shipped.\n"
     "Confirms delivery when received.\n\n"
     "Progress bar shows fulfillment %",
     DARK),
]

for i, (title, desc, color) in enumerate(mkt_flow):
    x = Inches(0.5 + i * 4.2)

    header = add_shape(slide, x, Inches(1.2), Inches(3.9), Inches(0.5), color)
    tf = header.text_frame
    tf.paragraphs[0].text = title
    tf.paragraphs[0].font.size = Pt(15)
    tf.paragraphs[0].font.color.rgb = WHITE
    tf.paragraphs[0].font.bold = True
    tf.paragraphs[0].alignment = PP_ALIGN.CENTER
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE

    card = add_shape(slide, x, Inches(1.8), Inches(3.9), Inches(5.0), WHITE)
    add_text_box(slide, x + Inches(0.2), Inches(1.95), Inches(3.5), Inches(4.7), desc, 13, SLATE)

# ============================================================
# SLIDE 10: Pipeline View
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(8), Inches(0.6),
             "Pipeline: Kanban Board for All Orders", 32, DARK, True)
add_text_box(slide, Inches(0.8), Inches(0.85), Inches(10), Inches(0.4),
             "Toggle between Vendor Pipeline (7 stages) and Marketplace Pipeline (6 stages)", 16, SLATE)

card = add_shape(slide, Inches(0.8), Inches(1.5), Inches(11.7), Inches(5.5), WHITE)
add_text_box(slide, Inches(3), Inches(3.5), Inches(7), Inches(1),
             "[ Pipeline Screenshot — Kanban board with order cards ]", 20, SLATE, False, PP_ALIGN.CENTER)

highlights = [
    "Each card shows: Order ID, items, vendor, amount, assignee, and time in stage",
    "Color-coded urgency: red border for overdue, yellow for at-risk",
    "Click any card → full order detail with email thread and AI actions",
    "Marketplace cards show progress bars and cart item count",
]
for i, h in enumerate(highlights):
    add_text_box(slide, Inches(0.8), Inches(7.15) + Inches(i * 0.25), Inches(12), Inches(0.3),
                 f"✓  {h}", 12, EMERALD, False)

# ============================================================
# SLIDE 11: Order Detail Deep Dive
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(8), Inches(0.6),
             "Order Detail: Full Context in One Place", 32, DARK, True)

# Left column - features
features_left = [
    ("📊  Stage Progress Tracker", "Visual pipeline showing exactly where the order is.\nColor-coded: green (complete), blue (current), gray (pending)."),
    ("📧  Email Thread", "Full vendor communication history, newest first.\nAI parses quotes, lead times, terms from vendor replies."),
    ("✨  AI Draft Reply", "One-click AI-generated email based on order context.\nRegenerate if needed. Customizable before sending."),
    ("📋  Order Details Panel", "Type, vendor, contact, specs, quantity, amount,\nPO number, project, requester, created date."),
    ("📎  Documents", "Auto-attached quotes, invoices, POs.\nTagged by type and date."),
    ("📜  Stage History", "Full audit trail: who moved the order, when,\nand at which stage. Compliance-ready."),
]

for i, (title, desc) in enumerate(features_left):
    y = Inches(1.1 + i * 1.0)
    card = add_shape(slide, Inches(0.8), y, Inches(6), Inches(0.85), WHITE)
    add_text_box(slide, Inches(1.1), y + Inches(0.05), Inches(5.5), Inches(0.3), title, 15, DARK, True)
    add_text_box(slide, Inches(1.1), y + Inches(0.35), Inches(5.5), Inches(0.5), desc, 11, SLATE)

# Right side - screenshot placeholder
card = add_shape(slide, Inches(7.2), Inches(1.1), Inches(5.5), Inches(5.9), WHITE)
add_text_box(slide, Inches(8), Inches(3.5), Inches(4), Inches(1),
             "[ Order Detail Screenshot ]", 18, SLATE, False, PP_ALIGN.CENTER)

# ============================================================
# SLIDE 12: Role Views
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(11), Inches(0.6),
             "Three Role-Based Dashboards", 32, DARK, True)
bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(0.85), Inches(2), Inches(0.05))
bar.fill.solid(); bar.fill.fore_color.rgb = EMERALD; bar.line.fill.background()

roles = [
    ("SC / Procurement\n(Prisha Patel)", EMERALD,
     ["Full pipeline visibility across all orders",
      "Action items: overdue, follow-ups, risk alerts",
      "At Risk panel with ETA tracking",
      "Shipment tracking with carrier info",
      "Can advance orders through stages",
      "Manages vendors and contacts"]),
    ("Engineer\n(James Chen)", BLUE_ACCENT,
     ["'My Orders' — only sees orders they requested",
      "Action items: confirm specs, receipt, etc.",
      "Arriving Soon: orders about to deliver",
      "Simple table: order, item, vendor, stage, ETA",
      "Can submit new requests (Vendor + Marketplace)",
      "No visibility into invoicing/payment"]),
    ("Finance\n(Sarah Kim)", AMBER,
     ["Invoices to Review with pending amounts",
      "Paid This Period: total and count",
      "Pending Payment pipeline",
      "Review button → one-click invoice approval",
      "Recently Completed: paid orders log",
      "No visibility into engineering requests"]),
]

for i, (role, color, bullets) in enumerate(roles):
    x = Inches(0.5 + i * 4.2)

    header = add_shape(slide, x, Inches(1.3), Inches(3.9), Inches(0.8), color)
    tf = header.text_frame
    tf.paragraphs[0].text = role
    tf.paragraphs[0].font.size = Pt(16)
    tf.paragraphs[0].font.color.rgb = WHITE
    tf.paragraphs[0].font.bold = True
    tf.paragraphs[0].alignment = PP_ALIGN.CENTER
    tf.vertical_anchor = MSO_ANCHOR.MIDDLE

    card = add_shape(slide, x, Inches(2.2), Inches(3.9), Inches(4.8), WHITE)
    lines = [(f"✓  {b}", False, SLATE) for b in bullets]
    add_multiline_text(slide, x + Inches(0.2), Inches(2.4), Inches(3.5), Inches(4.4), lines, 13)

# ============================================================
# SLIDE 13: Analytics
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(8), Inches(0.6),
             "Analytics: Procurement Intelligence", 32, DARK, True)
add_text_box(slide, Inches(0.8), Inches(0.85), Inches(10), Inches(0.4),
             "Real-time insights powered by your procurement data", 16, SLATE)

analytics_features = [
    ("KPI Cards", "Total Spend, Active Orders, At Risk, On-Time Delivery"),
    ("Spend by Vendor", "Horizontal bar chart — see where money goes"),
    ("Order Type Split", "Donut chart: Vendor PO vs Marketplace breakdown"),
    ("Pipeline Distribution", "Orders at each stage — spot bottlenecks"),
    ("Spend by Project", "Track procurement costs per project/line"),
    ("Vendor Performance", "Ranking by orders, spend, and star ratings"),
    ("🤖 AI Insights", "Auto-generated recommendations:\n• Risk alerts with specific order IDs\n• Vendor concentration warnings\n• Channel optimization suggestions\n• Overdue order escalations"),
]

for i, (title, desc) in enumerate(analytics_features):
    col = i % 2
    row = i // 2
    x = Inches(0.8 + col * 6.2)
    y = Inches(1.5 + row * 1.4)
    card = add_shape(slide, x, y, Inches(5.8), Inches(1.2), WHITE)
    add_text_box(slide, x + Inches(0.3), y + Inches(0.1), Inches(5.2), Inches(0.35), title, 16, DARK, True)
    add_text_box(slide, x + Inches(0.3), y + Inches(0.5), Inches(5.2), Inches(0.6), desc, 13, SLATE)

# ============================================================
# SLIDE 14: What's Next / Roadmap
# ============================================================
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide)

add_text_box(slide, Inches(0.8), Inches(0.3), Inches(11), Inches(0.7),
             "What's Next: From Demo to Production", 36, DARK, True)
bar = slide.shapes.add_shape(MSO_SHAPE.RECTANGLE, Inches(0.8), Inches(0.95), Inches(2), Inches(0.05))
bar.fill.solid(); bar.fill.fore_color.rgb = EMERALD; bar.line.fill.background()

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

# Bottom callout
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
