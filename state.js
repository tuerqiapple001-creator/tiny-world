// 进度：本地 + 账号两处保存，取较新的一份
import { W, GEAR } from './data.js'; import * as slots from './slots.js';
const KEY = 'xiaoren-kitchen-1'; export const today = () => Math.floor((Date.now() - new Date().getTimezoneOffset() * 6e4) / 864e5);
const fresh = () => ({ v: 1, me: null, own: ['fang', 'douding', 'niangao'], coins: 0, w: {}, met: {}, mon: {}, tip: {}, snd: null, t: 0, best: {}, ph: {}, gear: [], on: {}, q: {}, rd: {}, loot: null, qp: null, sy: {}, ch: {}, ca: {}, ve: {}, ok: {}, sh: {}, st: null, dt: null, day: { d: 0, n: 0 } });
// 装备：S.gear 买过的，S.on 每个位置现在穿的
export const put = k => { const s = GEAR[k][2]; S.on[s] = k; if (s === 'top' && S.on.body === 'sock') delete S.on.body; if (k === 'sock') delete S.on.top; }, floaty = () => FLOAT.some(wearing); // 袜子衣和上衣只能穿一件
const FLOAT = ['leaf', 'wings', 'flutter', 'brolly'];
export const wearing = k => S.on[GEAR[k][2]] === k, worn = () => Object.values(S.on).filter(k => GEAR[k]); let frac = 0; const bonus = n => { if (!wearing('match') || n <= 0) return 0; frac += n * .1; const b = Math.floor(frac + 1e-6); frac -= b; return b; };
export let S = fresh(); let onNew = null; export const onLearn = f => { onNew = f; };
export function boot(id) { const a = slots.pick(id); if (a?.v) S = { ...fresh(), ...a }; S.loot = null; S.xp ??= Object.keys(S.w).length * 8; S.snd ??= { music: S.sound !== false, sfx: S.sound !== false, voice: true }; }
export function save() { const id = slots.current(); if (!id) return; S.t = Date.now(); slots.write(id, S); }
export function reset() { const { nm, kd, made } = S; S = { ...fresh(), nm, kd, made }; save(); }
// 血量：打架、从高处摔下来会掉，不会自己长回来，学单词、说句子才补（Jack 2026-12-28）。打架的时候先不补，另有“学一个补血”
export const hpMax = () => 100 + (wearing('thimble') ? 10 : 0), hp = () => Math.min(hpMax(), Math.max(1, S.hp ?? hpMax())), LOWHP = 35; let onHp_ = null, war_ = false; export const onHp = f => { onHp_ = f; }, war = v => { war_ = v; };
export function setHp(v) { const a = hp(); S.hp = Math.max(1, Math.min(hpMax(), Math.round(v))); if (S.hp >= hpMax()) delete S.hp; save(); const d = hp() - a; if (d) onHp_?.(d); return d; } const heal = n => { if (!war_ && S.hp != null) setHp(hp() + n); };
const GAP = [1, 2, 3, 8, 30]; // 当天学，第 2、4、7、15 天复习
export const has = w => !!S.w[w]; export const learned = () => Object.keys(S.w).filter(w => W[w]); export const due = () => learned().filter(w => S.w[w].due <= today()).sort((a, b) => S.w[a].due - S.w[b].due);
// 打怪只算真的开口读对过的词：跳过的、只在剧情里见过的不算
export const known = () => learned().filter(w => W[w] && (S.ok[w] || S.w[w].lv > 0 || (S.w[w].said && !S.w[w].bad))), okd = w => { S.ok[w] = (S.ok[w] || 0) + 1; save(); okF?.(w); }; let okF = null; export const onOk = f => { okF = f; };
export function learn(w) { if (S.w[w]) return false; S.w[w] = { lv: 0, due: today() + 1 }; S.coins += 5 + bonus(5); xp(5); heal(20); save(); onNew?.(w); return true; }
export function reviewed(w, ok) { const p = S.w[w]; if (!p) return; if (ok) { heal(6); p.lv = Math.min(4, p.lv + 1); p.due = today() + GAP[p.lv]; } else { p.lv = 0; p.due = today() + 1; } save(); }
export const miss = w => { if (S.w[w]) { S.w[w].due = today() + 1; S.w[w].bad = (S.w[w].bad || 0) + 1; save(); } };
export const coin = (n, x = n) => { const b = bonus(n); S.coins += n + b; if (x) xp(x); save(); return n + b; };
// 等级：学词、开口、聊天、打怪、探索都长经验；升到第 n 级一共要 10·n·(n-1) 点。每升一级体力上限 +15
export const need = n => 10 * n * (n - 1), level = () => { let n = 1; while (S.xp >= need(n + 1)) n++; return n; }, stamina = () => 100 + 15 * (level() - 1) + (wearing('acorn') ? 10 : 0); let up = null; export const onLevel = f => { up = f; };
function xp(n) { S.xp ??= Object.keys(S.w).length * 8; const a = level(); S.xp += n; const b = level(); if (b > a) up?.(b); }
// 今天开口说对了多少句：每到一个数送一点金币
const GOAL = [5, 10, 20, 30, 50, 80, 120, 200]; let onSay = null; export const onSaid = f => { onSay = f; }; export const saidN = () => S.day.d === today() ? S.day.n : 0, nextSay = () => GOAL.find(g => g > saidN());
export function said(k) { if (S.day.d !== today()) S.day = { d: today(), n: 0 }; const n = ++S.day.n; if (k) S.sy[k] = (S.sy[k] || 0) + 1; heal(k ? 10 : 6); save(); onSay?.(n, GOAL.includes(n)); }
export const urgent = () => learned().filter(w => S.w[w].bad || S.w[w].due <= today()); export let total = Object.keys(W).length; export const recount = () => { total = Object.keys(W).length; };
