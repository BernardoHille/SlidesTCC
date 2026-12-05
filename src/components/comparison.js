/**
 * Comparador de imagens: cortina (slider) ou lado a lado.
 *
 * Regra de integridade: a cortina só é oferecida quando as duas imagens têm o MESMO
 * enquadramento (alignment === 'matched', conforme data/crops.json). Para pontos de vista
 * diferentes ('different') ou aproximados ('approximate'), o componente usa lado a lado
 * e não exibe a opção de cortina.
 *
 * Interação: arrastar com mouse/toque; com o puxador focado via Tab, ← → (Shift: passo
 * maior), Home/End. PgUp/PgDn continuam navegando os slides. O clique do mouse não move
 * o foco para o componente, para não capturar as setas da apresentação.
 * Impressão/PDF: sempre lado a lado.
 */
import { h } from '../core/dom.js';
import { icons } from '../core/icons.js';

/**
 * @param {object} o
 * @param {{src,label,width,height,credit?}} o.a   imagem de referência (esquerda / base)
 * @param {{src,label,width,height,credit?}} o.b   imagem comparada (direita / sobreposta)
 * @param {'matched'|'approximate'|'different'} o.alignment
 * @param {'slider'|'side'} [o.mode]
 * @param {number} [o.position=0.5]
 * @param {boolean} [o.print]
 * @param {boolean} [o.toggle=true]  mostra o alternador de modo (quando a cortina é permitida)
 */
export function createComparison(o) {
  const sliderAllowed = o.alignment === 'matched';
  let mode = o.print || !sliderAllowed ? 'side' : o.mode || 'slider';
  let pos = o.position ?? 0.5;

  const root = h('div', { class: 'cmp', 'data-alignment': o.alignment, 'data-captures-pointer': '' });
  const stage = h('div', { class: 'cmp__stage' });
  root.append(stage);

  // ---- modo lado a lado
  const side = h(
    'div',
    { class: 'cmp__side' },
    pane(o.a, 'a'),
    pane(o.b, 'b'),
  );

  // ---- modo cortina
  const imgA = h('img', { src: o.a.src, alt: o.a.label, draggable: 'false', width: o.a.width, height: o.a.height });
  const imgB = h('img', { src: o.b.src, alt: o.b.label, draggable: 'false', width: o.b.width, height: o.b.height });
  const top = h('div', { class: 'cmp__top' }, imgB);
  const handle = h(
    'div',
    {
      class: 'cmp__handle',
      role: 'slider',
      tabindex: '0',
      'aria-label': `Cortina entre ${o.a.label} e ${o.b.label}`,
      'aria-valuemin': '0',
      'aria-valuemax': '100',
      'data-captures-keys': 'ArrowLeft ArrowRight Home End',
    },
    h('span', { class: 'cmp__grip', 'aria-hidden': 'true' }),
  );
  const slider = h(
    'div',
    { class: 'cmp__slider', style: { aspectRatio: `${o.a.width} / ${o.a.height}` } },
    h('div', { class: 'cmp__base' }, imgA),
    top,
    handle,
    h('span', { class: 'cmp__tag cmp__tag--a' }, o.a.label),
    h('span', { class: 'cmp__tag cmp__tag--b' }, o.b.label),
  );

  function setPos(p) {
    pos = Math.max(0, Math.min(1, p));
    const pct = (pos * 100).toFixed(2);
    top.style.clipPath = `inset(0 0 0 ${pct}%)`;
    handle.style.left = `${pct}%`;
    handle.setAttribute('aria-valuenow', String(Math.round(pos * 100)));
    handle.setAttribute('aria-valuetext', `${Math.round(pos * 100)}% — à esquerda ${o.a.label}, à direita ${o.b.label}`);
  }

  // ponteiro (mouse, toque, caneta) — sem tomar o foco
  let dragging = false;
  const fromEvent = (e) => {
    const r = slider.getBoundingClientRect();
    return (e.clientX - r.left) / r.width;
  };
  slider.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    dragging = true;
    slider.setPointerCapture(e.pointerId);
    setPos(fromEvent(e));
  });
  slider.addEventListener('pointermove', (e) => dragging && setPos(fromEvent(e)));
  const end = () => (dragging = false);
  slider.addEventListener('pointerup', end);
  slider.addEventListener('pointercancel', end);
  handle.addEventListener('keydown', (e) => {
    const stepSize = e.shiftKey ? 0.1 : 0.02;
    const map = { ArrowLeft: pos - stepSize, ArrowRight: pos + stepSize, Home: 0, End: 1 };
    if (e.key in map) {
      e.preventDefault();
      e.stopPropagation();
      setPos(map[e.key]);
    }
  });

  // alternador de modo
  let toolbar = null;
  if (sliderAllowed && !o.print && o.toggle !== false) {
    const bSlider = h('button', { type: 'button', 'aria-pressed': 'true', html: `${icons.slider}<span>Cortina</span>` });
    const bSide = h('button', { type: 'button', 'aria-pressed': 'false', html: `${icons.split}<span>Lado a lado</span>` });
    bSlider.addEventListener('click', () => setMode('slider'));
    bSide.addEventListener('click', () => setMode('side'));
    for (const b of [bSlider, bSide]) b.addEventListener('pointerup', () => requestAnimationFrame(() => b.blur()));
    toolbar = h('div', { class: 'cmp__toolbar', role: 'group', 'aria-label': 'Modo de comparação' }, bSlider, bSide);
    root.append(toolbar);
  } else if (!sliderAllowed && !o.print) {
    root.append(
      h('p', { class: 'cmp__note' }, o.alignment === 'approximate' ? 'Enquadramentos aproximados — comparação lado a lado' : 'Pontos de vista diferentes — comparação lado a lado'),
    );
  }

  function setMode(m) {
    mode = m === 'slider' && sliderAllowed && !o.print ? 'slider' : 'side';
    root.dataset.mode = mode;
    stage.replaceChildren(mode === 'slider' ? slider : side);
    if (toolbar) toolbar.querySelectorAll('button').forEach((b, i) => b.setAttribute('aria-pressed', String((i === 0) === (mode === 'slider'))));
  }

  /** Atualiza a imagem comparada (usado pelo alternador de variantes). */
  function setB(next) {
    o.b = next;
    imgB.src = next.src;
    imgB.alt = next.label;
    slider.querySelector('.cmp__tag--b').textContent = next.label;
    handle.setAttribute('aria-label', `Cortina entre ${o.a.label} e ${next.label}`);
    side.replaceChild(pane(next, 'b'), side.children[1]);
    setPos(pos);
  }

  setPos(pos);
  setMode(mode);
  return { el: root, setMode, setPos, setB, get mode() { return mode; } };
}

function pane(img, which) {
  return h(
    'figure',
    { class: `cmp__pane cmp__pane--${which}` },
    h('div', { class: 'cmp__img' }, h('img', { src: img.src, alt: img.label, draggable: 'false', width: img.width, height: img.height })),
    h('figcaption', { class: 'cmp__label' }, h('b', {}, img.label), img.credit ? h('span', {}, img.credit) : null),
  );
}
