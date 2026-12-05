/**
 * Abertura da experiência publicada (slide 24).
 *
 * A experiência abre em uma JANELA separada do navegador, do tamanho da tela em que a apresentação
 * está. A apresentação não é recarregada: slide, passo, cronômetro do apresentador, sincronização e
 * acesso ao apêndice continuam como estavam. Retorno: Alt+Tab (ou fechar a janela da experiência).
 *
 * A janela recebe um nome fixo: um segundo acionamento traz de volta a janela já aberta, sem
 * recarregar a cena 3D. Nenhum conteúdo da experiência é incorporado à apresentação (sem iframe).
 */
export const DEMO_URL = 'https://solosnaescola.vercel.app/';
export const DEMO_LABEL = 'solosnaescola.vercel.app';
const NAME = 'solosnaescola-demo';

function features() {
  const s = window.screen || {};
  const n = (v, d) => (Number.isFinite(v) ? Math.round(v) : d);
  return `popup=1,left=${n(s.availLeft, 0)},top=${n(s.availTop, 0)},width=${n(s.availWidth, 1280)},height=${n(s.availHeight, 800)}`;
}

let demoWindow = null; // referência à janela aberta nesta sessão (closed e focus() valem entre origens)

/** Abre (ou traz à frente) a janela da experiência. Devolve false se o navegador bloquear a janela. */
export function openDemo() {
  if (demoWindow && !demoWindow.closed) {
    try {
      demoWindow.focus();
      return true;
    } catch {
      demoWindow = null;
    }
  }
  let w = null;
  try {
    w = window.open('', NAME, features());
  } catch {
    w = null;
  }
  if (!w) {
    // último recurso: nova aba comum, sem vínculo com esta página
    return !!window.open(DEMO_URL, '_blank', 'noopener');
  }
  let fresh = false;
  try {
    fresh = w.location.href === 'about:blank';
  } catch {
    fresh = false; // outra origem: a experiência já está carregada nessa janela
  }
  if (fresh) {
    try {
      w.opener = null;
    } catch {
      /* ignora */
    }
    w.location.replace(DEMO_URL);
  }
  demoWindow = w;
  try {
    w.focus();
  } catch {
    /* ignora */
  }
  return true;
}
