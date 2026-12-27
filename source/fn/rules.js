// Copied from CLASH by build.mjs. Change it there.
/* ---- Card game: the cards and the rules. Nothing in here touches the page. ---- */

// Everyone's card: power tier, build, speed, basic move, special move, what the special does, and what the two moves sound like.
// Build: T is tough, G hits hard but breaks, S helps the team, B is in between. First pass, from the comics; a tier picked in the app wins over the one here.
const KIT = Object.fromEntries(`ant-man|mid|B|64|Shrinking punch|Giant-Man stomp|stun|shrink|stomp
black-panther|mid|B|74|Vibranium claws|Kinetic burst|chain|claw|shockwave
black-widow|street|G|76|Stinger shot|Widow’s Bite|stun|blaster|zap
captain-america|mid|T|66|Shield throw|Avengers Assemble|rally|shield|assemble
captain-marvel|heavy|B|80|Photon blast|Going Binary|big|photon|cosmic
falcon|street|B|72|Wing strike|Redwing|pierce|wings|missiles
hawkeye|street|G|70|Quick arrow|Exploding arrow|chain|arrow|boomarrow
hulk|god|T|40|Smash|Madder and madder|rage|smash|rage
iron-man|heavy|B|68|Repulsor|Unibeam|pierce|repulsor|unibeam
quicksilver|mid|G|99|Speed punch|Blur|flurry|zip|blur
scarlet-witch|god|G|58|Hex bolt|Chaos wave|all|hex|chaos
sentry|god|B|72|Sun punch|Million Exploding Suns|big|punch|boom
spider-man|mid|B|85|Web punch|Webbed up|stun|web|webs
thor|god|B|62|Hammer throw|Chain lightning|all|hammer|storm
vision|heavy|B|60|Solar beam|Phase strike|pierce|beam|glitch
war-machine|heavy|B|48|Shoulder cannon|Everything at once|wild|cannon|missiles
wasp|mid|G|82|Stinger blast|Gone tiny|hide|blaster|shrink
daredevil|street|B|78|Billy club|Radar sense|hide|staff|sonar
doctor-strange|god|G|56|Mystic bolt|Crimson Bands|stun|mystic|chains
silver-surfer|god|B|95|Cosmic bolt|Power Cosmic|chain|photon|cosmic
human-torch|heavy|G|77|Fireball|Nova Flame|burn|fire|inferno
invisible-woman|heavy|S|54|Force push|Force field|guard|shockwave|shieldup
mister-fantastic|mid|T|50|Stretch punch|Tied in knots|slow|stretch|goo
the-thing|heavy|T|34|Rocky punch|Clobberin’ Time|big|rock|smash
adam-warlock|god|B|71|Cosmic punch|Cocoon|raise|photon|wish
blurp|street|T|44|Nibble|Eats everything|drain|bite|devour
cosmo|mid|S|59|Mind shove|Moved with her mind|guard|mind|bark
drax|heavy|T|42|Knife slash|The Destroyer|rage|knife|rage
gamora|mid|G|81|Sword slash|Deadliest in the galaxy|finish|sword|katana
groot|heavy|T|30|Branch smash|I am Groot|wall|groot|grow
kraglin|street|B|52|Blaster shot|Whistling arrow|chain|blaster|yaka
mantis|mid|S|51|Quick kick|Go to sleep|stun|kick|mind
nebula|mid|B|65|Baton strike|Rebuilt|rage|staff|servo
phyla-vell|heavy|B|67|Energy blast|Quantum burst|all|photon|shockwave
rocket|mid|G|73|Blaster shot|The big gun|pierce|blaster|cannon
star-lord|mid|B|69|Element guns|Dance-off|weak|blaster|funk
yondu|mid|B|63|Blaster shot|Yaka arrow|wild|blaster|yaka
namor|heavy|B|61|Trident|Tidal wave|all|spear|wave
original-human-torch|heavy|B|57|Flame burst|Inferno|burn|fire|inferno
spitfire|mid|G|93|Quick jab|Blitz|flurry|zip|blur
union-jack|street|B|60|Pistol shot|Silver dagger|finish|pistol|knife
winter-soldier|street|B|75|Metal punch|One shot|pierce|steel|sniper
ghost-rider|heavy|B|58|Chain whip|Penance Stare|weak|chains|curse
iron-fist|street|B|80|Kung fu strike|The Iron Fist|big|jab|chi
luke-cage|street|T|39|Haymaker|Unbreakable|wall|punch|steel
moon-knight|street|B|68|Crescent dart|Fist of Khonshu|flurry|knife|flurry
punisher|street|G|55|Rifle burst|No mercy|wild|rifle|shotgun
venom|heavy|T|56|Symbiote slam|We are hungry|drain|goo|devour
angel|mid|G|84|Diving strike|Metal wings|chain|wings|sword
beast|mid|B|70|Claw swipe|Doctor McCoy|heal|claw|heal
colossus|heavy|T|36|Steel punch|Fastball Special|big|steel|smash
cyclops|mid|B|62|Optic blast|Visor off|all|beam|unibeam
deadpool|mid|B|79|Katana slash|Maximum effort|flurry|katana|twoguns
gambit|mid|G|74|Bo staff|52 pickup|wild|staff|cards
iceman|heavy|B|53|Ice shard|Deep freeze|slow|ice|freeze
jean-grey|god|G|64|Mind blast|Phoenix fire|burn|mind|phoenix
nightcrawler|mid|G|90|Sword slash|Bamf|hide|sword|bamf
professor-x|heavy|S|45|Mind blast|Mind control|mind|mind|control
rogue|heavy|B|55|Power punch|Borrowed powers|copy|punch|borrow
storm|heavy|B|70|Wind gust|Lightning strike|chain|wind|lightning
wolverine|mid|B|71|Claw slash|Berserker rage|rage|metalclaw|rage
abomination|heavy|T|38|Slam|Gamma crush|big|smash|stomp
apocalypse|god|T|43|Energy blast|Only the strong survive|finish|beam|quake
baron-zemo|street|B|61|Sword cut|Turned on each other|mind|sword|control
bullseye|street|G|73|Thrown knife|Never misses|pierce|knife|arrow
carnage|heavy|G|66|Tendril slash|Maximum Carnage|wild|whip|roar
doctor-doom|heavy|B|54|Gauntlet blast|Kneel before Doom|weak|repulsor|hex
doctor-octopus|mid|B|57|Tentacle strike|Four arms at once|flurry|servo|scrap
dormammu|god|B|47|Dark flame|Dark Dimension|burn|fire|curse
galactus|god|T|25|Cosmic ray|Devour|drain|cosmic|devour
green-goblin|mid|G|76|Glider slash|Pumpkin bombs|chain|sword|bombs
hela|god|G|65|Necroblades|Queen of the dead|raise|katana|necro
juggernaut|heavy|T|32|Shoulder charge|Unstoppable|pierce|stomp|smash
kang|heavy|B|69|Future blast|Time loop|slow|photon|timewarp
killmonger|mid|B|72|Blade strike|Burn it all|finish|knife|inferno
kingpin|street|T|35|Crushing punch|My city|rally|punch|march
loki|heavy|G|75|Dagger throw|Scepter|mind|knife|control
magneto|heavy|B|49|Metal storm|Master of magnetism|stun|steel|scrap
mister-sinister|mid|B|58|Energy beam|Gene theft|drain|beam|gas
mystique|mid|G|75|Pistol shot|Shapeshift|copy|pistol|borrow
red-skull|mid|B|52|Pistol shot|Dust of Death|burn|pistol|gas
sabretooth|mid|B|68|Claw swipe|Fresh meat|drain|claw|bite
thanos|god|T|46|Titan punch|The Mad Titan|big|smash|quake
ultron|heavy|B|63|Energy blast|Encephalo-beam|stun|photon|robot
nick-fury|street|S|62|Pistol shot|Helicarrier strike|all|pistol|jets
maria-hill|street|B|64|Pistol shot|On my mark|rally|pistol|march
phil-coulson|street|S|56|Stun gun|Energy shield|guard|zap|shieldup
melinda-may|street|B|79|Spinning kick|The Cavalry|flurry|kick|flurry
quake|heavy|B|65|Shockwave|Earthquake|all|shockwave|quake
fitz|street|S|48|Drone zap|Night-night gun|stun|zap|blaster
simmons|street|S|50|Field scalpel|Antidote|cure|knife|gas
mack|street|T|41|Shotgun blast|Shotgun-axe|big|shotgun|axe
yo-yo|street|G|97|Quick punch|There and back|hide|zip|blur
mockingbird|street|B|74|Staff strike|Twin staves|chain|staff|flurry
lance-hunter|street|G|58|Pistol shot|Lucky shot|pierce|pistol|sniper
sharon-carter|street|B|67|Pistol shot|Undercover|finish|pistol|knife
aim|mid|S|45|Energy rifles|Mad science|weak|blaster|gas
asgardian-warriors|heavy|T|46|Swords|Shield wall|guard|sword|shield
atlantean-army|mid|B|55|Spears|The sea rises|all|spear|wave
brood|mid|B|66|Stingers|Infection|burn|swarm|goo
chitauri|mid|B|60|Energy staffs|The whole swarm|wild|blaster|swarm
doombots|mid|T|44|Blasters|For Doom|wall|blaster|robot
dora-milaje|mid|B|77|Spear strike|Wakanda forever|rally|spear|march
frost-giants|heavy|T|33|Ice clubs|Frozen solid|slow|ice|freeze
hydra|street|B|51|Rifles|Two more take its place|raise|rifle|march
iron-legion|mid|B|64|Repulsors|Air strike|all|repulsor|jets
kree|mid|B|59|Blasters|The Accuser’s hammer|big|blaster|hammer
nova-corps|mid|B|78|Nova blast|Blockade|stun|photon|shockwave
outriders|mid|G|72|Claws|Swarm|flurry|claw|roar
sentinels|heavy|T|37|Mega blast|Adapts to you|copy|unibeam|robot
shield-agents|street|B|57|Rifles|Backup’s here|guard|rifle|march
skrulls|mid|B|63|Blasters|Any face|copy|blaster|borrow
the-hand|street|G|81|Shuriken|Ambush|finish|knife|bamf
ultron-drones|mid|B|61|Blasters|Repair swarm|cure|blaster|servo
kate-bishop|street|G|73|Quick draw|Trick arrows|wild|arrow|boomarrow
wiccan|heavy|S|57|Lightning bolt|Say it till it’s true|cure|lightning|spell
hulkling|heavy|T|51|Claw slash|Excelsior|big|claw|sword
patriot|street|B|67|Throwing stars|First one in|rally|knife|assemble
iron-lad|heavy|B|66|Armor blast|Rewind|raise|repulsor|timewarp
stature|mid|T|45|Giant kick|Madder means bigger|rage|kick|grow
speed|mid|G|98|Drive-by punch|Shake it apart|pierce|zip|boom
young-vision|mid|B|59|Solar beam|Walks through walls|hide|beam|glitch
kid-loki|mid|G|70|Dagger toss|Trust me|mind|knife|hex
america-chavez|heavy|B|76|Flying punch|Star portal|stun|punch|portal
marvel-boy|mid|B|83|Twin pistols|White run|flurry|twoguns|blur
prodigy|street|S|54|Borrowed kung fu|Knows what you know|copy|kick|borrow
ms-marvel|mid|B|61|Giant fist|Embiggen|big|stretch|grow
ironheart|mid|B|67|Repulsor blast|Overload|chain|repulsor|shockwave
the-void|god|B|58|Shadow tendrils|Nothing but a shadow|finish|goo|void
god-emperor-doom|god|T|49|Wave of his hand|Doom is law|pierce|hex|necro
dark-phoenix|god|B|57|Cosmic fire|Eats a star|drain|fire|phoenix
onslaught|god|T|42|Psychic blast|Every mind at once|mind|mind|control
infinity-ultron|god|B|63|Mind Stone beam|All six stones|wild|beam|cosmic
world-breaker-hulk|god|T|36|Thunderclap|Breaks the world|all|shockwave|quake
strange-supreme|god|G|55|Dark tentacles|Takes your power|copy|mystic|borrow
king-thor|god|T|41|Necrosword|The last storm|chain|katana|storm
god-of-stories|god|S|60|Green magic|Holds time together|cure|spell|wish
maestro|heavy|T|37|Crushing fist|Trophy room|finish|smash|stomp
red-hulk|heavy|T|35|Heat punch|Boiling over|burn|punch|inferno
cosmic-ghost-rider|heavy|B|71|Hellfire shotgun|Cosmic hellfire|chain|shotgun|phoenix
superior-iron-man|heavy|B|68|Liquid metal blade|Perfection for a price|weak|sword|glitch
hulkbuster|heavy|T|39|Steel haymaker|Piston hammer|flurry|steel|pistons
mighty-thor|heavy|B|67|Hammer strike|Mjolnir in pieces|wild|hammer|lightning
the-maker|heavy|B|52|Stretched blade|A thousand years ahead|slow|stretch|timewarp
hydra-supreme|heavy|T|62|Shield strike|Hail HYDRA|rally|shield|march
white-vision|heavy|B|60|Cold beam|Diamond hard|wall|beam|steel
red-goblin|heavy|G|72|Burning claws|Carnage bombs|burn|claw|bombs
old-man-logan|mid|T|53|Claw slash|One last fight|finish|metalclaw|rage
miles-morales|mid|B|84|Web kick|Venom blast|stun|web|lightning
ghost-spider|mid|G|86|Spin kick|Drum solo|flurry|kick|drums
spider-man-2099|mid|G|82|Talon slash|Paralyzing bite|slow|claw|bite
black-suit-spider-man|mid|B|83|Black web punch|The suit takes over|rage|web|goo
captain-carter|mid|T|65|Shield slam|Behind the shield|guard|shield|shieldup
sylvie|mid|G|80|Sword strike|Enchanted|mind|sword|control
he-who-remains|mid|S|50|TemPad trick|Already saw it|hide|portal|timewarp
spider-man-noir|street|B|74|Revolver shot|Out of the dark|hide|pistol|webs
ronin|street|G|77|Katana cut|Nothing left to lose|finish|katana|sword
alligator-loki|street|T|40|Chomp|Bites your hand off|weak|bite|gator
throg|street|B|74|Tiny hammer|Frog of Thunder|chain|tink|croak
my4yq6da3b6h|mid|T|58|Sonic spears|Energy shields|guard|spear|shieldup`.split('\n').map(l => { const [id, ...k] = l.split('|'); return [id, k]; }));
const TIERS = {god: ['God', 200, 40], heavy: ['Heavy', 150, 31], mid: ['Mid', 110, 24], street: ['Street', 80, 18]};   // name, health, power
const BUILD = {T: [1.25, .85], G: [.82, 1.2], S: [1.25, .9], B: [1, 1]};
const TEAM = 5, ROUNDS = 10;
const tierOf = c => TIERS[c.tier] ? c.tier : KIT[c.id]?.[0] || 'mid';
function cardOf(c) {
  const [, b, spd, basic, special, code] = KIT[c.id] || ['', 'B', 50, 'Attack', 'Power move', 'big'], [, hp, pow] = TIERS[tierOf(c)];
  return {id: c.id, tier: tierOf(c), hp: Math.round(hp * BUILD[b][0]), pow: Math.round(pow * BUILD[b][1]), spd: +spd, basic, special, code};
}
// What a move does. aim: who it is used on (foe, ally, or no one in particular). wait: which of their turns it's ready on. say: the words on the card, given the damage for a multiple of their power.
const MOVES = {
  hit: {aim: 'foe', wait: 0, say: n => `Hits one enemy for ${n(1)}.`},
  big: {aim: 'foe', wait: 2, say: n => `Hits one enemy for ${n(2.1)}.`},
  pierce: {aim: 'foe', wait: 2, say: n => `Hits one enemy for ${n(2)}. Shields, guards and hiding don’t help.`},
  finish: {aim: 'foe', wait: 2, say: n => `Hits one enemy for ${n(1.5)}, or ${n(3)} if they’re under half health.`},
  drain: {aim: 'foe', wait: 2, say: n => `Hits one enemy for ${n(1.6)} and heals by that much.`},
  weak: {aim: 'foe', wait: 2, say: n => `Hits one enemy for ${n(1.5)}. They hit 40% softer for 2 turns.`},
  slow: {aim: 'foe', wait: 2, say: n => `Hits one enemy for ${n(1.8)}. They go last for 2 rounds.`},
  burn: {aim: 'foe', wait: 2, say: n => `Hits one enemy for ${n(1.1)}, then ${n(.55)} at the start of their next 3 turns.`},
  stun: {aim: 'foe', wait: 3, say: n => `Hits one enemy for ${n(1.5)}. They miss their next turn.`},
  chain: {aim: 'foe', wait: 2, say: n => `Hits one enemy for ${n(1.3)} and the ones beside them for ${n(.7)}.`},
  all: {aim: 'foe', wait: 3, say: n => `Hits a whole team for ${n(1)} each.`},
  wild: {aim: 'foe', wait: 3, say: n => `Six hits of ${n(.75)}, spread at random over a team.`},
  flurry: {aim: 'foe', wait: 2, say: n => `Three fast hits of ${n(.8)} on one enemy.`},
  mind: {aim: 'foe', wait: 3, say: () => 'Makes an enemy hit their own weakest teammate, more than twice as hard as normal.'},
  copy: {aim: 'foe', wait: 3, say: () => 'Uses an enemy’s special as if it were their own.'},
  heal: {aim: 'ally', wait: 2, say: () => 'Heals one teammate for 70% of their health.'},
  cure: {aim: '', wait: 3, say: () => 'Heals the whole team for 30% of their health.'},
  guard: {aim: '', wait: 3, say: n => `Puts a shield of ${n(1.5)} on the whole team.`},
  rally: {aim: '', wait: 3, say: () => 'The whole team hits 80% harder on their next attack.'},
  wall: {aim: '', wait: 2, say: n => `Takes a shield of ${n(3)}. Until their next turn, enemies have to go through them.`},
  rage: {aim: '', wait: 2, say: () => 'Heals 30% of their health. Their next 2 attacks hit twice as hard.'},
  hide: {aim: '', wait: 2, say: () => 'Can’t be hit until their next turn. Their next attack hits for double and a half.'},
  raise: {aim: '', wait: 3, say: () => 'Brings back a fallen teammate at half health. If no one’s down, heals the team a little.'},
  // items: one use in a battle
  bolt: {aim: 'foe', say: () => 'Lightning hits one enemy for 80 and the rest of their team for 20.'},
  snap: {aim: 'foe', say: () => 'Wipes out one enemy. It costs whoever snaps half their full health, even if that kills them.'},
  wish: {aim: '', say: () => 'Heals the whole team for half their health and clears anything bad on them.'},
  curse: {aim: 'foe', say: () => 'A whole team burns for 10 a turn for 3 turns and hits 40% softer for 2. The reader loses a fifth of their health.'},
  sever: {aim: 'foe', say: () => 'Cuts one enemy for 110, through anything. They can’t be healed for the rest of the battle.'},
  nullify: {aim: 'foe', say: () => 'Erases one enemy. Whoever fires it goes too.'},
  relic: {aim: 'foe', say: () => 'Hits one enemy for 70.'},
};
// Items: what they do, and who has used them in the comics (Vision’s hammer moment is from the movies). Anything he adds himself works for anyone.
const GEAR = {
  mjolnir: ['bolt', 'thor captain-america storm vision loki black-widow mighty-thor king-thor throg hydra-supreme'],
  'infinity-gauntlet': ['snap', 'thanos nebula adam-warlock gamora iron-man captain-america hulk black-panther mister-fantastic doctor-doom deadpool infinity-ultron'],
  'cosmic-cube': ['wish', 'red-skull thanos namor captain-america doctor-doom adam-warlock deadpool winter-soldier maria-hill aim hydra-supreme'],
  darkhold: ['curse', 'scarlet-witch doctor-strange doctor-doom iron-man wasp spider-man'],
  'muramasa-blade': ['sever', 'wolverine cyclops the-hand'],
  'ultimate-nullifier': ['nullify', 'galactus mister-fantastic human-torch silver-surfer captain-america star-lord'],
};
const canUse = (item, id) => !GEAR[item] || GEAR[item][1].split(' ').includes(id);
const powerOf = item => GEAR[item]?.[0] || 'relic';
// Kinds of game. Each has what every pick of the draft has to be.
const FORMATS = {
  brawl: ['Street Brawl', 'No gods and no city levelers. Street level only.', ['street', 'street', 'street', 'street', 'street']],
  god: ['One God', 'One powerhouse, and four regular people to keep them alive.', ['god', 'street', 'street', 'street', 'street']],
  bad: ['Bad Guys Only', 'Villains and anti-heroes. Nobody here is saving anyone.', ['bad', 'bad', 'bad', 'bad', 'bad']],
  chaos: ['Chaos', 'No rules. Anyone goes, armies too.', ['any', 'any', 'any', 'any', 'any']],
  heavy: ['Heavy Hitters', 'Five heavies each. Bring the building down.', ['heavy', 'heavy', 'heavy', 'heavy', 'heavy']],
  ladder: ['The Ladder', 'Start on the street and work your way up to a god.', ['street', 'mid', 'mid', 'heavy', 'god']],
  good: ['Heroes Only', 'Best of the best against the rest of the best.', ['good', 'good', 'good', 'good', 'good']],
};
const RULE = {street: 'Street level', mid: 'A mid-tier card', heavy: 'A heavy hitter', god: 'A god', bad: 'A villain or anti-hero', good: 'A hero', any: 'Anyone at all'};
const fits = (rule, c) => rule === 'any' || (rule === 'bad' ? ['villain', 'anti'].includes(c.tag) : rule === 'good' ? c.tag === 'hero' : c.tag !== 'army' && tierOf(c) === rule);

// A battle: every card on the field, whose turn it is, and what's left of this round. Plain data, so it saves like everything else.
function newBattle(teams) {              // teams: a list of cards for each player
  const units = teams.flatMap((team, p) => team.map(c => ({...cardOf(c), p}))).map((u, i) => ({...u, i, max: u.hp, charge: 0, dealt: 0, fx: {}, luck: Math.random()}));
  const B = {units, round: 0, queue: [], now: null, over: false, used: []};
  advance(B); return B;
}
const alive = (B, p) => B.units.filter(u => u.hp > 0 && (p == null || u.p === p));
const inOrder = B => alive(B).sort((a, b) => !!a.fx.slow - !!b.fx.slow || b.spd - a.spd || a.luck - b.luck).map(u => u.i);
const dmg = (u, x) => Math.max(1, Math.round(u.pow * x * (u.fx.weak ? .6 : 1) * (u.fx.rage ? 2 : 1) * (u.fx.rally ? 1.8 : 1) * (u.fx.sly ? 2.5 : 1)));
// Who u could use a move on right now.
function targets(B, u, code) {
  const aim = MOVES[code].aim;
  if (aim === 'ally') return alive(B, u.p);
  if (aim !== 'foe') return [];
  const foes = alive(B).filter(v => v.p !== u.p), clear = code === 'pierce' || code === 'sever' ? foes : foes.filter(v => !v.fx.hide && (v.fx.wall || !foes.some(w => w.p === v.p && w.fx.wall && !w.fx.hide)));
  return clear.length ? clear : foes;
}
// u does a move, on v if it needs someone. Returns what happened, in order, for the screen to show.
function act(B, u, code, v) {
  const out = [], foes = v ? alive(B, v.p) : [], mine = alive(B, u.p), n = x => dmg(u, x), side = v ? B.units.filter(x => x.p === v.p) : [];
  const beside = x => [side.slice(0, side.indexOf(x)).reverse(), side.slice(side.indexOf(x) + 1)].map(l => l.find(y => y.hp > 0)).filter(Boolean);
  const fall = x => { x.hp = 0; x.fx = {}; out.push({i: x.i, ko: true, hp: 0}); };
  const hurt = (x, d, through) => {
    if (x.hp <= 0) return 0;
    if (x.fx.hide && !through) { out.push({i: x.i, text: 'Missed'}); return 0; }
    const soak = through ? 0 : Math.min(x.fx.shield || 0, d), lost = Math.min(x.hp, d - soak);
    if (soak) x.fx.shield -= soak;
    x.hp -= lost; if (x !== u) u.dealt += lost;
    out.push({i: x.i, hit: lost, soak, hp: x.hp});
    if (!x.hp) fall(x);
    return lost;
  };
  const mend = (x, share) => { const d = x.fx.cut ? 0 : Math.min(x.max - x.hp, Math.round(x.max * share)); x.hp += d; out.push(d ? {i: x.i, heal: d, hp: x.hp} : {i: x.i, text: x.fx.cut ? 'Won’t heal' : 'Healthy'}); };
  const put = (x, k, val, text) => { if (x.hp > 0) { x.fx[k] = val; out.push({i: x.i, text}); } };
  ({
    hit: () => hurt(v, n(1)), big: () => hurt(v, n(2.1)), pierce: () => hurt(v, n(2), true),
    finish: () => hurt(v, n(v.hp < v.max / 2 ? 3 : 1.5)),
    drain: () => { const d = hurt(v, n(1.6)); if (d && u.hp < u.max) mend(u, d / u.max); },
    weak: () => { hurt(v, n(1.5)) && put(v, 'weak', 2, 'Weakened'); },
    slow: () => { hurt(v, n(1.8)) && put(v, 'slow', 3, 'Slowed'); },
    burn: () => { const b = n(.55); if (hurt(v, n(1.1))) { put(v, 'burn', 3, 'Burning'); v.fx.ash = b; } },
    stun: () => { hurt(v, n(1.5)) && put(v, 'stun', 1, 'Stunned'); },
    chain: () => { const near = beside(v), d = n(.7); hurt(v, n(1.3)); near.forEach(x => hurt(x, d)); },
    all: () => { const d = n(1); foes.forEach(x => hurt(x, d)); },
    wild: () => { const d = n(.75); for (let k = 0; k < 6; k++) { const up = side.filter(x => x.hp > 0); if (up.length) hurt(up[Math.floor(Math.random() * up.length)], d); } },
    flurry: () => { const d = n(.8); for (let k = 0; k < 3; k++) hurt(v, d); },
    mind: () => { const pals = foes.filter(x => x !== v).sort((a, b) => a.hp - b.hp), d = dmg(v, 2.2); out.push({i: v.i, text: 'Controlled'}); hurt(pals[0] || v, d); },
    copy: () => { const c = v.code === 'copy' ? 'big' : v.code; out.push({i: u.i, copy: v.special}); out.push(...act(B, u, c, MOVES[c].aim === 'ally' ? [...mine].sort((a, b) => a.hp / a.max - b.hp / b.max)[0] : v)); },
    heal: () => mend(v, .7), cure: () => mine.forEach(x => mend(x, .3)),
    guard: () => { const d = n(1.5); mine.forEach(x => put(x, 'shield', Math.max(x.fx.shield || 0, d), 'Shield ' + d)); },
    rally: () => mine.forEach(x => put(x, 'rally', 1, 'Fired up')),
    wall: () => { put(u, 'shield', Math.max(u.fx.shield || 0, n(3)), 'Shield ' + n(3)); u.fx.wall = 1; },
    rage: () => { mend(u, .3); put(u, 'rage', 2, 'Enraged'); },
    hide: () => { put(u, 'hide', 1, 'Hidden'); },
    raise: () => { const down = B.units.filter(x => x.p === u.p && x.hp <= 0 && x !== u).sort((a, b) => b.max - a.max)[0]; if (!down) return mine.forEach(x => mend(x, .15)); down.hp = Math.round(down.max / 2); down.fx = {}; down.charge = 0; out.push({i: down.i, back: true, heal: down.hp, hp: down.hp}); },
    bolt: () => { const rest = foes.filter(x => x !== v); hurt(v, 80); rest.forEach(x => hurt(x, 20)); },
    snap: () => { u.dealt += v.hp; fall(v); hurt(u, Math.round(u.max / 2), true); },
    wish: () => mine.forEach(x => { for (const k of ['weak', 'slow', 'burn', 'stun', 'cut']) delete x.fx[k]; mend(x, .5); }),
    curse: () => { foes.forEach(x => { put(x, 'burn', 3, 'Cursed'); x.fx.ash = 10; x.fx.weak = 2; }); hurt(u, Math.round(u.max / 5), true); },
    sever: () => { hurt(v, 110, true) && put(v, 'cut', 1, 'Won’t heal'); },
    nullify: () => { u.dealt += v.hp; fall(v); fall(u); },
    relic: () => hurt(v, 70),
  })[code]();
  return out;
}
// The whole of one turn: the move, what wears off, and on to whoever is next.
function takeTurn(B, code, t, item) {
  const u = B.units[B.now], special = !item && code !== 'hit', attack = !item && MOVES[code].aim === 'foe', had = {...u.fx};
  if (item) B.used.push(item); if (special) u.charge = 0;
  const out = act(B, u, code, t == null ? null : B.units[t]);
  if (u.hp > 0) {
    if (attack) { delete u.fx.sly; delete u.fx.rally; if (had.rage) u.fx.rage = had.rage - 1; }
    if (had.weak) u.fx.weak = had.weak - 1;
  }
  B.queue.shift(); return [...out, ...advance(B)];
}
// Moves on to the next card that can act. Burns, stuns and new rounds happen on the way.
function advance(B) {
  const out = [];
  B.now = null;
  for (;;) {
    if (new Set(alive(B).map(u => u.p)).size < 2) { B.over = true; return out; }
    if (!B.queue.length) {
      if (B.round === ROUNDS) { B.over = true; return out; }
      B.round++; B.units.forEach(u => { if (u.fx.slow) u.fx.slow--; }); B.queue = inOrder(B); out.push({round: B.round});
    }
    const u = B.units[B.queue[0]];
    if (u.hp > 0) {
      if (u.fx.hide) { delete u.fx.hide; u.fx.sly = 1; }        // out of hiding, with the surprise still to spend
      delete u.fx.wall;
      if (u.fx.burn) { u.fx.burn--; const d = Math.min(u.hp, u.fx.ash); u.hp -= d; out.push({i: u.i, hit: d, hp: u.hp, burn: true}); if (!u.hp) { u.fx = {}; out.push({i: u.i, ko: true, hp: 0}); } }
    }
    if (u.hp > 0 && !u.fx.stun) { u.charge++; B.now = u.i; return out; }
    if (u.hp > 0) { delete u.fx.stun; out.push({i: u.i, text: 'Stunned, no turn'}); }
    B.queue.shift();
  }
}
const charged = u => u.charge >= MOVES[u.code].wait;
// Where a battle stands: health left per player, and who wins if it ended now (null for a dead heat).
function standings(B, players) {
  const left = Array.from({length: players}, (_, p) => alive(B, p).reduce((n, u) => n + u.hp, 0)), top = Math.max(...left);
  return {left, winner: left.filter(x => x === top).length === 1 ? left.indexOf(top) : null};
}


export {KIT, TIERS, BUILD, TEAM, ROUNDS, tierOf, cardOf, MOVES, GEAR, canUse, powerOf, FORMATS, RULE, fits, newBattle, alive, inOrder, dmg, targets, act, takeTurn, advance, charged, standings};
