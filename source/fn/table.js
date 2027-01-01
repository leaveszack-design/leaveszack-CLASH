// One online card game, as the server sees it. Phones only say what they want to do; this decides whether it happens.
import {FORMATS, WAYS, MOVES, MOST, bossOf, upOf, together, picks, kinds, unpick, trade, fair, freely, rollFirst, trades, openDraft, enough, draftable, fits, canUse, powerOf, newBattle, takeTurn, targets, charged, chances, duosNow, wrath, standings} from './rules.js';
import {DECK} from './deck.js';
import {DOES} from './friends.js';
import {PAIR, begin, knows, play2, mark2, see} from '../duo/room.js';

export const APP = 10;                     // goes up when an open page from before an update couldn't play with this one. Those get told to refresh
export const CREW = 6;                     // the most people in a game
export const WAIT = 45e3, VETO = 5e3;      // how long someone can go quiet before the game plays for them, and how long a pick can be vetoed before the next one
export class Nope extends Error {}         // a no with a reason worth showing on the phone
const need = (ok, text) => { if (!ok) throw new Nope(text); };
const TURN = 'It’s not your turn.', LATE = 'Someone got there first.', SOON = 'Give the others a second to veto.', HOST = 'Only whoever is first on the list can do that.';
export const SLOW = 'That’s a lot of tries. Wait a few minutes.';
// Every coin flip on the server comes from the same source as its keys, so nobody can work out the next one.
const dice = n => crypto.getRandomValues(new Uint32Array(1))[0] % n;
const any = l => l[dice(l.length)];
const CARDS = draftable(DECK.fighters), CARD = new Map(DECK.fighters.map(c => [c.id, c])), called = id => [...DECK.fighters, ...DECK.items].find(x => x.id === id).name, all = ids => new Intl.ListFormat('en').format(ids.map(called));

const seat = (id, name, squad) => ({id, name, squad, roll: 0, team: [], items: [], veto: true, vote: ''});
const lobby = players => ({step: 'names', players, raid: false, locked: false, format: '', order: [], pick: 0, out: [], last: null, trade: 0, offer: null, place: '', say: '', turns: [], count: 0, off: []});
const up = g => picks(g)[g.pick];          // whose pick it is, and what it has to be
const taken = g => new Set([...g.players.flatMap(p => [...p.team, ...p.items]), ...g.out]);
const pool = g => { const {rule} = up(g), gone = taken(g); return (freely(g) ? DECK.fighters : CARDS).filter(c => fits(rule, c) && !gone.has(c.id)); };      // when anybody goes, that's other versions of people, too
const offered = g => { const gone = taken(g); return DECK.items.filter(x => !gone.has(x.id) && g.players.some(p => p.team.some(id => canUse(x.id, id)))); };
const open = (g, p, now) => g.last && now - g.at < VETO && g.players.some((x, i) => i !== p && !together(g, i, g.last.p) && x.veto && !x.away);     // someone other than p, who is up next, can still veto the last pick
// Where the game is. A phone sends this along with a move, so one meant for a turn that's over (a double tap, a slow connection, a copy of an old request) never counts for the next one.
export const mark = g => g.duo ? mark2(g) : [g.step, g.pick, g.trade, g.count].join('.');

// The seats the game is waiting on. When anyone may tap the button, it's waiting on nobody in particular.
export function waiting(g) {
  const every = g.players.map((_, i) => i);
  return {dice: () => every.filter(i => !g.players[i].roll), draft: () => [up(g).p], items: () => [up(g).p], trade: () => [g.offer ? g.offer.to : g.order[g.trade]],
    map: () => every.filter(i => !g.players[i].vote), battle: () => [g.B.units[g.B.now].p]}[g.step]?.() || [];
}
const maps = g => Object.assign(g, {offer: null, step: 'map'});
// A pick is done: whose turn is it, or is this part over? Nobody trades with a boss.
function after(g) {
  const x = up(g);
  if (x && x.rule !== 'item') g.step = 'draft'; else if (x && offered(g).length) g.step = 'items'; else if (trades(g)) Object.assign(g, {step: 'trade', trade: 0}); else maps(g);
}
function onward(g) { g.offer = g.last = null; if (++g.trade === g.players.length) maps(g); }      // the next person's trade, or the map
function finish(g) {
  const {left, won} = standings(g.B, g.players.length), by = [...g.B.units].sort((a, b) => b.dealt - a.dealt), best = by.find(u => !won.length || won.includes(u.p));
  Object.assign(g, {step: 'done', left, won, top: by.slice(0, 3).map(u => ({id: u.id, p: u.p, n: u.dealt})), best: best.id, star: best.p}); delete g.B;
}

const DO = {
  start(g, p, {raid}) {
    need(g.step === 'names', LATE); need(!p, HOST); g.raid = raid === true;
    need(g.players.length > (g.raid ? 2 : 1), g.raid ? 'A boss needs at least two people to fight.' : 'You need at least two people.'); need(g.raid || g.players.length <= MOST, `That’s only for up to ${MOST} people. Fight a boss instead.`); Object.assign(g, {format: kinds(g.players.length, g.raid, CARDS)[0], step: 'format'});
  },
  kind(g, p, {to}) { need(g.step === 'format', LATE); need(kinds(g.players.length, g.raid, CARDS).includes(to), 'You can’t play that one with this many people.'); g.format = to; },
  dice(g) { need(g.step === 'format', LATE); rollFirst(g) ? g.step = 'dice' : openDraft(g); },
  roll(g, p) {
    const me = g.players[p]; need(g.step === 'dice' && !me.roll, LATE);
    me.roll = any(Array.from({length: 20}, (_, i) => i + 1).filter(x => !g.players.some(y => y.roll === x)));
    if (g.players.every(x => x.roll)) g.order = g.players.map((_, i) => i).sort((x, y) => g.players[y].roll - g.players[x].roll);
  },
  draft(g) { need(g.step === 'dice' && g.order.length, LATE); openDraft(g); },
  take(g, p, {id}, now) {
    need(g.step === 'draft' && up(g).p === p, TURN); need(!open(g, p, now), SOON); need(pool(g).some(c => c.id === id), 'That card can’t be picked now.');
    g.players[p].team.push(id); g.last = {p, id}; g.pick++; after(g);
  },
  enough(g, p) { need(g.step === 'draft' && up(g).p === p, TURN); need(freely(g) && g.players[p].team.length, 'Pick somebody first.'); enough(g); after(g); },      // that's everybody on this side
  item(g, p, {id}, now) {
    need(g.step === 'items' && up(g).p === p, TURN); need(!open(g, p, now), SOON); need(!id || offered(g).some(x => x.id === id), 'That item is taken.');
    if (id) g.players[p].items.push(id);
    g.last = id ? {p, id} : null; g.pick++; after(g);
  },
  veto(g, p) {                             // everyone against a boss has one veto between them
    const l = g.last; need(l && g.players[p].veto && !together(g, l.p, p) && ['draft', 'items', 'trade', 'map'].includes(g.step), 'Too late to veto that one.');
    g.players.forEach((x, i) => { if (together(g, i, p)) x.veto = false; x.vote = ''; }); unpick(g); Object.assign(g, {offer: null, say: `${g.players[p].name} vetoed ${called(l.id)}.`}); after(g);
  },
  offer(g, p, {give, to, get}, now) {
    need(g.step === 'trade' && !g.offer && g.order[g.trade] === p, TURN); need(!open(g, p, now), SOON);
    need([give, get].every(l => Array.isArray(l) && l.length < 3) && to !== p && Number.isInteger(to) && g.players[to] && fair(g.players[p], g.players[to], give, get), 'That trade doesn’t work any more.');
    g.offer = {from: p, to, give, get, sent: true}; g.last = null;
  },
  answer(g, p, {yes}) {
    const o = g.offer; need(g.step === 'trade' && o?.to === p, TURN);
    if (yes === true) trade(g.players[o.from], g.players[p], o.give, o.get);
    g.say = yes === true ? `${g.players[p].name} took the deal. ${all(o.give)} for ${all(o.get)}.` : `${g.players[p].name} said no deal.`; onward(g);
  },
  pass(g, p, _, now) { need(g.step === 'trade' && !g.offer && g.order[g.trade] === p, TURN); need(!open(g, p, now), SOON); onward(g); },
  vote(g, p, {id}, now) {                  // any map there is, and you can change your mind until the last one is in
    need(g.step === 'map' && DECK.places.some(c => c.id === id), LATE); need(!open(g, p, now), SOON); g.players[p].vote = id; g.last = null;
    const votes = g.players.map(x => x.vote); if (votes.includes('')) return;
    const count = m => votes.filter(v => v === m).length, top = Math.max(...votes.map(count)), boss = bossOf(g);
    g.place = any(votes.filter(v => count(v) === top));      // a tie is a coin flip
    Object.assign(g, {step: 'battle', B: newBattle(g.players.map(x => x.team.map(c => CARD.get(c))), {raid: boss != null && {p: boss, up: upOf(g)}, place: g.place, find: id => CARD.get(id)})});
  },
  strike(g, p, {code, t, item}) {
    const B = g.B, u = g.step === 'battle' && B.units[B.now], way = !item && Object.hasOwn(WAYS, code); need(u && u.p === p, TURN); const duo = !item && !way && duosNow(B, u).find(d => d.key === code), extra = wrath(u);
    if (item) need(g.players.some((x, i) => together(g, i, p) && x.items.includes(item)) && !B.used.includes(item) && canUse(item, u.id), 'That item can’t be used here.');
    else if (way) need(chances(B, u).includes(code), 'They can’t do that yet.');
    else if (duo) need(!duo.wait, 'They can’t team up on this turn.');
    else need(code === 'hit' || code === u.code && charged(u) || extra && code === extra.code && !extra.left, 'That move isn’t ready yet.');
    const move = item ? powerOf(item) : duo ? duo.code : code, from = B.now, what = item ? move : code;
    if (!way && MOVES[move].aim) need(targets(B, u, move).some(v => v.i === t), 'They can’t be hit right now.'); else t = null;
    g.turns.push({n: ++g.count, from, code: what, item: item || '', t, out: takeTurn(B, what, t, item || undefined)});
    if (B.over) finish(g);
  },
  // Someone has gone quiet. From here the game plays for them, until their phone is back.
  nudge(g, p, _, now) {
    const w = waiting(g).filter(i => i !== p && !g.players[i].away); need(w.length && now - g.at >= WAIT, 'Give them a little longer.');
    w.forEach(i => g.players[i].away = true); g.say = `${w.map(i => g.players[i].name).join(' and ')} went quiet, so the game plays for them until they’re back.`;
  },
  // Everyone back to the lobby: right away after a game, or once more than half of the people who are here want to call one off.
  again(g, p) {
    need(g.step !== 'names', LATE); const me = g.players[p], here = g.players.filter(x => !x.away), off = [...new Set([...g.off || [], me.id])].filter(id => here.some(x => x.id === id));
    if (g.step !== 'done' && off.length * 2 <= here.length) { g.off = off; g.say = `${me.name} wants to call this game off. That’s ${off.length} of ${here.length}, and it takes more than half.`; return; }
    const say = g.step === 'done' ? '' : `${me.name} called that game off.`, players = g.players.map(x => seat(x.id, x.name, x.squad || ''));
    for (const k of Object.keys(g)) delete g[k];
    Object.assign(g, lobby(players), {say});
  },
  cut(g, p, {id}) { need(g.step === 'names', LATE); need(!p || g.players[p].id === id, HOST); g.players = g.players.filter(x => x.id !== id); },
  lock(g, p) { need(g.step === 'names', LATE); need(!p, HOST); g.locked = !g.locked; },
  name(g, p, {squad}) { g.players[p].squad = clean(squad); },
};
const TIMED = ['take', 'enough', 'item', 'offer', 'answer', 'pass', 'strike'];      // these have to be meant for the turn they arrive in
const ASIDE = ['name', 'lock', 'again'];                                  // and these don't restart anyone's clock
// What the game does for someone who isn't there.
function idle(g) {
  return {dice: () => ({do: 'roll'}), draft: () => ({do: 'take', id: any(pool(g)).id}), items: () => ({do: 'item', id: ''}), trade: () => g.offer ? {do: 'answer', yes: false} : {do: 'pass'}, map: () => ({do: 'vote', id: any(DECK.places).id}),
    battle: () => ({do: 'strike', code: 'hit', t: targets(g.B, g.B.units[g.B.now], 'hit').sort((a, b) => a.hp - b.hp)[0].i})}[g.step]();
}
export const roomFor = g => g.duo ? PAIR : CREW, shown = (g, id) => g.duo ? see(g, g.players.findIndex(x => x.id === id)) : g;      // the story for two never tells one phone what the other one picked
export function play(g, p, a, now) {
  if (g.duo) {
    if (a.do === 'cut') { need(g.players.some(x => x.id === a.id), LATE); need(!p || g.players[p].id === a.id, HOST); if (a.id === g.players[0].id) g.players = []; else { g.players.pop(); g.step = 'names'; if (g.duo.ph === 'stairs') g.duo.ph = 'duel'; } g.at = now; return; }      // the story's on the phone of whoever started it, so without them there isn't one
    need(knows(a.do), 'That’s not a move.'); need(a.on === mark(g), 'The story went on before that got there.'); return play2(g, p, a, now);
  }
  need(Object.hasOwn(DO, a.do), 'That’s not a move.'); need(!TIMED.includes(a.do) || a.on === mark(g), 'The game moved on before that got there.');
  const {step} = g; g.say = ''; g.turns = g.turns.slice(-8); delete g.players[p].away;         // a few turns stay on, for a phone that missed one
  DO[a.do](g, p, a, now);
  // shortcut: a pick made for someone who's away closes the veto on the pick before it. Matters only if people start vetoing around someone who left.
  for (let w; (w = waiting(g).find(i => g.players[i].away)) != null;) { const m = idle(g); DO[m.do](g, w, m, Infinity); }
  if (!ASIDE.includes(a.do) || g.step !== step) g.at = now;
}

// Names are plain text: no invisible or backwards characters, no stacks of accents, 24 characters at most.
export const clean = t => typeof t !== 'string' ? '' : [...t.slice(0, 200).normalize('NFC').replace(/[\p{C}\p{Z}\s]+/gu, ' ').replace(/(\p{M}{2})\p{M}+/gu, '$1').trim()].slice(0, 24).join('').trim();
const same = (a, b) => a.normalize('NFKC').toLowerCase() === b.normalize('NFKC').toLowerCase();
const hex = b => [...new Uint8Array(b)].map(x => x.toString(16).padStart(2, '0')).join('');
export const hash = async t => hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)));
const id6 = () => hex(crypto.getRandomValues(new Uint8Array(4)));
export const letters = (n = 4) => Array.from({length: n}, () => any([...'BCDFGHJKLMNPQRSTVWXZ'])).join('');   // no vowels, so no words
// One request from a phone: what to do (do), which game, and the seat it says it has (me) with that seat's key. Only a hash of each key is kept.
// db keeps the games. A save only goes through if nobody else saved first, and then this tries again on top of theirs. db.knock counts tries from one address and says whether there are any left.
export async function handle(b, db, now = Date.now()) {
  need(b && typeof b === 'object' && !Array.isArray(b), 'That’s not a move.');
  if (b.a !== APP) throw Object.assign(new Nope('The game just got an update. Refresh the page to keep playing.'), {old: true});
  if (b.do === 'board') return {board: await db.board()};
  if (typeof b.do === 'string' && Object.hasOwn(DOES, b.do)) return DOES[b.do](b, db, now);
  const fresh = async () => { const me = id6(), key = crypto.randomUUID(); return {me, key, lock: await hash(key)}; };
  if (b.do === 'new') {
    const name = clean(b.name); need(name, 'Type your name first.'); need(await db.knock('new', 8, 10), SLOW); need(await db.tidy() < 200, 'Too many games are going right now. Try again in a bit.');
    const {me, key, lock} = await fresh(), g = {...lobby([seat(me, name, clean(b.squad))]), at: now, ...b.duo && {duo: begin(b.duo)}};
    for (let i = 0; i < 9; i++) { const code = letters(), row = await db.add(code, g, {[me]: lock}); if (row) return {game: code, me, key, wire: row.wire, g: shown(g, me), v: 1, t: now}; }
  }
  const code = typeof b.game === 'string' && b.game.length === 4 ? b.game.toUpperCase() : '', locked = typeof b.key === 'string' && b.key.length < 80 ? await hash(b.key) : '';
  for (let i = 0; i < 9 && b.do !== 'new'; i++) {
    const row = await db.get(code), {state: g, keys = {}, version, wire} = row || {}, p = row && typeof b.me === 'string' && Object.hasOwn(keys, b.me) && keys[b.me] === locked ? g.players.findIndex(x => x.id === b.me) : -1;
    // Anyone without a seat is guessing until proven otherwise. After too many wrong codes, right ones stop working too.
    if (p < 0) need(await db.knock('guess', 20, 10, row ? 0 : 1), SLOW);
    if (!row) { need(b.do === 'look', 'There’s no game with that code.'); return {none: true}; }
    const step = g.step; let mine = {};
    if (b.do === 'join') {
      const name = clean(b.name); need(name, 'Type your name first.'); need(await db.knock('join', 30, 10), SLOW); need(g.step === 'names', 'That game already started.'); need(!g.locked, 'That game is locked.'); need(g.players.length < roomFor(g), 'That game is full.');
      need(!g.players.some(x => same(x.name, name)), 'Someone in there already has that name.');
      const {lock, ...seated} = await fresh(); mine = seated; g.players.push(seat(mine.me, name, clean(b.squad))); keys[mine.me] = lock; g.say = ''; g.at = now;
    } else if (p < 0) { need(b.do === 'look', 'You’re not in that game any more.'); return b.me ? {out: true} : {host: g.players[0].name, open: g.step === 'names' && !g.locked && g.players.length < roomFor(g), ...g.duo && {duo: g.duo.side === 't' ? 'f' : 't'}}; }      // a link says whose game it is, and nothing else about it
    else if (b.do === 'look') {
      if (!g.players[p].away) return version === b.v ? {v: version} : {g: shown(g, b.me), v: version, t: now, wire};
      delete g.players[p].away; g.say = '';                // back from being quiet
    } else play(g, p, b, now);
    if (!g.players.length) { await db.drop(code); return {none: true}; }
    for (const id in keys) if (!g.players.some(x => x.id === id)) delete keys[id];      // a seat someone was taken off stops working
    if (await db.save(code, version, g, keys)) {
      if (g.step === 'done' && step !== 'done') await db.record({names: g.players.map(x => x.name), won: g.won, format: g.format, place: g.place, best: g.best});
      return {g: shown(g, mine.me || b.me), v: version + 1, t: now, game: code, wire, ...mine};
    }
  }
  throw new Nope('That didn’t go through. Try again.');
}
