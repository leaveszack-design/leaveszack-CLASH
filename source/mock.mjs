// Stands in for Supabase on this machine: the same server rules, tables kept in memory, and live updates over the same protocol. node mock.mjs <port>
import http from 'node:http'; import {createHash} from 'node:crypto'; import fs from 'node:fs'; import {WebSocketServer} from 'ws'; import {handle, Nope} from './fn/table.js'; import {memory} from './sim.mjs';
const db = memory(), socks = new Map(), opt = {lag: 60, deaf: false, down: false, skip: 0}; let calls = 0;
db.told = code => { if (opt.deaf) return; const r = db.rows.get(code), topic = 'realtime:clash:' + r.wire, msg = JSON.stringify([null, null, topic, 'broadcast', {type: 'broadcast', event: 'moved', payload: {v: r.version}}]); setTimeout(() => { for (const [s, topics] of socks) if (topics.has(topic)) s.send(msg); }, opt.lag / 2); };
// The page as built for port 8787, for this port. Its one script gets a new fingerprint, or the browser would refuse it.
const moved = html => { const h = html.replaceAll('localhost:8787', 'localhost:' + process.argv[2]); return h.replace(/sha256-[^']+/, 'sha256-' + createHash('sha256').update(h.match(/<script>([\s\S]*)<\/script>/)[1]).digest('base64')); };
const server = http.createServer(async (q, s) => {
  const send = (code, type, body) => { s.writeHead(code, {'content-type': type, 'access-control-allow-origin': '*', 'access-control-allow-headers': '*'}); s.end(body); }, path = new URL(q.url, 'http://x').pathname;
  if (q.method === 'OPTIONS') return send(204, 'text/plain');
  if (path === '/_opt') { Object.assign(opt, JSON.parse(await new Response(q).text())); Object.assign(db.parcels, opt.parcels); if (opt.skip) { db.rows.forEach(r => r.state.at -= opt.skip); opt.skip = 0; } return send(200, 'application/json', JSON.stringify({calls})); }
  if (path === '/_rows') return send(200, 'application/json', JSON.stringify({games: [...db.rows.values()], done: db.done}));
  if (path === '/functions/v1/table') {
    calls++; if (opt.down) return s.destroy();
    const body = JSON.parse(await new Response(q).text()); await new Promise(r => setTimeout(r, opt.lag));
    try { return send(200, 'application/json', JSON.stringify(await handle(body, db))); } catch (e) { if (!(e instanceof Nope)) console.error(e); return send(e instanceof Nope ? 400 : 500, 'application/json', JSON.stringify({error: e instanceof Nope ? e.message : 'Something broke on the server. Try again.', ...e.old && {old: true}})); }
  }
  const f = path === '/clash/' ? '.test/index.html' : 'page' + path.replace('/clash', ''); if (path.includes('..') || !fs.existsSync(f)) return send(404, 'text/plain', 'no'); send(200, {html: 'text/html', woff2: 'font/woff2', mp3: 'audio/mpeg'}[f.split('.').at(-1)] || 'image/webp', f.endsWith('html') ? moved(fs.readFileSync(f, 'utf8')) : fs.readFileSync(f));
});
new WebSocketServer({server}).on('connection', s => { socks.set(s, new Set()); s.on('close', () => socks.delete(s)); s.on('message', m => { const [join, ref, topic, event] = JSON.parse(m); if (event === 'phx_join' && JSON.parse(m)[4]?.config?.private) socks.get(s).add(topic); if (event === 'phx_leave') socks.get(s).delete(topic); s.send(JSON.stringify([join, ref, topic, 'phx_reply', {status: 'ok', response: {postgres_changes: []}}])); }); });
server.listen(+process.argv[2] || 8787, () => console.log('up'));
