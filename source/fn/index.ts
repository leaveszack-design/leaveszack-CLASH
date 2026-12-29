// The online card game's server. Everything it decides is in table.js; this only connects that to the tables, and turns away what shouldn't get that far.
import {withSupabase} from 'npm:@supabase/server@1.10.0';
import {handle, hash, Nope} from './table.js';
// shortcut: a story save that gets moved over from the Claude app travels inside the function ({<friend code>: {id, runs}}, never in the repo). Give it a table if anybody but Zack ever needs one.
import parcels from './parcels.js';

const SITE = 'https://leaveszack-design.github.io', cors = {headers: {'Access-Control-Allow-Origin': SITE, 'Access-Control-Allow-Headers': 'apikey, content-type', 'Access-Control-Allow-Methods': 'POST', 'Access-Control-Max-Age': '86400', Vary: 'Origin', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff'}};
const ok = ({data, error}: any) => { if (error) throw error; return data; }, no = (status: number, error: string, more = {}) => Response.json({error, ...more}, {status});
const store = (sb: any, who: string) => ({
  get: async (code: string) => code ? ok(await sb.from('games').select('code, state, keys, version, wire').eq('code', code).maybeSingle()) : null,
  add: async (code: string, state: any, keys: any) => { const {data, error} = await sb.from('games').insert({code, state, keys}).select('wire').maybeSingle(); if (error && error.code !== '23505') throw error; return error ? null : data; },
  save: async (code: string, version: number, state: any, keys: any) => ok(await sb.from('games').update({state, keys, version: version + 1, updated_at: new Date().toISOString()}).eq('code', code).eq('version', version).select('version')).length > 0,
  drop: async (code: string) => ok(await sb.from('games').delete().eq('code', code)),
  record: async (r: any) => ok(await sb.from('results').insert(r)),
  board: async () => ok(await sb.from('results').select('names, won, played_at').order('id', {ascending: false}).limit(500)),
  knock: async (what: string, most: number, mins: number, more = 1) => ok(await sb.rpc('knock', {who, what, most, mins, more})),
  person: async (code: string) => ok(await sb.from('people').select('code, lock, name, story').eq('code', code).maybeSingle()),
  addPerson: async (p: any) => { const {error} = await sb.from('people').insert(p); if (error && error.code !== '23505') throw error; return !error; },
  savePerson: async (code: string, more: any) => ok(await sb.from('people').update(more).eq('code', code)),
  parcel: (code: string) => (parcels as any)[code],
  dropPerson: async (code: string) => ok(await sb.from('people').delete().eq('code', code)),
  pals: async (code: string) => ok(await sb.from('pals').select('person:people!pals_pal_fkey(code, name, story, seen)').eq('who', code).eq('off', false)).map((x: any) => x.person),
  link: async (a: string, b: string) => { if (ok(await sb.from('pals').select('off').eq('who', b).eq('pal', a).maybeSingle())?.off) return false; ok(await sb.from('pals').upsert([{who: a, pal: b, off: false}, {who: b, pal: a, off: false}])); return true; },
  unlink: async (a: string, b: string) => { ok(await sb.from('pals').delete().eq('who', b).eq('pal', a)); ok(await sb.from('pals').upsert({who: a, pal: b, off: true})); for (const [to, from] of [[a, b], [b, a]]) ok(await sb.from('invites').delete().eq('to_code', to).eq('from_code', from)); },
  invites: async (code: string, since: number) => ok(await sb.from('invites').select('game, person:people!invites_from_code_fkey(code, name)').eq('to_code', code).gt('at', new Date(since).toISOString())).map((x: any) => ({code: x.person.code, name: x.person.name, game: x.game})),
  invite: async (to: string, from: string, game: string) => ok(await sb.from('invites').upsert({to_code: to, from_code: from, game, at: new Date().toISOString()})),
  noInvite: async (to: string, from: string) => ok(await sb.from('invites').delete().eq('to_code', to).eq('from_code', from)),
  // Clears out games nobody has touched in three days. Says how many were touched in the last hour.
  tidy: async () => {
    const ago = (h: number) => new Date(Date.now() - h * 36e5).toISOString();
    ok(await sb.from('games').delete().lt('updated_at', ago(72)));
    const {count, error} = await sb.from('games').select('code', {count: 'exact', head: true}).gt('updated_at', ago(1)); if (error) throw error; return count;
  },
});
// Who is asking, as a one-way hash that changes every day: enough to count tries from one address without keeping the address.
const salt = Deno.env.get('SUPABASE_SECRET_KEYS') || Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') || '';
const asker = (req: Request) => hash([salt, new Date().toISOString().slice(0, 10), req.headers.get('cf-connecting-ip') || req.headers.get('x-real-ip') || req.headers.get('x-forwarded-for')?.split(',').at(-1)?.trim() || ''].join('|'));
// shortcut: this count lives in one copy of the server, and Supabase can run several. It stops a runaway page, not a real attack; move it into knock() if that ever matters.
let minute = 0; const lately = new Map<string, number>();
const flood = (who: string) => { const m = Math.floor(Date.now() / 6e4); if (m !== minute) { minute = m; lately.clear(); } const n = (lately.get(who) || 0) + 1; lately.set(who, n); return n > 600; };

export default {
  fetch: withSupabase({auth: 'publishable', cors}, async (req: Request, ctx: any) => {
    try {
      if (req.method !== 'POST' || req.headers.get('origin') !== SITE) return no(403, 'Play at leaveszack-design.github.io/leaveszack-CLASH');
      const who = await asker(req); if (flood(who)) return no(429, 'Too much at once. Wait a minute.');
      const text = +(req.headers.get('content-length') || 0) > 4000 ? '' : await req.text(); if (!text || text.length > 4000) return no(413, 'That’s not a move.');
      let body; try { body = JSON.parse(text); } catch { return no(400, 'That’s not a move.'); }
      return Response.json(await handle(body, store(ctx.supabaseAdmin, who)));
    } catch (e: any) {
      if (e instanceof Nope) return no(400, e.message, (e as any).old ? {old: true} : {});
      console.error(e); return no(500, 'Something broke on the server. Try again.');
    }
  }),
};
