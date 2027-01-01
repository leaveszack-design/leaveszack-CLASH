# Keep Up on two phones, tapped for real, against mock.mjs. python3 keepup.py <WxH> <road> <ending> [pics] [side=t|f] [games] [from=<json save>]
# road: who wins each chapter and what they pick, like f0t1f1t0. ending: both, fdown, tdown, flash or tony. games: play the minigames for real instead of skipping them
import atexit, json, pathlib, random, re, subprocess, sys, time, urllib.request
from playwright.sync_api import sync_playwright
W, H = map(int, sys.argv[1].split('x')); ROAD = re.findall(r'([tf])([01])', sys.argv[2]); END = sys.argv[3]; A = sys.argv[4:]; PICS = 'pics' in A; GAMES = 'games' in A; SIDE = next((a[5:] for a in A if a.startswith('side=')), 't'); PORT = 9000 + W + H % 97 + (hash(sys.argv[2] + END) % 400); TOUCH = W < 700
root = pathlib.Path('/home/claude/online'); out = root/'shots'; srv = subprocess.Popen(['node', 'mock.mjs', str(PORT)], cwd=root, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True); atexit.register(srv.kill); srv.stdout.readline(); bad, errs, outside, seen = [], [], set(), set()
rows = lambda: json.loads(urllib.request.urlopen(f'http://localhost:{PORT}/_rows').read()); G = lambda: rows()['games'][0]['state']
def check(t, v, *more): print('ok  ' if v else 'FAIL', t, *(() if v else more), flush=True); v or bad.append(t)
def phone(b, hash='', save=None):
    c = b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=2 if TOUCH and PICS else 1, is_mobile=TOUCH, has_touch=TOUCH); p = c.new_page(); p.set_default_timeout(15000)
    p.on('request', lambda r: r.url.startswith(('http://localhost', 'data:', 'ws://localhost')) or outside.add(r.url)); p.on('pageerror', lambda e: errs.append(str(e)[:400])); p.on('console', lambda m: m.type == 'error' and errs.append(m.text[:300])); p.on('response', lambda r: r.status >= 400 and errs.append(f'{r.status} {r.url}'))
    p.goto(f'http://localhost:{PORT}/clash/'); p.evaluate(f"localStorage.setItem('clash-hush','1')");
    if save: p.evaluate('s => localStorage.setItem("clash-duo", JSON.stringify(s))', save)
    p.goto(f'http://localhost:{PORT}/clash/#{hash}'); p.reload()
    if not GAMES: p.evaluate("() => { const was = KUTOYS.start; KUTOYS.start = (box, o) => { box.innerHTML = '<p>skipped</p>'; setTimeout(() => o.done(window.WIN ? 4000 : 1000), 300); return {stop() {}, rival() {}}; }; }")
    return p
def snap(p, n):
    if PICS and n not in seen: seen.add(n); p.wait_for_timeout(650); p.screenshot(path=str(out/f'ku{W}-{n}.png'))
wide = lambda p, n: check(f'{n}: nothing runs off the side', not p.evaluate('document.documentElement.scrollWidth > innerWidth || [...document.querySelectorAll(".ku *")].some(e => { const r = e.getBoundingClientRect(); return r.width && r.right > innerWidth + 1 && !e.closest(".ku-pics,.ku-orbit,.ku-hero,canvas") })')) if n not in seen else None
def tap(p, sel): p.click(sel)
with sync_playwright() as pw:
    b = pw.chromium.launch(args=['--use-gl=swiftshader'] if GAMES else []); z = phone(b, 'keepup'); wide(z, 'home'); snap(z, '00-home'); z.fill('#nm', 'Zack'); tap(z, '#ku-host'); z.wait_for_selector('.ku-seats'); code = z.inner_text('.code'); snap(z, '01-lobby')
    d = phone(b, code); d.wait_for_selector('#joinLink'); check('the link says whose story it is and who you’ll be', 'Zack’s story' in d.inner_text('#joinLink') and ('Flash' in d.inner_text('.ku-body') and 'You’ll be the Flash' in d.inner_text('.ku-body')), d.inner_text('.ku-body')); snap(d, '02-join'); d.fill('#nm', 'Dom'); tap(d, '#joinLink'); d.wait_for_selector('.wait2'); z.wait_for_selector('#ku-go:not([disabled])'); snap(z, '03-both'); wide(z, 'lobby'); snap(d, '03-guest')
    if SIDE == 'f': tap(z, '#ku-swap'); d.wait_for_function if 0 else time.sleep(.6); check('swapping sides shows on both', 'Zack (you)' in z.inner_text('.ku-seat.s1') and 'Dom (you)' in d.inner_text('.ku-seat.s0'), z.inner_text('.ku-seats'), d.inner_text('.ku-seats'))
    TOYS = json.loads(subprocess.run(['node', '-e', "import('./duo/rules.js').then(r => console.log(JSON.stringify(r.TOY)))"], cwd=root, capture_output=True, text=True).stdout); played = set()
    T, F = (z, d) if SIDE == 't' else (d, z); who = {'t': T, 'f': F}; tap(z, '#ku-go'); ch = 0; stairs = False; steps = 0; rounds = 0; t0 = time.time()
    while time.time() - t0 < (700 if GAMES else 420):
        g = G(); D = g['duo']; steps += 1; n = len(D['past']); last = n == 4; win = ROAD[n][0] if not last else ('f' if END == 'flash' else 't')
        if all(p.query_selector('.ku-over') for p in (z, d)): break
        for s, p in who.items():
            cls = p.evaluate("() => { const e = document.querySelector('#ku'); return e ? e.className : '' }"); me = 'tf'.index(s); k = f"{D['node']}-{s}"
            if p.evaluate("document.querySelector('#app').inert"): continue
            try:
                if 'ku-title' in cls:
                    if p.query_selector('#ku-ready'): p.evaluate(f'window.WIN = {json.dumps(s == win)}'); snap(p, f'toy-{k}'); wide(p, f'toy-{k}'); p.query_selector('#ku-ready:not([disabled])') and tap(p, '#ku-ready')
                    else: snap(p, ('won-' if D['ph'] == 'more' else 'title-') + k); wide(p, f"title-{k}"); tap(p, '#ku-next')
                elif 'ku-read' in cls:
                    if PICS: snap(p, f"read-{D['node']}-{D['ph']}-{s}-" + p.evaluate("document.querySelector('#ku-pics').lastElementChild.src.split('/').at(-1).replace('.webp','')") + '-' + str(p.evaluate("document.querySelectorAll('#ku-ticks .on').length")) ) if 'all' in A else snap(p, f'read-{s}')
                    wide(p, 'read-' + k + p.inner_text('#ku-line')[:12]); p.wait_for_timeout(190); tap(p, '#ku-next')
                elif 'ku-fork' in cls:
                    what = p.get_attribute('#ku-do', 'data-what'); i = int(ROAD[n][1]) if what == 'next' else int(END == 'both' or END == s + 'down'); snap(p, f'fork-{k}-{what}'); wide(p, f'fork-{k}-{what}'); tap(p, f'#ku-o{i}'); snap(p, f'fork-{k}-{what}-on'); tap(p, '#ku-do'); stairs = stairs or what == 'down'
                elif 'ku-toy' in cls and GAMES and p.query_selector('#ku-box canvas'):
                    kind = TOYS[D['node']]; x, y = W * random.uniform(.1, .9), H * random.uniform(.4, .9); snap(p, f'play-{k}')
                    if kind == 'still': down = time.time() * 1.3 % 1 < .6; p.mouse.move(W / 2, H * .7); (p.mouse.down if down else p.mouse.up)()
                    elif kind == 'tune': p.mouse.move(W * .5, H * .6); p.mouse.down(); p.mouse.move(x, y, steps=3); p.wait_for_timeout(120); p.mouse.up()
                    else: p.mouse.click(x, y)
                    played.add(f'{kind}-{s}')
                elif 'ku-fight' in cls:
                    snap(p, f'fight-{k}'); wide(p, f'fight-{k}'); m = 0 if s == win else 2; q = p.query_selector(f'#ku-m{m}:not([disabled])')
                    if q and not p.query_selector('.ku-moves .mine'): rounds += 1; tap(p, f'#ku-m{m}'); p.wait_for_timeout(90); snap(p, 'picked')
                elif 'ku-wait' in cls: snap(p, f"wait-{s}-{D['ph']}"); wide(p, f"wait-{s}-{D['ph']}")
            except Exception as e:
                if 'Timeout' in str(e) or 'intercepts' in str(e) or 'not attached' in str(e): continue
                raise
        time.sleep(.04)
    D = G()['duo']; check('both phones got to the end', D['ph'] == 'over', D['ph'], D['node']); check('it’s the ending they picked', D['end'] == END, D['end']); check('the road’s the one they picked', ''.join(p['w'] + str(p['k']) for p in D['past']) == sys.argv[2], D['past']); check('somebody was on the stairs', stairs)
    for p in (z, d): snap(p, 'over'); wide(p, 'over')
    a, c = (p.evaluate("JSON.parse(localStorage.getItem('clash-duo'))") for p in (z, d)); check('the save’s on the phone of whoever started it', a and a['end'] == END and len(a['seen']) == 5, a); check('and only there', c is None, c)
    tap(d, '#ku-again'); z.wait_for_selector('.ku-road'); snap(z, '09-again'); wide(z, 'again'); check('it asks where to start', z.locator('#ku-go[disabled]').count() == 1); tap(z, '#ku-r1'); z.wait_for_selector('#ku-go:not([disabled])'); tap(z, '#ku-go'); d.wait_for_selector('.ku-title'); check('back to chapter 2', 'Chapter 2' in d.inner_text('.ku-mid'), d.inner_text('.ku-mid'))
    d.goto(f'http://localhost:{PORT}/clash/'); d.wait_for_selector('#resume'); tap(d, '#resume'); d.wait_for_selector('.ku-title'); check('closing the page and coming back keeps the place', 'Chapter 2' in d.inner_text('.ku-mid'))
    z.evaluate("document.querySelector('#back').click()"); z.wait_for_selector('#toStory'); z.goto(f'http://localhost:{PORT}/clash/#story~side'); z.reload(); z.wait_for_selector('#to-keepup'); snap(z, '10-shelf'); tap(z, '#to-keepup'); z.wait_for_selector('#ku-host'); check('the front page knows how far you’ve got', 'Go on with your story' in z.inner_text('.ku-body') and 'You’ve seen 5 of 17' in z.inner_text('.ku-body'), z.inner_text('.ku-body')); snap(z, '11-home-again')
    GAMES and check('the minigames were played for real', len(played) >= 6, played); GAMES and print('    played:', *sorted(played))
    check('no errors', not errs, errs[:6]); check('nothing else gets asked for anything', not outside, outside); print(f'{steps} looks, {rounds} moves, {time.time() - t0:.0f} s, {len(bad)} failed'); b.close()
srv.kill(); sys.exit(len(bad) > 0)
