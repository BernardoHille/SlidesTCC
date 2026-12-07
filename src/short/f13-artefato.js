/**
 * Versão de 15 min · slide 13: O artefato desenvolvido. Parte IV · Resultados (§4.5, §4.8; Tabelas 6 e 7).
 * Estado único, tema escuro, 70 s. Adaptado de src/defense/d13-artefato.js (que permanece inalterado).
 *
 * Composição: a integração das etapas anteriores em três componentes, cada um com uma captura real e a lista
 * curta de recursos (redação do brief, conferida no TCC; páginas nas notas):
 *  - Navegação espacial · Figura 71 (recorte sem a margem esquerda; p. 111): visita livre (p. 109), visita guiada
 *    (p. 110), minimapa (p. 79), orientação até a parada (p. 80, 112), módulos no mapa e no catálogo (p. 111);
 *  - Inspeção individual · Figura 76 inteira (p. 115): contorno amarelo (p. 78, 114), granito retirado da caixa e
 *    aproximado (p. 114), girar e aproximar em câmera própria, alternar objetos e etapas (p. 80, 122);
 *  - Conteúdos e animações · Figura 80 (p. 120): textos dos 27 módulos, fotografias das amostras no microscópio,
 *    narrações e clipes (Quadro 12, p. 116); dinâmica explicativa (p. 115), demonstrações visuais com tempos e
 *    intensidades definidos para a explicação (p. 73), sem calibração em relação ao experimento físico (p. 134).
 * Origem dos conteúdos no cabeçalho: equipe da exposição; vozes com o modo de voz do ChatGPT (p. 81, 152).
 * Faixa de números da Tabela 6 sem somar categorias; 29 dias da Tabela 7 como intervalo entre marcos.
 * Capturas na mesma altura, escala ≤ 1 (figCrop recusa ampliação). Números lidos de data/tables.json e conferidos.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd, sourceLine, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const T6 = table('tabela-06');
const T7 = table('tabela-07');

/** Quantidade de uma linha da Tabela 6; confere o trecho esperado. */
function q6(produto, expect) {
  const row = T6.rows.find((r) => r[1] === produto);
  if (!row) throw new Error(`f13: linha "${produto}" ausente na Tabela 6`);
  if (!row[2].includes(expect)) throw new Error(`f13: Tabela 6 "${produto}" = "${row[2]}", esperado "${expect}"`);
  return row[2];
}
q6('Itens publicados', '113 em 27 módulos');
q6('Modelos GLB únicos', '109 em 26 módulos');
q6('Modelos estáticos e animados', '95 estáticos · 14 animados');
q6('Clipes tridimensionais', '14 em 11 módulos');
q6('Faixas de narração e duração total', '125 em 24 módulos · 1 h 15 min 39 s');
const SPAN = T7.rows.find((r) => r[0] === 'Da captura à auditoria final');
if (!SPAN || !SPAN[1].includes('28 out. a 26 nov.') || !SPAN[1].includes('29 dias')) throw new Error('f13: intervalo da Tabela 7 ≠ 29 dias');
if (!/equipe da exposição/.test(R('conteudo-equipe').value) || !/modo de voz do ChatGPT/.test(R('narracao-gpt').value)) throw new Error('f13: cadeia das narrações divergente');
if (!/explicação/.test(R('tempos-explicacao').value) || !/sem calibração da dinâmica/.test(R('sem-calibracao').value)) throw new Error('f13: ressalva das animações divergente');

// capturas na mesma altura (H px no palco), escala ≤ 1
const H = 344;
const COMPONENTS = [
  {
    n: 71,
    rect: [120, 0, 1018, 640],
    label: 'Navegação espacial',
    alt: 'Vista da entrada em primeira pessoa, com minimapa e indicação da primeira etapa da visita guiada (Figura 71, recorte)',
    panel: ', recorte',
    feats: ['Exploração livre', 'Visita guiada', 'Minimapa', 'Orientação espacial', 'Indicação dos módulos'],
  },
  {
    n: 76,
    rect: [0, 0, 1331, 842],
    label: 'Inspeção individual',
    alt: 'Amostra de granito na caixa e depois retirada e aproximada, com controles de rotação e aproximação e miniaturas da coleção (Figura 76)',
    panel: '',
    feats: ['Destaque visual dos elementos', 'Manipulação dos modelos', 'Rotação e aproximação', 'Alternância entre objetos e etapas'],
  },
  {
    n: 80,
    rect: [0, 0, 930, 768],
    label: 'Conteúdos e animações',
    alt: 'Três instantes da animação do aquário com cobertura vegetal e o texto da narração correspondente (Figura 80)',
    panel: '',
    feats: ['Textos', 'Fotografias', 'Narrações', 'Animações', 'Representação educativa de fenômenos temporais'],
    note: `Demonstrações explicativas, não simulações físicas calibradas (p. ${pg(R('tempos-explicacao'))}, ${pg(R('sem-calibracao'))}).`,
  },
];

function column(c, i) {
  const f = figure(c.n);
  const k = Math.min(1, H / c.rect[3]);
  return h(
    'figure',
    { class: `f13__col f13__col--${c.n}`, style: { width: `${Math.round(c.rect[2] * k)}px` } },
    h('p', { class: 'f13__lab' }, h('span', { class: 'f13__ix t-num' }, String(i + 1)), c.label),
    figCrop({ n: c.n, rect: c.rect, scale: k, alt: c.alt }),
    h('ul', { class: 'f13__feats' }, c.feats.map((t) => h('li', {}, t))),
    c.note ? h('p', { class: 'f13__note' }, c.note) : null,
    h('figcaption', { class: 'f13__src' }, `${figureCaption(f)}${c.panel}. ${sourceLine(f)}`),
  );
}

function num(n, t, d) {
  return h('div', { class: 'f13__cell' }, h('p', { class: 'f13__n t-num' }, n), h('p', { class: 'f13__t' }, t), h('p', { class: 'f13__d' }, d));
}

export default {
  status: 'final',
  steps: 0,
  preload: COMPONENTS.map((c) => figure(c.n).file),
  render() {
    const aside = h(
      'div',
      { class: 'f13__aside' },
      h('p', { class: 'f13__integ' }, `Integra a cena otimizada, os modelos complementares e os conteúdos adaptados do roteiro (p. ${pg(R('modelos-acesso'))}).`),
      h('p', { class: 'f13__origin' }, `Conteúdo científico e educativo da equipe da exposição; vozes com o modo de voz do ChatGPT (p. ${pg(R('narracao-gpt'))}, ${pg(R('conteudo-equipe'))}).`),
    );
    const head = h('header', { class: 'f13__head' }, h('h2', { class: 'f13__title' }, 'O artefato desenvolvido'), aside);
    const cols = h('div', { class: 'f13__cols' }, COMPONENTS.map((c, i) => column(c, i)));
    const nums = h(
      'section',
      { class: 'f13__nums', 'aria-label': `Tabela 6 (TCC, p. ${T6.printedPage}) e Tabela 7 (p. ${T7.printedPage})` },
      num('27', 'módulos interativos', '113 itens de inspeção'),
      num('109', 'modelos 3D únicos', '95 estáticos e 14 animados'),
      num('14', 'clipes de animação', '11 com narração, 3 em ciclo'),
      num('125', 'faixas narradas', '1 h 15 min 39 s de narração'),
      h(
        'div',
        { class: 'f13__span' },
        h('p', { class: 'f13__sn t-num' }, '29 dias'),
        h('p', { class: 'f13__sd' }, 'entre a captura definitiva e a auditoria final: intervalo entre marcos documentados, não horas de dedicação efetiva'),
        h('p', { class: 'f13__src' }, `Fontes: Tabelas 6 e 7 (TCC, p. ${T6.printedPage} e ${T7.printedPage})`),
      ),
    );
    return h('div', { class: 'f13' }, head, h('div', { class: 'f13__stage' }, cols, nums, refsLine(['silva2026', 'openaisd'], { className: 'f13__refs' })));
  },
};
