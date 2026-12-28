// 厨房里的真人大人物：身体、骨架、手脚动作和材质。她在做什么由 kit.js 之外的 cook.js 决定
import { T, load, geom, FOG, LIT, flatten, blob, lerp } from './engine.js';
const V = (x = 0, y = 0, z = 0) => new T.Vector3(x, y, z), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), TAU = Math.PI * 2;
let DATA = null, FL_ = ''; export const loadMum = async () => { DATA = await load('mumd'); };
const tex = u => { const t = new T.Texture(); t.flipY = false; t.generateMipmaps = true; t.minFilter = T.LinearMipmapLinearFilter; t.anisotropy = 4; const i = new Image(); t.ok = new Promise(r => { i.onload = () => { t.image = i; t.needsUpdate = true; r(); }; }); i.src = u; return t; };
const SK = `attribute vec4 col,bi,bw; uniform mat4 uB[24]; mat4 sk(){ return uB[int(bi.x+.5)]*bw.x+uB[int(bi.y+.5)]*bw.y+uB[int(bi.z+.5)]*bw.z+uB[int(bi.w+.5)]*bw.w; }`;
// 材质号：0 普通 1 亮光 4 手 5 脸 6 毛衣 7 布 8 头发 9 牛仔 10 眼睛
const FS = `uniform sampler2D tH,tB; uniform float uLid,uLidY; uniform vec3 uSkin; varying vec3 vO,vNo; varying vec2 vU;
 float h3(vec3 p){ p=fract(p*vec3(.1031,.1030,.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
 float n3(vec3 p){ vec3 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
 vec3 bump(vec3 n,float h,float k){ vec3 dx=dFdx(vW),dy=dFdy(vW); vec3 r1=cross(dy,n),r2=cross(n,dx); float d=dot(dx,r1); vec3 g=sign(d)*(dFdx(h)*r1+dFdy(h)*r2)*k; return normalize(max(abs(d),1e-7)*n-g); }
 float fd(vec2 q){ vec2 w=fwidth(q); return 1.-smoothstep(.22,.6,max(w.x,w.y)); }
 vec2 tri(vec3 p,vec3 n){ vec3 a=abs(n); return a.y>a.x&&a.y>a.z?p.xz:a.x>a.z?p.zy:p.xy; }
 float knit(vec2 q){ q*=vec2(1.55,2.1); float c=floor(q.x); float u=fract(q.x)-.5; float y=q.y+abs(u)*1.1; float r=fract(y)-.5; float s=sqrt(max(0.,1.-r*r*3.4))*(1.-smoothstep(.30,.5,abs(u))*.75)*smoothstep(.0,.12,abs(u)+.05); return s; }`;
export function mumMat() {
  const B = { value: Array.from({ length: 24 }, () => new T.Matrix4()) }, U = { ...FOG, ...LIT, uPale: { value: 0 }, uA: { value: 1 }, uB: B, uSee: { value: 1 }, tH: { value: tex(DATA.meta.hand) }, tB: { value: tex(DATA.meta.hh) }, uLid: { value: 0 }, uLidY: { value: 0 }, uSkin: { value: V(.56, .24, .15) } };
  const m = new T.ShaderMaterial({ uniforms: U, vertexShader: `${SK} varying vec4 vC; varying vec3 vN,vW,vO,vNo; varying vec2 vU; void main(){ vC=col/255.; vO=position; vNo=normal; vU=uv*16.; mat4 k=sk(); vN=normalize(mat3(k)*normal); vec4 w=k*vec4(position,1.); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }`, fragmentShader: `varying vec4 vC; varying vec3 vN,vW; uniform float uLit,uPale,uA,uSee; uniform vec3 uSun,uSunC,uSky,uGnd,uWarm; ${FOGF()} ${FS}
 vec3 nt(vec3 c){ float x=min(c.r,min(c.g,c.b)); float o=x<.08?x-6.25*x*x:.04; c-=o; float p=max(c.r,max(c.g,c.b)); if(p>=.76){ float d=.24; float n=1.-d*d/(p+d-.76); c*=n/p; float g=1.-1./(.15*(p-n)+1.); c=mix(c,vec3(n),g);} return c; }
 void main(){ if(uSee<.995){ vec2 g=mod(floor(gl_FragCoord.xy),4.); if(uSee<fract((g.x+g.y*2.)*.4375+g.x*g.y*.3125)+.02) discard; }
  float id=floor(vC.a*255.+.5),D=distance(cameraPosition,vW); vec3 a=pow(vC.rgb,vec3(2.2)),n=normalize(vN),v=normalize(cameraPosition-vW),n0=n; float sp=0.,sh=40.,rim=.16,skin=0.; float k1=smoothstep(70.,12.,D),k2=smoothstep(30.,6.,D);
  if(id>3.5&&id<4.5){ skin=1.; vec3 t=texture2D(tH,vU).rgb; a*=pow(t,vec3(2.2))*1.12; n=bump(n,texture2D(tB,vU).r,.30*k1); sp=.16; sh=26.; }
  else if(id>4.5&&id<5.5){ skin=1.; float f=n3(vO*9.)*.5+n3(vO*21.)*.5; a*=1.+(f-.5)*.10*k1; n=bump(n,f,.02*k2); sp=.13; sh=22.; }
  else if(id>5.5&&id<6.5){ vec2 q=tri(vO,vNo); float kf=k1*fd(q*vec2(1.55,2.1)); float h=mix(.62,knit(q),kf); a*=mix(.62,1.12,h); a*=1.+(n3(vO*14.)-.5)*.22*k2; n=bump(n,h,.16*kf); rim=.3; }
  else if(id>6.5&&id<7.5){ vec2 q=tri(vO,vNo)*7.; float h=sin(q.x*6.28)*sin(q.y*6.28)*fd(q*1.6); a*=1.+h*.03*k2+(n3(vO*.8)-.5)*.12+(n3(vO*vec3(17.,3.,17.))-.5)*.12*k2+(n3(vO*vec3(4.,19.,4.))-.5)*.12*k2; n=bump(n,n3(vO*1.3)*3.+h*.12,.02+.03*k2); rim=.22; }
  else if(id>7.5&&id<8.5){ vec3 q=vO; float w=n3(q*.7)*1.6; float s=n3(vec3(q.x*6.+w*2.,q.y*.9+w,q.z*6.))*.6+n3(vec3(q.x*15.+w*3.,q.y*1.4,q.z*15.))*.4; a*=mix(1.,.55+s*.95,k1); n=bump(n,s,.09*k1); vec3 T1=normalize(cross(n0,vec3(1.,0.,.15))); vec3 hh=normalize(uSun+v); float th=dot(T1,hh); a+=vec3(.20,.10,.05)*pow(max(0.,1.-th*th),24.)*.5*uLit*(.4+s); rim=.2; }
  else if(id>8.5&&id<9.5){ vec2 q=tri(vO,vNo); float tw=.5+sin((q.x+q.y)*44.)*.5*fd(q*14.); float f=n3(vO*vec3(5.,1.2,5.)); a*=1.+(tw-.5)*.22*k2+(f-.5)*.35*k1; a+=vec3(.05,.07,.09)*smoothstep(.55,.9,n3(vO*vec3(.35,.18,.35)+7.)); n=bump(n,n3(vO*vec3(1.1,.5,1.1)),.22); rim=.2; }
  else if(id>9.5){ sp=1.3; sh=140.; if(vO.y>uLidY+1.35-uLid*3.){ a=uSkin; sp=.1; sh=22.; skin=1.; } else a*=.72+.28*smoothstep(1.5,.2,vO.y-uLidY+.0); }
  else if(id>.5&&id<1.5) sp=.30;
  float w=dot(n,uSun)*.5+.5; w=w*w; vec3 l=uSunC*w*uLit; if(skin>.5){ float q=dot(n,uSun)*.5+.5; l=uSunC*vec3(pow(q,1.35),pow(q,1.95),pow(q,2.15))*uLit; } l+=mix(uGnd,uSky,n.y*.5+.5)*.72+uWarm*(.55+.45*n.y);
  vec3 c=a*l; float r=pow(1.-max(dot(n,v),0.),3.); c+=r*rim*(uSky+vec3(.3,.18,.1))*(.4+a); if(skin>.5) c+=r*vec3(.16,.05,.02); if(sp>0.){ vec3 h=normalize(uSun+v); c+=uLit*uSunC*(pow(max(dot(n,h),0.),sh)*sp); }
  c=nt(c); c=pow(max(c,0.),vec3(1./2.2)); gl_FragColor=vec4(fog(pale(c,uPale),vW),uA); }` });
  const M4 = { value: new T.Matrix4() }, bd = { value: new T.Vector4(0, 0, 0, 0) };   // 影子：落在砧板上的那部分抬高一点
  const s = new T.ShaderMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, stencilWrite: true, stencilRef: 1, stencilFunc: T.NotEqualStencilFunc, stencilZPass: T.ReplaceStencilOp, uniforms: { uB: B, uL: LIT.uSun, uR: bd, uSee: U.uSee }, vertexShader: `${SK} uniform vec3 uL; uniform vec4 uR; varying vec3 w; varying float up; void main(){ vec4 p=sk()*vec4(position,1.); up=p.y; float y=.02; vec3 q=p.xyz-uL*((p.y-y)/uL.y); vec3 r=p.xyz-uL*((p.y-.93)/uL.y); if(r.x>uR.x&&r.x<uR.y&&r.z>uR.z&&r.z<uR.w) q=r; w=q; gl_Position=projectionMatrix*viewMatrix*vec4(q,1.); }`, fragmentShader: `varying vec3 w; varying float up; uniform float uSee; void main(){ if(w.z>6.9||up<.5||uSee<.6) discard; gl_FragColor=vec4(.165,.07,.03,.3); }` });
  return { m, s, B: B.value, U, bd: bd.value };
}
const FOGF = () => `uniform vec3 uFog; uniform vec2 uNF; uniform float uT,uNight,uDk; uniform vec4 uLp,uLq; vec3 pale(vec3 c,float k){ float g=dot(c,vec3(.3,.55,.15)); return mix(c,vec3(g*.80+.17,g*.80+.165,g*.80+.205),k*.8); } vec3 fog(vec3 c,vec3 w){ float d=distance(w,cameraPosition); c=mix(c,uFog,smoothstep(uNF.x,uNF.y,d)*.92); if(abs(uDk)>.001&&(uDk>0.)==(w.y>-9.)){ float a=distance(w,uLp.xyz)/uLp.w,b=uLq.w>0.?distance(w,uLq.xyz)/uLq.w:9.; float l=exp(-a*a*1.6)+exp(-b*b*1.6); c*=mix(vec3(1.),vec3(.13,.16,.30)+vec3(1.,.86,.62)*min(l,1.),abs(uDk)); } return c*mix(vec3(1.),vec3(.30,.36,.62),uNight*step(w.y,-1.)); }`;
const q1 = new T.Quaternion(), q2 = new T.Quaternion(), e1 = new T.Euler(), a1 = V(), a2 = V(), a3 = V(), a4 = V(), b1 = V(), b2 = V(), b3 = V(), one = V(1, 1, 1), m1 = new T.Matrix4(), m2 = new T.Matrix4(), m3 = new T.Matrix4();
const basis = (M, d, pole) => { b1.copy(d).normalize(); b2.copy(pole).addScaledVector(b1, -pole.dot(b1)).normalize(); b3.crossVectors(b1, b2); return M.makeBasis(b1, b2, b3); };
const CI = new T.Matrix4(), CQ = new T.Quaternion();
// 坐标：模型自己的，面朝 -z（朝台面），y=0 是台面高
export class Mum {
  constructor(scene) {
    const d = DATA.meta, buf = DATA.buf, uv = d.huv, g = geom({ ...d, uv }, buf), u8 = ([o, l]) => buf.slice(o, o + l), n = d.nv, I = u8(d.bi), W = u8(d.bw), pk = a => { const o = new Uint8Array(n * 4); for (let i = 0; i < n; i++) for (let k = 0; k < 4; k++) o[i * 4 + k] = a[i * 4 + k]; return o; };
    g.setAttribute('bi', new T.BufferAttribute(pk(I), 4, false)); g.setAttribute('bw', new T.BufferAttribute(pk(W), 4, true));
    this.mat = mumMat(); this.mesh = new T.Mesh(g, this.mat.m); this.sh = new T.Mesh(g, this.mat.s); for (const m of [this.mesh, this.sh]) { m.frustumCulled = false; m.matrixAutoUpdate = false; scene.add(m); } this.sh.renderOrder = 2; this.blob = blob(1); scene.add(this.blob);
    this.b = d.bones.map(([k, p, v]) => ({ n: k, p, v: V(...v), w: this.mat.B[0] })); this.b.forEach((b, i) => b.w = this.mat.B[i]); this.ix = Object.fromEntries(this.b.map((b, i) => [b.n, i])); const J = k => this.b[this.ix[k]].v; this.J = J;
    this.mat.U.uLidY.value = (J('eoL').y + J('eoR').y) / 2;
    const chain = (a, b, c, pole) => { const u = J(b).clone().sub(J(a)), l = J(c).clone().sub(J(b)), q = pole.clone(); return { a: J(a), b: J(b), c: J(c), L1: u.length(), L2: l.length(), iu: basis(new T.Matrix4(), u, q).clone().invert(), il: basis(new T.Matrix4(), l, q).clone().invert(), pole: q }; };
    this.arm = { L: chain('uaL', 'faL', 'haL', V(-1, -.35, .25)), R: chain('uaR', 'faR', 'haR', V(1, -.35, .25)) }; this.leg = { L: chain('thL', 'shL', 'ftL', V(0, 0, -1)), R: chain('thR', 'shR', 'ftR', V(0, 0, -1)) };
    // 目标和当前：手的位置（模型坐标）、手的转动（相对握姿）、垂手程度；胸、脖子、头
    this.x = 0; this.z = 0; this.yaw = 0; this.y = 0; this.v = 0; this.ph = 0; this.t = Math.random() * 9; this.vis = true;
    this.c = { L: J('haL').clone(), R: J('haR').clone(), qL: V(), qR: V(), fL: 0, fR: 0, ch: V(), hd: V(), rt: V(), eo: V(), mo: 0, lid: 0, br: 0, kn: 1 }; this.g = { L: J('haL').clone(), R: J('haR').clone(), qL: V(), qR: V(), fL: 0, fR: 0, ch: V(), hd: V(), rt: V(), eo: V(), mo: 0, br: 0 }; this.k = 7; this.kh = 9; this.look = null; this.blink = 2; this.talk = 0; this.chop = 0; this.chopT = 0; this.M = new T.Matrix4();
    this.update(.001);
  }
  // 手自然垂下：摆臂
  hang(s) { const q = s === 'L' ? -1 : 1; this.g[s].set(q * 10.2, -5.6, 13.4); this.g['f' + s] = 1; this.g['q' + s].set(0, 0, 0); }
  work(s) { this.g[s].copy(this.J('ha' + s)); this.g['f' + s] = 0; this.g['q' + s].set(0, 0, 0); }
  update(dt) {
    this.t += dt; const t = this.t, c = this.c, g = this.g, ix = this.ix, B = this.b, e = k => 1 - Math.exp(-k * dt); this.mesh.visible = this.sh.visible = this.blob.visible = this.vis; if (!this.vis) return;
    c.L.lerp(g.L, e(this.kh)); c.R.lerp(g.R, e(this.kh)); c.qL.lerp(g.qL, e(this.kh)); c.qR.lerp(g.qR, e(this.kh)); c.fL = lerp(c.fL, g.fL, e(this.kh)); c.fR = lerp(c.fR, g.fR, e(this.kh)); c.ch.lerp(g.ch, e(this.k)); c.rt.lerp(g.rt, e(this.k)); c.mo = lerp(c.mo, g.mo, e(12)); c.br = lerp(c.br, g.br, e(8));
    const w = clamp(this.v / 10, 0, 1), st = 34; this.ph = (this.ph + this.v * dt / st) % 1; const s1 = Math.sin(this.ph * TAU), s2 = Math.cos(this.ph * TAU * 2);
    // 整个人
    m1.makeTranslation(this.x, this.y + (s2 * .55 - .75) * w - .25, this.z); m2.makeRotationY(this.yaw); m1.multiply(m2); m2.makeTranslation(0, 0, 13.5 * -1); this.M.copy(m1).multiply(m2); const M = this.M;
    const set = (k, par, rx, ry, rz, tx = 0, ty = 0, tz = 0) => { const b = B[ix[k]]; q1.setFromEuler(e1.set(rx, ry, rz, 'YXZ')); m1.compose(a1.set(b.v.x + tx, b.v.y + ty, b.v.z + tz), q1, one); m1.multiply(m2.makeTranslation(-b.v.x, -b.v.y, -b.v.z)); b.w.multiplyMatrices(par, m1); return b.w; };
    const br = Math.sin(t * 1.5) * .008, root = set('root', M, c.rt.x, c.rt.y + s1 * .06 * w, s1 * .02 * w), chest = set('chest', root, c.ch.x + br, c.ch.y - s1 * .11 * w + Math.sin(t * .7) * .012, c.ch.z);
    // 看：先算要转多少，脖子分三成，头七成，眼睛补一点
    let gx = g.hd.x, gy = g.hd.y; if (this.look) { m3.copy(chest).invert(); a2.copy(this.look).applyMatrix4(m3).sub(this.J('head')); a2.y -= 2; gy = clamp(Math.atan2(-a2.x, -a2.z), -1.1, 1.1); gx = clamp(Math.atan2(a2.y, Math.hypot(a2.x, a2.z)), -1.02, .5) + .42; }
    c.hd.x = lerp(c.hd.x, gx, e(5)); c.hd.y = lerp(c.hd.y, gy, e(5)); c.hd.z = lerp(c.hd.z, g.hd.z, e(5)); c.eo.x = lerp(c.eo.x, clamp((gx - c.hd.x) * .8 + g.eo.x, -.3, .3), e(16)); c.eo.y = lerp(c.eo.y, clamp((gy - c.hd.y) * .8 + g.eo.y, -.38, .38), e(16));
    const tk = this.talk > 0 ? (this.talk -= dt, Math.max(0, Math.sin(t * 17) * .5 + Math.sin(t * 11.3) * .35 + .3)) : 0, nk = set('neck', chest, c.hd.x * .35, c.hd.y * .35, c.hd.z * .3), hd = set('head', nk, c.hd.x * .65 + tk * .015, c.hd.y * .65, c.hd.z * .7); this.hw = hd;
    this.blink -= dt; if (this.blink < 0) this.blink = 2 + Math.random() * 3.5; c.lid = this.blink < .16 ? Math.sin(this.blink / .16 * Math.PI) : 0; this.mat.U.uLid.value = Math.max(c.lid, this.shut || 0); const mo = Math.max(c.mo, tk * .75);
    set('lip', hd, 0, 0, 0, 0, -mo * .62, mo * .08); { const b = B[ix.mo]; m1.makeTranslation(b.v.x, b.v.y - mo * .3, b.v.z); m2.makeScale(.55 + .45 * Math.min(1, mo * 2), Math.max(.02, mo), 1); m1.multiply(m2).multiply(m3.makeTranslation(-b.v.x, -b.v.y, -b.v.z)); b.w.multiplyMatrices(hd, m1); }
    set('eoL', hd, c.eo.x, c.eo.y, 0); set('eoR', hd, c.eo.x, c.eo.y, 0); set('ec', hd, 0, 0, 0, 0, c.br * .5, 0);
    // 手臂：肩、肘、腕。手可以指定朝向，也可以跟着小臂垂下
    let cy = 0; if (this.chop > 0) { this.chopT += dt * this.chop; const f = this.chopT % 1; cy = f < .55 ? Math.sin(f / .55 * Math.PI * .5) : Math.max(0, 1 - (f - .55) / .16); if (f >= .71 && !this.hit) { this.hit = 1; this.onChop?.(); } if (f < .5) this.hit = 0; } this.cy = lerp(this.cy || 0, cy, e(40));
    CI.copy(chest).invert().multiply(M); CQ.setFromRotationMatrix(CI);   // 手的位置按整个人算：身子弯下去，手还按在原处
    for (const s of ['L', 'R']) { const A = this.arm[s], q = s === 'L' ? -1 : 1, fr = c['f' + s], H = a4.copy(c[s]).applyMatrix4(CI); H.lerp(c[s], fr); if (s === 'R') H.y += this.cy * 2.1; H.z -= c['f' + s] * s1 * q * 4.6 * w; H.y += c['f' + s] * Math.abs(s1) * .8 * w; this.ik(chest, A, H, a3.copy(A.pole).lerp(b3.set(q * .5, -.1, 1), c['f' + s]), 'ua' + s, 'fa' + s);
      const fw = B[ix['fa' + s]].w, hb = B[ix['ha' + s]], Q = c['q' + s]; q1.setFromEuler(e1.set(Q.x + (s === 'R' ? this.cy * .30 : 0), Q.y, Q.z, 'YXZ')).premultiply(CQ); q2.setFromRotationMatrix(m1.multiplyMatrices(m2.copy(chest).invert(), fw)); q1.slerp(q2, c['f' + s]); m1.compose(H, q1, one).multiply(m2.makeTranslation(-hb.v.x, -hb.v.y, -hb.v.z)); hb.w.multiplyMatrices(chest, m1); }
    { const b = B[ix.kn], k = Math.max(c.kn, .001); m1.makeTranslation(b.v.x, b.v.y, b.v.z).multiply(m2.makeScale(k, k, k)).multiply(m3.makeTranslation(-b.v.x, -b.v.y, -b.v.z)); b.w.multiplyMatrices(B[ix.haR].w, m1); }
    // 腿：脚着地时跟着地往后，抬脚往前
    for (const [s, o] of [['L', 0], ['R', .5]]) { const A = this.leg[s], f = (this.ph + o) % 1, D = .6, a = D * st / 2; let z, y = 0, p = 0; if (f < D) { z = -a + f / D * 2 * a; p = f > .42 ? (f - .42) / .18 * -.35 : 0; } else { const u = (f - D) / (1 - D), k = u * u * (3 - 2 * u); z = a - 2 * a * k; y = Math.sin(u * Math.PI) * 3.4; p = -.35 * (1 - u) + .28 * Math.sin(u * Math.PI); } const F = a4.copy(A.c); F.z += z * w; F.y += y * w - this.y + .25; if (p < 0) F.y += -p * 4 * w; m3.copy(M).invert(); // 目标在整个人的坐标里
      this.ik(root, A, F.applyMatrix4(M).applyMatrix4(m1.copy(root).invert()), A.pole, 'th' + s, 'sh' + s); const fb = B[ix['ft' + s]]; a1.copy(A.c).applyMatrix4(B[ix['sh' + s]].w); q1.setFromEuler(e1.set(p * w, this.yaw, 0, 'YXZ')); m1.compose(a1, q1, one).multiply(m2.makeTranslation(-A.c.x, -A.c.y, -A.c.z)); fb.w.copy(m1); }
    this.blob.position.set(this.x, -45.9, this.z); this.blob.scale.set(17, 1, 15);
  }
  ik(par, A, H, pole, u, l) { const d = a1.subVectors(H, A.a), D = clamp(d.length(), Math.abs(A.L1 - A.L2) + .1, A.L1 + A.L2 - .02), dir = a2.copy(d).normalize(), ca = clamp((A.L1 * A.L1 + D * D - A.L2 * A.L2) / (2 * A.L1 * D), -1, 1), sa = Math.sqrt(1 - ca * ca); b1.copy(pole).addScaledVector(dir, -pole.dot(dir)).normalize(); const E = V().copy(A.a).addScaledVector(dir, ca * A.L1).addScaledVector(b1, sa * A.L1), P = V().copy(pole), end = V().copy(A.a).addScaledVector(dir, D); H.copy(end);
    basis(m1, a1.subVectors(E, A.a), P); m1.multiply(A.iu); m1.setPosition(0, 0, 0); m2.makeTranslation(A.a.x, A.a.y, A.a.z).multiply(m1).multiply(m3.makeTranslation(-A.a.x, -A.a.y, -A.a.z)); this.b[this.ix[u]].w.multiplyMatrices(par, m2);
    basis(m1, a1.subVectors(end, E), P); m1.multiply(A.il); m1.setPosition(0, 0, 0); m2.makeTranslation(E.x, E.y, E.z).multiply(m1).multiply(m3.makeTranslation(-A.b.x, -A.b.y, -A.b.z)); this.b[this.ix[l]].w.multiplyMatrices(par, m2); }
}
