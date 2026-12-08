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
const mmss = (s) => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;

/** Seção de uma versão de um estado por slide (definitiva, consolidada, 15 min ou 20 min). */
function condensed(list, { heading, address, target, originLabel, demo = true }) {
  const sum = list.reduce((a, s) => a + s.duration, 0);
  out.push(`## ${heading}`);
  out.push('');
  out.push(`${address} Meta: **${target} min** (máximo ${plan.MAX_MIN} min). Soma planejada dos ${list.length} slides: **${fmt(sum)}**${demo ? `, incluindo a demonstração de ${fmt(list.at(-1).duration)} no slide ${list.at(-1).num}` : ''}. Um estado por slide: do 01 ao ${list.at(-1).num} em ${list.length - 1} avanços.`);
  out.push('');
  out.push(`| Slide | ${originLabel} | Título | Tema | Tempo | Acumulado |`);
  out.push('|---|---|---|---|---|---|');
  let acc = 0;
  for (const s of list) {
    acc += s.duration;
    out.push(`| ${s.num} | ${s.from.join(' + ')} | ${s.title} | ${THEME[s.theme] || s.theme} | ${s.duration} s | ${mmss(acc)} |`);
  }
  out.push(`| **Total** | | | | **${sum} s** | **${mmss(sum)}** |`);
  out.push('');
  out.push('| Parte | Slides | Tempo |');
  out.push('|---|---|---|');
  for (const [k, name] of Object.entries(plan.PARTS)) {
    const part = list.filter((s) => s.part === k);
    if (!part.length) continue;
    out.push(`| ${k} · ${name} | ${part.map((s) => s.num).join(', ')} | ${fmt(part.reduce((a, s) => a + s.duration, 0))} |`);
  }
  out.push('');
  for (const s of list) {
    out.push(`- **${s.num} · ${s.title}**: ${s.purpose}${s.sources.length ? ` Evidências: ${s.sources.map(describe).join('; ')}.` : ''}`);
  }
  out.push('');
}

// apresentação definitiva (padrão), versão consolidada (?version=consolidada), versão de 15 min (?version=15min)
// e versão de 20 min (?version=20min)
condensed(plan.DEFINITIVE, {
  heading: 'Apresentação definitiva de defesa (padrão)',
  address: 'Endereço padrão (`/#slide-01`; também `?version=definitiva`). Revisão de 7 dez. 2026, depois do ensaio que passou de 30 minutos com a versão consolidada: 16 slides, um arquivo por slide em `src/definitive/` (gNN), com 9 min 45 s de exposição oral e 3 min de demonstração. Eram 14: a pedido do autor, a exposição-caso e a aquisição (06 e 07) e a preparação no Spirula Studio (08 e 09) foram divididas em dois slides cada, sem aumentar o tempo. Pontos de controle do tempo acumulado: 2:30 (fim do 05), 5:20 (fim do 10), 7:45 (fim do 13), 9:45 (fim do 15) e 12:45 (fim do 16). Tempos planejados, a validar em ensaio cronometrado. Origem: slide da versão consolidada (kNN) ou conteúdo que estava fora da sequência (pN).',
  target: plan.DEFINITIVE_TARGET_MIN,
  originLabel: 'Origem (consolidada)',
});
out.push('### Material suplementar da apresentação definitiva (A01–A50; tecla A, fora do tempo)');
out.push('');
out.push('A01–A28 são os mesmos da versão de 15 min (tabela mais abaixo). A29–A50 reúnem os slides completos da versão consolidada que foram simplificados, unidos ou retirados da sequência principal e os conteúdos que já estavam fora dela:');
out.push('');
out.push('| Slide | Chave | Título | Conteúdo |');
out.push('|---|---|---|---|');
for (const s of plan.ARCHIVE) out.push(`| ${s.num.toUpperCase()} | ${s.key} | ${s.title} | ${s.purpose} |`);
out.push('');
condensed(plan.FINAL, {
  heading: 'Versão consolidada (`?version=consolidada`)',
  address: 'Endereço `?version=consolidada#slide-01` (era o padrão até a apresentação definitiva). Seleção dos slides das três versões anteriores, na ordem definida pelo autor, um arquivo por slide em `src/final/` (kNN). Origem: página física do PDF de cada versão (A = `apresentacao-completa.pdf`, B = `apresentacao-defesa-15min.pdf`, C = `apresentacao-defesa-20min.pdf`). Tempos provisórios até o ensaio cronometrado; a demonstração e o fechamento ainda não estão definidos.',
  target: plan.FINAL_TARGET_MIN,
  originLabel: 'Origem (PDF · página)',
  demo: false,
});
out.push('### Conteúdos a definir da versão consolidada (P1–P6; tecla A, fora da sequência principal)');
out.push('');
out.push('| Slide | Chave | Reaproveita | Origem | Título | Conteúdo |');
out.push('|---|---|---|---|---|---|');
for (const s of plan.PENDING) out.push(`| ${s.num.toUpperCase()} | ${s.key} | ${s.alias} | ${s.from.join(' + ')} | ${s.title} | ${s.purpose} |`);
out.push('');
condensed(plan.SHORT, {
  heading: 'Versão de defesa de 15 min (`?version=15min`)',
  address: 'Endereço `?version=15min#slide-01` (era o padrão até a versão consolidada). Revisão de síntese: 18 slides, 12 min 30 s planejados. Origem: slide da revisão anterior de 19 slides (fNN) ou módulo da versão de 20 min (dNN) em que o slide se baseia.',
  target: plan.SHORT_TARGET_MIN,
  originLabel: 'Origem',
});
out.push('### Material suplementar da versão de 15 min (tecla A; fora do tempo)');
out.push('');
out.push('| Slide | Chave | Reaproveita | Título | Conteúdo |');
out.push('|---|---|---|---|---|');
for (const s of plan.SUPPLEMENT) out.push(`| ${s.num.toUpperCase()} | ${s.key} | ${s.alias || 'módulo próprio'} | ${s.title} | ${s.purpose} |`);
out.push('');
condensed(plan.DEFENSE, {
  heading: 'Versão de defesa de 20 min (`?version=20min`)',
  address: 'Endereço `?version=20min#slide-01`; preservada na tag `v2.0-defesa-20min`.',
  target: plan.DEFENSE_TARGET_MIN,
  originLabel: 'Origem (versão completa)',
});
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
out.push('## Apêndice das versões de 20 min e completa (fora do tempo principal; tecla A)');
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
console.log(`documentation/presentation-plan.md: definitiva ${plan.DEFINITIVE.length} + ${plan.SUPPLEMENT.length + plan.ARCHIVE.length}; 15 min ${plan.SHORT.length} + ${plan.SUPPLEMENT.length}; consolidada ${plan.FINAL.length} + ${plan.PENDING.length}; 20 min ${plan.DEFENSE.length}; completa ${plan.MAIN.length} + ${plan.APPENDIX.length}; lab ${plan.LAB.length}`);
if (missing.length) {
  console.error(`Evidências não encontradas: ${missing.join(', ')}`);
  process.exit(1);
}
