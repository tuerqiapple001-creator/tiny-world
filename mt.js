// 课文英译中：全在这台手机里做，不用 Claude、不用账号，句子不上传。
// 先查核过的句子和常用课堂话；没有的用火狐浏览器自带的那个翻译模型（第一次点了才下载）。机器翻的都能改，拿不准的标出来
import { pull } from './get.js'; import { K } from './vocab.js'; import { meanings } from './words.js'; import { gunzipSync } from './fflate.js';
const FILES = {"mt0":["1fee90f3bd",3537297],"mt1":["9575c45663",10490918],"mt2":["62bc537ac3",10877022],"mt3":["8a07ecd5fc",11993286],"mt4":["d0945db498",11134126]}, SIZE = 43849787; // pack.py
const PHR = `Sure|好的
Of course|当然
OK|好的
All right|好的
No problem|没问题
Here you are|给你
Here it is|给你
There you are|给你
You're welcome|不客气
You are welcome|不客气
That's all right|没关系
That's OK|没关系
It's OK|没关系
Never mind|没关系
Not at all|不客气
My pleasure|不客气
It doesn't matter|没关系
I'm fine|我很好
I'm fine, thank you|我很好，谢谢你
I'm fine, thanks|我很好，谢谢
I'm fine too|我也很好
I'm very well, thank you|我很好，谢谢你
Fine, thank you|我很好，谢谢你
Fine, thanks|我很好，谢谢
Very well, thanks|很好，谢谢
Not bad|还不错
How do you do|你好
How are you|你好吗
How are you today|你今天好吗
How are you doing|你最近好吗
Nice to meet you|很高兴认识你
Nice to meet you, too|我也很高兴认识你
Nice to see you|很高兴见到你
Nice to see you again|很高兴再次见到你
Good to see you|很高兴见到你
Good morning|早上好
Good afternoon|下午好
Good evening|晚上好
Good night|晚安
Good morning, class|同学们早上好
Good morning, boys and girls|同学们早上好
Goodbye|再见
Bye|再见
Bye-bye|再见
See you|再见
See you later|待会儿见
See you tomorrow|明天见
See you soon|回头见
See you then|到时候见
Hello|你好
Hi|你好
Welcome|欢迎
Welcome back|欢迎回来
Welcome back to school|欢迎回到学校
Welcome to our school|欢迎来到我们学校
Come in|请进
Come in, please|请进
Please come in|请进
Sit down|坐下
Sit down, please|请坐
Please sit down|请坐
Stand up|起立
Stand up, please|请起立
Come on|加油
Come here|过来
Go on|继续
Hurry up|快点
Watch out|小心
Look out|小心
Be careful|小心
Take care|多保重
Wait a minute|等一下
Wait a moment|等一下
Just a minute|等一下
Just a moment|请稍等
Hold on|等一下
Let me see|让我看看
Let me have a look|让我看看
Let me try|让我试试
Have a try|试一试
Try again|再试一次
Have a look|看一看
Good idea|好主意
That's a good idea|好主意
What a good idea|真是个好主意
Great idea|好主意
Sounds good|听起来不错
That sounds good|听起来不错
That sounds great|听起来很棒
That's great|太好了
That's right|对了
That's wrong|不对
You're right|你说得对
I think so|我也这样认为
I don't think so|我不这样认为
I agree|我同意
Me too|我也是
Me, too|我也是
I see|我明白了
I know|我知道
I don't know|我不知道
I'm not sure|我不确定
Really|真的吗
Great|太棒了
Super|太棒了
Cool|真酷
Wow|哇
Oh dear|哎呀
Oh no|哦，不
Oops|哎呀
Yummy|真好吃
Yum|真好吃
Hooray|好哇
Good for you|你真棒
Good job|做得好
Well done|做得好
Good boy|好孩子
Good girl|好孩子
Congratulations|恭喜你
Cheer up|振作起来
Good luck|祝你好运
Good luck to you|祝你好运
Have fun|玩得开心
Have a good time|玩得开心
Have a nice day|祝你今天愉快
Have a good trip|祝你旅途愉快
Happy birthday|生日快乐
Happy birthday to you|祝你生日快乐
Happy New Year|新年快乐
Merry Christmas|圣诞快乐
The same to you|也祝你一样
Thank you|谢谢你
Thanks|谢谢
Thank you very much|非常感谢
Thank you so much|非常感谢
Thanks a lot|多谢
Many thanks|多谢
Thanks for your help|谢谢你的帮助
Thank you for your help|谢谢你的帮助
Thank you all the same|还是要谢谢你
I'm sorry|对不起
Sorry|对不起
I'm so sorry|非常抱歉
I'm sorry to hear that|听到这个消息我很难过
Excuse me|打扰一下
Pardon|请再说一遍
What's wrong|怎么了
What's wrong with you|你怎么了
What's the matter|怎么了
What's the matter with you|你怎么了
What's up|怎么了
What happened|发生什么事了
Are you OK|你还好吗
Are you all right|你还好吗
Guess what|你猜怎么着
Guess|猜一猜
What about you|你呢
How about you|你呢
And you|你呢
Your turn|轮到你了
It's your turn|轮到你了
It's my turn|轮到我了
Can I help you|需要帮忙吗
May I help you|需要帮忙吗
What can I do for you|需要帮忙吗
How much is it|多少钱
How much are they|它们多少钱
I'll take it|我买了
Here's your change|找您的零钱
Anything else|还要别的吗
What time is it|现在几点了
What's the time|现在几点了
What day is it today|今天星期几
What day is today|今天星期几
What's the date today|今天是几月几号
What's the weather like today|今天天气怎么样
What's the weather like|天气怎么样
How's the weather|天气怎么样
How's the weather today|今天天气怎么样
How old are you|你几岁了
Where are you from|你来自哪里
What's your name|你叫什么名字
What does he do|他是做什么工作的
What does she do|她是做什么工作的
What do you do|你是做什么工作的
What's this|这是什么
What's that|那是什么
Who's that|那是谁
Who's this|这是谁
It was great fun|真好玩
It's great fun|真好玩
It's fun|真有趣
How nice|真好
How beautiful|真漂亮
How cute|真可爱
It's delicious|真好吃
I'm hungry|我饿了
I'm thirsty|我渴了
Help yourself|请随便吃
Can I have a look|我能看一看吗
Long time no see|好久不见
This way, please|请这边走
Follow me|跟我来
Let's go|我们走吧
Let's start|我们开始吧
Let's play|我们一起玩吧
Time's up|时间到了
It's time to go|该走了
Yes, please|好的，谢谢
No, thanks|不用了，谢谢
No, thank you|不用了，谢谢你
Yes, I do|是的
No, I don't|不
Yes, I am|是的，我是
No, I'm not|不，我不是
Yes, it is|是的
No, it isn't|不，不是
Yes, I can|是的，我会
No, I can't|不，我不会
Yes, of course|当然可以
Not I|不是我
Not me|不是我
Once upon a time|从前`;
export const MB = 50;
const hz = t => t.replace(/[^\u4e00-\u9fff]/g, ''), key = s => s.toLowerCase().replace(/[‘’]/g, "'").replace(/[^a-z0-9']+/g, ' ').trim();
let REF = null; const ref = SENT => { if (REF) return REF; REF = new Map(); for (const k in K) if (K[k][1] && K[k][2]) REF.set(key(K[k][1]), K[k][2]); for (const k in SENT || {}) if (SENT[k]?.[1]) REF.set(key(SENT[k][0]), SENT[k][1]); for (const l of PHR.split('\n')) { const [e, z] = l.split('|'); if (z) REF.set(key(e), z); } return REF; };
// 半角标点换成中文标点；中文之间不留空格
const punct = z => z.replace(/([\u3400-\u9fff”》）0-9A-Za-z%])\s*([,!?;:])(?=\s|[\u3400-\u9fff“"”]|$)/g, (m, a, p) => a + '，！？；：'[',!?;:'.indexOf(p)]).replace(/\.\.\.|…+/g, '……').replace(/([\u3400-\u9fff])\.(?=\s|$)/g, '$1。').replace(/\s*([，。！？；：、])\s*/g, '$1').replace(/([\u3400-\u9fff])\s+(?=[\u3400-\u9fff])/g, '$1').trim();
// 一格里有几句就拆开翻，常用话更容易对上
export const split = t => (t.replace(/\s+/g, ' ').trim().match(/(?:\b(?:Mr|Mrs|Ms|Dr|St|No)\.|[^.!?])+(?:[.!?]+["”’']?|$)/g) || []).map(x => x.trim()).filter(x => /[A-Za-z0-9]/.test(x));
const END = { '!': '！', '?': '？' }, end = e => { const m = e.match(/([.!?])["”’']*$/); return m ? END[m[1]] || '。' : ''; };
// —— 人名 —— 中文写法猜不了（Wenwen 是雯雯还是文文），原样留英文；翻的时候先换成模型认识的名字，不然会翻乱
const FIRST = 'adam alan alex alice amy andy angela ann anna anne annie barry becky ben betty bill billy bob bobby brian candy carl carol cathy charlie chris cindy daisy daniel danny david denny diana eddie ella emily emma eric eva frank fred gary gina grace harry helen henry jack jackie james jane janet jason jeff jenny jerry jessica jill jim jimmy joe john johnny joy judy julia kate kathy kelly ken kevin kim kitty lily linda lisa liz lucy lulu lynn maggie maria mark martin mary max maggie mia michael mike millie molly nancy neil nick nina oliver pam pat paul peter polly robin rose ruby sally sam sandy sara sarah simon sophie steve steven sue susan ted tim timmy tina toby tom tommy tony tracy vicky victor wendy will yang zoe zoom binbin lingling amber leo jay coco'.split(' '), FN = new Set(FIRST), WORDY = new Set('will rose mark bill frank joy grace max pat daisy lily ruby candy kitty may robin sandy jack'.split(' '));
const PY = new Set('li wang zhang liu chen yang zhao huang zhou wu xu sun hu zhu gao lin he guo ma luo liang song zheng xie han tang feng yu dong xiao cheng cao yuan deng xu fu shen zeng peng lv su lu jiang cai jia ding wei xue ye yan pan du dai xia zhong tian ren fan fang shi yao tan liao zou xiong jin hao kong bai cui kang mao qiu qin gu hou shao meng long wan duan qian yin yi chang qiao he lai gong wen'.split(' '));
const CAP = new Set('i monday tuesday wednesday thursday friday saturday sunday january february march april may june july august september october november december english chinese china american america england britain british uk usa us australia australian canada canadian japan japanese france french germany german russia russian india indian italy italian egypt korea korean new york london paris sydney beijing shanghai guangzhou shenzhen hangzhou nanjing hong kong macao taiwan xinjiang tibet hainan sichuan guilin harbin suzhou chengdu dalian qingdao kunming lhasa wuhan great wall palace museum summer forbidden city tower bridge spring festival mid-autumn dragon boat lantern christmas easter halloween thanksgiving day eve year mr mrs ms miss dr sir madam mum mom dad mummy mommy daddy grandma grandpa grandmother grandfather father mother uncle aunt santa claus tv pe pc it ok cd dvd ufo wow oh ah hey hi hello earth sun moon mars yangtze river yellow lake west mount mountain sea ocean street road park school hospital hotel restaurant zoo cinema class grade unit lesson maths math music art science chinese europe asia africa asian european olympic games internet father\'s mother\'s children\'s teachers\' women\'s national tree planting qingming double ninth'.split(' '));
const SUB = { f: [['Amy', '艾米'], ['Mary', '玛丽']], m: [['Tom', '汤姆'], ['Jack', '杰克']] };
export function names(t) { // → [换好的句子, [[原名, 中文替身], …]]
  const T = [...t.matchAll(/[A-Z][a-z]+(?:[A-Z][a-z]+)?/g)].map(m => ({ w: m[0], i: m.index, l: m[0].toLowerCase(), head: /(^|[.!?:]\s*|["“‘]\s*|^['’])$/.test(t.slice(0, m.index)), mr: /\b(Mr|Mrs|Ms|Miss|Dr)\.?\s$/.test(t.slice(0, m.index)) })), out = [];
  for (let k = 0; k < T.length; k++) { const a = T[k], b = T[k + 1], near = b && b.i === a.i + a.w.length + 1 && t[b.i - 1] === ' ', odd = o => !CAP.has(o.l) && !meanings(o.l).length;
    if (a.mr) continue; if (/^Big Ben\b/.test(t.slice(a.i))) { k++; continue; } if (near && PY.has(a.l) && !CAP.has(b.l) && (odd(b) || !FN.has(a.l))) { out.push([a.i, b.i + b.w.length]); k++; continue; }
    if (CAP.has(a.l)) continue; if (FN.has(a.l) ? !(a.head && WORDY.has(a.l)) || /^,? (is|has|likes|loves|can|and|says|goes|gets|wants|was|went)\b|^'s\b/.test(t.slice(a.i + a.w.length)) : a.head ? odd(a) : true) { let e = a.i + a.w.length; if (near && !CAP.has(b.l) && (odd(b) || FN.has(b.l))) { e = b.i + b.w.length; k++; } out.push([a.i, e]); } }
  if (!out.length) return [t, []]; const f = /\b(she|her|hers|sister|mum|girl|mother)\b/i.test(t), Q = f ? [...SUB.f, ...SUB.m] : [...SUB.m, ...SUB.f], M = new Map(); let r = '', at = 0; for (const [i, e] of out) { const n = t.slice(i, e); if (!M.has(n)) { const q = Q[M.size]; if (!q) return [t, []]; M.set(n, q); } r += t.slice(at, i) + M.get(n)[0]; at = e; } return [r + t.slice(at), [...M].map(([n, q]) => [n, q[1]])];
}
// 几点几分：换成数字，模型就不会翻错
const NUM = 'one two three four five six seven eight nine ten eleven twelve'.split(' '), MIN = { five: 5, ten: 10, 'a quarter': 15, quarter: 15, twenty: 20, 'twenty-five': 25, 'twenty five': 25, half: 30 }, TENS = { fifteen: 15, thirty: 30, forty: 40, 'forty-five': 45, 'forty five': 45, 'twenty-five': 25, 'twenty five': 25, twenty: 20, fifty: 50, 'fifty-five': 55, ten: 10 }, two = n => String(n).padStart(2, 0);
const clock = t => t.replace(/^((?:I'd|I would|We'd) like|I want|I'll have)\b(.*), please(?=[.!]?$)/i, '$1$2').replace(/\b(?:bus )?No\.? ?(\d+) bus\b/gi, 'number $1 bus').replace(new RegExp(`\\b(${Object.keys(MIN).join('|')}) (past|to) (${NUM.join('|')})\\b`, 'gi'), (m, a, p, h) => { const n = MIN[a.toLowerCase()], H = NUM.indexOf(h.toLowerCase()) + 1; return p.toLowerCase() === 'past' ? `${H}:${two(n)}` : `${H === 1 ? 12 : H - 1}:${two(60 - n)}`; }).replace(new RegExp(`\\b((?:it's|it is|at)(?: about)?) (${NUM.join('|')}) (${Object.keys(TENS).sort((a, b) => b.length - a.length).join('|')})\\b(?! (?:years|yuan|to|past))`, 'gi'), (m, a, h, n) => `${a} ${NUM.indexOf(h.toLowerCase()) + 1}:${two(TENS[n.toLowerCase()])}`);
// 小学课文里一定是这个意思，模型却常选另一个
const FIX = [[/\brulers?\b/i, /统治者/g, '尺子'], [/\brulers?\b/i, /([一这那几两三])[位个名](?=尺子)/g, '$1把'], [/^It'?s \d/, /^是/, '现在是'], [/\bslides?\b/i, /幻灯片|滑行速度/g, '滑梯'], [/\bboom\b/i, /繁荣/g, '砰'], [/\btissues?\b/i, /组织/g, '纸巾'], [/\bhens?\b/i, /母鸡?母鸡?人|母母+鸡?人?/g, '母鸡'], [/\bpets?\b/i, /宠儿/g, '宠物'], [/\bdraughts?|checkers\b/i, /检查员/g, '跳棋'], [/\bred packets?\b/i, /吃红包/g, '收红包'], [/\bfall\b.*\b(leaves|season)|\bin (the )?fall\b/i, /跌倒|秋季/g, '秋天']];
const STOP = new Set('a an the and or but so if of to in on at by for from with as up down out off over about into is am are was were be been being do does did done doing have has had having will would shall should can could may might must not no yes this that these those there here it its he she him her his hers they them their we us our you your i me my mine who whom whose what which when where why how than then too very also just only some any all both each every more most much many few lot lots one ones get gets got getting go goes going went gone let lets make makes made take takes took put come comes came want wants like likes look looks see seem oh please well now again ago because while after before until still even own same such other another ever never always one\'s s t re ll ve d m don didn doesn isn aren wasn weren won can\'t o\'clock clock upon'.split(' '));
// 词典里没写、译文里常见的说法，免得好好的也标出来
const MORE = Object.fromEntries('big大巨 bigger大 small小 little小 play打弹踢玩演 playing打弹踢玩演 plays打弹踢玩演 played打弹踢玩演 happy开心高兴快乐幸福 good好擅长善美不错晚愉 nice好愉美棒高漂 kite风筝 kites风筝 wall墙长城 ping乒 pong乓 under下底 room房间室厅 rooms房间室厅 give给送放 send给寄发送 shirt衫恤衣 shiny亮闪 minute分等 day天日愉 visit看拜访参观探 hot热烫辣 hello你好大家嗨喂 turn转开关翻轮 sorry对不起抱歉遗憾难过 use用 uses用 used用 live住生活 lives住生活 lived住生活 two两二 three三 read读看阅 reads读看阅 reading读看阅 next旁下隔 sad难过伤心悲 something什么东西事 someone有人谁某 anyone人谁 everyone大家每 everybody大家每 time时该次点间 times次倍 orange橙橘 cold冷凉冰感冒 strong强壮大 visit看拜访参观 visited看拜访参观 give给送 gives给送放 gave给送 course当然课 spoon勺匙 ride骑坐滑兜 rode骑坐 riding骑坐 hold抓握拿抱扶举 last上最昨后去 found找发现 fly放飞 flying放飞 flew放飞 cream冰淇淋奶油 bee蜜蜂 bees蜜蜂 work工作上班干活 works工作上班作 baby宝婴 build建盖搭造 built建盖搭造 living住客生活 stay待住留呆 stayed待住留呆 leave离走 left离走左留剩 low低矮 kind好善和蔼种类 delicious好吃美味可口香 different不同一样 year年岁 years年岁 end结束放完 ends结束放完 late晚迟 looking看找 shower澡淋浴 taking拍带拿 pick捡摘拿接 excuse打扰不好意思请问劳驾对不起 sunny晴阳光 feel觉感 feels觉感 felt觉感 free空免自由 loud大响吵 step踩走步 close关盖近 catch抓追接赶 alone独一个人 need要 needs要 needed要 try试尝想 tried试尝想 trying试努 okay好没 said说道 says说道 say说讲 asked问 asks问 answered答 number号数第 race赛跑 push推 hurt疼痛伤酸 hurts疼痛伤酸 know知认会 knows知认会 knew知认会 lost丢失不见迷 front前正大 scared怕吓 jumped跳蹦 feet脚 toes脚趾 dinner饭晚 think想觉看认为 thinks想觉认为 thought想觉 mum妈母 mums妈母 mummy妈 mom妈母 dad爸父 daddy爸 dish碗盘菜 dishes碗盘菜 great伟大长城很棒好 party派对聚会 lovely美可爱好迷人 name叫名字 names叫名字 hot热烫辣 class课班级 classes课班级 homework作业 lesson课 lessons课 table桌 people人 men人男 women女人 children孩 kids孩 kid孩 family家 families家 help帮助 helps帮助 helped帮助 helpful帮助人 clean打扫干净洗擦清 cleans打扫洗擦清 cleaned打扫洗擦清 cleaning打扫洗擦清 wash洗 washed洗 eat吃 ate吃 eats吃 eating吃 drink喝饮 drank喝饮 long长久 tall高 high高 young年轻小 old老旧大岁古 new新 fine好 well好 first第一先首 second第二秒 third第三 love爱喜欢 loves爱喜欢 loved爱喜欢 beautiful美漂亮 pretty漂亮美 cute可爱 yummy好吃美味 tasty好吃美味 tired累疲 sick病舒恶 ill病舒 angry生气怒 afraid怕 glad高兴 busy忙 easy容易简单 hard难努力硬 difficult难 favourite最喜爱 favorite最喜爱 together一起 before前 after后 night晚夜 evening晚 morning早上午 afternoon下午 today今天 tomorrow明天 yesterday昨天 sometimes有时 often常 usually常 always总 begin开始 began开始 start开始 started开始 finish完 finished完 hear听 heard听 listen听 watch看表 watched看 watching看 saw看见锯 found找发现 told告诉讲 tell告诉讲 tells告诉讲 ask问请求 talk谈说聊 talking谈说聊 talked谈说聊 speak说讲 teach教 teaches教 taught教 learn学 learned学 learnt学 study学 studies学 thing东西事 things东西事 place地方 way路方法 trip旅行 holiday假节 holidays假节 weather天气 favor帮 ground地 hour小时 hours小时 minute分 minutes分 week周星期 weeks周星期 weekend周末 month月 months月 mother妈母 father爸父 grandma奶姥外婆祖 grandpa爷祖外公 aunt姨姑婶阿 uncle叔舅伯 brother哥弟兄 brothers哥弟兄 sister姐妹 sisters姐妹 cousin表堂 pupil学生 pupils学生 mouse鼠 mice鼠 cook煮做饭厨 cooks煮做饭厨 cooking煮做饭 cooked煮做饭 bring带拿 brought带拿 buy买 bought买 wear穿戴 wearing穿戴 wore穿戴 keep保持让留 kept保持让留 fall落掉跌倒秋 falls落掉跌倒 fell落掉跌倒 grow长种成 grew长种成 grows长种成 win赢胜 won赢胜 met见遇认 meet见认遇 lots多 enjoy喜欢享受 enjoyed喜欢享受'.split(' ').map(x => { const m = x.match(/^[a-z]+/)[0]; return [m, x.slice(m.length)]; }));
// 拿不准：分数低，或者有个实词的意思在译文里找不到
export function doubt(en, z, s) {
  if (!hz(z)) return '没翻出来'; if (/(.)\1\1/.test(hz(z).replace(/哈|啦|嘀|嗒|呜|咚/g, ''))) return '翻得不通顺'; const Z = new Set(hz(z));
  for (const w of en.toLowerCase().replace(/[‘’]/g, "'").match(/[a-z]+(?:'[a-z]+)?/g) || []) { const l = w.replace(/'(s|re|ll|ve|d|m)$/, ''); if (l.length < 3 || STOP.has(l)) continue; const M = meanings(l); if (MORE[l] && [...MORE[l]].some(c => Z.has(c))) continue; if (M.length && !M.some(m => [...hz(m)].some(c => !'的地得了一不是人子有在着上下大小使用'.includes(c) && Z.has(c)) || hz(m).replace(/的$/, '').length === 1 && Z.has(hz(m)[0]))) return `“${l}”`; }
  return s < -.62 ? '翻得不一定对' : '';
}
// 一句 → { z, ask } 或 { j: 要机器翻的 }
function plan(en, SENT) { const R = ref(SENT); return split(en).map(p => { const q = /^["“]/.test(p), k = R.get(key(p)); if (k) return { z: k.replace(/[。！？]$/, '') + end(p) }; const [t, N] = names(clock(p)); return { p, t: t.replace(/[‘’]/g, "'").replace(/[“”]/g, '"'), N }; }); }
function finish(o, z, s) { z = punct(z); for (const [e, bad, good] of FIX) if (e.test(o.t)) z = z.replace(bad, good); let ask = ''; for (const [n, sub] of o.N) { if (!z.includes(sub)) ask = '名字没对上'; z = z.split(sub).join(' ' + n + ' '); } z = z.replace(/\s+(?=[，。！？；：、”]|$)/g, '').replace(/(^|[，。！？；：、“])\s+/g, '$1').trim(); return { z, ask: ask || doubt(o.t.replace(/\b(Tom|Jack|Amy|Mary)\b/g, '').replace(/\b(Mr|Mrs|Miss|Ms|Dr)\.? [A-Z][a-z]+/g, ''), z, s) }; }
// —— 模型 ——
let W = null;
export async function have() { try { const c = await caches.open('nk-files'); for (const n in FILES) if (!await c.match(new URL(`./ocr/${n}.js?v=${FILES[n][0]}`, import.meta.url).href)) return false; return true; } catch { return false; } }
async function open_(say, dead) {
  if (W) return W; const G = Object.keys(FILES), got = {}, all = G.reduce((a, n) => a + FILES[n][1], 0), B = []; let i = 0; const tell = () => say('down', G.reduce((a, n) => a + (got[n] || 0), 0) / all);
  await Promise.all([0, 1].map(async () => { while (i < G.length) { const k = i++, n = G[k], f = `ocr/${n}`; let b = await pull(f, FILES[n], { on: v => { got[n] = v; tell(); }, dead }); if (!b) { if (dead()) throw Error('stop'); b = new Blob(['"' + (await import(`./${f}.js`)).default + '"']); } B[k] = b; got[n] = FILES[n][1]; tell(); } }));
  if (dead()) throw Error('stop'); say('open'); const t = await B[0].text(), a = atob(t.slice(t.indexOf('"') + 1, t.indexOf('|'))), u = Uint8Array.from(a, c => c.charCodeAt(0)), url = URL.createObjectURL(new Blob([gunzipSync(u)], { type: 'text/javascript' })), w = new Worker(url), wait = {}; let n = 0;
  w.onmessage = e => { const p = wait[e.data.id]; delete wait[e.data.id]; e.data.e ? p[1](Error(e.data.e)) : p[0](e.data.r); }; w.onerror = e => { for (const k in wait) wait[k][1](Error(e.message || 'worker')); };
  const o = { call: (k, d) => new Promise((r, j) => { wait[++n] = [r, j]; w.postMessage({ id: n, k, d }); }), stop: () => { w.terminate(); URL.revokeObjectURL(url); for (const k in wait) wait[k][1](Error('stop')); W = null; } }; W = o; try { await o.call('init', { files: B, size: SIZE }); } catch (e) { o.stop(); throw e; } return o;
}
// L 英文句子 → 每翻好一句 put(序号, 中文, 为什么拿不准；'' 是机器翻的但看着没问题，undefined 是核过的)。say('down', 0–1) | say('open') | say('run', 0–1)。dead() 为真就停
export async function translate(L, { SENT, put, say = () => {}, dead = () => false, only = false }) { // only：只填不用下载的
  const P = L.map(e => plan(e, SENT)), left = P.map(p => p.filter(o => o.t).length), out = i => put(i, P[i].map(o => o.z).join(''), P[i].some(o => o.t) ? [...new Set(P[i].map(o => o.ask).filter(Boolean))].join('、') : undefined); P.forEach((p, i) => { if (!left[i] && p.length) out(i); });
  const J = P.flatMap((p, i) => p.filter(o => o.t).map(o => [i, o])); if (!J.length || only) return; let E = null; try { E = await open_(say, dead); for (let k = 0; k < J.length; k += 4) { if (dead()) return; say('run', k / J.length); const Q = J.slice(k, k + 4), R = await E.call('tr', Q.map(q => q[1].t)); if (dead()) return; Q.forEach(([i, o], j) => { Object.assign(o, finish(o, R[j].z, R[j].s)); if (!--left[i]) out(i); }); } } finally { E?.stop(); }
}
export const _ = { plan, finish, clock, names, open_ };
