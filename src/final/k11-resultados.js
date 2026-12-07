/**
 * Versão consolidada · slide 11 · Preparação dos dados no Spirula Studio: resultados intermediários
 * (estado único, tema claro). Função: QUAIS resultados intermediários a preparação produziu (o slide 10
 * explica como os dados foram preparados).
 *
 * Origem estrutural: versão completa, p. 14 (s10, estado 1): duas colunas, nuvem esparsa e câmeras (etapa 5,
 * Mapping) × nuvem densa intermediária (etapa 7, Dense point cloud), cada uma com seus indicadores e ressalvas.
 * Referência visual complementar: versão de 15 min, p. 8 (f08): capturas originais do Spirula Studio em
 * tamanho maior e indicadores em destaque, com o tempo total de preparação como indicador secundário.
 *   · nuvem esparsa: captura original da Figura 54 (p. 96), recorte do visualizador (sem a barra de opções);
 *   · nuvem densa: captura original da Figura 55 (p. 97), com o cabeçalho Placed cameras: 540 of 540 · Points.
 * Indicadores: Tabela 1 (p. 95) e Tabela 7 (p. 140), conferidos abaixo. Ressalvas: execução de referência
 * distinta do treinamento selecionado (p. 98, 158); reconstrução selecionada inicializada pela nuvem esparsa
 * (p. 61, 151); pontos ≠ gaussianas; erro de reprojeção no plano das imagens ≠ precisão dimensional
 * (p. 60, 95, 144). A faixa das nove etapas fica só no slide 10; aqui, os números 5 e 7 remetem a ela.
 */
import { h } from '../core/dom.js';
import { figure, frame, rd, table } from '../core/data.js';
import { shot, scrSrc, q5 } from '../short/f08-preparacao.js';

const F54 = figure(54);
const F55 = figure(55);
const T1 = table('tabela-01');
const T7 = table('tabela-07');
const row = (t, label) => {
  const r = t.rows.find((x) => x[0] === label);
  if (!r) throw new Error(`k11: Tabela ${t.number} sem a linha "${label}"`);
  return r[1];
};
const REG = row(T1, 'Imagens fisheye registradas').match(/^(\d+ de \d+)/)[1]; // 540 de 540
const ESPARSA = row(T1, 'Pontos da reconstrução esparsa'); // 501.670
const [ERR_MEAN, ERR_MED] = row(T1, 'Erro de reprojeção médio e mediano').split(' e '); // 1,162 px · 0,894 px
const DENSA = row(T1, 'Pontos da nuvem densa ao término da etapa'); // 15.430.252
const T_PREP = row(T7, 'Preparação completa de referência').replace(/^29 out\. · /, ''); // 2 h 12 min 17 s
if (REG !== '540 de 540' || ESPARSA !== '501.670' || ERR_MEAN !== '1,162 px' || ERR_MED !== '0,894 px' || DENSA !== '15.430.252' || T_PREP !== '2 h 12 min 17 s') {
  throw new Error('k11: indicadores divergentes das Tabelas 1 e 7');
}
const INI = rd('preparacao.inicializacao'); // as posições iniciais das gaussianas vieram da nuvem esparsa (p. 151)
const DIST = rd('preparacao.execucoes-distintas'); // execuções distintas (p. 158)
if (!/nuvem esparsa/.test(INI.value) || !/execuções distintas/.test(DIST.value)) throw new Error('k11: ressalvas');
if (!/nuvem esparsa manteve a função de entrada/.test(rd('metodo.esparsa-entrada').value)) throw new Error('k11: metodo.esparsa-entrada');
if (!/plano das imagens/.test(rd('metodo.erro-plano-imagem').value)) throw new Error('k11: metodo.erro-plano-imagem');
q5('Processamento', 'Spirula Studio v2026.10.16', 'RTX 3060');
if (frame('quadro-05').printedPage !== 57) throw new Error('k11: Quadro 5');

/* ---------- recortes (pixels das capturas), escala ≤ 1, altura comum ---------- */
const H = 426;
const R_ESPARSA = [8, 130, 2980, 1426]; // área do visualizador (sem a barra de opções)
const R_DENSA = [0, 150, 1045, 612]; // Placed cameras / Points + visualizador (como na versão de 15 min)
const K_ESPARSA = H / R_ESPARSA[3]; // 0,299
const K_DENSA = H / R_DENSA[3]; // 0,696

const metric = (value, label, cls = '') => h('div', { class: `k11__m ${cls}` }, h('dt', { class: 'k11__ml' }, label), h('dd', { class: 'k11__mv t-num' }, value));
const step = (n, text) => h('p', { class: 'k11__rk' }, h('span', { class: 'k11__rn t-num' }, String(n)), text);

export default {
  status: 'final',
  steps: 0,
  preload: [scrSrc('esparsa'), scrSrc('densa')],
  render() {
    const head = h('header', { class: 'k11__head' }, h('h2', { class: 'k11__title' }, 'Preparação dos dados no Spirula Studio: resultados intermediários'));

    const run = h(
      'p',
      { class: 'k11__run' },
      h('b', {}, 'Execução de referência · 29 out. 2026'),
      ' · Spirula Studio v2026.10.16 · RTX 3060',
      h('span', { class: 'k11__pg' }, `Tabela 1 (TCC, p. ${T1.printedPage}) e Tabela 7 (p. ${T7.printedPage})`),
    );

    const sparse = h(
      'article',
      { class: 'k11__res k11__res--sparse' },
      step(5, 'Mapeamento → nuvem esparsa e câmeras'),
      shot('esparsa', {
        rect: R_ESPARSA,
        scale: K_ESPARSA,
        className: 'k11__shot',
        alt: 'Nuvem esparsa da sala no visualizador do Spirula Studio, com as posições estimadas das câmeras marcadas em laranja',
        cap: `Captura de tela do autor no Spirula Studio, 29 out. 2026: nuvem esparsa e posições estimadas das câmeras (original da Figura 54, TCC, p. ${F54.printedPage}).`,
      }),
      h(
        'dl',
        { class: 'k11__ind' },
        metric(REG, 'imagens registradas'),
        metric(ESPARSA, 'pontos na nuvem esparsa'),
        metric(`${ERR_MEAN} · ${ERR_MED}`, 'erro de reprojeção médio · mediano'),
      ),
      h('p', { class: 'k11__caveat' }, 'Erro de reprojeção ≠ precisão dimensional: concordância, em pixels, no plano das imagens', h('span', { class: 'k11__pg' }, '(p. 60, 95, 144)')),
      h('p', { class: 'k11__src' }, `Captura de tela do autor no Spirula Studio, 29 out. 2026; recorte do visualizador (original da Figura 54, p. ${F54.printedPage}).`),
    );

    const dense = h(
      'article',
      { class: 'k11__res k11__res--dense' },
      step(7, 'Reconstrução da nuvem densa → nuvem intermediária'),
      shot('densa', {
        rect: R_DENSA,
        scale: K_DENSA,
        className: 'k11__shot',
        alt: 'Nuvem densa intermediária: piso, luminárias, mesa e painéis reconhecíveis, com as posições das imagens em laranja; cabeçalho Placed cameras: 540 of 540, Points: 15430252',
        cap: `Captura do autor no Spirula Studio, 29 out. 2026: nuvem densa intermediária e posições das imagens (original da Figura 55, TCC, p. ${F55.printedPage}).`,
      }),
      h(
        'dl',
        { class: 'k11__ind' },
        metric(DENSA, 'pontos na nuvem densa'),
        metric(T_PREP, 'preparação completa', 'k11__m--sec'),
      ),
      h('p', { class: 'k11__caveat' }, 'Pontos não são gaussianas'),
      h('p', { class: 'k11__src' }, `Captura do autor no Spirula Studio, 29 out. 2026 (original da Figura 55, p. ${F55.printedPage}).`),
    );

    const keys = h(
      'ul',
      { class: 'k11__keys', 'aria-label': 'Leitura dos indicadores' },
      h('li', {}, 'Indicadores da execução de referência, distinta do treinamento selecionado', h('span', { class: 'k11__pg' }, `(p. 98, ${DIST.src.printedPage})`)),
      h('li', {}, 'Na reconstrução selecionada, as posições iniciais das gaussianas vieram da nuvem esparsa, não da densa', h('span', { class: 'k11__pg' }, `(p. 61, ${INI.src.printedPage})`)),
    );

    return h('div', { class: 'k11' }, head, h('div', { class: 'k11__stage' }, run, h('div', { class: 'k11__results' }, sparse, dense), keys));
  },
};
