/**
 * Gera documentation/presentation-plan.md a partir de src/slides/plan.js (fonte única)
 * e dos manifestos de dados. Falha se alguma evidência planejada não for encontrada.
 *
 *   node scripts/build-plan-doc.js
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
import { ROOT } from './lib/target.js';

const plan = await import(pathToFileURL(resolve(ROOT, 'src/slides/plan.js')).href);
const { sentenceCase } = await import(pathToFileURL(resolve(ROOT, 'src/core/text.js')).href);
const read = (p) => JSON.parse(readFileSync(resolve(ROOT, p), 'utf8'));
const figs = read('data/figures.json').figures;
const tables = read('data/tables.json').tables;
const frames = read('data/frames.json').frames;
const rd = read('data/research-data.json').sections;

const missing = [];
const lower = sentenceCase;

function describe(id) {
  if (id.startsWith('fig-')) {
    const f = figs.find((x) => x.number === Number(id.slice(4)));
    if (f) return `Fig. ${f.number} — ${lower(f.title)} (p. ${f.printedPage})`;
  } else if (id.startsWith('tabela-')) {
    const t = tables.find((x) => x.number === Number(id.slice(7)));
    if (t) return `Tabela ${t.number} — ${lower(t.title)} (p. ${t.printedPage})`;
  } else if (id.startsWith('quadro-')) {
    const q = frames.find((x) => x.number === Number(id.slice(7)));
    if (q) return `Quadro ${q.number} — ${lower(q.title)} (p. ${q.printedPage})`;
  } else if (id.startsWith('rd:')) {
    const [sec, item] = id.slice(3).split('.');
    const it = rd[sec]?.items.find((x) => x.id === item);
    if (it) return `Dado: ${it.label}${it.src?.printedPage ? ` (p. ${it.src.printedPage})` : ''}${it.status !== 'documentado' ? ` [${it.status}]` : ''}`;
  } else if (id === 'logos') return 'Marcas: UFPR e Programa Solo na Escola';
  else if (id === 'roteiro-capa') return 'Capa do roteiro institucional (Silva et al., 2026), CC BY-NC-ND 4.0 — ver public/assets/roteiro/PROVENANCE.md';
  else if (id === 'roteiro-p60') return 'Página 60 do roteiro institucional, Maquete da voçoroca (Silva et al., 2026), CC BY-NC-ND 4.0 — ver public/assets/roteiro/PROVENANCE.md';
  else if (id === 'references') return 'Lista de referências (data/references.json)';
  missing.push(id);
  return `${id} — NÃO ENCONTRADO`;
}

const fmt = (s) => (s >= 60 ? `${Math.floor(s / 60)} min ${String(s % 60).padStart(2, '0')} s` : `${s} s`);
const STATUS = { final: 'pronto', pending: 'pendente', prototype: 'prévia' };
const THEME = { light: 'claro', dark: 'escuro', earth: 'terra' };

const total = plan.MAIN.reduce((a, s) => a + s.duration, 0);
const out = [];
out.push('# Plano da apresentação');
out.push('');
out.push('> Gerado por `node scripts/build-plan-doc.js` a partir de `src/slides/plan.js`. Não editar à mão.');
out.push('');
// versão de defesa (padrão, Etapa 6.1)
const dTotal = plan.DEFENSE.reduce((a, s) => a + s.duration, 0);
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
out.push('## Versão de defesa (padrão)');
out.push('');
out.push(`Endereço padrão (\`/#slide-01\`). Meta: **${plan.DEFENSE_TARGET_MIN} min** (máximo ${plan.MAX_MIN} min). Soma planejada dos ${plan.DEFENSE.length} slides: **${fmt(dTotal)}**, incluindo a demonstração de ${fmt(plan.DEFENSE.at(-1).duration)} no slide ${plan.DEFENSE.at(-1).num}. Um estado por slide: do 01 ao ${plan.DEFENSE.at(-1).num} em ${plan.DEFENSE.length - 1} avanços.`);
out.push('');
out.push('| Slide | Origem (versão completa) | Título | Tema | Tempo | Acumulado |');
out.push('|---|---|---|---|---|---|');
let dAcc = 0;
for (const s of plan.DEFENSE) {
  dAcc += s.duration;
  out.push(`| ${s.num} | ${s.from.join(' + ')} | ${s.title} | ${THEME[s.theme] || s.theme} | ${s.duration} s | ${mmss(dAcc)} |`);
}
out.push(`| **Total** | | | | **${dTotal} s** | **${mmss(dTotal)}** |`);
out.push('');
out.push('| Parte | Slides | Tempo |');
out.push('|---|---|---|');
for (const [k, name] of Object.entries(plan.PARTS)) {
  const list = plan.DEFENSE.filter((s) => s.part === k);
  if (!list.length) continue;
  out.push(`| ${k} · ${name} | ${list.map((s) => s.num).join(', ')} | ${fmt(list.reduce((a, s) => a + s.duration, 0))} |`);
}
out.push('');
for (const s of plan.DEFENSE) {
  out.push(`- **${s.num} · ${s.title}**: ${s.purpose}${s.sources.length ? ` Evidências: ${s.sources.map(describe).join('; ')}.` : ''}`);
}
out.push('');
out.push('## Versão completa (`?version=complete`)');
out.push('');
out.push('Preservada sem alterações de conteúdo (tag `v1.0-apresentacao-completa`). Acessível pelo endereço `?version=complete#slide-01` ou pelo índice do material suplementar (tecla A).');
out.push('');
out.push(`Meta: **${plan.TARGET_MIN} min** (máximo ${plan.MAX_MIN} min). Soma planejada dos 24 slides: **${fmt(total)}**, incluindo a demonstração de ${fmt(plan.MAIN.at(-1).duration)} no slide 24.`);
out.push('');
out.push('Status: **pronto** = produção definitiva; **prévia** = protótipo do laboratório visual; **pendente** = apenas planejamento (Etapas 2–7). Páginas = numeração impressa do TCC.');
out.push('');

out.push('### Tempo por parte');
out.push('');
out.push('| Parte | Slides | Tempo |');
out.push('|---|---|---|');
for (const [k, name] of Object.entries(plan.PARTS)) {
  const list = plan.MAIN.filter((s) => s.part === k);
  if (!list.length) continue;
  out.push(`| ${k} · ${name} | ${list.map((s) => s.key).join(', ')} | ${fmt(list.reduce((a, s) => a + s.duration, 0))} |`);
}
out.push(`| **Total** | 24 | **${fmt(total)}** |`);
out.push('');

let acc = 0;
let part = '';
out.push('### Slides principais');
for (const s of plan.MAIN) {
  if (s.part !== part) {
    part = s.part;
    out.push('');
    out.push(`#### ${part} · ${plan.PARTS[part]}`);
  }
  out.push('');
  out.push(`**${s.key} · ${s.title}** — ${STATUS[s.status] || s.status} · tema ${THEME[s.theme]} · ${fmt(s.duration)} (acumulado ${fmt(acc)} → ${fmt(acc + s.duration)})${s.lab ? ` · prévia em \`${s.lab}\`` : ''}`);
  acc += s.duration;
  out.push('');
  out.push(`- Propósito: ${s.purpose}`);
  out.push(`- Evidências previstas:`);
  for (const id of s.sources) out.push(`  - ${describe(id)}`);
}
out.push('');
out.push('## Apêndice (fora do tempo principal; tecla A)');
for (const s of plan.APPENDIX) {
  out.push('');
  out.push(`**${s.key.toUpperCase()} · ${s.title}** — ${STATUS[s.status] || s.status}`);
  out.push('');
  out.push(`- Propósito: ${s.purpose}`);
  for (const id of s.sources) out.push(`  - ${describe(id)}`);
}
out.push('');
out.push('## Laboratório visual (tecla L)');
for (const s of plan.LAB) {
  out.push('');
  out.push(`**${s.key} · ${s.title}** — prévia do slide ${s.target}`);
  out.push('');
  out.push(`- ${s.purpose}`);
  for (const id of s.sources) out.push(`  - ${describe(id)}`);
}
out.push('');

writeFileSync(resolve(ROOT, 'documentation/presentation-plan.md'), out.join('\n'));
console.log(`documentation/presentation-plan.md — ${plan.MAIN.length} + ${plan.APPENDIX.length} + ${plan.LAB.length} slides, ${fmt(total)}`);
if (missing.length) {
  console.error(`Evidências não encontradas: ${missing.join(', ')}`);
  process.exit(1);
}
