// 居民求助的小冒险：①追饼干小偷 ②水池寻宝 ③爬高找星星。英文是线索：听懂了才知道往哪跑，用到的词当场学会
import { W, QUEST, CAST } from './data.js';
import { S, has, learn, save, today } from './state.js';
import { line, sayLine, speak, earn } from './lesson.js';
import { say, sfx, stop, snd } from './sound.js';
import { ask, btn, ic, el, $, toast } from './ui.js';
const shuf = a => [...a].sort(() => Math.random() - .5), zh1 = w => W[w].zh.split('、')[0];
export let Q = null; let X = null; // X：game.js 给的场景工具
export const setup = x => { X = x; };
const host = k => X.npcs.find(n => n.n === QUEST[k].who[0]) || X.npcs.find(n => n.n === QUEST[k].who[1]);
const ready = k => !Q && S.q[k] !== today() && host(k); // 做完的，第二天能再玩一次，线索会换
export const offer = n => Object.keys(QUEST).find(k => ready(k) && host(k) === n);
export const next = () => Object.keys(QUEST).filter(k => !S.q[k] && ready(k)).map(k => [k, host(k)]).sort((a, b) => X.D(a[1].x, a[1].z) - X.D(b[1].x, b[1].z))[0];
export const isHost = n => !!Q && Q.host === n;
// 正在做（没放下）；要不要紧张的音乐：只有追小偷的时候要
export const active = () => !!Q && !Q.off, tense = () => active() && Q.k === 'cookie' && ['run', 'hide', 'tired'].includes(Q.st);
const nm = () => `${QUEST[Q.k].name} ${Math.min(Q.i, Q.n)}/${Q.n}`, keep = () => { S.qp = Q ? { k: Q.k, i: Q.i, u: Q.used } : null; save(); };
// 走开了就先放下：收起提示、音乐照旧，进度留着；走回去、点一下、找居民都能接着做
export function pause(tip = true) { if (!Q || Q.off || Q.st === 'back') return; Q.off = 1; Q.m?.d.show(false); Q.m?.c.show(false); keep(); banner(); if (tip) toast(`${QUEST[Q.k].name}先放下了，想做再回来`); X.hud(); }
export function resume() { if (!Q || !Q.off) return; Q.off = 0; Q.best = 1e9; Q.lt = 0; Q._b = 0; Q.again?.(); if (Q.say) say(Q.host.n, Q.say); toast(`接着做：${nm()}`); X.hud(); }
export const giveUp = () => { S.qp = null; quit('好，这个先不做了'); save(); };
const menu = () => X.flow(async () => { const q = await ask(`<div class="pc"><div class="q">${nm()}</div><div class="zh">进度给你留着，想做的时候再接着来</div><div class="row">${btn('off', '不做了')}${btn('no', '先放着')}${btn('ok', '接着做', 'go')}</div></div>`); if (q === 'ok') resume(); else if (q === 'off') giveUp(); });
export const left = () => Q?.off ? { t: `${nm()}，接着做`, go: menu, p: Q.k === 'cookie' ? [Q.host.x, Q.host.z] : Q.at() } : null;
// 刷新网页以后，没做完的还在，先放着
export function restore() { const o = S.qp; if (!o || !QUEST[o.k] || Q) return; const h = host(o.k); if (!h) return; Q = { k: o.k, host: h, t: 0, i: o.i || 0, used: o.u || [], tip: '', mute: 1 }; GO[o.k](); Q.mute = 0; if (Q.i >= Q.n && Q.k !== 'cookie') { Q.st = 'back'; Q.say = ''; } else { Q.off = 1; Q.m?.d.show(false); Q.m?.c.show(false); } X.hud(); }
export function goal() {
  if (!Q || Q.off) return null; const help = Q.t > 25 && Q.at ? Q.at() : null; // 25 秒还没找到，箭头才出来帮忙
  if (Q.st === 'back') return { t: `回去找${CAST[Q.host.n][0]}`, p: [Q.host.x, Q.host.z], go: () => X.toNpc(Q.host) };
  return { t: Q.tip, p: Q.near ? Q.near() : help, go: () => { const a = Q.near?.() || help; if (Q.say) say(Q.host.n, Q.say); if (Q.near) X.chase(() => active() && Q.st !== 'back' && Q.st !== 'got' && Q.near?.()); else if (a && X.kit.pool(...a)) X.swimTo(...a); else if (a) X.goTo(...X.kit.near(...a)); } };
}
const banner = () => { let e = $('#clue'); if (!active() || !Q.say || X.busy() || X.ride()) { if (e) e.hidden = true; $('#hud').classList.remove('clue'); return; } if (!e) { e = el('<div id="clue"></div>'); $('#hud').append(e); } e.hidden = false; $('#hud').classList.add('clue'); const k = Q.say + (Q.zh || 0) + Q.i; if (Q._b === k) return; Q._b = k; e.innerHTML = `<button data-h>${ic.vol}<span><b class="en">${Q.say}</b><small>${Q.zh ? Q.say_zh : '点一下看中文'}</small></span><i>${Q.i + 1}/${Q.n}</i></button><button data-x aria-label="先放下">${ic.x}</button>`; $('[data-h]', e).onclick = () => { if (!Q) return; Q.zh = 1; Q._b = 0; say(Q.host.n, Q.say); }; $('[data-x]', e).onclick = () => { sfx.tap(); pause(); }; };
const clue = (en, zh, w) => { Q.say = en; Q.say_zh = zh; Q.zh = has(w) ? 0 : 1; Q.t = 0; Q.w = w; Q.best = 1e9; Q.lt = 0; snd.zh?.(en, zh); if (!Q.mute) say(Q.host.n, en); X.hud(); keep(); };
const lines = async (L, h) => { for (const [who, en, zh] of L) if (who === 'p') await sayLine(en, zh); else await line(who === 'z' ? '吱吱' : CAST[h.n][0], en, zh, who === 'z' ? 'zhizhi' : h.n); };
// 剧情里用词：没学过的先听怎么读再喊；学过的直接喊
async function use(w, how) {
  if (!has(w)) { say('t', w); await ask(`<div class="pc"><div class="q">${how}</div><div class="hw"><img src="${X.pic(w)}" alt=""><div><div class="en big">${w}</div><div class="zh">${W[w].zh}</div></div></div><div class="row"><button class="btn s" data-h>${ic.vol}<span>听</span></button>${btn('ok', '会读了，我来喊', 'go')}</div></div>`, { on: { '[data-h]': () => say('t', w) } }); }
  const r = await speak(w, W[w].zh, { title: `大声喊出来！${how}`, item: w }); if (learn(w, r === 'skip' ? 0 : 3)) { S.w[w].said = r === 'skip' ? 0 : 1; if (r !== 'skip') toast(`学会 ${w} +3 金币`, 'c'); } if (r === 'skip') S.w[w].bad = 1; save();
}
export function quit(msg) { if (!Q) return; Q.clean?.(); Q = null; const e = $('#clue'); if (e) e.hidden = true; if (msg) toast(msg); X.hud(); }
const finish = async k => { const q = Q, first = !S.q[k], d = QUEST[k]; await lines(d.end, q.host); S.q[k] = today(); q.clean?.(); Q = null; S.qp = null; X.hud(); sfx.win(); X.player.doll.hop = 1.2; earn(first ? 30 : 15, d.name); save(); await ask(`<div class="pc"><div class="q">小冒险完成：${d.name}</div><div class="say2">这次用到的词</div><div class="used">${[...new Set(q.used)].map(w => `<span><b class="en">${w}</b> ${zh1(w)}</span>`).join('')}</div><div class="row">${btn('ok', '太好了', 'go')}</div></div>`); };
export async function start(k, n) {
  const d = QUEST[k]; await lines(d.l, n); const r = await ask(`<div class="pc"><div class="q">${d.name}</div><div class="zh">${d.how}</div><div class="row">${btn('no', '等一下再说')}${btn('ok', '包在我身上', 'go')}</div></div>`); if (r !== 'ok') return;
  Q = { k, host: n, t: 0, i: 0, used: [], tip: '' }; GO[k](); keep();
}
export async function talkHost() { if (Q.off) resume(); if (Q.st === 'back') return finish(Q.k); await line(CAST[Q.host.n][0], Q.say || QUEST[Q.k].l[0][1], Q.say_zh || QUEST[Q.k].l[0][2], Q.host.n); }
const doll = (n, x, y, z, s = 1) => { const d = new X.Doll(n).addTo(X.kit.scene); d.root.position.set(x, y, z); d.root.scale.setScalar(s); d.sc = s; d.gy = y; return d; };
const GO = {
  // ① 吱吱叼着饼干躲到东西后面，听懂它躲在哪，跑过去喊出那个词，它就藏不住了。三次以后没力气了，追上它
  cookie() {
    const q = Q, p = X.player, k = X.kit, h = q.host; const at = k.near(h.x + 2.5, h.z + 1.5), m = q.m = { x: at[0], z: at[1], path: null, d: doll('zhizhi', at[0], k.y(...at), at[1]), c: doll('x_cookie', 0, 0, 0, .9) }; q.clean = () => { m.d.remove(); m.c.remove(); }; q.n = 3; q.st = 'run'; const seen = new Set();
    const spots = () => { const L = QUEST.cookie.words.filter(w => X.SP[w] && !seen.has(w)).map(w => ({ w, d: Math.hypot(X.SP[w].x - m.x, X.SP[w].z - m.z) })).filter(o => o.d > 6 && o.d < 30), a = shuf(L).sort((a, b) => has(a.w) - has(b.w)); return (a[0] || { w: shuf(QUEST.cookie.words.filter(w => !seen.has(w)))[0] }).w; };
    const back = w => { const s = X.SP[w], A = W[w].at; let b = null, bd = -1e9; for (let i = 0; i < 24; i++) { const r = s.r + .3 + (i % 3) * .4, x = A[0] + Math.cos(i * .785) * r, z = -A[1] + Math.sin(i * .785) * r; if (!k.free(x, z)) continue; const v = Math.hypot(x - p.x, z - p.z); if (v > bd) { bd = v; b = [x, z]; } } return b || k.near(s.x, s.z); };
    const run = () => { const w = spots(); seen.add(w); q.hide = w; q.say = ''; q.st = 'run'; q.t = 0; q.tip = '追上吱吱！'; q.near = () => [m.x, m.z]; const b = back(w); m.path = k.path(m.x, m.z, ...b); m.d.show(true); if (!q.mute) sfx.boo(); X.hud(); };
    const jumpOut = () => X.flow(async () => { const w = q.hide; q.used.push(w); await use(w, `吱吱就躲在${zh1(w)}后面`); q.i++; m.d.show(true); m.d.hop = .8; say('zhizhi', 'Oh no!'); toast('被你找到了！'); if (q.i >= q.n) tired(); else run(); });
    const tired = () => { q.st = 'tired'; q.say = ''; q.tip = '它跑不动了，抓住它！'; q.near = () => [m.x, m.z]; m.path = null; };
    q.at = () => q.st === 'hide' ? [X.SP[q.hide].x, X.SP[q.hide].z] : null; q.again = () => { [m.x, m.z] = k.near(p.x + (p.x > 20 ? -5 : 5), p.z > 7 ? h.z + 1 : p.z); m.d.show(true); if (q.i >= q.n) tired(); else run(); }; if (q.i >= q.n) tired(); else run();
    q.step = dt => { const l = Math.hypot(p.x - m.x, p.z - m.z); let v = 0; m.cd = (m.cd || 0) - dt;
      if (q.st === 'run') { v = l > 12 ? 0 : 4.6; if (!v && m.cd < 0) { m.cd = 5; m.d.wave = 1.5; m.d.yaw = Math.atan2(p.x - m.x, p.z - m.z); say('zhizhi', 'Too slow!'); toast('吱吱：Too slow! 太慢啦！'); } if (!m.path?.length) { q.st = 'hide'; q.near = null; m.d.show(false); q.tip = '听线索，它躲在哪？'; clue(`It is behind the ${q.hide}!`, `它在${zh1(q.hide)}后面！`, q.hide); } }
      else if (q.st === 'tired') { v = l < 5 ? 2.5 : 1.2; if (!m.path?.length || m.cd < 0) { m.cd = 1.1; let b = null, bd = -1; for (let i = 0; i < 10; i++) { const a = Math.random() * 6.28, x = m.x + Math.cos(a) * 4, z = m.z + Math.sin(a) * 4; if (!k.free(x, z) || !k.los([m.x, m.z], [x, z])) continue; const u = Math.hypot(x - p.x, z - p.z); if (u > bd) { bd = u; b = [x, z]; } } m.path = b ? [b] : k.path(m.x, m.z, ...k.near(m.x + 3, m.z)); } if (l < 1.15 && !X.busy() && !X.ride()) { q.st = 'got'; X.flow(async () => { m.d.hop = .6; await lines(QUEST.cookie.catch, q.host); await sayLine('Give me the cookie!', '把饼干给我！', { title: '大声对它说' }); await lines([['z', 'OK, OK! I am sorry!', '好啦好啦！对不起！']], q.host); m.d.show(false); q.used.push('cookie'); await use('cookie', '饼干抢回来了'); q.st = 'back'; q.say = ''; sfx.win(); X.hud(); }); } }
      if (q.st === 'hide' && !X.busy() && !X.ride()) { const s = X.SP[q.hide]; if (X.D(s.x, s.z) < s.r + .5 || l < 1.9) jumpOut(); else { const wr = QUEST.cookie.words.find(w => w !== q.hide && X.SP[w] && X.D(X.SP[w].x, X.SP[w].z) < X.SP[w].r + .1); if (wr && q.wr !== wr) { toast(`这里是 ${wr}（${zh1(wr)}），没有吱吱`); sfx.no(); } q.wr = wr; } }
      const g = m.path?.[0]; if (v && g) { const a = g[0] - m.x, b = g[1] - m.z, u = Math.hypot(a, b), s = v * dt; if (u < .15) m.path.shift(); else { m.x += a / u * Math.min(s, u); m.z += b / u * Math.min(s, u); m.d.yaw = Math.atan2(a, b); } } m.d.speed = v; const y = k.y(m.x, m.z); m.d.gy = y; m.d.root.position.set(m.x, y, m.z); m.d.update(dt); m.d.shadow();
      const own = q.st === 'back', vis = own || (q.st !== 'hide' && q.st !== 'got'); m.c.show(vis); m.c.yaw += dt * 1.5; m.c.gy = null; m.c.sh.forEach(s => { s.visible = false; }); m.c.blob.visible = false; m.c.root.position.set(own ? p.x : m.x, (own ? p.doll.root.position.y : y) + 2.15, own ? p.z : m.z); m.c.update(.001); };
  },
  // ② 船长的东西掉进水池。听他要哪一样，游过去捞；捞错会漂走
  pool() {
    const q = Q, p = X.player, items = [['button', 'x_button', 1.2], ['bottle cap', 'x_cap', 1.1], ['acorn', 'x_acorn', .8], ['paper boat', 'x_paper', .8], ['leaf', 'x_leaf', 1]].map(([w, d, s], i) => { const x = 43 + (i % 3) * 5.4, z = -6.8 - (i > 2 ? 6 : 1.5); return { w, x, z, a: Math.random() * 6, d: doll(d, x, -1.3, z, s) }; }); q.clean = () => items.forEach(i => i.d.remove()); q.n = 3; q.st = 'swim'; const L = shuf(items).sort((a, b) => has(a.w) - has(b.w)).slice(0, 3);
    const nextOne = () => { q.now = L[q.i % 3]; q.at = () => [q.now.x, q.now.z]; q.tip = '跳进水池，把它捞上来'; clue(`Get the ${q.now.w}!`, `把${zh1(q.now.w)}捞上来！`, q.now.w); }; if (q.i < q.n) nextOne();
    q.step = dt => { const t = X.time(); for (const i of items) { if (i.got) continue; i.x += Math.sin(t * .4 + i.a) * .35 * dt + (i.px || 0) * dt; i.z += Math.cos(t * .33 + i.a) * .35 * dt + (i.pz || 0) * dt; i.px = (i.px || 0) * (1 - dt); i.pz = (i.pz || 0) * (1 - dt); i.x = Math.max(40.6, Math.min(56.4, i.x)); i.z = Math.max(-17, Math.min(-5.2, i.z)); i.d.gy = null; i.d.sh.forEach(s => { s.visible = false; }); i.d.blob.visible = false; const Y = { 'x_button': .5, 'x_cap': .5, 'x_acorn': 1.05, 'x_paper': 1.0, 'x_leaf': .35 }[i.d.name] * i.d.sc; i.d.yaw += dt * .3; i.d.root.position.set(i.x, -1.05 - Y + Math.sin(t * 1.6 + i.a) * .06, i.z); i.d.update(.001); if (i.d.g.armL) i.d.g.armL.rotation.set(0, 0, 0);
        if (q.off || q.st !== 'swim' || !p.swim || X.busy() || Math.hypot(i.x - p.x, i.z - p.z) > 1.05) continue; if (i === q.now) { i.got = 1; X.flow(async () => { q.used.push(i.w); sfx.pop(); await use(i.w, `你捞到了${zh1(i.w)}`); i.d.show(false); q.i++; if (q.i >= q.n) { q.st = 'back'; q.say = ''; sfx.win(); toast('全捞上来了，回去找船长'); X.hud(); keep(); } else nextOne(); }); } else if (!(i.no > t)) { i.no = t + 2; const dx = i.x - p.x, dz = i.z - p.z, l = Math.hypot(dx, dz) || 1; i.px = dx / l * 3; i.pz = dz / l * 3; sfx.no(); say('t', i.w); toast(`这是 ${i.w}（${zh1(i.w)}），不是它要的`); } } };
  },
  // ③ 星星睡在高处。听懂在哪样东西上，爬上去叫醒它
  stars() {
    const q = Q, p = X.player, k = X.kit, h = q.host; q.n = 3; q.st = 'climb'; const seen = new Set(), s = q.s = { d: doll('x_star', 0, -50, 0, 1.15) }; q.clean = () => s.d.remove();
    const nextOne = () => { const L = QUEST.stars.words.filter(w => !seen.has(w) && k.topOf(w)).map(w => ({ w, d: X.D(W[w].at[0], -W[w].at[1]) })).filter(o => o.d < 42), w = (shuf(L).sort((a, b) => has(a.w) - has(b.w))[0] || { w: 'bread' }).w; seen.add(w); [s.x, s.y, s.z] = k.topOf(w); q.w = w; q.at = () => [s.x, s.z]; q.tip = '爬上去，叫醒星星'; clue(`The star is on the ${w}!`, `星星在${zh1(w)}上面！`, w); }; if (q.i < q.n) nextOne(); else s.y = -50;
    q.step = dt => { const t = X.time(); s.d.yaw += dt * 1.2; s.d.gy = null; s.d.sh.forEach(e => { e.visible = false; }); s.d.show(q.st === 'climb'); s.d.root.position.set(s.x, s.y + .45 + Math.sin(t * 2) * .12, s.z); s.d.update(.001); s.g = (s.g || 0) - dt; if (s.g < 0 && q.st === 'climb') { s.g = .5; X.burst(s.x, s.y + 1, s.z, 1, 'y', .4); }
      if (!q.off && q.st === 'climb' && !X.busy() && !X.ride() && Math.hypot(p.x - s.x, p.z - s.z) < 1.3 && Math.abs(p.doll.root.position.y - s.y) < 1.3) X.flow(async () => { const w = q.w; q.used.push(w); await use(w, `告诉星语，你爬到了${zh1(w)}上`); X.burst(s.x, s.y + 1, s.z, 30, 'y', 1.2); sfx.coin(); q.i++; if (q.i >= q.n) { q.st = 'back'; q.say = ''; toast('三颗星星都醒了，回去告诉它'); X.hud(); keep(); } else nextOne(); }); };
  },
};
export function step(dt) {
  if (!Q) return; const q = Q, p = X.player, t = q.near?.() || q.at?.(), d = t ? Math.hypot(t[0] - p.x, t[1] - p.z) + (t[1] > 7 !== p.z > 7 ? 90 : 0) : 0;
  if (!q.off && !X.busy()) { q.t += dt; if (t && q.st !== 'back') { if (d < (q.best ?? 1e9) - .5 || d < 4) { q.best = d; q.lt = 0; } else q.lt = (q.lt || 0) + dt; const c = q.k === 'cookie', far = c ? d > 24 : d > Math.min(q.best, 60) + 8; if (q.lt > (d > 85 || X.ride() ? 8 : far ? c ? 14 : 8 : c ? 120 : 50)) pause(); } }
  else if (q.off && q.k !== 'cookie' && d < 5 && !X.busy() && !X.ride()) { if (q.far) { q.far = 0; resume(); } } if (q.off && d > 9) q.far = 1;
  if (!q.off || q.k !== 'cookie') Q?.step?.(dt); banner();
}
export const demo = k => { quit(); Q = { k, host: host(k) || X.npcs[0], t: 0, i: 0, used: [], tip: '' }; GO[k](); keep(); X.hud(); }; // 测试用
