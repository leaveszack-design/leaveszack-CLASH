// Keep Up, chapters 3 and 4: four ways each. How it's written down is at the top of story1.js
import {t, f, p} from './story1.js';
export const TWO = {
  /* ---- Chapter 3, four ways ---- */
  want: {name: 'The Man with the Light', open: [
    p('p-poster', 'A brick wall at night with the same poster all over it, again and again. It’s a child’s drawing in white crayon on black paper, and it’s a man with a beard, and there’s a round white light in the middle of his hand', [
      t`I went out for a coffee, and there was a poster of <b>me</b>.`,
      t`It wasn’t a photograph. It was a drawing, in crayon. It was a man with a white light in his hand. It’s been up on every wall in the country since October 1999.`,
      t`He’d got the <b>beard</b> right.`], {only: 't', where: 'A Friday'}),
    p('p-van', 'The inside of a laundry van in the dark, with sacks of sheets in it. There’s a dark man sitting in the middle of them with his knees up, holding his own right hand by the wrist, and looking at it. There’s blue light going past the back window', [
      t`They’ve had twenty-four years to build things for catching me. They’re pretty good. I’d have done them <b>better</b>.`,
      t`I’ve never hurt her. I’ve never even met her.`,
      t`I kept on looking at my <b>hand</b>.`], {only: 't'}),
    p('p-desk', 'A police station at night, with a big wooden desk and a green lamp. There’s a small boy in pajamas on a chair that’s much too big for him, drawing. There’s a young man in a hooded jacket crouched down next to him, and he’s holding out a sheet of black paper', [
      f`I told the detective that I was from the state. I said, “Write it down. He said <i>two</i>.” And he <b>did</b>.`,
      f`I sat with me for a bit. I was trying to draw a white light, and they’d only given me white paper. So I went and found him some black.`,
      f`My dad never went to prison. They were looking for somebody <b>else</b>.`], {only: 'f', where: 'October 15, 1999. Four in the morning'}),
    p('p-draw', 'A child’s drawing in crayon on black paper, from close up. There’s a couch, and a lady with a triangle for a dress. There’s a yellow scribble going around her and around her. Next to the door there’s a man with a beard, and there’s a white circle in his hand', [
      f`I’d forgotten that I ever drew that. It’s only a guy with a light.`,
      f`I don’t know why everybody’s saying that it’s <b>Tony</b>.`], {only: 'f'})], toy: {name: 'Over the roofs',
    t: 'Everybody in this city wants to catch you, and they’ve all got a flashlight. Get to the roof of the hotel. You always know a guy at the <b>hotel</b>.', f: 'Everybody in this city wants to catch him. You’ve got to get to him before <b>they</b> do.',
    won: {t: 'You lost them at the fish market.', f: 'You got there first. He looked pleased to see you, for about a second.'}, lost: {t: 'You got there. So did two helicopters.', f: 'You got there. You went past him twice.'}}, more: [
    p('p-roof', 'A flat roof high up at night, with searchlights going across it from below. There’s a man in dented bronze armor down on one knee. The young man in the hooded jacket’s standing in front of him with his arms out, as if he’s trying to hide him. There’s a poster blowing past', [
      {barry: 'It wasn’t you! I’ll tell them that it wasn’t you!'}, {tony: 'Look at the drawing, Barry.'}, {barry: 'I was <b>nine</b>.'}, {tony: 'Look at the <b>hand</b>.'},
      f`I looked at it. I said that it could be anybody. I said it really fast.`,
      t`I know what that is. I’ve got about four hundred <b>blueprints</b> of it.`,
      {barry: 'You were never there!'}, {tony: 'No. I wasn’t.'},
      t`I didn’t say, “Not <b>yet</b>.”`])],
    duel: {place: 'z-roof', name: 'The roof of the hotel', t: 'There’s a searchlight. It comes around every time that you’ve nearly got your breath back.', f: 'There’s a searchlight. You’re trying to fight him and hide him at the same <b>time</b>.', tip: 'Every third round the searchlight comes around. Whoever’s only defending gets caught in it.'},
    won: {
      f: [p('p-car', 'The back seat of a police car at night, from the front. There’s a dark man in it with his head down and blue light on one side of his face. His hands are together on his knees, and he’s looking at the right one', [
        t`They took the suit, and they took the watch. A kid on the sidewalk asked me if I did it. I said that I didn’t <b>know</b>.`,
        f`I’d got my dad back, and I’d got my best friend arrested for the very same thing.`,
        f`I thought, okay. One more. One more, and it all <b>stops</b>.`])],
      t: [p('p-bare', 'The same brick wall in the morning, and it’s bare. There’s one corner of black paper left on it, under a bit of tape', [
        t`He put it back. The posters came down, all at once. It was very quiet.`,
        t`But I’d <b>seen</b> it.`,
        f`He made me go back and take the black paper away again. I had to take it out of my own <b>hand</b>.`,
        f`I said thank you. He’s very polite. He said, “That’s okay. Nobody believes me anyway.”`])]}},

  fair: {name: 'The Best Day', open: [
    p('f-gate', 'The gates of an enormous amusement park on a bright morning, with a roller coaster behind them that’s red and yellow. In front of them there’s a man in a big foam robot costume, with the head of it under his arm', [
      t`I woke up inside of a foam <b>robot</b>.`,
      t`I work at an amusement park. I’m on from nine till six. I’ve got a name tag. It says TONY, and under that it says ASK ME ABOUT CHURROS.`,
      t`He’d dropped something in a field in 1999. It was one of my chips. Somebody picked it up. They could’ve built anything. They built a <b>roller coaster</b>.`], {only: 't', where: 'A Saturday. Nine in the morning'}),
    p('f-small', 'A very small kid with a balloon hugging one leg of an enormous foam robot. The robot’s got one big soft hand in the air, and it doesn’t know where to put it', [
      {small: 'Are you a real robot?'}, {tony: 'I used to be.'}, {small: 'What happened?'}, {tony: 'My best friend won a <b>fish</b>.'},
      t`That’s not true. I didn’t know about the fish yet.`], {only: 't'}),
    p('f-wheel', 'A small county fair when it’s getting dark, with strings of lights and a Ferris wheel. There’s a woman and a man and a little boy on a bench, sharing one cotton candy. At the ring toss next to them there’s a young man in a hooded jacket, with a goldfish in a bag', [
      f`There’s a picture of that day on my fridge. I never knew who’d <b>taken</b> it.`,
      f`I won her a fish. You’re supposed to get three rings on. I got three hundred.`,
      {nora: 'You’re very good at that.'}, {barry: 'I practice.'}], {only: 'f', where: 'The last Saturday in August, 1999'}),
    p('f-seat', 'Two seats at the very top of a Ferris wheel when the sun’s going down. In the front one there’s a woman with her arm around a little boy, and she’s pointing at something a long way off. In the one behind there’s a young man in a hooded jacket, all on his own', [
      f`I got the seat behind. She was telling me what all of the streets were called. I’d thought that I’d made that <b>up</b>.`,
      f`I gave the man ten dollars to leave us at the top.`,
      f`I gave him a <b>hundred</b>.`], {only: 'f'})], toy: {name: 'Three tries for a dollar',
    t: 'He’s here. He’s on the Ferris wheel, with a churro. The guy on the gate says that you can have the key to the big coaster if you can beat him at the ring <b>toss</b>.', f: 'You can see him from up here. He’s a robot. The guy on the gate says that you can have the key to the big coaster if you can beat him at the ring <b>toss</b>.',
    won: {t: 'You won the key. You also won a banana in a hat.', f: 'You won the key. You gave the banana to a <b>kid</b>.'}, lost: {t: 'It’s the foam fingers.', f: 'It turns out that you can’t throw things <b>slowly</b>.'}}, more: [
    p('f-top', 'The very top of a roller coaster at night, with the whole park lit up below. In the front seat there’s a man in a big foam robot costume with its head on, and next to him there’s the young man in the hooded jacket. The safety bar’s down. They’re both looking straight ahead', [
      {tony: 'Keep your arms inside the ride.'}, {barry: 'You’re not mad?'}, {tony: 'I’m in a foam <b>robot</b>, Barry.'},
      {barry: 'Everybody’s happy here. They’ve got me on a <b>cup</b>.'}, {tony: 'I had eleven people. I wrote them all down on a churro bag. I’ve asked everybody. Nobody here’s ever heard of any of them.'},
      t`It went click, click, click. It’s a really good hill. I had a look at the bolts. They’re <b>mine</b>.`,
      f`I’ve run up the sides of buildings. I’ve never been as scared as I was on that hill, sitting next to <b>him</b>.`])],
    duel: {place: 'z-ride', name: 'The big coaster', t: 'Please remain seated. He <b>isn’t</b> going to.', f: 'You can outrun this. It’d just be rude to <b>him</b>.', tip: 'Every second round’s a drop. Whatever hits on the way down hits harder.'},
    won: {
      f: [p('f-photo', 'One of those pictures that they take of you on the big drop. There are two people in the front seat. One of them’s got both arms in the air, and his hood’s blown off. The other one’s a foam robot, and its head’s coming off', [
        f`They take your picture on the way down. I bought two.`,
        t`I’ve still got it. It’s the last one that there is of the two of us. I’m in a <b>robot</b>.`,
        f`He’s got his arms up. You can’t tell, because of the foam. But he’s got his <b>arms</b> up.`])],
      t: [p('f-fish', 'A small fair at night, with most of the lights off. There’s a goldfish in a bag of water, hanging from a fence post, and there’s one last lamp on over it', [
        {barry: 'What about the fish?'}, {tony: '…You can keep the <b>fish</b>.'},
        f`So I’ve got a fish. He’s twenty-four. I don’t think that they’re supposed to get that <b>old</b>.`,
        t`I let him keep the fish. It’s one fish. What’s the worst that it can do?`])]}},

  slow: {name: 'Two Minutes for Toast', open: [
    p('s-bus', 'A bus stop in the rain, with a long line of people with umbrellas. Right at the end of the line there’s a dark young man without one. The bus is just driving away', [
      f`I was late for work. I was <b>actually</b> late. I missed the bus. And then I had to wait for another one.`,
      f`Do you know how long toast takes? It takes two <b>minutes</b>. What do you people <b>do?</b>`,
      f`There was an old lady in front of me, and she dropped her bag. I saw it go. I saw it go the whole way down.`,
      f`And I couldn’t <b>get</b> there.`], {only: 'f', where: 'A Monday'}),
    p('s-jar', 'A workbench at night with a big glass jar on it. Inside there’s one line of yellow light, and it’s going around and around and around. There’s a dark man with his chin on his arms, looking at it, and it’s shining on his watch', [
      t`It’s in a jar. It hums. I’d put a label on it. It says DO NOT.`,
      t`I put one finger on the glass. And I read every book that I own, and I had a bath, and it was still ten past <b>three</b>.`,
      t`There’s a road that I think about. I wasn’t going to do it. I only looked up the <b>date</b>.`], {only: 't', where: 'A Monday. Ten past three in the morning'})], toy: {name: 'Nobody gets in on foot',
    t: 'He’s on the security camera. He’s coming up the drive. He’s holding his side. Change all of the codes, before he’s worked out the last <b>one</b>.', f: 'You took three buses. You’ve got a stitch. Now all that you’ve got to do is remember the <b>code</b>.',
    won: {t: 'It took him forty minutes. You made tea.', f: 'You’re in. It was his <b>birthday</b>. It’s always his birthday.'}, lost: {t: 'He’s in. You really ought to stop using your birthday.', f: 'You’re in. You went through the dog door. He hasn’t got a <b>dog</b>.'}}, more: [
    p('s-break', 'A dark workshop, with a young man at the top of the stairs, bent right over with his hands on his knees, and one shoe on. At the bottom there’s a man in bronze armor with a glowing jar held in one arm, like a baby. There’s a big screen on behind him', [
      {barry: 'I took the <b>BUS</b>, Tony. I took three <b>buses</b>.'}, {tony: 'You look terrible.'}, {barry: 'I’ve got a stitch! I’ve never had one! I thought that I was <b>dying!</b>'},
      {barry: '…What’s the date on that screen?'},
      t`I’d left it on. It said December 1991.`,
      f`It said December 1991. He’d got it all typed <b>in</b>.`,
      {tony: 'I was only looking.'}, {barry: 'Yeah. That’s what <b>I</b> said.'}])],
    duel: {place: 'z-stop', name: 'The workshop, again', t: 'You’ve got one arm, because you’re holding the <b>jar</b>.', f: 'You’re the slowest that you’ve ever been. He’s only got the one arm.', tip: 'Barry’s slow, so he hardly works up any speed. But he knows where Tony’s blind side is.'},
    won: {
      f: [p('s-glass', 'Broken glass all over a dark floor, and none of it’s landed yet. There’s a line of yellow light going out through the window, and up the road, and over the hill', [
        f`It was like somebody’d turned the <b>sound</b> back on.`,
        t`It broke. He was gone before the first bit of it had hit the floor.`,
        t`I’d still got one spark of it, on my finger. So I saw all of it <b>land</b>. It took about a year.`], {noise: 'glass'})],
      t: [p('s-couch', 'A couch in a dark workshop, with a young man fast asleep on it with his mouth open, and his feet over the end. There’s a good coat over him. There’s a dark man sitting on the floor with his back against the couch, and a jar of yellow light between his shoes', [
        t`He went to sleep in the middle of a sentence. He’s never been <b>tired</b> before.`,
        f`I slept for nine hours. I dreamed that I was going somewhere. She was way ahead of me, and I was <b>walking</b>.`,
        t`I had it right there. I looked at it all night.`,
        t`I gave it back to him in the morning. Not all of it. I kept a <b>bit</b>.`])]}},

  cold: {name: 'By the Hour', open: [
    p('c-bar', 'The back table of a dim bar. There’s a thin dark man in an enormous blue parka with fur around the hood. He’s pushing a piece of paper across the table with one finger, to a dark man in a very good coat', [
      {cold: 'It’s four hundred an hour. I don’t do kids, and I don’t do Sundays.'}, {tony: 'You rob <b>banks</b>.'}, {cold: 'Not on a Sunday.'},
      t`He’s called Leonard. He’s got a gun that makes things stop. He asked me if there was any <b>parking</b>.`], {only: 't', where: 'A Tuesday'}),
    p('c-city', 'A wide city street in the middle of summer, and it’s frozen solid. There’s a fountain that’s stopped in the air. There are people in T-shirts looking at their own breath, and a hot dog cart with icicles on it', [
      f`It was eighty-five degrees. And then my shoes <b>stuck</b>.`,
      f`There’s only one guy who does that. I like him, actually. He sent me a card when I was sick. It was a really good card.`,
      {barry: 'Hi, Len! How’s your sister?'}, {cold: 'She’s good. She’s in Ohio. It’s nothing personal, kid.'}], {only: 'f', where: 'A Tuesday. Noon'})], toy: {name: 'Nobody breathe',
    t: 'Leonard isn’t picky about who he hits. Get across the lobby of the museum, and don’t move while he’s <b>aiming</b>.', f: 'He only shoots at things that move. Get across the lobby of the museum. And don’t <b>jiggle</b>.',
    won: {t: 'You’re across. You’ve got ice in one ear.', f: 'You’re across! You didn’t jiggle <b>once</b>.'}, lost: {t: 'He got your left boot. He’s taken it off the bill.', f: 'You jiggled.'}}, more: [
    p('c-whale', 'An enormous museum hall at night, and everything in it’s covered in ice. There’s the skeleton of a whale hanging from the ceiling with icicles on all of its ribs. Under it there’s a man in frosted bronze armor, and a shivering young man in a hooded jacket. There’s a man in a big parka sitting on the steps, looking at his watch', [
      {barry: 'You hired <b>Len?</b>'}, {tony: 'He was very reasonable.'}, {cold: 'I’m on the clock, gentlemen.'},
      {barry: 'You could’ve just asked me to stop.'}, {tony: 'I did. I asked you in the first five <b>minutes</b>.'},
      f`He had. He’d asked me nicely. I’d forgotten. It feels like about a hundred years ago.`,
      t`He was shivering. I was paying a man four hundred dollars an hour to make my best friend <b>cold</b>.`])],
    duel: {place: 'z-whale', name: 'Under the whale', t: 'You’ve got forty minutes left on the clock. Don’t look at the <b>whale</b>.', f: 'Everything’s ice. You’ve got sneakers on.', tip: 'It’s slippery. When Barry dodges and there’s nothing to dodge, he falls over.'},
    won: {
      f: [p('c-coat', 'The steps of a big museum in the snow, in summer. There’s a young man walking away down the middle of them in a parka that’s much too big for him. Behind him there’s a thin dark man in a sweater, with his hands in his pockets', [
        t`Leonard let him go. He said that his hour was up. I’d still got eleven <b>minutes</b>.`,
        f`He gave me his coat. I said, “Don’t you need it?” He said, “I’m never cold.”`,
        f`I asked him what he’d do, if it was <i>his</i> mom. He had a think about it.`,
        f`He said, “I wouldn’t have hit <b>Stark</b>, kid. He tips.”`])],
      t: [p('c-cocoa', 'A young man in a hooded jacket, stuck in ice up to his knees in a big dark hall, with a blanket around his shoulders and a cup in his hands. There’s a thin man in a parka sitting across from him on a folding chair, and they’ve got playing cards', [
        {cold: 'Somebody get the kid a cocoa.'},
        f`I was stuck there until the morning. Len stayed. We played cards. He <b>cheats</b>.`,
        t`I paid for the hour, and I paid for the cocoa, and I went home.`,
        t`I’d won. I checked. It didn’t feel like it, so I checked <b>again</b>.`])]}},

  /* ---- Chapter 4, four ways ---- */
  lunch: {name: 'Sunday Lunch', open: [
    p('n-door', 'The front door of a small house, open, with warm light coming out of it. There’s a woman of about sixty in the door, with gray hair, and glasses, and flour on her hands. There’s a young man in a hooded jacket on the step, and he’s got both of his hands over his face', [
      f`She’s got gray <b>hair</b>. She’s got glasses.`,
      {nora: 'You’re late. You’re always late. What are you crying for? It’s only <b>lunch</b>.'},
      f`She’s sixty. She does the crossword in pen. She rings me up every single day, and she always says, “It’s your mother,” as if I wouldn’t <b>know</b>.`], {only: 'f', where: 'A Sunday'}),
    p('n-bay', 'A wide gray empty bay in the morning, with nothing in it but water and birds. There’s a dark man in a good coat on the near side of it, with his hands hanging down. There’s a man with a fishing rod a bit farther along', [
      t`There’s no New York.`,
      t`I was standing where you stand. There’s a bay. It’s got <b>birds</b> in it. I asked a guy with a fishing rod. He said, “New <i>what?</i>”`,
      t`That’s eight million people. I know how to get there. I know where you change <b>trains</b>.`], {only: 't', where: 'A Sunday'})], toy: {name: 'Under the table',
    t: 'She asked you in. She asked you to lunch. You can’t hit him at the table. You can kick him under it, when she isn’t <b>looking</b>.', f: 'She’s asked him to lunch. She’s given him the good chair. Kick him, when she isn’t <b>looking</b>.',
    won: {t: 'You got him on the shin. He’s gone red.', f: 'You got him on the knee. He said, “Lovely <b>gravy</b>.”'}, lost: {t: 'He’s got very pointy shoes.', f: 'He’s got a metal <b>leg</b> on.'}}, more: [
    p('n-table', 'A small round table with a checked cloth, and a roast chicken on it. In the middle there’s a gray-haired woman with a gravy boat. On either side of her there’s a dark man, and they’re both sitting up very straight', [
      {nora: 'So you’re Tony. He’s told me all <b>about</b> you.'},
      t`He hadn’t. He’d gone red. I said that it was all true.`,
      {nora: 'He says that you fix things. Is that your father’s watch? It doesn’t <b>go</b>.'}, {tony: 'No, ma’am.'},
      f`She’d noticed it in four minutes. I’d had eight <b>years</b>.`]),
    p('n-pie', 'A cherry pie in the middle of a checked tablecloth, from close up, with a slice out of it, and steam coming off it. There are three plates. One of them’s already empty', [
      {nora: 'It’s cherry. It’s his favorite. He used to lick the <b>bowl</b>.'},
      t`And he ate it. He ate the whole slice. I’ve waited eight years to see him do that.`,
      f`It was still in the oven, that night. So I never got to find out what it <b>tasted</b> like.`,
      {nora: 'What’s the matter with you two? You’ve both got faces like a wet weekend.'}, {tony: 'Mrs. Allen? Would you excuse us for a minute?'}])],
    duel: {place: 'n-yard', name: 'The back yard', t: 'She’s at the kitchen window. She’s doing the dishes. She’s <b>humming</b>.', f: 'She’s at the kitchen window. Smile.', tip: 'Big hits are loud. Every third one, she looks out of the window, and you both walk into something.'},
    won: {
      f: [p('n-path', 'A garden path at night, from behind a dark man in a good coat. He’s walking away down it very slowly, and he’s holding something small in tinfoil with both hands. Behind him there’s a kitchen window with the light on, and two people laughing in it', [
        {nora: 'Is your friend not staying for coffee?'},
        t`She’d put some pie in foil for me. I’ve still got it. I don’t know how you’d <b>eat</b> something like that.`,
        f`I watched him go down the path. He was holding on to that foil as if it was the only thing in the world.`,
        f`There wasn’t a New York for him to take it <b>home</b> to.`])],
      t: [p('n-list', 'The small round table again, with the plates still on it, and nobody there. One of the chairs is pushed back. There’s a piece of paper on the cloth with one word on it: milk', [
        f`I told her that I’d be right back. She said, “Bring some <b>milk</b>.”`,
        t`He didn’t say a word, the whole way home. He’d got a shopping list in his hand. It was only the one thing.`,
        t`New York was still there. It was really loud. I’ve never been so <b>glad</b> to be stuck in traffic.`,
        t`I didn’t tell him that.`])]}},

  nine: {name: 'He’s Nine', open: [
    p('k-booth', 'The green booth in the diner. There’s a small boy with messy hair kneeling up on the seat, with a milkshake and two straws, and one of his sneakers isn’t tied. Across from him there’s a dark man in a good coat with his arms folded. The young man in the hooded jacket’s already halfway out of the door', [
      {barry: 'I need you to watch somebody.'}, {tony: 'I’m trying to <b>stop</b> you.'}, {barry: 'I know. You’re the only person that I trust.'},
      t`He put a kid in my booth, and he ran. I’m not saying that he’s irresponsible. I’m saying that the kid thought that it was <b>1999</b>.`,
      f`He’s never let anybody down in his life. Not on purpose. So I left me with <b>him</b>.`], {where: 'A Thursday. Ten past four'}),
    p('k-shoe', 'A small dirty sneaker up on the edge of a diner table, from close up, and there are two big dark hands tying the lace on it. Behind it there’s a boy with messy hair, leaning in to watch', [
      {kid: 'Are you a grown-up?'}, {tony: 'They keep on telling me that.'}, {kid: 'I’m going to be really <b>fast</b>.'}, {tony: 'Yeah. I heard.'},
      {kid: 'Do you know my mom? She’s making a pie. I get to lick the bowl. What time is it?'},
      t`I said that it was early.`,
      {kid: 'I can’t be late. She <b>worries</b>.'}], {only: 't'}),
    p('k-street', 'A quiet street of small houses when it’s getting dark. There’s a woman in an apron on one of the front steps with her hand up over her eyes, looking up and down the road. Under a tree on the other side there’s a young man in a hooded jacket, and you can nearly see through him', [
      f`She came out onto the step. She was calling me. She wasn’t even worried yet. It was only <b>dinner</b>.`,
      f`I’d thought that if I got him out, then it’d only be her that I’d got to save. I hadn’t thought that she’d go <b>looking</b>.`,
      f`And I was getting slow. I could feel it in my hands. He’d never seen it. So why would he ever have started to <b>run?</b>`], {only: 'f', where: 'October 14, 1999. Ten to six'})], toy: {name: 'Do it like this',
    t: 'He’s teaching you a clapping game. It’s the one that all of the kids do at his school. He says that you’re too <b>slow</b>.', f: 'You’ve got to get back to the diner, and you can’t feel your feet. You used to know this way by heart. It goes left, left, <b>right</b>.',
    won: {t: 'He gave you a high five. It hurt.', f: 'You remembered all of it. You even remembered the <b>dog</b>.'}, lost: {t: 'He says that you can be on his team anyway.', f: 'You went past the school twice.'}}, more: [
    p('k-sleep', 'The green booth late at night. The boy’s fast asleep with his cheek on the table, and there’s a good coat over him, and a slice of cherry pie next to his nose. The two dark men are standing in the aisle with their hands half up, very quietly', [
      {tony: 'He wants to go home, Barry.'}, {barry: 'He can’t. You know what he <b>sees</b>.'}, {tony: 'She’s standing in the street. She’s calling him.'},
      {barry: '…Keep your voice down. He’s a really light sleeper.'}, {tony: 'I know. You <b>told</b> me.'},
      t`He’d gone to sleep in the middle of a milkshake. He’d got one hand in my pocket.`,
      f`I’m so <b>small</b>. Nobody ever told me that I was that small.`])],
    duel: {place: 'z-diner', name: 'The diner', t: 'Don’t wake him up. He’s got your pocket.', f: 'Don’t wake him up. You know what you’re like when you’ve been woken <b>up</b>.', tip: 'Big hits are loud. Every third one, the boy stirs, and you both have to let yourselves get hit. Barry’s flickering, so he’s slower, too.'},
    won: {
      f: [p('k-carry', 'The door of the diner, open onto the dark. There’s a young man in a hooded jacket going out of it with a sleeping boy on his shoulder, and the boy’s only got the one shoe on. In the booth there’s a dark man holding the other one', [
        f`I carried him. He’s about sixty pounds. I thought, I’m not going to make him go down those stairs. I’m going to go and <b>stop</b> it.`,
        t`He’d left a shoe. I sat there with it. It’s got his name in it. She’d <b>sewn</b> it in.`])],
      t: [p('k-home', 'The front step of a small house in the dark, with the porch light on. There’s a woman down on her knees with her arms around a boy, and she’s holding on as tight as she can. Behind the hedge there are two dark men, one on either side, keeping very still', [
        {nora: 'Where have you <b>BEEN?</b>'}, {kid: 'A man tied my shoe.'},
        f`Tony took me home. I was asleep on his shoulder. I always thought that I’d <b>dreamed</b> that.`,
        t`She looked right at us. It was dark. I don’t think that she could see. I think that she <b>waved</b>.`])]}},

  cable: {name: 'The Cable Guy', open: [
    p('g-van', 'A quiet street of small houses in the afternoon, with yellow leaves. There’s a white van with a ladder on it, parked. There’s a dark man in overalls sitting on the back step of it, and he’s putting the chain back on a small red bike. There’s a boy watching him with his mouth open', [
      t`I’d got a van, and I’d got some overalls. I was the cable guy.`,
      {kid: 'Is that a real ladder?'}, {tony: 'It’s a real ladder.'}, {kid: 'My chain came <b>off</b>.'},
      t`So I fixed it. It took me nine seconds. He looked at me as if I’d invented the <b>wheel</b>.`], {only: 't', where: 'October 14, 1999. Four in the afternoon'}),
    p('g-wall', 'A small living room with yellow flowers on the wallpaper, and an orange couch, and a staircase with a banister. There’s a dark man in overalls next to the kitchen door, with one hand flat on the wall. Behind him there’s a woman with a mixing bowl', [
      {nora: 'I didn’t know that we were getting cable.'}, {tony: 'It’s a surprise.'}, {nora: 'Who from?'}, {tony: 'Your son.'}, {nora: 'He’s <b>nine</b>.'}, {tony: 'He’s very generous.'},
      t`I’d seen that room before, in photographs. There’s a burn on the wall, next to the kitchen door. It’s round. It’s about this big. The police said that it was a lamp.`,
      t`It wasn’t there yet. So I put my hand on the place where it’s going to be.`,
      t`I don’t know why I did that. It <b>fit</b>.`], {only: 't'}),
    p('g-run', 'A long tunnel of yellow light, with hundreds and hundreds of ordinary front doors along both sides of it. There’s a small dark figure running down the middle', [
      f`There was somebody there <b>already</b>. I could feel it. It’s like when you go to sit down, and the seat’s warm.`,
      f`And I thought, there was a van outside my house that day. I remember that van. I remember the ladder.`,
      f`There was this guy. He fixed my bike. I’ve told <b>everybody</b> about that guy.`], {only: 'f'})], toy: {name: 'The right Thursday',
    t: 'You’ve told her that you’re here to do the cable. She’s standing right behind you. Get a picture on that <b>television</b>.', f: 'There are a lot of Thursdays. They all look the same from in here. Find the one that <b>hums</b>.',
    won: {t: 'It works! It’s a show about fish. She loves it.', f: 'There it is. You can smell the <b>leaves</b>.'}, lost: {t: 'You’ve got a picture. It’s upside down.', f: 'That was a Wednesday. That was another Wednesday. <b>There</b>.'}}, more: [
    p('g-yard', 'The back yard of a small house when it’s getting dark, with a red bike lying on the grass, and some sheets on a line. There’s a dark man in overalls with a toolbox, and a young man in a hooded jacket', [
      {barry: 'You fixed my <b>BIKE</b>.'}, {tony: 'The chain was off.'}, {barry: 'I’ve thought about that guy for twenty-four <b>years</b>.'},
      {tony: 'Go home, Barry. I’ll sit here tonight. If anybody comes, then I’ll be here.'}, {barry: 'And you’ll stop him?'},
      t`I didn’t answer that. I was there to make sure that it <b>happens</b>. I’d never said that out loud. I hadn’t even said it to me.`,
      f`He didn’t answer. And then I knew what he was there <b>for</b>.`])],
    duel: {place: 'z-back', name: 'The back yard', t: 'You’ve got a ladder, and you’ve got a garden hose. You’ve done more with <b>less</b>.', f: 'He’s in overalls. Don’t step on the <b>bike</b>.', tip: 'Tony hasn’t got his suit on. His beam’s only a big flashlight, but he’s very good with a hose.'},
    won: {
      f: [p('g-hose', 'A dark man in overalls sitting on the ground against the wheel of a white van, and he’s completely wrapped up in a green garden hose, with a bow on top. The porch light’s on behind him', [
        t`He tied me to my own van with a garden <b>hose</b>. It was a really good knot.`,
        {nora: 'Is everything all right out there?'}, {barry: 'It’s only the cable, ma’am!'},
        f`She was standing right there. She’d got flour on her nose. It was seven o’clock. There were two hours and forty-six minutes <b>left</b>.`])],
      t: [p('g-curb', 'Two dark men sitting side by side on a curb under a streetlight, one in overalls, and one in a hooded jacket. There’s a plate between them with two sandwiches on it. Behind them there’s a small house with all of its lights on', [
        {nora: 'You boys look hungry.'},
        f`She’d made us sandwiches. She’d cut the crusts off. I couldn’t <b>look</b> at her.`,
        {nora: 'Is your friend all right?'},
        t`I said that he’d had a long <b>day</b>.`,
        t`She put her hand on his head. She didn’t know why she’d done it. She went back in and looked at her <b>hand</b>.`])]}},

  monday: {name: 'Monday', open: [
    p('m-road', 'A narrow road through bare trees at night, with snow coming down. There’s a dark man standing next to a mailbox, with snow on his shoulders. He’s been there for a while. A very long way off there are two small headlights', [
      t`I was only going to <b>look</b>.`,
      t`It’s a nice road. I’d never been on it. I’ve driven forty miles out of my way, every time, for thirty years.`,
      t`He’d be driving. She’d be singing. She always did, in the car. He’d have been pretending that he <b>hated</b> it.`,
      t`The last thing that I ever said to him was about a <b>sandwich</b>.`], {only: 't', where: 'Long Island. December 16, 1991'}),
    p('m-cup', 'The steel ring in the workshop, still turning, with a light still going around in it, and nobody there. On the workbench there’s a cup of coffee with steam coming off it, in front of a screen with a date on it', [
      f`He wasn’t there. The ring was going, and his coffee was still hot. I looked at the date.`,
      f`It wasn’t <b>mine</b>.`,
      f`I could’ve let him. I stood there. I thought, good. Now he’ll <b>know</b>.`,
      f`And then I thought about what it looks like from the outside.`], {only: 'f', where: 'Tony’s workshop. Nobody’s here'})], toy: {name: 'Before the bend',
    t: 'They’ll be at the bend in two minutes. Get through the trees. You’re only going to <b>look</b>.', f: 'He’s in the trees. You’ve got to be at the bend before he is. It’s snowing. You’ve got <b>sneakers</b> on.',
    won: {t: 'You got there first. You can hear the engine.', f: 'You got there first. He’s crying, and he doesn’t <b>know</b> it.'}, lost: {t: 'He was there already. He’d got his hands up.', f: 'He’s there already. He’s in the <b>road</b>.'}}, more: [
    p('m-bend', 'A bend in a narrow road at night, in the snow. There are headlights coming through the trees, and they’re a lot closer. There are two dark men standing in the middle of the road, face to face, with the light on one side of them', [
      {barry: 'Tony. Get off the road.'}, {tony: 'It’s one night. It’s two <b>people</b>.'}, {barry: 'It’s never two people.'},
      {tony: '…Don’t do that. Don’t you do <b>my</b> bit.'}, {barry: 'You’ve got Pepper. You’ve got Rhodey. You’ve got Thursdays.'}, {tony: 'You’d do it.'},
      f`I didn’t say anything.`,
      t`He didn’t say anything. It’s <b>awful</b>, when somebody does that to you.`])],
    duel: {place: 'z-bend', name: 'The bend in the road', t: 'They’re coming. You only need to be standing <b>up</b>.', f: 'The car’s coming. You’re the good guy, this time. It isn’t any <b>nicer</b>.', tip: 'The car’s here in ten rounds. If nobody’s down by then, it goes to whoever’s got the most health left.'},
    won: {
      f: [p('m-held', 'Two red tail lights going away around a bend in the snow. At the side of the road there are two dark men sitting on the ground. One of them’s got both of his arms around the other one, from behind, and he’s holding on', [
        t`They went right past. She’d got the window down, in <b>December</b>. She was singing.`,
        f`I’d got both of my arms around him, and I was holding on as hard as I could. And we heard it, from around the <b>corner</b>.`,
        t`I kept on waiting for him to say, “Now you know.”`,
        {barry: 'I’ve got you.'},
        t`That was all that he <b>said</b>.`])],
      t: [p('m-hat', 'A big old car stopped at a bend in the snow with both of its doors open. There’s a man in a hat standing in the headlights, and a woman behind him with her hand at her throat. In front of them there’s a dark man on his knees in the road, looking up', [
        t`I put my hand up. That’s all that I did. I put my <b>hand</b> up, and he stopped.`,
        {howard: 'What in God’s name’s the matter with you, son? You’ll catch your death.'},
        t`He called me “son.” He didn’t know. He called <b>everybody</b> that.`,
        t`So they got old. I had thirty Christmases. And I’d never built a thing in my life, and I’d never been in a diner on a <b>Thursday</b>.`,
        t`And then I gave it <b>back</b>. I’m not going to talk about that.`,
        f`I saw his face. I’ve never seen anybody look like that. I thought, okay. Now I’m going to go and get <b>mine</b>.`])]}}
};
