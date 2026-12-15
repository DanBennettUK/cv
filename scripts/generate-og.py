"""Generate the social share card and apple-touch-icon with Pillow.

Run from the repo root: python scripts/generate-og.py
Requires Pillow (python -m pip install pillow). Writes public/og.png
(1200x630, used by openGraph and twitter metadata) and
public/apple-touch-icon.png (180x180). Name, headline and location are
read from lib/data.ts so the card cannot drift from the site copy.
"""

import re
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"
FONTS = Path("C:/Windows/Fonts")

WIDTH, HEIGHT = 1200, 630
MARGIN = 72
TEXT_X = MARGIN
TEXT_WIDTH = WIDTH - TEXT_X - MARGIN

BACKGROUND = "#faf8f3"
FOREGROUND = "#262322"
ACCENT = "#983825"
MUTED = "#625e59"


def load_copy():
    data = (ROOT / "lib" / "data.ts").read_text(encoding="utf-8")

    def constant(name):
        match = re.search(rf"export const {name} =\s*'([^']+)'", data)
        if not match:
            raise SystemExit(f"Could not find '{name}' in lib/data.ts")
        return match.group(1)

    match = re.search(r"defaultConfig: SiteConfig = \{\s*name: '([^']+)'", data)
    if not match:
        raise SystemExit("Could not find the site name in lib/data.ts")
    return match.group(1), constant("headline"), constant("location")


def font(name, size):
    path = FONTS / name
    if not path.is_file():
        fallback = "DejaVuSerif-Bold.ttf" if name == "segoeuib.ttf" else "DejaVuSans.ttf"
        return ImageFont.truetype(fallback, size)
    return ImageFont.truetype(str(path), size)


def fitted(draw, text, size, max_width):
    while size > 12:
        face = font("segoeuib.ttf", size)
        if draw.textlength(text, font=face) <= max_width:
            return face
        size -= 2
    return font("segoeuib.ttf", 12)


def wrap(draw, text, face, max_width):
    lines, current = [], ""
    for word in text.split():
        candidate = f"{current} {word}".strip()
        if not current or draw.textlength(candidate, font=face) <= max_width:
            current = candidate
        else:
            lines.append(current)
            current = word
    if current:
        lines.append(current)
    return lines


def make_card(name, headline, location):
    image = Image.new("RGB", (WIDTH, HEIGHT), BACKGROUND)
    draw = ImageDraw.Draw(image)

    name_face = fitted(draw, name, 118, TEXT_WIDTH)
    draw.text((TEXT_X, 118), name, font=name_face, fill=FOREGROUND)
    name_bottom = 118 + name_face.size

    headline_face = font("segoeui.ttf", 43)
    headline_y = name_bottom + 30
    for line in wrap(draw, headline, headline_face, TEXT_WIDTH):
        draw.text((TEXT_X, headline_y), line, font=headline_face, fill=ACCENT)
        headline_y += 56

    location_face = font("segoeui.ttf", 26)
    draw.text((TEXT_X, headline_y + 26), location, font=location_face, fill=MUTED)

    url_face = font("segoeui.ttf", 24)
    url = "cv.danbennett.me"
    draw.text((WIDTH - MARGIN - draw.textlength(url, font=url_face), HEIGHT - 64), url, font=url_face, fill=MUTED)

    image.save(PUBLIC / "og.png", optimize=True)


def make_touch_icon(name):
    icon = Image.new("RGB", (180, 180), ACCENT)
    draw = ImageDraw.Draw(icon)
    initials = "".join(word[0] for word in name.split()[:2]).upper()
    face = font("segoeuib.ttf", 84)
    draw.text((90, 90), initials, font=face, fill="#ffffff", anchor="mm")
    icon.save(PUBLIC / "apple-touch-icon.png", optimize=True)


if __name__ == "__main__":
    name, headline, location = load_copy()
    make_card(name, headline, location)
    make_touch_icon(name)
    print(f"Wrote public/og.png and public/apple-touch-icon.png for {name}.")