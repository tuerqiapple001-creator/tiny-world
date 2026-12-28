// 导入单词：把粘贴或拍照得到的文字整理成单词表，补中文、例句，查重
import { grab } from './get.js';
import { K, V, H } from './vocab.js'; import { gunzipSync } from './fflate.js';
let D = null, IR = null, PF = null; export async function openDict() { const [a, b] = await Promise.all([D ? null : grab('dict'), PF ? null : grab('proof').catch(e => console.warn('校对表没下载好', e))]); if (a) ({ D, IR } = a); if (b) PF = unpack(b); return D; }
const KL = {}; for (const k in K) KL[k.toLowerCase()] = k;
const ZH = /[\u3400-\u9fff]/, POS = /(^|[\s(（&/,，])(n|v|vt|vi|adj|adv|prep|conj|pron|num|int|interj|art|aux|det|abbr|pl|phr|a|ad|modal\s?v|link\s?v)\.(?=[\s\u3400-\u9fff)）&/,，]|$)/gi;
export const MAX = 300;
// 数字读法：听写常把 eleven 写成 11
const N1 = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' '), N10 = 'twenty thirty forty fifty sixty seventy eighty ninety'.split(' ');
export const say = n => n < 20 ? N1[n] : n < 100 ? N10[(n / 10 | 0) - 2] + (n % 10 ? ' ' + N1[n % 10] : '') : n < 1000 ? N1[n / 100 | 0] + ' hundred' + (n % 100 ? ' ' + say(n % 100) : '') : String(n);
// 查一个词。返回 { w 标准写法, zh, s:[英,中], k 类, src: game|k|ok|dict|'' , base 原形 }
export function look(x, W = {}, SENT = {}) {
  const l = x.toLowerCase().trim(), hit = w => { const g = Object.keys(W).find(k => k.toLowerCase() === w); if (g && !W[g].imp) return { w: g, zh: W[g].zh, s: SENT[g], k: W[g].at?.[3] > 0 ? 'see' : W[g].k || K[KL[w]]?.[3] || 'n', src: 'game' }; const k = KL[w]; if (k) { const [zh, en, sz, t] = K[k]; return { w: k, zh, s: [en, sz], k: t, src: 'k' }; } const d = D?.[w]; if (d) return { w: d[1], zh: d[0], k: 'x', src: d[2] ? 'ok' : 'dict' }; };
  const r = hit(l), b = base(l, W); if (r && !(r.src === 'dict' && b)) return r; if (b) { const q = hit(b), c = /(er|est)$/.test(l) && !/e?r$/.test(b) ? /er$/.test(l) ? '更' : '最' : ''; if (q && (!r || q.src !== 'dict')) return { w: x.trim(), zh: c ? c + q.zh.split(/[、；]/)[0] : q.zh, k: q.k, src: q.src === 'dict' ? 'dict' : 'ok', base: q.w }; } if (r) return r; return { w: x.trim(), zh: '', k: 'x', src: '' };
}
const known = w => !!(KL[w] || D?.[w] || PF?.T[w]);
export function base(l, W = {}) { // 复数、过去式、现在分词找回原形
  if (IR?.[l]) return IR[l]; if (l.includes(' ')) return null; const T = []; let m;
  if (m = l.match(/^(.+)ies$/)) T.push(m[1] + 'y'); if (m = l.match(/^(.+)ied$/)) T.push(m[1] + 'y'); if (m = l.match(/^(.+)ves$/)) T.push(m[1] + 'f', m[1] + 'fe'); if (m = l.match(/^(.+)es$/)) T.push(m[1], m[1] + 'e'); if (m = l.match(/^(.+[^s])s$/)) T.push(m[1]); for (const e of ['ed', 'ing', 'er', 'est']) if (m = l.match(new RegExp(`^(.+)${e}$`))) { T.push(m[1] + 'e', m[1]); if (/(.)\1$/.test(m[1])) T.push(m[1].slice(0, -1)); if (/i$/.test(m[1])) T.push(m[1].slice(0, -1) + 'y'); }
  const ok = t => t.length > 1 && (known(t) || (W[t] && !W[t].imp)), adj = t => K[KL[t]]?.[3] === 'a' || /^(big|small|hot|cold|sweet|fast|happy|sad|busy|late|early|loud|dark)$/.test(t);
  return T.find(t => ok(t) && (!/(er|est)$/.test(l) || adj(t))) || null; // teacher 不是 teach，只认形容词的比较级
}
// 拼错了：找只差一个字母、或两个字母换了位置的词
export function fixes(x, max = 3) { const l = x.toLowerCase(); if (!D || l.length < 3 || l.length > 14 || /[^a-z]/.test(l)) return []; const S = new Set(), A = 'abcdefghijklmnopqrstuvwxyz'; for (let i = 0; i <= l.length; i++) { const a = l.slice(0, i), b = l.slice(i); if (b) S.add(a + b.slice(1)); if (b.length > 1) S.add(a + b[1] + b[0] + b.slice(2)); for (const c of A) { if (b) S.add(a + c + b.slice(1)); S.add(a + c + b); } } S.delete(l); const r = w => KL[w] ? 0 : D[w]?.[2] ? 1 : D[w] ? 2 : 3; return [...S].filter(known).sort((a, b) => r(a) - r(b)).slice(0, max).map(w => KL[w] || D[w]?.[1] || w); }
const bare = z => z.replace(/[^\u3400-\u9fff]/g, ''), nice = z => z.replace(/([\u3400-\u9fff])\s*[:：]\s*(?=[\u3400-\u9fff])/g, '$1；').replace(/^[\s,，;；:：.。、=&\-—–·|/)）]+|[\s,，;；:：.。、=&\-—–·|/(（]+$/g, '').replace(/\s*[;；]\s*/g, '；').replace(/\s*[,，]\s*/g, '、').replace(/\s+/g, ' ').trim().slice(0, 24);
const clean = s => s.replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"').replace(/[\u00a0\u3000\t]/g, m => m === '\t' ? '\t' : ' ')
  .replace(/\/[^/\u3400-\u9fff\n]{1,40}\//g, m => /[ˈˌəɪʊɛæɑɔʌθðʃʒŋː'ɒɜ:]/.test(m) ? ' ' : m).replace(/[\[【][^\]】\u3400-\u9fff\n]{1,40}[\]】]/g, ' ').replace(/\bp+\.?\s?\d+(-\d+)?\b/gi, ' ').replace(/\(\d+\)|（\d+）/g, ' ');
const FN = /^(to|up|the|of|on|in|at|for|after|a|an|off|out|with|by|my|your|and|be|down|away|from|about|as|over|into|not|do|does|have|has|go|get|how|what|next|no)$/;
const enTidy = e => /[^A-Za-z'’.\-!?() ]/.test(e.trim()) ? '' : e.replace(/[()]/g, ' ').replace(/^[^A-Za-z]+|[^A-Za-z.'!?]+$/g, '').replace(/[.!?]+$/g, m => /[A-Za-z]\.[A-Za-z]\.$/.test(e) ? m : '').replace(/\s+/g, ' ').trim();
const isSent = e => /^[A-Z][a-z']* .*[?.!]"?$/.test(e.trim()) || /[.?!]"?$/.test(e.trim()) && e.trim().split(/\s+/).length >= 3 || e.trim().split(/\s+/).length > 6;
// 主入口。返回 { items:[{ w, zh, s }], sents:[[英,中]], cut 超出数量 }，zh 空着的再由 fill 去补
export function parse(text) {
  const R = [], S = []; let last = null, wantZh = []; let cur = '', open = null; const orphan = [], add = (w, zh = '') => { w = enTidy(w); if (!w || w.length > 40 || (w.length < 2 && !/^[aIi]$/.test(w))) return null; const o = { w, zh: nice(zh), ln: cur }; R.push(o); return o; };
  for (const raw of String(text).split(/\r?\n/)) {
    let ln = clean(raw); cur = raw.trim(); const wrap = open; open = null; if (/^\s*[A-Z]\s*$/.test(ln)) continue; ln = ln.replace(/^\s*[A-Z]\s{2,}(?=[A-Za-z]{2})/, '').replace(/([\u3400-\u9fff])\s{2,}[A-Z]\s*$/, '$1'); // 词表里按字母分段的小标题
    ln = ln.replace(/^\s*[(（]?(?=[\dlIOSB]*\d)[\dlIOSB]{1,3}\s*[.、)）:：,，]\s*/, '').replace(/(^|\s)1(?=[a-z]{2})(?!st\b)/g, '$1l').replace(/([A-Za-z])0(?=[a-z])/g, '$1o').replace(/^[B-HJ-Z]\s(?=[a-z]{3})/, '').replace(/^[\s*•●·▪☆★\-—–]+/, '').trim(); if (!ln) { continue; }
    if (/^(unit|module|lesson|starter|words? and|vocabulary|part [a-e]\b|page)\b/i.test(ln) && (/\d/.test(ln) || /words|vocab/i.test(ln))) { wantZh = []; continue; } // 单元标题
    ln = ln.replace(POS, (m, a, b, i) => ZH.test(ln.slice(0, i)) ? '；' : a + ' ').replace(/；\s*[&/]\s*(?=；)/g, '').replace(/[(（]\s*[)）]/g, ' ').trim(); const hz = ZH.test(ln), he = /[A-Za-z]/.test(ln);
    if (!he) { if (!hz) { if (wrap && /^[)）]/.test(ln)) wrap.zh += '）'; continue; } if (S.length && !S[S.length - 1][1] && S[S.length - 1].at === R.length) { S[S.length - 1][1] = ln; continue; } if (wrap) { wrap.zh = nice(wrap.zh + (/[(（][^)）]*$/.test(wrap.zh) ? '' : '、') + ln); wrap.ln2 = cur; continue; } const z = ln.split(/\s{2,}|\t/).filter(x => ZH.test(x)); if (!wantZh.length) orphan.push(cur); for (const q of z.length > 1 ? z : [ln]) { const t = wantZh.shift(); if (t && !t.zh) t.zh = nice(q); } continue; } // 上面一行英文、这一行中文
    if (!hz) { // 只有英文
      if (isSent(ln)) { const q = [ln.trim(), '']; q.at = R.length; S.push(q); continue; } wantZh = []; const P = ln.split(/[,，;；、/|\t]+|\s{2,}/).map(x => x.trim()).filter(Boolean);
      for (const p of P) { const T = p.split(' '); const phrase = T.length > 1 && (KL[p.toLowerCase()] || T.some(t => FN.test(t.toLowerCase())) || (T.length === 2 && P.length > 1)); const L = T.length === 1 || phrase ? [p] : T.length > 2 ? T : [p]; for (const w of L) { const o = add(w); if (o) { o.join = T.length > 1 && L.length === 1; wantZh.push(o); } } } last = R[R.length - 1]; continue;
    }
    // 中英混排：整句例句、一行一个、一行好几个、中文在前都要认得
    wantZh = []; const seg = ln.match(/[A-Za-z][A-Za-z'’.\- ()]*[A-Za-z.!?')]|[A-Za-z]|[^A-Za-z]+/g).map(x => ({ x, e: /[A-Za-z]/.test(x) })), M = [];
    for (const s of seg) { if (!s.e && !ZH.test(s.x)) { if (M.length && M[M.length - 1].e && /[?!.]/.test(s.x)) M[M.length - 1].x += s.x.trim()[0]; else if (M.length && !M[M.length - 1].e) M[M.length - 1].x += s.x; continue; } if (M.length && M[M.length - 1].e === s.e) M[M.length - 1].x += (s.e ? ' ' : '') + s.x; else M.push({ ...s }); }
    const f = M.findIndex(m => m.e), zf = f > 0 && !M[M.length - 1].e === false; // 中文在前
    if (M.length === 2 && isSent(M[f].x)) { S.push([M[f].x.trim(), nice2(M[1 - f].x)]); continue; }
    if (zf && M.length % 2 === 0) { for (let i = 0; i < M.length; i += 2) last = add(M[i + 1].x, M[i].x) || last; continue; }
    for (let i = f; i < M.length; i++) { const m = M[i], z = M[i + 1]; if (!m.e) continue; if (isSent(m.x) && z) { S.push([m.x.trim(), nice2(z.x)]); continue; } const P = m.x.split(/\s{2,}/); last = add(P[0], z ? z.x : '') || last; for (const p of P.slice(1)) last = add(p) || last; }
    if (last?.ln === cur && last.zh && (/[,，、;；(（]\s*$/.test(raw) || /[(（][^)）]*$/.test(raw))) open = last; // 中文太长换了行，下一行接着
  }
  // 重复的合并；例句放给它包含的那个词
  const by = new Map(); for (const o of R) { const k = o.w.toLowerCase(), p = by.get(k); if (p) { if (!p.zh) { p.zh = o.zh; p.ln = o.ln; } } else by.set(k, o); } let items = [...by.values()]; const cut = Math.max(0, items.length - MAX); items = items.slice(0, MAX);
  for (const [en, zh] of S) { if (!zh || en.length > 90) continue; const t = ' ' + en.toLowerCase().replace(/[^a-z' -]/g, ' ').replace(/\s+/g, ' ') + ' ', o = items.filter(o => !o.s && (t.includes(' ' + o.w.toLowerCase() + ' ') || t.trim().split(' ').some(x => /(s|ed|ing|ied)$/.test(x) && base(x, { [o.w.toLowerCase()]: {} }) === o.w.toLowerCase()))).sort((a, b) => b.w.length - a.w.length)[0]; if (o) o.s = [en, zh]; else if (en.split(/\s+/).length <= 5 && items.length < MAX && !items.some(o => o.w === enTidy(en))) items.push({ w: enTidy(en), zh: nice(zh.replace(/[。！？!?.]+$/, '')), s: [en, zh] }); }
  return { items, left: S.filter(([en]) => !items.some(o => o.s?.[0] === en)).length, cut, orphan };
}
const nice2 = z => z.replace(/^[\s,，;；:：.。、|\-—]+/, '').trim().slice(0, 60);
// 补全：自己写的中文优先；没有就用词库；再没有就留空让用户写，不猜
export function fill(items, W, SENT) {
  return items.map(o => { const r = look(o.w, W, SENT), own = !!o.zh; const w = r.src && !r.base ? r.w : o.w; return { w, zh: o.zh && r.zh && bare(o.zh) === bare(r.zh) ? r.zh : o.zh || r.zh, own, src: own ? 'own' : r.src, k: r.k, base: r.base, s: o.s || (r.s && !r.base ? r.s : null), sOwn: !!o.s, ln: o.ln, join: o.join && !r.src, fix: r.src || w.includes(' ') ? [] : fixes(w), off: false }; });
}
function unpack(b) { const un = s => { const a = atob(s), u = new Uint8Array(a.length); for (let i = 0; i < a.length; i++) u[i] = a.charCodeAt(i); return new TextDecoder().decode(gunzipSync(u)); }, T = Object.create(null), S = Object.create(null), R = new Map(), L = new Set(), put = (x, w) => { const c = core(x); if (!c) return; L.add(c); L.add(hz(x)); if (w) { const q = R.get(c); q ? q.push(w) : R.set(c, [w]); } };
  for (const w of un(b.EN).split(' ')) T[w] = []; for (const x of un(b.ZW).split(' ')) L.add(x); for (const l of un(b.T).split('\n')) { const i = l.indexOf('|'), w = l.slice(0, i); T[w] = l.slice(i + 1).split('/'); for (const x of T[w]) put(x, w); } for (const x of un(b.SIM).split(' ')) S[x[0]] = x.slice(1); for (const k in K) for (const x of termsOf(K[k][0])) put(x, k.toLowerCase()); for (const k in D) for (const x of termsOf(D[k][0])) put(x, k); const G = new Set(); for (const x of L) for (let i = 1; i < x.length; i++) G.add(x[i - 1] + x[i]); return { T, S, R, L, G, C: new Set([...L].join('')) }; }
// —— 校对 —— 课本写的中文优先，词库只拿来核对。有把握才自动改（o.chg 记下改了什么，能改回）；没把握写进 o.why 请用户看；意思不许猜
// rows 是拍照时每行的把握（见 ocr.js），打字粘贴没有，也能校对
const hz = t => t.replace(/[^\u4e00-\u9fff]/g, ''), core = t => { const h = hz(t); return h.length > 1 ? h.replace(/[的地]$/, '') : h; }, SAME = (a, b) => { const S = new Set(hz(b).replace(/[的地得了子]/g, '')); return [...hz(a).replace(/[的地得了子]/g, '')].some(c => S.has(c)); };
const termsOf = z => z.split(/[、；,，;/](?![^（(]*[)）])/).map(x => x.trim()).filter(x => hz(x));
function senses(w, W = {}) { const l = w.toLowerCase(), S = new Set(), add = x => { for (const t of PF.T[x] || []) S.add(core(t)); for (const z of [K[KL[x]]?.[0], D?.[x]?.[0], W[x] && !W[x].imp ? W[x].zh : null]) if (z) for (const t of termsOf(z)) { S.add(core(t.replace(/[（(][^)）]*[)）]/g, ''))); S.add(core(t)); } }; add(l); const b = base(l, W); if (b) add(b.toLowerCase()); S.delete(''); return S; }
const like = (z, S) => { const A = termsOf(z).flatMap(t => [core(t), core(t.replace(/[（(][^)）]*[)）]/g, ''))]).filter(Boolean); return A.some(t => S.has(t)) ? 2 : SAME(z, [...S].join('')) ? 1 : 0; };
const kin = (z, S) => termsOf(z).some(t => (PF.R.get(core(t)) || []).some(w => (PF.T[w] || []).some(x => S.has(core(x))))); // 爸爸 → dad → 父亲 ← father
export function proof(items, rows = null, W = {}) {
  if (!PF) return items; const RW = new Map((rows || []).map(r => [r.t.trim(), r])), mine = items.filter(o => o.own).length / (items.length || 1);
  for (const o of items) { if (o.proofed) continue; o.proofed = 1; const row = RW.get(o.ln); o.im = row?.im; const was = { w: o.w, zh: o.zh }, sus = row ? row.D : null; o.sug = [];
    if (!o.own) { if (row && o.zh && mine > .6 && o.src !== 'dict') o.why = '课本上的中文没认出来，这是词库的'; continue; }
    // 英文：词库里没有的，找只差一点、中文又对得上的词
    const l = o.w.toLowerCase(), one = !/[ -]/.test(l), near = x => { const A = new Set(fixes(x, 40).map(q => q.toLowerCase())); for (const q of guess(x, sus)) A.add(q); for (const [a, b] of [['rn', 'm'], ['m', 'rn'], ['cl', 'd'], ['d', 'cl'], ['vv', 'w'], ['ii', 'u'], ['li', 'h'], ['nn', 'm'], ['fi', 'h']]) for (let i = x.indexOf(a); i >= 0; i = x.indexOf(a, i + 1)) A.add(x.slice(0, i) + b + x.slice(i + a.length)); return [...A].filter(known); }, score = L => L.map(q => [q, like(o.zh, senses(q, W))]).filter(q => q[1]).sort((a, b) => b[1] - a[1]); let S = senses(o.w, W);
    const half = q => { for (let i = 3; i < q.length - 2; i++) if (known(q.slice(0, i)) && known(q.slice(i)) && PF.T[q.slice(0, i)]?.length && PF.T[q.slice(i)]?.length) return true; }, known1 = q => known(q) || q.length > 7 && half(q) || base(q, W) || (W[q] && !W[q].imp) || /^(a|i|o'clock)$/.test(q);
    if (one && !S.size && known(l) && !/^[A-Z]/.test(o.w)) { const A = score(near(l)).filter(q => q[1] === 2); if (A.length) { o.fix = A.slice(0, 3).map(q => right(q[0])); o.why = '英文和中文对不上'; } }
    const loose = one && S.size && !known(l) && like(o.zh, S) < 2 && !(W[l] && !W[l].imp) && score(near(l)).some(q => q[1] === 2);
    if (loose || !S.size && one && !known1(l)) { const A = score(near(l)), top = A.filter(q => q[1] === 2); if (top.length === 1 || top.length > 1 && !known1(l) && core(o.zh) && top.filter(q => KL[q[0]]).length === 1) { const q = top.length === 1 ? top[0][0] : top.find(q => KL[q[0]])[0]; swap(o, q, W); S = senses(o.w, W); } else if (A.length) { o.fix = A.slice(0, 3).map(q => right(q[0])); o.why = '词库里没有这个词'; } else if (!/^[A-Z]/.test(o.w) || o.fix?.length && row) o.why = '词库里没有，看看有没有拼错'; else o.fix = []; }
    else if (!S.size && !one) { const T = o.w.split(/([ -])/), bad = T.map((t, i) => /[a-z]/i.test(t) && !known1(t.toLowerCase()) && !/^[A-Z]/.test(t) ? i : -1).filter(i => i >= 0); if (bad.length) { const i = bad[0], C = near(T[i].toLowerCase()).map(q => T.map((t, j) => j === i ? right(q) : t).join('')), hit = C.filter(q => KL[q.toLowerCase()]); if (hit.length === 1 && bad.length === 1 && like(o.zh, senses(hit[0], W))) { swap(o, hit[0], W); S = senses(o.w, W); } else { o.fix = (hit.length ? hit : C).slice(0, 3); o.why = `“${T[i]}”词库里没有，看看有没有拼错`; } } }
    // 中文：先清掉明显是多认出来的，再一个一个意思核对
    let z = o.zh.replace(/([\u3400-\u9fff])\s*[.．·]{1,2}\s*(?=[\u3400-\u9fff])/g, '$1……').replace(/([\u3400-\u9fff])\s*(?:[.．·…]\s*){3,}(?=[\u3400-\u9fff])/g, '$1……'); const all = [...S].join('');
    const peel = (re, k) => { const m = z.match(re); if (!m) return; const rest = z.replace(re, k).trim(); if (hz(rest) && (!S.size || like(rest, S) >= like(z, S)) && (PF.L.has(core(termsOf(rest)[0])) || S.has(core(termsOf(rest)[0])))) z = rest; };
    peel(/^[0-9A-Za-z.'’|!]{1,2}\s*(?=[\u3400-\u9fff（(])(?![年月日点个岁号次天千百万十第分秒小度层]|小时|星期)/, ''); peel(/(?<=[\u3400-\u9fff）)])\s*[0-9A-Za-z|!']{1,2}$/, ''); if (!S.has(hz(z)[0]) && S.size) peel(/^[\u3400-\u9fff]\s+(?=[\u3400-\u9fff]{2})/, '');
    z = z.replace(/[（(]([\u3400-\u9fff]{2,4})[)）]/g, (m, a) => { const q = MARK.find(x => x.length === a.length && [...x].filter((c, i) => c !== a[i]).length === 1); return !MARK.includes(a) && q ? m.replace(a, q) : m; });
    if (/[#＃□]/.test(z) || row && /\?(?=[\u3400-\u9fff])/.test(z)) o.why = '有个字没认出来'; const T = termsOf(z); for (const t of T) { const n = core(t), n2 = core(t.replace(/[（(][^)）]*[)）]/g, '')), okS = S.has(n) || S.has(n2), okL = PF.L.has(n) || PF.L.has(n2) || PF.L.has(hz(t)); if (okS) continue; const C = [...t], strong = new Set(), weak = new Set(); let dim = null;
      C.forEach((c, i) => { if (!hz(c)) return; const d = sus && dig(sus, C, i), alt = new Set(); if (d) { for (const [a, p] of d.o) if (hz(a) && p > .04) alt.add(a); if (d.p < .5) dim ??= c; } const seen = alt.size; for (const a of PF.S[c] || '') alt.add(a); let k = 0; for (const a of alt) { k++; const q = [...C]; q[i] = a; const x = q.join(''), m = core(x), m2 = core(x.replace(/[（(][^)）]*[)）]/g, '')); if (S.has(m) || S.has(m2)) { strong.add(x); if (d && d.p < .75 && k <= seen) strong.sure = 1; } else if (!okL && hz(t).length > 1 && (PF.L.has(m) || PF.L.has(m2)) && (k <= seen || SAME(x, all) && !all.includes(c))) weak.add(x); } });
      if (!okL && hz(t).length > 1) for (const m of S) if (m.length === n.length + 1 && m.length > 2 && [...m].some((_, i) => m.slice(0, i) + m.slice(i + 1) === n)) weak.add(m); // 漏了一个字
      if (!okL && !strong.size && hz(t).length > 1) for (const m of S) if (m.length === n.length && m.length > 1) { const D = [...m].map((x, i) => x === n[i] ? -1 : i).filter(i => i >= 0); if (D.length !== 1) continue; const x = t.replace(n[D[0]], m[D[0]]); PF.C.has(n[D[0]]) ? weak.add(x) : strong.add(x); } // 只差一个字：不是常用字的，直接改；是常用字的，请用户看
      if (strong.size === 1 && (!okL || strong.sure)) { const [x] = strong; z = z.replace(t, x); } else if (strong.size) { o.sug.push(...[...strong].slice(0, 2).map(x => [t, x])); o.why ??= '中文可能认错了'; } else if (weak.size) { o.sug.push(...[...weak].slice(0, 2).map(x => [t, x])); o.why ??= '中文可能认错了'; } else if (dim) o.why ??= `“${dim}”字看不太清`; else if (!okL && (sus || T.length === 1) && (dim = odd(t, sus))) o.why ??= `“${dim}”字可能认错了`; else if (n.length === 1 && S.size && T.length === 1) { const m = [...S].filter(x => x.length === 2 && x.includes(n)); if (m.length && !PF.T[l]?.includes(n)) { o.sug.push(...m.slice(0, 2).map(x => [t, x])); o.why ??= '中文可能漏了字'; } } }
    if (S.size && one && !like(z, S) && !kin(z, S)) { const name = /^[A-Z][a-z]/.test(o.w) && !/^[A-Z]/.test(right(o.w.toLowerCase())); const A = score(near(l)).filter(q => q[1] === 2); if (A.length) o.fix = A.slice(0, 3).map(q => right(q[0])); else if (o.src) o.fix = []; if (!o.sug.length && (!name || A.length)) o.why ??= A.length ? '英文和中文对不上' : '和词库里的意思不一样'; }
    o.zh = z; const c = []; if (o.w !== was.w) c.push([was.w, o.w]); if (o.zh !== was.zh && o.zh.replace(/…+/g, '') !== was.zh.replace(/[.．·…]{3,}/g, '')) c.push([was.zh, o.zh]); if (c.length) { o.chg = c; o.was = was; } }
  return items;
}
const MARK = '名词 动词 形容词 副词 介词 代词 连词 数词 量词 冠词 感叹词 口语 复数 单数 英式 美式 过去式'.split(' ');
const right = q => KL[q] || D?.[q]?.[1] || q;
const swap = (o, q, W) => { const [n] = fill([{ w: right(q), zh: o.zh }], W, {}); Object.assign(o, { w: n.w, k: n.k, base: n.base, s: o.sOwn ? o.s : n.s, fix: [], join: false }); };
// 和前后的字都搭不上的字
function odd(t, D) { const c = [...hz(t.replace(/[（(][^)）]*[)）]/g, ''))]; if (c.length < 2) return null; const ok = i => PF.G.has(c[i] + c[i + 1]), fn = x => /[的地得了在使把被人者着一二两三四五六七八九十个]/.test(x || ''); for (let i = 0; i < c.length; i++) { if (fn(c[i])) continue; if (D && (dig(D, c, i)?.p ?? 1) > .9 || c.length > 3 && (!i || i === c.length - 1)) continue; const a = i > 0 && !fn(c[i - 1]), b = i < c.length - 1 && !fn(c[i + 1]); if ((a || b) && !(a && ok(i - 1)) && !(b && ok(i))) return c[i]; } return null; }
// 这个字在照片里认得有多准：左右邻居也对得上才算
function dig(D, C, i) { let best = null, bs = 0; for (let j = 0; j < D.length; j++) { if (D[j].c !== C[i]) continue; const s = 1 + (D[j - 1]?.c === C[i - 1]) + (D[j + 1]?.c === C[i + 1]); if (s > bs) { bs = s; best = D[j]; } } return bs > 1 || C.length === 1 ? best : null; }
// 照片里这个英文词的别的认法（字母认得不准的地方换成候选）
function guess(x, D) { if (!D) return []; const s = D.map(d => (d.c || ' ').toLowerCase()).join(''), at = s.indexOf(x); if (at < 0) return []; const A = []; for (let i = 0; i < x.length; i++) for (const [c, p] of D[at + i]?.o || []) if (p > .04 && /[a-z]/i.test(c)) A.push(x.slice(0, i) + c.toLowerCase() + x.slice(i + 1)); return A; }
// 例句没有把握时，用两句对任何词都成立的真话，不编
export const plainS = (w, n = 0) => { const T = w.split(' ').length; if (T > 3) return [w[0].toUpperCase() + w.slice(1) + (/^(what|how|who|where|when|why|which|do|does|did|is|are|can|could|will|would|may|shall) /i.test(w) ? '?' : '.'), '']; return T > 1 || n % 2 ? [`What does “${w}” mean?`, `“${w}”是什么意思？`] : [`How do you spell “${w}”?`, `“${w}”怎么拼？`]; }; // 四个词以上的本身就是一句，直接读它
export const alts = w => { const l = w.toLowerCase(), A = [...(H[w] || H[l] || [])]; if (!/s$/.test(l) && !l.includes(' ')) A.push(l + 's'); return [...new Set(A)]; };
export const shardOf = w => V[w] ?? null;

// —— 存进存档。S.un 单元 [{ id, n 名字, t }]，S.imp 词 [{ w, zh, s, k, u:[单元] }]，S.cu 现在主要学的单元 ——
export function addUnit(S, name, items) {
  S.un ??= []; S.imp ??= []; const id = (S.un.reduce((a, u) => Math.max(a, u.id), 0)) + 1; let fresh = 0, same = 0; const L = items.filter(o => !o.off && o.w && o.zh); if (!L.length) return null;
  S.un.push({ id, n: String(name || '').trim().slice(0, 14) || `第 ${id} 单元`, t: Date.now() }); for (const o of L) put(S, o, id) ? fresh++ : same++; S.cu = id; return { id, fresh, same };
}
function put(S, o, id) { const p = S.imp.find(x => x.w.toLowerCase() === o.w.toLowerCase()); if (p) { if (!p.u.includes(id)) p.u.push(id); if (o.own && p.zh !== o.zh) { const A = termsOf(p.zh), B = PF ? termsOf(o.zh).filter(t => !A.some(a => core(a) === core(t))) : A.includes(o.zh) ? [] : [o.zh]; if (B.length && p.zh.length + B.join('、').length < 24) p.zh += '；' + B.join('、'); }/* 旧意思留着，新的意思补在后面 */ if (o.sOwn && !p.s) p.s = o.s; return false; } S.imp.push({ w: o.w, zh: o.zh, ...(o.s ? { s: o.s } : {}), k: o.k || 'x', u: [id], ...(o.own ? { own: 1 } : {}) }); return true; }
export const more = (S, id, items) => { let fresh = 0, same = 0; for (const o of items) if (!o.off && o.w && o.zh) put(S, o, id) ? fresh++ : same++; return { fresh, same }; };
export function dropUnit(S, id) { S.un = (S.un || []).filter(u => u.id !== id); for (const o of S.imp || []) o.u = o.u.filter(x => x !== id); S.imp = (S.imp || []).filter(o => o.u.length); if (S.cu === id) S.cu = S.un.at(-1)?.id ?? null; } // 学过的词和进度都留着
export const inUnit = (S, id) => (S.imp || []).filter(o => id == null || o.u.includes(id));
export const prog = (S, id) => { const L = inUnit(S, id), n = L.filter(o => S.w?.[o.w]).length; return { n, all: L.length }; };
// 拍照认出来的英文常常丢了空格：getup、Iamhappy。能完整拆成常用词才拆
let JP = null; export function unjoin(t) {
  JP ??= Object.fromEntries(Object.values(KL).filter(w => w.includes(' ')).map(w => [w.toLowerCase().replace(/ /g, ''), w]));
  return t.replace(/[A-Za-z']{4,}/g, m => { const l = m.toLowerCase(); if (KL[l]) return m; if (JP[l]) return JP[l]; if (known(l) || base(l)) return m; const B = [[]]; for (let i = 1; i <= l.length; i++) for (let j = Math.max(0, i - 12); j < i; j++) { if (!B[j]) continue; const w = l.slice(j, i); if (!(w.length < 3 ? /^(i|a|am|is|in|on|at|to|my|we|he|it|do|go|up|of|me|be|by|so|no|us|or|an|if)$/.test(w) : KL[w] || D?.[w]?.[2])) continue; const n = [...B[j], m.slice(j, i)]; if (!B[i] || n.length < B[i].length) B[i] = n; } const r = B[l.length]; return r && r.length <= Math.max(2, l.length / 3) ? r.join(' ') : m; });
}
