// 脸上的表情：在头的正面贴一小片跟着脸型弯的皮，盖住原来的嘴，再画新的嘴和眉毛。不改人物模型
import { T } from './engine.js';
// 每个人物的嘴在哪：[中心高, 半宽, 半高]；眼睛高度；没写的用默认。方块人物按像素格画
const MOUTH = { fang: [.9, .1, .045], douding: [.9, .125, .068], niangao: [.905, .1, .05], alie: [.9, .1, .05], gulu: [.895, .07, .05], gugu: [.89, .06, .055], zhouzhou: [.895, .1, .05], langlang: [.905, .13, .05], tuantuan: [.925, .1, .045], xingyu: [.905, .07, .05], maoxian: [.9, .1, .05], suantou: [.895, .07, .05], dengdeng: [.9, .1, .05], baobao: [.905, .08, .05],
  qiuqiu: [.905, .13, .075], huohuo: [.905, .13, .075], yaya: [.915, .13, .06], shasha: [.92, .13, .055], huli: [.91, .11, .06], tuntun: [.885, .12, .055], tangtang: [.92, .13, .065], kaikai: [.93, .1, .05], shanshan: [.93, .13, .075], guagua: [.93, .29, .075], wengweng: [.915, .13, .07], caicai: [.92, .13, .07], xuexue: [.925, .2, .065], didi: [.955, .18, .045], haihai: [.92, .15, .07], momo: [.9, .09, .05] },
  BLOCK = new Set(['fang', 'qiuqiu', 'huohuo', 'yaya', 'shasha', 'huli', 'tuntun', 'tangtang', 'kaikai', 'shanshan', 'guagua', 'wengweng', 'caicai', 'xuexue', 'didi', 'haihai', 'momo']), BROW = { fang: 1.155, gulu: 1.125, suantou: 1.125, xiaoying: 1.115, guagua: 1.27, qiuqiu: 1.2, huohuo: 1.2, shanshan: 1.215, didi: 1.255, momo: 1.255 }, NOBROW = new Set(['tuntun', 'kaikai', 'haihai']), PIX = .7 / 14;
const DARK = [70, 34, 30], MO = [122, 40, 44], TG = [226, 106, 110], hyp = Math.hypot;
// 嘴和眉毛的样子：给脸上一点 (x, y)，返回颜色或 null（留皮肤）
const lips = { // oh 吃惊张大；worry 嘴角往下、微微发抖；sip 抿着喝
  oh: (x, y) => { const e = hyp(x / .047, y / .05); return e < 1 ? hyp(x / .034, (y + .032) / .022) < 1 ? TG : MO : e < 1.16 ? DARK : null; },
  worry: (x, y) => Math.abs(x) < .062 && Math.abs(y - .014 + x * x * 9 - Math.sin(x * 95) * .0045) < .0085 ? DARK : null,
  sip: (x, y) => { const e = hyp(x / .019, y / .019); return e < 1 ? MO : null; }
}, pix = { oh: ['.mm.', 'mmmm', 'mttm', '.mm.'], worry: ['.mm.', 'm..m'], sip: ['mm'] };
function brow(k, x, y, b) { const s = Math.abs(x) - .145; if (Math.abs(s) > .056) return null; const c = k === 'worry' ? -s * .42 : k === 'oh' ? .022 - s * s * 5 : 0; return Math.abs(y - c) < (b ? .014 : .0095) ? DARK : null; }
const V = new T.Vector3();
// 把头正面、区域里的三角形挑出来，再一格一格往里打，得到贴着脸的一片
function patch(g, y0, R, col, nx, ny, lift) {
  const P = g.attributes.position, C = g.attributes.col, N = g.attributes.normal, I = g.index.array, [X0, X1, Y0, Y1] = R, tri = [];
  for (let i = 0; i < I.length; i += 3) { const a = I[i], b = I[i + 1], c = I[i + 2], xa = P.getX(a), xb = P.getX(b), xc = P.getX(c), ya = P.getY(a) + y0, yb = P.getY(b) + y0, yc = P.getY(c) + y0; if (Math.max(xa, xb, xc) < X0 || Math.min(xa, xb, xc) > X1 || Math.max(ya, yb, yc) < Y0 || Math.min(ya, yb, yc) > Y1) continue; const d = (yb - yc) * (xa - xc) + (xc - xb) * (ya - yc); if (Math.abs(d) < 1e-9) continue; tri.push([a, b, c, xc, yc, (yb - yc) / d, (xc - xb) / d, (yc - ya) / d, (xa - xc) / d]); }
  const hit = (x, y) => { let z = -9, r = null; for (const [a, b, c, xc, yc, p, q, s, t] of tri) { const u = p * (x - xc) + q * (y - yc), v = s * (x - xc) + t * (y - yc), w = 1 - u - v; if (u < -1e-4 || v < -1e-4 || w < -1e-4) continue; const Z = u * P.getZ(a) + v * P.getZ(b) + w * P.getZ(c); if (Z > z) { z = Z; r = [a, b, c, u, v, w]; } } return r && { z, r }; };
  const n = (nx + 1) * (ny + 1), pos = new Float32Array(n * 3), nor = new Float32Array(n * 3), cl = new Uint8Array(n * 4), ok = new Uint8Array(n), id = (i, j) => j * (nx + 1) + i;
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const x = X0 + (X1 - X0) * i / nx, y = Y0 + (Y1 - Y0) * j / ny, h = hit(x, y), k = id(i, j); if (!h) continue; ok[k] = 1; const [a, b, c, u, v, w] = h.r, mix = (A, o) => A['get' + o](a) * u + A['get' + o](b) * v + A['get' + o](c) * w; V.set(mix(N, 'X'), mix(N, 'Y'), mix(N, 'Z')).normalize(); if (V.z < .15) { ok[k] = 0; continue; } pos.set([x + V.x * lift, y - y0 + V.y * lift, h.z + V.z * lift], k * 3); nor.set([V.x, V.y, V.z], k * 3); cl.set([mix(C, 'X'), mix(C, 'Y'), mix(C, 'Z'), mix(C, 'W')], k * 4); }
  col(cl, nx, ny, id, (i, j) => [X0 + (X1 - X0) * i / nx, Y0 + (Y1 - Y0) * j / ny], ok); const idx = []; for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const a = id(i, j), b = a + 1, c = id(i, j + 1), d = c + 1; if (ok[a] && ok[b] && ok[c] && ok[d]) idx.push(a, b, d, a, d, c); }
  const o = new T.BufferGeometry(); o.setAttribute('position', new T.BufferAttribute(pos, 3)); o.setAttribute('normal', new T.BufferAttribute(nor, 3)); o.setAttribute('col', new T.BufferAttribute(cl, 4)); o.setIndex(idx); return o;
}
// 铁蛋的脸是一块屏幕，长在身子上：整块涂黑，再用屏幕上的蓝光画嘴
function screen(d, k) { const h = d.g.body, G = new T.Group(), C = [143, 242, 224, 2], cy = .712, m = new T.Mesh(patch(h.geometry, h.userData.y ?? 0, [-.068, .068, cy - .038, cy + .038], (c, nx, ny, id, at) => { for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const [x, y0] = at(i, j), y = y0 - cy, on = k === 'oh' ? hyp(x / .026, y / .03) < 1 : k === 'sip' ? hyp(x / .012, y / .012) < 1 : Math.abs(x) < .042 && Math.abs(y - .008 + x * x * 12) < .0062; c.set(on ? C : [17, 29, 40, 1], id(i, j) * 4); } }, 46, 26, .004), h.material); m.onBeforeRender = d.lb; m.renderOrder = 3; G.add(m); h.add(G); return G; }
function make(d, k) {
  if (d.name === 'tiedan') return screen(d, k);
  const h = d.g.head, g = h?.geometry; if (!g) return null; const y0 = h.userData.y ?? h.position.y, G = new T.Group(), b = BLOCK.has(d.name), add = (R, f, nx, ny, l) => { const m = new T.Mesh(patch(g, y0, R, f, nx, ny, l), h.material); m.onBeforeRender = d.lb; m.renderOrder = 3; G.add(m); }, M = MOUTH[d.name];
  if (M) { const [cy, hw, hh] = M; add([-hw, hw, cy - hh, cy + hh], (c, nx, ny, id, at) => { // 先用四边的肤色把嘴抹平
    const e = (i, j) => { const q = id(i, j) * 4; return [c[q], c[q + 1], c[q + 2], c[q + 3]]; }, L = [], Rr = [], Bt = [], Tp = []; for (let j = 0; j <= ny; j++) { L.push(e(0, j)); Rr.push(e(nx, j)); } for (let i = 0; i <= nx; i++) { Bt.push(e(i, 0)); Tp.push(e(i, ny)); }
    const cell = (x, y) => { const r = pix[k], i = Math.floor(x / PIX + r[0].length / 2), j = Math.floor(-y / PIX + r.length / 2), q = r[j]?.[i]; return q === 'm' ? MO : q === 't' ? TG : null; };
    for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny, q = id(i, j) * 4, [x, y] = at(i, j), w = (b ? cell : lips[k])(x, y - cy); for (let n = 0; n < 4; n++) { const s = (1 - u) * L[j][n] + u * Rr[j][n], t = (1 - v) * Bt[i][n] + v * Tp[i][n], z = Math.min(u, 1 - u) * 2, zz = Math.min(v, 1 - v) * 2, f = zz / (z + zz || 1); c[q + n] = w && n < 3 ? w[n] : z + zz ? s * f + t * (1 - f) : c[q + n]; } } }, Math.round(hw * 2 / .0042), Math.round(hh * 2 / .0042), .004); }
  if (d.g.head && !NOBROW.has(d.name) && k !== 'sip') { const Y = BROW[d.name] || (b ? 1.185 : 1.15); for (const s of [-1, 1]) { const m = [s > 0 ? .083 : -.207, s > 0 ? .207 : -.083, Y - .045, Y + .045]; add(m, (c, nx, ny, id, at, ok) => { for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const [x, y] = at(i, j), w = brow(k, x, y - Y, b), q = id(i, j); if (w) c.set(w, q * 4); else ok[q] = 0; } }, 34, 24, .008); } }
  h.add(G); return G;
}
// 换表情：oh 吃惊、worry 慌张、sip 喝；不给就变回平时的脸
export function mood(d, k) { d.md ??= {}; if (k && !(k in d.md)) { try { d.md[k] = make(d, k); } catch (e) { console.error('mood', e); d.md[k] = null; } } for (const q in d.md) if (d.md[q]) d.md[q].visible = q === k; }
export function clear(d) { for (const q in d.md || {}) { const G = d.md[q]; if (!G) continue; G.children.forEach(m => m.geometry.dispose()); G.removeFromParent(); } d.md = null; }
