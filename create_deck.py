#!/usr/bin/env python3
"""
Valued AI — Customer Pitch Deck Generator
Target audience: Manufacturing procurement teams
Tone: Startup-casual, founder showing vision
"""

from pptx import Presentation
from pptx.util import Inches, Pt, Emu
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

# ── Brand Colors ──
DARK_BG = RGBColor(0x0F, 0x17, 0x2A)       # Deep navy
ACCENT = RGBColor(0x00, 0xC2, 0x8E)         # Teal/green accent
WHITE = RGBColor(0xFF, 0xFF, 0xFF)
LIGHT_GRAY = RGBColor(0xB0, 0xB8, 0xC8)
MEDIUM_GRAY = RGBColor(0x6B, 0x73, 0x85)
SOFT_WHITE = RGBColor(0xE8, 0xEC, 0xF2)
LIGHT_BG = RGBColor(0xF5, 0xF7, 0xFA)       # Light slide bg
DARK_TEXT = RGBColor(0x1A, 0x1A, 0x2E)       # Dark text for light slides
RED_ACCENT = RGBColor(0xFF, 0x4D, 0x4D)      # For pain/cost emphasis
ORANGE_ACCENT = RGBColor(0xFF, 0x8C, 0x00)   # Warning color

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)

SLIDE_W = Inches(13.333)
SLIDE_H = Inches(7.5)


def add_bg(slide, color):
    """Set solid background color for a slide."""
    bg = slide.background
    fill = bg.fill
    fill.solid()
    fill.fore_color.rgb = color


def add_shape(slide, left, top, width, height, fill_color, border_color=None, radius=None):
    """Add a rounded rectangle shape."""
    shape = slide.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE, left, top, width, height
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = fill_color
    if border_color:
        shape.line.color.rgb = border_color
        shape.line.width = Pt(1)
    else:
        shape.line.fill.background()
    # Set corner radius
    if radius is not None:
        shape.adjustments[0] = radius
    else:
        shape.adjustments[0] = 0.05
    return shape


def add_text_box(slide, left, top, width, height, text, font_size=18,
                 color=WHITE, bold=False, alignment=PP_ALIGN.LEFT,
                 font_name="Calibri", line_spacing=1.2):
    """Add a text box with formatted text."""
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    p = tf.paragraphs[0]
    p.text = text
    p.font.size = Pt(font_size)
    p.font.color.rgb = color
    p.font.bold = bold
    p.font.name = font_name
    p.alignment = alignment
    p.space_after = Pt(0)
    p.space_before = Pt(0)
    if line_spacing:
        p.line_spacing = Pt(font_size * line_spacing)
    return txBox


def add_multiline_text(slide, left, top, width, height, lines, font_size=16,
                       color=WHITE, alignment=PP_ALIGN.LEFT, font_name="Calibri",
                       line_spacing=1.5, bold=False):
    """Add a text box with multiple lines."""
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    for i, line in enumerate(lines):
        if i == 0:
            p = tf.paragraphs[0]
        else:
            p = tf.add_paragraph()
        p.text = line
        p.font.size = Pt(font_size)
        p.font.color.rgb = color
        p.font.bold = bold
        p.font.name = font_name
        p.alignment = alignment
        p.space_after = Pt(font_size * 0.3)
        p.line_spacing = Pt(font_size * line_spacing)
    return txBox


def add_rich_text_box(slide, left, top, width, height, segments_list,
                      alignment=PP_ALIGN.LEFT, font_name="Calibri", line_spacing_pt=None):
    """
    Add a text box with rich formatting.
    segments_list: list of lists of (text, font_size, color, bold) tuples.
    Each inner list = one paragraph, each tuple = one run.
    """
    txBox = slide.shapes.add_textbox(left, top, width, height)
    tf = txBox.text_frame
    tf.word_wrap = True
    for i, segments in enumerate(segments_list):
        if i == 0:
            p = tf.paragraphs[0]
        else:
            p = tf.add_paragraph()
        p.alignment = alignment
        p.space_after = Pt(6)
        if line_spacing_pt:
            p.line_spacing = Pt(line_spacing_pt)
        for text, font_size, color, bold in segments:
            run = p.add_run()
            run.text = text
            run.font.size = Pt(font_size)
            run.font.color.rgb = color
            run.font.bold = bold
            run.font.name = font_name
    return txBox


def add_accent_line(slide, left, top, width):
    """Add a horizontal accent line."""
    shape = slide.shapes.add_shape(
        MSO_SHAPE.RECTANGLE, left, top, width, Pt(3)
    )
    shape.fill.solid()
    shape.fill.fore_color.rgb = ACCENT
    shape.line.fill.background()
    return shape


# ════════════════════════════════════════════════════════════════
# SLIDE 1 — Title
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])  # Blank
add_bg(slide, DARK_BG)

# Accent line at top
add_shape(slide, Inches(0), Inches(0), SLIDE_W, Pt(4), ACCENT)

# Company name
add_text_box(slide, Inches(1), Inches(1.8), Inches(11), Inches(0.8),
             "VALUED AI", font_size=22, color=ACCENT, bold=True,
             alignment=PP_ALIGN.CENTER, font_name="Calibri")

# Main headline
add_text_box(slide, Inches(1.5), Inches(2.6), Inches(10), Inches(1.5),
             "Your procurement team shouldn't\nbe buried in email.",
             font_size=44, color=WHITE, bold=True,
             alignment=PP_ALIGN.CENTER, line_spacing=1.3)

# Subtitle
add_text_box(slide, Inches(2), Inches(4.4), Inches(9), Inches(1),
             "AI that handles vendor communication, routes questions to the right people,\nand tracks every order — so your team can focus on what actually matters.",
             font_size=18, color=LIGHT_GRAY, bold=False,
             alignment=PP_ALIGN.CENTER, line_spacing=1.4)

# Bottom tagline
add_text_box(slide, Inches(1), Inches(6.3), Inches(11), Inches(0.5),
             "Built for manufacturing procurement teams",
             font_size=14, color=MEDIUM_GRAY, bold=False,
             alignment=PP_ALIGN.CENTER)

# ════════════════════════════════════════════════════════════════
# SLIDE 2 — The Problem (Day in the Life)
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, LIGHT_BG)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(5), Inches(0.6),
             "Sound familiar?", font_size=36, color=DARK_TEXT, bold=True)
add_accent_line(slide, Inches(0.8), Inches(1.15), Inches(1.5))

# Pain point cards
pain_points = [
    ("📧", "Drowning in vendor emails",
     "Your inbox has 50+ vendor threads. Order confirmations mixed with quote requests mixed with delivery questions. Finding the right email takes 10 minutes."),
    ("🔄", "Playing telephone",
     "A vendor asks a technical question. You forward it to engineering. Wait 2 days. Chase engineering. Get the answer. Forward back to vendor. Repeat 20x a week."),
    ("📦", "Where's my order?",
     "Tracking numbers scattered across emails, supplier portals, and spreadsheets. Your team checks 6 different places to answer one simple question."),
    ("⏰", "Answering the same questions",
     "\"What's the payment status?\" \"When is delivery?\" \"Can you confirm the spec?\" Your team types the same replies dozens of times a month."),
]

card_w = Inches(2.7)
card_h = Inches(4.2)
start_x = Inches(0.6)
gap = Inches(0.28)

for i, (icon, title, desc) in enumerate(pain_points):
    x = start_x + i * (card_w + gap)
    y = Inches(1.7)

    # Card background
    card = add_shape(slide, x, y, card_w, card_h, WHITE,
                     border_color=RGBColor(0xDE, 0xE2, 0xEA), radius=0.06)

    # Icon
    add_text_box(slide, x + Inches(0.3), y + Inches(0.3), Inches(0.6), Inches(0.6),
                 icon, font_size=32, color=DARK_TEXT, alignment=PP_ALIGN.LEFT)

    # Title
    add_text_box(slide, x + Inches(0.3), y + Inches(0.9), card_w - Inches(0.6), Inches(0.7),
                 title, font_size=18, color=DARK_TEXT, bold=True,
                 alignment=PP_ALIGN.LEFT, line_spacing=1.2)

    # Description
    add_text_box(slide, x + Inches(0.3), y + Inches(1.6), card_w - Inches(0.6), Inches(2.2),
                 desc, font_size=13, color=MEDIUM_GRAY,
                 alignment=PP_ALIGN.LEFT, line_spacing=1.4)

# Bottom stat bar
stat_bar = add_shape(slide, Inches(0.6), Inches(6.2), Inches(12.1), Inches(0.8),
                     RGBColor(0x1A, 0x1A, 0x2E), radius=0.08)

add_text_box(slide, Inches(1), Inches(6.3), Inches(11), Inches(0.6),
             "Procurement teams spend up to 60% of their time on manual communication and status tracking.",
             font_size=15, color=ACCENT, bold=True, alignment=PP_ALIGN.CENTER)


# ════════════════════════════════════════════════════════════════
# SLIDE 3 — The Cost of Doing Nothing
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, DARK_BG)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(8), Inches(0.6),
             "What this actually costs you", font_size=36, color=WHITE, bold=True)
add_accent_line(slide, Inches(0.8), Inches(1.15), Inches(2))

costs = [
    ("Delayed responses lose deals",
     "When a vendor waits 3 days for a spec confirmation, they prioritize other customers. You end up at the back of the queue."),
    ("Your best people do the lowest-value work",
     "Senior procurement managers spending hours copy-pasting tracking numbers and forwarding emails instead of negotiating better terms."),
    ("Missed deliveries = production delays",
     "Without a single view of all inbound orders, problems surface when it's too late. A missed container means a production line stops."),
    ("Knowledge walks out the door",
     "When a procurement person leaves, all their vendor relationships, email history, and institutional knowledge goes with them."),
]

for i, (title, desc) in enumerate(costs):
    y = Inches(1.6) + i * Inches(1.35)

    # Number indicator
    add_shape(slide, Inches(0.8), y + Inches(0.05), Inches(0.45), Inches(0.45),
              ACCENT, radius=0.5)
    add_text_box(slide, Inches(0.8), y + Inches(0.05), Inches(0.45), Inches(0.45),
                 str(i + 1), font_size=16, color=DARK_BG, bold=True,
                 alignment=PP_ALIGN.CENTER)

    # Title
    add_text_box(slide, Inches(1.5), y, Inches(10), Inches(0.45),
                 title, font_size=20, color=WHITE, bold=True)

    # Description
    add_text_box(slide, Inches(1.5), y + Inches(0.45), Inches(10), Inches(0.7),
                 desc, font_size=14, color=LIGHT_GRAY, line_spacing=1.3)


# ════════════════════════════════════════════════════════════════
# SLIDE 4 — What if... (Transition)
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, DARK_BG)

# Big question
add_text_box(slide, Inches(1), Inches(2), Inches(11), Inches(1.2),
             "What if your procurement team\ncould focus on strategy, not status updates?",
             font_size=42, color=WHITE, bold=True,
             alignment=PP_ALIGN.CENTER, line_spacing=1.3)

# Subtext
add_text_box(slide, Inches(2), Inches(4), Inches(9), Inches(1),
             "Imagine every vendor email automatically handled. Every order tracked.\nEvery technical question routed to the right person — without your team lifting a finger.",
             font_size=18, color=LIGHT_GRAY,
             alignment=PP_ALIGN.CENTER, line_spacing=1.5)

# Accent underline
add_accent_line(slide, Inches(5.5), Inches(5.3), Inches(2.3))


# ════════════════════════════════════════════════════════════════
# SLIDE 5 — How Valued AI Works (Overview)
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, LIGHT_BG)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(8), Inches(0.6),
             "How Valued AI works", font_size=36, color=DARK_TEXT, bold=True)
add_accent_line(slide, Inches(0.8), Inches(1.15), Inches(1.8))

add_text_box(slide, Inches(0.8), Inches(1.4), Inches(10), Inches(0.5),
             "Valued AI connects to your existing email. That's it. No new systems, no migration.",
             font_size=16, color=MEDIUM_GRAY, line_spacing=1.3)

# Three step flow
steps = [
    ("1", "Connect your inbox",
     "We plug into your existing email (Outlook, Gmail). Valued AI reads incoming vendor messages and understands context — orders, questions, updates.",
     "Setup: ~30 minutes"),
    ("2", "AI takes action",
     "Routine replies get drafted and sent. Technical questions get routed to the right person on Slack/Teams. Tracking numbers get extracted and organized automatically.",
     "Your team reviews, AI learns"),
    ("3", "You see everything",
     "One dashboard shows every order, every conversation, every pending action. Know exactly what's happening with every vendor at a glance. No digging through email.",
     "Real-time, always current"),
]

step_w = Inches(3.5)
step_h = Inches(3.8)
start_x = Inches(0.7)
gap = Inches(0.4)

for i, (num, title, desc, footnote) in enumerate(steps):
    x = start_x + i * (step_w + gap)
    y = Inches(2.2)

    # Card
    card = add_shape(slide, x, y, step_w, step_h, WHITE, radius=0.05)

    # Step number circle
    circle = add_shape(slide, x + Inches(0.3), y + Inches(0.3),
                       Inches(0.55), Inches(0.55), ACCENT, radius=0.5)
    add_text_box(slide, x + Inches(0.3), y + Inches(0.3),
                 Inches(0.55), Inches(0.55),
                 num, font_size=22, color=WHITE, bold=True,
                 alignment=PP_ALIGN.CENTER)

    # Title
    add_text_box(slide, x + Inches(1.0), y + Inches(0.35),
                 step_w - Inches(1.3), Inches(0.45),
                 title, font_size=20, color=DARK_TEXT, bold=True)

    # Description
    add_text_box(slide, x + Inches(0.3), y + Inches(1.1),
                 step_w - Inches(0.6), Inches(2.0),
                 desc, font_size=14, color=MEDIUM_GRAY, line_spacing=1.4)

    # Footnote
    add_text_box(slide, x + Inches(0.3), y + Inches(3.2),
                 step_w - Inches(0.6), Inches(0.4),
                 footnote, font_size=12, color=ACCENT, bold=True)

    # Arrow between cards (except last)
    if i < 2:
        arrow_x = x + step_w + Inches(0.05)
        add_text_box(slide, arrow_x, y + Inches(1.5), Inches(0.3), Inches(0.5),
                     "→", font_size=28, color=ACCENT, bold=True,
                     alignment=PP_ALIGN.CENTER)


# ════════════════════════════════════════════════════════════════
# SLIDE 6 — Feature Deep Dive: Smart Routing
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, DARK_BG)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(5), Inches(0.4),
             "SMART ROUTING", font_size=14, color=ACCENT, bold=True)
add_text_box(slide, Inches(0.8), Inches(0.9), Inches(10), Inches(0.7),
             "Stop being the middleman between\nvendors and your engineering team.",
             font_size=32, color=WHITE, bold=True, line_spacing=1.2)
add_accent_line(slide, Inches(0.8), Inches(1.85), Inches(1.5))

# Before / After comparison
# Before
before_box = add_shape(slide, Inches(0.6), Inches(2.3), Inches(5.8), Inches(4.5),
                        RGBColor(0x1A, 0x20, 0x35), radius=0.04)
add_text_box(slide, Inches(0.9), Inches(2.5), Inches(3), Inches(0.4),
             "❌  TODAY", font_size=16, color=RED_ACCENT, bold=True)

before_steps = [
    "1.  Vendor emails you a technical question",
    "2.  You read it, figure out who to ask internally",
    "3.  You forward to engineering on Slack",
    "4.  Wait 1-3 days for a response",
    "5.  Chase engineering if no response",
    "6.  Copy the answer back to the vendor email",
    "7.  Vendor has follow-up → repeat from step 1",
]
add_multiline_text(slide, Inches(0.9), Inches(3.1), Inches(5.2), Inches(3.5),
                   before_steps, font_size=14, color=LIGHT_GRAY, line_spacing=1.6)

# After
after_box = add_shape(slide, Inches(6.9), Inches(2.3), Inches(5.8), Inches(4.5),
                       RGBColor(0x0A, 0x2A, 0x1F), radius=0.04)
add_text_box(slide, Inches(7.2), Inches(2.5), Inches(3), Inches(0.4),
             "✅  WITH VALUED AI", font_size=16, color=ACCENT, bold=True)

after_steps = [
    "1.  Vendor emails a technical question",
    "2.  AI detects it's an engineering question",
    "3.  AI routes it to the right engineer on Slack",
    "4.  Engineer replies on Slack",
    "5.  AI drafts vendor reply for your approval",
    "",
    "⏱  Hours instead of days. Zero manual forwarding.",
]
add_multiline_text(slide, Inches(7.2), Inches(3.1), Inches(5.2), Inches(3.5),
                   after_steps, font_size=14, color=LIGHT_GRAY, line_spacing=1.6)


# ════════════════════════════════════════════════════════════════
# SLIDE 7 — Feature Deep Dive: Order Tracking
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, LIGHT_BG)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(5), Inches(0.4),
             "ORDER TRACKING", font_size=14, color=ACCENT, bold=True)
add_text_box(slide, Inches(0.8), Inches(0.9), Inches(10), Inches(0.7),
             "\"Where's my order?\" — answered\ninstantly, every time.",
             font_size=32, color=DARK_TEXT, bold=True, line_spacing=1.2)
add_accent_line(slide, Inches(0.8), Inches(1.85), Inches(1.5))

# Description
add_text_box(slide, Inches(0.8), Inches(2.2), Inches(11), Inches(0.6),
             "Valued AI scans your emails for shipping confirmations, tracking numbers, and delivery updates.\nEverything is tied back to your POs in one place.",
             font_size=16, color=MEDIUM_GRAY, line_spacing=1.4)

# Mock dashboard table
# Table header
table_top = Inches(3.2)
table = add_shape(slide, Inches(0.6), table_top, Inches(12.1), Inches(0.6),
                  RGBColor(0x1A, 0x1A, 0x2E), radius=0.02)

headers = ["PO Number", "Vendor", "Items", "Carrier", "Tracking Status", "ETA"]
col_positions = [Inches(0.8), Inches(2.5), Inches(4.5), Inches(6.8), Inches(8.5), Inches(11)]
col_widths = [Inches(1.5), Inches(1.8), Inches(2), Inches(1.5), Inches(2.2), Inches(1.5)]

for j, header in enumerate(headers):
    add_text_box(slide, col_positions[j], table_top + Inches(0.1),
                 col_widths[j], Inches(0.4),
                 header, font_size=12, color=WHITE, bold=True)

# Table rows
rows = [
    ("PO-2024-1847", "Apex Steel Co.", "Steel rods (500 units)", "FedEx Freight",
     "🟢  In transit — Memphis hub", "Feb 20"),
    ("PO-2024-1852", "Precision Parts Ltd", "CNC bearings (200)", "UPS",
     "🟡  Shipped — awaiting pickup", "Feb 23"),
    ("PO-2024-1839", "Global Fasteners", "M8 bolts (10,000)", "DHL",
     "🟢  Out for delivery", "Today"),
    ("PO-2024-1861", "Chen Manufacturing", "Custom brackets (50)", "Ocean — MSC",
     "🔴  Delayed — port congestion", "Mar 5 (was Feb 28)"),
]

row_colors = [WHITE, RGBColor(0xF8, 0xF9, 0xFB)]
for i, row in enumerate(rows):
    row_y = table_top + Inches(0.6) + i * Inches(0.65)
    # Row background
    add_shape(slide, Inches(0.6), row_y, Inches(12.1), Inches(0.6),
              row_colors[i % 2], radius=0.01)

    for j, cell in enumerate(row):
        text_color = DARK_TEXT
        is_bold = False
        if "🔴" in cell:
            text_color = RED_ACCENT
            is_bold = True
        elif "🟢" in cell:
            text_color = RGBColor(0x00, 0x96, 0x6E)
        elif "🟡" in cell:
            text_color = ORANGE_ACCENT

        add_text_box(slide, col_positions[j], row_y + Inches(0.12),
                     col_widths[j], Inches(0.4),
                     cell, font_size=12, color=text_color, bold=is_bold)

# Caption
add_text_box(slide, Inches(0.8), Inches(6.2), Inches(11), Inches(0.5),
             "Auto-populated from carrier emails. No manual entry. Alerts on delays before they become problems.",
             font_size=14, color=ACCENT, bold=True, alignment=PP_ALIGN.LEFT)


# ════════════════════════════════════════════════════════════════
# SLIDE 8 — Feature: Central Dashboard + Auto-Reply
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, DARK_BG)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(5), Inches(0.4),
             "YOUR COMMAND CENTER", font_size=14, color=ACCENT, bold=True)
add_text_box(slide, Inches(0.8), Inches(0.9), Inches(10), Inches(0.7),
             "Everything in one place.\nNothing falls through the cracks.",
             font_size=32, color=WHITE, bold=True, line_spacing=1.2)
add_accent_line(slide, Inches(0.8), Inches(1.85), Inches(1.5))

# Feature cards
features = [
    ("📊", "Central Dashboard",
     "Every PO, every vendor conversation, every pending action — one screen. Know instantly who needs to act and what's overdue.",
     "No more digging through\n47 email threads"),
    ("🤖", "Smart Auto-Replies",
     "\"What's the delivery status?\" \"Can you confirm the spec?\" AI drafts replies based on your data and past patterns. You approve with one click.",
     "Save 5-10 hours/week\nper team member"),
    ("📬", "Unified Inbox",
     "All vendor communication in one stream — regardless of whether it came via email, forwarded message, or supplier portal notification.",
     "Every conversation tied\nto its PO automatically"),
]

card_w = Inches(3.6)
card_h = Inches(4.0)
start_x = Inches(0.7)
gap = Inches(0.35)

for i, (icon, title, desc, highlight) in enumerate(features):
    x = start_x + i * (card_w + gap)
    y = Inches(2.3)

    # Card
    card = add_shape(slide, x, y, card_w, card_h,
                     RGBColor(0x1A, 0x20, 0x35), radius=0.05)

    # Icon
    add_text_box(slide, x + Inches(0.3), y + Inches(0.3), Inches(0.6), Inches(0.6),
                 icon, font_size=36, color=WHITE)

    # Title
    add_text_box(slide, x + Inches(0.3), y + Inches(0.9), card_w - Inches(0.6), Inches(0.5),
                 title, font_size=20, color=WHITE, bold=True)

    # Description
    add_text_box(slide, x + Inches(0.3), y + Inches(1.5), card_w - Inches(0.6), Inches(1.5),
                 desc, font_size=13, color=LIGHT_GRAY, line_spacing=1.4)

    # Highlight box
    hl_box = add_shape(slide, x + Inches(0.2), y + Inches(3.1),
                       card_w - Inches(0.4), Inches(0.7),
                       RGBColor(0x0A, 0x2A, 0x1F), radius=0.06)
    add_text_box(slide, x + Inches(0.3), y + Inches(3.15),
                 card_w - Inches(0.6), Inches(0.6),
                 highlight, font_size=12, color=ACCENT, bold=True,
                 alignment=PP_ALIGN.CENTER, line_spacing=1.3)


# ════════════════════════════════════════════════════════════════
# SLIDE 9 — What We're NOT
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, LIGHT_BG)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(10), Inches(0.6),
             "What we're NOT building", font_size=36, color=DARK_TEXT, bold=True)
add_accent_line(slide, Inches(0.8), Inches(1.15), Inches(1.8))

add_text_box(slide, Inches(0.8), Inches(1.5), Inches(10), Inches(0.5),
             "You already have tools for approvals and invoices. We're not replacing them.",
             font_size=16, color=MEDIUM_GRAY)

# NOT vs YES comparison
not_items = [
    "❌  Another procurement suite you need to migrate to",
    "❌  A replacement for your ERP or approval workflows",
    "❌  An invoice processing tool",
    "❌  A supplier portal your vendors need to learn",
    "❌  Something that requires 6 months of implementation",
]

yes_items = [
    "✅  A layer on top of your existing email and tools",
    "✅  Works alongside your current ERP (SAP, Oracle, NetSuite...)",
    "✅  Focused on communication and tracking — the gap in your stack",
    "✅  Vendors don't need to do anything different",
    "✅  Live in days, not months",
]

# NOT column
not_box = add_shape(slide, Inches(0.6), Inches(2.3), Inches(5.9), Inches(4.5),
                    WHITE, border_color=RGBColor(0xDE, 0xE2, 0xEA), radius=0.04)
add_multiline_text(slide, Inches(0.9), Inches(2.6), Inches(5.3), Inches(4),
                   not_items, font_size=15, color=DARK_TEXT, line_spacing=1.8)

# YES column
yes_box = add_shape(slide, Inches(6.8), Inches(2.3), Inches(5.9), Inches(4.5),
                    RGBColor(0xF0, 0xFA, 0xF5),
                    border_color=RGBColor(0x00, 0xC2, 0x8E), radius=0.04)
add_multiline_text(slide, Inches(7.1), Inches(2.6), Inches(5.3), Inches(4),
                   yes_items, font_size=15, color=DARK_TEXT, line_spacing=1.8)


# ════════════════════════════════════════════════════════════════
# SLIDE 10 — What to Expect (Timeline)
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, DARK_BG)

add_text_box(slide, Inches(0.8), Inches(0.5), Inches(8), Inches(0.6),
             "What to expect", font_size=36, color=WHITE, bold=True)
add_accent_line(slide, Inches(0.8), Inches(1.15), Inches(1.5))

add_text_box(slide, Inches(0.8), Inches(1.5), Inches(10), Inches(0.5),
             "We're building this with early design partners. Here's how it works:",
             font_size=16, color=LIGHT_GRAY)

# Timeline steps
timeline = [
    ("Week 1", "Connect & Learn",
     "We connect to your email. The AI starts reading vendor communications and learning your patterns — who emails whom, what kinds of questions come in, how your team typically responds."),
    ("Week 2-3", "First automations",
     "Auto-drafted replies for the most common vendor queries. Tracking numbers start appearing in your dashboard. You review and give feedback — the AI gets smarter."),
    ("Month 2", "Smart routing live",
     "Technical vendor questions auto-routed to the right engineer on Slack/Teams. Responses flow back to vendors. Your team is out of the loop on routine back-and-forth."),
    ("Ongoing", "Continuous improvement",
     "The more your team uses it, the better it gets. New vendor patterns, new routing rules, fewer manual touches every week."),
]

for i, (time, title, desc) in enumerate(timeline):
    y = Inches(2.2) + i * Inches(1.2)

    # Time badge
    time_box = add_shape(slide, Inches(0.8), y + Inches(0.05), Inches(1.4), Inches(0.4),
                         ACCENT, radius=0.15)
    add_text_box(slide, Inches(0.8), y + Inches(0.05), Inches(1.4), Inches(0.4),
                 time, font_size=13, color=DARK_BG, bold=True,
                 alignment=PP_ALIGN.CENTER)

    # Title
    add_text_box(slide, Inches(2.5), y, Inches(3), Inches(0.4),
                 title, font_size=18, color=WHITE, bold=True)

    # Description
    add_text_box(slide, Inches(2.5), y + Inches(0.4), Inches(9.5), Inches(0.7),
                 desc, font_size=13, color=LIGHT_GRAY, line_spacing=1.3)

    # Connector line (except last)
    if i < 3:
        line = add_shape(slide, Inches(1.48), y + Inches(0.5), Pt(2), Inches(0.75),
                         RGBColor(0x00, 0x60, 0x45))


# ════════════════════════════════════════════════════════════════
# SLIDE 11 — The Ask (CTA)
# ════════════════════════════════════════════════════════════════
slide = prs.slides.add_slide(prs.slide_layouts[6])
add_bg(slide, DARK_BG)

# Accent line at top
add_shape(slide, Inches(0), Inches(0), SLIDE_W, Pt(4), ACCENT)

add_text_box(slide, Inches(1), Inches(1.5), Inches(11), Inches(1),
             "We'd love your input.",
             font_size=44, color=WHITE, bold=True,
             alignment=PP_ALIGN.CENTER)

add_text_box(slide, Inches(2), Inches(2.7), Inches(9), Inches(1),
             "We're building Valued AI with manufacturing procurement teams, not for them.\nYour experience shapes what we build.",
             font_size=18, color=LIGHT_GRAY,
             alignment=PP_ALIGN.CENTER, line_spacing=1.5)

# CTA Box
cta_box = add_shape(slide, Inches(3.5), Inches(4.2), Inches(6.3), Inches(1.8),
                    RGBColor(0x1A, 0x20, 0x35),
                    border_color=ACCENT, radius=0.06)

add_text_box(slide, Inches(3.8), Inches(4.4), Inches(5.7), Inches(0.5),
             "15 minutes. That's all we're asking for.", font_size=22, color=WHITE,
             bold=True, alignment=PP_ALIGN.CENTER)

cta_details = [
    "Tell us what resonated (and what didn't)",
    "Walk us through your actual vendor communication pain",
    "Help us prioritize what to build first",
]
add_multiline_text(slide, Inches(4.2), Inches(5.0), Inches(5), Inches(1.2),
                   [f"→  {item}" for item in cta_details],
                   font_size=14, color=LIGHT_GRAY, line_spacing=1.6)

# Contact
add_text_box(slide, Inches(1), Inches(6.5), Inches(11), Inches(0.5),
             "VALUED AI  |  varun@valued.ai",
             font_size=16, color=ACCENT, bold=True,
             alignment=PP_ALIGN.CENTER)


# ════════════════════════════════════════════════════════════════
# Save
# ════════════════════════════════════════════════════════════════
output_path = "/Users/varungupta/Desktop/startup_ideas/procurement-ai/Valued_AI_Customer_Pitch.pptx"
prs.save(output_path)
print(f"✅ Deck saved to: {output_path}")
print(f"📊 Total slides: {len(prs.slides)}")
