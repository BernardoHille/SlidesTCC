/**
 * Material suplementar da versão de 15 min · A03: Configuração completa da preparação (estado único, tema claro).
 * Quadro 5 integral (frame('quadro-05'), TCC, p. 57–58) ligado por marcadores numerados às capturas
 * originais da interface na execução de referência (29 out. 2026, 13:31):
 *   · painel de configuração (spirula-prep-config.png, mesma série e mesma configuração da Figura 24);
 *   · recortes da mesma série: importação "Copy, re-encoded as JPEG" e "Use the masks found next to the photos";
 *   · pré-visualização das fotografias (spirula-prep-fisheye.jpg, original da Figura 25, p. 58).
 * Marcador amarelo = linha do Quadro 5 visível nas capturas; marcador vazado = valor que vem apenas dos
 * registros de configuração e processamento (SIFT e 2.400 px, SfM, checkpoint, ViT-B, resolução, versão, GPU).
 * Escala ≤ 1 em todas as capturas; caminhos de pasta recortados fora.
 */
import { h } from '../core/dom.js';
import { frame } from '../core/data.js';
import { apxHead, apxSource } from '../components/appendix.js';
import { shot, scrSrc } from './f08-preparacao.js';

const Q5 = frame('quadro-05');
if (Q5.rows.length !== 8) throw new Error('A03: Quadro 5 com número inesperado de linhas');
// linhas do Quadro 5 visíveis nas capturas (número = ordem da linha no quadro)
const SEEN = new Set([1, 2, 3, 4, 6, 7]);
const ETAPAS = ['Importação', 'Câmeras', 'Máscaras', 'Feições e pares', 'Modelo esparso', 'Reconstrução densa', 'Mapas geométricos', 'Processamento'];
if (Q5.rows.some((r, i) => r[0] !== ETAPAS[i])) throw new Error('A03: ordem das linhas do Quadro 5 divergente');
// o que a captura mostra em cada linha marcada (rótulos da interface, em inglês)
const UI = {
  1: 'Preset · Photos into the dataset',
  2: 'Quality · Camera / lens · Camera sharing',
  3: 'Use the masks… (marcado) · Remove… (desmarcados)',
  4: 'Image matching: Automatic',
  6: 'Enable dense reconstruction · Quality: Balanced',
  7: 'Estimate depth and normals · MoGe-2 base · Normal maps · Depth maps',
};

const K = 0.55; // painel inteiro
// faixas do painel (y em pixels da captura) ligadas às linhas do Quadro 5
// [linha do Quadro 5, y0, y1, largura] em pixels da captura
const BANDS = [
  [1, 58, 102, 1303],
  [2, 337, 491, 590],
  [4, 502, 546, 590],
  [3, 568, 667, 420],
  [7, 689, 925, 705],
  [6, 1046, 1145, 612],
];

const mk = (n, on = true) => h('span', { class: `x03__mk t-num ${on ? '' : 'is-off'}` }, String(n));

export default {
  status: 'final',
  steps: 0,
  preload: ['config', 'fisheye', 'jpeg', 'mascaras'].map(scrSrc),
  render(ctx) {
    const head = apxHead({ key: ctx.slide.label || 'A03', title: ctx.slide.title });

    const table = h(
      'table',
      { class: 'apx-table x03__q5' },
      h('caption', {}, `Quadro ${Q5.number} · parâmetros adotados na preparação do conjunto de referência (TCC, p. ${Q5.printedPage}–58)`),
      h('thead', {}, h('tr', {}, h('th', { scope: 'col' }, ''), h('th', { scope: 'col' }, Q5.columns[0]), h('th', { scope: 'col' }, Q5.columns[1]))),
      h(
        'tbody',
        {},
        Q5.rows.map(([etapa, conf], i) =>
          h(
            'tr',
            {},
            h('td', { class: 'x03__mkc' }, mk(i + 1, SEEN.has(i + 1))),
            h('th', { scope: 'row' }, etapa),
            h('td', { title: UI[i + 1] ? `Na interface: ${UI[i + 1]}` : 'Sem campo correspondente nas capturas' }, conf),
          ),
        ),
      ),
    );
    const legend = h(
      'p',
      { class: 'x03__legend' },
      mk('n'),
      ' linha visível nas capturas   ',
      mk('n', false),
      ' só nos registros de configuração e processamento (a captura mostra Device: Auto)',
    );

    const panel = h(
      'figure',
      { class: 'x03__panel' },
      h(
        'div',
        { class: 'x03__pwrap' },
        shot('config', {
          scale: K,
          alt: 'Painel de configuração da preparação no Spirula Studio: 360 camera; Auto; High; Fisheye (thin prism); One camera per folder; Automatic; remoções desmarcadas; MoGe-2 base com mapas de normais e de profundidade; reconstrução densa Balanced',
          cap: 'Captura de tela do autor no Spirula Studio, 29 out. 2026, 13:31: painel de configuração da preparação (mesma série e mesma configuração da Figura 24, TCC, p. 57).',
        }),
        BANDS.map(([n, y0, y1, w]) =>
          h('span', { class: 'x03__band', style: { top: `${Math.round(y0 * K)}px`, height: `${Math.round((y1 - y0) * K)}px`, width: `${Math.round(w * K)}px` }, 'aria-hidden': 'true' }, mk(n)),
        ),
      ),
      h('figcaption', { class: 'apx__src' }, 'Painel de configuração da execução de referência, inteiro, em escala 0,55. Captura de tela do autor no Spirula Studio, 29 out. 2026, 13:31; mesma série e mesma configuração da Figura 24 (TCC, p. 57).'),
      apxSource('Quadro 5 (TCC, p. 57–58) e seção 3.3.3 (p. 55–61); fonte do quadro: registros de configuração e processamento (2026)'),
    );

    const fisheye = h(
      'figure',
      { class: 'x03__fig' },
      shot('fisheye', {
        scale: 0.13,
        alt: 'Pré-visualização das fotografias da pasta Camera01 no Spirula Studio, com a contagem Photos: 270',
        cap: 'Captura de tela do autor no Spirula Studio, 29 out. 2026: pré-visualização das fotografias do levantamento (original da Figura 25, TCC, p. 58).',
      }),
      h('figcaption', { class: 'apx__src' }, 'Conferência prévia das fotografias (Photos: 270); original da Figura 25 (p. 58).'),
    );
    const crops = h(
      'div',
      { class: 'x03__crops' },
      h('div', { class: 'x03__crow' }, mk(1), shot('jpeg', { scale: 0.7, alt: 'Photos into the dataset: Copy, re-encoded as JPEG' })),
      h('div', { class: 'x03__crow' }, mk(3), shot('mascaras', { rect: [0, 0, 560, 56], scale: 0.7, alt: 'Use the masks found next to the photos, marcado' })),
      h('p', { class: 'x03__note' }, 'Separação das duas lentes: 5.952 × 5.952 pixels por lente, em JPEG, uma pasta por lente; INSP e DNG preservados (p. 58).'),
      h('p', { class: 'apx__src' }, 'Recortes da captura de 29 out. 2026, 13:31 (mesma série), sem as linhas com caminhos de pasta.'),
    );

    return h(
      'div',
      { class: 'apx x03' },
      head,
      h(
        'div',
        { class: 'apx__body x03__body' },
        h(
          'div',
          { class: 'x03__left' },
          table,
          legend,
          h('div', { class: 'x03__bottom' }, fisheye, crops),
        ),
        panel,
      ),
    );
  },
};
