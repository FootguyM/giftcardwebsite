// Lokaler Testserver: node dev-server.mjs  →  http://localhost:3000
// Ohne Redis-Variablen werden die Daten nur im Arbeitsspeicher gehalten.
// Admin-Schlüssel lokal: "dev-secret" (oder ADMIN_SECRET setzen).
import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

process.env.LOCAL_DEV = '1';
const root = fileURLToPath(new URL('.', import.meta.url));
const PORT = Number(process.env.PORT) || 3000;
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.ico': 'image/x-icon' };

http
  .createServer(async (req, res) => {
    const url = new URL(req.url, `http://${req.headers.host}`);
    try {
      if (url.pathname.startsWith('/api/')) {
        const name = url.pathname.slice(5).replace(/[^a-z0-9/_-]/gi, '');
        const mod = await import(join(root, 'api', `${name}.js`));
        req.query = Object.fromEntries(url.searchParams);
        return await mod.default(req, res);
      }
      let p = normalize(decodeURIComponent(url.pathname)).replace(/^(\.\.[/\\])+/, '');
      if (p.endsWith('/')) p += 'index.html';
      if (!extname(p)) p += '.html';
      const file = join(root, 'public', p);
      const data = await readFile(file);
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] || 'application/octet-stream' });
      res.end(data);
    } catch (e) {
      if (e.code !== 'ENOENT' && e.code !== 'ERR_MODULE_NOT_FOUND') console.error(e);
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
    }
  })
  .listen(PORT, () => {
    console.log(`→ http://localhost:${PORT}`);
    console.log(`→ Admin: http://localhost:${PORT}/admin#key=${encodeURIComponent(process.env.ADMIN_SECRET || 'dev-secret')}`);
  });
