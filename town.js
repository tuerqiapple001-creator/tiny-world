// 首页的纽扣镇：开场掉一颗纽扣，弹两下跳进“扣”字，小镇醒过来；平时云飘、挂饰轻摆、小人眨眼挥手。镜头不动、不晃。
// 图：nk-day/dusk（底图）、nk-bits-*（云和挂饰）、nk-act-*（小人动作）、nk-word（没有纽扣的标题）、nk-btn（那颗纽扣）
import { GA, CL, ACT, BTN } from './townd.js';
const W = 1720, HT = 792, TAU = Math.PI * 2, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, el = h => { const t = document.createElement('template'); t.innerHTML = h; return t.content.firstChild; };
const LAMP = [[107, 183, 24], [918, 203, 24], [1652, 217, 26], [348, 514, 29], [775, 483, 28], [1092, 482, 29], [1517, 500, 29]], WIN = [[578, 583, 22], [757, 578, 20], [1090, 555, 22], [1289, 560, 24], [872, 470, 14], [990, 468, 13], [1467, 497, 14]];
const HI = { douding: ["Hi! I'm Douding.", '嗨！我是豆丁。'], niangao: ['Nice to meet you!', '很高兴认识你！'], tiedan: ['Beep! Hello!', '哔！你好！'], fang: ["Let's play!", '一起玩吧！'] };
const sets = {}, img = (n, low) => { const i = new Image(); i.decoding = 'async'; if (low) i.fetchPriority = 'low'; i.src = n; i.ok = false; i.p = new Promise(r => { i.onload = () => { i.ok = true; r(); }; i.onerror = r; }); return i; };
export const dusk = () => { const h = new Date().getHours(); return h < 6 || h >= 18; };
const set = m => sets[m] ||= { bg: img(`nk-${m}.webp`), bits: img(`nk-bits-${m}.webp`), act: img(`nk-act-${m}.webp`, 1) };
set(dusk() ? 'dusk' : 'day'); const word = img('nk-word.webp'), btn = img('nk-btn.webp'); // 进页面就先下，等开始画面出来时多半已经好了
let cv = null, g = null, host = null, S = null, mode = 'day', raf = 0, last = 0, T = 0, skip = false, played = false, I = null, wake = -1, kick = 0, bits = [], who = null, tapF = null;
// —— 小人 ——
const DUR = { idle: [[2, 1]], blink: [[3, .045], [4, .09], [3, .045]], hop: [[5, .05], [6, .06], [7, .13], [6, .06], [5, .05], [2, .2]], wave: [8, 9, 10, 14, 15, 14, 10, 11, 12, 11, 10, 14, 15, 14, 10, 9, 8].map(f => [f, .062]) };
const rnd = (a, b) => a + Math.random() * (b - a);
function cast() { const awake = wake >= 0; who = Object.keys(ACT).map((n, i) => ({ n, q: [], f: awake ? 2 : 0, t: 0, next: awake ? rnd(.5, 3) : 0, wv: rnd(2, 6) + i, on: awake, at: .1 + .13 * (3 - i) })); }
function act(c, dt) {
  if (!c.on) { if (wake >= 0 && T - wake > c.at) { c.on = true; c.q = [[1, .1], [3, .07], [2, .08], ...DUR.hop, ...(c.n === 'douding' || c.n === 'tiedan' ? DUR.wave : [])]; c.t = 0; c.next = rnd(2, 4); } else { c.f = Math.sin(T * 1.6 + c.at * 9) > .75 ? 1 : 0; return; } }
  if (c.q.length) { c.t += dt; while (c.q.length && c.t >= c.q[0][1]) { c.t -= c.q[0][1]; c.q.shift(); } c.f = c.q.length ? c.q[0][0] : 2; return; }
  c.f = 2; c.t = 0; c.next -= dt; c.wv -= dt; if (c.wv <= 0) { c.q = DUR.wave.slice(); c.wv = rnd(7, 13); } else if (c.next <= 0) { c.q = DUR.blink.slice(); c.next = rnd(1.8, 4.5); }
}
// —— 画面 ——
const glow = (x, y, r, a, c) => { if (a <= .003) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(.35, `rgba(${c},${a * .42})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
const lit = i => wake < 0 ? 0 : Math.min(1, Math.max(0, (T - wake - .12 * i) / .35));
function paint(dt) {
  const D = mode === 'dusk'; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  const s = g.createLinearGradient(0, 0, 0, HT); (D ? [[0, '#3b4fa8'], [.35, '#8d6cc4'], [.62, '#ff9f86'], [.8, '#ffd49a']] : [[0, '#3fa2ee'], [.45, '#8fd2fb'], [.75, '#e3f6ff']]).forEach(c => s.addColorStop(...c)); g.fillStyle = s; g.fillRect(0, 0, W, HT);
  if (!S.bg.ok) return; const B = S.bits.ok;
  if (B) for (const [sx, sy, sw, sh, w, h, x, y] of CL) g.drawImage(S.bits, sx, sy, sw, sh, (x + T * 7 + 440 + w) % 2600 - 440 - w, y, w, h);
  g.drawImage(S.bg, 0, 0, W, HT);
  if (S.act.ok) for (const c of who) { act(c, dt); const [x, y, w, h, sy] = ACT[c.n]; g.drawImage(S.act, c.f * w + 2, sy + 2, w - 4, h - 4, x + 2, y + 2, w - 4, h - 4); } // 边上让 2 像素，免得邻格的颜色渗进来
  if (B) GA.forEach(([sx, sy, w, h, x, y, px, py], i) => { const a = calm ? 0 : .07 * Math.sin(T * 1.15 + i * .45) + kick * .5 * Math.sin(T * 9 - i * .55); g.setTransform(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), px, py); g.drawImage(S.bits, sx, sy, w, h, x - px, y - py, w, h); }); g.setTransform(1, 0, 0, 1, 0, 0);
  if (D) { // 灯：没醒时是暗的，醒了一盏盏亮起来
    LAMP.forEach(([x, y, r], i) => { const k = lit(i); if (k < 1) { g.globalAlpha = 1 - k; const q = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); q.addColorStop(0, '#c9a6b8'); q.addColorStop(.5, '#8c6f9a'); q.addColorStop(1, '#5d4b80'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r + .8, 0, TAU); g.fill(); g.globalAlpha = 1; } });
    WIN.forEach(([x, y, r], i) => { const k = lit(i + 1); if (k < 1) { g.globalAlpha = .62 * (1 - k); g.fillStyle = '#4a3c78'; g.beginPath(); g.ellipse(x, y, r * .92, r * 1.15, 0, 0, TAU); g.fill(); g.globalAlpha = 1; } }); g.globalCompositeOperation = 'lighter';
    LAMP.forEach(([x, y, r], i) => glow(x, y, r * 4.6, .36 * lit(i) * (1 + .1 * Math.sin(T * 1.3 + i * 2)), '255,196,120')); WIN.forEach(([x, y, r], i) => glow(x, y, r * 3.2, .3 * lit(i + 1) * (1 + .1 * Math.sin(T * 1.1 + i)), '255,190,90'));
    if (wake >= 0) for (let i = 0; i < 11; i++) { const p = i * 1.7, x = 400 + i * 80 + 46 * Math.sin(T * .31 + p) + 20 * Math.sin(T * .73 + p * 2), y = 560 + (i * 71) % 170 + 26 * Math.sin(T * .47 + p * 3); glow(x, y, 15, Math.min(1, T - wake) * (.45 + .4 * Math.sin(T * 1.4 + p * 5)), '255,240,150'); } g.globalCompositeOperation = 'source-over';
  } else { g.fillStyle = '#fff'; for (let i = 0; i < 12; i++) { const u = (T * (9 + i % 4 * 3) + i * 151) % 1800 - 40, y = 330 + (i * 97) % 340 + 22 * Math.sin(T * .6 + i); g.globalAlpha = .5; g.beginPath(); g.arc(u, y, 2.2 + i % 3, 0, TAU); g.fill(); } g.globalAlpha = 1; }
  bits = bits.filter(b => (b.t += dt) < b.l); for (const b of bits) { b.v += b.k * dt; b.x += b.u * dt; b.y += b.v * dt; const a = Math.min(1, (b.l - b.t) / b.l * 2); g.globalAlpha = a; if (b.s != null && B) { const [sx, sy, w, h] = GA[b.s]; g.save(); g.translate(b.x, b.y); g.rotate(b.r + b.t * b.w); g.drawImage(S.bits, sx, sy, w, h, -w / 2 * b.z, -h / 2 * b.z, w * b.z, h * b.z); g.restore(); } else { glow(b.x, b.y, b.z * (1 + b.t * 2.2), .85 * a, '255,255,255'); } } g.globalAlpha = 1;
}
const puff = (x, y) => { for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; bits.push({ x: x + Math.cos(a) * 58, y: y + 6 + Math.sin(a) * 16, u: Math.cos(a) * rnd(110, 190), v: Math.sin(a) * 40 - 26, k: 30, t: 0, l: rnd(.4, .6), z: rnd(17, 28) }); } }, burst = (x, y) => { for (let i = 0; i < 20; i++) { const a = rnd(-.5, Math.PI * .95); bits.push({ x, y, u: Math.cos(a) * rnd(120, 460), v: -rnd(60, 380) , k: 900, t: 0, l: rnd(.9, 1.4), z: rnd(.5, .95), s: i % GA.length, r: a, w: rnd(-7, 7) }); } };
// 画面按 cover 铺满，和背景图同一套算法
function view() { const w = host.clientWidth, h = host.clientHeight, k = Math.max(w / W, h / HT), p = parseFloat(getComputedStyle(cv).getPropertyValue('--px')) / 100 || .78; return { w, h, k, x: (w - W * k) * p, y: (h - HT * k) / 2 }; }
// —— 开场 ——
function intro() {
  const h1 = host.querySelector('h1'), b = h1.querySelector('.nkb'), v = view(), s = [h1.offsetLeft + b.offsetLeft + b.offsetWidth / 2, h1.offsetTop + b.offsetTop + b.offsetHeight / 2], at = (x, y) => [v.x + x * v.k, v.y + y * v.k], r = b.offsetHeight / 2, A = at(1205, 372), R = at(650, 388); A[0] = Math.min(A[0], v.w - 70); R[0] = Math.max(R[0], 84); A[1] -= r * 1.05; R[1] -= r * .95;
  // 每段：起点、终点、秒数、抛起高度、大小从到、转几圈
  I = { b, s, v, t: 0, i: 0, seg: [[[A[0] + v.w * .06, -r * 3], A, .62, 0, 1.5, 1.3, -.6], [A, R, .56, v.h * .2, 1.3, 1.2, -1], [R, s, .6, Math.max(r, R[1] - s[1]) * .32, 1.2, 1, 1]], a: .6 }; b.style.visibility = 'hidden';
}
function step(dt) {
  if (!I) return; const { b, s } = I; I.t += dt; let q = I.seg[I.i];
  if (I.i < 3 && I.t >= q[2]) { I.t -= q[2]; I.a += q[6]; I.i++; const [x, y] = q[1], tx = (x - I.v.x) / I.v.k, ty = (y - I.v.y) / I.v.k; kick = Math.min(1, kick + .55); if (I.i === 1) wake = T; if (I.i < 3) puff(tx, ty + b.offsetHeight / 2 / I.v.k); else { burst(tx, ty); host.querySelector('h1').classList.add('pop'); } q = I.seg[I.i]; }
  if (I.i === 3) { const e = Math.min(1, I.t / .45), z = 1 + .22 * Math.cos(e * 9) * (1 - e) ** 2; b.style.transform = e < 1 ? `scale(${z})` : ''; if (e >= 1) { I = null; played = true; } return; }
  const [p, e, d, up, z0, z1, tr] = q, u = I.t / d, k = I.i ? u : u * u, x = p[0] + (e[0] - p[0]) * u, y = p[1] + (e[1] - p[1]) * k - up * 4 * u * (1 - u), sq = I.i ? Math.max(0, 1 - I.t / .11) * .32 : 0, z = z0 + (z1 - z0) * u;
  b.style.visibility = ''; b.style.transform = `translate(${x - s[0]}px,${y - s[1]}px) scale(${z * (1 + sq * .7)},${z * (1 - sq)}) rotate(${(I.a + tr * u) * 360}deg)`;
}
function loop(now) {
  raf = requestAnimationFrame(loop); if (!cv?.isConnected) return stop(); const dt = Math.min(.05, (now - last) / 1000 || 0); if (!I && !bits.length && now - last < 30) return; last = now; T += dt; kick *= Math.exp(-dt * 1.5); step(dt); paint(dt);
}
export function stop() { cancelAnimationFrame(raf); raf = 0; if (cv && !cv.isConnected) { cv.width = 1; cv = g = I = null; bits = []; played = true; for (const k in sets) delete sets[k]; } } // 进了游戏就把图放掉，省内存
// 每次重画开始画面后调用；h1 里放没有纽扣的标题
export function mount(root, tap) {
  host = root; tapF = tap; const m = dusk() ? 'dusk' : 'day', fresh = !cv; if (I) { I = null; played = true; if (wake < 0) wake = T; } mode = m; S = set(m);
  if (fresh) { cv = el('<canvas class="nkc" width="1720" height="792" aria-hidden="true"></canvas>'); g = cv.getContext('2d'); if (calm || played) wake = played = 0; if (calm) played = true; cast(); } root.prepend(cv); root.classList.toggle('dusk', m === 'dusk');
  const h1 = root.querySelector('h1');
  if (h1) { const b = h1.querySelector('.nkb'); b.onclick = () => { if (!I && !calm) { tapF?.(); h1.classList.remove('pop'); intro(); } };
    for (const c of who) { const i = el('<i class="nkw"></i>'); i.c = c; i.onclick = () => hello(c); cv.after(i); } lay();
    if (!played && !I) { b.style.visibility = 'hidden'; const go = () => { if (host === root && b.isConnected && !played && !I) intro(); }; Promise.race([Promise.all([S.bg.p, S.bits.p, S.act.p, btn.p, word.p]), new Promise(r => setTimeout(r, 2500))]).then(() => setTimeout(go, 350)); } }
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
}
function lay() { if (!host?.isConnected) return; const v = view(); host.querySelectorAll('.nkw').forEach(i => { const [x, y, w, h] = ACT[i.c.n]; i.style.cssText = `left:${v.x + (x + w * .15) * v.k}px;top:${v.y + y * v.k}px;width:${w * .7 * v.k}px;height:${h * v.k}px`; }); }
addEventListener('resize', () => setTimeout(lay, 300));
function hello(c) {
  if (wake < 0) wake = T; const v = view(); tapF?.(); c.on = true; c.q = [...DUR.hop, ...DUR.wave]; c.t = 0; host.querySelector('.nks')?.remove(); const [x, y, w] = ACT[c.n], b = el(`<div class="nks"><b lang="en">${HI[c.n][0]}</b><small>${HI[c.n][1]}</small></div>`); host.append(b);
  const bw = b.offsetWidth, cx = v.x + (x + w / 2) * v.k, l = Math.max(12, Math.min(v.w - bw - 12, cx - bw / 2)); b.style.left = l + 'px'; b.style.top = Math.max(8, v.y + (y + 14) * v.k - b.offsetHeight - 8) + 'px'; b.style.setProperty('--t', cx - l + 'px'); setTimeout(() => b.remove(), 2600);
}
export const state = () => ({ wake, played, intro: !!I, kick, T, f: who?.map(c => c.f), ok: S && [S.bg.ok, S.bits.ok, S.act.ok] });
export const title = () => `<h1 class="nk" aria-label="纽扣镇"><img src="nk-word.webp" alt=""><img class="nkb" src="nk-btn.webp" alt="" style="left:${BTN[0]}%;top:${BTN[1]}%;width:${BTN[2]}%"></h1>`;
