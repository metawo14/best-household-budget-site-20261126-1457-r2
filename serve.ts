// A tiny static server for app/ so the site can be opened locally while building it.
// Usage: node serve.ts [--port 8080]

import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, normalize, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const akar = join(fileURLToPath(new URL('.', import.meta.url)), 'app');
const argPort = process.argv.indexOf('--port');
const port = argPort > -1 ? Number(process.argv[argPort + 1]) : 8080;

const tipe = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
  '.woff2': 'font/woff2',
};

createServer(async (req, res) => {
  try {
    const url = new URL(req.url ?? '/', 'http://localhost');
    let jalur = decodeURIComponent(url.pathname);
    if (jalur.endsWith('/')) jalur += 'index.html';
    const berkas = normalize(join(akar, jalur));
    if (!berkas.startsWith(akar + sep) && berkas !== akar) {
      res.writeHead(403).end('terlarang');
      return;
    }
    const info = await stat(berkas);
    if (!info.isFile()) {
      res.writeHead(404).end('tidak ditemukan');
      return;
    }
    const isi = await readFile(berkas);
    res.writeHead(200, {
      'content-type': tipe[extname(berkas)] ?? 'application/octet-stream',
      'cache-control': 'no-store',
    });
    res.end(isi);
  } catch {
    res.writeHead(404).end('tidak ditemukan');
  }
}).listen(port, () => {
  console.log('situs di http://localhost:' + port);
});
