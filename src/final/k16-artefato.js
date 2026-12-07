/**
 * Versão consolidada · slide 16 · O artefato desenvolvido (tema escuro, estado único).
 * Parte IV · Resultados (§4.5, §4.8; Tabelas 6 e 7). Origem: A p. 21–24 (s14 e s15, estados 0 e 1) reunidas
 * na composição de três colunas de B p. 13 (f13), copiada com prefixo k16__.
 *
 * Três componentes, cada um com uma captura grande na mesma altura (436 px, escala ≤ 1):
 *  - Navegação espacial · Figura 71 (A p. 21; recorte sem a margem esquerda, p. 111): vista em primeira pessoa
 *    (caminhada com colisão, p. 111), visita livre e visita guiada (p. 109–110), minimapa (p. 111);
 *  - Inspeção individual · Figura 76, painel (b) (A p. 22; p. 115): seleção dos objetos e destaque visual
 *    (p. 114), rotação e aproximação, manipulação dos modelos GLB (p. 114). Avaliada a Figura 76 inteira
 *    (a: amostra na caixa; b: retirada e aproximada): na mesma altura ocuparia cerca de 716 px, o dobro da
 *    coluna, e obrigaria a reduzir as três capturas; o painel (b) já mostra a amostra manipulada, a barra de
 *    rotação e aproximação e as miniaturas da coleção com o item selecionado em destaque;
 *  - Conteúdos e animações · Figura 80 inteira (A p. 23; p. 120): textos, fotografias (amostras no microscópio
 *    digital, p. 81 e Quadro 12, p. 116), narrações e animações (Resumo; Quadro 12), com a representação
 *    educativa dos fenômenos e a ressalva: demonstrações explicativas (p. 73), sem calibração da dinâmica em
 *    relação ao experimento físico (p. 134).
 * Cabeçalho: conteúdo científico e educativo da equipe da exposição (p. 152; Silva et al., 2026).
 * Faixa de números (como em f13): 27 módulos · 109 modelos 3D únicos · 14 clipes · 125 faixas (Tabela 6, p. 138),
 * com o crédito das vozes (modo de voz do ChatGPT, p. 81), e 29 dias (Tabela 7, p. 140) como intervalo entre
 * marcos documentados, não horas de trabalho. Listas completas e arquitetura ficam no material suplementar
 * (chaves x25 e x14).
 */
import { h } from '../core/dom.js';
import { figure, rd, sourceLine, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const T6 = table('tabela-06');
const T7 = table('tabela-07');

/** Quantidade de uma linha da Tabela 6; confere o trecho esperado. */
function q6(produto, expect) {
  const row = T6.rows.find((r) => r[1] === produto);
  if (!row) throw new Error(`k16: linha "${produto}" ausente na Tabela 6`);
  if (!row[2].includes(expect)) throw new Error(`k16: Tabela 6 "${produto}" = "${row[2]}", esperado "${expect}"`);
  return row[2];
}
q6('Itens publicados', '113 em 27 módulos');
q6('Modelos GLB únicos', '109 em 26 módulos');
q6('Clipes tridimensionais', '14 em 11 módulos');
q6('Faixas de narração e duração total', '125 em 24 módulos');
const SPAN = T7.rows.find((r) => r[0] === 'Da captura à auditoria final');
if (!SPAN || !SPAN[1].includes('28 out. a 26 nov.') || !SPAN[1].includes('29 dias') || !/marcos/.test(SPAN[2])) throw new Error('k16: intervalo da Tabela 7 ≠ 29 dias entre marcos');
if (!/equipe da exposição/.test(R('conteudo-equipe').value) || !/modo de voz do ChatGPT/.test(R('narracao-gpt').value)) throw new Error('k16: cadeia das narrações divergente');
if (!/explicação/.test(R('tempos-explicacao').value) || !/sem calibração da dinâmica/.test(R('sem-calibracao').value)) throw new Error('k16: ressalva das animações divergente');
if (!/demonstrações visuais/.test(R('demonstracoes-completo').value)) throw new Error('k16: demonstrações visuais divergente');
if (!/contorno amarelo/.test(R('contorno-amarelo').value) || !/ampliar, girar/.test(R('glb-girar').value)) throw new Error('k16: inspeção individual divergente');

// capturas na mesma altura (H px no palco), escala ≤ 1
const H = 436;
const COMPONENTS = [
  {
    n: 71,
    rect: [120, 0, 1018, 640],
    label: 'Navegação espacial',
    alt: 'Vista da entrada em primeira pessoa, com minimapa e indicação da primeira etapa da visita guiada (Figura 71, recorte)',
    panel: ', recorte',
    feats: ['Vista em primeira pessoa', 'Visita livre', 'Visita guiada', 'Minimapa'],
  },
  {
    n: 76,
    rect: [671, 32, 659, 804],
    label: 'Inspeção individual',
    alt: 'Amostra de granito retirada da caixa e aproximada, com controles de rotação e aproximação e miniaturas da coleção com o item selecionado em destaque (Figura 76, painel b)',
    panel: ', painel (b)',
    feats: ['Seleção dos objetos', 'Destaque visual', 'Rotação e aproximação', 'Manipulação dos modelos'],
  },
  {
    n: 80,
    rect: [0, 0, 930, 768],
    label: 'Conteúdos e animações',
    alt: 'Três instantes da animação do aquário com cobertura vegetal e o texto da narração correspondente (Figura 80)',
    panel: '',
    feats: ['Textos', 'Fotografias', 'Narrações', 'Animações'],
    note: ['Representação educativa dos fenômenos', ': demonstrações explicativas, não simulações físicas calibradas'],
    notePg: ` (p. ${pg(R('tempos-explicacao'))} e ${pg(R('sem-calibracao'))})`,
  },
];

function column(c, i) {
  const f = figure(c.n);
  const k = Math.floor(Math.min(1, H / c.rect[3]) * 1000) / 1000;
  return h(
    'figure',
    { class: `k16__col k16__col--${c.n}`, style: { width: `${Math.round(c.rect[2] * k)}px` } },
    h('p', { class: 'k16__lab' }, h('span', { class: 'k16__ix t-num' }, String(i + 1)), c.label),
    figCrop({ n: c.n, rect: c.rect, scale: k, alt: c.alt }),
    h('ul', { class: 'k16__feats' }, c.feats.map((t) => h('li', {}, t))),
    c.note ? h('p', { class: 'k16__note' }, h('b', {}, c.note[0]), c.note[1], h('span', { class: 'k16__pg' }, c.notePg)) : null,
    h('figcaption', { class: 'k16__src' }, `Figura ${f.number} (TCC, p. ${f.printedPage})${c.panel}. ${sourceLine(f)}`),
  );
}

function num(n, t, credit) {
  return h(
    'div',
    { class: 'k16__cell' },
    h('p', { class: 'k16__n t-num' }, n),
    h('p', { class: 'k16__t' }, t),
    credit ? h('p', { class: 'k16__credit' }, credit) : null,
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: COMPONENTS.map((c) => figure(c.n).file),
  render() {
    const head = h(
      'header',
      { class: 'k16__head' },
      h('h2', { class: 'k16__title' }, 'O artefato desenvolvido'),
      h(
        'p',
        { class: 'k16__origin' },
        'Conteúdo científico e educativo da equipe da exposição',
        h('span', { class: 'k16__cite' }, ` (Silva et al., 2026; TCC, p. ${pg(R('conteudo-equipe'))})`),
      ),
    );
    const cols = h('div', { class: 'k16__cols' }, COMPONENTS.map((c, i) => column(c, i)));
    const nums = h(
      'section',
      { class: 'k16__nums', 'aria-label': `Tabela 6 (TCC, p. ${T6.printedPage}) e Tabela 7 (p. ${T7.printedPage})` },
      num('27', 'módulos'),
      num('109', 'modelos 3D únicos'),
      num('14', 'clipes de animação'),
      num('125', 'faixas narradas', `Vozes: modo de voz do ChatGPT (OpenAI, [s. d.]; TCC, p. ${pg(R('narracao-gpt'))})`),
      h(
        'div',
        { class: 'k16__span' },
        h('p', { class: 'k16__sn t-num' }, '29 dias'),
        h('p', { class: 'k16__sd' }, 'da captura definitiva à auditoria final'),
        h('p', { class: 'k16__sq' }, 'intervalo entre marcos documentados, não horas de trabalho'),
        h('p', { class: 'k16__src' }, `Fontes: Tabelas 6 e 7 (TCC, p. ${T6.printedPage} e ${T7.printedPage}); p. 149.`),
      ),
    );
    return h('div', { class: 'k16' }, head, h('div', { class: 'k16__stage' }, cols, nums, refsLine(['silva2026', 'openaisd'], { className: 'k16__refs' })));
  },
};
