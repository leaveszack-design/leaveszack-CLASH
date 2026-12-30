// Copied from CLASH by build.mjs. Change it there.
/* ---- Card game: the cards and the rules. Nothing in here touches the page. ---- */

// Everyone's card: power tier, build, speed, basic move, special move, what the special does, and what the two moves sound like.
// Build: T is tough, G hits hard but breaks, S helps the team, B is in between. First pass, from the comics; a tier picked in the app wins over the one here.
const KIT = Object.fromEntries(`ant-man|mid|B|64|Shrinking punch|Giant-Man stomp|stun
black-panther|mid|B|74|Vibranium claws|Kinetic burst|chain
black-widow|street|G|76|Stinger shot|Widow’s Bite|stun
captain-america|mid|T|66|Shield throw|Avengers Assemble|rally
captain-marvel|heavy|B|80|Photon blast|Going Binary|big
falcon|street|B|72|Wing strike|Redwing|pierce
hawkeye|street|G|70|Quick arrow|Exploding arrow|chain
hulk|god|T|40|Smash|Madder and madder|rage
iron-man|heavy|B|68|Repulsor|Unibeam|pierce
quicksilver|mid|G|99|Speed punch|Blur|flurry
scarlet-witch|god|G|58|Hex bolt|Chaos wave|all
sentry|god|B|72|Sun punch|Million Exploding Suns|big
spider-man|mid|B|85|Web punch|Webbed up|stun
thor|god|B|62|Hammer throw|Chain lightning|all
vision|heavy|B|60|Solar beam|Phase strike|pierce
war-machine|heavy|B|48|Shoulder cannon|Everything at once|wild
wasp|mid|G|82|Stinger blast|Gone tiny|hide
daredevil|street|B|78|Billy club|Radar sense|hide
doctor-strange|god|G|56|Mystic bolt|Crimson Bands|stun
silver-surfer|god|B|95|Cosmic bolt|Power Cosmic|chain
human-torch|heavy|G|77|Fireball|Nova Flame|burn
invisible-woman|heavy|S|54|Force push|Force field|guard
mister-fantastic|mid|T|50|Stretch punch|Tied in knots|slow
the-thing|heavy|T|34|Rocky punch|Clobberin’ Time|big
adam-warlock|god|B|71|Cosmic punch|Cocoon|raise
blurp|street|T|44|Nibble|Eats everything|drain
cosmo|mid|S|59|Mind shove|Moved with her mind|guard
drax|heavy|T|42|Knife slash|The Destroyer|rage
gamora|mid|G|81|Sword slash|Deadliest in the galaxy|finish
groot|heavy|T|30|Branch smash|I am Groot|wall
kraglin|street|B|52|Blaster shot|Whistling arrow|chain
mantis|mid|S|51|Quick kick|Go to sleep|stun
nebula|mid|B|65|Baton strike|Rebuilt|rage
phyla-vell|heavy|B|67|Energy blast|Quantum burst|all
rocket|mid|G|73|Blaster shot|The big gun|pierce
star-lord|mid|B|69|Element guns|Dance-off|weak
yondu|mid|B|63|Blaster shot|Yaka arrow|wild
namor|heavy|B|61|Trident|Tidal wave|all
original-human-torch|heavy|B|57|Flame burst|Inferno|burn
spitfire|mid|G|93|Quick jab|Blitz|flurry
union-jack|street|B|60|Pistol shot|Silver dagger|finish
winter-soldier|street|B|75|Metal punch|One shot|pierce
ghost-rider|heavy|B|58|Chain whip|Penance Stare|weak
iron-fist|street|B|80|Kung fu strike|The Iron Fist|big
luke-cage|street|T|39|Haymaker|Unbreakable|wall
moon-knight|street|B|68|Crescent dart|Fist of Khonshu|flurry
punisher|street|G|55|Rifle burst|No mercy|wild
venom|heavy|T|56|Symbiote slam|We are hungry|drain
angel|mid|G|84|Diving strike|Metal wings|chain
beast|mid|B|70|Claw swipe|Doctor McCoy|heal
colossus|heavy|T|36|Steel punch|Fastball Special|big
cyclops|mid|B|62|Optic blast|Visor off|all
deadpool|mid|B|79|Katana slash|Maximum effort|flurry
gambit|mid|G|74|Bo staff|52 pickup|wild
iceman|heavy|B|53|Ice shard|Deep freeze|slow
jean-grey|god|G|64|Mind blast|Phoenix fire|burn
nightcrawler|mid|G|90|Sword slash|Bamf|hide
professor-x|heavy|S|45|Mind blast|Mind control|mind
rogue|heavy|B|55|Power punch|Borrowed powers|copy
storm|heavy|B|70|Wind gust|Lightning strike|chain
wolverine|mid|B|71|Claw slash|Berserker rage|rage
abomination|heavy|T|38|Slam|Gamma crush|big
apocalypse|god|T|43|Energy blast|Only the strong survive|finish
baron-zemo|street|B|61|Sword cut|Turned on each other|mind
bullseye|street|G|73|Thrown knife|Never misses|pierce
carnage|heavy|G|66|Tendril slash|Maximum Carnage|wild
doctor-doom|heavy|B|54|Gauntlet blast|Kneel before Doom|weak
doctor-octopus|mid|B|57|Tentacle strike|Four arms at once|flurry
dormammu|god|B|47|Dark flame|Dark Dimension|burn
galactus|god|T|25|Cosmic ray|Devour|drain
green-goblin|mid|G|76|Glider slash|Pumpkin bombs|chain
hela|god|G|65|Necroblades|Queen of the dead|raise
juggernaut|heavy|T|32|Shoulder charge|Unstoppable|pierce
kang|heavy|B|69|Future blast|Time loop|slow
killmonger|mid|B|72|Blade strike|Burn it all|finish
kingpin|street|T|35|Crushing punch|My city|rally
loki|heavy|G|75|Dagger throw|Scepter|mind
magneto|heavy|B|49|Metal storm|Master of magnetism|stun
mister-sinister|mid|B|58|Energy beam|Gene theft|drain
mystique|mid|G|75|Pistol shot|Shapeshift|copy
red-skull|mid|B|52|Pistol shot|Dust of Death|burn
sabretooth|mid|B|68|Claw swipe|Fresh meat|drain
thanos|god|T|46|Titan punch|The Mad Titan|big
ultron|heavy|B|63|Energy blast|Encephalo-beam|stun
nick-fury|street|S|62|Pistol shot|Helicarrier strike|all
maria-hill|street|B|64|Pistol shot|On my mark|rally
phil-coulson|street|S|56|Stun gun|Energy shield|guard
melinda-may|street|B|79|Spinning kick|The Cavalry|flurry
quake|heavy|B|65|Shockwave|Earthquake|all
fitz|street|S|48|Drone zap|Night-night gun|stun
simmons|street|S|50|Field scalpel|Antidote|cure
mack|street|T|41|Shotgun blast|Shotgun-axe|big
yo-yo|street|G|97|Quick punch|There and back|hide
mockingbird|street|B|74|Staff strike|Twin staves|chain
lance-hunter|street|G|58|Pistol shot|Lucky shot|pierce
sharon-carter|street|B|67|Pistol shot|Undercover|finish
aim|mid|S|45|Energy rifles|Mad science|weak
asgardian-warriors|heavy|T|46|Swords|Shield wall|guard
atlantean-army|mid|B|55|Spears|The sea rises|all
brood|mid|B|66|Stingers|Infection|burn
chitauri|mid|B|60|Energy staffs|The whole swarm|wild
doombots|mid|T|44|Blasters|For Doom|wall
dora-milaje|mid|B|77|Spear strike|Wakanda forever|rally
frost-giants|heavy|T|33|Ice clubs|Frozen solid|slow
hydra|street|B|51|Rifles|Two more take its place|raise
iron-legion|mid|B|64|Repulsors|Air strike|all
kree|mid|B|59|Blasters|The Accuser’s hammer|big
nova-corps|mid|B|78|Nova blast|Blockade|stun
outriders|mid|G|72|Claws|Swarm|flurry
sentinels|heavy|T|37|Mega blast|Adapts to you|copy
shield-agents|street|B|57|Rifles|Backup’s here|guard
skrulls|mid|B|63|Blasters|Any face|copy
the-hand|street|G|81|Shuriken|Ambush|finish
ultron-drones|mid|B|61|Blasters|Repair swarm|cure
kate-bishop|street|G|73|Quick draw|Trick arrows|wild
wiccan|heavy|S|57|Lightning bolt|Say it till it’s true|cure
hulkling|heavy|T|51|Claw slash|Excelsior|big
patriot|street|B|67|Throwing stars|First one in|rally
iron-lad|heavy|B|66|Armor blast|Rewind|raise
stature|mid|T|45|Giant kick|Madder means bigger|rage
speed|mid|G|98|Drive-by punch|Shake it apart|pierce
young-vision|mid|B|59|Solar beam|Walks through walls|hide
kid-loki|mid|G|70|Dagger toss|Trust me|mind
america-chavez|heavy|B|76|Flying punch|Star portal|stun
marvel-boy|mid|B|83|Twin pistols|White run|flurry
prodigy|street|S|54|Borrowed kung fu|Knows what you know|copy
ms-marvel|mid|B|61|Giant fist|Embiggen|big
ironheart|mid|B|67|Repulsor blast|Overload|chain
the-void|god|B|58|Shadow tendrils|Nothing but a shadow|finish
god-emperor-doom|god|T|49|Wave of his hand|Doom is law|pierce
dark-phoenix|god|B|57|Cosmic fire|Eats a star|drain
onslaught|god|T|42|Psychic blast|Every mind at once|mind
infinity-ultron|god|B|63|Mind Stone beam|All six stones|wild
world-breaker-hulk|god|T|36|Thunderclap|Breaks the world|all
strange-supreme|god|G|55|Dark tentacles|Takes your power|copy
king-thor|god|T|41|Necrosword|The last storm|chain
god-of-stories|god|S|60|Green magic|Holds time together|cure
maestro|heavy|T|37|Crushing fist|Trophy room|finish
red-hulk|heavy|T|35|Heat punch|Boiling over|burn
cosmic-ghost-rider|heavy|B|71|Hellfire shotgun|Cosmic hellfire|chain
superior-iron-man|heavy|B|68|Liquid metal blade|Perfection for a price|weak
hulkbuster|heavy|T|39|Steel haymaker|Piston hammer|flurry
mighty-thor|heavy|B|67|Hammer strike|Mjolnir in pieces|wild
the-maker|heavy|B|52|Stretched blade|A thousand years ahead|slow
hydra-supreme|heavy|T|62|Shield strike|Hail HYDRA|rally
white-vision|heavy|B|60|Cold beam|Diamond hard|wall
red-goblin|heavy|G|72|Burning claws|Carnage bombs|burn
old-man-logan|mid|T|53|Claw slash|One last fight|finish
miles-morales|mid|B|84|Web kick|Venom blast|stun
ghost-spider|mid|G|86|Spin kick|Drum solo|flurry
spider-man-2099|mid|G|82|Talon slash|Paralyzing bite|slow
black-suit-spider-man|mid|B|83|Black web punch|The suit takes over|rage
captain-carter|mid|T|65|Shield slam|Behind the shield|guard
sylvie|mid|G|80|Sword strike|Enchanted|mind
he-who-remains|mid|S|50|TemPad trick|Already saw it|hide
spider-man-noir|street|B|74|Revolver shot|Out of the dark|hide
ronin|street|G|77|Katana cut|Nothing left to lose|finish
alligator-loki|street|T|40|Chomp|Bites your hand off|weak
throg|street|B|74|Tiny hammer|Frog of Thunder|chain
my4yq6da3b6h|mid|T|58|Sonic spears|Energy shields|guard
shuri|mid|S|63|Gauntlet blast|Kimoyo beads|heal
okoye|street|G|79|Spear sweep|Vibranium throw|pierce
mbaku|mid|T|47|War club|Jabari battle cry|rally
nakia|street|G|77|Ring blades|Deep cover|hide
wkabi|street|T|52|Border axe|War rhino|chain
odin|god|T|44|Gungnir|Takes your powers away|weak
valkyrie|heavy|G|73|Dragonfang|Ride of the Valkyries|flurry
lady-sif|mid|B|69|Sword and shield|Goddess of war|big
heimdall|heavy|T|54|Hofund|Sees everything|pierce
beta-ray-bill|heavy|T|61|Stormbreaker|Worthy too|chain
jane-foster|street|S|51|Science gear|Doctor Foster|heal
yelena-belova|street|G|81|Twin batons|Widow’s dive|flurry
red-guardian|mid|T|44|Shield bash|Old war story|rally
us-agent|mid|B|63|Shield slam|By any means|finish
ghost|mid|G|75|Phase punch|Out of phase|hide
taskmaster|street|B|72|Stolen moves|Seen it once|copy
thunderbolt-ross|street|T|39|Service pistol|Calls in the army|wild
ikaris|heavy|G|79|Eye beams|Dive from orbit|big
sersi|mid|S|53|Matter shift|Turned to petals|stun
thena|heavy|G|83|Cosmic blade|Lost in battle|rage
gilgamesh|heavy|T|42|Cosmic fists|Nobody gets past|wall
makkari|mid|G|99|Speed punch|Sonic boom|chain
druig|mid|S|56|Mind push|Everybody stop|mind
black-bolt|god|B|65|Electron punch|One word|all
medusa|mid|B|71|Hair whip|Wrapped up|stun
karnak|street|G|78|Precise strike|Finds the flaw|pierce
gorgon|mid|T|46|Hoof kick|Seismic stomp|slow
lockjaw|mid|T|59|Chomp|Fetch|raise
crystal|heavy|S|60|Fire and wind|All four elements|wild
corvus-glaive|mid|G|74|Glaive slash|Won’t stay dead|rage
proxima-midnight|mid|B|76|Spear thrust|Black light|burn
ebony-maw|heavy|S|55|Telekinesis|Talks you into it|mind
cull-obsidian|heavy|T|38|Chain hammer|Berserk swing|big
supergiant|mid|S|58|Mind drain|Eats your thoughts|drain
mysterio|street|S|57|Gas bomb|None of it is real|hide
sandman|heavy|T|45|Sand fist|Sandstorm|all
electro|heavy|B|77|Electric bolt|Blackout|stun
vulture|street|G|76|Wing blades|Drops you from the sky|big
kraven|street|B|73|Hunting knife|The last hunt|finish
rhino|heavy|T|36|Horn toss|Full charge|slow
cable|heavy|B|59|Plasma rifle|Back a few seconds|cure
domino|street|G|75|Twin pistols|Lucky day|wild
psylocke|mid|G|80|Katana|Psychic knife|stun
x-23|mid|G|85|Foot claw|Trigger scent|rage
bishop|mid|T|57|Plasma gun|Sends it back|drain
blade|mid|G|82|Silver sword|Daywalker|finish
man-thing|heavy|T|33|Swamp fist|Burns the fearful|burn
werewolf-by-night|mid|B|79|Claw swipe|Full moon|flurry
elsa-bloodstone|street|G|74|Shotgun|Monster hunter|finish
morbius|mid|B|78|Claws|Blood drain|drain
knull|god|B|53|All-Black|King in Black|drain
gorr|god|G|61|Shadow blade|Kills gods|finish
mephisto|god|S|48|Hellfire|Makes you a deal|mind
ego|god|T|29|Tendrils of light|The Expansion|all
surtur|god|T|34|Twilight Sword|Ragnarok|wild
ronan|heavy|T|49|Universal Weapon|Judgment|weak
odinforce-thor|god|B|67|Thunder fist|The Allfather’s storm|all
worthy-captain-america|heavy|B|66|Shield and hammer|Mjolnir answers|chain
shang-chi|mid|B|86|Master strike|The Ten Rings|big
cloak-and-dagger|mid|S|70|Light daggers|Light and dark|cure
the-hood|mid|T|61|Two pistols|Half demon|rage
she-hulk|heavy|T|57|Gamma punch|Objection!|stun
nova|heavy|G|90|Gravity blast|Human rocket|pierce
magik|heavy|G|83|Soulsword|Stepping discs|flurry
emma-frost|heavy|T|62|Mind stab|Diamond form|wall
black-cat|street|G|87|Claw swipe|Bad luck|weak
jessica-jones|mid|T|56|Right hook|Case closed|finish
elektra|street|G|89|Twin sais|Through the heart|pierce
the-mandarin|heavy|S|60|Ring blast|One for every finger|wild
chaos-abomination|heavy|B|41|Grave slam|Death sent him back|drain
magus|god|B|68|Soul blast|Takes your soul|drain
modok|heavy|S|42|Doomsday chair|Brain beam|pierce
hammer-eater-loki|mid|T|44|Chomp|Burps lightning|chain
miss-america|heavy|G|78|Flying kick|Punches through worlds|pierce
archangel|heavy|G|85|Razor wing|Wings full of knives|wild
giant-man|heavy|T|41|Backhand|Swats you out of the sky|chain
age-of-apocalypse|god|T|47|Giant fist|Wipes out the weak|all
thor-corps|heavy|B|60|Hammers|It rains hammers|wild
giganto|heavy|T|28|Belly flop|Tail like a tidal wave|all
citizen-v|mid|B|66|Sword flourish|Everybody loves a hero|rally
dark-beast|mid|G|74|Scalpel claws|You’re the experiment|burn
king-of-the-dead|heavy|B|76|Ghost claws|Every king before him|raise
symbiote-widow|mid|G|80|Black blade|Eight sharp legs|flurry
brood-queen|heavy|T|35|Tail stinger|Calls the whole hive|wild
dark-hawkeye|mid|G|76|Quick shot|Right between the eyes|finish
illuminati-carter|heavy|B|72|Shield throw|Jet pack charge|chain
binary|god|B|86|Star fire|White hole|all
dark-carnage|god|G|68|Bone blades|Absolute carnage|wild
leviathan|heavy|T|36|Rams you|Right through the building|pierce
juggernaut-colossus|heavy|S|52|Flaming fist|Nothing stops him|pierce
chief-cosmo|mid|S|62|Psychic bark|Sit. Stay.|stun
phoenix-cyclops|god|G|66|Burning glare|Opens both eyes|all
shadowland-daredevil|mid|G|80|Hidden blades|The demon in his ear|rage
dreadpool|heavy|G|80|Both swords|Kills the whole universe|finish
superior-spider-man|mid|G|84|Talon swipe|Four extra legs|wild
vibranium-doombots|heavy|T|46|Charged fists|Gives it all back|all
midnight-angels|heavy|G|82|Energy spears|Drop out of the sky|chain
eternity-dormammu|god|T|44|Burning star|Remakes the universe|all
power-stone-drax|god|T|39|Glowing fist|Swallowed the Power Stone|big
captain-america-sam|mid|B|76|Shield and wings|On your left|chain
the-doctor|mid|S|52|Pistol shot|Hold still|weak
ymir|god|T|26|Ice club|Winter that never ends|slow
lifebringer|god|S|30|Golden light|Gives life back|raise
horseman-gambit|heavy|G|76|Poison cards|The death card|burn
requiem|heavy|G|83|Thanos’s sword|Cuts through space|pierce
king-of-hell|god|B|60|Hellfire chain|Hell’s new boss|all
gwenom|heavy|G|87|Venom kick|All teeth|drain
grootfall|god|T|26|Crushing roots|Grows over everything|drain
queen-in-black|god|G|67|Symbiote blade|Lets the symbiotes loose|wild
emperor-hulkling|heavy|B|58|Star sword|Two fleets, one order|rally
negative-zone-torch|god|G|79|Fireball|A million bugs on fire|all
secret-empire|mid|T|52|Rifles|They’re everywhere|weak
omega-iceman|god|S|55|Ice fist|Freezes everything|all
malice|heavy|G|60|Invisible spike|A hundred invisible spikes|wild
immortal-iron-fist|mid|B|84|Chi strike|The dragon wakes up|chain
kid-immortus|heavy|B|64|Time blast|Knocks you into next week|stun
house-party-protocol|heavy|G|70|Repulsors|Every suit he owns|wild
lady-ironheart|heavy|B|63|Mace swing|Light and truth|big
kuurth|god|T|34|Cursed hammer|Breaker of Stone|all
lady-kate|mid|G|75|Longbow|Holds the wall|pierce
agent-of-asgard|mid|B|75|Quick cut|The sword of truth|finish
king-killmonger|heavy|B|76|Gold claws|The throne is his|rally
mayor-fisk|mid|T|37|Crushing grip|That’s illegal now|stun
captain-kraglin|mid|G|58|Blaster shot|Whistles it just right|wild
supreme-intelligence|heavy|S|30|Mind blast|A million minds at once|mind
commander-hunter|mid|G|60|Two quick shots|Calls in S.T.R.I.K.E.|all
power-man|mid|T|43|Right cross|Sweet Christmas|big
director-mack|mid|T|44|Shotgun-axe|Everybody goes home|guard
king-magnus|god|B|51|Iron spears|Every scrap of metal|all
celestial-madonna|heavy|S|54|Vine lash|Everything grows back|raise
director-hill|mid|B|66|Rifle shot|Welcome to Pleasant Hill|mind
the-protector|heavy|B|81|Nega-Band blast|Covers the whole team|guard
robot-may|mid|B|80|Steel kick|The wires are showing|rage
prowler-miles|mid|G|82|Claw gauntlet|The wrong Miles|pierce
sinister-system|heavy|B|56|Cane strike|Everybody’s Sinister|wild
super-mockingbird|mid|G|79|Staff slam|Runs on both serums|flurry
khonshus-champion|heavy|G|72|Crescent blade|Drops the moon on you|big
x-men-ms-marvel|mid|S|66|Stretchy punch|Both fists, every size|flurry
wakandan-space-empire|heavy|T|60|Star spears|Five galaxies’ worth|all
queen-of-madripoor|mid|B|78|Twin pistols|The whole island’s hers|mind
phoenix-namor|god|B|64|Burning trident|Drowns a country|all
gauntlet-nebula|god|B|62|Wave of the glove|It’s her turn now|big
the-unseen|mid|S|50|Shot from the moon|Watches all of it|pierce
uncanny-spider-man|mid|G|91|Swing kick|Bamf, thwip, bamf|flurry
nova-centurions|heavy|B|80|Nova blast|More power for the rest|rally
thinkers-torch|heavy|B|60|Fire blast|Does what he’s told|burn
the-outrider|heavy|G|78|Claws in the dark|Already in your head|mind
captain-america-eli|mid|B|70|Shield strike|My grandfather’s shield|guard
ghost-rider-coulson|heavy|G|56|Burning chain|Kept the tie on|burn
martyr|heavy|G|70|Dark sword|Death’s favorite|drain
future-prodigy|mid|B|62|Knows your move|Knows how this ends|finish
destroyer-of-worlds|god|G|66|Shockwave|Cracks the planet|all
terrigen-quicksilver|mid|G|99|Speed punch|Runs into tomorrow|hide
red-onslaught|god|T|44|Psychic blast|Turns you on each other|mind
power-armor-rocket|heavy|T|50|Mech fist|Every gun it’s got|wild
unity-rogue|heavy|S|58|Ion punch|Wonder Man’s power|big
good-guy-sabretooth|mid|T|66|Claw swipe|Takes the hit for you|wall
house-of-m-wanda|god|B|60|Red lightning|Makes the world over|raise
nimrod|heavy|S|50|Plasma blast|Puts himself back together|rage
power-broker|mid|B|70|Quiet shot|Everybody owes her|weak
hammer-agents|mid|B|58|Rifles|Osborn’s orders|finish
silver-surfer-black|god|G|94|Black bolt|Lights up the dark|big
deathlok-simmons|mid|T|54|Metal fist|Locked on|pierce
super-skrulls|heavy|B|64|Burning rock fist|Every power at once|wild
quicksilver-tommy|mid|B|99|Speed punch|There before you blink|flurry
white-suit-2099|mid|S|84|Talon slash|Boot jets|pierce
the-spider|mid|T|68|Haymaker|One last case|finish
mi13-spitfire|mid|B|95|Speed slash|Takes a bite|drain
master-of-the-sun|heavy|G|73|Element gun|Aims with the whole sun|wild
stinger|mid|G|80|Stinger blast|Zaps you from everywhere|chain
goddess-of-thunder|god|B|71|Stormcaster|The storm of storms|all
enchantress|mid|S|78|Green bolt|Look at me|stun
king-thanos|god|S|43|Old sword|There’s nobody left|finish
the-hands-demon|heavy|T|40|Demon claw|Swallows the light|drain
blackbeard|heavy|S|36|Rocky hook|Fire the cannons|wild
officer-throg|mid|B|76|Hammer and badge|You’re under arrest|stun
the-phalanx|heavy|S|54|Cables|You’re one of us now|mind
pendragon-union-jack|mid|B|66|Knight’s sword|The Green Knight’s gift|big
king-in-black-venom|god|T|58|Black sword|The whole hive answers|all
iron-patriot|heavy|T|50|Repulsor blast|Fireworks|all
red-queen|heavy|G|83|Red stinger|Settles the score|flurry
demiurge|god|S|59|Just thinks it|And then it’s true|raise
captain-america-bucky|mid|B|76|Shield and pistol|Shield, shot, shield|flurry
slingshot|mid|G|98|Metal fist|Everywhere at once|flurry
original-yondu|mid|G|65|Bow shot|The arrow turns around|pierce
iron-lads-armor|heavy|T|56|Plasma cannon|Closes up tight|wall
black-panther-shuri|heavy|G|78|Gauntlet claws|Panther strike|chain
midnight-angel-okoye|mid|G|83|Flying spear|Dives off the cliff|big
king-mbaku|heavy|T|49|Mountain fists|The whole mountain answers|guard
malice-nakia|mid|G|82|Poison blades|Nothing left but grudges|burn
captain-wkabi|mid|T|55|Border axe|Stands in front of the king|wall
destroyer-odin|god|T|40|Odinsword|Opens the visor|pierce
king-valkyrie|heavy|B|74|Dragonfang|For New Asgard|rally
berserker-sif|heavy|G|74|Wild swing|The berserker spell|rage
blind-heimdall|heavy|B|52|Hofund|Doesn’t need eyes|finish
twilight-sword-bill|god|B|63|Burning sword|The Twilight Sword|all
white-widow|mid|G|84|Baton strike|Knives out|finish
new-avenger-alexei|mid|S|48|Bear hug|Officially an Avenger|wall
captain-america-walker|mid|G|68|Shield slam|Loses his temper|rage
saboteur-ghost|mid|B|72|Hacked blaster|Shuts everything down|stun
taskmaster-antonia|mid|B|77|Sword and shield|Every fight she’s watched|flurry
ikaris-the-betrayer|god|G|80|Burning stare|Doesn’t hold back|all
uni-mind-sersi|heavy|S|54|Marble touch|Turns you to stone|stun
mahd-wyry-thena|heavy|G|88|Gold blades|Fights everyone at once|wild
the-forgotten-one|heavy|S|46|Old-fashioned punch|All the legends were him|rage
hurricane|mid|B|99|Running punch|Runs up a hurricane|all
prime-eternal-druig|heavy|S|57|Crushing thought|On your knees|weak
the-midnight-king|god|G|66|Electron fist|Says a whole sentence|big
queen-of-new-attilan|heavy|B|73|Royal whip|The whole room’s in her hair|all
magister-karnak|mid|B|80|One finger|The flaw in everything|finish
twice-changed-gorgon|heavy|T|48|Claw and hoof|Roars the ground apart|all
pet-avengers-lockjaw|heavy|S|58|Chomp|Good boys, all of them|wild
the-peoples-crystal|heavy|S|61|Fire and ice|Everybody loves Crystal|cure
lord-corvus-glaive|heavy|B|75|Glaive sweep|Sits on the throne|rally
proxima-reborn|heavy|G|78|Midnight spear|One star, one throw|pierce
thanes-teacher|heavy|S|57|Flying needles|Whispers in your ear|stun
black-dwarf|heavy|S|40|War hammer|Walks right through it|wall
supergiants-ghost|mid|S|60|Cold thoughts|Nothing but mind|hide
old-man-logans-mysterio|mid|S|58|Green gas|You see enemies|mind
mud-thing|heavy|S|42|Mud slap|Buried in mud|slow
supercharged-electro|heavy|G|82|Lightning hand|Pure electricity|chain
young-vulture|mid|G|80|Razor wings|Steals your years|drain
kraven-in-black|mid|B|76|Bare hands|Six feet under|slow
mech-rhino|heavy|S|42|Horn drill|Everything on the tank|wild
savior-cable|god|B|60|Mind over metal|A hand the size of a city|big
apocalypses-domino|mid|G|77|Head hunter’s shot|Your luck ran out|finish
captain-britain|heavy|B|78|Psychic sword|The shield of Britain|guard
all-new-wolverine|heavy|G|87|Claw cross|This one’s for Logan|flurry
bishop-the-hunter|heavy|B|60|Cyborg arm|Chases you through time|pierce
blood-hunt-blade|heavy|G|84|Cursed sword|Puts out the sun|all
guardian-of-the-nexus|heavy|S|38|Swamp grip|Every world at once|stun
blood-hunt-werewolf|heavy|G|81|Huge claws|Off the leash|wild
elsa-of-the-wall|mid|B|76|Shotgun|Holds the line|wild
bat-morbius|heavy|B|79|Wing swipe|All bat|rage
lightforce-knull|god|G|55|Burning light|Supernova|all
gorr-of-the-black-world|god|B|58|Shadow whip|A planet of prisoners|all
council-of-red|god|S|50|Ten deals at once|Every devil there is|wild
the-necroworld|god|T|31|Black tendrils|A planet with teeth|drain
eternal-flame-surtur|god|S|35|Burning sword|Asgard burns|all
power-stone-ronan|god|T|47|Purple hammer|Judges the whole planet|all
commander-shang-chi|heavy|B|85|Perfect kick|Five houses, five weapons|wild
swapped-cloak-and-dagger|mid|S|71|Dark daggers|Dark and light|drain
infinity-hood|heavy|B|63|Stolen power|One stone at a time|chain
winter-hulk|heavy|S|52|Cold fist|Follows orders|finish
nova-prime|god|G|91|Nova Force|The whole Nova Force|all
darkchild|heavy|B|84|Burning Soulsword|All of Limbo|wild
white-queen|heavy|G|60|Crushing thought|Checkmate|finish
iron-cat|mid|B|86|Repulsor claw|Bad luck at full power|chain
jewel|mid|B|68|Flying punch|Believed in it once|rally
daredevil-elektra|mid|G|88|Sai strike|No killing. She promised|stun
wenwu|god|G|70|Ring strike|A thousand years of practice|flurry`.split('\n').map(l => { const [id, ...k] = l.split('|'); return [id, k]; }));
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
  hit: {aim: 'foe', wait: 0},
  big: {aim: 'foe', wait: 2},
  pierce: {aim: 'foe', wait: 2},
  finish: {aim: 'foe', wait: 2},
  drain: {aim: 'foe', wait: 2},
  weak: {aim: 'foe', wait: 2},
  slow: {aim: 'foe', wait: 2},
  burn: {aim: 'foe', wait: 2},
  stun: {aim: 'foe', wait: 3},
  chain: {aim: 'foe', wait: 2},
  all: {aim: 'foe', wait: 3},
  wild: {aim: 'foe', wait: 3},
  flurry: {aim: 'foe', wait: 2},
  mind: {aim: 'foe', wait: 3},
  copy: {aim: 'foe', wait: 3},
  heal: {aim: 'ally', wait: 2},
  cure: {aim: '', wait: 3},
  guard: {aim: '', wait: 3},
  rally: {aim: '', wait: 3},
  wall: {aim: '', wait: 2},
  rage: {aim: '', wait: 2},
  hide: {aim: '', wait: 2},
  raise: {aim: '', wait: 3},
  // team-ups: both of them at once, so the power here is both people's added up
  crush: {aim: 'foe'},
  breach: {aim: 'foe'},
  pin: {aim: 'foe'},
  sweep: {aim: 'foe'},
  barrage: {aim: 'foe'},
  rescue: {aim: 'foe'},
  // what a boss can do that nobody else can. One each, on top of everything else they have
  wipe: {aim: '', wait: 3},
  silence: {aim: '', wait: 3},
  dread: {aim: '', wait: 3},
  smite: {aim: 'foe', wait: 3},
  renew: {aim: '', wait: 3},
  surge: {aim: 'foe', wait: 3},
  feast: {aim: '', wait: 3},
  hush: {aim: '', wait: 3},
  horsemen: {aim: '', wait: 3},
  swarm: {aim: '', wait: 3},
  grave: {aim: '', wait: 3},
  halve: {aim: '', wait: 3},
  cull: {aim: '', wait: 3},
  hellfire: {aim: '', wait: 3},
  fortify: {aim: '', wait: 3},
  // items: one use in a battle
  bolt: {aim: 'foe'},
  snap: {aim: 'foe'},
  wish: {aim: ''},
  curse: {aim: 'foe'},
  sever: {aim: 'foe'},
  nullify: {aim: 'foe'},
  cleave: {aim: 'foe'},
  ward: {aim: ''},
  rewind: {aim: ''},
  snare: {aim: 'foe'},
  grow: {aim: ''},
  herb: {aim: ''},
  winter: {aim: 'foe'},
  focus: {aim: ''},
  reap: {aim: 'foe'},
  blast: {aim: 'foe'},
  relic: {aim: 'foe'},
};
// Items: what they do, and who has used them in the comics (Vision’s hammer moment is from the movies). Anything he adds himself works for anyone.
const GEAR = {
  mjolnir: ['bolt', 'thor captain-america storm vision loki black-widow mighty-thor king-thor throg hydra-supreme odinforce-thor worthy-captain-america jane-foster beta-ray-bill odin'],
  'infinity-gauntlet': ['snap', 'thanos nebula adam-warlock gamora iron-man captain-america hulk black-panther mister-fantastic doctor-doom deadpool infinity-ultron the-hood'],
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
  cerebro: ['focus', 'professor-x jean-grey cyclops beast psylocke storm onslaught dark-phoenix emma-frost'],
  necrosword: ['reap', 'gorr knull hela venom carnage'],
  'hadron-enforcer': ['blast', 'rocket star-lord gamora drax mantis nebula kraglin yondu'],
};
const canUse = (item, id) => !GEAR[item] || GEAR[item][1].split(' ').some(x => x === id || x === baseOf(id));
const powerOf = item => GEAR[item]?.[0] || 'relic';
// Home turf: 15% more health and power for whoever knows their way around. Maps get picked in this order too: Earth, then space, then everywhere else.
const HOME = {
  'new-york-city': 'spider-man miles-morales ghost-spider spider-man-noir spider-man-2099 black-suit-spider-man daredevil luke-cage iron-fist kingpin punisher bullseye kate-bishop ms-marvel moon-knight green-goblin red-goblin doctor-octopus electro vulture sandman rhino mysterio the-hand cloak-and-dagger the-hood she-hulk black-cat jessica-jones elektra',
  'avengers-tower': 'iron-man captain-america hawkeye black-widow vision war-machine falcon hulk quicksilver scarlet-witch sentry ultron ironheart yelena-belova red-guardian us-agent iron-legion ultron-drones hulkbuster superior-iron-man white-vision infinity-ultron worthy-captain-america the-void ronin she-hulk',
  'avengers-mansion': 'captain-america iron-man thor hulk wasp ant-man vision scarlet-witch quicksilver hawkeye black-panther she-hulk kate-bishop patriot hulkling wiccan speed stature young-vision iron-lad prodigy marvel-boy america-chavez',
  'daily-bugle': 'spider-man miles-morales ghost-spider spider-man-noir spider-man-2099 black-suit-spider-man black-cat venom green-goblin red-goblin vulture electro',
  'hells-kitchen': 'daredevil elektra punisher kingpin bullseye jessica-jones luke-cage iron-fist the-hand',
  'sanctum-sanctorum': 'doctor-strange strange-supreme wiccan scarlet-witch magik america-chavez',
  'baxter-building': 'mister-fantastic invisible-woman human-torch the-thing the-maker medusa crystal ant-man silver-surfer',
  'xaviers-school': 'professor-x cyclops jean-grey beast angel iceman wolverine storm rogue gambit nightcrawler colossus magneto deadpool x-23 bishop psylocke onslaught dark-phoenix magik emma-frost sentinels juggernaut',
  'the-raft': 'carnage doctor-octopus electro sandman rhino vulture mysterio kraven abomination taskmaster baron-zemo the-hood juggernaut ghost us-agent thunderbolt-ross red-hulk',
  helicarrier: 'nick-fury maria-hill phil-coulson melinda-may quake fitz simmons mack yo-yo mockingbird lance-hunter sharon-carter shield-agents black-widow hawkeye falcon winter-soldier thunderbolt-ross hydra captain-marvel hydra-supreme',
  'san-francisco': 'ant-man wasp stature venom carnage ghost cyclops domino cable psylocke bishop shang-chi',
  wakanda: 'black-panther shuri okoye mbaku nakia wkabi killmonger dora-milaje my4yq6da3b6h storm winter-soldier',
  latveria: 'doctor-doom god-emperor-doom doombots baron-zemo red-skull mister-sinister mephisto dormammu morbius werewolf-by-night kang iron-lad',
  london: 'union-jack spitfire captain-carter original-human-torch captain-america winter-soldier namor blade red-skull',
  sokovia: 'ultron ultron-drones scarlet-witch quicksilver vision baron-zemo speed infinity-ultron white-vision',
  egypt: 'apocalypse moon-knight kang storm',
  madripoor: 'wolverine sabretooth mystique black-widow taskmaster aim hydra baron-zemo the-hood sharon-carter psylocke gambit',
  'weapon-x': 'wolverine x-23 sabretooth deadpool old-man-logan',
  krakoa: 'professor-x magneto apocalypse cyclops jean-grey storm emma-frost nightcrawler wolverine rogue gambit iceman angel beast colossus magik mystique mister-sinister sabretooth juggernaut x-23 bishop psylocke domino cable',
  'savage-land': 'wolverine x-23 sabretooth old-man-logan kraven man-thing werewolf-by-night elsa-bloodstone groot hulk world-breaker-hulk maestro red-hulk abomination rhino brood lockjaw skrulls',
  atlantis: 'namor atlantean-army iceman storm crystal man-thing alligator-loki doctor-octopus',
  'kun-lun': 'iron-fist shang-chi',
  'ta-lo': 'shang-chi the-mandarin',
  attilan: 'black-bolt medusa karnak gorgon lockjaw crystal quicksilver ms-marvel quake yo-yo',
  knowhere: 'star-lord gamora drax rocket groot mantis nebula cosmo kraglin yondu blurp adam-warlock phyla-vell nova-corps knull ego nova',
  titan: 'thanos corvus-glaive proxima-midnight ebony-maw cull-obsidian supergiant outriders chitauri ikaris sersi thena gilgamesh makkari druig gorr galactus silver-surfer cosmic-ghost-rider',
  xandar: 'nova nova-corps star-lord',
  hala: 'kree ronan captain-marvel marvel-boy phyla-vell hulkling',
  sakaar: 'hulk world-breaker-hulk beta-ray-bill valkyrie brood',
  vormir: 'red-skull black-widow hawkeye ronin gamora thanos nebula',
  'egos-planet': 'ego star-lord mantis yondu drax rocket groot gamora nebula kraglin',
  klyntar: 'knull venom carnage black-suit-spider-man red-goblin',
  asgard: 'thor loki odin valkyrie lady-sif heimdall hela surtur beta-ray-bill jane-foster throg kid-loki sylvie alligator-loki mighty-thor king-thor odinforce-thor god-of-stories asgardian-warriors',
  jotunheim: 'frost-giants loki sylvie kid-loki alligator-loki god-of-stories iceman',
  muspelheim: 'surtur ghost-rider cosmic-ghost-rider human-torch original-human-torch mephisto',
  hel: 'hela valkyrie ghost-rider mephisto',
  'dark-dimension': 'dormammu doctor-strange strange-supreme the-hood cloak-and-dagger',
  'quantum-realm': 'ant-man wasp stature kang ghost',
  'end-of-time': 'he-who-remains kang iron-lad loki sylvie god-of-stories kid-loki alligator-loki infinity-ultron captain-carter deadpool cable bishop spider-man-2099',
};
const atHome = (id, place) => !!HOME[place]?.split(' ').some(x => x === id || x === baseOf(id)), turfs = id => Object.keys(HOME).filter(p => atHome(id, p));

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
jane-foster|mighty-thor|item mjolnir||Use Mjolnir.
abomination|chaos-abomination|fallen 5||Still be standing once five cards have fallen, on any team.
adam-warlock|magus|round 5||Still be standing in round 5. His future shows up.
aim|modok|round 3|Wake up M.O.D.O.K.|From round 3 on, they can skip a turn to wake him up.
alligator-loki|hammer-eater-loki|uses 2||Use his special twice. Something was bound to go down.
america-chavez|miss-america|dealt 120||Deal 120 damage.
angel|archangel|low 50|Take Apocalypse’s deal|Under half his health, he can skip a turn to take Apocalypse’s deal.
ant-man|giant-man|uses 1||Use his special. This time he stays that big.
apocalypse|age-of-apocalypse|kos 2||Take out two enemies. Only the strong survive.
asgardian-warriors|thor-corps|round 3|Call every Thor|From round 3 on, they can skip a turn to call every Thor there is.
atlantean-army|giganto|grief|Blow the horn|After a teammate falls, they can skip a turn to blow Namor’s horn.
baron-zemo|citizen-v|grief|Put on the costume|After a teammate falls, he can skip a turn to pass himself off as a hero.
beast|dark-beast|kos 1||Take someone out. He was supposed to be the doctor.
black-panther|king-of-the-dead|fallen 4||Still be standing once four cards have fallen, on any team.
black-widow|symbiote-widow|grief|Let the symbiote in|After a teammate falls, she can skip a turn to let a symbiote in.
brood|brood-queen|grief|Wake the queen|After a teammate falls, they can skip a turn to wake the queen.
bullseye|dark-hawkeye|dealt 50||Deal 50 damage. He doesn’t miss, so it won’t take long.
captain-carter|illuminati-carter|hits 4||Get hit four times and stay up. She could do this all day.
captain-marvel|binary|hits 3||Get hit three times and stay up. She soaks it all in.
carnage|dark-carnage|kos 2||Take out two enemies. He keeps a piece of each.
chitauri|leviathan|round 3|Call a Leviathan|From round 3 on, they can skip a turn to call one down.
colossus|juggernaut-colossus|low 50|Swear himself away|Under half his health, he can skip a turn to trade himself for power.
cosmo|chief-cosmo|uses 1||Use her special.
cyclops|phoenix-cyclops|loss 2||Lose two teammates. Their share of the fire goes to him.
daredevil|shadowland-daredevil|kos 1||Take someone out. That’s the line he wasn’t supposed to cross.
deadpool|dreadpool|kos 2||Take out two enemies. Then he can’t stop.
doctor-octopus|superior-spider-man|low 50|Swap bodies|Under half his health, he can skip a turn to swap bodies with Spider-Man.
doombots|vibranium-doombots|hits 4||Get hit four times and stay up. The armor stores it.
dora-milaje|midnight-angels|round 3|Suit up|From round 3 on, they can skip a turn to put on the armor.
dormammu|eternity-dormammu|round 5||Still be standing in round 5.
drax|power-stone-drax|hits 4|Eat the shiny rock|After he’s been hit four times, he can skip a turn to swallow the Power Stone.
falcon|captain-america-sam|grief|Pick up the shield|After a teammate falls, he can skip a turn to pick up the shield.
fitz|the-doctor|round 3|Plug into the Framework|From round 3 on, he can skip a turn to plug into the Framework.
frost-giants|ymir|round 5||Still be standing in round 5. He takes a while to wake up.
galactus|lifebringer|low 50|Finish growing|Under half his health, he can skip a turn to climb back in his ship and finish growing.
gambit|horseman-gambit|grief|Join Apocalypse|After a teammate falls, he can skip a turn to join Apocalypse.
gamora|requiem|god||Take out a god, or any two enemies.
ghost-rider|king-of-hell|kos 2||Take out two enemies.
ghost-spider|gwenom|low 50||Drop under half her health and make it to her next turn.
groot|grootfall|round 4||Still be standing in round 4. He just keeps growing.
hela|queen-in-black|god||Take out a god, or any two enemies.
hulkling|emperor-hulkling|round 3|Take the throne|From round 3 on, he can skip a turn to take the throne.
human-torch|negative-zone-torch|loss 2||Lose two teammates. Then he holds the door by himself.
hydra|secret-empire|kos 1||Take someone out.
iceman|omega-iceman|uses 2||Use his special twice.
invisible-woman|malice|hits 5||Get hit five times and stay up. Something in her snaps.
iron-fist|immortal-iron-fist|uses 2||Use his special twice.
iron-lad|kid-immortus|round 4||Still be standing in round 4. You can’t outrun time.
iron-legion|house-party-protocol|grief|Call every suit|After a teammate falls, they can skip a turn to call in every suit there is.
ironheart|lady-ironheart|duo||Use a team-up.
juggernaut|kuurth|round 4|Pick up the hammer|From round 4 on, he can skip a turn to pick up the hammer.
kate-bishop|lady-kate|loss 2||Lose two teammates. Someone has to hold the wall.
kid-loki|agent-of-asgard|low 50|Let the old Loki in|Under half his health, he can skip a turn to let his older self take over.
killmonger|king-killmonger|kos 1||Take someone out.
kingpin|mayor-fisk|round 4||Still be standing in round 4. Then the votes come in.
kraglin|captain-kraglin|grief|Think of Yondu|After a teammate falls, he can skip a turn to do it the way Yondu taught him.
kree|supreme-intelligence|grief|Ask for orders|After a teammate falls, they can skip a turn to ask the Supreme Intelligence what to do.
lance-hunter|commander-hunter|round 3|Take the top job|From round 3 on, he can skip a turn to take the top job.
luke-cage|power-man|duo||Use a team-up. He always worked better with a partner.
mack|director-mack|grief|Take over|After a teammate falls, he can skip a turn to take over.
magneto|king-magnus|grief|Wish for a better world|After a teammate falls, he can skip a turn to ask Wanda for a better world.
mantis|celestial-madonna|grief|Become who she is|After a teammate falls, she can skip a turn to become who she was born to be.
maria-hill|director-hill|round 3|Take command|From round 3 on, she can skip a turn to take command.
marvel-boy|the-protector|duo||Use a team-up.
melinda-may|robot-may|low 50||Drop under half her health and make it to her next turn. That’s when the wires show.
miles-morales|prowler-miles|kos 1||Take someone out.
mister-sinister|sinister-system|uses 2||Use his special twice. He needs your genes.
mockingbird|super-mockingbird|low 50|Take the serum|Under half her health, she can skip a turn to take the serum.
moon-knight|khonshus-champion|kos 1||Take someone out. He takes their powers too.
ms-marvel|x-men-ms-marvel|low 50|Join the X-Men|Under half her health, she can skip a turn to come back as one of the X-Men.
my4yq6da3b6h|wakandan-space-empire|round 4||Still be standing in round 4.
mystique|queen-of-madripoor|kos 1||Take someone out.
namor|phoenix-namor|avenge||Lose a teammate, then take someone out.
nebula|gauntlet-nebula|gods 5|Take the Gauntlet|Against a god, or anyone from round 5 on, she can skip a turn to take the Infinity Gauntlet.
nick-fury|the-unseen|fallen 4||Still be standing once four cards have fallen. He has to watch.
nightcrawler|uncanny-spider-man|uses 1||Use his special. Now he needs a disguise.
nova-corps|nova-centurions|loss 1||Lose a teammate. The power goes to whoever’s left.
original-human-torch|thinkers-torch|struck||Get hit by somebody’s special and stay up. Someone else is at the controls.
outriders|the-outrider|uses 1||Use their special. The rest of them were a distraction.
patriot|captain-america-eli|kos 1||Take someone out. He grows into it.
phil-coulson|ghost-rider-coulson|gods 5|Let the Rider in|Against a god, or anyone from round 5 on, he can skip a turn to let the Ghost Rider in.
phyla-vell|martyr|grief|Trade her soul|After a teammate falls, she can skip a turn to trade her soul for more power.
prodigy|future-prodigy|uses 1||Use his special. This time he keeps what he learns.
quake|destroyer-of-worlds|loss 2||Lose two teammates. Nobody’s left to hold her back.
quicksilver|terrigen-quicksilver|low 50|Breathe the mist|Under half his health, he can skip a turn to breathe the Terrigen Mist.
red-skull|red-onslaught|low 50||Drop under half his health and make it to his next turn.
rocket|power-armor-rocket|low 50|Climb in the suit|Under half his health, he can skip a turn to climb in the suit.
rogue|unity-rogue|uses 1||Use her special. This time it sticks.
sabretooth|good-guy-sabretooth|struck||Get hit by somebody’s special and stay up. A spell turns him around.
scarlet-witch|house-of-m-wanda|loss 2||Lose two teammates. She won’t lose another.
sentinels|nimrod|round 4||Still be standing in round 4. The future sends a better one.
sharon-carter|power-broker|kos 1||Take someone out.
shield-agents|hammer-agents|grief|Hand it to Osborn|After a teammate falls, they can skip a turn to let Norman Osborn run things.
silver-surfer|silver-surfer-black|goo||Take out two enemies, or just one if there’s a symbiote in the fight.
simmons|deathlok-simmons|low 50|Get rebuilt|Under half her health, she can skip a turn to get rebuilt.
skrulls|super-skrulls|uses 1||Use their special.
speed|quicksilver-tommy|round 4||Still be standing in round 4. He grows up fast.
spider-man-2099|white-suit-2099|low 50||Drop under half his health and make it to his next turn. The old suit’s done.
spider-man-noir|the-spider|loss 2||Lose two teammates. Then the mask goes back on.
spitfire|mi13-spitfire|low 50||Drop under half her health and make it to her next turn. Then the vampire wakes up.
star-lord|master-of-the-sun|round 4||Still be standing in round 4. He’s been away a long time.
stature|stinger|kos 1||Take someone out.
storm|goddess-of-thunder|uses 2||Use her special twice. Someone in Asgard notices.
sylvie|enchantress|uses 1||Use her special. Somebody in Asgard was watching.
thanos|king-thanos|fallen 6||Still be standing once six cards have fallen, on any team.
the-hand|the-hands-demon|grief|Wake the demon|After a teammate falls, they can skip a turn to wake what’s under the city.
the-thing|blackbeard|round 3|Go be a pirate|From round 3 on, he can skip a turn to go back in time and be a pirate.
throg|officer-throg|kos 1||Take someone out.
ultron-drones|the-phalanx|uses 1||Use their special.
union-jack|pendragon-union-jack|grief|Let the knight in|After a teammate falls, he can skip a turn to let an old spirit in.
venom|king-in-black-venom|god||Take out a god, or any two enemies.
war-machine|iron-patriot|round 3|Get a paint job|From round 3 on, he can skip a turn to get a paint job.
wasp|red-queen|avenge||Lose a teammate, then take someone out.
wiccan|demiurge|uses 2||Use his special twice. Say it till it’s true.
winter-soldier|captain-america-bucky|avenge||Lose a teammate, then take someone out.
yo-yo|slingshot|hits 2||Get hit twice and stay up.
yondu|original-yondu|round 4||Still be standing in round 4. The future’s where he’s from.
young-vision|iron-lads-armor|low 50||Drop under half his health and make it to his next turn.
shuri|black-panther-shuri|grief|Drink the herb|After a teammate falls, she can skip a turn to drink the herb.
okoye|midnight-angel-okoye|low 50||Drop under half her health and make it to her next turn.
mbaku|king-mbaku|round 3|Ask for the throne|From round 3 on, he can skip a turn to ask for the throne.
nakia|malice-nakia|low 50|Take Killmonger’s help|Under half her health, she can skip a turn to let Killmonger fix her.
wkabi|captain-wkabi|duo||Use a team-up. This one’s loyal.
odin|destroyer-odin|gods 4|Get in the Destroyer|Against a god, or anyone from round 4 on, he can skip a turn to climb in the Destroyer.
valkyrie|king-valkyrie|loss 1||Lose a teammate. Someone has to lead.
lady-sif|berserker-sif|low 50|Read the spell|Under half her health, she can skip a turn to read the berserker spell.
heimdall|blind-heimdall|hits 5||Get hit five times and stay up. He loses his sight, not his aim.
beta-ray-bill|twilight-sword-bill|low 50||Drop under half his health and make it to his next turn. The hammer breaks first.
yelena-belova|white-widow|kos 1||Take someone out.
red-guardian|new-avenger-alexei|dealt 60||Deal 60 damage. Somebody finally notices.
us-agent|captain-america-walker|avenge||Lose a teammate, then take someone out. Then he loses it.
ghost|saboteur-ghost|uses 1||Use her special.
taskmaster|taskmaster-antonia|struck||Get hit by somebody’s special and stay up. Seeing it once is enough.
ikaris|ikaris-the-betrayer|loss 2||Lose two teammates. He knew that was coming.
sersi|uni-mind-sersi|duo||Use a team-up. That’s how the Uni-Mind works.
thena|mahd-wyry-thena|low 50||Drop under half her health and make it to her next turn.
gilgamesh|the-forgotten-one|round 4||Still be standing in round 4.
makkari|hurricane|uses 1||Use her special.
druig|prime-eternal-druig|kos 1||Take someone out.
black-bolt|the-midnight-king|dealt 160||Deal 160 damage. That’s him done being careful.
medusa|queen-of-new-attilan|grief|Take the crown|After a teammate falls, she can skip a turn to take the crown.
karnak|magister-karnak|dealt 60||Deal 60 damage. He’s been taking notes.
gorgon|twice-changed-gorgon|hits 4||Get hit four times and stay up.
lockjaw|pet-avengers-lockjaw|duo||Use a team-up.
crystal|the-peoples-crystal|duo||Use a team-up.
corvus-glaive|lord-corvus-glaive|loss 2||Lose two teammates. The throne’s empty.
proxima-midnight|proxima-reborn|low 34||Drop under a third of her health and make it to her next turn.
ebony-maw|thanes-teacher|uses 2||Use his special twice.
cull-obsidian|black-dwarf|hits 4||Get hit four times and stay up.
supergiant|supergiants-ghost|low 50||Drop under half her health and make it to her next turn.
mysterio|old-man-logans-mysterio|uses 2||Use his special twice.
sandman|mud-thing|hits 5||Get hit five times and stay up.
electro|supercharged-electro|dealt 140||Deal 140 damage. He was only warming up.
vulture|young-vulture|kos 1||Take someone out.
kraven|kraven-in-black|kos 1||Take someone out, then wear the suit.
rhino|mech-rhino|hits 4|Climb in the mech|After he’s been hit four times, he can skip a turn to climb in the mech.
cable|savior-cable|uses 2||Use his special twice.
domino|apocalypses-domino|kos 1||Take someone out.
psylocke|captain-britain|duo||Use a team-up.
x-23|all-new-wolverine|grief|Put on the yellow suit|After a teammate falls, she can skip a turn to put on the yellow suit.
bishop|bishop-the-hunter|round 4||Still be standing in round 4.
blade|blood-hunt-blade|kos 2||Take out two enemies. Something old wakes up.
man-thing|guardian-of-the-nexus|round 4||Still be standing in round 4.
werewolf-by-night|blood-hunt-werewolf|low 50||Drop under half his health and make it to his next turn.
elsa-bloodstone|elsa-of-the-wall|loss 2||Lose two teammates. The wall still has to hold.
morbius|bat-morbius|low 50|Try the cure again|Under half his health, he can skip a turn to try the cure again.
knull|lightforce-knull|low 50||Drop under half his health and make it to his next turn. Losing the dark won’t stop him.
gorr|gorr-of-the-black-world|fallen 5||Still be standing once five cards have fallen, on any team.
mephisto|council-of-red|uses 2||Use his special twice.
ego|the-necroworld|hits 5||Get hit five times and stay up.
surtur|eternal-flame-surtur|round 3|Relight the crown|From round 3 on, he can skip a turn to put his crown in the Eternal Flame.
ronan|power-stone-ronan|gods 5|Steal the Power Stone|Against a god, or anyone from round 5 on, he can skip a turn to put the Power Stone in his hammer.
shang-chi|commander-shang-chi|grief|Take over the family|After a teammate falls, he can skip a turn to take over his father’s army.
cloak-and-dagger|swapped-cloak-and-dagger|struck||Get hit by somebody’s special and stay up. Their powers flip.
the-hood|infinity-hood|kos 2||Take out two enemies.
she-hulk|winter-hulk|struck||Get hit by somebody’s special and stay up. The Red Room does the rest.
nova|nova-prime|loss 2||Lose two teammates. Someone has to carry it all.
magik|darkchild|low 50||Drop under half her health and make it to her next turn.
emma-frost|white-queen|kos 1||Take someone out.
black-cat|iron-cat|round 3|Steal the armor|From round 3 on, she can skip a turn to steal Iron Man’s armor.
jessica-jones|jewel|duo||Use a team-up.
elektra|daredevil-elektra|grief|Put on the red suit|After a teammate falls, she can skip a turn to put on the red suit.
the-mandarin|wenwu|loss 2||Lose two teammates. That’s when he puts the rings back on.`.split('\n').map(l => { const [from, to, test, act, say] = l.split('|'), [name, n] = test.split(' '); return [to, {from, to, test: name, n: isNaN(n) ? n : +n, act, say}]; }));
const versions = id => Object.values(WAYS).filter(w => w.from === id);
const HULKS = ['hulk', 'she-hulk', 'world-breaker-hulk', 'maestro', 'red-hulk', 'abomination'], GOO = ['venom', 'carnage', 'black-suit-spider-man', 'red-goblin', 'knull'];
// Team-ups: two people who go together, what they do about it, and what it's called. It goes off on the turn of whoever comes up first, takes both their turns, and works once a battle.
const DUOS = `professor-x|magneto|crush
professor-x|jean-grey|pin
professor-x|cyclops|sweep
professor-x|juggernaut|breach
cyclops|jean-grey|crush
cyclops|cable|breach
wolverine|colossus|breach
wolverine|deadpool|barrage
wolverine|x-23|crush
wolverine|nightcrawler|pin
wolverine|sabretooth|crush
storm|black-panther|sweep
storm|thor|sweep
iceman|human-torch|sweep
iceman|beast|pin
angel|beast|crush
angel|psylocke|breach
angel|apocalypse|crush
rogue|gambit|crush
rogue|mystique|pin
rogue|captain-marvel|crush
nightcrawler|mystique|crush
magneto|mystique|breach
magneto|quicksilver|pin
magneto|scarlet-witch|sweep
colossus|juggernaut|crush
cable|deadpool|crush
cable|domino|breach
cable|bishop|barrage
bishop|psylocke|crush
domino|deadpool|barrage
domino|black-widow|barrage
domino|x-23|breach
sabretooth|mystique|crush
mister-sinister|apocalypse|crush
mister-sinister|brood|barrage
apocalypse|kang|sweep
sentinels|ultron|sweep
captain-america|winter-soldier|crush
captain-america|falcon|breach
captain-america|iron-man|sweep
captain-america|thor|sweep
captain-america|captain-carter|crush
captain-america|sharon-carter|pin
captain-america|namor|breach
thor|loki|pin
thor|hulk|crush
thor|iron-man|crush
thor|jane-foster|crush
thor|beta-ray-bill|sweep
thor|odin|sweep
thor|valkyrie|barrage
thor|lady-sif|crush
thor|groot|sweep
thor|rocket|barrage
hulk|iron-man|crush
hulk|black-widow|pin
hulk|abomination|sweep
hulk|the-thing|crush
hulk|sentry|crush
iron-man|war-machine|barrage
iron-man|spider-man|crush
iron-man|ironheart|breach
iron-man|iron-legion|barrage
iron-man|doctor-strange|breach
iron-man|mister-fantastic|sweep
black-widow|hawkeye|barrage
black-widow|yelena-belova|crush
black-widow|winter-soldier|breach
black-widow|daredevil|crush
hawkeye|kate-bishop|barrage
hawkeye|mockingbird|crush
hawkeye|ant-man|breach
ant-man|wasp|crush
ant-man|stature|sweep
wasp|ghost|pin
falcon|winter-soldier|breach
falcon|war-machine|barrage
vision|scarlet-witch|breach
vision|ultron|crush
scarlet-witch|quicksilver|crush
scarlet-witch|doctor-strange|sweep
scarlet-witch|wiccan|sweep
quicksilver|speed|barrage
quicksilver|crystal|crush
quicksilver|makkari|barrage
captain-marvel|ms-marvel|crush
captain-marvel|nick-fury|crush
captain-marvel|war-machine|barrage
captain-marvel|phyla-vell|sweep
sentry|yelena-belova|crush
spider-man|daredevil|pin
spider-man|human-torch|crush
spider-man|doctor-strange|pin
spider-man|venom|crush
spider-man|miles-morales|pin
spider-man|deadpool|barrage
miles-morales|ghost-spider|crush
miles-morales|ms-marvel|crush
ghost-spider|spider-man-2099|pin
spider-man-noir|spider-man-2099|breach
spider-man-noir|daredevil|crush
black-panther|shuri|crush
black-panther|okoye|breach
black-panther|mbaku|crush
black-panther|dora-milaje|sweep
black-panther|my4yq6da3b6h|sweep
shuri|ironheart|breach
okoye|nakia|crush
okoye|wkabi|sweep
okoye|dora-milaje|breach
killmonger|wkabi|breach
mister-fantastic|invisible-woman|pin
mister-fantastic|the-thing|crush
mister-fantastic|doctor-doom|sweep
human-torch|the-thing|crush
human-torch|invisible-woman|sweep
human-torch|crystal|sweep
human-torch|original-human-torch|sweep
human-torch|galactus|sweep
doctor-doom|loki|crush
doctor-doom|namor|crush
doctor-doom|doombots|barrage
doctor-doom|doctor-strange|breach
galactus|silver-surfer|sweep
silver-surfer|ronan|crush
namor|original-human-torch|sweep
namor|atlantean-army|sweep
daredevil|punisher|breach
daredevil|luke-cage|pin
daredevil|the-hand|crush
luke-cage|iron-fist|crush
iron-fist|karnak|breach
kingpin|bullseye|breach
kingpin|the-hand|barrage
bullseye|green-goblin|barrage
bullseye|taskmaster|breach
punisher|moon-knight|barrage
punisher|thunderbolt-ross|barrage
moon-knight|werewolf-by-night|crush
moon-knight|blade|crush
ghost-rider|blade|crush
ghost-rider|mephisto|sweep
ghost-rider|venom|crush
venom|carnage|crush
venom|knull|sweep
carnage|knull|barrage
gorr|knull|breach
gorr|venom|crush
blade|morbius|crush
blade|spitfire|breach
werewolf-by-night|man-thing|crush
werewolf-by-night|elsa-bloodstone|breach
elsa-bloodstone|kraven|breach
kraven|rhino|crush
kraven|vulture|pin
vulture|mysterio|crush
sandman|electro|sweep
sandman|rhino|crush
abomination|rhino|crush
doctor-octopus|green-goblin|sweep
doctor-octopus|electro|pin
doctor-strange|america-chavez|breach
dormammu|loki|crush
dormammu|mephisto|sweep
star-lord|gamora|crush
star-lord|yondu|breach
star-lord|ego|sweep
star-lord|nova-corps|pin
rocket|groot|barrage
rocket|yondu|barrage
rocket|nebula|breach
drax|mantis|pin
gamora|nebula|crush
gamora|adam-warlock|crush
adam-warlock|blurp|crush
blurp|kraglin|barrage
kraglin|yondu|breach
kraglin|cosmo|pin
cosmo|lockjaw|crush
groot|man-thing|sweep
nebula|ronan|breach
ronan|kree|sweep
kree|skrulls|sweep
hulkling|skrulls|sweep
thanos|ebony-maw|pin
thanos|outriders|sweep
thanos|chitauri|barrage
corvus-glaive|proxima-midnight|breach
corvus-glaive|supergiant|pin
ebony-maw|cull-obsidian|crush
proxima-midnight|outriders|sweep
loki|chitauri|barrage
loki|sylvie|crush
loki|hela|crush
loki|surtur|sweep
loki|frost-giants|pin
surtur|hela|sweep
surtur|frost-giants|sweep
hela|asgardian-warriors|barrage
odin|asgardian-warriors|sweep
odin|heimdall|sweep
heimdall|lady-sif|crush
heimdall|valkyrie|rescue
valkyrie|lady-sif|crush
valkyrie|jane-foster|rescue
beta-ray-bill|lady-sif|breach
throg|alligator-loki|crush
throg|lockjaw|crush
throg|jane-foster|sweep
alligator-loki|kid-loki|crush
kid-loki|sylvie|pin
black-bolt|medusa|sweep
black-bolt|karnak|breach
medusa|crystal|rescue
gorgon|karnak|crush
lockjaw|ms-marvel|crush
yelena-belova|red-guardian|crush
yelena-belova|kate-bishop|barrage
yelena-belova|taskmaster|breach
red-guardian|us-agent|crush
us-agent|ghost|breach
taskmaster|deadpool|barrage
thunderbolt-ross|abomination|sweep
baron-zemo|winter-soldier|breach
baron-zemo|red-skull|crush
red-skull|hydra|sweep
red-skull|aim|crush
aim|hydra|barrage
nick-fury|maria-hill|barrage
nick-fury|phil-coulson|crush
nick-fury|shield-agents|sweep
phil-coulson|melinda-may|crush
phil-coulson|quake|rescue
fitz|simmons|rescue
fitz|mack|pin
mack|yo-yo|crush
yo-yo|quake|barrage
lance-hunter|mockingbird|crush
sharon-carter|maria-hill|breach
spitfire|union-jack|crush
union-jack|winter-soldier|breach
wiccan|hulkling|crush
wiccan|speed|barrage
speed|prodigy|breach
kate-bishop|america-chavez|crush
kate-bishop|patriot|breach
kate-bishop|marvel-boy|crush
stature|young-vision|crush
young-vision|iron-lad|pin
iron-lad|kang|crush
gilgamesh|thena|crush
ikaris|sersi|crush
makkari|druig|pin
ultron|ultron-drones|barrage
shang-chi|iron-fist|barrage
shang-chi|spider-man|crush
cloak-and-dagger|spider-man|rescue
cloak-and-dagger|emma-frost|pin
the-hood|dormammu|breach
the-hood|loki|crush
she-hulk|hulk|crush
she-hulk|the-thing|crush
she-hulk|daredevil|pin
nova|star-lord|crush
nova|nova-corps|barrage
magik|colossus|crush
magik|doctor-strange|breach
emma-frost|cyclops|pin
emma-frost|magik|sweep
black-cat|spider-man|crush
black-cat|wolverine|barrage
jessica-jones|luke-cage|crush
jessica-jones|daredevil|breach
elektra|daredevil|crush
elektra|the-hand|barrage
elektra|wolverine|breach
the-mandarin|red-skull|sweep
the-mandarin|aim|barrage`.split('\n').map(l => { const [a, b, code, name] = l.split('|'); return {key: a + '+' + b, a, b, code, name}; });
const baseOf = id => WAYS[id]?.from || id;          // another version of someone still has their team-ups, their home and their items
// shortcut: nobody wrote a team-up for a character he adds himself, so they get one with any teammate. Picking a partner in the app is worth it once he adds a few.
const duosOf = id => { const me = baseOf(id), l = DUOS.filter(d => d.a === me || d.b === me); return l.length ? l : [{key: me + '+', a: me, b: '', code: 'crush', name: 'Side by Side'}]; };
const partnerOf = (d, id) => d.a === baseOf(id) ? d.b : d.a;
// Everyone who can be drafted: not the versions of someone else who can.
const draftable = cards => { const has = new Set(cards.filter(c => !c.gone).map(c => c.id)); return cards.filter(c => !c.gone && !has.has(WAYS[c.id]?.from)); };

// The one extra move each god has as the boss. Any other card that ends up as one gets the last line.
const BOSSES = Object.fromEntries(`hulk|wipe
scarlet-witch|silence
sentry|dread
thor|smite
doctor-strange|renew
silver-surfer|surge
adam-warlock|feast
jean-grey|hush
apocalypse|horsemen
dormammu|swarm
galactus|feast
hela|grave
thanos|halve
odin|renew
black-bolt|hush
knull|swarm
gorr|cull
mephisto|hellfire
ego|fortify
surtur|hellfire
any|wipe`.split('\n').map(l => { const [id, code, name, noise] = l.split('|'); return [id, {code, name, noise}]; }));
const bossMove = id => BOSSES[id] || BOSSES[baseOf(id)] || BOSSES.any;
const FEED = .1;                                   // how much of their full health a boss gets back for everyone they knock out
// Kinds of game. Each has what every pick of the draft has to be. In the ones with a boss that list is for everyone else, and how much of it they get depends on how many they are.
// A true at the end means that anybody goes: one side gets filled at a time, and it can stop before it's full. The first one the boss picks is the boss then, and the rest fight next to them.
const FORMATS = {
  free: ['Whatever I want', 'Anybody you like on every side, one to five each. No tiers and no vetoes, and other versions of people count, too.', ['any', 'any', 'any', 'any', 'any'], null, true],
  freeboss: ['Whatever I want', 'Anybody can be the boss, and anybody can take them on. No tiers and no vetoes, and other versions of people count, too.', ['any', 'any', 'any', 'any'], {picks: ['any', 'any', 'any'], hp: [0, 0, 2.8, 3.25, 2.85, 3.2], pow: 2.2}, true],
  brawl: ['Street Brawl', 'No gods and no city levelers. Street level only.', ['street', 'street', 'street', 'street', 'street']],
  god: ['One God', 'One powerhouse, and four regular people to keep them alive.', ['god', 'street', 'street', 'street', 'street']],
  bad: ['Bad Guys Only', 'Villains and anti-heroes. Nobody here is saving anyone.', ['bad', 'bad', 'bad', 'bad', 'bad']],
  chaos: ['Chaos', 'No rules. Anyone goes, armies too.', ['any', 'any', 'any', 'any', 'any']],
  heavy: ['Heavy Hitters', 'Five heavies each. Bring the building down.', ['heavy', 'heavy', 'heavy', 'heavy', 'heavy']],
  ladder: ['The Ladder', 'Start on the street and work your way up to a god.', ['street', 'mid', 'mid', 'heavy', 'god']],
  good: ['Heroes Only', 'Best of the best against the rest of the best.', ['good', 'good', 'good', 'good', 'good']],
  boss: ['Boss Fight', 'One of you is a god with a mountain of health. The rest of you are street level.', ['street', 'street', 'street', 'street'], {picks: ['god'], hp: [0, 0, 2.25, 2.85, 2.5, 2.9], pow: 1.2}],
  minions: ['Boss and Minions', 'The boss brings two armies. Fight through them, or go straight for the boss.', ['mid', 'mid', 'mid', 'mid'], {picks: ['god', 'army', 'army'], hp: [0, 0, 2.15, 3, 2.65, 3.4], pow: 1.4}],
  final: ['Final Form', 'The boss picks two gods. Beat the first one and the second one steps in, fresh.', ['mid', 'street', 'mid', 'street'], {picks: ['god', 'god'], hp: [0, 0, 1.45, 1.95, 1.55, 1.95], pow: 1.4}],
  ender: ['World Ender', 'Everyone gets heavies. The boss still isn’t worried.', ['heavy', 'heavy', 'heavy', 'heavy'], {picks: ['god'], hp: [0, 0, 2.8, 3.25, 2.85, 3.2], pow: 2.2}],
};
const RULE = {street: 'Street level', mid: 'A mid-tier card', heavy: 'A heavy hitter', god: 'A god', bad: 'A villain or anti-hero', good: 'A hero', army: 'An army', any: 'Anyone at all'};
const fits = (rule, c) => rule === 'any' || (rule === 'army' ? c.tag === 'army' : rule === 'bad' ? ['villain', 'anti'].includes(c.tag) : rule === 'good' ? c.tag === 'hero' : c.tag !== 'army' && tierOf(c) === rule);
const MOST = 4, EACH = [0, 0, 4, 3, 2, 2];       // the most people in a game without a boss, and how many cards each person gets against one, by how many they are
// Who the boss is: whoever rolled highest, in a game that has one. Nobody otherwise, or before the dice.
const bossOf = g => FORMATS[g.format]?.[3] ? g.order[0] ?? null : null;
const freely = g => !!FORMATS[g.format]?.[4], rollFirst = g => !freely(g) || !!FORMATS[g.format][3], trades = g => bossOf(g) == null && !freely(g);      // when anybody goes, the dice only say who the boss is, and there's nothing to trade for
const RISE = 1.12;                                 // how much harder a boss hits each round
const upOf = g => { const raid = FORMATS[g.format]?.[3]; return raid && {hp: raid.hp[g.order.length - 1], pow: raid.pow, rise: RISE, ...freely(g) && {along: true}}; };
const together = (g, a, b) => a === b || bossOf(g) != null && a !== bossOf(g) && b !== bossOf(g);
// Every pick of a game, in order: whose it is and what it has to be. The order snakes, so whoever goes last goes twice. A boss goes first.
function picks(g) {
  const [, , each, raid] = FORMATS[g.format], full = (who, rules) => who.flatMap(p => rules.map(rule => ({p, rule}))), snake = (who, rules) => rules.flatMap((rule, r) => (r % 2 ? [...who].reverse() : who).map(p => ({p, rule})));
  if (!raid) return freely(g) ? [...full(g.order, each), ...snake(g.order, ['item', 'item'])] : snake(g.order, [...each, 'item', 'item']);
  const [boss, ...crew] = g.order;
  return [...raid.picks.map(rule => ({p: boss, rule})), ...(freely(g) ? full : snake)(crew, each.slice(0, EACH[crew.length])), ...g.order.map(p => ({p, rule: 'item'}))];
}
// The kinds of game this many people can play with these cards: one for every pick, and one more each in case it gets vetoed.
const kinds = (n, raid, cards) => Object.keys(FORMATS).filter(k => !!FORMATS[k][3] === raid && picks({format: k, order: Array.from({length: n}, (_, i) => i)}).every((x, _, all) => x.rule === 'item' || cards.filter(c => fits(x.rule, c)).length >= all.filter(y => y.rule === x.rule).length + n));
// The draft starts. And when anybody goes, whoever's picking can say that that's everybody, and then it's the next side.
function openDraft(g) { if (!g.order.length) g.order = g.players.map((_, i) => i); g.players.forEach(p => p.veto = !freely(g)); g.step = 'draft'; }
function enough(g) { const l = picks(g), {p} = l[g.pick]; while (l[g.pick]?.p === p && l[g.pick].rule !== 'item') g.pick++; g.last = null; }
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
    const [first, later] = p !== B.boss ? [] : B.up.along ? [team[0]] : team.filter(c => c.tag !== 'army');
    if (later) forms[later.id] = cardOf(later);
    for (const c of team) if (c !== later) {
      const boss = c === first, u = {...suited(B, cardOf(c), boss), p, i: B.units.length, charge: 0, dealt: 0, fx: {}, luck: Math.random(), ways: versions(c.id).map(w => w.to).filter(id => find(id) && !teams.some(t => t.some(x => x.id === id))), ...boss && {boss, wind: 0, next: later?.id}};
      u.max = u.hp; u.ways.forEach(id => forms[id] = cardOf(find(id))); B.units.push(u);
    }
  });
  advance(B); return B;
}
// A card as it is in this battle: better at home, and bigger as the boss. A boss that has nobody to help gets more health, so any god can be one.
const ALONE = {'adam-warlock': 1.29, apocalypse: 1.01, 'doctor-strange': 1.38, dormammu: 1.22, galactus: 0.92, hela: 1.16, hulk: 0.95, 'jean-grey': 1.1, 'scarlet-witch': 0.85, sentry: 1.1, 'silver-surfer': 0.97, thanos: 1.01, thor: 0.77, odin: 1.16, 'black-bolt': 1.07, knull: 0.67, gorr: 1.2, mephisto: 1.17, ego: 0.88, surtur: 1.01};
function suited(B, k, boss) {
  const t = atHome(k.id, B.place) ? 1.15 : 1, up = boss ? B.up : null;
  return {...k, base: Math.round(k.hp * t), hp: Math.round(k.hp * t * (up ? up.hp * (ALONE[k.id] || ALONE[baseOf(k.id)] || 1) : 1)), pow: Math.round(k.pow * t * (up ? up.pow * up.rise ** Math.max(0, B.round - 1) : 1)), turf: t > 1};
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
  const foes = alive(B).filter(v => sideOf(B, v) !== mine), clear = ['pierce', 'sever', 'breach', 'smite'].includes(code) ? foes : foes.filter(v => !v.fx.hide && (v.fx.wall || !foes.some(w => sideOf(B, w) === sideOf(B, v) && w.fx.wall && !w.fx.hide)));
  return clear.length ? clear : foes;
}
// A card turns into another one where it stands. It keeps its player, its place and what it has done, and comes in with its special ready and at least 60% health. A boss gets no such help.
function become(B, u, id, out, health = Math.max(u.boss ? 0 : .6, u.hp / u.max)) {
  const k = suited(B, B.forms[id], u.boss);
  Object.assign(u, k, {max: k.hp, hp: Math.round(k.hp * health), fx: {}, charge: MOVES[k.code].wait, ways: [], from: u.id, ...u.boss && {wind: 9}});
  out.push({i: u.i, turn: id, hp: u.hp, max: u.max});
}
// Someone goes down. A boss with another form left comes back as that one.
function drop(B, x, by, out) {
  if (x.next) { const id = x.next; x.next = null; return become(B, x, id, out, 1); }
  x.hp = 0; x.fx = {}; out.push({i: x.i, ko: true, hp: 0});
  for (const k of [by].flat()) if (k && sideOf(B, k) !== sideOf(B, x)) { k.kos = (k.kos || 0) + 1; if (x.tier === 'god') k.slayer = true; const d = k.boss && k.hp > 0 && !k.fx.cut ? Math.min(k.max - k.hp, Math.round(k.max * FEED)) : 0; if (d) { k.hp += d; out.push({i: k.i, heal: d, hp: k.hp}); } }
}
const mates = (B, u) => B.units.filter(x => x !== u && sideOf(B, x) === sideOf(B, u)), foesOf = (B, u) => alive(B).filter(x => sideOf(B, x) !== sideOf(B, u)), down = l => l.filter(x => x.hp <= 0).length;
// Has u done what a version asks for? On purpose ones: could they do it now? "mine" is true while their own turn starts.
const TESTS = {
  kos: (B, u, n) => u.kos >= n, uses: (B, u, n) => u.uses >= n, item: (B, u, n) => !!u.held?.includes(n), mended: (B, u) => !!u.mended, god: (B, u) => !!u.slayer || u.kos >= 2,
  loss: (B, u, n) => down(mates(B, u)) >= n, alone: (B, u) => mates(B, u).length > 0 && !mates(B, u).some(x => x.hp > 0), avenge: (B, u) => !!u.kos && down(mates(B, u)) > 0, fallen: (B, u, n) => down(B.units) >= n,
  goo: (B, u) => u.kos >= (B.units.some(x => GOO.includes(x.id)) ? 1 : 2), round: (B, u, n, mine) => mine && B.round >= n, low: (B, u, n, mine) => mine && u.hp < u.max * n / 100,
  dealt: (B, u, n) => u.dealt >= n, hits: (B, u, n) => u.hits >= n, struck: (B, u) => !!u.struck, duo: (B, u) => !!u.paired, gods: (B, u, n) => B.round >= n || foesOf(B, u).some(x => x.tier === 'god'),
  doom: (B, u) => foesOf(B, u).some(x => ['doctor-doom', 'god-emperor-doom'].includes(x.id)), hulks: (B, u) => foesOf(B, u).some(x => x.tier === 'god' || HULKS.includes(x.id)), grief: (B, u) => down(mates(B, u)) > 0, dying: (B, u) => u.hp < u.max / 3,
};
// How far along u is on a version that takes counting.
const soFar = (B, u, id) => { const {test, n} = WAYS[id], x = {kos: u.kos || 0, uses: u.uses || 0, round: B.round, loss: down(mates(B, u)), fallen: down(B.units), dealt: u.dealt, hits: u.hits || 0}[test]; return x == null ? '' : `${Math.min(x, n)} of ${n}`; };
const passed = (B, u, id, mine) => { const w = WAYS[id]; return TESTS[w.test](B, u, w.n, mine); };
const chances = (B, u) => (u.ways || []).filter(id => WAYS[id].act && passed(B, u, id, true));      // the ones u could spend this turn on
function unlock(B, out, who, mine) { if (!settled(B)) for (const u of who) { const id = u.hp > 0 && u.ways?.find(id => !WAYS[id].act && passed(B, u, id, mine)); if (id) become(B, u, id, out); } }
// The team-ups u has the other half of on the field, with who that is. wait: why it can't be this turn, if it can't.
const duosNow = (B, u) => duosOf(u.id).flatMap(d => {
  const id = partnerOf(d, u.id), free = x => B.round > 1 && !x.spent && !x.fx.stun && B.queue.includes(x.i), l = alive(B, sideOf(B, u)).filter(x => x !== u && (!id || baseOf(x.id) === id)), x = l.find(free) || l[0];
  return x && !B.used.includes(d.key) ? [{...d, pal: x.i, wait: free(x) ? '' : B.round < 2 ? 'soon' : x.fx.stun ? 'stun' : 'late'}] : [];
});
// u does a move, on v if it needs someone, with pal if it takes two. Returns what happened, in order, for the screen to show.
function act(B, u, code, v, pal) {
  const out = [], foes = v ? alive(B, sideOf(B, v)) : foesOf(B, u), mine = alive(B, sideOf(B, u)), n = x => dmg(u, x) + (pal ? dmg(pal, x) : 0), side = B.units.filter(x => v ? sideOf(B, x) === sideOf(B, v) : sideOf(B, x) !== sideOf(B, u)), few = k => foes.map(x => [Math.random(), x]).sort((a, b) => a[0] - b[0]).slice(0, k).map(x => x[1]);
  const beside = x => [side.slice(0, side.indexOf(x)).reverse(), side.slice(side.indexOf(x) + 1)].map(l => l.find(y => y.hp > 0)).filter(Boolean);
  const hurt = (x, d, through) => {
    if (x.hp <= 0) return 0;
    if (x.fx.hide && !through) { out.push({i: x.i, text: 'Missed'}); return 0; }
    const soak = through ? 0 : Math.min(x.fx.shield || 0, d), lost = Math.min(x.hp, d - soak);
    if (x !== u) { x.hits = (x.hits || 0) + 1; if (code !== 'hit') x.struck = true; }
    if (soak) x.fx.shield -= soak;
    x.hp -= lost; if (x !== u) { const half = pal ? Math.round(lost / 2) : 0; u.dealt += lost - half; if (pal) pal.dealt += half; }
    out.push({i: x.i, hit: lost, soak, hp: x.hp});
    if (!x.hp) drop(B, x, [u, pal], out);
    return lost;
  };
  const whole = x => x.boss ? x.base : x.max;                       // a boss heals and pays like a normal card, not by the mountain
  const erase = x => { if (x.boss) return hurt(x, x.base, true); if (x !== u) u.dealt += x.hp; drop(B, x, u, out); };
  const mend = (x, share) => { const d = x.fx.cut ? 0 : Math.min(x.max - x.hp, Math.round(whole(x) * share)); if (d && x.hp < x.max / 3) x.mended = true; x.hp += d; out.push(d ? {i: x.i, heal: d, hp: x.hp} : {i: x.i, text: x.fx.cut ? 'Won’t heal' : 'Healthy'}); };
  const back = share => { const x = mates(B, u).filter(x => x.hp <= 0).sort((a, b) => b.max - a.max)[0]; if (x) { x.hp = Math.round(x.max * share); x.fx = {}; x.charge = 0; out.push({i: x.i, back: true, heal: x.hp, hp: x.hp}); } return x; };
  const wash = x => { for (const k of ['weak', 'slow', 'burn', 'stun', 'cut']) delete x.fx[k]; }, ready = x => { x.charge = Math.max(x.charge, MOVES[x.code].wait); out.push({i: x.i, text: 'Ready'}); };
  const spray = (k, d) => { while (k--) { const up = side.filter(x => x.hp > 0); if (up.length) hurt(up[Math.floor(Math.random() * up.length)], d); } };
  const put = (x, k, val, text) => { if (x.hp > 0) { x.fx[k] = val; out.push({i: x.i, text}); } }, light = (x, ash) => { put(x, 'burn', 3, 'Burning'); if (x.hp > 0) Object.assign(x.fx, {ash, lit: u.i}); };
  ({
    hit: () => hurt(v, n(1)), big: () => hurt(v, n(2.1)), pierce: () => hurt(v, n(2), true),
    finish: () => hurt(v, n(v.hp < v.max / 2 ? 3 : 1.5)),
    drain: () => { const d = hurt(v, n(1.6)); if (d && u.hp < u.max) mend(u, d / whole(u)); },
    weak: () => { hurt(v, n(1.5)) && put(v, 'weak', 2, 'Weakened'); },
    slow: () => { hurt(v, n(1.8)) && put(v, 'slow', 3, 'Slowed'); },
    burn: () => { const b = n(.55); if (hurt(v, n(1.1))) light(v, b); },
    stun: () => { hurt(v, n(1.5)) && put(v, 'stun', 1, 'Stunned'); },
    chain: () => { const near = beside(v), d = n(.7); hurt(v, n(1.3)); near.forEach(x => hurt(x, d)); },
    all: () => { const d = n(1); foes.forEach(x => hurt(x, d)); },
    wild: () => spray(6, n(.75)),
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
    crush: () => hurt(v, n(2)), breach: () => hurt(v, n(1.9), true), pin: () => { hurt(v, n(1.5)) && put(v, 'stun', 1, 'Stunned'); },
    sweep: () => { const d = n(.6); foes.forEach(x => hurt(x, d)); }, barrage: () => spray(10, n(.3)), rescue: () => { hurt(v, n(1.1)); mine.forEach(x => mend(x, .2)); },
    wipe: () => { const d = n(.4); foes.forEach(x => hurt(x, d)); }, smite: () => hurt(v, n(3), true), swarm: () => spray(8, n(.4)), surge: () => { hurt(v, n(1.2)); u.again = 1; },
    silence: () => { const d = n(.25); foes.forEach(x => { hurt(x, d); if (x.hp > 0) { x.charge = 0; out.push({i: x.i, text: 'Powerless'}); } }); },
    dread: () => { const d = n(.25); foes.forEach(x => { hurt(x, d) && put(x, 'weak', 2, 'Weakened'); }); },
    renew: () => { wash(u); mend(u, .15 * u.max / whole(u)); }, fortify: () => { const d = Math.round(u.max * .1); put(u, 'shield', Math.max(u.fx.shield || 0, d), 'Shield ' + d); },
    feast: () => { const d = n(.25), got = foes.reduce((m, x) => m + hurt(x, d), 0); if (got) mend(u, got / whole(u)); },
    hush: () => { const d = n(.3); few(3).forEach(x => { hurt(x, d) && put(x, 'stun', 1, 'Stunned'); }); },
    horsemen: () => { const d = n(.5), b = n(.2); few(4).forEach((x, k) => { hurt(x, d) && [() => put(x, 'stun', 1, 'Stunned'), () => light(x, b), () => put(x, 'weak', 2, 'Weakened'), () => put(x, 'slow', 3, 'Slowed')][k](); }); },
    grave: () => spray(Math.max(3, down(side)), n(.6)), halve: () => few(Math.ceil(foes.length / 2)).forEach(x => hurt(x, Math.floor(x.hp / 2), true)),
    cull: () => { const d = n(.25), e = n(.75); foes.forEach(x => hurt(x, x.hp < x.max / 2 ? e : d)); }, hellfire: () => { const b = n(.15); foes.forEach(x => light(x, b)); },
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
// The whole of one turn: the move, what wears off, and on to whoever is next. A version's id as the move is the turn u spends becoming it, and a team-up's key is that team-up.
function takeTurn(B, code, t, item) {
  const u = B.units[B.now], way = !item && WAYS[code], duo = !item && duosNow(B, u).find(d => d.key === code), pal = duo && B.units[duo.pal], move = duo ? duo.code : code, extra = !item && wrath(u)?.code === code, special = !item && !way && !duo && !extra && code !== 'hit', attack = !item && MOVES[move]?.aim === 'foe', both = pal ? [u, pal] : [u], had = both.map(x => ({...x.fx})), out = [];
  if (item) { B.used.push(item); (u.held ??= []).push(item); }
  if (extra) u.wind = 0;
  if (special) { u.charge = 0; u.uses = (u.uses || 0) + 1; }
  if (duo) { B.used.push(code); pal.spent = 1; u.paired = pal.paired = true; out.push({i: pal.i, join: 1}); }
  if (way) become(B, u, code, out); else out.push(...act(B, u, move, t == null ? null : B.units[t], pal));
  both.forEach((x, k) => {
    if (x.hp <= 0 || way) return;
    if (attack) { delete x.fx.sly; delete x.fx.rally; if (had[k].rage) x.fx.rage = had[k].rage - 1; }
    if (had[k].weak) x.fx.weak = had[k].weak - 1;
  });
  unlock(B, out, B.units);
  if (u.again) delete u.again; else B.queue.shift();
  return [...out, ...advance(B)];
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
    const u = B.units[B.queue[0]], {spent} = u; delete u.spent;      // already used up this turn, helping someone
    if (u.hp > 0) {
      if (u.fx.hide) { delete u.fx.hide; u.fx.sly = 1; }        // out of hiding, with the surprise still to spend
      delete u.fx.wall;
      if (u.fx.burn) { u.fx.burn--; const d = Math.min(u.hp, u.fx.ash), by = B.units[u.fx.lit]; u.hp -= d; if (by) by.dealt += d; out.push({i: u.i, hit: d, hp: u.hp, burn: true}); if (!u.hp) drop(B, u, by, out); }
      unlock(B, out, [u], true);
    }
    if (u.hp > 0 && (spent || !u.fx.stun)) { u.charge++; if (u.boss) u.wind = (u.wind || 0) + 1; if (!spent) { B.now = u.i; return out; } }
    else if (u.hp > 0) { if (!--u.fx.stun) delete u.fx.stun; out.push({i: u.i, text: 'Stunned, no turn'}); }
    B.queue.shift();
  }
}
const charged = u => u.charge >= MOVES[u.code].wait;
// A boss's extra move, and how many turns until it's ready.
const wrath = u => { if (!u.boss) return null; const m = bossMove(u.id); return {...m, left: Math.max(0, MOVES[m.code].wait - (u.wind || 0))}; };
// Where a battle stands: health left per player, and who wins if it ended now. No one, for a dead heat. A boss who runs out the clock wins.
function standings(B, players) {
  const all = Array.from({length: players}, (_, p) => p), left = all.map(p => B.units.reduce((n, u) => n + (u.p === p ? u.hp : 0), 0)), top = Math.max(...left);
  const won = B.boss == null ? all.filter(p => left[p] === top) : B.units.some(u => u.boss && u.hp > 0) ? [B.boss] : all.filter(p => p !== B.boss);
  return {left, won: B.boss == null && won.length > 1 ? [] : won};
}


export {KIT, TIERS, BUILD, TEAM, ROUNDS, tierOf, cardOf, MOVES, GEAR, canUse, powerOf, HOME, atHome, turfs, WAYS, versions, HULKS, GOO, DUOS, baseOf, duosOf, partnerOf, draftable, BOSSES, bossMove, FEED, FORMATS, RULE, fits, MOST, EACH, bossOf, freely, rollFirst, trades, RISE, upOf, together, picks, kinds, openDraft, enough, unpick, trade, FULL, BAG, fair, newBattle, ALONE, suited, sideOf, alive, settled, inOrder, dmg, targets, become, drop, mates, foesOf, down, TESTS, soFar, passed, chances, unlock, duosNow, act, takeTurn, advance, charged, wrath, standings};
