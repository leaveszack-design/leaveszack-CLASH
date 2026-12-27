// Builds the online game out of CLASH: its look, its cards and rules, and its screens, plus what's in this folder. node build.mjs
import fs from 'node:fs'; import {parse} from 'acorn'; import {full} from 'acorn-walk';
const html = fs.readFileSync('/home/claude/clash/index.html', 'utf8'), css = html.match(/<style>([\s\S]*?)<\/style>/)[1], js = html.match(/<script>\s*\{([\s\S]*)\}\s*<\/script>/)[1];
const cut = (a, b) => { const i = js.indexOf(a), j = js.indexOf(b); if (i < 0 || j < i) throw new Error('missing: ' + a); return js.slice(i, j); };
const rules = cut('/* ---- Card game: the cards and the rules', '/* ---- Card game: the screens'), names = parse(rules, {ecmaVersion: 'latest'}).body.flatMap(n => n.id ? [n.id.name] : n.declarations.map(d => d.id.name));
fs.writeFileSync('fn/rules.js', `// Copied from CLASH by build.mjs. Change it there.\n${rules}\nexport {${names.join(', ')}};\n`);

const live = JSON.parse(fs.readFileSync('/home/claude/rework/live.json')), shelf = k => Object.entries(live).filter(([p, c]) => p.startsWith(k + '/') && !c.gone).map(([p, c]) => ({id: p.slice(k.length + 1), ...c}));
const pick = (o, ...ks) => Object.fromEntries(ks.filter(k => o[k]).map(k => [k, o[k]])), pic = c => fs.existsSync(`page/pics/${c.id}.webp`) ? {url: `pics/${c.id}.webp`} : {};
const full_ = {fighters: shelf('fighters').map(c => ({...pick(c, 'id', 'name', 'tag', 'team', 'tier', 'color'), ...pic(c)})), items: shelf('items').map(c => ({...pick(c, 'id', 'name', 'color'), ...pic(c)})), places: shelf('places').map(c => ({...pick(c, 'id', 'name', 'color'), ...pic(c)}))};
fs.writeFileSync('fn/deck.js', `// His roster, as of the last build.\nexport const DECK = ${JSON.stringify({fighters: full_.fighters.map(c => pick(c, 'id', 'name', 'tag', 'tier')), items: full_.items.map(c => pick(c, 'id', 'name')), places: full_.places.map(c => pick(c, 'id'))})};\n`);
console.log('rules:', names.length, 'names. deck:', full_.fighters.length, full_.items.length, full_.places.length);
if (!fs.existsSync('online.js')) process.exit();
fs.copyFileSync('/home/claude/clash/sounds.mp3', 'page/sounds.mp3');

// ---- the page: whatever online.js uses out of CLASH, and whatever that uses in turn
const own = fs.readFileSync('online.js', 'utf8'), ids = node => { const out = new Set(); full(node, n => { if (n.type === 'Identifier') out.add(n.name); }); return out; };
const named = n => n.id ? [n.id.name] : n.type === 'VariableDeclaration' ? n.declarations.flatMap(d => d.id.type === 'Identifier' ? [d.id.name] : []) : [];
const mine = parse(own, {ecmaVersion: 'latest', sourceType: 'module'}), owned = new Set(mine.body.flatMap(named)), tops = parse(js, {ecmaVersion: 'latest'}).body.map(n => ({n, names: named(n)})), where = new Map(tops.flatMap(t => t.names.map(x => [x, t])));
const take = new Set(), todo = [...ids(mine)].filter(x => !owned.has(x));
while (todo.length) { const t = where.get(todo.pop()); if (!t || take.has(t)) continue; const clash = t.names.find(x => owned.has(x)); if (clash) throw new Error('both declare ' + clash); take.add(t); todo.push(...[...ids(t.n)].filter(x => !owned.has(x))); }
const from = tops.filter(t => take.has(t)).map(t => js.slice(t.n.start, t.n.end)).join('\n');
const API = process.env.API || 'https://nrwpyjhnitxgrujpxmil.supabase.co', KEY = 'sb_publishable_lkOieBJ10PXeLXyZCWIlrw_Y353uTUP';      // the public key: it only opens the front door
fs.writeFileSync('.entry.js', `import {RealtimeClient} from '@supabase/realtime-js';\nimport {waiting} from './fn/table.js';\nconst API = ${JSON.stringify(API)}, KEY = ${JSON.stringify(KEY)}, DECK = ${JSON.stringify(full_)};\n${from}\n${own}`);
const {build} = await import('esbuild'), r = await build({entryPoints: ['.entry.js'], bundle: true, minify: true, format: 'iife', target: 'chrome100', write: false, legalComments: 'none'}), code = r.outputFiles[0].text.replaceAll('</script', '<\\/script').replace('<img src=', '<img loading="lazy" src=');
fs.writeFileSync(process.env.OUT || 'page/index.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>CLASH</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#110b0c">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23110b0c'/%3E%3Cpath d='M6 21 26 11M8 9l16 14' stroke='%23e3b04f' stroke-width='4'/%3E%3C/svg%3E">
<meta property="og:title" content="CLASH">
<meta property="og:description" content="Draft five cards each, fight over the items, then battle it out.">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Oswald:wght@400;500;600;700&family=Gelasio:ital,wght@0,400;0,600;1,400&display=swap">
<style>${css}
.code{letter-spacing:.14em;margin-right:-.14em!important;color:var(--gold)}
.nm p{flex:1;margin:0;padding:11px 12px;border:2px solid var(--t);border-radius:4px;background:var(--panel);font:600 20px/1.3 var(--disp)}
.nm p small{float:right;font:400 16px/1.6 var(--disp);color:var(--dim)}
#toast,#nudge{position:fixed;z-index:20;left:50%;translate:-50% 0;width:max-content;max-width:min(92vw,520px);padding:12px 16px;border:1px solid var(--gold);border-radius:6px;background:#1f1618f5;font:500 17px/1.35 var(--disp);box-shadow:0 10px 30px #000a}
#toast{inset:calc(64px + env(safe-area-inset-top,0px)) auto auto 50%;margin:0;color:var(--ink)}
#nudge{bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:14px}
#nudge p{margin:0}
main:has(.arena){padding-bottom:0}
</style>
</head>
<body>
<main id="app"></main>
<dialog id="sheet" aria-label="Card"></dialog>
<dialog id="reveal"></dialog>
<dialog id="ask" aria-labelledby="askText"><form method="dialog"><p id="askText"></p><div><button value="">Cancel</button><button class="go" id="askYes" value="yes"></button></div></form></dialog>
<div id="toast" role="status" popover="manual"></div>
<div id="nudge" hidden></div>
<script>${code}</script>
</body>
</html>
`);
console.log('page:', Math.round(fs.statSync(process.env.OUT || 'page/index.html').size / 1024), 'KB.', take.size, 'pieces from CLASH:', [...take].flatMap(t => t.names).join(' '));
