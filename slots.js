// 多存档：手机里和账号里各一份，按存档分开比新旧，取较新的。
// 第 1 个存档就是原来唯一的那份进度，键名和账号文档都不变；新存档永远用新编号，不可能盖掉它。
const OLD = 'xiaoren-kitchen-1', DIR = 'xiaoren-slots', BAK = OLD + ':backup';
export const keyOf = id => id === '1' ? OLD : `${OLD}:${id}`, docOf = id => id === '1' ? 'save' : 'save_' + id;
const DAY = 864e5, KEEP = 30 * DAY; // 删掉的存档留 30 天，还能找回
const get = k => { try { return localStorage.getItem(k); } catch { return null; } };
const put = (k, v) => { try { localStorage.setItem(k, v); return true; } catch { return false; } };
const drop = k => { try { localStorage.removeItem(k); } catch {} };
const parse = s => { try { const o = JSON.parse(s); return o && typeof o === 'object' && o.v ? o : null; } catch { return null; } };

let dir = { v: 1, cur: null, list: [] }; const mem = {}; // mem：手机存不下时先放在内存里
const LV = xp => { let n = 1; while (xp >= 10 * (n + 1) * n) n++; return n; };
// 存档卡片上要显示的几样，从存档内容里算
export function meta(id, S) {
  const w = S.w || {}, xp = S.xp ?? Object.keys(w).length * 8;
  return { id, name: S.nm || (id === '1' ? '我的存档' : '存档'), kind: S.kd || 'daily', me: S.me || null, on: S.on || {}, lv: LV(xp), words: Object.keys(w).length, coins: S.coins || 0, ch: S.st?.l ?? -1, i: S.st?.i || 0, imp: (S.imp || []).length, un: (S.un || []).length, t: S.t || 0, pl: S.it && S.it === S.t ? S.pl || 0 : S.t || 0, made: S.made || 0 };
}
// 导入、改名也要更新时间（账号里按时间取新的），但不算玩过：S.pl 记着上次真的玩是什么时候
export function touch(S) { const n = Math.max(Date.now(), (S.t || 0) + 1); S.pl = S.it && S.it === S.t ? S.pl || 0 : S.t || 0; S.t = S.it = n; return S; }
function saveDir() { put(DIR, JSON.stringify(dir)); }
function upsert(id, S) { const m = meta(id, S), i = dir.list.findIndex(x => x.id === id), o = dir.list[i]; if (o?.del && !(m.t > o.del)) m.del = o.del; if (i < 0) dir.list.push(m); else dir.list[i] = m; return m; }

// 搬进度：把全部存档打包成一段文字，换图标、换手机时贴进去。只新增，绝不盖掉已有的存档
const safe = s => { if (!/[<>]|\\"/.test(s)) return s; const f = v => typeof v === 'string' ? v.replace(/</g, '＜').replace(/>/g, '＞').replace(/"/g, '”') : Array.isArray(v) ? v.map(f) : v && typeof v === 'object' ? Object.fromEntries(Object.entries(v).map(([k, x]) => [f(k), f(x)])) : v; return JSON.stringify(f(JSON.parse(s))); };
function add(L) { // 返回 { add 新放进来的, same 本来就有的, bad 读不出或放不下的 }
  const r = { add: 0, same: 0, bad: 0 }; if (!Array.isArray(L)) { r.bad = 1; return r; }
  for (const it of L.slice(0, 300)) { try {
    let [id, s] = it; if (!/^[a-z0-9]{1,20}$/.test(id) || id === 'backup' || typeof s !== 'string' || !parse(s)) { r.bad++; continue; } s = safe(s);
    let ks = []; try { ks = Object.keys(localStorage).filter(k => k === OLD || k.startsWith(OLD + ':') && !k.startsWith(BAK) && !k.startsWith(OLD + ':bad-')); } catch {}
    if (ks.some(k => get(k) === s)) { r.same++; continue; }
    if (get(keyOf(id))) do id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); while (get(keyOf(id)));
    if (put(keyOf(id), s)) { r.add++; upsert(id, parse(s)); later(id); } else r.bad++;
  } catch { r.bad++; } }
  return r;
}
const b64 = u => { let t = ''; for (let i = 0; i < u.length; i += 8192) t += String.fromCharCode(...u.subarray(i, i + 8192)); return btoa(t); }, un64 = t => Uint8Array.from(atob(t.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
export async function pack() { const { deflateSync } = await import('./fflate.js'), L = list().map(x => [x.id, get(keyOf(x.id)) || mem[x.id]]).filter(x => x[1]); return 'NKZ1.' + b64(deflateSync(new TextEncoder().encode(JSON.stringify(L)))) + '.END'; }
export async function unpack(t) { // 复制漏了一截就不放，免得只搬过来一半
  const m = String(t || '').replace(/\s+/g, '').match(/NKZ1\.([A-Za-z0-9+/=]+)\.END/); if (!m) return null;
  try { const { inflateSync } = await import('./fflate.js'), L = JSON.parse(new TextDecoder().decode(inflateSync(un64(m[1])))), r = add(L); saveDir(); return r; } catch { return null; }
}
function carry() {
  const h = location.hash; if (!h.startsWith('#save=')) return; try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  try { add(JSON.parse(new TextDecoder().decode(un64(h.slice(6))))); } catch {}
}
export function init() {
  const d = (() => { try { return JSON.parse(get(DIR)); } catch { return null; } })(); dir = d && Array.isArray(d.list) ? d : { v: 1, cur: null, list: [] }; for (const x of dir.list) if (x.pl == null && x.t) { const S = parse(get(keyOf(x.id))); if (S) { x.pl = meta(x.id, S).pl; x.un = (S.un || []).length; } } carry();
  const raw = get(OLD); if (raw && !get(BAK)) put(BAK, raw); // 升级前先原样留一份底
  // 目录丢了也能从手机里重新找出全部存档
  let ks = []; try { ks = Object.keys(localStorage); } catch {} for (const k of ks) { const id = k === OLD ? '1' : k.startsWith(OLD + ':') ? k.slice(OLD.length + 1) : null; if (!id || id === 'backup' || id.startsWith('bad-') || dir.list.some(x => x.id === id && x.t)) continue; const S = parse(get(k)); if (S) upsert(id, S); else dir.list.some(x => x.id === id) || dir.list.push({ id, name: id === '1' ? '我的存档' : '存档', kind: 'daily', lv: 1, words: 0, t: 0, bad: 1 }); }
  dir.list = dir.list.filter(x => { if (x.del && Date.now() - x.del > KEEP) { drop(keyOf(x.id)); return false; } return true; }); if (!dir.list.some(x => x.id === dir.cur && !x.del)) dir.cur = null; saveDir(); return list();
}
export const list = () => dir.list.filter(x => !x.del).sort((a, b) => b.t - a.t);
export const bin = () => dir.list.filter(x => x.del).sort((a, b) => b.del - a.del);
export const current = () => dir.cur;
export function read(id) { return parse(get(keyOf(id))) || (mem[id] ? parse(mem[id]) : null); }
export function pick(id) { if (!dir.list.some(x => x.id === id && !x.del)) return null; const S = read(id); if (!S) return null; dir.cur = id; saveDir(); return S; }
export const free = kind => { const base = kind === 'book' ? '课本' : '存档', used = new Set(dir.list.filter(x => !x.del).map(x => x.name)); let n = 1; while (used.has(`${base} ${n}`)) n++; return `${base} ${n}`; };
export function create({ name, kind = 'daily', S = {} } = {}) {
  let id; do id = Date.now().toString(36) + Math.random().toString(36).slice(2, 6); while (dir.list.some(x => x.id === id));
  const o = { ...S, v: 1, nm: clean(name) || free(kind), kd: kind, made: Date.now(), t: Date.now() }; if (!S.t) { o.it = o.t; o.pl = 0; } write(id, o); return id;
}
export const clean = s => String(s || '').replace(/[\u0000-\u001f<>]/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 12);
export let onFull = null; export const whenFull = f => { onFull = f; };
export function write(id, S) {
  const s = JSON.stringify(S), k = keyOf(id), was = get(k); if (was && !parse(was)) put(`${OLD}:bad-${id}-${Date.now()}`, was); // 打不开的旧内容不直接盖掉
  const ok = put(k, s); if (ok) delete mem[id]; else { mem[id] = s; onFull?.(); } upsert(id, S); saveDir(); later(id); return ok;
}
export function rename(id, name) { const S = read(id); name = clean(name); if (!S || !name) return false; S.nm = name; touch(S); write(id, S); return true; }
export function remove(id) { const x = dir.list.find(x => x.id === id); if (!x) return; x.del = Date.now(); if (dir.cur === id) dir.cur = null; saveDir(); later(id, 0); }
export function restore(id) { const x = dir.list.find(x => x.id === id), S = read(id); if (!x || !S) return false; delete x.del; touch(S); write(id, S); return true; }

// —— 账号 ——
let db = null, uid = null; export let state = 'off'; // off 没登录或不能用；wait 正在找；ok
const tm = {}, busy = {}, again = {};
function later(id, ms = 1500) { if (!db) return; clearTimeout(tm[id]); tm[id] = setTimeout(() => push(id), ms); }
async function push(id) {
  if (!db) return; if (busy[id]) { again[id] = true; return; } busy[id] = true;
  try { const x = dir.list.find(x => x.id === id), s = get(keyOf(id)) || mem[id]; if (x && s) await db.doc(`data/users/${uid}/${docOf(id)}`).set(x.del ? { s, del: x.del } : { s }); } catch {}
  busy[id] = false; if (again[id]) { again[id] = false; push(id); }
}
export const leave = () => { const id = dir.cur; if (!id || !db) return Promise.resolve(); clearTimeout(tm[id]); return Promise.race([push(id), new Promise(r => setTimeout(r, 2500))]); }; // 离开游戏前马上往账号里存一次
const slow = (p, ms) => Promise.race([p, new Promise((_, j) => setTimeout(() => j(new Error('slow')), ms))]);
// onChange(ids)：账号里有更新的存档，已经写进手机
export async function cloud(onChange) {
  state = 'wait'; try {
    const c = window.claude; const D = await slow(c?.use?.('db') ?? null, 20000), u = await slow(c?.use?.('user') ?? null, 20000); if (!D || !u) { state = 'off'; return; } uid = await slow(u.id(), 15000); if (!uid) { state = 'off'; return; }
    const q = await slow(D.collection(`data/users/${uid}`).get(), 15000), ch = [], seen = new Set(), cached = !!q.metadata?.fromCache;
    for (const d of q.docs) { const id = d.id === 'save' ? '1' : d.id.startsWith('save_') ? d.id.slice(5) : null; if (!id) continue; const v = d.data(), S = parse(v?.s); if (!S) continue; seen.add(id);
      const L = read(id), x = dir.list.find(x => x.id === id), mine = Math.max(L?.t || 0, x?.del || 0), theirs = Math.max(S.t || 0, v.del || 0);
      if (theirs > mine || !L) { const j = JSON.stringify(S); if (!put(keyOf(id), j)) mem[id] = j; const m = upsert(id, S); if (v.del && v.del >= (S.t || 0)) m.del = v.del; else delete m.del; if (dir.cur === id && m.del) dir.cur = null; ch.push(id); }
      else if (mine > theirs) seen.delete(id);
    }
    db = D; state = 'ok'; saveDir(); if (!cached) for (const x of dir.list) if (!seen.has(x.id) && x.t) push(x.id); if (ch.length) onChange?.(ch);
  } catch { state = 'off'; }
}
