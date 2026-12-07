/**
 * Versão de 15 min · slide 09 · Parâmetros de treinamento no Spirula Studio (slide novo; tema escuro, 50 s).
 * Parte IV · Resultados (§3.3.4, p. 62–64; §4.3, p. 98).
 *
 * Estado único, duas áreas:
 *  - esquerda: a captura REAL da interface de configuração do ensaio de 120.000 iterações
 *    (assets/figures/screens/spirula-treino-120k-a.png + -b.png, mesma captura de 31 out. 2026; o trecho
 *    entre as duas partes, com botões de predefinição e caminho da pasta de saída, foi omitido e aparece
 *    marcado como omitido). Não existe captura da configuração do treinamento selecionado de 60.000:
 *    o TCC cita esta interface (p. 64 e 98) e o Quadro 7 agrupa 60.000 e 120.000 na mesma coluna; os
 *    arquivos config.json dos dois ensaios diferem apenas no número de iterações e na pasta de saída.
 *    Contornos finos e números (anotação desta apresentação) marcam as linhas principais; o dispositivo
 *    (RTX 4060) fica tracejado, com a ressalva de que a GPU do treinamento selecionado não foi determinada.
 *  - direita: cada linha marcada em recorte do MESMO arquivo em tamanho original (1:1, janela com
 *    overflow oculto; nenhum pixel alterado) ao lado do parâmetro do treinamento selecionado segundo o
 *    Quadro 6 (p. 62), com glosa curta do TCC (p. 62–64). Qualidade Medium e profundidade (leitura
 *    habilitada, peso 0) vêm em seguida, sem recorte.
 * A Figura 29 (captura ilustrativa posterior, General purpose (3dgs), 1.000.000) NÃO aparece aqui: fica no
 * material suplementar A07 com o Quadro 6 integral.
 */
import { h } from '../core/dom.js';
import { frame } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { apxLabel } from '../core/apx.js';

const Q6 = frame('quadro-06');
const Q7 = frame('quadro-07');
const q6 = Q6.rows.map((r) => r[1]).join(' ');
// conferência: tudo o que o slide afirma sobre o treinamento selecionado está no Quadro 6
for (const s of ['360 camera', 'qualidade Medium', 'Nuvem esparsa', 'Reprojeção pinhole', '3DGS', '60.000 iterações', 'teto de 3.000.000', 'harmônicas esféricas de grau 3', 'Leitura de normais, profundidade e máscaras habilitada', '0,01 para normais e zero para profundidade', 'PPISP e Bilateral Grid', 'Supressão Mild']) {
  if (!q6.includes(s)) throw new Error(`x24: Quadro 6 sem "${s}"`);
}
// Quadro 7: 60.000 e 120.000 compartilham a mesma coluna (mesmos valores nos parâmetros que diferiram)
if (!/^60\.000 e 120\.000$/.test(Q7.columns[3])) throw new Error('x24: Quadro 7 sem a coluna "60.000 e 120.000"');

// captura de 31 out. 2026 (817 px de largura), em duas partes; trecho intermediário omitido
const SHOT = {
  a: { file: 'assets/figures/screens/spirula-treino-120k-a.png', w: 817, h: 410 },
  b: { file: 'assets/figures/screens/spirula-treino-120k-b.png', w: 817, h: 705 },
};
const S = 0.58; // visão geral da captura (abaixo do tamanho original)
const K = 1; // recortes das linhas: tamanho original

// linhas marcadas: retângulo [x, y, w, h] em pixels do arquivo; texto do treinamento selecionado (Quadro 6)
const ROWS = [
  { n: 1, part: 'a', rect: [14, 257, 544, 52], ol: [14, 257, 742, 52], value: 'Predefinição 360 camera', gloss: 'vistas circulares reprojetadas em perspectiva' },
  { n: 2, part: 'b', rect: [12, 3, 544, 51], value: '60.000 iterações', note: '120.000 neste registro · 60.000 no treinamento selecionado', gloss: 'passos de ajuste' },
  { n: 3, part: 'b', rect: [12, 59, 544, 52], value: 'Teto de 3.000.000 de gaussianas', gloss: 'limite de primitivas' },
  { n: 4, part: 'b', rect: [12, 116, 544, 51], value: '3DGS', gloss: '3D Gaussian Splatting' },
  { n: 5, part: 'b', rect: [12, 230, 544, 51], value: 'Harmônicas esféricas de grau 3', gloss: 'cor conforme a direção de observação' },
  { n: 6, part: 'b', rect: [12, 286, 544, 109], value: 'PPISP e Bilateral Grid', gloss: 'diferenças de aparência da captura' },
  { n: 7, part: 'b', rect: [12, 411, 544, 51], value: 'Supressão Mild de floaters', gloss: 'reduz artefatos flutuantes' },
  { n: 8, part: 'b', rect: [12, 592, 544, 52], value: 'Supervisão por normais, peso 0,01', gloss: 'direção das superfícies (mapas do MoGe-2)' },
  { n: 9, part: 'b', rect: [12, 649, 544, 51], value: 'Nuvem esparsa como pontos iniciais', gloss: 'posições e cores iniciais' },
];
const DEVICE = { part: 'a', rect: [14, 148, 506, 52] }; // RTX 4060 (tracejado; GPU do selecionado indeterminada)

for (const r of ROWS) {
  const [x, y, w, hh] = r.rect;
  const sh = SHOT[r.part];
  if (x < 0 || y < 0 || x + w > sh.w || y + hh > sh.h) throw new Error(`x24: recorte ${r.n} fora da captura`);
}

/** Parte da captura em escala S, com contornos e números (anotação; a imagem não é alterada). */
function part(key) {
  const sh = SHOT[key];
  const box = h(
    'div',
    { class: `x24__part x24__part--${key}`, style: { width: `${Math.round(sh.w * S)}px`, height: `${Math.round(sh.h * S)}px` } },
    h('img', {
      src: sh.file,
      alt: key === 'a' ? 'Interface do Spirula Studio: conjunto de dados, dispositivo e predefinição 360 camera' : 'Interface do Spirula Studio: opções básicas do treinamento, de Training steps a Starting points',
      width: Math.round(sh.w * S),
      height: Math.round(sh.h * S),
      decoding: 'async',
      draggable: 'false',
    }),
  );
  const outline = (rect, cls) => {
    const [x, y, w, hh] = rect;
    return h('span', { class: `x24__ol ${cls || ''}`, 'aria-hidden': 'true', style: { left: `${x * S}px`, top: `${y * S}px`, width: `${w * S}px`, height: `${hh * S}px` } });
  };
  if (DEVICE.part === key) box.append(outline(DEVICE.rect, 'x24__ol--dash'));
  for (const r of ROWS.filter((x) => x.part === key)) {
    box.append(outline(r.ol || r.rect));
    box.append(h('span', { class: 'x24__mk t-num', 'aria-hidden': 'true', style: { top: `${(r.rect[1] + r.rect[3] / 2) * S}px` } }, String(r.n)));
  }
  return box;
}

/** Recorte de uma linha do mesmo arquivo, em tamanho original (janela com overflow oculto). */
function rowCrop(r) {
  const sh = SHOT[r.part];
  const [x, y, w, hh] = r.rect;
  return h(
    'div',
    { class: 'x24__crop', style: { width: `${Math.round(w * K)}px`, height: `${Math.round(hh * K)}px` } },
    h('img', {
      src: sh.file,
      alt: '',
      width: sh.w,
      height: sh.h,
      decoding: 'async',
      draggable: 'false',
      style: { left: `${-x * K}px`, top: `${-y * K}px`, width: `${sh.w * K}px`, height: `${sh.h * K}px` },
    }),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [SHOT.a.file, SHOT.b.file],
  render() {
    const head = h(
      'header',
      { class: 'x24__head' },
      h('h2', { class: 'x24__title' }, 'Parâmetros de treinamento no Spirula Studio'),
      h('p', { class: 'x24__same' }, 'O treinamento selecionado, de 60.000 iterações, adotou a mesma configuração, exceto o número de iterações ', h('span', { class: 'x24__pg' }, `(Quadro 7, TCC, p. ${Q7.printedPage})`), '.'),
    );

    const shot = h(
      'figure',
      { class: 'x24__shot' },
      h('p', { class: 'x24__k' }, 'Registro · ensaio de 120.000 iterações'),
      h(
        'div',
        { class: 'x24__ui' },
        part('a'),
        h('p', { class: 'x24__omit' }, '[…] trecho omitido: botões de predefinição e pasta de saída'),
        part('b'),
      ),
      h(
        'figcaption',
        { class: 'x24__src' },
        'Captura de tela do autor no Spirula Studio, 31 out. 2026 (interface citada no TCC, p. 64 e 98). Contornos e números: anotação desta apresentação. Tracejado: a tela indica uma RTX 4060; a GPU do treinamento selecionado não foi determinada (p. 98).',
      ),
    );

    const rows = ROWS.map((r) =>
      h(
        'div',
        { class: `x24__row ${r.note ? 'is-key' : ''}` },
        h('span', { class: 'x24__n t-num' }, String(r.n)),
        rowCrop(r),
        h(
          'div',
          { class: 'x24__val' },
          h('p', { class: 'x24__v' }, r.value),
          r.note ? h('p', { class: 'x24__note' }, r.note) : null,
          h('p', { class: 'x24__g' }, r.gloss),
        ),
      ),
    );

    const table = h(
      'section',
      { class: 'x24__table', 'aria-label': `Parâmetros do treinamento selecionado (Quadro ${Q6.number}, TCC, p. ${Q6.printedPage})` },
      h('div', { class: 'x24__th' }, h('span', { class: 'x24__k' }, 'Recortes do registro · tamanho original'), h('span', { class: 'x24__k x24__k--sel' }, `Treinamento selecionado · Quadro ${Q6.number} `, h('span', { class: 'x24__nc' }, `(p. ${Q6.printedPage})`))),
      h('div', { class: 'x24__rows' }, rows),
      h(
        'div',
        { class: 'x24__more' },
        h('p', {}, h('span', { class: 'x24__mk2' }, `Também no Quadro ${Q6.number}`), h('b', {}, 'Qualidade Medium'), h('span', { class: 'x24__sep' }, '·'), h('b', {}, 'Profundidade: leitura habilitada, peso 0'), ' (o mapa não contribuiu diretamente para o ajuste, p. 63)'),
      ),
      h(
        'div',
        { class: 'x24__foot' },
        refsLine(['kerbl2023', 'spirula2026a', 'spirula2026b', 'deutsch2026', 'wangyuehao2024', 'wangmoge2025'], { className: 'x24__refs' }),
        h('p', { class: 'x24__apx' }, `Quadro ${Q6.number} integral e exemplo ilustrativo da interface (Figura 29): ${apxLabel('x07')}`),
      ),
    );

    return h('div', { class: 'x24' }, head, h('div', { class: 'x24__stage' }, shot, table));
  },
};
