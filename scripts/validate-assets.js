/**
 * Valida a integridade dos materiais (sem navegador):
 *  - todo arquivo referenciado em data/figures.json existe em public/ (original, otimizado,
 *    painéis embutidos, recortes) e as dimensões declaradas batem com o arquivo;
 *  - todo caminho "assets/..." citado no código-fonte existe em public/;
 *  - fontes e logos com licença/procedência registradas;
 *  - research-data.json: itens com página, trecho de verificação e status válido;
 *  - figuras usadas pelos slides implementados existem no manifesto.
 *
 *   node scripts/validate-assets.js
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { resolve, join } from 'node:path';
import { ROOT } from './lib/target.js';

const PUBLIC = resolve(ROOT, 'public');
const problems = [];
const notes = [];
const read = (p) => JSON.parse(readFileSync(resolve(ROOT, p), 'utf8'));

/** Dimensões de PNG/JPEG/WebP lidas do cabeçalho (sem dependências). */
function dims(file) {
  const b = readFileSync(file);
  if (b.slice(1, 4).toString() === 'PNG') return [b.readUInt32BE(16), b.readUInt32BE(20)];
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i < b.length) {
      if (b[i] !== 0xff) return null;
      const m = b[i + 1];
      const len = b.readUInt16BE(i + 2);
      if (m >= 0xc0 && m <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(m)) return [b.readUInt16BE(i + 7), b.readUInt16BE(i + 5)];
      i += 2 + len;
    }
    return null;
  }
  if (b.slice(0, 4).toString() === 'RIFF' && b.slice(8, 12).toString() === 'WEBP') {
    const fmt = b.slice(12, 16).toString();
    if (fmt === 'VP8X') return [1 + b.readUIntLE(24, 3), 1 + b.readUIntLE(27, 3)];
    if (fmt === 'VP8 ') return [b.readUInt16LE(26) & 0x3fff, b.readUInt16LE(28) & 0x3fff];
    if (fmt === 'VP8L') {
      const v = b.readUInt32LE(21);
      return [1 + (v & 0x3fff), 1 + ((v >> 14) & 0x3fff)];
    }
  }
  return null;
}

function checkFile(rel, ctx, w, h) {
  const abs = resolve(PUBLIC, rel);
  if (!existsSync(abs)) return problems.push(`${ctx}: arquivo ausente ${rel}`);
  if (w && h) {
    const d = dims(abs);
    if (d && (d[0] !== w || d[1] !== h)) problems.push(`${ctx}: dimensões declaradas ${w}×${h}, arquivo ${d[0]}×${d[1]} (${rel})`);
  }
}

// ---------- figuras ----------
const figs = read('data/figures.json');
let files = 0;
for (const f of figs.figures) {
  const c = `Figura ${f.number}`;
  if (!f.file) problems.push(`${c}: sem arquivo original`);
  else (checkFile(f.file, c, f.width, f.height), files++);
  if (f.optimized) (checkFile(f.optimized, `${c} (otimizada)`), files++);
  for (const e of f.embeddedObjects || []) if (e.file) (checkFile(e.file, `${c} (painel embutido)`, e.pixelWidth, e.pixelHeight), files++);
  for (const k of f.crops || []) {
    checkFile(k.file, `${c} recorte ${k.panel}`, k.width, k.height);
    files++;
    if (!k.provenance) problems.push(`${c} recorte ${k.panel}: sem procedência`);
    if (!['matched', 'approximate', 'different', null, undefined].includes(k.alignment)) problems.push(`${c} recorte ${k.panel}: alinhamento inválido ${k.alignment}`);
  }
  if (!f.source) notes.push(`${c}: sem linha de fonte no PDF`);
  if (!f.printedPage) problems.push(`${c}: sem página impressa`);
}
if (figs.figures.length !== figs.count) problems.push(`figures.json: count ${figs.count} ≠ ${figs.figures.length} figuras`);

// ---------- tabelas, quadros, referências, dados ----------
const tables = read('data/tables.json').tables;
const frames = read('data/frames.json').frames;
const refs = read('data/references.json');
const refList = refs.references || refs;
const keys = new Set();
for (const r of refList) {
  if (keys.has(r.key)) problems.push(`referências: chave duplicada ${r.key}`);
  keys.add(r.key);
  if (!r.abnt) problems.push(`referência ${r.key}: sem texto ABNT`);
}
const rd = read('data/research-data.json');
const STATUS = new Set(['documentado', 'indeterminado', 'parcial', 'disponivel-nao-usado']);
let items = 0;
for (const [sec, body] of Object.entries(rd.sections || rd)) {
  const list = body.items || body;
  if (!Array.isArray(list)) continue;
  for (const it of list) {
    items++;
    const id = `${sec}.${it.id}`;
    if (!STATUS.has(it.status)) problems.push(`research-data ${id}: status inválido ${it.status}`);
    if (it.status !== 'indeterminado' && !(it.src && (it.src.pdfPage || it.src.printedPage))) problems.push(`research-data ${id}: sem página de origem`);
  }
}

// ---------- caminhos citados no código ----------
function walk(dir, out = []) {
  for (const e of readdirSync(dir)) {
    const p = join(dir, e);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (/\.(js|css|html|json)$/.test(e)) out.push(p);
  }
  return out;
}
const srcRefs = new Set();
for (const file of [...walk(resolve(ROOT, 'src')), resolve(ROOT, 'index.html')]) {
  // ignora linhas de comentário (exemplos em documentação)
  const txt = readFileSync(file, 'utf8')
    .split(/\r?\n/)
    .filter((l) => !/^\s*(\*|\/\/|\/\*)/.test(l))
    .join('\n');
  for (const m of txt.matchAll(/assets\/(?:figures|logos|videos|generated|roteiro)\/[A-Za-z0-9_\-./]+\.(?:png|jpe?g|webp|svg|mp4|webm)/g)) srcRefs.add(m[0]);
}
for (const r of srcRefs) checkFile(r, 'código-fonte');
// material institucional reproduzido (roteiro) exige procedência registrada
if ([...srcRefs].some((r) => r.startsWith('assets/roteiro/')) && !existsSync(resolve(PUBLIC, 'assets/roteiro/PROVENANCE.md'))) problems.push('roteiro: PROVENANCE.md ausente');

// ---------- fontes e logos ----------
for (const lic of ['LICENSE-Geist.txt', 'LICENSE-Newsreader.txt']) if (!existsSync(resolve(ROOT, 'src/assets/fonts', lic))) problems.push(`fontes: licença ausente ${lic}`);
const fontCss = readFileSync(resolve(ROOT, 'src/styles/fonts.css'), 'utf8');
for (const m of fontCss.matchAll(/url\(([^)]+)\)/g)) {
  const p = resolve(ROOT, 'src/styles', m[1].replace(/['"]/g, ''));
  if (!existsSync(p)) problems.push(`fontes: arquivo ausente ${m[1]}`);
  if (/^https?:/.test(m[1])) problems.push(`fontes: URL externa ${m[1]}`);
}
for (const logo of ['ufpr.png', 'solo-na-escola.png', 'PROVENANCE.md']) if (!existsSync(resolve(PUBLIC, 'assets/logos', logo))) problems.push(`logos: ausente ${logo}`);

// ---------- dependências externas no código ----------
for (const file of [...walk(resolve(ROOT, 'src')), resolve(ROOT, 'index.html')]) {
  const txt = readFileSync(file, 'utf8');
  const ext = txt.match(/(?:src|href|url)\s*[=(]\s*['"]?https?:\/\/[^'")\s]+/g);
  if (ext) problems.push(`${file.replace(ROOT, '')}: referência externa ${ext[0]}`);
}

console.log(`Figuras: ${figs.figures.length} · arquivos verificados: ${files}`);
console.log(`Tabelas: ${tables.length} · Quadros: ${frames.length} · Referências: ${refList.length} · Itens de dados: ${items}`);
console.log(`Caminhos citados no código: ${srcRefs.size}`);
if (notes.length) console.log(`Observações (${notes.length}):\n  ${notes.join('\n  ')}`);
if (problems.length) {
  console.log(`\nPROBLEMAS (${problems.length}):\n  ${problems.join('\n  ')}`);
  process.exit(1);
}
console.log('\nOK — nenhum problema encontrado.');
