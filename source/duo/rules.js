// Keep Up, the campaign for two: which chapter leads where, the fights, and what a saved game may look like. The server and both phones use this same file, and it has none of the story's words.
// Seats are 0 = Tony and 1 = Barry everywhere in here, whoever's phone it is.
export const SIDES = ['t', 'f'];
// Who won, and what they picked, decides the next chapter. So every pick has its own.
export const NEXT = {
  pie: {n: 1, t: ['world', 'room'], f: ['dad', 'mom']},
  ...Object.fromEntries(['dad', 'mom', 'world', 'room'].map(k => [k, {n: 2, t: ['slow', 'cold'], f: ['want', 'fair']}])),
  ...Object.fromEntries(['want', 'fair', 'slow', 'cold'].map(k => [k, {n: 3, t: ['cable', 'monday'], f: ['lunch', 'nine']}])),
  ...Object.fromEntries(['lunch', 'nine', 'cable', 'monday'].map(k => [k, {n: 4, t: ['tell', 'clock'], f: ['closet', 'ears']}])),
  ...Object.fromEntries(['closet', 'ears', 'tell', 'clock'].map(k => [k, {n: 5}]))
};
export const ENDS = ['flash', 'tony', 'both', 'fdown', 'tdown'];
// The head-to-head game in each chapter. The last one goes straight to the fight.
export const TOY = {pie: 'quick', dad: 'stack', mom: 'still', world: 'run', room: 'tune', want: 'run', fair: 'toss', slow: 'memory', cold: 'still', lunch: 'quick', nine: 'memory', cable: 'tune', monday: 'run'};

// ---- The fight. Both pick one of five at the same time, and then it happens. fair.mjs works out the odds of every one of these
// Tony: zap, shield, charge, beam, net. Barry: jabs, dodge, run-up, bolt, phase
const BASE = {hp: [9, 9], en: [1, 1], top: 4, zap: 2, back: 1, beam: 6, beamC: 2, thru: 3, net: 2, up: 2, jab: 2, bolt: 6, boltC: 2, ph: 2, phB: 2, run: 2, slip: 1};
export const DUEL = {
  pie: {}, dad: {beam: 5, back: 2}, mom: {tw: 'quiet'}, world: {tw: 'water', run: 3, hp: [9, 10]}, room: {bolt: 7, back: 2},
  want: {tw: 'lights'}, fair: {tw: 'ride'}, slow: {run: 1, ph: 3, beam: 5}, cold: {tw: 'ice', hp: [9, 10]},
  lunch: {tw: 'quiet'}, nine: {tw: 'quiet', run: 1, up: 1}, cable: {net: 3, beam: 5}, monday: {tw: 'car'},
  closet: {hp: [11, 11]}, ears: {hp: [11, 11]}, tell: {hp: [11, 11]}, clock: {hp: [11, 11], en: [3, 3]}
};
export const LAST = 10;                                        // how many rounds there are before the car's there
export const specOf = k => ({...BASE, ...DUEL[k]});
export const costOf = (s, p, m) => m === 3 ? [s.beamC, s.boltC][p] : 0;
export const canDo = (B, s, p, m) => Number.isInteger(m) && m >= 0 && m < 5 && B.en[p] >= costOf(s, p, m);
// What one round does: [what Tony loses, what Barry loses, energy for Tony, energy for Barry]
const HIT = s => [
  /* zap    */ [[s.jab, s.zap, 0, 0], [0, 0, 0, s.slip], [0, s.zap, 0, 1], [s.bolt, s.zap, 0, 0], [0, s.zap, 0, 0]],
  /* shield */ [[0, s.back, 1, 0], [0, 0, 0, 0], [0, 0, 0, s.run], [s.thru, 0, 0, 0], [s.ph, 0, 0, 0]],
  /* charge */ [[s.jab, 0, 1, 0], [0, 0, s.up, 0], [0, 0, s.up, s.run], [s.bolt, 0, 1, 0], [1, 0, s.up, 0]],
  /* beam   */ [[s.jab, s.beam, 0, 0], [0, 0, 0, s.slip], [0, s.beam, 0, 1], [s.bolt, s.beam, 0, 0], [s.phB, 0, 0, 0]],
  /* net    */ [[s.jab, 0, 0, 0], [0, s.net, 0, 0], [0, 0, 0, s.run], [0, s.net, 0, 0], [0, 0, 0, 0]]
];
const HITS = new Map(), hitsOf = s => { const k = JSON.stringify(s); return HITS.get(k) || HITS.set(k, HIT(s)).get(k); };
// Pure: the state after both moves, and what there is to show. B = {hp, en, n: rounds so far, x: a number some places count with}
export function round(B, s, mt, mf) {
  let [a, b, c, d] = hitsOf(s)[mt][mf], x = B.x || 0, note = ''; const big = (mt === 3) + (mf === 3);
  if (s.tw === 'quiet' && big && (x += big) >= 3) { a += 2; b += 2; x = 0; note = 'quiet'; }                                     // three loud ones, and everybody's looking
  if (s.tw === 'water' && mf === 2) { b += 1; note = 'water'; }                                                                   // he's running on the spot, and he sinks
  if (s.tw === 'lights') { if (x === 2) { if (mt === 1) a += 1; if (mf === 1) b += 1; if (mt === 1 || mf === 1) note = 'lights'; } x = (x + 1) % 3; }      // every third round there's a searchlight, and it finds whoever's keeping still
  if (s.tw === 'ride') { if (x === 1) { if (a) a += 1; if (b) b += 1; note = 'ride'; } x = 1 - x; }                                 // every second round's the drop: whatever hits, hits harder
  if (s.tw === 'ice' && mf === 1 && mt !== 0 && mt !== 3) { b += 1; note = 'ice'; }                                               // he dodged nothing, and he slipped
  const hp = [B.hp[0] - a, B.hp[1] - b], en = [B.en[0] - costOf(s, 0, mt) + c, B.en[1] - costOf(s, 1, mf) + d].map(e => Math.min(s.top, Math.max(0, e)));
  return {hp, en, n: B.n + 1, x, last: {m: [mt, mf], d: [a, b], note}};
}
// Who's won: 0, 1, or -1 when it isn't over. If they both go down together, they both get up with one.
export function settle(B, s) {
  const [a, b] = B.hp; if (a <= 0 && b <= 0) { B.hp = a === b ? [1, 1] : a > b ? [1, 0] : [0, 1]; return settle(B, s); }
  if (a <= 0) return 1; if (b <= 0) return 0;
  if (s.tw === 'car' && B.n >= LAST) return a === b ? -2 : a > b ? 0 : 1;                                                         // -2: the car's nearly there, and there's one more round
  return -1;
}
// edge: who won the game before it (-1: nobody). up: how many chapters Tony's ahead by. Whoever’s behind has one more to lose.
export function newDuel(k, edge = -1, up = 0) {
  const s = specOf(k), B = {hp: [...s.hp], en: [...s.en], n: 0, x: 0, last: null}; if (edge >= 0) B.en[edge] = Math.min(s.top, B.en[edge] + 1);
  const more = Math.min(1, Math.abs(up)); if (more) B.hp[up > 0 ? 1 : 0] += more; B.full = [...B.hp]; return B;
}

// ---- A saved game. It comes from a phone, so nothing in it is believed until it adds up: every chapter has to follow from the one before it
// ph is how far into the chapter they are: read, toy, more, duel, (stairs), after, and at the very end end and over. edge: who won the game before the fight. won: who won the fight.
export const fresh = side => ({side, node: 'pie', past: [], seen: ['pie'], ends: [], ph: 'read', edge: -1, won: -1, end: ''});
export function saved(x) {
  const side = x && x.side === 'f' ? 'f' : 't', s = fresh(side); if (!x || typeof x !== 'object' || Array.isArray(x)) return s;
  const list = (l, ok, most) => Array.isArray(l) ? [...new Set(l.filter(k => typeof k === 'string' && ok(k)))].slice(0, most) : [], seat = n => n === 0 || n === 1;
  s.seen = [...new Set(['pie', ...list(x.seen, k => Object.hasOwn(NEXT, k), 17)])]; s.ends = list(x.ends, k => ENDS.includes(k), 5);
  const past = Array.isArray(x.past) ? x.past.slice(0, 4) : []; for (const p of past) { const to = p && SIDES.includes(p.w) && seat(p.k) && NEXT[s.node][p.w]?.[p.k]; if (!to) break; s.past.push({w: p.w, k: p.k}); s.node = to; if (!s.seen.includes(to)) s.seen.push(to); }
  if (s.past.length !== past.length) return s;
  const last = NEXT[s.node].n === 5; if (seat(x.edge)) s.edge = x.edge;
  if (x.ph === 'duel' || ['toy', 'more'].includes(x.ph) && TOY[s.node]) s.ph = x.ph; else if (x.ph === 'after' && !last && seat(x.won)) Object.assign(s, {ph: 'after', won: x.won}); else if (['end', 'over'].includes(x.ph) && last && ENDS.includes(x.end)) Object.assign(s, {ph: x.ph, end: x.end});
  return s;
}
// The chapters on the road so far, first to last
export const roadOf = past => past.reduce((l, p) => [...l, NEXT[l.at(-1)][p.w][p.k]], ['pie']);
export const aheadOf = past => past.reduce((n, p) => n + (p.w === 't' ? 1 : -1), 0);      // how many chapters Tony's ahead by
