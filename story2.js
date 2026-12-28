// 第二章 客厅：听谜语找东西、木头人、黑夜、骑小狗追大王、听悄悄话。工具都从 story.js 借，写法和第一章一样
import { RID, WHISPER, GOSTOP } from './chapter.js'; import { S, save } from './state.js'; import { sayLine } from './lesson.js'; import { say, sfx } from './sound.js'; import { ask, ic, toast } from './ui.js'; import { shout, part, group, ball } from './play.js'; import * as zoo from './zoo.js'; import * as bk from './book.js';
export function make2(C) {
  const { T, W, L, CAST, CMD, P, H, dist, here, idle, until, sleep, tick, clean, own, aim, reach, scene, talk, learnW, name, xuxu, actor, bubble, wave, movie, shot, cut, cap, beat, take, npc, face, Stop } = C;
  const rnd = (a, b) => a + Math.random() * (b - a), shuf = a => [...a].sort(() => Math.random() - .5), lerp = (a, b, k) => a + (b - a) * k, zh1 = w => W[w].zh.split('、')[0], FL = -46, TAU = Math.PI * 2;
  const host = (n, d) => { const q = npc(n); return q ? () => [q.x, q.z] : () => d; };
  // 居民可能正好是你自己选的人物：换一位来说
  const who = (n, alt) => npc(n) ? n : alt;
  const sack = (x, z, s = 2.2) => { const a = actor('x_vsack', x, z, s, 'sack'); a.d.blob.visible = false; return a; };
  // —— 听谜语找东西：先只有声音；听不懂多听两遍就出英文，再等一会儿出中文和箭头 ——
  async function riddle(w, i, n, v) {
    const [en, zh] = RID[w], s = C.X.SP[w]; let t = 0, k = 0, last = -1, rep = 11, bad = null; const lv = () => t > 34 || k > 3 ? 2 : t > 14 || k > 1 ? 1 : 0, read = () => say(v, en);
    const show = () => aim([`听谜语 ${i}/${n}：它是什么？点这里再听`, `谜语 ${i}/${n}：${en}`, `谜语 ${i}/${n}：${zh}`][lv()], () => lv() > 1 ? [s.x, s.z] : null, () => { k++; read(); if (lv() > 1) C.X.goTo(...C.K.near(s.x, s.z)); show(); });
    const at = q => { const o = C.X.SP[q]; return o && dist(o.x, o.z) < o.r + 1.2; }; await sleep(.5); read(); show(); toast('竖起耳朵：听懂了，就跑到那样东西旁边');
    await until(dt => { if (!idle() || !here()) return false; t += dt; rep -= dt; if (rep < 0 && t < 40) { rep = 13; read(); } if (lv() !== last) { last = lv(); show(); } if (at(w)) return true; const b = Object.keys(RID).find(q => q !== w && at(q)); if (b && b !== bad) { sfx.no(); toast(`这是 ${b}（${zh1(b)}），不是它。再听一遍`); read(); } bad = b; return false; });
    sfx.ok(); await scene(async () => { await name(w, `没错，就是它！大声说出它的名字`); }, [P().x, P().z]); const h = H() + 1; C.X.burst(P().x, h, P().z, 40, 'y', 1.6); wave(P().x, C.K.y(P().x, P().z), P().z, 14); sfx.magic();
  }
  // 没说过的先挑，学过的往后放
  const pick = (L_, n) => shuf(L_).sort((a, b) => !!S.w[a] - !!S.w[b]).slice(0, n);
  const near = (x, z) => C.K.near(x, z);
  const M1 = [
    async () => { // 滑下来，看见大王把声音装走
      await reach('第二章开始了：去客厅看看', [2, 58], 9); await movie(async () => {
        const p = P(); [p.x, p.z] = near(4, 54); p.yaw = p.face = 0; const h = actor('hush', -34, 60, 2.6), s = sack(-37, 60, 2.4); h.look = null; s.yaw = 0; tick(() => { const m = h.path ? 1 : .2; s.x = h.x - Math.sin(h.yaw) * 2.4 * m - (1 - m) * 3.4; s.z = h.z - Math.cos(h.yaw) * 2.4 * m; s.yaw = h.yaw; s.y = C.K.y(h.x, h.z) + (h.path ? .3 + Math.abs(Math.sin(C.X.time() * 7)) * .3 : 0); });
        shot([-12, FL + 7, 88], [-13, FL + 3, 58]); cap('静音大王比你先到了客厅……'); sfx.king(); h.go(-14, 62, 8); await beat(3); h.look = () => [-12, 80]; for (const [v, en, zh] of L.b_in) { cap(zh, en); h.d.talk = 2.4; say(v, en); await beat(3); }
        sfx.suck(); cap('钟不响了，小鼓也不响了……'); for (let i = 0; i < 14; i++) { const b = bubble(rnd(-30, 4), rnd(50, 74), FL + rnd(1, 7), rnd(.4, .9)), a = [b.x, b.y, b.z]; C.X.tween(rnd(1.2, 2.4), k => { const e = k * k; b.x = lerp(a[0], s.x, e); b.y = lerp(a[1], FL + 3, e) + Math.sin(k * 3.14) * 3; b.z = lerp(a[2], s.z, e); b.set(); if (k >= 1) b.remove(); }); } await beat(2.6); cap('追上他，把声音找回来！'); h.look = null; h.go(-60, 70, 12); await beat(1.8); P().face = null; });
    },
    async () => { const n = who('maoxian', 'suantou'), at = host(n, [-20, 58]); await reach(`${CAST[n][0]}急得直跺脚，去问问怎么了`, at, 4); await scene(() => talk('b_meet'), at(), n); },
    async () => { let i = 0; const v = who('maoxian', 'suantou'); C.sly = 1; S.s2.rd ??= pick(['ball', 'key', 'shoe', 'drum'], 3); for (const w of S.s2.rd) { i++; if (S.s2.ri >= i) continue; await riddle(w, i, 3, v); S.s2.ri = i; save(); await sleep(.8); } delete S.s2.rd; delete S.s2.ri; },
    async () => { const n = who('maoxian', 'suantou'), at = host(n, [-20, 58]); await reach(`回去告诉${CAST[n][0]}`, at, 4); await scene(() => talk('b_back'), at(), n); },
  ];
  // —— 木头人：他背过去才能走，听到停就站住 ——
  const A = [96, 46], B = [142, 46];
  const M2 = [
    async () => { await reach('去空地那边，大王在等你', A, 14); const h = actor('hush', A[0] + 3.6, A[1], 2.6); h.look = face; await reach('走到大王面前', A, 1.6); h.look = face; await scene(() => talk('b_game'), A, 'hush'); h.look = null; h.go(...B, 26); await until(() => !h.path || dist(...A) > 60); },
    async () => {
      const h = actor('hush', ...B, 2.6), J_ = [0, 1].map(i => actor('xuxu', B[0] + 3, B[1] + (i ? 6 : -6), 1.5, 'w' + i)); J_.forEach(a => { a.look = face; }); aim('木头人马上开始', A); await until(() => idle() && here() && !document.querySelector('#won:not(.off)')); if (dist(...A) < 16) await C.X.flash(() => { C.X.C.yaw = Math.PI / 2; C.X.C.pos.y = -99; }); let st = 'rest', t = 1.2, grace = 0, told = 0, lx = P().x, lz = P().z, back = 0, n = 0; C.hot = 'fight';
      const go = () => { if (st === 'stop') { h.d.hop = .4; return; } const p = P(), x = Math.min(B[0], p.x + 9); C.X.goTo(...near(p.x < A[0] - 14 || Math.abs(p.z - A[1]) > 22 ? A[0] : x, A[1])); }, show = () => aim(st === 'stop' ? '停！站着别动' : '走！往大王那边去', B, go);
      const turn = k => { st = k; const o = GOSTOP[k][Math.min(GOSTOP[k].length - 1, Math.random() * (1 + n) | 0)]; n++; shout(o[0].slice(0, -1), o[1]); h.d.talk = .8; show(); if (k === 'stop') { h.look = face; grace = Math.max(.75, 1.15 - n * .03); t = rnd(1.7, 2.7) + grace; } else { h.look = () => [h.x + 20, h.z]; t = rnd(2.4, 4.2); } }; show();
      await until(dt => { const p = P(); if (!idle() || !here() || Math.abs(p.z - A[1]) > 34 || p.x < A[0] - 30) { lx = p.x; lz = p.z; C.hot = ''; return false; } C.hot = 'fight'; if (back > 0) { back -= dt; lx = p.x; lz = p.z; return false; } if (dist(...B) < 7) return true; t -= dt; if (t < 0) turn(st === 'go' ? 'stop' : 'go');
        const v = Math.hypot(p.x - lx, p.z - lz) / Math.max(dt, .001); lx = p.x; lz = p.z; if (st !== 'stop') return false; grace -= dt; if (grace > 0) { if (p.path && grace < .3) p.path = null; return false; }
        if (v > .8 && p.x > A[0] - 6) { back = 1.3; p.path = null; say('hush', 'I see you!'); sfx.boo(); if (!told) { told = 1; toast('被看见了，退回来一点。听到 Go 再走'); } const x0 = p.x, x1 = near(Math.max(A[0], p.x - 13), A[1])[0]; C.X.burst(p.x, H() + 1, p.z, 16, 'w', 1); C.X.tween(.6, k => { p.x = lerp(x0, x1, k); p.doll.lean = -.5 * Math.sin(k * 3.14); }); t = 1.6; } return false; });
      sfx.win(); C.X.burst(h.x, FL + 3, h.z, 40, 'y', 1.6); h.look = face; await scene(() => talk('b_won'), [P().x, P().z], 'hush'); h.look = null; h.go(204, 60, 20); await sleep(1);
    },
    async () => { C.hot = 'hush'; const p = [P().x, P().z]; sfx.tap(); S.s2.dk = 1; save(); await sleep(1.4); await scene(() => talk('b_dark'), p); },
  ];
  const M3 = [
    async () => { const n = who('dengdeng', 'baobao'), at = host(n, [74, 166]); C.hot = 'hush'; { const q = at(); tick(() => { const a = at(); C.lamp(a[0], C.K.y(...a) + 3, a[1], 13); }); C.lamp(q[0], FL + 3, q[1], 13); } await reach(`远处有一点亮光，是${CAST[n][0]}`, at, 4); await scene(() => talk('b_light'), at(), n); },
    async () => { let i = 0; const v = who('dengdeng', 'baobao'); C.hot = 'hush'; C.sly = 1; S.s2.rd ??= pick(['basket', 'bear', 'pillow', 'box', 'plant'], 3); for (const w of S.s2.rd) { i++; if (S.s2.ri >= i) continue; await riddle(w, i, 3, v); S.s2.ri = i; save(); await sleep(.6); C.hot = 'hush'; } delete S.s2.rd; delete S.s2.ri; },
    async () => { const n = who('dengdeng', 'baobao'), at = host(n, [74, 166]); C.hot = 'hush'; tick(() => { const a = at(); C.lamp(a[0], C.K.y(...a) + 3, a[1], 13); }); await reach(`把东西带回去给${CAST[n][0]}`, at, 4); await scene(() => talk('b_lamp'), at(), n); },
    async () => { const s = C.X.SP.lamp, at = [s.x, s.z]; C.hot = 'hush'; aim('去大台灯那边，叫它亮起来', () => at); await until(() => idle() && here() && dist(...at) < s.r + 2); await scene(async () => { await learnW('lamp'); await sayLine('Wake up, big lamp!', '醒醒，大台灯！', { title: '大声喊，灯就亮' }); }, [P().x, P().z]); C.hot = ''; sfx.tap(); sfx.magic(); S.s2.dk = 0; save(); C.X.burst(s.x, FL + 12, s.z, 60, 'y', 3); await C.X.tween(.9, k => { C.dark(k - 1); }); C.dark(0); shout('Turn on', '灯亮了'); await sleep(1); },
    async () => { const q = near(P().x + 12, P().z - 8), h = actor('hush', ...q, 2.6), at = [P().x, P().z]; h.look = face; sfx.king(); await scene(() => talk('b_run'), at, 'hush'); h.look = null; h.go(60, 70, 22); await sleep(1.5); },
  ];
  // —— 骑小狗追大王：捡他一路掉下来的声音泡泡 ——
  const RT = [[8, 77], [-20, 77], [-45, 79], [-60, 94], [-58, 122], [-44, 104], [-22, 78], [22, 77], [46, 64], [66, 45], [104, 44], [150, 46]];
  const M4 = [
    async () => { const d = zoo.state().dog, at = () => [d.x, d.z]; C.clean(() => { if (!S.s2 || S.s2.l !== 3) zoo.lend(0); }); tick(() => { if (dist(d.x, d.z) < 40 && here()) zoo.lend(1); }); await reach('去找小狗，请它帮忙', at, 17); await scene(() => talk('b_dog')); },
    async () => {
      const N = 10; let n = Math.min(9, S.s2.bn || 0); zoo.lend(1); C.clean(() => zoo.lend(0)); if (dist(zoo.state().dog.x, zoo.state().dog.z) < 24) { await until(idle); const m = zoo.mount(); if (m) await Promise.race([m, sleep(40)]); if (!C.X.ride()) toast('自己跑着追也行，想骑就去找小狗'); } const pts = RT.slice(0, N).map(q => near(...q)), B_ = pts.map((q, i) => { const b = bubble(q[0], q[1], C.K.y(...q) + 2.4, 1.5); b.g.visible = b.c.visible = false; if (i < n) b.got = 1; return b; }), h = actor('hush', ...near(30, 78), 2.6), s = sack(30, 78, 2.2); let hi = n; h.look = face;
      tick(dt => { s.x = h.x - Math.sin(h.yaw) * 2.2; s.z = h.z - Math.cos(h.yaw) * 2.2; s.yaw = h.yaw; s.y = C.K.y(h.x, h.z) + (h.path ? .6 : 0); B_.forEach((b, i) => { if (b.got) return; const v = i <= Math.min(N - 1, hi - 1); b.g.visible = b.c.visible = v; if (v) b.step(dt); }); if (!h.path && hi <= Math.min(N, n + 2)) { const q = near(...RT[Math.min(RT.length - 1, hi)]); hi++; h.go(...q, 21); if (hi > 1 && here()) sfx.bub(); } if (hi > 2 && h.path && Math.random() < dt * .16 && here()) say('hush', 'Too slow!'); });
      const cur = () => B_.find(b => !b.got), g = () => aim(`捡回声音泡泡 ${n}/${N}${C.X.ride() === 'pet' ? '' : '（骑小狗更快）'}`, () => { const b = cur(); return b && [b.x, b.z]; }); g(); let was = null, gap = 0;
      await until(dt => { const r = C.X.ride(); if (r !== was) { was = r; g(); } if (!here() || C.X.busy() || r && !['pet', 'veh'].includes(r)) return false; C.hot = 'fight'; gap -= dt; const b = cur(); if (gap < 0 && b && b.g.visible && dist(b.x, b.z) < (r ? 9 : 3.2)) { gap = .9; b.got = 1; b.g.visible = b.c.visible = false; n++; S.s2.bn = n; save(); sfx.bub(); sfx.coin(); C.X.burst(b.x, b.y, b.z, 30, 'y', 1.6); shout(['One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten'][n - 1], '一二三四五六七八九十'[n - 1]); g(); } return n >= N; });
      delete S.s2.bn; sfx.win(); C.hot = ''; if (C.X.ride() === 'pet') { await sleep(.6); zoo.off(); } await until(idle); h.remove(); s.remove(); await sleep(1);
    },
    async () => { const at = near(P().x + 5, P().z + 3), m = part(new T.BoxGeometry(1.5, .3, 2), [96, 130, 196]), m2 = part(new T.BoxGeometry(1.36, .32, 1.86), [250, 244, 228]), g = group(m, m2); m2.scale.set(1, .7, 1.01); g.position.set(at[0], C.K.y(...at) + .25, at[1]); g.rotation.y = .5; C.K.scene.add(g); own({ remove() { g.removeFromParent(); } }); await reach('他掉了一个小本子，去看看', at, 3); await scene(() => talk('b_note'), at); },
  ];
  // —— 听悄悄话：听懂意思再替他说出来。课本里学过的句子优先 ——
  async function whisper(en, zh, i, n) {
    const no = shuf([...WHISPER, ...L.b_meet.map(q => q.slice(1))].filter(q => q[1].length < 13 && q[0] !== en && q[1] !== zh)).slice(0, 2).map(q => q[1]), O = shuf([zh, ...no]); say('hush', en);
    await ask(`<div class="pc wsp"><div class="q">听，他小声说了什么？${i}/${n}</div><div class="row"><button class="btn s" data-h>${ic.vol}<span>再听一遍</span></button></div><div class="wso">${O.map(z => `<button class="btn" data-c="${z === zh ? 1 : 0}"><span>${z}</span></button>`).join('')}</div></div>`, { on: { '[data-h]': () => say('hush', en), '[data-c]': (b, done) => { if (b.dataset.c === '1') { b.classList.add('yes'); sfx.ok(); setTimeout(done, 700); } else { b.classList.add('nope'); b.disabled = true; sfx.no(); say('hush', en); } } } });
    await sayLine(en, zh, { title: '听对了！替他大声说出来' });
  }
  const D = [183, 150], D0 = [178.4, 150];
  const M5 = [
    async () => { const h = actor('hush', ...D, 2.6), s = sack(D[0] + 5, D[1] + 1, 2.4); h.look = () => [D[0] + 20, D[1]]; let t = 2; tick(dt => { t -= dt; if (t < 0 && idle() && here() && dist(...D) < 60) { t = 5; say('hush', 'H… hel… hello. Hello?'); h.d.talk = 1.4; } }); await reach('那边有很小的说话声，悄悄走过去', D0, 1.5); h.look = face; h.d.hop = .8; sfx.boo(); await scene(() => talk('b_secret'), D0, 'hush'); },
    async () => {
      const h = actor('hush', ...D, 2.6), s = sack(D[0] + 5, D[1] + 1, 2.4), N = 4; h.look = face; C.hot = 'fight'; S.s2.wi ??= 0; const mine = shuf(bk.sentences()).filter(q => q[0].split(' ').length < 10).slice(0, 2), Q = [...mine, ...shuf(WHISPER)].slice(0, N);
      while (S.s2.wi < N) { await reach(`听懂他的悄悄话 ${S.s2.wi}/${N}`, D0, 1.5); const q = Q[S.s2.wi]; await scene(() => whisper(q[0], q[1], S.s2.wi + 1, N), D0, 'hush'); S.s2.wi++; save(); h.d.squash = .4; h.d.hop = .6; sfx.hit(); wave(P().x, FL, P().z, 16, 0xffe58a, 1.2); for (let i = 0; i < 4; i++) { const b = bubble(s.x, s.z, FL + 3, .7), x1 = rnd(D[0] - 24, D[0] + 16), z1 = rnd(D[1] - 20, D[1] + 20); C.X.tween(1.5, k => { b.x = lerp(s.x, x1, k); b.y = FL + 3 + k * 12; b.z = lerp(s.z, z1, k); b.set(); if (k >= 1) b.remove(); }); } await sleep(1); } delete S.s2.wi;
    },
    async () => {
      const h = actor('hush', ...D, 2.6), s = sack(D[0] + 5, D[1] + 1, 2.4); h.look = face; await reach('大家都来了，请他打开口袋', D0, 1.5); const G = ['maoxian', 'suantou', 'dengdeng', 'baobao'].filter(n => n !== S.me).slice(0, 3).map((n, i) => { const a = actor(n, ...near(D0[0] - 14, D0[1] + (i - 1) * 6), 1, n); a.go(...near(D0[0] - 3, D0[1] + (i - 1) * 3.4), 7); a.look = () => [h.x, h.z]; return a; }); await sleep(2); await scene(() => talk('b_break'), D0);
      await movie(async () => { shot([D[0] - 5, FL + 9, D[1] + 30], [D[0] - 1, FL + 5, D[1]]); cap('口袋慢慢打开了……'); s.d.squash = .2; await beat(1.2); sfx.magic(); C.X.burst(s.x, FL + 4, s.z, 90, 'y', 3.4); s.show(false); cap('客厅的声音都回来了！滴答，铃铃，咚咚！'); for (let i = 0; i < 26; i++) { const b = bubble(s.x, s.z, FL + 4, rnd(.5, 1.1)), x1 = rnd(D[0] - 34, D[0] + 14), z1 = rnd(D[1] - 20, D[1] + 14); C.X.tween(rnd(1.5, 3), k => { b.x = lerp(s.x, x1, k); b.y = FL + 4 + k * 15; b.z = lerp(s.z, z1, k); b.set(); if (k >= 1) b.remove(); }); } wave(s.x, FL, s.z, 44, 0xffe58a, 2.6); sfx.win(); G.forEach(a => { a.d.hop = 1.6; }); await beat(1.2); sfx.letter(8); await beat(.3); sfx.letter(9); sfx.hit(); await beat(1.8); cap(''); });
      await scene(() => talk('b_end'), D0, 'hush'); h.look = null; sfx.whee(); h.go(...near(204, 120), 20); await sleep(1.4); h.show(false);
    },
    async () => { // 银铃铛
      const at = near(D0[0] + 6, D0[1] - 3), y = C.K.y(...at), g = bell(); g.scale.setScalar(1.5); C.K.scene.add(g); own({ remove() { g.removeFromParent(); } }); let u = 0, t = 0; tick(dt => { t += dt; g.rotation.z = Math.sin(t * 5) * .25; g.rotation.y = t; if (u) g.position.set(P().x, H() + 2.3, P().z); else g.position.set(at[0], y + .9 + Math.sin(t * 2) * .2, at[1]); }); await reach('地上有个亮晶晶的东西在响', at, 2.6); u = 1; sfx.win(); sfx.letter(9); P().doll.hop = 1.5; C.X.burst(at[0], y + 2, at[1], 60, 'y', 2); await sleep(.8); await scene(() => talk('b_after')); },
  ];
  const bell = () => { const c = [214, 222, 232], pts = [[0, 1.15], [.22, 1.12], [.42, .95], [.5, .6], [.62, .25], [.82, 0]].map(q => new T.Vector2(q[0], q[1])); return group(part(new T.LatheGeometry(pts, 28), c), part(new T.TorusGeometry(.8, .07, 8, 28).rotateX(Math.PI / 2), [180, 192, 208], 0, .02, 0), ball(.17, [240, 190, 70], 0, -.05, 0), part(new T.TorusGeometry(.16, .05, 8, 18), [180, 192, 208], 0, 1.28, 0)); };
  return [M1, M2, M3, M4, M5];
}
