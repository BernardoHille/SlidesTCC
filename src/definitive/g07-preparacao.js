/**
 * Apresentação definitiva · slide 07 · Preparação dos dados no Spirula Studio (estado único, tema claro, 1 min).
 * Une os slides 10 e 11 da versão consolidada (k10, k11) sobre a base da versão de 15 min (f08).
 *
 *   · Topo: fluxo simplificado em cinco passos (Imagens → Correspondências → Alinhamento → Nuvem de pontos →
 *     Mapas geométricos) e a barra de etapas real da interface (recorte em tamanho nativo), só como evidência.
 *   · Centro: quatro registros reais, sem ampliação (escala ≤ 1) e sem alterar pixels:
 *       SIFT · correspondências entre imagens: feições sobre duas vistas fisheye (original da Figura 27, p. 60);
 *       nuvem esparsa e posições das câmeras: recorte do visualizador (original da Figura 54, p. 96);
 *       RoMa v2 · correspondências densas: nuvem densa intermediária, com o cabeçalho Placed cameras: 540 of 540 ·
 *         Points: 15430252 (original da Figura 55, p. 97);
 *       MoGe-2 · profundidade relativa e normais: painéis b e c da Figura 28 (p. 61).
 *   · Base: 540/540 imagens registradas, 1,162 px de erro médio de reprojeção, 15,43 milhões de pontos na nuvem
 *     densa intermediária (15.430.252; Tabela 1, p. 95) e 2 h 12 min 17 s de preparação completa de referência
 *     (Tabela 7, p. 140: intervalo entre importação e encerramento).
 * Ressalvas, uma frase cada, junto do resultado: indicadores da execução de referência (p. 98, 158); erro de
 * reprojeção não equivale à precisão dimensional (p. 60, 144); treinamento selecionado inicializado pela nuvem
 * esparsa (p. 61, 151).
 *
 * Saíram (sem perda: material suplementar e slides arquivados k10/k11): explicação das nove etapas, SAM 3 e
 * máscaras, matriz de pares, painel de configuração (Fisheye (thin prism), MoGe-2 base), esquema SIFT × RoMa v2,
 * erro mediano, contagem da nuvem esparsa, checkpoints, resoluções, tempos individuais, versão e GPU, páginas
 * do TCC ao lado de cada frase.
 *
 * Capturas, recortes e indicadores conferidos vêm de ../short/f08-preparacao.js (SCR, shot, q5, IND), que
 * permanece intacto.
 */
import { h } from '../core/dom.js';
import { figure, rd, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';
import { SCR, scrSrc, shot, q5, IND } from '../short/f08-preparacao.js';

/* ---------- dados verificados ---------- */
// técnicas nomeadas nas legendas (Quadro 5)
q5('Feições e pares', 'SIFT');
q5('Reconstrução densa', 'RoMa v2');
q5('Mapas geométricos', 'MoGe-2');
if (!/Profundidade relativa e normais/.test(q5('Mapas geométricos'))) throw new Error('g07: Quadro 5 · mapas geométricos');

// indicadores (Tabela 1, p. 95; Tabela 7, p. 140)
if (IND.reg !== '540 de 540' || IND.erroMedio !== '1,162 px' || IND.densa !== '15.430.252' || IND.tPrep !== '2 h 12 min 17 s') throw new Error('g07: indicadores divergentes das Tabelas 1 e 7');
const REG = IND.reg.replace(' de ', '/'); // 540/540
/** 15.430.252 → "15,43" (milhões), sem arredondar para mais do que o registrado. */
const DENSA_MI = (Number(IND.densa.replace(/\./g, '')) / 1e6).toFixed(2).replace('.', ',');
if (DENSA_MI !== '15,43') throw new Error('g07: nuvem densa em milhões');
const T1 = table('tabela-01');
const T7 = table('tabela-07');
// o tempo exibido é o da linha "Preparação completa de referência": intervalo entre importação e encerramento
const PREP = T7.rows.find((r) => r[0] === 'Preparação completa de referência');
if (!PREP || !PREP[1].endsWith(IND.tPrep) || PREP[2] !== 'Intervalo entre importação e encerramento') throw new Error('g07: Tabela 7 · preparação completa');

// ressalvas (p. 60, 151, 158)
if (!/nuvem esparsa/.test(rd('preparacao.inicializacao').value)) throw new Error('g07: preparacao.inicializacao');
if (!/execuções distintas/.test(rd('preparacao.execucoes-distintas').value)) throw new Error('g07: preparacao.execucoes-distintas');
if (!/plano das imagens/.test(rd('metodo.erro-plano-imagem').value)) throw new Error('g07: metodo.erro-plano-imagem');

// barra de etapas exibida como evidência: nomes da interface na ordem do TCC (p. 56)
const STAGES = ['Frames', 'Masks', 'Features', 'Matching', 'Mapping', 'Align', 'Dense point cloud', 'Depth', 'Finishing'];
if (rd('preparacao.etapas').value !== `${STAGES.slice(0, -1).join(', ')} e Finishing`) throw new Error('g07: etapas divergentes do TCC');

const F = Object.fromEntries([27, 28, 54, 55].map((n) => [n, figure(n)]));
for (const k of ['etapas', 'corresp', 'esparsa', 'densa']) if (!SCR[k].when.startsWith('29 out. 2026')) throw new Error(`g07: data da captura ${k}`);

/* ---------- fluxo simplificado ---------- */
const FLOW = ['Imagens', 'Correspondências', 'Alinhamento', 'Nuvem de pontos', 'Mapas geométricos'];

/* ---------- recortes (pixels das imagens) e escalas, todas ≤ 1 ---------- */
const W1 = 481; // coluna 1: correspondências e nuvem esparsa
const W2 = 884; // coluna 2: nuvem densa intermediária
const S3 = 226; // coluna 3: lado de cada mapa
const R_FISH = [1234, 273, 1240, 613]; // feições SIFT sobre duas vistas fisheye (captura original da Figura 27)
const R_ESPARSA = [540, 480, 1924, 920]; // trecho central do visualizador: painéis e posições das câmeras (Figura 54)
const R_DENSA = [0, 150, 1045, 612]; // Placed cameras / Points + visualizador (Figura 55)
const R_DEPTH = [414, 33, 404, 404]; // Figura 28, painel b
const R_NORMALS = [829, 33, 404, 404]; // Figura 28, painel c
const K_FISH = W1 / R_FISH[2]; // 0,388
const K_ESPARSA = W1 / R_ESPARSA[2]; // 0,25
const K_DENSA = W2 / R_DENSA[2]; // 0,846
const K_MAP = S3 / R_DEPTH[2]; // 0,559

/** Legenda curta de um registro: técnica em destaque e o que ela produz. */
const cap = (name, text) => h('figcaption', { class: 'g07__cap' }, name ? h('b', {}, name) : null, name ? ` · ${text}` : text);
/** Indicador de destaque, com ressalva opcional logo abaixo. */
const metric = (value, label, note, cls = '') =>
  h('div', { class: `g07__m ${cls}` }, h('p', { class: 'g07__mv t-num' }, value), h('p', { class: 'g07__ml' }, label), note ? h('p', { class: 'g07__note' }, note) : null);

export default {
  status: 'final',
  steps: 0,
  preload: [...['etapas', 'corresp', 'esparsa', 'densa'].map(scrSrc), F[28].file],
  render() {
    const head = h('header', { class: 'g07__head' }, h('h2', { class: 'g07__title' }, 'Preparação dos dados no Spirula Studio'));

    // topo: fluxo simplificado e barra real da interface (1,0×)
    const flow = h('ol', { class: 'g07__flow', 'aria-label': 'Fluxo simplificado da preparação' }, FLOW.map((t) => h('li', {}, t)));
    const bar = h(
      'div',
      { class: 'g07__bar' },
      shot('etapas', { alt: `Barra de etapas da interface do Spirula Studio: ${STAGES.join(', ')}` }),
      h(
        'p',
        { class: 'g07__src' },
        `Capturas de tela do autor no Spirula Studio, 29 out. 2026, em recortes: originais das Figuras 27, 54 e 55 (TCC, p. ${F[27].printedPage}, ${F[54].printedPage} e ${F[55].printedPage}). Mapas: Figura 28 (p. ${F[28].printedPage}).`,
      ),
    );

    // centro: quatro registros
    const sift = h(
      'figure',
      { class: 'g07__p' },
      cap('SIFT', 'Correspondências entre imagens'),
      shot('corresp', {
        rect: R_FISH,
        scale: K_FISH,
        className: 'g07__shot',
        alt: 'Duas imagens fisheye da sala com as feições SIFT marcadas por círculos verdes',
        cap: `Captura de tela do autor no Spirula Studio, 29 out. 2026: matriz de correspondências e feições em duas imagens fisheye (original da Figura 27, TCC, p. ${F[27].printedPage}).`,
      }),
    );
    const sparse = h(
      'figure',
      { class: 'g07__p' },
      cap('', 'Nuvem esparsa e posições das câmeras'),
      shot('esparsa', {
        rect: R_ESPARSA,
        scale: K_ESPARSA,
        className: 'g07__shot',
        alt: 'Nuvem esparsa da sala no visualizador do Spirula Studio, com as posições estimadas das câmeras marcadas em laranja',
        cap: `Captura de tela do autor no Spirula Studio, 29 out. 2026: nuvem esparsa e posições estimadas das câmeras (original da Figura 54, TCC, p. ${F[54].printedPage}).`,
      }),
    );
    const dense = h(
      'figure',
      { class: 'g07__p' },
      cap('RoMa v2', 'Correspondências densas → nuvem densa intermediária'),
      shot('densa', {
        rect: R_DENSA,
        scale: K_DENSA,
        className: 'g07__shot',
        alt: 'Nuvem densa intermediária: piso, luminárias, mesa e painéis reconhecíveis, com as posições das imagens em laranja; cabeçalho Placed cameras: 540 of 540, Points: 15430252',
        cap: `Captura do autor no Spirula Studio, 29 out. 2026: nuvem densa intermediária e posições das imagens (original da Figura 55, TCC, p. ${F[55].printedPage}).`,
      }),
    );
    const maps = h(
      'figure',
      { class: 'g07__p g07__maps' },
      h('figcaption', { class: 'g07__cap' }, h('b', {}, 'MoGe-2')),
      figCrop({ n: 28, rect: R_DEPTH, scale: K_MAP, className: 'g07__shot', alt: 'Figura 28, painel b: mapa de profundidade relativa de uma fotografia fisheye, em tons de cinza' }),
      h('p', { class: 'g07__lbl' }, 'Profundidade relativa'),
      figCrop({ n: 28, rect: R_NORMALS, scale: K_MAP, className: 'g07__shot', alt: 'Figura 28, painel c: mapa de normais da mesma fotografia, em cores' }),
      h('p', { class: 'g07__lbl' }, 'Normais'),
    );
    const center = h(
      'section',
      { class: 'g07__center', 'aria-label': 'Registros da preparação' },
      h('div', { class: 'g07__col' }, sift, sparse),
      dense,
      maps,
    );

    // base: indicadores e ressalvas
    const indicators = h(
      'section',
      { class: 'g07__inds', 'aria-label': 'Indicadores da execução de referência' },
      h(
        'div',
        { class: 'g07__indk' },
        h('p', { class: 'g07__note' }, 'Indicadores da execução de referência'),
        h('p', { class: 'g07__src' }, `Tabelas 1 e 7 (TCC, p. ${T1.printedPage} e ${T7.printedPage}).`),
      ),
      h(
        'div',
        { class: 'g07__ms' },
        metric(REG, 'imagens registradas'),
        metric(IND.erroMedio, 'erro médio de reprojeção', 'Não equivale à precisão dimensional'),
        metric(h('span', {}, DENSA_MI, h('span', { class: 'g07__unit' }, ' milhões')), 'pontos na nuvem densa intermediária', 'Treinamento selecionado: inicialização pela nuvem esparsa'),
        metric(IND.tPrep, 'preparação completa', null, 'g07__m--sec'),
      ),
    );

    return h(
      'div',
      { class: 'g07' },
      head,
      flow,
      bar,
      center,
      indicators,
      refsLine(['spirula2026a', 'lowe2004', 'schonberger2016', 'edstedt2025', 'wangmoge2025'], { className: 'g07__refs' }),
    );
  },
};
