// 两个地方分开（Jack 2026-12-31）：“商城”只摆没买的，先学会英文再用金币买；“我的”只放自己有的，看身上穿着什么、换上、脱下。左边看实物，右边挑
import { T, Doll, addDoll } from './engine.js'; import { register, PETS } from './blocks.js';
import { W, CAST, GEAR, VEH } from './data.js'; import { PET, TRAIL, EMO } from './shopd.js'; import { petPose, Trail, LONG } from './pals.js';
import { $, el, ic, btn, toast, coinI, abort, closePanel, Leave } from './ui.js'; import { S, has, save } from './state.js'; import * as st from './state.js';
import { say, sfx, stop, unlock } from './sound.js'; import { buyLesson, G } from './lesson.js'; import * as voice from './voice.js'; import * as live from './live.js';
let X = null, B = null; const P = (d, o = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" ${o}>${d}</svg>`;
const TABS = [['who', '人物', ic.who], ['top', '服装', P('<path d="M8 4 3 7.500l2 4L7 10.500V20h10v-9.500l2 1 2-4L16 4c-.8 1.600-2.200 2.400-4 2.400S8.800 5.600 8 4z" fill="currentColor" fill-opacity=".25"/>')], ['gear', '装备', P('<path d="M4 17.500h16M4.500 14.500 3.500 7l4.700 3.500L12 5l3.800 5.500L20.500 7l-1 7.500z" fill="currentColor" fill-opacity=".25"/>')], ['ride', '座驾', ic.car], ['pet', '宠物', P('<ellipse cx="12" cy="16" rx="4.600" ry="3.700" fill="currentColor" fill-opacity=".25"/><circle cx="5.500" cy="11" r="1.700"/><circle cx="9.500" cy="7" r="1.800"/><circle cx="14.500" cy="7" r="1.800"/><circle cx="18.500" cy="11" r="1.700"/>')], ['trail', '脚印', P('<path d="m12 3.500 2.500 5.300 5.800.7-4.300 4 1.100 5.700L12 16.400l-5.100 2.800L8 13.500l-4.300-4 5.800-.7z" fill="currentColor" fill-opacity=".25"/>')], ['emo', '动作', P('<circle cx="12" cy="4.800" r="2.200" fill="currentColor" fill-opacity=".25"/><path d="M5 6.500 9.500 10h5L19 6.500M12 10v5m0 0-4 6m4-6 4.500 5.500"/>')]];
const ON = ['on', '身上', P('<circle cx="12" cy="5.200" r="2.700" fill="currentColor" fill-opacity=".25"/><path d="M6.500 20.500v-6a4 4 0 0 1 4-4h3a4 4 0 0 1 4 4v6M9.800 15.500l1.700 1.700 3-3.200"/>')], CLOSET = ic.closet;
const sh = () => { const s = S.sh ??= {}; s.pets ??= []; s.trs ??= []; s.ems ??= []; return s; };
const isTop = k => GEAR[k][2] === 'top', wearT = { hand: ['拿上', '放下'], shield: ['拿上', '放下'], head: ['戴上', '摘下'], body: ['穿上', '脱下'], top: ['穿上', '脱下'] };
// 每一类：有哪些、每件的信息、有没有、正在用没有、怎么用
const list = (g, on, use, off, own, get, verbs, tip) => ({ g, on, use, off, own, get, verbs, tip });
const KIND = {
  who: { ids: () => { const L = Object.keys(CAST), b = k => S.own.includes(k) ? 0 : CAST[k][3] ? 1 : 2; return L.sort((p, q) => b(p) - b(q)); }, at: k => ({ n: CAST[k][0], t: CAST[k][1], p: CAST[k][2], w: CAST[k][3], pic: k }), own: k => S.own.includes(k), on: k => S.me === k, get: k => S.own.push(k) },
  ride: { ids: () => Object.keys(VEH).sort((a, b) => !!VEH[a].shop - !!VEH[b].shop), at: k => ({ n: VEH[k].zh, t: VEH[k].tip, p: VEH[k].shop, w: VEH[k].w, pic: k === 'car' ? 'v_car' : VEH[k].d }), own: k => !!S.ve[k], on: () => false, get: k => { S.ve[k] = { hp: 100, d: 0 }; } },
  pet: { ids: () => Object.keys(PET), at: k => ({ n: PET[k][0], t: PET[k][3], p: PET[k][2], w: PET[k][1], pic: 'x_p' + k }), own: k => sh().pets.includes(k), on: k => sh().pet === k, get: k => { sh().pets.push(k); sh().pet = k; }, put: k => { sh().pet = k; }, off: () => { sh().pet = null; }, v: ['带上它', '让它回家'], ok: '它会一直跟着你' },
  trail: { ids: () => Object.keys(TRAIL), at: k => ({ n: TRAIL[k][0], t: '走路时身后留下的脚印', p: TRAIL[k][2], w: TRAIL[k][1], pic: 't_' + k }), own: k => sh().trs.includes(k), on: k => sh().tr === k, get: k => { sh().trs.push(k); sh().tr = k; }, put: k => { sh().tr = k; }, off: () => { sh().tr = null; }, v: ['用上', '先不用'], ok: '出去走走就能看到' },
  emo: { ids: () => Object.keys(EMO), at: k => ({ n: EMO[k][0], t: '点一下自己的小人就做', p: EMO[k][2], w: EMO[k][1], pic: 'e_' + k }), own: k => sh().ems.includes(k), on: k => sh().em === k, get: k => { sh().ems.push(k); sh().em = k; }, put: k => { sh().em = k; }, off: () => { sh().em = null; }, v: ['用上', '先不用'], ok: '点一下自己的小人就做' },
};
const FUN = new Set('wings flutter jet crown wizard bunny phones brolly balloons wand icecream guitar pack'.split(' ')), wearK = f => ({ ids: () => { const b = k => FUN.has(k) ? 0 : 1; return Object.keys(GEAR).filter(f).sort((p, q) => b(p) - b(q)); }, at: k => ({ n: GEAR[k][0], t: GEAR[k][4], p: GEAR[k][3], w: GEAR[k][1], pic: 'x_' + k }), own: k => S.gear.includes(k), on: k => st.wearing(k), get: k => { S.gear.push(k); st.put(k); }, put: k => st.put(k), off: k => { delete S.on[GEAR[k][2]]; }, ok: '已经帮你穿戴好' }); KIND.top = wearK(isTop); KIND.gear = wearK(k => !isTop(k));
// “身上”：现在用着的每一样，写成“类:名字”
const using = () => [...st.worn().map(k => `${isTop(k) ? 'top' : 'gear'}:${k}`), ...['pet', 'trail', 'emo'].flatMap(t => KIND[t].ids().filter(k => KIND[t].on(k)).map(k => `${t}:${k}`))];
// —— 起步：模型和小图 ——
export const models = () => { register(addDoll); st.recount(); };
const ART = { star: ['...1...', '...1...', '1111111', '.11111.', '..111..', '.11.11.', '.1...1.'], heart: ['.11.11.', '1111111', '1111111', '.11111.', '..111..', '...1...'], snow: ['1..1..1', '.1.1.1.', '..111..', '1111111', '..111..', '.1.1.1.', '1..1..1'], fire: ['...1...', '..11...', '..111..', '.11111.', '.12221.', '..222..'] }, AC = { star: ['#ffc93c'], heart: ['#ff5c80'], snow: ['#ffffff'], fire: ['#ff6a2a', '#ffc93c'] };
function trailPic(k) { const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = 160; g.fillStyle = '#d5ebf0'; g.fillRect(0, 0, 160, 160); const draw = (x, y, u) => ART[k].forEach((r, j) => [...r].forEach((q, i) => { if (q === '.') return; g.fillStyle = '#0000001f'; g.fillRect(x + i * u + 2, y + j * u + 3, u, u); })) || ART[k].forEach((r, j) => [...r].forEach((q, i) => { if (q !== '.') { g.fillStyle = AC[k][q - 1]; g.fillRect(x + i * u, y + j * u, u + .5, u + .5); } }));
  if (k === 'rainbow') ['#ff5f6d', '#ff9f3a', '#ffe04a', '#63d06a', '#4fb0f2', '#a274ee'].forEach((c, i) => { g.strokeStyle = c; g.lineWidth = 11.5; g.beginPath(); g.arc(80, 122, 82 - i * 11, Math.PI, 0); g.stroke(); }); else if (k === 'bubble') for (const [x, y, r] of [[60, 92, 40], [112, 50, 26], [118, 118, 17], [40, 34, 13]]) { g.fillStyle = '#ffffff70'; g.strokeStyle = '#6fbfe4'; g.lineWidth = 5; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x - r * .35, y - r * .35, r * .18, 0, 7); g.fill(); } else { draw(14, 48, 13); draw(100, 14, 7); draw(110, 100, 5.5); } return c.toDataURL(); }
// shot(人物, 镜头, 看哪里) 由 game.js 的小图机来拍
export function pics(thumbs, shot) {
  const fit = (d, a = .5, k = 3.4) => { d.root.updateMatrixWorld(true); const b = new T.Box3(); for (const g in d.g) b.expandByObject(d.g[g], true); const o = b.getCenter(new T.Vector3()), r = b.getSize(new T.Vector3()).length() * .5; return shot(d, [o.x, o.y + r * a, o.z + r * k], [o.x, o.y, o.z]); };
  for (const k in PET) { const d = new Doll('x_p' + k, false); d.blob.visible = false; d.yaw = -.45; d.update(.01); thumbs['x_p' + k] = fit(d); } const AT = { dance: .85, spin: .62, clap: .18, kick: .87, robot: .5, fly: 1.2 };
  for (const k in EMO) { const d = new Doll('shanshan', false); d.blob.visible = false; d.yaw = k === 'kick' || k === 'fly' ? -1 : -.25; d.em = k; d.eml = LONG[k]; for (let t = 0; t < AT[k]; t += .03) d.update(.03); thumbs['e_' + k] = fit(d, .3, 3.9); }
  for (const k in TRAIL) thumbs['t_' + k] = trailPic(k);
  { const g = live.state().car?.g; if (g) { const q = g.parent, p = g.position.clone(), r = g.rotation.clone(); g.position.set(0, 0, 0); g.rotation.set(0, -.65, 0); thumbs.v_car = shot({ root: g }, [0, 5.6, 14.5], [0, 1.1, 0]); q.add(g); g.position.copy(p); g.rotation.copy(r); } }
  for (const t in KIND) for (const k of KIND[t].ids()) { const o = KIND[t].at(k); if (o.w && thumbs[o.pic]) thumbs[o.w] ??= thumbs[o.pic]; } // 学单词时配的图
}
// —— 预览台 ——
const trail = new Trail(); let turn = 0, spin = 0, car = null; const SC = { skate: .58, car: .2, racer: .37, dino: .36, plane: .42, match: .42, rocket: .38, duck: .38 };
const clear = () => { const s = X.stage; s.d?.remove(); s.m?.remove(); s.p?.remove(); s.d = s.m = s.p = null; trail.clear(); if (car) { car.g.scale.setScalar(1); car.g.position.copy(car.p); car.g.rotation.copy(car.r); car = null; } };
function mount(tab, id) {
  clear(); const s = X.stage, A = -.6, C = .6, put = (n, w) => new Doll(n).addTo(X.kit.scene).wear(w || []); s.tab = tab; s.id = id; turn = .12; s.t = 0;
  if (tab === 'who') { s.d = put(id, S.own.includes(id) ? st.worn() : []); s.d.wave = 1.5; }
  else if (tab === 'top' || tab === 'gear') { const g = GEAR[id][2], on = { ...S.on, [g]: id }; if (g === 'top') delete on[id === 'sock' ? 'top' : 'body'], S.on.body && S.on.body !== 'sock' && (on.body = S.on.body); if (id === 'sock') delete on.top; s.d = put(S.me, Object.values(on).filter(k => GEAR[k])); s.d.wave = 1; if (g === 'body' && id !== 'sock') turn = 2.5; s.o = g === 'hand' ? .32 : 0; s.d.root.scale.setScalar(['brolly', 'balloons'].includes(id) ? .7 : g === 'hand' || g === 'body' ? .86 : 1); }
  else if (tab === 'ride') { const c = VEH[id]; s.d = put(S.me, st.worn()); s.k = SC[id] || .42; s.d.root.scale.setScalar(s.k); if (id === 'car') { const g = live.state().car.g; car = { g, p: g.position.clone(), r: g.rotation.clone() }; g.scale.setScalar(s.k); g.visible = true; } else { s.m = put(c.d); s.m.blob.visible = false; s.m.root.scale.setScalar(s.k); } if (id === 'skate') s.d.board = 1; else { s.d.sit = 1; s.d.hold = 1; } turn = .75; }
  else if (tab === 'pet') { s.d = put(S.me, st.worn()); s.p = put('x_p' + id); s.d.root.scale.setScalar(.86); s.p.root.scale.setScalar(.9); s.d.wave = 1.2; }
  else if (tab === 'trail') { s.d = put(S.me, st.worn()); s.d.root.scale.setScalar(.8); turn = 1.15; }
  else { s.d = put(S.me, st.worn()); s.d.root.scale.setScalar(id === 'fly' ? .72 : .86); s.d.em = id; s.d.emt = 0; s.d.eml = LONG[id]; }
  s.x = A; s.z = C; step(0);
}
export function step(dt) {
  const s = X.stage, d = s.d; if (!d) return; s.t += dt; spin *= Math.exp(-3 * dt); turn += spin * dt; const a = turn; d.lit = 1; d.gy = 0; let x = s.x, z = s.z;
  if (s.tab === 'ride') { const c = VEH[s.id], m = s.m, k = s.k, u = c.seat[1] * k; if (car) { car.g.visible = true; car.g.position.set(x, 0, z); car.g.rotation.set(0, a, 0); } else { m.lit = 1; m.gy = 0; m.yaw = a; m.root.position.set(x, .001, z); m.speed = 0; m.update(dt || .001); } d.root.position.set(x + Math.sin(a) * u, c.seat[0] * k, z + Math.cos(a) * u); }
  else if (s.tab === 'pet') { d.root.position.set(x - .3, 0, z - .8); s.p.lit = 1; s.p.gy = 0; s.p.yaw = a - .1; PETS[s.id].fly ? s.p.root.position.set(x + .5, .1, z - .5) : s.p.root.position.set(x + .16, 0, z + .3); petPose(s.p, s.id, s.t % 5 < 2.6 ? 2.4 : 0, dt || .001); }
  else { x += s.tab === 'trail' ? .3 : s.tab === 'gear' ? s.o : 0; d.root.position.set(x, 0, z); }
  if (s.tab === 'trail') { d.speed = 2.6; s.e = (s.e || 0) - dt; if (s.e <= 0) { s.e = s.id === 'rainbow' ? .1 : .2; trail.put(s.id, x - Math.sin(a) * .2, .001, z - Math.cos(a) * .2, a, 1.7); } trail.step(s.id, dt, X.kit.top, X.cam.position); }
  if (s.tab === 'emo' && !d.em && (s.g = (s.g || 0) + dt) > .5) { s.g = 0; d.em = s.id; d.emt = 0; d.eml = LONG[s.id]; }
  d.yaw = s.id === 'skate' && s.m ? a + 1.15 : a; d.update(dt || .001); if (s.tab === 'who' && d.wave <= 0 && Math.random() < dt * .2) d.wave = 1.3;
}
export const shadow = () => { X.stage.m?.shadow(); X.stage.p?.shadow(); };
// —— 页面 ——
export function setup(x) { X = x; }
export function open(first, tab = 'who', id, mine = false) {
  B = $('#start'); B.hidden = false; if (!S.me) S.me = null; if (!first) sh(); const me0 = S.me; let pick = {}, kept = [], on0 = [];
  // on 这一页里每样东西属于哪一类；其他页就是当前这一类
  const at = k => tab === 'on' ? k.split(':') : [tab, k], ids = () => tab === 'on' ? on0 : KIND[tab].ids().filter(k => first || (mine ? KIND[tab].own(k) : kept.includes(k) || !KIND[tab].own(k) && KIND[tab].at(k).p));
  const cur = () => { const L = ids(); if (L.includes(pick[tab])) return pick[tab]; return pick[tab] = tab === 'on' ? null : tab === 'who' && (mine || first) ? S.me || 'douding' : mine && L.find(k => KIND[tab].on(k)) || L[0] || null; };
  const show = () => { const k = cur(); k ? mount(...at(k)) : mount('who', S.me); }, go = (t, k) => { tab = t; kept = []; on0 = using(); if (k) { pick[t] = k; if (!mine && KIND[t].own(k)) kept = [k]; } }, flip = (m, t, k) => { mine = m; pick = {}; go(t, k); show(); draw(); };
  const out = f => X.wipe(() => { B.hidden = true; B.innerHTML = ''; clear(); f(); }), exit = f => out(() => { S.me !== me0 ? X.setMe(S.me) : X.dress(); X.start(); f && f(); });
  const verb = (t, k) => { const K = KIND[t], o = K.at(k), i = K.on(k) ? 1 : 0; return K.v ? K.v[i] : wearT[GEAR[k][2]][i] + o.n; };
  const main = () => { const q = cur(); if (!q) return tab === 'on' ? (on0.length ? '' : btn(null, '去商城看看', 'go', ic.bag)) : mine ? btn(null, '去商城看看', 'go', ic.bag) : btn(null, '看看我的', 'go', ic.closet); const [t, k] = at(q), K = KIND[t], o = K.at(k), own = K.own(k);
    if (first) { if (own) return btn(null, `用${o.n}出发`, 'go'); } else if (mine) return t === 'who' ? btn(null, `用${o.n}去玩`, 'go') : t === 'ride' ? btn(null, `坐上${o.n}出发`, 'go') : btn(null, verb(t, k), K.on(k) ? '' : 'go'); else if (own) return btn(null, '去“我的”里看看', 'go', ic.closet);
    return S.coins < o.p ? `<button class="btn" disabled>${ic.lock}<span>还差 ${o.p - S.coins} 金币，多学几个词</span></button>` : btn(null, o.w ? `${has(o.w) ? '读出' : '学会'} <b class="en">${o.w}</b> 就买<i class="pr">${coinI}${o.p}</i>` : `请${o.n}来<i class="pr">${coinI}${o.p}</i>`, 'gn', o.w ? ic.mic : ''); };
  const cell = q => { const [t, k] = at(q), K = KIND[t], o = K.at(k), own = K.own(k), on = K.on(k), off = tab === 'on' && !on; return `<button class="pc1 ${q === cur() ? 'sel' : ''} ${own ? '' : 'pz'} ${off ? 'off' : ''}" data-i="${q}" aria-label="${o.n}"><img src="${X.thumbs[o.pic] || ''}" alt="">${first && own ? '' : !own ? `<b>${coinI}${o.p}</b>` : !mine ? `<b class="ow">${ic.ok}</b>` : on ? `<b class="wn">${GEAR[k] && !['hand', 'shield'].includes(GEAR[k][2]) ? '穿着' : '在用'}</b>` : off ? '<b class="fr">收起了</b>' : ''}</button>`; };
  const nil = () => tab === 'on' ? '身上什么都没戴<small>点左边的分类，挑一件换上</small>' : mine ? `还没有${TABS.find(t => t[0] === tab)[1]}<small>去商城学会英文，就能用金币买</small>` : '这一类都买齐了<small>在“我的”里换着用</small>';
  const draw = keep => { const top = keep ? $('.gridc', B)?.scrollTop || 0 : -1, L = ids(), q = cur(), o = q && KIND[at(q)[0]].at(at(q)[1]), T_ = mine ? [ON, ...TABS] : TABS;
    B.innerHTML = `<div class="turn"></div>${first ? '<h1><img class="lg" src="title.webp" alt="纽扣镇"><small>你只有 3 厘米高</small></h1>' : `<h1>${mine ? '我的' : '商城'}</h1><button class="bk">${ic.out}<span>回去玩</span></button>${mine ? `<button class="bk sv">${ic.book}<span>换存档</span></button>` : `<button class="bk sv mn">${ic.closet}<span>我的</span></button>`}`}<div class="pick shop ${first ? 'one' : ''} ${mine ? 'my' : ''}">${first ? '' : `<div class="rail" role="tablist">${T_.map(([k, t, i]) => `<button role="tab" aria-selected="${k === tab}" data-t="${k}">${i}<span>${t}</span></button>`).join('')}</div>`}<div class="shm"><div class="hd"><span>${o ? `${o.n}${o.w ? ` <i class="en">${o.w}</i>` : ''}` : tab === 'on' ? '身上穿戴的' : TABS.find(t => t[0] === tab)[1]}</span>${mine ? '' : `<span class="cn">${coinI} ${S.coins}</span>`}</div><div class="ef">${o ? o.t : L.length ? '点一件，就能脱下或收起' : '&nbsp;'}</div><div class="gridc ${L.length < 12 ? 'bg' : ''}">${L.length ? L.map(cell).join('') : `<div class="nil">${nil()}</div>`}</div>${main()}</div></div>`;
    const g = $('.gridc', B), e = $('.pc1.sel', g); if (top >= 0) g.scrollTop = top; else if (e && e.offsetTop + e.offsetHeight > g.offsetHeight) g.scrollTop = e.offsetTop - g.offsetHeight / 2 + 20;
    const bk = $('.bk', B); if (bk) bk.onclick = () => { unlock(); sfx.tap(); exit(); }; const sv = $('.sv', B); if (sv) sv.onclick = () => { unlock(); sfx.tap(); mine ? X.toTitle() : flip(true, 'on'); };
    B.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { unlock(); sfx.pop(); go(b.dataset.t); show(); draw(); }); B.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { unlock(); sfx.pop(); const q = pick[tab] = b.dataset.i, [t, k] = at(q), K = KIND[t], o = K.at(k); if (o.w) say('t', o.w); if (mine && tab !== 'on' && t !== 'ride' && !K.on(k)) { t === 'who' ? S.me = k : K.put(k); save(); } show(); draw(1); }); const m = $('.shm>.btn', B); if (m) m.onclick = act;
    const tn = $('.turn', B); let px = null; tn.onpointerdown = e => { px = X.at(e)[0]; tn.setPointerCapture?.(e.pointerId); }; tn.onpointermove = e => { if (px === null) return; const x = X.at(e)[0]; turn += (x - px) * .012; spin = (x - px) * .25; px = x; }; tn.onpointerup = tn.onpointercancel = () => { px = null; };
  };
  async function act() {
    unlock(); const q = cur(); if (X.busy()) return; if (!q) { sfx.pop(); return mine ? flip(false, tab === 'on' ? 'gear' : tab) : flip(true, tab); } const [t, k] = at(q), K = KIND[t], o = K.at(k), own = K.own(k);
    if (first && own) { S.me = k; save(); sfx.door(); return out(() => { X.setMe(k); X.start(first); }); }
    if (mine) { if (t === 'who') { S.me = k; save(); sfx.door(); return exit(); } if (t === 'ride') { sfx.door(); return exit(() => X.ride(k, true)); } K.on(k) ? K.off(k) : K.put(k); save(); sfx.pop(); if (K.on(k) || t === 'emo') show(); else mount('who', S.me); if (K.on(k) && X.stage.d) X.stage.d.hop = .8; return draw(1); }
    if (own) { sfx.pop(); return flip(true, t, k); } if (S.coins < o.p) return;
    if (o.w) { let ok = false; X.busy(true); B.hidden = true; X.bar('先不买', () => abort()); G.cheer = G.jump = () => { if (X.stage.d) X.stage.d.hop = .6; }; try { await Promise.race([voice.warm([o.w]), new Promise(r => setTimeout(r, 4000))]); ok = await buyLesson(o.w); } catch (e) { if (!(e instanceof Leave)) console.error(e); } stop(); closePanel(); $('#bar').hidden = true; X.busy(false); B.hidden = false; if (!ok) return draw(1); }
    if (K.own(k) || S.coins < o.p) return draw(1); S.coins -= o.p; K.get(k); save(); if (!first) kept.push(k); sfx.win(); if (X.stage.d) X.stage.d.hop = 1.2; X.party?.(); toast(first ? `${o.n}来了` : t === 'who' || t === 'ride' ? `${o.n}是你的了，放进“我的”了` : `${o.n}是你的了，${K.ok}`, 'c'); draw(1);
  }
  go(tab, id); show(); draw();
}
export const tabs = TABS.map(t => t[0]), kinds = KIND;
