#!/usr/bin/env python3
"""Gera as miniaturas leves (assets/thumbs) a partir das fotos em assets/.
Uso: pip install pillow && python3 tools/thumbs.py"""
from pathlib import Path
from PIL import Image, ImageChops, ImageDraw

ASSETS = Path(__file__).resolve().parent.parent / "assets"
OUT = ASSETS / "thumbs"
OUT.mkdir(exist_ok=True)

# fotos com "chão" cinza precisam de um corte mais forte (o normal é 241)
CORTE = {"asad": 196, "club-de-nuit": 180}

# produtos da vitrine da página inicial: parte da foto (início e fim, na horizontal) que tem só o frasco
VITRINE = {"salvo": (.566, 1), "vs-amber-romance": (0, 1), "yara-elixir": (0, .45),
           "cosmetico-aqua-kiss-shimmer": (0, 1), "cosmetico-fino-hair-mask": (0, 1)}


def limpar(f):
    """Deixa branco puro só o fundo claro ligado às bordas e corta a sobra."""
    im = Image.open(f).convert("RGB")
    r, g, b = im.split()
    corte = CORTE.get(f.stem, 241)
    light = ImageChops.darker(ImageChops.darker(r, g), b).point(lambda v: 255 if v >= corte else 0)
    w, h = im.size
    border = [(x, y) for x in range(0, w, 16) for y in (0, h - 1)] + [(x, y) for y in range(0, h, 16) for x in (0, w - 1)]
    for p in border:
        if light.getpixel(p) == 255:
            ImageDraw.floodfill(light, p, 128)
    bg = light.point(lambda v: 255 if v == 128 else 0)
    im.paste((255, 255, 255), mask=bg)
    return im, ImageChops.invert(bg)


for f in sorted(ASSETS.glob("*.jp*g")):
    if f.stem == "logo-share":
        continue
    full, mask = limpar(f)
    im = full.crop(mask.getbbox() or (0, 0, *full.size))
    side = round(max(im.size) / 0.92)
    sq = Image.new("RGB", (side, side), "white")
    sq.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    for size in (360, 720):
        sq.resize((size, size), Image.LANCZOS).save(OUT / f"{f.stem}-{size}.webp", quality=80, method=6)
    if f.stem in VITRINE:
        a, z = (round(full.width * v) for v in VITRINE[f.stem])
        part, m = full.crop((a, 0, z, full.height)), mask.crop((a, 0, z, full.height))
        part = part.crop(m.getbbox())
        part.thumbnail((480, 480), Image.LANCZOS)
        part.save(OUT / f"{f.stem}-vitrine.webp", quality=82, method=6)
    print(f.name)
