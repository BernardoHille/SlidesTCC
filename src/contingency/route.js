/**
 * Percurso em imagens: contingência da demonstração (slide 24), fora da navegação principal.
 *
 * Acesso discreto pela tecla C (ou pelo índice do material suplementar, tecla A); C ou Esc volta ao
 * slide de origem. Sequência de registros reais do TCC (Figuras 68 a 85 e 96, extraídas do PDF) na
 * mesma ordem do roteiro da demonstração: entrada, navegação, inspeção, narração e animação, outro
 * módulo, controles. Cada imagem mantém a legenda e a fonte do TCC (captura da aplicação publicada,
 * captura local ou visualizador de teste), ou seja, são registros documentados, não execução ao vivo.
 *
 * Imagens sem ampliação (escala ≤ 1) e sem recorte; clique abre o arquivo extraído em tamanho original.
 * Se existir a gravação local (public/assets/videos/demonstracao.mp4, fora do Git), ela entra como
 * primeiro item; o vídeo não toca sozinho.
 */
import { h } from '../core/dom.js';
import { figure, figureCaption, sourceLine } from '../core/data.js';
import { localVideo } from '../components/video.js';
import VIDEO from 'virtual:contingency-video';

/** Ordem do roteiro (notas do slide 24) e seção de cada registro. */
const ROUTE = [
  ['Entrada', [69, 70, 71]],
  ['Navegação e minimapa', [72, 73, 84]],
  ['Inspeção dos objetos', [85, 75, 76, 77]],
  ['Narração e animação', [79, 68, 80, 96, 81]],
  ['Outro módulo', [78]],
  ['Controles e qualidade gráfica', [74, 82, 83]],
];

const AREA = { w: 1240, h: 880 }; // área da imagem no palco de 1920 × 1080

const ITEMS = ROUTE.flatMap(([section, nums]) => nums.map((n) => ({ section, n })));
if (ITEMS.length !== 19 || new Set(ITEMS.map((i) => i.n)).size !== 19) throw new Error('percurso: lista de figuras inesperada');

function figureSlide({ section, n }, i, total) {
  const f = figure(n);
  const k = Math.min(1, AREA.w / f.width, AREA.h / f.height);
  const w = Math.round(f.width * k);
  const hgt = Math.round(f.height * k);
  return {
    key: `c${i + 1}`,
    title: section,
    status: 'final',
    steps: 0,
    printSteps: [0],
    preload: [f.file],
    figureNumber: n,
    render(ctx) {
      const caption = figureCaption(f);
      const source = sourceLine(f);
      const img = h('img', { src: f.file, alt: caption, width: f.width, height: f.height, decoding: 'async', draggable: 'false', style: { width: `${w}px`, height: `${hgt}px` } });
      const frame = h('div', { class: 'cr__frame', style: { width: `${w}px`, height: `${hgt}px` } }, img);
      if (ctx.mode === 'live') {
        frame.style.cursor = 'zoom-in';
        frame.addEventListener('click', () => frame.dispatchEvent(new CustomEvent('deck-zoom', { bubbles: true, detail: { src: f.file, caption: `${caption}. ${source}` } })));
      }
      return h(
        'div',
        { class: 'cr' },
        h('div', { class: 'cr__stage' }, frame),
        h(
          'aside',
          { class: 'cr__side' },
          h('p', { class: 'cr__k' }, 'Percurso em imagens'),
          h('p', { class: 'cr__pos t-num' }, h('b', {}, String(i + 1)), ` de ${total}`),
          h('h2', { class: 'cr__section' }, section),
          h('p', { class: 'cr__cap' }, caption),
          h('p', { class: 'cr__src' }, source),
          h('p', { class: 'cr__note' }, `Registro documentado no TCC${k < 1 ? ` · exibido a ${k.toLocaleString('pt-BR', { maximumFractionDigits: 2 })}×` : ''}`),
        ),
      );
    },
  };
}

function videoSlide() {
  return {
    key: 'c0',
    title: 'Gravação da demonstração',
    status: 'final',
    steps: 0,
    printSteps: [0],
    render(ctx) {
      const v = localVideo({ src: VIDEO, label: 'Gravação da experiência publicada', muted: false, print: ctx.mode !== 'live' });
      return h(
        'div',
        { class: 'cr cr--video' },
        h('div', { class: 'cr__stage' }, v),
        h(
          'aside',
          { class: 'cr__side' },
          h('p', { class: 'cr__k' }, 'Percurso em imagens'),
          h('h2', { class: 'cr__section' }, 'Gravação da demonstração'),
          h('p', { class: 'cr__cap' }, 'Gravação da experiência publicada (solosnaescola.vercel.app), seguindo o roteiro da demonstração.'),
          h('p', { class: 'cr__note' }, 'Reprodução pelo botão ou por clique no vídeo; a seguir, os registros do TCC.'),
        ),
      );
    },
    mount(el) {
      const v = el.querySelector('.lvideo');
      return () => v && v.stop && v.stop();
    },
  };
}

/** Descritores do percurso (o registro completa trilha, índice, rótulo e hash). */
export const CONTINGENCY = [...(VIDEO ? [videoSlide()] : []), ...ITEMS.map((it, i) => figureSlide(it, i, ITEMS.length))];
export const CONTINGENCY_HAS_VIDEO = !!VIDEO;
