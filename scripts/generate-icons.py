"""Regenerate the site emblem, favicons and PWA icons from the square emblem artwork.

Usage:
    pip install pillow
    python3 scripts/generate-icons.py [emblem.png]   # defaults to assets/brand/emblem.png
"""

import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parent.parent
PUBLIC = ROOT / "public"


def circle(img: Image.Image) -> Image.Image:
    """Clip to the emblem's round frame so small icons don't carry starfield corners."""
    size = img.width * 4
    mask = Image.new("L", (size, size), 0)
    ImageDraw.Draw(mask).ellipse((0, 0, size - 1, size - 1), fill=255)
    out = img.convert("RGBA")
    out.putalpha(mask.resize(img.size, Image.LANCZOS))
    return out


def sized(src: Image.Image, px: int) -> Image.Image:
    return src.resize((px, px), Image.LANCZOS)


def small_png(img: Image.Image, out: Path) -> None:
    img.quantize(colors=256, method=Image.Quantize.FASTOCTREE, dither=Image.Dither.NONE).save(out, optimize=True)


def main() -> None:
    src_path = Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / "assets" / "brand" / "emblem.png"
    src = Image.open(src_path).convert("RGB")
    side = min(src.size)
    src = src.crop(((src.width - side) // 2, (src.height - side) // 2, (src.width + side) // 2, (src.height + side) // 2))

    brand = PUBLIC / "brand"
    brand.mkdir(parents=True, exist_ok=True)
    sized(src, 448).save(brand / "emblem.webp", quality=75, method=6)
    sized(src, 96).save(brand / "emblem-96.webp", quality=85, method=6)

    icons = PUBLIC / "icons"
    icons.mkdir(parents=True, exist_ok=True)
    round_src = circle(sized(src, 512))
    round_src.resize((48, 48), Image.LANCZOS).save(PUBLIC / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
    small_png(round_src.resize((32, 32), Image.LANCZOS), icons / "favicon-32.png")
    small_png(round_src.resize((192, 192), Image.LANCZOS), icons / "favicon-192.png")
    # iOS paints transparency black and applies its own corner mask, so keep this one square and opaque.
    small_png(sized(src, 180), icons / "apple-touch-icon.png")
    small_png(sized(src, 192), icons / "icon-192.png")
    sized(src, 512).save(icons / "icon-512.webp", quality=72, method=6)


if __name__ == "__main__":
    main()
