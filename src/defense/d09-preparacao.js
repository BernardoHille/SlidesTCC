/**
 * Defesa · slide 09: Preparação dos dados (estado único; condensa o slide 10 da versão completa).
 * Parte IV: Resultados. Tema claro.
 *
 * Spirula Studio integra modelos de IA de outras equipes; os parâmetros treinados são obtidos
 * separadamente e carregados pelo programa (preparacao.modelos-integrados, p. 55).
 * Linha 1, produtos por imagem: SAM 3 (Figura 26, demonstração posterior; máscaras só em ensaios,
 * cobertura no conjunto definitivo indeterminada, p. 97 e 151), SIFT (Figura 27, painel b),
 * MoGe-2 (Figura 28: fotografia, profundidade relativa e normais da mesma vista).
 * Linha 2, produtos do conjunto: Figura 54 (câmeras e nuvem esparsa) e Figura 55 (nuvem densa
 * intermediária, correspondências densas do RoMa v2), com indicadores do alinhamento de referência
 * (Tabela 1, p. 95): 540 de 540 imagens, erro médio de reprojeção 1,162 px, 15.430.252 pontos densos.
 * Ressalvas curtas: erro no plano das imagens; pontos ≠ gaussianas e a nuvem densa não inicializou
 * o treinamento adotado (p. 151); alinhamento e treinamento selecionado são execuções distintas (p. 158).
 * Recortes sem ampliação (figcrop, escala ≤ 1); figuras inteiras abaixo da resolução extraída.
 *
 * Saem da tela (versão completa, slide 10; apêndice A3; notas): as nove etapas da Figura 23, versão
 * do programa, esquema explicativo SIFT × RoMa v2, pesos de supervisão, erro mediano, pontos esparsos.
 */
import { h } from '../core/dom.js';
import { figure, rd, table } from '../core/data.js';
import { refsLine } from '../components/refs.js';
import { academicFigure } from '../components/figure.js';
import { figCrop } from '../components/figcrop.js';

const P = Object.fromEntries(['modelos-integrados', 'execucoes-distintas', 'inicializacao'].map((k) => [k, rd(`preparacao.${k}`)]));
const T1 = table('tabela-01');
const tv = (label) => {
  const r = T1.rows.find((x) => x[0] === label);
  if (!r) throw new Error(`Tabela 1 sem a linha "${label}"`);
  return r[1];
};
const F = Object.fromEntries([26, 27, 28, 54, 55].map((n) => [n, figure(n)]));

const REG = tv('Imagens fisheye registradas'); // "540 de 540 (100%)"
const REG_N = REG.match(/^(\d+ de \d+)/)[1];
const ERR_MEAN = tv('Erro de reprojeção médio e mediano').split(' e ')[0]; // "1,162 px"
const DENSE = tv('Pontos da nuvem densa ao término da etapa'); // "15.430.252"
const DENSE_MI = (() => {
  const n = Number(DENSE.replace(/\./g, ''));
  if (!Number.isFinite(n)) throw new Error('Tabela 1: pontos densos ilegíveis');
  return (n / 1e6).toFixed(2).replace('.', ',');
})();
// frase do TCC sem a lista entre parênteses, que o slide mostra nos cartões
const INTEGRA = P['modelos-integrados'].value;
if (!/SAM 3, MoGe-2, RoMa v2/.test(INTEGRA) || !/baixados separadamente e carregados pelo próprio Spirula Studio/.test(INTEGRA)) {
  throw new Error('preparacao.modelos-integrados: redação inesperada');
}

/** Cartão de um modelo: nome, função curta, imagens e legenda. */
function card({ name, role, media, cap, note, cls = '' }) {
  return h(
    'article',
    { class: `d09__card ${cls}` },
    h('h3', { class: 'd09__name' }, name, h('span', { class: 'd09__role' }, role)),
    h('div', { class: 'd09__media' }, media),
    note ? h('p', { class: 'd09__caveat' }, note) : null,
    h('p', { class: 'd09__src' }, cap),
  );
}

export default {
  status: 'final',
  steps: 0,
  preload: [26, 27, 28, 54, 55].map((n) => F[n].file),
  render() {
    const head = h(
      'header',
      { class: 'd09__head' },
      h('h2', { class: 'd09__title' }, 'Preparação dos dados no Spirula Studio'),
      h(
        'p',
        { class: 'd09__spirula' },
        'Integra modelos de IA de outras equipes; os arquivos com os parâmetros previamente treinados são baixados separadamente e carregados pelo próprio programa.',
        h('span', { class: 'd09__pg' }, `TCC, p. ${P['modelos-integrados'].src.printedPage}`),
      ),
    );

    // linha 1: representações por imagem (altura comum, escala ≤ 1)
    const H1 = 240;
    const SAM_RECT = [60, 130, 220, 290]; // extintor no painel (a); o painel (b) começa em x = 400
    const kSam = H1 / SAM_RECT[3];
    const SIFT_RECT = [794, 39, 384, 383];
    const kSift = H1 / SIFT_RECT[3];
    const MOGE = [
      ['fotografia', [0, 33, 403, 404]],
      ['profundidade relativa', [414, 33, 404, 404]],
      ['normais', [829, 33, 404, 404]],
    ];
    const kMoge = H1 / 404;

    const sam = card({
      name: 'SAM 3',
      role: 'máscaras',
      media: h(
        'div',
        { class: 'd09__pair' },
        figCrop({ n: 26, rect: SAM_RECT, scale: kSam, alt: 'Recorte da fotografia com extintor (Figura 26a)' }),
        figCrop({ n: 26, rect: [SAM_RECT[0] + 400, SAM_RECT[1], SAM_RECT[2], SAM_RECT[3]], scale: kSam, alt: 'Recorte equivalente da máscara do extintor (Figura 26b)' }),
      ),
      note: 'Em ensaios; uso integral no conjunto definitivo não comprovado.',
      cap: `Figura 26 (p. ${F[26].printedPage}), demonstração posterior; recortes dos painéis a e b.`,
      cls: 'd09__card--sam',
    });
    const sift = card({
      name: 'SIFT',
      role: 'feições locais',
      media: figCrop({ n: 27, rect: SIFT_RECT, scale: kSift, alt: 'Imagem fisheye com feições detectadas marcadas por círculos verdes (Figura 27b)' }),
      cap: `Figura 27 (p. ${F[27].printedPage}), recorte do painel b.`,
    });
    const moge = card({
      name: 'MoGe-2',
      role: 'profundidade relativa e normais',
      media: h(
        'div',
        { class: 'd09__triple' },
        MOGE.map(([lbl, rect]) => h('figure', {}, figCrop({ n: 28, rect, scale: kMoge, alt: `Figura 28, ${lbl}` }), h('figcaption', {}, lbl))),
      ),
      cap: `Figura 28 (p. ${F[28].printedPage}): fotografia e mapas da mesma vista.`,
      cls: 'd09__card--moge',
    });

    // linha 2: câmeras e nuvens de pontos (figuras inteiras, altura comum, escala < 1)
    const H2 = 240;
    const whole = (n, alt) => {
      const el = academicFigure({ n, showCaption: false, className: `d09__fig d09__fig${n}`, alt });
      const fr = el.querySelector('.afig__frame');
      fr.style.height = `${H2}px`;
      fr.style.width = `${Math.round((F[n].width / F[n].height) * H2)}px`;
      return el;
    };
    const sparse = h(
      'article',
      { class: 'd09__cloud' },
      h('h3', { class: 'd09__name' }, 'Câmeras e nuvem esparsa', h('span', { class: 'd09__role' }, 'correspondências SIFT')),
      whole(54, 'Nuvem esparsa da sala com as posições estimadas das câmeras marcadas em laranja'),
      h('p', { class: 'd09__src' }, `Figura 54 (TCC, p. ${F[54].printedPage}). Captura de tela no Spirula Studio, 29 out. 2026.`),
    );
    const dense = h(
      'article',
      { class: 'd09__cloud' },
      h('h3', { class: 'd09__name' }, 'Nuvem densa', h('span', { class: 'd09__role' }, 'RoMa v2 · correspondências densas')),
      whole(55, 'Nuvem densa intermediária: piso, luminárias, mesa e painéis reconhecíveis, com as posições das imagens'),
      h('p', { class: 'd09__src' }, `Figura 55 (TCC, p. ${F[55].printedPage}). Captura do autor no Spirula Studio, 29 out. 2026.`),
    );

    const ind = h(
      'section',
      { class: 'd09__ind', 'aria-label': 'Indicadores do alinhamento de referência' },
      h('p', { class: 'd09__k' }, 'Alinhamento de referência'),
      h(
        'dl',
        {},
        h('div', {}, h('dt', {}, 'imagens registradas'), h('dd', { class: 't-num' }, REG_N)),
        h('div', {}, h('dt', {}, 'erro médio de reprojeção, no plano das imagens'), h('dd', { class: 't-num' }, ERR_MEAN)),
        h('div', {}, h('dt', {}, `pontos na nuvem densa (${DENSE})`), h('dd', { class: 't-num' }, `≈ ${DENSE_MI} mi`)),
      ),
      h('p', { class: 'd09__caveat' }, 'Pontos não são gaussianas; a nuvem densa não inicializou o treinamento adotado.'),
      h('p', { class: 'd09__src' }, `Tabela 1 (TCC, p. ${T1.printedPage}). ${P['execucoes-distintas'].value} (p. ${P['execucoes-distintas'].src.printedPage}).`),
    );

    return h(
      'div',
      { class: 'd09' },
      head,
      h('div', { class: 'd09__row1' }, sam, sift, moge),
      h('div', { class: 'd09__row2' }, sparse, dense, ind),
      refsLine(['carion2026', 'lowe2004', 'edstedt2025', 'wangmoge2025', 'spirula2026a'], { className: 'd09__refs' }),
    );
  },
};
