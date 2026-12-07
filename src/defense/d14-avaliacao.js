/**
 * Defesa · slide 14: Avaliação do artefato (condensa o slide 17 da versão completa).
 * Parte IV · Resultados (§3.5, §4.7; Quadros 13 e 14). Estado único, tema claro.
 *
 * Composição única:
 *  - procedimento: 8 unidades de inspeção documental (Quadro 13), 27 módulos verificados funcionalmente e
 *    79 testes automatizados aprovados, com a delimitação: inspeção técnica, documental e funcional pelo próprio
 *    pesquisador, sem estudo com visitantes (os testes verificam o código; não são avaliação com visitantes);
 *  - os 12 requisitos do Quadro 14 em 12 segmentos ROTULADOS (número, nome e situação em texto; padrão hachurado
 *    nos parciais, nunca só cor): 10 atendidos, 2 parcialmente atendidos (2 e 8), 0 não atendidos, sem porcentagem;
 *  - as limitações dos dois parciais, alinhadas sob os segmentos 2 e 8 (Resumo; p. 136–137, 153).
 * Quatro dimensões (Quadro 11), lista das oito unidades, exemplo U8 (Figura 95), evidências integrais e a lista do
 * que não foi demonstrado ficam na versão completa (slide 17) e no apêndice A8.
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
  if (!partial && r[2] !== 'Atendido') throw new Error(`d14: classificação inesperada "${r[2]}"`);
  return { n: Number(m[1]), name: m[2], evidence: r[1], partial };
});
const N_OK = REQS.filter((r) => !r.partial).length;
const N_PART = REQS.filter((r) => r.partial).length;
if (REQS.length !== 12 || N_OK !== 10 || N_PART !== 2) throw new Error(`d14: Quadro 14 = ${N_OK}/${N_PART} de ${REQS.length}`);
if (REQS.filter((r) => r.partial).map((r) => r.n).join(',') !== '2,8') throw new Error('d14: parciais esperados 2 e 8');
if (Q13.rows.length !== 8) throw new Error('d14: Quadro 13 deveria ter 8 unidades');
if (!/79 testes automatizados foram aprovados/.test(R('testes-79').value)) throw new Error('d14: 79 testes divergente');
if (!/todos os módulos/.test(R('todos-modulos').value)) throw new Error('d14: verificação dos módulos divergente');
if (!/sem recrutamento de participantes/.test(R('sem-participantes').value) || !/não envolveu visitantes/.test(R('sem-visitantes').value)) throw new Error('d14: delimitação divergente');
if (!/conferência semântica das narrações/.test(R('parciais-motivo').value)) throw new Error('d14: motivo dos parciais divergente');

// limitações observadas nos dois parciais: requisito → síntese (Resumo; Quadro 14, p. 136; p. 137)
const LIMITS = {
  2: 'irregularidades visuais persistentes: regiões difusas nas vistas das janelas e de alto contraste',
  8: 'conferência semântica das narrações por amostragem',
};

const PROC = [
  { n: String(Q13.rows.length), t: 'unidades de inspeção documental', p: `Quadro 13 (p. ${Q13.printedPage})` },
  { n: '27', t: 'módulos verificados funcionalmente', p: `p. ${pg(R('todos-modulos'))}` },
  { n: '79', t: 'testes automatizados aprovados', p: `p. ${pg(R('testes-79'))}` },
];

export default {
  status: 'final',
  steps: 0,
  render() {
    const head = h('header', { class: 'd14__head' }, h('h2', { class: 'd14__title' }, 'O que a avaliação verificou e o que não verificou'));

    const proc = h(
      'section',
      { class: 'd14__proc', 'aria-label': 'Procedimento da avaliação' },
      PROC.map((x) => h('div', { class: 'd14__pn' }, h('b', { class: 't-num' }, x.n), h('p', {}, h('span', {}, x.t), h('small', {}, x.p)))),
      h(
        'p',
        { class: 'd14__scope' },
        h('b', {}, 'Avaliação técnica, documental e funcional'),
        ` pelo próprio pesquisador, sem estudo com visitantes (p. ${pg(R('sem-participantes'))}, ${pg(R('sem-visitantes'))}).`,
      ),
    );

    const counts = h(
      'div',
      { class: 'd14__counts' },
      h('p', { class: 'd14__k' }, `Doze requisitos · Quadro 14 (TCC, p. ${Q14.printedPage})`),
      h('p', {}, h('b', { class: 't-num' }, String(N_OK)), h('span', {}, 'atendidos')),
      h('p', {}, h('b', { class: 't-num' }, String(N_PART)), h('span', {}, 'parcialmente atendidos')),
      h('p', {}, h('b', { class: 't-num' }, '0'), h('span', {}, 'não atendidos')),
      h('p', { class: 'd14__cond' }, 'nas condições da inspeção; sem nota global'),
    );

    const bar = h(
      'ol',
      { class: 'd14__reqs', 'aria-label': `Quadro 14: ${N_OK} requisitos atendidos e ${N_PART} parcialmente atendidos, de ${REQS.length}` },
      REQS.map((r) =>
        h(
          'li',
          { class: r.partial ? 'is-partial' : 'is-ok', title: r.evidence },
          h('span', { class: 'd14__rn t-num' }, String(r.n)),
          h('span', { class: 'd14__rname' }, r.name.replace('Complementação', 'Comple­mentação')),
          h('span', { class: 'd14__rst' }, h('span', { class: 'd14__ico', 'aria-hidden': 'true' }, r.partial ? '◐' : '✓'), r.partial ? 'Parcial' : 'Atendido'),
        ),
      ),
    );

    const limits = h(
      'div',
      { class: 'd14__limits', 'aria-label': 'Limitações observadas nos requisitos parcialmente atendidos' },
      REQS.filter((r) => r.partial).map((r) =>
        h('div', { class: `d14__lim d14__lim--${r.n}` }, h('p', { class: 'd14__lt' }, `${r.n} · ${r.name}`), h('p', { class: 'd14__ld' }, LIMITS[r.n])),
      ),
      h('p', { class: 'd14__src d14__lsrc' }, `Limitações observadas: Resumo; Quadro 14 (p. ${Q14.printedPage}); p. ${pg(R('parciais-motivo'))} e ${pg(R('sem-visitantes'))}.`),
    );

    return h(
      'div',
      { class: 'd14' },
      head,
      h('div', { class: 'd14__stage' }, proc, h('section', { class: 'd14__res' }, counts, bar, limits), refsLine(['silva2026', 'peffers2007', 'yang2024'], { className: 'd14__refs' })),
    );
  },
};
