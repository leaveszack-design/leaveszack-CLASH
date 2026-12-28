// Builds the online game out of CLASH: its look, its cards and rules, and its screens, plus what's in this folder. node build.mjs
import fs from 'node:fs'; import {createHash} from 'node:crypto'; import {parse} from 'acorn'; import {full} from 'acorn-walk';
const html = fs.readFileSync('/home/claude/clash/index.html', 'utf8'), css = html.match(/<style>([\s\S]*?)<\/style>/)[1], js = html.match(/<script>\s*\{([\s\S]*)\}\s*<\/script>/)[1];
const cut = (a, b) => { const i = js.indexOf(a), j = js.indexOf(b); if (i < 0 || j < i) throw new Error('missing: ' + a); return js.slice(i, j); };
const rules = cut('/* ---- Card game: the cards and the rules', '/* ---- Card game: the screens'), names = parse(rules, {ecmaVersion: 'latest'}).body.flatMap(n => n.id ? [n.id.name] : n.declarations.map(d => d.id.name));
// The server's copy goes without what only phones need: sounds, the names of team-ups and boss moves, and what the cards say. A deploy has to stay under 64 KB.
const lean = rules.replace(/^((?:const KIT = Object\.fromEntries\(`)?[\w-]+(?:\|[^|\n]*){6})\|\w+\|\w+(?=`?)/gm, '$1').replace(/(const DUOS = `)([\s\S]*?)`/, (_, a, l) => a + l.replace(/\|[^|\n]*$/gm, '') + '`').replace(/(const BOSSES = Object\.fromEntries\(`)([\s\S]*?)`/, (_, a, l) => a + l.replace(/^([^|\n]*\|[^|\n]*).*$/gm, '$1') + '`').replace(/, say: (?:n|\(\)) => (?:`[^`]*`|'[^']*')/g, '');
fs.writeFileSync('fn/rules.js', `// Copied from CLASH by build.mjs. Change it there.\n${lean}\nexport {${names.join(', ')}};\n`);

const live = JSON.parse(fs.readFileSync('/home/claude/rework/live.json')), shelf = k => Object.entries(live).filter(([p, c]) => p.startsWith(k + '/') && !c.gone).map(([p, c]) => ({id: p.slice(k.length + 1), ...c}));
const pick = (o, ...ks) => Object.fromEntries(ks.filter(k => o[k]).map(k => [k, o[k]])), pic = c => fs.existsSync(`page/pics/${c.id}.webp`) ? {url: `pics/${c.id}.webp`} : {};
const full_ = {fighters: shelf('fighters').map(c => ({...pick(c, 'id', 'name', 'tag', 'team', 'tier', 'color'), ...pic(c)})), items: shelf('items').map(c => ({...pick(c, 'id', 'name', 'color'), ...pic(c)})), places: shelf('places').map(c => ({...pick(c, 'id', 'name', 'color'), ...pic(c)}))};
fs.writeFileSync('fn/deck.js', `// His roster, as of the last build.\nexport const DECK = ${JSON.stringify({fighters: full_.fighters.map(c => pick(c, 'id', 'name', 'tag', 'tier')), items: full_.items.map(c => pick(c, 'id', 'name')), places: full_.places.map(c => pick(c, 'id'))})};\n`);
console.log('rules:', names.length, 'names. deck:', full_.fighters.length, full_.items.length, full_.places.length);
if (!fs.existsSync('online.js')) process.exit();
fs.copyFileSync('/home/claude/clash/sounds.mp3', 'page/sounds.mp3');
const FONTS = {oswald: ['Oswald', '200 700'], gelasio: ['Gelasio', '400 700']}; fs.mkdirSync('page/fonts', {recursive: true});      // its own copies, so nobody else hears about who opens the page
for (const f in FONTS) { const from = `node_modules/@fontsource-variable/${f}/`; fs.copyFileSync(`${from}files/${f}-latin-wght-normal.woff2`, `page/fonts/${f}.woff2`); fs.copyFileSync(from + 'LICENSE', `page/fonts/${f}-license.txt`); }

// ---- the page: whatever online.js uses out of CLASH, and whatever that uses in turn
// The campaign's buttons sit in CLASH's own list of buttons, so they come over by name.
const buttons = parse(js, {ecmaVersion: 'latest'}).body.flatMap(n => n.declarations || []).find(d => d.id.name === 'acts').init.properties, taleActs = 'openTale startOver nextPanel prevPanel skipScene lean decide rewind playToy skipToy lore bench mate foe skill learn pack forget wear patch toFight arm stunt onward'.split(' ').map(k => { const p = buttons.find(p => p.key.name === k); if (!p) throw new Error('no such button: ' + k); return js.slice(p.start, p.end); });
const all = `${js}\nconst taleActs = {${taleActs.join(',\n')}};`; fs.cpSync('/home/claude/clash/story', 'page/story', {recursive: true});
const own = fs.readFileSync('online.js', 'utf8'), ids = node => { const out = new Set(); full(node, n => { if (n.type === 'Identifier') out.add(n.name); }); return out; };
const named = n => n.id ? [n.id.name] : n.type === 'VariableDeclaration' ? n.declarations.flatMap(d => d.id.type === 'Identifier' ? [d.id.name] : []) : [];
const mine = parse(own, {ecmaVersion: 'latest', sourceType: 'module'}), owned = new Set(mine.body.flatMap(named)), tops = parse(all, {ecmaVersion: 'latest'}).body.map(n => ({n, names: named(n)})), where = new Map(tops.flatMap(t => t.names.map(x => [x, t])));
const take = new Set(), todo = [...ids(mine)].filter(x => !owned.has(x)), story = ['/* ---- Story mode', '/* ---- What the buttons do'].map(x => all.indexOf(x));
for (const t of tops) if (!t.names.length && t.n.start > story[0] && t.n.start < story[1]) { take.add(t); todo.push(...[...ids(t.n)].filter(x => !owned.has(x))); }      // the few lines that add to something already made
while (todo.length) { const t = where.get(todo.pop()); if (!t || take.has(t)) continue; const clash = t.names.find(x => owned.has(x)); if (clash) throw new Error('both declare ' + clash); take.add(t); todo.push(...[...ids(t.n)].filter(x => !owned.has(x))); }
const from = tops.filter(t => take.has(t)).map(t => all.slice(t.n.start, t.n.end)).join('\n');
const API = process.env.API || 'https://nrwpyjhnitxgrujpxmil.supabase.co', KEY = 'sb_publishable_lkOieBJ10PXeLXyZCWIlrw_Y353uTUP';      // the public key: it only opens the front door
fs.writeFileSync('.entry.js', `import {RealtimeClient} from '@supabase/realtime-js';\nimport {waiting, mark, APP, CREW} from './fn/table.js';\nconst API = ${JSON.stringify(API)}, KEY = ${JSON.stringify(KEY)}, DECK = ${JSON.stringify(full_)};\n${from}\n${own}`);
const {build} = await import('esbuild'), r = await build({entryPoints: ['.entry.js'], bundle: true, minify: true, format: 'iife', target: 'chrome100', write: false, legalComments: 'none'}), code = r.outputFiles[0].text.replaceAll('</script', '<\\/script').replace('<img src=', '<img loading="lazy" src=');
// The browser runs this one script and nothing else, and the page can only talk to its own files and the game's server.
const only = `default-src 'none'; script-src 'sha256-${createHash('sha256').update(code).digest('base64')}'; style-src 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self' ${API} ${API.replace('http', 'ws')}; base-uri 'none'; form-action 'none'`;
fs.writeFileSync(process.env.OUT || 'page/index.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${only}">
<meta name="referrer" content="no-referrer">
<title>CLASH</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#110b0c">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23110b0c'/%3E%3Cpath d='M6 21 26 11M8 9l16 14' stroke='%23e3b04f' stroke-width='4'/%3E%3C/svg%3E">
<meta property="og:title" content="CLASH">
<meta property="og:description" content="Draft your cards, fight over the items, then battle it out.">
<style>${Object.entries(FONTS).map(([f, [name, range]]) => `@font-face{font-family:${name};font-weight:${range};font-display:swap;src:url(fonts/${f}.woff2) format("woff2")}`).join('')}${css}
.code{letter-spacing:.14em;margin-right:-.14em!important;color:var(--gold)}
.nm p{flex:1;margin:0;padding:11px 12px;border:2px solid var(--t);border-radius:4px;background:var(--panel);font:600 20px/1.3 var(--disp)}
.nm p small{float:right;font:400 16px/1.6 var(--disp);color:var(--dim)}
.nm p em{display:block;font:400 16px/1.3 var(--disp);color:var(--dim)}
#toast,#nudge{position:fixed;z-index:20;left:50%;translate:-50% 0;width:max-content;max-width:min(92vw,520px);padding:12px 16px;border:1px solid var(--gold);border-radius:6px;background:#1f1618f5;font:500 17px/1.35 var(--disp);box-shadow:0 10px 30px #000a}
#toast{inset:calc(64px + env(safe-area-inset-top,0px)) auto auto 50%;margin:0;color:var(--ink)}
#nudge{bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:14px}
#nudge p{margin:0}
main:has(.arena){padding-bottom:0}
.solo{position:relative;display:block;width:100%;height:auto;min-height:190px;margin:26px 0 0;padding:0;border-color:var(--gold);overflow:hidden;text-align:left}
.solo img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 62%}
.solo span{position:absolute;inset:auto 0 0;padding:44px 14px 12px;background:linear-gradient(transparent,#0b0607f2 60%);font:500 16px/1.3 var(--disp);color:var(--dim)}
.solo b{display:block;font:600 24px/1.2 var(--disp);color:var(--ink)}
@media(min-width:900px){
#sheet{height:fit-content;max-height:min(88vh,900px);margin:auto;border:1px solid var(--line);border-radius:10px}
.front{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:56px;align-items:start}
.front h2:first-child{margin-top:0}
main:has(.front){max-width:1080px}
main:has(.code){max-width:620px}
}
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
