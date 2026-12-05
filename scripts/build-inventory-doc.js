/**
 * Gera documentation/source-inventory.md a partir dos manifestos (data/*.json).
 * Inventário de figuras, recortes, tabelas, quadros, dados, referências, marcas e fontes,
 * com as limitações de resolução e a lista de originais a solicitar.
 *
 *   node scripts/build-inventory-doc.js
 */
import { readFileSync, writeFileSync, readdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './lib/target.js';

const { sentenceCase } = await import(pathToFileURL(resolve(ROOT, 'src/core/text.js')).href);
const read = (p) => JSON.parse(readFileSync(resolve(ROOT, p), 'utf8'));
const F = read('data/figures.json');
const T = read('data/tables.json');
const Q = read('data/frames.json');
const RD = read('data/research-data.json');
const REFS = read('data/references.json');

const figs = F.figures;
const esc = (s) => String(s ?? '').replace(/\|/g, '\\|');
const ALIGN = { matched: 'mesmo enquadramento', approximate: 'aproximado', different: 'diferente' };
const dirSize = (d) => readdirSync(d).reduce((a, f) => a + statSync(resolve(d, f)).size, 0);
const MB = (b) => `${(b / 1048576).toFixed(1)} MB`;

const out = [];
const P = (...l) => out.push(...l);

P('# Inventário de fontes e materiais', '');
P('> Gerado por `node scripts/build-inventory-doc.js` a partir de `data/*.json`. Não editar à mão.', '');
P('## 1. Documento-fonte', '');
P(`- PDF: \`${F.sourcePdf}\` (somente leitura; não modificado).`);
P(`- SHA-256: \`${F.sourceSha256}\``);
P(`- Numeração: ${F.pageNumbering}`);
P('- Nenhuma versão anterior do TCC foi usada. Todos os valores numéricos dos manifestos têm página e trecho de verificação conferidos contra o texto do PDF pelos scripts de extração.', '');

// ---------- figuras ----------
const byCat = {};
for (const f of figs) (byCat[f.category] ||= []).push(f.number);
const crops = figs.flatMap((f) => (f.crops || []).map((c) => ({ ...c, n: f.number })));
const alignCount = crops.reduce((a, c) => ((a[c.alignment || 'n/d'] = (a[c.alignment || 'n/d'] || 0) + 1), a), {});
const pri = figs.reduce((a, f) => ((a[f.priority] = (a[f.priority] || 0) + 1), a), {});

P('## 2. Figuras', '');
P(`- **${figs.length} figuras** extraídas (originais em \`public/assets/figures/original\`, ${MB(dirSize(resolve(ROOT, 'public/assets/figures/original')))}; versões WebP otimizadas para miniaturas em \`optimized/\`, ${MB(dirSize(resolve(ROOT, 'public/assets/figures/optimized')))}).`);
P(`- **${crops.length} recortes de painéis** em \`crops/\` (${MB(dirSize(resolve(ROOT, 'public/assets/figures/crops')))}), cada um com procedência e alinhamento: ${Object.entries(alignCount).map(([k, v]) => `${ALIGN[k] || k} ${v}`).join(' · ')}.`);
P(`- Prioridade para a apresentação: ${Object.entries(pri).map(([k, v]) => `${k} ${v}`).join(' · ')}.`);
P('- Alinhamento: ' + Object.entries(F.alignmentLegend).map(([k, v]) => `\`${k}\` = ${v}`).join('; ') + '.');
P('- Método de extração por figura no campo `extraction` (objeto embutido no PDF, composição de vários objetos ou renderização da página na área da figura).', '');

P('### Por categoria', '');
P('| Categoria | Figuras |', '|---|---|');
for (const c of F.categories) P(`| ${c} | ${(byCat[c] || []).join(', ')} |`);
P('');

P('### Lista completa', '');
P('| Nº | Título | p. | Categoria | Px (original) | Painéis / recortes | Usos | Prioridade |', '|---|---|---|---|---|---|---|---|');
for (const f of figs) {
  const cr = (f.crops || []).length ? `${f.crops.length} recortes (${ALIGN[f.alignment] || f.alignment || '—'})` : f.hasPanels ? esc(f.panels) : '—';
  P(`| ${f.number} | ${esc(sentenceCase(f.title))} | ${f.printedPage} | ${esc(f.category)} | ${f.width}×${f.height} | ${cr} | ${(f.uses || []).join(', ') || '—'} | ${f.priority || '—'} |`);
}
P('');

// ---------- limitações de resolução ----------
const LOW = 1000;
const usedLow = figs.filter((f) => (f.uses || []).length && f.width < LOW);
const cropLow = crops.filter((c) => c.width < 800);
P('### Limitações de resolução', '');
P(`As imagens têm a resolução em que estão incorporadas no PDF. Projetadas a 1920 px, figuras com menos de ${LOW} px de largura ficam ampliadas; recortes de painéis ainda mais.`, '');
P(`- Figuras com uso previsto e largura < ${LOW} px: ${usedLow.length ? usedLow.map((f) => `${f.number} (${f.width} px)`).join(', ') : 'nenhuma'}.`);
P(`- Recortes com largura < 800 px: ${cropLow.length} — ex.: ${[...new Set(cropLow.map((c) => c.n))].slice(0, 20).join(', ')}.`);
P('- Nas Figuras 58–60, cada painel tem 745 px; na Figura 61, os quatro detalhes têm cerca de 250 px (exibidos a 1,5×, indicado na legenda).', '');

// largura efetiva = do painel, quando a figura é usada em recortes
const eff = (f) => ((f.crops || []).length ? Math.min(...f.crops.map((c) => c.width)) : f.width);
const mainUse = (f) => (f.uses || []).filter((u) => /^s\d/.test(u));
const own = (f) => /autor|pesquisa/i.test(f.source || '') && !/adaptad/i.test(f.source || ''); // "adaptada de X, com tradução do autor" é de terceiros
const lowMain = figs.filter((f) => mainUse(f).length && eff(f) < 1400);
const row = (f) => `| ${f.number} | ${esc(f.description || sentenceCase(f.title))} | ${eff(f)} px${(f.crops || []).length ? ' por painel' : ''} | ${mainUse(f).join(', ')} |`;
P('### Originais em maior resolução a solicitar — material próprio da pesquisa', '');
P('Figuras de autoria da pesquisa (fonte "elaborado pelo autor", "captura do autor", "da pesquisa"), com uso em slide principal e largura efetiva < 1400 px. Os arquivos originais (capturas, renderizações, diagramas) devem estar no acervo do autor.', '');
P('| Fig. | Conteúdo | Largura efetiva | Slides |', '|---|---|---|---|');
for (const f of lowMain.filter(own)) P(row(f));
P('', '### Figuras de terceiros com baixa resolução', '');
P('Não substituir por versões não citadas; se necessário, buscar a fonte original indicada na legenda do TCC.', '');
P('| Fig. | Conteúdo | Largura efetiva | Slides |', '|---|---|---|---|');
for (const f of lowMain.filter((x) => !own(x))) P(row(f));
P('', 'Ao receber originais, substituir os arquivos mantendo nomes e proporções; rodar `npm run data` e `npm run validate`. Renderizações novas não devem substituir as do TCC sem indicação explícita na legenda.', '');

// ---------- tabelas e quadros ----------
P('## 3. Tabelas', '');
P('| Nº | Título | p. | Linhas |', '|---|---|---|---|');
for (const t of T.tables) P(`| ${t.number} | ${esc(sentenceCase(t.title))} | ${t.printedPage} | ${t.rows.length} |`);
P('', '## 4. Quadros', '');
P('| Nº | Título | p. | Linhas |', '|---|---|---|---|');
for (const q of Q.frames) P(`| ${q.number} | ${esc(sentenceCase(q.title))} | ${q.printedPage} | ${q.rows.length} |`);
P('');

// ---------- dados ----------
const items = Object.entries(RD.sections).flatMap(([sec, s]) => s.items.map((i) => ({ ...i, sec })));
const st = items.reduce((a, i) => ((a[i.status] = (a[i.status] || 0) + 1), a), {});
P('## 5. Dados da pesquisa (`data/research-data.json`)', '');
P(`- **${items.length} itens** em ${Object.keys(RD.sections).length} seções: ${Object.entries(RD.sections).map(([k, s]) => `${k} (${s.items.length})`).join(', ')}.`);
P(`- Status: ${Object.entries(st).map(([k, v]) => `${k} ${v}`).join(' · ')}. Legenda: ${Object.entries(RD.statusLegend).map(([k, v]) => `\`${k}\` = ${v}`).join('; ')}.`);
P('- Cada item guarda página física e impressa, elemento de origem (texto, tabela, quadro) e trechos literais conferidos contra o PDF; o script falha se algum trecho não for encontrado.', '');
P('### Itens não plenamente documentados', '');
P('| Item | Valor registrado | Status | p. | Observação |', '|---|---|---|---|---|');
for (const i of items.filter((x) => x.status !== 'documentado')) P(`| ${i.sec}.${i.id} | ${esc(i.value)} | ${i.status} | ${i.src?.printedPage ?? '—'} | ${esc(i.note || '')} |`);
P('');

// ---------- referências ----------
P('## 6. Referências', '');
P(`- **${(REFS.references || REFS).length} referências** extraídas da lista do TCC (\`data/references.json\`), com chave, citação curta, texto ABNT integral, DOI/URL quando presentes e página.`);
if (REFS.note) P(`- ${REFS.note}`);
P('');

// ---------- marcas e fontes ----------
P('## 7. Marcas', '');
P('Ver `public/assets/logos/PROVENANCE.md`. Resumo:', '');
P('- **UFPR** — `ufpr.png`, 300 × 195 px, extraída sem reamostragem do PDF institucional do Roteiro da Exposição Didática de Solos 2026 (Programa Solo na Escola/UFPR). Exibida sem modificação, sobre faixa clara. Limitação: em telas acima de ~1,7× a escala do palco a marca é ampliada; para uso maior, obter o vetor oficial no manual de identidade da UFPR.');
P('- **Programa Solo na Escola** — `solo-na-escola.png`, 950 × 504 px, do repositório do artefato (a mesma marca da tela inicial da aplicação, Figura 69). Copiada sem alteração.', '');
P('## 8. Fontes tipográficas', '');
P('- **Geist** (variável, latin + latin-ext) e **Newsreader** (variável, normal e itálico, latin + latin-ext), pacotes `@fontsource-variable`, licença SIL Open Font License 1.1 (textos em `src/assets/fonts/LICENSE-*.txt`). Incorporadas ao build; nenhum serviço externo.', '');
P('## 9. Materiais gerados para a apresentação', '');
P('- `src/data/splats-cover.json` — motivo decorativo da capa (`scripts/generate-splats.py`, semente fixa); cores amostradas da borda da Figura 91b; desenhado fora da imagem.');
P('- Protótipo A — redesenho esquemático em SVG da Figura 12 (etapas e nomes idênticos aos da figura; ilustrações esquemáticas declaradas como tais).');
P('- Nenhuma imagem de evidência foi gerada, editada ou "melhorada"; recortes são cortes retangulares dos painéis, sem reamostragem.', '');

writeFileSync(resolve(ROOT, 'documentation/source-inventory.md'), out.join('\n'));
console.log(`documentation/source-inventory.md — ${figs.length} figuras, ${crops.length} recortes, ${T.tables.length} tabelas, ${Q.frames.length} quadros, ${items.length} itens, ${(REFS.references || REFS).length} referências`);
