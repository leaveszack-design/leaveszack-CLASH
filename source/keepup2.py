# Keep Up: coming and going. Leaving, getting taken out, a third person, and going on with the same story in a new room. python3 keepup2.py [WxH]
import atexit, json, subprocess, sys, urllib.request
from playwright.sync_api import sync_playwright
W, H = map(int, (sys.argv[1] if len(sys.argv) > 1 else '412x840').split('x')); PORT = 9461; root = '/home/claude/online'; srv = subprocess.Popen(['node', 'mock.mjs', str(PORT)], cwd=root, stdout=subprocess.PIPE, stderr=subprocess.DEVNULL, text=True); atexit.register(srv.kill); srv.stdout.readline(); bad, errs = [], []
rows = lambda: json.loads(urllib.request.urlopen(f'http://localhost:{PORT}/_rows').read())['games']
def until(p, sel, text, ms=9000):
    for _ in range(ms // 100):
        q = p.query_selector(sel)
        if q and text in q.inner_text(): return True
        p.wait_for_timeout(100)
    raise Exception(f'never saw {text!r} in {sel}: ' + (q.inner_text() if q else 'gone'))
def check(t, v, *more): print('ok  ' if v else 'FAIL', t, *(() if v else more), flush=True); v or bad.append(t)
with sync_playwright() as pw:
    b = pw.chromium.launch()
    def phone(hash=''):
        c = b.new_context(viewport={'width': W, 'height': H}); p = c.new_page(); p.set_default_timeout(9000); p.on('pageerror', lambda e: errs.append(str(e)[:300])); p.goto(f'http://localhost:{PORT}/clash/'); p.evaluate("localStorage.setItem('clash-hush','1')"); p.goto(f'http://localhost:{PORT}/clash/#{hash}'); p.reload(); return p
    def join(p, code, name): p.goto(f'http://localhost:{PORT}/clash/#{code}'); p.reload(); p.wait_for_selector('#joinLink'); p.fill('#nm', name); p.click('#joinLink')
    z = phone('keepup'); z.click('#ku-host'); z.wait_for_timeout(200); check('no name, no game', z.query_selector('.ku-seats') is None and 'name' in z.inner_text('#toast').lower(), z.inner_text('#toast')); z.fill('#nm', 'Zack'); z.click('#ku-host'); z.wait_for_selector('.ku-seats'); code = z.inner_text('.code')
    d = phone('multiplayer'); d.fill('#nm', 'Dom'); d.fill('#cd', code); d.click('#joinCode'); d.wait_for_selector('.ku-seats'); z.wait_for_selector('#ku-go:not([disabled])'); check('the code works on the Multiplayer page, too', 'Dom' in z.inner_text('.ku-seats'))
    e = phone(code); e.wait_for_timeout(900); check('a third person can’t get in', e.query_selector('#joinLink') is None or 'can’t join' in e.inner_text('#toast') , e.inner_text('body')[:200]); print('    they get told:', e.inner_text('#toast'))
    z.click('#ku-cut'); d.wait_for_selector('.ku-seats', state='detached'); until(d, '#toast', 'taken off'); until(z, '.ku-seats', 'Nobody yet'); check('taking somebody out', True)
    join(d, code, 'Dom'); z.wait_for_selector('#ku-go:not([disabled])'); d.click('#ku-leave'); d.click('#askYes'); d.wait_for_selector('.ku-seats', state='detached'); until(z, '.ku-seats', 'Nobody yet'); check('leaving by yourself', True)
    join(d, code, 'Dom'); z.wait_for_selector('#ku-go:not([disabled])'); z.click('#ku-go')
    for p in (z, d): p.wait_for_selector('.ku-title'); p.click('#ku-next')
    for p in (z, d):
        while p.query_selector('.ku-read'): p.wait_for_timeout(190); p.query_selector('#ku-next') and p.click('#ku-next')
    z.wait_for_selector('#ku-ready'); d.wait_for_selector('#ku-ready'); check('the save keeps up', json.loads(z.evaluate("localStorage.getItem('clash-duo')"))['ph'] == 'toy', z.evaluate("localStorage.getItem('clash-duo')"))
    z.click('#back'); z.goto(f'http://localhost:{PORT}/clash/#keepup'); z.reload(); z.wait_for_selector('#resume'); check('back to your game, or a new room', z.inner_text('#ku-host') == 'Go on with your story', z.inner_text('#ku-host')); z.click('#ku-host'); z.wait_for_selector('.ku-seats'); new = z.inner_text('.code'); check('a new room', new != code)
    d.wait_for_selector('.ku-title', state='detached', timeout=40000); check('the old room closes for the friend', 'gone' in d.inner_text('#toast') or 'taken off' in d.inner_text('#toast'), d.inner_text('#toast'))
    f = phone(new); f.wait_for_selector('#joinLink'); f.fill('#nm', 'Isaac'); f.click('#joinLink'); z.wait_for_selector('#ku-go:not([disabled])'); check('it goes on where it was, with somebody else', z.inner_text('#ku-go') == 'Go on', z.inner_text('#ku-go')); z.click('#ku-go'); z.wait_for_selector('#ku-ready'); f.wait_for_selector('#ku-ready'); check('at the same place', 'The switch' in f.inner_text('.ku-mid'))
    f.click('#back'); f.wait_for_selector('#toStory'); z.click('#back'); z.goto(f'http://localhost:{PORT}/clash/#{new}'); z.reload(); z.wait_for_selector('#ku-ready'); check('closing the page and coming back', True)
    # asking a friend from the list
    x, y = phone('friends'), phone('friends'); cs = []
    for p, n in ((x, 'Shaun'), (y, 'Jacob')): p.fill('#nm', n); p.press('#nm', 'Enter'); p.wait_for_selector('#shareMe'); cs.append(p.inner_text('.code'))
    x.fill('#fc', cs[1]); x.click('#addPal'); x.wait_for_selector('#pal-' + cs[1]); x.goto(f'http://localhost:{PORT}/clash/#keepup'); x.reload(); x.wait_for_selector('#nm'); x.press('#nm', 'Enter'); x.wait_for_selector('#ask-' + cs[1]); x.click('#ask-' + cs[1]); y.goto(f'http://localhost:{PORT}/clash/'); y.reload(); y.wait_for_selector('#in-' + cs[0], timeout=25000); check('the friend gets asked', 'wants to play' in y.inner_text('#in-' + cs[0])); y.click('#in-' + cs[0]); y.wait_for_selector('.ku-seats'); x.wait_for_selector('#ku-go:not([disabled])'); check('and they’re both in', 'Jacob' in x.inner_text('.ku-seats'))
    check('no errors', not errs, errs[:4]); print(len(bad), 'failed'); b.close()
srv.kill(); sys.exit(len(bad) > 0)
