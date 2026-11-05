import os
import sys
import math
import subprocess
import numpy as np
from PIL import Image, ImageDraw, ImageFont

WIDTH = 1920
HEIGHT = 1080
FPS = 30
TOTAL_FRAMES = 1740  # 58.0 seconds

# Font Loader
FONT_PATH = '/System/Library/Fonts/HelveticaNeue.ttc'

def get_font(size, bold=False):
    index = 1 if bold else 0
    try:
        return ImageFont.truetype(FONT_PATH, size, index=index)
    except:
        return ImageFont.load_default()

# Colors (RGBA)
PURPLE_PRIMARY = (126, 34, 206, 255)      # #7E22CE
PURPLE_DARK = (26, 11, 46, 255)           # #1A0B2E
PURPLE_DEEP = (19, 8, 38, 255)            # #130826
PURPLE_LIGHT = (250, 248, 255, 255)       # #FAF8FF
PURPLE_TINT = (233, 213, 255, 255)        # #E9D5FF
PURPLE_ACCENT = (168, 85, 247, 255)       # #A855F7
PURPLE_HEART = (147, 51, 234, 255)        # #9333EA (Brand Purple Heart!)
EMERALD = (5, 150, 105, 255)              # #059669
AMBER = (217, 119, 6, 255)                # #D97706
WHITE = (255, 255, 255, 255)
SLATE_900 = (15, 23, 42, 255)
SLATE_700 = (51, 65, 85, 255)
SLATE_500 = (100, 116, 139, 255)
SLATE_200 = (226, 232, 240, 255)
SLATE_100 = (241, 245, 249, 255)

# Pre-load & Pre-scale Reference Images to 1920x1080 once
def load_scaled_img(path):
    if os.path.exists(path):
        im = Image.open(path).convert('RGB')
        # Center crop and fit to 1920x1080
        aspect = WIDTH / HEIGHT
        im_aspect = im.width / im.height
        if im_aspect > aspect:
            new_h = HEIGHT
            new_w = int(HEIGHT * im_aspect)
        else:
            new_w = WIDTH
            new_h = int(WIDTH / im_aspect)
        im_resized = im.resize((new_w, new_h), Image.Resampling.BILINEAR)
        x0 = (new_w - WIDTH) // 2
        y0 = (new_h - HEIGHT) // 2
        return im_resized.crop((x0, y0, x0 + WIDTH, y0 + HEIGHT)).convert('RGBA')
    return Image.new('RGBA', (WIDTH, HEIGHT), (30, 20, 45, 255))

IMG_SCENE1 = load_scaled_img('public/images/scene1_evening_queue.jpg')
IMG_QR_SCAN = load_scaled_img('public/images/customer_qr_scan.jpg')
IMG_PACKING = load_scaled_img('public/images/scene6_shopkeeper_packing.jpg')
IMG_PICKUP = load_scaled_img('public/images/scene8_customer_pickup.jpg')

# Pre-render reusable Phone Bezel (Width 400, Height 810)
PHONE_W = 400
PHONE_H = 810
SCREEN_W = 360
SCREEN_H = 770
BEZEL_X = 20
BEZEL_Y = 20

PHONE_TEMPLATE = Image.new('RGBA', (PHONE_W, PHONE_H), (0, 0, 0, 0))
pdraw = ImageDraw.Draw(PHONE_TEMPLATE)
pdraw.rounded_rectangle([2, 2, PHONE_W - 2, PHONE_H - 2], radius=46, fill=(24, 24, 27, 255), outline=(75, 75, 85, 255), width=3)
pdraw.rounded_rectangle([7, 7, PHONE_W - 7, PHONE_H - 7], radius=42, fill=(10, 10, 12, 255))

# Screen mask for rounded corners
SCREEN_MASK = Image.new('L', (SCREEN_W, SCREEN_H), 0)
smask_draw = ImageDraw.Draw(SCREEN_MASK)
smask_draw.rounded_rectangle([0, 0, SCREEN_W, SCREEN_H], radius=34, fill=255)

def draw_purple_heart(draw, cx, cy, size=16, fill=PURPLE_HEART):
    r = size // 2
    draw.ellipse([cx - r, cy - r, cx, cy], fill=fill)
    draw.ellipse([cx, cy - r, cx + r, cy], fill=fill)
    points = [
        (cx - r, cy - r // 4),
        (cx + r, cy - r // 4),
        (cx, cy + r)
    ]
    draw.polygon(points, fill=fill)

def render_smartphone(screen_content):
    phone = PHONE_TEMPLATE.copy()
    phone.paste(screen_content, (BEZEL_X, BEZEL_Y), SCREEN_MASK)
    pdraw = ImageDraw.Draw(phone)
    # Dynamic Island
    pdraw.rounded_rectangle([PHONE_W // 2 - 40, 32, PHONE_W // 2 + 55, 56], radius=12, fill=(0, 0, 0, 255))
    pdraw.ellipse([PHONE_W // 2 + 30, 37, PHONE_W // 2 + 45, 51], fill=(20, 20, 45, 255))
    return phone

def draw_lower_third(canvas, tag, title, subtitle, progress=1.0):
    cdraw = ImageDraw.Draw(canvas)
    y_pos = 920
    box_w = 1140
    box_h = 105
    x_pos = (WIDTH - box_w) // 2
    
    cdraw.rounded_rectangle([x_pos + 4, y_pos + 4, x_pos + box_w + 4, y_pos + box_h + 4], radius=24, fill=(0, 0, 0, 100))
    cdraw.rounded_rectangle([x_pos, y_pos, x_pos + box_w, y_pos + box_h], radius=24, fill=(19, 8, 38, 235), outline=(168, 85, 247, 140), width=2)
    
    # Tag Pill
    cdraw.rounded_rectangle([x_pos + 24, y_pos + 18, x_pos + 230, y_pos + 48], radius=14, fill=(126, 34, 206, 210))
    cdraw.text((x_pos + 38, y_pos + 25), tag, font=get_font(13, bold=True), fill=WHITE)
    
    # Title & Subtitle
    cdraw.text((x_pos + 250, y_pos + 20), title, font=get_font(22, bold=True), fill=WHITE)
    cdraw.text((x_pos + 250, y_pos + 56), subtitle, font=get_font(16, bold=False), fill=(216, 180, 254, 255))
    
    # Progress indicator bar
    bar_w = int((box_w - 48) * max(0.0, min(1.0, progress)))
    if bar_w > 5:
        cdraw.rounded_rectangle([x_pos + 24, y_pos + box_h - 8, x_pos + 24 + bar_w, y_pos + box_h - 4], radius=2, fill=PURPLE_ACCENT)

# ==============================================================================
# SCENE 1: THE PROBLEM (0:00 - 0:06.5 = 195 frames)
# ==============================================================================
def render_scene1(frame_idx, total_scene_frames):
    t = frame_idx / total_scene_frames
    
    # Fast subtle pan
    offset_x = int(-20 * t)
    canvas = IMG_SCENE1.copy()
    cdraw = ImageDraw.Draw(canvas)
    
    # Top Location Pill
    cdraw.rounded_rectangle([WIDTH // 2 - 210, 40, WIDTH // 2 + 210, 80], radius=20, fill=(0, 0, 0, 180), outline=(255, 255, 255, 60), width=1)
    cdraw.text((WIDTH // 2 - 180, 50), "INDIAN NEIGHBORHOOD · EVENING COMMUTE", font=get_font(13, bold=True), fill=WHITE)
    
    # Central High-Legibility Problem Callout Card
    card_w = 920
    card_h = 160
    card_x = (WIDTH - card_w) // 2
    card_y = 680
    
    cdraw.rounded_rectangle([card_x + 4, card_y + 4, card_x + card_w + 4, card_y + card_h + 4], radius=24, fill=(0, 0, 0, 120))
    cdraw.rounded_rectangle([card_x, card_y, card_x + card_w, card_y + card_h], radius=24, fill=(19, 8, 38, 235), outline=(168, 85, 247, 140), width=2)
    
    cdraw.text((card_x + 36, card_y + 24), "Still waiting for your everyday essentials?", font=get_font(28, bold=True), fill=WHITE)
    cdraw.text((card_x + 36, card_y + 70), "Standing at crowded counters while shopkeepers bag milk, bread & curd item-by-item.", font=get_font(17, bold=False), fill=(216, 180, 254, 255))
    
    cdraw.rounded_rectangle([card_x + 36, card_y + 110, card_x + 380, card_y + 140], radius=12, fill=(239, 68, 68, 60), outline=(239, 68, 68, 140))
    cdraw.text((card_x + 50, card_y + 116), "⏱ 10–15 minutes lost every evening", font=get_font(13, bold=True), fill=(254, 202, 202, 255))
    
    draw_lower_third(canvas, "THE PROBLEM", "The Daily Neighborhood Friction", "Local shopping shouldn't take longer than it needs to.", progress=t)
    return canvas

# ==============================================================================
# SCENE 2: DISCOVER NEARBY SHOPS (0:06.5 - 0:13.0 = 195 frames)
# ==============================================================================
def render_scene2(frame_idx, total_scene_frames):
    t = frame_idx / total_scene_frames
    
    canvas = Image.new('RGBA', (WIDTH, HEIGHT), PURPLE_LIGHT)
    cdraw = ImageDraw.Draw(canvas)
    
    cdraw.ellipse([200, 100, 800, 700], fill=(233, 213, 255, 120))
    cdraw.ellipse([1100, 300, 1700, 900], fill=(243, 232, 255, 140))
    
    screen = Image.new('RGBA', (SCREEN_W, SCREEN_H), WHITE)
    sdraw = ImageDraw.Draw(screen)
    
    # Screen Header
    sdraw.rectangle([0, 0, SCREEN_W, 115], fill=PURPLE_DEEP)
    sdraw.text((20, 42), "MultiStore", font=get_font(19, bold=True), fill=WHITE)
    sdraw.rounded_rectangle([250, 40, 340, 68], radius=10, fill=(126, 34, 206, 180))
    sdraw.text((262, 46), "800m Radar", font=get_font(10, bold=True), fill=WHITE)
    sdraw.text((20, 82), "📍 Sector 7 Market Complex", font=get_font(11, bold=False), fill=(216, 180, 254, 255))
    
    # Search Bar
    sdraw.rounded_rectangle([18, 130, 342, 168], radius=10, fill=PURPLE_LIGHT, outline=PURPLE_TINT, width=1)
    sdraw.text((32, 140), "🔍 Search shops, milk, provisions...", font=get_font(11, bold=False), fill=SLATE_500)
    
    sdraw.text((18, 185), "Explore Stores Near To You", font=get_font(15, bold=True), fill=SLATE_900)
    
    # Card 1: Shree Dairy
    card1_y = 215
    is_tapped = (t > 0.6)
    border_col = PURPLE_ACCENT if is_tapped else PURPLE_TINT
    bg_col = (250, 245, 255, 255) if is_tapped else WHITE
    
    sdraw.rounded_rectangle([18, card1_y, 342, card1_y + 165], radius=14, fill=bg_col, outline=border_col, width=2 if is_tapped else 1)
    sdraw.text((32, card1_y + 14), "Shree Dairy", font=get_font(16, bold=True), fill=SLATE_900)
    sdraw.rounded_rectangle([140, card1_y + 14, 205, card1_y + 32], radius=6, fill=(243, 232, 255, 255))
    sdraw.text((148, card1_y + 16), "250m · Open", font=get_font(9, bold=True), fill=PURPLE_PRIMARY)
    draw_purple_heart(sdraw, 320, card1_y + 24, size=15)
    
    sdraw.text((32, card1_y + 40), "Milk • Dairy • Daily Essentials", font=get_font(11, bold=False), fill=SLATE_500)
    sdraw.text((32, card1_y + 58), "★ 4.9 (180+ regulars)", font=get_font(10, bold=True), fill=AMBER)
    
    sdraw.rounded_rectangle([32, card1_y + 82, 328, card1_y + 120], radius=8, fill=PURPLE_LIGHT, outline=PURPLE_TINT)
    sdraw.text((42, card1_y + 89), "🥛 Usual: Full Cream Milk + Dahi", font=get_font(10, bold=True), fill=PURPLE_PRIMARY)
    sdraw.text((42, card1_y + 104), "1-Tap Repeat Basket · ₹138", font=get_font(9, bold=False), fill=SLATE_500)
    
    sdraw.rounded_rectangle([32, card1_y + 130, 328, card1_y + 155], radius=8, fill=PURPLE_PRIMARY if is_tapped else (243, 232, 255, 255))
    sdraw.text((125, card1_y + 135), "TAP TO ENTER STORE →" if not is_tapped else "OPENING STORE...", font=get_font(9, bold=True), fill=WHITE if is_tapped else PURPLE_PRIMARY)
    
    # Card 2: Mahesh Kirana
    card2_y = 395
    sdraw.rounded_rectangle([18, card2_y, 342, card2_y + 150], radius=14, fill=WHITE, outline=PURPLE_TINT)
    sdraw.text((32, card2_y + 14), "Mahesh Kirana & General", font=get_font(16, bold=True), fill=SLATE_900)
    sdraw.rounded_rectangle([220, card2_y + 14, 285, card2_y + 32], radius=6, fill=(243, 232, 255, 255))
    sdraw.text((228, card2_y + 16), "400m · Open", font=get_font(9, bold=True), fill=PURPLE_PRIMARY)
    draw_purple_heart(sdraw, 320, card2_y + 24, size=15)
    
    sdraw.text((32, card2_y + 40), "Groceries • Spices • Snacks", font=get_font(11, bold=False), fill=SLATE_500)
    sdraw.text((32, card2_y + 58), "★ 4.8 (240+ regulars)", font=get_font(10, bold=True), fill=AMBER)
    
    sdraw.rounded_rectangle([32, card2_y + 82, 328, card2_y + 120], radius=8, fill=PURPLE_LIGHT, outline=PURPLE_TINT)
    sdraw.text((42, card2_y + 89), "🌾 Usual: Atta 5kg + Toor Dal 1kg", font=get_font(10, bold=True), fill=PURPLE_PRIMARY)
    sdraw.text((42, card2_y + 104), "1-Tap Repeat Basket · ₹380", font=get_font(9, bold=False), fill=SLATE_500)
    
    # Tab Bar
    sdraw.rectangle([0, 710, SCREEN_W, SCREEN_H], fill=WHITE, outline=SLATE_200)
    sdraw.text((30, 735), "🏪 Stores", font=get_font(11, bold=True), fill=PURPLE_PRIMARY)
    sdraw.text((140, 735), "💜 My Shops", font=get_font(11, bold=True), fill=PURPLE_PRIMARY)
    sdraw.text((255, 735), "⚡ Pickups", font=get_font(11, bold=True), fill=SLATE_500)
    
    phone = render_smartphone(screen)
    canvas.paste(phone, (WIDTH // 2 - PHONE_W // 2, 70), phone)
    
    if t > 0.55:
        tap_progress = min(1.0, (t - 0.55) / 0.15)
        tap_x = WIDTH // 2 + 30
        tap_y = 410
        radius = int(25 * tap_progress)
        cdraw.ellipse([tap_x - radius, tap_y - radius, tap_x + radius, tap_y + radius], outline=(168, 85, 247, int(255 * (1 - tap_progress))), width=3)
        cdraw.ellipse([tap_x - 10, tap_y - 10, tap_x + 10, tap_y + 10], fill=(126, 34, 206, 200))
        
    draw_lower_third(canvas, "01 · DISCOVER", "Explore Stores Near To You", "Discover trusted neighborhood shops within 800m.", progress=t)
    return canvas

# ==============================================================================
# SCENE 3: SCAN & SAVE SHOP (0:13.0 - 0:19.0 = 180 frames)
# ==============================================================================
def render_scene3(frame_idx, total_scene_frames):
    t = frame_idx / total_scene_frames
    
    canvas = IMG_QR_SCAN.copy()
    cdraw = ImageDraw.Draw(canvas)
    
    # Scanner HUD Viewfinder
    vf_w = 460
    vf_h = 460
    cx = WIDTH // 2
    cy = HEIGHT // 2 - 40
    
    arm = 50
    thick = 6
    col = (168, 85, 247, 255)
    
    cdraw.line([cx - vf_w//2, cy - vf_h//2, cx - vf_w//2 + arm, cy - vf_h//2], fill=col, width=thick)
    cdraw.line([cx - vf_w//2, cy - vf_h//2, cx - vf_w//2, cy - vf_h//2 + arm], fill=col, width=thick)
    cdraw.line([cx + vf_w//2, cy - vf_h//2, cx + vf_w//2 - arm, cy - vf_h//2], fill=col, width=thick)
    cdraw.line([cx + vf_w//2, cy - vf_h//2, cx + vf_w//2, cy - vf_h//2 + arm], fill=col, width=thick)
    cdraw.line([cx - vf_w//2, cy + vf_h//2, cx - vf_w//2 + arm, cy + vf_h//2], fill=col, width=thick)
    cdraw.line([cx - vf_w//2, cy + vf_h//2, cx - vf_w//2, cy + vf_h//2 - arm], fill=col, width=thick)
    cdraw.line([cx + vf_w//2, cy + vf_h//2, cx + vf_w//2 - arm, cy + vf_h//2], fill=col, width=thick)
    cdraw.line([cx + vf_w//2, cy + vf_h//2, cx + vf_w//2, cy + vf_h//2 - arm], fill=col, width=thick)
    
    laser_y = int(cy - vf_h//2 + (vf_h) * ((t * 2.2) % 1.0))
    cdraw.line([cx - vf_w//2 + 10, laser_y, cx + vf_w//2 - 10, laser_y], fill=(216, 180, 254, 255), width=4)
    
    if t >= 0.45:
        succ_t = min(1.0, (t - 0.45) / 0.2)
        pop_scale = 1.0 + 0.08 * math.sin(succ_t * math.pi)
        
        bw = int(580 * pop_scale)
        bh = int(180 * pop_scale)
        bx = (WIDTH - bw) // 2
        by = cy - bh // 2
        
        cdraw.rounded_rectangle([bx + 4, by + 4, bx + bw + 4, by + bh + 4], radius=24, fill=(0, 0, 0, 140))
        cdraw.rounded_rectangle([bx, by, bx + bw, by + bh], radius=24, fill=(19, 8, 38, 245), outline=PURPLE_ACCENT, width=2)
        
        cdraw.ellipse([bx + 30, by + 40, bx + 90, by + 100], fill=(126, 34, 206, 255))
        cdraw.text((bx + 46, by + 50), "✓", font=get_font(34, bold=True), fill=WHITE)
        
        cdraw.text((bx + 110, by + 34), "✓ Shop Connected", font=get_font(14, bold=True), fill=(216, 180, 254, 255))
        cdraw.text((bx + 110, by + 58), "Shree Dairy added to My Shops", font=get_font(22, bold=True), fill=WHITE)
        draw_purple_heart(cdraw, bx + 475, by + 72, size=18)
        
        cdraw.rounded_rectangle([bx + 110, by + 105, bx + 400, by + 140], radius=10, fill=(126, 34, 206, 180))
        cdraw.text((bx + 125, by + 114), "1-Tap Habitual Reorder Activated", font=get_font(12, bold=True), fill=WHITE)
        
    draw_lower_third(canvas, "02 · SCAN & SAVE", "Scan Counter QR. Saved to Phone Forever.", "Point camera at counter standee. Shop is added to your personal network in 1 tap.", progress=t)
    return canvas

# ==============================================================================
# SCENE 4: BROWSE PRODUCTS (0:19.0 - 0:26.0 = 210 frames)
# ==============================================================================
def render_scene4(frame_idx, total_scene_frames):
    t = frame_idx / total_scene_frames
    
    canvas = Image.new('RGBA', (WIDTH, HEIGHT), PURPLE_LIGHT)
    cdraw = ImageDraw.Draw(canvas)
    
    cdraw.ellipse([200, 100, 700, 600], fill=(233, 213, 255, 120))
    cdraw.ellipse([1200, 400, 1700, 900], fill=(243, 232, 255, 140))
    
    screen = Image.new('RGBA', (SCREEN_W, SCREEN_H), WHITE)
    sdraw = ImageDraw.Draw(screen)
    
    # Store Header
    sdraw.rectangle([0, 0, SCREEN_W, 105], fill=PURPLE_DEEP)
    sdraw.text((20, 40), "Shree Dairy", font=get_font(19, bold=True), fill=WHITE)
    draw_purple_heart(sdraw, 145, 52, size=13)
    sdraw.text((20, 70), "Open · 250m · Counter Pickup", font=get_font(11, bold=False), fill=(216, 180, 254, 255))
    
    milk_qty = 2 if t > 0.25 else 0
    curd_qty = 1 if t > 0.48 else 0
    bread_qty = 1 if t > 0.68 else 0
    
    items = [
        ("Full Cream Milk 1L", "₹58", "In Stock", milk_qty, 120),
        ("Fresh Dahi (Curd) 500g", "₹42", "In Stock", curd_qty, 225),
        ("Multigrain Bread", "₹35", "In Stock", bread_qty, 330),
        ("Fresh Paneer 200g", "₹115", "In Stock", 0, 435)
    ]
    
    for title, price, stock, qty, y in items:
        sdraw.rounded_rectangle([18, y, 342, y + 90], radius=14, fill=WHITE, outline=PURPLE_TINT if qty == 0 else PURPLE_PRIMARY, width=2 if qty > 0 else 1)
        sdraw.text((32, y + 15), title, font=get_font(14, bold=True), fill=SLATE_900)
        sdraw.text((32, y + 40), f"{price} · {stock}", font=get_font(11, bold=False), fill=SLATE_500)
        
        if qty > 0:
            sdraw.rounded_rectangle([250, y + 22, 330, y + 62], radius=10, fill=PURPLE_PRIMARY)
            sdraw.text((265, y + 30), f"× {qty}", font=get_font(13, bold=True), fill=WHITE)
        else:
            sdraw.rounded_rectangle([265, y + 22, 330, y + 62], radius=10, fill=PURPLE_LIGHT, outline=PURPLE_TINT)
            sdraw.text((290, y + 30), "+", font=get_font(15, bold=True), fill=PURPLE_PRIMARY)
            
    total_qty = milk_qty + curd_qty + bread_qty
    total_price = milk_qty * 58 + curd_qty * 42 + bread_qty * 35
    
    if total_qty > 0:
        cart_y = 620
        sdraw.rounded_rectangle([15, cart_y, 345, cart_y + 115], radius=18, fill=PURPLE_DEEP, outline=PURPLE_ACCENT, width=2)
        sdraw.text((30, cart_y + 18), f"{total_qty} Items Added", font=get_font(12, bold=True), fill=(216, 180, 254, 255))
        sdraw.text((30, cart_y + 40), f"Total: ₹{total_price}", font=get_font(20, bold=True), fill=WHITE)
        sdraw.text((30, cart_y + 74), "✓ 0% Delivery Markup · Shelf Price", font=get_font(9, bold=False), fill=EMERALD)
        
        sdraw.rounded_rectangle([215, cart_y + 32, 325, cart_y + 80], radius=12, fill=PURPLE_PRIMARY)
        sdraw.text((232, cart_y + 46), "Proceed →", font=get_font(11, bold=True), fill=WHITE)
        
    phone = render_smartphone(screen)
    canvas.paste(phone, (WIDTH // 2 - PHONE_W // 2, 70), phone)
    
    draw_lower_third(canvas, "03 · BROWSE PRODUCTS", "Live Neighborhood Product Catalog", "Browse live counter stock and authentic prices with zero delivery surcharges.", progress=t)
    return canvas

# ==============================================================================
# SCENE 5: ORDER BEFORE ARRIVAL (0:26.0 - 0:33.0 = 210 frames)
# ==============================================================================
def render_scene5(frame_idx, total_scene_frames):
    t = frame_idx / total_scene_frames
    
    canvas = Image.new('RGBA', (WIDTH, HEIGHT), PURPLE_LIGHT)
    cdraw = ImageDraw.Draw(canvas)
    
    cdraw.ellipse([300, 200, 800, 700], fill=(233, 213, 255, 120))
    cdraw.ellipse([1100, 200, 1600, 700], fill=(243, 232, 255, 140))
    
    screen = Image.new('RGBA', (SCREEN_W, SCREEN_H), WHITE)
    sdraw = ImageDraw.Draw(screen)
    
    # Header
    sdraw.rectangle([0, 0, SCREEN_W, 105], fill=PURPLE_DEEP)
    sdraw.text((20, 40), "Checkout & Pickup", font=get_font(19, bold=True), fill=WHITE)
    sdraw.text((20, 70), "Pickup from Shree Dairy (250m)", font=get_font(11, bold=False), fill=(216, 180, 254, 255))
    
    sdraw.rounded_rectangle([18, 120, 342, 162], radius=10, fill=(236, 253, 245, 255), outline=EMERALD, width=1)
    sdraw.text((32, 130), "⚡ STORE PICKUP · NOT DELIVERY", font=get_font(11, bold=True), fill=EMERALD)
    sdraw.text((32, 146), "Pack ahead. Zero delivery markup. Zero wait.", font=get_font(9, bold=False), fill=SLATE_700)
    
    sdraw.rounded_rectangle([18, 175, 342, 285], radius=14, fill=WHITE, outline=PURPLE_TINT)
    sdraw.text((32, 188), "Order Summary (3 items)", font=get_font(12, bold=True), fill=SLATE_900)
    sdraw.text((32, 212), "• Full Cream Milk 1L × 2    ₹116", font=get_font(11, bold=False), fill=SLATE_700)
    sdraw.text((32, 232), "• Fresh Dahi 500g × 1           ₹42", font=get_font(11, bold=False), fill=SLATE_700)
    sdraw.text((32, 252), "• Multigrain Bread × 1           ₹35", font=get_font(11, bold=False), fill=SLATE_700)
    sdraw.text((250, 260), "Total: ₹193", font=get_font(13, bold=True), fill=PURPLE_PRIMARY)
    
    sdraw.text((18, 305), "When will you arrive at the shop?", font=get_font(13, bold=True), fill=SLATE_900)
    
    sdraw.rounded_rectangle([18, 330, 115, 375], radius=10, fill=PURPLE_PRIMARY)
    sdraw.text((32, 345), "⚡ 5 min", font=get_font(12, bold=True), fill=WHITE)
    
    sdraw.rounded_rectangle([125, 330, 225, 375], radius=10, fill=PURPLE_LIGHT, outline=PURPLE_TINT)
    sdraw.text((145, 345), "10 min", font=get_font(12, bold=False), fill=SLATE_700)
    
    sdraw.rounded_rectangle([235, 330, 335, 375], radius=10, fill=PURPLE_LIGHT, outline=PURPLE_TINT)
    sdraw.text((255, 345), "15 min", font=get_font(12, bold=False), fill=SLATE_700)
    
    sdraw.text((18, 390), "✓ \"I'm arriving in 5 min on evening commute\"", font=get_font(10, bold=True), fill=PURPLE_PRIMARY)
    
    is_ordered = (t > 0.5)
    btn_col = EMERALD if is_ordered else PURPLE_PRIMARY
    sdraw.rounded_rectangle([18, 425, 342, 480], radius=14, fill=btn_col)
    btn_txt = "✓ ORDER PLACED (₹193)" if is_ordered else "Place Order · Arriving in 5m"
    sdraw.text((60, 444), btn_txt, font=get_font(14, bold=True), fill=WHITE)
    
    if is_ordered:
        sdraw.rounded_rectangle([18, 510, 342, 650], radius=18, fill=PURPLE_DEEP, outline=PURPLE_ACCENT, width=2)
        sdraw.text((32, 530), "✓ ORDER SENT TO SHREE DAIRY", font=get_font(11, bold=True), fill=(216, 180, 254, 255))
        sdraw.text((32, 555), "Preparing for your arrival", font=get_font(17, bold=True), fill=WHITE)
        sdraw.text((32, 585), "Shopkeeper is packing your items now.", font=get_font(11, bold=False), fill=(216, 180, 254, 255))
        sdraw.text((32, 615), "Pickup Code: MS-4821", font=get_font(14, bold=True), fill=WHITE)
        
    phone = render_smartphone(screen)
    canvas.paste(phone, (WIDTH // 2 - PHONE_W // 2, 70), phone)
    
    draw_lower_third(canvas, "04 · COMMUTE PRE-ORDER", "Order Ahead on Your Way Home", "Tell the shopkeeper your arrival time. Order packed before you step inside.", progress=t)
    return canvas

# ==============================================================================
# SCENE 6: SHOPKEEPER RECEIVES & PACKS (0:33.0 - 0:41.0 = 240 frames)
# ==============================================================================
def render_scene6(frame_idx, total_scene_frames):
    t = frame_idx / total_scene_frames
    
    canvas = IMG_PACKING.copy()
    cdraw = ImageDraw.Draw(canvas)
    
    card_w = 680
    card_h = 360
    card_x = 80
    card_y = 120
    
    is_accepted = (t > 0.45)
    status_bg = (245, 158, 11, 230) if is_accepted else (126, 34, 206, 230)
    
    cdraw.rounded_rectangle([card_x + 6, card_y + 6, card_x + card_w + 6, card_y + card_h + 6], radius=24, fill=(0, 0, 0, 140))
    cdraw.rounded_rectangle([card_x, card_y, card_x + card_w, card_y + card_h], radius=24, fill=(19, 8, 38, 245), outline=PURPLE_ACCENT, width=2)
    
    cdraw.rounded_rectangle([card_x + 24, card_y + 20, card_x + card_w - 24, card_y + 60], radius=12, fill=status_bg)
    status_text = "🟡 PACKING IN PROGRESS (Customer Arriving in 4 min)" if is_accepted else "🔔 NEW INCOMING PRE-ORDER · 5-MIN ARRIVAL"
    cdraw.text((card_x + 40, card_y + 30), status_text, font=get_font(14, bold=True), fill=WHITE)
    
    cdraw.text((card_x + 36, card_y + 85), "ORDER #MS-1048", font=get_font(24, bold=True), fill=WHITE)
    cdraw.text((card_x + 420, card_y + 88), "Total: ₹193", font=get_font(22, bold=True), fill=(216, 180, 254, 255))
    
    cdraw.text((card_x + 36, card_y + 130), "• Full Cream Milk 1L (× 2)", font=get_font(16, bold=False), fill=WHITE)
    cdraw.text((card_x + 36, card_y + 165), "• Fresh Dahi 500g (× 1)", font=get_font(16, bold=False), fill=WHITE)
    cdraw.text((card_x + 36, card_y + 200), "• Multigrain Bread (× 1)", font=get_font(16, bold=False), fill=WHITE)
    
    btn_y = card_y + 260
    if is_accepted:
        cdraw.rounded_rectangle([card_x + 36, btn_y, card_x + card_w - 36, btn_y + 65], radius=16, fill=EMERALD)
        cdraw.text((card_x + 180, btn_y + 20), "✓ ORDER ACCEPTED · PACKING NOW", font=get_font(16, bold=True), fill=WHITE)
    else:
        cdraw.rounded_rectangle([card_x + 36, btn_y, card_x + card_w - 36, btn_y + 65], radius=16, fill=PURPLE_PRIMARY)
        cdraw.text((card_x + 200, btn_y + 20), "TAP TO ACCEPT & PACK", font=get_font(16, bold=True), fill=WHITE)
        
    draw_lower_third(canvas, "05 · MERCHANT COUNTER OS", "Shopkeeper Receives Ahead of Time", "Order pops up instantly on the shop counter. Items are packed before you arrive.", progress=t)
    return canvas

# ==============================================================================
# SCENE 7: REAL-TIME STATUS SYNC (0:41.0 - 0:47.0 = 180 frames)
# ==============================================================================
def render_scene7(frame_idx, total_scene_frames):
    t = frame_idx / total_scene_frames
    
    canvas = Image.new('RGBA', (WIDTH, HEIGHT), PURPLE_DARK)
    cdraw = ImageDraw.Draw(canvas)
    
    is_ready = (t > 0.5)
    
    cdraw.text((WIDTH // 2 - 240, 50), "⚡ Supabase Live Real-Time Sync", font=get_font(26, bold=True), fill=WHITE)
    cdraw.text((WIDTH // 2 - 200, 90), "Instant 2-way automatic synchronization without page refresh", font=get_font(14, bold=False), fill=(216, 180, 254, 255))
    
    cust_x = 240
    cust_y = 150
    cust_w = 640
    cust_h = 700
    
    cdraw.rounded_rectangle([cust_x, cust_y, cust_x + cust_w, cust_y + cust_h], radius=28, fill=WHITE, outline=PURPLE_TINT)
    cdraw.rounded_rectangle([cust_x, cust_y, cust_x + cust_w, cust_y + 80], radius=28, fill=PURPLE_DEEP)
    cdraw.text((cust_x + 30, cust_y + 30), "CUSTOMER PHONE", font=get_font(16, bold=True), fill=WHITE)
    
    if is_ready:
        cdraw.rounded_rectangle([cust_x + 30, cust_y + 110, cust_x + cust_w - 30, cust_y + 220], radius=18, fill=(236, 253, 245, 255), outline=EMERALD, width=2)
        cdraw.text((cust_x + 50, cust_y + 130), "✓ READY FOR PICKUP", font=get_font(22, bold=True), fill=EMERALD)
        cdraw.text((cust_x + 50, cust_y + 170), "Your order is packed & waiting at Shree Dairy counter.", font=get_font(14, bold=False), fill=SLATE_700)
    else:
        cdraw.rounded_rectangle([cust_x + 30, cust_y + 110, cust_x + cust_w - 30, cust_y + 220], radius=18, fill=(254, 243, 199, 255), outline=AMBER, width=2)
        cdraw.text((cust_x + 50, cust_y + 130), "🟡 PACKING IN PROGRESS", font=get_font(22, bold=True), fill=AMBER)
        cdraw.text((cust_x + 50, cust_y + 170), "Shopkeeper is bagging your milk & provisions...", font=get_font(14, bold=False), fill=SLATE_700)
        
    cdraw.rounded_rectangle([cust_x + 30, cust_y + 250, cust_x + cust_w - 30, cust_y + 440], radius=20, fill=PURPLE_LIGHT, outline=PURPLE_PRIMARY, width=2)
    cdraw.text((cust_x + 50, cust_y + 275), "DIGITAL PICKUP CODE", font=get_font(13, bold=True), fill=PURPLE_PRIMARY)
    cdraw.text((cust_x + 50, cust_y + 310), "MS-4821", font=get_font(52, bold=True), fill=SLATE_900)
    cdraw.text((cust_x + 50, cust_y + 390), "Show this code at counter for 15-second pickup.", font=get_font(13, bold=False), fill=SLATE_500)
    
    merch_x = 1040
    merch_y = 150
    merch_w = 640
    merch_h = 700
    
    cdraw.rounded_rectangle([merch_x, merch_y, merch_x + merch_w, merch_y + merch_h], radius=28, fill=(24, 24, 27, 255), outline=SLATE_700)
    cdraw.rounded_rectangle([merch_x, merch_y, merch_x + merch_w, merch_y + 80], radius=28, fill=PURPLE_PRIMARY)
    cdraw.text((merch_x + 30, merch_y + 30), "MERCHANT COUNTER OS", font=get_font(16, bold=True), fill=WHITE)
    
    cdraw.text((merch_x + 30, merch_y + 120), "Active Order: #MS-1048", font=get_font(20, bold=True), fill=WHITE)
    cdraw.text((merch_x + 30, merch_y + 160), "Items: Milk ×2, Curd ×1, Bread ×1", font=get_font(15, bold=False), fill=(216, 180, 254, 255))
    
    btn_col = EMERALD if is_ready else AMBER
    btn_lbl = "✓ MARKED: READY FOR PICKUP" if is_ready else "TAP WHEN PACKED → MARK READY"
    cdraw.rounded_rectangle([merch_x + 30, merch_y + 250, merch_x + merch_w - 30, merch_y + 340], radius=20, fill=btn_col)
    cdraw.text((merch_x + 60, merch_y + 285), btn_lbl, font=get_font(18, bold=True), fill=WHITE)
    
    cdraw.text((merch_x + 30, merch_y + 380), "Elapsed Time: 2 min 14 sec (Ahead of customer arrival)", font=get_font(13, bold=False), fill=(148, 163, 184, 255))
    
    pulse_w = int(60 * (1 + 0.3 * math.sin(t * 12)))
    cdraw.line([cust_x + cust_w, HEIGHT // 2, merch_x, HEIGHT // 2], fill=PURPLE_ACCENT, width=4)
    cdraw.ellipse([WIDTH // 2 - pulse_w//2, HEIGHT // 2 - pulse_w//2, WIDTH // 2 + pulse_w//2, HEIGHT // 2 + pulse_w//2], fill=(168, 85, 247, 180))
    cdraw.text((WIDTH // 2 - 20, HEIGHT // 2 - 14), "⚡", font=get_font(24, bold=True), fill=WHITE)
    
    draw_lower_third(canvas, "06 · REAL-TIME SYNC", "Two-Way Instant Synchronization", "Automatic live updates between customer phone and shop counter without manual refresh.", progress=t)
    return canvas

# ==============================================================================
# SCENE 8: CUSTOMER PICKUP (0:47.0 - 0:53.0 = 180 frames)
# ==============================================================================
def render_scene8(frame_idx, total_scene_frames):
    t = frame_idx / total_scene_frames
    
    canvas = IMG_PICKUP.copy()
    cdraw = ImageDraw.Draw(canvas)
    
    card_w = 640
    card_h = 160
    card_x = (WIDTH - card_w) // 2
    card_y = 70
    
    cdraw.rounded_rectangle([card_x + 4, card_y + 4, card_x + card_w + 4, card_y + card_h + 4], radius=24, fill=(0, 0, 0, 140))
    cdraw.rounded_rectangle([card_x, card_y, card_x + card_w, card_y + card_h], radius=24, fill=(19, 8, 38, 240), outline=EMERALD, width=2)
    
    cdraw.ellipse([card_x + 30, card_y + 40, card_x + 90, card_y + 100], fill=EMERALD)
    cdraw.text((card_x + 46, card_y + 50), "✓", font=get_font(34, bold=True), fill=WHITE)
    
    cdraw.text((card_x + 110, card_y + 36), "ORDER COLLECTED · 15 SECONDS TOTAL", font=get_font(13, bold=True), fill=EMERALD)
    cdraw.text((card_x + 110, card_y + 64), "Zero Queue · Zero Wait Time", font=get_font(24, bold=True), fill=WHITE)
    cdraw.text((card_x + 110, card_y + 108), "Parcel handed over with Code MS-4821. Ready to head home.", font=get_font(14, bold=False), fill=(216, 180, 254, 255))
    
    draw_lower_third(canvas, "07 · ZERO WAIT PICKUP", "Pick Up Without The Wait", "Walk up to the counter, show code, collect sealed bag, and be on your way in seconds.", progress=t)
    return canvas

# ==============================================================================
# SCENE 9: MULTISTORE BRAND OUTRO (0:53.0 - 0:58.0 = 150 frames)
# ==============================================================================
def render_scene9(frame_idx, total_scene_frames):
    t = frame_idx / total_scene_frames
    
    canvas = Image.new('RGBA', (WIDTH, HEIGHT), PURPLE_DEEP)
    cdraw = ImageDraw.Draw(canvas)
    
    cdraw.ellipse([WIDTH // 2 - 500, HEIGHT // 2 - 400, WIDTH // 2 + 500, HEIGHT // 2 + 400], fill=(126, 34, 206, 60))
    cdraw.ellipse([WIDTH // 2 - 300, HEIGHT // 2 - 250, WIDTH // 2 + 300, HEIGHT // 2 + 250], fill=(168, 85, 247, 80))
    
    # Brand Name (Capital M, Capital S!)
    cdraw.text((WIDTH // 2 - 240, 200), "MultiStore", font=get_font(84, bold=True), fill=WHITE)
    draw_purple_heart(cdraw, WIDTH // 2 + 275, 250, size=32)
    
    # Tagline
    cdraw.text((WIDTH // 2 - 290, 310), "Your local shops. Always with you.", font=get_font(34, bold=True), fill=(216, 180, 254, 255))
    
    # 4 Pillars Workflow Bar
    pill_y = 420
    pillars = [
        ("01", "Discover Nearby"),
        ("02", "Scan & Save"),
        ("03", "Order on Commute"),
        ("04", "15s Counter Pickup")
    ]
    
    start_x = WIDTH // 2 - 460
    for i, (num, name) in enumerate(pillars):
        px = start_x + i * 240
        cdraw.rounded_rectangle([px, pill_y, px + 210, pill_y + 80], radius=16, fill=(26, 11, 46, 230), outline=(168, 85, 247, 120), width=1)
        cdraw.text((px + 20, pill_y + 18), num, font=get_font(13, bold=True), fill=PURPLE_ACCENT)
        cdraw.text((px + 20, pill_y + 42), name, font=get_font(15, bold=True), fill=WHITE)
        
    diff_y = 560
    cdraw.rounded_rectangle([WIDTH // 2 - 420, diff_y, WIDTH // 2 - 160, diff_y + 50], radius=14, fill=(126, 34, 206, 140))
    cdraw.text((WIDTH // 2 - 400, diff_y + 16), "✓ Zero Delivery Surcharge", font=get_font(15, bold=True), fill=WHITE)
    
    cdraw.rounded_rectangle([WIDTH // 2 - 130, diff_y, WIDTH // 2 + 130, diff_y + 50], radius=14, fill=(126, 34, 206, 140))
    cdraw.text((WIDTH // 2 - 110, diff_y + 16), "✓ 0% Merchant Commission", font=get_font(15, bold=True), fill=WHITE)
    
    cdraw.rounded_rectangle([WIDTH // 2 + 160, diff_y, WIDTH // 2 + 420, diff_y + 50], radius=14, fill=(126, 34, 206, 140))
    cdraw.text((WIDTH // 2 + 180, diff_y + 16), "✓ 15-Second Counter Pickup", font=get_font(15, bold=True), fill=WHITE)
    
    cta_y = 680
    cta_w = 520
    cta_h = 90
    cta_x = (WIDTH - cta_w) // 2
    
    cdraw.rounded_rectangle([cta_x, cta_y, cta_x + cta_w, cta_y + cta_h], radius=24, fill=WHITE)
    cdraw.text((cta_x + 45, cta_y + 26), "Bring Your Shop Online →", font=get_font(26, bold=True), fill=PURPLE_DEEP)
    cdraw.text((cta_x + 385, cta_y + 36), "0% Fee", font=get_font(14, bold=True), fill=EMERALD)
    
    cdraw.text((WIDTH // 2 - 110, 810), "www.multistore.app", font=get_font(20, bold=True), fill=(216, 180, 254, 255))
    cdraw.text((WIDTH // 2 - 200, 850), "Empowering Indian Neighborhood Commerce", font=get_font(15, bold=False), fill=(168, 85, 247, 255))
    
    return canvas

def main():
    output_mp4 = 'public/videos/multistore_product_demo.mp4'
    audio_wav = 'scripts/demo_audio.wav'
    
    if not os.path.exists(audio_wav):
        print("Generating audio first...")
        subprocess.run([sys.executable, 'scripts/generate_audio.py'], check=True)
        
    print(f"Starting optimized rendering of {TOTAL_FRAMES} frames into {output_mp4}...")
    
    ffmpeg_cmd = [
        './bin/ffmpeg',
        '-y',
        '-f', 'rawvideo',
        '-vcodec', 'rawvideo',
        '-s', f'{WIDTH}x{HEIGHT}',
        '-pix_fmt', 'bgr24',
        '-r', str(FPS),
        '-i', '-',
        '-i', audio_wav,
        '-c:v', 'libx264',
        '-preset', 'veryfast',
        '-crf', '19',
        '-pix_fmt', 'yuv420p',
        '-c:a', 'aac',
        '-b:a', '192k',
        '-shortest',
        output_mp4
    ]
    
    proc = subprocess.Popen(ffmpeg_cmd, stdin=subprocess.PIPE)
    
    timeline = [
        (195, render_scene1), # 0.0 - 6.5s (Problem)
        (195, render_scene2), # 6.5 - 13.0s (Discover)
        (180, render_scene3), # 13.0 - 19.0s (Scan & Save)
        (210, render_scene4), # 19.0 - 26.0s (Browse Products)
        (210, render_scene5), # 26.0 - 33.0s (Order Before Arrival)
        (240, render_scene6), # 33.0 - 41.0s (Shopkeeper Receives & Packs)
        (180, render_scene7), # 41.0 - 47.0s (Realtime Sync)
        (180, render_scene8), # 47.0 - 53.0s (Customer Pickup)
        (150, render_scene9)  # 53.0 - 58.0s (Brand & CTA Outro)
    ]
    
    global_frame = 0
    for scene_idx, (scene_frames, scene_func) in enumerate(timeline, 1):
        print(f"Rendering Scene {scene_idx}/{len(timeline)} ({scene_frames} frames)...")
        for f in range(scene_frames):
            frame_img = scene_func(f, scene_frames)
            bgr = np.array(frame_img.convert('RGB'))[:, :, ::-1]
            proc.stdin.write(bgr.tobytes())
            global_frame += 1
            if global_frame % 150 == 0:
                print(f"  Frame {global_frame}/{TOTAL_FRAMES} ({(global_frame/TOTAL_FRAMES)*100:.1f}%)")
                
    proc.stdin.close()
    proc.wait()
    
    print(f"✓ Video successfully generated at: {output_mp4}")
    
    artifact_dest = '/Users/mac/.gemini/antigravity-ide/brain/da98e455-fd03-47aa-80a0-13b25933ab14/multistore_product_demo.mp4'
    subprocess.run(['cp', output_mp4, artifact_dest], check=True)
    print(f"✓ Video copied to artifacts at: {artifact_dest}")

if __name__ == '__main__':
    main()
