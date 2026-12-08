import http from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, resolve } from 'node:path';
import { runAgents } from './agents.js';

const publicDir = resolve(dirname(fileURLToPath(import.meta.url)), '../public');
const assets = { '/': ['index.html', 'text/html; charset=utf-8'], '/style.css': ['style.css', 'text/css; charset=utf-8'], '/app.js': ['app.js', 'text/javascript; charset=utf-8'] };
const server = http.createServer(async (req, res) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  if (req.method === 'GET' && assets[req.url]) {
    try { const [file, type] = assets[req.url]; res.writeHead(200, {'Content-Type': type}); res.end(await readFile(resolve(publicDir, file))); }
    catch { res.writeHead(500); res.end('Erro ao carregar a página.'); }
    return;
  }
  if (req.method === 'POST' && req.url === '/api/chat') {
    let body = ''; let tooLarge = false;
    for await (const chunk of req) { body += chunk; if (body.length > 10000) { tooLarge = true; break; } }
    if (tooLarge) { res.writeHead(413); res.end(); return; }
    try {
      const { message } = JSON.parse(body);
      if (typeof message !== 'string' || !message.trim() || message.length > 1000) throw new Error('invalid');
      res.writeHead(200, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify(runAgents(message)));
    } catch { res.writeHead(400, {'Content-Type':'application/json; charset=utf-8'}); res.end(JSON.stringify({error:'Informe uma mensagem de até 1000 caracteres.'})); }
    return;
  }
  res.writeHead(404); res.end('Não encontrado');
});
server.listen(Number(process.env.PORT) || 3000, '127.0.0.1', () => console.log('MASA demo: http://localhost:' + (process.env.PORT || 3000)));
