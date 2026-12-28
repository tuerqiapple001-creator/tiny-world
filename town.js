// 首页的纽扣镇：开场一颗纽扣从天上直直掉进“扣”字，刚好贴合；小人在镇上走来走去（folk.js）。云飘、挂饰轻摆、傍晚亮灯。镜头不动、不晃。
// 图：nk-town-day/dusk（没有小人的底图）、nk-bits-*（云和挂饰）、nk-word（没有纽扣的标题）、nk-btn（那颗纽扣）
import { GA, CL, BTN } from './townd.js'; import * as folk from './folk.js';
const W = 1720, HT = 792, TAU = Math.PI * 2, calm = matchMedia('(prefers-reduced-motion: reduce)').matches, el = h => { const t = document.createElement('template'); t.innerHTML = h; return t.content.firstChild; };
const LAMP = [[107, 183, 24], [918, 203, 24], [1652, 217, 26], [348, 514, 29], [775, 483, 28], [1092, 482, 29], [1517, 500, 29]], WIN = [[578, 583, 22], [757, 578, 20], [1090, 555, 22], [1289, 560, 24], [872, 470, 14], [990, 468, 13], [1467, 497, 14]];
const sets = {}, img = n => { const i = new Image(); i.decoding = 'async'; i.src = n; i.ok = false; i.p = new Promise(r => { i.onload = () => { i.ok = true; r(); }; i.onerror = r; }); return i; };
export const dusk = () => { const h = new Date().getHours(); return h < 6 || h >= 18; };
const set = m => sets[m] ||= { bg: img(`nk-town-${m}.webp`), bits: img(`nk-bits-${m}.webp`) };
set(dusk() ? 'dusk' : 'day'); const word = img('nk-word.webp'), btn = img('nk-btn.webp'); // 进页面就先下，等开始画面出来时多半已经好了
let cv = null, gl = null, g = null, host = null, S = null, mode = 'day', raf = 0, last = 0, T = 0, skip = false, played = false, I = null, wake = -1, kick = 0, bits = [], tapF = null, hits = 0;
const rnd = (a, b) => a + Math.random() * (b - a);
// —— 画面 ——
const glow = (x, y, r, a, c) => { if (a <= .003) return; const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, `rgba(${c},${a})`); q.addColorStop(.35, `rgba(${c},${a * .42})`); q.addColorStop(1, `rgba(${c},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
const lit = i => wake < 0 ? 0 : Math.min(1, Math.max(0, (T - wake - .12 * i) / .35));
function paint(dt) {
  const D = mode === 'dusk'; g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
  const s = g.createLinearGradient(0, 0, 0, HT); (D ? [[0, '#3b4fa8'], [.35, '#8d6cc4'], [.62, '#ff9f86'], [.8, '#ffd49a']] : [[0, '#3fa2ee'], [.45, '#8fd2fb'], [.75, '#e3f6ff']]).forEach(c => s.addColorStop(...c)); g.fillStyle = s; g.fillRect(0, 0, W, HT);
  if (!S.bg.ok) return; const B = S.bits.ok;
  if (B) for (const [sx, sy, sw, sh, w, h, x, y] of CL) g.drawImage(S.bits, sx, sy, sw, sh, (x + T * 7 + 440 + w) % 2600 - 440 - w, y, w, h);
  g.drawImage(S.bg, 0, 0, W, HT);
  if (B) GA.forEach(([sx, sy, w, h, x, y, px, py], i) => { const a = calm ? 0 : .07 * Math.sin(T * 1.15 + i * .45) + kick * .5 * Math.sin(T * 9 - i * .55); g.setTransform(Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), px, py); g.drawImage(S.bits, sx, sy, w, h, x - px, y - py, w, h); }); g.setTransform(1, 0, 0, 1, 0, 0);
  if (D) { // 灯：没醒时是暗的，醒了一盏盏亮起来
    LAMP.forEach(([x, y, r], i) => { const k = lit(i); if (k < 1) { g.globalAlpha = 1 - k; const q = g.createRadialGradient(x - r * .35, y - r * .4, r * .1, x, y, r); q.addColorStop(0, '#c9a6b8'); q.addColorStop(.5, '#8c6f9a'); q.addColorStop(1, '#5d4b80'); g.fillStyle = q; g.beginPath(); g.arc(x, y, r + .8, 0, TAU); g.fill(); g.globalAlpha = 1; } });
    WIN.forEach(([x, y, r], i) => { const k = lit(i + 1); if (k < 1) { g.globalAlpha = .62 * (1 - k); g.fillStyle = '#4a3c78'; g.beginPath(); g.ellipse(x, y, r * .92, r * 1.15, 0, 0, TAU); g.fill(); g.globalAlpha = 1; } }); g.globalCompositeOperation = 'lighter';
    LAMP.forEach(([x, y, r], i) => glow(x, y, r * 4.6, .36 * lit(i) * (1 + .1 * Math.sin(T * 1.3 + i * 2)), '255,196,120')); WIN.forEach(([x, y, r], i) => glow(x, y, r * 3.2, .3 * lit(i + 1) * (1 + .1 * Math.sin(T * 1.1 + i)), '255,190,90'));
    if (wake >= 0) for (let i = 0; i < 11; i++) { const p = i * 1.7, x = 400 + i * 80 + 46 * Math.sin(T * .31 + p) + 20 * Math.sin(T * .73 + p * 2), y = 560 + (i * 71) % 170 + 26 * Math.sin(T * .47 + p * 3); glow(x, y, 15, Math.min(1, T - wake) * (.45 + .4 * Math.sin(T * 1.4 + p * 5)), '255,240,150'); } g.globalCompositeOperation = 'source-over';
  } else { g.fillStyle = '#fff'; for (let i = 0; i < 12; i++) { const u = (T * (9 + i % 4 * 3) + i * 151) % 1800 - 40, y = 330 + (i * 97) % 340 + 22 * Math.sin(T * .6 + i); g.globalAlpha = .5; g.beginPath(); g.arc(u, y, 2.2 + i % 3, 0, TAU); g.fill(); } g.globalAlpha = 1; }
  bits = bits.filter(b => (b.t += dt) < b.l); for (const b of bits) { b.v += b.k * dt; b.x += b.u * dt; b.y += b.v * dt; const a = Math.min(1, (b.l - b.t) / b.l * 2); g.globalAlpha = a; if (b.s != null && B) { const [sx, sy, w, h] = GA[b.s]; g.save(); g.translate(b.x, b.y); g.rotate(b.r + b.t * b.w); g.drawImage(S.bits, sx, sy, w, h, -w / 2 * b.z, -h / 2 * b.z, w * b.z, h * b.z); g.restore(); } else { glow(b.x, b.y, b.z * (1 + b.t * 2.2), .85 * a, '255,255,255'); } } g.globalAlpha = 1;
}
const burst = (x, y) => { for (let i = 0; i < 20; i++) { const a = rnd(-.5, Math.PI * .95); bits.push({ x, y, u: Math.cos(a) * rnd(120, 460), v: -rnd(60, 380) , k: 900, t: 0, l: rnd(.9, 1.4), z: rnd(.5, .95), s: i % GA.length, r: a, w: rnd(-7, 7) }); } };
// 画面按 cover 铺满，和背景图同一套算法
function view() { const w = host.clientWidth, h = host.clientHeight, k = Math.max(w / W, h / HT), p = parseFloat(getComputedStyle(cv).getPropertyValue('--px')) / 100 || .78; return { w, h, k, x: (w - W * k) * p, y: (h - HT * k) / 2 }; }
// —— 开场：纽扣从“扣”字正上方直直掉下来，落进“口”里。从头到尾是同一颗、一样大 ——
function intro(again) { const h1 = host.querySelector('h1'), b = h1.querySelector('.nkb'), y = h1.offsetTop + b.offsetTop + b.offsetHeight * 1.15; h1.classList.remove('pop', 'in'); folk.lookUp(); I = { b, h1, y, t: 0, p: again ? 0 : 1 }; if (!again) { b.style.transform = `translateY(${-y}px)`; b.style.visibility = ''; } }
function step(dt) {
  if (!I) return; const { b, h1, y } = I; I.t += dt;
  if (I.p === 0) { const u = Math.min(1, I.t / .45); b.style.transform = `translateY(${-y * u * u}px)`; if (u >= 1) { I.p = 1; I.t = -.25; } return; } // 点它重看时，先飞上去
  if (I.p === 1) { const u = Math.max(0, I.t) / .75; if (u < 1) { b.style.transform = `translateY(${-y * (1 - u * u)}px) rotate(${-14 * (1 - u)}deg)`; return; } I.p = 2; I.t = 0; h1.classList.add('pop', 'in'); kick = 1; if (wake < 0) wake = T; const v = view(); burst((h1.offsetLeft + b.offsetLeft + b.offsetWidth / 2 - v.x) / v.k, (h1.offsetTop + b.offsetTop + b.offsetHeight / 2 - v.y) / v.k); folk.cheer(); }
  const e = Math.min(1, I.t / .42), q = Math.cos(e * 10) * (1 - e) ** 2; b.style.transform = e < 1 ? `scale(${1 + .13 * q},${1 - .16 * q})` : ''; if (e >= 1) { I = null; played = true; }
}
function loop(now) {
  raf = requestAnimationFrame(loop); if (!cv?.isConnected) return stop(); const dt = Math.min(.05, (now - last) / 1000 || 0); if (!I && !bits.length && now - last < 14) return; last = now; T += dt; kick *= Math.exp(-dt * 1.5); step(dt); paint(dt); folk.step(dt, view()); if (--hits < 0) { hits = 5; lay(); }
}
export function stop() { cancelAnimationFrame(raf); raf = 0; if (cv && !cv.isConnected) { folk.stop(); cv.width = 1; cv = gl = g = I = null; bits = []; played = true; for (const k in sets) delete sets[k]; } } // 进了游戏就把图放掉，省内存
// 每次重画开始画面后调用；h1 里放没有纽扣的标题
export function mount(root, tap) {
  host = root; tapF = tap; const m = dusk() ? 'dusk' : 'day', fresh = !cv; if (I) { I = null; played = true; if (wake < 0) wake = T; } mode = m; S = set(m);
  if (fresh) { cv = el('<canvas class="nkc" width="1720" height="792" aria-hidden="true"></canvas>'); g = cv.getContext('2d'); if (calm) { wake = 0; played = true; } gl = el('<canvas class="nkg" aria-hidden="true"></canvas>'); folk.start(gl, m); } else folk.light(m); root.prepend(cv, gl); root.classList.toggle('dusk', m === 'dusk');
  const h1 = root.querySelector('h1');
  if (h1) { const b = h1.querySelector('.nkb'); b.onclick = () => { if (!I && !calm) { tapF?.(); intro(1); } }; if (played) h1.classList.add('in');
    for (const c of folk.list()) { const i = el('<i class="nkw"></i>'); i.c = c; i.onclick = () => hello(c); gl.after(i); } lay();
    if (!played && !I) { b.style.visibility = 'hidden'; const go = () => { if (host === root && b.isConnected && !played && !I) intro(); }; Promise.race([Promise.all([S.bg.p, S.bits.p, btn.p, word.p]), new Promise(r => setTimeout(r, 2500))]).then(() => setTimeout(go, 500)); } }
  if (!raf) { last = performance.now(); raf = requestAnimationFrame(loop); }
}
function lay() { if (!host?.isConnected || !folk.live()) return; const v = view(); host.querySelectorAll('.nkw').forEach(i => { const [x, y, w, h] = folk.box(i.c); i.style.cssText = `left:${v.x + x * v.k}px;top:${v.y + y * v.k}px;width:${w * v.k}px;height:${h * v.k}px`; }); }
function hello(c) {
  if (wake < 0) wake = T; const v = view(), H = folk.HI[c.n]; tapF?.(); folk.hello(c); host.querySelector('.nks')?.remove(); const [x, y, w] = folk.box(c), b = el(`<div class="nks"><b lang="en">${H[0]}</b><small>${H[1]}</small></div>`); host.append(b);
  const bw = b.offsetWidth, cx = v.x + (x + w / 2) * v.k, h1 = host.querySelector('h1'), t = Math.max(8, v.y + y * v.k - b.offsetHeight - 26); let l = Math.max(12, Math.min(v.w - bw - 12, cx - bw / 2)); if (h1 && t < h1.offsetTop + h1.offsetHeight && l < h1.offsetLeft + h1.offsetWidth) l = h1.offsetLeft + h1.offsetWidth + 6; b.style.left = l + 'px'; b.style.top = t + 'px'; b.style.setProperty('--t', Math.max(16, cx - l) + 'px'); setTimeout(() => b.remove(), 2600);
}
export const state = () => ({ wake, played, intro: !!I, kick, T, who: folk.list().map(a => [a.n, a.st, +a.x.toFixed(2), +a.zz.toFixed(2)]), ok: S && [S.bg.ok, S.bits.ok] });
// 首页把后面的 3D 画面全挡住了：先画一会儿（把材质备好），之后就不画，省电也更顺
export const covers = () => !!cv?.isConnected && T > 2;
export const title = () => `<h1 class="nk" aria-label="纽扣镇"><img src="nk-word.webp" alt=""><i class="nkh" style="left:${BTN[0]}%;top:${BTN[1]}%;width:${BTN[2]}%"></i><img class="nkb" src="nk-btn.webp" alt="" style="left:${BTN[0]}%;top:${BTN[1]}%;width:${BTN[2]}%"></h1>`;
