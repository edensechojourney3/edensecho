"""Regenerate cover crops, the tree emblem, favicons and Open Graph images.

Usage:
    pip install pillow
    python3 scripts/generate-assets.py <source-dir> <font-dir>

<source-dir> must contain cover-book-1.png, cover-book-2.png, cover-book-3.png
(full-wrap jackets: back | spine | front). <font-dir> must contain Cinzel.ttf and
Cormorant.ttf (variable fonts from Google Fonts).

The front panel sits in the right ~43% of each wrap; FRONT_START is the x ratio
where the spine ends.
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

FRONT_START = 0.566
ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"

BOOKS = [
    ("the-division-of-humanity", "Book One", "The Division of Humanity"),
    ("the-mechanical-apocalypse", "Book Two", "The Mechanical Apocalypse"),
    ("the-awakening-of-the-ancient-enemy", "Book Three", "The Awakening of the Ancient Enemy"),
]

NAVY = (6, 10, 22)
GOLD = (222, 188, 120)
GOLD_DIM = (150, 120, 70)
PARCHMENT = (236, 226, 204)


def font(font_dir: Path, name: str, size: int, weight: int) -> ImageFont.FreeTypeFont:
    f = ImageFont.truetype(str(font_dir / name), size)
    try:
        f.set_variation_by_axes([weight])
    except OSError:
        pass
    return f


def background(w: int, h: int) -> Image.Image:
    img = Image.new("RGB", (w, h), NAVY)
    glow = Image.new("RGB", (w, h), (0, 0, 0))
    d = ImageDraw.Draw(glow)
    d.ellipse((-w * 0.2, -h * 0.6, w * 0.7, h * 1.2), fill=(22, 40, 58))
    d.ellipse((w * 0.45, -h * 0.3, w * 1.2, h * 1.3), fill=(42, 32, 14))
    glow = glow.filter(ImageFilter.GaussianBlur(160))
    return Image.blend(img, glow, 0.85)


def frame(d: ImageDraw.ImageDraw, w: int, h: int) -> None:
    d.rectangle((24, 24, w - 24, h - 24), outline=GOLD_DIM, width=2)
    d.rectangle((34, 34, w - 34, h - 34), outline=(90, 72, 42), width=1)
    for cx, cy in ((24, 24), (w - 24, 24), (24, h - 24), (w - 24, h - 24)):
        d.regular_polygon((cx, cy, 9), 4, rotation=45, fill=GOLD)


def wrap(text: str, f: ImageFont.FreeTypeFont, max_w: int, d: ImageDraw.ImageDraw) -> list[str]:
    words, lines, cur = text.split(), [], ""
    for word in words:
        test = f"{cur} {word}".strip()
        if d.textlength(test, font=f) <= max_w:
            cur = test
        else:
            lines.append(cur)
            cur = word
    lines.append(cur)
    return lines


def og_image(font_dir: Path, covers: list[Image.Image], eyebrow: str, title: str, sub: str, out: Path) -> None:
    w, h = 1200, 630
    img = background(w, h)
    d = ImageDraw.Draw(img)
    frame(d, w, h)

    cover_h = 500
    if len(covers) == 1:
        c = covers[0].resize((int(covers[0].width * cover_h / covers[0].height), cover_h), Image.LANCZOS)
        img.paste(c, (w - c.width - 80, (h - cover_h) // 2))
        text_w = w - c.width - 80 - 80 - 60
    else:
        ch = 420
        cw = int(ch * covers[0].width / covers[0].height)
        x3 = w - 80 - cw
        offsets = [(x3 - 230, 125), (x3 - 115, 85), (x3, 125)]
        for cov, (x, y) in zip(covers, offsets):
            c = cov.resize((int(cov.width * ch / cov.height), ch), Image.LANCZOS)
            shadow = Image.new("RGBA", (c.width + 40, c.height + 40), (0, 0, 0, 0))
            ImageDraw.Draw(shadow).rectangle((20, 20, c.width + 20, c.height + 20), fill=(0, 0, 0, 180))
            shadow = shadow.filter(ImageFilter.GaussianBlur(14))
            img.paste(shadow, (x - 20, y - 6), shadow)
            img.paste(c, (x, y))
        text_w = 470

    f_eyebrow = font(font_dir, "Cinzel.ttf", 22, 600)
    f_title = font(font_dir, "Cinzel.ttf", 64 if len(title) < 22 else 50, 700)
    f_sub = font(font_dir, "Cormorant.ttf", 32, 500)

    x, y = 80, 150
    d.text((x, y), eyebrow.upper(), font=f_eyebrow, fill=GOLD_DIM)
    y += 48
    for line in wrap(title, f_title, text_w, d):
        d.text((x, y), line, font=f_title, fill=GOLD)
        y += f_title.size + 12
    y += 10
    d.line((x, y, x + 120, y), fill=GOLD_DIM, width=2)
    y += 26
    for line in wrap(sub, f_sub, text_w, d):
        d.text((x, y), line, font=f_sub, fill=PARCHMENT)
        y += 40
    d.text((x, h - 96), "EDNER EMMANUEL  ·  EDENSECHO.COM", font=f_eyebrow, fill=GOLD_DIM)
    out.parent.mkdir(parents=True, exist_ok=True)
    img.save(out, optimize=True)


def main() -> None:
    src, font_dir = Path(sys.argv[1]), Path(sys.argv[2])
    fronts = []
    for i, (slug, _, _) in enumerate(BOOKS, start=1):
        wrap_img = Image.open(src / f"cover-book-{i}.png").convert("RGB")
        w, h = wrap_img.size
        front = wrap_img.crop((int(w * FRONT_START), 0, w, h))
        fronts.append(front)
        (PUBLIC / "covers").mkdir(parents=True, exist_ok=True)
        front.save(PUBLIC / "covers" / f"{slug}.webp", quality=90, method=6)
        wrap_img.save(PUBLIC / "covers" / f"{slug}-full-wrap.webp", quality=85, method=6)

    # Tree-of-life emblem from the Book One spine.
    wrap_img = Image.open(src / "cover-book-1.png").convert("RGB")
    w, h = wrap_img.size
    cx, size = int(w * 0.5), int(h * 0.104)
    emblem = wrap_img.crop((cx - size // 2, 12, cx + size // 2, 12 + size))
    (PUBLIC / "brand").mkdir(parents=True, exist_ok=True)
    emblem.resize((256, 256), Image.LANCZOS).save(PUBLIC / "brand" / "emblem.webp", quality=92)
    emblem.resize((180, 180), Image.LANCZOS).save(ROOT / "src" / "app" / "apple-icon.png")
    emblem.resize((192, 192), Image.LANCZOS).save(ROOT / "src" / "app" / "icon.png")

    og = PUBLIC / "og"
    og_image(font_dir, fronts, "The Eden's Echo Trilogy", "Eden's Echo",
             "Four kinds of human being came out of one garden. Mythic science fiction by Edner Emmanuel.",
             og / "home.png")
    for (slug, label, title), front in zip(BOOKS, fronts):
        og_image(font_dir, [front], f"Eden's Echo · {label}", title,
                 "Mythic science fiction by Edner Emmanuel.", og / f"{slug}.png")
    og_image(font_dir, fronts, "Eden's Echo · The World", "World & Glossary",
             "The four lineages, EDEN, the Custodians, and the places between.", og / "world.png")
    og_image(font_dir, fronts, "Eden's Echo · The People", "Characters",
             "Maya Voss-Keda, Elias, Bram, Dominic Vex, and the ones who learn the names.", og / "characters.png")
    og_image(font_dir, fronts, "Eden's Echo", "Edner Emmanuel",
             "Writes mythic science fiction exploring consciousness, technology, and the future of humanity.",
             og / "author.png")


if __name__ == "__main__":
    main()
