/**
 * Defesa · slide 13: O artefato desenvolvido (condensa os slides 14, 15 e 16 da versão completa).
 * Parte IV · Resultados (§4.5, §4.8; Tabelas 6 e 7). Estado único, tema escuro.
 *
 * Composição editorial, imagens primeiro:
 *  - três capturas reais em tamanho grande, mesma altura, sem ampliação: navegação espacial (Figura 71, inteira),
 *    inspeção individual (Figura 76, painel b) e conteúdos e animações (Figura 80, inteira), com legenda e fonte;
 *  - origem dos conteúdos no cabeçalho: conteúdo científico e educativo da equipe da exposição; vozes gravadas
 *    com o modo de voz do ChatGPT (p. 81, 152). Os conteúdos NÃO são apresentados como produzidos por IA;
 *  - faixa de números da Tabela 6 (27 módulos, 109 modelos, 14 clipes, 125 faixas, com 113 itens e 1 h 15 min 39 s
 *    como apoio), sem somar categorias; "29 dias" da Tabela 7 como intervalo entre marcos, não tempo de dedicação.
 * Arquitetura, controles, sequência de inspeção, Quadro 9, sincronização, linha do tempo e procedência dos GLB ficam
 * na versão completa (slides 14–16) e nos apêndices A9 e A11.
 * Todos os números são lidos de data/tables.json e conferidos ao carregar.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd, sourceLine, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const T6 = table('tabela-06');
const T7 = table('tabela-07');

/** Quantidade de uma linha da Tabela 6 pelo produto/indicador; confere o trecho esperado. */
function q6(produto, expect) {
  const row = T6.rows.find((r) => r[1] === produto);
  if (!row) throw new Error(`d13: linha "${produto}" ausente na Tabela 6`);
  if (!row[2].includes(expect)) throw new Error(`d13: Tabela 6 "${produto}" = "${row[2]}", esperado "${expect}"`);
  return row[2];
}
q6('Itens publicados', '113 em 27 módulos');
q6('Modelos GLB únicos', '109 em 26 módulos');
q6('Modelos estáticos e animados', '95 estáticos · 14 animados');
q6('Clipes tridimensionais', '14 em 11 módulos');
q6('Faixas de narração e duração total', '125 em 24 módulos · 1 h 15 min 39 s');
const SPAN = T7.rows.find((r) => r[0] === 'Da captura à auditoria final');
if (!SPAN || !SPAN[1].includes('28 out. a 26 nov.') || !SPAN[1].includes('29 dias')) throw new Error('d13: intervalo da Tabela 7 ≠ 29 dias');
if (!/29 dias/.test(R('captura-auditoria').value)) throw new Error('d13: resultados.captura-auditoria sem "29 dias"');
if (!/equipe da exposição/.test(R('conteudo-equipe').value) || !/modo de voz do ChatGPT/.test(R('narracao-gpt').value)) throw new Error('d13: cadeia das narrações divergente');

// capturas na mesma altura (H = 416 px), escala ≤ 1 (figCrop recusa ampliação)
const H = 416;
const SHOTS = [
  { n: 71, rect: [0, 0, 1138, 640], label: 'Navegação espacial', alt: 'Vista da entrada com minimapa e indicação da primeira etapa guiada (Figura 71)', panel: '' },
  { n: 76, rect: [670, 100, 661, 736], label: 'Inspeção individual', alt: 'Granito retirado da caixa e aproximado na inspeção (Figura 76b)', panel: ': (b) após a manipulação' },
  { n: 80, rect: [0, 0, 930, 768], label: 'Conteúdos e animações', alt: 'Três instantes da animação do aquário com o texto correspondente (Figura 80)', panel: '' },
];

function shot(s) {
  const f = figure(s.n);
  const k = Math.min(1, H / s.rect[3]);
  return h(
    'figure',
    { class: `d13__shot d13__shot--${s.n}`, style: { width: `${Math.round(s.rect[2] * k)}px` } },
    h('p', { class: 'd13__lab' }, s.label),
    figCrop({ n: s.n, rect: s.rect, scale: k, alt: s.alt }),
    h('figcaption', { class: 'd13__src' }, `${figureCaption(f)}${s.panel}. ${sourceLine(f)}`),
  );
}

function num(n, t, d) {
  return h('div', { class: 'd13__cell' }, h('p', { class: 'd13__n t-num' }, n), h('p', { class: 'd13__t' }, t), d ? h('p', { class: 'd13__d' }, d) : null);
}

export default {
  status: 'final',
  steps: 0,
  preload: SHOTS.map((s) => figure(s.n).file),
  render() {
    const origin = h('p', { class: 'd13__origin' }, `Conteúdo científico e educativo elaborado pela equipe da exposição; vozes gravadas com o modo de voz do ChatGPT (p. ${pg(R('narracao-gpt'))}, ${pg(R('conteudo-equipe'))}).`);
    const head = h('header', { class: 'd13__head' }, h('h2', { class: 'd13__title' }, 'O artefato desenvolvido'), origin);
    const shots = h('div', { class: 'd13__shots' }, SHOTS.map((s) => shot(s)));
    const nums = h(
      'section',
      { class: 'd13__nums', 'aria-label': `Tabela 6 (TCC, p. ${T6.printedPage}) e Tabela 7 (p. ${T7.printedPage})` },
      num('27', 'módulos interativos', '113 itens de inspeção'),
      num('109', 'modelos 3D únicos', '95 estáticos e 14 animados'),
      num('14', 'clipes de animação', '11 com narração, 3 em ciclo'),
      num('125', 'faixas narradas', '1 h 15 min 39 s no total'),
      h(
        'div',
        { class: 'd13__span' },
        h('p', { class: 'd13__sn t-num' }, '29 dias'),
        h('p', { class: 'd13__sd' }, 'entre a captura definitiva e a auditoria da aplicação: intervalo entre marcos documentados, não tempo de dedicação'),
        h('p', { class: 'd13__src' }, `Fontes: Tabelas 6 e 7 (TCC, p. ${T6.printedPage} e ${T7.printedPage})`),
      ),
    );
    return h('div', { class: 'd13' }, head, h('div', { class: 'd13__stage' }, shots, nums, refsLine(['silva2026', 'openaisd'], { className: 'd13__refs' })));
  },
};
