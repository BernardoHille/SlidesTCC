/**
 * Testes automatizados da apresentação (navegador real, sem downloads).
 *
 *   node scripts/test-deck.js                 file:// (dist), vite preview e, se existir, o arquivo único
 *   node scripts/test-deck.js --target file,standalone
 *   node scripts/test-deck.js --target file   apenas file://
 *   node scripts/test-deck.js --target preview
 *   node scripts/test-deck.js --target dev    servidor de desenvolvimento em :5173
 *   node scripts/test-deck.js --target file --suite definitiva   só o conjunto da apresentação definitiva
 *
 * Cinco conjuntos por alvo: a versão completa (?version=complete, 24 slides; verificações das etapas
 * anteriores), a defesa de 15 minutos (?version=15min, 18 slides e suplementares A01–A28), a defesa de
 * 20 minutos (?version=20min, 19 slides; Etapa 6.1), a versão consolidada (?version=consolidada; 18 slides
 * de src/final/, suplementares A01–A28 e conteúdos a definir P1–P6) e a apresentação definitiva (padrão,
 * sem parâmetro ou ?version=definitiva; 16 slides de src/definitive/, suplementares A01–A50).
 * Pré-requisito para file/preview: `npm run build`.
 * Resultado: tabela no terminal e logs/test-report.json. Código de saída 1 se algo falhar.
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';
import jsQR from 'jsqr';
import { PNG } from 'pngjs';
import { launch } from './lib/browser.js';
import { openTarget, ROOT } from './lib/target.js';

/**
 * Referências citadas em um conjunto de textos: pela forma exata da citação ou, na falta dela, por autor e
 * ano próximos. O critério aproximado não vale para uma referência que divide autor e ano com outra citada
 * de forma exata (ex.: "Wang, Y. et al., 2024" não conta como citação das outras duas Wang, 2024).
 */
function citedRefs(REFS, texts) {
  const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const sig = (r) => `${r.authorsShort.split(/[ ;,]/)[0]}|${r.yearLabel}`;
  const exact = new Set(REFS.filter((r) => texts.some((x) => x.includes(r.cite))).map((r) => r.key));
  const exactSigs = new Set(REFS.filter((r) => exact.has(r.key)).map(sig));
  return REFS.filter((r) => {
    if (exact.has(r.key)) return true;
    if (exactSigs.has(sig(r))) return false;
    const re = new RegExp(`${esc(r.authorsShort.split(/[ ;,]/)[0])}[^()\\d]{0,40}?\\(?${esc(r.yearLabel)}`, 'u');
    return texts.some((x) => re.test(x));
  }).map((r) => r.key);
}

const args = process.argv.slice(2);
const ti = args.indexOf('--target');
// --suite completa|15min|20min|consolidada|definitiva: só um conjunto (verificação rápida durante o desenvolvimento)
const si = args.indexOf('--suite');
const suite = si >= 0 ? args[si + 1] : null;
const targets = ti >= 0 ? args[ti + 1].split(',') : ['file', 'preview', ...(existsSync(resolve(ROOT, 'dist-standalone', 'defesa-tcc.html')) ? ['standalone'] : [])];

const results = [];
const aborted = [];
function record(target, group, name, ok, detail = '') {
  results.push({ target, group, name, ok: !!ok, detail: String(detail) });
  const mark = ok ? 'ok  ' : 'FALHA';
  console.log(`  [${mark}] ${group} · ${name}${detail ? ` — ${detail}` : ''}`);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const RD = JSON.parse(readFileSync(resolve(ROOT, 'data/research-data.json'), 'utf8'));
const rdv = (sec, id) => RD.sections[sec].items.find((i) => i.id === id).value;
const OFFICIAL = { q: rdv('pesquisa', 'pergunta'), g: rdv('pesquisa', 'objetivo-geral') };
const state = (p) => p.evaluate(() => window.__deck.state);
// estados exclusivos de A1–A11 (trilho de estados; cada um impresso em uma página)
const APX_STATES = [6, 2, 2, 2, 4, 5, 3, 2, 2, 2, 3];
const hash = (p) => p.evaluate(() => location.hash);

/** Página nova com coleta de erros e bloqueio de rede externa. */
async function newPage(ctx, errs) {
  const p = await ctx.newPage();
  p.on('console', (m) => m.type() === 'error' && errs.push(`console: ${m.text()}`));
  p.on('pageerror', (e) => errs.push(`pageerror: ${e.message}`));
  p.on('requestfailed', (r) => {
    const why = r.failure()?.errorText || '';
    // ERR_ABORTED = pré-carregamento cancelado pela navegação seguinte do próprio teste (não é arquivo ausente)
    if (/ERR_ABORTED/.test(why)) aborted.push(r.url());
    else errs.push(`requestfailed (${why}): ${r.url()}`);
  });
  return p;
}

async function newContext(browser, external, opts = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1920, height: 1080 }, ...opts });
  // offline: qualquer requisição que não seja file:// ou localhost é bloqueada e registrada
  await ctx.route('**/*', (route) => {
    const u = route.request().url();
    if (/^(file:|data:|blob:|about:)/.test(u) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(u)) return route.continue();
    external.push(u);
    return route.abort();
  });
  return ctx;
}

async function load(p, url) {
  await p.goto('about:blank');
  await p.goto(url, { waitUntil: 'load' });
  await p.waitForFunction(() => window.__deck && document.fonts.status === 'loaded');
}

/** Alvo apontando para uma versão: acrescenta version=<v> a todo endereço (sem v, endereço padrão). */
function withVersion(t0, v) {
  if (!v) return t0;
  return { ...t0, url: (suffix = '') => t0.url(suffix.startsWith('?') ? `?version=${v}&${suffix.slice(1)}` : `?version=${v}${suffix}`) };
}
/** Alvo apontando para a versão completa: acrescenta version=complete a todo endereço. */
function completeVersion(t0) {
  return withVersion(t0, 'complete');
}

async function runTarget(browser, kind) {
  console.log(`\n== Alvo: ${kind} · versão completa ==`);
  aborted.splice(0); // cancelamentos de conjuntos anteriores (outro alvo) não contam aqui
  const t = completeVersion(await openTarget(kind));
  const R = (g, n, ok, d) => record(kind, g, n, ok, d);
  const external = [];
  const errs = [];
  const ctx = await newContext(browser, external);
  const p = await newPage(ctx, errs);

  try {
    // ---------- carregamento ----------
    const t0 = Date.now();
    await load(p, t.url('#slide-01'));
    R('carregamento', 'tempo até a apresentação pronta (fontes carregadas)', true, `${Date.now() - t0} ms`);
    const fonts = await p.evaluate(() => ({
      geist: document.fonts.check('500 20px "Geist"'),
      news: document.fonts.check('400 40px "Newsreader"'),
      newsItalic: document.fonts.check('italic 400 40px "Newsreader"'),
      loaded: [...document.fonts].filter((f) => f.status === 'loaded').map((f) => `${f.family} ${f.style}`),
    }));
    R('carregamento', 'fontes locais (Geist, Newsreader, Newsreader itálico)', fonts.geist && fonts.news && fonts.newsItalic && fonts.loaded.length >= 3, fonts.loaded.join(', '));
    const imgs = await p.evaluate(async () => {
      const list = [...document.querySelectorAll('.stage img')];
      await Promise.all(list.map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
      return list.map((i) => ({ src: i.getAttribute('src'), ok: i.naturalWidth > 0 }));
    });
    R('carregamento', 'imagens da capa carregadas', imgs.length > 0 && imgs.every((i) => i.ok), `${imgs.filter((i) => i.ok).length}/${imgs.length}`);
    const st0 = await state(p);
    R('carregamento', 'abre na capa (#slide-01)', st0.track === 'main' && st0.index === 0);

    // ---------- navegação ----------
    // a capa não tem passos; o slide 02 tem 2 (→ · PgDn · Espaço avançam passo e depois slide)
    await p.keyboard.press('ArrowRight');
    let ns = await state(p);
    R('navegação', '→ avança', (await hash(p)) === '#slide-02' && ns.step === 0, `${await hash(p)} passo ${ns.step}`);
    await p.keyboard.press('PageDown');
    ns = await state(p);
    R('navegação', 'PgDn avança (passo 1 do slide 02)', (await hash(p)) === '#slide-02' && ns.step === 1);
    await p.keyboard.press(' ');
    ns = await state(p);
    R('navegação', 'Espaço avança (passo 2 do slide 02)', (await hash(p)) === '#slide-02' && ns.step === 2);
    await p.keyboard.press('ArrowRight');
    ns = await state(p);
    R('navegação', '→ no último passo avança ao slide 03 (passo 0)', (await hash(p)) === '#slide-03' && ns.step === 0);
    await p.keyboard.press('ArrowLeft');
    ns = await state(p);
    R('navegação', '← volta ao slide 02 no estado final', (await hash(p)) === '#slide-02' && ns.step === 2);
    await p.keyboard.press('PageUp');
    ns = await state(p);
    R('navegação', 'PgUp volta um passo', (await hash(p)) === '#slide-02' && ns.step === 1);
    await p.keyboard.press('End');
    R('navegação', 'End → último slide (24)', (await hash(p)) === '#slide-24');
    await p.keyboard.press('Home');
    R('navegação', 'Home → capa', (await hash(p)) === '#slide-01');
    await p.keyboard.press('1');
    await p.keyboard.press('2');
    await p.keyboard.press('Enter');
    R('navegação', 'número + Enter (12)', (await hash(p)) === '#slide-12');
    await p.evaluate(() => (location.hash = '#slide-07'));
    await sleep(100);
    R('navegação', 'mudança de hash (#slide-07)', (await state(p)).index === 6);
    await load(p, t.url('#slide-a3'));
    const sa = await state(p);
    R('navegação', 'carga direta por hash do apêndice (#slide-a3)', sa.track === 'appendix' && sa.index === 2);

    // ---------- Etapa 5: índice do material suplementar (tecla A) ----------
    await load(p, t.url('#slide-05'));
    await p.keyboard.press('a');
    const idx1 = await p.evaluate(() => ({ open: !document.querySelector('.apxi').hidden, items: document.querySelectorAll('.apxi__item').length, hash: location.hash, focus: document.activeElement?.textContent || '' }));
    R('apêndice', 'A abre o índice (A1–A11, percurso em imagens e as versões definitiva, consolidada, de 15 e de 20 min) sem sair do slide 05', idx1.open && idx1.items === 16 && idx1.hash === '#slide-05' && /^A1/.test(idx1.focus), JSON.stringify(idx1));
    await p.keyboard.press('Enter');
    R('apêndice', 'Enter abre A1', (await hash(p)) === '#slide-a1');
    await p.keyboard.press('ArrowRight');
    await p.keyboard.press('a');
    const idx2 = await p.evaluate(() => ({ items: document.querySelectorAll('.apxi__item').length, focus: document.activeElement?.textContent || '' }));
    await p.keyboard.press('Enter');
    const back05 = await state(p);
    R('apêndice', 'dentro do apêndice, A + Enter volta ao ponto de saída (05, estado final)', idx2.items === 17 && /Voltar ao slide 05/.test(idx2.focus) && back05.track === 'main' && back05.index === 4 && back05.step === back05.total, JSON.stringify({ ...idx2, back05 }));
    await load(p, t.url('#slide-24'));
    for (const k of ['a', '1', '1', 'Enter']) await p.keyboard.press(k);
    const a11 = await hash(p);
    await p.keyboard.press('a');
    await p.keyboard.press('Escape');
    const escKeeps = (await hash(p)) === '#slide-a11' && (await p.evaluate(() => document.querySelector('.apxi').hidden));
    await p.keyboard.press('a');
    await p.keyboard.press('Enter');
    R('apêndice', 'seleção direta (A, 1, 1, Enter → A11); Esc fecha o índice; A + Enter volta ao 24', a11 === '#slide-a11' && escKeeps && (await hash(p)) === '#slide-24', a11);
    await load(p, t.url('#slide-a3'));
    await p.keyboard.press('a');
    await p.keyboard.press('Enter');
    R('apêndice', 'aberto direto num endereço do apêndice, o retorno vai ao slide 24', (await hash(p)) === '#slide-24');

    // ---------- Etapa 5: fim da trilha principal ----------
    await load(p, t.url('#slide-24'));
    for (const k of ['ArrowRight', 'PageDown', ' ']) await p.keyboard.press(k);
    const endMain = await p.evaluate(() => ({ hash: location.hash, toast: !document.querySelector('.toast').hidden }));
    R('navegação', '→, PgDn e Espaço no slide 24 não entram no apêndice nem mostram aviso', endMain.hash === '#slide-24' && !endMain.toast, JSON.stringify(endMain));

    // ---------- Etapa 5: percurso em imagens (tecla C) ----------
    await p.keyboard.press('c');
    const c1 = await state(p);
    const ROUTE = [69, 70, 71, 72, 73, 84, 85, 75, 76, 77, 79, 68, 80, 96, 81, 78, 74, 82, 83];
    const routeItems = [];
    for (let i = 0; i < 30; i++) {
      await p.evaluate((k) => window.__deck.go('contingency', k, 0), i);
      await p.waitForFunction(() => [...document.querySelectorAll('.stage .cr__frame img')].every((im) => im.complete));
      const r = await p.evaluate(() => {
        const img = document.querySelector('.stage .cr__frame img');
        const cap = document.querySelector('.stage .cr__cap')?.textContent || '';
        return {
          index: window.__deck.state.index,
          video: !!document.querySelector('.stage .cr--video'),
          n: Number((cap.match(/^Figura (\d+) –/) || [])[1]),
          source: /^Fonte:/.test(document.querySelector('.stage .cr__src')?.textContent || ''),
          noZoom: img ? parseFloat(img.style.width) <= img.naturalWidth && img.getBoundingClientRect().width <= img.naturalWidth + 0.5 : true,
          loaded: img ? img.naturalWidth > 0 : true,
        };
      });
      if (r.index !== i) break; // go() limita ao último registro
      routeItems.push(r);
    }
    const routeFigs = routeItems.filter((x) => !x.video).map((x) => x.n);
    R('percurso', `C abre o percurso: ${routeFigs.length} registros do TCC na ordem do roteiro, com legenda e fonte, sem ampliação`, c1.track === 'contingency' && c1.index === 0 && routeFigs.join() === ROUTE.join() && routeItems.every((x) => x.video || (x.source && x.noZoom && x.loaded)), routeFigs.join(','));
    await p.keyboard.press('End');
    await p.keyboard.press('ArrowRight');
    const cEnd = await p.evaluate(() => ({ track: window.__deck.state.track, toast: !document.querySelector('.toast').hidden }));
    await p.keyboard.press('Escape');
    const cBack = await hash(p);
    await load(p, t.url('#slide-a5'));
    await p.keyboard.press('c');
    const fromA5 = (await state(p)).track;
    await p.keyboard.press('c');
    R('percurso', 'último registro sem aviso; Esc volta ao 24; C a partir do A5 volta ao A5', cEnd.track === 'contingency' && !cEnd.toast && cBack === '#slide-24' && fromA5 === 'contingency' && (await hash(p)) === '#slide-a5', JSON.stringify({ cEnd, cBack, fromA5 }));
    await load(p, t.url('#slide-24'));
    await p.keyboard.press('a');
    await p.keyboard.press('c');
    const viaIndex = (await state(p)).track;
    await p.keyboard.press('c');
    R('percurso', 'o índice (A) dá acesso ao percurso; C volta ao 24', viaIndex === 'contingency' && (await hash(p)) === '#slide-24');

    // ---------- Etapa 5: laboratório fora da versão de defesa ----------
    await p.keyboard.press('l');
    const noLab = (await state(p)).track === 'main';
    const helpLab = await p.evaluate(() => /Laboratório/.test(document.querySelector('.help').textContent));
    await load(p, t.url('#lab-a'));
    const labHash = await state(p);
    await p.keyboard.press('g');
    const ovTabs = await p.evaluate(() => [...document.querySelectorAll('.overview__tabs button')].map((b) => b.dataset.track));
    await p.keyboard.press('Escape');
    R('laboratório', 'versão de defesa: L, #lab-a, aba da visão geral e linha de ajuda desativados', noLab && !helpLab && labHash.track === 'main' && labHash.index === 0 && ovTabs.join() === 'main,appendix', JSON.stringify({ noLab, helpLab, labHash, ovTabs }));
    await load(p, t.url('?lab#lab-a'));
    R('laboratório', 'com ?lab, o laboratório continua acessível para conferência', (await state(p)).track === 'lab');

    // ---------- Etapa 5: detalhe sincronizado do A5 a 1366 × 768 ----------
    await p.setViewportSize({ width: 1366, height: 768 });
    await load(p, t.url('#slide-a5'));
    await p.keyboard.press('ArrowRight');
    await sleep(400);
    const w0 = await p.evaluate(() => document.querySelector('.stage .a5').dataset.win);
    const ov4 = (await p.$$('.stage .a5__ov'))[3];
    const bx = await ov4.boundingBox();
    await p.mouse.move(bx.x + bx.width * 0.75, bx.y + bx.height * 0.6);
    await p.mouse.down();
    await p.mouse.move(bx.x + bx.width * 0.8, bx.y + bx.height * 0.7);
    await p.mouse.up();
    const syn = await p.evaluate(() => ({ win: document.querySelector('.stage .a5').dataset.win, t: [...document.querySelectorAll('.stage .a5__det img')].map((i) => i.style.transform), l: [...document.querySelectorAll('.stage .a5__win')].map((w) => w.style.left) }));
    await p.keyboard.press('ArrowRight');
    await sleep(300);
    const synStep = (await state(p)).step;
    await p.setViewportSize({ width: 1920, height: 1080 });
    R('apêndice', 'A5 a 1366 × 768: arrastar move a janela de detalhe igualmente nas quatro vistas; as setas seguem navegando', syn.win !== w0 && syn.t.length === 4 && new Set(syn.t).size === 1 && new Set(syn.l).size === 1 && synStep === 2, JSON.stringify({ w0, win: syn.win, t: syn.t[0], step: synStep }));

    // ---------- passos ----------
    await load(p, t.url('?lab#lab-b'));
    let s = await state(p);
    R('passos', 'Protótipo B começa no passo 0 de 3', s.step === 0 && s.total === 3, `${s.step}/${s.total}`);
    await p.keyboard.press('ArrowRight');
    s = await state(p);
    const v1 = await p.evaluate(() => document.querySelector('.vsw__tabs [aria-selected="true"]')?.textContent || '');
    R('passos', '→ avança um passo (60k)', s.step === 1 && /60\.000/.test(v1), v1.trim());
    await p.keyboard.press('Shift+ArrowRight');
    s = await state(p);
    R('passos', 'Shift+→ vai ao estado final', s.step === 3 && s.index === 1);
    const irreg = await p.evaluate(() => {
      const el = document.querySelector('.labB__irreg');
      return el && el.classList.contains('is-shown') && getComputedStyle(el).opacity === '1';
    });
    R('passos', 'estado final instantâneo (Fig. 61 visível)', irreg);
    await p.keyboard.press('Shift+ArrowLeft');
    s = await state(p);
    R('passos', 'Shift+← reinicia os passos', s.step === 0 && s.index === 1);
    await p.keyboard.press('ArrowLeft');
    s = await state(p);
    R('passos', '← no passo 0 volta ao slide anterior no estado final', s.index === 0 && s.step === s.total && s.total === 4, `${s.step}/${s.total}`);

    // estados exclusivos do slide 05 (data-step-until): um estado visível por vez, trilho sincronizado
    await load(p, t.url('#slide-05'));
    const s05 = () =>
      p.evaluate(() => {
        const st = [...document.querySelectorAll('.stage .s05__state')].map((e) => e.classList.contains('is-shown') && getComputedStyle(e).opacity !== '0');
        const cur = [...document.querySelectorAll('.stage .s05__rail li')].findIndex((li) => li.classList.contains('is-current'));
        return { st: st.map(Number).join(''), cur };
      });
    let e5 = await s05();
    s = await state(p);
    R('passos', 'slide 05 abre no estado 1 de 3 (Tecnologias)', s.total === 2 && s.step === 0 && e5.st === '100' && e5.cur === 0, `${e5.st} trilho ${e5.cur}`);
    await p.keyboard.press('ArrowRight');
    await sleep(500);
    e5 = await s05();
    R('passos', 'slide 05: → mostra só o estado 2 (Etapas)', e5.st === '010' && e5.cur === 1, `${e5.st} trilho ${e5.cur}`);
    await p.keyboard.press('ArrowRight');
    await sleep(500);
    e5 = await s05();
    R('passos', 'slide 05: → mostra só o estado 3 (Representação)', e5.st === '001' && e5.cur === 2, `${e5.st} trilho ${e5.cur}`);
    await p.keyboard.press('ArrowRight');
    await p.keyboard.press('ArrowLeft');
    await sleep(100);
    e5 = await s05();
    s = await state(p);
    R('passos', 'slide 05: ao voltar do 06, estado final previsível (Representação)', s.index === 4 && s.step === 2 && e5.st === '001', `${e5.st}`);
    const anim = await p.evaluate(() => document.querySelector('.stage .s05').classList.contains('s05--animate'));
    R('passos', 'slide 05: sem animação de entrada em salto instantâneo', !anim);

    // conteúdo científico: pergunta, objetivo geral e objetivos exibidos = texto oficial do TCC
    await load(p, t.url('#slide-03'));
    const txt = await p.evaluate(() => ({
      q: document.querySelector('.stage .s03__q').textContent,
      g: document.querySelector('.stage .s03__g').textContent,
      objs: [...document.querySelectorAll('.stage .objtrack__item')].map((li) => li.dataset.objective).join(''),
    }));
    R('conteúdo', 'pergunta e objetivo geral idênticos ao TCC; quatro objetivos a–d na ordem', txt.q === OFFICIAL.q && txt.g === OFFICIAL.g && txt.objs === 'abcd', txt.objs);

    // posição de elementos SVG ainda ocultos (atenuados) = posição quando revelados
    await load(p, t.url('?lab#lab-a'));
    await p.evaluate(() => window.__deck.go('lab', 0, 1));
    const hiddenBox = await p.evaluate(() => {
      const r = document.querySelector('.labA__svg > g[data-step="3"]').getBoundingClientRect();
      return [r.x, r.y];
    });
    await p.evaluate(() => window.__deck.go('lab', 0, 4));
    const shownBox = await p.evaluate(() => {
      const r = document.querySelector('.labA__svg > g[data-step="3"]').getBoundingClientRect();
      return [r.x, r.y];
    });
    R('passos', 'ilustração SVG atenuada fica na mesma posição antes e depois de revelada', Math.abs(hiddenBox[0] - shownBox[0]) < 2 && Math.abs(hiddenBox[1] - shownBox[1]) < 2, `oculta (${hiddenBox.map(Math.round)}) · revelada (${shownBox.map(Math.round)})`);

    // ---------- sobreposições ----------
    await load(p, t.url('#slide-03'));
    await p.keyboard.press('g');
    const ovOpen = await p.evaluate(() => !document.querySelector('.overview').hidden);
    const thumbs = await p.evaluate(() => document.querySelectorAll('.overview__thumb').length);
    await p.keyboard.press('Escape');
    const ovClosed = await p.evaluate(() => document.querySelector('.overview').hidden);
    R('sobreposições', 'G abre visão geral; Esc fecha', ovOpen && ovClosed, `${thumbs} miniaturas`);
    await p.keyboard.press('b');
    const bOn = await p.evaluate(() => !document.querySelector('.blackout').hidden);
    await p.keyboard.press('b');
    const bOff = await p.evaluate(() => document.querySelector('.blackout').hidden);
    R('sobreposições', 'B liga/desliga tela preta', bOn && bOff);
    await p.keyboard.press('?');
    const hOn = await p.evaluate(() => !document.querySelector('.help').hidden);
    await p.keyboard.press('Escape');
    const hOff = await p.evaluate(() => document.querySelector('.help').hidden);
    R('sobreposições', '? abre atalhos; Esc fecha', hOn && hOff);

    // ---------- interatividade dos componentes ----------
    await load(p, t.url('?lab#lab-b'));
    await p.focus('.cmp__handle');
    const before = await p.evaluate(() => Number(document.querySelector('.cmp__handle').getAttribute('aria-valuenow')));
    await p.keyboard.press('ArrowRight');
    const after = await p.evaluate(() => Number(document.querySelector('.cmp__handle').getAttribute('aria-valuenow')));
    s = await state(p);
    R('componentes', 'cortina com foco consome → (não troca de passo)', after > before && s.step === 0, `${before} → ${after}`);
    await p.keyboard.press('PageDown');
    s = await state(p);
    R('componentes', 'PgDn navega mesmo com a cortina focada', s.step === 1);
    await p.evaluate(() => document.activeElement && document.activeElement.blur());
    const box = await p.locator('.cmp__slider').boundingBox();
    await p.mouse.click(box.x + box.width * 0.25, box.y + box.height * 0.5);
    const posPtr = await p.evaluate(() => Number(document.querySelector('.cmp__handle').getAttribute('aria-valuenow')));
    const focusAfterPtr = await p.evaluate(() => document.activeElement === document.body);
    R('componentes', 'ponteiro move a cortina sem tomar o foco', Math.abs(posPtr - 25) <= 2 && focusAfterPtr, `posição ${posPtr}%`);
    await p.keyboard.press('ArrowRight');
    R('componentes', '→ volta a navegar após uso com ponteiro', (await state(p)).step === 2);
    await p.click('.cmp__toolbar button:nth-child(2)');
    await sleep(120);
    const side = await p.evaluate(() => document.querySelector('.cmp').dataset.mode === 'side' && document.activeElement === document.body);
    R('componentes', 'alternar para "lado a lado" (sem reter foco)', side);
    await p.click('.labB__sets button:nth-child(2)');
    const fig59 = await p.evaluate(() => document.querySelector('.labB__caption').textContent.startsWith('Figura 59'));
    R('componentes', 'troca de figura (Fig. 59)', fig59);
    await load(p, t.url('?lab#lab-c'));
    const sideOnly = await p.evaluate(() => !document.querySelector('.labC .cmp__handle') && !!document.querySelector('.labC__pair'));
    R('componentes', 'Protótipo C sem cortina (pontos de vista diferentes)', sideOnly);

    // ---------- Etapa 3 (slides 07–17): estados exclusivos, botões e cortina sem saltos ----------
    await load(p, t.url('#slide-14'));
    const sx = (cls) =>
      p.evaluate((c) => {
        const st = [...document.querySelectorAll(`.stage .${c}__state`)].map((e) => e.classList.contains('is-shown') && getComputedStyle(e).opacity !== '0');
        const cur = [...document.querySelectorAll('.stage .srail li')].findIndex((li) => li.classList.contains('is-current'));
        return { st: st.map(Number).join(''), cur };
      }, cls);
    let e14 = await sx('s14');
    R('etapa 3', 'slide 14 abre só no estado 1 (Visita e orientação), trilho no 1', e14.st === '10' && e14.cur === 0, `${e14.st} trilho ${e14.cur}`);
    await p.keyboard.press('ArrowRight');
    await sleep(500);
    e14 = await sx('s14');
    R('etapa 3', 'slide 14: → mostra só o estado 2 (Seleção e inspeção)', e14.st === '01' && e14.cur === 1, `${e14.st} trilho ${e14.cur}`);

    await load(p, t.url('#slide-11'));
    await p.click('.stage .s11__sets button:nth-child(3)');
    await sleep(80);
    const sel = await p.evaluate(() => ({
      pressed: document.querySelector('.stage .s11__sets button:nth-child(3)').getAttribute('aria-pressed'),
      body: document.activeElement === document.body,
    }));
    R('etapa 3', 'slide 11: escolha de enquadramento por clique, sem reter o foco', sel.pressed === 'true' && sel.body, JSON.stringify(sel));
    await p.keyboard.press('ArrowRight');
    s = await state(p);
    R('etapa 3', 'slide 11: → após o clique avança um passo do deck (sem salto)', (await hash(p)) === '#slide-11' && s.step === 1, `passo ${s.step}`);
    await p.click('.stage .pair__modes button[data-id="slider"]');
    await sleep(80);
    const mode = await p.evaluate(() => document.querySelector('.stage .pair').dataset.mode);
    await p.focus('.stage .pair__handle');
    const hv0 = await p.evaluate(() => Number(document.querySelector('.stage .pair__handle').getAttribute('aria-valuenow')));
    await p.keyboard.press('ArrowRight');
    const hv1 = await p.evaluate(() => Number(document.querySelector('.stage .pair__handle').getAttribute('aria-valuenow')));
    s = await state(p);
    R('etapa 3', 'slide 11: cortina (enquadramento compatível) consome → com o puxador focado', mode === 'slider' && hv1 > hv0 && s.step === 1, `${mode}; ${hv0} → ${hv1}; passo ${s.step}`);
    await p.keyboard.press('PageDown');
    s = await state(p);
    R('etapa 3', 'slide 11: PgDn navega mesmo com o puxador focado', s.step === 2, `passo ${s.step}`);

    await load(p, t.url('#slide-17'));
    await p.keyboard.press('ArrowRight');
    await sleep(400);
    const q14 = await p.evaluate(() => {
      const li = [...document.querySelectorAll('.stage .s17__reqs li')];
      const txt = document.querySelector('.stage .s17').textContent;
      return {
        n: li.length,
        ok: li.filter((x) => x.classList.contains('is-ok')).length,
        part: li.filter((x) => x.classList.contains('is-partial')).map((x) => x.querySelector('.s17__rn').textContent).join(','),
        labels: li.every((x) => /Atendido|Parcial/.test(x.textContent)),
        pct: /83,3|%/.test(txt),
      };
    });
    R('conteúdo', 'slide 17: 12 segmentos rotulados — 10 atendidos, parciais 2 e 8, sem porcentagem', q14.n === 12 && q14.ok === 10 && q14.part === '2,8' && q14.labels && !q14.pct, JSON.stringify(q14));
    await load(p, t.url('#slide-16'));
    const t16 = await p.evaluate(() => document.querySelector('.stage .s16').textContent);
    R('conteúdo', 'slide 16: 29 dias como intervalo entre marcos; tempos não recuperados declarados', /29 dias/.test(t16) && /não horas de trabalho/.test(t16) && /Indeterminadas no TCC \(não estimadas aqui\)/.test(t16));

    // ---------- Etapa 4 (slides 18–23): estados, conteúdo verificável e restrições de linguagem ----------
    for (const [n, cls] of [
      ['18', 's18'],
      ['19', 's19'],
      ['23', 's23'],
    ]) {
      await load(p, t.url(`#slide-${n}`));
      let e = await sx(cls);
      const ok0 = e.st === '10' && e.cur === 0;
      await p.keyboard.press('ArrowRight');
      await sleep(500);
      e = await sx(cls);
      R('etapa 4', `slide ${n}: abre no estado 1 e → mostra só o estado 2`, ok0 && e.st === '01' && e.cur === 1, `${e.st} trilho ${e.cur}`);
    }
    await load(p, t.url('#slide-18'));
    const t18 = await p.evaluate(() => ({ slider: !!document.querySelector('.stage .s18 .cmp__handle, .stage .s18 .pair__handle'), txt: document.querySelector('.stage .s18').textContent }));
    R('etapa 4', 'slide 18: Figuras 91 e 87 lado a lado (sem cortina), sem porcentagem de fidelidade', !t18.slider && !/%/.test(t18.txt) && /valor documental/.test(t18.txt));
    await load(p, t.url('#slide-20'));
    const t20 = await p.evaluate(() => document.querySelector('.stage .s20').textContent);
    R('etapa 4', 'slide 20: Vercel como serviço comercial, SAM 3 em ensaios, 29 dias sem economia de tempo, reprodução futura', /serviço comercial/.test(t20) && /em ensaios/.test(t20) && /29 dias não medem economia de tempo/.test(t20) && /investigações futuras/.test(t20) && !/%/.test(t20));
    await load(p, t.url('#slide-21'));
    await p.keyboard.press('Shift+ArrowRight');
    await sleep(400);
    const q17 = await p.evaluate(() => {
      const names = [...document.querySelectorAll('.stage .s21__g li')].map((li) => li.textContent.replace(/^\d+/, '').trim());
      const txt = document.querySelector('.stage .s21').textContent;
      const shown = [...document.querySelectorAll('.stage .s21 [data-step]')].every((e) => e.classList.contains('is-shown'));
      return { names, shown, grafico: /organização gráfica desta apresentação/.test(txt), naoRealizadas: /não realizadas nesta pesquisa/.test(txt), futura: /Validação futura/.test(txt) };
    });
    const Q17 = ['Definir a finalidade antes de fotografar', 'Capturar as relações entre os elementos', 'Complementar as informações com baixa definição ou ausentes da cena', 'Trabalhar com a documentação da instituição', 'Explicitar a origem de cada representação', 'Ajustar a cena às condições de consulta', 'Avaliar a correspondência com as fontes de referência', 'Registrar decisões, versões e limites'];
    R('etapa 4', 'slide 21: oito diretrizes com a formulação exata do Quadro 17, agrupamento identificado como gráfico, contextos não realizados, validação futura', q17.shown && q17.names.join('|') === Q17.join('|') && q17.grafico && q17.naoRealizadas && q17.futura, JSON.stringify({ ...q17, names: q17.names.length }));
    await load(p, t.url('#slide-03'));
    const obj03 = await p.evaluate(() => [...document.querySelectorAll('.stage .objtrack__title, .stage .objtrack__desc')].map((e) => e.textContent).join('|'));
    await load(p, t.url('#slide-22'));
    const t22 = await p.evaluate(() => ({ obj: [...document.querySelectorAll('.stage .objtrack__title, .stage .objtrack__desc')].map((e) => e.textContent).join('|'), txt: document.querySelector('.stage .s22').textContent }));
    R('etapa 4', 'slide 22: mesmos títulos e sínteses do slide 03; objetivo geral "foi alcançado"; Quadro 14 como avaliação distinta', obj03.length > 0 && t22.obj === obj03 && /foi alcançado/.test(t22.txt) && /Avaliação distinta/.test(t22.txt) && !/%/.test(t22.txt));
    await load(p, t.url('#slide-23'));
    await p.keyboard.press('ArrowRight');
    await sleep(500);
    const t23 = await p.evaluate(() => document.querySelector('.stage .s23').textContent);
    R('etapa 4', 'slide 23: pergunta integral, comparação entre técnicas em destaque e frase final da memória institucional', /Quais são as potencialidades e limitações/.test(t23) && /Comparar fotogrametria, escaneamento a laser, LiDAR, luz estruturada, NeRF e Gaussian Splatting/.test(t23) && /voltar a situar objetos, informações e processos no espaço em que foram apresentados/.test(t23));
    const lang = [];
    for (const n of ['18', '19', '20', '21', '22', '23']) {
      await load(p, t.url(`#slide-${n}`));
      await p.keyboard.press('Shift+ArrowRight');
      await sleep(200);
      const txt = await p.evaluate(() => document.querySelector('.stage .slide').textContent);
      if (/revolucion|disruptiv|transformador|potencial ilimitado/i.test(txt)) lang.push(n);
    }
    R('etapa 4', 'slides 18–23: sem "revolucionário", "disruptivo", "transformador" ou "potencial ilimitado"', lang.length === 0, lang.join(','));

    // ---------- cobertura de todos os slides: sem barras de rolagem internas / transbordo ----------
    const overflow = [];
    const CN = await p.evaluate(() => {
      window.__deck.go('contingency', 999, 0);
      return window.__deck.state.index + 1;
    });
    for (const [track, count] of [
      ['main', 24],
      ['appendix', 11],
      ['lab', 3],
      ['contingency', CN],
    ]) {
      const runs = [];
      for (let i = 0; i < count; i++) {
        runs.push([i, null]);
        if (track === 'main' && i === 4) runs.push([i, 0], [i, 1]); // estados exclusivos do slide 05
        if (track === 'main' && [8, 9, 10, 11, 12, 13, 14, 16, 17, 18, 20, 22].includes(i)) runs.push([i, 0]); // estado 1 dos slides 09–15, 17–19, 21 e 23
        if (track === 'appendix') for (let sp = 0; sp < APX_STATES[i]; sp++) runs.push([i, sp]); // todos os estados de A1–A11
      }
      for (const [i, stp] of runs) {
        if (stp == null) await p.evaluate(([tr, idx]) => window.__deck.go(tr, idx, 0, { final: true }), [track, i]);
        else await p.evaluate(([tr, idx, sp]) => window.__deck.go(tr, idx, sp), [track, i, stp]);
        await sleep(30);
        const issues = await p.evaluate(() => {
          const stage = document.querySelector('.stage');
          const sr = stage.getBoundingClientRect();
          const out = [];
          const slide = stage.querySelector('.slide');
          for (const el of slide.querySelectorAll('*')) {
            const cs = getComputedStyle(el);
            if (/(auto|scroll)/.test(cs.overflowY + cs.overflowX) && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)) out.push(`rolagem interna: ${el.className}`);
            if (cs.visibility === 'hidden' || cs.display === 'none' || el.closest('svg')) continue;
            const r = el.getBoundingClientRect();
            if (!r.width || !r.height) continue;
            if (r.right > sr.right + 2 || r.bottom > sr.bottom + 2 || r.left < sr.left - 2 || r.top < sr.top - 2) {
              // recortada por uma janela com overflow oculto (recorte .fcrop, detalhe sincronizado do A5) que está
              // inteira dentro do palco: o que excede a janela não aparece; a própria janela é verificada
              let clipped = false;
              for (let a = el.parentElement; a && a !== slide && !clipped; a = a.parentElement) {
                const ac = getComputedStyle(a);
                if (!/(hidden|clip)/.test(ac.overflowX + ac.overflowY)) continue;
                const ar = a.getBoundingClientRect();
                clipped = ar.right <= sr.right + 2 && ar.bottom <= sr.bottom + 2 && ar.left >= sr.left - 2 && ar.top >= sr.top - 2;
              }
              if (!el.closest('.slide__bleed, canvas') && !clipped) out.push(`fora do palco: ${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`);
            }
          }
          return [...new Set(out)].slice(0, 4);
        });
        const st = await state(p);
        if (issues.length) overflow.push(`${st.track}:${st.index + 1}${stp != null ? `@${stp}` : ''} ${issues.join('; ')}`);
      }
    }
    R('layout', `todos os 38 slides (estado final) + estados iniciais dos slides 05, 09–15, 17–19, 21 e 23 + os ${APX_STATES.reduce((x, y) => x + y, 0)} estados de A1–A11 + ${CN} registros do percurso: sem rolagem interna nem transbordo do palco`, overflow.length === 0, overflow.join(' | '));

    // ---------- material suplementar: trilho de estados e referências ----------
    const rails = [];
    for (let i = 0; i < 11; i++) {
      await p.evaluate((idx) => window.__deck.go('appendix', idx, 0), i);
      await sleep(30);
      rails.push(await p.evaluate(() => document.querySelectorAll('.stage .slide .srail li').length));
    }
    R('apêndice', 'A1–A11: trilho de estados com a quantidade esperada de estados', rails.join() === APX_STATES.join(), rails.join());
    // toda referência citada nos slides 01–24 e em A2–A11 (texto visível, incluindo fontes de figuras) está em A1, e vice-versa
    const REFS = JSON.parse(readFileSync(resolve(ROOT, 'data/references.json'), 'utf8')).references;
    const texts = [];
    const dashes = [];
    for (const [track, count] of [
      ['main', 24],
      ['appendix', 11],
    ]) {
      for (let i = 0; i < count; i++) {
        await p.evaluate(([tr, idx]) => window.__deck.go(tr, idx, 0, { final: true }), [track, i]);
        await sleep(20);
        const r = await p.evaluate(() => {
          const root = document.querySelector('.stage .slide');
          const attrs = [...root.querySelectorAll('[alt],[title],[aria-label],[aria-valuetext]')].flatMap((e) => ['alt', 'title', 'aria-label', 'aria-valuetext'].map((a) => e.getAttribute(a) || ''));
          return { txt: root.textContent, dash: [root.textContent, ...attrs].filter((x) => x.includes('—')).map((x) => x.slice(Math.max(0, x.indexOf('—') - 40), x.indexOf('—') + 20)) };
        });
        if (r.dash.length) dashes.push(`${track}:${i + 1} «${r.dash[0]}»`);
        if (!(track === 'appendix' && i === 0)) texts.push(r.txt); // A1 é a própria lista
      }
    }
    R('conteúdo', 'slides 01–24 e A1–A11: sem travessão (—) no texto visível nem em alt, title e aria', dashes.length === 0, dashes.slice(0, 4).join(' | '));
    await p.evaluate(() => window.__deck.go('appendix', 0, 0));
    await sleep(30);
    const a1Keys = await p.evaluate(() => [...document.querySelectorAll('.stage .a1 [data-ref]')].map((e) => e.dataset.ref));
    const cited = citedRefs(REFS, texts);
    const notInA1 = cited.filter((k) => !a1Keys.includes(k));
    const notCited = a1Keys.filter((k) => !cited.includes(k));
    R('apêndice', `A1 lista exatamente as referências citadas na apresentação (${cited.length})`, notInA1.length === 0 && notCited.length === 0 && new Set(a1Keys).size === a1Keys.length, `fora do A1: ${notInA1.join(', ') || 'nenhuma'}; sem citação: ${notCited.join(', ') || 'nenhuma'}`);

    // ---------- resoluções ----------
    const sizes = [
      [1366, 768],
      [1920, 1080],
      [2560, 1440],
      [3840, 2160],
      [1280, 1024],
      [1024, 768],
    ];
    for (const [w, hgt] of sizes) {
      await p.setViewportSize({ width: w, height: hgt });
      await load(p, t.url('?lab#lab-b'));
      const m = await p.evaluate(() => {
        const r = document.querySelector('.stage').getBoundingClientRect();
        const d = document.documentElement;
        return {
          w: r.width,
          h: r.height,
          x: r.left,
          y: r.top,
          vw: innerWidth,
          vh: innerHeight,
          scroll: d.scrollWidth > d.clientWidth || d.scrollHeight > d.clientHeight || document.body.scrollHeight > innerHeight + 1,
        };
      });
      const scale = Math.min(m.vw / 1920, m.vh / 1080);
      const fits = Math.abs(m.w - 1920 * scale) < 2 && Math.abs(m.h - 1080 * scale) < 2;
      const centered = Math.abs(m.x - (m.vw - m.w) / 2) < 2 && Math.abs(m.y - (m.vh - m.h) / 2) < 2;
      R('resoluções', `${w}×${hgt}: palco 16:9 escalado e centralizado, sem rolagem`, fits && centered && !m.scroll, `escala ${scale.toFixed(3)}, palco ${Math.round(m.w)}×${Math.round(m.h)} em (${Math.round(m.x)}, ${Math.round(m.y)})`);
    }
    await p.setViewportSize({ width: 1920, height: 1080 });

    // ---------- movimento reduzido ----------
    const rctx = await newContext(browser, external, { reducedMotion: 'reduce' });
    const rp = await newPage(rctx, errs);
    await load(rp, t.url('?lab#lab-a'));
    await rp.keyboard.press('ArrowRight');
    const dur = await rp.evaluate(() => getComputedStyle(document.querySelector('.labA [data-step="2"]')).transitionDuration);
    R('acessibilidade', 'prefers-reduced-motion: transições de passo instantâneas', dur.split(',').every((d) => parseFloat(d) === 0), dur);
    await rctx.close();

    // ---------- apresentador (duas janelas) ----------
    const deck = await newPage(ctx, errs);
    await load(deck, t.url('#slide-01'));
    const pres = await newPage(ctx, errs);
    await pres.goto(t.url('?mode=presenter'), { waitUntil: 'load' });
    let synced = false;
    try {
      await pres.waitForFunction(() => document.querySelector('.pv__status')?.classList.contains('is-ok'), null, { timeout: 6000 });
      synced = true;
    } catch {
      synced = false;
    }
    R('apresentador', 'janela do apresentador conecta à apresentação', synced);
    await pres.keyboard.press('ArrowRight');
    await sleep(400);
    R('apresentador', '→ no apresentador avança a apresentação', (await hash(deck)) === '#slide-02');
    await deck.keyboard.press('Shift+ArrowRight'); // estado final do 02
    await deck.keyboard.press('ArrowRight'); // slide 03
    await sleep(400);
    const meta = await pres.evaluate(() => document.querySelector('.pv__meta b')?.textContent || '');
    const nextMeta = await pres.evaluate(() => document.querySelector('.pv__meta--next')?.textContent || '');
    R('apresentador', 'apresentador acompanha a apresentação (atual e próximo)', meta.startsWith('03') && nextMeta.startsWith('04'), `${meta} | próximo: ${nextMeta}`);
    const notesOk = await pres.evaluate(() => document.querySelector('.pv__notes')?.textContent.length > 0);
    R('apresentador', 'notas exibidas', notesOk);
    // notas de todos os slides (versão local): sem travessão (—)
    const noteDashes = [];
    const routeNotes = [];
    let notesSeen = 0;
    const CNn = await deck.evaluate(() => {
      window.__deck.go('contingency', 999, 0);
      return window.__deck.state.index + 1;
    });
    for (const [track, count] of [
      ['main', 24],
      ['appendix', 11],
      ['contingency', CNn],
    ]) {
      for (let i = 0; i < count; i++) {
        await deck.evaluate(([tr, idx]) => window.__deck.go(tr, idx, 0), [track, i]);
        await sleep(250);
        const txt = await pres.evaluate(() => document.querySelector('.pv__notes')?.textContent || '');
        if (txt.length > 40) notesSeen++;
        if (txt.includes('—')) noteDashes.push(`${track}:${i + 1} «${txt.slice(Math.max(0, txt.indexOf('—') - 40), txt.indexOf('—') + 20)}»`);
        if (track === 'contingency') {
          const n = await deck.evaluate(() => (document.querySelector('.stage .cr__cap')?.textContent.match(/^Figura (\d+)/) || [])[1]);
          if (n && !txt.includes(`Figura ${n} (TCC`)) routeNotes.push(`C${i + 1}: Figura ${n}`);
          if (txt.length <= 40) routeNotes.push(`C${i + 1}: sem notas`);
        }
      }
    }
    R('apresentador', `notas sem travessão (—) em ${24 + 11 + CNn} slides (${notesSeen} com notas)`, noteDashes.length === 0, noteDashes.slice(0, 4).join(' | '));
    // sem private/notes (clone limpo, versão pública) o apresentador avisa que as notas não fazem parte da versão
    const publicNotes = await pres.evaluate(() => !!document.querySelector('.pv__notes .pv__nonotes'));
    if (publicNotes) R('apresentador', 'versão sem notas privadas: o apresentador avisa que as notas não fazem parte desta versão', notesSeen === 24 + 11 + CNn, 'conferência das notas do percurso pulada');
    else R('apresentador', `percurso em imagens: notas de cada registro citam a mesma figura do slide (${CNn})`, routeNotes.length === 0, routeNotes.slice(0, 4).join(' | '));
    await deck.evaluate(() => window.__deck.go('main', 2, 0));
    await sleep(300);
    await pres.bringToFront(); // janelas em segundo plano têm temporizadores reduzidos
    await pres.keyboard.press('t');
    await sleep(2200);
    const clock = await pres.evaluate(() => document.querySelector('.pv__clock').textContent);
    await pres.keyboard.press('t');
    await pres.keyboard.press('r');
    R('apresentador', 'cronômetro inicia (T), pausa e zera (R)', clock !== '00:00' && (await pres.evaluate(() => document.querySelector('.pv__clock').textContent)) === '00:00', `marcou ${clock}`);
    await pres.keyboard.press('b');
    await sleep(400);
    const black = await deck.evaluate(() => !document.querySelector('.blackout').hidden);
    await pres.keyboard.press('b');
    R('apresentador', 'B no apresentador aciona tela preta na apresentação', black);
    await pres.close();
    // tecla N abre a janela do apresentador (window.open) e ela sincroniza
    await deck.bringToFront();
    const [popup] = await Promise.all([ctx.waitForEvent('page', { timeout: 6000 }), deck.keyboard.press('n')]);
    let popupOk = false;
    try {
      await popup.waitForFunction(() => document.querySelector('.pv__status')?.classList.contains('is-ok'), null, { timeout: 6000 });
      popupOk = /mode=presenter/.test(popup.url());
    } catch {
      popupOk = false;
    }
    R('apresentador', 'tecla N abre o apresentador em nova janela, já sincronizado', popupOk, popup.url().replace(/^.*\//, ''));
    await popup.close();
    await deck.close();

    // ---------- Etapa 5: slide 24, experiência em janela separada (site simulado), cronômetro e QR ----------
    {
      const dctx = await browser.newContext({ viewport: { width: 1920, height: 1080 } });
      const demoReqs = [];
      await dctx.route('**/*', (route) => {
        const u = route.request().url();
        if (/^(file:|data:|blob:|about:)/.test(u) || /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?\//.test(u)) return route.continue();
        demoReqs.push(u);
        return route.fulfill({ status: 200, contentType: 'text/html', body: '<!doctype html><title>experiência (simulada no teste)</title>' });
      });
      const dk = await newPage(dctx, errs);
      await load(dk, t.url('#slide-24'));
      const qrBuf = await dk.locator('.s24__qr-tile img').screenshot();
      const png = PNG.sync.read(qrBuf);
      const code = jsQR(new Uint8ClampedArray(png.data), png.width, png.height);
      R('demonstração', 'QR Code do slide 24 decodifica para a URL da experiência', !!code && code.data === 'https://solosnaescola.vercel.app/', code ? code.data : 'não decodificado');
      const [dpres] = await Promise.all([dctx.waitForEvent('page', { timeout: 6000 }), dk.keyboard.press('n')]);
      await dpres.waitForFunction(() => document.querySelector('.pv__status')?.classList.contains('is-ok'), null, { timeout: 6000 });
      await dpres.bringToFront();
      await dpres.keyboard.press('t');
      await sleep(1200);
      await dk.bringToFront();
      const before = await state(dk);
      const [demo] = await Promise.all([dctx.waitForEvent('page', { timeout: 6000 }), dk.click('.s24__go')]);
      await demo.waitForURL(/solosnaescola\.vercel\.app/, { timeout: 6000 });
      const demoUrl = demo.url();
      const openerNull = await demo.evaluate(() => window.opener === null);
      const nPages = dctx.pages().length;
      await dk.bringToFront();
      await dk.keyboard.press('e');
      await sleep(600);
      const reused = dctx.pages().length === nPages;
      await demo.close();
      await dk.bringToFront();
      const after = await state(dk);
      await dpres.bringToFront();
      const clk1 = await dpres.evaluate(() => document.querySelector('.pv__clock').textContent);
      await sleep(2200);
      const clk2 = await dpres.evaluate(() => document.querySelector('.pv__clock').textContent);
      await dk.bringToFront();
      await dk.keyboard.press('a');
      const idxAfter = await dk.evaluate(() => !document.querySelector('.apxi').hidden);
      await dk.keyboard.press('Escape');
      R('demonstração', 'Explorar a exposição abre a experiência em janela separada (sem vínculo com a apresentação); E reaproveita a mesma janela', /solosnaescola\.vercel\.app/.test(demoUrl) && openerNull && reused, JSON.stringify({ demoUrl, openerNull, reused, pedidos: [...new Set(demoReqs)].length }));
      R('demonstração', 'depois da experiência: slide 24 intacto, cronômetro do apresentador seguindo (não zera), índice do apêndice acessível', before.index === 23 && after.track === 'main' && after.index === 23 && clk1 !== '00:00' && clk2 > clk1 && idxAfter, JSON.stringify({ clk1, clk2, after: after.index }));
      // percurso da arguição: índice → A5 → volta ao 24 → percurso em imagens → volta; o cronômetro nunca zera
      const clocks = [clk2];
      const tracks = [];
      for (const keys of [['a', '5', 'Enter'], ['a', 'Enter'], ['c'], ['ArrowRight'], ['Escape']]) {
        await dk.bringToFront();
        for (const k of keys) await dk.keyboard.press(k);
        await sleep(1100);
        tracks.push(await dk.evaluate(() => `${window.__deck.state.track}:${window.__deck.state.index + 1}`));
        clocks.push(await dpres.evaluate(() => document.querySelector('.pv__clock').textContent));
      }
      const presFollows = await dpres.evaluate(() => document.querySelector('.pv__meta b')?.textContent || '');
      const monotonic = clocks.every((c, i) => i === 0 || c >= clocks[i - 1]) && clocks[clocks.length - 1] > clocks[0];
      // notas só na janela do apresentador: nada delas na janela projetada
      const projNotes = await dk.evaluate(() => /MENSAGEM:|OPERAÇÃO:|PONTOS/.test(document.body.innerText) || !!document.querySelector('.pv__notes'));
      R('apresentador', 'índice, A5, retorno ao 24 e percurso em imagens: cronômetro segue sem zerar e o apresentador acompanha; notas ausentes da janela projetada', tracks.join() === 'appendix:5,main:24,contingency:1,contingency:2,main:24' && monotonic && presFollows.startsWith('24') && !projNotes, JSON.stringify({ tracks, clocks, presFollows, projNotes }));
      await dctx.close();
    }

    // ---------- impressão ----------
    for (const [kind2, expected] of [
      ['preview', 5],
      ['plan', 37], // 24 slides; o 05 imprime 3 estados; 09–15, 17–19 e 23, 2 estados cada
      ['main', 37], // 01–24 prontos; o 05 imprime 3 estados; 09–15, 17–19 e 23, 2 estados cada
      ['appendix', APX_STATES.reduce((x, y) => x + y, 0)], // A1–A11, um estado por página
      ['lab', 4],
    ]) {
      await p.goto('about:blank');
      await p.goto(t.url(`?print=${kind2}`), { waitUntil: 'load' });
      await p.waitForFunction(() => document.documentElement.dataset.printReady, null, { timeout: 20000 });
      const pages = await p.evaluate(() => document.querySelectorAll('.print__page').length);
      const brokenImgs = await p.evaluate(() => [...document.querySelectorAll('.print img')].filter((i) => !i.naturalWidth).length);
      R('impressão', `?print=${kind2}: ${expected} página(s), imagens carregadas`, pages === expected && brokenImgs === 0, `${pages} páginas, ${brokenImgs} imagens com falha`);
    }

    // ---------- erros e rede ----------
    R('offline', 'nenhuma requisição externa (rede bloqueada fora de file://localhost)', external.length === 0, external.slice(0, 5).join(', '));
    R('console', 'sem erros de console, de página ou de requisição', errs.length === 0, errs.slice(0, 5).join(' | '));
    // requisições canceladas pela navegação: confirma que os arquivos existem em dist/
    const uniq = [...new Set(aborted.splice(0))];
    const missing = uniq.filter((u) => {
      // arquivo único: nenhuma requisição a arquivo deveria existir além do próprio HTML
      if (t.kind === 'standalone') return !u.startsWith('data:');
      const rel = decodeURIComponent(u.replace(t.base.replace(/index\.html$/, ''), '').split(/[?#]/)[0]);
      return !existsSync(resolve(ROOT, 'dist', rel));
    });
    R('console', 'pré-carregamentos cancelados pela navegação apontam para arquivos existentes', missing.length === 0, `${uniq.length} cancelados${missing.length ? `; ausentes: ${missing.slice(0, 3).join(', ')}` : ''}`);
  } catch (e) {
    R('execução', 'exceção durante os testes', false, e.stack || e.message);
  } finally {
    await ctx.close();
    await t.close();
  }
}

/** Planos das versões de defesa (src/slides/plan.js): 15 min (750 s) e 20 min (1200 s), distribuição por bloco. */
async function defensePlanChecksAsync() {
  const plan = await import(new URL('../src/slides/plan.js', import.meta.url));
  const R = (n, ok, d) => record('plano', 'tempo', n, ok, d);
  const numbered = (list, n) => list.length === n && list.every((s, i) => s.num === String(i + 1).padStart(2, '0'));
  const sum = (list) => list.reduce((a, s) => a + s.duration, 0);
  // 15 minutos (padrão)
  const F = plan.SHORT;
  R('versão de 15 min: 18 slides numerados de 01 a 18', numbered(F, 18), F.map((s) => s.num).join(','));
  R('versão de 15 min: soma dos tempos = 750 s (12 min 30 s, margem de 2 min 30 s até 15 min)', sum(F) === 750, `${sum(F)} s`);
  const blocks = { intro: sum(F.slice(0, 5)), metodo: sum(F.slice(5, 6)), resultados: sum(F.slice(6, 13)), discussao: sum(F.slice(13, 17)), demo: sum(F.slice(17)) };
  R('versão de 15 min: blocos 2:25 / 0:35 / 5:25 / 2:35 / 1:30', JSON.stringify(blocks) === JSON.stringify({ intro: 145, metodo: 35, resultados: 325, discussao: 155, demo: 90 }), JSON.stringify(blocks));
  const perF = [15, 30, 35, 25, 40, 35, 45, 55, 45, 50, 45, 40, 45, 50, 45, 30, 30, 90];
  R('versão de 15 min: tempo de cada slide conforme o planejamento da revisão de síntese', F.every((s, i) => s.duration === perF[i]), F.map((s) => s.duration).join(','));
  // pontos de controle do roteiro: 3:00 no início do 07, 8:25 no início do 14, 11:00 no fim do 17, 12:30 no fim do 18
  const at = (n) => sum(F.slice(0, n));
  R('versão de 15 min: pontos de controle 3:00 (07), 8:25 (14), 11:00 (fim do 17) e 12:30 (fim do 18)', at(6) === 180 && at(13) === 505 && at(17) === 660 && at(18) === 750, [at(6), at(13), at(17), at(18)].join(','));
  const keys = plan.SUPPLEMENT.map((s) => s.key);
  R('versão de 15 min: material suplementar A01–A28 fora da contagem de tempo, numerado pela posição e com chaves únicas', plan.SUPPLEMENT.length === 28 && new Set(keys).size === 28 && plan.SUPPLEMENT.every((s, i) => s.num === `a${String(i + 1).padStart(2, '0')}` && s.duration === 0), plan.SUPPLEMENT.map((s) => `${s.key}:${s.num}`).join(','));
  R('versão de 15 min: meta de 15 min', plan.SHORT_TARGET_MIN === 15);
  // 20 minutos (preservada)
  const D = plan.DEFENSE;
  R('versão de 20 min: 19 slides numerados de 01 a 19', numbered(D, 19), D.map((s) => s.num).join(','));
  R('versão de 20 min: soma dos tempos = 1200 s (20 min)', sum(D) === 1200, `${sum(D)} s`);
  const byPart = {};
  for (const s of D) byPart[s.part] = (byPart[s.part] || 0) + s.duration;
  const want = { 'I+II': 220, III: 45, IV: 465, V: 180, VI: 50, VII: 240 };
  const got = { 'I+II': (byPart.I || 0) + (byPart.II || 0), III: byPart.III, IV: byPart.IV, V: byPart.V, VI: byPart.VI, VII: byPart.VII };
  R('versão de 20 min: partes 3:40 / 0:45 / 7:45 / 3:00 / 0:50 / 4:00', JSON.stringify(got) === JSON.stringify(want), JSON.stringify(got));
  const perSlide = [15, 40, 45, 30, 60, 30, 45, 70, 65, 65, 70, 70, 60, 65, 70, 50, 60, 50, 240];
  R('versão de 20 min: tempo de cada slide conforme o plano da Etapa 6.1', D.every((s, i) => s.duration === perSlide[i]), D.map((s) => s.duration).join(','));
  R('versão completa preservada: 24 slides no plano', plan.MAIN.length === 24);
  // apresentação definitiva (padrão): 16 slides, 12 min 45 s (9 min 45 s de exposição e 3 min de demonstração)
  const G = plan.DEFINITIVE;
  R('apresentação definitiva: 16 slides numerados de 01 a 16', numbered(G, 16), G.map((s) => s.num).join(','));
  R('apresentação definitiva: soma dos tempos = 765 s (12 min 45 s, margem de 2 min 15 s até 15 min)', sum(G) === 765, `${sum(G)} s`);
  // os 45 s da exposição e aquisição e os 60 s da preparação foram divididos em dois slides cada (20 + 25 e 35 + 30, com 60 s para a comparação dos treinamentos)
  const perG = [10, 30, 30, 45, 35, 20, 25, 35, 30, 60, 50, 50, 45, 60, 60, 180];
  R('apresentação definitiva: tempo de cada slide conforme o pedido do autor', G.every((s, i) => s.duration === perG[i]), G.map((s) => s.duration).join(','));
  const atG = (n) => sum(G.slice(0, n));
  R('apresentação definitiva: pontos de controle 2:30 (fim do 05), 5:20 (10), 7:45 (13), 9:45 (15) e 12:45 (16)', atG(5) === 150 && atG(10) === 320 && atG(13) === 465 && atG(15) === 585 && atG(16) === 765, [atG(5), atG(10), atG(13), atG(15), atG(16)].join(','));
  const A = [...plan.SUPPLEMENT, ...plan.ARCHIVE];
  R('apresentação definitiva: material suplementar A01–A50 fora da contagem de tempo, numerado pela posição', A.length === 50 && A.every((s, i) => s.num === `a${String(i + 1).padStart(2, '0')}` && s.duration === 0) && new Set(A.map((s) => s.key)).size === 50, A.map((s) => `${s.key}:${s.num}`).join(','));
  R('apresentação definitiva: os slides 02 a 18 da versão consolidada e os conteúdos P1–P5 ficam no material suplementar', plan.FINAL.slice(1).every((k) => plan.ARCHIVE.some((a) => a.key === k.key)) && ['p1', 'p2', 'p3', 'p4', 'p5'].every((k) => plan.ARCHIVE.some((a) => a.key === k)));
}
let defensePlanPromise = null;
function defensePlanChecks() {
  defensePlanPromise = defensePlanChecksAsync();
}

/** Problemas de layout do slide visível: rolagem interna ou elementos fora do palco. */
function stageIssues() {
  const stage = document.querySelector('.stage');
  const sr = stage.getBoundingClientRect();
  const out = [];
  const slide = stage.querySelector('.slide');
  for (const el of slide.querySelectorAll('*')) {
    const cs = getComputedStyle(el);
    if (/(auto|scroll)/.test(cs.overflowY + cs.overflowX) && (el.scrollHeight > el.clientHeight + 1 || el.scrollWidth > el.clientWidth + 1)) out.push(`rolagem interna: ${el.className}`);
    if (cs.visibility === 'hidden' || cs.display === 'none' || el.closest('svg')) continue;
    const r = el.getBoundingClientRect();
    if (!r.width || !r.height) continue;
    if (r.right > sr.right + 2 || r.bottom > sr.bottom + 2 || r.left < sr.left - 2 || r.top < sr.top - 2) {
      let clipped = false;
      for (let a = el.parentElement; a && a !== slide && !clipped; a = a.parentElement) {
        const ac = getComputedStyle(a);
        if (!/(hidden|clip)/.test(ac.overflowX + ac.overflowY)) continue;
        const ar = a.getBoundingClientRect();
        clipped = ar.right <= sr.right + 2 && ar.bottom <= sr.bottom + 2 && ar.left >= sr.left - 2 && ar.top >= sr.top - 2;
      }
      if (!el.closest('.slide__bleed, canvas') && !clipped) out.push(`fora do palco: ${el.tagName.toLowerCase()}.${String(el.className).split(' ')[0]}`);
    }
  }
  return [...new Set(out)].slice(0, 4);
}

/**
 * Versões de defesa: 15 min com 18 slides e 17 avanços; 20 min com 19 slides e 18 avanços; um estado cada.
 *   15 min (?version=15min): material suplementar A01–A28, apresentador com meta de 15 min.
 *   20 min (?version=20min): apêndice A1–A11, apresentador com meta de 20 min.
 */
const SHORT_VERSIONS = {
  '15min': {
    label: 'versão de 15 min',
    param: '15min',
    n: 18,
    progress: '3,2,1,8,2,1,1',
    apx: 28,
    apxLabels: 'A01–A28',
    probe: '#slide-a05',
    refsIndex: 27,
    otherLabel: /Completa/,
    selfLabel: /15 min/,
    selfSearch: '?version=15min',
    presenter: { slide: '00:00 de 00:40', window: '01:45 → 02:25 de 12:30', diff: '+07:35 atrasado', remaining: 'Restante até 15 min\\s*05:00', goal: 'Meta 15 min' },
  },
  '20min': {
    label: 'versão de 20 min',
    param: '20min',
    n: 19,
    progress: '3,3,1,7,3,1,1',
    apx: 11,
    apxLabels: 'A1–A11',
    probe: '#slide-a3',
    refsIndex: 0,
    otherLabel: /Completa/,
    selfLabel: /20 min/,
    selfSearch: '?version=20min',
    presenter: { slide: '00:00 de 01:00', window: '02:10 → 03:10 de 20:00', diff: '+06:50 atrasado', remaining: 'Restante até 20 min\\s*10:00', goal: 'Meta 20 min' },
  },
};

async function runDefense(browser, kind, which = '15min') {
  const V = SHORT_VERSIONS[which];
  const N = V.n; // slides da trilha principal (15 min: 18; 20 min: 19)
  const NN = String(N).padStart(2, '0');
  console.log(`\n== Alvo: ${kind} · ${V.label} ==`);
  if (defensePlanPromise) {
    await defensePlanPromise;
    defensePlanPromise = null;
  }
  const t = withVersion(await openTarget(kind), V.param);
  const R = (g, n, ok, d) => record(kind, `${V.label} · ${g}`, n, ok, d);
  const external = [];
  const errs = [];
  const ctx = await newContext(browser, external);
  const p = await newPage(ctx, errs);
  // número / total no cromo (a capa não tem cromo: lê no slide atual ou, na capa, no slide 02 e volta)
  const chromeNum = () =>
    p.evaluate(async () => {
      const read = () => document.querySelector('.stage .slide .chrome')?.textContent.match(/(\d\d) \/ (\d\d)/)?.slice(1) || null;
      const st = window.__deck.state;
      if (st.track === 'main' && st.index === 0) {
        window.__deck.go('main', 1, 0);
        await new Promise((r) => setTimeout(r, 30));
        const v = read();
        window.__deck.go('main', 0, 0);
        return v ? `01/${v[1]}` : '';
      }
      return (read() || []).join('/');
    });
  /** Abre o índice (A) e aciona o item de versão cujo texto corresponde a `re`; devolve o endereço resultante. */
  const switchVersion = async (re) => {
    await p.keyboard.press('a');
    await sleep(120);
    const ok = await p.evaluate((src) => {
      const b = [...document.querySelectorAll('.apxi__version')].find((x) => new RegExp(src).test(x.textContent));
      if (b) b.focus();
      return !!b;
    }, re.source);
    if (!ok) return { search: 'item ausente', hash: '' };
    await Promise.all([p.waitForNavigation({ waitUntil: 'load' }).catch(() => null), p.keyboard.press('Enter')]);
    await p.waitForFunction(() => window.__deck && document.fonts.status === 'loaded');
    return p.evaluate(() => ({ search: location.search, hash: location.hash }));
  };
  try {
    await load(p, t.url('#slide-01'));
    const st0 = await state(p);
    R('navegação', `${V.param ? `?version=${V.param}` : 'endereço padrão'} abre a ${V.label} na capa (01 / ${NN})`, st0.track === 'main' && st0.index === 0 && (await chromeNum()) === `01/${NN}`, await chromeNum());
    // 01 → último em exatamente N − 1 avanços, sem passos internos
    const seq = [];
    const totals = [];
    for (let i = 0; i < N - 1; i++) {
      totals.push((await state(p)).total);
      await p.keyboard.press('ArrowRight');
      await sleep(40);
      seq.push(await hash(p));
    }
    totals.push((await state(p)).total);
    const expected = Array.from({ length: N - 1 }, (_, i) => `#slide-${String(i + 2).padStart(2, '0')}`);
    R('navegação', `${N - 1} avanços (→) levam do slide 01 ao ${NN}, um slide por avanço`, seq.join() === expected.join(), seq.slice(-3).join(','));
    R('navegação', `nenhum estado interno obrigatório (0 passos nos ${N} slides)`, totals.every((x) => x === 0), totals.join(','));
    for (const k of ['ArrowRight', 'PageDown', ' ']) await p.keyboard.press(k);
    await sleep(120);
    const end = await p.evaluate(() => ({ hash: location.hash, toast: !document.querySelector('.toast')?.hidden && document.querySelector('.toast')?.textContent }));
    R('navegação', `→, PgDn e Espaço no slide ${NN} não entram no material suplementar`, end.hash === `#slide-${NN}` && !end.toast, JSON.stringify(end));
    await p.keyboard.press('ArrowLeft');
    await sleep(60);
    const prevN = String(N - 1).padStart(2, '0');
    R('navegação', `← volta ao slide ${prevN}`, (await hash(p)) === `#slide-${prevN}`);
    await p.keyboard.press('Home');
    await sleep(60);
    const home = await hash(p);
    await p.keyboard.press('End');
    await sleep(60);
    R('navegação', `Home → 01 e End → ${NN}`, home === '#slide-01' && (await hash(p)) === `#slide-${NN}`);
    await p.keyboard.press('1');
    await p.keyboard.press('2');
    await p.keyboard.press('Enter');
    await sleep(80);
    R('navegação', `número + Enter (12) e numeração no cromo (12 / ${NN})`, (await hash(p)) === '#slide-12' && (await chromeNum()) === `12/${NN}`);
    await load(p, t.url('#slide-15'));
    R('navegação', 'carga direta por endereço (#slide-15)', (await state(p)).index === 14);
    // visão geral
    await p.keyboard.press('g');
    await sleep(150);
    const ov = await p.evaluate(() => ({ open: !document.querySelector('.overview').hidden, items: document.querySelectorAll('.overview__item').length, cur: document.querySelector('.overview__item.is-current .overview__meta b')?.textContent }));
    await p.keyboard.press('Escape');
    R('visão geral', `G mostra os ${N} slides da ${V.label}, com o atual marcado`, ov.open && ov.items === N && ov.cur === '15', JSON.stringify(ov));
    const prog = await p.evaluate(() => [...document.querySelectorAll('.stage .slide .progress__part')].map((e) => Number(e.style.flexGrow || e.style.flex.split(' ')[0])));
    R('visão geral', `barra de progresso: 7 partes somando ${N} slides (${V.progress.replace(/,/g, '+')})`, prog.join() === V.progress, prog.join(','));
    // cobertura de layout e texto dos slides principais e do material suplementar
    const overflow = [];
    const dashes = [];
    const texts = [];
    for (let i = 0; i < N; i++) {
      await p.evaluate((idx) => window.__deck.go('main', idx, 0), i);
      await sleep(40);
      const issues = await p.evaluate(stageIssues);
      if (issues.length) overflow.push(`${i + 1} ${issues.join('; ')}`);
      const r = await p.evaluate(() => {
        const root = document.querySelector('.stage .slide');
        const attrs = [...root.querySelectorAll('[alt],[title],[aria-label],[aria-valuetext]')].flatMap((e) => ['alt', 'title', 'aria-label', 'aria-valuetext'].map((a) => e.getAttribute(a) || ''));
        return { txt: root.textContent, dash: [root.textContent, ...attrs].filter((x) => x.includes('—')).length };
      });
      if (r.dash) dashes.push(i + 1);
      texts.push(r.txt);
    }
    R('layout', `${N} slides sem rolagem interna nem transbordo do palco (1920 × 1080)`, overflow.length === 0, overflow.join(' | '));
    R('conteúdo', `${N} slides sem travessão (—) no texto visível nem em alt, title e aria`, dashes.length === 0, dashes.join(','));
    const apxIssues = [];
    const apxDashes = [];
    const pending = [];
    for (let i = 0; i < V.apx; i++) {
      const total = await p.evaluate((idx) => {
        window.__deck.go('appendix', idx, 0);
        return window.__deck.state.total;
      }, i);
      for (let st = 0; st <= total; st++) {
        await p.evaluate(([idx, k]) => window.__deck.go('appendix', idx, k), [i, st]);
        await sleep(40);
        const issues = await p.evaluate(stageIssues);
        if (issues.length) apxIssues.push(`A${i + 1}.${st} ${issues.join('; ')}`);
      }
      const r = await p.evaluate(() => {
        const root = document.querySelector('.stage .slide');
        const attrs = [...root.querySelectorAll('[alt],[title],[aria-label],[aria-valuetext]')].flatMap((e) => ['alt', 'title', 'aria-label', 'aria-valuetext'].map((a) => e.getAttribute(a) || ''));
        return { dash: [root.textContent, ...attrs].filter((x) => x.includes('—')).length, pending: !!root.querySelector('.pending, .slide--pending, [data-status="pending"]') };
      });
      if (r.dash) apxDashes.push(i + 1);
      if (r.pending) pending.push(i + 1);
    }
    R('suplementar', `${V.apxLabels}: todos os estados sem rolagem interna nem transbordo do palco`, apxIssues.length === 0, apxIssues.slice(0, 4).join(' | '));
    R('suplementar', `${V.apxLabels}: sem travessão (—) e sem slide pendente`, apxDashes.length === 0 && pending.length === 0, `travessão: ${apxDashes.join(',')} · pendentes: ${pending.join(',')}`);
    // referências citadas na versão estão todas no slide de referências
    const REFS = JSON.parse(readFileSync(resolve(ROOT, 'data/references.json'), 'utf8')).references;
    await p.evaluate((idx) => window.__deck.go('appendix', idx, 0), V.refsIndex);
    await sleep(40);
    const a1Keys = await p.evaluate(() => [...document.querySelectorAll('.stage .a1 [data-ref]')].map((e) => e.dataset.ref));
    const cited = citedRefs(REFS, texts);
    const missing = cited.filter((k) => !a1Keys.includes(k));
    R('suplementar', `referências citadas nos slides principais (${cited.length}) constam do slide de referências`, a1Keys.length > 0 && missing.length === 0, missing.join(', ') || '');
    // índice do material suplementar
    await load(p, t.url('#slide-05'));
    await p.keyboard.press('a');
    await sleep(150);
    const idx = await p.evaluate(() => ({ items: document.querySelectorAll('.apxi__item').length, versions: [...document.querySelectorAll('.apxi__version')].map((e) => e.textContent).join(' | '), hash: location.hash }));
    R('suplementar', `A abre o índice (${V.apxLabels}, percurso em imagens e as outras quatro versões) sem sair do slide 05`, idx.items === V.apx + 5 && /Definitiva/.test(idx.versions) && /Consolidada/.test(idx.versions) && V.otherLabel.test(idx.versions) && !V.selfLabel.test(idx.versions) && idx.hash === '#slide-05', JSON.stringify(idx));
    await p.keyboard.press('Escape');
    await load(p, t.url(V.probe));
    await p.keyboard.press('a');
    await sleep(120);
    await p.keyboard.press('Enter');
    await sleep(150);
    R('suplementar', `aberto direto num endereço do material suplementar, o retorno vai ao slide ${NN}`, (await hash(p)) === `#slide-${NN}`);
    await p.keyboard.press('c');
    await sleep(150);
    const inRoute = (await state(p)).track;
    await p.keyboard.press('Escape');
    await sleep(150);
    R('percurso', `C no slide ${NN} abre o percurso em imagens; Esc volta ao ${NN}`, inRoute === 'contingency' && (await hash(p)) === `#slide-${NN}`);
    // último slide: botão da experiência, QR Code e URL escrita
    const demo = await p.evaluate(async () => {
      const root = document.querySelector('.stage .slide');
      const imgs = [...root.querySelectorAll('img')];
      await Promise.all(imgs.map((i) => (i.complete ? 0 : new Promise((r) => (i.onload = i.onerror = r)))));
      return { button: [...root.querySelectorAll('button, a')].some((b) => /Explorar a exposição/.test(b.textContent)), qr: imgs.some((i) => /qr/i.test(i.getAttribute('src') || '') && i.naturalWidth > 0), url: /solosnaescola\.vercel\.app/.test(root.textContent) };
    });
    R('demonstração', `slide ${NN}: botão "Explorar a exposição", QR Code carregado e URL escrita`, demo.button && demo.qr && demo.url, JSON.stringify(demo));
    // troca de versão pelo índice: esta → completa → esta
    await load(p, t.url('#slide-02'));
    const toComplete = await switchVersion(/Completa/);
    const cn = await chromeNum();
    const back = await switchVersion(V.selfLabel);
    R('versões', `índice → "Completa" abre ?version=complete no slide 01 / 24 e o retorno abre a ${V.label}`, toComplete.search === '?version=complete' && toComplete.hash === '#slide-01' && cn === '01/24' && back.search === V.selfSearch && back.hash === '#slide-01' && (await chromeNum()) === `01/${NN}`, JSON.stringify({ toComplete, cn, back }));
    // apresentador: tempos da versão
    await p.evaluate(() => localStorage.setItem('tcc-defesa-deck:timer', JSON.stringify({ acc: 600000, startedAt: null })));
    await load(p, t.url('#slide-05'));
    const pres = await newPage(ctx, errs);
    await pres.goto(t.url('?mode=presenter'), { waitUntil: 'load' });
    let synced = false;
    try {
      await pres.waitForFunction(() => document.querySelector('.pv__status')?.classList.contains('is-ok') && /05 ·/.test(document.querySelector('.pv__meta b')?.textContent || ''), null, { timeout: 6000 });
      synced = true;
    } catch {
      synced = false;
    }
    const pv = await pres.evaluate(() => document.querySelector('.pv__planned')?.textContent || '');
    const notesTxt = await pres.evaluate(() => document.querySelector('.pv__notes')?.textContent || '');
    R('apresentador', `conecta à ${V.label} e mostra o slide 05`, synced);
    const P = V.presenter;
    R('apresentador', `tempo do slide, previsto acumulado (${P.window}), diferença e restante`, new RegExp(`Neste slide\\s*${P.slide}`).test(pv) && pv.includes(P.window) && pv.includes(P.diff) && new RegExp(P.remaining).test(pv) && pv.includes(P.goal), pv);
    R('apresentador', 'notas do slide 05 presentes na janela do apresentador', notesTxt.trim().length > 40, notesTxt.slice(0, 60));
    await pres.keyboard.press('ArrowRight');
    await sleep(400);
    R('apresentador', '→ no apresentador avança um slide inteiro (06)', (await hash(p)) === '#slide-06');
    await pres.keyboard.press('r');
    await p.evaluate(() => localStorage.removeItem('tcc-defesa-deck:timer'));
    await pres.close();
    // impressão: uma página por slide
    await p.goto('about:blank');
    await p.goto(t.url('?print=main'), { waitUntil: 'load' });
    await p.waitForFunction(() => document.documentElement.dataset.printReady, null, { timeout: 30000 });
    const pages = await p.evaluate(() => document.querySelectorAll('.print__page').length);
    const brokenImgs = await p.evaluate(() => [...document.querySelectorAll('.print img')].filter((i) => !i.naturalWidth).length);
    R('impressão', `?print=main: ${N} páginas (uma por slide), imagens carregadas`, pages === N && brokenImgs === 0, `${pages} páginas, ${brokenImgs} imagens com falha`);
    R('offline', 'nenhuma requisição externa', external.length === 0, external.slice(0, 5).join(', '));
    R('console', 'sem erros de console, de página ou de requisição', errs.length === 0, errs.slice(0, 5).join(' | '));
  } catch (e) {
    R('execução', 'exceção durante os testes', false, e.stack || e.message);
  } finally {
    await ctx.close();
    await t.close();
  }
}

/**
 * Versões de um arquivo por slide e um estado por slide:
 *   definitiva (padrão, sem parâmetro; também ?version=definitiva): 16 slides (src/definitive/), 15 avanços;
 *     material suplementar A01–A50 (A29–A50 em faixa própria: slides completos da consolidada e P1–P5).
 *   consolidada (?version=consolidada): 18 slides (src/final/), 17 avanços; material suplementar A01–A28 e
 *     conteúdos a definir P1–P6 fora da sequência.
 * Os tempos do apresentador vêm do plano (a validar em ensaio cronometrado).
 */
const SINGLE_VERSIONS = {
  definitiva: {
    label: 'apresentação definitiva',
    list: 'DEFINITIVE',
    extra: 'ARCHIVE',
    prefix: 'g',
    n: 16,
    param: null,
    alias: 'definitiva',
    selfSearch: '',
    selfLabel: /Definitiva/,
    probeIndex: 1,
    probe: 'Documentar uma exposição é registrar os objetos e as relações entre eles.',
    direct: 12,
    goal: 'apresentação definitiva',
    firstExtra: '#slide-a29',
  },
  consolidada: {
    label: 'versão consolidada',
    list: 'FINAL',
    extra: 'PENDING',
    prefix: 'k',
    n: 18,
    param: 'consolidada',
    alias: 'consolidada',
    selfSearch: '?version=consolidada',
    selfLabel: /Consolidada/,
    probeIndex: 10,
    probe: 'Spirula Studio: resultados intermediários',
    direct: 15,
    goal: 'versão consolidada',
    firstExtra: '#slide-p1',
  },
};

async function runSingle(browser, kind, which) {
  const V = SINGLE_VERSIONS[which];
  const plan = await import(new URL('../src/slides/plan.js', import.meta.url));
  const F = plan[V.list];
  const N = F.length;
  const NN = String(N).padStart(2, '0');
  const label = V.label;
  console.log(`\n== Alvo: ${kind} · ${label} ==`);
  aborted.splice(0);
  const t0 = await openTarget(kind);
  const t = withVersion(t0, V.param); // definitiva: endereço padrão
  const R = (g, n, ok, d) => record(kind, `${label} · ${g}`, n, ok, d);
  const external = [];
  const errs = [];
  const ctx = await newContext(browser, external);
  const p = await newPage(ctx, errs);
  const chromeAt = (i) =>
    p.evaluate(async (idx) => {
      window.__deck.go('main', idx, 0);
      await new Promise((r) => setTimeout(r, 30));
      return document.querySelector('.stage .slide .chrome')?.textContent.match(/(\d\d) \/ (\d\d)/)?.slice(1).join('/') || '';
    }, i);
  const nSup = plan.SUPPLEMENT.length;
  const EXTRA = plan[V.extra];
  const nPend = EXTRA.length;
  const NAPX = nSup + nPend;
  const isDef = which === 'definitiva';
  const extraLabel = isDef ? `A29–A${NAPX}` : `P1–P${nPend}`;
  const DIRECT = String(V.direct).padStart(2, '0');
  try {
    R('plano', `${N} slides numerados de 01 a ${NN}, chaves únicas ${V.prefix}01–${V.prefix}${NN}`, N === V.n && F.every((s, i) => s.num === String(i + 1).padStart(2, '0') && s.key === `${V.prefix}${s.num}`) && new Set(F.map((s) => s.key)).size === N, F.map((s) => s.key).join(','));
    R('plano', `${extraLabel} fora da contagem de tempo`, nPend === (isDef ? 22 : 6) && EXTRA.every((s) => s.duration === 0) && (isDef || EXTRA.every((s, i) => s.key === `p${i + 1}`)));
    // o endereço da versão e o seu nome por extenso abrem a mesma versão (texto que só existe nela)
    const s11 = () =>
      p.evaluate(async ([pi, probe]) => {
        const at = window.__deck.state;
        window.__deck.go('main', pi, 0);
        await new Promise((r) => setTimeout(r, 40));
        const txt = document.querySelector('.stage .slide')?.textContent || '';
        window.__deck.go(at.track, at.index, at.step);
        return txt.includes(probe) ? probe : txt.slice(0, 60);
      }, [V.probeIndex, V.probe]);
    await load(p, withVersion(t0, V.alias).url('#slide-01'));
    const alias = await s11();
    await load(p, t.url('#slide-01'));
    const st0 = await state(p);
    const dflt = await s11();
    R('navegação', isDef ? `o endereço padrão (sem parâmetro) e ?version=definitiva abrem a ${label} na capa` : `?version=consolidada abre a ${label} na capa`, st0.track === 'main' && st0.index === 0 && dflt === alias && dflt === V.probe, JSON.stringify({ dflt, alias }));
    const nums = [];
    for (let i = 1; i < N; i++) nums.push(await chromeAt(i));
    const wantNums = Array.from({ length: N - 1 }, (_, i) => `${String(i + 2).padStart(2, '0')}/${NN}`);
    R('navegação', `numeração no cromo de 02 / ${NN} a ${NN} / ${NN}`, nums.join() === wantNums.join(), nums.filter((x, i) => x !== wantNums[i]).join(','));
    await load(p, t.url('#slide-01'));
    const seq = [];
    const totals = [];
    for (let i = 0; i < N - 1; i++) {
      totals.push((await state(p)).total);
      await p.keyboard.press('ArrowRight');
      await sleep(40);
      seq.push(await hash(p));
    }
    totals.push((await state(p)).total);
    const expected = Array.from({ length: N - 1 }, (_, i) => `#slide-${String(i + 2).padStart(2, '0')}`);
    R('navegação', `${N - 1} avanços (→) levam do slide 01 ao ${NN}, um slide por avanço`, seq.join() === expected.join(), seq.slice(-3).join(','));
    R('navegação', `nenhum estado interno (0 passos nos ${N} slides)`, totals.every((x) => x === 0), totals.join(','));
    for (const k of ['ArrowRight', 'PageDown', ' ']) await p.keyboard.press(k);
    await sleep(120);
    const end = await p.evaluate(() => ({ hash: location.hash, toast: !document.querySelector('.toast')?.hidden && document.querySelector('.toast')?.textContent }));
    R('navegação', `→, PgDn e Espaço no slide ${NN} não entram no material suplementar`, end.hash === `#slide-${NN}` && !end.toast, JSON.stringify(end));
    await p.keyboard.press('Home');
    await sleep(60);
    const home = await hash(p);
    await p.keyboard.press('End');
    await sleep(60);
    R('navegação', `Home → 01 e End → ${NN}`, home === '#slide-01' && (await hash(p)) === `#slide-${NN}`);
    await p.keyboard.press('1');
    await p.keyboard.press('1');
    await p.keyboard.press('Enter');
    await sleep(80);
    R('navegação', `número + Enter (11) e carga direta por endereço (#slide-${DIRECT})`, (await hash(p)) === '#slide-11' && (await load(p, t.url(`#slide-${DIRECT}`)), (await state(p)).index === V.direct - 1));
    // títulos da visão geral = títulos do plano, na ordem definida
    await p.keyboard.press('g');
    await sleep(150);
    const ov = await p.evaluate(() => ({ open: !document.querySelector('.overview').hidden, items: [...document.querySelectorAll('.overview__item')].map((e) => e.textContent), cur: document.querySelector('.overview__item.is-current .overview__meta b')?.textContent }));
    await p.keyboard.press('Escape');
    const wrong = F.filter((s, i) => !(ov.items[i] || '').includes(s.title)).map((s) => s.num);
    R('visão geral', `G mostra os ${N} slides na ordem e com os títulos do plano`, ov.open && ov.items.length === N && ov.cur === DIRECT && wrong.length === 0, `itens ${ov.items.length}; títulos divergentes: ${wrong.join(',')}`);
    const prog = await p.evaluate(() => [...document.querySelectorAll('.stage .slide .progress__part')].map((e) => Number(e.style.flexGrow || e.style.flex.split(' ')[0])));
    const wantProg = [];
    for (const s of F) {
      if (!wantProg.length || wantProg[wantProg.length - 1].part !== s.part) wantProg.push({ part: s.part, n: 1 });
      else wantProg[wantProg.length - 1].n++;
    }
    R('visão geral', `barra de progresso por parte (${wantProg.map((x) => `${x.part} ${x.n}`).join(' · ')})`, prog.join() === wantProg.map((x) => x.n).join(), prog.join(','));
    // layout e texto
    const overflow = [];
    const dashes = [];
    const texts = [];
    for (let i = 0; i < N; i++) {
      await p.evaluate((idx) => window.__deck.go('main', idx, 0), i);
      await sleep(40);
      const issues = await p.evaluate(stageIssues);
      if (issues.length) overflow.push(`${i + 1} ${issues.join('; ')}`);
      const r = await p.evaluate(() => {
        const root = document.querySelector('.stage .slide');
        const attrs = [...root.querySelectorAll('[alt],[title],[aria-label],[aria-valuetext]')].flatMap((e) => ['alt', 'title', 'aria-label', 'aria-valuetext'].map((a) => e.getAttribute(a) || ''));
        return { txt: root.textContent, dash: [root.textContent, ...attrs].filter((x) => x.includes('—')).length };
      });
      if (r.dash) dashes.push(i + 1);
      texts.push(r.txt);
    }
    // consolidada, slide 06 (= página 8 da versão completa, preservada como está): o recorte da captura usa
    // overflow próprio, herdado da versão completa; qualquer outro transbordo falha
    const realOverflow = overflow.filter((x) => isDef || !/^6 rolagem interna: [^;]*$/.test(x));
    R('layout', `${N} slides sem rolagem interna nem transbordo do palco (1920 × 1080)`, realOverflow.length === 0, overflow.join(' | '));
    R('conteúdo', `${N} slides sem travessão (—) no texto visível nem em alt, title e aria`, dashes.length === 0, dashes.join(','));
    // material suplementar A01–A28 e os itens da faixa (P1–P6 na consolidada; A29–A50 na definitiva)
    const apxTexts = [];
    const apxIssues = [];
    const apxDashes = [];
    const pending = [];
    const labels = [];
    for (let i = 0; i < NAPX; i++) {
      const total = await p.evaluate((idx) => {
        window.__deck.go('appendix', idx, 0);
        return window.__deck.state.total;
      }, i);
      for (let st = 0; st <= total; st++) {
        await p.evaluate(([idx, k]) => window.__deck.go('appendix', idx, k), [i, st]);
        await sleep(40);
        const issues = await p.evaluate(stageIssues);
        if (issues.length) apxIssues.push(`${i + 1}.${st} ${issues.join('; ')}`);
      }
      const r = await p.evaluate(() => {
        const root = document.querySelector('.stage .slide');
        const attrs = [...root.querySelectorAll('[alt],[title],[aria-label],[aria-valuetext]')].flatMap((e) => ['alt', 'title', 'aria-label', 'aria-valuetext'].map((a) => e.getAttribute(a) || ''));
        return { txt: root.textContent, dash: [root.textContent, ...attrs].filter((x) => x.includes('—')).length, pending: !!root.querySelector('.pending, .slide--pending, [data-status="pending"]'), hash: location.hash };
      });
      if (i >= nSup) apxTexts.push(r.txt);
      if (r.dash) apxDashes.push(i + 1);
      if (r.pending) pending.push(i + 1);
      labels.push(r.hash);
    }
    // definitiva: A33 é o slide 06 da consolidada, com o mesmo recorte de overflow próprio
    const k06 = nSup + EXTRA.findIndex((s) => s.key === 'k06') + 1;
    const realApx = apxIssues.filter((x) => !(isDef && new RegExp(`^${k06}\\.0 rolagem interna: [^;]*$`).test(x)));
    R('suplementar', `A01–A28 e ${extraLabel}: todos os estados sem rolagem interna nem transbordo do palco`, realApx.length === 0, realApx.slice(0, 4).join(' | '));
    R('suplementar', `A01–A28 e ${extraLabel}: sem travessão (—) e sem slide pendente`, apxDashes.length === 0 && pending.length === 0, `travessão: ${apxDashes.join(',')} · pendentes: ${pending.join(',')}`);
    const lastExtra = isDef ? `#slide-a${NAPX}` : `#slide-p${nPend}`;
    R('suplementar', `endereços #slide-a01 … #slide-a28 e ${V.firstExtra} … ${lastExtra}`, labels[0] === '#slide-a01' && labels[nSup - 1] === '#slide-a28' && labels[nSup] === V.firstExtra && labels[NAPX - 1] === lastExtra, `${labels[0]} ${labels[nSup - 1]} ${labels[nSup]} ${labels[NAPX - 1]}`);
    // referências: as citadas nos slides principais constam do slide de referências (A28)
    const REFS = JSON.parse(readFileSync(resolve(ROOT, 'data/references.json'), 'utf8')).references;
    await p.evaluate((idx) => window.__deck.go('appendix', idx, 0), nSup - 1);
    await sleep(40);
    const a1Keys = await p.evaluate(() => [...document.querySelectorAll('.stage .a1 [data-ref]')].map((e) => e.dataset.ref));
    const cited = citedRefs(REFS, texts);
    const missing = cited.filter((k) => !a1Keys.includes(k));
    const extra = a1Keys.filter((k) => !cited.includes(k));
    R('suplementar', `referências citadas nos slides principais (${cited.length}) constam do slide de referências (A28)`, a1Keys.length > 0 && missing.length === 0, missing.join(', ') || `listadas ${a1Keys.length}; além das citadas: ${extra.join(', ') || 'nenhuma'}`);
    const citedX = citedRefs(REFS, apxTexts);
    const missingX = citedX.filter((k) => !a1Keys.includes(k));
    R('suplementar', `referências citadas em ${extraLabel} (${citedX.length}) constam do slide de referências (A28)`, missingX.length === 0, missingX.join(', '));
    // índice: A01–A28, faixa própria, percurso e as outras quatro versões
    await load(p, t.url('#slide-05'));
    await p.keyboard.press('a');
    await sleep(150);
    const idx = await p.evaluate(() => ({ items: document.querySelectorAll('.apxi__item').length, pend: document.querySelectorAll('.apxi__pend .apxi__item').length, versions: [...document.querySelectorAll('.apxi__version')].map((e) => e.textContent).join(' | '), hash: location.hash, scroll: (() => { const c = document.querySelector('.apxi__card'); return c ? c.scrollHeight > c.clientHeight + 1 : true; })() }));
    const others = [/Definitiva/, /Consolidada/, /15 min/, /20 min/, /Completa/].filter((re) => re.source !== V.selfLabel.source);
    R('suplementar', `A abre o índice (A01–A28, ${extraLabel} em faixa própria, percurso e as outras quatro versões) sem sair do slide 05`, idx.items === NAPX + 5 && idx.pend === nPend && others.every((re) => re.test(idx.versions)) && !V.selfLabel.test(idx.versions) && idx.hash === '#slide-05' && !idx.scroll, JSON.stringify(idx));
    // primeiro item da faixa pelo índice (setas)
    const p1 = await p.evaluate(() => {
      const b = document.querySelector('.apxi__pend .apxi__item');
      b?.focus();
      return !!b;
    });
    await p.keyboard.press('Enter');
    await sleep(150);
    R('suplementar', `o primeiro item da faixa (${V.firstExtra.slice(7).toUpperCase()}) abre pelo índice`, p1 && (await hash(p)) === V.firstExtra && (await state(p)).track === 'appendix');
    if (isDef) {
      // número + Enter alcança a faixa: A, 4, 2, Enter abre A42 (condições tecnológicas, slide 15 da consolidada)
      await p.keyboard.press('a');
      await sleep(120);
      await p.keyboard.press('4');
      await p.keyboard.press('2');
      await p.keyboard.press('Enter');
      await sleep(150);
      const a42 = await p.evaluate(() => ({ hash: location.hash, txt: document.querySelector('.stage .slide')?.textContent || '' }));
      R('suplementar', 'A, 42, Enter abre A42 (Condições tecnológicas, slide completo da versão consolidada)', a42.hash === '#slide-a42' && /Condições tecnológicas/.test(a42.txt), a42.hash);
    }
    await p.keyboard.press('a');
    await sleep(120);
    await p.keyboard.press('Enter');
    await sleep(150);
    R('suplementar', 'A, Enter dentro do material suplementar volta ao slide 05', (await hash(p)) === '#slide-05');
    await p.keyboard.press('c');
    await sleep(150);
    const inRoute = (await state(p)).track;
    await p.keyboard.press('Escape');
    await sleep(150);
    R('percurso', 'C abre o percurso em imagens; Esc volta ao slide de origem', inRoute === 'contingency' && (await hash(p)) === '#slide-05');
    // troca de versão pelo índice: versão atual → completa → versão atual
    await load(p, t.url('#slide-02'));
    await p.keyboard.press('a');
    await sleep(120);
    await p.evaluate(() => [...document.querySelectorAll('.apxi__version')].find((x) => /Completa/.test(x.textContent))?.focus());
    await Promise.all([p.waitForNavigation({ waitUntil: 'load' }).catch(() => null), p.keyboard.press('Enter')]);
    await p.waitForFunction(() => window.__deck && document.fonts.status === 'loaded');
    const toComplete = await p.evaluate(() => ({ search: location.search, hash: location.hash, n: window.__deck.state && document.querySelectorAll('.overview__item').length }));
    await p.keyboard.press('a');
    await sleep(120);
    await p.evaluate((src) => [...document.querySelectorAll('.apxi__version')].find((x) => new RegExp(src).test(x.textContent))?.focus(), V.selfLabel.source);
    await Promise.all([p.waitForNavigation({ waitUntil: 'load' }).catch(() => null), p.keyboard.press('Enter')]);
    await p.waitForFunction(() => window.__deck && document.fonts.status === 'loaded');
    const back = await p.evaluate(() => ({ search: location.search, hash: location.hash }));
    const backS11 = await s11();
    R('versões', `índice → "Completa" abre ?version=complete no slide 01; o retorno abre a ${label} (${V.selfSearch || 'endereço padrão'})`, toComplete.search === '?version=complete' && toComplete.hash === '#slide-01' && back.search === V.selfSearch && back.hash === '#slide-01' && backS11 === dflt, JSON.stringify({ toComplete, back }));
    // apresentador: tempos do plano
    await load(p, t.url('#slide-05'));
    await p.evaluate(() => localStorage.setItem('tcc-defesa-deck:timer', JSON.stringify({ acc: 600000, startedAt: null })));
    await load(p, t.url('#slide-05'));
    const pres = await newPage(ctx, errs);
    await pres.goto(t.url('?mode=presenter'), { waitUntil: 'load' });
    let synced = false;
    try {
      await pres.waitForFunction(() => document.querySelector('.pv__status')?.classList.contains('is-ok') && /05 ·/.test(document.querySelector('.pv__meta b')?.textContent || ''), null, { timeout: 6000 });
      synced = true;
    } catch {
      synced = false;
    }
    const pv = await pres.evaluate(() => document.querySelector('.pv__planned')?.textContent || '');
    const notesTxt = await pres.evaluate(() => document.querySelector('.pv__notes')?.textContent || '');
    const clock = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
    const start5 = F.slice(0, 4).reduce((a, s) => a + s.duration, 0);
    const end5 = start5 + F[4].duration;
    const total = F.reduce((a, s) => a + s.duration, 0);
    const win = `${clock(start5)} → ${clock(end5)} de ${clock(total)}`;
    R('apresentador', `conecta à ${label} e mostra o slide 05`, synced);
    R('apresentador', `previsto acumulado do plano (${win}), restante até 15 min e meta da ${label}`, pv.includes(win) && /Restante até 15 min\s*05:00/.test(pv) && pv.includes(V.goal), pv);
    R('apresentador', 'notas do slide 05 presentes na janela do apresentador', notesTxt.trim().length > 40, notesTxt.slice(0, 60));
    await pres.keyboard.press('ArrowRight');
    await sleep(400);
    R('apresentador', '→ no apresentador avança um slide inteiro (06)', (await hash(p)) === '#slide-06');
    await pres.keyboard.press('r');
    await p.evaluate(() => localStorage.removeItem('tcc-defesa-deck:timer'));
    await pres.close();
    // impressão: uma página por slide, sem etapas ocultas
    await p.goto('about:blank');
    await p.goto(t.url('?print=main'), { waitUntil: 'load' });
    await p.waitForFunction(() => document.documentElement.dataset.printReady, null, { timeout: 30000 });
    const pages = await p.evaluate(() => document.querySelectorAll('.print__page').length);
    const brokenImgs = await p.evaluate(() => [...document.querySelectorAll('.print img')].filter((i) => !i.naturalWidth).length);
    R('impressão', `?print=main: ${N} páginas (uma por slide), imagens carregadas`, pages === N && brokenImgs === 0, `${pages} páginas, ${brokenImgs} imagens com falha`);
    // pré-carregamentos cancelados pela navegação: os arquivos existem em dist/ (no arquivo único, só data:)
    const uniqAb = [...new Set(aborted.splice(0))];
    const missingAb = uniqAb.filter((u) => (t.kind === 'standalone' ? !u.startsWith('data:') : !existsSync(resolve(ROOT, 'dist', decodeURIComponent(u.replace(t.base.replace(/index\.html$/, ''), '').split(/[?#]/)[0])))));
    R('console', 'pré-carregamentos cancelados pela navegação apontam para arquivos existentes', missingAb.length === 0, `${uniqAb.length} cancelados${missingAb.length ? `; ausentes: ${missingAb.slice(0, 3).join(', ')}` : ''}`);
    R('offline', 'nenhuma requisição externa', external.length === 0, external.slice(0, 5).join(', '));
    R('console', 'sem erros de console, de página ou de requisição', errs.length === 0, errs.slice(0, 5).join(' | '));
  } catch (e) {
    R('execução', 'exceção durante os testes', false, e.stack || e.message);
  } finally {
    await ctx.close();
    await t.close();
  }
}

/** Build público (npm run build:public → dist-public): sem notas privadas, gravação local nem caminhos da máquina. */
function publicBuildChecks() {
  const pubFile = resolve(ROOT, 'dist-public', 'index.html');
  if (!existsSync(pubFile)) {
    console.log('\n== Build público: dist-public ausente, verificações puladas (rode npm run build:public) ==');
    return;
  }
  console.log('\n== Build público (dist-public) ==');
  const R = (g, n, ok, d) => record('público', g, n, ok, d);
  const pub = readFileSync(pubFile, 'utf8');
  const loc = existsSync(resolve(ROOT, 'dist', 'index.html')) ? readFileSync(resolve(ROOT, 'dist', 'index.html'), 'utf8') : '';
  // amostras lidas das próprias notas privadas (private/notes, fora do Git): nenhum trecho fica escrito aqui
  const NOTES = resolve(ROOT, 'private', 'notes');
  const probes = [];
  if (existsSync(NOTES)) {
    // texto público (slides e dados) que as notas às vezes repetem: não serve de amostra
    let shared = '';
    const walk = (dir) => {
      for (const e of readdirSync(dir, { withFileTypes: true })) {
        const f = resolve(dir, e.name);
        if (e.isDirectory()) walk(f);
        else if (/\.(js|json)$/.test(e.name)) shared += readFileSync(f, 'utf8');
      }
    };
    walk(resolve(ROOT, 'src'));
    walk(resolve(ROOT, 'data'));
    // as notas da apresentação definitiva (gNN) ficam em lib/definitiva.js, fonte única do roteiro oral
    const files = readdirSync(NOTES).filter((x) => /^(s\d\d|d\d\d|f\d\d|x\d\d|a\d+|c\d+)-.*\.js$/.test(x));
    if (existsSync(resolve(NOTES, 'lib', 'definitiva.js'))) files.push('lib/definitiva.js');
    for (const f of files) {
      const src = readFileSync(resolve(NOTES, f), 'utf8');
      for (const [, txt] of src.matchAll(/'([^'\\$`\n]{40,})'/g)) if (!shared.includes(txt)) probes.push(txt);
    }
  }
  if (probes.length) {
    const inPub = probes.filter((x) => pub.includes(x));
    const inLoc = probes.filter((x) => loc.includes(x));
    R('publicação', 'notas privadas ausentes do build público (e presentes no build local de defesa)', inPub.length === 0 && (!loc || inLoc.length >= probes.length * 0.9), `trechos das notas no público: ${inPub.length}/${probes.length}; no local: ${loc ? `${inLoc.length}/${probes.length}` : 'dist ausente'}`);
  } else R('publicação', 'notas privadas: private/notes ausente nesta cópia, conferência pulada', true, 'sem notas para comparar');
  const paths = [/\b[A-Za-z]:(\\\\|\\|\/)+(Users|TCC)\b/i, /AppData/i].filter((re) => re.test(pub));
  R('publicação', 'sem caminhos absolutos da máquina no build público', paths.length === 0, paths.join(', '));
  R('publicação', 'sem gravação local da demonstração no build público', !existsSync(resolve(ROOT, 'dist-public', 'assets', 'videos', 'demonstracao.mp4')) && !pub.includes('demonstracao.mp4'));
}

publicBuildChecks();
defensePlanChecks();
const browser = await launch();
for (const kind of targets) {
  if (!suite || suite === 'completa') await runTarget(browser, kind);
  if (!suite || suite === '15min') await runDefense(browser, kind, '15min');
  if (!suite || suite === '20min') await runDefense(browser, kind, '20min');
  if (!suite || suite === 'consolidada') await runSingle(browser, kind, 'consolidada');
  if (!suite || suite === 'definitiva') await runSingle(browser, kind, 'definitiva');
}
await browser.close();

const failed = results.filter((r) => !r.ok);
mkdirSync(resolve(ROOT, 'logs'), { recursive: true });
writeFileSync(resolve(ROOT, 'logs', 'test-report.json'), JSON.stringify({ date: new Date().toISOString(), targets, total: results.length, failed: failed.length, results }, null, 2));
console.log(`\n${results.length - failed.length}/${results.length} verificações aprovadas${failed.length ? ` — ${failed.length} falha(s)` : ''}. Relatório: logs/test-report.json`);
process.exit(failed.length ? 1 : 0);
