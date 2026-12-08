/**
 * Apresentação definitiva · slide 14 · Avaliação do artefato (tema claro, estado único).
 * Parte IV · Resultados (§3.5, §3.7, §4.7; Quadros 13 e 14). Origem: slide 18 da versão consolidada
 * (../final/k18-avaliacao.js), copiado com prefixo g14__ e simplificado.
 *
 * Composição:
 *  - procedimento: 8 unidades de inspeção documental (Quadro 13, p. 124), 27 módulos verificados funcionalmente
 *    (p. 136) e 79 testes automatizados aprovados (p. 137), com a delimitação pedida pelo autor: avaliação
 *    técnica, documental e funcional, realizada pelo pesquisador, sem estudo com visitantes (p. 90 e 153);
 *  - os 12 requisitos do Quadro 14 (p. 136) em 12 segmentos rotulados (número, nome e símbolo; padrão hachurado
 *    e a palavra "parcial" nos dois parciais, nunca só cor): 10 atendidos, 2 parcialmente atendidos,
 *    0 não atendidos, sem nota global nem porcentagem;
 *  - as duas limitações, sob os segmentos 2 e 8, com os textos pedidos pelo autor: consistência visual
 *    (irregularidades em regiões de alto contraste) e conteúdo educativo (conferência semântica por amostragem).
 * Saíram: as quatro dimensões do Quadro 11 (competiam com os resultados), os textos explicativos, as citações
 * de página dentro dos blocos e as chamadas para o material suplementar. As páginas ficam em uma linha no rodapé.
 * Contagens lidas de data/frames.json e conferidas ao carregar.
 */
import { h } from '../core/dom.js';
import { frame, rd } from '../core/data.js';
import { refsLine } from '../components/refs.js';

const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const Q13 = frame('quadro-13');
const Q14 = frame('quadro-14');

// --- Quadro 14: 12 requisitos, situação conferida
const REQS = Q14.rows.map((r) => {
  const m = r[0].match(/^(\d+)\.\s*(.+)$/);
  const partial = /^Parcialmente atendido$/.test(r[2]);
  if (!partial && r[2] !== 'Atendido') throw new Error(`g14: classificação inesperada "${r[2]}"`);
  return { n: Number(m[1]), name: m[2], evidence: r[1], partial };
});
const N_OK = REQS.filter((r) => !r.partial).length;
const N_PART = REQS.filter((r) => r.partial).length;
if (REQS.length !== 12 || N_OK !== 10 || N_PART !== 2) throw new Error(`g14: Quadro 14 = ${N_OK}/${N_PART} de ${REQS.length}`);
if (REQS.filter((r) => r.partial).map((r) => r.n).join(',') !== '2,8') throw new Error('g14: parciais esperados 2 e 8');
if (Q13.rows.length !== 8) throw new Error('g14: Quadro 13 deveria ter 8 unidades');
if (!/79 testes automatizados foram aprovados/.test(R('testes-79').value)) throw new Error('g14: 79 testes divergente');
if (!/todos os módulos/.test(R('todos-modulos').value)) throw new Error('g14: verificação dos módulos divergente');
if (!/pelo próprio pesquisador, sem recrutamento de participantes/.test(R('sem-participantes').value) || !/não envolveu visitantes/.test(R('sem-visitantes').value)) throw new Error('g14: delimitação divergente');
if (!/conferência semântica das narrações/.test(R('parciais-motivo').value)) throw new Error('g14: motivo dos parciais divergente');
if (!/alto contraste/.test(REQS[1].evidence) || !/amostragem/.test(REQS[7].evidence)) throw new Error('g14: evidência dos parciais divergente');
if (REQS[1].name !== 'Consistência das imagens' || REQS[7].name !== 'Conteúdo educativo') throw new Error('g14: nomes dos requisitos parciais divergentes');

// limitações dos dois parciais (textos do autor; base: Quadro 14, p. 136, e p. 137)
const LIMITS = {
  2: ['Consistência visual', 'Irregularidades em regiões de alto contraste.'],
  8: ['Conteúdo educativo', 'Conferência semântica por amostragem.'],
};

const PROC = [
  { n: String(Q13.rows.length), t: 'unidades de inspeção documental' },
  { n: '27', t: 'módulos verificados funcionalmente' },
  { n: '79', t: 'testes automatizados aprovados' },
];

// páginas dos dados do slide (uma linha discreta no rodapé, em vez de citações dentro dos blocos)
const PAGES = [...new Set([pg(R('sem-participantes')), Q13.printedPage, Q14.printedPage, pg(R('todos-modulos')), pg(R('testes-79')), pg(R('sem-visitantes'))])].sort((a, b) => a - b);
const pageList = `${PAGES.slice(0, -1).join(', ')} e ${PAGES[PAGES.length - 1]}`;

export default {
  status: 'final',
  steps: 0,
  render() {
    const head = h('header', { class: 'g14__head' }, h('h2', { class: 'g14__title' }, 'Avaliação do artefato'));

    const proc = h(
      'section',
      { class: 'g14__proc', 'aria-label': 'Procedimento da avaliação' },
      PROC.map((x) => h('div', { class: 'g14__pn' }, h('b', { class: 't-num' }, x.n), h('p', {}, x.t))),
      h('p', { class: 'g14__scope' }, h('b', {}, 'Avaliação técnica, documental e funcional'), ', realizada pelo pesquisador, sem estudo com visitantes.'),
    );

    const counts = h(
      'div',
      { class: 'g14__counts' },
      h('p', { class: 'g14__k' }, 'Doze requisitos', h('span', { class: 'g14__pg' }, ` · Quadro ${Q14.number} (TCC, p. ${Q14.printedPage})`)),
      h('p', {}, h('b', { class: 't-num' }, String(N_OK)), h('span', {}, h('i', { class: 'g14__ico', 'aria-hidden': 'true' }, '✓'), 'atendidos')),
      h('p', {}, h('b', { class: 't-num' }, String(N_PART)), h('span', {}, h('i', { class: 'g14__ico g14__ico--part', 'aria-hidden': 'true' }, '◐'), 'parcialmente atendidos')),
      h('p', {}, h('b', { class: 't-num' }, '0'), h('span', {}, 'não atendidos')),
    );

    const bar = h(
      'ol',
      { class: 'g14__reqs', 'aria-label': `Quadro 14: ${N_OK} requisitos atendidos e ${N_PART} parcialmente atendidos, de ${REQS.length}` },
      REQS.map((r) =>
        h(
          'li',
          { class: r.partial ? 'is-partial' : 'is-ok', title: r.evidence, 'aria-label': `${r.n}. ${r.name}: ${r.partial ? 'parcialmente atendido' : 'atendido'}` },
          h('span', { class: 'g14__rn t-num' }, String(r.n)),
          h('span', { class: 'g14__rname' }, r.name.replace('Complementação', 'Comple­mentação')),
          h('span', { class: 'g14__rst' }, h('span', { class: 'g14__ico', 'aria-hidden': 'true' }, r.partial ? '◐' : '✓'), r.partial ? 'parcial' : null),
        ),
      ),
    );

    const limits = h(
      'div',
      { class: 'g14__limits', 'aria-label': 'Limitações identificadas nos requisitos parcialmente atendidos' },
      h('p', { class: 'g14__k g14__lk' }, 'Limitações'),
      REQS.filter((r) => r.partial).map((r) => h('p', { class: `g14__lim g14__lim--${r.n}` }, h('b', {}, LIMITS[r.n][0]), LIMITS[r.n][1])),
    );

    const refs = refsLine(['silva2026', 'peffers2007', 'yang2024'], { className: 'g14__refs', extra: `TCC, p. ${pageList}` });

    return h('div', { class: 'g14' }, head, h('div', { class: 'g14__stage' }, proc, h('section', { class: 'g14__res' }, counts, bar, limits), refs));
  },
};
