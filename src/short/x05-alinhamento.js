/**
 * Material suplementar da versão de 15 min · A05: Correspondências e alinhamento (dois estados, tema claro).
 *   0 · Correspondências e câmeras: captura original da Figura 27 (matriz de pares e feições, etapa densa,
 *       p. 60) com o papel do SIFT e da verificação geométrica (p. 59); Figura 53 (posições estimadas e pontos
 *       da reconstrução esparsa, vista superior, p. 96) com o SfM interno, a triangulação, a reprojeção e o
 *       ajustamento de feixes (p. 60).
 *   1 · Nuvem esparsa e indicadores: captura original da Figura 54 (Points: 501670, p. 96), registro do
 *       alinhamento de referência (29 out. 2026, 13:39; linha do caminho de saída omitida) e Tabela 1 integral
 *       (p. 95), com o significado do erro de reprojeção (p. 60, 95, 144) e a distinção entre a execução de
 *       referência e o treinamento selecionado (p. 98, 158).
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, rd, sourceLine, table } from '../core/data.js';
import { apxHead, apxSource, apxState, apxTable } from '../components/appendix.js';
import { figCrop } from '../components/figcrop.js';
import { syncStates } from '../components/states.js';
import { shot, scrSrc, IND } from './f08-preparacao.js';

const STATES = ['Correspondências e câmeras', 'Nuvem esparsa e indicadores'];
const F27 = figure(27);
const F53 = figure(53);
const F54 = figure(54);
const T1 = table('tabela-01');
const M = (k) => rd(`metodo.${k}`);
const SIFT = M('sift-desc'); // O SIFT transforma detalhes ... em descrições numéricas. (p. 59)
const SOBREP = M('centros-sobrepostos'); // tanto pela proximidade das lentes ... (p. 96)
const ACOMP = M('posicoes-acompanham'); // As posições estimadas das câmeras acompanham ... (p. 96)
const CONC = M('erro-concordancia'); // Os valores de erro na Tabela 1 expressam ... (p. 95)
const PLANO = M('erro-plano-imagem'); // Os erros da Tabela 1 descrevem as discrepâncias no plano das imagens (p. 60)
const DIST = rd('preparacao.execucoes-distintas'); // p. 158
if (IND.esparsa !== '501.670') throw new Error('A05: pontos esparsos divergentes');

export default {
  status: 'final',
  steps: 1,
  printSteps: [0, 1],
  preload: [scrSrc('corresp'), F53.file, scrSrc('esparsa'), scrSrc('logA'), scrSrc('logB')],
  render(ctx) {
    const head = apxHead({ key: ctx.slide.label || 'A05', title: ctx.slide.title }, { states: STATES });

    /* ---------- estado 0 ---------- */
    const corresp = h(
      'figure',
      { class: 'x05__fig x05__corresp' },
      shot('corresp', {
        scale: 0.36,
        alt: 'Interface do Spirula Studio: matriz de pares de vistas relacionados (células em ciano) e feições marcadas em verde sobre duas imagens fisheye',
        cap: 'Captura de tela do autor no Spirula Studio, 29 out. 2026: matriz de correspondências e feições em duas imagens fisheye, na interface da etapa densa (original da Figura 27, TCC, p. 60).',
      }),
      h('figcaption', { class: 'apx__src' }, `Captura de tela do autor no Spirula Studio, 29 out. 2026, interface da etapa densa; original da ${figureCaption(F27)}. Escala 0,36.`),
    );
    const siftText = h(
      'div',
      { class: 'x05__text' },
      h('p', { class: 'apx__k' }, 'SIFT e pares de vistas'),
      h(
        'p',
        {},
        `Feições extraídas com SIFT em imagens de trabalho com lado máximo de 2.400 pixels. ${SIFT.value} Elas ajudam a localizar a mesma região em outra vista, inclusive quando o detalhe aparece maior, menor ou girado. O modo automático selecionou pares candidatos e a verificação geométrica filtrou associações inconsistentes. Na matriz, as células representam os pares de vistas relacionados (p. 59).`,
      ),
    );
    const top = h(
      'figure',
      { class: 'x05__fig' },
      figCrop({ n: 53, rect: [0, 0, F53.width, F53.height], scale: 0.72, alt: 'Vista superior com as posições estimadas das câmeras e os pontos da reconstrução esparsa' }),
      h('figcaption', {}, h('span', { class: 'x05__cap' }, figureCaption(F53)), h('span', { class: 'apx__src' }, sourceLine(F53))),
    );
    const sfm = h(
      'div',
      { class: 'x05__text' },
      h('p', { class: 'apx__k' }, 'Do par de vistas às câmeras'),
      h(
        'p',
        {},
        'O motor interno de SfM estimou as poses a partir das feições correspondentes. A triangulação usa as direções pelas quais duas ou mais câmeras observam um mesmo detalhe para estimar seu lugar no espaço; a reprojeção calcula em que posição esse ponto apareceria em cada fotografia; o ajustamento de feixes refina em conjunto as poses, os pontos e os parâmetros de lente habilitados, reduzindo a distância entre o ponto observado e o projetado, medida em pixels (p. 60).',
      ),
      h('p', { class: 'x05__small' }, `Na vista superior, parte dos centros se sobrepõe, ${SOBREP.value} (p. ${SOBREP.src.printedPage}). ${ACOMP.value}`),
    );
    const st0 = apxState(0, h('div', { class: 'x05__s0' }, h('div', { class: 'x05__col x05__col--l' }, corresp, siftText), h('div', { class: 'x05__col x05__col--r' }, top, sfm)));

    /* ---------- estado 1 ---------- */
    const sparse = h(
      'figure',
      { class: 'x05__fig' },
      shot('esparsa', {
        scale: 0.29,
        alt: 'Visualizador do Spirula Studio: nuvem esparsa da sala (Points: 501670) e posições estimadas das câmeras em laranja',
        cap: 'Captura de tela do autor no Spirula Studio, 29 out. 2026: nuvem esparsa e posições estimadas das câmeras (original da Figura 54, TCC, p. 96).',
      }),
      h('figcaption', { class: 'apx__src' }, `Captura de tela do autor no Spirula Studio, 29 out. 2026 (Points: 501670), sem o painel lateral; original da ${figureCaption(F54)}. Escala 0,29.`),
    );
    const log = h(
      'figure',
      { class: 'x05__fig x05__log' },
      shot('logA', { scale: 0.8, alt: 'Registro: cam0 270/270 e cam1 270/270 images registered; Total 00:03:37.041; Reprojection error: mean 1.162 px, median 0.894 px, over 1386052 observations' }),
      h('p', { class: 'x05__omit' }, '[…] linha omitida: caminho da pasta de saída'),
      shot('logB', { scale: 0.8, alt: 'Registro: RESULT: OK, 100% of the images registered, 1.16 px mean reprojection' }),
      h('figcaption', { class: 'apx__src' }, 'Registro do alinhamento de referência na interface, 29 out. 2026, 13:39 (recortes de captura de tela do autor, escala 0,80); valores iguais aos da Tabela 1.'),
    );
    const t1 = apxTable({
      caption: `Tabela ${T1.number} · indicadores de aquisição e processamento das imagens panorâmicas (TCC, p. ${T1.printedPage})`,
      columns: T1.columns,
      rows: T1.rows,
      cols: ['', 'num'],
      className: 'x05__t1',
      rowClass: (r) => (/Imagens fisheye registradas|Erro de reprojeção|Pontos da reconstrução esparsa/.test(r[0]) ? 'is-key' : ''),
    });
    const meaning = h(
      'div',
      { class: 'x05__notes' },
      h('p', { class: 'apx__note' }, h('b', {}, 'O que o erro mede. '), `${CONC.value} ${PLANO.value} (p. ${PLANO.src.printedPage}, ${CONC.src.printedPage}). Uma avaliação dimensional da sala exigiria pontos físicos medidos e correspondentes na cena digital (p. 144).`),
      h('p', { class: 'apx__note' }, h('b', {}, 'Execução de referência. '), `Os indicadores pertencem ao conjunto do ensaio preliminar (p. 98). ${DIST.value} (p. ${DIST.src.printedPage}); o treinamento selecionado partiu da nuvem esparsa (p. 151).`),
    );
    const st1 = apxState(
      1,
      h('div', { class: 'x05__s1' }, h('div', { class: 'x05__col x05__col--l' }, sparse, log), h('div', { class: 'x05__col x05__col--r' }, t1, meaning, apxSource('Seção 3.3.3 (TCC, p. 59–60) e seção 4.2 (p. 94–97)', 'Lowe (2004); Schönberger e Frahm (2016); COLMAP ([s. d.]); Spirula Studio (2026a)'))),
    );

    return h('div', { class: 'apx x05', 'data-state': '0' }, head, h('div', { class: 'apx__body' }, st0, st1));
  },
  onStep(step, section) {
    syncStates(section, '.x05', step);
  },
};
