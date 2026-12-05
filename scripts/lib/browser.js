/**
 * Abre um navegador Chromium instalado no sistema (Chrome ou Edge) via playwright-core.
 * Não baixa navegadores. Ordem: variável CHROME_PATH, Chrome, Edge.
 */
import { chromium } from 'playwright-core';
import { existsSync } from 'node:fs';

const CANDIDATES = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
].filter(Boolean);

export function findBrowser() {
  const p = CANDIDATES.find((c) => existsSync(c));
  if (!p) throw new Error('Nenhum Chrome/Edge encontrado. Defina CHROME_PATH.');
  return p;
}

export async function launch(opts = {}) {
  return chromium.launch({ executablePath: findBrowser(), headless: true, ...opts });
}
