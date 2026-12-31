// 大文件统一从这里下：限制同时下几个、先要紧后不要紧、算真实进度、断了接着下、下过的存在手机里。
// 独立网页版的 index.html 里有清单 window.__pk = {文件: [指纹, 字节]}；没有清单时直接 import，只多了重试
const P = window.__pk || null, BOX = 'nk-files', SLOTS = 3, STALL = 12000, wait = ms => new Promise(r => setTimeout(r, ms));
const now = new Map(), line = []; let busy = 0, bar = null, onBar = null, bad = 0;
// 开始前必需的几包（字节数只在没有清单时当作比例用）
export const FIRST = { kitchen: 1561139, tex: 3415368, living: 1413830, dolls: 5814493, petsd: 430745, mumd: 994799, gate: 250000, audio_ch: 1370766 };
export function watch(f, L = Object.keys(FIRST)) { onBar = f; bar = Object.fromEntries(L.map(k => { const z = P?.[k]?.[1] || FIRST[k] || 1; return [k, [now.get(k)?.end ? z : now.get(k)?.got || 0, z]]; })); tell(); }
export function unwatch() { onBar = null; }
function tell() { if (!bar || !onBar) return; let a = 0, b = 0; for (const k in bar) { a += Math.min(...bar[k]); b += bar[k][1]; } onBar(a / b, bad > 0 ? navigator.onLine === false ? 'off' : 'slow' : ''); }
let alive = 0; const step = (n, v) => { alive = performance.now(); const e = now.get(n); if (e) e.got = v; if (bar?.[n]) { bar[n][0] = v; tell(); } };
// pri：0 必需，1 声音，2 提前备着的
export const grab = (n, pri = 0) => { let e = now.get(n); if (e) { if (pri < e.pri) { e.pri = pri; line.sort((a, b) => a.pri - b.pri); } return e.p; } e = { n, pri }; e.p = new Promise((ok, no) => { e.ok = ok; e.no = no; }); now.set(n, e); line.push(e); line.sort((a, b) => a.pri - b.pri); pump(); return e.p; };
// 去别的地方之前先把那里的包备齐，边下边报进度；断网太久就放弃，不把人困在黑幕里（已经下的还留着，下次接着）
export async function ready(L, f, max = 30000) { let on = 1; if (!P) max = 120000; alive = performance.now(); watch(f, L); try { await Promise.race([Promise.all(L.map(n => grab(n))), (async () => { while (on && performance.now() - alive < max) await wait(500); if (on) throw Error('没有网络'); await new Promise(() => {}); })()]); } finally { on = 0; unwatch(); } }
// 必需的没下完之前，不要紧的不抢网
function pump() { while (busy < SLOTS && line.length) { const e = line[0]; if (e.pri && [...now.values()].some(q => !q.end && !q.pri)) return; line.shift(); busy++; one(e.n).then(m => { e.end = 1; e.ok(m); }, x => { e.end = 1; now.delete(e.n); e.no(x); }).finally(() => { busy--; step(e.n, 1e12); pump(); }); } }
async function one(n) { const q = P?.[n]; if (q) { const b = await pull(n, q); if (b) { const u = URL.createObjectURL(new Blob([b], { type: 'text/javascript' })); try { return await import(u); } catch (e) { console.warn('改用直接下载', n, e.message); } finally { URL.revokeObjectURL(u); } } } return plain(n, q); }
async function plain(n, q) { for (let i = 0; ; i++) try { return await import(`./${n}.js${q || i ? `?v=${q?.[0] || ''}${i ? '.' + i : ''}` : ''}`); } catch (e) { if (i > 4) throw e; bad++; tell(); await wait(800 * 2 ** i); bad--; } }
const box = async () => { try { return await caches.open(BOX); } catch { return null; } };
async function good(b, h) { if (!crypto.subtle) return true; const d = new Uint8Array(await crypto.subtle.digest('SHA-256', await b.arrayBuffer())); return [...d.slice(0, 5)].map(x => x.toString(16).padStart(2, 0)).join('') === h; }
// 别处也能用：o.on(已下字节)，o.dead() 为真就停下（下了一半的不留）
export async function pull(n, [h, size], o = {}) {
  const c = await box(), key = new URL(`./${n}.js?v=${h}`, import.meta.url).href;
  try { const r = await c?.match(key), b = r && await r.blob(); if (b?.size === size) { step(n, size); o.on?.(size); return b; } } catch {}
  let L = [], got = 0, fail = 0, wrong = 0, sick = 0; const ill = v => { if (v !== sick) { sick = v; bad += v ? 1 : -1; tell(); } };
  for (;;) {
    if (o.dead?.() || o.on && !P && !got && fail > 3 && navigator.onLine !== false) { ill(0); return null; }
    const a = new AbortController(); let t, u; const hush = () => { clearTimeout(t); clearTimeout(u); }, kick = () => { hush(); t = setTimeout(() => a.abort(), STALL); u = setTimeout(() => ill(1), 5000); };
    try {
      kick(); const r = await fetch(key, { signal: a.signal, cache: 'no-store', headers: got ? { Range: `bytes=${got}-` } : {} });
      if (r.status === 404) { hush(); ill(0); return null; } if (!r.ok) throw Error(r.status); if (got && r.status !== 206) { L = []; got = 0; }
      if (r.body?.getReader) { const R = r.body.getReader(); for (;;) { const { done, value } = await R.read(); if (done) break; kick(); L.push(value); got += value.length; fail = 0; ill(0); step(n, got); o.on?.(got); if (o.dead?.()) { hush(); a.abort(); return null; } } } else { const b = await r.arrayBuffer(); L.push(b); got += b.byteLength; }
      hush(); if (got < size) throw Error('short');
      const b = new Blob(L); if (got === size && await good(b, h)) { ill(0); try { await c?.put(key, new Response(b, { headers: { 'Content-Type': 'text/javascript' } })); } catch {} return b; }
      L = []; got = 0; if (++wrong > 1) { ill(0); return null; } // 网站刚好在更新，对不上清单
    } catch (e) { hush(); if (got > size) { L = []; got = 0; } if (++fail > 1) ill(1); await Promise.race([wait(Math.min(8000, 500 * 2 ** fail)), new Promise(r => addEventListener('online', r, { once: true }))]); }
  }
}
// 旧版本的包清掉，不占地方
export async function tidy() { if (!P) return; try { const c = await box(), ok = new Set(Object.entries(P).map(([n, q]) => `${n}.js?v=${q[0]}`)), base = new URL('./', import.meta.url).href; for (const r of await c.keys()) if (!ok.has(r.url.slice(base.length))) await c.delete(r); } catch {} }
