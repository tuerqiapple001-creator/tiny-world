import { CMD as CMD5 } from './dend.js';
// 主线第一章的台词。[谁, 英, 中]；p = 自己说（读对才往下走），t = 旁白音，其他是居民
export const CH1 = { name: '厨房', got: '一滴金蜂蜜', lv: [['声音不见了', '早餐角'], ['巨人的手套', '水杯边'], ['救夹夹', '水果滑梯'], ['黑漆漆的点心桌', '点心桌'], ['静音大王', '水槽码头']] };
// 指挥夹夹的话：k → [英, 中, 听到这几个词也算]
export const CMD = {
  jl: ['Jump to the left!', '往左边跳！', 'left'], js: ['Jump straight ahead!', '往前面跳！', 'straight'], jr: ['Jump to the right!', '往右边跳！', 'right'],
  sitd: ['Sit!', '坐下！', 'sit'], here: ['Come here, boy!', '过来，小家伙！', 'come'], good: ['Good boy!', '好孩子！', 'good'], lied: ['Lie down!', '趴下！', 'down'], rolld: ['Roll over!', '打个滚！', 'roll'], ball: ['Go get the ball!', '去捡球！', 'ball'], spind: ['Turn around!', '转个圈！', 'around'],
  come: ['Come here!', '过来！', 'come'], push: ['Push it!', '推它！', 'push'], pull: ['Pull it!', '拉它！', 'pull'], jump: ['Jump!', '跳！', 'jump'], wait: ['Wait here!', '在这儿等着！', 'wait'],
  left: ['Go left!', '往左走！', 'left'], right: ['Go right!', '往右走！', 'right'], look: ['Look over there!', '看那边！', 'look there'], now: ['Go now!', '现在跑！', 'now'], one: ['On the left!', '在左边！', 'left'], two: ['In the middle!', '在中间！', 'middle'], three: ['On the right!', '在右边！', 'right'],
};
export const L = {
  king: [['hush', 'Too loud! Too loud!', '太吵了！太吵了！'], ['hush', 'Now all your voices are mine!', '现在你们的声音都是我的了！'], ['hush', 'Shh!', '嘘！']],
  meet: [['p', 'Hello, little dog!', '你好呀，小狗！'], ['jiajia', 'Woof! Woof!', '汪！汪！（它只听得懂英语）'], ['p', 'Do not be afraid.', '别害怕。']],
  bread0: [['jiajia', 'Woof!', '汪！（它闻到了什么，面包怎么没颜色了？）']],
  free: [['p', 'Good morning, Tuantuan!', '早上好，团团！'], ['tuantuan', 'Good morning! Oh! My voice is back!', '早上好！哇！我的声音回来了！'], ['tuantuan', 'King Hush took all the voices.', '静音大王把大家的声音都拿走了。'], ['p', 'Who is King Hush?', '静音大王是谁？'], ['tuantuan', 'He wants a quiet world. He has a big blue bag.', '他想要一个安静的世界。他有一个蓝色的大口袋。'], ['tuantuan', 'Your potion is in the bag, too!', '你的变大药水也在口袋里！'], ['p', 'I will find him!', '我会找到他的！']],
  big: [['jiajia', 'Woof…', '汪……（它在发抖，桌子也在响）'], ['p', 'What is that?', '那是什么？']],
  glove0: [['tuantuan', 'It is a giant! Hide!', '是巨人！快躲起来！'], ['p', 'Let’s hide!', '我们躲起来吧！']],
  thirsty: [['tiedan', '…', '……（铁蛋说不出话，指着自己的嘴）'], ['p', 'Do you want some water?', '你想喝点水吗？'], ['tiedan', 'Yes, please! I am so thirsty!', '好的，谢谢！我渴死了！']],
  drink: [['p', 'Here is your water.', '给你水。'], ['tiedan', 'Ah! I can talk again!', '啊！我又能说话了！'], ['tiedan', 'I can hear lost voices. Listen!', '我能听见走丢的声音。你听！']],
  listened: [['tiedan', 'You have good ears! King Hush ran to the fruit.', '你耳朵真灵！静音大王往水果那边跑了。'], ['p', 'Thank you! See you later!', '谢谢你！回头见！']],
  took: [['jiajia', 'Woof! Woof!', '汪！汪！（手套把夹夹当成普通夹子，拿走了！）'], ['p', 'Give him back!', '把它还给我！']],
  road: [['tiedan', 'Your dog is on the towel!', '你的小狗在毛巾那边！'], ['p', 'I am coming, my friend!', '朋友，我来了！']],
  guard: [['wanwan', 'Stop! No one can pass!', '站住！谁也不许过！'], ['p', 'I am not afraid of you!', '我才不怕你！']],
  blind: [['fang', 'Look! He can not see!', '快看！它看不见路！'], ['p', 'Listen to my voice!', '听我的声音！']],
  again: [['jiajia', 'Woof! Woof! Woof!', '汪！汪！汪！（它扑过来舔你）'], ['p', 'Good dog! I missed you!', '好狗狗！我想你了！'], ['fang', 'You two are a great team!', '你们俩真是好搭档！']],
  out: [['fang', 'Hey! Who turned off the light?', '咦！谁把灯关了？'], ['p', 'I can not see anything!', '我什么都看不见！']],
  dark: [['jiajia', 'Woof…', '汪……（它贴着你的腿，有点怕黑）'], ['p', 'Do not worry. I am here.', '别担心，我在这儿。']],
  lost1: [['douding', 'Who is there? I am lost!', '谁在那儿？我迷路了！'], ['p', 'It is me! Follow me!', '是我！跟我来！']],
  lost2: [['gulu', 'I am hungry and I can not see!', '我又饿又看不见！'], ['p', 'Come with me. Be quiet!', '跟我走，小声点！']],
  home: [['gulu', 'We are safe! Are you hungry?', '安全了！你饿不饿？'], ['p', 'Yes, I am very hungry!', '是的，我很饿！'], ['gulu', 'What do you want to eat?', '你想吃什么？']],
  lamp: [['gulu', 'The light is up there, on the sponge!', '灯的开关在上面，在海绵那儿！'], ['p', 'I will turn it on!', '我去打开它！']],
  laugh: [['hush', 'Who turned on the light? Be quiet!', '谁开的灯？安静！'], ['p', 'I will not be quiet!', '我才不会安静！']],
  boss: [['hush', 'You again! You talk too much!', '又是你！你话太多了！'], ['p', 'Give us our voices back!', '把声音还给我们！'], ['hush', 'Find me first!', '先找到我再说！']],
  wave: [['hush', 'Enough! I will make you quiet!', '够了！我要让你安静！']],
  all: [['tuantuan', 'We are here to help you!', '我们来帮你了！'], ['tiedan', 'Say it with us!', '跟我们一起说！']],
  chorus: [['p', 'We are not afraid!', '我们不害怕！'], ['p', 'Everyone can speak!', '每个人都可以开口说！'], ['p', 'Mistakes are okay!', '说错了也没关系！']],
  end: [['hush', 'My bag! No, no, no!', '我的口袋！不不不！'], ['p', 'Why do you hate voices?', '你为什么讨厌声音？'], ['hush', 'I… I can not… h… hel…', '我……我不会……h……hel……（他脸红了）'], ['p', 'Wait! Do you want to say hello?', '等等！你是想说 hello 吗？'], ['hush', 'No! Go away!', '才没有！走开！']],
  after: [['tuantuan', 'Look! A drop of golden honey!', '看！一滴金色的蜂蜜！'], ['p', 'One down, five to go!', '找到一样，还差五样！'], ['jiajia', 'Woof!', '汪！']],
};
// —— 第二章 客厅 ——
export const CH2 = { name: '客厅', got: '一颗银铃铛', lv: [['没有声音的客厅', '猫窝边'], ['木头人', '大空地'], ['黑夜里的谜语', '沙发边'], ['骑小狗追大王', '地毯'], ['大王的秘密', '台灯旁']], next: ['大王在那边玩起了木头人！他想拦住你', '啪！客厅的灯全灭了……', '大王背着口袋跑了，小狗愿意载你去追！', '灯那边传来很小很小的声音，是谁在说话？'] };
Object.assign(L, {
  b_in: [['hush', 'Shh! No ticking, no ringing!', '嘘！不许滴答，不许铃铃！'], ['hush', 'This room is mine now!', '这个房间现在归我了！']],
  b_meet: [['maoxian', 'Something is wrong. It is too quiet here!', '不对劲，这里太安静了！'], ['p', 'What happened?', '发生什么事了？'], ['maoxian', 'King Hush hid our voices. I only have three riddles.', '静音大王把我们的声音藏起来了。我只有三个谜语。'], ['p', 'Tell me! I can find them.', '告诉我吧！我能找到它们。']],
  b_back: [['maoxian', 'You found them all! You are so smart!', '你全找到了！你真聪明！'], ['p', 'Where did King Hush go?', '静音大王去哪儿了？'], ['maoxian', 'He is over there. He wants to play a game.', '他在那边。他想玩一个游戏。']],
  b_game: [['hush', 'Walk when I say go. Stop when I say stop!', '我说走你就走，我说停你就停！'], ['p', 'That is easy!', '这很简单！'], ['hush', 'If you move, you go back!', '你要是动了，就得退回去！']],
  b_won: [['p', 'I got you!', '我抓到你了！'], ['hush', 'No fair! You listen too well!', '不公平！你耳朵太灵了！'], ['hush', 'Then I will turn off the light!', '那我就把灯关掉！']],
  b_dark: [['jiajia', 'Woof!', '汪！（它又贴过来了）'], ['p', 'It is dark, but I am brave.', '天黑了，但是我很勇敢。']],
  b_light: [['dengdeng', 'Who is there? Come closer.', '谁在那儿？走近一点。'], ['p', 'It is me! Can you help me?', '是我！你能帮帮我吗？'], ['dengdeng', 'The big lamp is broken. I need three things.', '大台灯坏了，我需要三样东西。'], ['p', 'What do they look like?', '它们长什么样？'], ['dengdeng', 'I will not tell you. Listen and think!', '我不直接告诉你。听一听，想一想！']],
  b_lamp: [['dengdeng', 'Great! Now go and tell the lamp to wake up.', '太好了！现在去叫台灯醒过来吧。'], ['p', 'Thank you for your help!', '谢谢你的帮忙！']],
  b_run: [['hush', 'My eyes! It is too bright!', '我的眼睛！太亮了！'], ['p', 'Give the voices back!', '把声音还回来！'], ['hush', 'Catch me if you can!', '有本事来抓我呀！']],
  b_dog: [['p', 'Can you run fast, my friend?', '朋友，你能跑得很快吗？'], ['p', 'Follow that king!', '跟上那个大王！']],
  b_note: [['p', 'Look! He dropped a small book.', '看！他掉了一个小本子。'], ['t', 'How to say hello. Page one.', '《怎么说你好》，第一页。'], ['p', 'He wants to learn, too!', '原来他也想学！']],
  b_secret: [['hush', 'H… hel… hello. Hello?', 'H……hel……hello。Hello？（他以为没有人）'], ['p', 'That was good!', '你说得很好呀！'], ['hush', 'You heard me? Go away! I am not learning!', '你听见了？走开！我才没有在学！'], ['p', 'Everyone makes mistakes.', '每个人都会说错的。'], ['hush', 'Then listen! I will talk very quietly.', '那你听好！我说得很小声。']],
  b_break: [['hush', 'You heard every word…', '你每个字都听见了……'], ['maoxian', 'We want our voices back!', '我们要拿回自己的声音！'], ['p', 'Please open the bag.', '请打开口袋。']],
  b_end: [['hush', 'Fine. But I am still the king!', '好吧。但我还是大王！'], ['p', 'Do you want to be my friend?', '你想做我的朋友吗？'], ['hush', 'M… maybe. I need to think.', '也……也许吧。我得想一想。']],
  b_after: [['maoxian', 'A silver bell! Listen, it sings!', '一颗银铃铛！听，它会唱歌！'], ['p', 'Two down, four to go!', '找到两样，还差四样！'], ['maoxian', 'He ran to the garden. Go and see!', '他跑去花园了，快去看看！']],
});
// 居民来信：第二到第四章做完以后，一封接一封。n 谁写的，m 信，s 要做的两件事，to 把话带给谁，t 带的话，r 对方的回答，e 回来以后他说的
export const MAIL = [
  { n: 'niangao', m: ['I want to make a big cake. Please help me!', '我想做一个大蛋糕，请帮帮我！'], s: ['word', 'chat'], to: 'tuantuan', t: ['Can you bake a cake with us?', '你能和我们一起烤蛋糕吗？'], r: ['Yes! I will bring the sugar.', '好！我来带糖。'], e: ['The cake smells so good. Thank you!', '蛋糕闻起来真香，谢谢你！'] },
  { n: 'langlang', m: ['The wind is good today. Take the boat out!', '今天风很好，把小船开出去吧！'], s: ['boat', 'word'], to: 'douding', t: ['The sea is calm. Come and swim!', '海面很平静，来游泳吧！'], r: ['Wait for me! I need my hat.', '等等我！我要拿帽子。'], e: ['You are a real sailor now!', '你现在是真正的水手了！'] },
  { n: 'fang', m: ['Someone is taking our food. Be brave!', '有人在拿我们的吃的，要勇敢！'], s: ['fight', 'review'], to: 'gulu', t: ['Do not be afraid. It is safe now.', '别害怕，现在安全了。'], r: ['Phew! I can come out again.', '呼！我又可以出来了。'], e: ['You are my hero today!', '你是我今天的英雄！'] },
  { n: 'maoxian', m: ['I miss my friends in the kitchen.', '我想念厨房里的朋友了。'], s: ['word', 'chat'], to: 'suantou', t: ['Let us have a party on Sunday.', '我们星期天开个派对吧。'], r: ['Great idea! I will sing a song.', '好主意！我来唱首歌。'], e: ['A party! I am so happy!', '开派对！我太高兴了！'] },
  { n: 'xingyu', m: ['Magic words get old. Say them again!', '魔法单词会变旧，再说说它们吧！'], s: ['review', 'slide'], to: 'zhouzhou', t: ['There are many stars tonight.', '今晚有很多星星。'], r: ['I can see them from my ship!', '我从飞船上能看见！'], e: ['Your magic is getting stronger!', '你的魔法越来越强了！'] },
  { n: 'tiedan', m: ['Beep! I hear a cry for help!', '哔！我听见有人在喊救命！'], s: ['quest', 'word'], to: 'fang', t: ['Everything is all right now.', '现在一切都好了。'], r: ['That is good news!', '这真是好消息！'], e: ['Beep beep! Job done!', '哔哔！任务完成！'] },
  { n: 'gugu', m: ['My garden friends want to see you.', '我花园里的朋友想见你。'], s: ['garden', 'chat'], to: 'xiaoying', t: ['The flowers are open today.', '今天花都开了。'], r: ['I will go and look, very quietly.', '我会悄悄去看看。'], e: ['You smell like flowers!', '你身上有花的香味！'] },
  { n: 'dengdeng', m: ['My light is weak. New words make it bright.', '我的光变弱了，新单词能让它变亮。'], s: ['word', 'review'], to: 'baobao', t: ['Do not stay up too late.', '不要熬夜太晚。'], r: ['OK, I will go to bed early.', '好的，我会早点睡。'], e: ['Look how bright I am now!', '看我现在多亮！'] },
  { n: 'gulu', m: ['I am bored. Let us jump and play!', '我好无聊，我们来跳一跳、玩一玩！'], s: ['jump', 'word'], to: 'niangao', t: ['Do you want to play with us?', '你想和我们一起玩吗？'], r: ['Sure! Can I go first?', '当然！我可以先来吗？'], e: ['That was the best day ever!', '这是最开心的一天！'] },
  { n: 'zhouzhou', m: ['My rubber duck is in the big bath.', '我的小黄鸭在大浴缸里。'], s: ['bath', 'word'], to: 'langlang', t: ['The little duck can swim very well.', '小鸭子游得很好。'], r: ['Then it can race with my boat!', '那它可以和我的船比赛！'], e: ['Thank you for looking after my duck!', '谢谢你照顾我的小鸭！'] },
  { n: 'tuantuan', m: ['The bad ones are back. Say your words loudly!', '坏家伙又来了，大声说出你的单词！'], s: ['fight', 'word'], to: 'xingyu', t: ['We need your help tomorrow.', '我们明天需要你帮忙。'], r: ['No problem. I will be there.', '没问题，我会到的。'], e: ['The kitchen is safe. Let us eat!', '厨房安全了，我们吃饭吧！'] },
  { n: 'xiaoying', m: ['A good ninja talks to everyone.', '好忍者会和每个人说话。'], s: ['chat', 'review'], to: 'tiedan', t: ['What time is it now?', '现在几点了？'], r: ['It is time to have fun!', '是该好好玩的时间！'], e: ['You talk like a ninja master!', '你说话像忍者大师！'] },
];
// 谜语：东西 → 英文、中文。听的时候先不给字
export const RID = { ball: ['I am round. You can kick me.', '我圆圆的，你可以踢我。'], key: ['I am small. I can open the door.', '我小小的，能把门打开。'], shoe: ['You wear me on your foot.', '你把我穿在脚上。'], drum: ['Hit me, and I go boom boom!', '敲我一下，我就咚咚响！'], basket: ['You can put many things in me.', '你可以往我里面放很多东西。'], bear: ['I am soft. You can hug me at night.', '我软软的，晚上你可以抱着我。'], pillow: ['You put your head on me when you sleep.', '你睡觉的时候把头枕在我上面。'], box: ['I am big. All the toys live in me.', '我很大，玩具都住在我里面。'], plant: ['I am green. I drink water every day.', '我是绿色的，每天都要喝水。'], crayon: ['You can draw a picture with me.', '你可以用我画画。'] };
// 大王小声说的话：听懂意思，再替他大声说出来
export const WHISPER = [['I am afraid to be wrong.', '我害怕说错。'], ['Can you help me?', '你能帮帮我吗？'], ['I do not have any friends.', '我一个朋友也没有。'], ['Please speak slowly.', '请说慢一点。'], ['I want to try again.', '我想再试一次。'], ['It is nice to meet you.', '很高兴认识你。']];
export const GOSTOP = { go: [['Go!', '走！'], ['Walk!', '往前走！'], ['Run!', '快跑！']], stop: [['Stop!', '停！'], ['Freeze!', '别动！'], ['Do not move!', '不许动！']] };
export const SAY = ['Hey!', 'Shake shake!', 'Go!', 'Purr!', 'Good boy!', 'Let’s go!', 'Thank you!', 'Woof!', 'Got you!', 'Shh!', 'One!', 'Two!', 'Three!', 'Four!', 'Well done!', 'Uh-oh!', 'Not here!', 'You found me!', 'Too slow!', 'I want some honey, please.', 'I want a cookie, please.', 'I want a lemon, please.', 'Here you are!', 'Turn on the light!', 'Turn on!', 'Good job!', 'Welcome!', 'I see you!'];
export const MORE = [['I see you!', '我看见你了！'], ['Wake up, big lamp!', '醒醒，大台灯！'], ['Hello! Is there a message for me?', '你好！有话要带给我吗？']]; // 给“学一学”配中文

Object.assign(CMD, CMD5); // 卧室、书房里指挥的话

// 开场里你自己说的话；停久了居民提醒主线的话
export const OPEN = [['p', 'What is this?', '这是什么？'], ['p', 'Oh no! I am so small!', '糟了！我变得好小！'], ['p', 'Help! Come back!', '来人啊！回来！']];
export const NUDGE = [['Follow the light!', '跟着光走，任务在那边！'], ['Your friends need you!', '大家在等你帮忙！']];
