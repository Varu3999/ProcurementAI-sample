#!/usr/bin/env python3
"""
Coreshell Procurement Process Flowchart
Two flows: Vendor Orders (left) and Marketplace Requisitions (right)
"""

import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import matplotlib.patches as mpatches
from matplotlib.patches import FancyBboxPatch, FancyArrowPatch

fig, ax = plt.subplots(1, 1, figsize=(24, 18))
ax.set_xlim(0, 24)
ax.set_ylim(0, 18)
ax.set_aspect('equal')
ax.axis('off')
fig.patch.set_facecolor('#0F172A')

# ── Colors ──
DARK_BG = '#0F172A'
CARD_BG = '#1E293B'
ACCENT = '#00C28E'
WHITE = '#FFFFFF'
LIGHT_GRAY = '#94A3B8'
ENGINEER_COLOR = '#3B82F6'   # Blue
SC_COLOR = '#00C28E'          # Teal/Green
VENDOR_COLOR = '#F59E0B'      # Amber
QUICKBOOKS_COLOR = '#8B5CF6'  # Purple
PRISHA_COLOR = '#EC4899'      # Pink
ARROW_COLOR = '#475569'
HIGHLIGHT_BG = '#1A2A1F'


def draw_box(ax, x, y, w, h, text, color=CARD_BG, text_color=WHITE,
             border_color=None, fontsize=11, fontstyle='normal', fontweight='normal',
             text_y_offset=0, badge=None, badge_color=None, rounded=True):
    """Draw a rounded rectangle with text."""
    if rounded:
        box = FancyBboxPatch((x - w/2, y - h/2), w, h,
                             boxstyle="round,pad=0.15",
                             facecolor=color, edgecolor=border_color or color,
                             linewidth=1.5, zorder=2)
    else:
        box = FancyBboxPatch((x - w/2, y - h/2), w, h,
                             boxstyle="square,pad=0",
                             facecolor=color, edgecolor=border_color or color,
                             linewidth=1.5, zorder=2)
    ax.add_patch(box)

    if badge:
        ax.text(x, y + h/2 - 0.25, badge, fontsize=8, fontweight='bold',
                color=badge_color or ACCENT, ha='center', va='top', zorder=3,
                fontfamily='sans-serif')
        text_y_offset = -0.1

    ax.text(x, y + text_y_offset, text, fontsize=fontsize, color=text_color,
            ha='center', va='center', zorder=3, fontfamily='sans-serif',
            fontstyle=fontstyle, fontweight=fontweight,
            wrap=True, linespacing=1.3)


def draw_arrow(ax, x1, y1, x2, y2, color=ARROW_COLOR, style='->', linewidth=2):
    """Draw an arrow between two points."""
    ax.annotate('', xy=(x2, y2), xytext=(x1, y1),
                arrowprops=dict(arrowstyle=style, color=color, lw=linewidth,
                               connectionstyle='arc3,rad=0'),
                zorder=1)


def draw_dashed_arrow(ax, x1, y1, x2, y2, color=ARROW_COLOR, linewidth=1.5):
    """Draw a dashed arrow."""
    ax.annotate('', xy=(x2, y2), xytext=(x1, y1),
                arrowprops=dict(arrowstyle='->', color=color, lw=linewidth,
                               linestyle='dashed',
                               connectionstyle='arc3,rad=0'),
                zorder=1)


# ══════════════════════════════════════════════
# TITLE
# ══════════════════════════════════════════════
ax.text(12, 17.3, "Coreshell — Current Procurement Process", fontsize=22,
        color=WHITE, ha='center', va='center', fontweight='bold',
        fontfamily='sans-serif')

# Accent line under title
ax.plot([4, 20], [16.9, 16.9], color=ACCENT, linewidth=3, zorder=2)

ax.text(12, 16.55, "Battery Manufacturer  |  Supply Chain Team", fontsize=11,
        color=LIGHT_GRAY, ha='center', va='center', fontfamily='sans-serif')


# ══════════════════════════════════════════════
# LEGEND
# ══════════════════════════════════════════════
legend_y = 16.55
legend_items = [
    (1.2, '●', ENGINEER_COLOR, 'Engineer'),
    (3.2, '●', SC_COLOR, 'SC / Prisha'),
    (5.4, '●', VENDOR_COLOR, 'Vendor'),
    (7.4, '●', QUICKBOOKS_COLOR, 'QuickBooks'),
]
for lx, marker, color, label in legend_items:
    ax.text(lx, 17.3, marker, fontsize=14, color=color, ha='center', va='center')
    ax.text(lx + 0.3, 17.3, label, fontsize=9, color=LIGHT_GRAY, ha='left', va='center',
            fontfamily='sans-serif')


# ══════════════════════════════════════════════
# FLOW 1: VENDOR PURCHASE ORDERS (Left side)
# ══════════════════════════════════════════════
col1_x = 6.5
flow1_title_y = 15.8

# Section header
ax.text(col1_x, flow1_title_y, "FLOW 1: Vendor Purchase Orders", fontsize=14,
        color=ACCENT, ha='center', va='center', fontweight='bold',
        fontfamily='sans-serif')
ax.text(col1_x, flow1_title_y - 0.35, "(Custom parts, raw materials, specialty items)",
        fontsize=9, color=LIGHT_GRAY, ha='center', va='center', fontfamily='sans-serif')

# Step boxes
bw = 4.5  # box width
bh = 0.75  # box height

steps_y = [14.8, 13.7, 12.6, 11.5, 10.4, 9.3, 8.2, 7.1, 6.0]

# Step 1: Engineer needs something
draw_box(ax, col1_x, steps_y[0], bw, bh,
         "Engineer needs a part / material",
         border_color=ENGINEER_COLOR, fontsize=11,
         badge="ENGINEER", badge_color=ENGINEER_COLOR)

draw_arrow(ax, col1_x, steps_y[0] - bh/2, col1_x, steps_y[1] + bh/2, color=ARROW_COLOR)

# Step 2: Request for quote
draw_box(ax, col1_x, steps_y[1], bw, bh,
         "Ask vendor for quote & lead time\n(with specs from Engineer)",
         border_color=SC_COLOR, fontsize=10,
         badge="SC TEAM", badge_color=SC_COLOR)

draw_arrow(ax, col1_x, steps_y[1] - bh/2, col1_x, steps_y[2] + bh/2, color=ARROW_COLOR)

# Step 3: Vendor sends quote
draw_box(ax, col1_x, steps_y[2], bw, bh,
         "Vendor sends Quote",
         border_color=VENDOR_COLOR, fontsize=11,
         badge="VENDOR", badge_color=VENDOR_COLOR)

draw_arrow(ax, col1_x, steps_y[2] - bh/2, col1_x, steps_y[3] + bh/2, color=ARROW_COLOR)

# Step 4: SC creates PO in QuickBooks — HIGHLIGHT as "wants to automate"
draw_box(ax, col1_x, steps_y[3], bw, bh,
         "SC team creates PO → QuickBooks",
         color='#1A2A1F', border_color=ACCENT, fontsize=11,
         badge="SC TEAM → QUICKBOOKS", badge_color=QUICKBOOKS_COLOR)

# "Wants to automate" callout
ax.text(col1_x + bw/2 + 0.3, steps_y[3], ">> Wants to\n    automate",
        fontsize=9, color=ACCENT, ha='left', va='center',
        fontfamily='sans-serif', fontweight='bold',
        bbox=dict(boxstyle='round,pad=0.3', facecolor='#0A2A1F',
                  edgecolor=ACCENT, linewidth=1))

draw_arrow(ax, col1_x, steps_y[3] - bh/2, col1_x, steps_y[4] + bh/2, color=ARROW_COLOR)

# Step 5: PO sent to vendor
draw_box(ax, col1_x, steps_y[4], bw, bh,
         "Purchase Order sent to Vendor",
         border_color=SC_COLOR, fontsize=11,
         badge="SC TEAM", badge_color=SC_COLOR)

draw_arrow(ax, col1_x, steps_y[4] - bh/2, col1_x, steps_y[5] + bh/2, color=ARROW_COLOR)

# Step 6: Vendor sends invoice
draw_box(ax, col1_x, steps_y[5], bw, bh,
         "Vendor sends Invoice → QuickBooks",
         border_color=VENDOR_COLOR, fontsize=11,
         badge="VENDOR → QUICKBOOKS", badge_color=VENDOR_COLOR)

draw_arrow(ax, col1_x, steps_y[5] - bh/2, col1_x, steps_y[6] + bh/2, color=ARROW_COLOR)

# Step 7: Pay invoice
draw_box(ax, col1_x, steps_y[6], bw, bh,
         "Pay Invoice",
         border_color=SC_COLOR, fontsize=11,
         badge="SC TEAM", badge_color=SC_COLOR)

draw_arrow(ax, col1_x, steps_y[6] - bh/2, col1_x, steps_y[7] + bh/2, color=ARROW_COLOR)

# Step 8: Ask for shipment updates
draw_box(ax, col1_x, steps_y[7], bw, bh,
         "Ask vendor for shipment updates\n& tracking info",
         border_color=SC_COLOR, fontsize=10,
         badge="SC TEAM → VENDOR", badge_color=SC_COLOR)

draw_arrow(ax, col1_x, steps_y[7] - bh/2, col1_x, steps_y[8] + bh/2, color=ARROW_COLOR)

# Step 9: Shipped + tracking
draw_box(ax, col1_x, steps_y[8], bw, bh,
         "Vendor confirms: \"It's been shipped\"\n+ sends tracking info",
         border_color=VENDOR_COLOR, fontsize=10,
         badge="VENDOR", badge_color=VENDOR_COLOR)


# ══════════════════════════════════════════════
# FLOW 2: MARKETPLACE REQUISITIONS (Right side)
# ══════════════════════════════════════════════
col2_x = 17.5

ax.text(col2_x, flow1_title_y, "FLOW 2: Marketplace Orders", fontsize=14,
        color=ACCENT, ha='center', va='center', fontweight='bold',
        fontfamily='sans-serif')
ax.text(col2_x, flow1_title_y - 0.35, "(Amazon, eBay, standard supplies)",
        fontsize=9, color=LIGHT_GRAY, ha='center', va='center', fontfamily='sans-serif')

steps2_y = [14.8, 13.4, 11.9, 10.4, 8.9]
bh2 = 1.0

# Step 1: Requestor fills out req sheet
draw_box(ax, col2_x, steps2_y[0], bw, bh2,
         "Requestor fills out Excel req sheet\n(product link, qty, date needed,\nlocation)",
         border_color=ENGINEER_COLOR, fontsize=10,
         badge="ENGINEER / REQUESTOR", badge_color=ENGINEER_COLOR)

draw_arrow(ax, col2_x, steps2_y[0] - bh2/2, col2_x, steps2_y[1] + bh2/2, color=ARROW_COLOR)

# Step 2: Prisha manually adds to cart
draw_box(ax, col2_x, steps2_y[1], bw, bh2,
         "Prisha opens each link\n→ adds products to cart manually\n→ places order & pays",
         border_color=PRISHA_COLOR, fontsize=10,
         badge="PRISHA (MANUAL)", badge_color=PRISHA_COLOR)

# "Wants to automate" callout
ax.text(col2_x + bw/2 + 0.3, steps2_y[1], ">> Wants auto\n    cart-fill +\n    approval",
        fontsize=9, color=ACCENT, ha='left', va='center',
        fontfamily='sans-serif', fontweight='bold',
        bbox=dict(boxstyle='round,pad=0.3', facecolor='#0A2A1F',
                  edgecolor=ACCENT, linewidth=1))

draw_arrow(ax, col2_x, steps2_y[1] - bh2/2, col2_x, steps2_y[2] + bh2/2, color=ARROW_COLOR)

# Step 3: Keep receipt
draw_box(ax, col2_x, steps2_y[2], bw, bh2,
         "Keep receipt\n(for records / QuickBooks)",
         border_color=PRISHA_COLOR, fontsize=11,
         badge="PRISHA", badge_color=PRISHA_COLOR)

draw_arrow(ax, col2_x, steps2_y[2] - bh2/2, col2_x, steps2_y[3] + bh2/2, color=ARROW_COLOR)

# Step 4: Coworker asks where's my order
draw_box(ax, col2_x, steps2_y[3], bw, bh2,
         "Engineer asks Prisha:\n\"Where is my order?\"",
         border_color=ENGINEER_COLOR, fontsize=11,
         badge="ENGINEER → PRISHA", badge_color=ENGINEER_COLOR)

draw_arrow(ax, col2_x, steps2_y[3] - bh2/2, col2_x, steps2_y[4] + bh2/2, color=ARROW_COLOR)

# Step 5: Prisha manually looks up tracking
draw_box(ax, col2_x, steps2_y[4], bw, bh2,
         "Prisha manually looks up\ntracking on Amazon, carrier sites,\netc. and reports back",
         color='#2A1A1A', border_color='#FF4D4D', fontsize=10,
         badge="PRISHA (PAIN POINT)", badge_color='#FF4D4D')

# Pain callout
ax.text(col2_x + bw/2 + 0.3, steps2_y[4], "!! Biggest\n    pain point",
        fontsize=9, color='#FF4D4D', ha='left', va='center',
        fontfamily='sans-serif', fontweight='bold',
        bbox=dict(boxstyle='round,pad=0.3', facecolor='#2A1A1A',
                  edgecolor='#FF4D4D', linewidth=1))


# ══════════════════════════════════════════════
# DIVIDER LINE
# ══════════════════════════════════════════════
ax.plot([12, 12], [5.5, 16], color='#334155', linewidth=1, linestyle='--', zorder=0)


# ══════════════════════════════════════════════
# BOTTOM: PAIN POINTS SUMMARY
# ══════════════════════════════════════════════
# Background bar
pain_box = FancyBboxPatch((1, 0.8), 22, 4.2,
                          boxstyle="round,pad=0.2",
                          facecolor='#1E293B', edgecolor='#334155',
                          linewidth=1, zorder=1)
ax.add_patch(pain_box)

ax.text(12, 4.6, "KEY PAIN POINTS  &  DESIRED FEATURES", fontsize=13,
        color=ACCENT, ha='center', va='center', fontweight='bold',
        fontfamily='sans-serif')

ax.plot([4, 20], [4.3, 4.3], color='#334155', linewidth=1, zorder=2)

# Pain points in two columns
pain_left = [
    ("1.", "Auto-create tasks for next procurement step\n   & assign on Slack (e.g. customs clearance)", ACCENT),
    ("2.", "Tracking dashboard visible to everyone\n   (stop \"where's my order?\" questions)", WHITE),
    ("3.", "Alerts & task creation for delays", WHITE),
]

pain_right = [
    ("4.", "QuickBooks integration — auto-create POs", QUICKBOOKS_COLOR),
    ("5.", "Auto cart-fill from req sheet links\n   → Prisha approves & places order", PRISHA_COLOR),
    ("6.", "Email templates for vendor communication", WHITE),
]

for i, (marker, text, color) in enumerate(pain_left):
    py = 3.7 - i * 0.95
    ax.text(2, py, marker, fontsize=12, ha='center', va='center', color=ACCENT,
            fontweight='bold', fontfamily='sans-serif')
    ax.text(2.5, py, text, fontsize=10, color=color, ha='left', va='center',
            fontfamily='sans-serif', linespacing=1.4)

for i, (marker, text, color) in enumerate(pain_right):
    py = 3.7 - i * 0.95
    ax.text(13, py, marker, fontsize=12, ha='center', va='center', color=ACCENT,
            fontweight='bold', fontfamily='sans-serif')
    ax.text(13.5, py, text, fontsize=10, color=color, ha='left', va='center',
            fontfamily='sans-serif', linespacing=1.4)

# ══════════════════════════════════════════════
# SAVE
# ══════════════════════════════════════════════
output_path = "/Users/varungupta/Desktop/startup_ideas/procurement-ai/Coreshell_Procurement_Flow.png"
plt.tight_layout(pad=0.5)
plt.savefig(output_path, dpi=200, facecolor=DARK_BG, bbox_inches='tight', pad_inches=0.3)
plt.close()
print(f"✅ Flowchart saved to: {output_path}")
