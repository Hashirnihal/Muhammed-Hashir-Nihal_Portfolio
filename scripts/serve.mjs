import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../public', import.meta.url));
const port = Number(process.env.PORT || 4186);
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.pdf': 'application/pdf', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
const headerFile = await readFile(resolve(root, '_headers'), 'utf8');
const csp = headerFile.match(/Content-Security-Policy: (.+)/)?.[1];
if (!csp) throw new Error('Build the site before starting the preview: npm run build');

createServer(async (request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, { Allow: 'GET, HEAD' }).end();
    return;
  }
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end('Invalid URL'); return; }
  const path = resolve(root, `.${pathname}`);
  if (!path.startsWith(root + sep) && path !== root) { response.writeHead(403).end('Forbidden'); return; }
  if (pathname.includes('\\') || pathname.includes('\0') || pathname.split('/').some(part => part.startsWith('.'))) { response.writeHead(403).end('Forbidden'); return; }
  try {
    const info = await stat(path);
    const file = info.isDirectory() ? resolve(path, 'index.html') : path;
    const body = await readFile(file);
    const headers = { 'Content-Type': types[extname(file)] || 'application/octet-stream', 'Content-Security-Policy': csp, 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
    if (extname(file) === '.pdf') headers['Content-Disposition'] = 'attachment; filename="Hashir-Nihal-Resume.pdf"';
    response.writeHead(200, headers).end(request.method === 'HEAD' ? undefined : body);
  } catch (error) {
    if (error.code === 'ENOENT' || error.code === 'ENOTDIR') {
      const body = await readFile(resolve(root, '404.html'));
      response.writeHead(404, { 'Content-Type': types['.html'], 'Content-Security-Policy': csp }).end(request.method === 'HEAD' ? undefined : body);
    } else {
      console.error('Preview request failed:', error);
      response.writeHead(500).end('Unable to serve this page. Check the preview server logs.');
    }
  }
}).listen(port, '127.0.0.1', () => console.log(`Portfolio preview: http://127.0.0.1:${port}`));
