// 客厅里会动的大动物：橘猫和小狗。骨架、姿势、走路、能踩能爬的表面都在这里
import { T, load, geom, furMat, flatten, blob, lerp, ang } from './engine.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TAU = Math.PI * 2, LEG = ['fl', 'fr', 'hl', 'hr'], PH = [.25, .75, 0, .5], TROT = [.5, 0, 0, .5];
let DATA = null; export const loadPets = async () => { DATA = await load('petsd'); };
// 一个姿势 = 48 个数：h 髋 [左右, 高, 前后, 转 xyz]，s 腰、c 胸、n 脖子、k 头（各转 xyz），t 尾巴 [根部上下, 每节上下, 根部左右, 每节左右]，f 四只脚的位移，p 四只脚的俯仰，e 两只耳朵 [左 z, 右 z]
const SL = { h: 0, s: 6, c: 9, n: 12, k: 15, t: 18, f: 22, p: 34, e: 38 }, N = 40;
export const P = o => { const a = new Float32Array(N); for (const k in o) a.set(o[k].flat(), SL[k]); return a; };
export const POSE = {
  cat: {
    stand: P({ h: [0, -.5, 0, 0, 0, 0] }),
    sleep: P({ h: [0, -4.4, 0, 0, 0, 0], s: [.05, .32, 0], c: [.12, .36, 0], n: [.75, .5, 0], k: [-.42, .3, .1], t: [-.55, -.16, -.85, -.56], f: [[.6, -.5, 1.6], [-.2, -.5, 1], [1, -.4, 3.2], [-.8, -.4, 2.6]] }),
    lie: P({ h: [0, -4.4, 0, 0, 0, 0], s: [0, 0, 0], c: [-.08, 0, 0], n: [.2, 0, 0], k: [-.1, 0, 0], t: [-.55, -.15, .5, .4], f: [[.2, -.5, 4.4], [-.2, -.5, 4.4], [1, -.4, 3], [-1, -.4, 3]] }),
    sit: P({ h: [0, -5.3, -.6, -.6, 0, 0], s: [-.04, 0, 0], c: [.16, 0, 0], n: [.32, 0, 0], k: [.2, 0, 0], t: [.02, .02, .6, .45], f: [[-.7, 0, -2.2], [.7, 0, -2.2], [.9, -.3, 2.8], [-.9, -.3, 2.8]] }),
    down: P({ h: [0, .3, -1.4, .3, 0, 0], s: [.1, 0, 0], c: [-.04, 0, 0], n: [-.4, 0, 0], k: [-.1, 0, 0], t: [.75, .2, 0, 0], f: [[.3, -.3, 3.4], [-.3, -.3, 3.4], [0, 0, 0], [0, 0, 0]] }),
    side: P({ h: [0, -5.2, 0, 0, 0, 1.35], s: [0, -.12, 0], c: [0, -.12, 0], n: [.1, -.25, 0], k: [0, -.2, -.4], t: [-.1, .1, .1, .2], f: [[8, 3, 3], [10, -.8, 1], [9, 3, 1], [10, -.8, -1]] }),
    back: P({ h: [0, -4.4, 0, 0, 0, 3.02], s: [.08, 0, 0], c: [.1, 0, 0], n: [.35, 0, 0], k: [.1, 0, .3], t: [-.4, .1, .3, .2], f: [[.4, 9.6, 1.4], [-.6, 8.6, 2.4], [1.4, 9, -2], [-1.6, 9.8, -1]] }),
  },
  dog: {
    stand: P({ h: [0, -.4, 0, 0, 0, 0], t: [.2, 0, 0, 0] }),
    sleep: P({ h: [0, -3.4, 0, 0, 0, 0], s: [.04, -.25, 0], c: [.08, -.3, 0], n: [.7, -.35, 0], k: [-.45, -.2, -.08], t: [-.6, -.15, .6, .35], f: [[.4, -.3, 3], [-.4, -.3, 2.6], [1, -.3, 2.6], [-1, -.3, 2.6]] }),
    lie: P({ h: [0, -3.4, 0, 0, 0, 0], s: [0, 0, 0], c: [-.1, 0, 0], n: [.1, 0, 0], k: [-.04, 0, 0], t: [-.1, 0, 0, 0], f: [[.3, -.3, 4], [-.3, -.3, 4], [1, -.3, 2.6], [-1, -.3, 2.6]] }),
    sit: P({ h: [0, -4.1, -.6, -.58, 0, 0], s: [-.04, 0, 0], c: [.14, 0, 0], n: [.32, 0, 0], k: [.18, 0, 0], t: [.4, 0, 0, 0], f: [[-.4, 0, -1.5], [.4, 0, -1.5], [.9, -.2, 2.4], [-.9, -.2, 2.4]] }),
    down: P({ h: [0, .2, -1, .3, 0, 0], s: [.08, 0, 0], c: [-.04, 0, 0], n: [-.4, 0, 0], k: [-.08, 0, 0], t: [.5, .1, 0, 0], f: [[.3, -.2, 2.6], [-.3, -.2, 2.6], [0, 0, 0], [0, 0, 0]] }),
    side: P({ h: [0, -3.9, 0, 0, 0, 1.35], s: [0, -.1, 0], c: [0, -.1, 0], n: [.1, -.2, 0], k: [0, -.2, -.4], t: [0, .1, .1, .1], f: [[6.4, 2.4, 2.4], [8, -.6, 1], [7, 2.4, 1], [8, -.6, -1]] }),
    back: P({ h: [0, -3.4, 0, 0, 0, 3.02], s: [.08, 0, 0], c: [.1, 0, 0], n: [.3, 0, 0], k: [.1, 0, .25], t: [0, .1, .2, .1], f: [[.4, 7.4, 1], [-.6, 6.6, 2], [1.2, 7, -1.6], [-1.4, 7.6, -.8]] }),
  },
};
const q1 = new T.Quaternion(), q2 = new T.Quaternion(), e1 = new T.Euler(), v1 = V(), v2 = V(), v3 = V(), v4 = V(), v5 = V(), v6 = V(), one = V(1, 1, 1), m1 = new T.Matrix4(), m2 = new T.Matrix4(), basis = (M, d, pole, z = 1) => { v4.copy(d).normalize(); v5.copy(pole).addScaledVector(v4, -pole.dot(v4)).normalize(); v6.crossVectors(v4, v5); v4.multiplyScalar(z); return M.makeBasis(v4, v5, v6); };
export class Beast {
  constructor(name, scene) {
    const d = DATA.meta[name], g = geom(d, DATA.buf); this.name = name; this.d = d; const u8 = ([o, l]) => DATA.buf.slice(o, o + l); g.setAttribute('bi', new T.BufferAttribute(u8(d.bi), 4, false)); g.setAttribute('bw', new T.BufferAttribute(u8(d.bw), 4, true));
    this.mat = furMat(); this.mesh = new T.Mesh(g, this.mat.m); this.sh = new T.Mesh(g, this.mat.s); for (const m of [this.mesh, this.sh]) { m.frustumCulled = false; m.matrixAutoUpdate = false; scene.add(m); } this.mesh.renderOrder = 2; this.sh.renderOrder = 2; this.blob = blob(1); scene.add(this.blob);
    this.b = d.bones.map(([n, p, v]) => ({ n, p, v: V(...v), w: new T.Matrix4() })); this.ix = Object.fromEntries(this.b.map((b, i) => [b.n, i])); this.E = d.E.map(([k, c, r]) => ({ k, c: V(...c), r: V(...r), w: V(), R: new Float32Array(9) }));
    this.legs = LEG.map((k, i) => { const [u, l, p] = ['u', 'l', 'p'].map(s => this.b[this.ix[k + s]]), a = v1.subVectors(l.v, u.v).clone(), b = v1.subVectors(p.v, l.v).clone(), pole = V(0, 0, i < 2 ? -1 : 1), B = (d, M) => basis(M, d, pole).invert(); return { u, l, p, L1: a.length(), L2: b.length(), pole, iu: B(a, new T.Matrix4()), il: B(b, new T.Matrix4()), hip: this.b[this.ix[i < 2 ? 'chest' : 'hips']] }; });
    this.s = this.b[this.ix.hips].v.y; this.len = name === 'cat' ? 1 : .78; this.x = this.z = 0; this.y = 0; this.yaw = 0; this.v = 0; this.ph = 0; this.t = Math.random() * 9; this.pose = 'stand'; this.a = Float32Array.from(POSE[name].stand); this.av = new Float32Array(N); this.k = 5; this.eye = 1; this.blink = 2; this.mouth = 0; this.wag = 0; this.look = null; this.lk = [0, 0]; this.hopT = 0; this.shake = 0; this.vis = true; this.prev = this.b.map(() => new T.Matrix4());
  }
  set(p, k = 5) { this.pose = p; this.k = k; }
  update(dt) {
    this.t += dt; const t = this.t, A = this.a, G = POSE[this.name][this.pose], cat = this.name === 'cat', ix = this.ix; for (let i = 0; i < N; i++) { const k = i >= SL.f && i < SL.p ? this.k * 1.5 : this.k, d = G[i] - A[i]; this.av[i] += (d * k * k - 2 * k * this.av[i]) * dt; A[i] += this.av[i] * dt; }
    const D = this.o ??= new Float32Array(N); D.set(A); const w = clamp(this.v / (cat ? 4 : 4), 0, 1), still = 1 - w, sl = this.pose === 'sleep', br = Math.sin(t * (sl ? 1.25 : 2.1)) * (sl ? 1 : .55);
    // 走路：脚着地时跟着地面往后走，不打滑；快了换成小跑
    const run = clamp((this.v - (cat ? 13 : 10)) / 5, 0, 1), st = (cat ? lerp(11, 17, run) : lerp(8, 13, run)), duty = lerp(.62, .46, run); this.ph = (this.ph + this.v * dt / st) % 1; if (this.v > .1) this.gait = 1;
    for (let i = 0; i < 4; i++) { const f = (this.ph + lerp(PH[i], TROT[i], run > .5 ? 1 : 0)) % 1, a = duty * st / 2; let z, y = 0, p = 0; if (f < duty) z = a - f / duty * 2 * a; else { const u = (f - duty) / (1 - duty), e = u * u * (3 - 2 * u); z = -a + 2 * a * e; y = Math.sin(u * Math.PI) * (cat ? 1.9 : 1.6) * (1 + run * .5); p = Math.sin(u * Math.PI) * .7 * (1 - u) * 2; } D[SL.f + i * 3 + 1] += y * w; D[SL.f + i * 3 + 2] += z * w; D[SL.p + i] += p * w; }
    const c1 = Math.sin(this.ph * TAU), c2 = Math.cos(this.ph * TAU * 2); D[1] += (c2 * .22 + run * (Math.abs(Math.sin(this.ph * TAU)) * .8 - .3)) * w; D[4] += c1 * .05 * w; D[SL.c + 1] -= c1 * .08 * w; D[SL.k + 1] += c1 * .03 * w; D[SL.n] += c2 * .03 * w; D[5] += Math.sin(this.ph * TAU + 1) * .035 * w;
    // 呼吸、尾巴、耳朵、看东西
    D[1] += br * .05; D[SL.t + 2] += Math.sin(t * .9) * (sl ? .04 : .25) + Math.sin(t * (cat ? 5 : 15)) * this.wag * (cat ? .25 : .6); D[SL.t + 3] += Math.sin(t * .9 - 1) * (sl ? .05 : .16) + Math.sin(t * (cat ? 5 : 15) - .8) * this.wag * (cat ? .12 : .16); if (!cat) D[4] += Math.sin(t * 15) * this.wag * .06; if (cat && w > .1) D[SL.t] += .35 * w; this.rl = (this.rl || 0) + ((this.rode ? 1 : 0) - (this.rl || 0)) * Math.min(1, dt * 4); D[SL.t] += this.rl * (-.8);
    { let gx = 0, gy = 0; if (this.look && !sl) { const h = this.b[ix.head].w; v1.set(this.look[0], this.look[1], this.look[2]); v2.copy(this.b[ix.head].v).applyMatrix4(h); v1.sub(v2); const a = Math.atan2(v1.x, v1.z) - this.yaw - D[4] - D[SL.s + 1] - D[SL.c + 1]; gy = clamp(Math.atan2(Math.sin(a), Math.cos(a)), -1.15, 1.15); gx = clamp(-Math.atan2(v1.y, Math.hypot(v1.x, v1.z)), -.7, 1.1); if (Math.abs(Math.atan2(Math.sin(a), Math.cos(a))) > 2.1) gx = gy = 0; } const k = 1 - Math.exp(-3.2 * dt); this.lk[0] += (gx - this.lk[0]) * k; this.lk[1] += (gy - this.lk[1]) * k; D[SL.n] += this.lk[0] * .45; D[SL.k] += this.lk[0] * .55; D[SL.n + 1] += this.lk[1] * .45; D[SL.k + 1] += this.lk[1] * .55; }
    if (this.shake > 0) { this.shake -= dt; const e = Math.min(1, this.shake * 2), q = Math.sin(t * 38) * e; D[5] += q * .1; D[SL.c + 2] += q * .12; D[SL.k + 2] += q * .3; D[SL.e] += q * .4; D[SL.e + 1] += q * .4; }
    if (this.nod > 0) { this.nod -= dt; D[SL.k] += Math.sin(this.nod * 9) * .2; } if (this.tilt) D[SL.k + 2] += this.tilt * .4; this.twT = (this.twT ?? 2) - dt; if (this.twT < 0) { this.twT = 1.5 + Math.random() * 5; this.tw = [Math.random() * 2 | 0, .3]; } if (this.tw?.[1] > 0) { this.tw[1] -= dt; D[SL.e + this.tw[0]] += Math.sin(this.tw[1] / .3 * Math.PI) * .35 * (this.tw[0] ? -1 : 1); } if (!cat) { const f = Math.sin(this.ph * TAU * 2) * .16 * w; D[SL.e] += f + .02; D[SL.e + 1] -= f + .02; }
    let hop = 0; if (this.hopT > 0) { this.hopT -= dt; hop = Math.sin(clamp(1 - this.hopT / .5, 0, 1) * Math.PI) * (this.hopH || 3); for (let i = 0; i < 4; i++) D[SL.f + i * 3 + 1] += hop * .9; } if (this.lift) for (let i = 0; i < 4; i++) if (this.lift[i]) { D[SL.f + i * 3] += this.lift[i][0]; D[SL.f + i * 3 + 1] += this.lift[i][1]; D[SL.f + i * 3 + 2] += this.lift[i][2]; }
    // —— 骨架 ——
    for (let i = 0; i < this.b.length; i++) this.prev[i].copy(this.b[i].w); const R = this.R ??= new T.Matrix4(); this.pr = (this.pr ??= new T.Matrix4()).copy(R); R.makeRotationY(this.yaw).setPosition(this.x, this.y, this.z);
    const jt = (n, rx, ry, rz, ox = 0, oy = 0, oz = 0, s = 1) => { const b = this.b[ix[n]], p = b.p < 0 ? null : this.b[b.p]; v1.copy(b.v); if (p) v1.sub(p.v); v1.x += ox; v1.y += oy; v1.z += oz; q1.setFromEuler(e1.set(rx, ry, rz, 'YXZ')); m1.compose(v1, q1, v2.set(1, s, 1)); b.w.multiplyMatrices(p ? p.w : R, m1); };
    const T3 = (n, k) => jt(n, D[SL[k]], D[SL[k] + 1], D[SL[k] + 2]); jt('hips', D[3], D[4], D[5], D[0], D[1] + hop, D[2]); T3('spine', 's'); T3('chest', 'c'); T3('neck', 'n'); T3('head', 'k'); jt('earl', 0, 0, D[SL.e]); jt('earr', 0, 0, D[SL.e + 1]); for (let i = 0; i < 5; i++) jt('t' + i, i ? D[SL.t + 1] : D[SL.t], i ? D[SL.t + 3] : D[SL.t + 2], 0);
    this.blink -= dt; if (this.blink < 0) this.blink = 2 + Math.random() * 4; const want = sl || this.shut ? 0 : this.eye; this.ey = lerp(this.ey ?? 1, want, 1 - Math.exp(-7 * dt)); const e = this.ey * (this.blink < .12 ? .1 : 1); jt('eo', 0, 0, 0, 0, 0, e < .28 ? -1.6 : 0, Math.max(.02, e)); jt('ec', 0, 0, 0, 0, 0, e < .28 ? 0 : -1.6); this.mo = lerp(this.mo ?? 0, this.mouth > 0 ? 1 : 0, 1 - Math.exp(-14 * dt)); this.mouth = Math.max(0, this.mouth - dt); jt('mo', 0, 0, 0, 0, 0, this.mo < .06 ? -1.6 : 0, Math.max(.02, this.mo));
    for (const [i, L] of this.legs.entries()) { // 两节腿的反向求解：膝盖朝固定的方向弯
      const S = v1.copy(L.u.v).sub(L.hip.v).applyMatrix4(L.hip.w), F = v2.copy(L.p.v); F.x += D[SL.f + i * 3]; F.y += D[SL.f + i * 3 + 1]; F.z += D[SL.f + i * 3 + 2]; F.applyMatrix4(R); const d = v3.subVectors(F, S), full = (L.L1 + L.L2) * .985; let l = d.length(), z = 1; if (l > full * 1.3) { d.multiplyScalar(full * 1.3 / l); l = full * 1.3; F.copy(S).add(d); } if (l > full) { z = l / full; l = full; } l = Math.max(l, Math.abs(L.L1 - L.L2) + .3); const u = d.clone().normalize(), pl = L.pole.clone().transformDirection(L.hip.w); pl.addScaledVector(u, -pl.dot(u)).normalize(); const c = clamp((L.L1 * L.L1 + l * l - L.L2 * L.L2) / (2 * L.L1 * l), -1, 1), s = Math.sqrt(1 - c * c), kn = S.clone().addScaledVector(u, c * L.L1 * z).addScaledVector(pl, s * L.L1), a = kn.clone().sub(S), b = F.clone().sub(kn);
      L.u.w.copy(basis(m1, a, pl, z)).multiply(L.iu).setPosition(S); L.l.w.copy(basis(m1, b, pl, z)).multiply(L.il).setPosition(kn); const up = clamp(this.R.elements[5], -1, 1), fl = Math.abs(D[5]) > .8 ? this.b[ix[i < 2 ? 'chest' : 'hips']].w : R; L.p.w.extractRotation(fl).multiply(m2.makeRotationX(D[SL.p + i])).setPosition(F); }
    for (let i = 0; i < this.b.length; i++) this.mat.B[i].copy(this.b[i].w).multiply(m1.makeTranslation(-this.b[i].v.x, -this.b[i].v.y, -this.b[i].v.z));
    for (const o of this.E) { const m = this.mat.B[o.k].elements; o.w.copy(o.c).applyMatrix4(this.mat.B[o.k]); for (let c = 0; c < 3; c++) for (let r = 0; r < 3; r++) o.R[c * 3 + r] = m[c * 4 + r]; } this.box();
    flatten(this.mat.sh, this.gy + .04); this.blob.position.set(this.x, this.gy + .03, this.z); const q = this.name === 'cat' ? 30 : 23; this.blob.scale.set(q * .62, 1, q); this.blob.rotation.y = this.yaw;
  }
  box() { let r = 0, h = -99; for (const o of this.E) { const m = Math.max(o.r.x, o.r.y, o.r.z); r = Math.max(r, Math.hypot(o.w.x - this.x, o.w.z - this.z) + m); h = Math.max(h, o.w.y + m); } this.rad = r; this.top = h; }
  // 从上往下看，这一点最高到哪里；ex 往外放一点。this.hit 是碰到的那块
  surf(x, z, ex = 0) { this.hit = null; let b = -99; if (Math.hypot(x - this.x, z - this.z) > this.rad + ex) return b; for (const o of this.E) { const R = o.R, dx = x - o.w.x, dz = z - o.w.z, r = o.r, i = [1 / (r.x + ex), 1 / (r.y + ex), 1 / (r.z + ex)]; let a = 0, h = 0, c = -1; for (let k = 0; k < 3; k++) { const p = (R[k * 3] * dx + R[k * 3 + 2] * dz) * i[k], q = R[k * 3 + 1] * i[k]; a += q * q; h += p * q; c += p * p; } const D = h * h - a * c; if (D < 0) continue; const y = o.w.y + (-h + Math.sqrt(D)) / a - ex * .6; if (y > b) { b = y; this.hit = o; } } return b; }
  // 站在身上的人跟着这块骨头走
  carry(x, y, z, o) { m1.copy(this.prev[o.k]).invert(); v1.set(x, y, z).applyMatrix4(m1).applyMatrix4(this.b[o.k].w); return v1; }
  show(v) { this.vis = this.mesh.visible = this.sh.visible = this.blob.visible = v; }
}
