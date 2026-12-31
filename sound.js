// 发音、音效、听写和录音
import { W } from './data.js';
import { SW, SL, fill } from './spell.js'; import { grab } from './get.js'; import { V } from './vmap.js'; import * as voice from './voice.js'; import { say as saidNum } from './words.js';
let X, clips, out, master, mus, fxg, duckG, cur, BG, FX; const cache = {};
let more = null; export const snd = { music: true, sfx: true, voice: true };
// 开场的台词先下；单词、长句、音乐进游戏后接着下，没下到的先用手机自带的朗读
export async function initSound() { clips = {}; const put = m => { for (const k in m.default) clips[k] ??= m.default[k]; }; put(await grab('audio_ch')); const later = f => f.catch(e => console.warn('声音没下到', e.message)); later(grab('bgm_home', 1).then(b => { HB = b.default; homeLoad(); })); later(grab('bgm', 1).then(b => { BG = b.default; if (X) load(); })); later(fill()); more = Promise.all([later(grab('audio', 1).then(put)), later(grab('audio3', 1).then(put)), later(grab('audio4', 1).then(put)), later(grab('audio5', 1).then(put)), later(grab('audio6', 1).then(put))]).then(() => { more = null; }); }
export function unlock() { if (!X) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; mode('playback'); X = new A(); X.onstatechange = () => { snd.wake?.(); if (!document.hidden && X.state !== 'running' && X.state !== 'closed') setTimeout(() => X.resume?.(), 60); }; const g = () => X.createGain(), all = g(); all.connect(X.destination); out = all; master = g(); master.connect(all); duckG = g(); duckG.connect(all); mus = g(); mus.connect(duckG); fxg = g(); fxg.connect(all); if (BG) load(); homeLoad(); } if (X.state !== 'running') X.resume?.(); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { stop(); cancelListen(); X?.suspend?.(); } else X?.resume?.(); });
// 没有配音的句子记进 miss、声音还没打开就念的记进 hushed，自查时两个都要是空的
export const miss = [], hushed = [];
let cold = true; export const justWoke = () => cold; // 这一下点之前还没有声音
for (const e of ['pointerdown', 'keydown']) addEventListener(e, () => { cold = !awake(); }, true);
for (const e of ['touchend', 'pointerup', 'click', 'keydown']) addEventListener(e, () => { if (!awake()) unlock(); }, true); // 手机要等第一次点屏幕才许出声：点哪里都算
// 新怪物的声音当场合成；配音另外一包，到了再加进来
export const synth = f => { if (X && X.state === 'running' && snd.sfx && !ear) f(X, fxg); }, addClips = m => { for (const k in m) clips[k] ??= m[k]; };
export const awake = () => !!X && X.state === 'running';
// 点一下之后等声音真正准备好：音频打开、音效解好、这几句台词也先解好
export async function warm(L = [], max = 9000) { unlock(); const t = performance.now(); try { await Promise.race([X?.resume?.(), wait(1500)]); } catch {} while (performance.now() - t < max && X && BG && !FX) await wait(80); for (const [v, s] of L) { const k = (V?.[v] || V?.t) + '|' + s; if (X && clips?.[k]) await buf(k, clips[k]); } return awake(); }
export function stop() { try { cur?.stop(); } catch {} cur = null; }
// 读单词时音乐让路；听你读的时候音乐和音效全部停住，免得话筒录进去
let ear = false, dk = 0; function duck() { if (!X) return; const n = X.currentTime, v = ear ? .06 : dk ? .62 : 1; for (const g of [duckG, fxg]) { g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); } duckG.gain.setTargetAtTime(v, n, ear ? .12 : dk ? .22 : .45); fxg.gain.setTargetAtTime(ear ? .06 : 1, n, .12); }
// 压低只压一层；万一声音卡住没结束，最多 9 秒也会自己恢复
const under = p => { let on = 1; dk++; duck(); const e = () => { if (!on) return; on = 0; clearTimeout(t); dk--; duck(); }, t = setTimeout(e, 9000); p.then(e, e); return p; };
// iPhone 用过话筒会停在“打电话”的声音模式，声音变得很小：听的时候才切过去，听完马上切回播放模式
const mode = t => { try { if (navigator.audioSession && navigator.audioSession.type !== t) navigator.audioSession.type = t; } catch {} };
export const level = () => ({ dk, ear, music: duckG?.gain.value, fx: fxg?.gain.value, state: X?.state }), tap = () => { const a = X.createAnalyser(); a.fftSize = 2048; out.connect(a); return a; };
const dec = async b => { const a = atob(b), u = new Uint8Array(a.length); for (let i = 0; i < a.length; i++) u[i] = a.charCodeAt(i); return new Promise((r, j) => { const p = X.decodeAudioData(u.buffer, r, j); p?.catch?.(j); }); };
async function load() { if (load.on) return; load.on = 1; try { FX = await dec(BG.fx.b); for (const k of ['theme', 'amb', 'fight']) { BG[k].buf = await dec(BG[k].b); BG[k].b = ''; mood(want); } } catch (e) { console.error(e); } }
// 背景：主题曲、打怪曲各自循环，用音量慢慢换；环境声按离窗户远近变大变小
// 首页的曲子单独一个文件，先下；进了游戏就把解开的声音放掉，省内存
let HB = null; async function homeLoad() { if (!X || !HB || HB.buf || HB.on || want !== 'home' || !snd.music) return; HB.on = 1; try { HB.buf = await dec(HB.b); mood(want); } catch (e) { console.error(e); } HB.on = 0; }
const homeOff = () => setTimeout(() => { if (want === 'home') return; try { tr.home?.s.stop(); } catch {} delete tr.home; if (HB) HB.buf = null; }, 4000);
let want = null; const tr = {}; function track(k) { const b = k === 'home' ? HB : BG?.[k]; if (!X || !b?.buf) return null; if (!tr[k]) { const s = X.createBufferSource(), g = X.createGain(); s.buffer = b.buf; s.loop = true; s.loopStart = b.a; s.loopEnd = b.a + b.d; g.gain.value = 0; s.connect(g).connect(mus); s.start(0, b.a); tr[k] = { s, g }; } return tr[k]; }
const VOL = { theme: .34, fight: .36, home: .30 }; export function mood(k) { const was = want; want = k; if (k === 'home') homeLoad(); else if (was === 'home') homeOff(); for (const t in VOL) { const on = snd.music && k === t, q = tr[t]; if (on && t === 'fight' && was !== 'fight' && q) { q.s.stop(); delete tr[t]; } const c = on ? track(t) : tr[t]; if (c) c.g.gain.setTargetAtTime(on ? VOL[t] : 0, X.currentTime, on ? .5 : t === 'home' ? .6 : .25); } }
let av = 0; export function ambient(v) { const c = track('amb'); if (!c) return; v = snd.sfx && want && want !== 'home' ? v : 0; if (Math.abs(v - av) > .015) { av = v; c.g.gain.setTargetAtTime(v, X.currentTime, .6); } }
// say('t', 'bread') 老师音；say('tiedan', '...') 居民音
export const say = (v, t, rate = 1) => { snd.heard?.(v, t); return say1(v, t, rate); }, say1 = (v, t, rate) => snd.voice ? under(say0(v, t, rate)) : wait(500);
async function say0(v, t, rate) {
  unlock(); const k = (V?.[v] || V?.t) + '|' + t, c = clips?.[k] ? k : V?.t + '|' + t; if (more && !clips?.[c]) { await Promise.race([more, wait(1500)]); if (clips?.[k]) return say0(v, t, rate); } if (!clips?.[c]) { const b = await voice.clip((V?.[v] || V?.t) + '|' + t) || await voice.clip(t) || (/^[A-Za-z]+!$/.test(t) ? clips?.[V?.t + '|' + t.slice(0, -1).toLowerCase()] || await voice.clip(t.slice(0, -1).toLowerCase()) : null); if (b) { clips[c] = b; return say0(v, t, rate); } if (!voice.mine(t)) miss.push(k); stop(); let on = true; cur = { stop: () => { on = false; voice.quiet(); } }; return voice.tts(t, rate); } if (!X) return wait(700); if (X.state !== 'running') { hushed.push(k); await Promise.race([X.resume?.(), wait(400)]).catch(() => {}); }
  if (!cache[c]) { const a = atob(clips[c]), u = new Uint8Array(a.length); for (let i = 0; i < a.length; i++) u[i] = a.charCodeAt(i); cache[c] = await new Promise((r, j) => { const p = X.decodeAudioData(u.buffer, r, j); p?.catch?.(j); }).catch(() => null); } const b = cache[c]; if (!b) return wait(700);
  stop(); const b1 = rate === 1 ? b : cache[c + rate] ??= stretch(b, rate), s = X.createBufferSource(), g = X.createGain(); s.buffer = b1; g.gain.value = 1.15; s.connect(g).connect(master); s.start(); cur = s; return new Promise(r => { s.onended = r; setTimeout(r, b1.duration * 1000 + 300); });
}
// 慢读：把波形切成小段重叠着拉长，音高不变；和别的声音走同一个总音量
function stretch(b, rate) { const N = 1024, H = N / 2, S = 256, x = b.getChannelData(0), n = Math.ceil(x.length / rate) + N, y = new Float32Array(n), w = new Float32Array(N); for (let i = 0; i < N; i++) w[i] = .5 - .5 * Math.cos(2 * Math.PI * i / N); let p = 0; for (let o = 0; o + N < n; o += H) { const c = Math.round(o * rate); let q = c; if (o) { let best = -1e9; for (let d = -S; d <= S; d += 4) { const a = c + d; if (a < 0 || a + H >= x.length) continue; let e = 0; for (let i = 0; i < H; i += 8) e += x[a + i] * (x[p + H + i] || 0); if (e > best) { best = e; q = a; } } } for (let i = 0; i < N; i++) y[o + i] += (x[q + i] || 0) * w[i]; p = q; } const r = X.createBuffer(1, n, b.sampleRate); r.copyToChannel(y, 0); return r; }
// 拆开读：整词慢速，读到哪块就回调哪块；part 只放其中一块；letter 念字母名
async function buf(k, b64) { if (!cache[k]) { const a = atob(b64), u = new Uint8Array(a.length); for (let i = 0; i < a.length; i++) u[i] = a.charCodeAt(i); cache[k] = await new Promise((r, j) => { const p = X.decodeAudioData(u.buffer, r, j); p?.catch?.(j); }).catch(() => null); } return cache[k]; }
function play(b, off = 0, len = b.duration) { stop(); const s = X.createBufferSource(), g = X.createGain(), n = X.currentTime + .01; s.buffer = b; g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(1.15, n + .012); g.gain.setValueAtTime(1.15, n + Math.max(.02, len - .02)); g.gain.linearRampToValueAtTime(0, n + len); s.connect(g).connect(master); s.start(n, off, len + .02); cur = s; return new Promise(r => { s.onended = r; setTimeout(r, len * 1000 + 300); }); }
export const parts = (w, on) => under(parts0(w, on)), part = (w, i) => under(part0(w, i));
async function parts0(w, on) { unlock(); const d = SW[w], b = X && d && await buf('s|' + w, d.a), T = d ? d.t : []; const ts = T.map(([a], i) => setTimeout(() => on?.(i), a * 1000)); if (b) await play(b); else await say0('t', w, .65); ts.forEach(clearTimeout); on?.(-1); }
async function part0(w, i) { unlock(); const d = SW[w], b = X && d && await buf('s|' + w, d.a); if (!b) return say0('t', w, .65); const [a, z] = d.t[i]; return play(b, Math.max(0, a - .015), Math.min(b.duration, z + .03) - Math.max(0, a - .015)); }
export async function letter(c) { unlock(); const b = X && SL[c] && await buf('l|' + c, SL[c]); return b ? play(b) : wait(300); }
export const wait = ms => new Promise(r => setTimeout(r, ms));
// 音效：都在一段声音里，按位置取
// 每个音效再乘一个系数，按响度量过：人声约 -15，提示音 -20 上下，背景乐 -23，脚步和车声更轻（python3 loud.py 检查）
const LV = { yay: 0.36, splash: 0.39, woohoo: 0.47, win: 0.58, boing: 0.42, yell: 0.54, boo: 0.54, lose: 0.59, no: 0.55, whee: 0.41, horn: 0.54, coin: 0.62, ok: 0.69, door: 0.60, drip: 0.58, hit: 0.71, pop: 0.70, oar: 0.58, wind: 0.42, wet: 0.60, crack: 0.74, squeak: 0.56, jump: 0.66, throw: 0.85, let: 0.82, bark: .5, whine: .6, thud: .7, shh: .45, magic: .6, zip: .45, bub: .7, meow: .42, woof: .45, purr: .6, sniff: .5, chop: .5, roll: .5, stomp: .5, king: .62, cape: .6, suck: .6 };
// 水声、风声这类“沙”的声音，突然响起来会像放炮：慢慢起，再滤掉尖的部分
const SOFT = { oar: .11, wet: .035, slide: .1, wind: .2, splash: .02 };
const last = {}; function fx(k, v = 1, rate = 1) { if (!FX || !snd.sfx || ear) return; const p = BG.fx.p[k]; if (!p || X.state !== 'running') return; const n = X.currentTime; if (n - (last[k] || -1) < .04) return; last[k] = n; const s = X.createBufferSource(), g = X.createGain(); s.buffer = FX; s.playbackRate.value = rate; const b = k.replace(/\d+$/, ''), A = SOFT[b]; g.gain.value = v * (LV[k] ?? LV[b] ?? 1); if (A) { g.gain.setValueAtTime(0, n); g.gain.linearRampToValueAtTime(v * (LV[b] ?? 1), n + A); const q = X.createBiquadFilter(); q.type = 'lowpass'; q.frequency.value = 1500 + Math.random() * 500; s.connect(q).connect(g).connect(fxg); } else s.connect(g).connect(fxg); s.start(n, p[0] - .004, p[1] + .05); }
const any = (k, n, v, j = .06) => fx(k + (Math.random() * n | 0), v, 1 - j + Math.random() * 2 * j);
export const sfx = { step: k => k === 'water' ? any('wet', 3, .9) : k === 'cloth' ? any('cloth', 2, .9) : k === 'plate' ? any('step', 4, .6, .04) || fx('tap', .25, 1.5) : any('step', 4, .8), letter: i => fx('let' + Math.min(9, i)), water: () => any('wet', 3), throw_: () => fx('throw'), drip: v => fx('drip', v), boing: q => fx('boing', 1, q || 1), oar: v => fx('oar', v || 1, .9 + Math.random() * .25) };
for (const k of ['tap', 'pop', 'ok', 'no', 'coin', 'win', 'lose', 'door', 'boo', 'hit', 'jump', 'land', 'whee', 'splash', 'open', 'horn', 'squeak', 'crack', 'fix', 'bark', 'whine', 'thud', 'shh', 'magic', 'zip', 'bub', 'purr', 'sniff', 'chop', 'roll', 'stomp', 'king', 'cape', 'suck']) sfx[k] = () => fx(k);
// 车声：一段连着的柔和滚动声，跟着速度慢慢变大变小、变亮变闷，停下就淡出。每辆车各有一种
const RL = { match: { f: 420, q: .5, w: 5.5, a: .22, g: 1 }, skate: { f: 620, q: .7, w: 9, a: .16, g: .8 }, car: { f: 330, q: .4, w: 4.5, a: .18, g: 1.05 }, soap: { f: 760, q: .6, w: 1.4, a: .3, g: .62 }, plane: { f: 520, q: .5, w: .5, a: .35, g: .75 }, wet: { f: 640, q: .8, w: 1.1, a: .45, g: .8 } }; export const ROLLS = Object.keys(RL);
export function roller(X, out, k) { const c = RL[k], n = X.sampleRate * 4, b = X.createBuffer(1, n, X.sampleRate), d = b.getChannelData(0), m = X.sampleRate * .3 | 0; let y = 0; const N = new Float32Array(n + m); for (let i = 0; i < n + m; i++) { y = y * .97 + (Math.random() * 2 - 1) * .24; N[i] = y; } for (let i = 0; i < n; i++) { const t = i < m ? i / m : 1; d[i] = N[i] * Math.sqrt(t) + (t < 1 ? N[n + i] * Math.sqrt(1 - t) : 0); }
  const s = X.createBufferSource(), lp = X.createBiquadFilter(), hp = X.createBiquadFilter(), am = X.createGain(), g = X.createGain(), o = X.createOscillator(), og = X.createGain(); s.buffer = b; s.loop = true; lp.type = 'lowpass'; lp.Q.value = c.q; hp.type = 'highpass'; hp.frequency.value = 110; g.gain.value = 0; og.gain.value = c.a; o.connect(og).connect(am.gain); s.connect(lp).connect(hp).connect(am).connect(g).connect(out); s.start(); o.start();
  return { set(v) { const t = X.currentTime; g.gain.setTargetAtTime(v > .02 ? c.g * .038 * (.35 + .65 * v) : 0, t, v > .02 ? .18 : .22); lp.frequency.setTargetAtTime(c.f * (.6 + .7 * v), t, .2); o.frequency.setTargetAtTime(c.w * (.3 + .7 * v), t, .2); } }; }
const RS = {}; export function roll(k, v = 0) { if (!X || X.state !== 'running') return; if (!snd.sfx) k = null; if (k && v > .02 && !RS[k]) RS[k] = { r: roller(X, fxg, k), v: 0 }; for (const q in RS) { const n = q === k ? Math.round(v * 20) / 20 : 0, o = RS[q]; if (o.v !== n) { o.v = n; o.r.set(n); } } }
for (const k of ['slide', 'wind']) sfx[k] = v => fx(k, v ?? 1, .9 + Math.random() * .2);
sfx.meow = () => fx('meow', 1, .92 + Math.random() * .16); sfx.woof = () => fx('woof', 1, .95 + Math.random() * .12); sfx.yell = () => { fx('whee', .35); fx('yell', 1); setTimeout(() => fx('woohoo', 1), 1500); }; sfx.yay = () => fx('yay', 1); // 开心的叫声，自己合成的
// —— 开口 ——
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
export const mic = { mode: SR ? 'sr' : navigator.mediaDevices?.getUserMedia ? 'rec' : 'self', last: null };
// 听写常把 I am 写成 I'm、three 写成 3，先统一再比
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
export const norm = s => s.toLowerCase().replace(/[’‘]/g, "'").replace(/\b\d{1,3}\b/g, d => saidNum(+d)).replace(/\bcannot\b/g, 'can not').replace(/\bcan't\b/g, 'can not').replace(/\blet's\b/g, 'lets').replace(/n't\b/g, ' not').replace(/\bi'm\b/g, 'i am').replace(/\b(it|that|here|there|where|what|he|she)'s\b/g, '$1 is').replace(/'re\b/g, ' are').replace(/'ll\b/g, ' will').replace(/[^a-z' ]/g, ' ').replace(/\s+/g, ' ').trim();
export function match(target, heards) { // target 小写短语；也可以是函数，自己收下听到的内容
  if (typeof target === 'function') return target(heards);
  const T = norm(target).split(' '), alts = w => [w, ...(W[w]?.alt || []).map(norm)];
  for (const h of heards) { let s = ' ' + norm(h) + ' '; if (norm(target) === 'thank you') { if ([...alts('thank you')].some(a => s.includes(' ' + a + ' '))) return true; continue; } const ok = T.filter(w => alts(w).some(a => s.includes(' ' + a + ' ')) || (w === 'thank' && s.includes('thank')) || (w === 'you' && s.includes('thank'))); if (ok.length === T.length || (T.length > 2 && ok.length >= Math.ceil(T.length * .7) && ok.includes(T.find(w => W[w]) || T[0]))) return true; } return false; }
export let live; export function stopListen() { try { live?.(); } catch {} }
// 平台自带听写：电脑版 Claude 应用和 Chrome 里能用，不用刷新页面；没有就用浏览器自己的听写
let DC = null; window.claude?.use?.('dictation')?.then(d => { DC = d; if (d) mic.off = ''; }).catch(() => {});
function dictate(target, onPart) {
  return new Promise(done => {
    let F = '', P = '', fin = false, t = 0, q = 0; const U = [], txt = () => (F + ' ' + P).trim(), end = o => { if (fin) return; fin = true; clearTimeout(t); clearTimeout(q); live = null; U.forEach(u => u()); DC?.stop().catch(() => {}); done(o); };
    const judge = () => { const h = txt(); end(h ? { st: match(target, [h]) ? 'ok' : 'diff', heard: h } : { st: 'none' }); }, see = () => { const h = txt(); if (!h) return; onPart?.(h); if (match(target, [h])) judge(); else { clearTimeout(q); q = setTimeout(judge, P ? 2200 : 1100); } };
    live = () => { DC.stop().catch(() => {}).then(judge); }; U.push(DC.onPartial(e => { P = e.text; see(); }), DC.onFinal(e => { F += e.text; P = ''; see(); }), DC.onState(e => { if (e.state === 'listening') { clearTimeout(t); t = setTimeout(judge, 8000); } else if (e.state === 'idle' && e.reason === 'viewer_stopped') judge(); }));
    DC.start({ language: 'en' }).catch(e => { const k = e?.code; if (k === 'unavailable' || k === 'invalid_argument') { DC = null; clearTimeout(t); fin = true; U.forEach(u => u()); live = null; listen0(target, onPart).then(done); } else if (k === 'not_granted') end({ st: 'off', why: 'deny' }); else if (k === 'rate_limited' || k === 'upstream_error') end({ st: 'off', why: 'net' }); else end({ st: 'none' }); });
  });
}
// 听你说：同一时间只听一次；面板关了、走开了、切到后台都马上关话筒、恢复音量；最多听 16 秒
let earN = 0, quit = null; export function cancelListen() { quit?.({ st: 'none' }); }
export function listen(target, onPart) { cancelListen(); const n = ++earN; ear = true; mode('play-and-record'); duck(); return new Promise(res => { let on = 1; const end = o => { if (!on) return; on = 0; clearTimeout(t); if (quit === end) quit = null; const l = live; live = null; if (o?.st !== 'ok') try { l?.(); } catch {} if (n === earN) { ear = false; mode('playback'); duck(); X?.resume?.(); } res(o); }, t = setTimeout(() => end({ st: 'none' }), 16000); quit = end; listen0(target, onPart).then(end, () => end({ st: 'none' })); }); }
function listen0(target, onPart) { // -> {st:'ok'|'diff'|'none'|'rec'|'off', heard, url, why}
  stop(); if (DC) return dictate(target, onPart); if (mic.mode === 'sr') return new Promise(done => {
    const r = new SR(); let alive = false, H = [], fin = false, t = 0; const end = o => { if (fin) return; fin = true; clearTimeout(t); live = null; try { r.abort(); } catch {} done(o); };
    const judge = () => end(H.length ? { st: match(target, H) ? 'ok' : 'diff', heard: H.hit || H[0] } : { st: 'none' }), limit = () => setTimeout(() => { try { r.stop(); } catch {} setTimeout(judge, 700); }, 7000); live = () => { try { r.stop(); } catch {} setTimeout(judge, 700); };
    r.onstart = () => { alive = true; clearTimeout(t); t = limit(); }; setTimeout(() => { if (!alive) end({ st: 'off', why: 'app' }); }, 15000); r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    r.onresult = e => { const L = []; for (const q of e.results) for (const a of q) L.push(a.transcript); let j = ''; for (const q of e.results) j += q[0].transcript + ' '; H = [j.trim(), ...L]; H.hit = H.find(h => match(target, [h])); onPart?.(H.hit || H[0]); if (H.hit) setTimeout(judge, 80); else if (e.results[e.results.length - 1].isFinal) judge(); };
    r.onerror = e => { const k = e.error; if (k === 'not-allowed' || k === 'service-not-allowed') { const q = performance.now() - t0 < 400; end({ st: 'off', why: q && self !== top ? 'app' : 'deny' }); } else if (k === 'audio-capture') end({ st: 'off', why: 'none' }); else if (k === 'network') end({ st: 'off', why: 'net' }); else if (k === 'language-not-supported') { mic.mode = 'rec'; end({ st: 'off', why: 'app' }); } else judge(); };
    r.onend = () => setTimeout(judge, 60); const t0 = performance.now(); try { r.start(); } catch { end({ st: 'none' }); }
  });
  if (mic.mode === 'rec') return record().then(url => ({ st: 'rec', url })).catch(e => ({ st: 'off', why: e?.name === 'NotFoundError' ? 'none' : 'app' }));
  return Promise.resolve({ st: 'off', why: 'app' });
}
export async function record(ms = 3200) {
  if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder) throw 0; const s = await navigator.mediaDevices.getUserMedia({ audio: true }), m = new MediaRecorder(s), B = []; m.ondataavailable = e => B.push(e.data);
  return new Promise(r => { const t = setTimeout(() => m.state !== 'inactive' && m.stop(), ms); live = () => m.state !== 'inactive' && m.stop(); m.onstop = () => { clearTimeout(t); live = null; s.getTracks().forEach(q => q.stop()); mic.last && URL.revokeObjectURL(mic.last); r(mic.last = URL.createObjectURL(new Blob(B, { type: m.mimeType }))); }; m.start(); });
}
export const canHear = () => !mic.off && (!!DC || mic.mode === 'sr');
export const playUrl = u => new Promise(r => { const a = new Audio(u); a.onended = a.onerror = r; a.play().catch(r); setTimeout(r, 5000); });
