/**
 * Slide 12 — Otimização e publicação web (definitivo, Etapa 3). Parte IV — Resultados (§4.4, com §3.3.4 e §3.3.6).
 *
 * Estados exclusivos (uma página por estado no PDF):
 *   0 · Compactação e quatro conceitos — barras proporcionais da Tabela 3 (PLY 742,8 MB × SOG v2 45,7 MB,
 *       −93,84%; a contagem de gaussianas não muda) e quatro conceitos distintos: SOG (compactação),
 *       LOD (níveis de detalhe), Streamed SOG (carregamento progressivo) e controle gráfico (ajuste de
 *       qualidade; Quadro 10 e controlador automático). Não são sinônimos.
 *   1 · Níveis de detalhe e carregamento — LOD 0 (referência) × LOD selecionado com as renderizações
 *       reais (Figura 65, recortes de 445 × 324 em tamanho nativo; Figura 64, vista geral a 0,66×).
 *       Os botões de nível formam a escada da Tabela 4 (barras proporcionais às gaussianas).
 *       Figura 40 (inicialização com LOD 3) e transferência após 8 s (barras proporcionais): apenas o
 *       modo Muito baixo transferiu menos que o SOG único. Ressalvas: ensaio local, sem repetição;
 *       dispositivos físicos distintos ainda exigem avaliação.
 * Nenhuma simulação de LOD por desfoque: todas as imagens são renderizações do ensaio (TCC).
 */
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, frame, rd, sourceLine, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { choiceGroup, createPairViewer } from '../components/pair-viewer.js';
import { stateRail, syncStates } from '../components/states.js';
import { academicFigure } from '../components/figure.js';

const R = (k) => rd(`resultados.${k}`);
const O = (k) => rd(`otimizacao.${k}`);
const pg = (it) => it.src.printedPage;
const num = (s) => Number(String(s).replace(/\./g, '').replace(',', '.'));
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);

const T3 = table('tabela-03');
const T4 = table('tabela-04');
const Q10 = frame('quadro-10');
const F40 = figure(40);

// Tabela 3 — cadeia da reconstrução adotada (linhas 2–4; a preliminar fica nas notas)
const CHAIN = [
  { row: T3.rows.find((r) => /selecionada/.test(r[0])), name: 'PLY da reconstrução selecionada', sub: '60.000 iterações' },
  { row: T3.rows.find((r) => /SuperSplat/.test(r[0])), name: 'PLY tratado no SuperSplat', sub: 'remoção de 41 gaussianas' },
  { row: T3.rows.find((r) => /SOG v2/.test(r[0])), name: 'SOG v2 de arquivo único', sub: 'exportação para o navegador', sog: true },
];
if (CHAIN.some((c) => !c.row)) throw new Error('Tabela 3 sem as linhas esperadas');
const MAX_MB = Math.max(...CHAIN.map((c) => num(c.row[2])));
const RED = O('sog-reducao').value; // 93,84%
// conferência: redução calculada a partir da Tabela 3 deve coincidir com o texto (p. 104)
const redCalc = (1 - num(CHAIN[2].row[2]) / num(CHAIN[1].row[2])) * 100;
if (Math.abs(redCalc - num(RED.replace('%', ''))) > 0.1) throw new Error(`Redução calculada ${redCalc.toFixed(2)}% ≠ ${RED}`);
if (CHAIN[1].row[1] !== CHAIN[2].row[1]) throw new Error('Tabela 3: SOG deveria conservar a contagem do PLY tratado');

// Tabela 4 — níveis
const LODS = T4.rows.map((r, i) => ({ id: String(i), name: r[0], g: r[1], red: r[2], redTxt: r[2] === '0' ? '0%' : `−${r[2]}%`, blocks: r[3], mb: r[4], panel: 'abcd'[i] }));
if (LODS.length !== 4) throw new Error('Tabela 4: esperados 4 níveis');
const G0 = num(LODS[0].g);

// transferência após 8 s (texto, p. 107) — valores lidos do banco de dados
const TR = (() => {
  const v = O('transferencia-8s').value;
  const single = v.match(/SOG único ([\d,]+) MB/)[1];
  const list = [...v.split('Streamed SOG:')[1].matchAll(/([A-ZÁ-Úa-zá-ú ]+?) ([\d,]+)/g)].map((m) => ({ name: m[1].trim(), mb: m[2] }));
  if (list.length !== 5) throw new Error('transferência: esperados 5 modos');
  return { single, list };
})();
const TR_MAX = Math.max(num(TR.single), ...TR.list.map((x) => num(x.mb)));

const FRAMINGS = [
  { id: '65', n: 65, label: 'Recorte equivalente', scale: 1 },
  { id: '64', n: 64, label: 'Vista geral', scale: 0.66 },
];
const STATES = ['Compactação e quatro conceitos', 'Níveis de detalhe e carregamento'];

function bars() {
  const W = 600;
  return h(
    'section',
    { class: 's12__size', 'aria-label': 'Tamanho dos arquivos (Tabela 3)' },
    h('p', { class: 's12__k' }, `Tamanho do arquivo · Tabela 3 (TCC, p. ${T3.printedPage})`),
    h(
      'ol',
      { class: 's12__bars' },
      CHAIN.map((c) =>
        h(
          'li',
          { class: c.sog ? 'is-sog' : '' },
          h('p', { class: 's12__bn' }, h('b', {}, c.name), h('span', {}, ` · ${c.sub}`)),
          h(
            'div',
            { class: 's12__brow' },
            h('span', { class: 's12__bar', style: { width: `${(num(c.row[2]) / MAX_MB) * W}px` } }),
            h('span', { class: 's12__bv t-num' }, `${c.row[2]} MB`),
          ),
          h('p', { class: 's12__bg t-num' }, `${c.row[1]} gaussianas`),
        ),
      ),
    ),
    h(
      'div',
      { class: 's12__red' },
      h('p', { class: 's12__redv t-num' }, `−${RED.replace('.', ',')}`),
      h('p', { class: 's12__redt' }, `no armazenamento do recurso tratado (p. ${pg(O('sog-reducao'))}). ${R('sog-conservou').value.replace(/\.$/, '')}: ${CHAIN[2].row[1]} (p. ${pg(R('sog-conservou'))}).`),
    ),
    h(
      'p',
      { class: 's12__caveat' },
      h('b', {}, 'Arquivo menor não significa cena mais leve. '),
      'A compactação reduz o volume a armazenar e transferir; a quantidade de gaussianas desenhadas e a carga de renderização dependem dos níveis de detalhe e do controle gráfico.',
    ),
  );
}

function concepts() {
  const q10 = Q10.rows.map((r) => `${r[0]} ${r[2].replace(' gaussianas', '')} · ${r[1]}`);
  const items = [
    { k: 'SOG v2', t: 'compactação', d: R('sog-compacta').value, src: `p. ${pg(R('sog-compacta'))}`, x: 'não muda a quantidade de gaussianas' },
    { k: 'LOD', t: 'níveis de detalhe', d: R('lod-def').value, src: `p. ${pg(R('lod-def'))}`, x: `4 níveis: ${LODS[0].g} → ${LODS[3].g} gaussianas (Tabela 4)` },
    { k: 'Streamed SOG', t: 'carregamento progressivo', d: `${R('streamed-blocos').value} ${R('streamed-solicita').value}`, src: `p. ${pg(R('streamed-blocos'))}–${pg(R('streamed-solicita'))}`, x: 'organiza a transferência; não garante transferir menos' },
    { k: 'Controle gráfico', t: 'ajuste de qualidade', d: 'Modos manuais fixam o orçamento de gaussianas e a escala da resolução. No Automático, o controlador reduz o orçamento de gaussianas ou a escala de resolução quando o desempenho permanece abaixo da meta.', src: `Quadro 10 e p. ${pg(R('controlador-reduz'))}`, x: q10.join(' | ') },
  ];
  return h(
    'section',
    { class: 's12__concepts', 'aria-label': 'Quatro conceitos distintos' },
    h('p', { class: 's12__k' }, 'Quatro recursos, quatro funções: não são sinônimos'),
    h(
      'ol',
      { class: 's12__clist' },
      items.map((it, i) =>
        h(
          'li',
          {},
          h('span', { class: 's12__cn t-num' }, String(i + 1)),
          h('div', {}, h('h3', { class: 's12__ck' }, it.k, h('span', {}, ` · ${it.t}`)), h('p', { class: 's12__cd' }, it.d, h('span', { class: 's12__pg' }, it.src)), h('p', { class: 's12__cx' }, it.x)),
        ),
      ),
    ),
    h('blockquote', { class: 's12__sum' }, `“${R('quatro-funcoes').value}”`, h('cite', {}, `TCC, p. ${pg(R('quatro-funcoes'))}`)),
  );
}

function transfer() {
  const W = 400;
  const row = (name, mb, cls) =>
    h('li', { class: cls }, h('span', { class: 's12__tn' }, name), h('span', { class: 's12__tbar', style: { width: `${(num(mb) / TR_MAX) * W}px` } }), h('span', { class: 's12__tv' }, h('span', { class: 't-num' }, `${mb} MB`), cls === 'is-less' ? h('b', {}, ' · único abaixo do SOG único') : null));
  return h(
    'section',
    { class: 's12__transfer', 'aria-label': 'Transferência após oito segundos (ensaio local)' },
    h('p', { class: 's12__k' }, `Transferido após 8 s · ensaio local (p. ${pg(O('transferencia-8s'))})`),
    h(
      'ol',
      { class: 's12__tlist' },
      row('SOG único', TR.single, 'is-single'),
      TR.list.map((x) => row(`Streamed · ${x.name}`, x.mb, num(x.mb) < num(TR.single) ? 'is-less' : '')),
    ),
    h('p', { class: 's12__tnote' }, `${R('apenas-muito-baixo').value} ${R('automatico-2-8').value}`),
  );
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [...['a', 'b', 'c', 'd'].flatMap((p) => [crop(65, p).file, crop(64, p).file]), F40.file],
  render(ctx) {
    const root = h('div', { class: 's12', 'data-state': '0' });
    const head = h('header', { class: 's12__head srail-head' }, h('h2', { class: 's12__title' }, 'Do arquivo de 742,8 MB ao navegador'), stateRail(STATES));

    const st0 = h(
      'div',
      { class: 's12__state s12__state--0', 'data-step': '0', 'data-step-until': '0', 'data-step-fx': 'fade' },
      bars(),
      concepts(),
      refsLine(['papantonakis2024', 'playcanvas2025', 'playcanvas2026'], { className: 's12__refs' }),
    );

    // ---------- estado 1
    const obs = h(
      'section',
      { class: 's12__obs' },
      h('p', { class: 's12__k' }, `Observado nos quatro níveis (TCC, p. ${pg(R('lod-reconhecivel'))}–${pg(R('lod-complementares'))})`),
      h('ul', { class: 's12__ol' }, [R('lod-reconhecivel').value, R('lod-evidentes').value, `${R('lod-substituicao').value} ${R('lod-complementares').value}`].map((t) => h('li', {}, t))),
    );
    const f40 = academicFigure({ n: 40, showCaption: false, className: 's12__f40', alt: 'Fluxo: índice espacial → preparação da sala com LOD 3 (299.497 gaussianas, 1 bloco) → entrada liberada → refinamento durante a visita entre LOD 0 e LOD 3' });
    const right = h(
      'aside',
      { class: 's12__right' },
      h('p', { class: 's12__k' }, 'Streamed SOG · inicialização e refinamento'),
      f40,
      h('p', { class: 's12__src' }, `${figureCaption(F40)}. ${sourceLine(F40)}`),
      transfer(),
      h(
        'div',
        { class: 's12__limits' },
        h('p', { class: 's12__k' }, 'Limites'),
        h('p', {}, `Ensaio local de 15 nov. 2026: Windows 11, RTX 3060, navegador baseado em Chromium com WebGPU, tela de 60 Hz e cache da aplicação vazio (p. ${pg(R('condicoes-ensaio-local'))}). ${R('dispositivos-avaliacao').value}`),
      ),
    );

    let left;
    if (ctx.print) {
      const k = 0.66;
      left = h(
        'div',
        { class: 's12__left' },
        h('p', { class: 's12__k' }, 'Níveis de detalhe · mesma câmera e resolução (Figura 65, recortes equivalentes)'),
        h(
          'div',
          { class: 's12__pgrid' },
          LODS.map((l) => {
            const c = crop(65, l.panel);
            return h(
              'figure',
              { class: 's12__pcell' },
              h('img', { src: c.file, alt: `Figura 65, ${l.name}`, width: Math.round(c.width * k), height: Math.round(c.height * k) }),
              h('figcaption', {}, h('b', {}, l.name), h('span', { class: 't-num' }, `${l.g} gaussianas · ${l.redTxt} · ${l.blocks} ${l.blocks === '1' ? 'bloco' : 'blocos'} · ${l.mb} MB`)),
            );
          }),
        ),
        h('p', { class: 's12__src' }, `${figureCaption(figure(65))}; contagens, blocos e tamanhos da Tabela 4 (p. ${T4.printedPage}). Recortes a 0,66× do tamanho extraído. ${sourceLine(figure(65))}`),
        obs,
      );
    } else {
      let fr = '65';
      let lod = '3';
      const pv = createPairViewer({ label: 'Nível de detalhe 0 e nível selecionado' });
      const srcEl = h('p', { class: 's12__src' });
      const framings = choiceGroup({
        label: 'Enquadramento',
        className: 's12__fr',
        items: FRAMINGS.map((f) => ({ id: f.id, content: [h('span', {}, f.label), h('span', { class: 's12__fig t-num' }, `Fig. ${f.n}`)] })),
        onSelect: (id) => update(id, lod),
      });
      const ladder = choiceGroup({
        label: 'Nível de detalhe exibido à direita',
        className: 's12__ladder',
        items: LODS.map((l) => ({
          id: l.id,
          content: [
            h('span', { class: 's12__ln' }, l.name),
            h('span', { class: 's12__lbar', 'aria-hidden': 'true' }, h('i', { style: { width: `${(num(l.g) / G0) * 100}%` } })),
            h('span', { class: 's12__lg t-num' }, `${l.g} gaussianas`),
            h('span', { class: 's12__lm t-num' }, `${l.redTxt} · ${l.blocks} ${l.blocks === '1' ? 'bloco' : 'blocos'} · ${l.mb} MB`),
          ],
        })),
        onSelect: (id) => update(fr, id),
      });
      function update(f, l) {
        fr = f;
        lod = l;
        const F = FRAMINGS.find((x) => x.id === f);
        const ref = crop(F.n, 'a');
        const L = LODS[Number(l)];
        const c = crop(F.n, L.panel);
        const zoom = { src: figure(F.n).file, caption: `${figureCaption(figure(F.n))}. ${sourceLine(figure(F.n))}` };
        pv.show({
          alignment: ref.alignment === 'matched' && c.alignment === 'matched' ? 'matched' : 'different',
          scale: F.scale,
          a: { src: ref.file, label: `${LODS[0].name} · referência`, short: LODS[0].name, sub: `${LODS[0].g} gaussianas`, width: ref.width, height: ref.height, zoom },
          b: { src: c.file, label: L.name, short: L.name, sub: `${L.g} gaussianas`, width: c.width, height: c.height, zoom },
        });
        framings.set(f);
        ladder.set(l);
        srcEl.textContent = `${figureCaption(figure(F.n))}. ${F.scale === 1 ? `Recortes de ${ref.width} × ${ref.height} pixels em tamanho extraído` : `Painéis de ${ref.width} × ${ref.height} pixels exibidos a ${String(F.scale).replace('.', ',')}×`}; contagens da Tabela 4. ${sourceLine(figure(F.n))}`;
        root.dataset.lod = l;
      }
      update(fr, lod);
      left = h(
        'div',
        { class: 's12__left' },
        h('div', { class: 's12__ctl' }, framings.el, pv.modeToggle),
        h('div', { class: 's12__ends', 'aria-hidden': 'true' }, h('span', {}, '← maior detalhe'), h('span', {}, 'menor complexidade →')),
        ladder.el,
        pv.el,
        srcEl,
        obs,
      );
    }
    const st1 = h('div', { class: 's12__state s12__state--1', 'data-step': '1', 'data-step-until': '1', 'data-step-fx': 'fade' }, left, right);

    root.append(head, h('div', { class: 's12__stage' }, st0, st1));
    return root;
  },
  onStep(step, section) {
    syncStates(section, '.s12', step);
  },
};
