/* ---- Online: one seat per phone. The server keeps the game; this page shows it and sends what gets tapped ---- */

const QUIET = 45e3, VETO = 5e3;                               // the same waits as on the server
const kept = k => { try { return JSON.parse(localStorage.getItem('clash-' + k)); } catch { return null; } };
const keep = (k, x) => { try { x == null ? localStorage.removeItem('clash-' + k) : localStorage.setItem('clash-' + k, JSON.stringify(x)); } catch {} };
let page = 'home', me = kept('seat'), v = 0, heard = 0, asked = 0, sending = false, playing = false, line = null;   // me: which game, which seat, and its key. v: which version of the game is on screen
let link = (location.hash.slice(1).toUpperCase().match(/^[A-Z]{4}$/) || [''])[0], host = '';                                      // the game a friend's link points at, and who's in it
let finger = false; const queue = [], wire = new RealtimeClient(API.replace('http', 'ws') + '/realtime/v1', {params: {apikey: KEY}});
Object.assign(data, DECK); mySeat = -1;

async function call(body) {
  let r; try { r = await fetch(API + '/functions/v1/table', {method: 'POST', headers: {apikey: KEY, 'content-type': 'application/json'}, body: JSON.stringify(body)}); } catch { throw new Error('No connection. Check your internet and try again.'); }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error || 'That didn’t work. Try again.');
  return j;
}
function toast(text) {                                         // a popover, so it also shows over an open card
  const t = $('toast'); clearTimeout(toast.t); t.togglePopover(false); t.textContent = text;
  if (text) { t.showPopover(); toast.t = setTimeout(() => t.togglePopover(false), 5000); }
}

// Everything that changes the game goes through here, and the answer is the game as it now stands.
async function send(what, more) {
  if (sending || !me) return;
  sending = true; app.inert = true;
  try { const r = await call({do: what, ...more, ...me}); if (r.g) got(r); note(''); } catch (e) { toast(e.message); look(); } finally { sending = false; app.inert = false; }
}
async function look() {
  if (!me || page !== 'game') return;
  asked = Date.now();
  try { const r = await call({do: 'look', ...me, v: G ? v : 0}); if (r.none) return forget('That game is gone.'); note(''); if (r.g) got(r); }
  catch (e) { note(e.message, true); }
}
// Updates can come twice (the answer and the live one), late, or while something is still playing out. Each is shown once, in order.
function got(m) { queue.push({...m, at: Date.now() - (m.t ? m.t - m.g.at : 0)}); if (!playing) run(); }
async function run() {
  playing = true;
  while (queue.length) {
    for (let k = 0; finger && k < 20; k++) await pause(50);   // never swap the screen out from under a tap
    const m = queue.shift(), old = G?.step, field = document.querySelector('.arena');
    if (!me || m.v <= v) continue;
    if (m.v === v + 1 && G?.B && field && !document.hidden) for (const x of m.g.turns) await show(x.from, x, x.t, x.out);
    if (!me) break;                                           // left while it played
    G = m.g; v = m.v; heard = m.at; chosen = {code: 'hit'}; mySeat = G.players.findIndex(p => p.id === me.me);
    if (mySeat < 0) { forget(me.left ? '' : 'You were taken off that game.'); break; }
    $('nudge').hidden = true;
    if (page !== 'game') continue;
    if (sheet) old === G.step ? drawSheet() : $('sheet').close();
    if (old && G.say) toast(G.say);
    if (old !== G.step) scrollTo(0, 0);
    draw(old !== G.step);
    if (G.step === 'battle' && old) old !== 'battle' ? sound('start', .6) : G.B.now != null && may(G.B.units[G.B.now].p) && sound('turn', .2);
    if (G.step === 'done' && old === 'battle') { board_(); if (G.winner != null) sound(G.winner === mySeat ? 'win' : 'lose'); if (G.winner != null) reveal({kind: 'mvp', ids: [G.best], side: G.winner, word: 'MVP', sub: () => `${player(G.winner)}’s team`, line: `<b>${esc(player(G.winner))} wins</b>`, from: 'g-go'}); }
  }
  playing = false;
}
function listen() {
  line?.unsubscribe(); const ch = line = wire.channel('clash:' + me.game);
  ch.on('broadcast', {event: 'state'}, m => { if (ch === line) got(m.payload); }).subscribe(s => { if (s === 'SUBSCRIBED') look(); });
}
function sit(r) {                                             // takes a seat, new or from last time
  me = {game: r.game, me: r.me, key: r.key}; keep('seat', me); history.replaceState(null, '', '#' + me.game);
  G = null; v = 0; page = 'game'; link = ''; toast(''); listen(); if (r.g) got(r); else draw(true);
}
function forget(text) {
  me = null; keep('seat', null); G = null; v = 0; mySeat = -1; line?.unsubscribe(); line = null; history.replaceState(null, '', location.pathname);
  if ($('sheet').open) $('sheet').close(); page = 'home'; draw(true); if (text) toast(text);
}
async function board_() {
  try { data.games = (await call({do: 'board'})).board.map(r => ({step: 'done', players: r.names.map(name => ({name})), winner: r.winner, updated: Date.parse(r.played_at)})); if ($('board')) $('board').innerHTML = winners(); else if (page === 'game' && !playing) draw(); } catch {}
}
// Others get a few seconds to veto the pick before this one. If they do, this one is off.
function hold(go) {
  const left = G.last && G.players.some((p, i) => i !== G.last.p && i !== mySeat && p.veto && !p.away) ? VETO + 300 - (Date.now() - heard) : 0, was = v, b = $('s-go');
  if (left <= 0) return go();
  if (b) { b.disabled = true; b.textContent = 'Giving them a second to veto'; }
  setTimeout(() => v === was ? go() : $('sheet').close(), left);
}

/* Screens the shared phone doesn't have */
const winners = () => played().length ? boardList() : '<p class="small">Whoever wins shows up here, by name.</p>';
const home = () => `<header class="head"><h1 class="logo">CLASH<i></i></h1>${noteHTML()}</header><div class="spread" aria-hidden="true">${DECK.fighters.filter(c => c.url && c.tag !== 'army').sort((a, b) => TIERS[tierOf(b)][1] - TIERS[tierOf(a)][1]).slice(0, 3).map(c => hero(c, TIERS[tierOf(c)][0], esc(cardOf(c).special))).join('')}</div>
<p style="text-align:center;margin-top:22px">Draft five cards each, fight over the items, then battle it out. Two to four people, everyone on their own phone.</p>
${me ? '<button class="go wide" id="resume" data-do="resume">Back to your game</button>' : ''}<label for="nm">Your name</label><input id="nm" maxlength="24" autocomplete="off" value="${esc($('nm')?.value ?? kept('name') ?? '')}" placeholder="Same one every time, so your wins add up">
${link ? `<button class="go wide" id="joinLink" data-do="join" data-game="${link}">Join ${esc(host) || 'the game'}</button><button class="quiet" data-do="unlink">Start your own instead</button>` : `<button class="${me ? '' : 'go '}wide" id="host" data-do="host">Start a game</button><label for="cd">Got a code from a friend?</label><div class="nm"><input id="cd" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="Four letters" value="${esc($('cd')?.value ?? '')}"><button id="joinCode" data-do="join">Join</button></div>`}
<h2>Leaderboard</h2><div id="board">${winners()}</div>
<button class="wide" id="toTiers" data-do="go" data-to="tiers">See the cards and power tiers</button><p class="small" style="margin-top:28px">Emblems adapted from icons by Lorc, Delapouite and contributors at <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a>, <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>.</p>`;
steps.names = () => `<section class="big" style="padding-top:5vh"><p class="lab">Your code</p><h2 class="code">${esc(me.game)}</h2><p>Send your friends the link, or read them the code.</p></section><button class="${G.players.length > 1 ? '' : 'go '}wide" style="margin-top:0" id="share1" data-do="share">Send the link</button>
<h2>Who’s in (${G.players.length} of 4)</h2>${G.players.map((p, i) => `<div class="nm ${SIDE[i]}"><p>${esc(p.name)}${i === mySeat ? '<small>You</small>' : ''}</p>${mySeat === 0 && i ? `<button class="icon" data-do="cutPlayer" data-p="${i}" aria-label="Remove ${esc(p.name)}">${ICON.cut}</button>` : ''}</div>`).join('')}
<button class="go wide" id="g-go" data-do="rollFormat" ${G.players.length > 1 ? '' : 'disabled'}>${G.players.length > 1 ? 'See what we’re playing' : 'Waiting for someone to join'}</button><button class="quiet" data-do="leave">Leave</button>`;

function draw(enter) { paint(app, page === 'tiers' ? tierPage() : page === 'home' || !G ? home() : game()); app.className = enter ? 'enter' : ''; }
const drawSheet = () => paint($('sheet'), (sheet.kind === 'gear' ? gearSheet : lookSheet)());
function openSheet(s) { sheet = s; drawSheet(); $('sheet').open || $('sheet').showModal(); $('sheet').scrollTop = 0; }

const enter = async (b, body) => {                            // starting or joining, from the front page
  const name = $('nm').value.trim(); if (!name) { $('nm').focus(); return toast('Type your name first.'); }
  keep('name', name); b.disabled = true;
  try { sit(await call({...body, name})); } catch (e) { toast(e.message); b.disabled = false; }
};
const acts = {
  go(d) { page = d.to === 'tiers' ? 'tiers' : 'home'; scrollTo(0, 0); draw(true); if (page === 'home') board_(); },
  retry() { look(); },
  host(d, b) { enter(b, {do: 'new'}); },
  join(d, b) { const game = d.game || $('cd').value.trim(); if (game.length < 4) { $('cd').focus(); return toast('The code is four letters.'); } enter(b, {do: 'join', game}); },
  unlink() { link = ''; history.replaceState(null, '', location.pathname); draw(); },
  resume() { sit(me); },
  async share() {
    const url = location.origin + location.pathname + '#' + me.game;
    try { if (navigator.share) return await navigator.share({title: 'CLASH', text: `${player(mySeat)} wants to fight. The code is ${me.game}.`, url}); await navigator.clipboard.writeText(url); toast('Link copied. Paste it to your friends.'); }
    catch (e) { if (e.name !== 'AbortError') toast(url); }
  },
  async leave() { if (!await ask('Leave this game?', 'Leave')) return; me.left = true; send('cut', {id: me.me}).then(() => me && forget()); },
  cutPlayer(d) { send('cut', {id: G.players[d.p].id}); },
  rollFormat() { send(G.step === 'names' ? 'start' : 'reroll'); },
  toDice() { send('dice'); },
  async rollDie(d) {
    playing = true; send('roll');                             // the answer waits until the die stops
    for (let k = 0; k < 9 && $('die' + d.p); k++) { $('die' + d.p).innerHTML = dieFace(1 + Math.floor(Math.random() * 20)); await pause(45 + k * 10); }
    run();
  },
  toDraft() { send('draft'); },
  look(d) { openSheet({kind: d.item ? 'gear' : 'look', id: d.id}); },
  peek(d) { if (!playing) openSheet({kind: 'look', id: d.id}); },
  take(d) { hold(() => send('take', {id: d.id}).then(() => $('sheet').close())); },
  takeItem(d) { hold(() => send('item', {id: d.id}).then(() => $('sheet').close())); },
  veto() { send('veto'); },
  random: tapAny,
  want(d) { G.want = {...G.want, [d.k]: d.id, ...d.p && {p: +d.p}}; draw(); },
  offer() { send('offer', {give: G.want.give, to: G.want.p, get: G.want.get}); },
  answer(d) { send('answer', {yes: !!d.yes}); },
  noTrade() { send('pass'); },
  vote(d) { send('vote', {id: d.id}); },
  move(d) { chosen = {code: d.code, item: d.item}; draw(); },
  hush(d, b) { flipSound(b); },
  strike(d) { if (!playing) send('strike', {code: chosen.code, item: chosen.item, t: d.i == null ? null : +d.i}); },
  nudge() { send('nudge'); },
  rematch() { send('again'); },
  async quitGame() { if (await ask('Call this game off for everyone? It won’t count.', 'Call it off')) send('again'); },
  back() { $('sheet').close(); },
  endReveal() { $('reveal').close(); },
};
document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); wake(); if (b) acts[b.dataset.do](b.dataset, b); });
document.addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.matches('#cd')) $('joinCode').click(); });
$('sheet').addEventListener('close', () => { sheet = null; });
$('reveal').addEventListener('close', e => { e.target.innerHTML = ''; });
document.addEventListener('visibilitychange', () => { if (!document.hidden) look(); });
addEventListener('online', look);
addEventListener('pointerdown', () => finger = true); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => finger = false);
setInterval(() => {
  const w = page === 'game' && G && !playing ? waiting(G) : [], slow = w.length && !w.includes(mySeat) && Date.now() - heard > QUIET ? w.filter(i => !G.players[i].away) : [];
  if ($('nudge').hidden === !!slow.length) { $('nudge').hidden = !slow.length; if (slow.length) $('nudge').innerHTML = `<p>${esc(slow.map(player).join(' and '))} went quiet.</p><button data-do="nudge">Play for them</button>`; }
  if (!document.hidden && Date.now() - asked > 8000) look();                                                                    // in case a live update never arrived
}, 1000);

if (me && (!link || link === me.game)) sit(me); else {
  draw(true); board_();
  if (link) call({do: 'look', game: link}).then(r => { if (page !== 'home') return; if (r.none || r.g.step !== 'names') { link = ''; toast(r.none ? 'That game is gone.' : 'That game already started.'); draw(); } else if ($('joinLink')) $('joinLink').textContent = `Join ${host = r.g.players[0].name + '’s game'}`; }).catch(e => toast(e.message));
}
