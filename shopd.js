// 商城的商品：方块人物、服装、装备、座驾、宠物、脚印、动作。都用学习赚的金币买，买之前先学会它的英文
import { W, SENT, CAST, GEAR, SLOT, VEH, FIXV, RIDES, GL } from './data.js'; import { K, V } from './vocab.js'; import * as voice from './voice.js';
// 人物：[中文名, 描述, 价格, 英文词]
Object.assign(CAST, {
  qiuqiu: ['球球', '足球小将', 40, 'football'], huohuo: ['火火', '消防员', 60, 'firefighter'], yaya: ['牙牙', '小恐龙', 50, 'dinosaur'], shasha: ['鲨鲨', '鲨鱼小孩', 70, 'shark'],
  huli: ['狐狐', '小狐狸', 50, 'fox'], tuntun: ['豚豚', '淡定水豚', 90, 'capybara'], tangtang: ['糖糖', '小公主', 80, 'princess'], kaikai: ['铠铠', '小骑士', 90, 'knight'],
  shanshan: ['闪闪', '超级英雄', 120, 'superhero'], guagua: ['瓜瓜', '南瓜灯', 60, 'pumpkin'], wengweng: ['嗡嗡', '小蜜蜂', 50, 'bee'], caicai: ['彩彩', '独角兽', 130, 'unicorn'],
  xuexue: ['雪雪', '小雪人', 60, 'snowman'], didi: ['滴滴', '方头机器人', 80, 'robot'], haihai: ['海海', '小海盗', 100, 'pirate'], momo: ['墨墨', '小黑猫', 40, 'cat'],
});
SLOT.top = '衣服';
export const NICE = '打扮用的，穿上就神气';
Object.assign(GEAR, {
  bunny: ['兔耳朵', 'ear', 'head', 70, NICE], phones: ['大耳机', 'headphones', 'head', 90, NICE], wizard: ['魔法帽', 'magic', 'head', 110, NICE], crown: ['小皇冠', 'crown', 'head', 150, NICE],
  pack: ['小书包', 'backpack', 'body', 80, NICE], guitar: ['吉他', 'guitar', 'body', 130, NICE], flutter: ['蝴蝶翅膀', 'butterfly', 'body', 160, '从高处能慢慢飘下来'], wings: ['天使翅膀', 'wings', 'body', 180, '从高处能慢慢飘下来'], jet: ['喷气背包', 'rocket', 'body', 200, '跳得更高'],
  icecream: ['冰淇淋', 'ice cream', 'hand', 60, NICE], balloons: ['三个气球', 'balloon', 'hand', 70, NICE], wand: ['星星魔棒', 'wand', 'hand', 100, NICE], brolly: ['小雨伞', 'umbrella', 'hand', 110, '从高处能慢慢飘下来'],
  heartshirt: ['爱心衬衫', 'shirt', 'top', 60, NICE], startop: ['星星上衣', 'star', 'top', 70, NICE], rainbow: ['彩虹毛衣', 'rainbow', 'top', 80, NICE], raincoat: ['小雨衣', 'raincoat', 'top', 90, NICE], sailor: ['水手校服', 'uniform', 'top', 90, NICE], jacket: ['冠军夹克', 'jacket', 'top', 100, NICE],
});
// 座驾：只有商城有（shop 是价格），买了才会出现
Object.assign(VEH, {
  duck: { zh: '大黄鸭', w: 'duck', d: 'x_vduck', shop: 260, tip: '地上能滑，水里能漂', hum: 'soap', sp: 8.5, turn: 3.2, grip: 2.2, L: 1.35, W: .95, seat: [.86, -.25], wear: .035, boat: 1, at: [0, 0], part: 'x_vtape', fix: [['My duck has a hole.', '我的大黄鸭上有个洞。', { has: '有' }, 'hole'], ['The duck needs some tape.', '鸭子需要一点胶带。', { needs: '需要', tape: '胶带' }, 'duck'], ['Please help my duck.', '请帮帮我的鸭子。', {}, 'help']] },
  racer: { zh: '红色赛车', w: 'race car', d: 'x_vracer', shop: 320, tip: '所有座驾里跑得最快', hum: 'car', horn: 1, sp: 14, turn: 3.6, grip: 7, L: 1.75, W: 1.15, seat: [.42, -.2], wear: .04, at: [0, 0], part: 'x_vwheel', fix: [['My race car is broken.', '我的赛车坏了。', { race: '比赛' }, 'broken'], ['We need a new wheel.', '我们需要一个新轮子。', { need: '需要' }, 'wheel'], ['Push the car, please.', '请推一下车。', {}, 'push']] },
  dino: { zh: '小恐龙', w: 'dinosaur', d: 'x_vdino', shop: 380, tip: '会跑会跳，累了要给它加油', hum: null, live: 1, sp: 10, turn: 3.6, grip: 7, L: 1.3, W: .75, seat: [1.36, -.18], wear: .035, at: [0, 0], part: 'x_vtape', fix: [['My dinosaur is tired.', '我的小恐龙累了。', { tired: '累' }, 'tired'], ['Drink some water, please.', '请喝点水吧。', { drink: '喝' }, 'water'], ['You are so strong!', '你真强壮！', { strong: '强壮' }, 'tired']] },
  rocket: { zh: '小火箭', w: 'rocket', d: 'x_vrocket', shop: 450, tip: '按“起飞”就能飞上天', hum: 'plane', sp: 12, turn: 2.2, grip: 4, L: 1.6, W: .95, seat: [.98, -.25], wear: .045, air: 1, at: [0, 0], part: 'x_vtape', fix: [['My rocket will not fly.', '我的火箭飞不起来了。', { fly: '飞' }, 'fly'], ['There is a hole in the rocket.', '火箭上有个洞。', { there: '（there is）有' }, 'hole'], ['I need some tape.', '我需要一点胶带。', { need: '需要', tape: '胶带' }, 'rocket']] },
});
Object.assign(FIXV, {
  duck: [['The duck can swim again.', '鸭子又能游泳了。', { swim: '游泳' }], ['It is a big yellow duck.', '这是一只大黄鸭。', {}], ['Let’s go to the water.', '我们去水边吧。', {}]],
  racer: [['The wheel is loose.', '轮子松了。', { loose: '松的' }], ['I want to win the race.', '我想赢得比赛。', { race: '比赛', win: '赢' }], ['My car is very fast.', '我的车很快。', { fast: '快' }]],
  dino: [['Let’s take a rest.', '我们休息一下吧。', { rest: '休息' }], ['Good dinosaur!', '小恐龙真乖！', {}], ['Are you ready to run?', '你准备好跑了吗？', { ready: '准备好' }]],
  rocket: [['Can we fly to the moon?', '我们能飞去月亮吗？', { moon: '月亮' }], ['The fire is hot.', '火很热。', { fire: '火', hot: '热' }], ['I can see the stars.', '我能看见星星。', {}]],
});
Object.assign(RIDES, {
  v_duck: { t: '读对了，大黄鸭就出发', l: [['Swim, little duck!', '游吧，小鸭子！', { swim: '游泳' }], ['Can the duck go fast?', '鸭子能跑得快吗？', { fast: '快' }], ['The water is nice today.', '今天的水真舒服。', {}]] },
  v_racer: { t: '读对了，赛车就开动', l: [['Three, two, one, go!', '三，二，一，出发！', {}], ['I am the fastest driver.', '我是最快的车手。', { fastest: '最快的', driver: '车手' }], ['Hold on, please!', '请抓紧！', { hold: '抓', on: '紧' }]] },
  v_dino: { t: '读对了，小恐龙就跑起来', l: [['Run, dinosaur, run!', '跑吧，小恐龙，跑！', { run: '跑' }], ['Can I ride on your back?', '我能骑在你背上吗？', { back: '背' }], ['Let’s go this way.', '我们走这边。', {}]] },
  v_rocket: { t: '读对了，火箭就准备好了', l: [['Are you ready to fly?', '你准备好飞了吗？', { fly: '飞' }], ['Let’s go to space!', '我们去太空吧！', { space: '太空' }], ['We are going up!', '我们往上飞啦！', { going: '正在去' }]] },
});
export const RP = { duck: ['broken', 'hole', 'help', 'fix'], racer: ['wheel', 'fix', 'fast', 'push'], dino: ['hungry', 'tired', 'water', 'help'], rocket: ['hole', 'fix', 'broken', 'help'] };
// 宠物：[中文, 英文词, 价格, 说明, 模型]
export const PET = {
  chicken: ['大公鸡', 'chicken', 50, '走路一点一点头'], rabbit: ['小白兔', 'rabbit', 60, '蹦蹦跳跳跟着你'], frog: ['青蛙王子', 'frog', 70, '一跳一大步'], penguin: ['小企鹅', 'penguin', 100, '走路摇摇摆摆'], panda: ['熊猫宝宝', 'panda', 120, '嘴里叼着竹子'], capybara: ['水豚', 'capybara', 150, '头上顶着橘子，从不着急'], unipony: ['小独角兽', 'unicorn', 220, '彩虹尾巴'], dragon: ['小飞龙', 'dragon', 300, '一直在你身边飞'],
};
// 脚印：走路时身后留下的东西
export const TRAIL = { snow: ['雪花脚印', 'snow', 60], bubble: ['泡泡脚印', 'bubble', 70], star: ['星星脚印', 'star', 80], heart: ['爱心脚印', 'heart', 90], fire: ['火焰脚印', 'fire', 120], rainbow: ['彩虹脚印', 'rainbow', 150] };
// 动作：点一下自己的小人就做
export const EMO = { clap: ['拍拍手', 'clap', 40], spin: ['转圈圈', 'spin', 50], kick: ['踢一脚', 'kick', 60], dance: ['跳个舞', 'dance', 80], robot: ['机器人舞', 'robot', 100], fly: ['飞起来', 'fly', 120] };
// 单词：商城里新出现的词（听、拼、读、说句都有配音）
const w = (k, zh, tip, alt = [], s) => { if (!W[k]) W[k] = { zh, gear: 1, sh: 1, tip, alt }; if (s && !SENT[k]) SENT[k] = s; if (SENT[k]) voice.link(SENT[k][0], k); }, k = (x, zh, tip, alt) => w(x, zh, tip, alt, K[x] && [K[x][1], K[x][2]]);
w('firefighter', '消防员', '两个 f 都要咬唇', ['firefighters', 'fire fighter', 'fire fighters'], ['The firefighter is brave.', '消防员很勇敢。']);
w('dinosaur', '恐龙', '重音在最前面：DI-no-saur', ['dinosaurs', 'dino'], ['The dinosaur is very big.', '恐龙很大。']);
w('shark', '鲨鱼', '嘴张大，词尾 k 要出声', ['sharks', 'shock'], ['The shark has big teeth.', '鲨鱼有大牙齿。']);
w('fox', '狐狸', '开头咬唇，词尾读 ks', ['foxes', 'fax', 'focks'], ['The fox has a long tail.', '狐狸有长尾巴。']);
w('capybara', '水豚', '重音在 ba：ca-py-BA-ra', ['capybaras', 'capy bara', 'cappy bara'], ['The capybara is never angry.', '水豚从来不生气。']);
w('princess', '公主', '开头 pr 连着读', ['princesses', 'princes', 'prince'], ['The princess can ride a horse.', '公主会骑马。']);
w('knight', '骑士', '开头的 k 不读，和 night 一样', ['knights', 'night', 'nights'], ['The knight helps his friends.', '骑士帮助朋友。']);
w('superhero', '超级英雄', '重音在最前面：SU-per-he-ro', ['superheroes', 'super hero', 'super heroes'], ['I want to be a superhero.', '我想当超级英雄。']);
k('football', '足球', '重音在前面：FOOT-ball', ['footballs', 'foot ball']); k('bee', '蜜蜂', '嘴咧开，拉长', ['bees', 'be', 'b']); k('robot', '机器人', '重音在前面：RO-bot', ['robots', 'robert']);
w('unicorn', '独角兽', '开头读 you', ['unicorns', 'uni corn'], ['The unicorn has one horn.', '独角兽有一只角。']);
w('snowman', '雪人', '重音在前面：SNOW-man', ['snowmen', 'snow man'], ['Let’s make a snowman.', '我们堆个雪人吧。']);
w('pirate', '海盗', '重音在前面：PI-rate', ['pirates', 'pilot'], ['The pirate has a ship.', '海盗有一艘船。']);
w('crown', '皇冠', '开头 cr 连着读，词尾 n 要收住', ['crowns', 'clown'], ['The king wears a crown.', '国王戴着皇冠。']);
w('headphones', '耳机', '重音在前面：HEAD-phones', ['headphone', 'head phones', 'head phone'], ['I like music on my headphones.', '我喜欢用耳机听音乐。']);
k('ear', '耳朵', '嘴先咧开，再往里收', ['ears', 'year', 'here']);
w('magic', '魔法', '重音在前面：MA-gic', ['magical'], ['I can do magic.', '我会变魔法。']);
w('wings', '翅膀', '嘴先收圆，词尾 ngz', ['wing', 'winks', 'rings'], ['The bird has two wings.', '小鸟有两只翅膀。']);
w('rocket', '火箭', '重音在前面：RO-cket', ['rockets', 'rock it', 'locket'], ['The rocket goes up.', '火箭飞上去了。']);
w('backpack', '书包、背包', '重音在前面：BACK-pack', ['backpacks', 'back pack'], ['My backpack is heavy.', '我的书包很重。']);
k('guitar', '吉他', '重音在后面：gui-TAR', ['guitars']); k('ice cream', '冰淇淋', '两个词连着读', ['ice creams', 'icecream', 'i scream']); k('umbrella', '雨伞', '重音在中间：um-BRE-lla', ['umbrellas', 'umbrela']); k('star', '星星', '嘴张大，舌头往后卷', ['stars', 'start']);
w('wand', '魔杖', '嘴先收圆，词尾 d 轻收', ['wands', 'wound', 'one', 'want'], ['She has a magic wand.', '她有一根魔杖。']);
w('rainbow', '彩虹', '重音在前面：RAIN-bow', ['rainbows', 'rain bow'], ['Look at the rainbow!', '看那道彩虹！']);
k('shirt', '衬衫', '嘴不要张大，舌头往后卷', ['shirts', 'short']); k('jacket', '夹克', '重音在前面：JA-cket', ['jackets', 'jack it']);
w('raincoat', '雨衣', '重音在前面：RAIN-coat', ['raincoats', 'rain coat'], ['It is raining. Wear your raincoat.', '下雨了，穿上雨衣。']);
w('uniform', '校服、制服', '开头读 you，重音在最前面', ['uniforms', 'you need form'], ['My uniform is blue and white.', '我的校服是蓝白色的。']);
w('race car', '赛车', '两个词连着读', ['race cars', 'racecar', 'racecars', 'racing car'], ['The race car is so fast.', '赛车真快。']);
k('chicken', '鸡', '重音在前面：CHI-cken', ['chickens', 'chick']); k('rabbit', '兔子', '重音在前面：RA-bbit', ['rabbits', 'rapid']); k('panda', '熊猫', '重音在前面：PAN-da', ['pandas']);
w('penguin', '企鹅', '重音在前面：PEN-guin', ['penguins'], ['The penguin walks on the ice.', '企鹅在冰上走。']);
w('dragon', '龙', '开头 dr 连着读', ['dragons', 'dragging'], ['The dragon can fly.', '龙会飞。']);
k('snow', '雪', '嘴先咧开再收圆', ['snows', 'no']); k('fire', '火', '开头咬唇', ['fires', 'far', 'fair']);
w('heart', '心', '嘴张大，词尾 t 要收住', ['hearts', 'hard', 'hot'], ['This heart is for you.', '这颗心送给你。']);
w('clap', '拍手', '开头 cl 连着读，词尾 p 闭嘴', ['claps', 'clapped', 'clop'], ['Clap your hands.', '拍拍手。']); w('spin', '转圈', '开头 sp 连着读', ['spins', 'spinning', 'spend'], ['Can you spin around?', '你能转个圈吗？']);
k('kick', '踢', '短促，词尾 k 要出声', ['kicks', 'kicked', 'cake']); k('dance', '跳舞', '嘴张大，词尾读 s', ['dances', 'dancing', 'dense']); k('fly', '飞', '开头咬唇，再读 l', ['flies', 'flying', 'fry']);
for (const [a, b] of Object.entries({ firefighter: '消防员', brave: '勇敢', teeth: '牙齿', never: '从不', angry: '生气', friends: '朋友', king: '国王', wears: '戴着', horn: '角', ship: '大船', hands: '手', around: '一圈', race: '比赛', walks: '走路', goes: '去', wear: '穿', raining: '正在下雨', tape: '胶带', hole: '洞', space: '太空', drink: '喝', rest: '休息', swim: '游泳', fastest: '最快的', driver: '车手' })) GL[a] ??= b;
export const WORDS = Object.keys(W).filter(x => W[x].sh), NEWW = WORDS.filter(x => !K[x]), LINES = [...NEWW, ...NEWW.map(x => SENT[x][0]), ...['duck', 'racer', 'dino', 'rocket'].flatMap(id => [...VEH[id].fix, ...FIXV[id], ...RIDES['v_' + id].l].map(f => f[0]))];
for (const x of WORDS) voice.plain(x); for (const x of LINES) V[x] = 'shop'; // 配音都在 v/shop.js 这一包
