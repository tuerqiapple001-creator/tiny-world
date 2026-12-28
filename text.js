// 课本课文自动出课：拍完、导入完就能学，不联网、不靠别的服务。每次学一段（3–4 句）：
//   先只听 → 听懂了没有 → 跟读 → 听着填空 → 排句子 → 整段填空 → 错的再考一次
// 接口：parts(u) 这个单元分几段；left(u) 还剩几段；lesson(u, X) 学下一段，X 是 book.js 的那份工具。中途离开抛 ui.js 的 Leave
import { W, SENT } from './data.js'; import { S, learned, miss, reviewed, sent, save } from './state.js'; import * as words from './words.js';
import { ask, hold, btn, ic, $ } from './ui.js'; import { say, sfx, wait, stop } from './sound.js'; import { order } from './lesson.js';
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const rx = w => new RegExp(`(^|[^A-Za-z’'])(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})(?![A-Za-z’'])`, 'i'), first = z => (z || '').split(/[、；]/)[0].replace(/（.*?）/g, '');
// —— 课文 → 段 ——
const lines = u => words.textOf(u).map(([en, zh, mt]) => ({ en: en.trim(), zh: (zh || '').trim(), mt: mt === 1 })).filter(l => l.en.split(' ').length > 1 && /[a-z]{2}/i.test(l.en));
const cut = L => { const n = Math.max(1, Math.ceil(L.length / 4)), R = []; for (let i = 0; i < n; i++) R.push(L.slice(Math.round(i * L.length / n), Math.round((i + 1) * L.length / n))); return R; };
export const parts = u => { const L = lines(u); return L.length > 1 ? cut(L) : []; };
export const seg = u => { const A = parts(u); return A.length ? A[done(u) % A.length] : null; }; // 下一次要学的那一段
export const done = u => Math.min(S.tl?.[u.id] || 0, parts(u).length), left = u => parts(u).length - done(u);
// —— 挑哪个词来考：课本生词最先，其次是实词；人名、虚词不考 ——
const STOP = new Set("a an the i i'm i'll you he she it we they me him her us them my your his its our their this that these those is am are was were be been do does did don't doesn't didn't can can't could will would may must and or but so of in on at to for from with by as if not no yes there here what who how when where why which than then too very all some any one".split(' '));
const bare = x => x.replace(/’/g, "'").replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, ''), toks = en => en.split(/\s+/).map(bare).filter(Boolean);
const names = L => { const N = new Set(); for (const { en } of L) toks(en.replace(/[“"]/g, '. ')).forEach((x, i) => { if (i && /^[A-Z]/.test(x) && x !== 'I' && !/^I'/.test(x)) N.add(x.toLowerCase()); }); return N; };
function keysOf(l, C) { // 这一句里能考的词，好的排前面
  const R = []; for (const w of C.unit) if (rx(w).test(l.en)) R.push([w, 9 + (S.w[w]?.re ? 5 : 0) + w.length / 20]);
  for (const x of toks(l.en)) { const k = x.toLowerCase(); if (k.length < 3 || STOP.has(k) || C.names.has(k) || R.some(r => r[0].toLowerCase().split(' ').includes(k))) continue; R.push([k, (S.w[k]?.re ? 6 : W[k] ? 3 : 2) + Math.min(k.length, 9) / 9]); }
  return R.sort((a, b) => b[1] - a[1]).map(r => r[0]);
}
const form = (w, en) => en.match(rx(w))[2], mean = w => first(W[w]?.zh || words.look(w, W, SENT).zh);
// 干扰词：先从同一课里挑，样子要配得上（an 后面要元音开头，都带 s 或 ing）
function others(w, ens, n, C) {
  const text = ens.join(' '), at = text.search(rx(w)), art = /\b(an?)\s*$/i.exec(text.slice(0, at + 1))?.[1]?.toLowerCase(), end = x => /ing$/.test(x) ? 1 : /ed$/.test(x) ? 2 : /s$/.test(x) ? 3 : 0, fit = x => !art || /^[aeiou]/i.test(x) === (art === 'an'), z = mean(w);
  const A = [...new Set([...C.unit, ...C.all, ...learned(), ...shuf(Object.keys(W)).slice(0, 60)])].filter(x => x.toLowerCase() !== w.toLowerCase() && x.length > 2 && fit(x) && !rx(x).test(text) && !STOP.has(x) && !C.names.has(x) && x.includes(' ') === w.includes(' ') && (!z || mean(x) !== z));
  const L = shuf(A).map(x => [x, (C.all.has(x) || C.unit.includes(x) ? 2 : 0) + (end(x) === end(w) ? 3 : 0) + (x[0] === w[0] ? 1 : 0) + Math.random()]).sort((a, b) => b[1] - a[1]).map(x => x[0]);
  return (w.includes(' ') && L.length < n ? [...L, ...shuf([...C.all]).filter(x => !rx(x).test(text) && x.length > 2)] : L).slice(0, n);
}
const gap = (w, en, k = '') => esc(en).replace(rx(esc(w)), (_, a) => `${a}<u>${k || '　　　'}</u>`), hot = (w, en) => w ? esc(en).replace(rx(esc(w)), (_, a, x) => `${a}<mark>${x}</mark>`) : esc(en);
const size = o => { const n = Math.max(...o.map(x => x.length)); return n > 11 ? ' l2' : n > 8 ? ' l1' : ''; };
// —— 听力题。听完才能选；选错先说清选的是什么，再给提示慢放、选项换位置；再错就把这句教一遍，重新考。乱点过不去，也不会卡住 ——
const horn = '<button class="exv" data-h aria-label="再听一遍"><s></s><s></s><span></span></button>';
const head = (a, b) => `<div class="exh"><span>${a}</span><b>${b}</b></div>`;
let tick = 0; const hush = () => { tick++; stop(); };
async function quiz(q, tag) {
  const T = { mean: '听句子，选意思', which: '听一听，说的是哪一句', gap: '听句子，选空里的词' }[q.k];
  for (let bad = 0; ; bad++) {
    if (bad > 1) { await teach(q, bad, tag); if (bad > 3) return false; }
    const hint = bad === 1, o = shuf(q.o); let lock = true;
    const tip = !hint ? '' : q.k === 'mean' ? `<div class="en txq">${hot(q.w, q.en)}</div>` : q.k === 'which' ? `<div class="txq s">${q.zh ? `意思是：${esc(q.zh)}` : `开头是 <b class="en">${esc(q.en.split(' ').slice(0, 2).join(' '))}</b>`}</div>` : '';
    const r = await ask(`<div class="pc exm txm">${head(tag, hint ? '再听一次，慢一点' : bad ? '再考一次' : T)}<div class="exl">${horn}<small class="exs">听完再选</small></div>${q.k === 'gap' ? `<div class="en exg">${gap(q.w, q.en, hint ? `　${esc(q.a[0])}${'·'.repeat(Math.max(1, q.a.length - 1))}　` : '')}</div>` : tip}<div class="exo ${q.k === 'gap' ? 'gap' + size(o) : q.k === 'mean' ? 'mean' : 'which'}">${o.map((x, i) => `<button class="btn ${q.k === 'mean' ? '' : 'en'}" data-c="${i}" disabled><span>${esc(x)}</span></button>`).join('')}</div></div>`, { cls: 'cen',
      ready: p => { const b = $('.exv', p), s = $('.exs', p), B = [...p.querySelectorAll('[data-c]')]; $('span', b).innerHTML = ic.vol; p.play = async rate => { const id = ++tick; b.classList.add('on'); await say('t', q.en, rate); if (id !== tick || !b.isConnected) return; b.classList.remove('on'); if (lock) { lock = false; B.forEach(x => { x.disabled = false; }); s.textContent = '选一个'; } }; p.play(hint ? .65 : 1); },
      on: { '[data-h]': b => { if (b.closest('.pc').dataset.z) return; $('#panel').play(1); }, '[data-c]': async (b, end) => {
        const p = b.closest('.pc'), x = o[+b.dataset.c], s = $('.exs', p); if (lock || p.dataset.z) return; p.dataset.z = 1; hush(); p.querySelectorAll('[data-c]').forEach(y => { y.disabled = y !== b; });
        if (x === q.a) { b.classList.add('yes'); sfx.ok(); s.textContent = '对了'; if (q.k === 'gap') $('.exg u', p).textContent = q.a; await say('t', q.k === 'gap' ? q.a : q.en); await wait(450); return end(1); }
        b.classList.add('nope'); sfx.no(); s.classList.add('bad'); const e = q.k === 'mean' ? q.from?.[x] : x; s.innerHTML = q.k === 'mean' ? e ? `那是 <b class="en">${esc(e)}</b>` : '不是这个意思' : q.k === 'which' ? '你选的那句是这样念的' : `<b class="en">${esc(x)}</b>${mean(x) ? ` 是“${esc(mean(x))}”` : ' 是这样念的'}`; await wait(450); if (!b.isConnected) return; if (e) await say('t', e); await wait(500); if (b.isConnected) end(0); } } });
    if (r) return bad === 0;
  }
}
const teach = (q, n, tag) => ask(`<div class="pc exm txm">${head(tag, '先学会这句')}<div class="en exf">${hot(q.w, q.en)}</div><div class="zh">${esc(q.zh)}</div>${q.w && mean(q.w) ? `<div class="exw"><b class="en">${esc(q.w)}</b> ${esc(mean(q.w))}</div>` : ''}<div class="row"><button class="btn" data-s>${ic.slow}<span>慢慢听</span></button><button class="btn go" data-ok disabled><span>${n > 3 ? '先往下走' : '记住了，再考我'}</span></button></div></div>`, { cls: 'cen', ready: async p => { const b = $('[data-ok]', p); if (q.w) { await say('t', q.w); await wait(250); } if (b.isConnected) await say('t', q.en, .65); b.disabled = false; }, on: { '[data-s]': () => say('t', q.en, .65), '[data-ok]': (b, end) => { hush(); sfx.tap(); end(1); } } });
// 整段填空：按 1、2、3 的顺序填；填错先锁住，把那句慢放完再选
async function cloze(P, C, tag) {
  const used = new Set(), g = []; P.forEach((l, i) => { if (g.length > 2) return; const w = keysOf(l, C).find(w => !used.has(w)); if (w) { used.add(w); g.push({ i, w, a: form(w, l.en) }); } }); if (g.length < 2) return true;
  let at = 0, bad = 0, busy = false; const o = shuf([...g.map(x => x.a.toLowerCase() === x.w.toLowerCase() ? x.w : x.a.toLowerCase()), ...others(g[0].w, P.map(l => l.en), 1, C)]), ans = k => g[k].a.toLowerCase();
  await ask(`<div class="pc exm txm">${head(tag, '听这一段，把空填上')}<div class="ext en">${P.map((l, i) => { const k = g.findIndex(x => x.i === i); return `<p data-p="${i}">${k < 0 ? esc(l.en) : gap(g[k].w, l.en, k + 1).replace('<u>', `<u data-g="${k}" class="${k ? '' : 'on'}">`)}</p>`; }).join('')}</div><div class="exl">${horn}<small class="exs">先听完，再按顺序选</small></div><div class="exo word">${o.map((x, j) => `<button class="btn en" data-c="${j}"><span>${esc(x)}</span></button>`).join('')}</div></div>`, { cls: 'cen',
    ready: p => { const b = $('.exv', p); $('span', b).innerHTML = ic.vol; p.play = async () => { const id = ++tick; b.classList.add('on'); for (const [i, l] of P.entries()) { if (id !== tick || !b.isConnected) return; p.querySelectorAll('[data-p]').forEach((e, j) => e.classList.toggle('rd', j === i)); await say('t', l.en); await wait(280); } if (id === tick) { b.classList.remove('on'); p.querySelectorAll('.rd').forEach(e => e.classList.remove('rd')); } }; p.play(); },
    on: { '[data-h]': () => { if (!busy) $('#panel').play(); }, '[data-c]': async (b, end) => {
      if (busy || b.disabled || at >= g.length) return; const p = b.closest('.pc'), s = $('.exs', p), x = o[+b.dataset.c], u = $(`[data-g="${at}"]`, p), L = P[g[at].i]; hush(); $('.exv', p).classList.remove('on'); p.querySelectorAll('.rd').forEach(e => e.classList.remove('rd'));
      if (x.toLowerCase() === ans(at)) { b.disabled = true; u.textContent = g[at].a; u.className = 'in'; at++; sfx.ok(); s.className = 'exs'; s.textContent = '对了'; $(`[data-g="${at}"]`, p)?.classList.add('on'); say('t', x); if (at === g.length) { await wait(1100); if (b.isConnected) end(1); } return; }
      busy = true; bad++; sfx.no(); b.classList.add('nope'); s.className = 'exs bad'; s.innerHTML = `<b class="en">${esc(x)}</b>${mean(x) ? ` 是“${esc(mean(x))}”` : ''}，再听第 ${at + 1} 个空`; p.querySelectorAll('[data-c]').forEach(y => { y.classList.toggle('wt', true); }); $(`[data-p="${g[at].i}"]`, p).classList.add('rd'); await say('t', L.en, .65); if (!b.isConnected) return; b.classList.remove('nope'); p.querySelectorAll('.wt').forEach(y => y.classList.remove('wt')); p.querySelectorAll('.rd').forEach(e => e.classList.remove('rd')); busy = false; } } });
  return !bad;
}
const mark = (q, ok) => { if (q.w && S.w[q.w]) { ok ? reviewed(q.w, true) : miss(q.w); } if (!ok && q.zh) sent(q.en, q.zh, false); };
// —— 学一段 ——
export async function lesson(u, X) {
  const A = parts(u); if (!A.length) return false; await hold(words.openDict().catch(() => 0)); const all = lines(u), k = done(u) % A.length, P = A[k], C = { unit: words.inUnit(S, u.id).map(o => o.w).filter(w => W[w]), names: names(all), all: new Set() }; for (const l of all) for (const x of toks(l.en)) { const w = x.toLowerCase(); if (w.length > 2 && !STOP.has(w) && !C.names.has(w)) C.all.add(w); }
  const tag = `第 ${k + 1}/${A.length} 段`, redo = [], good = []; let i = 0; const N = 1 + 2 + P.length * 2 + 2, step = () => X.step?.(Math.min(.97, i++ / N)), quizzed = async q => { step(); const ok = await quiz(q, tag); mark(q, ok); ok ? good.push(q) : redo.push(q); if (ok) X.jump?.(); };
  // ① 只听
  step(); for (;;) { const r = await ask(`<div class="pc exm txm">${head(tag, '先只听，听大意')}<div class="exl big">${horn}</div><div class="txd">${P.map(() => '<i></i>').join('')}</div><div class="row">${btn('go', '听好了', 'go')}</div></div>`, { cls: 'cen', ready: p => { const b = $('.exv', p); $('span', b).innerHTML = ic.vol; p.play = async () => { const id = ++tick; b.classList.add('on'); for (const [j, l] of P.entries()) { if (id !== tick || !b.isConnected) return; p.querySelectorAll('.txd i').forEach((e, q) => { e.className = q < j ? 'ok' : q === j ? 'on' : ''; }); await say('t', l.en); await wait(420); } if (id !== tick || !b.isConnected) return; b.classList.remove('on'); p.querySelectorAll('.txd i').forEach(e => { e.className = 'ok'; }); }; p.play(); }, on: { '[data-h]': () => $('#panel').play() } }); hush(); if (r) break; }
  // ② 听懂了没有。中文核对过的考意思；没有中文、或者翻译拿不准的（第三格是 1），考听到的是哪一句
  const near = (l, n) => all.filter(x => x.en !== l.en).sort((a, b) => Math.abs(a.en.length - l.en.length) - Math.abs(b.en.length - l.en.length)).slice(0, n + 2);
  for (const l of shuf(P).slice(0, 2)) { const z = [...new Set(all.filter(x => x.zh && x.en !== l.en && x.zh !== l.zh).map(x => x.zh))], w = keysOf(l, C)[0]; if (l.zh && !l.mt && z.length > 1) { const o = shuf(z).slice(0, 2); await quizzed({ k: 'mean', ...l, w, a: l.zh, o: [l.zh, ...o], from: Object.fromEntries(all.map(x => [x.zh, x.en])) }); } else { const o = shuf(near(l, 2)).slice(0, 2).map(x => x.en); if (o.length) await quizzed({ k: 'which', ...l, w, a: l.en, o: [l.en, ...o] }); } }
  // ③ 跟读每一句
  for (const l of P) { step(); await X.sayLine(l.en, l.zh, { title: '跟着读课文' }); }
  // ④ 听着填空，每句考一个词
  const used = new Set(); for (const l of P) { const w = keysOf(l, C).find(w => !used.has(w)); if (!w) { step(); continue; } used.add(w); const f = form(w, l.en), a = f.toLowerCase() === w.toLowerCase() ? w : f.toLowerCase(); await quizzed({ k: 'gap', ...l, w, a, o: [a, ...others(w, [l.en], 3, C)] }); }
  // ⑤ 排一句、⑥ 整段填空
  const s = shuf(P.filter(l => { const n = l.en.split(' ').length; return n > 2 && n < 10; }))[0]; step(); if (s) { if (!s.zh) say('t', s.en); await order(s.en, s.zh || '听一听，按顺序排好'); }
  step(); const okc = await cloze(P, C, tag);
  // ⑦ 错的再考一次
  for (const q of redo.slice(0, 4)) if (await quiz(q, '刚才错的')) mark(q, true);
  X.step?.(1); (S.tl ??= {})[u.id] = k + 1; save(); sfx.win(); X.jump?.(); X.earn?.(10 + good.length * 2 + (okc ? 4 : 0), '学完一段课文');
  const more = k + 1 < A.length, r = await ask(`<div class="pc exm exi"><div class="q">${tag}，学完了</div><div class="say2">听力第一次就对 ${good.length}/${good.length + redo.length}。${redo.length ? '错的几句会常来找你。' : '全都听懂了！'}${more ? '' : '这篇课文都学过了，想再学一遍也可以。'}</div><div class="row">${btn('no', more ? '先玩一会儿' : '好', more ? '' : 'go')}${more ? btn('go', X.elsewhere?.(u) || '接着学下一段', 'go') : ''}</div></div>`, { cls: 'cen' }); if (r === 'go') { if (!X.elsewhere?.(u)) return lesson(u, X); X.moveOn(u); } return true;
}
