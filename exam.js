// 突破任务：每 5 级一次的听力考试。读课文、对话和句子，不给英文，听着选意思、听着填空；考完才对答案
// 接口：ready(lv) 现在有没有够出题的内容；run(lv) 自己弹题，返回 { pass, score, all }；中途离开抛 ui.js 的 Leave
import { W, SENT, TALK, CAST } from './data.js'; import { S, learned, miss, sent, reviewed } from './state.js';
import { ask, hold, btn, ic, $ } from './ui.js'; import { say, sfx, wait, stop, snd } from './sound.js'; import * as voice from './voice.js';
const N = 10, PASS = 7, esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const shuf = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
const zh1 = w => W[w].zh.split('、')[0].replace(/（.*?）/g, ''), rx = w => new RegExp(`(^|[^A-Za-z’'])(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:s|es)?)(?![A-Za-z’'])`, 'i');
const inUnit = () => new Set((S.imp || []).filter(o => S.cu == null || o.u?.includes(S.cu)).map(o => o.w)); // 正在学的那个单元优先
const score = (w, U) => (U.has(w) ? 6 : W[w].imp ? 3 : 0) + (S.w[w]?.re ? 5 : S.w[w]?.bad ? 2 : 0) + Math.random() * 4;
// 能出题的句子：学过的词的例句，三个词以上，中文齐全。同一句只留一份
let mute = new Set(); // 这台手机读不出来的句子，不拿来考
function lines() { const U = inUnit(), seen = new Set(); return learned().filter(w => SENT[w]?.[1] && !mute.has(SENT[w][0]) && SENT[w][0].split(' ').length > 2 && rx(w).test(SENT[w][0])).map(w => ({ w, en: SENT[w][0], zh: SENT[w][1], v: 't', s: score(w, U) })).sort((a, b) => b.s - a.s).filter(l => !seen.has(l.en) && seen.add(l.en)); }
// 成段的内容：课本导入的课文（S.un[].tx = [[英文, 中文], …]）优先，其次是跟居民聊过的对话
function texts() {
  const L = [], gaps = l => learned().filter(w => w.length > 2 && rx(w).test(l[1])).sort((a, b) => b.length - a.length);
  for (const u of S.un || []) if (u.tx?.length > 2 && !u.tx.some(t => mute.has(t[0]))) for (let i = 0; i + 3 <= u.tx.length; i += 3) L.push({ s: 10 + (u.id === S.cu ? 5 : 0) + Math.random() * 3, t: u.n, l: u.tx.slice(i, i + 4).map(([en, zh]) => ['t', en, zh]) });
  for (const n in TALK) for (let i = 0; i < Math.min(S.met[n] || 0, TALK[n].length); i++) L.push({ s: Math.random() * 6, t: `${CAST[n]?.[0] || ''}和你聊天`, l: TALK[n][i].l.map(([p, en, zh]) => [p === 'p' ? 't' : n, en, zh]) });
  return L.map(x => { const used = new Set(), g = []; x.l.forEach((l, i) => { if (g.length > 2) return; const w = gaps(l).find(w => !used.has(w)); if (w) { used.add(w); g.push({ i, w }); } }); return { ...x, g }; }).filter(x => x.g.length > 1).sort((a, b) => b.g.length * 3 + b.s - a.g.length * 3 - a.s);
}
const big = o => { const n = Math.max(...o.map(x => x.length)); return n > 11 ? ' l2' : n > 8 ? ' l1' : ''; }; // 长单词缩小字号，不断行
export const ready = () => { const w = learned(); return w.length >= 12 && lines().length >= 7 && new Set(w.map(zh1)).size >= 8; };
// 干扰项：不在句子里、中文不同。等级高了挑长得像的，更要听清楚
function others(w, en, n, lv) { const like = x => (x[0] === w[0] ? 3 : 0) + (x.at(-1) === w.at(-1) ? 1 : 0) + (Math.abs(x.length - w.length) < 2 ? 1 : 0), z = zh1(w), at = en.search(rx(w)), art = /\b(an?)\s*$/i.exec(en.slice(0, at + 1))?.[1]?.toLowerCase(), fits = x => !art || /^[aeiou]/.test(x) === (art === 'an'), A = [...learned(), ...Object.keys(W)].filter((x, i, L) => x !== w && L.indexOf(x) === i && (!W[x].use || W[x].imp) && zh1(x) !== z && !rx(x).test(en) && fits(x) && x.includes(' ') === w.includes(' ') && (!W[w].k || !W[x].k || W[x].k === W[w].k)); const L = shuf(A).map(x => [x, (S.w[x] ? 1 : 0) + (!W[x].at === !W[w].at ? 2 : 0) + (lv >= 10 ? like(x) : 0) + Math.random()]).sort((a, b) => b[1] - a[1]).map(a => a[0]); return (L.length >= n ? L : shuf(Object.keys(W).filter(x => x !== w && fits(x) && !x.includes(' ') && !rx(x).test(en) && zh1(x) !== z))).slice(0, n); }
const form = (w, en) => en.match(rx(w))[2]; // 句子里真正的样子：apples、cleans
const gap = (w, en, k = '') => en.replace(rx(w), (_, a) => `${a}<u>${k || '　　　'}</u>`).replace(/^<u>/, '<u>');
function build(lv) {
  const L = lines(), Q = [], T = texts(), t = T[0], tk = new Set(t ? t.g.map(g => g.w) : []), long = l => l.en.split(' ').length; let P = L.filter(l => !tk.has(l.w)); if (lv >= 10) P = [...P.slice(0, 14)].sort((a, b) => long(b) - long(a)).concat(P.slice(14)); const take = () => P.shift() || L[Math.random() * L.length | 0];
  const nt = t ? t.g.length : 0, nm = 3; for (let i = 0; i < nm; i++) { const l = take(), z = shuf([...new Set(L.filter(x => x.zh !== l.zh).map(x => x.zh))]).slice(0, 2); Q.push({ k: 'mean', ...l, o: shuf([l.zh, ...z]), a: l.zh }); }
  while (Q.length < N - nt) { const l = take(), f = form(l.w, l.en), s = /s$/i.test(f) && !/s$/i.test(l.w); const o = others(l.w, l.en, 3, lv).map(x => s && W[x] && !/s$|[^a-z]/.test(x) ? x + (/(ch|sh|x|o)$/.test(x) ? 'es' : 's') : x); Q.push({ k: 'gap', ...l, o: shuf([f.toLowerCase() === l.w.toLowerCase() ? l.w : f.toLowerCase(), ...o]), a: f.toLowerCase() === l.w.toLowerCase() ? l.w : f.toLowerCase() }); }
  if (t) { const o = shuf([...t.g.map(g => form(g.w, t.l[g.i][1]).toLowerCase()), ...others(t.g[0].w, t.l.map(l => l[1]).join(' '), lv >= 10 ? 2 : 1, lv)]); Q.push({ k: 'text', t, o }); } return Q;
}
let quiet = 0; const cancel = () => { quiet++; stop(); };
// 读两遍；答了、换题了就停
async function twice(L, onN) { const id = ++quiet; for (let r = 0; r < 2; r++) { onN?.(r); for (const [v, en] of L) { if (id !== quiet) return; await say(v, en); if (id !== quiet) return; await wait(L.length > 1 ? 380 : 100); } if (r === 0) await wait(800); if (id !== quiet) return; } onN?.(2); }
const head = (i, n, t) => `<div class="exh"><span>第 ${i}${n > 1 ? `–${i + n - 1}` : ''} 题</span><b>${t}</b><i class="exd">${Array.from({ length: N }, (_, j) => `<u class="${j < i - 1 ? 'ok' : j < i - 1 + n ? 'on' : ''}"></u>`).join('')}</i></div>`;
const horn = '<button class="exv on" data-h aria-label="再听一遍"><s></s><s></s><span></span></button>';
function player(p, L) { let left = 1; const b = $('.exv', p), sp = $('.exs', p), n = r => { if (!b.isConnected) return; b.classList.toggle('on', r < 2); sp.textContent = r === 0 ? '第一遍，听大意' : r === 1 ? '第二遍，听清楚' : left ? '还能再听一遍' : '听完了，选一个'; }; $('span', b).innerHTML = ic.vol; twice(L, n); return () => { if (b.classList.contains('on') || !left) return; left--; const id = ++quiet; b.classList.add('on'); sp.textContent = '再听一遍'; (async () => { for (const [v, en] of L) { if (id !== quiet) return; await say(v, en); await wait(300); } if (id === quiet) n(2); })(); }; }
async function one(q, i) { // 选意思、句子填空。返回对不对，不当场说
  const L = [[q.v, q.en]]; let re; return ask(`<div class="pc exm">${head(i, 1, q.k === 'mean' ? '听句子，选意思' : '听句子，填空')}<div class="exl">${horn}<small class="exs"></small></div>${q.k === 'gap' ? `<div class="en exg">${gap(q.w, esc(q.en))}</div>` : ''}<div class="exo ${q.k}${q.k === 'gap' ? big(q.o) : ''}">${q.o.map((x, j) => `<button class="btn ${q.k === 'gap' ? 'en' : ''}" data-c="${j}"><span>${esc(x)}</span></button>`).join('')}</div></div>`, { cls: 'cen', ready: p => { re = player(p, L); }, on: { '[data-h]': () => re(), '[data-c]': (b, done) => { const p = b.closest('.pc'); if (p.dataset.z) return; p.dataset.z = 1; cancel(); sfx.tap(); b.classList.add('pick'); const x = q.o[+b.dataset.c]; if (q.k === 'gap') $('.exg u', p).textContent = x; q.my = x; setTimeout(() => done(x === q.a), 650); } } });
}
async function text(q, i) { // 短文、对话填空：听完把空按顺序填上，能改；填满才能交
  const { t, o } = q, my = t.g.map(() => null); let at = 0, re; const L = t.l.map(l => [l[0], l[1]]);
  return ask(`<div class="pc exm">${head(i, t.g.length, '听一段话，把空填上')}<div class="ext en">${t.l.map((l, j) => { const g = t.g.findIndex(g => g.i === j); return `<p>${g < 0 ? esc(l[1]) : gap(t.g[g].w, esc(l[1]), g + 1).replace('<u>', `<u data-g="${g}" class="${g ? '' : 'on'}">`)}</p>`; }).join('')}</div><div class="exl">${horn}<small class="exs"></small></div><div class="exo word">${o.map((x, j) => `<button class="btn en" data-c="${j}"><span>${esc(x)}</span></button>`).join('')}<button class="btn go" data-ok disabled><span>交卷</span></button></div></div>`, { cls: 'cen', ready: p => { re = player(p, L); }, on: {
    '[data-h]': () => re(), '[data-g]': b => { at = +b.dataset.g; my[at] = null; draw(b.closest('.pc')); }, '[data-c]': b => { const j = +b.dataset.c; if (at < 0 || my.includes(j)) return; sfx.tap(); my[at] = j; at = my.indexOf(null); draw(b.closest('.pc')); },
    '[data-ok]': (b, done) => { if (my.includes(null)) return; cancel(); sfx.tap(); done(t.g.map((g, k) => { const a = form(g.w, t.l[g.i][1]).toLowerCase(); return { ok: o[my[k]] === a, my: o[my[k]], a, w: g.w, v: t.l[g.i][0], en: t.l[g.i][1], zh: t.l[g.i][2] }; })); } } });
  function draw(p) { p.querySelectorAll('[data-g]').forEach((u, k) => { u.textContent = my[k] == null ? k + 1 : o[my[k]]; u.className = (my[k] != null ? 'in ' : '') + (k === at ? 'on' : ''); }); p.querySelectorAll('[data-c]').forEach(b => { b.disabled = my.includes(+b.dataset.c); }); $('[data-ok]', p).disabled = my.includes(null); }
}
const mark = (r) => { if (r.ok) { reviewed(r.w, true); } else { miss(r.w); sent(r.en, r.zh, false); } };
async function sound() { if (window.speechSynthesis?.getVoices().some(v => /^en/i.test(v.lang))) { mute = new Set(); return; } const L = [...(S.imp || []).map(o => SENT[o.w]?.[0]), ...(S.un || []).flatMap(u => (u.tx || []).map(t => t[0]))].filter(Boolean), m = new Set(); await Promise.all([...new Set(L)].map(async en => { if (!await voice.clip(en).catch(() => null)) m.add(en); })); mute = m; }
async function paper(lv) { await hold(sound()); const Q = build(lv), R = []; voice.warm(Q.flatMap(q => q.t ? [] : [q.w])); for (const q of Q) { if (q.k === 'text') R.push(...await text(q, R.length + 1)); else R.push({ ok: await one(q, R.length + 1), my: q.my, a: q.a, k: q.k, w: q.w, v: q.v, en: q.en, zh: q.zh }); } R.forEach(mark); return R; }
// 看错的：原文、中文、原速和慢速都能听
async function fix(R) { const B = R.filter(r => !r.ok); for (const [i, r] of B.entries()) { let n = 0; await ask(`<div class="pc exm"><div class="exh"><span>${i + 1}/${B.length}</span><b>再听一遍这句</b></div><div class="en exf">${esc(r.en).replace(rx(r.w), (_, a, x) => `${a}<mark>${x}</mark>`)}</div><div class="zh">${esc(r.zh)}</div><div class="exw"><b class="en">${esc(r.w)}</b> ${esc(W[r.w].zh)}${r.k === 'mean' || !r.my ? '' : `<span>你选了 <b class="en">${esc(r.my)}</b></span>`}</div><div class="row"><button class="btn" data-s>${ic.slow}<span>慢慢听</span></button><button class="btn" data-h>${ic.vol}<span>原速</span></button>${btn('ok', i + 1 < B.length ? '下一句' : '听懂了', 'go')}</div></div>`, { cls: 'cen', ready: () => say(r.v, r.en, .65), on: { '[data-s]': () => say('t', r.en, .65), '[data-h]': () => say(r.v, r.en) } }); } }
export async function run(lv = 5) {
  const v0 = snd.voice; snd.voice = true; /* 听力考试一定要有声音 */ try {
    if (await ask(`<div class="pc exm exi"><div class="q">突破任务：听力考试</div><div class="say2">${N} 题，每题读两遍，听完再选。对 ${PASS} 题就能突破。</div><div class="row">${btn('no', '先不考')}${btn('go', '开始', 'go')}</div></div>`, { cls: 'cen' }) === 'no') return { pass: false, score: 0, all: N, later: true };
    for (;;) { const R = await paper(lv), n = R.filter(r => r.ok).length, ok = n >= PASS; ok ? sfx.win() : sfx.no();
      const r = await ask(`<div class="pc exm exi"><div class="exn ${ok ? 'ok' : ''}"><b>${n}</b>/${N}</div><div class="q">${ok ? '突破成功！' : `还差 ${PASS - n} 题`}</div><div class="exr">${R.map((r, i) => `<i class="${r.ok ? 'ok' : ''}">${i + 1}</i>`).join('')}</div><div class="say2">${ok ? n === N ? '全对，听得真清楚！' : '错的几句会常来找你，下次就听出来了。' : '不扣东西。先把错的听懂，再考一次。'}</div><div class="row">${n < N ? btn('fix', '听错的几句', ok ? '' : 'go') : ''}${ok ? btn('ok', '完成', 'go') : btn('no', '先不考')}</div></div>`, { cls: 'cen' });
      if (r === 'fix') await fix(R); if (ok) return { pass: true, score: n, all: N }; if (r === 'no') return { pass: false, score: n, all: N };
      if (await ask(`<div class="pc exm exi"><div class="q">错的都听过了</div><div class="say2">再考一次会换新题，错过的词还会出现。</div><div class="row">${btn('no', '等会儿再考')}${btn('go', '现在重考', 'go')}</div></div>`, { cls: 'cen' }) === 'no') return { pass: false, score: n, all: N }; }
  } finally { cancel(); snd.voice = v0; }
}
