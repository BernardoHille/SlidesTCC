/**
 * A6 — Gaussianas por LOD (material suplementar). Seções 3.3.4, 4.4 e 4.7 (p. 65–66, 75, 104–108, 137).
 *
 * Estados exclusivos:
 *   0 · Níveis publicados — Tabela 4 integral, com barra proporcional à contagem do LOD 0, e Figura 64
 *       (vista geral nos quatro níveis, recortes "matched" a 0,6×).
 *   1 · Recorte equivalente — Figura 65 (quatro níveis, 0,9×) e leitura do TCC; estratégia uniforme.
 *   2 · Organização regional — estrutura do Streamed SOG (índice de 178 regiões, 21 blocos, 169
 *       arquivos, 133,0 MB), sequência observada na visita pública e troca regional num mesmo nó.
 *   3 · Transferência e fluidez — transferência após 8 s (barras com o SOG único como referência),
 *       caminhada de 5 s e medição em produção, sempre com as ressalvas do TCC.
 *   4 · Funções distintas — compactação, níveis de detalhe, carregamento progressivo e controle gráfico
 *       não são a mesma coisa (p. 66); perfis manuais e ensaio do controlador (p. 137).
 * FPS e tempos aparecem só com as condições em que foram registrados.
 */
import { apxLabel } from '../core/apx.js';
import { h } from '../core/dom.js';
import { crop, figure, figureCaption, rd, sourceLine, table } from '../core/data.js';
import { apxHead, apxState, apxSource } from '../components/appendix.js';
import { syncStates } from '../components/states.js';

const O = (k) => rd(`otimizacao.${k}`);
const R = (k) => rd(`resultados.${k}`);
const pg = (it) => it.src.printedPage;
const T3 = table('tabela-03');
const T4 = table('tabela-04');
const F64 = figure(64);
const F65 = figure(65);
const STATES = ['Níveis publicados', 'Recorte equivalente', 'Organização regional', 'Transferência e fluidez', 'Funções distintas'];

const num = (s) => Number(String(s).replace(/\./g, '').replace(',', '.'));
const LOD0 = num(T4.rows[0][1]);
if (T4.rows.length !== 4 || T4.rows[0][0] !== 'LOD 0') throw new Error('a6: Tabela 4 inesperada');
const BLOCKS = T4.rows.reduce((a, r) => a + num(r[3]), 0);
if (BLOCKS !== 21) throw new Error(`a6: soma de blocos ${BLOCKS} ≠ 21`);

// transferência após 8 s (p. 107): valores lidos do item documentado
const TRANSFER = (() => {
  const v = O('transferencia-8s').value;
  const single = num(v.match(/SOG único ([\d,]+) MB/)[1]);
  const modes = [...v.matchAll(/(Muito baixo|Baixo|Médio|Automático|Alto) ([\d,]+)/g)].map((m) => ({ mode: m[1], mb: num(m[2]), label: m[2] }));
  if (single !== 45.7 || modes.length !== 5) throw new Error('a6: transferência inesperada');
  return { single, modes };
})();

const fmt = (n) => n.toLocaleString('pt-BR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });

/* ---------- estado 0 ---------- */
function levels() {
  const t = h(
    'table',
    { class: 'apx-table a6__t4' },
    h('caption', {}, `Tabela ${T4.number} · níveis de detalhe no conjunto Streamed SOG (p. ${T4.printedPage})`),
    h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, 'Nível'), h('th', { scope: 'col', class: 'num' }, 'Gaussianas'), h('th', { scope: 'col' }, 'Proporção'), h('th', { scope: 'col', class: 'num' }, 'Redução (%)'), h('th', { scope: 'col', class: 'num' }, 'Blocos'), h('th', { scope: 'col', class: 'num' }, 'Tamanho (MB)'))),
    h(
      'tbody',
      {},
      T4.rows.map((r) =>
        h(
          'tr',
          {},
          h('th', { scope: 'row' }, r[0]),
          h('td', { class: 'num' }, r[1]),
          h('td', { class: 'a6__barcell', 'aria-hidden': 'true' }, h('span', { class: 'a6__bar', style: { width: `${(num(r[1]) / LOD0) * 100}%` } })),
          h('td', { class: 'num' }, r[2]),
          h('td', { class: 'num' }, r[3]),
          h('td', { class: 'num' }, r[4]),
        ),
      ),
    ),
  );
  const cell = (p) => {
    const c = crop(64, p);
    return h('figure', { class: 'a6__cell' }, h('img', { src: c.file, alt: `Figura 64, ${c.label}`, width: c.width, height: c.height, decoding: 'async', style: { width: `${Math.round(c.width * 0.6)}px`, height: `${Math.round(c.height * 0.6)}px` } }), h('figcaption', {}, c.label.replace(/^\([a-d]\) /, '')));
  };
  return h(
    'div',
    { class: 'a6__s0' },
    h(
      'section',
      { class: 'a6__left' },
      t,
      h('p', { class: 'apx__note' }, h('b', {}, 'Planejamento e resultado. '), `${O('splattransform').value.replace(/^SplatTransform 3\.11\.2 gerou/, 'O SplatTransform 3.11.2 gerou')} (p. ${pg(O('splattransform'))}). No conjunto publicado, os níveis ficaram com aproximadamente 50%, 25% e 10% da contagem do LOD 0 (p. 104–105).`),
      h('p', { class: 'a6__small' }, `${R('lod-reconhecivel').value} ${R('lod-diferencas').value.replace(/\.$/, '')} (p. ${pg(R('lod-reconhecivel'))})`),
      apxSource('Tabela 4 (TCC, p. 105); seção 3.3.4 (p. 65)'),
    ),
    h('section', { class: 'a6__right' }, h('div', { class: 'a6__grid' }, ['a', 'b', 'c', 'd'].map(cell)), h('p', { class: 'apx__src' }, `${figureCaption(F64)}. Estratégia uniforme, mesma câmera e resolução; painéis a 0,6×. ${sourceLine(F64)}`)),
  );
}

/* ---------- estado 1 ---------- */
function equivalent() {
  const k = 0.9;
  return h(
    'div',
    { class: 'a6__s1' },
    h(
      'div',
      { class: 'a6__row' },
      ['a', 'b', 'c', 'd'].map((p) => {
        const c = crop(65, p);
        const [lvl, cnt] = c.label.split(' | ');
        return h('figure', { class: 'a6__cell' }, h('img', { src: c.file, alt: `Figura 65, ${lvl}`, width: c.width, height: c.height, decoding: 'async', style: { width: `${Math.round(c.width * k)}px`, height: `${Math.round(c.height * k)}px` } }), h('figcaption', {}, h('b', {}, lvl), h('span', { class: 't-num' }, `${cnt} gaussianas`)));
      }),
    ),
    h('p', { class: 'apx__src' }, `${figureCaption(F65)}. Recortes de 445 × 324 pixels exibidos a 0,9×, sem ampliação. ${sourceLine(F65)}`),
    h(
      'div',
      { class: 'a6__band' },
      h('section', {}, h('p', { class: 'apx__k' }, `Observado nos quatro níveis (p. ${pg(R('lod-evidentes'))}–${pg(R('lod-complementares'))})`), h('ul', { class: 'a6__ul' }, h('li', {}, R('lod-evidentes').value), h('li', {}, R('lod-substituicao').value), h('li', {}, R('lod-complementares').value))),
      h('p', { class: 'apx__note' }, h('b', {}, 'Redução uniforme. '), `${R('uniforme-justificou').value.replace(/\.$/, '')} (p. ${pg(R('uniforme-justificou'))}). Os valores de PSNR por vista e estratégia estão em ${apxLabel('a7')} (Tabela 5).`),
    ),
  );
}

/* ---------- estado 2 ---------- */
function regional() {
  const box = (k, v, d) => h('div', { class: 'a6__box' }, h('p', { class: 'a6__bk' }, k), h('p', { class: 'a6__bv t-num' }, v), h('p', { class: 'a6__bd' }, d));
  const arrow = () => h('span', { class: 'a6__arrow', 'aria-hidden': 'true' }, '→');
  const blocks = T4.rows.map((r) => `${r[0]}: ${r[3]}`).join(' · ');
  const step = (n, t, d) => h('li', {}, h('span', { class: 'a6__n t-num' }, String(n)), h('div', {}, h('b', {}, t), h('span', {}, d)));
  const chip = (lvl, where) => h('div', { class: `a6__chip ${lvl === 'LOD 0' ? 'is-0' : ''}` }, h('span', { class: 'a6__cw' }, where), h('b', {}, lvl));
  return h(
    'div',
    { class: 'a6__s2' },
    h('p', { class: 'apx__k' }, `Estrutura do conjunto publicado (p. ${pg(O('conjunto-streamed'))})`),
    h(
      'div',
      { class: 'a6__flow' },
      box('Índice espacial', '178 regiões', 'informa em que blocos encontrar cada região e seus níveis (p. 66)'),
      arrow(),
      box('Blocos', `${BLOCKS} blocos`, blocks),
      arrow(),
      box('Arquivos', '169 arquivos', 'cada bloco: 1 metadado + 7 texturas, mais o índice'),
      arrow(),
      box('Armazenamento', '133,0 MB', 'conjunto completo; o SOG único tem 45,7 MB (Tabela 3)'),
    ),
    h(
      'div',
      { class: 'a6__two' },
      h(
        'section',
        {},
        h('p', { class: 'apx__k' }, 'Durante a visita'),
        h(
          'ol',
          { class: 'a6__steps' },
          step(1, 'Índice e LOD 3 primeiro', `${R('visita-publica').value.replace(/^Na visita pública de 15 de novembro de 2026, /, 'Na visita pública de 15 nov. 2026, ').replace(/\.$/, '')} (p. ${pg(R('visita-publica'))})`),
          step(2, 'Blocos conforme a vista', `${R('streamed-seleciona').value.replace(/\.$/, '')} (p. ${pg(R('streamed-seleciona'))})`),
          step(3, 'Nível disponível enquanto carrega', `${R('streamed-aguarda').value.replace(/\.$/, '')} (p. ${pg(R('streamed-aguarda'))})`),
        ),
      ),
      h(
        'section',
        {},
        h('p', { class: 'apx__k' }, 'Troca regional num mesmo nó (perfil Alto, p. 137)'),
        h('div', { class: 'a6__chips' }, chip('LOD 1', 'entrada'), h('span', { class: 'a6__arrow' }, '→'), chip('LOD 0', 'aproximação'), h('span', { class: 'a6__arrow' }, '→'), chip('LOD 1', 'recuo')),
        h('p', { class: 'a6__small' }, 'Os níveis correspondiam a 1.485 e 2.750 gaussianas no nó observado. Uma nova direção da câmera, mantida a posição de entrada, alterou a seleção para LOD 0. O percurso entre a entrada, o setor de erosão e o retorno registrou 178 nós espaciais.'),
        h('p', { class: 'apx__note is-muted' }, h('b', {}, 'Alcance. '), 'O registro mostra uma mudança regional em execução, sob as posições, orientações e estados de carregamento ensaiados (p. 137).'),
      ),
    ),
    apxSource('TCC, p. 66, 75, 107–108 e 137; Tabela 4 (p. 105)'),
  );
}

/* ---------- estado 3 ---------- */
function transfer() {
  const max = Math.max(...TRANSFER.modes.map((m) => m.mb));
  const scale = (mb) => `${(mb / max) * 100}%`;
  return h(
    'div',
    { class: 'a6__s3' },
    h(
      'section',
      { class: 'a6__chart' },
      h('p', { class: 'apx__k' }, `Transferido após 8 s · ensaio local (p. ${pg(O('transferencia-8s'))})`),
      h(
        'div',
        { class: 'a6__bars', role: 'img', 'aria-label': `Transferência após 8 segundos: SOG único ${fmt(TRANSFER.single)} MB; Streamed SOG ${TRANSFER.modes.map((m) => `${m.mode} ${m.label} MB`).join(', ')}` },
        h('div', { class: 'a6__plot', 'aria-hidden': 'true' }, h('span', { class: 'a6__ref', style: { left: scale(TRANSFER.single) } }, h('span', {}, `SOG único · ${fmt(TRANSFER.single)} MB`))),
        TRANSFER.modes.map((m) => h('div', { class: 'a6__brow' }, h('span', { class: 'a6__bl' }, m.mode), h('div', { class: 'a6__btrack' }, h('span', { class: `a6__bfill ${m.mb < TRANSFER.single ? 'is-less' : ''}`, style: { width: scale(m.mb) } })), h('span', { class: 'a6__bval t-num' }, `${m.label} MB`))),
      ),
      h('p', { class: 'a6__small' }, 'Barras: Streamed SOG em cada modo; linha vertical: SOG único.'),
      h('p', { class: 'apx__note' }, h('b', {}, 'Transferência não é armazenamento. '), `${R('apenas-muito-baixo').value} ${R('automatico-2-8').value.replace(/\.$/, '')} (p. ${pg(R('automatico-2-8'))})`),
    ),
    h(
      'section',
      { class: 'a6__ctx' },
      h('p', { class: 'apx__k' }, 'Caminhada de 5 s (p. 107)'),
      h('p', {}, 'Ambas as fontes registraram 57,4 FPS. O Streamed SOG em Automático desenhou 2,17 milhões de gaussianas, ante 2,99 milhões no SOG único.'),
      h('p', { class: 'a6__caveat' }, R('caminhada-limita').value),
      h('p', { class: 'apx__k' }, 'Medição isolada em produção (p. 107–108)'),
      h('p', {}, 'Primeiro conteúdo em 2,7 s (Streamed SOG) e 2,4 s (SOG único); Streamed SOG navegável em 2,8 s, sem medida equivalente para o arquivo único. Após cerca de dez segundos: 127,6 MB e 45,7 MB transferidos.'),
      h('p', { class: 'a6__caveat' }, R('producao-limitada').value),
      h('p', { class: 'a6__small' }, `Ensaio local de 15 nov. 2026: Windows 11, RTX 3060, navegador baseado em Chromium com WebGPU, tela de 60 Hz e cache da aplicação vazio. ${R('dispositivos-avaliacao').value.replace(/\.$/, '')} (p. ${pg(R('condicoes-ensaio-local'))} e ${pg(R('dispositivos-avaliacao'))})`),
    ),
  );
}

/* ---------- estado 4 ---------- */
function functions() {
  const sog = T3.rows.find((r) => /SOG v2/.test(r[0]));
  const ply = T3.rows.find((r) => /SuperSplat/.test(r[0]));
  const rows = [
    ['Compactação', 'SOG v2 de arquivo único', `${R('sog-compacta').value.replace(/^Esse formato compacta/, 'Compacta').replace(/\.$/, '')} (p. 65)`, `${ply[2]} MB → ${sog[2]} MB, redução de ${O('sog-reducao').value} no armazenamento (Tabela 3, p. 104)`, `a contagem: ${sog[1]} gaussianas (p. 65)`],
    ['Níveis de detalhe', 'LOD 0 a LOD 3', `${R('lod-def').value.replace(/\.$/, '')} (p. 65)`, `${T4.rows[0][1]} → ${T4.rows[3][1]} gaussianas (Tabela 4)`, 'a leitura do percurso pode ser preservada; elementos pequenos podem perder definição (p. 105)'],
    ['Carregamento progressivo', 'Streamed SOG', `${R('streamed-blocos').value} ${R('streamed-solicita').value.replace(/\.$/, '')} (p. 65–66)`, 'a ordem e o momento da transferência (índice e LOD 3 primeiro, p. 108)', 'não garante transferir menos: o Automático transferiu cerca de 2,8 vezes o arquivo único (p. 107)'],
    ['Controle gráfico', 'perfis manuais e automático', `${R('controlador-acompanha').value} ${R('controlador-reduz').value.replace(/\.$/, '')} (p. 83)`, `perfis manuais: ${O('perfis-manuais').value.replace(/\.$/, '')} (p. 137)`, 'os arquivos da cena: atua na carga de renderização (p. 66)'],
  ];
  return h(
    'div',
    { class: 'a6__s4' },
    h('blockquote', { class: 'a6__quote' }, `“${R('quatro-funcoes').value}”`, h('cite', {}, `TCC, p. ${pg(R('quatro-funcoes'))}`)),
    h(
      'table',
      { class: 'apx-table a6__fn' },
      h('thead', {}, h('tr', {}, ['Recurso', 'O que faz', 'O que muda', 'O que não muda'].map((c) => h('th', { scope: 'col' }, c)))),
      h('tbody', {}, rows.map((r) => h('tr', {}, h('th', { scope: 'row' }, h('span', {}, r[0]), h('small', {}, r[1])), h('td', {}, r[2]), h('td', {}, r[3]), h('td', {}, r[4])))),
    ),
    h(
      'p',
      { class: 'apx__note' },
      h('b', {}, 'Ensaio do controlador automático (p. 137). '),
      'Sob carga, a taxa ficou em torno de 22 FPS, abaixo da meta de aproximadamente 59, e o orçamento caiu de 2,2 para 1,6 e depois 1,2 milhão de gaussianas. Retirada a carga, a taxa seguiu abaixo da meta e a escala de resolução chegou a 60%. A recuperação da qualidade foi coberta apenas por testes de lógica: na sessão em navegador, a taxa permaneceu abaixo da faixa de recuperação.',
    ),
  );
}

export default {
  status: 'final',
  steps: STATES.length - 1,
  printSteps: STATES.map((_, i) => i),
  preload: [...['a', 'b', 'c', 'd'].flatMap((p) => [crop(64, p).file, crop(65, p).file])],
  render(ctx) {
    const head = apxHead(ctx.slide, { states: STATES });
    return h('div', { class: 'apx a6', 'data-state': '0' }, head, h('div', { class: 'apx__body' }, apxState(0, levels()), apxState(1, equivalent()), apxState(2, regional()), apxState(3, transfer()), apxState(4, functions())));
  },
  onStep(step, section) {
    syncStates(section, '.a6', step);
  },
};
