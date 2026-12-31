// 带路：让人一眼看见主线。任务条会发亮、能点；目标处有光柱和大头针，地上有箭头铺过去；看不见时大头针贴在屏幕边上指方向；停久了居民开口提醒；做完一步先庆祝再换下一步
import { T } from './engine.js'; import { S, save } from './state.js'; import { sfx, say } from './sound.js'; import { NUDGE } from './chapter.js'; import * as main from './main.js';
let tY = -1, bY = -1, G = null, trail, beam, pin, tip, pts = [], pT = 0, shown = '', off = 0, k0 = '', p0 = '', S0 = null, last = null, pend = null, won = 0, idle = 0, nth = 0, coach = 0, cT = 0;
const N = 14, GAP = 1.05, $ = q => document.querySelector(q), hyp = Math.hypot, V = new T.Vector3(), W = new T.Vector3(), isMain = g => /^主线/.test(g?.tag || ''), UP = z => z <= 7;
const STAR = '<svg viewBox="0 0 24 24"><path d="M12 2.6l2.9 6 6.5.9-4.7 4.600 1.100 6.500L12 17.500l-5.800 3.100 1.100-6.500L2.600 9.500l6.500-.900z" fill="#fff"/></svg>', HAND = '<svg class="hd" viewBox="0 0 32 32"><path d="M12 28c-3-3-6-7-7.500-10-.8-1.700 1.400-3 2.800-1.600L10 19V5.500a2.300 2.300 0 0 1 4.600 0V13l8.500 1.800c2 .4 3.300 2 3 4L25 25c-.4 1.800-1.500 3-3 3z" fill="#fff" stroke="#4a2c22" stroke-width="2" stroke-linejoin="round"/></svg>';
export function setup(x) {
  G = x; const g = new T.BufferGeometry(), c = [], n = N * 12; g.setAttribute('position', new T.BufferAttribute(new Float32Array(n * 3), 3).setUsage(T.DynamicDrawUsage)); for (let i = 0; i < N; i++) for (let k = 0; k < 12; k++) c.push(...(k < 6 ? [.93, .36, .1] : [1, .95, .72])); g.setAttribute('color', new T.BufferAttribute(new Float32Array(c), 3));
  trail = new T.Mesh(g, new T.MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: T.DoubleSide })); trail.frustumCulled = false; trail.renderOrder = 4;
  const b = new T.CylinderGeometry(.5, .62, 5, 24, 1, true).translate(0, 2.5, 0), P = b.attributes.position, a = new Float32Array(P.count * 4); for (let i = 0; i < P.count; i++) a.set([1, .82, .34, P.getY(i) > 2 ? 0 : .62], i * 4); b.setAttribute('color', new T.BufferAttribute(a, 4)); beam = new T.Mesh(b, new T.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, toneMapped: false, side: T.DoubleSide })); beam.renderOrder = 5; trail.visible = beam.visible = false;
  pin = document.createElement('button'); pin.id = 'pin'; pin.innerHTML = `<i></i>${STAR}<b></b>`; pin.setAttribute('aria-label', '带我去'); pin.hidden = true; pin.onclick = () => $('#goal').click(); $('#hud').append(pin);
  tip = document.createElement('div'); tip.id = 'gdt'; tip.hidden = true; $('#hud').append(tip);
}
// 楼上楼下不在一层：先指到下去、上来的地方
const spot = g => { const p = g?.p; if (!p) return null; if (G.kit.Z || UP(p[1]) === G.low()) { if (G.kit.Z) return p; return G.low() ? [44, 37] : [10.9, 4.2]; } return p; };
const leading = () => !!(G.player.path?.length || G.chasing());
export const over = () => won > 0 && last ? { t: last, done: 1, tag: '做好了！' } : null;
// 任务条右边的小按钮：现在点下去会怎样
export const chip = g => `<u class="gb"${g.done ? ' hidden' : ''}>${label(g)}</u>`; const label = g => leading() ? '带路中' : g.p && hyp(...spot(g).map((v, i) => v - [G.player.x, G.player.z][i])) > 3 ? '带我去' : '开始';
export const cls = g => (isMain(g) || g.done ? 'main' : '') + (g.done ? ' done' : '') + (coach === 2 || off > 0 ? ' glow' : '');
function put(n, x, z, dx, dz, s) { const y = G.kit.y(x, z) + .07, A = trail.geometry.attributes.position, q = [[0, .3], [.27, -.17], [0, -.03], [-.27, -.17]]; for (let L = 0; L < 2; L++) { const k = s * (L ? 1.15 : 1.9), o = L ? .02 : 0; [0, 1, 2, 0, 2, 3].forEach((i, j) => { const [u, v] = q[i], w = v + (L ? .015 : 0); A.setXYZ(n * 12 + L * 6 + j, x + (dz * u + dx * w) * k, y + o, z + (-dx * u + dz * w) * k); }); } }
function drawTrail(dt, q, ok) {
  const p = G.player; if (ok && (pT -= dt) < 0) { pT = .6; pts = []; try { const e = G.kit.near(...q), w = p.path?.length ? p.path : G.path(p.x, p.z, ...e); pts = (w || []).map(a => [...a]); } catch { pts = []; } }
  trail.visible = ok && pts.length > 0; if (!trail.visible) return; // 走过的那几段不再画
  while (pts.length > 1 && hyp(pts[0][0] - p.x, pts[0][1] - p.z) < 1) pts.shift(); let x = p.x, z = p.z, n = 0, d = 1.1 + (G.time() * .9 % 1) * GAP, run = 0; const tot = N * GAP; for (const [a, b] of pts) { const l = hyp(a - x, b - z) || 1e-6, dx = (a - x) / l, dz = (b - z) / l; while (d <= run + l && n < N) { const u = d - run, X = x + dx * u, Z = z + dz * u; put(n++, X, Z, dx, dz, Math.min(1, (d - 1) * 1.6, (tot + 1 - d) * .8)); d += GAP; } run += l; x = a; z = b; if (n >= N) break; }
  for (; n < N; n++) put(n, p.x, p.z, 0, 1, 0); trail.geometry.attributes.position.needsUpdate = true;
}
// 沿着地上的路走多远；绕路时先指向路上的下一段，不指着墙
const way = d => { let x = G.player.x, z = G.player.z, l = 0, at = null; for (const [a, b] of trail.visible ? pts : []) { const s = hyp(a - x, b - z); if (!at && l + s > d) { const k = (d - l) / s; at = [x + (a - x) * k, z + (b - z) * k]; } l += s; x = a; z = b; } return [l, at]; };
const seen = q => { V.set(q[0], G.kit.y(...q) + 1, q[1]).project(G.cam); return V.z < 1 && Math.abs(V.x) < .85 && Math.abs(V.y) < .8; };
function drawPin(g, q, dist) {
  const [wl, at] = way(9); if (wl > dist) { if (wl > dist * 1.5 && at && !seen(q)) q = at; dist = wl; } const { cam } = G, w = G.vw(), h = G.vh(), y = G.kit.y(...q); V.set(q[0], y + (g.h ?? 2.3), q[1]); W.copy(V).applyMatrix4(cam.matrixWorldInverse); const back = W.z > -.5; V.project(cam); let X = (V.x + 1) * w / 2, Y = (1 - V.y) * h / 2, edge = 0; const x0 = 34, x1 = w - 84, y0 = 78, y1 = h - 40;
  if (!back) for (const n of G.npcs) if (n.lb?._v && hyp(n.x - q[0], n.z - q[1]) < 1.3) Y -= (n.lb._h || n.lb.offsetHeight || 30) - 4;
  if (back || X < x0 || X > x1 || Y < y0 || Y > y1) { edge = 1; let dx = back ? W.x : X - w / 2, dy = back ? Math.max(Math.abs(W.x) * .4, 1) : Y - h / 2; const cx = w / 2, cy = h / 2, k = Math.min(dx > 0 ? (x1 - cx) / dx : dx < 0 ? (cx - x0) / -dx : 1e9, dy > 0 ? (y1 - cy) / dy : dy < 0 ? (cy - y0) / -dy : 1e9); if (back || k < 1) { X = cx + dx * k; Y = cy + dy * k; } pin._a = Math.atan2(dy, dx); }
  const HR = G.rects(), hit = (a, b, e) => HR.some(r => a + 25 > r[0] && a - 25 < r[2] && b + (e ? 24 : 2) > r[1] && b - (e ? 42 : 68) < r[3]); if (hit(X, Y, edge)) { edge = 1; const X0 = X, Y0 = Y; let m = 1e9; for (let i = 0; i <= 14; i++) for (let j = 0; j <= 16; j++) { const a = x0 + (x1 - x0) * i / 14, b = y0 + (y1 - y0) * j / 16, d = hyp(a - X0, b - Y0) + (pin._e && hyp(a - pin._e[0], b - pin._e[1]) > 3 ? 14 : 0); if (d < m && !hit(a, b, 1)) { m = d; X = a; Y = b; } } pin._e = [X, Y]; } else pin._e = null; if (edge) pin._a = back ? pin._a : Math.atan2((1 - V.y) * h / 2 - Y, (V.x + 1) * w / 2 - X);
  pin.classList.toggle('edge', !!edge); pin.classList.toggle('m', isMain(g)); pin.style.transform = `translate(${X.toFixed(1)}px,${Y.toFixed(1)}px)`; pin.style.setProperty('--a', edge ? `${(pin._a * 57.3 - 90).toFixed(0)}deg` : '0deg'); const t = Math.max(1, Math.round(dist)) + ' 步'; if (pin._t !== t) { pin._t = t; pin.lastChild.textContent = t; } return [X, Y - (edge ? -24 : 0), 26, edge ? 74 : 78];
}
const say2 = (h, hand) => { tip.innerHTML = (hand ? HAND : '') + `<span>${h}</span>`; tip.hidden = false; };
export const tipOff = () => { if (coach) { coach = 0; tip.hidden = true; if (S.tip) { S.tip.gd = 1; save(); } G.hud(); } };
// 有人点了任务条
export function led() { idle = 0; off = 0; if (coach === 2) walkTip(); setTimeout(() => G.hud(), 60); }
function walkTip() { coach = 3; cT = 7; say2('跟着地上的箭头走。<br>左半边拖动走路，右半边滑动转方向'); S.tip.gd = 1; save(); G.hud(); }
// 每一帧：g 是现在的目标，free 是能自由走动，calm 是没在追人、躲人
export function step(dt, g, free, calm, walkOK) {
  if (beam.parent !== G.kit.scene) G.kit.scene.add(trail, beam); if (S0 !== S) { S0 = S; p0 = ''; last = null; pend = null; won = idle = nth = off = 0; if (coach) { coach = 0; tip.hidden = true; } }
  const calmT = window.__calm && !window.__gd; /* 自动测试时不抢着带路 */ const pr = main.prog(); if (pr !== p0) { if (p0 && last && main.ahead(p0, pr)) pend = { t: last }; p0 = pr; idle = nth = 0; }
  if (won > 0) { won -= dt; if (won <= 0) { last = null; G.hud(); $('#goal').classList.add('new'); setTimeout(() => $('#goal')?.classList.remove('new'), 700); } }
  else if (free && pend) { last = pend.t; pend = null; won = 1.9; sfx.magic(); G.player.doll.hop = 1; G.burst(G.player.x, G.player.doll.root.position.y + 1.6, G.player.z, 26, 'y', 1); G.hud(); }
  else if (free && isMain(g) && !pend) last = g.t.replace(/\s*\d+\/\d+$/, '');
  const q = free && won <= 0 ? spot(g) : null, p = G.player, dist = q ? hyp(q[0] - p.x, q[1] - p.z) : 0, far = q && dist > 2.4; beam.visible = !!far; if (far) { beam.position.set(q[0], G.kit.y(...q), q[1]); const s = 1 + Math.sin(G.time() * 3) * .07; beam.scale.set(s, 1, s); }
  drawTrail(dt, q, !!far && walkOK && !p.cl && !p.swim && !(p.hi && !p.on) && dist > 3); pin.hidden = !far; now = far ? [g, q, dist] : null;
  const key = g ? label(g) + (g.t || '') : ''; if (key !== shown) { if (g?.t !== k0) { k0 = g?.t; idle = 0; } shown = key; const e = $('#goal .gb'); if (e && g && !g.done) e.textContent = label(g); $('#goal').classList.toggle('go', leading()); }
  { const b = $('#goal'), y = b.hidden ? 0 : b.offsetTop + b.offsetHeight; if (y !== tY) { tY = y; tip.style.top = y + 14 + 'px'; } const v = Math.max(y, tip.hidden ? 0 : tY + 14 + tip.offsetHeight); if (v !== bY) { bY = v; $('#app').style.setProperty('--gb', v + 6 + 'px'); } }
  // 第一次：指着任务条说清楚是什么；几秒没动就自己带过去
  if (!free) { if (coach === 2) { coach = 1; tip.hidden = true; } else if (coach === 3) { coach = 0; tip.hidden = true; } }
  else if (!coach && isMain(g) && S.tip && !S.tip.gd && calm && !calmT) { coach = 1; cT = .7; }
  else if (coach === 1 && (cT -= dt) < 0 && isMain(g)) { coach = 2; cT = 6; say2('这是你的<b>主线任务</b><br>点一下，带你过去', 1); G.hud(); }
  else if (coach === 2) { if (G.push()) walkTip(); else if ((cT -= dt) < 0) { walkTip(); g?.go?.(); } }
  else if (coach === 3 && (cT -= dt) < 0) { coach = 0; tip.hidden = true; }
  // 停久了：旁边的居民说一句；没人在旁边就让任务条亮一亮
  if (off > 0 && (off -= dt) <= 0) { tip.hidden = true; G.hud(); } if (free && calm && isMain(g) && !coach && !leading() && won <= 0 && !calmT) { idle += dt; if (idle > [55, 130, 260][Math.min(2, nth)]) { idle = 0; nth++; nudge(); } }
}
let box = null, now = null; /* 镜头摆好以后才量屏幕上的位置 */ export const place = () => { box = now ? drawPin(...now) : null; }; export const rect = () => box; export const trailOn = () => trail.visible;
function nudge() {
  const p = G.player, n = G.kit.Z ? null : G.npcs.filter(n => n.vis !== false && !n.busy && !(n.hs > 0) && hyp(n.x - p.x, n.z - p.z) < 11 && n.lb).sort((a, b) => hyp(a.x - p.x, a.z - p.z) - hyp(b.x - p.x, b.z - p.z))[0];
  if (n) { const l = NUDGE[(nth + n.n.length) % NUDGE.length]; n.hl = l; n.hs = 7; n.d.talk = 1.6; n.d.wave = 1.2; say(n.n, l[0]); } off = 7; if (!n) say2('主线在等你，点这里带你去', 1); else tip.hidden = true; G.hud();
}
export const test = { idle: v => { idle = v; }, info: () => ({ coach, idle, off, won, last, pend, pts: pts.length, box }) };
