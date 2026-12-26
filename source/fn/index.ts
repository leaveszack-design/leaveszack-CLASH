// The online card game's server. Everything it decides is in table.js; this only connects that to the two tables.
import {withSupabase} from 'npm:@supabase/server@1.10.0';
import {handle, Nope} from './table.js';

const ok = ({data, error}: any) => { if (error) throw error; return data; };
const store = (sb: any) => ({
  get: async (code: string) => ok(await sb.from('games').select('code, state, keys, version').eq('code', code).maybeSingle()),
  add: async (code: string, state: any, keys: any) => { const {error} = await sb.from('games').insert({code, state, keys}); if (error && error.code !== '23505') throw error; return !error; },
  save: async (code: string, version: number, state: any, keys: any) => ok(await sb.from('games').update({state, keys, version: version + 1, updated_at: new Date().toISOString()}).eq('code', code).eq('version', version).select('version')).length > 0,
  drop: async (code: string) => ok(await sb.from('games').delete().eq('code', code)),
  record: async (r: any) => ok(await sb.from('results').insert(r)),
  board: async () => ok(await sb.from('results').select('names, winner, format, place, best, played_at').order('id', {ascending: false}).limit(500)),
  // Clears out games nobody has touched in three days. Says how many were touched in the last hour.
  tidy: async () => {
    const ago = (h: number) => new Date(Date.now() - h * 36e5).toISOString();
    ok(await sb.from('games').delete().lt('updated_at', ago(72)));
    const {count, error} = await sb.from('games').select('code', {count: 'exact', head: true}).gt('updated_at', ago(1)); if (error) throw error; return count;
  },
});

export default {
  fetch: withSupabase({auth: 'publishable'}, async (req: Request, ctx: any) => {
    try { return Response.json(await handle(await req.json(), store(ctx.supabaseAdmin))); }
    catch (e) {
      if (e instanceof Nope) return Response.json({error: e.message}, {status: 400});
      console.error(e); return Response.json({error: 'Something broke on the server. Try again.'}, {status: 500});
    }
  }),
};
