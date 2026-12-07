/**
 * Material suplementar da versão de 15 min · A06: Reconstrução densa e mapas geométricos (estado único, tema claro).
 * Duas colunas paralelas, imagem em cima e texto embaixo:
 *   · nuvem densa intermediária: captura original da Figura 55 (Placed cameras: 540 of 540; Points: 15430252,
 *     p. 97), RoMa v2 checkpoint 2.0.1 (p. 60–61), 15.430.252 pontos ao término da etapa × 15.385.700 na
 *     representação gravada depois, causa indeterminada (p. 96–97), duração 1 h 45 min 30 s (Tabela 7) e a
 *     ressalva de que a nuvem densa não inicializou o treinamento selecionado (p. 61, 151);
 *   · mapas geométricos: captura da etapa Depth (fotografia, normais e profundidade relativa da mesma vista),
 *     MoGe-2 base (ViT-B), 1.064 × 1.064 px, oito vistas em perspectiva por projeção fisheye, PNG (p. 61),
 *     mapas para as 540 imagens (p. 97), limites da estimativa (p. 61) e uso no treinamento (p. 151).
 * A Figura 28 (mesma natureza de evidência, mapa de profundidade em cinza) fica citada na legenda.
 */
import { h } from '../core/dom.js';
import { figure, rd } from '../core/data.js';
import { apxHead, apxSource } from '../components/appendix.js';
import { shot, scrSrc, IND, q5 } from './f08-preparacao.js';

const F28 = figure(28);
const F55 = figure(55);
const P = (k) => rd(`preparacao.${k}`);
const M = (k) => rd(`metodo.${k}`);
const ROMA = M('roma-desc'); // o RoMa v2, modelo de correspondência visual, estimou pares ... (p. 60)
const AMOST = M('densas-amostragem'); // As correspondências densas ampliaram a amostragem ... (p. 61)
const RECON = M('densa-reconhece'); // A distribuição dos pontos permite reconhecer ... (p. 96)
const PROF = M('profundidade-desc'); // a profundidade relativa descreveu ... (p. 61)
const NORM = M('normais-desc'); // As normais indicaram a direção perpendicular a cada superfície (p. 61)
if (!/sem escala física aferida na sala/.test(M('sem-escala').value)) throw new Error('A06: metodo.sem-escala');
const LIM = M('mapas-limites'); // Vidros, reflexos e oclusões podem comprometer a estimativa (p. 61)
const USO = P('uso-mapas'); // normais com peso 0,01; supervisão direta por profundidade com peso zero (p. 151)
const INI = P('inicializacao'); // as posições iniciais das gaussianas vieram da nuvem esparsa (p. 151)
const MAPAS = P('mapas'); // ... para as 540 imagens (p. 97)
q5('Reconstrução densa', 'Balanced', 'RoMa v2, checkpoint 2.0.1');
q5('Mapas geométricos', 'MoGe-2 base (ViT-B)', '1.064 × 1.064 pixels', 'Profundidade relativa e normais em PNG');
const SAVED = '15.385.700'; // representação gravada posteriormente (TCC, p. 97)

const H = 360; // altura comum das duas capturas (escala ≤ 1)

const fact = (k, v) => h('div', { class: 'x06__fact' }, h('dt', {}, k), h('dd', { class: 't-num' }, v));

export default {
  status: 'final',
  steps: 0,
  preload: [scrSrc('densa'), scrSrc('mapas')],
  render(ctx) {
    const head = apxHead({ key: ctx.slide.label || 'A06', title: ctx.slide.title });

    const dense = h(
      'section',
      { class: 'x06__col x06__col--dense' },
      h(
        'figure',
        { class: 'x06__fig' },
        shot('densa', {
          scale: H / 762,
          alt: 'Nuvem densa intermediária da sala no Spirula Studio: piso, luminárias, mesa e painéis reconhecíveis, com as posições das imagens em laranja; cabeçalho Placed cameras: 540 of 540, Points: 15430252',
          cap: 'Captura do autor no Spirula Studio, 29 out. 2026: nuvem densa intermediária e posições das imagens (original da Figura 55, TCC, p. 97).',
        }),
        h('figcaption', { class: 'apx__src' }, `Captura do autor no Spirula Studio, 29 out. 2026; original da Figura ${F55.number} (p. ${F55.printedPage}). Escala ${(H / 762).toFixed(2).replace('.', ',')}.`),
      ),
      h('p', { class: 'apx__k' }, 'Nuvem densa · RoMa v2 2.0.1 · Balanced'),
      h('p', { class: 'x06__text' }, `Na reconstrução densa, ${ROMA.value} (p. ${ROMA.src.printedPage}). ${AMOST.value} Os pontos triangulados das associações consistentes foram fundidos na nuvem intermediária (p. 61). ${RECON.value}`),
      h(
        'dl',
        { class: 'x06__facts' },
        fact('ao término da etapa (Tabela 1, p. 95)', `${IND.densa} pontos`),
        fact('representação gravada depois; causa da diferença indeterminada (p. 97)', `${SAVED} pontos`),
        fact('duração registrada (Tabela 7, p. 140)', IND.tDensa),
      ),
      h('p', { class: 'apx__note' }, h('b', {}, 'Não inicializou o treinamento. '), `Pontos não são gaussianas: ${INI.value} (p. ${INI.src.printedPage}).`),
    );

    const maps = h(
      'section',
      { class: 'x06__col x06__col--maps' },
      h(
        'figure',
        { class: 'x06__fig' },
        shot('mapas', {
          scale: H / 560,
          alt: 'Etapa Depth do Spirula Studio: fotografia fisheye, mapa de normais em cores e mapa de profundidade relativa da mesma vista, com a barra de progresso das 540 imagens',
          cap: 'Captura do autor no Spirula Studio, 29 out. 2026: etapa Depth, com fotografia, normais e profundidade relativa da mesma vista.',
        }),
        h('figcaption', { class: 'apx__src' }, `Captura do autor no Spirula Studio, 29 out. 2026, etapa Depth: fotografia, normais e profundidade relativa da mesma vista (visualização da interface). A Figura ${F28.number} (p. ${F28.printedPage}) apresenta os dois mapas de uma fotografia do conjunto, com a profundidade em cinza.`),
      ),
      h('p', { class: 'apx__k' }, 'Mapas geométricos · MoGe-2 base (ViT-B)'),
      h(
        'p',
        { class: 'x06__text' },
        `Modelo de IA que estima informações geométricas a partir de uma imagem; ViT-B identifica a configuração da arquitetura. Na preparação, ${PROF.value}; ${NORM.value.charAt(0).toLowerCase()}${NORM.value.slice(1)}. Cada projeção fisheye foi dividida em oito vistas em perspectiva para a inferência; os resultados foram integrados na projeção original e gravados em PNG, com saída de 1.064 × 1.064 pixels (p. 57, 61).`,
      ),
      h(
        'dl',
        { class: 'x06__facts' },
        fact('imagens com mapas de normais e de profundidade relativa (p. 97)', '540'),
        fact('duração registrada (Tabela 7, p. 140)', IND.tMapas),
      ),
      h('p', { class: 'apx__note' }, h('b', {}, 'Limites e uso. '), `Profundidade relativa, sem escala física aferida na sala. ${LIM.value} (p. ${LIM.src.printedPage}). No treinamento adotado: ${USO.value} (p. ${USO.src.printedPage}).`),
      apxSource('Seção 3.3.3 (TCC, p. 57–61), seção 4.2 (p. 95–97), Tabela 7 (p. 140) e seção 5.5 (p. 151)', 'Edstedt et al. (2025); Wang et al. (2025); Spirula Studio (2026a)'),
    );
    if (!/540 imagens/.test(MAPAS.value)) throw new Error('A06: preparacao.mapas');

    return h(
      'div',
      { class: 'apx x06' },
      head,
      h(
        'div',
        { class: 'apx__body x06__body' },
        dense,
        maps,
      ),
    );
  },
};
