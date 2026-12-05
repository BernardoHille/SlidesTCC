/**
 * Escala o palco de 1920 × 1080 para caber na janela, preservando 16:9.
 * Em proporções diferentes, sobram barras discretas (letterbox/pillarbox) na cor de fundo.
 */
export const STAGE_W = 1920;
export const STAGE_H = 1080;

export function fitScale(w, h) {
  return Math.min(w / STAGE_W, h / STAGE_H);
}

export function mountStage(viewport, stage) {
  const apply = () => {
    const s = fitScale(viewport.clientWidth, viewport.clientHeight);
    stage.style.setProperty('--scale', String(s));
    document.documentElement.style.setProperty('--stage-scale', String(s));
  };
  apply();
  const ro = new ResizeObserver(apply);
  ro.observe(viewport);
  window.addEventListener('resize', apply);
  return () => {
    ro.disconnect();
    window.removeEventListener('resize', apply);
  };
}
