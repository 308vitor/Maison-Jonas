#!/usr/bin/env python3
"""Tira o fundo das fotos de assets/ e salva versões transparentes em assets/cut/.
Uso: pip install "rembg[cpu]" && python3 tools/cutout.py   (só processa as fotos que ainda não têm recorte)
Depois rode tools/thumbs.py para gerar as miniaturas.

Confira cada recorte novo: o modelo às vezes apaga parte de uma caixa. Quando isso acontece,
desenhe o contorno da caixa em CAIXAS (pontos x,y em pixels da foto original) e rode de novo
depois de apagar o arquivo em assets/cut/."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from rembg import new_session, remove

ASSETS = Path(__file__).resolve().parent.parent / "assets"
OUT = ASSETS / "cut"

CAIXAS = {
    "asad": [(33,27),(80,24),(649,30),(649,105),(590,105),(590,270),(575,300),(596,776),(430,802),(260,802),(33,780)],
    "liquid-brun": [(34,28),(86,28),(86,25),(492,25),(492,300),(452,315),(430,737),(33,737)],
    "yara": [(35,73),(70,58),(175,34),(612,59),(612,110),(600,290),(572,310),(572,824),(175,864),(110,832),(35,792)],
    "yara-candy": [(213,76),(362,59),(670,73),(670,638),(360,651),(232,632),(232,150),(213,150)],
    "fantasy": [(33,134),(70,120),(150,111),(587,122),(587,703),(360,712),(150,725),(35,688)],
}
# fotos com reflexo de "chão": tudo que ficar fora deste contorno é apagado
LIMITES = {"fantasy": [(0,0),(900,0),(900,723),(640,723),(588,705),(360,713),(150,727),(35,690),(0,690)]}


def desenhar(tamanho, pontos, k=4):
    """Contorno desenhado maior e reduzido, para a borda não ficar serrilhada."""
    m = Image.new("L", (tamanho[0] * k, tamanho[1] * k), 0)
    ImageDraw.Draw(m).polygon([(x * k, y * k) for x, y in pontos], fill=255)
    return m.resize(tamanho, Image.LANCZOS)


def recortar(f, sessao):
    foto = Image.open(f).convert("RGB")
    alfa = remove(foto, session=sessao, only_mask=True).convert("L")
    if f.stem in CAIXAS:
        alfa = Image.fromarray(np.maximum(np.asarray(alfa), np.asarray(desenhar(foto.size, CAIXAS[f.stem]))))
    if f.stem in LIMITES:
        alfa = Image.fromarray(np.minimum(np.asarray(alfa), np.asarray(desenhar(foto.size, LIMITES[f.stem]))))
    # encolhe 1 px e desfaz a mistura com o branco, para não sobrar contorno claro no tema escuro
    alfa = alfa.filter(ImageFilter.MinFilter(3)).filter(ImageFilter.GaussianBlur(.6))
    a = np.asarray(alfa, np.float32)[..., None] / 255
    cor = np.asarray(foto, np.float32)
    limpa = (cor - (1 - a) * 255) / np.clip(a, .25, 1)
    saida = np.where((a > .02) & (a < .98), np.clip(limpa, 0, 255), cor)
    rgba = np.dstack([saida, a * 255]).astype(np.uint8)
    rgba[rgba[..., 3] < 6] = 0
    return Image.fromarray(rgba, "RGBA")


if __name__ == "__main__":
    OUT.mkdir(exist_ok=True)
    sessao = new_session("isnet-general-use")
    for f in sorted(ASSETS.glob("*.jp*g")):
        destino = OUT / f"{f.stem}.webp"
        if f.stem == "logo-share" or destino.exists():
            continue
        recortar(f, sessao).save(destino, quality=88, method=4)
        print(f.name)
