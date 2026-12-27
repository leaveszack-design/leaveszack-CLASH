// The online card game's server. Everything it decides is in table.js; this only connects that to the tables, and turns away what shouldn't get that far.
import {withSupabase} from 'npm:@supabase/server@1.10.0';
import {handle, hash, Nope} from './table.js';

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
