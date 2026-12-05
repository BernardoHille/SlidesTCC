/**
 * Vídeo local (sem streaming). Não toca automaticamente: o apresentador inicia com
 * clique no vídeo ou no botão. Pausa ao sair do slide. Na impressão, exibe o pôster.
 */
import { h } from '../core/dom.js';
import { icons } from '../core/icons.js';

/**
 * @param {object} o
 * @param {string} o.src       caminho relativo (ex.: assets/videos/demo.mp4)
 * @param {string} [o.poster]
 * @param {string} o.label     descrição acessível
 * @param {boolean} [o.loop]
 * @param {boolean} [o.muted=true]
 * @param {boolean} [o.print]
 */
export function localVideo(o) {
  if (o.print) {
    return h('figure', { class: 'lvideo is-print' }, o.poster ? h('img', { src: o.poster, alt: o.label }) : h('div', { class: 'lvideo__missing' }, o.label));
  }
  const video = h('video', {
    src: o.src,
    poster: o.poster || null,
    preload: 'metadata',
    playsinline: true,
    muted: o.muted !== false,
    loop: !!o.loop,
    'aria-label': o.label,
  });
  video.muted = o.muted !== false;
  const btn = h('button', { type: 'button', class: 'lvideo__btn', 'aria-label': 'Reproduzir', html: icons.play });
  const err = h('p', { class: 'lvideo__error', hidden: true }, `Vídeo não encontrado: ${o.src}`);
  const root = h('figure', { class: 'lvideo', 'data-captures-pointer': '' }, video, btn, err);
  const toggle = () => (video.paused ? video.play().catch(() => {}) : video.pause());
  video.addEventListener('click', toggle);
  btn.addEventListener('click', () => {
    toggle();
    btn.blur();
  });
  video.addEventListener('play', () => {
    root.classList.add('is-playing');
    btn.innerHTML = icons.pause;
    btn.setAttribute('aria-label', 'Pausar');
  });
  video.addEventListener('pause', () => {
    root.classList.remove('is-playing');
    btn.innerHTML = icons.play;
    btn.setAttribute('aria-label', 'Reproduzir');
  });
  video.addEventListener('error', () => (err.hidden = false));
  root.stop = () => video.pause();
  return root;
}
