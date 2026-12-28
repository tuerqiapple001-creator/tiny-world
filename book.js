// 课本单词怎么进游戏。每个词按它是什么来学：
//  see 场景里有的东西 → 目标带你走过去学；act 动作 → 居民先教，再跟你一起做；find 形容词 → 学完从几样东西里找出符合的；talk 其余（because、usually…）→ 居民在对话里教，放进整句说
import { W, SENT, THINGS, cap } from './data.js'; import * as words from './words.js'; import { ask } from './ui.js'; import { sfx } from './sound.js'; import * as voice from './voice.js'; import { L as LN } from './vocab.js'; import * as text from './text.js'; import { where } from './place.js';
let X = null; export const setup = x => { X = x; }; // X：game.js 和 lesson.js 给的工具，见接入说明
const S = () => X.S(), DAY = 8; // 每天先学 8 个课本词，学完想继续也行
// —— 选好存档后：把这个存档的词放进词库；换存档时先把上一个的拿出来 ——
let undo = [];
export function apply(s) {
  undo.reverse().forEach(f => f()); undo = []; const zh = {}; for (const w in W) (zh[W[w].zh.split('、')[0]] ??= []).push(w);
  for (const o of s.imp || []) {
    const old = W[o.w], z = o.zh.replace(/；/g, '、'), first = z.split('、')[0], same = (zh[first] || []).filter(w => w !== o.w); (zh[first] ??= []).push(o.w);
    // 两个词中文一样（dad、father 都是爸爸）：说中文时加个提示，免得答对了却算错
    const hint = same.length ? same.some(w => w[0].toLowerCase() === o.w[0].toLowerCase()) ? `（${o.w.replace(/[^A-Za-z]/g, '').length} 个字母）` : `（${o.w[0]} 开头）` : '', z2 = hint ? [first + hint, ...z.split('、').slice(1)].join('、') : z;
    if (old) { const was = old.zh; if (o.own && !was.split('、').includes(first)) { old.zh = z2; undo.push(() => { old.zh = was; }); } }
    else { W[o.w] = { zh: z2, use: 1, imp: 1, k: o.k, tip: '', alt: words.alts(o.w), ph: o.w.includes(' ') ? 1 : 0 }; voice.plain(o.w); undo.push(() => { delete W[o.w]; }); }
    const sOld = SENT[o.w], pl = words.plainS(o.w, o.w.length), ns = o.s || sOld || [pl[0], pl[1] || o.zh]; SENT[o.w] = ns; voice.link(ns[0], o.w); undo.push(() => { if (sOld) SENT[o.w] = sOld; else delete SENT[o.w]; });
  }
}
export const warm = s => { const L = words.inUnit(s, s.cu ?? null).filter(o => !s.w?.[o.w]).slice(0, 12).map(o => o.w), due = (s.imp || []).filter(o => s.w?.[o.w]).map(o => o.w); if ((s.imp || []).length) { voice.npc(); voice.warm(L).then(() => voice.warm(due)); } };
export const pic = w => X.pic(w); export const units = () => (S().un || []).length;
// —— 今天该学哪个 ——
const today = () => X.today(), st = () => { const s = S(); if (!s.bk || s.bk.d !== today()) s.bk = { d: today(), n: 0, off: 0 }; return s.bk; };
export const left = () => { const s = S(); if (!s.imp?.length) return []; const cu = words.inUnit(s, s.cu ?? null).filter(o => W[o.w] && !s.w[o.w]); return cu.length ? cu : s.imp.filter(o => W[o.w] && !s.w[o.w]); };
const inScene = w => !W[w].imp && THINGS.includes(w);
export const kind = w => { const l = w.toLowerCase(); return inScene(w) ? 'see' : ACT[l] ? 'act' : FIND[l] ? 'find' : 'talk'; };
// 居民一次教 3 个（场景里有、又在同一层的留给“走过去学”）
export const batch = () => left().filter(o => !inScene(o.w) || !X.near(o.w)).slice(0, 3).map(o => o.w);
// 课文：当天的课本词学了 3 个、或者没有生词了，居民就带着学一段课文；每天一段，单元页里点“学课文”随时能接着学
const unit = () => { const s = S(), U = s.un || [], b = st(); return U.find(u => u.id === b.tu && text.parts(u).length) || U.find(u => u.id === s.cu && text.left(u) > 0) || (s.cu == null ? U.find(u => text.left(u) > 0) : null); };
const wantText = () => { const b = st(); return b.tu != null ? !!unit() : !b.off && (b.tx || 0) < 3 && (b.n >= Math.min(DAY, 3 * ((b.tx || 0) + 1)) || !left().length) && !!unit(); }; // 学 3 个词、学一段，穿插着来，一天最多带 3 段
// 这一段在哪里学：厨房、客厅、花园、浴室；看不出来，或者去不了，就在原地学
const PZ = { kitchen: '厨房', living: '客厅', garden: '花园', bath: '浴室', bedroom: '卧室', study: '书房' }, memo = new Map(), key = u => `${u.id}|${text.done(u)}|${words.textOf(u).length}`;
const site = u => { const k = key(u); if (st().np === k) return null; if (!memo.has(k)) { const P = text.seg(u); memo.set(k, P ? where(P, text.parts(u).flat(), X.spots()) : null); } return memo.get(k); };
const elsewhere = u => { const s = site(u); return s && s.z !== X.here() ? `去${PZ[s.z]}学下一段` : ''; };
let mv = null; const TX = () => ({ ...X, elsewhere, moveOn: u => { mv = u.id; } });
export const startText = id => { const u = (S().un || []).find(u => u.id === id); if (!u || !text.parts(u).length) return false; st().tu = id; st().np = null; X.halt?.(); X.save(); return true; };
export const textLeft = u => [text.parts(u).length, text.left(u), PZ[text.parts(u).length ? site(u)?.z : ''] || ''];
const wants = () => { const b = st(); return !b.off && b.n < DAY && left().length > 0; };
let host = null; const pickHost = z => { if (X.wild()) return null; if (z && z !== X.here()) { const L = X.npcs().filter(n => !X.busyNpc(n) && n.z > 7 === (z === 'living')); if (!L.includes(host)) host = L[0] || null; return host; } const L = X.npcs().filter(n => !X.busyNpc(n)); if (!host || !L.includes(host) || !X.reach(host)) host = L.filter(n => X.reach(n)).sort((a, b) => X.dist(a.x, a.z) - X.dist(b.x, b.z))[0] || null; return host; };
// 左上角的目标。没有要做的返回 null
export function goal() {
  X.settle(host); if (wantText()) {
    const u = unit(), b = st(), s = site(u), here = X.here(), T = `课文《${u.n}》　`, x = () => { b.tx = 9; b.tu = null; X.save(); X.toast('课文先放着，课本单元里随时能接着学'); };
    if (X.wild()) { if (!s || s.z === here) { const h = X.tutor(s?.w); return { t: `${T}去找${X.name(h.n)}`, p: [h.x, h.z], go: () => X.toTutor(h), x }; } if (b.tu == null) return null; return { t: `${T}去${PZ[s.z]}学`, p: X.exit(), go: () => X.home(s.z === 'garden' ? 'kitchen' : ['bath', 'bedroom', 'study'].includes(s.z) ? 'living' : s.z), x }; }
    if (s && !['kitchen', 'living'].includes(s.z)) { const k = key(u); return { t: `${T}去${PZ[s.z]}学`, p: X.far(X.gate(s.z)), go: () => X.enter(s.z, () => { b.np = k; X.save(); X.toast('那就在这里学'); }), x }; }
    const h = pickHost(s?.z); if (h) { if (s?.w) X.invite(h, s.w); return { t: `${T}去${s && s.z !== here ? PZ[s.z] : ''}找${X.name(h.n)}`, p: X.far([h.x, h.z]), go: () => X.toNpc(h), x }; }
  }
  if (X.wild()) return null;
  if (!wants()) return null; const o = left().find(o => inScene(o.w) && X.near(o.w)), b = st(), n = `课本 ${b.n}/${Math.min(DAY, b.n + left().length)}`, x = () => { b.off = 1; X.save(); X.toast('今天先不学课本词了，单词本里随时能再开始'); };
  if (o && b.n % 3 !== 2) { const p = X.spot(o.w); return { t: `${n}　去找${W[o.w].zh.split('、')[0]}`, p, go: () => X.toWord(o.w), x }; }
  const h = batch().length && pickHost(); if (h) return { t: `${n}　和${X.name(h.n)}学新词`, p: [h.x, h.z], go: () => X.toNpc(h), x }; if (o) return { t: `${n}　去找${W[o.w].zh.split('、')[0]}`, p: X.spot(o.w), go: () => X.toWord(o.w), x }; return null;
}
export const again = () => { const b = st(); b.off = 0; if (b.n >= DAY) b.n = 0; X.save(); }; // 单词本里点“接着学”
export const teachHere = () => { if (!wantText()) return false; const s = site(unit()); return !s || s.z === X.here(); };
export const offer = n => (wantText() && teachHere() || !wantText() && wants() && batch().length > 0) && (host === n || !host && pickHost() === n);
export const learnt = w => { if (S().imp?.some(o => o.w === w)) { st().n++; X.save(); } }; // state.learn 学会一个词时叫一下
// —— 居民带着学 ——
const line = k => { const L = LN.filter(l => l[0] === k), i = (line.i = (line.i || 0) + 1) % L.length; return L[i].slice(1); };
export async function session(n) { POSE = null;
  if (wantText()) { const u = unit(), b = st(); X.wave?.(); mv = null; const ok = await text.lesson(u, TX()); b.tx = Math.min(9, (b.tx || 0) + 1); b.tu = mv; host = null; X.save(); if (mv != null) X.toast('点左上角，去下一个地方'); return ok; }
  const nm = X.name(n.n), T = batch(), v = n.n; if (!T.length) return false; voice.warm(T); voice.npc(X.voice(n.n)); X.wave?.(); const [a, az] = line('open'); await X.line(nm, a, az, v, { b: `学 ${T.length} 个词` });
  let i = 0; for (const w of T) {
    X.step?.(i++ / (T.length + 1)); const [en, zh] = SENT[w], k = kind(w); await X.teach(w, { n: `${nm}教你`, sent: false });
    if (k === 'act') { const c = line('do'); await X.line(nm, c[0], c[1], v, { b: '好' }); const m = ACT[w.toLowerCase()]; await X.sayLine(m[1], m[2], { title: '边说边做' }); await X.act(m[0], n); }
    if (k === 'find') { const [r, en2, zh2] = FIND[w.toLowerCase()]; X.say(v, 'Which one is it?').then(() => X.say('t', w)); if (await choose(w, r)) await X.sayLine(en2, zh2, { title: '找到了！说出来' }); }
    if (k !== 'find') { const c = line('use'); await X.line(nm, c[0], c[1], v, { b: '我来说' }); await X.sayLine(en, zh, { title: '放进一句话里，读出来' }); }
    const g = line('good'); X.jump?.(); X.say(v, g[0]); X.toast(`${g[0]}　${g[1]}`);
  }
  if (T.length > 1) { const c = line('test'); await X.line(nm, c[0], c[1], v, { b: '记得' }); for (const w of [...T].reverse()) { const r = await X.speak(w, W[w].zh, { title: '看中文，说英文', hide: true }); X.reviewed?.(w, r); } }
  X.step?.(1); host = null; X.earn(6, '课本小课'); const e = line('end'); await X.line(nm, e[0], e[1], v, { b: '再见' }); X.done?.(); return true;
}
// 从三样东西里找出符合的那个，找错了能接着找
const picks = ({ q, zh, L, r }) => ask(`<div class="pc"><div class="q">${q}</div><div class="zh">${zh}</div><div class="pks">${L.map(x => `<button data-c="${x}"><img src="${X.pic(x)}" alt="${W[x].zh}"></button>`).join('')}</div></div>`, { on: { '[data-c]': (b, done) => { if (b.dataset.c === r) { b.classList.add('yes'); sfx.ok(); X.jump?.(); setTimeout(() => done(true), 700); } else { b.classList.remove('nope'); b.offsetWidth; b.classList.add('nope'); b.disabled = true; sfx.no(); } } } });
async function choose(w, r) { const no = Object.values(FIND).map(f => f[0]).filter((x, i, A) => x !== r && A.indexOf(x) === i && X.pic(x) && !(NOT[w.toLowerCase()] || []).includes(x)).sort(() => Math.random() - .5).slice(0, 2); if (no.length < 2 || !X.pic(r)) return true; return picks({ q: `<span class="en">Which one is ${w}?</span>`, zh: `哪一个是“${W[w].zh.split('、')[0]}”？`, L: [r, ...no].sort(() => Math.random() - .5), r }); }
// 形容词去现有的东西里找。[东西, 说的话, 中文]。只放确实说得通的
const FIND = { big: ['table', 'The table is big.', '桌子很大。'], small: ['berry', 'The berry is small.', '蓝莓很小。'], round: ['ball', 'The ball is round.', '球是圆的。'], soft: ['bread', 'The bread is soft.', '面包软软的。'], hard: ['nut', 'The nut is hard.', '坚果很硬。'], sour: ['lemon', 'The lemon is sour.', '柠檬很酸。'], sweet: ['honey', 'Honey is sweet.', '蜂蜜很甜。'], hot: ['coffee', 'The coffee is hot.', '咖啡很烫。'], yellow: ['banana', 'The banana is yellow.', '香蕉是黄色的。'], white: ['milk', 'The milk is white.', '牛奶是白色的。'], delicious: ['cookie', 'The cookie is delicious.', '饼干很好吃。'], fresh: ['bread', 'The bread is fresh.', '面包很新鲜。'], healthy: ['apple', 'Apples are healthy.', '苹果很健康。'] };
const NOT = { round: ['berry', 'nut', 'apple', 'lemon', 'cookie'], small: ['nut', 'cookie'], yellow: ['lemon', 'honey'], delicious: ['honey', 'bread', 'apple', 'banana', 'berry', 'coffee', 'milk', 'nut'], fresh: ['apple', 'berry', 'milk', 'lemon', 'banana', 'cookie', 'nut'], healthy: ['berry', 'milk', 'nut', 'banana', 'lemon', 'bread', 'honey'], sweet: ['berry', 'cookie', 'banana', 'apple'], soft: ['banana'], hard: ['ball', 'apple', 'cookie', 'table'], big: ['ball', 'apple', 'milk', 'bread', 'banana', 'coffee', 'honey'], hot: ['bread', 'milk'], sour: ['berry', 'apple'] }; // 也说得通的，不拿来当干扰
// 能真的做出来的动作：[动作, 说的话, 中文]
const ACT = { jump: ['jump', 'Look! I can jump!', '看！我会跳！'], run: ['run', 'Look! I can run!', '看！我会跑！'], dance: ['dance', 'Let’s dance together!', '我们一起跳舞吧！'], wave: ['wave', 'I wave to my friend.', '我向朋友挥手。'], turn: ['turn', 'Turn around!', '转一圈！'], sit: ['sit', 'I sit down.', '我坐下。'], 'sit down': ['sit', 'I sit down.', '我坐下。'], stand: ['stand', 'I stand up.', '我站起来。'], 'stand up': ['stand', 'I stand up.', '我站起来。'], swim: ['swim', 'I swim like a fish!', '我像鱼一样游泳！'], fly: ['fly', 'I want to fly!', '我想飞！'], climb: ['climb', 'I climb up and up!', '我爬呀爬！'], sleep: ['sleep', 'I go to sleep.', '我睡着了。'], nod: ['nod', 'I nod my head.', '我点点头。'], stop: ['stop', 'Run, run, stop!', '跑，跑，停！'], walk: ['walk', 'Let’s walk together!', '我们一起走！'], cheer: ['jump', 'Let’s cheer together!', '我们一起欢呼吧！'] };
export const show = (k, n) => X.act(k, n); // 自查用：直接看一个动作
export const lines = [...Object.values(FIND), ...Object.values(ACT)].map(x => x[1]); // 打包配音用
// 会动的一段：人物和居民一起做，约 2 秒。tween 来自 game.js
let POSE = null; export const pose = d => { const i = POSE ? POSE.D.indexOf(d) : -1; if (i >= 0) POSE.f(d, i); }; // 游戏每帧会重设人物姿势，所以在画之前再摆一次
const SECS = { jump: 1.7, wave: 1.9, run: 2.4, stop: 2.6, walk: 2.4, dance: 2.8, turn: 1.6, sit: 2.2, stand: 2.2, swim: 2.4, fly: 2.2, climb: 2.2, sleep: 2.6, nod: 1.6 };
export function act(k, dolls, tween) {
  const D = dolls.filter(Boolean), y = D.map(d => d.yaw); if (k === 'jump') D.forEach(d => { d.hop = 1.6; }); if (k === 'wave') D.forEach(d => { d.wave = 1.8; }); let q = 0;
  const f = (d, i) => {
    if (k === 'run') d.speed = q < .92 ? 5 : 0; if (k === 'walk') d.speed = q < .92 ? 2 : 0; if (k === 'stop') d.speed = q < .6 ? 5 : 0; if (k === 'turn') d.yaw = y[i] + 6.283 * q; if (k === 'dance') { d.yaw = y[i] + Math.sin(q * 19) * .5; d.hop = Math.max(d.hop, q < .9 ? .25 : 0); }
    if (k === 'sit') d.sit = q < .92 ? 1 : 0; if (k === 'stand') d.sit = q < .4 ? 1 : 0; if (k === 'swim') d.swim = q < .95; if (k === 'fly') d.air = q < .95 ? 1 : 0; if (k === 'climb') { d.climb = q < .95; d.climbT = q * 20; } if (k === 'sleep') d.lean = -1.35 * Math.min(1, q * 5, (1 - q) * 6); if (k === 'nod') d.lean = Math.abs(Math.sin(q * 9.4)) * .22;
  }, end = () => { if (POSE === P) POSE = null; D.forEach((d, i) => { d.sit = d.air = d.lean = d.speed = 0; d.swim = d.climb = false; d.yaw = y[i]; }); }, P = { D, f }; POSE = P; return tween(SECS[k] || 1.5, v => { q = v; if (v >= 1) end(); });
}
// —— 对战和复习优先用课本词 ——
export const focus = L => { const s = S(); if (!s.imp?.length) return L; const cu = new Set(words.inUnit(s, s.cu ?? null).map(o => o.w)), sc = w => (cu.has(w) ? 4 : W[w].imp ? 2 : 0) + (s.w[w]?.re ? 6 : s.w[w]?.bad ? 1 : 0) + (s.w[w]?.due <= today() ? 3 : 0); return [...L].sort((a, b) => sc(b) - sc(a)); };
const spoken = () => (S().un || []).flatMap(u => words.textOf(u)).filter(([en, zh]) => zh && S().sy?.[en] && en.split(' ').length > 2 && en.split(' ').length < 13).map(([en, zh]) => [en, zh]); // 跟读过的课文句子，打怪时也能用
export const sentences = () => [...spoken(), ...(S().imp || []).filter(o => SENT[o.w] && S().sy?.[SENT[o.w][0]] && SENT[o.w][0].split(' ').length > 2).map(o => SENT[o.w])]; // 说过的课本例句，是对战的大招
