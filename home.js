// 开始画面、存档、导入单词、课本单元。只管界面；存档在 slots.js，单词整理在 words.js
import * as town from './town.js'; import * as slots from './slots.js'; import * as words from './words.js';
const el = h => { const t = document.createElement('template'); t.innerHTML = h.trim(); return t.content.firstChild; };
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const I = d => `<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const ic = { play: I('<path d="M7 4.500v15l12-7.500z" fill="currentColor"/>'), plus: I('<path d="M12 5v14M5 12h14"/>'), book: I('<path d="M4 5.500C7 4 10 4.500 12 6.500 14 4.500 17 4 20 5.500V19c-3-1.200-6-1-8 1-2-2-5-2.200-8-1z"/><path d="M12 6.500V20"/>'), more: I('<circle cx="5" cy="12" r="1.300" fill="currentColor"/><circle cx="12" cy="12" r="1.300" fill="currentColor"/><circle cx="19" cy="12" r="1.300" fill="currentColor"/>'), x: I('<path d="m6 6 12 12M18 6 6 18"/>'), back: I('<path d="M15 5 8 12l7 7"/>'), pen: I('<path d="m4 20 1-4.500L16.500 4 20 7.500 8.500 19z"/>'), bin: I('<path d="M4 7h16M9 7V4h6v3M6.500 7l1 13h9l1-13"/>'), cam: I('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>'), ok: I('<path d="m5 12.500 4.500 4.500L19 7.500"/>'), vol: I('<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" fill="currentColor"/><path d="M15.500 9a4.200 4.200 0 0 1 0 6"/>'), box: I('<path d="M4 8l8-4 8 4v9l-8 4-8-4zM4 8l8 4 8-4M12 12v9"/>') };
export const ago = t => { if (!t) return ''; const s = (Date.now() - t) / 1000, d0 = new Date(), d = new Date(t), days = Math.round((new Date(d0.getFullYear(), d0.getMonth(), d0.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5); return s < 90 ? '刚刚' : s < 3600 ? `${s / 60 | 0} 分钟前` : days <= 0 ? `今天 ${d.getHours()}:${String(d.getMinutes()).padStart(2, '0')}` : days === 1 ? '昨天' : days < 30 ? `${days} 天前` : `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`; };
const CH = '一二三四五六七八九十', chap = m => m.ch < 0 ? '还没开始' : m.ch >= 5 ? '第一章完成' : `第一章 第 ${CH[m.ch]} 关`;
let H = null; const app = () => document.querySelector('#app');
function toast(t, act) { document.querySelectorAll('.hm-toast').forEach(e => e.remove()); const e = el(`<div class="hm-toast"><span></span>${act ? '<button></button>' : ''}</div>`); e.firstChild.textContent = t; (pg || root || app()).append(e); const k = setTimeout(() => e.remove(), act ? 6000 : 2600); if (act) { e.lastChild.textContent = act[0]; e.lastChild.onclick = () => { clearTimeout(k); e.remove(); act[1](); }; } }

// —— 开始画面 ——
// open({ W, SENT, pic(w) 图片, face(人物) 头像, unlock, warm, sfx, load(id) }) → 玩家选好、声音打开后返回存档编号
let root = null, view = 'top', done = null;
const NOTE = I('<path d="M9.500 17.500V6l9-2v11.500"/><circle cx="7" cy="17.500" r="2.600" fill="currentColor"/><circle cx="16" cy="15.500" r="2.600" fill="currentColor"/><path class="no" d="M4 4l16 16"/>');
// 音乐开关：还没出声时写“放音乐”，点屏幕任何地方都会开始
function mus() { const b = root?.querySelector('[data-mus]'), M = H.music; if (!b || !M) return; const on = M.on(), s = !on ? 'off' : M.awake() ? 'on' : 'wait'; b.dataset.s = s; b.setAttribute('aria-label', on ? '关掉背景音乐' : '打开背景音乐'); b.lastChild.textContent = { on: '音乐开', off: '音乐关', wait: '放音乐' }[s]; }
export function open(h) {
  H = h; return new Promise(r => { done = r; h.music?.watch(mus); root = el('<div id="home"></div>'); app().append(root); view = 'top'; draw(); });
}
export const refresh = () => { if (root && !root.classList.contains('go') && !root.querySelector('.hm-box')) draw(); }; export const isOpen = () => !!root; export const covers = () => !!root && town.covers(); export const close = () => { root?.remove(); root = null; };
const tap = (s, f, r = root) => r.querySelectorAll(s).forEach(b => b.onclick = e => { H.unlock?.(); H.sfx?.tap?.(); f(b, e); });
async function enter(id) { // 上一句已经在手指点击里打开了声音
  root.classList.add('go'); if (slots.state === 'wait') await Promise.race([H.cloud, new Promise(r => setTimeout(r, 3000))]); // 先等一下账号里的进度，免得旧的盖掉新的
  root.classList.remove('go'); const S = slots.pick(id); if (!S) { toast('这个存档打不开，先试试别的'); return draw(); } const f = done; done = null; if (!f) return; root.classList.add('go'); root.querySelectorAll('button').forEach(b => { b.disabled = true; }); try { await H.warm?.(S); } catch {} close(); f(id);
}
const face = m => { const u = m.me && H.face?.(m.me); return u ? `<img src="${esc(u)}" alt="">` : `<i>${ic.plus}</i>`; };
const info = m => m.bad ? '内容读不出来' : [`${m.lv} 级`, `${m.words} 个词`, ...(m.kind === 'book' ? [] : [chap(m)])].join(' · ');
function draw() {
  const L = slots.list(), top = L[0]; if (!L.length && view === 'all') view = 'top'; root.className = 'v-' + view + (town.dusk() ? ' dusk' : '');
  if (view === 'top') {
    root.innerHTML = `${town.title()}<div class="hm-tr"><button class="hm-mv hm-mu" data-mus>${NOTE}<span></span></button><button class="hm-mv" data-move>${ic.box}<span>搬进度</span></button></div><div class="hm-main">${top ? `<button class="hm-go" data-go="${esc(top.id)}"><span class="hm-f">${face(top)}</span><span class="hm-t"><b>继续</b><span class="n">${esc(top.name)}</span><small>${top.bad ? info(top) : `${top.lv} 级 · ${top.words} 词`}</small></span><span class="hm-p">${ic.play}</span></button>` : `<button class="hm-go new" data-new><span class="hm-t"><b>开始冒险</b></span><span class="hm-p">${ic.play}</span></button>`}
      ${top ? `<button class="hm-b" data-new>${ic.plus}<span>新存档</span></button>` : ''}<button class="hm-b bl" data-imp>${ic.book}<span>导入单词</span></button>${L.length > 1 || slots.bin().length ? `<button class="hm-b vi" data-all>${ic.box}<span>全部存档</span></button>` : top ? `<button class="hm-b vi" data-menu="${esc(top.id)}">${ic.more}<span>改名删除</span></button>` : ''}</div>${slots.state === 'wait' ? '<div class="hm-w">正在看你账号里有没有别的存档…</div>' : ''}`;
  } else if (view === 'all') {
    root.innerHTML = `<button class="hm-back">${ic.back}<span>返回</span></button><h2>全部存档</h2><div class="hm-list">${L.map(m => `<div class="hm-c"><button class="hm-cg" data-go="${esc(m.id)}"><span class="hm-f">${face(m)}</span><b>${esc(m.name)}</b><small>${info(m)}</small><small>${m.kind === 'book' ? `课本词 ${m.imp} 个 · ` : ''}${ago(m.t)}</small></button><button class="hm-m" data-menu="${esc(m.id)}" aria-label="改名或删除">${ic.more}</button></div>`).join('')}${slots.bin().map(m => `<div class="hm-c off"><button class="hm-cg" data-un="${esc(m.id)}"><span class="hm-f">${face(m)}</span><b>${esc(m.name)}</b><small>已删除，还留 ${Math.max(1, 30 - Math.floor((Date.now() - m.del) / 864e5))} 天</small><small class="u">点一下找回来</small></button></div>`).join('')}</div>`;
  } else if (view === 'kind') {
    root.innerHTML = `<button class="hm-back">${ic.back}<span>返回</span></button><h2>新存档，想学哪些词？</h2><div class="hm-two"><button class="hm-k" data-k="daily">${ic.play}<b>日常单词</b><small>走到哪学到哪，学身边的东西和日常对话</small></button><button class="hm-k bko" data-k="book">${ic.book}<b>课本单词</b><small>先导入课本里的词，再围绕这些词去玩</small></button></div><div class="hm-w">两种都能随时再导入新单词。每个存档的金币和进度各算各的</div>`;
  }
  mus(); town.mount(root, () => { H.unlock?.(); H.sfx?.tap?.(); });
  tap('.hm-back', () => { view = 'top'; draw(); }); tap('[data-go]', b => enter(b.dataset.go)); tap('[data-new]', () => { view = 'kind'; draw(); }); tap('[data-all]', () => { view = 'all'; draw(); }); tap('[data-menu]', b => menu(b.dataset.menu)); tap('[data-un]', b => { if (slots.restore(b.dataset.un)) toast('找回来了'); draw(); });
  tap('[data-k]', b => { if (b.dataset.k === 'daily') enter(slots.create({ kind: 'daily' })); else importer({ to: 'new' }); }); tap('[data-move]', move); tap('[data-mus]', () => { const M = H.music, on = M.on(); if (!(on && M.fresh())) M.set(!on); mus(); }); tap('[data-imp]', () => importer({ to: slots.list().length ? 'ask' : 'new' }));
}
const box = html => { const b = el(`<div class="hm-box"><div>${html}</div></div>`); root.append(b); b.onclick = e => { if (e.target === b) b.remove(); }; return b; };
function menu(id) {
  const m = slots.list().find(x => x.id === id); if (!m) return; const b = box(`<b class="t">${esc(m.name)}</b><small>${info(m)}</small><button class="btn" data-a="name">${ic.pen}<span>改名</span></button><button class="btn" data-a="del">${ic.bin}<span>删除</span></button><button class="lnk" data-a="no">取消</button>`);
  tap('[data-a]', x => { b.remove(); if (x.dataset.a === 'name') rename(m); if (x.dataset.a === 'del') { const c = box(`<b class="t">删除“${esc(m.name)}”？</b><small>${m.words} 个学过的词、${m.coins} 金币都在里面</small><button class="btn go" data-a="no">不删</button><button class="btn red" data-a="yes">${ic.bin}<span>确定删除</span></button><small>删错了，30 天内能在“全部存档”里找回来</small>`); tap('[data-a]', y => { c.remove(); if (y.dataset.a === 'yes') { slots.remove(id); draw(); toast(`删掉了“${m.name}”`, ['撤销', () => { slots.restore(id); draw(); }]); } }, c); } }, b);
}
function rename(m) { page('给存档改名', `<div class="pg-c"><input id="hm-name" maxlength="12" autocomplete="off" enterkeyhint="done" aria-label="存档名字"><button class="btn go" data-ok>改好了</button></div>`); const i = pg.querySelector('input'); i.value = m.name; i.focus(); const ok = () => { if (!slots.clean(i.value)) return toast('名字不能空着'); slots.rename(m.id, i.value); shut(); draw(); }; pg.querySelector('[data-ok]').onclick = ok; i.onkeydown = e => { if (e.key === 'Enter' && !e.isComposing) ok(); }; }

// —— 竖着用的整页：要打字的地方都用它，跟着键盘的方向，不跟着游戏转 ——
let pg = null; function page(title, html, back) { shut(); pg = el(`<div class="hm-pg"><div class="pg-h"><button aria-label="返回">${ic.back}</button><b></b><span></span></div>${html}</div>`); pg.querySelector('.pg-h b').textContent = title; pg.querySelector('.pg-h button').onclick = () => { H?.sfx?.tap?.(); back ? back() : shut(); }; document.body.append(pg); return pg; }
function shut() { pg?.remove(); pg = null; }
export const typing = () => !!pg;

// —— 搬进度 ——
function move() {
  const n = slots.list().length; page('搬进度', `<div class="pg-b mv">${n ? `<section><b>带走</b><small>${n} 个存档。复制后，到新图标里贴进去</small><button class="btn go" data-out>复制进度</button></section>` : ''}<section><b>搬进来</b><small>把复制的进度贴在下面</small><textarea id="hm-code" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="进度" placeholder="长按这里，选“粘贴”"></textarea><button class="btn${n ? '' : ' go'}" data-in>放进来</button></section></div>`);
  const t = pg.querySelector('textarea'), o = pg.querySelector('[data-out]'); let code = null; if (o) slots.pack().then(c => { code = c; }, () => {});
  if (o) o.onclick = async () => { const c = code || await slots.pack(); let ok = false; try { await navigator.clipboard.writeText(c); ok = true; } catch { t.value = c; t.focus(); t.setSelectionRange(0, c.length); try { ok = document.execCommand('copy'); } catch {} if (ok) { t.value = ''; t.blur(); } } if (ok) { o.textContent = '复制好了'; toast('复制好了，先别删旧图标'); } else toast('没复制上。长按下面的文字，选“拷贝”'); };
  pg.querySelector('[data-in]').onclick = async () => { if (!t.value.trim()) return toast('先把进度贴进来'); const r = await slots.unpack(t.value); if (!r) return toast('这段进度不完整，请重新复制一次'); shut(); draw(); toast(r.bad ? `有 ${r.bad} 个存档没放进来，先别删旧图标` : r.add ? `搬好了，放进来 ${r.add} 个存档` : '这些存档这里已经有了'); };
}

// —— 导入单词 ——
// to: new 新课本存档 | ask 问放进哪个 | 存档编号（开始画面）| { S, save } 正在玩的存档，unit 有值就加进那个单元
const DR = 'xiaoren-import-draft'; const draft = v => { try { if (v === undefined) return JSON.parse(sessionStorage.getItem(DR)) || {}; if (v === null) sessionStorage.removeItem(DR); else sessionStorage.setItem(DR, JSON.stringify(v)); } catch { return {}; } };
let P = null;
export function importer(o = {}) { if (o.H) H = o.H; return new Promise(r => { P = { to: 'ask', ...o, fin: r }; const S = P.to?.S, d = draft(); P.text = d.text || ''; P.name = d.name || (P.unit ? '' : `第 ${(S?.un || []).reduce((a, u) => Math.max(a, u.id), 0) + 1} 单元`); words.openDict().catch(() => {}); write(); }); }
const quit = v => { const f = P?.fin; P = null; shut(); f?.(v || null); };
function write() {
  page('导入单词', `<div class="pg-b">${P.unit ? '' : '<label class="unm">单元名字<input id="hm-unit" maxlength="14" autocomplete="off"></label>'}<textarea id="hm-text" spellcheck="false" autocapitalize="off" autocorrect="off" aria-label="单词" placeholder="一行一个，例如：&#10;because 因为&#10;kitchen&#10;get up 起床&#10;&#10;只写英文也行，中文会自动补"></textarea><div class="pg-e" hidden></div></div><div class="pg-f"><button class="btn" data-cam>${ic.cam}<span>拍课本</span></button><button class="btn go" data-ok><span>下一步</span></button></div><input type="file" accept="image/*" hidden>`, () => quit());
  const t = pg.querySelector('textarea'), n = pg.querySelector('#hm-unit'), keep = () => { P.text = t.value; if (n) P.name = n.value; draft({ text: P.text, name: P.name }); }; t.value = P.text; if (n) n.value = P.name; t.oninput = () => { keep(); err(''); }; if (n) n.oninput = keep;
  const f = pg.querySelector('input[type=file]'); pg.querySelector('[data-cam]').onclick = () => { keep(); f.click(); }; f.onchange = () => { const L = [...f.files]; f.value = ''; if (L[0]) photo(L[0]); };
  pg.querySelector('[data-ok]').onclick = async () => { keep(); const b = pg.querySelector('[data-ok]'); b.disabled = true; let ok = true; try { await words.openDict(); } catch { ok = false; } if (!P || !pg) return; b.disabled = false; const r = words.parse(P.text); if (!r.items.length) return err(P.text.trim() ? '没有找到英文单词，检查一下再试' : '先写上单词，或者拍一下课本'); P.L = words.fill(r.items, H.W, H.SENT); P.cut = r.cut; P.left = r.left; P.off = !ok; check(); };
}
const err = t => { const e = pg?.querySelector('.pg-e'); if (e) { e.textContent = t; e.hidden = !t; } };
async function photo(file) {
  const u = URL.createObjectURL(file); page('正在看照片', `<div class="pg-b ph"><img alt="你拍的课本"><div class="bar"><i></i></div><div class="st">第一次要下载识别工具，大约 8 MB</div><small>照片只在这台手机里识别，不会上传</small></div>`, () => { P.oc = (P.oc || 0) + 1; URL.revokeObjectURL(u); write(); }); pg.querySelector('img').src = u; const id = P.oc = (P.oc || 0) + 1, me = pg;
  try { const o = await import('./ocr.js'); const r = await o.read(file, (k, t) => { if (pg !== me) return; me.querySelector('.bar i').style.width = k * 100 + '%'; if (t) me.querySelector('.st').textContent = t; }); if (!P || P.oc !== id || pg !== me) return; URL.revokeObjectURL(u); P.text = (P.text.trim() ? P.text.trim() + '\n' : '') + r.text; draft({ text: P.text, name: P.name }); write(); if (!/[A-Za-z]{2}/.test(r.text)) err('这张没认出英文。拍近一点、拍正、光亮一点再试，也可以直接打字'); else { err('认好了。先对着课本看一遍，再点下一步'); pg.querySelector('.pg-e').classList.add('good'); } }
  catch (e) { console.error(e); if (!P || P.oc !== id || pg !== me) return; URL.revokeObjectURL(u); write(); err('这台手机现在不能识别照片。可以直接打字，或者从别的地方复制过来粘贴'); }
}
const need = o => !o.off && (!o.zh || !o.src && !o.own || o.src === 'dict' || o.join);
function check() {
  const L = P.L; L.forEach((o, i) => { o.i ??= i; o.ask ??= need(o); }); L.sort((a, b) => b.ask - a.ask || a.i - b.i); const q = L.filter(o => o.ask).length;
  page('看一遍对不对', `<div class="pg-b"><div class="sum">${q ? `<b>${q} 个</b>请你看一下，其余的没问题` : `<b>${L.length} 个词</b>都整理好了`}${P.off ? '<br>词典没下载好，中文请自己写' : ''}${P.cut ? `<br>一次最多 ${words.MAX} 个，后面 ${P.cut} 个下次再导入` : ''}</div><div class="rows"></div></div><div class="pg-f"><button class="btn" data-add>${ic.plus}<span>加一个</span></button><button class="btn go" data-ok></button></div>`, write);
  const R = pg.querySelector('.rows'); for (const o of L) R.append(row(o)); count(); pg.querySelector('[data-add]').onclick = () => { const o = { w: '', zh: '', src: '', own: true, k: 'x', fix: [], off: false, ask: true, i: L.length }; L.unshift(o); const r = row(o); R.prepend(r); r.querySelector('input').focus(); count(); }; pg.querySelector('[data-ok]').onclick = commit;
}
const good = () => { const s = new Set(); return P.L.filter(o => { const k = o.w.trim().toLowerCase(); if (o.off || !k || !o.zh.trim() || !/^[a-z]/i.test(k) || s.has(k)) return false; s.add(k); return true; }); };
function count() { const n = good().length, m = P.L.filter(o => !o.off && o.w.trim() && !o.zh.trim()).length, b = pg.querySelector('[data-ok]'); b.innerHTML = `<span>${n ? `导入 ${n} 个${m ? `<small>${m} 个没中文，先不导入</small>` : ''}` : '还没有能导入的词'}</span>`; b.disabled = !n; }
function row(o) {
  const e = el(`<div class="rw"><div class="a"><input class="en" maxlength="40" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="英文"><input class="zh" maxlength="24" aria-label="中文" placeholder="写上中文"><button aria-label="去掉">${ic.x}</button></div><div class="b"></div></div>`), [en, zh] = e.querySelectorAll('input'), B = e.querySelector('.b'); en.value = o.w; zh.value = o.zh;
  const info = () => { const c = []; if (o.fix?.length && !o.own2) c.push(`<span>是不是</span>${o.fix.map(x => `<button data-f="${esc(x)}">${esc(x)}</button>`).join('')}`); else if (!o.zh.trim()) c.push('<span class="w">词库里没有，请写上中文</span>'); else if (!o.src && !o.own2) c.push('<span class="w">词库里没有，看看有没有拼错</span>'); else if (o.src === 'dict') c.push('<span class="w">词典里的意思，对照课本改一下</span>'); if (o.join) c.push('<button data-sp>拆成单个词</button>'); if (o.s) c.push(`<span class="s">${esc(o.s[0])}</span>`); B.innerHTML = c.join(''); e.classList.toggle('ask', !!need(o) && !o.own2); B.querySelectorAll('[data-f]').forEach(b => b.onclick = () => set(b.dataset.f)); const s = B.querySelector('[data-sp]'); if (s) s.onclick = () => { const T = words.fill(o.w.split(' ').map(w => ({ w, zh: '' })), H.W, H.SENT); T.forEach(t => { t.i = o.i; t.ask = o.ask; }); const k = P.L.indexOf(o); P.L.splice(k, 1, ...T); e.replaceWith(...T.map(row)); count(); }; };
  const set = w => { const [n] = words.fill([{ w, zh: o.own ? o.zh : '' }], H.W, H.SENT); Object.assign(o, { w: n.w, src: n.src, k: n.k, fix: n.fix, s: o.sOwn ? o.s : n.s, join: false }); if (!o.own) o.zh = n.zh; en.value = o.w; zh.value = o.zh; info(); count(); };
  en.onchange = () => set(en.value.replace(/[^A-Za-z'’ .-]/g, '').trim()); en.oninput = () => { o.w = en.value.trim(); count(); }; zh.oninput = () => { o.zh = zh.value.trim(); o.own = true; o.own2 = !!o.zh; if (o.zh) { o.src = o.src || 'own'; } info(); count(); };
  e.querySelector('.a button').onclick = () => { o.off = true; e.remove(); count(); }; info(); return e;
}
function commit() {
  const L = good(); if (!L.length) return; const T = P.to; if (T === 'new') return into(slots.create({ kind: 'book' }), L); if (typeof T === 'string' && T !== 'ask') return into(T, L);
  if (T === 'ask') { page('放进哪个存档？', `<div class="pg-b"><button class="ch" data-id="new">${ic.plus}<b>新的课本存档</b><small>和原来的进度分开</small></button>${slots.list().map(m => `<button class="ch" data-id="${esc(m.id)}"><span class="hm-f">${face(m)}</span><b>${esc(m.name)}</b><small>${info(m)}</small></button>`).join('')}</div>`, check); pg.querySelectorAll('.ch').forEach(b => b.onclick = () => into(b.dataset.id === 'new' ? slots.create({ kind: 'book' }) : b.dataset.id, L)); return; }
  const r = P.unit ? { id: P.unit, ...words.more(T.S, P.unit, L) } : words.addUnit(T.S, P.name, L); T.save?.(); draft(null); quit({ ...r, n: L.length });
}
function into(id, L) { const S = slots.read(id); if (!S) { toast('这个存档打不开'); return; } const r = words.addUnit(S, P.name, L); S.t = Date.now(); slots.write(id, S); draft(null); quit({ ...r, slot: id, n: L.length }); if (root) { view = 'top'; draw(); toast(`导入了 ${r.fresh} 个新词${r.same ? `，${r.same} 个以前就有` : ''}`); } }

// —— 游戏里：课本单元 ——  units({ S, save, H, learn(w), changed })
export function units(o) {
  H = o.H; const { S } = o; let open_ = null; const b = el('<div id="units"></div>'); app().append(b); const end = () => { b.remove(); o.closed?.(); };
  const d = () => {
    const U = S.un || [], u = U.find(x => x.id === open_); if (u) {
      const L = words.inUnit(S, u.id), p = words.prog(S, u.id); b.innerHTML = `<div class="un"><div class="uh"><button data-b aria-label="返回">${ic.back}</button><b>${esc(u.n)}</b><small>学会 ${p.n}/${p.all}</small><button class="tx" data-more>${ic.plus}加单词</button><button class="tx" data-del>${ic.bin}删除</button></div><div class="uw">${L.map((x, i) => `<button data-i="${i}" class="${S.w[x.w] ? 'ok' : ''}"><b class="en">${esc(x.w)}</b><small>${esc(x.zh)}</small>${S.w[x.w] ? ic.ok : ''}</button>`).join('')}</div></div>`;
      b.querySelectorAll('[data-i]').forEach(q => q.onclick = () => H.say?.(L[+q.dataset.i].w)); b.querySelector('[data-more]').onclick = async () => { const r = await importer({ to: o, unit: u.id }); if (r) o.changed?.(r); d(); }; b.querySelector('[data-del]').onclick = e => { const q = e.currentTarget; if (!q._k) { q._k = 1; q.classList.add('red'); q.innerHTML = ic.bin + '再点一下删除'; return; } words.dropUnit(S, u.id); o.save(); o.changed?.({}); open_ = null; d(); };
    } else {
      b.innerHTML = `<div class="un"><div class="uh"><b>课本单词</b><small>${U.length ? '点一个单元，先学它' : ''}</small><button class="tx go" data-new>${ic.plus}导入新单元</button><button data-x aria-label="关闭">${ic.x}</button></div>${U.length ? `<div class="ul">${U.map(x => { const p = words.prog(S, x.id); return `<div class="u1 ${S.cu === x.id ? 'on' : ''}"><button data-u="${x.id}"><b>${esc(x.n)}</b><span class="pb"><i style="width:${p.all ? p.n / p.all * 100 : 0}%"></i></span><small>${p.n}/${p.all}${S.cu === x.id ? '　正在学' : p.n === p.all ? '　学完了' : ''}</small></button><button data-v="${x.id}">看单词</button></div>`; }).join('')}</div>` : `<div class="ue"><p>把课本里的单词放进来，居民会带着你学，对战和复习也会用到它们。</p></div>`}</div>`;
      b.querySelector('[data-x]').onclick = () => { H.sfx?.tap?.(); end(); }; b.querySelector('[data-new]').onclick = async () => { const r = await importer({ to: o }); if (r) o.changed?.(r); d(); }; b.querySelectorAll('[data-u]').forEach(q => q.onclick = () => { S.cu = +q.dataset.u; o.save(); o.changed?.({}); H.sfx?.pop?.(); d(); }); b.querySelectorAll('[data-v]').forEach(q => q.onclick = () => { open_ = +q.dataset.v; H.sfx?.tap?.(); d(); });
    } const k = b.querySelector('[data-b]'); if (k) k.onclick = () => { open_ = null; d(); }; b.onclick = e => { if (e.target === b) end(); };
  }; d(); return end;
}
