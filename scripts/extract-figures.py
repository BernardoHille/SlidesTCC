"""
Extração das figuras do PDF definitivo do TCC.

Uso:
    python scripts/extract-figures.py "C:/caminho/TCC - Bernardo de CLC Hille.pdf"

O script NÃO modifica o PDF. Ele:
  1. lê a Lista de Figuras (páginas físicas 6–11) para obter número, título e página impressa;
  2. localiza cada legenda no corpo do texto, a linha FONTE e, quando houver, a NOTA;
  3. identifica os objetos de imagem incorporados entre a legenda e a fonte;
  4. salva:
       - figura com um único objeto  -> original/fig-NNN.<ext> (bytes originais do PDF, sem recompressão)
       - figura com vários objetos   -> panels/fig-NNN-<letra>.<ext> (bytes originais)
                                        + original/fig-NNN.png (renderização da região, preservando a composição)
       - figura vetorial (sem objeto) -> original/fig-NNN.png (renderização da região em alta resolução)
  5. gera versões otimizadas em WebP (qualidade alta) em optimized/, sem sobrescrever os originais;
  6. detecta automaticamente painéis internos (calhas brancas) para orientar recortes posteriores;
  7. grava o inventário técnico em data/figures.extraction.json.

Metadados editoriais (descrição, categoria, usos previstos) ficam em data/figures.meta.json e são
combinados ao inventário técnico por scripts/build-figures-manifest.py, produzindo data/figures.json.
"""
import json
import re
import sys
import hashlib
from pathlib import Path

import pymupdf
import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
OUT_ORIG = ROOT / "public/assets/figures/original"
OUT_OPT = ROOT / "public/assets/figures/optimized"
OUT_PANELS = ROOT / "public/assets/figures/panels"
DATA = ROOT / "data"

CAPTION_RE = re.compile(r"^FIGURA\s+(\d+)\s+–\s+(.*)$")


def norm_space(s: str) -> str:
    return re.sub(r"\s+", " ", s).strip()


def parse_list_of_figures(doc):
    """Lista de Figuras: entradas 'FIGURA N – TÍTULO ...... página'."""
    text = ""
    for pno in range(5, 11):  # páginas físicas 6–11
        text += doc[pno].get_text() + "\n"
    entries = {}
    current = None
    for raw in text.splitlines():
        line = raw.strip()
        if not line or line.startswith("LISTA DE"):
            continue
        m = CAPTION_RE.match(line)
        if m:
            current = {"number": int(m.group(1)), "parts": [m.group(2)]}
            entries[current["number"]] = current
        elif current is not None:
            current["parts"].append(line)
    result = {}
    for n, e in entries.items():
        joined = " ".join(e["parts"])
        mpage = re.search(r"\.{2,}\s*(\d+)\s*$", joined) or re.search(r"\s(\d+)\s*$", joined)
        printed = int(mpage.group(1)) if mpage else None
        title = re.sub(r"\s*\.{2,}.*$", "", joined)
        title = re.sub(r"\s+\d+\s*$", "", title)
        result[n] = {"title_list": norm_space(title), "printed_page_list": printed}
    return result


def printed_page_number(page):
    """Número impresso no cabeçalho (primeira linha numérica no topo da página)."""
    words = page.get_text("words")
    tops = [w for w in words if w[1] < 70 and re.fullmatch(r"\d{1,3}", w[4])]
    if tops:
        return int(sorted(tops, key=lambda w: w[1])[0][4])
    return None


def line_items(page):
    """Linhas de texto com bbox, em ordem de leitura vertical."""
    d = page.get_text("dict")
    lines = []
    for b in d["blocks"]:
        if b.get("type") != 0:
            continue
        for l in b["lines"]:
            t = "".join(s["text"] for s in l["spans"]).strip()
            if t:
                size = max(s["size"] for s in l["spans"])
                lines.append({"text": t, "bbox": l["bbox"], "size": size})
    lines.sort(key=lambda x: (round(x["bbox"][1], 1), x["bbox"][0]))
    return lines


def collect_block(lines, start_idx, stop_pred):
    out = [lines[start_idx]]
    for j in range(start_idx + 1, len(lines)):
        ln = lines[j]
        prev = out[-1]
        gap = ln["bbox"][1] - prev["bbox"][3]
        if stop_pred(ln) or gap > 6 or ln["size"] > 10.6:
            break
        out.append(ln)
    return out


def toc_positions(doc):
    toc = doc.get_toc()
    res = []
    for lvl, title, page in toc:
        p = doc[page - 1]
        key = title.strip()[:28]
        hits = p.search_for(key)
        y = hits[0].y0 if hits else 0
        res.append({"level": lvl, "title": title.strip(), "page": page, "y": y})
    return res


def section_for(tocpos, page, y):
    chapter = None
    section = None
    subsection = None
    for e in tocpos:
        if (e["page"] < page) or (e["page"] == page and e["y"] <= y):
            if e["level"] == 1:
                chapter, section, subsection = e["title"], None, None
            elif e["level"] == 2:
                section, subsection = e["title"], None
            elif e["level"] == 3:
                subsection = e["title"]
    return chapter, section, subsection


def detect_panels(img: Image.Image):
    """Detecta painéis separados por calhas claras. Retorna lista de bboxes [x0,y0,x1,y1]."""
    a = np.asarray(img.convert("L"), dtype=np.float32)
    h, w = a.shape
    white = a > 235

    def bands(mask_frac, min_len):
        content = mask_frac < 0.80  # linha/coluna com conteúdo de imagem (não predominantemente branca)
        res = []
        start = None
        for i, c in enumerate(content):
            if c and start is None:
                start = i
            elif not c and start is not None:
                if i - start >= min_len:
                    res.append((start, i))
                start = None
        if start is not None and len(content) - start >= min_len:
            res.append((start, len(content)))
        return res

    rows = bands(white.mean(axis=1), max(24, h // 12))
    panels = []
    for (y0, y1) in rows:
        sub = white[y0:y1, :]
        cols = bands(sub.mean(axis=0), max(24, w // 12))
        for (x0, x1) in cols:
            panels.append([int(x0), int(y0), int(x1), int(y1)])
    # descarta painéis minúsculos (rótulos de texto)
    panels = [p for p in panels if (p[2] - p[0]) * (p[3] - p[1]) > 0.02 * w * h]
    return panels


def save_webp(src: Path, dst: Path):
    im = Image.open(src)
    if im.mode in ("P", "LA"):
        im = im.convert("RGBA")
    if im.mode == "CMYK":
        im = im.convert("RGB")
    lossless = src.suffix.lower() == ".png" and im.getcolors(maxcolors=4096) is not None
    if lossless:
        im.save(dst, "WEBP", lossless=True, method=6)
    else:
        im.save(dst, "WEBP", quality=92, method=6)


def extract_image_bytes(doc, xref):
    info = doc.extract_image(xref)
    if info.get("smask"):
        pix = pymupdf.Pixmap(doc, xref)
        mask = pymupdf.Pixmap(doc, info["smask"])
        pix = pymupdf.Pixmap(pix, mask)
        return pix.tobytes("png"), "png", info
    ext = info["ext"]
    if ext == "jpx":
        pix = pymupdf.Pixmap(doc, xref)
        return pix.tobytes("png"), "png", info
    return info["image"], ext, info


def main(pdf_path):
    for d in (OUT_ORIG, OUT_OPT, OUT_PANELS, DATA):
        d.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(pdf_path)
    sha = hashlib.sha256(Path(pdf_path).read_bytes()).hexdigest()
    lof = parse_list_of_figures(doc)
    tocpos = toc_positions(doc)

    figures = []
    for pno in range(16, doc.page_count):
        page = doc[pno]
        lines = line_items(page)
        caps = [i for i, ln in enumerate(lines) if CAPTION_RE.match(ln["text"])]
        if not caps:
            continue
        images = page.get_image_info(xrefs=True)
        drawings = page.get_drawings()
        for ci in caps:
            m = CAPTION_RE.match(lines[ci]["text"])
            num = int(m.group(1))
            cap_lines = collect_block(lines, ci, lambda ln: ln["text"].startswith("FONTE"))
            # a legenda termina antes de um rótulo interno muito próximo; usa apenas linhas em caixa alta
            cap_lines = [cl for k, cl in enumerate(cap_lines) if k == 0 or cl["text"].upper() == cl["text"]]
            caption_text = norm_space(" ".join(cl["text"] for cl in cap_lines))
            cap_bottom = max(cl["bbox"][3] for cl in cap_lines)
            # FONTE posterior à legenda
            fonte_idx = next((j for j in range(ci + 1, len(lines))
                              if lines[j]["text"].startswith("FONTE") and lines[j]["bbox"][1] > cap_bottom), None)
            fonte = nota = None
            fonte_top = page.rect.height - 60
            if fonte_idx is not None:
                fl = collect_block(lines, fonte_idx, lambda ln: ln["text"].startswith("NOTA"))
                fonte = norm_space(" ".join(x["text"] for x in fl))
                fonte = re.sub(r"^FONTE:\s*", "", fonte)
                fonte_top = lines[fonte_idx]["bbox"][1]
                after = fonte_idx + len(fl)
                if after < len(lines) and lines[after]["text"].startswith("NOTA"):
                    nl = collect_block(lines, after, lambda ln: False)
                    nota = re.sub(r"^NOTA:\s*", "", norm_space(" ".join(x["text"] for x in nl)))
            region = pymupdf.Rect(page.rect.x0 + 40, cap_bottom + 0.5, page.rect.x1 - 40, fonte_top - 0.5)
            imgs = [im for im in images if pymupdf.Rect(im["bbox"]).intersects(region)
                    and pymupdf.Rect(im["bbox"]).height > 20]
            imgs.sort(key=lambda im: (round(im["bbox"][1]), im["bbox"][0]))
            vec = [dr for dr in drawings if pymupdf.Rect(dr["rect"]).intersects(region)]

            fid = f"fig-{num:03d}"
            entry = {
                "number": num,
                "id": fid,
                "caption": caption_text,
                "titleFromList": lof.get(num, {}).get("title_list"),
                "pdfPage": pno + 1,
                "printedPage": printed_page_number(page),
                "printedPageFromList": lof.get(num, {}).get("printed_page_list"),
                "source": fonte,
                "note": nota,
                "regionPt": [round(region.x0, 1), round(region.y0, 1), round(region.x1, 1), round(region.y1, 1)],
                "embeddedObjects": [],
            }
            ch, sec, sub = section_for(tocpos, pno + 1, lines[ci]["bbox"][1])
            entry.update({"chapter": ch, "section": sec, "subsection": sub})

            if imgs:
                # região efetiva = união dos objetos
                union = pymupdf.Rect(imgs[0]["bbox"])
                for im in imgs[1:]:
                    union |= pymupdf.Rect(im["bbox"])
                for k, im in enumerate(imgs):
                    data, ext, info = extract_image_bytes(doc, im["xref"])
                    bb = pymupdf.Rect(im["bbox"])
                    ar_img = im["width"] / im["height"]
                    ar_box = bb.width / bb.height
                    obj = {
                        "xref": im["xref"],
                        "pixelWidth": im["width"],
                        "pixelHeight": im["height"],
                        "storedFormat": ext,
                        "bboxPt": [round(bb.x0, 1), round(bb.y0, 1), round(bb.x1, 1), round(bb.y1, 1)],
                        "effectivePpi": round(im["width"] / (bb.width / 72), 1),
                        "aspectMismatch": round(abs(ar_img - ar_box) / ar_box, 4),
                    }
                    if len(imgs) == 1:
                        path = OUT_ORIG / f"{fid}.{ext if ext != 'jpeg' else 'jpg'}"
                    else:
                        path = OUT_PANELS / f"{fid}-{chr(97 + k)}.{ext if ext != 'jpeg' else 'jpg'}"
                    path.write_bytes(data)
                    obj["file"] = path.relative_to(ROOT / "public").as_posix()
                    entry["embeddedObjects"].append(obj)
                if len(imgs) == 1:
                    entry["extraction"] = "embedded"
                    entry["file"] = entry["embeddedObjects"][0]["file"]
                    entry["width"] = imgs[0]["width"]
                    entry["height"] = imgs[0]["height"]
                else:
                    # renderiza a composição completa na maior resolução efetiva entre os painéis
                    ppi = max(o["effectivePpi"] for o in entry["embeddedObjects"])
                    clip = union + (-2, -2, 2, 2)
                    pix = page.get_pixmap(dpi=int(round(ppi)), clip=clip, alpha=False)
                    path = OUT_ORIG / f"{fid}.png"
                    pix.save(path)
                    entry["extraction"] = "embedded-multi+rendered-composite"
                    entry["file"] = path.relative_to(ROOT / "public").as_posix()
                    entry["width"], entry["height"] = pix.width, pix.height
                    entry["renderDpi"] = int(round(ppi))
            else:
                # figura vetorial: renderiza a região dos desenhos/textos
                clip = pymupdf.Rect(region)
                if vec:
                    u = pymupdf.Rect(vec[0]["rect"])
                    for dr in vec[1:]:
                        u |= pymupdf.Rect(dr["rect"])
                    # inclui textos dentro da região
                    for ln in lines:
                        r = pymupdf.Rect(ln["bbox"])
                        if r.intersects(region) and not ln["text"].startswith(("FIGURA", "FONTE")):
                            u |= r
                    clip = u + (-6, -6, 6, 6)
                pix = page.get_pixmap(dpi=400, clip=clip, alpha=False)
                path = OUT_ORIG / f"{fid}.png"
                pix.save(path)
                entry["extraction"] = "rendered-vector"
                entry["file"] = path.relative_to(ROOT / "public").as_posix()
                entry["width"], entry["height"] = pix.width, pix.height
                entry["renderDpi"] = 400
                entry["regionPt"] = [round(clip.x0, 1), round(clip.y0, 1), round(clip.x1, 1), round(clip.y1, 1)]

            # versão otimizada
            src = ROOT / "public" / entry["file"]
            opt = OUT_OPT / f"{fid}.webp"
            save_webp(src, opt)
            entry["optimized"] = opt.relative_to(ROOT / "public").as_posix()
            entry["bytesOriginal"] = src.stat().st_size
            entry["bytesOptimized"] = opt.stat().st_size

            # detecção automática de painéis
            try:
                panels = detect_panels(Image.open(src))
            except Exception as exc:  # noqa
                panels = []
            entry["detectedPanels"] = panels
            figures.append(entry)

    figures.sort(key=lambda f: f["number"])
    numbers = [f["number"] for f in figures]
    missing = [n for n in range(1, 97) if n not in numbers]
    dup = sorted({n for n in numbers if numbers.count(n) > 1})
    report = {
        "sourcePdf": Path(pdf_path).name,
        "sourceSha256": sha,
        "pdfPages": doc.page_count,
        "figuresFound": len(figures),
        "missing": missing,
        "duplicates": dup,
        "figures": figures,
    }
    (DATA / "figures.extraction.json").write_text(json.dumps(report, ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"figuras: {len(figures)} | faltando: {missing} | duplicadas: {dup}")
    for f in figures:
        flag = ""
        if f["titleFromList"] and norm_space(f["caption"]).replace(f"FIGURA {f['number']} – ", "") != f["titleFromList"]:
            flag += " [título≠lista]"
        if f["printedPage"] != f["printedPageFromList"]:
            flag += f" [pág impressa {f['printedPage']}≠lista {f['printedPageFromList']}]"
        mism = [o["aspectMismatch"] for o in f["embeddedObjects"] if o["aspectMismatch"] > 0.02]
        if mism:
            flag += f" [proporção {mism}]"
        print(f"{f['id']} p{f['pdfPage']}/{f['printedPage']} {f['extraction']:<36} {f['width']}x{f['height']} "
              f"painéis={len(f['detectedPanels'])}{flag}")


if __name__ == "__main__":
    main(sys.argv[1])
