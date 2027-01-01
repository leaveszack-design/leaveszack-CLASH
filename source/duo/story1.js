// Keep Up: everything that gets read. One list of lines for both phones: t`…` is only on Tony's, f`…` is only on Barry's, {tony: '…'} and the like are on both.
// A page that's only for one of them has only: 't' or 'f'. Pictures are duo/<pic>.webp. where: a label at the top, {t, f} when it's different on the two phones.
export const t = (s, ...x) => ({t: String.raw(s, ...x)}), f = (s, ...x) => ({f: String.raw(s, ...x)}), p = (pic, alt, say, more) => ({pic, alt, say, ...more});
export const WHO = {tony: ['Tony', '#d8a060'], barry: ['Barry', '#ffb03a'], henry: ['Henry', '#9ab08a'], nora: ['Nora', '#e8a0a8'], dot: ['Dot', '#a0c0d8'], pepper: ['Pepper', '#e08a5a'], kid: ['Barry, age nine', '#ffe08a'], cold: ['Leonard', '#8ac0e8'], howard: ['A man in a hat', '#a89a88'], small: ['A small kid', '#c8b0e0']};

export const ONE = {
  pie: {name: 'Cherry Pie', open: [
    p('d-diner', 'A diner at night, all by itself next to a long straight road, with its windows lit up yellow. In one of the windows there’s a dark man sitting on his own in a booth, and he’s looking at his watch. There are two slices of pie on the table', [
      t`There’s a diner that’s exactly halfway between my house and his. It takes me forty minutes in the suit. It takes him eleven <b>seconds</b>.`,
      t`He’s late.`,
      f`I can run around the world before your coffee’s cool enough to drink. I’ve never once been on time for dinner.`,
      f`There was a bus. And then there was a fire. And then there was a <b>cat</b>.`], {where: 'A Thursday. Seven in the evening', noise: 'revive'}),
    p('d-booth', 'Two dark men across from each other in a green booth. One of them’s in a good coat, and he’s got his eye on his watch. The other one’s in a hooded jacket, with his hair blown straight back, and all of the napkins are still in the air around him', [
      {barry: 'Sorry! Sorry. There was a cat.'}, {tony: 'There’s always a cat.'},
      t`It’s been every Thursday, for eight years. He gets the cherry pie, and he never <b>eats</b> it. He only looks at it. I’ve never asked.`,
      f`It’s been every Thursday, for eight years. He’s got this watch, and it doesn’t <b>go</b>. He fixed a satellite once, with a fork. I’ve never asked.`]),
    p('d-pie', 'A slice of cherry pie on a white plate, very close up, and nobody’s touched it. The fork next to it’s clean. Behind it, out of focus, there are two hands and a watch', [
      {barry: 'Can I use the treadmill tonight?'}, {tony: 'It’s your treadmill.'},
      t`I built it for his birthday. It’s the only one in the world that he can’t break.`,
      {tony: 'What for?'}, {barry: 'Just, you know. Running.'},
      t`He’s a really bad liar. He <b>slows down</b>.`,
      f`I’m a really bad liar. It’s the talking fast.`])], toy: {name: 'The switch',
    t: 'You built the treadmill, so you built the switch. You made it so that it only works when the light’s on. He’s faster than you are, and you’re not <b>stupid</b>.', f: 'There’s one switch, and you’ve got to get to it before he does. He’s made it so that it only works when the light’s on. That’s cheating. That’s so <b>Tony</b>.',
    won: {t: 'You got to the switch first. You’ve got a bit more in the tank.', f: 'You got to the switch first. You’ve got a bit more in your legs.'}, lost: {t: 'He got to the switch first.', f: 'He got to the switch first. In a <b>suit</b>.'}}, more: [
    p('d-shop', 'An enormous workshop under a house, in the dark, with only one lamp on. In the middle of it there’s a running track that goes up and around inside of a steel ring as tall as a house. There’s somebody very small standing on it, tying his shoe', [
      t`I looked at the numbers that he’d put in. They weren’t miles an hour.`,
      t`It was a <b>date</b>.`,
      f`It was Thursday, October 14, 1999. I was <b>nine</b>.`], {where: {t: 'My workshop. Ten past nine', f: 'Tony’s workshop. Ten past nine'}}),
    p('d-num', 'A dark hand flat on the edge of a workbench, next to a screen with a lot of small numbers on it. The light from it’s shining on the face of an old watch', [
      t`He told me about it once. It was the second Thursday. He said all of it in about four seconds, and then he asked me if I wanted my fries.`,
      t`I’ve run the numbers on this. I ran them years ago, and not for him.`,
      t`If you take one thing out of 1999, it doesn’t leave a hole. Everything else <b>slides</b>.`], {only: 't'}),
    p('d-stairs', 'Looking down through the posts of a banister, from as high up as a child’s head. There’s a living room at the bottom of the stairs, with yellow flowers on the wallpaper, and there are two lights in it. One of them’s yellow, and it’s going around and around. The other one’s white, and it’s standing still', [
      f`I came down for a glass of water. There was a light in the living room. It was going around and around her.`,
      f`There were <b>two</b> of them. There was a yellow one, and there was a white one. I’ve told everybody that since I was nine. They only ever write down the one.`,
      f`And then my mom was on the floor, and my dad was holding her, and the police came. He’s been in prison ever since. He didn’t <b>do</b> it.`], {only: 'f'}),
    p('d-both', 'Two dark men on either side of a post with one big red switch on it, both with a hand out. Behind them the steel ring’s starting to glow', [
      {tony: 'Get off the treadmill, Barry.'}, {barry: 'It’s one night. It’s one <b>person</b>.'}, {tony: 'It’s never one person.'}, {barry: 'You’d do it.'},
      t`I didn’t say anything. I’ve got a watch.`,
      f`He didn’t say anything. He looked at his watch.`,
      {tony: 'I’m going to turn it off now.'}, {barry: 'I know. I’m going to have to <b>stop</b> you.'}])],
    duel: {place: 'z-shop', name: 'The workshop', t: 'He’s your best friend. You’re going to have to hit him.', f: 'He’s your best friend. He built you a <b>treadmill</b>.'},
    won: {
      f: [p('d-gone', 'The steel ring with nobody in it, and a yellow light still going around and around the track. There’s paper flying everywhere. A dark man’s down on one knee in front of it, with one hand held out', [
        {barry: 'I’m sorry.'}, {tony: 'Barry, <b>don’t</b>—'},
        t`And he was gone. He’s always gone by the time that you get to the end of his <b>name</b>.`,
        f`It’s really loud, and then it isn’t. It’s like somebody’s flipping through a book, and you’re the <b>page</b>.`,
        f`I wasn’t going to make it all the way. I knew that. I’d got enough in my legs for one <b>stop</b>.`], {noise: 'bamf'})],
      t: [p('d-off', 'The steel ring, dark, with all of its lights off. Two dark men are sitting side by side on the edge of the track. One of them’s got his face in his hands. The other one’s looking at the floor, and he’s holding a plug', [
        {barry: 'Twenty-four years, Tony.'}, {tony: 'I know.'}, {barry: 'You’ve got a <b>switch</b>. That’s all that it took. You’ve got a switch.'},
        t`I sat down next to him. I didn’t have anything to say. I’ve <b>always</b> got something to say.`,
        f`He sat down next to me. I was already working out how to do it without him.`,
        t`He was going to try again. I know him. I’d got until the <b>morning</b>.`], {noise: 'powerdown'})]},
    ask: {
      f: {ask: 'You’ve got enough for one stop. Where do you get off?', about: 'You can’t get to that night yet. You’re not fast enough.', list: [
        {name: 'My dad’s trial', say: 'It’s the summer after. His lawyer’s asleep on his desk. You know everything that they got <b>wrong</b>.', pic: 'w-cook'},
        {name: 'A Sunday in September', say: 'She’s in the yard, with the washing. You could just say <b>hello</b>.', pic: 'b-wash'}]},
      t: {ask: 'He’s going to try again. What do you do?', about: 'You’ve got until the morning.', list: [
        {name: 'Take the treadmill apart', say: 'It took you four months to build. It’ll take you one night. He can’t run on something that isn’t <b>there</b>.', pic: 'r-bits'},
        {name: 'Keep him here', say: 'There’s a room under the workshop. It’s got a bed, and it’s got a TV. He can’t run <b>out</b> of it.', pic: 'l-room'}]}}},

  /* ---- Chapter 2, four ways ---- */
  dad: {name: 'No Cherry Pie', open: [
    p('w-bench', 'The inside of a laundromat, very early in the morning, with a long row of round glass doors, and something turning in every one of them. There’s a dark man in a good coat asleep on a plastic bench, with somebody’s sock on his shoulder', [
      t`I woke up in a laundromat.`,
      t`It’s got my address. It’s got my view. There was a lady folding a sheet exactly where my <b>bed</b> goes.`,
      t`He’d moved one thing. So I’d never had a house, and I’d never had a company. I’d got forty dollars, and I’d got my dad’s watch.`], {only: 't', where: 'Another Thursday'}),
    p('w-dot', 'The counter of the diner, with a glass cake stand on it, and there’s a pale apple pie under the glass. Behind it there’s a big woman in an apron with her hands on her hips', [
      {tony: 'Cherry, please.'}, {dot: 'It’s apple.'}, {tony: 'You’ve always got cherry.'}, {dot: 'It’s always been <b>apple</b>, hon.'},
      t`That was how I knew. There are only two people in the whole world who know that it was cherry. And I knew where the other one <b>was</b>.`], {only: 't'}),
    p('w-cook', 'A small kitchen with the morning sun coming in. There’s a big gray-haired man in an apron and slippers at the stove, from behind, and there’s a pancake in the air. In the door there’s a dark young man in a hooded jacket, with his hand over his mouth', [
      f`There was a picture. My dad’s lawyer had it the whole time. It was in the wrong folder. So I put it in the right folder. That’s it. That’s <b>all</b> that I did.`,
      {henry: 'You’re early. You’re never early. Sit down.'},
      f`He’s got slippers. He’s got a bad knee, from softball. I’ve seen him every Sunday for twenty-four years, and I never knew that he could <b>cook</b>.`], {only: 'f', where: 'Another Thursday'}),
    p('w-wall', 'A wall with a lot of framed photographs on it, going up some stairs. There’s the same man and the same boy in all of them, getting older, and holding up a fish. There’s a woman only in the first four', [
      f`He was at my graduation. He was at all of them. There’s one of the two of us with a <b>fish</b>.`,
      f`She’s only in the first four.`,
      f`I hadn’t fixed that. I’d only fixed the folder.`], {only: 'f'})], toy: {name: 'Before dinner',
    t: 'You’ve got forty dollars’ worth of quarters, three washing machines, two dryers, and a shopping cart. Build something that you can <b>wear</b>.', f: 'He’s coming. You know that he’s coming. Get the plates on the table before the bell rings, and don’t let your dad see that your hands are <b>shaking</b>.',
    won: {t: 'It stays up. It smells of fabric softener.', f: 'Everything’s on the table, and nothing’s broken.'}, lost: {t: 'It’s missing a door. It’ll have to <b>do</b>.', f: 'You dropped the gravy. The bell’s ringing.'}}, more: [
    p('w-door', 'A front porch in the evening, with the light on. There’s an enormous clumsy suit of armor standing at the door, and it’s made out of white washing machines. It’s got a round glass door in the middle of its chest, with one sock going around in it. It’s ringing the bell, very carefully', [
      t`I’d like to tell you that I waited until dessert.`,
      f`He’s the only person I know who’d come to fight you, and ring the <b>bell</b>.`,
      {henry: 'Barry? There’s a washing machine here to see you.'}]),
    p('w-lawn', 'A small front lawn when it’s getting dark. The washing machine man’s on the one side, and the young man in the hooded jacket’s on the other. Between them, in the light of the door, there’s a big man in slippers with a dish towel', [
      {tony: 'Put it back.'}, {barry: 'He’s got <b>slippers</b>, Tony.'}, {tony: 'I rang Rhodey. He said, “Who is this?”'},
      {barry: '…I’ll introduce you. I’ll tell him who you are.'}, {tony: 'It took me twenty-five years to get him to <b>like</b> me.'},
      t`There was a man in the door, with a dish towel. He’d laid three places.`,
      f`Dad had laid three places. He didn’t even know who was <b>coming</b>.`])],
    duel: {place: 'z-lawn', name: 'The front lawn', t: 'You’re wearing three washing machines. They’re on a <b>timer</b>.', f: 'It’s only Tony. It’s only Tony, in a washing machine. Don’t <b>laugh</b>.', tip: 'The suit’s big and heavy. Tony’s beam’s a bit weaker, but it hurts to punch his door.'},
    won: {
      f: [p('w-sock', 'A heap of washing machines on a dark lawn, with one of the doors open and a lot of socks coming out. There’s a dark man sitting in the middle of it. The young man in the hooded jacket’s holding out a hand to him', [
        {barry: 'Come in. Please. Just come in and eat something.'}, {tony: 'I can’t sit at that table, Barry.'},
        t`He held out his hand. He’s a good guy. That’s what’s so <b>annoying</b> about it.`,
        f`He wouldn’t come in. There was a plate for him and everything.`,
        f`And I thought, I got him back with a <b>folder</b>. What could I do if I was really trying?`])],
      t: [p('w-dish', 'The same small kitchen at night, from outside, through the window. There are two dark people at the sink, one of them big and one of them thin, doing the dishes. In the dark out here there’s a white glove on the fence', [
        {barry: 'Let me say goodbye. Tony. Let me just—'}, {tony: 'Go on. I’ll be out here.'},
        f`I can make one minute last for about a week. So I had a week with him. We did the <b>dishes</b>.`,
        t`I gave him a minute. I thought that that was mean. I found out afterward that it was a week.`,
        t`And then there was cherry pie again. I had a slice. It didn’t taste of <b>anything</b>.`])]}},

  mom: {name: 'Bride or Groom', open: [
    p('b-chairs', 'A green hillside in the sun, with a lot of white chairs on it in rows, and people in hats. Right at the back there’s a dark man in a very good suit, with an empty chair on either side of him', [
      t`I woke up in my own bed, and there was only the one <b>pillow</b>.`,
      t`He’d moved one thing. So she never took the job. So she never threw a stapler at me. So she never stayed.`,
      t`Pepper was getting married. He’s called Glenn, and he’s an orthodontist. Everybody says that he’s really <b>nice</b>.`], {only: 't', where: 'A Saturday'}),
    p('b-pep', 'A woman with red hair in a white wedding dress, from behind, in the door of a big white tent. She’s got a clipboard', [
      {pepper: 'Bride or groom?'}, {tony: '…Bride.'}, {pepper: 'How do you know me?'}, {tony: 'We used to work together.'}, {pepper: 'I think that I’d remember that.'},
      t`She’d got a clipboard. At her own <b>wedding</b>.`], {only: 't'}),
    p('b-wash', 'A back yard on a Sunday, with white sheets on a line, and the sun coming through them. There’s a woman behind one of the sheets, and you can only see the shape of her, with her arms up. On this side there’s a dark young man holding one clothespin', [
      f`She was hanging out the washing. She was singing, and she was really <b>bad</b> at it. I’d forgotten that.`,
      {nora: 'Are you the man about the boiler?'}, {barry: '…Yes, ma’am.'}, {nora: 'Well, hold this.'},
      f`She gave me a clothespin. I held it for an hour. I can make an hour last for about a year.`,
      f`It wasn’t <b>enough</b>.`], {only: 'f', where: 'A Sunday in September, 1999'}),
    p('b-paper', 'A newspaper open on a kitchen table at the page with the weddings on it. There’s one wooden clothespin lying on top of it', [
      f`I only said hello. I only held a <b>clothespin</b>.`,
      f`And it was in the paper. <i>Potts to wed.</i> I knew what I’d done before I’d got to the name of the guy.`], {only: 'f'})], toy: {name: 'Nobody look',
    t: 'He’s here. You saw him go past the shrimp. Get to the kitchen tent without anybody noticing, and don’t move when they turn <b>around</b>.', f: 'He’s seen you. Get to the kitchen tent before he makes a scene. Don’t move when anybody’s looking. You’ve never been any <b>good</b> at that.',
    won: {t: 'Nobody saw you. You even picked up a canapé.', f: 'Nobody saw you. You stood still for a whole <b>minute</b>.'}, lost: {t: 'Glenn’s grandmother saw you. She waved.', f: 'You got stuck behind the accordion player.'}}, more: [
    p('b-cake', 'The inside of a white tent, with a wedding cake in the middle of it that’s taller than anybody. There’s a dark man on either side of it, and they’ve both got one finger on their lips', [
      {barry: 'I came to say sorry.'}, {tony: 'Put it back.'}, {barry: 'I had an <b>hour</b>, Tony.'}, {tony: 'I had eleven years.'},
      {barry: 'She didn’t know who I was.'}, {tony: 'No. Mine didn’t, either.'},
      t`There were two hundred people on the other side of that tent, and there was a string quartet. So we did it <b>quietly</b>.`,
      f`We’ve never had a fight that quiet. He hit me with a baguette.`])],
    duel: {place: 'z-tent', name: 'The kitchen tent', t: 'Nobody can hear this. She’s got a <b>clipboard</b>.', f: 'Nobody can hear this. And mind the cake.', tip: 'Big hits are loud. Every third one, the whole wedding looks around, and you both get hurt.'},
    won: {
      f: [p('b-slice', 'The top of an enormous wedding cake, upside down on the grass in a tent. There’s a dark man in a good suit sitting next to it on an upturned crate, with icing on his sleeve. There’s a woman in white looking in at the door', [
        {pepper: 'Is everything all right in here?'}, {tony: 'It’s fine. It’s the <b>oven</b>.'},
        t`She looked at me for about a second too long. And then somebody called her, and she went.`,
        f`He could’ve told her. He’d got the whole thing, right there, and he said that it was the oven.`,
        f`I thought, I’ve got to make this <b>worth</b> it. I’ve got to go further.`])],
      t: [p('b-line', 'A clothesline in an empty back yard at the end of the day, with nothing on it at all but one wooden clothespin', [
        {barry: 'I don’t want to give it back.'}, {tony: 'I know.'},
        f`I still remember it. That’s how it works. I’m the only one who does. It’s like a song that nobody else has ever <b>heard</b>.`,
        t`I got home, and there were two pillows. She said, “Where have you <i>been?</i>” I said, “A wedding.”`,
        t`She said, “Whose?” I said that he was an <b>orthodontist</b>.`])]}},

  world: {name: 'Twenty-Five Thousand Miles', open: [
    p('r-bits', 'A workshop floor, from above, with hundreds and hundreds of pieces of metal laid out on it in rows, from biggest to smallest. In the middle of them there’s a dark man asleep on his back, with a wrench on his chest', [
      t`It was in four thousand pieces. I’d numbered them. I felt pretty <b>good</b> about it.`,
      t`And then all of my coffee moved over to the one side of the cup.`], {only: 't', where: 'The next morning'}),
    p('r-globe', 'A kitchen table with a globe on it, and a red line drawn all the way around the middle. Next to it there’s some toast, with one bite out of it', [
      f`He’d taken the treadmill apart. Fine. I don’t need a treadmill. I need a <b>track</b>.`,
      f`It’s twenty-five thousand miles around the middle. You’ve got to go past the same tree about eight times a second.`,
      f`I had some toast first.`], {only: 'f', where: 'The next morning'})], toy: {name: 'Around the middle',
    t: 'He’s on his ninth time around. You can’t catch him. You’ll have to get in <b>front</b> of him. Mind the mountains.', f: 'Don’t hit anything. At this speed a <b>duck</b> would do it.',
    won: {t: 'You got there first. You had time to wave.', f: 'You got there first. He was still in <b>Kenya</b>.'}, lost: {t: 'You went through a cloud, and there was a mountain in it.', f: 'You hit a duck. The duck’s fine.'}}, more: [
    p('r-sea', 'The ocean when the sun’s coming up, from very high. There’s a line of white spray going right across it, as straight as a ruler, with a small yellow light at the front. There’s a man in dull bronze armor flying along above it', [
      {tony: 'Barry. Stop running.'}, {barry: 'I’m only stretching my legs!'}, {tony: 'You’ve been through Brazil <b>four times</b>.'},
      t`Every time that he went around, it got a bit earlier. I’d got it up on my screen. It was Thursday. It was <b>Wednesday</b>.`,
      f`Kenya. Brazil. Kenya. Brazil. They’re both really nice. I ought to <b>stop</b> in one of them, one day.`]),
    p('r-pac', 'The middle of an enormous empty ocean. There’s a man in bronze armor hanging in the air above the water. Across from him there’s a man in a hooded jacket, and he’s running in a small tight circle on top of it', [
      {tony: 'You can’t stop, can you?'}, {barry: 'If I stop, I <b>sink</b>.'}, {tony: 'Then we’ve got a problem. Because I can’t let you go, either.'},
      {barry: 'Did you sleep?'}, {tony: 'No. Did you eat?'}, {barry: 'I had some toast.'},
      t`It’s been eight years. You still <b>check</b>.`,
      f`It’s been eight years. I still told him about the toast.`])],
    duel: {place: 'z-sea', name: 'The middle of the Pacific', t: 'There’s nothing here for two thousand miles. There’s only him, and there’s a lot of <b>water</b>.', f: 'Don’t stand still. Whatever you do, don’t stand <b>still</b>.', tip: 'When Barry works up speed on the spot, he sinks a bit. He gets more out of it, too.'},
    won: {
      f: [p('r-ring', 'The whole Earth from a long way out in space, in the dark, with one thin ring of yellow light around the middle of it', [
        f`And then I wasn’t going past anything any more. It was all just the one <b>light</b>.`,
        t`He waved. He went right past me, and he waved, and it was last week.`,
        t`And then it was last <b>year</b>.`,
        f`I could have gone on and on. That’s the scary thing. It isn’t <b>hard</b>.`], {noise: 'blur'})],
      t: [p('r-raft', 'A very small yellow life raft in the middle of an enormous flat sea when the sun’s going down. There are two dark men in it, with their knees up. One of them’s got a towel around his shoulders. There’s a helmet between them, and it’s full of crackers', [
        {barry: 'You brought a raft.'}, {tony: 'I brought crackers, too.'},
        f`We sat there for three hours. He didn’t say that he’d won. I <b>hated</b> that he didn’t say it.`,
        t`He ate forty packets. He cried for a bit. He did it really fast. I don’t think that he knows that I <b>saw</b>.`])]}},

  room: {name: 'Sunday, Two O’Clock', open: [
    p('l-room', 'A round white room without any corners, and without a door. There’s a bed in it, and a television, and a tower of sandwiches on a cart that goes nearly up to the ceiling. There’s a dark young man sitting on the edge of the bed', [
      f`It’s a nice room. It’s got a TV. He’s made me four hundred sandwiches. He’s cut the <b>crusts</b> off.`,
      f`There isn’t a door. He says that it’s only until I’ve had a think about it.`,
      f`That’s what they told my dad.`,
      f`It’s Sunday. I’ve never missed a <b>Sunday</b>.`], {only: 'f', where: 'Three days later'}),
    p('l-visit', 'A prison visiting room with a long sheet of glass down the middle. On the far side there’s a big gray-haired man in gray, with a phone at his ear. On this side there’s a dark man in a good coat with the other phone. The clock on the wall says two', [
      t`He kept on looking at the clock. He wouldn’t say why. So I looked it up. It was Sunday, and it was nearly two.`,
      t`So I <b>went</b>.`,
      {henry: 'You’re not Barry.'}, {tony: 'No, sir. He’s running late.'}, {henry: 'He’s always late. He’s never <b>not here</b>.'},
      {henry: 'Does he still say that there were two of them?'}, {tony: 'Two what?'}, {henry: 'Lights. He was nine. I told him to stop saying it. I thought that it was making it worse for him.'},
      t`I asked him what color. He said, “Yellow, and white.” I don’t know why I <b>asked</b>.`], {only: 't', where: 'Sunday, two o’clock'})], toy: {name: 'Eleven feet of concrete',
    t: 'He’s humming. He’s trying to find the note that the wall’s made of. Keep on changing the <b>note</b>.', f: 'Everything’s got a note. If you can find the one that the wall’s made of, you can walk right <b>through</b> it.',
    won: {t: 'It held for two days longer than you thought that it would.', f: 'You’re through. You’ve got a bit of wall in your <b>teeth</b>.'}, lost: {t: 'There’s a hole in the wall. It’s exactly the shape of Barry.', f: 'You’re through. You left one shoe in there.'}}, more: [
    p('l-yard', 'A wet parking lot outside a long gray wall, with the rain coming down. There’s a man in dull bronze armor standing next to a car. In front of him there’s somebody in a hooded jacket who’s a bit blurred around the edges, and he’s holding out half a sandwich', [
      {barry: 'You went to see my <b>dad?</b>'}, {tony: 'It was two o’clock.'}, {barry: '…What did he say?'}, {tony: 'He says to eat something.'},
      f`I’d been in there for three days, and I was going to be so angry. And he’d gone and kept my <b>Sunday</b>.`,
      t`He’d come through eleven feet of concrete, and he’d brought me a sandwich.`,
      {barry: 'You don’t get to lock people up until they’re sorry.'}, {tony: 'I know. I knew it when I was cutting the crusts off.'}, {tony: 'I still can’t let you <b>go</b>.'}])],
    duel: {place: 'z-lot', name: 'The parking lot', t: 'It’s raining. Lightning <b>likes</b> that. You ought to have thought of that.', f: 'It’s raining. You’ve always been better in the <b>rain</b>.', tip: 'Barry’s lightning’s stronger in the rain. It also hurts more to run into Tony’s shield.'},
    won: {
      f: [p('l-gone', 'A wet empty parking lot in the rain, with one line of steaming footprints going across it, and they’re on fire at the edges. There’s a man in bronze armor standing at the end of them, with half a sandwich in his hand', [
        f`I’d got three days’ worth of running in my legs. I went through the rain. I don’t mean that I went out in it. I went <b>through</b> it.`,
        t`I said, “He’ll be here again on Sunday.” And he was gone. So I’d only said it to the rain.`,
        t`I ate the <b>sandwich</b>.`], {noise: 'zap'})],
      t: [p('l-glass', 'The prison visiting room again. There’s a big man on the far side of the glass and a thin young one on this side, and they’ve both got a hand flat on it in the same place. Right at the back, next to a vending machine, there’s a dark man in a good coat with his back turned', [
        {tony: 'Go in. It’s ten to four. They’ll let you have ten minutes.'},
        f`It was ten minutes. That’s about two months, if I do it <b>right</b>.`,
        t`I stood next to the vending machine. I bought one of everything. I didn’t know what to do with my <b>hands</b>.`])]}}
};
// What the winner of a second or a third or a fourth chapter gets to pick is the same wherever it happened.
export const ASK = {
  2: {f: {ask: 'You could get to that fall now. Where do you get off?', about: 'You’re faster than you were.', list: [
      {name: 'The police station', say: 'It’s the morning after. There’s a boy telling a detective that there were two lights. Make him write down the <b>second</b> one.', pic: 'p-desk'},
      {name: 'The county fair', say: 'It’s the last Saturday in August. She’s there, and your dad’s there, and so are you. It was the best day of your life. You could go on the <b>rides</b>.', pic: 'f-wheel'}]},
    t: {ask: 'He isn’t going to stop. You’ve got to take something away from him. What is it?', about: 'You don’t like any of these.', list: [
      {name: 'His speed', say: 'You could put it in a jar. He’d be like everybody else. He’d have to take the <b>bus</b>.', pic: 's-jar'},
      {name: 'His head start', say: 'There’s a man in Central City with a gun that freezes things. He’s a thief. He’s called Leonard. He charges by the <b>hour</b>.', pic: 'c-bar'}]}},
  3: {f: {ask: 'You can get to that day now. It’s four in the afternoon. You can only carry one person. Who do you get out?', about: 'It’s Thursday, October 14, 1999.', list: [
      {name: 'Her', say: 'She’s at the store. You could bring her all the way home. She’d be alive. She’d be <b>sixty</b>.', pic: 'n-door'},
      {name: 'Me', say: 'He’s nine. He’s out on his bike. If he isn’t on those stairs tonight, then he never <b>sees</b> it.', pic: 'k-booth'}]},
    t: {ask: 'There’s enough for one trip. Where do you go?', about: 'Every time that he runs, he leaves a bit of it behind, like sand. You’ve been sweeping it up.', list: [
      {name: 'His house', say: 'It’s Thursday, October 14, 1999. You could get there first, and wait for <b>him</b>.', pic: 'g-van'},
      {name: 'A road on Long Island', say: 'It’s Monday, December 16, 1991, and it’s snowing. You’re only going to <b>look</b>.', pic: 'm-road'}]}},
  4: {f: {ask: 'You’ve got there before him. What do you do?', about: 'It’s that night. It’s the real one.', list: [
      {name: 'Hide in the hall closet', say: 'She won’t know that you’re there. You’ll be able to see the whole room, through the <b>crack</b>.', pic: 'h-crack'},
      {name: 'Ring the bell', say: 'You’re thirty-three, and you’re on the wrong side of your own front door. Tell her who you <b>are</b>.', pic: 'e-step'}]},
    t: {ask: 'You’ve got there before him. What do you do?', about: 'It’s that night. It’s the real one.', list: [
      {name: 'Ring the bell', say: 'Somebody ought to <b>tell</b> her.', pic: 't-table'},
      {name: 'Stop the clock', say: 'You’ve worked out how. It’s only one second. But you can make it last for as long as you <b>like</b>.', pic: 'o-still'}]}}
};
