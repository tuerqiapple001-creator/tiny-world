// 卧室和书房的内容：单词、任务、台词。坐标是网页坐标；at = [x, -z, 高, 半径]。这个文件不引用别的文件（配音脚本也读它）
export const ZW = { bedroom: {
  bedroom: { zh: '卧室', at: [-287, -172, -44, 5], s: 9, tip: 'BED + room，重音在前面', alt: ['bedrooms', 'bed room', 'bathroom'], say: ['This is a quiet bedroom.', '这是一间安静的卧室。'] },
  quilt: { zh: '被子', at: [-303, -132, -26, 7], s: 16, tip: 'qu 读 kw，词尾 lt 连着', alt: ['quilts', 'guilt', 'quit'], say: ['Let us slide down the quilt!', '我们从被子上滑下去吧！'] },
  tent: { zh: '帐篷', at: [-336.6, -119.4, -23, 5], s: 9, tip: '短短的 e，词尾 nt 收住', alt: ['tents', 'ten', 'tense'], say: ['Tell me a story, please.', '请给我讲个故事。'] },
  train: { zh: '火车', at: [-348, -129, -23, 4], s: 9, tip: 'tr 像 chr，中间读字母 A', alt: ['trains', 'chain', 'rain'], say: ['The train goes round and round.', '火车转了一圈又一圈。'] },
  hand: { zh: '手', at: [-355, -112, -21, 4], s: 9, tip: '嘴巴张大，词尾 nd 连着', alt: ['hands', 'and', 'hen'], say: ['His hand is very big.', '他的手好大。'] },
  star: { zh: '星星', at: [-348, -126, -23, 4], s: 6, tip: 'st 连着读，词尾 r 卷舌', alt: ['stars', 'start', 'stir'], say: ['I can see five stars.', '我看见五颗星星。'] },
  cloud: { zh: '云', at: [-356.4, -113.6, -20, 4], s: 7, tip: 'cl 连着读，ou 像“奥”', alt: ['clouds', 'loud', 'crowd'], say: ['Push me, please!', '请推我一下！'] },
  rocket: { zh: '火箭', at: [-317.8, -85.4, -10, 4], s: 8, tip: '重音在前面：ROCK-et', alt: ['rockets', 'rock it', 'racket'], say: ['Let us fly to the moon!', '我们飞去月亮吧！'] },
  torch: { zh: '手电筒', at: [-329.5, -122.6, -22, 3], s: 6, tip: 'or 嘴唇收圆，词尾 ch', alt: ['torches', 'touch', 'porch'], say: ['It is dark over there.', '那边好黑。'] },
  curtain: { zh: '窗帘', at: [-306, -90, -20, 6], s: 24, tip: '重音在前面：CUR-tain', alt: ['curtains', 'certain'], say: ['Open the curtain, please.', '请拉开窗帘。'] },
  moon: { zh: '月亮', at: [-331, -90, -19, 6], s: 20, tip: 'oo 嘴唇收圆，拉长', alt: ['moons', 'mood', 'mon'], say: ['The moon is so bright.', '月亮好亮。'] }
}, study: {
  study: { zh: '书房', at: [366, 66, 1, 5], s: 9, tip: '重音在前面：STU-dy', alt: ['studies', 'steady', 'buddy'], say: ['This is a nice study.', '这是一间很棒的书房。'] },
  keyboard: { zh: '键盘', at: [325, 77, 2, 9], s: 24, tip: 'KEY + board，重音在前面', alt: ['keyboards', 'key board'], say: ['Jump on the keyboard!', '跳到键盘上！'] },
  diary: { zh: '日记', at: [300, 83, 1, 9], s: 20, tip: '分三拍：DI-a-ry', alt: ['diaries', 'dairy'], say: ['I write in my diary every day.', '我每天写日记。'] },
  ruler: { zh: '尺子', at: [309, 68.4, 2, 5], s: 12, tip: '重音在前面：RUL-er', alt: ['rulers', 'ruling', 'roller'], say: ['How tall are you?', '你有多高？'] },
  eraser: { zh: '橡皮', at: [353, 67.4, 1.5, 4], s: 6, tip: '重音在中间：e-RA-ser', alt: ['erasers', 'a racer', 'raiser'], say: ['Push the eraser!', '推橡皮！'] },
  hourglass: { zh: '沙漏', at: [328.6, 105.2, 4, 4], s: 10, tip: 'h 不出声：OUR + glass', alt: ['hourglasses', 'hour glass', 'our glass'], say: ['Time is running out!', '时间快到了！'] },
  globe: { zh: '地球仪', at: [347, 89, 12, 6], s: 14, tip: 'gl 连着读，o 读长音', alt: ['globes', 'glow', 'love'], say: ['Where are you from?', '你来自哪里？'] },
  chess: { zh: '国际象棋', at: [333, 94, 4, 5], s: 11, tip: '词尾 ss 送气，别读成 cheese', alt: ['chest', 'cheese', 'jess'], say: ['It is your turn.', '轮到你了。'] },
  window: { zh: '窗户', at: [304, 118, 4, 9], s: 40, tip: '重音在前面：WIN-dow', alt: ['windows', 'when do'], say: ['Look out of the window.', '看看窗外。'] },
  calculator: { zh: '计算器', at: [371, 92, 1, 9], s: 20, tip: '分四拍：CAL-cu-la-tor', alt: ['calculators', 'calculate her'], say: ['Two and three is five.', '二加三等于五。'] },
  note: { zh: '便条', at: [380, 77, 1, 5], s: 8, tip: 'o 读长音，词尾 t 收住', alt: ['notes', 'not', 'node'], say: ['There is a note for you.', '这里有一张给你的便条。'] }
} };
export const ALSO = { bedroom: { pillow: [-377, -101, -20], clock: [-324.4, -85.4, -10], bear: [-319, -105, -20], lamp: [-358.8, -124, -22], block: [-340, -85.5, -9], ball: [-372, -172, -43], crayon: [-343, -162, -45], box: [-394, -182, -37], slipper: [-336, -147, -43], light: [-384, -118, -22], ladybug: [-345, -178, -45] },
  study: { plane: [365.5, 69.5, 1], pencil: [293, 106.5, 5], lamp: [314, 100, 5], book: [347, 96, 4], shelf: [359, 113, 2], cup: [363.5, 110, 4], plant: [273, 112, 4], box: [364, 119, 3], ladybug: [281, 103, 1], snail: [370, 108, 1] } };
export const LIVE = { bedroom: [['butterfly2', { x: -357, z: 126, r: 7, h: 6, s: .7 }], ['ladybug', { x: -345, z: 178, r: 9, s: 1.7 }]], study: [['ladybug', { x: 281, z: -103, r: 6, s: 1.5 }], ['butterfly', { x: 300, z: -100, r: 12, h: 7, s: .85 }], ['snail', { x: 370, z: -108, r: 6, s: 1.9 }]] };
export const DOOR = { bedroom: { start: [-290, 177], face: -Math.PI / 2 }, study: { start: [357, -65], face: Math.PI } };
export const NAME = { bedroom: ['Bedroom', '卧室'], study: ['Study', '书房'] };
export const WHO = { xing: ['星语', 'xingyu'], deng: ['灯灯', 'dengdeng'], bear: ['大熊', 'gugu'], child: ['睡着的孩子', 'baobao'], shu: ['小影', 'xiaoying'], mao: ['冒险', 'maoxian'], man: ['写日记的人', 'mum'], book: ['故事', 't'] };
export const TASK = {
  bedroom: [['train', '开小火车，在三个站停下'], ['lights', '听颜色，点亮小彩灯'], ['dream', '趁孩子睡觉，捡 3 个梦泡泡'], ['stars', '说亮 5 颗星星'], ['tent', '去绘本帐篷里听故事'], ['torch', '打着手电筒找 3 样东西'], ['clock', '听时间，拨大闹钟'], ['rocket', '倒数，坐火箭去月亮']],
  study: [['keys', '在大键盘上跳着拼单词'], ['write', '大人写一句，你读一句'], ['sums', '踩计算器，算 4 道题'], ['rub', '推橡皮，擦掉写错的句子'], ['hide', '在书架下面玩捉迷藏'], ['knight', '骑马走棋盘'], ['fly', '开纸飞机穿过 5 个圈'], ['sand', '沙漏比赛，看你能说几个词']] };
export const TALK = {
  e_bedroom: [['p', 'Who is sleeping in there?', '谁在里面睡觉？']], l_bedroom: [['p', 'Good night! See you tomorrow.', '晚安！明天见。']],
  e_study: [['p', 'Fly me to the study!', '带我飞去书房！']], l_study: [['p', 'It is time to go home.', '该回家了。']],
  train0: [['xing', 'Shh! The boy is asleep.', '嘘！小男孩睡着了。'], ['p', 'May I drive the little train?', '我可以开这列小火车吗？'], ['xing', 'Yes! Stop at every yellow circle.', '可以！在每个黄圈那里停下。']],
  train1: [['xing', 'You are a great driver!', '你真是个好司机！'], ['p', 'The train ride was fun!', '坐火车真好玩！']],
  lights0: [['deng', 'My little lights went out.', '我的小彩灯都灭了。'], ['p', 'What color do you want?', '你想要什么颜色？'], ['deng', 'Listen carefully. Then tell the light!', '仔细听，然后告诉那盏灯！']],
  lights1: [['deng', 'It looks like a party!', '看起来像开派对一样！'], ['p', 'All the lights are on now.', '现在灯全亮了。']],
  dream0: [['deng', 'His dreams are floating away.', '他的梦飘走了。'], ['p', 'I will catch them quietly.', '我会悄悄地抓住它们。'], ['deng', 'Stop when he moves!', '他动的时候你要停下！']],
  dream1: [['deng', 'He is smiling in his sleep!', '他在梦里笑了！'], ['p', 'Sweet dreams, little boy.', '做个好梦，小男孩。']],
  woke: [['child', 'Mum? Is somebody there?', '妈妈？有人在吗？'], ['p', 'Go back to sleep. It is only me.', '接着睡吧，是我。']],
  stars0: [['xing', 'The stars are too shy to shine.', '星星太害羞了，不敢发光。'], ['p', 'I will talk to them.', '我来和它们说说话。']],
  stars1: [['xing', 'Now the sky is full of light!', '现在天空满是光！'], ['p', 'I wish you a good night.', '祝你晚安。']],
  tent0: [['p', 'Tell me a story, please.', '请给我讲个故事。'], ['xing', 'Come in! Let us read it together.', '进来吧！我们一起读。']],
  tent1: [['p', 'I like this story very much.', '我很喜欢这个故事。'], ['xing', 'Come back tomorrow for one more!', '明天再来听一个！']],
  torch0: [['deng', 'We lost three things on the floor.', '我们有三样东西掉在地上了。'], ['p', 'It is dark. Give me the torch.', '那里很黑，把手电筒给我。']],
  torch1: [['deng', 'You found all of them!', '你全找到了！'], ['p', 'The torch helped me a lot.', '手电筒帮了我大忙。']],
  clock0: [['xing', 'The clock has stopped. What time is it?', '闹钟停了。现在几点？'], ['p', 'Tell me the time. I will fix it.', '告诉我时间，我来修好它。']],
  clock1: [['xing', 'Tick, tock! It is working again.', '滴答！它又走起来了。'], ['p', 'Now he will not be late for school.', '现在他上学不会迟到了。']],
  rocket0: [['p', 'Let us fly to the moon!', '我们飞去月亮吧！'], ['xing', 'Sit down and count with me!', '坐好，和我一起倒数！']],
  rocket1: [['p', 'I can see the whole room from here!', '我从这里能看见整个房间！']],
  bear: [['bear', 'I am so sleepy. Can I have a hug?', '我好困。可以抱抱我吗？'], ['p', 'Good night, Teddy.', '晚安，小熊。'], ['bear', 'Good night, my little friend.', '晚安，我的小朋友。']],
  keys0: [['shu', 'I jump from key to key!', '我从一个键跳到另一个键！'], ['p', 'How do you spell it?', '这个词怎么拼？'], ['shu', 'Listen to the word. Then jump!', '听这个词，然后跳！']],
  keys1: [['shu', 'You can type like a ninja!', '你打字像忍者一样！'], ['p', 'My feet are so tired!', '我的脚好累啊！']],
  write0: [['mao', 'Look! The giant is writing a diary.', '看！巨人在写日记。'], ['p', 'What is she writing today?', '她今天在写什么？'], ['mao', 'Let us read every line!', '我们把每一行都读出来吧！']],
  write1: [['man', 'Oh! You can read my diary!', '哦！你能读懂我的日记！'], ['p', 'It is a beautiful story.', '这是个很美的故事。'], ['man', 'Then you can be in it, too.', '那你也可以在故事里。']],
  sums0: [['mao', 'I need help with my homework.', '我的作业需要帮忙。'], ['p', 'Tell me the numbers.', '把数字告诉我。']],
  sums1: [['mao', 'All correct! You are so quick.', '全对！你算得真快。'], ['p', 'Math is easy with big feet!', '脚大算数学就容易！']],
  rub0: [['shu', 'Someone wrote the wrong words here.', '有人在这里写错了。'], ['p', 'That is not right. Let me fix it.', '那不对，让我来改。']],
  rub1: [['shu', 'The desk is clean again!', '桌子又干净了！'], ['p', 'Everyone makes mistakes sometimes.', '每个人有时都会犯错。']],
  hide0: [['mao', 'Close your eyes and count to ten!', '闭上眼睛，数到十！'], ['p', 'Ready or not, here I come!', '准备好了没有？我来啦！']],
  hide1: [['mao', 'You found all three of us!', '你把我们三个都找到了！'], ['p', 'It is my turn to hide now.', '现在轮到我躲了。']],
  knight0: [['shu', 'This horse only listens to English.', '这匹马只听得懂英语。'], ['p', 'Can I ride it, please?', '请问我可以骑它吗？']],
  knight1: [['shu', 'Checkmate! You win the game!', '将军！你赢了！'], ['p', 'Good boy! You jump so well.', '好样的！你跳得真好。']],
  fly0: [['mao', 'The paper plane is ready to go!', '纸飞机准备好出发了！'], ['p', 'Hold on tight! Here we go!', '抓紧了！我们出发！']],
  fly1: [['mao', 'What a great pilot!', '多棒的飞行员啊！'], ['p', 'I want to fly again!', '我还想再飞一次！']],
  sand0: [['shu', 'Say as many words as you can!', '尽量多说几个单词！'], ['p', 'Turn it over. I am ready!', '把它翻过来，我准备好了！']],
  sand1: [['shu', 'Time is up! You are amazing!', '时间到！你太厉害了！'], ['p', 'Let us try again tomorrow.', '我们明天再试一次吧。']],
  shadow: [['p', 'It is too dark here.', '这里太暗了。'], ['shu', 'Boo! It is only my shadow!', '哇！那只是我的影子！'], ['p', 'You scared me!', '你吓了我一跳！']],
  tall: [['shu', 'How tall are you?', '你有多高？'], ['p', 'I am three centimeters tall.', '我三厘米高。'], ['shu', 'You are as tall as a paper clip!', '你和回形针一样高！']],
  // 第五、六章：静音大王。r 卧室，s 书房
  r0: [['hush', 'Shh! Do not wake him up!', '嘘！别吵醒他！'], ['p', 'Hush! Why are you here?', '静音！你怎么在这里？'], ['hush', 'I am looking for the moonlight. You need it.', '我在找月光，你需要它。'], ['p', 'You are helping me? Thank you!', '你在帮我？谢谢你！']],
  r1a: [['hush', 'I was always quiet. Now I like talking!', '我以前总不出声，现在我喜欢说话了！'], ['p', 'Me too. But let us whisper here.', '我也是。不过在这里要小声说。']],
  r1b: [['hush', 'Being quiet can be kind, too.', '安静有时候也是一种体贴。'], ['p', 'Yes. He needs a good sleep.', '是的，他需要好好睡一觉。']],
  r1c: [['hush', 'I almost have the moonlight. One more try!', '我差点就拿到月光了，再试一次！'], ['p', 'You can do it!', '你能做到的！']],
  r2: [['hush', 'Look! A drop of moonlight, for you.', '看！一滴月光，送给你。'], ['p', 'It is beautiful! How did you get it?', '真美！你怎么拿到的？'], ['hush', 'I asked the moon nicely. In English!', '我用英语好好地问了月亮！'], ['p', 'I am so proud of you.', '我真为你骄傲。'], ['hush', 'One thing is left. It is in the study.', '还剩一样，在书房里。']],
  s0: [['hush', 'We need one drop of blue ink.', '我们需要一滴蓝墨水。'], ['p', 'The giant is using all of it.', '巨人正在用呢。'], ['hush', 'Then we will ask her. Together!', '那我们一起去问她！']],
  s1a: [['hush', 'I want to write a letter to everyone.', '我想给大家写一封信。'], ['p', 'What do you want to say?', '你想说什么？']],
  s1b: [['hush', 'How do you spell sorry?', 'sorry 这个词怎么拼？'], ['p', 'S, O, R, R, Y. You can do it!', 'S，O，R，R，Y。你能行的！']],
  s1c: [['hush', 'My letter is ready. Will they read it?', '我的信写好了。他们会看吗？'], ['p', 'Of course. They are your friends.', '当然会，他们是你的朋友。']],
  s2: [['hush', 'Here it is. The last thing!', '给你，最后一样东西！'], ['p', 'Six things! We found them all!', '六样东西！我们全找到了！'], ['hush', 'Now you can be big again. Will you leave us?', '现在你可以变大了。你会离开我们吗？'], ['p', 'I will never forget you.', '我永远不会忘记你们。']],
  big1: [['p', 'I am big again! Everything is so small!', '我又变大了！什么都好小！'], ['hush', 'Hello up there! Can you hear us?', '上面的你好！你能听见我们吗？'], ['p', 'Yes! I can hear every word.', '能！每个字我都听得见。']],
  big2: [['hush', 'The potion is over! You are small again.', '药水过劲了！你又变小了。'], ['p', 'Good. I still have so many friends here.', '太好了，我在这里还有好多朋友呢。'], ['hush', 'Then let us talk every day!', '那我们每天都聊天吧！']]
};
// 没有课本时的小故事、日记；有课本就用课本里的课文
export const STORY = [
  [['A little bear could not sleep.', '一只小熊睡不着。'], ['He asked the moon for help.', '他请月亮帮忙。'], ['The moon sang a quiet song.', '月亮唱了一首安静的歌。'], ['Now the little bear is sleeping.', '现在小熊睡着了。']],
  [['A small boat went to sea.', '一条小船出海了。'], ['The wind was very strong.', '风很大。'], ['A big whale said hello.', '一头大鲸鱼说你好。'], ['They went home together.', '他们一起回家了。']],
  [['A boy found a tiny door.', '一个男孩发现了一扇小小的门。'], ['He opened it slowly.', '他慢慢打开了它。'], ['There was a garden inside.', '里面有一座花园。'], ['Every flower knew his name.', '每朵花都知道他的名字。']] ];
export const DIARY = [
  [['Today is a sunny day.', '今天是晴天。'], ['I drank a cup of hot tea.', '我喝了一杯热茶。'], ['My cat slept on the sofa.', '我的猫在沙发上睡觉。'], ['I heard a tiny voice.', '我听见一个小小的声音。'], ['Maybe I have a new friend.', '也许我有了一个新朋友。']],
  [['I got up early this morning.', '今天早上我起得很早。'], ['I walked to the park.', '我走路去公园。'], ['The birds were singing.', '小鸟在唱歌。'], ['I bought some red apples.', '我买了一些红苹果。'], ['It was a wonderful day.', '这是很棒的一天。']] ];
export const TIMES = [[3, 'c3'], [7, 'c7'], [10, 'c10'], [5, 'c5'], [8, 'c8'], [12, 'c12']];
export const WRONG = [['He goed home.', 'He went home.', '他回家了。'], ['She have a cat.', 'She has a cat.', '她有一只猫。'], ['I am go to school.', 'I am going to school.', '我正要去上学。'], ['Two apple are here.', 'Two apples are here.', '这里有两个苹果。']];
export const SUMS = [['What is two plus three?', '二加三等于几？', '5', 'The answer is five.', '答案是五。'], ['What is four plus four?', '四加四等于几？', '8', 'The answer is eight.', '答案是八。'], ['What is nine minus two?', '九减二等于几？', '7', 'The answer is seven.', '答案是七。'], ['What is ten minus one?', '十减一等于几？', '9', 'The answer is nine.', '答案是九。'], ['What is six minus three?', '六减三等于几？', '3', 'The answer is three.', '答案是三。'], ['What is one plus five?', '一加五等于几？', '6', 'The answer is six.', '答案是六。']];
export const SEEK = [['He is behind the cup.', '他在杯子后面。', 'I found you behind the cup!', '我在杯子后面找到你了！'], ['She is between two books.', '她在两本书中间。', 'I found you between the books!', '我在书中间找到你了！'], ['He is next to the plant.', '他在盆栽旁边。', 'I found you next to the plant!', '我在盆栽旁边找到你了！']];
export const LAND = [['China', '中国', 'I am from China.', '我来自中国。', [92, 60, 70]], ['Brazil', '巴西', 'I am from Brazil.', '我来自巴西。', [90, 150, 80]], ['Egypt', '埃及', 'I am from Egypt.', '我来自埃及。', [220, 180, 90]], ['Canada', '加拿大', 'I am from Canada.', '我来自加拿大。', [210, 70, 60]]];
export const BOOKS = [['This book is about animals.', '这本书讲的是动物。'], ['This book is about space.', '这本书讲的是太空。'], ['This book is about music.', '这本书讲的是音乐。']];
export const DROP = [['a red button', '一颗红纽扣', 'I found a red button!', '我找到一颗红纽扣！'], ['a gold key', '一把金钥匙', 'I found a gold key!', '我找到一把金钥匙！'], ['a blue sock', '一只蓝袜子', 'I found a blue sock!', '我找到一只蓝袜子！']];
export const COLOR = { red: '红色', yellow: '黄色', green: '绿色', blue: '蓝色' };
export const LIKE = { red: ['I want the red one.', '我想要红色的那个。'], yellow: ['I like the yellow one.', '我喜欢黄色的那个。'], green: ['The green one, please.', '请点绿色的那个。'], blue: ['Now I need the blue one.', '现在我需要蓝色的那个。'] };
export const STARN = [['One little star is shining.', '一颗小星星在发光。'], ['Two stars are in the sky.', '天上有两颗星星。'], ['The third star is yellow.', '第三颗星星是黄色的。'], ['Four stars are looking at me.', '四颗星星在看着我。'], ['I can see five stars.', '我看见五颗星星。']];
export const STOPS = [['We are at the tent.', '我们到帐篷了。'], ['We are at the big hand.', '我们到大手这里了。'], ['We are at the station.', '我们到车站了。']];
// 指挥的话：k → [英, 中, 听到这几个词也算]
export const CMD = { tgo: ['Go, little train!', '小火车，出发！', 'go'], tstop: ['Stop here, please!', '请在这里停！', 'stop'],
  lred: ['Turn on the red light.', '打开红色的灯。', 'red'], lyellow: ['Turn on the yellow light.', '打开黄色的灯。', 'yellow'], lgreen: ['Turn on the green light.', '打开绿色的灯。', 'green'], lblue: ['Turn on the blue light.', '打开蓝色的灯。', 'blue'],
  pred: ['The red one, please.', '请给我红色的。', 'red'], pyellow: ['The yellow one, please.', '请给我黄色的。', 'yellow'], pgreen: ['The green one, please.', '请给我绿色的。', 'green'], pblue: ['The blue one, please.', '请给我蓝色的。', 'blue'],
  c3: ['It is three o’clock.', '三点了。', 'three'], c7: ['It is seven o’clock.', '七点了。', 'seven'], c10: ['It is ten o’clock.', '十点了。', 'ten'], c5: ['It is five o’clock.', '五点了。', 'five'], c8: ['It is eight o’clock.', '八点了。', 'eight'], c12: ['It is twelve o’clock.', '十二点了。', 'twelve'],
  al: ['Turn left!', '向左转！', 'left'], as: ['Fly straight!', '往前飞！', 'straight'], ar: ['Turn right!', '向右转！', 'right'],
  wsun: ['It is sunny today.', '今天是晴天。', 'sunny'], wrain: ['It is raining now.', '现在在下雨。', 'raining'], wsnow: ['It is snowing now.', '现在在下雪。', 'snowing'], wwind: ['It is very windy.', '风很大。', 'windy'] };
// 碰到就能玩的：按钮字、说明、先说的一句
export const PLAY = { bedroom: { quilt: ['Slide', '从被子上滑下去', 'Let us slide down the quilt!', '我们从被子上滑下去吧！'], pillow: ['Bounce', '在枕头上蹦', 'Jump on the pillow!', '跳到枕头上！'], bear: ['Hug', '抱抱大熊'], lamp: ['Switch', '开灯、关灯', 'Turn off the lamp.', '把灯关掉。'], curtain: ['Open', '拉窗帘', 'Open the curtain, please.', '请拉开窗帘。'], moon: ['Good night', '和月亮说晚安', 'Good night, moon!', '晚安，月亮！'], cloud: ['Swing', '坐云朵秋千', 'Push me, please!', '请推我一下！'], hand: ['Walk', '从大手上走过去', 'Be quiet, please.', '请安静。'], block: ['Build', '搭字母积木', 'Put it on the top.', '把它放到最上面。'], crayon: ['Draw', '画一条彩色的路', 'Let us draw a long line.', '我们来画一条长长的线。'], ball: ['Kick', '踢皮球', 'Kick the ball!', '踢球！'], slipper: ['Hide', '躲进拖鞋', 'Let us hide in the slipper.', '我们躲到拖鞋里吧。'], box: ['Jump in', '跳进玩具箱', 'What is in the box?', '箱子里有什么？'] },
  study: { ruler: ['Seesaw', '玩尺子跷跷板', 'Let us play on the ruler!', '我们在尺子上玩吧！'], globe: ['Spin', '转地球仪', 'Spin the globe!', '转动地球仪！'], pencil: ['Draw', '抽铅笔画彩虹', 'What color do you want?', '你想要什么颜色？'], diary: ['Hug the pencil', '抱住大铅笔', 'May I use your pencil?', '我可以用你的铅笔吗？'], lamp: ['Switch', '关灯看影子', 'Turn off the lamp.', '把灯关掉。'], window: ['Weather', '说出天气', 'What is the weather like?', '天气怎么样？'], book: ['Read', '翻开大书', 'Which book do you like?', '你喜欢哪本书？'], cup: ['Knock', '敲敲杯子', 'The cup is empty.', '杯子是空的。'], plant: ['Smell', '闻闻叶子', 'The plant needs some water.', '这盆花需要一点水。'], note: ['Read', '看便条', 'There is a note for you.', '这里有一张给你的便条。'], box: ['Open', '打开盒子', 'What is inside the box?', '盒子里有什么？'], ladybug: ['Ride', '骑瓢虫'] } };
export const NOTES = [['Smile! You are doing great.', '笑一笑！你做得很棒。'], ['Never give up.', '永远不要放弃。'], ['Drink more water today.', '今天多喝点水。'], ['Be kind to small friends.', '对小朋友好一点。']];
export const YELL = ['Faster!', 'Slide!', 'Bounce!', 'Wow!', 'Left!', 'Right!', 'Lift off!', 'Correct!', 'Try again!', 'Higher!', 'Ding dong!', 'Got it!', 'Too fast!', 'Five!', 'Four!', 'Three!', 'Two!', 'One!', 'Achoo!', 'Splat!', 'Boing!', 'Bingo!', 'Snap!', 'Shh!', 'Whee!', 'Bedroom', 'Study'];
// 地图上的点
export const SPOT = { bedroom: [['bedroom', 'Way home', '房门，回客厅'], ['quilt', 'Quilt', '被子滑梯'], ['train', 'Train'], ['tent', 'Tent'], ['pillow', 'Pillow'], ['hand', 'Hand', '睡着的孩子'], ['light', 'Lights', '小彩灯'], ['star', 'Stars', '星星'], ['bear', 'Bear'], ['curtain', 'Curtain'], ['clock', 'Clock'], ['slipper', 'Slippers', '拖鞋'], ['box', 'Toy box', '玩具箱']],
  study: [['plane', 'Way home', '纸飞机，回客厅'], ['keyboard', 'Keyboard'], ['diary', 'Diary'], ['ruler', 'Ruler'], ['pencil', 'Pencils', '笔筒'], ['window', 'Window'], ['hourglass', 'Hourglass'], ['chess', 'Chess'], ['globe', 'Globe'], ['cup', 'Cup'], ['shelf', 'Bookshelf'], ['calculator', 'Calculator'], ['note', 'Notes', '便条']] };
// 喊出来的短句配中文，学一学要用
export const SHOUT = [['Lift off!', '发射！'], ['Try again!', '再试一次！'], ['Ding dong!', '叮咚！'], ['Got it!', '抓到了！'], ['Too fast!', '太快了！'], ['Five, four, three!', '五、四、三！'], ['Two, one, go!', '二、一，出发！'], ['Turn on the lamp.', '把灯打开。'], ['Close the curtain, please.', '请把窗帘拉上。'], ['Higher, please!', '请再高一点！'], ['Let us build a tower.', '我们来搭一座塔吧。'], ['Here I am!', '我在这里！'], ['What a beautiful rainbow!', '好漂亮的彩虹！'], ['I found a robot!', '我找到一个机器人！'], ['I found a toy car!', '我找到一辆玩具车！'], ['I found a teddy bear!', '我找到一只玩具熊！'], ['There is a small ladder inside!', '里面有一把小梯子！'], ['There is a birthday card inside!', '里面有一张生日卡！'], ['There are some old photos inside!', '里面有几张旧照片！'], ['Wrong one!', '不是这个！']];
