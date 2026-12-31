// 学习流程：碰到就学（怎么读 → 怎么拼 → 自己读）；居民对话；怪物战斗；复习
import { CHAT } from './chat.js';
import { W, GL, TALK, CAST, MON, CRIT, PHR, RIDES, SENT, cap } from './data.js';
import { ask, btn, ic, toast, closePanel, hold, coinI, $ } from './ui.js';
import { PH } from './phon.js';
import { parts, part, stop, say, sfx, wait, listen, stopListen, mic, playUrl, canHear, norm } from './sound.js'; import { judge, alts } from './judge.js';
import { wearing, S, has, learn, learned, known, okd, due, dueS, isDue, sent, reviewed, miss, coin, save, today, urgent, said } from './state.js'; import * as st from './state.js';
import * as book from './book.js'; import * as voice from './voice.js';
export const G = {}; // 由 game.js 填入场景动作
const esc = s => s.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
// 一个喇叭按钮：第一下正常速度，再点一下慢速，轮着来
const ear = `<button class="ear" data-h aria-label="听示范，再点一下慢速">${ic.vol}<small>听</small></button>`, earTap = (b, t) => { const n = b._n = (b._n || 0) + 1, slow = n % 2 === 0; $('small', b).textContent = slow ? '慢' : '听'; say('t', t, slow ? .65 : 1); };
const hearBtns = `<button class="side" data-h><span>${ic.vol}</span><span>听一遍</span></button>`, slowBtn = `<button class="side" data-s><span>${ic.slow}</span><span>慢一点</span></button>`;
// 金币统一在这里打折（原来的数 × 0.4）；经验不变。这件事里有跳过没读对的，这次就没有金币。free：和开口无关的小奖励
let slip = 0; export const slipped = () => { slip = 1; }, fresh = () => { slip = 0; }, pay = n => Math.max(1, Math.round(n * .4));
export function earn(n, why = '', x = n, free = 0) { if (slip && !free) { slip = 0; toast('有一句没读对，这次没有金币'); G.hud?.(); return; } n = coin(pay(n), x); sfx.coin(); toast(`+${n} 金币${why ? ' · ' + why : ''}`, 'c'); G.hud?.(); }
// —— 教一个词：①怎么读 ②只拼一次 ③自己读出来 ④放进短句里说。开口是主线，拼写只是帮忙记 ——
const tabs = i => `<div class="tabs">${['听', '拼', '读', '说句'].map((t, j) => `<span class="${j === i ? 'on' : j < i ? 'ok' : ''}">${j + 1} ${t}</span>`).join('')}</div>`;
const head = (w, blank) => { const u = G.pic?.(w); const n = Math.max(...w.split(/[ -]/).map(x => x.length)); return `<div class="hw ${n > 6 ? 'long' : ''}" style="--n:${n}">${u ? `<img src="${u}" alt="${W[w].zh}">` : ''}<div><div class="en big ${w.length > 14 ? 'xl' : w.length > 9 ? 'lg' : ''}">${blank ? '' : w}</div><div class="zh">${W[w].zh}${blank ? '' : `${PH[w].i ? `<i class="ipa">/${PH[w].i}/</i>` : ''}`}</div></div>${blank ? '' : `<div class="hb"><button data-h aria-label="听一遍">${ic.vol}<span>听</span></button><button data-s aria-label="慢慢读">${ic.slow}<span>慢</span></button></div>`}</div>`; };
export async function teach(w, { n = '新单词', sent = true } = {}) {
  if (W[w].sh) await Promise.race([voice.warm([w]), wait(4000)]); // 商城的词，配音单独一包，用到才下
  sfx.pop(); G.present?.(w); await read(w, n); spell.lost = spell.mash = 0; await (w.includes(' ') ? order(w, W[w].zh) : spell(w)); const { lost, mash } = spell, r = await speak(w, W[w].zh, { title: '看着词，自己读出来', item: w, step: 2 }), bad = r === 'skip' || mash;
  const nw = learn(w, bad ? 0 : 1); G.hud?.(); S.w[w].said = r === 'skip' ? 0 : 1; if (bad) miss(w); save(); if (sent && SENT[w]) await sayLine(...SENT[w], { title: '放进一句话里，读出来', step: 3, raw: 1 }); G.present?.(null); if (r === 'skip') slipped(); else if (mash) toast('字母点错太多，这个词没有金币，等会儿再来一次'); else G.prize?.(w, W[w].zh, r, nw, undefined, lost); G.taught?.(w, r); return r;
}
export const see = teach;
// ① 怎么读：整个读一遍，再一块一块慢慢读，每块都能点
async function read(w, n) {
  const c = PH[w].c; let id = 0; const lit = (p, i) => p.querySelectorAll('.ck').forEach(b => b.classList.toggle('on', +b.dataset.p === i)), cue = (p, i) => { const e = $('.cue', p); if (e) e.innerHTML = i < 0 ? '点每一块，听它怎么读' : `<b class="en">${c[i][0]}</b> ${c[i][2]}`; };
  const slow = async p => { const me = ++id; await parts(w, i => { if (me === id && p.isConnected) { lit(p, i); if (i >= 0 && c[i][1]) cue(p, i); } }); };
  await ask(`<div class="pc">${tabs(0)}${head(w)}<div class="cks">${c.map((x, i) => x[1] ? `<button class="ck" data-p="${i}"><span class="en">${x[0]}</span><small>/${x[1]}/</small></button>` : '<i></i>').join('')}</div><div class="cue">${/[？！。]$/.test(n) ? n : n + "。"}点上面每一块，能分开听</div><div class="row"><button class="btn go" data-r="ok"><span>会读了，去拼</span></button></div></div>`, {
    on: { '[data-h]': b => { id++; const p = b.closest('.pc'); lit(p, -1); say('t', w); }, '[data-s]': b => slow(b.closest('.pc')), '[data-p]': b => { id++; const p = b.closest('.pc'), i = +b.dataset.p; lit(p, i); cue(p, i); part(w, i); } },
    ready: () => { say('t', w); } });
}
// ② 怎么拼：先看着念一遍字母，再把字母盖住，自己按顺序拼。总会混进几个用不上的字母，挑容易弄混的
const MIX = { a: 'eou', b: 'dph', c: 'ksq', d: 'btp', e: 'aio', f: 'vtp', g: 'jqk', h: 'nkb', i: 'eyl', j: 'gyi', k: 'cgh', l: 'rit', m: 'nwu', n: 'mhu', o: 'auc', p: 'bqd', q: 'pgk', r: 'lnw', s: 'czx', t: 'dfl', u: 'aov', v: 'fwu', w: 'vmu', x: 'kzs', y: 'ivj', z: 'sxc' };
const mixIn = A => { const L = A.filter(c => /[a-z]/i.test(c)), n = L.length > 9 ? 2 : 3, have = new Set(A.map(c => c.toLowerCase())), out = []; for (const pool of [shuf([...new Set(L.flatMap(c => [...(MIX[c.toLowerCase()] || '')]))]), shuf([...'aeioustrnldmhp'])]) for (const c of pool) if (out.length < n && !have.has(c)) { have.add(c); out.push(c); } return out; };
// 点错一次，这个词少 1 枚金币；一遍里错 3 次，先看正确拼法，再从头拼，这个词就没有金币了。spell.lost 扣几枚，spell.mash 重来几遍
export async function spell(w, { hard = false, title, war = false, blind = false } = {}) {
  const A = [...w], need = A.map((c, i) => i).filter(i => A[i] !== ' '); spell.bad = spell.lost = spell.mash = 0; let peeks = 0;
  for (;;) {
    const again = spell.mash, tiles = shuf([...need.map(i => A[i]), ...mixIn(A)]); let at = 0, bad = 0, lock = false;
    const r = await ask(`<div class="pc spl">${title ? `<div class="q">${title}</div>` : tabs(1)}${blind ? '' : head(w, true)}<div class="slots">${A.map((c, i) => c === ' ' ? '<i></i>' : `<span class="en" data-i="${i}"></span>`).join('')}</div><div class="cue">${again ? '重新拼一遍，想好了再点' : '有几个字母用不上，想好了再点'}</div><div class="tiles">${tiles.map((c, i) => `<button class="tl en" data-l="${c}" data-n="${i}">${c}</button>`).join('')}</div><div class="row"><button class="btn s" data-h>${ic.vol}<span>听读音</span></button>${war ? '' : `<button class="btn s" data-e>${ic.eye}<span>看一眼</span></button>`}</div></div>`, {
      on: { '[data-h]': () => say('t', w), '[data-e]': b => { if (lock) return; const p = b.closest('.pc'); if (++peeks > 1) spell.lost++; p.querySelectorAll('.slots span').forEach(e => { if (!e.classList.contains('ok')) { e.textContent = A[+e.dataset.i]; e.classList.add('peek'); } }); setTimeout(() => p.querySelectorAll('.slots .peek').forEach(e => { e.classList.remove('peek'); if (!e.classList.contains('ok')) e.textContent = ''; }), 1300); },
        '[data-l]': async (b, done) => { const p = b.closest('.pc'), q = $('.cue', p); if (lock || b.disabled || at >= need.length) return; const c = A[need[at]]; if (b.dataset.l === c) { b.disabled = true; const e = $(`.slots [data-i="${need[at]}"]`, p); e.classList.remove('peek'); e.textContent = c; e.classList.add('ok'); at++; p.querySelectorAll('.tl.hi').forEach(x => x.classList.remove('hi')); sfx.letter(at - 1); if (at >= need.length) { q.innerHTML = need.length > 6 ? '拼对了' : `<b class="en">${need.map(i => A[i]).join(' · ')}</b> 拼对了`; q.classList.add('good'); sfx.ok(); G.cheer?.(w); say('t', w); await wait(750); if (p.isConnected) done('ok'); } else if (spell.mash > 1) hint(p); return; }
          bad++; spell.bad++; spell.lost++; b.classList.remove('nope'); b.offsetWidth; b.classList.add('nope'); sfx.no();
          if (war) { q.textContent = `不是 ${b.dataset.l}，还能错 ${3 - spell.bad} 次`; if (spell.bad > 2) { lock = true; await wait(450); if (p.isConnected) done('ok'); } return; }
          if (bad < 3) { q.textContent = `不是 ${b.dataset.l}，再错 ${3 - bad} 次要重拼`; return; }
          lock = true; p.querySelectorAll('.tl').forEach(x => { x.disabled = true; }); q.textContent = '看清楚正确的拼法，再从头拼'; p.querySelectorAll('.slots span').forEach(e => { e.textContent = A[+e.dataset.i]; e.classList.remove('ok'); e.classList.add('peek'); }); say('t', w); await wait(2600); if (p.isConnected) done('again'); } },
      ready: p => { if (hard) say('t', w); if (spell.mash > 1) hint(p); } });
    if (r === 'ok') return; spell.mash++;
    function hint(p) { const c = A[need[at]]; p.querySelector(`.tl[data-l="${c}"]:not([disabled])`)?.classList.add('hi'); } // 重来两遍还不会：亮着的就是下一个字母，不会卡住
  }
}
// 单词本里重新练
export async function drill(w) { await read(w, '再练一次'); await speak(w, W[w].zh, { title: '看中文，说英文', hide: true }); if (SENT[w]) await sayLine(...SENT[w], { title: '放进一句话里，读出来' }); }
// 说：点一下话筒就直接听，听出是这个词就过。示范音只在点喇叭时放。返回 ok | self | skip
const why = { app: '话筒没打开：这个窗口听不到你读。iPhone 请用 Safari 打开，安卓和电脑请用 Chrome；在微信里的话，点右上角“···”选“在浏览器打开”。', deny: '话筒没打开：请允许这个页面用话筒（Mac：系统设置 → 隐私与安全性 → 麦克风，打开浏览器），再点一下话筒。', none: '没有找到话筒。接上话筒，再点一下试试。', net: '听写服务没连上。检查一下网络，再点一下话筒试试。', mute: '话筒开着，但没听到声音。看看是不是静音了、选错了话筒，再试一次。' };
// 对战里话筒用不了时，先说清楚原因和办法。返回 retry | spell，绝不悄悄换成拼写
async function micGate(k) { k = k || mic.off || 'app'; sfx.no(); const r = await ask(`<div class="pc"><div class="q">话筒没打开，这不算你输</div><div class="hear off">${why[k]}</div><div class="row">${btn('spell', '这场先用拼写')}${btn('retry', '再试话筒', 'go', ic.mic)}</div></div>`); if (r === 'retry') mic.off = ''; return r; }
const NONE = '没听到声音，靠近一点再点一下';
export async function speak(target, zh, { hide = false, title = '大声说出来', key = null, item, step, war = false } = {}) {
  const low = target.toLowerCase().replace(/[.,?!]/g, '').trim(), w = key || (W[low] ? low : Object.keys(W).find(x => low.split(' ').includes(x) && W[x].shop) || low.split(' ')[0]), tip = W[w]?.tip || '', model = W[low] ? low : target; let fails = 0, shown = !hide, msg = '', cls = '', rec = null, off = mic.off || '', mute = 0; stop();
  for (;;) {
    const first = target.split(' ').map(x => x[0] + x.slice(1).replace(/[a-z]/gi, '·')).join(' ');
    const html = `<div class="pc st"><div class="stx">${step ? tabs(step) : ''}<div class="tt">${title}</div>${shown ? `<div class="en sl">${esc(target)}</div>` : fails ? `<div class="en sl blank">${esc(first)}</div>` : ''}<div class="zh ${shown || fails ? '' : 'top'}">${zh}</div><div class="hear ${off ? 'off' : cls}">${off ? why[off] : msg || (war ? `${fails ? `还剩 ${3 - fails} 次机会` : '3 次没读对就会被撞'}` : '')}</div></div><div class="smic">${rec ? `<button class="ear" data-me aria-label="听我的">${ic.who}</button>` : ''}${shown || fails > 1 ? ear : `<button class="ear" data-t aria-label="提示"><b>?</b><small>提示</small></button>`}<button class="mic ${off === 'app' ? 'dim' : ''}" data-m aria-label="点一下，读给我听">${ic.mic}</button></div>${war ? `<button class="lnk" data-q>认输</button>` : off || rec ? `<div class="row">${btn('self', '大声读完，再拼一遍', 'go')}</div>` : fails > 2 ? `<div class="row">${btn('skip', '先跳过，没有金币', '')}</div>` : ''}</div>`;
    const r = await ask(html, { on: { '[data-q]': (b, done) => { if (b._k) return done('quit'); b._k = 1; b.textContent = '真的认输？再点一下'; }, '[data-h]': b => earTap(b, model), '[data-me]': () => rec && playUrl(rec), '[data-t]': (b, done) => { fails = Math.max(fails, 1); done('hint'); }, '[data-m]': async (b, done) => {
      if (b.classList.contains('on')) return stopListen(); b.classList.remove('dim'); b.classList.add('on'); const p = b.closest('.pc'), h = $('.hear', p); h.className = 'hear live'; h.textContent = mic.mode === 'rec' ? '正在录音，读完再点一下' : '正在听，请读'; const o = await listen(low, t => { if (h.isConnected) h.textContent = '听到：' + t; }); if (b.isConnected) done(o); } } });
    if (r === 'self') { if (target.includes(' ')) await order(target, zh); else await spell(w, { hard: true, title: '话筒没打开，先拼一遍' }); sfx.ok(); G.cheer?.(item || w); return 'self'; } if (r === 'skip') { if (W[w]) miss(w); slipped(); toast('没读对，没有金币。等一会儿它还会来找你'); return 'skip'; } if (r === 'hint') { sfx.tap(); continue; } if (r === 'quit') return 'quit';
    if (war && (r.st === 'off' || r.st === 'rec')) { mic.off = r.why || 'app'; return 'deaf'; }
    if (r.st === 'off') { off = mic.off = r.why; shown = true; rec = null; continue; } off = mic.off = '';
    if (r.st === 'ok') { said(); if (W[low]) okd(low); sfx.ok(); G.cheer?.(item || w); await ask(`<div class="pc st"><div class="stx"><div class="en sl">${esc(target)}</div><div class="zh">${zh}</div><div class="hear ok">读对了</div></div></div>`, { ready: (p, d) => setTimeout(d, 800) }); return 'ok'; }
    if (r.st === 'rec') { rec = r.url; shown = true; msg = '这个浏览器不能自动听写。点“听我的”和“听示范”，自己比一比'; cls = ''; continue; }
    if (war && r.st === 'none') { cls = 'bad'; msg = NONE; sfx.no(); if (++mute > 2) { mic.off = 'mute'; return 'deaf'; } continue; }
    fails++; cls = 'bad'; sfx.no(); if (war && fails > 2) return 'miss'; shown = shown || fails > 1; msg = r.st === 'none' ? NONE : `我听成了 “${esc(r.heard).slice(0, 40)}”。${tip || '再点一下试试'}`;
  }
}

// 句子里的每个词都能点：看中文、听读音
const toks = en => en.split(' ').map((x, i) => { const k = x.toLowerCase().replace(/’/g, "'").replace(/[^a-z'-]/g, ''); return k ? `<button class="tk" data-w="${k}" data-i="${i}">${esc(x)}</button>` : esc(x); }).join(' ');
const mean = k => W[k]?.zh || GL[k] || '';
// 同一个词在不同句子里意思不一样，按前后的词来挑
const SENSE = [['right', /(are|is|know,?) right/i, '对'], ['right', /just right/i, '刚好'], ['right', /right (there|on time)/i, '就、正'], ['like', /(looks?|smells?|walk|sound|blue|green|yellow|me!|bright day|you are|are) like/i, '像'], ['like', /like (a|an|the|me|gulu|stars|rain) ?(leaf|sun|sky|star|ninja|me|!|gulu)?!?$/i, '像'], ['kind', /kind of/i, '种类'], ['left', /cookie left/i, '剩下'], ['free', /song is free/i, '免费的'], ['time', /(first|next|last|this|more|any) time/i, '次、时候'], ['have', /have to/i, '得、必须'], ['what', /what a /i, '多么'], ['call', /call it/i, '叫它'], ['too', /(me|you|good|is|day|see|look,|cute,|scared,|loud,|sleep,) too/i, '也'], ['too', /too /i, '太'], ['did', /yes, i did/i, '（是的）'], ['last', /last time/i, '上'], ['how', /how (long|do|does|is|are|can|was)/i, '怎么、多'], ['work', /not work|works/i, '起作用'], ['cook', /best cook/i, '厨师'], ['read', /read my/i, '看懂了'], ['mean', /./, '意思是'], ['of', /take care|of course/i, '…']];
// 固定搭配按整体讲，不拆开：点其中一个词，整组一起亮
const SETS = `get on|上（车、船）
get off|下（车、船）
want to|想要（做）
wake up|醒来
look at|看
look like|看起来像
pick up|捡起来
a lot of|很多
have to|必须
going to|要、打算
come on|快来
thank you|谢谢
good morning|早上好
good night|晚安
how much|多少
how many|几个、多少
how are you|你好吗
let's go|走吧
sit down|坐下
stand up|站起来
of course|当然
over there|在那边
hold on|抓稳
fall down|摔下来
slow down|慢一点
clean up|收拾干净
turn on|打开
turn off|关掉
be careful|小心
take care|保重
see you|再见
here you are|给你
kind of|有点
go up|上去
go down|下去
come back|回来
be quiet|安静`.split('\n').map(x => { const [a, z] = x.split('|'); return [a.split(' '), z]; });
const setAt = (K, i) => { for (const [a, z] of SETS) for (let s = Math.max(0, i - a.length + 1); s <= i; s++) if (a.every((w, j) => K[s + j] === w)) return { s, n: a.length, z, en: a.join(' ') }; return null; };
const gloss = (K, i, en, gl = {}) => { const q = setAt(K, i); return q || { s: i, n: 1, en: K[i], z: gl[K[i]] || inS(K[i], en) }; };
const inS = (k, en) => (SENSE.find(([w, re]) => w === k && re.test(en))?.[2] || mean(k)).split('、')[0].replace(/(.)（.*）$/, '$1');
const wordTap = (b, en, gl, cls) => { const p = b.closest('.pc'), i = +b.dataset.i, q = gloss(en.split(' ').map(x => x.toLowerCase().replace(/’/g, "'").replace(/[^a-z'-]/g, '')), i, en, gl), h = $('.hear,.cue', p), k = q.n > 1 ? b.dataset.k || b.dataset.w : q.en; p.querySelectorAll('[data-i]').forEach(x => x.classList.toggle('on', +x.dataset.i >= q.s && +x.dataset.i < q.s + q.n)); h.className = h.className.replace(/ (bad|ok|live|off)/g, ''); h.innerHTML = `<b class="en">${esc(q.en)}</b> ${q.z}`; say('t', W[k] || GL[k] ? k : en); };
// 对话框里听到的句子，旁边也有金币：点一下跟着读，读完回到原来的对话
const cnb = (en, got) => got > 0 ? `<span class="cng">+${got}${coinI}</span>` : G.worth?.(en) ? `<button class="cnb" data-cn aria-label="学这句，得金币"><i class="cnp">${coinI}<b>+${G.worth(en)}</b></i></button>` : '';
const cnGo = async (en, zh) => { sfx.coin(); const c = G.prize?.(en, zh, await sayLine0(en, zh, { title: '跟着读，读对就有奖励' })); if (c) sfx.coin(); return c || 0; };
export async function line(name, en, zh, v, o = {}, got = 0) { const { b = '继续' } = o, tip = !S.tip.tk; S.tip.tk = 1; if (!got) { G.talk?.(); say(v, en); } const r = await ask(`<div class="pc st"><div class="stx"><span class="nm">${name}</span><div class="en sl tks">${toks(en)}</div><div class="zh">${zh}</div><div class="cue sm">${tip ? '点英文，看每个词的意思' : ''}</div></div><div class="smic">${cnb(en, got)}<button class="ear" data-h aria-label="再听一遍">${ic.vol}<small>听</small></button>${btn('ok', b, 'go', '')}</div></div>`, { on: { '[data-cn]': (b, d) => d('cn'), '[data-h]': () => { G.talk?.(); say(v, en); }, '[data-w]': b => wordTap(b, en) } }); if (r === 'cn') return line(name, en, zh, v, o, await cnGo(en, zh) || -1); }
// 轮到自己说的句子：示范放一遍，每个词下面有中文、能点开听；点话筒读出来，听到了整句才往下走。
// 每个词都读对才算过（judge.js）。读了三次还没过，可以先跳过：没有金币，这句会再来。话筒用不了时才排顺序。返回 ok | order | skip
// 玩的过程里开口说的整句，也攒纽扣（金币少一点）
export async function sayLine(en, zh, o = {}) { const r = await sayLine0(en, zh, o); sent(en, zh, r === 'ok' && !sayLine.bad); if (r === 'skip') slipped(); if (!o.raw) G.prize?.(en, zh, r, 0, 1); return r; }
async function sayLine0(en, zh, { title = '轮到你说', quiet = false, gl = {}, step, hide = false } = {}) { // hide：只给中文，忘了点提示，先给每个词的开头，再给整句
  // quiet：以前读对过，不再先放示范
  const { A, cover, pass } = judge(en), SKIP = `<div class="row">${btn('skip', '先跳过，没有金币')}</div>`;
  let fails = 0, got = null, msg = '', cls = '', off = mic.off || '', rec = null, first = !quiet; sayLine.bad = 0; stop(); G.me?.();
  let shown = !hide, helped = false; const words = () => !shown ? helped ? `<div class="en sl blank">${esc(A.map(a => a.x[0] + a.x.slice(1).replace(/[a-z]/gi, '·')).join(' '))}</div>` : '' : `<div class="en sl sayl" data-say="${esc(en)}">${A.map((a, i) => `<button class="swd ${got ? got[i] ? 'ok' : 'no' : ''}" data-w="${i}" data-i="${i}" data-k="${a.k}">${esc(a.x)}</button>`).join(' ')}</div>`, tip = !S.tip.say; S.tip.say = 1;
  for (;;) {
    const alt = off || rec;
    const r = await ask(`<div class="pc st"><div class="stx">${step ? tabs(step) : ''}<div class="tt">${title}</div>${words()}<div class="zh ${shown || helped ? '' : 'top'}">${zh}</div><div class="hear ${off ? 'off' : cls}">${off ? why[off] : msg || (tip && shown ? '先听一遍，再点话筒自己读。点英文能看每个词的意思' : '')}</div></div><div class="smic">${rec ? `<button class="ear" data-me aria-label="听我的">${ic.who}<small>我的</small></button>` : ''}${shown ? ear : `<button class="ear" data-t aria-label="提示"><b>?</b><small>提示</small></button>`}<button class="mic ${off === 'app' ? 'dim' : ''}" data-m aria-label="点一下，读出这句话">${ic.mic}</button></div>${alt ? `<div class="row">${btn('order', '大声读完，再排一遍这句话', 'go')}</div>` : fails > 2 ? SKIP : ''}</div>`, {
      ready: () => { if (first) say('t', en); first = false; },
      on: { '[data-t]': (b, done) => done('hint'), '[data-h]': b => earTap(b, en), '[data-me]': () => rec && playUrl(rec), '[data-w]': b => wordTap(b, en, gl),
        '[data-m]': async (b, done) => { if (b.classList.contains('on')) return stopListen(); b.classList.remove('dim'); b.classList.add('on'); const p = b.closest('.pc'), h = $('.hear', p), sw = p.querySelectorAll(".swd"), all = []; got = null; h.className = 'hear live'; h.textContent = mic.mode === 'rec' ? '正在录音，读完再点一下' : '正在听，请读整句';
          const o = await listen(hs => { all.push(...hs); return hs.some(pass); }, t => { if (!h.isConnected) return; h.textContent = '听到：' + t; const c = cover(t); sw.forEach((e, i) => { e.className = "swd" + (c[i] ? ' ok' : ''); }); }); if (b.isConnected) done({ ...o, all }); } } });
    if (r === 'hint') { sfx.tap(); if (helped) shown = first = true; helped = true; sayLine.bad = 1; msg = shown ? '' : '这是每个词的开头，再想想'; cls = ''; continue; }
    if (r === 'order') { await order(en, zh); return 'order'; } if (r === 'skip') { toast('没读对，没有金币。这句还会再来'); return 'skip'; }
    if (r.st === 'off') { shown = true; off = mic.off = r.why; rec = null; got = null; continue; } off = mic.off = '';
    if (r.st === 'rec') { shown = true; rec = r.url; msg = '这个浏览器不能自动听写。先比一比自己的录音和示范，再把句子排出来'; cls = ''; continue; }
    const best = [r.heard, ...r.all].filter(Boolean).map(h => ({ h, c: cover(h) })).sort((a, b) => b.c.filter(Boolean).length - a.c.filter(Boolean).length)[0];
    if (r.st === 'ok' || r.all.some(pass)) { shown = true; got = A.map(() => true); said(en); sfx.ok(); G.jump?.(); await ask(`<div class="pc st"><div class="stx">${words()}<div class="zh">${zh}</div><div class="hear ok">读对了</div></div></div>`, { ready: (p, d) => setTimeout(d, 1000) }); return 'ok'; }
    fails++; if (fails > 1) sayLine.bad = 1; if (fails > 1 && !shown) { shown = helped; helped = true; } sfx.no(); cls = 'bad'; got = best?.c || null; msg = best ? `我听成了 “${esc(best.h).slice(0, 40)}”，${got.every(Boolean) ? '多了别的词，再读一次' : shown ? '点红色的词听听，再读整句' : '再试一次'}` : '没听到声音，靠近一点再点一下';
  }
}
// 坐气球、滑滑梯之前读一整句：第一次先教，以后读对一次就走；三句轮着来
export async function rideLine(k) {
  const r = RIDES[k], n = (S.rn ??= {})[k] || 0, [en, zh, gl] = r.l[n % r.l.length], old = !!(S.rd ??= {})[en]; if (await sayLine(en, zh, { title: r.t, quiet: old, gl }) === 'skip') { toast('读好了才能出发，再来一次吧'); return false; }
  S.rn[k] = n + 1; S.rd[en] = (S.rd[en] || 0) + 1; save(); if (!old) earn(3, '会说一句新的话'); return true;
}
export async function quiz(w) { const o = shuf([w, ...shuf(Object.keys(W).filter(x => x !== w && !W[x].use)).slice(0, 2)]); say('t', w); await ask(`<div class="pc"><div class="q">听一听，是哪个意思？</div><div class="micr" style="margin-top:4px">${hearBtns}</div><div class="row">${o.map(x => `<button class="btn" data-c="${x}"><span>${W[x].zh}</span></button>`).join('')}</div></div>`, { on: { '[data-h]': () => say('t', w), '[data-c]': (b, done) => { if (b.dataset.c === w) { b.classList.add('yes'); sfx.ok(); setTimeout(done, 700); } else { b.classList.add('nope'); b.disabled = true; sfx.no(); say('t', w); } } } }); }
// —— 碰到东西 ——
export async function thing(w) { if (!has(w)) { await teach(w, { n: '碰到了' + W[w].zh }); return 'new'; } await review(w); return 'old'; }
export async function review(w) { const b = await speak(w, W[w].zh, { title: '还记得吗？看中文，说英文', hide: true }), ok = b !== 'skip'; if (!ok) await spell(w, { title: '没关系，拼一次帮你记住' }); reviewed(w, ok); if (ok) G.prize?.(w, W[w].zh, b); G.hud?.(); return b; }
// 句子复习：只看中文，自己说出整句；忘了点“提示”
export async function reviewLine(en) { await sayLine(en, S.sr[en].zh, { title: '还记得这句吗？看中文，说英文', quiet: true, hide: true }); G.hud?.(); }
// 单词和句子混着来：先练错过的，再练到日子的
export async function reviewAll() { const Q = dueS().slice(0, 2), L = [...due().slice(0, 6 - Q.length).map(w => [w]), ...Q.map(en => [0, en])]; for (let i = 0; i < L.length; i++) { G.step?.(i / L.length); await (L[i][0] ? review(L[i][0]) : reviewLine(L[i][1])); } sfx.win(); G.jump?.(); const m = due().length + dueS().length; await ask(`<div class="pc"><div class="q">复习好了 ${L.length - Q.length} 个词${Q.length ? `、${Q.length} 句话` : ''}</div><div class="say2">${m ? `还有 ${m} 个，想练再来，不着急` : '今天要复习的都练完了'}</div><div class="row">${btn('ok', '好', 'go')}</div></div>`); }
// —— 居民：每次见面说新的一段；新词先教 ——
const plain = en => en.toLowerCase().replace(/’/g, "'").replace(/[^a-z' ]/g, '');
// 小故事和日常对话轮着来：下次见面接着上次聊；都聊过以后，日常对话从头再聊，说熟的句子只给中文
const nextTalk = n => { const m = S.met[n] || 0, c = S.ch[n] || 0; return m < TALK[n].length && m <= c ? { k: m } : { c: c % CHAT[n].length, again: c >= CHAT[n].length }; };
const opener = (n, c) => c.o.length ? c.o[Math.min(c.o.length - 1, S.ca[n] || 0)] : c.r[0].a;
export const peek = n => { const q = nextTalk(n); return q.k != null ? TALK[n][q.k].l[0].slice(1) : opener(n, CHAT[n][q.c]); };
async function newWords(n, need, hi) {
  const nm = CAST[n][0]; if (!need.length) return;
  await ask(`<div class="pc"><span class="nm">${nm}</span><div class="zh">${hi}先教你${need.length > 1 ? ` ${need.length} 个词` : '一个词'}，我们再聊</div><div class="say2">${need.map(w => W[w].zh).join('、')}</div><div class="row">${btn('ok', '开始学', 'go')}</div></div>`); for (let i = 0; i < need.length; i++) { G.step?.(i / (need.length + 2)); await teach(need[i], { n: `${nm}教你`, sent: false }); }
}
export async function resident(n) {
  const nm = CAST[n][0], q = nextTalk(n), first = !S.met[n] && !S.ch[n], hi = first ? `你好，我是${nm}。` : '又见面啦！'; G.wave?.(); if (q.k == null) return chat(n, q.c, q.again, hi);
  const d = TALK[n][q.k], t = ' ' + d.l.filter(x => x[0] === 'p').map(x => plain(x[1])).join(' ') + ' ', need = [...new Set([...d.t, ...Object.keys(W).filter(w => !W[w].sh && t.includes(' ' + w + ' '))])].filter(w => !has(w)).slice(0, 3);
  await newWords(n, need, hi);
  let i = 0; for (const [who, en, zh] of d.l) { G.step?.((need.length + 2 * i++ / d.l.length) / (need.length + 2)); if (who === 'n') await line(nm, en, zh, n, { b: i === d.l.length ? '好的' : '继续' }); else await sayLine(en, zh); }
  G.step?.(1); S.met[n] = q.k + 1; save(); G.jump?.(); earn(5, `和${nm}聊天`);
}
async function chat(n, i, again, hi) {
  const nm = CAST[n][0], c = CHAT[n][i], R = c.r; await newWords(n, c.t.filter(w => W[w] && !has(w)), hi);
  for (let j = 0; j < R.length; j++) {
    G.step?.((j + .5) / (R.length + .5)); const [en, zh] = j ? R[j].a : opener(n, c), k = await choose(nm, n, en, zh, R[j].p, j === 0 && again); if (j === c.m) S.ca[n] = k;
    const [, , re, rz] = R[j].p[k]; await reply(nm, n, re, rz, j === R.length - 1);
  }
  G.step?.(1); S.ch[n] = (S.ch[n] || 0) + 1; save(); G.jump?.(); if (slip || !G.prize?.(...opener(n, c).slice(0, 2), 'ok', 0, again ? 2 : 3)) earn(5, `和${nm}聊“${c.n}”`);
}
// 对方接着你的话说：读完自己往下走，点一下英文就停住慢慢看
async function reply(nm, v, en, zh, end, got = 0) {
  let hold_ = end || !!got; if (!got) G.talk?.(); const r = await ask(`<div class="pc st"><div class="stx"><span class="nm">${nm}</span><div class="en sl tks">${toks(en)}</div><div class="zh">${zh}</div><div class="cue sm"></div></div><div class="smic">${cnb(en, got)}<button class="ear" data-h aria-label="再听一遍">${ic.vol}<small>听</small></button>${btn('ok', end ? '下次再聊' : '继续', 'go', '')}</div></div>`, {
    ready: async (p, d) => { if (got) return; await Promise.all([say(v, en), wait(1500)]); await wait(G.worth?.(en) ? 2600 : 700); if (!hold_ && p.isConnected) d('ok'); },
    on: { '[data-h]': () => { hold_ = true; G.talk?.(); say(v, en); }, '[data-cn]': (b, d) => { hold_ = true; d('cn'); }, '[data-w]': b => { hold_ = true; wordTap(b, en); } } });
  if (r === 'cn') return reply(nm, v, en, zh, end, await cnGo(en, zh) || -1);
}
// 轮到你：几句里挑一句说。点一句能听怎么读、看每个词的意思；直接对话筒说也行，听到哪句就算哪句。返回选了第几句
async function choose(nm, v, en, zh, P, again) {
  const J = P.map(p => judge(p[0])), known = P.map(p => (S.sy[p[0]] || 0) >= 2), open = P.map(() => false); let sel = -1, got = null, fails = 0, msg = '', cls = '', off = mic.off || '', rec = null, first = true, ncn = 0; stop();
  const row = (p, i) => { const s = sel === i, hide = known[i] && !open[i]; return `<button class="opt ${s ? 'on' : ''}" data-o="${i}"><span class="ob">${hide ? `<b class="oz">${p[1]}</b><small>会说了，自己说说看。忘了点一下</small>` : s ? `<span class="ow en">${J[i].A.map((a, k) => `<i class="${got ? got[k] ? 'ok' : 'no' : ''}">${esc(a.x)}</i>`).join(' ')}</span><small>${p[1]}</small>` : `<b class="en">${esc(p[0])}</b><small>${p[1]}</small>`}</span><span class="ov">${hide ? ic.eye : ic.vol}</span></button>`; };
  for (;;) {
    const alt = off || rec;
    const r = await ask(`<div class="pc chat"><div class="npl"><span class="nm">${nm}</span><button data-n aria-label="再听一遍"><b class="en">${esc(en)}</b><small>${zh}</small></button>${cnb(en, ncn)}</div><div class="says" data-say="${esc(P[Math.max(0, sel)][0])}">${P.map(row).join('')}</div><div class="chft"><div class="hear ${off ? 'off' : cls}">${off ? why[off] : msg || (again ? '再聊一次，看看能不能不看英文' : '挑一句，大声说')}</div><div class="micr"><button class="mic ${off === 'app' ? 'dim' : ''}" data-m aria-label="点一下，说出你挑的那句">${ic.mic}</button>${rec ? `<button class="side" data-me><span>${ic.who}</span><span>听我的</span></button>` : ''}${alt ? btn('order', '读完排一遍', 'go') : fails > 2 ? btn('skip', '先跳过') : ''}</div></div></div>`, {
      ready: () => { if (first) { G.talk?.(); say(v, en); } first = false; },
      on: { '[data-cn]': (b, done) => done('cn'), '[data-n]': () => { G.talk?.(); say(v, en); }, '[data-me]': () => rec && playUrl(rec), '[data-o]': (b, done) => { const i = +b.dataset.o; if (sel !== i) got = null; sel = i; open[i] = true; say('t', P[i][0]); done('sel'); },
        '[data-m]': async (b, done) => { if (b.classList.contains('on')) return stopListen(); b.classList.remove('dim'); b.classList.add('on'); const p = b.closest('.pc'), h = $('.hear', p), all = []; h.className = 'hear live'; h.textContent = mic.mode === 'rec' ? '正在录音，读完再点一下' : '正在听，请说整句';
          const o = await listen(hs => { all.push(...hs); return hs.some(x => J.some(q => q.pass(x))); }, t => { if (h.isConnected) h.textContent = '听到：' + t; }); if (b.isConnected) done({ ...o, all }); } } });
    if (r === 'sel') continue; if (r === 'cn') { ncn = await cnGo(en, zh) || -1; continue; } if (r === 'order') { const i = Math.max(0, sel); await order(P[i][0], P[i][1]); return i; } if (r === 'skip') { const i = Math.max(0, sel); sent(P[i][0], P[i][1], false); slipped(); toast('没读对，这次聊天没有金币'); return i; }
    if (r.st === 'off') { off = mic.off = r.why; rec = null; got = null; continue; } off = mic.off = '';
    if (r.st === 'rec') { rec = r.url; msg = '这个浏览器不能自动听写。点一句比一比自己的录音，再把它排出来'; cls = ''; continue; }
    const B = [r.heard, ...r.all].filter(Boolean).flatMap(h => J.map((q, i) => { const c = q.cover(h), k = c.filter(Boolean).length; return { h, i, c, k, ok: q.pass(h), s: k / c.length + k * .01 + (i === sel ? .02 : 0) }; })).sort((a, b) => b.ok - a.ok || b.s - a.s)[0];
    if (B?.ok) { said(P[B.i][0]); sfx.ok(); G.jump?.(); await ask(`<div class="pc"><div class="q">你说</div><div class="en mid">${esc(P[B.i][0])}</div><div class="zh">${P[B.i][1]}</div><div class="hear ok">听到了 ${esc(B.h).slice(0, 60)}</div></div>`, { ready: (p, d) => setTimeout(d, 900) }); return B.i; }
    fails++; sfx.no(); cls = 'bad'; got = null; if (B && B.k) { sel = B.i; open[sel] = true; got = B.c; } msg = B ? B.k ? `我听成了 “${esc(B.h).slice(0, 40)}”，红色的词再读清楚` : `我听成了 “${esc(B.h).slice(0, 40)}”，再试一次` : '没听到声音，靠近一点再点一下';
  }
}
// —— 怪物战斗：拼对，再读对，才能打中 ——
// —— 短句：听一遍 → 把词排好 → 自己说 ——
export const phDone = z => PHR[z].l.every(([en]) => S.ph[en]);
export async function phrases(z, n) {
  const P = PHR[z], nm = CAST[n][0], L = P.l.filter(([en]) => !S.ph[en]); G.wave?.();
  await ask(`<div class="pc"><span class="nm">${nm}</span><div class="zh">${P.ask}</div><div class="en mid">${esc(P.pat)}</div><div class="say2">${P.pz} 今天学这个句型，换个词就能多说几句</div><div class="row">${btn('ok', '开始', 'go')}</div></div>`);
  for (let i = 0; i < L.length; i++) { const [en, zh] = L[i]; G.step?.(i / L.length); await line(nm, en, zh, n, { b: '会了，去排顺序' }); await order(en, zh); G.me?.(); const r = await speak(en, zh, { title: '自己说出这句话' }); S.ph[en] = { t: today(), bad: r === 'skip' ? 1 : 0 }; save(); earn(4, '学会一句短句'); }
  G.step?.(1); G.jump?.(); await ask(`<div class="pc"><span class="nm">${nm}</span><div class="zh">太谢谢你了！</div><div class="say2">这些句子也是打小动物的大招，一句顶三个词</div><div class="row">${btn('ok', '好', 'go')}</div></div>`);
}
export async function order(en, zh) {
  const A = en.split(' '), end = /[.,?!]$/.test(en) ? en.slice(-1) : '', B = A.map((w, i) => i === A.length - 1 && end ? w.slice(0, -1) : w); let at = 0, bad = 0, T = shuf(B.map((w, i) => i)); const word = t => say('t', t.toLowerCase().replace(/’/g, "'").replace(/[^a-z' -]/g, '')); if (T.every((v, i) => v === i)) T.reverse();
  await ask(`<div class="pc"><div class="q">按顺序点，排成一句话</div><div class="zh">${zh}</div><div class="sent en" aria-live="polite">${B.map((_, i) => i < B.length - 1 ? `<span data-i="${i}"></span>` : `<em><span data-i="${i}"></span><b>${end}</b></em>`).join('')}</div><div class="cue"></div><div class="tiles">${T.map(i => `<button class="tl en wtl" data-l="${esc(B[i])}">${esc(B[i])}</button>`).join('')}</div><div class="row"><button class="btn s" data-h>${ic.vol}<span>听一遍</span></button></div></div>`, { on: { '[data-h]': () => say('t', en), '[data-i]': e => { if (at < B.length && e.textContent) word(e.textContent); }, '[data-l]': async (b, done) => {
    const p = b.closest('.pc'); if (b.disabled || at >= B.length) return; if (b.dataset.l === B[at]) { b.disabled = true; const e = $(`.sent [data-i="${at}"]`, p); e.textContent = B[at]; e.classList.add('ok'); at++; bad = 0; p.querySelectorAll('.hi').forEach(x => x.classList.remove('hi')); $('.cue', p).textContent = ''; sfx.letter(at); const last = at >= B.length, w = word(b.dataset.l); if (last) { await Promise.race([w, wait(1200)]); if (!p.isConnected) return; sfx.ok(); say('t', en); await wait(900); if (p.isConnected) done(true); } }
    else { bad++; sfx.no(); word(b.dataset.l); b.classList.remove('nope'); b.offsetWidth; b.classList.add('nope'); $('.cue', p).textContent = at ? `“${B[at - 1]}” 后面不是 “${b.dataset.l}”` : `开头不是 “${b.dataset.l}”`; if (bad > 1) [...p.querySelectorAll('.tl:not([disabled])')].find(x => x.dataset.l === B[at])?.classList.add('hi'); } } } });
}
// —— 小动物来袭：凭记忆说学过的词，句子伤害更高；每个词一场最多 2 次 ——
const nrm = norm;
const sentences = () => { const L = Object.keys(S.ph || {}).map(en => [en, PHR.flatMap(p => p.l).find(x => x[0] === en)?.[1]]); for (const k in RIDES) for (const q of RIDES[k].l) if (S.rd?.[q[0]]) L.push(q); for (const n in TALK) for (let i = 0; i < Math.min(S.met[n] || 0, TALK[n].length); i++) for (const [who, en, zh] of TALK[n][i].l) if (who === 'p' && en.split(' ').length > 2) L.push([en, zh]); for (const n in CHAT) for (const c of CHAT[n]) for (const r of c.r) for (const [en, zh] of r.p) if (S.sy?.[en] && en.split(' ').length > 2) L.push([en, zh]); L.push(...book.sentences()); return L.filter(x => x[1]); };
const EDGE = { pick: 2, pencil: 3, fork: 4 }, edge = () => Object.keys(EDGE).reduce((a, k) => a + (wearing(k) ? EDGE[k] : 0), 0); // 武器只加一点，不会说就打不出伤害
export const power = w => edge() + 10 + (w.length > 5 ? 5 : 0) + (S.w[w].bad ? 5 : 0);
function hits(t, sees) { // 从听到的话里找出学过的句子和词。sees(k) 是现在能打几成：1、.5 或 0（要等一等、用完了）
  let s = ' ' + nrm(t) + ' '; const R = [], add = (k, zh, d) => { const c = sees(k); R.push({ k, zh, d: Math.ceil(d * c), no: !c }); }; for (const [en, zh] of sentences()) { if (R.some(x => x.k === en)) continue; const T = nrm(en).split(' '), H = s.trim().split(' '); let i = 0, ok = 0; for (const w of T) { const j = H.findIndex((h, k) => k >= i && (h === w || alts(w).some(a => nrm(a) === h))); if (j >= 0) { ok++; i = j + 1; } } if (ok >= Math.max(3, T.length)) { add(en, zh, 30 + 5 * Math.max(0, T.length - 3) + (wearing('spoon') ? 8 : 0)); for (const w of T) s = s.replace(' ' + w + ' ', ' '); } }
  for (const w of learned().sort((a, b) => b.length - a.length)) { const f = [w, ...alts(w)].map(nrm).find(a => s.includes(' ' + a + ' ')); if (!f) continue; s = s.replace(' ' + f + ' ', ' '); add(w, W[w].zh.split('、')[0], power(w)); } return R; }
// 血量跟着真正会读的词走：大约说出一半就能赢，最低 20，最高 100（只会 1 个词时是 10）
export const foeHp = n => n < 2 ? 10 : Math.min(100, Math.max(20, Math.ceil(n / 2) * 10));
// —— 血量：和平时头上那条是同一条，打完不会自己满 ——
const armor = n => Math.max(5, n - (wearing('button') ? 5 : wearing('cap') ? 8 : 0)); let grace = 1; // 每场第一次要被打倒时，先剩 1 点撑住，还来得及补血
const hit = n => { let me = st.hp() - Math.round(n); if (me <= 0 && grace && st.hp() > 1) { grace = 0; me = 1; toast('撑住了！快学一个词补血'); } if (me <= 0) { st.setHp(1); return 0; } st.setHp(me); return me; };
const healBtn = () => `<button class="btn s heal" data-heal><i class="hrt"></i><span>学一个词，补 30 血</span></button>`, pickHeal = () => { const D = urgent(), N = Object.keys(W).filter(w => !has(w) && W[w].at && G.pic?.(w) && w.length < 8); return D.length && Math.random() < .5 ? D[0] : shuf(N)[0] || D[0] || shuf(learned())[0]; };
async function healUp() { const w = pickHeal(); let r; if (!has(w)) r = await teach(w, { n: '学会它，补 30 血', sent: false }); else r = await review(w); if (r === 'skip') { toast('没读对，没补到血'); return st.hp(); } st.setHp(st.hp() + 30); sfx.ok(); G.jump?.(); return st.hp(); }
export async function raid(kind) {
  const m = CRIT[kind], K = known(), L = K.length ? K : learned(), max = foeHp(L.length); const full = st.hpMax(), hurtBy = armor(20); grace = 1; let typed = false, tamed = 0, mute = 0, hp = max, me = st.hp(), heals = 0, n_ = 0, tip = {}, sel = null, msg = '', miss_ = 0, cards = [], use = {}, seq = []; const bad = new Set(); const bar = () => G.fight?.(hp / max, `${hp}/${max}`, me / full, `${me}/${full}`, `${m.kind} ${m.zh}`); bar();
  // 每个词、每句话一场最多说 2 次，第 2 次伤害减半，中间要先说 2 个别的（会的词太少时放宽）
  const gap = Math.min(2, L.length - 1), waits = k => { const u = use[k]; return !u || u.n > 1 ? 0 : Math.max(0, gap - new Set(seq.slice(u.at + 1).filter(x => x !== k)).size); }, sees = k => { const u = use[k]; return !u ? 1 : u.n > 1 || waits(k) ? 0 : .5; };
  await ask(`<div class="pc"><span class="nm mo">${m.kind} ${m.zh}</span><div class="zh">${m.hi}</div><div class="say2">看图说英文就能打中它。每个词最多说 2 次，第 2 次伤害减半，要先说 ${gap || 1} 个别的词。说一整句，伤害更大</div><div class="row">${btn('ok', '迎战', 'go')}</div></div>`);
  const strike = async R => { for (const h of R) { if (hp <= 0) break; const d = Math.ceil(h.d * (tip[h.k] > 1 ? .5 : 1)); use[h.k] = { n: (use[h.k]?.n || 0) + 1, at: seq.push(h.k) - 1 }; n_++; if (!typed) { said(h.k.includes(' ') && !W[h.k] ? h.k : null); if (W[h.k]) okd(h.k); } hp = Math.max(0, hp - d); if (S.w[h.k]?.due <= today()) reviewed(h.k, true); G.dmg?.(d, h.k, h.zh); await G.phit?.(h.k.includes(' ') && !W[h.k]); bar(); } tip = {}; sel = null; miss_ = 0; };
  const hurt = async (k = 1) => { me = hit(hurtBy * k); await G.mhit?.(); bar(); };
  // 四张图：没说过的排前面，再是能说第 2 次的；说过的换下去
  const ready = () => { let R = book.focus(shuf(L.filter(w => sees(w)))); if (!R.length) { use = {}; seq = []; R = shuf(L); } return R.sort((a, b) => sees(b) - sees(a)); };
  const deal = () => { const R = ready(); cards = cards.filter(w => sees(w) === 1); for (const w of R) if (cards.length < 4 && !cards.includes(w)) cards.push(w); };
  // 点图或点“提示”：第一下给首字母和字母数，第二下读出来并显示英文
  const hint = w => { sel = w; tip[w] = Math.min(2, (tip[w] || 0) + 1); msg = ''; if (tip[w] > 1) say('t', w); else sfx.tap(); };
  while (hp > 0 && me > 0) {
    // 日常物品变的怪物：血剩一半时出一句收服口令，每场一次，说对伤害很大
    if (m.back && !tamed && !typed && canHear() && hp <= max / 2) { tamed = 1; const r = await speak(m.back[0], m.back[1], { title: `${m.zh}没力气了！说出收服口令`, war: true }); if (r === 'quit') { me = 0; bar(); break; } if (r === 'ok') { const d = Math.min(hp, 40); hp -= d; n_++; G.dmg?.(d, m.back[0], m.back[1]); await G.phit?.(true); bar(); } else if (r === 'miss') await hurt(.5); continue; }
    if (!typed && !canHear()) { if (await micGate() === 'spell') typed = true; else if (!canHear()) mic.off = 'app'; continue; }
    if (typed) { const w = ready()[0]; await spell(w, { hard: true, war: true, title: `拼出“${W[w].zh.split('、')[0]}”来打它` }); if (spell.bad > 2) { miss(w); bad.add(w); await hurt(); } else await strike([{ k: w, zh: W[w].zh.split('、')[0], d: Math.ceil(power(w) * sees(w)) }]); continue; }
    deal(); if (miss_ > 1) for (const w of cards) tip[w] ??= 1;
    let last = []; const card = w => `<button data-c="${w}" class="${sel === w ? 'on' : ''}">${G.pic?.(w) ? `<img src="${G.pic(w)}" alt="">` : `<i class="en">${w[0].toUpperCase()}</i>`}<b>${W[w].zh.split('、')[0]}</b><span class="en">${tip[w] > 1 ? w : tip[w] ? w[0] + ' ' + w.slice(1).replace(/[a-z]/gi, '_ ').trim() : '&nbsp;'}</span>${sees(w) < 1 ? '<em>伤害减半</em>' : ''}</button>`;
    const old = Object.keys(use).map(k => [k, use[k].n > 1 ? 0 : waits(k), use[k].n]).sort((a, b) => (a[2] - b[2]) || (a[1] - b[1])).slice(0, 4), chips = old.map(([k, w, n]) => `<span class="${n > 1 ? 'end' : w ? 'wt' : 'rdy'}"><b class="en">${esc(k.length > 12 ? k.slice(0, 11) + '…' : k)}</b> ${n > 1 ? '说完了' : w ? `再说 ${w} 个别的` : '又能说了'}</span>`).join('');
    const r = await ask(`<div class="pc war"><div class="q">挑一个，大声说出英文</div><div class="tmr"><i style="animation-duration:${miss_ > 1 ? 40 : 25}s"></i></div><div class="fcs">${cards.map(card).join('')}</div><div class="hear ${msg ? 'bad' : ''}">${msg || (sel ? tip[sel] > 1 ? `跟着说 ${sel}，这次伤害减半` : '想起来了吗？再点一下，听读音' : '说哪个都行，忘了就点图')}</div><div class="micr"><button class="side" data-t><span style="font:700 24px Fred">?</span><span>提示</span></button><button class="mic" data-m aria-label="点一下，说出英文">${ic.mic}</button><button class="side quit" data-q><span style="font-size:20px">⚑</span><span>认输</span></button></div>${me <= st.LOWHP && heals < 3 ? healBtn() : chips ? `<div class="used st">${chips}</div>` : ''}</div>`, { ready: (p, done) => { const t = $('.tmr i', p); t.addEventListener('animationend', () => { if (p.contains(t)) done('slow'); }); }, on: { '[data-heal]': (b, done) => done('heal'), '[data-q]': (b, done) => { if (b._k) return done('quit'); b._k = 1; b.lastChild.textContent = '真认输？'; }, '[data-c]': (b, done) => { hint(b.dataset.c); done('tip'); }, '[data-t]': (b, done) => { hint(sel && !(tip[sel] > 1) ? sel : cards.find(w => !(tip[w] > 1)) || cards[(cards.indexOf(sel) + 1) % cards.length]); done('tip'); }, '[data-m]': async (b, done) => { if (b.classList.contains('on')) return stopListen(); b.classList.add('on'); const p = b.closest('.pc'), h = $('.hear', p); $('.tmr i', p).style.animationPlayState = 'paused'; h.className = 'hear live'; h.textContent = '正在听，请说'; const o = await listen(hs => { last = hs; return false; }, t => { if (h.isConnected) h.textContent = '听到：' + t; }); if (b.isConnected) done(o); } } });
    if (r === 'quit') { me = 0; bar(); break; } if (r === 'heal') { heals++; me = await healUp(); bar(); continue; } if (r === 'tip') continue; msg = ''; if (r === 'slow') { miss_++; if (sel) bad.add(sel); msg = '想太久啦，被它扑了一下'; await hurt(); continue; }
    if (r.st === 'off' || r.st === 'rec') { mic.off = r.why || 'app'; continue; } mic.off = '';
    if (r.st === 'none') { msg = '没听到声音，不算输，再说一次'; if (++mute > 2) { mute = 0; mic.off = 'mute'; } continue; } mute = 0;
    let B = []; const sum = R => R.reduce((a, h) => a + h.d + .1, 0); for (const t of [r.heard, ...last]) { const R = hits(t || '', sees); if (sum(R) > sum(B)) B = R; }
    const go = B.filter(h => !h.no); if (go.length) await strike(go); else if (B.length) { const k = B[0].k, w = waits(k); msg = use[k].n > 1 ? `${esc(k)} 这场说过 2 次了，换一个` : `${esc(k)} 要先说 ${w} 个别的词才能再用`; sfx.no(); } else { miss_++; if (sel) bad.add(sel); msg = `我听成了 “${esc(r.heard).slice(0, 24)}”${miss_ > 1 ? '，看着首字母再说一次' : '，再说一次'}`; await hurt(.5); }
  }
  const M = S.mon[kind] ??= { win: 0 }; save(); if (hp <= 0) { M.win++; M.day = today(); save(); await G.mdie?.(); sfx.win(); G.jump?.(); earn(10 + n_, `打败${m.zh}`); await ask(`<div class="pc"><div class="q">打败了${m.kind}${m.zh}！</div><div class="zh">${m.bye}</div><div class="en mid">${m.en}</div><div class="say2">${m.was ? `它变回了${m.was}` : `${m.kind}的英文`}。这场你用了 ${n_} 个词和句子</div><div class="row">${btn('ok', '太好了', 'go')}</div></div>`); return 'win'; }
  sfx.lose(); await G.mrun?.(); for (const w of cards) if (bad.size < 3 && !use[w]) bad.add(w); await lost(m.zh, [...bad]); return 'lose';
}
// 输了：被抢走一成金币（5 到 30，不会变负数），体力剩一半，没答对的词要复习。5 分钟内再打赢它，金币全拿回来
async function lost(nm, L) {
  const n = Math.min(S.coins, Math.max(5, Math.min(30, Math.round(S.coins * .1)))); S.coins -= n; st.setHp(st.hp() <= 20 ? 20 : Math.max(20, st.hp() - 30)); L = L.filter(w => W[w]); L.forEach(miss); G.robbed?.(n); save(); G.hud?.(); const all = S.loot?.n || 0;
  await ask(`<div class="pc"><div class="q">输给了${nm}</div><div class="loss"><div>${coinI}<b>-${n}</b><span>${n ? '金币被抢走' : '没有金币可抢'}</span></div><div><i class="hrt"></i><b>${st.hp()}</b><span>血量，学单词补回来</span></div><div>${ic.book}<b>${L.length} 个</b><span>词要复习</span></div></div>${L.length ? `<div class="used">${L.map(w => `<span><b class="en">${w}</b> ${W[w].zh.split('、')[0]}</span>`).join('')}</div>` : ''}<div class="say2">${all ? `它扛着 ${all} 个金币要逃了！大约 30 秒就会钻进洞里，追上它再打一次，赢了全部拿回来` : '练一练这些词，再来打它'}</div><div class="row">${btn('ok', all ? '快追！' : '我记住了', 'go')}</div></div>`);
}
export async function battle(kind, own) {
  const m = MON[kind], pool = shuf(known().filter(w => w.length > 2 && w !== own)).sort((a, b) => (S.w[b].bad ? 1 : 0) + (S.w[b].due <= today() ? 1 : 0) - (S.w[a].bad ? 1 : 0) - (S.w[a].due <= today() ? 1 : 0)), Q = [own, ...pool.slice(0, 4)]; let hp = 3, sh = st.hp(), i = 0, deaf = false, heals = 0; grace = 1; const wrong = new Set(); const bar = () => G.fight?.(hp / 3, `${hp * 30}/90`, sh / st.hpMax(), `${sh}/${st.hpMax()}`, `${m.kind} ${m.zh}`); bar();
  await ask(`<div class="pc"><span class="nm mo">${m.kind} ${m.zh}</span><div class="zh">${m.hi}</div><div class="say2">看中文，大声说出英文，说对了就能打中它。这里不能跳过</div><div class="row">${btn('ok', '迎战', 'go')}</div></div>`);
  while (hp && sh) {
    const w = Q[i++ % Q.length], zh = W[w].zh.split('、')[0], no = 4 - hp, hurt = async () => { wrong.add(w); sh = hit(armor(25)); bar(); await G.mhit?.(); }; let r = deaf ? 'deaf' : '';
    while (!r) { r = await speak(w, W[w].zh, { title: `第 ${no} 击：看中文，说英文`, item: w, hide: true, war: true }); if (r === 'deaf' && await micGate() === 'retry') r = ''; }
    if (r === 'deaf') { deaf = true; await spell(w, { hard: true, war: true, title: `第 ${no} 击：拼出“${zh}”` }); if (spell.bad > 2) { await hurt(); continue; } }
    if (r === 'quit') { sh = 0; bar(); break; }
    if (r === 'miss') { await hurt(); if (sh) await ask(`<div class="pc"><span class="nm mo">${m.zh}</span><div class="zh">没说对，被它撞了一下</div><div class="en mid">${w}</div><div class="zh">${W[w].zh}</div><div class="row"><button class="btn s" data-h>${ic.vol}<span>听</span></button>${btn('ok', '再来', 'go')}</div>${sh <= st.LOWHP && heals < 3 ? healBtn() : ''}</div>`, { on: { '[data-h]': () => say('t', w), '[data-heal]': async (b, done) => done('heal') } }) === 'heal' && (heals++, sh = await healUp(), bar()); continue; }
    hp--; await G.phit?.(); bar(); if (S.w[w]?.due <= today()) reviewed(w, true); if (hp) { toast(m.hit); await hold(wait(500)); }
  }
  const M = S.mon[kind] ??= { win: 0 }; if (!hp) { M.win++; M.day = today(); save(); await G.mdie?.(); sfx.win(); G.jump?.(); earn(10, `打败${m.zh}`); await ask(`<div class="pc"><div class="q">打败了${m.kind}${m.zh}！</div><div class="zh">${m.bye}</div><div class="say2">${deaf ? '这次话筒没打开，用拼写代替了开口说' : `一共赢了它 ${M.win} 次，收进了怪物图鉴`}</div><div class="row">${btn('ok', '太好了', 'go')}</div></div>`); return 'win'; }
  save(); sfx.lose(); await G.mrun?.(); await lost(m.zh, [...wrong]); return 'lose';
}

// 装备店：先学会这个词（怎么读、怎么拼、自己读）才能买；早就学过的，大声读一遍就行
export async function buyLesson(w) { const r = has(w) ? await speak(w, W[w].zh, { title: '你学过这个词，大声读出来就能买', item: w }) : await teach(w, { n: '买之前先学会它' }); return r !== 'skip'; }
