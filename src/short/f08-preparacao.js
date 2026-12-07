/**
 * Versão de 15 min · slide 08: Preparação dos dados no Spirula Studio (estado único, tema claro, 55 s).
 * Parte IV: Resultados. Substitui, nesta versão, o slide 09 da versão de 20 min (d09, que permanece intacto).
 *
 * Revisão de síntese (7 dez. 2026): três áreas.
 *   · Topo: barra de etapas real da interface (recorte em tamanho nativo, captada na etapa densa, em verde),
 *     com marcadores 1-2-3 sob as etapas mostradas nas capturas (sequência das etapas: TCC, p. 55).
 *   · Centro: três capturas reais ampliadas (escala ≤ 1, sem alterar pixels), cada uma com legenda curta:
 *       1 · alinhamento e correspondências (Fisheye e SIFT): dois recortes da captura original da Figura 27
 *           (matriz de pares e feições SIFT sobre duas vistas fisheye, p. 59–60) e recorte do painel de
 *           configuração com Fisheye (thin prism) (mesma configuração da Figura 24, p. 57; Quadro 5);
 *       2 · reconstrução densa (RoMa v2): recorte da captura original da Figura 55 (Placed cameras 540 of 540,
 *           Points 15430252; p. 60–61, 96–97);
 *       3 · estimativa geométrica (MoGe-2): recorte da etapa Depth (foto, normais e profundidade relativa da
 *           mesma vista; p. 61).
 *   · Base: três indicadores da Tabela 1 (p. 95): 540/540 imagens registradas, 1,162 px de erro médio de
 *     reprojeção, 15,43 milhões de pontos na nuvem densa intermediária (15.430.252); indicador secundário:
 *     preparação completa de 2 h 12 min 17 s (Tabela 7, p. 140).
 * Ressalvas em um bloco: execução de referência (29 out. 2026) distinta do treinamento selecionado (p. 98, 158);
 * nuvem densa fora da inicialização do treinamento selecionado (p. 61, 151); erro de reprojeção no plano das
 * imagens, sem aferição dimensional (p. 60, 144); máscaras: extração e correspondência sem máscaras, cobertura
 * indeterminada (p. 59, 97, 151).
 * Identificação da execução: Spirula Studio v2026.10.16 · RTX 3060 (Quadro 5, p. 58).
 *
 * Saíram desta versão (sem perda: material suplementar): coluna de parâmetros do Quadro 5 e demais recortes do
 * painel de configuração (A03), detalhamento das máscaras e do SAM 3 (A04), registro do alinhamento, nuvem
 * esparsa, 270 de 270 por lente, erro mediano e observações (A05), checkpoint 2.0.1, ViT-B, 1.064 × 1.064 px,
 * mapas das 540 imagens e contagem gravada posteriormente (A06), tempos individuais da Tabela 7 (A22).
 *
 * Os utilitários exportados (SCR, scrSrc, shot, q5, IND) são compartilhados com A03–A06: não alterar a interface.
 */
import { h } from '../core/dom.js';
import { frame, rd, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';

/* ---------- capturas de tela originais (compartilhadas com A03–A06) ---------- */
const DIR = 'assets/figures/screens/';
/** Dimensões naturais e procedência de cada recorte (scratchpad/screens-meta.json; Captura de tela AAAA-MM-DD HHMMSS). */
export const SCR = {
  config: { file: 'spirula-prep-config.png', w: 1325, h: 1240, when: '29 out. 2026, 13:31', what: 'painel de configuração da preparação' },
  jpeg: { file: 'spirula-prep-jpeg.png', w: 730, h: 58, when: '29 out. 2026, 13:31', what: 'importação das fotografias' },
  mascaras: { file: 'spirula-prep-mascaras.png', w: 700, h: 56, when: '29 out. 2026, 13:31', what: 'leitura de máscaras' },
  remocao: { file: 'spirula-prep-remocao.png', w: 700, h: 107, when: '29 out. 2026, 13:31', what: 'opções de remoção' },
  fisheye: { file: 'spirula-prep-fisheye.jpg', w: 2330, h: 1665, when: '29 out. 2026, 13:31', what: 'pré-visualização das fotografias' },
  etapas: { file: 'spirula-etapas.png', w: 1050, h: 44, when: '29 out. 2026, 13:39', what: 'barra de etapas' },
  corresp: { file: 'spirula-correspondencias.jpg', w: 2487, h: 1530, when: '29 out. 2026, 13:39', what: 'matriz de pares e feições' },
  logA: { file: 'spirula-log-alinhamento-a.png', w: 1129, h: 168, when: '29 out. 2026, 13:39', what: 'registro do alinhamento' },
  logB: { file: 'spirula-log-alinhamento-b.png', w: 1129, h: 45, when: '29 out. 2026, 13:39', what: 'registro do alinhamento' },
  esparsa: { file: 'spirula-nuvem-esparsa.jpg', w: 3018, h: 1590, when: '29 out. 2026, 19:26', what: 'nuvem esparsa e câmeras' },
  densa: { file: 'spirula-nuvem-densa.jpg', w: 1045, h: 762, when: '29 out. 2026, 15:26', what: 'nuvem densa intermediária' },
  mapas: { file: 'spirula-mapas.jpg', w: 1120, h: 560, when: '29 out. 2026, 15:29', what: 'etapa Depth' },
};
export const scrSrc = (k) => DIR + SCR[k].file;

/**
 * Recorte de uma captura de tela, SEM ampliação (escala ≤ 1) e sem alterar pixels: a imagem inteira é
 * posicionada numa janela com overflow oculto. O clique abre a captura inteira na ampliação.
 * @param {string} key   chave de SCR
 * @param {{rect?:number[], scale?:number, alt:string, cap?:string, className?:string}} o  rect = [x, y, w, h] em pixels da captura
 */
export function shot(key, o) {
  const s = SCR[key];
  if (!s) throw new Error(`shot: captura ${key} inexistente`);
  const [x, y, w, hh] = o.rect || [0, 0, s.w, s.h];
  const k = o.scale ?? 1;
  if (k > 1) throw new Error(`shot: escala ${k} > 1 em ${s.file}`);
  if (x < 0 || y < 0 || x + w > s.w || y + hh > s.h) throw new Error(`shot: retângulo fora de ${s.file} (${s.w}×${s.h})`);
  const img = h('img', {
    src: scrSrc(key),
    alt: o.alt,
    width: s.w,
    height: s.h,
    decoding: 'async',
    draggable: 'false',
    style: { left: `${-x * k}px`, top: `${-y * k}px`, width: `${s.w * k}px`, height: `${s.h * k}px` },
  });
  const box = h('div', { class: `fcrop scr ${o.className || ''}`, 'data-screen': key, style: { width: `${Math.round(w * k)}px`, height: `${Math.round(hh * k)}px` } }, img);
  const caption = o.cap || `Captura de tela do autor no Spirula Studio, ${s.when}: ${s.what}.`;
  box.addEventListener('click', () => box.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src: scrSrc(key), caption } })));
  return box;
}

/* ---------- dados verificados (manifestos) ---------- */
const Q5 = frame('quadro-05');
/** Linha do Quadro 5, conferindo os trechos que o slide exibe. */
export function q5(etapa, ...parts) {
  const r = Q5.rows.find((x) => x[0] === etapa);
  if (!r) throw new Error(`Quadro 5 sem a etapa "${etapa}"`);
  for (const p of parts) if (!r[1].includes(p)) throw new Error(`Quadro 5 · ${etapa}: falta "${p}"`);
  return r[1];
}
// termos exibidos neste slide (legendas e identificação da execução)
q5('Câmeras', 'Fisheye (thin prism)');
q5('Feições e pares', 'SIFT');
q5('Reconstrução densa', 'RoMa v2');
q5('Mapas geométricos', 'MoGe-2');
q5('Processamento', 'Spirula Studio v2026.10.16', 'RTX 3060');

const rowOf = (t, label) => {
  const r = t.rows.find((x) => x[0] === label);
  if (!r) throw new Error(`Tabela ${t.number} sem a linha "${label}"`);
  return r;
};
const T1 = table('tabela-01');
const t1 = (label) => rowOf(T1, label)[1];
const T7 = table('tabela-07');
const t7 = (label) => rowOf(T7, label)[1].replace(/^29 out\. · /, '');

export const IND = {
  reg: t1('Imagens fisheye registradas').match(/^(\d+ de \d+)/)[1], // 540 de 540
  porLente: t1('Imagens registradas por lente'), // 270 de 270 em cada série
  erroMedio: t1('Erro de reprojeção médio e mediano').split(' e ')[0], // 1,162 px
  erroMediano: t1('Erro de reprojeção médio e mediano').split(' e ')[1], // 0,894 px
  densa: t1('Pontos da nuvem densa ao término da etapa'), // 15.430.252
  esparsa: t1('Pontos da reconstrução esparsa'), // 501.670
  obs: t1('Observações usadas no cálculo da reprojeção'),
  tAlin: t7('Alinhamento de referência'), // 3 min 37 s
  tDensa: t7('Reconstrução densa intermediária'), // 1 h 45 min 30 s
  tMapas: t7('Geração de mapas geométricos'), // 20 min 26 s
  tPrep: t7('Preparação completa de referência'), // 2 h 12 min 17 s
};
if (IND.reg !== '540 de 540' || IND.erroMedio !== '1,162 px' || IND.densa !== '15.430.252') throw new Error('f08: Tabela 1 divergente');
if (IND.tAlin !== t1('Duração do alinhamento') || IND.tDensa !== t1('Tempo da reconstrução densa')) throw new Error('f08: Tabela 1 × Tabela 7');

/** 15.430.252 → "15,43" (milhões), sem arredondar para mais do que o registrado. */
const DENSA_MI = (Number(IND.densa.replace(/\./g, '')) / 1e6).toFixed(2).replace('.', ',');
if (DENSA_MI !== '15,43') throw new Error('f08: nuvem densa em milhões');
const REG = IND.reg.replace(' de ', '/'); // 540/540

// ressalvas: conferidas nos acessores (p. 151, 158)
if (!/nuvem esparsa/.test(rd('preparacao.inicializacao').value)) throw new Error('f08: preparacao.inicializacao');
if (!/execuções distintas/.test(rd('preparacao.execucoes-distintas').value)) throw new Error('f08: preparacao.execucoes-distintas');
if (rd('preparacao.sam3-cobertura').value !== 'indeterminada') throw new Error('f08: preparacao.sam3-cobertura');

/* ---------- barra de etapas: extensões dos nomes medidas no recorte (px) ---------- */
const STAGES = ['Frames', 'Masks', 'Features', 'Matching', 'Mapping', 'Align', 'Dense point cloud', 'Depth', 'Finishing'];
if (rd('preparacao.etapas').value !== `${STAGES.slice(0, -1).join(', ')} e Finishing`) throw new Error('f08: etapas divergentes do TCC');
/** [nº da captura, x inicial, x final, etapas] · 1: Features → Mapping (alinhamento, p. 95); 2: Dense point cloud; 3: Depth. */
const MARKS = [
  [1, 213, 532, 'Features, Matching e Mapping'],
  [2, 653, 819, 'Dense point cloud'],
  [3, 858, 911, 'Depth'],
];

/* ---------- recortes (pixels das capturas) e escalas ---------- */
const R_MATRIX = [13, 273, 1206, 1206]; // matriz de pares (Figura 27)
const R_FISH = [1234, 273, 1240, 613]; // feições SIFT sobre duas vistas fisheye (Figura 27)
const R_LENS = [4, 389, 556, 50]; // painel de configuração: Fisheye (thin prism) · Camera / lens
const R_DENSA = [0, 150, 1045, 612]; // Placed cameras / Points + visualizador (Figura 55)
const R_MAPAS = [0, 184, 1120, 376]; // fotografia, normais e profundidade relativa da mesma vista
const K1 = 0.437; // matriz 1206 → 527 px
const W_RIGHT = 510; // largura da coluna direita (capturas 2 e 3)
const K2 = W_RIGHT / SCR.densa.w; // 0,488
const K3 = W_RIGHT / SCR.mapas.w; // 0,455
const K_LENS = 0.9;

const badge = (n) => h('span', { class: 'f08__n t-num', 'aria-hidden': 'true' }, String(n));
/** Legenda curta de uma captura: número, etapa e técnica; crédito à direita. */
const cap = (n, stage, tech, credit) =>
  h('figcaption', { class: 'f08__cap' }, badge(n), h('span', { class: 'f08__capt' }, h('b', {}, stage), ` · ${tech}`), h('span', { class: 'f08__src' }, credit));
/** Indicador de destaque. */
const metric = (n, value, label, cls = '') =>
  h('div', { class: `f08__m ${cls}` }, h('p', { class: 'f08__mv t-num' }, value), h('p', { class: 'f08__ml' }, n ? badge(n) : null, label));

export default {
  status: 'final',
  steps: 0,
  preload: ['etapas', 'corresp', 'config', 'densa', 'mapas'].map(scrSrc),
  render() {
    const head = h(
      'header',
      { class: 'f08__head' },
      h('h2', { class: 'f08__title' }, 'Preparação dos dados no Spirula Studio'),
      h('p', { class: 'f08__meta' }, h('b', {}, 'Execução de referência'), ' · Spirula Studio v2026.10.16 · RTX 3060'),
    );

    // topo: barra real (1,0×) com marcadores das três capturas
    const bar = h(
      'div',
      { class: 'f08__bar' },
      shot('etapas', { alt: 'Barra de etapas da interface: Frames, Masks, Features, Matching, Mapping, Align, Dense point cloud (em verde, em execução), Depth e Finishing' }),
      MARKS.map(([n, x0, x1, names]) => h('span', { class: 'f08__mk', style: { left: `${x0}px`, width: `${x1 - x0}px` }, title: names }, badge(n))),
    );
    const top = h(
      'section',
      { class: 'f08__top', 'aria-label': 'Sequência de etapas no Spirula Studio' },
      bar,
      h('p', { class: 'f08__src f08__topsrc' }, 'Capturas de tela do autor no Spirula Studio, 29 out. 2026; recortes em escala ≤ 1. Barra de etapas captada na etapa densa (em verde). Sequência: TCC, p. 55.'),
    );

    // centro, 1: matriz de pares | feições SIFT nas vistas fisheye + modelo de lente
    const p1 = h(
      'figure',
      { class: 'f08__p f08__p1' },
      cap(1, 'Alinhamento e correspondências', 'Fisheye e SIFT', 'recortes; Fig. 27 (p. 60), interface da etapa densa'),
      h(
        'div',
        { class: 'f08__p1body' },
        shot('corresp', {
          rect: R_MATRIX,
          scale: K1,
          className: 'f08__shot',
          alt: 'Matriz de correspondências: células em ciano marcam os pares de vistas relacionados',
          cap: 'Captura de tela do autor no Spirula Studio, 29 out. 2026: matriz de correspondências e feições em duas imagens fisheye (original da Figura 27, TCC, p. 60).',
        }),
        h(
          'div',
          { class: 'f08__p1side' },
          shot('corresp', {
            rect: R_FISH,
            scale: K1,
            className: 'f08__shot',
            alt: 'Duas imagens fisheye da sala com as feições SIFT marcadas por círculos verdes',
            cap: 'Captura de tela do autor no Spirula Studio, 29 out. 2026: matriz de correspondências e feições em duas imagens fisheye (original da Figura 27, TCC, p. 60).',
          }),
          h('p', { class: 'f08__lbl' }, '↑ feições SIFT em duas vistas fisheye'),
          h('p', { class: 'f08__lbl' }, '← matriz de pares de vistas'),
          h(
            'div',
            { class: 'f08__lens' },
            shot('config', {
              rect: R_LENS,
              scale: K_LENS,
              className: 'f08__shot',
              alt: 'Configuração Camera / lens: Fisheye (thin prism)',
              cap: 'Captura de tela do autor no Spirula Studio, 29 out. 2026, 13:31: painel de configuração da preparação (mesma configuração da Figura 24, TCC, p. 57).',
            }),
            h('p', { class: 'f08__src' }, 'Recorte do painel de configuração, 13:31 (mesma configuração da Fig. 24, p. 57).'),
          ),
        ),
      ),
    );

    // centro, 2 e 3: nuvem densa e mapas geométricos
    const p2 = h(
      'figure',
      { class: 'f08__p f08__p2' },
      cap(2, 'Reconstrução densa', 'RoMa v2', 'recorte; Fig. 55 (p. 97)'),
      shot('densa', {
        rect: R_DENSA,
        scale: K2,
        className: 'f08__shot',
        alt: 'Nuvem densa intermediária da sala com as posições das imagens em laranja; cabeçalho Placed cameras: 540 of 540, Points: 15430252',
        cap: 'Captura do autor no Spirula Studio, 29 out. 2026: nuvem densa intermediária e posições das imagens (original da Figura 55, TCC, p. 97).',
      }),
    );
    const p3 = h(
      'figure',
      { class: 'f08__p f08__p3' },
      cap(3, 'Estimativa geométrica', 'MoGe-2', 'recorte; etapa Depth'),
      shot('mapas', {
        rect: R_MAPAS,
        scale: K3,
        className: 'f08__shot',
        alt: 'Etapa Depth: fotografia fisheye, mapa de normais e mapa de profundidade relativa da mesma vista',
        cap: 'Captura do autor no Spirula Studio, 29 out. 2026: etapa Depth com fotografia, normais e profundidade relativa da mesma vista.',
      }),
    );
    const center = h('section', { class: 'f08__center', 'aria-label': 'Capturas das três etapas principais' }, p1, h('div', { class: 'f08__right' }, p2, p3));

    // base: indicadores da Tabela 1 e tempo total (Tabela 7), ressalvas em um bloco
    const indicators = h(
      'section',
      { class: 'f08__inds', 'aria-label': 'Indicadores da execução de referência' },
      metric(1, REG, 'imagens registradas'),
      metric(1, IND.erroMedio, 'erro médio de reprojeção'),
      metric(2, h('span', {}, DENSA_MI, h('span', { class: 'f08__unit' }, ' milhões')), 'pontos na nuvem densa intermediária'),
      metric(0, IND.tPrep, 'preparação completa', 'f08__m--sec'),
      h('p', { class: 'f08__pg f08__indsrc' }, 'Tabela 1 (TCC, p. 95) e Tabela 7 (p. 140).'),
    );
    const cav = (text, pages) => h('li', {}, text, h('span', { class: 'f08__pg' }, ` (p. ${pages})`));
    const caveats = h(
      'ul',
      { class: 'f08__cav', 'aria-label': 'Ressalvas' },
      cav('Execução de referência (29 out. 2026), distinta do treinamento selecionado', '98, 158'),
      cav('Erro de reprojeção ≠ precisão dimensional', '60, 144'),
      cav('Nuvem densa não usada na inicialização do selecionado', '61, 151'),
      cav('Máscaras: uso não comprovado integralmente (cobertura indeterminada)', '59, 97'),
    );

    return h(
      'div',
      { class: 'f08' },
      head,
      top,
      center,
      indicators,
      caveats,
      refsLine(['spirula2026a', 'lowe2004', 'schonberger2016', 'edstedt2025', 'wangmoge2025'], { className: 'f08__refs' }),
    );
  },
};
