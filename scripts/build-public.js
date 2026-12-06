/**
 * Build público (npm run build:public → dist-public/).
 *
 * Mesmo código e mesmas imagens do build local, sem o material privado da versão de defesa:
 *   - PUBLIC_BUILD=1: notas do apresentador (private/notes) e gravação local da demonstração
 *     ficam fora do bundle, mesmo que existam nesta cópia;
 *   - public/assets/videos/ (gravação local, não versionada) não é copiada para a saída.
 *
 * Num clone limpo do repositório (Vercel, por exemplo), `npm run build` já produz o mesmo resultado,
 * porque private/ e os vídeos não estão no Git; este script serve para gerar e conferir a versão
 * pública na máquina que tem o material privado.
 */
import { spawnSync } from 'node:child_process';
import { existsSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { ROOT } from './lib/target.js';

const OUT = 'dist-public';
const vite = resolve(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
const r = spawnSync(process.execPath, [vite, 'build', '--outDir', OUT], {
  cwd: ROOT,
  stdio: 'inherit',
  env: { ...process.env, PUBLIC_BUILD: '1' },
});
if (r.status !== 0) process.exit(r.status ?? 1);

const videos = resolve(ROOT, OUT, 'assets', 'videos');
if (existsSync(videos)) rmSync(videos, { recursive: true, force: true });
console.log(`\nbuild público em ${OUT}/ (sem notas privadas nem gravação local)`);
