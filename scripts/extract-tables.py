"""
Inventário estruturado dos 17 quadros e das 7 tabelas do TCC.

Uso:
    python scripts/extract-tables.py "C:/caminho/TCC - Bernardo de CLC Hille.pdf"

- Quadros: extraídos automaticamente com PyMuPDF (page.find_tables), pois possuem grade vetorial.
  A limpeza apenas remove colunas vazias, une linhas de cabeçalho quebradas e desfaz hifenização de
  quebra de linha. O conteúdo das células não é reescrito.
- Tabelas: as tabelas no padrão IBGE/ABNT não possuem grade vertical, por isso os valores foram
  transcritos manualmente abaixo. Cada célula é VERIFICADA automaticamente contra o texto da
  página do PDF; o script falha se algum valor transcrito não for encontrado.

Saídas: data/frames.json e data/tables.json
"""
import json
import re
import sys
from pathlib import Path

import pymupdf

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT / "data"

FRAMES = {
    # número: (páginas físicas, título, fonte)
    1: ([28], "TIPOLOGIA DAS EXPOSIÇÕES MUSEOLÓGICAS"),
    2: ([32], "FASES DO FLUXO DE DIGITALIZAÇÃO 3D"),
    3: ([49], "APLICAÇÃO DAS ATIVIDADES DA DSRM NESTA PESQUISA"),
    4: ([52], "MATRIZ DE REQUISITOS E ESTRATÉGIAS DO ARTEFATO"),
    5: ([58, 59], "PARÂMETROS ADOTADOS NA PREPARAÇÃO DO CONJUNTO DE REFERÊNCIA"),
    6: ([63], "PARÂMETROS DO TREINAMENTO SELECIONADO DE 60.000 ITERAÇÕES"),
    7: ([65], "CONFIGURAÇÕES QUE DIFERIRAM ENTRE OS ENSAIOS DE TREINAMENTO"),
    8: ([77], "PARÂMETROS ADOTADOS PARA ESCALA, COLISÃO E PLANTA"),
    9: ([82], "ADAPTAÇÃO DOS CONTEÚDOS DO MÓDULO EROSÃO EÓLICA DO SOLO"),
    10: ([83], "PARÂMETROS DOS MODOS MANUAIS DE QUALIDADE GRÁFICA"),
    11: ([86], "DIMENSÕES E PROCEDIMENTOS DA AVALIAÇÃO DO ARTEFATO"),
    12: ([117], "COBERTURA DOS RECURSOS DE VISITA E INSPEÇÃO"),
    13: ([125], "UNIDADES DA INSPEÇÃO DOCUMENTAL E EVIDÊNCIAS"),
    14: ([137], "SÍNTESE DA VERIFICAÇÃO DOS REQUISITOS DO ARTEFATO"),
    15: ([149], "RECURSOS EMPREGADOS E CONDIÇÕES DE ACESSO NO ESTUDO"),
    16: ([154], "FINALIDADES DOCUMENTAIS E RECURSOS COMPLEMENTARES"),
    17: ([157], "DIRETRIZES PARA DOCUMENTAR DIGITALMENTE OUTRAS MONTAGENS EXPOSITIVAS"),
}

# Tabelas transcritas do PDF (verificadas automaticamente abaixo)
TABLES = [
    {
        "number": 1, "pdfPage": 96,
        "title": "INDICADORES DE AQUISIÇÃO E PROCESSAMENTO DAS IMAGENS PANORÂMICAS",
        "columns": ["Indicador", "Valor"],
        "rows": [
            ["Tomadas 360°", "270"],
            ["Imagens fisheye registradas", "540 de 540 (100%)"],
            ["Imagens registradas por lente", "270 de 270 em cada série"],
            ["Pontos da reconstrução esparsa", "501.670"],
            ["Observações usadas no cálculo da reprojeção", "1.386.052"],
            ["Erro de reprojeção médio e mediano", "1,162 px e 0,894 px"],
            ["Duração do alinhamento", "3 min 37 s"],
            ["Pontos da nuvem densa ao término da etapa", "15.430.252"],
            ["Tempo da reconstrução densa", "1 h 45 min 30 s"],
        ],
        "source": "elaborado pelo autor com base nos registros de aquisição e processamento (2026).",
        "section": "4.2 RESULTADOS DA AQUISIÇÃO E PREPARAÇÃO DOS DADOS",
    },
    {
        "number": 2, "pdfPage": 99,
        "title": "DURAÇÃO E CONTAGEM DAS RECONSTRUÇÕES DE TREINAMENTO",
        "columns": ["Treinamento", "Duração", "Gaussianas no PLY"],
        "rows": [
            ["30.000 iterações, preliminar", "6 h 19 min", "2.990.298"],
            ["30.000 iterações, comparativo", "Não determinada", "2.984.684"],
            ["60.000 iterações", "Não determinada", "2.995.006"],
            ["120.000 iterações", "Não determinada", "2.998.382"],
        ],
        "source": "dados dos treinamentos e inspeção dos modelos exportados (2026).",
        "section": "4.3 RESULTADOS DA RECONSTRUÇÃO TRIDIMENSIONAL POR GAUSSIAN SPLATTING",
    },
    {
        "number": 3, "pdfPage": 105,
        "title": "RECONSTRUÇÕES OBTIDAS NO TREINAMENTO, NO TRATAMENTO E NA EXPORTAÇÃO",
        "columns": ["Registro", "Gaussianas", "Tamanho (MB)"],
        "rows": [
            ["Reconstrução preliminar, 30.000 iterações (PLY)", "2.990.298", "741,6"],
            ["Reconstrução selecionada, 60.000 iterações (PLY)", "2.995.006", "742,8"],
            ["Modelo tratado no SuperSplat (PLY)", "2.994.965", "742,8"],
            ["Exportação para visualização web (SOG v2 de arquivo único)", "2.994.965", "45,7"],
        ],
        "source": "elaborado pelo autor a partir dos registros de treinamento, tratamento e exportação da reconstrução (2026).",
        "section": "4.3 RESULTADOS DA RECONSTRUÇÃO TRIDIMENSIONAL POR GAUSSIAN SPLATTING",
    },
    {
        "number": 4, "pdfPage": 106,
        "title": "NÍVEIS DE DETALHE NO CONJUNTO STREAMED SOG",
        "columns": ["Nível", "Gaussianas", "Redução (%)", "Blocos", "Tamanho (MB)"],
        "rows": [
            ["LOD 0", "2.994.965", "0", "11", "71,6"],
            ["LOD 1", "1.497.483", "50", "6", "36,5"],
            ["LOD 2", "748.741", "75", "3", "18,1"],
            ["LOD 3", "299.497", "90", "1", "6,7"],
        ],
        "source": "elaborado pelo autor com base nos registros de preparação do Streamed SOG (2026).",
        "section": "4.4 RESULTADOS DA OTIMIZAÇÃO E PUBLICAÇÃO WEB",
    },
    {
        "number": 5, "pdfPage": 108,
        "title": "PSNR EM RELAÇÃO AO LOD 0 POR VISTA E ESTRATÉGIA",
        "columns": ["Vista", "Nível", "Uniforme (dB)", "Adaptativa (dB)"],
        "rows": [
            ["Visão geral", "LOD 1", "36,21", "33,83"],
            ["Visão geral", "LOD 2", "32,26", "30,07"],
            ["Visão geral", "LOD 3", "29,03", "26,93"],
            ["Fundo dos painéis", "LOD 1", "38,84", "36,63"],
            ["Fundo dos painéis", "LOD 2", "31,84", "30,64"],
            ["Fundo dos painéis", "LOD 3", "28,91", "28,00"],
        ],
        "source": "elaborado pelo autor com base nas renderizações e nos registros de cálculo do PSNR (2026).",
        "section": "4.4 RESULTADOS DA OTIMIZAÇÃO E PUBLICAÇÃO WEB",
    },
    {
        "number": 6, "pdfPage": 139,
        "title": "SÍNTESE QUANTITATIVA DA PRODUÇÃO PARA A DOCUMENTAÇÃO DA EXPOSIÇÃO",
        "columns": ["Categoria", "Produto ou indicador", "Quantidade"],
        "rows": [
            ["Documentação espacial", "Exposição registrada e área aproximada", "1 exposição · 100 m²"],
            ["Aquisição", "Tomadas panorâmicas e arquivos correspondentes", "270 tomadas · 270 INSP e 270 DNG"],
            ["Aquisição", "Fotografias complementares de detalhe", "211"],
            ["Preparação de referência", "Imagens fisheye registradas no alinhamento", "540"],
            ["Preparação de referência", "Mapas geométricos gerados", "540 de normais · 540 de profundidade relativa"],
            ["Reconstrução", "Reconstruções obtidas nos treinamentos", "4, com 1 selecionado"],
            ["Reconstrução", "Gaussianas do modelo tratado para publicação", "2.994.965"],
            ["Publicação", "Representações derivadas da cena", "1 SOG único e 1 Streamed SOG"],
            ["Publicação", "Níveis de detalhe e blocos do conjunto progressivo", "4 níveis · 21 blocos"],
            ["Inspeção", "Itens publicados", "113 em 27 módulos"],
            ["Inspeção", "Modelos GLB únicos", "109 em 26 módulos"],
            ["Inspeção", "Modelos estáticos e animados", "95 estáticos · 14 animados"],
            ["Produção dos GLB", "Modelagem por referências fotográficas e scripts", "32"],
            ["Produção dos GLB", "Suportes gráficos gerados diretamente por scripts", "4"],
            ["Produção dos GLB", "Classificação individual da técnica incompleta", "73"],
            ["Conteúdo visual", "Imagens do microscópio digital", "4"],
            ["Conteúdo educativo", "Clipes tridimensionais", "14 em 11 módulos"],
            ["Conteúdo educativo", "Textos de inspeção e introduções", "113 itens com texto · 15 introduções"],
            ["Conteúdo educativo", "Faixas de narração e duração total", "125 em 24 módulos · 1 h 15 min 39 s"],
            ["Conteúdo educativo", "Itens com marcadores explicativos", "7 itens · 29 marcadores"],
            ["Ambiente interativo", "Aplicação e destinos da visita guiada", "1 aplicação · 27 destinos"],
            ["Ambiente interativo", "Organização da inspeção", "15 catálogos · 12 conjuntos diretos"],
        ],
        "source": "elaborado pelo autor com base no levantamento, nos resultados de processamento e na inspeção da aplicação publicada (2026).",
        "section": "4.8 SÍNTESE DA PRODUÇÃO E DOS TEMPOS DE DESENVOLVIMENTO",
    },
    {
        "number": 7, "pdfPage": 141,
        "title": "TEMPOS DE AQUISIÇÃO, PROCESSAMENTO E DESENVOLVIMENTO DO ARTEFATO",
        "columns": ["Atividade", "Tempo ou período", "Natureza da informação"],
        "rows": [
            ["Captura panorâmica", "28 out. · cerca de 2 h 20 min", "Intervalo entre as tomadas extremas"],
            ["Captura complementar de detalhe", "28 out. · 13 min 37 s", "Intervalo entre as fotografias extremas"],
            ["Importação e separação por lente", "2 min 33 s", "Intervalo registrado da operação"],
            ["Alinhamento de referência", "3 min 37 s", "Duração registrada"],
            ["Reconstrução densa intermediária", "1 h 45 min 30 s", "Duração registrada"],
            ["Geração de mapas geométricos", "20 min 26 s", "Duração registrada"],
            ["Preparação completa de referência", "29 out. · 2 h 12 min 17 s", "Intervalo entre importação e encerramento"],
            ["Ensaios dos estados intermediários", "24 min 15 s e 2 h 4 min 47 s", "Durações registradas para 7.008 e 12.682 iterações"],
            ["Treinamento preliminar de 30.000 iterações", "6 h 19 min", "Duração registrada"],
            ["Reconstrução escolhida e disponibilização da cena", "2 a 15 nov.", "Marcos de conclusão, tratamento e publicação"],
            ["Ambiente web e integração dos módulos", "3 a 16 nov.", "Marcos da implementação e da integração"],
            ["Integração de modelos e narrações", "4 a 16 nov.", "Marcos dos primeiros e dos últimos módulos"],
            ["Demonstrações e inspeções documentadas", "16 a 26 nov.", "Período das sessões registradas"],
            ["Sessão de demonstração e inspeção de 16 nov.", "13 min 17 s", "Intervalo documentado de uma sessão"],
            ["Da captura à auditoria final", "28 out. a 26 nov. de 2026 · 29 dias", "Intervalo entre marcos da produção e avaliação"],
        ],
        "source": "elaborado pelo autor com base nos metadados das fotografias e nos registros de execução, desenvolvimento e avaliação (2026).",
        "section": "4.8 SÍNTESE DA PRODUÇÃO E DOS TEMPOS DE DESENVOLVIMENTO",
    },
]


def norm(s):
    s = (s or "").replace("\u00ad", "")
    return re.sub(r"\s+", " ", s or "").strip()


def squash(s):
    """Normalização para verificação: remove todos os espaços."""
    return re.sub(r"\s+", "", s or "")


def clean_table(rows):
    rows = [[norm(c) for c in r] for r in rows]
    # remove colunas totalmente vazias
    ncol = max(len(r) for r in rows)
    rows = [r + [""] * (ncol - len(r)) for r in rows]
    keep = [j for j in range(ncol) if any(r[j] for r in rows)]
    rows = [[r[j] for j in keep] for r in rows]
    # remove linhas totalmente vazias
    rows = [r for r in rows if any(r)]
    # une linhas de cabeçalho quebradas: linha seguinte ao cabeçalho com células parciais e sem 1ª coluna
    merged = [rows[0]]
    for r in rows[1:]:
        prev = merged[-1]
        if len(merged) == 1 and not r[0] and sum(1 for c in r if c) < len(r):
            merged[-1] = [norm(f"{a} {b}") for a, b in zip(prev, r)]
        else:
            merged.append(r)
    rows = merged
    # células deslocadas (colunas mescladas): se uma célula está vazia e a seguinte não, mantém
    # desfaz hifenização de quebra de linha ("Pós- processamento")
    rows = [[re.sub(r"(\w)- (\w)", r"\1-\2", c) for c in r] for r in rows]
    return rows


def source_below(page, bbox):
    d = page.get_text("dict")
    lines = []
    for b in d["blocks"]:
        if b.get("type") != 0:
            continue
        for l in b["lines"]:
            t = "".join(sp["text"] for sp in l["spans"]).strip()
            if t:
                lines.append((l["bbox"], t, max(sp["size"] for sp in l["spans"])))
    lines.sort(key=lambda x: (round(x[0][1], 1), x[0][0]))
    out = []
    for i, (bb, t, size) in enumerate(lines):
        if bb[1] >= bbox[3] - 1 and t.startswith("FONTE"):
            out.append(t)
            prev = bb
            for bb2, t2, size2 in lines[i + 1:]:
                if bb2[1] - prev[3] > 6 or size2 > 10.6 or t2.startswith("NOTA"):
                    break
                out.append(t2)
                prev = bb2
            break
    return re.sub(r"^FONTE:\s*", "", norm(" ".join(out))) if out else None


def realign(rows, expected_cols):
    """Corrige linhas cujas células foram distribuídas por colunas mescladas."""
    out = []
    for r in rows:
        vals = [c for c in r if c]
        if len(vals) == expected_cols:
            out.append(vals)
        else:
            out.append(r[:expected_cols] + [""] * max(0, expected_cols - len(r)))
    return out


def main(pdf):
    doc = pymupdf.open(pdf)
    frames = []
    for num, (pages, title) in FRAMES.items():
        all_rows = []
        header = None
        for p in pages:
            page = doc[p - 1]
            tabs = page.find_tables()
            if not tabs.tables:
                raise SystemExit(f"Quadro {num}: nenhuma tabela detectada na página {p}")
            t = tabs.tables[0]
            last_bbox = t.bbox
            rows = clean_table(t.extract())
            if header is None:
                header = rows[0]
                all_rows.extend(rows[1:])
            else:
                # página de continuação repete o cabeçalho
                start = 1 if rows and rows[0] == header else 0
                all_rows.extend(rows[start:])
        header = [c for c in header if c]
        ncol = len(header)
        all_rows = realign(all_rows, ncol)
        page0 = doc[pages[0] - 1]
        text0 = page0.get_text()
        mf = re.search(r"QUADRO\s+%d\s+–" % num, text0)
        # fonte: bloco "FONTE:" imediatamente abaixo da grade do quadro (última página)
        src = source_below(doc[pages[-1] - 1], last_bbox)
        printed = None
        words = page0.get_text("words")
        tops = [w for w in words if w[1] < 70 and re.fullmatch(r"\d{1,3}", w[4])]
        if tops:
            printed = int(sorted(tops, key=lambda w: w[1])[0][4])
        frames.append({
            "number": num,
            "id": f"quadro-{num:02d}",
            "title": title,
            "titleFound": bool(mf),
            "pdfPages": pages,
            "printedPage": printed,
            "columns": header,
            "rows": all_rows,
            "source": src,
            "extraction": "pymupdf.find_tables + limpeza estrutural",
        })

    # verificação das tabelas transcritas
    problems = []
    for t in TABLES:
        page = doc[t["pdfPage"] - 1]
        text = squash(page.get_text())
        if squash(f"TABELA {t['number']} –") not in text:
            problems.append(f"Tabela {t['number']}: título não encontrado na página {t['pdfPage']}")
        for r in t["rows"]:
            for c in r:
                if squash(c) not in text:
                    # tenta componentes separados por ' · '
                    parts = [p for p in re.split(r"\s·\s", c)]
                    if not all(squash(p) in text for p in parts):
                        problems.append(f"Tabela {t['number']}: '{c}' não localizado")
        words = page.get_text("words")
        tops = [w for w in words if w[1] < 70 and re.fullmatch(r"\d{1,3}", w[4])]
        t["printedPage"] = int(sorted(tops, key=lambda w: w[1])[0][4]) if tops else None
        t["id"] = f"tabela-{t['number']:02d}"
        t["extraction"] = "transcrição manual verificada automaticamente contra o texto da página"
    if problems:
        print("\n".join(problems))
        raise SystemExit("Falha na verificação das tabelas")

    (DATA / "frames.json").write_text(json.dumps({"sourcePdf": Path(pdf).name, "frames": frames},
                                                  ensure_ascii=False, indent=2), encoding="utf-8")
    (DATA / "tables.json").write_text(json.dumps({"sourcePdf": Path(pdf).name, "tables": TABLES},
                                                  ensure_ascii=False, indent=2), encoding="utf-8")
    print(f"quadros: {len(frames)} | tabelas: {len(TABLES)} (verificadas)")
    for f in frames:
        print(f"Q{f['number']:>2} p{f['pdfPages']}/{f['printedPage']} cols={len(f['columns'])} rows={len(f['rows'])} "
              f"fonte={'ok' if f['source'] else 'AUSENTE'} :: {f['columns']}")


if __name__ == "__main__":
    main(sys.argv[1])
