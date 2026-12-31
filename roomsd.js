// 走进去的两个真实场景：早餐店里面（diner）和公交车里面（citybus）。单词、问答、台词都在这里，玩法在 rooms.js
import * as DD from './dend.js';
const at = (u, v, h, r = 2) => [600 + u, 85 + v, h, r];
DD.ZW.diner = {
  chair: { zh: '椅子', at: at(3.1, -5.2, .7, 1.1), s: 2, tip: '开头 ch 像“吃”，后面 air', alt: ['chairs', 'share', 'cheer'], say: ['Can I use this chair?', '我可以用这把椅子吗？'] },
  counter: { zh: '柜台', at: at(5.8, 3.4, .9, 1.8), s: 6, tip: '重音在前面：COUN-ter', alt: ['counters', 'count her'], say: ['Please pay at the counter.', '请到柜台付钱。'] },
  waiter: { zh: '服务员', at: at(-2.9, -6.6, 1.4, 1.3), s: 2, tip: '重音在前面：WAI-ter', alt: ['waiters', 'water', 'wait her'], say: ['The waiter is very kind.', '服务员很亲切。'] },
  kitchen: { zh: '厨房', at: at(6, 7.6, 1.6, 2.4), s: 7, tip: '重音在前面：KIT-chen', alt: ['kitchens', 'chicken'], say: ['The food comes from the kitchen.', '饭菜从厨房端出来。'] },
  restroom: { zh: '洗手间', at: at(-7.2, 8.7, 1.8, 1.6), s: 4, tip: '重音在前面：REST-room', alt: ['restrooms', 'rest room', 'wrestling'], say: ['Where is the restroom, please?', '请问洗手间在哪里？'] }
};
DD.ZW.citybus = {
  driver: { zh: '司机', at: at(-1.75, 7.9, 1.6, 1.8), s: 3, tip: '开头 dr 连在一起，像“拽”', alt: ['drivers', 'dry her'], say: ['Thank you, driver!', '谢谢你，司机！'] },
  seat: { zh: '座位', at: at(1.5, -2.9, 1.2, 1), s: 2, tip: '长长的 ee，词尾 t 轻轻的', alt: ['seats', 'sit', 'sheet', 'see it'], say: ['Is this seat free?', '这个座位有人吗？'] },
  ticket: { zh: '车票', at: at(.15, 8.3, 1.5, 1), s: 2, tip: '重音在前面：TICK-et', alt: ['tickets', 'take it', 'tick it'], say: ['One ticket, please.', '请给我一张票。'] },
  stop: { zh: '车站、停下', at: at(.92, 2.75, 2.1, .9), s: 1.4, tip: '短短的 o，词尾 p 闭嘴', alt: ['stops', 'stopped', 'shop'], say: ['This is my stop.', '我到站了。'] }
};
DD.ALSO.diner = { menu: at(5.6, 5.1, 3.8, 1.6), coffee: at(2.2, 4.1, 1.8, 1.3), cake: at(9.35, 4.1, 1.8, 1.1), bread: at(6.65, 3.95, 1.4, .9), table: at(-2.6, 1.8, 1, 1.4), sofa: at(-9.4, .4, .9, 1.6), door: at(-5.4, -9, 1.8, 1.2), plant: at(-10.2, 8, 1.4, 1.4), window: at(0, -9, 2.4, 1.4), clock: at(-3.2, 8.8, 3.4, 1.4) };
DD.ALSO.citybus = { bus: at(0, 0, 2, 0), door: at(3, -.5, 1.8, .9), window: at(-3, .4, 2.4, .6) };
for (const n of ['diner', 'citybus']) { DD.LIVE[n] = []; DD.PLAY[n] = {}; }
DD.DOOR.diner = { start: [594.8, -79.6], face: Math.PI }; DD.DOOR.citybus = { start: [600.5, -91], face: 0 };
DD.NAME.diner = ['The Cafe', '早餐店里面']; DD.NAME.citybus = ['On the bus', '公交车上'];
DD.TASK.diner = [['learn', '进店坐下，学着点一顿饭'], ['prac', '看着中文，自己点一顿'], ['togo', '去柜台买一杯带走的咖啡'], ['chat', '跟旁边的客人聊聊天'], ['vary', '他换个问法，你也听得懂'], ['order', '没有字幕，真的吃一顿']];
DD.TASK.citybus = [['ride', '买票、找座位，坐到诊所'], ['chat', '跟旁边的乘客聊聊天'], ['listen', '没有字幕，自己听报站下车']];
Object.assign(DD.WHO, { waiter: ['团团', 'tuantuan'], barista: ['星语', 'xingyu'], guest: ['舟舟', 'zhouzhou'], rider: ['豆丁', 'douding'], lady: ['毛线', 'maoxian'] });
DD.SPOT.diner = [['gate0', 'Way out', '店门，回小镇'], ['waiter', 'Waiter', '服务员'], ['menu', 'Menu', '菜单'], ['counter', 'Counter', '柜台'], ['coffee', 'Coffee', '咖啡机'], ['sofa', 'Sofa', '沙发座'], ['window', 'Window', '靠窗的桌子'], ['restroom', 'Restroom', '洗手间']];
DD.SPOT.citybus = [['gate0', 'Get off', '前门，下车'], ['driver', 'Driver', '司机'], ['ticket', 'Ticket', '付车费的机器'], ['stop', 'Stop button', '下车按钮'], ['seat', 'Seat', '座位']];
// 他问的话：同一个意思有好几种说法。ok 是能接受的意思，eg 是示范回答
export const ASK = {
  greet: { zh: '早上好！几位？', l: ['Good morning! How many people?', 'Hello! A table for how many?', 'Welcome! How many of you today?'], ok: ['one'], eg: ['one'] },
  table: { zh: '坐这张靠窗的桌子，可以吗？', l: ['Is this table OK?', 'Would you like to sit by the window?', 'How about this table?'], ok: ['yes'], eg: ['yes'] },
  drink: { zh: '要喝点什么？', l: ['Anything to drink?', 'Would you like something to drink?', 'And what would you like to drink?'], ok: ['water', 'tea', 'coffee', 'none'], eg: ['water', 'tea'] },
  what: { zh: '你要点什么？', l: ['Are you ready to order?', 'What can I get for you?', 'What would you like to eat?'], ok: ['noodles', 'chicken', 'cake', 'bread'], eg: ['noodles', 'chicken'] },
  spicy: { zh: '要不要辣？', l: ['Is spicy OK?', 'Do you want it spicy?'], ok: ['mild', 'hot'], eg: ['mild'] },
  size: { zh: '大份还是小份？', l: ['Big or small?', 'What size would you like?'], ok: ['big', 'small'], eg: ['big', 'small'] },
  more: { zh: '还要别的吗？', l: ['Anything else?', 'Is that everything?'], ok: ['all'], eg: ['all'] },
  out: { zh: '面条卖完了，换一样好吗？', l: ['Sorry, the noodles are sold out.', 'Sorry, we have no more noodles today.'], ok: ['chicken', 'cake', 'bread', 'ok'], eg: ['ok'] },
  how: { zh: '味道怎么样？', l: ['How is everything?', 'How is your food?', 'Is everything OK?'], ok: ['good'], eg: ['good'] },
  card: { zh: '付现金还是刷卡？', l: ['Cash or card?', 'How would you like to pay?', 'Are you paying by card or cash?'], ok: ['card', 'cash'], eg: ['card', 'cash'] },
  place: { zh: '在这里喝，还是带走？', l: ['For here or to go?', 'Is that for here or to go?'], ok: ['go', 'here'], eg: ['go'] },
  iced: { zh: '热的还是冰的？', l: ['Hot or iced?', 'Would you like it hot or iced?'], ok: ['iced', 'warm'], eg: ['iced', 'warm'] },
  cup3: { zh: '一共三块钱。', l: ['That is three dollars, please.', 'It is three dollars.'], ok: ['pay'], eg: ['pay'] },
  name: { zh: '你叫什么名字？', l: ['What is your name?', 'Can I have your name, please?'], ok: ['any'], eg: ['name'] },
  hello: { zh: '你好！要点什么？', l: ['Hi! What can I get for you?', 'Hello! What would you like?'], ok: ['coffee', 'tea'], eg: ['acoffee'] },
  // 公交车
  where: { zh: '早上好！你要去哪里？', l: ['Good morning! Where are you going?', 'Hello! Where to?'], ok: ['clinic', 'market', 'cinema'], eg: ['clinic'] },
  fare: { zh: '车费两块钱。', l: ['That is two dollars, please.', 'It is two dollars.'], ok: ['pay'], eg: ['pay'] },
  does: { zh: '请问，这辆车去电影院吗？', l: ['Excuse me, does this bus go to the cinema?', 'Excuse me, is this the right bus for the cinema?'], ok: ['yes'], eg: ['itdoes'] }
};
// 你说的话
export const SAY = {
  one: ['Just one, please.', '就我一位。'], yes: ['Yes, thank you.', '好的，谢谢。'], water: ['Can I have some water, please?', '可以给我一些水吗？'], tea: ['Can I have some tea, please?', '可以给我一些茶吗？'], noodles: ['I’d like the noodles, please.', '我想要一份面条。'], chicken: ['I’d like the chicken, please.', '我想要一份鸡肉。'],
  mild: ['Not spicy, please.', '不要辣的。'], big: ['A big one, please.', '要大份的。'], small: ['A small one, please.', '要小份的。'], all: ['That’s all, thank you.', '就这些，谢谢。'], ok: ['That’s OK. I’d like the chicken.', '没关系，那我要鸡肉。'], good: ['It is very good, thank you.', '很好吃，谢谢。'], more: ['Excuse me, can I have some more water, please?', '不好意思，可以再给我一些水吗？'],
  bill: ['Can I have the bill, please?', '可以给我账单吗？'], card: ['By card, please.', '刷卡，谢谢。'], cash: ['I will pay in cash.', '我付现金。'], bye: ['You too! Bye!', '你也是！再见！'], wrongn: ['Excuse me, I ordered the noodles.', '不好意思，我点的是面条。'], wrongc: ['Excuse me, I ordered the chicken.', '不好意思，我点的是鸡肉。'],
  acoffee: ['Can I have a coffee, please?', '请给我一杯咖啡。'], iced: ['Iced, please.', '要冰的。'], warm: ['Hot, please.', '要热的。'], go: ['To go, please.', '带走，谢谢。'], name: ['My name is Sam.', '我叫 Sam。'], pay: ['Here you are.', '给你。'], thanks: ['Thank you! Have a nice day!', '谢谢！祝你愉快！'],
  clinic: ['To the clinic, please.', '去诊所，谢谢。'], market: ['To the market, please.', '去超市，谢谢。'], cinema: ['To the cinema, please.', '去电影院，谢谢。'], free: ['Excuse me, is anyone sitting here?', '不好意思，这里有人坐吗？'], give: ['Would you like to sit down?', '您要坐下来吗？'], many: ['How many stops to the clinic?', '到诊所还有几站？'], off: ['I am getting off here.', '我在这里下车。'], itdoes: ['Yes, it does.', '是的，去的。']
};
// 他说、不用回答的话
export const TELL = {
  way: ['This way, please.', '这边请。'], menu: ['Here is the menu. Take your time.', '给你菜单，慢慢看。'], drink: ['Here you are.', '给你。'], mild: ['OK, not spicy.', '好的，不放辣。'], wait: ['Of course. One moment, please.', '没问题，请稍等。'], enjoy: ['Here you go. Enjoy!', '菜来了，请慢用！'], sorry: ['Oh, I am so sorry! Here is yours.', '哎呀，真对不起！这份才是你的。'], bill: ['Here is your bill. It is eight dollars.', '这是账单，一共八块钱。'], bye: ['Thank you! Have a nice day!', '谢谢！祝你愉快！'], sure: ['Sure!', '好的！'], good: ['Good choice!', '选得好！'], ready: ['Your coffee is ready!', '你的咖啡好了！'],
  sit: ['Thank you. Please take a seat.', '谢谢，请找个座位坐下。'], ahead: ['No, please sit down.', '没有人，请坐。'], kind: ['Thank you! That is so kind of you.', '谢谢你！你真好。'], next: ['It is the next stop.', '下一站就是。'], step: ['Here we are. Mind the step!', '到了，下车小心！'], you: ['You too! Bye!', '你也是！再见！'], thx: ['Great, thank you!', '太好了，谢谢！']
};
// 聊天：[谁说, 英, 中, 能接受的意思]，自己说的那句接在后面
export const CHAT = {
  diner: [['me', 'Hi! Is anyone sitting here?', '嗨！这里有人坐吗？'], ['No, please sit down.', '没有人，请坐。'], ['Is this your first time here?', '你是第一次来吗？', 'yn', 'Yes, it is my first time.', '是的，我第一次来。'], ['What do you like to eat?', '你喜欢吃什么？', 'like', 'I like noodles.', '我喜欢吃面条。'], ['me', 'What about you? What do you like?', '你呢？你喜欢什么？'], ['I like the cake. It is so good!', '我喜欢蛋糕，太好吃了！'], ['The weather is nice today, right?', '今天天气真好，对吧？', 'yn', 'Yes, it is a beautiful day.', '是啊，今天天气很好。'], ['me', 'I have to go now. Nice talking to you!', '我得走了，跟你聊天很开心！'], ['Nice talking to you, too!', '我也很开心！']],
  citybus: [['me', 'Hi! Is this seat free?', '嗨！这个座位有人吗？'], ['Yes, it is free.', '没人，坐吧。'], ['Do you take this bus every day?', '你每天都坐这辆车吗？', 'yn', 'No, this is my first time.', '不是，我第一次坐。'], ['Where are you from?', '你是哪里人？', 'from', 'I am from China.', '我来自中国。'], ['me', 'What do you do?', '你是做什么的？'], ['I am a student. How about you?', '我是学生，你呢？', 'am', 'I am a student, too.', '我也是学生。'], ['Do you like this town?', '你喜欢这个小镇吗？', 'yn', 'Yes, I like it a lot.', '是的，我很喜欢。'], ['me', 'It was nice to meet you!', '很高兴认识你！'], ['Nice to meet you, too!', '我也很高兴认识你！']]
};
// 报站：名字、贴着哪家店停、站名牌
export const STOPS = { market: ['Next stop, the market.', '下一站，超市。', 'Market'], clinic: ['Next stop, the clinic.', '下一站，诊所。', 'Clinic'], cinema: ['Next stop, the cinema.', '下一站，电影院。', 'Cinema'] };
export const HERE = ['Welcome! Please come in.', 'Hello! Welcome back!'];
export const GLT = { waiter: '服务员', cash: '现金', card: '卡', iced: '加冰的', stops: '车站', cinema: '电影院', market: '超市', clinic: '诊所', getting: '（正在）', step: '台阶', mind: '小心', ahead: '往前', weather: '天气', sitting: '坐着', anyone: '有人', talking: '聊天', moment: '一会儿', course: '当然', bill: '账单', ordered: '点了', everything: '每样东西', paying: '付钱', people: '人', welcome: '欢迎', ready: '好了', student: '学生', dollars: '元' };
