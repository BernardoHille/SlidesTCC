"""
Gera os dados do motivo gráfico de gaussianas usado na capa (src/data/splats-cover.json).

As cores são amostradas da borda esquerda do recorte da Figura 91b (vista oblíqua da
reconstrução), de modo que as elipses pareçam "desprender-se" da imagem. As elipses são
posicionadas exclusivamente FORA da imagem (no espaço escuro à esquerda dela);
a imagem de evidência não é alterada.

Uso:
    python scripts/generate-splats.py
Determinístico (semente fixa).
"""
import json
import math
import random
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SRC = ROOT / "public/assets/figures/crops/fig-091-b-reconstrucao.png"
OUT = ROOT / "src/data/splats-cover.json"

# Campo à esquerda da imagem, em px do palco (largura × altura do canvas)
FIELD_W, FIELD_H = 300, 640
N = 120
random.seed(91)


def main():
    im = Image.open(SRC).convert("RGB")
    W, H = im.size
    # faixa esquerda (até 30% da largura), reduzida por média em blocos
    strip = im.crop((0, 0, int(W * 0.3), H)).resize((6, 64), Image.Resampling.BOX)
    splats = []
    for i in range(N):
        # distância à borda da imagem: 0 (junto à imagem) … 1 (longe); mais densidade perto
        d = random.random() ** 1.9
        x = 1.0 - d * 0.96  # normalizado no campo (1 = borda da imagem)
        y = random.random()
        # cor da borda na mesma altura
        r, g, b = strip.getpixel((random.randrange(0, 6), min(63, int(y * 64))))
        # evita tons quase brancos (cartaz/janela): limita a luminância
        lum = 0.2126 * r + 0.7152 * g + 0.0722 * b
        if lum > 150:
            f = 150 / lum
            r, g, b = int(r * f), int(g * f), int(b * f)
        # leve dessaturação/escurecimento com a distância (afasta-se da evidência)
        k = 1 - 0.35 * d
        r, g, b = int(r * k + 23 * (1 - k)), int(g * k + 36 * (1 - k)), int(b * k + 30 * (1 - k))
        size = (0.02 + random.random() * 0.075) * (1 - 0.5 * d)
        aspect = 1.4 + random.random() * 2.8
        rot = random.uniform(-math.pi, math.pi)
        a = (0.5 + random.random() * 0.4) * (1 - d) ** 1.3
        splats.append([round(x, 4), round(y, 4), round(size * aspect, 4), round(size, 4), round(rot, 3), r, g, b, round(a, 3)])
    # poucas gaussianas amarelas (cor de destaque), discretas
    for i in range(7):
        d = 0.15 + random.random() * 0.55
        splats.append([round(1 - d * 0.9, 4), round(random.random(), 4), round(0.011 + random.random() * 0.012, 4), round(0.006 + random.random() * 0.006, 4),
                       round(random.uniform(-math.pi, math.pi), 3), 228, 191, 56, round(0.5 * (1 - d), 3)])
    splats.sort(key=lambda s: -s[2])  # maiores primeiro (menores por cima)
    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(json.dumps({
        "about": "Motivo decorativo da capa. Cores amostradas da borda esquerda de fig-091-b; posicionado fora da imagem.",
        "field": [FIELD_W, FIELD_H],
        "format": "[x, y, sx, sy, rotação(rad), r, g, b, alfa] — x,y normalizados no campo; sx,sy relativos à largura",
        "splats": splats,
    }, ensure_ascii=False), encoding="utf-8")
    print(f"{len(splats)} gaussianas → {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
