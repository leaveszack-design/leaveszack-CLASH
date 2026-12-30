/* ==== Ragnarok, a side campaign. Built in its own chat, and Zack asked for it to be in here, so keep it in every update of this page. Everything down to the line that says "end of Ragnarok" is Ragnarok's. ==== */
{
/* ---- Ragnarok: the carvings ----
   Every picture in this book is cut into stone: gold lines, a little paint, nothing else.
   A scene is a 600 by 760 drawing. Lines carve in the order they're written here.
   Original pictographs in the manner of old picture stones. No character art from anywhere else. */
const ART = (() => {
  const cv = (d, c = '', w) => `<path class="k-cv ${c}"${w ? ` style="stroke-width:${w}"` : ''} pathLength="1" d="${d}"/>`;
  const fl = (d, c) => `<path class="k-fl ${c}" d="${d}"/>`;
  const circ = (x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
  const tag = (x, y, t, c = '') => `<text class="k-tag ${c}" x="${x}" y="${y}" text-anchor="middle">${t}</text>`;
  const flip = s => `<g transform="translate(600 0) scale(-1 1)">${s}</g>`;
  const both = s => s + flip(s);

  // A braid across the stone: two waves that cross.
  const knot = (y, a = 9) => {
    let p = `M60 ${y}`, q = `M60 ${y}`;
    for (let k = 0; k < 12; k++) { p += `q20 ${k % 2 ? 2 * a : -2 * a} 40 0`; q += `q20 ${k % 2 ? -2 * a : 2 * a} 40 0`; }
    return cv(p, 'kline', 2.2) + cv(q, 'kline', 2.2);
  };

  // Runes, the elder row, as far as this book needs them. Each sits in a box 8 wide and 16 tall.
  const RUNE = {
    f: 'M0 16V0M0 5l7-5M0 11l7-5', u: 'M0 16V0l7 7v9', t: 'M4 16V0M0 4l4-4l4 4', h: 'M0 16V0M8 16V0M0 5l8 6', a: 'M0 16V0l7 5M0 6l7 5',
    r: 'M0 16V0l6 4l-6 4l7 8', k: 'M7 2L0 8l7 6', i: 'M4 16V0', l: 'M0 16V0l7 6', o: 'M4 0l4 5l-8 11M4 0l-4 5l8 11', s: 'M7 0L0 5l7 5l-7 6',
    e: 'M0 16V0l4 5l4-5v16', n: 'M4 16V0M0 4l8 7', m: 'M0 16V0l8 8M8 16V0l-8 8', g: 'M0 0l8 16M8 0l-8 16', d: 'M0 16V0l8 16V0l-8 16', w: 'M0 16V0l7 4l-7 4', b: 'M0 16V0l7 4l-7 4l7 4l-7 4',
  };
  const runes = (x, y, word, c = 'kline') => [...word].map((ch, n) => RUNE[ch] ? `<g transform="translate(${x + n * 18} ${y})">${cv(RUNE[ch], c, 2.2)}</g>` : '').join('');

  // A person the way a stone would cut one: round head, a tunic, two legs. x and y are where the feet are.
  const person = (x, y, h, o = {}) => {
    const r = h * .13, hy = y - h + r, sy = hy + r + h * .03, hem = y - h * .3, sw = h * .3, hw = h * .46, c = o.c || 'fb', ax = sw / 2, ay = sy + h * .04;
    const body = `M${x - ax} ${sy}L${x + ax} ${sy}L${x + hw / 2} ${hem}L${x - hw / 2} ${hem}Z`;
    const legs = o.run ? `M${x - h * .08} ${hem}L${x - h * .26} ${y - h * .06}l${-h * .08} ${h * .04}M${x + h * .08} ${hem}L${x + h * .26} ${y}l${h * .09} 0`
      : `M${x - h * .1} ${hem}L${x - h * .12} ${y}l${h * .09} 0M${x + h * .1} ${hem}L${x + h * .12} ${y}l${h * .09} 0`;
    const arms = {
      up: `M${x - ax} ${ay}L${x - ax - h * .09} ${ay + h * .2}M${x + ax} ${ay}L${x + ax + h * .14} ${ay - h * .2}`,
      both: `M${x - ax} ${ay}L${x - ax - h * .1} ${ay - h * .24}M${x + ax} ${ay}L${x + ax + h * .1} ${ay - h * .24}`,
      out: `M${x - ax} ${ay}L${x - ax - h * .09} ${ay + h * .2}M${x + ax} ${ay}L${x + ax + h * .2} ${ay + h * .02}`,
      down: `M${x - ax} ${ay}L${x - ax - h * .08} ${ay + h * .22}M${x + ax} ${ay}L${x + ax + h * .08} ${ay + h * .22}`,
    }[o.arm || 'down'];
    let s = fl(body, c) + fl(circ(x, hy, r), c) + cv(circ(x, hy, r)) + cv(body) + cv(legs) + cv(arms);
    if (o.crown) s += cv(`M${x - r} ${hy - r * .7}l${r * .25} ${-r * .9}l${r * .37} ${r * .6}l${r * .38} ${-r * .85}l${r * .38} ${r * .85}l${r * .37} ${-r * .6}l${r * .25} ${r * .9}`);
    return s;
  };

  // The animals of the garden, each in a box 100 across. f is paint, l is line, t is a thick line, e is the eye.
  const BEASTS = {
    hare: {name: 'Hare', f: ['M22 66C22 50 44 44 60 50C70 54 74 62 72 70C70 78 60 82 46 82L30 82C24 80 22 74 22 66Z', 'M66 52C64 42 72 34 82 36C90 38 92 48 86 54C80 60 70 58 66 52Z', 'M74 37C68 20 70 8 76 8C82 10 82 26 80 37Z', 'M83 37C83 22 89 12 93 14C97 18 93 30 89 39Z', 'M14 64a6 6 0 1 0 12 0a6 6 0 1 0-12 0'], l: ['M62 78L64 90L71 90', 'M30 82C28 88 34 90 46 90'], e: [82, 45]},
    raven: {name: 'Raven', f: ['M24 58C30 40 54 34 70 44C78 50 78 60 70 66C56 76 36 74 24 58Z', 'M64 44C62 34 70 26 80 30C86 33 86 42 80 46Z', 'M84 33L98 39L84 42Z', 'M26 58L6 72L12 60L4 56L24 52Z'], l: ['M46 70L44 86M37 90L44 86L52 90', 'M58 69L58 85M51 89L58 85L66 89', 'M34 55C46 47 62 50 70 58'], e: [77, 36]},
    goat: {name: 'Goat', f: ['M22 52C22 44 40 42 56 43C68 44 76 46 76 54L76 66C70 72 30 72 24 66Z', 'M70 48C72 36 84 30 92 36C96 40 94 48 88 50C84 52 80 54 76 54Z', 'M90 49L92 61L85 51Z'], l: ['M82 34C80 20 68 16 60 22', 'M87 33C87 20 77 11 66 13', 'M30 70L28 90M40 71L40 90M62 71L62 90M72 69L74 90', 'M23 52L15 43'], e: [86, 41]},
    cat: {name: 'Cat', f: ['M34 88C28 62 42 46 56 46C70 46 76 62 72 88Z', 'M46 36C46 26 54 22 60 22C68 22 74 28 74 36C74 44 68 48 60 48C52 48 46 44 46 36Z', 'M48 30L46 13L57 24Z', 'M63 23L74 13L73 30Z'], l: ['M70 37L84 34M70 40L84 42'], t: ['M36 85C14 88 12 64 26 60'], e: [66, 35]},
    snake: {name: 'Snake', f: ['M72 27C74 17 86 13 90 21C92 29 82 33 72 27Z'], l: ['M90 20L98 15M90 20L99 22'], t: ['M6 80C18 62 32 96 46 76C58 58 40 48 54 36C62 28 72 31 76 26'], e: [83, 21]},
    hedgehog: {name: 'Hedgehog', f: ['M16 76C14 52 44 40 66 48C80 54 84 66 82 72L92 78L82 80L20 80Z'], l: ['M24 54L17 43M34 46L29 33M46 42L46 29M58 43L63 30M69 48L78 38', 'M30 80L30 89M66 80L66 89'], e: [78, 69]},
    squirrel: {name: 'Squirrel', f: ['M40 84C34 64 44 50 56 50C66 50 72 60 70 72C69 80 62 84 54 84Z', 'M58 46C58 36 68 32 76 36C82 40 80 50 72 52C66 54 60 52 58 46Z', 'M65 35L65 24L72 33Z'], l: ['M68 62L79 60', 'M46 84L60 84'], t: ['M40 82C18 84 10 60 22 42C30 30 46 32 46 44C46 52 38 54 34 50'], e: [73, 42]},
    duck: {name: 'Duck', f: ['M18 66C18 56 34 52 50 54C66 54 78 60 76 70C74 80 56 84 40 82C26 80 18 76 18 66Z', 'M62 50C60 38 68 30 78 32C86 34 86 44 80 48C74 52 66 54 62 50Z', 'M84 37L98 40L84 46Z', 'M18 62L7 53L20 56Z'], l: ['M40 82L38 90L46 90M54 82L54 90L62 90', 'M30 66C40 60 56 62 62 70'], e: [76, 39]},
    dog: {name: 'Dog', f: ['M20 56C20 48 40 46 58 47C70 48 76 50 76 58L76 68C70 72 28 72 24 68Z', 'M70 50C72 40 82 36 90 40L98 46L90 52C84 54 78 56 74 56Z', 'M78 40L74 27L85 38Z'], l: ['M30 70L28 90M40 71L40 90M62 71L62 90M72 69L74 90', 'M22 54C12 48 12 36 20 31'], e: [86, 44]},
  };
  // One animal, k times its box, with its top left corner at x, y. c is its paint.
  const beast = (kind, x, y, k = 1, c = 'fb', mirror) => {
    const b = BEASTS[kind], w = +(3.2 / k).toFixed(2), s = c.replace('f', 's');
    return `<g transform="translate(${mirror ? x + 100 * k : x} ${y}) scale(${mirror ? -k : k} ${k})">${(b.t || []).map(d => cv(d, 'kthick sg', 12.4)).join('')}${b.f.map(d => fl(d, c)).join('')}${(b.t || []).map(d => cv(d, 'kthick ' + s, 7)).join('')}${b.f.map(d => cv(d, '', w)).join('')}${b.l.map(d => cv(d, '', w)).join('')}${fl(circ(b.e[0], b.e[1], 2.4), 'fd')}</g>`;
  };
  // The boy under the animal. Same box.
  const boy = (c = 'fm') => `<g>${person(50, 92, 78, {c, arm: 'both'})}</g>`;

  const cloud = (x, y, k = 1) => cv(`M${x - 52 * k} ${y}c${-26 * k} 0 ${-26 * k} ${-34 * k} 0 ${-34 * k}c${6 * k} ${-26 * k} ${44 * k} ${-26 * k} ${52 * k} 0c${30 * k} ${-6 * k} ${40 * k} ${30 * k} ${14 * k} ${34 * k}c${-10 * k} ${2 * k} ${-18 * k} ${-6 * k} ${-12 * k} ${-14 * k}`, 'b', 2.6);
  const fern = (x, y, k = 1) => cv(`M${x} ${y}C${x - 6 * k} ${y - 50 * k} ${x + 16 * k} ${y - 84 * k} ${x + 34 * k} ${y - 78 * k}C${x + 46 * k} ${y - 72 * k} ${x + 40 * k} ${y - 56 * k} ${x + 30 * k} ${y - 62 * k}`, 'o', 2.8) + cv(`M${x - 2 * k} ${y - 30 * k}c${-18 * k} ${-6 * k} ${-26 * k} ${-22 * k} ${-18 * k} ${-34 * k}`, 'o', 2.4);
  const hall = (x, y, w) => {
    const h = w * .34, l = x - w / 2, r = x + w / 2;
    return fl(`M${l} ${y}L${l + w * .08} ${y - h * .5}Q${x} ${y - h * 1.5} ${r - w * .08} ${y - h * .5}L${r} ${y}Z`, 'fg') + cv(`M${l - 10} ${y}L${r + 10} ${y}`) + cv(`M${l + w * .08} ${y - h * .5}Q${x} ${y - h * 1.5} ${r - w * .08} ${y - h * .5}`)
      + cv(`M${l} ${y}L${l + w * .08} ${y - h * .5}l${-w * .09} ${-h * .36}M${r} ${y}L${r - w * .08} ${y - h * .5}l${w * .09} ${-h * .36}`) + fl(`M${x - 11} ${y}v${-h * .46}q11 -13 22 0v${h * .46}Z`, 'fd') + cv(`M${x - 11} ${y}v${-h * .46}q11 -13 22 0v${h * .46}`, '', 2.4)
      + [-3, -2, -1, 1, 2, 3].map(k => cv(circ(x + k * w * .115, y - h * .27, 5), 'b', 2)).join('');
  };
  const ground = (a = 40, b = 560) => cv(`M${a} 690L${b} 690`);

  const SCENES = {
    // Asgard: the tree that holds everything up, the bridge, and the hall at the top with the sun behind it
    tree: () => knot(44) + runes(246, 716, 'asgard') + fl(circ(300, 196, 88), 'fg kdim') + cv(circ(300, 196, 88), 'b', 2.4) + both(cloud(128, 150, .9)) + hall(300, 252, 196)
      + cv('M36 566C116 384 196 300 258 266', 'b') + cv('M58 580C134 402 208 318 264 284', 'o') + cv('M80 594C152 422 220 338 270 302', 'm')
      + fl('M284 300C288 420 278 560 264 692L336 692C322 560 312 420 316 300Z', 'fo') + cv('M284 300C288 420 278 560 264 692') + cv('M316 300C312 420 322 560 336 692')
      + both(cv('M264 692C232 698 206 716 178 708C162 702 164 686 178 686')) + cv('M300 692C300 708 290 722 276 726')
      + both([0, 1, 2].map(k => { const y = 610 - k * 92, x = 196 - k * 4 + k * k * 10; return cv(`M${286 - k} ${y}C246 ${y - 14} ${x - 6} ${y - 36} ${x} ${y - 74}C${x + 4} ${y - 100} ${x + 40} ${y - 100} ${x + 40} ${y - 76}C${x + 40} ${y - 60} ${x + 22} ${y - 58} ${x + 20} ${y - 70}`); }).join(''))
      + `<g class="k-truth">${cv('M300 108L286 150L312 176L290 214L316 250L296 284', 'k', 5)}${cv('M300 108L286 150L312 176L290 214L316 250L296 284M286 150L240 160L226 190M312 176L356 170L378 196M290 214L250 226M316 250L352 262', 'o', 3)}${tag(484, 330, 'NOT ANY', 'tt')}${tag(484, 358, 'MORE', 'tt')}</g>`,

    // The high seat. One king, two ravens, two boys.
    throne: () => knot(44) + runes(264, 736, 'loki') + both(cv('M196 430L196 124') + cv('M196 124c-20-4-28-30-10-40c14-6 26 8 14 20', '', 2.8)) + cv('M196 156C262 118 338 118 404 156') + cv('M196 334L404 334', 'b', 2.4) + cv('M172 430L428 430')
      + beast('raven', 96, 20, .82, 'fd') + beast('raven', 422, 20, .82, 'fd', true)
      + person(300, 428, 256, {c: 'fg', crown: true, arm: 'out'}) + cv('M286 206a3 3 0 1 0 .1 0M306 200l14 10', 'k', 2.6) + cv('M282 230L300 262L318 230', 'k', 2.6)
      + cv('M382 430L382 150M382 150l-9 24l9 10l9-10z', 'b')
      + person(212, 690, 150, {c: 'fo', arm: 'up'}) + cv('M256 588v-40M244 548h24v-16h-24z', 'b', 2.8) + tag(212, 716, 'THOR')
      + person(390, 690, 118, {c: 'fm'}) + tag(390, 716, 'LOKI')
      + `<g class="k-truth">${cv('M150 540L452 540', 'b', 2.4)}${cv('M432 546L432 566M426 558l6 8l6-8M426 554l6-8l6 8', 'b', 2.4)}${tag(300, 526, 'A HEAD SHORTER', 'tt')}</g>`,

    // The feast. He is on the table. Somebody else is by the door.
    feast: () => knot(44) + cv('M64 262L300 116L536 262') + both(cv('M132 262L132 222', 'b', 2.4)) + [[204, 204, 15], [300, 176, 18], [396, 204, 15]].map(([x, y, r]) => cv(circ(x, y, r), 'o') + cv(circ(x, y, 4), 'o', 2.4)).join('')
      + [96, 156, 344].map(x => fl(circ(x, 474, 17), 'fb') + cv(circ(x, 474, 17)) + cv(`M${x - 26} 520L${x - 18} 496L${x + 18} 496L${x + 26} 520`)).join('')
      + fl('M56 520L420 520L420 538L56 538Z', 'fs') + cv('M56 520L420 520L420 538L56 538Z') + cv('M86 538L80 690M392 538L398 690') + [128, 372].map(x => cv(`M${x - 8} 520v-17h16v17M${x - 8} 511h16`, 'b', 2.4)).join('')
      + person(250, 518, 196, {c: 'fo', arm: 'up'}) + fl('M306 348c4-26 28-42 54-38l-4 13c-18-2-32 8-38 27z', 'fb') + cv('M306 348c4-26 28-42 54-38l-4 13c-18-2-32 8-38 27z', '', 2.6)
      + cv('M204 334c-10-10-10-28 0-38M188 348c-20-20-20-48 0-66', 'b', 2.4) + tag(250, 568, 'THOR') + ground()
      + cv('M476 690L476 560Q522 512 568 560L568 690') + person(522, 688, 100, {c: 'fm'}) + tag(522, 716, 'LOKI')
      + beast('dog', 408, 626, .62, 'fb') + `<g class="k-truth">${cv(circ(522, 630, 78), 'b', 2.4)}${cv('M416 652c-8-2-10-10-4-14', 'b', 2.4)}${tag(236, 648, 'BY THE DOOR', 'tt') + cv('M338 641L402 641M392 633l10 8l-10 8', 'b', 2.4)}</g>`,

    // The hammer. Nobody in this picture is holding it.
    hammer: () => knot(44) + knot(736) + cloud(170, 170, 1.1) + cloud(330, 130, 1.25) + cloud(486, 176, 1) + cv('M168 206L138 296L176 296L128 410', 'b') + cv('M436 208L466 298L428 298L474 412', 'b')
      + fl('M196 690L228 566L372 566L404 690Z', 'fs') + cv('M196 690L228 566L372 566L404 690') + ground() + cv('M150 470C150 330 450 330 450 470', 'kline', 2.2)
      + fl('M286 306L314 306L314 474L286 474Z', 'fg') + cv('M286 306L286 474M314 306L314 474') + cv(circ(300, 292, 14)) + [340, 376, 412, 448].map(y => cv(`M286 ${y}L314 ${y - 14}`, 'o', 2.4)).join('')
      + fl('M218 474L382 474C386 506 368 546 300 564C232 546 214 506 218 474Z', 'fg') + cv('M218 474L382 474C386 506 368 546 300 564C232 546 214 506 218 474Z') + cv('M262 496L300 534L338 496', 'o') + cv(circ(300, 496, 5), 'o', 2.4),

    // The gate to their mother's garden
    gate: () => knot(44) + knot(736) + cv(circ(474, 150, 34)) + [0, 1, 2, 3, 4, 5, 6, 7].map(k => { const a = k * Math.PI / 4, c = Math.cos(a), s = Math.sin(a); return cv(`M${(474 + 44 * c).toFixed(1)} ${(150 + 44 * s).toFixed(1)}L${(474 + 58 * c).toFixed(1)} ${(150 + 58 * s).toFixed(1)}`, '', 2.6); }).join('')
      + both(cv('M40 430L214 430') + cv('M40 500L214 500') + cv('M40 465L214 465', 'b', 2) + [70, 130, 190].map(x => cv(`M${x} 430L${x} 465M${x - 30} 465L${x - 30} 500`, 'b', 2)).join(''))
      + cv('M230 500L230 330C230 252 370 252 370 330L370 500') + cv('M214 500L214 326C214 230 386 230 386 326L386 500')
      + both(fl('M230 500L230 342L262 358L262 518Z', 'fo') + cv('M230 500L230 342L262 358L262 518Z'))
      + cv('M262 518C240 590 200 650 150 690') + cv('M338 518C360 590 400 650 450 690') + [[292, 566], [312, 604], [286, 642], [310, 678]].map(([x, y]) => fl(`M${x - 5} ${y}a5 8 0 1 0 10 0a5 8 0 1 0-10 0`, 'fb')).join('')
      + fern(96, 690, 1.1) + flip(fern(96, 690, 1.1)) + fern(170, 690, .7) + cv('M262 226c10-16 24 8 36-6c10-12 24 6 34-4', 'kthick sm', 6) + fl('M330 218c2-9 13-11 16-4c1 7-9 9-16 4z', 'fm') + cv('M346 213l8-4M346 213l9 2', 'm', 2),

    // He picked him up
    lift: () => knot(44) + ground() + cv(circ(96, 150, 30)) + cv('M134 160L176 172M130 178L166 200M118 190L140 222', '', 2.6)
      + person(214, 690, 240, {c: 'fo', arm: 'both'}) + cv('M112 482C142 448 168 500 200 470C230 442 256 494 288 464', 'kthick sm', 8) + fl('M282 468c2-13 18-17 24-7c2 11-12 15-24 7z', 'fm') + cv('M306 460l11-6M306 460l12 3', 'm', 2.2) + fl(circ(296, 460, 2.4), 'fd') + tag(214, 716, 'THOR')
      + cv('M396 690L396 262L566 262L566 690', 'b', 2.4) + cv('M396 404L566 404M396 546L566 546M480 262L480 404M440 404L440 546M524 404L524 546M480 546L480 690', 'kline', 2)
      + `<g class="k-shade">${person(482, 668, 196, {c: 'fd', arm: 'both'})}</g>` + tag(482, 716, 'ITS SHADOW', 'tt'),

    // Only a little
    stab: () => knot(44) + ground() + cv('M40 300L560 300M40 336L560 336', 'kline', 2) + [100, 220, 340, 460].map(x => cv(`M${x} 300L${x} 336`, 'kline', 2)).join('') + cv(circ(470, 170, 30)) + fern(90, 690, 1) + flip(fern(60, 690, .8)) + fl(circ(196, 560, 26), 'fo') + cv(circ(196, 560, 26)) + fl('M172 590L222 590L252 688L160 688Z', 'fo') + cv('M172 590L222 590L252 688L160 688Z') + cv('M244 668L318 684l8-10M232 646L300 656l8-10') + cv('M222 606L262 628M172 606L140 650')
      + cv('M282 590l22-14M290 610l26-2M284 630l22 12', 'o') + cv('M186 554l8 8l8-8M204 548l6 6', 'k', 2.4) + fl('M332 682l34-8l-30 14z', 'fb') + cv('M332 682l34-8l-30 14z', '', 2.4) + cv('M322 686l10-4', 'o', 4) + tag(206, 716, 'THOR')
      + person(456, 690, 122, {c: 'fm', arm: 'both', run: true}) + cv('M398 600h-34M402 622h-46M398 644h-34', 'b', 2.4) + tag(456, 716, 'LOKI'),

    // He couldn't sleep. Somebody was there to help.
    whisper: () => knot(44) + ground() + cv('M392 120L392 330C392 250 548 250 548 330L548 120', 'b', 2.4) + cv(circ(470, 210, 34), 'b', 2.4) + cv('M60 690L60 600L330 600L330 690M60 600L60 560L110 560L110 600', '', 2.8)
      + person(206, 598, 220, {c: 'fo', arm: 'down'}) + tag(206, 716, 'THOR') + person(430, 690, 150, {c: 'fm', arm: 'out'}) + tag(430, 716, 'LOKI') + cv('M376 566c-12-6-24-6-36 0M368 548c-18-10-36-10-54 0M360 530c-22-14-46-14-70 0', 'm', 2.4)
      + `<g class="k-truth">${cv('M470 560L470 470M462 480l8-12l8 12', 'b', 2.4)}${cv('M418 440l26-46l22 30l18-38l34 54', 'b', 2.4)}${tag(470, 380, 'LOKI SAID IT FIRST', 'tt')}</g>`,

    // The one who taught him everything
    loom: () => knot(44) + ground() + cv('M74 690L74 210M290 690L290 210M60 232L304 232M60 212L304 212', '', 3.4) + Array.from({length: 13}, (_, k) => cv(`M${92 + k * 15} 236L${92 + k * 15} 660`, ['', 'o', 'b', 'm'][k % 4], 2)).join('') + fl('M80 470L284 470L284 540L80 540Z', 'fo') + cv('M80 470L284 470M80 540L284 540') + cv([0, 1, 2, 3, 4].map(k => `M${90 + k * 38} 534l19-50l19 50`).join(''), 'b', 2.4)
      + person(390, 690, 250, {c: 'fb', arm: 'out'}) + cv('M372 446a18 16 0 0 1 36 0', '', 2.6) + tag(390, 716, 'MOTHER') + person(520, 690, 140, {c: 'fm'}) + tag(520, 716, 'LOKI') + cv(circ(470, 150, 30), 'b', 2.4)
      + `<g class="k-truth">${cv('M508 560C470 500 440 540 410 470', 'b', 2.6)}${cv('M500 552l8 8l2-12M418 474l-8-4l-2 10', 'b', 2.6)}${tag(440, 380, 'HE TOLD HER', 'tt')}</g>`,

    // The road there. One of them is in front.
    road: () => knot(44) + runes(228, 736, 'bifrost') + hall(120, 300, 150) + cv('M190 300C300 190 420 250 520 420', 'b') + cv('M196 322C300 216 410 270 500 432', 'o') + cv('M204 344C300 244 400 292 482 444', 'm')
      + cv('M420 690L470 520L510 600L548 470L590 690', 'b', 2.8) + cv('M360 690L400 590L440 690', 'b', 2.4) + ground() + both(cloud(128, 130, .8))
      + person(318, 262, 76, {c: 'fo'}) + person(408, 318, 60, {c: 'fm', arm: 'out'}) + tag(250, 420, 'THOR') + tag(470, 340, 'LOKI')
      + `<g class="k-truth">${cv(circ(408, 290, 48), 'b', 2.4)}${tag(300, 520, 'LOKI WENT FIRST', 'tt')}</g>`,

    // What he told the giant
    deal: () => knot(44) + ground() + cv('M40 250L210 250M40 250L40 690M210 250L210 690M40 400L210 400M40 550L210 550M125 250L125 400M90 400L90 550M160 400L160 550M125 550L125 690', 'kline', 2)
      + person(430, 690, 400, {c: 'fs', arm: 'up'}) + fl('M470 330l70-20l44 36l-12 66l-80 12l-36-42Z', 'fs') + cv('M470 330l70-20l44 36l-12 66l-80 12l-36-42Z', 'b', 2.6) + tag(430, 716, 'HRUNGNIR')
      + person(226, 690, 130, {c: 'fm', arm: 'out'}) + tag(226, 716, 'LOKI')
      + `<g class="k-truth">${cv('M150 500C150 440 300 440 300 500C300 548 250 556 232 552L214 572L216 548C170 544 150 530 150 500Z', 'b', 2.4)}${cv('M225 470L225 512M203 512L247 512C249 524 240 534 225 538C210 534 201 524 203 512Z', '', 2.6)}${tag(300, 200, 'HE SAID THOR HAD IT', 'tt')}</g>`,

    // Six of him
    ghosts: () => knot(44) + ground() + [0, 1, 2, 3, 4, 5].map(k => { const x = 84 + k * 68; return person(x, 690 - (k % 2) * 46, 150, {c: k === 3 ? 'fo' : 'fm kdim', arm: 'up'}) + cv(`M${x + 44} ${556 - (k % 2) * 46}v-40M${x + 30} ${516 - (k % 2) * 46}h28c1 8-4 14-14 16c-10-2-15-8-14-16z`, 'b', 2.2); }).join('')
      + person(506, 690, 250, {c: 'fs', arm: 'up'}) + fl('M540 392l40-10l24 20l-6 38l-46 8l-20-24Z', 'fs') + cv('M540 392l40-10l24 20l-6 38l-46 8l-20-24Z', 'b', 2.4) + tag(300, 730, 'ONLY ONE IS REAL')
      + `<g class="k-truth">${cv('M548 376C440 220 200 240 110 480', 'b', 2.4)}${cv('M86 500l-22-16M92 520l-30 4M110 530l-10 26M130 520l14 24', 'o', 3)}${tag(300, 210, 'HE THREW IT ANYWAY', 'tt')}</g>`,

    // A wood where the trees are iron
    wolf: () => knot(44) + ground() + cv(circ(470, 150, 44), 'b', 2.6) + cv('M452 132a30 30 0 1 0 40 40a36 36 0 0 1 -40 -40', 'b', 2.2)
      + [70, 170, 300, 420, 540].map((x, k) => cv(`M${x} 690L${x} ${230 + k % 2 * 60}M${x} ${380 + k * 14}l-44-46M${x} ${330 + k * 10}l40-40M${x} ${470 - k * 8}l-36-30M${x} ${520}l34-34`, 'kline', 3)).join('')
      + beast('dog', 196, 596, .96, 'fb') + cv('M250 590c-10-20 4-36 18-30', '', 2.6) + tag(248, 730, 'FENRIR')
      + `<g opacity=".5">${person(470, 690, 150, {c: 'fm'})}</g>` + `<g class="k-truth">${cv(circ(470, 610, 96), 'b', 2.4)}${tag(450, 470, 'HE WAS THERE', 'tt')}</g>`,

    // The garden itself, behind the animals. Quiet, so they stand out.
    garden: () => knot(44) + knot(736) + cv('M40 120L560 120M40 150L560 150', 'kline', 2) + [90, 170, 250, 330, 410, 490].map(x => cv(`M${x} 120L${x} 150`, 'kline', 2)).join('')
      + cv('M92 690C88 600 96 540 110 500M110 500C80 470 84 430 112 420C140 410 160 440 146 468C176 452 204 480 186 508C170 530 130 524 110 500', 'kline', 2.4)
      + cv('M452 690L452 620L536 620L536 690M440 620L548 620M462 620L462 566L526 566L526 620M452 566L536 566', 'kline', 2.4) + [150, 300, 420].map(x => fern(x, 706, .5)).join(''),
  };
  // A whole scene. Every line and every patch of paint gets a number, so they can come in one after another.
  const art = k => { let n = 0; return `<svg class="k-art" viewBox="0 0 600 760" role="img" aria-hidden="true" preserveAspectRatio="xMidYMid meet">${SCENES[k]().replace(/<(path|text) class="(k-cv|k-fl|k-tag)([^"]*)"(?: style="([^"]*)")?/g, (m, el, c, more, own) => `<${el} class="${c}${more}" style="--i:${n++}${own ? ';' + own : ''}"`)}</svg>`; };
  return {art, beast, boy, BEASTS, SCENES, person, runes, knot, cv, fl, circ, tag, flip, both, fern, cloud, hall, ground};
})();


/* ---- The carvings of chapter 2. Same stone, same chisel as art.js. ---- */
Object.assign(ART.SCENES, (() => {
  const {beast, person, runes, knot, cv, fl, circ, tag, both, fern, cloud, hall, ground} = ART, truth = s => `<g class="k-truth">${s}</g>`, small = (x, y, h, c = 'fb', o = {}) => person(x, y, h, {c, ...o});
  const crown = (x, y, k = 1, c = '') => cv(`M${x - 22 * k} ${y}l0 ${-24 * k}l${11 * k} ${12 * k}l${11 * k} ${-20 * k}l${11 * k} ${20 * k}l${11 * k} ${-12 * k}l0 ${24 * k}z`, c, 2.8), hammer = (x, y, k = 1) => cv(`M${x} ${y}l0 ${54 * k}M${x - 26 * k} ${y}l${52 * k} 0l${-6 * k} ${-22 * k}l${-40 * k} 0z`, '', 3);
  return {
    // One a month
    bigger: () => knot(44) + ground() + small(110, 690, 130, 'fm') + small(230, 690, 230, 'fm') + small(400, 690, 400, 'fm') + small(540, 690, 84, 'fo', {arm: 'both'}) + tag(110, 716, 'MAY') + tag(230, 716, 'JUNE') + tag(400, 716, 'JULY') + tag(540, 716, 'THOR') + cv(circ(150, 150, 34)) + cv('M150 96v14M150 190v14M96 150h14M190 150h14', '', 2.6),
    // The puppy, and whose boots he picked
    pup: () => knot(44) + ground() + cv('M150 690L150 520L236 520L236 640L300 664L300 690Z') + fl('M150 690L150 520L236 520L236 640L300 664L300 690Z', 'fo') + cv('M150 560L236 560M168 580l50 8M168 604l50 8', 'b', 2.4)
      + cv('M250 640C262 590 330 586 366 612C392 630 396 660 380 676L262 676C250 670 246 656 250 640Z') + fl('M250 640C262 590 330 586 366 612C392 630 396 660 380 676L262 676C250 670 246 656 250 640Z', 'fs') + cv('M366 612C392 596 412 616 404 640C398 656 382 656 372 646M380 608l4-20l14 16M394 628l1 0', '', 2.8) + cv('M262 676C236 676 230 648 250 640', '', 2.8)
      + small(490, 690, 210, 'fm', {arm: 'out'}) + tag(490, 716, 'LOKI') + cv(circ(300, 170, 40), 'b', 2.4) + cloud(420, 190, .8) + truth(cv('M452 560C420 520 400 540 390 590M382 578l8 12l12-8', 'b', 2.6) + tag(440, 420, 'HE KNEW', 'tt')),
    // It was heavier than it looked
    snakecat: () => knot(44) + ground() + beast('cat', 214, 330, 2.1, 'fs') + small(150, 690, 170, 'fo', {arm: 'both'}) + tag(150, 716, 'THOR') + cv('M190 560C220 540 240 536 262 540', 'b', 2.6)
      + cv('M470 676C590 560 590 250 470 130C380 60 220 60 130 130C60 190 36 280 40 370', 'kthick sg', 13) + cv('M470 676C590 560 590 250 470 130C380 60 220 60 130 130C60 190 36 280 40 370', 'kthick so', 7.5) + fl('M26 372C22 398 32 420 44 432C56 420 62 396 56 372Z', 'fo') + cv('M26 372C22 398 32 420 44 432C56 420 62 396 56 372Z') + cv('M44 432l-6 20M44 432l8 18', 'o', 2.4) + fl(circ(38, 392, 3), 'fd')
      + small(500, 690, 130, 'fm') + tag(500, 716, 'LOKI') + truth(cv('M470 610C440 590 420 580 396 580', 'b', 2.4) + tag(330, 250, 'HE KNEW HIM', 'tt')),
    // She'd been dead for nine hundred years, and she'd walked
    seer: () => knot(44) + ground() + cv('M150 690L150 250C150 110 450 110 450 250L450 690', '', 3.2) + cv('M178 690L178 260C178 146 422 146 422 260L422 690', 'b', 2.2) + fl('M300 330L380 690L220 690Z', 'fs') + cv('M300 330L380 690L220 690Z') + fl(circ(300, 320, 38), 'fm') + cv(circ(300, 320, 38)) + cv('M262 330C250 270 350 270 338 330', '', 3) + cv('M286 322l10 0M306 322l10 0', 'k', 3) + cv('M404 690L404 300M392 312l12-18l12 18', 'o') + [230, 270, 330, 372].map((x, k) => cv(`M${x} ${440 + k * 24}l0 ${40}`, 'kline', 2)).join('') + small(90, 690, 90, 'fg') + small(520, 690, 90, 'fo'),
    // What she saw
    kids3: () => knot(44) + ground() + beast('dog', 60, 96, 1.9, 'fs') + crown(290, 190, 1.1, 'o') + cv('M254 176l20-8M254 192l18 4', 'b', 2.4)
      + cv('M70 420C130 340 190 470 250 400C290 356 330 380 344 410', 'kthick sg', 13) + cv('M70 420C130 340 190 470 250 400C290 356 330 380 344 410', 'kthick sm', 7.5) + fl('M334 404C340 388 366 386 376 404C372 420 346 424 334 404Z', 'fm') + cv('M334 404C340 388 366 386 376 404C372 420 346 424 334 404ZM376 404l16-6M376 404l16 6') + hammer(440, 390, 1.1)
      + small(170, 690, 130, 'fb') + fl(circ(170, 578, 17), 'fd') + cv('M170 560a17 17 0 0 1 0 34', 'b', 3) + [250, 300, 350, 400, 450].map((x, k) => small(x, 690, 74 - k * 6, 'fs')).join('') + cv('M200 626L450 640', 'kline', 2.4) + small(545, 690, 120, 'fm') + tag(545, 716, 'LOKI') + truth(cv('M536 560C520 420 500 220 270 130M536 560C520 500 480 460 400 420M530 640C420 600 300 560 196 586', 'b', 2.4) + tag(470, 300, 'THEY’RE HIS', 'tt')),
    // Two of them were easy
    gone: () => knot(44) + cv('M40 330C70 300 100 300 130 330C160 300 190 300 220 330C250 300 280 300 290 326M40 370C70 340 100 340 130 370C160 340 190 340 220 370C250 340 280 340 290 366', 'm') + cv('M170 140C150 180 196 200 176 240C160 270 190 290 180 310', 'kthick sg', 11) + cv('M170 140C150 180 196 200 176 240C160 270 190 290 180 310', 'kthick sm', 6) + fl(circ(170, 134, 10), 'fm') + cv(circ(170, 134, 10)) + small(80, 326, 120, 'fo') + tag(170, 430, 'THE SNAKE')
      + cv('M330 130L380 130L380 210L430 210L430 290L480 290L480 370L530 370L530 450L570 450', '', 3) + small(458, 290, 66, 'fb') + fl(circ(458, 233, 9), 'fd') + cv(circ(458, 233, 9)) + cv('M560 690L560 470C560 440 460 440 460 470L460 690', 'b', 2.4) + tag(396, 500, 'THE GIRL') + ground() + small(140, 690, 130, 'fg', {crown: true}) + tag(140, 716, 'ODIN') + cv('M190 600l60-20M190 616l70 0', 'b', 2.4),
    // A rope made of things that aren't there
    rope: () => knot(44) + ground() + cv(circ(300, 370, 214), 'kthick sg', 15) + cv(circ(300, 370, 214), 'kthick sb', 9) + Array.from({length: 26}, (_, k) => { const a = k * Math.PI / 13, c = Math.cos(a), s = Math.sin(a); return cv(`M${(300 + 205 * c).toFixed(0)} ${(370 + 205 * s).toFixed(0)}L${(300 + 224 * Math.cos(a + .1)).toFixed(0)} ${(370 + 224 * Math.sin(a + .1)).toFixed(0)}`, 'k', 2.4); }).join('') + beast('dog', 196, 280, 2, 'fs')
      + cv('M70 130l14 14M84 120l8 18M100 122l0 18', 'b', 2.6) + tag(104, 176, 'A CAT’S', '') + tag(104, 202, 'FOOTSTEP', '') + cv('M470 110l30 50l-60 0zM486 160l-6 26M500 160l4 24M470 160l-10 20', 'b', 2.4)
      + small(300, 690, 80, 'fm', {arm: 'both'}) + tag(300, 716, 'LOKI') + truth(cv('M276 582C250 560 262 540 286 548C320 560 330 590 304 596C286 600 270 596 276 582', 'b', 3) + tag(462, 640, 'HE TIED IT LOOSE', 'tt')),
  };
})());


/* ---- The carvings of chapter 3 ---- */
Object.assign(ART.SCENES, (() => {
  const {beast, person, runes, knot, cv, fl, circ, tag, both, fern, cloud, hall, ground} = ART, truth = s => `<g class="k-truth">${s}</g>`, small = (x, y, h, c = 'fb', o = {}) => person(x, y, h, {c, ...o});
  const block = (x, y, w = 150, h = 90) => fl(`M${x - w / 2} ${y}l12 ${-h}h${w - 24}l12 ${h}z`, 'fs') + cv(`M${x - w / 2} ${y}l12 ${-h}h${w - 24}l12 ${h}z`), mjol = (x, y, k = 1) => fl(`M${x - 62 * k} ${y}l${10 * k} ${-52 * k}h${104 * k}l${10 * k} ${52 * k}z`, 'fg') + cv(`M${x - 62 * k} ${y}l${10 * k} ${-52 * k}h${104 * k}l${10 * k} ${52 * k}z`, '', 3.2) + cv(`M${x - 8 * k} ${y - 52 * k}v${-74 * k}h${16 * k}v${74 * k}M${x} ${y - 126 * k}a${11 * k} ${11 * k} 0 1 1 1 0`, '', 3) + cv(`M${x - 34 * k} ${y - 26 * k}l${34 * k} ${-14 * k}l${34 * k} ${14 * k}l${-34 * k} ${14 * k}z`, 'b', 2.4);
  const ticks = (x, y, n) => Array.from({length: n}, (_, i) => cv(`M${x + i * 40} ${y}v24M${x + i * 40 + 7} ${y}v24M${x + i * 40 + 14} ${y}v24M${x + i * 40 + 21} ${y}v24M${x + i * 40 - 5} ${y + 20}l32 -16`, 'kline', 2)).join('');
  // A very large horse, and he's got wings. Drawn facing right, k times 100 wide.
  const horse = (x, y, k = 1, c = 'fs') => `<g transform="translate(${x} ${y}) scale(${k})">${[fl('M12 56C10 40 30 36 52 38C62 38 68 34 74 22L80 10L84 16L94 22C98 26 98 32 93 34L84 34C82 44 80 54 74 58C60 66 24 66 12 56Z', c)].join('')}${cv('M12 56C10 40 30 36 52 38C62 38 68 34 74 22L80 10L84 16L94 22C98 26 98 32 93 34L84 34C82 44 80 54 74 58C60 66 24 66 12 56Z', '', 3 / k)}${cv('M20 60L16 78L22 94M30 62L32 80L28 95M62 62L64 80L72 94M72 58L78 74L90 84M12 50C2 52 0 66 4 78M72 24C66 26 60 32 58 38', '', 3 / k)}${fl('M44 42C30 20 14 8 2 4C6 14 8 16 12 18C10 20 12 24 18 26C18 30 22 32 28 32C30 38 36 42 44 42Z', 'fm')}${cv('M44 42C30 20 14 8 2 4C6 14 8 16 12 18C10 20 12 24 18 26C18 30 22 32 28 32C30 38 36 42 44 42Z', '', 2.6 / k)}${fl(circ(86, 22, 1.8), 'fd')}</g>`;
  const mouth = (x, y, r, c = 'fb') => { const w = r * .66, d = `M${x - w} ${y}Q${x} ${y - r * .74} ${x + w} ${y}Q${x} ${y + r * .84} ${x - w} ${y}Z`; return fl(circ(x, y, r), c) + cv(circ(x, y, r), '', 2.4) + fl(d, 'fd') + cv(d, 'o', 3) + cv(`M${x - w * .56} ${y - r * .2}l${w * .18} ${r * .24}l${w * .2} ${-r * .32}l${w * .18} ${r * .3}l${w * .18} ${-r * .3}l${w * .2} ${r * .32}l${w * .18} ${-r * .24}`, 'b', 2); };
  const coin = (x, y) => fl(circ(x, y, 13), 'fg') + cv(circ(x, y, 13), '', 2.2), chair = (x, y, k = 1) => cv(`M${x - 30 * k} ${y}v${-110 * k}M${x - 30 * k} ${y - 50 * k}h${56 * k}v${50 * k}M${x - 30 * k} ${y - 104 * k}h${14 * k}v${54 * k}M${x - 30 * k} ${y - 80 * k}h${14 * k}`, '', 4);
  const lamp = (x, y, k = 1) => cv(`M${x} ${y - 34 * k}a${10 * k} ${10 * k} 0 1 1 .1 0M${x - 14 * k} ${y - 30 * k}h${28 * k}l${4 * k} ${36 * k}h${-36 * k}z`, '', 2.8) + fl(`M${x} ${y - 24 * k}q${12 * k} ${16 * k} 0 ${26 * k}q${-12 * k} ${-10 * k} 0 ${-26 * k}Z`, 'fg') + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(i => { const a = i * Math.PI / 6; return cv(`M${(x + Math.cos(a) * 40 * k).toFixed(0)} ${(y - 12 * k + Math.sin(a) * 40 * k).toFixed(0)}L${(x + Math.cos(a) * 62 * k).toFixed(0)} ${(y - 12 * k + Math.sin(a) * 62 * k).toFixed(0)}`, 'kline', 2.2); }).join('');
  Object.assign(ART, {block, mjol, ticks, horse, lamp, chair});          // the next chapters use these too
  return {
    // Every morning, and then on Thursdays
    tries: () => knot(44) + ticks(70, 84, 12) + ticks(70, 124, 12) + ticks(70, 164, 7) + tag(440, 184, 'THURSDAYS') + ground() + block(330, 690, 230, 130) + mjol(330, 558, 1.15) + small(180, 690, 250, 'fo', {arm: 'out'}) + tag(150, 716, 'THOR') + cv('M300 250v120M270 270v80M360 270v80', 'b', 2.2)
      + truth(small(530, 690, 120, 'fm') + tag(530, 716, 'LOKI') + tag(180, 360, 'SORRY', 'tt') + tag(150, 326, 'SORRY', 'tt')),
    // Heimdall's a very literal man
    anywhere: () => knot(44) + cv('M20 690C150 640 240 560 300 440', 'o', 5) + cv('M44 700C176 648 264 566 324 448', 'b', 5) + cv('M70 708C200 656 288 574 348 456', 'm', 5) + small(118, 650, 170, 'fg') + cv('M150 560q34 -30 60 -24q-6 26 -44 46', '', 3) + tag(110, 716, 'HEIMDALL') + small(270, 500, 84, 'fo')
      + cv('M330 440C400 330 560 380 520 270C490 190 330 250 300 180C284 140 330 104 372 118', 'kline', 3) + fl('M350 190C340 160 380 130 430 134C486 130 540 150 532 186C520 226 470 250 430 240C390 236 358 220 350 190Z', 'fs') + cv('M350 190C340 160 380 130 430 134C486 130 540 150 532 186C520 226 470 250 430 240C390 236 358 220 350 190Z') + cv('M388 142v-40l24 -20l24 20v36M448 138v-30l20 -16l20 16v34') + fl('M402 124h18v16h-18z', 'fg') + cv('M402 124h18v16h-18z', '', 2) + tag(442, 196, 'ANYWHERE') + [[90, 180], [170, 120], [60, 320], [560, 420], [470, 520], [180, 330]].map(([x, y]) => cv(`M${x - 8} ${y}h16M${x} ${y - 8}v16`, 'b', 2)).join(''),
    // She carried them up. Then she carried somebody down
    errand: () => knot(44) + hall(150, 176, 170) + cv('M150 300v-92M136 224l14 -18l14 18', 'b', 3) + [110, 150, 190].map(x => small(x, 380, 66, 'fs')).join('') + horse(150, 330, 3.7) + small(330, 500, 190, 'fb', {arm: 'up'}) + cv('M392 470L420 210M410 232l12 -30l14 28', '', 3.4) + small(400, 486, 92, 'fm') + ground() + cv('M500 540v120M484 640l16 22l16 -22', 'b', 3.4) + tag(500, 716, 'DOWN') + tag(240, 200, 'UP'),
    // Six years old
    lantern: () => knot(44) + cv('M330 690L330 600L400 600L400 510L470 510L470 420L540 420L540 330L590 330', '', 3) + small(230, 690, 330, 'fm', {arm: 'out'}) + fl(circ(230, 408, 42), 'fd') + cv('M230 366a42 42 0 0 1 0 84', 'b', 4) + lamp(352, 490, 1.5) + fl('M116 690v-64q28 -22 56 0v64z', 'fo') + cv('M116 690v-64q28 -22 56 0v64zM128 626q16 -34 32 0', '', 2.8) + ground(40, 330) + horse(60, 130, 1.7) + tag(300, 220, 'BISCUIT'),
    // One of these isn't like the others
    seats: () => knot(44) + [0, 1, 2, 3, 4].flatMap(r => [0, 1, 2, 3, 4, 5].map(c => r === 2 && c === 3 ? '' : mouth(84 + c * 86 + (r % 2 ? 14 : 0), 150 + r * 104, 34, r % 2 ? 'fs' : 'fb'))).join('') + fl(circ(342, 362, 28), 'fm') + cv(circ(342, 362, 28)) + cv('M306 340h72M318 340l6 -34h36l6 34', '', 3) + fl('M318 340l6 -34h36l6 34z', 'fo') + cv('M330 360l6 0M348 360l6 0M334 374h16', 'k', 2.4) + fl('M304 396h76l8 22h-92z', 'fo') + cv('M304 396h76l8 22h-92z') + tag(300, 700, 'ROW NINE, SEAT FOUR') + truth(ticks(196, 716, 2) + ticks(290, 716, 1) + tag(420, 738, 'EVERY NIGHT', 'tt')),
    // Outbid
    bids: () => knot(44) + cv('M300 690V170M210 690h180', '', 4) + cv('M96 300L504 210', '', 4) + cv('M96 300L50 430M96 300L142 430M504 210L446 340M504 210L562 340', 'kline', 2.4) + cv('M36 430h120q-10 34 -60 34t-60 -34z', '', 3) + cv('M432 340h144q-12 38 -72 38t-72 -38z', '', 3)
      + [0, 1, 2, 3].map(i => coin(60 + i * 24, 418)).join('') + [0, 1, 2].map(i => coin(72 + i * 24, 396)).join('') + [0, 1].map(i => coin(84 + i * 24, 374)).join('') + coin(96, 352) + [0, 1, 2, 3, 4].map(i => coin(456 + i * 22, 328)).join('') + [0, 1, 2, 3].map(i => coin(466 + i * 22, 306)).join('') + coin(476, 284) + coin(498, 284) + chair(540, 296, 1) + small(100, 690, 150, 'fm') + tag(100, 716, 'LOKI') + small(505, 690, 150, 'fg') + tag(505, 716, 'THE ARENA') + tag(96, 500, 'TEN') + tag(504, 420, 'ELEVEN') + truth(coin(212, 600) + cv('M194 582l36 36M230 582l-36 36', 'o', 3) + tag(220, 560, 'ONE SHORT', 'tt')),
    // When there was nobody there
    moved: () => knot(44) + cv(circ(300, 150, 40), 'b', 2.8) + fl(circ(300, 150, 40), 'fs') + cv('M262 210L190 600M338 210L410 600', 'kline', 2.4) + ground() + block(300, 690, 270, 150) + mjol(300, 516, 1.5) + cv('M170 526h30M170 540h30M184 500v26M178 520l6 8l6 -8M184 566v-26M178 546l6 -8l6 8', 'o', 2.6) + tag(118, 500, 'A FINGER') + both(cv('M26 690V300q22 -32 44 0v390', 'b', 2.4)),
    // She thought that it was quite funny
    dream: () => knot(44) + cv('M90 300C40 280 50 200 110 200C120 140 220 120 260 160C300 110 420 120 430 180C510 170 550 250 500 300C470 330 130 330 90 300Z', 'b', 3) + small(220, 296, 90, 'fo') + cv('M330 290h110', '', 3) + fl('M330 288q56 -40 110 0z', 'fs') + cv('M330 288q56 -40 110 0', '', 2.6) + cv('M386 268V214M386 240q-22 -8 -26 -26q20 0 26 26M386 226q22 -8 26 -26q-20 0 -26 26', 'm', 2.8) + [376, 392, 384].map((x, i) => fl(circ(x, 212 - i * 7, 5), 'fb')).join('')
      + cv('M250 352l-6 22M226 390l-6 18', 'b', 3) + cv('M60 640V520M60 600H330V640M330 600v-30', '', 4) + fl('M76 598C80 556 300 556 322 598Z', 'fo') + cv('M76 598C80 556 300 556 322 598') + fl(circ(104, 560, 26), 'fb') + cv(circ(104, 560, 26)) + cv('M94 560q6 6 12 0M112 560q6 6 12 0', 'k', 2.2) + tag(190, 690, 'MOTHER')
      + truth(small(452, 690, 190, 'fm') + fl('M392 606h160v84h-160z', 'fs') + cv('M392 690v-84h160v84', '', 3) + fl('M500 588h46v150h-46z', 'fg') + cv('M500 588h46v150h-46zM508 606h30M508 622h30M508 638h30M508 654h30M508 670h30M508 686h30M508 702h30M508 718h30', '', 2) + tag(452, 476, 'THE LIST', 'tt')),
  };
})());


/* ---- The carvings of chapter 4 ---- */
Object.assign(ART.SCENES, (() => {
  const {beast, person, knot, cv, fl, circ, tag, both, cloud, hall, ground, block, mjol, ticks, horse, chair} = ART, truth = s => `<g class="k-truth">${s}</g>`, small = (x, y, h, c = 'fb', o = {}) => person(x, y, h, {c, ...o});
  const bed = (x, y, c = 'fs') => fl(`M${x} ${y}h84v-26q-30 -14 -58 0h-26z`, c) + cv(`M${x} ${y + 8}v-42M${x} ${y}h84v-26q-30 -14 -58 0M${x + 84} ${y + 8}v-34`, '', 2.6) + fl(circ(x + 15, y - 26, 10), 'fb') + cv(circ(x + 15, y - 26, 10), '', 2.2);
  const crib = (x, y, c = 'fo') => fl(`M${x - 74} ${y - 84}h148l-18 74h-112z`, c) + cv(`M${x - 74} ${y - 84}h148l-18 74h-112zM${x - 84} ${y}q84 34 168 0M${x - 30} ${y - 82}l4 70M${x + 30} ${y - 82}l-4 70`, '', 3), babe = (x, y, open) => fl(circ(x, y, 25), 'fb') + cv(circ(x, y, 25)) + cv(open ? `M${x - 12} ${y - 7}l7 4M${x + 12} ${y - 7}l-7 4` : `M${x - 13} ${y - 3}q5 5 10 0M${x + 3} ${y - 3}q5 5 10 0`, 'k', 2.4) + (open ? fl(circ(x, y + 9, 8), 'fd') : cv(`M${x - 5} ${y + 11}q5 4 10 0`, 'k', 2.2));
  const list = (x, y, w, h, n = 12) => fl(`M${x} ${y}h${w}v${h}h${-w}z`, 'fg') + cv(`M${x} ${y}h${w}v${h}h${-w}z`, '', 3) + Array.from({length: n}, (_, i) => cv(`M${x + 12} ${y + 20 + i * (h - 26) / n}h${w - 24 - (i * 7 % 3) * 8}`, '', 2)).join('');
  const tree = (x, y, h) => cv(`M${x} ${y}V${y - h}M${x} ${y - h * .4}l46 -44M${x} ${y - h * .5}l-52 -36M${x} ${y - h * .66}l38 -46M${x} ${y - h * .74}l-40 -40M${x} ${y - h * .88}l22 -34`, 'kline', 5), weed = (x, y, k = 1) => cv(`M${x} ${y + 34 * k}q${-6 * k} ${-24 * k} 0 ${-50 * k}M${x} ${y + 6 * k}q${-30 * k} 0 ${-38 * k} ${-24 * k}q${28 * k} ${-4 * k} ${38 * k} ${24 * k}M${x} ${y}q${30 * k} ${-2 * k} ${38 * k} ${-28 * k}q${-30 * k} 0 ${-38 * k} ${28 * k}M${x} ${y - 16 * k}q${-14 * k} ${-18 * k} 0 ${-38 * k}q${14 * k} ${18 * k} 0 ${38 * k}`, 'm', 3) + fl(circ(x - 7 * k, y + 14 * k, 7 * k), 'fb') + fl(circ(x + 9 * k, y + 16 * k, 7 * k), 'fb');
  const flake = (x, y, r = 9) => cv(`M${x - r} ${y}h${2 * r}M${x - r * .5} ${y - r * .86}l${r} ${r * 1.72}M${x + r * .5} ${y - r * .86}l${-r} ${r * 1.72}`, 'b', 2);
  return {
    // One each
    beds: () => knot(44) + [0, 1, 2, 3].flatMap(r => [0, 1, 2, 3, 4].map(c => r === 3 && c > 2 ? '' : bed(48 + c * 104, 170 + r * 116, (r + c) % 3 ? 'fs' : 'fo'))).join('') + small(500, 690, 190, 'fm', {arm: 'out', crown: 1}) + cv('M560 552v-26', '', 4) + fl('M560 520q12 -16 0 -30q-12 14 0 30z', 'fg') + ground() + tag(230, 660, 'FOUR HUNDRED AND ELEVEN') + tag(500, 716, 'MOTHER'),
    // He's been up for a while
    awake: () => knot(44) + cv('M70 130h170v210h-170zM155 130v210M70 235h170', 'kline', 3) + fl(circ(196, 180, 22), 'fg') + cv(circ(196, 180, 22), '', 2.4) + ground() + cv('M250 690V540H560V690M250 560h310', '', 5) + fl('M250 540h310v20h-310z', 'fo') + small(180, 690, 230, 'fb', {arm: 'out'}) + list(350, 470, 90, 70, 4) + cv('M500 540v-40', '', 5) + fl('M500 494q14 -20 0 -38q-14 18 0 38z', 'fg') + cv('M500 494q14 -20 0 -38q-14 18 0 38z', '', 2.4) + tag(180, 716, 'LOKI')
      + truth(fl(circ(112, 180, 16), 'fg') + fl(circ(112, 290, 16), 'fg') + tag(330, 180, 'THREE NIGHTS', 'tt') + list(352, 560, 88, 128, 9) + tag(396, 716, 'M', 'tt')),
    // There was nobody left in the house but her
    cradles: () => knot(44) + cv('M210 90h180v170h-180zM300 90v170M210 175h180', 'kline', 3) + fl('M330 260v-70q0 -40 42 -40t42 40v70z', 'fs') + cv('M330 260v-70q0 -40 42 -40t42 40v70M356 196h2M386 196h2M356 222q16 -10 30 0', '', 3) + small(300, 600, 250, 'fm', {arm: 'both', crown: 1}) + ground() + babe(140, 592, true) + crib(140, 690) + babe(460, 592) + crib(460, 690, 'fs') + cv('M84 540l-20 -20M70 570l-28 -8M110 520l-8 -28', 'o', 3) + tag(140, 736, 'MY BROTHER') + truth(tag(460, 736, 'NOT ME', 'tt') + cv('M430 540q30 -30 60 0', 'b', 3)),
    // Everything that swore
    swore: () => knot(44) + small(300, 470, 210, 'fm', {arm: 'both', crown: 1}) + beast('hare', 60, 380, .9) + beast('raven', 440, 370, .9, 'fs', true) + beast('goat', 60, 560, 1.1, 'fb') + beast('snake', 430, 570, 1.1, 'fm', true) + fl('M80 250q-24 -50 16 -92q6 22 18 20q-4 -34 16 -58q8 36 28 54q24 40 -4 76z', 'fo') + cv('M80 250q-24 -50 16 -92q6 22 18 20q-4 -34 16 -58q8 36 28 54q24 40 -4 76z', '', 3) + cv('M430 250q20 -70 74 -76q44 0 40 44q-18 -20 -40 -6q-20 18 4 38h-78z', 'b', 3.4) + cv('M250 690l24 -190M262 690l6 -30M330 690l24 -190M318 520l36 -20l8 34', 'kline', 3) + ground() + tag(300, 236, 'EVERYTHING')
      + truth(cv('M236 690v-96q64 -56 128 0v96', 'b', 4) + weed(300, 560, .8) + tag(300, 716, 'ALMOST', 'tt')),
    // Nobody'd asked her who she was
    oldwoman: () => knot(44) + cv('M60 690V330q90 -90 180 0v360', '', 5) + ground() + fl('M118 690v-96q-4 -70 52 -74q56 4 52 74v96z', 'fs') + cv('M118 690v-96q-4 -70 52 -74q56 4 52 74v96M150 560q20 -24 40 0v34q-20 18 -40 0z', '', 3) + cv('M162 578h2M178 578h2', 'k', 3) + small(400, 690, 250, 'fb', {arm: 'out'}) + list(300, 520, 62, 164, 9) + tag(400, 716, 'LOKI') + tag(170, 716, 'AN OLD WOMAN')
      + truth(tree(330, 330, 200) + small(270, 330, 110, 'fm') + small(390, 330, 110, 'fb') + cv('M288 270h84', '', 3) + beast('dog', 430, 262, .66, 'fs') + beast('snake', 480, 180, .6, 'fm') + small(540, 330, 66, 'fo') + tag(420, 366, 'A LONG TIME AGO', 'tt')),
    // I've tried
    blank: () => knot(44) + knot(712),
    // He heard all of it
    behind: () => knot(44) + tree(90, 690, 520) + tree(250, 690, 420) + tree(470, 690, 560) + ground() + small(170, 690, 210, 'fo', {arm: 'out'}) + fl('M296 690v-60q30 -56 60 0v60z', 'fs') + cv('M296 690v-60q30 -56 60 0v60', '', 3) + fl(circ(326, 612, 17), 'fb') + cv(circ(326, 612, 17), '', 2.6) + [[60, 200], [160, 130], [320, 220], [400, 130], [540, 200], [560, 420], [40, 420], [380, 420]].map(([x, y]) => flake(x, y)).join('') + tag(170, 716, 'THOR') + truth(small(516, 690, 190, 'fb') + tag(516, 716, 'ME', 'tt') + cv('M440 640q26 -10 44 -30', 'o', 2.4)),
    // Every day
    blankets: () => knot(44) + ticks(80, 96, 11) + ticks(80, 136, 11) + ground() + small(420, 690, 270, 'fm', {arm: 'out', crown: 1}) + [0, 1, 2, 3, 4].map(i => fl(`M${90 + i * 6} ${690 - i * 34}q100 -40 ${200 - i * 12} 0v-34q-100 -40 ${-200 + i * 12} 0z`, ['fs', 'fo', 'fb', 'fm', 'fg'][i]) + cv(`M${90 + i * 6} ${690 - i * 34}q100 -40 ${200 - i * 12} 0v-34q-100 -40 ${-200 + i * 12} 0z`, '', 2.8)).join('') + fl(circ(190, 470, 36), 'fb') + cv(circ(190, 470, 36)) + cv('M174 466h3M202 466h3M178 486h24', 'k', 3) + tag(190, 400, 'ARE YOU COLD?') + truth(cv('M480 260l24 40l-30 10l30 30M510 256l10 44l28 4M470 306l-20 30', 'o', 4) + tag(500, 236, 'A CUP', 'tt')),
    // He still answered to Biscuit
    ride: () => knot(44) + cv('M30 300H170V370H290V440H410V510H530V580H590', '', 4) + horse(130, 262, 1.9) + small(214, 300, 92, 'fo') + small(262, 296, 86, 'fs') + cv('M520 400v90M504 472l16 22l16 -22', 'b', 3.4) + ground() + small(110, 690, 200, 'fb') + tag(110, 716, 'LOKI') + tag(440, 250, 'BISCUIT') + truth(cv('M330 640v-66h34v44q24 4 24 26q0 14 -20 14h-28q-10 -4 -10 -18z', '', 3.4) + fl('M330 640v-66h34v44q24 4 24 26q0 14 -20 14h-28q-10 -4 -10 -18z', 'fm') + cv('M430 640v-66h34v44q24 4 24 26q0 14 -20 14h-28q-10 -4 -10 -18z', '', 3.4) + fl('M430 640v-66h34v44q24 4 24 26q0 14 -20 14h-28q-10 -4 -10 -18z', 'fo') + cv('M330 590h34M430 590h34', 'b', 3) + tag(410, 700, 'SOCKS', 'tt')),
    // It got as far as his eye
    tear: () => knot(44) + cv('M110 330Q300 150 490 330Q300 470 110 330Z', '', 5) + fl('M110 330Q300 150 490 330Q300 470 110 330Z', 'fb') + fl(circ(300, 316, 66), 'fm') + cv(circ(300, 316, 66), '', 4) + fl(circ(300, 316, 28), 'fd') + cv('M90 240Q300 70 510 240', '', 8) + fl('M300 420l34 70l-34 60l-34 -60z', 'fs') + cv('M300 420l34 70l-34 60l-34 -60zM300 420v130M266 490h68', 'b', 3.4) + [[210, 500], [390, 500], [240, 600], [360, 600], [300, 640]].map(([x, y]) => flake(x, y, 11)).join('') + truth(ticks(200, 660, 1) + ticks(330, 660, 1) + tag(290, 716, 'TWO DAYS', 'tt')),
    // Three years
    winter: () => knot(44) + hall(300, 470, 260) + cv('M60 560Q200 500 300 520T560 540', 'b', 4) + cv('M40 620Q180 570 320 600T570 600', 'b', 4) + ground() + Array.from({length: 26}, (_, i) => flake(56 + (i * 173) % 490, 92 + (i * i * 37 + i * 53) % 320, 7 + i % 4)).join('') + [0, 1, 2].map(i => cv(`M${220 + i * 80} 650v26M${207 + i * 80} 656l26 14M${233 + i * 80} 656l-26 14`, '', 3)).join('') + tag(300, 716, 'THREE WINTERS') + truth(list(420, 150, 120, 200, 9) + cv('M330 250h86M392 236l26 14l-26 14', 'o', 5) + tag(480, 138, 'M', 'tt') + weed(290, 256, .9)),
  };
})());


/* ---- The carvings of chapter 5 ---- */
Object.assign(ART.SCENES, (() => {
  const {beast, person, knot, cv, fl, circ, tag, both, hall, ground, mjol, chair} = ART, truth = s => `<g class="k-truth">${s}</g>`, small = (x, y, h, c = 'fb', o = {}) => person(x, y, h, {c, ...o});
  const flake = (x, y, r = 9) => cv(`M${x - r} ${y}h${2 * r}M${x - r * .5} ${y - r * .86}l${r} ${r * 1.72}M${x + r * .5} ${y - r * .86}l${-r} ${r * 1.72}`, 'b', 2), drift = (n, x0, y0, w, h) => Array.from({length: n}, (_, i) => flake(x0 + (i * 173) % w, y0 + (i * i * 37 + i * 53) % h, 6 + i % 4)).join('');
  const fire = (x, y, k = 1, c = 'fo') => fl(`M${x - 26 * k} ${y}q${-22 * k} ${-46 * k} ${14 * k} ${-86 * k}q${4 * k} ${22 * k} ${16 * k} ${20 * k}q${-2 * k} ${-34 * k} ${18 * k} ${-58 * k}q${4 * k} ${40 * k} ${20 * k} ${58 * k}q${18 * k} ${36 * k} ${-8 * k} ${66 * k}z`, c) + cv(`M${x - 26 * k} ${y}q${-22 * k} ${-46 * k} ${14 * k} ${-86 * k}q${4 * k} ${22 * k} ${16 * k} ${20 * k}q${-2 * k} ${-34 * k} ${18 * k} ${-58 * k}q${4 * k} ${40 * k} ${20 * k} ${58 * k}q${18 * k} ${36 * k} ${-8 * k} ${66 * k}z`, '', 3);
  const cave = (x, y, k = 1) => fl(`M${x - 46 * k} ${y}q${-4 * k} ${-84 * k} ${46 * k} ${-88 * k}q${50 * k} ${4 * k} ${46 * k} ${88 * k}z`, 'fd') + cv(`M${x - 46 * k} ${y}q${-4 * k} ${-84 * k} ${46 * k} ${-88 * k}q${50 * k} ${4 * k} ${46 * k} ${88 * k}M${x - 66 * k} ${y}q${4 * k} ${-112 * k} ${66 * k} ${-116 * k}q${62 * k} ${4 * k} ${66 * k} ${116 * k}`, '', 3), logs = (x, y) => [0, 1, 2, 3, 4, 5].map(i => { const q = i < 3 ? i : i < 5 ? i - 2.5 : 1, r = i < 3 ? 0 : i < 5 ? 1 : 2; return fl(circ(x + q * 34, y - 16 - r * 29, 16), 'fo') + cv(circ(x + q * 34, y - 16 - r * 29, 16) + circ(x + q * 34, y - 16 - r * 29, 6), '', 2.4); }).join('');
  const trunk = (x1, x2, y) => cv(`M${x1 - 60} ${y}Q${x1 + 4} ${y - 60} ${x1} 100M${x2 + 60} ${y}Q${x2 - 4} ${y - 60} ${x2} 100`, '', 5) + [.22, .45, .7].map((q, i) => cv(`M${x1 + (x2 - x1) * q} 110q${8 - i * 7} 60 0 130`, 'kline', 3)).join(''), way = (x, y, w, h, c = 'fd') => fl(`M${x - w} ${y}V${y - h * .7}Q${x - w} ${y - h} ${x} ${y - h}Q${x + w} ${y - h} ${x + w} ${y - h * .7}V${y}Z`, c) + cv(`M${x - w} ${y}V${y - h * .7}Q${x - w} ${y - h} ${x} ${y - h}Q${x + w} ${y - h} ${x + w} ${y - h * .7}V${y}`, '', 4);
  const goose = (x, y, k = 1, c = 'fb') => fl(`M${x - 46 * k} ${y - 26 * k}q${10 * k} ${-34 * k} ${52 * k} ${-30 * k}q${22 * k} ${-6 * k} ${20 * k} ${-46 * k}q${0} ${-22 * k} ${18 * k} ${-22 * k}l${20 * k} ${10 * k}l${-18 * k} ${4 * k}q${4 * k} ${66 * k} ${-24 * k} ${92 * k}q${-40 * k} ${20 * k} ${-68 * k} ${-8 * k}z`, c) + cv(`M${x - 46 * k} ${y - 26 * k}q${10 * k} ${-34 * k} ${52 * k} ${-30 * k}q${22 * k} ${-6 * k} ${20 * k} ${-46 * k}q0 ${-22 * k} ${18 * k} ${-22 * k}l${20 * k} ${10 * k}l${-18 * k} ${4 * k}q${4 * k} ${66 * k} ${-24 * k} ${92 * k}q${-40 * k} ${20 * k} ${-68 * k} ${-8 * k}zM${x - 4 * k} ${y - 12 * k}v${12 * k}h${10 * k}M${x + 14 * k} ${y - 14 * k}v${14 * k}h${10 * k}`, '', 2.8);
  const grass = (x0, x1, y = 690) => Array.from({length: Math.round((x1 - x0) / 17)}, (_, i) => cv(`M${x0 + i * 17} ${y}q${i % 2 ? 4 : -4} -12 ${i % 3 * 4 - 4} ${-20 - i * 7 % 12}`, 'm', 2.2)).join(''), step = () => cv('M60 690H540M100 690v-34H500v34', '', 4), sun = (x, y, r) => fl(circ(x, y, r), 'fg') + cv(circ(x, y, r), '', 3) + Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return cv(`M${(x + Math.cos(a) * (r + 12)).toFixed(0)} ${(y + Math.sin(a) * (r + 12)).toFixed(0)}L${(x + Math.cos(a) * (r + 30)).toFixed(0)} ${(y + Math.sin(a) * (r + 30)).toFixed(0)}`, '', 3); }).join('');
  const eye5 = drop => cv('M110 330Q300 150 490 330Q300 470 110 330Z', '', 5) + fl('M110 330Q300 150 490 330Q300 470 110 330Z', 'fb') + fl(circ(300, 316, 66), 'fm') + cv(circ(300, 316, 66), '', 4) + fl(circ(300, 316, 28), 'fd') + cv('M90 240Q300 70 510 240', '', 8) + drop, tear5 = (x, y, k = 1) => fl(`M${x} ${y}q${30 * k} ${44 * k} 0 ${66 * k}q${-30 * k} ${-22 * k} 0 ${-66 * k}z`, 'fm') + cv(`M${x} ${y}q${30 * k} ${44 * k} 0 ${66 * k}q${-30 * k} ${-22 * k} 0 ${-66 * k}z`, 'b', 3);
  const lantern = (x, y, k = 1) => fl(circ(x, y, 6 * k), 'fg') + cv(circ(x, y, 6 * k), '', 2) + [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return cv(`M${(x + Math.cos(a) * 11 * k).toFixed(0)} ${(y + Math.sin(a) * 11 * k).toFixed(0)}L${(x + Math.cos(a) * 18 * k).toFixed(0)} ${(y + Math.sin(a) * 18 * k).toFixed(0)}`, '', 1.8); }).join('');
  return {
    // Three winters
    winters: () => knot(44) + drift(26, 56, 84, 490, 250) + cv('M70 690V420H530V690M50 430L300 300L550 430', '', 5) + ground() + fire(300, 690, 1.35) + cv('M262 690l76 -20M338 690l-76 -20', 'o', 6) + cv('M196 690v-70h60M206 620l-14 -40M420 690l-30 -70h-40', 'kline', 5) + chair(150, 690, 1.05) + small(452, 690, 130, 'fo') + tag(300, 720, 'WE BURNED THE TABLES') + truth(logs(484, 690) + cv('M560 640q14 -30 -6 -60', 'b', 3) + tag(470, 530, 'FROM A CAVE', 'tt')),
    // He was looking for an old woman
    looking: () => knot(44) + [[130, 260], [300, 230], [470, 260], [90, 430], [500, 430]].map(([x, y]) => cave(x, y, .9)).join('') + cv('M40 270H560M30 440H190M410 440H570', 'kline', 3) + ground() + drift(12, 60, 100, 480, 60) + small(230, 690, 230, 'fo', {arm: 'out'}) + small(400, 690, 200, 'fb', {arm: 'up'}) + tag(230, 716, 'THOR') + tag(400, 716, 'LOKI') + tag(300, 346, 'NINETY-ONE') + truth([[130, 260], [300, 230], [470, 260], [90, 430], [500, 430]].map(([x, y]) => cv(`M${x - 20} ${y - 52}l40 40M${x + 20} ${y - 52}l-40 40`, 'o', 5)).join('') + tag(300, 384, 'NOT THIS ONE', 'tt')),
    // One thing a king is for
    lap: () => knot(44) + cv(circ(470, 150, 44), 'b', 2.6) + fl(circ(470, 150, 44), 'fb') + drift(12, 50, 100, 340, 180) + fl('M60 690Q110 560 300 548T540 690Z', 'fs') + cv('M40 690H560M60 690Q110 560 300 548T540 690', '', 4) + small(214, 566, 210, 'fm', {arm: 'out', crown: 1}) + beast('dog', 246, 318, 2.7, 'fs', true) + cv('M150 560h190', '', 3) + tag(214, 610, 'FATHER') + tag(410, 610, 'FEN') + truth(fl('M470 690q-6 -70 46 -74q50 6 44 74z', 'fs') + cv('M470 690q-6 -70 46 -74q50 6 44 74', '', 4) + small(538, 640, 84, 'fb') + tag(450, 722, 'BEHIND A ROCK', 'tt')),
    // Nobody was allowed to make one single sound
    inside: () => knot(44) + trunk(110, 490, 690) + ground() + [0, 1, 2, 3, 4].flatMap(r => Array.from({length: 7 + r % 2}, (_, i) => small(148 + i * (304 / (6 + r % 2)), 330 + r * 82, 74, ['fb', 'fm', 'fo', 'fs'][(i * 3 + r) % 4]))).join('') + fl('M236 118h128v66h-128z', 'fb') + cv('M236 118h128v66h-128zM300 184v60', '', 3.4) + `<text class="k-tag" style="fill:#17161b;opacity:1;font-size:32px" x="300" y="163" text-anchor="middle">SHHH</text>` + tag(300, 722, 'THREE THOUSAND OF THEM'),
    // She'd hurt her arm
    posts: () => knot(44) + trunk(110, 490, 690) + ground() + way(300, 690, 96, 330, 'fg') + small(300, 690, 230, 'fo', {arm: 'out'}) + cv('M352 480l36 -20l-8 96', 'b', 4) + cv('M262 520q30 26 62 8', 'b', 5) + tag(300, 716, 'SIF') + truth(fl(circ(300, 574, 13), 'fg') + cv(circ(300, 574, 13), '', 2.6) + [0, 1, 2, 3, 4, 5, 6, 7].map(i => { const a = i * Math.PI / 4; return cv(`M${(300 + Math.cos(a) * 22).toFixed(0)} ${(574 + Math.sin(a) * 22).toFixed(0)}L${(300 + Math.cos(a) * 34).toFixed(0)} ${(574 + Math.sin(a) * 34).toFixed(0)}`, '', 2.6); }).join('')),
    // Right at the front
    front: () => knot(44) + cv('M40 460Q300 380 560 460M40 500Q300 420 560 500', 'kline', 4) + ground() + small(180, 690, 260, 'fo', {arm: 'up'}) + tag(180, 716, 'THOR') + [360, 440, 520].map((x, i) => fire(x, 690, 1.1 + i % 2 * .3)).join('') + truth(cv('M300 380h46v-44h46v-44h46v-44h46v-44h70', '', 5) + small(414, 292, 104, 'fb', {arm: 'out'}) + goose(500, 204, .8) + tag(420, 430, 'THE BACK STAIRS', 'tt')),
    // Ten
    nine: () => knot(44) + drift(22, 50, 90, 500, 200) + way(300, 330, 48, 130, 'fg') + cv('M250 330H350', '', 4) + Array.from({length: 9}, (_, i) => { const y = 664 - i * 35, k = 1 - i * .075, x = 300 + (i % 2 ? 1 : -1) * 20 * k; return fl(`M${x - 9 * k} ${y}q0 ${-22 * k} ${9 * k} ${-22 * k}t${9 * k} ${22 * k}q${-9 * k} ${9 * k} ${-18 * k} 0z`, 'fm') + cv(`M${x - 9 * k} ${y}q0 ${-22 * k} ${9 * k} ${-22 * k}t${9 * k} ${22 * k}q${-9 * k} ${9 * k} ${-18 * k} 0z`, '', 2.2); }).join('') + ground() + tag(300, 720, 'NINE') + truth(small(452, 470, 150, 'fb', {arm: 'both'}) + `<g transform="rotate(-86 452 330)">${small(452, 432, 190, 'fo')}</g>` + fl('M400 316h112v48h-112z', 'fm') + cv('M400 316h112v48h-112z', 'b', 3) + tag(470, 506, 'AND ONE MORE', 'tt')),
    // It didn't weigh anything at all
    lifted: () => knot(44) + sun(362, 250, 74) + mjol(362, 290, 1.15) + small(300, 690, 330, 'fb', {arm: 'up'}) + cv('M376 398L362 292', '', 5) + ground() + way(120, 690, 66, 230, 'fg') + tag(300, 716, 'ME'),
    // He's got very good ears
    finger: () => knot(44) + small(300, 690, 540, 'fo', {arm: 'down'}) + [[222, 150], [262, 118], [300, 104], [338, 118], [378, 150]].map(([x, y], i) => fire(x, y + 40, .5 + (i % 2) * .16, 'fg')).join('') + cv('M276 214q6 -6 12 0M312 214q6 -6 12 0', 'k', 4) + ground() + trunk(478, 548, 690) + way(513, 690, 17, 60, 'fg') + tag(300, 722, 'SURT') + truth(cv('M392 330Q330 330 304 262', 'b', 13) + fl(circ(302, 252, 13), 'fb') + cv('M302 252v-26', 'b', 9) + tag(130, 250, 'SHH', 'tt')),
    // It's only a small one
    house: () => knot(44) + sun(120, 170, 40) + hall(320, 560, 330) + cv('M30 560H570', '', 4) + grass(40, 560, 640) + grass(48, 560, 700) + cv('M330 470v14M330 500v14M330 530v12', 'b', 4) + cv('M306 560h48l-6 -20h-36z', '', 3) + fl('M306 560h48l-6 -20h-36z', 'fm') + tag(320, 600, 'IT LEAKS'),
    // What's left of the treasure
    doorstop: () => knot(44) + cv('M150 690V230Q260 120 370 230V690', '', 6) + fl('M160 690V236Q260 134 360 236V690Z', 'fd') + fl('M370 690V236L470 190V670Z', 'fo') + cv('M370 690V236L470 190V670ZM370 320l100 -20M370 590l100 -8', '', 4) + mjol(430, 700, .8) + step() + tag(250, 722, 'ALL THERE IS') + truth(small(534, 690, 128, 'fg', {arm: 'both'}) + fl(circ(250, 640, 24), 'fm') + cv(circ(250, 640, 24) + 'M228 632q22 14 44 0', '', 3) + tag(250, 590, 'TUESDAY', 'tt') + cv('M520 560q-30 -34 -66 -10M462 540l-10 12l14 8', 'b', 3)),
    // Even the bad bits
    frog: () => knot(44) + ground() + fl('M150 690q-60 -20 -40 -110q20 -96 130 -108q22 -50 62 -28q32 -16 48 22q74 40 70 132q-6 70 -60 92z', 'fm') + cv('M150 690q-60 -20 -40 -110q20 -96 130 -108q22 -50 62 -28q32 -16 48 22q74 40 70 132q-6 70 -60 92M170 610q100 60 200 0', '', 4) + fl(circ(262, 470, 15), 'fb') + fl(circ(336, 474, 15), 'fb') + cv(circ(262, 470, 15) + circ(336, 474, 15), '', 3) + fl(circ(264, 472, 6), 'fd') + fl(circ(334, 476, 6), 'fd') + cv('M150 690h-40l-16 -14M360 690h44l14 -14', '', 4) + mjol(490, 640, .66) + cv('M414 600q40 -10 66 6', '', 4) + cv('M190 250Q300 170 410 250', 'kline', 3) + tag(300, 250, 'TELL HER') + tag(250, 722, 'MY BROTHER'),
    // On Thursdays
    sill: () => knot(44) + fl('M210 170h260v250h-260z', 'fg') + cv('M210 170h260v250h-260zM340 170v250M210 295h260M190 430h300v20h-300z', '', 5) + small(300, 420, 170, 'fo', {arm: 'out'}) + small(410, 420, 150, 'fm') + fl('M336 330q26 -26 60 0v14h-60z', 'fb') + cv('M336 330q26 -26 60 0v14h-60z', '', 2.6) + cv('M210 295h260M340 170v250', '', 4) + ground() + small(150, 690, 200, 'fb', {arm: 'up'}) + cv('M120 690v-14h60v14', '', 3) + tag(150, 720, 'ME') + tag(420, 560, 'THURSDAYS'),
    // It's getting cold out here
    dusk: () => knot(44) + sun(430, 300, 62) + cv('M40 360Q300 300 560 360', '', 4) + grass(60, 200, 356) + cv('M40 690H560M60 690v-46H540v46M90 644v-40H510v40', '', 5) + small(230, 604, 220, 'fb') + small(350, 604, 130, 'fg') + cv('M262 520q34 20 66 8', 'b', 3) + tag(230, 716, 'ME') + tag(352, 716, 'YOU') + truth(tag(190, 250, 'NEVER COLD', 'tt')),
    // It isn't raining
    close: () => knot(44) + eye5('') + tear5(300, 404, .7) + ground() + truth(tear5(300, 500, 1) + tear5(276, 600, .6) + tear5(330, 610, .5) + grass(220, 390) + tag(300, 722, 'THREE YEARS LATE', 'tt')),
    // Can you hear that?
    thaw: () => knot(44) + cv('M40 100H560', '', 5) + [80, 150, 214, 290, 352, 430, 500].map((x, i) => fl(`M${x - 13} 102h26l-13 ${50 + i * 37 % 44}z`, 'fm') + cv(`M${x - 13} 102h26l-13 ${50 + i * 37 % 44}z`, 'b', 2.6) + (i % 2 ? '' : tear5(x, 180 + i * 37 % 44, .3))).join('') + cv('M40 690Q160 640 260 520T560 330', '', 5) + grass(50, 130, 684) + Array.from({length: 8}, (_, i) => { const x = 540 - i * 42, y = 338 + i * i * 2.6 + i * 14, h = 40 + i * 9; return small(x, y, h, ['fs', 'fm', 'fb', 'fs', 'fm', 'fs', 'fo', 'fm'][i]) + lantern(x - h * .34, y - h * .62, .6 + i * .07); }).join('') + tag(400, 640, 'SOMEBODY’S SINGING'),
  };
})());


/* ---- The carvings of what he left out ---- */
Object.assign(ART.SCENES, (() => {
  const {beast, person, knot, cv, fl, circ, tag, hall, ground, cloud} = ART, truth = s => `<g class="k-truth">${s}</g>`, small = (x, y, h, c = 'fb', o = {}) => person(x, y, h, {c, ...o});
  const lies = (s, a, x, y) => `<g transform="rotate(${a} ${x} ${y})">${s}</g>`, sun = (x, y, r, c = 'fg') => fl(circ(x, y, r), c) + cv(circ(x, y, r), '', 3) + Array.from({length: 12}, (_, i) => { const a = i * Math.PI / 6; return cv(`M${(x + Math.cos(a) * (r + 12)).toFixed(0)} ${(y + Math.sin(a) * (r + 12)).toFixed(0)}L${(x + Math.cos(a) * (r + 28)).toFixed(0)} ${(y + Math.sin(a) * (r + 28)).toFixed(0)}`, '', 3); }).join('');
  const ears = (x0, x1, y = 690, h = 60) => Array.from({length: Math.round((x1 - x0) / 22)}, (_, i) => { const x = x0 + i * 22, q = h + i * 17 % 26; return cv(`M${x} ${y}q${i % 2 ? 6 : -6} ${-q * .6} ${i % 3 * 4 - 4} ${-q}`, '', 2.4) + fl(`M${x + i % 3 * 4 - 4} ${y - q}q-7 -14 0 -30q7 16 0 30z`, 'fg'); }).join('');
  const snip = (x, y, k = 1, a = 0) => lies(fl(circ(x - 50 * k, y - 20 * k, 17 * k), 'fo') + fl(circ(x - 50 * k, y + 20 * k, 17 * k), 'fo') + cv(circ(x - 50 * k, y - 20 * k, 17 * k) + circ(x - 50 * k, y + 20 * k, 17 * k), '', 4 * k) + cv(`M${x - 36 * k} ${y - 12 * k}L${x + 62 * k} ${y + 20 * k}M${x - 36 * k} ${y + 12 * k}L${x + 62 * k} ${y - 20 * k}`, 'b', 6 * k), a, x, y);
  const jar = (x, y, t, on) => (on ? fl(`M${x - 32} ${y - 6}V${y - 46}H${x + 32}V${y - 6}Q${x + 32} ${y} ${x + 26} ${y}H${x - 26}Q${x - 32} ${y} ${x - 32} ${y - 6}Z`, on) : '') + cv(`M${x - 26} ${y}Q${x - 32} ${y} ${x - 32} ${y - 6}V${y - 66}Q${x - 32} ${y - 80} ${x - 18} ${y - 82}V${y - 96}H${x + 18}V${y - 82}Q${x + 32} ${y - 80} ${x + 32} ${y - 66}V${y - 6}Q${x + 32} ${y} ${x + 26} ${y}ZM${x - 22} ${y - 96}H${x + 22}`, '', 3.4) + `<text class="k-tag" style="font-size:15px" x="${x}" y="${y + 24}" text-anchor="middle">${t}</text>`;
  const horse = (x, y, k = 1, c = 'fm', legs = 4, sit = false) => { const L = legs > 4 ? [[-62, -14], [-48, -6], [-34, 0], [-20, 6], [28, -6], [42, 0], [56, 6], [70, 14]] : [[-58, -6], [-36, 2], [34, -2], [56, 6]], d = `M${x - 76 * k} ${y - 118 * k}Q${x - 82 * k} ${y - 70 * k} ${x - 52 * k} ${y - 66 * k}H${x + 52 * k}Q${x + 80 * k} ${y - 72 * k} ${x + 78 * k} ${y - 112 * k}L${x + 104 * k} ${y - 160 * k}L${x + 140 * k} ${y - 142 * k}Q${x + 150 * k} ${y - 154 * k} ${x + 138 * k} ${y - 166 * k}L${x + 108 * k} ${y - 196 * k}L${x + 100 * k} ${y - 214 * k}L${x + 90 * k} ${y - 196 * k}Q${x + 66 * k} ${y - 180 * k} ${x + 48 * k} ${y - 120 * k}Z`;
    return fl(d, c) + cv(d, '', 3.4) + L.map(([a, b]) => cv(`M${x + a * k} ${y - 68 * k}L${x + (a + b) * k} ${y}h${9 * k}`, '', 4)).join('') + cv(`M${x - 76 * k} ${y - 114 * k}Q${x - 112 * k} ${y - 104 * k} ${x - 104 * k} ${y - 50 * k}M${x + 92 * k} ${y - 192 * k}Q${x + 60 * k} ${y - 172 * k} ${x + 50 * k} ${y - 124 * k}`, 'o', 5) + fl(circ(x + 108 * k, y - 172 * k, 4 * k), 'fd'); };
  const pup = (x, y, k = 1) => beast('dog', x, y - 90 * k, k, 'fs'), door = (x, y, w, h, c = 'fd') => fl(`M${x - w} ${y}V${y - h * .7}Q${x - w} ${y - h} ${x} ${y - h}Q${x + w} ${y - h} ${x + w} ${y - h * .7}V${y}Z`, c) + cv(`M${x - w} ${y}V${y - h * .7}Q${x - w} ${y - h} ${x} ${y - h}Q${x + w} ${y - h} ${x + w} ${y - h * .7}V${y}`, '', 4);
  const apple = (x, y, k = 1, c = 'fg') => { const d = `M${x} ${y - 20 * k}q${-14 * k} ${-10 * k} ${-25 * k} ${4 * k}q${-10 * k} ${24 * k} ${12 * k} ${42 * k}q${13 * k} ${6 * k} ${26 * k} 0q${22 * k} ${-18 * k} ${12 * k} ${-42 * k}q${-11 * k} ${-14 * k} ${-25 * k} ${-4 * k}z`; return fl(d, c) + cv(d + `M${x} ${y - 20 * k}q0 ${-12 * k} ${8 * k} ${-18 * k}`, '', 2.6); };
  const eye = (x, y, r, dead) => cv(`M${x - r * 1.9} ${y}Q${x} ${y - r * 1.8} ${x + r * 1.9} ${y}Q${x} ${y + r * 1.5} ${x - r * 1.9} ${y}Z`, '', 4.4) + (dead ? cv(`M${x - r * .8} ${y - r * .6}l${r * 1.6} ${r * 1.2}M${x + r * .8} ${y - r * .6}l${-r * 1.6} ${r * 1.2}`, 'o', 6) : fl(circ(x, y - r * .1, r * .72), 'fm') + cv(circ(x, y - r * .1, r * .72), '', 3) + fl(circ(x, y - r * .1, r * .3), 'fd'));
  const trunk = (x1, x2, y, top = 90) => cv(`M${x1 - 50} ${y}Q${x1} ${y - 60} ${x1} ${top}M${x2 + 50} ${y}Q${x2} ${y - 60} ${x2} ${top}`, '', 5) + [.3, .55, .78].map((q, i) => cv(`M${x1 + (x2 - x1) * q} ${top + 20}q${8 - i * 7} 60 0 ${120 + i * 40}`, 'kline', 3)).join('');
  const nut = (x, y, k = 1) => { const d = `M${x - 12 * k} ${y - 6 * k}q${2 * k} ${22 * k} ${12 * k} ${26 * k}q${10 * k} ${-4 * k} ${12 * k} ${-26 * k}z`; return fl(d, 'fo') + cv(d + `M${x - 15 * k} ${y - 6 * k}q${15 * k} ${-22 * k} ${30 * k} 0z`, '', 2.4); };
  const stones = (x, y, w, h, gap) => { let s = ''; for (let r = 0; r < h; r++) for (let c = 0; c < w; c++) { const X = x + c * 52 + (r % 2) * 26, Y = y - r * 34; if (!gap(X, Y)) s += cv(`M${X} ${Y}h48v-30h-48z`, '', 2.6); } return s; };
  return {
    // A bit off the back
    wheat: () => knot(44) + sun(470, 150, 34) + ears(50, 560, 690, 54) + fl('M150 520H450V630H150Z', 'fs') + cv('M150 520H450V630H150ZM180 520V630M420 520V630', '', 4) + fl(circ(300, 476, 38), 'fb') + cv(circ(300, 476, 38) + 'M284 480q8 7 16 0M306 480q8 7 16 0', '', 3) + fl('M262 470Q240 560 226 690H374Q362 560 338 470Q300 430 262 470Z', 'fg') + cv('M262 470Q240 560 226 690M338 470Q362 560 374 690M280 520Q270 600 262 690M300 520V690M320 520Q330 600 338 690', '', 3) + fl(circ(300, 474, 30), 'fb') + cv('M286 478q7 6 14 0M304 478q7 6 14 0', 'k', 3) + tag(300, 420, 'SIF') + small(480, 690, 170, 'fm', {arm: 'out'}) + tag(480, 722, 'ME') + truth(snip(420, 560, .9, 196) + tag(470, 470, 'MINE', 'tt')),
    // They can make anything
    dwarfs: () => knot(44) + cv('M40 150Q300 60 560 150', '', 5) + [120, 210, 390, 480].map((x, i) => cv(`M${x} ${128 - (i % 3) * 8}v${40 + i * 13}l14 -10`, 'kline', 4)).join('') + ground() + fl('M236 690V610H364V690Z', 'fs') + cv('M236 690V610H364V690', '', 4) + small(130, 690, 150, 'fo', {arm: 'up'}) + small(220, 690, 130, 'fs', {arm: 'out'}) + small(470, 690, 140, 'fo', {arm: 'both'}) + [130, 220, 470].map((x, i) => { const y = 690 - [150, 130, 140][i] * .74; return fl(`M${x - 15} ${y}q15 46 30 0z`, 'fb') + cv(`M${x - 15} ${y}q15 46 30 0`, '', 2.6); }).join('') + cv('M270 600Q300 470 330 600M282 600Q300 500 318 600M296 600Q300 530 306 600', '', 5) + tag(300, 440, 'GOLD') + small(380, 604, 170, 'fm') + tag(300, 722, 'DWARFS') + truth(cv('M366 468h28M370 462v12M378 462v12M386 462v12', 'o', 4) + cv('M394 468q40 -10 58 26l8 44', 'b', 2.6) + cv('M460 538l4 26', 'b', 5) + tag(500, 440, 'A WEEK', 'tt')),
    // Six things
    jars: () => knot(44) + cv('M60 330H540M60 560H540', '', 6) + jar(130, 324, 'CAT') + jar(300, 324, 'BEARD') + jar(470, 324, 'ROOTS') + jar(130, 554, 'NERVE') + jar(300, 554, 'BREATH') + jar(470, 554, 'SPIT') + ground() + tag(300, 660, 'NONE OF IT EXISTS') + truth([[130, 324, 'fm'], [300, 324, 'fo'], [470, 324, 'fs'], [130, 554, 'fo'], [300, 554, 'fm'], [470, 554, 'fb']].map(([x, y, c]) => fl(`M${x - 30} ${y - 4}V${y - 56}H${x + 30}V${y - 4}Z`, c)).join('') + tag(300, 150, 'IT DID UNTIL TUESDAY', 'tt')),
    // It's for a dog
    lead6: () => knot(44) + ground() + small(190, 690, 260, 'fm', {arm: 'out', crown: 1}) + tag(190, 716, 'FATHER') + small(400, 690, 220, 'fb', {arm: 'both'}) + tag(400, 716, 'ME') + cv(circ(300, 200, 66), 'kline', 4) + cv('M286 188q2 -26 20 -24q20 4 12 24q-12 10 -14 26M304 234v4', '', 6) + truth(fl(circ(300, 200, 62), 'fd') + pup(246, 242, 1.05) + cv('M334 176q40 -30 70 30', 'b', 3) + pup(470, 690, .8)),
    // You could have tied it in a bow
    soft: () => knot(44) + cv('M60 300Q170 200 250 290T300 330M540 300Q430 200 350 290T300 330', 'b', 11) + fl('M300 330Q200 230 176 330Q180 420 300 330Q420 420 424 330Q400 230 300 330Z', 'fb') + cv('M300 330Q200 230 176 330Q180 420 300 330Q420 420 424 330Q400 230 300 330M286 344Q240 440 210 500M314 344Q360 440 390 500', '', 4) + fl(circ(300, 330, 17), 'fo') + cv(circ(300, 330, 17), '', 3) + ground() + beast('dog', 250, 590, 1.1, 'fs') + tag(300, 722, 'EVER SO SOFT'),
    // Forty miles, straight up
    post6: () => knot(44) + trunk(236, 364, 690, 150) + cv('M236 330Q160 300 100 330M364 420Q450 390 520 430M236 520Q180 500 130 530M364 250Q430 220 490 240', '', 5) + cloud(130, 200, .8) + cloud(500, 170, .7) + fl('M300 60q-46 20 -92 6q30 36 74 34l18 26l18 -26q44 2 74 -34q-46 14 -92 -6z', 'fb') + cv('M300 60q-46 20 -92 6q30 36 74 34l18 26l18 -26q44 2 74 -34q-46 14 -92 -6zM300 126v12', '', 3.4) + tag(456, 100, 'HIM') + cv('M60 690H200M400 690H560', '', 3.4) + fl('M210 740Q250 660 300 706T400 690L430 666L446 700L420 716Q360 752 300 734T210 740Z', 'fo') + cv('M210 740Q250 660 300 706T400 690L430 666L446 700L420 716Q360 752 300 734T210 740ZM424 690l10 8M412 700l6 10', '', 3.2) + tag(520, 740, 'AND HIM') + beast('squirrel', 176, 380, .72, 'fo') + tag(140, 470, 'TOSK'),
    // It was a nice one
    first6: () => knot(44) + fl('M300 96q-150 60 -270 -6q60 118 206 110l64 74l64 -74q146 8 206 -110q-120 66 -270 6z', 'fb') + cv('M300 96q-150 60 -270 -6q60 118 206 110l64 74l64 -74q146 8 206 -110q-120 66 -270 6z', '', 4.4) + fl(circ(268, 156, 7), 'fd') + fl(circ(332, 156, 7), 'fd') + fl('M288 176L300 220L312 176Z', 'fg') + cv('M288 176L300 220L312 176ZM252 138l28 -8M348 138l-28 -8', '', 3.4) + [[236, 190], [364, 196]].map(([x, y]) => fl(`M${x} ${y}q12 18 0 28q-12 -10 0 -28z`, 'fm')).join('') + ground() + small(300, 690, 190, 'fm', {arm: 'up'}) + nut(352, 500, 1.3) + beast('squirrel', 128, 600, .92, 'fo') + tag(300, 722, 'ME, AGE SIX') + truth([[80, 400], [140, 430], [470, 410], [530, 440], [440, 470], [500, 500]].map(([x, y], i) => nut(x, y, .8 + i % 3 * .1)).join('') + tag(300, 400, 'LOTS OF THEM', 'tt')),
    // All right, there was a horse
    hole6: () => knot(44) + stones(48, 690, 10, 9, (X, Y) => X > 226 - (Y % 3) * 12 && X < 372 && Y > 500) + cv('M40 414v-26h40v26M120 414v-26h40v26M200 414v-26h40v26M280 414v-26h40v26M360 414v-26h40v26M440 414v-26h40v26M520 414v-26h40v26', '', 4) + ground() + sun(112, 200, 40) + cv(circ(478, 200, 38), 'b', 3) + fl('M490 164a38 38 0 1 0 14 64a32 32 0 0 1 -14 -64z', 'fb') + tag(300, 206, 'HIS PRICE') + small(300, 690, 170, 'fs', {arm: 'both'}) + tag(300, 722, 'THE HOLE') + truth(`<g transform="translate(290 388) scale(.5) translate(-300 -690)">${horse(300, 690, 1, 'fm')}</g>` + tag(300, 262, 'HE HAD A HORSE', 'tt')),
    // Eleven months
    away6: () => knot(44) + cv('M40 500Q160 380 300 470T560 420', 'kline', 4) + cv('M40 690H560', '', 4) + Array.from({length: 11}, (_, i) => cv(`M${80 + i * 44} 200v44`, 'b', 4)).join('') + cv('M70 236L266 206M300 236L496 206', 'b', 4) + tag(300, 170, 'ELEVEN') + small(210, 690, 270, 'fm', {arm: 'out'}) + tag(210, 722, 'ME') + horse(400, 690, .8, 'fs', 8) + tag(420, 722, 'SOMEBODY') + truth(cv('M284 520Q320 500 352 552', 'b', 4) + cv('M296 380q-26 -28 -44 -4q-6 22 44 54q50 -32 44 -54q-18 -24 -44 4z', 'o', 5) + tag(300, 350, 'MINE', 'tt')),
    // It takes an hour and a half
    home6: () => knot(44) + cv('M60 690V330L300 190L540 330V690', '', 6) + cv('M300 250v52M286 302h28v30h-28z', '', 3.4) + fl('M290 308h20v18h-20z', 'fg') + ground() + horse(330, 690, 1.24, 'fm', 8) + small(140, 690, 240, 'fb', {arm: 'out', crown: 1}) + cv('M212 520h34v16h-34zM216 536v10M224 536v10M232 536v10M240 536v10', 'o', 4) + tag(140, 722, 'FATHER') + tag(340, 722, 'EVERY NIGHT') + truth(beast('dog', 96, 90, .74, 'fs') + beast('snake', 262, 84, .74, 'fm') + small(470, 162, 74, 'fo') + tag(150, 216, 'NOT THESE', 'tt')),
    // He walked
    walked6: () => knot(44) + cv(circ(470, 130, 34), 'b', 3) + cv('M40 430Q300 390 560 430', '', 4) + Array.from({length: 7}, (_, i) => { const y = 660 - i * 34, k = 1 - i * .09, x = 300 + (i % 2 ? 1 : -1) * 13 * k; return fl(`M${x - 6 * k} ${y}q0 ${-15 * k} ${6 * k} ${-15 * k}t${6 * k} ${15 * k}q${-6 * k} ${6 * k} ${-12 * k} 0z`, 'fm'); }).join('') + small(300, 428, 120, 'fb', {arm: 'down', crown: 1}) + cv('M50 690V560L120 510L190 560V690', '', 4) + `<g transform="translate(120 690) scale(.42) translate(-300 -690)">${horse(300, 690, 1, 'fm', 8)}</g>` + tag(120, 722, 'HOME') + tag(420, 470, 'THE LAKE') + ground(),
    // She'd gone
    gone6: () => knot(44) + ground() + cv('M300 690Q290 520 300 420M300 520Q220 490 190 410M300 480Q380 460 410 380M300 420Q260 360 270 300M300 420Q340 350 330 290', '', 7) + [[190, 400], [240, 350], [300, 270], [360, 330], [414, 372], [262, 440], [352, 430]].map(([x, y]) => apple(x, y, .8)).join('') + cv('M120 690v-60h70v60M110 630h90', '', 4) + tag(155, 722, 'HER STALL') + truth(small(470, 690, 150, 'fg', {arm: 'out'}) + cv('M430 556q40 -40 80 0M422 558h96', '', 5) + fl('M520 640h40v30h-40z', 'fo') + cv('M520 640h40v30h-40zM530 640q10 -20 20 0', '', 3) + tag(470, 722, 'A WEEK OFF', 'tt')),
    // By Tuesday everybody's back hurt
    backs6: () => knot(44) + hall(300, 330, 420) + ground() + [[110, 190, 'fo', -1], [230, 170, 'fb', 1], [360, 184, 'fm', -1], [490, 176, 'fg', 1]].map(([x, h, c, d]) => lies(small(x, 690, h, c), 14 * d, x, 600) + cv(`M${x + d * 62} 690L${x + d * 50} ${690 - h * .5}`, 'b', 5) + fl(`M${x + d * 24 - 13} ${690 - h * .82}q13 60 26 0z`, 'fb')).join('') + tag(300, 722, 'WHAT?'),
    // She'd save it for the next time
    later6: () => knot(44) + fl('M160 130Q300 40 440 130V470H160Z', 'fg') + cv('M160 470V130Q300 40 440 130V470M300 86V470M160 290H440', '', 6) + cv('M120 470H480V500H120Z', '', 5) + apple(380, 446, 1.15, 'fb') + ground() + cv('M150 560L110 690M450 560L490 690', 'kline', 3) + tag(300, 560, 'FOR LATER') + truth(small(250, 470, 230, 'fo') + fl(circ(250, 262, 20), 'fb') + cv(circ(250, 262, 20) + 'M238 290q12 10 24 0M232 276l-8 4M232 284l-8 6M268 276l8 4M268 284l8 6', '', 2.8) + tag(300, 610, 'EVERY DAY', 'tt')),
    // Before any of us
    young6: () => knot(44) + trunk(170, 430, 560, 90) + cv('M120 560Q60 600 50 690M480 560Q540 600 550 690M230 560Q220 600 180 620M370 560Q380 600 420 620', '', 5) + fl('M170 660a130 34 0 1 0 260 0a130 34 0 1 0 -260 0', 'fd') + cv('M170 660a130 34 0 1 0 260 0a130 34 0 1 0 -260 0', '', 5) + fl(circ(300, 632, 32), 'fm') + cv(circ(300, 632, 32) + 'M286 628h9M306 628h9M290 646h20', '', 3.4) + tag(300, 730, 'VERY WISE') + small(120, 690, 190, 'fb', {arm: 'out'}) + tag(120, 480, 'HIM, AT 26'),
    // The wrong way round
    visions6: () => knot(44) + eye(300, 180, 62) + cv('M200 250L130 340M300 280V340M400 250L470 340', 'kline', 4) + beast('dog', 60, 372, 1.0, 'fs') + small(178, 414, 60, 'fb', {crown: 1}) + door(300, 480, 46, 120, 'fo') + cv('M300 480V400M256 440H344', '', 4) + cv('M420 480V420l24 -24l24 24V480M470 480V400l28 -28l28 28V480M400 480H550', '', 4) + ground() + tag(130, 520, 'WOLF') + tag(300, 520, 'FIRE') + tag(474, 520, 'NOBODY') + cv(circ(300, 610, 24), 'b', 3) + cv('M290 606l8 4M310 606l-8 4M290 622q10 8 20 0', 'b', 3) + tag(300, 722, 'SOMEBODY CRYING') + truth(tag(130, 550, 'TAKING HIM HOME', 'tt') + tag(474, 550, 'ALL HIDING', 'tt') + tag(300, 660, 'JUST BORN', 'tt')),
    // I'd have wanted to see you
    half6: () => knot(44) + eye(170, 210, 58, true) + eye(430, 210, 58) + tag(170, 330, 'PAID') + tag(430, 330, 'KEPT') + ground() + small(230, 690, 230, 'fb') + tag(230, 722, 'ME') + truth(small(372, 690, 130, 'fg', {arm: 'up'}) + cv('M268 566q30 14 62 6', 'b', 4) + cv('M432 350Q428 450 398 540', 'b', 3) + tag(372, 722, 'YOU', 'tt')),
  };
})());


/* ---- A legend scene: the stone carves itself while Loki talks. He lies. ----
   One scene is on at a time, and LEG is all there is to know about it, so whoever's showing it can draw it again whenever they like.
   A line is what he says, or [what he says, {lie: what he says when he's caught}]. The picture always shows what really happened.
   must: 1 beside a lie, and there's no way on until he's been caught. true: what he says if you call that one and it wasn't a lie.
   ask: 'words' puts those words on the button. late: 1 and it goes quiet, and the button takes its time.
   Whoever shows it (CLASH, or the preview page) owns the buttons and the voice. */
const ALARM = 'No, that one’s true. I do tell the truth sometimes. It’s what makes the rest work.';
const LEG = {id: ''};
const legLine = () => { const l = LEG.pages[LEG.pg].say[LEG.ln]; return Array.isArray(l) ? l : [l, {}]; };
const legLast = () => LEG.pg === LEG.pages.length - 1 && LEG.ln === LEG.pages[LEG.pg].say.length - 1;
function legOpen(b, t) {
  const pages = b.legend.filter(p => !p.when || p.when(t)).map(p => typeof p.say === 'function' ? {...p, say: p.say(t)} : p);
  Object.assign(LEG, {id: b.id, pages, pg: 0, ln: 0, caught: 0, alarms: 0, called: '', told: false, fresh: true, truth: '', lies: pages.flatMap(p => p.say).filter(l => l[1]?.lie).length, call: pages.some(p => p.say.some(l => l[1]?.lie || l[1]?.true))});
}
// The stone and the words under it, as they stand. A panel carves itself in the first time it's drawn, and the truth the first time it's caught.
function legBody() {
  const [words, x] = legLine(), carve = LEG.fresh, truth = LEG.truth; LEG.fresh = false; if (truth === 'new') LEG.truth = 'old';
  const says = LEG.called === 'lie' ? `<p class="k-struck">${words}</p><p>${x.lie}</p>` : LEG.called === 'said' ? `<p>${words}</p><p>${x.true}</p>` : LEG.called ? `<p>${words}</p><p class="k-note">That one was true</p>${LEG.called === 'first' ? `<p>${ALARM}</p>` : ''}` : `<p>${words}</p>`;
  return `<div class="k-stage"><div class="k-slab${carve ? ' k-carving' : ''}${truth === 'new' ? ' k-caught' : truth ? ' k-shown' : ''}" id="lg-slab">${ART.art(LEG.pages[LEG.pg].art)}${truth ? '<span class="k-stamp">Lie</span>' : ''}</div></div><div class="k-says" id="lg-says" aria-live="polite"><span class="k-who">Loki${LEG.lies ? `<span class="k-tally" id="lg-tally">Lies ${LEG.caught}/${LEG.lies}</span>` : ''}</span>${says}</div>`;
}
// On to the next thing he says. Gives back the line, or null when the scene's over.
function legNext() {
  if (legLast()) return null;
  if (LEG.ln < LEG.pages[LEG.pg].say.length - 1) LEG.ln++; else { LEG.pg++; LEG.ln = 0; LEG.fresh = true; LEG.truth = ''; }
  LEG.called = ''; return legLine()[0];
}
// The player says he's lying. Gives back what he says to that: his answer, '' if he's said it already, null if this line's been called.
function legCall() {
  if (LEG.called) return null;
  const [, x] = legLine();
  if (x.lie) { LEG.called = 'lie'; LEG.caught++; LEG.truth = 'new'; return x.lie; }
  LEG.alarms++; if (x.true) { LEG.called = 'said'; return x.true; } LEG.called = LEG.told ? 'again' : 'first'; if (LEG.told) return ''; LEG.told = true; return ALARM;
}


/* ---- Ragnarok's minigames, written the way CLASH's are: name(box, beat, done), and done(true) if you pulled it off ----
   b.game.arcade (A in here) is the same game in the mead hall: it gets harder until you slip, and it hands back done(how many points). */
const RK = {
  rnd: (a, b) => a + Math.random() * (b - a), any: l => l[Math.floor(Math.random() * l.length)], jumble: l => l.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]),
  // The top of a minigame, the same as CLASH's own: back, its name, a place for the clock, and Skip.
  frame: (box, b, inner) => { box.classList.add('rk'); box.innerHTML = `<header><button class="back" id="back" data-do="go" data-to="story" aria-label="Leave. You start this one over next time.">${ICON.back}</button><strong>${esc(b.name)}</strong><span id="toy-say" role="status"></span><button id="t-skip" data-do="skipToy">${b.game?.arcade ? 'Stop' : 'Skip'}</button></header>${inner}`; },
  // Calls step(seconds) every frame until it's stopped. Stands still while it's held or the phone's away.
  clock(step) {
    let on = true, held = false, last = 0;
    const tick = t => { if (!on) return; const d = Math.min(.05, (t - last) / 1000); last = t; if (!held && !document.hidden) step(d); requestAnimationFrame(tick); };
    requestAnimationFrame(t => { last = t; tick(t); });
    return {stop: () => { on = false; }, hold: x => { held = x; }};
  },
  // The music stops. The next scene puts its own on.
  hush() { if (typeof ears !== 'undefined' && ears) for (const x of onAir) x.g?.gain.setTargetAtTime(0, ears.currentTime, .07); },
  // Loki says something during a game. His lines for games are all on one tape.
  loki: text => aloud('rksays', voiceKey(text)),
};
const RK_TOYS = (() => {
const {rnd, any, jumble, frame, clock} = RK;

/* The snake: one of the animals in the garden is your brother. He can change his shape, but it slips. */
const SNAKE_SAYS = {r1: 'Go on, then. Find me.', r1w: 'Beginner’s luck.', r2: 'Not the raven. The ravens are Father’s. I wouldn’t dare.', r2w: 'I did say it wasn’t the raven. You’re learning.', r3: 'He loved snakes. Could never walk past one.', wrong: 'Wrong. That one’s real.', slow: 'Too slow. I got bored.'};
function snake(box, b, done) {
  // who he is, who else is there, seconds on the clock, how long a slip lasts, how far apart they come, how often two trade places, how often a real one glints
  const ROUNDS = [
    {who: 'hare', zoo: ['hare', 'goat', 'duck', 'hedgehog'], time: 14, slip: .75, every: [1.9, 2.5], line: 'r1', won: 'r1w', hint: 'One of them isn’t an animal. Watch for the slip, then tap it.'},
    {who: 'raven', zoo: ['raven', 'cat', 'squirrel', 'goat', 'duck', 'hare'], time: 13, slip: .5, every: [2.2, 3], swap: 3.2, fake: 1.7, line: 'r2', won: 'r2w', hint: 'They move now. A glint means nothing.'},
    {who: 'snake', zoo: ['snake', 'raven', 'cat', 'squirrel', 'goat', 'duck', 'hare', 'hedgehog'], time: 13, slip: .34, every: [2.2, 3.1], swap: 2.6, fake: 1.3, line: 'r3', hint: 'Last one. He’s quick.'},
  ];
  const A = b.game?.arcade, hard = n => { const k = Math.min(1, n / 14), zoo = jumble(Object.keys(ART.BEASTS)).slice(0, Math.min(8, 4 + (n >> 1))); return {who: any(zoo), zoo, time: 12 - 6 * k, slip: .72 - .44 * k, every: [1.7, 2.5], swap: n > 1 ? 3.4 - 1.7 * k : 0, fake: n > 3 ? 1.7 - .8 * k : 0, hint: `Found him ${n} time${n === 1 ? '' : 's'}`}; };
  const SPOTS = [[18, 33], [50, 27], [82, 33], [31, 53], [69, 53], [17, 75], [50, 72], [83, 75]];      // where an animal can stand, in hundredths of the garden
  let n = -1, found = 0, left = 0, R = null, here = [], slipIn = 0, slipFor = 0, swapIn = 0, fakeIn = 0, busy = true, warned = false, over = false;
  frame(box, b, `<div class="k-garden"><div class="k-gbar" id="g-bar"><i id="g-left"></i></div><p class="k-gline" id="g-line" aria-live="polite"></p><div class="k-stage"><div class="k-plot k-slab" id="g-plot">${ART.art('garden')}</div></div><p class="k-ghint" id="g-hint"></p></div>`);
  const plot = $('g-plot'), el = k => $('bs-' + k);
  const tell = k => { $('g-line').innerHTML = `<b>Loki</b>${SNAKE_SAYS[k]}`; RK.loki(SNAKE_SAYS[k]); };
  const place = () => here.forEach((k, s) => { if (k) { el(k).style.left = SPOTS[s][0] + '%'; el(k).style.top = SPOTS[s][1] + '%'; } });
  const show = () => { const s = Math.max(0, Math.ceil(left)); $('toy-say').textContent = `0:${String(s).padStart(2, '0')}`; $('toy-say').classList.toggle('late', left <= 4); $('g-left').style.transform = `scaleX(${Math.max(0, left / R.time)})`; $('g-bar').classList.toggle('late', left <= 4); };
  function round() {
    n++; R = A ? hard(n) : ROUNDS[n]; left = R.time; warned = false; slipIn = 1.2; slipFor = 0; swapIn = R.swap || 0; fakeIn = R.fake ? .7 : 0;
    plot.querySelectorAll('.k-beast').forEach(e => e.remove());
    const spots = jumble(SPOTS.map((_, i) => i)).slice(0, R.zoo.length); here = SPOTS.map(() => null); R.zoo.forEach((k, i) => { here[spots[i]] = k; });
    plot.insertAdjacentHTML('beforeend', R.zoo.map((k, i) => `<button class="k-beast" id="bs-${k}" data-k="${k}" aria-label="${ART.BEASTS[k].name}" style="--d:${(-i * .37).toFixed(2)}s"><svg class="k-is" viewBox="0 0 100 100" aria-hidden="true">${ART.beast(k, 0, 0)}</svg><svg class="k-under" viewBox="0 0 100 100" aria-hidden="true">${ART.boy()}</svg></button>`).join(''));
    place(); show(); if (R.line) tell(R.line); $('g-hint').textContent = R.hint; busy = false;
  }
  // The round's over either way: show which one he was, then move on.
  function reveal(line, wait) {
    busy = true; const e = el(R.who); e.classList.remove('k-slip'); e.classList.add('k-found'); for (const k of R.zoo) if (k !== R.who) el(k).classList.add('k-gone');
    if (line) tell(line);
    setTimeout(() => { if (!box.isConnected || over) return; if (A ? line !== 'slow' : n + 1 < ROUNDS.length) round(); else { over = true; run.stop(); done(A ? found : found >= 2); } }, A && line !== 'slow' ? 700 : wait);
  }
  function tap(k) {
    if (busy || over || !R.zoo.includes(k)) return;
    if (k === R.who) { found++; sound('assemble', 0, .5); reveal(R.won, R.won ? 2400 : 1200); }
    else { left -= 3; show(); const e = el(k); e.classList.remove('k-no'); void e.offsetWidth; e.classList.add('k-no'); sound('tink', 0, .5); if (!warned) { warned = true; tell('wrong'); } }
  }
  plot.addEventListener('click', e => { const x = e.target.closest('.k-beast'); if (x) tap(x.dataset.k); });
  const run = clock(d => {
    if (busy || over) return;
    left -= d; show();
    if (left <= 0) { sound('ko'); return reveal('slow', 2400); }
    if (slipFor > 0) { if ((slipFor -= d) <= 0) { el(R.who).classList.remove('k-slip'); slipIn = rnd(...R.every); } }
    else if ((slipIn -= d) <= 0) { el(R.who).classList.add('k-slip'); slipFor = R.slip; }
    if (R.fake && (fakeIn -= d) <= 0) { const e = el(any(R.zoo.filter(k => k !== R.who))); e.classList.add('k-glint'); setTimeout(() => e.classList.remove('k-glint'), 420); fakeIn = rnd(R.fake * .7, R.fake * 1.3); }
    if (R.swap && (swapIn -= d) <= 0) { const a = any(here.map((k, i) => k ? i : -1).filter(i => i >= 0)), o = any(here.map((_, i) => i).filter(i => i !== a)); [here[a], here[o]] = [here[o], here[a]]; place(); swapIn = R.swap; }
  });
  round();
  return {tap, state: () => ({n, found, left, who: R.who, busy, over, slip: slipFor > 0}), hold: run.hold, stop: () => { over = true; run.stop(); quiet(); }, late: x => { left = x; }};
}

/* Flyting: he says something, and you pick the answer that turns it back on him. The first answer in each list is the good one. */
const FLYTE = [
  ['I hear Asgard’s prince only fights soldiers who aren’t allowed to hit back.', ['They’re allowed. They can’t reach.', 'That isn’t true!', 'Say that again and I’ll fight you.']],
  ['Your father has two sons. A pity only one of them can think.', ['Yours has one, and he sent him away for the evening.', 'I can think. I’m thinking right now.', 'Leave my father out of this.']],
  ['In Jotunheim we teach our children to speak before we teach them to shout.', ['It shows. You haven’t stopped since the soup.', 'I AM NOT SHOUTING.', 'In Asgard we teach them to hit.']],
  ['They say the hammer picks its own master. It’s been a long time picking.', ['It’s waiting for the giants to leave the room.', 'It’s going to pick me. Everyone says so.', 'You couldn’t lift it either.']],
  ['Sit down, little prince. The grown men are drinking.', ['Then one of us had better send for some.', 'I’m taller than half this hall.', 'No. You sit down.']],
];
// Only in the mead hall. He's been practicing.
const FLYTE_MORE = [
  ['I’ve seen snow with more sense than you.', ['You’d know. You’re made of it.', 'I’ve got LOTS of sense.', 'Snow hasn’t got any sense.']],
  ['My cousin hits harder than you do, and she’s four.', ['Send her next time. She’d be better company.', 'I don’t hit four-year-olds.', 'No, she doesn’t.']],
  ['Is that a beard, or did something crawl onto you and die?', ['It only wanted some company. It hadn’t met you.', 'It’s a beard.', 'At least I’ve got one.']],
  ['I heard that you lost a fight with a door.', ['It was your door. It was trying to get away.', 'The door started it.', 'Who told you about that?']],
  ['You smell like a wet dog.', ['The dog says that about you. He’s usually kinder.', 'I had a bath in March.', 'What’s wrong with dogs?']],
  ['They’ve written a song about you. It’s very short.', ['Yours was shorter. It was only the one note, and it was flat.', 'It’s got nineteen verses!', 'I like short songs.']],
  ['I’ve had better conversations with a wall.', ['The wall told me. It’s asked to be moved.', 'Then go and talk to the wall.', 'Which wall?']],
  ['When you came in, I thought that somebody had left a window open.', ['They had. They were hoping that you’d take the hint.', 'I came in through the door.', 'It is a bit cold in here.']],
  ['You’re not as stupid as you look.', ['That’s the difference between us.', 'Thank you.', 'I don’t look stupid!']],
  ['I could beat you with one hand tied behind my back.', ['You’ll want it free. You’ve got to wave goodbye.', 'Then do it.', 'I could beat you with TWO hands.']],
  ['Go home. Your mother’s calling you.', ['She’s calling you. She wants to know who let you in.', 'Leave my mother out of it.', 'I can’t hear her.']],
  ['I’ll give you one chance to walk away.', ['Thank you. After you.', 'I don’t need a chance.', 'I’m not walking anywhere.']],
  ['There are rocks in Jotunheim that are cleverer than you.', ['I’ve met them. They thought that you were one.', 'Rocks can’t think.', 'Name one.']],
  ['I’ve forgotten more than you’ll ever know.', ['That explains your manners.', 'I know lots of things!', 'What have you forgotten?']],
];
function flyte(box, b, done) {
  const A = b.game?.arcade, L = A ? jumble([...FLYTE, ...FLYTE_MORE]) : FLYTE; let T = 12, r = -1, right = 0, left = 0, busy = true, over = false, order = [];
  frame(box, b, `<div class="k-garden k-flyte"><div class="k-gbar" id="g-bar"><i id="g-left"></i></div><div class="k-stage"><div class="k-slab">${ART.art('feast')}</div></div><ol class="k-pips" id="f-pips" aria-label="Rounds">${A ? '' : FLYTE.map(() => '<li></li>').join('')}</ol><p class="k-gline" id="g-line" aria-live="polite"></p><div class="k-answers" id="f-ans"></div><p class="k-ghint" id="g-hint"></p></div>`);
  const hear = text => aloud('rkflyte', voiceKey(text));
  const show = () => { $('g-left').style.transform = `scaleX(${Math.max(0, left / T)})`; $('g-bar').classList.toggle('late', left <= 3); $('toy-say').textContent = A ? right + ' in a row' : `${right} of ${FLYTE.length}`; };
  function round() {
    r++; left = T = A ? Math.max(4.5, 12 - r * .5) : 12; order = jumble([0, 1, 2]); const [says, l] = L[r % L.length];
    $('g-line').innerHTML = `<b>Byleist</b>${says}`; hear(says); $('g-hint').textContent = 'Pick the answer that uses what he just said.';
    $('f-ans').innerHTML = order.map((k, i) => `<button class="k-answer" id="fa-${i}" data-i="${i}">${l[k]}</button>`).join(''); show(); busy = false;
  }
  function pick(i) {
    if (busy || over) return; busy = true;
    const good = i != null && order[i] === 0; if (good) right++;
    order.forEach((k, n) => { const e = $('fa-' + n); e.disabled = true; if (n === i) e.classList.add(good ? 'k-right' : 'k-wrong'); else if (!k && !good) e.classList.add('k-was'); });
    if (!A) $('f-pips').children[r].className = good ? 'k-right' : 'k-wrong'; $('g-hint').textContent = i == null ? 'He had nothing. The hall noticed.' : good ? 'The hall roars.' : 'Somebody coughs.';
    if (i != null) hear(L[r % L.length][1][order[i]]); sound(good ? 'assemble' : 'ko', 0, .4); show();
    setTimeout(() => { if (!box.isConnected || over) return; if (A ? good : r + 1 < FLYTE.length) round(); else { over = true; run.stop(); done(A ? right : right >= 3); } }, i == null ? 1800 : A && good ? 1300 : 3200);
  }
  $('f-ans').addEventListener('click', e => { const x = e.target.closest('.k-answer'); if (x) pick(+x.dataset.i); });
  const run = clock(d => { if (busy || over) return; left -= d; show(); if (left <= 0) pick(null); });
  round();
  return {pick, state: () => ({r, right, busy, over, good: order.indexOf(0)}), hold: run.hold, stop: () => { over = true; run.stop(); quiet(); }, late: x => { left = x; }};
}

/* Three things: two are true. What he says about tonight depends on what you did. */
const THREE_SAYS = {go: 'Three things. Two of them are true.', yes: 'Yes. That one was mine.', no: 'No. That one happened.'};
const THREE = t => [
  ['Byleist is a prince of the frost giants.', 'Father named his heir tonight.', 'Father told you to go easy on his soldiers.'],
  ['The hammer is still on its stone.', 'Mother says a king is for winning.', 'We were eight when I stabbed you.'],
  t.picks?.rkpunch === 'swing' ? ['You hit a guest at your own feast.', 'You let me do the talking.', 'Nobody was named anything tonight.'] : ['You let me do the talking.', 'You hit him before he’d finished his toast.', 'Nobody was named anything tonight.'],
];      // the second one in each list is the lie
// Only in the mead hall, and only about chapters that somebody's finished: [what's true, what isn't]
const SAYS = {
  1: [['Byleist is a prince of the frost giants.', 'Loki turned into a snake, and Thor picked him up.', 'Heimdall let them cross the bridge.', 'The hammer hadn’t picked anybody.'], ['Loki turned into a frog, and Thor sat on him.', 'Heimdall was asleep when they crossed the bridge.', 'The hammer came up on the first try.', 'Odin’s got two eyes.', 'Byleist is Volstagg’s cousin.']],
  2: [['Thor was a frog for a month.', 'That very odd hall was a mitten.', 'The horn had the sea on the other end.', 'The cat was one of Loki’s sons.', 'There were two hundred and six frogs.', 'Fen is Loki’s son.', 'Thor wrestled Old Age.'], ['Thor was a frog for a year.', 'That very odd hall was a boot.', 'Thor finished the horn.', 'The cat was only a cat.', 'Volstagg brought the puppy home.', 'Thor beat Old Age.']],
  3: [['Thor was in that arena for eleven years.', 'The whole crowd was one creature.', 'Vend is a snack machine.', 'Bruce shared his bread.'], ['Thor was in that arena for a weekend.', 'There were ten thousand people in the crowd.', 'Vend came from the future.', 'Thor won the main event with his hammer.']],
  4: [['Loki wrote a list of everything in the world.', 'An anvil went up, and it didn’t come down.', 'Loki was married once.', 'Hela’s still got the socks.', 'King Thrym sat down on the floor.'], ['Everything swore. He didn’t miss one.', 'The anvil landed on Volstagg.', 'Loki’d never seen that old woman before.', 'King Thrym wouldn’t come in.']],
  5: [['They looked in ninety-one caves.', 'Surt lost count.', 'Thor took nine steps.', 'Three thousand and one came out of the tree.', 'Loki was king for about a minute.', 'The wolf carried Odin home.', 'Surt knew that they were in there.'], ['They looked in a hundred caves.', 'Surt got to a hundred without any help.', 'Thor took ten steps.', 'The wolf ate Odin.', 'Loki was king for a year.', 'Thor went in last.']],
};
function three(box, b, done) {
  const A = b.game?.arcade, told = A && Object.keys(SAYS).filter(n => n === '1' || ended('ragnarok', n - 1)), rounds = A ? [] : THREE(tale); let r = -1, right = 0, busy = true, over = false, order = [], left = 0, T = 14, was = '';
  const more = () => { const yes = jumble(told.flatMap(n => SAYS[n][0])), no = any(told.flatMap(n => SAYS[n][1]).filter(x => x !== was)); was = no; rounds.push([yes[0], no, yes[1]]); };
  frame(box, b, `<div class="k-garden k-flyte">${A ? '<div class="k-gbar" id="g-bar"><i id="g-left"></i></div>' : ''}<div class="k-stage"><div class="k-slab">${ART.art('whisper')}</div></div><ol class="k-pips" id="f-pips" aria-label="Rounds">${rounds.map(() => '<li></li>').join('')}</ol><p class="k-gline" id="g-line" aria-live="polite"></p><div class="k-answers" id="f-ans"></div><p class="k-ghint" id="g-hint">Tap the one that isn’t true.</p></div>`);
  const tell = k => { $('g-line').innerHTML = `<b>Loki</b>${THREE_SAYS[k]}`; RK.loki(THREE_SAYS[k]); };
  function round() { r++; if (A) { more(); left = T = Math.max(5, 14 - r * .5); } order = jumble([0, 1, 2]); if (!r) tell('go'); else $('g-line').innerHTML = `<b>Loki</b>${r === 2 && !A ? 'Now three about tonight.' : 'Three more.'}`; $('f-ans').innerHTML = order.map((k, i) => `<button class="k-answer" id="fa-${i}" data-i="${i}">${rounds[r][k]}</button>`).join(''); count(); busy = false; }
  const count = () => { $('toy-say').textContent = A ? right + ' in a row' : `${right} of ${rounds.length}`; };
  function pick(i) {
    if (busy || over) return; busy = true; const good = order[i] === 1; if (good) right++;
    order.forEach((k, n) => { const e = $('fa-' + n); e.disabled = true; if (n === i) e.classList.add(good ? 'k-right' : 'k-wrong'); else if (k === 1) e.classList.add('k-was'); });
    if (!A) $('f-pips').children[r].className = good ? 'k-right' : 'k-wrong'; tell(good ? 'yes' : 'no'); sound(good ? 'assemble' : 'ko', 0, .4); count();
    setTimeout(() => { if (!box.isConnected || over) return; if (A ? good : r + 1 < rounds.length) round(); else { over = true; ck?.stop(); done(A ? right : right >= 2); } }, A && good ? 1100 : 2600);
  }
  $('f-ans').addEventListener('click', e => { const x = e.target.closest('.k-answer'); if (x) pick(+x.dataset.i); });
  const ck = A && clock(d => { if (busy || over) return; left -= d; $('g-left').style.transform = `scaleX(${Math.max(0, left / T)})`; $('g-bar').classList.toggle('late', left <= 3); if (left <= 0) pick(-1); });
  round();
  return {pick, state: () => ({r, right, busy, over, lie: order.indexOf(1)}), hold: x => ck?.hold(x), late: () => pick(order.indexOf(0)), stop: () => { over = true; ck?.stop(); quiet(); }};
}

/* Worthy: hold your thumb on the hammer, inside a ring that won't keep still. It only ever lifts so far. He isn't, yet. */
const WORTHY_SAYS = {go: 'Go on. Ask it nicely.', half: 'Well, well.', moved: 'It moved. I had never seen it move.', none: 'Nothing. I could have told him that.'};
function worthy(box, b, done) {
  const A = b.game?.arcade; let p = 0, best = 0, t = 0, over = false, down = false, at = [50, 50], said = false, ring = [50, 55, 17], wander = 0;
  frame(box, b, `<div class="k-garden k-worthy"><div class="k-gbar k-lift" id="g-bar"><i id="g-left"></i></div><p class="k-gline" id="g-line" aria-live="polite"></p><div class="k-stage"><div class="k-slab k-pad" id="w-pad">${ART.art('hammer')}<i class="k-ring" id="w-ring"></i></div></div><p class="k-ghint" id="g-hint">Hold your thumb inside the ring.</p></div>`);
  const pad = $('w-pad'), tell = k => { $('g-line').innerHTML = `<b>Loki</b>${WORTHY_SAYS[k]}`; RK.loki(WORTHY_SAYS[k]); };
  const where = e => { const q = pad.getBoundingClientRect(); at = [(e.clientX - q.left) / q.width * 100, (e.clientY - q.top) / q.height * 100]; };
  pad.addEventListener('pointerdown', e => { e.preventDefault(); down = true; where(e); pad.setPointerCapture?.(e.pointerId); });
  pad.addEventListener('pointermove', e => { if (down) where(e); });
  for (const k of ['pointerup', 'pointercancel']) pad.addEventListener(k, () => { down = false; });
  const inside = () => { const q = pad.getBoundingClientRect(), dx = (at[0] - ring[0]) * q.width / 100, dy = (at[1] - ring[1]) * q.height / 100; return down && Math.hypot(dx, dy) < ring[2] * q.width / 100; };
  function end(slipped) { if (over) return; over = true; run.stop(); const won = best >= .7; pad.classList.add('k-let'); tell(won ? 'moved' : 'none'); $('g-hint').textContent = slipped ? 'It sits back down.' : won ? 'It sits back down.' : 'It never moved.'; setTimeout(() => box.isConnected && done(A ? Math.round(best * 100) : won), A ? 1500 : 2600); }
  const run = clock(d => {
    if (over) return; t += d;
    // the ring wanders further and faster the higher the hammer gets, and gets smaller
    const wide = Math.min(37, 7 + 16 * p), fast = .9 + 1.5 * p; wander += d * fast; ring = [50 + wide * Math.sin(A ? wander : t * fast), 56 + wide * .8 * Math.sin((A ? wander : t * fast) * 1.37 + 1), Math.max(7, 17 - 6 * p)];
    const on = inside(); p = Math.max(0, Math.min(A ? 9 : 1, p + d * (on ? .075 : -.1))); best = Math.max(best, p);
    const e = $('w-ring'); e.style.left = ring[0] + '%'; e.style.top = ring[1] + '%'; e.style.width = ring[2] * 2 + '%'; e.classList.toggle('k-on', on);
    $('g-left').style.transform = `scaleX(${A ? Math.max(0, 1 - t / 45) : p})`; $('toy-say').textContent = A ? `${Math.round(best * 100)} hairs` : Math.round(p * 100) + '%'; pad.querySelector('svg').style.transform = `translateY(${-p * 2.4}%)`;
    if (!said && p >= .5) { said = true; tell('half'); }
    if (p >= .92 && !A) return end(true);      // as far as it goes for him
    if (t > (A ? 45 : 40)) end(false);
  });
  tell('go');
  return {state: () => ({p, best, over, ring, t}), set: v => { p = v; best = Math.max(best, v); }, hold: run.hold, stop: () => { over = true; run.stop(); quiet(); }, late: () => { t = 40; }};
}

return {snake, flyte, three, worthy, SNAKE_SAYS, FLYTE, THREE, THREE_SAYS, WORTHY_SAYS};
})();


/* ---- Chapter 2's minigames. Written like toys.js: name(box, beat, done), and done(true) if you pulled it off. ----
   What moves in them is painted, and comes in with the scene's other pictures (b.game.pics). */
Object.assign(RK_TOYS, (() => {
const {rnd, any, jumble, frame, clock} = RK;
const img = (n, cls = '', style = '') => `<img class="${cls}" src="${picSrc(n)}" alt="" style="${style}" draggable="false">`;
const at = (el, e) => { const q = el.getBoundingClientRect(); return [(e.clientX - q.left) / q.width * 100, (e.clientY - q.top) / q.height * 100]; };
const heard = (el, l) => { for (const [k, f] of l) el.addEventListener(k, f); };

/* Fetch: he runs straight at the stick, and he doesn't go round things. Walk along the path to find him a clear run. He's bigger every time. */
const THINGS = [['hive', 24, 33, 13, 'the bees'], ['roses', 72, 24, 14, 'Mother’s roses'], ['statue', 50, 46, 12, 'the statue of Father'], ['wash', 27, 62, 20, 'the washing'], ['table', 78, 58, 18, 'lunch'], ['barrow', 52, 72, 16, 'the wheelbarrow'], ['crow', 88, 38, 12, 'the scarecrow'], ['cake', 10, 48, 11, 'somebody’s birthday cake'], ['fount', 52, 20, 17, 'the fountain']];
const RUNS = [[38, 44, 6], [64, 36, 8], [12, 24, 10], [90, 22, 12], [38, 30, 15], [66, 40, 20]];          // where he wants it, and how wide he is by then
const FEN_SAYS = ['Good boy.', 'He’s growing.', 'He was smaller than that this morning.', 'That’s a lot of dog.', 'That isn’t a dog.', 'Who’s a good boy? It’s him. He’s enormous.'];
function fetch_(box, b, done) {
  const again = b.game?.arcade, made = [], R = k => again ? made[k] ??= aim(k) : RUNS[k]; let n = -1, x = 50, broke = [], run = null, over = false, left = 0, down = false; const LIM = 3, gone = new Set();
  frame(box, b, `<div class="k-play"><div class="k-lawn" id="f-lawn">${img('rk2lawn', 'k-back')}<svg id="f-svg" preserveAspectRatio="none" aria-hidden="true"><path id="f-run" class="k-run"/></svg><i class="k-want" id="f-want"></i>${THINGS.map(([k, X, Y, w], i) => img('rks-' + k, 'k-thing', `left:${X}%;top:${Y}%;width:${w}%`).replace('<img', `<img id="ft-${i}"`)).join('')}${img('rks-stick', 'k-stick', 'left:50%;top:84%').replace('<img', '<img id="f-stick"')}${img('rks-wolf', 'k-pup', '').replace('<img', '<img id="f-pup"')}${img('rks-thor', 'k-thor', '').replace('<img', '<img id="f-thor"')}<p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p><button class="go" id="f-go">Throw it</button></footer>`);
  const lawn = $('f-lawn'), A = Math.max(1, Math.min(2.4, lawn.clientHeight / lawn.clientWidth || 1.64)), HOME = 86; $('f-svg').setAttribute('viewBox', `0 0 100 ${100 * A}`);
  const place = (e, X, Y) => { e.style.left = X + '%'; e.style.top = Y + '%'; };
  const show = () => { const [X, Y, w] = R(n); place($('f-thor'), x, HOME); if (!run) { place($('f-pup'), x + (x > 70 ? -14 : 14), HOME + 5); $('f-pup').style.scale = x > 70 ? '1 1' : '-1 1'; } $('f-pup').style.width = 9 + w * 1.15 + '%'; place($('f-want'), X, Y); $('f-want').hidden = !!run; const dx = X - x, dy = (Y - HOME) * A, l = Math.hypot(dx, dy), px = -dy / l * w / 2, py = dx / l * w / 2, a = [x, HOME * A], q = [X, Y * A]; $('f-run').setAttribute('d', run ? '' : `M${a[0] - px} ${a[1] - py}L${q[0] - px} ${q[1] - py}L${q[0] + px} ${q[1] + py}L${a[0] + px} ${a[1] + py}Z`); $('toy-say').textContent = again ? `${n} thrown, ${broke.length} broken` : `${broke.length} broken`; $('toy-say').classList.toggle('late', broke.length >= (again ? LIM - 1 : LIM)); };
  // what's in the way between where he's standing and where it lands. A thing's in the way if its feet are.
  const inWay = (from, k = n) => THINGS.map((_, i) => i).filter(i => { if (gone.has(i)) return false; const [X, Y, w] = R(k), [, tx, ty, tw] = THINGS[i], ax = from, ay = HOME * A, bx = X, by = Y * A, cx = tx, cy = ty * A, t = Math.max(0, Math.min(1, ((cx - ax) * (bx - ax) + (cy - ay) * (by - ay)) / ((bx - ax) ** 2 + (by - ay) ** 2))); return Math.hypot(ax + t * (bx - ax) - cx, ay + t * (by - ay) - cy) < w / 2 + tw * .22; });
  // In the mead hall it's somewhere new every time, and there's nearly always one way through.
  function aim(k) { let best; for (let i = 0; i < 40; i++) { made[k] = [rnd(12, 88), rnd(20, 50), Math.min(30, 6 + k * 1.3)]; let least = 9; for (let X = 8; X <= 92; X += 3) least = Math.min(least, inWay(X, k).length); if (!best || least < best[0]) best = [least, made[k]]; if (!least) break; } return best[1]; }
  const pop = t => { const e = $('f-pop'); e.textContent = t; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
  function next() { n++; run = null; left = again ? Math.max(5, 12 - n * .5) : n < 2 ? 14 : 9; $('f-go').disabled = false; $('f-say').textContent = n ? 'Walk along until he’s got a clear run, then throw.' : 'Slide him along the path. The pup runs straight at the ring.'; place($('f-stick'), x, HOME - 5); $('f-stick').hidden = false; show(); }
  function throwIt() {
    if (run || over || n < 0) return; run = {t: 0, hit: inWay(x).map(i => [i, THINGS[i][2]]).sort((a, c) => c[1] - a[1]).map(a => a[0]), back: false, from: x}; $('f-go').disabled = true; sound('miss', 0, .6); $('f-stick').hidden = false; show();
  }
  const walk = X => { if (run || over) return; x = Math.max(8, Math.min(92, X)); place($('f-stick'), x, HOME - 5); show(); };
  heard(lawn, [['pointerdown', e => { down = true; lawn.setPointerCapture?.(e.pointerId); walk(at(lawn, e)[0]); }], ['pointermove', e => { if (down) walk(at(lawn, e)[0]); }], ['pointerup', () => { down = false; }], ['pointercancel', () => { down = false; }]]);
  $('f-go').addEventListener('click', throwIt); const key = e => { if (e.key === 'ArrowLeft') walk(x - 4); if (e.key === 'ArrowRight') walk(x + 4); }; addEventListener('keydown', key);
  const ck = clock(d => {
    if (over) return;
    if (!run) { left -= d; if (left < 4 && !run) $('f-say').textContent = 'He can’t wait much longer.'; if (left <= 0) throwIt(); return; }
    if (run.done) return; run.t += d; const [X, Y] = R(n), fly = Math.min(1, run.t / .55), q = Math.max(0, Math.min(1, (run.t - .3) / .75)), h = Math.max(0, Math.min(1, (run.t - 1.35) / .8)), s = $('f-stick'), pup = $('f-pup');
    if (h <= 0) { place(s, run.from + (X - run.from) * fly, HOME - 5 + (Y - HOME + 5) * fly - Math.sin(fly * Math.PI) * 9); s.style.rotate = fly * 900 + 'deg'; } else s.hidden = true;
    const py = h ? Y + (HOME + 5 - Y) * h : HOME + 5 + (Y - HOME - 5) * q, px = h ? X + (run.from - X) * h : run.from + (X - run.from) * q; place(pup, px, py + Math.abs(Math.sin(run.t * 16)) * -1.6); pup.style.scale = (h ? run.from - X : X - run.from) < 0 ? '-1 1' : '1 1';
    while (run.hit.length && py <= THINGS[run.hit[0]][2] + 3 && !h) { const i = run.hit.shift(), e = $('ft-' + i); gone.add(i); broke.push(i); sound(any(['crunch', 'crash', 'china']), 0, .7); navigator.vibrate?.(40); pop('That was ' + THINGS[i][4]); if (!rkCalm()) { e.animate([{translate: '-50% -86%', rotate: '0deg', opacity: 1}, {translate: `${rnd(-160, 60)}% -330%`, rotate: rnd(-300, 300) + 'deg', opacity: 0}], {duration: 700, easing: 'cubic-bezier(.2,.7,.5,1)'}); lawn.animate([{translate: '0 0'}, {translate: '-5px 4px'}, {translate: '4px -3px'}, {translate: '0 0'}], {duration: 220}); } setTimeout(() => e.remove(), rkCalm() ? 0 : 690); show(); $('f-run').setAttribute('d', ''); }
    if (h >= 1) { sound('bark', 0, .8); pop(FEN_SAYS[n] || any(FEN_SAYS)); run = {done: 1}; x = Math.max(8, Math.min(92, x)); setTimeout(() => { if (!box.isConnected || over) return; if (again ? broke.length < LIM : n + 1 < RUNS.length) next(); else { over = true; ck.stop(); setTimeout(() => done(again ? n + 1 : broke.length <= LIM), 900); } }, again ? 600 : 1100); }
  });
  next();
  return {state: () => ({n, x, broke: broke.length, busy: !!run, over}), walk, throwIt, inWay, hold: ck.hold, late: () => { left = 0; }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* The quiet prayer: push the loud ones off it, and hold your finger on it long enough to read it. They don't stay pushed. */
const MAIL = [
  {quiet: 'Please can you do the thunder somewhere else? The baby can’t sleep.', loud: ['MAKE ME KING', 'SMITE MY BROTHER-IN-LAW', 'I WANT A BIGGER BOAT']},
  {quiet: 'I don’t need anything. The barley came up. I only wanted to say.', loud: ['LET US WIN', 'NO, LET US WIN', 'THOR! LOOK AT MY SWORD!', 'RAIN ON HIS FIELD, NOT MINE']},
  {quiet: 'I lost my mitten. It was red. Thank you for looking.', loud: ['MAKE HELGA LOVE ME', 'MAKE ME TALLER', 'ANSWER ME!', 'THOR! IT’S KING GORM AGAIN!', 'I’LL BUILD YOU A STATUE', 'GOLD']},
];
// Only in the mead hall
const MAIL_MORE = {quiet: ['The cat came back. You can stop looking.', 'I’m not asking for anything. I only like talking to you.', 'Could you say hello to my dad? He’s up there somewhere.', 'It’s my birthday. Nobody’s remembered. I thought that I’d tell somebody.', 'Please let it snow. Only a little bit.', 'I said a bad word and I’m sorry.', 'Do you ever get tired? I do.', 'Thank you for the rain. The well was nearly empty.', 'I can’t sleep. Are you awake?', 'It isn’t for me. It’s for the old man next door.'], loud: ['MAKE ME KING', 'I WANT A BIGGER BOAT', 'LET US WIN', 'ANSWER ME!', 'GOLD', 'MAKE ME TALLER', 'MORE GOLD', 'SMITE HIM', 'SMITE ALL OF THEM', 'MAKE HIS COWS FALL OVER', 'I SAID GOLD', 'I’VE BUILT YOU A SHED', 'WHERE’S MY GOLD', 'THOR! OVER HERE!', 'MY SHIP’S BETTER THAN HIS SHIP', 'IT’S KING GORM AGAIN']};
function listen(box, b, done) {
  const A = b.game?.arcade, soft = A && jumble([...MAIL.map(x => x.quiet), ...MAIL_MORE.quiet]), pile = k => A ? {quiet: soft[k % soft.length], loud: jumble(MAIL_MORE.loud).slice(0, Math.min(8, 3 + (k >> 1)))} : MAIL[k];
  let r = -1, got = 0, left = 0, T = 1, cards = [], read = 0, held = false, busy = true, over = false, drag = null;
  frame(box, b, `<div class="k-play"><div class="k-gbar" id="g-bar"><i id="g-left"></i></div><div class="k-mail" id="m-box">${img('rk2letters', 'k-back')}<p class="k-quiet" id="m-quiet"><span></span><i id="m-read"></i></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p></footer>`);
  const area = $('m-box'), quietOne = $('m-quiet');
  const put = c => { c.el.style.transform = `translate(calc(${c.x}cqw - 50%),calc(${c.y}cqh - 50%)) rotate(${c.a}deg)`; };
  function round() {
    r++; const M = pile(r); T = left = A ? Math.max(8, 17 - r * .8) : 20 + r * 3; read = 0; held = false; cards.forEach(c => c.el.remove()); quietOne.classList.remove('k-open'); quietOne.firstChild.textContent = M.quiet; quietOne.hidden = false;
    cards = jumble(M.loud).map((t, i) => { const el = document.createElement('div'); el.className = 'k-loud'; el.textContent = t; el.style.setProperty('--h', [8, 22, 350, 40, 14, 0][i % 6]); area.append(el); const c = {el, x: 50 + rnd(-5, 5), y: 50 + rnd(-6, 6), a: rnd(-9, 9), vx: 0, vy: 0, wait: 0, home: [50 + rnd(-9, 9), 50 + rnd(-9, 9)]}; el.addEventListener('pointerdown', e => { if (busy) return; e.preventDefault(); drag = c; c.off = at(area, e).map((q, k) => q - [c.x, c.y][k]); c.last = [c.x, c.y, performance.now()]; area.append(el); area.setPointerCapture?.(e.pointerId); sound('tink', 0, .25); }); put(c); return c; });
    $('f-say').textContent = A ? 'Drag the loud ones off it. Then hold your finger on the quiet one.' : ['Drag the loud ones out of the way. Then hold your finger on the quiet one.', 'They come back faster now.', 'Last pile.'][r]; count(); busy = false;
  }
  const count = () => { $('toy-say').textContent = A ? `${got} read` : `${got} of 3`; };
  const covered = () => { const q = quietOne.getBoundingClientRect(), x = q.left + q.width / 2, y = q.top + q.height / 2; return cards.some(c => { const k = c.el.getBoundingClientRect(); return x > k.left - q.width * .14 && x < k.right + q.width * .14 && y > k.top - q.height * .1 && y < k.bottom + q.height * .1; }); };
  heard(area, [['pointermove', e => { if (!drag) return; const [x, y] = at(area, e), t = performance.now(), nx = Math.max(2, Math.min(98, x - drag.off[0])), ny = Math.max(2, Math.min(98, y - drag.off[1])), dt = Math.max(8, t - drag.last[2]) / 1000; drag.vx = Math.max(-150, Math.min(150, drag.vx * .5 + (nx - drag.x) / dt * .5)); drag.vy = Math.max(-150, Math.min(150, drag.vy * .5 + (ny - drag.y) / dt * .5)); drag.x = nx; drag.y = ny; drag.last = [nx, ny, t]; put(drag); }], ...['pointerup', 'pointercancel'].map(k => [k, () => { if (drag) { drag.wait = Math.max(.7, 2.6 - r * (A ? .15 : .4)); drag = null; } held = false; }])]);
  quietOne.addEventListener('pointerdown', e => { e.preventDefault(); if (!busy) held = true; }); for (const k of ['pointerup', 'pointercancel', 'pointerleave']) quietOne.addEventListener(k, () => { held = false; });
  function end(good) { busy = true; if (good) { got++; sound('heal', 0, .6); } else sound('ko', 0, .5); quietOne.classList.add('k-open'); cards.forEach(c => c.el.classList.add('k-hushed')); $('f-say').textContent = good ? 'He read it twice.' : 'The pile closed up again. That’s what it said.'; count(); setTimeout(() => { if (!box.isConnected || over) return; if (A ? good : r + 1 < MAIL.length) round(); else { over = true; ck.stop(); done(A ? got : got >= 2); } }, A && good ? 1300 : 3600); }
  const ck = clock(d => {
    if (busy || over) return; left -= d; $('g-left').style.transform = `scaleX(${Math.max(0, left / T)})`; $('g-bar').classList.toggle('late', left <= 5);
    for (const c of cards) { if (c === drag) continue; if (Math.abs(c.vx) + Math.abs(c.vy) > 3) { c.x += c.vx * d; c.y += c.vy * d; c.vx *= 1 - 3.4 * d; c.vy *= 1 - 3.4 * d; if (c.x < 6 || c.x > 94) { c.x = Math.max(6, Math.min(94, c.x)); c.vx *= -.3; } if (c.y < 5 || c.y > 95) { c.y = Math.max(5, Math.min(95, c.y)); c.vy *= -.3; } } else if ((c.wait -= d) <= 0) { const dx = c.home[0] - c.x, dy = c.home[1] - c.y, l = Math.hypot(dx, dy); if (l > .6) { const v = Math.min(30, 9 + r * (A ? 1.6 : 5)) * d; c.x += dx / l * Math.min(v, l); c.y += dy / l * Math.min(v, l); } } put(c); }
    const hid = covered(); read = Math.max(0, Math.min(1, read + d * (held && !hid ? .72 : -.5))); $('m-read').style.transform = `scaleX(${read})`; quietOne.classList.toggle('k-hid', hid);
    if (read >= 1) end(true); else if (left <= 0) end(false);
  });
  round();
  return {state: () => ({r, got, left, busy, over, covered: covered(), read}), clear: () => cards.forEach((c, i) => { c.x = 50; c.y = i % 2 ? 7 : 93; c.vx = c.vy = 0; c.wait = 2.2; put(c); }), hold: ck.hold, late: x => { left = x; }, stop: () => { over = true; ck.stop(); quiet(); }};
}

/* Two games the giants' children play. The horn's got the sea on the other end, and the cat isn't a cat. */
function outgard(box, b, done) {
  const A = b.game?.arcade; let part = 0, gulps = 0, left = 9, p = 0, best = 0, over = false, busy = true, last = null, t = 0;
  frame(box, b, `<div class="k-play"><div class="k-gbar" id="g-bar"><i id="g-left"></i></div><div class="k-out" id="o-box">${img('rk2outgardf', 'k-back')}<div id="o-in"></div><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p></footer>`);
  const area = $('o-box'), say = x => { $('f-say').textContent = x; }, pop = x => { const e = $('f-pop'); e.textContent = x; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
  // The cat, as a drawing that can be pulled: four feet that stay where they are, and a middle that doesn't.
  const catSVG = k => { const y = 84 - k * 64, s = 1 - k * .12, paw = k >= 1 ? 7 : 0; return `<svg viewBox="0 0 100 130" class="k-cat" aria-hidden="true"><ellipse cx="50" cy="121" rx="38" ry="4" fill="#0007"/><path d="M22 118C22 ${y + 20} 30 ${y} 50 ${y}S78 ${y + 20} 78 118L66 118C66 ${y + 32} 60 ${y + 20} 50 ${y + 20}S34 ${y + 32} 34 118Z" fill="#6f7683" stroke="#434955" stroke-width=".8"/><path d="M34 118C34 ${y + 32} 40 ${y + 20} 50 ${y + 20}S66 ${y + 32} 66 118" fill="none" stroke="#c9ced6" stroke-width="1.6" opacity=".7"/>${[0, 1, 2, 3, 4].map(i => { const a = Math.PI * (.2 + i * .15), r1 = 1; const X = 50 - Math.cos(a) * 24, Y = y + 14 + (118 - y) * .42 * (1 - Math.sin(a)); return k > .55 ? `<path d="M${X - 4} ${Y}q4 -5 8 0q-4 5 -8 0M${X - 1} ${Y + 5}q4 -5 8 0" fill="none" stroke="#3f6a5c" stroke-width="1" opacity="${(k - .55) * 2}"/>` : `<path d="M${X - 4} ${Y}q4 3 8 0" fill="none" stroke="#4b515c" stroke-width="1.6"/>`; }).join('')}<g transform="translate(0 ${-paw})"><path d="M66 112h14q4 6 0 8h-15q-2 -4 1 -8Z" fill="#7d8592"/></g><path d="M20 112h14q3 6 0 8h-15q-3 -4 1 -8Z" fill="#7d8592"/><path d="M78 112C92 112 94 100 88 92C84 88 80 92 83 96C87 101 84 105 77 105Z" fill="#4b515c"/><g transform="translate(18 ${104 - k * 8}) scale(${s})"><path d="M-13 -6L-14 -20L-6 -13H6L14 -20L13 -6C13 4 7 9 0 9S-13 4 -13 -6Z" fill="#6f7683" stroke="#434955" stroke-width=".8"/><path d="M-5 3q5 -5 10 0q-5 4 -10 0Z" fill="#c9ced6"/><path d="M-1.4 1.6h2.8L0 3Z" fill="#c87a80"/><ellipse cx="-6" cy="-5" rx="3" ry="${k > .7 ? 2.6 : 1.4}" fill="#d8c84a"/><ellipse cx="6" cy="-5" rx="3" ry="${k > .7 ? 2.6 : 1.4}" fill="#d8c84a"/><ellipse cx="-6" cy="-5" rx=".7" ry="${k > .7 ? 2.4 : 1.2}" fill="#15131a"/><ellipse cx="6" cy="-5" rx=".7" ry="${k > .7 ? 2.4 : 1.2}" fill="#15131a"/><path d="M-5 3L-18 1M-5 4L-18 6M5 3L18 1M5 4L18 6" stroke="#e8ecf0" stroke-width=".4"/></g></svg>`; };
  function horn() { part = 1; left = 9; busy = !!A; if (A) setTimeout(() => { if (box.isConnected && !over) { busy = false; say('Go!'); sound('round', 0, .6); } }, 1200); $('o-in').innerHTML = `<div class="k-horn">${img('rks-horn')}<i id="o-level"></i></div><button class="k-gulp" id="o-gulp"><b id="o-n">0</b><span>Gulp</span></button>`; say(A ? 'Get ready.' : 'Tap as fast as you can. It’s only one drink.'); $('o-gulp').addEventListener('pointerdown', e => { e.preventDefault(); gulp(); }); $('o-gulp').addEventListener('click', e => { if (!e.detail) gulp(); }); }
  function gulp() { if (part !== 1 || busy) return; gulps++; $('o-n').textContent = gulps; sound('goo', 0, .35); navigator.vibrate?.(8); const e = $('o-gulp'); if (!rkCalm()) e.animate([{scale: .92}, {scale: 1}], {duration: 90}); $('o-level').style.height = Math.min(9, gulps * .12) + '%'; }
  function hornDone() { busy = true; sound('wave', 0, .7); pop(gulps < 5 ? 'It hasn’t moved' : 'It’s gone down by the width of a finger'); say(`${gulps} gulps. The giants look into the horn, and then they look at each other.`); setTimeout(() => { if (!box.isConnected || over) return; if (!A) return cat(); over = true; ck.stop(); done(gulps); }, A ? 1900 : 3600); }
  function cat() { part = 2; left = 24; p = 0; busy = false; $('o-in').innerHTML = `<div class="k-catbox" id="o-cat">${catSVG(0)}</div>`; say('Pull the cat up off the floor. Swipe up, and keep swiping.'); }
  heard(area, [['pointerdown', e => { if (part !== 2 || busy) return; last = at(area, e)[1]; area.setPointerCapture?.(e.pointerId); }], ['pointermove', e => { if (last == null || part !== 2 || busy) return; const y = at(area, e)[1], up = last - y; last = y; if (up > 0) pull(up); }], ...['pointerup', 'pointercancel'].map(k => [k, () => { last = null; }])]);
  const pull = up => { if (part !== 2 || busy) return; p = Math.min(1, p + up * .0044 * (1 - p * .35)); };
  function lifted() { busy = true; best = 1; $('o-cat').innerHTML = catSVG(1); sound('quake', 0, 1); navigator.vibrate?.([80, 40, 160]); if (!rkCalm()) area.animate([{translate: '0 0'}, {translate: '-9px 7px'}, {translate: '8px -6px'}, {translate: '-4px 3px'}, {translate: '0 0'}], {duration: 620}); pop('One paw'); say('One paw came off the floor. Nobody in the hall is laughing any more.'); over = true; ck.stop(); setTimeout(() => box.isConnected && done(true), 3200); }
  const ck = clock(d => {
    t += d; if (busy || over) return; left -= d; $('g-left').style.transform = `scaleX(${Math.max(0, left / (part === 1 ? 9 : 24))})`; $('g-bar').classList.toggle('late', left <= 3);
    if (part === 1) { if (left <= 0) hornDone(); return; }
    if (last == null || true) p = Math.max(0, p - d * (last == null ? .16 : .035)); best = Math.max(best, p); $('toy-say').textContent = Math.round(p * 100) + '%'; $('o-cat').innerHTML = catSVG(p); if (p > .5 && t % 3 < d) say(any(['It hasn’t noticed.', 'It’s a lot of cat.', 'There seems to be more of it.']));
    if (p >= .995) lifted(); else if (left <= 0) { over = true; ck.stop(); sound('ko', 0, .5); say('It’s gone back to sleep.'); setTimeout(() => box.isConnected && done(false), 2200); }
  });
  horn();
  return {state: () => ({part, gulps, p, busy, over, left}), gulp, pull, hold: ck.hold, late: () => { left = 0; }, stop: () => { over = true; ck.stop(); quiet(); }};
}

/* Across the pond, with somebody very small on your back. The leaves sink, and when his shadow's over you, you don't move. */
function hop(box, b, done) {
  const A = b.game?.arcade, ROWS = 7, Y = r => r < 0 ? 93 : r >= ROWS ? 6 : 80 - r * 11, LIVES = 3;
  let pads = [], r = -1, x = 50, on = null, lives = LIVES, air = null, shade = null, next = 5, over = false, sunk = 0, t = 0, safe = false, best = -1, pts = 0, lap = 0;
  frame(box, b, `<div class="k-play"><div class="k-water" id="h-box">${img('rk2water', 'k-back')}<div id="h-pads"></div>${img('rks-frogsit', 'k-frog').replace('<img', '<img id="h-frog"')}<svg class="k-shade" id="h-shade" viewBox="0 0 100 130" aria-hidden="true"><path d="M50 4C54 20 54 34 53 44C70 34 88 40 99 58C84 54 70 60 60 68C58 84 56 96 54 104L58 128L50 108L42 128L46 104C44 96 42 84 40 68C30 60 16 54 1 58C12 40 30 34 47 44C46 34 46 20 50 4Z"/></svg><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p></footer>`);
  const area = $('h-box'), frog = $('h-frog'), say = s => { $('f-say').textContent = s; }, pop = s => { const e = $('f-pop'); e.textContent = s; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
  for (let k = 0; k < ROWS; k++) { const v = (k % 2 ? -1 : 1) * (5 + k * 1.1), gap = 40 - Math.min(6, k); for (let i = 0; i < 4; i++) pads.push({k, x: i * gap - 10 + k * 9, v, w: 25 - k * .8, sink: 0, id: pads.length, span: gap * 4}); }
  $('h-pads').innerHTML = pads.map(p => `<button class="k-pad2" id="hp-${p.id}" aria-label="A leaf" style="width:${p.w}%">${img('rks-pad')}</button>`).join('');
  const show = () => { for (const p of pads) { const e = $('hp-' + p.id); e.style.left = p.x + '%'; e.style.top = Y(p.k) + '%'; e.style.scale = 1 - p.sink * .35; e.style.opacity = 1 - p.sink * .75; } if (!air) { frog.style.left = x + '%'; frog.style.top = Y(r) + (on ? on.sink * 1.6 : 0) + '%'; } $('toy-say').textContent = (A ? `${pts} leaves ` : '') + ('♥'.repeat(Math.max(0, lives)) || (A ? '' : 'Out')); };
  const back = why => { lives--; sound('wave', 0, .6); navigator.vibrate?.(60); pop(why); air = null; on = null; frog.src = picSrc('rks-frogsit'); r = -1; x = 50; shade = null; next = 4; $('h-shade').setAttribute('class', 'k-shade'); if (lives <= 0) { over = true; ck.stop(); say('Bog fishes the two of you out with a reed.'); setTimeout(() => box.isConnected && done(A ? pts : false), 1800); } best = -1; show(); };
  function jump(to) {          // to: a pad, or the far bank
    if (air || over) return; const far = to === 'bank'; if (far ? r !== ROWS - 1 : to.k !== r + 1 && to.k !== r - 1 && !(to.k === r && to !== on)) return; const tx = far ? x : to.x; if (Math.abs(tx - x) > 40) return say('Too far. Wait for a nearer one.');
    if (shade?.on) return back('He saw you move'); air = {t: 0, x0: x, y0: Y(r), to, far}; if (on) on.sink = Math.max(0, on.sink - .2); on = null; frog.src = picSrc('rks-froghop'); sound('blur', 0, .4); frog.style.scale = tx < x ? '-1 1' : '1 1';
  }
  area.addEventListener('pointerdown', e => { e.preventDefault(); const [X, y] = at(area, e); if (r === ROWS - 1 && y < 14) return jump('bank'); const l = pads.filter(p => [r + 1, r - 1, r].includes(p.k) && p !== on && p.k >= 0).map(p => [Math.hypot(p.x - X, (Y(p.k) - y) * 1.3), p]).sort((a, c) => a[0] - c[0])[0]; if (l && l[0] < 17) jump(l[1]); });
  $('h-pads').addEventListener('click', e => { if (e.detail) return; const x = e.target.closest('.k-pad2'); if (x) jump(pads[+x.id.slice(3)]); });          // a keyboard's Enter
  const ck = clock(d => {
    if (over) return; t += d; const still = shade?.on;
    for (const p of pads) { if (!still) p.x += p.v * d; if (p.v > 0 && p.x > 118) p.x -= p.span; if (p.v < 0 && p.x < -18) p.x += p.span; if (p !== on) p.sink = Math.max(0, p.sink - d * .5); }
    if (air) { air.t += d / .34; const k = Math.min(1, air.t), tx = air.far ? air.x0 : air.to.x, ty = air.far ? 7 : Y(air.to.k); frog.style.left = air.x0 + (tx - air.x0) * k + '%'; frog.style.top = air.y0 + (ty - air.y0) * k - Math.sin(k * Math.PI) * 5 + '%'; if (k >= 1) { const a = air; air = null; frog.src = picSrc('rks-frogsit'); if (a.far && A) { lap++; pts += 3; for (const p of pads) p.v *= 1.16; sound('assemble', 0, .5); pop('And back again'); r = best = -1; x = 50; on = null; return show(); } if (a.far) { r = ROWS; x = tx; over = true; ck.stop(); show(); sound('assemble', 0, .6); pop('The other side'); say('She looks at it for a long time. It’s the same as this side. She doesn’t mind.'); return setTimeout(() => box.isConnected && done(true), 3000); } r = a.to.k; x = a.to.x; on = a.to; if (r > best) pts++; best = Math.max(best, r); sound('thud', 0, .25); if (a.to.sink > .85) return back('It sank'); } }
    else if (on) { x = on.x; if (!still) on.sink += d * (.3 + r * .022) * 1.1 ** lap; if (on.sink >= 1) return back('It sank'); if (x < -4 || x > 104) return back('It floated off with you'); }
    // The shadow: a second's warning, then it's over you for a while. Leaves don't sink while everybody's holding their breath.
    if (!shade && (next -= d) <= 0) { shade = {t: 0, on: false}; $('h-shade').setAttribute('class', 'k-shade k-come'); sound('wind', 0, .4); say('Here he comes. Get still.'); }
    if (shade) { shade.t += d; if (!shade.on && shade.t > 1.15) { if (air) shade.t = 1.1; else { shade.on = true; $('h-shade').setAttribute('class', 'k-shade k-over'); pop('Don’t move'); } } if (shade.on && shade.t > 3.1) { shade = null; next = rnd(4.5, 7); $('h-shade').setAttribute('class', 'k-shade'); say('He’s gone past.'); } }
    show();
  });
  say('Tap a leaf to jump to it. They sink, so don’t stay.'); show();
  return {state: () => ({r, x, lives, over, air: !!air, shade: !!shade, on: !!shade?.on, best, t}), pads, jump, rows: ROWS, hold: ck.hold, late: () => { lives = 1; back('It sank'); }, stop: () => { over = true; ck.stop(); quiet(); }};
}

/* The hammer: flick it away, and it comes back from wherever it likes. Have your hand there when it does. */
const HITS = ['It went through a cloud.', 'It hit a mountain. The mountain’s moved.', 'A goose has changed its mind about the south.', 'That was a bridge.', 'Somebody’s chimney.', 'It knocked on a door. A long way off. Somebody answered it.', 'There’s a hole in the moon now. It’s only a small one.'];
const OUCH = ['That was his head. It’s fine.', 'It’s gone past him. It’s come back. That was his other ear.', 'It landed on his foot.', 'He ducked. It didn’t.'];
function hammer(box, b, done) {
  const A = b.game?.arcade, TOTAL = 6, NEED = 3; let n = 0, got = 0, drops = 0, fly = null, over = false, hand = [50, 78], from = null, said = jumble(HITS), ow = jumble(OUCH);
  frame(box, b, `<div class="k-play"><div class="k-field" id="h-box">${img('rk2field', 'k-back')}<i class="k-spot" id="h-spot"></i>${img('rks-reach', 'k-hand').replace('<img', '<img id="h-hand"')}${img('rks-hammer', 'k-ham').replace('<img', '<img id="h-ham"')}<p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p></footer>`);
  const area = $('h-box'), ham = $('h-ham'), spot = $('h-spot'), say = s => { $('f-say').textContent = s; }, pop = s => { const e = $('f-pop'); e.textContent = s; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
  const put = (e, x, y, k = 1, a = 0, o = 1) => { e.style.left = x + '%'; e.style.top = y + '%'; e.style.scale = k; e.style.rotate = a + 'deg'; e.style.opacity = o; };
  const ready = () => { fly = null; spot.hidden = true; $('h-hand').hidden = false; put($('h-hand'), ...hand); put(ham, hand[0] + 2, hand[1] - 12); count(); say(n && !A ? `${TOTAL - n} left. Flick it.` : 'Flick up to throw it.'); };
  const count = () => { $('toy-say').textContent = A ? `${got} caught ` + '♥'.repeat(Math.max(0, 3 - drops)) : `${got} of ${NEED}`; };
  function toss(a) { if (fly || over) return; n++; fly = {way: 'out', t: 0, a, x: hand[0], y: hand[1] - 10}; sound('miss', 0, .8); sound('hammer', .5, .5); say('…'); }
  heard(area, [['pointerdown', e => { e.preventDefault(); area.setPointerCapture?.(e.pointerId); const p = at(area, e); if (fly?.way === 'in') { hand = p; put($('h-hand'), ...hand); from = [...p, 0]; } else if (!fly) from = [...p, performance.now()]; }],
    ['pointermove', e => { const p = at(area, e); if (fly?.way === 'in' && from) { hand = p; put($('h-hand'), ...hand); } }], ['pointerup', e => { const p = at(area, e); if (!fly && from && from[1] - p[1] > 7) toss(Math.atan2(p[0] - from[0], from[1] - p[1])); else if (!fly && from) say('Harder. Flick it up.'); from = null; }], ['pointercancel', () => { from = null; }]]);
  const key = e => { if (!fly && (e.key === ' ' || e.key === 'ArrowUp') && e.target === document.body) { e.preventDefault(); toss(0); } else if (fly?.way === 'in') { const k = {ArrowLeft: [-7, 0], ArrowRight: [7, 0], ArrowUp: [0, -7], ArrowDown: [0, 7]}[e.key]; if (k) { hand = [hand[0] + k[0], hand[1] + k[1]]; put($('h-hand'), ...hand); } } }; addEventListener('keydown', key);
  function land() {
    const f = fly, near = Math.hypot(hand[0] - f.tx, (hand[1] - f.ty) * 1.4) < 15; fly = {way: 'rest'}; spot.hidden = true;
    if (near) { got++; sound('smash', 0, .8); sound('lightning', .05, .5); navigator.vibrate?.(50); pop(got === NEED && !A ? 'It’s starting to like him' : 'Caught it'); put(ham, hand[0] + 2, hand[1] - 12); } else { drops++; sound('stomp', 0, .9); navigator.vibrate?.([60, 30, 60]); pop(ow.pop() || 'Ow'); if (!rkCalm()) area.animate([{translate: '0 0'}, {translate: '-7px 6px'}, {translate: '6px -5px'}, {translate: '0 0'}], {duration: 300}); put(ham, f.tx, f.ty, 1, 120, .9); }
    count(); setTimeout(() => { if (!box.isConnected || over) return; if (A ? drops >= 3 : got >= NEED || n >= TOTAL || got + TOTAL - n < NEED) { over = true; ck.stop(); done(A ? got : got >= NEED); } else { hand = [50, 78]; ready(); } }, A && near ? 700 : 1700);
  }
  const ck = clock(d => {
    if (!fly || over || fly.way === 'rest') return; fly.t += d;
    if (fly.way === 'out') { const k = fly.t / .6; put(ham, fly.x + Math.sin(fly.a) * 70 * k, fly.y - Math.cos(fly.a) * 76 * k, Math.max(.1, 1 - k * .85), k * 1080, k < 1 ? 1 : 0); if (fly.t > .95 && !fly.said) { fly.said = 1; sound(any(['crash', 'thud', 'crunch', 'quake']), 0, .45); say(said.pop() || HITS[0]); } if (fly.t > (A ? 1.3 : 2.5)) { const side = any([-1, 1]), T = A ? Math.max(.62, 1.7 - n * .07) : Math.max(1.05, 1.9 - n * .17); fly = {way: 'in', t: 0, T, sx: 50 + side * rnd(8, 40), sy: rnd(26, 44), tx: rnd(18, 82), ty: rnd(56, 88), bend: rnd(-26, 26)}; spot.hidden = false; put(spot, fly.tx, fly.ty, 2.2, 0, .3); sound('wind', 0, .5); say('Here it comes. Put your hand where the ring is.'); } return; }
    const k = Math.min(1, fly.t / fly.T), e = k * k; put(ham, fly.sx + (fly.tx - fly.sx) * e + Math.sin(k * Math.PI) * fly.bend, fly.sy + (fly.ty - fly.sy) * e, .06 + e * 1.1, k * 1500, 1); put(spot, fly.tx, fly.ty, 2.2 - 1.2 * k, 0, .3 + .7 * k); if (k >= 1) land();
  });
  ready();
  return {state: () => ({n, got, over, way: fly?.way || '', to: fly?.way === 'in' ? [fly.tx, fly.ty] : null, t: fly?.t}), toss, reach: (x, y) => { hand = [x, y]; put($('h-hand'), ...hand); }, hold: ck.hold, late: () => { n = TOTAL; got = 0; over = true; ck.stop(); done(false); }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}
return {fetch: fetch_, listen, outgard, hop, hammer, RUNS, THINGS};
})());


/* ---- Chapter 3's minigames. Written like toys2.js: name(box, beat, done). ---- */
Object.assign(RK_TOYS, (() => {
const {rnd, any, frame, clock} = RK;
const img = (n, cls = '', id = '') => `<img class="${cls}"${id && ` id="${id}"`} src="${picSrc(n)}" alt="" draggable="false">`;
const pop = x => { const e = $('f-pop'); if (!e) return; e.textContent = x; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); }, say = x => { const e = $('f-say'); if (e) e.textContent = x; };
const shake = (e, n = 1) => rkCalm() || e.animate([{translate: '0 0'}, {translate: `${-9 * n}px ${7 * n}px`}, {translate: `${8 * n}px ${-6 * n}px`}, {translate: `${-4 * n}px ${3 * n}px`}, {translate: '0 0'}], {duration: 380});

/* The way down: you've got her by the hand, and she's got questions. Lean left or right to answer. At the bottom you have to let go. */
const ASKS3 = [
  ['Is it far?', ['Not very', 'That’s what Papa said.'], ['Yes', 'It’s all right. I’ve brought a sandwich.']],
  ['Do you know any songs?', ['No', 'I’ll teach you one. It’s about a goat.'], ['One. It’s sad', 'We can put a goat in it.']],
  ['Why’s everybody down here so cold?', ['They’re dead', 'That isn’t their fault.'], ['Nobody looks after them', 'I could do that.']],
  ['Is Fen allowed to visit?', ['No', 'You’ll have to tell him slowly. He doesn’t understand “no”.'], ['I’ll ask', 'He has to wipe his feet.']],
  ['Was it something that I did?', ['No', 'Are you sure?'], ['It’s something you might do', 'What am I going to do?']],
  ['Is Papa coming to get me?', ['Yes', 'I’ll leave the light on, then.'], ['I don’t know', 'I’ll leave the light on anyway.']],
];
function down(box, b, done) {
  let n = 0, t = 0, phase = 'wait', held = null, from = 0, z = 0, lets = 0, over = false, step = 0; const said = [];
  frame(box, b, `<div class="k-play"><div class="k-way" id="d-box">${img('rk3stairs', 'k-back', 'd-a')}${img('rk3stairs', 'k-back', 'd-b')}<i class="k-dark" id="d-dark"></i><div class="k-two" id="d-two">${img('rks-walkers')}${img('rks-apart', 'k-off')}<i class="k-grip" id="d-grip"></i></div><p class="k-asks" id="d-asks" aria-live="polite"></p><button class="k-ans l" id="d-0" hidden></button><button class="k-ans r" id="d-1" hidden></button></div></div><footer class="k-foot"><p id="f-say" role="status"></p></footer>`);
  const area = $('d-box'), asks = x => { $('d-asks').textContent = x; $('d-asks').hidden = !x; }, offer = on => { for (const k of [0, 1]) { $('d-' + k).hidden = !on; if (on) { $('d-' + k).textContent = ASKS3[n][k + 1][0]; $('d-' + k).classList.remove('on'); } } };
  const grab = (on, x = 50) => {
    if (over || !!held === on) return; held = on ? {x} : null; from = x; $('d-two').classList.toggle('k-held', on);
    if (on) { navigator.vibrate?.(12); if (phase === 'wait') { phase = 'walk'; t = 0; say('Don’t let go.'); } else if (phase !== 'let') say(phase === 'ask' ? 'Lean left or right to answer her.' : 'Don’t let go.'); }
    else if (phase === 'let') finish('you'); else if (phase !== 'wait') { lets++; say('She’s stopped. She’s still holding her hand out.'); }
  };
  function answer(k) { if (phase !== 'ask' || over) return; said[n] = k; phase = 'reply'; t = 0; $('d-' + k).classList.add('on'); $('d-' + (1 - k)).hidden = true; asks(ASKS3[n][k + 1][1]); sound('tink', 0, .3); if (held) from = held.x; }
  function finish(who) {
    if (over) return; over = true; tale.picks.rk3told = said[5] ? 'dunno' : 'yes'; tale.picks.rk3let = who; touch(tale); sound('lull', 0, .5); asks(who === 'you' ? '' : 'It’s all right.'); say(''); $('d-two').classList.add('k-gone'); setTimeout(() => { ck.stop(); if (box.isConnected) done(true); }, who === 'you' ? 2400 : 3400);
  }
  const X = e => { const q = area.getBoundingClientRect(); return (e.clientX - q.left) / q.width * 100; };
  area.addEventListener('pointerdown', e => { if (e.target.closest('.k-ans')) return; e.preventDefault(); if (held) return; area.setPointerCapture?.(e.pointerId); held = null; grab(true, X(e)); held.id = e.pointerId; });
  area.addEventListener('pointermove', e => { if (!held || held.id !== e.pointerId) return; held.x = X(e); $('d-two').style.translate = `${Math.max(-9, Math.min(9, (held.x - from) * .5))}cqw 0`; if (phase === 'ask' && Math.abs(held.x - from) > 13) answer(held.x < from ? 0 : 1); });
  for (const k of ['pointerup', 'pointercancel']) area.addEventListener(k, e => { if (held && held.id === e.pointerId) { $('d-two').style.translate = ''; grab(false); } });
  area.addEventListener('contextmenu', e => e.preventDefault()); for (const k of [0, 1]) $('d-' + k).addEventListener('click', () => answer(k));
  const key = e => { if (e.key === ' ' && e.target === document.body) { e.preventDefault(); if (!e.repeat) grab(!held); } if (e.key === 'ArrowLeft') answer(0); if (e.key === 'ArrowRight') answer(1); }; addEventListener('keydown', key);
  const ck = clock(d => {
    const go = held && ['walk', 'reply', 'near'].includes(phase) && !over; if (go) { z += d * .16; if ((step += d) > .62) { step = 0; sound('thud', 0, .07); navigator.vibrate?.(6); } }
    for (const [id, o] of [['d-a', 0], ['d-b', .5]]) { const k = (z + o) % 1, e = $(id); e.style.scale = 1 + k * .75; e.style.opacity = id === 'd-a' ? 1 : Math.sin(k * Math.PI); }
    $('d-two').style.setProperty('--bob', go ? Math.abs(Math.sin(step / .62 * Math.PI)) * -1.6 + 'cqh' : '0cqh'); $('d-dark').style.opacity = Math.min(1, .3 + (n + (phase === 'let' ? 1 : 0)) * .13);
    if (over || !held && phase !== 'let') return; t += d;
    if (phase === 'walk' && t > (n ? 1.9 : 2.4)) { phase = 'ask'; t = 0; asks(ASKS3[n][0]); offer(true); say('Lean left or right to answer her.'); }
    else if (phase === 'ask' && t > 14) { asks('You don’t have to say.'); said[n] = 1; phase = 'reply'; t = 0; offer(false); }
    else if (phase === 'reply' && t > 3) { offer(false); asks(''); say('Don’t let go.'); t = 0; if (++n < ASKS3.length) phase = 'walk'; else { n = ASKS3.length - 1; phase = 'near'; } }
    else if (phase === 'near' && t > 2.6) { phase = 'let'; t = 0; asks('This is it, I think.'); say(''); }
    else if (phase === 'let') { if (t > 2.6 && !$('d-asks').dataset.last) { $('d-asks').dataset.last = 1; asks('You have to let go now.'); if (!held) finish('you'); } if (t > 15) finish('her'); }
  });
  asks(''); say('Put your thumb on their hands, and keep it there.');
  return {state: () => ({n, phase, held: !!held, lets, over, said, t}), grab, answer, hold: ck.hold, late: () => { while (said.length < 6) said.push(0); phase = 'let'; t = 20; if (!held) grab(true); }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* The wave: he's in row nine, and everybody round him is the same person. Stand up when it gets to him, and at no other time. */
const COLS = 7, ROWS9 = 5, HIM = [3, 2];
// v: seats a second. from: which side. again: how many come one after the other. quits: it changes its mind before it gets there.
const WAVES = [{v: 3.4, from: 'l'}, {v: 3.4, from: 'r'}, {v: 4.6, from: 'l'}, {v: 4.4, from: 'r', again: 2}, {v: 3.8, from: 'l', quits: 1.4}, {v: 6, from: 'l'}, {v: 4.2, from: 'b'}, {v: 2.3, from: 'r'}, {v: 4, from: 't'}, {v: 5.4, from: 'l', quits: 1.7}, {v: 5.4, from: 'l', again: 3}];
const WAVE_SAYS = ['Here it comes. When it gets to him, tap.', 'The other way now.', 'A bit quicker.', 'There are two of them.', 'Here it comes.', 'Quick.', 'From both ends.', 'Wait for it. Wait for it.', 'From the top.', 'Here it comes.', 'Last one. There are three of them.'];
function wave(box, b, done) {
  const A = b.game?.arcade, more = k => { const v = rnd(3, 3.8 + Math.min(4.4, k * .24)), n = k > 5 && Math.random() < .4 ? 2 + (k > 12 && Math.random() < .5) : 1; return {v, from: any(['l', 'r', 'l', 'r', 'b', 't']), again: n, ...n < 2 && k > 2 && Math.random() < .2 && {from: 'l', quits: rnd(1.2, 1.8)}}; };
  let pts = 0, k = -1, now = 0, on = [], due = [], noticed = 0, good = 0, up = 9, mute = 0, over = false, rest = 1.6;
  frame(box, b, `<div class="k-play"><div class="k-tiers" id="w-box">${img('rk3tiers', 'k-back')}<div class="k-seats" id="w-seats">${Array.from({length: ROWS9 * COLS}, (_, i) => { const c = i % COLS, r = Math.floor(i / COLS), him = c === HIM[0] && r === HIM[1]; return `<i class="${him ? 'k-him' : 'k-mouth'}" id="ws-${i}" style="--z:${r}">${img(him ? 'rks-lokisit' : 'rks-mouth')}${img(him ? 'rks-lokiup' : 'rks-mouthup', 'k-off')}</i>`; }).join('')}</div><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p></footer>`);
  const area = $('w-box'), seat = [...$('w-seats').children], him = HIM[1] * COLS + HIM[0], bump = d => d < 1.2 ? Math.cos(d / 1.2 * Math.PI / 2) : 0;
  const cross = w => w.quits ? null : w.from === 't' ? (HIM[1] + 2) / w.v : (HIM[0] + 2) / w.v, front = (w, t) => w.quits ? w.quits - Math.abs(w.v * t - w.quits - 2) : w.v * t - 2, length = w => w.quits ? (w.quits + 2) * 2 / w.v : ((w.from === 't' ? ROWS9 : w.from === 'b' ? HIM[0] : COLS) + 3.2) / w.v;
  const show = () => { $('toy-say').textContent = A ? `${pts} ` + '♥'.repeat(3 - noticed) : noticed ? `Noticed ${noticed} of 3` : 'Row nine'; $('toy-say').classList.toggle('late', noticed >= 2); };
  function next() { k++; if (!A && k >= WAVES.length) return end(true); const w = A ? more(k) : WAVES[k]; for (let i = 0; i < (w.again || 1); i++) { const at = now + i * .82; on.push({...w, at}); const c = cross(w); if (c != null) due.push({at: at + c}); } say(A ? w.quits ? 'Wait for it.' : ['', 'Here it comes.', 'There are two of them.', 'There are three of them.'][w.again] : WAVE_SAYS[k]); sound('wind', 0, .35); }
  function notice(why) { noticed++; mute = now + .55; show(); pop(why); sound('groan', 0, .55); navigator.vibrate?.(70); for (const d of [-8, -7, -6, -1, 1, 6, 7, 8]) { const e = seat[him + d]; e.classList.add('k-stare'); setTimeout(() => e.classList.remove('k-stare'), 1500); } if (noticed >= 3) end(false); }
  function stand() {
    if (over || up < .5 || now < mute) return; up = 0; const hit = due.find(x => !x.did && Math.abs(x.at - now) <= .27); if (hit) { const spot = Math.abs(hit.at - now) < .1; hit.did = 1; good++; pts += spot ? 2 : 1; sound('zip', 0, .4); if (spot) pop('Perfect'); if (A) show(); return; }
    const near = due.find(x => !x.did && Math.abs(x.at - now) < .9); if (near) near.did = 1; notice(near ? near.at > now ? 'Too early' : 'Too late' : 'Nobody else stood up');
  }
  function end(won) { if (over) return; over = true; ck.stop(); sound(won ? 'assemble' : 'ko', 0, .6); say(won ? 'It’s all quiet again. The one next to him offers him some of its popcorn.' : 'Every mouth in row nine has turned round.'); setTimeout(() => box.isConnected && done(A ? pts : won), 2300); }
  area.addEventListener('pointerdown', e => { e.preventDefault(); stand(); }); const key = e => { if (e.key === ' ' && e.target === document.body) { e.preventDefault(); if (!e.repeat) stand(); } }; addEventListener('keydown', key);
  const ck = clock(d => {
    if (over) return; now += d; up += d; for (const x of due) if (!x.did && now > x.at + .27) { x.did = 1; notice('It went right past him'); if (over) return; }
    on = on.filter(w => now - w.at < length(w)); if (!on.length && (rest -= d) <= 0) { rest = A ? rnd(.3, .9) : rnd(.7, 1.5); next(); if (over) return; }
    for (let i = 0; i < seat.length; i++) { const c = i % COLS, r = Math.floor(i / COLS); let u = 0; if (i === him) u = up < .55 ? Math.sin(up / .55 * Math.PI) : 0; else for (const w of on) { const p = front(w, now - w.at); if (now < w.at) continue; u = Math.max(u, w.from === 't' ? bump(Math.abs(r - p)) : Math.max(w.from !== 'r' ? bump(Math.abs(c - p)) : 0, w.from !== 'l' ? bump(Math.abs(COLS - 1 - c - p)) : 0)); } seat[i].style.setProperty('--u', u.toFixed(3)); seat[i].classList.toggle('k-up', u > .35); }
  });
  show(); say('Every so often it does a wave.');
  return {state: () => ({k, noticed, good, over, due: due.filter(x => !x.did).map(x => x.at - now), now}), stand, hold: ck.hold, late: () => { while (!over) notice('It’s noticed'); }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* Eleven walls: one free hand, eleven rooms, and something in every one. Whatever he's holding at the end is what he fights with. */
const ROOMS3 = [['pan', 'The kitchens', '“Mind the soup!”'], ['sheet', 'The laundry', '“I’ve just FOLDED those!”'], ['broom', 'A broom cupboard', 'There were two Ushers in there. One of them held up a sign. It said DO YOU MIND.'], ['duck', 'Somebody’s bath', 'Somebody was in it. He said good evening.'], ['wcake', 'A wedding', '“If anybody knows of any reason,” said the priest.'], ['finger', 'The gift shop', 'Everything was half price. It’s less than that now.'], ['book', 'The library', 'Everybody said “SHHH.”'], ['chair', 'Lost property', 'There was a chair in there. He’d have known it anywhere.'], ['gas', 'The dentist', '“This won’t hurt a bit.”'], ['dog', 'The kennels', 'They were all asleep.'], ['door', 'The front door', 'It said PULL.']];
function walls(box, b, done) {
  const A = b.game?.arcade; let want = '', caught = 0, n = -1, got = '', left = 0, T = 1, over = false, busy = true;
  frame(box, b, `<div class="k-play"><div class="k-gbar" id="g-bar"><i id="g-left"></i></div><div class="k-room" id="r-box"><div id="r-in"></div><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot k-hands"><p id="f-say" role="status"></p><div class="k-hold" id="r-hold"></div></footer>`);
  const area = $('r-box'), hold = () => { $('r-hold').innerHTML = `<span><b>One hand</b>His glasses</span><span class="${got ? 'on' : ''}"><b>The other one</b>${got ? img('rks-' + got) + RK3_ITEMS[got][0].replace(/^(a|an|the) /, '').replace('big foam finger with his own name on it', 'foam finger') : 'Nothing'}</span>`; };
  function room() {
    if (A) {
      const l = RK.jumble(ROOMS3.map(x => x[0]).filter(k => k !== want)).slice(0, 3), at = RK.jumble([[24, 58], [76, 52], [30, 22], [72, 16], [50, 38]]); want = l[0]; T = left = Math.max(1, 3.4 * .955 ** caught); busy = false; $('toy-say').textContent = `${caught} grabbed`;
      $('r-in').innerHTML = `${img('rk3w' + (1 + Math.floor(Math.random() * ROOMS3.length)), 'k-back')}<p class="k-where"><b>${RK3_ITEMS[want][0].replace(/^(a|an) /, 'The ').replace(/ with his own name on it/, '').replace(/^./, x => x.toUpperCase())}!</b></p>${l.map((k, i) => `<button class="k-item k-loose3" data-k="${k}" style="left:${at[i][0]}%;bottom:${at[i][1]}%;rotate:${rnd(-14, 14).toFixed(0)}deg" aria-label="${RK3_ITEMS[k][0]}">${img('rks-' + k)}</button>`).join('')}`; for (const e of $('r-in').querySelectorAll('.k-item')) e.addEventListener('pointerdown', x => { x.preventDefault(); grab(e.dataset.k); }); say('Grab what it says up there.'); return;
    }
    n++; if (n >= ROOMS3.length) { over = true; ck.stop(); tale.picks.rk3item = got || 'none'; touch(tale); sound('quake', 0, .9); shake(area, 1.6); pop('He’s stopped'); say(got ? `He’s got ${RK3_ITEMS[got][0]}.` : 'He hasn’t got anything.'); return setTimeout(() => box.isConnected && done(!!got), 1900); }
    const [k, where, words] = ROOMS3[n], [name, what] = RK3_ITEMS[k]; T = left = [4.4, 4, 3.8, 3.6, 3.6, 3.3, 3.1, 3.3, 3, 3, 3.4][n]; busy = false; $('toy-say').textContent = `${n + 1} of ${ROOMS3.length}`;
    $('r-in').innerHTML = `${img('rk3w' + (n + 1), 'k-back')}<p class="k-where"><b>${where}</b>${words}</p><button class="k-item" id="r-item">${img('rks-' + k)}<b>${name[0].toUpperCase() + name.slice(1)}</b><span>${what}</span></button>`; $('r-item').addEventListener('click', take); say(n ? 'Tap it to grab it, or let it go past.' : 'Tap a thing to grab it.');
  }
  function take() { if (busy || over) return; const k = ROOMS3[n][0]; if (got === k) return; got = k; sound('zip', 0, .6); navigator.vibrate?.(30); $('r-item').classList.add('k-taken'); pop('Got it'); hold(); left = Math.min(left, 1); }
  function grab(k) { if (busy || over) return; got = k; hold(); if (k !== want) return out('That’s the wrong thing'); caught++; $('toy-say').textContent = `${caught} grabbed`; sound('zip', 0, .6); navigator.vibrate?.(20); smash(); }
  function out(x) { over = true; ck.stop(); sound('quake', 0, .9); shake(area, 1.6); pop(x); setTimeout(() => box.isConnected && done(caught), 1700); }
  function smash() { busy = true; sound(any(['crash', 'smash', 'crunch']), 0, .75); sound('thud', .08, .5); navigator.vibrate?.([50, 30, 50]); area.classList.add('k-smash'); shake(area, 1.3); setTimeout(() => { if (!box.isConnected || over) return; area.classList.remove('k-smash'); room(); }, A ? 260 : 430); }
  const ck = clock(d => { if (busy || over) return; left -= d; $('g-left').style.transform = `scaleX(${Math.max(0, left / T)})`; $('g-bar').classList.toggle('late', left <= 1); if (left <= 0) A ? out('Too slow') : smash(); });
  hold(); room();
  return {state: () => ({n, got, busy, over, left, want, caught, now: ROOMS3[n]?.[0]}), take, grab, hold: ck.hold, late: () => { if (!A) { n = ROOMS3.length - 1; got = ''; hold(); } left = 0; }, stop: () => { over = true; ck.stop(); quiet(); }};
}

/* Don't: three stretches of doing nothing at all, while it does everything it can think of. Any touch is a mouthful. */
const QUIETS = [9, 12, 15];
// [from, to, what it is, what's in it], in seconds
const TEMPT = [
  [[.8, 9, 's-go', 'FIGHT'], [3, 9, 's-sign l', 'PRESS THE BUTTON'], [5, 9, 's-sign r', 'GO ON'], [6.6, 9, 's-go s-more', 'FIGHT!'], [7.6, 9, 's-arrow', '']],
  [[.8, 5, 's-count', 'HE’S GOING TO HIT YOU'], [2.2, 5, 's-go s-block', 'TAP TO BLOCK'], [5.6, 9.6, 's-box', '<b>Are you still there?</b><span>We haven’t heard from you in a while.</span><i>Yes</i>'], [7.4, 12, 's-coin', '+10 points<br>Tap to collect'], [10, 12, 's-sign l', 'PLEASE']],
  [[1, 11.4, 's-lawn', ''], [2.6, 11, 's-go s-throw', 'Throw it'], [5.4, 11.4, 's-sign r', 'HE’S WAITING'], [12, 15, 's-last', 'please']],
];
// Only in the mead hall
const BAIT3 = ['FIGHT!', 'TAP TO BLOCK', 'PRESS THE BUTTON', 'GO ON', 'Are you still there?', '+10 points. Tap to collect', 'PLEASE', 'Somebody’s at the door. Let them in?', 'TAP HERE TO WIN', 'Free bread', 'HE’S WAITING', 'Last chance', 'Don’t tap this one', 'Throw it', 'Say yes', 'Your brother’s calling'], ALMOST3 = ['Pass him a peace', 'Pass him a pie', 'Past him a piece', 'Pass her a piece', 'Pass him a price', 'Pass him two pieces', 'Pass hymn a piece', 'Pass it a piece', 'Don’t pass him a piece', 'Pass him a niece', 'Pass him a piece?', 'Pass him apiece'];
function still(box, b, done) {
  if (b.game?.arcade) return dont(box, b, done); let n = 0, t = 0, on = false, heard = 0, over = false, shown = new Map();
  frame(box, b, `<div class="k-play" id="s-all"><div class="k-supper" id="s-box">${img('rk3supper', 'k-back')}<div id="s-in" aria-hidden="true"></div><p class="k-pop" id="f-pop" aria-live="polite"></p></div><footer class="k-foot"><p id="f-say" role="status"></p><button class="go" id="s-pass" hidden>Pass him a piece</button></footer></div>`);
  const area = $('s-box'), lawn = () => `${img('rk2lawn')}${img('rks-stick', 's-stick')}${img('rks-wolf', 's-pup')}`, show = () => { $('toy-say').textContent = on ? '…' : `${n} of 3`; };
  function start() { on = true; t = 0; $('s-pass').hidden = true; say(['Don’t touch anything.', 'Don’t touch anything.', 'Last piece. Don’t touch anything.'][n]); show(); }
  function clear() { shown.forEach(e => e.remove()); shown.clear(); }
  function noise() { if (!on || over) return; heard++; t = Math.max(0, t - 4); sound('bite', 0, .8); sound('assemble', .1, .5); navigator.vibrate?.([60, 40, 90]); shake(area, 1.4); pop('THANK YOU'); area.classList.add('s-fed'); setTimeout(() => area.classList.remove('s-fed'), 700); say(heard < 4 ? 'It heard that. Don’t touch anything.' : 'It’s wide awake.'); if (heard >= 4) { over = true; on = false; ck.stop(); setTimeout(() => box.isConnected && done(false), 1800); } }
  $('s-all').addEventListener('pointerdown', e => { if (e.target.closest('#s-pass')) return; e.preventDefault(); noise(); }); $('s-pass').addEventListener('click', () => { if (!on && !over) { sound('tink', 0, .15); start(); } });
  const ck = clock(d => {
    if (!on || over) return; t += d; area.style.setProperty('--hush', Math.min(1, (n + t / QUIETS[n]) / 3));
    TEMPT[n].forEach((x, i) => { const e = shown.get(i), should = t >= x[0] && t < x[1]; if (should && !e) { const el = document.createElement('div'); el.className = x[2]; el.innerHTML = x[2] === 's-lawn' ? lawn() : x[3]; $('s-in').append(el); shown.set(i, el); if (!x[2].startsWith('s-last')) sound(x[2].includes('sign') ? 'flap' : 'buzzer', 0, .22); } else if (!should && e) { e.remove(); shown.delete(i); } });
    if (t >= QUIETS[n]) { on = false; n++; clear(); if (n >= 3) { over = true; ck.stop(); say('He’s finished. So has it.'); show(); return setTimeout(() => box.isConnected && done(true), 2200); } say(['He’s finished that piece.', 'He’s finished that one, too.'][n - 1]); $('s-pass').hidden = false; show(); }
  });
  start();
  return {state: () => ({n, t, on, heard, over}), noise, hold: ck.hold, late: () => { while (!over) noise(); }, stop: () => { over = true; ck.stop(); clear(); quiet(); }};
}
function dont(box, b, done) {
  let right = 0, over = false, now = null, left = .9, T = 1, last = '';
  frame(box, b, `<div class="k-play" id="s-all"><div class="k-gbar" id="g-bar"><i id="g-left"></i></div><div class="k-supper" id="s-box">${img('rk3supper', 'k-back')}<div id="s-in" role="status"></div><p class="k-pop" id="f-pop" aria-live="polite"></p></div><footer class="k-foot"><p id="f-say">When it says “Pass him a piece”, tap it. Don’t touch anything else.</p></footer></div>`);
  const area = $('s-box'), show = () => { $('toy-say').textContent = `${right} in a row`; }, end = x => { over = true; ck.stop(); sound('bite', 0, .8); shake(area, 1.4); pop(x); setTimeout(() => box.isConnected && done(right), 1900); };
  function ok() { right++; now = null; left = rnd(.25, .7); $('s-in').innerHTML = ''; show(); }
  function next() { const real = Math.random() < .46, l = real ? ['Pass him a piece'] : (right > 5 && Math.random() < .55 ? ALMOST3 : BAIT3).filter(x => x !== last); last = any(l); now = {real, text: last}; left = T = Math.max(1.05, 2.9 * .965 ** right) + (real ? 0 : .15); const e = document.createElement('div'); e.className = real || ALMOST3.includes(last) ? 's-go s-any' : any(['s-go s-any', 's-go s-any s-red', 's-sign l', 's-sign r', 's-count']); e.style.setProperty('--b', rnd(6, 58).toFixed(0) + '%'); e.textContent = last; $('s-in').replaceChildren(e); sound(real ? 'tink' : 'flap', 0, .2); }
  function touch3() { if (over || !now) return; if (now.real) { sound('assemble', 0, .4); navigator.vibrate?.(14); ok(); } else end('THANK YOU'); }
  $('s-all').addEventListener('pointerdown', e => { e.preventDefault(); touch3(); });
  const key = e => { if (e.key === ' ' && e.target === document.body) { e.preventDefault(); touch3(); } }; addEventListener('keydown', key);
  const ck = clock(d => { if (over) return; left -= d; $('g-left').style.transform = `scaleX(${now ? Math.max(0, left / T) : 0})`; if (left > 0) return; if (!now) next(); else if (now.real) end('He’s hungry'); else ok(); });
  show();
  return {state: () => ({right, over, now}), noise: touch3, hold: ck.hold, late: () => { now = {real: false}; touch3(); }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}
return {down, wave, walls, still};
})());


/* ---- Chapter 4's minigames. Written like toys2.js: name(box, beat, done). ---- */
Object.assign(RK_TOYS, (() => {
const {rnd, any, jumble, frame, clock} = RK;
const img = (n, cls = '', id = '') => `<img class="${cls}"${id && ` id="${id}"`} src="${picSrc(n)}" alt="" draggable="false">`;
const say = x => { const e = $('f-say'); if (e) e.textContent = x; }, pop = x => { const e = $('f-pop'); if (!e) return; e.textContent = x; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
const shake = (e, n = 1) => rkCalm() || e.animate([{translate: '0 0'}, {translate: `${-9 * n}px ${7 * n}px`}, {translate: `${8 * n}px ${-6 * n}px`}, {translate: `${-4 * n}px ${3 * n}px`}, {translate: '0 0'}], {duration: 380});
const pic = (k, x, y, w, cls = '', id = '') => `<button class="k-oathed ${cls}${x < 32 ? ' k-toL' : x > 68 ? ' k-toR' : ''}" id="${id}" style="left:${x}%;top:${y}%;width:${w}%" aria-label="${NAMES4[k]}">${img('rks-' + k)}</button>`;
const NAMES4 = {spoon: 'A spoon', soup: 'The soup', knife: 'A knife', flame: 'The fire', mouse: 'A mouse', bee: 'A bee', mush: 'A mushroom', rock: 'A rock', owl: 'An owl', hog: 'A hedgehog', wave: 'The sea', crab: 'A crab', jelly: 'A jellyfish', berg: 'An iceberg', gull: 'A seagull', bolt: 'Lightning', snowb: 'A lot of snow', goat: 'A goat', anvil: 'An anvil', elli: 'Old Age', tile: 'A loose tile', moth: 'A moth', mat: 'The doormat', sprig: 'A little sprig', goosec: 'The goose', stairsc: 'The back stairs'};

/* Everything swears: things turn up, and you get a promise out of each one. There's a sprig over the last door, and he won't let you ask it. */
// [what, x, y, how wide, when it turns up, what it says, how: x it's got its fingers crossed, h hold it, f it flies about, q it's quick, a number is that many taps]
const OATHS = [
  ['The kitchen', 'rk4g1', [['spoon', 22, 60, 17, 0, 'Me?'], ['soup', 68, 47, 34, 1, 'I’ll try to be less hot.'], ['mouse', 42, 84, 19, 2.1, 'SHE started it.'], ['knife', 80, 76, 16, 3.2, 'Oh. Both of them. Fine.', 'x'], ['flame', 27, 37, 19, 4.4, 'Oh, all RIGHT.']]],
  ['The wood', 'rk4g2', [['mush', 21, 80, 21, 0, 'I’m one of the nice ones.', 'x'], ['bee', 50, 42, 15, 1, 'Bzzt.', 'f'], ['hog', 76, 84, 25, 2, 'I don’t do it on purpose.'], ['owl', 78, 32, 21, 3.1, 'Who?'], ['rock', 45, 68, 32, 4.1, '…yes.', 'h']]],
  ['The sea', 'rk4g3', [['crab', 25, 86, 25, 0, 'Nobody said CLAWS.', 'x'], ['gull', 50, 26, 22, 1, 'Can I still have her lunch?', 'f'], ['wave', 62, 62, 60, 2.2, 'What, ALL of me?', 3], ['jelly', 18, 64, 18, 3.6, 'I didn’t even know that I was doing it.'], ['berg', 78, 41, 28, 4.8, 'I’ll… go… round…', 'h']]],
  ['The top of a mountain', 'rk4g4', [['goat', 24, 72, 28, 0, 'Meh.'], ['bolt', 64, 28, 24, 1.1, 'Can’tstopyesIpromise', 'q'], ['anvil', 75, 82, 33, 2, 'I’ll come down somewhere else.', 'h'], ['elli', 46, 80, 25, 3.2, 'I’ll be slow about it.'], ['snowb', 22, 42, 26, 4.3, 'I’ll stop up here, then.', 'x']]],
  ['The west door', 'rk4g5', [['moth', 40, 58, 14, .4, 'Is anybody scared of me?', 'f'], ['tile', 76, 12, 22, 1.5, 'I wasn’t going to.'], ['mat', 50, 88, 36, 2.6, 'It was only ONE person.', 'x']]],
];
const WEED = ['That’s a weed.', 'It’s the size of my thumb. What’s it going to do?', 'It’s four o’clock in the morning.', 'Leave it. It’s a WEED.'], STAYS = {h: 7.5, q: 2.3, f: 6.5};
function swear(box, b, done) {
  const A = b.game?.arcade, pool = A && OATHS.flatMap(x => x[2]); let soon = .6, n = -1, t = 0, on = [], next = 0, sworn = 0, missed = 0, weed = 0, over = false, wait = 0; const all = OATHS.reduce((a, x) => a + x[2].length, 0);
  frame(box, b, `<div class="k-play"><div class="k-world" id="o-box"><div id="o-in"></div><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p><button class="go" id="o-done" hidden>That’s everything</button></footer>`);
  const area = $('o-box'), show = () => { if (A) return $('toy-say').textContent = `${sworn} ` + '♥'.repeat(Math.max(0, 5 - missed)); const x = sworn + missed; $('toy-say').textContent = x >= all ? 'All done' : `${Math.max(3, Math.round(11000 * (1 - x / all) ** 1.7)).toLocaleString('en-US')} left`; };
  function scene() {
    n++; t = 0; next = 0; on = []; const [where, back] = OATHS[n]; $('o-in').innerHTML = `${img(back, 'k-back')}<p class="k-where"><b>${where}</b></p>${n === 4 ? pic('sprig', 50, 27, 13, 'k-weed', 'o-weed') : ''}`;
    if (n === 4) $('o-weed').addEventListener('click', ask); say(['Tap a thing, and it’ll swear.', 'Hold your thumb on the slow ones.', 'It’s got a lot of sea in it.', 'It’s not a very good place for a list.', 'It’s four in the morning. Nearly done.'][n]);
  }
  function turnUp([k, x, y, w, , words, how = '']) {
    $('o-in').insertAdjacentHTML('beforeend', pic(k, x, y, w, 'k-new', 'o-' + k)); const e = $('o-' + k), it = {k, e, words, how, need: how === 'x' ? 2 : typeof how === 'number' ? how : 1, left: STAYS[how] || 5.8, held: 0, hold: false, t: rnd(0, 6)}; if (A) it.left = Math.max(1.7, (STAYS[how] || 5) * .96 ** sworn); on.push(it);
    if (how === 'x') e.insertAdjacentHTML('beforeend', img('rks-xd', 'k-xd')); if (how === 'h') e.insertAdjacentHTML('beforeend', '<i class="k-fill"></i>'); sound('zip', 0, .18);
    e.addEventListener('pointerdown', ev => { ev.preventDefault(); if (how === 'h') { it.hold = true; e.setPointerCapture?.(ev.pointerId); } else tap(it); }); for (const q of ['pointerup', 'pointercancel', 'lostpointercapture']) e.addEventListener(q, () => { it.hold = false; });
    e.addEventListener('click', ev => { if (!ev.detail) how === 'h' ? swears(it) : tap(it); }); e.addEventListener('contextmenu', ev => ev.preventDefault());          // a keyboard's click has no detail
  }
  const bubble = (it, words) => { it.e.querySelector('.k-bub')?.remove(); it.e.insertAdjacentHTML('beforeend', `<span class="k-bub">${words}</span>`); };
  function tap(it) { if (it.out || over) return; if (--it.need > 0) { sound('tink', 0, .3); shake(it.e, .5); if (it.how === 'x') { it.e.querySelector('.k-xd').remove(); bubble(it, 'What?'); it.left = Math.max(it.left, 3); } else bubble(it, ['', 'And that bit?', 'All of it?'][it.need] || '…'); return; } swears(it); }
  function swears(it) { if (it.out || over) return; it.out = 1; sworn++; bubble(it, it.words); it.e.insertAdjacentHTML('beforeend', '<b class="k-sworn">SWORN</b>'); it.e.classList.add('k-did'); sound('thud', 0, .35); navigator.vibrate?.(14); show(); setTimeout(() => { it.e.classList.add('k-off2'); if (A) setTimeout(() => it.e.remove(), 500); }, A ? 700 : 1500); }
  function ask() { weed++; sound('tink', 0, .2); shake($('o-weed'), .6); pop(WEED[Math.min(weed, WEED.length) - 1]); }
  function ended() { if (over) return; over = true; ck.stop(); if (A) return setTimeout(() => box.isConnected && done(sworn), 900); tale.picks.rk4weed = Math.min(weed, 9); touch(tale); sound('scribble', 0, .5); setTimeout(() => box.isConnected && done(missed <= 5), 500); }
  $('o-done').addEventListener('click', ended);
  const ck = clock(d => {
    if (over) return; t += d;
    if (A) {          // anything can turn up, anywhere that's free
      const busy = on.filter(x => !x.out); if ((soon -= d) <= 0 && busy.length < 5) { soon = Math.max(.42, 1.5 * .97 ** (sworn + missed)); const x = any(pool.filter(q => !document.getElementById('o-' + q[0]))); if (x) { let at; for (let i = 0; i < 12; i++) { at = [rnd(18, 82), rnd(20, 84)]; if (busy.every(q => Math.hypot(at[0] - q.at[0], (at[1] - q.at[1]) * 1.6) > 26)) break; } turnUp([x[0], at[0], at[1], Math.min(30, x[3]), 0, x[5], x[6]]); on.at(-1).at = at; } }
      if (missed >= 5) return ended();
    }
    const list = A ? [] : OATHS[n][2]; while (next < list.length && t >= list[next][4]) turnUp(list[next++]);
    for (const it of on) {
      if (it.out) continue; it.t += d; if (it.how === 'f') it.e.style.translate = `calc(-50% + ${Math.sin(it.t * 1.9) * 24}cqw) calc(-50% + ${Math.sin(it.t * 2.7) * 9}cqh)`;
      if (it.how === 'h') { it.held = Math.max(0, it.held + (it.hold ? d / 1.1 : -d / 2)); it.e.style.setProperty('--fill', Math.min(1, it.held)); if (it.held >= 1) { swears(it); continue; } }
      if (!it.hold && (it.left -= d) <= 0) { it.out = 2; missed++; it.e.classList.add('k-fled'); if (A) setTimeout(() => it.e.remove(), 600); sound('whip', 0, .3); pop('It got away'); show(); }
    }
    if (A) { on = on.filter(x => !x.out); return; }
    if (next === list.length && on.every(x => x.out)) { if ((wait += d) > 1.7) { wait = 0; if (n < 4) scene(); else if ($('o-done').hidden) { $('o-done').hidden = false; say('That’s the last one on the list.'); } } }
  });
  scene(); show();
  return {state: () => ({n, sworn, missed, weed, over, here: on.filter(x => !x.out).map(x => [x.k, x.how]), ready: !$('o-done').hidden}), tap: k => { const it = on.find(x => x.k === k); if (it) it.how === 'h' ? swears(it) : tap(it); }, ask, ended, hold: ck.hold, late: () => { missed = 9; ended(); }, stop: () => { over = true; ck.stop(); quiet(); }};
}

/* Good throw: everybody throws things at her, and they all go round. */
// [what, how wide, what it does, what she says, what it says underneath]
const THROWS = [['spoon', 13, 'round', 'Good throw!', 'A spoon.'], ['roll', 18, 'catch', 'Thank you, dear. I was hungry.', 'A bread roll.'], ['boot', 21, 'back', 'That’s Volstagg’s. It knows the way.', 'Somebody’s boot.'], ['cab', 21, 'side', 'Oh! Sorry, Loki.', 'A cabbage.'], ['axe', 25, 'bow', 'What lovely manners.', 'An axe.'], ['chair', 25, 'behind', 'Good throw, dear!', 'A chair.'], ['vendt', 25, 'land', 'And he’s brought nuts!', 'Vend. He asked if he could have a go.'], ['anvil', 33, 'up', 'Good throw!', 'An anvil.'], ['sprig', 12, 'end', '', 'There’s one more thing in your hand.']];
const FLY = {          // where it goes: [x, y, size, turn] in hundredths of the hall, with her at 50, 40
  round: [[66, 36, .5, 200], [50, 27, .42, 400], [34, 36, .46, 600], [50, 45, .5, 800], [66, 36, .46, 1000], [118, 24, .5, 1300]], catch: [[56, 40, .42, 300], [56, 40, .42, 360]], back: [[53, 44, .46, 300], [30, 38, .5, 420], [-22, 70, 1, 700]], side: [[55, 45, .44, 300], [86, 40, .4, 560], [92, 47, .38, 600]],
  bow: [[50, 47, .5, 360], [50, 47, .5, 320], [50, 47, .5, 400], [50, 47, .5, 360], [66, 57, .5, 450]], behind: [[50, 20, .5, 300], [50, 42.5, .72, 360]], land: [[60, 26, .5, 300], [73, 54, .62, 360], [73, 52, .62, 360], [73, 54, .62, 360]], up: [[52, 44, .5, 40], [54, 20, .4, 60], [56, -20, .3, 90]], end: [[50, 42, .5, 20]],
};
function toss(box, b, done) {
  let n = 0, busy = false, over = false, t = 0, from = null, hers = false;
  frame(box, b, `<div class="k-play"><div class="k-field k-hall" id="t-box">${img('rk4hallup', 'k-back')}<img class="k-seat4" id="t-chair" src="${picSrc('rks-chair')}" alt="" hidden>${img('rks-mum', 'k-mum', 't-mum')}<img class="k-item4" id="t-it" alt="" draggable="false">${img('rks-oldhand', 'k-oldhand', 't-hand')}<p class="k-asks" id="t-says" aria-live="polite" hidden></p><p class="k-pop" id="f-pop" aria-live="polite"></p><i class="k-black" id="t-black"></i></div></div><footer class="k-foot"><p id="f-say" role="status"></p><button class="go" id="t-go4">Throw it</button></footer>`);
  const area = $('t-box'), it = $('t-it'), mum = $('t-mum'), her = x => { $('t-says').textContent = x; $('t-says').hidden = !x; }, face = k => { mum.src = picSrc('rks-' + k); };
  function hold4() { const [k, w, , , words] = THROWS[n]; it.getAnimations().forEach(a => a.cancel()); it.src = picSrc('rks-' + k); it.style.cssText = `width:${w}%;left:50%;top:84%`; it.hidden = false; busy = false; t = 0; say(words); $('toy-say').textContent = ''; if (n === 8) { pop('ONE MORE! ONE MORE!'); } }
  async function go(dx = 0) {
    if (busy || over) return; busy = true; const [, , how, words] = THROWS[n], last = how === 'end', path = [[50 + dx, 84, 1, 0], ...FLY[how]], ms = rkCalm() ? 60 : last ? 2100 : 420; her('');
    if (last) { RK.hush(); over = true; tale.picks.rk4threw = hers ? 'her' : 'you'; touch(tale); $('t-go4').hidden = true; say(''); }
    sound(last ? 'wind' : 'whip', 0, last ? .15 : .45); if (how === 'behind') setTimeout(() => { it.style.zIndex = 1; }, ms * .9);
    await it.animate(path.map(([x, y, s, r]) => ({left: x + '%', top: y + '%', scale: s, rotate: r + 'deg'})), {duration: ms + (path.length - 2) * (how === 'bow' ? 330 : 210), easing: last ? 'linear' : 'ease-in-out', fill: 'forwards'}).finished.catch(() => {}); if (!box.isConnected) return;
    if (last) { face('mumoh'); it.hidden = true; await pause(rkCalm() ? 200 : 1900); if (!box.isConnected) return; $('t-black').classList.add('on'); await pause(1500); return box.isConnected && done(true); }
    if (how === 'catch') { face('mumcatch'); sound('bite', .2, .3); it.hidden = true; } if (how === 'side') { sound('thud', 0, .6); pop('Ow.'); } if (how === 'behind') { $('t-chair').hidden = false; it.hidden = true; it.style.zIndex = ''; sound('thud', 0, .4); } if (how === 'land') { sound('quake', 0, .4); pop('I MEANT TO DO THAT.'); } if (how === 'up') { sound('crash', 0, .8); shake(area); pop('It went up, and it didn’t come down.'); }
    her(words); sound('assemble', .1, .4); await pause(how === 'up' ? 2700 : 1500); if (!box.isConnected || over) return; if (how !== 'behind') it.hidden = true; face('mum'); her(''); n++; hold4();
  }
  const X = e => { const q = area.getBoundingClientRect(); return [(e.clientX - q.left) / q.width * 100, (e.clientY - q.top) / q.height * 100]; };
  area.addEventListener('pointerdown', e => { e.preventDefault(); if (busy || over) return; from = X(e); area.setPointerCapture?.(e.pointerId); });
  area.addEventListener('pointermove', e => { if (!from || busy) return; const [x, y] = X(e); it.style.left = 50 + (x - from[0]) * .6 + '%'; it.style.top = 84 + Math.max(-30, y - from[1]) * .6 + '%'; });
  for (const k of ['pointerup', 'pointercancel']) area.addEventListener(k, e => { if (!from || busy) return; const [x, y] = X(e), up = from[1] - y; const dx = (x - from[0]) * .6; from = null; if (up > 7) go(dx); else { it.style.left = '50%'; it.style.top = '84%'; if (n < 2) say('Flick it up, towards her.'); } });
  $('t-go4').addEventListener('click', () => go()); const ck = clock(d => { if (busy || over || n !== 8) return; t += d; if (t > 10 && !hers) { hers = true; $('t-hand').classList.add('on'); say('Somebody’s put her hand on his. “Like this,” she says.'); setTimeout(() => box.isConnected && go(), 3600); } });
  hold4();
  return {state: () => ({n, busy, over, hers, t}), go, hold: ck.hold, late: () => { n = 8; hold4(); t = 20; }, stop: () => { over = true; ck.stop(); quiet(); }};
}

/* Her hand: it isn't a game. It's over when you let go. */
const LAST4 = [[2.4, ''], [3.6, '“It’s all right,” she said.'], [4, '“It doesn’t hurt. I’m only surprised.”'], [4.2, '“It was a very good throw.”'], [2.4, ''], [3.4, '“Loki. Are you cold?”'], [2.8, '“No, Mother,” I said.'], [4, '“No,” she said. “You never are.”'], [3, ''], [4, '“There’s bread in the oven.”'], [11, ''], [6, 'He didn’t let go.'], [14, ''], [6, 'Nobody told him to.'], [18, ''], [6, 'It got light. Sif came and took his other hand.']];
function hand(box, b, done) {
  let n = 0, t = 0, held = false, beat = 0, over = false, begun = false; const free = 10;          // from here on she's finished talking
  frame(box, b, `<div class="k-play k-last"><div class="k-hands4" id="h-box">${img('rk4hands', 'k-back', 'h-pic')}<i class="k-grip" id="h-grip"></i><p class="k-line4" id="h-say" aria-live="polite"></p><i class="k-black" id="h-black"></i></div></div>`); box.classList.add('k-dim');
  const area = $('h-box'), line = x => { const e = $('h-say'); e.classList.remove('on'); if (x) { e.textContent = x; void e.offsetWidth; e.classList.add('on'); } };
  function grab(on) { if (over || held === on) return; held = on; $('h-grip').classList.toggle('k-gone', on); if (on) { begun = true; line(LAST4[n][1]); } else if (n >= free) finish(); else line('She was still holding on.'); }
  function finish() { if (over) return; over = true; line(''); $('h-grip').classList.add('k-gone'); $('h-black').classList.add('on'); setTimeout(() => { ck.stop(); box.classList.remove('k-dim'); if (box.isConnected) done(true); }, 3200); }
  area.addEventListener('pointerdown', e => { e.preventDefault(); area.setPointerCapture?.(e.pointerId); grab(true); }); for (const k of ['pointerup', 'pointercancel']) area.addEventListener(k, () => grab(false)); area.addEventListener('contextmenu', e => e.preventDefault());
  const key = e => { if (e.key === ' ' && e.target === document.body) { e.preventDefault(); if (!e.repeat) grab(!held); } }; addEventListener('keydown', key);
  const ck = clock(d => {
    if (over || !held) return; t += d; if (n < free && (beat += d) > .95 + n * .1) { beat = 0; navigator.vibrate?.(16); sound('thud', 0, .06); if (!rkCalm()) $('h-pic').animate([{scale: 1}, {scale: 1.012}, {scale: 1}], {duration: 460}); }
    if (t > LAST4[n][0]) { t = 0; if (++n >= LAST4.length) { n--; return finish(); } line(LAST4[n][1]); }
  });
  line('Hold her hand.');
  return {state: () => ({n, held, over, begun, free: n >= free}), grab, skip: () => { t = 99; }, hold: ck.hold, late: () => { n = free; grab(true); grab(false); }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* Lights: no words. Tap to send one out. */
function lights(box, b, done) {
  let t = 0, n = 0, mine = 0, auto = 2, over = false;
  frame(box, b, `<div class="k-play"><div class="k-sea" id="l-box" role="button" tabindex="0" aria-label="Send a light out">${img('rk4sea', 'k-back')}${img('rks-ship', 'k-ship4', 'l-ship')}<div id="l-in"></div><i class="k-black" id="l-black"></i></div></div>`);
  const area = $('l-box');
  function send(x) { if (over) return; n++; const e = document.createElement('i'), out = 50 + (x - 50) * rnd(.25, .8) + rnd(-7, 7); e.className = 'k-light4'; e.style.cssText = `--x:${x}cqw;--to:${out.toFixed(1)}cqw;--far:${rnd(47.5, 53).toFixed(1)}cqh;--d:${rnd(13, 19).toFixed(1)}s;--up:${rnd(9, 15).toFixed(1)}s;--w:${rnd(0, 3).toFixed(1)}s;--dx:${rnd(-14, 14).toFixed(0)}cqw`; e.innerHTML = img('rks-light') + img('rks-light', 'k-wet'); $('l-in').append(e); }
  area.addEventListener('pointerdown', e => { e.preventDefault(); const q = area.getBoundingClientRect(); mine++; send((e.clientX - q.left) / q.width * 100); }); area.addEventListener('keydown', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); mine++; send(rnd(15, 85)); } });
  function rise() { over = true; $('l-ship').classList.add('on'); setTimeout(() => $('l-in')?.classList.add('k-rise4'), 2600); setTimeout(() => $('l-black')?.classList.add('on'), 13500); setTimeout(() => { ck.stop(); if (box.isConnected) done(true); }, 16000); }
  const ck = clock(d => { if (over) return; t += d; if ((auto -= d) < 0) { auto = rnd(1.4, 3); send(rnd(8, 92)); } if (n >= 44 && t > 26 || t > 70) rise(); });          // everybody else is sending theirs as well
  return {state: () => ({n, mine, t, over}), send, rise, hold: ck.hold, late: rise, stop: () => { over = true; ck.stop(); quiet(); }};
}

/* Two cradles. Then one. Then two. */
function rock(box, b, done) {
  const A = b.game?.arcade; let long = 0, woke = 0, kick = 5, t = 0, step = 0, over = false, taps = 0, tail = 0; const C = [0, 1].map(k => ({a: .3 - k * .5, v: 0, calm: .62, who: k + 1, ice: 0})), W2 = (2 * Math.PI / 1.75) ** 2;
  frame(box, b, `<div class="k-play"><div class="k-nursery" id="c-box">${img('rk4room', 'k-back')}${[0, 1].map(k => `<button class="k-crib" id="c-${k}" aria-label="Rock the ${k ? 'right' : 'left'} one"><span class="k-rocks" id="cr-${k}">${img(`rks-bab${k + 1}`, 'k-bab', 'cb-' + k)}${img('rks-crib', 'k-cribi')}</span><b class="k-wah" id="cw-${k}" hidden>WAAAH</b></button>`).join('')}${img('rks-dark', 'k-darkman', 'c-him')}<p class="k-line4 k-hi" id="c-say" aria-live="polite"></p><i class="k-black" id="c-black"></i></div></div><footer class="k-foot"><p id="f-say" role="status"></p></footer>`);
  const line = x => { const e = $('c-say'); e.classList.remove('on'); if (x) { e.textContent = x; void e.offsetWidth; e.classList.add('on'); } }, him = on => $('c-him').classList.toggle('on', on), baby = (k, who) => { C[k].who = who; C[k].cry = null; const e = $('cb-' + k); e.style.opacity = who ? 1 : 0; if (who) e.src = picSrc(`rks-bab${who}`); };
  // [how many seconds of quiet first, what happens]. The clock stops while somebody's crying.
  const STEPS = [[.6, () => line('That’s my brother on the left. The other one hardly made a sound.')], [12, () => { line('Father came in at about four o’clock. He didn’t put a light on.'); him(true); }], [4.6, () => { baby(1, 0); sound('lull', 0, .3); }], [1.8, () => { him(false); line(''); say('Don’t stop.'); }], [6, () => line('She didn’t stop.')], [6, () => { him(true); line('Then he came back.'); }], [3.4, () => { baby(1, 3); C[1].calm = .06; C[1].ice = 1; sound('freeze', 0, .35); }], [.1, () => { him(false); line('This one had ice in his hair.'); say('Rock him.'); }]];
  function push(k) { if (over) return; taps++; const c = C[k]; c.v += (c.v >= 0 ? 1 : -1) * 1.25; c.v = Math.max(-3, Math.min(3, c.v)); sound('thud', 0, .05); }
  for (const k of [0, 1]) { const e = $('c-' + k); e.addEventListener('pointerdown', x => { x.preventDefault(); push(k); }); e.addEventListener('click', x => { if (!x.detail) push(k); }); }
  const key = e => { if (e.key === 'ArrowLeft') push(0); if (e.key === 'ArrowRight') push(1); }; addEventListener('keydown', key);
  const ck = clock(d => {
    if (over) return; let quietNow = true;
    C.forEach((c, k) => {
      c.v += (-W2 * c.a - .42 * c.v) * d; c.a += c.v * d; const amp = Math.hypot(c.a, c.v / Math.sqrt(W2)); $('cr-' + k).style.rotate = (c.a * 15).toFixed(2) + 'deg'; if (!c.who) return;
      c.calm = Math.max(0, Math.min(1, c.calm + (amp > .16 && amp < .85 ? c.who === 3 ? .075 : .15 : -.085 * (1 + long / 22)) * d)); const cry = c.calm < .3; if (cry) quietNow = false; if (c.who === 3) { c.ice = Math.max(0, 1 - c.calm * 1.25); }
      $('cr-' + k).style.setProperty('--ice', c.ice.toFixed(2)); if (cry !== c.cry) { c.cry = cry; $('cb-' + k).src = picSrc(`rks-bab${c.who}${cry ? 'x' : ''}`); $('cw-' + k).hidden = !cry; if (cry && !k) sound('storm', 0, .25); }
    });
    if (A) {          // how long you can keep the two of them asleep
      long += d; if (!quietNow) woke += d; if ((kick -= d) <= 0) { kick = Math.max(1.3, 5 - long / 14); const c = any(C); c.calm = Math.max(0, c.calm - .22); c.v += any([-1, 1]) * 1.1; } $('toy-say').textContent = `${Math.floor(long)} s ` + '♥'.repeat(Math.max(0, 4 - Math.floor(woke))); say(quietNow ? 'Tap one to rock it.' : 'Rock the one that’s crying.');
      if (woke >= 4) { over = true; ck.stop(); line('Everybody’s up now.'); setTimeout(() => box.isConnected && done(Math.floor(long)), 1700); } return;
    }
    if (step < STEPS.length) { if (quietNow || step > 5) t += d; if (t > STEPS[step][0]) { t = 0; STEPS[step++][1](); } if (!quietNow && step < 6 && step) say('Rock the one that’s crying.'); else if (step === 1) say('Tap one to rock it. Keep them both going.'); return; }
    if (C[1].calm > .3 && !tail) { tail = .01; line('Nobody’d ever rocked him before.'); } if (C[1].calm > .8 && C[0].calm > .3) { over = true; line('She rocked the two of them until it got light.'); say(''); sound('lull', 0, .4); setTimeout(() => $('c-black')?.classList.add('on'), 3400); setTimeout(() => { ck.stop(); if (box.isConnected) done(true); }, 5200); }
  });
  return {state: () => ({step, over, taps, C: C.map(c => ({who: c.who, calm: +c.calm.toFixed(2), a: c.a, v: c.v, amp: Math.hypot(c.a, c.v / Math.sqrt(W2))}))}), push, hold: ck.hold, late: () => { step = STEPS.length; baby(1, 3); C[1].calm = C[0].calm = .9; }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* Everybody he ever hit: they tell him who they are, and then they ask him. */
const HITS = [['bersi', 'Bersi', 'I was carrying the flag.'], ['tove', 'Tove', 'It was my first day.'], ['orm', 'Orm', 'I was only holding the horses.'], ['gudrun', 'Gudrun', 'I told them all that you’d win. Nobody listens.'], ['skarde', 'Skarde', 'One a month, remember? I was February.'], ['egil', 'Egil', 'I was already leaving.'], ['ulla', 'Ulla', 'You weren’t even looking. You were telling somebody a joke.'], ['hrun', 'Hrungnir', 'You know mine.']];
function names(box, b, done) {
  const A = b.game?.arcade; let streak = 0, left = 6, T = 6, last = -1, i = 0, over = false, asked = null; const knew = new Set(), two = jumble([0, 1, 2]).slice(0, 2);
  const Q = [...[0, 1, 2].map(k => ['meet', k]), ['now'], ...jumble([0, 1, 2]).map(k => ['who', k]), ...[3, 4, 5, 6].map(k => ['meet', k]), ['dark'], ...jumble([3, 4, 5, 6, ...two]).map((k, n) => [n % 2 ? 'who' : 'hear', k]), ['who', 7]];
  frame(box, b, `<div class="k-play">${A ? '<div class="k-gbar" id="g-bar"><i id="g-left"></i></div>' : ''}<div class="k-queue" id="n-box">${img('rk4bridgep', 'k-back')}<img class="k-dead" id="n-face" alt=""><p class="k-asks" id="n-says" aria-live="polite"></p><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot k-pick4"><p id="f-say" role="status"></p><div id="n-in"></div></footer>`);
  const show = () => { $('toy-say').textContent = A ? `${streak} in a row` : knew.size ? `${knew.size} with you` : ''; }, says = x => { $('n-says').textContent = x ? `“${x}”` : ''; $('n-says').hidden = !x; }, face = (k, cls = '') => { const e = $('n-face'); e.className = 'k-dead ' + cls; e.src = picSrc('rkd-' + HITS[k][0]); e.alt = cls ? 'Somebody in the dark' : HITS[k][1]; if (!rkCalm()) e.animate([{opacity: 0, translate: '-50% 6%'}, {opacity: 1, translate: '-50% 0'}], {duration: 340}); };
  const offer = (l, f) => { $('n-in').innerHTML = l.map((x, n) => `<button class="${l.length === 1 ? 'go' : 'k-name4'}" id="nm-${n}">${x}</button>`).join(''); l.forEach((_, n) => $('nm-' + n).addEventListener('click', () => f(n))); };
  function next() {
    if (over) return;
    if (A) {          // one after another, and quicker every time
      const k = last = any([0, 1, 2, 3, 4, 5, 6, 7].filter(x => x !== last)), dark = streak > 3 && Math.random() < .45; left = T = Math.max(1.7, 6 - streak * .22); face(k, dark ? 'k-shape' : ''); says(dark ? k === 7 ? 'I’m made of stone.' : HITS[k][2] : any(['Well?', 'And me?', 'Who am I?', 'Go on, then.'])); say(dark ? 'You can only hear this one.' : 'What’s this one called?');
      const l = jumble([k, ...jumble([0, 1, 2, 3, 4, 5, 6, 7].filter(x => x !== k)).slice(0, 3)]); asked = {k, l}; return offer(l.map(n => HITS[n][1]), answer);
    }
    const [how, k] = Q[i] || []; asked = null; if (!how) return end();
    if (how === 'now') { $('n-face').className = 'k-dead k-off'; says('Go on, then. Who are we?'); say('That’s three of them. Now they’ll ask.'); return offer(['All right'], () => { i++; next(); }); }
    if (how === 'dark') { $('n-face').className = 'k-dead k-off'; says('All of us, this time.'); say('The light’s going. You won’t be able to see some of them.'); return offer(['All right'], () => { i++; next(); }); }
    const [, name, words] = HITS[k]; if (how === 'meet') { face(k); says(`I’m ${name}. ${words}`); say('They’re telling you. Listen.'); return offer([`Hello, ${name}`], () => { sound('tink', 0, .2); i++; next(); }); }
    face(k, how === 'hear' ? 'k-shape' : ''); says(k === 7 ? words : how === 'hear' ? words : any(['Well?', 'And me?', 'Who am I?', 'Go on, then.'])); say(how === 'hear' ? 'You can only hear this one.' : 'What’s this one called?');
    const pool = HITS.slice(0, i < 9 ? 3 : 7).map((_, n) => n).filter(n => n !== k), l = k === 7 ? [7, 7, 7] : jumble([k, ...jumble(pool).slice(0, i < 9 ? 2 : 3)]); asked = {k, l}; offer(l.map(n => HITS[n][1]), answer);
  }
  function answer(n) {
    if (!asked || over) return; const {k, l} = asked, ok = l[n] === k, hit = k === 7 ? 'He' : ['gudrun', 'ulla', 'tove'].includes(HITS[k][0]) ? 'She' : 'He'; asked = null; $('n-face').classList.remove('k-shape'); [...$('n-in').children].forEach((e, q) => { e.disabled = true; e.classList.toggle('k-right', l[q] === k); });
    if (ok) { knew.add(k); sound('lull', 0, .4); says(k === 7 ? 'Yeah. You do.' : any(['That’s right.', 'You remembered.', 'Yes.', 'Nobody’s ever remembered.'])); } else { knew.delete(k); sound('punch', 0, .7); shake($('n-box'), 1.4); navigator.vibrate?.(60); says(`It’s ${HITS[k][1]}.`); say(`${hit} gets to hit you. It’s only fair.`); }
    if (A && ok) streak++; show(); if (A && !ok) { over = true; ck.stop(); return setTimeout(() => box.isConnected && done(streak), 1900); }
    setTimeout(() => { if (!box.isConnected || over) return; i++; next(); }, A ? 420 : ok ? 1150 : 2100);
  }
  function end() { over = true; tale.picks.rk4knew = knew.size; tale.picks.rk4who = [...knew].map(k => HITS[k][0]).join(); touch(tale); setTimeout(() => box.isConnected && done(knew.size >= 5), 300); }
  const ck = A && clock(d => { if (over || !asked) return; left -= d; $('g-left').style.transform = `scaleX(${Math.max(0, left / T)})`; $('g-bar').classList.toggle('late', left < 1.4); if (left <= 0) answer(-1); });
  next(); show();
  return {state: () => ({i, of: Q.length, over, knew: knew.size, asked, streak}), answer, hold: x => ck && ck.hold(x), late: () => { if (A) return answer(-1); knew.clear(); knew.add(7); end(); }, stop: () => { over = true; ck && ck.stop(); quiet(); }};
}

/* From the top: the same list, in the rain. There's one name left at the bottom of it. */
const WEEPS = [['rk4g1', [['spoon', 20, 58, 17, 'It bent.'], ['soup', 68, 47, 34, 'It was much too salty after that.'], ['mouse', 40, 84, 19, 'She did it into a crumb.'], ['stairsc', 80, 78, 30, 'They only creaked. They meant it, though.']]], ['rk4g2', [['bee', 48, 34, 15, 'All of them. It was very loud.'], ['owl', 78, 32, 21, '“Her,” it said.'], ['hog', 24, 84, 25, 'He curled up first, so that nobody’d see.'], ['goosec', 72, 78, 30, 'It went and stood behind a tree. I’ve never known what to make of that.'], ['rock', 45, 62, 30, 'It takes a rock a very long time. We waited.']]], ['rk4g3', [['wave', 60, 62, 60, 'The sea was easy. It’s practically all that it does.'], ['crab', 26, 86, 25, 'Sideways.']]], ['rk4g4', [['bolt', 66, 28, 24, 'It rained, after that.'], ['goat', 24, 72, 28, 'It didn’t say “meh.”'], ['elli', 54, 80, 26, 'She said that she’d have waited. She said that she’d been looking forward to it.']]]];
const MINE = ['The good bread.', 'She moved over, so that there was room.', '“Are you cold?”', '“It was a very good throw.”', '“There’s bread in the oven.”'];
function weep(box, b, done) {
  let n = -1, left = 0, tries = 0, over = false, busy = false;
  frame(box, b, `<div class="k-play"><div class="k-world" id="o-box"><div id="o-in"></div><i class="k-rain" aria-hidden="true"></i></div></div><footer class="k-foot"><p id="f-say" role="status"></p><button class="go" id="o-done" hidden>That’s everything</button></footer>`);
  function scene() {
    n++; if (n >= WEEPS.length) return me(); const [back, l] = WEEPS[n]; left = l.length; $('o-in').innerHTML = img(back, 'k-back') + l.map(([k, x, y, w], i) => pic(k, x, y, w, '', 'e-' + i)).join('');
    l.forEach((x, i) => $('e-' + i).addEventListener('click', () => cry(i))); say(n ? '' : 'Tap one. There isn’t any hurry.');
  }
  function cry(i) { const e = $('e-' + i); if (over || !e || e.dataset.did) return; e.dataset.did = 1; e.classList.add('k-wept'); e.insertAdjacentHTML('beforeend', '<i class="k-drop"></i><i class="k-drop"></i><i class="k-drop"></i>'); sound('tink', 0, .16); say(WEEPS[n][1][i][4]); if (!--left) setTimeout(() => box.isConnected && !over && scene(), 3000); }
  function me() {
    $('o-box').classList.add('k-mirror4'); $('o-in').innerHTML = `${img('rk4mirror', 'k-back')}<button class="k-me4" id="o-me" aria-label="Try"><i class="k-tear4" id="o-tear"></i></button><p class="k-line4" id="h-say" aria-live="polite"></p>`; say('There was one name left on the list. It was mine.'); $('o-me').addEventListener('click', try4);
  }
  function try4() {
    if (busy || over || tries >= MINE.length) return; busy = true; const e = $('o-tear'), p = $('h-say'); p.classList.remove('on'); p.textContent = MINE[tries]; void p.offsetWidth; p.classList.add('on'); e.className = 'k-tear4 k-grow'; e.style.setProperty('--n', .6 + tries * .16); say('');
    setTimeout(() => { if (!box.isConnected || over) return; e.className = 'k-tear4 k-ice4'; sound('tink', 0, .5); navigator.vibrate?.(10); tries++; busy = false; if (tries >= MINE.length) { p.classList.remove('on'); say('It won’t.'); $('o-done').hidden = false; } }, rkCalm() ? 300 : 2300);
  }
  $('o-done').addEventListener('click', () => { if (over) return; over = true; if (box.isConnected) done(true); });
  scene();
  return {state: () => ({n, left, tries, busy, over, mine: n >= WEEPS.length}), cry, try4, hold: () => {}, late: () => { over = true; done(true); }, stop: () => { over = true; quiet(); }};
}

/* In a cave: that isn't your face. Keep it on while he's looking. */
// what he says, how long it takes him, and when he's looking up
const BEGS = [['“Please,” he said.', 4.6, [[1.4, 3.6]]], ['“I’ll do anything. I’ll bring you firewood. I’ll bring it every day.”', 6, [[1.2, 2.7], [4, 5.4]]], ['“You’d have liked her. She liked everybody.”', 5, [[1, 3.6]]], ['“She’d have known what you were called by now.”', 5, [[2, 4.4]]], ['“It was me that threw it.”', 5.4, []], ['“I can’t say that to anybody at home. I can say it to you.”', 6, [[1.1, 4.3]]], ['“I only want to tell her that I’m sorry.”', 5.4, [[1.6, 3.6]]], ['“Please.”', 3, [[.9, 99]]]];
function mask(box, b, done) {
  let n = -1, t = 0, held = false, strain = 0, slips = 0, over = false, looks = false, seen = 0, stuck = false, ready = false;
  frame(box, b, `<div class="k-play"><div class="k-cave4" id="m-box">${img('rk4cavein', 'k-back')}${img('rks-thorbeg', 'k-beg', 'm-him')}<p class="k-line4 k-hi" id="h-say" aria-live="polite"></p><button class="k-face4" id="m-face" aria-label="Hold her face on">${img('rks-lokiface')}${img('rks-oldface', 'k-old4')}<i class="k-ring4" id="m-ring"></i></button><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p><button class="go" id="m-no" hidden>“No.”</button></footer>`);
  const line = x => { const e = $('h-say'); e.classList.remove('on'); e.textContent = x; void e.offsetWidth; e.classList.add('on'); }, on = () => held && !stuck || ready;
  function grab(x) { if (over || ready) return; held = x; if (!x) stuck = false; else navigator.vibrate?.(8); }
  function next() { n++; t = 0; line(BEGS[n][0]); if (n === BEGS.length - 1) say('He’s waiting.'); }
  const e = $('m-face'); e.addEventListener('pointerdown', x => { x.preventDefault(); e.setPointerCapture?.(x.pointerId); grab(true); }); for (const k of ['pointerup', 'pointercancel']) e.addEventListener(k, () => grab(false)); e.addEventListener('contextmenu', x => x.preventDefault());
  const key = x => { if (x.key === ' ' && (x.target === document.body || x.target === e)) { x.preventDefault(); if (!x.repeat) grab(!held); } }; addEventListener('keydown', key);
  $('m-no').addEventListener('click', () => { if (over) return; over = true; $('m-no').hidden = true; line('“No,” I said.'); say(''); $('m-him').src = picSrc('rks-thorbeg'); tale.picks.rk4slip = slips; touch(tale); setTimeout(() => { ck.stop(); if (box.isConnected) done(true); }, 3000); });
  const ck = clock(d => {
    if (over) return; t += d; const [, long, w] = BEGS[n], up = w.some(([a, z]) => t >= a && t < z); if (up !== looks) { looks = up; seen = 0; $('m-him').src = picSrc(up ? 'rks-thorlook' : 'rks-thorbeg'); if (up) sound('zip', 0, .1); }
    strain = Math.max(0, Math.min(1, strain + (held && !stuck && !ready ? d / 3.9 : -d / 1.3))); if (strain >= 1 && !stuck) { stuck = true; sound('crunch', 0, .3); } $('m-ring').style.setProperty('--s', strain.toFixed(2)); e.classList.toggle('k-on4', on()); e.classList.toggle('k-tired', strain > .72);
    if (looks && !on() && !ready) { seen += d; if (seen > .55 && seen - d <= .55) { slips++; sound('groan', 0, .4); pop('He looked right at me'); navigator.vibrate?.(50); say('He thinks that he imagined it. Hold it on.'); } } else seen = 0;
    if (n === BEGS.length - 1) { if (t > 2.2 && !ready) { ready = true; e.classList.add('k-on4'); $('m-no').hidden = false; say('Say something.'); } return; } if (t > long) next();
  });
  say('Hold your thumb on the face when he looks up.'); next();
  return {state: () => ({n, t, looks, held, strain, slips, over, ready, stuck, soon: BEGS[n][2].some(([a, z]) => t > a - .35 && t < z)}), grab, hold: ck.hold, late: () => { slips = 3; n = BEGS.length - 2; next(); t = 9; }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}
return {swear, toss, hand, lights, rock, names, weep, mask};
})());


/* ---- Chapter 5's minigames. Written like toys2.js: name(box, beat, done). ---- */
Object.assign(RK_TOYS, (() => {
const {rnd, any, jumble, frame, clock} = RK;
const img = (n, cls = '', id = '', at = '') => `<img class="${cls}"${id && ` id="${id}"`}${at && ` style="${at}"`} src="${picSrc(n)}" alt="" draggable="false">`;
const say = x => { const e = $('f-say'); if (e) e.textContent = x; }, pop = x => { const e = $('f-pop'); if (!e) return; e.textContent = x; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
const shake = (e, n = 1) => rkCalm() || e.animate([{translate: '0 0'}, {translate: `${-9 * n}px ${7 * n}px`}, {translate: `${8 * n}px ${-6 * n}px`}, {translate: `${-4 * n}px ${3 * n}px`}, {translate: '0 0'}], {duration: 380});
const nod = e => rkCalm() || e.animate([{rotate: '0deg'}, {rotate: '-3deg'}, {rotate: '3deg'}, {rotate: '0deg'}], {duration: 300});          // for the ones that shake() would move off their spot
const lineIn = (id, x) => { const e = $(id); if (!e) return; e.classList.remove('on'); if (x) { e.textContent = x; void e.offsetWidth; e.classList.add('on'); } };
const until = ms => pause(rkCalm() ? ms / 3 : ms);
// Everything in here sits on its picture: 1000 across and 1640 down, wherever the picture's edges have gone. xy turns a thumb into those.
const over5 = inner => `<div class="k-over5" id="v-in">${inner}</div>`, xy = e => { const q = $('v-in').getBoundingClientRect(); return [(e.clientX - q.left) / q.width * 1000, (e.clientY - q.top) / q.height * 1640]; };
const at5 = (x, y, w) => `left:${x / 10}%;top:${y / 16.4}%;width:${w / 10}%`;

/* Your end: a roof with a brother at each end of it. What you say weighs something. */
// [what he says, [the lie, what he says to that], [the truth, what he says to that]]
const SAID5 = [
  ['Are you all right down there?', ['I’m fine.', 'You don’t sound it.'], ['No. It’s really heavy.', 'Mine’s heavy as well.']],
  ['We did ninety-one caves.', ['She’ll be in the next one.', 'That’s what you said about the other ninety.'], ['I know. I picked them.', 'I did wonder about the bears.']],
  ['You always went in first. Why?', ['I was being brave.', 'You were?'], ['So that I could say it wasn’t that one.', 'Right.']],
  ['So you know what she looks like.', ['I’ve never seen her.', '…'], ['Yes.', 'Right.']],
  ['Where is she, Loki?', ['I don’t know.', '…'], ['She’s down this end. It was me.', 'I know.']],
];
function beam(box, b, done) {
  const A = b.game?.arcade; let under5 = 0, y = .7, v = 0, t = 0, q = -1, wait = A ? 1e9 : 2.6, asked = false, lies = 0, lumps = 2, out = 0, run = 0, taps = 0, over = false, low = false;
  frame(box, b, `<div class="k-play"><div class="k-world k-roof5" id="b-box">${img('rk5beamup', 'k-back')}<div id="b-kids"></div>${img('rks-lokup', 'k-loki5', 'b-me')}${img('rks-thkn', 'k-thor5', 'b-him')}<div class="k-beam5" id="b-beam">${img('rks-beam')}<div id="b-lumps"></div></div><p class="k-asks" id="b-says" aria-live="polite" hidden></p><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot k-pick4"><p id="f-say" role="status"></p><div id="n-in"></div></footer>`);
  const area = $('b-box'), me = $('b-me'), him = x => { $('b-says').textContent = x; $('b-says').hidden = !x; }, heap = () => { $('b-lumps').innerHTML = Array.from({length: Math.min(6, lumps)}, (_, i) => img('rks-lump5', 'k-lump5', '', `left:${3 + i % 3 * 10.5 + (i > 2 ? 5 : 0)}%;bottom:${i > 2 ? 150 : 74}%`)).join(''); };
  function push() { if (over) return; taps++; v = Math.min(v + .52, .74); sound('thud', 0, .07); navigator.vibrate?.(8); }
  function ask() {
    q++; asked = true; const [words, no, yes] = SAID5[q]; him(words); const l = q % 2 ? [yes, no] : [no, yes];
    $('n-in').innerHTML = l.map((x, i) => `<button class="k-name4" id="bm-${x === yes ? 'yes' : 'no'}">${x[0]}</button>`).join(''); $('bm-yes').addEventListener('click', () => answer(true)); $('bm-no').addEventListener('click', () => answer(false));
  }
  function answer(yes) {
    if (!asked || over) return; const [, no, tru] = SAID5[q], last = q === SAID5.length - 1;
    if (!yes) { lies++; lumps = Math.min(6, lumps + 1); heap(); sound('quake', 0, .5); shake(area, 1.2); navigator.vibrate?.(60); v -= .4; if (last) { $('bm-no').remove(); him(''); say('That was the heaviest one yet.'); setTimeout(() => box.isConnected && !over && him(SAID5[q][0]), 1500); return; } say('That’s made it heavier.'); }
    else { if (lumps) { lumps--; const e = $('b-lumps').lastElementChild; e?.animate([{}, {translate: '-60cqw 40cqh', rotate: '-200deg', opacity: 0}], {duration: 700, easing: 'ease-in'}); setTimeout(() => box.isConnected && heap(), rkCalm() ? 0 : 620); } sound('lull', 0, .3); say('That’s a bit lighter.'); }
    asked = false; $('n-in').innerHTML = ''; him((yes ? tru : no)[1]); if (last) return end(); wait = 2.9;
  }
  function end() { over = true; say(''); $('n-in').innerHTML = ''; RK.hush(); setTimeout(() => { ck.stop(); if (box.isConnected) done(true); }, rkCalm() ? 900 : 3000); }
  function kid(k) { const e = document.createElement('img'); e.src = picSrc(k === 'goose' ? 'rks-goosec' : 'rks-' + k); e.alt = ''; e.className = 'k-kid5' + (k === 'goose' ? ' k-goose5' : ''); $('b-kids').append(e); setTimeout(() => e.remove(), k === 'goose' ? 8200 : 3300); if (k === 'goose') sound('airhorn', .6, .25); }
  area.addEventListener('pointerdown', e => { e.preventDefault(); push(); }); const key = e => { if (e.key === ' ' && e.target === document.body) { e.preventDefault(); if (!e.repeat) push(); } }; addEventListener('keydown', key);
  const show = () => { $('toy-say').textContent = A ? `${out} out` : out > 9 ? 'And the goose' : `${out} of 9 out`; };
  const ck = clock(d => {
    t += d; if (!over) { v -= (.62 + lumps * .15) * d; v = Math.max(v, -.5 - lumps * .05); y += v * d; if (y > 1) { y = 1; v = Math.min(v, 0); } if (y < 0) { y = 0; v = Math.max(v, 0); } } else y += (.86 - y) * d * 2;
    const L = 40 + (1 - y) * 25, R = 43 + Math.sin(t * 1.3) * .5, q0 = area.getBoundingClientRect(), up = y > .5; $('b-beam').style.top = R + 'cqh'; $('b-beam').style.rotate = -Math.atan2((L - R) / 100 * q0.height, q0.width * .98) * 180 / Math.PI + 'deg';
    if (me.dataset.up !== String(up)) { me.dataset.up = up; me.src = picSrc(up ? 'rks-lokup' : 'rks-lokkn'); } me.style.scale = `1 ${((85 - L) / (up ? 45 : 36)).toFixed(3)}`; $('b-him').style.translate = `-50% ${(R - 43).toFixed(2)}cqh`;
    if (over) return; if (y < .12 !== low) { low = y < .12; if (low) { sound('groan', 0, .5); say('It’s on your back. Push!'); navigator.vibrate?.(40); } }
    if (A) {
      const more = 2 + Math.floor(t / 6); if (more > lumps) { lumps = more; heap(); sound('thud', 0, .5); shake(area, .5); say('More snow.'); }
      under5 = low ? under5 + d : Math.max(0, under5 - d / 2); if (under5 > 1.5) { over = true; sound('quake', 0, .8); shake(area, 1.6); say('That’s it. That’s all of it.'); return setTimeout(() => { ck.stop(); if (box.isConnected) done(out); }, 1500); }
    }
    if (y > .3 && (A || out < 10) && (run += d) > (A ? Math.max(.75, 2.1 - t / 40) : out === 9 ? 2.6 : 2.2)) { run = 0; kid(out % 10 === 9 ? 'goose' : 'kid' + (out % 3 + 1)); out++; show(); }
    if (!asked && (wait -= d) <= 0) ask();
  });
  heap(); show(); say('Tap to push your end up. Keep going.');
  return {state: () => ({y, q, asked, lies, lumps, out, over, taps}), push, answer, hold: ck.hold, late: () => { if (A) { y = 0; under5 = 9; return; } q = SAID5.length - 1; asked = true; answer(true); }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* Slowly: four knots, and a rope that gets tighter if you pull at it. Then a stick. */
// [the rope, how fast is too fast]
const ROPES5 = [['M826 1108C822 960 794 878 724 878C652 882 634 990 636 1106', 340], ['M616 1112C618 970 590 896 538 894C470 894 452 1000 458 1110', 270], ['M428 1112C442 1000 422 876 352 868C288 868 262 960 258 1064', 220], ['M330 1086C240 1046 186 1006 150 962C112 896 76 912 78 968C84 1028 128 1050 112 1124', 180]];
const THROWN5 = [['He looked at it. Then he looked at you.', 'Go and get it', 'So the king of Asgard went and got it.'], ['His tail moved. It was only the end of it.', 'Go and get it', 'He went and got it again.']];
function stick(box, b, done) {
  const A = b.game?.arcade; let undone = 0, left = 60, n = 0, k = .04, drag = false, fast = 0, tight = 0, thrown = 0, step = 'knots', busy = false, over = false, last = 0, from = null, want = .04;
  frame(box, b, `<div class="k-play"><div class="k-world" id="s-box">${img('rk5lakeup', 'k-back')}${over5(`${img('rks-fenlie', 'k-fen5', 's-fen')}<svg class="k-ropes5" viewBox="0 0 1000 1640" aria-hidden="true">${ROPES5.map(([d], i) => `<path id="sr-${i}" d="${d}"/>`).join('')}</svg><i class="k-kn5" id="s-kn">${img('rks-knot')}</i>`)}${img('rks-odb', 'k-od5', 's-od')}${img('rks-stick5', 'k-stk5', 's-stk')}${img('rks-oldh', 'k-oldh5', 's-hand')}<p class="k-line4 k-hi" id="h-say" aria-live="polite"></p><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p><button class="go" id="s-go" hidden>Throw it</button></footer>`);
  const area = $('s-box'), rope = () => $('sr-' + n), spot = q => { const p = rope(), l = p.getTotalLength(), a = p.getPointAtLength(q * l); return [a.x, a.y]; }, put = () => { const [x, y] = spot(k); $('s-kn').style.cssText = `left:${x / 10}%;top:${y / 16.4}%`; }, show = () => { $('toy-say').textContent = A ? `${undone} · 0:${String(Math.max(0, Math.ceil(left))).padStart(2, '0')}` : step === 'knots' && n < 4 ? `${4 - n} left` : ''; };
  const near = p => { let best = [1e9, k]; for (let q = Math.max(0, k - .16); q <= Math.min(1, k + .3); q += .01) { const [x, y] = spot(q), d = Math.hypot(x - p[0], y - p[1]); if (d < best[0]) best = [d, q]; } return best; };
  function pull() { tight++; drag = false; fast = 0; k = Math.max(.02, k - .22); want = k; put(); rope().classList.add('k-tight5'); setTimeout(() => $('sr-' + n)?.classList.remove('k-tight5'), 600); sound('groan', 0, .5); sound('chains', 0, .3); shake($('s-fen'), .5); navigator.vibrate?.(70); pop('It got tighter'); say('Slower than that.'); }
  function loose() { const e = rope(); e.classList.add('k-loose5'); sound('zip', 0, .15); sound('lull', .1, .25); n++; drag = false; k = want = .04; undone++; show(); if (A) { navigator.vibrate?.(14); if (n === 4) { n = 0; ROPES5.forEach((_, i) => { const r = $('sr-' + i); r.classList.remove('k-loose5'); r.style.setProperty('--hot', 0); }); } put(); return; } lineIn('h-say', ['He growled, the first time.', 'Then he stopped.', 'He shut his eyes for the next one.', 'He’d been tied up for a very long time.'][n - 1]); if (n < 4) { put(); say(['', 'That’s one. The next one’s slower.', 'Two more.', 'Last one. It’s round his nose.'][n]); } else { step = 'wait'; show(); $('s-kn').hidden = true; say(''); up(); } }
  async function up() { await until(2600); if (!box.isConnected || over) return; $('s-fen').src = picSrc('rks-fensit'); $('s-fen').classList.add('k-sit5'); sound('thud', 0, .2); lineIn('h-say', 'He sat up.'); await until(2300); if (!box.isConnected || over) return; hand(); }
  function hand() { step = 'throw'; busy = false; $('s-hand').classList.add('on'); $('s-go').hidden = false; $('s-go').textContent = 'Throw it'; lineIn('h-say', ''); say(thrown ? 'Throw it.' : 'Flick it up, over the ice.'); }
  const FAR = [[89, 56], [8, 57], [9, 55.5]], ROUND = [[[99, 78]], [[1, 80]], []];          // where it lands, and the way round the rock
  async function go() {
    if (step !== 'throw' || busy || over) return; busy = true; const s = $('s-stk'), [x, y] = FAR[thrown]; $('s-hand').src = picSrc('rks-oldh0'); $('s-go').hidden = true; say(''); s.style.opacity = 1; sound('whip', 0, .35);
    await s.animate([{left: '62%', top: '74%', scale: 1.1, rotate: '0deg'}, {left: (62 + x) / 2 + '%', top: '14%', scale: .55, rotate: '400deg', easing: 'ease-in'}, {left: x + '%', top: y + '%', scale: .3, rotate: '740deg'}], {duration: rkCalm() ? 60 : 1300, easing: 'ease-out', fill: 'forwards'}).finished.catch(() => {}); if (!box.isConnected) return;
    sound('tink', 0, .25); $('s-hand').classList.remove('on'); thrown++; await until(1300); if (!box.isConnected || over) return;
    if (thrown < 3) { if (thrown === 2) $('s-fen').classList.add('k-wag5'); lineIn('h-say', THROWN5[thrown - 1][0]); await until(2300); if (!box.isConnected || over) return; step = 'get'; busy = false; $('s-go').textContent = THROWN5[thrown - 1][1]; $('s-go').hidden = false; return; }
    step = 'gone'; const f = $('s-fen'); f.classList.remove('k-sit5', 'k-wag5'); f.src = picSrc('rks-fenrun'); f.classList.add('k-run5'); sound('wind', 0, .4); lineIn('h-say', ''); await until(3400); if (!box.isConnected || over) return;
    s.style.opacity = 0; s.getAnimations().forEach(a => a.cancel()); f.classList.add('k-back5'); await until(2700); if (!box.isConnected || over) return; f.classList.remove('k-run5', 'k-back5'); f.src = picSrc('rks-fensit'); f.classList.add('k-sit5', 'k-wag5'); s.classList.add('k-given5'); s.style.opacity = 1; sound('tink', 0, .4); lineIn('h-say', 'He brought it back.'); over = true; await until(3600); if (box.isConnected) done(true);
  }
  async function get() {          // it's a long way, and he's very old
    if (step !== 'get' || busy) return; busy = true; $('s-go').hidden = true; const o = $('s-od'), [x, y] = FAR[thrown - 1], ms = rkCalm() ? 80 : 2300, way = [{left: '60%', top: '93%', scale: 1}, ...ROUND[thrown - 1].map(([l, t]) => ({left: l + '%', top: t + '%', scale: .62})), {left: x + '%', top: y + 1.5 + '%', scale: .2}]; lineIn('h-say', ''); o.src = picSrc('rks-odb'); o.style.opacity = 1; sound('wind', 0, .25);
    await o.animate(way, {duration: ms, easing: 'ease-in-out', fill: 'forwards'}).finished.catch(() => {}); if (!box.isConnected) return; $('s-stk').getAnimations().forEach(a => a.cancel()); $('s-stk').style.opacity = 0; o.src = picSrc('rks-odf'); lineIn('h-say', THROWN5[thrown - 1][2]);
    await o.animate([...way].reverse(), {duration: ms, easing: 'ease-in-out', fill: 'forwards'}).finished.catch(() => {}); if (!box.isConnected) return; o.getAnimations().forEach(a => a.cancel()); o.style.opacity = 0; $('s-hand').src = picSrc('rks-oldh'); await until(500); if (box.isConnected) hand();
  }
  area.addEventListener('pointerdown', e => { e.preventDefault(); const p = xy(e); if (step === 'throw') { from = p; area.setPointerCapture?.(e.pointerId); return; } if (step !== 'knots') return; const [x, y] = spot(k); if (Math.hypot(x - p[0], y - p[1]) < 130) { drag = true; last = e.timeStamp; fast = 0; want = k; area.setPointerCapture?.(e.pointerId); say('Slowly.'); } });
  // How fast the thumb's going along the rope. It's timed from one touch to the next, so a slow phone doesn't make it look quicker.
  area.addEventListener('pointermove', e => { if (!drag || step !== 'knots') return; const was = want, dt = Math.max(4, e.timeStamp - last); last = e.timeStamp; want = near(xy(e))[1]; fast += (Math.max(0, want - was) * rope().getTotalLength() / dt * 1000 - fast) * (1 - Math.exp(-dt / 130)); });
  for (const q of ['pointerup', 'pointercancel']) area.addEventListener(q, e => { drag = false; if (from && step === 'throw' && q === 'pointerup') { const p = xy(e); if (from[1] - p[1] > 90) go(); } from = null; });
  const key = e => { if (step === 'knots' && ['ArrowRight', 'ArrowUp', 'ArrowLeft', 'ArrowDown'].includes(e.key)) { e.preventDefault(); if (e.repeat) return; want = Math.min(1, k + .06); drag = true; } }; addEventListener('keydown', key);          // a tap of an arrow is as slow as it gets
  $('s-go').addEventListener('click', () => step === 'get' ? get() : go());
  const ck = clock(d => {
    if (over || step !== 'knots') return; if (A) { left -= d; show(); if (left <= 0) { over = true; ck.stop(); sound('buzzer', 0, .4); lineIn('h-say', 'That’s a minute.'); return setTimeout(() => box.isConnected && done(undone), 1500); } } const too = ROPES5[n][1];
    if (drag) { k = want; rope().style.setProperty('--hot', Math.min(1, fast / too).toFixed(2)); if (fast > too) return pull(); put(); if (k > .97) return loose(); if (performance.now() - last > 90) fast *= Math.exp(-d / .13); }
    else { fast = 0; rope().style.setProperty('--hot', 0); }
  });
  put(); show(); say('Put your thumb on the knot, and slide it along.');
  return {state: () => ({n, k, step, busy, tight, thrown, over, fast}), spot: q => spot(q), slide: q => { k = want = q; put(); if (q > .97) loose(); }, go, get, hold: ck.hold, late: () => { if (A) { left = 0; return; } while (n < 4) loose(); }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* Birthdays: three lots of lines on a door, and three brothers. She wrote things down. */
const WHO5 = {thor: ['Thor', ['One. Wouldn’t keep still.', 'Three. Broke the chalk.', 'Five. Broke the stool.', 'Eight. Jumped.', 'Eleven. Broke the door.']], loki: ['Loki', ['One. Kept very still.', 'Three. On tiptoe.', 'Five. Says that he isn’t.', 'Eight. Standing on a loaf.', 'Eleven. On tiptoe.']], byl: ['Byleist', ['One. About here?', 'Three. He’ll be walking by now.', 'Five. Is he warm enough?', 'Eight. I expect he’s the tall one.', 'Eleven. I hope he’s got a friend.']]};
const WRONG5 = {thor: {loki: 'He’d never have stood on a loaf. He’d have eaten it.', byl: 'She’d have known if it was Thor. Everybody always knew.'}, loki: {thor: 'I’ve never broken a stool in my life.', byl: 'She knew how tall I was. I was standing next to her.'}};
const ROWS5 = [1244, 1130, 1016, 902, 788], COLX5 = [215, 500, 785], TOP5 = 640;
function marks(box, b, done) {
  const cols = jumble(['thor', 'loki', 'byl']), in5 = {}; let step = 'thor', wrong = 0, read = new Set(), line = 0, busy = false, over = false, from = null, up = false;
  frame(box, b, `<div class="k-play"><div class="k-world" id="m-box">${img('rk5markup', 'k-back')}<i class="k-door5" id="m-light"></i>${over5(cols.map((w, c) => `<button class="k-col5" id="mc-${c}" aria-label="The ${['left', 'middle', 'right'][c]} lines: ${WHO5[w][1].join(' ')}" style="left:${COLX5[c] / 10 - 13.6}%"></button>${ROWS5.map((y, i) => `<span class="k-mark5" id="mk-${c}-${i}" style="left:${COLX5[c] / 10}%;top:${y / 16.4}%">${WHO5[w][1][i]}</span>`).join('')}${w === 'byl' ? `<span class="k-mark5 k-top5" style="left:${COLX5[c] / 10}%;top:${TOP5 / 16.4}%">All grown up. About here?</span>` : ''}`).join('') + ['thor', 'loki', 'byl'].map(w => img(w === 'byl' ? 'rks-mbyl' : 'rks-m' + w, 'k-man5', 'mm-' + w)).join('') + '<div id="m-lines"></div>')}<p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p><button class="go" id="m-go" hidden>All right</button></footer>`);
  const man = w => $('mm-' + w), col = w => cols.indexOf(w), stand = (w, x) => { man(w).style.left = x / 10 + '%'; };
  function start(w) { step = w; busy = false; man(w).classList.add('on'); stand(w, 500); say(w === 'thor' ? 'Read what she’s written. Which ones are Thor’s? Tap them.' : 'And which ones are Loki’s?'); }
  async function pick(c) {
    if (busy || over || !['thor', 'loki'].includes(step)) return; const w = step, is = cols[c]; if (in5[is]) return; busy = true;
    if (is !== w) { wrong++; sound('ko', 0, .35); nod(man(w)); say(WRONG5[w][is]); await until(1500); busy = false; return; }
    in5[w] = 1; stand(w, COLX5[c]); man(w).classList.add('k-in5'); sound('lull', 0, .4); say(w === 'thor' ? 'He remembered the door. It was a different door.' : 'Every single one of them. I never got away with it once.'); await until(2300); if (!box.isConnected || over) return; w === 'thor' ? start('loki') : third();
  }
  function third() { step = 'read'; busy = false; man('byl').classList.add('on'); stand('byl', col('byl') === 1 ? 500 : col('byl') ? 640 : 360); man('byl').style.opacity = .999; for (let i = 0; i < 5; i++) $(`mk-${col('byl')}-${i}`).classList.add('k-new5'); man('byl').classList.add('k-far5'); say('“Those aren’t mine,” said Byleist. “I’ve never been here.” Read them to him.'); }
  function tell(i) { if (step !== 'read' || over || busy || !(i in ROWS5)) return; const e = $(`mk-${col('byl')}-${i}`); if (read.has(i)) return; read.add(i); e.classList.remove('k-new5'); e.classList.add('k-read5'); pop(''); say(`“${WHO5.byl[1][i]}”`); sound('tink', 0, .15); if (read.size === 5) { busy = true; setTimeout(async () => { if (!box.isConnected || over) return; say('She’d been guessing. She’d done it every year.'); await until(2600); if (!box.isConnected || over) return; man('byl').classList.remove('k-far5'); in5.byl = 1; stand('byl', COLX5[col('byl')]); man('byl').classList.add('k-in5'); await until(1700); if (box.isConnected && !over) draw5(); }, rkCalm() ? 300 : 1900); } }
  const ORDER = ['thor', 'loki', 'byl'];
  function draw5() { step = 'line'; busy = false; const w = ORDER[line]; up = w !== 'thor'; if (w === 'loki') { man('loki').src = picSrc('rks-mlokit'); } ORDER.forEach(x => man(x).classList.toggle('k-turn5', x === w)); say(['Nobody’d drawn one for years. Slide your thumb over Thor’s head.', 'Now Loki.', 'Now Byleist. He didn’t know what to do.'][line]); }
  function tap(w) {          // off your toes. Stand up straight.
    if (step !== 'line' || busy || ORDER[line] !== w || !up || w === 'thor') return; up = false; sound('thud', 0, .3); man(w).src = picSrc(w === 'loki' ? 'rks-mloki' : 'rks-mbyls'); say(w === 'loki' ? 'All right. All RIGHT.' : '“Stand up straight,” said Thor. “That’s all it is.”');
  }
  async function draw(w = ORDER[line]) {
    if (step !== 'line' || busy || over || w !== ORDER[line]) return; if (up) { say(w === 'loki' ? 'He’s on tiptoe. Tap him.' : 'He’s stooping. Tap him.'); nod(man(w)); return; }
    busy = true; const y = w === 'thor' ? TOP5 - 24 : w === 'loki' ? TOP5 + 22 : TOP5; $('m-lines').insertAdjacentHTML('beforeend', `<i class="k-chalk5" style="left:${COLX5[col(w)] / 10}%;top:${y / 16.4}%"></i>`); sound('scribble', 0, .6); navigator.vibrate?.(20);
    say(w === 'thor' ? 'He stood still for it. It’s the first time.' : w === 'loki' ? 'That’s the first true one on there.' : 'It went exactly on top of hers. She’d got it right.'); await until(w === 'byl' ? 2600 : 1900); if (!box.isConnected || over) return; line++; if (line < 3) return draw5();
    over = true; step = 'open'; ORDER.forEach(x => man(x).classList.remove('k-turn5')); say('It’s open.'); sound('groan', 0, .4); sound('portal', 0, .4); $('m-light').classList.add('on'); $('v-in').classList.add('k-open5'); await until(3000); if (box.isConnected) done(true);
  }
  cols.forEach((w, c) => $('mc-' + c).addEventListener('click', e => { if (step === 'read' && c === col('byl')) { const y = e.detail ? xy(e)[1] : ROWS5[[0, 1, 2, 3, 4].find(i => !read.has(i))], l = ROWS5.map((q, i) => [Math.abs(q + 30 - y), i]).filter(q => !read.has(q[1])).sort((a, z) => a[0] - z[0]); if (l[0]) tell(l[0][1]); } else pick(c); }));
  const area = $('m-box'); area.addEventListener('pointerdown', e => { if (step !== 'line') return; e.preventDefault(); from = xy(e); area.setPointerCapture?.(e.pointerId); });
  area.addEventListener('pointerup', e => { if (step !== 'line' || !from) return; const p = xy(e), w = ORDER[line], x = COLX5[col(w)]; if (Math.abs(p[0] - from[0]) > 60 && Math.abs((p[0] + from[0]) / 2 - x) < 210 && p[1] < TOP5 + 230) draw(); else if (Math.abs(p[0] - x) < 170) up ? tap(w) : p[1] < TOP5 + 330 ? draw() : 0; from = null; });
  start('thor');
  return {state: () => ({step, cols, busy, wrong, read: read.size, line, up, over}), pick, tell, tap: () => tap(ORDER[line]), draw: () => draw(), hold: () => {}, late: async () => { over = true; done(true); }, stop: () => { over = true; quiet(); }};
}

/* It keeps shutting: three thousand people and one door. There's something under the snow, and it's the last thing left. */
// [what, x, y, how wide, how long it holds, what happens to it]
const PROPS5 = [['pbroom', 196, 1300, 250, 4, 'That’s the end of that broom.'], ['pstool', 850, 1130, 130, 5, 'It’s got two legs now.'], ['pshield', 140, 1120, 150, 6, 'It’s folded in half.'], ['pbarrel', 330, 1440, 170, 7, 'There were pickles in it.'], ['psled', 760, 1420, 250, 8, 'It’s two sleds now.'], ['plump', 860, 1280, 190, 1e9, '']];
const COUNT5 = ['THIRTY-TWO.', 'THIRTY-THREE.', 'THIRTY-FOUR. NO. I’VE DONE THAT ONE.', 'THIRTY-THREE.', 'I’M NOT LOOKING.', 'FORTY.', 'FORTY-ONE.', 'WHAT COMES AFTER FORTY-ONE?', '“THIRTY!” somebody shouted.', 'THANK YOU. THIRTY.', 'THIRTY-ONE.', 'FORTY-EIGHT.', 'IT’S VERY DARK IN HERE.'];
function door(box, b, done) {
  const A = b.game?.arcade; let inn = 0, wedged5 = 0, a = 1, left = 3000, t = 0, under = null, hold = 0, grab = null, on = [], next = 0, num = 0, numIn = 3, fallIn = 9, falls = 0, helped = 0, shut = 0, tugs = 0, over = false, told = 0, idle = 0; const used = new Set();
  frame(box, b, `<div class="k-play"><div class="k-world" id="d-box">${img('rk5yard', 'k-back')}${over5(`<div id="d-in"></div><div class="k-leaf5" id="d-leaf">${img('rks-leaf')}</div><i class="k-under5" id="d-spot"></i>${PROPS5.map(([k, x, y, w]) => `<button class="k-prop5" id="dp-${k}" aria-label="Put ${{pbroom: 'the broom', pstool: 'the stool', pshield: 'the shield', pbarrel: 'the barrel', psled: 'the sled', plump: 'whatever’s under the snow'}[k]} under the door" style="${at5(x, y, w)}">${img('rks-' + k)}</button>`).join('')}`)}<p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p></footer>`);
  const leaf = $('d-leaf'), el = k => $('dp-' + k), SPOT = [452, 1040], show = () => { if (A) return $('toy-say').textContent = `${Math.floor(inn).toLocaleString('en-US')} ` + '♥'.repeat(Math.max(0, 4 - Math.floor(shut))); $('toy-say').textContent = left > 0 ? `${Math.ceil(left).toLocaleString('en-US')} to go` : 'That’s everybody'; }, some = () => PROPS5.filter(p => !used.has(p[0]) && p[0] !== 'plump').length;
  const open = () => a > .34, home = p => { const e = el(p[0]); e.style.cssText = at5(p[1], p[2], p[3]); e.classList.remove('k-held5'); };
  function wedge(k) {
    const p = PROPS5.find(x => x[0] === k); if (over || used.has(k) || under) return; if (a < .06) { home(p); say('It’s shut. Tap the door to pull it open.'); return; }
    used.add(k); under = p; hold = p[4] * (A ? .93 ** wedged5++ : 1); a = Math.max(a, .5); idle = 0; const e = el(k); if (k === 'plump') e.firstElementChild.src = picSrc('rks-plump2'); e.classList.remove('k-held5', 'k-wob5'); e.classList.add('k-in5b'); e.style.cssText = at5(SPOT[0], SPOT[1] + 10, k === 'plump' ? 220 : p[3] * .84); sound(k === 'plump' ? 'steel' : 'thud', 0, .5); navigator.vibrate?.(k === 'plump' ? 60 : 24); if (k === 'plump') shake($('d-box'), .7); say(k === 'plump' ? 'It’s holding. Don’t stop. Keep them moving.' : 'That’s got it. Find something else.');
  }
  function snap() { const [k, , , , , words] = under, e = el(k); under = null; e.animate([{}, {translate: `${any([-1, 1]) * 60}cqw 26cqh`, rotate: '420deg', opacity: 0}], {duration: 620, easing: 'ease-in', fill: 'forwards'}); setTimeout(() => { e.hidden = true; }, 600); if (A) setTimeout(() => { if (!box.isConnected || over) return; e.getAnimations().forEach(x => x.cancel()); e.className = 'k-prop5'; e.hidden = false; used.delete(k); home(PROPS5.find(x => x[0] === k)); if (!rkCalm()) e.animate([{opacity: 0}, {opacity: 1}], {duration: 260}); }, 3200); sound('crunch', 0, .6); navigator.vibrate?.(30); pop(words); if (!some()) { say('There isn’t anything left. Find SOMETHING.'); } else say('It’s shutting!'); }
  function tug() { if (over || under || a > .5) return; if (a > .05) { a = Math.min(1, a + .12); return; } sound('groan', 0, .3); shake(leaf, .4); if (++tugs >= 3) { tugs = 0; a = .95; sound('flap', 0, .4); say('Quick. Put something under it.'); } }
  function walker() { const e = document.createElement('img'), x = rnd(420, 760); e.src = picSrc('rks-walk' + (1 + Math.floor(rnd(0, 6)))); e.alt = ''; e.className = 'k-walk5'; $('d-in').append(e); on.push({e, x, y: 1640, p: 0, v: rnd(.24, .32), w: rnd(-1, 1)}); }
  function fall() { falls++; const x = any([rnd(250, 360), rnd(780, 850)]), y = rnd(1190, 1420), e = document.createElement('button'); e.className = 'k-fell5'; e.setAttribute('aria-label', 'Somebody’s fallen over. Pick them up'); e.style.cssText = at5(x, y, 120); e.innerHTML = img('rks-walk' + any([4, 6]), 'k-down5') + '<i></i>'; $('d-in').append(e); sound('whip', 0, .2); const up = by => { if (e.dataset.did) return; e.dataset.did = 1; helped++; if (by !== 1) inn += 25; sound('assemble', 0, .3); navigator.vibrate?.(16); e.innerHTML = img('rks-carry'); e.classList.add('k-carry5'); e.style.left = '60%'; e.style.top = '55%'; e.style.width = '9%'; left -= 1; setTimeout(() => e.remove(), 1700); }; e.addEventListener('pointerdown', q => { q.preventDefault(); q.stopPropagation(); up(); }); e.addEventListener('click', up); setTimeout(() => { if (e.isConnected && !e.dataset.did) up(1); }, 7000); }
  for (const p of PROPS5) {
    const e = el(p[0]); e.addEventListener('pointerdown', q => { if (over || used.has(p[0])) return; q.preventDefault(); q.stopPropagation(); grab = {p, e, at: [p[1], p[2]], to: xy(q)}; e.classList.add('k-held5'); e.setPointerCapture?.(q.pointerId); if (under) say('Wait till that one’s gone.'); });
    e.addEventListener('pointermove', q => { if (grab?.e === e) grab.to = xy(q); }); for (const s of ['pointerup', 'pointercancel']) e.addEventListener(s, () => { if (grab?.e !== e) return; const [x, y] = grab.at; grab = null; if (!under && x > 270 && x < 760 && y > 780 && y < 1190) wedge(p[0]); else home(p); });
    e.addEventListener('click', q => { if (!q.detail) under ? 0 : wedge(p[0]); });
  }
  if (A) { el('plump').hidden = true; used.add('plump'); }
  leaf.addEventListener('pointerdown', e => { e.preventDefault(); tug(); });
  function end() { if (over) return; over = true; show(); say(''); ck.stop(); if (A) { sound('ko', 0, .5); pop('It’s shut'); return setTimeout(() => box.isConnected && done(Math.floor(inn)), 1700); } pop('That’s all of them'); sound('assemble', 0, .5); setTimeout(() => box.isConnected && done(true), 2000); }
  const ck = clock(d => {
    if (over) return; t += d;
    if (grab) { const f = grab.p[0] === 'plump' ? Math.min(1, d * 3.4) : Math.min(1, d * 26); grab.at = grab.at.map((q, i) => q + (grab.to[i] - q) * f); grab.e.style.left = grab.at[0] / 10 + '%'; grab.e.style.top = grab.at[1] / 16.4 + '%'; if (grab.p[0] === 'plump' && !told) { told = 1; say('It’s HEAVY, whatever it is.'); } }
    if (under) { a += (.62 - a) * Math.min(1, d * 6); if (under[0] !== 'plump') { hold -= d; el(under[0]).classList.toggle('k-strain5', hold < 1.4); if (hold <= 0) snap(); } } else { a = Math.max(0, a - d * (a > .97 && t < 3 ? .12 : A ? Math.min(.6, .27 + wedged5 * .012) : .27)); if (a === 0) { shut += d; if (A) { show(); if (shut >= 4) return end(); } } if (!some() && !used.has('plump') && (idle += d) > 4) el('plump').classList.add('k-wob5'); }
    leaf.style.transform = `perspective(240cqw) rotateY(${(-a * 112).toFixed(1)}deg)`; $('d-spot').classList.toggle('on', !under && a > .06);
    if ((next -= d) <= 0 && on.length < 16) { next = under?.[0] === 'plump' ? .16 : .34; walker(); }
    for (const w of on) { const stop = !open() && w.p > .52; if (!stop) w.p += w.v * d * (under?.[0] === 'plump' ? 1.35 : 1); const y = 1640 - w.p * 700, x = w.x + (606 - w.x) * Math.min(1, w.p * 1.1), s = 1 - w.p * .62; w.e.style.cssText = `left:${(x / 10).toFixed(2)}%;top:${(y / 16.4).toFixed(2)}%;width:${(24 * s).toFixed(2)}%;translate:-50% -100%;rotate:${(Math.sin(t * 9 + w.x) * 2.4 * !stop).toFixed(1)}deg;z-index:${Math.round(y)}`; }
    on = on.filter(w => { if (w.p < 1) return true; w.e.remove(); return false; });
    if (A) { if (open()) { inn += d * 56 * Math.min(1, t / 3); show(); } } else if (open()) { left -= d * (under?.[0] === 'plump' ? 150 : 56) * Math.min(1, t / 3); show(); if (left <= 0) return end(); }
    if (!A && (numIn -= d) <= 0 && num < COUNT5.length) { numIn = 5.4; pop(COUNT5[num++]); sound('fire', 0, .12); } if ((fallIn -= d) <= 0 && (A || falls < 6)) { fallIn = rnd(8, 12); fall(); }
  });
  show(); say('It’s shutting. Drag something under it.');
  return {state: () => ({a, left, under: under?.[0], hold, used: [...used], some: some(), over, helped, shut, falls}), wedge, tug, hold: ck.hold, late: () => { left = 0; shut = 4; end(); }, stop: () => { over = true; ck.stop(); quiet(); }};
}

/* Anything that isn't nailed down: twenty things, and Surt's sons are coming up the bridge. */
// [what, how wide, what it does, what it says underneath, what's said when it lands]
const HEAP5 = [['spoon', 90, 'look', 'A spoon.', 'He’s having a look at it'], ['cab', 150, 'roll', 'A cabbage. It rolls.', 'All the way down'], ['boot', 170, 'back', 'Volstagg’s boot. It knows the way.', 'It’s coming back'], ['roll', 190, 'eat', 'A bread roll.', 'He’s stopped for his tea'], ['axe', 170, 'hit', 'An axe. It’s sorry about this.', 'It bowed first'], ['stool', 160, 'trip', 'A stool.', 'Mind the stool'], ['pan5', 210, 'bounce', 'A frying pan.', 'CLANG. CLANG. CLANG.'], ['spoon', 90, 'look', 'There’s another spoon.', 'They’re comparing them'], ['ham', 200, 'home', 'A ham. Volstagg’s looking the other way.', 'They’ve gone home with it'], ['cab', 150, 'roll', 'Another cabbage.', 'All the way down'], ['gooset', 210, 'goose', 'The goose. It’d like to go.', 'HONK'], ['stool', 160, 'trip', 'The other stool.', 'Mind the stool'], ['boot', 170, 'back', 'It’s the same boot.', 'It’s coming back'], ['pan5', 210, 'bounce', 'A bigger frying pan.', 'CLANG. CLANG. CLANG.'], ['soup', 230, 'splash', 'The soup.', 'It was really good soup'], ['vendt', 210, 'stay', 'Vend. He’d like it known that he volunteered.', 'WOULD YOU LIKE SOME NUTS?'], ['roll', 190, 'eat', 'The last bread roll.', 'He’s stopped for his tea'], ['stick5', 230, 'fen', 'A stick.', 'He went after it'], ['stick5', 230, 'fen', 'He’s brought it back.', 'He went after it again'], ['chair', 200, 'no', 'There’s only the one chair left.', '']];
const COMES5 = [[1, 0, 'spark'], [4, 1, 'son'], [7, -1, 'son'], [10, 0, 'spark'], [12.4, 1, 'son'], [14.4, -1, 'spark'], [16.4, 0, 'son'], [18.6, 1, 'spark'], [20.2, -1, 'son'], [22, 0, 'son'], [24, 1, 'son'], [25.6, -1, 'spark'], [27, 0, 'spark'], [28.6, 1, 'son'], [30, -1, 'son'], [31.6, 0, 'son'], [33.4, 1, 'spark'], [34.6, -1, 'son'], [36.2, 0, 'son'], [37.8, -1, 'spark'], [39, 1, 'son'], [40.4, 0, 'son'], [42, -1, 'son'], [43.4, 1, 'spark'], [44.8, 0, 'son']];
function ammo(box, b, done) {
  const A = b.game?.arcade, H = A ? Array.from({length: 400}, () => any(HEAP5.slice(0, -1))).map(x => [x[0], x[1], x[2], x[3].replace(/^(The last|Another|The other|There’s another) /, 'A ').replace('It’s the same boot.', 'A boot.').replace('He’s brought it back.', 'A stick.'), x[4]]) : HEAP5; let due5 = 1, n = 0, t = 0, by = 0, out = 0, next = 0, on = [], busy = false, over = false, from = null, vend = null, refused = 0, brand = null, calm = 0, more = 0;
  frame(box, b, `<div class="k-play"><div class="k-world" id="a-box">${img('rk5spanup', 'k-back')}${over5('<div id="a-in"></div>')}<img class="k-hold5" id="a-it" alt="" draggable="false"><img class="k-next5" id="a-next" alt="" draggable="false"><i class="k-shade5" id="a-shade"></i><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p></footer>`);
  const area = $('a-box'), it = $('a-it'), wide = s => 35 + 641 * s, deep = p => .86 * p ** 2.1, spot = (lane, p) => { const s = deep(p); return [500 + lane * .56 * wide(s), 590 + 1100 * s, wide(s) / 676]; };
  const put = (e, lane, p, w, more = '') => { const [x, y, k] = spot(lane, p); e.style.cssText = `left:${(x / 10).toFixed(2)}%;top:${(y / 16.4).toFixed(2)}%;width:${(w * k / 10).toFixed(2)}%;z-index:${Math.round(y)};${more}`; };
  const show = () => { $('toy-say').textContent = A ? `${out} ` + '♥'.repeat(Math.max(0, 5 - by)) : `${by} got by`; $('toy-say').classList.toggle('late', by >= 4); }, first = lane => on.filter(x => !x.gone && x.lane === lane).sort((q, z) => z.p - q.p)[0];
  function load() { if (n >= H.length) return; const [k, w, , words] = H[n]; it.src = picSrc('rks-' + k); it.style.cssText = `width:${w / 10}%`; it.hidden = false; busy = false; say(A ? words : `${H.length - n} left. ${words}`); $('a-next').hidden = n + 1 >= H.length; if (n + 1 < H.length) $('a-next').src = picSrc('rks-' + H[n + 1][0]); }
  function comes(lane, kind) { const e = document.createElement('img'); e.alt = ''; e.className = 'k-son5'; e.src = picSrc(kind === 'son' ? any(['rks-son', 'rks-son2']) : 'rks-' + kind); $('a-in').append(e); const x = {e, lane, kind, p: 0, v: kind === 'spark' ? 1 / 8.6 : kind === 'son' ? 1 / 11.5 : 1 / 7, w: kind === 'spark' ? 270 : kind === 'son' ? 400 : 560, still: 0, t: rnd(0, 6)}; on.push(x); return x; }
  function gone(x, how = 'fly') { if (!x || x.gone) return; x.gone = 1; out++; if (A) show(); x.e.classList.add(how === 'fly' ? 'k-fly5' : 'k-off2'); if (how === 'fly') { const p = document.createElement('img'); p.alt = ''; p.src = picSrc('rks-dust5'); p.className = 'k-dust5'; put(p, x.lane, x.p, 260); $('a-in').append(p); setTimeout(() => p.remove(), 620); } setTimeout(() => x.e.remove(), 640); }
  async function fling(lane, target, ms, last = .1) {          // the thing in your hand goes down the lane until it meets somebody
    const [k, w] = H[n], e = document.createElement('img'); e.alt = ''; e.src = picSrc('rks-' + k); e.className = 'k-fling5'; $('a-in').append(e); const end = () => target && !target.gone ? target.p : last, t0 = performance.now();
    await new Promise(ok => { const f = () => { if (!box.isConnected) return ok(); const q = Math.min(1, (performance.now() - t0) / ms), p = 1 + (end() - 1) * q; put(e, lane, p, w * 1.5, `rotate:${q * 620 | 0}deg;margin-top:-${Math.sin(q * Math.PI) * 22}cqh`); q < 1 ? requestAnimationFrame(f) : ok(); }; f(); }); e.remove();
  }
  async function go(lane) {
    if (busy || over || n >= H.length) return; const [k, w, how, , words] = H[n], ms = rkCalm() ? 80 : 520;
    if (how === 'no') { refused++; nod(it); sound('ko', 0, .3); pop('Not that one'); say('Nobody’s going to throw that one.'); busy = true; return setTimeout(() => box.isConnected && !over && finish(), 1700); }
    busy = true; it.hidden = true; sound('whip', 0, .4); navigator.vibrate?.(10); const x = first(lane), me = n;
    if (how === 'goose') { sound('airhorn', 0, .6); const e = document.createElement('img'); e.alt = ''; e.src = picSrc('rks-gooset'); e.className = 'k-fling5'; $('a-in').append(e); for (let q = 0; q <= 1 && box.isConnected; q += .03) { put(e, Math.sin(q * 9), 1 - q * .9, 300, `scale:${Math.cos(q * 9) > 0 ? 1 : -1} 1`); for (const s of on) if (!s.gone && s.p > .9 - q * .9 && !s.shoo) { s.shoo = 1; s.p = Math.max(.02, s.p - .42); s.still = .8; } await pause(rkCalm() ? 2 : 30); } on.forEach(s => { delete s.shoo; }); e.remove(); }
    else if (how === 'fen') { fling(lane, null, ms * 1.2, .05); await pause(ms * .7); if (!box.isConnected) return; const e = document.createElement('img'); e.alt = ''; e.src = picSrc('rks-fenrun'); e.className = 'k-fling5'; $('a-in').append(e); sound('roar', 0, .4); for (let q = 0; q <= 1 && box.isConnected; q += .026) { put(e, lane * .5, 1.02 - q * .98, 620); for (const s of on) if (!s.gone && s.p > .97 - q) { gone(s); sound('thud', 0, .3); } await pause(rkCalm() ? 2 : 28); } e.remove(); }
    else {
      await fling(lane, x, ms, how === 'stay' ? .55 : .1); if (!box.isConnected || over) return; sound({spoon: 'tink', pan5: 'steel', axe: 'smash', soup: 'wave', vendt: 'quake', roll: 'bite', ham: 'bite'}[k] || 'thud', 0, .55);
      if (how === 'stay') { const e = document.createElement('img'); e.alt = ''; e.src = picSrc('rks-vendt'); e.className = 'k-son5'; $('a-in').append(e); put(e, lane, .62, 330); vend = {e, lane, p: .62, left: 11}; }
      else if (!x) { say('That one missed.'); }
      else if (how === 'look') x.still = 3.4;
      else if (how === 'eat') gone(x, 'off');
      else if (how === 'roll') on.filter(s => s.lane === lane && !s.gone).forEach(s => gone(s));
      else if (how === 'trip') { gone(x); on.filter(s => s.lane === lane && !s.gone && x.p - s.p < .34).forEach(s => gone(s)); }
      else if (how === 'bounce') { gone(x); for (const l of [-1, 0, 1]) if (l !== lane) { const y = first(l); if (y) { setTimeout(() => { gone(y); sound('steel', 0, .4); }, 160 * (l + 2)); } } }
      else if (how === 'back') { gone(x); const y = on.filter(s => !s.gone).sort((q, z) => z.p - q.p)[0]; if (y) setTimeout(() => { gone(y); sound('thud', 0, .5); }, 420); }
      else if (how === 'home') { gone(x, 'off'); gone(on.filter(s => !s.gone).sort((q, z) => z.p - q.p)[0], 'off'); }
      else if (how === 'splash') { on.filter(s => !s.gone).sort((q, z) => z.p - q.p).slice(0, 3).forEach(s => gone(s)); }
      else gone(x);
    }
    if (!box.isConnected || over) return; if (x || ['stay', 'fen', 'goose'].includes(how)) pop(words); if (me === n) n++; await pause(rkCalm() ? 60 : 260); if (box.isConnected && !over) load();
  }
  async function finish() {          // it had been up there since the party
    if (over) return; over = true; it.hidden = $('a-next').hidden = true; on.filter(x => !x.gone).forEach(x => gone(x, 'off')); say('There isn’t anything left.'); await until(1500); if (!box.isConnected) return; brand = comes(0, 'brand'); sound('fire', 0, .6); say('“IS THAT ALL OF IT?”'); const t0 = performance.now(), ms = rkCalm() ? 300 : 3600;
    while (box.isConnected) { const q = Math.min(1, (performance.now() - t0) / ms); brand.p = .16 + q * .6; put(brand.e, 0, brand.p, 620); if (q >= 1) break; await pause(16); } if (!box.isConnected) return; sound('wind', 0, .5); $('a-shade').classList.add('on'); say(''); await until(1500); if (!box.isConnected) return;
    const e = document.createElement('img'); e.alt = ''; e.src = picSrc('rks-anvil'); e.className = 'k-fling5'; $('a-in').append(e); put(e, 0, .78, 700); await e.animate([{translate: '-50% -160cqh'}, {translate: '-50% -100%'}], {duration: rkCalm() ? 30 : 260, easing: 'ease-in'}).finished.catch(() => {}); if (!box.isConnected) return; brand.e.remove(); sound('crash', 0, 1); sound('quake', .05, .8); shake(area, 2.4); navigator.vibrate?.([80, 40, 160]); $('a-shade').classList.remove('on'); await until(1000); if (!box.isConnected) return; pop('There it is'); say('It had been up there since the party.'); await until(2900); if (box.isConnected) { ck.stop(); done(by < 5); }
  }
  const X = e => xy(e); area.addEventListener('pointerdown', e => { e.preventDefault(); if (busy || over) return; from = X(e); area.setPointerCapture?.(e.pointerId); });
  area.addEventListener('pointermove', e => { if (!from || busy) return; const p = X(e); it.style.translate = `calc(-50% + ${(p[0] - from[0]) * .06}cqw) calc(-50% + ${Math.max(-300, p[1] - from[1]) * .04}cqh)`; });
  area.addEventListener('pointerup', e => { if (!from || busy || over) return; const p = X(e), up = from[1] - p[1], tap = Math.hypot(p[0] - from[0], up) < 40; it.style.translate = ''; let lane = null; if (tap && p[1] < 1400) lane = Math.max(-1, Math.min(1, Math.round((p[0] - 500) / (.56 * wide(Math.max(.03, (p[1] - 590) / 1100)))))); else if (up > 60) { const lean = (p[0] - from[0]) / up; lane = Math.abs(lean) < .16 ? 0 : Math.sign(lean); } from = null; if (lane !== null) go(lane); else if (n < 2) say('Flick it up the bridge, or tap the one that you want to hit.'); });
  const key = e => { const l = {ArrowLeft: -1, ArrowUp: 0, ArrowRight: 1}[e.key]; if (l !== undefined) { e.preventDefault(); go(l); } }; addEventListener('keydown', key);
  const ck = clock(d => {
    if (over) return; t += d;
    if (A) { if ((due5 -= d) <= 0) { due5 = Math.max(.55, 3 - t / 24) * rnd(.75, 1.25); comes(any([-1, 0, 1]), any(['son', 'son', 'spark'])).v *= 1 + Math.min(1, t / 100); } if (by >= 5) { over = true; it.hidden = $('a-next').hidden = true; say('They’re in.'); sound('ko', 0, .6); return setTimeout(() => { ck.stop(); if (box.isConnected) done(out); }, 1500); } }
    while (!A && next < COMES5.length && t >= COMES5[next][0]) { comes(COMES5[next][1], COMES5[next][2]); next++; more = 1.6; } if (next === COMES5.length && n < H.length - 1 && (more -= d) <= 0) { more = rnd(1.1, 1.8); comes(any([-1, 0, 1]), any(['son', 'son', 'spark'])); }          // they keep coming until there’s nothing left to throw
    if (vend && (vend.left -= d) <= 0) { vend.e.classList.add('k-off2'); setTimeout((e => () => e.remove())(vend.e), 600); vend = null; }
    for (const x of on) { if (x.gone) continue; x.t += d; const wall = vend && vend.lane === x.lane && x.p < vend.p + .03 && x.p > vend.p - .1, ahead = on.some(s => s !== x && !s.gone && s.lane === x.lane && s.p > x.p && s.p - x.p < .09); if (x.still > 0) x.still -= d; else if (!wall && !ahead) x.p += x.v * d; put(x.e, x.lane, x.p, x.w, `rotate:${(Math.sin(x.t * 8) * 3 * (x.still <= 0 && !wall)).toFixed(1)}deg`); if (x.p >= 1) { x.gone = 1; by++; x.e.classList.add('k-off2'); setTimeout((e => () => e.remove())(x.e), 400); show(); sound('fire', 0, .5); shake(area, .8); navigator.vibrate?.(50); pop(by === 4 ? 'That’s four of them' : 'One got by'); } }
    on = on.filter(x => !x.gone || x.e.isConnected); if (!A && next === COMES5.length && !on.some(x => !x.gone) && !busy) { if ((calm += d) > 1.6) finish(); } else calm = 0;
  });
  load(); show();
  return {state: () => ({n, by, out, busy, over, refused, left: H.length - n, how: H[n]?.[2], here: on.filter(x => !x.gone).map(x => [x.lane, +x.p.toFixed(2)])}), go, hold: ck.hold, late: () => { by = 5; if (!A) finish(); }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* Back to the door: nine taps. */
const STEPS5 = [['“It’s only a scratch,” he said.', .9], ['He asked me if the goose had got in.', 1.1], ['It had. I’d checked.', 1.3], ['He’d still got that shoe in his hand. It was a very small one.', 1.7], ['“Somebody’s going to want that,” he said.', 2], ['Old Age was sitting by the path. She’d been looking forward to him.', 2.5], ['She couldn’t look.', 3], ['I’d got hold of his arm by then.', 3.6], ['“Nearly,” he said.', 4.4]];
function steps(box, b, done) {
  let n = 0, busy = false, over = false, tries = 0;
  frame(box, b, `<div class="k-play k-last"><div class="k-world" id="p-box">${img('rk5pathup', 'k-back')}${over5(`${img('rks-elli', 'k-elli5', 'p-elli')}<div class="k-walkers5" id="p-us">${img('rks-thback', '', 'p-him')}${img('rks-shoe', 'k-shoe5')}${img('rks-lokback', 'k-me5', 'p-me')}</div>`)}<p class="k-line4" id="h-say" aria-live="polite"></p><i class="k-black" id="h-black"></i></div></div>`); box.classList.add('k-dim');
  const area = $('p-box'), us = $('p-us'), place = k => { const q = k / 9; us.style.left = 50 - q * 1.2 + '%'; us.style.top = (1500 - 560 * q ** .82) / 16.4 + '%'; us.style.width = 46 * (1 - q * .6) + '%'; };
  async function step() {
    if (busy || over) return; busy = true; if (n >= 9) { tries++; navigator.vibrate?.(8); await until(900); if (!box.isConnected || over) return; busy = false; if (tries >= 2) end(); return; }
    const [words, long] = STEPS5[n]; n++; $('p-him').src = picSrc(n % 2 ? 'rks-thback2' : 'rks-thback'); us.style.transitionDuration = (rkCalm() ? .1 : long) + 's'; place(n); us.classList.toggle('k-lean5', n >= 7); if (n === 7) us.classList.add('k-both5'); if (n === 6) $('p-elli').classList.add('on'); sound('thud', 0, .1); setTimeout(() => box.isConnected && lineIn('h-say', words), rkCalm() ? 0 : 200); await until(long * 1000 + 350); if (!box.isConnected || over) return; $('p-him').src = picSrc('rks-thback'); busy = false; if (n === 9) lineIn('h-say', '');
  }
  function end() { if (over) return; over = true; lineIn('h-say', ''); $('h-black').classList.add('on'); setTimeout(() => { box.classList.remove('k-dim'); if (box.isConnected) done(true); }, rkCalm() ? 600 : 2600); }
  area.addEventListener('pointerdown', e => { e.preventDefault(); step(); }); const key = e => { if (e.key === ' ' && e.target === document.body) { e.preventDefault(); if (!e.repeat) step(); } }; addEventListener('keydown', key);
  place(0); us.style.transitionDuration = '0s'; const hint = setTimeout(() => { if (box.isConnected && !n) lineIn('h-say', 'Tap to take a step.'); }, 1600), wait = setInterval(() => { if (!box.isConnected) return clearInterval(wait); if (n === 9 && !busy && !over && ++tries > 5) end(); }, 1600);
  return {state: () => ({n, busy, over, tries}), step, hold: () => {}, late: () => { n = 9; end(); }, stop: () => { over = true; clearTimeout(hint); clearInterval(wait); removeEventListener('keydown', key); quiet(); }};
}

/* Nobody: he asks, and it's got to fit with everything else you've said. Then somebody starts to cry. */
// {ask: what he says (or a list, by what you've told him), say: [[answer, what it means, what it needs]]}. no: what he says if it doesn't fit.
const ASKS5 = [
  {ask: () => 'IS THERE ANYBODY IN THERE?', say: [['Nobody.', {}], ['Nobody at all.', {}], ['Nobody. Why?', {}]]},
  {ask: () => 'WHAT IS IN THERE, THEN?', say: [['Coats. It’s a cupboard.', {in: 'coats'}], ['Stairs. They go down to the cellar.', {in: 'stairs'}], ['More tree. It’s a tree.', {in: 'tree'}]]},
  {ask: () => 'I CAN HEAR SOMETHING BREATHING.', say: [['They’re fur coats. Some of them aren’t quite dead.', {}, {in: 'coats'}], ['There’s a draft. It comes up from the cellar.', {}, {in: 'stairs'}], ['That’s the tree. They breathe in when you’re not looking.', {}, {in: 'tree'}]], no: s => ({coats: 'YOU SAID THAT IT WAS A CUPBOARD.', stairs: 'YOU SAID THAT THERE WERE STAIRS IN THERE.', tree: 'YOU SAID THAT IT WAS ONLY TREE.'})[s.in]},
  {ask: () => 'THERE ARE A LOT OF FOOTPRINTS GOING UP TO THAT DOOR.', say: [['They’re all mine. I kept forgetting my hat.', {feet: 'mine'}], ['Everybody went for a walk. They walked backward.', {feet: 'walk'}], ['It was a goose. It’s a very busy goose.', {feet: 'goose'}]]},
  {ask: () => 'SO WHO HAVE YOU SEEN TODAY?', say: [['Nobody. It’s only been me.', {}, {feet: 'mine'}], ['Everybody. You’ve just missed them.', {}, {feet: 'walk'}], ['Only the goose.', {}, {feet: 'goose'}]], no: s => ({mine: 'YOU SAID THAT THEY WERE ALL YOUR FEET.', walk: 'YOU SAID THAT EVERYBODY WENT FOR A WALK.', goose: 'YOU SAID THAT IT WAS A GOOSE.'})[s.feet]},
  {ask: () => 'WHY ARE YOU SITTING AGAINST THE DOOR?', say: [['It won’t stay shut.', {door: 'shut'}], ['It won’t open.', {door: 'open'}], ['I’m only having a sit down.', {door: 'sit'}]]},
  {ask: () => 'AND WHAT IS THE HAMMER FOR?', say: [['I’m going to nail it up.', {}, {door: 'shut'}], ['I’ve been trying to knock it down.', {}, {door: 'open'}], ['It was here when I got here. It’s in my way.', {}, {door: 'sit'}]], no: s => ({shut: 'YOU SAID THAT IT WOULDN’T STAY SHUT.', open: 'YOU SAID THAT IT WOULDN’T OPEN.', sit: 'YOU SAID THAT YOU WERE HAVING A SIT DOWN.'})[s.door]},
  {ask: s => ({coats: 'IT’S A VERY BIG CUPBOARD.', stairs: 'I LIKE A CELLAR.', tree: 'IT’S A NICE TREE.'})[s.in] + ' CAN I HAVE A LOOK?', say: [['There’s a moth in there. You’d frighten it.', {}, {in: 'coats'}], ['Mind the third step. It’s rotten.', {}, {in: 'stairs'}], ['There’s nothing to see. It’s wood all the way through.', {}, {in: 'tree'}]], no: s => ({coats: 'IN A CUPBOARD?', stairs: 'IN A CELLAR?', tree: 'IN A TREE?'})[s.in]},
  {ask: () => 'SO YOU’RE ALL BY YOURSELF?', say: [['Yes.', {}]]},
];
const NOISES5 = [['Ahem.', 'groan'], ['ACHOO!', 'gas'], ['La la la.', 'siren'], ['Moo.', 'croak'], ['HONK.', 'airhorn'], ['Ow! My foot.', 'thud'], ['Creeeak.', 'groan'], ['Waaaah. I’m very sad.', 'wind'], ['Hiccup.', 'tink']], CRIES5 = [2.2, 4.6, 6.8, 8.4, 9.6, 11.8, 13.2, 14.3];
function nobody(box, b, done) {
  const A = b.game?.arcade, CR = A ? [] : CRIES5; let n = -1, caught = 0, busy = true, over = false, step = 'asks', t = 0, i = 0, covered = 0, missed = 0, shown = -1; const said = {};
  if (A) for (let k = 0, at = 2.4; k < 600; k++) { CR.push(at); at += Math.max(.62, 2.4 * .965 ** k) * rnd(.72, 1.3); }
  const hearts = () => { if (A) $('toy-say').textContent = `${covered} ` + '♥'.repeat(Math.max(0, 3 - missed)); };
  frame(box, b, `<div class="k-play"><div class="k-world k-surt5" id="w-box">${img('rk5surtup', 'k-back')}${img('rks-surtlook', 'k-big5', 'w-him')}${img('rks-lokisit2', 'k-sit2', 'w-me')}<p class="k-asks" id="w-says" aria-live="polite" hidden></p><b class="k-wah k-wah5" id="w-wah" hidden>waah</b><i class="k-ring5" id="w-ring" hidden></i><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot k-pick4"><p id="f-say" role="status"></p><div class="k-three5" id="n-in"></div></footer>`);
  const him = (x, f) => { $('w-says').textContent = x; $('w-says').hidden = !x; if (f) $('w-him').src = picSrc('rks-surt' + f); }, fits = o => !o[2] || Object.entries(o[2]).every(([k, x]) => said[k] === x);
  function ask() {
    n++; if (n >= ASKS5.length) return cry(); const A = ASKS5[n]; him(A.ask(said), n === 8 ? 'sad' : 'look'); say(n ? '' : 'He’s asking you.'); const l = A.no || n === 1 || n === 3 || n === 5 ? jumble(A.say) : A.say; $('toy-say').textContent = caught ? `Caught ${caught}` : '';
    $('n-in').innerHTML = l.map((_, q) => `<button class="k-name4" id="wa-${q}">${l[q][0]}</button>`).join(''); l.forEach((o, q) => { const e = $('wa-' + q); e.dataset.ok = +fits(o); e.addEventListener('click', () => answer(o, e)); }); busy = false;
  }
  async function answer(o, e) {
    if (busy || over) return; busy = true;
    if (!fits(o)) { caught++; e.disabled = true; e.classList.add('k-no5'); sound('ko', 0, .4); nod($('w-him')); navigator.vibrate?.(40); him(ASKS5[n].no(said), 'hm'); say('He’s caught you. Try again.'); $('toy-say').textContent = `Caught ${caught}`; await until(1900); if (!box.isConnected || over) return; him(ASKS5[n].ask(said), 'look'); busy = false; return; }
    Object.assign(said, o[1]); sound('tink', 0, .2); [...$('n-in').children].forEach(x => { x.disabled = true; x.classList.toggle('k-right', x === e); }); if (n === 8) { say('He looked at you for a while.'); him('OH.', 'sad'); await until(2600); } else { him(any(['OH.', 'I SEE.', 'RIGHT.', 'FAIR ENOUGH.', 'AH.']), 'look'); await until(1000); } if (box.isConnected && !over) ask();
  }
  async function cry() { step = 'wait'; if (!A) { him('ALL RIGHT. I’D BETTER GET ON, THEN.', 'look'); $('n-in').innerHTML = ''; say(''); await until(2300); if (!box.isConnected || over) return; him('', 'hm'); $('w-wah').hidden = false; sound('lull', 0, .2); await until(1300); if (!box.isConnected || over) return; $('w-wah').hidden = true; } him('WHAT WAS THAT?', 'hm'); say('Somebody’s only just been born in there. Every time it cries, make a noise.'); hearts(); $('n-in').innerHTML = '<button class="go" id="wn-go">Make a noise</button>'; $('wn-go').addEventListener('pointerdown', e => { e.preventDefault(); noise(); }); $('wn-go').addEventListener('click', e => { if (!e.detail) noise(); }); await until(2600); if (!box.isConnected || over) return; him(''); step = 'cry'; t = 0; }
  function noise() { if (over || !['cry', 'wait'].includes(step)) return; const [x, s] = NOISES5[(covered + missed) % NOISES5.length]; const c = CR[i]; sound(s, 0, .5); $('w-me').animate([{scale: 1}, {scale: 1.06}, {scale: 1}], {duration: 220}); if (step !== 'cry') return pop(x); if (c !== undefined && Math.abs(t - c) < .42) { covered++; i++; hearts(); pop(x); $('w-wah').hidden = true; $('w-ring').hidden = true; navigator.vibrate?.(14); } else { him(any(['BLESS YOU.', 'PARDON?', 'ARE YOU ALL RIGHT?']), 'hm'); setTimeout(() => box.isConnected && step === 'cry' && him('', 'look'), 900); } }
  const ck = clock(d => {
    if (over || step !== 'cry') return; t += d; const c = CR[i]; if (c === undefined) return end(); const ring = $('w-ring'); ring.hidden = t < c - 1; ring.style.scale = Math.max(1, 1 + (c - t) * 1.7).toFixed(2); $('w-wah').hidden = t < c - .1; if (t >= c - .1 && shown !== i) { shown = i; sound('flap', 0, .2); }
    if (t > c + .42) { missed++; i++; hearts(); if (A && missed >= 3) return end(); ring.hidden = true; him(any(['WHAT WAS THAT?', 'DID YOU SAY SOMETHING?', 'WHO WAS THAT?']), 'hm'); say('“Me,” you said. “It was me.”'); setTimeout(() => { if (box.isConnected && step === 'cry') { him('', 'look'); $('w-wah').hidden = true; } }, 1000); }
  });
  async function end() { step = 'end'; if (A) { over = true; ck.stop(); $('w-ring').hidden = true; him('THERE IS SOMEBODY IN THERE.', 'hm'); sound('ko', 0, .5); await until(1700); if (box.isConnected) done(covered); return; } $('n-in').innerHTML = ''; $('w-wah').hidden = $('w-ring').hidden = true; say(''); him('YOU’VE GOT A TERRIBLE COLD.', 'sad'); await until(2500); if (!box.isConnected || over) return; him('MIND YOUR FEET.', 'look'); await until(2500); over = true; ck.stop(); if (box.isConnected) done(caught < 3); }
  A ? cry() : ask();
  return {state: () => ({n, busy, step, caught, t, i, covered, missed, over, soon: CR[i] !== undefined ? CR[i] - t : null, said}), noise, hold: ck.hold, late: () => { caught = missed = 3; end(); }, stop: () => { over = true; ck.stop(); quiet(); }};
}
return {beam, stick, marks, door, ammo, steps, nobody};
})());


/* ---- The minigames in what he left out. Written like toys2.js: name(box, beat, done), and with b.game.arcade it's the mead hall's version. ---- */
Object.assign(RK_TOYS, (() => {
const {rnd, any, jumble, frame, clock} = RK;
const img = (n, cls = '', id = '', at = '') => `<img class="${cls}"${id && ` id="${id}"`}${at && ` style="${at}"`} src="${picSrc(n)}" alt="" draggable="false">`;
const say = x => { const e = $('f-say'); if (e) e.textContent = x; }, pop = x => { const e = $('f-pop'); if (!e) return; e.textContent = x; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
const shake = (e, n = 1) => rkCalm() || e.animate([{translate: '0 0'}, {translate: `${-9 * n}px ${7 * n}px`}, {translate: `${8 * n}px ${-6 * n}px`}, {translate: `${-4 * n}px ${3 * n}px`}, {translate: '0 0'}], {duration: 380});
const xy = e => { const q = $('v-in').getBoundingClientRect(); return [(e.clientX - q.left) / q.width * 1000, (e.clientY - q.top) / q.height * 1640]; }, put = (e, x, y) => { e.style.left = x / 10 + '%'; e.style.top = y / 16.4 + '%'; };          // the picture's 1000 across and 1640 down, wherever its edges have gone
const field = (box, b, pic, inner, foot = '') => { frame(box, b, `<div class="k-play"><div class="k-world k-six6" id="x-box">${img(pic, 'k-back', 'x-bg')}<div class="k-over5" id="v-in">${inner}</div><p class="k-pop" id="f-pop" aria-live="polite"></p></div></div><footer class="k-foot"><p id="f-say" role="status"></p>${foot}</footer>`); return $('x-box'); };
const hearts = (n, x) => { $('toy-say').textContent = `${x} ` + '♥'.repeat(Math.max(0, n)); };

/* Only a bit: wherever the scissors go, that's where her hair ends now. */
const CUTS6 = [1290, 1110, 950, 810, 690], L6 = 262, R6 = 738, N6 = 24, AFTER6 = ['It’s lower on that side now.', 'Now it’s lower on the other side.', 'Nearly.', 'If you stand over here, it’s level.', 'There. That’s level.'];
function trim(box, b, done) {
  const A = b.game?.arcade; let n = 0, t = 0, pts = 0, cut = null, held = false, busy = false, over = false, at = [250, 1290], edge = Array(N6 + 1).fill(1480);
  const strand = i => { const x = L6 + 10 + i * 28.6, k = (i * 37) % 11 - 5; return `M${500 + (x - 500) * .52} 380Q${500 + (x - 500) * .9} 520 ${x + k} 680T${x - k * 2} 1100T${x + k} 1640`; };
  const area = field(box, b, 'rk6trimup', `<svg class="k-hair6" viewBox="0 0 1000 1640" aria-hidden="true"><defs><linearGradient id="h6g" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#a9761f"/><stop offset=".22" stop-color="#e2b44c"/><stop offset=".5" stop-color="#f6d885"/><stop offset=".78" stop-color="#dba83e"/><stop offset="1" stop-color="#8f6118"/></linearGradient><clipPath id="h6c"><path id="t-clip"/></clipPath></defs><g id="t-hang"><path id="t-hair" fill="url(#h6g)"/><g clip-path="url(#h6c)" fill="none" stroke-linecap="round">${Array.from({length: 17}, (_, i) => `<path d="${strand(i)}" stroke="${i % 3 ? '#a87322' : '#ffeaa8'}" stroke-width="${i % 3 ? 5 : 4}" opacity=".6"/>`).join('')}</g></g><g id="t-fell"></g><path id="t-dots"/><path id="t-line"/></svg>${img('rks-sciss', 'k-sciss6', 't-sc')}`);
  const xs = i => L6 + (R6 - L6) * i / N6, dots = i => CUTS6[Math.min(n, 4)] + (9 + n * 5) * Math.sin(t * 1.35) + (12 + n * 11) * (i / N6 - .5) * Math.sin(t * .83 + n);
  const shape = l => `M${500 - 128} 380Q${L6 + 10} 480 ${L6} 660L${L6} ${l[0].toFixed(1)}${l.map((y, i) => `L${xs(i).toFixed(1)} ${y.toFixed(1)}`).join('')}L${R6} 660Q${R6 - 10} 480 ${500 + 128} 380Z`, hair = () => { const d = shape(edge); $('t-hair').setAttribute('d', d); $('t-clip').setAttribute('d', d); }, show = () => { $('toy-say').textContent = A ? pts.toLocaleString('en-US') : `${5 - n} left`; };
  function finish() {
    const l = cut.l; let last = l.find(Boolean); for (let i = 0; i <= N6; i++) last = l[i] ??= [...last]; const off = Math.sqrt(l.reduce((s, q) => s + q[1] ** 2, 0) / l.length), now = l.map(q => Math.min(q[0], 1470)), got = Math.max(0, Math.round(1000 - off * 24));
    const g = document.createElementNS('http://www.w3.org/2000/svg', 'path'); g.setAttribute('d', `M${now.map((y, i) => `${xs(i).toFixed(1)} ${y.toFixed(1)}`).join('L')}L${edge.map((y, i) => `${xs(i).toFixed(1)} ${Math.max(y, now[i]).toFixed(1)}`).reverse().join('L')}Z`); g.setAttribute('fill', 'url(#h6g)'); $('t-fell').append(g); if (!rkCalm()) g.animate([{transform: 'none', opacity: 1}, {transform: 'translate(20px,520px) rotate(5deg)', opacity: 0}], {duration: 900, easing: 'cubic-bezier(.5,0,.9,.6)'}); setTimeout(() => g.remove(), 880);
    edge = now; cut = null; busy = true; pts += got; hair(); $('t-line').setAttribute('d', ''); sound('snap', 0, .5); sound('scribble', .05, .3); navigator.vibrate?.(24); pop(off < 7 ? 'Perfect' : off < 14 ? 'Nice and straight' : off < 26 ? 'Nearly' : off < 45 ? 'Oh' : 'Oh dear'); say(A ? `${got} for that one.` : AFTER6[n]); n++; show();
    if (n > 4) { over = true; return setTimeout(() => { ck.stop(); if (box.isConnected) done(A ? pts : true); }, 1900); }
    setTimeout(() => { busy = false; if (box.isConnected && !A && n === 4) say('One more. Only a bit.'); }, 900);
  }
  // From one side of her to the other, whichever side you start from.
  function go([x, y]) {
    at = [x, y - 84]; if (over || busy || !held) return; const sx = at[0], sy = Math.min(at[1], edge[Math.max(0, Math.min(N6, Math.round((sx - L6) / (R6 - L6) * N6)))]);
    if (!cut) { if (sx < L6 + 26) cut = {d: 1, l: [], i: -1}; else if (sx > R6 - 26) cut = {d: -1, l: [], i: N6 + 1}; else { say('Start from one side of her.'); return; } }
    const i = Math.round((sx - L6) / (R6 - L6) * N6); while (cut.d > 0 ? cut.i < Math.min(i, N6) : cut.i > Math.max(i, 0)) { cut.i += cut.d; cut.l[cut.i] = [sy, sy - dots(cut.i)]; if (cut.i % 5 === 0) sound('snap', 0, .12); }
    $('t-line').setAttribute('d', cut.l.map((q, k) => q && `${xs(k).toFixed(0)} ${q[0].toFixed(0)}`).filter(Boolean).map((q, k) => (k ? 'L' : 'M') + q).join('')); if (cut.d > 0 ? cut.i >= N6 : cut.i <= 0) finish();
  }
  area.addEventListener('pointerdown', e => { e.preventDefault(); area.setPointerCapture?.(e.pointerId); held = true; go(xy(e)); }); area.addEventListener('pointermove', e => { if (held) go(xy(e)); }); for (const k of ['pointerup', 'pointercancel']) area.addEventListener(k, () => { held = false; });
  const auto = (off = 0) => { if (over || busy) return; held = true; cut = null; for (let x = L6 - 10; x <= R6 + 10 && !busy && !over; x += 12) go([x, dots((x - L6) / (R6 - L6) * N6) + 84 + off * (x - 500) / 240]); held = false; }, key = e => { if (e.key === ' ' && e.target === document.body) { e.preventDefault(); auto(20); } }; addEventListener('keydown', key);
  const ck = clock(d => { t += d; $('t-hang').setAttribute('transform', `translate(500 380) skewX(${(Math.sin(t * .9) * .9).toFixed(2)}) translate(-500 -380)`); put($('t-sc'), ...at); $('t-sc').classList.toggle('on', held); $('t-sc').classList.toggle('k-turn6', cut ? cut.d < 0 : at[0] > 500); $('t-dots').setAttribute('d', over || busy ? '' : `M${Array.from({length: 13}, (_, i) => `${(L6 - 30 + (R6 - L6 + 60) * i / 12).toFixed(0)} ${dots(i * 2).toFixed(1)}`).join('L')}`); });
  hair(); show(); say('Slide the scissors along the dots, from one side to the other.');
  return {state: () => ({n, pts, over, busy, dots: [dots(0), dots(N6)]}), cut: auto, hold: ck.hold, late: () => { while (!over) { busy = false; auto(60); } }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* Six jars: one word, a few seconds, and something that doesn't exist any more. */
const RUDE6 = ['Pigeon', 'Chicken', 'Soup', 'Egg-face', 'Somebody’s lunch', 'Half a duck', 'Feather duster', 'Pie', 'Old hat'], POLITE6 = ['Good morning', 'Lovely wings', 'After you', 'What a nice nest', 'How’s your mother?', 'Excuse me', 'Is this seat taken?', 'I like your song', 'Nice weather'];
const SIX6 = [['cat', 'CATCH', 5.6, 'rk6mcat', 'The noise that a cat makes'], ['beard', 'SHAVE', 5, 'rk6mbeard', 'A lady’s beard'], ['root', 'PULL', 5, 'rk6mroot', 'The roots of a mountain'], ['bear', 'WAIT', 6, 'rk6mbear', 'The nerves of a bear'], ['fish', 'POP', 5.4, 'rk6mfish', 'The breath of a fish'], ['bird', 'BE RUDE', 4.6, 'rk6mbird', 'The spit of a bird']];
function six(box, b, done) {
  const A = b.game?.arcade; let n = -1, got = 0, lives = 3, k = 0, left = 0, T = 1, on = false, over = false, G = null, was = -1;
  const area = field(box, b, 'rk6mcat', `<div id="i-in"></div>`, `<div class="k-jars6" id="i-jars">${A ? '' : SIX6.map(() => '<i></i>').join('')}</div>`); area.insertAdjacentHTML('beforeend', '<b class="k-order6" id="i-word" aria-live="assertive"></b>'); area.insertAdjacentHTML('afterbegin', '<div class="k-gbar" id="g-bar"><i id="g-left"></i></div>');
  const inn = $('i-in'), add = (h, x, y) => { inn.insertAdjacentHTML('beforeend', h); const e = inn.lastElementChild; if (x != null) put(e, x, y); return e; }, quick = () => Math.max(.42, .955 ** got), show = () => A ? hearts(lives, got) : $('toy-say').textContent = `${got} of 6`;
  // each of them: what's there, what it does as time goes by, and what a finger does to it
  const MAKE = {
    cat() { const c = add(img('rks-catw', 'k-cat6')), pats = []; let x = 1080, next = .3, side = 0, n = 0; return {tick(d) { x -= 1240 * d / T; put(c, x, 1150 + Math.sin(x / 26) * 5); if ((next -= d) <= 0 && x > 120 && x < 960) { next = T / 9; side = 1 - side; const e = add('<b class="k-pat6">pat</b>', x + (side ? 90 : -60), 1210), p = {e, x: x + (side ? 90 : -60), y: 1210, age: 0}; pats.push(p); sound('tink', 0, .1); } for (const p of pats) { p.age += d; p.y -= 150 * d; put(p.e, p.x, p.y); if (p.age > 1.7) p.e.remove(); } if (x < -100 && n < 3) lose(); }, tap(x, y) { const p = pats.find(p => p.e.isConnected && Math.hypot(p.x - x, p.y - y) < 120); if (!p) return; p.e.remove(); sound('snap', 0, .4); if (++n === 3) win(); }, bot: () => pats.find(p => p.e.isConnected)}; },
    beard() { const e = add(img('rks-beard', 'k-beard6')); let p = 0; return {tick() {}, drag(dx, dy) { p += Math.hypot(dx, dy) / 3300; e.style.clipPath = `inset(0 0 ${Math.min(100, p * 100)}% 0)`; if (Math.random() < .3) sound('scribble', 0, .14); if (p >= 1) win(); }}; },
    root() { const e = add(`<div class="k-mount6">${img('rks-mount')}</div>`).firstChild; let p = 0; const set = () => { e.style.translate = `-50% ${-p * 29}%`; }; set(); return {tick(d) { p = Math.max(0, p - d * .1); set(); }, drag(dx, dy) { if (dy >= 0) return; p += -dy / 2100; set(); if (Math.random() < .2) sound('rock', 0, .14); if (p >= 1) { e.style.transition = 'translate .45s cubic-bezier(.2,1.4,.5,1)'; e.style.translate = '-50% -52%'; win(); } }}; },
    bear() { const e = add(img('rks-bearw', 'k-bear6')), at = T * rnd(.36, .74); let t = 0, roar = false; return {tick(d) { t += d; if (!roar) { const q = t / at; e.style.scale = .34 + .66 * q; e.style.rotate = Math.sin(t * 7) * 2 + 'deg'; if (t >= at) { roar = true; e.src = picSrc('rks-bearr'); e.style.scale = 1.16; e.style.rotate = ''; word('NOW'); sound('roar', 0, .7); shake(area, .8); t = 0; } } else if (t > .95 * Math.max(.6, quick())) lose('It got nervous first'); }, tap() { roar ? win() : lose('Too soon'); }, late: true, bot: () => roar}; },
    fish() { const f = add(img('rks-fish6', 'k-fish6')), l = []; let next = .15, n = 0, t = 0; return {tick(d) { t += d; put(f, 500 + Math.sin(t * .9) * 130, 1290 + Math.sin(t * 2) * 12); if ((next -= d) <= 0) { next = T / 8.5; const x = 500 + Math.sin(t * .9) * 130 + rnd(-40, 90), r = rnd(46, 82); l.push({x, y: 1180, r, s: rnd(-60, 60), e: add(`<i class="k-bub6" style="width:${r / 5}%"></i>`, x, 1180)}); } for (const q of l) { q.y -= (300 + (82 - q.r) * 3) * d / Math.max(.55, quick()); q.x += q.s * d; put(q.e, q.x, q.y); if (q.y < 120) q.e.remove(); } }, tap(x, y) { const q = l.find(q => q.e.isConnected && Math.hypot(q.x - x, q.y - y) < q.r + 40); if (!q) return; q.e.remove(); sound('tink', 0, .5); if (++n === 4) win(); }, bot: () => l.find(q => q.e.isConnected)}; },
    bird() { const e = add(img('rks-birdc', 'k-bird6')), l = jumble([[any(RUDE6), 1], ...jumble(POLITE6).slice(0, 2).map(x => [x, 0])]), w = add(`<div class="k-says6">${l.map(([x, r], i) => `<button id="by-${i}" data-r="${r}">${x}</button>`).join('')}</div>`); w.addEventListener('click', q => { const x = q.target.closest('button'); if (!x || !on) return; if (+x.dataset.r) { e.src = picSrc('rks-birds'); sound('croak', 0, .7); win('Ptoo'); } else lose('It said thank you'); }); return {tick() {}, bot: () => l.findIndex(x => x[1])}; },
  };
  const word = x => { const e = $('i-word'); e.textContent = x; e.classList.remove('on'); void e.offsetWidth; e.classList.add('on'); };
  function next() {
    if (!box.isConnected || over) return; if (A) { do k = Math.floor(Math.random() * 6); while (k === was); was = k; } else { if (got > 5) { over = true; ck.stop(); say('That’s all six.'); return setTimeout(() => box.isConnected && done(true), 1500); } k = got; }
    n++; const [id, order, secs, pic, what] = SIX6[k]; inn.innerHTML = ''; $('x-bg').src = picSrc(pic); T = left = secs * (A ? quick() : 1); G = MAKE[id](); word(order); say(A ? '' : what + '.'); sound('cutin', 0, .35); show(); on = false; setTimeout(() => { on = true; }, rkCalm() ? 200 : A ? 520 * Math.max(.6, quick()) : 800);
  }
  function win(x = 'Got it') { if (!on) return; on = false; got++; if (!A) $('i-jars').children[k].className = 'on'; sound('assemble', 0, .45); navigator.vibrate?.(24); pop(x); show(); setTimeout(next, A ? 620 : 1300); }
  function lose(x = 'It got away') { if (!on) return; on = false; lives--; sound('ko', 0, .35); shake(area, .7); pop(x); show(); if (A && !lives) { over = true; ck.stop(); return setTimeout(() => box.isConnected && done(got), 1600); } setTimeout(next, A ? 900 : 1500); }
  let last = null; area.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; e.preventDefault(); last = xy(e); if (on) G.tap?.(...last); }); area.addEventListener('pointermove', e => { if (!last) return; const p = xy(e); if (on) G.drag?.(p[0] - last[0], p[1] - last[1]); last = p; }); for (const q of ['pointerup', 'pointercancel']) addEventListener(q, let6); function let6() { last = null; }
  const key = e => { if (e.key !== ' ' && e.key !== 'ArrowUp' || e.target !== document.body || !on) return; e.preventDefault(); const q = G.bot?.(); G.drag ? G.drag(60, -260) : q && typeof q === 'object' ? G.tap(q.x, q.y) : k === 3 && G.tap(); }; addEventListener('keydown', key);
  const ck = clock(d => { if (over || !G) return; if (!on) return; left -= d; $('g-left').style.transform = `scaleX(${Math.max(0, left / T)})`; $('g-bar').classList.toggle('late', left < 1.2); G.tick(d); if (left <= 0 && on && !G.late) lose(); });
  next();
  return {state: () => ({n, got, lives, over, on, what: SIX6[k][0], bot: on ? (q => q && q.e ? [q.x, q.y] : q)(G.bot?.()) : null}), tap: (x, y) => on && G.tap?.(x, y), drag: (x, y) => on && G.drag?.(x, y), hold: ck.hold, late: () => { lives = 1; on = true; lose(); }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); for (const q of ['pointerup', 'pointercancel']) removeEventListener(q, let6); quiet(); }};
}

/* Improve it: straight up a very tall tree, on whichever side of it hasn't got a branch. */
function squirrel(box, b, done) {
  const A = b.game?.arcade, Y = 1190; let side = -1, h = 0, t = 0, hits = 0, sore = 0, over = false, gap = 200, l = [], last = -1, id = 0;
  const area = field(box, b, 'rk6trunkup', `<div class="k-bark6" id="q-bark">${img('rks-bark')}${img('rks-bark', 'k-flip6')}${img('rks-bark')}${img('rks-bark', 'k-flip6')}</div><div id="q-in"></div><div class="k-squir6" id="q-me">${img('rks-squir')}${img('rks-squirh', 'k-ow6')}</div>`);
  const me = $('q-me'), speed = () => A ? Math.min(1750, 640 + h * 1.5) : 760 + Math.min(260, t * 12), show = () => { A ? hearts(3 - hits, `${Math.floor(h)} ft`) : $('toy-say').textContent = `${Math.max(0, 40 - Math.floor(h / 8.5))} miles to go`; }, set = () => { me.style.left = 50 + side * 27 + '%'; me.classList.toggle('k-left6', side < 0); };
  function to(s) { if (over || s === side) return; side = s; set(); sound('flap', 0, .14); }
  function spawn() {          // nearly always it's the side that he's on
    const s = Math.random() < .62 ? side : -side, own = h > 130 && Math.random() < .2, e = document.createElement('div'); e.className = 'k-bough6' + (s < 0 ? ' k-left6' : ''); e.innerHTML = img(any(['rks-branch', 'rks-branch2'])) + (own ? img('rks-owl', 'k-owl6') : ''); $('q-in').append(e); l.push({e, s, y: -130, own, id: id++});
    if (A && Math.random() < .3) { const q = document.createElement('div'); q.className = 'k-nut6' + (s > 0 ? ' k-left6' : ''); q.innerHTML = img('rks-nut'); $('q-in').append(q); l.push({e: q, s: -s, y: -130, nut: 1}); }
    gap = rnd(330, 470) + speed() * (A ? .1 : .16); last = s;
  }
  function hit() { sore = 1.1; hits++; sound('ko', 0, .5); shake(area, 1); navigator.vibrate?.(60); me.classList.add('k-hurt6'); setTimeout(() => me.classList.remove('k-hurt6'), 1000); pop(any(['Ow', 'Branch', 'My nose', 'That one’s new'])); if (!A) h = Math.max(0, h - 26); if (A && hits > 2) { over = true; ck.stop(); setTimeout(() => box.isConnected && done(Math.floor(h)), 1500); } show(); }
  area.addEventListener('pointerdown', e => { e.preventDefault(); to(xy(e)[0] < 500 ? -1 : 1); }); const key = e => { if (e.key === 'ArrowLeft') to(-1); else if (e.key === 'ArrowRight') to(1); }; addEventListener('keydown', key);
  const ck = clock(d => {
    if (over) return; t += d; sore -= d; const v = speed() * (sore > .7 ? .3 : 1); h += v * d / 88; $('q-bark').style.translate = `-50% ${(h * 88 % 1640 / 32.8).toFixed(2)}%`; if ((gap -= v * d) <= 0) spawn();
    for (const q of l) { q.y += v * d; q.e.style.top = q.y / 16.4 + '%'; if (q.own && q.y > 420 && !q.gone) { q.gone = 1; if (Math.random() < .6) { q.s = -q.s; q.e.classList.toggle('k-left6'); sound('flap', 0, .4); } } if (!q.done && Math.abs(q.y - Y) < (q.nut ? 90 : 74) && q.s === side) { if (q.nut) { q.done = 1; q.e.remove(); h += 12; sound('assemble', 0, .3); pop('+12'); } else if (sore <= 0) { q.done = 1; hit(); if (over) return; } } if (q.y > 1760) { q.e.remove(); q.done = q.out = 1; } } l = l.filter(q => !q.out); show();
    if (!A && h >= 340) { over = true; ck.stop(); sound('assemble', 0, .5); pop('The top!'); setTimeout(() => box.isConnected && done(true), 1500); }
  });
  set(); show(); say('Tap the left or the right to go round the tree.');
  return {state: () => ({side, h, hits, over, near: l.filter(q => !q.nut && q.y < Y + 60).sort((a, b) => b.y - a.y).slice(0, 2).map(q => [q.s, q.y, !!q.own])}), to, hold: ck.hold, late: () => { h = A ? h : 400; hits = 9; if (A) hit(); }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* This way: he's behind you. He's got to stay behind you, and he's got to stay interested. */
function mare(box, b, done) {
  const A = b.game?.arcade; let u = 420, w = 420, want = 420, turnIn = 1.4, g = 400, D = 0, fields = 0, held = false, over = false, t = 0, wait = 0, told = '';
  const area = field(box, b, 'rk6fieldsup', `<div class="k-turf6" id="m-turf" style="background-image:url(${picSrc('rks-turf')})"></div><div id="m-in"></div><div class="k-horse6 k-stal6" id="m-him">${img('rks-stal')}${img('rks-stal2')}<b id="m-hm"></b></div><div class="k-horse6" id="m-me">${img('rks-mare')}${img('rks-mare2')}</div>`), FAR = 1700, X = 720, hedges = [];
  const show = () => { $('toy-say').textContent = A ? `${fields} field${fields === 1 ? '' : 's'}` : `${Math.max(0, 9 - fields)} to go`; }, hedge = at => { const e = document.createElement('div'); e.className = 'k-hedge6'; e.innerHTML = img('rks-hedge'); $('m-in').append(e); hedges.push({e, at}); }, tell = x => { if (x !== told) say(told = x); };
  const start = () => { g = 400; u = w = want = 420; turnIn = 1.6; wait = 0; };
  function miss(x, y) { sound('ko', 0, .4); pop(x); if (A) { over = true; ck.stop(); say(y); return setTimeout(() => box.isConnected && done(fields), 1700); } say(y); wait = 1.7; held = false; }
  area.addEventListener('pointerdown', e => { e.preventDefault(); held = true; }); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, off); function off() { held = false; } const key = e => { if (e.key === ' ' && e.target === document.body) { e.preventDefault(); held = e.type === 'keydown'; } }; addEventListener('keydown', key); addEventListener('keyup', key);
  const leap = (e, x) => { const q = hedges.find(h => Math.abs(h.x - x) < 130); e.style.bottom = q ? 24.5 + 9 * (1 - ((q.x - x) / 130) ** 2) + '%' : ''; };
  const ck = clock(d => {
    if (over) return; if (wait > 0) { if ((wait -= d) <= 0) start(); return; } t += d; u = Math.max(200, Math.min(900 + fields * (A ? 12 : 0), u + (held ? 720 : -640) * d)); const hard = A ? Math.min(1, fields / 16) : fields / 14;
    if ((turnIn -= d) <= 0) { turnIn = rnd(1.5, 2.8) - hard * .8; want = any([rnd(280, 420), rnd(480, 620), rnd(600, 740 + hard * 130)]); } w += Math.max(-1, Math.min(1, (want - w) / 40)) * (320 + hard * 420) * d; g += (u - w) * .62 * d; D += u * d;
    $('m-turf').style.backgroundPositionX = `calc(var(--u) * ${(-D * .62 % 1400).toFixed(0)})`; if (!hedges.length || hedges.at(-1).at < D + 1200) hedge((hedges.at(-1)?.at ?? 0) + FAR);
    for (const h of [...hedges]) { h.x = X + (h.at - D) * .62; h.e.style.left = h.x / 10 + '%'; if (h.at < D && !h.done) { h.done = 1; fields++; sound('flap', 0, .3); show(); if (!A && fields >= 9) { over = true; ck.stop(); pop('That’s far enough'); return setTimeout(() => box.isConnected && done(true), 1700); } } if (h.x < -300) { h.e.remove(); hedges.splice(hedges.indexOf(h), 1); } }
    const him = $('m-him'), me = $('m-me'), beat = Math.floor(D / 62) % 2; him.style.left = (X - g) / 10 + '%'; me.style.left = X / 10 + '%'; me.classList.toggle('k-two6', !!beat); him.classList.toggle('k-two6', Math.floor((D - g) / 58) % 2 > 0); leap(me, X); leap(him, X - g);
    const bored = g > 560, close = g < 240; $('m-hm').textContent = bored ? '?' : close ? '!' : '♥'; him.classList.toggle('k-bored6', bored); him.classList.toggle('k-close6', close); tell(bored ? 'He’s losing interest. Slow down.' : close ? 'He’s right behind you. Run.' : 'Hold to run. Let go to slow down.');
    if (g > 690) miss('He’s gone home', A ? 'You got too far in front.' : 'You got too far in front. Go back and get him.'); else if (g < 150) miss('He’s caught you', A ? 'You weren’t quick enough.' : 'Off you go again. Quicker.');
  });
  start(); show();
  return {state: () => ({u, w, g, fields, over, held}), run: x => { held = x; }, hold: ck.hold, late: () => { if (A) miss('He’s gone home', ''); else { fields = 8; D = hedges.at(-1)?.at - 20 || D; g = 400; } }, stop: () => { over = true; ck.stop(); for (const k of ['pointerup', 'pointercancel']) removeEventListener(k, off); removeEventListener('keydown', key); removeEventListener('keyup', key); quiet(); }};
}

/* A very small troll: tell his arms now, and they'll do it in a second. */
const HM6 = ['Hm?', 'What?', 'Eh?', 'Who?', 'Now?', 'Right.', 'Hold on.'];
function old(box, b, done) {
  const A = b.game?.arcade, LAG = 1, AT = 640; let n = 0, lives = 3, x = 1130, v = 200, stop = 0, stopAt = 0, swing = 0, rest = 0, wait = .8, flew = 0, over = false, t = 0;
  const area = field(box, b, 'rk6gateup', `<i class="k-ring6" style="left:${AT / 10}%;top:77%"></i><div class="k-oldt6" id="o-him">${img('rks-oldt')}${img('rks-oldt2')}<b id="o-hm"></b></div><div class="k-tiny6" id="o-it">${img('rks-tiny')}${img('rks-tiny2')}</div>`), it = $('o-it'), him = $('o-him');
  const show = () => A ? hearts(lives, n) : $('toy-say').textContent = `${n} of 5`; const place = () => { it.style.left = x / 10 + '%'; it.classList.toggle('k-two6', Math.floor(t * 9) % 2 > 0 && !stop); };
  function next() { x = 1130; flew = 0; const s = A ? Math.max(1.05, 2.5 * .955 ** n) : [2.6, 2.4, 2.2, 2, 1.9][Math.min(4, n)]; v = (1130 - AT) / s; stopAt = n > (A ? 3 : 2) && Math.random() < .5 ? rnd(800, 960) : 0; stop = 0; wait = rnd(.3, 1); it.className = 'k-tiny6'; place(); }
  function miss(w) { lives--; sound('ko', 0, .35); pop(w); show(); if (A && !lives) { over = true; say('He’s sitting down now.'); return setTimeout(() => { ck.stop(); if (box.isConnected) done(n); }, 1700); } }
  function go() { if (over || swing > 0 || rest > 0) return; swing = LAG; $('o-hm').textContent = any(HM6); him.classList.add('k-hears6'); sound('groan', 0, .14); }
  function land() {
    rest = .4; him.classList.remove('k-hears6'); him.classList.add('k-hits6'); setTimeout(() => him.classList.remove('k-hits6'), 420); sound('smash', 0, .7); shake(area, .8); navigator.vibrate?.(40);
    if (!flew && !wait && Math.abs(x - AT) < 92) { n++; flew = 1; it.classList.add('k-flew6'); sound('zip', .05, .4); pop(any(['Got it', 'Ha!', 'Still got it', 'Hello, troll'])); show(); if (!A && n > 4) { over = true; say('It’s gone home.'); return setTimeout(() => { ck.stop(); if (box.isConnected) done(true); }, 1700); } setTimeout(() => box.isConnected && !over && next(), 1100); }
    else miss(wait || x > AT ? 'Too soon' : 'Too late');
  }
  area.addEventListener('pointerdown', e => { e.preventDefault(); go(); }); const key = e => { if (e.key === ' ' && e.target === document.body) { e.preventDefault(); if (!e.repeat) go(); } }; addEventListener('keydown', key);
  const ck = clock(d => {
    if (over) return; t += d; rest -= d; if (swing > 0 && (swing -= d) <= 0) { swing = 0; land(); if (over) return; } if (flew) return; if (wait > 0) { wait = Math.max(0, wait - d); return; }
    if (stop > 0) { stop -= d; return place(); } x -= v * d; if (stopAt && x < stopAt) { stopAt = 0; stop = rnd(.35, .9); sound('buzzer', 0, .1); } place(); if (x < 400) { flew = 1; it.classList.add('k-kick6'); sound('punch', 0, .4); shake(him, .7); miss('It kicked him'); if (!over) setTimeout(() => box.isConnected && !over && next(), 1000); }
  });
  next(); show(); say('Tap when you want him to swing. It takes him about a second.');
  return {state: () => ({n, lives, x, v, stop, stopAt, wait, flew, swing, rest, over, at: AT, lag: LAG}), go, hold: ck.hold, late: () => { if (A) { lives = 1; miss('Too late'); } else { n = 4; x = AT; wait = flew = 0; land(); } }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}

/* Half of it: you only get to see the top of the well. */
const SEES6 = [['vwolf', 'A wolf, with a king in its mouth.'], ['vsteps', 'Nine steps, in the snow.'], ['vfire', 'Fire, in every window.'], ['vdoor', 'Somebody very big, at your front door.'], ['vtown', 'A city, with nobody in it.'], ['vbaby', 'Somebody crying, in the dark.']], DARK6 = 800;
function well(box, b, done) {
  const A = b.game?.arcade; let n = 0, pts = 0, lives = 3, over = false, it = null, busy = false, last = -1, t = 0, wait = .6;
  const area = field(box, b, 'rk6wellup', '<div id="w-in"></div><p class="k-sees6" id="w-sees" aria-live="polite"></p>'), show = () => A ? hearts(lives, pts) : $('toy-say').textContent = `${n} of 6`;
  const where = q => [Math.max(120, Math.min(880, q.x0 + q.vx * q.t + q.a * Math.sin(q.t * q.w + q.p))), -80 + q.vy * q.t];
  function next() {
    let k = A ? Math.floor(Math.random() * 6) : n; if (A && k === last) k = (k + 1) % 6; last = k; const hard = A ? Math.min(1, pts / 90) : n / 9, x0 = rnd(230, 770), e = document.createElement('div'); e.className = 'k-seen6'; e.innerHTML = img('rks-' + SEES6[k][0]); $('w-in').replaceChildren(e); $('w-sees').classList.remove('on');
    it = {k, e, x0, t: 0, vy: 330 + hard * 270, vx: (x0 < 500 ? 1 : -1) * rnd(20, 110 + hard * 60), a: (A ? pts > 12 : n > 1) ? rnd(40, 90 + hard * 90) : 0, w: rnd(1.2, 2.1), p: rnd(0, 6)}; busy = false; sound('wave', 0, .16);
  }
  const gone = () => { const q = it; it = null; busy = true; q.e.classList.add('k-lost6'); return q; };
  function lose(x) { gone(); sound('ko', 0, .3); pop(x); lives--; show(); if (A && !lives) { over = true; ck.stop(); return setTimeout(() => box.isConnected && done(pts), 1600); } wait = 1.3; }
  function tap(x, y) {
    if (over || !it || busy) return; const [X, Y] = where(it), near = Math.hypot(X - x, Y - y), ring = document.createElement('i'); ring.className = 'k-poke6'; put(ring, x, y); $('v-in').append(ring); setTimeout(() => ring.remove(), 700);
    if (!A && Y < DARK6) { say('Not yet. Wait until it’s dark.'); return; } if (near > 135) return lose('It isn’t there');
    const q = gone(), p = Y < DARK6 ? 1 : Math.max(2, Math.min(10, Math.round((Y - DARK6) / 85) + 2)); q.e.classList.remove('k-lost6'); q.e.classList.add('k-found6'); q.e.style.opacity = 1; n++; pts += p; sound('assemble', 0, .4); navigator.vibrate?.(20); if (A) pop('+' + p); else { $('w-sees').textContent = SEES6[q.k][1]; $('w-sees').classList.add('on'); } show(); say(A ? '' : 'Wait until it’s dark. Then tap where it is.');
    if (!A && n > 5) { over = true; return setTimeout(() => { ck.stop(); if (box.isConnected) done(true); }, 3000); } wait = A ? .9 : 2.6;
  }
  area.addEventListener('pointerdown', e => { e.preventDefault(); tap(...xy(e)); }); const key = e => { if (e.key === ' ' && e.target === document.body && it) { e.preventDefault(); tap(...where(it)); } }; addEventListener('keydown', key);
  const ck = clock(d => { if (over) return; t += d; if (!it) { if ((wait -= d) <= 0) next(); return; } it.t += d; const [x, y] = where(it); put(it.e, x, y); it.e.style.opacity = Math.max(0, Math.min(1, (DARK6 + 40 - y) / 130)); if (y > 1700) lose('It’s gone past'); });
  show(); say(A ? 'The deeper it is, the more it’s worth.' : 'Wait until it’s dark. Then tap where it is.');
  return {state: () => ({n, pts, lives, over, at: it && where(it), dark: DARK6}), tap, hold: ck.hold, late: () => { if (A) { lives = 1; it ??= {e: document.createElement('i')}; lose('It’s gone past'); } else { n = 5; next(); it.t = 4; tap(...where(it)); } }, stop: () => { over = true; ck.stop(); removeEventListener('keydown', key); quiet(); }};
}
return {trim, six, squirrel, mare, old, well};
})());


/* ---- Ragnarok: who fights, and what they can do ----
   Everyone here is a fresh version, nothing to do with Book 1's people. Their ids start with rk so the two never meet.
   Moves are written the way ST.STUNTS writes them. A skill whose key is in RK_STUNTS is a move.
   A skill with an rk key is read by the moves in this file. A skill with any other key is one the fight rules
   already read for somebody in Book 1 (thick, scent, first...), under a new name. */
const RK_FIGHT = (() => {
  const has = (u, k) => !!u.p?.includes(k), pct = n => Math.round(n * 100);
  // Thor hasn't got the hammer yet. What he has is sparks he can't steer: anyone shocked takes more from every hit until it runs out.
  const spark = (h, x, n = 2) => { if (x.hp > 0) h.shock(x, n + (has(h.u, 'rklinger') ? 2 : 0)); };
  const blow = (h, x, y, o) => {
    const was = !!x.fx.shock, d = h.hit(x, y, o);
    if (d && was && has(h.u, 'rkarc')) { const [near] = h.beside(x); if (near) h.hit(near, .5); }
    if (d && x.hp <= 0 && has(h.u, 'rkshow')) h.more('rkshow');
    return d;
  };
  const troubled = x => ['stun', 'slow', 'weak', 'mark', 'jinx', 'blind', 'bleed', 'shock'].some(k => x.fx[k]);
  const rally = (h, x, y) => { x.fx.rally = Math.max(x.fx.rally || 0, y); h.say(x, 'Fired up'); };

  const STUNTS = {
    // Thor
    rkpunch: {name: 'Haymaker', aim: 'foe', noise: 'punch', say: (n, u) => `Hits one enemy for ${n(1)}.${has(u, 'rkhook') ? ` Then again for ${n(.4)}.` : ''}${has(u, 'rkstatic') ? ' Leaves them shocked.' : ''}`,
      do: (h, v) => { blow(h, v, 1); if (has(h.u, 'rkhook') && v.hp > 0) blow(h, v, .4); if (has(h.u, 'rkstatic')) spark(h, v); }},
    rkrush: {name: 'Bull rush', wait: 2, aim: 'foe', noise: 'smash', say: (n, u) => `Runs one enemy down for ${n(1.25)} and slows them.${has(u, 'rkwall') ? ` Whoever’s next to them takes ${n(.6)}.` : ''}`,
      do: (h, v) => { const near = h.beside(v); blow(h, v, 1.25); h.slow(v); if (has(h.u, 'rkwall')) near.forEach(x => blow(h, x, .6)); }},
    rkboast: {name: 'Boast', wait: 3, aim: '', noise: 'banter', say: (n, u) => `Tells everyone how this ends. Until his next turn enemies have to go through him, and his next hit lands ${has(u, 'rklouder') ? 70 : 45}% harder.${has(u, 'rkdare') ? ' He takes half damage while they try.' : ''}`,
      do: h => { h.u.fx.guard = 1; h.u.fx.rally = Math.max(h.u.fx.rally || 0, has(h.u, 'rklouder') ? 1.7 : 1.45); if (has(h.u, 'rkdare')) h.u.fx.dig = 1; h.say(h.u, 'Look at me'); }},
    rkslam: {name: 'Ground slam', wait: 4, from: 1, aim: '', noise: 'quake', say: (n, u) => `Hits every enemy for ${n(.8)} and slows them.${has(u, 'rkfists') ? ' Shocks them too.' : ''}`,
      do: h => h.foes().forEach(x => { blow(h, x, .8); h.slow(x); if (has(h.u, 'rkfists')) spark(h, x); })},
    rkthrow: {name: 'Throw him at them', wait: 5, from: 2, aim: 'foe', noise: 'smash', say: n => `Picks one enemy up and throws them at another. ${n(1.5)} and a stun for the one thrown, ${n(1)} for the one they land on.`,
      do: (h, v) => { const [other] = h.shuffle(h.foes().filter(x => x !== v)); blow(h, v, 1.5); h.stun(v); if (other) blow(h, other, 1); }},
    rkorder: {name: 'You. Hit that.', wait: 3, aim: 'pal', noise: 'assemble', say: () => 'Someone else goes right after him, and their next attack lands 40% harder.', do: (h, v) => { h.next(v); v.fx.rally = Math.max(v.fx.rally || 0, 1.4); h.say(v, 'Goes next'); }},
    rkroyal: {name: 'Son of Odin', once: 1, from: 1, aim: '', noise: 'assemble', say: n => `Once a fight. Everyone on his side gets a shield of ${n(1.2)}, and everyone but him hits 50% harder next time.`,
      do: h => h.mine().forEach(x => { h.shield(x, h.u.pow * 1.2); if (x !== h.u) rally(h, x, 1.5); })},
    rkclap: {name: 'Thunderclap', wait: 4, from: 1, aim: 'foe', noise: 'lightning', say: n => `Hits one enemy for ${n(1.1)}, stuns them and leaves them shocked.`, do: (h, v) => { blow(h, v, 1.1); h.stun(v); spark(h, v, 3); }},
    rkbolt: {name: 'It answers', wait: 5, from: 3, aim: '', noise: 'storm', say: n => `Lightning he didn’t mean to call. Every enemy takes ${n(1.15)} and is shocked. It costs him a twentieth of his health.`,
      do: h => { h.foes().forEach(x => { blow(h, x, 1.15); spark(h, x, 3); }); h.pay(.05); }},

    // Sif
    rkcut: {name: 'Clean cut', aim: 'foe', noise: 'sword', say: (n, u) => `${has(u, 'rktwo') ? `Two cuts of ${n(.6)}` : `Hits one enemy for ${n(1)}`}. They bleed for ${n(has(u, 'rkdeepcut') ? .3 : .2)} a turn.`,
      do: (h, v) => { if (has(h.u, 'rktwo')) { h.hit(v, .6); if (v.hp > 0) h.hit(v, .6); } else h.hit(v, 1); h.bleed(v, has(h.u, 'rkdeepcut') ? .3 : .2, 2); }},
    rklunge: {name: 'Lunge', wait: 2, aim: 'foe', noise: 'spear', say: (n, u) => `Hits one enemy for ${n(1.3)}, and it’s likelier to be a critical hit.${has(u, 'rkpin') ? ' Slows them.' : ''}${has(u, 'rkchase') ? ' If it knocks them out, she goes again.' : ''}`,
      do: (h, v) => { h.hit(v, 1.3, {crit: .2}); if (has(h.u, 'rkpin')) h.slow(v); if (v.hp <= 0 && has(h.u, 'rkchase')) h.more('rkchase'); }},
    rkward: {name: 'Shield wall', wait: 3, aim: '', noise: 'shieldup', say: (n, u) => `A shield of ${n(1.5)}. Until her next turn enemies have to go through her.${has(u, 'rkwall2') ? ' Everyone else gets half a shield.' : ''}${has(u, 'rkmend') ? ' Heals her a little.' : ''}`,
      do: h => { const n = h.u.pow * 1.5; h.shield(h.u, n); h.u.fx.guard = 1; h.say(h.u, 'Guard'); if (has(h.u, 'rkwall2')) h.mine().forEach(x => x !== h.u && h.shield(x, n / 2)); if (has(h.u, 'rkmend') && h.u.hp < h.u.max) h.mend(h.u, h.u.max * .12); }},
    rkflurry: {name: 'Flurry', wait: 4, from: 1, aim: '', noise: 'flurry', say: n => `Three cuts of ${n(.6)}, each on whoever’s closest. They all bleed.`, do: h => { for (let k = 0; k < 3; k++) { const [x] = h.shuffle(h.foes()); if (!x) break; h.hit(x, .6); h.bleed(x, .15, 2); } }},
    rkexecute: {name: 'No mercy', wait: 5, from: 2, aim: 'foe', noise: 'sword', say: n => `Hits one enemy for ${n(2)}. If it knocks them out, she goes again.`, do: (h, v) => { h.hit(v, 2); if (v.hp <= 0) h.more('rkexecute'); }},
    rkbash: {name: 'Shield bash', wait: 4, from: 1, aim: 'foe', noise: 'shield', say: n => `Hits one enemy for ${n(.9)} and stuns them.`, do: (h, v) => h.hit(v, .9) && h.stun(v)},
    rkstand: {name: 'Hold the line', once: 1, aim: '', noise: 'shieldup', say: n => `Once a fight. A shield of ${n(1.5)} for everyone on her side, and all their bleeding and burning stops.`, do: h => h.mine().forEach(x => { h.shield(x, h.u.pow * 1.5); h.wash(x); })},
    rkwithme: {name: 'With me', wait: 3, aim: 'pal', noise: 'assemble', say: () => 'Someone else goes right after her and heals 15% of their health.', do: (h, v) => { h.next(v); h.say(v, 'Goes next'); if (v.hp < v.max) h.mend(v, v.max * .15); }},
    rkdance: {name: 'Sword dance', wait: 5, from: 2, aim: 'foe', noise: 'katana', say: n => `Hits one enemy for ${n(1.1)} and every other enemy for ${n(.5)}. Then nobody can find her until her next turn.`, do: (h, v) => { const rest = h.foes().filter(x => x !== v); h.hit(v, 1.1); rest.forEach(x => h.hit(x, .5)); h.hide(h.u); }},

    // Loki
    rkdagger: {name: 'Dagger', aim: 'foe', noise: 'knife', say: (n, u) => `Hits one enemy for ${n(1)}.${has(u, 'rkopen') ? ' 35% more if something’s already wrong with them.' : ''}${has(u, 'rkpair') ? ` A second knife finds someone else for ${n(.5)}.` : ''}`,
      do: (h, v) => { const sly = h.u.fx.sly, [other] = h.shuffle(h.foes().filter(x => x !== v)); h.hit(v, has(h.u, 'rkopen') && troubled(v) ? 1.35 : 1); if (sly && has(h.u, 'rktwice') && v.hp > 0) h.hit(v, .6); if (has(h.u, 'rkpair') && other) h.hit(other, .5); }},
    rkdouble: {name: 'Double', wait: 3, aim: '', noise: 'hide', say: (n, u) => `Leaves a copy of himself standing there. Nobody can find the real one until his next turn, and his next hit lands 60% harder.${has(u, 'rkdecoy') ? ` The copy is worth a shield of ${n(1)}.` : ''}${has(u, 'rkcrowd') ? ' Whoever’s worst off on his side disappears too.' : ''}`,
      do: h => { h.hide(h.u); if (has(h.u, 'rkdecoy')) h.shield(h.u, h.u.pow); const x = has(h.u, 'rkcrowd') && h.mine().filter(x => x !== h.u && !x.fx.hide).sort((a, b) => a.hp / a.max - b.hp / b.max)[0]; if (x) h.hide(x); }},
    rkwhisper: {name: 'Whisper', wait: 2, aim: 'foe', noise: 'curse', say: (n, u) => `Tells one enemy something that isn’t true. Their next attack misses.${has(u, 'rkdoubt') ? ' They hit softer for two turns.' : ''}${has(u, 'rkspread') ? ' Whoever’s next to them hears it too.' : ''}${has(u, 'rkblame') ? ' They’re marked.' : ''}`,
      do: (h, v) => { const [near] = h.beside(v); h.jinx(v); if (has(h.u, 'rkdoubt')) h.weak(v); if (has(h.u, 'rkblame')) h.mark(v); if (near && has(h.u, 'rkspread')) h.jinx(near); }},
    rkknives: {name: 'Rain of knives', wait: 4, from: 1, aim: '', noise: 'knife', say: n => `Every enemy takes ${n(.7)}.`, do: h => h.foes().forEach(x => h.hit(x, has(h.u, 'rkopen') && troubled(x) ? .95 : .7))},
    rkbackstab: {name: 'From behind', wait: 5, from: 2, aim: 'foe', noise: 'knife', say: n => `Hits one enemy for ${n(1.8)}, straight through armor and shields.`, do: (h, v) => h.hit(v, 1.8, {through: 1})},
    rkmirror: {name: 'Hall of mirrors', wait: 4, from: 1, aim: '', noise: 'mystic', say: () => 'Two enemies can’t tell which one of him is real. Their next attacks miss.', do: h => h.shuffle(h.foes()).slice(0, 2).forEach(x => h.jinx(x))},
    rkgift: {name: 'A favor', wait: 3, aim: 'pal', noise: 'hide', say: () => 'Someone else goes right after him, and nobody can find them until their turn after that.', do: (h, v) => { h.next(v); h.hide(v); }},
    rkswap: {name: 'Wrong man', wait: 4, from: 1, aim: 'foe', noise: 'curse', say: () => 'Marks one enemy, so everyone hits them 25% harder, and they forget their best moves for two turns.', do: (h, v) => { h.mark(v); h.blank(v, 2, 'Confused'); }},
    rkchaos: {name: 'Mischief', once: 1, from: 1, aim: '', noise: 'chaos', say: () => 'Once a fight. Every enemy’s next attack misses, and they’re all slowed.', do: h => h.foes().forEach(x => { h.jinx(x); h.slow(x); })},

    // The Warriors Three, who come along
    rkbelly: {name: 'Stand behind me', aim: 'foe', noise: 'punch', say: n => `Hits one enemy for ${n(1)}. Until his next turn enemies have to go through him.`, do: (h, v) => { h.hit(v, 1); h.u.fx.guard = 1; }},
    rkhug: {name: 'Bear hug', wait: 3, aim: 'foe', noise: 'smash', say: n => `Hits one enemy for ${n(1.4)} and stuns them.`, do: (h, v) => h.hit(v, 1.4) && h.stun(v)},
    rktoast: {name: 'A toast', wait: 4, from: 1, aim: '', noise: 'heal', say: () => 'Heals himself a fifth of his health. Everyone else hits 25% harder next time.', do: h => { if (h.u.hp < h.u.max) h.mend(h.u, h.u.max * .2); h.mine().forEach(x => x !== h.u && rally(h, x, 1.25)); }},
    rkfoil: {name: 'Rapier', aim: 'foe', noise: 'sword', say: n => `Hits one enemy for ${n(.95)}, and it’s likelier to be a critical hit.`, do: (h, v) => h.hit(v, .95, {crit: .15})},
    rkflourish: {name: 'Flourish', wait: 2, aim: '', noise: 'flurry', say: n => `Two hits of ${n(.75)} on whoever’s nearest.`, do: h => { for (let k = 0; k < 2; k++) { const [x] = h.shuffle(h.foes()); if (x) h.hit(x, .75); } }},
    rkwink: {name: 'Dashing', wait: 4, from: 1, aim: 'foe', noise: 'banter', say: () => 'Distracts one enemy. Their next attack misses.', do: (h, v) => h.jinx(v)},
    rkmace: {name: 'Mace', aim: 'foe', noise: 'hammer', say: n => `Hits one enemy for ${n(1.05)}.`, do: (h, v) => h.hit(v, 1.05)},
    rkgrim: {name: 'Grim work', wait: 3, aim: 'foe', noise: 'hammer', say: n => `Hits one enemy for ${n(1.3)}. They hit softer for two turns.`, do: (h, v) => h.hit(v, 1.3) && h.weak(v)},
    rksilence: {name: 'Says nothing', wait: 4, from: 1, aim: 'foe', noise: 'thud', say: n => `Hits one enemy for ${n(.8)} and stuns them.`, do: (h, v) => h.hit(v, .8) && h.stun(v)},

    // The other side
    rkswing: {name: 'Swing', aim: 'foe', noise: 'sword', say: n => `Hits one enemy for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rkbrace: {name: 'Shield up', wait: 3, aim: '', noise: 'shieldup', say: n => `A shield of ${n(1.2)}.`, do: h => h.shield(h.u, h.u.pow * 1.2)},
    rkclub: {name: 'Club', aim: 'foe', noise: 'smash', say: n => `Hits one enemy for ${n(1.05)}.`, do: (h, v) => h.hit(v, 1.05)},
    rkfrost: {name: 'Frostbite', wait: 3, aim: 'foe', noise: 'wind', say: n => `Hits one enemy for ${n(.8)} and slows them.`, do: (h, v) => h.hit(v, .8) && h.slow(v)},
    rkshard: {name: 'Ice shard', aim: 'foe', noise: 'spear', say: n => `Hits one enemy for ${n(.95)}.`, do: (h, v) => h.hit(v, .95)},
    rkhail: {name: 'Hail', wait: 4, from: 1, aim: '', noise: 'wind', say: n => `Hits every enemy for ${n(.55)}.`, do: h => h.foes().forEach(x => h.hit(x, .55))},
    rkbite: {name: 'Bite', aim: 'foe', noise: 'bite', say: n => `Hits one enemy for ${n(.9)}. They bleed for ${n(.2)} a turn.`, do: (h, v) => { h.hit(v, .9); h.bleed(v, .2, 2); }},
    rkpounce: {name: 'Pounce', wait: 3, aim: 'foe', noise: 'claw', say: n => `Hits one enemy for ${n(1.35)}.`, do: (h, v) => h.hit(v, 1.35)},
    rkchant: {name: 'Old words', wait: 3, from: 1, aim: '', noise: 'mystic', say: () => 'Everyone else on their side hits 30% harder next time.', do: h => h.mine().forEach(x => x !== h.u && rally(h, x, 1.3))},
    rkmaul: {name: 'Maul', aim: 'foe', noise: 'smash', say: n => `Hits one enemy for ${n(1.1)}.`, do: (h, v) => h.hit(v, 1.1)},
    rkwave: {name: 'Winter', wait: 3, from: 1, aim: '', noise: 'wind', say: n => `Hits every enemy for ${n(.6)} and slows them.`, do: h => h.foes().forEach(x => { h.hit(x, .6); h.slow(x); })},
    rkmock: {name: 'Laughs at him', wait: 4, from: 1, aim: 'foe', noise: 'banter', say: () => 'One enemy hits softer for two turns, and everyone hits them 25% harder.', do: (h, v) => { h.weak(v); h.mark(v); }},
    rkstone: {name: 'Whetstone', wait: 3, from: 1, aim: 'foe', noise: 'boom', say: n => `Throws a stone the size of a door. ${n(1.6)} and a stun.`, do: (h, v) => h.hit(v, 1.6) && h.stun(v)},
    rkquake: {name: 'Shakes the hall', wait: 4, from: 2, aim: '', noise: 'quake', say: n => `Hits every enemy for ${n(.7)}.`, do: h => h.foes().forEach(x => h.hit(x, .7))},
  };

  const HEROES = {
    'rk-thor': {hp: 165, pow: 26, spd: 58, crit: .08, moves: ['rkpunch', 'rkrush', 'rkboast']},
    'rk-sif': {hp: 135, pow: 24, spd: 72, crit: .12, moves: ['rkcut', 'rklunge', 'rkward']},
    'rk-loki': {hp: 112, pow: 25, spd: 84, crit: .1, dodge: .08, moves: ['rkdagger', 'rkdouble', 'rkwhisper']},
    'rk-volstagg': {hp: 190, pow: 22, spd: 40, crit: .05, armor: .1, moves: ['rkbelly', 'rkhug', 'rktoast']},
    'rk-fandral': {hp: 115, pow: 24, spd: 88, crit: .18, dodge: .1, moves: ['rkfoil', 'rkflourish', 'rkwink']},
    'rk-hogun': {hp: 140, pow: 26, spd: 60, crit: .08, moves: ['rkmace', 'rkgrim', 'rksilence']},
  };

  const FOES = {
    rkspar: {name: 'Einherjar', hp: 62, pow: 16, spd: 54, moves: ['rkswing', 'rkbrace']},
    rkguard: {name: 'Giant’s honor guard', hp: 88, pow: 20, spd: 48, armor: .05, moves: ['rkclub', 'rkfrost']},
    rkraider: {name: 'Frost giant', hp: 96, pow: 22, spd: 52, armor: .05, moves: ['rkclub', 'rkfrost']},
    rkthrower: {name: 'Ice thrower', hp: 70, pow: 21, spd: 64, moves: ['rkshard', 'rkhail']},
    rkwolf: {name: 'Frost wolf', hp: 78, pow: 20, spd: 86, moves: ['rkbite', 'rkpounce']},
    rkseer: {name: 'Giant seer', hp: 72, pow: 17, spd: 58, moves: ['rkshard', 'rkchant']},
    rkbyleist: {name: 'Byleist', hp: 430, pow: 27, spd: 70, armor: .05, big: 1, turns: 2, moves: ['rkmaul', 'rkwave', 'rkmock'], half: h => { h.u.pow = Math.round(h.u.pow * 1.12); h.say(h.u, 'Stops smiling'); h.call(['rkguard']); }},
    rkhrungnir: {name: 'Hrungnir', hp: 580, pow: 30, spd: 64, armor: .1, big: 1, turns: 2, moves: ['rkmaul', 'rkstone', 'rkquake'], half: h => { h.u.pow = Math.round(h.u.pow * 1.15); h.shield(h.u, 60); h.say(h.u, 'Now he’s angry'); }},
  };

  // Three paths of nine and three more that need two paths, the way ST.TREES has them.
  const TREES = {
    'rk-thor': {paths: [
      ['Brawler', '#c8553a', 'Fists first, questions never', [
        ['rkhook', 'Left hook', 'Haymaker lands a second time for less.'],
        ['bigger', 'Pick on the big one', '25% harder against anyone with more health than he has.'], ['thick', 'Asgardian hide', '25 more health.'],
        ['rkwall', 'Through the wall', 'Bull rush also hits whoever’s next to them.'], ['scent', 'Finish it', '25% harder against anyone under half their health.'],
        ['rkslam', 'Ground slam', 'Hits every enemy and slows them all.'],
        ['crown', 'Bleeding and loving it', 'Under half his own health, he hits 25% harder.'], ['deeper', 'Where it hurts', 'His critical hits do double.'],
        ['rkthrow', 'Throw him at them', 'Picks one enemy up and throws them at another. The one thrown is stunned.']]],
      ['Prince', '#d6a84f', 'Loud, and the hall listens', [
        ['rklouder', 'Louder', 'After a Boast his next hit lands 70% harder, not 45%.'],
        ['show', 'An audience', '7% harder for every friend still standing next to him.'], ['first', 'Me first', 'His whole side goes first in round 1.'],
        ['rkdare', 'I dare you', 'While he’s boasting he takes half damage.'], ['low', 'Royal guard', 'His whole side starts every fight with a shield of 20.'],
        ['rkorder', 'You. Hit that.', 'Someone else goes right after him, and hits 40% harder.'],
        ['wholet', 'Nobody falls', 'Everyone on his side hits 10% harder while nobody’s down.'], ['rather', 'They’d rather not', 'Every enemy hits 10% softer.'],
        ['rkroyal', 'Son of Odin', 'Once a fight. Shields for everyone, and everyone but him hits 50% harder next time.']]],
      ['Storm', '#86a3b4', 'Something in him he can’t steer yet', [
        ['rkstatic', 'Static', 'Haymaker leaves them shocked. Every hit on someone shocked does more.'],
        ['quickfeet', 'Wind at his back', 'Faster, and 8% of hits miss him.'], ['eyes', 'Sees it coming', '10% more chance of a critical hit.'],
        ['rkarc', 'Arc', 'When he hits someone who’s shocked, it jumps to whoever’s next to them.'], ['long', 'Building', '5% harder every round a fight goes on.'],
        ['rkclap', 'Thunderclap', 'Stuns one enemy and leaves them shocked.'],
        ['held', 'While they’re down', 'Everyone on his side hits 25% harder against anyone stunned.'], ['rklinger', 'It’s getting worse', 'His shocks last two turns longer.'],
        ['rkbolt', 'It answers', 'Lightning he didn’t mean to call. Every enemy takes it.']]],
    ], both: [
      ['rkshow', 'Make it look good', 'Knock someone out and he goes again, once a round.', 0, 1],
      ['rkfists', 'Storm in his fists', 'Ground slam shocks everyone it hits.', 0, 2],
      ['hint', 'Called shot', 'Everyone on his side hits 20% harder against anyone under a third of their health.', 1, 2]]},
    'rk-sif': {paths: [
      ['Blade', '#c8553a', 'Cuts that keep costing them', [
        ['rkdeepcut', 'To the bone', 'Clean cut bleeds half again as much.'],
        ['smell', 'First blood', '25% harder against anyone who’s bleeding.'], ['keen', 'Whetted', '10% more chance of a critical hit.'],
        ['rktwo', 'Back and forth', 'Clean cut is two cuts, and together they do more.'], ['steady', 'Steady hand', '12% more chance of a critical hit.'],
        ['rkflurry', 'Flurry', 'Three quick cuts on whoever’s closest. They all bleed.'],
        ['deep', 'They don’t close', 'Her bleeds last two turns longer.'], ['head', 'Between the plates', 'Her critical hits do more than double.'],
        ['rkexecute', 'No mercy', 'One huge hit. If it knocks them out, she goes again.']]],
      ['Shield', '#d6a84f', 'Nothing gets past her', [
        ['rkwall2', 'Room behind it', 'Shield wall gives everyone else half a shield.'],
        ['built', 'Mail', 'She takes 10% less from every hit.'], ['coat', 'Raised for this', '25 more health.'],
        ['metal', 'Turns the blow', 'No single hit takes more than 30% of her health.'], ['shrug', 'Seen worse', 'The first hit on her each round does half.'],
        ['rkbash', 'Shield bash', 'Hits one enemy and stuns them.'],
        ['jackets', 'Close ranks', 'Everyone on her side takes 6% less.'], ['rkmend', 'Catch her breath', 'Shield wall heals her 12% of her health.'],
        ['rkstand', 'Hold the line', 'Once a fight. A big shield for everyone, and their bleeding and burning stops.']]],
      ['Valor', '#86a3b4', 'There before they’ve turned around', [
        ['rkpin', 'Pinned', 'Lunge slows whoever it hits.'],
        ['updraft', 'Light on her feet', 'Faster, and 8% of hits miss her.'], ['ahead', 'Before they’re ready', '20% harder against anyone who hasn’t had their turn yet this round.'],
        ['rkchase', 'Next', 'When Lunge knocks someone out, she goes again.'], ['limber', 'Hard to pin down', '10% of hits miss her.'],
        ['rkwithme', 'With me', 'Someone else goes right after her and heals a little.'],
        ['swingby', 'Counter', 'When a hit misses her, she hits back.'], ['drills', 'Drilled', 'Everyone on her side is a little faster.'],
        ['rkdance', 'Sword dance', 'One enemy takes a big hit, the rest take a small one, and then nobody can find her.']]],
    ], both: [
      ['forhim', 'Remembers a face', '25% harder against whoever hit her last.', 0, 1],
      ['birds', 'Weakest first', '25% harder against whichever enemy has the least health.', 0, 2],
      ['gotaway', 'Missed me', 'When a hit misses her, her next attack lands 40% harder.', 1, 2]]},
    'rk-loki': {paths: [
      ['Knives', '#86a3b4', 'Worse for anyone already in trouble', [
        ['rkopen', 'An opening', 'His knives do 35% more to anyone stunned, slowed, weakened, marked, bleeding, shocked or lied to.'],
        ['keen', 'Sharp', '10% more chance of a critical hit.'], ['toofast', 'Somewhere else', '10% of hits miss him.'],
        ['rkpair', 'One for you', 'Dagger throws a second knife at someone else.'], ['steady', 'Patient', '12% more chance of a critical hit.'],
        ['rkknives', 'Rain of knives', 'Every enemy takes a knife.'],
        ['scent', 'Kick them when they’re down', '25% harder against anyone under half their health.'], ['deeper', 'Twist', 'His critical hits do double.'],
        ['rkbackstab', 'From behind', 'One huge hit, straight through armor and shields.']]],
      ['Illusion', '#9b8ec4', 'He was never standing there', [
        ['rkdecoy', 'Solid enough', 'Double leaves him with a shield too.'],
        ['quickfeet', 'Slippery', 'Faster, and 8% of hits miss him.'], ['limber', 'Not there', '10% of hits miss him.'],
        ['rkcrowd', 'Room for two', 'Double hides whoever’s worst off on his side as well.'], ['swingby', 'Wrong one', 'When a hit misses him, he hits back.'],
        ['rkmirror', 'Hall of mirrors', 'Two enemies’ next attacks miss.'],
        ['gotaway', 'Thank you', 'When a hit misses him, his next attack lands 40% harder.'], ['ahead', 'Before they notice', '20% harder against anyone who hasn’t had their turn yet this round.'],
        ['rkgift', 'A favor', 'Someone else goes right after him, and nobody can find them.']]],
      ['Lies', '#d6a84f', 'He tells people things', [
        ['rkdoubt', 'Doubt', 'Whisper makes them hit softer for two turns.'],
        ['rather', 'Second thoughts', 'Every enemy hits 10% softer.'], ['first', 'He started it', 'His whole side goes first in round 1.'],
        ['rkspread', 'Pass it on', 'Whisper reaches whoever’s next to them.'], ['hint', 'I’d go for that one', 'Everyone on his side hits 20% harder against anyone under a third of their health.'],
        ['rkswap', 'Wrong man', 'Marks one enemy and makes them forget their best moves.'],
        ['held', 'While they’re confused', 'Everyone on his side hits 25% harder against anyone stunned.'], ['long', 'It gets worse', '5% harder every round a fight goes on.'],
        ['rkchaos', 'Mischief', 'Once a fight. Every enemy’s next attack misses, and they’re all slowed.']]],
    ], both: [
      ['rktwice', 'Twice as clever', 'Coming out of a Double, Dagger hits twice.', 0, 1],
      ['rkblame', 'Blame', 'Whisper marks them, so everyone hits them 25% harder.', 0, 2],
      ['wholet', 'Nobody saw anything', 'Everyone on his side hits 10% harder while nobody’s down.', 1, 2]]},
  };
  return {STUNTS, HEROES, FOES, TREES};
})();


/* ---- Chapter 2: who turns up, and what they do. Written like heroes.js. ---- */
{
  const calm = B => !B.units.some(x => x.wind && x.hp > 0), has = (u, k) => !!u.p?.includes(k);
  const wind = (h, then, v) => { h.u.wind = {then, left: 1, need: h.u.brace, of: h.u.brace, ...v && {at: v.i}}; if (v) v.fx.aimed = 2; h.out.push({i: h.u.i, wind: 1, then, ...v && {at: v.i}}); };
  Object.assign(RK_FIGHT.STUNTS, {
    // The hammer, whenever he's got it
    rkhammer: {name: 'The hammer', wait: 2, aim: 'foe', noise: 'hammer', throws: 1, say: n => `Hits one enemy for ${n(1.7)}. On the way back it hits somebody else for ${n(.8)}. It always comes back.`, do: (h, v) => { h.hit(v, 1.7); const [x] = h.shuffle(h.foes().filter(x => x !== v)); if (x) h.hit(x, .8); }},

    // Somebody bigger
    rk2stamp: {name: 'Stamps', wait: 3, aim: '', noise: 'stomp', say: n => `Everybody takes ${n(.45)} and is slowed.`, do: h => h.foes().forEach(x => { h.hit(x, .45); h.slow(x); })},
    rk2step: {name: 'Lifts his foot', wait: 4, from: 1, aim: 'foe', noise: 'grow', if: calm, say: (n, u) => `On his next turn it comes down on somebody for ${n(2.1)}. Hit him for ${u.brace} before then and he falls over.`, do: (h, v) => wind(h, 'rk2foot', v)},
    rk2foot: {name: 'Puts it down', aim: 'foe', noise: 'quake', do: (h, v) => { delete v.fx.aimed; h.hit(v, 2.1); }},
    // The hill
    rk2rake: {name: 'Rake', aim: 'foe', noise: 'thud', say: n => `Hits one enemy for ${n(1)}. He’s sorry about it.`, do: (h, v) => h.hit(v, 1)},
    rk2regrow: {name: 'It grows back', wait: 3, from: 1, aim: '', noise: 'goo', say: () => 'Trolls heal. He gets back a tenth of his health.', do: h => h.mend(h.u, h.u.max * .1)},
    // The nokk
    rk2kickw: {name: 'Kick', aim: 'foe', noise: 'wave', say: n => `Hits one enemy for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rk2under: {name: 'Gets hold of somebody', wait: 3, from: 1, aim: 'foe', noise: 'goo', if: calm, say: (n, u) => `On its next turn it pulls them under for ${n(1.9)}, and they lose a turn. Do ${u.brace} damage before then and it lets go.`, do: (h, v) => wind(h, 'rk2pull', v)},
    rk2pull: {name: 'Pulls them under', aim: 'foe', noise: 'wave', do: (h, v) => { delete v.fx.aimed; h.hit(v, 1.9); h.stun(v); }},
    rk2mist: {name: 'It’s only water', wait: 5, from: 2, aim: '', noise: 'hide', say: () => 'Nobody can find it until its next turn, and it gets back a little health.', do: h => { h.hide(h.u); h.mend(h.u, h.u.max * .05); }},
    // The old lady
    rk2lean: {name: 'Leans on him', aim: 'foe', noise: 'groan', say: n => `Hits him for ${n(1)}. His knees don’t like it.`, do: (h, v) => { h.hit(v, 1); h.slow(v); }},
    rk2years: {name: 'Forty years, all at once', wait: 2, from: 1, aim: 'foe', noise: 'timewarp', say: () => 'Takes a sixth of his health, and he hits softer for two turns. Nothing helps.', do: (h, v) => { h.raw(v, v.max / 6); h.weak(v); }},
    rk2cough: {name: 'Excuse me', wait: 2, aim: '', noise: 'lull', say: () => 'She has a cough drop. Whatever you did to her, she hasn’t noticed.', do: h => h.mend(h.u, h.u.max)},
    // Frogs
    rk2tongue: {name: 'Tongue', aim: 'foe', noise: 'whip', say: n => `Hits one enemy for ${n(1)}. It’s a very undignified way to fight.`, do: (h, v) => h.hit(v, 1)},
    rk2leap: {name: 'Jump on him', wait: 2, aim: 'foe', noise: 'kick', say: n => `Hits one enemy for ${n(1.6)}. If he was getting ready for something, it takes a lot out of it.`, do: (h, v) => { if (v.wind) v.wind.need = Math.max(1, v.wind.need - 20); h.hit(v, 1.6); }},
    rk2puff: {name: 'Son of Odin', wait: 3, aim: '', noise: 'grow', say: n => `Puffs up to twice his size. Enemies have to go through him, he gets a shield of ${n(1.4)}, and his next hit lands 50% harder.`, do: h => { h.u.fx.guard = 1; h.shield(h.u, h.u.pow * 1.4); h.u.fx.rally = Math.max(h.u.fx.rally || 0, 1.5); h.say(h.u, 'Enormous'); }},
    rk2kick: {name: 'Both feet', aim: 'foe', noise: 'kick', say: n => `Hits one enemy for ${n(1)}, and they hit softer for two turns.`, do: (h, v) => { h.hit(v, 1); h.weak(v); }},
    rk2song: {name: 'The evening song', wait: 3, aim: '', noise: 'croak', say: () => 'Two hundred frogs, all at once. Everybody on your side heals a fifth of their health.', do: h => h.mine().forEach(x => { if (x.hp < x.max) h.mend(x, x.max * .2); })},
    rk2wart: {name: 'Tastes terrible', aim: 'foe', noise: 'goo', say: n => `Hits one enemy for ${n(1)}, and they feel ill for ${n(.5)} a turn.`, do: (h, v) => { h.hit(v, 1); h.bleed(v, .5, 2); }},
    rk2still: {name: 'Get still', wait: 3, aim: 'ally', noise: 'hide', say: () => 'Tells somebody not to move. Nobody can find them until their next turn, and they heal a little.', do: (h, v) => { h.hide(v); if (v.hp < v.max) h.mend(v, v.max * .12); }},
    // The pike
    rk2snap: {name: 'Snap', aim: 'foe', noise: 'bite', say: n => `Hits one enemy for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rk2thrash: {name: 'Turns round', wait: 4, from: 1, aim: '', noise: 'wave', say: n => `There isn’t room. Everybody takes ${n(.55)}.`, do: h => h.foes().forEach(x => h.hit(x, .55))},
    rk2lurk: {name: 'Goes quiet', wait: 3, from: 1, aim: 'foe', noise: 'hide', if: calm, say: (n, u) => `On his next turn he comes up under somebody for ${n(2.2)}. Do ${u.brace} damage before then and he gets a mouthful of weed.`, do: (h, v) => wind(h, 'rk2gulp', v)},
    rk2gulp: {name: 'Comes up', aim: 'foe', noise: 'crunch', do: (h, v) => { delete v.fx.aimed; h.hit(v, 2.2); }},
    // Fen. He thinks it's a game, and then he doesn't.
    rk2play: {name: 'Wants to play', aim: 'foe', noise: 'bark', say: n => `Knocks somebody over for ${n(.5)}. He doesn’t mean anything by it.`, do: (h, v) => h.hit(v, .5)},
    rk2lick: {name: 'Licks somebody', wait: 2, aim: 'foe', noise: 'goo', say: () => 'Somebody on your side heals 20.', do: (h, v) => { h.mend(v, 20); h.say(v, 'Down, boy'); }},
    rk2know: {name: 'Stops wagging', once: 1, from: 3, aim: '', noise: 'lull', say: () => 'He’s worked out what the rope’s for.', do: h => { h.u.moves = ['rk2teeth', 'rk2pullrope', 'rk2howl']; Object.assign(h.u.cd, {rk2teeth: 0, rk2pullrope: 0, rk2howl: 1}); h.u.turns = 3; h.u.pow = Math.round(h.u.pow * 2.2); h.say(h.u, 'He knows'); }},
    rk2teeth: {name: 'Teeth', aim: 'foe', noise: 'bite', say: n => `Hits one enemy for ${n(1.15)}, and they bleed.`, do: (h, v) => { h.hit(v, 1.15); h.bleed(v, .2, 2); }},
    rk2pullrope: {name: 'Pulls at the rope', wait: 2, aim: '', noise: 'chains', say: n => `Everybody’s holding the other end. They all take ${n(.5)}.`, do: h => h.foes().forEach(x => h.hit(x, .5))},
    rk2howl: {name: 'Howls', wait: 4, aim: '', noise: 'roar', say: () => 'Everybody who can hear it hits softer for two turns.', do: h => h.foes().forEach(x => h.weak(x))},
    // Asgard's own
    rk2orders: {name: 'You heard the king', wait: 3, from: 1, aim: '', noise: 'assemble', say: n => `Everybody on their side gets a shield of ${n(.9)} and hits 30% harder next time.`, do: h => h.mine().forEach(x => { h.shield(x, h.u.pow * .9); x.fx.rally = Math.max(x.fx.rally || 0, 1.3); })},
    rk2gold: {name: 'The gold sword', aim: 'foe', noise: 'sword', say: n => `Hits one enemy for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rk2hears: {name: 'He heard that', wait: 3, aim: '', noise: 'sonar', say: n => `He knows what you’re going to do. A shield of ${n(1.6)}, and everybody’s next attack might miss.`, do: h => { h.shield(h.u, h.u.pow * 1.6); const [x] = h.shuffle(h.foes()); if (x) h.jinx(x); }},
    rk2blow: {name: 'Puts the horn to his mouth', wait: 5, from: 2, aim: '', noise: 'hide', if: calm, say: (n, u) => `On his next turn he blows it. Everybody takes ${n(1.1)} and loses their next turn. Do ${u.brace} damage before then and he has to put it down.`, do: h => wind(h, 'rk2blast')},
    rk2blast: {name: 'Blows it', aim: '', noise: 'airhorn', do: h => h.foes().forEach(x => { h.hit(x, 1.1); h.stun(x); })},
  });
  Object.assign(RK_FIGHT.HEROES, {
    'rk-frog': {hp: 84, pow: 18, spd: 66, crit: .12, moves: ['rk2tongue', 'rk2leap', 'rk2puff']},
    'rk-tansy': {hp: 66, pow: 14, spd: 84, crit: .1, dodge: .1, moves: ['rk2kick', 'rk2song']},
    'rk-bog': {hp: 96, pow: 11, spd: 34, crit: .05, armor: .1, moves: ['rk2wart', 'rk2still']},
  });
  Object.assign(RK_FIGHT.FOES, {
    rk2big: {name: 'Somebody bigger', hp: 190, pow: 25, spd: 50, armor: .05, moves: ['rkclub', 'rk2stamp']},
    rk2bigger: {name: 'Somebody bigger than that', hp: 280, pow: 28, spd: 46, armor: .05, big: 1, moves: ['rkclub', 'rk2stamp']},
    rk2biggest: {name: 'The biggest one they had', hp: 420, pow: 31, spd: 40, armor: .08, big: 1, brace: 80, turns: 2, moves: ['rkclub', 'rk2step', 'rk2stamp']},
    rk2farmer: {name: 'A farmer with a rake', hp: 52, pow: 13, spd: 52, moves: ['rk2rake']},
    rk2troll: {name: 'A rented troll', hp: 330, pow: 28, spd: 44, armor: .05, big: 1, turns: 2, moves: ['rkclub', 'rk2regrow', 'rk2stamp']},
    rk2nokk: {name: 'The Nokk', hp: 400, pow: 27, spd: 72, dodge: .06, big: 1, brace: 66, turns: 2, moves: ['rk2kickw', 'rk2under', 'rk2mist']},
    rk2elli: {name: 'Elli', hp: 110, pow: 40, spd: 99, p: ['nodown6'], big: 1, turns: 3, moves: ['rk2lean', 'rk2years', 'rk2cough']},
    rk2pike: {name: 'The pike', hp: 300, pow: 22, spd: 62, big: 1, brace: 34, turns: 2, moves: ['rk2snap', 'rk2lurk', 'rk2thrash']},
    rk2fen: {name: 'Fen', hp: 900, pow: 29, spd: 80, big: 1, turns: 2, moves: ['rk2play', 'rk2know', 'rk2lick']},
    rk2captain: {name: 'Captain of the Einherjar', hp: 260, pow: 25, spd: 58, armor: .1, big: 1, moves: ['rkswing', 'rk2orders', 'rkbrace']},
    rk2heim: {name: 'Heimdall', hp: 620, pow: 29, spd: 88, dodge: .08, armor: .08, big: 1, brace: 90, turns: 2, moves: ['rk2gold', 'rk2blow', 'rk2hears'], half: h => { h.u.pow = Math.round(h.u.pow * 1.12); h.say(h.u, 'Please don’t'); }},
  });
}


/* ---- Chapter 3: who turns up, and what they do. Written like heroes.js. ---- */
// What he can grab on the way through eleven walls: what it's called, and what it says on the way past. The move it turns into is rk3 and the same word.
const RK3_ITEMS = {
  pan: ['a frying pan', 'Hits hard. It goes BONG.'], sheet: ['somebody’s wet sheet', 'Goes over his head. He can’t see a thing.'], broom: ['a broom', 'It’s a broom.'], duck: ['a rubber duck', 'It squeaks.'],
  wcake: ['most of a wedding cake', 'Eat it. It’s very good for you.'], finger: ['a big foam finger with his own name on it', 'It makes him feel braver.'], book: ['a very heavy book', 'It’s nine hundred pages, with maps.'], chair: ['a chair', 'He’s seen this chair before.'],
  gas: ['a bottle of laughing gas', 'Everybody has a bit of it.'], dog: ['a small dog', 'It isn’t scared of anything.'], door: ['the door', 'You could stand behind it.'],
};
{
  const calm = B => !B.units.some(x => x.wind && x.hp > 0), has = (u, k) => !!u.p?.includes(k), rally = (h, x, y) => { x.fx.rally = Math.max(x.fx.rally || 0, y); h.say(x, 'Fired up'); }, down = (B, u) => B.units.some(x => x.side === u.side && x.hp <= 0 && !x.called && !x.gone);
  const wind = (h, then, v) => { h.u.wind = {then, left: 1, need: h.u.brace, of: h.u.brace, ...v && {at: v.i}}; if (v) v.fx.aimed = 2; h.out.push({i: h.u.i, wind: 1, then, ...v && {at: v.i}}); };
  const trouble = x => ['stun', 'slow', 'weak', 'mark', 'jinx', 'blind', 'bleed', 'shock'].some(k => x.fx[k]);
  Object.assign(RK_FIGHT.STUNTS, {
    // Dagny. She fishes.
    rk3gaff: {name: 'Boat hook', aim: 'foe', noise: 'staff', say: n => `Hits one enemy for ${n(1.05)}.`, do: (h, v) => h.hit(v, 1.05)},
    rk3net: {name: 'The net', wait: 3, aim: 'foe', noise: 'web', say: n => `Hits one enemy for ${n(.5)}, and they lose their next turn. If they were getting ready for something, it takes a lot out of it.`, do: (h, v) => { if (v.wind) v.wind.need = Math.max(1, v.wind.need - 45); h.hit(v, .5); if (v.hp > 0) h.stun(v); }},
    rk3tide: {name: 'Wait for it', wait: 3, aim: 'pal', noise: 'assemble', say: () => 'Somebody else goes right after her, and their next hit lands 40% harder.', do: (h, v) => { h.next(v); rally(h, v, 1.4); }},
    // Vend. A warrior.
    rk3can: {name: 'A can of something', aim: 'foe', noise: 'steel', throws: 1, say: n => `Hits one enemy for ${n(1)} and slows them. It’s been shaken.`, do: (h, v) => { h.hit(v, 1); h.slow(v); }},
    rk3snack: {name: 'B4', wait: 2, aim: 'ally', noise: 'buzzer', say: () => 'Somebody on your side gets a bag of chips, and a quarter of their health back.', do: (h, v) => h.mend(v, v.max * .25)},
    rk3order: {name: 'Out of order', wait: 3, aim: '', noise: 'shieldup', say: n => `Enemies have to go through him until his next turn. He takes half damage, and he’s got a shield of ${n(1)}.`, do: h => { h.u.fx.guard = 1; h.u.fx.dig = 1; h.shield(h.u, h.u.pow); h.say(h.u, 'Out of order'); }},
    // The girl
    rk3ask: {name: 'Asks him his name', aim: 'foe', noise: 'lull', say: () => 'He has to stop and think about it. He loses a turn. If he’s down to a third of his health, he remembers, and he goes home.', do: (h, v) => { if (v.hp <= v.max * .35 && !v.big) { h.say(v, 'He remembers'); h.raw(v, v.hp); } else { h.stun(v); h.say(v, 'What was it?'); } }},
    rk3lamp: {name: 'Holds up the lantern', wait: 3, aim: '', noise: 'heal', say: () => 'Everybody on your side gets back 18% of their health. The dead have to look away, so their next attacks miss.', do: h => { h.mine().forEach(x => { if (x.hp < x.max) h.mend(x, x.max * .18); }); h.foes().forEach(x => h.jinx(x)); }},
    rk3behind: {name: 'Gets behind her', wait: 2, aim: '', noise: 'hide', say: () => 'Nobody can find her until her next turn.', do: h => h.hide(h.u)},

    // The horse
    rk3hoof: {name: 'Both back feet', aim: 'foe', noise: 'kick', say: n => `Hits one enemy for ${n(1.1)}.`, do: (h, v) => h.hit(v, 1.1)},
    rk3gallop: {name: 'Runs at all of them', wait: 3, aim: '', noise: 'stomp', say: n => `Every enemy takes ${n(.7)}.`, do: h => h.foes().forEach(x => h.hit(x, .7))},
    rk3lean: {name: 'Stands in the way', wait: 3, aim: '', noise: 'shieldup', say: n => `Enemies have to go through him until his next turn, and he’s got a shield of ${n(1.2)}. He’s very large.`, do: h => { h.u.fx.guard = 1; h.shield(h.u, h.u.pow * 1.2); h.say(h.u, 'Large'); }},

    // Brunnhilde
    rk3spear: {name: 'Spear', aim: 'foe', noise: 'spear', through: u => has(u, 'rk3long'), say: (n, u) => `Hits one enemy for ${n(1)}.${has(u, 'rk3twice') ? ` Then again for ${n(.4)}.` : ''}${has(u, 'rk3long') ? ' It goes straight through armor and shields.' : ''}${has(u, 'rk3pick') ? ' 35% more if something’s already wrong with them.' : ''}`,
      do: (h, v) => { const m = has(h.u, 'rk3pick') && trouble(v) ? 1.35 : 1, o = {through: has(h.u, 'rk3long')}; h.hit(v, m, o); if (has(h.u, 'rk3twice') && v.hp > 0) h.hit(v, .4 * m, o); }},
    rk3over: {name: 'Down on them', wait: 2, aim: 'foe', noise: 'wings', through: () => true, say: (n, u) => `Goes over the top of whoever’s in the way, and hits one enemy for ${n(1.5)}.${has(u, 'rk3drop') ? ' It slows them.' : ''}${has(u, 'rk3again') ? ' If it knocks them out, she goes again.' : ''}`,
      do: (h, v) => { h.hit(v, 1.5); if (has(h.u, 'rk3drop')) h.slow(v); if (v.hp <= 0 && has(h.u, 'rk3again')) h.more('rk3again'); }},
    rk3carry: {name: 'Not today', wait: 3, aim: 'ally', noise: 'shieldup', say: (n, u) => `Somebody on her side gets a shield of ${n(1.4)}, and whatever’s wrong with them stops.${has(u, 'rk3lift') ? ' They heal 15%.' : ''}${has(u, 'rk3cloak') ? ' Nobody can find them until their next turn.' : ''}`,
      do: (h, v) => { h.cure(v); h.shield(v, h.u.pow * 1.4); if (has(h.u, 'rk3lift') && v.hp < v.max) h.mend(v, v.max * .15); if (has(h.u, 'rk3cloak')) h.hide(v); }},
    rk3throw: {name: 'Throws it', wait: 4, from: 1, aim: 'foe', noise: 'spear', throws: 1, say: n => `Hits one enemy for ${n(1.6)}, and whoever’s next to them for ${n(.8)}.`, do: (h, v) => { const near = h.beside(v); h.hit(v, 1.6); near.forEach(x => h.hit(x, .8)); }},
    rk3choose: {name: 'Chosen', wait: 5, from: 2, aim: 'foe', noise: 'necro', say: n => `Hits one enemy for ${n(1.9)}. If they’re under a third of their health, it’s ${n(3)}.`, do: (h, v) => h.hit(v, v.hp < v.max / 3 ? 3 : 1.9)},
    rk3sweep: {name: 'Low pass', wait: 4, from: 1, aim: '', noise: 'wings', say: n => `Hits every enemy for ${n(.75)}, and nobody can find her until her next turn.`, do: h => { h.foes().forEach(x => h.hit(x, .75)); h.hide(h.u); }},
    rk3nine: {name: 'All nine of them', once: 1, from: 1, aim: '', noise: 'wings', say: n => `Once a fight. She used to have eight sisters. Nine hits of ${n(.45)}, on whoever’s there.`, do: h => { for (let k = 0; k < 9; k++) { const [x] = h.shuffle(h.foes()); if (!x) break; h.hit(x, .45); } }},
    rk3raise: {name: 'Not yet', once: 1, aim: '', noise: 'revive', if: down, no: 'Nobody’s down', say: () => 'Once a fight. She goes and gets somebody who’s down, and she brings them back with half of their health.', do: h => { const x = h.B.units.find(x => x.side === h.u.side && x.hp <= 0 && !x.called && !x.gone); if (x) h.raise(x); }},
    rk3song: {name: 'The old song', once: 1, aim: '', noise: 'assemble', say: () => 'Once a fight. Everybody on her side heals a quarter of their health, and their next hit lands 40% harder.', do: h => h.mine().forEach(x => { if (x.hp < x.max) h.mend(x, x.max * .25); rally(h, x, 1.4); })},

    // Him, when he's on your side
    rk3smash: {name: 'Smash', aim: 'foe', noise: 'smash', say: n => `Hits one enemy for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rk3clap: {name: 'Claps', wait: 2, aim: '', noise: 'shockwave', say: n => `Hits every enemy for ${n(.7)}.`, do: h => h.foes().forEach(x => h.hit(x, .7))},
    rk3bothof: {name: 'One in each hand', wait: 3, aim: '', noise: 'smash', say: n => `Picks two of them up and knocks them together. ${n(1.1)} each, and they lose a turn.`, do: h => h.shuffle(h.foes()).slice(0, 2).forEach(x => { h.hit(x, 1.1); if (x.hp > 0) h.stun(x); })},

    // What he grabbed
    rk3pan: {name: 'The frying pan', wait: 2, aim: 'foe', noise: 'tink', say: n => `Hits him for ${n(1.6)}, and he hits softer for two turns. It goes BONG.`, do: (h, v) => { h.hit(v, 1.6); h.weak(v); h.say(v, 'BONG'); }},
    rk3sheet: {name: 'The wet sheet', wait: 4, aim: 'foe', noise: 'flap', say: () => 'It goes over his head. His next attack misses, and he hits softer for two turns.', do: (h, v) => { h.jinx(v); h.weak(v); h.say(v, 'Who turned the lights off'); }},
    rk3broom: {name: 'The broom', aim: 'foe', noise: 'staff', say: n => `Hits him for ${n(1.15)}. It’s a broom.`, do: (h, v) => h.hit(v, 1.15)},
    rk3duck: {name: 'The rubber duck', once: 1, aim: 'foe', noise: 'zip', say: () => 'Once a fight. It squeaks. He sits down to look at it, and he loses two turns.', do: (h, v) => { if (v.wind) { delete v.wind; h.say(v, 'Never mind'); } h.stun(v); v.fx.stun = Math.max(v.fx.stun || 0, 2); h.say(v, 'Squeak'); }},
    rk3wcake: {name: 'Most of a wedding cake', once: 1, aim: '', noise: 'heal', say: n => `Once a fight. He eats it. He gets back half of his health, and a shield of ${n(1.5)}.`, do: h => { h.mend(h.u, h.u.max * .5); h.shield(h.u, h.u.pow * 1.5); }},
    rk3finger: {name: 'The foam finger', wait: 3, aim: '', noise: 'banter', say: n => `He waves it. A shield of ${n(1)}, and his next hit lands 80% harder.`, do: h => { h.shield(h.u, h.u.pow); rally(h, h.u, 1.8); }},
    rk3book: {name: 'The heavy book', wait: 3, aim: 'foe', noise: 'thud', say: n => `Hits him for ${n(1.3)}, and he loses a turn. It’s got maps in it.`, do: (h, v) => { h.hit(v, 1.3); if (v.hp > 0) h.stun(v); }},
    rk3chair: {name: 'The chair', once: 1, aim: 'foe', noise: 'crash', say: n => `Once a fight. Hits him for ${n(4)}. It’s the one that my brother was sold for.`, do: (h, v) => h.hit(v, 4)},
    rk3gas: {name: 'The laughing gas', once: 1, aim: 'foe', noise: 'gas', say: () => 'Once a fight. They both get a noseful. He forgets his best moves for three turns, and he hits softer.', do: (h, v) => { h.blank(v, 3, 'Ha ha'); h.weak(v); h.say(h.u, 'Ha ha'); }},
    rk3dog: {name: 'The small dog', wait: 3, aim: 'foe', noise: 'bark', say: n => `It bites his ankle for ${n(.6)}, and it won’t let go. He bleeds, and his next attack misses.`, do: (h, v) => { h.hit(v, .6); h.bleed(v, .25, 3); h.jinx(v); }},
    rk3door: {name: 'The door', wait: 3, aim: '', noise: 'shieldup', say: n => `He stands behind it. A shield of ${n(2.6)}. If somebody knocks, he doesn’t answer.`, do: h => h.shield(h.u, h.u.pow * 2.6)},

    // From the drain
    rk3slop: {name: 'Slops over somebody', aim: 'foe', noise: 'goo', say: n => `Hits one enemy for ${n(1)} and slows them.`, do: (h, v) => { h.hit(v, 1); h.slow(v); }},
    rk3gurgle: {name: 'Gurgles', wait: 3, from: 1, aim: 'foe', noise: 'groan', if: calm, say: (n, u) => `On its next turn somebody goes down the drain for ${n(2)}, and they lose a turn. Do ${u.brace} damage before then and it burps.`, do: (h, v) => wind(h, 'rk3plug', v)},
    rk3plug: {name: 'Down the drain', aim: 'foe', noise: 'wave', do: (h, v) => { delete v.fx.aimed; h.hit(v, 2); if (v.hp > 0) h.stun(v); }},
    rk3burst: {name: 'Backs up', wait: 4, from: 2, aim: '', noise: 'wave', say: n => `Everybody takes ${n(.55)}.`, do: h => h.foes().forEach(x => h.hit(x, .55))},
    rk3nip: {name: 'Nips', aim: 'foe', noise: 'bite', say: n => `Hits one enemy for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rk3cling: {name: 'Hangs on', wait: 3, aim: 'foe', noise: 'crunch', say: n => `Hits one enemy for ${n(.6)}, and they bleed.`, do: (h, v) => { h.hit(v, .6); h.bleed(v, .3, 2); }},
    // The Ushers
    rk3hook: {name: 'The hook', aim: 'foe', noise: 'staff', say: n => `Pulls somebody off by the neck. ${n(1)}, and they’re slowed.`, do: (h, v) => { h.hit(v, 1); h.slow(v); }},
    rk3louder: {name: 'LOUDER, PLEASE', wait: 3, from: 1, aim: '', noise: 'flap', say: () => 'Everybody on their side hits 35% harder next time.', do: h => h.mine().forEach(x => rally(h, x, 1.35))},
    rk3quietly: {name: 'NO TALKING', wait: 3, aim: 'foe', noise: 'hide', say: () => 'Somebody can only use their first move for two turns.', do: (h, v) => h.blank(v, 2, 'No talking')},
    rk3bell: {name: 'LAST CALL', wait: 4, from: 2, aim: '', noise: 'buzzer', say: n => `Everybody takes ${n(.65)}.`, do: h => h.foes().forEach(x => h.hit(x, .65))},
    // The champion
    rk3jab: {name: 'Spear', aim: 'foe', noise: 'spear', say: n => `Hits one enemy for ${n(1)}. She isn’t trying very hard.`, do: (h, v) => h.hit(v, 1)},
    rk3up: {name: 'Goes up', wait: 3, from: 1, aim: 'foe', noise: 'wings', if: calm, say: (n, u) => `On her next turn she comes down on somebody for ${n(2)}. Do ${u.brace} damage before then and she has to land.`, do: (h, v) => wind(h, 'rk3land', v)},
    rk3land: {name: 'Comes down', aim: 'foe', noise: 'smash', do: (h, v) => { delete v.fx.aimed; h.hit(v, 2); }},
    rk3yawn: {name: 'Yawns', wait: 3, from: 1, aim: '', noise: 'lull', say: n => `A shield of ${n(1.5)}. It’s also quite insulting, so everybody hits softer for two turns.`, do: h => { h.shield(h.u, h.u.pow * 1.5); h.foes().forEach(x => h.weak(x)); }},
    // The road down
    rk3cold: {name: 'Cold hands', aim: 'foe', noise: 'freeze', say: n => `Hits one enemy for ${n(.95)} and slows them.`, do: (h, v) => { h.hit(v, .95); h.slow(v); }},
    rk3near: {name: 'Comes closer to the light', wait: 3, from: 1, aim: 'foe', noise: 'wind', say: n => `Hits the girl for ${n(.8)}, wherever she is.`, do: (h, v) => { const x = h.foes().find(x => x.id === 'rk-girl') || v; h.hit(x, .8); }},
    rk3breathe: {name: 'Breathes in', wait: 4, from: 1, aim: '', noise: 'wind', if: calm, say: (n, u) => `On its next turn it blows the lantern out. Everybody takes ${n(1.2)} and is slowed. Do ${u.brace} damage before then and it forgets.`, do: h => wind(h, 'rk3snuff')},
    rk3snuff: {name: 'Blows the lantern out', aim: '', noise: 'storm', do: h => h.foes().forEach(x => { h.hit(x, 1.2); h.slow(x); })},
    // Hob and Nob
    rk3hob: {name: 'Hob hits somebody', aim: 'foe', noise: 'smash', say: n => `Hits one enemy for ${n(1.15)}.`, do: (h, v) => h.hit(v, 1.15)},
    rk3nob: {name: 'Nob says sorry', wait: 2, aim: 'foe', noise: 'heal', say: () => 'He feels awful about it. Somebody on your side gets back 15.', do: (h, v) => { if (v.hp < v.max) h.mend(v, 15); h.say(v, 'Sorry'); }},
    rk3stomp: {name: 'Falls over somebody', wait: 3, from: 1, aim: '', noise: 'quake', say: n => `One of them went left. Everybody takes ${n(.6)}.`, do: h => h.foes().forEach(x => h.hit(x, .6))},
    rk3argue: {name: 'They stop to argue', wait: 3, from: 1, aim: '', noise: 'banter', say: () => 'It’s about whose turn it was. Everybody hits them 25% harder until it’s settled.', do: h => { h.mark(h.u); h.say(h.u, 'It was MY turn'); }},
    // Him
    rk3hsmash: {name: 'Smash', aim: 'foe', noise: 'smash', say: n => `Hits one enemy for ${n(1)}. He hits 8% harder for every time that he’s been hit.`, do: (h, v) => h.hit(v, 1)},
    rk3hclap: {name: 'Claps', wait: 3, from: 1, aim: '', noise: 'shockwave', say: n => `Everybody takes ${n(.7)}, and they hit softer for two turns. Their ears are ringing.`, do: h => h.foes().forEach(x => { h.hit(x, .7); h.weak(x); })},
    rk3hjump: {name: 'Jumps', wait: 3, from: 1, aim: 'foe', noise: 'grow', if: calm, say: (n, u) => `He goes up out of sight. On his next turn he comes down for ${n(2)}. Do ${u.brace} damage before then and he misses.`, do: (h, v) => wind(h, 'rk3hland', v)},
    rk3hland: {name: 'Comes down', aim: 'foe', noise: 'quake', do: (h, v) => { delete v.fx.aimed; h.hit(v, 2); }},
    // The Crowd
    rk3lash: {name: 'Lick', aim: 'foe', noise: 'whip', say: n => `Hits one enemy for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rk3taste: {name: 'Gets a taste', wait: 3, from: 1, aim: 'foe', noise: 'goo', say: n => `Hits one enemy for ${n(1.3)}, and it heals itself.`, do: (h, v) => { h.hit(v, 1.3); h.mend(h.u, h.u.max * .15); }},
    // Loki, when he's come to take you home
    rk3lknife: {name: 'A small knife', aim: 'foe', noise: 'knife', say: n => `Hits you for ${n(1)}. He says sorry.`, do: (h, v) => h.hit(v, 1)},
    rk3lwhich: {name: 'Which one’s him?', wait: 3, aim: '', noise: 'mystic', say: () => 'You can’t tell which one’s real. Your next attack misses.', do: h => h.foes().forEach(x => h.jinx(x))},
    rk3lplease: {name: 'Please', wait: 3, from: 1, aim: 'foe', noise: 'lull', say: () => 'He says that your mother asked him to. You hit softer for two turns.', do: (h, v) => { h.weak(v); h.say(v, 'Please'); }},
  });
  Object.assign(RK_FIGHT.HEROES, {
    'rk-dagny': {hp: 125, pow: 24, spd: 80, crit: .14, dodge: .05, moves: ['rk3gaff', 'rk3net', 'rk3tide']},
    'rk-vend': {hp: 185, pow: 20, spd: 28, crit: .05, armor: .15, moves: ['rk3can', 'rk3snack', 'rk3order']},
    'rk-girl': {hp: 130, pow: 10, spd: 88, crit: 0, dodge: .12, moves: ['rk3ask', 'rk3lamp', 'rk3behind']},
    'rk-brunn': {hp: 152, pow: 27, spd: 78, crit: .12, moves: ['rk3spear', 'rk3over', 'rk3carry']},
    'rk-valk': {hp: 210, pow: 40, spd: 92, crit: .15, dodge: .05, moves: ['rk3spear', 'rk3over', 'rk3carry', 'rk3sweep']},          // the same person a thousand years earlier, with a horse
    'rk-biscuit': {hp: 190, pow: 27, spd: 96, crit: .08, moves: ['rk3hoof', 'rk3gallop', 'rk3lean']},
    'rk-hulk': {hp: 460, pow: 40, spd: 62, crit: .1, armor: .15, p: ['temper'], moves: ['rk3smash', 'rk3clap', 'rk3bothof']},
  });
  Object.assign(RK_FIGHT.FOES, {
    rk3drain: {name: 'Something from the drain', hp: 360, pow: 25, spd: 50, big: 1, brace: 60, turns: 2, moves: ['rk3slop', 'rk3gurgle', 'rk3burst']},
    rk3louse: {name: 'A drain louse', hp: 56, pow: 16, spd: 84, moves: ['rk3nip', 'rk3cling']},
    rk3usher: {name: 'An Usher', hp: 135, pow: 22, spd: 62, moves: ['rk3hook', 'rk3quietly']},
    rk3head: {name: 'The Head Usher', hp: 330, pow: 26, spd: 66, armor: .05, big: 1, turns: 2, moves: ['rk3hook', 'rk3louder', 'rk3bell']},
    rk3val: {name: 'Brunnhilde', hp: 640, pow: 29, spd: 90, dodge: .06, armor: .05, big: 1, brace: 70, turns: 2, moves: ['rk3jab', 'rk3up', 'rk3yawn'], half: h => { h.u.pow = Math.round(h.u.pow * 1.12); h.say(h.u, 'She’s awake now'); }},
    rk3lost: {name: 'Somebody who got lost', hp: 92, pow: 14, spd: 46, moves: ['rk3cold', 'rk3near']},
    rk3oldest: {name: 'The first one who got lost', hp: 330, pow: 17, spd: 52, big: 1, brace: 58, turns: 2, moves: ['rk3cold', 'rk3breathe', 'rk3near']},
    rk3hobnob: {name: 'Hob and Nob', hp: 620, pow: 30, spd: 48, armor: .05, big: 1, turns: 3, moves: ['rk3hob', 'rk3argue', 'rk3stomp', 'rk3nob']},
    rk3hulk: {name: 'Hulk', hp: 999, pow: 32, spd: 70, armor: .15, p: ['temper', 'nodown6'], big: 1, turns: 2, moves: ['rk3hsmash', 'rk3hclap']},
    rk3hulk2: {name: 'Hulk', hp: 820, pow: 30, spd: 70, armor: .1, p: ['temper'], big: 1, brace: 74, turns: 2, moves: ['rk3hsmash', 'rk3hjump', 'rk3hclap'], half: h => { h.u.pow = Math.round(h.u.pow * 1.1); h.say(h.u, 'LOUDER'); }},
    rk3tongue: {name: 'One of its tongues', hp: 130, pow: 23, spd: 70, moves: ['rk3lash', 'rk3taste']},
    rk3lokif: {name: 'Loki', hp: 420, pow: 26, spd: 96, dodge: .1, big: 1, turns: 1, moves: ['rk3lknife', 'rk3lwhich', 'rk3lplease']},
  });
  // Brunnhilde's three paths
  RK_FIGHT.TREES['rk-brunn'] = {paths: [
    ['Spear', '#c8553a', 'One clean hit, and then the next one', [
      ['rk3twice', 'Follow through', 'Spear hits a second time for less.'],
      ['keen', 'Good eyes', '10% more chance of a critical hit.'], ['bigger', 'The bigger they are', '25% harder against anyone with more health than she has.'],
      ['rk3long', 'The long end', 'Spear goes straight through armor and shields.'], ['steady', 'Doesn’t hurry', '12% more chance of a critical hit.'],
      ['rk3throw', 'Throws it', 'One big hit, and it goes on into whoever’s next to them.'],
      ['deeper', 'Knows where to put it', 'Her critical hits do double.'], ['scent', 'Knows when it’s over', '25% harder against anyone under half their health.'],
      ['rk3choose', 'Chosen', 'One huge hit. It’s much worse if they’re nearly finished.']]],
    ['Ride', '#86a3b4', 'She hasn’t got the horse anymore. She fights as if she has', [
      ['rk3drop', 'Lands on them', 'Down on them slows whoever it hits.'],
      ['updraft', 'Light on her feet', 'Faster, and 8% of hits miss her.'], ['ahead', 'First one there', '20% harder against anyone who hasn’t had their turn yet this round.'],
      ['rk3again', 'And up again', 'When Down on them knocks someone out, she goes again.'], ['limber', 'Never where they swing', '10% of hits miss her.'],
      ['rk3sweep', 'Low pass', 'Hits every enemy, and then nobody can find her.'],
      ['swingby', 'On the way past', 'When a hit misses her, she hits back.'], ['gotaway', 'Missed', 'When a hit misses her, her next attack lands 40% harder.'],
      ['rk3nine', 'All nine of them', 'Once a fight. Nine hits, on whoever’s there.']]],
    ['Carry', '#d6a84f', 'She isn’t leaving anybody down there again', [
      ['rk3lift', 'Up you come', 'Not today heals them as well.'],
      ['thick', 'Three hundred years of this', '25 more health.'], ['low', 'Under her wing', 'Her whole side starts every fight with a shield of 20.'],
      ['rk3cloak', 'Under the cloak', 'After Not today, nobody can find them until their next turn.'], ['built', 'Old armor', 'She takes 10% less from every hit.'],
      ['rk3raise', 'Not yet', 'Once a fight. She goes and gets somebody who’s down.'],
      ['jackets', 'Stay close', 'Everyone on her side takes 6% less.'], ['wholet', 'All of you', 'Everyone on her side hits 10% harder while nobody’s down.'],
      ['rk3song', 'The old song', 'Once a fight. Everybody heals, and hits harder next time.']]],
  ], both: [
    ['rk3pick', 'Picks her moment', 'Spear does 35% more to anybody who’s already in trouble.', 0, 1],
    ['alone', 'She owes them one', '20% harder for every friend who’s down.', 0, 2],
    ['first', 'Already moving', 'Her whole side goes first in round 1.', 1, 2]]};
}


/* ---- Chapter 4: who turns up, and what they do. Written like heroes.js. ---- */
{
  const calm = B => !B.units.some(x => x.wind && x.hp > 0), rally = (h, x, y) => { x.fx.rally = Math.max(x.fx.rally || 0, y); h.say(x, 'Fired up'); };
  const wind = (h, then, v) => { h.u.wind = {then, left: 1, need: h.u.brace, of: h.u.brace, ...v && {at: v.i}}; if (v) v.fx.aimed = 2; h.out.push({i: h.u.i, wind: 1, then, ...v && {at: v.i}}); };
  const home = (h, v, part, says) => { if (v.hp <= v.max * part && !v.big) { h.say(v, says); h.raw(v, v.hp); return true; } };          // he isn't beaten, he's gone home
  Object.assign(RK_FIGHT.STUNTS, {
    // Mother
    rk4shuttle: {name: 'Shuttle', aim: 'foe', noise: 'whip', throws: 1, say: n => `It’s off her loom. Hits one enemy for ${n(1)}, and somebody else on the way back for ${n(.5)}.`, do: (h, v) => { const [other] = h.shuffle(h.foes().filter(x => x !== v)); h.hit(v, 1); if (other) h.hit(other, .5); }},
    rk4brow: {name: 'One eyebrow', wait: 3, aim: 'foe', noise: 'lull', say: () => 'She raises it at somebody. They lose their next turn. If they were getting ready for something, they think better of it.', do: (h, v) => { if (v.wind) { delete v.wind; h.say(v, 'Sorry'); } h.stun(v); }},
    rk4gohome: {name: 'Go home, dear', wait: 2, aim: 'foe', noise: 'banter', say: n => `If he’s down to half of his health, he goes home to his mother. If he isn’t, he takes ${n(.9)} and hits softer for two turns.`, do: (h, v) => { if (!home(h, v, .5, 'Yes, ma’am')) { h.hit(v, .9); h.weak(v); } }},
    rk4blanket: {name: 'A blanket', wait: 2, aim: 'ally', noise: 'heal', say: n => `Somebody on her side heals 20% of their health, and gets a shield of ${n(1)}.`, do: (h, v) => { if (v.hp < v.max) h.mend(v, v.max * .2); h.shield(v, h.u.pow); }},
    // The cradles
    rk4scream: {name: 'He SCREAMS', wait: 2, aim: '', noise: 'storm', say: n => `He’s one year old, and he’s going to be the god of thunder. Every enemy takes ${n(1.1)}.`, do: h => h.foes().forEach(x => h.hit(x, 1.1))},
    rk4giggle: {name: 'Somebody giggles', aim: 'foe', noise: 'lull', say: n => `He can’t hit somebody who’s giggling at him. He takes ${n(.7)}, and his next attack misses.`, do: (h, v) => { h.hit(v, .7); h.jinx(v); }},
    rk4doze: {name: 'Back to sleep', wait: 3, aim: '', noise: 'heal', say: n => `Both of them drop off. They heal 15%, and get a shield of ${n(1.6)}.`, do: h => { if (h.u.hp < h.u.max) h.mend(h.u, h.u.max * .15); h.shield(h.u, h.u.pow * 1.6); }},
    // Hela
    rk4bed: {name: 'Back to bed', aim: 'foe', noise: 'lull', say: n => `Hits one enemy for ${n(1)}. If that leaves him with under a third of his health, he goes back to bed.`, do: (h, v) => { h.hit(v, 1); if (v.hp > 0) home(h, v, .34, 'All right'); }},
    rk4lampl: {name: 'Holds up the lantern', wait: 3, aim: '', noise: 'heal', say: () => 'Everybody on your side gets back 14% of their health. The dead have to look away, so their next attacks miss.', do: h => { h.mine().forEach(x => { if (x.hp < x.max) h.mend(x, x.max * .14); }); h.foes().forEach(x => h.jinx(x)); }},
    rk4rules: {name: 'House rules', wait: 3, aim: '', noise: 'shieldup', say: n => `No pushing. Enemies have to go through her until her next turn, she takes half damage, and she’s got a shield of ${n(1)}.`, do: h => { h.u.fx.guard = 1; h.u.fx.dig = 1; h.shield(h.u, h.u.pow); h.say(h.u, 'No pushing'); }},
    // The ones he remembered
    rk4flag: {name: 'Holds the flag up', wait: 3, aim: '', noise: 'assemble', say: () => 'Everybody else on your side hits 30% harder next time. He’s very good at it.', do: h => h.mine().forEach(x => x !== h.u && rally(h, x, 1.3))},
    rk4told: {name: 'I did say', wait: 2, aim: 'foe', noise: 'mystic', say: () => 'She’s seen what somebody’s about to do. Their next attack misses, and everybody hits them 25% harder.', do: (h, v) => { h.jinx(v); h.mark(v); }},
    // The Warriors Three and a dragon
    rk4sad: {name: 'The sad one', wait: 2, aim: 'foe', noise: 'lull', through: () => true, say: n => `He sings it. It’s got nineteen verses, and the horse dies. ${n(2.1)}, and it goes straight through armor and shields.`, do: (h, v) => h.hit(v, 2.1, {through: 1})},
    rk4onion: {name: 'An onion', wait: 2, aim: 'foe', noise: 'crunch', say: n => `It’s a very big onion. ${n(1.4)}, and it can’t see properly, so its next attack misses.`, do: (h, v) => { h.hit(v, 1.4); h.jinx(v); }},
    rk4pat: {name: 'Pats it', wait: 3, aim: 'foe', noise: 'thud', say: n => `He doesn’t say anything. He just pats it. ${n(1)}, and it loses a turn.`, do: (h, v) => { h.hit(v, 1); if (v.hp > 0) h.stun(v); }},

    // The king of the giants
    rk4axe: {name: 'Axe', aim: 'foe', noise: 'smash', say: n => `Hits one enemy for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rk4lift: {name: 'Lifts it up', wait: 3, aim: 'foe', noise: 'grow', if: calm, say: (n, u) => `On his next turn it comes down on somebody for ${n(2.1)}. Do ${u.brace} damage before then, or raise an eyebrow, and he puts it down.`, do: (h, v) => wind(h, 'rk4chop', v)},
    rk4chop: {name: 'Brings it down', aim: 'foe', noise: 'quake', do: (h, v) => { delete v.fx.aimed; h.hit(v, 2.1); }},
    // A goose, some stairs and a cold
    rk4peck: {name: 'Peck', aim: 'foe', noise: 'bite', say: n => `Hits one enemy for ${n(1)}. It’s a goose.`, do: (h, v) => h.hit(v, 1)},
    rk4honk: {name: 'HONK', wait: 3, aim: '', noise: 'airhorn', say: () => 'Everybody hits softer for two turns.', do: h => h.foes().forEach(x => h.weak(x))},
    rk4chase: {name: 'Goes for the ankles', wait: 2, aim: 'foe', noise: 'flap', say: n => `Two hits of ${n(.7)}. Whoever it is, they’re slowed.`, do: (h, v) => { h.hit(v, .7); if (v.hp > 0) h.hit(v, .7); if (v.hp > 0) h.slow(v); }},
    rk4splint: {name: 'A splinter', aim: 'foe', noise: 'crunch', say: n => `Hits one enemy for ${n(.7)}, and they bleed.`, do: (h, v) => { h.hit(v, .7); h.bleed(v, .2, 2); }},
    rk4creak: {name: 'Creaks', wait: 2, aim: 'foe', noise: 'groan', if: calm, say: (n, u) => `On their next turn somebody falls all the way down for ${n(2)}, and loses a turn. Do ${u.brace} damage before then and they stop it.`, do: (h, v) => wind(h, 'rk4fall', v)},
    rk4fall: {name: 'The third one from the top', aim: 'foe', noise: 'crash', do: (h, v) => { delete v.fx.aimed; h.hit(v, 2); if (v.hp > 0) h.stun(v); }},
    rk4achoo: {name: 'ACHOO', aim: '', noise: 'gas', say: n => `Everybody takes ${n(.5)}.`, do: h => h.foes().forEach(x => h.hit(x, .5))},
    rk4bunged: {name: 'Gives it to somebody', wait: 3, aim: 'foe', noise: 'goo', say: () => 'They’re all bunged up. They can only use their first move for two turns.', do: (h, v) => h.blank(v, 2, 'Bunged up')},
    // The Ironwood
    rk4branch: {name: 'A branch', aim: 'foe', noise: 'steel', say: n => `They’re iron. Hits one enemy for ${n(1)}, and they bleed.`, do: (h, v) => { h.hit(v, 1); h.bleed(v, .2, 2); }},
    rk4howl: {name: 'Calls them', wait: 4, from: 2, aim: '', noise: 'roar', say: () => 'Another wolf comes. She’s got plenty.', do: h => h.call(['rk4iron'])},
    rk4count: {name: 'Starts to count', wait: 3, aim: '', noise: 'drums', if: calm, say: (n, u) => `“One.” On her next turn she hits three times, for ${n(1.2)} each. Do ${u.brace} damage before then and she loses count.`, do: h => wind(h, 'rk4three')},
    rk4three: {name: 'One. Two. Three', aim: '', noise: 'smash', do: h => { for (let k = 0; k < 3; k++) { const [x] = h.shuffle(h.foes()); if (x) h.hit(x, 1.2); } }},
    // The ones who want to go home
    rk4push: {name: 'Pushes', aim: 'foe', noise: 'thud', say: n => `Hits one enemy for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rk4please: {name: 'Please', wait: 3, aim: 'foe', noise: 'lull', say: () => 'He says that he’s only got one thing left to tell somebody. You hit softer for two turns.', do: (h, v) => { h.weak(v); h.say(v, 'Please'); }},
    rk4shove: {name: 'Out of my way', aim: 'foe', noise: 'smash', say: n => `Hits one enemy for ${n(1.05)}.`, do: (h, v) => h.hit(v, 1.05)},
    rk4breath: {name: 'Takes a big breath', wait: 3, aim: '', noise: 'wind', if: calm, say: (n, u) => `On his next turn he tells everybody who he is. ${n(1.1)} each, and they hit softer for two turns. Do ${u.brace} damage before then and he starts to cough.`, do: h => wind(h, 'rk4doyou')},
    rk4doyou: {name: 'DO YOU KNOW WHO I AM?', aim: '', noise: 'roar', do: h => h.foes().forEach(x => { h.hit(x, 1.1); h.weak(x); })},
    // A dragon
    rk4claw: {name: 'Claw', aim: 'foe', noise: 'claw', say: n => `Hits one enemy for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rk4sniff: {name: 'I’M NOT CRYING', wait: 3, aim: '', noise: 'shieldup', say: n => `It isn’t. It gets a shield of ${n(1.6)}.`, do: h => { h.shield(h.u, h.u.pow * 1.6); h.say(h.u, 'It’s the smoke'); }},
    rk4inhale: {name: 'Breathes in', wait: 3, aim: '', noise: 'wind', if: calm, say: (n, u) => `On its next turn everybody gets breathed on for ${n(1.3)}, and they burn. Do ${u.brace} damage before then and it’s only a sob.`, do: h => wind(h, 'rk4fire')},
    rk4fire: {name: 'Fire', aim: '', noise: 'fire', do: h => h.foes().forEach(x => { h.hit(x, 1.3); h.burn(x, .2, 2); })},
    // My brother
    rk4hits: {name: 'Hits you', aim: 'foe', noise: 'punch', say: n => `Hits you for ${n(1)}.`, do: (h, v) => h.hit(v, 1)},
    rk4stops: {name: 'Stops', wait: 2, aim: '', noise: 'lull', say: () => 'He’s got his fist up. He doesn’t do anything with it.', do: h => h.say(h.u, ['Why?', 'Why didn’t you say?', 'She asked you if you were cold'][(h.u.rk4n = (h.u.rk4n ?? -1) + 1) % 3])},
    rk4both: {name: 'Both of them', wait: 2, aim: 'foe', noise: 'smash', say: n => `Hits you with both hands for ${n(1.5)}.`, do: (h, v) => h.hit(v, 1.5)},
    // Everybody you ever lied to
    rk4slap: {name: 'A slap', aim: 'foe', noise: 'whip', say: n => `Hits you for ${n(1)}. That’s fair.`, do: (h, v) => h.hit(v, 1)},
    rk4said: {name: 'You said', wait: 3, aim: 'foe', noise: 'banter', say: () => 'They tell you what you said. You hit softer for two turns.', do: (h, v) => { h.weak(v); h.say(h.u, ['You said it was gold', 'You said you’d write', 'You said it was a horse', 'You said you were him'][Math.random() * 4 | 0]); }},
    rk4refund: {name: 'Wants his money back', wait: 3, aim: 'foe', noise: 'smash', say: n => `Hits you for ${n(1.5)}, and slows you.`, do: (h, v) => { h.hit(v, 1.5); h.slow(v); }},
  });
  Object.assign(RK_FIGHT.HEROES, {
    'rk-frigga': {hp: 185, pow: 34, spd: 82, crit: .1, dodge: .05, moves: ['rk4shuttle', 'rk4brow', 'rk4gohome', 'rk4blanket']},
    'rk-cradles': {hp: 180, pow: 24, spd: 60, crit: 0, moves: ['rk4giggle', 'rk4scream', 'rk4doze']},
    'rk-hela': {hp: 230, pow: 34, spd: 76, crit: .08, armor: .1, moves: ['rk4bed', 'rk4lampl', 'rk4rules']},
    'rk-bersi': {hp: 150, pow: 24, spd: 56, crit: .05, moves: ['rkclub', 'rk4flag', 'rkbrace']},
    'rk-gudrun': {hp: 125, pow: 21, spd: 66, crit: .05, moves: ['rkshard', 'rk4told', 'rkchant']},
    'rk-hrun': {hp: 330, pow: 36, spd: 50, crit: .05, armor: .1, moves: ['rkmaul', 'rkstone', 'rkquake']},
  });
  Object.assign(RK_FIGHT.FOES, {
    rk4thrym: {name: 'King Thrym', hp: 330, pow: 27, spd: 46, armor: .05, big: 1, brace: 60, turns: 2, moves: ['rk4axe', 'rk4lift'], half: h => { h.u.pow = Math.round(h.u.pow * .75); h.say(h.u, 'He’s seen the cradles'); }},
    rk4goose: {name: 'A goose', hp: 150, pow: 25, spd: 99, dodge: .12, moves: ['rk4peck', 'rk4honk', 'rk4chase']},
    rk4stairs: {name: 'The back stairs', hp: 330, pow: 27, spd: 24, armor: .15, big: 1, brace: 62, turns: 2, moves: ['rk4splint', 'rk4creak']},
    rk4sneeze: {name: 'A cold', hp: 135, pow: 21, spd: 68, moves: ['rk4achoo', 'rk4bunged']},
    rk4iron: {name: 'An iron wolf', hp: 140, pow: 25, spd: 84, armor: .15, moves: ['rkbite', 'rkpounce']},
    rk4ang: {name: 'The old woman', hp: 560, pow: 30, spd: 66, big: 1, brace: 74, turns: 2, moves: ['rk4branch', 'rk4count', 'rk4howl'], half: h => { h.u.pow = Math.round(h.u.pow * 1.12); h.say(h.u, 'Go on, then'); }},
    rk4shade: {name: 'Somebody who wants to go home', hp: 130, pow: 22, spd: 56, moves: ['rk4push', 'rk4please']},
    rk4gorm: {name: 'King Gorm', hp: 430, pow: 27, spd: 60, big: 1, brace: 64, turns: 2, moves: ['rk4shove', 'rk4breath']},
    rk4dragon: {name: 'A dragon', hp: 640, pow: 30, spd: 44, armor: .15, big: 1, brace: 66, turns: 2, moves: ['rk4claw', 'rk4inhale', 'rk4sniff'], half: h => h.say(h.u, 'It’s got something in its eye')},
    rk4thor: {name: 'Thor', hp: 999, pow: 34, spd: 60, big: 1, turns: 2, p: ['nodown6'], moves: ['rk4hits', 'rk4both', 'rk4stops']},
    rk4fib: {name: 'Somebody you lied to', hp: 130, pow: 23, spd: 62, moves: ['rk4slap', 'rk4said']},
    rk4buyer: {name: 'The man who bought the bridge', hp: 380, pow: 28, spd: 54, big: 1, turns: 2, moves: ['rk4slap', 'rk4refund', 'rk4said']},
  });
}


/* ---- Chapter 5: who turns up, and what they do. Written like heroes.js. ---- */
{
  const calm = B => !B.units.some(x => x.wind && x.hp > 0), rally = (h, x, y) => { x.fx.rally = Math.max(x.fx.rally || 0, y); h.say(x, 'Fired up'); };
  const wind = (h, then, v) => { h.u.wind = {then, left: 1, need: h.u.brace, of: h.u.brace, ...v && {at: v.i}}; if (v) v.fx.aimed = 2; h.out.push({i: h.u.i, wind: 1, then, ...v && {at: v.i}}); };
  const SPEARS = ['That’s one', 'That’s two', 'That’s three', 'That’s four', 'That’s five', 'That’s six'];
  Object.assign(RK_FIGHT.STUNTS, {
    // Somebody's grandmother
    rk5clip: {name: 'A clip round the ear', aim: 'foe', noise: 'punch', say: n => `Hits one enemy for ${n(1)}. She’d do it to anybody.`, do: (h, v) => h.hit(v, 1)},
    rk5ladle: {name: 'Lifts the ladle', wait: 3, aim: 'foe', noise: 'grow', if: calm, say: (n, u) => `On her next turn somebody gets it for ${n(2)}, and loses a turn. Do ${u.brace} damage before then and she goes to see to the soup.`, do: (h, v) => wind(h, 'rk5clonk', v)},
    rk5clonk: {name: 'CLONK', aim: 'foe', noise: 'steel', do: (h, v) => { delete v.fx.aimed; h.hit(v, 2); if (v.hp > 0) h.stun(v); }},
    rk5eat: {name: 'Eat your soup', wait: 3, from: 2, aim: '', noise: 'heal', say: () => 'Both of her boys get back 20% of their health.', do: h => h.mine().forEach(x => { if (x.hp < x.max) h.mend(x, x.max * .2); })},
    rk5lump: {name: 'Bumps into you', aim: 'foe', noise: 'thud', say: n => `Hits one enemy for ${n(1)}. He says sorry.`, do: (h, v) => { h.hit(v, 1); h.say(h.u, 'Sorry'); }},
    rk5sits: {name: 'Sits on somebody', wait: 3, aim: 'foe', noise: 'quake', say: n => `Hits one enemy for ${n(.9)}. They lose a turn, because he’s sitting on them.`, do: (h, v) => { h.hit(v, .9); if (v.hp > 0) h.stun(v); }},
    rk5tells: {name: '“GRAN!”', wait: 4, from: 2, aim: '', noise: 'airhorn', say: () => 'He’s telling. She hits 35% harder next time.', do: h => { const g = h.mine().find(x => x.id === 'rk5gran'); if (g) rally(h, g, 1.35); }},
    // Volstagg, asleep
    rk5hams: {name: 'A ham in each hand', aim: 'foe', noise: 'flurry', say: n => `Two hits of ${n(.6)}.`, do: (h, v) => { h.hit(v, .6); if (v.hp > 0) h.hit(v, .6); }},
    rk5snore: {name: 'Snores', wait: 3, aim: '', noise: 'groan', say: () => 'You can’t hear yourself think. Everybody goes slower, and hits softer for a turn.', do: h => h.foes().forEach(x => { h.slow(x); h.weak(x, 1); })},
    rk5deep: {name: 'A deep breath', wait: 3, aim: 'foe', noise: 'wind', if: calm, say: (n, u) => `On his next turn he rolls over on somebody for ${n(1.9)}, and a bit on whoever’s next to them. Do ${u.brace} damage before then, and he rolls the other way.`, do: (h, v) => wind(h, 'rk5roll', v)},
    rk5roll: {name: 'Rolls over', aim: 'foe', noise: 'quake', do: (h, v) => { delete v.fx.aimed; h.hit(v, 1.9); h.beside(v).forEach(x => h.hit(x, .7)); }},
    rk5snack: {name: 'Has a bit of ham', wait: 4, from: 2, aim: '', noise: 'bite', say: () => 'He eats in his sleep. He gets back 12% of his health.', do: h => h.mend(h.u, h.u.max * .12)},
    // Surt's sons
    rk5singe: {name: 'Singe', aim: 'foe', noise: 'fire', say: n => `Hits one enemy for ${n(.8)}, and they burn.`, do: (h, v) => { h.hit(v, .8); h.burn(v, .15, 2); }},
    rk5jumps: {name: 'Jumps about', wait: 2, aim: 'foe', noise: 'zap', say: n => `Hits one enemy for ${n(.6)}, and whoever’s next to them for ${n(.5)}. They all burn.`, do: (h, v) => { h.hit(v, .6); h.burn(v, .12, 2); h.beside(v).slice(0, 1).forEach(x => { h.hit(x, .5); h.burn(x, .12, 2); }); }},
    rk5torch: {name: 'Torch', aim: 'foe', noise: 'fire', say: n => `Hits one enemy for ${n(1)}, and they burn.`, do: (h, v) => { h.hit(v, 1); h.burn(v, .12, 2); }},
    rk5spear: {name: 'Throws a spear', wait: 2, aim: 'foe', noise: 'spear', say: n => `Hits one enemy for ${n(1.35)}. It stays in, and they bleed.`, do: (h, v) => { h.hit(v, 1.35); h.bleed(v, .2, 2); if (v.id === 'rk-volstagg') { v.rk5n = Math.min(6, (v.rk5n || 0) + 1); h.say(v, SPEARS[v.rk5n - 1]); } }},
    rk5slash: {name: 'Slash', aim: 'foe', noise: 'sword', say: n => `Hits one enemy for ${n(1.1)}.`, do: (h, v) => h.hit(v, 1.1)},
    rk5raise: {name: 'Lifts his sword', wait: 3, aim: '', noise: 'grow', if: calm, say: (n, u) => `On his next turn it comes down on everybody for ${n(1.25)}, and they burn. Do ${u.brace} damage before then and he has to put it down.`, do: h => wind(h, 'rk5comes')},
    rk5comes: {name: 'Brings it down', aim: '', noise: 'fire', do: h => h.foes().forEach(x => { h.hit(x, 1.25); h.burn(x, .15, 2); })},
    rk5hurry: {name: '“HURRY UP”', wait: 4, from: 2, aim: '', noise: 'roar', say: () => 'Another one of them comes. All of them hit 20% harder next time.', do: h => { h.call(['rk5spark']); h.mine().forEach(x => rally(h, x, 1.2)); }},
    // On your side: the giants
    rk5douse: {name: 'Puts it out', wait: 2, aim: '', noise: 'freeze', say: n => `Whatever’s burning on your side stops. Everybody gets a shield of ${n(.6)}.`, do: h => h.mine().forEach(x => { h.wash(x); h.shield(x, h.u.pow * .6); })},
    rk5stands: {name: 'Stands there', wait: 3, aim: '', noise: 'shieldup', say: n => `Enemies have to go through him until his next turn. He takes half damage, and he’s got a shield of ${n(1.3)}.`, do: h => { h.u.fx.guard = 1; h.u.fx.dig = 1; h.shield(h.u, h.u.pow * 1.3); h.say(h.u, 'Drip'); }},
    rk5cold: {name: 'Breathes on them', wait: 2, aim: '', noise: 'ice', say: n => `Every enemy takes ${n(.8)}, and goes slower. They don’t like it at all.`, do: h => h.foes().forEach(x => { h.hit(x, .8); h.slow(x); })},
    // On your side: the back stairs
    rk5third: {name: 'The third one from the top', wait: 2, aim: 'foe', noise: 'crash', say: n => `Somebody goes all the way down, for ${n(1.7)}, and loses a turn. They only ever promised about Mother.`, do: (h, v) => { h.hit(v, 1.7); if (v.hp > 0) h.stun(v); }},
    rk5creaks: {name: 'Creaks', wait: 3, aim: '', noise: 'groan', say: n => `It’s telling you that there’s somebody coming. Everybody on your side gets a shield of ${n(.9)}.`, do: h => h.mine().forEach(x => h.shield(x, h.u.pow * .9))},
    // The Warriors Three, in a gate
    rk5isthat: {name: '“Is that all of you?”', wait: 3, aim: '', noise: 'shouti11', say: n => `They all have to go for Volstagg, and he gets a shield of ${n(1.4)}. He hits 20% harder for every spear that’s in him.`, do: h => { h.u.fx.guard = 1; h.shield(h.u, h.u.pow * 1.4); rally(h, h.u, 1 + .2 * (h.u.rk5n || 0) || 1); }},
    rk5three3: {name: 'All three of them', wait: 3, aim: 'foe', noise: 'flurry', say: n => `He says “Now,” and they all do it at once. ${n(2)}.`, do: (h, v) => h.hit(v, 2)},
    // The snake
    rk5bump: {name: 'Bumps into things', aim: 'foe', noise: 'smash', say: n => `Hits one enemy for ${n(1)}. He can’t see.`, do: (h, v) => h.hit(v, 1)},
    rk5thrash: {name: 'Thrashes', wait: 2, aim: '', noise: 'quake', say: n => `Everybody takes ${n(.7)}.`, do: h => h.foes().forEach(x => h.hit(x, .7))},
    rk5rears: {name: 'Rears up', wait: 3, aim: 'foe', noise: 'wave', if: calm, say: (n, u) => `On his next turn he comes down on somebody for ${n(2.2)}. Do ${u.brace} damage before then and he goes sideways.`, do: (h, v) => wind(h, 'rk5dives', v)},
    rk5dives: {name: 'Comes down', aim: 'foe', noise: 'quake', do: (h, v) => { delete v.fx.aimed; h.hit(v, 2.2); }},
    rk5easy: {name: '“Easy, boy”', wait: 1, aim: 'foe', noise: 'lull', say: () => 'He says it very quietly. The snake hits 18% softer for the rest of the fight, and if he was rearing up, he stops.', do: (h, v) => { v.pow = Math.max(Math.round(v.pow * .82), 8); if (v.wind) delete v.wind; h.say(v, ['He’s listening', 'He’s heard that voice before', 'He’s shaking', 'He’s nearly stopped'][(v.rk5q = (v.rk5q ?? -1) + 1) % 4]); }},
  });
  Object.assign(RK_FIGHT.HEROES, {
    'rk-byl': {hp: 230, pow: 30, spd: 70, crit: .06, armor: .05, moves: ['rkmaul', 'rkwave', 'rk5douse']},
    'rk-thrym': {hp: 420, pow: 32, spd: 42, crit: .04, armor: .1, moves: ['rk4axe', 'rk5cold', 'rk5stands']},
    'rk-goose': {hp: 130, pow: 27, spd: 99, crit: .15, dodge: .15, moves: ['rk4peck', 'rk4chase', 'rk4honk']},
    'rk-stairs': {hp: 280, pow: 28, spd: 24, crit: 0, armor: .15, moves: ['rk4splint', 'rk5third', 'rk5creaks']},
  });
  Object.assign(RK_FIGHT.FOES, {
    rk5gran: {name: 'Somebody’s grandmother', hp: 300, pow: 25, spd: 58, big: 1, brace: 54, turns: 2, moves: ['rk5clip', 'rk5ladle', 'rk5eat']},
    rk5lad: {name: 'One of her boys', hp: 170, pow: 22, spd: 40, moves: ['rk5lump', 'rk5sits', 'rk5tells']},
    rk5vol: {name: 'Volstagg, asleep', hp: 620, pow: 27, spd: 50, armor: .1, big: 1, brace: 74, turns: 2, moves: ['rk5hams', 'rk5deep', 'rk5snore', 'rk5snack']},
    rk5spark: {name: 'One of the little ones', hp: 105, pow: 21, spd: 90, dodge: .06, moves: ['rk5singe', 'rk5jumps']},
    rk5son: {name: 'One of Surt’s sons', hp: 185, pow: 25, spd: 64, moves: ['rk5torch', 'rk5spear']},
    rk5brand: {name: 'Brand', hp: 480, pow: 29, spd: 72, armor: .08, big: 1, brace: 78, turns: 2, moves: ['rk5slash', 'rk5raise', 'rk5hurry'], half: h => { h.u.pow = Math.round(h.u.pow * 1.12); h.say(h.u, 'CAN WE START NOW?'); }},
    rk5serpent: {name: 'The snake', hp: 1400, pow: 26, spd: 60, armor: .15, big: 1, brace: 80, turns: 2, p: ['temper', 'nodown6'], moves: ['rk5bump', 'rk5rears', 'rk5thrash']},
  });
}


/* ---- Every move and skill of Ragnarok's, and the icon in CLASH that it borrows ---- */
const RK_SIGNS = {
  rkpunch: 'fist5', rkrush: 'buttr7', rkboast: 'yellt11', rkslam: 'groundm10', rkthrow: 'throwm7', rkorder: 'flag', rkroyal: 'wall5', rkclap: 'clapt11', rkbolt: 'skyt11',
  rkcut: 'swords', rklunge: 'lancer7', rkward: 'toss', rkflurry: 'sworda11', rkexecute: 'beata11', rkbash: 'bash', rkstand: 'shielda11', rkwithme: 'give', rkdance: 'sweepo10',
  rkdagger: 'knifee10', rkdouble: 'fakel11', rkwhisper: 'grimh11', rkknives: 'knivesd9', rkbackstab: 'twist', rkmirror: 'crowdl11', rkgift: 'mirror3', rkswap: 'knock3', rkchaos: 'jokep6',
  rkbelly: 'thickt11', rkhug: 'hugb7', rktoast: 'toastb11', rkfoil: 'fencek5', rkflourish: 'flourk5', rkwink: 'laughm11', rkmace: 'maceh11', rkgrim: 'face2', rksilence: 'hushe10',
  rkswing: 'swingm10', rkbrace: 'duck', rkclub: 'clubm10', rkfrost: 'coldm10', rkshard: 'spearo10', rkhail: 'snoww10', rkbite: 'bitek9', rkpounce: 'rootsg9', rkchant: 'oncee10', rkmaul: 'swingm10', rkwave: 'avalm10', rkmock: 'laughd9', rkstone: 'stoneb8', rkquake: 'jumph10',
  rkhook: 'kicke10', rkwall: 'throwh10', rklouder: 'shouti11', rkdare: 'stands', rkstatic: 'taser3', rkarc: 'bolto5', rklinger: 'strikeo5', rkshow: 'fan2', rkfists: 'fistt11', rkdeepcut: 'drinkm10', rktwo: 'threek5', rkwall2: 'shielda11', rkmend: 'patchup', rkpin: 'spearo10',
  rkchase: 'quickfeet', rkopen: 'edge', rkpair: 'split4', rkdecoy: 'decoy', rkcrowd: 'crowdl11', rkdoubt: 'fearo10', rkspread: 'wake', rktwice: 'twice6', rkblame: 'face2',
  // chapter 2
  rkhammer: 'throwg11', rk2stamp: 'jumph10', rk2step: 'down4', rk2foot: 'down4', rk2rake: 'bothsj8', rk2regrow: 'goodt11', rk2kickw: 'kickt11', rk2under: 'armsf7', rk2pull: 'armsf7', rk2mist: 'wake', rk2lean: 'stickv11', rk2years: 'readyo10', rk2cough: 'laughm11',
  rk2tongue: 'lick', rk2leap: 'jumpd9', rk2puff: 'thickt11', rk2kick: 'kickp6', rk2song: 'shouti11', rk2wart: 'fearo10', rk2still: 'hushe10', rk2snap: 'fangs4', rk2thrash: 'storm', rk2lurk: 'wake', rk2gulp: 'biteL6',
  rk2play: 'throwm7', rk2lick: 'lick', rk2know: 'seesh11', rk2teeth: 'bitek9', rk2pullrope: 'leash', rk2howl: 'throatw10', rk2orders: 'flag', rk2gold: 'swords', rk2hears: 'listent11', rk2blow: 'yellt11', rk2blast: 'yellt11',
  // chapter 3
  rk3gaff: 'hook3', rk3net: 'nettr10', rk3tide: 'fetch4', rk3can: 'landing2', rk3snack: 'bagk9', rk3order: 'behind', rk3ask: 'askst10', rk3lamp: 'candlek5', rk3behind: 'around3', rk3hoof: 'kicke10', rk3gallop: 'stompf',
  rk3lean: 'duck', rk3spear: 'spear', rk3over: 'pullup3', rk3carry: 'wingsh', rk3throw: 'lanceq5', rk3choose: 'badq9', rk3sweep: 'wingman3', rk3nine: 'nameo5', rk3raise: 'lift2', rk3song: 'singsn10', rk3twice: 'twice6',
  rk3long: 'lancer7', rk3drop: 'jumpd9', rk3again: 'pullup3', rk3lift: 'patchup', rk3cloak: 'around3', rk3pick: 'pointout', rk3smash: 'fist5', rk3clap: 'claph10', rk3bothof: 'both2', rk3pan: 'panm9', rk3sheet: 'matd7',
  rk3broom: 'sweepb7', rk3duck: 'birdq5', rk3wcake: 'cakek5', rk3finger: 'pointsf7', rk3book: 'pagew7', rk3chair: 'bigger2', rk3gas: 'foam', rk3dog: 'cover6', rk3door: 'doorway', rk3slop: 'splash', rk3gurgle: 'inhale4',
  rk3plug: 'inhale4', rk3burst: 'splash', rk3nip: 'nipr10', rk3cling: 'armsf7', rk3hook: 'hook3', rk3louder: 'honk', rk3quietly: 'quiet5', rk3bell: 'ring', rk3jab: 'spear', rk3up: 'pullup3', rk3land: 'jumph10', rk3yawn: 'nap',
  rk3cold: 'cold', rk3near: 'lightsg9', rk3breathe: 'inhale4', rk3snuff: 'wake', rk3hob: 'clubm10', rk3nob: 'sorryl11', rk3stomp: 'jumph10', rk3argue: 'askst10', rk3hsmash: 'fist5', rk3hclap: 'claph10', rk3hjump: 'pullup3',
  rk3hland: 'jumph10', rk3lash: 'lick', rk3taste: 'biteL6', rk3lknife: 'knife', rk3lwhich: 'crowdl11', rk3lplease: 'pleasem10',
  // chapter 4
  rk4shuttle: 'spray', rk4brow: 'eyem7', rk4gohome: 'homeg9', rk4blanket: 'blanketr8', rk4scream: 'shoutf10', rk4giggle: 'laughm11', rk4doze: 'nap', rk4bed: 'blanketr8', rk4lampl: 'candlek5', rk4rules: 'stopj5', rk4flag: 'flag', rk4told: 'seesh11',
  rk4sad: 'singk9', rk4onion: 'birdg9', rk4pat: 'handc9', rk4axe: 'axe', rk4lift: 'axe', rk4chop: 'axe', rk4peck: 'bitek9', rk4honk: 'honk', rk4chase: 'kicke10', rk4splint: 'spray', rk4creak: 'stepq10', rk4fall: 'duckin', rk4achoo: 'breathn10', rk4bunged: 'nap',
  rk4branch: 'branchm10', rk4howl: 'howlw10', rk4count: 'counte10', rk4three: 'counte10', rk4push: 'pushb', rk4please: 'pleasem10', rk4shove: 'pushb', rk4breath: 'breathn10', rk4doyou: 'shoutm10', rk4claw: 'claws', rk4sniff: 'onefor3', rk4inhale: 'breathn10', rk4fire: 'home',
  rk4hits: 'fist5', rk4both: 'both2', rk4stops: 'handc9', rk4slap: 'handc9', rk4said: 'askst10', rk4refund: 'coins4',
  // chapter 5
  rk5clip: 'slaph7', rk5ladle: 'spoono7', rk5clonk: 'spoono7', rk5eat: 'soupm10', rk5lump: 'bump3', rk5sits: 'sitb8', rk5tells: 'shout4', rk5hams: 'hams', rk5snore: 'sleepk9', rk5deep: 'breathn10', rk5roll: 'rollb9', rk5snack: 'hamm11', rk5singe: 'burn3', rk5jumps: 'embers', rk5torch: 'firej5', rk5spear: 'spear', rk5slash: 'swordm8', rk5raise: 'swords', rk5comes: 'swords', rk5hurry: 'shouty9', rk5douse: 'splash', rk5stands: 'wall5', rk5cold: 'cold', rk5third: 'stairse10', rk5creaks: 'stepq10', rk5isthat: 'shouti11', rk5three3: 'threeg9', rk5bump: 'bumpb10', rk5thrash: 'storm', rk5rears: 'pullup3', rk5dives: 'dive', rk5easy: 'calm',
};


/* ---- Ragnarok: who's who. as: the card in Zack's roster whose picture they borrow. art: a picture painted for this book, for the ones who haven't got one. ---- */
const RK_CAST = {
  'rk-thor': {name: 'Thor', color: '#b84d2c', as: 'thor'}, 'rk-sif': {name: 'Sif', color: '#d6a84f', as: 'lady-sif'}, 'rk-loki': {name: 'Loki', color: '#86a3b4', as: 'loki'},
  'rk-volstagg': {name: 'Volstagg', color: '#9a6a3a', art: 'story/rkc-volstagg.webp'}, 'rk-fandral': {name: 'Fandral', color: '#c8a84a', art: 'story/rkc-fandral.webp'}, 'rk-hogun': {name: 'Hogun', color: '#5a6a7a', art: 'story/rkc-hogun.webp'},
  'rk-odin': {name: 'Odin', color: '#d6a84f', as: 'odin'}, 'rk-frigga': {name: 'Frigga', color: '#8a4a5f', art: 'story/rkc-frigga.webp'}, 'rk-heimdall': {name: 'Heimdall', color: '#c8953a', as: 'heimdall'},
  rkspar: {name: 'Einherjar', color: '#8a7a4a', art: 'story/rkc-spar.webp'}, rkguard: {name: 'Giant’s honor guard', color: '#5f8fa8', art: 'story/rkc-guard.webp'}, rkraider: {name: 'Frost giant', color: '#4f7f9c', art: 'story/rkc-raider.webp'}, rkthrower: {name: 'Ice thrower', color: '#7fb0c8', art: 'story/rkc-thrower.webp'},
  rkwolf: {name: 'Frost wolf', color: '#9aa8b4', art: 'story/rkc-wolf.webp'}, rkseer: {name: 'Giant seer', color: '#6a6fa8', art: 'story/rkc-seer.webp'}, rkbyleist: {name: 'Byleist', color: '#3f6f9c', art: 'story/rkc-byleist.webp'}, rkhrungnir: {name: 'Hrungnir', color: '#6a7480', art: 'story/rkc-hrungnir.webp'},
};
// Who can be heard talking in a scene: {kthor: 'words'}. The k keeps them apart from Book 1's speakers.
const RK_VOICES = {kloki: ['Loki', 'rk-loki'], kthor: ['Thor', 'rk-thor'], ksif: ['Sif', 'rk-sif'], kodin: ['Odin', 'rk-odin'], kfrigga: ['Frigga', 'rk-frigga'], kheim: ['Heimdall', 'rk-heimdall'], kvol: ['Volstagg', 'rk-volstagg'], kfan: ['Fandral', 'rk-fandral'], khog: ['Hogun', 'rk-hogun'], kbyl: ['Byleist', 'rkbyleist'], khrun: ['Hrungnir', 'rkhrungnir']};
// [music, the sound of the place] from this scene on, by chapter number, the way SCORE has it. Book 1's tracks until Ragnarok has its own.
const RK_SCORE = {1: {
  rkrealm: ['harp', 'wind'], rksnake: ['tick', 0], rkscar: ['harp', 0], rkday: ['thunder', 0], rkyard: ['brawl', 0], rkfeast: ['parlor', 'hearth'], rkflyte: ['tick', 'hearth'], rkpunch: ['dread', 'hearth'], rkhit: ['tick', 'hearth'], rkanswer: ['caper', 'hearth'], rkbrawl: ['drums', 'hearth'], rkyardnight: ['drums', 'night'],
  rkwrath: ['elegy', 'hearth'], rkidea: ['harp', 'night'], rkthree: ['tick', 'night'], rkwho: ['cold', 'night'], rkbridge: ['river', 'wind'], rkice: ['war', 'wind'], rkthrym: ['dread', 'wind'], rkbyl: ['skull', 'wind'], rkhorns: ['chase', 'wind'], rkhorns2: ['chase', 'wind'], rkhold: ['war', 'wind'],
  rkhurt: ['elegy', 'wind'], rkquiet: ['harp', 'wind'], rkhome: ['box', 'hearth'], rkafter: ['lullaby', 'hearth'], rkprice: ['dread', 'wind'], rkworthy: ['tick', 0], rksorry: ['dread', 'wind'], rkwalk: ['drums', 'wind'], rkduel: ['thunder', 'wind'], rkwon: ['elegy', 'wind'], rkkneels: ['cold', 'wind'], rkrock: ['war', 'wind'],
  rkforgiven: ['daybreak', 'wind'], rkway: ['harp', 'wind'], rktrick: ['caper', 'wind'], rkowed: ['harp', 'wind'], rksign: ['dread', 'night'], rkover: ['thunder', 0],
}};
const RK_MUSIC = {}, RK_WINDS = {};          // RK_WINDS: what a boss's big wind-up says, filled in by the chapters


/* ---- Chapter 2: who's who, what's playing, and what the bosses say when they wind up ---- */
Object.assign(RK_CAST, {
  'rk-frog': {name: 'Thor', color: '#5f9a3f', art: 'story/rkc-frogthor.webp'}, 'rk-bog': {name: 'Bog', color: '#77805a', art: 'story/rkc-bog.webp'}, 'rk-tansy': {name: 'Tansy', color: '#a8b544', art: 'story/rkc-tansy.webp'}, rk2little: {name: 'The little one', color: '#63b86a', art: 'story/rkc-little.webp'},
  rk2big: {name: 'Somebody bigger', color: '#5f7f92', art: 'story/rkc-big.webp'}, rk2bigger: {name: 'Bigger than that', color: '#4f6f86', art: 'story/rkc-bigger.webp'}, rk2biggest: {name: 'The biggest one', color: '#3f5f78', art: 'story/rkc-biggest.webp'},
  rk2farmer: {name: 'A farmer with a rake', color: '#8a7348', art: 'story/rkc-farmer.webp'}, rk2troll: {name: 'A rented troll', color: '#6a7a48', art: 'story/rkc-troll.webp'}, rk2gorm: {name: 'King Gorm', color: '#8a3244', art: 'story/rkc-gorm.webp'}, rk2oldman: {name: 'An old man', color: '#8a7a60', art: 'story/rkc-oldman.webp'},
  rk2runa: {name: 'Runa', color: '#9a6a88', art: 'story/rkc-runa.webp'}, rk2nokk: {name: 'The Nokk', color: '#2f7a80', art: 'story/rkc-nokk.webp'}, rk2skry: {name: 'The giant', color: '#6f7f42', art: 'story/rkc-skry.webp'}, rk2elli: {name: 'Elli', color: '#8a7f8e', art: 'story/rkc-elli.webp'},
  rk2pike: {name: 'The pike', color: '#6f8248', art: 'story/rkc-pike.webp'}, rk2fen: {name: 'Fen', color: '#5a6074', art: 'story/rkc-fen.webp'}, rk2captain: {name: 'The captain', color: '#8a3a3a', art: 'story/rkc-captain.webp'}, rk2heim: {name: 'Heimdall', color: '#c8953a', as: 'heimdall'}, rk2volva: {name: 'The seer', color: '#6a6888', art: 'story/rkc-volva.webp'},
});
Object.assign(RK_VOICES, {kfrog: ['Thor', 'rk-frog'], kbog: ['Bog', 'rk-bog'], ktansy: ['Tansy', 'rk-tansy'], klittle: ['The little one', 'rk2little'], kgorm: ['King Gorm', 'rk2gorm'], kman: ['The old man', 'rk2oldman'], krun: ['Runa', 'rk2runa'], kskry: ['The giant', 'rk2skry']});
RK_SCORE[2] = {
  rk2open: ['harp', 'wind'], rk2fetch: ['kid', 0], rk2grew: ['kid', 0], rk2gatef: ['brawl', 'wind'], rk2room: ['river', 0], rk2listen: ['tick', 0], rk2which: ['lamplit', 0], rk2hill: ['caper', 'wind'], rk2hillf: ['war', 'wind'], rk2hillwon: ['elegy', 'wind'],
  rk2mitten: ['valley', 'wind'], rk2nokkf: ['namor', 'sea'], rk2mittenwon: ['valley', 'wind'], rk2night: ['cold', 'wind'], rk2bonk1: ['tick', 'night'], rk2bonk2: ['tick', 'night'], rk2bonk3: ['tick', 'night'], rk2skry: ['caper', 'wind'], rk2castle: ['parlor', 'hearth'], rk2outg: ['drums', 'hearth'],
  rk2nurse: ['parlor', 'hearth'], rk2ellif: ['dusk', 'hearth'], rk2truth: ['valley', 'wind'], rk2serp: ['harp', 'wind'], rk2bet: ['caper', 'wind'], rk2frog: ['caper', 0], rk2pond: ['kid', 'sea'], rk2god: ['dread', 'sea'], rk2hop: ['chase', 'sea'], rk2frogf: ['caper', 'sea'],
  rk2month: ['lullaby', 'night'], rk2stand: ['river', 'sea'], rk2risen: ['thunder', 'wind'], rk2bop: ['thunder', 'sea'], rk2bye: ['lullaby', 'sea'], rk2throw: ['thunder', 'wind'], rk2arrive: ['daybreak', 'wind'], rk2feast: ['parlor', 'hearth'], rk2seer: ['dread', 'wind'], rk2order: ['dread', 'hearth'],
  rk2choose: ['elegy', 'hearth'], rk2rope: ['elegy', 'wind'], rk2fen: ['lullaby', 'sea'], rk2hand: ['lullaby', 'sea'], rk2wolff: ['elegy', 'sea'], rk2tied: ['elegy', 'sea'], rk2door: ['lullaby', 'night'], rk2hidef: ['drums', 'night'], rk2hid: ['lullaby', 'night'],
  rk2go: ['river', 'wind'], rk2heimf: ['forge', 'wind'], rk2ran: ['river', 'wind'], rk2over: ['river', 0],
};
Object.assign(RK_WINDS, {
  rk2foot: w => [`His foot’s over ${whoAt(w)}`, 'and he falls over'], rk2pull: w => [`It’s got ${whoAt(w)} by the ankle`, 'and it lets go'], rk2gulp: w => [`It’s gone very quiet under ${whoAt(w)}`, 'and he gets a mouthful of weed'], rk2blast: () => ['He’s put the horn to his mouth', 'and he has to put it down'],
});


/* ---- Chapter 3: who's who, what's playing, and what the bosses say when they wind up ---- */
Object.assign(RK_CAST, {
  'rk-dagny': {name: 'Dagny', color: '#3f7f8a', art: 'story/rkc-dagny.webp'}, 'rk-vend': {name: 'Vend', color: '#b8433a', art: 'story/rkc-vend.webp'}, 'rk-brunn': {name: 'Brunnhilde', color: '#7a8296', as: 'valkyrie'}, 'rk-valk': {name: 'Brunnhilde', color: '#7a8296', as: 'valkyrie'}, 'rk-hulk': {name: 'Hulk', color: '#4f8f2f', as: 'hulk'},
  'rk-girl': {name: 'The girl', color: '#6f8a7a', art: 'story/rkc-girl.webp'}, 'rk-biscuit': {name: 'Biscuit', color: '#a8a296', art: 'story/rkc-biscuit.webp'},
  rk3keeper: {name: 'The innkeeper', color: '#8a6a3a', art: 'story/rkc-keeper.webp'}, rk3usher: {name: 'An Usher', color: '#9a2f3a', art: 'story/rkc-usher.webp'}, rk3head: {name: 'The Head Usher', color: '#7a1f2f', art: 'story/rkc-headusher.webp'}, rk3drain: {name: 'The thing from the drain', color: '#5f7a4a', art: 'story/rkc-drain.webp'}, rk3louse: {name: 'A drain louse', color: '#7a7a5a', art: 'story/rkc-louse.webp'},
  rk3bruce: {name: 'Bruce', color: '#7f7a6a', art: 'story/rkc-bruce.webp'}, rk3hulk: {name: 'Hulk', color: '#4f8f2f', as: 'hulk'}, rk3hulk2: {name: 'Hulk', color: '#4f8f2f', as: 'hulk'}, rk3val: {name: 'The champion', color: '#7a8296', as: 'valkyrie'}, rk3hobnob: {name: 'Hob and Nob', color: '#8a6a4a', art: 'story/rkc-hobnob.webp'},
  rk3lost: {name: 'Somebody who got lost', color: '#6a7480', art: 'story/rkc-lost.webp'}, rk3oldest: {name: 'The first one who got lost', color: '#4a5464', art: 'story/rkc-oldest.webp'}, rk3tongue: {name: 'One of its tongues', color: '#a8506a', art: 'story/rkc-tongue.webp'}, rk3lokif: {name: 'Loki', color: '#86a3b4', as: 'loki'},
});
Object.assign(RK_VOICES, {kdag: ['Dagny', 'rk-dagny'], kvend: ['Vend', 'rk-vend'], kbrun: ['Brunnhilde', 'rk-brunn'], kbruce: ['Bruce', 'rk3bruce'], khulk: ['Hulk', 'rk3hulk'], kkeep: ['The innkeeper', 'rk3keeper']});
RK_SCORE[3] = {
  rk3open: ['harp', 'wind'], rk3inn: ['parlor', 'hearth'], rk3name: ['parlor', 'hearth'], rk3sold: ['dread', 0], rk3cell: ['cold', 'sea'], rk3please: ['drums', 'sea'], rk3drainf: ['brawl', 'sea'], rk3breath: ['dread', 'sea'], rk3bread: ['lamplit', 'sea'], rk3nights: ['swing', 0], rk3home: ['valley', 'night'],
  rk3champ: ['gates', 0], rk3valf: ['forge', 0], rk3odin: ['dread', 0], rk3hers: ['harp', 'wind'], rk3roadf: ['elegy', 'wind'], rk3down: ['lullaby', 'wind'], rk3hel: ['elegy', 'wind'], rk3hear: ['lamplit', 0], rk3pairf: ['reel', 0],
  rk3row: ['harp', 0], rk3wave: ['caper', 0], rk3visit: ['caper', 'night'], rk3specs: ['tick', 0], rk3big: ['dread', 0], rk3r1f: ['redstorm', 0], rk3punch: ['drums', 0], rk3walls: ['chase', 0], rk3r2f: ['redstorm', 0], rk3ears: ['elegy', 0], rk3sit: ['lamplit', 0], rk3still: ['tick', 0], rk3shut: ['lullaby', 0], rk3small: ['lullaby', 0], rk3careful: ['lamplit', 0], rk3out: ['river', 0],
  rk3names: ['truckin', 0], rk3dockf: ['war', 0], rk3fleet: ['sky', 'wind'], rk3sif: ['daybreak', 'wind'], rk3toes: ['cold', 0], rk3toesf: ['drums', 0], rk3left: ['elegy', 'wind'], rk3stayf: ['forge', 0], rk3stays: ['swing', 0], rk3list: ['harp', 'night'], rk3over: ['river', 0],
};
Object.assign(RK_WINDS, {
  rk3plug: w => [`It’s gurgling, and ${whoAt(w)} is standing on the grate`, 'and it burps'], rk3land: w => [`She’s right above ${whoAt(w)}`, 'and she has to land'], rk3snuff: () => ['It’s breathing in', 'and it forgets what it was doing'], rk3hland: w => [`There’s a shadow round ${whoAt(w)}, and it’s getting bigger`, 'and he misses'],
});


/* ---- Chapter 4: who's who, what's playing, and what the bosses say when they wind up ---- */
Object.assign(RK_CAST, {
  'rk-cradles': {name: 'Two cradles', color: '#8a6a4a', art: 'story/rkc-cradles.webp'}, 'rk-hela': {name: 'Hela', color: '#5f8a7a', as: 'hela'}, rk4hela: {name: 'Hela', color: '#5f8a7a', as: 'hela'}, 'rk-bersi': {name: 'Bersi', color: '#7a7480', art: 'story/rkc-bersi.webp'}, 'rk-gudrun': {name: 'Gudrun', color: '#6a5f9a', art: 'story/rkc-gudrun.webp'}, 'rk-hrun': {name: 'Hrungnir', color: '#6a7480', art: 'story/rkc-hrungnir.webp'},
  rk4thrym: {name: 'King Thrym', color: '#4f7f9c', art: 'story/rkc-thrym.webp'}, rk4goose: {name: 'A goose', color: '#a89a78', art: 'story/rkc-goose.webp'}, rk4stairs: {name: 'The back stairs', color: '#8a6440', art: 'story/rkc-stairs.webp'}, rk4sneeze: {name: 'A cold', color: '#6f8f4a', art: 'story/rkc-sneeze.webp'},
  rk4iron: {name: 'An iron wolf', color: '#5a5f6e', art: 'story/rkc-iron.webp'}, rk4ang: {name: 'The old woman', color: '#7a7264', art: 'story/rkc-ang.webp'}, rk4shade: {name: 'Somebody who wants to go home', color: '#5f6f7a', art: 'story/rkc-shade.webp'}, rk4gorm: {name: 'King Gorm', color: '#8a3244', art: 'story/rkc-gorm.webp'},
  rk4dragon: {name: 'A dragon', color: '#4f7a5a', art: 'story/rkc-dragon.webp'}, rk4thor: {name: 'Thor', color: '#b84d2c', as: 'thor'}, rk4fib: {name: 'Somebody you lied to', color: '#8a7a48', art: 'story/rkc-fib.webp'}, rk4buyer: {name: 'The man who bought the bridge', color: '#8a4a5a', art: 'story/rkc-buyer.webp'},
});
Object.assign(RK_VOICES, {kthrym: ['Thrym', 'rk4thrym'], kang: ['The old woman', 'rk4ang'], khela: ['Hela', 'rk4hela']});
RK_SCORE[4] = {
  rk4open: ['harp', 'hearth'], rk4bfast: ['kid', 'hearth'], rk4cradles: ['harp', 'night'], rk4cradlef: ['drums', 'night'], rk4thrym: ['lullaby', 'night'], rk4plan: ['caper', 'hearth'], rk4honk: ['caper', 0], rk4stubf: ['caper', 0], rk4swear: ['reel', 0], rk4swore: ['harp', 'wind'],
  rk4party: ['parlor', 'hearth'], rk4oldw: ['harp', 'hearth'], rk4toss: ['reel', 'hearth'], rk4oh: [0, 0], rk4hand: [0, 0], rk4blank: [0, 'wind'], rk4prints: [0, 'wind'], rk4woodf: ['redstorm', 'wind'], rk4snow: ['cold', 'wind'], rk4end: ['cold', 'wind'], rk4hit: ['elegy', 'wind'], rk4let: ['elegy', 'wind'], rk4take: ['elegy', 'wind'], rk4tree: ['harp', 'wind'],
  rk4shore: ['elegy', 'sea'], rk4lights: ['lullaby', 0], rk4byl: ['cold', 'sea'], rk4rock: ['box', 'night'], rk4two: ['lamplit', 'sea'], rk4cold: ['harp', 'night'], rk4know: ['elegy', 'night'], rk4stay: ['harp', 'wind'], rk4names: ['dusk', 'wind'], rk4grown: ['gates', 'wind'], rk4hela: ['lamplit', 'wind'], rk4pane: ['lullaby', 'wind'], rk4doorf: ['war', 'wind'], rk4deal: ['river', 'wind'],
  rk4dragf: ['caper', 'wind'], rk4hogun: ['river', 'wind'], rk4weep: ['elegy', 'rain'], rk4ice: ['harp', 'rain'], rk4say: ['elegy', 'rain'], rk4where: ['tick', 'rain'], rk4mask: ['cold', 'wind'], rk4wood: ['lullaby', 'wind'], rk4told: ['elegy', 'rain'], rk4toldf: ['elegy', 'wind'], rk4coat: ['daybreak', 'wind'], rk4liedf: ['caper', 'wind'], rk4seat: ['lamplit', 'wind'], rk4list: ['dread', 'wind'], rk4over: ['river', 'wind'],
};
Object.assign(RK_WINDS, {
  rk4chop: w => [`He’s got his axe up over ${whoAt(w)}`, 'and he puts it down'], rk4fall: w => [`They’re creaking under ${whoAt(w)}`, 'and they stop it'], rk4three: () => ['“One,” she says', 'and she loses count'], rk4doyou: () => ['He’s taking a very big breath', 'and he starts to cough'], rk4fire: () => ['It’s breathing in', 'and it’s only a sob'],
});


/* ---- Chapter 5: who's who, what's playing, and what the bosses say when they wind up ---- */
Object.assign(RK_CAST, {
  'rk-thrym': {name: 'King Thrym', color: '#4f7f9c', art: 'story/rkc-thrym.webp'}, 'rk-byl': {name: 'Byleist', color: '#7f95a8', art: 'story/rkc-byl5.webp'}, 'rk-goose': {name: 'The goose', color: '#a89a78', art: 'story/rkc-goose.webp'}, 'rk-stairs': {name: 'The back stairs', color: '#8a6440', art: 'story/rkc-stairs.webp'},
  rk5gran: {name: 'Somebody’s grandmother', color: '#7a8a5a', art: 'story/rkc-gran.webp'}, rk5lad: {name: 'One of her boys', color: '#6a7a52', art: 'story/rkc-lad.webp'}, rk5vol: {name: 'Volstagg, asleep', color: '#9a4a34', art: 'story/rkc-vol5.webp'}, rk5surt: {name: 'Surt', color: '#d8622c', art: 'story/rkc-surt.webp'},
  rk5spark: {name: 'One of the little ones', color: '#e8842c', art: 'story/rkc-spark.webp'}, rk5son: {name: 'One of Surt’s sons', color: '#c8582c', art: 'story/rkc-son.webp'}, rk5brand: {name: 'Brand', color: '#a83224', art: 'story/rkc-brand.webp'}, rk5serpent: {name: 'The snake', color: '#3f7f7c', art: 'story/rkc-serpent.webp'}, rk5you: {name: 'You', color: '#c88a3a', art: 'story/rkc-you.webp'}, rk5king: {name: 'The king of Asgard', color: '#5f8aa8', art: 'story/rkc-king5.webp'},
});
Object.assign(RK_VOICES, {kgran: ['Somebody’s grandmother', 'rk5gran'], ksurt: ['Surt', 'rk5surt']});
RK_SCORE[5] = {
  rk5open: ['harp', 'wind'], rk5cave: ['caper', 'wind'], rk5granf: ['caper', 'wind'], rk5one: ['tick', 'wind'], rk5mitten: ['parlor', 'wind'], rk5thumb: ['caper', 'hearth'], rk5hamf: ['reel', 'hearth'], rk5wed: ['lamplit', 'hearth'], rk5two: ['tick', 'hearth'],
  rk5roofp: ['dread', 'wind'], rk5beam: ['cold', 'wind'], rk5knew: ['box', 'wind'], rk5after: ['harp', 'wind'], rk5said1: ['lullaby', 'wind'], rk5said2: ['lullaby', 'wind'], rk5said3: ['lullaby', 'wind'], rk5cry: ['caper', 'hearth'], rk5coat: ['elegy', 'wind'], rk5stick: ['cold', 'wind'], rk5mouth: ['elegy', 'wind'], rk5said: ['harp', 'wind'], rk5three: ['tick', 'hearth'],
  rk5treep: ['dusk', 'wind'], rk5marks: ['box', 'wind'], rk5mail: ['kid', 0], rk5door: ['drums', 'wind'], rk5look: ['gates', 'wind'], rk5arm: ['harp', 'night'], rk5thrymp: ['river', 'wind'], rk5sons: ['tick', 'hearth'], rk5bridgef: ['war', 'hearth'], rk5melt: ['elegy', 'sea'], rk5helap: ['lullaby', 'sea'], rk5stairsf: ['caper', 'hearth'], rk5ammo: ['reel', 'hearth'], rk5gatef: ['redstorm', 'hearth'], rk5six: ['elegy', 'hearth'], rk5heim: ['river', 'hearth'],
  rk5sea: ['sea', 'sea'], rk5hammer: ['dread', 'sea'], rk5snakef: ['war', 'sea'], rk5pick: ['lullaby', 'sea'], rk5steps: [0, 'wind'], rk5ten: ['harp', 'wind'], rk5brunn: ['elegy', 'wind'], rk5last: ['dusk', 'hearth'], rk5inside: ['lullaby', 'hearth'], rk5notyet: ['tick', 'wind'], rk5still: ['cold', 'wind'],
  rk5lift: ['harp', 'hearth'], rk5true: [0, 'hearth'], rk5king: ['gates', 'hearth'], rk5shut: ['river', 'hearth'], rk5nobody: ['caper', 'hearth'], rk5fire: ['fire', 'hearth'], rk5shh: ['harp', 'night'], rk5grass: ['daybreak', 'wind'], rk5step: ['lamplit', 'night'], rk5hill: ['daybreak', 'wind'], rk5over: ['daybreak', 'wind'],
};
Object.assign(RK_WINDS, {
  rk5clonk: w => [`She’s got the ladle up over ${whoAt(w)}`, 'and she goes to see to the soup'], rk5roll: w => [`He’s about to roll over on ${whoAt(w)}`, 'and he rolls the other way'], rk5comes: () => ['He’s lifting his sword up', 'and he has to put it down'], rk5dives: w => [`He’s rearing up over ${whoAt(w)}`, 'and he goes sideways'],
});


/* ---- What he left out: who's who, and what's playing. The memories are chapters 1 to 6 of their own hidden book, so that's how the music is filed. ---- */
Object.assign(RK_CAST, {
  rk6loki: {name: 'Loki', color: '#86a3b4', art: 'story/rkc-loki6.webp'}, rk6thor: {name: 'Thor', color: '#b84d2c', art: 'story/rkc-thor6.webp'}, rk6sif: {name: 'Sif', color: '#d6a84f', art: 'story/rkc-sif6.webp'}, rk6tosk: {name: 'Tosk', color: '#b8582c', art: 'story/rkc-tosk.webp'},
  rk6build: {name: 'The builder', color: '#8a7f6a', art: 'story/rkc-build6.webp'}, rk6ida: {name: 'Ida', color: '#c89a3a', art: 'story/rkc-ida6.webp'}, rk6oldt: {name: 'Thor', color: '#b84d2c', art: 'story/rkc-oldt6.webp'}, rk6oldl: {name: 'Loki', color: '#86a3b4', art: 'story/rkc-oldl6.webp'},
  rk6olds: {name: 'Sif', color: '#d6a84f', art: 'story/rkc-olds6.webp'}, rk6mum: {name: 'Frigga', color: '#8a4a5f', art: 'story/rkc-mum6.webp'}, rk6odin: {name: 'Odin', color: '#5a7ab0', art: 'story/rkc-odin6.webp'}, rk6mim: {name: 'The head', color: '#6f8a7a', art: 'story/rkc-mim6.webp'},
});
Object.assign(RK_VOICES, {k6loki: ['Loki', 'rk6loki'], k6thor: ['Thor', 'rk6thor'], k6sif: ['Sif', 'rk6sif'], ktosk: ['Tosk', 'rk6tosk'], kbuild: ['The builder', 'rk6build'], kida: ['Ida', 'rk6ida'], koldt: ['Thor', 'rk6oldt'], koldl: ['Loki', 'rk6oldl'], kolds: ['Sif', 'rk6olds'], k6mum: ['Frigga', 'rk6mum'], k6odin: ['Odin', 'rk6odin'], kmim: ['The head', 'rk6mim'], kelli: ['Old Age', 'rk2elli']});
for (const [n, l] of Object.entries({
  1: {rkm1a: ['kid', 'wind'], rkm1b: ['caper', 'wind'], rkm1trim: ['tick', 'wind'], rkm1c: ['caper', 0], rkm1d: ['dread', 'hearth'], rkm1e: ['box', 'wind'], rkm1end: ['box', 'wind']},
  2: {rkm2a: ['parlor', 'night'], rkm2b: ['caper', 'night'], rkm2six: ['chase', 0], rkm2c: ['harp', 'night'], rkm2d: ['cold', 'hearth'], rkm2end: ['elegy', 0]},
  3: {rkm3a: ['kid', 'wind'], rkm3b: ['caper', 'wind'], rkm3squirrel: ['reel', 'wind'], rkm3c: ['river', 'wind'], rkm3d: ['kid', 'wind'], rkm3end: ['kid', 'wind']},
  4: {rkm4a: ['caper', 'wind'], rkm4b: ['caper', 'wind'], rkm4mare: ['chase', 'night'], rkm4c: ['harp', 'wind'], rkm4d: ['lullaby', 'night'], rkm4e: ['elegy', 'night'], rkm4end: ['lullaby', 'night']},
  5: {rkm5a: ['parlor', 0], rkm5b: ['caper', 'wind'], rkm5c: ['parlor', 'hearth'], rkm5old: ['reel', 'wind'], rkm5d: ['lamplit', 'hearth'], rkm5e: ['daybreak', 0], rkm5f: ['harp', 0], rkm5end: ['harp', 0]},
  6: {rkm6a: ['cold', 'wind'], rkm6b: ['cold', 'wind'], rkm6well: ['tick', 'sea'], rkm6c: ['dread', 'wind'], rkm6d: ['elegy', 'wind'], rkm6e: ['lullaby', 'wind'], rkm6end: ['daybreak', 'wind']},
})) Object.assign(RK_SCORE[n] ??= {}, l);


/* ---- Ragnarok, Book 2 of CLASH. Told by Loki, who lies. ----
   Written the way BOOKS writes a book. Every id starts with rk, because CLASH files pictures, voices and music by chapter number only.
   Two kinds of scene. pages: the comic, the same as Book 1, for what's happening now. legend: carved stone, for memories
   and for the parts Loki would rather tell his own way. A plain line is Loki talking to you, and {kthor: 'words'} is somebody saying it out loud. */
const rkChose = (k, v) => t => t.picks?.[k] === v;
const RAGNAROK = {name: 'Ragnarok', chapters: [
  {name: 'The Brothers', pic: 'rkch1', about: 'Two princes, one throne, and a hammer that hasn’t picked anybody yet.', voice: 'loki', me: 'kloki', team: {'rk-thor': {pts: 3, got: []}}, packs: {bandage: 2, rush: 1}, truth: 'duel',
    ends: ['This is how it happened. Chapter 2 starts from here.', 'It could have gone this way. Chapter 2 starts from the one where he fights.'], beats: [

    /* Part 1: the favorite */
    {id: 'rkrealm', name: 'Asgard', legend: [
      {art: 'tree', say: [
        ['Asgard. Top of the world. It’s still there, if you ever want to go and see it.', {lie: 'It isn’t. Don’t rush me. That’s the end, and this is the beginning.'}],
        'Gold roof. Gold gates. Gold cups. I counted it all once. None of it was mine.']},
      {art: 'throne', say: [
        'Our father had two sons and one throne. He never did like odd numbers.',
        ['I was the taller one.', {lie: 'Fine. I was the cleverer one. Put that on the stone.'}]]},
      {art: 'feast', say: [
        'My brother, Thor. Loud at breakfast. Louder by supper.',
        'He once fought a man for saying the weather was nice. It was his weather, you see.',
        ['I was at that feast as well. Head of the table.', {lie: 'By the door, then. With the dogs. The dogs liked me.'}]]},
      {art: 'hammer', say: [
        'They will tell you this story starts with a hammer.',
        'It doesn’t. The hammer comes later, and he hasn’t earned it yet.']},
      {art: 'gate', say: [
        'It starts in our mother’s garden. We were eight.',
        'He says I stabbed him. I’d like it carved somewhere that he picked me up first.']},
    ]},
    {id: 'rksnake', name: 'The Snake', game: {kind: 'snake', pic: 'rkgate', art: 'gate', safe: true,
      about: 'A memory. You’re eight, you’re Thor, and one of the animals in your mother’s garden is your brother.',
      how: 'His magic slips. For a blink, one animal stops being an animal. Tap that one before the time runs out. Three rounds, and you need two.',
      won: 'Found him', wonSay: 'You caught him out. He’ll tell it differently.', lost: 'He got away with it', lostSay: 'He was never much good at hiding. You were worse at looking.'}},
    {id: 'rkscar', name: 'Only a Little', legend: [
      {art: 'lift', when: t => t.games.rksnake, say: ['He picked me up to admire me. He was like that with anything that could hurt him.']},
      {art: 'lift', when: t => !t.games.rksnake, say: ['He never found me, for the record. I got bored and came out on my own.']},
      {art: 'stab', say: [
        'So I stopped being a snake, and I stabbed him. Only a little.',
        'It’s his favorite story now. He shows the scar at feasts.',
        'I have never once been thanked.']},
    ]},
    {id: 'rkday', name: 'Naming Day', pages: [
      {grid: 'three', panels: [
        {pic: 'rkcity', alt: 'A city of gold towers at first light, with a road of every color running up to it', say: ['Years later. He got bigger. The scar didn’t.']},
        {pic: 'rkyardwide', alt: 'Soldiers lined up in a training yard under the city wall', noise: 'march', say: ['Tonight our father would name his heir. There was a feast, and a list with one name on it.']},
        {pic: 'rkthorpose', at: [1.45, 50, 14], alt: 'A red-haired man standing on a barrel with both fists in the air, soldiers all around him', say: ['So he spent the morning the way he spent every morning.', {kthor: 'Who’s next? Quickly. I’ve got a feast.'}]}]},
      {grid: 'talk', panels: [{pic: 'rkyardtalk', alt: 'A woman with a gold braid, hands on her hips, looking at the red-haired man', say: [
        {ksif: 'You’ve put four of them in the infirmary this month.'},
        {kthor: 'Five. One walked it off.'},
        {ksif: 'Your father said to go easy.'},
        {kthor: 'This is easy.'},
        'Sif. The only person in Asgard who told him no and went on living comfortably.']}]},
    ]},
    {id: 'rkyard', name: 'The training yard', far: 'It’s the day he’s to be named heir.', fight: {
      place: 'rkyard', foes: ['rkspar', 'rkspar'], about: 'Two of the king’s soldiers, who drew the short straws. He has been told to go easy.', goal: 'Put them both on the ground',
      pts: 2, clean: 1, packs: {bandage: 1}, won: 'They’ll be fine', tip: 'Boast first. The next thing he hits, he hits much harder.'}},
    {id: 'rkfeast', name: 'The feast', pages: [
      {grid: 'two', panels: [
        {pic: 'rkhallnight', alt: 'A great hall full of people, lit by a fire in the middle', noise: 'cards', say: ['Every lord in the nine realms came to watch a man be told what he already believed.']},
        {pic: 'rkguests', alt: 'Three very tall, pale people in dark furs sitting at the end of a long table', say: ['Even the frost giants sent someone. A prince, Byleist. Father called it peace. Byleist called it dinner.']}]},
      {grid: 'one', panels: [{pic: 'rkbyltable', alt: 'The tall pale prince at the end of the table with a cup in his hand and two loaves in front of him', say: [
        'Mother had put the good bread at his end of the table.',
        'I thought she was being polite.']}]},
      {grid: 'talk', panels: [{pic: 'rkhighseat', alt: 'An old king with one eye on a high seat, a queen beside him, and the red-haired man in front of them', say: [
        {kodin: 'Before the naming, a word about what a king is for.'},
        {kthor: 'Winning.'},
        {kodin: 'I hadn’t finished.'},
        {kthor: 'You were going to say winning.'},
        {kfrigga: 'He was going to say listening, dear.'},
        'Mother. She could stop a war by raising one eyebrow. She usually had to.']}]},
      {grid: 'one', panels: [{pic: 'rkbyltoast', alt: 'The tall pale prince on his feet with a cup raised, and the whole table looking at him', say: [
        {kbyl: 'A toast, then. To the prince of Asgard. May his arm always be stronger than his head.'},
        'The hall went quiet. That’s how you could tell it was a good one.']}]},
    ]},
    {id: 'rkflyte', name: 'Flyting', game: {kind: 'flyte', pic: 'rkbyleist', art: 'feast', safe: true,
      about: 'An old game, and a rude one. Two people trade insults in front of everybody until one of them hasn’t got an answer.',
      how: 'Byleist says something. Pick the answer that turns it back on him. The best answer uses what he just said. Five rounds, and you need three.',
      won: 'The hall is yours', wonSay: 'Byleist sat down. Giants hate sitting down.', lost: 'Out-talked by a giant', lostSay: 'He’ll say he let him win. He didn’t.'}},
    {id: 'rkpunch', name: 'Still smiling', joins: {'rk-sif': []}, choice: {ask: 'Byleist is still smiling.', options: [
      {k: 'swing', name: 'Hit him', pic: 'rkfist', at: '70% 88%', alt: 'A fist, and a very calm face about to meet it', say: 'It’s what everybody expects. Your father is watching.'},
      {k: 'smile', name: 'Let Loki answer', pic: 'rklokilean', at: '50% 50%', alt: 'A dark-haired man with his hand at his chin, thinking', say: 'Your brother has been waiting all night to say something. That should worry you.'}]}},
    {id: 'rkhit', name: 'Still smiling', when: rkChose('rkpunch', 'swing'), tap: {
      pic: 'rkfisttall', then: 'rksmash', alt: 'A fist on its way to a very calm face', at: [67, 57], label: 'Tap when the ring closes', noise: 'smash', word: 'CRACK',
      say: 'He’d been told to go easy. He’d been told to think of the kingdom. He did think of it, for about as long as this takes.',
      good: 'Right on the nose. His guards just stood there with their mouths open. I’d be lying if I said I didn’t enjoy it.',
      after: 'A bit high. It still counts as an insult. His guards certainly thought so.'}},
    {id: 'rkbrawl', name: 'The hall', when: rkChose('rkpunch', 'swing'), fight: t => ({
      place: 'rkhallfight', foes: ['rkguard', 'rkguard', 'rkguard'], waves: {3: ['rkguard']}, scale: [.9, .92], shaken: t.games.rkhit ? 1 : 0, about: `He hit a guest at his own feast. The guest brought friends, and Sif has decided she’d better stand next to him.${t.games.rkhit ? ' It was such a good punch that they haven’t moved yet.' : ''}`, goal: 'Clear the hall',
      pts: 2, clean: 1, packs: {medic: 1}, won: 'The hall is a mess', tip: 'Sif’s Shield wall makes them go through her. Let her take it and let him hit.'})},
    {id: 'rkanswer', name: 'What I said', when: rkChose('rkpunch', 'smile'), place: 'rkhallfight', stage: [
      {on: 'rkbyleist', side: 1}, {say: 'Nothing? And I heard the little one could talk.', who: 'rkbyleist'},
      {on: 'rk-loki', side: 0}, {say: 'I went all the way up to him first. Always do that. It gives people time to worry.'},
      {say: 'Only this, then.', who: 'rk-loki'},
      {quake: 1, noise: 'china'}, {say: 'I won’t repeat it. Your mother would hear about it somehow.'},
      {on: 'rkguard', side: 1, noise: 'march'}, {on: 'rkseer', side: 1}, {say: 'Outside. Now. All of you.', who: 'rkbyleist'},
      {on: 'rk-thor', side: 0}, {say: 'What did you say to him?', who: 'rk-thor'},
      {say: 'I said I liked his hat.', who: 'rk-loki'},
      {say: 'He wasn’t wearing a hat. That’s how my brother knew that it was bad.'}]},
    {id: 'rkyardnight', name: 'Outside', when: rkChose('rkpunch', 'smile'), fight: {
      place: 'rkyardfight', foes: ['rkguard', 'rkseer', 'rkguard'], waves: {3: ['rkguard']}, about: 'Loki answered. It was worse than hitting him. Byleist wants it settled outside, and Sif has decided she’d better come.', goal: 'Settle it',
      pts: 2, clean: 1, packs: {medic: 1}, won: 'Settled', tip: 'The seer makes the others hit harder. Take her out first.'}},
    {id: 'rkwrath', name: 'No name tonight', far: 'The feast went badly.', pages: [
      {grid: 'one', panels: [{pic: 'rkwreck', alt: 'The great hall after a fight, tables on their sides and cups all over the floor', say: ['Nobody was named anything that night.']}]},
      {grid: 'talk', panels: [{pic: 'rkodinangry', alt: 'The old king on his feet, pointing, and the red-haired man looking at the floor', say: [
        {kodin: 'A guest. Under my roof.'},
        {kthor: 'He started it.'},
        {kodin: 'You are not eight.'},
        {kthor: 'He insulted Asgard!'},
        {kodin: 'He insulted you. You have never once been able to tell the difference.'}]}]},
      {grid: 'two', panels: [
        {pic: 'rkhammervault', at: [1.9, 50, 58], alt: 'A hammer standing on a block of stone in a dark room, with light falling on it', say: ['The hammer stayed where it was. He looked at it the whole time Father was shouting.']},
        {pic: 'rklokidoor', alt: 'The dark-haired man standing in a doorway, half in shadow', say: ['I felt sorry for him. I’d like that written down somewhere too.']}]},
      {grid: 'one', panels: [{pic: 'rklokidoor', at: [1.5, 50, 36], alt: 'The dark-haired man in the doorway', say: [
        'Father had been practicing that speech all week, the one about what a king is for. I’d heard it through this door.',
        'It has a very good ending. Nobody ever let him get to it.']}]},
    ]},

    /* Part 2: across the bridge */
    {id: 'rkidea', name: 'A small suggestion', legend: [
      {art: 'whisper', say: [
        'He couldn’t sleep. Neither could I, but I had reasons.',
        ['Going to Jotunheim was his idea. I only held the door.', {lie: 'I may have said the word Jotunheim. Twice. Near him.'}]]},
      {art: 'road', say: [
        'The giants had laughed at him, and he wanted to hear them stop.',
        ['I told him it was dangerous and he ought to stay home.', {lie: 'I told him Father would never allow it. With him that’s the same as a map.'}]]},
    ]},
    {id: 'rkthree', name: 'Three things', game: {kind: 'three', pic: 'rklokilean', art: 'whisper', safe: true,
      about: 'Loki will tell you three things. Two of them are true.',
      how: 'Tap the one that isn’t. Everything you need was in the story so far. Three rounds, and you need two.',
      won: 'You’re learning', wonSay: 'He’ll be harder to catch next time. He practices.', lost: 'He got them past you', lostSay: 'To be fair, he’s been doing it your whole life.'}},
    {id: 'rkwho', name: 'Who’s coming', joins: {'rk-loki': []}, choice: {ask: 'Jotunheim, tonight. Who’s coming?', options: [
      {k: 'friends', name: 'Wake the others', pic: 'rkfriends', at: '40% 55%', alt: 'The woman with the braid, half asleep, already picking up her shield', say: 'Sif, Volstagg, Fandral and Hogun. Loud and loyal, and one of them will tell your father.'},
      {k: 'two', name: 'Just the two of you', pic: 'rktwo', at: '50% 100%', alt: 'Two brothers walking away down a dark hall, one much taller than the other', say: 'You and Loki. Quiet. Nobody to see what happens, and nobody to stop it.'}]}},
    {id: 'rkbridge', name: 'The watchman', pages: [
      {grid: 'film', panels: [{pic: 'rkbifrost', alt: 'A pale man with a great horn standing at the end of a road of every color, with nothing past him but stars', noise: 'wind', say: ['Heimdall watches the bridge. He can hear grass growing.', 'He could certainly hear my brother thinking.']}]},
      {grid: 'talk', panels: [{pic: 'rkheimtalk', alt: 'The watchman, the red-haired man and his brother, close together on the bridge', say: [
        {kheim: 'The king has closed the bridge.'},
        {kthor: 'I’m the king’s son.'},
        {kheim: 'I know whose son you are. I can hear you from the gate.'},
        {kloki: 'He’s only going to look. Looking is allowed.'},
        {kheim: 'When this goes wrong, I was facing the other way.'},
        'It’s the nicest thing he has ever said to me.']}]},
    ]},
    {id: 'rkice', name: 'The ice field', far: 'They’ve crossed into Jotunheim.', fight: t => t.picks.rkwho === 'friends'
      ? {place: 'rkicefight', foes: ['rkraider', 'rkthrower', 'rkwolf', 'rkraider'], waves: {3: ['rkwolf', 'rkthrower']}, guests: ['rk-volstagg', 'rk-fandral'], scale: [1.45, 1.3], about: 'Six of you, on somebody else’s ice, and Volstagg’s armor makes a noise. They heard you a mile off.', goal: 'Get through them',
        pts: 2, clean: 1, packs: {bandage: 1, rush: 1}, won: 'Through', tip: 'The wolves are fast and they make people bleed. Loki’s Whisper makes a bite miss.'}
      : {place: 'rkicefight', foes: ['rkraider', 'rkwolf'], waves: {3: ['rkthrower']}, away: ['rk-sif'], about: 'Two of you, and it’s very quiet. A patrol, and they haven’t seen you yet. He decides that’s their mistake.', goal: 'Get through them',
        pts: 2, clean: 1, packs: {bandage: 1, rush: 1}, won: 'Through', tip: 'Loki’s Double hides him, and his next hit lands much harder.'}},
    {id: 'rkthrym', name: 'The hall of Thrym', pages: [
      {grid: 'two', panels: [
        {pic: 'rkjothall', alt: 'A hall cut out of ice, with pillars as tall as towers', air: 'snow', noise: 'wind', say: ['Giants build the way they talk. Big, cold, and nothing on the walls.']},
        {pic: 'rkbylthrone', at: [1.5, 36, 22], alt: 'The pale prince standing next to an empty chair made of ice', air: 'snow', say: [{kbyl: 'The prince of Asgard, in my father’s house. I don’t remember sending for you.'}]}]},
      {grid: 'talk', panels: [{pic: 'rkbylclose', alt: 'The pale prince and the red-haired man, nose to nose', say: [
        {kthor: 'You laughed at me.'},
        {kbyl: 'Everyone laughs at you. I was the one who did it out loud.'},
        {kthor: 'Say it again.'},
        {kbyl: 'Gladly. And then my father’s champion will have every reason he needs.'},
        'That was the moment to leave. I’d counted four doors.']}]},
      {grid: 'film', panels: [{pic: 'rkgrip', alt: 'A huge pale hand closed around a thin arm in a grey sleeve', air: 'snow', say: [
        'I’d got to the third door when one of them caught my arm.',
        'A frost giant’s grip burns you black with cold. Everybody knows that.',
        'It didn’t burn.',
        'I decided not to think about it for several hundred years.']}]},
    ]},
    {id: 'rkbyl', name: 'Byleist', fight: t => t.picks.rkwho === 'friends'
      ? {place: 'rkthrymfight', foes: ['rkguard', 'rkbyleist', 'rkguard'], guests: ['rk-volstagg', 'rk-hogun'], scale: [1.7, 1.4], about: 'He stopped laughing when my brother hit him. That’s the only part of this I’d do again.', goal: 'Bring Byleist down',
        pts: 3, clean: 1, packs: {medic: 1}, won: 'He’s stopped laughing', tip: 'His Winter slows everyone. When he’s down to half he calls a guard and hits harder, so save something for then.'}
      : {place: 'rkthrymfight', foes: ['rkbyleist'], away: ['rk-sif'], scale: [.62, .86], about: 'He stopped laughing when my brother hit him. That’s the only part of this I’d do again.', goal: 'Bring Byleist down',
        pts: 3, clean: 1, packs: {medic: 1}, won: 'He’s stopped laughing', tip: 'His Winter slows you both. When he’s down to half he calls a guard and hits harder, so save something for then.'}},
    ...[['rkhorns', 'friends', 'rkrunning'], ['rkhorns2', 'two', 'rkrunning2']].map(([id, who, pic]) => ({id, name: 'Horns', when: rkChose('rkwho', who), pages: [
      {grid: 'three', panels: [
        {pic: 'rkridge', alt: 'A line of torches along a ridge of ice at night', air: 'snow', noise: 'march', say: ['Then the horns. Every giant in the valley now knew two princes of Asgard had come to visit.']},
        {pic, alt: 'Small figures running across a field of ice', air: 'snow', say: [{kthor: 'We’re not running. We’re leaving quickly.'}]},
        {pic: 'rkshout', alt: 'The red-haired man shouting up at an empty sky', air: 'snow', say: [{kthor: 'Heimdall! Now would be good!'}, 'Heimdall was facing the other way. He’s very good at it. It takes him a moment to turn round.']}]},
    ]})),
    {id: 'rkhold', name: 'Until the bridge opens', fight: t => t.picks.rkwho === 'friends'
      ? {place: 'rkicefight', foes: ['rkraider', 'rkwolf', 'rkthrower'], waves: {2: ['rkraider'], 3: ['rkwolf', 'rkseer'], 4: ['rkraider'], 5: ['rkthrower']}, hold: 5, guests: ['rk-fandral', 'rk-hogun'], scale: [1.5, 1.6], about: 'They keep coming. You don’t have to beat them. You have to still be here when the sky opens.', goal: 'Last five rounds',
        pts: 2, clean: 1, packs: {bandage: 1}, won: 'The sky opened', tip: 'Don’t chase them. Shields, Boast, and whoever’s hurt stays behind Sif.'}
      : {place: 'rkicefight', foes: ['rkraider', 'rkwolf'], waves: {2: ['rkthrower'], 4: ['rkraider']}, hold: 5, away: ['rk-sif'], about: 'They keep coming. You don’t have to beat them. You have to still be here when the sky opens.', goal: 'Last five rounds',
        pts: 2, clean: 1, packs: {bandage: 1}, won: 'The sky opened', tip: 'Don’t chase them. Boast makes them come to him, and Loki can make one of them miss.'}},
    {id: 'rkhurt', name: 'What it cost', when: rkChose('rkwho', 'friends'), pages: [
      {grid: 'one', panels: [{pic: 'rkcarry', alt: 'The woman with the braid walking home along the bridge without looking back, the red-haired man a few steps behind her', say: [
        'Volstagg took a spear that was meant for my brother. He’ll tell you it was six spears.',
        {kthor: 'He’ll be fine. He’s always fine.'},
        'Nobody answered him. Sif didn’t even look round.']}]},
    ]},
    {id: 'rkquiet', name: 'What it cost', when: rkChose('rkwho', 'two'), pages: [
      {grid: 'one', panels: [{pic: 'rktwoback', alt: 'Two brothers walking back along the bridge, one of them laughing', say: [
        'Nobody was hurt. Nobody saw. He laughed the whole way home.',
        'That was the trouble with it. He hadn’t learned a thing, and I’d learned one I didn’t want.']}]},
    ]},

    /* Part 3: what the hammer thinks */
    {id: 'rkhome', name: 'Home', far: 'They went to Jotunheim, and the giants know it.', rest: 1, pages: [
      {grid: 'talk', panels: [{pic: 'rkfriggaroom', alt: 'The queen at her loom, with both her sons standing in front of her, covered in snow', say: [
        {kfrigga: 'You went to Jotunheim.'},
        {kthor: 'Who told you?'},
        {kfrigga: 'You are covered in snow and your brother is smiling.'},
        {kfrigga: 'Is he hurt?'},
        {kthor: 'I’m fine, Mother.'},
        {kfrigga: 'You’re standing in front of me, dear. Byleist. Is Byleist hurt?'},
        {kthor: 'He’ll live. Why would you care?'},
        {kfrigga: 'Somebody ought to. Sit down, both of you. Let me see those hands.'}]}]},
      {grid: 'one', panels: [{pic: 'rkloom', alt: 'The queen’s hands on the threads of a loom', say: [
        {kfrigga: 'Your father will shout. Let him. Then ask yourself why they laughed, and whether they were wrong.'},
        'He was asleep before she’d finished. She put a blanket on him anyway.']}]},
    ]},
    {id: 'rkafter', name: 'After he fell asleep', legend: [
      {art: 'loom', say: [
        'Everything I can do, she taught me, sitting at that loom. She used to say magic is only paying attention.',
        'She asked me what I was so afraid of.',
        ['I told her nothing at all.', {lie: 'I told her I was afraid he’d be king one day, and he’d never need anybody to hold the door again.'}],
        'She didn’t say anything clever. She moved over so there was room.']},
    ]},
    {id: 'rkprice', name: 'The price', pages: [
      {grid: 'two', panels: [
        {pic: 'rkgatearmy', alt: 'A row of giants standing outside the city wall at dawn, one of them twice the size of the rest', noise: 'march', say: ['The giants were at the gate by dawn. It wasn’t an army. It was a bill.']},
        {pic: 'rkhrun', at: [1.5, 50, 30], alt: 'A giant the color of stone, holding a rock as big as a door over his head', say: ['Hrungnir. Thrym’s champion. He once threw a hill at somebody.']}]},
      {grid: 'one', panels: [{pic: 'rkbread', alt: 'The queen at the city gate at night, holding out a loaf to the giants sitting outside it', noise: 'wind', say: [
        'They’d been sitting out there most of the night. Mother had taken them bread.',
        'I asked her what for. She said they’d come a long way, and every one of them was somebody’s son.']}]},
      {grid: 'talk', panels: [{pic: 'rkodinwall', alt: 'The old king and the red-haired man on top of the wall, looking down', say: [
        {kodin: 'They want an apology or they want a duel. You will apologize.'},
        {kthor: 'To them?'},
        {kodin: 'To them. Out loud. In front of everyone.'},
        'I have never seen him so frightened of anything.']}]},
      {grid: 'film', panels: [{pic: 'rkhammertall', alt: 'The red-haired man with his back to us, in front of a hammer on a block of stone, with light falling on it from a long way up', say: [
        'He went to the hammer first. Of course he did.',
        'If it came with him, he would never have to say sorry to anyone again.']}]},
    ]},
    {id: 'rkworthy', name: 'Lift it', game: {kind: 'worthy', pic: 'rkhammervault', art: 'hammer', safe: true,
      about: 'The hammer picks who carries it. He has never once asked it nicely.',
      how: 'Put your thumb on the hammer and hold it there. Keep it inside the ring while the ring moves. The steadier you are, the further it lifts.',
      won: 'It moved', wonSay: 'The width of a finger. It had never moved for anyone. Then it sat back down.', lost: 'It didn’t move', lostSay: 'He pulled until the stone cracked. The hammer wasn’t interested.'}},
    {id: 'rksorry', name: 'At the gate', choice: {ask: 'An apology, or a duel.', options: [
      {k: 'duel', name: 'Fight Hrungnir', pic: 'rkhrun', at: '50% 0%', fin: 'rkendduel', alt: 'A giant the color of stone, holding a rock as big as a door over his head', say: 'Win, and nobody has to say sorry for anything. That’s how it works. Isn’t it?'},
      {k: 'sorry', name: 'Say you’re sorry', pic: 'rkkneel', at: '20% 100%', fin: 'rkendsorry', alt: 'The red-haired man with his head down in front of a row of giants', say: 'Out loud, in front of everyone. It would be the hardest thing you’ve ever done.'},
      {k: 'loki', name: 'Let Loki handle it', pic: 'rklokilean', at: '50% 50%', fin: 'rkendloki', alt: 'A dark-haired man with his hand at his chin, thinking', say: 'He says he can make all of this go away. He hasn’t said how.'}]}},

    // He fights
    {id: 'rkwalk', name: 'All of him', when: rkChose('rksorry', 'duel'), place: 'rkgatefight', stage: [
      {on: 'rkhrungnir', side: 1, big: 1}, {say: 'Hrungnir doesn’t walk anywhere. He arrives.'},
      {on: 'rk-thor', side: 0}, {say: 'Is that all of him?', who: 'rk-thor'},
      {say: 'Where is your hammer, little prince?', who: 'rkhrungnir'},
      {say: 'I don’t need it.', who: 'rk-thor'},
      {say: 'He’d been practicing that one in front of the mirror.'},
      {hit: 'rk-thor', by: 'rkhrungnir', slow: 1, noise: 'smash'}, {say: 'So Hrungnir went first.'},
      {quake: 1}, {say: 'Good. Now I’m awake.', who: 'rk-thor'}]},
    {id: 'rkduel', name: 'Hrungnir', when: rkChose('rksorry', 'duel'), fight: {
      place: 'rkgatefight', foes: ['rkhrungnir'], only: ['rk-thor'], scale: [.55, .78], backup: {round: 3, id: 'rk-sif'}, about: 'One of him, one of you, and both cities watching. No hammer. He told everyone he didn’t need it.', goal: 'Bring Hrungnir down',
      pts: 3, clean: 1, won: 'Hrungnir is down', tip: 'The whetstone stuns. Boast before he throws it, so the next thing you do counts double. Sif won’t watch for long.'}},
    {id: 'rkwon', name: 'He won', when: rkChose('rksorry', 'duel'), pages: [
      {grid: 'film', panels: [{pic: 'rkwontall', alt: 'The red-haired man with his arms up, standing on a fallen giant, and nobody cheering', say: [
        'He won. He stood on Hrungnir and waited for the cheering.',
        'There wasn’t any.']}]},
      {grid: 'talk', panels: [{pic: 'rkodinquiet', alt: 'The old king, very tired, with his hand over his one eye', say: [
        {kodin: 'You won.'},
        {kthor: 'I told you I would.'},
        {kodin: 'And tomorrow they’ll send someone bigger. You’ve taught them it works.'},
        {kodin: 'I was going to name you tonight. I’m not going to. Not until that hammer says otherwise.'},
        'I’d waited my whole life to hear that. It wasn’t as much fun as I’d thought.']}]},
    ]},
    // He says it
    {id: 'rkkneels', name: 'Out loud', when: rkChose('rksorry', 'sorry'), pages: [
      {grid: 'talk', panels: [{pic: 'rkkneel', alt: 'The red-haired man with his head down in front of a row of giants', say: [
        {kthor: 'I’m… I was. The thing I did. It was.'},
        {kbyl: 'We’re all listening.'},
        {kthor: 'Sorry. I’m sorry. There. It’s said.'},
        'It was the worst apology in the history of the nine realms. But he did say it.',
        {kbyl: 'Accepted. Hrungnir, put the rock down.'},
        'Hrungnir had walked a very long way to throw that rock.']}]},
    ]},
    {id: 'rkrock', name: 'The rock', when: rkChose('rksorry', 'sorry'), fight: t => ({
      place: 'rkgatefight', foes: ['rkhrungnir'], guests: t.picks.rkwho === 'friends' ? ['rk-hogun', 'rk-fandral'] : [], scale: t.picks.rkwho === 'friends' ? [2.4, 2.1] : [1.55, 1.45], about: 'He threw it anyway. Not at my brother. At the gate, with half the city standing behind it.', goal: 'Stop Hrungnir',
      pts: 3, clean: 1, won: 'The gate’s still there', tip: 'Everybody’s here this time. The whetstone stuns, so keep Sif’s wall up and let the rest of them work.'})},
    {id: 'rkforgiven', name: 'The first thing', when: rkChose('rksorry', 'sorry'), pages: [
      {grid: 'film', panels: [{pic: 'rksorrytall', alt: 'The old king with his hand on the red-haired man’s shoulder, on top of the wall', say: [
        {kodin: 'That is the first thing you have ever done that I didn’t have to forgive you for.'},
        'He didn’t name him, mind. One apology doesn’t make a king.',
        'But he looked at him differently, and so did the hammer.',
        'I noticed both. I notice everything. It’s a curse.']}]},
    ]},
    // Loki's way
    {id: 'rkway', name: 'I can fix this', when: rkChose('rksorry', 'loki'), legend: [
      {art: 'deal', say: [
        'I went down to the gate by myself. Somebody had to be sensible.',
        ['I told Hrungnir the plain truth, one honest man to another.', {lie: 'I told him my brother had the hammer and was dying to try it out. He hasn’t, and he wasn’t.'}]]},
      {art: 'ghosts', say: [
        'Then I showed him. Six of my brother, all holding it.',
        ['He left at once. Giants know when they’re beaten.', {lie: 'He threw the rock at the first one. It wasn’t the real one. He was very upset about that.'}]]},
    ]},
    {id: 'rktrick', name: 'Which one', when: rkChose('rksorry', 'loki'), fight: {
      place: 'rkgatefight', foes: ['rkhrungnir', 'rkguard'], only: ['rk-thor', 'rk-loki'], shaken: 2, scale: [.74, .95], about: 'Hrungnir can see six of my brother and he’s hitting the wrong ones. That won’t last. Hit him while it does.', goal: 'Bring Hrungnir down',
      pts: 3, clean: 1, won: 'He never found the right one', tip: 'He starts confused and loses his first turns. Use them. Loki’s Whisper buys more.'}},
    {id: 'rkowed', name: 'A favor', when: rkChose('rksorry', 'loki'), pages: [
      {grid: 'film', panels: [{pic: 'rklokitall', alt: 'The two brothers on top of the wall at sunrise, one of them looking very pleased with himself', say: [
        {kthor: 'You saved me.'},
        {kloki: 'I did. Don’t tell Father how.'},
        'He never apologized and he never fought fair, and Father never knew why the giants went home.',
        'Nobody was named anything.',
        'But my brother owed me one. I’ve always found that more useful than a crown.']}]},
    ]},
    // And under all of it
    {id: 'rksign', name: 'The first sign', legend: [
      {art: 'wolf', say: [
        'That same night, a long way off, in a wood where the trees are iron, a wolf was born.',
        'Nobody in Asgard thought anything of it. I’m told that’s how most endings start.',
        ['I had nothing to do with it.', {lie: 'I’d rather not say what I had to do with it.'}]]},
    ]},
    {id: 'rkover', name: 'The Brothers', over: 'rksorry'},
  ]},
]};

/* ---- The lore: what was going on behind a chapter. p: his picks, seen: the endings he's reached, kept: the picks chapter 2 starts from ---- */
RAGNAROK.chapters[0].lore = (p, seen, kept) => {
  const swing = p.rkpunch === 'swing', friends = p.rkwho === 'friends', by = (duel, sorry, loki) => ({duel, sorry, loki})[p.rksorry];
  return {
    pic: 'rkch1', about: 'What was going on behind the chapter, who everybody is, and which parts come from the old Norse stories.',
    years: [
      ['rkgate', 'When they were eight', 'The snake', 'Loki could change his shape before he could ride a horse. Thor loved snakes, so Loki became one, waited to be picked up, and stabbed him. It’s the oldest joke they have, and the only one they both still tell.'],
      ['rkguests', 'The morning of the naming', 'Why a giant was at the table', 'Odin has kept a peace with Jotunheim since his sons were in their cradles. Asking King Thrym’s son to the feast was the peace. Byleist knew that. It’s why he thought he could say anything he liked.'],
      swing ? ['rkfist', 'The feast', 'You hit him', 'Thor broke a guest’s nose under his father’s roof. In Asgard that’s worse than losing a war. The giants had every right to be angry, and that was the part Thor couldn’t stand.']
        : ['rklokilean', 'The feast', 'You let Loki answer', 'Nobody remembers exactly what Loki said. Everybody remembers Byleist’s face. It still ended outside with weapons, so all it changed was whose fault it was.'],
      ['rkbifrost', 'That night', 'Heimdall looked the other way', 'The king had closed the bridge. Heimdall can hear wool growing on a sheep, so he heard two princes coming. He let them through because he thought Thor needed to find out what would happen.'],
      ['rkgrip', 'In Thrym’s hall', 'The hand that didn’t burn', 'A frost giant’s grip freezes whatever it holds. One of them grabbed Loki by the arm, and nothing happened. He hasn’t told anybody. He’s trying not to tell himself.'],
      friends ? ['rkcarry', 'On the way home', 'What it cost', 'You took your friends, and one of them took a spear. Volstagg will live. Sif walked home ahead of Thor and didn’t look back once.']
        : ['rktwoback', 'On the way home', 'What it cost', 'You went alone, and nobody was hurt. That sounds like the better road. But Thor came home having learned nothing at all, and Loki came home with a secret.'],
      ['rkhrun', 'Dawn', 'The bill', 'Thrym didn’t send an army. He sent one giant with a rock, and a choice: say sorry in front of everyone, or fight. Hrungnir is mostly stone, and so is his heart.'],
      by(['rkendduel', 'The gate', 'He fought', 'Thor won, and it was the wrong thing to win. Nobody cheered. Odin had meant to name him that night, and didn’t.'],
        ['rkendsorry', 'The gate', 'He said it', 'It was a terrible apology, and it was the first one of his life. Hrungnir threw the rock anyway, and Thor stood in front of the gate instead of in front of the giant.'],
        ['rkendloki', 'The gate', 'Loki fixed it', 'Loki lied to a giant and showed him six Thors. It worked. Thor learned nothing, Odin never found out, and Loki is owed a favor.']),
      ['rkhammervault', 'All along', 'The hammer', 'It picks who carries it, and it hasn’t picked. Thor thinks it wants someone strong. Everything in this book is him finding out what it does want.'],
    ],
    asked: 'What Loki lied about',
    wishes: [
      ['“It’s still there, if you ever want to go and see it.”', 'It isn’t. He’ll get to that.'],
      ['“I was the taller one.”', 'He wasn’t, and he isn’t.'],
      ['“Going to Jotunheim was his idea.”', 'Loki said the word Jotunheim twice, near him, and then held the door.'],
      ['“I felt sorry for him.”', 'That one’s true. He’d like it written down.'],
      ['“I told her nothing at all.”', 'He told her all of it.'],
      seen.loki ? ['“The plain truth, one honest man to another.”', 'He told Hrungnir that Thor had the hammer. He didn’t.'] : ['?', 'He tells a much bigger one in an ending you haven’t seen.'],
      ['“I had nothing to do with it.”', 'A wolf was born in the Iron Wood that night. Ask him again in a few chapters.'],
    ],
    who: [
      {id: 'rk-thor', is: 'Odin’s older son', say: 'He’s the strongest person in Asgard and he’s never been told no by anyone he had to listen to. He isn’t cruel. He just hasn’t noticed yet that other people are there.', now: by('He beat Hrungnir and can’t work out why it didn’t feel like winning.', 'He said sorry once. He’s hoping that’s all of them.', 'He owes his brother a favor and doesn’t know what it’ll cost.'), comics: 'Thor is far older than Marvel. The stories about him were written down in Iceland in the 1200s. Marvel’s Thor starts in Journey into Mystery #83, from 1962.'},
      {id: 'rk-loki', is: 'The younger son. He’s telling this', say: 'He’s cleverer than everyone at the table and nobody’s ever asked him to sit at the head of it. He does love his brother. He’d just like his brother to lose once.', now: 'He knows a frost giant’s hand didn’t burn him. He’s decided not to wonder why.', comics: 'In the old stories he isn’t Odin’s son at all. He’s a giant’s son who swore to be Odin’s brother. Marvel’s Loki turns up in Journey into Mystery #85, from 1962.'},
      {id: 'rk-sif', is: 'The best fighter in the yard', say: 'She grew up with both of them and isn’t impressed by either. She follows Thor into every bad idea so that somebody’s there when it goes wrong.', now: friends ? 'She isn’t speaking to him.' : 'Nobody told her about Jotunheim. She’ll find out.', comics: 'In the old stories Sif is famous for her gold hair, and that’s the hair she has here. In the comics it’s black. She starts there in Journey into Mystery #102, from 1964.'},
      {id: 'rk-odin', is: 'The king. He gave an eye for what he knows', say: 'He was exactly like Thor once, and it cost him. He can’t find a way to say so that his son will hear.', now: by('He’s put the naming off until the hammer says otherwise.', 'For the first time, he didn’t have to forgive his son for something.', 'He doesn’t know why the giants went home. It bothers him.'), comics: 'The eye is from the old stories. He traded it for a drink from the well of wisdom.'},
      {id: 'rk-frigga', is: 'The queen, and their mother', say: 'She taught Loki his magic and taught Thor nothing, because he wouldn’t sit still. She always knows where they’ve been. The snow helps.', now: 'She talked to Loki after. He won’t say what about.', comics: 'In the old stories she knows everyone’s fate and never tells. Marvel’s Frigga starts in Journey into Mystery #92, from 1963.'},
      {id: 'rk-heimdall', is: 'He watches the bridge', say: 'He needs less sleep than a bird and can hear grass grow. Nothing crosses the Bifrost without him. Two princes did, and that was his choice.', now: 'He was facing the other way.', comics: 'The horn is from the old stories. It’s called Gjallarhorn, and he’s saving it for the end of the world.'},
      ...friends ? [{id: 'rk-volstagg', name: 'Volstagg, Fandral and Hogun', is: 'The Warriors Three', say: 'One of them eats, one of them flirts and one of them doesn’t talk. They’d follow Thor anywhere, and Thor has never once wondered whether he should let them.', now: 'Volstagg took a spear. He’s telling it as six.', comics: 'They aren’t in the old stories at all. Marvel made them up for Journey into Mystery #119, in 1965.'}] : [],
      {id: 'rkbyleist', is: 'Thrym’s son, a prince of the frost giants', say: 'He came to a feast to see whether Asgard’s next king was as stupid as people said. He left with his answer.', now: swing ? 'He remembers who hit him.' : 'He remembers what Loki said.', comics: 'In the old poems Byleist is only a name. It’s the name of somebody’s brother, and the poems don’t say much more. The rest of him is ours.'},
      {id: 'rkhrungnir', is: 'The giants’ champion', say: 'His head is stone and his heart is stone, and he fights with a whetstone the size of a door. He isn’t angry at anybody. He was sent.', now: by('Flat on his back outside the gate.', 'He threw the rock anyway.', 'He’s still not sure which one was the real one.'), comics: 'He’s straight out of the old stories. Thor’s duel with Hrungnir is one of the best known, and the whetstone is in it.'},
    ],
    teller: 'Loki. He tells it the way he’d like it remembered, and the stone carves what really happened. Catch him in a lie and the stone shows it. He does tell the truth sometimes. It’s what makes the rest work.',
    wait: 'Chapter 2 starts from the ending where he fights Hrungnir. Get that one and this fills in.',
    next: kept && ['Thor beat Hrungnir, and nobody cheered.', 'Odin hasn’t named an heir. He says the hammer decides.', kept.rkwho === 'friends' ? 'Volstagg is in bed with one spear wound and six stories about it.' : 'Only Heimdall knows the brothers went to Jotunheim alone.', kept.rkpunch === 'swing' ? 'Byleist remembers who hit him.' : 'Byleist remembers what Loki said.', 'Loki knows a giant’s hand didn’t burn him.', 'And in the Iron Wood, a wolf is growing.'],
    apart: 'In the comics and the movies Thor already carries the hammer when the story starts. Here he hasn’t earned it, and that’s what this book is about. Hrungnir, Thrym and the horn come from the old Norse stories. Flyting was real, too. People traded insults at feasts as a game. The snake is something Thor mentions in one of the movies, and this is the first time anybody’s shown it. Byleist at the feast is ours.',
  };
};


/* ---- Chapter 2, Small Things. Every id starts with rk2. ---- */
Object.assign(RAGNAROK.chapters[0], {ways: [
  {ask: 'What happened at the feast?', say: 'If you’ve played it more than once, pick either. This chapter starts from the ending where he fights Hrungnir.', list: [{name: 'I hit Byleist', picks: {rkpunch: 'swing'}}, {name: 'I let Loki answer him', picks: {rkpunch: 'smile'}}]},
  {ask: 'Who went to Jotunheim?', list: [{name: 'Everybody', say: 'Sif and the Warriors Three.', picks: {rkwho: 'friends'}}, {name: 'Just the two brothers', picks: {rkwho: 'two'}}]}],
  recap: {picks: {rkpunch: 'swing', rkwho: 'friends', rksorry: 'duel'}, say: ['Thor was going to be named heir to Asgard. At the feast he hit a prince of the frost giants, and nobody was named anything.', 'His brother Loki said the word Jotunheim twice, near him. So they went there in the middle of the night, and it went badly.', 'The giants sent their champion to the gate. Thor could say sorry or he could fight. He fought, and he won, and nobody cheered.', 'There’s a hammer that picks who carries it. It hasn’t picked him.', 'Loki’s the one telling this. He lies. You can catch him at it.']}});
RAGNAROK.chapters.push({name: 'Small Things', pic: 'rkch2', about: 'A stray dog, three hundred years of mail, and a bet he shouldn’t have taken.', voice: 'loki', me: 'kloki', after: [0], team: {}, crew: {from: 0, pts: 24, who: ['rk-thor', 'rk-sif', 'rk-loki']}, packs: {bandage: 2, medic: 1, rush: 1}, truth: 'obey',
  ends: ['This is how it happened. Chapter 3 starts from here.', 'It could have gone this way. Chapter 3 starts from the one where he does what he’s told.'], beats: [

  /* Part 1: the stray */
  {id: 'rk2open', name: 'A year of that', legend: [
    {art: 'bigger', say: [
      'Father was right, of course. The giants sent somebody bigger.',
      'Then they sent somebody bigger than that. It was one a month, for a year.',
      'My brother beat them all, and nobody clapped, and he couldn’t work out why.']},
    {art: 'pup', say: [
      'And in the middle of all that, I came home with a puppy.',
      ['I’d found him by the side of the road. He was nobody’s.', {lie: 'He wasn’t nobody’s. I’ll tell you whose he was. Not yet. Let me have this part first.'}],
      'He could have slept anywhere in the nine realms. He picked my brother’s boots.']},
  ]},
  {id: 'rk2fetch', name: 'Fetch', game: {kind: 'fetch', pic: 'rkch2', pics: ['rk2lawn', 'rks-wolf', 'rks-thor', 'rks-stick', 'rks-hive', 'rks-roses', 'rks-statue', 'rks-wash', 'rks-table', 'rks-barrow', 'rks-crow', 'rks-cake', 'rks-fount'], safe: true,
    about: 'He wants you to throw the stick. He’s only little.',
    how: 'Slide Thor along the path, then throw. The pup runs straight at the ring, and he doesn’t go round things. Six throws, and don’t let him break more than three.',
    won: 'Good boy', wonSay: 'Most of the garden’s still there.', lost: 'He’s sorry', lostSay: 'Look at him. You can’t be cross with that.'}},
  {id: 'rk2grew', name: 'That isn’t a dog', pages: [
    {grid: 'two', panels: [
      {pic: 'rk2pupsmall', alt: 'The red-haired man in a garden, with a very small wolf asleep across his boots', say: [['That was the spring.', 'bl']]},
      {pic: 'rk2pupbig', alt: 'The same garden. The wolf’s as big as a house, the fence is in pieces, and the red-haired man is leaning on its leg', noise: 'bark', say: [['This was the autumn.', 'br']]}]},
    {grid: 'talk', panels: [{pic: 'rk2puptalk', alt: 'The enormous wolf with his tongue out, over the woman with the braid and the red-haired man', say: [
      {ksif: 'That isn’t a dog.'},
      {kthor: 'He’s a big dog.'},
      {ksif: 'He ate the gate.'},
      {kthor: 'It was an old gate.'},
      {ksif: 'Has he got a name?'},
      {kthor: 'Fen. Loki named him.'},
      'I’d named him a good while before that, as it happens.']}]},
    {grid: 'film', panels: [{pic: 'rk2window', alt: 'A tall tower with one lit window. The old king is standing in it, looking down at the wolf running in the garden', say: [
      'Father watched from his window. He never once came down.',
      'I’d seen that look on him before. I’d seen it at the gate.']}]},
  ]},
  {id: 'rk2gatef', name: 'The first of the month', far: 'It’s a year later. Loki’s brought a puppy home, and it’s grown.', fight: {
    place: 'rkgatefight', foes: ['rk2big'], waves: {2: ['rk2bigger'], 4: ['rk2biggest']}, scale: [1.35, 2], about: 'It’s the first of the month, so there’s somebody bigger at the gate. This time they’ve brought spares.', goal: 'See this month’s off',
    pts: 1, clean: 1, packs: {bandage: 1}, won: 'See you next month', tip: 'When one of them lifts his foot, hit him with everything you’ve got. If you do enough he falls over.'}},

  /* Part 2: three hundred years of mail */
  {id: 'rk2room', name: 'The mail', pages: [
    {grid: 'film', panels: [{pic: 'rk2prayers', alt: 'The red-haired man, very small, in a dark round tower with thousands of little lights going all the way up', say: [
      'There’s a room in Asgard nobody talks about.',
      'Whenever somebody down there says one of our names out loud, it ends up in here.']}]},
    {grid: 'talk', panels: [{pic: 'rk2odinroom', alt: 'The old king and the red-haired man among the little lights', say: [
      {kodin: 'These ones are yours.'},
      {kthor: 'Which ones?'},
      {kodin: 'All of them. From that wall up to the roof.'},
      {kthor: 'How long have they been here?'},
      {kodin: 'Three hundred years. A king answers his letters.'},
      {kthor: 'There are thousands!'},
      {kodin: 'There used to be more. Some of them stopped.'},
      'It took my brother until supper to ask him what he’d meant by that.']}]},
  ]},
  {id: 'rk2listen', name: 'The quiet ones', game: {kind: 'listen', pic: 'rk2letters', pics: ['rk2letters'], safe: true,
    about: 'The loud ones are always on top. That doesn’t make them important. It only makes them loud.',
    how: 'There’s one quiet prayer at the bottom of every pile. Drag the loud ones off it, then hold your finger on it until you’ve read it. They come back. Three piles, and you need two.',
    won: 'You heard them', wonSay: 'He’d never noticed that there were any quiet ones.', lost: 'All you heard was shouting', lostSay: 'So did he, for three hundred years.'}},
  {id: 'rk2which', name: 'One of each', choice: {ask: 'Which one do you answer?', about: 'Two of them came in today.', options: [
    {k: 'loud', name: 'King Gorm wants a war won', pic: 'rk2army', at: '50% 60%', alt: 'A king with both his arms in the air and a line of soldiers behind him', say: 'He’s prayed to you every day for a year, very loudly. He’s promised you a statue.'},
    {k: 'quiet', name: 'A girl has lost her mitten', pic: 'rk2runa', at: '50% 70%', alt: 'A small girl with a long braid, pointing at something', say: 'It was red. She only asked once, and she said thank you before you’d done anything.'}]}},

  // The loud one
  {id: 'rk2hill', name: 'King Gorm', when: rkChose('rk2which', 'loud'), pages: [
    {grid: 'two', panels: [
      {pic: 'rk2army', alt: 'A king with both his arms in the air and a line of soldiers behind him', noise: 'march', say: [{kgorm: 'You came! I TOLD them you’d come!'}]},
      {pic: 'rk2hillfolk', alt: 'Three men with sticks, a woman and a small girl, standing in front of a green hill with four houses on it', say: ['What King Gorm wanted was a hill. There were people on it. He hadn’t mentioned the people.']}]},
  ]},
  {id: 'rk2hillf', name: 'The hill', when: rkChose('rk2which', 'loud'), fight: {
    place: 'rk2hillf', foes: ['rk2farmer', 'rk2troll', 'rk2farmer'], waves: {3: ['rk2farmer']}, away: ['rk-sif'], scale: [1, 1.15], about: 'They’d sold all their sheep and rented a troll. The rest of them have got rakes.', goal: 'Win King Gorm’s war for him',
    pts: 1, clean: 1, packs: {bandage: 1}, won: 'It’s Gorm’s hill now', tip: 'The troll heals. Leave the rakes alone and put everything into him.'}},
  {id: 'rk2hillwon', name: 'The same words', when: rkChose('rk2which', 'loud'), pages: [
    {grid: 'talk', panels: [{pic: 'rk2oldman', alt: 'An old man leaning on a stick, looking up at the red-haired man', say: [
      'They put the rakes down. There was an old man at the front. He wasn’t angry. He only looked puzzled.',
      {kman: 'But we prayed to you as well.'},
      {kthor: 'What did you ask for?'},
      {kman: 'The same as him, I suppose. I said please.'},
      'It was the same words, in the same week. My brother had never once thought about that.']}]},
    {grid: 'film', panels: [{pic: 'rk2statue', alt: 'A huge gray statue of the red-haired man with his arms up, and people looking at it', say: [
      'Gorm built the statue. It’s very big.',
      'My brother has never gone back to look at it.']}]},
  ]},
  // The quiet one
  {id: 'rk2mitten', name: 'Runa', when: rkChose('rk2which', 'quiet'), pages: [
    {grid: 'talk', panels: [{pic: 'rk2runa', alt: 'A small girl with a long braid, pointing past the red-haired man', say: [
      {krun: 'You’re very big.'},
      {kthor: 'I’m Thor.'},
      {krun: 'Thor’s got better things to do.'},
      {kthor: 'That’s what I said.'},
      {krun: 'It’s in the pond. Something took it.'},
      {kthor: 'What did?'},
      {krun: 'The horse.'}]}]},
    {grid: 'film', panels: [{pic: 'rk2nokkup', alt: 'A horse’s head and neck coming up out of a dark pond. It’s made of the pond', noise: 'wave', say: [
      'There’s a thing that lives in ponds up there.',
      'It looks like a horse, if somebody had made a horse out of water and never seen its legs.']}]},
  ]},
  {id: 'rk2nokkf', name: 'The Nokk', when: rkChose('rk2which', 'quiet'), fight: {
    place: 'rk2nokkf', foes: ['rk2nokk'], away: ['rk-sif'], scale: [1, 1.25], about: 'It’s lonely, it’s very old, and it’s got one red mitten and doesn’t want to give it back.', goal: 'Get the mitten',
    pts: 1, clean: 1, packs: {bandage: 1}, won: 'One red mitten, wet', tip: 'When it gets hold of somebody, hit it hard before its next turn and it lets go.'}},
  {id: 'rk2mittenwon', name: 'One button', when: rkChose('rk2which', 'quiet'), pages: [
    {grid: 'film', panels: [{pic: 'rk2button', alt: 'A big open hand with one small wooden button in it', say: [
      'She looked at the mitten, front and back, to be sure it was hers.',
      'Then she gave him a button. It was the only one she’d got.',
      'I’ve seen my brother throw away a crown. He kept the button.']}]},
  ]},

  /* Part 3: nothing hard */
  {id: 'rk2night', name: 'A very odd hall', pages: [
    {grid: 'talk', panels: [{pic: 'rk2glovein', alt: 'The two brothers by a small fire in a dark red woolly room, with four round tunnels behind them and a shorter one at the side', noise: 'wind', say: [
      'Then it snowed, and we got lost, and we found a hall to sleep in.',
      'It was a very odd hall. It had one big room, four long ones in a row, and a short one on the side.',
      {kthor: 'Who builds a hall out of wool?'},
      {kloki: 'Somebody cold.'},
      {kthor: 'What’s that noise?'},
      'It was snoring. It was coming from outside, and it was moving the walls.']}]},
  ]},
  ...[
    ['rk2bonk1', 'There was a giant asleep outside, with a hill for a pillow. My brother wanted some quiet, so he climbed up and hit him on the head.', 'BONK', '“Did a leaf fall on me?” said the giant, and he went back to sleep.', 'thud'],
    ['rk2bonk2', 'So he hit him again, a good deal harder. It’s the hardest he’d ever hit anybody.', 'BONK', '“Was that an acorn?” said the giant.', 'smash'],
    ['rk2bonk3', 'So he used both hands, and a run-up.', 'BONK', '“There must be a bird up there,” said the giant, and he pulled his hat down over his ears.', 'quake'],
  ].map(([id, say, word, after, noise], k) => ({id, name: ['Some quiet', 'Harder', 'With a run-up'][k], tap: {pic: 'rk2sleeper', then: 'rk2bonk', at: [31, 48], alt: 'A giant asleep on his back under the moon. From here he looks like hills', label: 'Tap to hit him on the head', say, word, after, noise}})),
  {id: 'rk2skry', name: 'Good morning', rest: 1, pages: [
    {grid: 'film', panels: [{pic: 'rk2mittup', alt: 'An enormous hand holding up a red mitten, with two very small people falling out of it', noise: 'grow', say: [
      'In the morning the giant woke up, and he picked up our hall, and he put it on his hand.',
      'One big room. Four long ones. A short one on the side.',
      'We don’t talk about it.']}]},
    {grid: 'talk', panels: [{pic: 'rk2skrytalk', alt: 'The giant’s friendly face, as big as a house, with the two brothers standing beside it', say: [
      {kskry: 'I wondered who was in my glove. Which one are you?'},
      {kthor: 'I am Thor.'},
      {kskry: 'Are you? I thought you’d be bigger.'},
      {kthor: 'I’m the strongest there is!'},
      {kskry: 'That’s nice. We’ve got some games, up at the house. The children like them. You could have a go.'},
      'I knew who he was. I’d have said so, but I really did want to see this.']}]},
  ]},
  {id: 'rk2castle', name: 'Under the door', pages: [
    {grid: 'one', panels: [{pic: 'rk2outgard', alt: 'The two brothers, tiny, walking between the legs of tables as tall as trees', noise: 'cards', say: [
      'We didn’t open the door. We walked in under it.',
      {kskry: 'We’ll start with something small. Can you finish a drink?'}]}]},
  ]},
  {id: 'rk2outg', name: 'Nothing hard', game: {kind: 'outgard', pic: 'rk2cat', pics: ['rk2outgardf', 'rks-horn'], safe: true,
    about: 'Two games. The giants’ children play them, and they’re all watching.',
    how: 'First you drink the horn. Tap as fast as you can. Then you pick the cat up off the floor. Swipe up, and keep swiping. It’s only a cat.',
    won: 'One paw', wonSay: 'He got one paw off the floor. The hall stopped laughing. He didn’t notice that part.', lost: 'It’s only a cat', lostSay: 'It went back to sleep. The hall was very nice about it, and that was worse.'}},
  {id: 'rk2nurse', name: 'Somebody to wrestle', place: 'rk2outgardf', stage: [
    {on: 'rk-thor', side: 0}, {say: 'I’ll wrestle anybody in this room!', who: 'rk-thor'},
    {on: 'rk2skry', side: 1, big: 1}, {say: 'I don’t like to ask them. They’d feel bad about it.', who: 'rk2skry'},
    {say: 'There’s my old nurse, if you like. She’s not doing anything.', who: 'rk2skry'},
    {off: 'rk2skry'}, {on: 'rk2elli', side: 1}, {say: 'Is this the boy?', who: 'rk2elli'},
    {say: 'She had a stick. She put it down so that it would be fair.'}]},
  {id: 'rk2ellif', name: 'Elli', fight: {
    place: 'rk2outgardf', foes: ['rk2elli'], only: ['rk-thor'], hold: 3, scale: [1, 1.1], about: 'She’s about a hundred and ten, and she’s got a cough.', goal: 'Stay on your feet for three rounds',
    pts: 1, clean: 0, won: 'He went down on one knee', tip: 'You can’t hurt her. Nobody’s ever hurt her. Keep your shields up, use your packs, and don’t fall over.'}},
  {id: 'rk2truth', name: 'Outside', rest: 1, pages: [
    {grid: 'talk', panels: [{pic: 'rk2skryroad', alt: 'The giant’s enormous face. He isn’t smiling now', say: [
      'He walked us out to the road in the morning. He’d stopped smiling.',
      {kskry: 'I’m going to tell you something, now that you’re outside. You’re never getting back in.'},
      {kskry: 'The other end of that horn was in the sea. You’ve drunk so much of it that there’s going to be tides.'},
      {kskry: 'The cat goes all the way round the world, with its tail in its mouth. You got one foot of it off the ground. We thought that you’d drop it.'},
      {kthor: 'And the old woman?'},
      {kskry: 'That was Old Age. Nobody stays up. You went down on one knee.'}]}]},
    {grid: 'film', panels: [{pic: 'rk2plain', alt: 'The two brothers, small, looking at an empty green plain with deep notches in the hills', say: [
      'And then there wasn’t a castle. There was only grass, and three valleys that hadn’t been there the day before.',
      'If you stood a long way back, they were about the shape of my brother’s fist.',
      'He looked at them for a long time. Then he did something I’d never heard him do.',
      'He laughed. It was at himself.']}]},
  ]},
  {id: 'rk2serp', name: 'About the cat', legend: [
    {art: 'snakecat', say: [
      'So he’d picked up the serpent that goes round the world. All he said was that it had been heavier than it looked.',
      ['I’d never seen that cat before in my life.', {lie: 'I knew the cat. I’d known him since he was as long as my arm.'}]]},
  ]},

  /* Part 4: a frog */
  {id: 'rk2bet', name: 'The bet', far: 'They’ve been laughed at by giants, and one of them enjoyed it.', pages: [
    {grid: 'talk', panels: [{pic: 'rk2walkhome', alt: 'The two brothers walking home, one of them pointing at the other', say: [
      {kloki: 'You enjoyed that. You enjoyed losing.'},
      {kthor: 'I didn’t lose. I was lied to.'},
      {kloki: 'You enjoyed being small, then.'},
      {kthor: 'I’ve never been small.'},
      {kloki: 'No. You’d be terrible at it.'},
      {kthor: 'I could be small. I’d be the best at it.'},
      {kloki: 'For a month? No name, no strength, and nobody knowing who you are?'},
      {kthor: 'Easy.'},
      'He really does make it too simple.']}]},
  ]},
  {id: 'rk2frog', name: 'Easy', rise: {from: 'rk-thor', to: 'rk-frog', pic: 'rk2reeds', was: 'Thor', now: 'A frog', k: ['#5f9a3f', '#1f3318', '#d6efa8'], noise: 'croak', say: 'For a month.'}},
  {id: 'rk2pond', name: 'The pond', pages: [
    {grid: 'film', panels: [{pic: 'rk2pondfrog', alt: 'A frog with a big red beard on a lily pad. He’s furious', noise: 'croak', say: [
      'I’d like to say that I felt bad.',
      'I had to sit down. I laughed until I couldn’t see.',
      'I left him the beard. I’m not a monster.']}]},
    {grid: 'talk', panels: [{pic: 'rk2frogs', alt: 'The frog with the beard, an old warty frog, a yellow one and a very small one, on their leaves', say: [
      {kfrog: 'I am Thor, son of Odin!'},
      {kbog: 'That’s nice.'},
      {kfrog: 'I have held back an army of giants!'},
      {ktansy: 'Did they eat you?'},
      {kfrog: 'No!'},
      {ktansy: 'Then you’re doing better than most of us.'},
      {kbog: 'Best keep your head down. It’s nearly morning.'},
      {kfrog: 'What happens in the morning?'},
      {kbog: 'God comes.'}]}]},
  ]},
  {id: 'rk2god', name: 'God comes', pages: [
    {grid: 'film', panels: [{pic: 'rk2heron', alt: 'A heron, taller than the reeds, standing over two very small frogs', noise: 'wings', say: [
      'It was gray, and it was taller than the reeds, and it didn’t make a sound.',
      'It took one of them every morning.']}]},
    {grid: 'talk', panels: [{pic: 'rk2line', alt: 'A row of frogs with their heads down, and a pair of very long legs behind them', say: [
      {kbog: 'We thank you for the morning, and for whoever you don’t pick.'},
      {kfrog: 'That isn’t a god! That’s a bird!'},
      {kbog: 'He’s very tall, he comes when he likes, and he never answers.'},
      {kbog: 'What did you think a god was?'},
      'My brother didn’t say another word all day. I’d been trying to get him to do that for nine hundred years.']}]},
  ]},
  {id: 'rk2hop', name: 'Across', game: {kind: 'hop', pic: 'rk2hopcard', pics: ['rk2water', 'rks-frogsit', 'rks-froghop', 'rks-pad'], safe: true,
    about: 'The little one wants to see the other side. It’s too far for her to swim, so she’s on your back.',
    how: 'Tap a leaf to jump to it. They sink, so don’t stay. When the shadow comes over you, don’t move at all until it’s gone. You can fall in twice.',
    won: 'The other side', wonSay: 'It was the same as this side. She said it was the best thing she’d ever seen.', lost: 'Wet', lostSay: 'She wants to try again tomorrow. She’s wanted to every day.'}},
  {id: 'rk2frogf', name: 'The deep end', fight: {
    place: 'rk2pikef', foes: ['rk2pike'], away: ['rk-thor', 'rk-sif', 'rk-loki'], guests: ['rk-frog', 'rk-tansy', 'rk-bog'], scale: [1.28, 1.25], about: 'There’s a pike in the deep end. He’s about as long as your arm. If you’re a frog, that makes him a longship with teeth.', goal: 'See off the pike',
    pts: 1, clean: 0, packs: {medic: 1}, won: 'He’s gone to find another pond', tip: 'When he goes quiet, he’s about to come up under somebody. Hit him hard, or have Bog get that one still.'}},
  {id: 'rk2month', name: 'A month', pages: [
    {grid: 'three', panels: [
      {pic: 'rk2month2', alt: 'Night. A lot of frogs on one leaf, all singing, with fireflies over them', noise: 'croak', say: ['He learned everybody’s name. There were two hundred and six of them.']},
      {pic: 'rk2month1', alt: 'The frog with the beard, sitting quietly with four others', say: ['He learned to sit still.']},
      {pic: 'rk2month3', alt: 'The frog with the beard and the very small one, asleep next to each other under the stars', say: ['He stopped telling them who he was. Nobody had asked.']}]},
    {grid: 'one', panels: [{pic: 'rk2pondfrog', at: [1.2, 48, 66], alt: 'The frog with the beard on his leaf', say: [
      'When the month was up, I came to get him.',
      {kfrog: 'Could I have another week?'}]}]},
  ]},
  {id: 'rk2stand', name: 'The last morning', pages: [
    {grid: 'film', panels: [{pic: 'rk2stand', alt: 'The heron’s beak coming down. The frog with the beard is standing in front of a much smaller frog', noise: 'wings', say: [
      'On the last morning God came, and he picked the little one.',
      'So my brother got in the way.',
      'He didn’t boast. Nobody there would have known what he was talking about.',
      'He was three inches tall, he had no name and no strength, and he was going to lose.',
      {kfrog: 'Pick somebody else.'}]}]},
    {grid: 'film', panels: [{pic: 'rk2roof', alt: 'The dark room in Asgard. The block of stone is empty, and the hammer is going up through a hole in the roof', noise: 'quake', say: [
      'And a very long way up, something moved.',
      'It had sat on that stone for a thousand years. It went out through the roof.']}]},
  ]},
  {id: 'rk2risen', name: 'It picked', rise: {from: 'rk-frog', to: 'rk-thor', pic: 'rk2risen', was: 'Nobody', now: 'Thor', k: ['#86b4e8', '#101a30', '#e8f4ff'], noise: 'storm', say: 'It picks who carries it.', long: 1}},
  {id: 'rk2bop', name: 'The heron looks up', tap: {pic: 'rk2heronup', then: 'rk2heronbop', at: [28, 57], alt: 'The red-haired man standing in the pond with a hammer. The heron only comes up to his chest', label: 'Tap. Gently', noise: 'punch', word: 'BOP',
    say: 'He was standing in a pond, up to his knees, with a hammer in his hand. The heron looked up at him. It had never had to look up before.',
    good: 'He only tapped it. It’s never been back. The frogs had a meeting about what to do with their mornings.',
    after: 'He missed the first time. It took the hint. The frogs had a meeting about what to do with their mornings.'}},
  {id: 'rk2bye', name: 'Not the whole time', pages: [
    {grid: 'film', panels: [{pic: 'rk2bye', alt: 'A very small frog sitting on the palm of an enormous hand', say: [
      {klittle: 'Were you Thor the whole time?'},
      {kthor: 'Not the whole time.'}]}]},
  ]},
  {id: 'rk2throw', name: 'How it works', game: {kind: 'hammer', pic: 'rk2looks', pics: ['rk2field', 'rks-hammer', 'rks-reach'], safe: true,
    about: 'It’s his. It came through a roof to find him. He’s got no idea how it works.',
    how: 'Flick up to throw it. It always comes back, but it doesn’t say where. Put his hand where the ring is before it lands. Six throws, and you need to catch three.',
    won: 'It’s starting to like him', wonSay: 'He didn’t put it down for three days. He slept holding it.', lost: 'That was his head again', lostSay: 'He says it was on purpose.'}},

  /* Part 5: an order */
  {id: 'rk2arrive', name: 'Home', far: 'He was a frog for a month, and the hammer came to him.', rest: 1, pages: [
    {grid: 'one', panels: [{pic: 'rk2arrivetall', alt: 'The red-haired man outside the city gate with both arms up and the hammer in one hand. The woman with the braid is smiling', noise: 'assemble', say: [
      'He walked in through the front gate with it. The whole city went quiet, and then it didn’t.',
      {kthor: 'Sif! I’ve got to tell you about this frog!'}]}]},
    {grid: 'talk', panels: [{pic: 'rk2siftalk', alt: 'The woman with the braid, fixing the red-haired man’s collar', say: [
      {ksif: 'You’ve got pondweed in your hair.'},
      {kthor: 'That’s from Bog.'},
      {ksif: 'You look different.'},
      {kthor: 'Taller?'},
      {ksif: 'No.'},
      'She fixed his collar. She’d never done that before. I noticed. I notice everything.']}]},
  ]},
  {id: 'rk2feast', name: 'A word about kings', pages: [
    {grid: 'talk', panels: [{pic: 'rk2speech', alt: 'The great hall. The old king on his high seat, the queen beside him, and the red-haired man on one knee', noise: 'cards', say: [
      {kodin: 'Before the naming, a word about what a king is for.'},
      {kthor: 'I’m listening.'},
      'And he was. That’s the part I can’t forgive any of us for.',
      {kodin: 'I was older than you are when somebody told me this. A king—'}]}]},
    {grid: 'film', panels: [{pic: 'rk2doors', alt: 'The doors of the hall standing open on the dark, and a white-haired woman with a staff between them', noise: 'wind', say: ['And the doors opened.']}]},
  ]},
  {id: 'rk2seer', name: 'What she saw', legend: [
    {art: 'seer', say: [
      'She was dead. I should say that first. She’d been dead for nine hundred years, and she’d walked.',
      '“There are three children,” she said. “A wolf, a snake, and a girl.”']},
    {art: 'kids3', say: [
      '“The wolf will swallow the king. The snake will kill his son.”',
      '“And the girl will keep everybody you ever lose, and she won’t give them back.”',
      'Father asked her whose they were. She didn’t say anything. She only looked at me.',
      ['I told them that I’d never heard of any of them.', {lie: 'I said, “They’re mine.” I’d been practicing it for a year. It came out very small.'}]]},
  ]},
  {id: 'rk2order', name: 'An order', pages: [
    {grid: 'talk', panels: [{pic: 'rk2orders', alt: 'The old king pointing, the queen with her hand up to stop him, and Loki looking at the floor', say: [
      {kodin: 'Where are they?'},
      {kloki: 'One of them’s asleep in the garden. You can see him from your window.'},
      {kfrigga: 'They’re children.'},
      {kodin: 'They’re the end of everything.'},
      {kfrigga: 'They can be both, dear. Most children are.'},
      {kodin: 'Thor. You’ve got your hammer. Here’s the first thing I’ll ever ask you to do for me. Take them away, where they can’t hurt anybody.'},
      'He never did finish the other thing.']}]},
  ]},
  {id: 'rk2choose', name: 'What he asked', choice: {ask: 'Your king has asked you to do something.', options: [
    {k: 'obey', name: 'Do what he says', pic: 'rk2obeyc', at: '50% 45%', fin: 'rk2endobey', alt: 'The old king, pointing', say: 'He’s frightened, and he’s your father, and he’s never been wrong before.'},
    {k: 'hide', name: 'Hide them', pic: 'rk2hidec', at: '40% 55%', fin: 'rk2endhide', alt: 'The queen with her hand out to a small girl who’s got one white lock in her black hair', say: 'Your mother’s already got the door open.'},
    {k: 'run', name: 'Let them go', pic: 'rk2runc', at: '50% 75%', fin: 'rk2endrun', alt: 'The wolf and the red-haired man outside the city at night', say: 'There are nine realms. They could have a few hours’ start.'}]}},

  // He does what he's told
  {id: 'rk2rope', name: 'Two of them were easy', when: rkChose('rk2choose', 'obey'), legend: [
    {art: 'gone', say: [
      'We put the snake in the sea. He was as long as my arm. He’s bigger now.',
      'The girl went down, where the dead go. She was six. She asked me whether it was far.']},
    {art: 'rope', say: [
      'That left the wolf. There isn’t a chain that can hold him, so the dwarfs made a rope out of things that aren’t there.',
      'The roots of a mountain. The sound a cat makes when it walks. You’ll have noticed that cats don’t make one.',
      ['I tied the knots, because somebody had to.', {lie: 'I tied the knots because I thought that if I did it, I could tie them loose. The rope tightened itself.'}]]},
  ]},
  {id: 'rk2fen', name: 'A game', when: rkChose('rk2choose', 'obey'), pages: [
    {grid: 'film', panels: [{pic: 'rk2island', alt: 'A bare black rock in a red lake. The wolf’s on it with his tongue out, and there are three people beside him', say: [
      'He thought that it was a game. We’d played so many.',
      'He let us put it on him. Then he pulled at it, and he stopped wagging.']}]},
    {grid: 'one', panels: [{pic: 'rk2asks', alt: 'The wolf’s head, very close, with his mouth open. He isn’t growling', say: [
      'He isn’t stupid. He looked at each of us. Then he opened his mouth, and he waited.',
      'Somebody had to put a hand in it. That’s how you say “I promise” to a wolf.']}]},
  ]},
  {id: 'rk2hand', name: 'I promise', when: rkChose('rk2choose', 'obey'), choice: {ask: 'He’s waiting. Whose hand?', options: [
    {k: 'thor', name: 'Yours', pic: 'rk2hthor', at: '20% 90%', alt: 'The red-haired man with his hand in the wolf’s mouth', say: 'You threw the stick. He knows that hand better than he knows anybody’s.'},
    {k: 'sif', name: 'Sif’s', pic: 'rk2hsif', at: '20% 90%', alt: 'The woman with the braid with her hand in the wolf’s mouth', say: 'She’s stepped in front of you already. She says you’re going to need both of yours.'},
    {k: 'loki', name: 'Loki’s', pic: 'rk2hloki', at: '20% 90%', alt: 'Loki with his hand in the wolf’s mouth', say: 'He’s his father. He hasn’t said anything since you got in the boat.'}]}},
  {id: 'rk2wolff', name: 'Hold him', when: rkChose('rk2choose', 'obey'), fight: {
    place: 'rk2lakef', foes: ['rk2fen'], hold: 5, scale: [1.3, 2.3], about: 'You don’t have to beat him. You only have to hold him still until it’s tied. He still thinks that you’re playing.', goal: 'Hold him for five rounds',
    pts: 2, clean: 0, won: 'It’s tied', tip: 'He’s only playing until his third turn. After that, shields and packs. You don’t have to hurt him.'}},
  {id: 'rk2tied', name: 'The rope held', when: rkChose('rk2choose', 'obey'), mark: t => ({['rk-' + t.picks.rk2hand]: {pow: -2, hand: 1}}), pages: [
    {grid: 'film', panels: [{pic: 'rk2tied', alt: 'The wolf tied down on the rock, and a small boat going away from him with three people in it', say: t => [
      'The rope held.',
      'He bit down. We’d promised him, and he bit down.',
      ...{thor: ['It was my brother’s hand. He didn’t shout. He said, “I know, boy. I know.”'], sif: ['It was Sif’s hand. She didn’t make a sound until we’d got her into the boat.'], loki: ['It was mine. I’ve got a very good one now. You’ve never noticed. Look closer.']}[t.picks.rk2hand],
      'He howled until we couldn’t hear him anymore. I could hear him for a good while after that.']}]},
    {grid: 'film', panels: [{pic: 'rk2nolift', alt: 'The red-haired man on his knees in the dark in front of the hammer, with light coming down on it', say: [
      'There was going to be a feast in the morning. Father was going to do it properly, with the speech and everything.',
      'My brother went to fetch the hammer.',
      'It didn’t move.',
      'He’d done exactly what he was told. I think that was what was wrong with it.']}]},
  ]},
  // He hides them
  {id: 'rk2door', name: 'Mind the step', when: rkChose('rk2choose', 'hide'), pages: [
    {grid: 'one', panels: [{pic: 'rk2door2', alt: 'The queen in a lit doorway, waving in a wolf and a small girl', say: [
      'Mother opened the door before we’d knocked.',
      {kfrigga: 'Quickly. Mind the step. Wipe his feet, Loki.'}]}]},
  ]},
  {id: 'rk2hidef', name: 'The garden door', when: rkChose('rk2choose', 'hide'), fight: {
    place: 'rk2gardenf', foes: ['rkspar', 'rk2captain', 'rkspar'], waves: {2: ['rkspar'], 3: ['rk2captain'], 4: ['rkspar']}, scale: [1.6, 2.7], extra: {'rk-thor': ['rkhammer']}, about: 'Father’s soldiers came looking. They’d all trained with him. They did it anyway, and so did he.', goal: 'Keep them out of the garden',
    pts: 2, clean: 1, won: 'Nobody got in', tip: 'He’s got the hammer now, so use it. Take the captain down before he gives an order.'}},
  {id: 'rk2hid', name: 'Then keep your voice down', when: rkChose('rk2choose', 'hide'), pages: [
    {grid: 'film', panels: [{pic: 'rk2asleep', alt: 'A dark room. The old king in the doorway, looking at a wolf, a snake and a small girl asleep in a heap', say: [
      'It took Father till morning. He stood in the doorway and looked at the three of them, asleep in a heap.',
      {kodin: 'That’s the end of the world you’ve got there.'},
      {kfrigga: 'Then keep your voice down.'},
      'He shut the door again, very quietly.',
      'I’d have liked it to go that way.']}]},
  ]},
  // He lets them go
  {id: 'rk2go', name: 'Fetch', when: rkChose('rk2choose', 'run'), pages: [
    {grid: 'film', panels: [{pic: 'rk2throwstick', alt: 'The red-haired man on the bridge at night with his arm out. The wolf’s running away from him down the bridge, with a small girl on his back', say: [
      'He took them out on the bridge at midnight. He had the stick with him.',
      {kthor: 'Go on, boy. Fetch.'},
      'He threw it as far as it would go. It’s the furthest he’s ever thrown anything.',
      'Then he turned round, because there was somebody behind him.']}]},
  ]},
  {id: 'rk2heimf', name: 'The watchman', when: rkChose('rk2choose', 'run'), fight: {
    place: 'rk2bridgef', foes: ['rk2heim'], scale: [1.2, 1.9], extra: {'rk-thor': ['rkhammer']}, about: 'Heimdall wasn’t facing the other way this time. He’s got orders as well.', goal: 'Get past Heimdall, or keep him busy',
    pts: 2, clean: 1, won: 'They’re away', tip: 'When he puts the horn to his mouth, hit him with everything. If he blows it, you all lose a turn.'}},
  {id: 'rk2ran', name: 'A few hours’ start', when: rkChose('rk2choose', 'run'), pages: [
    {grid: 'film', panels: [{pic: 'rk2gone', alt: 'The red-haired man on the empty bridge, looking at a line of paw prints', say: [
      'The snake went into the first river he saw. The girl held on to the wolf’s ear.',
      'Father looked for them, for years. I don’t think that he looked very hard.',
      'The hammer never got any heavier. I’ve often thought about that.',
      'It would have been a good story. It isn’t the one I’m telling.']}]},
  ]},
  {id: 'rk2over', name: 'Small Things', over: 'rk2choose'},
]});

RAGNAROK.chapters[1].lore = (p, seen, kept) => {
  const loud = p.rk2which === 'loud', by = (obey, hide, run) => ({obey, hide, run})[p.rk2choose], hand = {thor: 'Thor', sif: 'Sif', loki: 'Loki'}[p.rk2hand];
  return {
    pic: 'rkch2', about: 'What was going on behind the chapter, who everybody is, and which parts come from the old Norse stories.',
    years: [
      ['rk2pupbig', 'Spring to autumn', 'The puppy', 'He was small enough to sleep on a boot in April. By October he’d eaten a gate. Thor is the only person in Asgard who was never afraid of him, and Fen has never forgotten it.'],
      ['rk2window', 'All that year', 'What Odin was looking at', 'He gave an eye to know what’s coming, so he’d recognized the pup on the first day. He didn’t say anything to anybody. He hoped that he was wrong.', 'object-position:50% 12%'],
      ['rk2odinroom', 'Winter', 'The mail', 'Every prayer with a god’s name in it goes to that room. Odin reads all of his. It takes him most of the night, and nobody knows that he does it.'],
      loud ? ['rk2statue', 'Midgard', 'You answered the loud one', 'King Gorm got his hill. The people on it moved to a worse one. The statue has got Thor’s name on it, and nobody in that valley has said it since.', 'object-position:50% 20%'] : ['rk2button', 'Midgard', 'You answered the quiet one', 'It’s an ordinary wooden button with four holes. Thor’s been given crowns, ships and a mountain, and this is the only thing he keeps in his pocket.'],
      ['rk2skrytalk', 'The day after', 'The giant with the glove', 'He’s the king of a place called Outgard, and everything in it is a trick. He was frightened the whole time. The three valleys are where Thor hit him on the head. He’d put a mountain in the way.'],
      ['rk2frogs', 'One month', 'Two hundred and six frogs', 'Loki did it to win a bet. He thought that Thor would last a day. He went back every night to see, and he never told him.'],
      ['rk2stand', 'The last morning', 'What the hammer was waiting for', 'Thor had pulled at it with everything he had, and it never moved. He’d stopped thinking about it by the time it came to find him.'],
      by(['rk2endobey', 'The lake', 'He did what he was told', `They tied up a dog that trusted them. ${hand} paid for it with a hand. The next morning the hammer wouldn’t lift, and Thor didn’t need anybody to tell him why.`], ['rk2endhide', 'That night', 'He hid them', 'Frigga had made up three beds before the seer finished talking. In this one, that’s all it took.'], ['rk2endrun', 'That night', 'He let them go', 'He threw the stick, and Fen went after it, and he’s still running. In this one, the hammer never got any heavier.']),
    ],
    asked: 'What Loki lied about',
    wishes: [
      ['“He was nobody’s.”', 'Fen is Loki’s son. He’d been hiding him for a year.'],
      ['“I’d never seen that cat before in my life.”', 'That’s his other son.'],
      ['“I’d never heard of any of them.”', 'He said they were his, in front of the whole hall. It’s the bravest thing he’s done so far, and he’d rather you thought he’d lied.'],
      seen.obey ? ['“I tied the knots, because somebody had to.”', 'He tried to tie them loose.'] : ['?', 'He tells one more, in an ending you haven’t seen.'],
    ],
    who: [
      {id: 'rk-thor', is: 'He’s been a frog', say: 'He found out that he likes people. It turns out that he’d never met any, because he’d always been too busy telling them who he was.', now: by('The hammer came to him, and then it stopped. He isn’t angry at it.', 'He’s got the hammer, and three children asleep on the floor.', 'He’s got the hammer, and he hasn’t got a dog.'), comics: 'In the comics, Loki once turned Thor into a frog too. That one’s set in Central Park, and it’s from Thor #364, in 1986.'},
      {id: 'rk-loki', is: 'Three times a father', say: 'He was going to tell them. He had it all worked out. He was going to wait until everybody liked the dog.', now: by('He’s stopped coming to dinner.', 'He’s sitting outside the door, with a knife, in case.', 'He walks out to the end of the bridge most evenings.'), comics: 'The wolf, the snake and the girl are his children in the old stories as well, and it’s the gods’ fault there too.'},
      {id: 'rk-sif', is: 'She noticed', say: 'She’d been waiting years for him to come home and talk about somebody else. She didn’t think it’d be a frog.', now: by(p.rk2hand === 'sif' ? 'She’s having an iron hand made. She wants it to hold a shield.' : 'She hasn’t said anything about the lake. She’s stopped sleeping.', 'She trained half of those soldiers. She went and said sorry to all of them.', 'She told Odin that she’d let the wolf out. He knew that she hadn’t.'), comics: 'In the old stories it’s the god Tyr who puts his hand in the wolf’s mouth.'},
      {id: 'rk2fen', is: 'A very good boy', say: 'His whole name is Fenrir. He likes sticks, boots, and Thor. He’s never hurt anybody on purpose.', now: by('He’s on the rock. He can see the city from there, at night, when the lights are on.', 'He’s asleep, and he’s taking up most of the room.', 'He’s still got the stick.'), comics: 'The rope’s from the old stories. It’s called Gleipnir, and it’s made out of six things that don’t exist.'},
      {id: 'rk-odin', is: 'He’s been told how he dies', say: 'He sat through the whole thing without moving. Then he did the one thing that would make it come true.', now: by('He got what he asked for. He’s stopped going to the window.', 'He comes to the door every morning, and looks, and goes away again.', 'He’s got people out looking for them. He sends them the wrong way.'), comics: 'In the old stories the wolf does swallow him, at the very end.'},
      {id: 'rk-frigga', is: 'She said they were children', say: 'She’s known about all three of them for years. The snow’s not the only thing that she notices.', now: by('She asked where the girl was. Nobody would tell her.', 'She’s teaching the girl to weave.', 'She leaves a lamp in the window.')},
      {id: 'rk2skry', is: 'The king of Outgard', say: 'He’s a very good liar and a very bad sleeper. He’s never invited anybody since.', now: 'Nobody’s ever found his house again.', comics: 'The glove, the horn, the cat and the old nurse are all in one old story, and it’s about eight hundred years old.'},
      {id: 'rk-bog', name: 'Bog, Tansy and the little one', is: 'The pond', say: 'Bog’s the oldest. Tansy’s the fastest. The little one hadn’t got a name yet, so they’ve called her Thor.', now: 'They have a day off in the mornings now.'},
      ...loud ? [] : [{id: 'rk2runa', is: 'The girl with the mitten', say: 'She’s seven. She only prayed the once, because she didn’t want to be a bother.', now: 'She’s told everybody that she met Thor. Nobody believes her.'}],
      {id: 'rk2volva', is: 'The seer', say: 'She was dead when Odin was young. She got up to tell him this, and then she lay down again.', now: 'She’s gone back to the hill she’s buried in.', comics: 'She’s the one who tells the oldest poem of them all, the one with the end of the world in it.'},
    ],
    teller: 'Loki. It’s harder for him from here on. When he catches himself telling the truth he makes a joke, so watch for those.',
    wait: 'Chapter 3 starts from the ending where he does what he’s told. Get that one and this fills in.',
    next: kept && ['Thor did what he was told, and the hammer won’t lift for him.', `The wolf’s tied up on a rock in a lake, and ${{thor: 'Thor', sif: 'Sif', loki: 'Loki'}[kept.rk2hand] || 'somebody'} has lost a hand.`, 'The snake’s in the sea, and he’s growing.', 'The girl went down to where the dead go. She was six.', 'Odin has started to say what a king is for twice now. Nobody’s heard the end of it.', kept.rk2which === 'quiet' ? 'There’s a wooden button in Thor’s pocket.' : 'There’s a statue of Thor on a hill, and nobody there will say his name.'],
    apart: 'The giant’s glove, the horn, the cat and Old Age are one of the most famous stories about Thor. So is the wolf, the rope and the hand. The mail room, King Gorm, Runa and the pond are ours. In Marvel’s stories Hela isn’t usually Loki’s daughter, and Fenris is only an enemy. Here they were children first.',
  };
};


/* ---- Chapter 3, Away. Every id starts with rk3. ---- */
const rk3quiet = t => t.old?.rk2which !== 'loud', rk3called = (t, a, b, c) => ({thor: a, bog: b, bigger: c})[t.picks.rk3name] || a, rk3iron = (t, who) => t.old?.rk2hand === who;
Object.assign(RAGNAROK.chapters[1], {ways: [
  {ask: 'Which prayer did you answer?', say: 'If you’ve played it more than once, pick either. This chapter starts from the ending where he does what he’s told.', list: [{name: 'King Gorm’s', say: 'He wanted a war won.', picks: {rk2which: 'loud', rk2choose: 'obey'}}, {name: 'The little girl’s', say: 'She’d lost her mitten.', picks: {rk2which: 'quiet', rk2choose: 'obey'}}]},
  {ask: 'Whose hand went in the wolf’s mouth?', list: [{name: 'Thor’s', picks: {rk2hand: 'thor'}}, {name: 'Sif’s', picks: {rk2hand: 'sif'}}, {name: 'Loki’s', picks: {rk2hand: 'loki'}}]}],
  recap: {picks: {rk2which: 'quiet', rk2choose: 'obey', rk2hand: 'thor'}, say: ['Loki had three children, and he hadn’t told anybody: a wolf, a snake and a girl.', 'Thor spent a month as a frog, and he stood in front of somebody smaller than he was. That’s when the hammer picked him.', 'Then a seer said that the three children would be the end of everything, and the king told Thor to take them away. He did what he was told.', 'They tied up the wolf, and he took Thor’s hand off. The snake went in the sea. The girl went down to where the dead go. She was six.', 'In the morning the hammer wouldn’t lift.']}});
RAGNAROK.chapters.push({name: 'Away', pic: 'rkch3', about: 'He left home so that he could stop thinking. He ended up somewhere very loud.', voice: 'loki', me: 'kloki', after: [1], team: {}, crew: {from: 1, pts: 34, who: ['rk-thor', 'rk-sif', 'rk-loki']}, packs: {bandage: 2, medic: 1, rush: 1}, truth: 'all',
  ends: ['This is how it happened. Chapter 4 starts from here.', 'It could have gone this way. Chapter 4 starts from the one where he takes everybody.'], beats: [

  /* Part 1: the guest book */
  {id: 'rk3open', name: 'Thursdays', leaves: ['rk-sif', 'rk-loki'], legend: [
    {art: 'tries', say: [
      'He went down to that hammer every morning for three hundred years.',
      'Then he went on Thursdays. That was about another five hundred.',
      ['It never bothered him.', {lie: 'He used to say sorry to it. He thought that he was the only one in the room.'}]]},
    {art: 'anywhere', say: [
      'One day he walked out to the end of the bridge instead, and Heimdall asked him where to.',
      '“Anywhere,” he said.',
      'Heimdall’s a very literal man.']},
  ]},
  {id: 'rk3inn', name: 'Anywhere', pages: [
    {grid: 'two', panels: [
      {pic: 'rk3town', alt: 'A crooked little town on a rock in the dark, with stars above it and below it and one lit window', noise: 'wind', say: ['Anywhere’s a town. It’s a very long way out, and it’s got one inn.']},
      {pic: 'rk3bar', alt: 'The red-haired man at a bar, with a long row of empty cups in front of him', noise: 'china', say: ['He’d been gone for a week, and he hadn’t told one single person who he was. It was killing him.']}]},
    {grid: 'talk', panels: [{pic: 'rk3keeper', alt: 'A very tall, very polite innkeeper, holding out a thick book', say: [
      {kkeep: 'We only need you to sign the guest book, sir. Everybody does.'},
      {kthor: 'What for?'},
      {kkeep: 'So that we know who’s come.'},
      'It was a very thick book. There were a lot of names in it, and nobody was in there twice.']}]},
  ]},
  {id: 'rk3name', name: 'The guest book', choice: {ask: 'What do you put in the book?', options: [
    {k: 'thor', name: 'Your name', pic: 'rk3page1', at: '50% 66%', alt: 'A page of the book, with THOR written right across it in enormous letters', say: 'THOR, SON OF ODIN, PRINCE OF ASGARD. It takes up most of the page.'},
    {k: 'bog', name: 'Somebody else’s', pic: 'rk3page2', at: '50% 66%', alt: 'A page of the book, with BOG written on it', say: 'You write BOG. He’s the calmest person you ever met, and he’s a frog. He won’t mind.'},
    {k: 'bigger', name: 'Nothing', pic: 'rk3page3', at: '50% 48%', alt: 'A page of the book, with SOMEBODY BIGGER written on it', say: 'You tell him that you’re somebody bigger than he is, and he can mind his own business. He writes that down.'}]}},
  {id: 'rk3sold', name: 'The receipt', pages: [
    {grid: 'film', panels: [{pic: 'rk3book', alt: 'The thick book, shut, on a counter. It says STOCK on the front', noise: 'thud', say: [
      'It wasn’t a guest book.',
      'He went for eleven coins and a chair. I’ve seen the receipt.']}]},
  ]},
  {id: 'rk3cell', name: 'A small room', pages: [
    {grid: 'film', panels: [{pic: 'rk3cell', alt: 'The red-haired man sitting on the floor of a small stone cell, holding his head, under a very high window', noise: 'wave', say: [
      'He woke up in a small room with a drain in it.',
      'There was a noise coming down through the ceiling. He thought that it was the sea.']}]},
    {grid: 'talk', panels: [{pic: 'rk3mates', alt: 'A woman with short hair and a fishing net, next to a snack machine with a helmet on', say: [
      {kdag: 'You’re up. Good. We’re on in ten minutes.'},
      {kthor: 'On what?'},
      {kdag: 'Have you ever been in a fight?'},
      {kthor: 'Have I ever been in a FIGHT?'},
      {kvend: 'I AM A WARRIOR.'},
      {kthor: 'What’s that?'},
      {kdag: 'That’s Vend. He’s a snack machine. He got delivered here by mistake, and nobody’s had the heart to tell him.'},
      {kvend: 'I HAVE KILLED NINE MEN.'},
      {kdag: 'He fell on one.'}]}]},
  ]},
  {id: 'rk3please', name: 'Please fight', place: 'rk3pitf', stage: [
    {on: 'rk-thor', side: 0}, {on: 'rk-dagny', side: 0}, {on: 'rk-vend', side: 0, noise: 'thud'}, {say: 'There were ten thousand seats in there, and they were all full.'},
    {on: 'rk3usher', side: 1}, {say: 'The Ushers haven’t got mouths. They’ve got signs.'},
    {say: 'PLEASE FIGHT', who: 'rk3usher'},
    {say: 'Fight who?', who: 'rk-thor'},
    {off: 'rk3usher'}, {quake: 1}, {on: 'rk3drain', side: 1, big: 1}, {say: 'I never did find out what it was. It lived in the drain, and it came up if you stamped.'},
    {say: 'I WILL GO FIRST.', who: 'rk-vend'},
    {hit: 'rk-vend', by: 'rk3drain', noise: 'crash'}, {say: 'A packet of nuts fell out of him.'},
    {say: 'THAT WAS A WARNING.', who: 'rk-vend'}]},
  {id: 'rk3drainf', name: 'The drain', fight: {
    place: 'rk3pitf', foes: ['rk3drain'], waves: {2: ['rk3louse', 'rk3louse'], 4: ['rk3louse', 'rk3louse']}, guests: ['rk-dagny', 'rk-vend'], scale: [1.32, 1.12], about: 'It’s your first night, and it lives in a drain. It’s got things living on it, as well.', goal: 'Send it back down',
    pts: 2, clean: 1, packs: {bandage: 1}, won: 'THANK YOU, says the sign', tip: 'When it starts to gurgle, somebody’s about to go down the drain. Hit it hard, or have Dagny throw her net on it.'}},
  {id: 'rk3breath', name: 'Thank you', pages: [
    {grid: 'film', panels: [{pic: 'rk3stands', alt: 'The red-haired man taking a bow in the middle of a round arena, with row after row of seats going up all round him', noise: 'assemble', say: [
      'They loved him. He bowed. He bowed to every side of the place, one after the other.',
      'Then they all breathed in.',
      'It was every one of them, at the same time.']}]},
    {grid: 'film', panels: [{pic: 'rk3crowd', alt: 'The same seats, much closer. They’re not people. They’re mouths, hundreds of them, and they all grow out of the same thing', noise: 'groan', say: [
      'So he looked up, and this time he looked properly.',
      'There weren’t ten thousand people up there. There was one. It had ten thousand mouths, and it went all the way round.',
      'It eats noise. It’s always hungry, and it’s always very polite about it.']}]},
  ]},

  /* Part 2: half a loaf */
  {id: 'rk3bread', name: 'Half a loaf', far: 'He signed a book without reading it, and it sold him to an arena.', rest: 1, pages: [
    {grid: 'one', panels: [{pic: 'rk3gap', alt: 'A hole in a stone wall. A hand’s coming through it, holding half a loaf', say: [
      'They gave everybody one loaf a day. New people didn’t get one until the second day, and nobody had told him that.',
      'Then a hand came through a hole in the wall, and it had half a loaf in it.']}]},
    {grid: 'talk', panels: [{pic: 'rk3gaptalk', alt: 'The red-haired man sitting against the wall with the bread in his hand, talking to the hole', say: [
      {kthor: 'I don’t need charity.'},
      {kbruce: 'It isn’t. I can’t eat a whole one. I’ve got a bad stomach.'},
      {kthor: 'What do you do in here?'},
      {kbruce: 'Not a lot. They only send for me once a year.'},
      {kthor: 'You don’t sound like a fighter.'},
      {kbruce: 'Thanks. That’s really nice of you.'},
      'His name was Bruce. He broke it in half every night after that, and my brother always got the bigger half.',
      'I’ve known kings who couldn’t do that.']}]},
  ]},
  {id: 'rk3nights', name: 'Every night', pages: [
    {grid: 'three', panels: [
      {pic: 'rk3n1', alt: 'The red-haired man sitting on top of something with far too many arms. They’re all lying down', noise: 'punch', say: ['He fought every night, and he won every night.']},
      {pic: 'rk3n2', alt: 'A row of Ushers from behind, all holding up signs', say: t => [rk3called(t, 'They had signs made. They’d put the H in the wrong place, and he was too proud to say.', 'They had signs made. It’s hard to look frightening under a sign that says BOG. He managed it.', 'They had signs made. SOMEBODY BIGGER. It used to be what people sent to fight him.')]},
      {pic: 'rk3n3', alt: 'The snack machine leaning forward, while the woman with the net and the red-haired man clap', say: ['He taught Vend to bow. It took a year, and it cracked his glass.']}]},
    {grid: 'film', panels: [{pic: 'rk3cellnight', alt: 'The red-haired man lying awake in his cell at night with his arms behind his head', noise: 'wave', say: [
      'It was never quiet in there. It wasn’t even quiet at night.',
      'I think that’s why he didn’t try very hard to leave.']}]},
  ]},
  {id: 'rk3home', name: 'Where I’m from', pages: [
    {grid: 'talk', panels: [{pic: 'rk3dag', alt: 'The woman with the net and the red-haired man, side by side in the dark, talking', say: t => rk3quiet(t) ? [
      {kdag: t.picks.rk3name === 'thor' ? 'We’ve got a story about somebody with your name, where I’m from.' : 'We’ve got a story about Thor, where I’m from.'},
      {kdag: 'A little girl dropped her mitten in a pond, and he came all the way down, and he fought a horse, and he got it back for her.'},
      {kdag: 'She’s my great-great-great-something. She told everybody. She told them until she was ninety, and nobody ever believed her.'},
      {kthor: 'What color was it?'},
      {kdag: 'The horse?'},
      {kthor: 'The mitten.'},
      {kdag: 'Red. Why?'},
      {kthor: 'No reason.'},
      'He’s still got the button. He held on to it all night, and he didn’t say a word.'] : [
      {kdag: 'There’s a statue, where I’m from. It’s very big. We throw things at it.'},
      {kthor: 'Who’s it of?'},
      {kdag: t.picks.rk3name === 'thor' ? 'Thor. The other one, I mean. No offense.' : 'Thor.'},
      {kdag: 'It was our hill. We prayed to him about it, and so did some king, and the king was louder.'},
      {kdag: 'That was a thousand years ago. We’re still cross.'},
      {kthor: 'Maybe he was sorry.'},
      {kdag: 'Then he could have come back and said so.'},
      'He didn’t say anything after that. It’s the only secret I’ve ever known him to keep.']}]},
  ]},

  /* Part 3: the champion */
  {id: 'rk3champ', name: 'The champion', place: 'rk3pitf', stage: [
    {on: 'rk-thor', side: 0}, {say: 'There was a champion. She’d been there for three hundred years, and nobody had ever beaten her.'},
    {on: 'rk3val', side: 1, big: 1, noise: 'wings'}, {say: 'She never bowed. She came out, and she won, and she went back to her cell.'},
    {say: 'I’ve been looking forward to this!', who: 'rk-thor'},
    {say: 'Why?', who: 'rk3val'},
    {say: 'He had to stop and think about that.'},
    {hit: 'rk-thor', by: 'rk3val', noise: 'spear'}, {say: 'She didn’t.'}]},
  {id: 'rk3valf', name: 'Three hundred years', fight: {
    place: 'rk3pitf', foes: ['rk3val'], only: ['rk-thor'], spar: .3, scale: [.53, .7], about: 'She’s better than you are. She’s better than everybody. She looks as if she’d rather be in bed.', goal: 'Get her down to a third of her health',
    pts: 2, clean: 1, won: 'She’s stopped yawning', lost: 'She yawned', even: 'Ten thousand mouths would like to see that again.', tip: 'Whoever’s down to a third first loses. When she goes up in the air, hit her with everything before she comes back down.'}},
  {id: 'rk3odin', name: 'Odinson', rest: 1, pages: [
    {grid: 'talk', panels: [{pic: 'rk3spear', alt: 'A gray-haired woman in a cloak of black feathers, with her spear at the red-haired man’s neck', say: [
      'He thought that it was going quite well.',
      'Two seconds later he was flat on his back with a spear at his neck, and ten thousand mouths were screaming at her to finish it.',
      {kbrun: 'Odinson.'},
      {kthor: 'How do you know that?'},
      {kbrun: 'You stick your chin out when you’re losing. So does he.'},
      {kbrun: 'I used to work for him. I ran an errand for him once.'},
      {kthor: 'What errand?'},
      {kbrun: 'You tied up the wolf. Did you never ask who took the girl?'},
      'He never had.',
      'Neither had I.']}]},
  ]},
  {id: 'rk3hers', name: 'Hers', legend: [
    {art: 'errand', say: [
      'This one isn’t mine. It’s hers. She gave it to me a long time afterward, because I asked.',
      'You won’t find any lies in it. I’ve looked.',
      'She was the best of the Valkyries. When somebody brave died, she carried them up to the hall. Father asked her to carry somebody down.']},
    {art: 'lantern', say: [
      'She was six. She’d packed a bag, and she’d brought a lantern. Somebody had told her that it’d be dark.',
      'It was me who’d told her.',
      'She asked what the horse was called. He was called Skullbreaker, and he had been for two thousand years. She called him Biscuit, and he let her.']},
  ]},
  {id: 'rk3roadf', name: 'The road down', fight: {
    place: 'rk3road', foes: ['rk3lost', 'rk3lost'], waves: {2: ['rk3lost'], 3: ['rk3oldest'], 4: ['rk3lost']}, guests: ['rk-valk', 'rk-girl', 'rk-biscuit'], away: ['rk-thor'], keep: 'rk-girl', scale: [1, 1.3], about: 'A memory. You’re Brunnhilde. Some of the dead got lost on the way down, and they’ve been out here ever since. They’re cold, and she’s got the only light.', goal: 'Don’t let them get to the girl',
    pts: 1, clean: 0, won: 'They’ve gone on ahead', tip: 'She can talk to them. When one of them’s nearly finished, have her ask his name.'}},
  {id: 'rk3down', name: 'The way down', game: {kind: 'down', pic: 'rk3stairs', pics: ['rk3stairs', 'rks-walkers', 'rks-apart'], safe: true, either: 1,
    about: 'It’s nine days down, and she’s got short legs.',
    how: 'Put your thumb on their hands, and don’t let go. She’ll ask you things on the way. Lean your thumb to the left or the right to answer. There aren’t any wrong ones.',
    won: 'Nine days', wonSay: 'She sang most of the way.', lost: 'Nine days', lostSay: 'She sang most of the way.'}},
  {id: 'rk3hel', name: 'The bottom', pages: [
    {grid: 'film', panels: [{pic: 'rk3helgate', alt: 'A black gate, as tall as a mountain, standing open on nothing. A very small girl’s walking in, holding up a lantern', noise: 'wind', say: t => [
      t.picks.rk3let === 'her' ? 'Brunnhilde couldn’t do it. In the end it was the girl who let go.' : 'So Brunnhilde let go.',
      'She didn’t cry. She held the lantern up, so that they could all see her, and she went in.',
      'I’m told that the first thing she did was ask everybody what they were called.']}]},
    {grid: 'film', panels: [{pic: 'rk3alone', alt: 'The gray-haired woman, alone, at the bottom of a very long black stair', say: [
      'Brunnhilde went back up. She gave Father his spear, and she never told him one word of it.',
      'Then she went and found the loudest place there is.']}]},
  ]},
  {id: 'rk3hear', name: 'If it goes quiet', far: 'The champion used to be a Valkyrie. She’s the one who took Loki’s daughter down.', joins: {'rk-brunn': ['rk3twice', 'keen', 'bigger', 'rk3long', 'steady', 'rk3throw', 'deeper', 'scent', 'rk3choose', 'rk3lift', 'thick', 'low', 'rk3cloak', 'built', 'rk3raise']}, pages: [
    {grid: 'talk', panels: [{pic: 'rk3bars', alt: 'The gray-haired woman and the red-haired man, sitting on the two sides of the same wall', say: [
      {kbrun: 'If it goes quiet, I can hear her. So I came here.'},
      {kthor: 'I hear a dog.'},
      'It’d been a thousand years, and neither of them had ever said it out loud.',
      'Then nobody said anything for a while. And up above them, the whole place started to growl.',
      {kbrun: 'Keep talking. It doesn’t like it when it’s quiet.'},
      {kthor: 'What does it do?'},
      {kbrun: 'I don’t know. Nobody’s ever kept quiet for long enough to find out.'}]}]},
  ]},
  {id: 'rk3pairf', name: 'Pairs night', fight: {
    place: 'rk3pitf', foes: ['rk3louse', 'rk3hobnob', 'rk3louse'], waves: {3: ['rk3louse', 'rk3louse']}, scale: [1.8, 1.9], about: 'They put the two of you on together after that. You’re up against Hob and Nob. They’ve got one body, two heads, and nothing in common.', goal: 'Win pairs night',
    pts: 2, clean: 1, packs: {bandage: 1}, won: 'THANK YOU. SAME TIME TOMORROW?', tip: 'Every so often they stop to have an argument. That’s when you hit them.'}},

  /* Part 4: row nine, seat four */
  {id: 'rk3row', name: 'Row nine, seat four', legend: [
    {art: 'seats', say: [
      'You’ll want to know where I was.',
      ['I looked for him everywhere. I’d nearly given up.', {lie: 'I found him in the first week. I bought a season ticket.'}],
      ['I only stayed for the one night.', {lie: 'I went every night for eleven years. I brought my own cushion.'}]]},
    {art: 'bids', say: [
      ['I did try to buy him back. Money was no object.', {lie: 'I bid ten coins. Somebody else bid eleven, and a chair.'}],
      'It won’t let anybody in who isn’t part of it. So I had to look as if I was part of it.']},
  ]},
  {id: 'rk3wave', name: 'The wave', game: {kind: 'wave', pic: 'rk3rowpic', pics: ['rk3tiers', 'rks-mouth', 'rks-mouthup', 'rks-lokisit', 'rks-lokiup'], safe: true,
    about: 'A memory. You’re Loki, you’re in row nine, and everybody round you is the same person.',
    how: 'Every so often it does a wave. When the wave gets to you, stand up. Tap to do it. If you’re early, or you’re late, it’ll notice that you’re not one of its mouths. It’ll let that go twice.',
    won: 'Part of the crowd', wonSay: 'He says that it was horrible. He did it every night.', lost: 'It noticed', lostSay: 'They threw him out. He came back the next night in a different hat.'}},
  {id: 'rk3visit', name: 'A visitor', place: 'rk3cellf', stage: [
    {on: 'rk-thor', side: 0}, {on: 'rk3usher', side: 1}, {say: 'HELLO, BROTHER', who: 'rk3usher'},
    {say: 'Loki?', who: 'rk-thor'}, {off: 'rk3usher'}, {on: 'rk-loki', side: 1, noise: 'hide'}, {say: 'I’ve only just found you!', who: 'rk-loki'},
    {say: 'You and I have been through that.'},
    {say: 'There’s a season ticket round your neck.', who: 'rk-thor'},
    {say: 'Mother’s had a dream.', who: 'rk-loki'},
    {say: 'What sort of a dream?', who: 'rk-thor'},
    {say: 'The sort that she told everybody about at breakfast. She was laughing.', who: 'rk-loki'},
    {say: 'He stood up. He hadn’t stood up that fast in eleven years.'},
    {say: 'How do I get out of here?', who: 'rk-thor'},
    {say: 'If you win the main event, they’ve got to let you go. It’s in the contract. I’ve read it. I don’t think that anybody else ever has.', who: 'rk-loki'},
    {say: 'Who’s the main event?', who: 'rk-thor'},
    {say: 'On the other side of the wall, somebody stopped chewing.'}]},

  /* Part 5: the main event */
  {id: 'rk3specs', name: 'The main event', far: 'There’s one way out. He has to win the main event.', place: 'rk3pitf', stage: [
    {on: 'rk-thor', side: 0}, {say: 'It was a full house. It’s always a full house.'},
    {on: 'rk3bruce', side: 1}, {say: 'There’s been a mistake! That’s my friend!', who: 'rk-thor'},
    {say: 'No. It’s me. I’m so sorry about this.', who: 'rk3bruce'},
    {say: 'You said that you’d got a bad stomach.', who: 'rk-thor'},
    {say: 'I’ve got a bad everything. Could you hold these? Please. They’re my only pair.', who: 'rk3bruce'},
    {say: t => rk3iron(t, 'thor') ? 'He put his glasses in my brother’s iron hand, and he closed the fingers round them, one at a time.' : 'He put his glasses in my brother’s hand, and he closed his fingers round them.'},
    {say: 'Then he looked up at all that noise, and he winced.'}]},
  {id: 'rk3big', name: 'Once a year', rise: {from: 'rk3bruce', to: 'rk3hulk', pic: 'rk3pitup', was: 'Bruce', now: 'The main event', k: ['#5f9a3f', '#12200c', '#d6efa8'], noise: 'grow', say: 'Once a year.', long: 1}},
  {id: 'rk3r1f', name: 'Round one', fight: {
    place: 'rk3pitf', foes: ['rk3hulk'], only: ['rk-thor'], hold: 3, scale: [1, .6], about: 'Nobody’s ever seen a round two.', goal: 'Still be standing at the end of round one',
    pts: 1, clean: 0, won: 'There’s going to be a round two', tip: 'Every time you hit him he gets angrier, and he hits harder. So maybe don’t. Shields, packs, and stay on your feet.'}},
  {id: 'rk3punch', name: 'One punch', tap: {pic: 'rk3fist', then: 'rk3hole', at: [52, 44], alt: 'An enormous dark fist, coming straight at you, with all of the lights behind it', label: 'Tap when it lands', noise: 'boom', word: 'WALL',
    say: 'My brother had a pair of glasses in one hand. So he only had the other one.',
    good: 'He got his arm up in time. It was a very good block. He went through the wall with it.',
    after: 'He’d just thought of something clever to say.'}},
  {id: 'rk3walls', name: 'Eleven walls', game: {kind: 'walls', pic: 'rk3hole', pics: ['rk3w1', 'rk3w2', 'rk3w3', 'rk3w4', 'rk3w5', 'rk3w6', 'rk3w7', 'rk3w8', 'rk3w9', 'rk3w10', 'rk3w11', 'rks-pan', 'rks-sheet', 'rks-broom', 'rks-duck', 'rks-wcake', 'rks-finger', 'rks-book', 'rks-chair', 'rks-gas', 'rks-dog', 'rks-door'], safe: true, either: 1,
    about: 'There was another wall behind that one, and another one behind that.',
    how: 'There are eleven rooms, and there’s something in every one. He’s holding the glasses, so he’s only got one hand. Tap a thing to grab it. If you grab another one, he drops the first. Whatever he’s holding when he lands is what he’ll fight with.',
    won: 'It’ll have to do', wonSay: 'He got up. He checked the glasses first.', lost: 'Empty-handed', lostSay: 'He went through eleven rooms, and he didn’t like the look of anything.'}},
  {id: 'rk3r2f', name: 'Round two', fight: t => ({
    place: 'rk3pitf', foes: ['rk3hulk2'], only: ['rk-thor'], scale: [.47, .6], extra: RK3_ITEMS[t.picks.rk3item] ? {'rk-thor': ['rk3' + t.picks.rk3item]} : undefined, about: `He climbed back through eleven holes, and he’s got ${RK3_ITEMS[t.picks.rk3item]?.[0] || 'nothing'}. He’s still got the glasses.`, goal: 'Put him down',
    pts: 3, clean: 0, won: 'He’s down', tip: 'He’s got a temper, so make every hit a big one. When he jumps, hit him with everything before he lands.'})},
  {id: 'rk3ears', name: 'Round three', pages: [
    {grid: 'film', panels: [{pic: 'rk3earsp', alt: 'A huge dark shape, bent over in the lights, with both of its hands over its ears', noise: 'roar', say: [
      'He put him down. Nobody’s ever done that, before or since, and he’ll be glad to tell you all about it.',
      'The whole place went mad. It was the best night that it had ever had.',
      'And he got straight back up again, and he was twice the size.',
      'That’s when my brother saw it. He’d got his hands over his ears.',
      {khulk: 'LOUD.'}]}]},
  ]},
  {id: 'rk3sit', name: 'Round three', tap: {pic: 'rk3loaf', then: 'rk3halves', at: [50, 46], alt: 'Two big hands holding half a loaf of bread', label: 'Tap to break it', noise: 'thud', word: 'HALF',
    say: 'So my brother sat down, in the middle of the floor. He’d got a piece of bread in his pocket. He’d always got a piece of bread in his pocket.',
    good: 'He held out the bigger half.', after: 'It broke a bit crooked. He held out the bigger half.'}},
  {id: 'rk3still', name: 'Don’t', game: {kind: 'still', pic: 'rk3supper', pics: ['rk3supper', 'rk2lawn', 'rks-wolf', 'rks-stick'], safe: true,
    about: 'It’s never been quiet in there for longer than a breath. It’ll do anything to make you stop.',
    how: 'Don’t touch the screen. That’s all of it. It’ll ask you to. When he’s finished his piece, pass him another one, and then don’t touch it again.',
    won: 'Not a sound', wonSay: 'You could hear him chewing.', lost: 'It took till morning', lostSay: 'It got a few more mouthfuls out of you first. But it worked.'}},
  {id: 'rk3shut', name: 'Supper', pages: [
    {grid: 'film', panels: [{pic: 'rk3shutp', alt: 'Rows and rows of mouths, all of them shut. Far down below there are two small people sitting on the floor', say: [
      'It takes about four minutes to starve something that’s never missed a meal.',
      'The mouths went one at a time, from the back.',
      'Somebody up in row nine coughed. That was me. I said sorry.',
      'And then there wasn’t any sound in there at all, except for two people having their supper.']}]},
  ]},
  {id: 'rk3small', name: 'There you go', rise: {from: 'rk3hulk', to: 'rk3bruce', pic: 'rk3pitup', was: 'The main event', now: 'Bruce', k: ['#9a8f6a', '#1c1a14', '#f0e8c8'], noise: 'lull', say: 'It was all he’d ever wanted.'}},
  {id: 'rk3careful', name: 'Careful', joins: {'rk-loki': []}, pages: [
    {grid: 'talk', panels: [{pic: 'rk3glasses', alt: 'A big hand, held out flat, with a pair of glasses on it', say: [
      {kthor: 'These are yours.'},
      {kbruce: 'They’re not broken.'},
      {kthor: 'No.'},
      {kbruce: 'You went through eleven walls.'},
      {kthor: 'I was careful.'},
      'I’d known him for fifteen hundred years, and I’d never heard him say that word.']}]},
    {grid: 'film', panels: [{pic: 'rk3doors', alt: 'A long row of cells with all of their doors open, and faces looking out', noise: 'chains', say: [
      'And all of the doors were open. I think it was only ever the noise that was holding them shut.']}]},
  ]},
  {id: 'rk3out', name: 'The way out', choice: {ask: 'It’s asleep. It won’t be asleep for long.', options: [
    {k: 'all', name: 'Take everybody', pic: 'rk3call', at: '50% 45%', fin: 'rk3endall', alt: 'A long line of all sorts of people, waiting', say: 'There are four hundred and eleven of them. It’ll take hours, and it’s going to wake up.'},
    {k: 'few', name: 'Take your friends', pic: 'rk3cfew', at: '50% 55%', fin: 'rk3endfew', alt: 'Three people walking past a row of cells on tiptoe', say: 'If it’s only the four of you, you’ll be home by the morning. Your mother’s had a dream.'},
    {k: 'stay', name: 'Stay', pic: 'rk3cstay', at: '50% 40%', fin: 'rk3endstay', alt: 'The red-haired man alone in the light in the middle of the arena', say: 'They love you here. Nobody’s ever going to ask you to lift anything.'}]}},

  // Everybody
  {id: 'rk3names', name: 'Four hundred and eleven', when: rkChose('rk3out', 'all'), pages: [
    {grid: 'two', panels: [
      {pic: 'rk3line', alt: 'The red-haired man down on one knee, talking to somebody very small at the front of a long line', say: ['We had about an hour. He spent half of it going down the line, asking everybody what they were called. He’d got that from some frogs.']},
      {pic: 'rk3bride', alt: 'A bride and a groom with cake all over them, in front of a hole in a wall', say: [{kthor: 'I’m sorry about the wall.'}, 'The wedding asked if it could come as well.']}]},
    {grid: 'talk', panels: [{pic: 'rk3wakes', alt: 'The red-haired man and the woman with the net, looking up at a ceiling that’s starting to open its mouths', noise: 'groan', say: [
      {kdag: 'It’s waking up.'},
      {kthor: 'How many have we still got to load?'},
      {kdag: 'Most of them.'},
      {kbruce: 'I could do it again. Only the once. I’d know it was you that I was standing next to.'},
      {kbruce: 'Could you hold these?'}]}]},
  ]},
  {id: 'rk3dockf', name: 'The loading door', when: rkChose('rk3out', 'all'), fight: {
    place: 'rk3dock', foes: ['rk3tongue', 'rk3usher', 'rk3tongue'], waves: {2: ['rk3usher'], 3: ['rk3tongue', 'rk3tongue'], 4: ['rk3head'], 5: ['rk3tongue']}, hold: 5, guests: ['rk-hulk', 'rk-vend'], scale: [3.8, 5.4], about: 'It’s woken up, and it hasn’t had any supper. There are four hundred and eleven people behind you, and there’s one door.', goal: 'Hold the door for five rounds',
    pts: 3, clean: 1, won: 'That’s everybody', tip: 'He’s on your side now. Get out of his way.'}},
  {id: 'rk3fleet', name: 'Not Anywhere', when: rkChose('rk3out', 'all'), pages: [
    {grid: 'film', panels: [{pic: 'rk3fleetp', alt: 'A ferry, two barges, half of a hotel and a wedding tent, all roped together, sailing off between the stars', noise: 'motor', say: [
      'There weren’t any ships. There was a ferry, and two barges, and half of a hotel. He tied them all together, and he put the wedding at the front.',
      {kdag: 'Where are we going?'},
      {kthor: 'Anywhere.'},
      {kloki: 'NOT Anywhere.'}]}]},
    {grid: 'talk', panels: [{pic: 'rk3deck', alt: 'The red-haired man and the woman with the net, at the rail of the ferry, with stars behind them', say: t => rk3quiet(t) ? [
      'She asked him where he was from. He didn’t say anything. He got the button out of his pocket, and he gave it to her.',
      {kdag: 'What’s this?'},
      {kthor: 'It was the only one she’d got. I think that you should have it back.'},
      'She looked at it for a very long time.',
      {kdag: 'She always said that she gave him a button.'},
      {kdag: 'We all thought she’d made that part up.'}] : [
      {kthor: 'It was me. With the hill. I’m the one on the statue.'},
      {kdag: 'I know. You’ve got the same nose.'},
      {kthor: 'How long have you known?'},
      {kdag: 'About ten years.'},
      {kthor: 'I’m sorry.'},
      'I don’t think he’d ever said it before without somebody making him.',
      {kdag: 'It’s a bit late.'},
      {kthor: 'I know.'},
      {kdag: 'All right.'}]}]},
  ]},
  {id: 'rk3sif', name: 'A long walk', when: rkChose('rk3out', 'all'), joins: {'rk-sif': []}, pages: [
    {grid: 'talk', panels: [{pic: 'rk3sifgate', alt: 'The woman with the braid, with her arms folded, at the end of the bridge. There’s a great crowd of people behind the red-haired man', say: t => [
      {ksif: 'You said that you were going for a walk.'},
      {kthor: 'It was a long walk.'},
      {ksif: 'It was twelve years.'},
      {kthor: 'Eleven.'},
      {ksif: 'Who are all these people?'},
      {kthor: 'That’s Vend. That’s Dagny. That’s Ulf, and that’s Ulf’s sister. That’s the bride. Don’t ask her about the cake.'},
      'He did all four hundred and eleven of them, and she let him.',
      rk3iron(t, 'sif') ? 'Then she hit him, with the iron one. And then she kissed him. You don’t need to hear about that part.' : 'Then she hit him. And then she kissed him. You don’t need to hear about that part.']}]},
  ]},

  // Only his friends
  {id: 'rk3toes', name: 'On our toes', when: rkChose('rk3out', 'few'), pages: [
    {grid: 'film', panels: [{pic: 'rk3dagsees', alt: 'The woman with the net, standing in the open door of her cell, with one finger to her lips', say: [
      'We went out past the cells on our toes. Nobody said a word. We’d all got very good at it.',
      'Dagny was awake. She saw us go by.',
      'She put her finger to her lips. She thought that we were going to get help.']}]},
  ]},
  {id: 'rk3toesf', name: 'The back door', when: rkChose('rk3out', 'few'), fight: {
    place: 'rk3dock', foes: ['rk3usher', 'rk3head', 'rk3usher'], waves: {2: ['rk3usher'], 4: ['rk3usher']}, scale: [1.65, 1.75], about: 'There are Ushers on the back door. Their signs say NO RE-ENTRY.', goal: 'Get out before it wakes up',
    pts: 2, clean: 1, won: 'You’re out', tip: 'The Head Usher makes the rest of them hit harder. Take that sign off him first.'}},
  {id: 'rk3left', name: 'Home by morning', when: rkChose('rk3out', 'few'), joins: {'rk-sif': []}, pages: [
    {grid: 'film', panels: [{pic: 'rk3leftp', alt: 'A small boat with four people in it, sailing away from a great round building in the dark. One of them’s looking back', say: [
      'We were home by the morning.',
      'He never said anything about it, and nor did I.',
      'He sleeps with the window open now, so that there’s some noise.']}]},
  ]},

  // He stays
  {id: 'rk3stayf', name: 'Come home', when: rkChose('rk3out', 'stay'), fight: {
    place: 'rk3pitf', foes: ['rk3lokif', 'rk3val'], only: ['rk-thor'], scale: [.4, .45], about: 'Your brother’s come down out of the stands to take you home, and he’s brought the champion with him.', goal: 'Make them go away',
    pts: 2, clean: 1, won: 'They’ve gone', tip: 'He’ll get in your head. She’ll come down on it. Get rid of him first.'}},
  {id: 'rk3stays', name: 'He got what he wanted', when: rkChose('rk3out', 'stay'), joins: {'rk-sif': []}, pages: [
    {grid: 'film', panels: [{pic: 'rk3stayp', alt: 'The arena from high up. The red-haired man’s very small down there, with both his arms in the air, next to an enormous statue of himself', noise: 'assemble', say: [
      'So we went home without him.',
      'They built him a statue. Somebody always does.',
      'It was never quiet again. He’d got exactly what he wanted.',
      'I went back once, to tell him something. I had to shout it, and he still couldn’t hear me.']}]},
  ]},

  // And at home
  {id: 'rk3list', name: 'A list', when: t => t.picks.rk3out !== 'stay', legend: [
    {art: 'moved', when: t => t.picks.rk3out === 'all', say: [
      'He walked right past the hammer on his way in, and he didn’t even look at it. Sif saw that. She told me, and we didn’t say anything to him.',
      'That night, when there was nobody there, it moved. It was about the width of a finger.']},
    {art: 'dream', say: [
      'And Mother told us about her dream. She’d dreamed that she died. She thought that it was quite funny.',
      ['So we had our supper, and I forgot all about it.', {lie: 'I went upstairs, and I started a list of everything in the world that could ever hurt her. It took me all night. I was so pleased with that list.'}]]},
  ]},
  {id: 'rk3over', name: 'Away', over: 'rk3out'},
]});

RAGNAROK.chapters[2].lore = (p, seen, kept, old) => {
  const quiet = old?.rk2which !== 'loud', by = (all, few, stay) => ({all, few, stay})[p.rk3out], item = RK3_ITEMS[p.rk3item], said = p.rk3told;
  return {
    pic: 'rkch3', about: 'What was going on behind the chapter, who everybody is, and which parts come from the comics and the old stories.',
    years: [
      ['rk3town', 'Eight hundred years later', 'He didn’t mean the town', 'He’d meant that he didn’t care where he went. Heimdall knew that. He’d watched him walk down to that hammer every Thursday for five hundred years, and he thought that a town with an inn in it might do him some good.'],
      [`rk3page${{thor: 1, bog: 2, bigger: 3}[p.rk3name] || 1}`, 'Anywhere', 'The guest book', ({bog: 'You wrote BOG. The real one’s been dead for a very long time. His great-great-grandchildren still take the mornings off.', bigger: 'You wouldn’t give a name, so they sold you as SOMEBODY BIGGER. It’s the first joke that he ever made about himself, and he didn’t notice that he’d made it.'})[p.rk3name] || 'You wrote your whole name, with all of the titles. They only had room for the first four letters.', 'object-position:50% 30%'],
      ['rk3crowd', 'The arena', 'What’s in the seats', 'Nobody knows how old it is, or where the building stops and it starts. It isn’t cruel. It’s only hungry. It had the signs made because it thought that it’d be rude to shout.', 'object-position:50% 30%'],
      ['rk3gap', 'Every night', 'Half a loaf', 'Bruce hadn’t talked to anybody for four years. He’d heard the new one shouting that he was a prince, and he thought, well, he’s going to be hungry.'],
      ['rk3helgate', 'A thousand years before', 'The girl with the lantern', said ? `Her name’s Hela. She asked if her father was coming to get her, and you said ${said === 'yes' ? '“Yes.” She’s left a light on ever since' : '“I don’t know.” She’s left a light on anyway'}.` : 'Her name’s Hela. She’s been looking after them ever since. Nobody asked her to.', 'object-position:50% 66%'],
      ['rk3earsp', 'The main event', item ? `Round two, with ${item[0]}` : 'Round two, with nothing', 'He’s the only person who’s ever put him down. It made it worse. Everybody who’d ever fought him had been trying to win, so nobody had ever noticed that he was trying to cover his ears.', 'object-position:50% 29%'],
      by(['rk3endall', 'The loading door', 'He took everybody', 'It took three hours. He carried the last eleven of them himself. They call it a fleet now, and nobody’s allowed to laugh.'], ['rk3endfew', 'The back door', 'He took his friends', 'He was home by the morning. Dagny stayed awake for a week, waiting for him to come back with help.'], ['rk3endstay', 'The arena', 'He stayed', 'He’s never lost. He’s got his own gift shop. If you ask him where he’s from, he has to think about it.']),
    ],
    asked: 'What Loki lied about',
    wishes: [
      ['“It never bothered him.”', 'Thor used to say sorry to the hammer, every time. Loki heard him, because he used to go down there as well.'],
      ['“I’d nearly given up.”', 'He found him in the first week. He had a season ticket for eleven years, and he never said hello.'],
      ['“Money was no object.”', 'He was one coin and a chair short.'],
      seen.all || seen.few ? ['“I forgot all about it.”', 'He was up all night, writing a list. He’s still got it.'] : ['?', 'He tells one more, in an ending that you haven’t seen.'],
      ['The one with the lantern', 'There weren’t any lies in that one. It’s the only time that he’s ever said so without being asked.'],
    ],
    who: [
      {id: 'rk-thor', is: rk3called({picks: p}, 'He got sold with his name spelled wrong', 'BOG! BOG! BOG!', 'Somebody Bigger'), say: 'He went away so that he wouldn’t have to hear a dog howling. It took him eleven years to work out that it was all right to sit still.', now: by('He’s learned four hundred and eleven names. He practices them.', 'He sleeps with the window open.', 'He won again last night.'), comics: 'The first comic that’s all about Thor fighting the Hulk is Journey into Mystery #112, from 1965. People have been arguing about who won ever since.'},
      {id: 'rk-brunn', is: 'She used to be a Valkyrie', say: 'She carried the brave ones up for a thousand years, and then she carried one little girl down, and she never picked up anybody again.', now: by('She’s come back to Asgard. She hasn’t been to see the king.', 'She came home, and then she left again.', 'She went back for him twice.'), comics: 'She’s in the oldest stories. In the comics she led the Valkyrior, and she was one of the Defenders, along with the Hulk.'},
      {id: 'rk3bruce', is: 'They send for him once a year', say: 'He’d stopped telling people about the other one. He found that they moved cells.', now: by('He’s got a room with thick walls, and a very big garden. Nobody shouts near it.', 'He got dropped off somewhere quiet.', 'He’s still next door. They share a loaf, most nights.'), comics: 'In a comic called Planet Hulk, from 2006, he gets sent off into space and ends up in an arena there, too.'},
      {id: 'rk-girl', name: 'The girl with the lantern', is: 'Loki’s daughter', say: 'She’s six in that one. She’d packed three pairs of socks, a sandwich, and a stick for Fen.', now: 'She isn’t six now.', comics: 'She’s Hela. In the old stories she was thrown down there as well, and she ended up running it. In the comics she isn’t usually Loki’s daughter.'},
      {id: 'rk-dagny', is: quiet ? 'Her family tells a story about a mitten' : 'She throws things at your statue', say: quiet ? 'She used to fish. She got taken off her own boat, in the middle of a Tuesday. She’s Runa’s great-great-granddaughter, a good many times over.' : 'She used to fish. Her family had a hill once, and she’s heard about it at every birthday that she’s ever had.', now: by(quiet ? 'She’s got the button on a string round her neck.' : 'She’s the one who steers.', 'She’s still waiting.', 'She doesn’t come to the fights.')},
      {id: 'rk-vend', is: 'A WARRIOR', say: 'He was supposed to go to a train station. He’s been in the arena for thirty years, and he’s never lost, because nobody’s ever been told that they were allowed to win.', now: by('He guards the ferry. He’s out of nuts.', 'He stood in front of Dagny’s door all night.', 'HE HAS KILLED TEN MEN.')},
      {id: 'rk3usher', is: 'NO TALKING', say: 'They don’t mean anything by it. They were hired from an agency.', now: by('Some of them got on the boat. Their signs said PLEASE.', 'They’ve put a new sign on the back door.', 'They made him a sash.')},
      {id: 'rk-loki', is: 'Row nine, seat four', say: 'He told himself that he’d go down and say hello as soon as his brother lost one. He never lost one.', now: by('He’s writing something down. He won’t say what.', 'He’s writing something down. He won’t say what.', 'He went back once.')},
    ],
    teller: 'Loki, apart from the one with the lantern. That one belongs to Brunnhilde. She gave it to him when he asked, and he’s never changed a word of it.',
    wait: 'Chapter 4 starts from the ending where he takes everybody. Get that one and this fills in.',
    next: kept && ['Thor’s home, and he’s brought four hundred and eleven people with him. They’ve got a ferry, two barges, and half of a hotel.', 'Brunnhilde’s with them. So’s Bruce.', kept.rk3told === 'yes' ? 'She asked if her father was coming to get her. You said yes.' : 'She asked if her father was coming to get her. You said that you didn’t know.', 'The hammer moved. Nobody’s told him.', 'Frigga’s had a dream that she died.', 'Loki’s making a list.'],
    apart: 'The arena, the Crowd, the Ushers, Dagny and Vend are ours. In Marvel’s stories the Hulk and Thor have fought more than a dozen times, and it’s nearly always about who’s stronger. Brunnhilde comes from the old Norse stories, and Marvel’s got a version of her too. The nine days down to Hel are from the old stories, and so’s the gate.',
  };
};


/* ---- Chapter 4, Everything That Swore. Every id starts with rk4. ---- */
const rk4how = (t, hit, let_, take) => ({hit, let: let_, take})[t.picks.rk4end] || hit;
const rk4help = t => [t.picks.rk4knew >= 6 && 'rk-hrun', ...['gudrun', 'bersi'].map(k => t.picks.rk4who?.includes(k) && 'rk-' + k)].filter(Boolean).slice(0, 2);          // whoever he remembered, at the door
Object.assign(RAGNAROK.chapters[2], {ways: [
  {ask: 'She asked if her father was coming to get her. What did you say?', say: 'That’s Loki’s daughter, on the way down. If you’ve played it more than once, pick either. This chapter starts from the ending where he takes everybody.', list: [{name: 'Yes', picks: {rk3told: 'yes', rk3out: 'all'}}, {name: 'I don’t know', picks: {rk3told: 'dunno', rk3out: 'all'}}]}],
  recap: {picks: {rk2which: 'quiet', rk2hand: 'thor', rk3told: 'yes', rk3let: 'you', rk3out: 'all'}, say: ['Thor couldn’t lift the hammer anymore, so he left home. He signed a book without reading it, and it sold him to an arena.', 'He was there for eleven years. He shared a cell wall and a loaf of bread with a tired man called Bruce, and he met Brunnhilde, who used to be a Valkyrie. She’s the one who carried Loki’s little girl down to where the dead go.', 'He got out by sitting still. Then he went back for everybody else, all four hundred and eleven of them, and he brought them home.', 'And his mother’s had a dream that she died. She thought it was funny. Loki went upstairs and started a list.']}});
RAGNAROK.chapters.push({name: 'Everything That Swore', pic: 'rkch4', about: 'His mother’s had a funny dream. His brother’s written a very long list.', voice: 'loki', me: 'kloki', after: [2], team: {}, crew: {from: 2, pts: 50, who: ['rk-thor', 'rk-sif', 'rk-loki', 'rk-brunn']}, packs: {bandage: 3, medic: 1, rush: 1}, truth: 'lie',
  ends: ['This is how it happened. Chapter 5 starts from here.', 'It could have gone this way. Chapter 5 starts from the one where he makes somebody up.'], beats: [

  /* Part 1: the list */
  {id: 'rk4open', name: 'A full house', legend: [
    {art: 'beds', say: [
      'The house was full. He’d brought four hundred and eleven people home with him, and Mother had found every one of them a bed.',
      'She knew all of their names by lunch. It had taken my brother eleven years to learn how to ask.',
      'She kept going round and counting them. I’d never seen her so happy.']},
    {art: 'awake', say: [
      'She’d had a dream that she died. She’d told everybody, and everybody had laughed, and that was the end of it.',
      ['I slept like a log.', {lie: 'I hadn’t been to bed for three nights. I’d got as far as M.'}]]},
  ]},
  {id: 'rk4bfast', name: 'Breakfast', pages: [
    {grid: 'two', panels: [
      {pic: 'rk4kitchen', alt: 'A huge warm kitchen, full of all sorts of people sitting at one long table. The queen’s at the stove, in an apron', noise: 'china', say: ['She did the breakfast. There were thirty people whose job it was, and she’d made them all sit down.']},
      {pic: 'rk4vendb', alt: 'The snack machine at the table, with a napkin tied round him and a plate in front of him', say: [{kvend: 'I HAVE BROUGHT MY OWN.'}]}]},
    {grid: 'talk', panels: [{pic: 'rk4dream', alt: 'The queen at a kitchen table with a loaf in her hand, laughing, between her two sons', say: [
      {kfrigga: 'I was wearing the green dress. That’s how I knew it was a dream. I haven’t fitted into the green dress for six hundred years.'},
      {kthor: 'And then what?'},
      {kfrigga: 'And then I died, dear. Pass the butter.'},
      {kthor: 'What of?'},
      {kfrigga: 'I’ve no idea. It didn’t hurt. I was only surprised.'},
      'She did the face. Everybody laughed. I laughed.',
      {kfrigga: 'Loki, are you cold?'},
      {kloki: 'No, Mother.'},
      'She asked me that every day.']}]},
  ]},
  {id: 'rk4cradles', name: 'Once', legend: [
    {art: 'cradles', say: [
      'I asked her if she’d ever been frightened. She thought about it, and she said, “Once.”',
      'There was a war on, with the giants. Everybody who could hold a sword had gone to it. There was nobody left in the house but her, and two cradles.',
      'That’s my brother on the left. You can tell. He’s the one with his mouth open.',
      ['And that’s me in the other one.', {lie: 'That isn’t me. She always used to stop for a second, just before she got to that part. I noticed. I notice everything. I never asked her why.'}],
      'Then somebody came in through the window.']},
  ]},
  {id: 'rk4cradlef', name: 'Through the window', fight: {
    place: 'rk4nurseryf', foes: ['rkraider', 'rkthrower'], waves: {3: ['rk4thrym']}, guests: ['rk-frigga', 'rk-cradles'], only: [], keep: 'rk-cradles', scale: [.68, 1.25], about: 'A memory. You’re Mother. There are giants in the house, and there’s nobody else at home. Nobody’s ever warned them about you.', goal: 'Keep them away from the cradles',
    pts: 1, clean: 0, won: 'Shhh', tip: 'She doesn’t like hurting people. When one of them’s nearly finished, send him home to his mother. And if my brother wants to scream, let him.'}},
  {id: 'rk4thrym', name: 'On the floor', pages: [
    {grid: 'talk', panels: [{pic: 'rk4floor', alt: 'An enormous giant with a crown of ice, sitting on a nursery floor with an axe in his lap. The queen’s sitting next to him, and there are two cradles behind them', say: [
      'That last one was their king. He’d come to finish the war himself. He got as far as the cradles, and he stopped.',
      {kthrym: 'I’ve got one of those.'},
      {kfrigga: 'Have you? How old?'},
      {kthrym: 'A week. He’s very small. I don’t think that he’s going to last.'},
      'She’d just hit him with a chair. He’d still got the axe. Do you know what she said?',
      {kfrigga: 'Is he warm enough?'},
      'He hadn’t got an answer to that. So he sat down on the floor, and so did she.',
      'By the time it got light, they’d stopped the war. Father only signed it.',
      'She’d never tell me what was in it.']}]},
  ]},
  {id: 'rk4plan', name: 'Everything', pages: [
    {grid: 'talk', panels: [{pic: 'rk4planp', alt: 'Loki, holding up one end of a very long list. The red-haired man’s reading it. The other end of it goes right out of the door', say: [
      {kthor: 'What is it?'},
      {kloki: 'It’s everything in the world that could hurt her. I’ve put it in order.'},
      {kthor: '“Bees.”'},
      {kloki: 'Under B. Yes.'},
      {kthor: 'What are we going to do to the bees?'},
      {kloki: 'Ask them to promise.'},
      'He looked at it for a long time. I thought that he was going to laugh.',
      {kthor: 'I’ll get my boots.'},
      'He never even asked me if I was serious. It’s the best thing about him.']}]},
    {grid: 'three', panels: [
      {pic: 'rk4a1', alt: 'The woman with the braid, shaking hands with an enormous bear', say: ['Sif did the bears.']},
      {pic: 'rk4a2', alt: 'A hat with a long feather in it, flying through the air with a great many bees behind it', noise: 'buzzer', say: ['Fandral did the bees. He says that they took it very well.']},
      {pic: 'rk4a3', alt: 'The red-haired man down on one knee, holding up a spoon', say: [{kthor: 'Do YOU swear?'}, 'He did the whole drawer, one at a time.']}]},
  ]},
  {id: 'rk4honk', name: 'The ones who said no', place: 'rk4yardf', stage: [
    {on: 'rk-thor', side: 0}, {say: 'Most things said yes. Most things are very fond of her. There were three that said no.'},
    {on: 'rk4goose', side: 1}, {say: 'Do you swear that you’ll never hurt my mother?', who: 'rk-thor'},
    {say: 'HONK.', who: 'rk4goose'},
    {say: 'Is that a yes?', who: 'rk-thor'},
    {hit: 'rk-thor', by: 'rk4goose', noise: 'bite'}, {say: 'It wasn’t a yes.'},
    {on: 'rk4stairs', side: 1, big: 1, noise: 'groan'}, {say: 'Those are the back stairs. They said that it had only ever been the one time.'},
    {on: 'rk4sneeze', side: 1, noise: 'gas'}, {say: 'And that’s a cold. It isn’t a very big one. It killed a king once.'}]},
  {id: 'rk4stubf', name: 'Make them promise', fight: {
    place: 'rk4yardf', foes: ['rk4goose', 'rk4stairs', 'rk4sneeze'], waves: {3: ['rk4goose']}, away: ['rk-brunn'], scale: [1.4, 1.5], about: 'It’s a goose, some stairs and a cold. You’ve beaten giants. You’ll be fine.', goal: 'Make all three of them promise',
    pts: 2, clean: 1, packs: {bandage: 1}, won: 'They promise', tip: 'The goose is quicker than you are. When the stairs creak, somebody’s about to go down them, so hit them hard before they do.'}},
  {id: 'rk4swear', name: 'The rest of it', far: 'Loki’s asking everything in the world to swear that it’ll never hurt their mother.', game: {kind: 'swear', pic: 'rk4g2', pics: ['rk4g1', 'rk4g2', 'rk4g3', 'rk4g4', 'rk4g5', 'rks-xd', 'rks-sprig', ...'spoon soup knife flame mouse bee mush rock owl hog wave crab jelly berg gull bolt snowb goat anvil elli tile moth mat'.split(' ').map(k => 'rks-' + k)], safe: true,
    about: 'It’s the last night. There’s only the rest of the world to do.',
    how: 'Things turn up. Tap each one, and it’ll swear. If it’s got its fingers crossed, tap it again. Some of them need a bit longer, so hold your thumb on those. Try not to let any of them get away.',
    won: 'Everything', wonSay: 'He read the whole list out, from the top. It took an hour and a half.', lost: 'A few of them got away', lostSay: 'My brother went after them in his nightshirt. He’d got them all by the morning.'}},
  {id: 'rk4swore', name: 'In writing', legend: [
    {art: 'swore', say: [
      'Fire swore, and so did water. So did iron, and every stone, and every animal that there is, and every sickness.',
      'The sea took all day. There’s a lot of it.',
      ['I didn’t miss a single thing. I’ve got it in writing.', {lie: 'There was one. It was growing over the west door. It was the size of my thumb, and it had two berries on it, and it was four o’clock in the morning. I put a tick by it anyway.'}]]},
  ]},

  /* Part 2: the party */
  {id: 'rk4party', name: 'The green dress', rest: 1, pages: [
    {grid: 'one', panels: [{pic: 'rk4dress', alt: 'The queen in the doorway of the great hall, in a long green dress, with both her arms out', noise: 'assemble', say: [
      'So we had a party, and she wore the green dress. She’d had it let out.',
      'Volstagg started it. He dropped a knife, and it was going to land on her foot. It went round.']}]},
    {grid: 'three', panels: [
      {pic: 'rk4p1', alt: 'A spoon, flying round the queen’s head in a circle', noise: 'zip', say: ['Then somebody threw a spoon at her. On purpose.']},
      {pic: 'rk4p2', alt: 'The queen, laughing, with cups and bread and boots flying all round her', noise: 'flap', say: ['Then everybody threw everything.']},
      {pic: 'rk4p3', alt: 'The old king with his head back, laughing', say: ['I’d never heard Father laugh before. It sounded like somebody moving a wardrobe.']}]},
  ]},
  {id: 'rk4oldw', name: 'By the door', legend: [
    {art: 'oldwoman', say: [
      'There was an old woman sitting by the door. Nobody’d asked her who she was. There were four hundred and eleven strangers in the house.',
      'Mother would have known that she wasn’t one of them. Mother was busy. She was having a boot thrown at her.',
      '“What a lovely party,” the old woman said. “And did everything swear?”',
      'I showed her the list. I was very proud of that list.',
      ['I’d never seen her before in my life.', {lie: 'I’d married her. It was a long time ago, in a wood where the trees are iron. I didn’t know her that night. She’d got old. I hadn’t been back there since they took the children.'}]]},
  ]},
  {id: 'rk4toss', name: 'Good throw', game: {kind: 'toss', pic: 'rk4p2', pics: ['rk4hallup', 'rks-mum', 'rks-mumcatch', 'rks-mumoh', 'rks-spoon', 'rks-roll', 'rks-boot', 'rks-cab', 'rks-axe', 'rks-chair', 'rks-vendt', 'rks-anvil', 'rks-sprig', 'rks-oldhand'], safe: true, hush: 1,
    about: 'Everybody’s had a go except for you.',
    how: 'You’re Thor. Flick things at your mother. Nothing’s going to hit her. It all swore.'}},
  {id: 'rk4oh', name: 'It didn’t go round', pages: [
    {grid: 'film', panels: [{pic: 'rk4ohp', alt: 'The queen in her green dress, standing quite still, with one hand on her side. Everybody behind her has got their cups up in the air', say: [
      'It didn’t go round.',
      'Everybody cheered. They hadn’t seen.',
      {kfrigga: 'Oh.'}]}]},
    {grid: 'film', panels: [{pic: 'rk4sat', alt: 'The queen, sitting on a wooden chair in the middle of an empty floor, with cups and bread and boots lying all round her', say: [
      'She sat down. There was a chair there. He’d thrown it himself.',
      'It was only a little thing. It had two berries on it.']}]},
  ]},
  {id: 'rk4hand', name: 'Her hand', game: {kind: 'hand', pic: 'rk4hands', pics: ['rk4hands'], safe: true, hush: 1, straight: 1, about: '', how: ''}},
  {id: 'rk4blank', name: 'This one', legend: [
    {art: 'blank', say: [
      'There’s nothing on this one. I’ve tried.',
      'We ate the bread. It was very good bread. Nobody said anything.',
      'It was a Thursday.']},
  ]},
  {id: 'rk4prints', name: 'The door', pages: [
    {grid: 'film', panels: [{pic: 'rk4printsp', alt: 'The doors of the hall, standing wide open on the night. There’s snow blowing in, and one line of footprints going away', noise: 'wind', say: [
      'I don’t know how long it was before somebody noticed that the door was open.',
      'It had been summer that morning. There was snow on the steps, and there was one line of footprints in it.',
      {ksif: 'Thor.'},
      'He’d already gone.']}]},
  ]},

  /* Part 3: iron */
  {id: 'rk4woodf', name: 'The Ironwood', far: 'An old woman put it in his hand. She’s gone, and he’s gone after her.', fight: {
    place: 'rk4woodp', foes: ['rk4iron', 'rk4iron'], waves: {2: ['rk4iron'], 3: ['rk4ang'], 5: ['rk4iron']}, away: ['rk-loki'], scale: [1.55, 1.65], about: 'It’s a wood where all of the trees are iron. She lives here, and so do they. He hasn’t said a word since he left the house.', goal: 'Get to her',
    pts: 3, clean: 1, packs: {medic: 1}, won: 'She’s stopped running', tip: 'The wolves have got iron coats, so save your big hits for her. When she starts to count, hit her with everything before she gets to three.'}},
  {id: 'rk4snow', name: 'Three', pages: [
    {grid: 'talk', panels: [{pic: 'rk4angp', alt: 'An old woman kneeling in the snow, between black iron trees, with a wolfskin round her shoulders. The red-haired man’s standing over her', noise: 'wind', say: [
      {kang: 'One. Two. Three. That’s how many of mine you took.'},
      {kang: 'I’ve only taken one.'},
      {kthor: 'She never did anything to you.'},
      {kang: 'No. She came to see me. She walked all the way out here with a loaf of bread, and she said that she knew what it was like.'},
      {kang: 'I said that she couldn’t possibly.'},
      'None of us knew what that meant. We’d find out in two days.',
      {kthor: 'Everything swore. How did you know that one hadn’t?'},
      {kang: 'Somebody told me. He was ever so proud of it.'},
      {kang: 'Ask your brother.'}]}]},
  ]},
  {id: 'rk4end', name: 'In the snow', choice: {ask: 'She isn’t running anymore.', options: [
    {k: 'hit', name: 'Hit her', pic: 'rk4chit', at: '50% 80%', alt: 'The red-haired man’s fist, with snow on it', say: 'Everybody’s always told you that it’s what you’re for.'},
    {k: 'let', name: 'Let her go', pic: 'rk4clet', at: '50% 100%', alt: 'A line of footprints, going off across the ice', say: 'She’s an old woman, and it’s snowing, and she hasn’t got anybody left.'},
    {k: 'take', name: 'Take her back with you', pic: 'rk4ctake', at: '50% 78%', alt: 'The lights of the city, a long way off, through the iron trees', say: 'There’s a king for this sort of thing. He can decide.'}]}},
  {id: 'rk4hit', name: 'Once', when: rkChose('rk4end', 'hit'), pages: [
    {grid: 'film', panels: [{pic: 'rk4hitp', alt: 'The red-haired man alone in the iron wood, looking at his own hand, with the snow coming down', say: [
      'He hit her once.',
      'I think he’d thought that it would help.',
      'He stood there and he looked at his hand for a long time.']}]},
  ]},
  {id: 'rk4let', name: 'Home', when: rkChose('rk4end', 'let'), pages: [
    {grid: 'film', panels: [{pic: 'rk4letp', alt: 'A very small figure, a long way out on a white frozen lake, walking away', noise: 'wind', say: [
      'He put his hand down. “Go home,” he said.',
      '“I haven’t got one,” she said.',
      'She walked out over the ice, and she didn’t stop. She hadn’t got any shoes on. He could have gone after her. He thinks about that.']}]},
  ]},
  {id: 'rk4take', name: 'The rest of the way', when: rkChose('rk4end', 'take'), pages: [
    {grid: 'film', panels: [{pic: 'rk4takep', alt: 'The red-haired man walking through deep snow with somebody very small in his arms', noise: 'wind', say: [
      'She walked for about a mile, and then she sat down.',
      'So he picked her up. It’s a long way, and he carried her the whole of it.',
      'When he got to the gate and put her down, she’d gone.']}]},
  ]},
  {id: 'rk4tree', name: 'Behind a tree', legend: [
    {art: 'behind', say: t => [
      ['I went after him as fast as I could. I got there too late.', {lie: 'I was there for all of it. I was standing behind a tree. I heard what she said about me, and I didn’t come out.'}],
      rk4how(t, 'That night the hammer went down into the stone. It was about an inch.', 'He walked home on his own. I let him get a long way ahead.', 'He asked if there was somebody who could tell him what she’d been called. I said that I’d never met her.')]},
  ]},

  /* Part 4: lights */
  {id: 'rk4shore', name: 'On the beach', rest: 1, pages: [
    {grid: 'film', panels: [{pic: 'rk4beach', alt: 'A long dark beach with a ship on it, and hundreds of people standing very close together', noise: 'wave', say: [
      'Everybody came. The people off the ferry had made lanterns. There was one for each of us.',
      'Vend had turned his lights down. Nobody’d asked him to. I hadn’t known that he could.']}]},
    {grid: 'talk', panels: [{pic: 'rk4odinup', alt: 'The old king, standing up in front of everybody, looking at the sea', say: [
      {kodin: 'I’m supposed to say something.'},
      {kodin: 'I’ve had a speech for years. It’s about what a king is for.'},
      'Nobody interrupted him. My brother was listening. So was I. You could hear the sea.',
      {kodin: 'A king…'},
      'He stood there for a while. Then he sat down.',
      'It was only the last bit of it that he couldn’t say.']}]},
  ]},
  {id: 'rk4lights', name: 'Lights', game: {kind: 'lights', pic: 'rk4sea', pics: ['rk4sea', 'rks-light', 'rks-ship'], safe: true, hush: 1, about: 'There’s one for everybody.', how: 'Tap to send them out. There isn’t anything to win.'}},
  {id: 'rk4byl', name: 'Somebody tall', far: 'They’ve lost their mother. Somebody’s come to the beach on his own.', pages: [
    {grid: 'film', panels: [{pic: 'rk4tall', alt: 'Somebody very tall and pale, walking along the dark beach, by himself', noise: 'wave', say: [
      'When they’d all gone out, there was somebody coming along the beach.',
      'It was Byleist. He’d come all the way from Jotunheim, and he was on his own, and he hadn’t got a light.',
      'Every sword in Asgard came out.',
      {kodin: 'Put those away.'}]}]},
    {grid: 'talk', panels: [{pic: 'rk4ours', alt: 'The old king between two people. One’s the tall pale prince. The other one’s Loki', say: [
      {kbyl: 'I only came to see the ship. Then I’ll go.'},
      {kthor: 'What was she to you?'},
      {kodin: 'She’s his mother.'},
      'I laughed. I thought that it was a very odd time to make a joke.',
      {kodin: 'There was a war. We could only think of one way to stop it. Nobody burns down a city when his own boy’s asleep in it.'},
      {kodin: 'So Thrym gave us his son. And we gave him ours.'},
      'He was looking at Byleist when he said “ours.” So I turned round, to see who the other one was.',
      'There wasn’t anybody behind me.']}]},
  ]},
  {id: 'rk4rock', name: 'Two cradles', game: {kind: 'rock', pic: 'rk4room', pics: ['rk4room', 'rks-crib', 'rks-bab1', 'rks-bab1x', 'rks-bab2', 'rks-bab2x', 'rks-bab3', 'rks-bab3x', 'rks-dark'], safe: true, hush: 1,
    about: 'A memory. Father told me this one. He had to stop twice.',
    how: 'There are two cradles, and you’ve got two hands. Tap one to rock it. Don’t let either of them stop.'}},
  {id: 'rk4two', name: 'What was she like?', pages: [
    {grid: 'talk', panels: [{pic: 'rk4twop', alt: 'Loki and the tall pale prince, sitting next to each other on the sand, looking at the sea', noise: 'wave', say: [
      'I went and sat down by the water. He came and sat next to me. He didn’t ask if he could.',
      {kbyl: 'What was she like?'},
      'I’d never had to tell anybody that. Everybody’d always known.',
      {kloki: 'She always knew where you’d been.'},
      {kloki: 'She put the good bread at your end of the table. At that feast.'},
      {kbyl: 'I thought that she was showing off.'},
      {kloki: 'What’s mine like?'},
      {kbyl: 'Big. He doesn’t say much. There’s a very small cup on his shelf, and nobody’s allowed to touch it.'},
      'We were still there when it got light. He’d never sent a lantern out before. I showed him how you hold it.']}]},
  ]},
  {id: 'rk4cold', name: 'Every day', legend: [
    {art: 'blankets', say: [
      '“Are you cold?” She asked me that every day for fifteen hundred years. I thought that it was only something that mothers say.',
      'I’m a frost giant. I’ve never been cold in my life.',
      'She knew that. She asked me anyway.',
      ['I wasn’t angry with her. She’d done what she thought was best.', {lie: 'I was so angry that I couldn’t see. I’d have given anything to have her back, so that I could shout at her.'}]]},
  ]},

  /* Part 5: down */
  {id: 'rk4know', name: 'The way', rest: 1, pages: [
    {grid: 'talk', panels: [{pic: 'rk4knowp', alt: 'The red-haired man sitting on the floor in front of a loom with nobody at it. The gray-haired woman’s standing in the doorway', say: [
      'My brother had sat down in front of her loom, and he hadn’t got up again.',
      {kbrun: 'I know the way.'},
      {kthor: 'The way where?'},
      {kbrun: 'Down.'},
      'She’d said that she’d never go back there. She’d been saying it for a thousand years.',
      {kbrun: 'I left a little girl down there. I’d like to see if she got tall.'},
      'So he got up.']}]},
  ]},
  {id: 'rk4stay', name: 'Somebody had to', legend: [
    {art: 'ride', say: [
      'They took the horse. He was very old by then, and he still answered to Biscuit.',
      ['They asked me if I was coming. I would have, but somebody had to stay with Father.', {lie: 'My daughter lives down there. I’d never been to see her. A thousand years, and I’d never been once. I’d sent socks.'}]]},
  ]},
  {id: 'rk4names', name: 'Everybody he ever hit', far: 'Thor and Brunnhilde have gone down to where the dead go, to ask for his mother back.', game: {kind: 'names', pic: 'rk4bridgep', pics: ['rk4bridgep', 'rkd-bersi', 'rkd-tove', 'rkd-orm', 'rkd-gudrun', 'rkd-skarde', 'rkd-egil', 'rkd-ulla', 'rkd-hrun'], safe: true, either: 1,
    about: 'It’s nine days down. On the eighth there’s a bridge, and everybody that he’d ever hit was standing on it.',
    how: 'They don’t want to fight. They only want to know if he knows who they are, and he doesn’t. So they’ll tell him, and then they’ll ask. Remember who’s who. Everybody that you get right is on your side after this.',
    won: 'He knew them', wonSay: 'They got out of his way. One of them shook his hand.', lost: 'He tried', lostSay: 'Everybody that he’d forgotten got to hit him once. He said that it was only fair.'}},
  {id: 'rk4grown', name: 'A thousand and six', rise: {from: 'rk-girl', to: 'rk4hela', pic: 'rk4lampsup', was: 'The girl with the lantern', now: 'Hela', k: ['#8fae9a', '#101613', '#e4f0e6'], noise: 'lull', say: 'She isn’t six now.', long: 1}},
  {id: 'rk4hela', name: 'Wipe your feet', pages: [
    {grid: 'film', panels: [{pic: 'rk4lamps', alt: 'A huge dark valley with thousands of little houses in it, and a lamp in every single window', say: [
      'He’d thought that it was going to be dark.',
      'Somebody had put a lamp in every window.']}]},
    {grid: 'talk', panels: [{pic: 'rk4desk', alt: 'A tall woman with black hair and one white lock, behind a desk with a lantern on it. The gray-haired woman and the red-haired man are standing on her mat', say: t => [
      {khela: 'Wipe your feet.'},
      {khela: 'Hello, Uncle.'},
      {kbrun: 'You got tall.'},
      {khela: 'It’s been a thousand years. How’s Biscuit?'},
      'She kept looking past them, at the door, to see if there was anybody else.',
      ...t.old?.rk3told === 'dunno' ? [{khela: 'I asked you if he was coming to get me. You said that you didn’t know.'}, {kbrun: 'I didn’t.'}, {khela: 'I’ve thought about that a lot. It’s the only thing anybody told me that was true.'}]
        : [{khela: 'You said that he was coming to get me.'}, {kbrun: 'I did say that.'}, {khela: 'It’s all right. It was a nice thing to say. I left the light on.'}]]}]},
    {grid: 'talk', panels: [{pic: 'rk4mine', alt: 'The tall woman with the white lock, very close, holding her lantern', say: t => [
      {kthor: 'I’ve come for my mother.'},
      {khela: 'I know. Everybody comes for somebody.'},
      {khela: 'Mine came in this morning.'},
      {khela: rk4how(t, 'Somebody had hit her.', 'She’d walked the whole way. She hadn’t got any shoes on.', 'She said that you’d carried her.')},
      'He didn’t say anything. There isn’t anything.',
      {khela: 'I’d waited a thousand years to see her. I’m still not going to say thank you.'}]}]},
  ]},
  {id: 'rk4pane', name: 'Through the window', pages: [
    {grid: 'film', panels: [{pic: 'rk4panep', alt: 'A lit window in the dark. There are two women inside it, at a table, with flour all over both of them. They’re both talking at once', say: [
      'She let him look in at the window.',
      'Mother was in there. She’d got flour on her nose. She was having an argument about bread with my wife.',
      {kthor: 'Can I talk to her?'},
      {khela: 'No. She’d want to go home with you, and she can’t, and then I’d have two people crying.'},
      'He put his hand on the glass. It was warm.']}]},
  ]},
  {id: 'rk4doorf', name: 'The door', fight: t => ({
    place: 'rk4gatef', foes: ['rk4shade', 'rk4shade', 'rk4shade'], waves: {2: ['rk4shade'], 3: ['rk4gorm', 'rk4shade'], 4: ['rk4shade', 'rk4shade'], 5: ['rk4shade']}, hold: 5, keep: 'rk-hela', only: ['rk-thor', 'rk-brunn'], guests: ['rk-hela', ...rk4help(t)], scale: [1.8, 3.3],
    about: `Somebody’s heard that there’s a person going home, and now they all want to. There’s only the one door, and she’s the one with her back to it, so don’t let her go down. ${t.picks.rk4knew >= 6 ? 'You remembered nearly all of them, so Hrungnir’s come to help. He says that he isn’t doing anything else.' : rk4help(t).length ? 'Some of the ones you remembered have come to help.' : 'Nobody’s come to help. You’d forgotten what they were called.'}`, goal: 'Hold the door for five rounds',
    pts: 3, clean: 1, won: 'It’s shut', tip: 'They aren’t bad. They only want to go home. When one of them’s nearly finished, Hela can send him back to bed. When King Gorm takes a big breath, hit him.'})},
  {id: 'rk4deal', name: 'What makes yours special?', pages: [
    {grid: 'talk', panels: [{pic: 'rk4dealp', alt: 'The tall woman with the white lock and the red-haired man, sitting side by side on the step of a huge black door', say: [
      {khela: 'Nobody’s ever helped me with the door before.'},
      {khela: 'There are a great many people down here, and there’s somebody up there who wants every one of them back. What makes yours special?'},
      'There was a time when he’d have made a speech.',
      {kthor: 'Nothing. She’s just mine.'},
      'That was the right answer. He didn’t know that there was one.',
      {khela: 'Everything swore for her, didn’t it? Then it can cry for her. If everything does, and I do mean everything, I’ll open the door, and she can go home.'},
      {kthor: 'And if there’s something that won’t?'},
      {khela: 'Then I’ll look after her. I’m good at it.'},
      {khela: 'Tell him I’ve still got the socks.'}]}]},
  ]},

  /* Part 6: everything */
  {id: 'rk4dragf', name: 'One of the hard ones', far: 'If everything in the world cries for their mother, she can come home.', rest: 1, fight: {
    place: 'rk4hillf', foes: ['rk4dragon'], guests: ['rk-volstagg', 'rk-fandral', 'rk-hogun'], only: [], extra: {'rk-volstagg': ['rk4sad'], 'rk-fandral': ['rk4onion'], 'rk-hogun': ['rk4pat']}, scale: [.78, .82], about: 'It was the easiest thing in the world. Everything cried. There were only a few hard ones, and the Warriors Three said that they’d do those. This one’s a dragon. It’s never been sad about anything.', goal: 'Make it cry',
    pts: 1, clean: 1, won: 'It says that it’s got something in its eye', tip: 'You’re the Warriors Three. They’ve each brought something for it. When it breathes in, it’s either going to sob or it’s going to breathe fire.'}},
  {id: 'rk4hogun', name: 'What Hogun said', pages: [
    {grid: 'film', panels: [{pic: 'rk4ear', alt: 'A dragon’s enormous head, lying on the ground with one eye open. There’s somebody very small standing next to its ear', say: [
      'It wouldn’t, though. Volstagg had sung everything that he knew.',
      'Then Hogun went up to it. Hogun never says anything. He put his hand on its head, and he said something in its ear. It was only the one thing.',
      'It cried for a week.',
      'They asked him what he’d said. He wouldn’t tell them.']}]},
  ]},
  {id: 'rk4weep', name: 'From the top', game: {kind: 'weep', pic: 'rk4g3', pics: ['rk4g1', 'rk4g2', 'rk4g3', 'rk4g4', 'rk4mirror', ...'spoon soup mouse knife bee mush rock hog wave crab goosec stairsc bolt goat elli owl'.split(' ').map(k => 'rks-' + k)], safe: true, hush: 1,
    about: 'It’s the same list, from the top.',
    how: 'Tap things. You don’t have to be quick.'}},
  {id: 'rk4ice', name: 'Something in my eye', legend: [
    {art: 'tear', say: [
      'It got as far as my eye, and then it froze.',
      'Giants can’t cry. Nobody’d told me. I’d only been one for a month.',
      ['I wasn’t too worried about it. I’ve never been one for crying.', {lie: 'I sat in that room for two days. I thought of every single thing that she’d ever done for me, one at a time. Then I shut my hand in the door.'}],
      'Then my brother knocked. He’d got the list, and he was nearly smiling. “Is that everything?” he said.']},
  ]},
  {id: 'rk4say', name: 'Is that everything?', choice: {ask: '“Is that everything?”', about: 'You’re Loki. He’s waiting.', options: [
    {k: 'lie', name: 'Make somebody up', pic: 'rk4clie', at: '50% 72%', fin: 'rk4endlie', alt: 'A dark cave in the snow', say: 'There was an old woman in a cave, and she wouldn’t. It isn’t as if he’s ever going to meet her.'},
    {k: 'tell', name: 'Tell him', pic: 'rk4ctell', at: '50% 30%', fin: 'rk4endtell', alt: 'Loki, looking straight at you', say: 'It’s you. Everything in the nine realms cried for her, except for you.'},
    {k: 'place', name: 'Go instead of her', pic: 'rk4cplace', at: '50% 75%', fin: 'rk4endplace', alt: 'Loki, very small, at the top of a long black stair', say: 'It’s a door. If one goes in, perhaps one can come out. And there’s somebody down there that you ought to see.'}]}},

  // He makes somebody up
  {id: 'rk4where', name: 'An old woman', when: rkChose('rk4say', 'lie'), pages: [
    {grid: 'talk', panels: [{pic: 'rk4wherep', alt: 'Loki in a doorway. The red-haired man’s in front of him, with a very long list in his hand', say: [
      {kloki: 'There was one that wouldn’t. An old woman, in a cave.'},
      'It came out very easily. They always do.',
      {kthor: 'Where?'},
      'I hadn’t thought about that part.']}]},
  ]},
  {id: 'rk4mask', name: 'In a cave', when: rkChose('rk4say', 'lie'), game: {kind: 'mask', pic: 'rk4cavep', pics: ['rk4cavein', 'rks-thorbeg', 'rks-thorlook', 'rks-oldface', 'rks-lokiface'], safe: true, hush: 1,
    about: 'So I had to go and be her.',
    how: 'You’re Loki, and that isn’t your face. Hold your thumb on it to keep it on. You can’t hold it for long. Let go when he looks down, and have it back on before he looks up.'}},
  {id: 'rk4wood', name: 'Firewood', when: rkChose('rk4say', 'lie'), pages: [
    {grid: 'film', panels: [{pic: 'rk4woodp2', alt: 'A cave in the snow, with a very neat pile of firewood outside it', noise: 'wind', say: [
      'I told him no. He said thank you. He said thank you for listening.',
      'He came back the next day. He’d brought some firewood. He thought that she’d looked cold.',
      'He came back every day for a month.',
      'So I had to be there, every day for a month.']}]},
  ]},

  // He tells him
  {id: 'rk4told', name: 'It’s me', when: rkChose('rk4say', 'tell'), pages: [
    {grid: 'talk', panels: [{pic: 'rk4wherep', alt: 'Loki in a doorway. The red-haired man’s in front of him, with a very long list in his hand', say: [
      {kloki: 'There’s one that won’t.'},
      {kthor: 'Who?'},
      {kloki: 'Me. I’ve tried. It won’t come out.'},
      {kloki: 'And it was me that told her. The old woman. About the weed.'},
      'He was quiet for so long that I thought he hadn’t heard me.']}]},
  ]},
  {id: 'rk4toldf', name: 'Let him', when: rkChose('rk4say', 'tell'), fight: {
    place: 'rkyardfight', foes: ['rk4thor'], only: ['rk-loki'], hold: 4, scale: [1, 1.8], about: 'You aren’t going to win this one. You don’t have to. You’ve only got to still be there when he’s finished.', goal: 'Still be there after four rounds',
    pts: 2, clean: 0, won: 'He’s stopped', tip: 'Don’t try and hurt him. Shields and packs, and make him miss.'}},
  {id: 'rk4coat', name: 'Are you cold?', when: rkChose('rk4say', 'tell'), pages: [
    {grid: 'film', panels: [{pic: 'rk4coatp', alt: 'The two brothers, sitting in the snow, with one big cloak round both of them', say: [
      'Then he sat down in the snow next to me. He took his coat off, and he put it round me.',
      {kthor: 'Are you cold?'},
      'And that did it. There was only the one. It was all that it took.',
      'There was somebody coming up the road. She’d got a loaf under her arm.',
      'It didn’t go like that. I’ve thought about it a good deal.']}]},
  ]},

  // He goes instead of her
  {id: 'rk4liedf', name: 'Everybody you ever lied to', when: rkChose('rk4say', 'place'), fight: {
    place: 'rk4bridgef', foes: ['rk4fib', 'rk4fib'], waves: {2: ['rk4fib'], 3: ['rk4buyer'], 4: ['rk4fib']}, only: ['rk-loki'], scale: [.46, .74], about: 'It turns out that you’ve got a bridge as well. This is everybody that you ever lied to. It goes back quite a long way.', goal: 'Get across',
    pts: 2, clean: 1, won: 'You’re across', tip: 'They’re all cross with you, and not one of them believes a word you say. Double, and then hit whoever’s nearest to falling over.'}},
  {id: 'rk4seat', name: 'Late', when: rkChose('rk4say', 'place'), pages: [
    {grid: 'talk', panels: [{pic: 'rk4papa', alt: 'The tall woman with the white lock, at her desk. Loki’s standing on the mat, covered in snow', say: [
      {khela: 'You’re late.'},
      {kloki: 'I know.'},
      {kloki: 'I’ve come to swap.'},
      {khela: 'It isn’t a very nice place, Papa.'},
      {kloki: 'Who’s down here?'},
      {khela: 'Me.'},
      {kloki: 'Then it’ll do.'},
      'She didn’t say anything clever. She moved over, so that there was room.']}]},
    {grid: 'film', panels: [{pic: 'rk4chairp', alt: 'The long table in the great hall, with everybody at it, and one empty chair. There’s a loaf in front of it', say: [
      'So Mother went home. She was furious about it.',
      'She puts the good bread at my end of the table. She does it every night.',
      'It could have gone like that. I did get as far as the stairs.']}]},
  ]},

  // And after that
  {id: 'rk4list', name: 'Snow', when: t => t.picks.rk4say !== 'tell', legend: [
    {art: 'winter', say: [
      'It had started to snow on the night that she died. It didn’t stop. It snowed for three years.',
      ['“Ask your brother,” the old woman said. He never did. I don’t know what she meant by it.', {lie: 'I told her. She was reading the list, and she got as far as M, and she put her finger on it. “What’s this one?” she said. I said that it was only a weed. I thought that it was funny. We both laughed.'}]]},
  ]},
  {id: 'rk4over', name: 'Everything That Swore', over: 'rk4say'},
]});

RAGNAROK.chapters[3].lore = (p, seen, kept, old) => {
  const by = (lie, tell, place) => ({lie, tell, place})[p.rk4say], how = (a, b, c) => ({hit: a, let: b, take: c})[p.rk4end] || a, weed = p.rk4weed || 0;
  return {
    pic: 'rkch4', about: 'What was going on behind the chapter, who everybody is, and which parts come from the comics and the old stories.',
    years: [
      ['rk4floor', 'In the war', 'The peace', 'Frigga and Thrym worked it out between them, on a nursery floor, at four o’clock in the morning. Each side would bring up the other one’s son. Neither of them ever told anybody whose idea it was.'],
      ['rk4a3', 'Nine days before', 'The list', 'It had eleven thousand things on it. The spoons took a whole morning. Thor said please to every one of them.'],
      ['rk4westp', 'Four in the morning', 'The west door', weed ? `You tried to ask it ${['', 'once', 'twice', 'three times'][weed] || 'over and over'}. He told you to leave it. He’s thought about that more than anything else you did.` : 'It was over the door the whole time. You never tapped it. Neither did he.', 'object-position:50% 4%'],
      ['rk4dress', 'The party', 'The last throw', p.rk4threw === 'her' ? 'You wouldn’t throw it. Somebody took hold of his hand and threw it for him. He’s never told anybody that. He thinks that it sounds like an excuse.' : 'He’d never missed her before. That was the whole game.', 'object-position:50% 25%'],
      [how('rk4hitp', 'rk4letp', 'rk4takep'), 'The Ironwood', how('He hit her', 'He let her go', 'He carried her'), how('It didn’t help. The hammer knew that before he did.', 'It took her nine days. She walked the whole of it.', 'He asked everybody what she’d been called. There was only one person there who knew, and he didn’t say.'), 'object-position:50% 42%'],
      ['rk4lamps', 'Nine days down', 'The lamps', 'There’s one for everybody, and she fills them all herself. She started with the first one that she met, and she asked him what he was called.', 'object-position:50% 45%'],
      by(['rk4endlie', 'The cave', 'He made somebody up', 'There was a very small hole in the back of the cave, and he could see the lights of the city through it. He used to look at them until he heard his brother coming.'], ['rk4endtell', 'The yard', 'He told him', 'This is the only one of them where he says it out loud. It’s the only one where it works.'], ['rk4endplace', 'The bottom of the stairs', 'He went instead', 'She’d kept a chair for him. It had a cushion on it.']),
    ],
    asked: 'What Loki lied about',
    wishes: [
      ['“I slept like a log.”', 'He was three nights into the list, and he’d got as far as M.'],
      ['“That’s me in the other one.”', 'It was Byleist. She always stopped for a second, just before she got to that part.'],
      ['“I didn’t miss a thing.”', 'He put a tick by it. It was four o’clock in the morning.'],
      ['“I’d never seen her before.”', 'Her name was Angrboda. They’d been married, and they’d had three children.'],
      ['“I got there too late.”', 'He was behind a tree. He heard all of it.'],
      ['“I wasn’t angry.”', 'He was. He still is, on some days.'],
      ['“Somebody had to stay.”', 'He’d never been to see her. He was ashamed.'],
      ['“I’ve never been one for crying.”', 'He tried for two days.'],
      seen.lie || seen.place ? ['“I don’t know what she meant.”', 'He was the one who told her about it.'] : ['?', 'He tells one more, in an ending that you haven’t seen.'],
    ],
    who: [
      {id: 'rk-frigga', is: 'Their mother', say: 'She found four hundred and eleven people a bed, and she stopped a war with a chair. She never told either of her sons that she was proud of them. She thought that they knew.', now: 'She’s got a room with a window, and a lamp. She’s teaching somebody to make bread.', comics: 'In the old stories it’s her son Balder who has the dream, and it’s Frigg who asks everything in the world to swear. This one turns it round.'},
      {id: 'rk-loki', is: 'He got as far as M', say: 'He found out whose son he was on a beach, in front of everybody, because his father was looking at somebody else.', now: by('He knows what time his brother gets to the cave.', 'He’s warm.', 'He’s learning everybody’s names.'), comics: 'In the comics he’s Laufey’s son. He was left out in the cold because he was small, and Odin took him home.'},
      {id: 'rk-thor', is: 'He threw it', say: 'He was having the best night of his life.', now: by('He’s chopping firewood.', 'He’s holding the door for her.', 'He sits next to the empty chair.')},
      {id: 'rkbyleist', is: 'Her other son', say: 'He knew. Thrym had told him when he was nine. It’s why he came to that feast. He’d wanted to see what she looked like.', now: 'He’s got a lantern. He asked if he could keep it.', comics: 'In the old poems he’s Loki’s brother, and that’s all that anybody ever wrote down about him.'},
      {id: 'rk4thrym', is: 'He’s got a very small cup', say: 'He asked Byleist about the other one every winter. “Is he warm enough?” he used to say.', now: 'He’s heard. He hasn’t come out of his room.'},
      {id: 'rk4ang', name: 'Angrboda', is: 'The mother of the wolf, the snake and the girl', say: 'She went to every door in Asgard for a year after they took the children. Nobody would tell her where they were.', now: 'She’s with her daughter.', comics: 'She’s in the old poems, in the Ironwood. She’s the mother of all three of them there as well.'},
      {id: 'rk4hela', is: 'She isn’t six now', say: 'Nobody gave her the job. There wasn’t anybody doing it.', now: old?.rk3told === 'dunno' ? 'She doesn’t look at the door as much as she used to.' : 'She still looks at the door.', comics: 'In the comics she’s been one of Thor’s worst enemies since 1964. In the old stories she’s the one who says that Balder can go home, if everything weeps for him.'},
      {id: 'rk4goose', is: 'It promised', say: 'It’s never forgiven him.', now: 'It cried for two days. Nobody knows what to make of that.'},
    ],
    teller: 'Loki. He got the part about the two cradles from Odin, and he got the part about Hel from Brunnhilde. Nobody’s ever told him the part where they held her hand. He was there.',
    wait: 'Chapter 5 starts from the ending where he makes somebody up. Get that one and this fills in.',
    next: kept && ['It’s snowing, and it isn’t going to stop.', 'Frigga’s in Hel. Hela’s looking after her.', 'Everything in the world cried for her, except for one. Thor thinks that it was an old woman in a cave.', kept.rk4slip ? 'Thor looked up at the wrong moment, once, in that cave. He thinks he imagined it.' : 'He never once saw your face.', 'There’s a month’s worth of firewood outside that cave.', 'Byleist’s a prince of Asgard, and Loki’s a prince of Jotunheim. Neither of them’s told anybody.', 'Nobody knows what Hogun said.', 'The anvil still hasn’t come down.'],
    apart: 'The oath, the sprig, the ride to Hel and the old woman who wouldn’t cry all come from the oldest Norse stories, and there they happen to Thor’s brother Balder. We gave them to Frigga. In the comics it’s usually Loki who puts the sprig in somebody’s hand. The two cradles are ours. So’s the goose.',
  };
};


/* ---- Chapter 5, Ready or Not. Every id starts with rk5. ---- */
const rk5quiet = t => t.old?.rk2which !== 'loud', rk5after = (t, sorry, why, bread) => ({sorry, why, bread})[t.picks.rk5after] || why;
const rk5dead = t => { const l = ['gudrun', 'bersi'].filter(k => t.old?.rk4who?.includes(k)).map(k => 'rk-' + k); return [...t.old?.rk4knew >= 6 ? ['rk-hrun'] : [], ...l].slice(0, 1); };          // the best of whoever he remembered, in chapter 4
// How many of his lies you've caught, in all five chapters. The lies of a chapter he hasn't played don't count.
const rk5caught = t => { const l = [0, 1, 2, 3].map(n => typeof runOf === 'function' && runOf('ragnarok', n)?.lies || {}).concat(t.lies || {}).flatMap(Object.values), got = l.reduce((n, x) => n + x[0], 0), all = l.reduce((n, x) => n + x[1], 0);
  return !got ? 'And you never did. You haven’t caught me once. He’d be so disappointed.' : got === all ? `And you did. You caught every single one of them. There were ${all}. I’ve never been so proud of anybody, or so cross.` : `And you did. You’ve caught ${got === 1 ? 'one of them' : got + ' of them'}. I’m not going to tell you how many there were.`; };
Object.assign(RAGNAROK.chapters[3], {ways: [
  {ask: 'What did he do in the snow?', say: 'That’s the old woman, in the Ironwood. If you’ve played it more than once, pick any of them. This chapter starts from the ending where Loki makes somebody up.', list: [{name: 'He hit her', picks: {rk4end: 'hit', rk4say: 'lie'}}, {name: 'He let her go', picks: {rk4end: 'let', rk4say: 'lie'}}, {name: 'He carried her', picks: {rk4end: 'take', rk4say: 'lie'}}]}],
  recap: {picks: {rkwho: 'friends', rk2which: 'quiet', rk2hand: 'thor', rk3told: 'yes', rk3out: 'all', rk4threw: 'you', rk4end: 'hit', rk4knew: 8, rk4who: 'bersi,tove,orm,gudrun,skarde,egil,ulla,hrun', rk4slip: 0, rk4say: 'lie'}, say: ['Their mother had a dream that she died. So Loki made a list, and everything in the world swore that it would never hurt her. He missed one thing. It was a weed, over a door.', 'He told an old woman about it at a party. He thought that it was funny. She put it in Thor’s hand, and he thought that it was a game, and he threw it.', 'Loki found out that he isn’t his mother’s son. He was swapped for Byleist when they were babies, to stop a war.', 'His daughter Hela looks after the place where the dead go. She said that if everything in the world cried for their mother, she could go home. Everything did, except for one. Loki told his brother that it was an old woman in a cave.', 'It was Loki. It froze before it got out. It started to snow that night.']}});
RAGNAROK.chapters.push({name: 'Ready or Not', pic: 'rkch5', about: 'It’s been snowing for three years, and somebody very polite keeps knocking at the door.', voice: 'loki', me: 'kloki', after: [3], team: {}, crew: {from: 3, pts: 66, who: ['rk-thor', 'rk-sif', 'rk-loki', 'rk-brunn']}, packs: {bandage: 3, medic: 2, rush: 1}, truth: 'last',
  ends: ['This is how it happened. It’s the end of the story.', 'It could have gone this way. The one that happened is the one where he shuts it behind them.'], beats: [

  /* Part 1: one */
  {id: 'rk5open', name: 'Three winters', legend: [
    {art: 'winters', say: [
      'It snowed for three years.',
      'We burned the tables, and then we burned the chairs. There was only one chair that nobody would burn.',
      ['We only got through the first winter because we were lucky.', {lie: 'We got through it because of some firewood. There was a month’s worth of it, outside a cave. I brought it home in the dark, and I left it by the kitchen door, and I never told anybody where it had come from.'}]]},
    {art: 'looking', say: [
      'My brother went out every morning. He was looking for an old woman. He wanted to ask her again.',
      ['I always went with him, to help him look.', {lie: 'I always went with him, so that I could say, “It isn’t this one. Let’s try the next one.”'}]]},
  ]},
  {id: 'rk5cave', name: 'Number ninety-one', pages: [
    {grid: 'talk', panels: [{pic: 'rk5granp', alt: 'A very large old troll in the mouth of a cave, with an apron on and a ladle in her hand. The two brothers are looking up at her', noise: 'wind', say: [
      'We did ninety-one caves. Eighty-eight of them were empty, and two of them had bears in.',
      {kthor: 'Excuse me. Have you been crying?'},
      {kgran: 'Have I been WHAT?'},
      {kthor: 'Could you start?'},
      'He could have put that better.']}]},
  ]},
  {id: 'rk5granf', name: 'The wrong old woman', far: 'It’s the first winter. Thor’s looking for an old woman, and Loki’s helping him not to find her.', fight: {
    place: 'rk5cavef', foes: ['rk5lad', 'rk5gran', 'rk5lad'], only: ['rk-thor', 'rk-loki'], scale: [1, 1], about: 'She isn’t the one. She’s somebody’s grandmother, and she was making soup, and she’s got two very big boys at home. He did say excuse me.', goal: 'Say sorry, and get out',
    pts: 1, clean: 1, packs: {bandage: 1}, won: 'She gave us some soup', tip: 'When she lifts that ladle up, somebody’s about to get it. Hit her hard, and she’ll go and see to the soup.'}},
  {id: 'rk5one', name: 'One', place: 'rk5matf', stage: [
    {say: 'Then one night, right at the end of that winter, there was a knock at the door.'}, {quake: 1, noise: 'thud'},
    {on: 'rk-heimdall', side: 0}, {on: 'rk5surt', side: 1, big: 1, noise: 'fire'}, {say: 'IS IT TIME?', who: 'rk5surt'},
    {say: 'Not yet.', who: 'rk-heimdall'},
    {say: 'ALL RIGHT.', who: 'rk5surt'},
    {say: 'That’s Surt. He’s made of fire, and he’s as tall as a hill, and he always wipes his feet. That’s our fourth mat.'},
    {say: 'He’s got a job. When it’s all over, he’s the one who comes and burns everything down. It isn’t his idea. He’s got it in writing.'},
    {say: 'IT SAYS THREE WINTERS, ALL IN A ROW. THAT WAS ONE.', who: 'rk5surt'},
    {say: 'Then you’ll have to come back.', who: 'rk-heimdall'},
    {say: 'I WAS SORRY ABOUT THE QUEEN. SHE ALWAYS MADE ME A CUP OF TEA.', who: 'rk5surt'},
    {say: 'It used to boil as soon as he picked it up. He always told her that it was lovely.'}]},

  /* Part 2: two */
  {id: 'rk5mitten', name: 'Only a loan', far: 'It’s been snowing for a year. Somebody very big came and asked if it was time.', rest: 1, pages: [
    {grid: 'film', panels: [{pic: 'rk5mitt', alt: 'An enormous red mitten, lying in the snow outside the city. It’s as big as a hall, and there’s a note pinned to it', noise: 'wind', say: [
      'At the start of the second winter there was a mitten outside the gate.',
      'There was a note pinned to it. It said, “It’s only a loan.”']}]},
    {grid: 'three', panels: [
      {pic: 'rk5palm', alt: 'Inside the mitten. It’s one big warm red room, full of people, with washing lines across it and four round tunnels at the back', say: ['So we all moved in. There were three thousand of us. The families got the fingers.']},
      {pic: 'rk5vendm', alt: 'The snack machine, all lit up in the dark, with a heap of children asleep round him', say: ['Vend was the only light that we’d got. He never turned himself off.', {kvend: 'I AM ON GUARD.'}]},
      {pic: 'rk5signs', alt: 'A tall gray Usher between two rows of beds, holding up a sign that says SHHH', say: ['The Ushers were very good at bedtimes.']}]},
  ]},
  {id: 'rk5thumb', name: 'The thumb', pages: [
    {grid: 'talk', panels: [{pic: 'rk5thumbp', alt: 'A dark woolly tunnel with hams hanging from the roof. The woman with the braid’s holding up a lantern. There’s an enormous round shadow on the wall behind her, with a ham in each hand', say: [
      'We kept the food in the thumb, because it was the coldest bit. Somebody was getting in there at night.',
      {ksif: 'It’s Volstagg.'},
      {kthor: 'It can’t be. He’s asleep. I can hear him snoring.'},
      {ksif: 'So can I. Where’s it coming from?'},
      'It was coming from the thumb.']}]},
  ]},
  {id: 'rk5hamf', name: 'Don’t wake him', fight: {
    place: 'rk5thumbf', foes: ['rk5vol'], waves: {2: ['rk4goose'], 4: ['rk4goose']}, away: ['rk-loki'], scale: [1.6, 2.5], about: 'He’s asleep. He’s got a ham in each hand, and he’s got the goose in with him. He’s a much better fighter when he isn’t thinking about it.', goal: 'Get the hams off him, and don’t wake him up',
    pts: 1, clean: 1, won: 'He’s rolled over', tip: 'When he takes a deep breath, he’s about to roll over on somebody. Hit him with everything, and he’ll roll the other way.'}},
  {id: 'rk5wed', name: 'In the palm', pages: [
    {grid: 'film', panels: [{pic: 'rk5wedp', alt: 'The inside of the mitten, hung with lanterns. The woman with the braid and the red-haired man are standing in the middle of it, and they’re holding hands', noise: 'assemble', say: t => [
      'They got married that winter, in the palm of a mitten.',
      'Sif wore her armor. She’d got Mother’s apron on over it.',
      rk5quiet(t) ? 'They hadn’t got a ring, so Dagny gave them a button. She said that it ought to go home.' : 'They hadn’t got a ring, so Dagny gave them a bit of stone. She’d knocked it off a statue when she was nine. It was the end of his nose.']}]},
    {grid: 'film', panels: [{pic: 'rk5seatp', alt: 'One empty wooden chair, with a loaf of bread on it. The tall pale prince is standing behind it, with his hand on the back', say: [
      'There was one chair, right at the front, and there was nobody in it.',
      'Byleist stood behind it. He’d asked if he could.',
      'Volstagg cried. He said that it was the wool.']}]},
  ]},
  {id: 'rk5two', name: 'Two', place: 'rk5mittf', stage: [
    {say: 'Then Father stood up to say something. He’d got as far as “A king.”'}, {quake: 1, noise: 'thud'},
    {on: 'rk-heimdall', side: 0}, {on: 'rk5surt', side: 1, big: 1, noise: 'fire'}, {say: 'IS IT TIME?', who: 'rk5surt'},
    {say: 'Not yet.', who: 'rk-heimdall'},
    {say: 'NO. BUT THAT’S TWO.', who: 'rk5surt'},
    {say: 'I HEARD THAT THERE WAS A WEDDING. I’VE BROUGHT SOMETHING. IT’S ONLY SMALL.', who: 'rk5surt'},
    {say: 'It was a piece of coal, in a box. It was alight. It still is.'},
    {on: 'rk-sif', side: 0}, {say: 'Would you like to come in?', who: 'rk-sif'},
    {say: 'I’D BETTER NOT. IT’S WOOL.', who: 'rk5surt'},
    {say: 'He’s very thoughtful. I’d like you to remember that, later on.'}]},

  /* Part 3: three */
  {id: 'rk5roofp', name: 'The hole in the roof', far: 'It’s the third winter, and it isn’t going to stop.', rest: 1, pages: [
    {grid: 'film', panels: [{pic: 'rk5roof', alt: 'A round stone room, open to the sky and deep in snow. There’s a hole in the roof, and one of the beams is coming down', noise: 'groan', say: [
      'There’d been a hole in that roof ever since the hammer went out through it. My brother had always been going to mend it.',
      'In the third winter the whole of it started to come down.',
      'There were nine children in there. They weren’t supposed to be. There was nobody anywhere near except for the two of us.']}]},
  ]},
  {id: 'rk5beam', name: 'Your end', game: {kind: 'beam', pic: 'rk5beamp', pics: ['rk5beamup', 'rks-beam', 'rks-lokup', 'rks-lokkn', 'rks-thkn', 'rks-lump5', 'rks-kid1', 'rks-kid2', 'rks-kid3', 'rks-goosec'], safe: true, hush: 1,
    about: 'You’re Loki. You’ve got one end of a roof, and he’s got the other one, and you can’t either of you let go of it.',
    how: 'Tap to push your end up. If he says something, tap an answer. It gets heavier when you lie.'}},
  {id: 'rk5knew', name: 'So have I', pages: [
    {grid: 'talk', panels: [{pic: 'rk5knewp', alt: 'The two brothers, one at each end of an enormous beam, holding it up on their shoulders and looking at each other', noise: 'groan', say: [
      {kloki: 'What do you mean, you KNOW?'},
      {kthor: 'She told me to ask you. In the snow. I thought that I’d wait until you said.'},
      {kloki: 'I’ve been carrying that for three YEARS!'},
      {kthor: 'So have I. Hold your end up.'}]}]},
    {grid: 'talk', panels: [{pic: 'rk5snowp', alt: 'The two brothers, sitting side by side in the snow with their backs against a broken beam', say: t => [
      'We got them all out. Then we put it down, and we sat on the floor.',
      {kloki: 'And the cave?'},
      ...t.old?.rk4slip ? [{kthor: 'Your face came off, on the first day. I told myself that I’d imagined it.'}] : [],
      {kthor: 'She sneezed. It was about the ninth day. You’ve always sneezed like that.'},
      {kloki: 'You came back every day for a MONTH.'},
      {kthor: 'I thought you looked cold.'},
      'I told you about that firewood. I said that we’d been lucky.']}]},
  ]},
  {id: 'rk5after', name: 'Say something', choice: {ask: 'He’s waiting. Say something.', about: 'You’re Loki, and you’ve run out of lies.', options: [
    {k: 'sorry', name: 'Say you’re sorry', pic: 'rk5csorry', at: '50% 40%', alt: 'Loki, looking at the ground', say: 'He used to say it to a hammer, every morning. You heard him. You’ve never said it to anybody.'},
    {k: 'why', name: 'Ask him why he never said', pic: 'rk5cwhy', at: '50% 88%', alt: 'The red-haired man, looking at the sky', say: 'He’s never been able to keep a secret in his life. He kept that one for three years.'},
    {k: 'bread', name: 'Ask if there’s any bread', pic: 'rk5cbread', at: '50% 60%', alt: 'Half a loaf of bread, in a big hand', say: 'It isn’t what you mean. He’ll know that.'}]}},
  {id: 'rk5said1', name: 'Again', when: rkChose('rk5after', 'sorry'), pages: [
    {grid: 'film', panels: [{pic: 'rk5sits', alt: 'The two brothers, very small, sitting in the middle of a round white room with no roof', noise: 'wind', say: [
      '“I’m sorry,” I said.',
      '“What?” he said. “It’s windy.”',
      'So I said it again, louder. He’d heard me the first time.']}]},
  ]},
  {id: 'rk5said2', name: 'I did', when: rkChose('rk5after', 'why'), pages: [
    {grid: 'film', panels: [{pic: 'rk5sits', alt: 'The two brothers, very small, sitting in the middle of a round white room with no roof', noise: 'wind', say: [
      '“Why didn’t you ever SAY anything?” I said.',
      '“I did,” he said. “I brought you firewood.”']}]},
  ]},
  {id: 'rk5said3', name: 'The bigger half', when: rkChose('rk5after', 'bread'), pages: [
    {grid: 'film', panels: [{pic: 'rk5sits', alt: 'The two brothers, very small, sitting in the middle of a round white room with no roof', noise: 'wind', say: [
      'He’d got half a loaf in his pocket. He’s always got half a loaf in his pocket.',
      'He broke it, and he gave me the bigger half.',
      'That was all that anybody said about it.']}]},
  ]},
  {id: 'rk5cry', name: 'Everybody has a go', pages: [
    {grid: 'three', panels: [
      {pic: 'rk5onions', alt: 'A long row of people, all holding up onions, and Loki sitting in front of them with his arms folded', say: ['So they all knew why it was snowing, and there was only the one way to stop it. Everybody had a go at making me cry. Dagny did the onions.']},
      {pic: 'rk5song', alt: 'An enormous shadow with its arms out, singing. Loki’s got his fingers in his ears', noise: 'siren', say: ['Volstagg sang the sad one. It’s got nineteen verses.']},
      {pic: 'rk5queue', alt: 'A tall gray Usher with a sign that says PLEASE CRY, next to a very long queue of people', say: ['Somebody stood on my foot. He said that it was an accident. Then he did the other one.']}]},
    {grid: 'film', panels: [{pic: 'rk5hogunp', alt: 'Loki sitting on a box in the lantern light. There’s a shadow on the wool behind him, standing quite still', say: [
      'Then it was Hogun’s turn. He knew what would do it. He’d done it to a dragon.',
      'He looked at me for a long time. Then he shook his head.',
      '“I’d only be saying it,” he said. “It doesn’t work if you’re only saying it.”',
      'It’s the most that I’d ever heard him say.']}]},
  ]},
  {id: 'rk5coat', name: 'The stick', pages: [
    {grid: 'talk', panels: [{pic: 'rk5coatp', alt: 'The old king in a plain gray coat, at the city gate at night, holding out his hand. Loki’s giving him a stick', noise: 'wind', say: [
      'I met Father at the gate that night. He’d got an old coat on, and he hadn’t got his crown.',
      {kodin: 'Have you still got that stick?'},
      'I had. I don’t know how he knew.',
      {kloki: 'You know what it says. About you and him.'},
      {kodin: 'I’ve known it for a thousand years. I’ve been so busy not being swallowed that I never did anything else.'},
      {kodin: 'He was in my garden for a year, and I only ever looked at him out of the window.'},
      {kodin: 'Don’t follow me.'}]}]},
  ]},
  {id: 'rk5stick', name: 'Slowly', game: {kind: 'stick', pic: 'rk5lakep', pics: ['rk5lakeup', 'rks-fenlie', 'rks-fensit', 'rks-fenrun', 'rks-stick5', 'rks-oldh', 'rks-oldh0', 'rks-odb', 'rks-odf', 'rks-knot'], safe: true, hush: 1,
    about: 'You’re Odin. The lake’s frozen, so you can walk out to the rock now.',
    how: 'That rope gets tighter if you pull at it. So don’t. Put your thumb on a knot, and slide it along the rope, very slowly. When it’s off, throw him the stick.'}},
  {id: 'rk5mouth', name: 'In the morning', pages: [
    {grid: 'film', panels: [{pic: 'rk5mouthp', alt: 'An enormous wolf, walking up the bridge at first light. He’s got the old king in his mouth', noise: 'wind', say: [
      'In the morning the wolf came up the bridge, and he’d got the king in his mouth.',
      'There were two hundred archers up on the wall. My brother walked the whole length of it, and he pushed the bows down, one at a time.',
      'That’s how they carry the little ones. When they’re asleep.']}]},
    {grid: 'film', panels: [{pic: 'rk5laid', alt: 'The wolf, lying in the snow outside the gate with his chin on the ground, next to an old gray coat. The red-haired man’s got a hand on his nose', say: [
      'He put him down outside the gate, very gently. Then he lay down next to him.',
      'So the seer had seen it quite right. She’d only got the wrong end of it.']}]},
  ]},
  {id: 'rk5said', name: 'One thing', legend: [
    {art: 'lap', say: [
      ['I don’t know what Father said to him. Nobody does. There wasn’t anybody there.', {lie: 'I was behind a rock. I’m always behind something.'}],
      'He said that he was sorry. And then he said the other thing, the one about what a king is for. He’d got that great head in his lap, and nobody interrupted him.',
      'He got all the way to the end of it. He was so pleased.',
      'I’ll tell you how it goes. I’ll tell you when we get there.',
      'That’s one thing that I owe you.']},
  ]},
  {id: 'rk5three', name: 'Three', place: 'rk5mittf', stage: [
    {say: 'Then there was a knock.'}, {quake: 1, noise: 'thud'},
    {on: 'rk-thor', side: 0}, {on: 'rk5surt', side: 1, big: 1, noise: 'fire'}, {say: 'IS IT TIME?', who: 'rk5surt'},
    {say: 'Nobody said anything.'},
    {say: 'IT ISN’T REALLY A QUESTION, THIS TIME.', who: 'rk5surt'},
    {say: 'How long have we got?', who: 'rk-thor'},
    {say: 'I’M SUPPOSED TO START STRAIGHT AWAY.', who: 'rk5surt'},
    {say: 'He looked at the mitten. There were about forty children looking out of it.'},
    {say: 'I COULD SHUT MY EYES, THOUGH. I COULD COUNT TO SOMETHING.', who: 'rk5surt'},
    {on: 'rk-loki', side: 0}, {say: 'A hundred.', who: 'rk-loki'},
    {say: 'IS THAT A LOT?', who: 'rk5surt'},
    {say: 'It’s the most that there is.', who: 'rk-loki'},
    {say: 'I’M NOT VERY GOOD AT IT. I MIGHT HAVE TO KEEP GOING BACK.', who: 'rk5surt'},
    {say: 'And he put his hands over his eyes. You’ve played this. You know how it goes.'},
    {say: 'ONE.', who: 'rk5surt'}]},

  /* Part 4: the count */
  {id: 'rk5treep', name: 'Somewhere to hide', far: 'Surt’s got his eyes shut, and he’s counting to a hundred.', rest: 1, pages: [
    {grid: 'talk', panels: [{pic: 'rk5tree', alt: 'Three princes in a snowy garden, in front of a tree so big that you can only see a bit of it. There’s a small old door in the trunk', say: [
      {kthor: 'Where do you hide three thousand people?'},
      {kloki: 'You don’t. It says that everything burns. The gold, and the sea, and all nine of the realms. It goes on for four pages.'},
      {kbyl: 'What does it say about the tree?'},
      'So we looked. It didn’t say anything about the tree.',
      'There’s a door in it. It was in Mother’s garden, and none of us had ever got it open. She used to stand us up against it on our birthdays, and draw a line over our heads.']}]},
  ]},
  {id: 'rk5marks', name: 'Birthdays', game: {kind: 'marks', pic: 'rk5doorp', pics: ['rk5markup', 'rks-mthor', 'rks-mloki', 'rks-mlokit', 'rks-mbyl', 'rks-mbyls'], safe: true, hush: 1,
    about: 'There are three lots of lines on that door. I’d only ever noticed two.',
    how: 'Stand everybody up against the right one. She’d written things down.'}},
  {id: 'rk5mail', name: 'He answers his letters', pages: [
    {grid: 'three', panels: [
      {pic: 'rk5m1', alt: 'The red-haired man in the tower of little lights, writing as fast as he can, with paper all round his feet', say: ['It wasn’t only us. It was all nine of the realms. So he went up to the mail room, and he answered his letters. He did every one of them.', {ksurt: 'SEVENTEEN.'}]},
      {pic: 'rk5m2', alt: 'The bottom of a pond. A frog’s holding open a small round door, and there’s a line of people in front of it holding their noses', say: ['There’s a door in all nine of them, if you know where to look. The frogs did theirs.']},
      {pic: 'rk5m3', alt: 'A very full ferry, sailing between the stars, with a dragon’s neck sticking up out of the middle of it', noise: 'motor', say: ['Dagny went round for the ones who couldn’t walk. She did eleven trips.', {ksurt: 'THIRTY. THIRTY-ONE.'}]}]},
  ]},
  {id: 'rk5door', name: 'It keeps shutting', game: {kind: 'door', pic: 'rk5yardp', pics: ['rk5yard', 'rks-leaf', 'rks-pbroom', 'rks-pstool', 'rks-pbarrel', 'rks-pshield', 'rks-psled', 'rks-plump', 'rks-plump2', 'rks-walk1', 'rks-walk2', 'rks-walk3', 'rks-walk4', 'rks-walk5', 'rks-walk6', 'rks-carry'], safe: true, hush: 1,
    about: 'You’re Thor. There are three thousand people and one door, and it won’t stay open.',
    how: 'Drag something under the door to hold it. Nothing lasts for very long, so keep finding something else. If anybody falls over in the snow, tap them, and he’ll pick them up.'}},
  {id: 'rk5look', name: 'What’s under the door?', pages: [
    {grid: 'talk', panels: [{pic: 'rk5lookp', alt: 'The red-haired man with a child under each arm and another one on his shoulders. The woman with the braid’s pointing at something behind him', say: [
      {ksif: 'Thor.'},
      {kthor: 'Not now. She’s lost a shoe.'},
      {ksif: 'What’s that under the door?'},
      {kthor: 'I don’t know. It was in the snow. It was the heaviest thing that I could find.'},
      {ksif: 'Look at it.'}]}]},
    {grid: 'film', panels: [{pic: 'rk5under', alt: 'The old wooden door in the tree, standing open, with light coming out of it. There’s a hammer jammed under the bottom of it', say: [
      'He’d gone down to that hammer every morning for three hundred years, and it had never moved.',
      'And he’d picked it up without even noticing. There were children coming.',
      'He looked at it for about as long as it takes to say so. Then he went to find the shoe.',
      {ksurt: 'FORTY-NINE. FORTY-TEN.'}]}]},
  ]},
  {id: 'rk5arm', name: 'Places, everybody', legend: [
    {art: 'inside', say: [
      'It’s dark in that tree, and it’s very big, and you can hear everything. Bruce was in there. He sat right at the back, with his fingers in his ears.',
      'So the Ushers went round with a sign, and nobody was allowed to make one single sound.']},
    {art: 'posts', say: [
      ['Sif was on the door. She couldn’t fight that night. She’d hurt her arm.', {lie: 'There was nothing wrong with her arm. I’ll get to that.'}]]},
    {art: 'front', say: [
      ['And I was right at the front, next to my brother.', {lie: 'I was on the back stairs, with a goose.'}]]},
  ]},
  {id: 'rk5thrymp', name: 'Good', pages: [
    {grid: 'film', panels: [{pic: 'rk5wall', alt: 'Hundreds of frost giants, standing side by side all the way across the bridge, with their backs to us', noise: 'march', say: [
      'Then the giants came. There were eleven hundred of them. They went straight past us and out on to the bridge, and they stood there in a line.',
      'They’re made of ice. They knew what was coming up it.']}]},
    {grid: 'talk', panels: [{pic: 'rk5cupp', alt: 'The enormous giant king, down on one knee in the snow, holding out a very small cup to Loki', say: [
      'One of them stopped. He had to get down on his knees to look at me.',
      {kthrym: 'Were you warm enough?'},
      'I’d got a speech ready for him. I’d been working on it for three years.',
      {kloki: 'Yes.'},
      {kthrym: 'Good.'},
      'It was the only thing that he’d ever wanted to know. He gave me the cup, and he got up again, and he went and stood on the bridge.']}]},
  ]},
  {id: 'rk5sons', name: 'Peeking', place: 'rk5spanf', stage: [
    {say: 'Surt’s got eleven sons. It was their first end of the world. They’d been looking forward to it.'},
    {on: 'rk-thor', side: 0}, {on: 'rk5spark', side: 1, noise: 'fire'}, {say: 'You’re supposed to have your eyes shut.', who: 'rk-thor'},
    {say: 'WE WERE PEEKING.', who: 'rk5spark'},
    {on: 'rk5brand', side: 1, big: 1, noise: 'fire'}, {say: 'HE’S TAKING TOO LONG.', who: 'rk5brand'},
    {say: 'That one’s Brand. He’s the oldest. He’s the only one of them that I never liked.'},
    {say: 'SIXTY. SIXTY-ONE.', who: 'rk5surt'}]},
  {id: 'rk5bridgef', name: 'The bridge', far: 'Everybody’s hiding in a tree. The door’s open, and there’s a hammer under it.', fight: {
    place: 'rk5spanf', foes: ['rk5spark', 'rk5son', 'rk5spark'], waves: {2: ['rk5spark'], 3: ['rk5brand'], 5: ['rk5son']}, only: ['rk-thor', 'rk-brunn'], guests: ['rk-byl', 'rk-thrym'], scale: [1.8, 2], about: 'There’s one bridge, and there are still a thousand people in the snow. King Thrym’s next to you, and he hasn’t said anything, and he’s started to drip.', goal: 'Push them back',
    pts: 2, clean: 1, packs: {bandage: 1}, won: 'They’ve gone back to the other end', tip: 'Fire burns, and it spreads. The giants can put it out. When Brand lifts his sword, get a shield up, or hit him until he puts it down.'}},
  {id: 'rk5melt', name: 'An hour', pages: [
    {grid: 'film', panels: [{pic: 'rk5water', alt: 'The bridge, wide and empty, with a great deal of water on it. The tall pale prince is walking back along it by himself', noise: 'wave', say: [
      'There were eleven hundred giants on that bridge, and they held it for an hour.',
      'After that there was only a lot of water.',
      'Byleist came back with wet boots. He didn’t say anything. I’ve still got the cup.']}]},
  ]},
  {id: 'rk5helap', name: 'Late', pages: [
    {grid: 'film', panels: [{pic: 'rk5lights', alt: 'A long dark beach, and hundreds of small lights coming up out of the ground', say: [
      'Then there were some lights. They were coming up from underneath.',
      'It was everybody that he’d ever hit. And it was everybody else, as well. There were a good many of them.']}]},
    {grid: 'talk', panels: [{pic: 'rk5papa', alt: 'A tall woman with one white lock in her black hair, holding up a lantern. Loki’s standing behind the red-haired man, and he’s trying not to be seen', say: [
      'I stood behind somebody tall.',
      {khela: 'Hello, Papa.'},
      'I’d had a thousand years to think of something to say.',
      {kloki: 'You got tall.'},
      {khela: 'Everybody says that.'},
      {kloki: 'I sent socks.'},
      {khela: 'I know. I’ve got them on.'}]}]},
    {grid: 'talk', panels: [{pic: 'rk5loafp', alt: 'The tall woman with the white lock, holding out a loaf of bread in a cloth. The red-haired man’s looking at it', say: [
      {khela: 'She isn’t allowed out, so she sent this. She says that you’re to eat something first.'},
      'He ate it standing up. It was still warm.',
      {kthor: 'It’s very good bread.'},
      {khela: 'We’ve only got until it’s light. Where do you want us?'}]}]},
  ]},
  {id: 'rk5stairsf', name: 'The back stairs', fight: {
    place: 'rk5stepsf', foes: ['rk5spark', 'rk5son', 'rk5spark'], waves: {2: ['rk5spark'], 3: ['rk5son', 'rk5spark'], 5: ['rk5son']}, only: ['rk-loki'], guests: ['rk-hela', 'rk-goose', 'rk-stairs'], scale: [1.5, 2.35], about: 'Some of them have gone round the back. There’s only you and your daughter, and you haven’t got anything to talk about. There’s a goose, as well. The stairs would like it known that they only ever promised about Mother.', goal: 'Don’t let them get to the top',
    pts: 2, clean: 1, won: 'She laughed', tip: 'The stairs can drop anybody who’s standing on them. Hela can send the little ones to bed. Leave the big ones to the goose.'}},
  {id: 'rk5ammo', name: 'Anything that isn’t nailed down', game: {kind: 'ammo', pic: 'rk5ammop', pics: ['rk5spanup', 'rks-son', 'rks-son2', 'rks-spark', 'rks-brand', 'rks-spoon', 'rks-boot', 'rks-cab', 'rks-axe', 'rks-roll', 'rks-stool', 'rks-pan5', 'rks-ham', 'rks-gooset', 'rks-soup', 'rks-vendt', 'rks-stick5', 'rks-fenrun', 'rks-chair', 'rks-anvil', 'rks-dust5'], safe: true,
    about: 'We’d run out of arrows, and then we’d run out of spears. So we threw everything else.',
    how: 'You’ve got twenty things, and that’s all that you’ve got. Flick them down the bridge. They all do something different. Four of Surt’s sons can get past you, but not five.',
    won: 'There wasn’t anything left', wonSay: 'We’d even thrown the soup.', lost: 'There wasn’t anything left', lostSay: 'A few of them got by. Brunnhilde had a word with them.'}},
  {id: 'rk5gatef', name: 'Three of them', fight: {
    place: 'rk5gatefp', foes: ['rk5son', 'rk5son'], waves: {2: ['rk5son'], 3: ['rk5spark', 'rk5spark'], 4: ['rk5brand'], 5: ['rk5son', 'rk5spark'], 6: ['rk5son']}, only: [], guests: ['rk-fandral', 'rk-volstagg', 'rk-hogun'], hold: 6, scale: [1.25, .8], about: 'There’s a gate at the top of the bridge. Somebody’s got to stand in it while everybody else gets back to the tree. They didn’t even talk about it. Volstagg only said, “How many have we got to stop?” and Fandral said, “All of them.”', goal: 'Hold the gate for six rounds',
    pts: 1, clean: 0, won: 'Everybody got back', tip: 'You’re the Warriors Three. They’ve all got spears, and Volstagg’s hard to miss. The rest of it’s only standing up.'}},
  {id: 'rk5six', name: 'Six', pages: [
    {grid: 'film', panels: [{pic: 'rk5gatep', alt: 'A gate at the top of the bridge, with everything behind it on fire. There are three people standing in it, side by side. One of them’s very wide', noise: 'fire', say: t => [
      t.old?.rkwho === 'two' ? 'He always said that he’d once held a gate with six spears in him. He hadn’t. It was a very good story.' : 'He took a spear for my brother once. He told everybody that it was six.',
      'This time it was six. I counted them.',
      '“Put that in,” he said.']}]},
    {grid: 'film', panels: [{pic: 'rk5hatp', alt: 'A hat with a long feather in it, on its own, on top of a gatepost, with sparks going past it', say: [
      'Fandral gave me his hat, and he told me to leave it somewhere that people would ask about.',
      'And Hogun told me what he’d said to that dragon. He thought that somebody ought to know.',
      'I’ll tell you. I’ll tell you when we get there.',
      'That’s two things that I owe you.']}]},
  ]},
  {id: 'rk5heim', name: 'The other way', pages: [
    {grid: 'film', panels: [{pic: 'rk5breakp', alt: 'The bridge of every color, breaking in the middle, with a pale man with a horn standing on the far end of it', noise: 'crash', say: [
      'You can’t burn that bridge. Somebody has to break it, and you can only do that from the far end.',
      {kheim: 'If anybody asks, I was facing the other way.'},
      'It’s the last thing that he said to me. I think that it was a joke.',
      'Hela took them all down with her. She’d got a good many more than she’d come with.',
      {ksurt: 'EIGHTY-ONE. DID I DO EIGHTY-ONE?'}]}]},
  ]},

  /* Part 5: ninety */
  {id: 'rk5sea', name: 'Under the ice', rest: 1, pages: [
    {grid: 'film', panels: [{pic: 'rk5seap', alt: 'A frozen sea, with an enormous crack going across it. Something as big as a mountain’s coming up out of it', noise: 'quake', say: [
      'The sea had been frozen for three years. We’d all forgotten that there was somebody under it.',
      'He’d come up for some air.']}]},
    {grid: 'film', panels: [{pic: 'rk5headp', alt: 'The head of an enormous snake, coming up a dark beach, with fire in the sky behind it. Its eyes are very wide', noise: 'groan', say: [
      'He’d never seen fire. He didn’t know which way to go.',
      'The tree was the only thing left that wasn’t burning. So he was going to the tree.',
      'He’d have gone straight through it.',
      'He was as long as my arm, when I last saw him.']}]},
  ]},
  {id: 'rk5hammer', name: 'Two hands', choice: {ask: 'Your hammer’s holding the door open.', about: 'You’re Thor. It’d come, if you called it.', options: [
    {k: 'leave', name: 'Leave it there', pic: 'rk5cleave', at: '50% 70%', alt: 'The hammer, jammed under the old door, with light coming out over the top of it', say: 'There are still a hundred people in the snow. It’s the first useful thing that it’s ever done.'},
    {k: 'call', name: 'Call it', pic: 'rk5ccall', at: '50% 40%', alt: 'A big hand, held out, with the sky behind it', say: 'Byleist’s got his shoulder under the door already. He says that he can hold it for a bit.'}]}},
  {id: 'rk5snakef', name: 'As long as my arm', fight: t => ({
    place: 'rk5beachf', foes: ['rk5serpent'], only: ['rk-thor', 'rk-brunn'], hold: 5, scale: [1, 3], extra: {'rk-thor': t.picks.rk5hammer === 'call' ? ['rkhammer', 'rk5easy'] : ['rk5easy']}, about: `You put him in the sea. You did what you were told. He was as long as your brother’s arm, and now he goes all the way round the world, and he’s frightened.${t.picks.rk5hammer === 'call' ? '' : ' You haven’t got your hammer. It’s busy.'}`, goal: 'Keep him off the tree for five rounds',
    pts: 1, clean: 0, won: 'He’s stopped', tip: 'Hitting him only frightens him, and he hits harder when he’s frightened. My brother’s very good with animals. Let him try.'})},
  {id: 'rk5pick', name: 'Of course he did', tap: {pic: 'rk5noseup', then: 'rk5hugup', at: [50, 52], alt: 'The snake’s enormous nose, a few feet away, with one very wide eye on each side of it', label: 'Tap to pick him up', noise: 'heart',
    say: 'So my brother did what he’s always done with anything that could hurt him.',
    good: 'He picked him up. He got both of his arms round as much of him as he could reach, and he held on until he’d stopped shaking. It did bite him. It was only a little.', after: 'He picked him up. He got both of his arms round as much of him as he could reach, and he held on until he’d stopped shaking. It did bite him. It was only a little.'}},
  {id: 'rk5steps', name: 'Back to the door', game: {kind: 'steps', pic: 'rk5pathup', pics: ['rk5pathup', 'rks-thback', 'rks-thback2', 'rks-lokback', 'rks-shoe', 'rks-elli'], safe: true, hush: 1, straight: 1, about: '', how: ''}},
  {id: 'rk5ten', name: 'Ten', legend: [
    {art: 'nine', say: [
      ['He took ten steps.', {lie: 'He took nine. I carried him for the other one.'}],
      ['I asked him if he was cold, and he said no.', {lie: 'He said, “A bit.” He’d never said that before. So I gave him my coat.'}],
      'And he said something else. It wasn’t very long.',
      'I’ll tell you what it was. I will. That’s three things that I owe you.']},
  ]},
  {id: 'rk5brunn', name: 'The way', pages: [
    {grid: 'film', panels: [{pic: 'rk5sifp', alt: 'The woman with the braid, kneeling in the snow by the open door, straightening somebody’s collar', say: [
      'Sif came out. She put his collar straight.',
      'Then she had to go back in. Somebody was coming, and they weren’t going to wait.']}]},
    {grid: 'film', panels: [{pic: 'rk5carryp', alt: 'The gray-haired woman in her cloak of black feathers, walking away through the falling snow with somebody very big in her arms. There’s a small blue coat round him', noise: 'wings', say: [
      'Brunnhilde hadn’t picked anybody up for a thousand years. She’d said that she never would again.',
      {kbrun: 'I know the way.'},
      'She picked him up as if he didn’t weigh anything.',
      {ksurt: 'NINETY-SIX.'}]}]},
  ]},

  /* Part 6: a hundred */
  {id: 'rk5last', name: 'It doesn’t shut from the inside', far: 'Thor’s gone. There’s one person left outside, and there’s a hammer under the door.', choice: {ask: 'Somebody’s got to shut the door.', about: 'You’re Loki. It doesn’t shut from the inside. “NINETY-EIGHT,” says Surt.', options: [
    {k: 'last', name: 'Shut it behind them', pic: 'rk5clast', at: '50% 50%', fin: 'rk5endlast', alt: 'Loki, from behind, with his hand on the edge of the old door', say: 'You’d have to get that hammer out from under it. And you’d be on this side.'},
    {k: 'in', name: 'Go in with them', pic: 'rk5cin', at: '50% 50%', fin: 'rk5endin', alt: 'The dark inside of the tree, with hundreds of faces in it, all looking out', say: 'There’s room. They’ve moved over. It wouldn’t shut, that’s all. Not properly.'},
    {k: 'time', name: 'Tell him that it isn’t time', pic: 'rk5ctime', at: '50% 40%', fin: 'rk5endtime', alt: 'An enormous man made of fire, sitting at the end of the world with his hands over his eyes', say: 'He’s believed Heimdall for four thousand years. He’d believe you. People do.'}]}},

  // He goes in with them
  {id: 'rk5inside', name: 'The width of a finger', when: rkChose('rk5last', 'in'), pages: [
    {grid: 'film', panels: [{pic: 'rk5darkp', alt: 'The dark inside of the tree. There are hundreds of faces, lit up by one piece of coal, all looking at a thin line of orange light', say: [
      'So I went in. They’d moved over, so that there was room.',
      'It didn’t shut. It was only about the width of a finger.',
      {ksurt: 'READY OR NOT.'},
      'And then somebody very small, who’d only just got there, started to cry.']}]},
    {grid: 'film', panels: [{pic: 'rk5eyep', alt: 'An enormous eye, made of fire, looking in through the gap in the door', say: [
      {ksurt: 'IS THAT A NEW ONE?'},
      'He’d never seen one. He only ever gets here at the end.',
      'He sat down outside. He said that he’d do it tomorrow. He says it every day.',
      'Nobody’s ever come out, in that one. It’s quite warm. I think about it a good deal.']}]},
  ]},
  // He tells him that it isn't time
  {id: 'rk5notyet', name: 'Not yet', when: rkChose('rk5last', 'time'), place: 'rk5spanf', stage: [
    {on: 'rk-loki', side: 0}, {on: 'rk5surt', side: 1, big: 1, noise: 'fire'}, {say: 'NINETY-NINE.', who: 'rk5surt'},
    {say: 'It isn’t time.', who: 'rk-loki'},
    {say: 'ISN’T IT? IT SAYS THREE WINTERS.', who: 'rk5surt'},
    {say: 'That was two and a bit.', who: 'rk-loki'},
    {say: 'He looked at me for a very long time.'},
    {say: 'ALL RIGHT.', who: 'rk5surt'},
    {say: 'And he went home. He wiped his feet on the way out.'}]},
  {id: 'rk5still', name: 'It’s all still there', when: rkChose('rk5last', 'time'), pages: [
    {grid: 'film', panels: [{pic: 'rk5stillp', alt: 'The city, exactly as it was, with all of its lights on and snow up to the windows. There’s nobody in the streets', noise: 'wind', say: [
      'It’s all still there, in that one. Gold roof. Gold gates.',
      'It’s still snowing. He still comes and knocks, and somebody always says, “Not yet.”',
      'Nothing’s ever over. So nothing ever starts, either.']}]},
  ]},

  // He shuts it behind them
  {id: 'rk5lift', name: 'Wednesdays', when: rkChose('rk5last', 'last'), tap: {pic: 'rk5gripup', then: 'rk5liftup', at: [50, 52], alt: 'The hammer, jammed under the old door, and a thin hand reaching down for it', label: 'Tap to try it', noise: 'lull',
    say: 'I’d tried it before. I’d never told anybody. He used to go down there on Thursdays, so I went on Wednesdays.',
    good: 'It came up. It didn’t weigh anything at all.', after: 'It came up. It didn’t weigh anything at all.'}},
  {id: 'rk5true', name: 'Go on', when: rkChose('rk5last', 'last'), legend: [
    {art: 'lifted', say: [
      ['So I picked it up.', {true: 'No. That one’s true.'}],
      'I looked behind me, to see who was doing it.']},
  ]},
  {id: 'rk5king', name: 'About a minute', when: rkChose('rk5last', 'last'), rise: {from: 'rk-loki', to: 'rk5king', pic: 'rk5kingup', was: 'Loki', now: 'The king of Asgard', k: ['#86b4e8', '#101a30', '#e8f4ff'], noise: 'lull', say: 'It was for about a minute.', long: 1}},
  {id: 'rk5shut', name: 'What a king’s for', when: rkChose('rk5last', 'last'), pages: [
    {grid: 'film', panels: [{pic: 'rk5holdp', alt: 'Loki, holding the old door open, with a hammer in his other hand. The last few people are going in past him', say: [
      'So this is the first thing that I owe you. This is how it ends.',
      '“A king’s for going last,” Father said. “He eats last, and he sits down last. And when there’s a door, he holds it, and everybody else goes through it first.”',
      '“I had it the wrong way round,” he said. “I always went first.”',
      'There were eleven of them left. I held the door. I said, “After you.” I’d never said that before.']}]},
    {grid: 'film', panels: [{pic: 'rk5shutp', alt: 'The old door in the tree, shut. Loki’s standing in front of it, by himself, and the whole sky’s turned orange', noise: 'thud', say: [
      'Then I shut it.',
      {ksurt: 'NINETY-NINE. WHAT COMES AFTER NINETY-NINE?'},
      'I could have said anything. I thought about it.',
      {kloki: 'A hundred.'}]}]},
  ]},
  {id: 'rk5nobody', name: 'Nobody', when: rkChose('rk5last', 'last'), game: {kind: 'nobody', pic: 'rk5surtp', pics: ['rk5surtup', 'rks-surtlook', 'rks-surtsad', 'rks-surthm', 'rks-lokisit2'], safe: true, hush: 1,
    about: 'You’ve been catching me out for five chapters. Now you do it.',
    how: 'You’re Loki, and he’s going to ask you some questions. Whatever you tell him, it’s got to fit with everything else that you’ve told him. Don’t get caught.'}},
  {id: 'rk5fire', name: 'His job', when: rkChose('rk5last', 'last'), pages: [
    {grid: 'film', panels: [{pic: 'rk5burnp', alt: 'The gold city, all of it on fire at once. The roofs are running down the walls', noise: 'fire', say: [
      'Then he did his job.',
      'Gold roof. Gold gates. Gold cups. It ran down the steps like water.',
      'It had taken us four thousand years. It took him about an hour.']}]},
    {grid: 'film', panels: [{pic: 'rk5backp', alt: 'Loki, sitting in front of the old door with his back against it and a hammer across his knees. Everything in front of him’s orange', say: [
      'I sat there with my back against the door. I’ve never been cold in my life. I’d never been warm, either.',
      'I could hear them. It was three thousand people, all holding their breath.',
      'And then it was three thousand and one.']}]},
  ]},
  {id: 'rk5shh', name: 'A very good lie', when: rkChose('rk5last', 'last'), legend: [
    {art: 'finger', say: [
      ['And he never knew. I fooled him completely.', {lie: 'He knew. He’s got very good ears. He looked at that door for a long time, and then he put his finger on his lips, and he went round it.'}]]},
  ]},
  {id: 'rk5grass', name: 'The morning', when: rkChose('rk5last', 'last'), pages: [
    {grid: 'film', panels: [{pic: 'rk5grassp', alt: 'The old door in the tree, open, in bright morning light. There’s green grass all the way to the edge of the world, and people are coming out of the dark with their hands over their eyes', noise: 'wind', say: [
      'I waited until the ground was cool enough to stand on. Then I opened it.',
      'There was grass. It had come up in the night.',
      'There wasn’t anything else. There wasn’t one stone on top of another one.',
      'Nobody said a word. Then the goose went out, and it had a look round, and it said, “Honk.”']}]},
  ]},

  /* And eight years later */
  {id: 'rk5step', name: 'The doorstep', when: rkChose('rk5last', 'last'), legend: [
    {art: 'house', say: [
      'So that’s the end of it. That’s why there’s only grass.',
      'It’s coming back. There’s a hall. It’s only a small one, and the roof leaks, and there isn’t any gold on it. I’ve counted.']},
    {art: 'doorstop', say: [
      'And that’s what’s left of the treasure. It makes a very good doorstop.',
      ['Nobody’s ever moved it.', {lie: 'You moved it on Tuesday. You’d lost your ball. I didn’t say anything. I’ll tell you about that when you’re older.'}]]},
    {art: 'frog', say: t => [
      'I still owe you two things.',
      '“Tell her about the frog.” That’s what he said, at the door. “Tell her all of it. Even the bad bits.”',
      'I said that I’d probably make some of it up.',
      '“I know,” he said. “She’ll catch you.”',
      rk5caught(t)]},
    {art: 'sill', say: [
      'I go down there on Thursdays. Your cousin lets me look in at the window, if I wipe my feet.',
      'Your father’s learning to bake. He’s terrible at it.']},
    {art: 'dusk', say: [
      ['Go on, then. In you go. It’s getting cold out here.', {lie: 'It isn’t. I’ve never been cold in my life. I’ve told you that.', must: 1}],
      ['What? What’s that face for?', {ask: 'Are you cold?'}]]},
    {art: 'close', say: [
      ['…', {late: 1}],
      'That’s what Hogun said to the dragon.',
      ['It’s raining.', {lie: 'It isn’t raining.', must: 1}]]},
    {art: 'thaw', say: [
      'Can you hear that?',
      'That’s a lot of people, coming up a hill. One of them’s singing. It’s got nineteen verses.']},
  ]},
  {id: 'rk5hill', name: 'Stand up straight', when: rkChose('rk5last', 'last'), pages: [
    {grid: 'film', panels: [{pic: 'rk5hillp', alt: 'A green hill in the last of the light, with a long line of lanterns coming up it. At the front there’s a small woman with a loaf under her arm. There’s somebody very big behind her, in a coat that’s much too small for him', say: [
      'Stand up straight. That’ll be your grandmother.',
      'That’s your father, behind her. You’ve never met him. He’s the loud one. He’s got my coat on.',
      'He’s going to say something stupid. He’ll have been practicing it for eight years.',
      'Go on. You first. I’ll get the door.']}]},
  ]},
  {id: 'rk5over', name: 'Ready or Not', over: 'rk5last'},
]});
RAGNAROK.chapters[4].lore = (p, seen, kept, old) => {
  const by = (last, inn, time) => ({last, in: inn, time})[p.rk5last], after = rk5after({picks: p}, 'You said it twice. He’d only pretended that he couldn’t hear the first one.', 'He’d been saying it since the cave. He’d been saying it with firewood.', 'It was yesterday’s. He’d been saving it.');
  return {
    pic: 'rkch5', about: 'What was going on behind the chapter, who everybody is, and which parts come from the comics and the old stories.',
    years: [
      ['rk5mitt', 'The second winter', 'Only a loan', 'Skrymir walked for two months to bring it. He left it outside the gate at night, and he went home again before anybody could thank him. He’s had one cold hand ever since.', 'object-position:50% 58%'],
      ['rk5snowp', 'The third winter', 'Your end', after],
      ['rk5lakep', 'The same week', 'The lake', 'It took him most of the night. He’d never undone a knot in his life. He’d always had somebody to do it for him.'],
      ['rk5doorp', 'Before the count', 'The third lot of lines', 'She went down there on his birthday, every year, by herself. She used to stand there for a while first, and work out how tall he’d be.'],
      ['rk5under', 'Forty-nine', 'Under the door', 'It doesn’t come when he’s sorry, and it doesn’t come when he’s angry. It came when he wasn’t thinking about himself at all. It had been that easy the whole time.', 'object-position:50% 62%'],
      ['rk5gatep', 'About seventy', 'The gate', 'They’d picked it out years ago. They used to have their lunch there. It’s got a nice view.', 'object-position:50% 42%'],
      ['rk5hugup', 'About ninety', 'As long as his arm', p.rk5hammer === 'call' ? 'Byleist held that door up with his back for eleven minutes. He never said that it was heavy.' : 'He didn’t call it. There was a girl halfway through the door, and she’d only got one shoe on.', 'object-position:50% 40%'],
      by(['rk5endlast', 'The morning', 'There was grass', 'He counted them all as they came out. There were three thousand and one.'], ['rk5endin', 'Every night', 'He’ll do it tomorrow', 'She’s seven now, in that one. She’s never seen the sky.'], ['rk5endtime', 'It’s still snowing', 'Not yet', 'It’s all still there, and nobody’s ever going to grow up.']),
    ],
    asked: 'What Loki lied about',
    wishes: [
      ['“We were lucky.”', 'It was the firewood. He carried all of it home in the dark, and he never told anybody that Thor had already paid for it.'],
      ['“I went to help him look.”', 'He’d been round all of the caves the day before, to make sure that they were empty. He’d missed the bears.'],
      ['“I don’t know what Father said to him.”', 'He was behind a rock. He heard the whole speech. He’s the only one who has.'],
      ['“She’d hurt her arm.”', 'She was going to have a baby. She’d told Loki first, because she wanted to practice.'],
      ['“I was right at the front.”', 'He was on the back stairs, with his daughter and a goose. He’s never told anybody how scared he was.'],
      ['“He took ten steps.”', 'He took nine.'],
      ['“He said no.”', 'He said, “A bit.”'],
      ...seen.last ? [['“And he never knew.”', 'He heard the first one, and he heard every one after that. Nobody’s got a cold as bad as that.'], ['“Nobody’s ever moved it.”', 'You did, on Tuesday. You put it back again, and you didn’t say anything either.'], ['“It’s raining.”', 'There wasn’t a cloud in the sky.']] : [['?', 'He tells three more, in an ending that you haven’t seen.']],
    ],
    who: [
      {id: 'rk-thor', is: 'He held the door', say: 'He started off as the sort of person who’d want to be told how brave he’d been. He’d have hated it, by the end. He’d have asked if the girl got her shoe back.', now: by('He’s learning to bake. He’s terrible at it.', 'She’s never met him.', 'He’s on the wall, looking at the snow.'), comics: 'In the old stories he kills the serpent, and he takes nine steps, and then he falls down. That’s all that they say about it.'},
      {id: 'rk-loki', is: by('He goes last', 'There was room for him', 'He told one that worked'), say: 'He tried to lift that hammer every Wednesday for three hundred years. He told himself that he was only checking.', now: by('He’s got a chair on the doorstep, and somebody to talk to.', 'He’s holding the door shut. It’s the width of a finger.', 'He goes down to the gate when there’s a knock.'), comics: 'In the old stories he fights for the other side, and he and Heimdall kill each other. In the comics he’s been the king of Asgard more than once.'},
      {id: 'rk5surt', is: 'It’s only his job', say: 'He’d been looking forward to counting. Nobody had ever asked him to play before.', now: by('He’s got nothing on for a while. He’s taken up knitting. It keeps going wrong.', 'He sits outside. He likes the company.', 'He comes round once a year and knocks.'), comics: 'In the old poems he comes up from the south with a burning sword, and he sets fire to everything. In the comics he’s a fire demon called Surtur, and he’s been trying to do it since 1963. He’s never wiped his feet in either of them.'},
      {id: 'rk-odin', is: 'He untied him', say: 'He gave up an eye to find out how it ended, and he’d still got it the wrong way round.', now: 'She moved over, so that there was room.', comics: 'In the old stories the wolf swallows him.'},
      {id: 'rk-sif', is: 'She was on the door', say: 'She’s the best fighter in this whole story, and she sat out the last battle. She says it’s the hardest thing that she’s ever done.', now: 'She built most of that hall. She did the roof as well. She doesn’t like to talk about the roof.'},
      {id: 'rk-volstagg', name: 'The Warriors Three', is: 'Six', say: 'Fandral and Hogun and Volstagg. They never once talked about being brave. They thought that everybody was.', now: 'One of them’s singing. It’s got nineteen verses.', comics: 'They aren’t in the old stories at all. Marvel made them up in 1965.'},
      {id: 'rk5serpent', is: 'He was as long as your brother’s arm', say: 'He’d been under the ice for three years. He thought that somebody had forgotten him.', now: 'He’s in the pond. He only just fits. The frogs think that he’s God.', comics: 'In the old poems he and Thor meet three times. The third time’s the last.'},
      {id: 'rk5gran', is: 'She isn’t the old woman', say: 'She’d never cried in her life. She did send some soup.', now: 'She got in, with both of her boys. They had to breathe in.'},
      {id: 'rk-brunn', is: 'She knows the way', say: 'She’d carried a thousand people, and then she’d stopped. She said that she could only ever do one more, and that she’d know who it was.', now: 'She walks up the hill on Sundays, and she has her tea with Sif.'},
      ...seen.last ? [{id: 'rk5you', is: 'Three thousand and one', say: 'You were the one who cried. You’d been alive for about a minute.', now: 'You’re seven. You’ve just caught him again.', comics: 'In the old stories Thor and Sif have a daughter, and she’s called Thrud. It means strength.'}] : [],
    ],
    teller: seen.last ? 'Loki, on a doorstep, to his niece. He’s been telling her this for about a week. She’s been the one with the button all along.' : 'Loki. You’ll find out who he’s been telling it to.',
    wait: 'That’s the whole story, but this isn’t the ending that happened. The one that happened is the one where he shuts it behind them.',
    next: kept && ['There’s a hall on the grass. It’s only a small one.', 'Everything in the world has cried for her now, so she’s allowed to come home. She’s bringing everybody.', 'There’s a hammer holding the front door open. Somebody who’s seven can lift it.', 'All nine of the realms are still on the tree. They could do with some work.', 'Surt’s gone home. It’ll be a very long time before there are three winters in a row.', 'The goose is in charge.'],
    apart: 'The three winters, the wolf, the serpent, the nine steps, the fire, and the people who hide in a tree and come out again onto green grass are all from the oldest Norse stories. They’re more than a thousand years old. In those, everybody dies fighting. Hide and seek is ours, and so’s the reason that everybody’s in the tree. In the comics Asgard’s been destroyed more than once, and it’s always come back. It spent a few years floating over a field in Oklahoma.',
  };
};


/* ---- What he left out: six short memories, one for each thing that's hidden in the chapters (hall.js). Every id starts with rkm and its number. ---- */
const rk6all = () => typeof ended === 'function' && ended('ragnarok', 4);          // he's finished the last chapter, so he knows how it all came out
const RK_LAST = 'There’s one more. It’s about you. It hasn’t happened yet, so I can’t lie about it.';
const RK_MEM = [
  /* The scissors */
  {name: 'A bit off the back', voice: 'loki', me: 'k6loki', beats: [
    {id: 'rkm1a', name: 'A bit off the back', legend: [
      {art: 'wheat', say: [
        'When Sif was twelve she had the longest hair in Asgard. It came down to her knees. People used to come and look at it.',
        'One day she fell asleep in a field. I was twelve as well, and I hadn’t got anything to do.',
        ['What happened next was an accident.', {lie: 'I’d brought my own scissors.'}]]},
    ]},
    {id: 'rkm1b', name: 'Nobody’s going to notice', pages: [
      {grid: 'film', panels: [{pic: 'rk6field', fx: 80, alt: 'A girl asleep in a field of wheat, with her head on a bale of straw and yards of gold hair hanging down off it. There’s a dark-haired boy creeping up behind her, with an enormous pair of scissors', say: [
        'I was only going to take a bit off the back.',
        {k6loki: 'Nobody’s going to notice.'},
        'And then one side was longer than the other side.']}]},
    ]},
    {id: 'rkm1trim', name: 'Only a bit', game: {kind: 'trim', pic: 'rk6field', pics: ['rk6trimup', 'rks-sciss'], safe: true, hush: 1,
      about: 'You’re Loki, and you’re twelve, and it isn’t level.',
      how: 'Slide the scissors along the dots, from one side to the other. She’s asleep, but she won’t keep still. Five cuts. All you’ve got to do is get it level.'}},
    {id: 'rkm1c', name: 'Level', pages: [
      {grid: 'talk', panels: [{pic: 'rk6heap', alt: 'A heap of gold hair that’s taller than the boy who’s standing next to it. He’s holding a pair of scissors, and he’s looking at something that we can’t see', say: [
        'It was level in the end.',
        'It’s very easy to get it level, once there isn’t any.']}]},
      {grid: 'talk', panels: [{pic: 'rk6eggs', alt: 'Three children having breakfast. The girl’s wearing a helmet that’s much too big for her, and she’s staring at the dark-haired boy. The red-haired boy’s staring at the helmet', say: [
        'She came down to breakfast in a helmet.',
        {k6thor: 'Why’s she got a helmet on?'},
        {k6sif: 'No reason.'},
        {kfrigga: 'Did somebody do something, dear?'},
        {k6sif: 'Nobody did anything.'},
        'She ate a whole egg, and she never once looked at the egg. She was looking at me.']}]},
    ]},
    {id: 'rkm1d', name: 'The dwarfs', legend: [
      {art: 'dwarfs', say: [
        'So I went down to see the dwarfs. They can make anything.',
        'They made her some hair out of real gold. You put it on, and then it grows.',
        ['They were very nice about it. They didn’t want anything for it.', {lie: 'They wanted a week without one single word out of me. They said that they didn’t trust me to do it by myself. One of them had got a needle and some thread.'}]]},
    ]},
    {id: 'rkm1e', name: 'Seven days', pages: [
      {grid: 'talk', panels: [{pic: 'rk6scarf', alt: 'The same table. The dark-haired boy’s got a scarf wound round and round his face, right up to his eyes. The red-haired boy looks very happy', say: [
        'I wore a scarf for seven days. It was the middle of summer.',
        {kfrigga: 'He’s being ever so good.'},
        {k6thor: 'This is the best week of my life.'}]}]},
      {grid: 'talk', panels: [{pic: 'rk6wall', alt: 'Two children sitting on top of a high wall in the evening, with their legs hanging over the edge. She’s got a long gold braid, and it’s shining. He’s still got the scarf on', say: [
        'On the last night she came and sat next to me.',
        {k6sif: 'I was awake, you know.'},
        'I couldn’t say anything.',
        {k6sif: 'I’ve hated that hair since I was six. It took two hours every morning. My mother used to say that it was the best thing about me.'},
        {k6sif: 'This one’s metal. I hit a boy with it, and he fell over.'},
        {k6sif: 'I’m still cross with you. I’m going to stop on Thursday.'},
        'It was Wednesday.']}]},
    ]},
    {id: 'rkm1end', name: 'A bit off the back', over: 1, pic: 'rk6wall', say: 'She kept the scissors. She said that I could have them back when I’d learned how to use them. I’m still waiting.'},
  ]},

  /* The empty jar */
  {name: 'Six things', voice: 'loki', me: 'kloki', beats: [
    {id: 'rkm2a', name: 'They don’t exist', pages: [
      {grid: 'talk', panels: [{pic: 'rk6ask', alt: 'The old king leaning forward in his high seat with a very small piece of paper in his hand. Loki’s standing in front of him, and he looks extremely pleased', say: [
        'Father never asks anybody for anything. He tells them. But he sent for me one night, and he asked.',
        {kodin: 'I need six things. Nobody can get them for me, because they don’t exist.'},
        {kloki: 'So why are you asking me?'},
        {kodin: 'Because they don’t exist.'},
        'I think that’s the nicest thing that he’d ever said to me.']}]},
    ]},
    {id: 'rkm2b', name: 'The list', legend: [
      {art: 'jars', say: [
        'The noise that a cat makes when it walks. A lady’s beard. The roots of a mountain.',
        'The nerves of a bear. The breath of a fish. The spit of a bird.',
        ['Well, cats don’t make a noise when they walk, and mountains haven’t got any roots. They never have.', {lie: 'They all had, up until that week. That was me.'}]]},
    ]},
    {id: 'rkm2six', name: 'Six jars', game: {kind: 'six', pic: 'rk6mcat', pics: ['rk6mcat', 'rk6mbeard', 'rk6mroot', 'rk6mbear', 'rk6mfish', 'rk6mbird', 'rks-catw', 'rks-beard', 'rks-mount', 'rks-bearw', 'rks-bearr', 'rks-fish6', 'rks-birdc', 'rks-birds'], safe: true, hush: 1,
      about: 'You’re Loki, and you’ve got six empty jars.',
      how: 'You’ll get one word, and a few seconds. Do what it says. If it gets away from you, you can have another go.'}},
    {id: 'rkm2c', name: 'Well done', pages: [
      {grid: 'talk', panels: [{pic: 'rk6jars', alt: 'Loki with his arms full of jars. His clothes are torn, and there are leaves in his hair. The old king’s got one hand on his shoulder', say: [
        'It took me nine days. The bear sat on me.',
        {kodin: 'All six?'},
        {kloki: 'The bird was the worst.'},
        {kodin: 'Well done.'},
        'He put his hand on my shoulder. He’d never done that before. I kept very still, in case he noticed.']}]},
    ]},
    {id: 'rkm2d', name: 'What it was for', legend: [
      {art: 'lead6', say: [
        ['I never asked him what it was all for.', {lie: 'I did ask. He said that it was for a dog.'}],
        'I’d got a puppy at home. He was about as big as a loaf, and he’d just eaten a bed.',
        'So I thought that it was a lead. I thought that he was making him a present.']},
      {art: 'soft', say: [
        'It was ever so soft. You could have tied it in a bow.',
        'You know what it was for. I’ve told you that bit already.']},
    ]},
    {id: 'rkm2end', name: 'Six things', over: 1, pic: 'rk6jars', say: 'He kept the jars. He never washed them out, and he never put anything else in them.'},
  ]},

  /* The nut */
  {name: 'The squirrel', voice: 'loki', me: 'k6loki', beats: [
    {id: 'rkm3a', name: 'Forty miles, straight up', legend: [
      {art: 'post6', say: [
        'There’s a tree that holds everything up. It’s got an eagle at the top, and it’s got something with a lot of teeth at the bottom.',
        'They’ve never met. They hate each other. So they write.',
        'Somebody’s got to take the letters up, and somebody’s got to bring the answers down.']},
    ]},
    {id: 'rkm3b', name: 'Tosk', pages: [
      {grid: 'talk', panels: [{pic: 'rk6tosk', alt: 'A very small boy with dark hair, sitting on a branch next to a red squirrel. The squirrel’s got a bag over its shoulder, and it’s got a hand on its back, as if it’s aching. There are five nuts in a row between them', say: [
        'His name’s Tosk. I was six. He’d stopped to get his breath back, and I asked him what the nuts were.',
        {ktosk: 'It’s one word on each. It stops people from reading it.'},
        {k6loki: 'YOU. ARE. A. LARGE. BIRD.'},
        {ktosk: 'I know. It isn’t one of his best ones. He’s had a cold.'},
        {k6loki: 'So what do you do?'},
        {ktosk: 'I improve it.'},
        'That was when I found out what I wanted to be when I grew up.']}]},
    ]},
    {id: 'rkm3squirrel', name: 'Improve it', game: {kind: 'squirrel', pic: 'rk6tosk', pics: ['rk6trunkup', 'rks-bark', 'rks-squir', 'rks-squirh', 'rks-branch', 'rks-branch2', 'rks-owl', 'rks-nut'], safe: true, hush: 1,
      about: 'You’re Loki, and you’re six, and you’re also a squirrel.',
      how: 'Tap the left side or the right side of the tree to go round to it. Keep out of the way of the branches. Get the letter all the way up to the top.'}},
    {id: 'rkm3c', name: 'One word', pages: [
      {grid: 'film', panels: [{pic: 'rk6eagle', alt: 'The very top of a tree, high above the clouds. There’s an enormous eagle on a nest with five tiny nuts in front of it. It’s crying', say: [
        'I only changed the last word. I thought about “potato” for quite a long time.',
        'He read it. He read it again. Then he had a look at the view for a while.',
        'Nobody had ever told me that eagles could cry.']}]},
      {grid: 'talk', panels: [{pic: 'rk6nest', alt: 'The little boy and the squirrel, looking up at an enormous beak. The boy’s holding a nut up as high as he can', say: [
        {ktosk: 'Say something. Quick.'},
        {k6loki: 'There’s another one!'},
        'There wasn’t another one.',
        {k6loki: 'It says that he was only joking. It says… you’re his best friend.'},
        'They’d been writing to each other for nine thousand years, and neither of them had ever said it.',
        'There was an answer going down in the morning. It was one nut. It said SAME.']}]},
    ]},
    {id: 'rkm3d', name: 'The first one', legend: [
      {art: 'first6', say: [
        ['That’s the first lie that I ever told.', {true: 'It was a nice one. I’d like that written down somewhere.'}],
        ['I haven’t told a nice one since.', {lie: 'I’ve told lots. Nobody’s ever caught one of them.'}]]},
    ]},
    {id: 'rkm3end', name: 'The squirrel', over: 1, pic: 'rk6eagle', say: 'He threw the last nut over the side. It’s a long way down. I’ve always wondered where that one ended up.'},
  ]},

  /* The wooden horse */
  {name: 'The horse', voice: 'loki', me: 'kloki', beats: [
    {id: 'rkm4a', name: 'The horse', legend: [
      {art: 'hole6', say: [
        ['I’m not going to talk about the horse.', {lie: 'All right. There was a horse.', must: 1}],
        'There was a hole in the city wall. My brother had been practicing. A man came by, and he said that he’d mend it before the first day of summer.',
        'He wanted the sun and the moon for it. Father said yes, because it couldn’t be done. The man only asked if his horse could help him.',
        ['I don’t know who said that he could.', {lie: 'It was me.'}]]},
    ]},
    {id: 'rkm4b', name: 'Any other horses', pages: [
      {grid: 'talk', panels: [{pic: 'rk6builder', alt: 'A very big man who’s covered in stone dust, and an even bigger gray horse. It’s pulling a rock the size of a house. Loki’s got his hand on his chin', say: [
        'It was a very good horse.',
        {kbuild: 'Three days to go, and there’s only the gate left. He’ll do anything that I tell him.'},
        {kloki: 'Anything?'},
        {kbuild: 'As long as there aren’t any other horses about.'},
        'Everybody was looking at me. They were quite angry.',
        'I can turn into anything. You know that. I was only going to do it for one evening.']}]},
    ]},
    {id: 'rkm4mare', name: 'This way', game: {kind: 'mare', pic: 'rk6builder', pics: ['rk6fieldsup', 'rks-mare', 'rks-mare2', 'rks-stal', 'rks-stal2', 'rks-hedge', 'rks-turf'], safe: true, hush: 1,
      about: 'You’re Loki, and you’re a horse. Don’t laugh.',
      how: 'He’s following you. Hold your thumb down to run, and let go to slow down. If you get too far in front, he’ll give up and go home. If you’re too slow, he’ll catch you. Get him across nine fields.'}},
    {id: 'rkm4c', name: 'Eleven months', legend: [
      {art: 'away6', say: [
        'He never finished that gate. Everybody was very pleased. Nobody asked me where I was going.',
        'I was away for eleven months.',
        'When I came home, I’d got somebody with me.',
        ['I’d found him.', {lie: 'He’s mine. He’s my eldest.'}]]},
    ]},
    {id: 'rkm4d', name: 'All eight', pages: [
      {grid: 'talk', panels: [{pic: 'rk6stable', alt: 'A stable at night, with a lantern. There’s a very small gray horse asleep in the straw, with eight legs all folded up under it. Loki’s sitting beside it. The old king’s standing in the doorway', say: [
        'Nobody laughed. My brother nearly did, and Mother looked at him.',
        'Father came down to the stable that night.',
        {kodin: 'He’s going to be fast.'},
        {kloki: 'He’s three weeks old.'},
        {kodin: 'When he’s big, I’d like to ride him. If he doesn’t mind, and if you don’t.'},
        {kodin: 'I’ll always bring him back.'}]}]},
    ]},
    {id: 'rkm4e', name: 'Every night', legend: [
      {art: 'home6', say: [
        'He rode him everywhere. He rode him up mountains, and he rode him over the sea.',
        'And every night he brought him back, and he brushed him down himself. It takes an hour and a half. There are a lot of legs.',
        'I’ve got four children. He took the other three away, and he never brought any of them home.',
        ['I’ve forgiven him for that.', {lie: 'I haven’t. But I do think about that hour and a half.'}]]},
      {art: 'walked6', when: rk6all, say: [
        'You’ll remember that he walked out to that lake, right at the end. He had the fastest horse that there’s ever been, and he walked.',
        'He’d said that he’d always bring him back.']},
    ]},
    {id: 'rkm4end', name: 'The horse', over: 1, pic: 'rk6stable', say: 'I made one out of wood, so that I’d have something to show people. I left it behind in an inn, a very long way from here. I was too embarrassed to go back and ask for it.'},
  ]},

  /* The apple */
  {name: 'A week off', voice: 'loki', me: 'kloki', beats: [
    {id: 'rkm5a', name: 'One each', pages: [
      {grid: 'talk', panels: [{pic: 'rk6ida', alt: 'A tired woman with flowers in her hair, behind a table that’s covered in gold apples. There’s a line of people in front of her, and it goes back as far as you can see', say: [
        'You’ll have noticed that nobody up here ever gets any older. That’s Ida.',
        {kida: 'One each. Don’t push. One each.'},
        'She grows the apples. You’ve got to have one every week. She’d handed out every single one of them herself, for two thousand years.',
        {kloki: 'When did you last have a day off?'},
        {kida: 'What’s a day off?'}]}]},
    ]},
    {id: 'rkm5b', name: 'Gone', legend: [
      {art: 'gone6', say: [
        ['The next morning, she’d gone. A giant had stolen her.', {lie: 'I’d told her to have a week off. I’d packed her some sandwiches.'}],
        'I thought that we’d be all right. It was only a week.']},
      {art: 'backs6', say: [
        'By Tuesday, everybody’s back hurt.',
        'By Wednesday, they’d all gone gray. By Thursday they were telling each other what things used to cost.',
        'On Friday somebody knocked at the gate, and it took us an hour to get there.']},
    ]},
    {id: 'rkm5c', name: 'What?', pages: [
      {grid: 'talk', me: 'koldl', panels: [{pic: 'rk6oldhall', alt: 'Three very old people at a table. One of them’s got a long white beard, and he’s holding a hand up to his ear. One of them’s asleep, with her chin on the end of a sword', say: [
        {koldl: 'There’s a troll at the gate.'},
        {koldt: 'WHAT?'},
        {koldl: 'I said, there’s a TROLL at the GATE.'},
        {koldt: 'THERE’S A HOLE IN YOUR PLATE?'},
        {kolds: 'I’ll get my sword.'},
        'She was holding it.']}]},
    ]},
    {id: 'rkm5old', name: 'A very small troll', game: {kind: 'old', pic: 'rk6oldhall', pics: ['rk6gateup', 'rks-oldt', 'rks-oldt2', 'rks-tiny', 'rks-tiny2'], safe: true, hush: 1,
      about: 'You’re Thor, and you’re about nine hundred. It’s a very small troll. Any other week, nobody would even have got up.',
      how: 'Tap when you want him to swing. He’ll do it, but it takes about a second to get to his arms. Hit it five times.'}},
    {id: 'rkm5d', name: 'Saturday', pages: [
      {grid: 'talk', panels: [{pic: 'rk6knits', alt: 'A very old woman with a bun, knitting by a fire. There’s an old king with one eye next to her. He looks exactly the same as he always does', say: [
        'Old Age came round on the Saturday. She’d brought her knitting.',
        {kelli: 'I hardly ever get asked in.'},
        {kelli: 'Look at you all! Look how well you’re doing it!'},
        'Father looked exactly the same. I don’t think that he’d noticed.']}]},
      {grid: 'film', panels: [{pic: 'rk6oldmum', alt: 'A very old woman at a window in the early morning. Her hair’s white, and her face is full of lines, and she’s smiling at her own reflection', say: [
        'I went to find Mother. She was by the window, having a look at herself.',
        {k6mum: 'I’d always wondered.'},
        'She’d got a great many lines, and you could tell what every one of them was from. They were nearly all from laughing.']}]},
    ]},
    {id: 'rkm5e', name: 'Did you miss me?', pages: [
      {grid: 'talk', panels: [{pic: 'rk6idaback', alt: 'The woman with the apples again. She’s got an enormous straw hat on, and her nose has gone pink. A lot of old people are holding their hands out', say: [
        'Ida got back on the Sunday. She’d been to the sea. She’d bought a hat.',
        {kida: 'Did you miss me?'},
        'Everybody had eaten theirs before they’d even sat down.',
        'Mother didn’t. She said that she’d have hers later. She went out for a walk first, just as she was, and she said hello to everybody.']}]},
    ]},
    {id: 'rkm5f', name: 'For later', legend: [
      {art: 'later6', say: [
        'She had one in the morning, like the rest of us. But she kept that one. She said that she’d save it for the next time.',
        ['There wasn’t a next time. I try not to think about it.', {lie: 'I think about it all the time. She was so good at it.'}]]},
    ]},
    {id: 'rkm5end', name: 'A week off', over: 1, pic: 'rk6oldmum', say: 'It stayed on that window sill. Nobody ever liked to move it. Ida has a week off every year now, and we all go to bed early.'},
  ]},

  /* The eye */
  {name: 'Half of it', voice: 'loki', me: 'k6odin', beats: [
    {id: 'rkm6a', name: 'Before any of us', legend: [
      {art: 'young6', say: [
        'I wasn’t there for this one. Nobody was. He told me about it himself, and it took him six hundred years to get round to it.',
        'You know the tree. There’s a well underneath it. If you drink out of it, you find out how everything ends.',
        'There’s a head in the well. He’s very wise, and he’s extremely bored.']},
    ]},
    {id: 'rkm6b', name: 'It’s an eye', pages: [
      {grid: 'talk', panels: [{pic: 'rk6well', alt: 'A young man with fair hair and two blue eyes, kneeling by a black well between the roots of an enormous tree. There’s an old man’s head floating in it, and it looks fed up', say: [
        {kmim: 'It’s an eye.'},
        {k6odin: 'What is?'},
        {kmim: 'What it costs. Everybody always asks. One eye, and you get half of it.'},
        {k6odin: 'What does the other half cost?'},
        {kmim: 'Have a think.'},
        'He was twenty-six. He sat there all night, and he had a think.']}]},
    ]},
    {id: 'rkm6well', name: 'Half of it', game: {kind: 'well', pic: 'rk6well', pics: ['rk6wellup', 'rks-vwolf', 'rks-vsteps', 'rks-vfire', 'rks-vdoor', 'rks-vtown', 'rks-vbaby'], safe: true, hush: 1,
      about: 'You’re Odin. You’ve only got the one eye now, and it’s dark down there.',
      how: 'Things go past in the water. You can see them until they get to the dark half. Tap where they are, not where you saw them last. There are six of them.'}},
    {id: 'rkm6c', name: 'What he saw', legend: [
      {art: 'visions6', say: [
        'He saw a wolf, with a king in its mouth. He saw fire in every window, and a city with nobody in it.',
        'He heard somebody crying, in the dark.',
        'He went home, and he spent the rest of his life trying to stop it.',
        ['And he’d got every bit of it right.', {lie: 'He’d got every bit of it the wrong way round. You’ve seen the other half.'}]]},
    ]},
    {id: 'rkm6d', name: 'The other one', pages: [
      {grid: 'film', panels: [{pic: 'rk6oneeye', alt: 'The young king walking away through the snow, with one hand held over his eye. Behind him there’s an enormous tree, and a black well with a head in it, watching him go', say: [
        {kmim: 'You could have had all of it, you know.'},
        {k6odin: 'I know.'},
        {kmim: 'It’s only an eye.'},
        {k6odin: 'I’m going to have some children. I’d like to see them.'}]}]},
    ]},
    {id: 'rkm6e', name: 'The other half', legend: [
      {art: 'half6', say: [
        'So he never found out how it really ended. He could have done. He’d have saved himself a great deal of worry.',
        ['I’d have paid the other one.', {lie: 'I wouldn’t. I’d have wanted to see you as well.', must: 1}]]},
    ]},
    {id: 'rkm6end', name: 'Half of it', over: 1, pic: 'rk6oneeye', say: 'He never went back for it. It was still lying there in the snow when we came to look for somewhere to hide. I think that it wanted to see how it all turned out.'},
  ]},
];


const RK_BOX = {"1": {"rksnake": "rk1-1", "rkday": "rk1-1", "rkyard": "rk1-1", "rkfeast": "rk1-1", "rkflyte": "rk1-2", "rkpunch": "rk1-2", "rkhit": "rk1-2", "rkbrawl": "rk1-2", "rkanswer": "rk1-2", "rkyardnight": "rk1-2", "rkwrath": "rk1-2", "rkthree": "rk1-2", "rkwho": "rk1-3", "rkbridge": "rk1-3", "rkice": "rk1-3", "rkthrym": "rk1-3", "rkbyl": "rk1-3", "rkhorns": "rk1-4", "rkhorns2": "rk1-4", "rkhold": "rk1-4", "rkhurt": "rk1-4", "rkquiet": "rk1-4", "rkhome": "rk1-4", "rkprice": "rk1-5", "rkworthy": "rk1-5", "rksorry": "rk1-5", "rkwalk": "rk1-6", "rkduel": "rk1-6", "rkwon": "rk1-6", "rkkneels": "rk1-6", "rkrock": "rk1-6", "rkforgiven": "rk1-6", "rktrick": "rk1-6", "rkowed": "rk1-6", "rkover": "rk1-6"}, "2": {"rk2fetch": "rk2-1", "rk2grew": "rk2-2", "rk2gatef": "rk2-2", "rk2room": "rk2-2", "rk2listen": "rk2-2", "rk2which": "rk2-2", "rk2hill": "rk2-2", "rk2hillf": "rk2-3", "rk2hillwon": "rk2-3", "rk2mitten": "rk2-3", "rk2nokkf": "rk2-3", "rk2mittenwon": "rk2-3", "rk2night": "rk2-3", "rk2bonk1": "rk2-3", "rk2bonk2": "rk2-3", "rk2bonk3": "rk2-3", "rk2skry": "rk2-4", "rk2castle": "rk2-4", "rk2outg": "rk2-4", "rk2nurse": "rk2-4", "rk2ellif": "rk2-4", "rk2truth": "rk2-4", "rk2bet": "rk2-4", "rk2frog": "rk2-4", "rk2pond": "rk2-5", "rk2god": "rk2-5", "rk2hop": "rk2-5", "rk2frogf": "rk2-5", "rk2month": "rk2-6", "rk2stand": "rk2-6", "rk2risen": "rk2-6", "rk2bop": "rk2-6", "rk2bye": "rk2-6", "rk2throw": "rk2-7", "rk2arrive": "rk2-7", "rk2feast": "rk2-7", "rk2order": "rk2-7", "rk2choose": "rk2-8", "rk2fen": "rk2-8", "rk2hand": "rk2-8", "rk2wolff": "rk2-9", "rk2tied": "rk2-9", "rk2door": "rk2-9", "rk2hidef": "rk2-9", "rk2hid": "rk2-9", "rk2go": "rk2-9", "rk2heimf": "rk2-9", "rk2ran": "rk2-9", "rk2over": "rk2-10"}, "3": {"rk3inn": "rk3-1", "rk3name": "rk3-1", "rk3sold": "rk3-1", "rk3cell": "rk3-1", "rk3please": "rk3-1", "rk3drainf": "rk3-1", "rk3breath": "rk3-2", "rk3bread": "rk3-2", "rk3nights": "rk3-2", "rk3home": "rk3-2", "rk3champ": "rk3-2", "rk3valf": "rk3-2", "rk3odin": "rk3-2", "rk3roadf": "rk3-3", "rk3down": "rk3-3", "rk3hel": "rk3-3", "rk3hear": "rk3-3", "rk3pairf": "rk3-3", "rk3wave": "rk3-4", "rk3visit": "rk3-4", "rk3specs": "rk3-4", "rk3big": "rk3-4", "rk3r1f": "rk3-4", "rk3punch": "rk3-4", "rk3walls": "rk3-5", "rk3r2f": "rk3-6", "rk3ears": "rk3-6", "rk3sit": "rk3-6", "rk3still": "rk3-6", "rk3shut": "rk3-6", "rk3small": "rk3-6", "rk3careful": "rk3-7", "rk3out": "rk3-7", "rk3names": "rk3-7", "rk3dockf": "rk3-8", "rk3fleet": "rk3-8", "rk3sif": "rk3-8", "rk3toes": "rk3-8", "rk3toesf": "rk3-8", "rk3left": "rk3-8", "rk3stayf": "rk3-8", "rk3stays": "rk3-8", "rk3over": "rk3-8"}, "4": {"rk4bfast": "rk4-1", "rk4cradlef": "rk4-1", "rk4thrym": "rk4-1", "rk4plan": "rk4-1", "rk4honk": "rk4-1", "rk4stubf": "rk4-1", "rk4swear": "rk4-2", "rk4party": "rk4-3", "rk4toss": "rk4-4", "rk4oh": "rk4-5", "rk4hand": "rk4-5", "rk4prints": "rk4-5", "rk4woodf": "rk4-5", "rk4snow": "rk4-5", "rk4end": "rk4-5", "rk4hit": "rk4-5", "rk4let": "rk4-5", "rk4take": "rk4-6", "rk4shore": "rk4-6", "rk4lights": "rk4-6", "rk4byl": "rk4-6", "rk4rock": "rk4-7", "rk4two": "rk4-7", "rk4know": "rk4-7", "rk4names": "rk4-8", "rk4grown": "rk4-8", "rk4hela": "rk4-9", "rk4pane": "rk4-9", "rk4doorf": "rk4-9", "rk4deal": "rk4-9", "rk4dragf": "rk4-9", "rk4hogun": "rk4-9", "rk4weep": "rk4-10", "rk4say": "rk4-11", "rk4where": "rk4-11", "rk4mask": "rk4-12", "rk4wood": "rk4-12", "rk4told": "rk4-12", "rk4toldf": "rk4-12", "rk4coat": "rk4-12", "rk4liedf": "rk4-12", "rk4seat": "rk4-13", "rk4over": "rk4-13"}, "5": {"rk5cave": "rk5-1", "rk5granf": "rk5-1", "rk5one": "rk5-1", "rk5mitten": "rk5-1", "rk5thumb": "rk5-1", "rk5hamf": "rk5-1", "rk5wed": "rk5-1", "rk5two": "rk5-2", "rk5roofp": "rk5-2", "rk5beam": "rk5-3", "rk5knew": "rk5-4", "rk5after": "rk5-4", "rk5said1": "rk5-4", "rk5said2": "rk5-4", "rk5said3": "rk5-4", "rk5cry": "rk5-4", "rk5coat": "rk5-4", "rk5stick": "rk5-5", "rk5mouth": "rk5-6", "rk5three": "rk5-6", "rk5treep": "rk5-6", "rk5marks": "rk5-6", "rk5mail": "rk5-7", "rk5door": "rk5-8", "rk5look": "rk5-9", "rk5thrymp": "rk5-9", "rk5sons": "rk5-9", "rk5bridgef": "rk5-9", "rk5melt": "rk5-9", "rk5helap": "rk5-9", "rk5stairsf": "rk5-9", "rk5ammo": "rk5-10", "rk5gatef": "rk5-11", "rk5six": "rk5-11", "rk5heim": "rk5-11", "rk5sea": "rk5-11", "rk5hammer": "rk5-11", "rk5snakef": "rk5-11", "rk5pick": "rk5-11", "rk5steps": "rk5-12", "rk5brunn": "rk5-12", "rk5last": "rk5-13", "rk5inside": "rk5-13", "rk5notyet": "rk5-13", "rk5still": "rk5-13", "rk5lift": "rk5-14", "rk5king": "rk5-14", "rk5shut": "rk5-14", "rk5nobody": "rk5-14", "rk5fire": "rk5-15", "rk5grass": "rk5-15", "rk5hill": "rk5-15", "rk5over": "rk5-15"}, "6": {"rkm1b": "rk6-1", "rkm1trim": "rk6-1", "rkm1c": "rk6-1", "rkm1e": "rk6-1", "rkm1end": "rk6-1", "rkm2a": "rk6-1", "rkm2six": "rk6-2", "rkm2c": "rk6-3", "rkm2end": "rk6-3", "rkm3b": "rk6-3", "rkm3squirrel": "rk6-3", "rkm3c": "rk6-4", "rkm3end": "rk6-4", "rkm4b": "rk6-4", "rkm4mare": "rk6-4", "rkm4d": "rk6-4", "rkm4end": "rk6-4", "rkm5a": "rk6-5", "rkm5c": "rk6-5", "rkm5old": "rk6-5", "rkm5d": "rk6-5", "rkm5e": "rk6-5", "rkm5end": "rk6-5", "rkm6b": "rk6-5", "rkm6well": "rk6-6", "rkm6d": "rk6-6", "rkm6end": "rk6-6"}};

const RK_CSS = "/* ---- Ragnarok's own look: stone, and what's cut into it. Everything here starts with k- so it can't touch CLASH's own styles. ---- */\n.rk{--k-grain:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAQAAABpN6lAAABAIklEQVR42j2d13bcOtdsZwHMZAfJ+/2f8FPowEygzgX1n+E7D1sattjgQoW5RMGdb0s3Mg8GRnCvktEXvvjQDziqpUDYb10cNFP5gSnVs9KwcgA9mc2FSn7dKVHytLhrsSiw3lz8Uu2WQ9lWZHZWpiFTMjEQeXHhwCyIYNR4UsHOheBZlQu+dGcHopM2wJSeZRdYd3744OFCPQdvesQLuSYrededty8yBW9HQWWL/zBvoGX3qAbo2Z00IwZ2Shc6fDAjRcyNb3fCE1EGd0zctFD5pcP/6fBbgY2KjsDkUm93qr0zA4MyJQ/g5l+ybpaezirZuSEeNK5AC43NQiuRMCaT2KnZfWdWomJkYKGyJTKzW9mFnnRulXgBJSs1pXcdHjC7MolEdhAuJSrROari25UyByVXDlZqj6pILNw90cpU7E4kkgo6FkbMf34rkdyRyASVzLRsBKOZElOyUHnQy6saDq5sJHq+fVVkdqnNHQ8NTkThIBz0jfnHD71fmA8miYrgJ1eZF6WtKzsvajpL3w4qLFp9I2rvRFqJDEQWKjZWD8psDDw9aKdx0suNuJFY6Wzt3lVjAAKbN1oFRMVKAlY37CpomKipSR451FMhdgJvGg7sQYt3NU5ajeSWRZFIwURmYEXUfPsiHHWQKYk8PVDom5LSQTs7rQPoxZXMiBj84kPftiJXgkf1HE5MMldPCvR8uZUZ2L2AKtf6ouTKN6UrbWxuiTJv7kznP9QcZMNMpeSVmckbo3cNkhdW3rSukHtJYmGhZPKTTbXswOKNncyNzZFCG6PsF5moK4FdgdYjE41bZkoKvt0ye9OGvXjmRatCu29kZm1eMQFroSd69dVm1U0zlS6IkZHEN4siheWsRM2OlFmxZxVkKv2Pf77wpCVpZfM/TcLmH092eo7ASMsHL2CloQQ+1WL9AwclILGQOPSm5kZwT4kUKRnpNbNKzC759sDq3dklplBwYuHQQeNvGkqbioHNCwNBgzKTC5W6AOabQxutL171ib0T2Gw/tPOUgBEMhyOJWrhyw6ZNQbNL78wEb+7IDF40eHXPIlMyE7kYHbQusb9sIsG9uPPgSuFvwQczNeLwwa7ahUaik8wHb2D1XcGWfGji4M7Ozob9waia6AJYWSiEF64E7QQqHmQKb2qdWfXPK1GrkzpGgq2CQM3qUtkPXbwRFF0JnhxEB9mHxD9/IawP3j7otGN2/oFHbeCogsiLhtWdGh8q/CW4szP5Q7+uVRBZmbmBJ/FJJjCTydzYHRSZEROfzGQKRx3elXwDvvVBJjuyqmCzFen8woru9KBypZGS7F3QslBidqNIw5OLNy7amLh51U7voJcvZL2c1bF7V8GFNzUPX1goFZgpnYVL1ZjsBz1WwUxPRLwpGBG9M0mm9K6ameRCV79UuNVG9Es1yQWHErsb2SGQSA4EAgeZkc2Zkck1piYjvYHsmzKTrn77aXiyYg41ntnUqKXhi4pGKxXRmz748JsbomFQpvZEdFZDYqdiZCSQNFnMCmRFDjpM6UTrJ61eklqPvrog+8LMjyOlIpsiFRWrRx6svPnwnUCpnd5oJ/vioNo/urALzA9m59BbHa1LRSdW8Z93razAP1sryZ0OP9U5aibzAeyYgpnF/7Dwl/5hRkrDruBZDSXnS3ByrQDOmi0NrGwMbJTAg86FwI56A3ah1qtKZhrefPBN40mNe/0S3RI1USKXGgnsJMydxNuf+rHVOLFz1QgEo42Oil9uLvRF5KB1q8DOgTAiMPlQhUluWQM/enijpeKHhcyi3aMiQSs7NybevIEHNf94cvCrio2Rg6RVgV5XB898G1ZWzYiXhDXw44h5ukGM4EIP72wkNlqiDq/avHvgcO9vWicNXvXrgU7iidk86xc8kV1gR+OSjUaRrFp3FjI1HRBds2MfrP50Qkgjq3cqslcb+66ejkSvkkMUNDR88c9veslfBOGkmgD0/HD3qMpRicBKy8Tmm5ILBZ4uVRE4eNBxuJc43+Uok9kpnGg1uZe9UJBUWdp9UcKUhl+ZzqUSkZ3Kv+qNElA6SvzPN5nZhQqbXZGW+Tzq/p62g0iSeLnT6ECpikjhrDctdqHsp1og+9CNyZGFggQB0dh0hpWN/+muCsArB43fvvpBptSL4BcbL9d86NdP4NdS4hcR6Slc6ZfN4nBSItmYQh8qqMC1OpX0JG2UerIS+FFSxQeTVi+8OXgr89TE+vdW3yh1kLmRCGyqvXl04eyanpmnrUKHSnZ6ZpdqdFAAT82I0VkrmU8SI0G7N4JqoU0XFHzwxZNdv4LD/yFaLrrwyU7USiApMVP7qdZ3Ii82Wu4Ed2zO3Nj5ccXM6sqHoFOFXci+ueKNXKvRzOxKuw83rG5JLDSMzIzgrIOC0gWFAwc9hcXToqPizTfRBVdvRB08JQWedA5aHTh/lNZNkRkcfQAFmRsNq1f9MhCIVEqMPjD2N1WQMNiUXAg8+fXiTMGTf/6mZeKDho6sq996uwJKapIOFeqVGAkOmp3VI2ruHC6dqH1V5kWyGH1QuuFFIys7aaVkdkND8I5JxiJh7xK9RSmBAgW/rmlVyvpRrR3pA2gZWLQjHY58sbt1oOZCwSHTcXDxtx506mmYaCzEwacKoJPYC+7OvEnOKqhZqLV5oaG21FoaLaODzK6ClVoD8CZRG7XOOvwg0ukgsSmQ6fRyqV/ERR8knir84FM/3HlSUDE6aqfjyzfdmZm1888TrUagdqsvPj3LvMBSAS54cmfWBweR6I1NjVEm6OlOrRbeLpR8k0iGXQcmIAJwsAn+Y+btUo0bvbUEds0KGigJQgM7pRpKbbKjKkqkgkTwCBSanHhRq6cn8kPiSpatv8sO7GR6LdS+Uzn7RcOukh/i+Sf8qw9lCs9c2TwTXTOQFFgp+Y/EwadXHRY3km60VCy66qAjEb0AWRuodyC6ILHb/tSVKDCNkGj1nzcSKyIQ6X04swsCP/xHKReC3gsFVqblx406ZjdaSdQEWzM1Fd++KJEpXGlBXggM+nWhg4FsqebHNx22Ai86Fh/UWD2LpYI3OOvG7EaLC80emJUcVZ1PBSiQrXO+U0OkZGEn+KrNImplp/cvrWoOJ2UqFsNFq4MWzI0v5Ise/uCt4KCGlwNJYHp2V1hvR4ki6MrFo6RKm80vgwZGNzwoyBw+9CR5dbIkRlaCJteehILAXMgsJC3MDFqcNPHyjdkXlZTa+XWr6Ik7qGTyoadbbQRtgpoLMHNhBQ4KknYKKmZGREYErZS8BbMHJn0y83DSTO+ZQg1PssyBfbig1UzNSqJR5ZUbhz5owNlJ0u5GnS8U4j+PtAR+VGJ6TPZTvbMCuyOtJqDjl46KncOHSqJfaslURJ58sAAZcTAwIbd60vNLpPdGZOHCocOlojdlIq0XRq46PCq6VfLOjV0HGwXZAz8qfGHC6jgMI5/afZCU3CnwYmCkZ6VlY6XgnE3Ol+BBdoNZdFC7JnBoJ1okNvW8/KHVBF5qJFYgOTv4SaIFwepEpYnEyo+TN28szmQOrwRmD+xEt357cu3sncDiFimRmbhabKyquetBoNbhTZVNxUiJNVHqgjm8Yp3/iERLUNAHjaSsgSeLVl21MWtH3in8Q03i5sL26tU3Akm7zeJA5qDVW0nmZkja9AIHUCEx8sHGqFhgo1mtRaX/8aRlRnRU7tgUvKjg0y8u2j3Sk2RWfXr0RS/Ml6DCFqXeNEgP5I2LXs7KtGw28l2/voOCf6l4u9XT//lJUkXBhlQw6SAoEhz0PwJypY6du6VvHjaFki6UPGgZGXgI32QS/+MDU2ul1ttRiexGi6VRPYWTgmvBk82NdqTaK7uoEZsLAgNZAbMygbN6VpsBsSgRKVjJ1BxUzDS2Wl4c3JlYufKk9sZdPzSYSOW3KidFSr8UqNltVexu9CC61c7KlZHeUiIy0fCmJFCx0vFwKfuiXzq/dQMmDioqT+p86KBk8aCVhsKHCr78T7sLiV8qz/rHi4EfCiI7pcWhipWKgwbZcgVq2TCBSGJyr4PkgkrRuw5aZg4GAj9UZC7slB4ll3oTqM5X3ylA8FJB651KByXwcsQqnNgwV+0UHO60cV62dnYKCkbuvFkddUPstgqvCizsLlXRkjwieq20PLhi3ly8UegHCC6VgcBKoKDl5VaZip2FSOKDkUDFm5u/NXB4VhvU6vBIib04OIJqDncCG43YPzQEZ78pOYWp5FnRUoXI1OzcGbTxAxoceDGzE5icaVVTGSoakOmYqPVNSTBeKUgsflL617slGR5MshctyJmGmgOTBIk3iyd2Ek8XPEmMvgB3rVw5gIaaC4laB4UjHZGCq2dKNuTK3yqY3SCXASioWDnU6KHMP5KzcKGgxf/cqPfqkpHBBxW74VDDSsvuO/abzEFwSUFkUUEL2thoGIl+MCNmTdwp+CL4x4V3GgV1/IJLagoN9IKSp4MjUcmBAlxR22x+sSmrdycoPblSIijqooPSbwIvt7Qkqr+PoCl5+kEickiG2jubPrzTy/QqA5OvTE5uHPj0wdNB/9i1UFBp1+FRDWbQos6lGxUcRCctSBtBgcDKrMDBL51HJLt15Al+SUqatfOfnrwouKhS0sFBx/4nsA7IkRc3T2o1EHw4afBTgSypc1RH5c6HgltKocMDvROyXWrwhUMziQubMw+iEpNual0RbCYdzByqydyJLhQ8ixtPR0p1fujOi5bMk0DBhR/X6njYBE49AIQZ+HFHrRc1yTO9GnbPsjO19lOa4OGBXSAWBm+KLrUCBTs92atakt+SUXSm187qQ1e/hCslD3xLiMYTF5V+6cKLDNycdfDmnzftPlR7lPi09KDyqpqKN8ZGlVseDLKfSAMbAI2TMrMQNx4ulAD4ZGX0cApRVIw+FPzBg0M3NlZHKu22giutrK4ptXG4lsgOmhmMZjI3Zu+62Jppbb190Uh/3gw5kBpmPjwpuVKiYsZcfKjm7V0tO4mabFGTKHir+7stlg4Sp2hf8e1Gm3sFZrccJEWPujK70U4At3px8ZvIqA9WIjiySuLGRCbSMtJysIMFipgNGJgZeNE7c6hgZXcvszlRavMnow4KGkc9uJEdlXgRiQQOIsmVkpMuHF5VGT0Y2D0IMm+iK+0kbwpEdi6WkmFTb+ugYqKg8WmZtMIVq/CqwE7NSuVeG4nkVsmTerIDo+6Mtm48uPmXmxKrG2UXelCSfOEdbJcWLYHkic7JA1aiYXWFLEcmPii1KDJxddRmu5DUuOFbgYqOgidXNiaNgBxZWKgpXBBoKXiyKyJlbt648MbMVN610xpdqLE/XDJ500JDIrNw0GKkXQeRmk3ioGNg58rF0bUWN3TclCj0j0Rm1gcjKPJNx1ul3swuNPHWLz2ZUrOqQFRSS+HkgQujBk0kFwQ+OGj1lNz6wUFJ6wIpuVBU8AeHDgUW8Jsf7izYdmHcavOFgYwl7QjROVFRsDOq8lvJmZIkPPOrC4dLZz01c6hi0IuZzaYgemEkcKUUzt514UeZTy9+M2hxoQkYnVz6m5qghsUdEXOlsCkZSNR0mMDqAbG7Dlp8ECysVYdLsnv+qTJYkdWdK710egebCkzJwUTDCxgIviMVVFookHY1+j1VP7+RIzvmSxUvFuPdBzgoIj1deuCuirtnagWZ0r0aSszVlQaJFw9dfPpVs18KGtlJ4F9JK5lSNQU/rhVkFWxMTJSYzaU3VkTJ4UE/PBGNe/26ppADnRKLskx0zZvMxOK3DhceuFGqsl3zg/1i8pNAzdULAyvZjV7shsUHb1YGf9OROPggexI0JBq+KVUqsEs0TK6JfPCSebD5IbPycuOKBzs7M4sm1r8np9RK0MKHKgYCby4ciIqLVpcsHrkoEDmoSP6PG7OgVqPakw42j9rouXH3rNEXbZ7JBQsXxNuHPjVSEiixBlbt3twrOVOod31K5SoQ4iEwESm4ZVSiYiO60KQbkcRGFm69qCJQchDpjc6prmD0wazgWQcXMgXRWcm9ImJjN3ywc9f+lx4YKUkkXu4oealXx4uKTZFEwD6/Xkmrtyv1zF4EqP+bCyve1LSqTmmUK0ug9Bv7PH93ghetelOQXGnQi1bQ8cWmkUhJ8MTLn/TAAEhWywV0syld+skv9j8OSzMrFRUbhUcOfbN5YOc01DdaFW54qUZMqkG/RMPCRehg5Ifot15qia4QkDVKGrATHQuBjJRYtFIQwAUHJZlVH8DBBD7c+u07LZnSyW8aVayidit4UyCvykQGJmdlPnhSIpKRXCuxU4CjXpQ0553LN+1sPigUafjlg8STD37pvNDrQeDKm8EvCnWedFC4Uok5WFwoAGCCdzVMBA46BybZJbV+fDnfLFxZnSRWf/Agq3Bk4643rXfN1BQ2mY3IlUmZnje7O1UEJpIzPatazA+9S70LV2ReiIFfffCk4O2gD5JniRLYVbATnFRQEvXrOxISD2p9O+o8STZnpIWWgXN06bXRudTmgU0FG4OyW72Row4XylotOkq+JNlW5UWDgxIbnWpnes3+0MM3kjrtDlqU3Koi6Isrv+606ELH5iiR3Sj7qQN5IdGzsp/5Bx0AtoJbaoIVJO3A4Im7v9yRabj6hx8CtUcOl+wcLOps4IsotGB+XLh2r5trdsQh1FDzcvBGy8LCykzmECqpXWEPGrnT6kXSwZVOB2+yCi4uWalV8dDE4shBZOHAMpVmjeyetFP6TcPhHXlxq8kVO7+23sx+AbvkT59PZVDvBHRsBEaXJFa1ynqqD54ItCRakiottExMujtKFj0TrTs+FR2FF1+JbCwkrtrJWvjWxOCDmuDRmZ6Ryl9EmZpOieTM6ocCLw6X/GpzpGHkweEo8/CNReYOjlRELvrAvKkJXEk07nzxwe7SFoKnICOJi85M0E7JrosCk9EuM6lQ4Edy58Mfbp14qmDixQ4+ggLy6qCRg9qZN5GeRKTUqplBhw7/kjiY2Cm8AncCu1uyry59AwVMo6sSI0mrGhfIpUcKBpUctKy0equmo1DL5kByo4aoRhsX0MSZO4vO/vLF1su75ZdnrSSJXjORgQcfzAQ1PngTBZnIBox++UYCGsziyf/ICgo81eiDT55k5IqosaDh9OeNbUEFLKyK/PimF2I5dWAVDFg/ji6VbM2CjpVAcEIkJ5X8EglUVJw+c82bGnnXlY5kayR4UqDk9HVqZhdK3nRF3vR2i/TkxuKBnbceBM+u1WAlRGTjYmlzqyhcScDgUdFBomfXxYde7jUJVmpeXJS8a9FOZvBM8KI+EBhYse2sK5HIpsoVOx+YDyeiem/u+GWiolPW6FGRyrV3Giqy3piGxEjmKvPLQ/IHNdk3Fme1/Do5K3L1TkemUaOVhYNPlT6VqS9l7qfcYli0MOFzYCZSeGcHVd4YNfJPq0UhbBc+lHxl8KpvHc5a/Z8m7r6xsIF3SzuRgptHZc3Ia+Dgx6V7BqIP16wM/lUg8+LlrOwIGrS44KqXoaWiZiGr4SBReyXQGmqXiB9EsNzqzaQMIOh81VPCfmgQdF54ktySePClJyB3rAgLJiXfqV1IDNyRNtKZA+FX0YmGTKuDTKNAycynvvSgs73zxBz0vFXYbm1Zv5Qc5wkDLtTRBU/uiXop0f0ZT29dCf6g0QDOeoEnL1o9g4JHQ0lDwyFsf1NSIJWg7IGBHulKoqLjOD/dHBqpvf05d7NX4YJa2Yczd65eqVT7hvwmIaJ+OGid/SZQk/1Wy66eO1mZByOjX4iHg3YF8hnA4CarJTBRUzLTKKunpnckk3gSkZ4UCgGY1bpm1yhYfNrLUnJyQZIp2EAHtTYHrE+VHM4OXhl0UPFy66fRTlDiyUbDtwZmRO/gwIMXgU3ZVxe2IdEJdiDLmP9h4ZcezFy4unGkwYpEdf6lpyUDn15IXDzQYEcSq1sFMgMzPR8k3vQsHCR/u6QlI8wPu35sekoyHRWFg9Cf7ZE9Kxtt3P3W4AA6jAIPD9oJiAKz09gaXahm86YbO4lAZMQkWnZ3Gn1n1cZKQ3ZUdqm3odZO75krv4oEdm5+qGCnYSXQOGl2q4VgERScSZITFza1/lFD7YOo2RUrZ/B1dquZih27UeDpgqSeEjEzulThnSvSw1eeynxwUPKNA//IivrB7O7VUTAL77y0+ynzS9REZ3wgFid+FajU8aThwsrqkt2/bmm5OXDRC7ScSSFWo46VjVZRO61HOv3o0yUJsD5c80Ei0hHYCJgrV11psAZFGlqZFuviw1G7Dq6aCCr1YCLr4MJuc9XTgYsKNYS/2G+nik1RSbtvbPTIiwtMTy16Vipavgg0f3fmgYUWu+SpktUXnSkQuSQINk+6MVraaeicznCEzY2ZjU4rV8+qeDiqPz/JminJTDRO2mgILG7YBIULCuFVi+88NDBx8IGZ3QjwS58+pL+MZ0W0VVAwudHilln2rNI3LSSiG/0SfSAdDK40/02mjc+745XFm27+CRQukb+4+YOShsNXJlovTprVGGpFalsHWTOZ4ErwppS5EPlVSeGDWoUeGmRlzsRQQU9NJrGRkOcz+0NJ4ZadBusgUenNzqaVDzIR0fvmTKAk8ebQh79Y/fATOxE9qWTyTqVElLSz6J8vTNRORLBBlQb+A22UHom0bAreyM6uBYeqgKhpKTkwE1EHqxsvXHXQUtLSeKfU1S1w1dMvBW5UmMSBHRk5dCd4oGHzzRszUqVfpBlzoVQ4lR6XZAWCNsul4NMVJf/pcOeSkU0Re8bA5o3kwROip6JSoAZvaoDE2yZT8fSFi3+ZVJEZWLTJdN48OTOxuhJMbK4odOOqXb/ARAqnbKibC8kDKzO1pKAv8JNFqydGYNFB5dGi4OkngZ07GzXZpUcv7NrBk5KiB3Z6N87Y2V8OFPr1zMqDBrg4KoLBbHx7JTGrpGSl8chFhd62GjaNNCQ1kkof/OiijorVWR1vagvIzgRqoidt9AT3POmJOk21iYgpVblic6DmSsOVGBidXPM/vdhYWblowl74IGEXBGoFBxqyZwU+1LvWhZqON51fCnrqk8jVpVedme/JZqFQw6BKtQ6PFOBdnVeLXwpmbdrZVVFpddLoxKGORJA4XCg5KFOzsJPYWYCK0XD4oCXJnrUxEJRUqyTpcOYXCy7kP+M+UlCQmXxodcU3mwMjD3a5oSAIcKX/EUnAjTPmnHnQeVZJRlTUfDlidU6a3alixzTeNdODdzYNzOcBR81Ej3hwN3xpIHpT5RdZLdEQ9aDk4l0TPSu9FzU+FakOzDkf/kWbRy6ClcObKhKBmoc/dbhk02jUUHoi6ZP/MRAIiJXJpa4kCg42at7OFKqByXWQddod6OlAQfR/jC69s9rUHvXhhoaS2aOHUwmWGbRz+DQ0ROmdUSOtsb14Y+EgYsSNt34ZLFatQKalAxUK7sksOnxg13ypwpRc3bJgBXquviEOW71Wsgtv3JwJFoWl0aUmFVzVs1OqVu3ZnyyUFExOwECyeXlyAItaBwFx0RaoEd9eKanpKBn0ixUFMLOq5qUHE40vBL10wTzpWWyjjV7JZmIiUsqKWhW1c2NmN6ze2ClYtdFbjKpVcbhgZOIgYTZ9eufNB/MZwqa0KFndEHkgrQA+kJ66nUKkDh8a3Grx7MNi845ZLRnTsvFySUaCQpFCA5U3tSpJZD+IJPkuEf0/idobJZVGBp78807Q/vcgr1TsiJlolLgwMzvS68knmdVoIxCdqbTR8+MPvd1opfDETTDR8XKpnZLaiwqCZyJBrXedYTcRWHW4V6bkaasls3EjO7CrxIZdm6WDmsWDSkbXKtmoyLzcaGfzRZsLCdiIJCIV0Q+Zko7Np+I4BOHAKPhw4CJrdEXlO1aS3TBT++3EyzBjajqy3yyUygTwrx8stNyIHFypKVipOai1YxYNLJylJqs9NWJ6zyTdqMk8lB3I2tRqI3HeCZNvurlip/bmSbMmIgi1btU5kIk6eFHxJrHyy8RVBaX/EYHVmZGK6AQ82LHtwIj0SSNzfvqpKY02KqI7DtCvGw3nwcWTq1ZKbIQjmTN8lD3oxZWFlsxmyAp6EBjYCarYHFSwe1FP6R/B3RYWm7BIXthoKalIRFcyJTVPDVT8crVVEJn5pGJj4MWO6RG/+nBkVCSQJEuVk2oeXAhYL1uni3VglQTfFXRxVon8P9k7SUtAzDyRft0xk0FvjzQSmy8cLpHOW/Sqg6xfBSdXulKrBD9VsRL1VqPkxEDhyabwykzBRFDnB98ymcBEyV01E40HNrWKTDx5gkbjSjCwI3cUWrFrxFMTiTeJTEGjg4snvShYaNwS9baVwAWRXU8f+iAQ6GlZCG704PFXptlpWdQRiIFOvT/BWQZKval1uGSmVKJUAJ50oJsLBtcs6kj8/p2o/zHpYPWFmQ9FRm/KjLw0gQ4u7n1IDNzcIyUHnoy+g74ZKIDeH7ozOfEl+eWGjR9KfVGxaqYkULPTcuVC4/+5wNro2TlIPNx5pwEmNSQL9MHInYd/bO4kfVETGYmsGmmJvFUSZfTpiZWLFjZKbnzRcDDwJpLccaiyT/vLq+6YjQIDgZIv37W60/9cqWX2oTvm14UqzqLCm4PWkwIXw68uftDTaKZg96x/tn6ItuyajqeCd0RLotBu1PHmoOTCTiTwBXTMPmPxDZnM1bNmWhca3Wn2BbEq26ptzrEJMrD+DVGlZ2Vx5+1DF0dNtGwkl2o9asPOlOrZ3GljoiARWehoWf9KaaLiwA46uLC41UhiIDM7k/iPxFO410Zh9OYf4xnJM5rIvmAODT50MNIgIjATESUFiYOKB1cbqeDbH1rYuJAo/Tyj0Tr/3hsIDAQeJD6I/p8GZi5edXDjRcdIx+xz2ty4yIV6Mutf1Xk+oyeOahCZnY2ehKl50WFHHSycsuZK9Kn+z8DhiwzetWI+HPR2qdVRkYh8qPRIy0Kn2YUy0VFyZJVdMalmA7eaOVzobBRNGkgcLlV6krzok4mdSOVI1MZB5xeRgUUJkS2yNlsX17xVOJApeRO1g2uZmZIrLzrRIhI94nlmQf2h9JfrL+m0+Hx0siPdqRtx4Tw8V268XaqzeVFoJXLFJF6O6ijOCAybBwVWdl95YAnTEFjJLlSwU5K8KlNZ9GwqyWwsp/ZP8zdVRv5HQU/JFy1iNQoObLpQ8jLUEjO93zr4x7dLVZ6odMYjNypmZkq1rPRACHQuqVh9cDPu/E+TKx8MSIcijYJrH1xVa2dUpGNk9HKWmKiVGHWokumNN4uZgBEjkw9Kbpqwo6MeymotWipmOoJaRhfMVLT+54ONg+wDcfgfmwtKH6z8ePSbO/aLjZ7Wq2sBDAo8/abTKjxajtxcGdccRleVbNxYVPMQOpWnyMHE/4LfejD54MWqSM1Kw1ul31xdsPmN9NJ/PnO6BQWNDzYFrvSYlY6apxt3TGpZwbUrdo8c3jBvPywOCsmnxX09I/UOtPzQqnCytWikIqjQrMNvLvq2WAl6ueGiUq2DWwW/qFlVsmOXzB4w0eY/Vmq1OrSr1ptaVsXESs2MWCQON3r790yKcRG4BkXav96oOVQhT7p7lNgpufJAzlQIMWvg7Vq7oSVL1GRmfIYhvOvmwFMFOy0L2VblXYMftAqsTrrxonLNSqlAYmel5EJi8aIrO7UDs+xWP9wZGfySCe6V2VnJXI0yJTsvi5sKnjTYC7UmN6oxb1vxzApQuCPpTUHrp2TpwhIcOXkfD+2s1Cq4OtPoykOd4eqCh7OtMw86q+Bwq0QntLG4ILPQOKlDLriw81KLqTkoXesCXCgE0RuFKu/cgFmdSp4cJH+65wAqDczUPnir5WDmzgxsXCgoyTxpuBPPVhnBB43uFIy0FJQa2PjU6sSLQoN7Rm8UXLRLLrhZioYP7Bio+SX6NMhqi41FF14uqVhIjCzO+tCNi27kvzE3k/3mxsFdL0zBD9nRpSbJCUjugMVRBW/P/PKwVBJZaLSSfNDxItOxumLjza/PTsdO1qoG0eogsHGlVHJ2kB09IkqejhZoceLQ4gJ7JDFLftAoMHCQ9MtVJRUTq03lL7350FUbFYdc0+rlgk0FhSvNRCcFsnsFPyllFn8yqnOQfaZ8z4b24ko1EztmYLIlV2r4JfwFLH+48EukJpGRS00uVJO86J+fqm1KzT5048v/9LZUeCSqoMMsDmqBhcoPJXpvOhicFF1ptzT7yqaCkd2dEg0BeBv1jJTsLpXp+N8fWyYQSCwYUeEgOF0aYzaVPkXrgV3ypErBm+/8qHbQF5NWCu/+0srq/ZwZrL84zcXSCAyGg8C37+B/vnPQ+ErH5k69CxL/+NKGKLW5UcMPtV4O1J6RKhYmFhKFf5mYeVMDFQeDD80+dHjWQiEEbwYusiv/8PbbJjLTezsjUexIeGNlI/ptcfNgWANZB/8x07ly502osDxTIDUcTAqIC4demB2DSvWMDvrnF5uidra/InOgYaRQR8lEx4OdhzBEvdlVaWchIL74BB+8/mayDzKdOr11U89E6YWSqFI3SmoyFRdeao2W/8+8CZ75ZrP48YH1pOaCVSC6P9H9TQBfLQINwS8VSvxSKNOKQHCnnUjJZFQxuiP8eQAFHcHTWZ50r4PAkwRuCJr5ZHHNtwoGTxI7VyZXWJlEx+yWRZtLldjH6SBoRFzOLv9f76AnqfRIrZlI4fKv91OzUFAwcfOkzM6VlYMrvy5ptf1FdBOlD+G3ztFOnP3CRRUNTz48yyy+6tdRcqH1LGMGap+Rl4VEUusJKZ2iE3byxKqg8m82zA7gCqlQ45qNRZmOM5TaMpCoNFKzumfjYFY0Wh09q2Dyj04s0s7O5I0bI6UiYK08EDNJv/R/9kbrxIvKo0TFP0Yijd90BImFyg1yS9DKoRuFCyC4p6ak5UyOjBzEE8OgmqjeN0cCbXBWQU9PYHaFVThjnmyyP4DIREt058gXiTeDDnpWJgUOR0a1mJULDyKZkU8tBCVXRkaKoF9BSa8bE9GNGyInkqkgGGXEXXcOSu98gmYGgncyVydMiVh8fiBKz4oEGnaJqC8SkQxcNbLy1OHMop3KgYZZA6OEHDCRbx56s7IF1Zw/3YvPKW7gSk1g90WLLkquOfxQqVWdMmb/s58WZlcS4gsj+CtfBL8RDZvQHSFKm4GBiHjZTqAZe9fETsdLKwcjASHX1F74ocGaaXUwq9TVwW9Lv4hvRqJLdkeg5oe7C0Mi8PSFwaLkQkHjlxZm3/3L1aslsVFzV0tgpApkNrXOXkm6IS08mencKRApSRLmftbmLGSROWVsK7Fxoadk0ZdXB5lDBaV1ChDeDKuurJhf3nxK3NnpWDVwp3bJALQkzBNJemv0f9R+0eubSLCYlBQRBfiink4rSTvRkX+8JW0nRoWdX11Ab1aCAq0PFhVsagStb97OQ9sVh/wPlLxhLbYirWHSp3/UMVN6YVCiZaIl8KJhx2TXejKweFDAvHzBzHRaSEatz0pjwc7qWgutpV/6vyJVox/OUXmnYaHzqp438sYnq1YGHtxIHOyU7B5Yibw1MJK4+alPHuexSqJDzkS9/zKubx8KZFpwlD1L9MwkdqML+6lDnrZF6QeVot+q3bKrZvKmk/AgPvhyTVSk8Es9x5+w1BL44e5JFw7vKvzgP00usVYaNhoWdgcdbtlV0Tiz6GC3deHtShuRxjVf6tzyJjHoZSkCmz/166COlcMoEYE7sycNvB3pdTDz6azgbyqQvKpyqY2Ot3slkktNf3S05KCS5EH4rUg2msU/S1+Imyc6XuqAJ/+wsw6bUQBXSk7KiJ3UEcgkkg+1HB608qak8yT7xreiOx1UfzUcbDIrHSJpc9TNWYsXXZxV8yKQaA2wa6MiYCeVZEqPBHVGMGE6CrJ/dTWYXacMGkk6danVrcxBpiFbOtFakxajuxftXBhPb4DIbzD6deGOSYdeVK5INBZZhUuh/2gsZhY/WCh90QXYLUdLlSOBF5F/3v9iyBOBm0ZPTPTMdCzadHAlCG1kSha9XevmURN27w75qaxFmZ5AolZDYDdqOPEID58F3YNVF7+EHmo8UfLDppkdeCHpnPnBozKLnvpR6wsXP9SCZxpm9rOSJXpaRpdEvbgDI5tvf8jC7EqbWz2c6bQy+MlFT5dnIUXZhyYuFF44Ux/6q9TjqB/Xyn811wcXSnbvyiT3WPakigX9/WqoeVETWWn9pNTkTpGFwW/dyPxyBQr/IJWumZU5uHP81TZndYZVOhUo7wr88snopOSg1rMKD+x68Wnrh4YiABsNKws9G29KS1btnoJAdGDhUKfJJbMqJiqdGXJ4aKaz+Naq1R+03ly65IdDO61M5peLg3sKb0iV7asWVUySO18ItmH3hmmxn94Y1Sm4UjgL+YocPIGNNz9cdJB18iXvfjozOzKfopsWVgpFHoqMNKysEg2tC9X0OngSsCbsgxBYkXesmt1vqj9wRSJ5pNAosVE4+7SmF1r3LJ5p+HVHjQkOXOj1sGio2LlR+aAk2i5Z+WH1zmEoKbVyeHFikDT7opsyV4IfJ1VS3Rls0+AGObowbNxcO3MhcZJsVq6eQYVai5WBnVkb8oWCJ61F7ZXdNyJZqyZqfxs+ubHSU6tmC9yIlNp5YyKRko2VTZV2P1xxaOCmoIKFhlKLDoJ2Dv4hDrKiAi+PJDJZVnTkVzUHUbXsFdTJQge/Gg1Ri1oeXrnx4s3gSqUGjSeUwYdnzKJZFUGiYfW3UOmHB2oAB61krx6cGej048AAFHp7JXvS6pF/dIpeCSSXoP94a0ROiJ2CJZD5PwTZ2eFvuJBYvVBrUOHF2T8u/Evh3Sax0HJH/h+HRfTzPL/d66XEQtRIzZvEbLETdD8VYCIVpQ6url35UwX/43o2iCh5+tObJiqyOlZ2gndFkkYu+qBzJbMCkaCKQlahp9ABbmTkg0CnyEU3ZuDNryc+6IjUBJ6yGw5lDi6sXApGDmcFVzoZIS8P2l0oA4mXroyYxS0V6NcCyRkLdg8+GaANG4WTas9kQabyrItWN9QO2jjca6O1Ff0tIzecXfGCoJonlZYzEK3OK+jGIvnFoOinWgKrO1q9yb7wpYgQyYuiJnZftRPO2o8PBQ8qmF1p8Dc3SjIzVw7NHLQszqpI8ifmLMdULC6ZKFSzelPyRWLGVCR2F5Kllm93oJrkWa2TNoq/zPaowIVvt4hTj734rZ2L3wQGrRQu9Ca4oABeCo7qyCTvnJWcicCV6XSrLZJWKg8aWXwhUgg/JBcqWehYvFHrhPi8yY7qyexUPrQhiyT7qkRGFOycxJSWiYtz0A9JifKsJfKrBpidhXsSv5SUBHckCnYWH/5UUMtCQe8XICodevDSwMYXJVJQPt+12m02JdUKHEiHrw6Keiio9wFM/FKo08HO6EDJRkPJlUmLSv654aAwOvTL/0i0WBvBidGFBi30LLwRUeKgIJNYCTalMqUevF04+w3ekCNPWo/M4u4se9FOz0ztjUEJGyVM4UMG5KQ7LzpbL1/0BHoXrJr5wPDX6s5kS6V3UAIHFczYF2VetGyu6HgrnXhD79z/fsaoZEIM/p8Gl4yqHDQCd56ugE0NhTm1Apf8j0bG4CsLWQDxNGGZSFwYORzV/k0agY3Ng1ZmogftJNpAQQZ13NmJXpUpPXlHFg0THQUJcSWz/l2DDqJbpF3R55d+k0gWq1sCSZVKNkoNBNdcGEm0BEoF/aoku6BxQctLGz6TpYQ/hk1UUMekSHOSH2VKKmaiJl/ZvWikkV279sEia2PzzqgrNy8c7nlirERJ8syb3Qfo94z6azckNtFhb7RILz45GY4XfilpmTzo4UJYkhf15HPas7Sz0Ttr9F1P/OcVD57UsyEOR20UnFm/lY6G0bsids1OQc1LHWJx5vJXmVwRtRq/VBoqjb4pe9fhRrtb4Umtf1VyITnwo4KSkcoFVk3Bm5qJyosadgI1IwMbBxcbpL9CYGZgIp707zOFWWEmfFKAbC8+0XXJDRuDbpyMyG9mVmcKDh2+6X+u3blUz8Ch3t/MfnpUxkSSdi9EJu9EoGJXVKAiq0FsVEpsPM6JhIt60JUoY3odROGzFPHFr3DS3TWw6akbmcM1tSb1lndWZ2NpoHbh5CcHwZM3vlj0c+YO2d34l8FHoOPlxTUPXT1zuGCQqVSzafLmK9aoKyMlmxtKf5CV1ZFZvOsb4fOR5U3Bphu9/ikwsyLkXr3hkxeR0is9BbP8R6XembhxVucWRbJ/LGYi/R8f4mSJSSXdn9NvmS8n3/z0wcDqiTtPTVo86C1LfhI0qaF3x6hP/nOnw/88eidxkYgnc65i4ECc4lTNSqZ10EGBvWp2S6GZi7+IRF3ILC60nz0NB52Z0I2rIZJlnlReiERdz/ObkZ5Js2ud7d7338N5187sSi0vWgc9+OTlTpkJuJFtdm203ug0uSXr5VYr+K6dmQvflFQeuWmjtEk62USB3g81rrW51ZuBhPhxRQCd7MtaDvRMamixR3XsbAQvqjGtoyZ6Fmq++PRDzYmxcgNKPBm8gi7+ptDBJxvj6TXRgVeyGs4GSMfCwQX7yaCN5KRPRiCRwXeZlUSPeXqnoGTXzYsCogR/6YTyvt0rICYSd56Ujnr5n8xMdlBB6Zf+2sTnLMnA5qjkjVbyTKmSgplQqEOUBEZ2Bb65utSkf4zsPBURL7L9B05aEcL80nMgW5U3TyowHS92PpQdTmlChTsf6sCZqOCBl64Kf3SRT75dqHNWQVLi6azOP8qUgBRZ+NIdMfulTlDqzBvwtxGh8jeFNt0p9EvjVZUi4YxXKtCf2Wd/8qWbArNuLD4D2fLKqvaEFTeuvHOnp3YAej9sX7hSuCZRqsZ6sSNKBvJfWfoieVYnYR/sFjd+eZC0InceeDM7sujGyKJCmacHj5588AVq/eLgh5KHpYqR1gMXlcq86fjP0U96lbSu2UgKdJT+MET/qFNn8c2BWNTaLBj8ojHYbypb/wNmvgl+s2jHjn6TwJ2I7jW5V+CHjt1ZH38vtYdbvR1ItFps/ml0rwVzanatfrnxdlCBfXDj0PIHV5O3P3B6o53Ki0rwocGLJu6IHTvqSYHJ3FjonPTwp/5HQ2MLIqC/isxZ4doNK712zsqskQYiqzdFDj550LIR/yCqk1ovWCsDyVKDeXJnMuowIWAOZ21sdERDZmPmrZ2rIp0aRbV8YH3RkpypyRxEJT5JRp0bglqeFCzII4trAoUPClUIqfdIVuMXuCKxMvLSSKakpeXX+MnmQuZGJmvi8OGDjUBB1oOshycmBSVHfpjU0uqTjZd7si8U7FQ+P93pjzf91K4Ld4IbgkcefJDZtXPw41egU8OAycwuVanHlBaRjFx75uKJhyrfeXFo8oOKjd1vYFL/t6Mkkph9Rdp8YVZkY6D0g9XRq+7sXpW16SAyU9FTnoA7VwSyrHNxxpPddqLSW5Mn7/6fNwZqSjWqXbAo+58uZEUevtDrh4t+GHhb+vXhKwvBhc4+wwlVHbF6Sh7IEVsu1IqajtkmqPYqs7ikUUKM1DTsLpXYEBs3T+o8UqjCjlrd8aKkIuv1B9xrzmy5g74JcBYvvOqEJT/pWenI/tYnj5P8xUrJQe+oxERHYiNwIfB2oZHeb30y2Vx40Wtx8behZPVFo0Wk4UGp5i9FYNkZq7cZOb0Ecdfb+2noKfyh36xTu7O0c8rdkelvIcnuXfEvMF/6ScWqG+Jl1LjWD6VLZWZXtKAnDR0HD39oOt1hSkqnv95vT/Rbna2Zg+tJi/fAlzoSq+s/gMKbSOlDcg1YiURBdKkf1yqYkG8cgHmrpPeh97lEgQ+vqnn60Id3VtUEvxWJrvRwrcDiXqZwVGAPkmpKKomBmbcnr0RtzJRkXd2x0ZxoMkUVPIDMwSRR0mljN0KzoGfHGCnR0p02JqsSycPfqXBlpiBSMVPTYv3ogr37nyqhBvHpQC1z0VtvLWRw8kLyRQX5hCmqotJOcO1IwQc/NG790OHsloG3kL3y1s2lF818aHAmaMTsSn6xyRBBie68cbtG/OjjjxuXmIjeVBhF9DcLFDypOU5PkI3DN0askpbZu5Ib7T5U0bL44INf3fjmzsYCXMEvsipv3PRyK4hknh60+VDhgYciV49/a30elnZbtZNu/FK41MgFCI6aqFxoI3pX4+2PZWnkwEHS7qyBgvVsw+sg0rDT8AygpMH/mM/1Rnrqh8Dk1QcbDx9u9YFpgEWZB8mB1rsv3jy6RNyUdFHlk9d30GnjqpIMjiQdqpjBk6Gi48msqE+3GniCtj+V5qqRFkiSMle+VKn4a/+Wvmlw0tk4a1gp2dnIml144pfkUQUHYnZg5I31YqbyQU9ip9FCr+iG7OSayUfQFbmUHcic7R7rwqZKi6FFPPihVCByx76z602tq146hMSVyM5MpKED/6P1YLg5+9BCJDu4dKtSBZ0DlRc2vrRQyi4sF7SGzTL6IHjlk4PeZubiHdxq8q7kwyb9LQfqXFCe+A99/B9RiL9LLzBT0CmqZKN1wQ8nI+9wx8ST6bTHr3rx1I3DlTOi9EzgzcDIpkK1oeXh/Xz7OxOJmAt3Sv+wodMB1GE49OUvjRLfEpWzrq7YeUiYbMhOBG60NF4dqCUdHNqMBp6M7v52hB0quPNUJbO45+IrrSoSUVDprcxKQamGnVbCPAncePLPorGUedIS+FV278ZPVu166ErFXXtADlwQv2QlbS6pqLk723xirpy02E/k1RuFWsPsEbN609Wl4awy9vp24KaCzk/XdPqh9FNPXfSfZ68s+iFr0AcTgaBKQafpOv+FpyoGjYo+eXG7f1zROGiSOBhpqbmw+uqGwrVrDmrgRcZ+c1fhDfvQjbcq2wNZCwMIZa5c/roOk80gBmDj6k0vKnc81GOmkwKoX0oSrWfdGb0AnbKtjheHG+GgDF4oFb2r52WpYKP0RQ96Mtm1ZgeCImZ0rYqHz+J8ZCbodA0GVkZfdZz0FyKl0cs9D/XOKr1ilax0LDS8iK5VM9k6XGn1pxZX+vGNUTUzNTu7W1plMqMThW4sNH6qI9HwE1iZXTNp4YNBjxNQ6It6WiaudIi3Cr6J+o9KNUk1kcxV2QMTLYt6iVoV5p8yne8cerhgZfWqCauhtD15oODNlULi4KVJ+HDwYHmh0EbDD8tZm9CPrVklI6UDtRrmUyz3OSpNrAQdNCRf9aDUygcjWE50f2bcxsrouyoqL2RLZnOFqcTgNy0ti3QW1GQaWyX4VHjufFHQe9dG7Vr2zMJV54P04sNPuj+o4c0LM7XOjtdKweZWKxVPDwSdrfDCqCCQEL/+1K9R44WBRdktLz50YL/pOFfnDd4oeQnwByul1r/a9KyNnooXPXJgRXrzyWSUqKh4nfuSEJVhVKLkvGgd7k6+38qbw4GOpOxI0mZ5ocG6cfhqIWH5rZmJQgUBs4NLTxp0Lq0Z2ChAYCC54fdvfdObTvuZCXfhSecqhgcP4M2HbOnCoZ6rKoIym9E/ZX356YFRQaU+EBctNHrQe8P6PUEvHhmc+NWZQBFfPtSR/faXD0dWv9lZWAU3d5wtF7PJHUHNn+O3AbN73ro6kVUaTWcik8pPDUR+KYCWAjkRNNOyU5KxS/1yYWci0p1r+lwz/m3369lY3Cr6pWA0MLpm4sabXr9uVLpg17mZqEbCjUZH1ayGQiMiUFEzs5H5x3mfHImIzpGnYPCmjYt3TKORlcYlM0kffigh2hMFzYVcKHol07nUrwdVPpgEi6BhoaaixZS8dDcyJQETvdAqsrD9WSgbaPNpctTaThyDZwUKDqJKZg63Cn4gl9qYHRXca3XWRlDBCcusKLhrpMdAr5fNSqvCH5rPfTLO1Mo83Gq2JV/0IOoEpk0695gVEhPZkVqFd108KnJhd81THckLszyoJFM48VIEBr5dy1x5WhKlz0e6claidGBU76wfRE82WOf/KQ4kBb8FF+DJQOLpWr3NtyIdmfDnz724kXnx4Y1GX+6p9XZQcq8Z+5D+1j01mJ0Su2RTIpC9nP0TbX/U4OCdoLOdjOCOvSgQHJHGc+nX/9X7nallFnAIqplYvUq6GAaLDwIbiw811MyUzIwe9abwW99KfBP49OBEyaaCg5UDaxIk5OyF3Q0jEx8MZD3Odp9Lgjcisz8pbUqiRp2lrVPPLfSm4srgm0ouzLzITryJwNvjGanUxS07AxsXfplUyh548knBhY1JM5mJUYmC7INIodKm0qd2L66561MUzuo5IWj7H1S/1OZD9qCVw73mc+uYT9ze6FarGxW8aR3+gPloA+/q/ZQInAzK6ESlTHA4g/aqDIFNu1FFYuDblRrPEoOTfoF//J5ntrY/Ltwm0TBadDw1EICXpZNoXRK9a6Vnw4w01OxeuSl5VaL2IbnTxptIQcWb85b7DsCAPZ/Hgg5gZ2FW7YOZgk0jdsM3FYnFI0E7LTgROPRFZuHJSuekCnPl4uCs2QuRRgV4lICdkqcqRmaiDrds7FxZfDrUvxzciX75RmfUctVDs+a/7zGr/Mv2rPxQqnejBGx8c9B6cW3TsJzyqQ6eyt486kyhFrQcronc/wbyJPeaGbzqxGpHVptWlSNftMoUzO4UvXFQULGp4IVdandDK/FzIlTPI5HgilojdqXNF03edWNlpwP/6krgzeYrgac68l8mIThrdWZQoueb7JIrI5tKTtbNm0hg900PoKZAXrRzY2Rxr90HJ5wh6gnuVBOc2Jj+0q4z4VzjKTEwelEZNFk+B8fZJQWV0EHQGVcofXig4KVFNa1+VfP0QKvEhzqtTB74Ty+NvL25865Js7tT3eGXXRf+x+Zs8S2TSET+UyaqoHRWZld0cSrPvMnOlPynQlmdGoJ7dz64uTzbRMCFCpjPjwKBhppO59lVM3LzXcmzD/0itSqJrPReSQ7aqA2HbhAoVCtQAncFZhbuyImdTjti0IsHDYFRM/94ISrbxV+hedHCFxs3BiWyLmdaRE8N3tRQ8eROTcmLwh3ZwRsLE2dhGr/132nBq9Wu0pvMTra9MZ3zAD/a+J9W+EuXJH4dkTYXFGxU/NocJC7adEK6GnWU/KfzuZ4o/KWeippAwRt79OW8yJbsvgh+PWjxwU2ZzY0OSq/sBPW8HVTxpOLcGFl5UqA4V9hw48C8ufnQ7kFv5KzdtS5eNFN6EW51ujqf/PhO0ovaSSZwwv0PGqqzCWB0QpJm4ODiAjT91bX95wcep3OtYKvh6TsPPnkp0/MgGF29nmRzX/Si95OKRZ/+5qbMgxBo6KhBgSc3VT5OeDE9ByUPbSpUGLJ2DvdkN7QY/n63RT6x6hv40OSeB5sPNX8YMzu705ULpTei5WzxRXBwRU1F4dri4pvhzfWPIBncswE7Bbte2mi1Uzuf8QoKBnpWahbhNyW7rvyoJrDzSc+Nt3Tus9NBDxokVbx0Z/JGZcmdlr8VOZmOlV39H4C81C/QOqATqu4vrIL7n4wdPaonWRzsMjj97XU7r8mzOxKJCan3wsE/vW1aPYEPZ2VPsoM6ni4FnVcCi0SmZ/KVQzVvCgdtdCQvSlxPzKYbvd3q7ztwdWBR5aCHKzWOWsk0fLk5qTUqvAveXH3oPEFq70EzPU/uNodeLNot7gTQ6pLSHUkTmcVv9USSJycHCv+oIhJ1RmpLCt2UOdSq8EuBoEUrE4M+ML3Q6vDHJO+dtPqpFnPj7Vby5lmddjVu3PjFoKQ3bwZmbbS82VX+cUQqNn0563AJiMKjvlUyK3FDfrESqHn6P1VA9WfuBsSm3bujYVYZiNiVnxzqXcrcebFQMFGrp+VLFZ2fSB3iw6JS1P+Y6al4+G1rVK2G6m939cisf3+W9kDkzdto8odFZNDhiHWWYe3LWY71hc+/IPuuiaje/CHyE4nev3/NoRcVd16YqwJopLCodaXlyc7hh1pF2SWm5edvA81Dv344kN25VKH/qeLw/v8Af656ah+ayvIAAAAASUVORK5CYII=);--k-gold:#d6a84f;--k-ochre:#b84d2c;--k-bone:#ecdfc4;--k-mist:#86a3b4;--k-ink:#0c0b0d;--k-disp:'Oswald','Arial Narrow',sans-serif;--k-body:Georgia,'Times New Roman',serif}\n.k-stage{flex:1;min-height:0;container-type:size;display:grid;place-items:center}\n.k-slab{position:relative;border-radius:5px;background:var(--k-grain),radial-gradient(120% 90% at 30% 8%,#37343d 0,#25232b 46%,#18171c 100%);background-size:128px,auto;box-shadow:inset 0 0 0 1px rgba(236,223,196,.09),inset 0 2px 0 rgba(255,255,255,.05),inset 0 -24px 44px rgba(0,0,0,.45),0 14px 30px rgba(0,0,0,.5);overflow:hidden}\n.k-stage>.k-slab{width:100%;width:min(100cqw,calc(100cqh*600/760));aspect-ratio:600/760}\n.k-slab>svg.k-art{position:absolute;inset:0;width:100%;height:100%}\n.k-art{filter:drop-shadow(1.3px 1.7px 0 rgba(0,0,0,.7)) drop-shadow(-.6px -.7px 0 rgba(255,236,190,.1))}\n.k-cv{fill:none;stroke:var(--k-gold);stroke-width:3.2;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1;stroke-dashoffset:0}\n.k-cv.o,.k-cv.so{stroke:var(--k-ochre)}.k-cv.b,.k-cv.sb{stroke:var(--k-bone)}.k-cv.b{opacity:.82}.k-cv.m,.k-cv.sm{stroke:var(--k-mist)}.k-cv.k,.k-cv.sd{stroke:var(--k-ink)}.k-cv.sg{stroke:var(--k-gold)}.k-cv.kline{stroke:var(--k-bone);opacity:.26}\n.k-fl{stroke:none;opacity:.93}.k-fl.fo{fill:var(--k-ochre)}.k-fl.fm{fill:var(--k-mist)}.k-fl.fb{fill:var(--k-bone)}.k-fl.fg{fill:var(--k-gold)}.k-fl.fs{fill:#4b4743}.k-fl.fd{fill:var(--k-ink)}.k-fl.kdim{opacity:.16}\n.k-tag{font:600 22px var(--k-disp);letter-spacing:.16em;fill:var(--k-bone);opacity:.85}\n.k-tag.tt{fill:var(--k-gold);opacity:1;font-size:20px}\n.k-shade .k-cv{stroke:var(--k-mist);opacity:.75}\n.k-truth{display:none}.k-caught .k-truth,.k-shown .k-truth{display:inline}\n.k-carving .k-cv{animation:k-carve .85s cubic-bezier(.3,.6,.3,1) backwards;animation-delay:calc(min(var(--i),46)*52ms)}\n.k-carving .k-fl,.k-carving .k-tag{animation:k-paint .7s ease backwards;animation-delay:calc(min(var(--i),46)*52ms + .3s)}\n.k-caught .k-truth .k-cv{animation:k-carve .7s ease backwards}.k-caught .k-truth .k-tag{animation:k-paint .6s .3s ease backwards}\n@keyframes k-carve{from{stroke-dashoffset:1}}\n@keyframes k-paint{from{opacity:0}}\n.k-says{flex:none;min-height:104px;padding:14px 2px 0;display:flex;flex-direction:column;gap:6px;font-family:var(--k-body);color:var(--k-bone)}\n.k-says .k-who{font:500 12px var(--k-disp);letter-spacing:.24em;text-transform:uppercase;color:var(--k-mist)}\n.k-says p{margin:0;font-size:18px;line-height:1.38;text-wrap:pretty;animation:k-paint .35s ease backwards}\n.k-says p.k-struck{text-decoration:line-through;text-decoration-color:var(--k-ochre);text-decoration-thickness:2px;opacity:.55;font-size:16px}\n.k-says p.k-note{font:500 13px var(--k-disp);letter-spacing:.14em;text-transform:uppercase;color:var(--k-gold)}\n.k-tally{font:500 13px var(--k-disp);letter-spacing:.12em;text-transform:uppercase;color:var(--k-bone);opacity:.7;white-space:nowrap}\n.k-stamp{position:absolute;left:50%;top:14px;transform:translateX(-50%) rotate(-3deg);padding:4px 12px;border:2px solid var(--k-ochre);border-radius:3px;color:#ffb199;background:rgba(20,19,23,.72);font:600 15px var(--k-disp);letter-spacing:.2em;text-transform:uppercase}\n.k-caught .k-stamp{animation:k-stamp .4s cubic-bezier(.2,1.6,.4,1) backwards}\n@keyframes k-stamp{from{opacity:0;transform:translateX(-50%) rotate(-3deg) scale(1.7)}}\n/* The garden */\n.k-garden{flex:1;min-height:0;display:flex;flex-direction:column;gap:8px;font-family:var(--k-body);color:var(--k-bone)}\n.k-gbar{height:6px;border-radius:3px;background:rgba(236,223,196,.12);overflow:hidden;flex:none}\n.k-gbar i{display:block;height:100%;width:100%;background:var(--k-gold);transform-origin:0 50%}\n.k-gbar.late i{background:#ff8a6a}\n.k-gline{margin:0;min-height:2.9em;font-size:17px;line-height:1.38;flex:none}\n.k-gline b{display:block;font:500 12px var(--k-disp);letter-spacing:.24em;text-transform:uppercase;color:var(--k-mist)}\n.k-plot{position:relative}\n.k-plot>svg.k-art{opacity:.9}\n.k-beast{position:absolute;width:23%;aspect-ratio:1;margin:-11.5% 0 0 -11.5%;padding:0;border:0;background:none;cursor:pointer;touch-action:manipulation;transition:left .7s cubic-bezier(.4,0,.2,1),top .7s cubic-bezier(.4,0,.2,1);border-radius:50%}\n.k-beast svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(1.2px 1.6px 0 rgba(0,0,0,.7))}\n.k-beast .k-is{animation:k-bob 2.6s ease-in-out infinite;animation-delay:var(--d,0s)}\n.k-beast .k-under{display:none}\n.k-beast.k-slip .k-is{display:none}.k-beast.k-slip .k-under{display:block}\n.k-beast.k-glint .k-is{filter:brightness(1.5) drop-shadow(0 0 5px rgba(214,168,79,.9))}\n.k-beast.k-no{animation:k-nope .4s ease}\n.k-beast.k-found .k-is{display:none}.k-beast.k-found .k-under{display:block;animation:k-pop .5s cubic-bezier(.2,1.6,.4,1)}\n.k-beast.k-gone{opacity:.25;transition:opacity .4s,left .7s,top .7s}\n@keyframes k-bob{50%{transform:translateY(-3%)}}\n@keyframes k-nope{25%{transform:translateX(-7%)}75%{transform:translateX(7%)}}\n@keyframes k-pop{from{transform:scale(.4)}}\n.k-ghint{margin:0;flex:none;font:500 13px var(--k-disp);letter-spacing:.12em;text-transform:uppercase;opacity:.7;text-align:center;padding-bottom:12px;min-height:2.6em}\n\n/* The talking games: a line, and answers to tap */\n.k-flyte .k-stage{min-height:90px}\n.k-pips{display:flex;gap:8px;justify-content:center;list-style:none;margin:0;padding:0;flex:none}\n.k-pips li{width:26px;height:6px;border-radius:3px;background:rgba(236,223,196,.16)}\n.k-pips li.k-right{background:var(--k-gold)}.k-pips li.k-wrong{background:var(--k-ochre)}\n.k-answers{display:flex;flex-direction:column;gap:8px;flex:none}\n.k-answer{min-height:48px;padding:10px 14px;border:1px solid rgba(236,223,196,.22);border-radius:4px;background:rgba(236,223,196,.05);color:var(--k-bone);font:16px/1.3 var(--k-body);text-align:left;cursor:pointer;touch-action:manipulation}\n.k-answer:disabled{opacity:.5;cursor:default}\n.k-answer.k-right{opacity:1;border-color:var(--k-gold);background:rgba(214,168,79,.18)}\n.k-answer.k-wrong{opacity:1;border-color:var(--k-ochre);background:rgba(184,77,44,.2)}\n.k-answer.k-was{opacity:.85;border-color:var(--k-gold);border-style:dashed}\n/* The hammer */\n.k-gbar.k-lift i{transform:scaleX(0)}\n.k-pad{touch-action:none;cursor:grab;user-select:none;-webkit-user-select:none}\n.k-pad svg{transition:transform .2s linear}\n.k-pad.k-let svg{transition:transform .5s cubic-bezier(.5,0,.8,.4);transform:none!important}\n.k-ring{position:absolute;aspect-ratio:1;border-radius:50%;border:3px solid rgba(236,223,196,.55);transform:translate(-50%,-50%);pointer-events:none;box-shadow:0 0 0 2px rgba(0,0,0,.4)}\n.k-ring.k-on{border-color:var(--k-gold);box-shadow:0 0 18px rgba(214,168,79,.7),0 0 0 2px rgba(0,0,0,.4)}\n/* What only matters inside CLASH: how Ragnarok's scenes and minigames sit in its pages. */\n.comic.rk-legend .k-stage{margin:2px 14px 4px}\n.comic.rk-legend .k-says{width:100%;max-width:660px;margin:0 auto;padding:12px 18px 0}\n.comic.rk-legend footer #lg-lie:disabled{opacity:.4}\n.comic.rk-legend .k-tally{float:right;letter-spacing:.12em}\n.toy.rk .k-garden{padding:0 14px 14px}\n/* Loki tells it: his words are cut into slate, and everybody else gets a bubble with their name on it */\n.loki .line:not(.finale):not(.said),.loki .say2:not(.said){border:1px solid #d6a84f4d;border-left:4px solid #86a3b4;border-radius:2px;background:#17161bf5;color:#efe4cc;box-shadow:0 5px 18px #000b;font:17px/1.42 var(--read);text-wrap:pretty}\n.loki .line:not(.said):not(.finale){max-width:min(88%,31ch);padding:9px 13px 10px}\n.loki .say2:not(.said){padding:9px 13px 10px}\n.loki .line:not(.said) b:not(.by),.loki .say2:not(.said) b:not(.by){padding:0;background:none;color:#e9bd62;white-space:normal}\n.loki .line.said{padding:8px 12px 10px;border:2px solid #1b1210;border-radius:16px;background:#f6ecd8;color:#1b1210;font:17px/1.36 var(--read)}\n.loki .say2.said p{background:#f6ecd8;font:17px/1.36 var(--read)}\n.loki .sub:not(.said){color:#efe4cc}\n/* His whole-page pictures keep who they're about lower down, so the dark starts lower too */\n.loki .pg-film .pic::after{background:linear-gradient(#0000 54%,#0009 71%,#000d 85%,#000)}\n/* Three things said on one whole-page picture: the middle one goes in the middle */\n.loki .pg-one .panel:has(.line:nth-of-type(3)) .line:nth-of-type(2){inset:46% auto auto 50%;translate:-50% 0;width:max-content}\n/* The cards on their own */\n.rk-stage{flex-flow:column!important}\n.rk-stage header strong{flex:1;font:500 17px/1.2 var(--disp);color:var(--dim)}\n.rk-stage .field{padding-bottom:0}\n.rk-stage .unit{cursor:default}\n.rk-stage .unit .face{padding-bottom:0}\n.rk-stage .unit b{bottom:0;padding-bottom:7px}\n.rk-stage footer,.rk-tap footer{display:flex;width:100%;max-width:660px;margin:0 auto;padding:8px 12px calc(10px + env(safe-area-inset-bottom,0px))}\n.rk-stage footer .go,.rk-tap footer .go{flex:1}\n.k-cap{width:calc(100% - 24px);max-width:640px;min-height:104px;margin:0 auto;padding:11px 15px 12px;border:1px solid #d6a84f4d;border-left:4px solid #86a3b4;border-radius:2px;background:#17161bf5;color:#efe4cc;box-shadow:0 5px 18px #000b}\n.k-cap:not(:has(p)){visibility:hidden}\n.k-cap p{margin:0;font:18px/1.4 var(--read);text-wrap:pretty}\n.k-cap .k-who{display:block;margin-bottom:3px;font:500 12px var(--k-disp);letter-spacing:.24em;text-transform:uppercase;color:var(--k-mist)}\n.k-burst{position:absolute;z-index:4;width:230px;height:230px;margin:-115px 0 0 -115px;pointer-events:none;background:radial-gradient(circle,#fff 0 12%,#ffe29a 13% 30%,#ff9a3c88 31% 46%,#0000 60%);animation:k-burst .55s ease-out forwards}\n@keyframes k-burst{from{transform:scale(.2);opacity:1}to{transform:scale(1.7);opacity:0}}\n/* One moment */\n.rk-tap .k-moment{position:relative;flex:1;min-height:0;overflow:hidden;container-type:size}\n.k-pic{position:absolute;left:50%;top:50%;width:max(100cqw,100cqh*1000/1640);aspect-ratio:1000/1640;translate:-50% -50%}\n.k-moment img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:k-lean 7s ease-out both}\n@keyframes k-lean{from{scale:1}to{scale:1.28}}\n.k-hit .k-moment img{animation:k-jolt .5s cubic-bezier(.2,1.4,.4,1) both}\n@keyframes k-jolt{0%{scale:1.3;filter:brightness(2.4)}30%{translate:-12px 6px}55%{translate:9px -5px}100%{scale:1.06}}\n.k-moment .k-cap{position:absolute;left:12px;right:12px;bottom:4px;width:auto;margin:0 auto;min-height:0}\n.k-target{position:absolute;width:120px;height:120px;min-height:0;margin:-60px 0 0 -60px;padding:0;border:0;border-radius:50%;background:none;cursor:pointer;touch-action:manipulation}\n.k-target::after{content:\"\";position:absolute;inset:-60vmax}\n.k-target i{position:absolute;inset:14px;border:3px solid #ffe29a;border-radius:50%;box-shadow:0 0 0 2px #0008,0 0 22px #ffe29a88}\n.k-target .k-close{border-color:#fff;animation:k-close 1.5s linear infinite}\n@keyframes k-close{from{scale:3.4;opacity:0}30%{opacity:1}72%{scale:1}100%{scale:.45;opacity:.1}}\n.k-word{position:absolute;left:0;right:0;top:12%;text-align:center;font:700 min(24vw,120px)/1 var(--disp);color:#ffe29a;-webkit-text-stroke:3px #1b1210;paint-order:stroke;text-shadow:5px 6px 0 #1b1210;transform:rotate(-6deg);animation:k-slam .45s cubic-bezier(.2,1.6,.4,1) both;overflow-wrap:anywhere}\n@keyframes k-slam{from{scale:2.6;opacity:0}}\n.rk-tap .k-ghint{flex:1;margin:0;padding:8px 0;min-height:0;color:var(--k-gold)}\n/* The painted minigames, from chapter 2 on */\n.k-play,.k-play *{-webkit-tap-highlight-color:transparent}\n.k-play{flex:1;min-height:0;display:flex;flex-direction:column}\n.k-lawn,.k-mail,.k-out,.k-water,.k-field{position:relative;flex:1;min-height:0;width:100%;max-width:74vh;margin:0 auto;overflow:hidden;container-type:size;touch-action:none;user-select:none;-webkit-user-select:none}\n.k-back{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none}\n.k-foot{display:flex;gap:10px;align-items:center;width:100%;max-width:660px;margin:0 auto;padding:8px 12px calc(10px + env(safe-area-inset-bottom,0px))}\n.k-foot p{flex:1;margin:0;min-height:2.7em;font:16px/1.35 var(--read);color:#efe4cc;text-wrap:pretty}\n.k-foot .go{flex:none;min-width:130px}\n.k-pop{position:absolute;left:4%;right:4%;top:8%;z-index:6;margin:0;text-align:center;font:600 min(8cqw,30px)/1.15 var(--disp);color:#ffe29a;-webkit-text-stroke:4px #1b1210;paint-order:stroke;opacity:0;pointer-events:none}\n.k-pop.on{animation:k-say 2s ease both}\n@keyframes k-say{0%{opacity:0;scale:.7}12%{opacity:1;scale:1.06}20%{scale:1}80%{opacity:1}100%{opacity:0}}\n/* Fetch */\n.k-thing{position:absolute;translate:-50% -86%;pointer-events:none}\n.k-stick{position:absolute;width:9%;translate:-50% -50%;pointer-events:none;z-index:3}\n.k-pup{position:absolute;translate:-50% -84%;pointer-events:none;z-index:4}\n.k-thor{position:absolute;width:15%;translate:-50% -92%;pointer-events:none;z-index:3}\n#f-svg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.k-run{fill:#ffe29a4d;stroke:#ffe29a;stroke-width:.6;stroke-dasharray:2.4 1.8}\n.k-want{position:absolute;width:15%;aspect-ratio:1.8;translate:-50% -50%;border:3px solid #ffe29a;border-radius:50%;box-shadow:0 0 0 2px #0006,0 0 18px #ffe29aaa;animation:k-ring 1.2s ease-in-out infinite alternate;pointer-events:none}\n@keyframes k-ring{to{scale:1.18}}\n/* The quiet prayer */\n.k-quiet{position:absolute;left:50%;top:50%;translate:-50% -50%;width:min(66cqw,290px);margin:0;padding:15px 17px 20px;border-radius:2px;background:#f4e8cf;color:#33241a;font:italic 17px/1.42 var(--read);box-shadow:0 6px 18px #000a;cursor:pointer;touch-action:none;overflow:hidden;transition:scale .4s}\n.k-quiet i{position:absolute;left:0;bottom:0;width:100%;height:6px;background:#b84d2c;transform-origin:0 50%;transform:scaleX(0)}\n.k-quiet.k-hid{filter:brightness(.6)}\n.k-quiet.k-open{scale:1.16;filter:none;z-index:5}\n.k-loud{position:absolute;left:0;top:0;width:min(72cqw,320px);padding:20px 12px;border:3px solid #fff4;border-radius:4px;background:hsl(var(--h) 54% 36%);color:#fff;font:700 min(7.4cqw,29px)/1.1 var(--disp);text-align:center;text-wrap:balance;box-shadow:0 8px 24px #000b;cursor:grab;touch-action:none;will-change:transform}\n.k-hushed{opacity:.12;transition:opacity .5s}\n/* The horn and the cat */\n.k-horn{position:absolute;left:3%;right:0;top:3%}\n.k-horn img{display:block;width:100%}\n.k-horn i{position:absolute;left:8.5%;top:7%;width:4%;height:0;border:3px solid #ffe29a;border-left:0}\n.k-gulp{position:absolute;left:50%;bottom:6%;translate:-50% 0;display:grid;place-content:center;width:min(44cqw,190px);aspect-ratio:1;min-height:0;padding:0;border:7px solid #d6a84f;border-radius:50%;background:radial-gradient(circle at 40% 30%,#a8703a,#4a2c18);color:#ffeccb;font:600 23px/1.1 var(--disp);box-shadow:0 10px 30px #000a;touch-action:manipulation}\n.k-gulp b{font-size:min(17cqw,64px);line-height:1}\n.k-catbox{position:absolute;inset:0;display:grid;place-items:end center;pointer-events:none}\n.k-cat{width:100%;height:97%}\n/* Across the pond */\n.k-pad2{position:absolute;translate:-50% -50%;min-height:0;padding:0;border:0;background:none;cursor:pointer}\n.k-pad2 img{display:block;width:100%;pointer-events:none}\n.k-frog{position:absolute;width:20%;translate:-50% -74%;pointer-events:none;z-index:3}\n.k-shade{position:absolute;left:-10%;top:-6%;width:120%;height:112%;z-index:4;pointer-events:none;opacity:0;translate:0 -112%;fill:#03110e;filter:blur(7px)}\n.k-shade.k-come{animation:k-shade 1.15s ease-in forwards}\n.k-shade.k-over{opacity:.62;translate:0 0}\n@keyframes k-shade{from{opacity:.2;translate:0 -105%}to{opacity:.62;translate:0 0}}\n/* The hammer */\n.k-ham{position:absolute;width:24%;translate:-50% -50%;pointer-events:none;z-index:4}\n.k-hand{position:absolute;width:84%;translate:-66% -24%;pointer-events:none;z-index:3}\n.k-spot{position:absolute;width:24%;aspect-ratio:1.45;translate:-50% -50%;border:4px solid #ffe29a;border-radius:50%;box-shadow:0 0 0 2px #0007,0 0 20px #ffe29a99;pointer-events:none;z-index:2}\n/* Chapter 3's minigames */\n.k-way,.k-tiers,.k-room,.k-supper{position:relative;flex:1;min-height:0;width:100%;max-width:74vh;margin:0 auto;overflow:hidden;container-type:size;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n.k-off{opacity:0}\n/* The way down */\n.k-way .k-back{transform-origin:50% 40%}\n.k-dark{position:absolute;inset:0;pointer-events:none;background:radial-gradient(circle at 50% 70%,#0000 9cqh,#050409e8 44cqh,#050409 70cqh)}\n.k-two{position:absolute;left:50%;top:86%;width:min(66cqw,52cqh);transform:translate(-50%,calc(-100% + var(--bob,0cqh)));transition:translate .18s;pointer-events:none}\n.k-two img{display:block;width:100%}\n.k-two img+img{position:absolute;inset:0;opacity:1}\n.k-two img:first-child{opacity:0}\n.k-two.k-held img:first-child{opacity:1}\n.k-two.k-held img+img{opacity:0}\n.k-grip{position:absolute;left:56.5%;top:63%;width:27%;aspect-ratio:1;translate:-50% -50%;border:3px solid #ffe29a;border-radius:50%;box-shadow:0 0 0 2px #0007,0 0 24px #ffe29a99;animation:k-ring 1.1s ease-in-out infinite alternate}\n.k-held .k-grip{border-color:#ffe29a55;box-shadow:none;animation:none}\n.k-two.k-gone img+img{transition:scale 2.2s ease-in,opacity 2.2s ease-in,translate 2.2s ease-in;opacity:0;scale:.5;translate:0 -12%}\n.k-gone .k-grip{display:none}\n.k-asks{position:absolute;left:6%;right:6%;top:7%;margin:0 auto;padding:11px 16px 13px;max-width:22em;border-radius:18px;background:#f6ecd8;color:#1b1210;font:20px/1.32 var(--read);text-align:center;text-wrap:balance;box-shadow:0 6px 22px #000a}\n.k-ans{position:absolute;top:23%;width:44%;min-height:70px;padding:9px 10px;border:2px solid #d6a84f99;border-radius:4px;background:#17161be8;color:#efe4cc;font:600 18px/1.2 var(--disp);text-wrap:balance}\n.k-ans.l{left:4%}.k-ans.r{right:4%}\n.k-ans.on{border-color:#ffe29a;background:#4a3620}\n/* The wave */\n.k-seats{position:absolute;inset:7% 1% 3%;display:grid;grid-template:repeat(5,1fr)/repeat(7,1fr);pointer-events:none}\n.k-seats i{position:relative;display:block;z-index:calc(1 + var(--z));transform:translateY(calc(var(--u,0)*-34%)) scale(calc(1 + var(--u,0)*.1));transform-origin:50% 90%}\n.k-seats img{position:absolute;left:50%;bottom:-8%;width:128%;translate:-50% 0}\n.k-seats .k-up img:first-child{opacity:0}.k-seats .k-up .k-off{opacity:1}\n.k-seats .k-him{z-index:9}.k-seats .k-him img{width:136%}\n.k-seats .k-him::before{content:\"\";position:absolute;left:50%;bottom:6%;width:120%;aspect-ratio:1;translate:-50% 0;border-radius:50%;background:radial-gradient(circle,#ffe29a66,#0000 66%)}\n.k-stare{filter:brightness(1.5) saturate(1.5);transition:filter .15s}\n/* Eleven walls */\n#r-in,#s-in{position:absolute;inset:0}\n.k-where{position:absolute;left:0;right:0;top:0;margin:0;padding:12px 16px 34px;background:linear-gradient(#0b0a0dd9 40%,#0b0a0d00);color:#efe4cc;font:17px/1.36 var(--read);text-wrap:pretty}\n.k-where b{display:block;font:700 27px/1.1 var(--disp);color:#ffe29a}\n.k-item{position:absolute;left:50%;bottom:3%;translate:-50% 0;display:grid;justify-items:center;gap:2px;width:min(84cqw,340px);min-height:0;padding:0 10px 12px;border:3px solid #ffe29a;border-radius:6px;background:#17161bdd;color:#efe4cc;box-shadow:0 10px 34px #000b;touch-action:manipulation}\n.k-item img{height:min(26cqh,190px);margin-top:-9cqh;filter:drop-shadow(0 8px 14px #000b);animation:k-bob 1s ease-in-out infinite alternate}\n@keyframes k-bob{to{translate:0 -8px;rotate:3deg}}\n.k-item b{font:700 22px/1.1 var(--disp);color:#fff}\n.k-item span{font:16px/1.3 var(--read)}\n.k-item.k-taken{background:#4a3620}\n.k-smash::after{content:\"\";position:absolute;inset:0;z-index:7;background:radial-gradient(circle,#fff 0 24%,#ffd98a 46%,#6a4a2acc 78%)}\n.k-hands{flex-wrap:wrap}.k-hands p{flex:1 0 100%;min-height:1.4em}\n.k-hold{display:flex;gap:8px;width:100%}\n.k-hold span{flex:1;position:relative;min-height:58px;padding:7px 10px;border:1px solid #ecdfc433;border-radius:4px;font:600 17px/1.15 var(--disp);color:#efe4cc99}\n.k-hold b{display:block;font:14px/1.3 var(--disp);color:#86a3b4}\n.k-hold .on{border-color:#ffe29a;color:#fff;padding-right:58px}\n.k-hold img{position:absolute;right:6px;top:4px;height:50px}\n/* Don't */\n.k-supper::after{content:\"\";position:absolute;inset:0;pointer-events:none;background:#050409;opacity:calc(var(--hush,0)*.42)}\n.k-supper #s-in,.k-supper .k-pop{z-index:3}\n.k-supper.s-fed{filter:brightness(1.7) saturate(1.4)}\n#s-in>*{position:absolute;display:grid;place-content:center;justify-items:center;text-align:center;animation:s-in .35s cubic-bezier(.2,1.5,.4,1) both}\n@keyframes s-in{from{opacity:0;scale:.6}}\n.s-go{left:14%;right:14%;bottom:7%;min-height:78px;clip-path:polygon(0 0,100% 0,96% 100%,0 100%);background:#e4b04a;color:#160d08;font:700 30px var(--disp)}\n#s-in>.s-go{animation:s-in .35s both,s-beg .9s .4s ease-in-out infinite alternate}\n@keyframes s-beg{to{scale:1.07}}\n#s-in>.s-more{left:4%;right:4%;bottom:5%;min-height:118px;background:#e2583c;color:#fff;font-size:46px}\n#s-in>.s-block{bottom:12%;background:#7fb4d8}\n#s-in>.s-throw{bottom:12%;background:#e4b04a}\n.s-sign{top:13%;width:46%;min-height:104px;padding:10px;border:7px solid #7a4a2a;border-radius:3px;background:#f4e8cf;color:#2a1a10;font:700 24px/1.05 var(--disp)}\n.s-sign.l{left:3%;rotate:-5deg}.s-sign.r{right:3%;top:20%;rotate:6deg}\n.s-sign::after{content:\"\";position:absolute;left:46%;top:100%;width:9%;height:70cqh;background:#7a4a2a}\n.s-arrow{left:44%;bottom:23%;width:12%;aspect-ratio:.8;clip-path:polygon(32% 0,68% 0,68% 48%,100% 48%,50% 100%,0 48%,32% 48%);background:#fff}\n#s-in>.s-arrow{animation:s-point .5s ease-in-out infinite alternate}\n@keyframes s-point{to{translate:0 14px}}\n.s-count{left:6%;right:6%;top:15%;padding:14px;background:#b3261ee6;color:#fff;font:700 28px/1.1 var(--disp)}\n.s-box{left:9%;right:9%;top:34%;gap:9px;padding:20px 18px;border-radius:16px;background:#f7f5f0;color:#1a1a1a;font:17px/1.35 var(--read);box-shadow:0 18px 60px #000}\n.s-box b{font:700 22px var(--disp)}.s-box i{margin-top:6px;padding:11px 46px;border-radius:24px;background:#2f6fd0;color:#fff;font:700 19px var(--disp)}\n.s-coin{right:7%;bottom:8%;width:128px;height:128px;border-radius:50%;background:radial-gradient(circle at 38% 32%,#fff1b8,#e4b04a 52%,#a9741f);color:#2c1a06;font:700 17px/1.15 var(--disp);box-shadow:0 0 34px #ffd98a}\n#s-in>.s-lawn{inset:9% 7% 26%;overflow:hidden;border:4px solid #f4e8cf;border-radius:4px}\n.s-lawn img:first-child{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.s-stick{position:absolute;left:66%;top:50%;width:16%}\n.s-pup{position:absolute;left:26%;top:44%;width:38%;animation:s-wag .34s ease-in-out infinite alternate}\n@keyframes s-wag{from{rotate:-3deg}to{rotate:3deg;translate:0 -5px}}\n.s-last{left:20%;right:20%;top:44%;color:#efe4cc77;font:italic 19px var(--read)}\n@media(prefers-reduced-motion:reduce){#s-in>*,.k-item img,.s-pup{animation:none!important}}\n\n/* Chapter 4's minigames */\n.k-world,.k-hands4,.k-sea,.k-nursery,.k-queue,.k-cave4{position:relative;flex:1;min-height:0;width:100%;max-width:74vh;margin:0 auto;overflow:hidden;container-type:size;touch-action:none;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n#o-in,#l-in{position:absolute;inset:0}\n.k-black{position:absolute;inset:0;z-index:9;pointer-events:none;background:#000;opacity:0;transition:opacity 1.4s}\n.k-black.on{opacity:1}\n.k-line4{position:absolute;left:7%;right:7%;bottom:11%;z-index:6;margin:0;text-align:center;font:24px/1.42 var(--read);color:#fdf6e6;text-wrap:balance;text-shadow:0 1px 3px #000,0 0 16px #000c,0 0 34px #000a;opacity:0;pointer-events:none;transition:opacity .9s}\n.k-line4.on{opacity:1}\n.k-line4.k-hi{top:6%;bottom:auto}\n/* Everything swears */\n.k-oathed{position:absolute;translate:-50% -50%;min-height:0;padding:0;border:0;background:none;touch-action:none;-webkit-touch-callout:none}\n.k-oathed>img:first-child{display:block;width:100%;pointer-events:none;filter:drop-shadow(0 5px 7px #0008)}\n.k-oathed.k-new{animation:k-pop4 .42s cubic-bezier(.2,1.6,.4,1) both}\n@keyframes k-pop4{from{opacity:0;scale:.3}}\n.k-weed{padding:12px;margin:0;box-sizing:content-box}\n.k-xd{position:absolute;right:-12px;top:-16px;width:46px;animation:k-ring .7s ease-in-out infinite alternate}\n.k-fill{position:absolute;left:50%;top:50%;width:118%;aspect-ratio:1;translate:-50% -50%;border-radius:50%;pointer-events:none;background:conic-gradient(#ffe29a calc(var(--fill,0)*360deg),#0006 0);-webkit-mask:radial-gradient(closest-side,#0000 86%,#000 87%);mask:radial-gradient(closest-side,#0000 86%,#000 87%)}\n.k-bub{position:absolute;left:50%;bottom:calc(100% + 7px);translate:-50% 0;z-index:5;width:max-content;max-width:46cqw;padding:7px 13px 8px;border-radius:15px;background:#f6ecd8;color:#1b1210;font:18px/1.25 var(--read);text-align:center;text-wrap:balance;box-shadow:0 5px 16px #000a;pointer-events:none}\n.k-toL .k-bub{left:0;translate:-6% 0}.k-toR .k-bub{left:auto;right:0;translate:6% 0}\n.k-sworn{position:absolute;left:50%;top:52%;translate:-50% -50%;rotate:-13deg;padding:2px 9px;border:3px solid #c8342a;border-radius:4px;background:#fff4e6d9;color:#c8342a;font:700 20px/1.1 var(--disp);letter-spacing:.06em;pointer-events:none;animation:k-stamp4 .2s ease-out both}\n@keyframes k-stamp4{from{opacity:0;scale:2.2}}\n.k-did{pointer-events:none;z-index:4}\n.k-world .k-pop{top:34%}\n.k-hall .k-pop{top:62%}\n.k-off2{opacity:0;transition:opacity .5s}\n.k-fled{opacity:0;scale:.6;transition:opacity .4s,scale .4s;pointer-events:none}\n/* Good throw */\n.k-mum{position:absolute;left:50%;top:55%;width:27%;translate:-50% -100%;z-index:2;pointer-events:none}\n.k-seat4{position:absolute;left:50%;top:51.5%;width:17%;translate:-50% -100%;z-index:1;pointer-events:none}\n.k-item4{position:absolute;translate:-50% -50%;z-index:3;pointer-events:none;filter:drop-shadow(0 8px 12px #0009)}\n.k-oldhand{position:absolute;left:46%;top:84%;width:64%;z-index:4;translate:130% -34%;transition:translate 1.5s cubic-bezier(.2,.8,.3,1);pointer-events:none}\n.k-oldhand.on{translate:0 -34%}\n.k-hall .k-asks{top:4%;z-index:5}\n/* Her hand */\n.k-dim>header{opacity:.28}\n.k-hands4 .k-grip{left:calc(50% + max(.1cqw,.061cqh)*10);top:calc(50% - max(.1cqw,.061cqh)*34);width:min(58cqw,34cqh)}\n.k-grip.k-gone{opacity:0;transition:opacity .5s}\n/* Lights */\n.k-sea{cursor:pointer}\n.k-sea:focus-visible{outline:3px solid #ffe29a;outline-offset:-4px}\n.k-ship4{position:absolute;left:50%;top:51.4%;width:17%;translate:-50% -88%;filter:brightness(.45);transition:filter 3.4s;pointer-events:none}\n.k-ship4.on{filter:brightness(1.7) sepia(.5) drop-shadow(0 0 7cqw #ffa040)}\n.k-light4{position:absolute;left:-8cqw;top:-8cqw;width:16cqw;pointer-events:none;animation:k-out4 var(--d) cubic-bezier(.12,.62,.4,1) both;transition:transform var(--up) ease-in var(--w)}\n.k-light4 img{display:block;width:100%}\n.k-light4 .k-wet{position:absolute;left:0;top:62%;transform:scaleY(-1.5);opacity:.3;filter:blur(3px)}\n@keyframes k-out4{from{translate:var(--x) 80cqh;scale:.9;opacity:0}8%{opacity:1}to{translate:var(--to) var(--far);scale:.2;opacity:1}}\n.k-rise4 .k-light4{transform:translate(calc(var(--dx)*5),-290cqh)}\n.k-rise4 .k-wet{opacity:0;transition:opacity 1.5s}\n/* Two cradles */\n.k-crib{position:absolute;bottom:5%;width:47%;min-height:0;padding:0;border:0;background:none;touch-action:manipulation;-webkit-touch-callout:none}\n#c-0{left:2%}#c-1{right:2%}\n.k-rocks{display:block;position:relative;transform-origin:50% 100%}\n.k-cribi{position:relative;z-index:2;display:block;width:100%;pointer-events:none}\n.k-bab{position:absolute;left:11%;width:78%;bottom:58%;z-index:1;pointer-events:none;transition:opacity 1.6s;filter:brightness(calc(1 + var(--ice,0)*.12)) saturate(calc(1 + var(--ice,0)*.3))}\n.k-wah{position:absolute;left:50%;bottom:calc(100% + 26%);translate:-50% 0;z-index:4;padding:5px 12px 7px;border-radius:14px;background:#f6ecd8;color:#8a2418;font:700 23px/1 var(--disp);letter-spacing:.05em;animation:k-ring .32s ease-in-out infinite alternate;pointer-events:none}\n.k-darkman{position:absolute;right:-62%;bottom:0;height:84%;z-index:3;opacity:0;pointer-events:none;transition:right 2.4s ease-in-out,opacity 1.6s}\n.k-darkman.on{right:-14%;opacity:.95}\n/* Everybody he ever hit */\n.k-dead{position:absolute;left:50%;bottom:-1%;height:68%;max-width:none;translate:-50% 0;pointer-events:none;transition:filter .5s;filter:drop-shadow(0 0 18px #9fc0cc55)}\n.k-dead.k-shape{filter:brightness(0) drop-shadow(0 0 12px #9fc0cc88)}\nfooter.k-foot.k-pick4{display:block}\nfooter.k-pick4 p{min-height:1.4em;margin-bottom:8px}\n#n-in{display:grid;grid-template-columns:1fr 1fr;gap:9px;min-height:121px;align-content:start}\n#n-in .go{grid-column:1/-1}\n.k-name4{min-height:56px;border:2px solid #d6a84f99;border-radius:4px;background:#17161b;color:#efe4cc;font:600 20px/1.15 var(--disp)}\n.k-name4:nth-child(3):last-child{grid-column:1/-1}\n.k-name4.k-right{border-color:#ffe29a;background:#4a3620;opacity:1}\n/* From the top */\n.k-rain{position:absolute;inset:-20% -10%;z-index:3;pointer-events:none;background:repeating-linear-gradient(101deg,#0000 0 21px,#cfe0f044 21px 22.4px,#0000 22.4px 47px),repeating-linear-gradient(99deg,#0000 0 33px,#cfe0f02e 33px 34.4px,#0000 34.4px 71px);background-size:100% 340px;animation:k-rain4 .5s linear infinite;-webkit-mask:repeating-linear-gradient(171deg,#000 0 38px,#0003 60px 84px);mask:repeating-linear-gradient(171deg,#000 0 38px,#0003 60px 84px)}\n@keyframes k-rain4{to{background-position:-58px 340px,-46px 340px}}\n.k-wept>img:first-child{filter:brightness(.82) saturate(.8) drop-shadow(0 5px 7px #0008)}\n.k-drop{position:absolute;left:44%;top:46%;width:11px;height:16px;border-radius:50% 50% 50% 50%/64% 64% 36% 36%;background:#a8d8ff;box-shadow:0 0 5px #fff9;animation:k-fall4 1.7s ease-in infinite}\n.k-drop:nth-of-type(2){left:56%;animation-delay:.5s}.k-drop:nth-of-type(3){left:50%;animation-delay:1.05s}\n@keyframes k-fall4{0%{opacity:0;translate:0 0;scale:.4}18%{opacity:1;scale:1}100%{opacity:0;translate:0 9cqh}}\n.k-mirror4 .k-rain{display:none}\n.k-me4{position:absolute;inset:0;width:100%;min-height:0;padding:0;border:0;background:none}\n.k-me4:focus-visible{outline:3px solid #ffe29a;outline-offset:-6px}\n.k-tear4{--u:max(.1cqw,.061cqh);position:absolute;left:calc(50% - var(--u)*78);top:calc(50% - var(--u)*62);width:calc(var(--u)*36*var(--n,.6));height:calc(var(--u)*56*var(--n,.6));border-radius:50% 50% 50% 50%/66% 66% 34% 34%;opacity:0;translate:-50% 0}\n.k-tear4.k-grow{background:radial-gradient(circle at 36% 64%,#fff 0 12%,#a8d8ff 34%,#6fb4e8);animation:k-well 2.2s ease-out both}\n@keyframes k-well{0%{opacity:0;scale:.1;transform-origin:50% 0}30%{opacity:.8}100%{opacity:1;scale:1}}\n.k-tear4.k-ice4{opacity:1;border-radius:6px 6px 50% 50%/10% 10% 88% 88%;background:linear-gradient(104deg,#fff 0 24%,#cfeaff 26% 54%,#eef9ff 56% 70%,#a8cfe8 72%);box-shadow:0 0 12px #dff2ffcc}\n/* In a cave */\n.k-beg{position:absolute;left:50%;top:61%;width:min(38cqw,30cqh);translate:-50% -100%;pointer-events:none}\n.k-face4{position:absolute;left:50%;bottom:-7%;width:min(78cqw,52cqh);translate:-50% 0;min-height:0;padding:0;border:0;background:none;touch-action:none;-webkit-touch-callout:none}\n.k-face4 img{display:block;width:100%;pointer-events:none}\n.k-face4 .k-old4{position:absolute;inset:0;opacity:0;translate:9% 17%;rotate:11deg;transition:opacity .2s,translate .2s,rotate .2s}\n.k-face4.k-on4 .k-old4{opacity:1;translate:0 0;rotate:0deg}\n.k-ring4{position:absolute;left:22%;right:22%;bottom:16%;height:9px;border-radius:5px;background:#0009;overflow:hidden}\n.k-ring4::after{content:\"\";position:absolute;inset:0;background:#ffe29a;transform-origin:0 50%;transform:scaleX(var(--s,0))}\n.k-tired .k-ring4::after{background:#e8604a}\n.k-tired.k-on4 .k-old4{animation:k-shiver .11s linear infinite alternate}\n@keyframes k-shiver{from{translate:-1px 0}to{translate:2px 1px}}\n@media(prefers-reduced-motion:reduce){.k-oathed.k-new,.k-xd,.k-wah,.k-rain,.k-drop,.k-sworn,.k-tired.k-on4 .k-old4{animation:none!important}.k-light4{animation-duration:.01s;transition-duration:1s}}\n/* Chapter 5 */\n.go.k-late{opacity:0;pointer-events:none;animation:k-late5 1.2s 4.6s forwards}\n@keyframes k-late5{to{opacity:1;pointer-events:auto}}\n.k-over5{--u:max(.1cqw,.06098cqh);position:absolute;left:50%;top:50%;width:calc(var(--u)*1000);height:calc(var(--u)*1640);translate:-50% -50%}\n.k-over5>*{position:absolute}\n.k-over5 img{pointer-events:none}\n/* Your end */\n.k-loki5,.k-thor5{position:absolute;bottom:15%;height:56cqh;left:21%;translate:-50% 0;transform-origin:50% 100%;pointer-events:none}\n.k-thor5{height:59cqh;left:81%}\n.k-beam5{position:absolute;right:-3%;width:106%;margin-top:-13cqw;transform-origin:100% 88%;pointer-events:none}\n.k-beam5>img{display:block;width:100%;filter:drop-shadow(0 9px 12px #0009)}\n#b-lumps{position:absolute;inset:0}\n.k-lump5{position:absolute;width:12%;animation:k-drop5 .34s ease-in both}\n@keyframes k-drop5{from{translate:0 -40cqh}}\n.k-kid5{position:absolute;left:0;bottom:12%;height:18cqh;scale:-1 1;pointer-events:none;animation:k-run5b 3.2s linear both}\n.k-goose5{height:13cqh;animation-duration:8s}\n@keyframes k-run5b{from{translate:66cqw 0;opacity:0}8%{opacity:1}92%{opacity:1}to{translate:4cqw -5cqh;opacity:0}}\n/* Slowly */\n#s-box .k-over5{scale:.88;transform-origin:50% 66.5%}.k-fen5{left:4%;top:33.1%;width:92%;transition:opacity .4s}\n.k-wag5{animation:k-wag .22s ease-in-out infinite alternate;transform-origin:50% 100%}\n@keyframes k-wag{from{rotate:-.7deg}to{rotate:.7deg}}\n.k-run5{animation:k-gone5 3.1s ease-in both}\n.k-back5{animation:k-comes5 2.6s ease-out both}\n@keyframes k-gone5{35%{translate:-9cqw -7cqh;scale:.86}to{translate:-41cqw 4.6cqh;scale:.11}}\n@keyframes k-comes5{from{translate:-41cqw 4.6cqh;scale:-.11 .11}70%{translate:-9cqw -6cqh;scale:-.86 .86}to{translate:0 0;scale:-1 1}}\n.k-ropes5{inset:0;width:100%;height:100%;pointer-events:none;filter:drop-shadow(0 4px 3px #0009)}\n.k-ropes5 path{fill:none;stroke:color-mix(in srgb,#efe6c8,#ff4a2a calc(var(--hot,0)*100%));stroke-width:16;stroke-linecap:round;stroke-dasharray:26 5;transition:opacity 1s,translate 1s}\n.k-ropes5 .k-tight5{stroke:#ff4a2a;stroke-width:21}\n.k-ropes5 .k-loose5{opacity:0;translate:0 90px}\n.k-kn5{width:15%;translate:-50% -50%;pointer-events:none}\n.k-kn5 img{display:block;width:100%;filter:drop-shadow(0 5px 5px #000a)}\n.k-kn5::after{content:\"\";position:absolute;inset:-26%;border:3px solid #ffe29a;border-radius:50%;box-shadow:0 0 0 2px #0007,0 0 20px #ffe29a88;animation:k-ring 1.1s ease-in-out infinite alternate}\n.k-od5{position:absolute;width:24%;translate:-50% -100%;opacity:0;pointer-events:none}\n.k-stk5{position:absolute;width:34%;translate:-50% -50%;opacity:0;pointer-events:none;filter:drop-shadow(0 5px 6px #0009)}\n.k-stk5.k-given5{left:46%;top:77%}\n.k-oldh5{position:absolute;right:-5%;bottom:-6%;width:min(70cqw,48cqh);translate:70% 50%;opacity:0;pointer-events:none;transition:translate .9s cubic-bezier(.2,.8,.3,1),opacity .4s}\n.k-oldh5.on{translate:0 0;opacity:1}\n/* Birthdays */\n.k-over5>.k-col5{top:44%;height:46%;width:27.2%;min-height:0;padding:0;border:0;background:none;z-index:2}\n.k-col5:focus-visible{outline:3px solid #ffe29a}\n.k-mark5{width:26.4%;translate:-50% 0;padding-top:4px;border-top:3px solid #f6ecd0d9;font:italic clamp(11px,var(--u)*31,15px)/1.16 var(--read);color:#f8eed6;text-align:center;text-wrap:balance;text-shadow:0 1px 2px #000,0 0 7px #000a;pointer-events:none;transition:color .4s}\n.k-new5{color:#ffe29a;border-color:#ffe29a;animation:k-beat5 1s ease-in-out infinite alternate}\n@keyframes k-beat5{from{opacity:.6}}\n.k-read5{color:#ffe29a;border-color:#ffe29a}\n.k-over5>.k-man5{left:50%;top:80%;height:52.4%;translate:-50% 0;z-index:3;opacity:0;transition:left 1s,top 1.1s cubic-bezier(.3,.9,.4,1),opacity .4s,filter .6s;filter:drop-shadow(0 8px 12px #000b)}\n.k-over5>.k-man5.on{opacity:1}\n.k-over5>.k-man5.k-in5{top:39%}\n.k-over5>.k-man5.k-turn5{filter:drop-shadow(0 0 14px #ffe29a) drop-shadow(0 8px 12px #000b)}\n#m-lines{inset:0;z-index:4;pointer-events:none}\n.k-chalk5{position:absolute;width:27%;height:6px;translate:-50% -50%;border-radius:3px;background:#fffaf0;box-shadow:0 0 9px #fff9;animation:k-chalk .5s ease-out both;transform-origin:0 50%}\n@keyframes k-chalk{from{transform:scaleX(0)}}\n.k-door5{position:absolute;inset:0;z-index:1;background:radial-gradient(circle at 50% 52%,#fff6d8 0 20%,#ffdf96 50%,#e8a850 100%);opacity:0;transition:opacity 2.4s;pointer-events:none}\n.k-door5.on{opacity:1}\n.k-open5{z-index:2}\n.k-open5 .k-mark5,.k-open5 #m-lines{opacity:0;transition:opacity 1.6s}\n.k-over5.k-open5>.k-man5{filter:brightness(.16);transition:filter 2s}\n/* It keeps shutting */\n#d-in,#a-in{inset:0}\n.k-leaf5{left:25.9%;top:16%;width:48.1%;transform-origin:3.3% 50%;cursor:pointer;touch-action:none}\n.k-leaf5 img{display:block;width:100%}\n.k-over5>.k-prop5{translate:-50% -50%;min-height:0;padding:0;border:0;background:none;touch-action:none;-webkit-touch-callout:none;z-index:1250}\n.k-prop5 img{display:block;width:100%;filter:drop-shadow(0 6px 6px #0008)}\n.k-prop5::before{content:\"\";position:absolute;inset:-16px}\n.k-over5>.k-prop5.k-held5{z-index:3000}\n.k-held5 img{scale:1.12}\n.k-over5>.k-prop5.k-in5b{pointer-events:none;z-index:1001}\n.k-strain5{animation:k-shiver .08s linear infinite alternate}\n.k-wob5{animation:k-wob .5s ease-in-out infinite alternate}\n@keyframes k-wob{from{rotate:-2deg}to{rotate:3deg;scale:1.05}}\n.k-under5{left:45.2%;top:63.6%;width:15%;aspect-ratio:1.6;translate:-50% -50%;border:3px dashed #fff4d0;border-radius:50%;opacity:0;transition:opacity .3s;pointer-events:none;z-index:1002;animation:k-ring .8s ease-in-out infinite alternate}\n.k-under5.on{opacity:.95}\n.k-walk5{position:absolute;pointer-events:none}\n#d-in .k-fell5{position:absolute;translate:-50% -50%;aspect-ratio:1;min-height:0;padding:0;border:0;background:none;z-index:1600;touch-action:none}\n.k-fell5 img{position:absolute;left:50%;top:50%;height:112%;translate:-50% -50%}\n.k-down5{rotate:86deg}\n.k-fell5 i{position:absolute;inset:-14%;border:3px solid #ffe29a;border-radius:50%;animation:k-ring .7s ease-in-out infinite alternate}\n#d-in .k-carry5{transition:left 1.6s ease-in,top 1.6s ease-in,width 1.6s ease-in;pointer-events:none}\n/* Anything that isn't nailed down */\n.k-son5,.k-fling5,.k-dust5{position:absolute;translate:-50% -100%;pointer-events:none}\n.k-fling5{translate:-50% -70%}\n.k-fly5{animation:k-fly5 .62s ease-in both}\n@keyframes k-fly5{to{translate:calc(-50% + 26cqw) -230%;rotate:300deg;opacity:0}}\n.k-dust5{animation:k-puff5 .6s ease-out both}\n@keyframes k-puff5{from{scale:.3}to{scale:1.3;opacity:0}}\n.k-hold5{position:absolute;left:50%;top:89%;translate:-50% -50%;max-height:25cqh;object-fit:contain;z-index:4;pointer-events:none;filter:drop-shadow(0 9px 13px #000b)}\n.k-next5{position:absolute;right:3%;bottom:2%;width:15%;max-height:11cqh;object-fit:contain;z-index:4;opacity:.8;pointer-events:none;filter:drop-shadow(0 4px 6px #000a)}\n.k-shade5{position:absolute;left:50%;top:69%;width:64cqw;aspect-ratio:3.4;translate:-50% -50%;border-radius:50%;background:#000;opacity:0;scale:.15;transition:scale 1.4s ease-in,opacity 1.2s;pointer-events:none}\n.k-shade5.on{opacity:.62;scale:1}\n#a-box .k-pop{z-index:9;top:17%}\n/* Back to the door */\n.k-walkers5{display:flex;justify-content:center;align-items:flex-end;translate:-50% -100%;transition:left 1s ease-in-out,top 1s ease-in-out,width 1s ease-in-out;pointer-events:none}\n.k-walkers5>img{display:block;width:54%;transform-origin:50% 100%;transition:rotate 1.2s,margin 1.4s}\n.k-walkers5>.k-me5{width:45%;margin:0 -8% 0 0}\n.k-walkers5>.k-shoe5{position:absolute;left:11%;bottom:34%;width:10%}\n.k-both5>.k-me5{margin:0 0 0 -17%}\n.k-lean5>#p-him{rotate:7deg}\n.k-over5>.k-elli5{left:71%;top:53%;width:15%;opacity:0;transition:opacity 1.6s}\n.k-over5>.k-elli5.on{opacity:1}\n/* Nobody */\n#n-in .k-name4:only-child{grid-column:1/-1}\n.k-big5{position:absolute;left:46%;top:1%;width:min(122cqw,84cqh);translate:-50% 0;pointer-events:none;filter:drop-shadow(0 0 5cqw #ff8a3c)}\n.k-sit2{position:absolute;right:-1%;bottom:-1%;width:min(48cqw,32cqh);transform-origin:50% 100%;pointer-events:none}\n.k-surt5 .k-asks{top:47%;z-index:5;font:600 19px/1.24 var(--disp);letter-spacing:.02em}\n.k-surt5 .k-pop{top:66%}\n.k-three5{display:grid;gap:8px;min-height:184px;align-content:start}\n.k-three5 .k-name4{min-height:54px;font-size:17px;padding:8px 12px;line-height:1.2}\n.k-three5 .k-no5{opacity:.42;text-decoration:line-through}\n.k-wah.k-wah5{left:auto;right:21%;bottom:min(33cqw,22cqh);translate:0 0;z-index:6}\n.k-ring5{position:absolute;right:3%;bottom:2%;width:min(40cqw,27cqh);aspect-ratio:1;border:5px solid #ffe29a;border-radius:50%;box-shadow:0 0 0 2px #0008,0 0 22px #ffe29a88;pointer-events:none;z-index:4}\n@media(prefers-reduced-motion:reduce){.k-lump5,.k-wag5,.k-strain5,.k-wob5,.k-new5,.k-kn5::after,.k-under5,.k-fell5 i{animation:none!important}.go.k-late{animation-delay:.6s}.k-kid5{animation-timing-function:step-end}}\n/* ---- The mead hall, and what he left out ---- */\n.k-doors6{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 16px 26px}\n.k-doors6 button{position:relative;display:flex;flex-direction:column;justify-content:flex-end;min-height:190px;padding:12px;overflow:hidden;border:1px solid var(--line);border-radius:10px;background:#0b0a10;text-align:left;text-shadow:0 1px 8px #000}\n.k-doors6 img,.k-table6 img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}\n.k-doors6 img{mask:linear-gradient(#000 45%,#0005 82%,#0003)}\n.k-doors6 b{position:relative;font:700 27px/1.04 var(--disp);color:var(--ink)}\n.k-doors6 span{position:relative;margin-top:5px;font:400 16px/1.25 var(--disp);color:var(--gold)}\n.k-head6{position:relative;margin:0 -16px}\n.k-head6 img{display:block;width:100%;height:min(42vh,340px);object-fit:cover;object-position:50% 40%;mask:linear-gradient(#000 52%,transparent)}\n.k-head6 div{position:absolute;inset:auto 16px 6px}\n.k-head6 h1{margin:0;font:700 min(13.6vw,66px)/1 var(--disp);text-shadow:0 3px 20px #000}\n.k-lead6{margin:12px 0 0;font:18px/1.45 var(--read);text-wrap:pretty}\n.k-best6{margin:16px 0 0;font:500 18px/1.35 var(--disp);color:var(--gold);text-wrap:balance}\n.k-tables6{display:grid;grid-template-columns:repeat(auto-fill,minmax(158px,1fr));gap:10px}\n.k-table6{position:relative;display:flex;flex-direction:column;justify-content:flex-end;aspect-ratio:1.24;min-height:0;padding:10px 11px;overflow:hidden;border:1px solid var(--line);border-radius:8px;background:#0b0a10;text-align:left;text-shadow:0 1px 6px #000,0 0 2px #000}\n.k-table6 img{mask:linear-gradient(#000 40%,#0006 84%)}\n.k-table6 b{position:relative;font:600 20px/1.1 var(--disp);color:var(--ink);text-wrap:balance}\n.k-table6 span{position:relative;margin-top:3px;font:400 16px/1.2 var(--disp);color:var(--gold);overflow-wrap:anywhere}\n.k-shut6{align-items:center;justify-content:center;border-style:dashed;background:none;text-shadow:none}\n.k-shut6 b{font-size:40px;color:var(--dim);opacity:.6}.k-shut6 span{color:var(--dim)}\n.k-board{list-style:none;counter-reset:k;margin:0;padding:0}\n.k-board li{counter-increment:k;display:flex;align-items:baseline;gap:10px;padding:9px 4px;border-bottom:1px solid var(--line);font:500 19px/1.25 var(--disp)}\n.k-board li::before{content:counter(k);flex:none;width:1.4em;color:var(--dim)}\n.k-board b{font-weight:500;overflow-wrap:anywhere}.k-board small{font:400 15px/1.2 var(--disp);color:var(--dim)}\n.k-board span{margin-left:auto;font-weight:700;font-size:22px;color:var(--gold)}\n.k-board .k-new{background:linear-gradient(90deg,#d6a84f2e,#d6a84f00);border-radius:4px}\n.k-verdict{margin-top:8px;color:var(--ink)!important}\n.k-who6{display:block;margin:14px 0 6px;font:500 18px/1.3 var(--disp)}\n#rkrows{margin-top:16px}\n.k-mems6{list-style:none;margin:20px 0 0;padding:0;display:grid;gap:12px}\n.k-mems6 li{display:flex;gap:14px;padding:12px;border:1px dashed var(--line);border-radius:8px}\n.k-mems6 li.on{border-style:solid;background:var(--panel)}\n.k-mems6 li>img,.k-mems6 i{flex:none;width:84px;height:84px;border-radius:6px;background:#17161b;object-fit:cover}\n.k-mems6 i{display:grid;place-items:center;font:600 38px var(--disp);color:var(--dim);opacity:.6}\n.k-mems6 div{flex:1;display:grid;gap:4px;align-content:start;justify-items:start}\n.k-mems6 b{font:600 21px/1.15 var(--disp)}.k-mems6 span{font:17px/1.4 var(--read);color:var(--dim)}\n.k-mems6 button{margin-top:8px}\n.k-last6{margin:26px 0 0;font:19px/1.45 var(--read);display:grid;gap:12px;justify-items:start}.k-last6 p{margin:0}.k-last6 s{opacity:.55;text-decoration-color:#b84d2c;text-decoration-thickness:2px}\n.k-look6{position:relative;margin:14px -16px 0;overflow:hidden}.k-look6 img{display:block;width:100%}\n.k-spark6{position:absolute;z-index:4;width:66px;height:66px;min-height:0;margin:-33px 0 0 -33px;padding:0;border:0;border-radius:50%;background:none;touch-action:manipulation}\n.k-spark6::before{content:\"\";position:absolute;left:50%;top:50%;width:30px;height:30px;margin:-15px 0 0 -15px;clip-path:polygon(50% 0,57% 43%,100% 50%,57% 57%,50% 100%,43% 57%,0 50%,43% 43%);background:#fffbe6;opacity:0;animation:k-spark6 3.8s 1.6s infinite}\n.k-look6 .k-spark6::before{animation-delay:5s}\n@keyframes k-spark6{0%,68%,100%{opacity:0;transform:scale(.2)}80%{opacity:1;transform:scale(1) rotate(35deg)}90%{opacity:.2;transform:scale(.5) rotate(60deg)}}\n#k-got{width:min(88vw,380px);height:fit-content;min-height:0;max-height:92dvh;margin:auto;padding:20px 20px 18px;border:1px solid #d6a84f88;border-radius:10px;background:#1a181e;color:var(--ink);text-align:center;font:18px/1.45 var(--read)}\n#k-got::backdrop{background:#0009}\n#k-got img{display:block;width:180px;height:180px;margin:0 auto 6px;object-fit:contain}\n#k-got h2{margin:0 0 8px;font:700 28px/1.1 var(--disp);color:var(--gold);text-wrap:balance}#k-got p{margin:0 0 8px}#k-got .wide{margin-top:12px}\n.k-end6 img{display:block;width:calc(100% + 32px);margin:0 -16px;height:min(46vh,380px);object-fit:cover;object-position:50% 40%;mask:linear-gradient(#000 60%,transparent)}\n.k-end6 h1{margin:-28px 0 8px;position:relative;font-size:38px;text-shadow:0 2px 14px #000}.k-end6 p{font:18px/1.45 var(--read)}\n.k-end6 .wide+.wide{margin-top:12px}\n/* The replay versions */\n.k-loose3{width:34cqw;min-height:92px;padding:8px;border-width:2px;translate:-50% 0}.k-loose3 img{height:min(17cqh,120px);margin:0}\n#s-in>.s-any{top:auto;bottom:var(--b,10%);padding:0 18px;font-size:clamp(20px,6.4cqw,28px);line-height:1.1;animation:s-in .16s both}\n#s-in>.s-red{background:#e2583c;color:#fff}\n@media(prefers-reduced-motion:reduce){.k-spark6::before{animation:none;opacity:.85}#s-in>.s-any{animation:none}}\n/* What he left out: the six minigames */\n.k-six6{touch-action:none}.k-six6 .k-gbar{position:absolute;inset:0 0 auto;z-index:7;border-radius:0}.k-six6 .k-pop{top:13%;z-index:9}\n.k-hair6{left:0;top:0;width:100%;height:100%;overflow:visible;filter:drop-shadow(0 10px 12px #0007)}\n#t-dots{fill:none;stroke:#fffbe6;stroke-width:9;stroke-dasharray:1 24;stroke-linecap:round;filter:drop-shadow(0 0 4px #2a1a0c)}#t-line{fill:none;stroke:#3a2208;stroke-width:8;stroke-linecap:round;stroke-linejoin:round}\n.k-over5>.k-sciss6{width:27%;translate:-84% -50%;opacity:.75;filter:drop-shadow(0 6px 8px #0009)}.k-over5>.k-sciss6.on{opacity:1}.k-over5>.k-sciss6.k-turn6{translate:-16% -50%;scale:-1 1}\n#i-in,#q-in,#m-in,#w-in{inset:0}#i-in>*,#q-in>*,#m-in>*,#w-in>*{position:absolute}\n.k-order6{position:absolute;left:4%;right:4%;top:2.6%;z-index:8;text-align:center;font:700 min(19cqw,86px)/1 var(--disp);color:#fff;-webkit-text-stroke:8px #1b1210;paint-order:stroke;pointer-events:none}\n.k-order6.on{animation:k-order6 .75s cubic-bezier(.2,1.3,.4,1) both}@keyframes k-order6{0%{opacity:0;transform:translateY(34cqh) scale(2.1)}45%{opacity:1;transform:translateY(30cqh) scale(1.7)}100%{transform:none}}\n.k-jars6{display:flex;gap:5px}.k-jars6 i{width:21px;height:28px;border:2px solid #efe4cc88;border-top-width:5px;border-radius:4px 4px 6px 6px}.k-jars6 i.on{background:linear-gradient(#0000 22%,#e4b04a 22%);border-color:#ffe29a}\n.k-cat6{width:42%;translate:-50% -86%}.k-pat6{translate:-50% -50%;font:700 calc(var(--u)*74)/1 var(--disp);color:#ffe29a;-webkit-text-stroke:5px #1b1210;paint-order:stroke;animation:k-pat6 1.7s linear both}@keyframes k-pat6{0%{scale:.4}12%{scale:1.15}20%{scale:1}70%{opacity:1}100%{opacity:0}}\n.k-beard6{left:50%;top:38.5%;width:44%;translate:-50% 0}.k-mount6{left:-20%;right:-20%;top:0;height:55%;overflow:hidden}.k-mount6 img{position:absolute;left:50%;top:29%;width:75%}\n.k-bear6{left:50%;top:95%;width:86%;margin-top:-86%;margin-left:-43%;transform-origin:50% 96%}.k-fish6{width:38%;translate:-50% -42%}\n.k-bub6{aspect-ratio:1;translate:-50% -50%;border-radius:50%;border:2px solid #e6fbffcc;background:radial-gradient(circle at 34% 30%,#fff 0 9%,#d8f6ff66 12%,#9fdcf02e 70%)}\n.k-bird6{left:4%;top:27.8%;width:76%}.k-says6{left:9%;right:9%;top:70%;display:grid;gap:calc(var(--u)*22)}.k-says6 button{min-height:52px;font:600 min(6cqw,26px)/1.1 var(--disp);background:#f4e8cf;color:#2a1a10;border:3px solid #7a4a2a}\n.k-over5>.k-bark6{left:50%;top:-100%;width:41%;height:200%}.k-bark6 img{display:block;width:100%;height:25%;margin-bottom:-1px}.k-flip6{scale:1 -1}\n.k-over5>.k-squir6{top:72.6%;width:21%;translate:-50% -50%;transition:left .1s;z-index:3}.k-squir6 img{display:block;width:100%}.k-squir6 .k-ow6{display:none}.k-squir6.k-hurt6 img{display:none}.k-squir6.k-hurt6 .k-ow6{display:block;animation:k-nope .3s ease 3}.k-left6 img{scale:-1 1}\n.k-bough6{left:67.5%;width:36%;translate:0 -50%}.k-bough6 img{display:block;width:100%}.k-bough6.k-left6{left:auto;right:67.5%}.k-bough6 .k-owl6{position:absolute;width:44%;left:36%;bottom:50%}.k-nut6{left:69.5%;width:9%;translate:0 -50%}.k-nut6 img{width:100%;filter:drop-shadow(0 0 8px #ffe29a)}.k-nut6.k-left6{left:21.5%}\n.k-over5>.k-turf6{left:-40%;right:-40%;bottom:0;height:25%;background-repeat:repeat-x;background-size:calc(var(--u)*1400) 100%}\n.k-over5>.k-horse6{bottom:20.5%;width:47%;translate:-50% 0;z-index:2}.k-horse6 img{display:block;width:100%}.k-horse6 img+img,.k-two6 img:first-child{display:none!important}.k-two6 img+img{display:block!important}\n.k-horse6 b{position:absolute;right:2%;top:-16%;font:700 calc(var(--u)*90)/1 var(--disp);color:#ff8f9a;text-shadow:0 0 14px #000}.k-bored6 b{color:#fff}.k-close6 b{color:#ffe29a}.k-bored6 img{opacity:.75}\n.k-hedge6{bottom:19.5%;width:17%;translate:-50% 0;z-index:1}.k-hedge6 img{display:block;width:100%}\n.k-over5>.k-ring6{width:22%;aspect-ratio:2.5;translate:-50% -50%;border:5px dashed #ffe29a;border-radius:50%;opacity:.85}\n.k-over5>.k-oldt6{left:34.5%;bottom:20%;width:74%;translate:-50% 0;transform-origin:50% 100%}.k-oldt6 img{display:block;width:100%}.k-oldt6 img:nth-child(2){position:absolute;inset:0;opacity:0}.k-hits6 img:first-child{opacity:0}.k-hits6 img:nth-child(2){opacity:1!important}.k-hears6{animation:k-hears6 1s ease-in both}@keyframes k-hears6{0%{transform:none}20%{transform:rotate(1.6deg)}85%{transform:rotate(-5deg)}100%{transform:rotate(-6deg)}}\n.k-oldt6 b{position:absolute;left:60%;top:2%;padding:4px 14px;border-radius:16px;background:#fffdf5;color:#1a1410;font:600 min(5.6cqw,24px)/1.2 var(--disp);opacity:0;transition:opacity .15s}.k-hears6 b{opacity:1}\n.k-over5>.k-tiny6{bottom:20.5%;width:17%;translate:-50% 0;z-index:3}.k-tiny6 img{display:block;width:100%}.k-tiny6 img+img{display:none}.k-flew6{animation:k-flew6 1s cubic-bezier(.2,.6,.6,1) both}@keyframes k-flew6{to{transform:translate(260%,-560%) rotate(700deg);opacity:0}}.k-kick6{animation:k-kick6 .9s ease both}@keyframes k-kick6{20%{transform:translateX(-26%) rotate(-14deg)}40%{transform:none;opacity:1}100%{transform:translateX(500%);opacity:0}}\n.k-seen6{width:36%;translate:-50% -50%}.k-seen6 img{display:block;width:100%}.k-lost6{opacity:0!important;transition:opacity .3s}.k-found6{animation:k-found6 .5s cubic-bezier(.2,1.5,.4,1) both;filter:brightness(1.5) drop-shadow(0 0 26px #bfe8ff)}@keyframes k-found6{from{transform:scale(.5)}}\n.k-poke6{width:12%;aspect-ratio:1;margin:-6% 0 0 -6%;border:3px solid #dff4ff;border-radius:50%;pointer-events:none;animation:k-poke6 .7s ease-out both}@keyframes k-poke6{from{transform:scale(.2);opacity:1}to{transform:scale(1.8);opacity:0}}\n.k-over5>.k-sees6{left:10%;right:10%;top:10%;margin:0;text-align:center;font:min(6.4cqw,28px)/1.3 var(--read);color:#fff;text-shadow:0 2px 14px #000,0 0 4px #000;text-wrap:balance;opacity:0;transition:opacity .5s}.k-over5>.k-sees6.on{opacity:1}\n@media(prefers-reduced-motion:reduce){.k-order6.on,.k-pat6,.k-hears6,.k-found6{animation:none}}\n";

/* ---- Two more kinds of scene, for CLASH's own screens ----
   stage: the cards walk on, talk and hit each other, and nobody's steering. b.place is the picture behind them, b.stage the steps:
     {on: who, side: 0|1, big, noise} walks on · {off: who} leaves · {hit: who, by: who, slow, noise, down} · {quake: 1, noise} the whole place shakes
     {say: 'words', who} somebody talks (nobody: Loki). One tap plays everything up to the next thing that's said.
   tap: one moment, and you're the one who does it. b.tap: {pic: a tall picture, then: the tall picture after, say, at: [x%, y%], word: what's written over it, after: what Loki says about it, label, noise}. Tapping while the ring's on the spot counts as a good one. */
const rkCalm = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
let rkStage = {id: ''}, rkTapped = {id: ''};
const rkSkip = '<button id="t-skip" data-do="skipScene">Skip</button>';
const rkCard = c => `<div class="unit${c.big ? ' boss' : ''}${c.down ? ' ko' : ''}" id="kc-${c.on}">${face(actor(c.on))}<b>${esc(actor(c.on).name)}</b></div>`;
const rkWords = x => x ? `${x.who ? `<b class="by" style="--c:${actor(x.who).color}">${esc(actor(x.who).name)}</b>` : '<span class="k-who">Loki</span>'}<p>${typeof x.say === 'function' ? x.say(tale) : x.say}</p>` : '';
function rkStagePage(b) {
  if (rkStage.id !== b.id || rkStage.tale !== tale) { rkStage = {id: b.id, tale, n: -1, cards: [], said: null, busy: false}; setTimeout(() => rkStage.id === b.id && rkStep(), 420); }
  const row = side => { const l = rkStage.cards.filter(c => (c.side || 0) === side); return `<section class="rankrow ${side ? 'a' : 'b'}" id="ks-${side}" style="--n:${Math.max(1, l.length)}"><div>${l.map(rkCard).join('')}</div></section>`; };
  return `<div class="arena tale rk rk-stage" id="ks" role="region" aria-label="${esc(b.name)}"><div class="scenery"><span class="face"><img src="${picSrc(b.place)}" alt=""></span></div>${comicTop(b, rkSkip)}<div class="field" id="ks-field">${row(1)}${row(0)}</div><div class="k-cap" id="ks-cap" aria-live="polite">${rkWords(rkStage.said)}</div><footer><button class="go" id="t-next" data-do="rkStep">${rkStage.n >= b.stage.length - 1 ? 'Keep going' : 'Next'}</button></footer></div>`;
}
async function rkStep() {
  const b = nowIn(tale), G = rkStage; if (!b?.stage || G.id !== b.id || G.busy) return; G.busy = true; const live = () => rkStage === G && $('ks');
  try {
    for (;;) {
      const x = b.stage[++G.n]; if (!x) return endBeat(); if (x.when && !x.when(tale)) continue;
      if (x.on) { G.cards.push({...x}); draw(); sound(x.noise || (x.big ? 'quake' : 'round'), 0, .7); const e = $('kc-' + x.on); if (!rkCalm()) { e.animate([{opacity: 0, translate: x.side ? '0 -46%' : '0 46%'}, {opacity: 1, translate: '0 0'}], {duration: x.big ? 620 : 380, easing: 'cubic-bezier(.2,.9,.3,1)'}); if (x.big) rkShake(1); await pause(x.big ? 900 : 460); } }
      if (x.off) { const e = $('kc-' + x.off); if (!rkCalm() && e) await e.animate([{opacity: 1}, {opacity: 0, translate: '0 20%'}], {duration: 380}).finished; G.cards = G.cards.filter(c => c.on !== x.off); if (live()) draw(); }
      if (x.quake) { sound(x.noise || 'quake'); rkShake(x.quake); if (!rkCalm()) await pause(520); }
      if (x.hit) await rkHit(x, G);
      if (!live()) return;
      if (x.say) { G.said = x; draw(); return; }
    }
  } finally { G.busy = false; }
}
const rkShake = n => { if (rkCalm()) return; $('ks-field')?.animate([{translate: '0 0'}, {translate: `${-6 * n}px ${4 * n}px`}, {translate: `${7 * n}px ${-3 * n}px`}, {translate: `${-4 * n}px ${2 * n}px`}, {translate: '0 0'}], {duration: 300 + 90 * n}); navigator.vibrate?.(30 * n); };
async function rkHit({by, hit, slow, noise = 'smash', down}, G) {          // runs at them, lands it, and goes back to its place
  const a = $('kc-' + by), t = $('kc-' + hit); if (!a || !t) return; const done = () => { if (down) { G.cards.find(c => c.on === hit).down = 1; t.classList.add('ko'); sound('ko'); } };
  if (rkCalm()) { sound(noise); return done(); }
  const p = a.getBoundingClientRect(), q = t.getBoundingClientRect(), long = slow ? 1500 : 480; a.style.zIndex = 3;
  a.animate([{transform: 'none', easing: slow ? 'cubic-bezier(.3,0,.9,.4)' : 'cubic-bezier(.6,0,.9,.5)'}, {transform: `translate(${(q.left + q.width / 2 - p.left - p.width / 2) * .72}px,${(q.top + q.height / 2 - p.top - p.height / 2) * .72}px) scale(1.12)`, offset: .5, easing: 'cubic-bezier(.2,.7,.3,1)'}, {transform: 'none'}], {duration: long});
  if (slow) sound('wind', 0, .5); await pause(long * .5); if (rkStage !== G) return; sound(noise);
  const f = document.createElement('i'); f.className = 'k-burst'; f.style.left = q.left + q.width / 2 + 'px'; f.style.top = q.top + q.height / 2 + 'px'; $('ks').append(f); setTimeout(() => f.remove(), 700);
  t.animate([{transform: 'none', filter: 'brightness(3)'}, {transform: 'translate(-12px,8px) rotate(-3deg)'}, {transform: 'translate(9px,-4px) rotate(2deg)'}, {transform: 'none', filter: 'none'}], {duration: slow ? 700 : 340}); rkShake(slow ? 2.4 : 1.2); done(); await pause(long * .5 + 160); a.style.zIndex = '';
}
// One moment. The ring keeps closing on the spot; tap when it's there.
function rkTapPage(b) {
  const x = b.tap; if (rkTapped.id !== b.id || rkTapped.tale !== tale) rkTapped = {id: b.id, tale, at: performance.now(), done: ''};
  const T = rkTapped, [px, py] = x.at;
  return `<div class="comic rk rk-tap${T.done ? ' k-hit' : ''}" role="region" aria-label="${esc(b.name)}">${comicTop(b, rkSkip)}<div class="k-moment"><div class="k-pic"><img src="${picSrc(T.done && x.then || x.pic)}" alt="${esc(x.alt || '')}" id="kt-pic"${T.done ? '' : ` style="transform-origin:${px}% ${py}%"`}>${T.done ? '' : `<button class="k-target" id="kt-go" data-do="rkTapIt" aria-label="${x.label}" style="left:${px}%;top:${py}%"><i></i><i class="k-close"></i></button>`}</div>${T.done && x.word ? `<strong class="k-word">${x.word}</strong>` : ''}<div class="k-cap" aria-live="polite"><span class="k-who">Loki</span><p>${T.done ? T.done === 'good' && x.good || x.after : x.say}</p></div></div><footer>${T.done ? '<button class="go" id="t-next" data-do="rkTapOn">Keep going</button>' : `<p class="k-ghint">${x.label}</p>`}</footer></div>`;
}


/* ---- Ragnarok joins CLASH. This file only makes sense inside CLASH's own script, after everything it names exists. ---- */
Object.assign(ST.STUNTS, RK_FIGHT.STUNTS); Object.assign(ST.HEROES, RK_FIGHT.HEROES); Object.assign(ST.FOES, RK_FIGHT.FOES); Object.assign(ST.TREES, RK_FIGHT.TREES);
for (const k in RK_SIGNS) SIGNS[k] ??= SIGNS[RK_SIGNS[k]];
Object.assign(CAST, RK_CAST); Object.assign(WINDS, RK_WINDS); Object.assign(VOICES, RK_VOICES); Object.assign(TOYS, RK_TOYS); BOOKS.ragnarok = RAGNAROK;
Object.assign(MUSIC, RK_MUSIC);
for (const n in RK_BOX) Object.assign(BOX[n] ??= {}, RK_BOX[n]);
for (const n in RK_SCORE) Object.assign(SCORE[n] ??= {}, RK_SCORE[n]);
document.head.insertAdjacentHTML('beforeend', `<style>${RK_CSS}</style>`);

// straight: 1 on a minigame, and there's no page that explains it first. It just starts.
const rkGameCard = gameCard; gameCard = b => { if (!b.game.straight) return rkGameCard(b); setTimeout(() => { if (tale && nowIn(tale) === b && !toy && !spoils) acts.playToy(); }, 0); return '<div class="comic rk"></div>'; };
// A beat with .legend is one of the carved scenes. It goes where a comic goes, with its own two buttons.
const rkComic = comic, rkEndBeat = endBeat;
const legSpeak = (b, text) => aloud(text === ALARM ? 'rksays' : sceneId(b), voiceKey(text));
const rkLegFoot = x => (LEG.call && !x.ask && !x.late ? `<button id="lg-lie"${x.must && !LEG.called ? ' class="go"' : ''} data-do="rkLie"${LEG.called ? ' disabled' : ''}>He’s lying</button>` : '') + (x.must && !LEG.called ? '' : `<button class="go${x.late ? ' k-late' : ''}" id="t-next" data-do="rkNext">${x.ask || (legLast() ? 'Keep going' : 'Next')}</button>`);
comic = b => {
  if (b.stage) return rkStagePage(b); if (b.tap) return rkTapPage(b);
  if (!b.legend) return rkComic(b);
  if (LEG.id !== b.id || LEG.tale !== tale) { legOpen(b, tale); LEG.tale = tale; setTimeout(() => { if (LEG.id === b.id) { sound('scribble', 0, .4); legSpeak(b, legLine()[0]); } }, 300); }
  return `<div class="comic rk rk-legend ${chapterOf(tale).voice || ''}" role="region" aria-label="${esc(b.name)}">${comicTop(b, rkSkip)}${legBody()}<footer>${rkLegFoot(legLine()[1])}</footer></div>`;
};
endBeat = () => { LEG.id = rkStage.id = rkTapped.id = ''; if (nowIn(tale)?.rest) for (const s of Object.values(tale.team)) delete s.hp; rkEndBeat(); };          // rest: 1 on a scene, and everybody's had a night's sleep by the end of it
// The shelf calls everything a book and gives it Book 1's cover. This one's a side campaign with a cover of its own. It finds its place by name, so other campaigns can do the same. The Play button only looks in Book 1, so it gets told about the rest.
const rkStoryHome = storyHome, rkLastPlayed = lastPlayed;
storyHome = () => rkStoryHome().replace(/story\/cover\.webp("[^>]*><div><p>)[^<]*(<\/p><h1>Ragnarok)/, 'story/rkcover.webp$1Side campaign$2');
lastPlayed = () => Object.entries(BOOKS).flatMap(([id, b]) => b.chapters.flatMap((c, n) => c.beats ? [{id, n, t: runOf(id, n)}] : [])).filter(x => x.t && nowIn(x.t) && !nowIn(x.t).over).sort((x, y) => y.t.updated - x.t.updated)[0] || rkLastPlayed();
// Every card picture of Ragnarok's is in one bundle, and it has to be there before the first scene that shows one.
const rkHeld = held; held = (ks, again) => rkHeld(tale?.book === 'ragnarok' ? ['rk-cards', ...ks] : ks, again);
// CLASH files a lore page's pictures by chapter number alone, so Ragnarok's lore brings its own bundles first.
const rkLorePage = lorePage;
lorePage = () => { const [, id, n] = at.match(/^lore-(.+)-(\d+)$/), k = id === 'ragnarok' && `rk${+n + 1}-lore`; if (!k || boxes[k]?.in && boxes['rk-cards']?.in) return id === 'ragnarok' ? rkLorePage().replace(/What carries into (Book 2|chapter 6|the next book)/, 'What carries on') : rkLorePage(); Promise.all([bring('rk-cards'), bring(k)]).then(() => at === `lore-${id}-${n}` && draw()); return '<p class="wait" role="status">Getting the pictures…</p>'; };
Object.assign(acts, {
  rkStep, rkTapOn() { endBeat(); },
  rkTapIt() { const b = nowIn(tale), T = rkTapped; if (T.done) return; const k = (performance.now() - T.at) % 1500 / 1500, good = rkCalm() || Math.abs(k - .72) < .16; T.done = good ? 'good' : 'fine'; if (good) tale.games[b.id] = 1; else delete tale.games[b.id]; sound(b.tap.noise || 'smash'); navigator.vibrate?.([40, 30, 120]); draw(); },
  rkNext() { const b = nowIn(tale), say = legNext(); if (say == null) { (tale.lies ??= {})[b.id] = [LEG.caught, LEG.lies]; return endBeat(); } const page = LEG.fresh; if (legLine()[1].late) RK.hush(); draw(page); if (page) sound('scribble', 0, .4); legSpeak(b, say); },
  rkLie() { const b = nowIn(tale), say = legCall(); if (say == null) return; draw(); if (LEG.called === 'lie') sound('thud'); if (say) legSpeak(b, say); else sound('ko', 0, .3); },
});


/* ---- Who's who, the way Loki would put it: one list for each chapter, then one for each memory. They get onto the page when they first say something, and anybody with an @ gets onto it in that scene. ---- */
const RK_WHO = [
  {kloki: 'That’s me. I’m the younger one. I’m telling this, so I’m also the good-looking one.', kthor: 'My brother. He’s the strongest person in Asgard. You don’t have to ask him. He’ll tell you.', ksif: 'She’s the best fighter in the yard. She grew up with the two of us, and she isn’t impressed by either of us.',
    kodin: 'Our father, and the king of Asgard. He’s only got the one eye. He doesn’t talk about it.', kfrigga: 'Our mother, and the queen. She taught me magic. She always knows where we’ve been.', kbyl: 'A prince of the frost giants. He’s very tall and very polite, and he’s come a long way to be rude to us.', kheim: 'He watches the bridge. He can hear grass growing. Nobody gets past him unless he’s facing the other way.',
    'rk-volstagg@rkwho': 'There are three of them: Volstagg, Fandral and Hogun. One of them eats, one of them flirts, and one of them doesn’t talk. They’d follow my brother anywhere.', 'rkhrungnir@rkrock': 'He fights for the giants. His head’s made of stone, and so’s his heart. He isn’t angry at anybody. He was sent.'},
  {kloki: 'Me. I’ve got something to tell everybody. I’m waiting for a good moment.', kthor: 'My brother. He’s got a dog now. It isn’t a dog.', 'rk2fen@rk2grew': 'He’s a very good boy. He likes sticks, and boots, and gates.', ksif: 'She’s the best fighter in the yard, and she knows what a dog looks like.', kodin: 'Our father, the king. He’s been keeping my brother’s mail for him. There’s three hundred years of it.',
    kgorm: 'A king with a war on. He prays very loudly.', kman: 'He lives on the other side of the hill. He prayed for the same thing, in the same week, and he said please.', krun: 'She’s seven, and she’s lost a mitten.', kskry: 'A giant. We slept in his glove by mistake. He was very nice about it. That should have worried my brother.', 'rk2elli@rk2ellif': 'The giant’s old nurse. She’s very, very old.',
    kfrog: 'My brother. He lost a bet.', kbog: 'The oldest frog in the pond, and the hardest one to impress.', ktansy: 'The fastest frog in the pond.', klittle: 'The smallest frog in the pond. She asks good questions.', 'rk2volva@rk2seer': 'She’d been dead for nine hundred years. She got up to tell my father something, and then she lay down again.', kfrigga: 'Our mother. She’d known for years. She was only waiting for me to say it.'},
  {kloki: 'Me. I’m not in this bit. I stayed at home, and I didn’t miss him at all.', kthor: 'My brother. He’s gone a very long way away, so that he can stop thinking about something.', kkeep: 'Very tall, and very polite. There’s only one inn in Anywhere, and everybody’s got to sign the book.', kdag: 'She used to fish. Somebody took her off her own boat, in the middle of a Tuesday.', kvend: 'He’s a snack machine. He was supposed to go to a train station. Nobody’s had the heart to tell him.',
    kbruce: 'He’s in the next room. He gives half of his bread away. They only send for him once a year.', kbrun: 'She used to work for our father. Then he asked her to run an errand.', khulk: 'They send for him once a year. He doesn’t like the noise.'},
  {kloki: 'Me. I’ve been writing a list.', kfrigga: 'Our mother. She’s had a funny dream.', kthor: 'My brother. He came home for breakfast. It took him eleven years.', kvend: 'He’s a snack machine. He lives with us now. He brings his own.', kthrym: 'The king of the giants. This was a long time ago. He’d come to finish the war, and he got as far as the cradles.', ksif: 'She’s the best fighter in the yard. There wasn’t anybody to fight.',
    kang: 'She lives a long way out, in a wood that’s made of iron. We took three children away from her.', kodin: 'Our father. He’d had a speech ready for years.', kbyl: 'A prince of the giants. He came all the way by himself, and he hadn’t got a light.', kbrun: 'She knows the way. She’d said that she’d never go back there.', khela: 'She was six when they sent her down there. She isn’t six now.'},
  {kloki: 'Me. I’m going to tell you the truth about this one. Nearly all of it.', kthor: 'My brother. He’s looking for somebody who’s never cried.', kgran: 'Somebody’s grandmother. She’s never cried in her life, and she doesn’t see why she should start now.', kvend: 'He’s a snack machine. He’s the only light that we’ve got.', ksif: 'She’s the best fighter that we’ve got, and she’s counted the hams.', kodin: 'Our father. He’s got an old coat on, and he’s left his crown at home.', kbyl: 'My mother’s other boy. He’s the one who thought of the tree.',
    ksurt: 'He’s the one who’s supposed to burn it all down. We asked him to count to a hundred first.', kthrym: 'The king of the giants. He’s got a very small cup, and he’s kept it all this time.', khela: 'My daughter. She got tall.', kheim: 'He watches the bridge. He’s facing the other way.', 'rk5serpent@rk5snakef': 'My middle one. He’s been under the ice for three years, and he thinks that we forgot him.', kbrun: 'She knows the way.'},
  {k6loki: 'That’s me. I was twelve, and I hadn’t got anything to do.', k6thor: 'My brother. He had a lovely week.', k6sif: 'She was twelve as well. She’s got a helmet on. There’s no reason for it.', kfrigga: 'Our mother. Nobody’d told her anything. She knew.'},
  {kloki: 'Me. I was very pleased to be asked.', kodin: 'Our father, the king. He never asks anybody for anything.'},
  {k6loki: 'Me. I was six.', ktosk: 'He takes the letters up, and he brings the answers down. He’s got a bad back.'},
  {kloki: 'Me. I’d rather not say.', kbuild: 'He said that he’d mend our wall. He’d got a very good horse.', kodin: 'Our father. He came down to the stable that night.'},
  {kloki: 'Me. I was only trying to be nice.', kida: 'She grows the apples. She’d never had a day off.', koldl: 'Me, on the Friday.', koldt: 'My brother, on the Friday. You’ll have to speak up.', kolds: 'She’s looking for her sword.', kelli: 'She used to be somebody’s nurse. She hardly ever gets asked in.', k6mum: 'Our mother, on the Saturday. She looked wonderful.'},
  {k6odin: 'Our father. He was twenty-six, and he’d still got two of them.', kmim: 'He lives in the well. He knows how everything ends, and hardly anybody ever comes to ask.'},
];
RK_WHO.forEach((who, n) => { const beats = (RAGNAROK.chapters[n] || RK_MEM[n - RAGNAROK.chapters.length]).beats; for (const b of beats) {
  const said = JSON.stringify([b.pages, b.stage, b.hush, b.rise], (k, v) => typeof v === 'function' ? String(v) : v), met = Object.entries(who).filter(([k]) => k.includes('@') ? k.endsWith('@' + b.id) : k === 'kloki' && b === beats[0] || new RegExp(`\\b${k}\\b`).test(said));
  if (met.length) b.met = Object.fromEntries(met.map(([k, x]) => [k.split('@')[0], x]));
} });


/* ---- The mead hall, the six things that are hidden in the chapters, and the memories that they open ----
   It's all one more book, ragmem, and it never gets onto the shelf: its only tome starts after its last chapter. Chapters 1 to 6 are the memories (ch6.js), chapter 7 is the hall.
   The hall's save (ragmem-7) also keeps what's been found, which tables are open and every score. */
// [the minigame, its chapter (6 is a memory), its scene, what Loki says about it, how it goes in here, what the number is, one of them and then lots]. Friends' scores travel by place in this list, so new ones only ever go on the end.
const RK_TABLES = [
  ['snake', 1, 'rksnake', 'I was eight. I’d got all day.', 'Find him before the clock runs out. He gets quicker every time, and the clock gets shorter.', 'time you found him/times you found him'],
  ['flyte', 1, 'rkflyte', 'Byleist’s been practicing.', 'Pick the answer that turns it back on him. You get less time every round. One bad answer and you’re done.', 'good answer/good answers in a row'],
  ['three', 1, 'rkthree', 'You ought to be good at this by now.', 'Two of them are true. Tap the one that isn’t. One wrong answer and it’s over.', 'lie caught/lies caught in a row'],
  ['worthy', 1, 'rkworthy', 'It still isn’t going to pick you.', 'Keep your thumb inside the ring. You’ve got 45 seconds, and your highest lift is the one that counts. We measure it in hairs.', 'hair off the floor/hairs off the floor'],
  ['fetch', 2, 'rk2fetch', 'He’s never once got tired of this.', 'The ring’s somewhere else every time. When he’s broken three things, you’ve got to stop.', 'throw/throws'],
  ['listen', 2, 'rk2listen', 'There’s always more post.', 'Drag the loud ones off it, then hold your finger on the quiet one. There are more of them every time. Miss one and it’s over.', 'letter read/letters read'],
  ['outgard', 2, 'rk2outg', 'Don’t think about what’s on the other end.', 'It’s only the horn this time. You’ve got nine seconds. Tap as fast as you can.', 'gulp/gulps'],
  ['hop', 2, 'rk2hop', 'She wants to go back now.', 'When you get to the other side, turn round and do it again. The leaves get faster. You can fall in twice.', 'leaf/leaves'],
  ['hammer', 2, 'rk2throw', 'Mind the windows.', 'It comes back quicker every time. Drop it three times and it’s over.', 'catch/catches'],
  ['wave', 3, 'rk3wave', 'Row nine. It’s still the best seat in there.', 'Stand up when it gets to you. Dead on time counts double. The third time that it notices you, you’re out.', 'point/points'],
  ['walls', 3, 'rk3walls', 'There’s always another wall.', 'Grab what it says at the top before he’s gone through the next one. One wrong thing and it’s over.', 'thing grabbed/things grabbed'],
  ['still', 3, 'rk3still', 'It’s never been any good at waiting.', 'When it says “Pass him a piece”, tap it. When it says anything else, don’t. Read it properly.', 'right/right in a row'],
  ['swear', 4, 'rk4swear', 'There’s always something that you’ve missed.', 'Tap everything before it gets away. If it’s got its fingers crossed, tap it again. When five of them have got away, it’s over.', 'swore'],
  ['rock', 4, 'rk4rock', 'You’ll want both hands.', 'Keep the two of them asleep for as long as you can. Four seconds of crying, all together, and the whole house is up.', 'second of quiet/seconds of quiet'],
  ['names', 4, 'rk4names', 'They like it when you get it right.', 'Who’s that? Later on you’ll only hear them. One wrong name and it’s over.', 'name/names in a row'],
  ['beam', 5, 'rk5beam', 'It hasn’t stopped snowing.', 'Tap to hold your end up. Every few seconds there’s more snow on it. Get as many of them out as you can.', 'got out'],
  ['stick', 5, 'rk5stick', 'Slowly.', 'You’ve got a minute. Slide the knots off, and don’t pull them tight.', 'knot/knots'],
  ['door', 5, 'rk5door', 'Somebody’s found you another broom.', 'Everything breaks a bit sooner than the last thing did. Once it’s been shut for four seconds, all together, it stays shut.', 'person/people'],
  ['ammo', 5, 'rk5ammo', 'We found some more spoons.', 'You won’t run out this time. Neither will they. When five of them have got past you, it’s over.', 'sent back'],
  ['nobody', 5, 'rk5nobody', 'He’s still standing out there.', 'Every time that it cries, make a noise. It cries more and more. Miss three and he knows.', 'noise/noises'],
  ['trim', 6, 'rkm1trim', 'She’s grown it out since.', 'Five cuts, and they’ve got to be level. She won’t keep still.', 'out of 5,000'],
  ['six', 6, 'rkm2six', 'None of it exists, so you’ll have to be quick.', 'Do what it says before it’s gone. It says it faster every time. You can miss three.', 'done'],
  ['squirrel', 6, 'rkm3squirrel', 'There’s always another letter.', 'Tap a side to go round to it. Mind the branches. It’s a very tall tree.', 'foot up/feet up'],
  ['mare', 6, 'rkm4mare', 'I’m not going to talk about it.', 'Hold to run, let go to slow down. Stay close enough that he follows, and don’t let him catch you.', 'field/fields'],
  ['old', 6, 'rkm5old', 'It’s all in the timing.', 'He swings about a second after you’ve told him to. When you’ve missed three times, he’s going to sit down.', 'hit/hits'],
  ['well', 6, 'rkm6well', 'It’s darker than you’d think.', 'Tap where it is, not where you saw it last. It’s worth more the further down it is. You can miss three.', 'point/points'],
];
// [chapter, scene, which page of it, the picture, where in the picture (from the left, from the top), what it is, what Loki says, where to look]
const RK_FINDS = [
  {n: 0, beat: 'rkhome', pg: 0, pic: 'rkfriggaroom', at: [0.215, 0.838], what: 'a pair of scissors', say: 'There’s a hair in them. It’s gold.', hint: 'Somebody left something in my mother’s room.'},
  {n: 1, beat: 'rk2room', pg: 1, pic: 'rk2odinroom', at: [0.177, 0.5], what: 'an empty jar', say: 'It says CAT on it. You can’t hear anything, even when you shake it.', hint: 'My father keeps all kinds of things on his shelves.'},
  {n: 1, beat: 'rk2skry', pg: 0, pic: 'rk2mittup', at: [0.236, 0.68], what: 'a nut', say: 'Somebody’s written PIGEON on it. The writing’s terrible.', hint: 'Something’s fallen out of a tree.'},
  {n: 2, beat: 'rk3inn', pg: 1, pic: 'rk3keeper', at: [0.529, 0.243], what: 'a wooden horse', say: 'It’s got eight legs. Somebody’s sanded every one of them.', hint: 'Have a look behind the bar.'},
  {n: 3, beat: 'rk4bfast', pg: 1, pic: 'rk4dream', at: [0.763, 0.408], what: 'an apple', say: 'It’s made of gold, and it’s ripe. Somebody was keeping it for later.', hint: 'It’s on a window sill.'},
  {n: 4, beat: 'rk5treep', pg: 0, pic: 'rk5tree', at: [0.643, 0.742], what: 'an eye', say: 'It’s very old. It’s looking at you.', hint: 'It’s in the snow. I’d leave it alone, if I were you.'},
];
const rkInHall = () => tale?.book === 'ragmem' && tale.ch === 6, rkHall = () => rkInHall() ? tale : runOf('ragmem', 6) || freshTale('ragmem', 6), rkKeep = f => { const h = structuredClone(rkHall()); f(h); touch(h); };
const rkTab = k => RK_TABLES.find(T => T[0] === k), rkMemOf = id => RK_MEM.findIndex(m => m.beats.some(b => b.id === id)), rkSceneOf = ([, ch, id]) => (ch > 5 ? RK_MEM[rkMemOf(id)] : RAGNAROK.chapters[ch - 1]).beats.find(b => b.id === id);
// Only the save that's open right now is ever "in the middle of" one of these, so nothing that looks for the last story he was in finds them.
BOOKS.ragmem = {name: 'What I left out', tomes: [{from: 99}], chapters: [...RK_MEM.map(m => ({...m, team: {}, packs: {}, beats: m.beats.map(b => ({...b, when: t => t === tale && (!b.when || b.when(t))}))})),
  {name: 'The mead hall', team: {}, packs: {}, beats: RK_TABLES.map(T => { const b = rkSceneOf(T); return {id: 'rkh-' + T[0], name: b.name, when: t => t === tale && t.table === T[0], game: {...b.game, about: T[3], how: T[4], arcade: 1, hush: 1, straight: 0}}; })}]};
for (let n = 1; n < 8; n++) Object.assign(BOX[n] ??= {}, RK_BOX[6]);          // CLASH files pictures by chapter number, and the memories' are all in one place
for (const T of RK_TABLES) { BOX[7]['rkh-' + T[0]] = RK_BOX[T[1]]?.[T[2]]; (SCORE[7] ??= {})['rkh-' + T[0]] = SCORE[T[1] > 5 ? rkMemOf(T[2]) + 1 : T[1]]?.[T[2]] || ['hearth']; }

/* Who's done what. A name only counts once on a table, with their best */
const rkSame = (a, b) => (a || '').trim().toLowerCase() === (b || '').trim().toLowerCase(), rkNo = n => n.toLocaleString('en-US');
const rkFriends = () => typeof circle === 'object' && circle?.pals || [];          // only the website has friends who play on their own phones
const rkBoard = k => { const i = RK_TABLES.findIndex(T => T[0] === k), far = rkFriends().map(p => ({n: p.name, far: 1, s: parseInt((p.story?.[99]?.picks?.['abcdefghij'[Math.floor(i / 5)]] || '').slice(i % 5 * 4, i % 5 * 4 + 4), 36) || 0})).filter(x => x.s), l = [...rkHall().boards?.[k] || [], ...far].sort((a, b) => b.s - a.s || (a.at || 0) - (b.at || 0)); return l.filter((x, j) => l.findIndex(y => !y.far === !x.far && rkSame(y.n, x.n)) === j); };
// shortcut: the server keeps 24 chapters of a friend's story and this one's last, so scores stop arriving for somebody who's started all 24 of Books 1 and 2. Raise the 24 in friends.js then.
if (typeof call === 'function') { const rkCall = call, rkDraw = draw; draw = enter => { rkDraw(enter); const e = $('makeMe')?.nextElementSibling; if (e) e.textContent = e.textContent.replace('how it ended, and', 'how it ended, your best scores in the mead hall, and'); };          // the page where you make a profile says what gets sent
  call = body => {
  const name = body.name || (typeof circle === 'object' && circle?.name), l = RK_TABLES.map(([k]) => Math.max(0, ...(rkHall().boards?.[k] || []).filter(x => rkSame(x.n, name)).map(x => x.s))), picks = {};
  if (!body.story || !name || !l.some(Boolean)) return rkCall(body);
  for (let i = 0; i < l.length; i += 5) picks['abcdefghij'[i / 5]] = l.slice(i, i + 5).map(s => Math.min(s, 1679615).toString(36).padStart(4, '0')).join('');
  return rkCall({...body, story: {...body.story, 99: {first: '', truth: false, picks}}});
}; }
const rkPassed = (n, id) => { const t = runOf('ragnarok', n), l = t ? beatsOf(t) : [], i = l.findIndex(b => b.id === id); return ended('ragnarok', n) || i >= 0 && l.findIndex(b => b.id === t.past) >= i; };
const rkOpen = ([k, ch, id]) => !!rkHall().open?.[k] || (ch > 5 ? ended('ragmem', rkMemOf(id)) : rkPassed(ch - 1, id));

/* The pages */
const rkHead = (pic, name, say) => `<header class="k-head6"><img src="story/${pic}.webp" alt=""><div><h1>${name}</h1></div></header><p class="k-lead6">${say}</p>`;
const rkRows = k => { const l = rkBoard(k).slice(0, 8); return l.length ? `<ol class="k-board">${l.map(x => `<li${x.at && x.at === spoils?.at ? ' class="k-new" id="rk-me"' : ''}><b>${esc(x.n || 'Somebody')}</b>${x.far ? '<small>On their own phone</small>' : ''}<span>${rkNo(x.s)}</span></li>`).join('')}</ol>` : '<p class="small">Nobody’s had a go yet.</p>'; };
function rkHallPage() {
  const open = RK_TABLES.filter(rkOpen), tops = open.map(T => rkBoard(T[0])[0]).filter(x => x?.n), names = [...new Set(tops.map(x => x.n))].map(n => [n, tops.filter(x => rkSame(x.n, n)).length]).sort((a, b) => b[1] - a[1]);
  const tile = T => { const k = T[0], top = rkBoard(k)[0]; return rkOpen(T) ? `<button class="k-table6" id="tb-${k}" data-do="rkTable" data-k="${k}"><img src="${picSrc('rkt-' + k)}" alt=""><b>${rkSceneOf(T).name}</b><span>${top ? `${esc(top.n || 'Somebody')}, ${rkNo(top.s)}` : 'Nobody yet'}</span></button>` : '<div class="k-table6 k-shut6"><b aria-hidden="true">?</b><span>Not yet</span></div>'; };
  return `${shelfBar('story~ragnarok', 'The mead hall')}<div class="rk">${rkHead('rkhall', 'The mead hall', 'The mead’s my father’s. He stole it from a giant, and he carried it home in his mouth. Nobody ever has a second cup once they’ve heard that.')}
<p class="k-best6">${!open.length ? 'There’s nobody in here yet. When you’ve played a game in the story, it gets a table.' : names.length ? `${esc(names[0][0])}’s got the best score on ${names[0][1]} of ${open.length} table${open.length > 1 ? 's' : ''}.${names[1] ? ` ${esc(names[1][0])}’s got ${names[1][1]}.` : ''}` : `${open.length} of ${RK_TABLES.length} tables. Nobody’s written their name down yet.`}</p>
${[...RAGNAROK.chapters.map((c, n) => [c.name, n + 1]), ['What I left out', 6]].map(([name, ch]) => `<h2>${name}</h2><div class="k-tables6">${RK_TABLES.filter(T => T[1] === ch).map(tile).join('')}</div>`).join('')}</div>`;
}
const rkTablePage = b => `<div class="tabs gtop"><button class="back" id="back" data-do="go" data-to="story" aria-label="Back to the mead hall">${ICON.back}</button><strong>The mead hall</strong>${noteHTML()}</div><div class="rk"><div class="scout"><img src="${picSrc(b.game.pic)}" alt=""><div><h1>${b.name}</h1><p>${b.game.about}</p></div></div><h3>How it works</h3><p>${b.game.how}</p><h3>Best scores</h3>${rkRows(tale.table)}</div><div class="foot"><button class="go" id="t-go" data-do="playToy">Start</button></div>`;
function rkScorePage() {
  const {b, n, was, at: me} = spoils, T = rkTab(tale.table), mine = tale.boards[T[0]]?.find(x => x.at === me), names = [...new Set(Object.values(tale.boards || {}).flat().sort((a, b) => b.at - a.at).map(x => x.n).filter(Boolean))].filter((x, i, l) => l.findIndex(y => rkSame(x, y)) === i).slice(0, 6);
  return `<div class="rk"><section class="big"><p class="lab">${b.name}</p><h2 class="stampin">${rkNo(n)}</h2><p>${T[5].split('/').at(n === 1 ? 0 : -1)}</p><p class="k-verdict">${!n ? 'We’ll say that you were warming up.' : !was ? 'That’s the first one on the board.' : n > was.s ? `That’s the best anybody’s done. It used to be ${was.n ? `${esc(was.n)}’s, ` : ''}${rkNo(was.s)}.` : n === was.s ? 'That’s the same as the best one. It doesn’t count.' : `The best is ${was.n ? `${esc(was.n)}’s, ` : ''}${rkNo(was.s)}.`}</p></section>
${mine ? `<label class="k-who6" for="rkwho">Who was that?</label><input id="rkwho" maxlength="14" autocomplete="off" value="${esc(mine.n)}" placeholder="Your name">${names.length ? `<div class="chips">${names.map((x, i) => `<button id="nm-${i}" data-do="rkWas" data-n="${esc(x)}">${esc(x)}</button>`).join('')}</div>` : ''}` : ''}
<div id="rkrows">${rkRows(T[0])}</div><button class="go wide" id="t-go" data-do="rkAgain">Go again</button><button class="quiet" data-do="go" data-to="story">Back to the hall</button></div>`;
}
function rkName(x) {          // the score's saved already, this only says whose it is
  const e = tale.boards[tale.table].find(e => e.at === spoils.at); if (!e) return;
  e.n = tale.who = x.trim().slice(0, 14); touch(tale); $('rkrows').innerHTML = rkRows(tale.table);
}
document.addEventListener('input', e => { if (e.target.id === 'rkwho' && spoils?.at) rkName(e.target.value); });
const rkSeen = k => ended('ragmem', k);
function rkLeftPage() {
  const found = rkHall().found || {}, all = RK_FINDS.every((_, k) => rkSeen(k));
  const row = (f, k) => { const m = RK_MEM[k], done = ended('ragnarok', f.n), past = rkPassed(f.n, f.beat), cap = f.what[0].toUpperCase() + f.what.slice(1);
    return `<li class="${found[k] ? 'on' : ''}">${found[k] ? `<img src="${picSrc('rkf-' + (k + 1))}" alt="">` : '<i aria-hidden="true">?</i>'}<div><b>${found[k] ? done ? m.name : cap : `Something in chapter ${f.n + 1}`}</b><span>${found[k] ? done ? k === 3 && rkSeen(k) && rk6all() && !runOf('ragmem', 3).ends.all ? 'There’s more of it now.' : cap : `You’ve found it. Finish chapter ${f.n + 1}, and then I’ll tell you.` : past ? f.hint : 'You haven’t been there yet.'}</span>${found[k] && done ? `<button class="${rkSeen(k) ? '' : 'go'}" id="mm-${k}" data-do="rkMem" data-k="${k}">${rkSeen(k) ? 'Again' : 'Open it'}</button>` : !found[k] && past ? `<button id="mm-${k}" data-do="go" data-to="story~ragnarok~look~${k}">Go and look</button>` : ''}</div></li>`; };
  return `${shelfBar('story~ragnarok', 'What I left out')}<div class="rk">${rkHead('rkmem', 'What I left out', 'I haven’t told you everything. There are six bits missing, and I didn’t throw them away. I only put them somewhere.')}<ol class="k-mems6">${RK_FINDS.map(row).join('')}</ol>${all ? `<div class="k-last6"><p>${rkLast ? '<s>That’s all of them.</s>' : 'That’s all of them.'}</p>${rkLast ? `<p>${RK_LAST}</p>` : '<button id="rk-last" data-do="rkLastLie">He’s lying</button>'}</div>` : ''}</div>`;
}
let rkLast = false;
const rkLookPage = k => { const f = RK_FINDS[k]; return `${shelfBar('story~ragnarok~left', 'Go and look')}<div class="rk"><div class="k-look6"><img src="${picSrc(f.pic)}" alt="">${rkSpark(k, `left:${f.at[0] * 100}%;top:${f.at[1] * 100}%`)}</div><p class="k-lead6">${f.hint}</p></div>`; };
const rkSpark = (k, at = '') => `<button class="k-spark6" id="k-spark" data-do="rkFind" data-k="${k}" style="${at}" aria-label="Something shiny"></button>`;
// Keeps the spark on the thing while the picture drifts about under it.
function rkGlint() {
  const e = $('k-spark'), i = e?.closest('.panel')?.querySelector('.bk'); if (!i) return;
  if (i.naturalWidth) { const f = RK_FINDS[e.dataset.k], p = e.offsetParent.getBoundingClientRect(), r = i.getBoundingClientRect(), z = Math.max(r.width / i.naturalWidth, r.height / i.naturalHeight), o = getComputedStyle(i).objectPosition.split(' ').map(x => parseFloat(x) / 100), w = i.naturalWidth * z, h = i.naturalHeight * z; e.style.left = r.left - p.left + (r.width - w) * o[0] + f.at[0] * w + 'px'; e.style.top = r.top - p.top + (r.height - h) * o[1] + f.at[1] * h + 'px'; }
  requestAnimationFrame(rkGlint);
}
async function rkGot(k) {
  const f = RK_FINDS[k], look = at.includes('~look~'), done = ended('ragnarok', f.n); await bring('rk-hall'); $('k-got')?.remove();
  document.body.insertAdjacentHTML('beforeend', `<dialog id="k-got" class="rk" aria-labelledby="k-gotw"><img src="${picSrc('rkf-' + (k + 1))}" alt=""><h2 id="k-gotw">You found ${f.what}</h2><p>${f.say}</p><p class="small">${done ? 'There’s a memory in it.' : 'I’ll tell you about it when we’ve finished this chapter.'} It’s in “What I left out”, next to the chapters.</p><button class="go wide" id="k-gotok">${look ? 'All right' : 'Keep going'}</button></dialog>`);
  const d = $('k-got'); $('k-gotok').onclick = () => d.close(); d.onclose = () => { d.remove(); if (look) go('story~ragnarok~left'); }; d.showModal();
}

/* Where it joins up with CLASH, and with the rest of Ragnarok */
const rkShelf = storyHome, rkEndTale = endBeat, rkCard6 = gameCard, rkEndToy = endToy, rkAfter = after, rkCurtain = curtain, rkPages = comic, rkHeld6 = held, rkGo = acts.go, rkSkipToy = acts.skipToy;
storyHome = () => {
  const [, id, page, k] = at.split('~'); if (id !== 'ragnarok') return rkShelf();
  const need = page === 'look' ? RK_BOX[RK_FINDS[k]?.n + 1]?.[RK_FINDS[k]?.beat] : page && 'rk-hall';
  if (need && !boxes[need]?.in) { bring(need).then(() => at === `story~${id}~${page}${k ? '~' + k : ''}` && draw()); return '<p class="wait" role="status">Getting the pictures…</p>'; }
  if (page === 'hall') return rkHallPage(); if (page === 'left') return rkLeftPage(); if (page === 'look' && RK_FINDS[k]) return rkLookPage(+k);
  const n = RK_TABLES.filter(rkOpen).length, got = Object.keys(rkHall().found || {}).length, card = (id, to, pic, name, say) => `<button id="${id}" data-do="go" data-to="${to}"><img src="story/${pic}.webp" alt=""><b>${name}</b><span>${say}</span></button>`;
  return rkShelf().replace('</header>', `</header><div class="k-doors6">${card('to-hall', 'story~ragnarok~hall', 'rkhall', 'The mead hall', n ? `${n} of ${RK_TABLES.length} games open` : 'Play for high scores')}${card('to-left', 'story~ragnarok~left', 'rkmem', 'What I left out', `${got} of ${RK_FINDS.length} found`)}</div>`);
};
gameCard = b => b.game.arcade ? rkTablePage(b) : rkCard6(b);
after = () => spoils.b?.game?.arcade ? rkScorePage() : rkAfter();
endToy = x => {
  const b = nowIn(tale); if (!b.game.arcade) { if (/^rag/.test(tale.book)) rkKeep(h => { (h.open ??= {})[b.game.kind] = 1; }); return rkEndToy(x); }
  toy?.stop?.(); toy = null; const k = tale.table, n = Math.max(0, Math.round(+x || 0)), was = rkBoard(k)[0], now = Date.now(), who = tale.who ?? (!MINE && kept('name') || '');
  if (n) { const l = (tale.boards ??= {})[k] ??= []; l.push({n: who.slice(0, 14), s: n, at: now}); l.sort((a, b) => b.s - a.s || a.at - b.at); if (l.length > 20) l.splice(l[20].at === now ? 19 : 20, 1); } else tale.boards ??= {};
  spoils = {b, n, was, at: now}; touch(tale); scrollTo(0, 0); draw(true); sound(n && !(was?.s >= n) ? 'win' : 'scribble');
};
endBeat = () => { const b = nowIn(tale), l = beatsOf(tale); if (tale.book === 'ragmem' && l[l.indexOf(b) + 1]?.over) tale.ends[rk6all() ? 'all' : 'seen'] = 1; rkEndTale(); };
curtain = b => {
  if (tale.book === 'ragmem') { const m = chapterOf(tale), T = RK_TABLES.find(T => m.beats.some(b => b.id === T[2])); return `${shelfBar('story~ragnarok~left', m.name)}<div class="rk k-end6"><img src="${picSrc(b.pic)}" alt=""><h1>${m.name}</h1><p>${b.say}</p><button class="go wide" id="t-table" data-do="rkTable" data-k="${T[0]}">Play “${rkSceneOf(T).name}” for a score</button><button class="wide" data-do="go" data-to="story~ragnarok~left">Back to what I left out</button></div>`; }
  const h = rkCurtain(b); if (tale.book !== 'ragnarok') return h;
  const l = RK_FINDS.map((f, k) => [f, k]).filter(([f, k]) => f.n === (tale.ch || 0) && !rkSeen(k)); if (!l.length) return h;
  const got = l.filter(([, k]) => rkHall().found?.[k]).length, i = h.lastIndexOf('<button class="quiet"');
  return `${h.slice(0, i)}<button class="wide" id="t-left" data-do="go" data-to="story~ragnarok~left">${got ? 'Hear what he left out' : l.length > 1 ? 'There are two things in here that you didn’t find' : 'There’s something in here that you didn’t find'}</button>${h.slice(i)}`;
};
comic = b => {
  const h = rkPages(b), k = tale.book === 'ragnarok' && b.pages ? RK_FINDS.findIndex(f => f.beat === b.id && f.pg === tapsOf(b)[step].pg) : -1; if (k < 0 || rkHall().found?.[k]) return h;
  setTimeout(rkGlint); return h.replace('</figure>', `${rkSpark(k)}</figure>`);
};
held = (ks, again) => rkHeld6(tale?.book === 'ragmem' ? [...ks.filter(k => !/^\d+-faces$/.test(k)), 'rk-cards'] : ks, again);
Object.assign(acts, {
  go(d) { if (d.to === 'story' && tale?.book === 'ragmem') return go('story~ragnarok~' + (rkInHall() ? 'hall' : 'left')); rkGo(d); if (d.to === 'story~ragnarok~hall' && typeof ringUp === 'function') ringUp()?.then?.(() => at === d.to && draw()); },
  rkTable({k}) { const h = structuredClone(rkHall()); h.table = k; h.past = ''; touch(h); go('story-ragmem-7'); },
  rkAgain() { spoils = null; acts.playToy(); },
  rkWas({n}) { $('rkwho').value = n; rkName(n); },
  async skipToy() { if (!nowIn(tale)?.game?.arcade) return rkSkipToy(); toy.hold?.(true); if (!await ask('Stop this one? It won’t count.', 'Stop')) return toy?.hold?.(false); toy?.stop?.(); toy = null; draw(true); },
  rkFind({k}) { rkKeep(h => { (h.found ??= {})[k] ??= Date.now(); }); $('k-spark')?.remove(); sound('wish', 0, .7); navigator.vibrate?.(30); rkGot(+k); },
  rkMem({k}) { const was = runOf('ragmem', +k); if (!was || rkSeen(+k)) touch({...freshTale('ragmem', +k), ...was && {ends: was.ends}}); go('story-' + keyOf('ragmem', +k)); },
  rkLastLie() { rkLast = true; sound('thud'); draw(); },
});

}
/* ==== end of Ragnarok ==== */
