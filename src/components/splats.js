/**
 * Motivo gráfico inspirado em gaussianas: elipses anisotrópicas com decaimento radial
 * (posição, covariância → eixos e rotação, cor, opacidade), desenhadas em canvas.
 *
 * É um elemento decorativo e é sempre posicionado FORA das imagens de evidência
 * (nunca sobreposto a fotografias ou renderizações da pesquisa).
 * Os dados são gerados por scripts/generate-splats.py e incorporados ao bundle.
 * Não usa getImageData (funciona em file://).
 */
import { h, reducedMotion } from '../core/dom.js';

/**
 * @param {object} o
 * @param {Array<[x,y,sx,sy,rot,r,g,b,a]>} o.splats  coordenadas normalizadas (0–1) no retângulo
 * @param {number} o.width   largura em px do palco
 * @param {number} o.height
 * @param {string} [o.className]
 * @param {number} [o.reveal]  passo a partir do qual aparece (opcional)
 */
export function splatField(o) {
  const dpr = 2; // resolução fixa: nítido em telas 4K sem depender do devicePixelRatio
  const canvas = h('canvas', { class: `splats ${o.className || ''}`, width: o.width * dpr, height: o.height * dpr, 'aria-hidden': 'true' });
  canvas.style.width = `${o.width}px`;
  canvas.style.height = `${o.height}px`;
  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);
  const draw = (t = 1) => {
    ctx.clearRect(0, 0, o.width, o.height);
    ctx.globalCompositeOperation = 'source-over';
    for (const [x, y, sx, sy, rot, r, g, b, a] of o.splats) {
      ctx.save();
      ctx.translate(x * o.width, y * o.height);
      ctx.rotate(rot);
      ctx.scale(sx * o.width, sy * o.width);
      const grd = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
      const alpha = a * t;
      // perfil gaussiano aproximado: exp(-r²/2σ²) amostrado em 5 pontos
      grd.addColorStop(0, `rgba(${r},${g},${b},${alpha})`);
      grd.addColorStop(0.35, `rgba(${r},${g},${b},${alpha * 0.78})`);
      grd.addColorStop(0.6, `rgba(${r},${g},${b},${alpha * 0.4})`);
      grd.addColorStop(0.82, `rgba(${r},${g},${b},${alpha * 0.12})`);
      grd.addColorStop(1, `rgba(${r},${g},${b},0)`);
      ctx.fillStyle = grd;
      ctx.beginPath();
      ctx.arc(0, 0, 1, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  };
  draw(1);
  canvas.fadeIn = (ms = 900) => {
    if (reducedMotion()) return draw(1);
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, (now - t0) / ms);
      draw(1 - (1 - t) ** 3);
      if (t < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  return canvas;
}
