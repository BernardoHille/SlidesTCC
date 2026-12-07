/**
 * Apresentação definitiva · slide 11 · O artefato desenvolvido (tema escuro, estado único).
 * Parte IV · Resultados (§4.5, §4.8; Tabelas 6 e 7). Origem: slide 16 da versão consolidada
 * (../final/k16-artefato.js), copiado com prefixo g11__ e simplificado.
 *
 * Três colunas, cada uma com uma captura na mesma altura (escala ≤ 1) e três palavras-chave:
 *  - Navegação · Figura 71 (p. 111), recorte: visita livre, visita guiada, minimapa;
 *  - Inspeção · Figura 76, painel (b) (p. 115): seleção, rotação, aproximação;
 *  - Conteúdos · Figura 80 inteira (p. 120): textos, narrações, animações.
 * O recorte da Figura 71 fica mais estreito que o da consolidada (sai o primeiro painel fotográfico, à
 * esquerda; ficam a vista da entrada, o minimapa e o painel da visita guiada) para que as três capturas
 * cresçam na mesma altura dentro da largura do palco.
 * Faixa de números (Tabela 6, p. 138): 27 módulos · 109 modelos 3D únicos · 14 clipes de animação ·
 * 125 faixas narradas; 29 dias (Tabela 7, p. 140) da captura definitiva à auditoria final.
 * Ressalvas preservadas, em frases curtas: conteúdo científico e educativo da equipe da exposição (p. 152);
 * animações como representações explicativas, não simulações físicas calibradas (p. 73 e 134), junto dos
 * 14 clipes; narrações gravadas com o modo de voz do ChatGPT (p. 81), junto das 125 faixas.
 * Saíram: listas longas de funcionalidades, legendas extensas, citações de página dentro dos blocos.
 */
import { h } from '../core/dom.js';
import { figure, rd, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const T6 = table('tabela-06');
const T7 = table('tabela-07');

/** Quantidade de uma linha da Tabela 6; confere o trecho esperado. */
function q6(produto, expect) {
  const row = T6.rows.find((r) => r[1] === produto);
  if (!row) throw new Error(`g11: linha "${produto}" ausente na Tabela 6`);
  if (!row[2].includes(expect)) throw new Error(`g11: Tabela 6 "${produto}" = "${row[2]}", esperado "${expect}"`);
  return row[2];
}
q6('Itens publicados', '113 em 27 módulos');
q6('Modelos GLB únicos', '109 em 26 módulos');
q6('Clipes tridimensionais', '14 em 11 módulos');
q6('Faixas de narração e duração total', '125 em 24 módulos');
const SPAN = T7.rows.find((r) => r[0] === 'Da captura à auditoria final');
if (!SPAN || !SPAN[1].includes('28 out. a 26 nov.') || !SPAN[1].includes('29 dias') || !/marcos/.test(SPAN[2])) throw new Error('g11: intervalo da Tabela 7 ≠ 29 dias entre marcos');
if (!/equipe da exposição/.test(R('conteudo-equipe').value) || !/modo de voz do ChatGPT/.test(R('narracao-gpt').value)) throw new Error('g11: cadeia das narrações divergente');
if (!/explicação/.test(R('tempos-explicacao').value) || !/sem calibração da dinâmica/.test(R('sem-calibracao').value)) throw new Error('g11: ressalva das animações divergente');
if (!/demonstrações visuais/.test(R('demonstracoes-completo').value)) throw new Error('g11: demonstrações visuais divergente');

// capturas na mesma altura (H px no palco), escala ≤ 1
const H = 496;
const COMPONENTS = [
  {
    n: 71,
    rect: [372, 0, 766, 640],
    label: 'Navegação',
    alt: 'Vista da entrada em primeira pessoa, com minimapa e indicação da primeira etapa da visita guiada (Figura 71, recorte)',
    panel: ', recorte',
    source: [/captura da aplicação publicada em 26 nov\. 2026/, 'Captura da aplicação publicada (2026)'],
    feats: ['Visita livre', 'Visita guiada', 'Minimapa'],
  },
  {
    n: 76,
    rect: [671, 32, 659, 804],
    label: 'Inspeção',
    alt: 'Amostra de granito retirada da caixa e aproximada, com controles de rotação e aproximação e miniaturas da coleção com o item selecionado em destaque (Figura 76, painel b)',
    panel: ', painel (b)',
    source: [/captura da aplicação publicada, realizada pelo autor \(2026\)/, 'Autor (2026)'],
    feats: ['Seleção', 'Rotação', 'Aproximação'],
  },
  {
    n: 80,
    rect: [0, 0, 930, 768],
    label: 'Conteúdos',
    alt: 'Três instantes da animação do aquário com cobertura vegetal e o texto da narração correspondente (Figura 80)',
    panel: '',
    source: [/capturas locais da aplicação.*\(2026\)/, 'Capturas locais da aplicação (2026)'],
    feats: ['Textos', 'Narrações', 'Animações'],
  },
];

function column(c) {
  const f = figure(c.n);
  if (!c.source[0].test(f.source)) throw new Error(`g11: fonte da Figura ${c.n} divergente ("${f.source}")`);
  const k = Math.floor(Math.min(1, H / c.rect[3]) * 1000) / 1000;
  return h(
    'figure',
    { class: `g11__col g11__col--${c.n}`, style: { width: `${Math.round(c.rect[2] * k)}px` } },
    h('p', { class: 'g11__lab' }, c.label),
    figCrop({ n: c.n, rect: c.rect, scale: k, alt: c.alt }),
    h('ul', { class: 'g11__feats' }, c.feats.map((t) => h('li', {}, t))),
    h('figcaption', { class: 'g11__src' }, `Figura ${f.number} (TCC, p. ${f.printedPage})${c.panel}. Fonte: ${c.source[1]}.`),
  );
}

function num(n, t, note) {
  return h(
    'div',
    { class: 'g11__cell' },
    h('p', { class: 'g11__n t-num' }, n),
    h('p', { class: 'g11__t' }, t),
    note ? h('p', { class: 'g11__note' }, note.map((line) => h('span', {}, line))) : null,
  );
}

// páginas das ressalvas (uma linha discreta no rodapé, em vez de citações dentro dos blocos)
const PAGES = [...new Set([pg(R('tempos-explicacao')), pg(R('narracao-gpt')), pg(R('sem-calibracao')), pg(R('conteudo-equipe'))])].sort((a, b) => a - b);
const pageList = `${PAGES.slice(0, -1).join(', ')} e ${PAGES[PAGES.length - 1]}`;

export default {
  status: 'final',
  steps: 0,
  preload: COMPONENTS.map((c) => figure(c.n).file),
  render() {
    const head = h(
      'header',
      { class: 'g11__head' },
      h('h2', { class: 'g11__title' }, 'O artefato desenvolvido'),
      h('p', { class: 'g11__origin' }, 'Conteúdo científico e educativo da equipe da exposição'),
    );
    const cols = h('div', { class: 'g11__cols' }, COMPONENTS.map((c) => column(c)));
    const nums = h(
      'section',
      { class: 'g11__nums', 'aria-label': `Tabela 6 (TCC, p. ${T6.printedPage}) e Tabela 7 (p. ${T7.printedPage})` },
      num('27', 'módulos'),
      num('109', 'modelos 3D únicos'),
      num('14', 'clipes de animação', ['representações explicativas,', 'não simulações físicas calibradas']),
      num('125', 'faixas narradas', ['gravadas com o modo de voz do ChatGPT']),
      h(
        'div',
        { class: 'g11__span' },
        h('p', { class: 'g11__sn t-num' }, '29 dias'),
        h('p', { class: 'g11__sd' }, 'da captura definitiva à auditoria final'),
      ),
    );
    const refs = refsLine(['silva2026', 'openaisd'], {
      className: 'g11__refs',
      extra: `Tabelas 6 e 7 (TCC, p. ${T6.printedPage} e ${T7.printedPage}); p. ${pageList}`,
    });
    return h('div', { class: 'g11' }, head, h('div', { class: 'g11__stage' }, cols, nums, refs));
  },
};
