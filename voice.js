// 课本单词的发音：做好的配音按词分包，用到才下载；没有配音的词和自己写的句子，用手机自带的英文朗读
import { grab } from './get.js';
import { V } from './vocab.js';
import { SW } from './spell.js';
import { PH } from './phon.js';
const C = {}, got = {}; let X = null;
// 存档里导入的词：先给每个词一份“整词跟读”，配音包到了再换成能分块听的
export function plain(w) { mineW.add(w); PH[w] ??= { i: '', c: [[w, '', '', 0]], one: 1 }; }
const pack = n => got[n] ??= grab('v/' + n, 0).then(m => { Object.assign(C, m.c); for (const w in m.p) if (!PH[w] || PH[w].one) PH[w] = m.p[w]; for (const w in m.s) SW[w] ??= m.s[w]; }).catch(() => { delete got[n]; });
export const warm = ws => Promise.all([...new Set(ws.map(w => V[w]).filter(Boolean))].map(pack));
export const npc = v => Promise.all([pack('do'), v && pack('n_' + v)]); // 居民上课说的话，每位一包
const own = {}, mineW = new Set(); export const mine = t => mineW.has(t) || !!own[t] || !!V[t]; export const link = (en, w) => { own[en] = w; }; // 例句和它的词在同一包里
const near = (n, ms = 4000) => Promise.race([pack(n), new Promise(r => setTimeout(r, ms))]);
export async function clip(t) { if (C[t]) return C[t]; const i = t.indexOf('|'), n = i > 0 ? 'n_' + t.slice(0, i) : V[t] || V[own[t]]; if (n) { if (i < 0 || got[n]) await near(n); } else if (got.do) await got.do; return C[t] || null; }
// —— 手机自带的朗读 ——
const Y = window.speechSynthesis; let voices = [], primed = false, told = false; export let onFail = null; export const whenFail = f => { onFail = f; };
const load = () => { try { voices = Y?.getVoices() || []; } catch {} }; load(); try { Y?.addEventListener?.('voiceschanged', load); } catch {}
const best = () => { const L = voices.filter(v => /^en[-_]/i.test(v.lang)); const s = v => (/en[-_]US/i.test(v.lang) ? 4 : /en[-_]GB/i.test(v.lang) ? 2 : 0) + (/samantha|ava|allison|google us|jenny|aria/i.test(v.name) ? 5 : 0) + (/premium|enhanced|natural/i.test(v.name) ? 3 : 0) - (/novelty|bells|boing|bubbles|cellos|zarvox|trinoids|whisper|albert|jester|organ|superstar|wobble|bad news|good news|bahh|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley/i.test(v.name) ? 9 : 0); return L.sort((a, b) => s(b) - s(a))[0]; };
export function prime() { if (primed || !Y) return; primed = true; try { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; Y.speak(u); } catch {} } // iPhone 要在手指点击时先开一次口
export const quiet = () => { try { if (Y?.speaking || Y?.pending) Y.cancel(); } catch {} };
const fail = t => { if (!told) { told = true; onFail?.(t); } };
export function tts(t, rate = 1) {
  if (!Y || !window.SpeechSynthesisUtterance) { fail(t); return new Promise(r => setTimeout(r, 700)); } if (!voices.length) load(); quiet();
  return new Promise(r => { let on = false, end = false; const done = () => { if (end) return; end = true; clearTimeout(a); clearTimeout(b); r(); }, u = new SpeechSynthesisUtterance(t), v = best(); u.lang = v?.lang || 'en-US'; if (v) u.voice = v; u.rate = rate < 1 ? .55 : .9; u.onstart = () => { on = true; }; u.onend = done; u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') fail(t); done(); };
    const a = setTimeout(() => { if (!on) { fail(t); done(); } }, 2500), b = setTimeout(done, 2500 + t.length * 160 / (rate < 1 ? .55 : .9)); try { Y.speak(u); tts.u = u; } catch { fail(t); done(); } });
}
