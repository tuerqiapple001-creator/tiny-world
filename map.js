// 3D 地图：直接把真的厨房和客厅拉远来看，不另外占内存。手指拖着转，两指放大，点地方带路
import * as T from './three.js';
import { W, CAST } from './data.js';
import { ic, el, $ } from './ui.js';
import { say, sfx } from './sound.js'; import { GATE, spots, mapView, mapShow, exit } from './wild.js';
let X = null, box = null, sel = null, view = 'all', pins = [], tick = 0, keep = null; const v = new T.Vector3(), c = new T.Vector3(), cT = new T.Vector3(), M = { yaw: 0, pitch: .8, d: 200, dT: 200 };
export const setup = x => { X = x; };
const VIEW = { all: { n: ['All', '全部'], c: [15, -8, 62], hw: 262, p: .7, f: 420 }, k: { n: ['Kitchen', '厨房台面'], c: [15, 4, -9], hw: 45, p: .74, f: 120 }, l: { n: ['Living room', '客厅'], c: [16, -40, 106], hw: 215, p: .82, f: 420 } };
// [物品, 英文, 中文]，位置都用真的那件东西
const PL = { k: [['bread', 'Bread'], ['cheese', 'Cheese'], ['book', 'Book'], ['water', 'Water'], ['slide', 'Banana slide', '香蕉滑梯'], ['sugar', 'Sugar stairs', '方糖楼梯'], ['cookie', 'Cookies'], ['sponge', 'Sponge', '海绵蹦床'], ['tape', 'Tape slide', '卷尺滑梯，去客厅'], ['boat', 'Boat', '水池小船'], ['garden', 'Garden', '花园，从水管滑下去']], l: [['balloon', 'Balloon', '气球，回厨房'], ['car', 'Car'], ['cat', 'Cat'], ['dog', 'Dog'], ['shoe', 'Shoe'], ['table', 'Table'], ['sofa', 'Sofa'], ['shelf', 'Bookshelf'], ['bear', 'Bear'], ['basket', 'Basket'], ['plant', 'Plant'], ['bath', 'Bathroom', '浴室，从墙脚的洞进去'], ['bedroom', 'Bedroom', '卧室，从门缝进去'], ['study', 'Study', '书房，坐纸飞机去'], ['toytown', 'Toy Town', '玩具小镇，从茶几前的纸板门进去']] }; const VH_ = { ...VIEW }, home_ = () => { for (const k in VIEW) delete VIEW[k]; const z = mapView(); Object.assign(VIEW, z ? { z } : VH_); PL.z = z ? spots() : []; };
const at = w => { if (w === 'gate0') { const [x, z] = exit(); return [x, 3, z, [x, z]]; } if (GATE[w]) { const [x, z] = GATE[w].at; return [x, z > 7 ? -40 : 4, z, [x, -z]]; } const s = W[w], a = s.t ? [s.t[0], s.t[1]] : s.at; return [s.at[0], s.at[2], -s.at[1], a]; };
const fit = q => q.hw / (Math.tan(.262) * Math.min(2.1, Math.max(1, X.vw() / X.vh())));
function go(k, cut) { view = k; const q = VIEW[k]; cT.set(...q.c); M.dT = fit(q); M.pitch = q.p; M.yaw = 0; if (cut) { c.copy(cT); M.d = M.dT; } box.querySelectorAll('[data-v]').forEach(b => b.classList.toggle('on', b.dataset.v === k)); pick(null); build(); tick = 9; }
function build() {
  const L = $('.mpl', box); L.innerHTML = ''; pins = []; const add = (cls, html, p, o) => { const e = el(`<button class="mp ${cls}">${html}</button>`); L.append(e); if (o) { o.e = e; e.onclick = ev => { ev.stopPropagation(); pick(o); }; } pins.push({ e, p, o, me: cls === 'me', gl: cls === 'gl', rg: /^rg/.test(cls) }); };
  if (view === 'all') { for (const k of ['k', 'l']) { const q = VIEW[k]; add('rg', `<b class="en">${q.n[0]}</b><small>${q.n[1]}</small>`, () => k === 'k' ? [88, 6, -9] : [16, -44, 120]); pins.at(-1).e.onclick = () => { sfx.tap(); say('t', q.n[0]); go(k); }; }
    for (const w of ['garden', 'bath', 'bedroom', 'study', 'toytown']) { const g = GATE[w], a = at(w); add('rg gt', `<b class="en">${g.en}</b><small>${g.zh}</small>`, () => w === 'garden' ? [-62, 14, -20] : [a[0], a[1] + 10, a[2]], { en: g.en, zh: { garden: '花园，从水管滑下去', bath: '浴室，从墙脚的洞进去', bedroom: '卧室，从门缝进去', study: '书房，坐纸飞机去', toytown: '玩具小镇，从茶几前的纸板门进去' }[w], p: [a[0], a[2]], say: g.en, go: () => X.toPlace(w) }); } }
  for (const k of view === 'all' ? [] : [view]) {
    for (const [w, en, zh] of PL[k]) { const a = at(w), z = zh || W[w].zh.split('、')[0]; add('pl', `<img src="${X.pic({ slide: 'banana', garden: 'flower', bath: 'soap', bedroom: 'pillow', study: 'book', toytown: 'block', gate0: 'button' }[w] || w)}" alt=""><span class="nm2"><b class="en">${en}</b><small>${z.split('，')[0]}</small></span>`, () => a, { en, zh: z, p: [a[0], a[2]], r: Math.max(k !== 'k' ? 7 : 2.6, (W[w]?.at?.[3] || 1.5) + (k !== 'k' ? 5 : 1.6)), say: w === 'tape' || w === 'slide' ? w : en, go: () => X.toPlace(w) }); }
    if (k !== 'z') for (const n of X.npcs) if ((n.z > 7) === (k === 'l')) add('nq', `<img src="${X.pic(n.n)}" alt="${CAST[n.n][0]}">`, () => [n.x, n.d.root.position.y + 1, n.z], { zh: CAST[n.n][0], en: '', p: [n.x, n.z], go: () => X.toNpc(n), npc: 1 });
  }
  const g = X.goal(); if (g?.p && (view === 'z' || !(view !== 'all' && (g.p[1] > 7) !== (view === 'l')))) add('gl', `${ic.next}<small>任务</small>`, () => [g.p[0], view === 'z' ? VIEW.z.y + 6 : g.p[1] > 7 ? -44 : 3, g.p[1]], { zh: g.t, en: '', p: g.p, go: g.go });
  const p = X.player; if (view === 'all' || view === 'z' || (p.z > 7) === (view === 'l')) add('me', `<i></i><img src="${X.pic(X.S().me)}" alt=""><small>我在这里</small>`, () => [p.x, p.doll.root.position.y + 1, p.z]);
}
function pick(o) { sel = o; const b = $('.mpc', box); box.querySelectorAll('.mp').forEach(e => e.classList.toggle('on', !!o && o.e === e)); b.hidden = !o; $('.mph', box).hidden = !!o; if (!o) return; sfx.tap(); if (o.say) say('t', W[o.say] ? o.say : o.en); b.innerHTML = `<div>${o.en ? `<b class="en">${o.en}</b>` : ''}<span>${o.zh}</span></div><button class="btn s" data-a>${ic.next}<span>只给我箭头</span></button><button class="btn go" data-g><span>带我走过去</span></button>`; $('[data-a]', b).onclick = () => { close(); X.mark(o); }; $('[data-g]', b).onclick = () => { close(); X.mark(o); o.go(); }; }
export function open() {
  home_(); sfx.open(); $('#toasts').innerHTML = ''; keep = X.fog.uNF.value.clone(); box = el(`<div id="map"><div class="mpl"></div><button class="mpx chip">${ic.x}<span><b class="en">Back</b><small>回去</small></span></button><div class="mpt">${Object.entries(VIEW).map(([k, q]) => `<button data-v="${k}"><b class="en">${q.n[0]}</b><small>${q.n[1]}</small></button>`).join('')}</div><div class="mpz"><button data-z=".8">近</button><button data-z="1.25">远</button></div><div class="mph">左右拖着转，点图标看名字、带路</div><div class="mpc" hidden></div></div>`); X.app.append(box); const lq = X.left(); if (lq) { const h = $('.mph', box); h.className = 'mph mpq'; h.innerHTML = `<button class="btn s">${ic.next}<span>${lq.t}</span></button>`; h.firstChild.onclick = () => { close(); lq.go(); }; }
  $('.mpx', box).onclick = () => { sfx.tap(); close(); }; box.querySelectorAll('[data-v]').forEach(b => { b.onclick = () => { sfx.tap(); b.dataset.v !== 'all' && say('t', VIEW[b.dataset.v].n[0]); go(b.dataset.v); }; }); box.querySelectorAll('[data-z]').forEach(b => { b.onclick = () => zoom(+b.dataset.z); });
  const P = new Map(); let gap = 0, moved = 0; const dist = () => { const [a, b] = [...P.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
  box.addEventListener('pointerdown', e => { P.set(e.pointerId, X.at(e)); if (P.size === 1) moved = 0; if (P.size === 2) gap = dist(); });
  box.addEventListener('pointermove', e => { const o = P.get(e.pointerId); if (!o) return; const n = X.at(e), dx = n[0] - o[0], dy = n[1] - o[1]; P.set(e.pointerId, n); tick = 9; if (P.size === 2) { const g = dist(); zoom(gap / g); gap = g; return; } moved += Math.hypot(dx, dy); M.yaw -= dx * .0065; });
  const up = e => { P.delete(e.pointerId); if (moved < 6 && !e.target.closest('button,.mpc')) pick(null); }; box.addEventListener('pointerup', up); box.addEventListener('pointercancel', e => P.delete(e.pointerId)); box.addEventListener('pointerleave', e => P.delete(e.pointerId)); box.addEventListener('wheel', e => { e.preventDefault(); zoom(Math.exp(e.deltaY * .0012)); }, { passive: false });
  go(VIEW.z ? 'z' : 'all', true);
}
const zoom = k => { const f = fit(VIEW[view]); M.dT = Math.max(f * .3, Math.min(f * 1.25, M.dT * k)); if (sel && k < 1) { const p = sel.p; cT.set(p[0], view === 'z' ? VIEW.z.y : p[1] > 7 ? -42 : 1, p[1]); } if (k > 1 && M.dT > f * .8) cT.set(...VIEW[view].c); tick = 9; };
export function close() { if (!box) return; box.remove(); box = null; X.fog.uNF.value.copy(keep); X.closed(); }
export const isOpen = () => !!box;
// 每一帧：没动的时候一秒只画几次，省电
export function frame(dt, cam) {
  const e = 1 - Math.exp(-6 * dt), mv = Math.abs(M.d - M.dT) > .3 || c.distanceTo(cT) > .2; M.d += (M.dT - M.d) * e; c.lerp(cT, e); tick += dt; if (!mv && tick < .25) return false; tick = 0;
  const h = Math.cos(M.pitch) * M.d; cam.fov = 30; cam.near = 4; cam.far = 1600; cam.position.set(c.x + Math.sin(M.yaw) * h, c.y + Math.sin(M.pitch) * M.d, c.z + Math.cos(M.yaw) * h); cam.lookAt(c); cam.updateProjectionMatrix(); cam.updateMatrixWorld(); X.fog.uNF.value.set(M.d * 2.5, M.d * 8);
  const vw = X.vw(), vh = X.vh(), pr = (x, y, z) => { v.set(x, y, z).project(cam); return [(v.x + 1) / 2 * vw, (1 - v.y) / 2 * vh, v.z < 1]; };
  place(pr, vw, vh); 
  return true;
}
// 图标、头像、名字一律不许重叠：按重要程度一个个放，撞上了就往旁边挪一点；挪不开的先藏起来，拉近就出来。名字只在有空位或点中时显示
const RING = [[0, 0]]; for (const d of [16, 30, 46]) for (const a of [-90, 90, 0, 180, -45, -135, 45, 135]) RING.push([Math.round(Math.cos(a / 57.3) * d), Math.round(Math.sin(a / 57.3) * d)]);
const hitR = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];
function place(pr, vw, vh) {
  const app = X.app.getBoundingClientRect(), O = [], safe = [6, 4, vw - 6, vh - 4], ok = R => R[0] >= safe[0] && R[1] >= safe[1] && R[2] <= safe[2] && R[3] <= safe[3] && !O.some(b => hitR(R, b));
  for (const e of box.querySelectorAll('.mpx,.mpt,.mpz,.mph,.mpc')) if (!e.hidden && e.offsetWidth) { let x = e.offsetLeft, y = e.offsetTop; const w = e.offsetWidth, h = e.offsetHeight; if (e.matches('.mpt,.mpc')) x -= w / 2; O.push([x - 5, y - 5, x + w + 5, y + h + 5]); if (e.matches('.mph')) O.at(-1)[0] = (vw - w) / 2 - 5, O.at(-1)[2] = (vw + w) / 2 + 5; }
  const door = q => /^(Garden|Bathroom|Bedroom|Study|Toy Town)$/.test(q.o?.en), /* 能进去的地方先放，名字也先占好位置 */ rank = q => q.me ? 0 : sel && q.o === sel ? 1 : q.rg ? 1.5 : q.gl ? 2 : q.o?.npc ? 4 : door(q) ? 2.5 : 3, L = pins.map(q => { const [x, y, z] = q.p(), [a, b, f] = pr(x, y, z); return { q, x, y, z, a, b, f }; }).sort((m, n) => rank(m.q) - rank(n.q));
  const label = m => { const n = m.q.e.querySelector('.nm2'); if (!n) return; const q = m.q; q.n ||= [n.offsetWidth, n.offsetHeight]; let got = null; const [w, h] = q.n, I = q.w; if (m.at) for (const k of q.k == null ? [0, 1, 2, 3] : [q.k, 0, 1, 2, 3]) { const [x, y] = m.at, [cx, cy] = [[x, y + 3 + h / 2], [x + I[0] / 2 + 3 + w / 2, y - I[1] / 2], [x - I[0] / 2 - 3 - w / 2, y - I[1] / 2], [x, y - I[1] - 3 - h / 2]][k], R = [cx - w / 2 - 1, cy - h / 2 - 1, cx + w / 2 + 1, cy + h / 2 + 1]; if (ok(R)) { got = [k, cx - x, cy - y + I[1]]; O.push(R); break; } }
    q.k = got ? got[0] : null; n.style.visibility = got ? 'inherit' : 'hidden'; if (got) n.style.transform = `translate(${(got[1] + I[0] / 2).toFixed(1)}px,${got[2].toFixed(1)}px) translate(-50%,-50%)`; };
  for (const m of L) { const q = m.q, e = q.e; q.w ||= [e.offsetWidth, e.offsetHeight]; const [w, h] = q.o === sel && q.o?.npc ? [44, 44] : q.w; let at = null; if (m.f && m.a > -30 && m.a < vw + 30 && m.b > 0 && m.b < vh + 40) for (const [dx, dy] of [...(q.s ? [q.s] : []), ...RING, ...(q.rg || q.gl ? FAR : [])]) { const x = m.a + dx, y = m.b + dy, R = [x - w / 2 - 2, y - h - 2, x + w / 2 + 2, y + 2]; if (ok(R)) { at = [x, y]; q.s = [dx, dy]; O.push(R); break; } }
    e.style.visibility = at ? 'visible' : 'hidden'; m.at = at; if (!at) { q.s = null; continue; } e.style.transform = `translate(${at[0].toFixed(1)}px,${at[1].toFixed(1)}px) translate(-50%,-100%)`;
    if (q.me) { const p = X.player, l = m.z > 7 ? 12 : 3, [a2, b2] = pr(m.x + Math.sin(p.yaw) * l, m.y, m.z + Math.cos(p.yaw) * l); e.firstChild.style.transform = `rotate(${Math.atan2(b2 - m.b, a2 - m.a)}rad)`; } if (door(q)) { label(m); m.nd = 1; } }
  for (const m of L) if (!m.nd) label(m);
}
const FAR = [[-70, 0], [70, 0], [-70, 40], [70, 40], [-110, 0], [110, 0], [-110, 40], [110, 40], [0, 60], [-150, 0], [-150, 50], [150, 0], [0, 90]]; // 去处的牌子一定要露出来，挤了就往旁边挪
// 地图里墙都收起来，两层一起看
export function show(kit) { if (kit.Z) return mapShow(); for (const m of kit.meshes) { m.visible = !m.lid && (!m.tag || m.tag === 'F' || m.tag === 'CAB'); m.material.uniforms.uSee.value = 1; } kit.clear.visible = view !== 'l'; kit.bg.visible = false; }
