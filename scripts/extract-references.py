"""
Extração da lista de REFERÊNCIAS do PDF definitivo para data/references.json.

Uso:
    python scripts/extract-references.py "C:/caminho/TCC - Bernardo de CLC Hille.pdf"

Cada entrada preserva o texto integral da referência (ABNT) como consta no PDF.
O script deriva automaticamente:
  - `authorsShort`: forma abreviada de chamada (ex.: "Kerbl et al.") — heurística, revisável;
  - `year`: ano (ou "[s. d.]");
  - `doi` e `url`, quando presentes;
  - `key`: identificador estável para uso nos slides (ex.: "kerbl2023").
Nenhuma referência é acrescentada ou alterada.
"""
import json
import re
import sys
import unicodedata
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parents[1]

START_RE = re.compile(r"^(\[[A-ZÀ-Ú]|[A-ZÀ-ÚÇ][A-ZÀ-ÚÇ0-9'’\-]+(?:[ ,;.(]|$))")

# Formas de chamada conforme aparecem no texto do TCC (revisão manual das chaves automáticas).
# Somente `cite`, `key` e `yearLabel` são ajustados; o texto ABNT permanece intacto.
OVERRIDES = {
    "barazzetti2020": {"cite": "Barazzetti; Previtali; Scaioni, 2020"},
    "barberoalvarez2023": {"cite": "Barbero-Álvarez et al., 2023"},
    "bernardini2002": {"cite": "Bernardini; Rushmeier, 2002"},
    "carvalho2024": {"cite": "Carvalho; Nascimento; Oliveira, 2024"},
    "chen2024": {"cite": "Chen; Yang; Yang, 2024"},
    "clevelandmuseumofa1907": {"key": "clevelandsd", "cite": "Cleveland Museum of Art, [s. d.]", "yearLabel": "[s. d.]"},
    "covincesd": {"cite": "CoVince, [s. d.]"},
    "cast2024": {"cite": "CAST, 2024"},
    "colmapsd": {"cite": "COLMAP, [s. d.]"},
    "hart1968": {"cite": "Hart; Nilsson; Raphael, 1968"},
    "icofominternationasd": {"key": "icofomsd", "cite": "ICOFOM, [s. d.]"},
    "icombrasil2022": {"cite": "ICOM Brasil, 2022"},
    "ibramsd": {"cite": "Ibram, [s. d.]"},
    "mildenhall2020": {"cite": "Mildenhall et al., 2020"},
    "mozilladeveloperne2025": {"key": "mdn2025", "cite": "Mozilla Developer Network, 2025"},
    "museudoamanha2026": {"key": "museudoamanha2026a", "cite": "Museu do Amanhã, 2026a", "yearLabel": "2026a"},
    "museudoamanha2026-2": {"key": "museudoamanha2026b", "cite": "Museu do Amanhã, 2026b", "yearLabel": "2026b"},
    "museudoipiranga2026": {"cite": "Museu do Ipiranga, 2026"},
    "nationalacademieso2019": {"key": "nasem2019", "cite": "National Academies of Sciences, Engineering, and Medicine, 2019"},
    "nextsd": {"cite": "Next.js, [s. d.]"},
    "nvidiasd": {"cite": "NVIDIA, [s. d.]"},
    "openaisd": {"cite": "OpenAI, [s. d.]"},
    "opencvsd": {"cite": "OpenCV, [s. d.]"},
    "pharr2023": {"cite": "Pharr; Jakob; Humphreys, 2023"},
    "playcanvas2024": {"cite": "PlayCanvas, 2024"},
    "playcanvas2025": {"cite": "PlayCanvas, 2025"},
    "playcanvas2026": {"cite": "PlayCanvas, [2026]", "yearLabel": "[2026]"},
    "playcanvassd": {"cite": "PlayCanvas, [s. d.]"},
    "prefeituramunicipa2025": {"key": "pocosdecaldas2025", "cite": "Prefeitura Municipal de Poços de Caldas, 2025"},
    "rother2004": {"cite": "Rother; Kolmogorov; Blake, 2004"},
    "schonberger2016": {"cite": "Schönberger; Frahm, 2016"},
    "shikhri2023": {"cite": "Shikhri; Poretski; Lanir, 2023"},
    "smithsoniannationasd": {"key": "nmnhsd", "cite": "Smithsonian National Museum of Natural History, [s. d.]"},
    "spirulastudio2026": {"key": "spirula2026a", "cite": "Spirula Studio, 2026a", "yearLabel": "2026a"},
    "spirulastudio2026-2": {"key": "spirula2026b", "cite": "Spirula Studio, 2026b", "yearLabel": "2026b"},
    "spirulastudiosd": {"key": "spirulasd", "cite": "Spirula Studio, [s. d.]"},
    "spirulastudio2026-3": {"key": "spirula2026c", "cite": "Spirula Studio, 2026c", "yearLabel": "2026c"},
    "spirulastudio2026-4": {"key": "spirula2026d", "cite": "Spirula Studio, 2026d", "yearLabel": "2026d"},
    "spirulastudio2026-5": {"key": "spirula2026e", "cite": "Spirula Studio, 2026e", "yearLabel": "2026e"},
    "splattransformsd": {"cite": "SplatTransform, [s. d.]"},
    "supersplatsd": {"cite": "SuperSplat; ddz3d, [s. d.]"},
    "thelondoncharter2009": {"key": "londoncharter2009", "cite": "The London Charter, 2009"},
    "venable2016": {"cite": "Venable; Pries-Heje; Baskerville, 2016"},
    "wang2022": {"key": "wangxiyue2022", "cite": "Wang et al., 2022"},
    "wang2024": {"key": "wangxiyue2024", "cite": "Xiyue Wang et al., 2024"},
    "wang2024-2": {"key": "wangxueqi2024", "cite": "Wang, Xueqi; Li; Liang, 2024"},
    "wang2024-3": {"key": "wangyuehao2024", "cite": "Wang, Y. et al., 2024"},
    "wang2025": {"key": "wangmoge2025", "cite": "Wang et al., 2025"},
    "wang2004": {"key": "wangzhou2004", "cite": "Wang et al., 2004"},
    "worldwidewebconsor2024": {"key": "w3c2024", "cite": "W3C, 2024"},
    "worldwidewebconsor2026": {"key": "w3c2026", "cite": "W3C, 2026"},
    "yang2024": {"cite": "Yang et al., 2024"},
    "yesiltepe2021": {"cite": "Yesiltepe; Conroy Dalton; Ozbil Torun, 2021"},
    "instasd": {"key": "insta360sd", "cite": "Insta360, [s. d.]"},
    "googleartsculturesd": {"cite": "Google Arts & Culture, [s. d.]"},
    "goddardspaceflightsd": {"key": "nasagoddardsd", "cite": "Goddard Space Flight Center, NASA, [s. d.]"},
}


def strip_accents(s):
    return "".join(c for c in unicodedata.normalize("NFD", s) if unicodedata.category(c) != "Mn")


def main(pdf):
    doc = pymupdf.open(pdf)
    # localizar a página de início das referências pelo título
    start = next(page - 1 for lvl, title, page in doc.get_toc() if title.strip().upper() == "REFERÊNCIAS")
    lines = []
    for i in range(start, doc.page_count):
        d = doc[i].get_text("dict")
        for b in d["blocks"]:
            if b.get("type") != 0:
                continue
            for l in b["lines"]:
                t = "".join(s["text"] for s in l["spans"]).rstrip()
                if not t.strip():
                    continue
                x0, y0 = l["bbox"][0], l["bbox"][1]
                if y0 < 70 and re.fullmatch(r"\s*\d{1,3}\s*", t):
                    continue  # número de página
                if t.strip() == "REFERÊNCIAS":
                    continue
                lines.append({"page": i + 1, "x": x0, "y": y0, "text": t.strip()})
    # entradas começam alinhadas à margem esquerda com padrão de sobrenome em caixa alta
    entries = []
    current = None
    prev_y = None
    for ln in lines:
        gap = (ln["y"] - prev_y) if (prev_y is not None) else 99
        new_page = current is not None and ln["page"] != current["page_last"]
        is_start = START_RE.match(ln["text"]) and (gap > 16 or current is None) and not new_page
        if new_page and START_RE.match(ln["text"]) and ln["text"][:3].isupper():
            # na virada de página, só inicia nova entrada se a anterior terminou em ponto
            is_start = current["text"].rstrip().endswith(".")
        if is_start:
            current = {"page": ln["page"], "page_last": ln["page"], "text": ln["text"]}
            entries.append(current)
        else:
            joiner = "" if current["text"].endswith(("-", "/", "_")) and not current["text"].endswith(" -") else " "
            current["text"] += joiner + ln["text"]
            current["page_last"] = ln["page"]
        prev_y = ln["y"]

    out = []
    keys = {}
    for e in entries:
        text = re.sub(r"\s+", " ", e["text"]).strip()
        # URLs não contêm espaços: remove os espaços introduzidos pela quebra de linha do PDF
        text = re.sub(r"(Disponível em: )(\S.*?)(\.? Acesso em)", lambda m: m.group(1) + m.group(2).replace(" ", "") + m.group(3), text)
        doi = re.search(r"DOI:\s*(https?://doi\.org/\S+?)(?:\.\s|\s|$)", text)
        url = re.search(r"Disponível em:\s*(\S+?)\.?\s+Acesso", text)
        year = None
        m = re.search(r"\[s\. d\.\]", text)
        ys = re.findall(r"(?<!\d)(19\d{2}|20\d{2})[a-e]?(?!\d)", text)
        if ys:
            year = ys[0]
        if m and (not ys or text.find("[s. d.]") < text.find(ys[0])):
            year = "[s. d.]"
        # chamada abreviada
        head = text.split(".")[0]
        if text.startswith("["):
            short = "CoVince"  # esquema ilustrativo sem autoria (fonte da Figura 12)
        else:
            authors = [a.strip() for a in head.split(";")]
            surnames = []
            for a in authors:
                sur = a.split(",")[0].strip()
                surnames.append(sur.title() if sur.isupper() else sur)
            if text.upper().startswith(("INSTITUTO BRASILEIRO DE MUSEUS",)):
                short = "Ibram"
            elif len(surnames) >= 3 or " et al" in head:
                short = f"{surnames[0]} et al."
            elif len(surnames) == 2:
                short = f"{surnames[0]}; {surnames[1]}"
            else:
                short = surnames[0]
        base = re.sub(r"[^a-z]", "", strip_accents(short.split(";")[0].split(" et al")[0].lower()))[:18] or "ref"
        ykey = year if year and year != "[s. d.]" else "sd"
        key = f"{base}{ykey}"
        keys[key] = keys.get(key, 0) + 1
        if keys[key] > 1:
            key = f"{key}-{keys[key]}"
        ov = OVERRIDES.get(key, {})
        cite = ov.get("cite") or f"{short}, {year}"
        out.append({
            "key": ov.get("key", key),
            "cite": cite,
            "yearLabel": ov.get("yearLabel", year),
            "authorsShort": short,
            "year": year,
            "abnt": text,
            "doi": doi.group(1).rstrip(".") if doi else None,
            "url": url.group(1) if url else None,
            "pdfPage": e["page"],
        })
    result = {
        "sourcePdf": Path(pdf).name,
        "count": len(out),
        "note": "Texto integral conforme o PDF. `authorsShort` e `key` são derivados automaticamente para uso interno.",
        "references": out,
    }
    (ROOT / "data/references.json").write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"referências: {len(out)}")
    for r in out:
        print(f"{r['key']:<24} {r['cite']:<58} len={len(r['abnt'])}")


if __name__ == "__main__":
    main(sys.argv[1])
