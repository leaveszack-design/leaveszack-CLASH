// How fair is every fight in Keep Up? Both pick at the same time, so each round is a small matrix game. This solves them all, from the end backwards, for two people who never make a mistake.
// node duo/fair.mjs [chapter …]   ->  how often Tony wins, how long it takes, and how often each move's the right one
import {specOf, canDo, round, settle, DUEL, LAST, newDuel, TOY} from './rules.js';
// The value of a matrix game for the row player, and what both should do (simplex on the usual linear program)
function solve(M) {
  const R = M.length, C = M[0].length, lo = Math.min(...M.flat()), sh = lo <= 0 ? 1 - lo : 0, T = [...Array(R)].map((_, i) => [...M[i].map(v => v + sh), ...Array.from({length: R}, (_, j) => +(i === j)), 1]), z = [...Array(C).fill(-1), ...Array(R).fill(0), 0], base = [...Array(R)].map((_, i) => C + i);
  for (let it = 0; it < 200; it++) {
    let c = -1; for (let j = 0; j < C + R; j++) if (z[j] < -1e-11) { c = j; break; } if (c < 0) break;
    let r = -1, best = 1 / 0; for (let i = 0; i < R; i++) if (T[i][c] > 1e-11) { const q = T[i][C + R] / T[i][c]; if (q < best - 1e-13 || Math.abs(q - best) < 1e-13 && base[i] < base[r]) { best = q; r = i; } } if (r < 0) break;
    const d = T[r][c]; T[r] = T[r].map(v => v / d); for (let i = 0; i < R; i++) if (i !== r && T[i][c]) { const f = T[i][c]; T[i] = T[i].map((v, j) => v - f * T[r][j]); } const f = z[c]; z.forEach((v, j) => { z[j] = v - f * T[r][j]; }); base[r] = c;
  }
  const s = z[C + R], col = Array(C).fill(0), row = Array.from({length: R}, (_, i) => z[C + i] / s); base.forEach((b, i) => { if (b < C) col[b] = T[i][C + R] / s; }); return {v: 1 / s - sh, row, col};
}
export function book(k, s = specOf(k), fine = 1e-5) {
  const H = Math.max(...s.hp) + 3, X = {quiet: 3, lights: 3, ride: 2}[s.tw] || 1, N = s.tw === 'car' ? LAST + 1 : 1, V = new Map(), key = (a, b, c, d, x, n) => ((((a * 20 + b) * 5 + c) * 5 + d) * 3 + x) * 12 + n, E = s.top + 1, all = [0, 1, 2, 3, 4];
  const worth = B => { const w = settle(B, s); if (w === 0) return 1; if (w === 1) return 0; return V.get(key(...B.hp, ...B.en, B.x, N > 1 ? Math.min(B.n, N - 1) : 0))?.v ?? .5; };
  const one = (hp, en, x, n) => { const B = {hp, en, n, x}, R = all.filter(m => canDo(B, s, 0, m)), C = all.filter(m => canDo(B, s, 1, m)), g = solve(R.map(r => C.map(c => worth(round(B, s, r, c))))); return {v: g.v, R, C, row: g.row, col: g.col}; };
  for (let n = N - 1; n >= 0; n--) for (let sum = 2; sum <= 2 * H; sum++) for (let a = Math.max(1, sum - H); a <= Math.min(H, sum - 1); a++) {
    const b = sum - a; for (let t = 0, off = 1; t < 60 && off > fine; t++) { off = 0; for (let x = X - 1; x >= 0; x--) for (let c = 0; c < E; c++) for (let d = 0; d < E; d++) { const q = key(a, b, c, d, x, n), g = one([a, b], [c, d], x, n); off = Math.max(off, Math.abs(g.v - (V.get(q)?.v ?? .5))); V.set(q, g); } }
  }
  return {s, at: B => V.get(key(...B.hp, ...B.en, B.x, N > 1 ? Math.min(B.n, N - 1) : 0))};
}
const pickOne = (l, w) => { let r = Math.random(); for (let i = 0; i < l.length; i++) if ((r -= Math.max(0, w[i])) <= 0) return l[i]; return l[l.length - 1]; };
export function match(bk, B, tony, barry, seen) { const {s} = bk; for (let w; ;) { const mt = tony(B, bk), mf = barry(B, bk); if (seen) { seen[0][mt]++; seen[1][mf]++; } const {full} = B; B = {...round(B, s, mt, mf), full}; w = settle(B, s); if (w >= 0) return [w, B.n]; if (B.n > 80) return [Math.random() < .5 ? 0 : 1, B.n]; } }
export const best = p => (B, bk) => { const g = bk.at(B); return p ? pickOne(g.C, g.col) : pickOne(g.R, g.row); }, wild = p => (B, bk) => { const l = [0, 1, 2, 3, 4].filter(m => canDo(B, bk.s, p, m)); return l[Math.random() * l.length | 0]; };
if (process.argv[1]?.endsWith('fair.mjs')) for (const k of process.argv[2] ? process.argv.slice(2) : Object.keys(DUEL)) {
  const bk = book(k), v = (e, u) => (bk.at(newDuel(k, e, u)).v * 100).toFixed(0), N = 4000, run = (t, f) => { let w = 0, n = 0; const seen = [[0, 0, 0, 0, 0], [0, 0, 0, 0, 0]]; for (let i = 0; i < N; i++) { const r = match(bk, newDuel(k), t, f, seen); w += r[0] === 0; n += r[1]; } return [Math.round(w / N * 100), (n / N).toFixed(1), seen.map(l => l.map(x => Math.round(x / l.reduce((a, b) => a + b) * 100)).join(' '))]; };
  const b = run(best(0), best(1)), w = run(wild(0), wild(1));
  console.log(k.padEnd(7), 'perfect', v(-1, 0) + '%', '| won the game', v(0, 0) + '/' + v(1, 0), '| ahead by 3', v(-1, 3), 'behind by 3', v(-1, -3), '| rounds', b[1], '| moves', b[2].join(' / '), '| at random', w[0] + '%', w[1]);
}
