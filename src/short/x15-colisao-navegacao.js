/**
 * Material suplementar da versão de 15 min · A16: Colisão, interação e navegação guiada. Tema claro.
 * Seção 3.3.6 (p. 75–80): Quadro 8 (p. 76), Figuras 41 (p. 77), 42 e 43 (p. 78), 44 (p. 79) e 45 (p. 80);
 * seção 4.5.2: Figura 73 (p. 113) e distâncias indicadas no percurso (p. 112).
 *
 * Estados exclusivos (um por página no PDF):
 *   0 · Colisão e volumes de interação: Figura 41 (seção voxelizada e sobreposição no expositor), Quadro 8,
 *       Figura 43 (vista sem seleção, volume calibrado, alvo selecionável) e Figura 42 (esquema com posição de
 *       observação ilustrativa, como diz a fonte da figura).
 *   1 · Grade caminhável, percurso e minimapa: Figuras 44 e 45 (visualizações posteriores dos dados do
 *       protótipo) e Figura 73 (minimapa e orientação em três posições do percurso).
 * Distâncias aproximadas, no modelo de navegação (p. 75). Figuras sem ampliação (figCrop recusa escala > 1).
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, frame, sourceLine } from '../core/data.js';
import { apxHead, apxState } from '../components/appendix.js';
import { syncStates } from '../components/states.js';
import { refsLine } from '../components/refs.js';
import { figCrop } from '../components/figcrop.js';

const Q8 = frame('quadro-08');
const F42 = figure(42);
const STATES = ['Colisão e volumes de interação', 'Grade caminhável, percurso e minimapa'];
const q8 = (p) => {
  const r = Q8.rows.find((x) => x[0] === p);
  if (!r) throw new Error(`x15: linha ausente no Quadro 8: ${p}`);
  return r;
};
if (q8('Escala uniforme')[1] !== '5,4' || !/0,05 m/.test(q8('Colisão')[1]) || !/0,10 m/.test(q8('Grade do percurso')[1])) throw new Error('x15: Quadro 8 divergente');

/** Figura (ou recorte) com legenda acadêmica; escala ≤ 1. */
function fig(n, rect, k, alt, extra = '', cls = '') {
  const f = figure(n);
  return h(
    'figure',
    { class: `x15__fig ${cls}` },
    figCrop({ n, rect: rect || [0, 0, f.width, f.height], scale: k, alt }),
    h('figcaption', { class: 'apx__src' }, `${figureCaption(f)}${extra}. ${sourceLine(f)}`),
  );
}

/* ---------- estado 0 ---------- */
function collision() {
  const kv = (p, label) => h('div', { class: 'x15__kv' }, h('p', { class: 'x15__kl' }, label || p), h('p', { class: 'x15__kvv' }, q8(p)[1]));
  return h(
    'div',
    { class: 'x15__s0' },
    fig(41, null, 0.6, 'Seção longitudinal da colisão voxelizada com cápsula esquemática e, abaixo, o expositor do Ciclo do Nitrogênio renderizado e com a sobreposição da colisão (Figura 41)', '', 'x15__f41'),
    h(
      'div',
      { class: 'x15__right' },
      h(
        'section',
        {},
        h('p', { class: 'apx__k' }, `Colisão voxelizada (p. 75–77; Quadro ${Q8.number})`),
        h('p', { class: 'x15__p' }, 'Gerada com o SplatTransform 3.10.3 a partir do SOG: os voxels de ocupação delimitam o espaço livre à caminhada e restringem o movimento da câmera; o SOG fornece a aparência da sala.'),
        h('div', { class: 'x15__kvs' }, kv('Escala uniforme', 'Escala uniforme (vão da entrada = 2,10 m)'), kv('Colisão'), kv('Câmera de visita'), kv('Grade do percurso')),
      ),
      h(
        'section',
        {},
        h('p', { class: 'apx__k' }, 'Volumes de interação e destaque (p. 77–78)'),
        h('p', { class: 'x15__p x15__p--sm x15__lead43' }, 'Caixas orientadas sobre os expositores delimitam onde o visitante pode apontar para abrir a inspeção.'),
        fig(43, null, 0.7, 'Ciclo do Nitrogênio: vista sem seleção, volume calibrado e alvo selecionável com contorno amarelo (Figura 43)'),
        h(
          'div',
          { class: 'x15__row42' },
          figCrop({ n: 42, rect: [40, 10, 1120, 485], scale: 0.4, alt: 'Esquema da caixa orientada, do raio de seleção e da projeção do contorno de destaque (Figura 42)' }),
          h(
            'div',
            { class: 'x15__t42' },
            h('p', { class: 'x15__p x15__p--sm' }, 'O sistema testa os volumes atingidos na direção apontada, com distância, lado de aproximação e volumes de bloqueio; a projeção do alvo gera o contorno amarelo (clique, toque ou tecla E).'),
            h('p', { class: 'apx__src' }, `${figureCaption(F42)}, recorte. ${sourceLine(F42)}`),
          ),
        ),
      ),
    ),
  );
}

/* ---------- estado 1 ---------- */
function navigation() {
  return h(
    'div',
    { class: 'x15__s1' },
    h(
      'div',
      { class: 'x15__top1' },
      fig(44, null, 0.63, 'Contornos de piso e mobiliário e grade caminhável após a folga de 0,20 m (Figura 44)'),
      fig(45, [0, 0, 1208, 585], 0.63, 'Percurso calculado pelo A* da entrada ao módulo 12, Ciclo do Nitrogênio: 68 células, cerca de 8,0 m após simplificação (Figura 45)', ', recorte sem a margem inferior em branco'),
    ),
    h(
      'div',
      { class: 'x15__bot1' },
      fig(73, null, 0.6, 'Minimapa e painel de orientação na entrada (cerca de 8 m), durante o percurso (cerca de 2 m) e na chegada ao Ciclo do Nitrogênio (Figura 73)'),
      h(
        'section',
        { class: 'x15__text1' },
        h('p', { class: 'apx__k' }, 'Da colisão ao percurso guiado (p. 78–80, 112)'),
        h(
          'ul',
          { class: 'x15__ul' },
          h('li', {}, h('b', {}, 'Grade caminhável. '), `Da colisão derivaram-se a grade (células de 0,10 m) e os contornos da planta: posições com apoio de piso, altura livre e ligação com a entrada (p. 78–79; Quadro ${Q8.number}).`),
          h('li', {}, h('b', {}, 'Percurso. '), 'Selecionado o destino, o cálculo de percurso usa o algoritmo A* para buscar uma sequência entre células livres da grade, a partir da posição do visitante (p. 79).'),
          h('li', {}, h('b', {}, 'Minimapa e visita guiada. '), 'O minimapa situa o visitante, sua direção e os pontos de interesse; na visita guiada, a interface indica a próxima parada, com distância aproximada e confirmação de chegada (p. 79–80): cerca de 8 m na entrada e 2 m no ponto intermediário (p. 112).'),
        ),
        h('p', { class: 'apx__note is-muted' }, 'As distâncias são aproximadas e se referem ao modelo de navegação (p. 75). As Figuras 44 e 45 são visualizações posteriores dos dados do protótipo.'),
      ),
    ),
  );
}

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [41, 42, 43, 44, 45, 73].map((n) => figure(n).file),
  render(ctx) {
    const head = apxHead({ ...ctx.slide, key: ctx.slide.num || ctx.slide.key }, { states: STATES });
    return h(
      'div',
      { class: 'apx x15', 'data-state': '0' },
      head,
      h('div', { class: 'apx__body x15__body' }, apxState(0, collision()), apxState(1, navigation())),
      refsLine(['splattransformsd', 'hart1968', 'norman2008', 'pharr2023', 'yesiltepe2021', 'zhang2024'], { className: 'x15__refs' }),
    );
  },
  onStep(step, section) {
    syncStates(section, '.x15', step);
  },
};
