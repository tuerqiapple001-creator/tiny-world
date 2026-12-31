// 界面小部件：面板、按钮、图标、提示
export const $ = (s, r = document) => r.querySelector(s);
export const el = (h) => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
const I = (d, o = '') => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" ${o}>${d}</svg>`;
export const ic = {
  car: I('<path d="M3 15.5v-3l2.2-1L7.500 7.500h8l3 4 2.500 1v3z" fill="currentColor" fill-opacity=".25"/><path d="M11.500 7.500v4"/><circle cx="7.500" cy="16.500" r="2"/><circle cx="16.500" cy="16.500" r="2"/>'),
  closet: I('<path d="M9.800 6.200A2.200 2.200 0 1 1 12 8.400v1.300"/><path d="M12 9.700 3.700 15.800c-1.200.9-.6 2.700.9 2.700h14.800c1.500 0 2.100-1.800.9-2.700z" fill="currentColor" fill-opacity=".25"/>'),
  bag: I('<path d="M5 8.5h14l1 12H4z" fill="currentColor" fill-opacity=".25"/><path d="M8.5 11V7a3.5 3.5 0 0 1 7 0v4"/>'),
  map: I('<path d="M3 6.5 9 4l6 2.5L21 4v13.5L15 20l-6-2.5L3 20z"/><path d="M9 4v13.5M15 6.5V20"/>'), book: I('<path d="M4 5.5C7 4 10 4.5 12 6.5 14 4.5 17 4 20 5.5V19c-3-1.2-6-1-8 1-2-2-5-2.2-8-1z"/><path d="M12 6.5V20"/>'),
  vol: I('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.5a8 8 0 0 1 0 11"/>'), mute: I('<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="m16 9.5 5 5m0-5-5 5"/>'),
  mic: I('<rect x="9" y="3" width="6" height="11" rx="3" fill="currentColor"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>'), slow: I('<path d="M4 15.5c0-4 3-7 7-7s6.5 3 6.5 7z" fill="currentColor"/><path d="M17.5 13.5c1.8 0 3-1 3-2.5M3 18.5h17"/>'), out: I('<path d="M14 4H6v16h8M10.5 12H21m-3.5-4L21 12l-3.5 4"/>'),
  up: I('<path d="M12 19V6m-6 6 6-6 6 6"/>'), next: I('<path d="M5 12h14m-6-6 6 6-6 6"/>'), who: I('<circle cx="12" cy="8" r="4" fill="currentColor"/><path d="M4.5 20c.8-4 3.7-6 7.5-6s6.7 2 7.5 6"/>'), lock: I('<rect x="5" y="11" width="14" height="9" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/>'), ok: I('<path d="m5 12.5 4.5 4.5L19 7.5"/>'), x: I('<path d="m6 6 12 12M18 6 6 18"/>'), door: I('<path d="M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M3.5 21h17"/><circle cx="14.5" cy="12.5" r="1" fill="currentColor"/>'), water: I('<path d="M12 3.5c3.5 4.2 6 7 6 10.5a6 6 0 0 1-12 0c0-3.5 2.5-6.3 6-10.5z" fill="currentColor"/>'), chat: I('<path d="M4 5.5h16v11h-8L7.5 20v-3.5H4z" fill="currentColor"/>'), eye: I('<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3" fill="currentColor"/>'),
};
export const coinI = '<i class="ci" aria-hidden="true"></i>';
import { cancelListen } from './sound.js';
export class Leave extends Error {}
let rej = null; const P = () => $('#panel');
export function closePanel() { cancelListen(); const p = P(); $('#app').classList.remove('strip'); p.className = ''; p.innerHTML = ''; }
export function abort() { cancelListen(); const r = rej; rej = null; r?.(new Leave()); }
export let token = { v: 0 };
// 显示面板并等待带 data-r 的按钮；on: {选择器: 函数}
export function ask(html, { on = {}, cls = '', ready } = {}) {
  const p = P(); $('#app').classList.toggle('strip', html.includes('pc st"')); p.className = 'on ' + cls; p.innerHTML = html; return new Promise((res, j) => { rej = j; const done = v => { if (rej === j) rej = null; res(v); }; for (const s in on) p.querySelectorAll(s).forEach(b => b.addEventListener('click', () => on[s](b, done))); p.querySelectorAll('[data-r]').forEach(b => b.addEventListener('click', () => done(b.dataset.r))); ready?.(p, done); });
}
// 可被“离开”打断的等待
export const hold = pr => new Promise((res, j) => { rej = j; Promise.resolve(pr).then(v => { if (rej === j) rej = null; res(v); }, j); });
export function toast(t, c = '') { const e = el(`<div class="toast ${c}"></div>`); e.textContent = t; while ($('#toasts').children.length > 1) $('#toasts').firstChild.remove(); $('#toasts').append(e); setTimeout(() => e.classList.add('off'), 1900); setTimeout(() => e.remove(), 2300); }
export const btn = (r, t, c = '', i = '') => `<button class="btn ${c}" ${r !== null ? `data-r="${r}"` : ''}>${i}<span>${t}</span></button>`;
export const sheet = (html) => new Promise(r => { const s = $('#sheet'); s.innerHTML = `<div class="shc"><button class="xb" aria-label="关闭">${ic.x}<span>关闭</span></button>${html}</div>`; s.className = 'on'; const c = v => { s.className = ''; s.innerHTML = ''; r(v); }; s.onclick = e => { if (e.target === s) c(); }; $('.xb', s).onclick = () => c(); s.querySelectorAll('[data-r]').forEach(b => b.onclick = () => c(b.dataset.r)); });
