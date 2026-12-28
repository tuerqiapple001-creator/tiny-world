// 首页上走来走去的小人：用游戏里已经下好的 3D 小人现画，不另外下载。走路、跑、跳、互相聊天、你追我赶，还有人在屋顶上转圈。
import { T, Doll, LIT, FOG, blob } from './engine.js';
const W = 1720, HT = 792, TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), clamp = (v, a, b) => Math.max(a, Math.min(b, v));
// 地面高低和底图渲染时的公式一样（那边 y 朝里，这里 z 朝外）
const ground = (x, z) => .16 * Math.sin(x * .35 + .6) * Math.cos(z * .28) + .045 * Math.max(0, -z - 3) ** 1.15 - .25;
const POLE = [[3.3, -1.6, 1.7], [.55, -2, 1.7], [-3.2, -1.9, 1.6], [7.4, -2.6, 1.6], [1.95, -5.2, 4.5]], LIGHT = { day: [[-.75, .85, .55], [1.95, 1.72, 1.42], [.66, .74, .92], [.5, .52, .34]], dusk: [[-.75, .42, .55], [1.7, 1.02, .66], [.62, .52, .86], [.36, .34, .34]] };
const ROOF = { red: { x: -.9, z: -4.6, s: 3, a: .25 }, blue: { x: 5.1, z: -5.4, s: 3.4, a: -.32 } }, TILT = .42;
// 谁在哪儿活动：地面是一块范围，屋顶是绕圈
const WHO = [{ n: 'douding', z: [3.6, 6.4, -1.9, 1.1], at: [5, 1] }, { n: 'niangao', z: [4.6, 7.2, -2.2, .7], at: [6.7, .3] }, { n: 'tiedan', z: [-3.4, 6.6, -2.7, -1.2], at: [1.2, -1.9] }, { n: 'alie', z: [-1.5, 7.6, -3.1, -2.1], at: [3, -2.6] }, { n: 'fang', roof: 'blue', a: 1.2 }, { n: 'xingyu', roof: 'red', a: -.6 }];
export const HI = { douding: ["Hi! I'm Douding.", '嗨！我是豆丁。'], niangao: ['Nice to meet you!', '很高兴认识你！'], tiedan: ['Beep! Hello!', '哔！你好！'], fang: ["Let's play!", '一起玩吧！'], alie: ["Let's go!", '出发吧！'], xingyu: ['What a nice day!', '今天天气真好！'] };
let R = null, sc = null, cam = null, A = [], cv = null, keep = null, tag = null, next = 7, T0 = 0, size = '', ema = .016, res = 2;
export const live = () => !!R, list = () => A;
export function start(canvas, mode) {
  cv = canvas; try { R = new T.WebGLRenderer({ canvas: cv, alpha: true, antialias: true, stencil: true }); } catch { R = null; return false; } R.outputColorSpace = T.LinearSRGBColorSpace; R.setClearColor(0, 0); size = '';
  sc = new T.Scene(); cam = new T.PerspectiveCamera(2 * Math.atan(18 / 30.5 * HT / W) * 180 / Math.PI, W / HT, .5, 80); cam.position.set(1.3, 2.7, 10.9); cam.lookAt(1.3, 2.48, -4);
  keep = ['uSun', 'uSunC', 'uSky', 'uGnd'].map(k => [k, LIT[k].value.clone()]); light(mode);
  const hid = new T.MeshBasicMaterial({ colorWrite: false }); for (const [x, z, h] of POLE) { const p = new T.Mesh(new T.CylinderGeometry(.035, .035, h, 8), hid), b = new T.Mesh(new T.SphereGeometry(.24, 16, 12), hid), y = ground(x, z); p.position.set(x, y + h / 2, z); b.position.set(x, y + h + .19, z); p.renderOrder = b.renderOrder = -5; sc.add(p, b); }
  A = WHO.map((w, i) => { const d = new Doll(w.n, !w.roof).addTo(sc), a = { ...w, i, d, x: w.at?.[0] || 0, zz: w.at?.[1] || 0, st: 'stand', t: rnd(.2, 1), v: 0, yaw: rnd(-.4, .4), dir: 1, hi: 0 }; d.root.scale.setScalar(w.roof ? 1 : 1.1); d.t = i * 1.7; if (w.roof) { d.blob.removeFromParent(); a.bl = blob(1); sc.add(a.bl); } place(a); return a; }); return true;
}
export function light(mode) { LIGHT[mode].forEach((v, i) => { const q = LIT[['uSun', 'uSunC', 'uSky', 'uGnd'][i]].value.set(...v); if (!i) q.normalize(); }); }
export function stop() { if (!R) return; for (const a of A) a.d.remove(); keep.forEach(([k, v]) => LIT[k].value.copy(v)); sc.traverse(o => { if (o.material?.colorWrite === false) { o.geometry.dispose(); o.material.dispose(); } }); R.dispose(); R.forceContextLoss(); R = sc = cam = cv = null; A = []; tag = null; }
function place(a) {
  const r = a.d.root;
  if (a.roof) { // 屋顶是斜的圆盘：绕着扣眼走一圈
    const q = ROOF[a.roof], u = Math.cos(a.a) * .43 * q.s, w = Math.sin(a.a) * .43 * q.s, ct = Math.cos(TILT), lx = u, lz = w * ct, y = ground(q.x, q.z) - .05 * q.s + .8 * q.s + .055 * q.s - w * Math.sin(TILT), c = Math.cos(q.a), s = Math.sin(q.a), oz = .04 * q.s + lz + .02 * q.s; r.position.set(q.x + lx * c + oz * s, y, q.z - lx * s + oz * c); a.x = r.position.x; a.zz = r.position.z;
    a.bl.position.set(r.position.x, y + .02, r.position.z); a.bl.rotation.set(TILT, q.a, 0, 'YXZ');
  } else { const y = ground(a.x, a.zz); r.position.set(a.x, y, a.zz); a.d.gy = y; }
}
const face = (a, x, z, dt, k = 7) => { let d = (Math.atan2(x - a.x, z - a.zz) - a.yaw) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; a.yaw += d * Math.min(1, k * dt); return Math.abs(d); }, front = (a, dt) => face(a, a.x + (1.3 - a.x) * .25, a.zz + 9, dt, 5);
function pick(a) { const [x0, x1, z0, z1] = a.z; for (let i = 0; i < 12; i++) { const x = rnd(x0, x1), z = rnd(z0, z1); if (Math.hypot(x - a.x, z - a.zz) > (x1 - x0) * .38 && !A.some(b => b !== a && !b.roof && Math.hypot(b.x - x, b.zz - z) < .9)) return [x, z]; } return [rnd(x0, x1), rnd(z0, z1)]; }
function walk(a, dt, sp) { // 走向 a.to，绕开路灯和别人；到了返回 true
  const [tx, tz] = a.to, dx = tx - a.x, dz = tz - a.zz, l = Math.hypot(dx, dz); if (l < .12) return true; let vx = dx / l, vz = dz / l;
  for (const [px, pz, r, k] of [...POLE.map(p => [p[0], p[1], .75, 1.5]), ...A.filter(b => b !== a && !b.roof && b !== a.prey).map(b => [b.x, b.zz, 1.05, 1.1])]) { const ex = a.x - px, ez = a.zz - pz, e = Math.hypot(ex, ez) || .01; if (e < r) { const f = k * (1 - e / r); vx += ex / e * f - ez / e * f * .6; vz += ez / e * f + ex / e * f * .6; } }
  const m = Math.hypot(vx, vz) || 1, off = face(a, a.x + vx / m, a.zz + vz / m, dt, 8); a.v += (sp * clamp(1.3 - off, .25, 1) - a.v) * Math.min(1, 6 * dt); a.x += Math.sin(a.yaw) * a.v * dt; a.zz += Math.cos(a.yaw) * a.v * dt; const [x0, x1, z0, z1] = a.z; a.x = clamp(a.x, x0 - .3, x1 + .3); a.zz = clamp(a.zz, z0 - .2, z1 + .2); a.lost = (a.lost || 0) + dt; return a.lost > 9;
}
function go(a, st, t = 1) { a.st = st; a.t = t; a.lost = 0; if (st === 'walk') { a.to = pick(a); a.sp = Math.random() < .25 ? 2.3 : rnd(.95, 1.3); } }
function think(a, dt) {
  const d = a.d; a.t -= dt; d.look = 0;
  if (a.st === 'up') { a.v *= .8; d.look = -.42; front(a, dt); return; }
  if (a.hi > 0) { a.hi -= dt; a.v *= .75; front(a, dt); return; }
  if (a.roof) { // 绕圈走，隔一会儿停下来朝外挥手，再换个方向
    if (a.st === 'stand') { a.v *= .85; front(a, dt); if (a.t < 0) { go(a, 'loop', rnd(4, 8)); if (Math.random() < .4) a.dir *= -1; a.sp = Math.random() < .35 ? 2.1 : 1.15; } } else { a.v += (a.sp - a.v) * Math.min(1, 4 * dt); const ox = a.x, oz = a.zz; a.a += a.dir * a.v / (ROOF[a.roof].s * .43) * dt; place(a); if (dt > 0) face(a, a.x + (a.x - ox) * 50, a.zz + (a.zz - oz) * 50, dt, 9); if (a.t < 0 && Math.sin(a.a) > .1) { go(a, 'stand', rnd(1.6, 2.8)); if (Math.random() < .7) d.wave = 1.5; else d.hop = .7; } } return;
  }
  if (a.st === 'run') { if (walk(a, dt, a.prey ? 2.7 : 2.5) || (a.prey && Math.hypot(a.prey.x - a.x, a.prey.zz - a.zz) < .95)) { if (a.prey) { tag = null; for (const b of [a, a.prey]) { b.d.hop = 1.05; b.prey = null; go(b, 'stand', 1.6); } } else a.to = pick(a), a.lost = 0; } else if (a.prey) a.to = [a.prey.x, a.prey.zz]; return; }
  if (a.st === 'walk') { if (walk(a, dt, a.sp)) go(a, 'stand', rnd(.6, 2)); else if (a.sp < 2 && Math.random() < dt * .16) d.hop = .35; return; }
  if (a.st === 'chat') { a.v *= .8; face(a, a.pal.x, a.pal.zz, dt); if (a.t < 0) { a.pal = null; go(a, 'walk'); } return; }
  a.v *= .82; front(a, dt); if (a.t > 0) return;
  const b = A.find(q => q !== a && !q.roof && ['stand', 'walk'].includes(q.st) && q.hi <= 0 && Math.hypot(q.x - a.x, q.zz - a.zz) < 1.9);
  if (b && Math.random() < .55) { const t = rnd(2.4, 3.6); for (const [p, q, k] of [[a, b, 0], [b, a, 1]]) { p.pal = q; go(p, 'chat', t); if (k) p.d.wave = 1.2; else p.d.talk = t * .8; } return; }
  if (Math.random() < .3) { Math.random() < .5 ? d.wave = 1.4 : d.hop = .7; a.t = 1.5; return; } go(a, 'walk');
}
export const lookUp = () => A.forEach(a => { a.st = 'up'; a.prey = a.pal = null; }), cheer = () => A.forEach((a, i) => { setTimeout(() => { if (!R) return; a.d.hop = 1.05; a.st = 'stand'; a.t = 1.1 + i * .22; }, 60 + i * 55); });
export function hello(a) { a.hi = 2.6; a.d.hop = .7; setTimeout(() => { if (R) a.d.wave = 1.8; }, 700); }
const V = new T.Vector3(), px = (x, y, z) => { V.set(x, y, z).project(cam); return [(V.x + 1) / 2 * W, (1 - V.y) / 2 * HT]; };
// 小人在底图坐标里占的框：左、上、宽、高
export const box = a => { const p = a.d.root.position, k = a.d.root.scale.x, [x, y] = px(p.x, p.y, p.z), [, t] = px(p.x, p.y + 1.62 * k, p.z), h = y - t; return [x - h * .3, t, h * .6, h]; };
export function step(dt, v, draw = true) {
  if (!R) return; ema += (dt - ema) * .03; if (T0 > 3 && ema > .03 && res > 1) { res = 1; size = ''; } const s = `${v.w}x${v.h}`; // 手机吃力就画粗一点
  if (s !== size) { size = s; R.setPixelRatio(Math.min(res, devicePixelRatio || 1)); R.setSize(v.w, v.h, false); }
  T0 += dt; next -= dt; if (next < 0) { next = rnd(11, 18); const [a, b] = Math.random() < .5 ? [A[0], A[1]] : [A[1], A[0]]; if (['stand', 'walk'].includes(a.st) && ['stand', 'walk'].includes(b.st) && a.hi <= 0 && b.hi <= 0) { a.prey = b; go(a, 'run'); a.to = [b.x, b.zz]; go(b, 'run'); b.to = pick(b); tag = a; } } // 你追我赶
  for (const a of A) { think(a, dt); if (a.st !== 'loop') place(a); a.d.yaw = a.yaw; a.d.speed = a.v * (a.roof ? 1.5 : 1.35); a.d.lit = 1; a.d.update(dt); }
  if (!draw) return; cam.clearViewOffset(); cam.aspect = W / HT; cam.setViewOffset(W * v.k, HT * v.k, -v.x, -v.y, v.w, v.h); const dk = FOG.uDk.value, nt = FOG.uNight.value; FOG.uDk.value = FOG.uNight.value = 0; sc.updateMatrixWorld(); for (const a of A) if (!a.roof) a.d.shadow(); R.render(sc, cam); FOG.uDk.value = dk; FOG.uNight.value = nt;
}
