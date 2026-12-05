/**
 * Resolve a URL-base da apresentação para os scripts de teste/exportação.
 *
 *   file     dist/index.html aberto diretamente (file://) — exige `npm run build`
 *   preview  `vite preview` em http://localhost:4173 (iniciado e encerrado pelo script)
 *   dev      servidor de desenvolvimento já em execução (http://localhost:5173)
 *   standalone  dist-standalone/defesa-tcc.html (arquivo único) via file://
 *
 * Uso: const t = await openTarget('file'); ... t.url('#slide-01'); await t.close();
 */
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');

async function waitHttp(url, ms = 20000) {
  const t0 = Date.now();
  while (Date.now() - t0 < ms) {
    try {
      const r = await fetch(url);
      if (r.ok) return true;
    } catch {
      /* ainda subindo */
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Servidor não respondeu em ${url}`);
}

export async function openTarget(kind = 'file') {
  if (kind === 'file') {
    const index = resolve(ROOT, 'dist', 'index.html');
    if (!existsSync(index)) throw new Error('dist/index.html não existe — rode `npm run build` antes.');
    const base = pathToFileURL(index).href;
    return { kind, base, url: (suffix = '') => base + suffix, close: async () => {} };
  }
  if (kind === 'standalone') {
    const file = resolve(ROOT, 'dist-standalone', 'defesa-tcc.html');
    if (!existsSync(file)) throw new Error('dist-standalone/defesa-tcc.html não existe — rode `npm run build:standalone` antes.');
    const base = pathToFileURL(file).href;
    return { kind, base, url: (suffix = '') => base + suffix, close: async () => {} };
  }
  if (kind === 'preview') {
    if (!existsSync(resolve(ROOT, 'dist', 'index.html'))) throw new Error('dist/ não existe — rode `npm run build` antes.');
    const port = 4173;
    const child = spawn(process.execPath, [resolve(ROOT, 'node_modules/vite/bin/vite.js'), 'preview', '--port', String(port), '--strictPort'], {
      cwd: ROOT,
      stdio: 'ignore',
    });
    const base = `http://localhost:${port}/`;
    await waitHttp(base);
    return {
      kind,
      base,
      url: (suffix = '') => base + suffix,
      close: async () => {
        child.kill();
      },
    };
  }
  if (kind === 'dev') {
    const base = process.env.DECK_URL || 'http://localhost:5173/';
    await waitHttp(base, 3000);
    return { kind, base, url: (suffix = '') => base + suffix, close: async () => {} };
  }
  throw new Error(`Alvo desconhecido: ${kind}`);
}
