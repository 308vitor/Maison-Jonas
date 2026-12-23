#!/usr/bin/env python3
"""Gera as miniaturas leves (assets/min) a partir das fotos em assets/.
Usa o recorte transparente de assets/cut/ (tools/cutout.py); sem recorte, usa a foto original.
Uso: pip install pillow && python3 tools/thumbs.py"""
from pathlib import Path
from PIL import Image

ASSETS = Path(__file__).resolve().parent.parent / "assets"
OUT = ASSETS / "min"
OUT.mkdir(exist_ok=True)

# produtos da vitrine da página inicial: parte da foto (início e fim, na horizontal) que tem só o frasco
VITRINE = {"salvo": (.566, 1), "vs-amber-romance": (0, 1), "yara-elixir": (0, .45),
           "cosmetico-aqua-kiss-shimmer": (0, 1), "cosmetico-fino-hair-mask": (0, 1)}


def abrir(f):
    recorte = ASSETS / "cut" / f"{f.stem}.webp"
    return Image.open(recorte if recorte.exists() else f).convert("RGBA")


def justo(im):
    """Corta a sobra transparente, ignorando resíduos quase invisíveis."""
    return im.crop(im.getchannel("A").point(lambda v: 255 if v > 16 else 0).getbbox())


for f in sorted(ASSETS.glob("*.jp*g")):
    if f.stem == "logo-share":
        continue
    full = abrir(f)
    im = justo(full)
    side = round(max(im.size) / 0.92)
    sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    sq.paste(im, ((side - im.width) // 2, (side - im.height) // 2))
    for size in (360, 720):
        sq.resize((size, size), Image.LANCZOS).save(OUT / f"{f.stem}-{size}.webp", quality=78, alpha_quality=70, method=6)
    if f.stem in VITRINE:
        a, z = (round(full.width * v) for v in VITRINE[f.stem])
        part = justo(full.crop((a, 0, z, full.height)))
        part.thumbnail((480, 480), Image.LANCZOS)
        part.save(OUT / f"{f.stem}-vitrine.webp", quality=80, alpha_quality=75, method=6)
    print(f.name)
