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
my4yq6da3b6h|mid|T|58|Sonic spears|Energy shields|guard|spear|shieldup
shuri|mid|S|63|Gauntlet blast|Kimoyo beads|heal|repulsor|heal
okoye|street|G|79|Spear sweep|Vibranium throw|pierce|staff|spear
mbaku|mid|T|47|War club|Jabari battle cry|rally|smash|roar
nakia|street|G|77|Ring blades|Deep cover|hide|knife|zip
wkabi|street|T|52|Border axe|War rhino|chain|axe|stomp
odin|god|T|44|Gungnir|Takes your powers away|weak|spear|curse
valkyrie|heavy|G|73|Dragonfang|Ride of the Valkyries|flurry|sword|wings
lady-sif|mid|B|69|Sword and shield|Goddess of war|big|sword|shield
heimdall|heavy|T|54|Hofund|Sees everything|pierce|sword|portal
beta-ray-bill|heavy|T|61|Stormbreaker|Worthy too|chain|hammer|storm
jane-foster|street|S|51|Science gear|Doctor Foster|heal|zap|heal
yelena-belova|street|G|81|Twin batons|Widow’s dive|flurry|staff|kick
red-guardian|mid|T|44|Shield bash|Old war story|rally|shield|march
us-agent|mid|B|63|Shield slam|By any means|finish|shield|smash
ghost|mid|G|75|Phase punch|Out of phase|hide|glitch|void
taskmaster|street|B|72|Stolen moves|Seen it once|copy|shield|borrow
thunderbolt-ross|street|T|39|Service pistol|Calls in the army|wild|pistol|rifle
ikaris|heavy|G|79|Eye beams|Dive from orbit|big|beam|unibeam
sersi|mid|S|53|Matter shift|Turned to petals|stun|mystic|spell
thena|heavy|G|83|Cosmic blade|Lost in battle|rage|sword|rage
gilgamesh|heavy|T|42|Cosmic fists|Nobody gets past|wall|smash|steel
makkari|mid|G|99|Speed punch|Sonic boom|chain|zip|boom
druig|mid|S|56|Mind push|Everybody stop|mind|mind|control
black-bolt|god|B|65|Electron punch|One word|all|zap|shockwave
medusa|mid|B|71|Hair whip|Wrapped up|stun|whip|stretch
karnak|street|G|78|Precise strike|Finds the flaw|pierce|jab|crunch
gorgon|mid|T|46|Hoof kick|Seismic stomp|slow|kick|quake
lockjaw|mid|T|59|Chomp|Fetch|raise|bite|bark
crystal|heavy|S|60|Fire and wind|All four elements|wild|fire|storm
corvus-glaive|mid|G|74|Glaive slash|Won’t stay dead|rage|spear|metalclaw
proxima-midnight|mid|B|76|Spear thrust|Black light|burn|spear|cosmic
ebony-maw|heavy|S|55|Telekinesis|Talks you into it|mind|rock|control
cull-obsidian|heavy|T|38|Chain hammer|Berserk swing|big|chains|axe
supergiant|mid|S|58|Mind drain|Eats your thoughts|drain|mind|devour
mysterio|street|S|57|Gas bomb|None of it is real|hide|gas|glitch
sandman|heavy|T|45|Sand fist|Sandstorm|all|smash|wind
electro|heavy|B|77|Electric bolt|Blackout|stun|zap|lightning
vulture|street|G|76|Wing blades|Drops you from the sky|big|wings|jets
kraven|street|B|73|Hunting knife|The last hunt|finish|knife|rifle
rhino|heavy|T|36|Horn toss|Full charge|slow|smash|stomp
cable|heavy|B|59|Plasma rifle|Back a few seconds|cure|rifle|timewarp
domino|street|G|75|Twin pistols|Lucky day|wild|twoguns|cards
psylocke|mid|G|80|Katana|Psychic knife|stun|katana|mind
x-23|mid|G|85|Foot claw|Trigger scent|rage|metalclaw|rage
bishop|mid|T|57|Plasma gun|Sends it back|drain|blaster|photon
blade|mid|G|82|Silver sword|Daywalker|finish|sword|katana
man-thing|heavy|T|33|Swamp fist|Burns the fearful|burn|goo|sizzle
werewolf-by-night|mid|B|79|Claw swipe|Full moon|flurry|claw|roar
elsa-bloodstone|street|G|74|Shotgun|Monster hunter|finish|shotgun|sniper
morbius|mid|B|78|Claws|Blood drain|drain|claw|bite
knull|god|B|53|All-Black|King in Black|drain|katana|goo
gorr|god|G|61|Shadow blade|Kills gods|finish|sword|necro
mephisto|god|S|48|Hellfire|Makes you a deal|mind|fire|hex
ego|god|T|29|Tendrils of light|The Expansion|all|beam|quake
surtur|god|T|34|Twilight Sword|Ragnarok|wild|fire|inferno
ronan|heavy|T|49|Universal Weapon|Judgment|weak|hammer|curse
odinforce-thor|god|B|67|Thunder fist|The Allfather’s storm|all|lightning|storm
worthy-captain-america|heavy|B|66|Shield and hammer|Mjolnir answers|chain|shield|storm`.split('\n').map(l => { const [id, ...k] = l.split('|'); return [id, k]; }));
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
  cleave: {aim: 'foe', say: () => 'Hits one enemy for 90 and the ones beside them for 40.'},
  ward: {aim: '', say: () => 'Puts a shield of 50 on the whole team.'},
  rewind: {aim: '', say: () => 'Turns back time. A fallen teammate comes back at full health. If no one’s down, the whole team heals by a third.'},
  snare: {aim: 'foe', say: () => 'Webs up one enemy, who misses their next 2 turns.'},
  grow: {aim: '', say: () => 'The user grows huge: half again as much health, and 40% more power for the rest of the battle.'},
  herb: {aim: '', say: () => 'Heals the user all the way, clears anything bad on them and gets their special ready.'},
  winter: {aim: 'foe', say: () => 'Freezes a whole team for 25 each. They go last for 2 rounds.'},
  focus: {aim: '', say: () => 'Everyone on the team has their special ready.'},
  reap: {aim: 'foe', say: () => 'Cuts one enemy for 80 and heals the user by that much.'},
  blast: {aim: 'foe', say: () => 'Blows up one enemy for 100.'},
  relic: {aim: 'foe', say: () => 'Hits one enemy for 70.'},
};
// Items: what they do, and who has used them in the comics (Vision’s hammer moment is from the movies). Anything he adds himself works for anyone.
const GEAR = {
  mjolnir: ['bolt', 'thor captain-america storm vision loki black-widow mighty-thor king-thor throg hydra-supreme odinforce-thor worthy-captain-america jane-foster beta-ray-bill odin'],
  'infinity-gauntlet': ['snap', 'thanos nebula adam-warlock gamora iron-man captain-america hulk black-panther mister-fantastic doctor-doom deadpool infinity-ultron'],
  'cosmic-cube': ['wish', 'red-skull thanos namor captain-america doctor-doom adam-warlock deadpool winter-soldier maria-hill aim hydra-supreme'],
  darkhold: ['curse', 'scarlet-witch doctor-strange doctor-doom iron-man wasp spider-man strange-supreme morbius werewolf-by-night'],
  'muramasa-blade': ['sever', 'wolverine cyclops the-hand'],
  'ultimate-nullifier': ['nullify', 'galactus mister-fantastic human-torch silver-surfer captain-america star-lord'],
  stormbreaker: ['cleave', 'thor beta-ray-bill groot king-thor odinforce-thor'],
  'vibranium-shield': ['ward', 'captain-america winter-soldier falcon us-agent sharon-carter black-widow captain-carter patriot black-panther shuri spider-man taskmaster worthy-captain-america hydra-supreme phil-coulson'],
  'eye-of-agamotto': ['rewind', 'doctor-strange strange-supreme wiccan scarlet-witch loki god-of-stories'],
  'web-shooters': ['snare', 'spider-man miles-morales ghost-spider spider-man-2099 spider-man-noir black-suit-spider-man'],
  'pym-particles': ['grow', 'ant-man wasp stature hawkeye black-widow captain-america iron-man war-machine ronin rocket nebula'],
  'heart-shaped-herb': ['herb', 'black-panther shuri killmonger okoye nakia mbaku wkabi'],
  'casket-of-ancient-winters': ['winter', 'loki kid-loki sylvie god-of-stories odin frost-giants hela'],
  cerebro: ['focus', 'professor-x jean-grey cyclops beast psylocke storm onslaught dark-phoenix'],
  necrosword: ['reap', 'gorr knull hela venom carnage'],
  'hadron-enforcer': ['blast', 'rocket star-lord gamora drax mantis nebula kraglin yondu'],
};
const canUse = (item, id) => !GEAR[item] || GEAR[item][1].split(' ').includes(id);
const powerOf = item => GEAR[item]?.[0] || 'relic';
// Home turf: 15% more health and power for whoever knows their way around.
const HOME = {
  asgard: 'thor loki odin valkyrie lady-sif heimdall hela surtur beta-ray-bill jane-foster throg kid-loki sylvie alligator-loki mighty-thor king-thor odinforce-thor god-of-stories asgardian-warriors',
  atlantis: 'namor atlantean-army iceman storm crystal man-thing alligator-loki doctor-octopus',
  'avengers-tower': 'iron-man captain-america hawkeye black-widow vision war-machine falcon hulk quicksilver scarlet-witch sentry ultron ironheart yelena-belova red-guardian us-agent iron-legion ultron-drones hulkbuster superior-iron-man white-vision infinity-ultron worthy-captain-america the-void ronin',
  'baxter-building': 'mister-fantastic invisible-woman human-torch the-thing the-maker medusa crystal ant-man silver-surfer',
  helicarrier: 'nick-fury maria-hill phil-coulson melinda-may quake fitz simmons mack yo-yo mockingbird lance-hunter sharon-carter shield-agents black-widow hawkeye falcon winter-soldier thunderbolt-ross hydra captain-marvel',
  knowhere: 'star-lord gamora drax rocket groot mantis nebula cosmo kraglin yondu blurp adam-warlock phyla-vell nova-corps knull ego',
  latveria: 'doctor-doom god-emperor-doom doombots baron-zemo red-skull mister-sinister mephisto dormammu morbius werewolf-by-night kang iron-lad',
  'new-york-city': 'spider-man miles-morales ghost-spider spider-man-noir spider-man-2099 black-suit-spider-man daredevil luke-cage iron-fist kingpin punisher bullseye kate-bishop ms-marvel moon-knight green-goblin red-goblin doctor-octopus electro vulture sandman rhino mysterio the-hand',
  'san-francisco': 'ant-man wasp stature venom carnage ghost cyclops domino cable psylocke bishop',
  'savage-land': 'wolverine x-23 sabretooth old-man-logan kraven man-thing werewolf-by-night elsa-bloodstone groot hulk world-breaker-hulk maestro red-hulk abomination rhino brood lockjaw',
  titan: 'thanos corvus-glaive proxima-midnight ebony-maw cull-obsidian supergiant outriders chitauri ikaris sersi thena gilgamesh makkari druig gorr galactus silver-surfer',
  wakanda: 'black-panther shuri okoye mbaku nakia wkabi killmonger dora-milaje my4yq6da3b6h storm winter-soldier',
  'xaviers-school': 'professor-x cyclops jean-grey beast angel iceman wolverine storm rogue gambit nightcrawler colossus magneto deadpool x-23 bishop psylocke onslaught dark-phoenix',
};
const atHome = (id, place) => !!HOME[place]?.split(' ').includes(id), turfs = id => Object.keys(HOME).filter(p => atHome(id, p));

// Other versions of someone. Nobody drafts these: a card turns into one mid-battle by living through a piece of its own story first, and only once.
// who | version | the test | what they do on purpose, if it costs them a turn | how it reads
const WAYS = Object.fromEntries(`thor|odinforce-thor|doom|Pray to Odin|Against Doom, he can skip a turn to pray to his father.
thor|king-thor|alone||Be the last one standing on his team.
loki|god-of-stories|grief|Hold time together|After a teammate falls, he can skip a turn to hold time together.
hulk|world-breaker-hulk|loss 2||Lose two teammates.
hulk|maestro|round 5||Still be standing in round 5.
iron-man|hulkbuster|hulks|Call Veronica|Against a Hulk or a god, he can skip a turn to call in the big suit.
iron-man|superior-iron-man|kos 2||Take out two enemies.
captain-america|worthy-captain-america|item mjolnir||Use Mjolnir.
captain-america|hydra-supreme|item cosmic-cube||Use the Cosmic Cube.
doctor-strange|strange-supreme|avenge||Lose a teammate, then take someone out.
jean-grey|dark-phoenix|kos 2||Take out two enemies.
professor-x|onslaught|uses 2||Use his special twice.
ultron|infinity-ultron|god||Take out a god, or any two enemies.
doctor-doom|god-emperor-doom|fallen 5||Still be standing once five cards have fallen, on any team.
sentry|the-void|low 34||Drop under a third of his health and make it to his next turn.
punisher|cosmic-ghost-rider|dying|Take the deal|Under a third of his health, he can skip a turn to sell his soul.
mister-fantastic|the-maker|round 4||Still be standing in round 4.
vision|white-vision|mended||Get healed while he’s under a third of his health.
green-goblin|red-goblin|goo||Take out two enemies, or just one if there’s a symbiote in the fight.
wolverine|old-man-logan|alone||Be the last one standing on his team.
spider-man|black-suit-spider-man|low 50||Drop under half his health and make it to his next turn.
kang|he-who-remains|round 4||Still be standing in round 4.
hawkeye|ronin|loss 2||Lose two teammates.
thunderbolt-ross|red-hulk|low 50||Drop under half his health and make it to his next turn.
jane-foster|mighty-thor|item mjolnir||Use Mjolnir.`.split('\n').map(l => { const [from, to, test, act, say] = l.split('|'), [name, n] = test.split(' '); return [to, {from, to, test: name, n: isNaN(n) ? n : +n, act, say}]; }));
const versions = id => Object.values(WAYS).filter(w => w.from === id);
const HULKS = ['hulk', 'world-breaker-hulk', 'maestro', 'red-hulk', 'abomination'], GOO = ['venom', 'carnage', 'black-suit-spider-man', 'red-goblin', 'knull'];
// Everyone who can be drafted: not the versions of someone else who can.
const draftable = cards => { const has = new Set(cards.filter(c => !c.gone).map(c => c.id)); return cards.filter(c => !c.gone && !has.has(WAYS[c.id]?.from)); };

// Kinds of game. Each has what every pick of the draft has to be. In the ones with a boss that list is for everyone else, and how much of it they get depends on how many they are.
const FORMATS = {
  brawl: ['Street Brawl', 'No gods and no city levelers. Street level only.', ['street', 'street', 'street', 'street', 'street']],
  god: ['One God', 'One powerhouse, and four regular people to keep them alive.', ['god', 'street', 'street', 'street', 'street']],
  bad: ['Bad Guys Only', 'Villains and anti-heroes. Nobody here is saving anyone.', ['bad', 'bad', 'bad', 'bad', 'bad']],
  chaos: ['Chaos', 'No rules. Anyone goes, armies too.', ['any', 'any', 'any', 'any', 'any']],
  heavy: ['Heavy Hitters', 'Five heavies each. Bring the building down.', ['heavy', 'heavy', 'heavy', 'heavy', 'heavy']],
  ladder: ['The Ladder', 'Start on the street and work your way up to a god.', ['street', 'mid', 'mid', 'heavy', 'god']],
  good: ['Heroes Only', 'Best of the best against the rest of the best.', ['good', 'good', 'good', 'good', 'good']],
  boss: ['Boss Fight', 'One of you is a god with a mountain of health. The rest of you are street level.', ['street', 'street', 'street', 'street'], {picks: ['god'], hp: [0, 0, 2.6, 3.3, 2.9, 3.7], pow: 1.2}],
  minions: ['Boss and Minions', 'The boss brings two armies. Fight through them, or go straight for the boss.', ['mid', 'mid', 'mid', 'mid'], {picks: ['god', 'army', 'army'], hp: [0, 0, 2.6, 3.6, 3.1, 4.4], pow: 1.4}],
  final: ['Final Form', 'The boss picks two gods. Beat the first one and the second one steps in, fresh.', ['mid', 'street', 'mid', 'street'], {picks: ['god', 'god'], hp: [0, 0, 1.5, 2.1, 1.7, 2.2], pow: 1.4}],
  ender: ['World Ender', 'Everyone gets heavies. The boss still isn’t worried.', ['heavy', 'heavy', 'heavy', 'heavy'], {picks: ['god'], hp: [0, 0, 4.1, 5, 4.2, 5.3], pow: 2.2}],
};
const RULE = {street: 'Street level', mid: 'A mid-tier card', heavy: 'A heavy hitter', god: 'A god', bad: 'A villain or anti-hero', good: 'A hero', army: 'An army', any: 'Anyone at all'};
const fits = (rule, c) => rule === 'any' || (rule === 'army' ? c.tag === 'army' : rule === 'bad' ? ['villain', 'anti'].includes(c.tag) : rule === 'good' ? c.tag === 'hero' : c.tag !== 'army' && tierOf(c) === rule);
const MOST = 4, EACH = [0, 0, 4, 3, 2, 2];       // the most people in a game without a boss, and how many cards each person gets against one, by how many they are
// Who the boss is: whoever rolled highest, in a game that has one. Nobody otherwise, or before the dice.
const bossOf = g => FORMATS[g.format]?.[3] ? g.order[0] ?? null : null;
const RISE = 1.12;                                 // how much harder a boss hits each round
const upOf = g => { const raid = FORMATS[g.format]?.[3]; return raid && {hp: raid.hp[g.order.length - 1], pow: raid.pow, rise: RISE}; };
const together = (g, a, b) => a === b || bossOf(g) != null && a !== bossOf(g) && b !== bossOf(g);
// Every pick of a game, in order: whose it is and what it has to be. The order snakes, so whoever goes last goes twice. A boss goes first.
function picks(g) {
  const [, , each, raid] = FORMATS[g.format], snake = (who, rules) => rules.flatMap((rule, r) => (r % 2 ? [...who].reverse() : who).map(p => ({p, rule})));
  if (!raid) return snake(g.order, [...each, 'item', 'item']);
  const [boss, ...crew] = g.order;
  return [...raid.picks.map(rule => ({p: boss, rule})), ...snake(crew, each.slice(0, EACH[crew.length])), ...g.order.map(p => ({p, rule: 'item'}))];
}
// The kinds of game this many people can play with these cards: one for every pick, and one more each in case it gets vetoed.
const kinds = (n, raid, cards) => Object.keys(FORMATS).filter(k => !!FORMATS[k][3] === raid && picks({format: k, order: Array.from({length: n}, (_, i) => i)}).every((x, _, all) => x.rule === 'item' || cards.filter(c => fits(x.rule, c)).length >= all.filter(y => y.rule === x.rule).length + n));
// Nobody gets the last pick after all, and whoever took it picks again.
function unpick(g) {
  const {p, id} = g.last, t = g.players[p]; t.team = t.team.filter(x => x !== id); t.items = t.items.filter(x => x !== id);
  g.out.push(id); g.last = null; g.pick--;
}
// A trade: up to one character and one item each way. A character for a character takes over their place in line.
function trade(a, b, give, get) {
  for (const k of ['team', 'items']) {
    const out = a[k].find(x => give.includes(x)), back = b[k].find(x => get.includes(x));
    if (out && back) { a[k][a[k].indexOf(out)] = back; b[k][b[k].indexOf(back)] = out; }
    else if (out) { a[k].splice(a[k].indexOf(out), 1); b[k].push(out); }
    else if (back) { b[k].splice(b[k].indexOf(back), 1); a[k].push(back); }
  }
}
const FULL = 6, BAG = 2;                          // the most cards on one team after a trade, and the most items anyone can have
const fair = (a, b, give, get) => {
  const n = (x, l) => x.filter(id => l.includes(id)).length, A = [n(a.team, give), n(a.items, give)], B = [n(b.team, get), n(b.items, get)];
  return A[0] + A[1] > 0 && B[0] + B[1] > 0 && A[0] + A[1] === give.length && B[0] + B[1] === get.length && Math.max(...A, ...B) < 2 && [[a, B, A], [b, A, B]].every(([p, more, less]) => p.team.length + more[0] - less[0] <= FULL && p.items.length + more[1] - less[1] <= BAG);
};

// A battle: every card on the field, whose turn it is, and what's left of this round. Plain data, so it saves like everything else.
// teams: a list of cards for each player. raid: who the boss is and what a boss gets. find: looks up a card by id, or nothing if there's no such card.
function newBattle(teams, {raid, place = '', find = id => ({id})} = {}) {
  const forms = {}, B = {units: [], forms, place, round: 0, queue: [], now: null, over: false, used: []};
  if (raid) Object.assign(B, {boss: raid.p, up: raid.up});
  teams.forEach((team, p) => {
    const [first, later] = p === B.boss ? team.filter(c => c.tag !== 'army') : [];
    if (later) forms[later.id] = cardOf(later);
    for (const c of team) if (c !== later) {
      const boss = c === first, u = {...suited(B, cardOf(c), boss), p, i: B.units.length, charge: 0, dealt: 0, fx: {}, luck: Math.random(), ways: versions(c.id).map(w => w.to).filter(find), ...boss && {boss, next: later?.id}};
      u.max = u.hp; u.ways.forEach(id => forms[id] = cardOf(find(id))); B.units.push(u);
    }
  });
  advance(B); return B;
}
// A card as it is in this battle: better at home, and bigger as the boss. A boss that has nobody to help gets more health, so any god can be one.
const ALONE = {'adam-warlock': 1.66, apocalypse: 1.32, 'doctor-strange': 1.6, dormammu: 1.28, galactus: 0.72, hela: 1.83, hulk: 0.77, 'jean-grey': 0.56, 'scarlet-witch': 0.69, sentry: 0.86, 'silver-surfer': 1.04, thanos: 1.05, thor: 0.68, odin: 1.23, 'black-bolt': 0.81, knull: 0.61, gorr: 1.44, mephisto: 1.43, ego: 0.74, surtur: 0.94};
function suited(B, k, boss) {
  const t = atHome(k.id, B.place) ? 1.15 : 1, up = boss ? B.up : null;
  return {...k, base: Math.round(k.hp * t), hp: Math.round(k.hp * t * (up ? up.hp * (ALONE[k.id] || 1) : 1)), pow: Math.round(k.pow * t * (up ? up.pow * up.rise ** Math.max(0, B.round - 1) : 1)), turf: t > 1};
}
// Who is on the same side: a player's own team, or everyone who isn't the boss.
const sideOf = (B, u) => B.boss == null ? u.p : +(u.p !== B.boss);
const alive = (B, side) => B.units.filter(u => u.hp > 0 && (side == null || sideOf(B, u) === side));
const settled = B => { const up = alive(B); return B.boss == null ? new Set(up.map(u => u.p)).size < 2 : !up.some(u => u.boss) || !up.some(u => u.p !== B.boss); };
// Fastest first. A boss goes again after every three of the others.
function inOrder(B) {
  const up = alive(B), boss = up.find(u => u.boss), line = up.filter(u => u !== boss).sort((a, b) => !!a.fx.slow - !!b.fx.slow || b.spd - a.spd || a.luck - b.luck).map(u => u.i);
  if (boss) { const n = Math.ceil(up.filter(u => u.p !== B.boss).length / 3), m = line.length; for (let k = n; k > 0; k--) line.splice(boss.fx.slow ? m : Math.round((k - .5) * m / n), 0, boss.i); }
  return line;
}
const dmg = (u, x) => Math.max(1, Math.round(u.pow * x * (u.fx.weak ? .6 : 1) * (u.fx.rage ? 2 : 1) * (u.fx.rally ? 1.8 : 1) * (u.fx.sly ? 2.5 : 1)));
// Who u could use a move on right now.
function targets(B, u, code) {
  const aim = MOVES[code]?.aim, mine = sideOf(B, u);
  if (aim === 'ally') return alive(B, mine);
  if (aim !== 'foe') return [];
  const foes = alive(B).filter(v => sideOf(B, v) !== mine), clear = code === 'pierce' || code === 'sever' ? foes : foes.filter(v => !v.fx.hide && (v.fx.wall || !foes.some(w => sideOf(B, w) === sideOf(B, v) && w.fx.wall && !w.fx.hide)));
  return clear.length ? clear : foes;
}
// A card turns into another one where it stands. It keeps its player, its place and what it has done, and comes in with its special ready.
function become(B, u, id, out, health = Math.max(.6, u.hp / u.max)) {
  const k = suited(B, B.forms[id], u.boss);
  Object.assign(u, k, {max: k.hp, hp: Math.round(k.hp * health), fx: {}, charge: MOVES[k.code].wait, ways: [], from: u.id});
  out.push({i: u.i, turn: id, hp: u.hp, max: u.max});
}
// Someone goes down. A boss with another form left comes back as that one.
function drop(B, x, by, out) {
  if (x.next) { const id = x.next; x.next = null; return become(B, x, id, out, 1); }
  x.hp = 0; x.fx = {}; out.push({i: x.i, ko: true, hp: 0});
  if (by && sideOf(B, by) !== sideOf(B, x)) { by.kos = (by.kos || 0) + 1; if (x.tier === 'god') by.slayer = true; }
}
const mates = (B, u) => B.units.filter(x => x !== u && sideOf(B, x) === sideOf(B, u)), foesOf = (B, u) => alive(B).filter(x => sideOf(B, x) !== sideOf(B, u)), down = l => l.filter(x => x.hp <= 0).length;
// Has u done what a version asks for? On purpose ones: could they do it now? "mine" is true while their own turn starts.
const TESTS = {
  kos: (B, u, n) => u.kos >= n, uses: (B, u, n) => u.uses >= n, item: (B, u, n) => !!u.held?.includes(n), mended: (B, u) => !!u.mended, god: (B, u) => !!u.slayer || u.kos >= 2,
  loss: (B, u, n) => down(mates(B, u)) >= n, alone: (B, u) => mates(B, u).length > 0 && !mates(B, u).some(x => x.hp > 0), avenge: (B, u) => !!u.kos && down(mates(B, u)) > 0, fallen: (B, u, n) => down(B.units) >= n,
  goo: (B, u) => u.kos >= (B.units.some(x => GOO.includes(x.id)) ? 1 : 2), round: (B, u, n, mine) => mine && B.round >= n, low: (B, u, n, mine) => mine && u.hp < u.max * n / 100,
  doom: (B, u) => foesOf(B, u).some(x => ['doctor-doom', 'god-emperor-doom'].includes(x.id)), hulks: (B, u) => foesOf(B, u).some(x => x.tier === 'god' || HULKS.includes(x.id)), grief: (B, u) => down(mates(B, u)) > 0, dying: (B, u) => u.hp < u.max / 3,
};
// How far along u is on a version that takes counting.
const soFar = (B, u, id) => { const {test, n} = WAYS[id], x = {kos: u.kos || 0, uses: u.uses || 0, round: B.round, loss: down(mates(B, u)), fallen: down(B.units)}[test]; return x == null ? '' : `${Math.min(x, n)} of ${n}`; };
const passed = (B, u, id, mine) => { const w = WAYS[id]; return TESTS[w.test](B, u, w.n, mine); };
const chances = (B, u) => (u.ways || []).filter(id => WAYS[id].act && passed(B, u, id));      // the ones u could spend this turn on
function unlock(B, out, who, mine) { if (!settled(B)) for (const u of who) { const id = u.hp > 0 && u.ways?.find(id => !WAYS[id].act && passed(B, u, id, mine)); if (id) become(B, u, id, out); } }
// u does a move, on v if it needs someone. Returns what happened, in order, for the screen to show.
function act(B, u, code, v) {
  const out = [], foes = v ? alive(B, sideOf(B, v)) : [], mine = alive(B, sideOf(B, u)), n = x => dmg(u, x), side = v ? B.units.filter(x => sideOf(B, x) === sideOf(B, v)) : [];
  const beside = x => [side.slice(0, side.indexOf(x)).reverse(), side.slice(side.indexOf(x) + 1)].map(l => l.find(y => y.hp > 0)).filter(Boolean);
  const hurt = (x, d, through) => {
    if (x.hp <= 0) return 0;
    if (x.fx.hide && !through) { out.push({i: x.i, text: 'Missed'}); return 0; }
    const soak = through ? 0 : Math.min(x.fx.shield || 0, d), lost = Math.min(x.hp, d - soak);
    if (soak) x.fx.shield -= soak;
    x.hp -= lost; if (x !== u) u.dealt += lost;
    out.push({i: x.i, hit: lost, soak, hp: x.hp});
    if (!x.hp) drop(B, x, u, out);
    return lost;
  };
  const whole = x => x.boss ? x.base : x.max;                       // a boss heals and pays like a normal card, not by the mountain
  const erase = x => { if (x.boss) return hurt(x, x.base, true); if (x !== u) u.dealt += x.hp; drop(B, x, u, out); };
  const mend = (x, share) => { const d = x.fx.cut ? 0 : Math.min(x.max - x.hp, Math.round(whole(x) * share)); if (d && x.hp < x.max / 3) x.mended = true; x.hp += d; out.push(d ? {i: x.i, heal: d, hp: x.hp} : {i: x.i, text: x.fx.cut ? 'Won’t heal' : 'Healthy'}); };
  const back = share => { const x = mates(B, u).filter(x => x.hp <= 0).sort((a, b) => b.max - a.max)[0]; if (x) { x.hp = Math.round(x.max * share); x.fx = {}; x.charge = 0; out.push({i: x.i, back: true, heal: x.hp, hp: x.hp}); } return x; };
  const wash = x => { for (const k of ['weak', 'slow', 'burn', 'stun', 'cut']) delete x.fx[k]; }, ready = x => { x.charge = Math.max(x.charge, MOVES[x.code].wait); out.push({i: x.i, text: 'Ready'}); };
  const put = (x, k, val, text) => { if (x.hp > 0) { x.fx[k] = val; out.push({i: x.i, text}); } };
  ({
    hit: () => hurt(v, n(1)), big: () => hurt(v, n(2.1)), pierce: () => hurt(v, n(2), true),
    finish: () => hurt(v, n(v.hp < v.max / 2 ? 3 : 1.5)),
    drain: () => { const d = hurt(v, n(1.6)); if (d && u.hp < u.max) mend(u, d / whole(u)); },
    weak: () => { hurt(v, n(1.5)) && put(v, 'weak', 2, 'Weakened'); },
    slow: () => { hurt(v, n(1.8)) && put(v, 'slow', 3, 'Slowed'); },
    burn: () => { const b = n(.55); if (hurt(v, n(1.1))) { put(v, 'burn', 3, 'Burning'); Object.assign(v.fx, {ash: b, lit: u.i}); } },
    stun: () => { hurt(v, n(1.5)) && put(v, 'stun', 1, 'Stunned'); },
    chain: () => { const near = beside(v), d = n(.7); hurt(v, n(1.3)); near.forEach(x => hurt(x, d)); },
    all: () => { const d = n(1); foes.forEach(x => hurt(x, d)); },
    wild: () => { const d = n(.75); for (let k = 0; k < 6; k++) { const up = side.filter(x => x.hp > 0); if (up.length) hurt(up[Math.floor(Math.random() * up.length)], d); } },
    flurry: () => { const d = n(.8); for (let k = 0; k < 3; k++) hurt(v, d); },
    mind: () => { const pals = foes.filter(x => x !== v).sort((a, b) => a.hp - b.hp), d = v.boss && !pals.length ? n(2.1) : Math.max(dmg(v, 2.2), u.boss ? n(1.5) : 0); out.push({i: v.i, text: 'Controlled'}); hurt(pals[0] || v, d); },
    copy: () => { const c = v.code === 'copy' ? 'big' : v.code; out.push({i: u.i, copy: v.special}); out.push(...act(B, u, c, MOVES[c].aim === 'ally' ? [...mine].sort((a, b) => a.hp / a.max - b.hp / b.max)[0] : v)); },
    heal: () => mend(v, .7), cure: () => mine.forEach(x => mend(x, .3)),
    guard: () => { const d = n(1.5); mine.forEach(x => put(x, 'shield', Math.max(x.fx.shield || 0, d), 'Shield ' + d)); },
    rally: () => mine.forEach(x => put(x, 'rally', 1, 'Fired up')),
    wall: () => { put(u, 'shield', Math.max(u.fx.shield || 0, n(3)), 'Shield ' + n(3)); u.fx.wall = 1; },
    rage: () => { mend(u, .3); put(u, 'rage', 2, 'Enraged'); },
    hide: () => { put(u, 'hide', 1, 'Hidden'); },
    raise: () => back(.5) || mine.forEach(x => mend(x, u.boss ? .6 : .15)),
    bolt: () => { const rest = foes.filter(x => x !== v); hurt(v, 80); rest.forEach(x => hurt(x, 20)); },
    snap: () => { erase(v); hurt(u, Math.round(whole(u) / 2), true); },
    wish: () => mine.forEach(x => { wash(x); mend(x, .5); }),
    curse: () => { foes.forEach(x => { put(x, 'burn', 3, 'Cursed'); if (x.hp > 0) Object.assign(x.fx, {ash: 10, lit: u.i, weak: 2}); }); hurt(u, Math.round(whole(u) / 5), true); },
    sever: () => { hurt(v, 110, true) && put(v, 'cut', 1, 'Won’t heal'); },
    nullify: () => { erase(v); erase(u); },
    cleave: () => { const near = beside(v); hurt(v, 90); near.forEach(x => hurt(x, 40)); }, blast: () => hurt(v, 100), relic: () => hurt(v, 70),
    ward: () => mine.forEach(x => put(x, 'shield', Math.max(x.fx.shield || 0, 50), 'Shield 50')),
    rewind: () => back(1) || mine.forEach(x => mend(x, 1 / 3)),
    snare: () => put(v, 'stun', 2, 'Webbed up'),
    grow: () => { const d = Math.round(whole(u) / 2); u.max += d; u.hp += d; u.pow = Math.round(u.pow * 1.4); out.push({i: u.i, heal: d, hp: u.hp, max: u.max}, {i: u.i, text: 'Giant'}); },
    herb: () => { wash(u); mend(u, 1); ready(u); }, focus: () => mine.forEach(ready),
    winter: () => foes.forEach(x => { hurt(x, 25) && put(x, 'slow', 3, 'Slowed'); }),
    reap: () => { const d = hurt(v, 80); if (d && u.hp < u.max) mend(u, d / whole(u)); },
  })[code]();
  return out;
}
// The whole of one turn: the move, what wears off, and on to whoever is next. A version's id as the move is the turn u spends becoming it.
function takeTurn(B, code, t, item) {
  const u = B.units[B.now], way = !item && WAYS[code], special = !item && !way && code !== 'hit', attack = !item && MOVES[code]?.aim === 'foe', had = {...u.fx}, out = [];
  if (item) { B.used.push(item); (u.held ??= []).push(item); }
  if (special) { u.charge = 0; u.uses = (u.uses || 0) + 1; }
  if (way) become(B, u, code, out); else out.push(...act(B, u, code, t == null ? null : B.units[t]));
  if (u.hp > 0 && !way) {
    if (attack) { delete u.fx.sly; delete u.fx.rally; if (had.rage) u.fx.rage = had.rage - 1; }
    if (had.weak) u.fx.weak = had.weak - 1;
  }
  unlock(B, out, B.units);
  B.queue.shift(); return [...out, ...advance(B)];
}
// Moves on to the next card that can act. Burns, stuns and new rounds happen on the way.
function advance(B) {
  const out = [];
  B.now = null;
  for (;;) {
    if (settled(B)) { B.over = true; return out; }
    if (!B.queue.length) {
      if (B.round === ROUNDS) { B.over = true; return out; }
      B.round++; B.units.forEach(u => { if (u.fx.slow) u.fx.slow--; if (u.boss && B.round > 1) u.pow = Math.round(u.pow * B.up.rise); }); B.queue = inOrder(B); out.push({round: B.round});
    }
    const u = B.units[B.queue[0]];
    if (u.hp > 0) {
      if (u.fx.hide) { delete u.fx.hide; u.fx.sly = 1; }        // out of hiding, with the surprise still to spend
      delete u.fx.wall;
      if (u.fx.burn) { u.fx.burn--; const d = Math.min(u.hp, u.fx.ash), by = B.units[u.fx.lit]; u.hp -= d; if (by) by.dealt += d; out.push({i: u.i, hit: d, hp: u.hp, burn: true}); if (!u.hp) drop(B, u, by, out); }
      unlock(B, out, [u], true);
    }
    if (u.hp > 0 && !u.fx.stun) { u.charge++; B.now = u.i; return out; }
    if (u.hp > 0) { if (!--u.fx.stun) delete u.fx.stun; out.push({i: u.i, text: 'Stunned, no turn'}); }
    B.queue.shift();
  }
}
const charged = u => u.charge >= MOVES[u.code].wait;
// Where a battle stands: health left per player, and who wins if it ended now. No one, for a dead heat. A boss who runs out the clock wins.
function standings(B, players) {
  const all = Array.from({length: players}, (_, p) => p), left = all.map(p => B.units.reduce((n, u) => n + (u.p === p ? u.hp : 0), 0)), top = Math.max(...left);
  const won = B.boss == null ? all.filter(p => left[p] === top) : B.units.some(u => u.boss && u.hp > 0) ? [B.boss] : all.filter(p => p !== B.boss);
  return {left, won: B.boss == null && won.length > 1 ? [] : won};
}


export {KIT, TIERS, BUILD, TEAM, ROUNDS, tierOf, cardOf, MOVES, GEAR, canUse, powerOf, HOME, atHome, turfs, WAYS, versions, HULKS, GOO, draftable, FORMATS, RULE, fits, MOST, EACH, bossOf, RISE, upOf, together, picks, kinds, unpick, trade, FULL, BAG, fair, newBattle, ALONE, suited, sideOf, alive, settled, inOrder, dmg, targets, become, drop, mates, foesOf, down, TESTS, soFar, passed, chances, unlock, act, takeTurn, advance, charged, standings};
