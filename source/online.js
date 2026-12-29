/* ---- Online: one seat per phone. The server keeps the game; this page shows it and sends what gets tapped ---- */

if (top !== self) { document.body.textContent = 'Open CLASH on its own page to play.'; throw new Error('Framed'); }      // so no other site can put this page under its own buttons
const QUIET = 45e3, VETO = 5e3;                               // the same waits as on the server
const kept = k => { try { return JSON.parse(localStorage.getItem('clash-' + k)); } catch { return null; } };
const keep = (k, x) => { try { x == null ? localStorage.removeItem('clash-' + k) : localStorage.setItem('clash-' + k, JSON.stringify(x)); } catch {} };
let page = 'home', me = kept('seat'), v = 0, heardAt = 0, asked = 0, sending = false, playing = false, line = null, tuned = false;   // me: which game, which seat, its key and its live line. v: which version of the game is on screen. tuned: live updates are coming in
const codeIn = x => (x.toUpperCase().match(/^[A-Z]{4}$/) || [''])[0]; let link = codeIn(location.hash.slice(1)), host = '';                                      // the game a friend's link points at, and who's in it
let finger = false; const queue = [], wire = new RealtimeClient(API.replace('http', 'ws') + '/realtime/v1', {params: {apikey: KEY}});
Object.assign(data, DECK); mySeat = -1; data.runs = Object.entries(BOOKS).flatMap(([id, b]) => b.chapters.map((_, n) => kept('tale-' + keyOf(id, n)))).filter(Boolean);

async function call(body) {
  let r; try { r = await fetch(API + '/functions/v1/table', {method: 'POST', headers: {apikey: KEY, 'content-type': 'application/json'}, body: JSON.stringify({a: APP, ...body})}); } catch { throw new Error('No connection. Check your internet and try again.'); }
  const j = await r.json().catch(() => ({}));
  if (j.old && Date.now() - (kept('fresh') || 0) > 6e5) { keep('fresh', Date.now()); location.reload(); return new Promise(() => {}); }      // this page is from before an update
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
  try { const r = await call({do: what, on: G && mark(G), ...more, game: me.game, me: me.me, key: me.key}); if (r.g) got(r); note(''); } catch (e) { toast(e.message); look(); } finally { sending = false; app.inert = false; }
}
async function look() {
  if (!me || page !== 'game') return;
  if (look.on) return look.more = true;                        // one at a time, and once more if something else happened meanwhile
  asked = Date.now(); look.on = true;
  try {
    const r = await call({do: 'look', game: me.game, me: me.me, key: me.key, v: G ? v : 0});
    if (r.none || r.out) return forget(r.none ? 'That game is gone.' : 'You were taken off that game.');
    note(''); if (r.wire && r.wire !== me.wire) { me.wire = r.wire; keep('seat', me); listen(); } if (r.g) got(r);
  } catch (e) { note(e.message, true); } finally { look.on = false; if (look.more) { look.more = false; look(); } }
}
// Updates can come twice, late, or while something is still playing out. Each is shown once, in order, with every turn since the last one.
function got(m) { queue.push({...m, at: Date.now() - (m.t ? m.t - m.g.at : 0)}); if (!playing) run(); }
async function run() {
  playing = true;
  while (queue.length) {
    for (let k = 0; finger && k < 20; k++) await pause(50);   // never swap the screen out from under a tap
    const m = queue.shift(), old = G?.step, field = document.querySelector('.arena');
    if (!me || m.v <= v) continue;
    const missed = m.g.turns.filter(x => x.n > (G?.count ?? 0));
    if (G?.B && field && !document.hidden && missed[0]?.n === G.count + 1) for (const x of missed) await show(x.from, x, x.t, x.out);
    if (!me) break;                                           // left while it played
    if (G?.want && mark(G) === mark(m.g)) m.g.want = G.want;   // a trade someone is still putting together
    if (!G || mark(G) !== mark(m.g)) chosen = {code: 'hit'};
    G = m.g; v = m.v; heardAt = m.at; mySeat = G.players.findIndex(p => p.id === me.me);
    if (mySeat < 0) { forget(me.left ? '' : 'You were taken off that game.'); break; }
    $('nudge').hidden = true;
    if (page !== 'game') continue;
    if (sheet) old === G.step ? drawSheet() : $('sheet').close();
    if (old && G.say) toast(G.say);
    if (old !== G.step) scrollTo(0, 0);
    draw(old !== G.step);
    if (G.step === 'battle' && old === 'map') { await land(); sound('start', .1); } else if (G.step === 'battle' && old && missed.length && G.B.now != null && may(G.B.units[G.B.now].p)) sound('turn', .2);
    if (G.step === 'done' && old === 'battle') { board_(); if (G.won.length) { sound(G.won.includes(mySeat) ? 'win' : 'lose'); crown(); } }
  }
  playing = false;
}
// The live line only ever says that something happened. What happened comes from asking the server, with this seat's key.
function listen() {
  line?.unsubscribe(); line = null; tuned = false; if (!me?.wire) return;
  const ch = line = wire.channel('clash:' + me.wire, {config: {private: true}});
  ch.on('broadcast', {event: 'moved'}, m => { if (ch === line && m.payload.v > v) look(); }).subscribe(s => { if (ch !== line) return; tuned = s === 'SUBSCRIBED'; if (tuned) look(); });
}
function sit(r) {                                             // takes a seat, new or from last time
  me = {game: r.game, me: r.me, key: r.key, wire: r.wire}; keep('seat', me); history.replaceState(null, '', '#' + me.game);
  G = null; v = 0; page = 'game'; tale = null; link = ''; toast(''); listen(); if (r.g) got(r); else draw(true);
}
function forget(text) {
  me = null; keep('seat', null); G = null; v = 0; mySeat = -1; line?.unsubscribe(); line = null; if (page !== 'story') { history.replaceState(null, '', '#multiplayer'); route(); } if (text) toast(text);
}
let boardIn = false;
async function board_() {
  try { data.games = (await call({do: 'board'})).board.map(r => ({step: 'done', players: r.names.map(name => ({name})), won: r.won, updated: Date.parse(r.played_at)})); boardIn = true; if ($('board')) $('board').innerHTML = winners(); else if (page === 'game' && !playing) draw(); } catch {}
}
// Others get a few seconds to veto the pick before this one. If they do, this one is off.
function hold(go) {
  const left = G.last && G.players.some((p, i) => i !== mySeat && !together(G, i, G.last.p) && p.veto && !p.away) ? VETO + 300 - (Date.now() - heardAt) : 0, was = mark(G), b = $('s-go');
  if (left <= 0) return go();
  if (b) { b.disabled = true; b.textContent = 'Giving them a second to veto'; } else toast('Giving them a second to veto.');
  setTimeout(() => { if (G && mark(G) === was) go(); else if ($('sheet').open) $('sheet').close(); }, left);
}

/* The campaign. One person on their own phone: nothing goes to the server, and the save stays in this browser */
function touch(t) {
  t.updated = Date.now(); data.runs = [...data.runs.filter(x => x.id !== t.id), structuredClone(t)]; keep('tale-' + t.id, t);
  const ok = kept('tale-' + t.id)?.updated === t.updated; note(ok ? 'Saved' : 'Not saving'); if (!ok && !touch.told) { touch.told = true; toast('This browser won’t keep your progress. Leave the page open until you’re done.'); }
}
function go(to) { to ? location.hash = to : history.pushState(null, '', location.pathname); route(); }
function route() {
  at = location.hash.slice(1); const code = codeIn(at), id = at.startsWith('story-') && at.slice(6), read = at.match(/^lore-(.+)-(\d+)$/);
  if (code && code === me?.game) return sit(me);
  toy?.stop?.(); toy = null; quiet(); unheard = ''; tale = id ? structuredClone(data.runs.find(t => t.id === id)) ?? null : null; step = 0; armed = spoils = null;
  if (id && !(tale && nowIn(tale)) || read && !Object.keys(runOf(read[1], +read[2])?.ends || {}).length) return go('story');
  link = code; host = ''; page = inTale() ? 'story' : {multiplayer: 'multi', tiers: 'tiers'}[at] || (code ? 'multi' : 'home'); saved = ''; if ($('sheet').open) $('sheet').close(); scrollTo(0, 0);
  if (tale ? held(boxesFor(nowIn(tale)), route) : read && held([+read[2] + 1 + '-lore'], route)) return;
  if (tale?.B?.over) endFight(); else draw(true);
  if (tale) { carryOn(); if (!tale.B && nowIn(tale).pages) hum(nowIn(tale)); }
  if (page === 'multi') board_();
  if (code) call({do: 'look', game: code}).then(r => { if (link !== code || page !== 'multi') return; if (!r.open) { acts.unlink(); toast(r.none ? 'That game is gone.' : 'You can’t join that one. It already started, or it’s full or locked.'); } else if ($('joinLink')) $('joinLink').textContent = `Join ${host = r.host + '’s game'}`; }).catch(e => toast(e.message));
}
const inTale = () => /^#(story|lore)/.test(location.hash);
const shelfOf = () => `<div class="tabs gtop"><button class="back" id="back" data-do="go" data-to="home" aria-label="Back to the main menu">${ICON.back}</button><strong>Single player</strong></div>${storyHome()}<p class="small" style="text-align:center">You play this one alone. Your progress is saved in this browser.</p>${CREDIT}`;

/* Screens the shared phone doesn't have */
const winners = () => played().length ? boardList() : `<p class="small">${boardIn ? 'Whoever wins shows up here, by name.' : 'Loading…'}</p>`;
const CREDIT = '<p class="small" style="margin-top:28px">Emblems adapted from icons by Lorc, Delapouite and contributors at <a href="https://game-icons.net" target="_blank" rel="noopener">game-icons.net</a>, <a href="https://creativecommons.org/licenses/by/3.0/" target="_blank" rel="noopener">CC BY 3.0</a>.</p>';
const menu = () => {
  const {id, n} = lastPlayed(), b = BOOKS[id], on = data.runs.length;
  return `<section class="title"><picture><source media="(min-aspect-ratio:1/1)" srcset="title-wide.webp"><img src="title.webp" alt=""></picture><h1><small>Marvel</small><span class="logo">CLASH<i></i></span></h1>
${page === 'game' ? `<div class="pick"><p>Getting your game…</p>${noteHTML()}</div>` : `<div class="pick" role="group" aria-label="Main menu">${me ? '<button class="go" id="resume" data-do="resume"><b>Back to your game</b></button>' : ''}
<button class="one" id="toStory" data-do="go" data-to="story"><b>Single player</b><span>${on ? `Chapter ${n + 1}: ${b.chapters[n].name}` : `The story, ${b.chapters.filter(c => c.beats).length} chapters so far`}</span></button>
<button class="all" id="toMulti" data-do="go" data-to="multiplayer"><b>Multiplayer</b><span>Battle your friends, or fight a boss together</span></button></div>`}<p class="fine">Made by a fan. Not connected to Marvel.</p></section>`;
};
const lobby = () => `<div class="tabs gtop"><button class="back" id="back" data-do="go" data-to="home" aria-label="Back to the main menu">${ICON.back}</button><strong>Multiplayer</strong>${noteHTML()}</div><div class="front"><div><div class="spread" aria-hidden="true">${DECK.fighters.filter(c => c.url && c.tag !== 'army').sort((a, b) => TIERS[tierOf(b)][1] - TIERS[tierOf(a)][1]).slice(0, 3).map(c => hero(c, TIERS[tierOf(c)][0], esc(cardOf(c).special))).join('')}</div>
<p style="text-align:center;margin-top:22px">Draft your cards, fight over the items, then battle it out. Every team for itself, or everyone against a boss.</p>
<div class="door">${me ? '<button class="go wide" id="resume" data-do="resume">Back to your game</button>' : ''}<label for="nm">Your name</label><input id="nm" maxlength="24" autocomplete="off" value="${esc($('nm')?.value ?? kept('name') ?? '')}" placeholder="Same one every time, so your wins add up">
${link ? `<button class="go wide" id="joinLink" data-do="join" data-game="${link}">Join ${esc(host) || 'the game'}</button><button class="quiet" data-do="unlink">Start your own instead</button>` : `<button class="${me ? '' : 'go '}wide" id="host" data-do="host">Start a game</button><label for="cd">Got a code from a friend?</label><div class="nm"><input id="cd" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="Four letters" value="${esc($('cd')?.value ?? '')}"><button id="joinCode" data-do="join">Join</button></div>`}</div></div>
<div><h2>Leaderboard</h2><div id="board">${winners()}</div>
<button class="wide" id="toTiers" data-do="go" data-to="tiers">See the cards and power tiers</button>${CREDIT}</div></div>`;
steps.names = () => {
  const n = G.players.length, host = mySeat === 0;
  return `<section class="big" style="padding-top:5vh"><p class="lab">Your code</p><h2 class="code">${esc(me.game)}</h2><p>${G.locked ? 'Locked. Nobody else can join.' : 'Send your friends the link, or read them the code.'}</p></section>${G.locked ? '' : `<button class="${n > 1 ? '' : 'go '}wide" style="margin-top:0" id="share1" data-do="share">${canShare() ? 'Send the link' : 'Copy the link'}</button>`}
<h2>Who’s in (${n} of ${CREW})</h2>${G.players.map((p, i) => `<div class="nm ${SIDE[i]}"><p>${esc(p.name)}${i === mySeat ? '<small>You</small>' : ''}${p.squad ? `<em>${esc(p.squad)}</em>` : ''}</p>${host && i ? `<button class="icon" data-do="cutPlayer" data-p="${i}" aria-label="Remove ${esc(p.name)}">${ICON.cut}</button>` : ''}</div>`).join('')}
<label for="sn${mySeat}">Your team name</label><input id="sn${mySeat}" data-squad="1" maxlength="24" autocomplete="off" value="${esc($('sn' + mySeat)?.value ?? G.players[mySeat].squad ?? '')}" placeholder="${esc(player(mySeat))}’s team">
${host ? `${modes()}<button class="quiet" id="lock" data-do="lock">${G.locked ? 'Unlock, so more people can join' : 'Lock it, so nobody else can join'}</button>` : waitFor(0).replace('</p>', ' to start it</p>')}<button class="quiet" data-do="leave">Leave</button>`;
};
const canShare = () => !!navigator.share && matchMedia('(pointer:coarse)').matches;      // a computer's share window is more trouble than a copied link

function draw(enter) { paint(app, page === 'story' ? tale ? taleView() : at.startsWith('lore-') ? lorePage() : shelfOf() : page === 'tiers' ? tierPage() : page === 'multi' ? lobby() : page === 'home' || !G ? menu() : game()); app.className = enter ? 'enter' : ''; soundtrack(); }
const drawSheet = () => paint($('sheet'), {gear: gearSheet, team: teamSheet, look: lookSheet, mate: mateSheet, foe: foeSheet, who: whoSheet}[sheet.kind]());
function openSheet(s) { sheet = s; drawSheet(); $('sheet').open || $('sheet').showModal(); $('sheet').scrollTop = 0; }

const enter = async (b, body) => {                            // starting or joining, from the front page
  const name = $('nm').value.trim(); if (!name) { $('nm').focus(); return toast('Type your name first.'); }
  keep('name', name); b.disabled = true;
  try { sit(await call({...body, name, squad: kept('squad') || ''})); } catch (e) { toast(e.message); b.disabled = false; }
};
const acts = {
  ...taleActs,
  go(d) { go({home: '', cards: 'multiplayer'}[d.to] ?? d.to); },
  close() { $('sheet').close(); },
  retry() { look(); },
  host(d, b) { enter(b, {do: 'new'}); },
  join(d, b) { const game = d.game || $('cd').value.trim(); if (game.length < 4) { $('cd').focus(); return toast('The code is four letters.'); } enter(b, {do: 'join', game}); },
  unlink() { link = ''; at = 'multiplayer'; history.replaceState(null, '', '#' + at); draw(); },
  resume() { sit(me); },
  async share() {
    const url = location.origin + location.pathname + '#' + me.game;
    try { if (canShare()) return await navigator.share({title: 'Marvel Clash', text: `${player(mySeat)} wants to fight. The code is ${me.game}.`, url}); await navigator.clipboard.writeText(url); toast('Link copied. Paste it to your friends.'); }
    catch (e) { if (e.name !== 'AbortError') toast(url); }
  },
  async leave() { if (!await ask('Leave this game?', 'Leave')) return; me.left = true; send('cut', {id: me.me}).then(() => me && forget()); },
  cutPlayer(d) { send('cut', {id: G.players[d.p].id}); },
  lock() { send('lock'); },
  rollFormat(d) { send(G.step === 'names' ? 'start' : 'reroll', {raid: !!d.raid}); },
  toDice() { send('dice'); },
  async rollDie(d) {
    playing = true; send('roll');                             // the answer waits until the die stops
    for (let k = 0; k < 9 && $('die' + d.p); k++) { $('die' + d.p).innerHTML = dieFace(1 + Math.floor(Math.random() * 20)); await pause(45 + k * 10); }
    run();
  },
  toDraft() { send('draft'); },
  look(d) { openSheet({kind: d.item ? 'gear' : 'look', id: d.id, prev: sheet}); },
  team(d) { if (!playing) openSheet({kind: 'team', p: +d.p}); },
  peek(d) { if (!playing) openSheet({kind: 'look', id: d.id}); },
  take(d) { hold(() => send('take', {id: d.id}).then(() => $('sheet').close())); },
  takeItem(d) { hold(() => send('item', {id: d.id}).then(() => $('sheet').close())); },
  veto() { send('veto'); },
  random: tapAny,
  want: pickWant,
  offer() { const {give, get, p} = G.want; hold(() => send('offer', {give, to: p, get})); },
  answer(d) { send('answer', {yes: !!d.yes}); },
  noTrade() { hold(() => send('pass')); },
  vote(d) { hold(() => send('vote', {id: d.id})); },
  move(d) { chosen = {code: d.code, item: d.item}; draw(); },
  hush(d, b) { flipSound(b); },
  strike(d) { if (!playing) send('strike', {code: chosen.code, item: chosen.item, t: d.i == null ? null : +d.i}); },
  nudge() { send('nudge'); },
  rematch() { send('again'); },
  async quitGame() { if (await ask('Ask to call this game off? It stops once more than half of you want to, and it won’t count.', 'Ask them')) send('again'); },
  back() { sheet?.prev ? openSheet(sheet.prev) : $('sheet').close(); },
  endReveal() { $('reveal').close(); },
};
noSlips();
document.addEventListener('click', e => { const b = e.target.closest('[data-do]'); wake(); soundtrack(); if (b) acts[b.dataset.do](b.dataset, b); });
document.addEventListener('keydown', e => { if (e.key !== 'Enter') return; if (e.target.matches('#cd')) $('joinCode').click(); else if (e.target.matches('#nm')) ($('joinLink') || $('cd')?.value && $('joinCode') || $('host')).click(); else if (e.target.dataset.squad) e.target.blur(); });
document.addEventListener('change', e => { if (!e.target.dataset.squad) return; const squad = e.target.value.trim(); keep('squad', squad); if (squad !== G?.players[mySeat]?.squad) send('name', {squad}); });
$('sheet').addEventListener('cancel', e => { e.preventDefault(); acts.back(); });      // the phone's own back gesture does what the arrow does
$('sheet').addEventListener('close', () => { sheet = null; if (page === 'story') draw(); });
$('reveal').addEventListener('close', e => { e.target.innerHTML = ''; });
document.addEventListener('visibilitychange', () => { if (document.hidden) { quiet(); ears?.suspend(); } else { if (ears) wake(); look(); } });
addEventListener('online', look);
addEventListener('hashchange', () => { if (page !== 'game' && location.hash.slice(1) !== at) route(); });      // the phone's back gesture
addEventListener('pointerdown', () => finger = true); for (const t of ['pointerup', 'pointercancel']) addEventListener(t, () => finger = false);
setInterval(() => {
  const w = page === 'game' && G && !playing ? waiting(G) : [], slow = w.length && !w.includes(mySeat) && Date.now() - heardAt > QUIET ? w.filter(i => !G.players[i].away) : [];
  if ($('nudge').hidden === !!slow.length) { $('nudge').hidden = !slow.length; if (slow.length) $('nudge').innerHTML = `<p>${esc(slow.map(player).join(' and '))} went quiet.</p><button data-do="nudge">Play for them</button>`; }
  if (!document.hidden && Date.now() - asked > (tuned ? 12000 : 6000)) look();                                                   // in case a live update never arrived
}, 1000);

route();
