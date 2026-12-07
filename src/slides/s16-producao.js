/**
 * Slide 16 — Dimensão da produção (definitivo, Etapa 3). Parte IV — Resultados (§4.8; Tabelas 6 e 7).
 *
 * Um estado, composição editorial (não cartões idênticos):
 *  - faixa superior (Tabela 6): 2,99 M gaussianas na cena; 27 módulos e 113 itens; 109 GLB (95 estáticos ·
 *    14 animados; procedência 32 / 4 / 73); 125 narrações com 1 h 15 min 39 s. Contagens de naturezas
 *    diferentes NÃO são somadas: 113 itens ≠ 113 modelos; os 109 GLB não são digitalizações.
 *  - faixa inferior (Tabela 7): "uma tarde" de campo (horários extremos das séries, p. 139) e "29 dias" como
 *    intervalo entre marcos, não esforço; linha do tempo dos marcos; durações registradas (o treinamento
 *    preliminar de 6 h 19 min não é o de 60.000 iterações); tempos não recuperados NÃO são estimados.
 * Todos os números são lidos de data/tables.json e conferidos ao carregar.
 */
import { h } from '../core/dom.js';
import { rd, table } from '../core/data.js';

const R = (k) => rd(`resultados.${k}`);
const T6 = table('tabela-06');
const T7 = table('tabela-07');

/** Quantidade de uma linha da Tabela 6 pelo produto/indicador; confere o trecho esperado. */
function q6(produto, expect) {
  const row = T6.rows.find((r) => r[1] === produto);
  if (!row) throw new Error(`s16: linha "${produto}" ausente na Tabela 6`);
  if (expect && !row[2].includes(expect)) throw new Error(`s16: Tabela 6 "${produto}" = "${row[2]}", esperado "${expect}"`);
  return row[2];
}
function row7(atividade) {
  const row = T7.rows.find((r) => r[0] === atividade);
  if (!row) throw new Error(`s16: linha "${atividade}" ausente na Tabela 7`);
  return row;
}

// --- Tabela 6 (conferências)
q6('Gaussianas do modelo tratado para publicação', '2.994.965');
q6('Itens publicados', '113 em 27 módulos');
q6('Modelos GLB únicos', '109 em 26 módulos');
q6('Modelos estáticos e animados', '95 estáticos · 14 animados');
q6('Clipes tridimensionais', '14 em 11 módulos');
q6('Faixas de narração e duração total', '125 em 24 módulos · 1 h 15 min 39 s');
q6('Aplicação e destinos da visita guiada', '27 destinos');
q6('Representações derivadas da cena', '1 SOG único e 1 Streamed');
q6('Níveis de detalhe e blocos do conjunto progressivo', '4 níveis · 21 blocos');
const PROV = [
  { n: Number(q6('Modelagem por referências fotográficas e scripts')), t: 'referência fotográfica + scripts', cls: 'is-photo' },
  { n: Number(q6('Suportes gráficos gerados diretamente por scripts')), t: 'gerados por scripts', cls: 'is-script' },
  { n: Number(q6('Classificação individual da técnica incompleta')), t: 'técnica não determinada', cls: 'is-unk' },
];
if (PROV.reduce((a, p) => a + p.n, 0) !== 109) throw new Error('s16: procedência dos GLB não fecha em 109');

// --- Tabela 7 (marcos e durações)
const MES = { out: 10, nov: 11 };
const D0 = Date.UTC(2026, 9, 28); // 28 out. 2026
const dayIdx = (d, m) => Math.round((Date.UTC(2026, MES[m] - 1, d) - D0) / 86400000);
function range(txt) {
  let m = txt.match(/^(\d+) a (\d+) (out|nov)\./);
  if (m) return [dayIdx(+m[1], m[3]), dayIdx(+m[2], m[3])];
  m = txt.match(/^(\d+) (out|nov)\./);
  if (m) return [dayIdx(+m[1], m[2]), dayIdx(+m[1], m[2])];
  throw new Error(`s16: período não reconhecido "${txt}"`);
}
const TOTAL = row7('Da captura à auditoria final');
if (!TOTAL[1].includes('29 dias')) throw new Error('s16: intervalo total ≠ 29 dias');
const SPAN = dayIdx(26, 'nov') + 1; // 30 dias de calendário, 29 dias decorridos
const CAMPO = row7('Captura panorâmica');
const DETALHE = row7('Captura complementar de detalhe');
const PREP = row7('Preparação completa de referência');
const PRELIM = row7('Treinamento preliminar de 30.000 iterações');
if (!CAMPO[1].includes('cerca de 2 h 20 min') || !DETALHE[1].includes('13 min 37 s') || PRELIM[1] !== '6 h 19 min') throw new Error('s16: tempos da Tabela 7 divergentes');
const LANES = [
  { a: 'Captura panorâmica', label: 'Campo: panorâmicas e detalhe', kind: 'field', note: '≈ 2 h 20 min + 13 min 37 s' },
  { a: 'Preparação completa de referência', label: 'Preparação de referência', kind: 'field', note: PREP[1].split('·')[1].trim() },
  { a: 'Reconstrução escolhida e disponibilização da cena', label: 'Reconstrução escolhida e publicação', kind: 'dev', note: 'tratada em 3 nov., publicada em 15 nov.', ticks: [[dayIdx(3, 'nov'), 'tratada no SuperSplat'], [dayIdx(15, 'nov'), 'publicada em Streamed SOG']] },
  { a: 'Ambiente web e integração dos módulos', label: 'Ambiente web e integração', kind: 'dev' },
  { a: 'Integração de modelos e narrações', label: 'Modelos e narrações', kind: 'dev' },
  { a: 'Demonstrações e inspeções documentadas', label: 'Demonstrações e inspeções', kind: 'eval' },
].map((l) => {
  const row = row7(l.a);
  const [d0, d1] = range(row[1]);
  return { ...l, d0, d1, period: row[1].split('·')[0].trim() };
});
const AXIS = [[0, '28 out.'], [dayIdx(2, 'nov'), '2 nov.'], [dayIdx(9, 'nov'), '9 nov.'], [dayIdx(16, 'nov'), '16 nov.'], [dayIdx(26, 'nov'), '26 nov.']];

const TRACK_W = 780;
const PD = TRACK_W / SPAN;

function timeline() {
  const pct = (d) => `${(d * PD).toFixed(1)}px`;
  return h(
    'div',
    { class: 's16__tl', role: 'img', 'aria-label': `Marcos da Tabela 7, de 28 de outubro a 26 de novembro de 2026: ${LANES.map((l) => `${l.label}, ${l.period}`).join('; ')}.` },
    h('div', { class: 's16__axis' }, h('span', {}), h('div', { class: 's16__ticks', style: { width: `${TRACK_W}px` } }, AXIS.map(([d, t]) => h('span', { style: { left: pct(d + 0.5) } }, t)))),
    LANES.map((l) =>
      h(
        'div',
        { class: 's16__lane' },
        h('span', { class: 's16__ll' }, l.label),
        h(
          'div',
          { class: 's16__track', style: { width: `${TRACK_W}px` } },
          AXIS.map(([d]) => h('i', { class: 's16__gl', style: { left: pct(d + 0.5) } })),
          h('span', { class: `s16__bar is-${l.kind}${l.d0 === l.d1 ? ' is-day' : ''}`, style: { left: pct(l.d0), width: pct(l.d1 - l.d0 + 1) }, title: `${l.label}: ${l.period}` }),
          (l.ticks || []).map(([d, t]) => h('span', { class: 's16__tick', style: { left: pct(d + 0.5) }, title: t })),
          h('span', { class: 's16__per t-num', style: { left: `calc(${pct(l.d1 + 1)} + 10px)` } }, l.note ? `${l.period} · ${l.note}` : l.period),
        ),
      ),
    ),
  );
}

export default {
  status: 'final',
  steps: 0,
  printSteps: [0],
  render() {
    const head = h('header', { class: 's16__head' }, h('h2', { class: 's16__title' }, 'O tamanho da produção'), h('p', { class: 's16__lede' }, R('sintese-referencia').value));
    const pub = h(
      'section',
      { class: 's16__pub', 'aria-label': 'Tabela 6: produtos publicados' },
      h('p', { class: 's16__k' }, `O que foi publicado · Tabela 6 (TCC, p. ${T6.printedPage})`),
      h(
        'div',
        { class: 's16__grid' },
        h(
          'div',
          { class: 's16__cell s16__cell--scene' },
          h('p', { class: 's16__n s16__n--xl t-num' }, '2,99', h('small', {}, ' mi')),
          h('p', { class: 's16__t' }, 'gaussianas na cena tratada'),
          h('p', { class: 's16__d' }, '2.994.965 · Streamed SOG como fonte padrão (4 níveis · 21 blocos) e SOG único como contingência: duas formas da mesma cena'),
        ),
        h(
          'div',
          { class: 's16__cell' },
          h('p', { class: 's16__n s16__n--l t-num' }, '27'),
          h('p', { class: 's16__t' }, 'módulos do roteiro'),
          h('p', { class: 's16__d' }, 'todos com destino na visita guiada'),
          h('div', { class: 's16__sub' }, h('p', { class: 's16__n s16__n--m t-num' }, '113'), h('p', { class: 's16__d' }, h('b', {}, 'itens publicados'), ' nesses módulos, cada um com texto')),
        ),
        h(
          'div',
          { class: 's16__cell' },
          h('p', { class: 's16__n s16__n--l t-num' }, '109'),
          h('p', { class: 's16__t' }, 'modelos GLB únicos'),
          h('p', { class: 's16__d' }, 'em 26 módulos · 95 estáticos e 14 animados'),
          h(
            'div',
            { class: 's16__prov', role: 'img', 'aria-label': `Procedência dos 109 GLB: ${PROV.map((p) => `${p.n} ${p.t}`).join(', ')}` },
            h('div', { class: 's16__pbar' }, PROV.map((p) => h('span', { class: p.cls, style: { flexGrow: String(p.n) } }, String(p.n)))),
            h('p', { class: 's16__pleg' }, PROV.map((p) => h('span', {}, h('i', { class: p.cls }), `${p.n} ${p.t}`))),
          ),
        ),
        h(
          'div',
          { class: 's16__cell' },
          h('p', { class: 's16__n s16__n--l t-num' }, '125'),
          h('p', { class: 's16__t' }, 'faixas de narração'),
          h('p', { class: 's16__d' }, 'em 24 módulos · 110 de itens e 15 de introduções'),
          h('div', { class: 's16__sub' }, h('p', { class: 's16__n s16__n--m t-num' }, '1 h 15 min 39 s'), h('p', { class: 's16__d' }, 'de duração total das faixas')),
          h('div', { class: 's16__sub s16__sub--row' }, h('p', { class: 's16__n s16__n--m t-num' }, '14'), h('p', { class: 's16__d' }, h('b', {}, 'clipes'), ' em 11 módulos, um por modelo animado: 11 com narração, 3 em ciclo')),
        ),
      ),
      h('p', { class: 's16__warn' }, h('b', {}, 'Não se somam: '), '113 itens ≠ 113 modelos · os 14 animados estão entre os 109 · nenhum GLB atribuível com segurança à fotogrametria convencional (73 têm técnica indeterminada).'),
    );
    const time = h(
      'section',
      { class: 's16__time', 'aria-label': 'Tabela 7: tempos e marcos' },
      h('p', { class: 's16__k' }, `O que foi registrado no tempo · Tabela 7 (TCC, p. ${T7.printedPage})`),
      h(
        'div',
        { class: 's16__trow' },
        h(
          'div',
          { class: 's16__claims' },
          h('div', {}, h('p', { class: 's16__big' }, 'uma tarde'), h('p', { class: 's16__d' }, 'de campo em 28 out.: panorâmicas das 14 h 09 às 16 h 30 (cerca de 2 h 20 min) e detalhe até 16 h 49 (13 min 37 s)')),
          h('div', {}, h('p', { class: 's16__big t-num' }, '29 dias'), h('p', { class: 's16__d' }, 'entre a captura (28 out.) e a auditoria final (26 nov.): intervalo entre marcos, não horas de trabalho')),
        ),
        h(
          'div',
          { class: 's16__tlwrap' },
          timeline(),
          h('p', { class: 's16__dur' }, h('b', {}, 'Durações registradas: '), `preparação de referência ${PREP[1].split('·')[1].trim()} · treinamento preliminar de 30.000 iterações ${PRELIM[1]} (não é o de 60.000 adotado).`),
          h('p', { class: 's16__dur s16__dur--na' }, h('b', {}, 'Indeterminadas no TCC (não estimadas aqui): '), 'horas de modelagem, narrações e programação; durações dos treinamentos de 30.000 (comparativo), 60.000 (selecionado) e 120.000 iterações.'),
        ),
      ),
    );
    return h('div', { class: 's16' }, head, h('div', { class: 's16__stage' }, pub, time, h('p', { class: 's16__src' }, 'Fonte: Tabela 6, levantamento, resultados de processamento e inspeção da aplicação publicada; Tabela 7, metadados das fotografias e registros de execução, desenvolvimento e avaliação (elaboradas pelo autor, 2026).')));
  },
};
