import { MORE, GLT } from './ttownd.js'; import { ZW as DZ } from './dend.js';
// 课程内容。所有英文都带中文；对话里的新词先教再用。坐标是台面坐标：x 向右，y 向窗户，1 单位约 2 厘米。
import { W2, SENT2, GL2 } from './chat.js';
export const cap = w => w[0].toUpperCase() + w.slice(1);
// at: [x, y, 高, 走近多远算碰到]；pic: 小图取景 [中心高, 大小]
export const W = {
  apple: { zh: '苹果', at: [1.7, 9, 1.6, 2.5], s: 1.7, tip: '开头嘴巴张大', alt: ['apples'] },
  water: { zh: '水', at: [1.4, 1.9, .2, 1.9], s: 2.4, tip: '重音在前面：WA-ter', alt: ['waters'] },
  glass: { zh: '玻璃杯', at: [3.55, 5.9, 3, 2.7], s: 3.3, tip: '开头 gl 连在一起，词尾 s 别丢', alt: ['glasses', 'glas'] },
  berry: { zh: '蓝莓、莓果', at: [-4.1, 3.7, .5, 1.5], s: 1, tip: '开头 b 双唇爆开，r 要卷舌', alt: ['berries', 'bury', 'barry', 'bery'] },
  bread: { zh: '面包', t: [-11.5, 8.2, 2.4], at: [-8.6, 7.2, 3.2, 3], s: 4, tip: '词尾 d 要轻轻收住，别漏掉', alt: ['bred', 'red', 'brad'] },
  cheese: { zh: '奶酪', at: [-21.5, 7.6, 1.6, 5.3], s: 3, tip: 'ee 拉长，词尾是 z 的音', alt: ['cheeses', 'chees'] },
  egg: { zh: '鸡蛋', at: [-1.3, 14.4, 1.2, 2.9], s: 2.2, tip: '嘴巴张开一点，词尾 g 轻轻收', alt: ['eggs', 'ag', 'eg'] },
  milk: { zh: '牛奶', at: [3.6, 17.2, 4.4, 3], s: 5.4, tip: '词尾 k 要出声，别说成“miu”', alt: ['milks', 'melk'] },
  cup: { zh: '杯子', at: [6.6, 15.6, 2.4, 3.7], s: 3.2, tip: '嘴巴微张，短，词尾 p 闭嘴', alt: ['cups', 'cop'] },
  flower: { zh: '花', at: [-4.4, 21.3, 7.2, 3.3], s: 3.4, tip: '开头 fl：上牙碰下嘴唇再翘舌尖', alt: ['flour', 'flowers'] },
  book: { zh: '书', at: [-22.5, 18.2, 1, 5.7], s: 5, tip: '短短的 oo，词尾 k 要出声', alt: ['books', 'buck'] },
  banana: { zh: '香蕉', at: [8.6, 5.9, 2, 2.6], s: 4, tip: '重音在中间：ba-NA-na', alt: ['bananas'] },
  sugar: { zh: '糖', at: [16.4, 5.5, 1.8, 2.1], s: 3, tip: '开头是 sh 的音，不是 s', alt: ['sugars', 'shugar'] },
  bowl: { zh: '碗', at: [13.4, 11.6, 1.8, 5], s: 4.4, tip: '嘴巴从大收圆，词尾舌尖顶住', alt: ['bowls', 'bold', 'bole'] },
  orange: { zh: '橙子', tip: '重音在前面：OR-ange', at: [13.2, 12.8, 3.2, 0], s: 2.8, alt: ['oranges'], talk: 1 },
  towel: { zh: '毛巾', at: [24.2, 1.2, .4, 2.4], s: 4.6, tip: '先张大嘴再收，词尾舌尖顶住', alt: ['towels', 'tower'] },
  spoon: { zh: '勺子', at: [29.6, 1.4, .5, 1.9], s: 4, tip: 'oo 拉长，sp 里的 p 不送气', alt: ['spoons'] },
  cookie: { zh: '饼干', at: [27.4, 11.6, 1.6, 5.4], s: 3.3, tip: '重音在前面：COO-kie', alt: ['cookies', 'cooky'] },
  lemon: { zh: '柠檬', at: [32.8, 7.6, 1.3, 3.3], s: 3, tip: '重音在前面：LE-mon', alt: ['lemons'] },
  sponge: { zh: '海绵', at: [33.4, 12.9, .9, 3.7], s: 3.3, tip: '词尾像“局”的开头，短', alt: ['sponges', 'spunge'] },
  honey: { zh: '蜂蜜', at: [33.4, 17.6, 3.2, 3.3], s: 4.2, tip: '重音在前面：HO-ney', alt: ['honeys', 'hunny'] },
  soap: { zh: '肥皂、洗手液', at: [37, 20.6, 3.6, 2.6], s: 5, tip: '嘴巴从大收圆，词尾 p 闭嘴', alt: ['soaps', 'sope'] },
  nut: { zh: '坚果', at: [39.2, .4, 1, 1.9], s: 1.8, tip: '嘴巴微张，短，词尾 t 收住', alt: ['nuts', 'not'] },
  sink: { zh: '水槽', t: [51, 2.4, 1.7], at: [48.5, 9, -.5, 1], s: 10, tip: '词尾 nk 从鼻子出来再送 k', alt: ['sinks', 'sync', 'think'] },
  slide: { zh: '滑梯、滑', at: [9.6, 6.6, 2.6, 0], s: 4.4, act: 1, tip: '开头 sl 连在一起，词尾 d 收住', alt: ['slides', 'slighed', 'light'] },
  jump: { zh: '跳', at: [33.4, 12.9, 1.2, 0], s: 3.3, act: 1, tip: '嘴巴微张，词尾 p 闭嘴', alt: ['jumps', 'jumped'] },
  boat: { zh: '小船', at: [47, 3.4, .4, 0], s: 2.6, act: 1, tip: '嘴巴从大收圆，词尾 t 收住', alt: ['boats', 'bought', 'both'] },
  plate: { zh: '盘子', at: [-21.5, 7.6, .5, 0], s: 4.4, talk: 1, tip: 'pl 连在一起，词尾 t 收住', alt: ['plates', 'played'] },
  coffee: { zh: '咖啡', at: [7, 15.6, 4.2, 0], s: 2.6, talk: 1, tip: '中间是 f，上牙碰下嘴唇', alt: ['coffees', 'coffey'] },
  hat: { zh: '帽子', npc: 'niangao', tip: '嘴巴张大，词尾 t 要收住', alt: ['hats', 'had', 'hut'] },
  hello: { zh: '你好', use: 1, tip: '重音在后面：hel-LO', alt: ['hallo', 'hullo', 'halo'] },
  bye: { zh: '再见', use: 1, tip: '嘴巴张大再收', alt: ['by', 'buy', 'bye bye', 'goodbye'] },
  'thank you': { zh: '谢谢', use: 1, tip: 'th 要把舌尖放在牙齿中间', alt: ['thanks', 'thankyou', 'sank you', 'thank u'] },
  please: { zh: '请、麻烦你', use: 1, tip: '词尾是 z 的音', alt: ['pleas', 'plese'] },
  yes: { zh: '是、好的', use: 1, tip: '词尾 s 不要丢', alt: ['yeah', 'yas'] },
  no: { zh: '不', use: 1, tip: '嘴巴从大收到圆', alt: ['know', 'noh'] },
  my: { zh: '我的', use: 1, tip: '嘴巴张大再收', alt: ['mai'] },
  like: { zh: '喜欢', use: 1, tip: '词尾 k 要出声', alt: ['likes', 'lake'] },
  want: { zh: '想要', use: 1, tip: '开头嘴唇收圆，词尾 t 收住', alt: ['wants', 'wont', 'once'] },
  eat: { zh: '吃', use: 1, tip: 'ea 拉长，词尾 t 收住', alt: ['eats', 'it', 'eight'] },
  drink: { zh: '喝', use: 1, tip: 'dr 像“捉”的开头，词尾 k 出声', alt: ['drinks'] },
  hungry: { zh: '饿', use: 1, tip: '重音在前面：HUN-gry', alt: ['hungary', 'angry'] },
  hot: { zh: '热、烫', use: 1, tip: '嘴巴张大，词尾 t 收住', alt: ['hut', 'hat'] },
  cold: { zh: '冷、凉', use: 1, tip: '嘴巴收圆，词尾 ld 别漏', alt: ['code', 'called', 'gold'] },
  good: { zh: '好', use: 1, tip: '短短的 oo，词尾 d 收住', alt: ['goods', 'could'] },
  help: { zh: '帮忙', use: 1, tip: '词尾 p 要闭上嘴', alt: ['helps', 'held'] },
  look: { zh: '看', use: 1, tip: '短短的 oo，词尾 k 出声', alt: ['looks', 'luck'] },
  big: { zh: '大', use: 1, tip: '短，词尾 g 轻轻收', alt: ['bigs', 'pig', 'beg'] },
  small: { zh: '小', use: 1, tip: '开头 sm 连在一起', alt: ['smalls', 'smell'] },
  sweet: { zh: '甜', use: 1, tip: 'ee 拉长，词尾 t 收住', alt: ['sweets', 'suite', 'sweat'] },
  friend: { zh: '朋友', use: 1, tip: '开头 fr：咬唇再卷舌', alt: ['friends', 'fred'] },
  fast: { zh: '快', use: 1, tip: '嘴巴张大，词尾 st 别漏', alt: ['first', 'fasts'] },
  red: { zh: '红色', use: 1, tip: '开头 r 要卷舌，词尾 d 收住', alt: ['read', 'rad'] },
  happy: { zh: '开心', use: 1, tip: '重音在前面：HAP-py', alt: ['happi'] },
  sorry: { zh: '对不起', use: 1, tip: '重音在前面：SOR-ry', alt: ['sari', 'sore'] },
  // —— 客厅 ——
  tape: { zh: '卷尺', at: [8, -2.2, 3.2, 3.4], s: 5, t: [8, -4.6, 3], tip: '开头 t 送气，a 读字母 A 的音，词尾 p 闭嘴', alt: ["tapes", "type", "tap"] },
  cat: { zh: '猫', at: [-49, -39, -32, 26], s: 24, tip: '嘴巴张大，词尾 t 要收住', alt: ["cats", "cut", "kat"] },
  dog: { zh: '小狗', at: [30, -66, -38, 13], s: 17, tip: '嘴巴张大，词尾 g 轻轻收住', alt: ['dogs', 'dock', 'dug'] },
  shoe: { zh: '鞋子', at: [-87, -61, -40, 11], s: 13, tip: '开头是 sh 的音，嘴唇收圆', alt: ["shoes", "shoo", "show"] },
  key: { zh: '钥匙', at: [-65, -74.5, -45, 9], s: 9, tip: '开头送气，ee 拉长', alt: ["keys", "kee", "he"] },
  balloon: { zh: '气球', at: [48, -34, -36, 4], s: 9, tip: '重音在后面：bal-LOON', alt: ["balloons", "baloon"] },
  rug: { zh: '地毯', at: [-30, -80, -45.4, 14], s: 30, tip: '开头 r 要卷舌，词尾 g 轻轻收', alt: ["rugs", "rag", "drug"] },
  table: { zh: '桌子', at: [12, -108, -26, 19], s: 36, tip: '重音在前面：TA-ble', alt: ["tables", "cable"] },
  remote: { zh: '遥控器', at: [-6, -104, -24, 6], s: 8, tip: '重音在后面：re-MOTE', alt: ["remotes", "remove"], y: -25.7 },
  phone: { zh: '手机', at: [10, -114, -25, 6.5], s: 8, tip: 'ph 读 f，上牙碰下嘴唇', alt: ["phones", "fone", "foam"], y: -25.7 },
  clock: { zh: '闹钟', at: [28, -112, -16, 7], s: 9, tip: '开头 cl 连在一起，词尾 k 出声', alt: ["clocks", "cloak", "clark"], y: -25.7 },
  candy: { zh: '糖果', at: [-9, -117, -23, 6], s: 9, tip: '重音在前面：CAN-dy', alt: ["candies", "kandy"], y: -25.7 },
  sofa: { zh: '沙发', at: [8, -178, -16, 8], s: 58, tip: '重音在前面：SO-fa', alt: ["sofas", "sofia"], t: [8, -156, 8] },
  pillow: { zh: '抱枕、枕头', at: [29, -146, -39, 14], s: 16, tip: '重音在前面：PIL-low', alt: ["pillows", "pillar"] },
  lamp: { zh: '台灯、落地灯', at: [86, -188, -32, 14], s: 44, tip: '嘴巴张大，词尾 p 闭嘴', alt: ["lamps", "lamb", "lump"] },
  plant: { zh: '植物', at: [-74, -188, -24, 17], s: 30, tip: 'pl 连在一起，词尾 nt 别漏', alt: ["plants", "plan"] },
  basket: { zh: '篮子', at: [54, -150, -28, 16], s: 18, tip: '重音在前面：BAS-ket', alt: ["baskets", "biscuit"] },
  shelf: { zh: '书架', at: [-104, -128, -14, 8], s: 56, tip: '开头是 sh，词尾 f 咬唇', alt: ["shelves", "self", "shell"], t: [-87, -128, 8] },
  ball: { zh: '球', at: [80, -92, -32, 10], s: 11, tip: '嘴巴收圆，词尾舌尖顶住', alt: ["balls", "bowl", "bull"] },
  block: { zh: '积木', at: [94, -108, -33, 10], s: 15, tip: '开头 bl 连在一起，词尾 k 出声', alt: ["blocks", "black", "block a"] },
  car: { zh: '小汽车', at: [60, -58, -40, 6], s: 9, tip: '嘴巴张大，词尾卷舌', alt: ["cars", "care", "call"] },
  crayon: { zh: '蜡笔', at: [69, -130, -44, 12], s: 15, tip: '重音在前面：CRAY-on', alt: ["crayons", "crown", "cran"] },
  drum: { zh: '小鼓', at: [104, -66, -37, 13], s: 13, tip: '开头 dr 像“捉”的开头，词尾闭嘴', alt: ["drums", "dram", "drunk"] },
  bear: { zh: '小熊', at: [121, -75, -19, 16], s: 19, tip: '开头 b 双唇爆开，词尾卷舌', alt: ["bears", "bare", "beer"] },
  box: { zh: '箱子', at: [116, -110, -27, 20], s: 22, tip: '嘴巴张大，词尾 x 读 ks', alt: ["boxes", "books", "fox"] },
  // 装备店里的词：买的时候学
  toothpick: { zh: '牙签', gear: 1, tip: 'th 要咬一点舌尖吹气，重音在前', alt: ['toothpicks', 'tooth pick'] }, pencil: { zh: '铅笔', gear: 1, tip: '重音在前面：PEN-cil', alt: ['pencils', 'pencel'] }, fork: { zh: '叉子', gear: 1, tip: '开头咬唇，词尾 k 要出声', alt: ['forks', 'folk'] },
  button: { zh: '纽扣', gear: 1, tip: '重音在前面，中间轻轻停一下', alt: ['buttons', 'butten'] }, 'bottle cap': { zh: '瓶盖', gear: 1, tip: '两个词连着读，词尾 p 闭嘴', alt: ['bottle caps', 'bottlecap', 'bottle cup'] }, thimble: { zh: '顶针', gear: 1, tip: '开头 th 咬舌尖吹气', alt: ['thimbles', 'symbol', 'simple'] },
  acorn: { zh: '橡果', gear: 1, tip: '开头读字母 A 的音', alt: ['acorns', 'a corn'] }, 'paper boat': { zh: '纸船', gear: 1, tip: 'boat 的词尾 t 要收住', alt: ['paper boats', 'paper vote'] }, 'tea bag': { zh: '茶包', gear: 1, tip: '词尾 g 轻轻收住', alt: ['tea bags', 'teabag', 'tea back'] },
  leaf: { zh: '叶子', gear: 1, tip: '开头舌尖顶上牙，词尾咬唇', alt: ['leaves', 'leave', 'leif'] }, sock: { zh: '袜子', gear: 1, tip: '嘴张大，词尾 k 要出声', alt: ['socks', 'suck'] }, matchbox: { zh: '火柴盒', gear: 1, tip: '重音在前面：MATCH-box', alt: ['matchboxes', 'match box'] },
};
export const THINGS = Object.keys(W).filter(w => W[w].at?.[3] > 0);
// 几片地方，单词本和“还没去过”用
export const ZONES = [['早餐角', ['bread', 'cheese', 'plate', 'berry', 'book', 'flower']], ['水杯边', ['water', 'glass', 'apple', 'egg', 'milk', 'cup', 'coffee']], ['水果滑梯', ['banana', 'slide', 'sugar', 'bowl', 'orange']], ['点心桌', ['towel', 'spoon', 'cookie', 'lemon', 'honey', 'sponge', 'jump']], ['水槽码头', ['soap', 'nut', 'sink', 'boat']], ['猫窝边', ['tape', 'cat', 'dog', 'shoe', 'key', 'balloon']], ['茶几上', ['rug', 'table', 'remote', 'phone', 'clock', 'candy']], ['沙发边', ['sofa', 'pillow', 'lamp', 'plant', 'basket', 'shelf']], ['玩具角', ['ball', 'block', 'car', 'crayon', 'drum', 'bear', 'box']]];
export const CAST = {
  fang: ['方方', '方块风', 0], douding: ['豆丁', '调皮小孩', 0], niangao: ['年糕', '猫咪女孩', 0],
  alie: ['阿烈', '热血少年', 30], gulu: ['咕噜', '恐龙连体衣', 40], gugu: ['菇菇', '蘑菇精灵', 40], tiedan: ['铁蛋', '小机器人', 50],
  zhouzhou: ['舟舟', '小宇航员', 60], langlang: ['浪浪', '小船长', 60], xiaoying: ['小影', '小忍者', 80], tuantuan: ['团团', '熊猫厨师', 100], xingyu: ['星语', '魔法少女', 120],
  maoxian: ['毛线', '毛线球女孩', 60], suantou: ['蒜头', '蒜瓣小孩', 80], dengdeng: ['灯灯', '灯泡发明家', 100], baobao: ['包包', '小笼包厨师', 120],
};
// 装备：[中文, 英文, 穿在哪里, 价格, 作用]。都是帮一点小忙，拼写和开口还是要自己来
export const SLOT = { hand: '手上', shield: '盾牌', head: '头上', body: '身上' };
export const GEAR = {
  pick: ['牙签剑', 'toothpick', 'hand', 40, '打小动物时，每个词多打 2 点'],
  pencil: ['铅笔长枪', 'pencil', 'hand', 80, '打小动物时，每个词多打 3 点'],
  fork: ['叉子戟', 'fork', 'hand', 120, '打小动物时，每个词多打 4 点'],
  spoon: ['勺子锤', 'spoon', 'hand', 150, '打小动物时，每句短句多打 8 点'],
  button: ['纽扣盾', 'button', 'shield', 60, '被小动物打到时，少掉 5 点血'],
  cap: ['瓶盖盾', 'bottle cap', 'shield', 120, '被小动物打到时，少掉 8 点血'],
  acorn: ['橡果帽', 'acorn', 'head', 60, '体力上限加 10'],
  thimble: ['顶针头盔', 'thimble', 'head', 80, '血量上限加 10'],
  paper: ['纸船帽', 'paper boat', 'head', 50, '掉进水里，游上岸更快'],
  tea: ['茶包斗篷', 'tea bag', 'body', 100, '体力恢复得更快'],
  sock: ['袜子衣', 'sock', 'body', 120, '爬东西更省力'],
  match: ['火柴盒背包', 'matchbox', 'body', 140, '赚到的金币多一成'],
  leaf: ['叶子披风', 'leaf', 'body', 160, '从高处能慢慢飘下来'],
};
// 句子里的其他小词：点一下就能看中文
export const GL = { "bottle": '瓶子', "cap": '盖子', "paper": '纸', "fly": '飞', "living": '生活', "room": '房间', "bubble": '泡泡', "bed": '床', "bell": '铃', "books": '书', "building": '在造', "buns": '包子', "but": '但是', "by": '在…旁边', "call": '电话', "click": '咔哒', "cotton": '棉花', "deliver": '送', "dinner": '晚饭', "does": '（帮忙提问）', "door": '门', "drive": '开（车）', "dropped": '掉了', "duck": '鸭子', "eats": '吃', "front": '前面的', "fun": '好玩', "goes": '去', "gold": '金色的', "grew": '长出了', "jumped": '跳了', "library": '图书馆', "lift": '电梯', "looks": '看起来', "louder": '更响', "maybe": '也许', "off": '脱掉、关掉', "really": '真的', "ring": '叮铃铃', "scares": '吓到', "skin": '皮', "sleeping": '在睡觉', "smelly": '臭臭的', "springs": '弹簧', "tested": '试过', "think": '觉得', "tickles": '挠痒', "tie": '系', "toes": '脚趾', "toy": '玩具', "turn": '转、打开', "us": '我们', "yarn": '毛线', "mouse": '老鼠', "running": '在跑', "hero": '英雄', "fell": '掉下', "into": '到…里面', "bag": '包', "swim": '游泳', "stars": '星星', "climb": '爬', "let's": '我们一起…吧', "get": '拿到', "ok": '好的', "slow": '慢', i: '我', am: '是', you: '你', are: '是', is: '是', it: '它', the: '（指那一个）', a: '一个', an: '一个', and: '和', here: '这里', new: '新来的', me: '我', with: '和…一起', can: '能', "can't": '不能', "don't": '不', not: '不', this: '这个', that: '那个', what: '什么', where: '哪里', who: '谁', how: '怎么、多么', too: '也；太', very: '很', for: '给', in: '在…里', on: '在…上', to: '去、到', of: '…的', we: '我们', let: '让', "let's": '我们一起', do: '（帮助提问）', your: '你的', some: '一些', one: '一个', two: '两', three: '三', four: '四', five: '五', go: '去', come: '来', see: '看见', find: '找到', have: '有', need: '需要', make: '做', made: '做了', try: '试试', more: '再来一些', time: '时间', now: '现在', today: '今天', again: '再一次', nice: '好的', name: '名字', soft: '软', warm: '暖和', sleep: '睡觉', sit: '坐', wait: '等一下', sun: '太阳', sky: '天空', white: '白色', yellow: '黄色', blue: '蓝色', color: '颜色', breakfast: '早饭', ready: '准备好', okay: '好的', careful: '小心', up: '向上', down: '向下', under: '在下面', behind: '在后面', win: '赢', high: '高', stop: '停', fish: '鱼', sea: '大海', far: '远', star: '星星', moon: '月亮', read: '读', story: '故事', house: '房子', smell: '闻', best: '最好的', count: '数数', bee: '蜜蜂', music: '音乐', dance: '跳舞', tea: '茶', all: '全部', done: '做好了', lost: '丢了', shh: '嘘', secret: '秘密', ninja: '忍者', cook: '厨师', robot: '机器人', captain: '船长', play: '玩', day: '一天', morning: '早上', was: '是', there: '那里', so: '这么', much: '多', out: '出来', mine: '我的', yours: '你的', 'i’m': '我是', boom: '砰', wow: '哇', oh: '哦', 'whee': '呜呼', beep: '哔哔', hey: '嘿', roar: '嗷呜', full: '饱了', right: '对', job: '活儿', well: '好好地', open: '打开', walk: '走路', hold: '抓住', my: '我的', ride: '坐、骑', like: '喜欢', old: '旧的', first: '第一', box: '盒子', strong: '强壮', tired: '累', wet: '湿', bird: '小鸟', tree: '树', green: '绿色', pick: '挑', give: '给', be: '是', will: '会', at: '在', if: '如果', then: '然后', they: '它们', he: '他', she: '她', his: '他的', her: '她的', long: '长', way: '路', sure: '当然', favorite: '最喜欢的', "has": '有', "ears": '耳朵', "feet": '脚', "idea": '主意', "thank": '谢谢', "alone": '一个人', "every": '每', "together": '一起', "after": '在…之后', "lunch": '午饭', "or": '还是', "coming": '来了', "sandwich": '三明治', "needs": '需要', "thing": '东西', "smart": '聪明', "hiding": '躲着', "run": '跑', "tell": '告诉', "did": '（过去）做', "ha": '哈', "about": '关于', "world": '世界', "from": '从', "centimeters": '厘米', "tall": '高', "page": '书页', "heavy": '重', "push": '推', "it's": '它是', "late": '晚', "night": '夜晚', "space": '太空', "quiet": '安静', "snow": '雪', "magic": '魔法', "say": '说', "oops": '哎呀', "still": '还是', "flowers": '花（好几朵）', "sad": '难过', "course": '当然', "little": '小小的', "ones": '它们', "ninety": '九十', "degrees": '度', "robots": '机器人们', "oil": '油', "summer": '夏天', "something": '某样东西', "ice": '冰', "zero": '零', "foot": '脚', "metal": '金属', "these": '这些', "stairs": '楼梯', "fifteen": '十五', "blocks": '方块们', "block": '方块', "tower": '塔', "falling": '正在倒', "side": '边', "someone": '有人', "ate": '吃了', "wall": '墙', "said": '说过', "nose": '鼻子', "fresh": '新鲜', "fruit": '水果', "many": '多少', "bigger": '更大', "than": '比', "sleeps": '睡觉', "sale": '卖', "beds": '床', "rained": '下雨了', "last": '上一个', "had": '有过', "swimming": '游泳', "pool": '池子', "number": '第…号', "nine": '九', "race": '比赛', "top": '顶上', "shoes": '鞋', "times": '次', "mom": '妈妈', "gone": '不见了', "pocket": '口袋', "only": '只有', "crumbs": '碎渣', "ow": '哎哟', "hit": '撞到', "knee": '膝盖', "i'm": '我是', "brave": '勇敢', "minute": '分钟', "ago": '以前', "scarf": '围巾', "tail": '尾巴', "tongue": '舌头', "stuck": '粘住了', "sticky": '粘粘的', "found": '找到了', "shiny": '闪亮的', "wonder": '奇怪', "won't": '不会', "float": '浮起来', "higher": '更高', "show": '给…看', "ten": '十', "push-ups": '俯卧撑', "before": '在…之前', "record": '纪录', "actually": '其实', "bet": '打赌', "face": '脸', "hurts": '疼', "never": '从不', "ran": '跑了', "welcome": '欢迎', "port": '港口', "sailor": '水手', "walnut": '核桃', "remember": '记住', "know": '知道', "tap": '水龙头', "beard": '胡子', "pop": '啪', "storm": '暴风雨', "took": '拿走了', "ship": '大船', "take": '拿着', "half": '一半' };
// 居民：[人物, x, y]；谁当主角，谁就不在台面上。每个人每次见面说不一样的话。t = 先教的新词；n 居民说，p 你说
export const FOLK = [['niangao', -3.4, 1.1], ['tuantuan', -13.9, 5.6], ['xiaoying', -27.6, 12.6], ['zhouzhou', -16.4, 17.4], ['xingyu', -1.6, 18.8], ['tiedan', 4.2, 12.9], ['fang', 13.2, 3.4], ['gugu', 18.9, 9.6], ['douding', 18.7, 1.6], ['gulu', 22.6, 8.0], ['alie', 36.6, 9.4], ['langlang', 44.2, 1.4], ['maoxian', -20, -58], ['suantou', 40, -84], ['dengdeng', 74, -166], ['baobao', 88, -80]];
export const TALK = {
  niangao: [
    { t: ['hello', 'yes'], l: [['n', 'Hello! Are you new here?', '你好！你是新来的吗？'], ['p', 'Yes! Hello!', '对！你好！'], ['n', 'I am in the sun. So warm!', '我在晒太阳，好暖和！']] },
    { t: ['look', 'hat'], l: [['n', 'Look! My hat has two ears.', '看！我的帽子有两只耳朵。'], ['p', 'Look! A nice hat!', '看！好看的帽子！'], ['n', 'It is soft. I like it.', '它软软的，我喜欢。']] },
    { t: ['cold', 'thank you'], l: [['n', 'The water is cold! My feet are wet.', '水好凉！我的脚湿了。'], ['p', 'Cold? Sit in the sun.', '凉吗？坐到太阳下面。'], ['n', 'Good idea. Thank you!', '好主意，谢谢！']] },
    { t: ['friend'], l: [['n', 'I walk alone every day.', '我每天一个人散步。'], ['p', 'I am your friend.', '我是你的朋友。'], ['n', 'Let’s walk together!', '我们一起走吧！']] },
    { t: ['happy', 'bye'], l: [['n', 'I sleep after lunch.', '我吃完午饭要睡觉。'], ['p', 'Bye! Sleep well!', '再见！好好睡！'], ['n', 'I am happy. Bye!', '我很开心，再见！']] }],
  tuantuan: [
    { t: ['hungry', 'bread'], l: [['n', 'Good morning! Are you hungry?', '早上好！你饿了吗？'], ['p', 'Yes, I am hungry.', '对，我饿了。'], ['n', 'I have warm bread!', '我有热面包！']] },
    { t: ['plate', 'please'], l: [['n', 'Breakfast is ready. Where is the plate?', '早饭好了，盘子在哪里？'], ['p', 'Here is the plate!', '盘子在这里！'], ['n', 'Now sit down, please.', '现在请坐下。']] },
    { t: ['egg', 'want'], l: [['n', 'One egg or two?', '要一个鸡蛋还是两个？'], ['p', 'I want one egg.', '我想要一个鸡蛋。'], ['n', 'One egg. Coming!', '一个鸡蛋，马上来！']] },
    { t: ['good', 'eat'], l: [['n', 'Eat it now. Is it good?', '快吃吧，好吃吗？'], ['p', 'It is very good!', '很好吃！'], ['n', 'I am the best cook!', '我是最棒的厨师！']] },
    { t: ['cheese'], l: [['n', 'My sandwich needs one more thing.', '我的三明治还差一样东西。'], ['p', 'Cheese?', '奶酪？'], ['n', 'Yes! You are smart.', '对！你真聪明。']] }],
  xiaoying: [
    { t: ['look', 'small'], l: [['n', 'Shh! I am hiding.', '嘘！我藏着呢。'], ['p', 'You are small.', '你好小。'], ['n', 'A small ninja is a good ninja.', '小忍者才是好忍者。']] },
    { t: ['fast'], l: [['n', 'I can run very fast.', '我跑得很快。'], ['p', 'How fast?', '有多快？'], ['n', 'Boom! I was there. Now I am here!', '砰！刚才在那边，现在在这儿！']] },
    { t: ['cheese', 'big'], l: [['n', 'This is my secret house.', '这是我的秘密房子。'], ['p', 'A big cheese?', '一块大奶酪？'], ['n', 'Shh! Don’t tell!', '嘘！别说出去！']] },
    { t: ['yes', 'no'], l: [['n', 'Did you see me?', '你看见我了吗？'], ['p', 'No! Where are you?', '没有！你在哪里？'], ['n', 'Behind you! Ha ha!', '在你后面！哈哈！']] }],
  zhouzhou: [
    { t: ['book', 'like'], l: [['n', 'This book is about the moon.', '这本书讲的是月亮。'], ['p', 'I like this book.', '我喜欢这本书。'], ['n', 'I will go there one day.', '我有一天会去那里。']] },
    { t: ['big'], l: [['n', 'The world is so big from here.', '从这里看，世界好大。'], ['p', 'So big!', '好大！'], ['n', 'And we are three centimeters tall.', '而我们只有三厘米高。']] },
    { t: ['help', 'my'], l: [['n', 'This page is too heavy!', '这一页太重了！'], ['p', 'I can help!', '我可以帮忙！'], ['n', 'One, two, three, push!', '一、二、三，推！']] },
    { t: ['good', 'bye'], l: [['n', 'It’s late. I see a star.', '很晚了，我看见一颗星星。'], ['p', 'Good night! Bye!', '晚安！再见！'], ['n', 'See you in space!', '太空见！']] }],
  xingyu: [
    { t: ['flower', 'like'], l: [['n', 'What is your favorite color?', '你最喜欢什么颜色？'], ['p', 'I like the white flower.', '我喜欢白色的花。'], ['n', 'White is quiet, like snow.', '白色很安静，像雪。']] },
    { t: ['red'], l: [['n', 'I want to try magic. Say a color!', '我想变魔法，说一个颜色！'], ['p', 'Red!', '红色！'], ['n', 'Oops. It is still white.', '哎呀，还是白的。']] },
    { t: ['friend', 'happy'], l: [['n', 'Who is this flower for?', '这朵花送给谁？'], ['p', 'For my friend.', '送给我的朋友。'], ['n', 'Your friend will be happy.', '你的朋友会开心的。']] },
    { t: ['water', 'drink'], l: [['n', 'The flowers look sad today.', '花今天看起来没精神。'], ['p', 'They want water!', '它们想喝水！'], ['n', 'Of course! Drink, little ones.', '当然！喝吧，小家伙们。']] }],
  tiedan: [
    { t: ['cup', 'hot'], l: [['n', 'Beep! Careful with the cup.', '哔！小心那个杯子。'], ['p', 'Is it hot?', '它烫吗？'], ['n', 'Yes. Ninety degrees!', '烫，九十度！']] },
    { t: ['coffee', 'milk'], l: [['n', 'Coffee or milk?', '咖啡还是牛奶？'], ['p', 'Milk, please.', '牛奶，谢谢。'], ['n', 'Robots drink oil. Beep.', '机器人喝机油，哔。']] },
    { t: ['drink', 'cold'], l: [['n', 'It’s summer. Something cold?', '夏天了，来点凉的？'], ['p', 'A cold drink, please!', '来一杯凉的！'], ['n', 'Ice: zero. Sorry!', '冰块：零。抱歉！']] },
    { t: ['sorry'], l: [['n', 'Oh no! You are on my foot.', '哎呀！你踩到我的脚了。'], ['p', 'Sorry!', '对不起！'], ['n', 'It’s okay. It is metal.', '没关系，它是铁做的。']] }],
  fang: [
    { t: ['sugar', 'look'], l: [['n', 'I made these stairs. Fifteen blocks!', '楼梯是我搭的，用了十五块！'], ['p', 'Look! Sugar stairs!', '看！方糖楼梯！'], ['n', 'Go up. Then hold on!', '上去吧，然后抓稳！']] },
    { t: ['small', 'big'], l: [['n', 'Big block or small block?', '要大块还是小块？'], ['p', 'A big one!', '要大的！'], ['n', 'Good. I like big, too.', '好，我也喜欢大的。']] },
    { t: ['help', 'please'], l: [['n', 'My tower is falling down!', '我的塔要倒了！'], ['p', 'Do you need help?', '你需要帮忙吗？'], ['n', 'Yes! Hold this side.', '要！扶住这一边。']] },
    { t: ['eat', 'no'], l: [['n', 'Someone ate my wall!', '有人吃了我的墙！'], ['p', 'No! Don’t eat it!', '不！别吃它！'], ['n', 'It was sweet, he said.', '他说墙是甜的。']] }],
  gugu: [
    { t: ['orange', 'sweet'], l: [['n', 'Smell this. What is it?', '闻闻这个，是什么？'], ['p', 'It is a sweet orange.', '是甜甜的橙子。'], ['n', 'You have a good nose!', '你鼻子真灵！']] },
    { t: ['apple', 'want'], l: [['n', 'Fresh fruit! How many?', '新鲜水果！要几个？'], ['p', 'I want one apple.', '我想要一个苹果。'], ['n', 'It is bigger than you!', '它比你还大！']] },
    { t: ['banana', 'like'], l: [['n', 'Someone sleeps on my banana.', '有人在我的香蕉上睡觉。'], ['p', 'I like the banana.', '我喜欢这根香蕉。'], ['n', 'It is for sale, not for beds!', '它是卖的，不是床！']] },
    { t: ['bowl'], l: [['n', 'It rained in here last night.', '昨晚这里面下雨了。'], ['p', 'In the bowl?', '在碗里？'], ['n', 'Yes. I had a swimming pool!', '对，我有了个游泳池！']] }],
  douding: [
    { t: ['slide', 'fast'], l: [['n', 'Whee! That was number nine!', '呜呼！这是第九次了！'], ['p', 'The slide is fast!', '这滑梯好快！'], ['n', 'Race you to the top!', '看谁先到上面！']] },
    { t: ['jump'], l: [['n', 'My shoes are full of water.', '我的鞋里全是水。'], ['p', 'Did you jump in?', '你跳进去了吗？'], ['n', 'Three times. Don’t tell Mom.', '跳了三次，别告诉我妈。']] },
    { t: ['my', 'hungry'], l: [['n', 'I had a cookie. It’s gone!', '我有一块饼干，不见了！'], ['p', 'Is it in your pocket?', '在你口袋里吗？'], ['n', 'Oh. Only crumbs now.', '哦，只剩渣了。']] },
    { t: ['sorry', 'good'], l: [['n', 'Ow! I hit my knee.', '哎哟！我磕到膝盖了。'], ['p', 'Are you okay?', '你还好吗？'], ['n', 'I’m brave. One more time!', '我很勇敢，再来一次！']] }],
  gulu: [
    { t: ['cookie', 'help'], l: [['n', 'Roar! Where is my cookie?', '嗷呜！我的饼干呢？'], ['p', 'I can help you.', '我来帮你。'], ['n', 'It was here a minute ago.', '一分钟前还在这儿。']] },
    { t: ['towel'], l: [['n', 'I lost my red scarf.', '我的红围巾丢了。'], ['p', 'Under the towel?', '在毛巾下面吗？'], ['n', 'No, that is my tail!', '不是，那是我的尾巴！']] },
    { t: ['honey', 'sweet'], l: [['n', 'My tongue is stuck!', '我的舌头粘住了！'], ['p', 'Is it honey?', '是蜂蜜吗？'], ['n', 'Yes. So sweet. So sticky!', '是的，好甜，好粘！']] },
    { t: ['spoon', 'big'], l: [['n', 'I found a shiny boat.', '我找到一条亮亮的船。'], ['p', 'It is a big spoon!', '那是一把大勺子！'], ['n', 'No wonder it won’t float.', '怪不得它浮不起来。']] }],
  alie: [
    { t: ['jump', 'yes'], l: [['n', 'Who can jump higher? You or me?', '谁跳得更高？你还是我？'], ['p', 'I can jump!', '我能跳！'], ['n', 'Show me on the sponge!', '到海绵上跳给我看！']] },
    { t: ['fast', 'good'], l: [['n', 'Ten push-ups before breakfast!', '早饭前十个俯卧撑！'], ['p', 'Good! You are fast.', '厉害！你真快。'], ['n', 'My record is four, actually.', '其实我的纪录是四个。']] },
    { t: ['lemon'], l: [['n', 'I bet you can’t eat this!', '我打赌你不敢吃这个！'], ['p', 'A lemon? No, thank you!', '柠檬？不了，谢谢！'], ['n', 'My face hurts. Never again.', '我的脸好酸，再也不吃了。']] },
    { t: ['water', 'thank you'], l: [['n', 'I ran all the way from the bread.', '我从面包那边一路跑来的。'], ['p', 'Drink some water.', '喝点水吧。'], ['n', 'You are a good friend!', '你真是好朋友！']] }],
  langlang: [
    { t: ['boat', 'sink'], l: [['n', 'Welcome to the port, sailor!', '欢迎来到港口，水手！'], ['p', 'Is this your boat?', '这是你的船吗？'], ['n', 'Yes. It was a walnut.', '是的，它以前是个核桃。']] },
    { t: ['cold'], l: [['n', 'Blue is cold. Red is warm. Remember!', '蓝色出冷水，红色出热水，记住！'], ['p', 'Blue is cold.', '蓝色是冷的。'], ['n', 'Now you know the tap.', '现在你会用水龙头了。']] },
    { t: ['soap'], l: [['n', 'Look at my white beard!', '看我的白胡子！'], ['p', 'Is it soap?', '是洗手液的泡泡吗？'], ['n', 'Pop! Captain no more.', '啪！船长没胡子了。']] },
    { t: ['nut', 'small'], l: [['n', 'A storm took my old ship.', '暴风雨卷走了我的旧船。'], ['p', 'Take this small nut.', '拿这个小坚果吧。'], ['n', 'Half for me, half for you!', '一半给我，一半给你！']] }],
  maoxian: [
    { t: ['cat', 'big'], l: [['n', 'Shh! The cat is sleeping.', '嘘！猫在睡觉。'], ['p', 'It is a big cat!', '好大的一只猫！'], ['n', 'It is my warm bed at night.', '晚上它就是我暖和的床。']] },
    { t: ['basket'], l: [['n', 'I lost my long red tail.', '我的红色长尾巴不见了。'], ['p', 'Is it in the basket?', '是不是在篮子里？'], ['n', 'Yes! It is a ball of yarn now.', '是的！它现在变成一个毛线球了。']] },
    { t: ['shoe'], l: [['n', 'I tie shoes for fun.', '我喜欢系鞋带玩。'], ['p', 'This shoe is a house!', '这只鞋像一栋房子！'], ['n', 'A smelly house. Hold your nose!', '一栋臭臭的房子，捏住鼻子！']] },
    { t: ['key'], l: [['n', 'Someone dropped a gold key.', '有人掉了一把金钥匙。'], ['p', 'What does the key open?', '这把钥匙能开什么？'], ['n', 'The front door. Too heavy for us!', '大门。我们可搬不动！']] }],
  suantou: [
    { t: ['table', 'candy'], l: [['n', 'I smell something sweet up there.', '我闻到上面有甜甜的味道。'], ['p', 'There is candy on the table.', '桌子上有糖果。'], ['n', 'Climb the books with me!', '跟我一起爬书上去！']] },
    { t: ['clock'], l: [['n', 'Ring! That clock scares me.', '叮铃铃！那个闹钟吓到我了。'], ['p', 'It is only a clock.', '只是一个闹钟呀。'], ['n', 'I jumped out of my skin. Really!', '我吓得蹦出了蒜皮，真的！']] },
    { t: ['phone'], l: [['n', 'I made a call with my feet.', '我用脚打了一个电话。'], ['p', 'Is the phone that big?', '手机有那么大吗？'], ['n', 'I jump on every number.', '每个数字我都要跳上去踩。']] },
    { t: ['rug'], l: [['n', 'This rug tickles my toes.', '这块地毯挠得我脚痒。'], ['p', 'The rug is so soft.', '地毯好软。'], ['n', 'I found three crumbs in it!', '我在里面找到三粒面包屑！']] }],
  dengdeng: [
    { t: ['lamp'], l: [['n', 'That tall lamp is my hero.', '那盏高高的灯是我的偶像。'], ['p', 'You look like the lamp!', '你长得真像那盏灯！'], ['n', 'Click! Now I am on.', '咔哒！现在我亮了。']] },
    { t: ['sofa'], l: [['n', 'I tested the sofa. It has springs!', '我测试过沙发，里面有弹簧！'], ['p', 'Can we jump on the sofa?', '我们能在沙发上跳吗？'], ['n', 'Yes, but take off your shoes.', '能，不过要先脱鞋。']] },
    { t: ['shelf'], l: [['n', 'The shelf is my library.', '书架就是我的图书馆。'], ['p', 'The shelf is very tall.', '书架好高呀。'], ['n', 'I am building a lift for it.', '我正在给它造一部电梯。']] },
    { t: ['plant'], l: [['n', 'I water the plant with a spoon.', '我用勺子给植物浇水。'], ['p', 'The plant looks happy.', '这棵植物看起来很开心。'], ['n', 'It grew one leaf for me!', '它为我长了一片叶子！']] }],
  baobao: [
    { t: ['drum'], l: [['n', 'Boom, boom! Dinner is ready!', '咚，咚！开饭啦！'], ['p', 'Is the drum a dinner bell?', '鼓是开饭的铃吗？'], ['n', 'It is louder than a bell.', '比铃响多了。']] },
    { t: ['bear'], l: [['n', 'The bear never eats my buns.', '小熊从来不吃我的包子。'], ['p', 'Maybe the bear is full.', '也许小熊吃饱了。'], ['n', 'Full of cotton, I think!', '我看是塞满了棉花！']] },
    { t: ['box'], l: [['n', 'What is in the toy box?', '玩具箱里有什么？'], ['p', 'Open the box and see!', '打开箱子看看！'], ['n', 'Last time, a duck fell on me.', '上次有只鸭子掉到我身上。']] },
    { t: ['car'], l: [['n', 'I deliver buns by car.', '我开车送包子。'], ['p', 'Your car is very fast!', '你的车好快！'], ['n', 'Hot buns can not wait!', '热包子可等不了！']] }],
};
// 小怪物：碰到哪个词可能冒出来
export const MON = { wanwan: { zh: '弯弯', kind: '香蕉怪', from: ['banana', 'slide', 'bowl', 'orange'], hi: '哼！想过去？先过我这关！', hit: '哎哟！我的皮！', bye: '算你厉害，我回果盘去了……' }, gudong: { zh: '咕咚', kind: '水怪', from: ['water', 'glass', 'sink', 'boat'], hi: '咕噜噜……谁在踩我的水？', hit: '啪嗒！要散开了！', bye: '变回一滩水了，咕噜……' } };

// 会自己冲过来的小动物：凭记忆说出学过的词打它，说整句伤害更高
export { FOE } from './foed.js';
export const CRIT = { liuliu: { zh: '溜溜', kind: '蟑螂', en: 'cockroach', hi: '嘿嘿，这些面包屑都是我的！', hit: '哎呀，我的壳！', bye: '我溜我溜，下次再来……' }, banban: { zh: '搬搬', kind: '蚂蚁', en: 'ant', hi: '让开让开！我要把糖搬走！', hit: '哎哟，帽子歪了！', bye: '今天先不搬了……' }, zhizhi: { zh: '吱吱', kind: '小老鼠', en: 'mouse', hi: '吱！奶酪在哪里？', hit: '吱吱！别打肚子！', bye: '我去找别的奶酪啦……' } };
// 短句：一个角落的单词学满后，那里的居民请你帮忙，用刚学的词说同一个句型
export const PHR = [
  { who: ['tuantuan', 'niangao'], ask: '我在准备早餐，帮我说说你想要什么', pat: 'I want …', pz: '我想要……', l: [['I want some bread.', '我想要一些面包。'], ['I want some cheese.', '我想要一些奶酪。'], ['I want a plate.', '我想要一个盘子。']] },
  { who: ['xingyu', 'tiedan'], ask: '走了这么久，口渴了吧？想喝什么跟我说', pat: 'Can I have …?', pz: '能给我……吗？', l: [['Can I have some water?', '能给我一些水吗？'], ['Can I have some milk?', '能给我一些牛奶吗？'], ['Can I have an apple?', '能给我一个苹果吗？']] },
  { who: ['fang', 'tiedan'], ask: '我的水果找不到了，帮我一起问问', pat: 'Where is …?', pz: '……在哪里？', l: [['Where is the banana?', '香蕉在哪里？'], ['Where is the bowl?', '碗在哪里？'], ['The orange is in the bowl.', '橙子在碗里。']] },
  { who: ['gulu', 'douding'], ask: '点心好多呀！问问朋友喜欢吃哪样', pat: 'Do you like …?', pz: '你喜欢……吗？', l: [['Do you like honey?', '你喜欢蜂蜜吗？'], ['Do you like this cookie?', '你喜欢这块饼干吗？'], ['I like this lemon.', '我喜欢这个柠檬。']] },
  { who: ['langlang', 'alie'], ask: '准备出海啦！还缺什么，跟我说', pat: 'I need …', pz: '我需要……', l: [['I need a boat.', '我需要一艘小船。'], ['I need the soap.', '我需要肥皂。'], ['The boat is in the sink.', '小船在水槽里。']] },
  { who: ['maoxian', 'suantou'], ask: '我的东西乱放了，帮我说说它们在哪里', pat: '… is under / by …', pz: '……在……下面、旁边', l: [['The key is by the shoe.', '钥匙在鞋子旁边。'], ['The bed is by the shoe.', '小床在鞋子旁边。'], ['The balloon goes up.', '气球飞上去了。']] },
  { who: ['suantou', 'maoxian'], ask: '茶几上有好多东西，告诉大家都有什么', pat: 'There is …', pz: '有……', l: [['There is a clock on the table.', '桌子上有一个闹钟。'], ['There is a phone here.', '这里有一部手机。'], ['There is some candy.', '有一些糖果。']] },
  { who: ['dengdeng', 'baobao'], ask: '我要给客厅写一张说明书，帮我念', pat: 'You can …', pz: '你可以……', l: [['You can sit on the sofa.', '你可以坐在沙发上。'], ['You can turn on the lamp.', '你可以打开灯。'], ['You can water the plant.', '你可以给植物浇水。']] },
  { who: ['baobao', 'dengdeng'], ask: '一起玩玩具吧！先问问大家想玩什么', pat: 'Let’s …', pz: '我们一起……吧', l: [['Let’s play the drum.', '我们一起打鼓吧。'], ['Let’s open the box.', '我们一起打开箱子吧。'], ['Let’s drive the car.', '我们一起开车吧。']] }];

// 居民求助的小冒险。words：线索里会用到的词
export const QUEST = {
  cookie: { name: '追饼干小偷', who: ['tuantuan', 'niangao'], how: '小老鼠吱吱叼着饼干跑了！追上它，听懂它躲在什么后面，把它喊出来', words: ['bread', 'cheese', 'plate', 'berry', 'book', 'glass', 'apple', 'egg', 'milk', 'cup', 'coffee', 'banana', 'sugar', 'bowl', 'towel', 'honey', 'lemon', 'spoon'],
    l: [['n', 'Help! My cookie!', '救命！我的饼干！'], ['n', 'A mouse took my cookie! Look, it is running!', '一只老鼠拿走了我的饼干！看，它在跑！'], ['p', 'I can help you!', '我来帮你！']], catch: [['z', 'You are so fast!', '你跑得好快！']], end: [['p', 'Here is your cookie!', '给你饼干！'], ['n', 'My cookie! Thank you! You are my hero!', '我的饼干！谢谢你！你是我的英雄！']] },
  pool: { name: '水池寻宝', who: ['langlang', 'alie'], how: '宝贝掉进了水池。走到水池边就能下水游泳，听懂要哪一样，再把它捞上来', words: ['button', 'bottle cap', 'acorn', 'paper boat', 'leaf'],
    l: [['n', 'Oh no! My bag fell into the water!', '糟了！我的包掉进水里了！'], ['n', 'I can not swim. Can you help me?', '我不会游泳，你能帮帮我吗？'], ['p', 'Yes! I can swim!', '能！我会游泳！']], end: [['p', 'Here you are!', '给你！'], ['n', 'You are a good sailor! Thank you!', '你是个好水手！谢谢你！']] },
  stars: { name: '叫醒三颗星星', who: ['xingyu', 'gugu'], how: '三颗星星掉在高高的地方睡着了。听懂它在什么上面，爬上去叫醒它', words: ['bread', 'cheese', 'book', 'sponge', 'orange', 'cookie', 'sugar', 'soap', 'apple', 'plate', 'egg', 'lemon'],
    l: [['n', 'My three stars fell down last night!', '昨晚我的三颗星星掉下来了！'], ['n', 'They are up high. I can not climb.', '它们在很高的地方，我不会爬。'], ['p', 'I can climb! Let’s go!', '我会爬！走吧！']], end: [['p', 'I have three stars!', '我找到三颗星星了！'], ['n', 'They are so happy! Thank you, my friend!', '它们好开心！谢谢你，我的朋友！']] },
};

// 坐上去出发的玩法：先把整句读对才走。每样三句轮着来
export const RIDES = {
  cat: { t: '读对了，猫就让你骑', l: [['Can I ride on your back?', '我能骑在你背上吗？', { ride: '骑', back: '背' }], ['You are so soft and warm!', '你又软又暖和！', { soft: '软', warm: '暖和' }], ['Let’s walk around the room!', '我们在屋里走一圈吧！', { around: '绕着', room: '房间' }]] },
  dog: { t: '读对了，小狗就带你跑', l: [['Can you take me for a ride?', '你能带我兜风吗？', { take: '带', ride: '骑' }], ['Run, run! You are so fast!', '跑呀跑！你真快！'], ['You are my best friend!', '你是我最好的朋友！', { best: '最好的' }]] },
  balloon: { t: '读对了，气球就起飞', l: [['I want to go up!', '我想上去！'], ['Take me up, please!', '请带我上去！', { take: '带' }], ['Let’s fly up high!', '我们飞高高！']] },
  tape: { t: '读对了，就滑下去', l: [['I want to slide down!', '我想滑下去！'], ['Let’s go to the living room!', '我们去客厅吧！'], ['Here I go!', '我来啦！']] },
  car: { t: '读对了，小车就开动', l: [['I want to drive the car!', '我想开小汽车！'], ['Let’s go for a drive!', '我们去兜风吧！', { for: '为了', drive: '兜风' }], ['My car is very fast!', '我的车很快！']] },
  boat: { t: '读对了，小船就出发', l: [['I want to get on the boat!', '我想上船！', { get: '上', on: '到…上' }], ['The boat is ready to go!', '小船准备出发！'], ['Let’s go by boat!', '我们坐船去吧！', { by: '坐' }]] },
  slide: { t: '读对了，就能滑香蕉', l: [['Can I go down the slide?', '我能滑滑梯吗？'], ['This slide is a banana!', '这个滑梯是香蕉！'], ['I am ready to slide!', '我准备好滑了！']] },
  bubble: { t: '读对了，泡泡就飞起来', l: [['I want to fly in a bubble!', '我想坐泡泡飞！'], ['The bubble is very big!', '泡泡好大！'], ['I can fly so high!', '我能飞得好高！']] },
  v_match: { t: '读对了，火柴盒小车就开动', l: [['Let’s ride my matchbox car!', '坐我的火柴盒小车吧！', { ride: '坐' }], ['Fasten your seat belt!', '系好安全带！', { fasten: '系好', seat: '座位', belt: '带子' }], ['Where are we going today?', '我们今天去哪儿？']] },
  v_skate: { t: '读对了，滑板就出发', l: [['I can ride a skateboard!', '我会滑滑板！', { ride: '骑、滑' }], ['Watch me go!', '看我出发！', { watch: '看' }], ['Follow me, please!', '请跟我来！', { follow: '跟着' }]] },
  v_soap: { t: '读对了，肥皂船就出发', l: [['My boat is made of soap!', '我的船是肥皂做的！', { made: '做的', of: '用' }], ['It smells so good!', '它好香啊！', { smells: '闻起来' }], ['Let’s float on the water!', '我们漂在水上吧！', { float: '漂' }]] },
  v_plane: { t: '读对了，纸飞机就起飞', l: [['I am ready to take off!', '我准备好起飞了！', { take: '起', off: '飞' }], ['Let’s fly across the room!', '我们飞过这个房间吧！', { across: '穿过', room: '房间' }], ['I can see the whole house!', '我能看到整个家！', { whole: '整个', house: '房子' }]] },
  v_car: { t: '读对了，小汽车就开动', l: [['I will drive today!', '今天我来开车！', { drive: '开车' }], ['Get in the car, please!', '请上车！', { get: '进', in: '到…里' }], ['Is it far from here?', '离这里远吗？', { far: '远', from: '从' }]] },
};
// —— 交通工具：sp 速度，grip 抓地（小了会打滑），L、W 半长半宽，seat 坐的位置（高、前后），wear 每走一格掉多少耐久，at 一开始停在哪，fix 修的时候说的话 [英, 中, 逐词, 要先学的词] ——
export const VEH = {
  match: { zh: '火柴盒小车', w: 'matchbox', d: 'x_vmatch', tip: '最稳，走远路用它', sp: 9, turn: 3.4, grip: 7, L: 1.7, W: 1.15, seat: [.28, -.62], wear: .04, at: [-7.6, -2.3], part: 'x_vwheel', fix: [['I need a new wheel.', '我需要一个新轮子。', { need: '需要' }, 'wheel'], ['Can you help me fix my car?', '你能帮我修车吗？', {}, 'fix'], ['The wheel is broken.', '轮子坏了。', {}, 'wheel']] },
  skate: { zh: '纽扣滑板', w: 'skateboard', d: 'x_vskate', tip: '跑得快，跳得高，坏得也快', sp: 11, turn: 4.6, grip: 5, L: 1.55, W: .7, seat: [.66, 0], wear: .055, at: [36, 42], part: 'x_vglue', fix: [['I need some glue.', '我需要一点胶水。', { need: '需要' }, 'glue'], ['The wheel came off!', '轮子掉了！', { came: '脱', off: '落' }, 'wheel'], ['Can I use your glue?', '我能用一下你的胶水吗？', { use: '用' }, 'glue']] },
  soap: { zh: '肥皂船', w: 'soap', d: 'x_vsoap', tip: '地上能滑，水里能漂', sp: 8, turn: 3, grip: 1.7, L: 1.5, W: 1, seat: [.12, -.55], wear: .045, boat: 1, at: [36.5, -2.6], part: 'x_vtape', fix: [['My soap boat is broken.', '我的肥皂船坏了。', {}, 'broken'], ['I need some tape.', '我需要一点胶带。', { need: '需要', tape: '胶带' }, 'soap'], ['Please help me fix it.', '请帮我修好它。', {}, 'fix']] },
  plane: { zh: '纸飞机', w: 'plane', d: 'x_vplane', tip: '从台面起飞，能一直飞到客厅', sp: 11, turn: 2, grip: 4, L: 1.7, W: .9, seat: [.33, -.2], wear: .05, air: 1, at: [15, 1.6], part: 'x_vtape', fix: [['There is a hole in my plane.', '我的飞机上有个洞。', { there: '那里' }, 'hole'], ['I need some tape.', '我需要一点胶带。', { need: '需要', tape: '胶带' }, 'plane'], ['I can fix it by myself.', '我能自己修好它。', { by: '靠', myself: '我自己' }, 'fix']] },
  car: { zh: '木头小汽车', w: 'car', tip: '最结实，个头也最大', sp: 12, turn: 3, grip: 7, L: 3.5, W: 2, seat: [1.55, -1], wear: .022, at: null, part: 'x_vwheel', fix: [['My car will not start.', '我的车发动不了。', { start: '发动' }, 'car'], ['Let’s change the wheel.', '我们换个轮子吧。', { change: '换' }, 'wheel'], ['It works now!', '现在好用了！', { works: '好用' }, 'fix']] },
};
// 修车时说的话：每辆车自己的（VEH 的 fix）加上哪辆都能用的
export const FIXS = [['It is broken.', '它坏了。', {}], ['I can fix it.', '我能修好它。', {}], ['Please help me.', '请帮帮我。', {}], ['Hold it for me, please.', '请帮我扶着它。', { hold: '扶着' }], ['Push it hard!', '用力推它！', { hard: '用力' }], ['Try it again.', '再试一次。', {}], ['Be careful!', '小心点！', { careful: '小心的' }], ['I am almost done.', '我快弄好了。', { almost: '差不多', done: '完成' }], ['It looks much better now.', '现在看起来好多了。', { looks: '看起来', much: '很多', better: '更好' }], ['Do you have any glue?', '你有胶水吗？', { any: '一些' }], ['Where is the wheel?', '轮子在哪里？', {}], ['Thank you for your help.', '谢谢你帮我。', {}]];
export const FIXV = { match: [['The wheel is loose.', '轮子松了。', { loose: '松的' }], ['Put the wheel back.', '把轮子装回去。', { back: '回去' }], ['One more wheel, please.', '请再给我一个轮子。', { more: '再' }]], skate: [['It is too slow.', '它太慢了。', {}], ['Put some glue here.', '在这里涂点胶水。', {}], ['Press it down.', '把它按下去。', { press: '按' }]], soap: [['The soap is too small.', '肥皂太小了。', {}], ['There is water in my boat.', '我的船里有水。', { there: '（there is）有' }], ['Now it can float again.', '它又能漂起来了。', { float: '漂' }]], plane: [['The wing is broken.', '机翼坏了。', { wing: '翅膀、机翼' }], ['Fold the paper again.', '再把纸折一次。', { fold: '折' }], ['I want to fly again.', '我想再飞一次。', {}]], car: [['My car is too old.', '我的车太旧了。', {}], ['It makes a strange noise.', '它发出奇怪的声音。', { strange: '奇怪的', noise: '声音', makes: '发出' }], ['Let’s go for a drive!', '我们开车去兜风吧！', { drive: '兜风' }]] };
// 学完一个词，马上放进一句短话里说
export const SENT = Object.fromEntries(`apple|I eat an apple.|我吃一个苹果。
water|I drink water.|我喝水。
glass|The glass is big.|玻璃杯好大。
berry|This berry is sweet.|这颗莓果好甜。
bread|I like bread.|我喜欢面包。
cheese|I want some cheese.|我想要一些奶酪。
egg|This egg is big.|这个鸡蛋好大。
milk|I drink milk.|我喝牛奶。
cup|This is my cup.|这是我的杯子。
flower|Look at the flower.|看这朵花。
book|This is my book.|这是我的书。
banana|I like this banana.|我喜欢这根香蕉。
sugar|Sugar is sweet.|糖很甜。
bowl|The bowl is big.|碗好大。
orange|I want an orange.|我想要一个橙子。
towel|This is my towel.|这是我的毛巾。
spoon|I want a spoon.|我想要一把勺子。
cookie|I like this cookie.|我喜欢这块饼干。
lemon|I like the lemon.|我喜欢这个柠檬。
sponge|I jump on the sponge.|我在海绵上跳。
honey|Honey is very sweet.|蜂蜜很甜。
soap|I want some soap.|我想要一些肥皂。
nut|I eat a nut.|我吃一颗坚果。
sink|The sink is big.|水槽好大。
slide|I like the slide.|我喜欢这个滑梯。
jump|I can jump.|我会跳。
boat|This is my boat.|这是我的小船。
plate|I want a plate.|我想要一个盘子。
coffee|The coffee is hot.|咖啡好烫。
hat|I like my hat.|我喜欢我的帽子。
hello|Hello, my friend!|你好，我的朋友！
bye|Bye, my friend!|再见，我的朋友！
thank you|Thank you, my friend!|谢谢你，我的朋友！
please|Help me, please!|请帮帮我！
yes|Yes, I like it.|是的，我喜欢。
no|No, thank you.|不用了，谢谢。
my|You are my friend.|你是我的朋友。
like|I like you.|我喜欢你。
want|I want some water.|我想要一些水。
eat|I want to eat.|我想吃东西。
drink|I want to drink.|我想喝东西。
hungry|I am hungry.|我饿了。
hot|It is very hot.|它好烫。
cold|I am cold.|我好冷。
good|It is very good.|它很好。
help|Can you help me?|你能帮帮我吗？
look|Look at me!|看看我！
big|You are big.|你好大。
small|I am small.|我好小。
sweet|It is so sweet!|它好甜！
friend|I am your friend.|我是你的朋友。
fast|You are so fast!|你好快！
red|My hat is red.|我的帽子是红色的。
happy|I am very happy.|我很开心。
sorry|I am so sorry.|真对不起。
tape|The tape is long.|卷尺好长。
cat|I like the cat.|我喜欢这只猫。
dog|This dog is my friend.|这只小狗是我的朋友。
shoe|This shoe is big.|这只鞋好大。
key|This is my key.|这是我的钥匙。
balloon|I like the balloon.|我喜欢这个气球。
rug|The rug is soft.|地毯软软的。
table|The table is big.|桌子好大。
remote|I want the remote.|我想要遥控器。
phone|This is my phone.|这是我的手机。
clock|Look at the clock.|看看闹钟。
candy|I want some candy.|我想要一些糖果。
sofa|I sit on the sofa.|我坐在沙发上。
pillow|My pillow is soft.|我的枕头软软的。
lamp|I like this lamp.|我喜欢这盏灯。
plant|The plant is big.|这盆植物好大。
basket|Look in the basket.|看看篮子里。
shelf|Look at the shelf.|看看书架。
ball|The ball is big.|球好大。
block|This block is red.|这块积木是红色的。
car|I like this car.|我喜欢这辆小汽车。
crayon|My crayon is red.|我的蜡笔是红色的。
drum|I like the drum.|我喜欢这个小鼓。
bear|The bear is soft.|小熊软软的。
box|The box is big.|箱子好大。
toothpick|I have a toothpick.|我有一根牙签。
pencil|I have a pencil.|我有一支铅笔。
fork|I want a fork.|我想要一把叉子。
button|The button is small.|纽扣很小。
bottle cap|I have a bottle cap.|我有一个瓶盖。
thimble|I like my thimble.|我喜欢我的顶针。
acorn|The acorn is small.|橡果很小。
paper boat|I have a paper boat.|我有一只纸船。
tea bag|The tea bag is big.|茶包好大。
leaf|I like this leaf.|我喜欢这片叶子。
sock|This sock is big.|这只袜子好大。
matchbox|I have a matchbox.|我有一个火柴盒。`.split('\n').map(l => { const [w, en, zh] = l.split('|'); return [w, [en, zh]]; }));

// 日常对话里的新词（chat.js）
Object.assign(W, W2); Object.assign(SENT, SENT2); for (const k in GL2) GL[k] ??= GL2[k];

// 卧室和书房的新词（dend.js）
for (const z in DZ) for (const w in DZ[z]) { const { zh, tip, alt, say } = DZ[z][w]; W[w] ??= { zh, use: 1, tip, alt }; SENT[w] ??= say; }
for (const w in MORE) { const { zh, tip, alt, say } = MORE[w]; W[w] ??= { zh, use: 1, tip, alt }; SENT[w] ??= say; } for (const k in GLT) GL[k] ??= GLT[k]; // 点餐时教的词
