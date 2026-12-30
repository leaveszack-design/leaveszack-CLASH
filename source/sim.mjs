// Thousands of random online games against the server's rules, of every kind and size, with people who tap out of turn, go quiet and come back.
import assert from 'node:assert/strict'; import {handle, waiting, mark, WAIT, VETO, APP, CREW, Nope} from './fn/table.js'; import {DECK} from './fn/deck.js'; import {targets, charged, chances, canUse, powerOf, MOVES, WAYS, picks, kinds, freely, bossOf, together, draftable, fair, fits, duosNow, wrath} from './fn/rules.js';
function friends() {
  const people = new Map(), pals = new Map(), asked = new Map(), copy = structuredClone, k = (a, b) => a + ' ' + b;
  return {people, pals_: pals, asked, parcels: {}, parcel(c) { return this.parcels[c]; },
    async person(c) { return people.has(c) ? copy(people.get(c)) : null; }, async addPerson(p) { if (people.has(p.code)) return false; people.set(p.code, {seen: new Date(0).toISOString(), ...copy(p)}); return true; }, async savePerson(c, x) { Object.assign(people.get(c), copy(x)); },
    async dropPerson(c) { people.delete(c); for (const m of [pals, asked]) for (const x of [...m.keys()]) if (x.split(' ').includes(c)) m.delete(x); },
    async pals(c) { return [...pals].filter(([x, off]) => x.startsWith(c + ' ') && !off).map(([x]) => copy(people.get(x.slice(7)))); },
    async link(a, b) { if (pals.get(k(b, a))) return false; pals.set(k(a, b), false); pals.set(k(b, a), false); return true; }, async unlink(a, b) { pals.delete(k(b, a)); pals.set(k(a, b), true); asked.delete(k(a, b)); asked.delete(k(b, a)); },
    async invites(c, since) { return [...asked].filter(([x, i]) => x.startsWith(c + ' ') && i.at > since).map(([x, i]) => ({code: x.slice(7), name: people.get(x.slice(7)).name, game: i.game})); }, async invite(to, from, game) { asked.set(k(to, from), {game, at: this.clock?.() ?? Date.now()}); }, async noInvite(to, from) { asked.delete(k(to, from)); }};
}
export function memory() {                    // the same answers the real tables give
  const rows = new Map(), done = [], knocks = new Map(), copy = structuredClone;
  return {rows, done, knocks, async tidy() { return 0; }, async add(code, state, keys) { if (rows.has(code)) return null; const wire = crypto.randomUUID().replaceAll('-', ''); rows.set(code, copy({code, state, keys, wire, version: 1})); return {wire}; }, async get(code) { return rows.has(code) ? copy(rows.get(code)) : null; },
    async save(code, v, state, keys) { const r = rows.get(code); if (r?.version !== v) return false; Object.assign(r, copy({state, keys, version: v + 1})); this.told?.(code); return true; }, async drop(code) { rows.delete(code); }, async record(r) { done.push(r); }, async board() { return done; },
    async knock(what, most, mins, more = 1) { const n = (knocks.get(what) || 0) + more; knocks.set(what, n); return n <= most; }, ...friends()};
}
if (process.argv[1].endsWith('sim.mjs')) {
  const any = l => l[Math.floor(Math.random() * l.length)], N = +process.argv[2] || 400, seen = {}, wins = {boss: 0, crew: 0}, CARDS = draftable(DECK.fighters); let turns = 0, moves = 0, quiet = 0, pairs = 0, ways = 0, vetoes = 0, traded = 0, biggest = 0, stopped = 0;
  for (let k = 0; k < N; k++) {
    const db = memory(); let now = 1e12; const raid = k % 2 === 1, n = raid ? 3 + (k >> 1) % 4 : 2 + (k >> 1) % 3, say = async (b, ok = true) => { db.knocks.clear(); try { const r = await handle({a: APP, ...b}, db, now); assert(ok, 'should have been refused: ' + JSON.stringify(b)); return r; } catch (e) { if (ok || !(e instanceof Nope)) throw e; } };
    const a = await say({do: 'new', name: ' Zack ', squad: ' Street\u202eCats\u200b '}), who = [a]; for (let i = 1; i < n; i++) who.push(await say({do: 'join', game: a.game.toLowerCase(), name: 'P' + i}));
    await say({do: 'join', game: a.game, name: 'zack'}, false); await say({do: 'start', game: a.game, me: a.me, key: 'nope'}, false); assert.deepEqual(await say({do: 'look', game: a.game}), {host: 'Zack', open: n < CREW}); assert.equal(db.rows.get(a.game).state.players[0].squad, 'Street Cats');
    const G = () => db.rows.get(a.game).state, as = (i, b, ok) => say({on: mark(G()), ...b, game: a.game, me: who[i].me, key: who[i].key}, ok), act = i => {
      const g = G(), x = picks.length && g.format ? picks(g)[g.pick] : null, gone = [...g.players.flatMap(x => [...x.team, ...x.items]), ...g.out];
      return {names: () => ({do: 'start', raid}), format: () => any([{do: 'dice'}, {do: 'kind', to: any(kinds(n, raid, CARDS))}]), dice: () => g.order.length ? {do: 'draft'} : {do: 'roll'},
        items: () => { const free = DECK.items.filter(x => !gone.includes(x.id) && g.players.some(p => p.team.some(c => canUse(x.id, c)))); return {do: 'item', id: any([...free, ...free, {id: ''}]).id}; },
        trade: () => { if (g.offer) return {do: 'answer', yes: any([true, false])}; const to = (i + 1) % n, me = g.players[i], you = g.players[to], some = p => [any([...p.team, '']), any([...p.items, ''])].filter(Boolean), give = some(me), get = some(you); return fair(me, you, give, get) ? {do: 'offer', give, to, get} : {do: 'pass'}; }, map: () => ({do: 'vote', id: any(DECK.places).id}),
        battle: () => { const B = g.B, u = B.units[B.now], bag = g.players.flatMap((x, j) => together(g, i, j) ? x.items : []).filter(x => !B.used.includes(x) && canUse(x, u.id)), ch = chances(B, u); if (ch.length && Math.random() < .7) return {do: 'strike', code: any(ch)}; const duo = duosNow(B, u).find(d => !d.wait); if (duo && Math.random() < .8) { return {do: 'strike', code: duo.key, t: any(targets(B, u, duo.code)).i}; } const extra = wrath(u); if (extra && !extra.left) return {do: 'strike', code: extra.code, t: MOVES[extra.code].aim ? any(targets(B, u, extra.code)).i : null}; const item = bag.length && Math.random() < .5 ? bag[0] : '', code = item ? powerOf(item) : charged(u) ? u.code : 'hit'; return {do: 'strike', code: item ? 'hit' : code, item, t: MOVES[code].aim ? any(targets(B, u, code)).i : null}; }}[g.step](); };
    if (n > 4) await as(0, {do: 'start', raid: false}, false); if (n < 3) await as(0, {do: 'start', raid: true}, false); await as(1, {do: 'start', raid}, false); await as(1, {do: 'lock'}, false); await as(0, {do: 'lock'}); await say({do: 'join', game: a.game, name: 'Late'}, false); await as(0, {do: 'lock'});
    for (let i = 0; i < 1200 && G().step !== 'done'; i++) {
      const g = G(), w = waiting(g), p = g.step === 'names' ? 0 : w.length ? any(w) : any([...who.keys()]), others = [...who.keys()].filter(x => x !== p); now += VETO + 1; moves++; biggest = Math.max(biggest, JSON.stringify(g).length);
      if (g.last && Math.random() < .1) { const v = [...who.keys()].find(x => !together(g, x, g.last.p) && g.players[x].veto); if (v != null) { await as(v, {do: 'veto'}); vetoes++; assert(G().out.includes(g.last.id) && (G().pick === g.pick - 1 || g.players.some(x => x.away)) && !G().players[v].veto && (bossOf(g) == null || G().players.every((x, i) => !together(g, i, v) || !x.veto))); assert(['draft', 'items', 'trade', 'map'].includes(G().step)); continue; } }
      if (g.step === 'draft') {
        const {rule} = picks(g)[g.pick], gone = [...g.players.flatMap(x => x.team), ...g.out], all = freely(g), free = (all ? DECK.fighters : CARDS).filter(c => fits(rule, c) && !gone.includes(c.id)), wrong = DECK.fighters.find(c => !free.includes(c));
        if (all) assert(g.players.every(x => !x.veto)); if (!all || !g.players[p].team.length) await as(p, {do: 'enough'}, false); else { await as(any(others), {do: 'enough'}, false); await as(p, {do: 'enough', on: 'draft.0.0.1'}, false); if (Math.random() < .2) { const had = g.players[p].team.length; await as(p, {do: 'enough'}); stopped++; assert(G().players[p].team.length === had && (G().step !== 'draft' || waiting(G())[0] !== p)); continue; } }
        await as(any(others), {do: 'take', id: any(free).id}, false); if (wrong) await as(p, {do: 'take', id: wrong.id}, false); await as(p, {do: 'take', id: any(free).id, on: 'draft.0.0.1'}, false);
        await as(p, {do: 'take', id: any(free).id});
        const q = waiting(G())[0]; if (Math.random() < .05 && G().step === 'draft' && G().players.some((x, i) => i !== q && !together(G(), i, p) && x.veto && !x.away)) { now -= VETO; await as(q, {do: 'take', id: any(free).id}, false); now += VETO; }      // too soon after the last pick
        continue;
      }
      if (g.step === 'format') { for (const to of [raid ? 'free' : 'freeboss', 'nope', '__proto__', '', null, 7]) await as(p, {do: 'kind', to}, false); } else await as(p, {do: 'kind', to: 'free'}, false);
      if (freely(g)) assert(g.step !== 'trade' && (g.step !== 'dice' || raid));
      if (w.length && Math.random() < .02) { now += WAIT; const q = [...who.keys()].find(x => !w.includes(x)); if (q != null) { await as(q, {do: 'nudge'}); quiet++; assert(G().step === 'done' || !waiting(G()).some(x => G().players[x].away)); if (Math.random() < .5 && G().step !== 'done') { const back = who.findIndex((_, x) => G().players[x].away); if (back >= 0) { await as(back, {do: 'look'}); assert(!G().players[back].away); } } continue; } }
      if (w.length === 1 && n > 1 && g.step !== 'map') await as(any(others), act(p), false);      // a map vote can still be changed
      if (Math.random() < .03) { const at = g.at; await as(any(others), {do: 'name', squad: 'Team ' + i}); assert.equal(G().at, at); }
      const b = act(p); traded += b.do === 'offer'; ways += !!WAYS[b.code]; pairs += !!b.code?.includes?.('+'); const was = G().count; await as(p, b); turns += G().count - was; if (was !== G().count) assert(G().turns.length <= 8 + n * 12 && G().turns.at(-1).n === G().count);
    }
    const g = G(); assert.equal(g.step, 'done', 'never finished'); assert.equal(db.done.length, 1); assert(!JSON.stringify([...db.rows.values()]).includes(who[0].key), 'a key was kept'); seen[g.format] = (seen[g.format] || 0) + 1; if (raid && g.won.length) wins[g.won.includes(bossOf(g)) ? 'boss' : 'crew']++;
    await as(1, {do: 'again'}); assert.equal(G().step, 'names'); assert.deepEqual(G().players.map(p => p.team.length), Array(n).fill(0));
  }
  console.log(N, 'games finished,', moves, 'moves,', turns, 'turns,', quiet, 'times someone went quiet,', vetoes, 'vetoes,', traded, 'offers,', ways, 'versions on purpose,', stopped, 'sides that stopped early,', pairs, 'team-ups. Biggest game', biggest, 'characters. Boss games:', wins, seen);
}
