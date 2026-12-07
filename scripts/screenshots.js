/**
 * Capturas de tela para revisão visual (não fazem parte da apresentação).
 *
 *   node scripts/screenshots.js                 dist/ via file://, 1920×1080, 1366×768 e 2560×1440
 *   node scripts/screenshots.js --target dev    servidor de desenvolvimento
 *   node scripts/screenshots.js --all           inclui todos os slides pendentes e o apêndice
 *
 * Saída: exports/screenshots/<largura>/<slide>.png (defesa de 15 minutos, ?version=15min, 18 slides e suplementares A01–A28),
 *        exports/screenshots/20min/<largura>/<slide>.png (defesa de 20 minutos, ?version=20min),
 *        exports/screenshots/completa/<largura>/<slide>[-passoN].png (versão completa, ?version=complete),
 *        exports/screenshots/consolidada/<largura>/<slide>.png (versão consolidada, ?version=consolidada) e
 *        exports/screenshots/definitiva/<largura>/<slide>.png (apresentação definitiva, endereço padrão)
 * Slides com passos: captura cada passo (estado inicial → final). Inclui o percurso em imagens
 * (slide-c1…) e o índice do material suplementar (tecla A) aberto a partir do último slide e dentro do A5.
 */
import { mkdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { launch } from './lib/browser.js';
import { openTarget, ROOT } from './lib/target.js';

const args = process.argv.slice(2);
const ti = args.indexOf('--target');
const target = ti >= 0 ? args[ti + 1] : 'file';
const includeAll = args.includes('--all');

const VIEWPORTS = [
  [1920, 1080],
  [1366, 768],
  [2560, 1440],
];

const t = await openTarget(target);
const browser = await launch();
const out = resolve(ROOT, 'exports', 'screenshots');
rmSync(out, { recursive: true, force: true });
let n = 0;
const errors = [];

const VERSIONS = [
  ['?version=15min', ''],
  ['?version=20min', '20min'],
  ['?version=complete', 'completa'],
  ['?version=consolidada', 'consolidada'],
  ['', 'definitiva'],
];

for (const [query, sub] of VERSIONS)
for (const [w, hgt] of VIEWPORTS) {
  const dir = resolve(out, sub, String(w));
  mkdirSync(dir, { recursive: true });
  const ctx = await browser.newContext({ viewport: { width: w, height: hgt } });
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errors.push(e.message));
  await p.goto(t.url(`${query}#slide-01`), { waitUntil: 'load' });
  await p.waitForFunction(() => window.__deck && document.fonts.status === 'loaded');
  // lista de slides a capturar, lida do próprio registro
  const list = await p.evaluate((all) => {
    const st = window.__deck;
    st.go('contingency', 999, 0);
    const cn = st.state.index + 1;
    st.go('appendix', 999, 0);
    const an = st.state.index + 1;
    st.go('main', 999, 0);
    const tracks = { main: st.state.index + 1, appendix: an, lab: 3, contingency: cn };
    const res = [];
    for (const [track, count] of Object.entries(tracks)) {
      for (let i = 0; i < count; i++) {
        st.go(track, i, 0);
        const s = st.state;
        const status = document.querySelector('.stage .slide')?.dataset.status;
        if (all || status !== 'pending' || (track === 'main' && i < 3)) res.push({ track, index: i, total: s.total, hash: location.hash.slice(1) });
      }
    }
    return res;
  }, includeAll);
  for (const s of list) {
    for (let step = 0; step <= s.total; step++) {
      await p.evaluate(([tr, i, st]) => window.__deck.go(tr, i, st), [s.track, s.index, step]);
      await p.evaluate(() => Promise.all([...document.querySelectorAll('.stage img')].map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r))))));
      await p.waitForTimeout(s.total ? 250 : 120);
      await p.screenshot({ path: resolve(dir, `${s.hash}${s.total ? `-passo${step}` : ''}.png`) });
      n++;
    }
  }
  // índice do material suplementar (tecla A)
  const lastMain = await p.evaluate(() => {
    window.__deck.go('main', 999, 0);
    return window.__deck.state.index;
  });
  for (const [track, index, name] of [
    ['main', lastMain, `indice-a-partir-do-${lastMain + 1}`],
    ['appendix', 4, 'indice-dentro-do-a5'],
  ]) {
    await p.evaluate(([tr, i]) => window.__deck.go(tr, i, 0), [track, index]);
    await p.keyboard.press('a');
    await p.waitForTimeout(250);
    await p.screenshot({ path: resolve(dir, `${name}.png`) });
    await p.keyboard.press('Escape');
    n++;
  }
  await ctx.close();
}
await browser.close();
await t.close();
console.log(`${n} capturas em exports/screenshots/${errors.length ? `\nErros: ${errors.join(' | ')}` : ''}`);
process.exit(errors.length ? 1 : 0);
