/**
 * Versão de 15 min · slide 08: Preparação dos dados no Spirula Studio (estado único, tema claro, 55 s).
 * Parte IV: Resultados. Substitui, nesta versão, o slide 09 da versão de 20 min (d09, que permanece intacto).
 *
 * Composição: barra de etapas real da interface (recorte em tamanho nativo) com legendas em português
 * (TCC, p. 55) → três linhas "configuração → parâmetros → produto → indicador":
 *   1 · câmeras, feições e alinhamento: recortes do painel de configuração (360 camera; High; Fisheye
 *       (thin prism); One camera per folder; Automatic) + Quadro 5 + correspondências (original da
 *       Figura 27) + 540 de 540 e 1,162 px (Tabela 1);
 *   2 · reconstrução densa: Balanced + RoMa v2 2.0.1 + nuvem densa (original da Figura 55) + 15.430.252;
 *   3 · mapas geométricos: MoGe-2 base, normais e profundidade + etapa Depth + mapas das 540 imagens.
 * Tempos da Tabela 7 (p. 140) discretos em cada linha; preparação completa no cabeçalho (mesma execução,
 * não somar: "O intervalo total dessa execução já abrange as operações listadas", p. 140).
 * Ressalvas mantidas: pontos ≠ gaussianas e inicialização pela nuvem esparsa (p. 61, 151); indicadores da
 * execução de referência, do conjunto do ensaio preliminar, distinta do treinamento selecionado (p. 98, 158);
 * erro de reprojeção no plano das imagens, sem aferição dimensional da sala (p. 60, 144); SAM 3 só em
 * ensaios, com leitura de máscaras preexistentes habilitada, geração automática desativada, feições e
 * correspondências sem máscaras e cobertura indeterminada (Quadro 5; p. 59, 97).
 *
 * Capturas de tela originais do autor (public/assets/figures/screens/): recortes exibidos com escala ≤ 1,
 * sem alterar pixels (a imagem inteira fica numa janela com overflow oculto, como em figcrop.js).
 * Material suplementar: A03 (Quadro 5 integral), A04 (máscaras), A05 (alinhamento), A06 (densa e mapas).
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
q5('Importação', '360 camera');
q5('Câmeras', 'High', 'Fisheye (thin prism)', 'Um grupo de parâmetros intrínsecos por pasta');
q5('Máscaras', 'Leitura de máscaras preexistentes habilitada', 'Geração automática');
q5('Feições e pares', 'SIFT', '2.400 pixels', 'seleção automática de pares', 'força bruta', 'verificação geométrica');
q5('Modelo esparso', 'Motor interno de SfM');
q5('Reconstrução densa', 'Balanced', 'RoMa v2, checkpoint 2.0.1');
q5('Mapas geométricos', 'MoGe-2 base (ViT-B)', '1.064 × 1.064', 'Profundidade relativa e normais');
q5('Processamento', 'Spirula Studio v2026.10.16', 'NVIDIA GeForce RTX 3060');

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
const MAPAS = rd('preparacao.mapas'); // mapas de normais e de profundidade relativa para as 540 imagens (p. 97)
if (!/540 imagens/.test(MAPAS.value)) throw new Error('f08: preparacao.mapas');

/* ---------- barra de etapas: centros dos nomes medidos no recorte (px) e legendas do TCC (p. 55) ---------- */
const STAGES = [
  ['Frames', 47, 'importação', 1],
  ['Masks', 146, 'máscaras', 2],
  ['Features', 253, 'feições (SIFT)', 1],
  ['Matching', 372, 'correspondência', 2],
  ['Mapping', 493, 'poses e nuvem esparsa', 1],
  ['Align', 591, 'nivelamento pelo piso', 2],
  ['Dense point cloud', 736, 'nuvem densa (RoMa v2)', 1],
  ['Depth', 885, 'profundidade e normais (MoGe-2)', 2],
  ['Finishing', 993, 'finalização', 1],
];
if (rd('preparacao.etapas').value !== `${STAGES.slice(0, -1).map((s) => s[0]).join(', ')} e Finishing`) throw new Error('f08: etapas divergentes do TCC');

const K = 0.7; // escala dos recortes do painel de configuração (texto da interface ≈ 15 px)

/** Valor de destaque com rótulo. */
const metric = (value, label, cls = '') => h('div', { class: `f08__m ${cls}` }, h('p', { class: 'f08__mv t-num' }, value), h('p', { class: 'f08__ml' }, label));
/** Ressalva curta junto ao indicador. */
const caveat = (...t) => h('p', { class: 'f08__cav' }, ...t);
/** Tempo registrado (Tabela 7). */
const time = (label, v) => h('p', { class: 'f08__time' }, `${label} `, h('b', { class: 't-num' }, v));
/** Parâmetro do Quadro 5: etapa + valores. */
const param = (k, v) => h('li', {}, h('b', {}, k), ' ', v);
/** Produto: captura com crédito curto. */
const product = (el, cap) => h('figure', { class: 'f08__prod' }, el, h('figcaption', { class: 'f08__source' }, cap));

export default {
  status: 'final',
  steps: 0,
  preload: ['config', 'etapas', 'corresp', 'densa', 'mapas'].map(scrSrc),
  render() {
    const head = h(
      'header',
      { class: 'f08__head' },
      h('h2', { class: 'f08__title' }, 'Preparação dos dados no Spirula Studio'),
      h(
        'div',
        { class: 'f08__meta' },
        h('p', {}, h('b', {}, 'Execução de referência'), ' · 29 out. 2026'),
        h('p', {}, 'Spirula Studio v2026.10.16 · NVIDIA GeForce RTX 3060'),
      ),
    );

    // barra real (1,0×) + legendas alternadas em duas linhas, com traços finos até cada etapa
    const bar = h(
      'div',
      { class: 'f08__bar' },
      shot('etapas', { alt: 'Barra de etapas da interface: Frames, Masks, Features, Matching, Mapping, Align, Dense point cloud (em verde, em execução), Depth e Finishing' }),
      STAGES.map(([name, x, gloss, row]) => h('span', { class: `f08__gl f08__gl--${row}`, style: { left: `${x}px` }, title: name }, gloss)),
    );
    const stages = h(
      'section',
      { class: 'f08__stages', 'aria-label': 'Etapas de preparação no Spirula Studio' },
      bar,
      h(
        'div',
        { class: 'f08__barside' },
        time('Preparação completa', IND.tPrep),
        h('p', { class: 'f08__note' }, 'da importação ao encerramento; já inclui os tempos abaixo: mesma execução, não somar (Tabela 7, p. 140).'),
        h('p', { class: 'f08__source' }, 'Recortes de capturas de tela do autor, 29 out. 2026, escala ≤ 1; tracejado: linhas omitidas. Barra captada na etapa densa (verde). Legendas: TCC, p. 55.'),
      ),
    );

    // linha 1: câmeras, feições e alinhamento
    const r1 = [
      h(
        'div',
        { class: 'f08__ui' },
        shot('config', { rect: [0, 56, 440, 48], scale: K, alt: 'Predefinição 360 camera (360-camera)' }),
        h('span', { class: 'f08__omit', 'aria-hidden': 'true' }),
        shot('config', { rect: [0, 333, 590, 216], scale: K, alt: 'Quality: High (recommended); Camera / lens: Fisheye (thin prism); Camera sharing: One camera per folder; Image matching: Automatic' }),
      ),
      h(
        'ul',
        { class: 'f08__q5' },
        param('Importação', 'predefinição 360 camera'),
        param('Câmeras', 'qualidade High · Fisheye (thin prism) · um grupo de intrínsecos por pasta'),
        param('Feições e pares', 'SIFT, lado máximo de 2.400 px · seleção automática · força bruta e verificação geométrica'),
        param('Modelo esparso', 'motor interno de SfM'),
      ),
      product(
        shot('corresp', { rect: [0, 262, 2487, 1222], scale: 0.15, alt: 'Matriz de pares de vistas relacionados e feições SIFT marcadas em verde sobre duas imagens fisheye', cap: 'Captura de tela do autor no Spirula Studio, 29 out. 2026: matriz de correspondências e feições em duas imagens fisheye (original da Figura 27, TCC, p. 60).' }),
        'Pares e feições (recorte; original da Fig. 27, p. 60)',
      ),
      h(
        'div',
        { class: 'f08__ind' },
        h('div', { class: 'f08__pair' }, metric(IND.reg, `imagens registradas (${IND.porLente})`), metric(IND.erroMedio, 'erro médio de reprojeção')),
        caveat('Ajuste no plano das imagens, não precisão dimensional da sala (p. 60, 144).'),
        time('Alinhamento', IND.tAlin),
      ),
    ];

    // linha 2: reconstrução densa
    const r2 = [
      h('div', { class: 'f08__ui' }, shot('config', { rect: [0, 1044, 610, 104], scale: K, alt: 'Enable dense reconstruction marcado; Quality: Balanced (recommended)' })),
      h('ul', { class: 'f08__q5' }, param('Reconstrução densa', 'qualidade Balanced · RoMa v2, checkpoint 2.0.1')),
      product(
        shot('densa', { scale: 0.22, alt: 'Nuvem densa intermediária da sala com as posições das imagens; cabeçalho Placed cameras: 540 of 540, Points: 15430252', cap: 'Captura do autor no Spirula Studio, 29 out. 2026: nuvem densa intermediária e posições das imagens (original da Figura 55, TCC, p. 97).' }),
        'Nuvem densa (original da Fig. 55, p. 97)',
      ),
      h(
        'div',
        { class: 'f08__ind' },
        metric(IND.densa, 'pontos na nuvem densa intermediária'),
        caveat('Pontos não são gaussianas: o treinamento selecionado partiu da nuvem esparsa (p. 61).'),
        time('Reconstrução densa', IND.tDensa),
      ),
    ];

    // linha 3: mapas geométricos
    const r3 = [
      h(
        'div',
        { class: 'f08__ui' },
        shot('config', { rect: [0, 687, 700, 104], scale: K, alt: 'Estimate depth and normals marcado; Geometry model: MoGe-2 base' }),
        h('span', { class: 'f08__omit', 'aria-hidden': 'true' }),
        shot('config', { rect: [37, 879, 375, 48], scale: K, alt: 'Normal maps e Depth maps marcados' }),
      ),
      h('ul', { class: 'f08__q5' }, param('Mapas geométricos', 'MoGe-2 base (ViT-B) · 1.064 × 1.064 px · profundidade relativa e normais')),
      product(
        shot('mapas', { scale: 0.26, alt: 'Etapa Depth: fotografia fisheye, mapa de normais e mapa de profundidade relativa da mesma vista', cap: 'Captura do autor no Spirula Studio, 29 out. 2026: etapa Depth com fotografia, normais e profundidade relativa da mesma vista.' }),
        'Etapa Depth: foto, normais, profundidade',
      ),
      h(
        'div',
        { class: 'f08__ind' },
        metric('540', 'imagens com mapas de normais e de profundidade (p. 97)', 'f08__m--sm'),
        caveat('Profundidade relativa, sem escala física aferida (p. 61).'),
        time('Mapas', IND.tMapas),
      ),
    ];

    const grid = h(
      'section',
      { class: 'f08__grid', 'aria-label': 'Configuração, produtos e indicadores da execução de referência' },
      h('p', { class: 'f08__ch' }, 'Interface · configuração'),
      h('p', { class: 'f08__ch' }, `Quadro 5 · parâmetros (p. ${Q5.printedPage}–58)`),
      h('p', { class: 'f08__ch' }, 'Interface · produto'),
      h('p', { class: 'f08__ch' }, 'Indicadores registrados'),
      ...r1.map((el) => (el.classList.add('f08__r1'), el)),
      ...r2.map((el) => (el.classList.add('f08__r2'), el)),
      ...r3.map((el) => (el.classList.add('f08__r3'), el)),
    );

    return h(
      'div',
      { class: 'f08' },
      head,
      stages,
      grid,
      h(
        'div',
        { class: 'f08__foot' },
        h('p', {}, h('b', {}, 'Máscaras (Quadro 5): '), 'leitura de preexistentes habilitada; geração automática desativada; feições e correspondências sem máscaras. SAM 3 só em ensaios; cobertura indeterminada (p. 59, 97).'),
        h('p', {}, h('b', {}, 'Execução de referência: '), 'conjunto do ensaio preliminar, distinta do treinamento selecionado (p. 98, 158).'),
      ),
      refsLine(['spirula2026a', 'lowe2004', 'schonberger2016', 'edstedt2025', 'wangmoge2025', 'carion2026'], { className: 'f08__refs' }),
    );
  },
};
