/**
 * Exporta PDFs (uma página 1920 × 1080 por slide/estado) a partir do modo de impressão.
 *
 *   node scripts/export-pdf.js                 todos os conjuntos abaixo, a partir de dist/ (file://)
 *   node scripts/export-pdf.js preview plan    apenas os conjuntos indicados
 *   node scripts/export-pdf.js --target dev    usa o servidor de desenvolvimento
 *   node scripts/export-pdf.js --out <pasta>   grava os PDFs em outra pasta (padrão: exports/)
 *
 * Conjuntos (saída em exports/):
 *   apresentacao-definitiva                       apresentação definitiva de defesa (padrão): 14 slides, uma página por slide
 *   apresentacao-definitiva-com-suplementares     os 14 slides seguidos do material suplementar A01–A50
 *   apresentacao-consolidada                      versão consolidada (?version=consolidada): 18 slides, uma página por slide
 *   apresentacao-consolidada-com-suplementares    os 18 slides seguidos de A01–A28 e dos conteúdos a definir P1–P6
 *   apresentacao-defesa-15min                     defesa de 15 minutos (?version=15min): 18 slides, uma página por slide
 *   apresentacao-defesa-15min-com-suplementares   os 18 slides seguidos do material suplementar A01–A28
 *   apresentacao-defesa-20min                     defesa de 20 minutos (?version=20min): 19 slides
 *   apresentacao-completa                         versão completa (?version=complete): 24 slides, 37 páginas
 *   apresentacao-suplementares                    apêndice A1–A11 das versões de 20 min e completa (uma página por estado)
 *   planejamento                os 24 principais da versão completa, com marcação de status
 *   apendice-planejamento       apêndice completo, inclusive pendentes
 *   previa-etapa1               capa + três protótipos do laboratório visual
 *
 * Comparadores saem lado a lado; slides com estados exclusivos (p. ex., Protótipo B)
 * geram uma página por estado. Pré-requisito: `npm run build`.
 */
import { mkdirSync, statSync } from 'node:fs';
import { resolve } from 'node:path';
import { launch } from './lib/browser.js';
import { openTarget, ROOT } from './lib/target.js';

const SETS = {
  'apresentacao-definitiva': 'main',
  'apresentacao-definitiva-com-suplementares': 'full',
  'apresentacao-consolidada': 'main&version=consolidada',
  'apresentacao-consolidada-com-suplementares': 'full&version=consolidada',
  'apresentacao-defesa-15min': 'main&version=15min',
  'apresentacao-defesa-15min-com-suplementares': 'full&version=15min',
  'apresentacao-defesa-20min': 'main&version=20min',
  'apresentacao-completa': 'main&version=complete',
  'apresentacao-suplementares': 'appendix&version=20min',
  planejamento: 'plan&version=complete',
  'apendice-planejamento': 'appendix&all=1',
  'previa-etapa1': 'preview',
};

const args = process.argv.slice(2);
const ti = args.indexOf('--target');
const target = ti >= 0 ? args[ti + 1] : 'file';
const oi = args.indexOf('--out');
const wanted = args.filter((a, i) => !a.startsWith('--') && !(ti >= 0 && i === ti + 1) && !(oi >= 0 && i === oi + 1));
const names = wanted.length ? wanted.map((w) => Object.keys(SETS).find((k) => k === w || SETS[k] === w) || w) : Object.keys(SETS);

// --out <pasta>: grava em outra pasta (p. ex., para comparar com os PDFs já exportados sem sobrescrevê-los)
const outDir = oi >= 0 ? resolve(args[oi + 1]) : resolve(ROOT, 'exports');
mkdirSync(outDir, { recursive: true });

const t = await openTarget(target);
const browser = await launch();
const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errors = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));

let failed = 0;
for (const name of names) {
  const q = SETS[name];
  if (!q) {
    console.log(`  ? conjunto desconhecido: ${name}`);
    failed++;
    continue;
  }
  await page.goto('about:blank');
  await page.goto(t.url(`?print=${q}`), { waitUntil: 'load' });
  await page.waitForFunction(() => document.documentElement.dataset.printReady, null, { timeout: 60000 });
  const ready = Number(await page.evaluate(() => document.documentElement.dataset.printReady));
  const pages = await page.evaluate(() => document.querySelectorAll('.print__page:not(.print__empty)').length);
  if (name === 'apresentacao-suplementares' && ready === 0) {
    console.log(`  – ${name}: nenhum slide pronto; PDF não gerado (use apendice-planejamento)`);
    continue;
  }
  await page.emulateMedia({ media: 'print' });
  const file = resolve(outDir, `${name}.pdf`);
  await page.pdf({ path: file, width: '1920px', height: '1080px', printBackground: true, preferCSSPageSize: true, margin: { top: 0, right: 0, bottom: 0, left: 0 } });
  await page.emulateMedia({ media: 'screen' });
  console.log(`  ✓ ${name}.pdf · ${pages} página(s), ${(statSync(file).size / 1024 / 1024).toFixed(1)} MB`);
}

await browser.close();
await t.close();
if (errors.length) {
  console.log(`Erros na página:\n  ${errors.join('\n  ')}`);
  failed++;
}
process.exit(failed ? 1 : 0);
