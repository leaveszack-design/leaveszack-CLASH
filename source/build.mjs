// Builds the online game out of CLASH: its look, its cards and rules, and its screens, plus what's in this folder. node build.mjs
import fs from 'node:fs'; import {createHash} from 'node:crypto'; import {parse} from 'acorn'; import {full} from 'acorn-walk'; import outsideOf from 'acorn-globals';
const html = fs.readFileSync(process.env.PAGE || '/home/claude/rework/whole.html', 'utf8'), css = html.match(/<style>([\s\S]*?)<\/style>/)[1], js = html.match(/<script>\s*\{([\s\S]*)\}\s*<\/script>/)[1].replace(/const CLIPS = \{[^}]*\};/, 'const CLIPS = false;').replace('const MINE = true;', 'const MINE = false;').replace(/const AWAY = \{[^}]*\};/, 'const AWAY = {};').replace(/const PHOTO = \{[^}]*\};/, 'const PHOTO = {};').replace(/Object\.assign\(AWAY, \{[^}]*\}\);[^\n]*/g, '');      // his movie clips stay in his own CLASH
if (!js.includes('const CLIPS = false;') || !js.includes('const MINE = false;')) throw new Error('the clips are still on');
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
const HANDS = {comic: ['comic-neue', 'Comic Neue', 700], kalam: ['kalam', 'Kalam', 700], marker: ['permanent-marker', 'Permanent Marker', 400], elite: ['special-elite', 'Special Elite', 400], grand: ['grandstander', 'Grandstander', 500], grandb: ['grandstander', 'Grandstander', 800]}; for (const f in HANDS) { const [k, , w] = HANDS[f], from = `node_modules/@fontsource/${k}/`; fs.copyFileSync(`${from}files/${k}-latin-${w}-normal.woff2`, `page/fonts/${f}.woff2`); fs.copyFileSync(from + 'LICENSE', `page/fonts/${f}-license.txt`); }

// ---- the page: whatever online.js uses out of CLASH, and whatever that uses in turn
// The campaign's buttons sit in CLASH's own list of buttons, so they come over by name.
const buttons = parse(js, {ecmaVersion: 'latest'}).body.flatMap(n => n.declarations || []).find(d => d.id.name === 'acts').init.properties, TALE = 'openTale startOver nextPanel prevPanel skipScene who lean decide rewind playToy skipToy lore bench mate foe skill learn claimAll pack forget wear patch toFight arm stunt onward risen tellIt hand28'.split(' '), taleActs = TALE.map(k => { const p = buttons.find(p => p.key.name === k); if (!p) throw new Error('no such button: ' + k); return js.slice(p.start, p.end); });
const all = `${js}\nconst taleActs = {${taleActs.join(',\n')}};`; for (const [d, from] of [['story', '/home/claude/clash/story'], ['music', '/home/claude/rework/p26/out/music'], ['voice', '/home/claude/rework/p26/out/voice']]) { fs.rmSync('page/' + d, {recursive: true, force: true}); if (fs.existsSync(from)) fs.cpSync(from, 'page/' + d, {recursive: true}); }      // the voices and the music come as mp3s here: CLASH's own copies are .webm, and older iPhones can't play those
const spoken = new Set([...all.match(/const TAPE = (\{"[^\n]*?\]\})/)[1].matchAll(/\[(\d+),/g)].map(m => `page/voice/${m[1]}.mp3`)), mute = [...spoken].filter(f => !fs.existsSync(f)); if (mute.length || !all.includes('fetch(`voice/${k}.mp3`)')) throw new Error('the page asks for voices that aren’t there: ' + mute.slice(0, 3));
if (fs.existsSync('/home/claude/rework/side')) fs.cpSync('/home/claude/rework/side', 'page', {recursive: true});      // the side campaigns' pictures
if (fs.existsSync('/home/claude/rework/side-web')) fs.cpSync('/home/claude/rework/side-web', 'page', {recursive: true});      // the ones that have photos from his own roster on them in CLASH, with emblem cards instead
const own = ['duo/toys.js', 'duo/ui.js', 'online.js'].map(f => fs.readFileSync(f, 'utf8')).join('\n'), ids = node => { const out = new Set(); full(node, n => { if (n.type === 'Identifier') out.add(n.name); }); return out; };
const named = n => n.id ? [n.id.name] : n.type === 'VariableDeclaration' ? n.declarations.flatMap(d => d.id.type === 'Identifier' ? [d.id.name] : []) : [];
const mine = parse(own, {ecmaVersion: 'latest', sourceType: 'module'}), owned = new Set(mine.body.flatMap(named)), tops = parse(all, {ecmaVersion: 'latest'}).body.map(n => ({n, names: named(n)})), where = new Map(tops.flatMap(t => t.names.map(x => [x, t])));
const take = new Set(), todo = outsideOf(mine).map(x => x.name).filter(x => !owned.has(x)), story = ['/* ---- Story mode', '/* ---- What the buttons do'].map(x => all.indexOf(x));
for (const t of tops) if (!t.names.length && t.n.start > story[0] && t.n.start < story[1]) { take.add(t); todo.push(...[...ids(t.n)].filter(x => !owned.has(x))); }      // the few lines that add to something already made
// A side campaign (Ragnarok is one) is one { block } right after this comment. It joins itself up once everything else is here, so it goes in whole at the end of online.js, and what it uses comes over with it.
const NOT_YET = [];      // side campaigns whose pictures aren't in /home/claude/rework/side yet, by name
const JOIN = '/* ---- Side campaigns join here ---- */', side = tops.filter(t => { const m = t.n.type === 'BlockStatement' && all.slice(Math.max(0, t.n.start - 500), t.n.start).match(/\/\* ==== ([^*,]*)[^*]*a side campaign\.[^*]*\*\/\s*$/); return m && !NOT_YET.includes(m[1]); }), sides = side.map(t => all.slice(t.n.start, t.n.end)).join('\n'), sideButtons = [];
for (const t of side) { todo.push(...outsideOf({type: 'Program', body: [t.n]}).map(x => x.name).filter(x => !owned.has(x))); full(t.n, n => { if (n.type === 'CallExpression' && n.arguments[0]?.name === 'acts') sideButtons.push(...n.arguments[1].properties.map(p => p.key.name)); }); }
if (!own.includes(JOIN)) throw new Error('online.js has lost the place where side campaigns join');
while (todo.length) { const t = where.get(todo.pop()); if (!t || take.has(t)) continue; const clash = t.names.find(x => owned.has(x)); if (clash) throw new Error('both declare ' + clash); take.add(t); todo.push(...[...ids(t.n)].filter(x => !owned.has(x))); }
// What this page does its own way. Any other name in both places is an accident: CLASH's own code would get this page's thing instead of its own.
const twice = [...owned].filter(x => where.has(x) && !'kept touch go route draw drawSheet openSheet acts'.split(' ').includes(x)); if (twice.length) throw new Error('named the same as something in CLASH: ' + twice.join(' '));
const from = tops.filter(t => take.has(t)).map(t => all.slice(t.n.start, t.n.end)).join('\n');
// A button whose code stayed behind would do nothing. These few belong to parts of CLASH that this page doesn't have.
const known = new Set([...TALE, ...sideButtons, ...mine.body.flatMap(n => n.declarations || []).find(d => d.id.name === 'acts').init.properties.map(p => p.key?.name), ...'nextShot prevShot holdShot addPlayer playClip readClip'.split(' ')]), dead = [...(from + sides).matchAll(/data-do="(\w+)"/g)].map(m => m[1]).filter(k => !known.has(k)); if (dead.length) throw new Error('buttons that would do nothing: ' + dead.join(' '));
const loops = JSON.parse(fs.readFileSync('/home/claude/music/loops.json')), TUNES = ['menu', ...Object.keys(loops).filter(k => /^ku[a-z]/.test(k))], MENU = Object.fromEntries(TUNES.map(k => [k, loops[k]])); for (const k of TUNES) fs.copyFileSync(`/home/claude/music/loops/${k}.mp3`, `page/music/${k}.mp3`);      // only this page has a main menu, and Keep Up
const API = process.env.API || 'https://nrwpyjhnitxgrujpxmil.supabase.co', KEY = 'sb_publishable_lkOieBJ10PXeLXyZCWIlrw_Y353uTUP';      // the public key: it only opens the front door
fs.writeFileSync('.entry.js', `import {RealtimeClient} from '@supabase/realtime-js';\nimport {waiting, mark, APP, CREW} from './fn/table.js';\nimport * as KUS from './duo/story.js';\nimport * as KUR from './duo/rules.js';\nconst API = ${JSON.stringify(API)}, KEY = ${JSON.stringify(KEY)}, DECK = ${JSON.stringify(full_)}, MENU = ${JSON.stringify(MENU)};\n${from}\n${own.replace(JOIN, () => sides)}${process.env.API ? '\nObject.assign(window, {KU, KUTOYS});' : ''}`);      // the tests get a way in, the real page doesn't
const {build} = await import('esbuild'), r = await build({entryPoints: ['.entry.js'], bundle: true, minify: true, format: 'iife', target: 'chrome100', write: false, legalComments: 'none'}), code = r.outputFiles[0].text.replaceAll('</script', '<\\/script').replace('<img src=', '<img loading="lazy" src=');
// The browser runs this one script and nothing else, and the page can only talk to its own files and the game's server.
const only = `default-src 'none'; script-src 'sha256-${createHash('sha256').update(code).digest('base64')}'; style-src 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' ${API} ${API.replace('http', 'ws')}; base-uri 'none'; form-action 'none'`;
fs.writeFileSync(process.env.OUT || 'page/index.html', `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${only}">
<meta name="referrer" content="no-referrer">
<title>Marvel Clash</title>
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<meta name="theme-color" content="#110b0c">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 32 32'%3E%3Crect width='32' height='32' rx='6' fill='%23110b0c'/%3E%3Cpath d='M6 21 26 11M8 9l16 14' stroke='%23e3b04f' stroke-width='4'/%3E%3C/svg%3E">
<meta property="og:title" content="Marvel Clash">
<meta property="og:description" content="Play the story by yourself, or draft your cards and battle your friends. Made by a fan.">
<style>${Object.entries(FONTS).map(([f, [name, range]]) => `@font-face{font-family:${name};font-weight:${range};font-display:swap;src:url(fonts/${f}.woff2) format("woff2")}`).join('')}${Object.entries(HANDS).map(([f, [, name, w]]) => `@font-face{font-family:"${name}";font-weight:${w};font-display:swap;src:url(fonts/${f}.woff2) format("woff2")}`).join('')}${css}
.code{letter-spacing:.14em;margin-right:-.14em!important;color:var(--gold)}
.nm p{flex:1;margin:0;padding:11px 12px;border:2px solid var(--t);border-radius:4px;background:var(--panel);font:600 20px/1.3 var(--disp)}
.nm p small{float:right;font:400 16px/1.6 var(--disp);color:var(--dim)}
.nm p em{display:block;font:400 16px/1.3 var(--disp);color:var(--dim)}
#toast,#nudge{position:fixed;z-index:20;left:50%;translate:-50% 0;width:max-content;max-width:min(92vw,520px);padding:12px 16px;border:1px solid var(--gold);border-radius:6px;background:#1f1618f5;font:500 17px/1.35 var(--disp);box-shadow:0 10px 30px #000a}
#toast{inset:calc(64px + env(safe-area-inset-top,0px)) auto auto 50%;margin:0;color:var(--ink)}
#nudge{bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;align-items:center;gap:14px}
#nudge p{margin:0}
main:has(.arena){padding-bottom:0}
main:has(.title){max-width:none;padding:0}
.title{position:relative;display:flex;flex-direction:column;align-items:center;min-height:100svh;padding:calc(7svh + env(safe-area-inset-top,0px)) 18px calc(14px + env(safe-area-inset-bottom,0px));overflow:hidden;isolation:isolate;text-align:center}
.title picture{position:absolute;inset:0;z-index:-2;transform-origin:50% 42%;animation:drift 24s ease-in-out infinite alternate}
.title img{width:100%;height:100%;object-fit:cover;object-position:50% 42.1%}
.title::before{content:"";position:absolute;z-index:-1;left:50%;top:42.1%;width:130vmin;height:130vmin;translate:-50% -50%;background:radial-gradient(circle,#fff8e4c0,#ffd58a40 20%,transparent 58%);mix-blend-mode:screen;animation:flare 4.6s ease-in-out infinite}
.title h1{margin:0;line-height:1}
.title small{display:block;margin:0 -.62em .34em 0;font:600 clamp(19px,min(5.6vw,4.4svh),34px)/1 var(--disp);letter-spacing:.62em;color:var(--ink);text-shadow:0 2px 12px #000c;text-transform:uppercase}
.title .logo{font-size:clamp(76px,min(27vw,21svh),184px);filter:drop-shadow(0 6px 22px #000b)}
.title .logo::before{transform:translateX(-7px)}.title .logo::after{transform:translateX(7px)}
.title .logo i{height:4px;inset:50% -24px auto}
.pick{display:grid;gap:12px;width:min(100%,440px);margin:auto 0 0}
.pick button{display:grid;gap:3px;min-height:78px;padding:12px 40px 12px 20px;border:0;border-radius:4px;color:#fff;text-align:left;align-content:center;background:linear-gradient(105deg,var(--c1),var(--c2) calc(100% - 26px),transparent calc(100% - 25px));filter:drop-shadow(0 6px 14px #0009)}
.pick .one{--c1:#1f69ab;--c2:#174b7d}.pick .all{--c1:#b63c25;--c2:#8a2817}.pick .go{--c1:var(--gold);--c2:var(--gold);color:#1b1011;min-height:60px}
.pick b{font:600 26px/1.15 var(--disp)}.pick span{font:400 17px/1.3 var(--disp)}
.pick p{margin:0;font:500 20px/1.3 var(--disp)}
.fine{margin:16px 0 0;font:400 15px/1.3 var(--disp);color:var(--dim);text-shadow:0 1px 6px #000}
@keyframes drift{to{transform:scale(1.07)}}
@keyframes flare{0%,100%{opacity:.5}42%{opacity:.85}47%{opacity:.45}52%{opacity:1}}
@media(min-aspect-ratio:1/1){.title img{object-position:50% 44.4%}.title::before{top:44.4%}.title{padding-top:calc(4svh + env(safe-area-inset-top,0px))}.pick{grid-template-columns:repeat(3,1fr);width:min(100%,1060px)}.pick .go,.pick p,.pick .call{grid-column:1/-1}.pick p,.pick .live{justify-self:center}}
.pick .pals{--c1:#4a6b52;--c2:#2f4736}
.title>.back{position:absolute;z-index:2;top:calc(8px + env(safe-area-inset-top,0px));right:8px}
.call{display:flex;gap:8px;align-items:stretch}.call .go{flex:1;text-align:left}.call b,.call span{display:block}.call span{font:400 16px/1.3 var(--disp)}
.door .call{margin-bottom:12px}.door>p:first-child{margin-top:22px}.door .small{margin-top:16px}
.callin,.crowd{display:grid;gap:10px}
.callin button{display:flex;justify-content:space-between;align-items:center;gap:12px;text-align:left}.callin small{font:400 16px/1.3 var(--disp);color:var(--dim)}
.crowd button{display:grid;gap:2px;padding:12px 16px;text-align:left}.crowd b{font:600 21px/1.25 var(--disp)}.crowd span{font:400 16px/1.35 var(--disp);color:var(--dim)}.crowd i{font-style:normal;color:var(--gold)}
.did{margin-top:26px;padding-top:14px;border-top:1px solid var(--line)}.did h3{margin:2px 0 8px;font:600 21px/1.25 var(--disp)}.did .lab{margin:0}
.did ul{list-style:none;margin:0;padding:0;display:grid;gap:10px}.did li span{display:block;font:400 16px/1.35 var(--disp);color:var(--dim)}.did li b{font:600 18px/1.35 var(--disp)}.did li small{margin-left:8px;font:400 15px/1.35 var(--disp);color:var(--gold)}
@media(min-aspect-ratio:1/1) and (max-height:520px){.pick button{min-height:60px;padding-block:7px}.pick b{font-size:22px}.pick span{font-size:16px}.fine{margin-top:8px}}
${fs.readFileSync('duo/style.css', 'utf8')}@media(min-width:900px){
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
