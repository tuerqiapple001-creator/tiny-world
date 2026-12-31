// 茶几小镇的内容：单词、任务、台词，并进 dend.js 里（data.js、zone_data.js 先读这个文件）。at = [x, -z, 高, 半径]
import * as DD from './dend.js'; import { GLT as RG } from './roomsd.js';
const N = 'toytown', at = (u, v, h, r = 4) => [600 + u, 85 + v, h, r];
// 小镇里才有的新词
DD.ZW[N] = {
  bus: { zh: '公交车', at: at(-15.6, -13.2, 3, 4), s: 8, tip: '短短的 u，词尾 s 送气', alt: ['buses', 'boss', 'buzz'], say: ['I take the bus.', '我坐公交车。'] },
  taxi: { zh: '出租车', at: at(33, -19.6, 2.5, 4), s: 7, tip: '重音在前面：TAX-i', alt: ['taxis', 'taxes', 'tax'], say: ['I need a taxi, please.', '我需要一辆出租车。'] },
  robot: { zh: '机器人', at: at(2.6, -8.3, 3, 3), s: 5, tip: '重音在前面：RO-bot', alt: ['robots', 'row but'], say: ['The robot can dance.', '机器人会跳舞。'] },
  rabbit: { zh: '兔子', at: at(34.4, 2, 3.4, 3), s: 5, tip: '开头 r 要卷舌，重音在前', alt: ['rabbits', 'rabit', 'rapid'], say: ['The rabbit is my friend.', '兔子是我的朋友。'] },
  doll: { zh: '玩偶', at: at(8.4, 9.2, 2.2, 3), s: 4, tip: '嘴巴张大，词尾 ll 舌尖顶上去', alt: ['dolls', 'dull', 'dot'], say: ['The doll is waving at me.', '玩偶在向我挥手。'] },
  shop: { zh: '商店', at: at(12.6, 16, 4, 6), s: 14, tip: '开头 sh 噘嘴，词尾 p 闭嘴', alt: ['shops', 'chop', 'ship'], say: ['The shop is open now.', '商店现在开门了。'] },
  menu: { zh: '菜单', at: at(-2.2, 12.6, 3, 3), s: 5, tip: '重音在前面：MEN-u', alt: ['menus', 'many', 'men you'], say: ['Can I see the menu, please?', '可以给我看看菜单吗？'] },
  hotel: { zh: '旅馆', at: at(0, 12, 13, 3), s: 18, tip: '重音在后面：ho-TEL', alt: ['hotels', 'hot tell'], say: ['The hotel is upstairs.', '旅馆在楼上。'] }
};
// 点餐时教的词：没有固定位置，跟着对话学
export const MORE = {
  tea: { zh: '茶', tip: '读字母 T 的音', alt: ['teas', 't', 'tee'], say: ['A cup of tea, please.', '请给我一杯茶。'] },
  chicken: { zh: '鸡肉', tip: '重音在前面：CHICK-en', alt: ['chickens', 'chick in', 'kitchen'], say: ['I like chicken.', '我喜欢吃鸡肉。'] },
  spicy: { zh: '辣的', tip: '重音在前面：SPI-cy', alt: ['spicey', 'spice'], say: ['It is too spicy.', '太辣了。'] },
  bill: { zh: '账单', tip: '短短的 i，词尾 ll 舌尖顶上去', alt: ['bills', 'bell', 'beer'], say: ['Can I have the bill, please?', '可以给我账单吗？'] }
};
DD.ALSO[N] = { coffee: at(-13.4, 15, 5, 5), clock: at(-16, 32, 25, 5), train: at(-6, 2.7, 3, 4), light: at(-27, -5.2, 6, 3), duck: at(23.4, -7, 2.4, 3.4), table: at(26, 14, 6, 3), cup: at(-20.4, 9.6, 3, 2.6), apple: at(8.2, 15.4, 2.8, 2.4), orange: at(10.9, 15.4, 2.8, 1.6), milk: at(13.4, 15.4, 4, 1.6), book: at(-48, 14.6, 5, 5), pencil: at(-31, -37, 1, 4), button: at(20.5, -33.5, .5, 3), doctor: at(40, 6.4, 5, 4), block: at(6, 14.4, 22, 4) };
DD.LIVE[N] = []; DD.DOOR[N] = { start: [600, -52], face: Math.PI }; DD.NAME[N] = ['Toy Town', '玩具小镇'];
Object.assign(DD.WHO, { cafe: ['团团', 'tuantuan'], driver: ['司机', 'tiedan'], keeper: ['店员', 'xingyu'], robo: ['机器人', 'gulu'], cab: ['出租车司机', 'alie'] });
DD.TASK[N] = [['coffee', '说出 coffee，叫醒早餐店'], ['diner', '走进早餐店，坐下来吃顿饭'], ['bus', '叫醒公交车，上车去诊所'], ['shop', '叫醒商店，买三样东西'], ['train', '叫醒小火车，绕小镇一圈']];
Object.assign(DD.TALK, {
  e_toytown: [['p', 'Let us visit the toy town!', '我们去玩具小镇看看吧！']], l_toytown: [['p', 'See you later, everyone!', '大家回头见！']],
  open0: [['cafe', 'Thank you! I was asleep for so long.', '谢谢你！我睡了好久。'], ['p', 'Good morning! Are you open now?', '早上好！你们现在开门了吗？'], ['cafe', 'Yes, we are open. Come in!', '开门了，请进！']],
  shop0: [['keeper', 'Hello! Can I help you?', '你好！需要帮忙吗？']], shop1: [['p', 'That is all, thank you.', '就这些，谢谢。'], ['keeper', 'Have a good day!', '祝你愉快！']],
  train0: [['p', 'Is this seat free?', '这个座位有人吗？'], ['robo', 'It is free. All aboard!', '没有人，上车吧！']], train1: [['robo', 'We are back. Mind the step!', '我们回来了，下车小心！'], ['p', 'That was a lovely ride!', '这一路真开心！']]
});
// 第一次说名字把它叫醒：key 是单词，meshes 是一起醒过来的模型
export const WAKE = {
  coffee: { m: ['cafe', 'cafeback', 'coffee', 'cake', 'bread', 'cup', 'menu', 'seat', 'awning1', 'sign1'], zh: '早餐店', c: [-13.4, 5, 16], foot: [-13.6, 13.4], z: 8.6 },
  shop: { m: ['shop', 'apple', 'orange', 'pear', 'carrot', 'milk', 'goods', 'register', 'drawer', 'awning2', 'sign2', 'peg_shop'], zh: '小商店', c: [12.6, 5, 16], foot: [15.6, 12.8], z: 8.6 },
  bus: { m: ['bus', 'busstop', 'peg_wait'], zh: '公交车', c: [-15.6, 3, -13.2], foot: [-14, -9], z: 8 },
  train: { m: ['loco', 'wagon1', 'wagon2'], zh: '小火车', c: [-6, 3, 2.6], foot: [-6, -1.2], z: 6.4 },
  taxi: { m: ['taxi'], zh: '出租车', c: [33, 3, -19.6], foot: [31, -15.4], z: 6 },
  robot: { m: ['robot'], zh: '机器人', c: [2.6, 3, -8.3], foot: [2.6, -11.6], z: 6.8 },
  rabbit: { m: ['rabbit'], zh: '小兔子', c: [34.4, 3.4, 2], foot: [34, -1.4], z: 7.4 },
  duck: { m: ['duck'], zh: '小鸭子', c: [23.4, 2.4, -7], foot: [23, -11], z: 5.6 },
  light: { m: ['light'], zh: '红绿灯', c: [-27, 6, -5.2], foot: [-26.6, -8.2], z: 9.4 },
  doll: { m: ['peg_a', 'peg_b', 'peg_c'], zh: '木头小人', c: [8.4, 2, 9.2], foot: [8.4, 6], z: 5.2 },
  clock: { m: ['clock'], zh: '大闹钟', c: [-16, 26, 32], foot: [-15.6, 25.6], z: 35, up: 1 }
};
export const SAY = { pay: ['Here you are.', '给你。'], again: ['Can you say that again, please?', '可以再说一遍吗？'] };
export const CAFE = ['Sorry, one more time, please?'];
// 买东西
export const BUY = [['apple', 'Can I have an apple, please?', '请给我一个苹果。', 1], ['milk', 'Can I have some milk, please?', '请给我一些牛奶。', 3], ['orange', 'Can I have two oranges, please?', '请给我两个橙子。', 4]];
export const MANY = ['How much is it?', '多少钱？'], COST = { 1: ['It’s one dollar.', '一块钱。'], 3: ['It’s three dollars.', '三块钱。'], 4: ['It’s four dollars.', '四块钱。'] };
Object.assign(DD.CMD, { gocafe: ['To the coffee shop, please.', '请去咖啡店。', 'coffee'], goshop: ['To the toy shop, please.', '请去玩具商店。', 'toy shop'], goclinic: ['To the clinic, please.', '请去诊所。', 'clinic'], gohome: ['Take me home, please.', '请送我回家。', 'home'],
  rdance: ['Can you dance?', '你会跳舞吗？', 'dance'], rjump: ['Can you jump?', '你会跳吗？', 'jump'], rhello: ['Nice to meet you.', '很高兴认识你。', 'nice'], lgo: ['The light is green. Go!', '绿灯，走！', 'go'], lstop: ['The light is red. Stop!', '红灯，停！', 'stop'] });
export const PLAY_ = DD.PLAY[N] = { robot: ['Talk', '和机器人玩'], rabbit: ['Say hi', '和兔子打招呼', 'What a beautiful day!', '今天天气真好！'], duck: ['Ride', '骑小鸭子', 'Can I have a ride, please?', '可以带我兜一圈吗？'], light: ['Say', '指挥红绿灯'], doll: ['Say hi', '和木头小人打招呼', 'Hi! How are you today?', '嗨！你今天好吗？'], clock: ['Ring', '让闹钟响', 'What time is it?', '现在几点了？'], taxi: ['Get in', '坐出租车'],
  book: ['Climb', '从书堆爬上茶几', 'I want to go upstairs.', '我想上楼去。'], button: ['Step on it', '踩一下纽扣', 'I found a shiny button!', '我找到一颗亮亮的纽扣！'], hotel: ['Ask', '问问有没有房间', 'Do you have a room for tonight?', '今晚还有房间吗？'], doctor: ['Ask', '说说哪里不舒服', 'I have a headache.', '我头疼。'] };
export const HOTEL = ['Sorry, the hotel opens soon.', '抱歉，旅馆很快就开门。'], CLINIC = ['Sorry, the doctor is out today.', '抱歉，医生今天不在。'], DOLLS = ['I’m fine, thank you!', '我很好，谢谢！'], RABBIT = ['Yes! Let us play outside.', '是啊！我们去外面玩吧。'], ROBO = ['Nice to meet you, too!', '我也很高兴认识你！'];
DD.SPOT[N] = [['gate0', 'Way home', '纸板门，回客厅'], ['coffee', 'Cafe', '早餐店'], ['shop', 'Shop', '小商店'], ['menu', 'Menu', '菜单'], ['bus', 'Bus', '公交车'], ['taxi', 'Taxi', '出租车'], ['train', 'Train', '小火车'], ['light', 'Traffic light', '红绿灯'], ['robot', 'Robot', '机器人'], ['duck', 'Duck', '小鸭子'], ['rabbit', 'Rabbit', '兔子'], ['doctor', 'Clinic', '诊所'], ['clock', 'Clock', '桌面上的闹钟'], ['book', 'Books', '书堆，能爬上茶几']];
DD.SHOUT.push(['Good morning!', '早上好！'], ['Wake up!', '醒醒！'], ['All aboard!', '上车啦！'], ['We are open!', '开门啦！']);
export const YELL = ['Awake!', 'Open!', 'Coffee!', 'Honk!', 'Choo choo!', 'Quack!', 'Dance!', 'Jump!', 'Yummy!', 'Go!', 'Stop!', 'Ding dong!', 'Toy Town'];
// 进镇展示的旁白
export const INTRO = ['Toy Town', 'The toys were always busy here.', 'One night, King Hush came.', 'He took all the names away.', 'No name, no life.', 'Say its name.', 'Spell the word.', 'It is awake!', 'Now it is your turn!'];
// 台词里别的小词：点一下看中文
export const GLT = { waving: '挥手', upstairs: '楼上', visit: '参观、来访', asleep: '睡着', clinic: '诊所', aboard: '上车', lovely: '愉快的', "i'd": '我想', "that's": '那是', order: '点餐', eating: '吃', else: '别的', sold: '卖', enjoy: '好好享用', dollars: '元', dollar: '元', total: '总共', ordered: '点了餐', oranges: '橙子', street: '街', headache: '头疼', opens: '开门', outside: '外面', wake: '醒', awake: '醒着', quack: '嘎嘎', yummy: '好吃', honk: '嘀嘀' }; Object.assign(GLT, { ...RG, ...GLT });
