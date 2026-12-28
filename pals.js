// 跟着小人的东西：宠物、脚印、动作。商城里买，S.sh 里记着现在用哪个
import { T, Doll, lerp, ang } from './engine.js'; import { PET, TRAIL, EMO } from './shopd.js'; import { PETS } from './blocks.js'; import { S } from './state.js'; import { shout } from './play.js'; import * as wild from './wild.js'; import * as veh from './veh.js';
let X = null, K = null; const TAU = Math.PI * 2, rnd = (a, b) => a + Math.random() * (b - a), low = z => z > 7;
export const setup = x => { X = x; K = x.kit; };
// —— 宠物的动作：走路摆腿、蹦、摇摆、扇翅膀 ——
export function petPose(d, k, v, dt) {
  const f = PETS[k], g = d.g; d.pt = (d.pt || 0) + dt; d.pv = lerp(d.pv || 0, v, 1 - Math.exp(-9 * dt)); const t = d.pt, m = Math.min(1, d.pv / 2.2), c = t * (f.hop ? 8.5 : 11); let up = 0; d.speed = 0; d.update(dt);
  if (f.hop) { const h = Math.max(0, Math.sin(c)); up = h * (k === 'frog' ? .34 : .24) * m; for (const n of ['legR', 'legL']) g[n].rotation.x = h * .9 * m; for (const n of ['armR', 'armL']) g[n].rotation.x = -h * .8 * m; d.inner.rotation.x = -Math.cos(c) * .16 * m; }
  else { const s = Math.sin(c) * .75 * m; g.legR.rotation.x = s; g.legL.rotation.x = -s; if (g.armR) { g.armR.rotation.x = -s; g.armL.rotation.x = s; } up = Math.abs(Math.sin(c)) * .035 * m; d.inner.rotation.z = f.waddle ? Math.sin(c) * .17 * m : 0; }
  if (f.fly) { up = .75 + Math.sin(t * 2.3) * .09; for (const n of ['legR', 'legL', 'armR', 'armL']) if (g[n]) g[n].rotation.x = .5 + Math.sin(t * 3) * .1; }
  if (g.wingR) { const w = f.fly ? Math.sin(t * 13) * .75 : k === 'penguin' ? .15 + Math.abs(Math.sin(c)) * .5 * m : Math.max(0, Math.sin(t * .9) - .93) * 9 * Math.sin(t * 24); g.wingR.rotation.z = -w; g.wingL.rotation.z = w; }
  if (g.tail) { g.tail.rotation.y = Math.sin(t * 5) * .28; } if (k === 'chicken' && g.head) g.head.position.z = g.head.userData.z0 = Math.sin(c) * .05 * m; d.inner.position.y = up; return up;
}
let pet = null; const gone = () => { pet?.d.remove(); pet = null; };
const feet = p => p.y ?? (p.hi ? p.h : K.y(p.x, p.z)), poof = (x, y, z) => X.burst(x, y + .4, z, 9, 'y', .6);
// 宠物也是实体：碰到人、居民、动物、车，就自己挪到旁边，不挡着人走
const hits = (q, x, z) => { const y = q.y, p = X.player, near = (o, h, r) => Math.abs(h - y) < 1.4 && Math.hypot(o.x - x, o.z - z) < r; if (near(p, feet(p), .78)) return true; for (const n of K.Z ? wild.people() : X.npcs || []) if (near(n, n.y ?? K.y(n.x, n.z), .82)) return true; return K.Z ? wild.inBeast(x, z, y, .35) : veh.inCar(x, z, y, .35); };
function apart(q) { if (!hits(q, q.x, q.z)) return; const p = X.player, a0 = Math.atan2(q.x - p.x, q.z - p.z); for (let r = .1; r < 3.2; r += .15) for (let i = 0; i < 12; i++) { const a = a0 + (i + 1 >> 1) * (i & 1 ? 1 : -1) * .5236, x = q.x + Math.sin(a) * r, z = q.z + Math.cos(a) * r; if (Math.abs(K.gnd(x, z) - q.y) > .6 || K.kind(x, z) === 2 || K.clear_ && !K.clear_(x, z, q.y, p.x, p.z, q.y) || hits(q, x, z)) continue; q.x = x; q.z = z; return; } q.off = 1; }
function stepPet(dt) {
  const k = S.sh?.pet, p = X.player, sc = K.scene; if (!k || !PET[k]) return gone(); if (pet && (pet.k !== k || pet.sc !== sc)) gone();
  if (!pet) { const d = new Doll('x_p' + k).addTo(sc); d.blob.scale.setScalar(.8); pet = { k, d, sc, x: 1e6, z: 0, y: 0, vy: 0, yaw: 0, off: 1, w: 0 }; }
  const q = pet, d = q.d, y = feet(p), hide = !!X.ride() || X.duel() || p.swim || p.cl || X.mode() !== 'play' || X.film?.(); if (hide) { q.off = 1; d.show(false); d.blob.visible = false; return; }
  const l = Math.hypot(p.x - q.x, p.z - q.z), fly = PETS[k].fly;
  // 离太远、刚下车、换了楼层：在身边空地上重新出现
  if (q.off || l > 14 || low(q.z) !== low(p.z) && !K.Z || Math.abs(q.y - y) > 3 && l > 2.5) { if (p.hi && !p.on) { if (q.off) d.show(false); return; } let a = null; for (let i = 0; i < 12 && !a; i++) { const r = 1.15 + (i / 6 | 0) * .5, t = p.yaw + 2 + i * 1.05, x = p.x + Math.sin(t) * r, z = p.z + Math.cos(t) * r; if (Math.abs(K.gnd(x, z) - y) < 1 && (!K.clear_ || K.clear_(x, z, y, p.x, p.z, y)) && K.kind(x, z) !== 2) a = [x, z]; } if (!a) { if (q.off) d.show(false); return; } [q.x, q.z] = a; q.y = K.gnd(...a); q.vy = 0; q.yaw = p.yaw; if (q.shown) poof(q.x, q.y, q.z); q.off = 0; q.shown = 1; d.show(true); d.blob.visible = true; return; }
  d.show(true); d.blob.visible = true;
  // 跟在斜后方，不挡镜头也不挡人
  const s = Math.sin(p.yaw), c = Math.cos(p.yaw), tx = p.x + c * 1.15 - s * .55, tz = p.z - s * 1.15 - c * .55, dx = tx - q.x, dz = tz - q.z, e = Math.hypot(dx, dz); q.go = e > (q.go ? .25 : 1.1); let v = 0;
  if (q.go) { v = Math.min(8, 1.2 + e * 2.4); const nx = q.x + dx / e * v * dt, nz = q.z + dz / e * v * dt, h = K.gnd(q.x, q.z), ok = (x, z) => K.kind(x, z) !== 2 && K.gnd(x, z) < Math.max(h, q.y) + .5 && (!K.pool?.(x, z) || low(z)) && (!K.clear_ || K.clear_(x, z, K.gnd(x, z), q.x, q.z, q.y)), a = q.x, b = q.z; if (ok(nx, nz)) { q.x = nx; q.z = nz; } else if (ok(nx, q.z)) q.x = nx; else if (ok(q.x, nz)) q.z = nz; if (Math.hypot(q.x - a, q.z - b) < v * dt * .2) { q.w += dt; v = 0; if (q.w > 1.4 && l > 2.6) { q.w = 0; q.off = 1; } } else q.w = 0; if (v) q.yaw = ang(q.yaw, Math.atan2(q.x - a, q.z - b), 1 - Math.exp(-9 * dt)); } else q.yaw = ang(q.yaw, Math.atan2(p.x - q.x, p.z - q.z), 1 - Math.exp(-3 * dt));
  apart(q); const g = K.gnd(q.x, q.z); if (q.y > g + .03) { q.vy -= (fly ? 6 : 16) * dt; q.y = Math.max(g, q.y + q.vy * dt); } else { q.vy = 0; q.y = lerp(q.y, g, Math.min(1, dt * 14)); }
  d.root.position.set(q.x, q.y, q.z); d.yaw = q.yaw; d.gy = g; d.lit = lerp(d.lit, .32 + .68 * K.lit(q.x, q.z), Math.min(1, dt * 6)); petPose(d, k, v, dt);
}
export const shadow = () => { if (pet && !pet.off) pet.d.shadow(); };
// —— 脚印：小方块拼的图案，走过的地方留一会儿 ——
const ART = { star: ['...1...', '...1...', '1111111', '.11111.', '..111..', '.11.11.', '.1...1.'], heart: ['.11.11.', '1111111', '1111111', '.11111.', '..111..', '...1...'], snow: ['1..1..1', '.1.1.1.', '..111..', '1111111', '..111..', '.1.1.1.', '1..1..1'], fire: ['...1...', '..11...', '..111..', '.11111.', '.11111.', '..111..'] };
const RB = [[1, .37, .43], [1, .62, .23], [1, .88, .29], [.39, .82, .42], [.31, .69, .95], [.64, .46, .93]], COLS = { star: [[1, .85, .25], [1, .72, .18]], heart: [[1, .36, .5], [1, .55, .7]], snow: [[1, 1, 1], [.78, .92, 1]], fire: [[1, .45, .15], [1, .72, .2], [1, .3, .15]], bubble: [[.75, .93, 1], [.95, .8, 1]] };
function pix(rows, u) { const P = [], C = [], I = [], w = rows[0].length, h = rows.length; rows.forEach((r, j) => [...r].forEach((c, i) => { if (c === '.') return; const b = new T.BoxGeometry(u, u, u * 1.6), p = b.attributes.position, n = b.attributes.normal, o = P.length / 3; for (let q = 0; q < p.count; q++) { P.push(p.getX(q) + (i - (w - 1) / 2) * u, p.getY(q) + ((h - 1) / 2 - j) * u, p.getZ(q)); const s = Math.abs(n.getZ(q)) > .5 ? 1 : n.getY(q) > .5 ? .94 : .74; C.push(s, s, s); } for (const q of b.index.array) I.push(q + o); })); const g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(new Float32Array(P), 3)); g.setAttribute('color', new T.BufferAttribute(new Float32Array(C), 3)); g.setIndex(I); return g; }
const N = 132, MESH = {}, m4 = new T.Matrix4(), qt = new T.Quaternion(), eu = new T.Euler(), v3 = new T.Vector3(), s3 = new T.Vector3(), col = new T.Color();
function mesh(k) { if (MESH[k]) return MESH[k]; const g = k === 'bubble' ? new T.SphereGeometry(.5, 14, 10) : k === 'rainbow' ? pix(['1'], 1) : pix(ART[k], .15), m = new T.InstancedMesh(g, new T.MeshBasicMaterial({ vertexColors: k !== 'bubble', transparent: k === 'bubble', opacity: k === 'bubble' ? .5 : 1, depthWrite: k !== 'bubble', toneMapped: false }), N); m.frustumCulled = false; m.count = 0; m.renderOrder = 3; for (let i = 0; i < N; i++) m.setColorAt(i, col.setRGB(1, 1, 1)); return MESH[k] = m; }
// 一处脚印：k 种类，(x, y, z) 脚下，a 走的方向；drift 是预览时往后飘的速度
export class Trail {
  constructor() { this.L = []; this.d = 0; this.n = 0; }
  put(k, x, y, z, a, drift) { const L = this.L, c = COLS[k], add = o => { if (L.length < N) L.push({ t: 0, dx: 0, dy: 0, dz: 0, r: 0, rx: 0, s: 1, l: 1.5, c: c?.[this.n % c.length], x, y, z, yaw: a, ...o }); }, s = Math.sin(a), q = Math.cos(a), side = this.n++ % 2 ? .17 : -.17, D = drift ? { dx: -s * drift, dz: -q * drift } : {};
    if (k === 'rainbow') { RB.forEach((c, i) => add({ x: x + q * (i - 2.5) * .13, z: z - s * (i - 2.5) * .13, y: y + .035, c, bx: 1, l: 1.3, s: 1, ...D })); return; }
    if (k === 'fire') { add({ x: x + q * side, z: z - s * side, y: y + .16, dy: .35, s: rnd(.3, .42), l: .8, ...D }); add({ x: x - q * side, z: z + s * side, y: y + .1, dy: .8, s: rnd(.14, .22), l: .6, ...D }); return; }
    if (k === 'bubble') return add({ x: x + q * side * 1.6, z: z - s * side * 1.6, y: y + .12, dy: rnd(.35, .75), s: rnd(.16, .34), l: 1.5, ...D });
    if (k === 'snow') { add({ x: x + q * side, z: z - s * side, y: y + .03, rx: -Math.PI / 2, s: .36, l: 2.2, ...D }); return add({ x: x + rnd(-.3, .3), z: z + rnd(-.3, .3), y: y + rnd(.5, .9), dy: -.4, r: 1.5, s: .16, l: 1.4, ...D }); }
    add({ x: x + q * side * 1.3, z: z - s * side * 1.3, y: y + .16, dy: .42, r: k === 'star' ? 2.4 : 0, s: rnd(.24, .36), l: 1.25, ...D }); }
  step(k, dt, top, cam) { const L = this.L; if (this.k !== k) { this.m?.removeFromParent(); this.m = null; L.length = 0; this.k = k; } if (!k) return; const m = this.m ??= mesh(k); if (m.parent !== top) top.add(m); let n = 0;
    for (let i = L.length - 1; i >= 0; i--) { const o = L[i]; o.t += dt; if (o.t > o.l) { L.splice(i, 1); continue; } o.x += o.dx * dt; o.y += o.dy * dt; o.z += o.dz * dt; }
    for (const o of L) { const f = Math.min(1, o.t * 9) * Math.min(1, (o.l - o.t) * 3.2), a = o.bx ? o.yaw : o.rx ? o.yaw : (cam ? Math.atan2(cam.x - o.x, cam.z - o.z) : o.yaw) + Math.sin(o.t * 3) * .35 * (o.r ? 1 : .3); qt.setFromEuler(eu.set(o.rx, a, 0, 'YXZ')); if (o.bx) s3.set(.13, .05 * f + .001, .3 * f + .001); else s3.setScalar(o.s * f + .0001); m.setMatrixAt(n, m4.compose(v3.set(o.x, o.y, o.z), qt, s3)); m.setColorAt(n, col.setRGB(...(o.c || [1, 1, 1]))); n++; } m.count = n; m.visible = n > 0; if (n) { m.instanceMatrix.needsUpdate = true; m.instanceColor.needsUpdate = true; } }
  clear() { this.L.length = 0; this.m?.removeFromParent(); this.m = null; this.k = null; }
}
const tr = new Trail(); let last = null;
function stepTrail(dt, cam) { const k = TRAIL[S.sh?.tr] ? S.sh.tr : null, p = X.player; if (k) { const y = p.doll.root.position.y, d = last ? Math.hypot(p.x - last.x, p.z - last.z) : 0; if (!last || d > 4) last = { x: p.x, z: p.z }; else if (d > (k === 'rainbow' ? .27 : .5) && !p.swim && !p.cl) { const a = Math.atan2(p.x - last.x, p.z - last.z); if (!X.film?.() && !X.duel() && (!p.hi || p.on || X.ride() || k !== 'rainbow')) tr.put(k, p.x - Math.sin(a) * .25, y, p.z - Math.cos(a) * .25, a); last = { x: p.x, z: p.z }; } } tr.step(k, dt, K.top, cam); }
// —— 动作：点一下自己就做；站着不动一会儿，也会自己做 ——
export const LONG = { dance: 3.4, spin: 1.7, clap: 2, kick: 1.5, robot: 3.2, fly: 2.8 }; let idle = 0;
export function emote(say) { const k = S.sh?.em, d = X.player.doll; if (!EMO[k] || d.em) return false; d.em = k; d.emt = 0; d.eml = LONG[k]; idle = 0; if (say) shout(EMO[k][1][0].toUpperCase() + EMO[k][1].slice(1), EMO[k][0]); return true; }
export function step(dt, cam) { stepPet(dt); stepTrail(dt, cam); const p = X.player, d = p.doll, still = !X.busy() && !X.ride() && p.v < .2 && !p.swim && !p.cl && (!p.hi || p.on); if (!still) { idle = 0; if (d.em) d.em = null; } else if ((idle += dt) > 9) { idle = 0; emote(); } }
export const info = () => ({ pet, tr });
