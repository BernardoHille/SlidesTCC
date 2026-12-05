"""
Gera data/figures.json mesclando:
  - data/figures.extraction.json  (dados objetivos extraídos do PDF por extract-figures.py)
  - data/figures.meta.json        (curadoria: categoria, descrição, painéis, usos)
  - data/crops.json               (recortes de painéis gerados por crop-panels.py)

Uso:
    python scripts/build-figures-manifest.py

Os caminhos de arquivo são relativos a `public/` (como são servidos pela apresentação).
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "public"


def rel(p):
    if not p:
        return None
    s = str(p).replace("\\", "/")
    if s.startswith("assets/"):
        if not (PUBLIC / s).exists():
            raise SystemExit(f"arquivo ausente: public/{s}")
        return s
    p = Path(p)
    if not p.is_absolute():
        p = ROOT / p
    return p.resolve().relative_to(PUBLIC.resolve()).as_posix()


def main():
    ext = json.loads((ROOT / "data/figures.extraction.json").read_text(encoding="utf-8"))
    meta = json.loads((ROOT / "data/figures.meta.json").read_text(encoding="utf-8"))
    crops = json.loads((ROOT / "data/crops.json").read_text(encoding="utf-8"))
    by_meta = {m["n"]: m for m in meta["figures"]}
    by_crop = {}
    for c in crops:
        by_crop.setdefault(c["figure"], []).append(c)

    cats = set(meta["categories"])
    out = []
    for f in ext["figures"]:
        n = f["number"]
        m = by_meta.get(n)
        if not m:
            raise SystemExit(f"Figura {n} sem curadoria em figures.meta.json")
        if m["category"] not in cats:
            raise SystemExit(f"Figura {n}: categoria desconhecida {m['category']}")
        title = re.sub(r"^FIGURA\s+\d+\s+–\s+", "", f["caption"]).strip()
        fc = by_crop.get(n, [])
        out.append({
            "number": n,
            "id": f"fig-{n:03d}",
            "title": title,
            "chapter": f.get("chapter"),
            "section": f.get("section"),
            "subsection": f.get("subsection"),
            "pdfPage": f["pdfPage"],
            "printedPage": f["printedPage"],
            "source": f.get("source"),
            "note": f.get("note") or None,
            "file": rel(f["file"]),
            "optimized": rel(f.get("optimized")),
            "width": f["width"],
            "height": f["height"],
            "extraction": f.get("extraction"),
            "embeddedObjects": [
                {k: (rel(v) if k == "file" else v) for k, v in o.items()}
                for o in f.get("embeddedObjects", [])
            ],
            "description": m["description"],
            "category": m["category"],
            "hasPanels": bool(m.get("panels")) or len(fc) > 0,
            "panels": m.get("panels"),
            "detectedRegions": len(f.get("detectedPanels") or []),
            "crops": [
                {
                    "panel": c["panel"],
                    "label": c["label"],
                    "file": rel(c["file"]),
                    "width": c["width"],
                    "height": c["height"],
                    "provenance": c.get("provenance"),
                    "alignment": c.get("alignment"),
                }
                for c in fc
            ],
            "alignment": fc[0]["alignment"] if fc else None,
            "alignmentNote": fc[0].get("alignmentNote") if fc else None,
            "uses": m.get("uses", []),
            "priority": m.get("priority"),
        })
    result = {
        "sourcePdf": ext.get("sourcePdf"),
        "sourceSha256": ext.get("sourceSha256"),
        "count": len(out),
        "pageNumbering": "pdfPage = página física do arquivo PDF (1 = capa); printedPage = número impresso no cabeçalho da página.",
        "categories": meta["categories"],
        "categoryNote": meta.get("categoryNote"),
        "alignmentLegend": {
            "matched": "mesmo enquadramento — comparação por cortina (slider) permitida",
            "approximate": "enquadramento aproximado — lado a lado por padrão",
            "different": "pontos de vista diferentes — somente lado a lado",
        },
        "figures": out,
    }
    (ROOT / "data/figures.json").write_text(json.dumps(result, ensure_ascii=False, indent=1), encoding="utf-8")
    from collections import Counter
    print(f"figuras: {len(out)}")
    for k, v in Counter(x["category"] for x in out).most_common():
        print(f"  {v:>2}  {k}")


if __name__ == "__main__":
    main()
