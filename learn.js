// 听到就能学：系统读出单词或句子，旁边冒出“学一学”，点一下就进去；学完当场给奖励，攒纽扣换装备和人物
import { W, GEAR, CAST } from './data.js'; import * as D1 from './data.js'; import * as D2 from './chapter.js'; import * as D3 from './cookd.js'; import * as D4 from './wildd.js'; import * as D5 from './chat.js'; import * as D6 from './dend.js';
import { S, save, has, coin, today } from './state.js'; import { snd, sfx } from './sound.js'; import { el, $, ic, coinI } from './ui.js'; import { sayLine, thing, G } from './lesson.js';
const norm = t => t.toLowerCase().replace(/[’]/g, "'").replace(/[.,!?…]/g, '').trim(), CJK = /[\u3400-\u9fff]/, EN = /^[A-Za-z][^\u3400-\u9fff]*$/;
// 所有台词里“英文后面跟着中文”的，都收进来，给提示配中文
const ZH = {}; { const add = (e, z) => { ZH[norm(e)] ??= [e, z.replace(/（.*?）/g, '')]; }, dig = (o, d) => { if (!o || typeof o !== 'object' || d > 9) return; if (Array.isArray(o)) for (let i = 1; i < o.length; i++) if (typeof o[i] === 'string' && typeof o[i - 1] === 'string' && CJK.test(o[i]) && EN.test(o[i - 1]) && / |[!?.]$/.test(o[i - 1])) add(o[i - 1], o[i]); for (const k in o) dig(o[k], d + 1); }; for (const m of [D1, D2, D3, D4, D5, D6]) for (const k in m) if (typeof m[k] === 'object') dig(m[k], 0);
  for (const l of `Follow me!|跟我来！
Here you are!|给你！
You found me!|你找到我了！
Not here!|不在这儿！
Too slow!|太慢啦！
Oh no!|哎呀！
Freeze!|别动！
Good night!|晚安！
Got you!|抓到你了！
Well done!|干得好！
Shake shake!|摇一摇！
Let's go!|出发！
Excuse me!|借过一下！
It is breaking!|要散架了！
Take off!|起飞！
All fixed!|修好了！
Here I come!|我来啦！
Way home|回家的路
Hide under the mushroom!|躲到蘑菇下面！
The tomatoes are red now.|番茄现在红了。
Living room|客厅
Banana slide|香蕉滑梯
Sugar stairs|方糖台阶
Tape slide|卷尺滑梯
Wake up!|醒醒！
Knock knock!|咚咚，有人吗！
A chick!|一只小鸡！
Up we go!|往上爬咯！
Beep beep!|滴滴！
Turn on!|打开！
Turn off!|关上！
Give me the cookie!|把饼干给我！
OK, OK! I am sorry!|好啦好啦！对不起！
Good morning!|早上好！`.split('\n')) add(...l.split('|')); for (const k in GEAR) add(GEAR[k][1], GEAR[k][0]); 'zero零one一two二three三four四five五six六seven七eight八nine九ten十'.replace(/([a-z]+)(.)/g, (_, e, z) => add(e, z)); }
let hold = 0, X = null, chip = null, now = null, next = null, life = 0; const seen = new Map(), T = () => performance.now(); // 句型句：把里面的单词换成中文
const PT = [[/^it is behind the (.+)$/, z => `它在${z}后面！`], [/^the star is on the (.+)$/, z => `星星在${z}上！`], [/^get the (.+)$/, z => `去拿${z}！`], [/^i want (?:a|an|some) (.+) please$/, z => `请给我${z}。`]];
const look = t => { const k = norm(t); if (ZH[k]) return ZH[k]; for (const [r, f] of PT) { const m = k.match(r), z = m && W[m[1]]?.zh; if (z) return [t, f(z.split('、')[0].replace(/（.*?）/g, ''))]; } };
export const nozh = new Set(), zhOf = t => W[norm(t)]?.zh || look(t)?.[1];
const learnt = k => (S.ln ??= {})[k] === today();
// 给一条：没学过的单词 5 枚，整句 3 枚，复习 1 枚；同一条一天只奖一次；连着学 3 条以上多 1 枚，6 条以上多 2 枚
// 跳动的金币：点一下就学。没学过的、学错的、到期该复习的才有
export const pill = n => `<i class="cnp">${coinI}<b>+${n}</b></i>`, want = w => !has(w) || S.w[w].bad || S.w[w].due <= today() ? worth(w) : 0, worthOf = (en, line = 1) => W[norm(en)] || !zhOf(en) ? 0 : worth(look(en)?.[0] || en, line);
const run = () => S.bt?.at && Date.now() - S.bt.at < 24e4 ? S.bt.run || 0 : 0, more_ = () => { const n = run(); return n > 5 ? 2 : n > 2 ? 1 : 0; };
export const worth = (en, line) => { const k = W[norm(en)] ? norm(en) : en; if (learnt(k)) return 0; return (line ? 3 : has(k) ? 1 : 5) + (has(k) && !line ? 0 : more_()); };
// —— 提示 ——
export function heard(v, t) { const k = norm(t), w = W[k] ? k : null; if (!X || !S.me) return; if (X.lesson()) return; const p = w ? [w, W[w].zh.split('、')[0]] : / /.test(k) || /^[a-z]+$/i.test(t) && ZH[k] ? look(t) : 0; if (p === 0) return; if (!p) { nozh.add(t); return; } if (learnt(w || p[0])) return; if (w && X.near() === w) return; const id = w || p[0]; if (T() < (seen.get(id) || 0) || now?.id === id) return; next = { id, en: p[0], zh: p[1], w, t: T() }; hold = .3; }
function show() { if (!next) return; if (T() - next.t > 6e4 || X.shown(next.en)) { next = null; return; } now = next; next = null; life = 10; seen.set(now.id, T() + 6e4); chip.innerHTML = `<span class="lx"><b class="en">${now.en}</b><small>${now.zh}</small></span>${pill(worth(now.en, !now.w))}`; chip.classList.toggle('long', now.en.length > 22); chip.hidden = false; chip.style.animation = 'none'; chip.offsetWidth; chip.style.animation = ''; }
const hide = () => { now = null; chip.hidden = true; };
export function setup(x) { X = x; snd.zh = (en, zh) => { ZH[norm(en)] ??= [en, zh]; }; chip = el('<button id="lrn" hidden aria-label="学一学刚才听到的"></button>'); $('#hud').append(chip); chip.onclick = () => { const n = now; if (!n || !X.idle()) return; X.unlock(); sfx.tap(); hide(); X.flow(Object.assign(() => go(n), { lrn: 1 })); }; snd.heard = heard; G.prize = prize; G.worth = en => / /.test(en.trim()) && !/^(woof|meow|quack|ribbit)/i.test(en) ? worth(en, 1) : 0; }
// 点东西上、话旁边的金币
export const can = () => X.idle(); // 点血条补血时学什么：先是学错的、到期的，再是看得见的新词，最后是一句话
export const cure = () => { const w = Object.keys(W).filter(k => W[k].at && X.pic(k) && want(k) > 0), bad = w.filter(k => has(k)), s = Object.values(ZH).filter(([en]) => / /.test(en) && en.length < 30 && worth(en, 1) > 0), r = a => a[Math.random() * a.length | 0]; if (bad.length) return [r(bad)]; const n = w.filter(k => k.length < 8); return n.length ? [r(n)] : w.length ? [r(w)] : s.length ? r(s) : [r(Object.keys(W).filter(has))]; }; export function tap(w, zh) { if (!X.idle()) return false; X.unlock(); sfx.coin(); hide(); next = null; X.flow(Object.assign(() => W[w] ? X.thing(w) : go({ en: w, zh }), { lrn: 1 })); return true; }
async function go(n) { if (n.w) return void await X.thing(n.w); prize(n.en, n.zh, await sayLine(n.en, n.zh, { title: '跟着读，读对就有奖励', raw: 1 })); }
// —— 奖励：先记账，等面板关了再热闹 ——
const bag = []; let up = null;
const goal = () => [8, 10][S.bt.g] || 12, gifts = () => { const a = Object.keys(GEAR).filter(k => !S.gear.includes(k)).sort((p, q) => GEAR[p][3] - GEAR[q][3]), b = Object.keys(CAST).filter(k => !S.own.includes(k)).sort((p, q) => CAST[p][2] - CAST[q][2]), g = a[0] && { k: a[0], n: GEAR[a[0]][0], pic: 'x_' + a[0], gear: 1 }, c = b[0] && { k: b[0], n: CAST[b[0]][0], pic: b[0] }; return (S.bt.g % 2 ? c || g : g || c) || { n: '30 金币' }; };
// r：ok 真读对；self、order 是话筒用不了，只给 1 枚、不给纽扣；skip 不给。cut：拼错扣掉的
export function prize(en, zh, r, nw, v0, cut = 0) { const off = r === 'self' || r === 'order'; const b = S.bt ??= { n: 0, g: 0 }, w = W[en] ? en : null, k = w || en; if (r === 'skip' || learnt(k)) return; const v = Math.max(1, (off ? 1 : v0 ?? (nw ? 5 + more_() : worth(en, !w))) - cut), c = nw ? 1 + (v > 1 ? coin(v - 1, 5) : 0) : coin(v, v0 != null ? 0 : 4); /* 新词的头 1 枚在记词时已经给了 */ for (const q in S.ln) if (S.ln[q] !== today()) delete S.ln[q]; S.ln[k] = today(); b.run = run() + 1; b.at = Date.now(); const add = off ? 0 : 1, from = b.n; b.n += add; const G_ = goal(), gf = gifts(); let gift = null; if (b.n >= G_) { b.n -= G_; b.g++; gift = gf; if (gf.gear) { const s = GEAR[gf.k][2]; S.gear.push(gf.k); gift.put = !S.on[s] && !(s === 'top' && S.on.body === 'sock') && !(gf.k === 'sock' && S.on.top); if (gift.put) S.on[s] = gf.k; } else if (gf.k) S.own.push(gf.k); else S.coins += 30; } save(); bag.push({ en, zh, w, c, add, from, all: G_, gift, gf, run: b.run, said: 0 }); return c || 1; }
function party(a) { const z = a.at(-1), c = a.reduce((s, q) => s + q.c, 0), gift = a.find(q => q.gift)?.gift, big = a.find(q => q.gift) || z, more = z.all - z.from - z.add, to = gift ? big.all : z.from + z.add, fr = gift ? big.from : Math.max(0, to - a.reduce((s, q) => s + q.add, 0)); up?.remove(); const pic = gift?.pic && X.pic(gift.pic), wp = z.w && X.pic(z.w);
  up = el(`<div id="won" class="${gift ? 'gift' : ''}"><div class="wc">${gift ? `${pic ? `<img src="${pic}" alt="">` : ''}<div><b class="wt_">${gift.n}送给你！</b><small>${gift.gear ? gift.put ? '已经帮你穿戴好' : '在“我的”里能换上' : gift.k ? '在“我的”里能换上' : '已经放进钱包'}</small></div>` : `${wp ? `<img src="${wp}" alt="">` : ''}<div><b class="en"></b><small></small></div>`}<span class="wr"><strong>+${c}${coinI}</strong>${z.run > 1 ? `<u>连学 ${z.run} 个</u>` : z.said ? '<u>开口多一颗</u>' : ''}</span></div><div class="wb"><div class="bts">${Array.from({ length: gift ? big.all : z.all }, (_, i) => `<i class="${i < to ? 'on' : ''} ${i >= fr && i < to ? 'nw' : ''}" style="--d:${.25 + (i - fr) * .18}s"></i>`).join('')}</div><p>${gift ? '再学新的，还有下一件礼物' : `再攒 ${more} 颗纽扣，送你${z.gf.n}`}</p></div></div>`); if (!gift) { $('.en', up).textContent = z.en; $('small', up).textContent = z.zh; }
  $('#app').append(up); const u = up; gift ? sfx.win() : sfx.coin(); X.cheer(z.w, gift); if (gift?.gear) X.dress(); if (gift?.k && !gift.gear) X.hud(); setTimeout(() => u.classList.add('off'), (gift ? 4200 : 2900) + (window.__stay || 0)); setTimeout(() => { u.remove(); if (up === u) up = null; }, (gift ? 4600 : 3300) + (window.__stay || 0));
  const at = $('#coins')?.closest('.chip'); if (at) { let x = 0, y = 0; for (let e = at; e && e.id !== 'app'; e = e.offsetParent) { x += e.offsetLeft; y += e.offsetTop; } const n = Math.min(8, 3 + (c >> 2)), W_ = $('#app').offsetWidth; for (let i = 0; i < n; i++) { const f = el(`<i class="flyc" style="--x:${x + 18 - W_ * .5}px;--y:${y + 8 - 120}px;--i:${i}">${coinI}</i>`); $('#app').append(f); setTimeout(() => f.remove(), 1700); } at.classList.remove('bump'); at.offsetWidth; at.classList.add('bump'); } }
export function step(dt) { const calm = X.idle(); hold -= dt; if (calm && bag.length && !up) party(bag.splice(0)); else if (!calm && up) { up.remove(); up = null; } /* 开始下一件事，奖励就让开 */ if (now) { life -= dt; if (!calm || life <= 0 || learnt(now.id) || X.shown(now.en)) hide(); /* 上面已经在说同一句，下面就收起来 */ else if (next && life < 5 && hold <= 0) show(); } else if (next && calm && !up && hold <= 0) show(); }
export const progress = () => { S.bt ??= { n: 0, g: 0 }; const g = gifts(); return { n: S.bt.n, all: goal(), gift: g.n, pic: g.pic }; };
