// 花园和浴室的内容：单词、玩法、小动物、进出路线、真人站的地方。坐标是网页坐标；at 和 data.js 的 W 一样是 [x, -z, 高, 半径]
import './ttownd.js'; import * as DD from './dend.js';
export const ZW = { garden: {
  garden: { zh: '花园', at: [9.5, 66, -69.5, 5], s: 8, tip: '重音在前面：GAR-den', alt: ['gardens', 'guard in'], say: ['Welcome to the garden!', '欢迎来到花园！'] },
  mushroom: { zh: '蘑菇', at: [1.5, 81, -61.5, 5], s: 9, tip: '重音在前面：MUSH-room', alt: ['mushrooms', 'much room'], say: ['Hide under the mushroom!', '躲到蘑菇下面！'] },
  anthill: { zh: '蚂蚁的家', at: [22.4, 96.5, -61, 9], s: 10, tip: 'ANT + hill，两个小词连起来', alt: ['ant hill', 'ant hills', 'anthills'], say: ['May I come in, please?', '请问我可以进来吗？'] },
  daisy: { zh: '雏菊', at: [7.4, 96, -67, 4], s: 8, tip: 's 读 z：DAY-zee', alt: ['daisies', 'daisy flower', 'days he'], say: ['This daisy is for you.', '这朵雏菊送给你。'] },
  dandelion: { zh: '蒲公英', at: [5.4, 89.5, -67, 3], s: 8, tip: '分三拍：DAN-de-lion', alt: ['dandelions', 'dandy lion', 'dandy line'], say: ['Hold on tight!', '抓紧了！'] },
  strawberry: { zh: '草莓', at: [22, 78.9, -66, 4], s: 6, tip: '重音在前面：STRAW-berry', alt: ['strawberries', 'straw berry'], say: ['It smells so sweet.', '闻起来好甜。'] },
  sunflower: { zh: '向日葵', at: [59.3, 243, -66, 9], s: 30, tip: 'SUN + flower', alt: ['sunflowers', 'sun flower'], say: ['The sunflower is very tall.', '向日葵好高。'] },
  stone: { zh: '石头', at: [-18, 88, -68, 5], s: 6, tip: 'o 拉长，词尾 n 收住', alt: ['stones', 'stoned'], say: ['Jump from stone to stone.', '从一块石头跳到另一块。'] },
  grass: { zh: '草', at: [24, 60, -68.5, 8], s: 8, tip: 'gr 连着读，词尾 s 别丢', alt: ['grasses', 'glass'], say: ['Where are you hiding?', '你躲在哪里？'] },
  hose: { zh: '水管', at: [11, 66, -68, 5], s: 8, tip: 's 读 z，和 nose 押韵', alt: ['hoses', 'hows', "ho's"], say: ['Let us slide down the hose!', '我们从水管上滑下去吧！'] },
  pumpkin: { zh: '南瓜', at: [88, 65, -57, 8], s: 14, tip: '重音在前面：PUMP-kin', alt: ['pumpkins', 'bumpkin'], say: ['What a big pumpkin!', '好大的南瓜！'] },
  cabbage: { zh: '卷心菜', at: [123, 64.6, -64, 7], s: 9, tip: '重音在前面：CAB-bage', alt: ['cabbages', 'cabbidge'], say: ['I grow cabbages here.', '我在这里种卷心菜。'] },
  carrot: { zh: '胡萝卜', at: [92, 46.5, -67, 8], s: 14, tip: '重音在前面：CAR-rot', alt: ['carrots', 'carat', 'karat'], say: ['Pull up the carrot!', '把胡萝卜拔出来！'] },
  tomato: { zh: '西红柿', at: [113, 46.5, -67, 7], s: 20, tip: '重音在中间：to-MA-to', alt: ['tomatoes', 'tomatos'], say: ['The tomatoes are red now.', '西红柿现在红了。'] },
  picnic: { zh: '野餐', at: [-88, 61, -68.3, 12], s: 24, tip: '重音在前面：PIC-nic', alt: ['picnics', 'pick nick'], say: ['Let us have a picnic!', '我们来野餐吧！'] },
  sandwich: { zh: '三明治', at: [-94, 55, -64.6, 7], s: 10, tip: '重音在前面：SAND-wich', alt: ['sandwiches', 'sand which'], say: ['Can I have a bite?', '我可以吃一口吗？'] },
  watermelon: { zh: '西瓜', at: [-102, 69.6, -59, 8], s: 12, tip: 'WA-ter 加 MEL-on', alt: ['watermelons', 'water melon'], say: ['Watermelon is my favorite.', '西瓜是我的最爱。'] },
  tulip: { zh: '郁金香', at: [48, 128, -58, 9], s: 16, tip: '重音在前面：TU-lip', alt: ['tulips', 'two lips'], say: ['The red one is mine.', '红色的那朵是我的。'] },
  pot: { zh: '花盆', at: [64, 149, -58, 10], s: 14, tip: '短短的 o，词尾 t 收住', alt: ['pots', 'part', 'port'], say: ['Put it in the pot.', '把它放进花盆里。'] },
  pond: { zh: '池塘', at: [-60, 128, -69, 14], s: 30, tip: '短短的 o，词尾 nd 连着', alt: ['ponds', 'pound'], say: ['The pond is so quiet.', '池塘好安静。'] },
  lily: { zh: '睡莲', at: [-83, 131, -68, 9], s: 10, tip: '两个 l，舌尖都要碰到上牙', alt: ['lilies', 'lilly', 'lily pad'], say: ['Jump on the lily pad!', '跳到睡莲叶子上！'] },
  tree: { zh: '树', at: [123, 226, -65, 24], s: 60, tip: 'tr 像 chr，ee 拉长', alt: ['trees', 'three', 'free'], say: ['Who lives in the tree?', '谁住在树里？'] },
  log: { zh: '木头', at: [-50.6, 208, -59, 12], s: 20, tip: '短短的 o，词尾 g 轻轻收', alt: ['logs', 'lock', 'lodge'], say: ['Walk through the log.', '从木头里走过去。'] },
  fence: { zh: '篱笆', at: [10, 250, -67, 14], s: 40, tip: '开头咬嘴唇，词尾 s 别丢', alt: ['fences', 'fans', 'fends'], say: ['Look over the fence.', '看看篱笆那边。'] },
  ladybug: { zh: '瓢虫', live: 1, at: [16, 74, -67, 3], s: 5, tip: '重音在前面：LA-dy-bug', alt: ['ladybugs', 'lady bug'], say: ["Let's go for a ride!", '我们去兜风吧！'] },
  frog: { zh: '青蛙', live: 1, at: [-46, 118, -67, 3], s: 5, tip: 'fr 连着读，词尾 g 轻轻收', alt: ['frogs', 'fog', 'fraud'], say: ['Jump over the water!', '跳过水面！'] },
  snail: { zh: '蜗牛', live: 1, at: [2, 112, -67, 3], s: 5, tip: 'sn 连着读，中间像 nail', alt: ['snails', 'nail', 'smell'], say: ['Can I get on, please?', '请问我可以上来吗？'] },
  butterfly: { zh: '蝴蝶', live: 1, at: [30, 88, -67, 3], s: 5, tip: 'BUT-ter 加 fly', alt: ['butterflies', 'butter fly'], say: ['Come here, little butterfly.', '过来，小蝴蝶。'] }
}, bath: {
  bathroom: { zh: '浴室', at: [243, -110, -44, 6], s: 9, tip: 'th 要咬舌尖：BATH-room', alt: ['bathrooms', 'bath room', 'bedroom'], say: ['This is a big bathroom.', '这是一间很大的浴室。'] },
  bathtub: { zh: '浴缸', at: [368, -100, -43, 14], s: 40, tip: 'BATH + tub，th 咬舌尖', alt: ['bathtubs', 'bath tub'], say: ['The bathtub is like a sea.', '浴缸像一片大海。'] },
  bubble: { zh: '泡泡', at: [385, -68, -20, 9], s: 10, tip: '两个 b 都要出声', alt: ['bubbles', 'double', 'pebble'], say: ['Pop the big one!', '戳破那个大的！'] },
  faucet: { zh: '水龙头', at: [395, -38, -13, 8], s: 12, tip: '重音在前面：FAU-cet', alt: ['faucets', 'forcet', 'fosset'], say: ['Turn off the water!', '把水关掉！'] },
  shampoo: { zh: '洗发水', at: [417, -67, -13, 4], s: 12, tip: '重音在后面：sham-POO', alt: ['shampoos', 'sham poo'], say: ['Press the shampoo bottle.', '按一下洗发水瓶子。'] },
  cabinet: { zh: '柜子', at: [338, -50, -43, 14], s: 30, tip: '分三拍：CAB-i-net', alt: ['cabinets', 'cabin it'], say: ['Open the cabinet, please.', '请打开柜子。'] },
  mirror: { zh: '镜子', at: [338, -36, -7, 14], s: 34, tip: '重音在前面：MIR-ror', alt: ['mirrors', 'mira', 'near'], say: ['I look happy today.', '我今天看起来很开心。'] },
  toothbrush: { zh: '牙刷', at: [323, -41, -8, 4], s: 10, tip: 'TOOTH + brush，th 咬舌尖', alt: ['toothbrushes', 'tooth brush'], say: ['Brush your teeth.', '刷牙。'] },
  toothpaste: { zh: '牙膏', at: [353, -43, -8, 4], s: 8, tip: 'TOOTH + paste', alt: ['tooth paste', 'toothpastes'], say: ['Do not step on the toothpaste!', '别踩牙膏！'] },
  toilet: { zh: '马桶', at: [262, -62, -43, 14], s: 30, tip: '重音在前面：TOI-let', alt: ['toilets', 'toy let'], say: ['Please close the lid.', '请盖上盖子。'] },
  washer: { zh: '洗衣机', at: [284, -60, -43, 12], s: 34, tip: 'sh 噘嘴，词尾 er 卷舌', alt: ['washers', 'washing machine', 'watcher'], say: ['The washer is so loud!', '洗衣机好吵！'] },
  laundry: { zh: '要洗的衣服', at: [310, -170, -43, 13], s: 22, tip: 'au 张大嘴：LAUN-dry', alt: ['laundries', 'laundry basket'], say: ['Jump into the laundry!', '跳进脏衣服堆里！'] },
  mat: { zh: '地垫', at: [340, -88, -44.7, 14], s: 30, tip: '嘴巴张大，词尾 t 收住', alt: ['mats', 'matt', 'met'], say: ['The mat is soft and warm.', '地垫又软又暖。'] },
  stool: { zh: '凳子', at: [299, -72, -43, 10], s: 16, tip: 'st 连着读，oo 拉长', alt: ['stools', 'tool', 'still'], say: ['Climb up the stool.', '爬上凳子。'] },
  slipper: { zh: '拖鞋', at: [318, -119, -42, 9], s: 12, tip: '重音在前面：SLIP-per', alt: ['slippers', 'slip her', 'flipper'], say: ['Hide in the slipper!', '躲到拖鞋里！'] },
  scale: { zh: '体重秤', at: [268, -136, -43, 9], s: 14, tip: 'sc 读 sk，a 读长音', alt: ['scales', 'skill', 'sale'], say: ['How heavy am I?', '我有多重？'] },
  tissue: { zh: '纸巾', at: [283, -106, -41, 7], s: 10, tip: 'ss 读 sh：TI-shoo', alt: ['tissues', 'tish you', 'toilet paper'], say: ['Roll the tissue!', '滚动纸巾！'] },
  bucket: { zh: '水桶', at: [376, -146, -43, 9], s: 20, tip: '重音在前面：BUCK-et', alt: ['buckets', 'bouquet', 'pocket'], say: ['Fill the bucket with water.', '把水桶装满水。'] },
  comb: { zh: '梳子', at: [333, -149, -44.5, 7], s: 10, tip: '词尾 b 不出声，和 home 押韵', alt: ['combs', 'come', 'calm'], say: ['Comb your hair.', '梳梳头发。'] },
  door: { zh: '门', at: [356, -194, -43, 18], s: 60, tip: '词尾 r 卷舌', alt: ['doors', 'dough', 'though'], say: ['Knock on the door.', '敲敲门。'] },
  duck: { zh: '小黄鸭', live: 1, at: [404, -96, -21, 4], s: 6, tip: '短短的 u，词尾 k 出声', alt: ['ducks', 'dock', 'dark'], say: ['Swim faster, please!', '请游快一点！'] },
  fish: { zh: '鱼', live: 1, at: [392, -90, -22, 3], s: 4, tip: '开头咬嘴唇，词尾 sh 噘嘴', alt: ['fishes', 'fee', 'fitch'], say: ['Catch me if you can!', '来追我呀！'] }
} };
// 厨房和客厅已经有的词，这里也能碰到，只要多一个位置
export const ALSO = { garden: { leaf: [22.6, 77, -66], basket: [-74, 69, -52], cup: [-85.5, 50, -64] }, bath: { soap: [286, -132, -43], sponge: [358, -126, -42], towel: [366, -83, -30], plant: [374.5, -49.5, -10], cup: [323, -41, -5] } };
// 小动物：critter.js 的名字、家的中心、活动半径、大小
export const LIVE = { garden: [['ladybug', { x: 16, z: -74, r: 9 }], ['frog', { x: -44, z: -116, r: 9 }], ['snail', { x: 2, z: -112, r: 14 }], ['butterfly', { x: 30, z: -88, r: 12, h: 4 }], ['butterfly2', { x: -14, z: -84, r: 12, h: 5 }], ['butterfly', { x: 48, z: -126, r: 14, h: 6, s: .85 }], ['fish', { x: -86, z: -142, r: 20 }], ['fish', { x: -92, z: -150, r: 18, s: .8 }], ['duck', { x: -66, z: -140, r: 12 }], ['duckling', { x: -62, z: -143, r: 10 }], ['duckling', { x: -69, z: -145, r: 10 }], ['frog', { x: -34, z: -152, r: 6, s: 1.4 }]],
  bath: [['duck', { x: 402, z: 96, r: 9 }], ['duckling', { x: 406, z: 90, r: 9 }], ['duckling', { x: 398, z: 92, r: 9 }], ['fish', { x: 392, z: 92, r: 12 }], ['fish', { x: 398, z: 74, r: 10, s: .8 }]] };
// 进出：slide 是从厨房窗台滑下来的整条路（garden.js 里也有，meta.slide），start 是到了以后站的地方
export const DOOR = { garden: { start: [9.5, -64], face: Math.PI, up: { x: 5.4, z: -89.5, y: -58.6, zh: '蒲公英', say: ['Hold on tight!', '抓紧了！'], to: '厨房窗台' }, down: ['Let us slide down the hose!', '我们从水管上滑下去吧！'] }, bath: { start: [243, 110], hole: [223, 110], face: -Math.PI / 2 } };
// 正常大小的真人站的地方：脚踩的点、脸朝哪、手在哪。模型和动作在 person.js
export const GIANT = { garden: { x: 98, z: -158, face: -Math.PI * .75, hand: [84, -36, -146], does: '拿水壶浇花，水滴落在 aim 一圈，走近了要躲到蘑菇或花盆下面', aim: [64, -149, 12] }, bath: { x: 337.8, z: 60.6, face: Math.PI, does: '裹着浴袍对着镜子刷牙，刷一阵停一阵' } };
// 每样东西怎么玩（主线程按这个接）
export const PLAY = { garden: [
  { w: 'ladybug', act: 'ride', zh: '骑上去，在花园里跑；点一下张开翅膀低飞 3 秒' }, { w: 'snail', act: 'ride', zh: '慢慢走的公共汽车，沿小路绕一圈，随时能下' }, { w: 'frog', act: 'ride', zh: '坐在背上，说一次跳一次，能跳上荷叶' }, { w: 'mushroom', act: 'bounce', zh: '伞面是蹦床，越跳越高；伞下面能躲雨', k: 1.7 },
  { w: 'anthill', act: 'enter', zh: '从门走进去，里面有桌子、小床和粮仓；帮搬搬把饼干滚回家' }, { w: 'dandelion', act: 'fly', zh: '抓住一颗绒毛飞回厨房窗台' }, { w: 'lily', act: 'float', zh: '荷叶踩上去会往下沉一点再浮起来' }, { w: 'hose', act: 'slide', zh: '沿 meta.slide 坐着滑下来' }, { w: 'carrot', act: 'pull', zh: '说对就拔出来，弹到半空' }, { w: 'pumpkin', act: 'shake', zh: '敲一敲咚咚响，能当鼓' }, { w: 'watermelon', act: 'eat', zh: '咬一口，跑快 10 秒' }, { w: 'sandwich', act: 'eat', zh: '咬一口，恢复体力' }, { w: 'butterfly', act: 'call', zh: '说对了，停到头顶上跟着飞一会儿' } ],
bath: [
  { w: 'duck', act: 'ride', zh: '骑着在浴缸里游，两只小的跟在后面' }, { w: 'fish', act: 'race', zh: '和小鱼比赛，谁先绕浴缸一圈' }, { w: 'towel', act: 'climb', zh: '从地上顺着毛巾爬到缸沿' }, { w: 'bubble', act: 'bounce', zh: '泡沫山上踩着往上跳；说对就钻进泡泡飘起来', k: 1.4 }, { w: 'faucet', act: 'turn', zh: '推红蓝把手，水变大变小' }, { w: 'shampoo', act: 'bounce', zh: '踩压嘴，喷出一串泡泡', k: 1.2 }, { w: 'toothpaste', act: 'squash', zh: '踩上去会挤出来' }, { w: 'soap', act: 'slide', zh: '当滑板，地上一滑很远' }, { w: 'tissue', act: 'roll', zh: '推着滚，拉出一条长纸路' }, { w: 'scale', act: 'stand', zh: '站上去亮数字，学 heavy 和 light' }, { w: 'slipper', act: 'enter', zh: '钻进去躲猫猫' }, { w: 'laundry', act: 'bounce', zh: '跳进衣服堆', k: 1.3 }, { w: 'bucket', act: 'shake', zh: '里面说话有回声，练整句' } ] };

// 卧室和书房在 dend.js
for (const [a, b] of [[ZW, DD.ZW], [ALSO, DD.ALSO], [LIVE, DD.LIVE], [DOOR, DD.DOOR]]) Object.assign(a, b);
