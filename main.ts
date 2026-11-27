// Entrypoint for the household budget site (Node 22, standard library only).
// The site is app/: plain static files a browser opens at app/index.html, no build step.
// This program hands the site in: it copies app/ and screenshots/ to the output directory and
// writes dossier.json with the vendored make.fun dossier library, which the scorer re-runs and
// requires to match byte for byte.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const sini = fileURLToPath(new URL('.', import.meta.url));
const keluaran = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(keluaran, { recursive: true });
cpSync(join(sini, 'app'), join(keluaran, 'app'), { recursive: true });

mkdirSync(join(keluaran, 'screenshots'), { recursive: true });
if (existsSync(join(sini, 'screenshots'))) {
  cpSync(join(sini, 'screenshots'), join(keluaran, 'screenshots'), { recursive: true });
}

writeFileSync(
  join(keluaran, 'dossier.json'),
  buildDossier(keluaran, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    app_max_files: 993,
    app_max_bytes: 16777216,
  }),
);

console.log('siap: ' + keluaran);
