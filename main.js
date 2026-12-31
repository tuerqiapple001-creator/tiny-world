// 一直有一件主线在身上：厨房 → 客厅 → 花园 → 浴室 → 卧室 → 书房，之后是一封接一封的居民来信；每满 5 级插一次突破任务
// 前两章的剧情在 story.js、story2.js，花园和浴室里的静音大王在 wild.js，这里管“现在的主线是什么”和来信
import { CH1, CH2, MAIL } from './chapter.js'; import { CAST, CRIT } from './data.js'; import * as ST from './state.js'; import { S, has, learned, due, save, today, level } from './state.js';
import { line, sayLine, earn } from './lesson.js'; import { say, sfx } from './sound.js'; import { ask, btn, ic, toast, Leave } from './ui.js'; import * as story from './story.js'; import * as quest from './quest.js'; import * as bk from './book.js';
let G = null; export const setup = x => { G = x; };
const CN = '一二三四五六七八九十', ZN = { 3: ['garden', '花园', 8, 's3'], 4: ['bath', '浴室', 7, 's4'], 5: ['bedroom', '卧室', 8, 's5'], 6: ['study', '书房', 8, 's6'] }, GOT = ['一滴金蜂蜜', '一颗银铃铛', '一颗金瓜子', '一个彩虹泡泡', '一滴月光', '一滴蓝墨水'], ML = 7;
// 第几章：1、2 由 story 演；3 到 6 在花园、浴室、卧室、书房；7 是居民来信；0 还没开始
export const chapter = () => !S.me || !S.st ? 0 : story.on() ? 1 : story.on2() || !S.s2?.n ? 2 : !S.s3?.n ? 3 : !S.s4?.n ? 4 : !S.s5?.n ? 5 : !S.s6?.n ? 6 : ML;
const zs = c => S[ZN[c][3]] ??= {}, zoneNo = n => ({ garden: 3, bath: 4, bedroom: 5, study: 6 })[n];
// ———————— 花园、浴室：静音大王什么时候出来 ————————
export function beat(n) { const c = zoneNo(n); if (chapter() !== c) return null; const s = zs(c), d = G.wild.done(n), N = ZN[c][2]; return !s.b0 ? 'b0' : !s.b1 && d >= N >> 1 ? 'b1' : s.b1 && d >= N ? 'b2' : null; }
export async function beatDone(n, k) {
  const c = zoneNo(n), s = zs(c); s[k] = 1; save(); if (k !== 'b2') return earn(10, k === 'b1' ? '追上了静音大王' : '主线有新进展'); s.n = 1; S.coins += 40; save(); let go = false;
  await G.flow(async () => { go = await ask(card(c)) === 'ok'; }); earn(50, `第${CN[c - 1]}章完成`); next(go);
}
// ———————— 一章做完的卡片 ————————
const BELL = '<svg class="mbell" viewBox="0 0 80 80"><circle cx="40" cy="13" r="6" fill="none" stroke="#8c9bb0" stroke-width="4"/><path d="M40 18c-14 0-18 12-19 25-.6 8-4 12-8 16h54c-4-4-7.4-8-8-16-1-13-5-25-19-25z" fill="#d9e2ee" stroke="#8c9bb0" stroke-width="3"/><path d="M30 28c-3 5-4 12-4 19" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round"/><circle cx="40" cy="65" r="7" fill="#f2bd45" stroke="#c98d1d" stroke-width="2.5"/></svg>',
  SEED = '<svg class="mbell" viewBox="0 0 80 80"><path d="M40 8c15 14 20 28 18 42-1.5 12-9 21-18 22-9-1-16.5-10-18-22C20 36 25 22 40 8z" fill="#f7c948" stroke="#c98d1d" stroke-width="3"/><path d="M34 26c-5 9-6 17-4 26" fill="none" stroke="#fff3c4" stroke-width="4.5" stroke-linecap="round"/></svg>',
  BUB = '<svg class="mbell" viewBox="0 0 80 80"><defs><linearGradient id="rb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffc2dc"/><stop offset=".4" stop-color="#c9e9ff"/><stop offset=".75" stop-color="#d3f7d6"/><stop offset="1" stop-color="#ffe9a8"/></linearGradient></defs><circle cx="40" cy="40" r="29" fill="url(#rb)" stroke="#9cc4e4" stroke-width="3"/><path d="M22 34c2-7 7-12 13-14" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>';
const MOON = '<svg class="mbell" viewBox="0 0 80 80"><path d="M40 8c13 16 20 27 20 39a20 20 0 0 1-40 0C20 35 27 24 40 8z" fill="#fff1b8" stroke="#d9b54a" stroke-width="3"/><path d="M46 36a12 12 0 1 0 5 17 10 10 0 0 1-5-17z" fill="#f2c94c"/></svg>',
  INK = '<svg class="mbell" viewBox="0 0 80 80"><path d="M40 8c13 16 20 27 20 39a20 20 0 0 1-40 0C20 35 27 24 40 8z" fill="#3f7fd6" stroke="#25559c" stroke-width="3"/><path d="M30 38c-3 5-3 10-1 15" fill="none" stroke="#cfe3ff" stroke-width="4.5" stroke-linecap="round"/></svg>';
const CARD = { 2: [BELL, '客厅的声音回来了。静音大王逃去了花园，他好像也想学说话。', '去花园'], 3: [SEED, '花园又热闹起来了。静音大王一个人躲进了浴室，他在练习什么？', '去浴室'], 4: [BUB, '静音大王说出了 Hello，他现在是你的朋友了！还有两样材料，他先去卧室找月光了。', '去卧室'], 5: [MOON, '静音大王用英语请月亮帮忙，拿到了一滴月光。最后一样在书房。', '去书房'], 6: [INK, '6 样材料全找到了！你变大过一次，也有了好多朋友。大家都给你写信来了。', '看看来信'] };
const card = c => `<div class="pc"><div class="q">第${CN[c - 1]}章完成！</div>${CARD[c][0]}<div class="say2">找到${GOT[c - 1]}　${c}/6</div><div class="zh">${CARD[c][1]}</div><div class="row">${btn('no', '先逛逛')}${btn('ok', CARD[c][2], 'go')}</div></div>`; export const doneCard = card;
// 上一件做完，下一件马上接上；点了“接着去”就直接出发
export function next(go) { G.hud(); if (!go) return; const c = chapter(); if (c === ML && !G.kit.Z) return void setTimeout(() => goal()?.go?.(), 300); if (c === 3 && !G.kit.Z) return void setTimeout(() => goal()?.go?.(), 600); if (c > 3 && G.kit.Z) setTimeout(() => G.wild.leave(), 600); }
// ———————— 突破任务：每满 5 级一次，试卷在 exam.js。先不做也行，明天再提醒 ————————
let EX, exT = 0; const exLv = () => { const l = Math.floor(level() / 5) * 5; return l > (S.ex || 0) ? l : 0; };
const exam = () => { if (EX === undefined) { EX = null; import('./exam.js').then(m => { EX = m; G?.hud?.(); }).catch(() => {}); } return EX; };
const exNow = () => { const l = exLv(); return l && S.exo !== today() && exam()?.ready(l) ? l : 0; };
async function doExam() {
  const l = exNow(); if (!l || G.kit.Z) return; let r = null, put = 0;
  await G.flow(async () => { r = await EX.run(l); if (r?.later) { put = 1; r = null; } });
  if (put) { S.exo = today(); save(); toast('好，明天再提醒你'); return G.hud(); } if (!r) return G.hud(); if (r.pass) { S.ex = l; S.coins += 0; save(); sfx.win(); G.X.player.doll.hop = 1.2; earn(l * 10, `突破 ${l} 级，做对 ${r.score}/${r.all}`); } else { S.exo = today(); save(); toast(`做对 ${r.score}/${r.all}，先去玩别的，明天再来突破`); } G.hud();
}
// ———————— 居民来信 ————————
const alt = (n, ...no) => n !== S.me && !no.includes(n) ? n : ['niangao', 'fang', 'douding', 'tiedan', 'tuantuan'].find(q => q !== S.me && !no.includes(q));
function mail() { // 现在这封信。S.ml：k 第几封，i 做到第几步（-1 没拆），j 每步的记录，n 一共做完几封
  const o = S.ml ??= { k: 0, i: -1, n: 0, j: {} }, m = MAIL[o.k % MAIL.length], n = alt(m.n), to = alt(m.to, n); return { o, m, n, to }; }
const nm = n => CAST[n][0], npc = n => G.npcs.find(q => q.n === n);
// 每种小事：能不能做、开始时记下什么、做完没有、目标怎么写。做不了的自动换一种
const dueN = () => due().length + (ST.dueS?.().length || 0), newLeft = () => { const z = G.zone(); return bk.left().length || (z && z[1].some(w => !has(w) && G.SW(w))); }, wins = () => Object.values(S.mon).reduce((a, m) => a + (m.win || 0), 0), plays = { slide: '滑一次香蕉滑梯', boat: '划一次核桃船', jump: '跳一次海绵蹦床' };
const K_ = {
  word: { ok: newLeft, n: 2, t: j => `学会 2 个新词 ${j.c}/2`, now: () => learned().length, go() { const b = bk.goal(); if (b) return b; const z = G.zone(), w = z && z[1].filter(w => !has(w) && G.SW(w)).sort((a, b) => dw(a) - dw(b))[0]; return w && { p: [G.SW(w).x, G.SW(w).z], go: () => G.toWord(w), x: `：${G.W[w].zh.split('、')[0]}` }; } },
  review: { ok: () => dueN() > 1, n: 2, t: j => `复习 2 个学过的词 ${j.c}/2`, now: () => -dueN(), go: () => ({ go: () => G.flow(G.reviewAll) }) },
  chat: { ok: () => true, n: 1, t: () => '找人聊聊天', go: () => { const { n, to } = mail(), q = G.npcs.filter(q => q.n !== n && q.n !== to && !quest.offer(q) && !quest.isHost(q)).sort((a, b) => (S.met[a.n] || 0) + (S.ch[a.n] || 0) - (S.met[b.n] || 0) - (S.ch[b.n] || 0) || G.D(a.x, a.z) - G.D(b.x, b.z))[0]; return q && { p: [q.x, q.z], go: () => G.toNpc(q), x: `：${nm(q.n)}` }; } },
  phrase: { ok: () => G.phZone() >= 0, n: 1, t: () => '用学会的词说 3 句话', go: () => { const z = G.phZone(); if (z < 0) return null; const h = G.phHost(z); return { p: [h.x, h.z], go: () => G.toNpc(h), x: `：找${nm(h.n)}` }; }, now: () => Object.keys(S.ph).length / 3 | 0 },
  quest: { ok: () => !!quest.next(), n: 1, t: () => '有人在喊救命', now: () => Object.values(S.q).filter(v => v === today()).length, go: () => { const q = quest.next(); return q && { p: [q[1].x, q[1].z], go: () => G.toNpc(q[1]), x: `，去找${nm(q[1].n)}` }; } },
  fight: { ok: () => learned().length >= 5, n: 1, t: () => '赶走捣蛋的小家伙', now: wins, go: () => { const L = Object.keys(CRIT), k = L[mail().o.n % L.length]; return { x: `：${CRIT[k].kind}`, go: () => G.flow(async () => { const { o } = mail(), w = wins(); await G.fight(k); if (wins() === w) { o.lost = (o.lost || 0) + 1; if (o.lost > 1) { o.lost = 0; o.sw = 'chat'; } save(); } }) }; } },
  garden: { zone: 'garden', n: 1, ok: () => true, t: () => '去花园玩一个小任务' }, bath: { zone: 'bath', n: 1, ok: () => true, t: () => '去浴室玩一个小任务' }, bedroom: { zone: 'bedroom', n: 1, ok: () => true, t: () => '去卧室玩一个小任务' }, study: { zone: 'study', n: 1, ok: () => true, t: () => '去书房玩一个小任务' }
};
for (const k in plays) K_[k] = { ok: () => true, n: 1, t: () => plays[k], go: () => ({ p: [G.at(k).x, G.at(k).z], go: () => G.ride(k) }) };
for (const k of ['garden', 'bath', 'bedroom', 'study']) K_[k].go = () => ({ p: G.wild.GATE[k].at, go: () => toGate(k) });
const dw = w => { const s = G.SW(w); return G.D(s.x, s.z, s.y); };
// 第 i 步到底做什么：信上写的做不了（比如没有要复习的）就换一样，换好就不再变
function step(i) { const { o, m } = mail(); let j = o.j[i]; if (!j) { const used = Object.values(o.j).map(q => q.k), k = [i < 2 ? m.s[i] : '', 'review', 'phrase', 'word', 'chat', 'slide'].find(k => k && !used.includes(k) && K_[k].ok()) || 'jump'; j = o.j[i] = { k, b: K_[k].now?.() ?? 0, c: 0 }; save(); } return j; }
function count(i) { const j = step(i), k = K_[j.k]; if (j.ok) return j; if (k.now) j.c = Math.max(j.c, Math.min(k.n, k.now() - j.b)); if (j.k === 'review' && !dueN()) j.c = k.n; return j; }
function pass(i) { const { o } = mail(), j = o.j[i]; if (j.ok) return; j.ok = 1; o.i = i + 1; save(); sfx.ok(); earn(5, '信里的事做好一件'); G.hud(); }
const toGate = k => { const g = G.wild.GATE[k].at; if (G.D(...g) < (k === 'garden' || k === 'bath' ? 2.4 : 4)) return void G.wild.enter(k); G.goTo(...g, () => G.wild.enter(k)); };
function letterGoal() {
  const { o, m, n, to } = mail(), tag = `主线 · ${nm(n)}的来信${o.i < 0 ? '' : ` ${Math.min(4, o.i + 1)}/4`}`; if (o.i < 0) return { t: `${nm(n)}给你写信了，点这里看`, tag, go: open };
  if (o.i < 2) { const j = count(o.i), k = K_[j.k], g = k.go(); return { t: k.t(j) + (g?.x || ''), tag, p: g?.p, go: g?.go || (() => { o.j[o.i] = null; save(); G.hud(); }) }; }
  const w = o.i === 2 ? to : n, q = npc(w); return { t: o.i === 2 ? `把话带给${nm(w)}` : `回去告诉${nm(w)}，拿奖励`, tag, p: q && [q.x, q.z], go: () => q && G.toNpc(q) };
}
async function open() { // 拆信：先听，再看要做什么
  const { o, m, n, to } = mail(); let ok = 0; await G.flow(async () => { say(n, m.m[0]); const s = [0, 1].map(i => step(i)), go = await ask(`<div class="pc"><div class="q">${nm(n)}的来信</div><div class="mlt"><div class="en">${m.m[0]}</div><div class="zh">${m.m[1]}</div></div><div class="mlst">${[...s.map(j => K_[j.k].t(j).replace(/ \d\/\d/, '')), `给${nm(to)}带一句话`, `回来找${nm(n)}拿奖励`].map((t, i) => `<div><i>${i + 1}</i><span>${t}</span></div>`).join('')}</div><div class="row"><button class="btn s" data-h>${ic.vol}<span>听</span></button>${btn('ok', '好，我去', 'go')}</div></div>`, { on: { '[data-h]': () => say(n, m.m[0]) } }); ok = go === 'ok'; if (ok) { o.i = 0; for (const j of s) j.b = K_[j.k].now?.() ?? 0; save(); } });
  if (ok) setTimeout(() => goal()?.go?.(), 300);
}
// 走到居民面前：是不是主线要找的人。是就演这一段，返回 true
export async function meet(n) {
  if (chapter() !== ML) return false; const { o, m, n: from, to } = mail(); if (o.i === 2 && n === to) { await line(nm(to), 'Hello! Is there a message for me?', '你好！有话要带给我吗？', to); await sayLine(...m.t, { title: '把话带到，大声说出来' }); await line(nm(to), ...m.r, to, { b: '好的' }); o.i = 3; save(); earn(5, '话带到了'); return true; }
  if (o.i !== 3 || n !== from) return false; await line(nm(from), ...m.e, from, { b: '不客气' }); o.n++; o.k++; o.i = -1; o.j = {}; o.sw = ''; const six = o.n % 6 === 0; save(); sfx.win(); G.X.player.doll.hop = 1.2; earn(six ? 100 : 25, six ? '集满 6 枚邮票' : '一封信办好了'); const f = mail().n, c = (o.n - 1) % 6 + 1;
  const r = await ask(`<div class="pc"><div class="q">信办好了！</div><div class="mstp">${[1, 2, 3, 4, 5, 6].map(i => `<i class="${i <= c ? 'on' : ''}"></i>`).join('')}</div><div class="say2">${six ? '6 枚邮票集满，多送 40 金币' : `邮票 ${c}/6，集满送 40 金币`}</div><div class="zh">${nm(f)}又给你写了一封信</div><div class="row">${btn('no', '先逛逛')}${btn('ok', '看信', 'go')}</div></div>`); if (r === 'ok') setTimeout(open, 500); return true;
}
export const mark = n => { if (chapter() !== ML || !S.ml) return false; const { o, n: f, to } = mail(); return o.i === 2 && n === to || o.i === 3 && n === f; };
// 别处发生的事：chat 聊完天，zone 做完一个小任务，slide、boat、jump 玩过一次
export function ev(k, v) { if (chapter() !== ML || !S.ml) return; const { o } = mail(); if (o.i < 0 || o.i > 1) return; const j = step(o.i); if (!j.ok && (k === j.k && !K_[k].zone || k === 'zone' && K_[j.k].zone === v)) { j.c = 1; G.hud(); } }
// 主线走到哪：给带路用，看是不是刚做完一步
export const prog = () => { const z = n => (S[ZN[n][3]]?.n || 0) + G.wild.done(ZN[n][0]) + ['b0', 'b1', 'b2'].filter(k => S[ZN[n][3]]?.[k]).length; return [chapter(), S.st?.l ?? 0, S.st?.i ?? 0, S.s2?.l ?? 0, S.s2?.i ?? 0, z(3), z(4), z(5), z(6), S.ml?.n || 0, S.ml?.i ?? -1].join(); };
export const ahead = (a, b) => { a = a.split(',').map(Number); b = b.split(',').map(Number); for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return b[i] > a[i]; return false; };
export const again = n => { if (chapter() !== ML || !S.ml) return null; const { o } = mail(); if (o.i < 0 || o.i > 1 || K_[step(o.i).k].zone !== n || step(o.i).c) return null; const L = { garden: ['ants', 'frog', 'bus', 'veg', 'ducks', 'seeds', 'dot', 'sun'], bath: ['words', 'race', 'skate', 'scale', 'socks', 'mirror', 'tap'], bedroom: ['rocket', 'train', 'dream', 'tent', 'stars', 'lights', 'clock', 'torch'], study: ['fly', 'write', 'keys', 'hide', 'sand', 'sums', 'knight', 'rub'] }[n]; return L[Math.floor(o.k / MAIL.length + o.k) % L.length]; };
// ———————— 左上角的主线 ————————
export function goal() {
  const c = chapter(); if (!c) return story.goal(); const mid = c < 3 ? !story.resting() : c === ML && mail().o.i >= 0, l = !mid && !story.tense() && exNow(); if (l) return { t: `${l} 级突破任务，点这里开始`, tag: '主线 · 突破', go: doExam };
  if (c < 3) { const g = story.goal(), s = c === 1 ? S.st : S.s2; return { ...(g || { t: (c === 1 ? CH1 : CH2).lv[Math.min(4, Math.max(0, s?.l ?? 0))][0], go: () => {} }), tag: `主线 · 第${CN[c - 1]}章 ${Math.max(1, (s?.l ?? 0) + 1)}/5` }; }
  if (c < ML) { const [k, zh, N] = ZN[c]; return { t: { 3: '去花园，静音大王跑到那边了', 4: '去浴室，静音大王躲在里面', 5: '去卧室，静音大王在帮你找月光', 6: '去书房，拿最后一样材料' }[c], tag: `主线 · 第${CN[c - 1]}章 ${G.wild.done(k)}/${N}`, p: G.wild.GATE[k].at, go: () => toGate(k) }; }
  return letterGoal();
}
// 在花园、浴室里：同样挂着主线的名字
export function zone(g) { if (!g) return g; const n = G.wild.active(), c = chapter(); if (c === zoneNo(n)) return { ...g, tag: `主线 · 第${CN[c - 1]}章` }; if (again(n)) return { ...g, tag: `主线 · ${nm(mail().n)}的来信` }; return g; }
let T = 0; export function tick(dt) { if ((T -= dt) > 0) return; T = .5; if (chapter() === ML) { const { o } = mail(); if (o.i >= 0 && o.i < 2 && !G.X.busy()) { if (o.sw) { o.j[o.i] = { k: o.sw, b: 0, c: 0 }; o.sw = ''; save(); G.hud(); } const c0 = o.j[o.i]?.c, j = count(o.i); if (j.c >= K_[j.k].n) pass(o.i); else if (c0 !== j.c) { save(); G.hud(); } } } exNow(); }
// 单词本旁边的“今天”页：主线走到哪
export function info() {
  const c = chapter(); if (!c) return ''; const R = [['厨房', () => `${Math.max(1, (S.st?.l ?? 0) + 1)}/5`], ['客厅', () => `${(S.s2?.l ?? 0) + 1}/5`], ['花园', () => `${G.wild.done('garden')}/8`], ['浴室', () => `${G.wild.done('bath')}/7`], ['卧室', () => `${G.wild.done('bedroom')}/8`], ['书房', () => `${G.wild.done('study')}/8`]];
  return `<h3>主线</h3><div class="days">${R.map(([t, f], i) => i + 1 < c ? `<div class="ok"><span><b>第${CN[i]}章 ${t}：${GOT[i]}</b></span><em>${ic.ok}</em></div>` : i + 1 === c ? `<div class="now"><span><b>第${CN[i]}章 ${t}</b></span><em>${f()}</em></div>` : '').join('')}${c === ML ? `<div class="now"><span><b>${nm(mail().n)}的来信</b></span><em>邮票 ${S.ml.n % 6}/6</em></div>` : ''}</div>`;
}
export const jump = (c, o) => { S.st = { l: 5, i: 0, c: {}, v: {}, n: 1, op: 1, j: 1 }; S.s2 = { l: 5, i: 0, c: {}, v: {}, n: c > 2 ? 1 : 0 }; S.s3 = c > 3 ? { n: 1 } : {}; S.s4 = c > 4 ? { n: 1 } : {}; S.s5 = c > 5 ? { n: 1 } : {}; S.s6 = c > 6 ? { n: 1 } : {}; if (o) S.ml = { k: 0, i: -1, n: 0, j: {}, ...o }; save(); return story.begin().then(() => G.hud()); }; // 测试用
