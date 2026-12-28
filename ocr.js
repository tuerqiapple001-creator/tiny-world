// 拍课本认单词：全在这台手机里做，照片不上传。模型和运行库点了“拍课本”才下载（约 8 MB），用完就关掉，不占内存
import { grab } from './get.js';
import { gunzipSync } from './fflate.js'; import { unjoin } from './words.js';
const un = s => { const a = atob(s), u = new Uint8Array(a.length); for (let i = 0; i < a.length; i++) u[i] = a.charCodeAt(i); return gunzipSync(u); };
// —— 在单独的线程里跑，画面不会卡住 ——
const JOB = `const F=self.fetch;let W0=null,S={};self.fetch=(u,o)=>/ort-wasm/.test(String(u&&u.url||u))?Promise.resolve(new Response(W0,{headers:{'Content-Type':'application/wasm'}})):F(u,o);
self.onmessage=async e=>{const {id,k,d}=e.data;try{let r;if(k==='init'){W0=d.wasm;ort.env.wasm.numThreads=1;ort.env.wasm.simd=true;ort.env.wasm.proxy=false;ort.env.wasm.wasmPaths='https://local.invalid/';ort.env.logLevel='error';for(const n of['det','rec'])S[n]=await ort.InferenceSession.create(d[n],{executionProviders:['wasm'],graphOptimizationLevel:'all'});W0=null;r=1}
else{const s=S[k],o=(await s.run({[s.inputNames[0]]:new ort.Tensor('float32',d.x,d.s)}))[s.outputNames[0]];if(k==='det')r={a:o.data.slice(),s:o.dims};else{const [b,t,c]=o.dims,a=o.data;r=[];for(let i=0;i<b;i++){const q=[];for(let j=0;j<t;j++){let m=0,v=-1;const p=(i*t+j)*c;for(let n=0;n<c;n++)if(a[p+n]>v){v=a[p+n];m=n}q.push([m,v])}r.push(q)}}}self.postMessage({id,r})}catch(x){self.postMessage({id,e:String(x&&x.message||x)})}};`;
let need = null; const parts = say => need ??= (async () => { let n = 0; const L = ['ort', 'wasm', 'det', 'rec'], got = await Promise.all(L.map(k => grab('ocr/' + k).then(m => { say(++n); return m; }))); return Object.fromEntries(L.map((k, i) => [k, got[i]])); })().catch(e => { need = null; throw e; });
async function engine(say) {
  const m = await parts(say), u = URL.createObjectURL(new Blob([un(m.ort.default), '\n', JOB], { type: 'text/javascript' })), w = new Worker(u), wait = {}; let n = 0;
  w.onmessage = e => { const p = wait[e.data.id]; delete wait[e.data.id]; e.data.e ? p[1](new Error(e.data.e)) : p[0](e.data.r); }; w.onerror = e => { for (const k in wait) wait[k][1](new Error(e.message || 'worker')); };
  const call = (k, d, tr = []) => new Promise((r, j) => { wait[++n] = [r, j]; w.postMessage({ id: n, k, d }, tr); }), wasm = un(m.wasm.default), det = un(m.det.default), rec = un(m.rec.default);
  await call('init', { wasm, det, rec }, [wasm.buffer, det.buffer, rec.buffer]); return { call, chars: ['', ...m.rec.chars, ' '], stop: () => { w.terminate(); URL.revokeObjectURL(u); } };
}
// —— 照片 ——
async function photo(file) { const u = URL.createObjectURL(file), im = new Image(); try { im.src = u; await (im.decode ? im.decode() : new Promise((r, j) => { im.onload = r; im.onerror = j; })); return canvas(im, im.naturalWidth, im.naturalHeight, 2200); } finally { URL.revokeObjectURL(u); } }
function canvas(im, w, h, max, turn = 0) { const k = Math.min(1, max / Math.max(w, h)), W = Math.round(w * k), H = Math.round(h * k), c = document.createElement('canvas'), q = turn % 2; c.width = q ? H : W; c.height = q ? W : H; const x = c.getContext('2d', { willReadFrequently: true }); x.imageSmoothingQuality = 'high'; x.translate(c.width / 2, c.height / 2); x.rotate(turn * Math.PI / 2); x.drawImage(im, -W / 2, -H / 2, W, H); return c; }
const drop = c => { c.width = c.height = 0; }; // iPhone 上画布不马上放掉会占满内存
async function boxes(E, c) {
  const k = Math.min(1.6, 1280 / Math.max(c.width, c.height)), w = Math.max(32, Math.round(c.width * k / 32) * 32), h = Math.max(32, Math.round(c.height * k / 32) * 32), t = document.createElement('canvas'); t.width = w; t.height = h; const g = t.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, w, h); const p = g.getImageData(0, 0, w, h).data; drop(t);
  const n = w * h, x = new Float32Array(n * 3); for (let i = 0; i < n; i++) { x[i] = (p[i * 4 + 2] / 255 - .485) / .229; x[n + i] = (p[i * 4 + 1] / 255 - .456) / .224; x[2 * n + i] = (p[i * 4] / 255 - .406) / .225; }
  const { a } = await E.call('det', { x, s: [1, 3, h, w] }, [x.buffer]); return shapes(a, w, h).map(b => ({ x: b.x * c.width / w, y: b.y * c.height / h, w: b.w * c.width / w, h: b.h * c.height / h, a: b.a }));
}
// 概率图 → 一条条文字的位置（可以是斜的）
function shapes(a, w, h) {
  const m = new Uint8Array(w * h), out = [], Q = new Int32Array(w * h); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (a[i] > .3 || (x && a[i - 1] > .3) || (y && a[i - w] > .3) || (x && y && a[i - w - 1] > .3)) m[i] = 1; }
  for (let s = 0; s < w * h; s++) {
    if (m[s] !== 1) continue; let n = 0, q = 0, sum = 0, cnt = 0; Q[n++] = s; m[s] = 2; const L = {}, R = {}; while (q < n) { const i = Q[q++], x = i % w, y = i / w | 0; if (!(L[y] <= x)) L[y] = x; if (!(R[y] >= x)) R[y] = x; if (a[i] > .3) { sum += a[i]; cnt++; } if (x && m[i - 1] === 1) { m[i - 1] = 2; Q[n++] = i - 1; } if (x < w - 1 && m[i + 1] === 1) { m[i + 1] = 2; Q[n++] = i + 1; } if (y && m[i - w] === 1) { m[i - w] = 2; Q[n++] = i - w; } if (y < h - 1 && m[i + w] === 1) { m[i + w] = 2; Q[n++] = i + w; } }
    if (n < 24 || sum / cnt < .5) continue; const P = []; for (const y in L) P.push([L[y], +y], [R[y], +y]); const b = rect(hull(P)); if (!b || Math.min(b.w, b.h) < 3) continue; const d = b.w * b.h * 1.6 / (2 * (b.w + b.h)); b.w += d * 2; b.h += d * 2; out.push(b);
  } return out;
}
function hull(P) { P.sort((a, b) => a[0] - b[0] || a[1] - b[1]); const c = (o, a, b) => (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]), half = L => { const H = []; for (const p of L) { while (H.length > 1 && c(H[H.length - 2], H[H.length - 1], p) <= 0) H.pop(); H.push(p); } H.pop(); return H; }; return [...half(P), ...half([...P].reverse())]; }
function rect(H) { let best = null; for (let i = 0; i < H.length; i++) { const p = H[i], q = H[(i + 1) % H.length], t = Math.atan2(q[1] - p[1], q[0] - p[0]), C = Math.cos(t), S = Math.sin(t); let a = 1e9, b = -1e9, c = 1e9, d = -1e9; for (const [x, y] of H) { const u = x * C + y * S, v = y * C - x * S; a = Math.min(a, u); b = Math.max(b, u); c = Math.min(c, v); d = Math.max(d, v); } const A = (b - a + 1) * (d - c + 1); if (!best || A < best.A) { const u = (a + b) / 2, v = (c + d) / 2; best = { A, x: u * C - v * S, y: u * S + v * C, w: b - a + 1, h: d - c + 1, a: t }; } }
  if (!best) return null; let { a, w, h } = best; while (a > Math.PI / 4) { a -= Math.PI / 2; [w, h] = [h, w]; } while (a <= -Math.PI / 4) { a += Math.PI / 2; [w, h] = [h, w]; } return { ...best, a, w, h }; }
async function readBoxes(E, c, B, say) {
  const t = document.createElement('canvas'), g = t.getContext('2d', { willReadFrequently: true }), out = []; const J = [...B].sort((a, b) => a.w / a.h - b.w / b.h), N = 6; t.height = 48;
  for (let i = 0; i < J.length; i += N) { const L = J.slice(i, i + N), W = Math.min(1600, Math.max(320, Math.ceil(48 * Math.max(...L.map(b => b.w / b.h)) / 8) * 8)), x = new Float32Array(L.length * 3 * 48 * W); t.width = W;
    L.forEach((b, j) => { const w = Math.min(W, Math.ceil(48 * b.w / b.h)); g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, W, 48); g.setTransform(w / b.w, 0, 0, 48 / b.h, w / 2, 24); g.rotate(-b.a); g.translate(-b.x, -b.y); g.drawImage(c, 0, 0); g.setTransform(1, 0, 0, 1, 0, 0); const p = g.getImageData(0, 0, w, 48).data, n = 48 * W, o = j * 3 * n; for (let y = 0; y < 48; y++) for (let q = 0; q < w; q++) { const s = (y * w + q) * 4, d = o + y * W + q; x[d] = p[s + 2] / 127.5 - 1; x[d + n] = p[s + 1] / 127.5 - 1; x[d + 2 * n] = p[s] / 127.5 - 1; } });
    const R = await E.call('rec', { x, s: [L.length, 3, 48, W] }, [x.buffer]); R.forEach((q, j) => { let s = '', v = 0, n = 0, last = 0; for (const [k, p] of q) { if (k && k !== last) { s += E.chars[k] ?? ''; v += p; n++; } last = k; } if (n) out.push({ ...L[j], t: s.trim(), v: v / n }); }); say(Math.min(1, (i + N) / J.length)); }
  drop(t); return out;
}
// 按行排好。照片有透视，上面的行和下面的行斜得不一样：先用长的几条估出“每个高度斜多少”，再顺着斜度对齐
const tidy = t => unjoin(t.replace(/([A-Za-z])\s*？/g, '$1? ').replace(/([A-Za-z])\s*！/g, '$1! ').replace(/([A-Za-z])\s*，/g, '$1, ').replace(/([A-Za-z])\s*。/g, '$1. ')).trim();
function lines(T) {
  if (!T.length) return ''; const L = T.filter(b => b.w > b.h * 2.2), hs = T.map(b => Math.min(b.w, b.h)).sort((a, b) => a - b), H = hs[hs.length >> 1], fit = Q => { let n = 0, y = 0, a = 0, yy = 0, ya = 0; for (const b of Q) { const w = b.w; n += w; y += w * b.y; a += w * b.a; yy += w * b.y * b.y; ya += w * b.y * b.a; } if (!n) return () => 0; const d = n * yy - y * y, k = Q.length > 5 && d > 1 ? (n * ya - y * a) / d : 0, c = (a - k * y) / n; return v => c + k * v; };
  let f = fit(L); f = fit(L.filter(b => Math.abs(b.a - f(b.y)) < .05)); const x0 = T.reduce((a, b) => a + b.x, 0) / T.length; for (const b of T) { let v = b.y; for (let i = 0; i < 4; i++) v = b.y - (b.x - x0) * Math.tan(f((v + b.y) / 2)); b.r = v; } T.sort((a, b) => a.r - b.r);
  const R = []; for (const b of T) { const q = R[R.length - 1]; if (q && b.r - q.reduce((a, o) => a + o.r, 0) / q.length < H * .5) q.push(b); else R.push([b]); } return R.map(r => r.sort((a, b) => a.x - b.x).map(b => tidy(b.t)).filter(Boolean).join('  ')).join('\n');
}
// 返回 { text, score }。say(0–1, 进度文字)
export async function read(file, say = () => {}) {
  const src = await photo(file); let E = null; try {
    say(.05, '正在下载识别工具，下次就不用等了'); E = await engine(n => say(.05 + n * .1)); say(.5, '正在找文字'); let c = src, best = null;
    for (const turn of [0, 1, 3]) { if (turn) c = canvas(src, src.width, src.height, 2200, turn); const B = await boxes(E, c), tall = B.filter(b => b.h > b.w * 1.6).length > B.length * .55; if (!turn && tall) continue; const T = (await readBoxes(E, c, B, k => say(.55 + k * .43, '正在认字'))).filter(b => b.v > .5), v = T.length ? T.reduce((a, b) => a + b.v * b.t.length, 0) / T.reduce((a, b) => a + b.t.length, 0) : 0; if (c !== src) drop(c); if (!best || v * T.length > best.v * best.T.length) best = { T, v }; if (v > .8 && T.length > 1) break; if (!turn && !B.length) break; }
    say(1); return { text: lines(best?.T || []), score: best?.v || 0 };
  } finally { E?.stop(); drop(src); }
}
