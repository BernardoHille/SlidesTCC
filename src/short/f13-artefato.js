/**
 * Versão de 15 min · slide 13: O artefato desenvolvido. Parte IV · Resultados (§4.5, §4.8; Tabelas 6 e 7).
 * Estado único, tema escuro, 45 s. Revisão de síntese (dez. 2026).
 *
 * Composição: três componentes, cada um com uma captura grande e três ou quatro palavras-chave:
 *  - Navegação espacial · Figura 71 (recorte sem a margem esquerda; p. 111): visita livre e visita guiada
 *    (p. 109–110), minimapa (p. 111);
 *  - Inspeção individual · Figura 76, painel (b) (p. 115): granito retirado da caixa e aproximado (p. 114–115),
 *    girar e aproximar (p. 114), alternância entre objetos (Quadro 14, req. 7, p. 136);
 *  - Conteúdos e animações · Figura 80 inteira (p. 120): textos, imagens, narrações e animações (Resumo, p. 3;
 *    Quadro 12, p. 116), com a ressalva: demonstrações explicativas (p. 73), sem calibração da dinâmica em
 *    relação ao experimento físico (p. 134).
 * Cabeçalho: conteúdo científico e educativo da equipe da exposição (p. 152; Silva et al., 2026).
 * Faixa de números da Tabela 6 (p. 138): 27 módulos · 109 modelos 3D únicos · 14 clipes · 125 faixas, com o
 * crédito das vozes (modo de voz do ChatGPT, p. 81); 29 dias da Tabela 7 (p. 140) como intervalo entre marcos
 * documentados (captura definitiva → auditoria final, p. 149), não horas de trabalho (p. 140).
 * Saíram para o slide suplementar A19 (x25, slide 13 da revisão anterior): 113 itens, 95 estáticos e 14 animados,
 * 11 clipes com narração e 3 em ciclo, 1 h 15 min 39 s, as listas completas dos recursos e a Figura 76 inteira.
 * Capturas na mesma altura, escala ≤ 1 (figCrop recusa ampliação). Números lidos de data/tables.json e conferidos.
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
  if (!row) throw new Error(`f13: linha "${produto}" ausente na Tabela 6`);
  if (!row[2].includes(expect)) throw new Error(`f13: Tabela 6 "${produto}" = "${row[2]}", esperado "${expect}"`);
  return row[2];
}
q6('Itens publicados', '113 em 27 módulos');
q6('Modelos GLB únicos', '109 em 26 módulos');
q6('Clipes tridimensionais', '14 em 11 módulos');
q6('Faixas de narração e duração total', '125 em 24 módulos');
const SPAN = T7.rows.find((r) => r[0] === 'Da captura à auditoria final');
if (!SPAN || !SPAN[1].includes('28 out. a 26 nov.') || !SPAN[1].includes('29 dias') || !/marcos/.test(SPAN[2])) throw new Error('f13: intervalo da Tabela 7 ≠ 29 dias entre marcos');
if (!/equipe da exposição/.test(R('conteudo-equipe').value) || !/modo de voz do ChatGPT/.test(R('narracao-gpt').value)) throw new Error('f13: cadeia das narrações divergente');
if (!/explicação/.test(R('tempos-explicacao').value) || !/sem calibração da dinâmica/.test(R('sem-calibracao').value)) throw new Error('f13: ressalva das animações divergente');

// capturas na mesma altura (H px no palco), escala ≤ 1
const H = 436;
const COMPONENTS = [
  {
    n: 71,
    rect: [120, 0, 1018, 640],
    label: 'Navegação espacial',
    alt: 'Vista da entrada em primeira pessoa, com minimapa e indicação da primeira etapa da visita guiada (Figura 71, recorte)',
    panel: ', recorte',
    feats: ['Visita livre', 'Visita guiada', 'Minimapa'],
  },
  {
    n: 76,
    rect: [671, 32, 659, 804],
    label: 'Inspeção individual',
    alt: 'Amostra de granito retirada da caixa e aproximada, com controles de rotação e aproximação e miniaturas da coleção (Figura 76, painel b)',
    panel: ', painel (b)',
    feats: ['Retirada da caixa', 'Rotação e aproximação', 'Alternância entre objetos'],
  },
  {
    n: 80,
    rect: [0, 0, 930, 768],
    label: 'Conteúdos e animações',
    alt: 'Três instantes da animação do aquário com cobertura vegetal e o texto da narração correspondente (Figura 80)',
    panel: '',
    feats: ['Textos', 'Imagens', 'Narrações', 'Animações'],
    note: 'Demonstrações explicativas, não simulações físicas calibradas',
    notePg: ` (p. ${pg(R('tempos-explicacao'))} e ${pg(R('sem-calibracao'))})`,
  },
];

function column(c, i) {
  const f = figure(c.n);
  const k = Math.floor(Math.min(1, H / c.rect[3]) * 1000) / 1000;
  return h(
    'figure',
    { class: `f13__col f13__col--${c.n}`, style: { width: `${Math.round(c.rect[2] * k)}px` } },
    h('p', { class: 'f13__lab' }, h('span', { class: 'f13__ix t-num' }, String(i + 1)), c.label),
    figCrop({ n: c.n, rect: c.rect, scale: k, alt: c.alt }),
    h('ul', { class: 'f13__feats' }, c.feats.map((t) => h('li', {}, t))),
    c.note ? h('p', { class: 'f13__note' }, c.note, h('span', { class: 'f13__pg' }, c.notePg)) : null,
    h('figcaption', { class: 'f13__src' }, `Figura ${f.number} (TCC, p. ${f.printedPage})${c.panel}. ${sourceLine(f)}`),
  );
}

function num(n, t, credit) {
  return h(
    'div',
    { class: 'f13__cell' },
    h('p', { class: 'f13__n t-num' }, n),
    h('p', { class: 'f13__t' }, t),
    credit ? h('p', { class: 'f13__credit' }, credit) : null,
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: COMPONENTS.map((c) => figure(c.n).file),
  render() {
    const head = h(
      'header',
      { class: 'f13__head' },
      h('h2', { class: 'f13__title' }, 'O artefato desenvolvido'),
      h(
        'p',
        { class: 'f13__origin' },
        'Conteúdo científico e educativo da equipe da exposição',
        h('span', { class: 'f13__cite' }, ` (Silva et al., 2026; TCC, p. ${pg(R('conteudo-equipe'))})`),
      ),
    );
    const cols = h('div', { class: 'f13__cols' }, COMPONENTS.map((c, i) => column(c, i)));
    const nums = h(
      'section',
      { class: 'f13__nums', 'aria-label': `Tabela 6 (TCC, p. ${T6.printedPage}) e Tabela 7 (p. ${T7.printedPage})` },
      num('27', 'módulos'),
      num('109', 'modelos 3D únicos'),
      num('14', 'clipes de animação'),
      num('125', 'faixas narradas', `Vozes: modo de voz do ChatGPT (OpenAI, [s. d.]; TCC, p. ${pg(R('narracao-gpt'))})`),
      h(
        'div',
        { class: 'f13__span' },
        h('p', { class: 'f13__sn t-num' }, '29 dias'),
        h('p', { class: 'f13__sd' }, 'da captura definitiva à auditoria final'),
        h('p', { class: 'f13__sq' }, 'intervalo entre marcos documentados, não horas de trabalho'),
        h('p', { class: 'f13__src' }, `Fontes: Tabelas 6 e 7 (TCC, p. ${T6.printedPage} e ${T7.printedPage}); p. 149.`),
      ),
    );
    return h('div', { class: 'f13' }, head, h('div', { class: 'f13__stage' }, cols, nums, refsLine(['silva2026', 'openaisd'], { className: 'f13__refs' })));
  },
};
