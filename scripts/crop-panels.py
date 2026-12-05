"""
Recorte dos painéis internos de figuras compostas, para comparadores interativos.

Uso:
    python scripts/crop-panels.py

Regras:
  - os recortes partem SEMPRE do arquivo original extraído do PDF (public/assets/figures/original);
  - nenhum redimensionamento, filtro, alinhamento ou correção de cor é aplicado;
  - o recorte remove apenas as calhas brancas e os rótulos impressos acima de cada painel;
  - cada recorte registra a figura de origem, o rótulo original, a área recortada (px) e a procedência;
  - o resultado é salvo em PNG (sem nova compressão com perdas) em public/assets/figures/crops;
  - o inventário é gravado em data/crops.json.

As áreas (bbox) foram obtidas pela detecção automática de calhas (scripts/extract-figures.py) e
conferidas visualmente. Os rótulos transcrevem o texto impresso em cada painel da figura original.
"""
import json
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
ORIG = ROOT / "public/assets/figures/original"
OUT = ROOT / "public/assets/figures/crops"
DATA = ROOT / "data"

# alinhamento: 'matched'   -> mesma câmera/enquadramento (permite comparador deslizante)
#              'approximate' -> pose aproximada manualmente (lado a lado; deslizante não recomendado)
#              'different' -> pontos de vista distintos (somente lado a lado)
PANELS = {
    1: {
        "alignment": "matched",
        "alignmentNote": "Mesma vista da reconstrução em dois modos de visualização (renderizada e por pontos).",
        "panels": [
            ("a", "render", "Vista renderizada", [6, 6, 692, 424], "elaborado pelo autor (2026)"),
            ("b", "pontos", "Vista por pontos", [693, 6, 1380, 424], "elaborado pelo autor (2026)"),
        ],
    },
    58: {
        "alignment": "matched",
        "alignmentNote": "Renderizações na câmera da fotografia de referência (Seção 3.3.4; Figuras 58–60).",
        "panels": [
            ("a", "fotografia", "(a) Fotografia de referência", [0, 63, 745, 446], "fotografia da pesquisa (2026)"),
            ("b", "30k", "(b) 30.000 iterações", [763, 63, 1508, 446], "renderização comparativa da pesquisa (2026)"),
            ("c", "60k", "(c) 60.000 iterações", [0, 542, 745, 925], "renderização comparativa da pesquisa (2026)"),
            ("d", "120k", "(d) 120.000 iterações", [763, 542, 1508, 925], "renderização comparativa da pesquisa (2026)"),
        ],
    },
    59: {
        "alignment": "matched",
        "alignmentNote": "Renderizações na câmera da fotografia de referência (Seção 3.3.4; Figuras 58–60).",
        "panels": [
            ("a", "fotografia", "(a) Fotografia de referência", [0, 63, 745, 446], "fotografia da pesquisa (2026)"),
            ("b", "30k", "(b) 30.000 iterações", [763, 63, 1508, 446], "renderização comparativa da pesquisa (2026)"),
            ("c", "60k", "(c) 60.000 iterações", [0, 542, 745, 925], "renderização comparativa da pesquisa (2026)"),
            ("d", "120k", "(d) 120.000 iterações", [763, 542, 1508, 925], "renderização comparativa da pesquisa (2026)"),
        ],
    },
    60: {
        "alignment": "matched",
        "alignmentNote": "Renderizações na câmera da fotografia de referência (Seção 3.3.4; Figuras 58–60).",
        "panels": [
            ("a", "fotografia", "(a) Fotografia de referência", [0, 63, 745, 446], "fotografia da pesquisa (2026)"),
            ("b", "30k", "(b) 30.000 iterações", [763, 63, 1508, 446], "renderização comparativa da pesquisa (2026)"),
            ("c", "60k", "(c) 60.000 iterações", [0, 542, 745, 925], "renderização comparativa da pesquisa (2026)"),
            ("d", "120k", "(d) 120.000 iterações", [763, 542, 1508, 925], "renderização comparativa da pesquisa (2026)"),
        ],
    },
    61: {
        "alignment": "matched",
        "alignmentNote": "Recortes correspondentes das renderizações comparativas.",
        "panels": [
            ("a", "60k-r1", "60.000 | região 1", [19, 63, 269, 287], "recorte das renderizações comparativas (2026)"),
            ("b", "120k-r1", "120.000 | região 1", [325, 63, 575, 287], "recorte das renderizações comparativas (2026)"),
            ("c", "60k-r2", "60.000 | região 2", [19, 377, 269, 613], "recorte das renderizações comparativas (2026)"),
            ("d", "120k-r2", "120.000 | região 2", [325, 377, 575, 613], "recorte das renderizações comparativas (2026)"),
        ],
    },
    63: {
        "alignment": "different",
        "alignmentNote": "Dois enquadramentos distintos da mesma região (Seção 4.3).",
        "panels": [
            ("a", "fotografia", "(a) Fotografia de referência", [0, 1, 620, 351], "fotografia de 28 out. 2026"),
            ("b", "modelo-tratado", "(b) Vista do modelo tratado", [637, 1, 1257, 351], "renderização da base tratada (2026)"),
        ],
    },
    64: {
        "alignment": "matched",
        "alignmentNote": "Mesma câmera e resolução nas quatro renderizações (Seção 4.4).",
        "panels": [
            ("a", "lod0", "(a) LOD 0", [0, 25, 671, 402], "renderização do ensaio de simplificação (2026)"),
            ("b", "lod1", "(b) LOD 1", [678, 25, 1349, 402], "renderização do ensaio de simplificação (2026)"),
            ("c", "lod2", "(c) LOD 2", [0, 440, 671, 817], "renderização do ensaio de simplificação (2026)"),
            ("d", "lod3", "(d) LOD 3", [678, 440, 1349, 817], "renderização do ensaio de simplificação (2026)"),
        ],
    },
    65: {
        "alignment": "matched",
        "alignmentNote": "Recorte equivalente da vista geral nos quatro níveis (renderizações de 960 × 540 px).",
        "panels": [
            ("a", "lod0", "LOD 0 | 2.994.965", [87, 113, 532, 437], "recorte do ensaio de redução uniforme (2026)"),
            ("b", "lod1", "LOD 1 | 1.497.483", [725, 113, 1170, 437], "recorte do ensaio de redução uniforme (2026)"),
            ("c", "lod2", "LOD 2 | 748.741", [87, 632, 532, 956], "recorte do ensaio de redução uniforme (2026)"),
            ("d", "lod3", "LOD 3 | 299.497", [725, 632, 1170, 956], "recorte do ensaio de redução uniforme (2026)"),
        ],
    },
    66: {
        "alignment": "matched",
        "alignmentNote": "Recortes equivalentes das renderizações do ensaio no LOD 3.",
        "panels": [
            ("a", "uniforme", "(a) Redução uniforme", [0, 34, 671, 271], "recorte das renderizações do ensaio (2026)"),
            ("b", "adaptativa", "(b) Redução adaptativa", [681, 34, 1352, 271], "recorte das renderizações do ensaio (2026)"),
        ],
    },
    86: {
        "alignment": "different",
        "alignmentNote": "Vistas obtidas de posições distintas; data da fotografia institucional não indicada (Seção 4.7.1).",
        "panels": [
            ("a", "roteiro", "(a) Vista do roteiro", [165, 40, 960, 634],
             "fotografia de Ligia Dias Calsavara Silva (Silva et al., 2026, p. 9)"),
            ("b", "aplicacao", "(b) Vista da entrada na aplicação", [117, 688, 1009, 1285],
             "captura do autor, 16 nov. 2026"),
        ],
    },
    87: {
        "alignment": "different",
        "alignmentNote": "Ordem dos elementos coincide; a aplicação mostra extensão diferente de piso e teto (Seção 4.7.1).",
        "panels": [
            ("a", "roteiro", "(a) Corredor no roteiro", [12, 38, 658, 524],
             "fotografia de Ligia Dias Calsavara Silva (Silva et al., 2026, p. 9)"),
            ("b", "reconstrucao", "(b) Corredor na reconstrução", [683, 38, 1352, 524], "captura do autor, 16 nov. 2026"),
        ],
    },
    90: {
        "alignment": "approximate",
        "alignmentNote": "Mesma estante; câmera virtual aproximada por referências visíveis (Seção 3.5).",
        "panels": [
            ("a", "levantamento", "(a) Estante no levantamento", [31, 44, 1321, 529], "fotografia do autor, 28 out. 2026"),
            ("b", "reconstrucao", "(b) A mesma estante na reconstrução", [30, 584, 1321, 1069],
             "captura da aplicação publicada, 16 nov. 2026"),
        ],
    },
    91: {
        "alignment": "different",
        "alignmentNote": "Fotografia institucional e vista oblíqua da reconstrução, de pontos de vista distintos (Seção 4.7.2).",
        "panels": [
            ("a", "roteiro", "(a) Coleção no roteiro", [186, 47, 1084, 720],
             "Silva et al. (2026, p. 36), fotografia sem crédito individual junto à imagem"),
            ("b", "reconstrucao", "(b) Vista oblíqua da reconstrução", [38, 778, 1231, 1454], "captura do autor, 16 nov. 2026"),
        ],
    },
    92: {
        "alignment": "different",
        "alignmentNote": "Fotografia do painel e vista na reconstrução, de enquadramentos distintos (Seção 4.7.2).",
        "panels": [
            ("a", "levantamento", "(a) Painel no levantamento", [0, 46, 647, 843], "fotografia do autor, 28 out. 2026"),
            ("b", "reconstrucao", "(b) Painel na reconstrução", [733, 46, 1243, 843],
             "captura da aplicação publicada, 16 nov. 2026"),
        ],
    },
    93: {
        "alignment": "different",
        "alignmentNote": "Enquadramentos e condições fotográficas diferem (Seção 4.7.2).",
        "panels": [
            ("a", "levantamento", "(a) Caixilhos e exterior no levantamento", [0, 35, 669, 412], "fotografia do autor, 28 out. 2026"),
            ("b", "reconstrucao", "(b) Caixilhos e exterior na reconstrução", [682, 35, 1351, 412],
             "captura da aplicação publicada, 16 nov. 2026"),
        ],
    },
}


def trim_white_edges(im, bbox, thr=246, frac=0.985):
    """Remove apenas linhas/colunas de borda praticamente brancas (calhas da composição).
    Não altera pixels; apenas reduz a área do recorte."""
    import numpy as np
    x0, y0, x1, y1 = bbox
    a = np.asarray(im.convert("L").crop((x0, y0, x1, y1)), dtype=np.uint8)
    white = a >= thr
    rows = white.mean(axis=1) >= frac
    cols = white.mean(axis=0) >= frac
    top = 0
    while top < len(rows) - 1 and rows[top]:
        top += 1
    bottom = len(rows)
    while bottom > top + 1 and rows[bottom - 1]:
        bottom -= 1
    left = 0
    while left < len(cols) - 1 and cols[left]:
        left += 1
    right = len(cols)
    while right > left + 1 and cols[right - 1]:
        right -= 1
    return [x0 + left, y0 + top, x0 + right, y0 + bottom]


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    manifest = []
    for num, spec in PANELS.items():
        candidates = list(ORIG.glob(f"fig-{num:03d}.*"))
        src = candidates[0]
        im = Image.open(src)
        im.load()
        for pid, slug, label, bbox, provenance in spec["panels"]:
            bbox = trim_white_edges(im, bbox)
            crop = im.crop(tuple(bbox))
            name = f"fig-{num:03d}-{pid}-{slug}.png"
            crop.save(OUT / name, "PNG", optimize=True)
            manifest.append({
                "figure": num,
                "panel": pid,
                "slug": slug,
                "label": label,
                "provenance": provenance,
                "file": f"assets/figures/crops/{name}",
                "sourceFile": f"assets/figures/original/{src.name}",
                "bboxPx": bbox,
                "width": crop.width,
                "height": crop.height,
                "alignment": spec["alignment"],
                "alignmentNote": spec["alignmentNote"],
            })
    (DATA / "crops.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"{len(manifest)} recortes gerados")


if __name__ == "__main__":
    main()
