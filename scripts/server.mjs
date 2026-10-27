import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize, sep, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const port = Number(process.env.PORT || 4173);
const root = resolve(fileURLToPath(new URL('../dist/', import.meta.url)));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'application/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };
createServer(async (req, res) => {
  try {
    const path = new URL(req.url || '/', 'http://localhost').pathname;
    const file = join(root, normalize(decodeURIComponent(path)).replace(/^([/\\]|\.\.[/\\])+/, '') || 'index.html');
    if (!(file === root || file.startsWith(root + sep))) { res.writeHead(403); res.end(); return; }
    const target = (await stat(file)).isDirectory() ? join(file, 'index.html') : file;
    const body = await readFile(target);
    res.writeHead(200, { 'Content-Type': types[extname(target)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(body);
  } catch { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('Ficheiro não encontrado'); }
}).listen(port, '0.0.0.0', () => console.log(`JCF Microcrédito disponível em http://localhost:${port}`));
