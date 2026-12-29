// Friends. A profile is a name, a code to hand out, and what somebody picked in the story. Its key stays on the phone, and only a hash of it is kept here.
// Only people who have each other's code see anything, and "code" is all there is to find somebody by.
import {Nope, hash, clean, letters, SLOW} from './table.js';
const need = (ok, text) => { if (!ok) throw new Nope(text); };
export const PALS = 30, FRESH = 40 * 6e4, HERE = 2 * 6e4;      // the most friends, how long an invite is good for, and how long somebody still counts as here
const word = x => typeof x === 'string' && /^[\w-]{1,20}$/.test(x), codeOf = x => typeof x === 'string' && /^[A-Za-z]{6}$/.test(x) ? x.toUpperCase() : '';
// What somebody picked, chapter by chapter. Only the short names of choices get through. The page turns the ones it knows into words, and leaves out the rest.
export function storyOf(s) {
  if (!s || typeof s !== 'object' || Array.isArray(s)) return {};
  return Object.fromEntries(Object.entries(s).filter(([k, c]) => /^[1-9]\d?$/.test(k) && c && typeof c === 'object').slice(0, 24).map(([k, c]) => [k, {first: word(c.first) ? c.first : '', truth: c.truth === true, picks: c.picks && typeof c.picks === 'object' ? Object.fromEntries(Object.entries(c.picks).filter(([a, b]) => word(a) && word(b)).slice(0, 12)) : {}}]));
}
const mine = async (b, db) => {                                // whose phone this is. A wrong key counts as a guess
  const code = codeOf(b.code), p = code ? await db.person(code) : null, ok = p && typeof b.pkey === 'string' && b.pkey.length < 80 && p.lock === await hash(b.pkey);
  need(await db.knock('guess', 20, 10, ok ? 0 : 1), SLOW); return ok ? p : null;
};
const see = async (me, db, now) => ({code: me.code, name: me.name,
  pals: (await db.pals(me.code)).map(p => ({code: p.code, name: p.name, story: p.story, here: now - Date.parse(p.seen) < HERE})),
  invites: (await db.invites(me.code, now - FRESH)).map(i => ({code: i.code, name: i.name, game: i.game}))});

export const DOES = {
  async pal(b, db, now) {                                      // a new profile
    const name = clean(b.name); need(name, 'Type your name first.'); need(await db.knock('pal', 6, 10), SLOW);
    const pkey = crypto.randomUUID(), lock = await hash(pkey);
    for (let i = 0; i < 9; i++) { const me = {code: letters(6), lock, name, story: storyOf(b.story), seen: new Date(now).toISOString()}; if (await db.addPerson(me)) return {...await see(me, db, now), pkey}; }
    throw new Nope('That didn’t go through. Try again.');
  },
  async pals(b, db, now) {                                     // who's there. A new name or new picks come along when there are any, and a story that's waiting for this profile goes back with it until the phone says it had it
    const me = await mine(b, db); if (!me) return {gone: true}; const name = clean(b.name), more = {seen: new Date(now).toISOString(), ...name && {name}, ...b.story && {story: storyOf(b.story)}};
    await db.savePerson(me.code, more); const p = db.parcel(me.code); return {...await see({...me, ...more}, db, now), ...p && b.had !== p.id && {parcel: p}};
  },
  async addPal(b, db, now) {
    const me = await mine(b, db), pal = codeOf(b.pal); if (!me) return {gone: true}; need(pal, 'A friend code is six letters.'); need(pal !== me.code, 'That’s your own code.');
    const p = await db.person(pal); need(await db.knock('guess', 20, 10, p ? 0 : 1), SLOW); need(p, 'Nobody has that code. Check it with them.');
    need((await db.pals(me.code)).length < PALS && (await db.pals(pal)).length < PALS, `${PALS} friends is the most.`); need(await db.link(me.code, pal), 'Nobody has that code. Check it with them.'); return see(me, db, now);
  },
  async dropPal(b, db, now) { const me = await mine(b, db), pal = codeOf(b.pal); if (!me) return {gone: true}; if ((await db.pals(me.code)).some(p => p.code === pal)) await db.unlink(me.code, pal); return see(me, db, now); },      // gone from both lists, and they can't come back on their own
  async invite(b, db) {                                        // only a friend, and only to a game you're sitting in that hasn't started
    const me = await mine(b, db), pal = codeOf(b.pal); if (!me) return {gone: true}; need(await db.knock('invite', 40, 10), SLOW); need((await db.pals(me.code)).some(p => p.code === pal), 'You’re not friends any more.');
    const code = typeof b.game === 'string' && b.game.length === 4 ? b.game.toUpperCase() : '', row = await db.get(code); need(row && typeof b.me === 'string' && typeof b.key === 'string' && b.key.length < 80 && Object.hasOwn(row.keys, b.me) && row.keys[b.me] === await hash(b.key), 'You’re not in that game any more.'); need(row.state.step === 'names' && !row.state.locked, 'That game already started, or it’s locked.');
    await db.invite(pal, me.code, code); return {sent: true};
  },
  async noInvite(b, db, now) { const me = await mine(b, db), pal = codeOf(b.pal); if (!me) return {gone: true}; if (pal) await db.noInvite(me.code, pal); return see(me, db, now); },
  async forgetMe(b, db) { const me = await mine(b, db); if (me) await db.dropPerson(me.code); return {gone: true}; },      // the profile, everybody's link to it, and the invites
};
