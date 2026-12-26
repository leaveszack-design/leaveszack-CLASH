// Thousands of random online games against the server's rules, with people who tap out of turn, go quiet and come back.
import assert from 'node:assert/strict'; import {handle, waiting, WAIT, VETO, Nope} from './fn/table.js'; import {DECK} from './fn/deck.js'; import {targets, charged, canUse, powerOf, MOVES, FORMATS, TEAM, fits} from './fn/rules.js';
export function memory() {                    // the same answers the real tables give
  const rows = new Map(), done = [], copy = structuredClone;
  return {rows, done, async tidy() { return 0; }, async add(code, state, keys) { if (rows.has(code)) return false; rows.set(code, copy({code, state, keys, version: 1})); return true; }, async get(code) { return rows.has(code) ? copy(rows.get(code)) : null; },
    async save(code, v, state, keys) { const r = rows.get(code); if (r?.version !== v) return false; Object.assign(r, copy({state, keys, version: v + 1})); this.told?.(code); return true; }, async drop(code) { rows.delete(code); }, async record(r) { done.push(r); }, async board() { return done; }};
}
if (process.argv[1].endsWith('sim.mjs')) {
  const any = l => l[Math.floor(Math.random() * l.length)], N = +process.argv[2] || 400, seen = {}, steps = {}; let turns = 0, moves = 0, quiet = 0;
  for (let k = 0; k < N; k++) {
    const db = memory(); let now = 1e12; const n = 2 + k % 3, say = async (b, ok = true) => { try { const r = await handle(b, db, now); assert(ok, 'should have been refused: ' + JSON.stringify(b)); return r; } catch (e) { if (ok || !(e instanceof Nope)) throw e; } };
    const a = await say({do: 'new', name: ' Zack '}), who = [a]; for (let i = 1; i < n; i++) who.push(await say({do: 'join', game: a.game.toLowerCase(), name: 'P' + i}));
    await say({do: 'join', game: a.game, name: 'zack'}, false); await say({do: 'start', game: a.game, me: a.me, key: 'nope'}, false);
    const as = (i, b, ok) => say({...b, game: a.game, me: who[i].me, key: who[i].key}, ok), G = () => db.rows.get(a.game).state, act = i => {
      const g = G(), out = {names: () => ({do: 'start'}), format: () => any([{do: 'dice'}, {do: 'dice'}, {do: 'reroll'}]), dice: () => g.order.length ? {do: 'draft'} : {do: 'roll'}, items: () => { const free = DECK.items.filter(x => g.players.some(p => p.team.some(c => canUse(x.id, c))) && !g.players.some(p => p.items.includes(x.id))); return {do: 'item', id: any([...free, {id: ''}]).id}; },
        trade: () => g.offer ? {do: 'answer', yes: any([true, false])} : any([{do: 'pass'}, {do: 'offer', give: any(g.players[i].team), to: (i + 1) % n, get: any(g.players[(i + 1) % n].team)}]), map: () => ({do: 'vote', id: any(g.maps)}),
        battle: () => { const B = g.B, u = B.units[B.now], items = g.players[i].items.filter(x => !B.used.includes(x) && canUse(x, u.id)), item = items.length && Math.random() < .5 ? items[0] : '', code = item ? powerOf(item) : charged(u) ? u.code : 'hit'; return {do: 'strike', code: item ? 'hit' : code, item, t: MOVES[code].aim ? any(targets(B, u, code)).i : null}; }}[g.step]();
      return out; };
    for (let i = 0; i < 900 && G().step !== 'done'; i++) {
      const g = G(), w = waiting(g), p = w.length ? any(w) : any([...who.keys()]); steps[g.step] = (steps[g.step] || 0) + 1; now += VETO + 1; moves++;
      if (g.step === 'draft') {
        const other = [...who.keys()].filter(x => x !== p);
        if (g.last && Math.random() < .15) { const vetoer = other.concat(p).find(x => x !== g.last.p && g.players[x].veto); if (vetoer != null) { await as(vetoer, {do: 'veto'}); continue; } }
        const gone = [...g.players.flatMap(x => x.team), ...g.out], free = DECK.fighters.filter(c => fits(FORMATS[g.format][2][Math.floor(g.pick / n)], c) && !gone.includes(c.id)), wrong = DECK.fighters.find(c => !free.includes(c));
        await as(any(other), {do: 'take', id: any(free).id}, false); if (wrong) await as(p, {do: 'take', id: wrong.id}, false);
        await as(p, {do: 'take', id: any(free).id});
        if (Math.random() < .05 && G().step === 'draft' && who.some((_, x) => x !== p && x !== waiting(G())[0] && G().players[x].veto && !G().players[x].away)) { now -= VETO; await as(waiting(G())[0], {do: 'take', id: any(free).id}, false); now += VETO; }      // too soon after the last pick
        continue;
      }
      if (w.length && Math.random() < .02) { now += WAIT; const q = [...who.keys()].find(x => !w.includes(x)); if (q != null) { await as(q, {do: 'nudge'}); quiet++; assert(G().step === 'done' || !waiting(G()).some(x => G().players[x].away)); if (Math.random() < .5 && G().step !== 'done') { const back = who.findIndex((_, x) => G().players[x].away); if (back >= 0) { await as(back, {do: 'look'}); assert(!G().players[back].away); } } continue; } }
      if (w.length === 1 && n > 1) await as((p + 1) % n, act(p), false);
      await as(p, act(p)); if (G().turns.length) turns += G().turns.length;
    }
    const g = G(); assert.equal(g.step, 'done', 'never finished'); assert.equal(db.done.length, 1); assert(!JSON.stringify(g).includes(who[0].key)); seen[g.format] = (seen[g.format] || 0) + 1;
    await as(1, {do: 'again'}); assert.equal(G().step, 'names'); assert.deepEqual(G().players.map(p => p.team.length), Array(n).fill(0));
  }
  console.log(N, 'games finished,', moves, 'moves,', turns, 'turns,', quiet, 'times someone went quiet. Formats:', seen);
}
