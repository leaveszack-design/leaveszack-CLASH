// The server's code as it gets deployed: one file, minified, with the long lists zipped, since a deploy has to stay under 64 KB. node pack.mjs
import fs from 'node:fs'; import {gzipSync} from 'node:zlib'; import {build} from 'esbuild'; import {parse} from 'acorn'; import {full} from 'acorn-walk'; import {DECK} from './fn/deck.js';
const deck = {name: 'deck', setup: b => b.onLoad({filter: /deck\.js$/}, () => ({contents: `export const DECK = JSON.parse(${JSON.stringify(JSON.stringify(DECK))});`}))};
const r = await build({entryPoints: ['fn/table.js'], bundle: true, minify: true, format: 'esm', charset: 'utf8', target: 'es2022', write: false, plugins: [deck]}); let code = r.outputFiles[0].text;
const long = []; full(parse(code, {ecmaVersion: 'latest', sourceType: 'module'}), n => { const s = n.type === 'Literal' ? n.value : n.type === 'TemplateLiteral' && !n.expressions.length ? n.quasis[0].value.cooked : null; if (typeof s === 'string' && s.length > 800) long.push({s, a: n.start, b: n.end}); });
long.sort((x, y) => y.a - x.a).forEach((x, i) => { code = `${code.slice(0, x.a)}$T[${i}]${code.slice(x.b)}`; });
const zip = gzipSync(JSON.stringify(long.map(x => x.s)), {level: 9}).toString('base64');
fs.writeFileSync('deploy/table.js', `const $T=JSON.parse(await new Response(new Blob([Uint8Array.from(atob("${zip}"),c=>c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream("gzip"))).text());\n${code}`);
fs.copyFileSync('fn/index.ts', 'deploy/index.ts');
const size = ['index.ts', 'table.js'].reduce((n, f) => n + fs.statSync('deploy/' + f).size, 0); console.log('deploy:', size, 'bytes,', long.length, 'lists zipped'); if (size > 65536) throw new Error('too big to deploy');
