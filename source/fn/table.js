// One online card game, as the server sees it. Phones only say what they want to do; this decides whether it happens.
import {FORMATS, TEAM, MOVES, cardOf, fits, canUse, powerOf, newBattle, takeTurn, targets, charged, standings} from './rules.js';
import {DECK} from './deck.js';

export const WAIT = 45e3, VETO = 5e3;      // how long someone can go quiet before the game plays for them, and how long a pick can be vetoed before the next one
export class Nope extends Error {}         // a no with a reason worth showing on the phone
const need = (ok, text) => { if (!ok) throw new Nope(text); };
const TURN = 'It’s not your turn.', LATE = 'Someone got there first.', SOON = 'Give the others a second to veto.';
const any = l => l[Math.floor(Math.random() * l.length)];
const mixed = l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
const called = id => [...DECK.fighters, ...DECK.items].find(x => x.id === id).name;

const seat = (id, name) => ({id, name, roll: 0, team: [], items: [], veto: true, vote: ''});
const lobby = players => ({step: 'names', players, format: '', order: [], pick: 0, out: [], last: null, trade: 0, offer: null, maps: [], place: '', say: '', turns: [], count: 0});
const whose = g => { const n = g.players.length, r = Math.floor(g.pick / n), j = g.pick % n; return g.order[r % 2 ? n - 1 - j : j]; };   // the order snakes
const pool = g => { const rule = FORMATS[g.format][2][Math.floor(g.pick / g.players.length)], gone = new Set([...g.players.flatMap(p => p.team), ...g.out]); return DECK.fighters.filter(c => fits(rule, c) && !gone.has(c.id)); };
const offered = g => DECK.items.filter(x => g.players.some(p => p.team.some(id => canUse(x.id, id))) && !g.players.some(p => p.items.includes(x.id)));
const open = (g, p, now) => g.last && now - g.at < VETO && g.players.some((x, i) => i !== g.last.p && i !== p && x.veto && !x.away);     // someone other than p, who is up next, can still veto the last pick

// The seats the game is waiting on. When anyone may tap the button, it's waiting on nobody in particular.
export function waiting(g) {
  const all = g.players.map((_, i) => i);
  return {dice: () => all.filter(i => !g.players[i].roll), draft: () => [whose(g)], items: () => [whose(g)], trade: () => [g.offer ? g.offer.to : g.order[g.trade]],
    map: () => all.filter(i => !g.players[i].vote), battle: () => [g.B.units[g.B.now].p]}[g.step]?.() || [];
}
function format(g) {                       // every rule needs a card for each pick, and one more each in case it gets vetoed
  const n = g.players.length;
  g.format = any(Object.keys(FORMATS).filter(k => k !== g.format && FORMATS[k][2].every(r => DECK.fighters.filter(c => fits(r, c)).length >= n * (FORMATS[k][2].filter(y => y === r).length + 1)))); g.step = 'format';
}
function after(g) {                        // a pick is done: whose turn is it, or is this part over?
  const n = g.players.length;
  if (g.step === 'draft' && g.pick < n * TEAM) return;
  if (g.step === 'draft') { g.step = 'items'; if (offered(g).length) return; }
  if (offered(g).length && g.pick < n * (TEAM + 2)) return;
  g.step = 'trade';
}
function onward(g) {                       // the next person's trade, or the map
  g.offer = null; if (++g.trade < g.players.length) return;
  g.maps = mixed(DECK.places).slice(0, 3).map(c => c.id); g.step = 'map';
}
function finish(g) {
  const {left, winner} = standings(g.B, g.players.length), by = [...g.B.units].sort((a, b) => b.dealt - a.dealt);
  Object.assign(g, {step: 'done', left, winner, top: by.slice(0, 3).map(u => ({id: u.id, p: u.p, n: u.dealt})), best: by.find(u => winner == null || u.p === winner).id}); delete g.B;
}

const DO = {
  start(g) { need(g.step === 'names', LATE); need(g.players.length > 1, 'You need at least two people.'); format(g); },
  reroll(g) { need(g.step === 'format', LATE); format(g); },
  dice(g) { need(g.step === 'format', LATE); g.step = 'dice'; },
  roll(g, p) {
    const me = g.players[p]; need(g.step === 'dice' && !me.roll, LATE);
    me.roll = any(Array.from({length: 20}, (_, i) => i + 1).filter(x => !g.players.some(y => y.roll === x)));
    if (g.players.every(x => x.roll)) g.order = g.players.map((_, i) => i).sort((x, y) => g.players[y].roll - g.players[x].roll);
  },
  draft(g) { need(g.step === 'dice' && g.order.length, LATE); g.step = 'draft'; },
  take(g, p, {id}, now) {
    need(g.step === 'draft' && whose(g) === p, TURN); need(!open(g, p, now), SOON); need(pool(g).some(c => c.id === id), 'That card can’t be picked now.');
    g.players[p].team.push(id); g.last = {p, id}; g.pick++; after(g);
  },
  veto(g, p) {
    const l = g.last, me = g.players[p]; need(l && l.p !== p && me.veto && ['draft', 'items'].includes(g.step), 'Too late to veto that one.');
    const t = g.players[l.p]; t.team = t.team.filter(id => id !== l.id); g.out.push(l.id); me.veto = false; g.last = null; g.pick--; g.step = 'draft'; g.say = `${me.name} vetoed ${called(l.id)}.`;
  },
  item(g, p, {id}, now) {
    need(g.step === 'items' && whose(g) === p, TURN); need(!open(g, p, now), SOON);
    if (id) { need(offered(g).some(x => x.id === id), 'That item is taken.'); g.players[p].items.push(id); }
    g.last = null; g.pick++; after(g);
  },
  offer(g, p, {give, to, get}) {
    need(g.step === 'trade' && !g.offer && g.order[g.trade] === p, TURN);
    need(g.players[p].team.includes(give) && to !== p && g.players[to]?.team.includes(get), 'That trade doesn’t work any more.');
    g.offer = {from: p, to, give, get, sent: true};
  },
  answer(g, p, {yes}) {
    const o = g.offer; need(g.step === 'trade' && o?.to === p, TURN);
    const a = g.players[o.from].team, b = g.players[p].team;
    if (yes) { a[a.indexOf(o.give)] = o.get; b[b.indexOf(o.get)] = o.give; }
    g.say = yes ? `${g.players[p].name} took the deal. ${called(o.give)} for ${called(o.get)}.` : `${g.players[p].name} said no deal.`; onward(g);
  },
  pass(g, p) { need(g.step === 'trade' && !g.offer && g.order[g.trade] === p, TURN); onward(g); },
  vote(g, p, {id}) {
    const me = g.players[p]; need(g.step === 'map' && !me.vote && g.maps.includes(id), LATE); me.vote = id;
    if (g.players.some(x => !x.vote)) return;
    const count = m => g.players.filter(x => x.vote === m).length, top = Math.max(...g.maps.map(count));
    Object.assign(g, {place: any(g.maps.filter(m => count(m) === top)), last: null, step: 'battle', B: newBattle(g.players.map(x => x.team.map(c => cardOf(DECK.fighters.find(f => f.id === c)))))});   // a tie is a coin flip
  },
  strike(g, p, {code, t, item}) {
    const B = g.B, u = g.step === 'battle' && B.units[B.now]; need(u && u.p === p, TURN);
    if (item) need(g.players[p].items.includes(item) && !B.used.includes(item) && canUse(item, u.id), 'That item can’t be used here.');
    else need(code === 'hit' || code === u.code && charged(u), 'That move isn’t ready yet.');
    const move = item ? powerOf(item) : code, from = B.now;
    if (MOVES[move].aim) need(targets(B, u, move).some(v => v.i === t), 'They can’t be hit right now.'); else t = null;
    g.turns.push({n: ++g.count, from, code: move, item: item || '', t, out: takeTurn(B, move, t, item || undefined)});
    if (B.over) finish(g);
  },
  // Someone has gone quiet. From here the game plays for them, until their phone is back.
  nudge(g, p, _, now) {
    const w = waiting(g).filter(i => i !== p && !g.players[i].away); need(w.length && now - g.at >= WAIT, 'Give them a little longer.');
    w.forEach(i => g.players[i].away = true); g.say = `${w.map(i => g.players[i].name).join(' and ')} went quiet, so the game plays for them until they’re back.`;
  },
  again(g, p) {                            // everyone back to the lobby, after a game or instead of finishing one
    need(g.step !== 'names', LATE); const say = g.step === 'done' ? '' : `${g.players[p].name} called that game off.`, players = g.players.map(x => seat(x.id, x.name));
    for (const k of Object.keys(g)) delete g[k];
    Object.assign(g, lobby(players), {say});
  },
  cut(g, p, {id}) { need(g.step === 'names', LATE); need(!p || g.players[p].id === id, 'Only whoever is first on the list can do that.'); g.players = g.players.filter(x => x.id !== id); },
};
// What the game does for someone who isn't there.
function idle(g, w) {
  return {dice: () => ({do: 'roll'}), draft: () => ({do: 'take', id: any(pool(g)).id}), items: () => ({do: 'item', id: ''}), trade: () => g.offer ? {do: 'answer', yes: false} : {do: 'pass'}, map: () => ({do: 'vote', id: any(g.maps)}),
    battle: () => ({do: 'strike', code: 'hit', t: targets(g.B, g.B.units[g.B.now], 'hit').sort((a, b) => a.hp - b.hp)[0].i})}[g.step]();
}
export function play(g, p, a, now) {
  need(Object.hasOwn(DO, a.do), 'That’s not a move.');
  g.turns = []; g.say = ''; delete g.players[p].away;
  DO[a.do](g, p, a, now);
  // shortcut: a pick made for someone who's away closes the veto on the pick before it. Matters only if people start vetoing around someone who left.
  for (let w; (w = waiting(g).find(i => g.players[i].away)) != null;) { const m = idle(g, w); DO[m.do](g, w, m, Infinity); }
  g.at = now;
}

const clean = t => String(t ?? '').replace(/\s+/g, ' ').trim().slice(0, 24);
const id6 = () => Math.random().toString(36).slice(2, 8), letters = () => Array.from({length: 4}, () => any([...'BCDFGHJKLMNPQRSTVWXZ'])).join('');   // no vowels, so no words
// One request from a phone: what to do (do), which game, and the seat it says it has (me) with that seat's key. db keeps the games; a save only goes through if nobody else saved first, and then this tries again on top of theirs.
export async function handle(b, db, now = Date.now()) {
  if (b.do === 'board') return {board: await db.board()};
  if (b.do === 'new') {
    const name = clean(b.name), me = id6(), key = crypto.randomUUID(), g = {...lobby([seat(me, name)]), at: now}; need(name, 'Type your name first.');
    need(await db.tidy() < 200, 'Too many games are going right now. Try again in a bit.');
    for (let i = 0; i < 9; i++) { const code = letters(); if (await db.add(code, g, {[me]: key})) return {game: code, me, key, g, v: 1, t: now}; }
  }
  for (let i = 0; i < 9 && b.do !== 'new'; i++) {
    const row = await db.get(String(b.game ?? '').toUpperCase());
    if (!row) { need(b.do === 'look', 'There’s no game with that code.'); return {none: true}; }
    const {state: g, keys, version} = row, p = b.key && keys[b.me] === b.key ? g.players.findIndex(x => x.id === b.me) : -1, step = g.step; let mine = {};
    if (b.do === 'join') {
      const name = clean(b.name); need(name, 'Type your name first.'); need(g.step === 'names', 'That game already started.'); need(g.players.length < 4, 'That game is full.');
      need(!g.players.some(x => x.name.toLowerCase() === name.toLowerCase()), 'Someone in there already has that name.');
      mine = {me: id6(), key: crypto.randomUUID()}; g.players.push(seat(mine.me, name)); keys[mine.me] = mine.key; g.say = ''; g.at = now;
    } else if (b.do === 'look') {
      if (p < 0 || !g.players[p].away) return version === b.v ? {v: version} : {g, v: version, t: now};
      delete g.players[p].away; g.turns = [];              // back from being quiet
    } else { need(p >= 0, 'You’re not in that game any more.'); play(g, p, b, now); }
    if (!g.players.length) { await db.drop(row.code); return {none: true}; }
    if (await db.save(row.code, version, g, keys)) {
      if (g.step === 'done' && step !== 'done') await db.record({names: g.players.map(x => x.name), winner: g.winner, format: g.format, place: g.place, best: g.best});
      return {g, v: version + 1, t: now, game: row.code, ...mine};
    }
  }
  throw new Nope('That didn’t go through. Try again.');
}
