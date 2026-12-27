// 花园和浴室的台词。[谁, 英, 中]；p = 自己说（读对才往下走）
export const WHO = { dot: ['点点', 'baobao'], frog: ['跳跳', 'tiedan'], snail: ['慢慢', 'dengdeng'], ant: ['搬搬', 'zhizhi'], duck: ['鸭妈妈', 'gugu'], fish: ['泡泡鱼', 'langlang'], gard: ['浇花的人', 'wanwan'], bath: ['刷牙的人', 'xingyu'], zhou: ['舟舟', 'zhouzhou'], lang: ['浪浪', 'langlang'], butter: ['飞飞', 'maoxian'] };
export const NAME = { garden: ['Garden', '花园'], bath: ['Bathroom', '浴室'] };
// 每个小任务：名字、找谁、一句话说明
export const TASK = {
  garden: [['dot', '帮瓢虫点点找回 7 个斑点'], ['ants', '给蚂蚁带一口三明治'], ['seeds', '躲开大水滴，捡 3 颗种子'], ['bus', '坐蜗牛公共汽车'], ['frog', '指挥青蛙跳过池塘'], ['ducks', '找回 3 只躲起来的小鸭子'], ['veg', '拔出 3 棵大蔬菜'], ['sun', '叫醒大向日葵']],
  bath: [['scale', '和舟舟称体重'], ['skate', '踩着香皂滑，戳 6 个泡泡'], ['socks', '趁大人刷牙，捡 3 只袜子'], ['race', '骑小黄鸭和鱼比赛'], ['words', '说出泡泡里的东西'], ['tap', '把水龙头关掉'], ['mirror', '对着大镜子说三句话']]
};
export const TALK = {
  hose: [['p', 'Let us slide down the hose!', '我们从水管上滑下去吧！']],
  fly: [['p', 'Hold on tight!', '抓紧了！']],
  hole: [['p', 'What is in the hole?', '洞里有什么？']],
  back: [['p', 'I want to go back.', '我想回去了。']],
  dot0: [['dot', 'Hello, tiny friend! I am Dot.', '你好，小小的朋友！我叫点点。'], ['p', 'Hi, Dot! What happened?', '嗨，点点！发生什么事了？'], ['dot', 'The wind blew my black spots away!', '风把我的黑斑点吹跑了！'], ['p', "Let's go for a ride!", '我们去兜风吧！']],
  dot1: [['dot', 'Seven spots! I look like me again!', '七个斑点！我又像我自己了！'], ['p', 'You look great!', '你看起来棒极了！']],
  ants0: [['ant', 'We are so hungry today.', '我们今天好饿啊。'], ['p', 'What do you want to eat?', '你们想吃什么？'], ['ant', 'A piece of sandwich, please!', '请给我们一小块三明治！'], ['p', 'Wait for me here!', '在这里等我！']],
  ants1: [['p', 'Can I have a bite?', '我可以吃一口吗？']],
  ants2: [['p', 'Here is your sandwich!', '给你们三明治！'], ['ant', 'Thank you! Please come in!', '谢谢你！请进来坐！'], ['p', 'What a nice house!', '多好的房子啊！']],
  seeds0: [['butter', 'Watch out! The giant is watering the flowers.', '小心！巨人在浇花。'], ['p', 'When does the water stop?', '水什么时候停？'], ['butter', 'Every few seconds. Wait, then run!', '每隔几秒停一下。等一等，再跑！']],
  seeds1: [['gard', 'Oh! Hello, little one!', '哦！你好呀，小不点！'], ['p', 'Good morning! I like your garden.', '早上好！我喜欢你的花园。'], ['gard', 'Take these seeds. They are for you.', '拿着这些种子，送给你。']],
  bus0: [['p', 'Can I get on, please?', '请问我可以上来吗？'], ['snail', 'Of course. I am slow, but I never stop.', '当然。我很慢，但我从不停下。']],
  bus1: [['snail', 'This is the last stop.', '这是最后一站。'], ['p', 'Thank you for the ride!', '谢谢你载我！']],
  frog0: [['frog', 'I want to see the flower in the pond.', '我想看池塘中间的花。'], ['p', 'Why do you not jump?', '你为什么不跳过去？'], ['frog', 'I can not see the way. Tell me!', '我看不清路。你告诉我吧！'], ['p', 'Do not worry. I will help you.', '别担心，我来帮你。']],
  frog1: [['frog', 'We did it! It is so beautiful!', '我们做到了！真美啊！'], ['p', 'You are a good jumper!', '你跳得真好！']],
  ducks0: [['duck', 'I can not find my babies!', '我找不到我的宝宝了！'], ['p', 'Do not cry. I will find them.', '别哭，我去找它们。'], ['duck', 'They love to play hide and seek.', '它们最爱玩捉迷藏。']],
  ducks1: [['duck', 'My babies! Thank you so much!', '我的宝宝！太谢谢你了！'], ['p', 'They are very cute!', '它们真可爱！']],
  sun0: [['dot', 'The big sunflower is sleeping.', '大向日葵睡着了。'], ['ant', 'It lost its voice, too!', '它的声音也丢了！'], ['p', 'Let us wake it up together!', '我们一起把它叫醒吧！']],
  sun1: [['p', 'Good morning, sunflower!', '早上好，向日葵！'], ['p', 'The sun is up!', '太阳出来了！'], ['p', 'It is time to wake up!', '该起床啦！']],
  sun2: [['dot', 'Look! A golden seed!', '看！一颗金色的种子！'], ['p', 'Thank you, my friends!', '谢谢你们，朋友们！']],
  scale0: [['zhou', 'Welcome to the bathroom! It is so big!', '欢迎来到浴室！这里好大！'], ['p', 'What are you doing here?', '你在这里做什么？'], ['zhou', 'I want to know how heavy you are.', '我想知道你有多重。']],
  scale1: [['p', 'How heavy am I?', '我有多重？'], ['zhou', 'Three grams! You are very light!', '三克！你好轻啊！'], ['p', 'Now it is your turn.', '现在轮到你了。']],
  scale2: [['zhou', 'Wow! I am ten grams!', '哇！我有十克！'], ['p', 'You are heavy because of your helmet.', '你重是因为你的头盔。']],
  skate0: [['lang', 'This soap is the best boat!', '这块香皂是最好的船！'], ['p', 'Can it move on the floor?', '它能在地上走吗？'], ['lang', 'Yes! The floor is wet. Try it!', '能！地上是湿的。试试看！'], ['p', 'Here I go!', '我出发啦！']],
  skate1: [['lang', 'You are so fast!', '你好快啊！'], ['p', 'That was fun!', '太好玩了！']],
  socks0: [['lang', 'My three socks fell on the floor.', '我的三只袜子掉在地上了。'], ['p', 'I can get them for you.', '我可以帮你捡回来。'], ['lang', 'Be careful! Stop when she looks!', '小心！她看过来的时候别动！']],
  socks1: [['lang', 'My lucky socks! Thank you!', '我的幸运袜！谢谢你！'], ['p', 'She did not see me!', '她没有看见我！']],
  seen: [['bath', 'What is that? A mouse?', '那是什么？老鼠吗？'], ['p', 'I am not a mouse!', '我不是老鼠！'], ['bath', 'Oh! You are so tiny!', '哦！你好小啊！']],
  race0: [['duck', 'Welcome to my little sea!', '欢迎来到我的小海洋！'], ['fish', 'Catch me if you can!', '来追我呀！'], ['p', 'Swim faster, please!', '请游快一点！']],
  race1: [['fish', 'You win! You two are so fast!', '你们赢了！你俩太快了！'], ['p', 'Good game! Let us play again!', '玩得好！我们再玩一次吧！']],
  words0: [['duck', 'There is something in every bubble.', '每个泡泡里都有一样东西。'], ['p', 'Let me say their names!', '让我说出它们的名字！']],
  tap0: [['duck', 'Oh no! The water is too high!', '糟了！水太高了！'], ['p', 'Who left the water on?', '谁忘了关水？'], ['duck', 'Please turn it off!', '请把它关掉！']],
  tap1: [['p', 'Turn off the water!', '把水关掉！']],
  tap2: [['duck', 'You saved the water!', '你把水省下来了！'], ['p', 'Every drop is important.', '每一滴水都很重要。']],
  mirror1: [['p', 'I look happy today.', '我今天看起来很开心。'], ['p', 'I can speak English!', '我会说英语！'], ['p', 'I will try again tomorrow!', '我明天还会再试！']]
};
// 路上听到的提示：小鸭子躲在哪
export const HIDE = [['behind the flowerpot', 'She is behind the flowerpot.', '她在花盆后面。', 44, -140], ['under the mushroom', 'He is under the mushroom.', '他在蘑菇下面。', 3, -84], ['near the log', 'She is near the log.', '她在木头旁边。', -50, -204]];
export const HI = [['p', 'Where are you hiding?', '你躲在哪里？']];
// 蜗牛公共汽车的站：单词、在哪、怎么答
export const STOP = [['daisy', 'What is this white flower?', '这朵白色的花是什么？', 'It is a daisy.', '这是一朵雏菊。'], ['strawberry', 'What is this red fruit?', '这个红色的水果是什么？', 'It is a strawberry.', '这是一颗草莓。'], ['mushroom', 'What is over there?', '那边是什么？', 'It is a big mushroom.', '那是一朵大蘑菇。'], ['stone', 'What are we going around?', '我们在绕着什么走？', 'It is a stone.', '那是一块石头。']];
export const VEG = [['carrot', 'Pull up the carrot!', '把胡萝卜拔出来！'], ['cabbage', 'Pick the cabbage!', '摘下卷心菜！'], ['tomato', 'Pick the red tomato!', '摘下红番茄！']];
// 碰到就能玩的：说一句，再发生
export const PLAY = { pumpkin: ['Knock', '敲大南瓜', 'Is anybody home?', '有人在家吗？'], butterfly: ['Call', '叫蝴蝶过来', 'Come here, little butterfly.', '过来，小蝴蝶。'], shampoo: ['Press', '按洗发水', 'Press the shampoo bottle.', '按一下洗发水瓶子。'], tissue: ['Roll', '滚纸巾', 'Roll the tissue!', '滚动纸巾！'], bucket: ['Shout', '对着水桶喊', 'Hello! Who is there?', '喂！谁在那儿？'], washer: ['Listen', '听洗衣机', 'The washer is so loud!', '洗衣机好吵！'], toilet: ['Close', '盖上盖子', 'Please close the lid.', '请盖上盖子。'], door: ['Knock', '敲门', 'Is anyone there?', '有人吗？'] };
export const CHEER = ['One!', 'Two!', 'Three!', 'Four!', 'Five!', 'Six!', 'Seven!'], NZ = '一二三四五六七';
export const YELL = [['Slide', '滑下去'], ['Fly', '飞起来啦'], ['Bounce', '弹起来'], ['Splash', '落水啦'], ['Watch out', '小心'], ['Hide', '快躲起来'], ['Yummy', '真好吃'], ['Faster', '再快一点'], ['Boost', '冲啊'], ['Wet', '被淋湿啦'], ['Pop', '啪'], ['Quack', '嘎嘎'], ['Boom', '咚咚'], ['Turn left', '左转'], ['Off', '关上了'], ['Sticky', '黏糊糊']];
export const JUMPS = { jl: ['Jump to the left!', '往左边跳！', 'left'], js: ['Jump straight ahead!', '往前面跳！', 'straight'], jr: ['Jump to the right!', '往右边跳！', 'right'], fast: ['Go faster!', '再快一点！', 'faster'] };
