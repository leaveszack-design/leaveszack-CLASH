// Keep Up on the server: one story on two phones. It knows where the two of them are and who's ready, and it has none of the story's words.
// What somebody picked stays in here until the other one has picked, too: see() takes it out of what a phone gets back.
import {Nope} from '../fn/table.js';
import {TOY, NEXT, SIDES, specOf, canDo, round, settle, newDuel, saved, roadOf, aheadOf} from './rules.js';
const need = (ok, text) => { if (!ok) throw new Nope(text); }, LATE = 'That’s over already.', HOST = 'Only whoever started the game can do that.', TWICE = 'You’ve picked already.';
export const PAIR = 2;
// Seats are 0 = Tony and 1 = Barry. Whoever started the game has the side they picked, and whoever joins gets the other one.
export const sideOf = (g, p) => (g.duo.side === 't') === (p === 0) ? 0 : 1;
const turn = (d, ph, more) => Object.assign(d, {ph, ok: [0, 0], far: [0, 0], sc: [null, null], pk: [null, null]}, more), fight = d => turn(d, 'duel', {stop: 0, B: newDuel(d.node, d.edge, aheadOf(d.past))});
export const begin = x => ({...turn(saved(x), 'read'), ph: saved(x).ph, from: null});
const over = (d, end) => turn(d, 'end', {end, ends: [...new Set([...d.ends, end])]});
// Both of them are done here. What's next?
function onward(d) {
  const last = NEXT[d.node].n === 5;
  if (d.ph === 'read') last ? fight(d) : turn(d, 'toy', {edge: -1, seed: crypto.getRandomValues(new Uint32Array(1))[0]}); else if (d.ph === 'more') fight(d); else if (d.ph === 'end') turn(d, 'over');
  else if (d.ph === 'after') { const w = SIDES[d.won], past = [...d.past, {w, k: d.pk[d.won]}], node = roadOf(past).at(-1); turn(d, 'read', {past, node, edge: -1, won: -1, seen: [...new Set([...d.seen, node])]}); }
}
const DO = {
  side(g, d, p) { need(g.step === 'names', LATE); need(!p, HOST); d.side = d.side === 't' ? 'f' : 't'; },
  from(g, d, p, me, {i}) { need(g.step === 'names', LATE); need(!p, HOST); need(i === null || Number.isInteger(i) && i >= 0 && i <= d.past.length, 'There’s no chapter like that.'); d.from = i; },
  go(g, d, p) {
    need(g.step === 'names', LATE); need(!p, HOST); need(g.players.length === PAIR, 'It takes two people.'); need(d.from !== null || d.ph !== 'over', 'Pick a chapter first.');
    if (d.from !== null) { const past = d.past.slice(0, d.from); turn(d, 'read', {past, node: roadOf(past).at(-1), edge: -1, won: -1, end: '', B: null, from: null}); } else d.ph === 'duel' ? fight(d) : turn(d, d.ph, d.ph === 'toy' && {seed: crypto.getRandomValues(new Uint32Array(1))[0]});
    g.step = 'duo';
  },
  lobby(g, d, p) { need(g.step === 'duo', LATE); need(!p || d.ph === 'over', HOST); g.step = 'names'; if (d.ph === 'stairs') d.ph = 'duel'; },
  ready(g, d, p, me) { need(g.step === 'duo' && (['read', 'toy', 'more', 'end'].includes(d.ph) || d.ph === 'after' && me !== d.won), LATE); d.ok[me] = 1; if (d.ph !== 'toy' && d.ok.every(Boolean)) onward(d); },      // the game starts on both phones once both of them have said so
  far(g, d, p, me, {n}) { need(g.step === 'duo' && d.ph === 'toy' && d.sc[me] === null, LATE); need(Number.isInteger(n) && n >= 0 && n <= 100, 'That’s not a move.'); d.far[me] = n; },
  // shortcut: a phone says what it scored, and nobody checks. Fine between two friends; replay the game on the server if it's ever for strangers.
  score(g, d, p, me, {n}) {
    need(g.step === 'duo' && d.ph === 'toy' && d.sc[me] === null, LATE); need(Number.isInteger(n) && n >= 0 && n <= 1e6, 'That’s not a score.'); d.sc[me] = n; d.far[me] = 100;
    const [a, b] = d.sc; if (a !== null && b !== null) turn(d, 'more', {edge: a === b ? -1 : a > b ? 0 : 1, got: [a, b]});
  },
  pick(g, d, p, me, {m}) {
    need(g.step === 'duo' && d.ph === 'duel', LATE); need(d.pk[me] === null, TWICE); const s = specOf(d.node); need(canDo(d.B, s, me, m), 'You can’t do that one yet.'); d.pk[me] = m; if (d.pk.includes(null)) return;
    const full = d.B.full, B = d.B = {...round(d.B, s, ...d.pk), full}, last = NEXT[d.node].n === 5; d.pk = [null, null];
    if (last && !d.stop && (B.n >= 4 || B.hp.some((h, i) => h * 2 <= full[i]))) { B.hp = B.hp.map(h => Math.max(1, h)); turn(d, 'stairs', {stop: 1}); return; }      // there's somebody on the stairs, and nobody goes down before they've seen him
    const w = settle(B, s); if (w < 0) return; if (last) over(d, w ? 'flash' : 'tony'); else turn(d, 'after', {won: w});
  },
  down(g, d, p, me, {yes}) {
    need(g.step === 'duo' && d.ph === 'stairs', LATE); need(d.pk[me] === null, TWICE); need(typeof yes === 'boolean', 'That’s not a move.'); d.pk[me] = yes ? 1 : 0; if (d.pk.includes(null)) return;
    const [t, f] = d.pk; if (t || f) return over(d, t && f ? 'both' : t ? 'tdown' : 'fdown'); turn(d, 'duel', {stop: 2});
  },
  next(g, d, p, me, {k}) { need(g.step === 'duo' && d.ph === 'after', LATE); need(me === d.won, 'They won, so they get to pick.'); need(d.pk[me] === null, TWICE); need(k === 0 || k === 1, 'That’s not a move.'); d.pk[me] = k; d.ok[me] = 1; if (d.ok.every(Boolean)) onward(d); }
};
export const knows = k => typeof k === 'string' && Object.hasOwn(DO, k);
export function play2(g, p, a, now) { DO[a.do](g, g.duo, p, sideOf(g, p), a); g.at = now; }
// Where it is, so that a move that was meant for a moment that's over doesn't count
export const mark2 = ({step, duo: d}) => [step, d.node, d.ph, d.B?.n ?? 0].join('.');
// What one phone gets to know
export function see(g, p) { const me = p < 0 ? -1 : sideOf(g, p), d = g.duo; return {...g, duo: {...d, pk: d.pk.map((x, i) => i === me ? x : null), in: d.pk.map(x => x !== null)}}; }
