// 画面的最后一道：光晕、调色、浮尘、小特效，和自动保持流畅。
// 每帧：场景 → 水和玻璃、特效（同一块多重采样的画布）→ 1/4 取亮处 → 1/8 横糊、竖糊 → 一遍合成。全屏一共 4 遍，再加要先数清楚（手机撑不住）
import * as T from './three.js'; import { grab } from './get.js';
const VS = `varying vec2 v; void main(){ v=position.xy*.5+.5; gl_Position=vec4(position.xy,0.,1.); }`;
export const SOFT = { value: 0 }; // 远处的东西读贴图的小图，变柔一点（不用另外画景深）；地图和小图里关掉
// 每个地方的调子：b 光晕，k 对比，w 冷暖分开多少，s 鲜艳，sun 阳光的晕，v 四角压暗，d 浮尘多亮，far 从多远开始变柔到多远，dc 浮尘颜色，pc 落地的尘土
const TONE = {
  kitchen: { b: .62, k: .30, w: 1, s: 1.14, sun: 1, v: .20, d: 1, soft: 2.2 },
  living: { b: .50, k: .28, w: 1, s: 1.12, sun: .45, v: .20, d: .8, soft: 1.6 },
  garden: { b: .42, k: .24, w: .75, s: 1.08, sun: .9, v: .16, d: .7, soft: 1.3 },
  bath: { b: .42, k: .26, w: .7, s: 1.10, sun: .4, v: .16, d: .35, soft: 1.3 },
  bedroom: { b: .75, k: .16, w: .25, s: 1.08, sun: 0, v: .22, d: .22, soft: 1.3, dc: [.62, .72, 1], pc: '#8f96b8' },
  study: { b: .70, k: .22, w: .8, s: 1.08, sun: .55, v: .22, d: .8, soft: 1.3, dc: [1, .78, .48], pc: '#e8c8a0' },
  toytown: { b: .60, k: .24, w: .9, s: 1.10, sun: .5, v: .20, d: .7, soft: 1.5, pc: '#e8d4b4' },
  diner: { b: .52, k: .24, w: .9, s: 1.08, sun: .25, v: .20, d: .45, soft: 1, pc: '#e8d4b4' },
  citybus: { b: .36, k: .24, w: .7, s: 1.08, sun: .3, v: .16, d: .25, soft: 1 }
};
const NUM = ['b', 'k', 'w', 's', 'sun', 'v', 'd', 'soft'], RES = [1, .85, .72, .6], tv = new T.Vector2(), t3 = new T.Vector3(), damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));
const extra = new T.Group(), all = new T.Scene(); extra.renderOrder = 50; all.matrixWorldAutoUpdate = false; // all：水和玻璃、特效、水花放一起画，少搬一次画面
let R, GU, U, LIT, FOG, rt, a, b, c, S, C, Q, M, dust, place = 'kitchen', cur = { ...TONE.kitchen }, raw = false, lvl = 0, W = 0, H = 0, fx = [], lib = null, steam = null, sun = 0;
export function setup(r, e) {
  R = r; ({ GU, LIT, FOG } = e); const o = { depthBuffer: false, stencilBuffer: false, type: T.UnsignedByteType, generateMipmaps: false }, px = () => ({ value: new T.Vector2() }); rt = new T.WebGLRenderTarget(4, 4, { ...o, depthBuffer: true, stencilBuffer: true, samples: 4, resolveDepthBuffer: false, resolveStencilBuffer: false }); a = new T.WebGLRenderTarget(1, 1, o); b = new T.WebGLRenderTarget(1, 1, o); c = new T.WebGLRenderTarget(1, 1, o);
  S = new T.Scene(); C = new T.Camera(); const g = new T.BufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3)); Q = new T.Mesh(g); Q.frustumCulled = false; S.add(Q);
  const mat = (u, f) => new T.ShaderMaterial({ depthTest: false, depthWrite: false, uniforms: u, vertexShader: VS, fragmentShader: 'varying vec2 v; uniform sampler2D t; ' + f }), blur = `uniform vec2 p; void main(){ vec3 c=texture2D(t,v).rgb*.2; c+=(texture2D(t,v+p*1.4).rgb+texture2D(t,v-p*1.4).rgb)*.2; c+=(texture2D(t,v+p*3.4).rgb+texture2D(t,v-p*3.4).rgb)*.13; c+=(texture2D(t,v+p*5.6).rgb+texture2D(t,v-p*5.6).rgb)*.07; gl_FragColor=vec4(c,1.); }`;
  U = { uSun2: { value: new T.Vector2() }, uAs: { value: 1 } }; for (const k of NUM) U['u_' + k] = { value: 0 };
  M = { pick: mat({ t: { value: rt.texture }, p: px() }, `uniform vec2 p; vec3 k(vec2 u){ vec3 c=texture2D(t,u).rgb; return c*smoothstep(.78,.97,dot(c,vec3(.3,.59,.11))); } void main(){ gl_FragColor=vec4((k(v+p)+k(v-p)+k(v+vec2(p.x,-p.y))+k(v+vec2(-p.x,p.y)))*.25,1.); }`),
    bx: mat({ t: { value: a.texture }, p: px() }, blur), by: mat({ t: { value: b.texture }, p: px() }, blur), raw: mat({ t: { value: rt.texture } }, 'void main(){ gl_FragColor=texture2D(t,v); }'),
    full: mat({ t: { value: rt.texture }, tB: { value: c.texture }, ...U }, `uniform sampler2D tB; uniform vec2 uSun2; uniform float uAs,u_b,u_k,u_w,u_s,u_sun,u_v; float hs(vec2 q){ return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453); }
      void main(){ vec3 c=texture2D(t,v).rgb,g=texture2D(tB,v).rgb; c=1.-(1.-c)*(1.-g*u_b); float l=dot(c,vec3(.3,.59,.11)); c=mix(c,c*c*(3.-2.*c),u_k); c*=mix(vec3(1.),mix(vec3(.93,.98,1.10),vec3(1.075,1.03,.955),smoothstep(.12,.72,l)),u_w); // 暗处偏冷、亮处偏暖
        float y=dot(c,vec3(.3,.59,.11)); c=y+(c-y)*u_s; vec2 q=(v-uSun2)*vec2(uAs,1.); c=1.-(1.-clamp(c,0.,1.))*(1.-vec3(.26,.208,.13)*exp(-dot(q,q)*1.1)*u_sun); vec2 w=v-vec2(.5,.48); c*=1.-u_v*smoothstep(.16,.47,dot(w,w)); gl_FragColor=vec4(c+(hs(gl_FragCoord.xy)-.5)/255.,1.); }`) };
  dust = motes(); extra.add(dust);
}
// 阳光里的浮尘：跟着人走的一小团
function motes(n = 110) { const P = new Float32Array(n * 3).map(Math.random), K = new Float32Array(n).map(Math.random), g = new T.BufferGeometry(); g.setAttribute('position', new T.BufferAttribute(P, 3)); g.setAttribute('s', new T.BufferAttribute(K, 1));
  const m = new T.Points(g, new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { uT: { value: 0 }, uC: { value: new T.Vector3() }, uH: { value: 800 }, uK: { value: 1 }, uL: { value: new T.Vector3(0, 1, 0) }, uCo: { value: new T.Vector3(1, .9, .7) } },
    vertexShader: `attribute float s; uniform float uT,uH,uK; uniform vec3 uC,uL; varying float o; void main(){ vec3 B=vec3(26.,9.,26.); vec3 p=position*B+vec3(sin(uT*.13+s*40.),sin(uT*.17+s*23.)*.7+uT*.05,cos(uT*.11+s*31.))*1.3; p=mod(p-uC,B)-B*.5+uC; p.y+=2.6; vec4 v=viewMatrix*vec4(p,1.); gl_Position=projectionMatrix*v; float d=-v.z; gl_PointSize=clamp((.022+.05*s*s)*uH*projectionMatrix[1][1]*.5/d,1.,26.); vec3 e=normalize(cameraPosition-p); float f=pow(max(dot(-e,uL),0.),2.); o=uK*(.16+.55*f)*(.55+.45*sin(uT*(.6+s)+s*50.))*smoothstep(1.,3.5,d)*smoothstep(24.,10.,d)*smoothstep(-.7,.1,p.y-uC.y); }`,
    fragmentShader: `uniform vec3 uCo; varying float o; void main(){ float r=length(gl_PointCoord-.5)*2.; float a=smoothstep(1.,.15,r); gl_FragColor=vec4(uCo*a*a*o,1.); }` })); m.frustumCulled = false; m.visible = false; return m; }
// 每帧先说在哪、镜头什么样。mode：play 走动；still 选人、对战（不要浮尘）；map 地图（不要远处变柔）
export function step(dt, name, mode, cam, at) {
  const t = TONE[name] || TONE.living, home = n => n === 'kitchen' || n === 'living', cut = name !== place && !(home(name) && home(place)); place = name; for (const k of NUM) cur[k] = cut || !dt ? t[k] : damp(cur[k], t[k], 3, dt);
  const dark = name === 'living' ? FOG.uNight.value : Math.abs(FOG.uDk.value) * +!TONE[name]?.dc, m = mode === 'map'; for (const k of NUM) U['u_' + k].value = cur[k]; U.u_w.value *= 1 - .8 * dark; U.u_k.value *= 1 - .4 * dark; SOFT.value = m ? 0 : cur.soft;
  t3.copy(LIT.uSun.value).multiplyScalar(200).add(cam.position).applyMatrix4(cam.matrixWorldInverse); const on = Math.max(0, -t3.z / 200); t3.applyMatrix4(cam.projectionMatrix); U.uSun2.value.set(t3.x * .5 + .5, t3.y * .5 + .5); U.u_sun.value = m || !(on > 0) ? 0 : cur.sun * on * (1 - dark); if (m) U.u_v.value *= .5;
  dust.visible = mode === 'play' && !!at; if (dust.visible) { const u = dust.material.uniforms; u.uT.value += dt; u.uC.value.copy(at); u.uL.value.copy(LIT.uSun.value); u.uK.value = cur.d * (1 - .85 * dark); u.uCo.value.set(...(t.dc || [1, .9, .7])); u.uH.value = H; }
  if (steam) { steam.group.visible = name === 'kitchen' && mode !== 'map'; if (steam.group.visible) steam.update(dt); }
  for (let i = fx.length - 1; i >= 0; i--) { const f = fx[i]; f.f.update(dt); f.f.group.visible = !m; if ((f.t += dt) > f.end || f.f.finished) { f.f.group.removeFromParent(); f.f.dispose(); fx.splice(i, 1); } }
}
const go = (m, to) => { Q.material = m; R.setRenderTarget(to); R.render(S, C); };
function fit() { R.getDrawingBufferSize(tv); const k = raw ? 1 : RES[lvl], w = Math.max(1, Math.floor(tv.x * k)), h = Math.max(1, Math.floor(tv.y * k)); if (w === W && h === H) return; W = w; H = h; rt.setSize(w, h); const q = (t, k) => t.setSize(Math.max(1, Math.round(w / k)), Math.max(1, Math.round(h / k))); if (!raw) { q(a, 4); q(b, 8); q(c, 8); } M.pick.uniforms.p.value.set(1 / w, 1 / h); M.bx.uniforms.p.value.set(1 / b.width, 0); M.by.uniforms.p.value.set(0, 1 / b.height); U.uAs.value = w / h; }
const solid = o => { if (o.isGroup && !o.renderOrder) o.renderOrder = 100; if (!o.visible) return false; for (const m of [o.material].flat()) if (m && !m.transparent) return true; let s = false; for (const k of o.children) if (solid(k)) s = true; return s; };
export function draw(scene, clear, top, cam) {
  fit(); const e = !raw && extra.children.some(q => q.visible); R.setRenderTarget(rt); R.autoClear = true; R.render(scene, cam); GU.uFb.value = rt.texture; GU.uRes.value.set(W, H); R.autoClear = false;
  if (top) { let two = false; for (const k of top.children) if (solid(k)) two = true; if (clear.matrixWorldAutoUpdate) clear.updateMatrixWorld(); if (top.matrixWorldAutoUpdate) top.updateMatrixWorld(); if (e) extra.updateMatrixWorld(); top.isGroup = true; top.renderOrder = 100; /* 水花、轮廓排在玻璃后面 */ all.children = two ? [clear] : [clear, top]; if (e) all.children.push(extra); if (all.children.some(q => q.visible)) R.render(all, cam); if (two) R.render(top, cam); all.children = []; }
  if (!raw) { go(M.pick, a); go(M.bx, b); go(M.by, c); } go(raw ? M.raw : M.full, null); R.autoClear = true;
}
// 拍小图：不调色、不虚远处，照样有平滑的边
export const photo = f => { const s = SOFT.value; raw = true; SOFT.value = 0; try { return f(); } finally { raw = false; SOFT.value = s; } };
// 加载时先画一遍，进去就不用现编着色器
export function warm(kit, cam) { step(0, 'kitchen', 'play', cam, cam.position); draw(kit.scene, kit.clear, kit.top, cam); }
// ———— 特效（00GameDevs-VFX-Library，MIT）：单独一个文件，进游戏后才下；没下到就少几缕烟，不影响玩
const PUFF = { value: .75 }; // 烟尘提亮多少：白天要白，夜里的卧室别发亮
const toScreen = g => g.traverse(m => { for (const q of [m.material].flat()) if (q?.fragmentShader?.includes('#include <colorspace_fragment>')) { q.fragmentShader = q.fragmentShader.replace('#include <colorspace_fragment>', 'gl_FragColor.rgb=pow(max(gl_FragColor.rgb,0.),vec3(.4545)); gl_FragColor.rgb*=mix(1.,.95/max(max(gl_FragColor.r,gl_FragColor.g),max(gl_FragColor.b,.2)),uPf);'); q.fragmentShader = 'uniform float uPf;\n' + q.fragmentShader; q.uniforms.uPf = PUFF; q.needsUpdate = true; } }); // 库输出的是线性颜色，这里直接出屏幕颜色，不补白烟会发黑
const make = (k, o) => { const f = lib[k](o); if (k !== 'ring') toScreen(f.group); return f; };
export async function effects() { if (lib) return; let m; try { m = (await grab('vfx', 2)).default(T); } catch { return; } lib = m; steam = make('steam', { size: 1, color: '#ffffff', density: .5, speed: .5 }); steam.group.position.set(6.6, 4.4, -15.6); steam.group.scale.setScalar(2.6); steam.group.visible = false; extra.add(steam.group);
  // 三样各留一份不拆，着色器就一直在；先编好再用
  const s = new T.Scene(), c = new T.PerspectiveCamera(); keep = ['puff', 'ring'].map(k => make(k, { size: 1 })); keep.forEach(f => { f.update(.3); s.add(f.group); }); const g = make('steam', { size: 1 }); g.update(.3); s.add(g.group); keep.push(g); c.position.z = 6; const old = R.getRenderTarget(); R.setRenderTarget(rt); try { await R.compileAsync(s, c); } catch {} R.setRenderTarget(old); keep.forEach(f => f.group.removeFromParent()); ready = true; }
let keep = null, ready = false;
function boom(k, o, x, y, z, s, end) { if (!ready || fx.length > 5) return; PUFF.value = place === 'bedroom' ? .1 : .75; const f = make(k, { size: 1, ...o }); f.group.position.set(x, y, z); f.group.scale.setScalar(s); extra.add(f.group); fx.push({ f, t: 0, end }); }
export const land = (x, y, z, v) => { if (v > 4) boom('puff', { color: TONE[place]?.pc || '#fff3e0', density: .3, speed: 1.6 }, x, y + .12, z, Math.min(.9, .45 + v * .025), .8); };
export const ring = (x, y, z, s = 1.15) => boom('ring', { color: '#ffc24a', detail: 1.4 }, x, y + .06, z, s, 3);
// ———— 流畅度：只看实际帧数，从不为了量它停住画面。慢了先降到最轻看有没有变快：变快＝画面太重，再一档一档升回能稳住的清晰度；
// 没变快＝手机在限速（省电模式、网页没被点过，都会压到 30 帧），马上恢复清晰，过一阵再看。只改画布里那一块的大小，不动网页画布、不重新编译
const ts = []; let seen = 0, tick = 0, probe = 0, rest = 0, best = 0, pause = 20000, climbed = false; const wipe = () => { ts.length = 0; seen = tick = 0; }, to = n => { lvl = n; wipe(); };
function judge(f) { if (seen < 2500) return;
  if (probe) { const was = probe; probe = 0; if (f > was * 1.15) { best = 0; return; } to(0); rest = pause; pause *= 2; return; }
  if (f < 50) { if (rest > 0) return; if (lvl === 0 && !climbed) { probe = f; to(3); } else if (lvl < 3) { best = lvl + 1; to(best); } climbed = false; } // 升上去又慢了：退回来，以后不再试
  else if (lvl > best && f > 56 && seen > 4000) { to(lvl - 1); climbed = true; } }
export function pace(ms, on) { rest -= ms; if (!on || ms > 250) return wipe(); if (!(ms > 0)) return; ts.push(ms); if (ts.length > 90) ts.shift(); seen += ms; tick += ms; if (tick < 500 || ts.length < 8) return; tick = 0; judge(1000 / (ts.reduce((p, q) => p + q, 0) / ts.length)); }
export const info = () => ({ lvl, probe, rest: Math.round(rest), W, H, place, ready, fx: fx.length, tone: cur, extra, dust, get lib() { return lib; } });
document.addEventListener('visibilitychange', wipe);
