// 导入单词：把粘贴或拍照得到的文字整理成单词表，补中文、例句，查重
import { grab } from './get.js';
import { K, V, H } from './vocab.js';
let D = null, IR = null; export async function openDict() { if (!D) ({ D, IR } = await grab('dict')); return D; }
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
const known = w => !!(KL[w] || D?.[w]);
export function base(l, W = {}) { // 复数、过去式、现在分词找回原形
  if (IR?.[l]) return IR[l]; if (l.includes(' ')) return null; const T = []; let m;
  if (m = l.match(/^(.+)ies$/)) T.push(m[1] + 'y'); if (m = l.match(/^(.+)ied$/)) T.push(m[1] + 'y'); if (m = l.match(/^(.+)ves$/)) T.push(m[1] + 'f', m[1] + 'fe'); if (m = l.match(/^(.+)es$/)) T.push(m[1], m[1] + 'e'); if (m = l.match(/^(.+[^s])s$/)) T.push(m[1]); for (const e of ['ed', 'ing', 'er', 'est']) if (m = l.match(new RegExp(`^(.+)${e}$`))) { T.push(m[1] + 'e', m[1]); if (/(.)\1$/.test(m[1])) T.push(m[1].slice(0, -1)); if (/i$/.test(m[1])) T.push(m[1].slice(0, -1) + 'y'); }
  const ok = t => t.length > 1 && (known(t) || (W[t] && !W[t].imp)), adj = t => K[KL[t]]?.[3] === 'a' || /^(big|small|hot|cold|sweet|fast|happy|sad|busy|late|early|loud|dark)$/.test(t);
  return T.find(t => ok(t) && (!/(er|est)$/.test(l) || adj(t))) || null; // teacher 不是 teach，只认形容词的比较级
}
// 拼错了：找只差一个字母、或两个字母换了位置的词
export function fixes(x) { const l = x.toLowerCase(); if (!D || l.length < 3 || l.length > 14 || /[^a-z]/.test(l)) return []; const S = new Set(), A = 'abcdefghijklmnopqrstuvwxyz'; for (let i = 0; i <= l.length; i++) { const a = l.slice(0, i), b = l.slice(i); if (b) S.add(a + b.slice(1)); if (b.length > 1) S.add(a + b[1] + b[0] + b.slice(2)); for (const c of A) { if (b) S.add(a + c + b.slice(1)); S.add(a + c + b); } } S.delete(l); const r = w => KL[w] ? 0 : D[w][2] ? 1 : 2; return [...S].filter(known).sort((a, b) => r(a) - r(b)).slice(0, 3).map(w => KL[w] || D[w][1]); }
const bare = z => z.replace(/[^\u3400-\u9fff]/g, ''), nice = z => z.replace(/([\u3400-\u9fff])\s*[:：]\s*(?=[\u3400-\u9fff])/g, '$1；').replace(/^[\s,，;；:：.。、=&\-—–·|/)）]+|[\s,，;；:：.。、=&\-—–·|/(（]+$/g, '').replace(/\s*[;；]\s*/g, '；').replace(/\s*[,，]\s*/g, '、').replace(/\s+/g, ' ').trim().slice(0, 24);
const clean = s => s.replace(/[’‘`´]/g, "'").replace(/[“”]/g, '"').replace(/[\u00a0\u3000\t]/g, m => m === '\t' ? '\t' : ' ')
  .replace(/\/[^/\u3400-\u9fff\n]{1,40}\//g, m => /[ˈˌəɪʊɛæɑɔʌθðʃʒŋː'ɒɜ:]/.test(m) ? ' ' : m).replace(/[\[【][^\]】\u3400-\u9fff\n]{1,40}[\]】]/g, ' ').replace(/\bp+\.?\s?\d+(-\d+)?\b/gi, ' ').replace(/\(\d+\)|（\d+）/g, ' ');
const FN = /^(to|up|the|of|on|in|at|for|after|a|an|off|out|with|by|my|your|and|be|down|away|from|about|as|over|into|not|do|does|have|has|go|get|how|what|next|no)$/;
const enTidy = e => /[^A-Za-z'’.\-!?() ]/.test(e.trim()) ? '' : e.replace(/[()]/g, ' ').replace(/^[^A-Za-z]+|[^A-Za-z.'!?]+$/g, '').replace(/[.!?]+$/g, m => /[A-Za-z]\.[A-Za-z]\.$/.test(e) ? m : '').replace(/\s+/g, ' ').trim();
const isSent = e => /^[A-Z][a-z']* .*[?.!]"?$/.test(e.trim()) || /[.?!]"?$/.test(e.trim()) && e.trim().split(/\s+/).length >= 3 || e.trim().split(/\s+/).length > 6;
// 主入口。返回 { items:[{ w, zh, s }], sents:[[英,中]], cut 超出数量 }，zh 空着的再由 fill 去补
export function parse(text) {
  const R = [], S = []; let last = null, wantZh = []; const add = (w, zh = '') => { w = enTidy(w); if (!w || w.length > 40 || (w.length < 2 && !/^[aIi]$/.test(w))) return null; const o = { w, zh: nice(zh) }; R.push(o); return o; };
  for (let ln of clean(String(text)).split(/\r?\n/)) {
    ln = ln.replace(/^\s*[(（]?\d{1,3}\s*[.、)）:：]\s*/, '').replace(/^[\s*•●·▪☆★\-—–]+/, '').trim(); if (!ln) { continue; }
    if (/^(unit|module|lesson|starter|words? and|vocabulary|part [a-e]\b|page)\b/i.test(ln) && (/\d/.test(ln) || /words|vocab/i.test(ln))) { wantZh = []; continue; } // 单元标题
    ln = ln.replace(POS, (m, a, b, i) => ZH.test(ln.slice(0, i)) ? '；' : a + ' ').replace(/；\s*[&/]\s*(?=；)/g, '').replace(/[(（]\s*[)）]/g, ' ').trim(); const hz = ZH.test(ln), he = /[A-Za-z]/.test(ln);
    if (!he) { if (!hz) continue; if (S.length && !S[S.length - 1][1] && S[S.length - 1].at === R.length) { S[S.length - 1][1] = ln; continue; } const z = ln.split(/\s{2,}|\t/).filter(x => ZH.test(x)); for (const q of z.length > 1 ? z : [ln]) { const t = wantZh.shift(); if (t && !t.zh) t.zh = nice(q); } continue; } // 上面一行英文、这一行中文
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
  }
  // 重复的合并；例句放给它包含的那个词
  const by = new Map(); for (const o of R) { const k = o.w.toLowerCase(), p = by.get(k); if (p) { if (!p.zh) p.zh = o.zh; } else by.set(k, o); } let items = [...by.values()]; const cut = Math.max(0, items.length - MAX); items = items.slice(0, MAX);
  for (const [en, zh] of S) { if (!zh || en.length > 90) continue; const t = ' ' + en.toLowerCase().replace(/[^a-z' -]/g, ' ').replace(/\s+/g, ' ') + ' ', o = items.filter(o => !o.s && (t.includes(' ' + o.w.toLowerCase() + ' ') || t.trim().split(' ').some(x => /(s|ed|ing|ied)$/.test(x) && base(x, { [o.w.toLowerCase()]: {} }) === o.w.toLowerCase()))).sort((a, b) => b.w.length - a.w.length)[0]; if (o) o.s = [en, zh]; else if (en.split(/\s+/).length <= 5 && items.length < MAX && !items.some(o => o.w === enTidy(en))) items.push({ w: enTidy(en), zh: nice(zh.replace(/[。！？!?.]+$/, '')), s: [en, zh] }); }
  return { items, left: S.filter(([en]) => !items.some(o => o.s?.[0] === en)).length, cut };
}
const nice2 = z => z.replace(/^[\s,，;；:：.。、|\-—]+/, '').trim().slice(0, 60);
// 补全：自己写的中文优先；没有就用词库；再没有就留空让用户写，不猜
export function fill(items, W, SENT) {
  return items.map(o => { const r = look(o.w, W, SENT), own = !!o.zh; const w = r.src && !r.base ? r.w : o.w; return { w, zh: o.zh && r.zh && bare(o.zh) === bare(r.zh) ? r.zh : o.zh || r.zh, own, src: own ? 'own' : r.src, k: r.k, base: r.base, s: o.s || (r.s && !r.base ? r.s : null), sOwn: !!o.s, join: o.join && !r.src, fix: r.src || w.includes(' ') ? [] : fixes(w), off: false }; });
}
// 例句没有把握时，用两句对任何词都成立的真话，不编
export const plainS = (w, n = 0) => { const T = w.split(' ').length; if (T > 3) return [w[0].toUpperCase() + w.slice(1) + (/^(what|how|who|where|when|why|which|do|does|did|is|are|can|could|will|would|may|shall) /i.test(w) ? '?' : '.'), '']; return T > 1 || n % 2 ? [`What does “${w}” mean?`, `“${w}”是什么意思？`] : [`How do you spell “${w}”?`, `“${w}”怎么拼？`]; }; // 四个词以上的本身就是一句，直接读它
export const alts = w => { const l = w.toLowerCase(), A = [...(H[w] || H[l] || [])]; if (!/s$/.test(l) && !l.includes(' ')) A.push(l + 's'); return [...new Set(A)]; };
export const shardOf = w => V[w] ?? null;

// —— 存进存档。S.un 单元 [{ id, n 名字, t }]，S.imp 词 [{ w, zh, s, k, u:[单元] }]，S.cu 现在主要学的单元 ——
export function addUnit(S, name, items) {
  S.un ??= []; S.imp ??= []; const id = (S.un.reduce((a, u) => Math.max(a, u.id), 0)) + 1; let fresh = 0, same = 0; const L = items.filter(o => !o.off && o.w && o.zh); if (!L.length) return null;
  S.un.push({ id, n: String(name || '').trim().slice(0, 14) || `第 ${id} 单元`, t: Date.now() }); for (const o of L) put(S, o, id) ? fresh++ : same++; S.cu = id; return { id, fresh, same };
}
function put(S, o, id) { const p = S.imp.find(x => x.w.toLowerCase() === o.w.toLowerCase()); if (p) { if (!p.u.includes(id)) p.u.push(id); if (o.own) p.zh = o.zh; if (o.sOwn) p.s = o.s; return false; } S.imp.push({ w: o.w, zh: o.zh, ...(o.s ? { s: o.s } : {}), k: o.k || 'x', u: [id], ...(o.own ? { own: 1 } : {}) }); return true; }
export const more = (S, id, items) => { let fresh = 0, same = 0; for (const o of items) if (!o.off && o.w && o.zh) put(S, o, id) ? fresh++ : same++; return { fresh, same }; };
export function dropUnit(S, id) { S.un = (S.un || []).filter(u => u.id !== id); for (const o of S.imp || []) o.u = o.u.filter(x => x !== id); S.imp = (S.imp || []).filter(o => o.u.length); if (S.cu === id) S.cu = S.un.at(-1)?.id ?? null; } // 学过的词和进度都留着
export const inUnit = (S, id) => (S.imp || []).filter(o => id == null || o.u.includes(id));
export const prog = (S, id) => { const L = inUnit(S, id), n = L.filter(o => S.w?.[o.w]).length; return { n, all: L.length }; };
// 拍照认出来的英文常常丢了空格：getup、Iamhappy。能完整拆成常用词才拆
let JP = null; export function unjoin(t) {
  JP ??= Object.fromEntries(Object.values(KL).filter(w => w.includes(' ')).map(w => [w.toLowerCase().replace(/ /g, ''), w]));
  return t.replace(/[A-Za-z']{4,}/g, m => { const l = m.toLowerCase(); if (KL[l]) return m; if (JP[l]) return JP[l]; if (known(l) || base(l)) return m; const B = [[]]; for (let i = 1; i <= l.length; i++) for (let j = Math.max(0, i - 12); j < i; j++) { if (!B[j]) continue; const w = l.slice(j, i); if (!(w.length < 3 ? /^(i|a|am|is|in|on|at|to|my|we|he|it|do|go|up|of|me|be|by|so|no|us|or|an|if)$/.test(w) : KL[w] || D?.[w]?.[2])) continue; const n = [...B[j], m.slice(j, i)]; if (!B[i] || n.length < B[i].length) B[i] = n; } const r = B[l.length]; return r && r.length <= Math.max(2, l.length / 3) ? r.join(' ') : m; });
}
