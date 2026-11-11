import os
from PIL import Image

verify_dir = r"C:\MAGANG SMKN 10\Sirajibril Syah\LaporJalan\video-iklan\out\verify_frames"
img = Image.open(os.path.join(verify_dir, "verify_vert_340.png")).convert("RGB")
w, h = img.size

# Subtitle in Vertical is at bottom: 110px. It starts around Y = 1720..1730
# Callout badges are around bottom: 250px.
# Let's scan from Y = 1400 to 1720 to find the lowest pixel of the Callout badges
# Callout badge has yellow background (r > 200, g > 150, b < 60) or dark border / text (r < 60)
badge_actual_bottom = 0
for y in range(1400, 1720):
    for x in range(int(w * 0.15), int(w * 0.85)):
        if abs(x - w // 2) < 15: # skip center dashed line
            continue
        r, g, b = img.getpixel((x, y))
        # Background is greyish green (215..230)
        diff = abs(r - 222) + abs(g - 228) + abs(b - 222)
        if diff > 45:
            if y > badge_actual_bottom:
                badge_actual_bottom = y

# Subtitle top:
sub_actual_top = h
for y in range(1700, 1820):
    for x in range(int(w * 0.2), int(w * 0.8)):
        r, g, b = img.getpixel((x, y))
        # Subtitle dark green box
        if r < 25 and 25 <= g <= 55 and 15 <= b <= 45:
            if y < sub_actual_top:
                sub_actual_top = y

print(f"ACTUAL Lowest Callout badge in Vertical = Y={badge_actual_bottom} (distance from screen bottom: {h - badge_actual_bottom}px)")
print(f"ACTUAL Subtitle Box top in Vertical     = Y={sub_actual_top} (distance from screen bottom: {h - sub_actual_top}px)")
gap = sub_actual_top - badge_actual_bottom
print(f"TRUE CLEARANCE GAP IN VERTICAL = {gap} pixels!")
