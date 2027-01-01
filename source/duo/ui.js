/* ---- Keep Up: the story for two people, on two phones. The server (duo/room.js) knows where the two of them are. This shows it, and sends what gets tapped ---- */
const KU = (() => {
const {CH, WHO, STAIRS, LAST_PAGES, MOVES, WHAT, TOLD, NOTES, WAITING, CHOOSING} = KUS, {NEXT, ENDS, TOY, specOf, costOf, canDo, saved, roadOf} = KUR;
const NAMES = ['Tony', 'Barry'], ROLE = [['Iron Man', 'The good side', 'You want everything to stay the way it is.'], ['The Flash', 'The bad side', 'You’ve got a really good reason.']], HOW = {
  quick: 'Tap as soon as the light comes on. You get five goes. Too early costs you a whole second.', stack: 'Tap to let go. Whatever’s over the edge falls off. You get twelve goes.', still: 'Hold to walk. Let go before they look.', run: 'Tap on the left or the right to switch lanes. Whatever you hit slows you down, and the sparks help.',
  tune: 'Drag your finger around until your line’s the same as the other line, and hold it there. Five times.', toss: 'Tap once for where, and once for how hard. You’ve got six rings.', memory: 'Watch, and then do the same. It gets one longer every time. You’ve got forty-two seconds.'};
const SHOWN = {quick: n => `${((5000 - n) / 5000).toFixed(2)} s on average`, stack: n => `${(n / 1000).toFixed(1)} high`, still: n => n > 3e4 ? `${((1e5 - n) / 1000).toFixed(1)} s` : 'Didn’t make it', run: n => `${((1e5 - n) / 1000).toFixed(1)} s`, tune: n => n > 45e3 ? `${((1e5 - n) / 1000).toFixed(1)} s` : `${Math.round(n / 9000)} of 5`, toss: n => `${(n / 90).toFixed(0)} points`, memory: n => `${Math.floor(n / 1000)} in a row`};
let L = {key: ''};                                             // what only this phone knows: which line it's on, what's been tapped, and the game that's going
const seat = () => (G.duo.side === 't') === (mySeat === 0) ? 0 : 1, who = s => G.players[(G.duo.side === 't') === (s === 0) ? 0 : 1]?.name || NAMES[s], src = n => `duo/${n}.webp`, mine = (x, s) => x && typeof x === 'object' ? x['tf'[s]] : x;
const pick2 = l => l[Math.floor(Math.random() * l.length)], num = (n, x) => `${n} ${x}${n === 1 ? '' : 's'}`;

// The pages of this part of the chapter, with only the lines that are for this phone
function pagesOf(d, s) {
  const c = CH[d.node], l = {read: c.open, more: c.more, after: c.won?.['tf'[d.won]], stairs: STAIRS.pages, end: LAST_PAGES[d.end]?.pages}[d.ph] || [], my = 'tf'[s];
  return l.filter(p => !p.only || p.only === my).map(p => ({...p, where: mine(p.where, s), say: p.say.filter(q => typeof q === 'string' || !('t' in q || 'f' in q) || my in q)}));
}
const taps = () => pagesOf(G.duo, seat()).flatMap((p, pg) => p.say.map((q, j) => ({p, pg, j, q})));
const lineOf2 = q => { if (typeof q === 'string') return q; const k = Object.keys(q)[0]; return k === 't' || k === 'f' ? q[k] : `<b class="ku-by" style="--c:${WHO[k][1]}">${WHO[k][0]}</b>${q[k]}`; };
const lamps = d => `<ol class="ku-lamps" aria-label="${d.past.length ? d.past.map((p, i) => `Chapter ${i + 1}: ${NAMES['tf'.indexOf(p.w)]} won`).join('. ') : 'Nobody’s won yet'}">${[0, 1, 2, 3, 4].map(i => `<li class="${d.past[i] ? d.past[i].w : i === d.past.length ? 'now' : ''}"></li>`).join('')}</ol>`;
const top2 = (mid = '') => `<header class="ku-top"><button class="back" id="back" data-do="go" data-to="home" aria-label="Back to the main menu. Your place is kept.">${ICON.back}</button>${mid || '<span></span>'}<button class="back" id="hush" data-do="hush" aria-pressed="${!hush}" aria-label="Music and sound">${ICON[hush ? 'mute' : 'sound']}</button></header>`;
const shell = (cls, inner) => `<div class="ku s${seat()} ${cls}" id="ku">${inner}</div>`;

/* Reading */
function reader() {
  const l = taps(), at = l[Math.min(L.i, l.length - 1)], n = l.at(-1).pg + 1;
  return shell('ku-read', `<div class="ku-pics" id="ku-pics"><img src="${src(at.p.pic)}" alt="${esc(at.p.alt)}"></div>${top2(`<ol class="ku-ticks" id="ku-ticks" aria-hidden="true">${Array.from({length: n}, (_, i) => `<li class="${i <= at.pg ? 'on' : ''}"></li>`).join('')}</ol>`)}<p class="ku-where" id="ku-where" ${at.p.where && !at.j ? '' : 'hidden'}>${at.p.where || ''}</p>
<button class="ku-tap" data-do="kuNext" tabindex="-1" aria-hidden="true"></button><div class="ku-lines" aria-live="polite"><p class="ku-line${at.j ? '' : ' first'}" id="ku-line">${lineOf2(at.q)}</p></div><footer><button id="ku-prev" data-do="kuPrev" ${L.i ? '' : 'disabled'}>Back</button><button class="go" id="ku-next" data-do="kuNext">Next</button></footer>`);
}
// From one line to the next one without drawing the whole page again, so the picture stays where it is
function turnTo() {
  const l = taps(), at = l[L.i], box = $('ku-pics'), img = box?.lastElementChild; if (!at || !img) return draw();
  if (!img.src.endsWith(src(at.p.pic))) { const n = new Image(); n.alt = at.p.alt; n.src = src(at.p.pic); n.className = 'in'; box.append(n); setTimeout(() => { while (box.children.length > 1 && box.firstElementChild !== n) box.firstElementChild.remove(); }, 900); document.querySelectorAll('#ku-ticks li').forEach((x, i) => x.classList.toggle('on', i <= at.pg)); if (at.p.noise && !at.j) sound(at.p.noise, .1, .5); }
  const w = $('ku-where'); w.hidden = !(at.p.where && !at.j); w.textContent = at.p.where || ''; const o = $('ku-line'), p = o.cloneNode(); p.className = `ku-line${at.j ? '' : ' first'}`; p.innerHTML = lineOf2(at.q); o.replaceWith(p); $('ku-prev').disabled = !L.i;
}
function title() {
  const d = G.duo, n = NEXT[d.node].n, was = d.past.at(-1), s = seat(), w = was && 'tf'.indexOf(was.w), from = was && roadOf(d.past.slice(0, -1)).at(-1), opt = was && CH[from].ask[was.w].list[was.k].name;
  return shell('ku-title', `<div class="ku-pics dim"><img src="${src(pagesOf({...d, ph: 'read'}, s)[0].pic)}" alt=""></div>${top2()}<div class="ku-mid"><p class="lab">Chapter ${n}</p><h1>${CH[d.node].name}</h1>${was ? `<p>${w === s ? 'You' : esc(who(w))} picked <b>${opt}</b>.</p>` : `<p>You’re <b>${ROLE[s][0].replace(/^T/, 't')}</b>. ${esc(who(1 - s))}’s ${ROLE[1 - s][0].replace(/^T/, 't')}.</p>`}${lamps(d)}</div><footer><button class="go" id="ku-next" data-do="kuNext">Start reading</button></footer>`);
}
function waitPage(text) {
  const d = G.duo, s = seat(), p = pagesOf(d, s).at(-1) || pagesOf({...d, ph: 'read'}, s).at(-1), other = esc(who(1 - s)); L.joke ??= pick2(WAITING['tf'[s]]);
  return shell('ku-wait', `<div class="ku-pics dim"><img src="${src(p.pic)}" alt=""></div>${top2()}<i class="ku-orbit" aria-hidden="true"></i><div class="ku-mid" role="status"><p class="lab">Waiting for ${other}</p><p class="big2">${text || L.joke}</p></div>`);
}
// Where the heads are in these, from the top, in percent
const LOOK2 = {'w-cook': 15, 'n-door': 15, 'e-step': 16, 'r-bits': 23, 'o-still': 26, 'c-bar': 27, 's-jar': 39, 'p-desk': 42, 'g-van': 43};
// Two things to pick from. The first tap only shows which one, and the button does it.
function fork({ask, about, list}, what) {
  const all = list[0].pic; return shell('ku-fork', `<div class="ku-pics dim"><img src="${src(all ? CH[G.duo.node].duel.place : 'd-stairs')}" alt=""></div>${top2()}<div class="ku-ask"><p class="lab">${what === 'next' ? 'You won, so you decide' : 'He won’t know until you’ve both picked'}</p><h1>${ask}</h1><p>${about}</p><div class="ku-opts${all ? '' : ' bare'}" role="group" aria-label="${esc(ask)}">${list.map((o, k) => `<button id="ku-o${k}" data-do="kuLean" data-k="${k}" aria-pressed="${L.lean === k}">${o.pic ? `<img src="${src(o.pic)}" alt="" style="object-position:50% ${LOOK2[o.pic] ?? 31}%">` : ''}<span><b>${o.name}</b><small>${o.say}</small></span></button>`).join('')}</div></div><footer><button class="go" id="ku-do" data-do="kuDecide" data-what="${what}" ${L.lean == null ? 'disabled' : ''}>${L.lean == null ? 'Pick one' : 'That’s it'}</button></footer>`);
}
function over2() {
  const d = G.duo, e = LAST_PAGES[d.end], s = seat(), won = d.past.filter(p => p.w === 'tf'[s]).length;
  return shell('ku-over', `<div class="ku-pics dim"><img src="${src(e.pages.at(-1).pic)}" alt=""></div>${top2()}<div class="ku-mid"><p class="lab">The end</p><h1>${e.name}</h1>${lamps(d)}<p>${won === 2 ? 'You won two chapters each.' : `You won ${num(won, 'chapter')}, and ${esc(who(1 - s))} won ${4 - won}.`}</p><p class="ku-tally"><span><b>${d.ends.length} of ${ENDS.length}</b> endings</span><span><b>${d.seen.length} of ${Object.keys(NEXT).length}</b> chapters</span></p></div><footer><button id="ku-home" data-do="go" data-to="home">Main menu</button><button class="go" id="ku-again" data-do="kuLobby">Play it again</button></footer>`);
}

/* The game before the fight */
function toyPage() {
  const d = G.duo, s = seat(), t = CH[d.node].toy, both = d.ok.every(Boolean); if (d.sc[s] !== null) return shell('ku-wait', `<div class="ku-pics dim"><img src="${src(CH[d.node].duel.place)}" alt=""></div>${top2()}<i class="ku-orbit" aria-hidden="true"></i><div class="ku-mid" role="status"><p class="lab">You’re done</p><p class="big2">${SHOWN[TOY[d.node]](d.sc[s])}</p><p>${esc(who(1 - s))}’s still at it.</p>${bars2(d, s)}</div>`);
  if (both) return shell('ku-toy', `<header class="ku-top"><strong>${t.name}</strong><button class="back" id="hush" data-do="hush" aria-pressed="${!hush}" aria-label="Music and sound">${ICON[hush ? 'mute' : 'sound']}</button></header>${bars2(d, s)}<div class="ku-box" id="ku-box"></div>`);
  return shell('ku-title', `<div class="ku-pics dim"><img src="${src(CH[d.node].duel.place)}" alt=""></div>${top2()}<div class="ku-mid"><p class="lab">You against ${esc(who(1 - s))}</p><h1>${t.name}</h1><p>${t['tf'[s]]}</p><p class="ku-how">${HOW[TOY[d.node]]}</p><p class="small">Whoever wins has a head start in the fight.</p></div><footer><button class="go" id="ku-ready" data-do="kuReady" ${d.ok[s] ? 'disabled' : ''}>${d.ok[s] ? `Waiting for ${esc(who(1 - s))}` : 'I’m ready'}</button></footer>`);
}
const bars2 = (d, s) => `<div class="ku-race" aria-hidden="true">${[s, 1 - s].map(x => `<div class="s${x}"><span>${x === s ? 'You' : esc(who(x))}</span><i><b id="ku-far${x}" style="width:${d.far[x]}%"></b></i></div>`).join('')}</div>`;
function startToy() {
  const d = G.duo, s = seat(), box = $('ku-box'); if (!box || L.toy) return; L.toy = {stop() {}}; let n = 3; const key = L.key;
  const tick = () => { if (!box.isConnected || L.key !== key) return L.toy = null; if (n) { box.innerHTML = `<p class="ku-count">${n--}</p>`; sound('tink', 0, .6); return L.tm = setTimeout(tick, 800); } sound('start', 0, .5);
    L.toy = KUTOYS.start(box, {kind: TOY[d.node], node: d.node, side: s, seed: d.seed, far(x) { const b = $('ku-far' + s); if (b) b.style.width = x + '%'; L.far = x; }, done(x) { L.toy.stop(); L.toy = null; clearInterval(L.beat); send('score', {n: x}); }}); L.toy.rival(d.far[1 - s]);
    L.beat = setInterval(() => { if (L.key !== key || !me) return clearInterval(L.beat); if (L.far !== L.told && L.far < 100) { L.told = L.far; call({do: 'far', on: mark(G), n: L.far, game: me.game, me: me.me, key: me.key}).then(r => r.g && got(r)).catch(() => {}); } }, 2200); };
  tick();
}
function gotPage() {
  const d = G.duo, s = seat(), t = CH[d.node].toy, w = d.edge, kind = TOY[d.node];
  return shell('ku-title', `<div class="ku-pics dim"><img src="${src(CH[d.node].duel.place)}" alt=""></div>${top2()}<div class="ku-mid"><p class="lab">${t.name}</p><h1>${w < 0 ? 'Nobody won' : w === s ? 'You won' : `${esc(who(w))} won`}</h1><p>${w < 0 ? 'It’s a tie. Neither of you gets anything.' : w === s ? t.won['tf'[s]] : t.lost['tf'[s]]}</p><dl class="ku-got">${[s, 1 - s].map(x => `<div class="s${x}"><dt>${x === s ? 'You' : esc(who(x))}</dt><dd>${SHOWN[kind](d.got[x])}</dd></div>`).join('')}</dl></div><footer><button class="go" id="ku-next" data-do="kuNext">Keep reading</button></footer>`);
}

/* The fight: both of them pick one of five in secret, and then it all happens at once. You're always on the left */
const moveName = (k, s, m) => (MOVES[k] || MOVES[''])[s][m], MORE = ['Power', 'Speed'];
function whatOf(s, m, sp) { const n = [[sp.zap, '', sp.up, sp.beam, sp.net], [sp.jab, '', sp.run, sp.bolt, sp.ph]][s][m], c = costOf(sp, s, m); return WHAT[s][m].replace('{n}', n).replace('{c}', c); }
function fight2() {
  const d = G.duo, s = seat(), sp = specOf(d.node), B = L.view || d.B, c = CH[d.node], my = d.pk[s], busy = L.busy, wait = my !== null, man = x => `<div class="ku-man s${x}"><p><b>${x === s ? 'You' : esc(who(x))}</b><span id="ku-hp${x}">${Math.max(0, B.hp[x])}</span></p><i class="ku-hp"><b id="ku-bar${x}" style="width:${Math.max(0, B.hp[x]) / B.full[x] * 100}%"></b></i><p class="ku-pips" aria-label="${MORE[x]} ${B.en[x]} of ${sp.top}"><em>${MORE[x]}</em>${Array.from({length: sp.top}, (_, i) => `<i class="${i < B.en[x] ? 'on' : ''}"></i>`).join('')}</p></div>`;
  const left = sp.tw === 'car' ? `<p class="ku-note">${Math.max(0, 10 - B.n) ? `The car’s here in ${num(Math.max(0, 10 - B.n), 'round')}` : 'The car’s here'}</p>` : '';
  return shell('ku-fight', `<div class="ku-pics dim"><img src="${src(c.duel.place)}" alt=""></div>${top2(`<strong>${c.duel.name}</strong>`)}<div class="ku-men">${man(s)}${man(1 - s)}</div><canvas id="ku-stage" aria-hidden="true"></canvas><div class="ku-told" id="ku-told" role="status">${told(d, s, B, busy, wait)}</div>${left}
<div class="ku-moves" role="group" aria-label="Your moves">${[0, 1, 2, 3, 4].map(m => { const on = canDo(B, sp, s, m), cost = costOf(sp, s, m); return `<button id="ku-m${m}" data-do="kuMove" data-m="${m}" class="${my === m ? 'mine' : ''}${m === 3 ? ' big3' : ''}" ${busy || wait || !on ? 'disabled' : ''}><b>${moveName(d.node, s, m)}</b><small>${on || busy ? whatOf(s, m, sp) : `Needs ${cost} ${MORE[s].toLowerCase()}`}</small></button>`; }).join('')}</div>`);
}
const told = (d, s, B, busy, wait) => busy ? `<b>${L.said || ''}</b>` : wait ? `<b>${moveName(d.node, s, d.pk[s])}</b>Waiting for ${esc(who(1 - s))}` : d.in[1 - s] ? `<b>${esc(who(1 - s))}’s picked</b>What do you do?` : L.said ? `<b>${L.said}</b>${L.also || 'What do you do?'}` : `<b>${d.stop === 2 ? STAIRS.still : mine(CH[d.node].duel, s)}</b>${d.stop === 2 ? '' : CH[d.node].duel.tip || ''}`;
const SPR = {}, spr = n => { const i = SPR[n] ??= Object.assign(new Image(), {src: src(n)}); return i.complete && i.naturalWidth ? i : null; };
const {lerp, lim, disc, line, poly, hoop, glow, puffs, bits} = TOYS.kit13, {clock, sheetFor} = TOYS.kit, GLO = KUTOYS.GLO;
function stage() {
  const cv = $('ku-stage'); if (!cv || L.cv === cv) return; L.cv = cv; L.clk?.stop(); const c = cv.getContext('2d'), S = {bits: [], t: 0}, s = seat(); let [W, H, z] = sheetFor(null, cv);
  const clk = L.clk = clock(d => {
    if (!cv.isConnected) return clk.stop(); S.t += d; const R = L.show; if (R) R.t += d; const r = cv.getBoundingClientRect(); if (Math.abs(r.width - W) > 1 || Math.abs(r.height - H) > 1) [W, H, z] = sheetFor(null, cv);
    const sh = R && R.t > .72 && R.t < 1.05 ? (1.05 - R.t) * 26 : 0; c.setTransform(z, 0, 0, z, Math.sin(S.t * 90) * sh, Math.cos(S.t * 71) * sh * .6); c.clearRect(-30, -30, W + 60, H + 60); const gy = H * .95, h = Math.min(H * .92, W * .74), X = x => W * (x === s ? .23 : .77), dir = x => x === s ? 1 : -1;
    for (const x of [1 - s, s]) man2(c, x, X(x), gy, h, dir(x), S, R, W, H); if (R) blows(c, R, S, X, gy, h, dir, W, H); bits(c, S, d, 160);
  });
}
// How far along something is, from a to b seconds
const part = (R, a, b) => lim((R.t - a) / (b - a), 0, 1), hump = k => Math.sin(k * Math.PI);
function man2(c, x, X, y, h, dir, S, R, W, H) {
  const m = R?.m[x], hurt = R && R.d[x] > 0 && R.t > .72 ? Math.max(0, 1 - (R.t - .72) * 1.8) : 0; let dx = -dir * hurt * h * .1, a = 1, lean = -dir * hurt * .16, pose = 'i', ghost = 0;
  if (R && x === 1) { if (m === 0) { dx += dir * (W * .54 - h * .42) * (part(R, .18, .36) - part(R, .9, 1.15)); ghost = R.t < 1.2 ? 1 : 0; pose = R.t > .3 && R.t < .95 ? 'a' : 'i'; } if (m === 1) { dx -= dir * h * .34 * hump(part(R, .2, 1.05)); lean -= dir * .22 * hump(part(R, .2, 1.05)); ghost = 1; } if (m === 2) pose = 'g'; if (m === 3) pose = R.t > .3 && R.t < 1 ? 'a' : 'i'; if (m === 4) { dx += dir * W * .54 * (part(R, .25, .6) - part(R, 1.15, 1.5)); a = .45 + .3 * Math.sin(R.t * 70); ghost = 1; } }
  if (R && x === 0) pose = m === 1 || m === 2 ? 'g' : R.t > .15 && R.t < 1.1 ? 'a' : 'i';
  const img = spr(`s-${'tf'[x]}-${pose}`), bob = Math.sin(S.t * (x ? 3.4 : 2) + x) * h * .008; const one = (q, al) => { c.save(); c.globalAlpha = al; c.translate(X + dx - dir * q * h * .11, y); c.rotate(lean); c.scale(dir, 1); if (img) c.drawImage(img, -h * .5 * img.naturalWidth / img.naturalHeight, -h + bob, h * img.naturalWidth / img.naturalHeight, h); else { c.restore(); c.save(); c.globalAlpha = al; KUTOYS.body(c, X + dx - dir * q * h * .11, y + bob, h * .94, x, {flip: dir, still: 1, lean, arm: pose === 'a' ? 1 : 0}); } c.restore(); };
  c.fillStyle = 'rgba(0,0,0,.4)'; c.beginPath(); c.ellipse(X + dx, y, h * .26, h * .035, 0, 0, 7); c.fill(); if (ghost) for (let q = 4; q > 0; q--) one(q, a * .13 * (5 - q) / 2); one(0, a);
}
function blows(c, R, S, X, y, h, dir, W, H) {
  const [mt, mf] = R.m, [T, F] = [X(0), X(1)], dt = dir(0), df = dir(1), ty = y - h * .62, tip = T + dt * h * .36; c.globalCompositeOperation = 'lighter';
  const w = k => `rgba(${GLO[0]},${k})`, g = k => `rgba(${GLO[1]},${k})`, end = F - dt * h * .1, bolt = (x0, y0, x1, y1, n, j, col, wd) => { const l = [[x0, y0]]; for (let i = 1; i < n; i++) l.push([lerp(x0, x1, i / n) + (Math.random() - .5) * j, lerp(y0, y1, i / n) + (Math.random() - .5) * j]); l.push([x1, y1]); line(c, l, wd * 3, col(.28)); line(c, l, wd, col(1)); line(c, l, wd * .4, 'rgba(255,255,255,1)'); };
  if (mt === 0) { const k = part(R, .4, .7); if (k > 0 && R.t < .95) { const a = 1 - part(R, .72, .95); line(c, [[tip, ty], [lerp(tip, mf === 1 ? end + dt * h : end, k), ty + h * .03]], 15, w(.3 * a)); line(c, [[lerp(tip, end, Math.max(0, k - .5)), ty], [lerp(tip, mf === 1 ? end + dt * h : end, k), ty + h * .03]], 6, w(a)); } if (R.t > .3 && R.t < .8) glow(c, tip, ty, 46, [[0, w(.9)], [1, w(0)]]); }
  if (mt === 1 && R.t < 1.5) { const a = Math.min(1, R.t * 6) * (1 - part(R, 1.2, 1.5)), q = R.d[1] && mf === 0 && R.t > .5 ? .35 : 0; for (let i = 0; i < 3; i++) { c.strokeStyle = w(a * (.75 - i * .2 + q)); c.lineWidth = 5 - i; c.beginPath(); c.ellipse(T + dt * h * .2, y - h * .48, h * (.24 + i * .03), h * (.56 + i * .03), 0, dt > 0 ? -1.35 : Math.PI - 1.35, dt > 0 ? 1.35 : Math.PI + 1.35); c.stroke(); } glow(c, T + dt * h * .36, y - h * .5, h * .45, [[0, w(.3 * a + q)], [1, w(0)]]); }
  if (mt === 2 && R.t < 1.3) { for (let i = 0; i < 16; i++) { const q = (S.t * 1.3 + i / 16) % 1, a = i * 2.4; disc(c, T + Math.cos(a) * h * .6 * (1 - q), ty + Math.sin(a) * h * .5 * (1 - q), 1.5 + 3 * q, w(q * (1 - part(R, 1, 1.3)))); } glow(c, T, ty, h * .5, [[0, w(.55 * hump(part(R, 0, 1.3)))], [1, w(0)]]); }
  if (mt === 3) { if (R.t < .55) glow(c, tip, ty, 30 + 70 * part(R, 0, .5), [[0, w(.95)], [1, w(0)]]); const a = part(R, .5, .58) * (1 - part(R, 1.05, 1.25)); if (a > 0) { const far = mf === 1 || mf === 4 ? (dt > 0 ? W + 40 : -40) : end, j = Math.sin(S.t * 90) * 4; line(c, [[tip, ty], [far, ty]], (62 + j) * a, w(.22)); line(c, [[tip, ty], [far, ty]], (34 + j) * a, w(.6)); line(c, [[tip, ty], [far, ty]], 15 * a, 'rgba(255,255,255,1)'); glow(c, far, ty, 90 * a, [[0, w(.9)], [1, w(0)]]); } }
  c.globalCompositeOperation = 'source-over'; if (mt === 4) { const k = part(R, .2, .62); if (k > 0 && k < 1) { const x = lerp(tip, F, k), v = lerp(ty, y - 12, k) - hump(k) * h * .3; for (let i = 0; i < 6; i++) disc(c, x + Math.cos(i) * 9, v + Math.sin(i * 1.7) * 9, 9, '#f2f6fa'); } if (k === 1) { const a = 1 - part(R, 1.4, 1.8), q = part(R, .62, .8); c.globalAlpha = a; for (let i = 0; i < 15; i++) disc(c, F + Math.cos(i * 2.4) * h * .27 * q * (.4 + (i % 4) * .2), y - 7 - Math.abs(Math.sin(i * 1.3)) * h * (mf === 1 || mf === 3 ? .34 : .08) * q, 9 + (i * 5) % 11, i % 3 ? '#eef3f8' : '#cfdae6'); c.globalAlpha = 1; } } c.globalCompositeOperation = 'lighter';
  if (mf === 0 && R.t > .34 && R.t < .95) { const x = T + dt * h * .16; for (let i = 0; i < 9; i++) { const a = Math.random() * 6.3, r = h * (.1 + Math.random() * .24); line(c, [[x + Math.cos(a) * r * .4, ty + h * .12 + Math.sin(a) * r * .5], [x + Math.cos(a) * r, ty + h * .12 + Math.sin(a) * r]], 3.5, g(.85)); } }
  if (mf === 2 && R.t < 1.35) for (let i = 0; i < 5; i++) { c.strokeStyle = g(.75 * (1 - part(R, 1, 1.35))); c.lineWidth = 3; c.beginPath(); const q = (S.t * 2 + i / 5) % 1; c.ellipse(F, y - h * q * .8, h * (.34 - q * .1), h * .07, 0, S.t * 12 + i, S.t * 12 + i + 4.2); c.stroke(); }
  if (mf === 3 && R.t > .46 && R.t < .92) { const a = 1 - part(R, .72, .92); for (let i = 0; i < 2; i++) bolt(F + df * h * .36, ty, T, ty + h * .1, 9, 46, k => g(k * a), 5); glow(c, T, ty, h * .7, [[0, g(.6 * a)], [1, g(0)]]); }
  if (mf === 4 && R.t > .25 && R.t < .75) for (let i = 0; i < 7; i++) line(c, [[F, y - h * (.1 + i * .12)], [lerp(F, T, part(R, .25, .6)), y - h * (.1 + i * .12)]], 2, g(.5)); c.globalCompositeOperation = 'source-over';
  if (R.t > .72) { if (!R.hit) { R.hit = 1; R.d.forEach((n, x) => { if (n) puffs(S, X(x), y - h * .55, 10 + n * 5, x ? '#ffd870' : '#eef4ff', 120 + n * 30); }); } const q = part(R, .72, 1.9); R.d.forEach((n, x) => { if (!n) return; c.globalAlpha = 1 - part(R, 1.5, 1.9); c.font = `700 ${34 + n * 4}px Oswald, sans-serif`; c.textAlign = 'center'; c.lineWidth = 7; c.strokeStyle = '#160a0a'; const v = y - h * (.92 + .16 * (1 - Math.pow(1 - q, 3))); c.strokeText('−' + n, X(x), v); c.fillStyle = '#ff7a5c'; c.fillText('−' + n, X(x), v); c.globalAlpha = 1; }); }
}
const NOISE = [['repulsor', 'shieldup', 'photon', 'beam', 'goo'], ['flurry', 'zip', 'blur', 'zap', 'bamf']];
// Both of them have picked. What each of them did happens on both phones, at the same time, before anything else changes
async function playRound(d) {
  const B = d.B, [mt, mf] = B.last.m, s = seat(), k = d.node; L.busy = true; L.view = {...B, hp: B.hp.map((h, i) => Math.min(B.full[i], h + B.last.d[i])), en: L.en || B.en}; if (d.ph === 'stairs') L.view.hp = L.hp || L.view.hp; L.said = `${NAMES[0]}: ${moveName(k, 0, mt)}. ${NAMES[1]}: ${moveName(k, 1, mf)}.`; L.also = '';
  const was = G; G = {...G, duo: {...d, ph: 'duel', pk: [null, null], in: [false, false]}}; draw(); G = was; L.show = {m: [mt, mf], d: B.last.d, t: 0}; sound(NOISE[0][mt], .45, .7); sound(NOISE[1][mf], .5, .7); if (B.last.d[s]) sound('punch', .74, .6);
  await pause(document.hidden ? 0 : 740); [0, 1].forEach(x => { const b = $('ku-bar' + x), n = $('ku-hp' + x); if (b) b.style.width = Math.max(0, B.hp[x]) / B.full[x] * 100 + '%'; if (n) n.textContent = Math.max(0, B.hp[x]); });
  const note = B.last.note, more = note && (typeof NOTES[note] === 'object' ? NOTES[note][k] : NOTES[note]); L.said = TOLD[mt][mf]; L.also = more ? `${more} What do you do?` : ''; if ($('ku-told')) $('ku-told').innerHTML = `<b>${L.said}</b>${more || ''}`;
  await pause(document.hidden ? 0 : B.hp.some(h => h <= 0) ? 2300 : 1500); L.show = L.view = null; L.busy = false; L.hp = B.hp; L.en = B.en;
}

/* Getting in */
const sidePick = (s, on, name) => `<div class="ku-seat s${s}${on ? ' on' : ''}"><p class="lab">${ROLE[s][1]}</p><h3>${ROLE[s][0]}</h3><p>${name}</p></div>`;
function lobby2() {
  const d = G.duo, host = mySeat === 0, road = roadOf(d.past), n = G.players.length, at = d.from ?? (d.ph === 'over' ? null : road.length - 1), s = seat(), nm = x => G.players[(d.side === 't') === (x === 0) ? 0 : 1], go = at === null ? 'Pick a chapter first' : d.from === null && (d.past.length || d.ph !== 'read') ? 'Go on' : 'Start';
  return `<div class="ku-in s${s}"><div class="tabs gtop"><button class="back" id="back" data-do="go" data-to="home" aria-label="Back to the main menu">${ICON.back}</button><strong>Keep Up</strong>${noteHTML()}</div><section class="big" style="padding-top:3vh"><p class="lab">Your code</p><h2 class="code">${esc(me.game)}</h2><p>${n < 2 ? 'It takes two. Send your friend the link, or read them the code.' : 'You’re both in.'}</p></section>${n < 2 ? `<button class="go wide" style="margin-top:0" id="share1" data-do="share">${canShare() ? 'Send the link' : 'Copy the link'}</button>${callIn(2)}` : ''}
<div class="ku-seats">${[s, 1 - s].map(x => sidePick(x, nm(x), nm(x) ? esc(nm(x).name) + (x === s ? ' (you)' : '') : 'Nobody yet')).join('')}</div>${host ? '<button class="wide" id="ku-swap" data-do="kuSwap" style="margin-top:10px">Swap sides</button>' : ''}
${host && (d.past.length || d.ph === 'over') ? `<h2>Where do you want to start?</h2><div class="ku-road">${road.map((k, i) => `<button id="ku-r${i}" data-do="kuFrom" data-i="${i}" aria-pressed="${at === i}"><small>Chapter ${i + 1}</small><b>${CH[k].name}</b>${i === road.length - 1 && d.from === null && d.ph !== 'over' ? '<span>Go on where you stopped</span>' : ''}</button>`).join('')}</div>` : at !== null && d.past.length ? `<p class="ku-line2">You’ll start with chapter ${at + 1}: <b>${CH[road[at]].name}</b></p>` : ''}
${host ? `<button class="${n > 1 && at !== null ? 'go ' : ''}wide" id="ku-go" data-do="kuGo" ${n > 1 && at !== null ? '' : 'disabled'}>${n < 2 ? 'Waiting for your friend' : go}</button>` : `<p class="wait2" role="status">Waiting for ${esc(G.players[0].name)} to start it.</p>`}<p class="small">${host ? 'The story’s saved on this phone, so you’re the one who has to start it next time.' : `The story’s saved on ${esc(G.players[0].name)}’s phone.`}</p>${host && n > 1 ? `<button class="quiet" id="ku-cut" data-do="cutPlayer" data-p="1">Take ${esc(G.players[1].name)} out</button>` : ''}<button class="quiet" id="ku-leave" data-do="kuLeave">Leave</button></div>`;
}
const mySave = () => { const k = kept('duo'); return k ? saved(k) : null; };
// The page with the name on it: start one, join one, and how far you've got
function home2(link, host) {
  const k = mySave(), on = k && (k.past.length || k.ph !== 'read' || k.ends.length), side = link?.duo;
  return `<div class="ku-front"><div class="ku-hero"><img src="${src('cover')}" alt=""><button class="back" id="back" data-do="go" data-to="home" aria-label="Back to the main menu">${ICON.back}</button><div><p class="lab">A story for two people</p><h1 class="ku-name">Keep Up</h1></div></div><div class="ku-body">
<p class="ku-lead">${link ? `<b>${host ? esc(host.replace(/’s story$/, '')) : 'Your friend'} wants to play this with you.</b> You’ll be ${side === 'f' ? 'the Flash' : 'Iron Man'}.` : 'Iron Man and the Flash have been best friends for eight years. One of them wants to go back and change one thing. The other one has to stop him.'}</p>
${me ? '<button class="go wide" id="resume" data-do="resume">Back to your game</button>' : ''}<label for="nm">Your name</label><input id="nm" maxlength="24" autocomplete="off" value="${esc($('nm')?.value ?? kept('name') ?? '')}" placeholder="What your friend calls you">
${link ? `<button class="go wide" id="joinLink" data-do="join" data-game="${link.code}">Join ${esc(host) || 'the game'}</button>` : `<button class="${me ? '' : 'go '}wide" id="ku-host" data-do="kuHost">${on ? 'Go on with your story' : 'Start the story'}</button>${on ? `<p class="small" style="text-align:center">${k.ph === 'over' ? 'You finished it.' : `You’re in chapter ${NEXT[k.node].n}: ${CH[k.node].name}.`} You’ve seen ${k.seen.length} of ${Object.keys(NEXT).length} chapters and ${k.ends.length} of ${ENDS.length} endings.</p>` : ''}<label for="cd">Got a code from a friend?</label><div class="nm"><input id="cd" maxlength="4" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="Four letters" value="${esc($('cd')?.value ?? '')}"><button id="joinCode" data-do="join">Join</button></div>`}
<ul class="ku-what"><li>You’re on two phones, and you don’t both see the same thing.</li><li>There’s a game and a fight in every chapter, against each other.</li><li>Whoever wins decides what happens next.</li></ul>${link ? '<button class="quiet" data-do="kuUnlink">Start your own instead</button>' : ''}</div></div>`;
}
const card = () => `<button class="tomec" id="to-keepup" data-do="go" data-to="keepup"><img src="${src('cover')}" alt=""><div><p>For two people, online</p><h1>Keep Up</h1><span>Iron Man against the Flash. 5 chapters, and whoever wins decides what happens</span></div></button>`;

function screen() {
  if (G.step !== 'duo') return lobby2(); const d = G.duo, s = seat();
  if (d.ph === 'over') return over2(); if (d.ph === 'toy') return toyPage(); if (d.ph === 'duel') return fight2(); if (L.title) return title(); if (L.got && d.got) return gotPage();
  if (L.i < taps().length && !d.ok[s] && d.pk[s] === null) return reader();
  if (d.ph === 'stairs') return d.pk[s] === null ? fork(STAIRS.ask['tf'[s]], 'down') : waitPage();
  if (d.ph === 'after') return d.won === s ? d.pk[s] === null ? fork(CH[d.node].ask['tf'[s]], 'next') : waitPage() : waitPage(d.in[d.won] ? '' : CHOOSING['tf'[s]]);
  return waitPage();
}
// Which tune's on. Chapters 1 to 4 go by how things are going, and the last one has its own
const TUNE = {dad: 'kuhome', mom: 'kuhome', fair: 'kuhome', lunch: 'kuhome', slow: 'kufun', cold: 'kufun', room: 'kufun', world: 'kurun', want: 'kurun', nine: 'kulate', cable: 'kulate', monday: 'kulate'};
const tune2 = () => { if (!G?.duo || G.step !== 'duo') return 'kudiner'; const d = G.duo, last = NEXT[d.node].n === 5; return d.ph === 'toy' ? 'kurun' : d.ph === 'duel' ? last ? 'kulast' : 'kuduel' : d.ph === 'stairs' ? 'kulate' : d.ph === 'after' ? 'kulost' : ['end', 'over'].includes(d.ph) ? d.end === 'both' ? 'kuend' : 'kulost' : last ? 'kulate' : d.node === 'pie' ? 'kudiner' : TUNE[d.node]; };
const stop = () => { clearTimeout(L.tm); clearInterval(L.beat); L.toy?.stop(); L.toy = null; L.clk?.stop(); L.cv = null; };
// Something changed on the server
async function got2() {
  const d = G.duo, s = seat(); if (mySeat === 0) keep('duo', {side: d.side, past: d.past, seen: d.seen, ends: d.ends, ph: d.ph === 'stairs' ? 'duel' : d.ph, edge: d.edge, won: d.won, end: d.end});
  if (G.step !== 'duo') { stop(); L = {key: 'lobby'}; return draw(); }
  if (L.ph === 'duel' && d.B?.last && d.B.n > L.n) { L.n = d.B.n; if ($('ku-stage')) await playRound(d); }
  const key = [G.players.map(p => p.id), d.node, d.past.length, d.ph, d.stop].join();
  if (L.key !== key) {
    stop(); const pages = pagesOf(d, s), keepN = L.ph === 'duel' ? L : {}; L = {key, ph: d.ph, i: 0, n: d.B?.n || 0, title: d.ph === 'read', got: d.ph === 'more' && !!d.got, hp: d.B?.hp, en: d.B?.en, said: '', lean: null, far: 0, told: 0};
    for (const p of pages) new Image().src = src(p.pic); for (const o of CH[d.node].ask ? Object.values(CH[d.node].ask).flatMap(x => x.list) : []) if (d.ph === 'after') new Image().src = src(o.pic); new Image().src = src(CH[d.node].duel.place);
    scrollTo(0, 0); draw(true); if (d.ph === 'read') sound('start', .1, .5); else if (d.ph === 'after') sound(d.won === s ? 'win' : 'lose', .1, .6); return;
  }
  if (d.ph === 'toy' && L.toy) { const o = 1 - s, b = $('ku-far' + o); if (b) b.style.width = d.far[o] + '%'; L.toy.rival?.(d.far[o]); return; }
  draw();
}
// After every time the page has been drawn
function on() { if (!G?.duo || G.step !== 'duo') return; if (G.duo.ph === 'duel' || L.busy) stage(); if (G.duo.ph === 'toy' && G.duo.ok.every(Boolean) && G.duo.sc[seat()] === null) startToy(); }
const ready2 = () => { const d = G.duo; if (d.ph === 'stairs' || d.ph === 'after' && d.won === seat()) return draw(); send('ready'); };
let slid = 0;
return {screen, home: home2, card, got: got2, on, stop, tune: tune2, lobby: lobby2, acts: {
  kuNext() { if (!G?.duo || performance.now() - slid < 180) return; slid = performance.now(); if (L.title || L.got) { L.title = L.got = false; L.i = 0; draw(true); const p = taps()[0]?.p; if (p?.noise) sound(p.noise, .1, .5); return; } const n = taps().length; if (L.i >= n) return; if (++L.i < n) turnTo(); else ready2(); },
  kuPrev() { if (L.i) { L.i--; turnTo(); } },
  kuLean(d) { L.lean = +d.k; draw(); },
  kuDecide(d) { if (L.lean == null) return; send(d.what, d.what === 'next' ? {k: L.lean} : {yes: L.lean === 1}); },
  kuReady() { send('ready'); }, kuMove(d) { if (!L.busy) { sound('tink', 0, .4); send('pick', {m: +d.m}); } }, kuSwap() { send('side'); }, kuFrom(d) { const i = +d.i; send('from', {i: G.duo.ph !== 'over' && i === G.duo.past.length ? null : i}); }, kuGo() { send('go'); }, kuLobby() { send('lobby'); },
  // A new room for the same story. The old one closes, so that nobody's left waiting in there.
  async kuHost(d, b) { const old = me; await enter(b, {do: 'new', duo: mySave() || {side: 't'}}); if (me === old) return; me.mine = 1; keep('seat', me); if (old?.mine) call({do: 'cut', id: old.me, game: old.game, me: old.me, key: old.key}).catch(() => {}); },
  async kuLeave() { if (!await ask(mySeat ? 'Leave this story?' : 'Leave this story? It closes for both of you, and your progress stays on this phone.', 'Leave')) return; me.left = true; send('cut', {id: me.me}).then(() => me && forget()); },
  kuUnlink() { acts.unlink(); go('keepup'); }
}};
})();
