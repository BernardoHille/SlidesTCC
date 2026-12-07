/**
 * Material suplementar da versão de 15 min · A07 · Configuração completa do treinamento (tema claro, estado único).
 * §3.3.4 (p. 62–64) e §4.3 (p. 98).
 *
 *  - esquerda: captura original da Figura 29 (assets/figures/screens/spirula-treino-ilustrativo-a.png + -b.png,
 *    25 nov. 2026; a Figura 29 do TCC reproduz o trecho inferior). Exemplo ilustrativo POSTERIOR: General
 *    purpose (3dgs) e 1.000.000 não correspondem ao treinamento selecionado (p. 62–63). Contornos tracejados
 *    marcam esses dois valores; o trecho intermediário (botões e caminho da pasta de saída) aparece omitido.
 *  - direita, em cima: Quadro 6 integral (data/frames.json).
 *  - direita, embaixo: explicações curtas dos parâmetros principais (p. 63–64) e transcrição de trecho do
 *    arquivo de configuração do treinamento de 60.000 iterações (config.json; chaves que correspondem às
 *    linhas do Quadro 6, na ordem do arquivo, sem caminhos). Os arquivos dos ensaios de 60.000 e 120.000
 *    diferem apenas em num_iterations e na pasta de saída (conferência do autor desta apresentação).
 */
import { h } from '../core/dom.js';
import { frame, table } from '../core/data.js';
import { apxHead, apxSource, apxTable } from '../components/appendix.js';
import { refsLine } from '../components/refs.js';

const Q6 = frame('quadro-06');
const T2 = table('tabela-02');

// captura de 25 nov. 2026 (800 px de largura), em duas partes; trecho intermediário omitido
const SHOT = {
  a: { file: 'assets/figures/screens/spirula-treino-ilustrativo-a.png', w: 800, h: 345, alt: 'Captura ilustrativa: RTX 3060 e predefinição General purpose (3dgs)' },
  b: { file: 'assets/figures/screens/spirula-treino-ilustrativo-b.png', w: 800, h: 675, alt: 'Captura ilustrativa: 60,000 Training steps, 1,000,000 Max splats e demais opções básicas' },
};
const S = 0.5; // visão geral (clique abre cada parte em tamanho original)
// valores do exemplo que diferem do treinamento selecionado (Quadro 6: 360 camera; 3.000.000)
const DIFF = { a: [26, 253, 754, 50], b: [26, 58, 430, 50] };
const q6 = Q6.rows.map((r) => r[1]).join(' ');
if (!q6.includes('360 camera') || !q6.includes('3.000.000')) throw new Error('x07: Quadro 6 sem 360 camera / 3.000.000');

// Transcrição (não é captura) de chaves do config.json do treinamento de 60.000 iterações, na ordem do arquivo.
const CONFIG = [
  ['preset', '"360-camera"'],
  ['num_iterations', '60000'],
  ['load_masks', 'true'],
  ['apply_loss_for_mask', 'false'],
  ['load_depths', 'true'],
  ['load_normals', 'true'],
  ['seed_pointcloud', '"sparse"'],
  ['warp_to_pinhole', 'true'],
  ['warp_face_fit', '"uniform"'],
  ['primitive', '"3dgs"'],
  ['sh_degree', '3'],
  ['use_camera_optimizer', 'false'],
  ['quality', '"medium"'],
  ['cap_max', '3000000'],
  ['floater_suppression', '"mild"'],
  ['depth_supervision_weight', '0'],
  ['normal_supervision_weight', '0.01'],
  ['use_bilateral_grid', 'true'],
  ['use_ppisp', 'true'],
];

const EXPLAIN = [
  ['Normais, peso 0,01', 'o ajuste considerou a diferença entre a direção estimada de uma superfície (mapas do MoGe-2) e a obtida na renderização (p. 63).'],
  ['Profundidade, peso 0', 'leitura habilitada, mas o peso zero fez com que esse mapa não contribuísse diretamente para o ajuste (p. 63).'],
  ['Perda alfa desativada', 'essa supervisão trata pixels mascarados como espaço vazio; desativada, os pixels mascarados, quando disponíveis, são ignorados no ajuste. A cobertura das máscaras no conjunto definitivo permaneceu indeterminada (p. 63).'],
  ['PPISP, depois Bilateral Grid', 'o PPISP modela diferenças de aparência associadas à captura e ao processamento de imagem da câmera; a Bilateral Grid trata diferenças locais de aparência entre vistas (p. 63–64).'],
  ['Floaters, modo Mild', 'reduz gaussianas flutuantes, que podem aparecer como manchas ou filamentos suspensos quando se muda de ponto de vista (p. 64).'],
];

function part(key) {
  const sh = SHOT[key];
  const [x, y, w, hh] = DIFF[key];
  const el = h(
    'div',
    { class: 'x07__part', style: { width: `${Math.round(sh.w * S)}px`, height: `${Math.round(sh.h * S)}px` } },
    h('img', { src: sh.file, alt: sh.alt, width: Math.round(sh.w * S), height: Math.round(sh.h * S), decoding: 'async', draggable: 'false' }),
    h('span', { class: 'x07__ol', 'aria-hidden': 'true', style: { left: `${x * S}px`, top: `${y * S}px`, width: `${w * S}px`, height: `${hh * S}px` } }),
  );
  el.title = 'Ver em tamanho original';
  el.addEventListener('click', () => el.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src: sh.file, caption: `Captura ilustrativa posterior do Spirula Studio, 25 nov. 2026 (original da Figura 29, TCC, p. 63), ${key === 'a' ? 'trecho superior' : 'trecho inferior'}; não corresponde ao treinamento selecionado.` } })));
  return el;
}

export default {
  status: 'final',
  steps: 0,
  preload: [SHOT.a.file, SHOT.b.file],
  render(ctx) {
    const head = apxHead({ key: ctx.slide.label || 'A07', title: ctx.slide.title }, { aside: refsLine(['kerbl2023', 'spirula2026a', 'spirula2026b', 'deutsch2026', 'wangyuehao2024', 'wangmoge2025'], { className: 'x07__refs' }) });

    const fig = h(
      'figure',
      { class: 'x07__fig' },
      h('p', { class: 'apx__k' }, 'Figura 29 · exemplo ilustrativo'),
      h('div', { class: 'x07__ui' }, part('a'), h('p', { class: 'x07__omit' }, '[…] trecho omitido: botões de predefinição e pasta de saída'), part('b')),
      h(
        'figcaption',
        { class: 'x07__cap' },
        h('p', { class: 'x07__warn' }, h('b', {}, 'Exemplo ilustrativo posterior (25 nov. 2026); não corresponde ao treinamento selecionado: '), 'General purpose (3dgs), 1.000.000 (Figura 29, TCC, p. 63).'),
        apxSource('Captura de tela do autor no Spirula Studio, 25 nov. 2026: original da Figura 29, que reproduz o trecho inferior. Tracejado: valores que diferem do Quadro 6'),
      ),
    );

    const q6 = h(
      'section',
      { class: 'x07__q6' },
      apxTable({ caption: `Quadro ${Q6.number} · parâmetros do treinamento selecionado de 60.000 iterações (p. ${Q6.printedPage})`, columns: Q6.columns, rows: Q6.rows, className: 'x07__table' }),
      apxSource(`Fonte: ${Q6.source.replace(/\.$/, '')}. Treinamento concluído em 2 nov. 2026; GPU, duração e versão exata do executável não determinadas (TCC, p. ${T2.printedPage})`),
    );

    const explain = h(
      'section',
      { class: 'x07__exp' },
      h('p', { class: 'apx__k' }, 'O que os parâmetros principais fazem'),
      h('dl', { class: 'x07__dl' }, EXPLAIN.map(([t, d]) => h('div', {}, h('dt', {}, t), h('dd', {}, d)))),
    );

    const config = h(
      'section',
      { class: 'x07__cfg' },
      h('p', { class: 'apx__k' }, 'config.json · treinamento de 60.000 iterações'),
      h('pre', { class: 'x07__json', 'aria-label': 'Trecho do config.json do treinamento de 60.000 iterações' }, CONFIG.map(([k, v]) => h('span', { class: 'x07__line' }, h('span', { class: 'x07__key' }, `"${k}"`), ': ', h('span', { class: 'x07__v' }, v)))),
      h('p', { class: 'x07__small' }, 'Transcrição de trecho do arquivo de configuração do treinamento de 60.000 iterações (config.json): chaves das linhas do Quadro 6, na ordem do arquivo; demais chaves e caminhos omitidos. O arquivo do ensaio de 120.000 difere deste apenas em num_iterations e na pasta de saída.'),
    );

    return h(
      'div',
      { class: 'apx x07' },
      head,
      h('div', { class: 'apx__body' }, h('div', { class: 'x07__grid' }, fig, q6, explain, config)),
    );
  },
};
