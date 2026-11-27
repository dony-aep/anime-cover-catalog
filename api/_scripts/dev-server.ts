/**
 * Local dev server for the API — no Vercel CLI needed.
 *
 * Run: npm run api:dev   (then open http://localhost:8787/api/v1/docs)
 *
 * Hands requests to the same getRequestListener handler Vercel invokes, and
 * serves the static images under /assets from src/assets so covers render in
 * the browser.
 */
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize, resolve } from 'node:path';
import handler from '../index.js';

const ASSETS_ROOT = resolve(import.meta.dirname, '../../src/assets');
const PORT = 8787;

const MIME: Record<string, string> = {
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.webp': 'image/webp',
  '.json': 'application/json',
};

const server = createServer((req, res) => {
  const rawUrl = req.url ?? '/';

  // Serve static assets (images) directly from src/assets.
  if (rawUrl.startsWith('/assets/')) {
    const rel = normalize(decodeURI(rawUrl.replace(/^\/assets\//, ''))).replace(/^(\.\.[/\\])+/, '');
    const filePath = join(ASSETS_ROOT, rel);
    if (existsSync(filePath) && statSync(filePath).isFile()) {
      res.setHeader('Content-Type', MIME[extname(filePath).toLowerCase()] ?? 'application/octet-stream');
      createReadStream(filePath).pipe(res);
      return;
    }
    res.statusCode = 404;
    res.end('Asset not found');
    return;
  }

  // Everything else -> Hono app.
  void handler(req, res);
});

server.listen(PORT, () => {
  console.log(`\n  API dev server running\n`);
  console.log(`  Swagger UI : http://localhost:${PORT}/api/v1/docs`);
  console.log(`  List       : http://localhost:${PORT}/api/v1/animes`);
  console.log(`  Detail     : http://localhost:${PORT}/api/v1/animes/ao-no-hako`);
  console.log(`  Filters    : http://localhost:${PORT}/api/v1/filters\n`);
});
