/**
 * Versão de 15 min · slide 09 · Parâmetros de treinamento no Spirula Studio (tema escuro, 45 s).
 * Parte IV · Resultados (§3.3.4, p. 62–64; §4.3, p. 98). Revisão de síntese: só os recortes do registro.
 *
 * Estado único, duas áreas, sem a captura inteira e sem coluna explicativa:
 *  - esquerda: destaque "60.000 iterações" (treinamento selecionado, Quadro 6, p. 62) sobre o recorte REAL
 *    da linha "120,000 Training steps", com a legenda "120.000 neste registro · 60.000 no treinamento
 *    selecionado" (o registro não foi alterado); abaixo, as duas ressalvas discretas: GPU do treinamento
 *    selecionado não determinada (p. 98) e supervisão por profundidade com peso 0, leitura habilitada
 *    (Quadro 6, p. 62; p. 63);
 *  - direita: sete recortes do mesmo registro em tamanho original (janelas com overflow oculto do arquivo
 *    assets/figures/screens/spirula-treino-120k-b.png, 817 × 705, nenhum pixel alterado), na ordem da
 *    interface, cada um com legenda curta em português: limite de 3 milhões de gaussianas, 3DGS, harmônicas
 *    esféricas de grau 3, PPISP e Bilateral Grid, supressão Mild de floaters, supervisão por normais (o
 *    registro mostra só a opção ativada; o peso 0,01 vem do Quadro 6, p. 62, e é rotulado assim) e
 *    inicialização por nuvem esparsa.
 * Procedência no cabeçalho: registro do ensaio de 120.000 iterações (captura de 31 out. 2026, interface
 * citada no TCC, p. 64 e 98); o treinamento selecionado (60.000) usou a mesma configuração, exceto o número
 * de iterações (Quadro 7, p. 64: 60.000 e 120.000 na mesma coluna; os config.json dos dois ensaios diferem
 * só no número de iterações e na pasta de saída). Não existe captura da configuração do ensaio de 60.000.
 * Movido para o material suplementar: captura inteira anotada, predefinição 360 camera, dispositivo RTX 4060
 * e a função de cada parâmetro (A08 = x24, slide 09 da revisão anterior); Quadro 6 integral (qualidade
 * Medium, reprojeção pinhole, perda alfa etc.) e Figura 29 ilustrativa (A07 = x07).
 */
import { h } from '../core/dom.js';
import { frame } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { apxLabel } from '../core/apx.js';

const Q6 = frame('quadro-06');
const Q7 = frame('quadro-07');
const q6 = Q6.rows.map((r) => r[1]).join(' ');
// conferência: tudo o que o slide afirma sobre o treinamento selecionado está no Quadro 6
for (const s of ['Nuvem esparsa', '3DGS', '60.000 iterações', 'teto de 3.000.000', 'harmônicas esféricas de grau 3', 'Leitura de normais, profundidade e máscaras habilitada', '0,01 para normais e zero para profundidade', 'PPISP e Bilateral Grid', 'Supressão Mild']) {
  if (!q6.includes(s)) throw new Error(`f09: Quadro 6 sem "${s}"`);
}
// Quadro 7: 60.000 e 120.000 compartilham a mesma coluna (mesmos valores nos parâmetros que diferiram)
if (!/^60\.000 e 120\.000$/.test(Q7.columns[3])) throw new Error('f09: Quadro 7 sem a coluna "60.000 e 120.000"');
const Q7_DEPTH = Q7.rows.find((r) => /profundidade/.test(r[0]));
if (!Q7_DEPTH || Q7_DEPTH[3] !== '0') throw new Error('f09: Quadro 7 sem peso 0 de profundidade em 60.000 e 120.000');

// captura de 31 out. 2026 (817 px de largura); parte inferior: opções básicas do treinamento
const SHOT = { file: 'assets/figures/screens/spirula-treino-120k-b.png', w: 817, h: 705 };

// recortes: retângulo [x, y, w, h] em pixels do arquivo, exibidos em tamanho original (1:1)
const ITER = { rect: [12, 3, 544, 51], alt: 'Recorte do registro: 120,000 Training steps' };
const ROWS = [
  { rect: [12, 59, 544, 52], cap: 'Limite de 3 milhões de gaussianas', alt: '3,000,000 Max splats' },
  { rect: [12, 116, 544, 51], cap: 'Representação 3DGS', alt: '3dgs Primitive' },
  { rect: [12, 230, 544, 51], cap: 'Harmônicas esféricas de grau 3', alt: '3 Color detail (SH)' },
  { rect: [12, 286, 544, 109], cap: 'PPISP e Bilateral Grid', alt: 'Bilateral Grid color correction e PPISP color correction ativados' },
  { rect: [12, 411, 544, 51], cap: 'Supressão Mild de floaters', alt: 'mild Floater suppression' },
  { rect: [12, 592, 544, 52], cap: 'Supervisão por normais', weight: true, alt: 'Use dataset normal maps ativado' },
  { rect: [12, 649, 544, 51], cap: 'Inicialização por nuvem esparsa', alt: 'Sparse points Starting points' },
];
for (const r of [ITER, ...ROWS]) {
  const [x, y, w, hh] = r.rect;
  if (x < 0 || y < 0 || x + w > SHOT.w || y + hh > SHOT.h) throw new Error(`f09: recorte fora da captura (${r.alt})`);
}

/** Recorte de uma faixa do registro, em tamanho original (janela com overflow oculto; imagem inalterada). */
function rowCrop(r, cls = '') {
  const [x, y, w, hh] = r.rect;
  return h(
    'div',
    { class: `f09__crop ${cls}`, style: { width: `${w}px`, height: `${hh}px` } },
    h('img', {
      src: SHOT.file,
      alt: `Recorte do registro: ${r.alt}`,
      width: SHOT.w,
      height: SHOT.h,
      decoding: 'async',
      draggable: 'false',
      style: { left: `${-x}px`, top: `${-y}px`, width: `${SHOT.w}px`, height: `${SHOT.h}px` },
    }),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [SHOT.file],
  render() {
    const head = h(
      'header',
      { class: 'f09__head' },
      h('h2', { class: 'f09__title' }, 'Parâmetros de treinamento no Spirula Studio'),
      h(
        'p',
        { class: 'f09__same' },
        h('b', {}, 'Registro do ensaio de 120.000 iterações.'),
        ' O treinamento selecionado usou a mesma configuração, exceto o número de iterações ',
        h('span', { class: 'f09__pg' }, `(Quadro ${Q7.number}, TCC, p. ${Q7.printedPage})`),
        '.',
      ),
    );

    const hero = h(
      'section',
      { class: 'f09__hero', 'aria-label': 'Iterações do treinamento selecionado' },
      h('p', { class: 'f09__k f09__k--sel' }, 'Treinamento selecionado'),
      h('p', { class: 'f09__big t-num' }, '60.000'),
      h('p', { class: 'f09__unit' }, 'iterações'),
      rowCrop(ITER, 'is-key'),
      h('p', { class: 'f09__note' }, '120.000 neste registro ·', h('br'), '60.000 no treinamento selecionado'),
      h(
        'div',
        { class: 'f09__caveats' },
        h('p', {}, 'GPU do treinamento selecionado não determinada ', h('span', { class: 'f09__pg' }, '(p. 98)')),
        h('p', {}, `Supervisão por profundidade: peso ${Q7_DEPTH[3]}, leitura habilitada `, h('span', { class: 'f09__pg' }, `(p. ${Q6.printedPage}–63)`)),
      ),
    );

    const list = h(
      'section',
      { class: 'f09__list', 'aria-label': 'Recortes do registro de configuração' },
      h('p', { class: 'f09__k' }, 'Recortes do registro · tamanho original'),
      h(
        'div',
        { class: 'f09__rows' },
        ROWS.map((r) =>
          h(
            'div',
            { class: 'f09__row' },
            rowCrop(r),
            h(
              'div',
              { class: 'f09__cap' },
              h('p', { class: 'f09__v' }, r.cap),
              r.weight ? h('p', { class: 'f09__w' }, 'peso 0,01 ', h('span', { class: 'f09__pg' }, `(Quadro ${Q6.number}, p. ${Q6.printedPage})`)) : null,
            ),
          ),
        ),
      ),
    );

    const foot = h(
      'footer',
      { class: 'f09__foot' },
      h('p', { class: 'f09__src' }, 'Captura de tela do autor no Spirula Studio, 31 out. 2026 (interface citada no TCC, p. 64 e 98); recortes em tamanho original, sem alteração.'),
      refsLine(['kerbl2023', 'spirula2026a', 'spirula2026b', 'deutsch2026', 'wangyuehao2024', 'wangmoge2025'], { className: 'f09__refs' }),
      h('p', { class: 'f09__apx', 'data-credit': '' }, `Registro completo anotado: ${apxLabel('x24')} · Quadro ${Q6.number} integral: ${apxLabel('x07')}`),
    );

    return h('div', { class: 'f09' }, head, h('div', { class: 'f09__stage' }, hero, list), foot);
  },
};
