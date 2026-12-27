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
export const SAY = ['Hey!', 'Shake shake!', 'Go!', 'Purr!', 'Good boy!', 'Let’s go!', 'Thank you!', 'Woof!', 'Got you!', 'Shh!', 'One!', 'Two!', 'Three!', 'Four!', 'Well done!', 'Uh-oh!', 'Not here!', 'You found me!', 'Too slow!', 'I want some honey, please.', 'I want a cookie, please.', 'I want a lemon, please.', 'Here you are!', 'Turn on the light!', 'Turn on!', 'Good job!', 'Welcome!'];
