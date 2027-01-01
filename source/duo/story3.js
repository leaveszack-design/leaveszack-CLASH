// Keep Up, chapter 5, the endings, and the words that the fights and the waiting use. SPOILERS. How it's written down is at the top of story1.js
import {t, f, p} from './story1.js';
const HALL = {t: 'The Allens’ house. October 14, 1999', f: 'My house. October 14, 1999'};
export const FIVE = {
  closet: {name: 'The Hall Closet', open: [
    p('h-crack', 'A thin upright strip of a warm living room, seen from inside of a dark closet, between two coats. There’s an orange couch, and yellow flowers on the wallpaper, and a woman in an apron going past with a bowl', [
      f`It smells of my dad’s <b>coat</b>.`,
      f`She’s got a quiz on, and she’s getting them all wrong. She’s shouting at it.`,
      f`I was up in bed, listening to this. I thought that it was <b>boring</b>.`,
      f`I’m thirty-three. I’m in a closet. It’s the best hour of my life.`], {only: 'f', where: 'My house. October 14, 1999. Half past eight'}),
    p('h-path', 'The front of a small house at night, from the garden gate, with the lights on downstairs. There’s a man in dull bronze armor standing at the gate with one hand on it. In the other one he’s got an old brown envelope', [
      t`I’d got the police photographs with me. I’d had them for a week. I hadn’t <b>shown</b> him.`,
      t`There’s a burn on the wallpaper, next to the kitchen door. It’s round. It’s four inches across. They wrote down that it was a lamp.`,
      t`I know what makes a mark like that. I’ve got two of them. I’m <b>wearing</b> them.`], {only: 't', where: 'The Allens’ house. October 14, 1999. Half past nine'}),
    p('h-room', 'The small living room at night, with nobody on the couch. There’s a man in bronze armor in the front door. The closet’s open, and there’s a young man standing in it, between the coats, with one finger up. Right at the top of the picture, on the stairs, there are two small bare feet', [
      {tony: 'Barry. Come out of the closet.'}, {barry: 'Shh! It’s nearly <b>time</b>.'}, {tony: 'There’s nobody else coming.'}, {barry: 'What?'}, {tony: 'I’ve looked. I’ve looked at every second of it. There’s nobody else <b>coming</b>.'},
      f`I didn’t know what he meant. I didn’t want to know what he meant.`,
      t`I ought to have just said it. I say that I’ve looked. I make a joke. I never just <b>say</b> it.`], {where: '9:44'})]},
  ears: {name: 'My Dad’s Ears', open: [
    p('e-step', 'The front door of a small house at night, open. There’s a young woman in an apron in it, with flour on her cheek. In front of her there’s a young man in a hooded jacket with his hood down. She’s got her hand out, and she’s touching his ear', [
      {nora: 'I’m not buying anything.'}, {barry: 'I’m Barry.'}, {nora: 'My <b>son’s</b> called Barry.'}, {barry: 'I know.'},
      f`She looked at me for a really long time. And then she put her hand out, and she touched my ear.`,
      {nora: 'Those are my dad’s <b>ears</b>.'}], {only: 'f', where: 'My house. October 14, 1999. Nine o’clock'}),
    p('e-tea', 'A kitchen table at night with two cups of tea on it. There’s a young woman on the one side and a young man on the other, and she’s got his whole face in her hands', [
      {nora: 'Did I do all right?'},
      f`I said that she was great. I said that she’s still really bad at singing.`,
      {nora: 'What happens tonight?'},
      f`I can talk faster than anybody alive. I couldn’t <b>say</b> it. So she worked it out.`,
      {nora: 'And if I don’t? What does that cost?'},
      f`I said, “Nothing.” She’s my mom. She knows what it <b>looks</b> like.`], {only: 'f'}),
    p('e-wait', 'The front step of a small house at night, from the garden. There’s a man in bronze armor sitting on it with his helmet next to him and his chin in his hand. The door behind him’s open a crack, and there’s light coming out', [
      t`I got there at nine. I could hear them through the door. So I sat down on the step.`,
      t`I gave them half an hour. I’m not a <b>monster</b>.`,
      t`I’d got the police photographs in my pocket. There’s a burn on the wall, next to the kitchen door. It’s round. It’s four inches across.`,
      t`I held my hand up against the porch light, and I looked at it. I’ve never liked my own <b>hand</b> less.`], {only: 't', where: 'The Allens’ house. October 14, 1999. Nine o’clock'}),
    p('e-three', 'A small hall at night, with coats on hooks. There’s a young woman in an apron standing between two dark men, and she’s got one hand flat on each of their chests', [
      {nora: 'You must be the friend.'}, {tony: 'Yes, ma’am.'}, {nora: 'Is he always late?'}, {tony: 'Every <b>week</b>.'}, {nora: 'Then what are you two <b>doing?</b>'},
      t`I’ve been asked that by senators. I’ve always had an answer.`,
      f`She said, “I’m going up to turn your light off. Whatever this is, you finish it before I come <b>down</b>.”`], {where: '9:44'})]},
  tell: {name: 'Somebody Ought to Tell Her', open: [
    p('t-table', 'A kitchen at night, with a light on in the oven and a pie in it. There’s a young woman at the table, and across from her there’s a dark man in a good coat, and he’s turning a cup around and around', [
      t`I rang the bell. I said that I was a friend of her son’s. She said, “He’s nine.” I said, “He’s <b>late</b>.”`,
      t`I told her. I told her all of it. I thought that somebody ought to.`,
      {nora: 'Is he happy?'}, {tony: 'He’s funny. He’s kind. He eats forty packets of crackers.'}, {nora: 'That isn’t what I <b>asked</b>.'},
      {nora: 'And if I live? Then who doesn’t?'},
      t`I’d got a list. I’d written them all down. I gave it to her, and she read it. She read every <b>one</b> of them.`], {only: 't', where: 'The Allens’ house. October 14, 1999. Nine o’clock'}),
    p('t-glass', 'A lit kitchen window at night, from the dark garden outside. There are two people at a table in there, and the man’s got his hand on the woman’s. Out here there’s a young man’s dark face reflected in the glass, and a red bike lying on the grass', [
      f`He was in my kitchen. He was sitting in my <b>chair</b>.`,
      f`She was crying, and he’d got hold of her hand. I thought that he was hurting her.`,
      f`There’s always been this thing that I do. I see about half of something, and then I <b>run</b>.`], {only: 'f', where: 'My house. October 14, 1999. Twenty to ten'}),
    p('t-oven', 'A kitchen at night. There’s a young man in a hooded jacket in the back door, with yellow light coming off him. There’s a young woman in the middle with oven gloves on. There’s a dark man standing up from the table', [
      {nora: 'It needs another ten minutes.'}, {barry: 'Mom.'}, {nora: 'Look at you. Look how <b>tall</b>.'},
      {barry: 'What did you <b>TELL</b> her?'}, {tony: 'I told her the truth.'},
      {nora: 'I’m going to go up and turn his light off. You two sort this out. And mind my <b>wallpaper</b>.'},
      t`I looked at the wallpaper.`], {where: '9:44'})]},
  clock: {name: '9:46', open: [
    p('o-still', 'A small living room at night, and nothing in it’s moving. There’s a glass that’s come off the banister, and the water’s standing in the air underneath it like a ribbon. There’s a small boy on the stairs with his mouth open. There’s a young woman in the kitchen door with a pie. Two dark men are standing in the middle of the rug', [
      t`It was 9:46. I’d made it so that it <b>stayed</b> 9:46.`,
      f`I do this all the time. I’d never had anybody in here <b>with</b> me before.`,
      {barry: 'How long have we got?'}, {tony: 'As long as we like. It’s one second.'},
      {tony: 'Is this what it’s like? For you?'}, {barry: 'Yeah.'}, {tony: 'It’s really quiet.'}, {barry: '<b>Yeah</b>.'}], {where: HALL}),
    p('o-her', 'A young man in a hooded jacket, standing right in front of a young woman who’s as still as a photograph. She’s got a pie in her oven gloves, and the steam’s standing still over it. He’s got one hand up, next to her cheek, and it isn’t quite touching', [
      f`She’s got flour on her nose. I never saw that. I was over there. I was too <b>small</b>.`,
      f`I’ve been all around the house. I’ve looked in the closets. I’ve looked in the <b>street</b>.`,
      f`There’s the kid, and there’s her, and there’s us. There isn’t anybody <b>here</b>.`], {only: 'f'}),
    p('o-wall', 'A wall with yellow flowers on the wallpaper, next to a kitchen door. There’s a dark hand in a bronze glove held up in front of it. On the floor there’s an old brown envelope with some photographs coming out of it', [
      t`There’s supposed to be a burn on the wall. It’s in all of the photographs. I’d been carrying them around for a week.`,
      t`It’s round. It’s four inches across. They wrote down that it was a lamp.`,
      t`It was 9:46, and it wasn’t there. It wasn’t there <b>yet</b>.`], {only: 't'}),
    p('o-couch', 'An orange couch in a small living room where everything’s standing still. There are two dark men sitting on it side by side, with their feet up on the same low table. There’s a bowl of popcorn between them, and one piece of it’s hanging in the air', [
      {tony: 'We could just stay here.'}, {barry: 'Yeah.'}, {tony: 'I mean it.'}, {barry: 'I know.'}, {barry: '…I can’t stand here and <b>watch</b> it, Tony.'}, {tony: 'I know. I can’t let you, either.'},
      f`He’s the only person who’s ever come in here to sit with me.`,
      t`And I let go of the <b>clock</b>.`])]}
};
Object.assign(FIVE.closet, {duel: {place: 'x-room', name: 'The living room', t: 'It’s 9:45. You don’t have to win. You only have to be in the <b>way</b>.', f: 'It’s 9:45. She’s upstairs. She’s coming down in one <b>minute</b>.', tip: 'This is the last one. Whoever wins it decides how it ends.'}});
for (const k of ['ears', 'tell', 'clock']) FIVE[k].duel = {...FIVE.closet.duel, ...k === 'clock' && {t: 'It’s 9:46, and it’s moving again. You’ve both had a good long <b>rest</b>.', f: 'It’s 9:46, and it’s moving again. You’ve both had a good long <b>rest</b>.'}};

// In the middle of the last fight. Both of them get asked the same thing, and neither's told what the other one said
export const STAIRS = {pages: [p('d-stairs', 'Looking down through the posts of a banister, from as high up as a child’s head. There’s a living room at the bottom of the stairs, with yellow flowers on the wallpaper, and there are two lights in it. One of them’s yellow, and it’s going around and around. The other one’s white, and it’s standing still', [
    t`There was a noise on the stairs.`, f`There was a noise on the stairs.`,
    {kid: 'Mom? There’s <b>two</b> of them.'},
    f`There was a kid, with a glass of water. And I knew what he was looking at.`, t`He was looking at my <b>hand</b>.`,
    f`There were two of them. There was a yellow one, and there was a white one.`])],
  ask: {t: {ask: 'What do you do?', about: 'You can’t tell what he’s going to do. He can’t tell, either.', list: [{name: 'Keep going', say: 'He’s still got his fists up.'}, {name: 'Put it down', say: 'If he doesn’t, then he’ll get right <b>past</b> you.'}]},
    f: {ask: 'What do you do?', about: 'You can’t tell what he’s going to do. He can’t tell, either.', list: [{name: 'Keep going', say: 'He’s still got his hand up.'}, {name: 'Put it down', say: 'If he doesn’t, then that’s <b>it</b>. He’ll take you home.'}]}},
  still: 'Nobody put anything down.'};

export const LAST_PAGES = {
  flash: {name: 'Seven O’Clock', pages: [
    p('y-lawn', 'A small front lawn in the middle of the night, with the door of the house wide open. There’s a young woman in an apron sitting on the grass with a boy in her lap. There’s a pie next to them. There’s a line of yellow light on the grass, and it’s going out', [
      f`I got her out. I got her as far as the <b>lawn</b>.`, {nora: 'What was that?'}, {kid: 'It was a man!'}, {nora: 'Where did he go?'},
      t`I saw it. I’d got my hand up, and there wasn’t anything in front of it any more.`, t`I thought, good for <b>you</b>.`, t`And then I didn’t know who I meant.`]),
    p('y-plate', 'A white plate on a checked tablecloth, from above, with nothing on it but some red crumbs, and a fork', [
      f`And I was thirty-three, and I was sitting at her kitchen table, and there was <b>pie</b>.`, f`She does the crossword in pen. My dad’s out in the yard, with the fish. I rang Tony’s number, and a lady said that it was a bakery.`], {only: 'f'}),
    p('y-two', 'A diner at night, from the outside, with one dark man in the window in a cheap coat. There are two slices of pie in front of him, and he’s looking at his watch', [
      t`There’s a diner that’s exactly halfway between my house and nowhere in particular. I go there on Thursdays. I don’t know <b>why</b>.`, t`I get there at ten to seven. I always order two slices of the cherry. I only eat the one.`, t`I keep on looking at my watch. It doesn’t even <b>go</b>.`], {only: 't', where: 'A Thursday'}),
    p('y-door', 'The green booth in the diner, and the dark man in the cheap coat in it, looking up. There’s a young man in a hooded jacket standing at the other side of the table, with his hand on the back of the empty seat', [
      {barry: 'Is anybody sitting here?'}, {tony: '…No. I don’t think so.'}, {barry: 'I’m Barry.'}, {tony: 'Tony. You’re late.'}, '…', {tony: 'Sorry. I don’t know why I <b>said</b> that.'}, f`I do.`, t`He had the cherry. He ate all of it. He seems like a nice <b>kid</b>.`], {where: 'A Thursday. Four minutes past seven'})]},
  tony: {name: 'Next Thursday', pages: [
    p('v-hold', 'The dark garden behind a small house. There’s a man in bronze armor down on his knees in the grass, with both of his arms around a young man in a hooded jacket, and he’s holding him with his face turned away from the house. There’s light in the window behind them', [
      t`I got him out of the door, and I got him down on the grass, and I held on to him.`, f`He held on to me the whole time. I could feel him <b>shaking</b>. I thought that it was because he was sorry.`, f`It took eleven seconds. I had to be there for <b>all</b> of them.`]),
    p('v-mark', 'A wall with yellow flowers on the wallpaper, next to a kitchen door, from close up. There’s a round black burn in the middle of it, four inches across, and there’s still smoke coming off it', [
      t`I looked at the wall, on the way out. It was round. It was four inches across. It was still <b>smoking</b>.`, t`There wasn’t anybody else. There never was. There were two lights. It was <b>us</b>.`, t`He didn’t see it. He’d got his face in my shoulder.`, t`I’ve never told him. You’re the only one who <b>knows</b>.`], {only: 't'}),
    p('v-empty', 'The green booth in the diner in the daytime, and nobody’s in it. There’s rain on the window', [
      f`I didn’t go on the Thursday. I didn’t go for forty Thursdays.`, f`I ran past. It’s got a big window. He was there every <b>time</b>.`], {only: 'f'}),
    p('v-back', 'The green booth in the diner at night, with the two dark men across from each other again. There are two plates on the table. One of them’s empty. The napkins are still coming down', [
      {barry: 'Sorry I’m late.'}, {tony: 'Was there a cat?'}, {barry: '…There was a cat.'}, f`I had the cherry. I ate it, this time. It’s good. It isn’t as good as I thought that it’d be.`, f`I said, “Thanks for holding on to me.” He went really <b>quiet</b>.`, t`I’m going to tell him. I’m going to tell him next <b>Thursday</b>.`], {where: 'A Thursday. Forty weeks later'})]},
  both: {name: 'Four Minutes Past', pages: [
    p('u-down', 'A small living room at night, with two dark men in the middle of the rug. One of them’s got his armored hand open and pointing at the floor, with the light in it going out. The other one’s got both of his hands down at his sides. They’re looking at each other', [
      t`I put it down.`, f`I put it down.`, '…', {barry: 'There isn’t anybody <b>else</b>.'}, {tony: 'No.'}, {barry: 'It was us.'}, {tony: 'It was always us.'}, f`There were two lights. They were him and me, and we were <b>fighting</b>.`, t`So we stopped.`]),
    p('u-tip', 'A small dark hall at night, and a front door, open a little way. There are two dark men going out of it on tiptoe, one behind the other. One of them’s carrying his own boots', [
      {nora: 'What are you doing up?'}, {kid: 'I want a glass of water.'}, {nora: 'Did you have a dream?'}, {kid: 'There were two men.'}, {nora: 'Were they nice?'}, {kid: 'They said <b>sorry</b>.'}]),
    p('u-pie', 'A kitchen table at night, from close to the top of it, with a cherry pie, and steam coming off it. There’s a boy’s chin on the edge of the table, and a spoon that’s nearly as big as he is. Behind him there’s a clock on the wall, and it says ten', [
      f`She gave me some pie. It was ten o’clock at <b>night</b>. It was a <b>school</b> night.`, f`I don’t know if I remember that, or if I only want to.`], {only: 'f'}),
    p('u-shop', 'The enormous workshop, with a big steel ring in the middle of it. There’s washing hanging up on it', [
      t`There’s a big steel ring in my workshop. I don’t know what it’s for. I hang my <b>shirts</b> on it.`, t`I do know what it’s for.`], {only: 't'}),
    p('u-three', 'The green booth in the diner at night, and there are three people in it. There’s a dark man in a good coat, and a dark young man with his hair blown back, and next to him there’s a woman of sixty with glasses. She’s brought her own pie. Behind the counter there’s a big woman in an apron with her hands on her hips', [
      {barry: 'Sorry! Sorry. There was a cat.'}, {nora: 'There was <b>no cat</b>. He couldn’t find his shoes.'}, f`She comes along, on Thursdays. She brings her own pie. She says that theirs is dreadful. She says it <b>loudly</b>.`,
      {nora: 'Oh, I had a look at that watch of yours. It only wanted a new <b>battery</b>.'}, t`I’ve fixed a satellite, with a fork.`, t`I’d never <b>opened</b> it.`], {where: 'A Thursday'}),
    p('u-watch', 'An old watch on a dark wrist, from very close up, next to an empty plate. It says four minutes past seven', [
      t`I don’t know if he remembers any of it. I’ve never asked.`, f`I don’t know if he remembers any of it. I’ve never asked.`, {barry: 'Tony?'}, {tony: 'What?'}, {barry: '…Nothing. Pass the cream.'}, t`It was four minutes past <b>seven</b>.`, f`He looked at his watch. And he <b>laughed</b>.`])]},
  fdown: {name: 'The White One', pages: [
    p('x-white', 'A small living room at night, and it’s nearly all white. There’s a young man in a hooded jacket in the middle of it, with both of his hands open at his sides. The light’s coming from the palm of somebody’s glove', [
      f`I put my hands down. I thought that he’d <b>see</b>.`, t`I saw him move. I’ve been in a lot of fights. You see somebody <b>move</b>.`, '…', t`I missed him. I hit the wall, next to the kitchen door.`, t`She’d come down to see what all the noise was.`]),
    p('x-burn', 'A wall with yellow flowers on the wallpaper, and a round black burn in it, next to a kitchen door. There’s an armored glove on the carpet underneath, and nobody’s wearing it', [
      f`There was only ever the one light that mattered. It was the <b>white</b> one.`, t`I said his name. I said it a lot of times. He can’t have heard. He was already gone by the end of the first one.`, f`I heard.`]),
    p('x-seat', 'The green booth in the diner at night, with one dark man in it, and two slices of pie. The seat across from him’s empty. There’s one napkin in the air', [
      t`It’s Thursday. I still go.`, t`Sometimes the napkins move. I look up, and there’s nobody <b>there</b>.`, f`I can be anywhere in the world in about a second.`, f`I go past. I always go <b>past</b>.`], {where: 'A Thursday'})]},
  tdown: {name: 'The Yellow One', pages: [
    p('q-door', 'A small living room at night. There’s a man in bronze armor standing to one side of the door with his helmet off and his hands empty. There’s a line of yellow light going right past him, into the room', [
      t`I put it down. I got out of his <b>way</b>.`, f`He let me go past. I couldn’t believe it.`, f`So I went around her. I went around and around and around her, as fast as I’ve ever gone, so that nobody could get <b>in</b>.`, '…', t`There wasn’t anybody trying to get in.`]),
    p('q-ring', 'A ring of yellow light in a small dark living room, so bright that you can’t see what’s in the middle of it. Everything in the room’s flying around with it: the cushions, and the photographs, and the curtains. At the edge of it there’s a dark man with one hand up in front of his eyes, and the hand’s all lit up white', [
      f`I came down for a glass of water. There was a light in the living room. It was going around and around her.`, f`There wasn’t any <b>air</b> in there. I never thought about the air.`, f`There wasn’t anybody else. There was only <b>me</b>.`, t`I was next to the door. I’d got my hand up, because it was so bright. That’s all that the kid ever saw. It was a man with a light in his <b>hand</b>.`]),
    p('q-pie', 'The green booth in the diner at night, with the two dark men in it. The young one’s looking at the table. The other one’s pushing a plate across to him with one finger', [
      {barry: 'It was me, Tony.'}, t`I didn’t say, “I know.”`, {tony: 'Eat your pie.'}, f`He didn’t say, “I know.” I’ll always remember that he didn’t <b>say</b> it.`, t`He’s on time, now. He’s on time every single week.`, t`I <b>hate</b> it.`], {where: 'A Thursday. Seven o’clock'})]}
};

// What the five moves are called, for both of them, and where they're called something else
const TONY = ['Blast', 'Shield', 'Charge up', 'Big beam', 'Foam net'], BARRY = ['A hundred punches', 'Dodge', 'Work up speed', 'Lightning', 'Right through'];
export const MOVES = {'': [TONY, BARRY], dad: [['Hot water', 'Glass door', 'Spin', 'Full spin', 'Odd socks'], BARRY], mom: [['Bread roll', 'Serving tray', 'Deep breath', 'Champagne cork', 'Tablecloth'], ['Napkins', 'Duck', 'Jog on the spot', 'Fruit bowl', 'Through the tent']],
  fair: [['Foam fist', 'Foam arms', 'Wind up', 'Churro', 'Cotton candy'], ['Ring toss', 'Duck', 'Run up', 'Banana in a hat', 'Through the seat']], slow: [TONY, ['Punch', 'Duck', 'Get your breath back', 'Throw a shoe', 'Under the bench']],
  lunch: [['Clothespins', 'Laundry basket', 'Roll up your sleeves', 'Sprinkler', 'Bedsheet'], ['Clothespins', 'Duck', 'Run on the spot', 'Garden gnome', 'Through the hedge']], nine: [['Sugar packets', 'Menu', 'Coffee', 'Ketchup', 'Apron'], ['Straws', 'Duck', 'Milkshake', 'Mustard', 'Under the table']],
  cable: [['Wrench', 'Toolbox', 'New batteries', 'Big flashlight', 'Garden hose'], BARRY], monday: [['Push him', 'Stand still', 'Breathe', 'Hit him', 'Grab him'], ['Push him', 'Step aside', 'Breathe', 'Hit him', 'Grab him']]};
// What each one's good for. {n} is the number, {c} is what it costs
export const WHAT = [['{n} damage. He can dodge it', 'Stops punches. Nothing else', 'Power +{n}', '{n} damage for {c} power. He can dodge it', '{n} damage, if he dodges or throws his big one'], ['{n} damage. The shield stops them', 'Gets you out of everything but the net', 'Speed +{n}', '{n} damage for {c} speed. The net catches it', '{n} damage, if he’s behind the shield. His big one misses']];
// What happened in a round: [Tony's move][Barry's move]
export const TOLD = [
  ['They both landed one.', 'He isn’t there any more.', 'Tony got him while he was warming up.', 'Barry took the hit, and threw it anyway.', 'Tony got him halfway through.'],
  ['He hit the shield. It hurt.', 'Nobody did a thing.', 'Barry used the time to get going.', 'It went right through the shield.', 'Barry walked right through the shield.'],
  ['Barry got him while he was charging up.', 'Barry dodged nothing at all. Tony charged up.', 'They both got their breath back.', 'Tony was wide open.', 'Barry went through nothing, and into Tony.'],
  ['It got Barry in the middle of a punch.', 'Barry dodged the big one!', 'Barry never saw it coming.', 'They both threw the big one.', 'It went right through Barry. And then he hit back.'],
  ['It missed. The punches didn’t.', 'Barry dodged right into it.', 'It’s on the floor. Barry’s still running.', 'Barry ran right into it.', 'It fell right through him.']];
export const NOTES = {quiet: {mom: 'Everybody at the wedding looked around!', lunch: 'She looked out of the window!', nine: 'He moved! Nobody breathe.'}, water: 'Barry’s sinking a bit.', lights: 'The searchlight found somebody.', ride: 'That was on the way down!', ice: 'Barry slipped.'};
// While they're waiting for each other
export const WAITING = {t: ['He’s the fastest man alive, and you’re waiting for him.', 'You look at your watch. It doesn’t help.', 'He’ll say that there was a cat.'], f: ['You’ve been ready for eleven seconds. That’s about a month.', 'You read the menu. You read all of the menus.', 'You went to Ohio and back.']};
export const CHOOSING = {t: 'Barry’s picking what happens next. You don’t get a say.', f: 'Tony’s picking what happens next. You don’t get a say.'};
