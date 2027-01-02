# CLASH online (multiplayer card game)

- Built from CLASH's own source: `node build.mjs` copies the rules, screens and look out of /home/claude/clash/index.html, adds online.js, writes page/index.html (+ page/pics). Screens know about seats through `mySeat` / `may()` in CLASH (null = one shared phone).
- Server: fn/table.js (all rules of an online game), fn/index.ts (tables). Pack: `npx esbuild fn/table.js --bundle --format=esm --minify --charset=utf8 --target=es2022 --outfile=deploy/table.js`, then deploy_edge_function name `table`, verify_jwt false (it checks the publishable key and each seat's own key). `content` can be `sha256:<hash>:<path>`.
- Supabase project CLASH `nrwpyjhnitxgrujpxmil` (free, us-west-1). Tables games, results: no access for phones, only the function. Trigger private.tell_phones broadcasts every saved move on `clash:<CODE>`. realtime.messages has no partitions until the first phone connects, so the first live updates may be missed; the page asks every 8 s anyway.
- Leftovers from testing on the real project: one game "Test A"/"Test B" and the pg_net extension. My cleanup asked him to approve and got no answer.
- Tests: sim.mjs (random games against the rules), e2e.py <players> <WxH> [snap] [seed] (whole games between separate phones, against mock.mjs), extra.py (bad connections, reloads, quiet players, removals). Build for them with API=http://localhost:8787 OUT=.test/index.html.
- Pictures: emblems only. His 37 character pictures and the hammer are replaced by stand-ins from rework/emblems, because the page is public. If he says yes, put his in page/pics as <id>.webp (originals in /home/claude/roster) and rebuild.

## Still to do
1. He makes a public repo `leaveszack-design.github.io` (asked twice). Then add_repo with push, put page/ in it as clash/, push, check https://leaveszack-design.github.io/clash/ in the cloud browser with two tabs (live updates!).
2. Add a "Play online" button on CLASH's Cards tab and update CLASH (its source already has the seat changes, not live; live is 1798320385-0440 = /tmp/v14-arrows.html).

## Live (Dec 26, 22:45 UTC)
- Page: https://leaveszack-design.github.io/leaveszack-CLASH/ (repo leaveszack-design/leaveszack-CLASH, commit 82a6f85 on main and gh-pages; clone at /home/claude/leaveszack-clash). To update: `node build.mjs`, copy page/. to the clone's root and changed sources to source/, commit, push main, then push main:gh-pages. Pages takes about a minute.
- CLASH artifact 1798324849-a7dd = /tmp/v15-online.html, has the Play online button (#online) on the Cards tab.
- Checked for real with two tabs: start, join, dice, draft, veto, call off, leave, live updates arriving without asking. Results table: right columns, server can save, never actually written to yet.
- Not checked: a whole game on the real server, a real phone, an iPhone.
- His three older fights were gone from the live data at 22:41 (deleted between 21:26 and then, every path asks first). Copies: /home/claude/rework/backup-3-fights-dec26.json. His current fight: my4xk2g3noq8.
- Leftovers on Supabase: lobby MTNC (the server clears it by itself after three days) and the pg_net extension.

## Dec 26, 10:55 pm: sounds, Young Avengers, alternate versions (all live)
- He, shaun and "Daddy" played five full online games that evening, no server errors. So whole games on the real server and real phones work.
- Online: commit 12c9f6c, function `table` v2 (deploy/table.js sha256 361bd5e4…). CLASH: 1798354340-f13f, two files now: index.html and sounds.mp3 (both from /home/claude/clash).
- 45 new characters: /home/claude/rework/new46.py (roster entry, card, which sound each move makes, for everyone). Emblems in rework/emblems/table.py, uploaded ids in ids.json. His own army my4yq6da3b6h has moves and an online emblem; its entry in CLASH wasn't touched.
- Sounds: /home/claude/sound. recipes.py (what each is made of) -> render.py <names> (measure, YAMNet's opinion) -> sprite.py (sounds.mp3 + sounds.json). Then copy sounds.mp3 to /home/claude/clash and put sounds.json into SOUNDS in index.html, rebuild, push both. If the offsets change, rename the file so an old cached one can't be played with new offsets. Sources: game-sound-effects 0.2.6 and sfx-brain-kit 1.0.1 on npm, all CC0.
- In CLASH: KIT has two more fields (basic sound, special sound); sound(), wake(), flipSound(), show(from, {code, item}, t, out). Button #hush in the battle, remembered in localStorage clash-hush.
- Checks: noise.py (every phone hears the same fight), noise2.py (hits sound when they show, button works; its "finished after 20 turns" fail is on purpose), rework/bycard.js + bycard.py (win rate of every card). saga.py, teams.py, armies.py, grey.py, dead.py expect the old roster: run them with backup-3-fights-dec26.json copied over live.json, then put live-160.json back.
- I can't hear: loudness and what a recognizer hears were checked, not taste.

## Dec 27, 4:10 am: Random button (all live)
- tapAny() in CLASH taps one of the cards on screen (never one that's picked or out; a new leader comes from the team if it has anyone else). Button random(id): location, leader and Bring in pop-ups, the draft (opens the card, he still taps Draft), the map vote (votes for one of the three). Online's acts has `random: tapAny`. No server change.
- When a fight starts, the leader step now shows the location with a pin, so he sees what Random landed on.
- CLASH 1798373190-463d (= /tmp/v17-random.html, base for the next update), online commit 6a87069.
- Checks: rework/random_.py <WxH>; e2e.py uses Random for every other pick and vote.

## Dec 27, 1:10 pm: boss fights, versions, trades, home turf, 10 teams, 10 items, computers, security (all live)
- CLASH 1798405053-5747. Source of the change: /home/claude/rework/p18 (patch18.py builds /home/claude/clash/index.html from base.html; rerun it, then build.mjs). For the next update copy the live index.html to a new base first. 68 new records saved (58 characters, 10 items): roster 218, items 16.
- Online: function `table` v3 (over 64 KB unminified, so the pack command above is needed), page: see git log in /home/claude/leaveszack-clash. APP (fn/table.js) goes up whenever an old page and the new server can't talk; old pages then ask to reload.
- Database: sql/harden.sql = migration private_lines_hashed_keys_and_limits, applied with his yes. games.wire names the private live line, seat keys are stored hashed, results.won, size checks, private.knocks + knock() count tries, no table or function is reachable with the public key. pg_net is still there (nobody outside can reach it; dropping it needs his yes).
- Boss kinds: boss, minions, final, ender. Health was tuned with rework/p18/tune1.js and tune2.js: the boss wins 45 to 54% of random games in every kind and size. Real people play better than random, so ask how it feels.
- Checks: rework/p18/ways.js + ways.py (all 25 versions), turn.py (story transformations), play.py (pass-and-play), rework/cards.py; online sim.mjs, attack.mjs (134 attacks turned away), e2e.py <players> <WxH> <ffa|boss> <seed> [pics], extra.py, noise.py.
- Played for real on the live site with three tabs at 1366x768: lobby, lock, boss start, dice, draft, team sheet, call off, remove, leave. A move shows up on the others in under a second. Not done live: a whole boss battle, because a finished game would land on his leaderboard.
- Can't be fixed without accounts: anyone can type any name on the leaderboard. A determined flood could use up the free plan's month. Only he can turn off sign-ups and Realtime's "Allow public access" in the Supabase dashboard.

## Dec 27, 2:05 pm: team-ups (live)
- CLASH source: /home/claude/rework/p19 (base.html = 1798405053-5747; patch19.py + rules19.py + screens19.py + duos.txt). /tmp/v19-teamups.html is what's live now; copy it to the next base.
- 255 pairs in duos.txt: who|who|kind|name. Kinds are MOVES crush, breach, pin, sweep, barrage, rescue. Ready from round 2, both turns, once a battle. Versions share their base's pairs. In boss games the whole crew counts as one team. Boss health raised to match.
- Server: function `table` v4, APP 4. fn/rules.js is a lean copy now (no sounds, no team-up names, no card text). 63 KB, so the next batch of characters needs the data compressed.
- Tests: p19/duo.py <WxH>, p19/kinds.js, p19/sim19.js (SMART=how often people draft for pairs), p19/tune19.js.

## Asked for on Dec 27, 1:48 to 1:58 pm, in his words
1. "try to add at least 1 version for each character. if its truly not possible, like if there really isn't another version in the comics that would work, then its okay not to make one."
2. "We'll start with just the special attacks and only the ones that you think can realistically have unique visuals, but I want you to add visuals on the screen when they're used. ... when Thor uses that ability ... it should have a lightning bolt shoot from the card and then connect to the two next to it ... I want to see how many you can actually do and make unique. Like Scarlet Witch should obviously have some. Go for all the popular characters"
3. "a character that I want in this is Shang-Chi. So add Shang-Chi and also, just for the hell of it, add like 10 more characters that you think could be in here."
4. "add 25 more maps ... small maps like just buildings, even if we already have the city that they're in, that's okay ... Planets are also okay ... 25 more with backgrounds, and then change it so I kind of want the selection process to be more like how Super Smash Bros. Has all the maps and then everybody just clicks on one ... maybe there's only ever 6 on screen at once, or however much would fit to where you can see the backdrop and the name, but like it's not too small, and then the rest you could just scroll through ... Make sure that I can scroll down and it doesn't click on anything. Like it recognizes that I'm scrolling."
Told him the order: team-ups live, then these.

## Dec 27, 6:20 pm: visuals, 26 maps, boss fix and a version of everyone (all live). Nothing on his list is left
- CLASH artifact 1798423590-520e = /home/claude/rework/p23/done.html: 210 files (index.html, sounds.mp3, maps/*.webp, pics/*.webp). New pictures go in as files with publish_files. 411 fighters saved.
- Online: commit 67d0f0c, function `table` v8, APP 8. server/table.js sits in his repo and deploy/index.ts imports it from raw.githubusercontent.com pinned to that commit, so the order is: build, commit server/table.js, put the commit in deploy/index.ts, deploy, then `bash ship.sh "what changed"`.
- Boss: gets 10% of a card's health back for each one it knocks out, and has one move only bosses have (BOSSES). Bosses don't get the 60% refill when they turn. ALONE evens out the 20 gods. Wins 52 to 61% of simulated games in every kind and size.
- Attack visuals: F.* and LOOKS in CLASH (S = the field, S.cx its middle). 27 new drawings came with the versions (p23/fx-j.js), the other versions reuse older ones in their own colors. Film them with p23/film23.py, time them with p20/perf.py (ONLY="ids").
- Maps: 39, everyone picks from all of them, six or so on screen. noSlips() is what keeps a scroll from counting as a tap. Backdrops are 1280x720.
- Versions: p23/versions.py (182 lines, facts and challenges), p23/patch23.py builds the page from p23/base.html. Only Blurp has none: he's from the movies. They're in WAYS and KIT, nobody drafts them, Random skips them. The long lists load only the pictures near the screen (late()).
- New challenge tests in TESTS: dealt, hits, struck, duo, gods. p23/ways.py shows how often each one happens (odinforce-thor almost never, he needs Doom on the other side).
- Checks to rerun after a change: clash-test/run.py, rework/cards.py, boss/boss.py, p19/duo.py, p22/maps.py, group.py, back.py, random_.py, cardplay.py, p23/look23.py; online sim.mjs, attack.mjs, e2e.py, extra.py, noise.py.
- Not checked: his real phone, a whole boss game on the live site.

- Dec 28: CLASH has story mode now. `build.mjs` pulls its pieces in through `route()` and `go()`, which adds about 45 KB the online page doesn't use. It still builds. Cut them out, or use them, the next time the online page ships.

## Dec 28, 5:30 pm: main menu and chapter 2
- The page opens on a real main menu: Marvel Clash, Single player (the campaign), Multiplayer (the card game). `menu()`, `lobby()` and `route()` in online.js. The address says where you are: nothing is the menu, #multiplayer, #tiers, #story, #story-…, #lore-…, and four letters are a game. Opening the plain address no longer drops you into a running game: the menu has a gold "Back to your game" button instead. Reloading inside a game still stays in it.
- title.webp and title-wide.webp are painted by /home/claude/rework/p26/art/title.js (`python3 draw.py titlep titlew`).
- Paintings and voices come in bundles (p26/bundle.mjs), because CLASH's artifact holds 512 files at most: story/<chapter>-<n>.json is name -> webp in base64, voice/<n>.mp3 is several scenes one after the other. `/home/claude/rework/put.sh` puts a finished build into /home/claude/clash.
- build.mjs stops if a name in online.js is also a name in CLASH (it was `heard`, and chapter 2 wouldn't open).
- His movie clips never go on this page (`CLIPS` is off). The two scenes are comic pages here.
- Checks: story.py <WxH> bucky|cube|wade|logan [from=<beat>], e2e.py, extra.py, /tmp/menu.py.

## Dec 28, 6:10 pm: chapter 1 has voices, music and its own sounds
- score.js in p26 decides the music: SCORE says [music, place] for a scene, and it stays on until a later scene asks for something else. `soundtrack()` runs on every draw and every tap, and does nothing if it's already playing.
- The tunes are loops made by /home/claude/music/loop.py (music) and bed.py (places). loops.json says where each one goes round.
- People shout in fights: barks-<chapter>.json, called <hero>~start/hit/down/won and a number.
- A panel's own sound sits in the scene's voice file, called ~ and the panel's number.


## Dec 28, 7:20 pm: Mystique and the twins made fair
- He said the Mystique fight was impossible. His own save (21 points, no bandages left) won it 37-50% (loose player). Scales now: raven [2.4,3.2], works [2.4,2.8], busy [3.6,3.2], through [2.6,2.1]. The rest of chapter 2 with his save: 83% and up.
- Lesson: tune.mjs plays with random builds that still have packs. Check a chapter with the real save too: /tmp/ahead.mjs did it (from his `past` on, spending the points he'll earn).
- 7:36 pm: the robots on the roof showed up as his Sentry card (same id in the roster). `actor()` now ignores the roster for anybody the story painted itself (`art`). He asked to keep the roof's difficulty. Live commit f0dc2c2.

## Dec 28, 11:20 pm: chapter 3, Captain America, all of it
- Same pieces as chapter 2, nothing new on the server. The page only gets chapters that are finished (`MINE` is off here, and a chapter with `more` stays hidden).
- Checks: story.py cap (412x840), cap2 (360x640, other picks), wade, bucky: every fight, minigame and choice, the ending saved, no errors. It counts what the road really has now, not a number written in the test.

## Dec 29, 4:15 am: chapter 4, Ultron, plus friends and the menu tune
- Chapter 4 whole: two roads, eight endings, 59 voice bundles. The Stark clips are comic pages here (CLIPS off).
- build.mjs now stops if a story button's code stayed behind (the "Keep going" button on a big moment did nothing). New story buttons go in TALE.
- Friends: fn/friends.js (profile = a name and a six-letter code; the key stays on the phone), tables people, pals and invites (migration `friends`), function `table` version 9, server file from commit 2a94898. Tests: friends.mjs, pals.py <WxH>.
- The main menu has a tune (page/music/menu.mp3) and a sound button.
- Checks: story.py ult|ult2 (412x840), pals.py at 412, 360 and 1366, attack.mjs, sim.mjs.

## Dec 29, 6:20 am: chapter 5, X-Men: The Phoenix
- The whole chapter, nothing new on the server. Four endings, 13 fights, 4 minigames, 52 voiced scenes. New here: if there's no save of chapter 4 on this phone, it asks how that one ended or tells you what you missed (`missedIn`, `tellIt`; the pages are in chapter 4's `ways` and `recap`).
- CLIPS in CLASH is a table of upload ids now; build.mjs turns the whole table into `false`, so the ids don't come over.
- Checks: story.py phx (412x840, "yes, somewhere else") and phx2 (360x640, "no, tell me"). story.py only plays wild every second try now: always wild made it lose the same fight fifteen times.

## Dec 29, 9:10 am: chapter 6, Avengers vs. X-Men
- The whole chapter, nothing new on the server. Four endings, up to 13 fights, 5 minigames. It went up without voices, because the ElevenLabs credits ran out.
- Checks: story.py avx (412x840, "yes, somewhere else") and avx2 (360x640, "no, tell me"), 0 failed. avx2 failed once: the test picked "keep" at the last choice because the word was in its list for an earlier one; it takes the last match now.

## Dec 29, 10:00 am: chapter 6 has its voices
- 592 lines in 65 scenes, recorded on his second ElevenLabs account. Voices only: nothing else changed.
- Checks: story.py avx (412x840) and avx2 (360x640), both 0 failed, and story.py wants voices for chapter 6 too now.

## Dec 29, 11:05 am: chapter 7, Strange and Wanda
- The whole chapter with its voices (756 lines in 66 scenes), nothing new on the server. Two roads, four endings, 12 fights, 4 or 5 minigames.
- 27 moves that used to share one plain look have their own now.
- Checks: story.py str (412x840, "yes, somewhere else") and str2 (360x640, "no, tell me"), 0 failed. story.py tries random moves after 40 turns in one fight, because the lake starts over until somebody sits down.

## Dec 29, 12:15 pm: his story from the Claude app, on his online profile
- He asked for the same story progress on the link as in CLASH. `pals` hands a waiting save (`parcel`) to the profile's owner until the phone says it had it (`had`); the page's `unpack` puts it in this browser. Chapters where this phone found more endings stay as they are.
- The save itself is in `deploy/parcels.js` ({<friend code>: {id, runs}}), only inside the function, never in the repo. To bring over a newer one: read `runs` from CLASH's database, new `id`, deploy `table` again with both files. Leave out chapters he's further along with online.
- One way only: the Claude app can't reach this server, and the page can't reach the Claude app.
- Function `table` version 10, server file from commit d6bdd9f. Tests: friends.mjs (only the owner gets it), parcel.py <WxH> <runs.json>, pals.py, attack.mjs.

## Dec 29, 1:50 pm: chapter 8, Fantastic Four
- The whole chapter with its voices (513 lines in 60 scenes), nothing new on the server. One big choice in the middle, four endings, 12 fights, 5 minigames.
- Full-screen transformations and several pages of chapters 4 to 8 are repainted: they show the moment (an empty throne, a dam giving way), never a Marvel character.
- The voices of chapters 1 to 4 are 48k now, like the others.
- Checks: story.py ff (412x840, "yes, somewhere else") and ff2 (360x640, "no, tell me"), 0 failed. (ff said 2 failed at first: my expected numbers were a guess, 12 fights is right.)

## Dec 29, 2:15 pm: more repainted pages
- About 65 pages of chapters 3 to 7 are repainted, so nobody in them looks like a Marvel character: plain clothes, a hat and a scarf, a hood, a plain gray glove, a round sun of fire. The story's words haven't changed.

## Dec 29, 4:15 pm: chapter 9, Guardians of the Galaxy
- The whole chapter with its voices (656 lines in 72 scenes), nothing new on the server. One big choice in the middle, six endings, 12 fights and 4 minigames on either road, a lore page.
- Small phones (up to 380 px wide): the title at the top of a scene is a bit smaller, so a long word doesn't end up behind "Who's who".
- In CLASH, the picture bundles of chapters 1 to 3 are uploads of the artifact now (`AWAY` in ui.js, /home/claude/rework/away.json), because one version holds 256 MiB. This page has none of that: `build.mjs` empties the table, and every bundle is a file in `story/`.
- Checks: story.py gog (412x840, "yes, somewhere else") and gog2 (360x640, "no, tell me"). They found two skills without a sign (fixed, and checked for every skill now).
- 4:15 pm: function `table` version 11, only `parcels.js` changed (his save from CLASH as of 3:39 pm, id `dec29-2`; chapter 4 finished with four endings).

## Dec 29, 7:55 pm: chapter 10, Black Panther
- The whole chapter, nothing new on the server. One big choice in the middle, four endings, 17 fights and 5 minigames on either road, a lore page. From this chapter on, people from the comics are dark shapes, never drawn.
- Voices on the main road only (856 lines in 94 scenes, 48k). The other road's and endings' lines have none yet: his ElevenLabs credits ran out for the month (about 7,500 are missing, they're back on January 29).
- The voice bundles are sorted by chapter number now, so a new chapter only adds bundles at the end and the old files stay the same in git.
- Checks: story.py bp (412x840, "yes, somewhere else") and bp2 (360x640, "no, tell me"), 0 failed.

## Dec 29, 10:05 pm: chapter 11, Thor
- The whole chapter, nothing new on the server. One big choice in the middle, four endings, 15 fights and 7 minigames on the main road, a lore page. No voices yet (about 20,000 ElevenLabs credits, they're back on January 29).
- The narrator's boxes have the class `mas11`: `phone` was taken by the card game, and turned every full page of the story black.
- One minigame (`line`) has `hush: 1`: no prize and no result page, the story goes straight on.
- Checks: story.py th (412x840, "yes, somewhere else") and th2 (360x640, "no, tell me"), 0 failed.

## Dec 30, 2 am: Ragnarok, the first side campaign (chapters 1 to 4)
- Built in its own chat. He asked for it to go into the app, so keep it in every update. Don't tell him what happens in it.
- It's one `{ block }` of script in CLASH's page, from `/* ==== Ragnarok, a side campaign.` to `/* ==== end of Ragnarok ==== */`, right before `/* ---- Start ---- */`. A copy of it is `source/ragnarok.js`. CLASH 1798623523-7b3a has it (and Spider-Man's block next to it). If CLASH is built from its own source files, put the block back in at that spot before anything goes up.
- Pictures: `story/rk*.json` (42 bundles, every card picture is in `rk-cards.json`) and five `story/rk*.webp`. In CLASH's artifact the bundles are uploads, named in the first line of the block (`Object.assign(AWAY, …)`). `build.mjs` drops that line, because here they're files. They have to be in /home/claude/clash/story, or the next build leaves them out.
- `build.mjs` takes any side campaign: a block right after a comment with "a side campaign." in it. It goes in at the end of online.js, where it says "Side campaigns join here", because it needs the page's own `acts`. The saves are read after that now, so a side campaign's are read too. New package: `npm i acorn-globals`.
- No voices in it, on purpose. It uses CLASH's music.
- Checks: without a side campaign the new build gives the same page as before. With it: every tab, all four chapters opened with the page's security rules on, saving and reloading, and chapters 1 and 4 played from start to end on the website's own build. Spider-Man's campaign isn't on this page yet.

## Dec 30, 2:15 am: chapter 12, Infinity War, and Book 1 is complete
- The whole chapter, nothing new on the server. About 3 h 45, two big choices in the middle, four endings, 30 fights and 14 minigames on the main road, a lore page. No voices yet (his ElevenLabs credits are back on January 29). His clips play in his own CLASH only: here those scenes are comic pages with their own words.
- For every chapter: somebody who comes back from an earlier chapter brings the best moves they'd learned there (`carry` in rules.js), not only the three basic ones. Somebody who turns up in the middle of a fight that starts over keeps their health. A fight without a bonus for "nobody went down" doesn't break the points any more.
- Checks: story.py iw (412x840, "yes, somewhere else") and iw2 (360x640, "no, tell me"), 0 failed; th2 once more, because of the shared changes.
- CLASH's own page has the side campaigns' blocks in it (Ragnarok, and Say Something, the Spider-Man one). Other chats build them and put them in there, so before every update `/home/claude/rework/graft.py <the live index.html>` takes them out of the live page into `p26/side.js`, and `patch26.py` puts them back in right before Start.
- Their files for this page are kept in /home/claude/rework/side, and `build.mjs` copies them into the page. A side campaign in `NOT_YET` (build.mjs) stays off this page until its pictures are in there.

## Dec 30, 3 am: Say Something, the Spider-Man campaign (chapters 1 to 3)
- The second side campaign, built in its own chat. It joins by itself like Ragnarok does; only its pictures had to come along (`story/pk*`, 27 bundles and four covers, kept in /home/claude/rework/side). In CLASH they are files of the artifact, not uploads.
- `sound()` in CLASH leaves out a sound that doesn't exist. This campaign asks for two that aren't there (`flare`, `train`), and with the sound on that would have stopped the page.
- `side.py <WxH> <book id> <chapter> [last]` walks through one chapter of any side campaign on this page's own build: every scene, every fight, every minigame's start, the lore page. Ran it for pkspider 1, 2, 3 and ragnarok 1, 0 failed.

## Dec 30, 2:50 am: three pictures
- Chapter 5 (Jean asleep in the gold light: one of her arms came out of the wrong shoulder), chapter 7 (the drawing on Stephen's desk) and chapter 8 (the glove on the knee is the plain gray one now, like everywhere else). Every picture of chapters 5 to 9 has been looked at one by one.

## Dec 30, 3:25 am: single player starts with a question
- Zack asked for it: Main Campaign or Side Campaign first, then the books, then the chapters. It's all in CLASH's own `storyHome` (ui.js), so the website gets it from there. The address says where you are: `#story`, `#story~main`, `#story~side`, `#story~<book id>`, and `~1` on the end for the second book in the same world (`tomes` on a BOOKS entry).
- `noOf(id, k)` is a chapter's number inside its book, `tomeOf(id, k)` is the book it's in. "Back to the book" goes to that one.
- A side campaign still puts its own cover on by looking for its name in what `storyHome()` returns. Keep `<img src="story/cover.webp" alt=""><div><p>…</p><h1>Name` like that, or their covers are gone.
- Ragnarok chapter 5 is in CLASH, but not on here yet: this build used the four chapters from before (`PAGE=<file> node build.mjs` builds from another copy of the page). Its own chat still has to bring its pictures.

## Dec 30, 3:35 am: Ragnarok, chapter 5 (the last one)
- The whole campaign is here now, five chapters, the same block as in CLASH (1798629294-3577). Don't tell him what happens in it.
- Built with this build.mjs from CLASH 1798629294-3577. Its four-chapter version came out byte for byte the same as commit 8969a31 first, so nothing else has changed.
- New files: `story/rk5-*.json` (16) and `story/rkch5.webp`; `story/rk-cards.json` has changed. **Before the next build, copy `story/rk*` from this repo into /home/claude/rework/side/story**, or that build puts the old cards back and leaves the new pictures out. `source/ragnarok.js` is the block as it is now.
- No voices in it yet, on purpose. It uses CLASH's music.
- Checks on this build: main menu to Side Campaign to Ragnarok to every chapter and back, with the page's security rules on, and chapter 5's whole ending. The build before it: chapter 5 from start to end. In CLASH: all four roads at 412x915, one at 360x640.

## Dec 30, 5:20 am: Book 2, chapter 1: Ten Rings
- Main Campaign now asks which book: Book 2's first chapter is here. Inside, it's chapter 13 (`story/13-*.json`, save `clash-tale-earth-2244245-13`), and `noOf` makes it chapter 1 on the screen. Don't tell him what happens in it.
- Ten new tunes, six new sounds, no voices yet (his voice credits come back on January 29).
- A name to stay away from in story code: `start`. It's one of CLASH's own, and using it for something else pulled the whole roster editor into this page. `build.mjs` stops with "buttons that would do nothing" when that happens.
- `story.py` knows the new single player screens, and has roads `tr` and `tr2` for this chapter. `side.py` doesn't yet.
- The friends page needs nothing: the server already takes chapters up to 24.

## Dec 30, 5:50 am: Ragnarok, the mead hall and what he left out
- Zack asked for both. The mead hall (`#story~ragnarok~hall`) is where every minigame from the campaign that's got something to win can be played again for a high score, with names. Six things are hidden in the chapters' pictures, and each of them opens a short memory (`#story~ragnarok~left`). Don't tell him what's in them.
- It's all inside Ragnarok's block (CLASH 1798637364-6a05), as one more book, `ragmem`, that never gets onto the shelf. Saves: `clash-tale-ragmem` to `-6` are the memories, `-7` is the hall (what's been found, which tables are open, every score).
- **Friends see each other's best scores.** They ride along in the profile's `story` as chapter `99`, so nothing's new on the server: `storyOf` keeps it as it is. It keeps 24 chapters, and 99 comes last, so raise that 24 before Books 1 and 2 have more than 23 between them. The block also changes the sentence under "Make my profile", so that it says what gets sent.
- `Who's who` was empty in all of Ragnarok, and now it isn't.
- New files: `story/rk-hall.json`, `story/rk6-*.json` (6), `story/rkhall.webp`, `story/rkmem.webp`; eight other `story/rk*.json` have changed. **Before the next build, copy `story/rk*` from this repo into /home/claude/rework/side/story.**
- Built with this build.mjs. CLASH 1798635957-c9ab gave this repo's last page byte for byte first, but only after a local name in chapter 13's minigames was changed: `const start = e =>` is still in CLASH's live page (the handler for `pointerdown`), and it pulls the roster editor in, the way the note above says. It's the CLASH chat's, so I left it alone in CLASH.
- The lore page's last heading ("What carries into the next book") says "What carries on" for Ragnarok again.
- Checks: on this build, with the security rules on: the hall, a game with a score that's still there after a reload, finding something, its memory. On a build that a test can reach into: all six memories, the end of chapter 5, and two friends on two phones with the stand-in server. In CLASH: all five chapters, every table, every memory, at 412x915; the hall and the memories at 360x640 too. No real phone.

## Dec 30, 7:10 am: the mode is a dropdown, and one of them is "Whatever I want"
- Zack: "instead of making it random, make it a drop down menu and have one on there that just says whatever I want, so I can just choose whoever I want on each side." It's in CLASH (1798641751-c93f) and here.
- The change is one file on the CLASH side, `p26/modes26.py`. Two new entries in `FORMATS`, `free` and `freeboss`, have a `true` at the end: one side gets filled at a time, it can stop early (`enough`), there are no tiers, vetoes or trades, no dice without a boss, and other versions of people can be picked. The first card the boss's side picks is the boss, and up to two more fight next to them.
- On the server: `reroll` is gone, `kind` picks the mode (anybody at the table can), `enough` ends a side. `APP` is 9, so pages from before get told to refresh.
- Fixed at the same time: four story styles (`.hands`, `.sub`, `.crew`, `.shot img`) also reached the card game and the planner. The team rows sat on top of the Pass button in every draft, and the Power tiers page had no title and no back arrow. They're wrapped in `:where(.toy)`, `:where(.subs)` and `:where(.lore)` now. **`python3 clash.py` in p26 finds the next one: run it whenever a story style is added.** A side campaign's styles start with their own letters, so those are fine.
- Checks: 600 random games on the server's rules (346 of them with the new modes), 162 ways to cheat, whole games between separate phones for `free`, `freeboss`, `ender` and `ladder`, and three whole games in CLASH.

## Dec 30, 8 am: Book 2, chapter 2: The Menace, and the pictures of Say Something 4 and 5
- Book 2's second chapter is here (Spider-Man, told by J. Jonah Jameson on the radio). Inside, it's chapter 14 (`story/14-*.json`, save `clash-tale-earth-2244245-14`). Don't tell him what happens in it. Eleven new tunes, no voices yet.
- **Put right:** the page of 7 am already had Say Something's chapters 4 and 5 in it (the Spider-Man chat had added them to CLASH, and this page gets built from CLASH), but their pictures weren't here, so both of them ran without any. All 19 `story/pk4-*.json` / `pk5-*.json` and `pkch4.webp`, `pkch5.webp` are here now, byte for byte what CLASH has. Both chapters are played through on this build with `side.py`: nothing's missing.
- **Before every build, compare the picture lists:** a side campaign's `AWAY` list in CLASH against `/home/claude/rework/side/story`. `python3 /home/claude/rework/fetchside.py` says what isn't there; `read_asset` with the ids from the list gets it.
- `pkch4.webp` is changed in one thing: the night man had three hands. If the Spider-Man chat sends its own copy again, the third hand's back, so fix it in its source.
- On a wide screen, the full pages were always cut out of the middle of a tall picture, and that took a lot of heads off. `p26/wide.py` now works out where to cut for each picture (`WIDE` in the page), and a page can still say so itself with `fy`. Phones aren't touched.
- `story.py` has roads `jj` and `jj2` for this chapter, `shelf.py` and `side.py` know the shelf with two books. `side.py`: one at a time, both runs use the same port.

## Dec 30, 9:50 am: "Claim all" on the skill trees
- Zack: "can you just add a claim all button for when we have a lot of points?" It's next to the points on somebody's skill page, in every campaign, as soon as the points buy two skills or more. It's in CLASH (1798652293-3cf4) and here.
- `claimFor` (p26/ui.js) says what gets learned: the path that the person has the most of already, all the way down, and then the next one, until nothing's left that the points would buy. `claimAll` (p26/acts.js) learns it. The moves that he picked himself stay; free places go to the best new ones. "Take every point back" undoes it, as before.
- `build.mjs`: story buttons have to be in the list `TALE`, so `claimAll` is in there now.
- Checks: everybody's tree with every number of points from 0 to 75 (10,792 tries), the page at three sizes, and two chapters and a Ragnarok chapter played through here with the button in use.
- `sounds.mp3` has three more sounds at its end. Nothing uses them yet.

## Dec 30, 10:35 am: the story picks who's in most fights
- Zack: "for most of the fights, can you go ahead and make it so instead of me choosing who the characters are in the fight, you just choose who it is, so it's using, like, who makes the most sense? Still let me choose their abilities and stuff … If there's some fights where it doesn't really matter, then yeah, let me choose." It's in CLASH (1798655451-ebff) and here.
- A fight's plan can have `who: [ids]`, first to last: with more people than places, the first ones that there's room for go (`able` in p26/ui.js), and nobody can be swapped. A fight without `who` lets him pick, as before. **New fights: use `only` or `who`, and leave both out only where it doesn't matter who goes.**
- 46 fights in chapters 1 to 6 and 9 have it now. He still picks in five: the Danger Room, both big brawls at the table in Ultron, "Everybody" on the moon, and the street sweeper on Xandar. `node choice.mjs` in p26 lists all of them, on every road.
- Checks: 43,000 fights walked through in the real page, on many roads, side campaigns too; win rates before and after with thousands of played fights (two fights in chapter 5 are a little easier now, because their new teams did worse); chapters 5 and 9 played through here.

## Dec 30, 11:20 am: Book 2, chapter 3: Pass Her Here (X-Men)
- It's in CLASH (1798657045-66c2) and here. Tale number 14, save `clash-tale-earth-2244245-15`, picture bundles `story/15-*.json`, sources `p26/book15*.js`, `rules15.part.js`, `look15.*`, `toys15.js`, `lore15.part.js`. Nothing in this note says what happens in it: he plays it himself.
- 12 fights, 8 minigames, 7 choices on the longer road, four endings, about an hour and a half. No voices yet: the credits come back on January 29.
- It asks how chapter 2 of this book and the rest went if there's no save, like the others.
- `story.py` has roads `ph` and `ph2` for it. A fight that takes a second try counts once now.
- Seven picture bundles of chapters 1, 4, 5 and 6 are new, because of who goes into which fight since this morning. Same pictures, packed differently.
- Checks: played through here on both roads at 412x840 and 360x640, in CLASH on five more, every fight a few dozen times by the computer, every picture looked at for hands and legs, on a phone and on a computer screen.

## Dec 30, afternoon: Book 2, chapter 4: Doom Makes Pancakes
- It’s in CLASH (1798667479-ea37) and here. Tale number 15, save `clash-tale-earth-2244245-16`, picture bundles `story/16-*.json`, sources `p26/book16*.js`, `rules16.part.js`, `look16.*`, `toys16.js`, `lore16.part.js`. Nothing in this note says what happens in it: he plays it himself.
- 7 fights, 6 minigames, 7 choices, four endings, a bit over an hour. The lighter one of this book. No voices yet: the credits come back on January 29.
- It asks how chapter 3 of this book and the rest went if there's no save, like the others.
- New in the story's rules: a fight can be about losing (`lose`), about being quiet (`hushed`), with borrowed moves (`swap`), or with numbers a thousand times as big (`tall`). A fight that's lost with somebody still standing used to show the page for a won one; that's fixed (`endFight` in p26/ui.js).
- `where` on a beat or a page: a line at the top that says where you are. On wide screens it now sits over the picture instead of between the picture and the words (Pass Her Here has a line like that, too).
- `sounds.mp3` has two more sounds at its end. Six picture bundles of Infinity War are new.
- `story.py` has roads `dm` and `dm2` for it, `shelf.py` knows four chapters.
- Checks: played through in CLASH on six roads at 360x640, 412x840 and 1280x800, with and without earlier saves, every fight a few dozen times by the computer, every picture looked at for hands and legs, on a phone and on a computer screen.
- Still ahead: CLASH as an artifact holds 512 files at most and this makes it 492. Before the next chapters the music has to move to uploads there, like the picture bundles did. This site doesn't have that limit.

## Dec 30, 4 pm: Hold Back, chapter 1 (a new side campaign)
- Zack asked for it: his Viltrumite story, on an Earth of its own. Chapter 1 is in CLASH (1798675080-c8ca) and here. Nothing in this note says what happens in it: he plays it himself. More chapters come from the same chat.
- It's one `{ block }` like the other side campaigns, from `/* ==== Hold Back, a side campaign.` to `/* ==== end of Hold Back ==== */`, right before `/* ---- Start ---- */`. A copy of it is `source/holdback.js`. All of its names, ids, files and styles start with `hb`. Save: `clash-tale-holdback`.
- **Its animated scenes aren't videos.** The block has a small 3D engine in it (WebGL2, about 230 KB) that draws them live, and that's why they're sharp on any phone and small to load. They need `story/hb-people1..3.json` (the people), `story/hb-earth.webp`, and one `story/hb-<name>.mp3` each. Four of the five minigames are played in the same picture. A phone without WebGL2 gets the words to read instead.
- The people, the island and the machines are all made up for this. Anybody that Marvel or Image owns is never drawn: they're a paper hat, a pair of hands, a voice.
- **In CLASH its files are uploads** (its own `Object.assign(AWAY, …)`), and only `story/hbcover.webp` and `story/hbch1.webp` count toward the 512. That makes it 494. An upload can't be an mp3, so there the music is the same mp3 as text in a .json (`song` in the block reads both). Here it's plain mp3 files.
- **Before the next build, copy `story/hb*` from this repo into /home/claude/rework/side/story**, or that build leaves its pictures and films out.
- `build.mjs` hasn't changed. It wants a side campaign's buttons written out inside `Object.assign(acts, {…})`, not in a constant of their own.
- Checks: the page from before came out byte for byte first. On this build, with the security rules on: from the start to the first fight, and from the last fight to the lore page, by pressing buttons only. In CLASH: the whole chapter down all three roads at 360x640 and 412x915, all five minigames with real fingers, every fight a few hundred times by the computer, and the films measured for flashing (there's a way to play them without). No real phone, and nobody's listened to the music.

## Dec 30, evening: Book 2, chapter 5: Civil War, and the Tower
- **Civil War** is in CLASH (1798679095-08b4) and here. Tale number 16, save `clash-tale-earth-2244245-17`, picture bundles `story/17-*.json`, sources `p26/book17*.js`, `rules17.part.js`, `look17.*`, `toys17.js`, `lore17.part.js`. Nothing in this note says what happens in it: he plays it himself.
- Two roads, and you pick yours early on: 10 fights, 5 minigames, 7 choices and four endings each, about an hour and a half a road. No voices yet: the credits come back on January 29.
- It asks how chapter 4 of this book and the rest went if there's no save, like the others.
- New in the story's rules: `umpire`, `walks` and `pals` on a fight (rules17.part.js says what they do). `whole` on a page: on a computer a picture with writing on it keeps its shape instead of being cropped. Three new fonts (Kalam, Permanent Marker, Special Elite) are in `fonts/` with their licenses, like the others.
- Peter's age is the same in every chapter now (a few words in chapters 8, 12 and Book 2, 2).
- **The Tower** is new here: the game where people from the campaign move into your building. Its own chat makes it and puts it into CLASH as one `{ block }`, like a side campaign, hidden from the shelf of stories (book id `twrtower`), with its own card on the first single player page. Save: `clash-tale-twrtower`. Files: `story/twr-*.json` and `story/twrcover.webp`. `tower.py <WxH> [taps]` opens it here, taps about, closes the page and comes back.
- The Tower's cover has comic art from his roster on it in CLASH, and that doesn't belong on a public page. `/home/claude/rework/side-web/story/` holds the website's own version (emblem cards on the heads), and `build.mjs` copies that folder last. Look at every new picture of the other chats before a build.
- Hold Back's files are the ones that its own chat put here. Seven picture bundles of Say Something are newer (its chat had repainted a few things in CLASH).
- In CLASH, 25 of the roster's photos are uploads now, to make room. `build.mjs` empties that list here (`PHOTO`), like it does with `AWAY`.
- **A name inside a minigame that's also the name of something in CLASH drags that part of CLASH in here,** and the build stops with "buttons that would do nothing". Call it something else (`chips` in toys17.js was one).
- `story.py` has roads `cw` and `cw2`, `shelf.py` knows five chapters.
- Checks: played through in CLASH on nine roads at 360x640, 412x840 and 1280x800, with and without earlier saves, all eight endings, every minigame won and lost, every fight a few dozen times by the computer, every picture looked at for hands and legs. Here: both roads, the shelves, the Tower and the start of Hold Back on a phone-size screen, and the card game's own tests.

## Dec 30, late evening: Book 2, chapter 6: World War Hulk
- CLASH 1798691040-0e18. Chapter files `book18*.js`, save `runs/earth-2244245-18`, bundles `18-*`, 13 new tunes. Twelve fights, seven minigames, two roads with four endings each, about an hour and a half a road.
- New fight fields: `chained`, `wakes`, `mind`, `grab`, `five` (comments at the top of `rules18.part.js`). After a fight that's only for fun or can't be won (`spar`, `lose`, `grab`), nobody stays hurt.
- Every sign is in the page once now, not once per skill: the page is 1.4 MB smaller. `SIGNS` is still an ordinary object with the drawings in it.
- Self-hosted fonts: Grandstander 500 and 800 as well.
- The Tower, as its own chat has it in CLASH now (seasons, more people, more jobs), with its own cover from `side-web`.
- Deadpool's swords are drawn differently in 20 older pictures (chapters 12 and Book 2, chapter 5): the grips looked like hands.
- Tests: `story.py <WxH> hk` and `hk2`, `shelf.py`, `tower.py`, `side.py`, `e2e.py 4 412x840 ffa 5`, `sim.mjs`, `attack.mjs`, `friends.mjs`: all passed.


## Dec 30, 11 pm: Book 2, chapter 7: Who's a Good Boy
- CLASH 1798700826-6e12. Chapter files `book19*.js`, save `runs/earth-2244245-19`, bundles `19-*`, 14 new tunes. Six fights, five minigames, four endings, about an hour.
- New fight fields: `smell` (the other side's cards only show what they smell of) and `mugs` (three things that mustn't break). Comments at the top of `rules19.part.js`.
- **The drawings of the signs aren't in the page any more:** `story/signs.json` (1.5 MB), fetched the first time that one's needed. `SIGNS` holds numbers for CLASH's own signs, and side campaigns can still put a drawing in as a string. A new sign means a new `signs.json`.
- CLASH has got an Origins shelf now (books with `origin: 1`). It doesn't show here until there's one in it.
- Three chapters have got a short page after the last one. In CLASH he sees a clip there, and here it's a painted page.
- All of the roster's photos are uploads in CLASH now (`PHOTO`, empty here as before).
- The sound sprite was rebuilt (149 sounds), so `sounds.mp3` and the page belong together.
- The Tower's newest pictures and its list of texts.
- Tests: `story.py <WxH> dg` and `dg2` (new roads), `str`, `hk`, `iw`, `shelf.py` (seven chapters), `tower.py`, `side.py`, `sim.mjs`, `attack.mjs`, `friends.mjs`: all passed.

## Dec 30, 11:35 pm: Hold Back, chapter 2 (from Hold Back's own chat)
- Built from CLASH 1798701396-acf9, which is 1798700826-6e12 plus chapter 2. Only Hold Back's block, its files (`story/hb-*.mp3`, `hb2-*.json`, `hbch2.webp`, `hb-cards.json`) and the page are different.
- In CLASH one scene plays a clip of his. Here the same scene is a painted page; the clips' ids aren't in this page (`AWAY` and the clips are filled in on one line that `build.mjs` empties).
- `source/holdback.js` is the block as it went into CLASH.
- Checks: `site.py` in Hold Back's own folder, from the start of chapter 2 to its first fight and from after the last fight to the lore page.

## Dec 31, 1:15 am: Hold Back, chapter 3 (from Hold Back's own chat)
- Built from CLASH 1798701396-acf9 plus Hold Back's chapter 3. CLASH itself (1798707800-b407) also has Lanterns in it by now. That one isn't in this page: its own chat hasn't put it on the website yet, so its pictures aren't here.
- Only Hold Back's block, its files (`story/hb-*.mp3`, `hb3-*.json`, `hbch3.webp`, `hb-cards.json`) and the page are different.
- In CLASH two scenes of this chapter play a clip of his. Here the same scenes are painted pages, and the clips' ids aren't in this page.
- Checks: `site.py` in Hold Back's own folder, from the start of chapter 3 to its first fight and from after the last fight to the lore page.

## Dec 31, 2 am: Book 2, chapter 8: The First One, the Lanterns, and Origins
- CLASH 1798709607-d1ad. Chapter files `book20*.js`, save `runs/earth-2244245-20`, bundles `20-*`, 19 new tunes. Nine fights, eight minigames, five choices, four endings, about an hour and twenty minutes.
- New fight fields: `body: 1` (three people in one body with one health bar, and whoever went last is the one who can be hit) and `body: 2` (all three at once), and `blank28` (the other side's names, faces and numbers go while you fight). Comments at the top of `rules20.part.js`. The faces that you tap to let somebody else go first are the button `hand28`, so it's in `TALE` in `build.mjs`.
- `story/signs.json` is new (97 more signs).
- A minigame's start card can say where its picture is cropped (`crop` on the game).
- **Lanterns** (book id `lanterns`, prefix `lnt`, chapter 1) and **Origins** (book id `orinamor`, prefix `ori`), as their own chats put them into CLASH. The Origins shelf shows up on this site from now on.
- Hold Back's chapter 3 as its own chat brought it here.
- Tests: `story.py <WxH> fo` and `fo2` (new roads), `shelf.py` (eight chapters), `side.py 412x840 lanterns 1`, `side.py 412x840 orinamor 1`, `sim.mjs`, `attack.mjs`, `friends.mjs`: all passed.

## Dec 31, 3:20 am: Hold Back, chapter 4 (from Hold Back's own chat)
- Only Hold Back's block, its files (`story/hb-*.mp3`, `hb4-*.json`, `hbch4.webp`, `hb-cards.json`) and the page are different. Everything else is what `8f4c763` had: the page was rebuilt from the same source first, and it came out identical, byte for byte.
- CLASH itself (1798714482-9f4f) also has Origins' second chapter (Nova) and Lanterns' second by now. Neither is in this page: their own chats haven't put them on the website yet.
- In CLASH two scenes of this chapter play a clip of his. Here the same scenes are painted pages, and the clips' ids aren't in this page.
- Checks: `site.py` in Hold Back's own folder, from the start of chapter 4 to its first fight and from after the last fight to the lore page.

## Dec 31, 4:55 am: Hold Back, chapter 5, the last one (from Hold Back's own chat)
- Only Hold Back's block, its files (`story/hb-*.mp3`, `hb5-*.json`, `hbch5.webp`, `hb-cards.json`) and the page are different. The page is built from the same source as `acfcadd` was, with only that block changed.
- CLASH itself (1798721387-a9bc) now loads its Book 2 chapters from a second file (`code/story-….js`). This page is still built from the version before that. Whoever brings the newer CLASH here next has to put that file back into the page first, because `build.mjs` only reads the page's own script.
- One of the minigames plays its song in a loop (`story/hb-loop5sl.mp3`, `…lo`, `…sc`: which one depends on what you picked in chapter 3).
- Checks: `site.py` in Hold Back's own folder, from the start of chapter 5 to its first fight, from there to the last fight, and from after that to the lore page.

## Dec 31, 5 am: Book 2, chapter 9: The Age of Apocalypse, the rest of the Lanterns, and Origins: Nova and the Inhumans
- Built from CLASH 1798721387-a9bc (Hold Back with its last chapter in it). New: chapter 9 of Book 2 (13 fights, 12 minigames, 4 endings, its lore page and 24 tunes), chapters 2 and 3 of the Lanterns, two more origins, and the button-sized signs for all of them.
- **CLASH itself comes in two files now** (`index.html` and `code/story-….js`), so that other chats can still read its page. `build.mjs` reads the same game in one piece, from `/home/claude/rework/whole.html`, which `rework/put.sh` writes. This page stays one file.
- An effect that asks for a kind of particle that doesn't exist only gets a dot now (it used to stop the rest of the effect).
- The side campaigns' pictures come from `/home/claude/rework/side`, and what's different here from `/home/claude/rework/side-web`: the Tower's cover, and two pictures in `ori-v2` and `ori-v3` (the crosses are teal).
- `storyOf` on the server takes up to 24 chapters of the main campaign's two books. There are 21 now, so raise that before the last three are in.
- Checks: `shelf.py`, `story.py … ao` and `ao2` (new roads, from start to end), `side.py` for lanterns 3, oriinhumans 1 and orinova 1, `sim.mjs 600`, `attack.mjs`, `friends.mjs`.

## Dec 31, 7:30 am: Book 2, chapter 10: Somebody Else's Wanda
- Built from CLASH 1798730881-3115. Chapter files `book22*.js`, save `runs/earth-2244245-22`, bundles `22-*`, 28 new tunes. Seven fights, eight minigames, nine choices, four endings, about an hour and a half.
- New state in fights: `lig30` (as light as he likes: most hits go straight through until his next turn). `rules22.part.js` has it.
- The line that says where and when a page is has a soft dark label behind it now, in every chapter, so that it can be read on bright pictures.
- **CLASH itself has its voices as Opus now** (`voice/*.webm`, `rework/opus.py` and `voicepack.mjs`), because one version of an artifact holds 256 MiB. This site keeps the mp3s: older iPhones can't play the others, and `build.mjs` still reads `p26/out/voice`.
- In CLASH the chapter ends with a clip of his. Here the same scene is a painted page.
- `storyOf` on the server takes up to 24 chapters of the main campaign's two books, and there are 22 now.
- Checks: `shelf.py`, `story.py … wv` and `wv2` (new roads, from start to end), `sim.mjs 600`, `attack.mjs`, `friends.mjs`.

## Dec 31, 10:30 am: Book 2, chapter 11: Four Horsemen
- Built from CLASH 1798739394-4458. Chapter files `book23*.js`, save `runs/earth-2244245-23`, bundles `23-*`, 32 new tunes. Eight fights, thirteen minigames, eight choices, four endings, about an hour and a half.
- `HEROES.x.lock` can be a list now (`[[1, 2], 'why']`): those paths of the skill tree are shut for good, and turning into that person gives them the whole of the one that's left (`turnInto` in `rules.js`). Whoever's shut in like that doesn't get any more points.
- A rise can say where its picture sits on a wide screen (`fy`).
- `story/signs.json` is new (51 more signs).
- In CLASH the chapter ends with a clip of his. Here the same scene is a painted page.
- `storyOf` on the server takes up to 24 chapters of the main campaign's two books, and there are 23 now.
- Checks: `shelf.py`, `story.py … hm` and `hm2` (new roads, from start to end), `sim.mjs 600`, `attack.mjs`, `friends.mjs`.

## Dec 31, 12:05 pm: cast lists, and new names for Book 1's chapters
- Every chapter of every campaign shows its cast on its card, above the Start button. The lists are written by hand in `who.js` (CLASH's side): `id`, `id:Another name`, and `id@11` for somebody who only shows up once chapter 11 (counted from 0) of the same book is finished. Whoever would give something away isn't on them at all.
- The small faces come in one bundle, `story/cast.json`. Heroes from the roster use their emblem cards.
- Book 1's chapters that were only called after somebody have names now. Avengers vs X-Men and Infinity War keep theirs.
- A new chapter needs a line in `who.js`, and its new people need `castpics.py` to be run again.

## Jan 1, 2027, evening: Keep Up, a story for two people
- New: a side campaign that two people play together, each on their own phone: `#keepup`, a card on the Side campaigns shelf and one in Multiplayer. Five chapters in one go, seventeen in all: whoever wins a chapter decides what the next one is, so chapters 2 to 5 have four versions each. Every chapter is reading, a minigame against each other, more reading, and a fight against each other.
- Where it lives: `duo/story1.js` to `story3.js` (the words), `duo/rules.js` (which chapter comes after which, and the numbers of the fights), `duo/room.js` (the server's side), `duo/ui.js`, `duo/toys.js` and `duo/style.css` (what you see), `duo/fair.mjs` (how often each side wins). Pictures are in `page/duo/`, and its nine tunes start with `ku`.
- The story is saved on the phone of whoever starts it (`localStorage['clash-duo']`) and nowhere else. A room on the server only holds where the two of them are, and goes after 72 hours like every other game. Going on with the story opens a new room and closes the old one.
- The server never tells one phone what the other one has picked before both have (`see` in `duo/room.js`). A minigame's score is whatever the phone says it is: fine between friends, not for strangers.
- `APP` is 10 now, so the page and the server have to go live together.
- **Fixed: the voices didn't play here** from Dec 31, 7:30 am (the update with chapter 10 of Book 2) until now. The build had taken CLASH's own voice files, which are `.webm`, and this page asks for `.mp3`. `build.mjs` takes the mp3s again, and stops if one is missing.
- Enter in the name field works on that page, too, and an invite says "wants to play".
- Checks: `keepup.py` on four sizes (all 17 chapters, all five endings, twice with the minigames played for real), `keepup2.py` (leaving, being taken out, a third person, a new room, inviting a friend), `attack.mjs` (77 more, for rooms of two), 400 stories straight on the server's code, `fair.mjs`, `shelf.py`, `story.py … cube`, `side.py … oriinhumans 1`, `tower.py`, `e2e.py` twice, `sim.mjs 600`, `friends.mjs`.

## Jan 1, 2027, 2:20 pm: Keep Up is where people can find it
- Its card was the last thing on Side Campaigns and on Multiplayer, below everything else. It's the first one on Side Campaigns now, above the leaderboard on Multiplayer, and the main menu mentions it. `shelf.py` checks that it's first.

## Jan 1, 2027, evening: Book 2, chapter 12: What Are You For? Book 2 is complete
- Built from CLASH 1798852652-7c5d. Chapter files `book24*.js`, save `runs/earth-2244245-24`, bundles `24-*`, 37 new tunes. Twenty fights, eighteen minigames, seven choices, four endings.
- Fixed: two people who get called into a fight from Infinity War on came without a picture. `bundle.mjs` packs them now.
- In CLASH the last scenes have two clips of his. Here the same scenes are painted pages.
- CLASH's own music files are `.webm` now. This page keeps `.mp3`, and `build.mjs` takes them from the sources instead of from CLASH's folder.
- `storyOf` on the server takes up to 24 chapters of the main campaign, and there are 24 now: raise it before a chapter of Book 3 goes live.
- Checks: `shelf.py`, `story.py … wy` (phone and computer) and `wy2` (small phone), from start to end, `side.py … ragnarok 1`, `tower.py`, `e2e.py` with three phones, `keepup.py` twice, `sim.mjs 600`, `attack.mjs`, `friends.mjs`.
