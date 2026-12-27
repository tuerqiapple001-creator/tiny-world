// 切菜的大人物说的话：[英, 中, 特别要解释的词]
export const MURMUR = [
  ['I am making soup for dinner.', '我在做晚饭喝的汤。', { making: '在做' }], ['I can chop very fast.', '我切菜切得很快。', { chop: '切', fast: '快' }], ['This carrot is very fresh.', '这根胡萝卜很新鲜。', { fresh: '新鲜' }], ['It smells so good.', '闻起来真香。', { smells: '闻起来' }],
  ['I need a little salt.', '我需要一点盐。', { little: '一点' }], ['What time is it now?', '现在几点了？', { time: '时间', now: '现在' }], ['The kids will be home soon.', '孩子们快到家了。', { kids: '孩子们', soon: '很快' }], ['I am a little tired today.', '我今天有点累。', { little: '有点' }],
  ['Be careful with the knife.', '用刀要小心。', { careful: '小心' }], ['Who ate my cookie?', '谁吃了我的饼干？', { ate: '吃了' }], ['I love cooking at home.', '我喜欢在家做饭。', { love: '很喜欢', cooking: '做饭' }], ['It is cold outside.', '外面很冷。', { outside: '外面' }],
  ['Dinner is almost ready.', '晚饭快好了。', { almost: '快要' }], ['Where did I put my phone?', '我把手机放哪儿了？', { put: '放' }], ['I should call my mom tonight.', '今晚我该给妈妈打个电话。', { should: '应该', mom: '妈妈', tonight: '今晚' }], ['Do you want some soup?', '你想喝点汤吗？', {}],
];
export const HELLO = [['I am home!', '我回来啦！'], ['Time to cook!', '该做饭了！']], BYE = [['Time for a break. See you!', '休息一下。待会儿见！'], ['I will be right back.', '我马上回来。']];
export const LOOK = [['Hmm? What was that?', '嗯？什么声音？'], ['Did something move?', '是不是有东西动了？']], TOY = [['Oh, it is just a toy.', '哦，只是个玩具。'], ['What a cute little toy!', '好可爱的小玩具！']], SAW = [['Oh my! You can move!', '天哪！你会动！'], ['Wait. Are you alive?', '等等，你是活的吗？']], NVM = [['Maybe I need some sleep.', '也许我该睡一觉了。']], NEAR = [['Careful, little one!', '小心，小家伙！']];
// 被看见以后可以怎么回答：[你说, 中, 她回, 中]
export const REPLY = [['Hello! I am your little friend.', '你好！我是你的小朋友。', 'Nice to meet you, little friend!', '很高兴认识你，小朋友！', { little: '小小的' }], ['Please do not tell anyone.', '请别告诉别人。', 'Okay. It is our secret.', '好，这是我们的秘密。', { tell: '告诉', anyone: '任何人' }], ['I am very small but I can help.', '我很小，但我能帮忙。', 'That is so sweet of you!', '你真贴心！', { but: '但是', help: '帮忙' }]];
// 滚走的菜：她喊的话；你捡起来时、交给她时说的话
export const DROP = {
  carrot: { zh: '胡萝卜', cry: ['Oh no! My carrot is rolling away!', '糟了！我的胡萝卜滚走了！'], give: ['Here is your carrot!', '你的胡萝卜在这里！'] },
  tomato: { zh: '番茄', cry: ['Oops! Where is my tomato?', '哎呀！我的番茄去哪儿了？'], give: ['I found your tomato!', '我找到你的番茄了！', { found: '找到了' }] },
  mushroom: { zh: '蘑菇', cry: ['Wait! Come back, little mushroom!', '等等！小蘑菇，快回来！'], give: ['This mushroom is for you.', '这个蘑菇给你。'] },
  garlic: { zh: '大蒜', cry: ['Where did the garlic go?', '大蒜滚到哪儿去了？'], give: ['The garlic was over there.', '大蒜刚才在那边。', { was: '是、在', over: '在那边' }] },
};
export const THANKS = [['Thank you so much!', '太谢谢你了！'], ['You are a great helper!', '你真是个好帮手！'], ['What would I do without you?', '没有你我可怎么办？']], OTHER = ['Never mind. I have another one.', '没关系，我还有一个。'];
export const COOK = [...MURMUR, ...HELLO, ...BYE, ...LOOK, ...TOY, ...SAW, ...NVM, ...NEAR, ...THANKS, OTHER, ...REPLY.map(r => r.slice(2)), ...Object.values(DROP).map(d => d.cry)], COOKME = [...REPLY, ...Object.values(DROP).map(d => d.give), ...MURMUR];
