/**
 * Defesa · slide 10 · Reconstrução por Gaussian Splatting (condensa o slide 11 da versão completa).
 * Parte IV · Resultados (§4.3, com §3.3.4).
 *
 * Composição única: fotografia de referência e os três treinamentos (30.000, 60.000 e 120.000
 * iterações) nos MESMOS enquadramentos da Figura 58 (recortes "matched" de 745 × 383 pixels,
 * exibidos a 0,8×, sem ampliação, sem filtros). Uma síntese curta por treinamento, conforme o TCC
 * (p. 99, 101 e 103); 60.000 destacado como selecionado. Indicador discreto de cerca de 3 milhões de
 * gaussianas (Tabelas 2 e 3) e a ressalva das diferenças de configuração (Quadro 7).
 * Figuras 59–61, Quadros 6–7, Tabela 2 integral, PSNR e critérios completos: versão completa
 * (slide 11) e apêndices A4, A5 e A7. Clicar em um painel abre a Figura 58 inteira (sem estados).
 */
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, frame, rd, sourceLine, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';

const R = (k) => rd(`resultados.${k}`);
const RC = (k) => rd(`reconstrucao.${k}`);
const pg = (it) => it.src.printedPage;

const N = 58;
const SCALE = 0.8; // painéis de 745 × 383 exibidos a 0,8× (nunca acima do tamanho extraído)
const T2 = table('tabela-02');
const T3 = table('tabela-03');
const Q7 = frame('quadro-07');

// contagens: Tabela 2 (PLY de cada treinamento) e Tabela 3 (representação tratada)
const T3_SEL = T3.rows.find((r) => /selecionada/.test(r[0]));
const T3_TRAT = T3.rows.find((r) => /SuperSplat/.test(r[0]));
if (!T3_SEL || !T3_TRAT) throw new Error('Tabela 3 sem as linhas esperadas');
if (T3_SEL[1] !== RC('gaussianas-60k').value || T3_TRAT[1] !== RC('gaussianas-tratadas').value) throw new Error('Tabela 3 ≠ research-data (60k / tratada)');
const COUNTS = T2.rows.filter((r) => !/preliminar/.test(r[0])).map((r) => Number(r[2].replace(/\./g, '')));
if (COUNTS.length !== 3 || COUNTS.some((c) => Math.abs(c - 3e6) > 2e4)) throw new Error('Tabela 2: contagens fora de "cerca de 3 milhões"');
// Quadro 7: o 30.000 comparativo difere do 60.000/120.000 na supervisão por profundidade
if (!Q7.rows.some((r) => /profundidade/.test(r[0]) && r[2] !== r[3])) throw new Error('Quadro 7: diferença de configuração não encontrada');

// sínteses (redação condensada do TCC; páginas no rodapé de fontes)
const PANELS = [
  { panel: 'a', label: 'Fotografia de referência' },
  { panel: 'b', label: '30.000 iterações', read: 'contornos e texturas menos definidos', src: R('obs-30-60') },
  { panel: 'c', label: '60.000 iterações', read: 'atendeu melhor à finalidade documental e à integração na aplicação', src: RC('criterio-60k'), selected: true },
  { panel: 'd', label: '120.000 iterações', read: 'ganhos locais, mas também manchas e feições alongadas', src: R('ganhos-120k') },
];
// conferência mínima das sínteses contra o texto verificado
if (!/contornos e texturas/.test(R('obs-30-60').value)) throw new Error('obs-30-60 inesperado');
if (!/finalidade documental e à integração da cena na aplicação/.test(RC('criterio-60k').value)) throw new Error('criterio-60k inesperado');
if (!/ganhos locais de definição e também regiões com manchas e feições alongadas/.test(R('ganhos-120k').value)) throw new Error('ganhos-120k inesperado');

export default {
  status: 'final',
  steps: 0,
  preload: PANELS.map((p) => crop(N, p.panel).file),
  render() {
    const f = figure(N);
    const zoom = { src: f.file, caption: `${figureCaption(f)}. ${sourceLine(f)}` };
    const cells = PANELS.map((p) => {
      const c = crop(N, p.panel);
      const img = h('img', {
        src: c.file,
        alt: `Figura ${N}, ${c.label}`,
        width: Math.round(c.width * SCALE),
        height: Math.round(c.height * SCALE),
        decoding: 'async',
        draggable: 'false',
      });
      const frameEl = h('div', { class: 'd10__img', title: 'Ampliar a Figura 58' }, img);
      frameEl.addEventListener('click', () => frameEl.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: zoom })));
      return h(
        'figure',
        { class: `d10__cell ${p.selected ? 'is-selected' : ''} ${p.panel === 'a' ? 'is-ref' : ''}` },
        frameEl,
        h(
          'figcaption',
          { class: 'd10__cap' },
          h('span', { class: 'd10__label' }, h('b', {}, p.label), p.selected ? h('span', { class: 'pair__badge' }, 'selecionada') : null),
          p.read ? h('span', { class: 'd10__read' }, p.read) : h('span', { class: 'd10__read d10__read--ref' }, 'mesmo enquadramento nos quatro painéis'),
        ),
      );
    });

    const side = h(
      'aside',
      { class: 'd10__side' },
      h(
        'section',
        { class: 'd10__count' },
        h('p', { class: 's11__k' }, 'Cada reconstrução · Spirula Studio'),
        h('p', { class: 'd10__big' }, h('span', { class: 't-num' }, '≈ 3'), ' milhões de gaussianas'),
        h(
          'dl',
          { class: 'd10__dl' },
          h('div', {}, h('dt', { class: 't-num' }, T3_SEL[1]), h('dd', {}, 'reconstrução selecionada')),
          h('div', {}, h('dt', { class: 't-num' }, T3_TRAT[1]), h('dd', {}, 'representação tratada')),
        ),
      ),
      h(
        'div',
        { class: 'd10__caveat' },
        h('p', {}, 'Os ensaios também apresentaram diferenças de configuração.'),
        h('p', { class: 'd10__cnote' }, `Quadro 7 (TCC, p. ${Q7.printedPage}) · apêndices A4 e A5`),
      ),
      h(
        'p',
        { class: 's11__src d10__source' },
        `${figureCaption(f)}. Painéis de 745 × 383 pixels exibidos a 0,8×. ${sourceLine(f)} Sínteses: TCC, p. ${pg(R('obs-30-60'))}, ${pg(R('ganhos-120k'))} e ${pg(RC('criterio-60k'))}; contagens: Tabelas 2 e 3.`,
      ),
      refsLine(['kerbl2023', 'spirula2026a'], { className: 'd10__refs' }),
    );

    return h(
      'div',
      { class: 'd10' },
      h('header', { class: 'd10__head srail-head' }, h('h2', { class: 's11__title' }, 'Três treinamentos, a mesma fotografia')),
      h('div', { class: 'd10__stage' }, h('div', { class: 'd10__grid' }, cells), side),
    );
  },
};
