// 手机把 3D 画布收走时怎么办（Jack 2026-12-29 01:30 截图：画面和头像全黑，按钮都在）。
// iPhone 显存紧张时会把网页的画布断开。能自己接上就接着玩；接不上就存好进度、重开这一页、直接回到游戏里。连着断就把画面调轻一点
const KEY = 'nk-gl', now = () => Date.now(), mem = v => { try { if (v) sessionStorage.setItem(KEY, JSON.stringify(v)); return JSON.parse(sessionStorage.getItem(KEY)) || {}; } catch { return {}; } };
const old = mem(), recent = now() - (old.t || 0) < 18e5; // 半小时内断过
export const lite = recent ? old.n || 0 : 0; // 0 正常，1 清晰度低一点，2 起贴图也减半
export const back = now() - (old.t || 0) < 6e4 ? old.id || null : null; if (back) mem({ ...old, id: null }); // 重开后直接回这个存档
let R, cv, X, off = false, bye = false, T = 0, box = null, dark = 0, look = 0, again = false;
const lost = () => R.getContext().isContextLost();
function note(html) { if (!box) { box = document.createElement('div'); box.id = 'glx'; document.querySelector('#app').append(box); } box.innerHTML = `<div>${html}</div>`; }
const clear = () => { box?.remove(); box = null; };
// 重开这一页。一分钟内已经重开过两次就不再自己开，免得转圈，让人来点
function reopen(tap) {
  if (again && !tap) return; again = true; const m = mem(), near = now() - (m.t || 0) < 6e4, n = (now() - (m.t || 0) < 18e5 ? m.n || 0 : 0) + 1; X.save();
  if (near && n > 2 && !tap) { note('<b>手机的显存不够，画面出不来</b><span>进度已经存好。先关掉其他网页和 App，再点一下</span><button class="btn go">再试一次</button>'); box.querySelector('button').onclick = () => reopen(true); return; }
  mem({ n, t: now(), id: X.id() }); note('<b>画面断了，正在重新打开…</b><span>进度已经存好</span>'); setTimeout(() => { bye = true; try { location.reload(); } catch {} setTimeout(() => note('<b>画面断了</b><span>进度已经存好。关掉这一页，再打开就好</span>'), 6000); }, 500);
}
export function guard(r, c, x) {
  R = r; cv = c; X = x;
  cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (bye) return; off = true; T = 0; note('<b>画面断了，正在接上…</b>'); });
  cv.addEventListener('webglcontextrestored', () => { off = false; clear(); X.fix(); });
  addEventListener('pagehide', e => { if (!e.persisted) { bye = true; R.forceContextLoss(); } }); // 关页面时马上把显存还给手机，重开时才不会两份叠在一起
  setInterval(() => { if (!off || again || document.hidden) return; if ((T += .25) >= 3) reopen(); }, 250);
}
export const down = () => off; // 断着的时候游戏先停住，人不会白白挨打
// 画布没报断开、画出来却是一片纯黑，也算断了
export function check(dt) { if (off || again || (look -= dt) > 0) return; look = 4; const g = R.getContext(), W = g.drawingBufferWidth, H = g.drawingBufferHeight, p = new Uint8Array(4); let s = 0; for (const [a, b] of [[.5, .5], [.2, .3], [.8, .3], [.2, .7], [.8, .7], [.5, .15], [.5, .85], [.35, .5], [.65, .5]]) { g.readPixels(W * a | 0, H * b | 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, p); s += p[0] + p[1] + p[2]; } dark = s ? 0 : dark + 1; if (dark >= 2) reopen(); }
// 加载时拍小图之前先看画布好不好：断了就等它接上；接不上会自己重开，这里就一直等着
export async function ready() { for (;;) { await new Promise(r => setTimeout(r, 30)); if (off || lost()) continue; const g = R.getContext(), p = new Uint8Array(4); R.setClearColor(0xffffff, 1); R.clear(); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, p); if (p[0]) return; if (!lost()) { reopen(); await new Promise(() => {}); } } }
