/* 00GameDevs-VFX-Library (MIT), Copyright its authors. https://github.com/00vchannel/00GameDevs-VFX-Library ; three.js examples (MIT) */
export default function(__T){var __V=(()=>{var la=Object.create;var ft=Object.defineProperty;var ca=Object.getOwnPropertyDescriptor;var va=Object.getOwnPropertyNames;var fa=Object.getPrototypeOf,da=Object.prototype.hasOwnProperty;var ua=(et,l)=>()=>{try{return l||et((l={exports:{}}).exports,l),l.exports}catch(it){throw l=0,it}},pa=(et,l)=>{for(var it in l)ft(et,it,{get:l[it],enumerable:!0})},Pt=(et,l,it,ct)=>{if(l&&typeof l=="object"||typeof l=="function")for(let nt of va(l))!da.call(et,nt)&&nt!==it&&ft(et,nt,{get:()=>l[nt],enumerable:!(ct=ca(l,nt))||ct.enumerable});return et};var ma=(et,l,it)=>(it=et!=null?la(fa(et)):{},Pt(l||!et||!et.__esModule?ft(it,"default",{value:et,enumerable:!0}):it,et)),ha=et=>Pt(ft({},"__esModule",{value:!0}),et);var Ct=ua((ka,Mt)=>{Mt.exports=__T});var Pa={};pa(Pa,{puff:()=>pt,ring:()=>mt,steam:()=>ut});var ga=ma(Ct(),1),xa=(function(et,l){Object.defineProperty(et,Symbol.toStringTag,{value:"Module"});var it=Object.create,ct=Object.defineProperty,nt=Object.getOwnPropertyDescriptor,kt=Object.getOwnPropertyNames,Tt=Object.getPrototypeOf,ht=Object.prototype.hasOwnProperty,Ft=(e,r,u,v)=>{if(r&&typeof r=="object"||typeof r=="function")for(var U=kt(r),m=0,S=U.length,F;m<S;m++)F=U[m],!ht.call(e,F)&&F!==u&&ct(e,F,{get:(h=>r[h]).bind(null,F),enumerable:!(v=nt(r,F))||v.enumerable});return e},It=(e,r,u)=>(u=e!=null?it(Tt(e)):{},Ft(r||!e||!e.__esModule||!ht.call(e,"default")?ct(u,"default",{value:e,enumerable:!0}):u,e));l=It(l,1);function Lt(e,r){let u=e,v=[{name:"1 \xB7 \u73FE\u6CC1",flash:1,burst:1,arc:1,crack:1,energy:1,note:"A \u539F\u672C\u9AD4\uFF0B\u7B2C 3 \u7D1A\u5149\u6688"},{name:"2 \xB7 \u52A0\u5F37",flash:1.5,burst:1.25,arc:1.15,crack:1.1,energy:1.2,note:"\uFF0B\u5FEB\u901F\u7834\u6563\u7684\u6A59\u91D1\u885D\u64CA\u74B0"},{name:"3 \xB7 \u5F37\u70C8",flash:2,burst:1.5,arc:1.3,crack:1.2,energy:1.4,note:"\uFF0B\u516D\u675F\u77ED\u4FC3\u653E\u5C04\u4EAE\u7130"},{name:"4 \xB7 \u731B\u70C8",flash:3,burst:1.8,arc:1.5,crack:1.35,energy:1.65,note:"\uFF0B\u516B\u689D\u4EAE\u982D\u3001\u8870\u6E1B\u5C3E\u8DE1\u7684\u706B\u661F"},{name:"5 \xB7 \u6975\u8A87\u5F35",flash:4,burst:2.2,arc:1.75,crack:1.5,energy:1.9,note:"\uFF0B\u4E03\u584A\u5206\u96E2\u71C3\u71D2\u788E\u7130"},{name:"6 \xB7 \u7206\u88C2",flash:5,burst:2.6,arc:2,crack:1.65,energy:2.1,note:"\uFF0B\u4E94\u5718\u7FFB\u6372\u4E0A\u98C4\u7159\u5875"},{name:"7 \xB7 \u8D85\u8F09",flash:6,burst:3,arc:2.3,crack:1.85,energy:2.3,note:"\uFF0B\u516D\u584A\u65CB\u8F49\u7126\u9ED1\u788E\u7247"},{name:"8 \xB7 \u6975\u9650",flash:8,burst:3.6,arc:2.7,crack:2.1,energy:2.6,note:"\u5148\u884C\u706B\u82B1\uFF0F\u6301\u4E45\u767D\u71B1\u7206\u9583\uFF0F\u7246\u9762\u9918\u71B1"}];function U(T,d,A,c){if(T[d].split(A).length!==2)throw Error("Non-unique shader patch: "+A);T[d]=T[d].replace(A,c),T.needsUpdate=!0}let m=T=>Number(T).toFixed(4);function S(){let d=v[6],A=r.group.getObjectByName("lifecycle-impact"),c=r.group.getObjectByName("lifecycle-contact-glow"),E=r.group.getObjectByName("lifecycle-impact-wisps");U(A.material,"vertexShader","(.10+.25*grow)*(1.0-smoothstep(.07,.17,t))",`(.10+.25*smoothstep(0.0,.06,t))*(1.0-smoothstep(.06,.18,t))*${m(d.flash)}`),U(A.material,"vertexShader","float reach=(.85+seed*.8)*grow",`float reach=(.85+seed*.8)*grow*${m(d.burst)}`),U(A.material,"vertexShader","float radius=(.32+.75*open+max(t-.1,0.0)*.13)",`float radius=${m(d.arc)}*(.32+.75*open+max(t-.1,0.0)*.13)`),U(A.material,"fragmentShader","heat=.96;alpha=1.0-smoothstep(.075,.15,t);","heat=.96;alpha=1.0-smoothstep(.06,.18,t);"),U(A.material,"fragmentShader","if(alpha<.005)discard;",`if(vPart<.5)c*=${m(d.energy)};if(alpha<.005)discard;`),U(E.material,"vertexShader","(right*position.x+up*position.y)*1.8",`(right*position.x+up*position.y)*1.8*${m(d.crack)}`),U(c.material,"vertexShader","position.xy*uSize",`position.xy*${m(d.flash)}*uSize`),U(c.material,"fragmentShader","float flash=exp(-r*32.0)*(1.0-smoothstep(.055,.11,t));","float flash=exp(-r*32.0)*(.25+.75*smoothstep(0.0,.06,t))*(1.0-smoothstep(.06,.18,t));"),U(c.material,"fragmentShader","exp(-r*5.8)",`exp(-r*5.8*${m(d.flash*d.flash)})`),U(c.material,"fragmentShader","gl_FragColor=vec4(c,flash*.95+halo);",`gl_FragColor=vec4(c*${m(d.energy)},flash*.95+halo);`),U(A.material,"vertexShader","grow=1.0-exp(-t*34.0)","grow=1.0"),U(A.material,"vertexShader",`float radius=${m(d.arc)}*`,`float radius=${m(d.arc*1.35)}*`),U(E.material,"vertexShader",`(right*position.x+up*position.y)*1.8*${m(d.crack)}`,`(right*position.x+up*position.y)*1.8*${m(d.crack*1.35)}`),U(A.material,"vertexShader",`float reach=(.85+seed*.8)*grow*${m(d.burst)}`,`float reach=(.85+seed*.8)*.80*${m(d.burst)}`),U(A.material,"vertexShader","float width=sin(pow(h,.7)*3.141593)*(.10+seed*.035)*retire","float width=(.035+seed*.026)*sin(h*3.141593)"),U(A.material,"vertexShader","ray*(h*reach)+side*sin(h*3.141593)*.035*sin(aPart+t*14.0)","ray*(h*reach+t*(7.0+seed*4.0))"),U(A.material,"fragmentShader","*smoothstep(0.0,.015,t)",""),U(A.material,"fragmentShader","1.0-smoothstep(.085,.20,t)","1.0-smoothstep(.02,.09,t)"),U(A.material,"vertexShader","+t*.26+h*span","+t*(id<1.5?4.5:-3.8)+h*span"),U(c.material,"fragmentShader","(.25+.75*smoothstep(0.0,.06,t))*(1.0-smoothstep(.06,.18,t))","(1.0-smoothstep(.012,.12,t))"),U(c.material,"vertexShader","(.5+(1.0-exp(-uImpactProgress*68.0))*.5)","1.0"),c.material.uniforms.uPreviewBloomPass={value:0},c.material.fragmentShader=`uniform float uPreviewBloomPass;
`+c.material.fragmentShader,U(c.material,"fragmentShader","flash*.95+halo","flash*.55*mix(1.0,.25,uPreviewBloomPass)+halo"),U(c.material,"fragmentShader","(1.0-smoothstep(.012,.12,t))","step(.05,t)*(1.0-smoothstep(.11,.35,t))"),U(c.material,"fragmentShader","(1.0-smoothstep(.06,.20,t))","step(.05,t)*(1.0-smoothstep(.11,.35,t))"),U(A.material,"fragmentShader","1.0-smoothstep(.02,.09,t)","step(.05,t)*(1.0-smoothstep(.11,.22,t))"),U(A.material,"vertexShader","ray*(h*reach+t*(7.0+seed*4.0))","ray*(h*reach+max(t-.11,0.0)*(.09/.24)*(7.0+seed*4.0))"),U(A.material,"vertexShader","p=vec3(recoil,0,0)+ray*","p=vec3(.05+max(max(t-.11,0.0)*(.09/.24)-.015,0.0)*1.2,0,0)+ray*"),U(E.material,"vertexShader","float age=max(0.0,t-.015);","float begin=seed*.035,end=.85+seed*.25;float age=max(0.0,t-begin)*(.385+seed*.40)/(end-begin);"),U(E.material,"vertexShader","age*(4.0+seed*2.5)/(1.0+age*2.0)","1.25*age*(4.0+seed*2.5)/(1.0+age*2.0)"),U(E.material,"fragmentShader","*smoothstep(.015,.045,t)*(1.0-smoothstep(.20+seed*.25,.40+seed*.40,t))","*smoothstep(seed*.035,seed*.035+.015,t)*(1.0-smoothstep(.185+seed*.25,.385+seed*.40,max(0.0,t-seed*.035)*(.385+seed*.40)/(.85+seed*.25-seed*.035)))"),U(E.material,"fragmentShader","float cooling=smoothstep(1.1,2.0,t),retire=1.0-smoothstep(1.35+r*.22,2.0,t);","float cooling=smoothstep(.60,2.0,t),retire=1.0-smoothstep(1.35+r*.22,2.0,t);"),U(E.material,"fragmentShader","c=mix(c,vec3(1.0,.86,.40),pow(heat,4.0));",`c=mix(c,vec3(1.0,.86,.40),pow(heat,4.0));
            // Irregular heat conducts away from the cracks, not a uniform red decal.
            float grain=noise2(q*6.0+vec2(3.7,8.2)),fine=noise2(q*17.0+vec2(2.1,4.9));
            float spread=exp(-min(mainLine,twig)*(5.0+grain*5.0));
            float area=(1.0-smoothstep(.48,.83,r+(grain-.5)*.18))*spread*(.32+.68*grain);
            float hotReveal=smoothstep(.12+r*.14,.42+r*.18,t);
            float coolMask=1.0-smoothstep(.60+grain*.30,1.75+grain*.25,t);
            float heated=area*hotReveal*coolMask;
            float spot=pow(grain,3.0)*exp(-min(mainLine,twig)*23.0)*(1.0-cooling);
            vec3 heatColor=mix(vec3(.32,.008,.001),vec3(1.0,.19,.015),1.0-cooling);
            heatColor=mix(heatColor,vec3(1.0,.63,.12),spot);
            float heatAlpha=heated*(1.10+.30*fine);
            c=(c*alpha+heatColor*heatAlpha)/max(alpha+heatAlpha,.0001);
            alpha=min(1.0,alpha+heatAlpha);`),c.material.uniforms.uImpactSurface=A.material.uniforms.uImpactSurface,c.material.uniforms.uImpactPlaneNormal=A.material.uniforms.uImpactPlaneNormal,c.material.vertexShader=`uniform float uImpactSurface;uniform vec3 uImpactPlaneNormal;
`+c.material.vertexShader,U(c.material,"vertexShader","void main(){vUv=uv;vec4 mv=",`void main(){vUv=uv;if(uImpactSurface>.5){vec3 n=normalize(uImpactPlaneNormal),helper=abs(n.y)<.9?vec3(0,1,0):vec3(0,0,1);vec3 right=normalize(cross(helper,n)),up=cross(n,right);vec3 surfacePosition=(right*position.x+up*position.y)*${m(d.flash)}*uSize*(.35+.65*uLifeOrigin)+n*.035*uSize;gl_Position=projectionMatrix*modelViewMatrix*vec4(surfacePosition,1.0);return;}vec4 mv=`);let me=F(c,d),he=h(A),J=D(6,A.material.uniforms,d);r.group.add(J);let X=J.geometry.groups.map(I=>({start:I.start,count:I.count})),xe=J.geometry.index,K=J.geometry.attributes.aKind,we=X[0].start;for(;we<X[0].start+X[0].count&&K.getX(xe.getX(we))<1.5;)we+=3;let ue=new u.Matrix4,te=new u.Matrix3,P=new u.Vector3,z=new u.Vector3,b=new u.Vector3(0,1,0),V=()=>{{let I=A.material.uniforms.uImpactProgress.value*2,ae=J.geometry.groups;ae[0].start=I>=.4?we:X[0].start,ae[0].count=I>=1.1?0:X[0].start+X[0].count-ae[0].start,ae[1].count=I>=.38&&I<1.4?X[1].count:0,ae[2].count=I>=.13&&I<.825?X[2].count:0;for(let se=0;se<ae.length;se++)J.material[se].visible=ae[se].count>0}J.position.copy(A.position),J.quaternion.copy(A.quaternion),J.visible=A.material.uniforms.uImpact.value>.5&&A.material.uniforms.uImpactProgress.value<.72;{let I=A.material.uniforms;c.visible=A.visible&&I.uImpact.value>.5&&I.uImpactProgress.value>=.05/2&&I.uImpactProgress.value<.35/2}if(J.visible){c.quaternion.copy(A.quaternion),J.updateWorldMatrix(!0,!1),ue.copy(J.matrixWorld).invert(),te.setFromMatrix4(ue),P.set(1,0,0).transformDirection(J.matrixWorld),z.crossVectors(b,P),z.lengthSq()<1e-8?z.set(0,0,1):z.normalize();let I=J.material[0].uniforms;I.uDebrisSlope.value=P.y,I.uDebrisForward.value.copy(P).applyMatrix3(te),I.uDebrisSide.value.copy(z).applyMatrix3(te),I.uDebrisUp.value.copy(b).applyMatrix3(te)}},W=r.update.bind(r),N=r.hit.bind(r);r.update=I=>{W(I),V()},r.hit=(...I)=>{N(...I),V()},V();{let I=r.setOptions.bind(r);r.setOptions=(...Q)=>{I(...Q),V()};let ae=r.reset.bind(r),se=r.stop.bind(r);r.reset=(...Q)=>{ae(...Q),V()},r.stop=()=>{se(),V()}}let G=r.dispose.bind(r),Z=!1;return r.dispose=()=>{if(!Z){Z=!0,me&&me.dispose(),he&&he.dispose(),J.removeFromParent(),J.geometry.dispose();for(let I of J.material)I.dispose();G()}},Ut(r),Dt(u,r),r}function F(T,d){let A=T.material,c=new u.BoxGeometry(2,2,2);T.geometry=c,A.side=u.BackSide,A.forceSinglePass=!0,A.uniforms.uFlashCameraToLocal={value:new u.Matrix4},A.uniforms.uFlashOrthographic={value:0},T.onBeforeRender=(he,J,X)=>{A.uniforms.uFlashCameraToLocal.value.copy(X.matrixWorldInverse).multiply(T.matrixWorld).invert(),A.uniforms.uFlashOrthographic.value=X.isOrthographicCamera?1:0,A.uniformsNeedUpdate=!0};let E=1.6*d.flash,me=E*.32;return A.vertexShader=`uniform float uSize,uLifeOrigin,uImpactSurface,uFlashOrthographic;uniform vec3 uImpactPlaneNormal;uniform mat4 uFlashCameraToLocal;
 varying vec3 vVolumeOrigin,vVolumeRay;
 void main(){
  vec3 n=uImpactSurface>.5?normalize(uImpactPlaneNormal):vec3(1,0,0),helper=abs(n.y)<.9?vec3(0,1,0):vec3(0,0,1);
  vec3 right=normalize(cross(helper,n)),up=cross(n,right);
  float scale=uSize*(.35+.65*uLifeOrigin),bottom=uImpactSurface>.5?.035:-${m(me)},top=${m(me)};
  vec3 local=right*position.x*${m(E)}+up*position.y*${m(E)}+n*mix(bottom,top,position.z*.5+.5);
  vec4 view=modelViewMatrix*vec4(local*scale,1.0);
  if(uFlashOrthographic>.5){vVolumeOrigin=(uFlashCameraToLocal*vec4(view.xy,0,1)).xyz/scale;vVolumeRay=(uFlashCameraToLocal*vec4(0,0,-1,0)).xyz;}
  else{vVolumeOrigin=(uFlashCameraToLocal*vec4(0,0,0,1)).xyz/scale;vVolumeRay=local-vVolumeOrigin;}
  gl_Position=projectionMatrix*view;
 }`,A.fragmentShader=`uniform float uImpactSurface;uniform vec3 uImpactPlaneNormal;varying vec3 vVolumeOrigin,vVolumeRay;
 float erfLight(float x){float a=abs(x),q=1.0/(1.0+.3275911*a);float y=1.0-(((((1.061405429*q-1.453152027)*q)+1.421413741)*q-.284496736)*q+.254829592)*q*exp(-a*a);return sign(x)*y;}
 float lightIntegral(vec3 o,vec3 d,float nearT,float farT,float radial){
  vec3 weight=vec3(sqrt(radial)/${m(E)},sqrt(radial)/${m(E)},2.0/${m(me)});
  vec3 a=o*weight,b=d*weight;float aa=dot(b,b),ab=dot(a,b),closest=ab/aa;
  float perpendicular=max(0.0,dot(a,a)-ab*ab/aa);
  float integral=erfLight(sqrt(aa)*(farT+closest))-erfLight(sqrt(aa)*(nearT+closest));
  float normalization=uImpactSurface>.5?(.5+.5*abs(d.z))/erfLight(2.0*(1.0-.035/${m(me)})):.5/erfLight(2.0);
  return clamp(exp(-perpendicular)*integral*normalization,0.0,1.0);
 }
 void volumeRay(out vec3 o,out vec3 d,out float nearT,out float farT){
  vec3 n=uImpactSurface>.5?normalize(uImpactPlaneNormal):vec3(1,0,0),helper=abs(n.y)<.9?vec3(0,1,0):vec3(0,0,1);
  vec3 right=normalize(cross(helper,n)),up=cross(n,right),ray=normalize(vVolumeRay);
  o=vec3(dot(vVolumeOrigin,right),dot(vVolumeOrigin,up),dot(vVolumeOrigin,n));d=vec3(dot(ray,right),dot(ray,up),dot(ray,n));
  float bottom=uImpactSurface>.5?.035:-${m(me)};
  vec3 safeDirection=mix(vec3(-1),vec3(1),step(vec3(0),d))*max(abs(d),vec3(.000001));
  vec3 a=(vec3(-${m(E)},-${m(E)},bottom)-o)/safeDirection,b=(vec3(${m(E)},${m(E)},${m(me)})-o)/safeDirection;
  vec3 entry=min(a,b),leave=max(a,b);nearT=max(0.0,max(entry.x,max(entry.y,entry.z)));farT=min(leave.x,min(leave.y,leave.z));
  // Match the approved front profile at the contact boundary.
  if(uImpactSurface>.5)o.z-=.035;
 }
 `+A.fragmentShader,U(A,"fragmentShader","vec2 q=vUv*2.0-1.0;float t=uImpactProgress*2.0,r=dot(q,q);","vec3 o,d;float nearT,farT;volumeRay(o,d,nearT,farT);if(farT<=nearT)discard;float t=uImpactProgress*2.0;"),U(A,"fragmentShader","exp(-r*32.0)","lightIntegral(o,d,nearT,farT,32.0)"),U(A,"fragmentShader",`exp(-r*5.8*${m(d.flash*d.flash)})`,`lightIntegral(o,d,nearT,farT,${m(5.8*d.flash*d.flash)})`),A.fragmentShader=A.fragmentShader.replace("varying vec2 vUv;",""),A.needsUpdate=!0,{dispose:()=>{T.onBeforeRender=()=>{},c.dispose()}}}function h(T){let d=T.geometry,A=[],c=[],E=[],me=[],he=new Map;for(let X=0;X<d.attributes.aPart.count;X++)d.attributes.aPart.getX(X)>=.5&&(he.set(X,E.length),A.push(d.attributes.position.getX(X),d.attributes.position.getY(X),d.attributes.position.getZ(X)),c.push(d.attributes.uv.getX(X),d.attributes.uv.getY(X)),E.push(d.attributes.aPart.getX(X)));for(let X=0;X<d.index.count;X+=3){let xe=d.index.getX(X),K=d.index.getX(X+1),we=d.index.getX(X+2);he.has(xe)&&he.has(K)&&he.has(we)&&me.push(he.get(xe),he.get(K),he.get(we))}let J=new u.BufferGeometry;return J.setAttribute("position",new u.Float32BufferAttribute(A,3)),J.setAttribute("uv",new u.Float32BufferAttribute(c,2)),J.setAttribute("aPart",new u.Float32BufferAttribute(E,1)),J.setIndex(me),T.geometry=J,{dispose:()=>J.dispose()}}function D(T,d,A){let c=[],E=[],me=[],he=[],J=[],X=[];function xe(V,W,N,G){let Z=me.length;for(let I=0;I<=N;I++)for(let ae=0;ae<=G;ae++)c.push(0,0,0),E.push(I/N,ae/G),me.push(V),he.push(W);for(let I=0;I<N;I++)for(let ae=0;ae<G;ae++){let se=Z+I*(G+1)+ae;J.push(se,se+1,se+G+1,se+1,se+G+2,se+G+1)}}if(xe(0,0,96,6),T>=2)for(let V=0;V<6;V++)xe(1,V,16,6);if(T>=3)for(let V=0;V<8;V++)xe(2,V,16,4);if(T>=4)for(let V=0;V<7;V++)xe(3,V,18,8);X.push([0,J.length,0]);let K=J.length;if(T>=5)for(let V=0;V<5;V++)xe(4,V,1,1);if(X.push([K,J.length-K,1]),K=J.length,T>=6)for(let V=0;V<(T===6?30:6);V++)xe(5,V,2,3);X.push([K,J.length-K,2]);let we=new u.BufferGeometry;we.setAttribute("position",new u.Float32BufferAttribute(c,3)),we.setAttribute("uv",new u.Float32BufferAttribute(E,2)),we.setAttribute("aKind",new u.Float32BufferAttribute(me,1)),we.setAttribute("aId",new u.Float32BufferAttribute(he,1)),we.setIndex(J);for(let[V,W,N]of X)W&&we.addGroup(V,W,N);let ue={uHidden:{value:-1},uOnly:{value:-1},uProgress:d.uImpactProgress,uSurface:d.uImpactSurface,uNormal:d.uImpactPlaneNormal,uSize:d.uSize,uOrigin:d.uLifeOrigin},te=`attribute float aKind,aId;uniform float uProgress,uSize,uOrigin;uniform vec3 uNormal;varying vec2 vUv;varying float vKind,vId,vFade,vSurface;const float PI=3.14159265;
 void main(){float t=uProgress*2.0,h=uv.x,a=uv.y*PI*2.0,seed=fract(sin(aId*18.31+4.7)*4318.3);vec3 p;float fade=0.0;vUv=uv;vKind=aKind;vId=aId;
 if(aKind<.5){float age=clamp((t-.03)/.25,0.0,1.0),grow=1.0-pow(1.0-age,3.0),angle=h*PI*2.0;
 float radius=.25+grow*${m(1.25*A.arc)},width=.075*(1.0-age);float ripple=sin(angle*7.0-age*13.0)*.025;
 p=vec3(.09+age*.5,cos(angle)*(radius+ripple),sin(angle)*(radius+ripple));p+=vec3(sin(a)*width*.55,cos(a)*cos(angle)*width,cos(a)*sin(angle)*width);
 fade=smoothstep(.03,.055,t)*(1.0-smoothstep(.13,.28,t));
 }else if(aKind<2.5){float begin=aKind<1.5?.02:.05+seed*.05,end=aKind<1.5?.22:.50+seed*.15;float age=max(0.0,t-begin);float angle=aId*2.39996+.43;vec3 ray=normalize(vec3(.38+seed*.4,cos(angle),sin(angle))),side=normalize(cross(ray,vec3(1,0,0))),up=cross(ray,side);float width;
 if(aKind<1.5){float grow=1.0-exp(-age*45.0);float reach=(1.25+seed*.8)*${m(A.burst)}*grow;float travel=.1+age*1.6;p=vec3(travel,0,0)+ray*(h*reach);width=pow(max(0.0,sin(h*PI)),.8)*(.04+seed*.02)*(1.0-smoothstep(.09,.22,t));p+=side*sin(h*PI)*.10*sin(aId+age*12.0);}
 else{float distance=age*(4.0+seed*2.0)/(1.0+age*1.4),tail=.28+age*.5;float along=max(0.0,distance-tail*(1.0-h));p=vec3(.1,0,0)+ray*along+vec3(0,-age*age*.5,0);width=(.008+.021*pow(h,5.0))*smoothstep(0.0,.08,h);}
 p+=(side*cos(a)+up*sin(a))*width;fade=smoothstep(begin,begin+.015,t)*(1.0-smoothstep(end-.13,end,t));
 }else{float angle=aId*2.399963+.7;vec3 ray=normalize(vec3(.45+seed*.5,cos(angle),sin(angle))),side=normalize(cross(ray,vec3(1,0,0))),up=cross(ray,side);
 if(aKind<3.5){float age=max(0.0,t-.08),travel=.4+age*(3.2+seed*2.5)/(1.0+age);vec3 center=vec3(.12,0,0)+ray*travel;float radius=pow(max(0.0,sin(h*PI)),.7)*(.12+seed*.09)*(1.0+.25*sin(a*3.0+h*12.0+t*18.0));p=center+ray*((h-.3)*(.50+seed*.35))+side*sin(h*PI)*.18*sin(aId+t*10.0)+(side*cos(a)+up*sin(a))*radius;fade=smoothstep(.08,.12,t)*(1.0-smoothstep(.27+seed*.10,.55,t));}
 else if(aKind<4.5){float age=max(0.0,t-.13);vec3 center=vec3(.22,0,0)+ray*(.35+age*(1.0+seed*.7))+vec3(0,age*.85,0);float size=.55+age*1.4+seed*.25;vec4 mv=modelViewMatrix*vec4(center*uSize,1.0);mv.xy+=(uv*2.0-1.0)*size*uSize;vSurface=dot(center,uNormal);vFade=smoothstep(.13,.23,t)*(1.0-smoothstep(.58+seed*.1,1.05,t));gl_Position=projectionMatrix*mv;return;}
 else{float age=max(0.0,t-.06);vec3 center=vec3(.15,0,0)+ray*(.3+age*(2.2+seed*2.0))+vec3(0,-age*age*3.2,0);float spin=a+age*(7.0+seed*5.0),r=sin(h*PI)*(.14+seed*.09);p=center+ray*((h-.5)*(.35+seed*.3))+(side*cos(spin)+up*sin(spin))*r;fade=smoothstep(.06,.08,t)*(1.0-smoothstep(.55+seed*.10,.95,t));}
 }
 vFade=fade;vSurface=dot(p,uNormal);gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize*(.35+.65*uOrigin),1.0);}`,P=`uniform float uProgress,uSurface,uOnly,uHidden;varying vec2 vUv;varying float vKind,vId,vFade,vSurface;
 float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x),f.y);}
 void main(){if(uHidden>=0.0&&abs(vKind-uHidden)<.1)discard;if(uOnly>=0.0&&abs(vKind-uOnly)>.1)discard;if(vFade<.002||(uSurface>.5&&vSurface<-.012))discard;float t=uProgress*2.0;float hot=pow(abs(sin(vUv.y*6.283185)),2.0);vec3 c=mix(vec3(1.0,.12,.015),vec3(1.0,.68,.13),hot);float alpha=vFade;
 if(vKind<.5){float tear=.5+.5*sin(vUv.x*62.83185+sin(vUv.x*25.13)*1.4);alpha*=1.0-smoothstep(.65,1.0,(t-.06)*5.0+tear*.55);}
 else if(vKind<1.5){c=mix(vec3(1.0,.24,.025),vec3(1.0,.95,.70),pow(1.0-vUv.x,1.5));alpha*=1.0-smoothstep(.8,1.0,vUv.x);}
 else if(vKind<2.5){c=mix(vec3(1.0,.18,.01),vec3(1.0,.98,.82),pow(vUv.x,5.0));alpha*=pow(vUv.x,1.4);}
 else if(vKind<3.5){float flow=noise(vec2(vUv.x*7.0-t*8.0,vUv.y*10.0+vId));float heat=sin(vUv.x*3.14159)*(.4+.6*hot)+flow*.25;c=mix(vec3(.95,.075,.005),vec3(1.0,.89,.42),smoothstep(.3,.9,heat));if(flow<.2+(1.0-vFade)*.5)discard;}
 else if(vKind<4.5){vec2 q=vUv*2.0-1.0;float n=noise(q*3.5+vec2(vId*4.0,-t*1.5)),n2=noise(q*7.0+vec2(t*.8,vId));float edge=length(q)+(n-.5)*.36;alpha*= (1.0-smoothstep(.42,.98,edge))*(.25+n*.35+n2*.15);c=mix(vec3(.065,.045,.035),vec3(.29,.23,.18),n*.65+(.5+.5*q.y)*.35);}
 else{float face=.3+.7*abs(sin(vUv.y*6.283185+vId));c=mix(vec3(.018,.014,.010),vec3(.11,.085,.060),face);c+=vec3(.3,.035,.002)*smoothstep(.82,.98,vUv.x)*pow(face,5.0)*(1.0-smoothstep(.12,.45,t));}
 if(alpha<.002)discard;gl_FragColor=vec4(c,alpha);
 #include <colorspace_fragment>
 }`;if(T>=6){let V=(W,N,G)=>{if(W.split(N).length!==2)throw Error("Non-unique staging patch: "+N);return W.replace(N,G)};for(let[W,N]of[["(t-.03)/.25","(t-.095)/.305"],["smoothstep(.03,.055,t)*(1.0-smoothstep(.13,.28,t))","smoothstep(.095,.135,t)*(1.0-smoothstep(.24,.40,t))"],["aKind<1.5?.02:.05+seed*.05,end=aKind<1.5?.22:.50+seed*.15","aKind<1.5?.075:.16+seed*.06,end=aKind<1.5?.28:.72+seed*.16"],["smoothstep(.09,.22,t)","smoothstep(.16,.28,t)"],["tail=.28+age*.5","tail=.52+age*.65"],["float angle=aId*2.39996+.43","float angle=aId*2.39996+.43+(aKind>1.5?1.1:0.0)"],["distance=age*(4.0+seed*2.0)/(1.0+age*1.4)","distance=.3+age*(9.0+seed*5.0)/(1.0+age*1.4)"],["(.008+.021*pow(h,5.0))","(.012+.033*pow(h,5.0))"],["float age=max(0.0,t-.08),travel=.4+age*(3.2+seed*2.5)/(1.0+age)","float begin=.20+seed*.07,age=max(0.0,t-begin),travel=1.45+age*(4.0+seed*2.5)/(1.0+age)"],["(.12+seed*.09)","(.22+seed*.10)"],["(.50+seed*.35)","(.70+seed*.40)"],["smoothstep(.08,.12,t)*(1.0-smoothstep(.27+seed*.10,.55,t))","smoothstep(begin,begin+.065,t)*(1.0-smoothstep(.42+seed*.08,.78,t))"],["float age=max(0.0,t-.13);vec3 center=vec3(.22,0,0)+ray*(.35+age*(1.0+seed*.7))+vec3(0,age*.85,0);float size=.55+age*1.4+seed*.25","float begin=.38+seed*.09,age=max(0.0,t-begin);vec3 center=vec3(.45,0,0)+ray*(1.45+age*(.8+seed*.6))+vec3(0,.55+age*1.2,0);float size=.42+age*.65+seed*.22"],["smoothstep(.13,.23,t)*(1.0-smoothstep(.58+seed*.1,1.05,t))","smoothstep(begin,begin+.13,t)*(1.0-smoothstep(.96+seed*.08,1.4,t))"],["float age=max(0.0,t-.06);vec3 center=vec3(.15,0,0)+ray*(.3+age*(2.2+seed*2.0))+vec3(0,-age*age*3.2,0)","float begin=.13+seed*.045,age=max(0.0,t-begin);vec3 center=vec3(.15,0,0)+ray*(.9+age*(3.5+seed*2.0))+vec3(0,.35+age*.9-age*age*3.2,0)"],["(.14+seed*.09)","(.34+seed*.16)"],["(.35+seed*.3)","(.55+seed*.35)"],["smoothstep(.06,.08,t)*(1.0-smoothstep(.55+seed*.10,.95,t))","smoothstep(begin,begin+.035,t)*(1.0-smoothstep(.88+seed*.10,1.25,t))"]])te=V(te,W,N);for(let[W,N]of[["(t-.06)*5.0","(t-.14)*3.8"],["vec3(1.0,.89,.42)","vec3(1.0,.55,.11)"],["(.25+n*.35+n2*.15)","(.40+n*.40+n2*.15)"],["vec3(.065,.045,.035),vec3(.29,.23,.18)","vec3(.12,.075,.045),vec3(.45,.33,.22)"],["vec3(.018,.014,.010),vec3(.11,.085,.060)","vec3(.055,.040,.028),vec3(.46,.33,.21)"],["vec3(.3,.035,.002)*smoothstep(.82,.98,vUv.x)","vec3(.65,.14,.015)*smoothstep(.74,.98,vUv.x)"],["smoothstep(.12,.45,t)","smoothstep(.28,.78,t)"]])P=V(P,W,N)}if(T>=6){let V=(I,ae)=>{if(te.split(I).length!==2)throw Error("Non-unique impulse patch: "+I);te=te.replace(I,ae)};V("aKind<1.5?.075:.16+seed*.06","aKind<1.5?0.0:.16+seed*.06");let W=te.indexOf("if(aKind<1.5){float grow="),N=te.indexOf("else{float distance=",W);if(W<0||N<0)throw Error("Missing ray branch");te=te.slice(0,W)+`if(aKind<1.5){float reach=(1.25+seed*.8)*${m(A.burst)}*.70;float travel=.1+age*(9.0+seed*5.0);p=vec3(.1,0,0)+ray*(travel+h*reach);width=(.035+seed*.030)*sin(h*PI);}
 `+te.slice(N),V("fade=smoothstep(begin,begin+.015,t)*(1.0-smoothstep(end-.13,end,t))","fade=aKind<1.5?(1.0-smoothstep(.02,.10,t)):smoothstep(begin,begin+.015,t)*(1.0-smoothstep(end-.13,end,t))");let G=te.indexOf("if(aKind<3.5){"),Z=te.indexOf("else if(aKind<4.5)",G);if(G<0||Z<0)throw Error("Missing fragment branch");te=te.slice(0,G)+`if(aKind<3.5){float begin=.20+seed*.07,age=max(0.0,t-begin),travel=1.45+age*(7.0+seed*4.0)/(1.0+age);float tail=.8+seed*.65+age*.6;float along=max(0.0,travel-tail*(1.0-h));float width=(.010+.035*pow(h,6.0))*smoothstep(0.0,.12,h);p=vec3(.12,0,0)+ray*along+(side*cos(a)+up*sin(a))*width;fade=smoothstep(begin,begin+.025,t)*(1.0-smoothstep(.42+seed*.08,.78,t));}
 `+te.slice(Z),ue.uDebrisSlope={value:0},ue.uDebrisForward={value:new u.Vector3(1,0,0)},ue.uDebrisSide={value:new u.Vector3(0,0,-1)},ue.uDebrisUp={value:new u.Vector3(0,1,0)},te=`uniform float uDebrisSlope;uniform vec3 uDebrisForward,uDebrisSide,uDebrisUp;
`+te,V("vec3 center=vec3(.15,0,0)+ray*(.9+age*(3.5+seed*2.0))+vec3(0,.35+age*.9-age*age*3.2,0)","float spread=(seed-.5)*1.1,drop=.05+seed*.06;float unitLength=sqrt(1.0+spread*spread+drop*drop-2.0*drop*uDebrisSlope);vec3 launch=(uDebrisForward+uDebrisSide*spread-uDebrisUp*drop)/unitLength;float speed=(4.4+seed*2.0)*2.5;vec3 center=uDebrisForward*.9+uDebrisSide*((seed-.5)*.45)-uDebrisUp*.08+launch*(age*speed)-uDebrisUp*(age*age*3.2)")}if(T>=6){let V=(W,N)=>{if(te.split(W).length!==2)throw Error("Non-unique spark timing patch: "+W);te=te.replace(W,N)};V("aKind<1.5?0.0:.16+seed*.06,end=aKind<1.5?.28:.72+seed*.16;float age=max(0.0,t-begin);","aKind<1.5?.05:(aId<.5?0.0:seed*.035),end=aKind<1.5?.35:.85+seed*.25;float age=aKind<1.5?max(t-.11,0.0)*(.10/.24):max(0.0,t-begin)*(.56+seed*.10)/(end-begin);"),V("distance=.3+age*(9.0+seed*5.0)/(1.0+age*1.4)","distance=.3+1.25*age*(9.0+seed*5.0)/(1.0+age*1.4)"),V("1.0-smoothstep(.02,.10,t)","step(.05,t)*(1.0-smoothstep(.11,.22,t))"),V("1.0-smoothstep(end-.13,end,t)","1.0-smoothstep(.43+seed*.10,.56+seed*.10,age)"),V(":smoothstep(begin,begin+.015,t)*(1.0-smoothstep(.43+seed*.10,.56+seed*.10,age))",":(aId<.5?step(begin,t):smoothstep(begin,begin+.015,t))*(1.0-smoothstep(.43+seed*.10,.56+seed*.10,age))"),V("float begin=.20+seed*.07,age=max(0.0,t-begin),travel=1.45+age*(7.0+seed*4.0)/(1.0+age)","float begin=seed*.035,end=.85+seed*.25,age=max(0.0,t-begin)*(.58-seed*.07)/(end-begin),travel=1.45+1.25*age*(7.0+seed*4.0)/(1.0+age)"),V("smoothstep(begin,begin+.025,t)*(1.0-smoothstep(.42+seed*.08,.78,t))","smoothstep(begin,begin+.015,t)*(1.0-smoothstep(.22+seed*.01,.58-seed*.07,age))")}if(T===6){let V="r=sin(h*PI)*(.34+seed*.16);p=center+ray*((h-.5)*(.55+seed*.35))+(side*cos(spin)+up*sin(spin))*r;",W="r=sin(h*PI)*0.4171958472;float sizeSeed=fract(sin(aId*47.17+19.73)*15731.743),rockScale=.1+.2*sizeSeed;p=center+(ray*((h-.5)*0.7188659157)+(side*cos(spin)+up*sin(spin))*r)*rockScale;";if(te.split(V).length!==2)throw Error("Non-unique level7 debris size patch");te=te.replace(V,W);let N="float spread=(seed-.5)*1.1,drop=.05+seed*.06;",G="float yawSeed=fract(sin(aId*31.71+8.13)*21731.17),pitchSeed=fract(sin(aId*63.19+2.47)*9371.63);float scatterBand=mod(aId,5.0);float spread=(yawSeed-.5)*(scatterBand<3.0?.90:1.75);float drop=scatterBand<3.0?(.035+.24*pitchSeed):(.24+.32*pitchSeed);";if(te.split(N).length!==2)throw Error("Non-unique level7 debris fan patch");te=te.replace(N,G);let Z="smoothstep(begin,begin+.035,t)*(1.0-smoothstep(.88+seed*.10,1.25,t))";if(te.split(Z).length!==2)throw Error("Non-unique level7 debris lifetime patch");te=te.replace(Z,"smoothstep(0.0,.035,age)*(1.0-smoothstep(.35,.65,age))")}let z=[u.AdditiveBlending,u.NormalBlending,u.NormalBlending].map(V=>new u.ShaderMaterial({uniforms:ue,vertexShader:te,fragmentShader:P,transparent:!0,depthWrite:!1,side:u.DoubleSide,forceSinglePass:!0,blending:V}));if(T>=6)for(let V of z.slice(1))V.userData.previewNonEmissive=!0;let b=new u.Mesh(we,z);return b.name="preview-added-impact-layers",b.frustumCulled=!1,b.renderOrder=6,b}return S()}function Dt(e,r){r.group.userData.fireballGlow=!0;let u=new Map,v=!1;function U(S){let F=1,h=1,D=[],T=S.extensions.has("EXT_color_buffer_float");function d(I,ae,se=!1,Q=T){let De=new e.WebGLRenderTarget(I,ae,{type:Q?e.UnsignedInt101111Type:e.HalfFloatType,format:Q?e.RGBFormat:e.RGBAFormat,depthBuffer:se});return De.texture.colorSpace=e.LinearSRGBColorSpace,D.push(De),De}let A=d(1,1,!0,!1),c=d(1,1,!0),E=[0,1,2].map(()=>[d(1,1),d(1,1)]),me=new e.Scene,he=new e.OrthographicCamera(-1,1,1,-1,0,1),J=new e.Mesh(new e.PlaneGeometry(2,2));J.frustumCulled=!1,me.add(J),D.push(J.geometry);let X="varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,0,1);}";function xe(I,ae){let se=new e.ShaderMaterial({vertexShader:X,fragmentShader:I,uniforms:ae,depthTest:!1,depthWrite:!1});return D.push(se),se}let K=xe(`uniform sampler2D source;uniform vec2 stepSize,prefilter;uniform float extractLight;varying vec2 vUv;
vec3 lightAt(vec2 uv){vec3 c=texture2D(source,uv).rgb;float l=max(c.r,max(c.g,c.b));return c*mix(1.0,smoothstep(.12,.55,l),extractLight);}
vec3 sampleGlow(vec2 uv){if(prefilter.x==0.0)return lightAt(uv);return (lightAt(uv+prefilter*vec2(-.5,-.5))+lightAt(uv+prefilter*vec2(.5,-.5))+lightAt(uv+prefilter*vec2(-.5,.5))+lightAt(uv+prefilter*vec2(.5,.5)))*.25;}
void main(){vec3 c=sampleGlow(vUv)*.227027;c+=(sampleGlow(vUv+stepSize*1.384615)+sampleGlow(vUv-stepSize*1.384615))*.316216;c+=(sampleGlow(vUv+stepSize*3.230769)+sampleGlow(vUv-stepSize*3.230769))*.070270;gl_FragColor=vec4(c,1.0);}`,{extractLight:{value:0},source:{value:null},stepSize:{value:new e.Vector2},prefilter:{value:new e.Vector2}}),we=xe(`uniform sampler2D baseImage,tightGlow,mediumGlow,wideGlow;uniform vec3 weights;varying vec2 vUv;
void main(){vec3 c=texture2D(baseImage,vUv).rgb+texture2D(tightGlow,vUv).rgb*weights.x+texture2D(mediumGlow,vUv).rgb*weights.y+texture2D(wideGlow,vUv).rgb*weights.z;gl_FragColor=vec4(max(c,vec3(0.0)),1.0);
#include <colorspace_fragment>
}`,{baseImage:{value:A.texture},tightGlow:{value:E[0][1].texture},mediumGlow:{value:E[1][1].texture},wideGlow:{value:E[2][1].texture},weights:{value:new e.Vector3}});we.uniforms.weights.value.set(.6,.24,.06);let ue=new e.MeshBasicMaterial({color:0,side:e.DoubleSide});D.push(ue);let te=new e.Vector2,P=new e.Vector4,z=new e.Vector4,b=new e.Color,V=[],W=[],N=[];function G(I,ae){J.material=I,S.setRenderTarget(ae),S.render(me,he)}function Z(I,ae){if(!(I===F&&ae===h)){F=I,h=ae,A.setSize(I,ae),c.setSize(Math.max(1,I>>1),Math.max(1,ae>>1));for(let se=0;se<3;se++){let Q=Math.max(1,Math.round(I/(3*2**se))),De=Math.max(1,Math.round(ae/(3*2**se)));for(let Ie of E[se])Ie.setSize(Q,De)}}}return{render(I,ae){let se=S.getRenderTarget(),Q=S.getActiveCubeFace(),De=S.getActiveMipmapLevel();S.getDrawingBufferSize(te),Z(se?.width??te.x,se?.height??te.y),S.getViewport(P),S.getScissor(z),S.getClearColor(b);let Ie=S.getClearAlpha(),qe=S.getScissorTest(),je=S.autoClear,Qe=S.xr.enabled,Ke=S.toneMapping,Ve=S.outputColorSpace,re=I.background;V.length=W.length=N.length=0;let Fe=()=>{for(let[O,ze]of V)O.material=ze;for(let O=W.length-1;O>=0;O--){let[ze,Be]=W[O];ze.visible=Be}for(let O=N.length-1;O>=0;O--){let[ze,Be]=N[O];ze.value=Be}I.background=re};try{S.xr.enabled=!1,S.autoClear=!0,S.setScissorTest(!1),S.toneMapping=e.NoToneMapping,S.outputColorSpace=e.SRGBColorSpace,S.setRenderTarget(A),S.render(I,ae),I.traverse(R=>{let Le=!1;for(let Ge=R;Ge;Ge=Ge.parent)if(Ge.userData.fireballGlow){Le=!0;break}if(Le)for(let Ge of Array.isArray(R.material)?R.material:R.material?[R.material]:[]){Ge.userData?.previewNonEmissive&&(W.push([Ge,Ge.visible]),Ge.visible=!1);let ie=Ge.uniforms?.uPreviewBloomPass;ie&&(N.push([ie,ie.value]),ie.value=1)}else R.isMesh?(V.push([R,R.material]),R.material=ue):(R.isLine||R.isPoints||R.isSprite)&&(W.push([R,R.visible]),R.visible=!1)}),I.background=null,S.setClearColor(0,1),S.setRenderTarget(c),S.render(I,ae),Fe();let O=c.texture,ze=c.width,Be=c.height;for(let[R,Le]of E)K.uniforms.extractLight.value=O===c.texture?1:0,K.uniforms.source.value=O,K.uniforms.prefilter.value.set(1/ze,1/Be),K.uniforms.stepSize.value.set(1/R.width,0),G(K,R),K.uniforms.extractLight.value=0,K.uniforms.source.value=R.texture,K.uniforms.prefilter.value.set(0,0),K.uniforms.stepSize.value.set(0,1/Le.height),G(K,Le),O=Le.texture,ze=Le.width,Be=Le.height;S.setRenderTarget(se,Q,De),S.setViewport(se?se.viewport:P),S.setScissor(se?se.scissor:z),S.setScissorTest(se?se.scissorTest:qe),J.material=we,S.render(me,he)}finally{Fe(),S.setRenderTarget(null),S.setViewport(P),S.setScissor(z),S.setScissorTest(qe),S.setClearColor(b,Ie),S.autoClear=je,S.xr.enabled=Qe,S.toneMapping=Ke,S.outputColorSpace=Ve,S.setRenderTarget(se,Q,De)}},dispose(){for(let I of D)I.dispose()}}}r.render=(S,F,h)=>{if(v)return;let D=u.get(S);D||(D=U(S),u.set(S,D)),D.render(F,h)};let m=r.dispose.bind(r);r.dispose=()=>{if(!v){v=!0;for(let S of u.values())S.dispose();u.clear(),m()}}}function Ut(e){let r=e.group.getObjectByName("lifecycle-impact"),u=e.group.getObjectByName("preview-added-impact-layers"),v=["1.0,.68,.16","1.0,.96,.76","1.0,.48,.12","1.0,.68,.18",".40,.10,.03","1.0,.56,.10","1.0,.86,.40","1.0,.90,.55",".32,.008,.001","1.0,.19,.015","1.0,.63,.12","1.0,.94,.73","1.0,.12,.015","1.0,.68,.13","1.0,.24,.025","1.0,.95,.70","1.0,.18,.01","1.0,.98,.82",".95,.075,.005","1.0,.55,.11",".65,.14,.015"],U=r.material.uniforms.uColor.value.constructor,m=new U("#ff823e").getHSL({}),S={},F=v.map(T=>{let d=new U().setRGB(...T.split(",").map(Number));return{source:d,hsl:d.getHSL({}),uniform:{value:d.clone()}}});function h(){r.material.uniforms.uColor.value.getHSL(S);let T=S.h-m.h,d=m.s>0?S.s/m.s:0;for(let A of F)Math.abs(T)<1e-9&&Math.abs(d-1)<1e-9?A.uniform.value.copy(A.source):A.uniform.value.setHSL(A.hsl.h+T,Math.min(1,A.hsl.s*d),A.hsl.l)}for(let T of[r,e.group.getObjectByName("lifecycle-impact-wisps"),e.group.getObjectByName("lifecycle-contact-glow"),u])for(let d of Array.isArray(T.material)?T.material:[T.material]){d.uniforms.uColor=r.material.uniforms.uColor;let A=d.fragmentShader;for(let c=0;c<v.length;c++){let E="vec3("+v[c]+")";if(A.includes(E)){let me="uFirePalette"+c;d.uniforms[me]=F[c].uniform,A="uniform vec3 "+me+`;
`+A.split(E).join(me)}}d.fragmentShader=A,d.needsUpdate=!0}let D=e.setOptions.bind(e);e.setOptions=(...T)=>{let d=D(...T);return h(),d},h()}function Vt({THREE:e,spec:r,cap:u,uniforms:v,animated:U,mesh:m,instanced:S,shader:F,noise:h,output:D}){if(r.id!=="fire-explosion"||r.renderStyle!=="toon")return!1;let T=(r.seed??119431)>>>0,d=()=>(T=Math.imul(T,1664525)+1013904223>>>0,T/4294967296),A=`
    float hash3(vec3 p){p=fract(p*.3183099+vec3(.11,.17,.23));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    float field3(vec3 p){
      vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);
    }
    float turbulence(vec3 p){return field3(p)*.64+field3(p*2.03+5.1)*.26+field3(p*4.01-2.7)*.10;}
    vec3 hotColor(vec3 base,float heat){
      vec3 flame=min(base*(1.2+max(0.0,heat)*3.0),vec3(1.0));
      return mix(flame,vec3(1.0,.97,.85),smoothstep(.75,1.10,heat));
    }
  `;function c(Q){return Q.transparent=!1,Q.depthWrite=!0,Q.blending=e.NoBlending,Q.side=e.FrontSide,Q}function E(Q){return Q.blending=e.AdditiveBlending,Q.depthWrite=!1,Q.forceSinglePass=!0,Q}function me(Q,De,Ie,qe=!1){let je=[],Qe=[],Ke=[],Ve=[];for(let Fe=0;Fe<Q;Fe++){let O=je.length/3,ze=[Fe,d(),d(),d()],Be=qe&&Fe===0?1:De,R=qe&&Fe===0?1:Ie;for(let Le=0;Le<=Be;Le++)for(let Ge=0;Ge<=R;Ge++)je.push(0,0,0),Qe.push(Le/Be,Ge/R),Ke.push(...ze);for(let Le=0;Le<Be;Le++)for(let Ge=0;Ge<R;Ge++){let ie=O+Le*(R+1)+Ge,Pe=ie+R+1;Ve.push(ie,Pe,ie+1,ie+1,Pe,Pe+1)}}let re=new e.BufferGeometry;return re.setAttribute("position",new e.Float32BufferAttribute(je,3)),re.setAttribute("uv",new e.Float32BufferAttribute(Qe,2)),re.setAttribute("aSeed",new e.Float32BufferAttribute(Ke,4)),re.setIndex(Ve),re}let he=[],J=[],X=[],xe=[],K=[],we=[],ue=new e.SphereGeometry(1,24,18);for(let Q=0;Q<18;Q++){let De=Q<8,Ie=Q<15,qe=Q*2.399963+d()*.35,je=De?1.12+d()*.2:Ie?.75+d()*.25:.35,Qe=De?.61+d()*.13:Ie?1.22+d()*.18:1.75+d()*.2,Ke=De?.69+d()*.18:Ie?.65+d()*.18:.65+d()*.15,Ve=[Math.cos(qe)*je,Qe,Math.sin(qe)*je,Ke],re=[d(),d(),d(),Q],Fe=he.length/3;we.push(Ve);for(let O=0;O<ue.attributes.position.count;O++)he.push(...ue.attributes.position.array.slice(O*3,O*3+3)),J.push(...ue.attributes.normal.array.slice(O*3,O*3+3)),X.push(...Ve),xe.push(...re);for(let O of ue.index.array)K.push(Fe+O)}ue.dispose();let te=new e.BufferGeometry;for(let[Q,De,Ie]of[["position",he,3],["normal",J,3],["aLobe",X,4],["aSeed",xe,4]])te.setAttribute(Q,new e.Float32BufferAttribute(De,Ie));te.setIndex(K);let P=m(te,c(F(`
    uniform float uTime;uniform vec3 uColor;
    varying vec3 vLocal,vNormal,vView;varying float vHeight,vSeed;
    ${A}
    void main(){
      if(uTime<=0.0||uTime>=1.95)discard;
      vec3 flow=vLocal*2.5+vec3(vSeed*19.0,-uTime*.95,0.0);
      float broad=turbulence(flow),grain=field3(flow*3.4);
      // Holes open from below, then through the lifted crown. Shared 3D noise
      // keeps erosion attached to the volume as the viewing angle changes.
      float burn=smoothstep(.45,2.10,uTime)*.95+(1.0-smoothstep(.0,3.2,vHeight))*.40;
      if(broad+.19<burn)discard;
      vec3 n=normalize(vNormal),view=normalize(-vView);
      float rim=pow(1.0-max(0.0,dot(n,view)),2.4);
      float heat=1.20-uTime*1.9+(vHeight-1.2)*.30+rim*.65+(broad-.5)*.25+vSeed*.05;
      heat-=sin(clamp((uTime-.15)/.80,0.0,1.0)*3.141593)*.12;
      float flame=smoothstep(.32,.68,heat);
      float light=.45+.55*max(0.0,dot(n,normalize(vec3(-.35,.8,.5))));
      vec3 soot=mix(vec3(.003,.0035,.005),vec3(.022,.023,.028),light*(.65+broad*.35));
      soot*=.86+grain*.16*uDetail;
      vec3 color=mix(soot,hotColor(uColor,heat),flame);
      color=mix(color,vec3(1.0,.98,.88),smoothstep(.96,1.23,heat));
      float edge=(1.0-smoothstep(.0,.045,broad+.19-burn))*step(.60,uTime)*(1.0-smoothstep(.65,1.05,uTime));
      color=mix(color,hotColor(uColor,.55),edge*.6);
      gl_FragColor=vec4(color,1.0);${D}
    }`,`
    uniform float uTime;attribute vec4 aLobe,aSeed;
    varying vec3 vLocal,vNormal,vView;varying float vHeight,vSeed;
    ${A}
    vec3 lobeSurface(vec3 point,float t,vec4 seed,mat3 roll){
      float wrinkle=turbulence(point*2.5+seed.x*19.0+vec3(0.0,-t*.95,0.0));
      vec3 local=roll*point,shape=local*vec3(1.05,.88,1.0);
      shape.x+=local.y*local.y*(seed.y-.5)*.35;
      return shape*(.60+wrinkle*.88);
    }
    void main(){
      float t=uTime,launch=1.0-exp(-t*56.0),spread=1.0-exp(-t*32.0);
      float turn=t*(.65+aSeed.x*.55)*(aSeed.z>.5?1.0:-1.0),c=cos(turn),s=sin(turn);
      mat3 roll=mat3(c,s,0.0,-s,c,0.0,0.0,0.0,1.0);
      vLocal=position;vSeed=aSeed.x;
      float swell=(.78+launch*.22)*(1.0+min(t,.9)*.19);
      vec3 center=aLobe.xyz*vec3(spread,launch,spread);
      center.xz*=1.0+min(t,.9)*.12;
      center.y+=max(0.0,t-.3)*(.48+aSeed.y*.4);
      vec3 surface=lobeSurface(position,t,aSeed,roll);
      vec3 tangent=normalize(cross(normal,abs(normal.y)>.99?vec3(1,0,0):vec3(0,1,0))),bitangent=cross(normal,tangent);
      vec3 dx=lobeSurface(normalize(position+tangent*.012),t,aSeed,roll)-surface;
      vec3 dy=lobeSurface(normalize(position+bitangent*.012),t,aSeed,roll)-surface;
      vec3 p=center+surface*aLobe.w*swell;
      p.y=max(.025,p.y);vHeight=p.y;p*=uSize;p.y-=1.35;
      vec4 mv=modelViewMatrix*vec4(p,1.0);vView=mv.xyz;vNormal=normalMatrix*normalize(cross(dx,dy));
      gl_Position=projectionMatrix*mv;
    }`,{},!1)),1);P.name="fire-explosion-billowing-volume";let z=E(F(`
    uniform float uTime;uniform vec3 uColor;varying vec2 vUv;varying float vHeat,vWide;
    void main(){
      float d=length((vUv-.5)*2.0);
      float fade=smoothstep(.0,.018,uTime)*smoothstep(.0,.7,vHeat);
      float alpha=exp(-d*d*mix(5.5,4.8,vWide))*(1.0-smoothstep(.72,1.0,d))*fade*mix(.22,.36,vWide);
      if(alpha<.001)discard;
      gl_FragColor=vec4(min(uColor*2.8,vec3(1.0)),alpha);${D}
    }`,`
    uniform float uTime;attribute vec4 aLobe,aSeed;varying vec2 vUv;varying float vHeat,vWide;
    void main(){
      vUv=uv;float t=uTime,launch=1.0-exp(-t*56.0);vWide=step(17.5,aSeed.x);
      vec3 center=aLobe.xyz*vec3(1.0-exp(-t*32.0),launch,1.0-exp(-t*32.0));
      center.xz*=1.0+min(t,.9)*.12;center.y+=max(0.0,t-.3)*.65;
      center*=uSize;center.y-=1.35;
      vec4 mv=modelViewMatrix*vec4(center,1.0);
      float radius=aLobe.w*(1.0+min(t,.9)*.19)*launch;
      mv.z+=radius*.62*uSize*length(modelMatrix[1].xyz);
      mv.xy+=(uv-.5)*radius*3.6*uSize*length(modelMatrix[1].xyz);
      vHeat=1.0-t*1.8+(aLobe.y-1.2)*.18;
      gl_Position=projectionMatrix*mv;
    }`,{},!0)),b=me(19,1,1),V=[];for(let Q of[...we,[0,1.15,0,1.9]])for(let De=0;De<4;De++)V.push(...Q);b.setAttribute("aLobe",new e.Float32BufferAttribute(V,4));let W=m(b,z,3);W.name="fire-explosion-local-glow";let N=F(`
    uniform float uTime;uniform vec3 uColor;varying vec2 vUv;varying vec4 vSeed;
    ${A}${h}
    void main(){
      float kind=vSeed.x,t=uTime,alpha;vec3 color;
      if(kind<.5){
        vec2 p=(vUv-.5)*2.0;float r=length(p);
        float dist=r+(noise2(p*3.5)-.5)*.24;
        vec2 cells=p*3.0,cell=floor(cells),f=fract(cells);
        float first=10.0,second=10.0;
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
          vec2 at=vec2(float(x),float(y)),id=cell+at;
          vec2 jitter=vec2(hash3(vec3(id,1.0)),hash3(vec3(id,2.0)))*.7+.15;
          float d=length(at+jitter-f);
          if(d<first){second=first;first=d;}else if(d<second)second=d;
        }
        float lava=(1.0-smoothstep(.025,.11,second-first))*(1.0-smoothstep(.3,1.0,dist));
        float heat=1.0-smoothstep(.65,2.8,t);
        color=mix(vec3(.012,.010,.009),hotColor(uColor,.6),lava*heat);
        alpha=(1.0-smoothstep(.7,1.0,dist))*(1.0-smoothstep(2.25,2.8,t))*.85;
      }else if(kind<2.5){
        float edge=sin(vUv.y*3.141593);
        float rough=noise2(vec2(vUv.x*24.0-kind*9.0,vUv.y*6.0-t*.4));
        float fade=1.0-smoothstep(.45,1.05,t);
        alpha=smoothstep(.0,.22,edge)*(.45+rough*.40)*fade*smoothstep(.0,.035,t);
        if(rough+.15<smoothstep(.30,1.4,t)*.6)discard;
        color=mix(vec3(.23,.24,.26),hotColor(uColor,.65),1.0-smoothstep(.30,.68,t));
      }else{
        float rip=noise2(vec2(vUv.x*18.0-kind*7.0,vUv.y*2.0-t*1.8));
        if(rip<.20)discard;
        alpha=sin(vUv.y*3.141593)*.85*smoothstep(.0,.035,t)*(1.0-smoothstep(.22,.56,t));
        color=hotColor(uColor,.85);
      }
      if(alpha<.005)discard;gl_FragColor=vec4(color,alpha);${D}
    }`,`
    uniform float uTime;attribute vec4 aSeed;varying vec2 vUv;varying vec4 vSeed;
    void main(){
      vUv=uv;vSeed=aSeed;vec3 p;
      if(aSeed.x<.5)p=vec3((uv.x-.5)*3.35,.022,(uv.y-.5)*3.35);
      else if(aSeed.x<2.5){
        float t=uTime,angle=uv.x*6.283185;
        float wave=sin(angle*9.0+t*2.0+aSeed.x)*.14+sin(angle*17.0-.7+aSeed.x)*.08+sin(angle*5.0)*.10;
        float radius=(1.0-exp(-t*13.0))*(1.70+aSeed.x*.46)+min(t,1.5)*.62;
        radius+=(uv.y-.5)*(.32+aSeed.x*.15)+wave;
        p=vec3(cos(angle)*radius,.04+sin(uv.y*3.141593)*.025,sin(angle)*radius);
      }else{
        float t=uTime,angle=uv.x*6.283185+t*2.6;
        float r=(1.0-exp(-t*48.0))*(2.12-(aSeed.x-3.0)*.42)+t*.28;
        r+=sin(angle*7.0+aSeed.x)*.045+sin(angle*13.0)*.035;
        p=vec3(cos(angle)*r,.55+(aSeed.x-3.0)*.88+sin(angle*3.0+t*3.0)*.08+(uv.y-.5)*.12,sin(angle)*r);
      }
      p*=uSize;p.y-=1.35;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
    }`,{},!1);N.forceSinglePass=!0;let G=m(me(5,128,4,!0),N,2);G.name="fire-explosion-pressure-and-scorch";let Z=F(`
    uniform float uTime;uniform vec3 uColor;varying vec2 vUv;varying vec4 vSeed;
    ${A}
    void main(){
      float alpha=smoothstep(.0,.025,uTime)*(1.0-smoothstep(.55,1.70,uTime));
      float head=smoothstep(.94,.98,vUv.x),heat=max(head,1.0-smoothstep(.08,.27,uTime));
      alpha*=mix(.28,.95,heat)*smoothstep(.0,.20,vUv.x);
      if(alpha<.005)discard;
      gl_FragColor=vec4(mix(vec3(.19,.19,.20),hotColor(uColor,.70),heat),alpha);${D}
    }`,`
    uniform float uTime;attribute vec4 aSeed;varying vec2 vUv;varying vec4 vSeed;
    
    vec3 path(float age,vec4 seed){
      float angle=seed.x*2.399963+seed.y*.8;
      float travel=(1.0-exp(-age*8.0))*(2.5+seed.z*.8);
      float lift=(1.0-exp(-age*10.0))*(1.4+seed.w*2.6)-age*age*2.8;
      vec3 p=vec3(cos(angle)*travel,max(.055,lift+.35),sin(angle)*travel);
      float curl=sin(age*15.0+seed.y*13.0)*age*.12;
      p+=vec3(-sin(angle)*curl,cos(age*11.0+seed.z*9.0)*age*.06,cos(angle)*curl);
      return p;
    }
  
    void main(){
      vUv=uv;vSeed=aSeed;
      float t=max(0.0,uTime-aSeed.y*.025),tail=max(0.0,t-.5),age=mix(tail,t,uv.x);
      vec3 p=path(age,aSeed),direction=normalize(path(age+.002,aSeed)-p);
      vec3 side=normalize(cross(direction,vec3(0.0,1.0,.01))),up=cross(side,direction);
      float width=mix(.020,.055,smoothstep(.95,1.0,uv.x))*(.5+sin(uv.x*3.141593)*.5);
      p+=(side*cos(uv.y*6.283185)+up*sin(uv.y*6.283185))*width;
      p*=uSize;p.y-=1.35;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
    }`,{},!1);Z.forceSinglePass=!0;let I=m(me(11,32,4),Z,2);I.name="fire-explosion-ballistic-trails";let ae=E(F(`
    uniform vec3 uColor;varying vec2 vUv;varying float vFade,vSeed;
    ${A}
    void main(){
      vec2 p=(vUv-.5)*2.0;float d=abs(p.x)+abs(p.y);
      float core=1.0-smoothstep(.08,.48,d),halo=exp(-d*d*4.0)*(1.0-smoothstep(.7,1.0,d));
      float alpha=(core+halo*.45)*vFade;
      if(alpha<.005)discard;
      gl_FragColor=vec4(mix(hotColor(uColor,.65),vec3(1.0,.98,.87),core),alpha);${D}
    }`,`
    attribute vec4 seed;uniform float uTime;varying vec2 vUv;varying float vFade,vSeed;
    void main(){
      vUv=uv;vSeed=seed.w;float t=max(0.0,uTime-seed.y*.08);
      float angle=seed.x*6.283185,travel=(1.0-exp(-t*12.0))*(1.2+seed.z*2.3);
      vec3 p=vec3(cos(angle)*travel,max(.04,(1.0-exp(-t*8.0))*(.25+seed.w*1.7)-t*t*1.4),sin(angle)*travel);
      vec3 velocity=vec3(cos(angle)*exp(-t*5.0),.4+seed.w-t*2.0,sin(angle)*exp(-t*5.0));
      vec2 axis=(modelViewMatrix*vec4(velocity,0.0)).xy;
      float len=length(axis);axis=len>.0001?axis/len:vec2(1,0);
      vec2 side=vec2(-axis.y,axis.x);
      p*=uSize;p.y-=1.35;vec4 mv=modelViewMatrix*vec4(p,1.0);
      float streakLength=(.18+seed.z*.38)*(1.0-smoothstep(.12,.55,t))+.09;
      float width=.08+seed.w*.07;
      mv.xy+=(axis*position.x*streakLength+side*position.y*width)*uSize*length(modelMatrix[1].xyz);
      vFade=smoothstep(.0,.015,t)*(1.0-smoothstep(.40,1.4+seed.w*.6,t));
      gl_Position=projectionMatrix*mv;
    }`,{},!0)),se=S(new e.PlaneGeometry(1,1),u,1,ae,3);return se.name="fire-explosion-embers",U.push(()=>{let Q=v.uTime.value;P.visible=Q>0&&Q<1.95,W.visible=Q>0&&Q<.68,G.visible=Q>0&&Q<2.8,I.visible=Q>0&&Q<1.7,se.visible=Q>0&&Q<2.1,G.geometry.setDrawRange(0,6+(Q<.56?4:Q<1.05?2:0)*128*4*6)}),!0}function dt({THREE:e,spec:r,cap:u,uniforms:v,animated:U,mesh:m,instanced:S,shader:F,output:h,variation:D}){if(r.id!=="billowing-airburst")return!1;let T=3,d=.5,A=(r.seed??829648)>>>0,c=()=>(A=Math.imul(A,1664525)+1013904223>>>0,A/4294967296),E=`
    float hash3(vec3 p){p=fract(p*.3183099+vec3(.11,.17,.23));p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
    float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(mix(hash3(i),hash3(i+vec3(1,0,0)),f.x),mix(hash3(i+vec3(0,1,0)),hash3(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash3(i+vec3(0,0,1)),hash3(i+vec3(1,0,1)),f.x),mix(hash3(i+vec3(0,1,1)),hash3(i+vec3(1,1,1)),f.x),f.y),f.z);}
    float billow(vec3 p){return noise3(p)*.65+noise3(p*2.07+7.3)*.25+noise3(p*4.11-3.1)*.10;}
    float flameHeat(float age,float pattern){
      return 1.0-smoothstep(.26,.59,age*1.4+(.5-pattern)*.24);
    }
    vec3 heatColor(vec3 base,float heat){
      vec3 ember=base*vec3(.60,.025,.012);
      vec3 flame=mix(ember,base*vec3(1.05,.13,.06),smoothstep(.18,.72,heat));
      return mix(flame,vec3(1.0,.16,.025),smoothstep(.86,1.18,heat));
    }
  `,me=Array.from({length:6},()=>new e.Vector4),he=Array.from({length:6},()=>new e.Vector4),J=new e.Vector3,X={uJetPaths:{value:me},uJetBends:{value:he},uBurstOffset:{value:J}};D.reset=()=>{let Ce=(D.seed^r.seed)>>>0,L=()=>(Ce=Math.imul(Ce,1664525)+1013904223>>>0,Ce/4294967296);for(let Y=0;Y<6;Y++){let oe,Ae,Ne,Ue=!1;for(let be=0;be<64&&!Ue;be++){Ae=L()*1.84-.92;let Re=L()*Math.PI*2,_e=Math.sqrt(1-Ae*Ae);oe=Math.cos(Re)*_e,Ne=Math.sin(Re)*_e,Ue=me.slice(0,Y).every(C=>oe*C.x+Ae*C.y+Ne*C.z<.78)}if(!Ue){let be=1/0;for(let Re=0;Re<192;Re++){let _e=1-2*(Re+.5)/192,C=Re*2.399963,ce=Math.sqrt(1-_e*_e),ne=Math.cos(C)*ce,Te=Math.sin(C)*ce,ve=-1;for(let ee=0;ee<Y;ee++)ve=Math.max(ve,ne*me[ee].x+_e*me[ee].y+Te*me[ee].z);ve<be&&(be=ve,oe=ne,Ae=_e,Ne=Te)}}me[Y].set(oe,Ae,Ne,3.4+L()*1.2),he[Y].set((L()-.5)*.8,(L()-.5)*.65,L()*.035,.82+L()*.3)}J.set(L()*19,L()*19,L()*19)},D.reset();let xe=(r.seed??829648)>>>0,K=dt.geometryTemplate;(!K||K.THREE!==e||K.seed!==xe)&&(K={THREE:e,seed:xe,lobes:[],samples:[],states:[]},dt.geometryTemplate=K);let we=[];function ue(Ce){let L=Ce?1:0,Y=K.lobes[L];if(Y)return we.push(...K.samples[L]),A=K.states[L],Y.clone();let oe=we.length,Ae=new e.SphereGeometry(1,Ce?20:40,Ce?14:28),Ne=[],Ue=[],be=[],Re=[],_e=[],C=24,ce=Ce?144:9;for(let Te=0;Te<ce;Te++){let ve=Ce?Math.floor(Te/C):-1,ee=Ce?Te%C:Te,j=Te*2.399963+(c()-.5)*.35,le=1-2*(Te+.5)/ce,pe=Math.sqrt(Math.max(0,1-le*le)),fe=Ce?ee/23:0,Se=Ce?[fe,(c()-.5)*.3,(c()-.5)*.3,ee===23?.33:.17+c()*.14]:Te===0?[0,0,0,1.14]:[Math.cos(j)*pe*.86,le*.72,Math.sin(j)*pe*.86,.72+c()*.19],i=[c(),ve,fe,c()];(!Ce||ee%3===0||ee===23)&&we.push({lobe:Se,data:i});let k=Ne.length/3;for(let B=0;B<Ae.attributes.position.count;B++)Ne.push(Ae.attributes.position.array[B*3],Ae.attributes.position.array[B*3+1],Ae.attributes.position.array[B*3+2]),Ue.push(Ae.attributes.normal.array[B*3],Ae.attributes.normal.array[B*3+1],Ae.attributes.normal.array[B*3+2]),be.push(...Se),Re.push(...i);for(let B of Ae.index.array)_e.push(k+B)}let ne=new e.BufferGeometry;for(let[Te,ve,ee]of[["position",Ne,3],["normal",Ue,3],["aLobe",be,4],["aData",Re,4]])ne.setAttribute(Te,new e.Float32BufferAttribute(ve,ee));return ne.setIndex(_e),Ce&&(ne.userData.jetIndexCount=Ae.index.count*C),Ae.dispose(),K.states[L]=A,K.lobes[L]=ne.clone(),K.samples[L]=we.slice(oe),ne}let te=`
    void lobeMotion(float t,out vec3 center,out float swell,out float age){
      age=t;
      if(aData.y>=0.0){
        vec4 path=uJetPaths[int(aData.y)],bend=uJetBends[int(aData.y)];
        float u=aData.z;age=max(0.0,t-.025-bend.z-u*.11);
        float travel=(1.0-exp(-max(0.0,t-.045)*6.5))*path.w;
        vec3 d=path.xyz,side=normalize(cross(d,vec3(.13,1.0,.07))),up=normalize(cross(side,d));
        center=d*(.65+travel*u);
        center+=side*(sin(u*3.141593)*bend.x+aLobe.y)+up*(sin(u*3.7)*bend.y+aLobe.z);
        float drift=max(0.0,t-.65);
        center+=side*(aData.x-.5)*drift*.32+up*(aData.w-.5)*drift*.22;
        center.y+=drift*(.12+.14*u);
        swell=(1.0-exp(-age*30.0))*(1.0+min(t,.8)*.36)*bend.w;
      }else{
        float launch=1.0-exp(-t*19.0);
        float c=cos(t*.23),s=sin(t*.23);
        center=vec3(c*aLobe.x+s*aLobe.z,aLobe.y,-s*aLobe.x+c*aLobe.z)*launch;
        center*=1.0+min(t,.65)*.27;
        center.y+=max(0.0,t-.55)*(.14+aData.w*.16);
        center+=normalize(aLobe.xyz+vec3(.001))*smoothstep(.8,2.0,t)*.23;
        swell=launch*(1.0+min(t,.6)*.22);
      }
    }
  `,P=`
    uniform float uTime,uDetail,uQuantity;
    attribute vec4 aLobe,aData;
    uniform vec4 uJetPaths[6],uJetBends[6];uniform vec3 uBurstOffset;
    varying vec3 vSurface,vNormal,vView;varying float vSeed,vJet,vAlong,vAge;
    ${E}
    ${te}
    vec3 surface(vec3 p,float t){
      float turn=t*(.52+aData.w*.40),c=cos(turn),s=sin(turn);
      vec3 r=vec3(c*p.x+s*p.z,p.y,-s*p.x+c*p.z);
      float rolling=sin(r.x*3.1+t*.8+aData.x*6.0)*sin(r.y*3.4-t*.6+aData.w*5.0)*sin(r.z*2.6+t*.5);
      float broad=noise3(r*2.1+uBurstOffset+vec3(0,-t*.25,0));
      float curls=pow(.5+.5*sin(r.x*5.0+t*.55+aData.x*7.0)*cos(r.y*4.0-t*.45)*sin(r.z*4.5+t*.3),2.0);
      float shape=1.0+rolling*(.08+.045*uDetail)+(broad-.5)*.14+curls*(.13+.055*uDetail);
      return r*shape;
    }
    void main(){
      float t=uTime;vSeed=aData.x;vJet=aData.y;vAlong=aData.z;vAge=t;
      vec3 p=surface(position,t);
      vec3 tangent=normalize(cross(normal,abs(normal.y)>.98?vec3(1,0,0):vec3(0,1,0))),bitangent=cross(normal,tangent);
      vec3 dx=surface(normalize(position+tangent*.012),t)-p;
      vec3 dy=surface(normalize(position+bitangent*.012),t)-p;
      vec3 center;float swell,age;lobeMotion(t,center,swell,age);vAge=age;
      vec3 localNormal=normalize(cross(dx,dy));
      #if AIRBURST_JETS == 1
        vec3 d=uJetPaths[int(aData.y)].xyz;p=d*dot(p,d)*1.24+(p-d*dot(p,d));
        localNormal-=d*dot(localNormal,d)*(1.0-1.0/1.24);
      #else
        p*=vec3(1.08,.94,1.0);localNormal/=vec3(1.08,.94,1.0);
      #endif
      p=center+p*aLobe.w*swell;
      vSurface=p;vNormal=normalize(normalMatrix*normalize(localNormal));
      vec4 mv=modelViewMatrix*vec4(p*uSize,1.0);vView=mv.xyz;
      gl_Position=projectionMatrix*mv;
    }
  `,z=`
    uniform float uTime,uQuantity;uniform vec3 uColor,uBurstOffset;
    varying vec3 vSurface,vNormal,vView;varying float vSeed,vJet,vAlong,vAge;
    ${E}
    void main(){
      if(uTime<=0.0||uTime>=2.4)discard;
      #if AIRBURST_JETS == 1
        if(vJet>=uQuantity||vAge<=.001)discard;
      #endif
      float t=uTime;
      vec3 flow=vSurface*1.65+uBurstOffset+vec3(0,-t*.36,t*.12);
      float broad=billow(flow),fine=noise3(flow*3.0);
      float localTime=t-vSeed*.14-vAlong*.08;
      float erosion=smoothstep(.72,2.16,localTime);
      float matter=broad*.72+fine*.12+.22;
      float edge=matter-erosion;
      float coverage=smoothstep(-.035,.065,edge);
      coverage*=1.0-smoothstep(1.8,2.4,t);
      if(coverage<.48)discard;
      vec3 n=normalize(vNormal),view=normalize(-vView);
      vec3 light=normalize(mat3(viewMatrix)*vec3(-.45,.8,.45));
      float diffuse=max(0.0,dot(n,light));
      float rim=pow(1.0-max(0.0,dot(n,view)),1.65);
      float heatAge=t;
      #if AIRBURST_JETS == 1
        heatAge=t-vAlong*.157;
      #endif
      float burn=flameHeat(heatAge,broad);
      // Key lighting shapes cooler folds; it never multiplies white-hot emission.
      float hot=burn*(.78+(broad-.5)*1.0+rim*.17);
      float whiteHot=pow(smoothstep(.84,1.10,hot),2.2);
      vec3 soot=mix(vec3(.002,.0025,.004),vec3(.022,.025,.033),pow(diffuse,1.1));
      soot*=.80+broad*.30;
      // Compress emissive energy before the LDR output clips away the hot folds.
      vec3 warmSurface=heatColor(uColor,.24+hot*.52)*(.8+burn*1.6)*(.30+.70*diffuse)*${d.toFixed(1)};
      vec3 hotEmission=vec3(1.0,.46,.075)*(1.0+burn*${T.toFixed(1)})*${d.toFixed(1)};
      vec3 thermalMix=vec3(whiteHot,whiteHot,pow(whiteHot,2.0));
      vec3 fire=mix(vec3(1.0)-exp(-warmSurface),vec3(1.0)-exp(-hotEmission),thermalMix);
      vec3 color=mix(soot,fire,smoothstep(.20,.72,burn));
      float residual=(1.0-smoothstep(.40,1.08,heatAge*1.4))*(1.0-burn);
      float seams=pow(smoothstep(.35,.72,broad),1.35);
      float hotEdges=(rim*1.35+pow(max(0.0,broad-.48)*2.0,3.0)*.45)*seams;
      vec3 edgeLight=heatColor(uColor,.60+hotEdges*.20)*hotEdges*residual*${(T*d).toFixed(1)};
      color+=(vec3(1.0)-color)*(vec3(1.0)-exp(-edgeLight));
      // A solid, dark billow first; irregular holes open before the last thin wisps fade.
      gl_FragColor=vec4(color,1.0);${h}
    }
  `;function b(Ce){let L=F(z,P,X,!1,{AIRBURST_JETS:Ce?1:0});return L.transparent=!1,L.depthWrite=!0,L.blending=e.NoBlending,L.side=e.FrontSide,L}let V=m(ue(!1),b(!1),1);V.name="airburst-core";let W=m(ue(!0),b(!0),1);W.name="airburst-jets";let N=[],G=[],Z=[],I=[],ae=[];for(let{lobe:Ce,data:L}of we){let Y=N.length/3;for(let[oe,Ae]of[[-1,-1],[1,-1],[-1,1],[1,1]])N.push(oe,Ae,0),G.push((oe+1)/2,(Ae+1)/2),Z.push(...Ce),I.push(...L);ae.push(Y,Y+1,Y+2,Y+2,Y+1,Y+3)}let se=new e.BufferGeometry;for(let[Ce,L,Y]of[["position",N,3],["uv",G,2],["aLobe",Z,4],["aData",I,4]])se.setAttribute(Ce,new e.Float32BufferAttribute(L,Y));se.setIndex(ae),se.userData.coreIndexCount=we.filter(Ce=>Ce.data[1]<0).length*6,se.userData.jetIndexCount=we.filter(Ce=>Ce.data[1]===0).length*6;let Q=F(`
    uniform vec3 uColor;varying vec2 vUv;varying float vHeat,vJet,vHot;
    void main(){
      float r=length((vUv-.5)*2.0);
      if(r>=1.0)discard; // Outside the original zero-alpha footprint.
      // Center-weighted soft falloff: no flat bright band around the silhouette.
      float softHalo=exp(-r*r*5.0)*.6+exp(-r*r*2.0)*.4;
      float alpha=softHalo*(1.0-smoothstep(.65,1.0,r));
      alpha*=vHeat*(vJet>=0.0?.085:.065)*${(T*d).toFixed(1)};
      if(alpha<.002)discard;
      vec3 tint=uColor*vec3(.72,.12,.06);
      tint=mix(tint,vec3(.85,.045,.008),vHot*exp(-r*r*8.0)*.12);
      gl_FragColor=vec4(tint,alpha);${h}
    }`,`
    uniform float uTime,uQuantity;uniform vec4 uJetPaths[6],uJetBends[6];uniform vec3 uBurstOffset;
    attribute vec4 aLobe,aData;varying vec2 vUv;varying float vHeat,vJet,vHot;
    ${E}
    ${te}
    void main(){
      vUv=uv;vJet=aData.y;vec3 center;float swell,age;lobeMotion(uTime,center,swell,age);
      float heatAge=uTime-(aData.y>=0.0?aData.z*.157:0.0);
      float pattern=billow(center*1.65+uBurstOffset+vec3(0,-uTime*.36,uTime*.12));
      vHot=flameHeat(heatAge,pattern);
      float cooling=1.0-smoothstep(.40,1.08,heatAge*1.4);
      vHeat=(1.0-exp(-age*30.0))*(vHot+cooling*(1.0-vHot)*.30);
      if(aData.y>=uQuantity||age<=0.0)vHeat=0.0;
      // Maximum fragment alpha occurs at the center. Skip an entire quad only
      // when even its center is below the existing fragment discard threshold.
      if(vHeat*(vJet>=0.0?.085:.065)*${(T*d).toFixed(1)}<.00199){gl_Position=vec4(2,2,2,1);return;}
      float bodyRadius=aLobe.w*swell*1.2;
      float radius=bodyRadius+(aData.y>=0.0?1.05:1.8)*min(1.0,swell);
      vec4 mv=modelViewMatrix*vec4(center*uSize,1.0);
      float scale=length(modelMatrix[1].xyz)*uSize;
      mv.xy+=position.xy*radius*scale;
      gl_Position=projectionMatrix*mv;
    }`,X,!0);Q.blending=e.AdditiveBlending,Q.forceSinglePass=!0,Q.transparent=!1,Q.depthTest=!0,Q.depthWrite=!1;let De=m(se,Q,0);De.name="airburst-glow";let Ie=()=>{let Ce=Math.round(v.uQuantity.value);W.geometry.setDrawRange(0,W.geometry.userData.jetIndexCount*Ce),se.setDrawRange(0,se.userData.coreIndexCount+se.userData.jetIndexCount*Ce)};W.onBeforeRender=Ie,De.onBeforeRender=Ie;let qe=F(`uniform float uTime;uniform vec3 uColor;varying vec2 vLocal;
    void main(){
      float t=uTime,r=length(vLocal);
      float burst=smoothstep(0.0,.012,t)*(1.0-smoothstep(.028,.090,t));
      float disk=exp(-pow(r/1.13,6.0));
      float halo=exp(-r*r*.8)*.16;
      float alpha=(disk+halo)*burst;
      if(alpha<.002)discard;
      vec3 color=mix(mix(uColor,vec3(1.0,.63,.18),.7),vec3(1.0,.88,.56),disk);
      gl_FragColor=vec4(color*1.65*${d.toFixed(1)},clamp(alpha,0.0,1.0));${h}
    }`,`varying vec2 vLocal;void main(){
      vLocal=position.xy*vec2(6.4,4.4);
      float scale=length(modelMatrix[1].xyz)*uSize;
      vec4 mv=modelViewMatrix*vec4(0,0,0,1);mv.z+=1.35*scale;
      mv.xy+=vLocal*scale;gl_Position=projectionMatrix*mv;
    }`,{},!0);qe.blending=e.AdditiveBlending,qe.forceSinglePass=!0;let je=m(new e.PlaneGeometry(1,1),qe,4);je.name="airburst-flash";let Qe=F(`uniform float uTime;uniform vec3 uBurstOffset;varying vec2 vWave;
    void main(){
      float r=length(vWave);if(r<.70||r>1.02)discard;
      float a=atan(vWave.y,vWave.x);
      float contour=.88+sin(a*11.0+uBurstOffset.x)*.042+sin(a*19.0+uBurstOffset.y)*.021+sin(a*5.0+uBurstOffset.z)*.027;
      float width=(.027+.008*sin(a*7.0+uBurstOffset.y))/1.5;
      float band=1.0-smoothstep(width*.4,width,abs(r-contour));
      float life=smoothstep(.035,.055,uTime)*(1.0-smoothstep(.045,.250,uTime));
      float alpha=band*life*.50;
      if(alpha<.003)discard;
      gl_FragColor=vec4(vec3(.27,.29,.34),alpha);${h}
    }`,`uniform float uTime;varying vec2 vWave;
    void main(){
      float t=max(0.0,uTime-.035),radius=1.5*min(5.8,.58+t*28.0);
      vWave=position.xy*2.0;vec4 mv=modelViewMatrix*vec4(0,0,0,1);
      mv.xy+=vWave*radius*uSize*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;
    }`,X,!1);Qe.forceSinglePass=!0;let Ke=m(new e.PlaneGeometry(1,1),Qe,2);Ke.name="airburst-shockwave";let Ve=[],re=[],Fe=[],O=[];for(let Ce=0;Ce<2;Ce++){let L=Ve.length/3;for(let Y=0;Y<=96;Y++)for(let oe=0;oe<2;oe++)Ve.push(0,0,0),re.push(Y/96,oe),Fe.push(Ce);for(let Y=0;Y<96;Y++){let oe=L+Y*2;O.push(oe,oe+2,oe+1,oe+1,oe+2,oe+3)}}let ze=new e.BufferGeometry;ze.setAttribute("position",new e.Float32BufferAttribute(Ve,3)),ze.setAttribute("uv",new e.Float32BufferAttribute(re,2)),ze.setAttribute("aArc",new e.Float32BufferAttribute(Fe,1)),ze.setIndex(O);let Be=F(`
    uniform float uTime;uniform vec3 uColor,uBurstOffset;varying vec2 vUv;varying float vArc;
    ${E}
    void main(){
      float t=uTime-vArc*.035;
      float folds=noise3(vec3(vUv.x*15.0,vUv.y*1.9,uTime*1.8)+uBurstOffset+vArc*5.0);
      float tear=smoothstep(mix(.58,.34,vArc),mix(1.06,.85,vArc),t);
      float matter=folds*.65+sin(vUv.x*3.141593)*.35;
      float coverage=smoothstep(tear-.05,tear+.065,matter);
      float edge=abs(vUv.y-.5)*2.0;
      float alpha=(1.0-smoothstep(.62,1.0,edge))*pow(max(0.0,sin(vUv.x*3.141593)),.42)*coverage;
      alpha*=smoothstep(.055,.15,t)*(1.0-smoothstep(.75,1.08,t));
      if(alpha<.005)discard;
      float crease=pow(.5+.5*sin(vUv.x*33.0-uTime*7.0+vArc*4.0),2.0);
      vec3 tint=uColor*vec3(1.0,.16,.08);
      tint=mix(tint,vec3(1.0,.20,.025),crease*.30*(1.0-smoothstep(.15,.48,uTime)));
      gl_FragColor=vec4(tint*(1.25+folds*.65)*(1.0-vArc*.18)*${d.toFixed(1)},alpha);${h}
    }`,`
    uniform float uTime;uniform vec3 uBurstOffset;attribute float aArc;varying vec2 vUv;varying float vArc;
    vec3 ribbon(float u,float t){
      float phase=aArc*3.8+uBurstOffset.x*.11;
      float angle=u*(3.35-aArc*.45)+aArc*2.6+t*.55;
      float launch=1.0-exp(-max(0.0,t-.035)*24.0);
      float r=(2.02+aArc*.16+.20*sin(u*13.0-t*3.4+phase)+.10*sin(u*29.0+t*5.0))*launch;
      vec3 p=vec3(cos(angle)*r,sin(u*9.0-t*3.8+phase)*.30+sin(u*19.0+t*4.0)*.11,sin(angle)*r);
      float tilt=.35+aArc*.86;float y=p.y*cos(tilt)-p.z*sin(tilt);p.z=p.y*sin(tilt)+p.z*cos(tilt);p.y=y;
      p.y+=aArc*.16-(1.0-aArc)*(u-.5)*.85;return p;
    }
    void main(){
      vUv=uv;vArc=aArc;float t=max(0.0,uTime-aArc*.035);
      vec4 mv=modelViewMatrix*vec4(ribbon(uv.x,t)*uSize,1.0);
      vec4 next=modelViewMatrix*vec4(ribbon(uv.x+.004,t)*uSize,1.0);
      vec2 tangent=next.xy-mv.xy;tangent=length(tangent)>.0001?normalize(tangent):vec2(1,0);
      float width=(.10+.34*pow(max(0.0,sin(uv.x*3.141593)),.7))*(.68+.32*sin(uv.x*23.0-t*6.0+aArc));
      width*=1.0-smoothstep(.5,1.0,t)*.55;
      float twist=uv.x*10.0-t*4.0+aArc*.9;width*=(.65+.35*sin(twist))*mix(1.0,.24,aArc);
      mv.z+=(uv.y-.5)*width*sin(twist)*uSize*length(modelMatrix[1].xyz);
      mv.xy+=vec2(-tangent.y,tangent.x)*(uv.y-.5)*width*uSize*length(modelMatrix[1].xyz);
      gl_Position=projectionMatrix*mv;
    }`,X,!1);Be.forceSinglePass=!0;let R=m(ze,Be,3);R.name="airburst-arcs";let Le=[],Ge=[],ie=[],Pe=[];for(let Ce=0;Ce<=28;Ce++)for(let L=0;L<2;L++)Le.push(0,0,0),Ge.push(Ce/28,L),ie.push(0);for(let Ce=0;Ce<28;Ce++){let L=Ce*2;Pe.push(L,L+2,L+1,L+1,L+2,L+3)}let Ye=Le.length/3;for(let[Ce,L]of[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5]])Le.push(Ce,L,0),Ge.push(Ce+.5,L+.5),ie.push(1);Pe.push(Ye,Ye+1,Ye+2,Ye+2,Ye+1,Ye+3);let $e=new e.BufferGeometry;$e.setAttribute("position",new e.Float32BufferAttribute(Le,3)),$e.setAttribute("uv",new e.Float32BufferAttribute(Ge,2)),$e.setAttribute("aPart",new e.Float32BufferAttribute(ie,1)),$e.setIndex(Pe);let Ze=F(`
    uniform vec3 uColor;varying vec2 vUv;varying float vFade,vPart,vLong;
    void main(){
      float alpha;vec3 color;vec3 particleColor=uColor;
      if(vPart>.5){
        float r=length((vUv-.5)*2.0);
        float core=exp(-r*r*28.0),halo=exp(-r*r*4.0)*(1.0-smoothstep(.65,1.0,r));
        alpha=(core*.98+halo*.48)*vFade;
        color=particleColor*(.5*${T.toFixed(1)});
      }else{
        if(vLong<.5)discard;
        float edge=abs(vUv.y-.5)*2.0;
        alpha=exp(-edge*edge*3.5)*smoothstep(0.0,.16,vUv.x)*(.35+.50*vUv.x)*vFade;
        color=mix(vec3(.24,.20,.23),particleColor,pow(vUv.x,10.0));
      }
      if(alpha<.003)discard;
      gl_FragColor=vec4(color,alpha);${h}
    }`,`
    attribute vec4 seed;attribute float aPart;uniform float uTime;uniform vec3 uBurstOffset;
    varying vec2 vUv;varying float vFade,vPart,vLong;
    vec3 emberPath(float age,float isLong){
      // Fixed launch heading; drag slows expansion without steering the particle.
      float launchAngle=seed.x*6.283185+uBurstOffset.x*.17;
      float launchY=seed.y*1.82-.91;
      float horizontal=sqrt(max(0.0,1.0-launchY*launchY));
      vec3 launchDirection=vec3(cos(launchAngle)*horizontal,launchY,sin(launchAngle)*horizontal);
      float outwardDistance=(1.0-exp(-age*mix(3.8,2.5,isLong)))*mix(2.7+seed.z*2.0,5.15+seed.w*.15,isLong);
      float gravityDrop=age*age*(1.1+seed.w*.2);
      return launchDirection*(.12+outwardDistance)-vec3(0,gravityDrop,0);
    }
    void main(){
      vUv=uv;vPart=aPart;vLong=step(.90,seed.z);
      if(aPart<.5&&vLong<.5){vFade=0.0;gl_Position=vec4(2,2,2,1);return;}
      float age=max(0.0,uTime-.015-seed.w*.11);
      float life=mix(.55+seed.w*.5,1.38+seed.w*.28,vLong);
      vFade=smoothstep(0.0,.025,age)*(1.0-smoothstep(life*.54,life,age));
      vFade*=.88+.12*sin(age*(18.0+seed.y*15.0)+seed.x*11.0);
      float sampleAge=age;
      if(aPart<.5){sampleAge=max(0.0,age-(1.0-uv.x)*(.48+seed.w*.28));vFade*=smoothstep(0.0,.055,sampleAge)*vLong;}
      vec4 mv=modelViewMatrix*vec4(emberPath(sampleAge,vLong)*uSize,1.0);
      vec4 next=modelViewMatrix*vec4(emberPath(sampleAge+.008,vLong)*uSize,1.0);
      float scale=uSize*length(modelMatrix[1].xyz);
      // Perspective division also handles motion toward the camera.
      vec4 clip=projectionMatrix*mv,nextClip=projectionMatrix*next;
      vec2 projectedDelta=(nextClip.xy/max(nextClip.w,.0001)-clip.xy/max(clip.w,.0001))/vec2(projectionMatrix[0][0],projectionMatrix[1][1]);
      float projectedSpeed=length(projectedDelta)*max(-mv.z,.0001)/max(.008*scale,.0001);
      float directionWeight=smoothstep(.02,.20,projectedSpeed);
      vec2 tangent=length(projectedDelta)>.000001?normalize(projectedDelta):vec2(1,0);
      vec2 side=vec2(-tangent.y,tangent.x);
      if(aPart>.5){
        float diameter=1.5*mix(.105+seed.w*.075,.36+seed.w*.12,vLong);
        float streak=1.0+(1.0-vLong)*(1.0-smoothstep(.025,.22,age))*1.7*directionWeight;
        mv.xy+=(tangent*position.x*diameter*streak+side*position.y*diameter)*scale;
      }else{
        float width=1.5*(.045+seed.w*.035)*(.25+.75*uv.x);
        mv.xy+=side*(uv.y-.5)*width*scale*directionWeight;
      }
      gl_Position=projectionMatrix*mv;
    }`,X,!1);Ze.forceSinglePass=!0;let at=S($e,u,1,Ze,4);return at.name="airburst-embers",U.push(()=>{let Ce=Math.round(v.uTime.value*1e8)/1e8;Ie(),V.visible=Ce>0&&Ce<2.11,W.visible=Ce>0&&Ce<2.11,De.visible=Ce>0&&Ce<1.3,je.visible=Ce>0&&Ce<.09,Ke.visible=Ce>.035&&Ce<.25,R.visible=Ce>.055&&Ce<1.1,at.visible=Ce>.015&&Ce<1.8}),!0}let _=Object.freeze({plasmaLife:.14,ejectionLife:.5,glintLife:.5,flareLife:.075,pressureLife:1,compressionStart:3.47,compressionScale:.65/3,coreFlashLife:.06,duration:5.15,lowerRadius:2.3,upperRadius:6.21,baseY:.04,height:4.4,centerY:2.24,chains:12,maxLinks:48,chainStart:.45,chainEnd:.85,chainBend:1.05,chainSettle:.4,orbStart:1.15,burst:3.65,settle:.036,attack:.012,overshoot:1.1,restRadius:.2,blastRadius:4.2,blastExpand:.08,breakTravel:.12,orbWarp:.125,blastPieces:252,blastLife:1.3,warpLife:1.5,warpCycles:10,warpPower:.495,warpRadius:4.2,waveRadius:10.6,waveWidth:4.3,waveExpand:.8,waveLife:.8,waveHeight:.18,arcGroups:6,arcLife:.16,fragmentScale:.5,fragmentImpulse:6.4,fragmentSpread:.6,auraTrail:.56,inkTrail:.84,auraCount:16,inkCount:12,inkMinRadius:7.8,inkRadius:10.1,inkCoreRadius:.72,inkTurnsMin:1,inkTurnsMax:2,inkLead:.18,inkPullLead:.28,fieldArcs:36,fieldLife:1.3}),vt=[[1.35,.38],[1.85,.58],[2.3,.8],[2.7,1.02],[3.05,1.24],[3.35,1.45]],rt=Object.freeze(vt.flatMap(([e,r],u)=>Array.from({length:5},(v,U)=>Object.freeze([e+((vt[u+1]?.[0]??3.65)-e)*U/5,(vt[u-1]?.[1]??.2)+(r-(vt[u-1]?.[1]??.2))*(U+1)/5])))),ot=e=>Math.max(0,Math.min(1,e)),st=(e,r,u)=>{let v=ot((u-e)/(r-e));return v*v*(3-2*v)};function _t(e,r,u={}){if(e>=_.burst){let F=Math.round((e-_.burst)*1e6),h=11e4+r%5*11e3,D=F+r*19e3;return u.event=1e3+Math.floor(D/h),u.age=D%h/1e6,u.duration=.045+r%3*.01,u.alpha=(F<25e3||u.age<u.duration?1:0)*(1-st(.9,_.fieldLife,F/1e6)),u}let v=143e3+r%7*9e3,U=65e4+r*17e3,m=Math.round(Math.min(e,_.burst)*1e6),S=Math.floor((m-U)/v);return u.event=Math.max(0,S),u.age=(m-U-S*v)/1e6,u.duration=.07+(r+Math.max(0,S)*3)%5*.01,u.alpha=S>=0&&u.age<u.duration?1:0,u}function gt(e,r={}){let u=Number.isFinite(e)?Math.max(0,e):0,v=_.restRadius,U=0,m=Math.min(u,_.compressionStart);for(let[D,T]of rt){if(m<D)break;let d=m-D,A=T*_.overshoot;if(d<_.attack){let c=ot(d/_.attack);v+=(A-v)*(1-Math.pow(1-c,3)),U=Math.sin(c*Math.PI*.5);break}if(d<_.attack+_.settle){let c=ot((d-_.attack)/_.settle);v=A+(T-A)*(1-Math.pow(1-c,2)),U=1-st(0,1,c);break}v=T}if(u>=_.compressionStart){U=0;for(let[d]of rt){if(u<d)break;let A=u-d;if(A<_.attack){U=Math.sin(ot(A/_.attack)*Math.PI*.5);break}if(A<_.attack+_.settle){U=1-st(0,1,ot((A-_.attack)/_.settle));break}}let D=v,T=ot((u-_.compressionStart)/(_.burst-_.compressionStart));v=D*(1-(1-_.compressionScale)*T*(.35+.65*T))}r.radius=v*st(_.orbStart,_.orbStart+.12,u),r.beat=U,r.flow=Math.max(0,u-_.orbStart)*.36;for(let[D]of rt)r.flow+=.03*st(D-.044,D+.012,u);r.orbAlive=st(_.orbStart,_.orbStart+.1,u)*(u<_.burst?1:0),r.blastRadius=rt.at(-1)[1]+(_.blastRadius-rt.at(-1)[1])*(1-Math.pow(1-ot((u-_.burst)/_.blastExpand),3));let S=ot((u-_.burst-_.blastExpand)/(_.blastLife-_.blastExpand));r.jetTravel=1.25*(1-Math.pow(1-S,3)),r.jetFade=Math.pow(1-ot((u-_.burst-.25)/(_.blastLife-.25)),2);let F=u-_.burst,h=ot(F/_.warpLife);return r.warpFade=F>=0?Math.pow(1-h,1.25):0,r.warpKick=F>=0&&F<_.warpLife?Math.sin(h*Math.PI*2*_.warpCycles)*Math.exp(-h*3):0,r.waveRadius=rt.at(-1)[1]+(_.waveRadius-rt.at(-1)[1])*(1-Math.pow(1-ot((u-_.burst)/_.waveExpand),5)),r}function qt(e,r,u={}){e=Math.round(e*1e6)/1e6;let v=19e4+r*13e3,U=Math.round(_.orbStart*1e6)+r*27e3,m=Math.round(Math.min(e,_.burst)*1e6),S=Math.floor((m-U)/v),F=(m-U-S*v)/1e6,h=(50+((S*7+r*3)%5+5)%5*10)/1e3;return u.event=Math.max(0,S),u.age=F,u.duration=h,u.alpha=e>=_.burst?1-st(.04,_.arcLife,e-_.burst):S>=0&&F<h?1:0,u.flash=e>=_.burst?1-st(.012,.04,e-_.burst):0,u}function xt(e){let r=ot((e-_.chainEnd)/_.chainSettle);return Math.exp(-1.6*r)*Math.cos(r*Math.PI*2)*(1-st(.75,1,r))}function Nt(e,r,u,v=[0,0,0]){for(let F=0;F<3;F++)v[F]=e.start[F]+(e.end[F]-e.start[F])*r;let U=xt(u),m=Math.sin(r*Math.PI)*_.chainBend*U,S=Math.sin(r*Math.PI*2)*.16*U;return v[0]+=Math.cos(e.angle)*m-Math.sin(e.angle)*S,v[2]+=Math.sin(e.angle)*m+Math.cos(e.angle)*S,v}function yt(e,r){return e.impactTime+Math.abs(r-e.impactU)/Math.max(e.impactU,1-e.impactU)*_.breakTravel}function Rt(e){let r=e>>>0,u=()=>(r=r*1664525+1013904223>>>0,r/4294967296),v=[],U=Math.PI*2;for(let m=0;m<_.chains;m++){let S=(m+.5)*U/_.chains+(u()-.5)*.08,F=m%2,h=F?_.upperRadius:_.lowerRadius,D=F?_.lowerRadius:_.upperRadius,T=Math.sqrt(.04+u()*(.82*.82-.04))*h,d=S+(u()-.5)*.1,A=Math.sqrt(.04+u()*(.82*.82-.04))*D,c={tier:F,angle:S,phase:u()*U,start:[0,_.baseY+F*_.height,0],end:[0,_.baseY+(1-F)*_.height,0],parameters:[],fragments:[],length:0,count:0,pitch:0};for(let X=0;X<=20;X++){let xe=X/20,K=T+(.82*h-T)*xe,we=A+(.82*D-A)*xe;c.start[0]=Math.cos(S)*K,c.start[2]=Math.sin(S)*K,c.end[0]=Math.cos(d)*we,c.end[2]=Math.sin(d)*we;let ue=c.end[0]-c.start[0],te=c.end[1]-c.start[1],P=c.end[2]-c.start[2],z=ot(-(c.start[0]*ue+(c.start[1]-_.centerY)*te+c.start[2]*P)/(ue*ue+te*te+P*P));if(Math.hypot(c.start[0]+ue*z,c.start[1]+te*z-_.centerY,c.start[2]+P*z)>=1.98)break}c.length=Math.hypot(...c.end.map((X,xe)=>X-c.start[xe])),c.count=Math.min(_.maxLinks,Math.max(16,Math.ceil(c.length/.18)+1)),c.pitch=c.length/(c.count-1);for(let X=0;X<c.count;X++)c.parameters.push(X/(c.count-1));let E=c.end.map((X,xe)=>X-c.start[xe]);c.impactU=ot(-(c.start[0]*E[0]+(c.start[1]-_.centerY)*E[1]+c.start[2]*E[2])/(c.length*c.length));let me=Nt(c,c.impactU,_.burst),he=Math.hypot(me[0],me[1]-_.centerY,me[2]),J=ot((he-rt.at(-1)[1])/(_.blastRadius-rt.at(-1)[1]));c.impactTime=_.burst+_.blastExpand*(1-Math.cbrt(1-J)),v.push(c)}for(let m of v)for(let S=0;S<m.count;){let F=Math.min(m.count-S,[1,2,3,5][Math.floor(u()*4)]),h=[.55,.75,1,1.25,1.5][Math.floor(u()*5)];m.fragments.push({first:S,count:F,center:(S+(F-1)*.5)/(m.count-1),scale:h}),S+=F}return v}let Bt=Object.freeze([[[-.5,-.8,-.5,.8],[-.5,.8,.5,.8],[-.5,.15,.35,.15],[.35,.15,.35,-.3]],[[-.5,.8,.5,.8],[.5,.8,-.4,0],[-.4,0,.45,-.15],[.45,-.15,-.4,-.8]],[[0,-.8,0,.75],[-.55,.45,0,.1],[.55,.65,0,.1],[-.55,.45,-.55,.8]],[[-.55,-.35,0,.8],[0,.8,.55,-.35],[.55,-.35,-.55,-.35],[0,-.35,0,-.8]],[[-.5,-.7,-.5,.1],[-.5,.1,.05,.7],[0,-.7,0,0],[0,0,.55,.6]],[[-.45,.8,.35,.35],[.35,.35,-.35,-.1],[-.35,-.1,.45,-.8]],[[-.55,-.8,.55,-.8],[.55,-.8,.55,.75],[.55,.75,-.5,.75],[-.5,.75,-.5,-.3],[-.5,-.3,.15,-.3],[.15,-.3,.15,.25]],[[0,.8,.5,.2],[.5,.2,0,-.4],[0,-.4,-.5,.2],[-.5,.2,0,.8],[0,-.4,.3,-.8]],[[-.5,.6,.05,0],[.05,0,-.5,-.6],[-.5,-.6,-.5,.6],[.05,0,.55,.6],[.55,.6,.55,-.6],[.55,-.6,.05,0]],[[-.45,-.8,-.45,.8],[.45,-.8,.45,.8],[-.45,.5,.45,.5],[-.45,0,.45,0],[-.45,-.5,.45,-.5]],[[-.55,-.6,-.35,.8],[-.2,-.7,0,.7],[.15,-.8,.35,.6],[.5,-.8,.6,.5]],[[-.55,.7,.55,.7],[.55,.7,0,.1],[0,.1,-.55,.7],[0,.1,0,-.8],[-.4,-.35,0,-.6]],[[-.5,.8,-.5,-.65],[-.5,-.65,.35,-.65],[.35,-.65,.35,.1],[.35,.1,-.05,.1],[-.05,.1,-.05,.55]],[[-.5,-.8,-.5,.8],[-.5,.8,.4,.5],[.4,.5,-.5,.1],[-.5,.1,.55,-.8]],[[-.55,.8,-.1,.45],[-.1,.45,-.5,.05],[-.5,.05,-.1,-.45],[.05,.45,.5,.05],[.5,.05,.1,-.45],[.1,-.45,.55,-.8]],[[0,.8,-.5,.35],[-.5,.35,0,-.1],[0,-.1,.5,.35],[.5,.35,0,.8],[0,-.1,0,-.8],[-.4,-.5,.4,-.5]],[[-.5,-.8,.5,.8],[-.5,.8,.5,-.8],[-.5,.8,-.5,.35],[.5,-.8,.5,-.35]],[[-.5,.65,.5,.65],[.5,.65,.1,.1],[.1,.1,.5,-.65],[.5,-.65,-.5,-.65],[-.5,-.65,-.1,-.1],[-.1,-.1,-.5,.65]],[[0,.8,0,-.8],[-.55,.45,0,.1],[.55,.45,0,.1],[-.55,-.2,0,-.55],[.55,-.2,0,-.55]],[[-.5,.8,.1,.8],[.1,.8,.5,.35],[.5,.35,-.4,.35],[-.4,.35,-.4,-.35],[-.4,-.35,.4,-.35],[.4,-.35,.4,-.8]],[[-.5,.75,-.1,.75],[-.1,.75,.4,.15],[.4,.15,0,-.65],[0,-.65,-.5,-.65],[-.5,-.65,-.5,.1],[-.5,.1,.4,.15]],[[-.5,.8,.45,.35],[.45,.35,-.5,-.1],[-.5,-.1,.45,-.55],[-.5,-.55,.1,-.8]],[[-.5,-.8,-.5,.4],[-.5,.4,0,.8],[0,.8,.5,.4],[.5,.4,.5,-.8],[0,-.5,0,.35],[-.5,-.1,.5,-.1]],[[-.55,.7,.55,.7],[-.55,.2,.55,.2],[-.55,-.3,.55,-.3],[-.55,-.8,.55,-.8],[.35,-.8,-.1,-.3]]].map(e=>Object.freeze(e.map(r=>Object.freeze(r)))));function Gt({THREE:e,spec:r,cap:u,uniforms:v,materials:U,animated:m,mesh:S,instanced:F,shader:h,output:D}){if(r.id!=="darkchain-detonation")return!1;let T=Rt(r.seed),d={},A=[],c={uJetTravel:{value:0},uJetFade:{value:1},uWarpKick:{value:0},uWarpFade:{value:0},uChainTension:{value:1},uFlow:{value:0},uOrbRadius:{value:0},uBeat:{value:0},uOrbAlive:{value:0},uBlastRadius:{value:rt.at(-1)[1]},uWaveRadius:{value:rt.at(-1)[1]}},E=Object.entries(_).map(([t,o])=>`const float DC_${t}=${Number(o).toFixed(6)};`).join(`
`),me=rt.at(-1)[1],he=`const float DC_coreReleaseRadius=${gt(_.burst).radius.toFixed(6)};const float DC_releaseRadius=${me.toFixed(6)};uniform float uJetTravel,uJetFade,uWarpKick,uWarpFade,uTime,uChainTension,uFlow,uOrbRadius,uBeat,uOrbAlive,uBlastRadius,uWaveRadius;const float TAU=6.28318530718;${E}
    float hash21(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float noise21(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),mix(hash21(i+vec2(0,1)),hash21(i+1.0),f.x),f.y);}
    float mist(vec2 p){return noise21(p)*.57+noise21(p*2.07+3.1)*.29+noise21(p*4.13-1.7)*.14;}
    float charge(){return smoothstep(DC_orbStart,DC_burst,uTime);}
    float hash31(vec3 p){return fract(sin(dot(p,vec3(127.1,311.7,74.7)))*43758.5453);}
    float noise3(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);return mix(mix(mix(hash31(i),hash31(i+vec3(1,0,0)),f.x),mix(hash31(i+vec3(0,1,0)),hash31(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash31(i+vec3(0,0,1)),hash31(i+vec3(1,0,1)),f.x),mix(hash31(i+vec3(0,1,1)),hash31(i+vec3(1,1,1)),f.x),f.y),f.z);}
  `,J=(t,o,x=!0,a={})=>{let s=h(he+`uniform vec3 uColor;
`+t,he+o,{...c,...a},x);return s.userData.ownLifecycle=!0,s.forceSinglePass=!0,s},X=(t,o,x,a,s,n)=>{let y=S(t,o,a);return y.name=x,A.push({object:y,start:s,end:n}),y};function xe(t,o,x){let a=new e.InstancedBufferGeometry;a.setIndex(t.index.clone());for(let[s,n]of Object.entries(t.attributes))a.setAttribute(s,n.clone());t.dispose();for(let[s,[n,y]]of Object.entries(o))a.setAttribute(s,new e.InstancedBufferAttribute(n,y));return a.instanceCount=x,a}let K=`varying vec2 vDisk;uniform float uTier;
    void main(){vDisk=position.xy;float t=clamp(uTime/DC_chainStart,0.0,1.0),pop=1.0-pow(1.0-t,3.0)+sin(t*3.14159265)*.18;vec3 p=vec3(position.x*mix(DC_lowerRadius,DC_upperRadius,uTier)*pop,DC_baseY+uTier*DC_height,position.y*mix(DC_lowerRadius,DC_upperRadius,uTier)*pop);gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);}`,we=new Float32Array(768);for(let t=0;t<24;t++)for(let o=0;o<8;o++)we.set(Bt[t][o]??[4,4,4,4],(t*8+o)*4);let ue=`varying vec2 vDisk;uniform float uTier;uniform vec4 uGlyphs[192];
    vec2 line(float d,float w){float aa=max(fwidth(d),.001),distance=abs(d);return vec2(1.0-smoothstep(w,w+aa,distance),exp(-pow(distance/(w*3.4+aa*1.5),1.5)));}
    vec2 segment(vec2 p,vec2 a,vec2 b,float width){vec2 v=b-a;return line(length(p-a-v*clamp(dot(p-a,v)/max(dot(v,v),.000001),0.0,1.0)),width);}
    vec2 magicLetter(vec2 p,float glyph){vec2 ink=vec2(0);for(int i=0;i<8;i++){vec4 stroke=uGlyphs[int(glyph)*8+i];ink=max(ink,segment(p,stroke.xy,stroke.zw,.065));}return ink;}
    void main(){float r=length(vDisk),a=atan(vDisk.y,vDisk.x),turn=uTime*.44*(uTier*2.0-1.0);
      vec2 edge=line(r-.965,.0035)+line(r-.935,.0025)*.8;
      vec2 frame=line(r-.84,.0025),hub=line(r-.23,.0025)+line(r-.205,.0018)*.7,glyphs=vec2(0),ornament=line(r-.30,.0015)+line(r-.545,.0015)+line(r-.615,.0015);
      for(int i=0;i<3;i++){
        float angle=1.57079633+float(i)*TAU/3.0,next=angle+TAU/3.0;
        vec2 axis=vec2(cos(angle),sin(angle)),other=vec2(cos(next),sin(next)),vertex=axis*.84,node=axis*.42;
        frame=max(frame,segment(vDisk,vertex,other*.84,.0025));
        frame=max(frame,segment(vDisk,axis*.23,vertex,.002));
        float corner=length(vDisk-vertex);frame=max(frame,(line(corner-.34,.002)+line(corner-.395,.002))*(1.0-smoothstep(.838,.845,r)));
        float small=length(vDisk-node);hub=max(hub,line(small-.115,.003));ornament=max(ornament,line(small-.095,.0015));
        float ticksAround=atan(vDisk.y-vertex.y,vDisk.x-vertex.x);ornament=max(ornament,line(sin(ticksAround*24.0),.07)*smoothstep(.348,.353,corner)*(1.0-smoothstep(.381,.387,corner))*(1.0-smoothstep(.838,.845,r)));
        vec2 q=vDisk-node;float rotation=angle+turn;q=mat2(cos(rotation),-sin(rotation),sin(rotation),cos(rotation))*q;
        vec2 symbol=line(length(q-vec2(.012,0))-.035,.004)*(1.0-smoothstep(.05,.055,q.x));
        symbol=max(symbol,segment(q,vec2(-.018,-.025),vec2(-.05,-.065),.004));symbol=max(symbol,segment(q,vec2(-.01,.03),vec2(-.045,.065),.004));symbol=max(symbol,segment(q,vec2(.04,0),vec2(.073,0),.004));glyphs=max(glyphs,symbol);
        hub=max(hub,segment(vDisk,-axis*.195,axis*.195,.0018));
      }
      // Match the inner inscription ring speed, with the opposite direction.
      // Wrap before glyph lookup so rotation cannot produce negative glyph indices.
      float letterPosition=fract((a+turn*.35)/TAU+.5)*60.0,letterIndex=floor(letterPosition);
      float glyph=mod(letterIndex*7.0+floor(letterIndex/24.0)*5.0+uTier*11.0,24.0);
      vec2 runes=vec2(0);if(abs(r-.885)<.045)runes=magicLetter(vec2((fract(letterPosition)-.5)*2.0,(r-.885)/.035),glyph);
      vec2 ticks=line(sin(a*48.0),.08)*smoothstep(.242,.245,r)*(1.0-smoothstep(.258,.261,r));
      for(int i=0;i<6;i++){
        float angle=(float(i)+.5)*TAU/6.0;vec2 axis=vec2(cos(angle),sin(angle)),side=vec2(-axis.y,axis.x),local=vec2(dot(vDisk,axis)-.63,dot(vDisk,side));
        ornament=max(ornament,line(abs(local.x)+abs(local.y)-.032,.0018));
        ornament=max(ornament,segment(vDisk,axis*.667,axis*.79,.0014));
        ornament=max(ornament,line(length(vDisk-axis*.79)-.012,.0017));
      }
      float innerPosition=((a-turn*.35)/TAU+.5)*48.0,innerIndex=floor(innerPosition);vec2 script=vec2(0);
      if(abs(r-.579)<.027)script=magicLetter(vec2((fract(innerPosition)-.5)*2.0,(r-.579)/.019),mod(innerIndex*11.0+floor(innerIndex/24.0)*7.0+uTier*5.0+240.0,24.0));
      ornament=max(ornament,script*.8);
      vec2 ink=edge*.8+frame*.60+hub*.65+glyphs*.80+runes*.42+(ticks*.35+ornament*.45)*min(uDetail,1.25);
      float life=smoothstep(0.0,.18,uTime)*(1.0-smoothstep(DC_burst+.08,DC_burst+.60,uTime))*smoothstep(-.04,.12,uTime/.35-fract(a/TAU+.5)*.35);
      float dim=1.0-smoothstep(DC_orbStart,DC_orbStart+.35,uTime)*.35;
      float core=smoothstep(.08,.30,ink.x),halo=clamp(ink.y*.8-ink.x*.45,0.0,1.0)*dim;
      float alpha=max(core,halo*.85)*life;if(r>1.0||alpha<.002)discard;
      float hue=smoothstep(-.75,.75,dot(vDisk,vec2(.8,.6)));
      vec3 black=vec3(.00012,.00008,.0002),corona=mix(vec3(1.0,.002,.035),uColor,hue)*(.90+uBeat*.14);
      gl_FragColor=vec4(mix(corona,black,core),alpha);${D}}`;for(let t=0;t<2;t++)X(new e.PlaneGeometry(2,2),J(ue,K,!1,{uTier:{value:t},uGlyphs:{value:we}}),"darkchain-sigil-"+t,1,0,_.burst+.6);let te=_.chains*_.maxLinks,P={aLink:[new Float32Array(te*4),4],aBreak:[new Float32Array(te*4),4],aStart:[new Float32Array(te*4),4],aEnd:[new Float32Array(te*3),3],aShock:[new Float32Array(te*3),3]},z=0;for(let t of T)for(let o=0;o<t.fragments.length;o++){let x=t.fragments[o];for(let a=x.first;a<x.first+x.count;a++,z++)P.aLink[0].set([t.parameters[a],a,t.pitch/.18,t.angle],z*4),P.aBreak[0].set([x.center,o,t.phase,x.scale],z*4),P.aStart[0].set([...t.start,t.phase],z*4),P.aEnd[0].set(t.end,z*3),P.aShock[0].set([t.impactU,t.impactTime,Math.max(t.impactU,1-t.impactU)],z*3)}let b=xe(new e.PlaneGeometry(1,1),P,z);b.userData.darkchainLayout=T;let V=`attribute vec4 aLink,aStart,aBreak;attribute vec3 aEnd,aShock;uniform float uHalo;varying float vAlive,vAlong,vFlight;varying vec2 vLink;
    vec3 path(float u){float tension=uChainTension;if(abs(tension)<.00001)return mix(aStart.xyz,aEnd,u);vec3 radial=vec3(cos(aLink.w),0,sin(aLink.w)),side=vec3(-sin(aLink.w),0,cos(aLink.w));return mix(aStart.xyz,aEnd,u)+(radial*sin(u*3.14159265)*DC_chainBend+side*sin(u*TAU)*.16)*tension;}
    vec3 spinFragment(vec3 v,vec3 axis,float angle){return v*cos(angle)+cross(axis,v)*sin(angle)+axis*dot(axis,v)*(1.0-cos(angle));}
    void main(){float u=aLink.x;vAlong=u;vLink=position.xy*vec2(.29,.41);
      float reach=mix(-.025,1.025,smoothstep(DC_chainStart,DC_chainEnd,uTime)),grow=smoothstep(u-.02,u+.02,reach)*step(DC_chainStart,uTime);
      vec3 center=path(u),delta=path(min(1.0,u+.002))-path(max(0.0,u-.002)),up=normalize(delta);
      float stretch=length(delta)/((min(1.0,u+.002)-max(0.0,u-.002))*length(aEnd-aStart.xyz));
      vec3 chunk=path(aBreak.x),radial=chunk-vec3(0,DC_centerY,0);float hitTime=aShock.y+abs(aBreak.x-aShock.x)/aShock.z*DC_breakTravel;vFlight=uTime-hitTime;
      float flight=max(0.0,vFlight),seed=fract(sin(aBreak.y*17.1+aBreak.z*31.7)*437.31),spin=flight*(4.0+seed*5.0),fragmentScale=mix(1.0,aBreak.w*DC_fragmentScale,smoothstep(0.0,.08,flight));
      vec3 axis=normalize(vec3(cos(seed*TAU),.35,sin(seed*TAU)));
      vec3 p=chunk+spinFragment((center-chunk)*fragmentScale,axis,spin)+normalize(radial)*((DC_fragmentImpulse+seed*DC_fragmentSpread)/sqrt(aBreak.w))*(1.0-exp(-flight*2.2))/2.2+vec3(0,-1.4*flight*flight,0);
      vec4 mv=modelViewMatrix*vec4(p*uSize,1.0);vec3 direction=(modelViewMatrix*vec4(spinFragment(up,axis,spin),0)).xyz;
      float perspective=1.0-step(.5,projectionMatrix[3][3]);vec2 projected=direction.xy-mv.xy*(direction.z/mv.z)*perspective;
      vec2 heading=normalize(projected+vec2(.000001,0)),across=vec2(heading.y,-heading.x);
      float foreshorten=clamp(length(projected)/max(length(direction),.000001),.22,1.0),narrow=mix(1.0,.58,mod(aLink.y,2.0));
      float scale=uSize*length(modelViewMatrix[0].xyz)*aLink.z*fragmentScale*grow;
      mv.xy+=(across*vLink.x*narrow+heading*vLink.y*stretch*foreshorten)*scale;
      vAlive=grow*(1.0-smoothstep(4.35,4.98,uTime));gl_Position=projectionMatrix*mv;
    }`,W=`uniform float uHalo;varying float vAlive,vAlong,vFlight;varying vec2 vLink;
    void main(){if(vAlive<.005)discard;vec2 radii=vec2(.078,.1209),q=vLink/radii;float r=length(q);
      float d=(r-1.0)*r/max(length(vLink/(radii*radii)),.00001),aa=max(fwidth(d),.0005);
      float body=1.0-smoothstep(.017,.019+aa,abs(d));
      float running=1.0-step(DC_burst,uTime),head=fract(uFlow*.8),band=exp(-pow((vAlong-head)*22.0,2.0));
      float hit=step(0.0,vFlight)*(1.0-smoothstep(.008,.046,vFlight)),hot=band*(.02+uBeat*.02)*running+hit*.12;
      if(uHalo<.5){if(r<.001||hash21(gl_FragCoord.xy)>body*vAlive)discard;
        float light=.2+.8*max(0.0,dot(normalize(q),normalize(vec2(-.3,.8))));
        // Keep the solid link neutral black; all purple energy belongs to the halo.
        vec3 color=vec3(.00035)+vec3(.0008)*light+vec3(.0015)*hit;
        gl_FragColor=vec4(color,1.0);
      }else{float cardFade=(1.0-smoothstep(.125,.145,abs(vLink.x)))*(1.0-smoothstep(.180,.205,abs(vLink.y)));
        float halo=exp(-pow(abs(d)/.040,2.0))*(1.0-body)*cardFade,alpha=halo*(.72+hot*.35)*vAlive*(.75+.25*min(uDetail,1.5));
        if(r<.001||alpha<.003)discard;gl_FragColor=vec4(uColor,alpha);
      }
      ${D}
    }`;for(let t=0;t<2;t++){let o=J(W,V,t===1,{uHalo:{value:t}});o.side=e.FrontSide,t||(o.transparent=!1,o.depthWrite=!0),X(b,o,t?"darkchain-chain-glow":"darkchain-chain-body",t?3:0,_.chainStart,5)}let N=new Float32Array(T.length*2*4),G=new Float32Array(T.length*2);T.forEach((t,o)=>{N.set([...t.start,0],o*8),N.set([...t.end,1],o*8+4),G[o*2]=yt(t,t.fragments[0].center),G[o*2+1]=yt(t,t.fragments.at(-1).center)}),X(xe(new e.PlaneGeometry(1,1),{aAnchor:[N,4],aRelease:[G,1]},T.length*2),J(`varying vec2 vUv;varying float vArrival,vRelease;void main(){vec2 p=(vUv-.5)*2.0;float r=length(p),a=atan(p.y,p.x),ring=exp(-pow((r-.62)*18.0,2.0)),rays=pow(.5+.5*cos(a*6.0),12.0)*exp(-pow((r-.76)*10.0,2.0));float alpha=(ring*.7+rays*.4+exp(-r*r*9.0)*.25)*smoothstep(vArrival,vArrival+.12,uTime)*(1.0-smoothstep(vRelease,vRelease+.08,uTime))*(.55+step(vRelease,uTime)*.45);if(alpha<.003)discard;gl_FragColor=vec4(mix(uColor,vec3(.8,.62,1),ring*.25),alpha);${D}}`,"attribute vec4 aAnchor;attribute float aRelease;varying vec2 vUv;varying float vArrival,vRelease;void main(){vUv=uv;vRelease=aRelease;vArrival=mix(DC_chainStart,DC_chainEnd-.02,aAnchor.w);vec3 p=aAnchor.xyz+vec3(position.x*.4,.007,position.y*.4);gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);}"),"darkchain-root-seals",3,_.chainStart,_.burst+_.blastExpand+_.breakTravel+.08);let Z=new e.SphereGeometry(1,96,40),I=J(`varying vec3 vLocal,vNormal,vView;
    void main(){if(uOrbAlive<.003)discard;vec3 p=normalize(vLocal);float energyTime=max(0.0,uTime-DC_orbStart),turn=-energyTime*.90;
      p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;
      float tilt=sin(energyTime*1.4)*.28;p.yz=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*p.yz;
      vec3 churn=vec3(sin(p.y*3.1+energyTime*2.1),sin(p.z*2.7-energyTime*1.7),cos(p.x*3.4+energyTime*1.9))*.24;
      float field=noise3(p*2.35+churn+vec3(.4+energyTime*.16,energyTime*.32,1.7-energyTime*.21)),fine=noise3(p*4.3-churn*.7+vec3(6.2,1.3+energyTime*.23,-energyTime*.28));
      field+=(fine-.5)*.07;float aa=max(fwidth(field),.0015),boundary=abs(field-.515);
      float membrane=smoothstep(.36,.405,field)*(1.0-smoothstep(.505,.52,field));
      float edge=1.0-smoothstep(.003,.009+aa,boundary);
      float diffusion=exp(-boundary*38.0),pulse=.72+uBeat*.38;
      float hue=smoothstep(-.7,.7,p.x*.7+p.y*.4+sin(uFlow*.3)*.25);
      vec3 violet=uColor,crimson=vec3(1.0,.002,.035),energy=mix(crimson,violet,hue);
      // Broad translucent-looking masses are shaded on the existing opaque core;
      // dark cavities preserve depth and readability without scene refraction.
      vec3 color=vec3(.0008,.0003,.002)+uColor*.006;
      color+=energy*(membrane*.19+diffusion*.34)*pulse;
      color+=energy*1.35*edge*(1.05+uBeat*.55);
      float folded=dot(p,vec3(.7,.45,.4))+.21*abs(p.y*3.0-.4)-.19*abs(p.z*4.0+.7)-.12;
      float fissure=(1.0-smoothstep(.002,.006+fwidth(folded),abs(folded)))*smoothstep(.56,.68,fine);
      color+=mix(energy,vec3(1,.30,.38),.15)*fissure*(.10+uBeat*.4)*min(uDetail,1.25);
      // Broad traveling energy outline stays on the opaque core: no extra shell or draw.
      vec3 surface=normalize(vLocal);float facing=abs(dot(normalize(vNormal),normalize(vView)));
      float outlineWave=sin(dot(surface,vec3(5.0,7.0,-4.0))-energyTime*6.0)+.35*sin(dot(surface,vec3(-8.0,3.0,6.0))+energyTime*9.0);
      float width=clamp(.52+outlineWave*.475,.20,.78),band=1.0-smoothstep(width-.09,width+.035,facing);
      color=mix(color,vec3(.00010,.00006,.00016),band);
      if(hash21(gl_FragCoord.xy)>uOrbAlive)discard;gl_FragColor=vec4(color,1);${D}}`,"varying vec3 vLocal,vNormal,vView;void main(){vLocal=position;float warp=1.0+DC_orbWarp*sin(position.y*7.0+uFlow*2.0)*sin(position.x*5.0-position.z*4.0);vec3 p=position*uOrbRadius*warp+vec3(0,DC_centerY,0);vec4 mv=modelViewMatrix*vec4(p*uSize,1);vNormal=normalize(normalMatrix*normal);vView=-mv.xyz;gl_Position=projectionMatrix*mv;}",!1);I.side=e.FrontSide,I.transparent=!1,I.depthWrite=!0,X(Z,I,"darkchain-orb-body",0,_.orbStart,_.burst);let ae=J(`varying vec2 vHalo;void main(){float r=length(vHalo)*1.45;
      if(uTime>=DC_burst){float age=uTime-DC_burst,fade=1.0-smoothstep(.008,DC_coreFlashLife,age),light=exp(-r*r*5.5)*(1.0-smoothstep(.65,1.2,r));if(light*fade<.003)discard;vec3 corona=mix(vec3(.8,.001,.06),uColor,smoothstep(.12,.85,r));vec3 hot=mix(corona,vec3(1.0,.42,.68),1.0-smoothstep(.08,.36,r));gl_FragColor=vec4(hot*8.0,light*fade*.95);${D} return;}if(uOrbAlive<.003||r>1.45)discard;float glow=exp(-pow((r-.98)/.20,2.0))*(1.0-smoothstep(1.18,1.45,r));float alpha=glow*(.52+uBeat*.18)*uOrbAlive*(.8+.2*min(uDetail,1.5));if(alpha<.003)discard;gl_FragColor=vec4(uColor,alpha);${D}}`,"varying vec2 vHalo;void main(){vHalo=uv*2.0-1.0;vec4 center=modelViewMatrix*vec4(vec3(0,DC_centerY,0)*uSize,1);center.xy+=position.xy*(uTime>=DC_burst?DC_releaseRadius:uOrbRadius)*2.9*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*center;}",!0);ae.side=e.FrontSide,X(new e.PlaneGeometry(1,1),ae,"darkchain-orb-halo",2,_.orbStart,_.burst+_.coreFlashLife);let se=new Float32Array(24),Q=new Float32Array(24),De={};for(let t=0;t<6;t++)for(let o=0;o<2;o++)se.set([t,o],(t*2+o)*2);X(xe(new e.PlaneGeometry(1,1,12,1),{aArc:[se,2]},12),J(`varying vec2 vUv;varying float vAlpha,vFlash,vFork;
    void main(){float q=abs(vUv.y*2.0-1.0),tip=smoothstep(0.0,.06,vUv.x)*(1.0-smoothstep(.83,1.0,vUv.x));
      float alpha=(1.0-smoothstep(.42,1.0,q))*tip*vAlpha*mix(1.0,.7,vFork);if(alpha<.003)discard;
      vec3 color=mix(uColor,vec3(.94,.83,1),(.46+vFlash*.4)*(1.0-smoothstep(.12,.65,q)));
      gl_FragColor=vec4(color*(1.0+vFlash*.35),alpha);${D}}`,`attribute vec2 aArc;uniform vec4 uArcs[6];uniform float uArcSeed;varying vec2 vUv;varying float vAlpha,vFlash,vFork;
    vec3 arcPoint(float u,float event,float fork){
      float seed=uArcSeed+aArc.x*19.0+event*13.0,longitude=aArc.x*TAU/6.0+hash21(vec2(seed,1))*.75,latitude=(hash21(vec2(seed,2))-.5)*1.65;
      vec3 axis=vec3(cos(longitude)*cos(latitude),sin(latitude),sin(longitude)*cos(latitude)),side=normalize(cross(axis,vec3(0,1,0))),up=cross(side,axis);
      float tilt=hash21(vec2(seed,3))*TAU;vec3 along=side*cos(tilt)+up*sin(tilt),across=cross(along,axis);
      float v=mix(u,.5+u*.36,fork),k=v*12.0,index=floor(k),jitter=mix(hash21(vec2(seed,index)),hash21(vec2(seed,index+1.0)),fract(k))-.5;
      return normalize(axis+along*((v-.5)*1.40)+across*(jitter*.32*sin(v*3.14159265)+fork*u*.46));
    }
    void main(){vUv=uv;vec4 state=uArcs[int(aArc.x)];vAlpha=state.x;vFlash=state.z;vFork=aArc.y;
      if(vAlpha<.001){gl_Position=vec4(0,0,2,1);return;}
      float b=max(0.0,uTime-DC_burst),radius=uOrbRadius*(1.035+smoothstep(0.0,.16,b)*.58);
      vec3 center=vec3(0,DC_centerY,0);
      vec4 mv=modelViewMatrix*vec4((arcPoint(uv.x,state.y,aArc.y)*radius+center)*uSize,1),a=modelViewMatrix*vec4((arcPoint(min(1.0,uv.x+.005),state.y,aArc.y)*radius+center)*uSize,1),z=modelViewMatrix*vec4((arcPoint(max(0.0,uv.x-.005),state.y,aArc.y)*radius+center)*uSize,1);
      vec2 tangent=normalize(a.xy-z.xy+vec2(.00001,0));float width=mix(.052,.024,aArc.y)*(.8+state.z*.7);
      mv.xy+=vec2(-tangent.y,tangent.x)*position.y*width*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;
    }`,!0,{uArcs:{value:Q},uArcSeed:{value:(r.seed>>>0)%4093}}),"darkchain-orb-arcs",4,_.orbStart,_.burst+_.arcLife);let Ie=new Float32Array(_.fieldArcs*4),qe=new Float32Array(_.fieldArcs*4),je={};for(let t=0;t<_.fieldArcs;t++)for(let o=0;o<2;o++)Ie.set([t,o],(t*2+o)*2);X(xe(new e.PlaneGeometry(1,1,20,1),{aField:[Ie,2]},_.fieldArcs*2),J(`varying vec2 vUv;varying float vAlpha,vFieldRed;
    void main(){float q=abs(vUv.y*2.0-1.0),tip=mix(.7,1.0,smoothstep(0.0,.08,vUv.x)*(1.0-smoothstep(.92,1.0,vUv.x)));
      float core=1.0-smoothstep(.28,.36,q),edge=exp(-pow((q-.43)*15.0,2.0)),corona=exp(-q*q*3.5);
      float alpha=max(core,max(edge,corona*.55))*vAlpha*tip;if(alpha<.005)discard;
      vec3 coronaColor=mix(mix(uColor,vec3(.67,.12,1),.25),vec3(.35,.0007,.01225),vFieldRed);
      vec3 color=mix(coronaColor*(.45+edge*.95),vec3(.0002,.0001,.0004),core);
      gl_FragColor=vec4(color,alpha);${D}}`,`attribute vec2 aField;uniform vec4 uField[36];uniform float uFieldSeed;varying vec2 vUv;varying float vAlpha,vFieldRed;
    vec3 fieldPoint(float u,float event,float fork){
      vec3 point=vec3(0.0);
      float seed=uFieldSeed+aField.x*31.7+event*17.3,angle=(aField.x+.5)*TAU/DC_fieldArcs+(hash21(vec2(seed,1))-.5)*.36;
      if(uTime>=DC_burst){
        float latitude=1.0-2.0*(aField.x+.5)/DC_fieldArcs,longitude=aField.x*2.39996323;
        vec3 direction=vec3(cos(longitude)*sqrt(1.0-latitude*latitude),latitude,sin(longitude)*sqrt(1.0-latitude*latitude));
        vec3 side=normalize(cross(direction,vec3(0,1,0))),up=cross(side,direction);
        float v=mix(u,.38+u*.52,fork),k=v*6.0,j=floor(k),age=max(0.0,uTime-DC_burst);
        float jitter=mix(hash21(vec2(seed,j)),hash21(vec2(seed,j+1.0)),fract(k))-.5;
        float distance=3.1+hash21(vec2(aField.x,uFieldSeed)) *2.05,reach=mix(1.6,distance,1.0-pow(1.0-clamp(age/.10,0.0,1.0),3.0));
        float tilt=hash21(vec2(seed,8))*TAU;vec3 along=normalize(side*cos(tilt)+up*sin(tilt)+direction*.25),across=cross(direction,along);
        float span=.48+hash21(vec2(seed,9))*.62;
        point=vec3(0,DC_centerY,0)+direction*reach+along*((v-.5)*span)+across*(jitter*.24+fork*u*.22);
      }else{
      float v=mix(u,.35+u*.38,fork),k=v*20.0,j=floor(k);
      float jag=mix(hash21(vec2(seed,j)),hash21(vec2(seed,j+1.0)),fract(k))-.5;
      float bend=sin(v*3.14159265),r=DC_lowerRadius*mix(sqrt(.015+hash21(vec2(seed,2))*.88),sqrt(.015+hash21(vec2(seed,3))*.88),v);
      angle+=v*(hash21(vec2(seed,4))-.5)*1.1+jag*.38*bend+fork*u*.38;
      point=vec3(cos(angle)*r,DC_baseY+v*DC_height,sin(angle)*r);
      }return point;
    }
    void main(){vUv=uv;vec4 state=uField[int(aField.x)];vAlpha=state.x;vFieldRed=step(DC_burst,uTime)*step(.5,hash21(vec2(aField.x,uFieldSeed+47.0)));
      if(vAlpha<.001){gl_Position=vec4(0,0,2,1);return;}
      vec4 mv=modelViewMatrix*vec4(fieldPoint(uv.x,state.y,aField.y)*uSize,1);
      vec4 ahead=modelViewMatrix*vec4(fieldPoint(min(1.0,uv.x+.002),state.y,aField.y)*uSize,1),behind=modelViewMatrix*vec4(fieldPoint(max(0.0,uv.x-.002),state.y,aField.y)*uSize,1);
      vec3 velocity=ahead.xyz-behind.xyz;float perspective=1.0-step(.5,projectionMatrix[3][3]);vec2 tangent=normalize(velocity.xy-mv.xy*(velocity.z/mv.z)*perspective+vec2(.00001,0));
      float width=mix(.11,.055,aField.y)*(.85+hash21(vec2(aField.x,state.y))*.35)*(1.0+step(DC_burst,uTime)*.25);
      mv.xy+=vec2(-tangent.y,tangent.x)*position.y*width*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;
    }`,!1,{uField:{value:qe},uFieldSeed:{value:(r.seed>>>0)%4093}}),"darkchain-field-lightning",4,.65,_.burst+_.fieldLife);let Qe=`vec3 inkBrush(vec2 uv,float seed,float travel){
    float u=uv.x,q=uv.y*2.0-1.0;
    float grain=noise21(vec2(u*17.0-travel,seed*27.0));
    float profile=pow(max(0.0,sin(u*3.14159265)),.82)*(.84-u*.18);
    float edge=profile*(.91+grain*.07),aa=max(fwidth(q)*1.2,.012);
    float body=1.0-smoothstep(edge-aa,edge+aa,abs(q));
    float hairs=noise21(vec2(u*2.0-travel*.15,q*31.0+seed*39.0));
    float dry=smoothstep(.42,.72,hairs)*smoothstep(.04,.28,u)*smoothstep(.02,.20,abs(q));
    body*=1.0-dry*.08*min(uDetail,1.0);
    float rim=(1.0-smoothstep(.012,.065,abs(q-edge*.88)))*smoothstep(.36,.68,grain);
    return vec3(body,dry,rim);
  }`,Ke=`
    float inkProgress(float time,float start){float q=(min(time,DC_burst)-start)/(DC_burst-start);return DC_inkPullLead*q+(1.0-DC_inkPullLead)*pow(max(0.0,q),2.0);}
    float inkTime(float progress,float start){float a=1.0-DC_inkPullLead,q=progress<0.0?progress/DC_inkPullLead:(-DC_inkPullLead+sqrt(DC_inkPullLead*DC_inkPullLead+4.0*a*progress))/(2.0*a);return start+q*(DC_burst-start);}
    vec3 inkPoint(float sampleTime,vec4 seed,float start){
      float q=clamp((sampleTime-start)/(DC_burst-start),0.0,1.0),pull=clamp(inkProgress(sampleTime,start),0.0,1.0);
      float budget=mix(DC_inkTurnsMin,DC_inkTurnsMax,seed.z),turns=DC_inkLead*q+(budget-DC_inkLead)*q*q,angle=seed.x*TAU+TAU*turns;
      float r=mix(mix(DC_inkMinRadius,DC_inkRadius,seed.w),DC_inkCoreRadius,pull);
      float baseLatitude=(seed.y*2.0-1.0)*.96,tilt=.2+seed.w*.25;
      float latitude=baseLatitude*cos(tilt)+sqrt(1.0-baseLatitude*baseLatitude)*sin(tilt)*sin(angle+seed.z*TAU);
      float side=sqrt(max(0.0,1.0-latitude*latitude));
      vec3 direction=vec3(cos(angle)*side,latitude,sin(angle)*side);
      vec3 center=vec3(0,DC_centerY,0),p=center+direction*r;
      return p+normalize(p-center)*(1.0-exp(-max(0.0,sampleTime-DC_burst)*18.0))*.85;
    }
    vec4 inkTrail(vec4 seed,float start,float span,float width,out float valid,out vec2 coreOffset){
      // Tail is an earlier inward position. Intake stays visible while heads enter the core.
      float turnBudget=mix(DC_inkTurnsMin,DC_inkTurnsMax,seed.z);
      // Keep the visible tail below 0.30 turn: one clean arc, never an S-shaped coil.
      float headQ=clamp((uTime-start)/(DC_burst-start),0.0,1.0),headTurn=DC_inkLead*headQ+(turnBudget-DC_inkLead)*headQ*headQ;
      float tailTurn=max(0.0,headTurn-.30),a=turnBudget-DC_inkLead;
      float tailQ=(-DC_inkLead+sqrt(DC_inkLead*DC_inkLead+4.0*a*tailTurn))/(2.0*a);
      float headProgress=inkProgress(uTime,start),minimumProgress=DC_inkPullLead*tailQ+(1.0-DC_inkPullLead)*tailQ*tailQ;
      float tailProgress=max(minimumProgress,headProgress-span*.75*min(1.0,.85/turnBudget));
      float progress=mix(tailProgress,headProgress,uv.x);
      float sampleTime=inkTime(progress,start)+max(0.0,uTime-DC_burst);valid=1.0;
      vec4 mv=modelViewMatrix*vec4(inkPoint(sampleTime,seed,start)*uSize,1);
      vec4 next=modelViewMatrix*vec4(inkPoint(sampleTime+.002,seed,start)*uSize,1);
      vec4 prior=modelViewMatrix*vec4(inkPoint(sampleTime-.002,seed,start)*uSize,1);
      float perspective=1.0-step(.5,projectionMatrix[3][3]);
      // Perspective derivative keeps the narrow stroke perpendicular to visible motion.
      vec3 velocity=next.xyz-prior.xyz;vec2 tangent=normalize(velocity.xy-mv.xy*(velocity.z/mv.z)*perspective+vec2(.00001,0));
      mv.xy+=vec2(-tangent.y,tangent.x)*position.y*width*uSize*length(modelViewMatrix[0].xyz);
      vec4 core=modelViewMatrix*vec4(0,DC_centerY*uSize,0,1);
      coreOffset=(mv.xy-core.xy*(mv.z/core.z))/(mix(.3,1.45,charge())*uSize*length(modelViewMatrix[0].xyz));
      return mv;
    }
  `;function Ve(t,o){let x=new Float32Array(t*4),a=(r.seed>>>0^(o==="aAura"?3742535:8004561))>>>0,s=()=>(a=Math.imul(a,1664525)+1013904223>>>0,a/4294967296);for(let n=0;n<t;n++)x.set([(n+s()*.65)/t,s(),s(),s()],n*4);return{[o]:[x,4]}}X(xe(new e.PlaneGeometry(1,1,24,1),Ve(_.auraCount,"aAura"),_.auraCount),J(Qe+`varying vec2 vUv,vCoreOffset;varying float vSeed,vValid;
    void main(){vec3 brush=inkBrush(vUv,vSeed,uTime*.6);float b=max(0.0,uTime-DC_burst);
      float life=smoothstep(.32,.65,uTime)*(1.0-smoothstep(.04,.24,b))*(.60+.40*charge());
      float gap=smoothstep(.85,1.10,length(vCoreOffset)),alpha=brush.x*life*gap*vValid*.98;if(alpha<.003)discard;
      float flash=step(DC_burst,uTime)*(1.0-smoothstep(.008,.065,b));
      vec3 tint=mix(vec3(1.0,.003,.012),uColor,smoothstep(.25,.75,fract(vSeed*3.17)));
      float pigment=smoothstep(.16,.48,vSeed)*smoothstep(.06,.78,vUv.x);
      vec3 ink=mix(vec3(.00015,.0001,.0003),tint*.045,pigment);
      vec3 edge=tint*brush.z*(.035+flash*.10)*min(uDetail,1.5);
      gl_FragColor=vec4(ink+edge,alpha);${D}}`,Ke+`attribute vec4 aAura;varying vec2 vUv,vCoreOffset;varying float vSeed,vValid;
    void main(){vUv=uv;vSeed=aAura.z;vec4 mv=inkTrail(aAura,.32,DC_auraTrail,.065+aAura.w*.025,vValid,vCoreOffset);gl_Position=projectionMatrix*mv;}`,!1),"darkchain-black-aura",2,.32,_.burst+.24),X(xe(new e.PlaneGeometry(1,1,32,1),Ve(_.inkCount,"aStream"),_.inkCount),J(Qe+`varying vec2 vUv,vCoreOffset;varying float vSeed,vValid;
    void main(){vec3 brush=inkBrush(vUv,vSeed,uTime*.9);float b=max(0.0,uTime-DC_burst);
      float life=smoothstep(.65,1.15,uTime)*(1.0-smoothstep(.025,.16,b))*(.60+.40*charge());
      float alpha=brush.x*.98*life*vValid*smoothstep(.82,1.02,length(vCoreOffset));if(alpha<.003)discard;
      float flash=step(DC_burst,uTime)*(1.0-smoothstep(.01,.07,b));
      vec3 tint=mix(vec3(1.0,.003,.012),uColor,smoothstep(.25,.75,fract(vSeed*3.17)));
      float pigment=smoothstep(.16,.48,vSeed)*smoothstep(.06,.78,vUv.x);
      vec3 ink=mix(vec3(.00015,.0001,.0003),tint*.045,pigment);
      vec3 edge=tint*brush.z*(.04+pow(vUv.x,3.0)*.06+flash*.12)*min(uDetail,1.5);
      gl_FragColor=vec4(ink+edge,alpha);${D}}`,Ke+`attribute vec4 aStream;varying vec2 vUv,vCoreOffset;varying float vSeed,vValid;
    void main(){vUv=uv;vSeed=aStream.z;vec4 mv=inkTrail(aStream,.65,DC_inkTrail,.08+aStream.w*.03,vValid,vCoreOffset);gl_Position=projectionMatrix*mv;}`,!1),"darkchain-inward-ribbons",2,.65,_.burst+.16);let re=`varying vec2 vUv;varying float vAlpha,vSeed,vHot;
    void main(){vec2 p=(vUv*2.0-1.0)*2.2;float shape=abs(p.x)+abs(p.y);
      float core=1.0-smoothstep(.82,1.0,shape);
      float halo=exp(-shape*shape*.52)*(1.0-smoothstep(1.65,2.15,shape));
      float alpha=max(core,halo*.98)*vAlpha;if(alpha<.003)discard;
      vec3 corona=mix(uColor,vec3(1.0,.002,.035),step(.65,vSeed));
      vec3 color=mix(corona*(1.65+vHot*.45),vec3(.00010,.00006,.00016),core);gl_FragColor=vec4(color,alpha);${D}}`,Fe=F(new e.PlaneGeometry(1,1),Math.round(u*2/3),2/3,J(re,`attribute vec4 seed;varying vec2 vUv;varying float vAlpha,vSeed,vHot;
    void main(){vUv=uv;vSeed=seed.z;float q=fract(max(0.0,uTime-DC_orbStart)*.55+charge()*charge()*.35+seed.x),a=seed.y*TAU+(1.0-q)*2.4,r=mix(3.5,.08,pow(q,.8));vec3 p=vec3(cos(a)*r,DC_centerY+(seed.w-.5)*3.7*(1.0-q),sin(a)*r);vHot=(.2+charge()*.5)*pow(q,3.0);vAlpha=smoothstep(DC_orbStart,1.4,uTime)*smoothstep(0.0,.12,q)*(1.0-smoothstep(.88,1.0,q))*.8;vec4 mv=modelViewMatrix*vec4(p*uSize,1);float size=(.035+seed.z*.065)*2.2;float dr=-3.42*.8*pow(max(q,.001),-.2);vec3 velocity=vec3(cos(a)*dr+sin(a)*r*2.4,-(seed.w-.5)*3.7,sin(a)*dr-cos(a)*r*2.4);vec3 viewVelocity=(modelViewMatrix*vec4(velocity*uSize,0)).xyz;float perspective=1.0-step(.5,projectionMatrix[3][3]);vec2 heading=normalize(viewVelocity.xy-mv.xy*(viewVelocity.z/mv.z)*perspective+vec2(.00001,0)),side=vec2(-heading.y,heading.x);mv.xy+=(side*position.x*.6+heading*position.y*1.6)*size*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;}`,!1),5);Fe.name="darkchain-inward-particles",A.push({object:Fe,start:_.orbStart,end:_.burst});let O=`varying vec2 vUv;varying float vAlpha,vSeed,vHot;
    void main(){vec2 p=vUv*2.0-1.0;float shape=abs(p.x)+abs(p.y),core=1.0-smoothstep(.68,.76,shape);
      float halo=exp(-shape*shape*2.1)*(1.0-smoothstep(1.55,1.9,shape)),alpha=max(core,halo*.90)*vAlpha;if(alpha<.003)discard;
      vec3 corona=mix(uColor,vec3(1.0,.002,.035),step(.5,vSeed));
      vec3 color=mix(corona*(1.35+vHot*.30),vec3(.00010,.00006,.00016),core);
      gl_FragColor=vec4(color,alpha);${D}}`,ze=F(new e.PlaneGeometry(1,1),Math.round(u/3),1/3,J(O,`attribute vec4 seed;varying vec2 vUv;varying float vAlpha,vSeed,vHot;
    void main(){vUv=uv;vSeed=seed.z;float b=max(0.0,uTime-DC_burst),radius=DC_releaseRadius+(2.6+seed.x*.4)*(1.0-exp(-b*3.2));vec3 direction=normalize(vec3(cos(seed.y*TAU),seed.w*1.7-.85,sin(seed.y*TAU)));vec3 p=vec3(0,DC_centerY,0)+direction*radius;p.y-=b*b*.45;vAlpha=smoothstep(0.0,.035,b)*(1.0-smoothstep(.35,1.15,b));vHot=(1.0-smoothstep(.05,.65,b))*.85;vec4 mv=modelViewMatrix*vec4(p*uSize,1);vec3 velocity=direction*(2.6+seed.x*.4)*3.2*exp(-b*3.2)+vec3(0,-b*.9,0);vec3 viewVelocity=(modelViewMatrix*vec4(velocity*uSize,0)).xyz;float perspective=1.0-step(.5,projectionMatrix[3][3]);vec2 heading=normalize(viewVelocity.xy-mv.xy*(viewVelocity.z/mv.z)*perspective+vec2(.00001,0)),side=vec2(-heading.y,heading.x);mv.xy+=(side*position.x*.7+heading*position.y*1.8*(.9+.3*seed.x))*(.06+seed.z*.15)*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;}`,!1),5);ze.name="darkchain-debris",A.push({object:ze,start:_.burst,end:5});let Be=new e.PlaneGeometry(1,1,1,32),R=new Float32Array(_.blastPieces*4),Le=new Float32Array(_.blastPieces*4),Ge=new Float32Array(_.blastPieces);for(let t=0;t<_.blastPieces;t++){let o=t*17%29/29,x=1-2*(t+.5)/_.blastPieces,a=t*2.399963229728653+r.seed*.001,s=Math.sqrt(1-x*x);R.set([Math.cos(a)*s,x,Math.sin(a)*s,o],t*4);let n=t%28%5===0;Ge[t]=n?1:.35+o*.15,Le.set([(n?3.4+o*.3:2+o*.7)*.2,(n?.38+o*.06:.12+o*.06)*.25,t*1.73,(t%2?1:-1)*(.8+o)],t*4)}let ie=xe(Be,{aBurst:[R,4],aShape:[Le,4],aStrength:[Ge,1]},_.blastPieces),Pe=`attribute vec4 aBurst,aShape;attribute float aStrength;varying vec2 vUv;varying float vSeed,vStrength;
    void main(){float t=max(0.0,uTime-DC_burst),u=uv.y;vUv=uv;vSeed=aBurst.w;vStrength=aStrength;
      float shrink=.45+.55*uJetFade,stretch=1.0+.16*smoothstep(0.0,.035,t);
      float head=uBlastRadius*mix(.84,1.0,aBurst.w)+uJetTravel;
      float jetLength=min(aShape.x*stretch,head-.12)*shrink;
      vec3 axis=aBurst.xyz,side=normalize(cross(axis,abs(axis.y)>.9?vec3(1,0,0):vec3(0,1,0))),up=cross(side,axis);
      float bend=sin(u*3.14159265),wave=u*8.0-t*38.0+aShape.z;
      vec3 p=axis*(head-(1.0-u)*jetLength)+side*sin(wave)*bend*(.045+aBurst.w*.045)*shrink+up*sin(wave*.67+aShape.w)*bend*.035*shrink+vec3(0,DC_centerY,0);
      vec4 mv=modelViewMatrix*vec4(p*uSize,1.0);vec2 direction=(modelViewMatrix*vec4(axis,0)).xy,screenSide=normalize(vec2(-direction.y,direction.x)+vec2(.00001,0));
      float profile=pow(max(0.0,sin(u*3.14159265)),.65)*(1.0-u*.72);
      mv.xy+=screenSide*position.x*aShape.y*profile*shrink*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;}
  `,Ye=`uniform float uBlastLayer;varying vec2 vUv;varying float vSeed,vStrength;
    void main(){float t=uTime-DC_burst,u=vUv.y,q=(vUv.x-.5)*2.0,flash=1.0-smoothstep(.006,.035,t),life=uJetFade;
      float flow=mist(vec2(u*13.0-t*30.0,vSeed*19.0)),edgeLimit=.78+flow*.20;
      float coverage=1.0-smoothstep(edgeLimit-.15,edgeLimit,abs(q));
      float slit=(1.0-smoothstep(.025,.10,abs(q+.24)))*smoothstep(.48,.76,flow)*smoothstep(.025,.08,t);
      float alpha=coverage*(1.0-slit*.82)*life*smoothstep(0.0,.055,u)*vStrength;if(alpha<.003)discard;
      float fray=exp(-pow((q-edgeLimit+.075)*25.0,2.0))*smoothstep(.38,.67,flow);
      float thread=(1.0-smoothstep(.025,.09,abs(q+sin(u*7.0-t*40.0+vSeed*6.0)*.34)))*flow;
      vec3 ink=vec3(.0003,.0001,.0007)+uColor*(.001+flow*.002);
      vec3 edgeColor=mix(uColor,vec3(.75,.001,.045),step(.78,vSeed)*.8);
      vec3 glow=mix(edgeColor,vec3(.94,.80,1),flash*.75);
      if(uBlastLayer>.5)alpha*=fray*.30+thread*.07*min(uDetail,1.5)+flash*.72*smoothstep(.25,.80,u);
      if(alpha<.003)discard;gl_FragColor=vec4(uBlastLayer<.5?ink:glow,alpha);${D}}
  `;for(let t=0;t<2;t++){let o=J(Ye,Pe,t===1,{uBlastLayer:{value:t}});o.side=e.DoubleSide,X(ie,o,t?"darkchain-blast":"darkchain-blast-ink",t?6:4,_.burst,_.burst+_.blastLife)}let $e=new Float32Array(16),Ze=new Float32Array(16),at=[[.42,.15,-.55],[-.72,1.82,.32],[1.14,3.75,-.28],[-.24,5.16,1.03]];for(let t=0;t<4;t++){$e.set([t%2?.12:-.15,e.MathUtils.degToRad([128,106,140,116][t]),e.MathUtils.degToRad([30,23,35,26][t]),t*.006],t*4);let o=new e.Quaternion().setFromEuler(new e.Euler(...at[t]));Ze.set([o.x,o.y,o.z,o.w],t*4)}let Ce=xe(new e.PlaneGeometry(1,1,32,8),{aPressureShape:[$e,4],aPressureRotation:[Ze,4]},4),L=`attribute vec4 aPressureShape,aPressureRotation;uniform float uPressureGlow;
    varying vec2 vPressureUV;varying vec3 vPressureLocal;varying float vPressureAge;
    
    float pressureRadius(float t){
      if(t<.08){float q=clamp(t/.08,0.0,1.0);return mix(DC_coreReleaseRadius,4.2,1.0-pow(1.0-q,3.0));}
      float q=clamp((t-.08)/(DC_pressureLife-.08),0.0,1.0);return 4.2+.4*(1.0-(1.0-q)*(1.0-q));
    }
    vec3 pressureRotate(vec3 p,vec4 q){return p+2.0*cross(q.xyz,cross(q.xyz,p)+q.w*p);}
  
    void main(){float globalAge=uTime-DC_burst,age=max(0.0,globalAge-aPressureShape.w);
      float radius=pressureRadius(age),catchup=smoothstep(.045,DC_pressureLife*.92,age);
      float inner=mix(DC_coreReleaseRadius*.28,radius-.10,catchup),u=uv.x,v=uv.y;
      float angle=(u-.5)*aPressureShape.y+aPressureShape.x;
      float latitude=(v-.5)*aPressureShape.z;
      float r=mix(inner,radius,v);
      vec3 direction=vec3(cos(angle)*cos(latitude),sin(latitude),sin(angle)*cos(latitude));
      vec3 local=pressureRotate(direction*r,aPressureRotation);
      vPressureUV=uv;vPressureLocal=local;vPressureAge=globalAge-aPressureShape.w;
      // Broad, open energy surfaces. The inner boundary catches the outward front.
      if(uPressureGlow>.5)local=pressureRotate(direction*(r+(v-.5)*.08),aPressureRotation);
      gl_Position=projectionMatrix*modelViewMatrix*vec4((local*1.12+vec3(0,DC_centerY,0))*uSize,1.0);}
  `,Y=`uniform float uPressureGlow;
    varying vec2 vPressureUV;varying vec3 vPressureLocal;varying float vPressureAge;
    void main(){float globalAge=uTime-DC_burst,t=vPressureAge;if(t<0.0||globalAge>=DC_pressureLife)discard;
      float u=vPressureUV.x,v=vPressureUV.y;
      // Coherent local-space texture travels radially; no camera-dependent pattern.
      vec3 flow=vPressureLocal*exp(-t*1.3);
      float coarse=noise3(flow*1.05),grain=noise3(flow*3.1);
      float erosion=smoothstep(.30,DC_pressureLife,globalAge);
      float holes=smoothstep(.31+erosion*.48,.53+erosion*.43,coarse*.8+grain*.2);
      float sideGrain=noise3(vec3(u*7.0,v*.8-t*3.0,2.7));
      float sideCut=.08+(1.0-v)*.10+(grain-.5)*.12;
      float ends=smoothstep(sideCut,sideCut+.13,u)*(1.0-smoothstep(1.0-sideCut-.16,1.0-sideCut,u));
      ends*=smoothstep(.24,.55,sideGrain)*(1.0-smoothstep(.90+(grain-.5)*.10,1.0,v));
      float rim=.88+(grain-.5)*.10;
      float crest=exp(-pow((v-rim)/.065,2.0));
      float surface=smoothstep(0.0,.16,v)*(1.0-smoothstep(.84,1.0,v));
      float fade=pow(1.0-smoothstep(.18,DC_pressureLife,globalAge),1.15);
      float alpha=surface*.88*ends*holes*fade;
      vec3 energy=mix(uColor,vec3(.95,.002,.055),smoothstep(.25,.75,coarse));
      energy=pow(energy/max(max(energy.r,energy.g),max(energy.b,.001)),vec3(1.3));
      // Keep pigment black. Only the separate rim pass emits red/violet light.
      vec3 color=vec3(.00018,.00008,.00024);
      if(uPressureGlow>.5){alpha=crest*.35*ends*holes*fade*smoothstep(.65,.78,v)*(1.0-smoothstep(.92,1.0,v));color=energy*2.25;}
      if(alpha<.003)discard;gl_FragColor=vec4(color,alpha);${D}}
  `;X(Ce,J(Y,L,!1,{uPressureGlow:{value:0}}),"darkchain-energy-surface",5,_.burst,_.burst+_.pressureLife),X(Ce,J(Y,L,!0,{uPressureGlow:{value:1}}),"darkchain-energy-surface-glow",6,_.burst,_.burst+_.pressureLife);let oe=new Float32Array(128),Ae=new Float32Array(128);for(let t=0;t<32;t++){let o=(r.seed+t*43)%127/127,x=1-2*(t+.5)/32,a=t*2.39996323+o*.24,s=Math.sqrt(1-x*x);oe.set([Math.cos(a)*s,x,Math.sin(a)*s,2.7+o*2],t*4),Ae.set([o,t%5===0?.46:.1+o*.09,t%3*.004,t%5===0?1:.65],t*4)}X(xe(new e.PlaneGeometry(1,1,12,1),{aEjectDirection:[oe,4],aEjectSeed:[Ae,4]},32),J(`varying vec2 vEject;varying vec4 vEjectSeed;varying float vEjectAge;
    void main(){float age=(uTime-DC_burst)/DC_ejectionLife,t=vEjectAge;if(t<0.0||age>=1.0)discard;
      float u=vEject.x,v=(vEject.y-.5)*2.0;
      float grain=noise3(vec3(u*6.0-t*18.0,v*2.0,vEjectSeed.x*17.0));
      float width=.14+.12*grain;
      float filament=1.0-smoothstep(width*.3,width,abs(v));
      float glow=exp(-v*v*9.0)*.35+exp(-v*v*4.0)*.35*(1.0-smoothstep(.15,.65,u));
      float ends=smoothstep(0.0,.05,u)*(1.0-smoothstep(.80,1.0,u));
      float breaks=smoothstep(.13+smoothstep(.45,1.0,age)*.65,.36+smoothstep(.45,1.0,age)*.65,grain);
      float fade=pow(1.0-clamp(age,0.0,1.0),2.0),heat=1.0-smoothstep(.025,.095,age);
      vec3 energy=mix(uColor,vec3(1.0,.001,.055),vEjectSeed.x);
      vec3 color=mix(energy*2.4,vec3(1.0,.55,.76)*3.0,filament*heat*(1.0-u)*(1.0-u));
      // Only the trailing third sheds sparks; the head and leading shaft remain continuous.
      float separate=smoothstep(.18,.45,age),sparks=0.0;
      for(int j=0;j<4;j++){
        float seed=hash21(vec2(vEjectSeed.x*53.0,float(j)+11.0));
        float scatter=hash21(vec2(vEjectSeed.x*71.0,float(j)+29.0));
        float sizeSeed=hash21(vec2(vEjectSeed.x*97.0,float(j)+47.0));
        float released=max(0.0,age-(.18+sizeSeed*.09));
        float drift=1.0-exp(-released*(3.0+scatter*3.0));
        // Fixed seeds: uneven release positions and lateral drift, never frame-to-frame jitter.
        float center=.045+seed*.19+drift*(scatter-.4)*.09;
        float lateral=(scatter*2.0-1.0)*.66*drift;
        float halfLength=mix(.038,.008+.017*sizeSeed,separate),halfWidth=.075+sizeSeed*.13;
        vec2 spark=vec2((u-center)/halfLength,(v-lateral)/halfWidth);
        float solid=1.0-smoothstep(.15,1.0,length(spark));
        float halo=exp(-dot(spark,spark)*.85)*.55;
        sparks+=(solid+halo)*(.65+sizeSeed*.55)*smoothstep(0.0,.055,released);
      }
      float line=(filament+glow)*breaks;
      float tailOnly=1.0-smoothstep(.27,.42,u);
      float alpha=mix(line,sparks,separate*tailOnly)*ends*fade*vEjectSeed.w;
      if(alpha<.003)discard;gl_FragColor=vec4(color,alpha);${D}}
  `,`attribute vec4 aEjectDirection,aEjectSeed;
    varying vec2 vEject;varying vec4 vEjectSeed;varying float vEjectAge;
    void main(){float age=(uTime-DC_burst)/DC_ejectionLife-aEjectSeed.z,t=max(age,0.0),u=uv.x;
      float tip=1.0+aEjectDirection.w*(1.0-exp(-t*34.0));
      float root=tip*smoothstep(.15,1.0,t),r=mix(root,tip,u);
      vec3 local=aEjectDirection.xyz*r;
      vec4 mv=modelViewMatrix*vec4((local+vec3(0,DC_centerY,0))*uSize,1.0);
      vec3 velocity=mat3(modelViewMatrix)*aEjectDirection.xyz;
      float projectedLength=length(velocity.xy);
      vec2 across=projectedLength>.001?vec2(-velocity.y,velocity.x)/projectedLength:vec2(1,0);
      float envelope=.28+.72*pow(max(0.0,sin(u*3.14159265)),.65);
      float width=aEjectSeed.y*envelope*(1.0-.55*smoothstep(.04,1.0,t));
      mv.xy+=across*(uv.y-.5)*width*4.0*uSize*length(modelViewMatrix[0].xyz);
      vEject=uv;vEjectSeed=aEjectSeed;vEjectAge=age;gl_Position=projectionMatrix*mv;}
  `,!0),"darkchain-core-ejection",6,_.burst,_.burst+_.ejectionLife);let Ne=J(`varying vec3 vPlasmaLocal,vPlasmaNormal,vPlasmaView;
    void main(){float t=uTime-DC_burst;if(t<0.0||t>=DC_plasmaLife)discard;
      vec3 flow=vPlasmaLocal*(1.7-t*5.0);
      float coarse=noise3(flow),grain=noise3(flow*2.1+vec3(t*12.0,0,0));
      float tear=smoothstep(.035,DC_plasmaLife,t),field=coarse*.75+grain*.25;
      float coverage=1.0-smoothstep(field-.06,field+.06,tear);
      float fade=1.0-smoothstep(.075,DC_plasmaLife,t);
      float facing=abs(dot(normalize(vPlasmaNormal),normalize(vPlasmaView)));
      float fissure=1.0-smoothstep(.025,.11,abs(field-.52));
      float heat=1.0-smoothstep(.015,.055,t);
      // Color travels across the curved volume independently of its erosion/alpha.
      float rim=pow(1.0-facing,.65);
      vec3 red=vec3(.95,.002,.045),violet=uColor*1.35;
      vec3 energy=mix(vec3(.035,.0005,.085),red,smoothstep(.04,.46,rim));
      energy=mix(energy,violet,smoothstep(.28,.60,rim));
      vec3 color=energy*(.65+.55*smoothstep(.25,.75,field));
      color=mix(color,vec3(2.8,1.1,1.6),heat*pow(facing,10.0)*.85);
      color+=energy*fissure*(1.0-heat)*.45;
      // A broad clear center grades into the colored outer volume, independent of erosion.
      float projectedRadius=sqrt(max(0.0,1.0-facing*facing))*1.14;
      float radialOpacity=smoothstep(.55,.82,projectedRadius)*(1.0-smoothstep(.80,1.08,projectedRadius));
      float corona=exp(-pow((projectedRadius-.88)/.16,2.0))*smoothstep(.56,.74,projectedRadius)*(1.0-smoothstep(.92,1.12,projectedRadius));
      float alpha=coverage*fade*(radialOpacity*.52+corona*.22);
      color+=mix(red,violet,smoothstep(.68,.90,projectedRadius))*corona*.65;
      if(alpha<.003)discard;
      gl_FragColor=vec4(color,alpha);${D}}
  `,`varying vec3 vPlasmaLocal,vPlasmaNormal,vPlasmaView;
    void main(){float t=max(0.0,uTime-DC_burst),q=clamp(t/.055,0.0,1.0);
      float radius=mix(DC_coreReleaseRadius*.92,2.15,1.0-pow(1.0-q,3.0));
      vec3 n=normalize(position);float grain=noise3(n*3.3+vec3(t*9.0,0,-t*7.0));
      float lobes=sin(n.x*8.0+n.y*3.0)*sin(n.z*7.0-n.y*5.0);
      vec3 local=n*radius*(.88+grain*.23+lobes*.08);
      vec4 mv=modelViewMatrix*vec4((local*1.14+vec3(0,DC_centerY,0))*uSize,1.0);
      vPlasmaLocal=local;vPlasmaNormal=normalize(normalMatrix*normal);vPlasmaView=-mv.xyz;
      gl_Position=projectionMatrix*mv;}
  `,!1);Ne.side=e.FrontSide,X(new e.SphereGeometry(1,24,16),Ne,"darkchain-release-plasma",3,_.burst,_.burst+_.plasmaLife);let Ue=new Float32Array(80);for(let t=0;t<20;t++)Ue.set([t,(r.seed+t*31)%113/113,(r.seed+t*67)%127/127,(r.seed+t*17)%97/97],t*4);X(xe(new e.PlaneGeometry(1,1),{aGlint:[Ue,4]},20),J(`varying vec2 vGlintUV;varying vec4 vGlintSeed;varying float vGlintAlpha;
    void main(){vec2 p=abs(vGlintUV*2.0-1.0);float shape;
      if(vGlintSeed.x<2.0){float along=vGlintSeed.x<.5?p.x:p.y,across=vGlintSeed.x<.5?p.y:p.x;float taper=.012+.48*pow(1.0-along,2.8);shape=exp(-pow(across/taper,2.0)*3.0)*pow(1.0-along,1.4);}
      else shape=exp(-p.x*28.0-p.y*3.0)+exp(-p.y*28.0-p.x*3.0)+exp(-dot(p,p)*18.0)*.35;
      float alpha=shape*vGlintAlpha;if(alpha<.003)discard;
      vec3 color=mix(uColor,vec3(1.0,.005,.06),vGlintSeed.y)*2.2;
      color=mix(color,vec3(2.5,1.2,1.8),exp(-dot(p,p)*16.0)*.85);
      if(vGlintSeed.x<2.0)color*=5.4;gl_FragColor=vec4(color,alpha);${D}}
  `,`attribute vec4 aGlint;varying vec2 vGlintUV;varying vec4 vGlintSeed;varying float vGlintAlpha;
    void main(){float t=uTime-DC_burst;vGlintUV=uv;vGlintSeed=aGlint;vec3 local=vec3(0);float span,width;
      if(aGlint.x<2.0){float life=1.0-smoothstep(.015,DC_flareLife,t);vGlintAlpha=life;span=mix(4.0,12.5,1.0-exp(-max(t,0.0)*70.0));width=1.2;}
      else{float delay=.045+aGlint.y*.07,age=max(0.0,t-delay),y=1.0-2.0*(aGlint.x-1.5)/18.0,angle=aGlint.x*2.39996323+aGlint.y;
        vec3 dir=vec3(cos(angle)*sqrt(max(0.0,1.0-y*y)),y,sin(angle)*sqrt(max(0.0,1.0-y*y)));
        float travel=1.0-exp(-age*10.0);local=dir*mix(1.8,3.6+aGlint.z*2.6,travel);
        float flicker=pow(max(0.0,sin(age*(28.0+aGlint.w*30.0)+1.0)),4.0);
        vGlintAlpha=step(delay,t)*(1.0-smoothstep(.23,DC_glintLife,t))*(.18+.82*flicker);
        span=(.13+aGlint.z*.21)*(1.0-age*.6);width=span;}
      vec4 mv=modelViewMatrix*vec4((local+vec3(0,DC_centerY,0))*uSize,1.0);
      vec2 p=position.xy;if(aGlint.x<2.0){if(aGlint.x<.5)p*=vec2(span,width);else p*=vec2(width,span*.76);}else p*=span;
      mv.xy+=p*uSize*length(modelViewMatrix[0].xyz);gl_Position=projectionMatrix*mv;}
  `,!0),"darkchain-impact-glints",7,_.burst,_.burst+Math.max(_.glintLife,_.flareLife)),X(xe(new e.PlaneGeometry(1,1),Ve(24,"aSmoke"),24),J(`varying vec2 vSmokeUV,vSmokeOffset;varying float vSmokeSeed,vSmokeAge;
    void main(){float age=vSmokeAge;if(age<.06||uTime>=DC_duration)discard;
      vec2 p=vSmokeUV*2.0-1.0;float radial=length(p);
      float cloud=mist(p*2.4+vec2(vSmokeSeed*31.0-age*.38,age*.28));
      float billow=1.0-smoothstep(.28+cloud*.24,.86+cloud*.10,radial);
      float texture=.35+.65*smoothstep(.20,.75,cloud);
      float life=smoothstep(.06,.32,age)*pow(1.0-smoothstep(.62,DC_duration-DC_burst,age),.65);
      float centerGap=.10+.90*smoothstep(.8,2.3,length(vSmokeOffset));
      float alpha=billow*texture*life*centerGap*.34;if(alpha<.003)discard;
      vec3 black=vec3(.00025,.00012,.00035),red=vec3(.075,.0007,.004),purple=vec3(.027,.0007,.065);
      vec3 pigment=vSmokeSeed<.34?black:(vSmokeSeed<.67?red:purple);
      vec3 color=mix(black,pigment,smoothstep(.18,.72,cloud));
      gl_FragColor=vec4(color,alpha);${D}}
  `,`attribute vec4 aSmoke;varying vec2 vSmokeUV,vSmokeOffset;varying float vSmokeSeed,vSmokeAge;
    void main(){float age=uTime-DC_burst;vSmokeAge=age;vSmokeSeed=aSmoke.z;vSmokeUV=uv;
      float q=clamp(age/(DC_duration-DC_burst),0.0,1.0),travel=1.0-pow(1.0-q,3.0);
      float angle=aSmoke.x*TAU,latitude=(aSmoke.y*2.0-1.0)*.85,side=sqrt(1.0-latitude*latitude);
      vec3 direction=vec3(cos(angle)*side,latitude,sin(angle)*side);
      vec3 p=vec3(0,DC_centerY,0)+direction*mix(1.9,4.1,travel);p.y+=q*(.25+aSmoke.w*.5);
      vec4 mv=modelViewMatrix*vec4(p*uSize,1.0),center=modelViewMatrix*vec4(0,DC_centerY*uSize,0,1);
      float span=mix(1.6,2.8,travel)*(.75+aSmoke.w*.45),scale=uSize*length(modelViewMatrix[0].xyz);
      vec2 card=position.xy;float turn=aSmoke.z*TAU+age*(aSmoke.w-.5)*.45;
      card=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*card;
      mv.xy+=card*span*scale;
      vSmokeOffset=(mv.xy-center.xy*(mv.z/center.z))/max(scale,.0001);
      gl_Position=projectionMatrix*mv;}
  `,!1),"darkchain-after-smoke",3,_.burst+.06,_.duration);let be=new e.MeshPhysicalMaterial({transmission:1,roughness:0,metalness:0,transparent:!0,depthWrite:!1,depthTest:!0,side:e.FrontSide});be.uniforms={...v,...c},be.userData.ownLifecycle=!0,be.forceSinglePass=!0,be.vertexShader=he+`uniform float uSize;varying vec2 vLens;varying vec4 vScreen,vCenter;
    void main(){vLens=position.xy*2.0;vec4 center=modelViewMatrix*vec4(0,DC_centerY*uSize,0,1);vCenter=projectionMatrix*center;
      float scale=uSize*length(modelViewMatrix[0].xyz);center.xy+=position.xy*(DC_warpRadius*2.0)*scale;vScreen=projectionMatrix*center;gl_Position=vScreen;}`,be.fragmentShader=he+`varying vec2 vLens;varying vec4 vScreen,vCenter;uniform sampler2D transmissionSamplerMap;uniform vec2 transmissionSamplerSize;
    void main(){float r=length(vLens);if(r>=1.0)discard;
      vec2 uv=vScreen.xy/vScreen.w*.5+.5,center=vCenter.xy/vCenter.w*.5+.5;
      // Broad C1-continuous radial falloff, with zero slope at the outer boundary.
      // Fade through each pulse zero instead of switching an entire refracted patch.
      float feather=1.0-smoothstep(.08,1.0,r);vec2 delta=(uv-center)*uWarpKick*DC_warpPower*feather;
      vec2 inset=.5/max(transmissionSamplerSize,vec2(1));vec3 sceneColor=texture2D(transmissionSamplerMap,clamp(uv+delta,inset,1.0-inset)).rgb;
      float coverage=feather*feather*uWarpFade*smoothstep(0.0,.12,abs(uWarpKick));
      gl_FragColor=vec4(sceneColor,coverage);`+D+" }",be.onBeforeCompile=t=>{Object.assign(t.uniforms,be.uniforms),t.vertexShader=be.vertexShader,t.fragmentShader=be.fragmentShader,be.userData.transmissionUniforms=t.uniforms},be.customProgramCacheKey=()=>be.vertexShader+`
`+be.fragmentShader,U.add(be),X(new e.PlaneGeometry(1,1),be,"darkchain-impact-refraction",0,_.burst,_.burst+_.warpLife);let Re=[],_e=[],C=[],ce=[[0,-.5],[0,.5],[.24,.5],[1,0],[.24,-.5],[0,-.5]],ne=160;for(let t=0;t<=ne;t++){let o=t/ne*Math.PI*2;for(let[x,a]of ce){let s=_.waveRadius-_.waveWidth*(1-x);Re.push(Math.cos(o)*s,_.centerY+a*_.waveHeight,Math.sin(o)*s),_e.push(x,a)}}for(let t=0;t<ne;t++)for(let o=0;o<ce.length-1;o++){let x=t*ce.length+o,a=x+ce.length;C.push(x,a,x+1,a,a+1,x+1)}let Te=new e.BufferGeometry;Te.setAttribute("position",new e.Float32BufferAttribute(Re,3)),Te.setAttribute("uv",new e.Float32BufferAttribute(_e,2)),Te.setIndex(C);let ve=X(Te,J(`varying float vAcross,vHeight;varying vec2 vRing;
    void main(){float t=max(0.0,uTime-DC_burst),life=1.0-smoothstep(.08,DC_waveLife,t);
      float across=clamp(vAcross,0.0,1.0);vec2 direction=normalize(vRing);
      float grain=noise3(vec3(direction*18.0,across*4.0-t*.5)),bristles=noise3(vec3(direction*110.0,across*.85));
      float brush=.68+.32*smoothstep(.20,.72,grain),dry=smoothstep(.42,.70,bristles);
      float tears=noise3(vec3(direction*6.0,1.7)),edge=.57+.27*noise3(vec3(direction*16.0,2.3))+.16*bristles;
      float broken=smoothstep(.31,.49,tears)*(1.0-smoothstep(edge-.025,edge,across));
      float pressure=pow(smoothstep(0.0,.82,across),.75),trailingFade=smoothstep(0.0,.24,across),rimFade=broken;
      // Pure black pigment, retaining the previous brush opacity and broken edge.
      float inkOpacity=(.65+pressure*.33)*brush*(1.0-dry*.32)*trailingFade*rimFade;
      vec3 color=vec3(.0002,.0001,.0004);
      if(life*inkOpacity<.003)discard;gl_FragColor=vec4(color,life*inkOpacity);${D}}`,`varying float vAcross,vHeight;varying vec2 vRing;
    void main(){float t=max(0.0,uTime-DC_burst),shrink=1.0-smoothstep(.32,DC_waveLife,t);vAcross=uv.x;vHeight=uv.y;
      float width=min(uWaveRadius*.8,DC_waveWidth)*shrink,r=uWaveRadius-width*(1.0-uv.x);vec2 direction=normalize(position.xz);vRing=direction;
      vec3 p=vec3(direction.x*r,DC_centerY+uv.y*DC_waveHeight*shrink,direction.y*r);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);}`,!1),"darkchain-shock-ring",7,_.burst,_.burst+_.waveLife);ve.material.side=e.FrontSide;let ee={aGround0:[[],3],aGround1:[[],3],aGround2:[[],3],aGroundTiming:[[],4]},j=(r.seed>>>0^6527681)>>>0,le=()=>(j=Math.imul(j,1664525)+1013904223>>>0,j/4294967296),pe=Array.from({length:6},(t,o)=>{let x=o*Math.PI/3,a=8,s=.75+le()*.35,n=.15;return{start:[Math.cos(x)*a,n,Math.sin(x)*a],low:[Math.cos(x+s)*a*.86,n,Math.sin(x+s)*a*.86],high:[Math.cos(x+s*1.35)*1.2,n,Math.sin(x+s*1.35)*1.2],duration:1.15+le()*.3}});for(let t of pe)ee.aGround0[0].push(...t.start),ee.aGround1[0].push(...t.low),ee.aGround2[0].push(...t.high),ee.aGroundTiming[0].push(0,t.duration,t.duration,.65+le()*.35);for(let t of Object.values(ee))t[0]=new Float32Array(t[0]);let fe=xe(new e.PlaneGeometry(1,1),ee,6);fe.userData.groundPaths=pe;let Se=Math.max(...pe.map(t=>t.duration))/.325,i=`vec3 smokePoint(float age){float t=clamp(age,0.0,1.0),ground=clamp(t/.60,0.0,1.0);
    float p=ground*ground*(3.0-2.0*ground),q=1.0-p;
    vec3 point=q*q*q*aGround0+3.0*q*q*p*aGround1+3.0*q*p*p*aGround2+p*p*p*vec3(0,DC_centerY,0);
    point.y=mix(aGround0.y,DC_centerY,smoothstep(.60,1.0,t));return point;}`,k=`attribute vec3 aGround0,aGround1,aGround2;attribute vec4 aGroundTiming;
    varying vec2 vGroundUv,vGroundOffset;varying float vGroundFade,vGroundSeed;
    ${i}
    void main(){float clock=uTime*.325,elapsed=clock-aGroundTiming.x;
      float progress=clamp(elapsed/aGroundTiming.z,0.0,1.0);
      vec3 center=smokePoint(progress);
      float absorb=1.0-smoothstep(.86,1.0,progress);
      float width=(2.145+aGroundTiming.w*.91)*(.65+.35*sin(progress*3.14159))*mix(.2,1.0,absorb);
      vGroundFade=step(0.0,elapsed)*smoothstep(0.0,.13,progress)*absorb*(1.0-smoothstep(DC_burst,DC_burst+.6,uTime));
      vec4 viewCenter=modelViewMatrix*vec4(center*uSize,1.0);
      vec4 viewCore=modelViewMatrix*vec4(0,DC_centerY*uSize,0,1);
      float scale=uSize*length(modelViewMatrix[0].xyz);
      float angle=aGroundTiming.w*6.28318+clock*.32;
      vec2 card=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*position.xy*width;
      vGroundOffset=(viewCenter.xy-viewCore.xy)/max(scale,.001)+card;
      viewCenter.xy+=card*scale;gl_Position=projectionMatrix*viewCenter;
      vGroundUv=uv;vGroundSeed=aGroundTiming.w;}`,B=`varying vec2 vGroundUv,vGroundOffset;varying float vGroundFade,vGroundSeed;
    void main(){vec2 q=vGroundUv*2.0-1.0;
      float noise=mist(q*2.2+vec2(vGroundSeed*17.0,-uTime*.48));
      float soft=1.0-smoothstep(.30,1.0,length(q)+.14*(noise-.5));
      soft*=1.0-smoothstep(.88,1.0,max(abs(q.x),abs(q.y)));
      float cloud=mix(.68,1.0,smoothstep(.18,.72,noise)*clamp(uDetail,0.0,1.0));
      float clearCore=.24+.76*smoothstep(.35,1.25,length(vGroundOffset));
      float alpha=soft*cloud*vGroundFade*clearCore*.40;if(alpha<.002)discard;
      float edge=smoothstep(.10,.78,1.0-soft);
      float redBlend=smoothstep(.28,.72,.5+.4*sin(q.x*1.7+q.y*.7+vGroundSeed*6.28318)+.1*(noise-.5));
      vec3 edgePigment=mix(vec3(.018,.0005,.030),vec3(.030,.0004,.003),redBlend);
      vec3 pigment=edgePigment*edge;
      gl_FragColor=vec4(pigment,alpha);${D}}`;X(fe,J(B,k,!1),"darkchain-ground-smoke",2,0,Se);let H=[],g=[],$=[],ye=[];for(let t=0;t<8;t++){let o=t*4;for(let[x,a,s,n]of[[-.5,-.5,0,0],[.5,-.5,1,0],[.5,.5,1,1],[-.5,.5,0,1]])H.push(x,a,0),g.push(s,n),$.push(t/7);ye.push(o,o+1,o+2,o,o+2,o+3)}let f=new e.BufferGeometry;f.setIndex(ye),f.setAttribute("position",new e.Float32BufferAttribute(H,3)),f.setAttribute("uv",new e.Float32BufferAttribute(g,2)),f.setAttribute("aTrailSample",new e.Float32BufferAttribute($,1));let p=xe(f,ee,6),M=`attribute vec3 aGround0,aGround1,aGround2;attribute vec4 aGroundTiming;attribute float aTrailSample;
    varying vec2 vGroundUv,vGroundOffset;varying float vGroundFade,vGroundSeed;
    ${i}
    void main(){float clock=uTime*.325,head=(clock-aGroundTiming.x)/aGroundTiming.z;
      float lag=(1.0-aTrailSample)*.23,age=head-lag;
      vec4 center=modelViewMatrix*vec4(smokePoint(age)*uSize,1);
      float absorb=1.0-smoothstep(.86,1.0,age),headAge=clamp(head,0.0,1.0);
      float width=(2.145+aGroundTiming.w*.91)*.8*(.65+.35*sin(headAge*3.14159))*mix(.2,1.0,1.0-smoothstep(.86,1.0,headAge));
      float scale=uSize*length(modelViewMatrix[0].xyz);
      float angle=aGroundTiming.w*6.28318+aTrailSample*1.7+clock*.32;
      vec2 offset=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*position.xy*width;
      vec4 core=modelViewMatrix*vec4(0,DC_centerY*uSize,0,1);
      vGroundOffset=(center.xy-core.xy)/max(scale,.001)+offset;
      center.xy+=offset*scale;gl_Position=projectionMatrix*center;
      vGroundUv=uv;vGroundSeed=aGroundTiming.w;
      float tailFade=smoothstep(0.0,.30,aTrailSample)*(1.0-smoothstep(.85,1.0,aTrailSample));
      vGroundFade=smoothstep(0.0,.13,age)*absorb*smoothstep(0.0,.10,head)*tailFade*(1.0-smoothstep(DC_duration-.4,DC_duration,uTime));
    }`;return X(p,J(B.replace("vGroundFade*clearCore*.40","vGroundFade*clearCore*.26"),M,!1),"darkchain-smoke-tails",1,0,Math.min(_.duration,Se+1.04)),m.push(()=>{let t=Math.round(v.uTime.value*1e6)/1e6;gt(t,d),c.uJetTravel.value=d.jetTravel,c.uJetFade.value=d.jetFade,c.uWarpKick.value=d.warpKick,c.uWarpFade.value=d.warpFade,c.uChainTension.value=xt(t),c.uFlow.value=d.flow,c.uOrbRadius.value=d.radius,c.uBeat.value=d.beat,c.uOrbAlive.value=d.orbAlive,c.uBlastRadius.value=d.blastRadius,c.uWaveRadius.value=d.waveRadius;for(let o=0;o<_.arcGroups;o++)qt(t,o,De),Q[o*4]=De.alpha,Q[o*4+1]=De.event,Q[o*4+2]=De.flash,Q[o*4+3]=De.age;for(let o=0;o<_.fieldArcs;o++)_t(t,o,je),qe[o*4]=je.alpha,qe[o*4+1]=je.event,qe[o*4+2]=je.age,qe[o*4+3]=je.duration;for(let o of A)o.object.visible=t>=o.start&&t<o.end}),!0}let tt=Object.freeze({duration:7.5,groundDuration:3,risingLifetime:1.95,waves:3,waveGap:1.1,stagger:.4,flight:.35,hold:.75,dissolve:.75,tail:.35,maxQuantity:12,pitch:.265,maxLinks:72,height:6,radius:3});function wt(e){let r=new Float64Array(tt.waves*tt.maxQuantity*4),u=e>>>0;for(let v=0;v<r.length;v++)u=Math.imul(u,1664525)+1013904223>>>0,r[v]=u/4294967296;return r}function bt(e,r,u,v,U,m){let S=(r*tt.maxQuantity+u)*4,F=e[S],h=e[S+1],D=e[S+2],T=e[S+3],d=(u+.5)*Math.PI*2/v+r*.59+(F-.5)*.18,A=tt.radius*(.52+.48*h)*U,c=d+Math.PI*(.6+.36*D),E=(2.4+.7*T)*U;return m.wave=r,m.slot=u,m.birth=r*tt.waveGap+(v>1?u/(v-1):.5)*tt.stagger,m.start[0]=Math.cos(c)*E,m.start[1]=5.7+.6*D,m.start[2]=Math.sin(c)*E,m.end[0]=Math.cos(d)*A,m.end[1]=0,m.end[2]=Math.sin(d)*A,m.length=Math.hypot(m.end[0]-m.start[0],m.end[1]-m.start[1],m.end[2]-m.start[2]),m.pitch=tt.pitch,m.count=Math.min(tt.maxLinks,Math.ceil(m.length/m.pitch)+1),m.seed=F,m.active=!0,m}function jt(e,r=8,u=1){r=Math.max(1,Math.min(tt.maxQuantity,Math.round(Number.isFinite(r)?r:8))),u=Math.max(.5,Math.min(2,Number.isFinite(u)?u:1));let v=wt(e),U=[];for(let m=0;m<tt.waves;m++)for(let S=0;S<r;S++)U.push(bt(v,m,S,r,u,{start:[0,0,0],end:[0,0,0]}));return U}function Ot({THREE:e,spec:r,cap:u,uniforms:v,geometries:U,animated:m,mesh:S,instanced:F,shader:h,output:D}){if(r.id!=="golden-chain-rain")return!1;let T=tt.waves*tt.maxQuantity,d=T*tt.maxLinks,A=wt(r.seed),c=jt(r.seed,tt.maxQuantity,1);function E(){let ee=[],j=[],le=[],pe=[];for(let k=0;k<=24;k++){let B=k/24*Math.PI*2,H=Math.cos(B),g=Math.sin(B),$=H/.095,ye=g/.17,f=Math.hypot($,ye);for(let p=0;p<=6;p++){let M=p/6*Math.PI*2,t=Math.cos(M),o=Math.sin(M);if(ee.push(H*.095+$/f*.031*t,g*.17+ye/f*.031*t,.031*o),j.push($/f*t,ye/f*t,o),le.push(k/24,p/6),k<24&&p<6){let x=k*7+p;pe.push(x,x+6+1,x+1,x+1,x+6+1,x+6+2)}}}let i=new e.BufferGeometry;return i.setIndex(pe),i.setAttribute("position",new e.Float32BufferAttribute(ee,3)),i.setAttribute("normal",new e.Float32BufferAttribute(j,3)),i.setAttribute("uv",new e.Float32BufferAttribute(le,2)),i}function me(ee,j){let le=new e.InstancedBufferGeometry;ee.index&&le.setIndex(ee.index.clone());for(let[pe,fe]of Object.entries(ee.attributes))le.setAttribute(pe,fe.clone());return ee.dispose(),le.setAttribute("aStart",new e.InstancedBufferAttribute(new Float32Array(j*3),3)),le.setAttribute("aEnd",new e.InstancedBufferAttribute(new Float32Array(j*3),3)),le.setAttribute("aTime",new e.InstancedBufferAttribute(new Float32Array(j*2),2)),le.instanceCount=0,le}let he=me(E(),d);he.setAttribute("aLink",new e.InstancedBufferAttribute(new Float32Array(d*4),4)),he.userData.goldenChainLayout=c;let J=me(new e.PlaneGeometry(.32,.48),d);J.setAttribute("aLink",new e.InstancedBufferAttribute(new Float32Array(d*4),4)),J.userData.goldenChainLayout=c,U.add(J);let X=`
    float gcPenetration(float age){float t=clamp((age-.35)/.08,0.0,1.0);return .32*(1.0-pow(1.0-t,3.0));}
    float gcTipDistance(float age,float span){return pow(clamp(age/.35,0.0,1.0),1.5)*span+gcPenetration(age);}
  `,xe=`${X}
    varying vec2 vChainClip;
    attribute vec3 aStart,aEnd;attribute vec2 aTime;attribute vec4 aLink;
    uniform float uTime;
    varying vec3 vNormal,vViewPosition,vLocal;varying vec2 vRingUv;
    varying float vAge,vRoute,vDissolve,vAlive,vSeed;
    #ifdef GC_SPRITE
      varying vec2 vSpritePlane;varying vec2 vSpriteHeading;varying float vSpriteWidth;
    #endif
    void main(){
      float age=uTime-aTime.x,travel=pow(clamp(age/.35,0.0,1.0),1.5);
      vec3 delta=aEnd-aStart;float span=length(delta);vec3 forward=delta/span;
      vec3 right=normalize(cross(forward,vec3(0,1,0))),side=normalize(cross(right,forward));
      float tipDistance=gcTipDistance(age,span),headSetback=.83;
      float distance=tipDistance-headSetback-aLink.x*aLink.z;
      float route=clamp(distance/span,0.0,1.0),impact=max(0.0,age-.35);
      float bend=.085*(1.0-travel)+.72*exp(-impact*17.0)*sin(impact*52.0)*step(.35,age);
      bend*=min(aLink.x*.5,1.0); // The first link stays pinned to the arrow tail.
      vec3 tangent=normalize(forward+right*(bend*3.14159265/span*cos(route*3.14159265)));
      vec3 across=normalize(cross(tangent,side));
      float turn=mod(aLink.x,2.0)*1.57079632679;
      vec3 p=position,n=normal;
      #ifdef GC_HALO
        p+=normal*.023;
      #endif
      p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;
      n.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*n.xz;
      vec3 center=aStart+forward*distance+right*sin(route*3.14159265)*bend;
      #ifdef GC_SPRITE
        vec4 view=modelViewMatrix*vec4(center*uSize,1.0);
        vec3 direction=mat3(modelViewMatrix)*tangent;
        vec2 projected=direction.xy;
        if(!isOrthographic)projected-=view.xy*(direction.z/min(view.z,-.00001));
        float projectedLength=length(projected)/max(length(direction),.00001);
        // A ring has no directional head: canonicalize the axis before easing
        // to screen-up near the viewing axis. This avoids a zero normalization.
        vec2 heading=projected/max(length(projected),.00001);
        if(heading.y<0.0)heading=-heading;
        heading=normalize(mix(vec2(0,1),heading,smoothstep(.005,.08,projectedLength)));
        // Match the directed length axis so the plane keeps front-facing
        // winding even when the chain projects downward on the screen.
        if(dot(projected,heading)<0.0)heading=-heading;
        vec2 lateral=vec2(heading.y,-heading.x);
        float width=mix(1.0,.48,mod(aLink.x,2.0));
        // Keep length and depth along the real chain, rotating only its width
        // toward the camera. A full screen-aligned quad stretched across the
        // source/arrow planes, while the old clipping used a different position.
        vec3 lateralView=vec3(lateral,0),headingView=vec3(heading,0);
        vec3 lateralLocal=normalize(vec3(dot(normalMatrix[0],lateralView),dot(normalMatrix[1],lateralView),dot(normalMatrix[2],lateralView)));
        vec3 headingLocal=normalize(vec3(dot(normalMatrix[0],headingView),dot(normalMatrix[1],headingView),dot(normalMatrix[2],headingView)));
        vec3 lengthAxis=normalize(tangent+headingLocal*.08*(1.0-smoothstep(0.0,.08,projectedLength)));
        vec3 local=center+lengthAxis*position.y+lateralLocal*position.x*width;
        // Adjacent axial quads otherwise share the same plane when taut.
        // A tiny alternating depth separation prevents overlap z-fighting.
        local+=normalize(cross(lateralLocal,lengthAxis))*(mod(aLink.x,2.0)-.5)*.0015;
        view=modelViewMatrix*vec4(local*uSize,1.0);
        vSpritePlane=position.xy;vSpriteHeading=heading;vSpriteWidth=width;
        vLocal=local;vNormal=vec3(0,0,1);vViewPosition=-view.xyz;
      #else
      vec3 local=center+across*p.x+tangent*p.y+side*p.z;
      vLocal=local;vNormal=normalize(normalMatrix*(across*n.x+tangent*n.y+side*n.z));
      vec4 view=modelViewMatrix*vec4(local*uSize,1.0);vViewPosition=-view.xyz;
      #endif
      float axial=dot(vLocal-aStart,forward);
      vChainClip=vec2(axial,tipDistance-.64-axial);
      vAge=age;vRoute=route;vDissolve=clamp((age-1.10)/.75,0.0,1.0);vSeed=aLink.w;vRingUv=uv;
      vAlive=step(0.0,age)*(1.0-step(1.85,age));
      gl_Position=projectionMatrix*view;
    }`,K=`
    #ifndef GC_ARROW
      varying vec2 vChainClip;
    #endif
    uniform vec3 uColor;
    uniform float uTextureDensity;
    varying vec3 vNormal,vViewPosition,vLocal;varying vec2 vRingUv;
    varying float vAge,vRoute,vDissolve,vAlive,vSeed;
    #ifdef GC_SPRITE
      varying vec2 vSpritePlane;varying vec2 vSpriteHeading;varying float vSpriteWidth;
    #endif
    #ifdef GC_ARROW
      varying float vSourceDistance;varying vec3 vArrowSurface;
    #endif
    float gcHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float gcLiquidHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
    float gcLiquidNoise(vec3 p){
      vec3 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(mix(gcLiquidHash(i),gcLiquidHash(i+vec3(1,0,0)),f.x),mix(gcLiquidHash(i+vec3(0,1,0)),gcLiquidHash(i+vec3(1,1,0)),f.x),f.y),
        mix(mix(gcLiquidHash(i+vec3(0,0,1)),gcLiquidHash(i+vec3(1,0,1)),f.x),mix(gcLiquidHash(i+vec3(0,1,1)),gcLiquidHash(i+vec3(1,1,1)),f.x),f.y),f.z);
    }
    void main(){
      if(vAlive<.5||vLocal.y<0.0)discard;
      #ifndef GC_ARROW
        if(min(vChainClip.x,vChainClip.y)<0.0)discard;
      #endif
      vec2 ringUv=vRingUv;vec3 surfaceNormal=vNormal;float spriteHalo=1.0;
      #ifdef GC_SPRITE
        vec2 ellipse=vSpritePlane/vec2(.095,.17);
        float ellipseRadius=length(ellipse);
        vec2 radial=ellipse/max(ellipseRadius,.00001);
        float tubeDistance=(ellipseRadius-1.0)/max(length(radial/vec2(.095,.17)),.00001);
        float tube=clamp(tubeDistance/.031,-1.0,1.0);
        #ifdef GC_HALO
          if(abs(tubeDistance)<.031||abs(tubeDistance)>.054)discard;
          spriteHalo=1.0-smoothstep(.031,.054,abs(tubeDistance));
        #else
          if(abs(tubeDistance)>.031)discard;
        #endif
        ringUv=vec2(fract(atan(ellipse.y,ellipse.x)/6.283185),acos(tube)/6.283185);
        vec2 radialNormal=normalize(radial/vec2(.095*vSpriteWidth,.17));
        vec2 lateral=vec2(vSpriteHeading.y,-vSpriteHeading.x);
        surfaceNormal=vec3((lateral*radialNormal.x+vSpriteHeading*radialNormal.y)*tube,sqrt(max(0.0,1.0-tube*tube)));
      #endif
      #ifdef GC_ARROW
        if(vSourceDistance<0.0)discard;
      #endif
      float grain=gcHash(floor(ringUv*vec2(24.0,6.0))+vSeed*83.0);
      float threshold=vRoute*.78+grain*.22;
      if(vDissolve>threshold)discard;
      float edge=step(.001,vDissolve)*(1.0-smoothstep(0.0,.045,threshold-vDissolve));
      #ifdef GC_HALO
        gl_FragColor=vec4(uColor*1.10,(.035+edge*.18)*uDetail*spriteHalo);
      #else
        vec3 n=normalize(surfaceNormal),viewDirection=isOrthographic?vec3(0,0,1):normalize(vViewPosition),light=normalize(vec3(-.35,.8,.65));
        float diffuse=clamp(dot(n,light)*.65+.35,0.0,1.0);
        float shine=pow(max(0.0,dot(n,normalize(light+viewDirection))),38.0);
          // Embed the ring UVs on a torus so both seams stay continuous. Advect
          // a warped noise field; its contours form irregular liquid caustics.
          vec3 gold=mix(uColor*vec3(.075,.065,.025),uColor*vec3(.32,.28,.12),smoothstep(.13,.82,diffuse));
          gold+=uColor*shine*.22;
          #ifdef GC_ARROW
            // Model-space sampling stays continuous across the arrow facets and cap.
            vec3 liquid=vArrowSurface*13.5*.65*uTextureDensity;
          #else
          vec2 angle=ringUv*6.283185;
          float radius=2.2+.45*cos(angle.y);
          vec3 liquid=vec3(cos(angle.x)*radius,sin(angle.x)*radius,.45*sin(angle.y))*.65*uTextureDensity;
          #endif
          liquid+=vec3(-vAge*.58*uTextureDensity,vSeed*3.7,vAge*.26*uTextureDensity);
          vec3 warp=vec3(gcLiquidNoise(liquid*.73+vec3(0,0,vAge*.16)),
            gcLiquidNoise(liquid*.73+vec3(13.7,5.2,-vAge*.19)),gcLiquidNoise(liquid*.73+vec3(2.4,19.1,8.3)));
          float field=gcLiquidNoise(liquid+warp*2.1)*.88+gcLiquidNoise(liquid*2.07+warp)*.12;
          float stream=pow(.5+.5*sin(field*36.0),5.0);
          float filament=pow(.5+.5*sin(field*72.0+warp.x*2.0),12.0);
          float water=(stream*1.38+filament*.34)*(.6+.4*diffuse)*min(uDetail,1.4);
          gold+=uColor*vec3(.90,.80,.40)*water;
        float impact=exp(-max(0.0,vAge-.35)*18.0)*step(.35,vAge);
        gold+=uColor*impact*.08;
        gold+=mix(uColor,vec3(1.0,.97,.85),.4)*edge*.85*min(uDetail,1.3);
        gl_FragColor=vec4(gold,1.0);
      #endif
      ${D}
    }`,we=h(K,xe,{},!1);we.transparent=!1,we.depthWrite=!0,we.side=e.FrontSide,we.userData.ownLifecycle=!0;let ue=S(he,we,1);ue.name="golden-chain-body";let te=h(K,xe,{},!0,{GC_HALO:1});te.side=e.BackSide,te.userData.ownLifecycle=!0;let P=S(he,te,2);P.name="golden-chain-halo";let z=h(K,xe,{},!1,{GC_SPRITE:1});z.transparent=!1,z.depthWrite=!0,z.side=e.FrontSide,z.userData.ownLifecycle=!0;let b=h(K,xe,{},!0,{GC_SPRITE:1,GC_HALO:1});b.side=e.FrontSide,b.userData.ownLifecycle=!0;let V=me(new e.PlaneGeometry(2,2),T),W=`attribute vec3 aStart,aEnd;attribute vec2 aTime;uniform float uTime;
    varying vec2 vRipple;varying float vAge,vFade,vSeed;
    void main(){
      float age=uTime-aTime.x,localAge=age;
      vFade=smoothstep(0.0,.085,localAge)*(1.0-smoothstep(1.10,1.55,age));
      float open=1.0-pow(1.0-clamp(localAge/.16,0.0,1.0),3.0);
      float radius=.82*(.45+.55*open);
      vec3 forward=normalize(aEnd-aStart),right=normalize(cross(forward,vec3(0,1,0))),side=normalize(cross(right,forward));
      vec3 across=right,up=side,center=aStart;
      float extent=1.0;
      #ifdef GC_RIPPLE_GLOW
        extent=1.9;
        // Move the halo just toward the viewer instead of relying on a
        // coplanar depth bias, which varied at a few MSAA edge samples.
        vec3 planeNormal=normalize(cross(across,up));
        vec3 viewNormal=mat3(modelViewMatrix)*planeNormal;
        vec3 viewCenter=(modelViewMatrix*vec4(center*uSize,1.0)).xyz;
        center+=planeNormal*.004*sign(dot(viewNormal,-viewCenter));
      #endif
      #ifdef GC_RIPPLE_FEATHER
        extent=1.2;
      #endif
      // Keep the established opening; retirement fades without collapsing the water disc.
      radius*=mix(.48,1.0,sqrt(smoothstep(0.0,.085,localAge)));
      vec3 p=center+(across*position.x+up*position.y)*radius*extent;
      vRipple=position.xy*extent;vAge=localAge;vSeed=aTime.y;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
    }`,N=`
    float grHash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
    float grNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(grHash(i),grHash(i+vec2(1,0)),f.x),mix(grHash(i+vec2(0,1)),grHash(i+vec2(1,1)),f.x),f.y);}
  `,G=`uniform vec3 uColor;${N}
    varying vec2 vRipple;varying float vAge,vFade,vSeed;
    void main(){
      if(vFade<=0.0)discard;
      vec2 q=vRipple,drift=vec2(vAge*.23,-vAge*.17)+vSeed*17.0;
      float r=length(q),flow=grNoise(q*7.0+drift),fine=grNoise(q*23.0-drift*.8);
      float warped=r+(flow-.5)*.045+(fine-.5)*.012;
      float phase=warped*52.0-vAge*8.5+sin(atan(q.y,q.x)*2.0+r*13.0-vAge*1.7)*.3;
      float crest=pow(.5+.5*cos(phase),5.5);
      float softCrest=pow(.5+.5*cos(phase),1.6);
      float threads=pow(.5+.5*cos(warped*91.0-vAge*6.4+flow*3.0),14.0);
      float broken=smoothstep(.18,.80,grNoise(q*vec2(11.0,16.0)+drift*.45));
      float edge=.64+(flow-.5)*.025;
      float alpha=1.0;
      #ifdef GC_RIPPLE_FEATHER
        // During retirement this existing transparent layer also carries the core.
        if((vAge<=1.10&&r<edge-.005)||r>1.16)discard;
        alpha=(1.0-smoothstep(edge,1.16,r))*(vAge>1.10?vFade:1.0);
      #else
        if(r>edge||vAge>1.10)discard;
      #endif
      vec2 hot=(q+vec2(.075,-.02))*vec2(1.7,1.0);
      float core=exp(-dot(hot,hot)*26.0);
      float reflection=exp(-pow((q.x+.10)*8.0,2.0)-pow(q.y*2.4,2.0))*.35;
      vec3 trough=uColor*vec3(.40,.43,.48)*(.75+flow*.5);
      vec3 waveColor=mix(uColor,vec3(1.0,.94,.73),.72);
      float waves=(crest*1.02+softCrest*.22+threads*.14*min(uDetail,1.4))*(.18+broken*.82);
      vec3 gold=trough+waveColor*waves;
      gold+=vec3(1.0,.96,.79)*(core*4.0+reflection*1.4);
      // The core stays opaque while held, then joins the feather layer for a smooth fade.
      gl_FragColor=vec4(gold*(.8+.2*vFade),alpha);${D}
    }`,Z=h(G,W,{},!1);Z.transparent=!1,Z.depthWrite=!0,Z.userData.ownLifecycle=!0;let I=h(`uniform vec3 uColor;${N}
    varying vec2 vRipple;varying float vAge,vFade,vSeed;
    void main(){
      float r=length(vRipple);if(vFade<=0.0||r>=1.9)discard;
      float mist=grNoise(vRipple*4.2+vec2(vAge*.17,-vAge*.13)+vSeed*11.0);
      float haze=.7+.3*mist;
      float bloom=exp(-r*r*1.05)*.54+exp(-r*r*5.0)*.18;
      float bloomSpread=.22+.78*smoothstep(.28,1.10,r);
      float alpha=bloom*haze*bloomSpread*(1.0-smoothstep(1.35,1.9,r))*vFade*(.8+.2*min(uDetail,1.5));
      if(alpha<.002)discard;
      vec3 color=mix(uColor,vec3(1.0,.88,.55),.25)*1.8;
      gl_FragColor=vec4(color,alpha);${D}
    }`,W,{},!0,{GC_RIPPLE_GLOW:1});I.userData.ownLifecycle=!0;let ae=[];function se(){let ee=[],j=[],le=6531985,pe=()=>(le=Math.imul(le,1664525)+1013904223>>>0,le/4294967296);function fe(i,k,B,H,g){ae.push({a:i,b:k,r0:H,r1:g});let $=k[0]-i[0],ye=k[1]-i[1],f=Math.hypot($,ye),p=-ye/f,M=$/f,t=[[i[0]+p*B,i[1]+M*B,-1,H],[i[0]-p*B,i[1]-M*B,1,H],[k[0]+p*B*.55,k[1]+M*B*.55,-1,g],[k[0]-p*B*.55,k[1]-M*B*.55,1,g]];for(let o of[0,2,1,1,2,3])ee.push(t[o][0],.012,t[o][1]),j.push(t[o][2],t[o][3])}for(let i=0;i<8;i++){let k=i*Math.PI/4+(pe()-.5)*.34,B=.78+pe()*.22,H=[0,0];for(let g=1;g<=6;g++){let $=g/6*B,ye=k+(pe()-.5)*.35,f=[Math.cos(ye)*$,Math.sin(ye)*$];if(fe(H,f,.034*(1-g/8),(g-1)/6,g/6),g===2||g===4){let p=ye+(pe()>.5?1:-1)*(.45+pe()*.5),M=.12+pe()*.13;fe(f,[f[0]+Math.cos(p)*M,f[1]+Math.sin(p)*M],.012,g/6,Math.min(1,g/6+.22))}H=f}}let Se=new e.BufferGeometry;return Se.setAttribute("position",new e.Float32BufferAttribute(ee,3)),Se.setAttribute("uv",new e.Float32BufferAttribute(j,2)),Se}let Q=me(se(),T),De=`
    vec2 gcCrackPoint(vec2 q,float seed){
      float radius=length(q),angle=seed*6.283185;
      q*=.88+.12*sin((radius>0.0?atan(q.y,q.x):0.0)*3.0+seed*37.0+radius*4.0);
      return mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;
    }
  `,Ie=h(`uniform vec3 uColor;varying vec2 vCrack;varying float vAge;
    void main(){
      float reveal=smoothstep(vCrack.y*.15,vCrack.y*.15+.03,vAge-.35);
      float fade=1.0-smoothstep(3.05,3.35,vAge); // Three seconds from contact, including the final 0.3s fade.
      float edge=1.0-smoothstep(.72,1.0,abs(vCrack.x));
      float alpha=reveal*fade*edge;if(alpha<.004)discard;
      // A yellow-gold luminous core, not a brown surface multiplied into white.
      float core=1.0-smoothstep(.08,.72,abs(vCrack.x));
      vec3 color=mix(uColor*vec3(1.0,.72,.12),mix(uColor,vec3(1.0,.92,.44),.35)*1.5,core);
      gl_FragColor=vec4(color,alpha);${D}
    }`,`${De}attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;varying vec2 vCrack;varying float vAge;
    void main(){
      vec2 q=gcCrackPoint(position.xz,aTime.y);
      vec3 p=aEnd+vec3(q.x,position.y,q.y);vCrack=uv;vAge=uTime-aTime.x;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
    }`,{},!1);Ie.userData.ownLifecycle=!0;let qe=S(Q,Ie,0);qe.name="golden-chain-ground-cracks";let je=`${X}
    attribute vec4 seed;attribute float aArrow;attribute vec3 aStart,aEnd;attribute vec2 aTime;
    uniform float uTime;varying vec2 vUv;varying float vFade,vHeat,vGround;
    void main(){
      vec3 delta=aEnd-aStart;float span=length(delta);
      vec3 axis=delta/span,right=normalize(cross(axis,vec3(0,1,0))),side=normalize(cross(right,axis));
      float settledTip=gcTipDistance(1.10,span),tail=settledTip-.64;
      float distance=mix(tail*(.02+seed.y*.96),settledTip-.64+seed.y*.30,aArrow);
      float route=clamp(distance/span,0.0,1.0);
      float age=uTime-aTime.x-1.10-(route*.78+seed.z*.22)*.75;
      float angle=seed.w*6.28318;vec3 radial=right*cos(angle)+side*sin(angle);
      vec3 velocity=radial*(.7+seed.z*.7)+vec3(0,.45+seed.w*.5,0);
      float drift=max(age,0.0);
      vec3 p=aStart+axis*distance+radial*mix(.105,.22*(1.0-seed.y*.47),aArrow)+velocity*drift;
      p.y-=1.4*drift*drift;vGround=p.y;
      float scale=(.085+seed.w*.065)*(1.0-smoothstep(.12,.35,age));
      vFade=step(0.0,age)*(1.0-smoothstep(.08,.35,age));vHeat=1.0-clamp(age/.35,0.0,1.0);
      vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
      float spin=seed.x*6.28318+drift*(seed.z-.5)*15.0;
      vec2 direction=vec2(cos(spin),sin(spin));
      float parentScale=length(modelViewMatrix[0].xyz);
      vec2 offset=(direction*position.x*1.5+vec2(-direction.y,direction.x)*position.y*.58)*scale;
      // Clip the actual billboard surface against local ground, including host rotation.
      vec3 localOffset=vec3(dot(normalMatrix[0],vec3(offset,0)),dot(normalMatrix[1],vec3(offset,0)),dot(normalMatrix[2],vec3(offset,0)))*parentScale;
      vGround+=localOffset.y;
      view.xy+=offset*uSize*parentScale;vUv=uv;gl_Position=projectionMatrix*view;
    }`,Qe=`uniform vec3 uColor;varying vec2 vUv;varying float vFade,vHeat,vGround;
    void main(){
      if(vGround<0.0)discard;
      vec2 q=vUv*2.0-1.0;
      float edge=max(max(-q.y-.55,q.x*.92+q.y*.5-.30),-q.x*.75+q.y*.55-.34);
      float chip=1.0-smoothstep(-.045,.025,edge);
      float halo=exp(-pow(max(edge,0.0)*9.0,2.0))*.27*(1.0-smoothstep(.45,1.0,length(q)));
      float alpha=(chip*.85+halo)*vFade*min(1.0,uDetail);if(alpha<.004)discard;
      vec3 gold=uColor*(.85+vUv.y*.7)+vec3(.45,.34,.10)*exp(-abs(edge)*60.0)*vHeat;
      gl_FragColor=vec4(gold,alpha);${D}}`,Ke=h(Qe,je,{},!0);Ke.userData.ownLifecycle=!0;let Ve=F(new e.PlaneGeometry(1,1),u,.5,Ke,4);Ve.name="golden-chain-dissolve-motes";let re=S(V,Z,2);re.name="golden-chain-endpoint-ripples";let Fe=S(V,I,3);Fe.name="golden-chain-endpoint-bloom";let O=new e.ConeGeometry(.22,.64,4,1),ze=O.toNonIndexed();O.dispose(),ze.computeVertexNormals();let Be=me(ze,T),R=h(K,`${X}
    attribute vec3 aStart,aEnd;attribute vec2 aTime;uniform float uTime;
    varying vec3 vNormal,vViewPosition,vLocal,vArrowSurface;varying vec2 vRingUv;
    varying float vAge,vRoute,vDissolve,vAlive,vSeed,vSourceDistance;
    void main(){
      float age=uTime-aTime.x;
      vec3 delta=aEnd-aStart;float span=length(delta);vec3 forward=delta/span;
      vec3 right=normalize(cross(forward,vec3(0,1,0))),side=normalize(cross(right,forward));
      vec3 local=aStart+forward*(gcTipDistance(age,span)-.32+position.y)+right*position.x+side*position.z;
      vLocal=local;vNormal=normalize(normalMatrix*(forward*normal.y+right*normal.x+side*normal.z));
      vec4 view=modelViewMatrix*vec4(local*uSize,1.0);vViewPosition=-view.xyz;
      vArrowSurface=position;vRingUv=uv;vAge=age;vRoute=clamp(dot(local-aStart,forward)/span,0.0,1.0);vDissolve=clamp((age-1.10)/.75,0.0,1.0);vSeed=aTime.y;
      vSourceDistance=gcTipDistance(age,span)-.32+position.y;
      vAlive=step(0.0,age)*(1.0-step(1.85,age));
      gl_Position=projectionMatrix*view;
    }`,{},!1,{GC_ARROW:1});R.transparent=!1,R.depthWrite=!0,R.side=e.FrontSide,R.userData.ownLifecycle=!0;let Le=S(Be,R,1);Le.name="golden-chain-arrowheads";let Ge=h(G,W,{},!1,{GC_RIPPLE_FEATHER:1});Ge.userData.ownLifecycle=!0;let ie=S(V,Ge,2);ie.name="golden-chain-endpoint-feather";let Pe=h(Qe,`${De}
    attribute vec4 seed;attribute vec3 aEnd,aCrackA,aCrackB;attribute vec2 aTime;uniform float uTime;
    varying vec2 vUv;varying float vFade,vHeat,vGround;
    void main(){
      float along=.15+seed.x*.70;
      vec2 q=mix(gcCrackPoint(aCrackA.xy,aTime.y),gcCrackPoint(aCrackB.xy,aTime.y),along);
      float reveal=mix(aCrackA.z,aCrackB.z,along)*.15+.03;
      float contactAge=uTime-aTime.x-.35;
      float delay=reveal+seed.z*.42,elapsed=contactAge-delay;
      // Reuse each slot only after its 1.95s life; freeze the final birth before 3s.
      // Its existing chip can then finish naturally after the ground has faded.
      float cycle=min(floor(max(elapsed,0.0)/1.95),floor((3.0-delay-.0001)/1.95));
      float age=elapsed-cycle*1.95,drift=max(age,0.0);
      float angle=seed.w*6.283185;
      // A second 50% reduction gives one quarter of the original translational velocity.
      vec3 p=aEnd+vec3(q.x,.012,q.y)+vec3(cos(angle)*.14,(.48+seed.y*.38)*2.0,sin(angle)*.14)*drift*.25;
      p.y+=.13*drift*drift*2.0*.25;
      // Keep the established entrance, then hold size and light through 1.6s.
      // Only opacity retires over the final 0.35s; movement and spin stay independent.
      vFade=step(0.0,elapsed)*smoothstep(0.0,.105,age)*(1.0-smoothstep(1.6,1.95,age));
      vHeat=1.0;
      float scale=.035+seed.y*.045,spin=angle+drift*(seed.x-.5)*5.0;
      vec2 direction=vec2(cos(spin),sin(spin));
      vec2 offset=(direction*position.x*1.5+vec2(-direction.y,direction.x)*position.y*.58)*scale;
      float parentScale=length(modelViewMatrix[0].xyz);
      vec3 localOffset=vec3(dot(normalMatrix[0],vec3(offset,0)),dot(normalMatrix[1],vec3(offset,0)),dot(normalMatrix[2],vec3(offset,0)))*parentScale;
      vGround=p.y+localOffset.y;vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
      view.xy+=offset*uSize*parentScale;vUv=uv;gl_Position=projectionMatrix*view;
    }`,{},!0);Pe.userData.ownLifecycle=!0;let Ye=Math.round(u*.3)*8,$e=F(new e.PlaneGeometry(1,1),Ye,.3,Pe,4);$e.geometry.userData.goldenChainCrackChips=!0,$e.name="golden-chain-crack-chips";for(let ee of["aCrackA","aCrackB"])$e.geometry.setAttribute(ee,new e.InstancedBufferAttribute(new Float32Array(Ye*3),3));for(let ee=0;ee<Ye;ee++){let j=ae[Math.min(ae.length-1,Math.floor($e.geometry.attributes.seed.getY(ee)*ae.length))];$e.geometry.attributes.aCrackA.setXYZ(ee,j.a[0],j.a[1],j.r0),$e.geometry.attributes.aCrackB.setXYZ(ee,j.b[0],j.b[1],j.r1)}let Ze=[],at=[],Ce=[];for(let ee of ae)for(let j of[[-1,-1],[1,-1],[-1,1],[-1,1],[1,-1],[1,1]])Ze.push(j[0],j[1],0),at.push(ee.a[0],ee.a[1],ee.r0),Ce.push(ee.b[0],ee.b[1],ee.r1);let L=new e.BufferGeometry;L.setAttribute("position",new e.Float32BufferAttribute(Ze,3)),L.setAttribute("aCrackA",new e.Float32BufferAttribute(at,3)),L.setAttribute("aCrackB",new e.Float32BufferAttribute(Ce,3));let Y=me(L,T),oe=h(`uniform float uCrackBloom,uCrackBloomSpread;uniform vec3 uColor;varying vec2 vGlow;varying vec2 vReveal;
    varying float vAge,vLength;
    void main(){
      float along=clamp((vGlow.x+vLength*.5)/max(vLength,.0001),0.0,1.0);
      float progress=mix(vReveal.x,vReveal.y,along);
      float reveal=smoothstep(progress*.15,progress*.15+.03,vAge-.35);
      float fade=1.0-smoothstep(3.05,3.35,vAge); // Three seconds from contact, including the final 0.3s fade.
      float distance=length(vec2(max(abs(vGlow.x)-vLength*.5,0.0),vGlow.y))/uCrackBloomSpread;
      // Both lobes fade to zero before the geometry edge; no rectangular rim.
      float glow=(exp(-distance*distance/ .0036)*.46+exp(-distance*distance/ .0144)*.24);
      float alpha=glow*(1.0-smoothstep(.13,.20,distance))*reveal*fade*uCrackBloom;
      if(alpha<.001)discard;
      gl_FragColor=vec4(uColor*vec3(2.3,1.8,.65),alpha);${D}
    }`,`${De}
    attribute vec3 aEnd,aCrackA,aCrackB;attribute vec2 aTime;uniform float uTime,uCrackBloomSpread;
    varying vec2 vGlow,vReveal;varying float vAge,vLength;
    void main(){
      vec2 a=gcCrackPoint(aCrackA.xy,aTime.y),b=gcCrackPoint(aCrackB.xy,aTime.y),delta=b-a;
      float lengthAB=length(delta);vec2 direction=delta/max(lengthAB,.0001),across=vec2(-direction.y,direction.x);
      float reach=.20*uCrackBloomSpread;
      vGlow=position.xy*vec2(lengthAB*.5+reach,reach);vLength=lengthAB;vReveal=vec2(aCrackA.z,aCrackB.z);vAge=uTime-aTime.x;
      vec2 q=(a+b)*.5+direction*vGlow.x+across*vGlow.y;
      vec3 p=aEnd+vec3(q.x,.014,q.y);gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
    }`,{},!0);oe.userData.ownLifecycle=!0;let Ae=S(Y,oe,-1);Ae.name="golden-chain-crack-bloom",Ve.geometry.setAttribute("aArrow",new e.InstancedBufferAttribute(new Float32Array(u),1));let Ne=h(Qe.replace("gl_FragColor=vec4(gold,alpha);","float facet=smoothstep(-.025,.025,q.x+q.y*.32); gold=uColor*mix(.38,1.55,facet)+uColor*.35*vHeat*exp(-abs(edge)*40.0); gl_FragColor=vec4(gold,alpha);"),`
    attribute vec4 seed;attribute vec3 aEnd;attribute vec2 aTime;
    uniform float uTime;varying vec2 vUv;varying float vFade,vHeat,vGround;
    void main(){
      float age=uTime-aTime.x-.35-seed.w*.025,t=max(age,0.0);
      float angle=seed.x*6.283185,apex=mix(.30,.50,seed.y),gravity=12.0;
      float vy=sqrt(2.0*gravity*apex),land=(vy+sqrt(vy*vy+2.0*gravity*.025))/gravity;
      float radius=mix(.60,1.30,seed.z),progress=(1.0-exp(-3.0*t))/(1.0-exp(-3.0*land));
      vec3 p=aEnd+vec3(cos(angle)*radius*progress,.025+vy*t-.5*gravity*t*t,sin(angle)*radius*progress);
      vFade=step(0.0,age)*(1.0-smoothstep(land-.07,land,age))*(1.0-step(.65,age));
      vHeat=1.0-clamp(t/.30,0.0,1.0);vUv=uv;
      float spin=angle+t*mix(8.0,17.0,seed.z),flip=mix(.4,1.0,abs(cos(t*11.0+angle)));
      // The procedural shard occupies about 0.58 of the quad along its long axis.
      float scale=mix(.04,.08,seed.y)/.58;
      vec2 direction=vec2(cos(spin),sin(spin));
      vec2 offset=(direction*position.y+vec2(-direction.y,direction.x)*position.x*.72*flip)*scale;
      float parentScale=length(modelViewMatrix[0].xyz);
      vec3 localOffset=vec3(dot(normalMatrix[0],vec3(offset,0)),dot(normalMatrix[1],vec3(offset,0)),dot(normalMatrix[2],vec3(offset,0)))*parentScale;
      vGround=p.y+localOffset.y;vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
      view.xy+=offset*uSize*parentScale;gl_Position=projectionMatrix*view;
    }`,{},!1);Ne.userData.ownLifecycle=!0;let Ue=F(new e.PlaneGeometry(1,1),T*24,0,Ne,4);Ue.name="golden-chain-impact-chips",Ue.geometry.userData.goldenChainImpactChips=!0;let be=[Ve.geometry,$e.geometry,Ue.geometry];for(let ee of be){let j=ee.attributes.seed.count;ee.setAttribute("aStart",new e.InstancedBufferAttribute(new Float32Array(j*3),3)),ee.setAttribute("aEnd",new e.InstancedBufferAttribute(new Float32Array(j*3),3)),ee.setAttribute("aTime",new e.InstancedBufferAttribute(new Float32Array(j*2),2))}function Re(ee,j,le){ee.attributes.aStart.setXYZ(j,le.start[0],le.start[1],le.start[2]),ee.attributes.aEnd.setXYZ(j,le.end[0],le.end[1],le.end[2]),ee.attributes.aTime.setXY(j,le.birth,le.seed)}function _e(ee){ee.attributes.aStart.needsUpdate=!0,ee.attributes.aEnd.needsUpdate=!0,ee.attributes.aTime.needsUpdate=!0}let C=-1,ce=-1;function ne(){let ee=Math.max(1,Math.min(tt.maxQuantity,Math.round(v.uQuantity.value))),j=v.uSpread.value;if(ee!==C||j!==ce){C=ee,ce=j;let le=0,pe=0;for(let fe=0;fe<tt.waves;fe++)for(let Se=0;Se<ee;Se++,le++){let i=bt(A,fe,Se,ee,j,c[le]);Re(Q,le,i),Re(Y,le,i),Re(Be,le,i),Re(V,le,i);for(let k=0;k<i.count;k++,pe++)Re(he,pe,i),he.attributes.aLink.setXYZW(pe,k,i.count,i.pitch,i.seed+k*.173)}for(let fe=le;fe<c.length;fe++)c[fe].active=!1;he.instanceCount=pe,Q.instanceCount=Y.instanceCount=le,_e(Y),Be.instanceCount=le,_e(Be),V.instanceCount=le,_e(V),_e(he),he.attributes.aLink.needsUpdate=!0,_e(Q);for(let fe of["aStart","aEnd","aTime","aLink"])J.attributes[fe].array.set(he.attributes[fe].array),J.attributes[fe].needsUpdate=!0;J.instanceCount=pe;for(let fe of be){for(let Se=0;Se<fe.attributes.seed.count;Se++)Re(fe,Se,c[Se%le]),fe===Ve.geometry&&fe.attributes.aArrow.setX(Se,Math.floor(Se/le)%4===0?1:0);fe===Ve.geometry&&(fe.attributes.aArrow.needsUpdate=!0),_e(fe)}}}let Te;function ve(){ne();let ee=v.uSpriteChains.value===1;ee!==Te&&(Te=ee,ue.geometry=P.geometry=ee?J:he,ue.material=ee?z:we,P.material=ee?b:te);let j=v.uTime.value;ue.visible=P.visible=j>0&&j<4.45,re.visible=Fe.visible=ie.visible=j>0&&j<4.15,Le.visible=j>0&&j<4.45,qe.visible=Ae.visible=j>=.35&&j<(tt.waves-1)*tt.waveGap+tt.stagger+tt.flight+tt.groundDuration,$e.visible=j>=.35&&j<(tt.waves-1)*tt.waveGap+tt.stagger+tt.flight+.6+2*tt.risingLifetime,Ue.visible=j>=.35&&j<3.625,Ve.visible=j>=1.1&&j<4.8}return m.push(ve),ve(),!0}let Me=Object.freeze({duration:6.5,defaultQuantity:64,maxQuantity:128,radius:3,height:6.5,rainStart:1.17,flight:.085,landingSparkLife:.29,hold:2.5,dissolve:.7,detonateAt:5.125,sigilRelease:.52,burstLife:.85,shardLife:.975,spreadWindow:1.43,groundHold:3,groundFade:.4,arrowLength:1.24,arrowHeadLength:.34*(2/3),penetration:.055}),We=e=>{let r=String(e);return r.includes(".")?r:r+".0"};function St(e){let r=new Float64Array(Me.maxQuantity*4),u=e>>>0;for(let v=0;v<r.length;v++)u=Math.imul(u,1664525)+1013904223>>>0,r[v]=u/4294967296;return r}function At(e,r,u,v,U){let m=r*4,S=e[m],F=e[m+2],h=e[m+3],D=r*2.399963229728653+(S-.5)*.5,T=u>1?Math.sqrt((r+.5)/u):0,d=Me.radius*T*v,A=Me.spreadWindow*r/Math.max(1,u-1),c=(F-.5)*.12,E=h*Math.PI*2;return U.slot=r,U.birth=Me.rainStart+A,U.end[0]=Math.cos(D)*d,U.end[1]=0,U.end[2]=Math.sin(D)*d,U.start[0]=U.end[0]+Math.cos(E)*c*Me.height,U.start[1]=Me.height+(F-.5)*.5,U.start[2]=U.end[2]+Math.sin(E)*c*Me.height,U.length=Math.hypot(U.start[0]-U.end[0],U.start[1]-U.end[1],U.start[2]-U.end[2]),U.seed=S,U.active=!0,U}function $t(e,r=Me.defaultQuantity,u=1){r=Math.max(1,Math.min(Me.maxQuantity,Math.round(Number.isFinite(r)?r:Me.defaultQuantity))),u=Math.max(.5,Math.min(2,Number.isFinite(u)?u:1));let v=St(e),U=[];for(let m=0;m<r;m++)U.push(At(v,m,r,u,{start:[0,0,0],end:[0,0,0]}));return U}function Et({THREE:e,spec:r,cap:u,uniforms:v,geometries:U,animated:m,mesh:S,instanced:F,shader:h,output:D}){if(r.id!=="arcane-arrow-rain")return!1;let T={uInlay:{value:new e.Color}},d=globalThis.matchMedia?.("(prefers-reduced-motion: reduce)"),A=Me.maxQuantity,c=St(r.seed),E=$t(r.seed,A,1),me=`
    float arPenetration(float age){float t=clamp((age-${We(Me.flight)})/0.08,0.0,1.0);return ${We(Me.penetration)}*(1.0-pow(1.0-t,3.0));}
    float arTipDistance(float age,float span){return pow(clamp(age/${We(Me.flight)},0.0,1.0),1.6)*span+arPenetration(age);}
  `;function he(f,p){let M=new e.InstancedBufferGeometry;f.index&&M.setIndex(f.index.clone());for(let[t,o]of Object.entries(f.attributes))M.setAttribute(t,o.clone());return f.dispose(),M.setAttribute("aStart",new e.InstancedBufferAttribute(new Float32Array(p*3),3)),M.setAttribute("aEnd",new e.InstancedBufferAttribute(new Float32Array(p*3),3)),M.setAttribute("aTime",new e.InstancedBufferAttribute(new Float32Array(p*2),2)),M.instanceCount=0,M}function J(){let f=[],p=new e.ConeGeometry(.135,.62,4,1);p.rotateX(Math.PI).translate(0,-.05,0),f.push([p,1]),f.push([new e.ConeGeometry(.135,.22,4,1).translate(0,.37,0),1]),f.push([new e.CylinderGeometry(.032,.046,1.66,6,1).translate(0,1.08,0),0]),f.push([new e.CylinderGeometry(.072,.072,.08,6,1).translate(0,.44,0),2]);for(let y=0;y<3;y++){let w=new e.BoxGeometry(.018,.52,.16),q=w.attributes.position;for(let de=0;de<q.count;de++)q.getZ(de)>0&&q.setY(de,q.getY(de)+.18);w.computeVertexNormals(),w.translate(0,1.62,.09).rotateY(y*Math.PI*2/3),f.push([w,2])}let M=[],t=[],o=[],x=[],a=-.36,s=Me.arrowLength/2.42;for(let[y,w]of f){let q=o.length,{position:de,normal:ge}=y.attributes;for(let ke=0;ke<de.count;ke++)M.push(de.getX(ke)*s,(de.getY(ke)-a)*s-Me.arrowHeadLength,de.getZ(ke)*s),t.push(ge.getX(ke),ge.getY(ke),ge.getZ(ke)),o.push(w);for(let ke of y.index.array)x.push(q+ke);y.dispose()}let n=new e.BufferGeometry;return n.setIndex(x),n.setAttribute("position",new e.Float32BufferAttribute(M,3)),n.setAttribute("normal",new e.Float32BufferAttribute(t,3)),n.setAttribute("aPartId",new e.Float32BufferAttribute(o,1)),n}let X=he(J(),A),xe=`${me}
    attribute vec3 aStart,aEnd;attribute vec2 aTime;attribute float aPartId;uniform float uTime;
    varying vec3 vNormal,vViewPosition,vLocal;varying float vAge,vAlive,vSeed,vHeat,vPart;
    void main(){
      float age=uTime-aTime.x;
      vec3 delta=aEnd-aStart;float span=length(delta);vec3 forward=delta/span;
      vec3 right=normalize(cross(forward,vec3(0.0,1.0,0.0)));
      if(length(right)<0.001)right=vec3(1.0,0.0,0.0);
      vec3 side=normalize(cross(right,forward));
      float tip=arTipDistance(age,span);
      // arTipDistance already adds the shallow penetration to the travel, so the
      // contact offset only cancels the tip vertex's own -Y extent (no double pen).
      float contactOffset=-${We(Me.arrowHeadLength)}*forward.y;
      // The model's -Y tip sits at the traveling tip; body extends backward.
      vec3 local=aStart+forward*tip+right*position.x+forward*(-position.y)+side*position.z+vec3(0.0,contactOffset,0.0);
      vLocal=local;vPart=aPartId;
      vNormal=normalize(normalMatrix*(right*normal.x+forward*(-normal.y)+side*normal.z));
      vec4 view=modelViewMatrix*vec4(local*uSize,1.0);vViewPosition=-view.xyz;
      vAge=age;vSeed=aTime.y;
      vHeat=1.0-clamp(age/${We(Me.flight)},0.0,1.0);
      vAlive=step(0.0,age);
      gl_Position=projectionMatrix*view;
    }`,K=h(`
    uniform vec3 uColor,uInlay;
    varying vec3 vNormal,vViewPosition,vLocal;varying float vAge,vAlive,vSeed,vHeat,vPart;
    void main(){
      if(vAlive<0.5||vLocal.y<0.0)discard;
      vec3 n=normalize(vNormal);
      vec3 viewDirection=isOrthographic?vec3(0.0,0.0,1.0):normalize(vViewPosition);
      vec3 light=normalize(vec3(-0.35,0.8,0.65));
      float diffuse=clamp(dot(n,light)*0.65+0.35,0.0,1.0);
      float shine=pow(max(0.0,dot(n,normalize(light+viewDirection))),38.0);
      // Arcane body: selected tint with a bright core and flowing energy.
      vec3 body=uColor*mix(0.20,0.76,smoothstep(0.13,0.82,diffuse));
      body+=uColor*shine*0.30;
      float flow=0.5+0.5*sin(vLocal.y*26.0-vAge*9.0+vSeed*6.283185);
      body+=uColor*pow(flow,5.0)*0.35*min(uDetail,1.4);
      // Fresnel rim so the slender body reads as glowing energy, not a stick.
      float rim=pow(1.0-abs(dot(n,viewDirection)),2.0);
      body+=uColor*1.2*rim*0.8;
      // Hot tip while falling; cools once embedded.
      float tipHeat=exp(-max(0.0,vLocal.y)*6.0)*vHeat;
      body+=uColor*tipHeat*1.3;
      // Embedded arrows keep a steady arcane glow so the standing shaft and
      // fletching read clearly against the ground for the whole hold.
      float embedded=1.0-vHeat;
      float pulse=0.75+0.25*sin(vAge*3.0+vSeed*6.283185);
      body+=uColor*embedded*0.55*pulse;

      // The shaft carries the arcane tint; the faceted head, collar and
      // fletching use the same pale gold inlay as the casting seal by default.
      float band=smoothstep(.31,.43,diffuse);
      vec3 shaft=body*.72;
      vec3 head=uInlay*(.24+.50*band+.28*rim+.34*shine+.44*vHeat);
      vec3 trim=uInlay*(.42+.30*band+.18*rim+.25*shine);
      body=vPart<.5?shaft:(vPart<1.5?head:trim);
      gl_FragColor=vec4(body/max(.8,max(body.r,max(body.g,body.b))),1.0);
      ${D}
    }`,xe,T,!1);K.transparent=!1,K.depthWrite=!0,K.side=e.DoubleSide,K.userData.ownLifecycle=!0;let we=S(X,K,1);we.name="arcane-arrow-bodies";let ue=he(new e.PlaneGeometry(1,1),A),te=`${me}
    attribute vec3 aStart,aEnd;attribute vec2 aTime;uniform float uTime;
    varying vec2 vUv;varying float vFade;
    void main(){
      float age=uTime-aTime.x;
      vec3 delta=aEnd-aStart;float span=length(delta);vec3 forward=delta/span;
      float tip=arTipDistance(age,span);
      vec3 center=aStart+forward*tip;
      vec4 view=modelViewMatrix*vec4(center*uSize,1.0);
      float scale=0.34*(1.0-smoothstep(${We(Me.flight)},${We(Me.flight)}+0.1,age));
      view.xy+=position.xy*scale*uSize*length(modelViewMatrix[0].xyz);
      vUv=uv;
      vFade=step(0.0,age)*(1.0-smoothstep(${We(Me.flight)},${We(Me.flight)}+0.1,age));
      gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
    }`,P=h(`
    uniform vec3 uInlay;varying vec2 vUv;varying float vFade;
    void main(){
      if(vFade<=0.0)discard;
      vec2 q=vUv*2.0-1.0;float r=length(q);
      float core=exp(-r*r*26.0);
      float halo=exp(-r*r*6.0)*0.5;
      float alpha=(core+halo)*vFade;
      if(alpha<0.004)discard;
      vec3 color=uInlay*(.7+.3*core);
      gl_FragColor=vec4(color*2.0,alpha);
      ${D}
    }`,te,T,!0);P.userData.ownLifecycle=!0;let z=S(ue,P,3);z.name="arcane-arrow-tip-cores";let b=he(new e.PlaneGeometry(2,2),A),V=`
    attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
    varying vec2 vP;varying float vT,vSeed;
    void main(){
      float age=uTime-aTime.x-${We(Me.flight)};
      vT=clamp(age/${We(Me.landingSparkLife)},0.0,1.0);vSeed=aTime.y;
      vP=vec2(position.x,position.y*.66+.48);
      vec4 view=modelViewMatrix*vec4(aEnd*uSize,1.0);
      view.xy+=vP*1.05*uSize*length(modelViewMatrix[0].xyz);
      gl_Position=(age<0.0||vT>=1.0)?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
    }`,W=h(`
    uniform vec3 uColor,uInlay;varying vec2 vP;varying float vT,vSeed;
    void main(){
      float sparks=0.0;
      for(int j=0;j<7;j++){
        float i=float(j),h=fract(sin(i*17.17+vSeed*8.91)*4375.3);
        float a=.25+(i+.55*h)*.395;
        vec2 vel=vec2(cos(a),sin(a))*(.58+.36*h);
        vec2 center=vel*(1.0-pow(1.0-vT,2.2));
        vec2 axis=normalize(vel);
        vec2 d=vP-center;float along=dot(d,axis),across=abs(dot(d,vec2(-axis.y,axis.x)));
        float shape=abs(along)/.145+across/(.012+.014*h);
        sparks=max(sparks,1.0-smoothstep(.68,1.08,shape));
      }
      float alpha=sparks*(1.0-smoothstep(.48,1.0,vT));
      if(alpha<.012)discard;
      gl_FragColor=vec4(mix(uColor,uInlay,.85)*1.65,alpha);
      ${D}
    }`,V,T,!0);W.userData.ownLifecycle=!0;let N=S(b,W,3);N.name="arcane-arrow-contact-sparks";function G(){let f=[],p=[],M=[],t=r.seed>>>0,o=()=>(t=Math.imul(t,1664525)+1013904223>>>0,t/4294967296);function x(s,n,y,w,q){let de=n[0]-s[0],ge=n[1]-s[1],ke=Math.hypot(de,ge)||1,Oe=-ge/ke,Ee=de/ke,Xe=[[s[0]+Oe*y,s[1]+Ee*y,-1,w],[s[0]-Oe*y,s[1]-Ee*y,1,w],[n[0]+Oe*y*.55,n[1]+Ee*y*.55,-1,q],[n[0]-Oe*y*.55,n[1]-Ee*y*.55,1,q]],He=f.length/3;for(let[Je,ra,sa,na]of Xe)f.push(Je,.012,ra),p.push(sa,na);M.push(He,He+2,He+1,He+1,He+2,He+3)}for(let s=0;s<6;s++){let n=s*Math.PI/3+(o()-.5)*.4,y=.7+o()*.3,w=[0,0];for(let q=1;q<=5;q++){let de=q/5*y,ge=n+(o()-.5)*.4,ke=[Math.cos(ge)*de,Math.sin(ge)*de];if(x(w,ke,.03*(1-q/7),(q-1)/5,q/5),q===2||q===4){let Oe=ge+(o()>.5?1:-1)*(.5+o()*.5),Ee=.12+o()*.12;x(ke,[ke[0]+Math.cos(Oe)*Ee,ke[1]+Math.sin(Oe)*Ee],.012,q/5,Math.min(1,q/5+.22))}w=ke}}let a=new e.BufferGeometry;return a.setIndex(M),a.setAttribute("position",new e.Float32BufferAttribute(f,3)),a.setAttribute("uv",new e.Float32BufferAttribute(p,2)),a}let Z=he(G(),A),I=`
    vec2 arCrackPoint(vec2 q,float seed){
      float radius=length(q),angle=seed*6.283185;
      q*=0.88+0.12*sin((radius>0.0?atan(q.y,q.x):0.0)*3.0+seed*37.0+radius*4.0);
      return mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*q;
    }`,ae=`${I}
    attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
    varying vec2 vCrack;varying float vAge;
    void main(){
      vec2 q=arCrackPoint(position.xz,aTime.y);
      vec3 p=aEnd+vec3(q.x,position.y,q.y);
      vCrack=uv;vAge=uTime-aTime.x;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
    }`,se=h(`
    uniform vec3 uColor;varying vec2 vCrack;varying float vAge;
    void main(){
      float reveal=smoothstep(vCrack.y*0.15,vCrack.y*0.15+0.03,vAge-${We(Me.flight)});
      float fade=1.0-smoothstep(${We(Me.flight)}+${We(Me.groundHold)},${We(Me.flight)}+${We(Me.groundHold)}+${We(Me.groundFade)},vAge);
      float edge=1.0-smoothstep(0.72,1.0,abs(vCrack.x));
      float alpha=reveal*fade*edge;
      if(alpha<0.004)discard;
      float core=1.0-smoothstep(0.08,0.72,abs(vCrack.x));
      vec3 color=uColor*mix(.75,1.5,core);
      gl_FragColor=vec4(color,alpha);
      ${D}
    }`,ae,{},!0);se.userData.ownLifecycle=!0;let Q=S(Z,se,0);Q.name="arcane-arrow-ground-cracks";let De=`${I}
    attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
    varying vec2 vGlow;varying float vAge;
    void main(){
      // Reuse the crack quad positions but widen them into a soft band.
      vec2 q=arCrackPoint(position.xz*1.6,aTime.y);
      vec3 p=aEnd+vec3(q.x,0.014,q.y);
      vGlow=uv;vAge=uTime-aTime.x;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
    }`,Ie=h(`
    uniform vec3 uColor;varying vec2 vGlow;varying float vAge;
    void main(){
      float reveal=smoothstep(vGlow.y*0.15,vGlow.y*0.15+0.03,vAge-${We(Me.flight)});
      float fade=1.0-smoothstep(${We(Me.flight)}+${We(Me.groundHold)},${We(Me.flight)}+${We(Me.groundHold)}+${We(Me.groundFade)},vAge);
      float band=exp(-pow(abs(vGlow.x)*2.2,2.0));
      float alpha=band*reveal*fade*0.35*min(uDetail,1.5);
      if(alpha<0.002)discard;
      gl_FragColor=vec4(uColor*1.65,alpha);
      ${D}
    }`,De,{},!0);Ie.userData.ownLifecycle=!0;let qe=S(Z,Ie,-1);qe.name="arcane-arrow-crack-glow";let je=he(new e.PlaneGeometry(1,1),A),Qe=`
    attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
    varying vec2 vUv;varying float vFade;
    void main(){
      float age=uTime-aTime.x-${We(Me.flight)};
      float appear=smoothstep(0.0,0.08,age);
      float fade=1.0-smoothstep(${We(Me.hold)}+${We(Me.dissolve)}+0.6,${We(Me.hold)}+${We(Me.dissolve)}+1.0,age);
      vec3 p=aEnd+vec3(0.0,0.02,0.0);
      vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
      float scale=0.30;
      view.xy+=position.xy*scale*uSize*length(modelViewMatrix[0].xyz);
      vUv=uv;vFade=appear*fade;
      gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
    }`,Ke=h(`
    uniform vec3 uColor;varying vec2 vUv;varying float vFade;
    void main(){
      if(vFade<=0.0)discard;
      vec2 q=vUv*2.0-1.0;float r=length(q);
      float core=exp(-r*r*20.0);
      float halo=exp(-r*r*5.0)*0.4;
      float alpha=(core+halo)*vFade*0.8;
      if(alpha<0.004)discard;
      vec3 color=uColor*(.7+.3*core);
      gl_FragColor=vec4(color*1.3,alpha);
      ${D}
    }`,Qe,{},!0);Ke.userData.ownLifecycle=!0;let Ve=S(je,Ke,0);Ve.name="arcane-arrow-socket-glow";let re=`
    attribute vec4 seed;attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
    varying vec2 vUv;varying float vFade;
    void main(){
      float contact=uTime-aTime.x-${We(Me.flight)};
      float delay=seed.z*0.5;
      float life=1.4;
      float elapsed=contact-delay;
      float cycle=floor(max(elapsed,0.0)/life);
      float age=elapsed-cycle*life;
      float drift=max(age,0.0);
      float angle=seed.w*6.283185;
      vec3 p=aEnd+vec3(cos(angle)*0.12,0.05+drift*(0.5+seed.y*0.4),sin(angle)*0.12);
      vFade=step(0.0,elapsed)*smoothstep(0.0,0.15,age)*(1.0-smoothstep(1.0,1.4,age));
      float scale=0.05+seed.y*0.04;
      vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
      view.xy+=position.xy*scale*uSize*length(modelViewMatrix[0].xyz);
      vUv=uv;gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
    }`,Fe=h(`
    uniform vec3 uColor;varying vec2 vUv;varying float vFade;
    void main(){
      if(vFade<=0.0)discard;
      vec2 q=vUv*2.0-1.0;float r=length(q);
      float alpha=exp(-r*r*8.0)*vFade*min(uDetail,1.4);
      if(alpha<0.004)discard;
      gl_FragColor=vec4(uColor*1.4,alpha);
      ${D}
    }`,re,{},!0);Fe.userData.ownLifecycle=!0;let O=F(new e.PlaneGeometry(1,1),u,.5,Fe,4);O.name="arcane-arrow-rising-motes";let ze=`
    attribute vec4 seed;attribute vec3 aStart,aEnd;attribute vec2 aTime;uniform float uTime;
    varying vec2 vUv;varying float vFade;
    void main(){
      float age=uTime-aTime.x-seed.z*0.3;
      vec3 delta=aEnd-aStart;float span=length(delta);vec3 forward=delta/span;
      vec3 right=normalize(cross(forward,vec3(0.0,1.0,0.0)));
      if(length(right)<0.001)right=vec3(1.0,0.0,0.0);
      vec3 side=normalize(cross(right,forward));
      float travel=pow(clamp(age/${We(Me.flight)},0.0,1.0),1.6);
      float offset=(seed.y-0.5)*0.3;
      vec3 center=aStart+forward*(travel*span)+right*offset+side*(seed.w-0.5)*0.3;
      vec4 view=modelViewMatrix*vec4(center*uSize,1.0);
      vec3 dirView=mat3(modelViewMatrix)*forward;
      vec2 heading=length(dirView.xy)>0.0001?normalize(dirView.xy):vec2(0.0,1.0);
      vec2 lateral=vec2(heading.y,-heading.x);
      float scale=0.16;
      view.xy+=(lateral*position.x*0.3+heading*position.y)*scale*uSize*length(modelViewMatrix[0].xyz);
      vUv=uv;
      vFade=step(0.0,age)*(1.0-smoothstep(${We(Me.flight)}*0.7,${We(Me.flight)},age));
      gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
    }`,Be=h(`
    uniform vec3 uColor;varying vec2 vUv;varying float vFade;
    void main(){
      if(vFade<=0.0)discard;
      float across=abs(vUv.x*2.0-1.0);
      float along=1.0-vUv.y;
      float alpha=exp(-across*across*14.0)*pow(along,1.5)*vFade*min(uDetail,1.4);
      if(alpha<0.004)discard;
      gl_FragColor=vec4(uColor*(.8+.2*along)*1.4,alpha);
      ${D}
    }`,ze,{},!0);Be.userData.ownLifecycle=!0;let R=F(new e.PlaneGeometry(1,1),u,.3,Be,4);R.name="arcane-arrow-falling-sparks";let Le=new e.InstancedBufferGeometry().copy(new e.PlaneGeometry(2,2));Le.setAttribute("aCardinal",new e.InstancedBufferAttribute(new Float32Array([1,0,-1,0,0,1,0,-1]),2));let Ge={value:0},ie=`
    uniform float uTime,uFusionClock;attribute vec2 aCardinal;
    varying vec2 vUv;varying float vFade;
    void main(){
      float approach=1.0-smoothstep(.05,.78,uFusionClock);
      float radius=3.65*1.23*mix(.30,1.0,smoothstep(.55,1.0,uFusionClock));
      float release=smoothstep(${We(Me.detonateAt)},${We(Me.detonateAt+Me.sigilRelease)},uTime);
      vec2 xz=aCardinal*3.10*approach+position.xy*radius*(1.0+.38*release);
      float secondary=smoothstep(0.0,.25,approach);
      vFade=(1.0-release)*(aCardinal.x>.5?1.0:secondary);
      vUv=position.xy;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(vec3(xz.x,.015,xz.y)*uSize,1.0);
    }`,Pe=h(`
    uniform vec3 uColor,uInlay;uniform float uTime;varying vec2 vUv;varying float vFade;
    // Segment distance for the engraved outer ring.
    float segment(vec2 p,vec2 a,vec2 b){
      vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.0,1.0));
    }
    // A hollow diamond hub and four split lance heads, on the same cardinal axes as the four major crowns.
    float crest(vec2 uv){
      vec2 f=abs(uv);
      vec2 k=vec2(max(f.x,f.y),min(f.x,f.y));
      float hub=abs(k.x+k.y-.120)*.7071-.011;
      // A bevelled spear silhouette with a long kite-shaped cutout.
      float blade=max(max((.124-k.x)*.62+k.y*.78,
                          (k.x-.444)*.19+k.y*.98),-k.x);
      float slit=max((.177-k.x)*.45+k.y*.89,(k.x-.348)*.14+k.y*.99);
      blade=max(blade,-slit);
      float arc=max(abs(length(k)-.274)-.008,max(.078-k.y,k.y-.154));
      float shard=abs(k.x+k.y-.316)+2.8*(k.x-k.y)-.052;
      return min(min(hub,blade),min(arc,shard));
    }
    void main(){
      float r=length(vUv);
      if(r>0.997)discard;
      float d,accent;
      if(r<0.50){
        d=crest(vUv);accent=1.0;
      }else{
        float a=atan(vUv.y,vUv.x), turn=6.2831853;
        // Concentric rails, a woven band and engraved angular runes.
        d=min(abs(r-.706)-.006,abs(r-.814)-.009);
        d=min(d,abs(r-.864)-.006);
        d=min(d,abs(r-(.757+.029*sin(12.0*a)))-.004);
        d=min(d,abs(r-(.757-.029*sin(12.0*a)))-.004);
        float glyphAngle=mod(a+turn/96.0,turn/48.0)-turn/96.0;
        vec2 g=vec2(r*sin(glyphAngle),r-.838);
        d=min(d,segment(g,vec2(-.022,-.013),vec2(.002,.012))-.0045);
        d=min(d,segment(g,vec2(.002,.012),vec2(.021,-.002))-.0045);
        // Sixteen kites interrupt the rims; every fourth grows into an inlaid crown.
        float sector=floor(a/(turn/16.0)+.5);
        float phi=a-sector*(turn/16.0);
        float major=1.0-step(.1,mod(sector,4.0));
        float medium=1.0-step(.1,mod(sector,2.0));
        vec2 k=vec2(r*cos(phi),abs(r*sin(phi)));
        float tip=.882+.045*medium+.058*major, root=.707-.063*medium-.095*major;
        float crown=segment(k,vec2(root,0),vec2(.777,.052+.022*major));
        crown=min(crown,segment(k,vec2(.777,.052+.022*major),vec2(tip,0)));
        crown=min(crown,segment(k,vec2(root+.048,0),vec2(.795,.029)));
        crown=min(crown,segment(k,vec2(.795,.029),vec2(tip-.035,0)));
        float barb=segment(k,vec2(.78,.039),vec2(.852,.075));
        barb=min(barb,segment(k,vec2(.852,.075),vec2(.818,.021)));
        crown=min(crown,barb+.10*(1.0-medium))-.009;
        float ornament=1.0-smoothstep(0.0,.022,crown);
        d=min(d,crown);
        accent=ornament*major;
      }
      float aa=max(.001,.52*fwidth(d)),ink=1.0-smoothstep(-aa,aa,d);
      float glow=.30*exp(-max(d,0.0)*100.0);
      vec3 tint=mix(uColor*.78,uInlay,accent);
      float alpha=max(ink,glow)*vFade*min(uDetail,1.4);
      if(alpha<.005)discard;
      gl_FragColor=vec4(tint*(.90+.10*ink),alpha);
      ${D}
    }`,ie,{...T,uFusionClock:Ge},!0);Pe.userData.ownLifecycle=!0;let Ye=S(Le,Pe,0);Ye.name="arcane-arrow-casting-sigil";let $e=h(`
    uniform vec3 uColor;varying vec2 vUv;varying float vFade;
    void main(){
      if(vFade<=0.0)discard;
      vec2 q=vUv*2.0-1.0;float r=length(q);
      float alpha=exp(-r*r*7.0)*vFade*0.5*min(uDetail,1.4);
      if(alpha<0.004)discard;
      gl_FragColor=vec4(uColor*1.2,alpha);
      ${D}
    }`,`
    attribute vec4 seed;uniform float uTime;
    varying vec2 vUv;varying float vFade;
    void main(){
      float angle=seed.x*6.283185+uTime*0.1;
      float radius=0.5+seed.y*2.8;
      float y=0.3+seed.z*4.5+sin(uTime*0.5+seed.w*6.283185)*0.2;
      vec3 p=vec3(cos(angle)*radius,y,sin(angle)*radius);
      float appear=smoothstep(0.0,0.4,uTime);
      float fade=1.0-smoothstep(3.6,4.4,uTime);
      vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
      float scale=0.04+seed.w*0.03;
      view.xy+=position.xy*scale*uSize*length(modelViewMatrix[0].xyz);
      vUv=uv;vFade=appear*fade*(0.4+0.6*sin(uTime*2.0+seed.x*20.0)*0.5+0.3);
      gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
    }`,{},!0);$e.userData.ownLifecycle=!0;let Ze=F(new e.PlaneGeometry(1,1),u,.2,$e,4);Ze.name="arcane-arrow-ambient-dust";let at=`
    attribute vec4 seed;attribute vec3 aEnd;attribute vec2 aTime;uniform float uTime;
    varying vec2 vUv;varying float vFade,vHeat;
    void main(){
      float age=uTime-${We(Me.detonateAt)};
      float t=max(age,0.0);
      float angle=seed.x*6.283185;
      float radius=mix(0.8,1.9,seed.y);
      float progress=(1.0-exp(-3.0*t))/(1.0-exp(-3.0*0.5));
      vec3 p=aEnd+vec3(cos(angle)*radius*progress,0.16+(1.7+3.0*seed.z)*t-4.0*t*t,sin(angle)*radius*progress);
      vFade=step(0.0,age)*(1.0-smoothstep(0.35,0.5,age));
      vHeat=1.0-clamp(t/0.3,0.0,1.0);
      float scale=mix(0.09,0.20,seed.y);
      float spin=angle+t*mix(8.0,17.0,seed.z);
      vec2 direction=vec2(cos(spin),sin(spin));
      vec4 view=modelViewMatrix*vec4(p*uSize,1.0);
      vec2 offset=(direction*position.y+vec2(-direction.y,direction.x)*position.x*0.7)*scale;
      view.xy+=offset*uSize*length(modelViewMatrix[0].xyz);
      vUv=uv;gl_Position=vFade<=0.0?vec4(2.0,2.0,2.0,1.0):projectionMatrix*view;
    }`,Ce={uSalvoColor:{value:new e.Color}},L=new e.Color(r.color),Y=new e.Color(-1,-1,-1),oe={h:0,s:0,l:0};function Ae(){let f=v.uColor.value;if(Y.equals(f))return;Y.copy(f),f.getHSL(oe,e.SRGBColorSpace);let p=T.uInlay.value;oe.s===0?p.copy(f):p.setHSL((oe.h+.35)%1,oe.s*.76,.62+oe.l*.16,e.SRGBColorSpace);let M=Ce.uSalvoColor.value;f.equals(L)?M.setHex(14027519):oe.s===0?M.copy(f):M.setHSL(oe.h,1,.5,e.SRGBColorSpace)}let Ne=h(`
    uniform vec3 uSalvoColor;varying vec2 vUv;varying float vFade,vHeat;
    void main(){
      if(vFade<=0.0)discard;
      vec2 q=vUv*2.0-1.0;
      float edge=max(max(-q.y-0.55,q.x*0.92+q.y*0.5-0.30),-q.x*0.75+q.y*0.55-0.34);
      float chip=1.0-smoothstep(-0.045,0.025,edge);
      float alpha=chip*0.85*vFade*min(uDetail,1.4);
      if(alpha<0.004)discard;
      vec3 color=mix(uSalvoColor,vec3(1.0),vHeat*smoothstep(.12,.72,vUv.y))*(0.60+0.24*vUv.y+0.16*exp(-abs(edge)*60.0)*vHeat);
      gl_FragColor=vec4(color,alpha);
      ${D}
    }`,at,Ce,!1);Ne.toneMapped=!1,Ne.userData.ownLifecycle=!0;let Ue=F(new e.PlaneGeometry(1,1),A*8,0,Ne,4);Ue.name="arcane-arrow-erosion-chips",Ue.geometry.userData.arcaneArrowChips=!0;let be=h(`
    uniform vec3 uSalvoColor;varying vec2 vP;varying float vT;
    void main(){
      float r=length(vP);
      if(r>.98)discard;
      float front=.31+.62*(1.0-pow(1.0-vT,2.4));
      float a=atan(vP.y,vP.x+.00001);
      front+=.018*sin(6.0*a-7.0*vT)+.008*sin(13.0*a+5.0*vT);
      float d=abs(r-front);
      float ring=1.0-smoothstep(.009,.028,d);
      float echo=1.0-smoothstep(.005,.018,abs(r-front+.080));
      float gate=smoothstep(-.82,-.32,cos(5.0*a-5.8*vT)+.32*cos(9.0*a+2.7*vT));
      float alpha=(ring*gate+.6*echo*smoothstep(-.4,.4,cos(12.0*a+5.0*vT))+.45*exp(-48.0*d)*gate)*(1.0-vT);
      if(alpha<.005)discard;
      gl_FragColor=vec4(mix(uSalvoColor,vec3(1.0),echo*(1.0-smoothstep(.03,.24,vT)))*(.68+.32*ring),clamp(alpha,0.0,1.0));
      ${D}
    }`,`
    uniform float uTime; uniform float uSpread; varying vec2 vP;varying float vT;
    void main(){vP=position.xy;vT=clamp((uTime-${We(Me.detonateAt)})/${We(Me.burstLife)},0.0,1.0);
      vec2 xz=vP*(1.8+3.2*uSpread);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(vec3(xz.x,.025,xz.y)*uSize,1.0);}
    `,Ce,!1);be.toneMapped=!1,be.userData.ownLifecycle=!0;let Re=S(new e.PlaneGeometry(2,2),be,1);Re.name="arcane-arrow-release-wave";let _e=new e.BufferGeometry,C=[],ce=[],ne=[];for(let f=0;f<4;f++){let p=f*4;C.push(-1,-1,0,1,-1,0,1,1,0,-1,1,0),ce.push(f,f,f,f),ne.push(p,p+1,p+2,p,p+2,p+3)}_e.setIndex(ne),_e.setAttribute("position",new e.Float32BufferAttribute(C,3)),_e.setAttribute("aRole",new e.Float32BufferAttribute(ce,1));let Te=he(_e,A),ve=h(`
    uniform vec3 uSalvoColor,uInlay;
    varying vec2 vP;
    varying float vAge,vSeed,vRole,vNeedleRelease;
    void main(){
      vec2 p=vP;
      float t=vAge, s=vSeed, alpha; vec3 color;
      if(vRole<.5){
        // Two tapered diagonals form a single camera-facing four-point glint.
        float a=.785398+(s-.5)*.12;
        vec2 q=mat2(cos(a),-sin(a),sin(a),cos(a))*p;
        vec2 k=abs(q);
        float longArm=k.x/.96+k.y/.105, shortArm=k.y/.81+k.x/.115;
        float star=min(longArm,shortArm);
        float ink=1.-smoothstep(.88,1.02,star);
        float filament=1.-smoothstep(.26,.69,star);
        float r=length(p);
        float white=max(filament*.88,1.-smoothstep(.055,.19,r))*(1.-.73*smoothstep(.035,.17,t));
        float halo=.46*exp(-11.*r*r)*(1.-smoothstep(.52,.90,r));
        float bloom=.36*exp(-2.2*star);
        // Let the white peak cool first; hold the gold silhouette through its turn.
        alpha=max(ink,max(halo,bloom))*(1.-smoothstep(.21,.49,t));
        color=mix(mix(uSalvoColor,uInlay,ink),vec3(1.),white);
      }else{
        float ember=step(2.5,vRole);
        // A straight spine joins each bright tip to its trailing point.
        float y=p.y*.5+.5;
        float plume=(.05+.72*pow(y,2.5))*(1.-smoothstep(.73,1.,y));
        float needle=min(y/.70,(1.-y)/.30);
        float d=abs(p.x)/max(.012,mix(needle,plume,ember));
        float edge=1.-smoothstep(.65,1.1,d);
        float glow=(1.-smoothstep(.4,2.6,d))*.34;
        float remaining=1.-vNeedleRelease;
        float fade=mix(remaining*remaining,1.-smoothstep(.48,.83+.145*s,t),ember)*smoothstep(0.,.14,y);
        float spine=(1.-smoothstep(.05,.4,d))*smoothstep(.25,.88,y);
        float gold=max(ember,clamp(.24+.73*y-.65*t+.25*spine,0.,1.));
        color=mix(uSalvoColor,uInlay,gold);
        color=mix(color,vec3(1.),spine*.60*(1.-smoothstep(.02,.3,t)));
        alpha=max(edge,glow)*fade*mix(smoothstep(0.,.022,t),smoothstep(.018,.078,t),ember);
      }
      if(alpha<.004)discard;
      gl_FragColor=vec4(color,alpha);
      ${D}
    }`,`
    attribute float aRole;attribute vec3 aEnd;attribute vec2 aTime;
    uniform float uTime,uQuantity;
    varying vec2 vP;varying float vAge,vSeed,vRole,vNeedleRelease;
    void main(){
      float t=max(0.,uTime-${We(Me.detonateAt)}), s=aTime.y;
      // The two outward needles shorten and lose light on the same clock.
      vNeedleRelease=clamp((t-.045)/(.40+.10*s),0.,1.);
      float rim=clamp((aTime.x-${We(Me.rainStart)})/${We(Me.spreadWindow)},0.,1.);
      vec3 center=aEnd+vec3(0.,.42,0.);
      float factor=mix(1.12,.78,smoothstep(40.,128.,uQuantity));
      vec2 axis=vec2(0.,1.), sz;
      if(aRole<.5){
        float turn=.28*clamp(t/.49,0.,1.);
        axis=vec2(-sin(turn),cos(turn));
        sz=vec2(mix(.73,1.02,s)*factor*(1.+.38*smoothstep(0.,.095,t)));
      }else{
        float a=atan(aEnd.z,aEnd.x+.00001)+(aRole<1.5?0.:aRole<2.5?(.42+.26*s):(-.47+.19*s));
        float lift=aRole<1.5?.34+.44*s:aRole<2.5?.96+.60*s:.65+.7*s;
        vec3 dir=vec3(cos(a),lift,sin(a));
        bool spark=aRole<2.5;
        float travel=(spark?1.15*(1.-exp(-10.5*t)):1.-exp(-4.2*t))*mix(.70,2.25,rim)*(.75+.45*s);
        float len=mix(.40,1.40,rim)*(.75+.38*s)*(aRole<1.5?1.:aRole<2.5?.62:.15);
        len*=spark?1.42*(1.-.78*vNeedleRelease):1.-.68*smoothstep(.14,.7,t);
        center+=dir*(travel+.33*len);
        vec2 proj=(mat3(modelViewMatrix)*dir).xy;
        axis=length(proj)>.002?normalize(proj):vec2(0.,1.);
        sz=vec2((spark?.095:.062)*factor,len*factor);
      }
      vRole=aRole;vP=position.xy;vAge=t;vSeed=s;
      vec4 view=modelViewMatrix*vec4(center*uSize,1.);
      view.xy+=(axis*sz.y*position.y+vec2(axis.y,-axis.x)*sz.x*position.x)*uSize*length(modelViewMatrix[0].xyz);
      gl_Position=projectionMatrix*view;
    }`,{...Ce,...T},!1);ve.toneMapped=!1,ve.userData.ownLifecycle=!0;let ee=S(Te,ve,3);ee.name="arcane-arrow-expiry-bursts";let j=[O.geometry,R.geometry,Ze.geometry,Ue.geometry];for(let f of j){let p=f.attributes.seed.count;f.setAttribute("aStart",new e.InstancedBufferAttribute(new Float32Array(p*3),3)),f.setAttribute("aEnd",new e.InstancedBufferAttribute(new Float32Array(p*3),3)),f.setAttribute("aTime",new e.InstancedBufferAttribute(new Float32Array(p*2),2))}function le(f,p,M){f.attributes.aStart.setXYZ(p,M.start[0],M.start[1],M.start[2]),f.attributes.aEnd.setXYZ(p,M.end[0],M.end[1],M.end[2]),f.attributes.aTime.setXY(p,M.birth,M.seed)}function pe(f){f.attributes.aStart.needsUpdate=!0,f.attributes.aEnd.needsUpdate=!0,f.attributes.aTime.needsUpdate=!0}let fe=1/0,Se=0,i=-1,k=-1;function B(){let f=Math.max(1,Math.min(A,Math.round(v.uQuantity.value))),p=v.uSpread.value;if(!(f===i&&p===k)){fe=1/0,Se=0,i=f,k=p;for(let M=0;M<f;M++){let t=At(c,M,f,p,E[M]);fe=Math.min(fe,t.birth),Se=Math.max(Se,t.birth);for(let o of[X,ue,b,Z,je,Te])le(o,M,t)}for(let M=f;M<E.length;M++)E[M].active=!1;for(let M of[X,ue,b,Z,je,Te])M.instanceCount=f,pe(M);for(let M of j){let t=M.attributes.seed.count;for(let o=0;o<t;o++)le(M,o,E[o%f]);pe(M)}}}let H=[{key:"bodies",mesh:we,zh:"\u80FD\u91CF\u7BAD\u5BE6\u9AD4",en:"Energy arrow bodies",desc:"\u7D2B\u8272\u7BAD\u8EAB\u3001\u91D1\u9EC3\u7BAD\u982D\u8207\u4E09\u7247\u5C3E\u7FFC\uFF1B\u6DFA\u63D2\u5730\u9762\u5F8C\u4E00\u540C\u70B8\u958B\u3002"},{key:"cores",mesh:z,zh:"\u7BAD\u5C16\u71B1\u6838",en:"Arrow-tip hot cores",desc:"\u7BAD\u5C16\u7684\u767D\u71B1\u4EAE\u9EDE\uFF0C\u98DB\u884C\u6642\u6700\u9192\u76EE\u3002"},{key:"contactSparks",mesh:N,zh:"\u843D\u5730\u5C16\u8292",en:"Landing spikes",desc:"\u7BAD\u843D\u5730\u6642\u5411\u4E0A\u3001\u5411\u5916\u5F48\u51FA\u4E03\u9053\u5C16\u8292\uFF0C\u4FDD\u6301\u671D\u5411\u4E26\u6DE1\u51FA\u3002"},{key:"cracks",mesh:Q,zh:"\u5730\u9762\u80FD\u91CF\u88C2\u7D0B",en:"Ground energy cracks",desc:"\u7531\u4E2D\u5FC3\u5411\u5916\u9023\u63A5\u751F\u9577\u7684\u5206\u652F\u88C2\u7D0B\u7DB2\u7D61\u3002"},{key:"crackGlow",mesh:qe,zh:"\u88C2\u7D0B\u67D4\u5149",en:"Crack soft glow",desc:"\u88C2\u7D0B\u5468\u570D\u7684\u67D4\u548C\u5149\u5E36\u3002"},{key:"sockets",mesh:Ve,zh:"\u63D2\u5730\u5149\u9EDE",en:"Embedded socket glow",desc:"\u7BAD\u63D2\u5730\u8655\u6301\u7E8C\u767C\u4EAE\u7684\u5149\u9EDE\u3002"},{key:"motes",mesh:O,zh:"\u4E0A\u6D6E\u5FAE\u5149",en:"Rising motes",desc:"\u5F9E\u843D\u9EDE\u7DE9\u7DE9\u4E0A\u5347\u7684\u80FD\u91CF\u5FAE\u5149\u3002"},{key:"sparks",mesh:R,zh:"\u4E0B\u843D\u706B\u82B1",en:"Falling sparks",desc:"\u8DDF\u96A8\u7BAD\u96E8\u4E0B\u843D\u7684\u7D30\u788E\u706B\u82B1\u3002"},{key:"sigil",mesh:Ye,zh:"\u65BD\u653E\u7B26\u6587\u74B0",en:"Casting sigil",desc:"\u56DB\u5EA7\u523B\u7D0B\u6CD5\u9663\u7531\u5DE6\u53F3\u524D\u5F8C\u6536\u650F\uFF0C\u5408\u70BA\u4E2D\u592E\u7BAD\u661F\u3002"},{key:"dust",mesh:Ze,zh:"\u6C1B\u570D\u5875\u5149",en:"Ambient dust",desc:"\u9AD4\u7A4D\u4E2D\u7DE9\u6162\u98C4\u6D6E\u7684\u5967\u8853\u5875\u5149\u3002"},{key:"bursts",mesh:ee,zh:"\u7BAD\u9663\u9F4A\u7206\u8207\u98DB\u7FBD",en:"Cross-star salvo and flying fletches",desc:"\u6BCF\u500B\u7BAD\u4F4D\u7684\u56DB\u8292\u661F\u8F15\u8F49\u5F8C\u6DE1\u53BB\uFF0C\u91D1\u8272\u5C16\u8292\u6CBF\u76F4\u7DDA\u5C04\u5411\u5916\u5074\uFF0C\u7559\u4E0B\u9EDE\u9EDE\u9918\u71FC\u3002"},{key:"chips",mesh:Ue,zh:"\u4FB5\u8755\u788E\u5C51",en:"Erosion chips",desc:"\u7BAD\u6D88\u6563\u6642\u62CB\u51FA\u7684\u92B3\u5229\u788E\u7247\u3002"},{key:"wave",mesh:Re,zh:"\u7D42\u7D50\u9707\u6CE2",en:"Final shockwave",desc:"\u5206\u6BB5\u7D2B\u5149\u9023\u6210\u5E36\u7F3A\u53E3\u7684\u9707\u6CE2\uFF0C\u6383\u904E\u6700\u5916\u5708\u7684\u7BAD\u4F4D\u3002"}],g=new Map(H.map(f=>[f.key,!0]));function $(){Ae(),B();let f=v.uTime.value,p=Se+Me.flight,M=Me.detonateAt,t=Math.min(p+Me.groundHold+Me.groundFade,Me.detonateAt),o=x=>g.get(x)!==!1;we.visible=o("bodies")&&f>=fe&&f<M,ee.visible=o("bursts")&&f>=Me.detonateAt&&f<M+Me.shardLife,z.visible=o("cores")&&f>=fe&&f<p+.12,N.visible=o("contactSparks")&&f>=fe+Me.flight&&f<p+Me.landingSparkLife,Q.visible=o("cracks")&&f>=fe+Me.flight&&f<t,qe.visible=o("crackGlow")&&f>=fe+Me.flight&&f<t,Ve.visible=o("sockets")&&f>=fe+Me.flight&&f<t,O.visible=o("motes")&&f>=fe+Me.flight&&f<t,R.visible=o("sparks")&&f>=fe&&f<p,Ge.value=d?.matches?Me.rainStart:f,Le.instanceCount=Ge.value<.78?4:1,Ye.visible=o("sigil")&&f>=0&&f<Me.detonateAt+Me.sigilRelease,Ze.visible=o("dust")&&f>0&&f<Me.duration-.1,Ue.visible=o("chips")&&f>=Me.detonateAt&&f<M+.5,Re.visible=o("wave")&&f>=Me.detonateAt&&f<Me.detonateAt+Me.burstLife}let ye={list:()=>H.map(f=>({key:f.key,name:f.mesh.name,zh:f.zh,en:f.en,desc:f.desc,enabled:g.get(f.key)!==!1,visible:f.mesh.visible})),setEnabled:(f,p)=>{g.has(f)&&(g.set(f,!!p),$())},solo:f=>{for(let p of H)g.set(p.key,p.key===f);$()},showAll:()=>{for(let f of H)g.set(f.key,!0);$()},hideAll:()=>{for(let f of H)g.set(f.key,!1);$()},reset:()=>{for(let f of H)g.set(f.key,!0);$()}};return we.parent.userData.arcaneLayers=ye,m.push($),$(),!0}function Wt(e){let{THREE:r,kind:u,variant:v,cap:U,mesh:m,instanced:S,shader:F,output:h}=e,D=`${u}:${v}`,T=["6:0","3:8","7:0","7:1","8:0","1:5","3:9","3:10","1:6",null,"6:1"].indexOf(D);if(T<0)return!1;let d=Math.PI*2,A=[],c=(P,z=[0,0,0],b=[0,0,0,0],V=-1)=>{P.translate(...z),A.push({geometry:P,center:z,data:b,unit:V})};function E(P=A){let z=[],b=[],V=[],W=[],N=[],G=[];for(let I of P){let ae=I.geometry.index?I.geometry.toNonIndexed():I.geometry,se=ae.attributes.position,Q=ae.attributes.normal,De=ae.attributes.uv;for(let Ie=0;Ie<se.count;Ie++)z.push(se.getX(Ie),se.getY(Ie),se.getZ(Ie)),b.push(Q.getX(Ie),Q.getY(Ie),Q.getZ(Ie)),V.push(De?.getX(Ie)??0,De?.getY(Ie)??0),W.push(...I.center),N.push(...I.data),G.push(I.unit??-1);ae!==I.geometry&&ae.dispose(),I.geometry.dispose()}let Z=new r.BufferGeometry;return Z.setAttribute("position",new r.Float32BufferAttribute(z,3)),Z.setAttribute("normal",new r.Float32BufferAttribute(b,3)),Z.setAttribute("uv",new r.Float32BufferAttribute(V,2)),Z.setAttribute("aCenter",new r.Float32BufferAttribute(W,3)),Z.setAttribute("aData",new r.Float32BufferAttribute(N,4)),Z.setAttribute("aUnit",new r.Float32BufferAttribute(G,1)),Z}function me(P,z,b){return new r.OctahedronGeometry(1,0).scale(P,z,b)}function he(P,z,b,V,W,N,G=32,Z=!1){let I=[],ae=[],se=(Ie,qe,je)=>Z?[je,Math.cos(qe)*Ie*W,Math.sin(qe)*Ie]:[Math.cos(qe)*Ie,je,Math.sin(qe)*Ie],Q=(Ie,qe,je,Qe,Ke,Ve)=>{I.push(...Ie,...qe,...je),ae.push(...Qe,...Ke,...Ve)};for(let Ie=0;Ie<G;Ie++){let qe=Ie/G,je=(Ie+1)/G,Qe=b+(V-b)*qe,Ke=b+(V-b)*je,Ve=se(P,Qe,-N/2),re=se(z,Qe,-N/2),Fe=se(z,Qe,N/2),O=se(P,Qe,N/2),ze=se(P,Ke,-N/2),Be=se(z,Ke,-N/2),R=se(z,Ke,N/2),Le=se(P,Ke,N/2);for(let[Ge,ie,Pe,Ye]of[[Ve,ze,Be,re],[re,Be,R,Fe],[Fe,R,Le,O],[O,Le,ze,Ve]])Q(Ge,ie,Pe,[qe,0],[je,0],[je,1]),Q(Ge,Pe,Ye,[qe,0],[je,1],[qe,1]);Ie===0&&(Q(Ve,re,Fe,[qe,0],[qe,1],[qe,1]),Q(Ve,Fe,O,[qe,0],[qe,1],[qe,0])),Ie===G-1&&(Q(ze,R,Be,[je,0],[je,1],[je,1]),Q(ze,Le,R,[je,0],[je,0],[je,1]))}let De=new r.BufferGeometry;return De.setAttribute("position",new r.Float32BufferAttribute(I,3)),De.setAttribute("uv",new r.Float32BufferAttribute(ae,2)),De.computeVertexNormals(),De}function J(P,z,b=.025,V=5){let W=new r.Vector3(...P),N=new r.Vector3(...z),G=N.clone().sub(W),Z=new r.CylinderGeometry(b,b,G.length(),V,1,!1);return Z.applyQuaternion(new r.Quaternion().setFromUnitVectors(new r.Vector3(0,1,0),G.normalize())),Z.translate(...W.add(N).multiplyScalar(.5).toArray()),Z}let X=`
    uniform float uTime,uLifeStart,uLifeEnd,uLifeOrigin,uStopTime,uEndDuration,uStretch,uQuantity,uSpread;
    float sat(float a){return clamp(a,0.0,1.0);}
    float ease(float a){a=sat(a);return 1.0-pow(1.0-a,3.0);}
    float fadeEnd(){return 1.0-smoothstep(.58,1.0,uLifeEnd);}
    float grow(){return smoothstep(0.0,1.0,uLifeStart);}
    mat2 turn(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
    float rand(float n){return fract(sin(n*127.1+311.7)*43758.5453);}
  `;function xe(P,z="",b=!1){let V=`${X}
      attribute vec3 aCenter;attribute vec4 aData;attribute float aUnit;
      varying vec2 vUv;varying vec3 vN,vP;varying float vAlpha,vTone,vPart;
      void main(){
        vec3 p=position,c=aCenter,q=p-c;vec3 n=normal;
        vUv=uv;vAlpha=1.0;vTone=aData.w;vPart=aData.x;
        ${P}
        vP=p;vN=normalize(normalMatrix*n);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
      }`,W=`${X}
      uniform float uSize;uniform vec3 uColor;varying vec2 vUv;varying vec3 vN,vP;varying float vAlpha,vTone,vPart;
      void main(){
        float light=dot(normalize(vN),normalize(mat3(viewMatrix)*vec3(-.4,.8,.55)))*.5+.5;
        float shade=mix(.28,.82,smoothstep(.38,.41,light));shade=mix(shade,1.16,smoothstep(.7,.73,light));
        vec3 color=mix(uColor*shade,mix(uColor,vec3(1.0),.7),clamp(vTone,0.0,1.0));
        if(vTone<0.0)color=mix(uColor*.13,vec3(.10,.12,.14),.65)*(.65+shade*.4);
        float alpha=vAlpha;
        ${z}
        if(alpha<.003)discard;
        gl_FragColor=vec4(color,clamp(alpha,0.0,1.0));${h}
      }`,N=F(W,V,{},b);return N.userData.ownLifecycle=!0,N}function K(P,z="",b="utility-body",V=A,W=!1){let N=m(E(V),xe(P,z,W),1);return N.name=b,N}if(T===10){let z=function(Ve,re,Fe={}){let O=new r.MeshPhysicalMaterial({transmission:1,roughness:0,metalness:0,transparent:!0,depthWrite:!1,side:r.FrontSide});return O.uniforms={...e.uniforms,...e.lifeUniforms},O.defines={...O.defines,...Fe},O.vertexShader=`uniform float uSize;
`+re,O.fragmentShader=`uniform float uDetail;
`+Ve,O.onBeforeCompile=ze=>{Object.assign(ze.uniforms,O.uniforms),ze.vertexShader=O.vertexShader,ze.fragmentShader=O.fragmentShader,O.userData.transmissionUniforms=ze.uniforms},O.customProgramCacheKey=()=>O.vertexShader+`
`+O.fragmentShader,O.userData.ownLifecycle=!0,e.materials.add(O),O},P=`
      const float REND_RELEASE=1.0; const float REND_EXIT=1.2;
      uniform float uTime,uQuantity,uSpread,uPanelCount;
      float rh(float n){return fract(sin(n*127.1+${(e.spec.seed%997/997*73).toFixed(8)})*43758.5453);}
      float rl(float i){return 1.35+rh(i+71.0)*2.05;}
      float rw(float i){return .036+rh(i+89.0)*.024;}
      // Seeded per-cut height and apex skew: narrow needles, broad wedges and
      // oblique triangles, independently scattered without animated jitter.
      vec2 rendPanel(float i,float x,float side){
        float taper=(1.0-x)*.5;
        float height=(rw(i)*18.0+.18)*mix(.117,.5,rh(i+151.0));
        float skew=mix(-.65,1.65,rh(i+173.0));
        return vec2(x+side*taper*skew,side*taper*height);
      }
      float rb(float i){return .2+.36*i/max(1.0,uQuantity-1.0);}
      mat3 rf(float i){
        float a=i<.5?.38:rh(i+109.0)*6.283185;
        float tilt=i<.5?.12:(rh(i+93.0)-.5)*2.4,twist=(rh(i+19.0)-.5)*2.6;
        vec3 d=normalize(vec3(cos(a),sin(a),tilt)),s=normalize(cross(vec3(0.0,0.0,1.0),d)),n=cross(d,s);
        s=s*cos(twist)+n*sin(twist);return mat3(d,s,cross(d,s));
      }
      vec3 rc(float i){
        vec3 c=vec3(rh(i+11.0)-.5,0.0,rh(i+57.0)-.5)*vec3(3.6,0.0,2.8)*uSpread;
        if(i<.5)c.xz=vec2(0.0);
        // The local origin is the ground anchor. Each cut's lower end stays
        // close to it, including when the caller changes size or spread.
        c.y=abs(rf(i)[0].y)*rl(i)*uSize+(i<.5?.04*uSize:.10*uSize+rh(i+31.0)*.45*uSpread);
        return c;
      }
      // Separate seeded positions: panels no longer share a blade's anchor.
      vec3 rendPanelCenter(float i){
        vec3 c=vec3((rh(i+211.0)-.5)*3.6,0.0,(rh(i+239.0)-.5)*2.8)*uSpread;
        c.y=abs(rf(i)[0].y)*rl(i)*uSize+(.03+rh(i+263.0)*.42)*uSize;
        return c;
      }
      // Independent, lifetime-stable triangle proportions for each debris seed.
      float rendShardScale(vec4 seed){
        return seed.w<.58?mix(.9,1.2,seed.z):mix(.2,.4,seed.z);
      }
      vec3 rendShardShape(vec4 seed){
        float lengthScale=mix(.65,2.4,rh(seed.x*997.0+307.0));
        float widthScale=mix(.2,1.4,rh(seed.y*997.0+331.0));
        float apex=mix(-1.4,1.4,rh(seed.z*997.0+359.0))*.577350269*lengthScale;
        return vec3(lengthScale,widthScale,apex);
      }
      // Positive top width gives a convex trapezoid; zero merges the top
      // corners into the original triangular apex. Seed choice never changes.
      vec3 rendShardVertex(vec2 corner,vec3 shape,vec4 seed){
        float top=step(0.0,corner.y);
        float topWidth=seed.x<.5?0.0:mix(.35,1.1,rh(seed.w*997.0+383.0));
        return vec3(corner.x*shape.x*mix(1.0,topWidth,top)+top*shape.z,corner.y*shape.y,0.0);
      }
      float rendShardRadius(vec3 shape,vec4 seed){
        float h=.577350269;
        return max(max(length(rendShardVertex(vec2(-h,-h),shape,seed)),length(rendShardVertex(vec2(h,-h),shape,seed))),
          max(length(rendShardVertex(vec2(h,h),shape,seed)),length(rendShardVertex(vec2(-h,h),shape,seed))));
      }
      vec3 rendCenter(){
        vec3 center=vec3(0.0);
        // Keep the index uniform-driven like the cuts. Some drivers fold sin()
        // differently for literal loop indices, which changes the seeded hash.
        for(int j=0;j<32;j++){float index=uQuantity-1.0-float(j);if(index<0.0)break;center+=rc(index);}
        return center/max(1.0,uQuantity);
      }
    `,b=`
      uniform sampler2D transmissionSamplerMap;uniform vec2 transmissionSamplerSize;
      varying vec4 vScreen;varying vec2 vShift;
      vec4 displacedScene(float strength){
        vec2 uv=vScreen.xy/vScreen.w*.5+.5;
        vec2 resolution=max(transmissionSamplerSize,vec2(1.0));
        vec2 direction=vShift*resolution;
        direction=length(direction)>.0001?normalize(direction):vec2(1.0,0.0);
        // A bounded screen-space shift fades near viewport edges instead of
        // clamping a whole strip to one pixel. No wrapping or feedback sampling.
        vec2 inset=.5/resolution;
        float edge=max(0.0,min(min(uv.x-inset.x,1.0-inset.x-uv.x),min(uv.y-inset.y,1.0-inset.y-uv.y)));
        float amount=.032*clamp(uDetail,.25,2.0)*strength;
        // Larger offsets need a wider viewport guard; stay inside the sampled
        // scene instead of stretching the last row/column across a shard.
        amount*=smoothstep(0.0,max(.08,abs(amount)*1.25),edge);
        vec2 delta=direction*min(resolution.x,resolution.y)/resolution*amount;
        return texture2D(transmissionSamplerMap,clamp(uv+delta,inset,1.0-inset));
      }
    `,V=`${P}
      attribute float aUnit;attribute vec4 aData;varying float vEcho;varying float vBand,vTaper,vAlong,vAlpha,vAge,vExit;varying vec2 vUv;varying vec4 vScreen;varying vec2 vShift;
      void main(){
        float i=aUnit,localTime=uTime;vEcho=0.0;
        #if REND_GLOW == 1
          vEcho=aData.x;localTime-=vEcho*.12;
          // Hold the closing pose while the single trace fades independently.
          if(vEcho>.5)localTime=min(localTime,REND_RELEASE+.10);
        #endif
        float age=localTime-rb(i),sweep=smoothstep(0.0,.06,age),exitProgress=smoothstep(REND_RELEASE,REND_EXIT,localTime);
        float activeCount=uQuantity;
        #if REND_GLOW == 0
          activeCount=uPanelCount;age=uTime-(.2+.36*i/max(1.0,uPanelCount-1.0));sweep=smoothstep(0.0,.06,age);
        #endif
        float alive=step(i+.5,activeCount)*step(0.0,age)*(1.0-step(REND_EXIT,localTime));
        vUv=uv;vBand=position.y;vAlong=(position.x+1.0)*.5;vAge=age;vExit=exitProgress;vAlpha=alive;
        vec3 q=position;
        #if REND_GLOW == 1
          float guide=step(i+.5,uQuantity)*step(i,2.0)*smoothstep(.01,.10,uTime)*(1.0-smoothstep(.14,.2,uTime));
          guide*=1.0-step(.5,vEcho);
          vAlpha=max(alive,guide*.24);
          if(vEcho>.5){vAlpha*=smoothstep(.98,1.03,uTime)*.65;vExit=smoothstep(1.15,1.9,uTime);}
          if(age<0.0)sweep=1.0;
        #endif
        q.x=mix(-1.0,sweep*2.0-1.0,vAlong);
        float taper=pow(max(0.0,1.0-q.x*q.x),.7);
        // The light keeps its needle profile. The distortion window has three
        // straight edges and an independently scattered position.
        float spatialTaper=(1.0-q.x)*.5;
        vBand=position.y*taper;vTaper=taper;
        #if REND_GLOW == 0
          vBand=(position.y+1.0)*spatialTaper;
        #endif
        mat3 frame=rf(i);
        float anchor=frame[0].y>=0.0?-1.0:1.0;
        #if REND_GLOW == 0
          q.xy=rendPanel(i,q.x,position.y+1.0);
        #endif
        q.x=(anchor+(q.x-anchor)*(1.0+.8*exitProgress))*rl(i);
        #if REND_GLOW == 1
          q.yz*=rw(i)*5.5*.375*taper;if(vEcho>.5)q.yz*=1.5;if(age<0.0)q.yz*=.10;
        #else
          q.z*=.008*spatialTaper;q*=2.0;
        #endif
        #if REND_GLOW == 1
          // Only the soft halo faces the camera; its axis and depth follow the 3D cut.
          vec4 mv=modelViewMatrix*vec4(rc(i)+(frame[0]*q.x)*uSize,1.0);
          vec3 direction=mat3(modelViewMatrix)*frame[0];vec2 across=normalize(vec2(-direction.y,direction.x)+vec2(.00001,0.0));
          mv.xy+=across*q.y*uSize*length(modelViewMatrix[1].xyz);gl_Position=projectionMatrix*mv;
        #else
          gl_Position=projectionMatrix*modelViewMatrix*vec4(rendPanelCenter(i)+rf(i)*q*uSize,1.0);
        #endif
        vScreen=gl_Position;vShift=(projectionMatrix*vec4(mat3(modelViewMatrix)*frame[0],0.0)).xy;
      }`;for(let Ve=0;Ve<32;Ve++)c(new r.BoxGeometry(2,2,2,16,1,1),[0,0,0],[0,0,0,0],Ve);let W=z(`${b}
      varying float vAlpha,vAge,vExit;
      void main(){
        if(vAlpha<.003)discard;
        float reveal=smoothstep(0.0,.04,vAge),fade=1.0-vExit;
        vec4 background=displacedScene(2.0*reveal*fade);
        float alpha=vAlpha*fade*fade;
        if(alpha<.003)discard;
        // This pass only displaces the opaque background. All blade light is
        // supplied by the existing additive glow mesh in the transmission input.
        gl_FragColor=vec4(background.rgb,alpha*background.a);${h}
      }`,V,{REND_GLOW:0});m(E(),W,0).name="utility-rend-cuts";let N=[];for(let Ve=0;Ve<2;Ve++)for(let re=0;re<32;re++)N.push({geometry:new r.PlaneGeometry(2,2,Ve?8:16,1),center:[0,0,0],data:[Ve,0,0,0],unit:re});let G=F(`uniform vec3 uColor;varying float vEcho,vBand,vTaper,vAlpha,vAge,vExit;
      void main(){if(vAlpha<.003)discard;float radial=abs(vBand)/max(.00001,vTaper)*5.5;
        float halo=(exp(-pow((radial-1.02)*1.3,2.0))*.60+exp(-pow((radial-1.0)*.53,2.0))*.16)*smoothstep(.73,1.10,radial);
        // The blade and halo are captured together for spatial sampling.
        // Opaque foreground geometry still depth-occludes the light.
        float distanceToBlade=abs(vBand)-(.65/5.5)*max(vTaper,0.0);
        float aa=clamp(fwidth(distanceToBlade),.0001,.5/5.5);
        float blade=(1.0-smoothstep(-aa,aa,distanceToBlade))*step(.001,vTaper);
        float alpha=max(halo*(.55+.45*uDetail),blade)*vAlpha*pow(1.0-vExit,vEcho>.5?1.0:2.0);
        vec3 color=mix(uColor,mix(uColor,vec3(1.0),vEcho>.5?.55:.88)*1.35,blade);
        if(alpha<.003)discard;gl_FragColor=vec4(color,alpha);${h}
      }`,V,{},!0,{REND_GLOW:1});G.userData.ownLifecycle=!0,G.transparent=!1,m(E(N),G,1).name="utility-rend-glow";let Z=z(`${b}
      uniform vec3 uColor;varying float vAlpha,vTone;
      void main(){
        if(vAlpha<.003)discard;
        vec4 background=displacedScene(5.0*(.65+.65*vTone)*vAlpha);
        // Only the shifted background is visible: no tint, surface lighting or
        // unshifted image blended into the slice. Alpha is for lifetime fade only.
        gl_FragColor=vec4(background.rgb,vAlpha*background.a);${h}
      }`,`${P}
      attribute vec4 seed;varying float vAlpha,vTone;varying vec4 vScreen;varying vec2 vShift;
      void main(){
        float i=floor(seed.x*uQuantity),impulseAge=max(0.0,uTime-REND_RELEASE),kick=1.0-exp(-5.0*impulseAge);
        vTone=seed.w;vAlpha=smoothstep(0.0,.045,impulseAge)*(1.0-smoothstep(2.2+seed.z*.15,3.4,uTime));
        float shardScale=rendShardScale(seed);
        vec3 shape=rendShardShape(seed);
        vec3 q=rendShardVertex(position.xy,shape,seed)*shardScale;
        float growth=1.0+.65*smoothstep(0.0,.10,impulseAge);q*=growth;
        float a=seed.y*6.283185+(seed.x<.5?-1.0:1.0)*(.7+.5*seed.z)*kick;
        q.xy=mat2(cos(a),-sin(a),sin(a),cos(a))*q.xy;
        mat3 frame=rf(i);
        vec3 p=rc(i)+frame*vec3((seed.y*2.0-1.0)*rl(i),(seed.z-.5)*.15,(seed.w-.5)*.15)*uSize;
        // Reserve the full rotating shard radius at birth. No moving floor clamp,
        // gravity or downward drift: shards hang in space as their impulse slows.
        float radius=rendShardRadius(shape,seed)*shardScale*1.65;
        p.y=max(p.y,(.02+radius)*uSize);
        vec3 direction=p-rendCenter();direction.y=max(0.0,direction.y);
        if(length(direction)<.01*uSize)direction=vec3(cos(seed.x*6.283185),0.0,sin(seed.x*6.283185));
        p+=normalize(direction)*2.2*uSize*kick;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p+frame*q*uSize,1.0);
        vScreen=gl_Position;vShift=(projectionMatrix*vec4(mat3(modelViewMatrix)*frame[0],0.0)).xy*(seed.w<.5?-1.0:1.0);
      }`),I=new r.BufferGeometry,ae=1/Math.sqrt(3),se=[-ae,-ae,0],Q=[ae,-ae,0],De=[ae,ae,0],Ie=[-ae,ae,0];I.setAttribute("position",new r.Float32BufferAttribute([...se,...Q,...De,...se,...De,...Ie,...De,...Q,...se,...Ie,...De,...se],3)),I.setAttribute("uv",new r.Float32BufferAttribute([0,0,1,0,1,1,0,0,1,1,0,1,1,1,1,0,0,0,0,1,1,1,0,0],2)),I.computeVertexNormals();let qe=S(I,Math.min(U,128),1,Z,1);qe.name="utility-rend-particles";let je=e.group.getObjectByName("utility-rend-cuts"),Qe=e.group.getObjectByName("utility-rend-glow");e.animated.push(()=>{je.visible=e.uniforms.uPanelCount.value>0&&e.uniforms.uTime.value>=.2&&e.uniforms.uTime.value<1.2,Qe.visible=e.uniforms.uTime.value>0&&e.uniforms.uTime.value<1.9,qe.visible=e.uniforms.uTime.value>1&&e.uniforms.uTime.value<3.4});let Ke=F(`
      uniform vec3 uColor;
      varying vec2 vLocal;varying float vAlpha;
      void main(){
        if(vAlpha<.003)discard;
        float diamond=abs(vLocal.x)+abs(vLocal.y)*1.15;
        float core=1.0-smoothstep(.03,.28,diamond);
        float halo=pow(max(0.0,1.0-diamond),2.0);
        float alpha=vAlpha*(core*.75+halo*.65)*(.75+.25*uDetail);
        vec3 color=mix(uColor,vec3(1.0),core*.86);
        if(alpha<.003)discard;gl_FragColor=vec4(color,clamp(alpha,0.0,1.0));${h}
      }`,`
      ${P}
      varying vec2 vLocal;varying float vAlpha;
      void main(){
        vLocal=position.xy;
        vAlpha=smoothstep(REND_RELEASE,REND_RELEASE+.025,uTime)*(1.0-smoothstep(REND_RELEASE+.08,REND_RELEASE+.18,uTime));
        vec4 mv=modelViewMatrix*vec4(rendCenter(),1.0);
        mv.xy+=position.xy*.8*uSize*length(modelViewMatrix[1].xyz);
        gl_Position=projectionMatrix*mv;
      }`,{},!0);return Ke.userData.ownLifecycle=!0,m(new r.PlaneGeometry(2,2),Ke,1).name="utility-rend-impact",!0}if(T===0){for(let P=0;P<9;P++){let z=-1.15+P*2.3/9,b=-1.15+(P+1)*2.3/9,V=(z+b)/2,W=[Math.cos(V)*1.7,.1,Math.sin(V)*1.7];for(let[N,G,Z,I]of[[1.35,2.02,.13,.16],[1.95,2.07,.09,.88]]){let ae=he(N,G,z,b,1,Z,5).translate(0,.1,0);A.push({geometry:ae,center:W,data:[P/8,V,0,I]})}if(P<7){let N=he(1.1,1.19,z,b,1,.055,4).translate(0,.25,0);A.push({geometry:N,center:[Math.cos(V)*1.15,.25,Math.sin(V)*1.15],data:[P/8,V,1,.55]})}}K(`
      float t=uTime/.65,sw=ease(t/.62),angle=-1.10+sw*1.82;
      float release=.27+aData.x*.17,peel=ease((uTime-release)/.16);
      p=c+q*(1.0-peel*.68);p.xz+=vec2(cos(aData.y),sin(aData.y))*peel*.32;
      p.y-=peel*peel*.34;p.y+=sin((aData.x+vUv.x/9.0)*3.14159)*.12;
      p.xz=turn(angle-peel*.13)*p.xz;n.xz=turn(angle-peel*.13)*n.xz;p*=uSize;
      float along=(aData.x*8.0+vUv.x)/9.0;
      vAlpha=smoothstep(-.04,.04,sw-along*.72)*smoothstep(0.0,.055,t)*(1.0-smoothstep(release+.09,release+.20,uTime));
    `,"color+=uColor*.055*pow(.5+.5*sin((vPart+vUv.x/9.0)*(16.0+uDetail*26.0)),10.0);")}else if(T===1){for(let P=0;P<13;P++){let z=-2.25+P*.36,b=Math.sin(P*2.2)*.19+Math.sin(P*.79)*.14,V=[z+.37,.016,Math.sin((P+1)*2.2)*.19+Math.sin((P+1)*.79)*.14];c(J([z,.016,b],V,.038+P%3*.007,4),[0,0,0],[P/12,0,0,.8]);for(let W=-1;W<=1;W+=2){let N=P*2+(W===1?1:0),G=Math.sin(N*7.3)*.11,Z=new r.DodecahedronGeometry(1,0).scale(.15+N%4*.045,.12+N%3*.055,.18+N%5*.035);if(Z.rotateZ(G*2.3),Z.rotateY(N*1.71),Z.rotateX(G*1.5),c(Z,[z+G,.09,b+W*(.22+N%3*.095)],[P/12,W,1,-1],P),(P+W)%3!==0){let I=[.1+G,.026,W*(.3+N%4*.12)];c(J([0,0,0],I,.018,4),[z,.033,b],[P/12,W,2,.65]),P%2===0&&c(J(I,[I[0]+.14,I[1],I[2]+W*.1],.012,4),[z,.033,b],[P/12,W,2,.55])}}}for(let P=13;P<26;P++)for(let z=-1;z<=1;z+=2){let b=-2.25+P*.36,V=Math.sin(P*2.2)*.19+Math.sin(P*.79)*.14,W=P*2+(z===1?1:0),N=Math.sin(W*7.3)*.11,G=new r.DodecahedronGeometry(1,0).scale(.15+W%4*.045,.12+W%3*.055,.18+W%5*.035);G.rotateZ(N*2.3),G.rotateY(W*1.71),G.rotateX(N*1.5),c(G,[b+N,.09,V+z*(.22+W%3*.095)],[P/12,z,1,-1],P)}K(`
      float path=aData.x;
      if(aUnit>=0.0&&uQuantity!=13.0)path=aUnit/max(1.0,uQuantity-1.0);
      float arrival=.1+path*.62,age=uTime-arrival;
      float hit=ease(age/.11),settle=smoothstep(.12,.75,age);
      if(aData.z>.5&&aData.z<1.5){q.xz=turn(aData.y*hit*(1.0-settle)*.27)*q.xz;p=c+q;
        p.y+=sin(sat(age/.72)*3.14159)*(.36+rand(path)*.2);p.z+=aData.y*hit*(1.0-settle)*.15;
        if(uQuantity!=13.0){float index=path*12.0;
          p.x+=(index-aUnit)*.36;
          p.z+=sin(index*2.2)*.19+sin(index*.79)*.14-sin(aUnit*2.2)*.19-sin(aUnit*.79)*.14;}
      }
      p.z*=uSize;p.y*=uSize;
      vAlpha=smoothstep(-.02,.055,age)*(1.0-smoothstep(1.28,1.8,uTime));
      if(aUnit>=0.0)vAlpha*=step(aUnit+.5,uQuantity);
    `,"if(vTone>=0.0){color=mix(uColor,vec3(1.0,.89,.4),.45+.35*sin(vP.x*(5.0+3.0*uDetail)-uTime*9.0));alpha*=.8+.2*sin(vP.x*13.0+uTime*3.0);}")}else if(T===2||T===3){let P=T===2?7:4;for(let z=0;z<P;z++){let b=(z-1)*d/6,V=z===0?0:.98,W=Math.sqrt(1.18*1.18-V*V),N=new r.Vector3(W,Math.cos(b)*V,Math.sin(b)*V).normalize(),G=[W-.28,.9+Math.cos(b)*V,Math.sin(b)*V],Z=new r.Quaternion().setFromUnitVectors(new r.Vector3(0,1,0),N),I=new r.CylinderGeometry(.51,.51,.17,6,1,!1);I.applyQuaternion(Z),c(I,G,[z/(P-1),b,0,.08],z);let ae=new r.CylinderGeometry(.425,.425,.026,6,1,!1);ae.applyQuaternion(Z),c(ae,[G[0]+N.x*.1,G[1]+N.y*.1,G[2]+N.z*.1],[z/(P-1),b,1,.42],z)}if(T===3)for(let z=0;z<9;z++){let b=z*d/9,V=[.8,.9+Math.cos(b)*.25,Math.sin(b)*.25],W=me(.07,.22,.07);W.rotateX(b),c(W,V,[z/9,b,2,.9])}T===3&&(c(J([1.01,.54,0],[1.01,1.26,0],.014,4),[0,0,0],[0,0,3,1]),c(J([1.01,.83,-.31],[1.01,.97,.31],.012,4),[0,0,0],[0,0,3,1])),K(T===2?`
      float start=smoothstep(aData.x*.38,aData.x*.38+.60,uLifeStart);
      float close=smoothstep(aData.x*.16,.83+aData.x*.16,uLifeEnd);
      float visible=start*(1.0-close);
      p=c+q*(.78+.22*visible);p.x+=(1.0-start)*.45+close*.32;
      p.y+=(1.0-start)*cos(aData.y)*.17;p.z+=(1.0-start)*sin(aData.y)*.17;
      p*=uSize;vAlpha=visible*fadeEnd()*step(aUnit+.5,uQuantity);
    `:`
      float t=uTime/.55,pressure=sin(sat(t/.34)*3.14159);
      float rebound=sin(sat((t-.34)/.27)*3.14159);
      float strength=aData.x<.01?.54:.16*(1.0-aData.x*.45);
      p.x-=pressure*strength;p.x+=rebound*strength*.27;
      if(aData.z<1.5){p.y+=(c.y-.9)*pressure*.10;p.z+=c.z*pressure*.10;}
      if(aData.z>1.5&&aData.z<2.5){float spread=ease((t-.25)/.65);p=c+q*(1.0-spread*.6);p.y+=cos(aData.y)*spread*1.0;p.z+=sin(aData.y)*spread*1.0;p.x+=spread*.35;}
      p*=uSize;vAlpha=smoothstep(0.0,.06,t)*(1.0-smoothstep(.52,1.0,t));
      if(aData.z>2.5)vAlpha*=1.0-smoothstep(.08,.22,t);
      if(aUnit>=0.0)vAlpha*=step(aUnit+.5,uQuantity);
    `,T===2?"float line=pow(.5+.5*sin((vP.y+vP.z*.6)*(10.0+uDetail*8.0)),24.0);color+=uColor*line*.10;":"color=mix(color,vec3(1.0),.48*(1.0-smoothstep(0.0,.23,uTime)));color+=uColor*.08*pow(.5+.5*sin(vP.y*(10.0+uDetail*12.0)+vP.z*11.0),12.0);")}else if(T===4){for(let z=0;z<16;z++){let b=z*d/16,V=(z+.8)*d/16;c(he(.92,1.08,b,V,1.35,.18,3,!0),[0,1.45,0],[z/16,b,0,.18]),c(he(.975,1.01,b+.025,V-.025,1.35,.025,3,!0),[.107,1.45,0],[z/16,b,1,.92])}K(`
      float s=smoothstep(aData.x*.3,aData.x*.3+.64,uLifeStart);
      float e=smoothstep(aData.x*.15,.82+aData.x*.15,uLifeEnd);
      float fold=(1.0-s)*.17+e*.15;p.y-=1.45;p.yz*=1.0+fold;p.y+=1.45;
      p.x+=(1.0-s)*sin(aData.y*2.0)*.28;p*=uSize;
      vAlpha=s*(1.0-e)*fadeEnd();
    `,"color+=uColor*.10*sin(vPart*25.13-uTime*1.4);","utility-gate-frame");let P=new r.CircleGeometry(.94,48);P.rotateY(Math.PI/2),P.scale(1,1.35,1),K(`
      float s=grow(),close=1.0-smoothstep(0.0,.82,uLifeEnd);
      p.y-=1.45;p.z*=max(.012,s*close);p.y*=.7+.3*s*close;p.y+=1.45;p*=uSize;
      vAlpha=s*close*fadeEnd();
    `,`
      vec2 q=(vUv-.5)*2.0;float r=length(q);float a=atan(q.y,q.x);
      float swirl=.5+.5*sin(r*(10.0+uDetail*5.0)-a*3.0-uTime*3.25);
      vec2 starUv=(q+vec2(sin(uTime*.08)*.1,uTime*.009))*(12.0+uDetail*2.0);
      vec2 grid=floor(starUv);
      vec2 cell=fract(starUv)-.5;
      float cross=max(pow(max(0.0,1.0-abs(cell.x)*13.0),3.0)*max(0.0,1.0-abs(cell.y)*3.2),pow(max(0.0,1.0-abs(cell.y)*13.0),3.0)*max(0.0,1.0-abs(cell.x)*3.2));
      float star=step(.963,rand(dot(grid,vec2(1.0,71.0))))*cross*(.72+.28*sin(uTime+grid.x));
      color=mix(uColor*.035,uColor*.23,swirl*.17+smoothstep(.55,1.0,r)*.55);
      color+=mix(uColor,vec3(1.0),.8)*star*2.0;alpha*=.50*(1.0-smoothstep(.96,1.0,r));
    `,"utility-star-membrane",[{geometry:P.translate(0,1.45,0),center:[0,1.45,0],data:[0,0,0,0]}])}else if(T===5||T===8)if(T===5){for(let P=0;P<3;P++){let z=new r.CylinderGeometry(.011,.011,4.8,5,36,!0);z.rotateZ(Math.PI/2),c(z,[0,0,0],[P/3,P*d/3,0,.25])}for(let P=0;P<18;P++){let z=P%3*d/3,b=new r.SphereGeometry(1,8,5);b.scale(.22,.15,.15),c(b,[0,0,0],[P/9,z,1,.68]);let V=new r.ConeGeometry(.12,.44,5,1,!0);V.rotateZ(-Math.PI/2),V.translate(.24,0,0),c(V,[0,0,0],[P/9,z,2,.16])}for(let P=0;P<2;P++)for(let z=0;z<5;z++)c(he(P===0?.27:.16,P===0?.31:.19,z*d/5,(z+.7)*d/5,1,.035,4,!0),[P===0?-2.4:2.4,0,0],[z/5,z*d/5,3+P,.5]);K(`
        float travel=.60,t=uTime/travel,a=aData.y;
        if(aData.z<.5){
          float f=(p.x+2.4)/4.8;float envelope=sin(f*3.14159);
          p.y+=sin(f*3.0+a)*.34*envelope;p.z+=cos(f*3.0+a)*.34*envelope;
          float front=smoothstep(-.04,.06,uTime/.35-(1.0-f));
          float stoppedFor=max(0.0,uTime-uStopTime);
          float drain=smoothstep(-.05,.08,1.0-f-stoppedFor/travel);
          float end=uStopTime<0.0?1.0:mix(1.0,drain,smoothstep(0.0,.08,stoppedFor));
          vAlpha=front*end*grow()*fadeEnd()*.28;
        }else if(aData.z>2.5){
          p=c+q*vec3(uSize/max(uStretch,.001),uSize,uSize);p.yz/=uSize;
          vAlpha=grow()*fadeEnd()*(1.0-smoothstep(.35,1.0,uLifeEnd))*.65;
        }else{
          float index=floor(aData.x*9.0+.5);
          float offset=uQuantity==9.0?aData.x:index/uQuantity;
          float cycle=t+offset,phase=fract(cycle),birth=(floor(cycle)-offset)*travel;
          float f=1.0-phase;float envelope=sin(phase*3.14159);
          float live=step(0.0,birth)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,birth));
          p.x=p.x*uSize/max(uStretch,.001)+(f-.5)*4.8;
          p.y+=sin(f*3.0+a)*.34*envelope;p.z+=cos(f*3.0+a)*.34*envelope;
          vAlpha=live*smoothstep(0.0,.08,phase)*(1.0-smoothstep(.82,1.0,phase))*fadeEnd()*step(index+.5,uQuantity);
        }
        p.yz*=uSize;
      `,"if(vTone>.5)color=mix(uColor*.7,vec3(.86,1.0,.93),.62)*(.92+.08*sin((vP.x*28.0+vP.y*19.0)*uDetail));")}else{let P=function(){let b=[],V=[],W=[];for(let Z=0;Z<=8;Z++){let I=Z/8,ae=[],se=.17*Math.pow(1-I,.72)+.006,Q=.065*(1-I)+.004;for(let De=0;De<6;De++){let Ie=De*d/6;ae.push([I,Math.cos(Ie)*se,Math.sin(Ie)*Q])}W.push(ae)}let N=(Z,I,ae)=>{b.push(...Z,...I,...ae),V.push(Z[0],Z[1]+.5,I[0],I[1]+.5,ae[0],ae[1]+.5)};for(let Z=0;Z<8;Z++)for(let I=0;I<6;I++){let ae=(I+1)%6;N(W[Z][I],W[Z+1][I],W[Z+1][ae]),N(W[Z][I],W[Z+1][ae],W[Z][ae])}for(let Z=0;Z<6;Z++){let I=(Z+1)%6;N([0,0,0],W[0][I],W[0][Z]),N([1,0,0],W[8][Z],W[8][I])}let G=new r.BufferGeometry;return G.setAttribute("position",new r.Float32BufferAttribute(b,3)),G.setAttribute("uv",new r.Float32BufferAttribute(V,2)),G.computeVertexNormals(),G};for(let b=0;b<16;b++){let V=(b/8+Math.sin(b*2.3)*.018+1)%1;c(new r.SphereGeometry(1,10,7),[0,0,0],[V,b*2.37,0,.14+b%3*.035])}for(let b=0;b<5;b++){let V=new r.SphereGeometry(1,7,5);V.scale(.09,.065,.065),c(V,[0,0,0],[b/5+.03,b*2.19,2,.26])}let z=[-.4,.65,1.8,3.05,4.65];for(let b=0;b<5;b++){let V=(b*.213+.07)%1,W=z[b];c(P(),[0,0,0],[V,W,1,.24]);let N=new r.SphereGeometry(1,8,6);N.scale(.1+b%2*.025,.12+b%3*.018,.1+b%2*.025),c(N,[0,0,0],[V,W,3,.36])}K(`
        if(aData.z<.5){
          float index=floor(aData.y/2.37+.5);
          float offset=uQuantity==8.0?aData.x:fract(aData.x+index*(1.0/uQuantity-1.0/8.0));
          float travel=.25,cycle=uTime/travel+offset,phase=fract(cycle),birth=(floor(cycle)-offset)*travel;
          float live=step(0.0,birth)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,birth));
          float bulb=smoothstep(-1.0,.35,q.x),envelope=pow(max(0.0,sin(phase*3.14159)),.28);
          float radius=(.075+phase*.24)*(.87+.13*sin(aData.y))*envelope;
          float neck=.25+.75*bulb,irregular=1.0+.095*sin(q.x*5.0+aData.y+phase*3.0);
          float length=min(.43+.07*rand(aData.y),min(phase,1.0-phase)*4.55);
          p.x=-2.4+phase*4.8+q.x*length;
          p.y=q.y*radius*neck*irregular+sin(phase*5.0+aData.y)*.045*envelope;
          p.z=q.z*radius*neck*irregular+cos(phase*6.0+aData.y)*.035*envelope;
          vAlpha=live*smoothstep(0.0,.045,phase)*(1.0-smoothstep(.95,1.0,phase))*fadeEnd()*step(index+.5,uQuantity);
        }else if(aData.z>1.5&&aData.z<2.5){
          float travel=.25,cycle=uTime/travel+aData.x,phase=fract(cycle),birth=(floor(cycle)-aData.x)*travel;
          float live=step(0.0,birth)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,birth));
          p.x=-2.4+phase*4.8+q.x*min(1.0,phase*12.0)*min(1.0,(1.0-phase)*12.0);
          float radial=(.12+phase*.38)*sin(phase*3.14159);
          p.y=q.y+cos(aData.y)*radial-.10*phase*phase;p.z=q.z+sin(aData.y)*radial;
          vAlpha=live*smoothstep(.02,.10,phase)*(1.0-smoothstep(.84,1.0,phase))*fadeEnd();
        }else if(aData.z<1.5){
          float period=.38,cycle=(uTime-.25)/period+aData.x,phase=fract(cycle);
          float source=(floor(cycle)-aData.x)*period;
          float live=step(0.0,source)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,source));
          float h=q.x,extend=ease(phase/.40),retreat=smoothstep(.43,.82,phase);
          float reach=.59+.16*rand(aData.y),radial=.13+reach*h*extend;
          float width=1.0-retreat*.68;
          float bow=.13*sin(h*3.14159)-.23*h*h;
          p.x=2.30+(bow+q.z)*uSize/max(uStretch,.001);
          p.y=cos(aData.y)*radial-q.y*width*sin(aData.y);
          p.z=sin(aData.y)*radial+q.y*width*cos(aData.y);
          n=normalize(vec3(normal.z,normal.y*cos(aData.y)-normal.x*sin(aData.y),normal.y*sin(aData.y)+normal.x*cos(aData.y)));
          float rootRetreat=smoothstep(-.06,.06,h-retreat*1.16);
          vAlpha=live*smoothstep(0.0,.08,phase)*(1.0-smoothstep(.67,.83,phase))*rootRetreat*(1.0-smoothstep(.78,1.0,uLifeEnd));
        }else{
          // A drop is born at the tongue tip, then moves independently under gravity.
          float period=.38,cycle=(uTime-.36)/period+aData.x,phase=fract(cycle),age=phase*period;
          float source=(floor(cycle)-aData.x)*period;
          float live=step(0.0,source)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,source));
          float reach=.59+.16*rand(aData.y),radial=.13+reach+age*(.90+.20*rand(aData.y+1.0));
          p.x=2.07+(q.x+age*.22)*uSize/max(uStretch,.001);
          p.y=q.y+cos(aData.y)*radial+.20*age-6.0*age*age;
          p.z=q.z+sin(aData.y)*radial;
          vAlpha=live*smoothstep(0.0,.018,age)*(1.0-smoothstep(.20,.30,age))*(1.0-smoothstep(.94,1.0,uLifeEnd));
        }
        p.yz*=uSize;
      `,`
        float streak=.5+.5*sin(vP.x*(7.0+uDetail*5.0)+vP.y*8.0-uTime*8.0);
        color=mix(color,mix(uColor,vec3(.93,1.0,.35),.52),smoothstep(.67,.86,streak)*.26);
      `)}else if(T===6){let P=function(){let z=[],b=[],V=[];for(let G=0;G<=9;G++){let Z=G/9,I=.46*Math.pow(Math.sin(Z*Math.PI),.75)+.012;V.push([[-I,Z,-.045],[I,Z,-.045],[-I,Z,.045],[I,Z,.045]])}let W=(G,Z,I)=>{z.push(...G,...Z,...I),b.push(G[0]+.5,G[1],Z[0]+.5,Z[1],I[0]+.5,I[1])};for(let G=0;G<9;G++){let Z=V[G],I=V[G+1];for(let[ae,se]of[[0,1],[1,3],[3,2],[2,0]])W(Z[ae],I[ae],I[se]),W(Z[ae],I[se],Z[se])}let N=new r.BufferGeometry;return N.setAttribute("position",new r.Float32BufferAttribute(z,3)),N.setAttribute("uv",new r.Float32BufferAttribute(b,2)),N.computeVertexNormals(),N};for(let z=0;z<2;z++)for(let b=0;b<14;b++){let V=(b+z*.5)*d/7;c(P(),[0,0,0],[b/7,V,z,.21+z*.18],b*2+z)}for(let z=0;z<5;z++){let b=z*d/5;c(me(.06,.14,.06),[Math.cos(b)*.28,.1,Math.sin(b)*.28],[z/5,b,2,.75])}K(`
      float phase=aData.x,angle=aData.y;
      if(aUnit>=0.0&&uQuantity!=14.0){
        float ringCount=max(1.0,floor((uQuantity+1.0-aData.z)/2.0));
        float index=floor(aUnit/2.0);phase=index/ringCount;
        angle=(index+aData.z*.5)*6.28318530718/ringCount;
      }
      float t=uTime/2.2,gather=ease(t/.17),rise=ease((t-.12)/.46),open=ease((t-.26-phase*.035)/.38);
      float dissolve=smoothstep(.68,1.0,t);
      if(aData.z<1.5){
        float h=q.y,spread=.11+open*(.94-aData.z*.20),bend=.25*open;
        float radial=(1.0-gather)*.43+.10+h*spread+h*h*bend;
        float height=.05+rise*.29+h*(.11+rise*1.65)-h*h*.38*open;
        float dr=spread+2.0*h*bend,dy=.11+rise*1.65-h*.76*open;
        vec2 normalProfile=normalize(vec2(dy,-dr));
        radial+=q.z*normalProfile.x;height+=q.z*normalProfile.y;
        float widthScale=.34+rise*.66;
        if(uQuantity>14.0){
          float ringCount=max(1.0,floor((uQuantity+1.0-aData.z)/2.0));
          float halfGap=(radial-q.z*normalProfile.x)*tan(3.14159265359/ringCount)*.82;
          widthScale=min(widthScale*7.0/ringCount,halfGap/max(abs(q.x),.012));
        }
        p=vec3(cos(angle)*radial-q.x*widthScale*sin(angle),height+dissolve*.32,sin(angle)*radial+q.x*widthScale*cos(angle));
        n=normalize(vec3(cos(angle)*normalProfile.x,normalProfile.y,sin(angle)*normalProfile.x)*normal.z+vec3(-sin(angle),0.0,cos(angle))*normal.x+vec3(cos(angle)*dr,dy,sin(angle)*dr)*normal.y);
        vAlpha=smoothstep(0.0,.08,t)*(1.0-dissolve)*step(aUnit+.5,uQuantity);
      }else{p.y+=rise*2.05+dissolve*.2;p.xz*=1.0+rise*.25;vAlpha=smoothstep(.23,.39,t)*(1.0-smoothstep(.7,.98,t));}
      p*=uSize;
    `,"color=mix(color,vec3(1.0,.98,.69),smoothstep(.3,2.0,vP.y/uSize)*.32);float vein=pow(.5+.5*cos((vP.x+vP.z)*(10.0+uDetail*9.0)),18.0);color+=uColor*vein*.07;")}else if(T===7){for(let P=0;P<18;P++){let z=P*2.39996,b=P===0?0:.55+.8*(P%3)/2,V=[Math.cos(z)*b,0,Math.sin(z)*b],W=me(.13,.64,.13);W.translate(0,.64,0),c(W,V,[P/9,z,0,.27]);for(let N=0;N<3;N++){let G=me(.075,.15,.075);G.rotateZ((N-1)*.8),c(G,V,[P/9,z+N*d/3,1,.67])}c(new r.CylinderGeometry(.25,.31,.045,6,1,!1),[V[0],.025,V[2]],[P/9,z,2,.12])}K(`
      float index=floor(aData.x*9.0+.5);
      float offset=uQuantity==9.0?aData.x:index/uQuantity;
      float impact=.43+offset*1.05,age=uTime-impact;
      if(aData.z<.5){float fall=sat((age+.34)/.34);float y=(1.0-fall*fall)*2.55;
        p=c+q*uSize;p.y+=y;
        vAlpha=smoothstep(-.37,-.30,age)*(1.0-smoothstep(.015,.12,age));
      }else if(aData.z<1.5){float a=sat(age/.48);p=c+q*uSize*(1.0-a*.55);
        p.x+=cos(aData.y)*a*.43*uSize;p.z+=sin(aData.y)*a*.43*uSize;p.y+=sin(a*3.14159)*.40*uSize;
        vAlpha=smoothstep(0.0,.025,age)*(1.0-smoothstep(.20,.48,age));
      }else{p=c+q*uSize;float a=ease(age/.15);p.xz=c.xz+(p.xz-c.xz)*a;vAlpha=smoothstep(0.0,.04,age)*(1.0-smoothstep(.35,.85,age));}
      p.xz+=(uSpread-1.0)*c.xz;
      vAlpha*=(1.0-smoothstep(2.12,2.4,uTime))*step(index+.5,uQuantity);
    `,"color=mix(color,vec3(.86,.97,1.0),.19);color+=uColor*.08*pow(.5+.5*sin(vP.y*(12.0+uDetail*13.0)+vP.x*19.0),16.0);")}let we=`${X}
    attribute vec4 seed;varying vec3 vN;varying float vAlpha,vTone;
    void main(){
      vec3 p=vec3(0.0);float size=.009+seed.w*.016;float a=seed.x*6.283185;
      float t=uTime,age=0.0;vAlpha=1.0;vTone=seed.w;
      #if UTILITY == 0
        float f=sat(t/.65);float spread=ease(f/.7);float angle=-1.7+seed.x*2.7+spread*.9;
        p=vec3(cos(angle)*(1.15+seed.z*1.2),.1+(seed.y-.5)*.5,sin(angle)*(1.15+seed.z*1.2));
        p*=uSize;vAlpha=smoothstep(.02,.13,f)*(1.0-smoothstep(.25+seed.y*.3,1.0,f));size*=1.0-f*.6;
      #elif UTILITY == 1
        float x=-2.2+seed.x*4.4;age=t-(.1+seed.x*.62);
        p=vec3(x,.05+max(0.0,age)*(1.3+seed.y)-max(0.0,age)*max(0.0,age)*2.2,sin(seed.x*27.0)*.20+(seed.z-.5)*age*.8);
        p.yz*=uSize;vAlpha=smoothstep(0.0,.08,age)*(1.0-smoothstep(.3,.85,age))*(1.0-smoothstep(1.5,1.8,t));
      #elif UTILITY == 2 || UTILITY == 4
        float f=fract(seed.y+t*.30);float radial=1.1+seed.z*.28;
        #if UTILITY == 2
          p=vec3(.7+seed.z*.1,.9+cos(a)*radial,sin(a)*radial);
        #elif UTILITY == 4
          p=vec3((seed.z-.5)*.25,1.45+cos(a)*1.4,sin(a)*1.04);
        #endif
        p*=uSize;vAlpha=sin(f*3.14159)*grow()*fadeEnd()*(1.0-uLifeEnd)*.7;
      #elif UTILITY == 3
        float f=sat(t/.55);float r=.15+ease(f)*(.45+seed.y*.9);
        p=vec3(.6+f*seed.z,.9+cos(a)*r,sin(a)*r);p*=uSize;
        vAlpha=smoothstep(0.0,.07,f)*(1.0-smoothstep(.25+seed.z*.25,1.0,f));
      #elif UTILITY == 5 || UTILITY == 8
        float travel=.62,cycle=t/travel+seed.y,f=fract(cycle),birth=(floor(cycle)-seed.y)*travel;
        float live=step(0.0,birth)*(uStopTime<0.0?1.0:1.0-step(uStopTime+.00001,birth));
        #if UTILITY == 5
          float path=1.0-f,lane=floor(seed.z*3.0)*2.0944;p.x=2.4-f*4.8;p.y=sin(path*3.0+lane)*sin(f*3.14159)*.34;p.z=cos(path*3.0+lane)*sin(f*3.14159)*.34;size*=.6;
        #else
          p.x=-2.4+f*4.8;p.y=cos(a)*(.08+f*.46)*seed.z;p.z=sin(a)*(.08+f*.46)*seed.z;size*=1.2;
        #endif
        p.yz*=uSize;vAlpha=live*smoothstep(0.0,.08,f)*(1.0-smoothstep(.78,1.0,f))*fadeEnd();
      #elif UTILITY == 6
        float f=sat(t/2.2);float rise=ease((f-seed.y*.22)/.7),r=(.2+seed.z*.9)*sin(rise*2.1);
        p=vec3(cos(a+rise)*r,rise*(1.5+seed.y*1.2),sin(a+rise)*r)*uSize;
        vAlpha=smoothstep(seed.y*.15,seed.y*.15+.13,f)*(1.0-smoothstep(.48+seed.z*.15,1.0,f));
      #elif UTILITY == 7
        // Keep decoration per landing sparse when fewer than nine lances are selected.
        float cell=floor(seed.x*max(9.0,uQuantity)),phi=cell*2.39996,r=cell<.5?0.0:.55+.8*mod(cell,3.0)/2.0;
        age=t-(.43+cell/uQuantity*1.05);float f=sat(age/.55);
        p=vec3(cos(phi)*r,0.0,sin(phi)*r)+vec3(cos(a)*f*.65,sin(f*3.14159)*(.2+seed.y*.5),sin(a)*f*.65)*uSize;
        p.xz+=(uSpread-1.0)*vec2(cos(phi)*r,sin(phi)*r);
        vAlpha=smoothstep(0.0,.03,age)*(1.0-smoothstep(.2,.55,age))*step(cell+.5,uQuantity);
      #endif
      vAlpha*=smoothstep(.42,.90,seed.w);
      #if UTILITY == 2 || UTILITY == 4
        size*=.52;vAlpha*=.38;
      #elif UTILITY == 5
        vAlpha*=.45;
      #elif UTILITY == 8
        vAlpha*=.55;
      #endif
      vec3 q=position*size*uSize;
      #if UTILITY == 0
        q.x*=3.2;q.y*=.35;q.z*=.65;q.xz=turn(-1.7+seed.x*2.7+ease(sat(uTime/.65)/.7)*.9+1.5708)*q.xz;
      #elif UTILITY == 1
        q.xz*=.55;q.y*=2.2;
      #elif UTILITY == 3 || UTILITY == 7
        q.y*=2.0;
      #elif UTILITY == 6
        q.xz*=.6;q.y*=1.6;
      #endif
      #if UTILITY == 5 || UTILITY == 8
        q.x/=max(uStretch,.001);
      #endif
      p+=q;vN=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
    }`,ue=F(`uniform vec3 uColor;varying vec3 vN;varying float vAlpha,vTone;
    void main(){if(vAlpha<.003)discard;float light=dot(normalize(vN),normalize(vec3(-.4,.8,.55)))*.5+.5;
      vec3 color=mix(uColor*.65,mix(uColor,vec3(1.0),.65),step(.48,light));
      gl_FragColor=vec4(color,vAlpha*.82);${h}}
  `,we,{},!1,{UTILITY:T});ue.userData.ownLifecycle=!0;let te=S(new r.TetrahedronGeometry(1,0),U,1,ue,2);return te.name="utility-detail-particles",!0}function Qt(){return`
 float grassHash(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }
 vec2 windAt(vec2 root, float phase) {
   float wave = sin(dot(root, vec2(1.1, .7)) - uTime * 1.45);
   float gust = .5 + .5 * sin(dot(root, vec2(.48, -.31)) - uTime * .63);
   float flutter = sin(uTime * 2.6 + phase + root.x * 3.0) * .025;
   return vec2(.12 + wave * .11 + gust * .13, .035 + wave * .045 + flutter);
 }
`}function Kt(){return`
 float brushStreak(float h, float seed) {
   return sin(h * 23.0 + sin(h * 9.0 + seed * 11.0) * 2.2 + seed * 31.0);
 }
`}function Yt(e){let{THREE:r,kind:u,variant:v,instanced:U,shader:m,output:S}=e;if(u!==10||v!==0)return!1;function F(T){let d=[],A=[],c=[],E=T?6:3;for(let he=0;he<E;he++){let J=T?1:3,X=d.length/3;for(let xe=0;xe<=J;xe++)for(let K=0;K<2;K++)d.push(K*2-1,xe/J,he),A.push(K,xe/J);for(let xe=0;xe<J;xe++){let K=X+xe*2;c.push(K,K+1,K+2,K+1,K+3,K+2)}}let me=new r.BufferGeometry;return me.setAttribute("position",new r.Float32BufferAttribute(d,3)),me.setAttribute("uv",new r.Float32BufferAttribute(A,2)),me.setIndex(c),me}let h=`
    attribute vec4 seed;
    uniform float uTime, uLifeStart, uLifeEnd;
    varying vec2 vUv;
    varying float vShade, vSeed, vPetal, vGrowth;
    ${Qt()}
    void main() {
      vUv = uv; vSeed = seed.w; vPetal = 0.0;
      vGrowth = smoothstep(0.0, 1.0, uLifeStart) * (1.0 - smoothstep(0.0, 1.0, uLifeEnd));
      vec2 root = (seed.xy * 2.0 - 1.0) * 1.85;
      root *= sqrt(1.0 - .27 * root.yx * root.yx / 3.4225);
      float id = position.z, h = position.y;
      float angle = seed.w * 6.283185 + id * 2.39996;
      vec2 along = vec2(cos(angle), sin(angle));
      vec2 across = vec2(-along.y, along.x);
      vec3 p;
      float patchTone = .5 + .5 * sin(root.x * 2.3 + sin(root.y * 1.8) * 1.4);
      #if FLOWERS == 1
        float height = .48 + seed.z * .45;
        vec2 wind = windAt(root, seed.w * 6.283185);
        if (id < .5) {
          p = vec3(across.x * position.x * .009, h * height, across.y * position.x * .009);
          p.xz += wind * h * h;
        } else {
          vPetal = 1.0;
          float a = (id - 1.0) * 1.256637 + seed.w * 6.283185;
          vec2 radial = vec2(cos(a), sin(a)), tangent = vec2(-radial.y, radial.x);
          float lengthPetal = .12 + grassHash(id + seed.z * 91.0) * .085;
          vec2 petal = radial * (.012 + h * lengthPetal) + tangent * position.x * (.045 + seed.z * .025);
          p = vec3(petal.x, height + .018 + h * .035 + dot(petal, across) * .65, petal.y);
          p.xz += wind;
        }
        vShade = .4 + seed.z * .3;
      #else
        float shape = grassHash(seed.z * 103.0 + id * 7.0);
        float height = (.30 + pow(seed.z, .7) * .82) * (.72 + shape * .38);
        float width = (.065 + grassHash(seed.w * 53.0 + id) * .10) * mix(1.25, .72, seed.z);
        float taper = .22 + .78 * pow(max(0.0, sin(h * 2.85 + .23)), .72);
        float lean = (.12 + shape * .27) * h * h;
        vec2 leaf = across * position.x * width * taper + along * lean;
        leaf += windAt(root, seed.w * 6.283185 + id * .23) * h * h;
        p = vec3(leaf.x, h * height - lean * .16, leaf.y);
        vShade = .12 + patchTone * .35 + shape * .28 + seed.z * .05;
      #endif
      p *= uSize * vGrowth;
      p.xz += root;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
    }
  `,D=`
    ${Kt()}
    uniform vec3 uColor;
    varying vec2 vUv;
    varying float vShade, vSeed, vPetal, vGrowth;
    void main() {
      if (vGrowth < .002) discard;
      float x = vUv.x * 2.0 - 1.0, h = vUv.y;
      vec3 color;
      if (vPetal > .5) {
        float edge = .74 + .09 * sin(h * 19.0 + vSeed * 17.0);
        float cap = pow(abs((h - .46) / .57), 4.0);
        if (x*x + cap > edge) discard;
        color = mix(vec3(.69,.74,.70), vec3(.86,.89,.82), step(.43, vShade + x * .09));
      } else {
        #if FLOWERS == 0
          float streak = brushStreak(h, vSeed);
          float rim = .89 + streak * .028 * uDetail;
          float tip = 1.0 - smoothstep(.70, 1.03, h);
          if (abs(x + .12 * sin(h * 5.0 + vSeed * 9.0)) > rim * tip) discard;
          float notch = step(.94, sin(h * 21.0 + vSeed * 47.0)) * .065 * uDetail;
          if (abs(x) > rim * tip - notch && h > .2) discard;
        #endif
        float light = vShade + h * .16;
        color = mix(uColor * .37, uColor * .77, step(.36, light));
        color = mix(color, uColor * 1.13, step(.57, light));
        color = mix(color, mix(uColor, vec3(.70,.70,.22), .55), step(.76, light));
        float stroke = step(.64, sin(h * 10.0 + vSeed * 37.0 + x * 2.3));
        color *= 1.0 + (stroke - .5) * .10 * uDetail;
      }
      gl_FragColor = vec4(color, 1.0);
      ${S}
    }
  `;for(let T of[!1,!0]){let d=m(D,h,{},!1,{FLOWERS:T?1:0});d.transparent=!1,d.depthWrite=!0,d.userData.ownLifecycle=!0;let A=U(F(T),T?32:480,T?1/16:15/16,d,0);A.name=T?"grass-white-flowers":"grass-brush-clumps"}return!0}function Ht({THREE:e,spec:r,cap:u,uniforms:v,lifeUniforms:U,materials:m,mesh:S,instanced:F,shader:h,output:D}){if(r.id!=="spatial-sweep")return!1;let T=`uniform float uTime;
    varying vec2 vSweep;varying vec4 vScreen;varying vec2 vTangent,vRadial;varying float vSeed;
    #if SPATIAL_LAYER == 3
      attribute vec4 seed;
    #endif
    void main(){
      float head=mix(.012,1.0,smoothstep(.08,.32,uTime)),tail=smoothstep(.42,.85,uTime);
      float x=uv.x,along=mix(tail,head,x);
      // Broad leading edge covers 1.60 of the preview sword's 3.00 units.
      // Keep only the trailing end pointed; the head reaches the blade midsection.
      float taper=max(pow(max(0.0,sin(x*3.14159265)),.45),smoothstep(.72,.96,x));
      float angle=-2.35+along*5.235987756,radius=3.0;
      vSeed=0.0;
      #if SPATIAL_LAYER == 0
        radius-=(1.0-uv.y)*1.6*taper;
      #elif SPATIAL_LAYER == 1
        radius+=(uv.y-.5)*.32*taper;
      #elif SPATIAL_LAYER == 2
        radius+=(uv.y-.5)*.040*taper;
      #else
        vSeed=seed.x;radius-=(.12+seed.x*1.22)*taper;
        radius+=(uv.y-.5)*(.010+seed.y*.012)*taper;
        radius+=sin(along*22.0+seed.z*6.283-uTime*12.0)*.009*taper;
      #endif
      vec3 radial=vec3(cos(angle),0.0,sin(angle)),tangent=vec3(-sin(angle),0.0,cos(angle));
      vec3 p=radial*radius+vec3(0,1,0);
      vSweep=uv;
      vScreen=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
      vec4 tangentClip=projectionMatrix*modelViewMatrix*vec4((p+tangent*.65)*uSize,1.0);
      vec4 radialClip=projectionMatrix*modelViewMatrix*vec4((p+radial*.24)*uSize,1.0);
      vTangent=(tangentClip.xy/tangentClip.w-vScreen.xy/vScreen.w)*.5;
      vRadial=(radialClip.xy/radialClip.w-vScreen.xy/vScreen.w)*.5;
      gl_Position=vScreen;
    }`,d=`uniform float uTime;varying vec2 vSweep;varying vec4 vScreen;
    varying vec2 vTangent,vRadial;varying float vSeed;
    float sweepFade(){return smoothstep(.0,.04,uTime)*(1.0-smoothstep(.58,.85,uTime));}
    float sweepEnds(){return smoothstep(.0,.035,vSweep.x)*(1.0-smoothstep(.985,1.0,vSweep.x));}
  `,A=`uniform float uDetail;${d}
    uniform sampler2D transmissionSamplerMap;uniform vec2 transmissionSamplerSize;
    void main(){
      // Three.js draws DoubleSide transmission backs into its opaque capture.
      // This zero-thickness sheet must not sample that same target while writing it.
      #ifdef FLIP_SIDED
        // uDetail is clamped to a positive value. Keep the original no-write
        // discard at runtime, but retain an output for ANGLE's validation.
        if(uDetail>=0.0)discard;
        gl_FragColor=vec4(0.0);
      #else
      float fade=sweepFade(),ends=sweepEnds(),x=vSweep.x,y=vSweep.y;
      float feather=smoothstep(.0,.13,y)*(1.0-smoothstep(.90,1.0,y));
      float coverage=fade*ends*feather;
      if(coverage<.002||vScreen.w<=0.0)discard;
      vec2 uv=vScreen.xy/vScreen.w*.5+.5;
      float band=sin(y*66.0+sin(x*13.0-uTime*8.0)*1.25-uTime*19.0);
      float fine=sin(y*157.0+x*17.0-uTime*33.0)*.12;
      float shear=(.20+.80*smoothstep(.0,.95,x))*(.50+.50*band+fine);
      // Tangential displacement stretches the backdrop along the swing; a smaller
      // radial ripple breaks it into compressed, fast-moving pressure bands.
      vec2 delta=(vTangent*(.20+shear*.95)+vRadial*(band*.32+fine))*uDetail*coverage;
      vec2 resolution=max(transmissionSamplerSize,vec2(1.0)),inset=.5/resolution;
      float edge=max(0.0,min(min(uv.x-inset.x,1.0-inset.x-uv.x),min(uv.y-inset.y,1.0-inset.y-uv.y)));
      delta*=smoothstep(.0,max(.04,length(delta)*1.35),edge);
      vec3 background=texture2D(transmissionSamplerMap,clamp(uv+delta,inset,1.0-inset)).rgb;
      // Neutral refraction: no blue fill, dark tint, fixed screenshot or fake reflection.
      gl_FragColor=vec4(background,coverage);${D}
      #endif
    }`,c=new e.MeshPhysicalMaterial({transmission:1,roughness:0,metalness:0,transparent:!0,depthWrite:!1,depthTest:!0,side:e.DoubleSide});c.forceSinglePass=!0,c.uniforms={...v,...U},c.defines={...c.defines,SPATIAL_LAYER:0},c.vertexShader=`uniform float uSize;
`+T,c.fragmentShader=A,c.onBeforeCompile=me=>{Object.assign(me.uniforms,c.uniforms),me.vertexShader=c.vertexShader,me.fragmentShader=c.fragmentShader,c.userData.transmissionUniforms=me.uniforms},c.customProgramCacheKey=()=>c.vertexShader+`
`+c.fragmentShader,c.userData.ownLifecycle=!0,m.add(c),S(new e.PlaneGeometry(1,1,192,8),c,1).name="spatial-sweep-refraction";let E=`uniform vec3 uColor;${d}
    void main(){
      float x=vSweep.x,y=vSweep.y,d=abs(y-.5)*2.0;
      float intensity=mix(.08,1.0,smoothstep(.05,.92,x));
      float alpha;vec3 color=uColor;
      #if SPATIAL_LAYER == 1
        alpha=exp(-d*d*7.0)*(1.0-smoothstep(.7,1.0,d))*.18*uDetail*intensity;
      #elif SPATIAL_LAYER == 2
        alpha=(1.0-smoothstep(.05,1.0,d))*.98*intensity;
        color=mix(uColor,vec3(1.0),.72);
      #else
        float stream=smoothstep(.04+vSeed*.2,.35+vSeed*.2,x)*(1.0-smoothstep(.78,1.0,x));
        alpha=(1.0-smoothstep(.0,1.0,d))*stream*.09*uDetail;
      #endif
      alpha*=sweepFade()*sweepEnds();if(alpha<.002)discard;
      gl_FragColor=vec4(color,alpha);${D}
    }`;for(let[me,he]of[[1,"halo"],[2,"edge"]])S(new e.PlaneGeometry(1,1,192,1),h(E,T,{},!0,{SPATIAL_LAYER:me}),me+1).name="spatial-sweep-"+he;return F(new e.PlaneGeometry(1,1,192,1),u,1,h(E,T,{},!0,{SPATIAL_LAYER:3}),3).name="spatial-sweep-streaks",!0}function Xt({THREE:e,spec:r,cap:u,mesh:v,instanced:U,shader:m,output:S}){if(r.id!=="azure-sweep")return!1;let F=`
    uniform float uTime;
    varying vec2 vSweep;
    varying float vTaper,vSeed;
    float sweepHead(){return mix(.012,1.0,smoothstep(.08,.32,uTime));}
    float sweepTail(){return smoothstep(.42,.85,uTime);}
    float sweepTaper(float x){return pow(max(0.0,sin(x*3.14159265)),.45);}
  
    #if SWEEP_LAYER == 3
    attribute vec4 seed;
    #endif
    void main(){
      float tail=sweepTail(),head=sweepHead(),x=uv.x;
      float along=mix(tail,head,x),taper=sweepTaper(x);
      float angle=-2.35+along*5.235987756;
      float radius=3.0;
      vSeed=0.0;
      #if SWEEP_LAYER == 0
        radius-=(1.0-uv.y)*.9*taper;
      #elif SWEEP_LAYER == 1
        radius+=(uv.y-.5)*.48*taper;
      #elif SWEEP_LAYER == 2
        radius+=(uv.y-.5)*.056*taper;
      #else
        vSeed=seed.x;
        radius-=(.09+seed.x*.68)*taper;
        radius+=(uv.y-.5)*(.012+seed.y*.018)*taper;
        radius+=sin(along*19.0+seed.z*6.283-uTime*4.0)*.012*taper;
      #endif
      vec3 p=vec3(cos(angle)*radius,1.0,sin(angle)*radius);
      #if SWEEP_LAYER == 0
        p.y+=sin(x*3.14159265)*(1.0-uv.y)*.045;
      #elif SWEEP_LAYER == 3
        p.y+=.025;
      #endif
      vSweep=vec2(x,uv.y);vTaper=taper;
      gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize,1.0);
    }
  `,h=`uniform float uTime;uniform vec3 uColor;
    varying vec2 vSweep;varying float vTaper,vSeed;
    void main(){
      float x=vSweep.x,y=vSweep.y;
      float fade=smoothstep(0.0,.04,uTime)*(1.0-smoothstep(.58,.85,uTime));
      float ends=smoothstep(0.0,.035,x)*(1.0-smoothstep(.985,1.0,x));
      float alpha=0.0;vec3 color=uColor;
      #if SWEEP_LAYER == 0
        float flow=y*49.0+x*8.0-uTime*5.0+sin(x*14.0)*.45;
        float grain=pow(.5+.5*sin(flow),10.0)*(1.0-smoothstep(.6,2.0,fwidth(flow)));
        float edge=smoothstep(0.0,.9,y);
        alpha=(.08+.35*edge+grain*.12*uDetail)*smoothstep(0.0,.22,y);
        color=mix(uColor*.68,uColor*1.1,edge);
      #elif SWEEP_LAYER == 1
        float d=abs(y-.5)*2.0;
        alpha=exp(-d*d*6.0)*(1.0-smoothstep(.72,1.0,d))*.34*uDetail;
        color=mix(uColor,vec3(.28,.85,1.0),.18);
      #elif SWEEP_LAYER == 2
        float d=abs(y-.5)*2.0;
        alpha=(1.0-smoothstep(.12,1.0,d))*.98;
        color=mix(uColor,vec3(.85,1.0,1.0),.80);
      #else
        float ribbon=1.0-smoothstep(.1,1.0,abs(y-.5)*2.0);
        float stream=smoothstep(.02+vSeed*.12,.25+vSeed*.12,x)*(1.0-smoothstep(.72+vSeed*.15,1.0,x));
        alpha=ribbon*stream*(.26+.16*uDetail);
        color=mix(uColor,vec3(.3,.8,1.0),.28);
      #endif
      alpha*=fade*ends;
      if(alpha<.002)discard;
      gl_FragColor=vec4(color,alpha);${S}
    }
  `;for(let[T,d,A]of[[0,"blade",1],[1,"halo",2],[2,"edge",4]]){let c=m(h,F,{},T!==0,{SWEEP_LAYER:T});c.userData.ownLifecycle=!0,v(new e.PlaneGeometry(1,1,192,1),c,A).name="azure-sweep-"+d}let D=m(h,F,{},!0,{SWEEP_LAYER:3});return D.userData.ownLifecycle=!0,U(new e.PlaneGeometry(1,1,192,1),u,1,D,3).name="azure-sweep-streaks",!0}function Jt(e){let{THREE:r,kind:u,variant:v,uniforms:U,lifeUniforms:m,materials:S,mesh:F,instanced:h,shader:D,output:T,cap:d}=e;if(u!==2||v!==9)return!1;let A=`
    uniform float uTime,uLifeStart,uLifeEnd;
    float bhGrowth(){return smoothstep(0.0,1.0,uLifeStart)*(1.0-smoothstep(.05,1.0,uLifeEnd));}
    float bhFade(){return smoothstep(0.0,.28,uLifeStart)*(1.0-smoothstep(.6,1.0,uLifeEnd));}
    vec3 bhCenter(){return vec3(0.0,1.5,0.0)*uSize;}
  `,c=`
    float bhHash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
    float bhNoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.0-2.0*f);
      return mix(mix(bhHash(i),bhHash(i+vec2(1,0)),f.x),mix(bhHash(i+vec2(0,1)),bhHash(i+vec2(1,1)),f.x),f.y);}
    float bhFbm(vec2 p){return bhNoise(p)*.57+bhNoise(p*2.03+17.0)*.28+bhNoise(p*4.11-9.0)*.15;}
    vec3 bhSpectrum(float t){return .5+.5*cos(6.283185*t+vec3(0.0,2.1,4.2));}
  `,E=`
    vec2 bhBackgroundOffset(vec2 uv,vec2 direction,float r,float spiral,float noise,vec2 radius,vec2 inset){
      const float BH_BACKGROUND_DISTORTION=5.0;
      vec2 tangent=vec2(-direction.y,direction.x);
      float bend=.48*pow(1.0-r,2.0)/max(r,.24);
      float shear=.045*sin(spiral*2.0+(noise-.5)*2.0)*pow(1.0-r,1.5);
      vec2 delta=(-direction*min(bend,.70)+tangent*shear)*BH_BACKGROUND_DISTORTION*radius*uDetail;
      float edge=max(0.0,min(min(uv.x-inset.x,1.0-inset.x-uv.x),min(uv.y-inset.y,1.0-inset.y-uv.y)));
      return delta*smoothstep(0.0,max(.015,length(delta)*1.25),edge);
    }
  `,me=`
    float bhHaloShape(float angle){
      float shapeNoise=bhFbm(vec2(cos(angle-uTime*.16),sin(angle-uTime*.16))*3.0);
      return .045*sin(angle*3.0-uTime*.32)+.008*sin(angle*5.0+uTime*.23)+.005*(shapeNoise-.5);
    }
    vec2 bhJoinPoint(float t,vec2 end){
      vec2 a=vec2(.97,.0),b=vec2(.77,.0),c=end+vec2(.16,-.18);
      float u=1.0-t;
      return u*u*u*a+3.0*u*u*t*b+3.0*u*t*t*c+t*t*t*end;
    }
    float bhJunction(vec2 q,float overhead){
      if(q.y<-.04||abs(q.x)<.30||overhead>=.999)return 0.0;
      float angle=q.x>0.0?.82:3.141593-.82;
      vec2 end=vec2(abs(cos(angle)),sin(angle))*.58*(1.0+bhHaloShape(angle));
      vec2 p=vec2(abs(q.x),q.y),last=bhJoinPoint(0.0,end);
      float distance=10.0,along=0.0;
      for(int i=1;i<=12;i++){
        float t=float(i)/12.0;vec2 next=bhJoinPoint(t,end),d=next-last;
        float h=clamp(dot(p-last,d)/max(dot(d,d),.000001),0.0,1.0);
        float candidate=length(p-last-d*h);
        if(candidate<distance){distance=candidate;along=(float(i)-1.0+h)/12.0;}
        last=next;
      }
      float width=mix(.018,.012,along),aa=max(fwidth(q.x),fwidth(q.y));
      float mask=1.0-smoothstep(width*.35,width+aa,distance);
      mask*=smoothstep(0.0,.12,along)*(1.0-smoothstep(.80,1.0,along));
      return mask*(.55+.45*pow(.5+.5*sin(along*24.0-uTime*1.2),2.0))*(1.0-overhead);
    }
  `,he=`
    // Periodic, advected brush coordinates. Neighbour cells contribute whole
    // strokes, so cell boundaries never cut a curved mark into rectangular chips.
    vec3 bhStrokeSeed(vec2 p){
      vec3 h=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
      h+=dot(h,h.yxz+33.33);
      return fract((h.xxy+h.yzz)*h.zyx);
    }
    vec3 bhBrushPaint(float r,float angle,float inner,float mask){
      float t=uTime*1.5;
      const float radialDensity=13.0;
      // Advect the spiral's radial coordinate too: inward motion must not
      // secretly add angular speed in one direction and subtract in the other.
      float flowRadius=r+t*.032;
      vec2 p=vec2((angle+log(flowRadius+.14)*1.6+t*mix(.8,-.8,inner))*16.0/6.283185,flowRadius*radialDensity);
      // Derivatives are measured before cell selection. Width is in radius
      // units, independent of angular density, stroke length and light intensity.
      float pixel=max(length(vec2(dFdx(p.y),dFdy(p.y)))/radialDensity,.0003);
      // Derivatives above remain uniform across neighbouring fragments.
      if(mask<=0.0 && pixel<.005)return vec3(0.0);
      float wash=0.0,shade=0.0,scratch=0.0;
      // Five independently seeded fields increase density without shortening
      // or widening the existing marks. Their coverage is combined, not added.
      for(int layer=0;layer<5;layer++){
        float field=float(layer);
        vec2 fieldPosition=p+vec2(field*1.37,field*.417);
        vec2 cell=floor(fieldPosition),local=fract(fieldPosition);
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
          vec2 offset=vec2(float(x),float(y));
          vec2 id=cell+offset;id.x=mod(id.x,16.0);
          id+=vec2(field*19.0,field*43.0);
          vec3 seed=bhStrokeSeed(id),shape=bhStrokeSeed(id+vec2(37.0,71.0));
          // These candidates had exactly zero coverage in the original field.
          if(shape.z<.28)continue;
          vec2 d=local-offset-seed.xy;
          float halfLength=mix(.07,.94,shape.x*shape.x);
          float u=d.x/halfLength;
          if(abs(u)>1.0)continue;
          // A single inward spiral follows each field's rotation. Randomness
          // changes its length and pitch magnitude, never its bend direction.
          float direction=mix(-1.0,1.0,inner);
          float pitch=-direction*mix(.009,.015,shape.y);
          float cross=d.y/radialDensity-d.x*pitch;
          // taper and grain never exceed one; include the complete AA fringe.
          if(abs(cross)>.006+pixel*.5)continue;
          float alongFlow=u*direction;
          float taper=pow(max(0.0,1.0-abs(u)),.65)*(1.0-.35*max(0.0,alongFlow));
          float width=mix(.0022,.006,seed.z*seed.z)*taper;
          // Longitudinal pigment grain stays attached to the mark; it never
          // resamples in time. Sparse gaps keep the result from becoming a ring.
          float grain=.82+.18*sin(u*16.0+shape.y*23.0)*sin(u*7.0+seed.z*31.0);
          float edge=abs(cross)-width*grain;
          float coverage=(1.0-smoothstep(-pixel*.5,pixel*.5,edge))*step(abs(u),1.0);
          coverage*=step(.28,shape.z);
          float split=abs(cross-width*.34)-width*.11;
          float dryGap=mix(1.0,smoothstep(-pixel*.22,pixel*.22,split),step(.68,seed.x));
          coverage*=dryGap;
          float pigment=.15+.55*seed.z+.12*sin(u*4.0+seed.x*9.0);
          if(coverage>wash){wash=coverage;shade=pigment;}
          scratch=max(scratch,coverage*step(.78,seed.y));
        }
      }
      return vec3(wash,shade,scratch);
    }
  `,J=`${A}${c}
    varying vec2 vDisk;varying vec3 vPoint,vCenter;
    varying vec4 vDiskScreen,vDiskCenterClip;varying vec2 vDiskRadius;
    void main(){
      vDisk=position.xy;float scale=uSize*max(.0001,bhGrowth());
      float r=length(position.xy),a=atan(position.y,position.x),spin=uTime*.72;
      vec2 flow=vec2(cos(a-spin/(r+.25)),sin(a-spin/(r+.25)))*r;
      float n=bhFbm(flow*2.7);
      // Keep a closed annulus: bounded radial scaling cannot fold across its centre.
      // Surface texture carries the fast infall; the silhouette moves more slowly.
      float ringShape=.045*sin(a*3.0-uTime*.32)+.025*sin(a*5.0+uTime*.23)+.015*(n-.5);
      float radius=r*(1.0+ringShape);
      float twist=.10*sin(a*3.0+r*1.8-uTime*.35)/(r+.3);
      vec2 disk=vec2(cos(a+twist),sin(a+twist))*radius;
      float thickness=position.z*(.34+.08*n);
      float lift=.06*sin(a*3.0-r*2.0+uTime*.32)*smoothstep(.7,1.7,r);
      float height=(thickness+lift)*.125;
      vec3 q=vec3(disk.x,height,disk.y)*scale;
      vPoint=(modelViewMatrix*vec4(bhCenter()+q,1.0)).xyz;
      vCenter=(modelViewMatrix*vec4(bhCenter(),1.0)).xyz;
      gl_Position=projectionMatrix*vec4(vPoint,1.0);
      vDiskScreen=gl_Position;vDiskCenterClip=projectionMatrix*vec4(vCenter,1.0);
      float projectedRadius=2.15*scale*length(modelViewMatrix[0].xyz)/max(.01,-vCenter.z);
      vDiskRadius=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*projectedRadius*.5;
    }`,X=`uniform float uSize;${A}${c}${he}
    uniform vec3 uColor;varying vec2 vDisk;varying vec3 vPoint,vCenter;
    void main(){
      float nearSide=dot(vPoint-vCenter,normalize(-vCenter));
      // Complementary depth weights remove the screen-wide hard split between
      // the native transmission capture and the foreground overlay.
      float frontWeight=smoothstep(-.45*uSize,.45*uSize,nearSide);
      #if BH_FRONT == 1
        float layerWeight=frontWeight;
      #else
        float layerWeight=1.0-frontWeight;
      #endif
      if(layerWeight<.0001)discard;
      float r=length(vDisk),a=atan(vDisk.y,vDisk.x),spin=uTime*.9;
      // Positive time in log-radius coordinates carries the pattern inward.
      // The changing angular speed stretches each stream as it approaches the core.
      float advected=a+log(r+.12)*2.4+spin;
      vec2 flow=vec2(cos(advected),sin(advected))*vec2(3.0,3.0);
      float n=bhFbm(flow+vec2(r*4.0+uTime*1.15,r*1.5)),large=bhFbm(flow*.55+r);
      float warped=r+5.0*((n-.5)*.055+sin(a*5.0-r*3.0+spin)*.016);
      float phase=advected*3.0+(n-.5)*3.0;
      float bands=pow(.5+.5*sin(phase),2.5);
      float fine=smoothstep(.38,.64,n);
      float envelope=smoothstep(.65,.88,r)*(1.0-smoothstep(2.05+large*.3,2.65,r));
      float torn=smoothstep(.12,.65,n)*(.3+.7*large);
      float hot=bands*(.55+.45*n);
      vec3 spectrum=bhSpectrum(warped*1.8+large*.7);
      vec3 color=mix(vec3(.02,.10,.9),spectrum*1.8,.7);
      color=mix(color,uColor,.18);
      color=mix(color,vec3(1.0,.97,.94)*2.8,smoothstep(.32,.82,hot));
      // Shared broken strokes carry through the outer disk and the inner halo.
      vec3 brush=bhBrushPaint(r/2.15,a,0.0,1.0);
      float ink=brush.z;
      float outerWeight=smoothstep(.68,.88,r);
      color*=mix(.55,1.0,step(.48,hot));

      float alpha=envelope*(.24+bands*.88+fine*.16)*torn*bhFade();
      if(alpha<.002)discard;
      // Light remains additive; ink also attenuates what is behind the disk,
      // so the bright lens cannot wash the outlines out.
      float inkCoverage=ink*outerWeight*envelope*bhFade()*.98;
      vec3 emission=color*2.4*uDetail*min(1.0,alpha)*(1.0-ink*outerWeight);
      // A hue-preserving highlight shoulder keeps pigment visible at default
      // intensity instead of clipping whole bands to white.
      emission/=1.0+max(emission.r,max(emission.g,emission.b))*1.2;
      float wash=brush.x*outerWeight*envelope*bhFade();
      vec3 pigment=mix(vec3(.008,.018,.055),mix(spectrum*.32,vec3(.08,.25,.40),.55),brush.y);
      // Coverage is geometric: bright HDR values must not inflate the edge.
      emission=mix(emission,pigment*(.75+.25*uDetail),wash)*(1.0-ink*outerWeight);
      inkCoverage=max(inkCoverage,wash*.98);
      emission*=layerWeight;inkCoverage*=layerWeight;
      gl_FragColor=vec4(emission+vec3(.002,.004,.012)*inkCoverage,inkCoverage);${T}
    }`,xe=new r.TorusGeometry(1.65,1,12,160);for(let te of[0,1]){let P=D(X,J,{},!0,{BH_FRONT:te});P.transparent=!!te,P.side=r.FrontSide,P.userData.ownLifecycle=!0,P.blending=r.CustomBlending,P.blendEquation=r.AddEquation,P.blendSrc=r.OneFactor,P.blendDst=r.OneMinusSrcAlphaFactor,F(te?xe.clone():xe,P,te?3:0).name=te?"black-hole-front-disk":"black-hole-rear-disk"}let K=new r.MeshPhysicalMaterial({transmission:1,roughness:0,metalness:0,transparent:!0,depthWrite:!1,side:r.FrontSide});K.uniforms={...U,...m},K.vertexShader=`uniform float uSize;${A}
    varying vec4 vScreen,vCenterClip;varying vec2 vRadius;varying float vLensInclination;
    void main(){
      float radius=2.15*uSize*max(.0001,bhGrowth());
      vec4 center=modelViewMatrix*vec4(bhCenter(),1.0);
      vec4 p=modelViewMatrix*vec4(bhCenter()+position*radius,1.0);
      vLensInclination=abs(dot(normalize(-center.xyz),normalize(modelViewMatrix[1].xyz)));
      vCenterClip=projectionMatrix*center;
      float worldScale=length(modelViewMatrix[0].xyz);
      float projectedRadius=radius*worldScale/max(.01,-center.z);
      vRadius=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*projectedRadius*.5;
      gl_Position=projectionMatrix*p;vScreen=gl_Position;
    }`,K.fragmentShader=`uniform float uSize,uDetail;${A}${c}${he}${E}${me}
    uniform vec3 uColor;uniform sampler2D transmissionSamplerMap;uniform vec2 transmissionSamplerSize;
    varying vec4 vScreen,vCenterClip;varying vec2 vRadius;varying float vLensInclination;
    void main(){
      float fade=bhFade();if(fade<.001||vCenterClip.w<=0.0)discard;
      vec2 uv=vScreen.xy/vScreen.w*.5+.5,center=vCenterClip.xy/vCenterClip.w*.5+.5;
      vec2 radius=max(abs(vRadius),vec2(.00001));vec2 q=(uv-center)/radius;
      float r=length(q);if(r>=1.0)discard;
      float angle=atan(q.y,q.x),spin=uTime*.8;
      vec2 direction=q/max(r,.0001);
      float spiral=angle+2.6*log(r+.13)+spin;
      vec2 flow=vec2(cos(spiral),sin(spiral));
      float n=bhFbm(flow*4.0+vec2(r*8.0+uTime*.9,r*3.0));
      float large=bhFbm(vec2(cos(angle-spin*.4),sin(angle-spin*.4))*3.0);
      // One angular deformation shared by both annuli. Radius remains monotonic,
      // so neither ring can fold, branch, cross its neighbour or reach the black core.
      float ringShape=bhHaloShape(angle);
      float warped=r/(1.0+ringShape);
      vec2 inset=.5/max(transmissionSamplerSize,vec2(1.0));
      vec2 delta=bhBackgroundOffset(uv,direction,r,spiral,n,radius,inset);
      vec3 background=texture2D(transmissionSamplerMap,clamp(uv+delta,inset,1.0-inset)).rgb;
      float aa=max(fwidth(r),.0005),horizon=1.0-smoothstep(.275-aa,.275+aa,r);
      vec3 color=mix(background,vec3(0.0),horizon);
      float stream=pow(.5+.5*sin(spiral*3.0+(n-.5)*2.6),3.0);
      float corona=exp(-pow((warped-.50)/(.065+large*.02),2.0));
      // Avoid a second, evenly spaced radial stripe pattern underneath the brush.
      float filaments=.65+.35*stream;
      float continuity=.55+.45*stream;
      float inner=exp(-pow((warped-.35)/.016,2.0))*continuity;
      float fringe=exp(-pow((warped-.58)/.055,2.0))*continuity;
      vec3 cool=vec3(.018,.075,1.0),spectrum=bhSpectrum(warped*9.0+large*.8+n*.4);
      vec3 energy=vec3(1.0,.98,.96)*corona*filaments*continuity*(1.4+large);
      energy+=spectrum*fringe*1.9;
      energy+=cool*(exp(-abs(warped-.51)*8.0)*.38+exp(-abs(warped-.30)*38.0)*.24)*(.4+.6*stream);
      energy+=mix(uColor,vec3(1.0),.8)*inner*1.6;
      float stableRim=exp(-pow((r-.284)/max(.0018,aa*.65),2.0));
      const float BH_COLOR_JOIN=1.0;
      float junction=bhJunction(q,smoothstep(.40,.92,vLensInclination))*BH_COLOR_JOIN;
      vec3 joiningLight=mix(spectrum,uColor,.08)*junction*1.1;
      vec3 glow=(energy+joiningLight)*uDetail;
      glow/=1.0+max(glow.r,max(glow.g,glow.b))*1.2;
      color+=glow*smoothstep(.287,.32,r);
      color+=mix(uColor,vec3(1.0),.8)*stableRim*1.3*uDetail*(1.0-horizon);
      // Keep the pigment on circular flow coordinates; silhouette turbulence
      // must not bend individual strokes into radial hooks.
      float brushZone=smoothstep(.30,.34,r)*(1.0-smoothstep(.60,.68,warped));
      vec3 haloBrush=bhBrushPaint(r,angle,1.0,brushZone);
      vec3 pigment=mix(vec3(.008,.018,.055),mix(spectrum*.32,vec3(.08,.25,.40),.55),haloBrush.y);
      color=mix(color,pigment*(.75+.25*uDetail),haloBrush.x*brushZone);
      float innerInk=haloBrush.z*brushZone;
      color=mix(color,vec3(.002,.004,.012),innerInk*.98);
      float alpha=fade*(1.0-smoothstep(.91,1.0,r));
      gl_FragColor=vec4(color,alpha);${T}
    }`,K.onBeforeCompile=te=>{Object.assign(te.uniforms,K.uniforms),te.vertexShader=K.vertexShader,te.fragmentShader=K.fragmentShader,K.userData.transmissionUniforms=te.uniforms},K.customProgramCacheKey=()=>K.vertexShader+`
`+K.fragmentShader,K.userData.ownLifecycle=!0,S.add(K),F(new r.SphereGeometry(1,64,40),K,1).name="black-hole-lens";let we=D(`uniform float uSize;${A}
    uniform vec3 uColor;varying vec2 vUv;varying float vAlpha;
    varying vec4 vParticleScreen,vParticleCenter;varying vec2 vParticleRadius;
    void main(){vec2 q=vUv*2.0-1.0;float glow=exp(-dot(q,q)*5.0)*(1.0-smoothstep(.5,1.0,length(q)));
      vec2 screen=vParticleScreen.xy/vParticleScreen.w*.5+.5;
      vec2 center=vParticleCenter.xy/vParticleCenter.w*.5+.5;
      float coreRadius=length((screen-center)/max(abs(vParticleRadius),vec2(.00001)));
      float alpha=min(1.0,glow*2.0)*vAlpha*smoothstep(.285,.31,coreRadius);if(alpha<.002)discard;
      gl_FragColor=vec4(vec3(1.6)*uDetail,alpha);${T}
    }`,`${A}
    attribute vec4 seed;varying vec2 vUv;varying float vAlpha;
    varying vec4 vParticleScreen,vParticleCenter;varying vec2 vParticleRadius;
    // Preserve the front-facing lensed arch. As the viewer moves above the
    // disk, blend onto its circular rim rather than keeping a raised arch.
    vec3 bhParticlePath(float age,vec3 right,vec3 toward,float overhead){
      float a=age*6.283185;
      float r=mix(2.65+seed.y*.30,.38,smoothstep(.48,1.0,age));
      float rear=max(0.0,sin(a));
      float hemisphere=seed.z<.5?-1.0:1.0;
      float lift=pow(rear,1.35)*r*.52*hemisphere;
      float depth=-sin(a)*r*mix(1.0,.18,smoothstep(0.0,.35,rear));
      vec3 arch=right*(-cos(a)*r*mix(1.0,.72,smoothstep(0.0,.75,rear)))+toward*depth+vec3(0.0,lift+(seed.z-.5)*.07*(1.0-age),0.0);
      float rimRadius=2.45+seed.y*.15;
      // Both paths share an angular basis so intermediate views cannot
      // collapse the orbit by blending two opposite directions.
      vec3 rim=right*(-cos(a)*rimRadius)+toward*(-sin(a)*rimRadius)+vec3(0.0,(seed.z-.5)*.025,0.0);
      return mix(arch,rim,overhead);
    }
    void main(){
      float age=fract(seed.x+uTime*(.11+seed.w*.04));
      float scale=uSize*max(.0001,bhGrowth());
      vec3 eye=-modelViewMatrix[3].xyz;
      vec3 localEye=vec3(dot(eye,modelViewMatrix[0].xyz)/dot(modelViewMatrix[0].xyz,modelViewMatrix[0].xyz),
        dot(eye,modelViewMatrix[1].xyz)/dot(modelViewMatrix[1].xyz,modelViewMatrix[1].xyz),
        dot(eye,modelViewMatrix[2].xyz)/dot(modelViewMatrix[2].xyz,modelViewMatrix[2].xyz));
      vec3 viewOffset=localEye-bhCenter();
      float overhead=smoothstep(.40,.92,abs(viewOffset.y)/max(length(viewOffset),.0001));
      // Project the camera's right axis onto the disk. Unlike the eye's
      // horizontal position this remains defined directly above the center.
      vec3 right=vec3(modelViewMatrix[0].x/dot(modelViewMatrix[0].xyz,modelViewMatrix[0].xyz),0.0,
        modelViewMatrix[2].x/dot(modelViewMatrix[2].xyz,modelViewMatrix[2].xyz));
      right=length(right)>.0001?normalize(right):vec3(1.0,0.0,0.0);
      vec3 toward=vec3(-right.z,0.0,right.x);
      vec3 q=bhParticlePath(age,right,toward,overhead);
      vec3 tangent=bhParticlePath(min(.9999,age+.001),right,toward,overhead)-bhParticlePath(max(0.0,age-.001),right,toward,overhead);
      vec4 mv=modelViewMatrix*vec4(bhCenter()+q*scale,1.0);
      vec2 along=normalize((modelViewMatrix*vec4(tangent,0.0)).xy+vec2(.00001));
      mv.xy+=(along*position.x*(.035+.125*seed.w)+vec2(-along.y,along.x)*position.y*.007)*scale*length(modelViewMatrix[0].xyz);
      vUv=uv;vAlpha=smoothstep(0.0,.07,age)*(1.0-smoothstep(.94,1.0,age))*bhFade();
      gl_Position=projectionMatrix*mv;vParticleScreen=gl_Position;
      vec4 center=modelViewMatrix*vec4(bhCenter(),1.0);vParticleCenter=projectionMatrix*center;
      float projectedRadius=2.15*scale*length(modelViewMatrix[0].xyz)/max(.01,-center.z);
      vParticleRadius=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*projectedRadius*.5;
    }`,{},!0);we.transparent=!0,we.userData.ownLifecycle=!0,h(new r.PlaneGeometry(1,1),d,1,we,4).name="black-hole-infall";let ue=new r.MeshPhysicalMaterial({transmission:1,roughness:0,metalness:0,transparent:!0,depthWrite:!1,side:r.FrontSide});return ue.uniforms={...U,...m},ue.vertexShader=`uniform float uSize;${A}
    varying vec3 vLensPoint,vLensEye;
    varying vec4 vDiskScreen,vDiskCenterClip;varying vec2 vDiskRadius;
    void main(){
      const vec3 axes=vec3(3.05,.58,3.05);
      float scale=uSize*max(.0001,bhGrowth());
      vec3 eye=-modelViewMatrix[3].xyz;
      vec3 localEye=vec3(dot(eye,modelViewMatrix[0].xyz)/dot(modelViewMatrix[0].xyz,modelViewMatrix[0].xyz),
        dot(eye,modelViewMatrix[1].xyz)/dot(modelViewMatrix[1].xyz,modelViewMatrix[1].xyz),
        dot(eye,modelViewMatrix[2].xyz)/dot(modelViewMatrix[2].xyz,modelViewMatrix[2].xyz));
      vLensPoint=position/axes;vLensEye=(localEye-bhCenter())/(axes*scale);
      vec4 center=modelViewMatrix*vec4(bhCenter(),1.0);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(bhCenter()+position*scale,1.0);
      vDiskScreen=gl_Position;vDiskCenterClip=projectionMatrix*center;
      float projectedRadius=2.15*scale*length(modelViewMatrix[0].xyz)/max(.01,-center.z);
      vDiskRadius=vec2(projectionMatrix[0][0],projectionMatrix[1][1])*projectedRadius*.5;
    }`,ue.fragmentShader=`uniform float uSize,uDetail;${A}${c}${E}
    uniform sampler2D transmissionSamplerMap;uniform vec2 transmissionSamplerSize;
    varying vec3 vLensPoint,vLensEye;varying vec4 vDiskScreen,vDiskCenterClip;varying vec2 vDiskRadius;
    void main(){
      float fade=bhFade();if(fade<.001||vDiskCenterClip.w<=0.0)discard;
      // Ray distance in unit-sphere space gives a continuous convex footprint.
      // There is no annular hole or angular deformation of the silhouette.
      vec3 ray=normalize(vLensPoint-vLensEye);
      float r=clamp(length(cross(vLensPoint,ray)),0.0,1.0);
      float coverage=(1.0-smoothstep(.96,1.0,r))*fade;
      if(coverage<.001)discard;
      vec2 uv=vDiskScreen.xy/vDiskScreen.w*.5+.5;
      vec2 center=vDiskCenterClip.xy/vDiskCenterClip.w*.5+.5;
      vec2 radius=max(abs(vDiskRadius),vec2(.00001));
      vec2 q=(uv-center)/radius,direction=q/max(length(q),.0001);
      float angle=atan(q.y,q.x);
      float spiral=angle+2.6*log(r+.13)+uTime*.8;
      float noise=bhFbm(vec2(cos(spiral),sin(spiral))*4.0+vec2(r*8.0+uTime*.9,r*3.0));
      // Halve outer displacement, retaining its footprint and smooth rim.
      // The central lens renders afterwards and protects the black horizon.
      float fieldDistance=mix(.25,.80,r*r);
      vec2 inset=.5/max(transmissionSamplerSize,vec2(1.0));
      vec2 delta=bhBackgroundOffset(uv,direction,fieldDistance,spiral,noise,radius,inset)*.5*(1.0-smoothstep(.85,1.0,r));
      vec3 background=texture2D(transmissionSamplerMap,clamp(uv+delta,inset,1.0-inset)).rgb;
      gl_FragColor=vec4(background,coverage);${T}
    }`,ue.onBeforeCompile=te=>{Object.assign(te.uniforms,ue.uniforms),te.vertexShader=ue.vertexShader,te.fragmentShader=ue.fragmentShader,ue.userData.transmissionUniforms=te.uniforms},ue.customProgramCacheKey=()=>ue.vertexShader+`
`+ue.fragmentShader,ue.userData.ownLifecycle=!0,S.add(ue),F(new r.SphereGeometry(1,96,48).scale(3.05,.58,3.05),ue,0).name="black-hole-outer-lens",!0}function Zt(e,r={}){let u=e.kind,v=e.variant,U={"0:3":3,"1:1":4,"1:3":6,"3:1":12,"3:3":9,"3:4":5,"2:4":9,"2:5":3,"2:6":4,"2:7":3,"3:7":10,"2:8":7,"3:8":13,"7:0":7,"7:1":4,"1:5":9,"3:9":14,"3:10":9,"1:6":8}[`${u}:${v}`]??1,m=e.renderStyle==="toon"&&(u===3||u===4),S=e.id==="golden-chain-rain"?512:Math.min(u===5?128:1024,Math.max(1,e.maxParticles)),F=new l.Group;F.name=e.id;let h={...e.id==="golden-chain-rain"?{spriteChains:!0}:{},color:e.color,size:e.sizeRange?.default??1,density:e.defaultDensity??.5,speed:1,detail:e.detailRange?.default??1,...e.quantity?{quantity:e.quantity.default}:{},...e.spread?{spread:e.spread.default}:{},...e.crackBloomSpread?{crackBloomSpread:e.crackBloomSpread.default}:{},...e.crackBloom?{crackBloom:e.crackBloom.default}:{},...e.textureDensity?{textureDensity:e.textureDensity.default}:{},...e.panelCount?{panelCount:e.panelCount.default}:{},...r},D=0,T=!1,d=0,A=null,c=0,E=new l.Vector3(1,0,0),me=new l.Vector3(1,0,0),he=new l.Vector3,J=new Set,X=new Set,xe=[],K=[],we=e.id==="billowing-airburst"?{seed:Math.random()*4294967296>>>0,reset:null}:null,ue=[],te=[],P=[];function z(i,k="xyz",B=0){return ue.push({object:i,axes:k,pivot:B,scale:i.scale.clone(),position:i.position.clone()}),i}let b={uTime:{value:0},uColor:{value:new l.Color},uCrackBloomSpread:{value:e.crackBloomSpread?.default??1},uCrackBloom:{value:e.crackBloom?.default??.15},uSpriteChains:{value:0},uTextureDensity:{value:e.textureDensity?.default??1},uPanelCount:{value:e.panelCount?.default??0},uQuantity:{value:U},uSpread:{value:1},uStretch:{value:1},uSize:{value:1},uDetail:{value:1},uDensity:{value:.5}},V={0:[.35,.8],1:[v===2?1.6:.4,.6],2:[.7,1],4:[1.1,1.4],5:[.5,1.2]},W=e.burst?[e.duration*.1,e.duration*.45]:V[u]??[.3,.8],N={start:Math.max(.001,Number(e.lifecycle?.start)||W[0]),end:Math.max(.001,Number(e.lifecycle?.end)||W[1])};Number.isFinite(e.lifecycle?.hitEnd)&&e.lifecycle.hitEnd>0&&(N.hitEnd=e.lifecycle.hitEnd);let G="starting",Z=0,I=-1,ae=1,se=!1,Q={uLifeStage:{value:0},uLifeStart:{value:0},uLifeEnd:{value:0},uLifeOrigin:{value:1},uStopTime:{value:-1},uEndDuration:{value:N.end},uImpact:{value:0},uImpactAge:{value:0},uImpactProgress:{value:0},uEmitterTime:{value:0}},De=new l.Matrix4,Ie=new l.Matrix4,qe=-1,je=null,Qe=`
    uniform float uLifeStage,uLifeStart,uLifeEnd,uLifeOrigin;
    uniform mat4 uClipToGroup,uGroupToClip;
    varying vec3 vStagePosition;varying float vStagePart;
    vec3 stageShape(vec3 p,float s,float e,float part){
      float grow=s*s*(3.0-2.0*s),curl=(1.0-grow);
      #if KIND == 0
        float tail=1.0-smoothstep(-1.4,.25,p.x);
        #if VARIANT == 0
          p.yz*=mix(.22,1.0,grow);p.x=mix(p.x*.38-.16,p.x,grow);
          p.y+=sin(p.x*4.5+s*7.0)*curl*.15;
        #elif VARIANT == 1
          p.x*=mix(1.3,1.0,grow);p.yz*=mix(.08,1.0,grow);
        #elif VARIANT == 2 || VARIANT == 4
          float assemble=ceil((atan(p.z,p.y)+3.14159)*3.0)*.028;
          p.yz*=1.0+curl*(.8+assemble);p.x-=curl*(.2+assemble);
        #elif VARIANT == 3
          p.yz*=1.0+curl*.8;p.x+=sin(p.y*7.0)*curl*.4;
        #elif VARIANT == 5
          p.z+=sin(p.x*4.0)*curl*.75;p.x-=curl*.5;
        #else
          p.yz*=1.0+curl*.85;float turn=curl*2.4;
          p.yz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.yz;
        #endif
        p.x-=e*tail*1.6;p.yz*=1.0-e*.75;
      #elif KIND == 1
        // Range is revealed in fragments; endpoints never change coordinates.
        p.yz*=mix(.35,1.0,grow)*(1.0-e*.7);
      #elif KIND == 2
        float r=length(p.xz),a=atan(p.z,p.x);
        float cell=floor((a+3.14159)*3.0);float stagger=smoothstep(.04+fract(part*.37+cell*.13)*.2,.9,e);
        #if VARIANT == 0
          p.y+=curl*(.15+sin(a*5.0)*.08);float returnTime=smoothstep(.0,.72,e);float turn=returnTime*.8;p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;p.xz*=1.0-returnTime*.95;p.y=mix(p.y,.06,returnTime)+sin(returnTime*3.14159)*.32;
        #elif VARIANT == 1
          p.y*=grow*(1.0-stagger*.8);p.y+=sin(stagger*3.14159)*.16;p.xz*=1.0+stagger*.1;
        #elif VARIANT == 2
          vec2 cellCenter=(floor(p.xz*2.5)+.5)/2.5;vec2 local=p.xz-cellCenter;float tumble=stagger*(1.0+fract(cell*.71)*2.0);p.xz=cellCenter*(1.0+stagger*.65)+local*cos(tumble);p.y+=local.x*sin(tumble)+sin(stagger*3.14159)*(.25+fract(cell*.71)*.45)-stagger*stagger*.35;p.xz*=mix(.7,1.0,grow);
        #elif VARIANT == 3
          p.y*=grow;float release=smoothstep(fract(cell*.37)*.2,.72,e);p*=1.0+release*.4;p.y+=release*(.12+max(0.0,p.y)*.4);
        #elif VARIANT == 4
          p.y*=grow;p.xz*=1.0+stagger*.32;p.y-=stagger*stagger*max(0.0,p.y)*.9;p.x+=sin(part*3.1)*stagger*.18;
        #elif VARIANT == 5
          p.y*=grow;float release=smoothstep(.02+fract(part*.31)*.2,.72,e);float loosen=release*(.4+max(0.0,p.y)*.7);p.xz+=vec2(cos(part*2.4),sin(part*2.4))*loosen;p.y+=sin(release*3.14159)*.28-release*release*.55;
        #elif VARIANT == 6
          float height=max(0.0,p.y);float retract=smoothstep(.0,.9,e);float bend=retract*height*2.1;float turn=curl*2.7+retract*.4;
          p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;p.xz*=1.0-retract*.3;p.xz+=vec2(cos(a),sin(a))*(cos(bend)-1.0)*height*.45;
          p.y=grow*(height*cos(bend)*(1.0-retract*.5)+min(p.y,0.0));
        #elif VARIANT == 7
          float slide=smoothstep(.04+(.5+.5*sin(a*3.0))*.25,.9,e);p.y*=grow*(1.0-slide);p.y+=sin(slide*3.14159)*(.08+.06*sin(a*2.0));p.xz*=1.0-slide*.83;
        #else
          float pop=smoothstep(.08+fract(part*.41)*.25,.65+fract(part*.41)*.25,e);p.y*=grow*(1.0-pop*.85);p.xz*=mix(.55,1.0,grow)*(1.0+sin(pop*3.14159)*.65);
        #endif
      #elif KIND == 3
        float radius=length(p.xz),angle=atan(p.z,p.x);
        #if VARIANT == 2
          float crest=sin(radius*5.0-e*5.0+sin(angle*5.0));p.y+=crest*sin(e*3.14159)*.18;p.xz*=1.0+e*.12;
        #elif VARIANT == 4
          float h=max(0.0,p.y+1.3);p.z+=sin(h*4.0-e*6.0)*e*.4;p.y+=cos(h*3.5-e*5.0)*e*.24;p.x*=1.0+e*.2;
        #elif VARIANT == 5
          p.x+=sin(p.y*25.0+floor(e*17.0))*e*.07;p.z+=sin(p.y*18.0-floor(e*13.0))*e*.06;
        #elif VARIANT == 6
          float h=max(0.0,p.y+1.3);float roll=e*3.8+radius*2.0;p.y+=sin(roll)*h*.7;p.xz*=1.0+sin(roll)*h*.15;
        #elif VARIANT == 7
          float ray=length(p);p*=1.0-e*.22;p.y+=sin(ray*7.0+e*8.0)*e*.04;
        #endif
      #elif KIND == 4
        float h=clamp((p.y+1.4)/3.4,0.0,1.0);
        // \u5927\u7BC4\u570D\u6372\u6D41\u5411\u5167\u805A\u650F\uFF1B\u6B63\u5E38\u6301\u7E8C\u53CA\u6536\u5C3E\uFF08s=1\uFF09\u4FDD\u6301\u539F\u4F86\u7684\u8B8A\u5F62\u3002
        float gather=curl*(1.0-smoothstep(0.0,.6,e));
        p.y=-1.4+(p.y+1.4)*(1.0+gather*.10);
        float turn=gather*(1.0-h)*.55-e*.45;p.xz=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p.xz;p.xz*=1.0+gather*.45+e*.18;
        #if VARIANT == 1
          p.y=max(-1.38,p.y-e*e*h*.7);
        #endif
      #elif KIND == 5
        #if VARIANT == 1
          p.xz*=mix(.18,1.0,grow)*(1.0+e*.18);
        #else
          p.y=-1.4+(p.y+1.4)*mix(.2,1.0,grow);
        #endif
      #endif
      return p;
    }
  `,Ke=`
    uniform float uLifeStage,uLifeStart,uLifeEnd,uLifeOrigin,uImpact;
    varying vec3 vStagePosition;varying float vStagePart;
    float phaseCoverage(vec3 p){
      float s=uLifeStart,e=uLifeEnd;
      float a=atan(p.z,p.x),r=length(p.xz);
      float start=1.0,end=1.0;
      #if KIND == 0
        #if VARIANT == 0
          float curl=sin(p.x*6.0+p.y*5.0+s*9.0)*.06;
          start=smoothstep(0.0,.18,s)*smoothstep(-.12,.12,s-(.15+clamp(-p.x,0.0,3.0)*.2+curl));
        #elif VARIANT == 1
          start=smoothstep(.0,.12,s)*smoothstep(-.1,.1,s-abs(p.x)*.24);
        #elif VARIANT == 2 || VARIANT == 4
          start=smoothstep(-.08,.08,s-(.12+fract(atan(p.z,p.y)*1.7)*.56));
        #elif VARIANT == 3
          start=smoothstep(-.12,.12,s-(.1+fract(p.x*.8+p.y)*.55));
        #elif VARIANT == 5
          start=smoothstep(-.13,.13,s-(.15+clamp(-p.x,0.0,2.0)*.25));
        #else
          start=smoothstep(-.13,.13,s-(.1+fract(atan(p.z,p.y)*.5-p.x*.3)*.6));
        #endif
        end=1.0-smoothstep(0.0,uImpact>.5?.28:.9,e);
      #elif KIND == 1
        float x=clamp((p.x+2.4)/4.8,0.0,1.0);
        start=smoothstep(-.08,.08,s*1.16-.08-x);
        end=smoothstep(-.14,.05,x-e*1.22+.12)*(1.0-smoothstep(.78,1.0,e));
      #elif KIND == 2
        float pattern=0.0;
        #if VARIANT == 0
          pattern=.1+r*.25+sin(a*5.0)*.08;
        #elif VARIANT == 1
          pattern=.12+fract(a/6.28318*5.0)*.22+r*.2;
        #elif VARIANT == 2
          pattern=.1+r*.25+abs(sin(a*3.0))*.1;
        #elif VARIANT == 3
          pattern=.12+max(abs(p.x),abs(p.z))*.27+max(0.0,p.y)*.18;
        #elif VARIANT == 4
          pattern=.1+fract(floor(p.x*3.0)+floor(p.z*3.0)*.38)*.35+max(0.0,p.y)*.2;
        #elif VARIANT == 5
          pattern=.14+fract(a/6.28318*3.0)*.3+max(0.0,p.y)*.2;
        #elif VARIANT == 6
          pattern=.08+r*.18+max(0.0,p.y)*.25;
        #elif VARIANT == 7
          pattern=.1+(1.7-r)*.25+abs(sin(a*1.5))*.12;
        #else
          pattern=.12+r*.2+sin(a*3.0)*.1;
        #endif
        pattern=clamp(pattern,.08,.75);
        start=smoothstep(-.08,.08,s-pattern);
        end=1.0-smoothstep(-.12,.12,e-(.18+pattern*.75));
        #if VARIANT == 0
          end=1.0-smoothstep(.64,.98,e);
        #elif VARIANT == 5 || VARIANT == 6 || VARIANT == 7
          end=1.0-smoothstep(.55,.98,e);
        #endif
        if(e>0.0){
          #if VARIANT == 1
            float ash=.5+.5*sin(p.x*31.0+p.z*23.0+sin(p.x*17.0)*3.0);end*=smoothstep(e*.7-.1,e*.7+.12,ash);
          #elif VARIANT == 3
            float sector=fract(a*1.4324);float gap=smoothstep(.03,.38,e)*.22;end*=smoothstep(gap,gap+.025,sector)*(1.0-smoothstep(1.0-gap-.025,1.0-gap,sector));
          #elif VARIANT == 2 || VARIANT == 4
            vec2 tile=abs(fract(p.xz*2.5)-.5);float crack=max(tile.x,tile.y);end*=1.0-smoothstep(.5-e*.25,.51-e*.25,crack);
          #elif VARIANT == 7
            float grain=.5+.5*sin(p.x*19.0+sin(p.z*15.0)*2.0);end*=mix(1.0,smoothstep(e*.65-.12,e*.65+.15,grain),smoothstep(.5,.9,e));
          #elif VARIANT == 8
            float pop=smoothstep(.08+fract(vStagePart*.41)*.25,.65+fract(vStagePart*.41)*.25,e);end*=1.0-smoothstep(.015,.08,max(0.0,p.y)-(.9-pop*1.5));
          #endif
        }
      #elif KIND == 3
        if(e>0.0){
          #if VARIANT == 2
            float breakUp=.5+.5*sin(a*7.0+sin(a*3.0)+p.y*5.0);end=smoothstep(e*.6-.1,e*.6+.12,breakUp);
          #elif VARIANT == 4
            float flame=.5+.5*sin(p.x*7.0+sin(p.y*5.0-e*9.0)*2.0+p.z*3.0);end=smoothstep(e*.82-.08,e*.82+.09,flame);
          #elif VARIANT == 5
            float segment=floor(p.y*3.0);float discharge=.5+.5*sin(segment*4.7+floor(e*13.0)*2.9);end=mix(smoothstep(.32,.55,discharge)*(1.0-smoothstep(.1,.55,e)),1.0,1.0-smoothstep(-.9,-.3,p.y));
          #elif VARIANT == 6
            float foam=.5+.5*sin(a*11.0+sin(p.y*9.0+e*8.0)+r*4.0);end=smoothstep(e*.88-.08,e*.88+.12,foam);
          #elif VARIANT == 7
            float ray=length(p);float streak=.5+.5*sin(a*9.0+floor(e*9.0)*2.4);end=1.0-smoothstep((1.0-e)*3.0+.2,(1.0-e)*3.0+.5,ray);end*=mix(.2,1.0,streak);
          #endif
        }
      #elif KIND == 4
        float h=clamp((p.y+1.4)/3.4,0.0,1.0);
        start=smoothstep(0.0,.13,s);
        end=1.0-smoothstep(.45,1.0,e);
      #elif KIND == 5
        start=smoothstep(.0,.25,s);
        end=1.0-smoothstep(.35,1.0,e);
      #endif
      return start*end;
    }
  `;function Ve(){if(!(e.burst&&!(u===3&&v===2))){for(let i of X){if(i.userData.ownLifecycle)continue;u===0&&!i.transparent&&P.push(i);let k=i.vertexShader.includes("attribute float aPhase")?"aPhase":i.vertexShader.includes("attribute vec4 seed")?"seed.x*37.0":"0.0";u===2&&[0,2,3,5,6,7,8].includes(v)&&(i.vertexShader=i.vertexShader.replace(/\buTime\b/g,"uEmitterTime"),i.fragmentShader=i.fragmentShader.replace(/\buTime\b/g,"uEmitterTime"));let B=i.vertexShader.replace(/void\s+main\s*\(\s*\)/,"void steadyMain()"),H=i.fragmentShader.replace(/void\s+main\s*\(\s*\)/,"void steadyMain()");i.uniforms={...i.uniforms,...Q,uClipToGroup:{value:De},uGroupToClip:{value:Ie}},i.vertexShader=Qe+B+`
        void main(){steadyMain();vStagePosition=vec3(0.0);vStagePart=${k};if(uLifeStage==1.0)return;
          vec4 p=uClipToGroup*gl_Position;p/=p.w;vStagePosition=p.xyz;
          gl_Position=uGroupToClip*vec4(stageShape(p.xyz,uLifeStart,uLifeEnd,vStagePart),1.0);
        }`,i.fragmentShader=Ke+H+`
        void main(){steadyMain();if(uLifeStage==1.0)return;
          float coverage=phaseCoverage(vStagePosition);
          if(coverage<.004)discard;gl_FragColor.a*=coverage;
          #if KIND == 1 && VARIANT == 4
            float radius=length(vStagePosition.yz);float core=1.0-smoothstep(.04,.22,radius);float atEnd=smoothstep(1.65,2.05,abs(vStagePosition.x));
            float petal=floor((atan(vStagePosition.z,vStagePosition.y)+3.14159)*.955);float release=smoothstep(.15+fract(petal*.381)*.3,.85,uLifeEnd);
            gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(1.0,.97,.81),core*.75);
            gl_FragColor.a*=mix(.55+.45*core,1.0-release,atEnd);
            gl_FragColor.a*=1.0-atEnd*smoothstep(.35,.9,uLifeEnd)*smoothstep(.05,.55,radius);
          #elif KIND == 2 && VARIANT == 1
            gl_FragColor.rgb*=1.0-uLifeEnd*.75;
          #elif KIND == 4 && VARIANT == 2
            gl_FragColor.rgb*=1.0-uLifeEnd*.6;
          #elif KIND == 3 && VARIANT == 6
            gl_FragColor.rgb=mix(gl_FragColor.rgb,vec3(.8,.94,1.0),uLifeEnd*.65);
          #endif
        }`}if(u===2){for(let i of F.children)if(i.geometry.type==="PlaneGeometry"){let k=i.geometry,B=k.parameters,H=new l.PlaneGeometry(B.width,B.height,24,24),g=new l.BufferGeometry,$=k.attributes.position.count;for(let ye of["position","normal","uv"])g.setAttribute(ye,new l.Float32BufferAttribute([...k.attributes[ye].array,...H.attributes[ye].array],k.attributes[ye].itemSize));g.setIndex([...k.index.array,...Array.from(H.index.array,ye=>ye+$)]),te.push({geometry:g,steady:k.index.count,transition:H.index.count}),i.geometry=g,J.delete(k),k.dispose(),H.dispose(),J.add(g)}}for(let i of F.children)i.onBeforeRender=(k,B,H)=>{G!=="active"&&((qe!==k.info.render.frame||je!==H)&&(Ie.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse).multiply(F.matrixWorld),De.copy(Ie).invert(),qe=k.info.render.frame,je=H),i.material.uniformsNeedUpdate=!0)}}}let re=`
    float hash(vec2 p) { return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453); }
    float noise2(vec2 p) {
      vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
      return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
    }
    float fbm(vec2 p) { return noise2(p)*0.57+noise2(p*2.07+3.1)*0.29+noise2(p*4.13-1.7)*0.14; }
    float band(float x,float width) { return 1.0-smoothstep(width,width+0.004,abs(x)); }
    #define PI 3.14159265359
  `,Fe=`
    float toonStep(float edge,float x){float aa=max(fwidth(x),.008);return smoothstep(edge-aa,edge+aa,x);}
    vec3 toonShade(vec3 tint,float light){
      vec3 c=mix(tint*.28,tint*1.08,toonStep(.40,light));
      return mix(c,mix(tint,vec3(1.0),.53)*1.15,toonStep(.69,light));
    }
  `,O=`
    vec3 noiseGradient(vec2 p){
      vec2 i=floor(p),f=fract(p),u=f*f*(3.0-2.0*f),du=6.0*f*(1.0-f);
      float a=hash(i),b=hash(i+vec2(1,0)),c=hash(i+vec2(0,1)),d=hash(i+vec2(1,1));
      return vec3(mix(mix(a,b,u.x),mix(c,d,u.x),u.y),du.x*mix(b-a,d-c,u.y),du.y*mix(c-a,d-b,u.x));
    }
    vec3 curlFlow(vec3 p,float t){
      // A=(N(y,z),N(z,x),N(x,y)) \u7684\u89E3\u6790 curl\uFF1B\u6240\u6709\u5143\u4EF6\u53D6\u6A23\u540C\u4E00\u7A7A\u9593\u3002
      vec3 ax=noiseGradient(p.yz+vec2(7.3-t*0.22,1.7+t*0.11));
      vec3 ay=noiseGradient(p.zx+vec2(13.1+t*0.13,5.4-t*0.19));
      vec3 az=noiseGradient(p.xy+vec2(2.9-t*0.16,17.2+t*0.14));
      return vec3(az.z-ay.y,ax.z-az.y,ay.z-ax.y)*0.65;
    }
  `,ze=`
    vec3 flameErosion(vec2 uv,float t,float seed){
      vec2 p=vec2(uv.x+uv.y*0.65,uv.y);
      float warp=noise2(p*vec2(3.1,2.7)+vec2(seed,t*-0.31));
      p.x+=(warp-0.5)*0.6;
      float broad=noise2(p*vec2(4.0,2.2)+vec2(seed*3.7,-t*0.85));
      float fine=noise2(p*vec2(10.5,5.0)+vec2(seed*7.1,-t*1.35));
      float erosion=broad*0.72+fine*0.28;
      float interior=1.0-abs(uv.x*2.0-1.0);
      float shape=interior-(1.0-erosion)*0.67;
      float aa=max(fwidth(shape)*0.8,0.018);
      float mask=smoothstep(-aa,aa+0.07,shape);
      float heat=clamp(shape*0.9+broad*0.25,0.0,1.0);
      float edge=exp(-abs(shape)*24.0)*smoothstep(0.28,0.58,erosion);
      return vec3(mask,heat,edge);
    }
    vec3 flameColor(vec3 tint,float heat){
      vec3 c=mix(tint*0.065,tint*1.35,smoothstep(0.06,0.48,heat));
      return mix(c,tint*1.6+vec3(1.0,0.85,0.50),smoothstep(0.48,0.84,heat));
    }
  `,Be=`
    vec2 smokeOptics(vec2 q,vec2 densityGradient,float density,vec3 lightDir){
      float dome=sqrt(max(0.015,1.0-dot(q,q)));
      vec3 n=normalize(vec3(q-densityGradient*0.13,dome));
      float wrap=clamp(dot(n,lightDir)*0.7+0.3,0.0,1.0);
      float thickness=dome*(0.3+density*1.1);
      float transmission=exp(-thickness*1.7);
      float rim=pow(1.0-dome,2.0)*wrap*0.20;
      return vec2((0.16+wrap*0.70)*mix(0.55,1.0,transmission)+rim,1.0-exp(-thickness*1.8));
    }
  `,R=`
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  `,Le=`
    varying vec2 vUv;
    void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}
  `,Ge=`
    float styleStep(float edge,float value){float aa=max(fwidth(value),.012);return smoothstep(edge-aa,edge+aa,value);}
    vec3 styleColor(vec3 tint,float light){
      vec3 c=mix(tint*.22,tint*.72,styleStep(.38,light));
      return mix(c,mix(tint,vec3(1.0),.38)*1.04,styleStep(.70,light));
    }
    vec3 styleHeat(vec3 tint,float heat){
      vec3 c=mix(tint*.24,tint*1.05,styleStep(.38,heat));
      return mix(c,mix(tint,vec3(1.0,.88,.51),.62),styleStep(.70,heat));
    }
  `;function ie(i,k=Le,B={},H=!0,g={}){let $=new l.ShaderMaterial({uniforms:{...b,...Q,...B},defines:{KIND:u,VARIANT:v,TOON:m?1:0,...g},vertexShader:`uniform float uSize;
`+k,fragmentShader:`uniform float uDetail;
`+(m?Ge:"")+i,transparent:!0,depthWrite:!1,side:l.DoubleSide,blending:H&&!m?l.AdditiveBlending:l.NormalBlending});return X.add($),$}function Pe(i,k,B=1){J.add(i);let H=new l.Mesh(i,k);return H.frustumCulled=!1,H.renderOrder=B,F.add(H),H}function Ye(i){return i.blending=l.CustomBlending,i.blendSrc=l.OneFactor,i.blendDst=l.OneMinusSrcAlphaFactor,i}function $e(i,k,B,H,g=1){let $=new l.InstancedBufferGeometry;i.index&&$.setIndex(i.index.clone());for(let p of Object.keys(i.attributes))$.setAttribute(p,i.attributes[p].clone());i.dispose();let ye=new Float32Array(k*4),f=(e.seed??((e.index??0)+1)*9187)+xe.length*311;for(let p=0;p<ye.length;p++)f=f*1664525+1013904223>>>0,ye[p]=f/4294967296;return $.setAttribute("seed",new l.InstancedBufferAttribute(ye,4)),xe.push({geometry:$,weight:B,maximum:k}),Pe($,H,g)}let Ze=`
    attribute vec4 seed;
    uniform float uStopTime,uEndDuration,uQuantity,uSpread;
    uniform float uTime;
    uniform float uStretch;
    varying vec2 vUv;
    varying float vAlpha;
    varying float vSeed;
    varying float vLife;
    varying float vLight;
    ${re}
    ${O}
    varying vec3 vKeyLight;
    void main(){
      vKeyLight=normalize(mat3(viewMatrix)*vec3(-0.45,0.8,0.55));
      vUv=uv;vSeed=seed.w;vLight=1.0;
      float t=uTime,a=seed.x*PI*2.0,r=sqrt(seed.z);
      float life=fract(seed.y+t*0.35);
      vec3 p=vec3(0.0);vec2 shape=vec2(1.0);
      float size=0.05+seed.w*0.06;
      vAlpha=0.8;vLife=life;
      #if CLOUD == 1
        #if KIND == 3
          float age=clamp(t/2.8,0.0,1.0);
          float rise=1.0-exp(-t*4.0);
          float crown=step(0.35,seed.y);
          float expansion=(0.25+rise*1.2)*(0.25+seed.z*0.75);
          p=vec3(cos(a)*expansion*crown,-1.36+rise*(0.5+seed.y*2.45)+age*0.3,sin(a)*expansion*crown);
          p.xz+=vec2(sin(t*1.5+a),cos(t*1.7+a))*age*0.25;
          size=(0.3+rise*0.85)*(0.6+seed.w*0.7);
          vAlpha=smoothstep(0.02,0.18,t)*pow(1.0-age,1.2)*0.72;
          vLife=age;vLight=max(0.0,1.0-t*0.65)*(1.0-crown*seed.y*0.5);
          #if VARIANT == 1
            p=vec3(cos(a)*r*(0.3+age*1.5),-1.3+rise*(seed.y*0.6)+age*0.4,sin(a)*r*(0.3+age*1.5));size*=0.6;vAlpha*=0.28;
            #if TOON == 1
              float expand=smoothstep(.02,.34,t);p=vec3(cos(a)*r*expand*2.2,-1.24+seed.y*.35*expand,sin(a)*r*expand*2.2);p.y=-1.2+(p.y+1.2)*uSize;p.xz*=uSize;
              size=.6+seed.w*.8;shape=vec2(1.4,.65);vAlpha=smoothstep(.01,.13,t)*(1.0-smoothstep(.3,.85,t))*.12;
            #endif
          #elif VARIANT == 2
            float front=(1.0-exp(-t*2.3))*2.55;float scatter=front*(0.35+seed.z*0.7);p=vec3(cos(a)*scatter,-1.35+sin(age*PI)*(0.12+seed.y*0.40),sin(a)*scatter);size*=0.65;shape=vec2(1.7,0.65);vAlpha*=0.42;
          #elif VARIANT == 3
            p.xz*=1.5;p.y=-1.3+age*0.6+seed.y*0.35;size*=0.75;vAlpha*=0.55;
          #endif
        #else
          float h=uStopTime<0.0?fract(seed.y+t*0.15):min(1.0,fract(seed.y+uStopTime*0.15)+(t-uStopTime)/uEndDuration);
          float spread=0.18+pow(h,0.8)*0.7;
          p=vec3(cos(a+h*4.0)*r*spread+sin(h*5.0+t*0.4)*0.25,h*3.5-1.4,sin(a+h*4.0)*r*spread);
          size=(0.48+h*0.95)*(0.75+seed.w*0.45);
          vAlpha=sin(h*PI)*0.5;vLife=h;
          #if VARIANT == 1
            p=vec3(cos(a+t*0.08)*r*2.0,-1.12+seed.y*0.45,sin(a+t*0.08)*r*1.6);
            size=0.9+seed.w*1.0;shape=vec2(1.5,0.6);vAlpha=0.23;vLife=seed.y;
          #elif VARIANT == 2
            h=uStopTime<0.0?fract(seed.y+t*0.48):min(1.0,fract(seed.y+uStopTime*0.48)+(t-uStopTime)/uEndDuration);
            p=vec3(cos(a+h*7.0)*h*h*0.85,h*3.6-1.4,sin(a+h*7.0)*h*h*0.65);
            size=0.18+h*0.9;shape=vec2(1.0,1.25);vAlpha=sin(h*PI)*0.34;vLife=h;
          #elif VARIANT == 3
            float age=clamp(t/3.5,0.0,1.0),expand=1.0-exp(-t*3.2);
            p=vec3(cos(a)*r*expand*1.55,-0.8+seed.y*expand*1.6+age*0.6,sin(a)*r*expand*1.55);
            size=(0.3+expand*0.85)*(0.6+seed.w*0.6);
            vAlpha=smoothstep(0.0,0.15,t)*pow(1.0-age,1.5)*0.6;vLife=age;
          #endif
        #endif
      #else
        #if KIND == 0
          life=fract(seed.y+t*0.65);
          p=vec3(0.85-life*3.6,sin(a)*r*(0.05+life*0.38),cos(a)*r*(0.05+life*0.38));
          size=0.04+seed.w*0.1;vAlpha=pow(1.0-life,1.5);shape=vec2(2.6,0.6);
          #if VARIANT == 0
            p=vec3(0.65-life*(2.8+seed.z*0.7),sin(a)*r*(0.16+life*0.50),cos(a)*r*(0.16+life*0.50));p.y+=sin(life*9.0-t*5.0+a)*life*0.24;size=0.018+seed.w*0.052;vAlpha=sin(life*PI)*pow(1.0-life,1.2)*0.65;shape=vec2(2.3,0.45);
          #elif VARIANT == 1
            p.yz*=0.9;shape=vec2(4.8,0.3);p.yz+=vec2(cos(a),sin(a))*sin(life*PI)*0.14;vAlpha*=0.2+0.8*step(0.45,sin(life*24.0+t*12.0+seed.z*9.0));
          #elif VARIANT == 2
            shape=vec2(2.2,0.6);p.yz*=1.25;p.y-=life*life*0.4;size*=0.42;vAlpha*=0.35+0.35*pow(max(0.0,sin(t*4.0+seed.z*31.0)),6.0);
          #else
            float spiral=life*12.0-t*3.0+(uQuantity==3.0?floor(seed.x*3.0)*2.094:floor(seed.x*uQuantity)*6.283185307/uQuantity);
            p.yz=vec2(cos(spiral),sin(spiral))*((0.26*mix(uSize,1.0,smoothstep(0.0,0.35,life))+life*0.16)*uSpread)+p.yz*0.07;
            shape=vec2(2.0,0.6);
          #endif
        #elif KIND == 1
          float phase=fract(seed.y+t*1.7);
          if(seed.x<0.26){
            p=vec3(-2.4+phase*0.45/uStretch,cos(a)*phase*0.4,sin(a)*phase*0.4);
            vAlpha=1.0-phase;size=0.04;shape=vec2(2.0,0.65);
          }else if(seed.x>0.58){
            float spread=phase*(0.3+seed.z*0.8);
            p=vec3(2.4-phase*(0.2+seed.w*0.65)/uStretch,cos(a)*spread,sin(a)*spread);
            vAlpha=pow(1.0-phase,1.3);shape=vec2(1.0,3.0);size=0.025+seed.w*0.045;
          }else{
            p=vec3((phase-0.5)*4.8,cos(a+t*4.0)*0.12*r,sin(a+t*4.0)*0.12*r);
            vAlpha=0.6;shape=vec2(2.7,0.5);
          }
          #if VARIANT == 2
            float cycle=t,charge=min(cycle/1.52,1.0),release=smoothstep(1.52,1.60,cycle);
            if(seed.x<0.58){float incoming=fract(seed.y+t*(0.45+charge*0.6));float radius=(1.0-incoming)*(0.35+seed.z*0.75);float angle=a-t*2.0;p=vec3(-2.4-(1.0-incoming)*0.7/uStretch,cos(angle)*radius*uSize,sin(angle)*radius*uSize);vAlpha=sin(incoming*PI)*(0.25+charge*0.75)*(1.0-release*0.4);shape=vec2(2.2,0.5);}
            else{vAlpha*=release;size*=0.7+release*0.6;p.yz*=1.0+release*0.35;}
          #elif VARIANT == 3
            // Short, staggered needles leave the electrodes; density never removes the main current.
            float end=seed.x<.32?-1.0:1.0;
            phase=fract(seed.y+t*(1.1+seed.w*.8));
            float travel=phase*(.45+seed.z*.75)*uSize;
            p=vec3(end*2.4-end*travel*.28/uStretch,cos(a)*travel,sin(a)*travel);
            size=(.025+seed.z*.045)*uSize;shape=vec2(.38,4.2);
            vAlpha=pow(1.0-phase,2.0)*smoothstep(.0,.055,phase)*(1.0-step(.10,seed.w));
          #endif
      #elif KIND == 2
          float spin=a+t*0.15;
          p=vec3(cos(spin)*r*1.85,life*1.4,sin(spin)*r*1.85);
          vAlpha=sin(life*PI)*0.55;size=0.04+seed.w*0.055;
          #if VARIANT == 1
            p.y=life*(0.3+r*0.7);p.xz+=vec2(sin(t*2.0+a),cos(t*2.3+a))*life*0.12;shape=vec2(0.8,3.6);size=0.07+seed.w*0.10;
          #elif VARIANT == 2
            p.y=0.08+life*0.4;p.xz*=0.88+0.12*sin(life*PI);shape=vec2(1.0);vAlpha*=0.5+0.5*pow(max(0.0,sin(t*2.0+seed.z*29.0)),4.0);
          #elif VARIANT == 3
            p=vec3(cos(spin)*sin(seed.y*PI*0.5),cos(seed.y*PI*0.5),sin(spin)*sin(seed.y*PI*0.5))*1.85;
            vAlpha=0.25+0.2*sin(t*2.0+seed.z*6.0);
          #endif
        #elif KIND == 3
          float age=clamp(t/2.8,0.0,1.0);
          float dt=max(0.0,t-seed.w*0.1);
          float speed=0.4+seed.z*1.6;
          p=vec3(cos(a)*speed*dt,-1.35+(2.5+seed.y*3.3)*dt-2.5*dt*dt,sin(a)*speed*dt);
          p.y=max(-1.36,p.y);vAlpha=pow(1.0-age,1.7)*0.65;size=0.018+seed.w*0.045;shape=vec2(0.6,2.5);
          #if VARIANT == 1
            float ray=floor(seed.x*8.0)/8.0*PI*2.0;p=vec3(cos(ray)*dt*speed*0.8,-1.35+dt*(3.0+seed.y*3.5),sin(ray)*dt*speed*0.8);shape=vec2(0.3,6.0);vAlpha*=1.0-smoothstep(0.35,1.25,t);
            #if TOON == 1
              vec3 discharge=normalize(vec3(cos(a),.6+seed.y*1.8,sin(a)));
              p=discharge*(.15+(1.0-exp(-dt*4.0))*(.8+seed.z*2.4))*uSize;p.y-=1.2;vAlpha*=1.0-step(.16,seed.w);
              shape=vec2(3.2,.3);size*=uSize;vAlpha*=smoothstep(.06,.13,t);
            #endif
          #elif VARIANT == 2
            p.xz*=1.7;p.y=-1.35+(1.2+seed.y*2.2)*dt-2.5*dt*dt;p.y=max(-1.36,p.y);size*=0.8;shape=vec2(1.0);vAlpha*=0.4;
          #elif VARIANT == 3
            size*=0.85;shape=vec2(0.7,1.8);
          #endif
        #elif KIND == 4
          float h=uStopTime<0.0?fract(seed.y+t*.3):min(1.0,fract(seed.y+uStopTime*.3)+(t-uStopTime)*.55),spin=h*9.6-t*5.28+a;
          float radius=0.09+pow(h,1.45)*1.05+pow(h,4.0)*0.65;
          #if TOON == 1
            radius+=.22*(1.0-smoothstep(.08,.55,h));
          #endif
          p=vec3(cos(spin)*radius,h*3.6-1.4,sin(spin)*radius);
          p.x+=sin(h*2.6+t*0.5)*h*0.35;
          size=0.025+seed.w*0.04;shape=vec2(4.0,0.45);vAlpha=sin(h*PI)*0.5;
          #if VARIANT == 0
            shape=vec2(7.0,0.23);size*=0.8;vAlpha*=0.65;
          #elif VARIANT == 1
            radius+=seed.z*0.4;p.xz=vec2(cos(spin),sin(spin))*radius;size=0.012+seed.w*0.035;shape=vec2(1.0,0.8);vAlpha*=0.75;
          #elif VARIANT == 2
            spin=a-t*2.4;float drift=pow(h,3.0)*(0.3+seed.z*0.8);p=vec3(cos(spin)*(radius+drift),h*3.8-1.4,sin(spin)*(radius+drift));size=0.016+seed.w*0.04;shape=vec2(0.8,2.7);vAlpha=sin(h*PI)*(0.45+0.45*sin(t*13.0+seed.z*19.0));
          #else
            h=floor(seed.y*6.0)/6.0+0.08;spin=a-t*2.4;radius=0.15+pow(h,1.2)*1.8;p=vec3(cos(spin)*radius,h*3.5-1.4+sin(spin*3.0)*0.07,sin(spin)*radius);size=0.018+seed.w*0.03;shape=vec2(1.0);vAlpha=0.25+pow(max(0.0,sin(seed.z*20.0+t*3.0)),4.0)*0.6;
          #endif
        #endif
      #endif
      #if KIND == 4 || KIND == 5
        vec3 field=curlFlow(vec3(p.x,p.y+1.4,p.z)*1.1,t);
        p+=field*(KIND==4?0.12:0.16)*smoothstep(0.0,0.25,p.y+1.4);
      #endif
      #if CLOUD == 1
        size*=uSize;
      #endif
      #if KIND == 4
        p.xz*=uSize;p.y=(p.y+1.4)*uSize-1.4;
      #endif
      vLife=clamp(vLife,0.0,1.0);
      vec4 mv=modelViewMatrix*vec4(p,1.0);
      float scale=length(modelMatrix[1].xyz);
      #if KIND == 0 && VARIANT == 2
        float spin=t*(1.0+seed.z*3.0)+a;vec3 shard=position*vec3(2.0,.55,.65)*size;
        shard.xy=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*shard.xy;
        mv=modelViewMatrix*vec4(p+shard,1.0);
      #elif TOON == 1 && KIND == 3 && VARIANT == 1 && CLOUD == 0
        vec3 direction=normalize(vec3(cos(a),.6+seed.y*1.8,sin(a)));
        vec2 along=normalize((modelViewMatrix*vec4(direction,0.0)).xy+vec2(.0001));
        mv.xy+=(along*position.x*shape.x+vec2(-along.y,along.x)*position.y*shape.y)*size*scale;
      #elif KIND == 4
        vec2 tangent=normalize((modelViewMatrix*vec4(-sin(spin),0.1,cos(spin),0.0)).xy);vec2 crossFlow=vec2(-tangent.y,tangent.x);
        mv.xy+=(tangent*position.x*shape.x+crossFlow*position.y*shape.y)*size*scale;
      #else
        mv.xy+=position.xy*size*shape*scale;
      #endif
      gl_Position=projectionMatrix*mv;
    }
  `,at=`
    uniform vec3 uColor;uniform float uTime;
    varying vec2 vUv;varying float vAlpha;varying float vSeed;varying float vLife;varying float vLight;
    ${re}${O}${Be}${ze}
    ${u===0?Fe:""}
    varying vec3 vKeyLight;
    void main(){
      vec2 q=vUv*2.0-1.0;float d=length(q);
      #if !(KIND == 0 && VARIANT == 2)
        if(d>1.0)discard;
      #endif
      float alpha=exp(-d*d*5.0)*(1.0-smoothstep(0.65,1.0,d));
      vec3 color=mix(uColor,vec3(1.0),pow(1.0-d,8.0)*0.35);
      #if CLOUD == 1
        vec2 original=q;
        float angle=vSeed*6.28+uTime*0.18;
        mat2 rotation=mat2(cos(angle),-sin(angle),sin(angle),cos(angle));q=rotation*q;
        vec3 coarse=noiseGradient(q*2.8+vec2(vSeed*17.0,-uTime*0.18));
        #if TOON == 1
          vec3 fine=coarse;
        #else
          vec3 fine=noiseGradient(q*5.7+vec2(vSeed*31.0,-uTime*0.31));
        #endif
        float n=coarse.x*0.72+fine.x*0.28;
        vec2 gradient=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*(coarse.yz*2.8*0.72+fine.yz*5.7*0.28);
        float puff=1.0-smoothstep(0.43,1.0,d+(n-0.5)*0.43);
        float body=smoothstep(0.14,0.76,n+(1.0-d)*0.55);
        vec2 optics=smokeOptics(original,gradient,n,vKeyLight);
        float light=optics.x;
        color=uColor*light*1.15;
        alpha=puff*body*optics.y*1.35;
        #if KIND == 3
          float hot=vLight*(0.4+body*0.6);
          #if VARIANT == 0
            color=mix(uColor*(0.06+light*0.13),uColor*(1.8+hot*2.4)+vec3(pow(hot,3.0)*0.8),smoothstep(0.10,0.65,hot));
          #elif VARIANT == 1
            color=mix(uColor*0.35,uColor*1.7,hot);
          #elif VARIANT == 2
            color=uColor*(0.10+light*0.85);
          #else
            color=uColor*(0.18+light*0.95);
          #endif
        #else
          #if VARIANT == 2
            color=uColor*(0.40+light*0.65);
          #endif
        #endif
        #if TOON == 1
          color=styleColor(uColor,.20+light*.65+n*.18);
          alpha=(1.0-smoothstep(.68,.98,d+(n-.5)*.35))*smoothstep(.18,.42,n+(1.0-d)*.35)*.82;
          #if VARIANT == 0
            color=mix(styleColor(uColor*.28,light),styleHeat(uColor,hot*.65+n*.3),smoothstep(.10,.65,hot));
            #if KIND == 3
              color=mix(vec3(.04,.05,.065),vec3(.20,.22,.25),clamp(light,0.0,1.0));
            #endif
          #elif VARIANT == 1
            alpha=exp(-d*d*5.0)*(1.0-smoothstep(.7,1.0,d));color=uColor*(.6+body*.4);
          #endif
        #endif
      #elif KIND == 2
        #if VARIANT == 0
          float crossShape=min(max(abs(q.x)-0.20,abs(q.y)-0.66),max(abs(q.x)-0.66,abs(q.y)-0.20));
          alpha=1.0-smoothstep(-0.02,0.08,crossShape);color=uColor*1.2;
        #elif VARIANT == 1
          vec3 burn=flameErosion(vec2(vUv.x,vUv.y*1.3),uTime*1.8,vSeed*9.0);
          alpha=burn.x*pow(max(0.0,1.0-vUv.y),0.7)*smoothstep(0.0,0.2,vUv.y);color=flameColor(uColor,burn.y*0.7+(1.0-vUv.y)*0.3);
        #elif VARIANT == 2
          float a=atan(q.y,q.x);float spoke=pow(abs(cos(a*3.0)),28.0);
          alpha=(spoke*(1.0-smoothstep(0.4,0.85,d))+exp(-d*d*45.0))*0.85;
        #else
          alpha=band(max(abs(q.x),abs(q.y))-0.52,0.07);color=uColor*1.3;
        #endif
      #elif KIND == 0 && VARIANT == 3
        alpha=band(abs(q.x)+abs(q.y)-0.64,0.05)+exp(-d*d*35.0)*0.4;
      #elif KIND == 0 && VARIANT == 2
        alpha=0.8;color*=0.35+0.65*vUv.y;
      #elif (KIND == 3 && VARIANT == 3) || (KIND == 4 && VARIANT == 3)
        alpha=1.0-smoothstep(0.7,1.0,abs(q.x)+abs(q.y));
        color*=0.7+step(q.x,0.0)*0.5;
      #endif
      #if KIND == 0
        color=toonShade(uColor,.46+(1.0-d)*.4);
      #endif
      #if TOON == 1 && CLOUD == 0
        color=styleColor(uColor,.28+(1.0-d)*.5+vLight*.1);
        #if KIND == 3 && VARIANT == 1
          alpha=exp(-q.y*q.y*35.0)*(1.0-smoothstep(.6,1.0,abs(q.x)));color=uColor*1.3+vec3(pow(1.0-d,3.0)*1.4);
        #elif KIND == 4 && VARIANT == 1
          color=styleColor(uColor*.55,.3+vSeed*.5);
        #elif (KIND == 3 && VARIANT == 0) || (KIND == 4 && VARIANT == 2)
          color=styleHeat(uColor,.50+(1.0-d)*.35);
        #endif
      #endif
      gl_FragColor=vec4(color,alpha*vAlpha*uDetail);
      ${R}
    }
  `;function Ce(){let i={"3:4":0,"0:4":1,"2:4":2,"3:5":3,"1:4":4,"2:5":5,"2:6":6,"0:5":7,"3:6":8,"2:7":9,"3:7":10,"0:6":11,"2:8":12}[`${u}:${v}`];if(i===void 0)throw new Error(`Unsupported effect variant: ${u}:${v}`);let k=[],B=Math.PI*2;function H(a,s=0,n=0,y=-1){let w=a.attributes.position.count;return a.setAttribute("aPart",new l.Float32BufferAttribute(new Float32Array(w).fill(s),1)),a.setAttribute("aPhase",new l.Float32BufferAttribute(new Float32Array(w).fill(n),1)),a.setAttribute("aUnit",new l.Float32BufferAttribute(new Float32Array(w).fill(y),1)),k.push(a),a}function g(a,s=32,n=8,y=0,w=0,q=-1){let de=[],ge=[],ke=[];for(let Ee=0;Ee<=s;Ee++)for(let Xe=0;Xe<=n;Xe++)de.push(...a(Ee/s,Xe/n)),ge.push(Ee/s,Xe/n);for(let Ee=0;Ee<s;Ee++)for(let Xe=0;Xe<n;Xe++){let He=Ee*(n+1)+Xe,Je=He+n+1;ke.push(He,Je,He+1,He+1,Je,Je+1)}let Oe=new l.BufferGeometry;return Oe.setAttribute("position",new l.Float32BufferAttribute(de,3)),Oe.setAttribute("uv",new l.Float32BufferAttribute(ge,2)),Oe.setIndex(ke),Oe.computeVertexNormals(),H(Oe,y,w,q)}function $(a,s=.035,n=24,y=5,w=0,q=0,de=-1){return g((ge,ke)=>{let Oe=new l.Vector3(...a(ge)),Ee=new l.Vector3(...a(Math.min(1,ge+.001))).sub(new l.Vector3(...a(Math.max(0,ge-.001)))).normalize(),Xe=new l.Vector3().crossVectors(Ee,Math.abs(Ee.y)>.9?new l.Vector3(1,0,0):new l.Vector3(0,1,0)).normalize(),He=new l.Vector3().crossVectors(Ee,Xe),Je=typeof s=="function"?s(ge):s;return Oe.addScaledVector(Xe,Math.cos(ke*B)*Je).addScaledVector(He,Math.sin(ke*B)*Je),Oe.toArray()},n,y,w,q,de)}function ye(a,s,n,y,w,q,de=0,ge=0,ke=-1){let Oe=new l.OctahedronGeometry(1);return Oe.scale(y,w,q),Oe.rotateZ(de),Oe.translate(a,s,n),H(Oe,ge,de,ke)}if(i===0){for(let a=0;a<10;a++)g((s,n)=>[s,n,a],a<3?28:16,a<3?16:10,0,a,a);for(let a=0;a<12;a++)g((s,n)=>[s,n,a],1,1,2,a,Math.floor(a*5/12))}else if(i===1){g((a,s)=>{let n=a*B,y=s*B,w=.65+.16*Math.cos(y);return[w*Math.cos(n),w*Math.sin(n),.13*Math.sin(y)]},56,8);for(let a=0;a<9;a++){let s=a*B/9,n=.8;ye(Math.cos(s)*n,Math.sin(s)*n,.02,.12,.19+a%3*.035,.13,s-Math.PI/2)}}else if(i===2){for(let a=-2;a<=2;a++)$(s=>[s*2.6-1.3,.08,a*.65],.018,2,4),$(s=>[a*.65,.08,s*2.6-1.3],.018,2,4);for(let a=0;a<18;a++){let[s,n]=a<9?[(a%3-1)*.85,(Math.floor(a/3)-1)*.85]:[[.425,.425],[-.425,.425],[.425,-.425],[-.425,-.425],[0,.425],[0,-.425],[.425,0],[-.425,0],[.425,.85]][a-9];ye(s,.45+a%3*.22,n,.09,.15,.09,a*.6,1,a),$(y=>[s+Math.cos(y*B)*.24,.42+a%3*.22,n+Math.sin(y*B)*.24],.018,4,4,1,a*.6,a)}}else if(i===3){for(let a=34;a>=0;a--){let s=a<3?96:a<11?40:a<23?48:20,n=[],y=[],w=[];for(let de=0;de<s;de++){let ge=n.length/3;for(let[ke,Oe]of[[0,0],[1,0],[0,1],[1,1]])n.push(de/s,(de+1)/s,a),y.push(ke,Oe);w.push(ge,ge+1,ge+2,ge+2,ge+1,ge+3)}let q=new l.BufferGeometry;q.setAttribute("position",new l.Float32BufferAttribute(n,3)),q.setAttribute("uv",new l.Float32BufferAttribute(y,2)),q.setIndex(w),q.computeVertexNormals(),H(q,a<3?0:a<11?1:2,a)}for(let a=0;a<2;a++)g((s,n)=>[s-.5,n-.5,0],1,1,3,a);g((a,s)=>[a-.5,0,s-.5],1,1,4,0),g((a,s)=>[a-.5,0,s-.5],1,1,5,0)}else if(i===4){for(let[a,s]of[[.042,0],[.11,2]])g((n,y)=>{let w=y*B;return[n*4.8-2.4,Math.cos(w)*a,Math.sin(w)*a]},32,10,s);for(let a of[-1,1]){$(s=>[a*2.4,Math.cos(s*B)*.42,Math.sin(s*B)*.42],.012,48,4,1,a);for(let s=0;s<7;s++)g((n,y)=>{let w=s*B/7,q=.08+n*(a<0?.58:.85),de=Math.sin(n*Math.PI)*.12*Math.sin(y*Math.PI),ge=Math.cos(y*Math.PI);return[a*2.4+Math.sin(n*Math.PI)*.22,Math.cos(w)*q-Math.sin(w)*de*ge,Math.sin(w)*q+Math.cos(w)*de*ge]},18,6,1,s+a*.1)}}else if(i===5)for(let a=0;a<6;a++){let s=a*B/(a<3?3:6);$(n=>{let y=s+n*2.7,w=.4+Math.sin(n*Math.PI)*.8;return[Math.cos(y)*w,.12+Math.sin(n*Math.PI)*1.65,Math.sin(y)*w]},n=>.045+.035*Math.sin(n*Math.PI),36,6,1,a*2.1,a)}else if(i===6){for(let a=0;a<8;a++){let s=a*B/(a<4?4:8);$(n=>{let y=.8+Math.sin(n*3.8)*.3,w=s+n*1.7;return[Math.cos(w)*y,n*1.65,Math.sin(w)*y]},n=>.065*(1-n*.6),30,6,1,a,a);for(let n=0;n<3;n++){let y=.35+n*.43,w=s+y,q=1.05;g((de,ge)=>{let ke=Math.sin(de*Math.PI)*.18*(ge*2-1),Oe=de*.55;return[Math.cos(w)*(q+Oe)-Math.sin(w)*ke,y+Math.sin(de*2.5)*.25+Math.abs(ke)*.3,Math.sin(w)*(q+Oe)+Math.cos(w)*ke]},10,4,2,a,a),ye(Math.cos(w)*.94,y,Math.sin(w)*.94,.08,.2,.08,a,2,a)}}for(let a=0;a<7;a++){let s=a*B/7;g((n,y)=>{let w=.12+n*.55,q=Math.sin(n*Math.PI)*.18*(y*2-1);return[Math.cos(s)*w-Math.sin(s)*q,.65+n*.3+y*(1-y)*.15,Math.sin(s)*w+Math.cos(s)*q]},10,4,3,a)}}else if(i===7)for(let a=0;a<4;a++)g((s,n)=>{let y=(s-.5)*4.9,w=n*B,q=.72+Math.cos(w)*Math.sin(s*Math.PI)*.18;return[Math.sin(y)*q,Math.cos(y)*q-.2,Math.sin(w)*.16*Math.sin(s*Math.PI)]},40,6,a,a*.5);else if(i===8){g((a,s)=>[a,s,0],64,20,0,0),g((a,s)=>[a,.37+s*.26,0],64,4,1,0);for(let a=0;a<12;a++)g((s,n)=>[s,n,a],1,1,2,a)}else if(i===9){for(let a=0;a<6;a++)g((s,n)=>[s,n,a],24,10,1,a,a%3);for(let a=3;a<6;a++)g((s,n)=>[s,n,a],24,10,1,a,a),g((s,n)=>[s,n,a+6],24,10,1,a+6,a)}else if(i===10){for(let s=0;s<3;s++){let n=s*B/3;$(y=>{let w=y*B,q=Math.cos(w)*1.4,de=Math.sin(w)*.8;return[q*Math.cos(n),de,q*Math.sin(n)]},.022,64,4,0,s)}let a=[];for(let s=0;s<12;s++){let n=s*2.4,y=.75+s%3*.25,w=[Math.cos(n)*y,Math.sin(s*1.8)*.8,Math.sin(n)*y];a.push(w),ye(...w,.07,.13,.07,n,1),s&&$(q=>a[s-1].map((de,ge)=>de+(w[ge]-de)*q),.012,2,3,1,s)}for(let s=0;s<20;s++){let n=s*2.4;$(y=>[Math.cos(n)*y*2.1,Math.sin(s*2)*y*1.7,Math.sin(n)*y*2.1],y=>.055*Math.sin(y*Math.PI),12,4,2,s*.5,s)}}else if(i===11)for(let a=0;a<7;a++)g((s,n)=>{let y=s*(3.2+a%3*.45)+a*2.39996,w=n*B,q=.025+.46*Math.pow(Math.sin(s*Math.PI*.85),1.2),de=Math.sin(s*Math.PI)*(.026+a%3*.013);return[.98-s*(1.6+a%3*.35),Math.cos(y)*(q+Math.cos(w)*de),Math.sin(y)*(q+Math.cos(w)*de)+Math.sin(w)*de]},24,6,0,a);else if(i===12)for(let a=0;a<14;a++){let s=a*2.4,n=a?.55+a%2*.35:0,y=new l.SphereGeometry(.24+a%3*.07,16,10,0,B,0,Math.PI*.5);y.translate(Math.cos(s)*n,.04,Math.sin(s)*n),H(y,1,a*1.4,a)}function f(){let a={position:[],normal:[],uv:[],aPart:[],aPhase:[],aUnit:[]},s=[],n=0;for(let w of k){for(let q of Object.keys(a))a[q].push(...w.attributes[q].array);if(w.index)for(let q of w.index.array)s.push(q+n);else for(let q=0;q<w.attributes.position.count;q++)s.push(q+n);n+=w.attributes.position.count,w.dispose()}k.length=0;let y=new l.BufferGeometry;for(let[w,q]of Object.entries(a))y.setAttribute(w,new l.Float32BufferAttribute(q,w==="position"||w==="normal"?3:w==="uv"?2:1));return y.setIndex(s),y}let p=e.burst?`float life=clamp(uTime/${e.duration.toFixed(1)},0.0,1.0);float alive=smoothstep(0.0,.025,life)*(1.0-smoothstep(.70,1.0,life));`:"float life=0.0;float alive=1.0;",M=`uniform float uRetire,uOpening,uStopTime,uQuantity;varying float vPart;attribute float aPart;attribute float aPhase;attribute float aUnit;uniform float uTime;uniform float uStretch;varying vec2 vUv;varying vec3 vN;varying vec3 vP;varying float vFade;varying float vPhase;varying float vSandMass;${re}
      mat2 rot(float a){return mat2(cos(a),-sin(a),sin(a),cos(a));}
      #if SPELL == 3
        varying vec2 vStroke;varying float vHalfLength;
        float lightningNoise(float h,float cells,float seed){float f=h*cells,i=floor(f);return mix(hash(vec2(i,seed)),hash(vec2(i+1.0,seed)),fract(f))*2.0-1.0;}
        vec3 thunderMain(float h){float f=floor(uTime*18.0);vec2 bend=vec2(lightningNoise(h,7.0,f),lightningNoise(h,6.0,f+17.0))*.42+vec2(lightningNoise(h,83.0,f+31.0),lightningNoise(h,79.0,f+49.0))*.045;return vec3(bend.x*sin(h*PI),4.05-h*5.4,bend.y*sin(h*PI));}
        vec3 thunderGround(float h,float id){float a=id*2.39996,f=floor(uTime*(13.0+mod(id,3.0)))+id*17.0,j=lightningNoise(h,27.0,f)*sin(h*PI),reach=2.15+hash(vec2(id,7.0))*1.2;return vec3(cos(a)*h*reach,-1.30+sin(h*PI)*(.16+hash(vec2(id,11.0))*.8),sin(a)*h*reach)+vec3(-sin(a),.3,cos(a))*j*.14;}
        vec3 thunderPoint(float h,float id){
          if(id<.5)return thunderMain(h);
          float a=id*2.39996,f=floor(uTime*16.0)+id*17.0,j=lightningNoise(h,31.0,f)*sin(h*PI);
          if(id<2.5)return thunderMain(h)+vec3(cos(a),.12,sin(a))*sin(h*PI)*(.22+.25*sin(h*8.0+id))+vec3(j*.10,0,-j*.08);
          if(id<10.5){float root=(18.0+(id-3.0)*7.0)/96.0,reach=1.2+hash(vec2(id,2.0))*1.5;return thunderMain(root)+vec3(cos(a)*h*reach,-h*(.7+reach*.4),sin(a)*h*reach)+vec3(-sin(a),.3,cos(a))*j*.18;}
          if(id<22.5)return thunderGround(h,id);
          return thunderGround(.5,id-12.0)+vec3(cos(a+.8)*h*.8,sin(h*PI)*.25,sin(a+.8)*h*.8)+vec3(-sin(a),.4,cos(a))*j*.11;
        }
        float lightningPulse(float t,float begin,float end){return smoothstep(begin,begin+.025,t)*(1.0-smoothstep(end-.065,end,t));}
      #endif
      void main(){vUv=uv;vPhase=aPhase;vPart=aPart;vSandMass=1.0;vec3 p=position;vec3 n=normal;${p}vFade=alive;
        // Early clipping also covers branches that replace vFade or return early.
        if(aUnit>=uQuantity){vFade=0.0;vP=vec3(0);vN=vec3(0,1,0);gl_Position=vec4(2,2,2,1);return;}
        #if SPELL == 0
          if(aPart>1.5){
            float seed=fract(aPhase*.618034),age=max(0.0,life-seed*.10),grow=smoothstep(.0,.20,age);
            float lane=mod(aPhase,4.0)-1.5,h=.25+floor(aPhase/4.0)*.22;
            if(abs(uQuantity-5.0)>.1)lane=uQuantity<1.5?0.0:(aUnit/(uQuantity-1.0)*2.0-1.0)*1.5;
            float turn=h*(1.5+age*1.0)+age*.12;
            p=vec3(lane*(.18+h*.64)*grow,-1.25+sin(turn)*1.35*grow+h*.3*grow,(1.0-cos(turn))*.95*grow+age*.65);
            p.y+=smoothstep(.55,.98,age)*.48;p.y=-1.3+(p.y+1.3)*uSize;p.xz*=uSize;
            vec4 mv=modelViewMatrix*vec4(p,1.0);float width=(.15+grow*.66)*(1.0-smoothstep(.62,.99,age)*.55);
            mv.xy+=(uv-.5)*width*uSize*vec2(1.15,1.25)*length(modelMatrix[1].xyz);
            vFade=smoothstep(.0,.07,age)*(1.0-smoothstep(.82,1.0,age));vP=p;vN=normalize(mat3(viewMatrix)*vec3(-.45,.8,.55));gl_Position=projectionMatrix*mv;return;
          }
          float seed=fract(aPhase*.618034),lane=aPhase<3.0?aPhase-1.0:(aPhase-3.5)*1.5;
          if(abs(uQuantity-5.0)>.1)lane=uQuantity<1.5?0.0:aUnit/(uQuantity-1.0)*2.0-1.0;
          float age=max(0.0,life-seed*.10),grow=smoothstep(.0,.20,age),h=uv.x;
          float curl=h*(1.5+age*1.0)+age*.12,bulk=(aPhase<3.0?1.0:.66)*grow;
          float height=bulk*(1.30+seed*.25),width=pow(max(0.0,sin(h*PI)),.65)*(.36+seed*.12)*bulk;
          width*=1.0-smoothstep(.55,.96,age)*.7;
          float around=uv.y*PI*2.0,wrinkle=1.0+sin(h*13.0-age*8.0+around*3.0+aPhase)*.12;
          vec3 center=vec3(lane*(.38+h*.78)*grow,-1.26+sin(curl)*height+h*.3*grow,(1.0-cos(curl))*height*.70+age*.65);
          p=center+vec3(cos(around)*width*wrinkle,-sin(around)*sin(curl)*width*.55,sin(around)*cos(curl)*width*.55);
          p.y+=smoothstep(.60,.95,age)*h*.45;vFade=smoothstep(.0,.04,age)*(1.0-smoothstep(.90,1.0,age));
        #elif SPELL == 1
          p.xy=rot(uTime*4.0)*p.xy;n.xy=rot(uTime*4.0)*n.xy;p.yz=rot(.15*sin(uTime*2.0))*p.yz;
        #elif SPELL == 2
          if(aPart>.5){
            if(abs(uQuantity-9.0)>.1){
              vec2 from=vec2(mod(aUnit,3.0)-1.0,floor(aUnit/3.0)-1.0)*.85;
              if(aUnit>8.5){float e=aUnit-9.0;from=e<.5?vec2(.425,.425):e<1.5?vec2(-.425,.425):e<2.5?vec2(.425,-.425):e<3.5?vec2(-.425,-.425):e<4.5?vec2(0,.425):e<5.5?vec2(0,-.425):e<6.5?vec2(.425,0):e<7.5?vec2(-.425,0):vec2(.425,.85);}
              float columns=ceil(sqrt(uQuantity)),rows=ceil(uQuantity/columns),row=floor(aUnit/columns),inRow=min(columns,uQuantity-row*columns);
              vec2 to=vec2(inRow<1.5?0.0:(mod(aUnit,columns)/(inRow-1.0)*2.0-1.0)*.85,rows<1.5?0.0:(row/(rows-1.0)*2.0-1.0)*.85);p.xz+=to-from;
            }
            p.y+=.18*sin(uTime*1.4+aPhase);float turn=uTime*.18;float angle=(floor(turn)+smoothstep(.25,.75,fract(turn)))*PI*.5;p.xz=rot(angle)*p.xz;if(abs(uQuantity-9.0)>.1)n.xz=rot(angle)*n.xz;
          }
        #elif SPELL == 3
          float h=mix(position.x,position.y,uv.x),id=aPhase,head=clamp((uTime-.08)/.16,0.0,1.0),primary=1.0-smoothstep(.64,.86,uTime);
          if(aPart>3.5){
            float sky=1.0-step(4.5,aPart),growth=smoothstep(0.0,.17,uTime);
            p=position*(sky>0.5?6.2:7.0)*(sky>0.5?.35+growth*.65:.6+smoothstep(.22,.55,uTime)*.4);p.y=sky>0.5?4.05+p.z*.42:-1.32;
            p.y=-1.35+(p.y+1.35)*uSize;p.xz*=uSize;
            vFade=sky>0.5?smoothstep(0.0,.06,uTime)*(1.0-smoothstep(.46,.88,uTime)):lightningPulse(uTime,.22,.85);
            vP=p;vN=vec3(0,1,0);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1);return;
          }
          if(aPart>2.5){
            vFade=id<.5?lightningPulse(uTime,.22,.72)+lightningPulse(uTime,1.02,1.22)*.3+lightningPulse(uTime,1.65,1.83)*.18:lightningPulse(uTime,.015,.65);
            p=vec3(0,-1.35+(id<.5?.13:5.4)*uSize,0);vec4 mv=modelViewMatrix*vec4(p,1);
            mv.xy+=position.xy*(id<.5?4.4:4.8)*uSize*length(modelMatrix[1].xyz);vP=p;vN=vec3(0,0,1);gl_Position=projectionMatrix*mv;return;
          }
          float root=(18.0+(id-3.0)*7.0)/96.0,reveal=step(aPart<.5?h:root,head)*step(.081,uTime);
          vFade=primary*reveal*(id<.5?1.0:id<2.5?.7:.48+.3*hash(vec2(id,floor(uTime*17.0))));
          if(aPart>1.5){float delay=hash(vec2(id,3.0));float growth=clamp((uTime-.17-delay*.025)*8.0,0.0,1.0);
            vFade=lightningPulse(uTime,.23+delay*.035,.72+delay*.15);
            vFade+=lightningPulse(uTime,.96+delay*.18,1.16+delay*.18)*.67+lightningPulse(uTime,1.58+delay*.2,1.78+delay*.2)*.45;
            vFade*=step(h,growth)*(1.0-smoothstep(.7,1.0,h));
          }
          vec3 p0=thunderPoint(position.x,id),p1=thunderPoint(position.y,id);p0.y=-1.35+(p0.y+1.35)*uSize;p1.y=-1.35+(p1.y+1.35)*uSize;p0.xz*=uSize;p1.xz*=uSize;
          vec4 m0=modelViewMatrix*vec4(p0,1),m1=modelViewMatrix*vec4(p1,1);vec2 delta=m1.xy-m0.xy;float len=length(delta);vec2 along=len<.0001?vec2(1,0):delta/len;
          float mid=(position.x+position.y)*.5,width=id<.5?.40:id<2.5?.16:id<10.5?.12:id<22.5?.19:.065;width*=aPart<.5?.5+.5*sin(mid*PI):1.0-mid*.82;width*=uSize*length(modelMatrix[1].xyz);
          vec4 mv=mix(m0,m1,uv.x);mv.xy+=(along*(uv.x*2.0-1.0)+vec2(-along.y,along.x)*(uv.y*2.0-1.0))*width;
          vHalfLength=len/max(width,.00001)*.5;vStroke=vec2((uv.x*2.0-1.0)*(vHalfLength+1.0),uv.y*2.0-1.0);vP=mix(p0,p1,uv.x);vN=vec3(0,0,1);gl_Position=projectionMatrix*mv;return;
        #elif SPELL == 4
          if(aPart<.5||aPart>1.5){p.yz*=.92+.08*sin(uTime*3.0+position.x*4.0);p.yz*=uSize;}else{p.yz=rot(uTime*.35)*p.yz*uSize;p.x=sign(p.x)*2.4+(p.x-sign(p.x)*2.4)*uSize/max(uStretch,.001);}vFade*=smoothstep(0.0,.25,uTime);
        #elif SPELL == 5
          float cycle=fract(uTime*.52+aPhase*.15915),tight=smoothstep(.05,.15,cycle)*(1.0-smoothstep(.38,.83,cycle));
          float release=smoothstep(.0,.66,uRetire),h=uv.x,a=aPhase/2.1*2.094395;
          if(abs(uQuantity-3.0)>.1)a=aUnit*PI*2.0/uQuantity;
          float hook=smoothstep(.70,1.0,h),b=a+h*1.1+hook*(2.7-release*2.1);
          float r=(.28+sin(h*PI)*1.04)*(1.0-tight*.63)+release*h*.85;
          float width=(.062+.045*sin(h*PI))*(1.0-smoothstep(.86,1.0,h)*.7),side=uv.y*PI*2.0;
          p=vec3(cos(b)*(r+cos(side)*width),.06+sin(h*PI)*1.55+hook*.25+sin(side)*width*.35,sin(b)*(r+cos(side)*width));
          p.y*=smoothstep(.0,.85,uOpening);p.y-=release*release*h*.45;
          vFade*=1.0-smoothstep(.62,.98,uRetire);
        #elif SPELL == 6
          float delay=fract(aPhase*.37)*.18;float retract=smoothstep(delay,.95,uRetire);float h=max(0.0,position.y);float root=aPhase*PI*.5;
          if(aUnit>=0.0&&abs(uQuantity-4.0)>.1){float original=aUnit*PI*2.0/(aUnit<3.5?4.0:8.0);root=aUnit*PI*2.0/uQuantity;p.xz=rot(original-root)*p.xz;n.xz=rot(original-root)*n.xz;}
          vec2 leafRadial=normalize(p.xz+vec2(.0001)),base=vec2(cos(root),sin(root))*.8;
          float bend=retract*(1.3+h*1.3),arc=h*max(.12,1.0-retract*.65);p.xz=base+(p.xz-base)*(1.0-retract*.55);
          p.xz+=vec2(cos(root),sin(root))*(1.0-cos(bend))*arc*.45;p.y=max(.025,arc*sin(bend+.001)/(bend+.001));
          if(aPart>1.5){float fold=smoothstep(.0,.7,retract);float attach=.35+floor(max(0.0,h-.35)/.43)*.43;float blade=uv.x*.55;vec2 radial=leafRadial;p.xz-=radial*blade*fold;p.y+=blade*sin(fold*PI*.8)*.35;}
          p.y*=smoothstep(.0,.85,uOpening);vFade*=1.0-smoothstep(.78,1.0,uRetire);
        #elif SPELL == 7
          p.yz=rot(uTime*2.7-aPhase)*p.yz;n.yz=rot(uTime*2.7-aPhase)*n.yz;if(aPart>.5){p.x-=aPart*.45;p.y+=sin(uTime*3.0-aPart)*.12;vFade*=.23*(1.0-aPart*.18);}
        #elif SPELL == 8
          float across=uv.x*2.0-1.0,a=across*1.6;
          float age=max(0.0,life-abs(across)*.12),grow=smoothstep(.0,.15,age),crash=smoothstep(.27,.58,age);
          float height=(.5+pow(max(0.0,1.0-across*across),.6)*.8)*grow;
          height*=1.0+sin(across*12.0-age*7.0)*.14+sin(across*23.0+age*4.0)*.07;
          float theta=position.y*PI*2.0,radial=.85+life*2.2;
          float roll=crash*1.35,yy=(1.0-cos(theta))*height*.5,rr=sin(theta)*(.25+height*.22);
          float y=yy*cos(roll)-rr*sin(roll),r=radial+yy*sin(roll)+rr*cos(roll);
          float breaking=smoothstep(.27+.04*sin(across*9.0),.61+.035*sin(across*13.0),age);
          float crown=pow(max(0.0,sin(position.y*PI)),2.0);y-=breaking*height*.95*crown;r+=breaking*crown*.35;vSandMass=max(0.0,y)/max(.01,height);
          p=vec3(sin(a)*r,-1.3+max(.025,y),cos(a)*r-.5);if(aPart>.5)p.y+=.016;
          n=normalize(vec3(sin(a)*sin(theta+roll),-cos(theta+roll),cos(a)*sin(theta+roll)));
          vFade*=1.0-smoothstep(.42,.67,age);
          if(aPart>1.5){
            float side=(aPhase/11.0)*2.0-1.0,born=.27+abs(side)*.12+sin(aPhase*2.4)*.025,local=max(0.0,life-born),on=smoothstep(.0,.055,local);
            float angle=side*1.6,rr=.85+life*2.2+local*.75;
            p=vec3(sin(angle)*rr,-1.3+max(.035,.82+local*.6-local*local*8.0),cos(angle)*rr-.5);
            p.y=-1.3+(p.y+1.3)*uSize;p.xz*=uSize;
            vec4 mv=modelViewMatrix*vec4(p,1.0);float width=(.42+local*.90)*on;
            mv.xy+=(uv-.5)*width*uSize*length(modelMatrix[1].xyz);vP=p;vN=normalize(mat3(viewMatrix)*vec3(-.45,.8,.55));vFade=on*(1.0-smoothstep(.32,.60,local));gl_Position=projectionMatrix*mv;return;
          }
        #elif SPELL == 9
          float bank=aUnit,origin=uStopTime<0.0?uTime:uStopTime;
          float cycle=fract(origin*.24+bank*.31);if(uRetire>0.0)cycle=min(.999,cycle+uRetire*.9);
          float packet=aUnit<2.5?step(2.5,aPhase):step(5.5,aPhase),side=pow(sin(uv.x*PI),.65);
          float local=clamp((cycle-.10-uv.x*.25)*2.4,0.0,1.0);
          float slide=smoothstep(.02,.88,local),build=smoothstep(.0,.16,cycle);
          float angle=bank*PI*2.0/uQuantity+.32+(uv.x-.5)*1.55;
          if(uQuantity>3.5)angle=bank*PI*2.0/uQuantity+.32+(uv.x-.5)*1.55*3.0/uQuantity;
          float crest=.82-slide*.52,radial=.12+uv.y*1.25;
          float profile=max(0.0,min(uv.y/max(.08,crest),(1.0-uv.y)/(1.0-crest)));
          float scar=exp(-pow((uv.y-crest)*6.0,2.0))*sin(slide*PI);
          float height=profile*side*(.17+build*.25)*(1.0-scar*.85)*(1.0-slide*.55);
          height+=sin(uv.x*19.0+bank)*.025*profile;
          if(packet>.5){radial=.18+(1.0-slide)*.66+(uv.y-.5)*.28;
            height=sin(uv.y*PI)*side*.20*sin(slide*PI);vFade*=sin(slide*PI);}
          p=vec3(cos(angle)*radial,.025+height*smoothstep(.0,.75,uOpening),sin(angle)*radial);
          float sink=smoothstep(.04+uv.y*.30,.86,uRetire);p.xz*=.72*(1.0-sink*(1.0-uv.y)*.85);vSandMass=height*(1.0-sink);p.y=.025+vSandMass;
          n=normalize(vec3(cos(angle)*(uv.y<crest?-1.3:1.0),1.0,sin(angle)*(uv.y<crest?-1.3:1.0)));
          vFade*=1.0-smoothstep(.74,.99,uRetire);
        #elif SPELL == 10
          if(aPart<1.5){float gather=1.0-smoothstep(0.0,.36,life)*.82;p*=gather;p.xz=rot(uTime*(1.0+life*3.0))*p.xz;vFade*=1.0-smoothstep(.35,.50,life);}else{float start=.31+fract(aPhase*.37)*.065;float age=max(0.0,life-start);float release=smoothstep(.0,.08,age);float a=aPhase*4.8;vec3 direction=normalize(vec3(cos(a),sin(aPhase*4.0)*.8,sin(a)));
          if(abs(uQuantity-10.0)>.1){float y=uQuantity<1.5?0.0:((aUnit+.5)/uQuantity*2.0-1.0)*.8;float azimuth=aUnit*2.399963;float radial=sqrt(1.0-y*y);direction=vec3(cos(azimuth)*radial,y,sin(azimuth)*radial);}
          vec3 side=normalize(cross(direction,vec3(0,1,0))),up=cross(direction,side);if(abs(uQuantity-10.0)>.1)n=side*cos(uv.y*PI*2.0)+up*sin(uv.y*PI*2.0);
          float head=exp(-pow((uv.x-.86)*13.0,2.0));float radius=(head*.052+uv.x*.006)*(1.0-smoothstep(.12,.30,age));p=direction*(age*8.0+uv.x*(1.30-age*2.8))+(side*cos(uv.y*PI*2.0)+up*sin(uv.y*PI*2.0))*radius;vFade*=release*(1.0-smoothstep(.15,.34,age));}
        #elif SPELL == 11
          float turn=-uTime*2.4+aPhase*.1;p.yz=rot(turn)*p.yz;n.yz=rot(turn)*n.yz;p.yz*=1.0+.08*sin(uv.x*12.0-uTime*5.0+aPhase);
        #elif SPELL == 12
          if(abs(uQuantity-7.0)>.1){float r=aUnit<.5?0.0:.55+mod(aUnit,2.0)*.35;float angle=(aUnit-1.0)*PI*2.0/max(1.0,uQuantity-1.0);p.xz+=(vec2(cos(angle),sin(angle))-vec2(cos(aUnit*2.4),sin(aUnit*2.4)))*r;}
          float pop=uRetire>0.0?clamp(uRetire*1.55-fract(aPhase*.23)*.3,0.0,1.0):fract(uTime*.24+aPhase*.17);p.y*=.8+sin(pop*PI)*.5;p.y*=smoothstep(.0,.6,uOpening);vFade*=1.0-smoothstep(.91,1.0,pop);
        #endif
        #if SPELL != 4
          #if KIND == 3
            p.y=-1.3+(p.y+1.3)*uSize;p.xz*=uSize;
          #else
            p*=uSize;
          #endif
        #endif
        vP=p;vN=normalize(normalMatrix*n);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
      }`,t=`uniform float uRetire;varying float vPart;uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying vec3 vN;varying vec3 vP;varying float vFade;varying float vPhase;varying float vSandMass;${re}${O}${Be}${Fe}
      #if SPELL == 3
        varying vec2 vStroke;varying float vHalfLength;
      #endif
      void main(){
        #if SPELL == 3
          vec3 cyan=pow(uColor,vec3(.55))*vec3(.65,1.4,1.0);
          if(vPart>3.5){
            vec2 q=vUv*2.0-1.0;float r=length(q),a=atan(q.y,q.x),t=uTime,n=noise2(vec2(cos(a),sin(a))*5.0+t*.8);
            float energy=0.0;
            if(vPart<4.5){
              float warped=r+(n-.5)*.10+(noise2(vec2(cos(a),sin(a))*17.0-t*2.0)-.5)*.025;
              float flicker=.25+.75*smoothstep(.24,.72,noise2(vec2(cos(a),sin(a))*4.0+floor(t*16.0)));
              float rim=(exp(-pow((warped-.68)*80.0,2.0))+exp(-pow((warped-.59)*110.0,2.0))*.65)*flicker;
              float swirl=pow(max(0.0,sin(a*3.0+log(max(.08,r))*13.0-t*11.0)),30.0)*(1.0-smoothstep(.12,.7,r));
              energy=rim*.8+swirl*.4+exp(-pow((warped-.63)*8.0,2.0))*(.08+n*.19)+exp(-r*r*12.0)*.16;
            }else{
              float front=.2+min(t,.75)*.75;
              float ripple=exp(-pow((r-front-(n-.5)*.04)*70.0,2.0));
              energy=exp(-r*r*9.0)*.25+ripple*.16+exp(-pow((r-front)*12.0,2.0))*.08;
            }
            gl_FragColor=vec4(cyan+vec3(pow(energy,3.0)),energy*vFade*(1.0-smoothstep(.82,1.0,r)));${R}gl_FragColor.rgb*=min(1.0,gl_FragColor.a);gl_FragColor.a=min(1.0,gl_FragColor.a)*.6;return;
          }
          if(vPart>2.5){vec2 q=vUv*2.0-1.0;float r=length(q),hot=exp(-r*r*145.0),inner=exp(-r*r*35.0),halo=exp(-r*r*4.5),streak=exp(-q.y*q.y*1400.0-abs(q.x)*4.0);
            gl_FragColor=vec4(mix(uColor,cyan,inner)+vec3(hot*2.0),(hot+inner*.6+halo*.22+streak*.42)*vFade*(1.0-smoothstep(.8,1.0,r)));${R}gl_FragColor.rgb*=min(1.0,gl_FragColor.a);gl_FragColor.a=min(1.0,gl_FragColor.a)*.6;return;}
          float edge=length(vec2(max(0.0,abs(vStroke.x)-vHalfLength),vStroke.y)),core=exp(-edge*edge*180.0),sheath=exp(-edge*edge*40.0),halo=exp(-edge*edge*6.0);
          gl_FragColor=vec4(mix(uColor,cyan,sheath)+vec3(core*1.5),(core+sheath*.65+halo*.18)*(1.0-smoothstep(.8,1.0,edge))*vFade);${R}gl_FragColor.rgb*=min(1.0,gl_FragColor.a);gl_FragColor.a=min(1.0,gl_FragColor.a)*.6;return;
        #endif
        #if SPELL == 0
          if(vPart>1.5){
            float age=max(0.0,uTime/3.0-fract(vPhase*.618034)*.10);vec2 q=vUv*2.0-1.0;
            float spin=age*3.0+vPhase;q=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*q;
            vec3 n=noiseGradient(q*2.5+vec2(vPhase*7.0,-age*2.0));float d=length(q)+(n.x-.5)*.30;
            vec2 lit=smokeOptics(q,n.yz*2.5,n.x,vN);float burn=smoothstep(.45,.96,age);
            float alpha=(1.0-smoothstep(.76,.98,d))*smoothstep(.05+burn*.65,.20+burn*.65,n.x+(1.0-d)*.5)*vFade;
            float heat=.12+n.x*.39+(1.0-d)*.30+lit.x*.16;
            vec3 c=mix(uColor*.23,uColor*1.08,toonStep(.4,heat));c=mix(c,vec3(1,.91,.53),toonStep(.67,heat));
            if(alpha<.005)discard;gl_FragColor=vec4(c,alpha);${R}return;
          }
        #endif
        #if SPELL == 8
          if(vPart>1.5){vec2 q=vUv*2.0-1.0;vec3 nn=noiseGradient(q*2.7+vec2(vPhase*6.0,-uTime*.8));float d=length(q)+(nn.x-.5)*.32;
            float alpha=(1.0-smoothstep(.62,.98,d))*smoothstep(.05,.23,nn.x+(1.0-d)*.25)*vFade;
            vec2 optic=smokeOptics(q,nn.yz*2.7,nn.x,vN);vec3 c=mix(uColor*.7,vec3(.83,.96,1),toonStep(.42,optic.x*.5+nn.x*.3+.2));
            if(alpha<.004)discard;gl_FragColor=vec4(c,alpha);${R}return;}
        #endif
        vec3 shadingNormal=normalize(vN);
        #if SPELL == 0 || SPELL == 5 || SPELL == 6 || SPELL == 11
          shadingNormal=normalize(cross(dFdx(vP),dFdy(vP)));
        #endif
        float shade=.25+.65*abs(dot(shadingNormal,normalize(vec3(-.4,.8,.5))));float alpha=vFade;float ink=0.0;
        #if SPELL == 0
          float age=max(0.0,uTime/3.0-fract(vPhase*.618034)*.10);
          float n=noise2(vec2(vUv.x*6.0-age*4.0,vUv.y*3.0+vPhase*1.7));
          float curl=noise2(vec2(vUv.x*12.0-age*6.0,vUv.y*5.0+vPhase));
          float burn=smoothstep(.43,.93,age)*(1.0-vUv.x*.4);
          float tear=n*.65+curl*.20+sin(vUv.x*PI)*.25-burn*1.35;
          alpha*=smoothstep(.01,.09,tear)*(1.0-smoothstep(.64,.86,age));
          shade=.13+n*.27+shade*.20+pow(max(0.0,sin(vUv.y*PI*2.0+vUv.x*4.0-age*3.0)),3.0)*.35;
        #elif SPELL == 3
          shade=.52+.35*pow(abs(cos(vUv.y*6.283)),3.0);
        #elif SPELL == 4
          float axial=pow(max(0.0,cos(vP.x*7.0-uTime*8.0)),10.0);shade=vPart<.5?.93:.6+axial*.3;
          alpha*=vPart>1.5?.16+.12*axial:vPart>.5?sin(vUv.x*3.14159)*(.55+.3*axial):.94;
        #elif SPELL == 5 || SPELL == 7
          #if SPELL == 5
            alpha*=1.0-smoothstep(.87,1.0,uRetire);
            float curse=fract(vUv.x*8.0-uTime*.9+vPhase*.17);
            float etch=1.0-smoothstep(.04,.13,abs(curse-.5));
            float stain=noise2(vec2(vUv.x*5.0-uTime*1.1,vUv.y*2.0+vPhase));
            shade=mix(.14,.47,smoothstep(.51,.67,stain));shade=max(shade,etch*.77*pow(abs(sin(vUv.y*PI*2.0)),7.0));
            alpha*=smoothstep(uRetire*.8-.12,uRetire*.8+.08,stain+vUv.x*.18);
            alpha*=smoothstep(.0,.06,vUv.x);
          #endif
          #if SPELL == 7
            shade*=.64;
          #endif
          #if SPELL == 7
            shade+=.22*pow(max(0.0,sin(vUv.x*14.0-uTime*3.0)),8.0);
          #endif
        #elif SPELL == 8
          float foam=noise2(vec2(vUv.x*23.0,vUv.y*5.0-uTime*1.8));float age=max(.0,uTime/3.2-abs(vUv.x*2.0-1.0)*.17);
          float crest=pow(vUv.y,5.0),breakup=smoothstep(.29,.62,age);
          alpha*=smoothstep(.0,.08,sin(vUv.x*PI))*smoothstep(.015,.10,vSandMass);
          shade=.16+.42*max(0.0,dot(shadingNormal,normalize(vec3(-.4,.8,.5))))+foam*.17;
          if(vPart>1.5){shade=.18+shade*.65;float top=sin(vUv.y*PI*2.0);shade=max(shade,smoothstep(.52,.8,top)*.93);alpha*=smoothstep(.0,.12,sin(vUv.x*PI));}
          else if(vPart>.5){shade=.94;alpha*=smoothstep(.35,.64,foam)*.88;}
          else{float torn=foam+(1.0-vUv.y)*.20;alpha*=smoothstep(breakup*.52-.08,breakup*.52+.08,torn);}
        #elif SPELL == 9
          float grain=noise2(vec2(vUv.x*34.0,vUv.y*13.0+uTime*4.0));float slide=pow(.5+.5*sin(vUv.y*39.0+uTime*13.0+sin(vUv.x*28.0)*2.0),16.0);
          shade=.18+max(.0,dot(shadingNormal,normalize(vec3(-.65,.65,.35))))*.28+noise2(vec2(vUv.x*10.0,vUv.y*14.0+uTime*4.0))*.20;alpha*=smoothstep(.015,.065,vSandMass);alpha*=smoothstep(.0,.12,sin(vUv.x*PI))*smoothstep(.0,.10,sin(vUv.y*PI));alpha*=1.0-smoothstep(.61+vUv.y*.15,.80+vUv.y*.15,uRetire);
        #elif SPELL == 10
          shade=vPart>1.5?mix(.44,.98,smoothstep(.72,.84,vUv.x)):.75;alpha*=vPart>1.5?pow(vUv.x,1.4)*.95:1.0;
        #elif SPELL == 11
          float flow=noise2(vec2(vUv.x*8.0+uTime*1.6,vPhase*3.4+vUv.y*2.0));alpha*=smoothstep(.0,.06,vUv.x)*(1.0-smoothstep(.8,1.0,vUv.x))*smoothstep(.05,.20,flow)*.85;shade=.19+shade*.30+pow(max(0.0,sin(vUv.y*PI*2.0)),4.0)*.27+pow(max(0.0,sin(vUv.x*12.0+uTime*6.0+vPhase)),8.0)*.16;
        #endif
        #if SPELL == 12
          float pop=uRetire>0.0?clamp(uRetire*1.55-fract(vPhase*.23)*.3,0.0,1.0):fract(uTime*.24+vPhase*.17);float hole=smoothstep(.62,.81,pop);float edge=1.0-hole-vUv.y+sin(vUv.x*31.4+vPhase)*hole*.045;alpha*=smoothstep(-.015,.03,edge);float rim=1.0-smoothstep(.0,.07,abs(edge));float membrane=pow(1.0-abs(dot(shadingNormal,vec3(0,0,1))),2.0);shade=.10+shade*.30+max(rim,membrane)*.55;alpha*=.22+max(rim,membrane)*.65;
        #elif SPELL == 6
          if(vPart>1.5)alpha*=1.0-smoothstep(.48-uRetire*.42,.52-uRetire*.42,abs(vUv.y-.5));
        #endif
        #if SPELL != 0 && SPELL != 3 && SPELL != 4 && SPELL != 8 && SPELL != 9 && SPELL != 10 && SPELL != 11 && SPELL != 12
          float edge=abs(dot(normalize(vN),vec3(0,0,1)));ink=1.0-smoothstep(.04,.13+fwidth(edge),edge);
        #endif
        vec3 c=mix(toonShade(uColor,shade),uColor*.09,ink*.8);
        #if SPELL == 0
          c=mix(uColor*.25,uColor*1.08,toonStep(.36,shade));c=mix(c,vec3(1.0,.92,.58),toonStep(.65,shade));
        #elif SPELL == 8
          if(vPart>.5&&vPart<1.5)c=vec3(.83,.96,1.0);
          if(vPart>1.5)c=mix(c,vec3(.83,.96,1.0),smoothstep(.55,.85,sin(vUv.y*PI*2.0)));
        #endif
        if(alpha<.003)discard;gl_FragColor=vec4(c,alpha);${R}
      }`,o=Pe(f(),ie(t,M,{uRetire:Q.uLifeEnd,uOpening:Q.uLifeStart},!1,{SPELL:i}),2);if(o.name="school-body",o.material.depthWrite=i!==0&&i!==3&&i!==4&&i!==10&&i!==11&&i!==12,i===12&&(o.material.side=l.FrontSide),i===3&&Ye(o.material),[0,3,5,6,8,9,10,12].includes(i)&&(o.material.userData.ownLifecycle=!0),u===2){let a=ie(`uniform vec3 uColor;uniform float uTime;
        #if SPELL == 9
          uniform float uLifeStart,uLifeEnd;
        #endif
        varying vec2 vUv;${re}${Fe}
        float line(vec2 p,vec2 a,vec2 b,float w){vec2 v=b-a;return 1.0-smoothstep(w,w+.006,length(p-a-v*clamp(dot(p-a,v)/dot(v,v),0.0,1.0)));}
        void main(){vec2 p=(vUv-.5)*3.5;float r=length(p),a=atan(p.y,p.x),m=0.0;float inner=0.0;
          #if SPELL == 2
            float box=max(abs(p.x),abs(p.y));m=band(box-1.3,.018)+band(box-1.43,.012);vec2 cell=abs(fract((p+.325)/.65)-.5);m+=max(band(cell.x-.45,.015),band(cell.y-.45,.015))*step(box,1.3)*.35;
          #elif SPELL == 5
            for(int i=0;i<3;i++){float t=float(i)*2.094;vec2 q=mat2(cos(t),-sin(t),sin(t),cos(t))*p;m+=line(q,vec2(.18,-.08),vec2(1.2,.28),.055)+line(q,vec2(1.2,.28),vec2(.93,.58),.055)+line(q,vec2(.93,.58),vec2(.76,.3),.055);}m+=band(r-.6,.024)*(.5+.5*cos(a*9.0));m*=1.2+.5*sin(uTime*2.5-a*3.0);inner=(1.0-smoothstep(0.0,1.4,r))*.08;
          #elif SPELL == 6
            float leaf=.9+.27*cos(a*6.0);m=band(r-leaf,.025)+band(r-1.42,.014);m+=band(sin(a*3.0)*r,.018)*step(r,1.15);inner=step(r,leaf)*.07;
          #elif SPELL == 9
            for(int i=0;i<3;i++){float t=float(i)*2.094;vec2 b=vec2(cos(t),sin(t))*1.68,c=vec2(cos(t+2.094),sin(t+2.094))*1.68;m+=line(p,b,c,.026)+line(p,b*.74,c*.74,.012);}m+=band(r-.38,.018);inner=exp(-r*r*2.0)*.15;
          #elif SPELL == 12
            float lobes=1.04+.21*cos(a*3.0);m=band(r-lobes,.032)+band(r-lobes*.76,.015);float ripple=fract(r*2.5-uTime*.45);m+=band(ripple-.5,.035)*step(r,lobes)*.25;inner=step(r,lobes)*.14;
          #endif
          float sweep=.45+.55*pow(.5+.5*sin(a*2.0-uTime*1.5+r*3.0),3.0);float alpha=clamp(m*sweep+inner,0.0,.92);
          #if SPELL == 9
            alpha*=smoothstep(.0,.75,uLifeStart)*(1.0-smoothstep(.76,1.0,uLifeEnd));
          #endif
          if(alpha<.003)discard;gl_FragColor=vec4(toonShade(uColor,.35+sweep*.5),alpha);${R}}`,Le,{},!1,{SPELL:i});i===9&&(a.userData.ownLifecycle=!0);let s=Pe(new l.PlaneGeometry(3.5,3.5),a,0);s.rotation.x=-Math.PI/2,s.position.y=.018,z(s)}if(u===0){for(let s=0;s<(i===7?3:4);s++)g((n,y)=>{let w=s*B/4+n*3,q=(1-n)*.3,de=Math.sin(n*Math.PI)*.065*(y*2-1);return[-n*2.8,Math.cos(w)*q+de,Math.sin(w)*q+de*.3]},24,2,0,s);let a=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vPhase;${Fe}
        void main(){float broken=smoothstep(.1,.3,.5+.5*sin(vUv.x*29.0+uTime*5.0+vPhase));float a=pow(1.0-vUv.x,1.6)*sin(vUv.y*3.14159)*broken*uDetail;gl_FragColor=vec4(toonShade(uColor,.62),a*.75);${R}}`,`attribute float aPhase;uniform float uTime;varying vec2 vUv;varying float vPhase;
        void main(){vUv=uv;vPhase=aPhase;vec3 p=position;p.x-=.38*uSize;float a=uTime*1.4+aPhase;p.yz=mat2(cos(a),-sin(a),sin(a),cos(a))*p.yz;p.yz+=sin(uv.x*12.0-uTime*4.0+aPhase)*uv.x*.06;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,{},!1);Pe(f(),a,1).name="school-trail"}let x=ie(`uniform vec3 uColor;varying vec2 vUv;varying float vFade;varying float vLight;${Fe}
      void main(){vec2 q=vUv*2.0-1.0;float a=1.0-smoothstep(.45,1.0,length(q));
        #if SPELL == 1 || SPELL == 2 || SPELL == 10
          a=1.0-smoothstep(.5,.9,abs(q.x)+abs(q.y));
        #elif SPELL == 3
          a=exp(-q.y*q.y*35.0)*(1.0-smoothstep(.4,1.0,abs(q.x)));
        #elif SPELL == 7 || SPELL == 11
          a=(1.0-smoothstep(.1,.7,abs(q.y)))*(1.0-smoothstep(.65,1.0,abs(q.x)));
        #endif
        vec3 color=toonShade(uColor,vLight);
        #if SPELL == 3
          color=uColor*1.3+vec3(exp(-dot(q,q)*14.0)*1.8);
        #endif
        if(a*vFade<.003)discard;gl_FragColor=vec4(color,a*vFade*uDetail);${R}}`,`attribute vec4 seed;uniform float uTime,uStopTime,uQuantity;
#if SPELL == 12 || SPELL == 9
uniform float uLifeEnd,uLifeStart;
#endif
uniform float uStretch;varying vec2 vUv;varying float vFade;varying float vLight;${re}
      void main(){vUv=uv;${p}float f=fract(seed.x+uTime*(.25+seed.w*.3)),a=seed.y*6.283;vec3 p=vec3(0);float scale=.035+seed.w*.055;vFade=sin(f*PI)*alive*.7;vLight=.45+seed.w*.4;
        #if SPELL == 0
          float t=max(0.0,uTime-seed.x*.6);p=vec3((seed.y-.5)*(1.0+t),-1.25+t*(1.4+seed.z)-t*t*.2,(seed.z-.5)*(.4+t*.5));scale*=.6;vFade*=1.0-smoothstep(.55,1.0,life);
        #elif SPELL == 1 || SPELL == 7 || SPELL == 11
          p=vec3(-.38*uSize-f*2.8,cos(a)*(f*.4+.1),sin(a)*(f*.4+.1));scale*=1.0-f*.5;
          #if SPELL == 11
            p.yz*=uSize;scale*=.23*uSize;
          #endif
        #elif SPELL == 2
          p=vec3((floor(seed.y*5.0)-2.0)*.65,f*1.2,(floor(seed.z*5.0)-2.0)*.65);scale*=.6;
        #elif SPELL == 3
          float t=max(0.0,uTime-.23-seed.x*.1),r=(1.0-exp(-t*4.0))*(.8+seed.z*2.8);p=vec3(cos(a)*r,-1.3+sin(min(t,1.0)*PI)*seed.z*1.35,sin(a)*r);vFade*=smoothstep(.0,.04,t)*(1.0-smoothstep(.35,.95,t))*(1.0-step(.13,seed.w));scale*=uSize*1.4;
        #elif SPELL == 4
          float end=seed.x<.5?-1.0:1.0;p=vec3(end*2.4+end*f*.2/max(uStretch,.001),cos(a)*(.3+f*.7)*uSize,sin(a)*(.3+f*.7)*uSize);vFade*=smoothstep(0.0,.25,uTime);
        #elif SPELL == 5
          p=vec3(cos(a+uTime*.3)*(.3+f),f*1.3,sin(a+uTime*.3)*(.3+f))*uSize;scale*=.42*uSize;vLight=.35;
        #elif SPELL == 6
          p=vec3(cos(a)*(.3+seed.z),f*1.8,sin(a)*(.3+seed.z));scale*=.7;
        #elif SPELL == 8
          float across=seed.y*2.0-1.0,delay=abs(across)*.17+sin(across*7.0)*.025;
          float born=(.34+delay)*3.2+seed.x*.26,t=max(0.0,uTime-born),r=.7+born/3.2*2.1+.4+t*1.2;
          p=vec3(sin(across*1.6)*r,max(-1.27,-.55+t*(.35+seed.z*.7)-t*t*2.4),cos(across*1.6)*r-.5);
          vLight=.8+seed.w*.18;vFade=smoothstep(.0,.06,t)*(1.0-smoothstep(.40,1.0,t))*.88;
          scale=seed.x<.18?.08+seed.w*.08:.035+seed.w*.045;scale*=1.0+step(p.y,-1.26)*.55;
        #elif SPELL == 9
          float bank=floor(seed.y*uQuantity),angle=bank*PI*2.0/uQuantity+.32+(seed.z-.5)*1.55;
          if(uQuantity>3.5)angle=bank*PI*2.0/uQuantity+.32+(seed.z-.5)*1.55*3.0/uQuantity;
          float cycle=fract((uStopTime<0.0?uTime:uStopTime)*.24+bank*.31);if(uStopTime>=0.0)cycle=min(.999,cycle+uLifeEnd*.90);
          float local=clamp((cycle-.10-seed.z*.25)*2.4,0.0,1.0),fall=smoothstep(.02,.88,local),crest=.82-.52*fall;
          float v=crest*(1.0-f),r=.10+v*1.23,bankHeight=pow(sin(seed.z*PI),.65)*(.17+smoothstep(.0,.16,cycle)*.25);
          p=vec3(cos(angle)*r*.72,.035+bankHeight*(1.0-f)*(1.0-fall*.85),sin(angle)*r*.72);
          scale=.025+seed.w*.025;vLight=.45+seed.w*.35;vFade*=smoothstep(.27,.4,cycle)*(1.0-smoothstep(.82,.99,cycle))*smoothstep(.0,.7,uLifeStart)*(1.0-smoothstep(.7,1.0,uLifeEnd));
        #elif SPELL == 10
          float outAge=max(.0,life-.36),r=life<.36?(1.0-life/.36)*1.6:outAge*(2.8+seed.w*2.1);
          float sy=seed.z*2.0-1.0,radial=sqrt(max(.0,1.0-sy*sy));a+=outAge*(.6+seed.w);
          p=vec3(cos(a)*radial*r,sy*r,sin(a)*radial*r);vLight=.72+seed.w*.25;vFade*=1.0-smoothstep(.64+seed.x*.13,.83+seed.x*.15,life);
        #elif SPELL == 12
          float bubble=floor(seed.y*uQuantity),ba=bubble*2.4,br=bubble<.5?0.0:.55+mod(bubble,2.0)*.35;
          if(abs(uQuantity-7.0)>.1)ba=(bubble-1.0)*PI*2.0/max(1.0,uQuantity-1.0);
          float flight=uStopTime<0.0?fract(uTime*.24+bubble*.238-.65):max(0.0,uLifeEnd*1.55-fract(bubble*1.4*.23)*.3-.62);
          float splash=flight*4.0,angle=seed.x*PI*2.0;p=vec3(cos(ba)*br+cos(angle)*splash*.3,max(.04,.16+splash*.5-splash*splash*.7),sin(ba)*br+sin(angle)*splash*.3);
          scale*=.6;vLight=.6+seed.w*.3;vFade=smoothstep(.0,.025,flight)*(1.0-smoothstep(.15,.28,flight))*smoothstep(.0,.3,uLifeStart)*(1.0-smoothstep(.85,1.0,uLifeEnd));
        #endif
        #if SPELL == 0 || SPELL == 3 || SPELL == 8 || SPELL == 10
          p.y=-1.3+(p.y+1.3)*uSize;p.xz*=uSize;
        #elif SPELL == 9
          p*=uSize;
        #endif
        vec4 mv=modelViewMatrix*vec4(p,1.0);vec2 card=position.xy*scale;
        #if SPELL == 3
          vec2 along=(modelViewMatrix*vec4(cos(a),.5,sin(a),0)).xy;along=length(along)<.0001?vec2(1,0):normalize(along);card=along*card.x*4.0+vec2(-along.y,along.x)*card.y*.8;
        #endif
        #if SPELL == 7 || SPELL == 11
          card.x*=2.5;
        #endif
        mv.xy+=card;gl_Position=projectionMatrix*mv;
      }`,{},!1,{SPELL:i});if($e(new l.PlaneGeometry(1,1),S,1,x,3).name="school-particles",(i===12||i===9)&&(x.userData.ownLifecycle=!0),i===12){let a=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vFade;${re}${Fe}
        void main(){vec2 q=vUv*2.0-1.0;float cloud=(1.0-smoothstep(.35,1.0,length(q)))*smoothstep(.2,.7,noise2(q*2.0+uTime*.3));gl_FragColor=vec4(toonShade(uColor,.28),cloud*vFade*.65*uDetail);${R}}`,`attribute vec4 seed;uniform float uTime,uStopTime,uLifeStart,uLifeEnd;varying vec2 vUv;varying float vFade;
        void main(){vUv=uv;float f=uStopTime<0.0?fract(seed.x+uTime*.16):min(1.0,fract(seed.x+uStopTime*.16)+uLifeEnd*.65),a=seed.y*6.283+uTime*.25;vec3 p=vec3(cos(a)*(.3+seed.z),.12+f*.35,sin(a)*(.3+seed.z));vec4 mv=modelViewMatrix*vec4(p,1.0);mv.xy+=position.xy*vec2(.65,.28);vFade=sin(f*3.14159)*smoothstep(.0,.5,uLifeStart)*(1.0-smoothstep(.65,1.0,uLifeEnd));gl_Position=projectionMatrix*mv;}`,{},!1);$e(new l.PlaneGeometry(1,1),32,.0625,a,4).name="school-mist",a.userData.ownLifecycle=!0}}if(!(dt({THREE:l,spec:e,cap:S,uniforms:b,animated:K,mesh:Pe,instanced:$e,shader:ie,output:R,variation:we})||Vt({THREE:l,spec:e,cap:S,uniforms:b,animated:K,mesh:Pe,instanced:$e,shader:ie,noise:re,output:R})||Gt({THREE:l,spec:e,cap:S,uniforms:b,materials:X,animated:K,mesh:Pe,instanced:$e,shader:ie,output:R})||Ot({THREE:l,spec:e,cap:S,uniforms:b,geometries:J,materials:X,animated:K,mesh:Pe,instanced:$e,shader:ie,output:R})||Et({THREE:l,spec:e,cap:S,uniforms:b,geometries:J,animated:K,mesh:Pe,instanced:$e,shader:ie,output:R})||Ht({THREE:l,spec:e,cap:S,uniforms:b,lifeUniforms:Q,materials:X,mesh:Pe,instanced:$e,shader:ie,output:R})||Xt({THREE:l,spec:e,cap:S,mesh:Pe,instanced:$e,shader:ie,output:R})||Jt({THREE:l,kind:u,variant:v,cap:S,uniforms:b,lifeUniforms:Q,materials:X,mesh:Pe,instanced:$e,shader:ie,output:R})||Yt({THREE:l,kind:u,variant:v,instanced:$e,shader:ie,output:R})||Wt({THREE:l,spec:e,kind:u,variant:v,cap:S,group:F,uniforms:b,lifeUniforms:Q,geometries:J,materials:X,allocations:xe,animated:K,mesh:Pe,instanced:$e,corePart:z,shader:ie,noise:re,output:R})))if(v>=4)Ce();else{let k=function(B,H,g){let $=ie(`
      uniform vec3 uColor;uniform float uTime;uniform float uRole;
      varying vec2 vUv;${re}
      void main(){
        vec2 p=vUv*2.0-1.0;float r=length(p),a=atan(p.y,p.x);
        float rays=pow(abs(sin(a*(uRole<0.5?6.0:9.0)+uTime*2.0)),20.0);
        float halo=exp(-r*r*7.5)*0.5;
        float core=exp(-r*r*75.0);
        float crown=band(r-(0.38+sin(uTime*9.0)*0.025),0.012)*(0.4+0.6*pow(abs(sin(a*8.0-uTime*3.0)),4.0));
        float alpha=(halo+core*0.8+rays*exp(-r*5.0)*0.7+crown*0.4)*(1.0-smoothstep(0.8,1.0,r));
        #if KIND == 1
          #if VARIANT == 0
            float aperture=band(r-0.34,0.022)*(0.45+0.55*pow(abs(cos(a*3.0-uTime*1.4)),8.0));
            float splash=pow(max(0.0,cos(a*7.0+sin(a*11.0+uTime*6.0))),14.0)*exp(-r*4.2);
            alpha=core+halo*0.65+(uRole<0.5?aperture:splash)*0.7;
          #elif VARIANT == 1
            float cycle=fract(uTime*1.2-uRole*0.38);
            alpha=core*0.6+halo*0.35+band(r-cycle*0.85,0.026)*(1.0-cycle)*0.85;
            alpha+=pow(max(0.0,cos(a*4.0-uTime)),18.0)*exp(-r*5.0)*0.35;
          #elif VARIANT == 2
            float phase=uTime,release=smoothstep(1.52,1.60,phase),impact=smoothstep(1.61,1.65,phase);
            if(uRole<0.5){
              float intake=fract(r*2.5+phase*1.1);
              float iris=pow(max(0.0,cos(a*5.0-r*9.0+phase*2.5)),12.0);
              alpha=(core*1.2+halo*0.65+iris*exp(-r*3.5)*0.65+band(intake-0.5,0.055)*(1.0-r)*0.25)*(0.1+min(phase/1.52,1.0));
            }else{
              float turbulence=noise2(p*7.0+vec2(phase*2.0,-phase*3.0));
              float corona=exp(-pow((r-0.28-(turbulence-0.5)*0.14)*12.0,2.0));
              float shock=fract(max(0.0,phase-1.62)*1.7);
              alpha=(core*1.5+halo*0.5+corona*0.5+band(r-shock*0.88,0.026)*sin(shock*PI)*0.65)*impact;
            }
          #else
            float jitter=noise2(vec2(cos(a),sin(a))*7.0+floor(uTime*18.0));
            float forks=pow(max(0.0,cos(a*(uRole<0.5?5.0:11.0)+jitter*4.0)),24.0);
            core=exp(-r*r*100.0);
            halo=exp(-r*r*5.5);
            float streak=exp(-p.y*p.y*1100.0)*exp(-abs(p.x)*5.0);
            alpha=core+halo*.42+forks*exp(-r*9.0)*.55+streak*.18;
          #endif
          alpha*=1.0-smoothstep(0.85,1.0,r);
        #endif
        vec3 color=uColor*(1.1+core)+vec3(core*0.45);
        #if KIND == 1 && VARIANT == 3
          color=uColor*(.9+core)+vec3(core*1.7);
        #endif
        gl_FragColor=vec4(color,alpha*(0.88+sin(uTime*17.0)*0.12)*uDetail);${R}
      }`,i,{uRole:{value:g}}),ye=Pe(new l.PlaneGeometry(H,H),$,4);return ye.position.x=B,ye};u===5?$e(new l.PlaneGeometry(1,1),S,1,ie(at,Ze,{},!1,{CLOUD:1}),0):($e(u===0&&v===2?new l.OctahedronGeometry(.7):new l.PlaneGeometry(1,1),S,u===3?.86:1,ie(at,Ze,{},!0,{CLOUD:0}),3),u===3&&$e(new l.PlaneGeometry(1,1),Math.min(v===0?116:128,Math.ceil(S*.14)),.14,ie(at,Ze,{},!1,{CLOUD:1}),0));let i="varying vec2 vUv;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(0.0,0.0,0.0,1.0);mv.xy+=position.xy*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}";if(u===0)if(v===0){let B=[],H=[],g=[];for(let t=0;t<=48;t++)for(let o=0;o<=20;o++){let x=t/48,a=o/20*Math.PI*2,s=Math.pow(Math.sin(x*Math.PI),.6)*(.12+.5*x);B.push(-2.65+x*4.05,Math.cos(a)*s,Math.sin(a)*s),H.push(x,o/20)}for(let t=0;t<48;t++)for(let o=0;o<20;o++){let x=t*21+o;g.push(x,x+1,x+20+1,x+1,x+20+2,x+20+1)}let f=new l.BufferGeometry;f.setAttribute("position",new l.Float32BufferAttribute(B,3)),f.setAttribute("uv",new l.Float32BufferAttribute(H,2)),f.setIndex(g);let p=ie(`uniform float uTime;uniform vec3 uColor;varying vec2 vUv;varying vec3 vN;varying vec3 vView;${re}${Fe}
        void main(){float h=vUv.x,a=vUv.y*PI*2.0,t=uTime;
          vec2 flowUV=vec2(h*8.0+t*2.7,cos(a)*1.6+sin(a)*2.1);
          float roll=noise2(flowUV),curl=noise2(flowUV*1.71+vec2(t*.9,3.7));
          // \u53EA\u5728\u524D\u7DE3\u548C\u5C3E\u7AEF\u505A\u5927\u584A\u4FB5\u8755\uFF0C\u4E2D\u592E\u4FDD\u6301\u9023\u7E8C\uFF1B\u4E0D\u9760\u788E\u7247\u5806\u51FA\u4E3B\u9AD4\u3002
          float tear=roll*.68+curl*.32;
          float front=smoothstep(.78,1.0,h),back=1.0-smoothstep(.04,.40,h);
          if(tear<.16+front*.29+back*.34+sin(a*3.0+h*9.0+t*4.0)*back*.10)discard;
          vec3 n=normalize(vN),eye=normalize(vView);float roundness=abs(dot(n,eye));
          float turn=.5+.5*dot(n,normalize(vec3(-.3,.75,.6)));
          float heat=.10+roundness*.20+turn*.26+roll*.34+sin(h*10.0+a*2.0+t*6.0)*.10;
          // Keep the existing shape and three Toon bands; concentrate heat at the head.
          float headHeat=smoothstep(.40,.86,h);
          heat+=mix(-.04,.04,headHeat);
          vec3 c=mix(uColor*.38,uColor*mix(.90,1.12,headHeat),toonStep(.40,heat));
          c=mix(c,mix(uColor,vec3(1.0,.88,.46),.6)*1.2,toonStep(.64+.12*(1.0-headHeat),heat));
          gl_FragColor=vec4(c,1.0);${R}}`,`${re}
        uniform float uTime;varying vec2 vUv;varying vec3 vN;varying vec3 vView;
        vec3 flamePoint(float h,float a){
          float t=uTime,body=smoothstep(.28,.68,h),scale=mix(1.0,uSize,body);
          float wave=sin(h*12.0+a*3.0+t*6.5),eddy=sin(h*8.0-a*2.0+t*4.1);
          float capAngle=clamp((h-.8)/.2,0.0,1.0)*PI*.5;
          float capFade=h>=1.0?0.0:cos(capAngle);
          float r=h>.8?pow(sin(.8*PI),.6)*.52*capFade:pow(max(.00001,sin(h*PI)),.6)*(.12+.5*h);
          r*=1.0+(wave*.28+eddy*.20)*mix(1.0,capFade,smoothstep(.78,.9,h));
          float spin=a+h*2.7+sin(h*6.0+t*3.2)*.30;
          float x=h>.8?.59+.52*sin(capAngle):-2.65+h*4.05;
          x+=(sin(a*3.0+t*5.5)*.07+eddy*.06)*smoothstep(.60,.82,h)*capFade*capFade;
          x+=sin(t*4.1)*.035*smoothstep(.78,1.0,h);
          x+=sin(a*3.0+h*8.0+t*5.0)*.35*(1.0-smoothstep(.05,.48,h));
          // \u8EF8\u5411\u63A5\u5408\u6BD4\u622A\u9762\u7E2E\u653E\u66F4\u665A\u958B\u59CB\uFF0C\u907F\u514D\u6700\u5927\u5C3A\u5BF8\u628A\u5C3E\u90E8\u6298\u56DE\u81EA\u8EAB\u3002
          x+=(x-.65)*(uSize-1.0)*smoothstep(.55,.90,h);
          vec2 bend=vec2(sin(h*5.0+t*3.0),cos(h*7.0+t*2.7))*(.04+(.9-h)*.10);
          vec2 crossSection=vec2(cos(spin),sin(spin))*r+bend;
          return vec3(x,crossSection*scale);
        }
        void main(){vUv=uv;float h=clamp(uv.x,.001,1.0),a=uv.y*PI*2.0;vec3 p=flamePoint(h,a);
          float nh=min(h,.998);
          vec3 dh=flamePoint(min(nh+.001,1.0),a)-flamePoint(max(nh-.001,0.0),a);
          vec3 da=flamePoint(nh,a+.003)-flamePoint(nh,a-.003);
          vN=normalMatrix*normalize(cross(da,dh));vec4 mv=modelViewMatrix*vec4(p,1.0);vView=-mv.xyz;gl_Position=projectionMatrix*mv;}`,{},!1);p.side=l.DoubleSide,p.transparent=!1,p.depthWrite=!0;let M=Pe(f,p,2);M.name="projectile-core"}else if(v===1){let M=function(n){let y=[],w=[],q=[],de=[];for(let ke=0;ke<(n?6:5);ke++)for(let Oe=0;Oe<(n?2:1);Oe++){let Ee=Oe?10:32,Xe=y.length/3;for(let He=0;He<=Ee;He++)for(let Je=0;Je<2;Je++)y.push(He/Ee,ke,Je*2-1),w.push(He/Ee,Je),q.push(Oe);for(let He=0;He<Ee;He++){let Je=Xe+He*2;de.push(Je,Je+1,Je+2,Je+1,Je+3,Je+2)}}let ge=new l.BufferGeometry;return ge.setAttribute("position",new l.Float32BufferAttribute(y,3)),ge.setAttribute("uv",new l.Float32BufferAttribute(w,2)),ge.setAttribute("aBranch",new l.Float32BufferAttribute(q,1)),ge.setIndex(de),ge},o=function(n){let y=ie(t,`${re}uniform float uTime;attribute float aBranch;varying vec2 vUv;varying float vFade;
          vec3 mainPoint(float h,float id){float a=id*1.256637+${n?"h*1.8":"h*.5"},tick=floor(uTime*12.0+id*.7),cell=h*22.0;
            float j=mix(hash(vec2(floor(cell),tick+id)),hash(vec2(floor(cell)+1.0,tick+id)),fract(cell))-.5;
            float coarse=h*6.0,bend=mix(hash(vec2(floor(coarse)+id*11.0,tick)),hash(vec2(floor(coarse)+1.0+id*11.0,tick)),fract(coarse))-.5;
            float r=sin(h*PI)*(${n?".42":".34+id*.095"}+bend*.75+j*.14);
            ${n?"return vec3(.79-h*1.52,cos(a)*r,sin(a)*r);":"float attach=mix(uSize,1.0,smoothstep(0.0,.65,h));return vec3(.85+.65*uSize-h*(3.0+sin(id*3.1)*.35)-.65*(uSize-1.0)*smoothstep(0.0,1.0,h),cos(a)*r*attach,sin(a)*r*attach);"}
          }
          vec3 pointAt(float h,float id){if(aBranch<.5)return mainPoint(h,id);float root=.36+mod(id,3.0)*.12,a=id*1.256637+root*1.8;return mainPoint(root,id)+vec3(-.65*h,cos(a)*h*.55,sin(a)*h*.55)+vec3(0,sin(h*19.0+floor(uTime*14.0)+id)*.08,sin(h*23.0+id)*.065)*sin(h*PI);}
          void main(){vUv=uv;float h=position.x,id=position.y;vec4 mv=modelViewMatrix*vec4(pointAt(h,id),1);
            vec4 p0=modelViewMatrix*vec4(pointAt(max(0.0,h-.002),id),1),p1=modelViewMatrix*vec4(pointAt(min(1.0,h+.002),id),1);vec2 delta=p1.xy-p0.xy;
            vec2 side=length(delta)<.00001?vec2(0,1):normalize(vec2(-delta.y,delta.x));float width=${n?"id<2.0?.30:.16":"id<.5?.48:.23"};
            width*=mix(1.0,.12,h)*(.8+.2*sin(h*39.0+id));if(aBranch>.5)width*=.38*(1.0-h*.8);
            mv.xy+=side*position.z*width*${n?"length(modelMatrix[1].xyz)":"mix(uSize,1.0,smoothstep(0.0,.65,h))*length(modelMatrix[1].xyz)"};
            float pulse=.65+.35*pow(max(0.0,cos(h*24.0-uTime*13.0+id)),8.0);
            vFade=${n?"(id<2.0?.85:.5)*(.6+.4*hash(vec2(id,floor(uTime*15.0+id))))":"(id<.5?1.0:.55)*pulse"}*(1.0-smoothstep(.65,1.0,h));if(aBranch>.5)vFade*=.3+.7*step(.4,hash(vec2(id,floor(uTime*12.0+id))));
            gl_Position=projectionMatrix*mv;}`);return y.side=l.DoubleSide,Pe(M(n),y,3)},B=[],H=[],g=[];for(let n=0;n<=12;n++)for(let y=0;y<=8;y++){let w=n/12,q=y/8*Math.PI*2,de=.16*Math.pow(Math.sin(w*Math.PI),.8)*(1+.32*Math.sin(n*2.7+y*1.9));B.push((w*2-1)*.85,Math.cos(q)*de,Math.sin(q)*de),H.push(w,y/8)}for(let n=0;n<12;n++)for(let y=0;y<8;y++){let w=n*9+y;g.push(w,w+1,w+8+1,w+1,w+8+2,w+8+1)}let f=new l.BufferGeometry;f.setAttribute("position",new l.Float32BufferAttribute(B,3)),f.setAttribute("uv",new l.Float32BufferAttribute(H,2)),f.setIndex(g);let p=Pe(f,ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;
        void main(){float charge=.5+.5*sin(vUv.x*17.0+uTime*12.0),streak=pow(.5+.5*cos(vUv.y*18.8496+sin(vUv.x*17.0-uTime*9.0)*1.7),5.0);
          gl_FragColor=vec4(uColor*vec3(.25,.85,1.7)+vec3(streak*1.8),(.04+streak*.36)*(.6+charge*.4));${R}}`,"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}"),2);p.name="projectile-core",p.position.x=.85,z(p);let t=`uniform vec3 uColor;varying vec2 vUv;varying float vFade;
        void main(){float d=abs(vUv.y*2.0-1.0),core=1.0-smoothstep(.12,.28,d),edge=exp(-d*d*12.0),halo=exp(-d*d*3.5);
          float a=max(core,edge*.65+halo*.38)*(1.0-smoothstep(.75,1.0,d))*vFade;
          vec3 blue=pow(uColor,vec3(2.2))*vec3(.12,.65,2.2);gl_FragColor=vec4(mix(blue,vec3(.75,.95,1.0)*1.5,core),a*uDetail);${R}}`;o(!1).name="projectile-trails";let x=o(!0);x.name="projectile-envelope",x.position.x=.85,z(x);let a=ie(`uniform vec3 uColor;varying vec2 vUv;void main(){vec2 q=vUv*2.0-1.0;float a=exp(-q.y*q.y*5.0)*pow(max(0.0,1.0-q.x*q.x),1.8)*.32;gl_FragColor=vec4(uColor*vec3(.06,.25,1.8),a*uDetail);${R}}`,"varying vec2 vUv;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(position.x,0,0,1);vec2 axis=(modelViewMatrix*vec4(1,0,0,0)).xy;vec2 side=length(axis)<.00001?vec2(0,1):normalize(vec2(-axis.y,axis.x));mv.xy+=side*position.y*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}");a.side=l.DoubleSide;let s=Pe(new l.PlaneGeometry(2.2,1.6),a,1);s.name="plasma-core-halo",s.position.x=.85,z(s)}else if(v<3){let B=function(M,t,o=6,x=8){let a=[],s=[],n=[];for(let w=0;w<=x;w++){let q=w/x,de=Math.pow(Math.sin(q*Math.PI),.9)*(.65+.35*q);for(let ge=0;ge<=o;ge++){let ke=ge/o*Math.PI*2,Oe=1+.13*Math.sin(ke*3+.8);a.push((q*2-1)*M,Math.cos(ke)*t*de*Oe,Math.sin(ke)*t*de),s.push(q,ge/o)}}for(let w=0;w<x;w++)for(let q=0;q<o;q++){let de=w*(o+1)+q;n.push(de,de+1,de+o+1,de+1,de+o+2,de+o+1)}let y=new l.BufferGeometry;return y.setAttribute("position",new l.Float32BufferAttribute(a,3)),y.setAttribute("uv",new l.Float32BufferAttribute(s,2)),y.setIndex(n),y.computeVertexNormals(),y},H=function(M,t=28,o=5){let x=[],a=[],s=[],n=[];for(let w of M){let q=x.length/3;for(let de=0;de<=t;de++)for(let ge=0;ge<=o;ge++)x.push(de/t,Math.cos(ge/o*Math.PI*2),Math.sin(ge/o*Math.PI*2)),a.push(de/t,ge/o),s.push(...w);for(let de=0;de<t;de++)for(let ge=0;ge<o;ge++){let ke=q+de*(o+1)+ge;n.push(ke,ke+1,ke+o+1,ke+1,ke+o+2,ke+o+1)}}let y=new l.BufferGeometry;return y.setAttribute("position",new l.Float32BufferAttribute(x,3)),y.setAttribute("uv",new l.Float32BufferAttribute(a,2)),y.setAttribute("aStream",new l.Float32BufferAttribute(s,4)),y.setIndex(n),y},g=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying vec3 vN;varying vec3 vV;varying vec3 vP;${re}${Fe}
        void main(){float rim=pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.0);vec3 c;float alpha=0.97;
          #if VARIANT == 1
            float charge=pow(max(0.0,sin(vP.x*13.0+uTime*9.0)),12.0);
            float stripe=pow(abs(cos(vUv.y*18.85+vP.x*2.0)),20.0);
            c=toonShade(uColor,.24+rim*.40+stripe*.31+charge*.21);
          #else
            float lit=max(0.0,dot(normalize(vN),normalize(vec3(-0.35,0.8,0.5))));
            float edge=pow(abs(cos(vUv.y*18.85)),24.0);
            float sweep=pow(max(0.0,sin(vP.x*3.0-uTime*2.4)),24.0);
            float fracture=1.0-smoothstep(0.02,0.065,abs(sin(vP.x*16.0+vP.y*26.0+vP.z*19.0)));
            c=toonShade(uColor,.18+lit*.53+rim*.17+sweep*.24);
          #endif
          gl_FragColor=vec4(c,alpha);${R}}`,`uniform float uTime;varying vec2 vUv;varying vec3 vN;varying vec3 vV;varying vec3 vP;
        void main(){vUv=uv;vec3 p=position;vP=p;
          #if VARIANT == 1
            p.yz*=0.88+0.12*sin(uTime*9.0-p.x*5.0);
          #endif
          vec4 mv=modelViewMatrix*vec4(p,1.0);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,{},!1);g.side=l.FrontSide,g.depthWrite=!0,g.transparent=!1;let $=B(.85,.22,6,2);if(v===2){$.dispose();let M=[],t=[],o=[];for(let[x,a,s,n,y,w,q]of[[.85,.23,.08,0,0,0,.2],[.65,.15,-.3,.23,.08,-.27,.8],[.49,.13,-.46,-.17,.17,.35,2],[.58,.14,-.36,-.03,-.24,.16,4.1],[.3,.1,-.62,.2,-.16,-.5,1.6]]){let de=B(x,a,6,2),ge=de.toNonIndexed();de.dispose(),ge.rotateX(q),ge.rotateZ(w),ge.translate(s,n,y),ge.computeVertexNormals(),M.push(...ge.attributes.position.array),t.push(...ge.attributes.normal.array),o.push(...ge.attributes.uv.array),ge.dispose()}$=new l.BufferGeometry,$.setAttribute("position",new l.Float32BufferAttribute(M,3)),$.setAttribute("normal",new l.Float32BufferAttribute(t,3)),$.setAttribute("uv",new l.Float32BufferAttribute(o,2))}let ye=Pe($,g,2);ye.position.x=.85,ye.name="projectile-core",z(ye),v===2&&K.push(()=>{ye.rotation.x=Math.sin(D*.7)*.12});let f=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vPhase;varying float vFace;${re}${Fe}
        void main(){float h=vUv.x,t=uTime,alpha;vec3 c;
          #if VARIANT == 1
            float packet=pow(max(0.0,sin(h*26.0+t*14.0+vPhase)),10.0);
            alpha=(.18+.75*toonStep(.35,packet))*sin(h*PI);c=toonShade(uColor,.50+packet*.35);
          #else
            float frost=noise2(vec2(h*19.0+t*1.8,vUv.y*7.0+vPhase));
            alpha=pow(1.0-h,1.5)*smoothstep(0.0,.14,h)*(.12+.18*toonStep(.5,frost));c=toonShade(uColor,.53);
          #endif
          gl_FragColor=vec4(c,alpha*uDetail);${R}}`,`${re}uniform float uTime;attribute vec4 aStream;varying vec2 vUv;varying float vPhase;varying float vFace;
        void main(){float h=position.x,t=uTime,phase=aStream.w;vUv=uv;vPhase=phase;
          float a=aStream.x;float radius=aStream.z;float width;vec3 p;
          #if VARIANT == 1
            float tick=floor(t*18.0);a+=h*.65;
            float j=sin(floor(h*13.0)*17.0+tick+phase)*.055*sin(h*PI);
            radius=radius*sin(h*PI)+j;width=.009+sin(h*PI)*.012;
            p=vec3(.85+.65*uSize-h*aStream.y,cos(a)*radius,sin(a)*radius);
          #else
            radius*=sin(h*PI);a+=h*.7+sin(t*.6+phase)*.12;width=.009+sin(h*PI)*.025;
            p=vec3(.85-.3*uSize-h*aStream.y,cos(a)*radius,sin(a)*radius);
          #endif
          float attach=mix(uSize,1.0,smoothstep(0.0,.65,h));p.yz*=attach;
          // \u5C3E\u7AEF\u4F4D\u7F6E\u56FA\u5B9A\uFF0C\u53EA\u6709\u8FD1\u5F48\u9AD4\u7684\u63A5\u5408\u7BC4\u570D\u96A8\u6838\u5FC3\u5C3A\u5BF8\u6539\u8B8A\u3002
          #if VARIANT == 1
            p.x-=.65*(uSize-1.0)*smoothstep(0.0,1.0,h);
          #else
            p.x+=.3*(uSize-1.0)*smoothstep(0.0,1.0,h);
          #endif
          vec3 normal=vec3(0.0,position.y,position.z);p+=normal*width*attach;
          vec4 mv=modelViewMatrix*vec4(p,1.0);vFace=abs(dot(normalize(normalMatrix*normal),normalize(-mv.xyz)));gl_Position=projectionMatrix*mv;}`,{},!1),p=Pe(H(v===1?[[.1,3,.26,.3],[1.5,2.65,.38,1.7],[2.8,3.4,.21,3.2],[4.2,2.8,.34,4.6],[5.4,3.15,.25,5.8]]:[[.5,2.6,.34,.3],[2.7,2,.4,1.7],[4.8,2.35,.28,3.2]],24,5),f,3);if(p.name="projectile-trails",v===1){let M=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vPhase;${re}${Fe}
          void main(){float cut=noise2(vec2(floor(vUv.x*9.0),floor(uTime*16.0)+vPhase));float flash=.35+.65*step(.36,cut);float a=sin(vUv.x*PI)*flash;gl_FragColor=vec4(toonShade(uColor,.74),a*uDetail);${R}}`,`${re}uniform float uTime;attribute vec4 aStream;varying vec2 vUv;varying float vPhase;
          void main(){vUv=uv;vPhase=aStream.w;float h=position.x;float tick=floor(uTime*16.0);float a=aStream.x;
            float jitter=sin(floor(h*10.0)*18.0+tick+aStream.w)*.08;float r=sin(h*PI)*(aStream.z+jitter);
            vec3 p=vec3(.72-h*aStream.y,cos(a)*r,sin(a)*r);p.yz+=position.yz*.012;
            gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,{},!1),t=Pe(H([[.4,1.5,.38,.1],[1.8,1.2,.46,1.2],[3.2,1.6,.39,2.7],[4.7,1.35,.42,4.1],[.7,.8,.52,5.3],[3.6,.9,.54,6.9]],20,3),M,4);t.position.x=.85,t.name="projectile-envelope",z(t)}}else{let B=[],H=[],g=[];for(let x=0;x<6;x++){let a=new l.OctahedronGeometry(.13);for(let s=0;s<a.attributes.position.count;s++)B.push(...a.attributes.position.array.slice(s*3,s*3+3)),H.push(...a.attributes.normal.array.slice(s*3,s*3+3)),g.push(x);a.dispose()}let $=new l.BufferGeometry;$.setAttribute("position",new l.Float32BufferAttribute(B,3)),$.setAttribute("normal",new l.Float32BufferAttribute(H,3)),$.setAttribute("aOrbit",new l.Float32BufferAttribute(g,1)),$.setAttribute("aUnit",new l.Float32BufferAttribute(g,1));let ye=Pe($,ie(`uniform vec3 uColor;varying vec3 vN;varying float vQuantityFade;${Fe}void main(){if(vQuantityFade<.5)discard;float l=abs(dot(normalize(vN),normalize(vec3(-0.5,0.8,0.4))));gl_FragColor=vec4(toonShade(uColor,.2+l*.75),1.0);${R}}`,`uniform float uTime,uQuantity,uSpread;attribute float aOrbit;varying vec3 vN;varying float vQuantityFade;
        void main(){vQuantityFade=step(aOrbit,uQuantity-.5);float a=aOrbit*(uQuantity==3.0?2.094395:6.283185307/uQuantity)-uTime*3.0;vec3 p=position*vec3(1.4,0.6,0.6);p+=vec3(sin(a*2.0)*0.09,cos(a)*0.26*uSpread,sin(a)*0.26*uSpread);vN=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,{},!1),3);ye.name="arcane-missile-cores",ye.position.x=.85,z(ye);let f=[],p=[],M=[];for(let x=0;x<6;x++){let a=f.length/3;for(let s=0;s<=64;s++)for(let n=0;n<2;n++)f.push(s/64,x,n*2-1),p.push(s/64,n);for(let s=0;s<64;s++){let n=a+s*2;M.push(n,n+1,n+2,n+1,n+3,n+2)}}let t=new l.BufferGeometry;t.setAttribute("position",new l.Float32BufferAttribute(f,3)),t.setAttribute("uv",new l.Float32BufferAttribute(p,2)),t.setAttribute("aUnit",new l.Float32BufferAttribute(f.filter((x,a)=>a%3===1),1)),t.setIndex(M);let o=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vQuantityFade;${Fe}void main(){if(vQuantityFade<.5)discard;float edge=abs(vUv.y*2.0-1.0);float a=(1.0-toonStep(.78,edge))*pow(1.0-vUv.x,1.2);float rune=pow(max(0.0,cos(vUv.x*44.0+uTime*5.0)),10.0);float packet=0.32+0.55*rune+0.13*sin(vUv.x*32.0+uTime*6.0);gl_FragColor=vec4(toonShade(uColor,.45+packet*.4),a*(.5+.5*toonStep(.55,packet))*uDetail);${R}}`,`uniform float uTime,uQuantity,uSpread;varying vec2 vUv;varying float vQuantityFade;
        void main(){vUv=uv;vQuantityFade=step(position.y,uQuantity-.5);float h=position.x,a=position.y*(uQuantity==3.0?2.094395:6.283185307/uQuantity)-uTime*3.0+h*12.0;float r=(0.26*mix(uSize,1.0,smoothstep(0.0,0.35,h))+h*0.16)*uSpread;vec3 p=vec3(0.85-h*3.5,cos(a)*r,sin(a)*r);vec4 mv=modelViewMatrix*vec4(p,1.0);mv.y+=position.z*(0.02+(1.0-h)*0.045)*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}`,{},!1);Pe(t,o,2).name="arcane-missile-trails"}if(u===1){let H=function(g,$,ye=0){let f=[],p=[],M=[],t=[],o=[];for(let a=g-1;a>=0;a--)for(let s=ye;s>=0;s--){let n=f.length/3,y=s?24:$;for(let w=0;w<=y;w++)for(let q=0;q<2;q++)f.push(w/y,a,q*2-1),p.push(w/y,q),M.push(a),t.push(s);for(let w=0;w<y;w++){let q=n+w*2;o.push(q,q+1,q+2,q+1,q+3,q+2)}}let x=new l.BufferGeometry;return x.setAttribute("position",new l.Float32BufferAttribute(f,3)),x.setAttribute("uv",new l.Float32BufferAttribute(p,2)),x.setAttribute("aUnit",new l.Float32BufferAttribute(M,1)),x.setAttribute("aRole",new l.Float32BufferAttribute(t,1)),x.setIndex(o),x};k(-2.4,v===2?2.1:v===3?1.8:1,0),k(2.4,v===2?2.6:v===3?2.5:1.4,1);let B=`varying vec2 vUv;varying float vArcFade;uniform vec3 uColor;
      void main(){float edge=abs(vUv.y*2.0-1.0),core=exp(-edge*edge*130.0),sheath=exp(-edge*edge*26.0),halo=exp(-edge*edge*5.0);
        float alpha=(core+sheath*.5+halo*.23)*(1.0-smoothstep(.75,1.0,edge))*vArcFade;
        gl_FragColor=vec4(uColor*(.9+sheath*.65)+vec3(core*1.8),alpha);${R}}`;if(v<2){let g=ie(`varying vec2 vUv;varying vec3 vN;varying vec3 vV;uniform float uTime,uQuantity;uniform vec3 uColor;${re}
        void main(){float v=vUv.y,t=uTime;float alpha=0.6;vec3 c=uColor*1.2;
        #if VARIANT == 0
          float filament=pow(max(0.0,cos(vUv.x*PI*8.0-v*31.0+t*8.0)),20.0);
          float facing=abs(dot(normalize(vN),normalize(vV)));alpha=0.48+filament*0.35;c+=vec3(0.35)+uColor*filament*0.6+vec3(pow(facing,6.0)*0.3);
        #elif VARIANT == 1
          float packet=pow(max(0.0,cos(uQuantity==4.0?v*PI*8.0-t*8.0:v*6.283185307*uQuantity-t*8.0*(uQuantity/4.0))),12.0);float fins=pow(abs(cos(vUv.x*PI*4.0)),6.0);alpha=0.035+packet*(0.55+fins*0.45);c+=vec3(packet*0.8);
        #endif
        gl_FragColor=vec4(c,alpha);${R}}`,`varying vec2 vUv;varying vec3 vN;varying vec3 vV;uniform float uTime,uQuantity;
        void main(){vUv=uv;vec3 p=position;
        #if VARIANT == 1
          float packet=pow(max(0.0,cos(uQuantity==4.0?uv.y*25.13274-uTime*8.0:uv.y*6.283185307*uQuantity-uTime*8.0*(uQuantity/4.0))),6.0);p.xz*=0.35+packet*0.9;
        #endif
        p.xz*=uSize;vec4 mv=modelViewMatrix*vec4(p,1.0);vN=normalMatrix*normal;vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`),$=v===1?.12:.045,ye=Pe(new l.CylinderGeometry($,$,4.8,12,48,!0),g,2);if(ye.rotation.z=-Math.PI/2,v===1&&(ye.name="pulse-body"),v===0){let f=ie(`varying vec2 vUv;uniform vec3 uColor;uniform float uTime;${re}
          void main(){float filament=pow(max(0.0,cos(vUv.x*PI*6.0-vUv.y*24.0+uTime*3.0)),24.0);gl_FragColor=vec4(uColor,0.08+filament*0.28);${R}}`),p=Pe(new l.CylinderGeometry(.13,.13,4.8,24,64,!0),f,1);p.rotation.z=-Math.PI/2,z(p,"xz")}else{let f=ie(`varying float vFade;uniform vec3 uColor;void main(){gl_FragColor=vec4(uColor*1.7,vFade*uDetail);${R}}`,`attribute vec4 seed;uniform float uTime;uniform float uStretch;varying float vFade;
          void main(){float life=fract(seed.x+uTime*0.38);vec3 p=vec3(position.z,position.y,position.x);float x;
            x=-2.4+life*4.8;p.yz*=uSize*(0.7+sin(life*3.14159)*0.6);vFade=sin(life*3.14159)*0.85;
          p.x/=uStretch;p.x+=x;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`);$e(new l.TorusGeometry(.26,.012,5,32),12,.025,f,3)}}else if(v===3){let g=ie(B,`varying vec2 vUv;varying float vArcFade;attribute float aRole;uniform float uTime,uQuantity,uStretch;${re}
        float jag(float h,float cells,float seed){float x=h*cells,k=floor(x);return mix(hash(vec2(k,seed)),hash(vec2(k+1.0,seed)),fract(x))*2.0-1.0;}
        vec3 current(float h,float id){float f=floor(uTime*18.0)+id*31.0,env=sin(h*PI);
          vec2 bend=vec2(jag(h,8.0,f),jag(h,7.0,f+23.0))*(id<.5?.40:.48);
          bend+=vec2(jag(h,72.0,f+71.0),jag(h,68.0,f+121.0))*.075;
          return vec3(h*4.8-2.4,bend*env*uSize);}
        vec3 point(float h,float id,float role){if(role<.5)return current(h,id);
          float root=.16+(role-1.0)*.26+hash(vec2(id,role))*.08,angle=id*2.4+role*2.1;
          vec3 p=current(root,id);float f=floor(uTime*15.0)+id*17.0+role*9.0;
          p+=vec3(h*(.45+hash(vec2(id,role+9.0))*.45)/uStretch,cos(angle)*h*.62,sin(angle)*h*.62)*uSize;
          p.yz+=vec2(jag(h,14.0,f),jag(h,17.0,f+7.0))*sin(h*PI)*.10*uSize;return p;}
        void main(){vUv=uv;float h=position.x,id=position.y,role=aRole;
          float gate=step(id,uQuantity-.5),spark=.3+.7*step(.32,hash(vec2(floor(uTime*13.0),id*7.0+role*11.0)));
          vArcFade=gate*(role<.5?(id<.5?1.0:.48):spark*.55)*(role<.5?1.0:1.0-smoothstep(.65,1.0,h));
          float width=(role<.5?(id<.5?.34:.080):.065*(1.0-h*.82))*uSize;
          vec4 mv=modelViewMatrix*vec4(point(h,id,role),1.0);
          vec4 ahead=modelViewMatrix*vec4(point(min(1.0,h+.035),id,role),1.0),behind=modelViewMatrix*vec4(point(max(0.0,h-.035),id,role),1.0);
          vec2 tangent=ahead.xy-behind.xy;float len=length(tangent);vec2 normal=len>.00001?vec2(-tangent.y,tangent.x)/len:vec2(0.0,1.0);
          mv.xy+=normal*position.z*width*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}`,{},!1);Pe(H(12,96,3),g,3).name="arc-ray-branches"}if(v===2){let g=[],$=[],ye=[];for(let M=0;M<5;M++){let t=g.length/3;for(let o=0;o<=64;o++)for(let x=0;x<2;x++)g.push(o/64,x*2-1,M),$.push(o/64,x);for(let o=0;o<64;o++){let x=t+o*2;ye.push(x,x+1,x+2,x+1,x+3,x+2)}}let f=new l.BufferGeometry;f.setAttribute("position",new l.Float32BufferAttribute(g,3)),f.setAttribute("uv",new l.Float32BufferAttribute($,2)),f.setIndex(ye),Pe(f,ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vBlade;${re}
        void main(){float phase=uTime,h=vUv.x,edge=abs(vUv.y*2.0-1.0);float release=smoothstep(1.52,1.60,phase);
          float head=clamp((phase-1.52)*10.0,0.0,1.08);float gate=1.0-smoothstep(head-0.035,head,h);
          float fiber=0.6+0.4*noise2(vec2(h*24.0-uTime*25.0,edge*5.0+vBlade));float core=exp(-edge*edge*24.0);
          float a=(1.0-smoothstep(0.55,1.0,edge))*fiber*release*gate;
          if(vBlade<0.5)a=max(a,exp(-edge*edge*90.0)*0.09);
          gl_FragColor=vec4(uColor*(1.5+core*0.5)+vec3(core*0.65),a*(vBlade<0.5?0.95:0.5));${R}}`,`uniform float uTime;varying vec2 vUv;varying float vBlade;
        void main(){vUv=uv;float h=position.x,id=position.z;vBlade=id;float phase=uTime;float release=smoothstep(1.52,1.60,phase);
          float a=id*1.256637+uTime*0.25;float profile=pow(max(0.0,sin(h*3.14159)),0.55);float diamonds=pow(abs(sin(h*12.56637-phase*3.0)),3.0);
          float width=(id<0.5?0.035:0.05+profile*(0.12+diamonds*0.14))*uSize;
          if(id>0.5)width*=release;float bend=sin(h*15.0-id+uTime*9.0)*0.035*profile*release*uSize;
          vec3 p=vec3(h*4.8-2.4,cos(a)*(position.y*width+bend),sin(a)*(position.y*width+bend));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`),3);let p=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vFade;void main(){float edge=abs(vUv.y*2.0-1.0);float core=exp(-edge*edge*16.0);gl_FragColor=vec4(uColor*1.8+vec3(core*0.35),core*vFade*uDetail);${R}}`,`attribute vec4 seed;uniform float uTime;uniform float uStretch;varying vec2 vUv;varying float vFade;
        void main(){vUv=uv;float phase=uTime,h=uv.x;float charge=min(phase/1.52,1.0);float a=seed.x*6.28318-h*2.6-uTime*2.1;
          float r=(1.0-h)*(0.35+charge*0.65);vec3 p=vec3(-2.4-(1.0-h)*(0.3+seed.y*0.55)/uStretch,cos(a)*r*uSize,sin(a)*r*uSize);
          p.yz+=vec2(cos(a),sin(a))*position.y*0.028*uSize;
          vFade=sin(h*3.14159)*(0.15+charge*0.8)*(1.0-smoothstep(1.55,1.75,phase)*0.40);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`);$e(new l.PlaneGeometry(1,1,32,1),7,.016,p,3)}for(let g of[-1,1]){if(v===3){let f=ie(B,`varying vec2 vUv;varying float vArcFade;uniform float uTime,uEnd,uStretch;${re}
          vec3 point(float h,float id){float frame=floor(uTime*15.0+id*.3),angle=id*2.39996+uEnd*.7;
            float reach=(uEnd<0.0?.62:1.05)*(.55+hash(vec2(id,uEnd))* .6)*uSize;
            float cell=h*18.0,k=floor(cell),j=mix(hash(vec2(k,frame+id*13.0)),hash(vec2(k+1.0,frame+id*13.0)),fract(cell))-.5;
            float r=h*reach;return vec3(uEnd*2.4+(sin(id*4.7)*r*.38+j*.10*uSize*sin(h*PI))/uStretch,cos(angle)*r+j*.16*uSize*sin(h*PI),sin(angle)*r+j*.13*uSize*sin(h*PI));}
          void main(){vUv=uv;float h=position.x,id=position.y;
            float pulse=.2+.8*step(.38,hash(vec2(floor(uTime*12.0+id*.3),id+uEnd*12.0)));
            vArcFade=pulse*(1.0-smoothstep(.55,1.0,h));
            vec4 mv=modelViewMatrix*vec4(point(h,id),1.0),a=modelViewMatrix*vec4(point(min(1.0,h+.04),id),1.0),b=modelViewMatrix*vec4(point(max(0.0,h-.04),id),1.0);
            vec2 d=a.xy-b.xy;float len=length(d);vec2 n=len>.00001?vec2(-d.y,d.x)/len:vec2(0.0,1.0);
            mv.xy+=n*position.z*(.115*(1.0-h*.85))*uSize*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}`,{uEnd:{value:g}},!1);Pe(H(9,24),f,2).name=g<0?"arc-source-corona":"arc-impact-corona";continue}let $=ie(`uniform vec3 uColor;uniform float uTime;uniform float uEnd;varying vec2 vUv;${re}
        void main(){vec2 p=vUv*2.0-1.0;float r=length(p),a=atan(p.y,p.x);float alpha;
        #if VARIANT == 0
          alpha=band(r-0.58,0.018)+band(r-0.76,0.008)*step(0.65,sin(a*8.0-uTime));
        #elif VARIANT == 1
          float wave=fract(uTime*1.2);alpha=band(r-wave*0.92,0.024)*(1.0-wave)+band(r-0.3,0.018);
        #elif VARIANT == 2
          float phase=uTime,charge=min(phase/1.52,1.0),release=smoothstep(1.61,1.65,phase);
          if(uEnd<0.0){float iris=pow(max(0.0,cos(a*5.0-r*6.0-uTime*2.5)),10.0);alpha=(band(r-0.48,0.016)+iris*band(r-0.64,0.09))*charge+exp(-r*r*18.0)*(0.1+charge*0.6);}
          else{float pulse=fract(max(0.0,phase-1.62)*1.7);alpha=(band(r-0.48,0.02)*0.65+band(r-pulse*0.94,0.035)*(1.0-pulse)+pow(max(0.0,cos(a*9.0+uTime*5.0)),12.0)*exp(-r*4.0))*release;}
        #else
          float n=noise2(vec2(a*12.0,floor(uTime*16.0)));alpha=band(r-0.55-n*0.18,0.018)+pow(max(0.0,sin(a*11.0+uTime*5.0)),32.0)*exp(-r*2.0)*0.5;
        #endif
        gl_FragColor=vec4(uColor*1.4,alpha*0.8*uDetail);${R}}`,Le,{uEnd:{value:g}}),ye=Pe(new l.PlaneGeometry(g<0?1:1.3,g<0?1:1.3),$,2);ye.rotation.y=Math.PI/2,ye.position.x=g*2.4}}if(u===2){let B=ie(`
      uniform vec3 uColor;uniform float uTime;varying vec2 vUv;${re}
      float segment(vec2 p,vec2 a,vec2 b){vec2 d=b-a;return length(p-a-d*clamp(dot(p-a,d)/dot(d,d),0.0,1.0));}
      float ink(float d,float w){return band(d,w)+exp(-abs(d)*120.0)*0.12;}
      float polygon(vec2 p,float sides,float radius,float rotation){float a=atan(p.y,p.x)+rotation;float sector=2.0*PI/sides;return cos(floor(0.5+a/sector)*sector-a)*length(p)-radius;}
      void main(){
        vec2 p=(vUv-0.5)*2.0;float r=length(p),a=atan(p.y,p.x),t=uTime;
        if(r>0.99)discard;
        float inkSum=ink(r-0.94,0.003)+ink(r-0.9,0.0018)+ink(r-0.74,0.003);
        float spin=a-t*0.09;
        float cells=(spin+PI)/6.28318*36.0;
        vec2 q=vec2((fract(cells)-0.5)*1.8,(r-0.821)*16.0);
        float id=floor(cells);
        float rune=segment(q,vec2(-0.22,-0.42),vec2(-0.22,0.42));
        rune=min(rune,segment(q,vec2(-0.22,0.31),vec2(0.27,0.10+mod(id,3.0)*0.10)));
        rune=min(rune,segment(q,vec2(-0.22,-0.15),vec2(0.28,-0.35)));
        if(mod(id,2.0)<1.0)rune=min(rune,segment(q,vec2(0.25,-0.35),vec2(0.25,0.34)));
        inkSum+=ink(rune,0.035)*step(0.77,r)*(1.0-step(0.875,r));
        float outerTicks=pow(abs(sin(a*48.0+t*0.12)),32.0)*band(r-0.968,0.012);
        inkSum+=outerTicks*0.7;
        #if VARIANT == 0
          // \u82B1\u74E3\u8207\u56DB\u5411\u6CBB\u7642\u5341\u5B57\u3002
          float petals=0.35+0.16*cos(a*8.0+t*0.12);
          inkSum+=ink(r-petals,0.004)+ink(r-0.6,0.002);
          inkSum+=ink(r-0.17,0.004);
          inkSum+=ink(segment(p,vec2(-0.12,0),vec2(0.12,0)),0.022);
          inkSum+=ink(segment(p,vec2(0,-0.12),vec2(0,0.12)),0.022);
          float ang=floor((a+PI/4.0)/(PI/2.0))*PI/2.0;
          vec2 c=vec2(cos(ang),sin(ang))*0.65;
          vec2 d=p-c;
          inkSum+=ink(segment(d,vec2(-0.035,0),vec2(0.035,0)),0.009)+ink(segment(d,vec2(0,-0.035),vec2(0,0.035)),0.009);
        #elif VARIANT == 1
          // \u4E94\u5411\u708E\u8F2A\uFF1A\u9577\u77ED\u5206\u660E\u7684\u706B\u5203\uFF0C\u907F\u514D\u4EA4\u758A\u4E09\u89D2\u5F62\u9020\u6210\u96DC\u4E82\u3002
          float sector=2.0*PI/5.0;float angle=mod(a-t*0.055+sector*0.5,sector)-sector*0.5;
          vec2 f=vec2(cos(angle),sin(angle))*r;
          float curve=0.12*sin((f.x-0.18)*7.0);
          float blade=ink(f.y-curve,0.008)*smoothstep(0.14,0.24,f.x)*(1.0-smoothstep(0.54,0.65,f.x));
          float echo=ink(f.y+0.055-curve*0.6,0.003)*smoothstep(0.23,0.32,f.x)*(1.0-smoothstep(0.48,0.60,f.x));
          inkSum+=blade+echo;
          inkSum+=ink(r-0.115,0.005)+ink(polygon(p,5.0,0.075,t*0.055),0.007);
          inkSum+=ink(r-0.67,0.003)*step(0.05,cos(a*5.0-t*0.275));
          inkSum+=ink(polygon(p,5.0,0.60,t*0.055),0.0015)*0.6;
        #elif VARIANT == 2
          // \u516D\u89D2\u51B0\u6676\u4E3B\u5E79\u3001\u5206\u679D\u8207\u96D9\u5C64\u516D\u89D2\u7D50\u754C\u3002
          inkSum+=ink(polygon(p,6.0,0.64,0.0),0.004)+ink(polygon(p,6.0,0.53,PI/6.0),0.002);
          float sector=PI/3.0;float local=mod(a+sector*0.5,sector)-sector*0.5;
          vec2 f=vec2(cos(local),sin(local))*r;
          inkSum+=ink(segment(f,vec2(0.08,0),vec2(0.63,0)),0.005);
          inkSum+=ink(segment(f,vec2(0.30,0),vec2(0.42,0.13)),0.004)+ink(segment(f,vec2(0.30,0),vec2(0.42,-0.13)),0.004);
          inkSum+=ink(segment(f,vec2(0.46,0),vec2(0.55,0.09)),0.003)+ink(segment(f,vec2(0.46,0),vec2(0.55,-0.09)),0.003);
          inkSum+=ink(polygon(p,6.0,0.10,0.0),0.008);
        #else
          // \u4EA4\u932F\u65B9\u5370\u3001\u516B\u89D2\u908A\u754C\u8207\u65B7\u7E8C\u9632\u79A6\u523B\u5EA6\u3002
          inkSum+=ink(polygon(p,4.0,0.40,t*0.08),0.004)+ink(polygon(p,4.0,0.40,PI/4.0+t*0.08),0.004);
          inkSum+=ink(polygon(p,8.0,0.65,0.0),0.004)+ink(polygon(p,4.0,0.13,-t*0.15),0.01);
          inkSum+=band(r-0.69,0.012)*step(0.1,sin(a*16.0-t*0.3));
        #endif
        float pulse=0.85+sin(t*1.2)*0.15;float accent=0.0;
        #if VARIANT == 0
          float growth=fract(t*0.26);accent=exp(-pow((r-growth)*22.0,2.0))*sin(growth*PI);pulse=0.68+0.24*pow(0.5+0.5*sin(t*1.5),2.0);
        #elif VARIANT == 1
          float sectorHeat=0.5+0.5*sin(a*5.0-t*2.0);accent=sectorHeat*noise2(p*9.0-t*0.7);pulse=0.72+accent*0.3;
        #elif VARIANT == 2
          float freeze=fract(t*0.14);accent=exp(-pow((r-freeze)*30.0,2.0))*sin(freeze*PI);pulse=0.82;
        #else
          accent=pow(max(0.0,cos(a*4.0-t*1.2-r*5.0)),16.0);pulse=0.76;
        #endif
        float alpha=min(inkSum*(0.72+accent*0.65),1.0)*pulse;
        gl_FragColor=vec4(uColor*1.4+vec3(0.04),alpha*uDetail);${R}
      }`),H=Pe(new l.PlaneGeometry(4.5,4.5),B,1);H.rotation.x=-Math.PI/2,H.position.y=.025,z(H);let g=ie(`
      uniform vec3 uColor;uniform float uTime;varying vec2 vUv;${re}
      void main(){vec2 p=vUv*2.0-1.0;float r=length(p),t=uTime;float a=0.0;vec3 c=uColor;
        #if VARIANT == 0
          float wave=fract(t*0.26);a=exp(-r*r*5.0)*0.035+exp(-pow((r-wave)*18.0,2.0))*sin(wave*PI)*0.12;
        #elif VARIANT == 1
          float n=noise2(p*7.0+vec2(t*0.3,-t*0.4));float vein=pow(1.0-abs(sin(p.x*19.0+p.y*11.0+n*7.0)),7.0);a=(0.025+vein*0.15)*(1.0-smoothstep(0.2,0.87,r));c=uColor*(0.6+n*0.8);
        #elif VARIANT == 2
          float crystal=pow(abs(cos(atan(p.y,p.x)*3.0)),18.0);a=(crystal*0.06+noise2(p*18.0)*0.025)*(1.0-smoothstep(0.4,0.9,r));
        #else
          a=band(r-0.78,0.014)*(0.08+0.07*sin(t*2.0))+exp(-r*r*5.0)*0.025;
        #endif
        gl_FragColor=vec4(c,a*uDetail);${R}}
    `),$=Pe(new l.PlaneGeometry(4.8,4.8),g,0);if($.rotation.x=-Math.PI/2,$.position.y=.015,v===3){let ye=ie(`
        uniform vec3 uColor;uniform float uTime;varying vec2 vUv;${re}
        void main(){
          vec2 grid=vec2(vUv.x*24.0,vUv.y*12.0);grid.x+=mod(floor(grid.y),2.0)*0.5;vec2 cell=abs(fract(grid)-0.5);
          float tile=band(max(cell.x*0.866+cell.y*0.5,cell.y)-0.44,0.018);
          float latitude=sin(vUv.y*PI*0.5);float scan=exp(-pow((vUv.y-fract(uTime*0.17))*20.0,2.0));
          float alpha=(tile*(0.11+scan*0.22)+scan*0.04)*latitude;
          gl_FragColor=vec4(uColor*(1.0+scan*0.6),alpha*uDetail);${R}}
      `);z(Pe(new l.SphereGeometry(1.85,40,20,0,Math.PI*2,0,Math.PI/2),ye,2))}}if(u===3){if(v===0){let M=ie(`varying vec2 vUv;varying float vSeed;uniform vec3 uColor;uniform float uTime;${re}${ze}
        void main(){vec2 p=vUv*2.0-1.0;float t=uTime;float angle=vSeed*6.28+t*0.45;p=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*p;
          float n=fbm(p*3.2+vec2(vSeed*17.0,-t*1.0));float fine=noise2(p*9.0+n*3.0);float d=length(p)+(n-0.5)*0.28;
          float body=smoothstep(0.18,0.70,n+(1.0-d)*0.35);float heat=max(0.0,1.0-t*0.7);
          vec2 fireUv=vec2(vUv.x+sin(vUv.y*8.0-t*4.0)*0.055,vUv.y*vUv.y);
          vec3 burn=flameErosion(fireUv,t*1.3,vSeed*7.0);
          vec3 ember=flameColor(uColor,clamp(n*0.65+burn.y*0.5,0.0,1.0))*mix(0.7,1.1,fine);
          vec3 color=mix(vec3(0.045,0.035,0.028),ember,smoothstep(0.0,0.6,heat));
          float alpha=(1.0-smoothstep(0.45,1.0,d))*body*smoothstep(0.0,0.08,t)*(1.0-smoothstep(0.8,2.0,t));
          alpha*=mix(1.0,0.35+burn.x*0.65,heat);
          #if TOON == 1
            color=mix(styleColor(uColor*.23,.2+n*.65),styleHeat(uColor,.12+n*.33+(1.0-d)*.38+burn.y*.18-p.y*.08),smoothstep(.0,.6,heat));
            alpha=(1.0-smoothstep(.72,.94,d))*smoothstep(.24,.42,n+(1.0-d)*.35)*smoothstep(.0,.08,t)*(1.0-smoothstep(.8,2.0,t));
          #endif
          gl_FragColor=vec4(color,alpha*(TOON==1?.68:.85));${R}}`,`attribute vec4 seed;uniform float uTime;varying vec2 vUv;varying float vSeed;
        void main(){vUv=uv;vSeed=seed.w;float t=uTime,rise=1.0-exp(-t*6.0),a=seed.x*6.28318;
          vec3 p=vec3(cos(a)*rise*(0.15+seed.y*0.65),rise*(0.4+seed.y*1.5)+t*0.2,sin(a)*rise*(0.15+seed.y*0.65))*uSize;p.y-=1.35;
          vec4 mv=modelViewMatrix*vec4(p,1.0);mv.xy+=position.xy*(0.3+rise*1.5)*(0.8+seed.z*0.4)*uSize*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}`,{},!1);$e(new l.PlaneGeometry(1,1),12,.025,M,1)}if(v===1){if(m){let t=[],o=[],x=[],a=[],s=[];for(let q=71;q>=0;q--){let de=Math.floor(q%36/12),ge=q%12+(q>=36?12:0),ke=de===0?64:16,Oe=t.length/3;for(let Ee=0;Ee<ke;Ee++){let Xe=Oe+Ee*4;for(let[He,Je]of[[0,0],[1,0],[0,1],[1,1]])t.push(Ee/ke,(Ee+1)/ke,q),o.push(He,Je),x.push(ge),a.push(de);s.push(Xe,Xe+1,Xe+2,Xe+2,Xe+1,Xe+3)}}let n=new l.BufferGeometry;n.setAttribute("position",new l.Float32BufferAttribute(t,3)),n.setAttribute("uv",new l.Float32BufferAttribute(o,2)),n.setAttribute("aUnit",new l.Float32BufferAttribute(x,1)),n.setAttribute("aRole",new l.Float32BufferAttribute(a,1)),n.setIndex(s);let y=ie(`uniform vec3 uColor;varying vec2 vStroke;varying float vHalfLength;varying float vFade;
          void main(){float edge=length(vec2(max(0.0,abs(vStroke.x)-vHalfLength),vStroke.y)),core=exp(-edge*edge*180.0),sheath=exp(-edge*edge*40.0),halo=exp(-edge*edge*6.0);
            vec3 cyan=pow(uColor,vec3(.55))*vec3(.65,1.4,1.0),c=mix(uColor,cyan,sheath)+vec3(core*1.5);
            float alpha=(core+sheath*.65+halo*.18)*(1.0-smoothstep(.8,1.0,edge))*vFade;
            gl_FragColor=vec4(c,alpha);${R}gl_FragColor.rgb*=min(1.0,gl_FragColor.a);gl_FragColor.a=min(1.0,gl_FragColor.a)*.6;}`,`uniform float uTime,uQuantity;attribute float aUnit,aRole;varying vec2 vStroke;varying float vHalfLength;varying float vFade;${re}
          vec3 direction(float id){float a=id*2.39996;return normalize(vec3(cos(a),.12+pow(hash(vec2(id,3.0)),2.0)*1.5,sin(a)));}
          vec3 pointOnArc(float id,float h){vec3 dir=direction(id);vec3 side=normalize(cross(dir,vec3(0,1,0)));vec3 up=cross(side,dir);
            float cell=h*8.0,i=floor(cell),f=fract(cell),frame=floor(uTime*18.0);
            float j=mix(hash(vec2(id*3.0+frame,i)),hash(vec2(id*3.0+frame,i+1.0)),f)-.5;
            float k=mix(hash(vec2(id*7.0+frame,i+13.0)),hash(vec2(id*7.0+frame,i+14.0)),f)-.5;
            float fine=h*64.0,fi=floor(fine);float micro=(mix(hash(vec2(id+frame,fi)),hash(vec2(id+frame,fi+1.0)),fract(fine))-.5)*.04;
            return dir*h*(2.4+hash(vec2(id,9.0))*1.25)+(side*(j*.65+micro)+up*k*.40)*sin(h*PI*.9)+vec3(0,sin(h*PI)*(.25+hash(vec2(id,12.0))*.55),0);}
          float pulse(float t,float start,float end){return smoothstep(start,start+.035,t)*(1.0-smoothstep(end-.06,end,t));}
          vec3 branchPoint(float id,float branch,float role,float h,float growth){
            if(role<.5)return pointOnArc(id,h*growth);
            float fork=role<1.5?.3125:.625,offset=role<1.5?1.0:-1.0;vec3 dir=direction(id),side=normalize(cross(dir,vec3(0,1,0))),split=normalize(dir*.5+side*offset*.85+vec3(0,.28,0));
            float child=clamp((growth-fork)/(1.0-fork),0.0,1.0),lengthBranch=.5+hash(vec2(branch,7.0))*.85,cell=h*13.0,i=floor(cell),frame=floor(uTime*15.0)+branch;
            float jag=mix(hash(vec2(frame,i)),hash(vec2(frame,i+1.0)),fract(cell))-.5;
            return pointOnArc(id,fork*growth)+split*h*lengthBranch*child+side*jag*.22*sin(h*PI)*child;
          }
          void main(){float branch=position.z,id=aUnit,h=(position.x+position.y)*.5,t=uTime;
            float delay=.035+hash(vec2(id,5.0))*.085;float growth=clamp((t-delay)*6.5,0.0,1.0);
            vec3 p0=branchPoint(id,branch,aRole,position.x,growth),p1=branchPoint(id,branch,aRole,position.y,growth);float width=.17+hash(vec2(id,2.0))*.08;
            if(aRole>.5)width*=.48*(1.0-h*.75);
            float main=pulse(t,delay,.58+hash(vec2(id,4.0))*.22);
            float echo=pulse(t,.78+hash(vec2(id,8.0))*.27,.93+hash(vec2(id,8.0))*.27)*.8;
            echo+=pulse(t,1.28+hash(vec2(id,6.0))*.34,1.41+hash(vec2(id,6.0))*.34)*.6;
            echo+=pulse(t,1.85+hash(vec2(id,11.0))*.12,1.97+hash(vec2(id,11.0))*.12)*step(.72,hash(vec2(id,12.0)))*.4;
            float flicker=aRole<.5?1.0:.45+.45*hash(vec2(branch,floor(t*(14.0+aRole*3.0))));
            vFade=max(main,echo)*growth*step(aUnit,uQuantity-.5)*flicker*min(1.0,sqrt(12.0/uQuantity));width*=1.0-smoothstep(.88,1.0,h)*.78;
            p0*=uSize;p0.y-=1.20;p1*=uSize;p1.y-=1.20;vec4 m0=modelViewMatrix*vec4(p0,1),m1=modelViewMatrix*vec4(p1,1);vec2 delta=m1.xy-m0.xy;float len=length(delta);vec2 along=len<.0001?vec2(1,0):delta/len;
            width*=uSize*length(modelMatrix[1].xyz);vec4 mv=mix(m0,m1,uv.x);mv.xy+=(along*(uv.x*2.0-1.0)+vec2(-along.y,along.x)*(uv.y*2.0-1.0))*width;
            vHalfLength=len/max(width,.00001)*.5;vStroke=vec2((uv.x*2.0-1.0)*(vHalfLength+1.0),uv.y*2.0-1.0);
            gl_Position=projectionMatrix*mv;}`,{},!1);Ye(y),Pe(n,y,2).name="energy-burst-arcs";let w=ie(`uniform vec3 uColor;varying vec2 vUv;varying float vFade;
          void main(){vec2 q=vUv*2.0-1.0;float core=exp(-q.y*q.y*90.0),halo=exp(-q.y*q.y*8.0),tip=1.0-smoothstep(.2,1.0,abs(q.x));
            gl_FragColor=vec4(uColor*1.3+vec3(core*1.8),(core+halo*.25)*tip*vFade*uDetail);${R}}`,`attribute vec4 seed;uniform float uTime;varying vec2 vUv;varying float vFade;${re}
          void main(){vUv=uv;float t=uTime,a=seed.x*PI*2.0,dt=max(0.0,t-.09-seed.w*.09);vec3 dir=normalize(vec3(cos(a),.4+seed.y*1.8,sin(a)));
            vec3 p=dir*(.35+(1.0-exp(-dt*3.0))*(1.2+seed.z*1.8));p*=uSize;p.y-=1.2;
            vec4 mv=modelViewMatrix*vec4(p,1);vec2 along=normalize((modelViewMatrix*vec4(dir,0)).xy+vec2(.0001));vec2 side=vec2(-along.y,along.x);
            float jag=(hash(vec2(seed.w*71.0,floor(uv.x*4.0+.01)))-.5)*sin(uv.x*PI);
            mv.xy+=(along*position.x*(.22+seed.z*.45)+side*(jag*.05+position.y*.16))*uSize*length(modelMatrix[1].xyz);
            vFade=smoothstep(.0,.07,dt)*(1.0-smoothstep(.28+seed.z*.15,.65+seed.z*.3,dt));gl_Position=projectionMatrix*mv;}`,{},!1);$e(new l.PlaneGeometry(1,1,4,1),36,.06,w,3)}else{let t=[],o=[],x=[];for(let n=0;n<18;n++){let y=t.length/3;for(let w=0;w<=24;w++)for(let q=0;q<2;q++)t.push(w/24,q*2-1,n),o.push(w/24,q);for(let w=0;w<24;w++){let q=y+w*2;x.push(q,q+1,q+2,q+1,q+3,q+2)}}let a=new l.BufferGeometry;a.setAttribute("position",new l.Float32BufferAttribute(t,3)),a.setAttribute("uv",new l.Float32BufferAttribute(o,2)),a.setIndex(x),Pe(a,ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vFade;varying float vRay;${re}
        void main(){float edge=abs(vUv.y*2.0-1.0);float core=exp(-edge*edge*28.0);float n=noise2(vec2(vUv.x*21.0,vRay*3.1));
          float erosion=smoothstep(0.08,0.30,n-uTime*0.22+0.25);float front=exp(-pow((vUv.x-fract(uTime*1.6+vRay*0.13))*16.0,2.0));
          float broken=(0.25+0.75*erosion)*(0.6+front*0.7);float alpha=(1.0-smoothstep(0.6,1.0,edge))*vFade*broken;vec3 c=uColor*(1.3+core)+vec3(core*.85);
          #if TOON == 1
            c=styleColor(uColor,.28+core*.55+front*.12);alpha=(1.0-smoothstep(.78,1.0,edge))*vFade*(.35+.65*erosion);
          #endif
          gl_FragColor=vec4(c,alpha);${R}}`,`uniform float uTime;varying vec2 vUv;varying float vFade;varying float vRay;${re}
        void main(){vUv=uv;float id=position.z;vRay=id;float h=position.x,t=uTime,dt=max(0.0,t-0.04-hash(vec2(id,5.0))*0.055);float a=id*2.39996;
          float growth=1.0-exp(-dt*11.0);float lengthRay=(1.5+hash(vec2(id,7.0))*1.8)*growth;
          float outward=0.3+hash(vec2(id,4.0))*0.9;
          vec3 dir=normalize(vec3(cos(a)*outward,0.65+hash(vec2(id,3.0)),sin(a)*outward));
          float bend=sin(h*PI)*sin(floor(h*8.0)*1.7+id)*0.11;
          vec3 p=dir*(h*lengthRay+max(0.0,t-0.3)*0.55);p.xz+=vec2(-sin(a),cos(a))*bend;
          float width=pow(max(0.0,sin(h*PI)),1.2)*(0.09+hash(vec2(id,1.0))*0.13)*growth;
          p.xz+=vec2(-sin(a),cos(a))*position.y*width;p*=uSize;p.y-=1.20;
          vFade=smoothstep(0.04,0.12,t)*(1.0-smoothstep(0.22+hash(vec2(id,9.0))*0.2,0.85,t));
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`),2);let s=ie(`uniform vec3 uColor;varying float vFade;varying vec2 vUv;void main(){vec2 q=vUv*2.0-1.0;float w=0.045+(1.0-vUv.y)*0.25;float d=abs(q.x+q.y*0.32);float rim=(1.0-smoothstep(0.015,0.07,abs(d-w)))+(1.0-smoothstep(w*0.5,w,d))*0.18;rim*=sin(vUv.y*3.14159);vec3 c=uColor*1.8+vec3(.2);
          #if TOON == 1
            c=styleColor(uColor,.38+vUv.y*.42);rim=smoothstep(.12,.25,rim);
          #endif
          gl_FragColor=vec4(c,rim*vFade*uDetail);${R}}`,`attribute vec4 seed;uniform float uTime;varying float vFade;varying vec3 vN;varying vec2 vUv;
        void main(){vUv=uv;float t=max(0.0,uTime-0.09),a=seed.x*6.28318,flight=1.0-exp(-t*3.5);vec3 p=position*vec3(1.0,1.6,1.0)*(0.6+seed.z);
          float b=t*(2.0+seed.z*4.0)+a;mat2 rot=mat2(cos(b),-sin(b),sin(b),cos(b));p.xy=rot*p.xy;vec3 n=normal;n.xy=rot*n.xy;vN=normalMatrix*n;
          p+=vec3(cos(a)*flight*(0.4+seed.z*1.6),flight*(0.6+seed.y*2.2)-t*t*0.35,sin(a)*flight*(0.4+seed.z*1.6));p*=uSize;p.y-=1.25;vFade=smoothstep(0.04,0.16,uTime)*(1.0-smoothstep(0.55,1.65,uTime));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,{},!1);$e(new l.PlaneGeometry(.32,.32),36,.06,s,3)}let M=ie(`uniform float uTime;uniform vec3 uColor;varying vec2 vUv;${re}
        void main(){vec2 p=vUv*2.0-1.0;float r=length(p),a=atan(p.y,p.x),t=uTime;float hot=exp(-r*r*160.0),inner=exp(-r*r*40.0),halo=exp(-r*r*5.0);float spokes=pow(abs(cos(a*3.0)),35.0)*exp(-r*6.0)+exp(-p.y*p.y*1500.0-abs(p.x)*4.0);float fade=smoothstep(0.0,0.035,t)*(1.0-smoothstep(.18,.52,t));vec3 c=mix(uColor,pow(uColor,vec3(.55))*vec3(.65,1.4,1.0),inner)+vec3(hot*2.0);
          gl_FragColor=vec4(c,(hot+inner*.6+halo*.22+spokes*.32)*fade);${R}
          #if TOON == 1
            gl_FragColor.rgb*=min(1.0,gl_FragColor.a);gl_FragColor.a=min(1.0,gl_FragColor.a)*.6;
          #endif
        }`,`uniform float uTime;varying vec2 vUv;
        void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(0,-1.20+uSize*0.12,0,1);mv.xy+=position.xy*uSize*(1.1+min(uTime,.25)*3.6)*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}`);m&&Ye(M),Pe(new l.PlaneGeometry(2,2),M,4)}if(v===2){let M=[],t=[],o=[];for(let y=0;y<7;y++){let w=M.length/3;for(let[q,de]of[[0,0],[1,0],[0,1],[1,1]])M.push(q-.5,de-.5,y),t.push(q,de);o.push(w,w+1,w+2,w+2,w+1,w+3)}let x=new l.BufferGeometry;x.setAttribute("position",new l.Float32BufferAttribute(M,3)),x.setAttribute("uv",new l.Float32BufferAttribute(t,2)),x.setIndex(o);let a=Pe(x,ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vFade,vSeed;varying vec3 vKeyLight;${re}${O}${Be}
        void main(){vec2 q=vUv*2.0-1.0;float turn=uTime*(.9+fract(vSeed*.37)) +vSeed*2.4;q=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*q;
          vec3 n=noiseGradient(q*2.6+vec2(vSeed*17.0,-uTime*.65));float d=length(q)+(n.x-.5)*.30;vec2 optics=smokeOptics(q,n.yz*2.6,n.x,vKeyLight);
          float a=(1.0-smoothstep(.68,.96,d))*smoothstep(.13,.40,n.x)*vFade;
          vec3 c=uColor*(.12+optics.x*.4);
          #if TOON == 1
            c=styleColor(uColor*.52,.16+optics.x*.55+n.x*.18);
          #endif
          gl_FragColor=vec4(c,a*.86);${R}
        }`,`uniform float uTime;varying vec2 vUv;varying float vFade,vSeed;varying vec3 vKeyLight;
        void main(){vUv=uv;float id=position.z;vSeed=id;float seed=fract(id*.618034),t=max(.0,uTime-seed*.14);
          float a=id*2.39996-t*.25,grow=1.0-exp(-t*6.0),roll=t*(1.5+seed*.4);
          float r=.16+grow*(1.05+seed*.45)+t*.28;
          vec3 p=vec3(cos(a)*r,-1.35+(sin(min(roll,3.14159))*.58+.08)*grow,sin(a)*r);p.y=-1.35+(p.y+1.35)*uSize;p.xz*=uSize;
          vec4 mv=modelViewMatrix*vec4(p,1.0);mv.xy+=position.xy*vec2(1.15+seed*.5,.85+seed*.3)*grow*(1.0+t*.25)*uSize*length(modelMatrix[1].xyz);
          vFade=smoothstep(.0,.08,t)*(1.0-smoothstep(.80+seed*.25,1.65+seed*.2,t));vKeyLight=normalize(mat3(viewMatrix)*vec3(-.45,.8,.55));gl_Position=projectionMatrix*mv;
        }`,{},!1),1);a.material.userData.ownLifecycle=!0;let s=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vFade;varying float vSeed;${re}
        void main(){vec2 q=vUv*2.0-1.0;float n=fbm(vec2(q.x*3.0+vSeed*15.0,q.y*4.0-uTime));float width=(0.3+vUv.y*0.5)*(0.55+n*0.6);float a=(1.0-smoothstep(width*0.5,width,abs(q.x)))*sin(vUv.y*PI)*smoothstep(0.22,0.62,n);vec3 c=uColor*(.13+n*.34);
          #if TOON == 1
            c=styleColor(uColor*.7,.20+n*.70);a=(1.0-smoothstep(width*.75,width,abs(q.x)))*sin(vUv.y*PI)*smoothstep(.22,.42,n);
          #endif
          gl_FragColor=vec4(c,a*vFade*.42);${R}}`,`attribute vec4 seed;uniform float uTime;varying vec2 vUv;varying float vFade;varying float vSeed;
        void main(){vUv=uv;vSeed=seed.w;float t=uTime,dt=max(0.0,t-seed.w*0.10),a=seed.x*6.28318;float rise=1.0-exp(-dt*8.0),h=uv.y;
          float r=h*rise*(0.35+seed.z*1.0)+dt*0.2;vec3 p=vec3(cos(a)*r,h*rise*(.7+seed.y*1.0)-h*dt*dt*0.75,sin(a)*r);
          p*=uSize;p.y-=1.34;vec4 mv=modelViewMatrix*vec4(p,1.0);mv.x+=position.x*(0.16+h*0.75)*rise*uSize*length(modelMatrix[1].xyz);
          vFade=smoothstep(0.01,0.10,dt)*(1.0-smoothstep(0.25+seed.y*0.15,1.2,dt));gl_Position=projectionMatrix*mv;}`,{},!1,{CLOUD:1});$e(new l.PlaneGeometry(1,1,1,12),18,.045,s,2);let n=ie(`uniform vec3 uColor;varying float vFade;varying vec3 vN;void main(){float l=0.3+max(0.0,dot(normalize(vN),normalize(vec3(-0.5,0.8,0.3))));vec3 c=uColor*l*.25;
          #if TOON == 1
            c=styleColor(uColor*.35,l*.65);
          #endif
          gl_FragColor=vec4(c,vFade*uDetail);${R}}`,`attribute vec4 seed;uniform float uTime;varying float vFade;varying vec3 vN;
        void main(){float t=uTime,a=seed.x*6.28318;vec3 p=position*vec3(1.3,0.4,0.8)*(0.4+seed.w);float spin=a+t*7.0;mat2 rot=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));p.xy=rot*p.xy;vec3 n=normal;n.xy=rot*n.xy;vN=normalMatrix*n;
          p+=vec3(cos(a)*t*(0.8+seed.z),max(0.02,(1.8+seed.y*1.8)*t-3.0*t*t),sin(a)*t*(0.8+seed.z));p*=uSize;p.y-=1.35;vFade=smoothstep(0.0,0.05,t)*(1.0-smoothstep(0.55,1.5,t));gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,{},!1);$e(new l.TetrahedronGeometry(.075),28,.055,n,3)}if(v===3){let M=[],t=[],o=[],x=[];for(let n=0;n<18;n++){let y=n<9?n/9:(n-9+.5)/9,w=y*Math.PI*2,q=n===0?0:.25+n%3*.12,de=1.3+n%4*.35,ge=[Math.cos(w)*q,0,Math.sin(w)*q],ke=[[0,-.12,0],[.19,.4,0],[0,.4,.19],[-.19,.4,0],[0,.4,-.19],[Math.cos(w)*.35,de,Math.sin(w)*.35]];for(let Oe of[[0,2,1],[0,3,2],[0,4,3],[0,1,4],[5,1,2],[5,2,3],[5,3,4],[5,4,1]])for(let Ee of Oe)M.push(...ke[Ee]),t.push(...ge),o.push(y),x.push(n)}let a=new l.BufferGeometry;a.setAttribute("position",new l.Float32BufferAttribute(M,3)),a.setAttribute("aCenter",new l.Float32BufferAttribute(t,3)),a.setAttribute("aSeed",new l.Float32BufferAttribute(o,1)),a.setAttribute("aUnit",new l.Float32BufferAttribute(x,1)),a.computeVertexNormals();let s=ie(`uniform vec3 uColor;uniform float uTime;varying vec3 vN;varying vec3 vCrystal;varying float vFade;${re}
        void main(){float light=0.3+max(dot(normalize(vN),normalize(vec3(-0.6,0.8,0.3))),0.0);
          float n=noise2(vCrystal.xy*8.0+vCrystal.z*5.0);float crack=1.0-smoothstep(0.03,0.12,abs(sin(vCrystal.y*17.0+vCrystal.x*23.0+n*4.0)));
          #if TOON == 1
            crack=1.0-smoothstep(.04,.13,abs(sin(vCrystal.y*7.0+vCrystal.x*9.0+n)));
          #endif
          float fracture=smoothstep(0.10,0.35,uTime)*crack;float dissolve=smoothstep(0.0,0.14,n-(uTime-0.8)*0.65);
          vec3 c=uColor*(0.3+light*0.6+fracture*0.8)+vec3(pow(light,6.0)*0.3);
#if TOON == 1
            c=styleColor(uColor,.14+light*.55+fracture*.22);
          #endif
          gl_FragColor=vec4(c,vFade*dissolve);${R}}`,`attribute vec3 aCenter;attribute float aSeed,aUnit;uniform float uTime,uQuantity;varying vec3 vN;varying vec3 vCrystal;varying float vFade;
        void main(){vCrystal=position;float t=uTime,growth=smoothstep(0.0,0.16,t),flight=max(0.0,t-0.24);vec3 p=position*growth*uSize;float a=aSeed*6.28318;float spin=flight*(aSeed-0.5)*2.0;mat2 rot=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));p.xy=rot*p.xy;vec3 n=normal;n.xy=rot*n.xy;vN=normalMatrix*n;
          p+=aCenter+vec3(cos(a)*flight*1.5,-1.35+flight*(1.3+aSeed)-flight*flight*2.0,sin(a)*flight*1.5);vFade=(1.0-smoothstep(0.8,1.7,t))*step(aUnit,uQuantity-.5);gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,{},!1);Pe(a,s,2).name="ice-shatter-crystals"}if(v===3){let M=ie(`uniform vec3 uColor;varying float vFade;varying vec3 vN;void main(){float light=0.35+max(dot(normalize(vN),normalize(vec3(-0.6,0.8,0.4))),0.0);vec3 c=uColor*(.7+light);
        #if TOON == 1
          c=styleColor(uColor,light*.7);
        #endif
        gl_FragColor=vec4(c,vFade*uDetail);${R}}`,`
        attribute vec4 seed;uniform float uTime;varying float vFade;varying vec3 vN;
        void main(){float t=uTime,a=seed.x*6.28318;float dt=max(0.0,t-seed.w*0.1);float speed=0.5+seed.z*1.4;vec3 c=vec3(cos(a)*dt*speed,max(-1.32,-1.32+(2.0+seed.y*3.8)*dt-2.4*dt*dt),sin(a)*dt*speed);vec3 p=position;p.y*=2.2;float spin=a+t*2.0;mat2 rot=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));p.xy=rot*p.xy;p*=0.6+seed.z;vN=normalMatrix*normal;vFade=pow(max(0.0,1.0-t/2.8),1.3);gl_Position=projectionMatrix*modelViewMatrix*vec4(c+p,1.0);}
      `,{},!1);$e(new l.OctahedronGeometry(.12),Math.ceil(S*.08),.08,M,2)}let B=[],H=[],g=[];for(let M=0;M<10;M++){let t=B.length/3;for(let o=0;o<=16;o++)for(let x=0;x<2;x++)B.push(x*2-1,o/16,M/10*2*Math.PI),H.push(x,o/16);for(let o=0;o<16;o++){let x=t+o*2;g.push(x,x+1,x+2,x+1,x+3,x+2)}}let $=new l.BufferGeometry;$.setAttribute("position",new l.Float32BufferAttribute(B,3)),$.setAttribute("uv",new l.Float32BufferAttribute(H,2)),$.setIndex(g);let ye=ie(`
      uniform vec3 uColor;uniform float uTime;varying vec2 vUv;${re}
      void main(){float t=uTime;float side=1.0-smoothstep(0.1,1.0,abs(vUv.x*2.0-1.0));float n=fbm(vec2(vUv.x*4.0,vUv.y*8.0-t*4.0));float mask=smoothstep(0.2,0.75,n+side*0.3);float life=smoothstep(0.0,0.1,t)*(1.0-smoothstep(0.15,0.75,t));vec3 c=uColor*1.5;
      #if TOON == 1
        c=styleHeat(uColor,.25+n*.6);mask=smoothstep(.32,.46,n+side*.3);
      #endif
      gl_FragColor=vec4(c,side*mask*life*(1.0-vUv.y)*0.6);${R}}
    `,`
      uniform float uTime;varying vec2 vUv;
      void main(){vUv=uv;float t=uTime,h=position.y,a=position.z;float growth=1.0-exp(-t*7.0);float height=2.0+sin(a*7.1)*0.7;float rad=h*growth*(0.55+sin(a*4.0)*0.18);
        vec3 p=vec3(cos(a)*rad,-1.35+h*height*growth,sin(a)*rad);float width=(1.0-h)*0.35*growth;
        p.xz+=vec2(-sin(a),cos(a))*position.x*width;p.y-=max(0.0,t-0.5)*h*0.6;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}
    `,{},v!==2);v===0?z(Pe($,ye,2),"xyz",-1.35):$.dispose();let f=ie(`
      uniform vec3 uColor;uniform float uTime;varying vec2 vUv;${re}
      void main(){vec2 p=vUv*2.0-1.0;float r=length(p),t=uTime;float radius=(1.0-exp(-t*3.5))*0.82;float wave=exp(-pow((r-radius)*45.0,2.0));float dust=exp(-pow((r-radius+0.07)*14.0,2.0))*fbm(p*8.0)*0.45;float fade=pow(max(0.0,1.0-t/2.4),2.0);float alpha=(wave*0.7+dust)*fade;
        #if VARIANT == 0
          alpha*=0.22;
        #elif VARIANT == 1
          alpha=(wave*.22+dust*.28+exp(-r*r*12.0)*.18)*smoothstep(.0,.08,t)*(1.0-smoothstep(.32,.8,t));
        #elif VARIANT == 2
          float corrugation=noise2(p*14.0);float compress=pow(max(0.0,cos((r-radius)*110.0+corrugation*2.0)),12.0);
          float wake=exp(-pow((r-radius+0.055)*20.0,2.0));alpha=(wave*0.24+compress*wake*0.20)*fade*(1.0-smoothstep(0.4,1.1,t));
        #else
          float a=atan(p.y,p.x);alpha=(wave*0.35+band(r-radius*0.55,0.004)*step(0.1,cos(a*12.0)))*fade;
        #endif
        vec3 c=uColor*(.7+wave);
        #if TOON == 1
          c=styleColor(uColor,.35+wave*.5);
          #if VARIANT == 1
            c=pow(uColor,vec3(.55))*vec3(.65,1.4,1.0)+vec3(wave*.2);
          #endif
        #endif
        gl_FragColor=vec4(c,alpha);${R}}
    `),p=Pe(new l.PlaneGeometry(7,7),f,2);p.rotation.x=-Math.PI/2,p.position.y=-1.36,v===1&&(f.blending=l.AdditiveBlending,z(p,"xz"))}if(u===4){let B=[],H=[],g=[],$=m&&(v===2||v===3),ye=m?v===0?16:v===3?18:22:v===0?30:v===3?28:44,f=m&&v===1;for(let y=0;y<(f?ye*2:ye);y++){let w=$&&v===3?18:f&&y>=ye?20:f?1:m?20:36,q=$&&v===3?5:f&&y>=ye?6:f?1:m?6:2,de=B.length/3;for(let ge=0;ge<=w;ge++)for(let ke=0;ke<=q;ke++)B.push(ge/w,ke/q*2-1,y),H.push(ge/w,ke/q);for(let ge=0;ge<w;ge++)for(let ke=0;ke<q;ke++){let Oe=q+1,Ee=de+ge*Oe+ke;g.push(Ee,Ee+1,Ee+Oe,Ee+1,Ee+Oe+1,Ee+Oe)}}let p=new l.BufferGeometry;p.setAttribute("position",new l.Float32BufferAttribute(B,3)),p.setAttribute("uv",new l.Float32BufferAttribute(H,2)),p.setIndex(g);let M=`uniform float uTime,uRetire,uOpening,uStoppedAt;varying float vVolume;varying vec2 vUv;varying float vLight;varying float vSeed;varying float vFade;varying float vHeight;${re}${O}
      void main(){vUv=uv;vVolume=0.0;float s=position.x,id=position.z;
        #if TOON == 1 && (VARIANT == 1 || VARIANT == 2)
          vVolume=id<22.0?1.0:0.0;id=mod(id,22.0);
        #endif
        vSeed=id;float t=uStoppedAt<0.0?uTime:uStoppedAt+1.4*(uRetire-.35*uRetire*uRetire);
        float r1=hash(vec2(id,1.0)),r2=hash(vec2(id,3.0)),r3=hash(vec2(id,7.0));float phase=r1;
        #if TOON == 1 && (VARIANT == 1 || VARIANT == 2)
        if(vVolume>.5){ float born=fract(hash(vec2(id,23.7))+(uStoppedAt<0.0?uTime:uStoppedAt)*(.14+r2*.035));
          float h=born,spin=id*2.399963-uTime*(2.0+r2*.3)+h*3.0;
          float radius=.30+pow(h,1.3)*1.45+.22*(1.0-smoothstep(.05,.55,h));
          vec3 p=vec3(cos(spin)*radius,h*3.5,sin(spin)*radius);
          float release=smoothstep(r2*.16,.95,uRetire);
          #if VARIANT == 1
            p.y-=release*release*(1.7+h*2.4);p.xz*=1.0+release*.22;
          #else
            p.y+=release*(.8+h*.6);p.xz+=vec2(-sin(spin),cos(spin))*release*.6;
          #endif
          // \u6C99\u5718\u5148\u6CBF\u5916\u5074\u5207\u7DDA\u6372\u5165\uFF0C\u7565\u65E9\u65BC\u4E3B\u67F1\u5C31\u4F4D\uFF0C\u907F\u514D\u61F8\u6D6E\u5916\u5708\u8207\u4E2D\u67F1\u812B\u7BC0\u3002
          float gather=(1.0-smoothstep(.02,.78,uOpening))*(1.0-smoothstep(0.0,.6,uRetire));
          p.xz+=vec2(-sin(spin),cos(spin))*gather*(1.2+h*1.5);p.xz*=1.0+gather*.38;p.y+=gather*h*.35;
          p*=uSize;p.y-=1.4;
          float width=(.65+h*.75)*( .88+r3*.24)*(1.0+gather*.15);
          vec4 mv=modelViewMatrix*vec4(p,1.0);vec2 tangent=normalize((modelViewMatrix*vec4(-sin(spin),.48,cos(spin),0.0)).xy+vec2(.0001));
          mv.xy+=mat2(tangent.x,tangent.y,-tangent.y,tangent.x)*(uv-.5)*width*uSize*vec2(1.55,VARIANT==2?.40:.56)*length(modelMatrix[1].xyz);
          vLight=spin;vHeight=h;vFade=smoothstep(0.0,.12,uOpening)*smoothstep(.0,.09,h)*(1.0-smoothstep(.88,1.0,h))*(1.0-smoothstep(.72,1.0,uRetire));
          #if VARIANT == 1
            vFade*=smoothstep(-1.5,-1.12,p.y);
          #endif
          gl_Position=projectionMatrix*mv;return; }
        #endif
        #if VARIANT == 1 || VARIANT == 2
          float exitAge=smoothstep(.02+r2*.34,.92,uRetire);s=mix(s,.24+r3*.45,exitAge*(VARIANT==1?.24:.12));
        #endif
        float life=fract(r1+t*(0.065+r2*0.055));
        float h=0.025+life*0.77+s*(0.12+r3*0.23);
        #if TOON == 1
          // Adjacent sheets share a large eddy; unequal lengths keep their ends from lining up.
          float family=id,lane=0.0;
          phase=fract(id*.6180339);
          #if VARIANT != 0
            phase=hash(vec2(id,23.7));
          #endif
          life=fract(phase+(uStoppedAt<0.0?t:uStoppedAt)*(.072+hash(vec2(family,8.0))*.025));if(uStoppedAt>=0.0)life=min(1.0,life+uRetire*.27);
          h=.025+life*.68+s*(.18+r3*.13);
          #if VARIANT != 0
            life=fract(phase+(uStoppedAt<0.0?t:uStoppedAt)*(.10+r2*.025));
            h=.02+life*.52+s*(.27+r3*.21);
            if(mod(id,5.0)<.5)h=.025+s*.40;
          #endif
        #endif
        float lean=sin(h*3.0+t*0.45)*h*0.22;
        #if TOON == 1 && VARIANT == 3
          s=mix(s,.2+r2*.5,smoothstep(.02+r3*.12,.85,uRetire)*.80);
        #endif
        float pitch=1.2+r2*3.1;
        float a=r3*PI*2.0+s*pitch-t*(2.0+r2*0.65)+sin(s*5.0+t*0.7+id)*0.18;
        #if TOON == 1
          // Keep azimuth separate from lifetime phase: adding both golden angles collapses every start onto the same side.
          a=family*2.39996323+s*(3.5+r2*1.2)-t*(2.05+phase*.2)+lane*.16;
          a+=sin(h*5.0-t*.65)*.28+sin(s*PI)*sin(s*4.0-t*.8+phase*6.28)*.22;
          #if VARIANT == 1 || VARIANT == 2
            a-=exitAge*(.2+r3*1.3);
          #endif
        #endif
        float taper=pow(max(0.0,sin(s*PI)),0.55+r2*0.8);
        float width=(0.045+h*(0.10+r1*0.17))*taper;
        if(mod(id,6.0)<0.5)width*=1.8;
        #if TOON == 1
          width*=1.8+(.5+.5*sin(id*2.3))*.25;
          #if VARIANT != 0
            width+=.08*taper*(1.0-h*.6);
          #endif
        #endif
        #if VARIANT == 0
          width*=0.75;
        #elif VARIANT == 1
          width*=1.2;
        #elif VARIANT == 3
          width*=0.65;a+=sin(s*9.0+id)*0.12;
        #endif
        float tear=(sin(s*47.0+t*3.0+id)*0.022+sin(s*97.0-t*4.0)*0.008)*taper;
        float curl=sin(s*PI)*sin(s*6.0+t*0.8+id)*0.15;
        float y=h*3.55+curl+position.y*(width+tear*abs(position.y));
        float radius=(0.08+pow(h,1.35)*1.2+pow(h,4.0)*0.65)*(0.72+r3*0.40);
        radius+=sin(s*9.0-t*0.9+id)*0.07*h+position.y*width*0.4;
        #if TOON == 1
          radius+=.22*(1.0-smoothstep(.08,.55,h));
          #if VARIANT != 0
            radius-=pow(h,4.0)*.25;
            radius+=sin(h*5.0-t*.9+id*.6)*.10*sin(s*PI);
          #endif
          // Roll each cross-section into an open crescent, instead of a flat strip.
          float roll=sin(h*4.5-t*.9+phase*2.0)*.65+sin(s*PI)*.5;
          #if VARIANT == 1 || VARIANT == 2
            roll+=exitAge*(1.8+r3)*sin(s*PI);
          #endif
          float across=position.y*1.9+roll;
          float center=cos(roll),edge=cos(across);
          radius+=(edge-center)*width*.95+sin(h*7.0-t*.8)*.08*sin(s*PI);
          #if VARIANT == 1 || VARIANT == 2
            float roundExit=smoothstep(.04,.55,uRetire);
            radius=mix(radius,radius-(edge-center)*width*.95+cos(position.y*PI+roll)*width*.7,roundExit);
          #endif
          y=h*3.55+curl+(sin(across)-sin(roll))*width*1.3;
          #if VARIANT == 1 || VARIANT == 2
            y=mix(y,h*3.55+curl+sin(position.y*PI+roll)*width*.7,roundExit);
          #endif
          y+=sin(h*4.0-t*.9+phase*2.0)*.10*sin(s*PI);
          #if VARIANT == 3
            radius+=(cos(position.y*PI)-1.0)*width*.42;
            y=h*3.55+curl+sin(position.y*PI)*width*.42;
          #endif
          a+=lane*.035*(1.0-smoothstep(.4,1.0,h));
        #endif
        vec3 p=vec3(cos(a)*radius+lean,y,sin(a)*radius);
        p.z+=sin(h*4.0+t*0.31)*h*0.10;
        vec3 eddy=curlFlow(p*1.1,t);
        p+=eddy*(0.07+h*0.12);
        vLight=clamp(0.5+0.5*sin(a-0.8)+eddy.y*0.12,0.0,1.0);
        #if TOON == 1
          vec3 surfaceNormal=vec3(cos(a)*cos(across),-sin(across),sin(a)*cos(across));
          vLight=clamp(.45+dot(surfaceNormal,vec3(-.38,.58,.72))*.52+eddy.y*.08,0.0,1.0);
        #endif
        float peel=smoothstep(phase*.09,.85,uRetire);vec2 tangent=vec2(-sin(a),cos(a));
        #if VARIANT == 1 || VARIANT == 2
          p.xz+=tangent*exitAge*(.12+r2*.32);
        #else
          p.xz+=tangent*peel*(.8+h*1.15);p.xz*=1.0+peel*.38;p.y+=peel*h*.35;
        #endif
        #if VARIANT == 1
          float collapse=exitAge;
          float sag=smoothstep(.0,.7,collapse)*(.35+.65*pow(s,1.5));
          p.y-=collapse*collapse*(2.4+r3*2.4)+sag*width;
          p.xz*=1.0+collapse*.12;p.y-=position.y*width*collapse*.5;
        #elif VARIANT == 2
          p.y+=exitAge*(.85+phase*.9);p.xz*=1.0+exitAge*.12;
        #endif
        vHeight=h;float gather=(1.0-smoothstep(.04,1.0,uOpening))*(1.0-smoothstep(0.0,.6,uRetire));
        // \u91CD\u7528\u6536\u5C3E\u7684\u5207\u5411\u9B06\u6563\u5F62\u614B\uFF0C\u5F9E\u5916\u570D\u6372\u56DE\uFF1B\u65CB\u8F49\u6642\u9593\u7E7C\u7E8C\u5411\u524D\uFF0C\u4E0D\u5012\u64AD\u3002
        p.xz+=tangent*gather*(.8+h*1.15);p.xz*=1.0+gather*.38;p.y+=gather*h*.35;
        p*=uSize;p.y-=1.4;
        vFade=smoothstep(0.0,.12,uOpening)*smoothstep(0.0,0.10,life)*(1.0-smoothstep(0.85,1.0,life));vFade*=1.0-smoothstep(.48+phase*.18,.88+phase*.1,uRetire);
        #if VARIANT == 1
          vFade*=smoothstep(-1.4,-1.1,p.y);
        #endif
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);}`,t=`uniform vec3 uColor;uniform float uTime,uRetire,uOpening;uniform float uGlow;varying float vVolume;varying vec2 vUv;varying float vLight;varying float vSeed;varying float vFade;varying float vHeight;${re}${O}${Be}${ze}
      void main(){
        #if TOON == 1 && (VARIANT == 1 || VARIANT == 2)
        if(vVolume>.5){ vec2 q=vUv*2.0-1.0;float spin=-uTime*.8+vSeed*.7;q=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*q;
          vec3 n=noiseGradient(q*2.4+vec2(vSeed*9.0,-uTime*.45));float d=length(q)+(n.x-.5)*.35;
          vec3 key=vec3(-.45,.8,.55);vec2 optics=smokeOptics(q,n.yz*2.4,n.x,key);
          float a=(1.0-smoothstep(.73,.98,d))*smoothstep(.02,.18,n.x+(1.0-d)*.3)*vFade;
          vec3 c=styleColor(uColor*.8,.20+optics.x*.44+n.x*.10);
          #if VARIANT == 2
            float burn=smoothstep(.08,.95,uRetire),heat=.16+optics.x*.15+n.x*.20+pow(max(0.0,1.0-abs(q.y)),1.4)*.43;
            a*=smoothstep(.10+burn*.50,.23+burn*.48,n.x+(1.0-d)*.35);
            c=styleHeat(uColor,heat);c=mix(c,uColor*vec3(.26,.075,.03),burn*.65);
          #endif
          a*=VARIANT==2?.46:.42;if(a<.004)discard;gl_FragColor=vec4(c,a);${R}return; }
        #endif
        float s=vUv.x,w=vUv.y;
        vec2 skew=vec2(s+w*0.28,w+s*0.16);
        float warp=noise2(skew*vec2(8.0,3.0)+vec2(-uTime*0.55,vSeed*2.3));
        #if TOON == 1
          float family=vSeed;
          float n=noise2(vec2(s*7.0-uTime*.95,w*2.1+family*3.7+warp*.6));
        #else
          float n=fbm(vec2(s*25.0-uTime*(1.2+fract(vSeed*0.13)),w*5.0+vSeed*3.7+warp*1.5));
        #endif
        float fiber=noise2(vec2(s*10.0-uTime*2.0,w*31.0+vSeed));
        float rim=abs(w*2.0-1.0);
        float silhouette=1.0-smoothstep(0.56+n*0.3,0.72+n*0.28,rim);
        float split=smoothstep(0.20,0.46,n+sin(w*29.0+s*7.0)*0.09);
        #if TOON == 1
          split=smoothstep(.18,.36,n);
          #if VARIANT == 1
            split=smoothstep(.28,.47,n);
          #endif
        #endif
        float tip=smoothstep(0.0,0.04,s)*(1.0-smoothstep(0.80,1.0,s));
        float departure=smoothstep(uRetire*.85-.15,uRetire*.85+.08,n*.55+(1.0-s)*.45);float alpha=silhouette*split*tip*vFade*departure;
        #if VARIANT == 2
          float delay=fract(vSeed*.381966)*.24+vHeight*.16;
          float exitBurn=smoothstep(.04+delay,.80+delay*.25,uRetire);
          float flameFront=n*.60+sin(s*PI)*.4-exitBurn*.82;alpha*=smoothstep(-.03,.10,flameFront);
          alpha*=1.0-smoothstep(.60,.95,uRetire+fract(vSeed*.23)*.15);
        #elif VARIANT == 1
          float grain=noise2(vec2(s*21.0,w*34.0-uTime*2.0+vSeed));
          alpha*=mix(1.0,smoothstep(.18,.40,grain),smoothstep(.10,.55,uRetire));
          alpha*=smoothstep(uRetire*.55-.08,uRetire*.55+.12,n);
        #endif
        float crest=exp(-pow((w-0.68-(n-0.5)*0.32)*18.0,2.0));
        float streak=pow(max(0.0,sin(w*48.0+n*6.0+s*3.0)),16.0);
        vec3 c;float lum=0.25+vLight*0.75;
        #if VARIANT == 0
          c=uColor*(0.12+lum*0.6+crest*0.8);alpha*=0.6;
        #elif VARIANT == 1
          c=uColor*(0.09+lum*0.4+fiber*0.13);alpha*=0.85;
        #elif VARIANT == 2
          #if TOON == 1
            float fireNoise=noise2(vec2(w*4.0+vSeed,s*11.0-uTime*2.4));
            vec3 burn=vec3(smoothstep(.20,.40,fireNoise),fireNoise,styleStep(.68,fireNoise)*.5);
          #else
            vec3 burn=flameErosion(vec2(w,s*2.0),uTime*1.3,vSeed*0.37);
          #endif
          alpha*=burn.x;
          c=flameColor(uColor,burn.y*0.90+lum*0.08)*(0.40+lum*0.6);
          if(!gl_FrontFacing)c*=0.38;
          c+=uColor*burn.z*0.55;
          crest=max(crest*0.45,burn.z*0.7);
        #else
          float gaps=step(0.12,fract(s*7.0+vSeed*0.3));
          #if TOON == 0
            alpha*=gaps;
          #endif
          c=uColor*(0.1+lum*0.7+crest*1.2);
        #endif
        #if TOON == 1
          c=styleColor(uColor,.15+vLight*.6+n*.18+crest*.16);
          #if VARIANT == 1
            c=styleColor(uColor*.82,.20+vLight*.37+n*.12+crest*.08);
          #elif VARIANT == 2
            float warmth=.19+vLight*.32+n*.33+crest*.11;
            c=styleHeat(uColor,warmth);if(!gl_FrontFacing)c*=.70;
          #elif VARIANT == 3
            float packet=pow(max(0.0,sin(s*12.0-uTime*4.5+vSeed*1.3)),6.0);
            c=styleColor(uColor,.20+vLight*.36+packet*.33+crest*.12);
          #endif
        #endif
        if(uGlow>0.5){
          alpha*=crest*(0.25+lum*0.75)+streak*0.10;
          if(!gl_FrontFacing)alpha*=0.3;
          #if VARIANT == 1
            alpha*=0.12;
          #elif VARIANT == 0
            alpha*=0.35;
          #endif
          c=uColor*1.7+vec3(0.3,0.19,0.07)*crest;alpha*=uDetail*0.8;
        }
        #if TOON == 1
          if(uGlow>.5){c=styleColor(uColor,.82);alpha*=.28;}
          // In-material contour ink: screen-space width, no outline mesh or full-screen pass.
          float contour=.65+n*.28-rim;
          contour=min(contour,min(s*5.0,(1.0-s)*2.0));
          float pixel=max(fwidth(contour),.002);
          float ink=1.0-smoothstep(pixel*.5,pixel*1.9,contour);
          float edgeCoverage=smoothstep(-pixel,pixel,contour);
          alpha*=edgeCoverage;
          vec3 inkColor=mix(vec3(.012,.016,.022),uColor*.055,.65);
          c=mix(c,inkColor,ink*(VARIANT==0?.55:.25)*(1.0-uRetire*.7));
          #if VARIANT == 2
            c=mix(c,uColor*vec3(.22,.045,.012),smoothstep(.35,.9,uRetire)*.82);
          #endif
        #endif
        #if TOON == 1 && (VARIANT == 1 || VARIANT == 2)
          alpha*=VARIANT==2?.90:.62;
        #endif
        #if TOON == 1 && VARIANT == 3
          // \u4EAE\u7D0B\u6CBF\u6372\u66F2\u8868\u9762\u7684\u7E31\u5411\u50B3\u905E\uFF0C\u907F\u514D\u63D2\u503C\u5149\u91CF\u8DE8\u4E09\u89D2\u5F62\u5F62\u6210\u5927\u7247\u4EAE\u6298\u9762\u3002
          float track=.49+.15*sin(s*5.0-uTime*.6+vSeed*1.3);
          float stripe=1.0-smoothstep(.035,.15,abs(w-track));
          float chargePhase=fract(s*2.4-uTime*.8+vSeed*.23);
          float pulse=smoothstep(.05,.24,chargePhase)*(1.0-smoothstep(.68,.94,chargePhase));
          float light=.29+vLight*.13+stripe*(.24+pulse*.33);
          c=styleColor(uColor,light);
          float cut=smoothstep(.08,.8,uRetire);float islands=smoothstep(.15+cut*.40,.27+cut*.42,noise2(vec2(s*9.0-uTime*.6,vSeed*2.7)));
          alpha=silhouette*split*tip*vFade*departure*(.84+stripe*.10)*islands;
        #endif
        gl_FragColor=vec4(c,alpha);${R}}`,o=Pe(p,ie(t,$?M.replaceAll("VARIANT","FLOW_VARIANT").replace("width*=0.75;",v===2?"width*=1.10;":"width*=1.23;").replace("vHeight=h;float gather=","p.xz*=1.20;p.y*=1.08;vHeight=h;float gather="):M,{uGlow:{value:0},uRetire:Q.uLifeEnd,uOpening:Q.uLifeStart,uStoppedAt:Q.uStopTime},!1,$?{FLOW_VARIANT:0}:{}),2);o.name="vortex-column",o.material.userData.ownLifecycle=!0,m||Pe(p.clone(),ie(t,M,{uGlow:{value:1},uRetire:Q.uLifeEnd,uOpening:Q.uLifeStart,uStoppedAt:Q.uStopTime}),3);let x=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;varying float vSeed;varying float vFade;varying float vInner;varying vec3 vKeyLight;${re}${O}${Be}
      void main(){vec2 q=vUv*2.0-1.0;vec2 original=q;float spin=vSeed*6.28-uTime*(0.4+vSeed*0.3);
        q=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*q;
        vec3 broad=noiseGradient(q*2.8+vec2(vSeed*27.0,-uTime*0.25));
        #if TOON == 1
          vec3 fine=broad;
        #else
          vec3 fine=noiseGradient(q*6.1+vec2(vSeed*11.0,-uTime*0.5));
        #endif
        float n=broad.x*0.72+fine.x*0.28;
        vec2 gradient=mat2(cos(spin),sin(spin),-sin(spin),cos(spin))*(broad.yz*2.8*0.72+fine.yz*6.1*0.28);
        float d=length(q)+(n-0.5)*0.45;
        vec2 optics=smokeOptics(original,gradient,n,vKeyLight);
        float a=(1.0-smoothstep(0.30,1.0,d))*smoothstep(0.15,0.65,n)*optics.y*vFade*1.35;
        vec3 c=uColor*(0.05+optics.x*0.6);
        #if VARIANT == 2
          float illumination=vInner*(0.3+max(0.0,-original.y)*0.7);
          c=vec3(0.028,0.025,0.023)*(0.4+optics.x)+uColor*illumination*(0.2+optics.y*0.45);
        #elif VARIANT == 3
          c+=uColor*vInner*0.13;a*=0.45;
        #endif
        #if TOON == 1
          c=styleColor(uColor*.48,.16+optics.x*.60+n*.2);
          #if VARIANT == 2
            c=mix(styleColor(vec3(.12,.09,.065),optics.x),styleHeat(uColor,.35+vInner*.4)*.48,vInner*.7);
          #elif VARIANT == 3
            c=styleColor(uColor*.55,.18+optics.x*.6+vInner*.2);
          #endif
          a=(1.0-smoothstep(.62,.94,d))*smoothstep(.20,.40,n)*vFade*.80;
          #if VARIANT != 0
            a=(1.0-smoothstep(.70,.98,d))*smoothstep(.05,.22,n+(1.0-d)*.25)*vFade*.73;
          #endif
          #if VARIANT == 3
            a*=.45;
          #endif
        #endif
        gl_FragColor=vec4(c,a*uDetail);${R}}`,`attribute vec4 seed;uniform float uTime,uStopTime;varying vec2 vUv;varying float vSeed;varying float vFade;varying float vInner;varying vec3 vKeyLight;${re}${O}
      void main(){vUv=uv;vSeed=seed.w;vKeyLight=normalize(mat3(viewMatrix)*vec3(-0.45,0.8,0.55));
        float rate=.15+seed.w*.08;float life=uStopTime<0.0?fract(seed.y+uTime*rate):min(1.0,fract(seed.y+uStopTime*rate)+(uTime-uStopTime)*.55),a=seed.x*6.28318-uTime*1.2-life*3.0;
        float roll=life*6.28318+seed.z*3.14159;
        float r=(2.2-life*1.7)*(0.7+seed.z*0.5)+cos(roll)*(0.16+seed.w*0.18);
        #if TOON == 1
          r*=1.25;
        #endif
        float lift=(0.22+sin(roll)*0.20)*sin(life*3.14159)+life*life*(0.7+seed.z*0.9);
        vec3 p=vec3(cos(a)*r,lift,sin(a)*r);p+=curlFlow(p*1.1,uTime)*0.17*sin(life*3.14159);p.y-=1.36;
        vInner=exp(-r*r*0.7)*(1.0-life*0.4);
        vec4 mv=modelViewMatrix*vec4(p,1.0);float size=(0.60+sin(life*3.14159)*0.65)*(0.8+seed.w*0.4);
        mv.xy+=position.xy*size*vec2(1.25,1.05)*length(modelMatrix[1].xyz);vFade=sin(life*3.14159)*0.85;
        #if VARIANT == 0
          vFade*=0.55;
        #endif
        gl_Position=projectionMatrix*mv;}`,{},!1,{CLOUD:1});$e(new l.PlaneGeometry(1,1),96,.16,x,1);let a=ie(`uniform vec3 uColor;varying vec2 vUv;varying float vFade;${re}
      void main(){vec2 q=vUv*2.0-1.0;float a=1.0-smoothstep(0.65,0.95,abs(q.y)+q.x*q.x);vec3 c=uColor*(0.20+vUv.y*0.30);
        #if VARIANT == 0
          c=mix(vec3(0.08,0.12,0.04),uColor*0.45,vUv.y);a*=step(abs(q.y),0.7*(1.0-q.x*q.x));
        #elif VARIANT == 1
          a=step(abs(q.x)+abs(q.y)*0.7,0.9);c=uColor*(0.12+step(q.y,0.0)*0.18);
        #elif VARIANT == 2
          c=mix(uColor*0.04,uColor*2.5+vec3(0.35),pow(vUv.y,6.0));
        #else
          a=band(abs(q.x)+abs(q.y)-0.65,0.09);c=uColor*1.8;
        #endif
        #if TOON == 1
          c=styleColor(uColor*.65,.2+vUv.y*.65);
          #if VARIANT == 0
            c=styleColor(mix(vec3(.2,.3,.08),uColor,.4),.22+vUv.y*.6);
          #elif VARIANT == 2
            c=styleHeat(uColor,.16+vUv.y*.75);
          #elif VARIANT == 3
            c=styleColor(uColor,.8);
          #endif
        #endif
        gl_FragColor=vec4(c,a*vFade*uDetail);${R}}`,`attribute vec4 seed;uniform float uTime,uStopTime;varying vec2 vUv;varying float vFade;
      void main(){vUv=uv;float life=uStopTime<0.0?fract(seed.y+uTime*.16):min(1.0,fract(seed.y+uStopTime*.16)+(uTime-uStopTime)*.6),a=seed.x*6.28318-uTime*2.4,r=0.25+life*1.9;

        #if TOON == 1
          r+=.22*(1.0-smoothstep(.08,.55,life));
        #endif
        vec3 p=vec3(cos(a)*r,-1.25+life*3.1,sin(a)*r);vec4 mv=modelViewMatrix*vec4(p,1.0);
        float spin=a+uTime;mat2 rot=mat2(cos(spin),-sin(spin),sin(spin),cos(spin));vec2 card=position.xy;
        #if VARIANT == 0
          card*=vec2(1.0,0.45);
        #elif VARIANT == 1
          card*=0.5;
        #elif VARIANT == 2
          card*=vec2(0.4,1.4);
        #endif
        mv.xy+=rot*card*(VARIANT==3?(.14+seed.w*.15):(.08+seed.w*.13))*length(modelMatrix[1].xyz);vFade=sin(life*3.14159);gl_Position=projectionMatrix*mv;}`,{},!1);$e(new l.PlaneGeometry(1,1),40,.055,a,4);let s=ie(`uniform vec3 uColor;uniform float uTime;varying vec2 vUv;${re}
      void main(){vec2 p=vUv*2.0-1.0;float r=length(p),a=atan(p.y,p.x);float turn=a-uTime*1.7+r*4.0;vec2 polar=vec2(cos(turn),sin(turn));
        float broad=noise2(polar*(2.0+r*3.0)+vec2(r*4.0,uTime*0.2));
        float detail=noise2(vec2(cos(a-uTime*2.4+r*7.0),sin(a-uTime*2.4+r*7.0))*(5.0+r*7.0));
        float mask=exp(-pow((r-0.42)*4.0,2.0))*smoothstep(0.18,0.50,broad*detail);vec3 c=uColor*.06;
        #if TOON == 1
          c=styleColor(uColor*.12,.18+broad*.65);
        #endif
        gl_FragColor=vec4(c,mask*.30);${R}}`,Le,{},!1),n=Pe(new l.PlaneGeometry(m?7.25:5.8,m?7.25:5.8),s,0);n.rotation.x=-Math.PI/2,n.position.y=-1.38}}let L=null,Y=null,oe=null,Ae=u===0&&v===0?F.children.slice():[];function Ne(){if(u!==0)return;if(v===0){let x=function(ge,ke,Oe){let Ee=t.length;for(let Xe=0;Xe<=ke;Xe++)for(let He=0;He<=Oe;He++)p.push(0,0,0),M.push(Xe/ke,He/Oe),t.push(ge);for(let Xe=0;Xe<ke;Xe++)for(let He=0;He<Oe;He++){let Je=Ee+Xe*(Oe+1)+He;o.push(Je,Je+1,Je+Oe+1,Je+1,Je+Oe+2,Je+Oe+1)}},p=[],M=[],t=[],o=[];x(0,6,12);for(let ge=1;ge<=9;ge++)x(ge,4,4);for(let ge=10;ge<=15;ge++)x(ge,32,4);let a=new l.BufferGeometry;a.setAttribute("position",new l.Float32BufferAttribute(p,3)),a.setAttribute("uv",new l.Float32BufferAttribute(M,2)),a.setAttribute("aPart",new l.Float32BufferAttribute(t,1)),a.setIndex(o);let s={uImpactUp:{value:new l.Vector3(0,1,0)},uImpactSurface:{value:0},uImpactPlaneNormal:{value:new l.Vector3(1,0,0)}};L=Pe(a,ie(`uniform vec3 uColor;uniform float uImpactProgress,uImpactSurface;varying vec2 vUv;varying float vPart,vSurface;
        void main(){float t=uImpactProgress*2.0;if(uImpactSurface>.5&&vSurface<-.012)discard;
          float heat,alpha;
          if(vPart<.5){heat=.96;alpha=1.0-smoothstep(.075,.15,t);}
          else if(vPart<9.5){heat=(1.0-vUv.x)*.8+.14+sin(vUv.y*6.283185)*.06;alpha=(1.0-smoothstep(.085,.20,t))*smoothstep(0.0,.015,t);}
          else{heat=.35+.55*sin(vUv.x*3.141593);alpha=smoothstep(.045,.09,t)*(1.0-smoothstep(.42,.72,t));}
          vec3 c=mix(uColor*.55,mix(uColor,vec3(1.0,.68,.16),.8),smoothstep(.05,.55,heat));
          c=mix(c,vec3(1.0,.96,.76),smoothstep(.50,.95,heat));
          if(vPart>9.5){float rim=pow(abs(sin(vUv.y*6.283185)),6.0);c=mix(uColor*vec3(1.0,.48,.12),vec3(1.0,.68,.18),rim*.65);if(vPart>12.5){alpha*=.16;c=uColor;}}
          if(alpha<.005)discard;gl_FragColor=vec4(c,alpha);${R}}
      `,`attribute float aPart;uniform float uImpactProgress,uLifeOrigin;uniform vec3 uImpactPlaneNormal;
        varying vec2 vUv;varying float vPart,vSurface;
        void main(){float t=uImpactProgress*2.0,h=uv.x,a=uv.y*6.283185;vec3 p;
          float grow=1.0-exp(-t*34.0),recoil=.05+max(t-.015,0.0)*1.2;
          if(aPart<.5){float theta=h*3.141593;float radius=(.10+.25*grow)*(1.0-smoothstep(.07,.17,t));
            p=vec3(recoil,0,0)+vec3(cos(theta)*.7,sin(theta)*cos(a),sin(theta)*sin(a))*radius;
          }else if(aPart<9.5){
            float seed=fract(sin(aPart*17.13+2.8)*4375.3),angle=aPart*2.399963+seed*.4;
            vec3 ray=normalize(vec3(.18+seed*.45,cos(angle),sin(angle))),side=normalize(cross(ray,vec3(1,0,0))),up=cross(ray,side);
            float reach=(.85+seed*.8)*grow,retire=1.0-smoothstep(.085,.20,t);
            float width=sin(pow(h,.7)*3.141593)*(.10+seed*.035)*retire;
            p=vec3(recoil,0,0)+ray*(h*reach)+side*sin(h*3.141593)*.035*sin(aPart+t*14.0);
            p+=(side*cos(a)+up*sin(a))*width;
          }else{
            float id=mod(aPart-10.0,3.0),open=1.0-exp(-max(t-.045,0.0)*24.0);
            float span=(id<.5?1.8:id<1.5?1.25:1.05)*(1.0-smoothstep(.25,.70,t));
            float angle=(id<.5?-.85:id<1.5?2.65:2.72)+t*.26+h*span;
            float radius=(.32+.75*open+max(t-.1,0.0)*.13)*(id<.5?1.0:id<1.5?.94:1.05);
            float thickness=(.022+.028*sin(h*3.141593))*(1.0-smoothstep(.45,.72,t))*(aPart>12.5?2.2:1.0);
            p=vec3(recoil+.035*sin(angle*2.0+id),cos(angle)*radius,sin(angle)*radius);
            p+=vec3(sin(a),cos(a)*cos(angle),cos(a)*sin(angle))*thickness;
          }
          vUv=uv;vPart=aPart;vSurface=dot(p,uImpactPlaneNormal);
          gl_Position=projectionMatrix*modelViewMatrix*vec4(p*uSize*(.35+.65*uLifeOrigin),1.0);
        }`,s,!1),5),L.name="lifecycle-impact",L.visible=!1,L.material.forceSinglePass=!0;let n=[],y=[],w=[],q=[];for(let ge=0;ge<17;ge++){let ke=w.length;for(let[Oe,Ee]of[[0,0],[1,0],[0,1],[1,1]])n.push(Oe-.5,Ee-.5,0),y.push(Oe,Ee),w.push(ge);q.push(ke,ke+1,ke+2,ke+1,ke+3,ke+2)}let de=new l.BufferGeometry;de.setAttribute("position",new l.Float32BufferAttribute(n,3)),de.setAttribute("uv",new l.Float32BufferAttribute(y,2)),de.setAttribute("aPart",new l.Float32BufferAttribute(w,1)),de.setIndex(q),oe=Pe(de,ie(`uniform vec3 uColor;uniform float uImpactProgress,uDensity,uImpactSurface;varying vec2 vUv;varying float vPart,vSurface;
        ${re}
        float segmentDistance(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/max(dot(v,v),.00001),0.0,1.0));}
        void main(){float t=uImpactProgress*2.0,seed=fract(sin(vPart*17.13+2.8)*4375.3);vec2 q=vUv*2.0-1.0;float alpha;vec3 c;
          if(vPart>15.5){
            if(uImpactSurface<.5)discard;
            float r=length(q),mainLine=10.0,twig=10.0;
            for(int i=0;i<7;i++){
              float id=float(i),rnd=fract(sin(id*17.13+4.1)*4375.3),angle=id*.897598+(rnd-.5)*.38;
              vec2 d=vec2(cos(angle),sin(angle)),side=vec2(-d.y,d.x);
              vec2 a=d*.045,b=d*(.22+rnd*.08)+side*(rnd-.5)*.12,c=d*(.43+rnd*.09)-side*(rnd-.5)*.14,end=d*(.61+rnd*.21)+side*(rnd-.5)*.20;
              mainLine=min(mainLine,min(segmentDistance(q,a,b),min(segmentDistance(q,b,c),segmentDistance(q,c,end))));
              vec2 fork=c+side*(.16+rnd*.09)+d*.09;
              twig=min(twig,min(segmentDistance(q,b,b-side*.18+d*.15),segmentDistance(q,c,fork)));
              twig=min(twig,segmentDistance(q,fork,fork+d*.12-side*.07));
            }
            float width=mix(.019,.006,smoothstep(.05,.8,r));
            float line=1.0-smoothstep(width*.45,width,mainLine);
            line=max(line,(1.0-smoothstep(.003,.008,twig))*.7);
            float glow=exp(-min(mainLine,twig)*45.0)*.28;
            float mask=(1.0-smoothstep(.70,.88,r))*smoothstep(.015,.06,r);
            float cooling=smoothstep(1.1,2.0,t),retire=1.0-smoothstep(1.35+r*.22,2.0,t);
            float reveal=smoothstep(r*.09,r*.09+.035,t);
            alpha=(line+glow)*mask*reveal*retire;
            float heat=line*(1.0-cooling)*(.65+.35*(1.0-r));
            c=mix(uColor*vec3(.40,.10,.03),vec3(1.0,.56,.10),heat);
            c=mix(c,vec3(1.0,.86,.40),pow(heat,4.0));
          }else if(vPart<4.0){float f=noise2(q*3.0+vec2(vPart*3.1,-t*.35));float r=length(q)+(f-.5)*.28;
            alpha=(1.0-smoothstep(.4,.95,r))*smoothstep(.14,.30,t)*(1.0-smoothstep(.5,1.2,t))*.12;
            c=mix(vec3(.09,.06,.04),vec3(.24,.17,.11),f);
          }else{float enabled=1.0-step(floor(3.0+clamp(uDensity,0.0,1.0)*9.0),vPart-4.0);
            alpha=(1.0-smoothstep(.15,1.0,abs(q.x)))*sin(vUv.y*3.141593)*smoothstep(.015,.045,t)*(1.0-smoothstep(.20+seed*.25,.40+seed*.40,t))*enabled;
            c=mix(uColor*.65,vec3(1.0,.90,.55),vUv.y);
          }
          if(vPart<15.5)alpha*=mix(1.0,smoothstep(-.02,.06,vSurface),uImpactSurface);
          if(alpha<.005)discard;gl_FragColor=vec4(c,alpha);${R}}`,`attribute float aPart;uniform float uImpactProgress,uLifeOrigin;uniform vec3 uImpactUp,uImpactPlaneNormal;varying vec2 vUv;varying float vPart,vSurface;
        void main(){float t=uImpactProgress*2.0,seed=fract(sin(aPart*17.13+2.8)*4375.3),angle=aPart*2.399963;vec3 ray=normalize(vec3(.35+seed*.5,cos(angle),sin(angle)));
          vPart=aPart;vUv=uv;float scale=uSize*(.35+.65*uLifeOrigin);
          if(aPart>15.5){vec3 n=normalize(uImpactPlaneNormal),helper=abs(n.y)<.9?vec3(0,1,0):vec3(0,0,1);
            vec3 right=normalize(cross(helper,n)),up=cross(n,right);vec3 pos=(right*position.x+up*position.y)*1.8+n*.012;
            vSurface=0.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(pos*scale,1.0);
          }else{vec3 center;vec2 offset;
            if(aPart<4.0){center=vec3(.18,0,0)+ray*(.25+t*.25)+uImpactUp*max(t-.35,0.0)*.18;offset=position.xy*(.45+seed*.15+t*.20);}
            else{float age=max(0.0,t-.015);center=vec3(.08,0,0)+ray*(.12+age*(4.0+seed*2.5)/(1.0+age*2.0))-uImpactUp*age*age*.45;offset=position.xy*vec2(.018+seed*.014,.12+seed*.10);}
            vSurface=dot(center,uImpactPlaneNormal);vec4 mv=modelViewMatrix*vec4(center*scale,1.0);
            vec3 motion=(modelViewMatrix*vec4(ray,0.0)).xyz;vec2 along=length(motion.xy)>.001?normalize(motion.xy):vec2(0,1),across=vec2(along.y,-along.x);
            mv.xy+=(aPart<4.0?offset:across*offset.x+along*offset.y)*scale*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;
          }}`,s,!1),6),oe.name="lifecycle-impact-wisps",oe.visible=!1,oe.material.forceSinglePass=!0,Y=Pe(new l.PlaneGeometry(3.2,3.2),ie(`uniform vec3 uColor;uniform float uImpactProgress;varying vec2 vUv;
        void main(){vec2 q=vUv*2.0-1.0;float t=uImpactProgress*2.0,r=dot(q,q);
          float flash=exp(-r*32.0)*(1.0-smoothstep(.055,.11,t));
          float halo=exp(-r*5.8)*(1.0-smoothstep(.06,.20,t))*.28;
          vec3 c=mix(uColor,vec3(1.0,.94,.73),flash);gl_FragColor=vec4(c,flash*.95+halo);${R}}`,`uniform float uImpactProgress,uLifeOrigin;varying vec2 vUv;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(0,0,0,1);
          mv.xy+=position.xy*uSize*(.35+.65*uLifeOrigin)*(.5+(1.0-exp(-uImpactProgress*68.0))*.5)*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}`),7),Y.name="lifecycle-contact-glow",Y.visible=!1,Y.material.forceSinglePass=!0;return}if(v===1){let p=[],M=[],t=[],o=[];for(let s=0;s<30;s++){let n=s<12?6:s<24?3:1,y=p.length/3;for(let w=0;w<=n;w++)for(let q=0;q<2;q++)p.push(w/n,q*2-1,0),M.push(w/n,q),t.push(s);for(let w=0;w<n;w++){let q=y+w*2;o.push(q,q+1,q+2,q+1,q+3,q+2)}}let x=new l.BufferGeometry;x.setAttribute("position",new l.Float32BufferAttribute(p,3)),x.setAttribute("uv",new l.Float32BufferAttribute(M,2)),x.setAttribute("aPart",new l.Float32BufferAttribute(t,1)),x.setIndex(o);let a=`attribute float aPart;uniform float uLifeEnd,uLifeOrigin;varying vec2 vUv;varying float vFade;${re}
        vec3 bolt(float h,float id,float age){float a=id*2.399963,l=.8+hash(vec2(id,3.0))*.8;
          float cell=h*6.0,tick=floor(age*24.0+id*.31),j=mix(hash(vec2(floor(cell)+id*13.0,tick)),hash(vec2(floor(cell)+1.0+id*13.0,tick)),fract(cell))-.5;
          float r=h*l;vec2 radial=vec2(cos(a),sin(a)),side=vec2(-sin(a),cos(a));
          return vec3(.025+h*(.12+hash(vec2(id,5.0))*.35),radial*r+side*j*.48*sin(h*PI));}
        vec3 pointAt(float h,float part,float age){float id=mod(part,12.0),growth=smoothstep(0.0,.08,age);
          if(part<12.0)return bolt(h*growth,id,age);
          if(part<24.0){float root=.42+mod(id,3.0)*.09,a=id*2.399963+.65;return bolt(root*growth,id,age)+vec3(h*.12,cos(a)*h*.58,sin(a)*h*.58)*growth;}
          float a=(part-24.0)*2.399963+.4,r=.15+age*3.5+h*.3;return vec3(.08+age*.4,cos(a)*r,sin(a)*r);}
        void main(){vUv=uv;float age=uLifeEnd*.8,id=mod(aPart,12.0),scale=uSize*(.35+.65*uLifeOrigin),h=position.x;
          vec4 mv=modelViewMatrix*vec4(pointAt(h,aPart,age)*scale,1.0);
          vec4 a=modelViewMatrix*vec4(pointAt(max(0.0,h-.004),aPart,age)*scale,1.0),b=modelViewMatrix*vec4(pointAt(min(1.0,h+.004),aPart,age)*scale,1.0);
          vec2 delta=b.xy-a.xy,side=length(delta)<.00001?vec2(0,1):normalize(vec2(-delta.y,delta.x));
          float width=(id<3.0?.22:.105)*(1.0-h*.8);if(aPart>=12.0)width*=.48;if(aPart>=24.0)width=.045*sin(h*PI)+.008;
          mv.xy+=side*position.y*width*scale*length(modelMatrix[1].xyz);
          float end=.42+hash(vec2(id,7.0))*.34;
          vFade=smoothstep(0.0,.016,age)*(1.0-smoothstep(.35,end,age));
          if(aPart>=12.0)vFade*=.35+.65*step(.35,hash(vec2(id,floor(age*25.0+id))));
          if(aPart>=24.0)vFade*=1.0-smoothstep(.12,.36,age);
          gl_Position=projectionMatrix*mv;}`;L=Pe(x,ie(`uniform vec3 uColor;varying vec2 vUv;varying float vFade;void main(){float d=abs(vUv.y*2.0-1.0),core=1.0-smoothstep(.12,.27,d),edge=exp(-d*d*13.0),halo=exp(-d*d*4.0);
        vec3 blue=pow(uColor,vec3(2.2))*vec3(.12,.65,2.2),c=mix(blue,vec3(.8,.96,1.0)*1.5,core);
        float alpha=max(core,edge*.65+halo*.3)*(1.0-smoothstep(.75,1.0,d))*vFade;
        gl_FragColor=vec4(c,alpha);${R}}`,a,{},!0),5),L.name="lifecycle-impact",L.visible=!1,L.material.side=l.DoubleSide,L.material.depthWrite=!1,Y=Pe(new l.PlaneGeometry(2.4,2.4),ie(`uniform vec3 uColor;uniform float uLifeEnd;varying vec2 vUv;void main(){vec2 q=vUv*2.0-1.0;float age=uLifeEnd*.8,r=length(q),a=atan(q.y,q.x);
        float core=exp(-r*r*100.0),sheath=exp(-r*r*24.0),halo=exp(-r*r*5.0),spikes=pow(abs(cos(a*3.0+sin(a*5.0)*.4)),28.0)*exp(-r*7.0);
        float fade=smoothstep(0.0,.012,age)*(1.0-smoothstep(.06,.22,age));
        vec3 blue=pow(uColor,vec3(2.2))*vec3(.1,.65,2.2);gl_FragColor=vec4(mix(blue,vec3(.8,.97,1.0)*1.7,clamp(core+sheath,0.0,1.0)),(core+sheath*.6+halo*.3+spikes*.4)*fade);${R}}`,"uniform float uLifeEnd,uLifeOrigin;varying vec2 vUv;void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(0,0,0,1);mv.xy+=position.xy*uSize*(.35+.65*uLifeOrigin)*(.65+smoothstep(0.0,.1,uLifeEnd)*.35)*length(modelMatrix[1].xyz);gl_Position=projectionMatrix*mv;}"),4),Y.name="lifecycle-contact-glow",Y.visible=!1;return}let i=[],k=[],B=[],H=[],g=[];function $(p,M,t,o,x){let a=i.length/3;for(let s=0;s<=p;s++)for(let n=0;n<=M;n++){let y=x(n/M,s/p);i.push(...y),k.push(...o),B.push(t),g.push(n/M,s/p)}for(let s=0;s<p;s++)for(let n=0;n<M;n++){let y=a+s*(M+1)+n,w=y+M+1;H.push(y,w,y+1,w,w+1,y+1)}}function ye(p,M,t,o){let x=new l.Vector3(.25+Math.sin(M*2.4)*.45,Math.cos(M*2.39996),Math.sin(M*2.39996)).normalize(),a=new l.Quaternion().setFromUnitVectors(me,x);function s(n){return new l.Vector3(...n).sub(new l.Vector3(...p)).applyQuaternion(a).add(new l.Vector3(...p)).toArray()}$(1,4,M,p,(n,y)=>{let w=n*Math.PI*2;return s([p[0]+(y?t:0),p[1]+(y?0:Math.cos(w)*o),p[2]+(y?0:Math.sin(w)*o)])}),$(1,4,M,p,(n,y)=>{let w=n*Math.PI*2;return s([p[0]-(y?o:0),p[1]+(y?0:Math.cos(w)*o),p[2]+(y?0:Math.sin(w)*o)])})}if(v===1)for(let p=0;p<12;p++){let M=p*2.39996,t=.6+p%4*.18;$(7,3,p,[0,0,0],(o,x)=>{let a=Math.round(x*7),s=Math.sin(a*17+p*3)*.14,n=M+s,y=x*t,w=(p%3===0?.052:.026)*(1-x*.7),q=o*Math.PI*2;return[.04+x*(.25+p%5*.27)+Math.cos(q)*w,Math.cos(n)*y+Math.sin(q)*w,Math.sin(n)*y+Math.sin(x*9+p)*.06]})}else if(v===2)for(let p=0;p<13;p++){let M=p*2.39996,t=.15+p*7%13/13*.45;ye([.08+p*5%13/13*.7,Math.cos(M)*t,Math.sin(M)*t],p,.28+p%4*.12,.09+p%3*.018)}else if(v===3)for(let p=0;p<7;p++){let M=p*2.39996,t=.3+p%3*.13,o=[p%3*.33,Math.cos(M)*t,Math.sin(M)*t],x=new l.Quaternion().setFromEuler(new l.Euler(p*.63,p*.77,p*.4)),a=[[[-.15,-.2],[-.15,.2]],[[-.15,.12],[.13,-.02]],[[-.15,-.08],[.1,-.2]]];p%2===0&&a.push([[.1,-.2],[.1,.12]]);for(let[s,n]of a)$(1,1,p,o,(y,w)=>{let q=s[0]+(n[0]-s[0])*y+(w-.5)*.025,de=s[1]+(n[1]-s[1])*y;return new l.Vector3(0,q,de).applyQuaternion(x).add(new l.Vector3(...o)).toArray()});ye(o,p,.11,.055)}else if(v===4)for(let p=0;p<7;p++)$(3,8,p,[.08+p%3*.22,Math.cos(p*.897)*.5,Math.sin(p*.897)*.5],(M,t)=>{let o=p*.897+M*.63,x=.48+t*.18;return[.08+p%3*.22+Math.sin(t*3.14159)*.13+Math.sin(o*2+p)*.12,Math.cos(o)*x,Math.sin(o)*x]});else if(v===5)for(let p=0;p<3;p++)$(4,24,p,[0,0,0],(M,t)=>{let o=(M-.5)*1.8+p*.25,x=.55+p*.16+t*.16*Math.sin(M*Math.PI);return[(p-1)*.24+M*.65+t*.09,Math.cos(o)*x-.6,Math.sin(o)*x]});else for(let p=0;p<8;p++)$(4,12,p,[0,0,0],(M,t)=>[M,t,p]);let f=new l.BufferGeometry;f.setAttribute("position",new l.Float32BufferAttribute(i,3)),f.setAttribute("uv",new l.Float32BufferAttribute(g,2)),f.setAttribute("aCenter",new l.Float32BufferAttribute(k,3)),f.setAttribute("aPart",new l.Float32BufferAttribute(B,1)),f.setIndex(H),f.computeVertexNormals(),L=Pe(f,ie(`uniform vec3 uColor;uniform float uLifeEnd;varying vec3 vP;varying vec3 vImpactNormal;varying vec2 vFlow;varying float vPart;${re}${O}${Be}${Fe}
      void main(){float t=uLifeEnd;float fade=smoothstep(.0,.07,t)*(1.0-smoothstep(.52,1.0,t));
        vec3 n=normalize(cross(dFdx(vP),dFdy(vP)));

        float light=.35+abs(dot(n,normalize(vec3(.7,1,.5))))*.45;float mask=1.0;
        #if VARIANT == 1
          float charge=.5+.5*sin(vPart*4.7+floor(t*16.0)*2.1);mask=mix(.2,1.0,smoothstep(.15,.45,charge));mask*=1.0-smoothstep(.35+mod(vPart,3.0)*.13,.6+mod(vPart,3.0)*.13,t);light=mod(vPart,3.0)<.5?.82:.57;
        #elif VARIANT == 3
          mask=1.0-smoothstep(.5,.9,t+vPart*.025);light=.65;
        #elif VARIANT == 5
          mask=1.0-smoothstep(.22,.85,t+vPart*.09);light=.2+light*.55;
        #elif VARIANT == 6
          float flow=noise2(vec2(vFlow.x*8.0-t*5.0,vPart*2.3));mask=smoothstep(t*.6-.15,t*.6+.10,flow)*sin(vFlow.x*PI);fade*=1.0-smoothstep(.45,.96,t+vPart*.018);light=.35+.35*abs(dot(n,normalize(vec3(.4,.8,.5))))+.16*pow(vFlow.x,.6);
        #endif
        if(mask*fade<.006)discard;
        vec3 c=toonShade(uColor,light);
        gl_FragColor=vec4(c,mask*fade);${R}
      }`,`attribute vec3 aCenter;attribute float aPart;uniform float uLifeEnd,uLifeOrigin;varying vec3 vP;varying vec3 vImpactNormal;varying vec2 vFlow;varying float vPart;
      void main(){vFlow=uv;vImpactNormal=normal;float t=uLifeEnd;float open=1.0-exp(-t*7.0);vec3 p=position;vPart=aPart;
        #if VARIANT == 1
          p*=.12+open*1.35;p.x+=sin(floor(t*22.0)+aPart*3.0)*.035;
        #elif VARIANT == 2 || VARIANT == 4
          p-=aCenter;float spin=t*(1.5+mod(aPart,3.0));p.yz=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*p.yz;
          p.xz=mat2(cos(spin*.7),-sin(spin*.7),sin(spin*.7),cos(spin*.7))*p.xz;p+=aCenter*(.25+open*2.0);p.x+=t*(.2+mod(aPart,4.0)*.25);p.y-=t*t*.7;
        #elif VARIANT == 3
          p-=aCenter;p*=.25+sin(t*3.14159)*.8;p+=aCenter*(.2+open*2.0);p.x+=t*.5;
        #elif VARIANT == 5
          float spin=t*1.4;p.yz=mat2(cos(spin),-sin(spin),sin(spin),cos(spin))*p.yz;p*=.35+open*1.1;p.x+=t*1.3;p.z+=(t-.35)*(1.1+aPart*.3);
        #else
          float age=max(0.0,t-aPart*.025),h=uv.x,spin=aPart*2.399963-age*(4.0+mod(aPart,3.0))+h*2.7;
          float pulse=sin(h*3.14159265),head=age*(3.4+mod(aPart,3.0)*.35);
          float radius=(.05+age*.95)*(.5+pulse*.5)*( .7+mod(aPart,3.0)*.17);
          float width=(.015+pulse*.07)*(1.0-smoothstep(.45,.95,age)),tube=uv.y*6.2831853;
          p=vec3(.04+head+h*(.35+age*.7)+cos(tube)*width,cos(spin)*(radius+sin(tube)*width),sin(spin)*(radius+sin(tube)*width));
        #endif
        p*=uSize*(.35+.65*uLifeOrigin);vP=p;
gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.0);
      }`,{},!1),5),L.name="lifecycle-impact",L.visible=!1,Y=Pe(new l.PlaneGeometry(1.8,1.8),ie(`uniform vec3 uColor;uniform float uLifeEnd;varying vec2 vUv;
      void main(){vec2 q=vUv*2.0-1.0;float t=uLifeEnd;float a=exp(-dot(q,q)*5.5)*(1.0-smoothstep(.0,.28,t))*smoothstep(.0,.025,t)*.24;
        gl_FragColor=vec4(uColor,a);${R}}`,`uniform float uLifeEnd;varying vec2 vUv;
      void main(){vUv=uv;vec4 mv=modelViewMatrix*vec4(0,0,0,1);mv.xy+=position.xy*uSize*(.5+uLifeEnd*2.0);gl_Position=projectionMatrix*mv;}`),4),Y.name="lifecycle-contact-glow",Y.visible=!1}Ve(),Ne();function Ue(i={}){if(T)return;if(h={...h,...i},e.quantity){let g=e.quantity;h.quantity=Number.isFinite(h.quantity)?l.MathUtils.clamp(Math.round(h.quantity),g.min,g.max):g.default}else delete h.quantity;if(b.uQuantity.value=h.quantity??U,e.panelCount){let g=e.panelCount;h.panelCount=Number.isFinite(h.panelCount)?l.MathUtils.clamp(Math.round(h.panelCount),g.min,g.max):g.default}else delete h.panelCount;if(b.uPanelCount.value=h.panelCount??0,e.spread){let g=e.spread;h.spread=Number.isFinite(h.spread)?l.MathUtils.clamp(h.spread,g.min,g.max):g.default}else delete h.spread;if(b.uSpread.value=h.spread??1,e.crackBloomSpread){let g=e.crackBloomSpread;h.crackBloomSpread=Number.isFinite(h.crackBloomSpread)?l.MathUtils.clamp(h.crackBloomSpread,g.min,g.max):g.default}else delete h.crackBloomSpread;if(b.uCrackBloomSpread.value=h.crackBloomSpread??1,e.crackBloom){let g=e.crackBloom;h.crackBloom=Number.isFinite(h.crackBloom)?l.MathUtils.clamp(h.crackBloom,g.min,g.max):g.default}else delete h.crackBloom;if(b.uCrackBloom.value=h.crackBloom??1,e.textureDensity){let g=e.textureDensity;h.textureDensity=Number.isFinite(h.textureDensity)?l.MathUtils.clamp(h.textureDensity,g.min,g.max):g.default}else delete h.textureDensity;b.uTextureDensity.value=h.textureDensity??1,e.id==="golden-chain-rain"?h.spriteChains=typeof h.spriteChains=="boolean"?h.spriteChains:!0:delete h.spriteChains,b.uSpriteChains.value=h.spriteChains?1:0,h.size=e.sizeRange?l.MathUtils.clamp(Number.isFinite(h.size)?h.size:e.sizeRange.default,e.sizeRange.min,e.sizeRange.max):l.MathUtils.clamp(Number(h.size)||1,.25,2),h.density=l.MathUtils.clamp(Number(h.density)||.125,.125,1),/^#[0-9a-f]{6}$/i.test(h.color)||(h.color=e.color),b.uColor.value.set(h.color);let k=Math.max(1,Math.round(S*h.density)),B=u===3&&v===2?7:u===3&&(v===4||v===6)?12:u===4&&m&&v===1?22:0,H=k-B;c=B;for(let g=xe.length-1;g>=0;g--){let $=xe[g];if(e.id==="golden-chain-rain"&&$.geometry.userData.goldenChainImpactChips){$.geometry.instanceCount=3*h.quantity*Math.round(24*h.density),c+=$.geometry.instanceCount;continue}let ye=g===0?H:Math.min($.maximum,Math.round(k*$.weight)),f=e.id==="golden-chain-rain"&&$.geometry.userData.goldenChainCrackChips?ye*8:ye;$.geometry.instanceCount=f,H-=ye,c+=f}h.speed=l.MathUtils.clamp(Number(h.speed)||1,.25,2),h.detail=e.detailRange?l.MathUtils.clamp(Number.isFinite(h.detail)?h.detail:e.detailRange.default,e.detailRange.min,e.detailRange.max):l.MathUtils.clamp(Number(h.detail)||.25,.25,2),b.uSize.value=h.size,b.uDetail.value=h.detail,b.uDensity.value=h.density;for(let g of ue){g.object.scale.copy(g.scale);for(let $ of g.axes)g.object.scale[$]*=h.size;g.object.position.copy(g.position),g.pivot&&(g.object.position.y+=g.pivot*(1-h.size))}if(A&&be(),e.id==="golden-chain-rain"||e.id==="arcane-arrow-rain")for(let g of K)g();Re()}function be(){he.subVectors(A.end,A.start);let i=he.length();F.position.copy(A.start).add(A.end).multiplyScalar(.5),i>0&&F.quaternion.setFromUnitVectors(me,he.normalize()),F.scale.set(i/4.8,1,1),b.uStretch.value=Math.max(.001,i/4.8),F.visible=i>0}function Re(){e.burst?G=D+1e-9>=e.duration?"finished":D+1e-9>=e.duration-N.end?"ending":D+1e-9>=N.start?"active":"starting":I>=0?G=Z+1e-9>=(se?N.hitEnd??N.end:N.end)?"finished":"ending":G=D+1e-9>=N.start?"active":"starting";let i=I>=0?ae:Math.min(1,D/N.start);Q.uEmitterTime.value=I>=0?I:D,Q.uLifeStart.value=i,Q.uLifeEnd.value=e.burst?Math.max(0,Math.min(1,(D-(e.duration-N.end))/N.end)):I>=0?Math.min(1,Z/N.end):0,Q.uLifeStage.value=G==="active"?1:G==="starting"?0:2,Q.uImpactAge.value=Z,Q.uImpactProgress.value=Math.min(1,Z/(N.hitEnd??N.end)),Q.uLifeOrigin.value=ae,Q.uStopTime.value=I,Q.uImpact.value=se?1:0;for(let k of P)k.transparent=G!=="active",k.depthWrite=G==="active";for(let k of te)k.geometry.setDrawRange(G==="active"?0:k.steady,G==="active"?k.steady:k.transition);if(F.visible=G!=="finished"&&(!A||A.start.distanceToSquared(A.end)>0),L&&(L.visible=se&&G==="ending",Y.visible=se&&G==="ending"&&(v===0?Q.uImpactProgress.value<.2/2:Z/N.end<.28)),u===0&&v===0){for(let k of Ae)k.visible=G!=="finished"&&(I<0||Z<N.end);L.visible=se&&G==="ending"&&Q.uImpactProgress.value<.72/2,oe.visible=se&&G==="ending"}}function _e(){T||G==="ending"||G==="finished"||e.burst||(ae=Math.min(1,D/N.start),I=D,Z=0,Re())}let C=new l.Vector3,ce=new l.Vector3,ne=new l.Matrix4,Te=new l.Matrix3;function ve(i){let k=h.size;if(v===0)i.set(.65+(.46+Math.sin(D*4.1)*.035)*k,Math.sin(5+D*3)*.03*k,Math.cos(7+D*2.7)*.03*k);else if(v===1)i.set(.85+.85*k,0,0);else if(v===2)i.set(.85+.93*k,0,0);else if(v===3){let B=h.quantity??3,H=h.spread??1,g=Math.min(1,D/N.start),$=1-g*g*(3-2*g),ye=-1/0;for(let f=0;f<B;f++){let p=f*(B===3?2.094395:Math.PI*2/B)-D*3,M=.85+Math.sin(p*2)*.09*k,t=Math.cos(p)*.26*k*H,o=Math.sin(p)*.26*k*H;for(let x=0;x<6;x++){let a=Math.floor(x/2),s=x%2?-1:1,n=M+(a===0?s*.182*k:0),y=t+(a===1?s*.078*k:0),w=o+(a===2?s*.078*k:0);y*=1+$*.8,w*=1+$*.8,n+=Math.sin(y*7)*$*.4,n>ye&&(ye=n,i.set(n,y,w))}}return i}else if(v===4){i.set(.81*k,0,0);for(let g=0;g<9;g++){let $=g*Math.PI*2/9-D*4,ye=.99+g%3*.035,f=Math.cos($)*ye*k;f>i.x&&i.set(f,Math.sin($)*ye*k,.02*k)}let B=-.15*Math.sin(D*2),H=i.y;i.y=H*Math.cos(B),i.z+=H*Math.sin(B)}else v===5?i.set(.9*k,-.2*k*Math.cos(D*2.7),.2*k*Math.sin(D*2.7)):v===6?i.set(1.11*k,0,0):i.set(k,0,0);if(D<N.start){let B=D/N.start,H=B*B*(3-2*B),g=1-H;if(v===0)i.y*=.22+.78*H,i.z*=.22+.78*H,i.x=(i.x*.38-.16)*(1-H)+i.x*H,i.y+=Math.sin(i.x*4.5+B*7)*g*.15;else if(v===1)i.x*=1.3-.3*H,i.y*=.08+.92*H,i.z*=.08+.92*H;else if(v===2||v===4){let $=Math.ceil((Math.atan2(i.z,i.y)+Math.PI)*3)*.028;i.y*=1+g*(.8+$),i.z*=1+g*(.8+$),i.x-=g*(.2+$)}else v===3?(i.y*=1+g*.8,i.z*=1+g*.8,i.x+=Math.sin(i.y*7)*g*.4):v===5&&(i.z+=Math.sin(i.x*4)*g*.75,i.x-=g*.5)}return i}function ee(i,k){if(!(u!==0||T||G==="ending"||G==="finished")&&!(i&&(!Number.isFinite(i.x)||!Number.isFinite(i.y)||!Number.isFinite(i.z)))){if(ve(L.position),i&&(C.copy(i),F.parent&&(F.parent.updateWorldMatrix(!0,!1),F.parent.worldToLocal(C)),he.copy(L.position).multiply(F.scale).applyQuaternion(F.quaternion),F.position.copy(C).sub(he)),Y.position.copy(L.position),F.updateWorldMatrix(!0,!1),ne.copy(F.matrixWorld).invert(),k?ce.copy(k):ce.copy(me).transformDirection(F.matrixWorld).negate(),(!Number.isFinite(ce.lengthSq())||ce.lengthSq()<1e-10)&&ce.copy(me).transformDirection(F.matrixWorld).negate(),ce.transformDirection(ne),L.quaternion.setFromUnitVectors(me,v===0?he.set(-1,0,0):ce),v===0){let B=k&&Number.isFinite(k.x)&&Number.isFinite(k.y)&&Number.isFinite(k.z)&&k.x*k.x+k.y*k.y+k.z*k.z>1e-10;oe.position.copy(L.position),oe.quaternion.copy(L.quaternion),L.material.uniforms.uImpactSurface.value=B?1:0,L.updateWorldMatrix(!0,!1),ne.copy(L.matrixWorld).invert(),L.material.uniforms.uImpactUp.value.set(0,1,0).transformDirection(ne),B&&(Te.setFromMatrix4(L.matrixWorld).transpose(),L.material.uniforms.uImpactPlaneNormal.value.copy(k).applyMatrix3(Te).normalize())}se=!0,_e()}}function j(i){if(T||!Number.isFinite(i)||i<0||G==="finished")return;let k=i*h.speed;D=e.id==="billowing-airburst"?Math.min(e.duration,D+k):D+k,b.uTime.value=D,I>=0&&(Z+=k),u===0&&d&&I<0&&F.position.addScaledVector(E,i*d);for(let B of K)B();Re()}function le(i={}){if(!T){if(we){if(i.variationSeed!==void 0&&(!Number.isInteger(i.variationSeed)||i.variationSeed<0||i.variationSeed>4294967295))throw new RangeError("variationSeed must be an unsigned 32-bit integer");we.seed=i.variationSeed??we.seed+2654435769>>>0,we.reset()}D=0,Z=0,I=-1,se=!1,ae=1,G="starting",b.uTime.value=0,L&&(L.position.set(0,0,0),Y.position.set(0,0,0)),Re(),j(0)}}function pe(i,k){if(T||!we)return;let B=[];F.traverse(t=>{B.push([t,t.visible]),t.visible=!0});let H=b.uTime.value,g=i.getRenderTarget(),$=i.getActiveCubeFace(),ye=i.getActiveMipmapLevel(),f=i.autoClear,p=i.xr.enabled,M=new l.WebGLRenderTarget(1,1);try{b.uTime.value=.08,F.updateWorldMatrix(!0,!0),i.xr.enabled=!1,i.compile(F,k),i.setRenderTarget(M),i.autoClear=!0,i.render(F,k)}finally{b.uTime.value=H;for(let[t,o]of B)t.visible=o;i.setRenderTarget(g,$,ye),i.autoClear=f,i.xr.enabled=p,M.dispose()}}function fe(){if(!T){T=!0,G="finished",F.visible=!1,F.removeFromParent();for(let i of J)i.dispose();for(let i of X)i.dispose();J.clear(),X.clear(),F.clear()}}Ue(h),j(0);let Se={group:F,update:j,setOptions:Ue,reset:le,dispose:fe,stop:_e,hit:ee,...we?{prewarm:pe}:{},get variationSeed(){return we?.seed},get settings(){return{...h}},get particleCount(){return c},get elapsed(){return D},get phase(){return G},get finished(){return G==="finished"},get lifecycle(){return{...N}},setDirection(i,k=4){u!==0||T||G==="ending"||G==="finished"||!i||!Number.isFinite(i.lengthSq())||i.lengthSq()===0||(E.copy(i).normalize(),d=Math.max(0,Number(k)||0),F.quaternion.setFromUnitVectors(me,E))},setEndpoints(i,k){u!==1||T||G==="ending"||G==="finished"||(A={start:i.clone(),end:k.clone()},be())}};return e.id==="fireball"?Lt(l,Se):Se}function ea(e,r,u={}){let v=new e.Group,U=new e.Group,m=new e.Group;v.name=r.id,U.name="relic-vfx-root",m.name="sacred-relic-body",v.add(U),U.add(m);let S=new Set,F=new Set,h=0,D=-1,T=!1,d,A=(L,Y,oe)=>Math.min(oe,Math.max(Y,L)),c=(L,Y,oe)=>{let Ae=A((oe-L)/(Y-L),0,1);return Ae*Ae*(3-2*Ae)},E={uTime:{value:0},uEmitTime:{value:0},uImpactAge:{value:-1},uPulseAge:{value:-1},uRadius:{value:0},uMaxRadius:{value:9},uCancel:{value:1},uBodyFade:{value:0},uSize:{value:1},uDetail:{value:1},uLightGain:{value:5},uSmokeThickness:{value:5},uColor:{value:new e.Color}},me="uniform float uTime,uEmitTime,uImpactAge,uPulseAge,uRadius,uMaxRadius,uCancel,uBodyFade,uSize,uDetail,uLightGain,uSmokeThickness;uniform vec3 uColor;",he=`
#include <colorspace_fragment>
`,J="gl_FragColor.rgb*=gl_FragColor.a*uLightGain;gl_FragColor.a=0.;"+he,X="gl_FragColor.rgb*=uLightGain;"+he+"gl_FragColor.rgb*=gl_FragColor.a;gl_FragColor.a=0.;",xe="float relicWater(vec2 p,float t){float r=length(p);vec2 q=p*3.7; q+=vec2(sin(q.y*.8-t*2.4),sin(q.x*.7+t*1.8))*.5;float w=sin(q.x+sin(q.y*.7-t*2.))+sin(q.y+sin(q.x*.8+t*1.4));float veins=1.-smoothstep(.06,.30+fwidth(w),abs(w));float ripple=.5+.5*sin(r*18.-t*14.+sin(q.x+q.y)*1.7);return clamp(veins*.78+pow(ripple,5.)*.35,0.,1.);}",K="varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }";function we(L,Y,oe,Ae,Ne=U){let Ue=new e.ShaderMaterial({uniforms:{...E},vertexShader:me+oe,fragmentShader:me+Ae,transparent:!0,depthWrite:!1,side:e.DoubleSide,forceSinglePass:!0,toneMapped:!1});["relic-sigil","relic-impact","relic-healing-wave","relic-healing-echo","relic-magic-smoke-ring"].includes(L)&&(Ue.blending=e.CustomBlending,Ue.blendSrc=e.OneFactor,Ue.blendDst=e.OneFactor,Ue.blendSrcAlpha=e.ZeroFactor,Ue.blendDstAlpha=e.OneFactor),S.add(Y),F.add(Ue);let be=new e.Mesh(Y,Ue);return be.name=L,be.frustumCulled=!1,Ne.add(be),be}function ue(L,Y,oe,Ae=.02){let Ne=we(L,new e.PlaneGeometry(Y,Y),K,oe);return Ne.rotation.x=-Math.PI/2,Ne.position.y=Ae,Ne}let te=new e.MeshBasicMaterial({color:14857306,transparent:!0,vertexColors:!0}),P=new e.MeshBasicMaterial({color:16775142,transparent:!0,vertexColors:!0});F.add(te),F.add(P);let z={value:0};for(let L of[te,P])L.onBeforeCompile=Y=>{Y.uniforms.uRelicBurialDepth=z,Y.vertexShader=`varying float vRelicHeight;
`+Y.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
vRelicHeight=position.y;`),Y.fragmentShader=`varying float vRelicHeight;uniform float uRelicBurialDepth;
`+Y.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vRelicHeight<uRelicBurialDepth)discard;`)},L.customProgramCacheKey=()=>"sacred-relic-local-ground-cut-v1";let b=[new e.Vector3(0,0,0),new e.Vector3(0,3,1.1316),new e.Vector3(-.98,3,-.5658),new e.Vector3(.98,3,-.5658)],V=new e.Vector3(0,2.25,0),W=new e.Vector3(-.6,1,1).normalize(),N=[],G=[],Z=[],I=[];for(let L of[[0,1,2],[0,2,3],[0,3,1],[1,3,2]]){let[Y,oe,Ae]=L.map(Te=>b[Te]),Ne=new e.Vector3().crossVectors(oe.clone().sub(Y),Ae.clone().sub(Y)).normalize();Ne.dot(Y.clone().add(oe).add(Ae).multiplyScalar(1/3).sub(V))<0&&([oe,Ae]=[Ae,oe],Ne.negate());let Ue=Y.distanceTo(oe),be=oe.distanceTo(Ae),Re=Ae.distanceTo(Y),_e=Ue+be+Re,C=Y.clone().multiplyScalar(be).addScaledVector(oe,Re).addScaledVector(Ae,Ue).multiplyScalar(1/_e),ce=1-.055/(new e.Vector3().crossVectors(oe.clone().sub(Y),Ae.clone().sub(Y)).length()/_e),ne=.65+.35*Math.max(0,Ne.dot(W));for(let Te of[Y,oe,Ae]){N.push(...Te.toArray()),Z.push(ne,ne,ne);let ve=Te.clone().sub(C).multiplyScalar(ce).add(C).addScaledVector(Ne,.002);G.push(...ve.toArray()),I.push(ne,ne,ne)}}for(let[L,Y,oe,Ae]of[["relic-triangle-border",N,Z,te],["relic-triangle-face",G,I,P]]){let Ne=new e.BufferGeometry;Ne.setAttribute("position",new e.Float32BufferAttribute(Y,3)),Ne.setAttribute("color",new e.Float32BufferAttribute(oe,3)),Ne.computeVertexNormals(),S.add(Ne);let Ue=new e.Mesh(Ne,Ae);Ue.name=L,m.add(Ue)}let ae=we("relic-descent-trail",new e.PlaneGeometry(1.25,6),K,`varying vec2 vUv;void main(){float x=vUv.x*2.-1.;float streak=exp(-x*x*32.)+.24*exp(-pow((abs(x)-.36)*22.,2.));float a=streak*pow(1.-vUv.y,2.)*smoothstep(1.,1.08,uTime)*(1.-smoothstep(1.35,1.48,uTime))*uCancel;gl_FragColor=vec4(mix(uColor,vec3(1.),.55),a*.65);${he}}`,m);ae.position.set(0,5.25,-.09);let se=ue("relic-sigil",4.9,`
    varying vec2 vUv;
    const float PI=3.141592654,TAU=6.283185307;
    vec2 turn(vec2 p,float a){float c=cos(a),s=sin(a);return vec2(c*p.x-s*p.y,s*p.x+c*p.y);}
    float segment(vec2 p,vec2 a,vec2 b){vec2 v=b-a;return length(p-a-v*clamp(dot(p-a,v)/max(dot(v,v),.000001),0.,1.));}
    float trace(vec2 p,vec2 a,vec2 b,float progress){return segment(p,a,mix(a,b,clamp(progress,0.,1.)));}
    float ink(float d,float w,float pixel){return 1.-smoothstep(w,w+pixel,d);}
    float stroke(float d,float w,float pixel){return ink(d,w,pixel)+.09*exp(-d*d/.00005);}
    vec2 polar(float a,float r){return vec2(cos(a),sin(a))*r;}
    float glyph(vec2 q,float id){
      float k=mod(id,8.);
      float d=segment(q,vec2(-.15,-.72),vec2(-.15,.72));
      if(k<1.){d=min(d,segment(q,vec2(-.15,.65),vec2(.60,.26)));d=min(d,segment(q,vec2(.60,.26),vec2(-.15,-.05)));d=min(d,segment(q,vec2(-.52,-.25),vec2(.4,-.25)));}
      else if(k<2.){d=min(d,segment(q,vec2(-.6,.35),vec2(.55,.35)));d=min(d,segment(q,vec2(.55,.35),vec2(.2,-.55)));d=min(d,segment(q,vec2(-.6,-.4),vec2(.2,-.55)));}
      else if(k<3.){d=min(d,segment(q,vec2(-.65,.5),vec2(.5,-.45)));d=min(d,segment(q,vec2(-.65,-.45),vec2(.5,.5)));}
      else if(k<4.){d=min(d,abs(length(q-vec2(.13,.25))-.43));d=min(d,segment(q,vec2(-.55,-.6),vec2(.50,-.6)));}
      else if(k<5.){d=min(d,segment(q,vec2(-.6,.6),vec2(.5,.6)));d=min(d,segment(q,vec2(.5,.6),vec2(.5,-.1)));d=min(d,segment(q,vec2(-.15,-.1),vec2(.5,-.1)));}
      else if(k<6.){d=min(d,segment(q,vec2(-.62,.15),vec2(.52,-.3)));d=min(d,segment(q,vec2(.52,-.3),vec2(.52,.65)));d=min(d,length(q-vec2(-.52,-.6))-.08);}
      else if(k<7.){d=min(d,segment(q,vec2(-.62,.25),vec2(.10,.7)));d=min(d,segment(q,vec2(.10,.7),vec2(.62,.25)));d=min(d,segment(q,vec2(-.55,-.35),vec2(.5,-.35)));}
      else{d=min(d,abs(length(q-vec2(0.,-.15))-.48));d=min(d,segment(q,vec2(-.5,.65),vec2(.5,.65)));}
      return max(0.,d);
    }
    float emblem(vec2 q,float id){
      float r=length(q),a=atan(q.y,q.x),d=10.;
      if(id<.5){ // sun: open center and twelve detached rays
        d=abs(r-.38);float t=mod(a+PI/12.,TAU/12.)-PI/12.;vec2 v=vec2(cos(t),sin(t))*r;
        d=min(d,segment(v,vec2(.53,0.),vec2(.87,0.)));
      }else if(id<1.5){ // eight-point light star
        float t=mod(a+PI/8.,TAU/8.)-PI/8.;vec2 v=polar(abs(t),r);
        d=segment(v,vec2(.96,0.),polar(PI/8.,.34));
        d=min(d,abs(r-.18));
      }else if(id<2.5){ // luminous drop, with an open inner highlight
        d=min(segment(q,vec2(0.,.95),vec2(-.46,-.08)),segment(q,vec2(0.,.95),vec2(.46,-.08)));
        if(q.y<-.08)d=min(d,abs(length(q-vec2(0.,-.08))-.46));
        d=min(d,segment(q,vec2(-.14,-.05),vec2(-.14,-.31)));
      }else{ // sprout: stem and two pointed leaves
        d=segment(q,vec2(0.,-.85),vec2(0.,.38));
        d=min(d,segment(q,vec2(0.,-.02),vec2(-.65,.18)));
        d=min(d,segment(q,vec2(-.65,.18),vec2(-.72,.68)));
        d=min(d,segment(q,vec2(-.72,.68),vec2(-.16,.5)));
        d=min(d,segment(q,vec2(-.16,.5),vec2(0.,-.02)));
        d=min(d,segment(q,vec2(0.,.22),vec2(.66,.38)));
        d=min(d,segment(q,vec2(.66,.38),vec2(.72,.86)));
        d=min(d,segment(q,vec2(.72,.86),vec2(.16,.7)));
        d=min(d,segment(q,vec2(.16,.7),vec2(0.,.22)));
      }
      return d;
    }
    void main(){
      vec2 p=vUv*2.-1.;float r=length(p),a=atan(p.y,p.x);
      float pixel=max(length(fwidth(p))*.65,.00035),time=uTime;
      float fine=(1.-smoothstep(.006,.025,pixel))*min(uDetail,1.);
      float extra=clamp(uDetail-1.,0.,1.);
      float form=smoothstep(0.,.3,time),sweep=smoothstep(-.025,.025,form*TAU-mod(a+PI*.5+TAU,TAU))*step(.0001,form);
      float frameD=min(abs(r-.94),abs(r-.905));
      float frame=stroke(frameD,.0022,pixel)*sweep;
      float tickAngle=mod(a+PI/72.,TAU/72.)-PI/72.;vec2 tick=polar(tickAngle,r);
      frame=max(frame,ink(segment(tick,vec2(.915,0.),vec2(.929,0.)),.0012,pixel)*fine*sweep*.60);
      // Coordinates rotate opposite the pattern: outer clockwise +4 deg/s,
      // inner counterclockwise -6, web clockwise +2, badges counterclockwise -3.
      vec2 op=turn(p,time*PI/45.);float oa=mod(atan(op.y,op.x)+TAU,TAU),slot=floor(oa/(TAU/48.)+.5);
      float localAngle=mod(oa+PI/48.,TAU/48.)-PI/48.;vec2 oq=vec2(sin(localAngle)*r,cos(localAngle)*r-.846);
      float outerD;
      if(mod(slot,4.)<.5){outerD=min(abs(length(oq)-.026),emblem(oq/.019,mod(floor(slot/4.),4.))*.019);}
      else{outerD=glyph(oq/vec2(.023,.035),slot+floor(slot/4.))*.023;}
      float outerReveal=smoothstep(.15+slot/48.*.42,.30+slot/48.*.45,time);
      float outer=stroke(outerD,.00125,pixel)*outerReveal*fine;
      outer=max(outer,ink(min(abs(r-.793),abs(r-.891)),.0014,pixel)*smoothstep(.15,.65,time)*.55);
      vec2 ip=turn(p,-time*PI/30.);float ia=mod(atan(ip.y,ip.x)+TAU,TAU),islot=floor(ia/(TAU/32.)+.5);
      float ilocal=mod(ia+PI/32.,TAU/32.)-PI/32.;vec2 iq=vec2(sin(ilocal)*r,cos(ilocal)*r-.508);
      float innerReveal=smoothstep(.20+islot/32.*.35,.35+islot/32.*.40,time);
      float inner=stroke(glyph(iq/vec2(.021,.028),islot*3.+2.)*.021,.0012,pixel)*fine*innerReveal;
      inner=max(inner,ink(min(abs(r-.464),abs(r-.552)),.0015,pixel)*smoothstep(.15,.70,time)*.65);
      vec2 bp=turn(p,-time*PI/60.);float ba=atan(bp.y,bp.x),bid=mod(floor((ba+PI*.25)/(PI*.5))+4.,4.);
      vec2 bq=turn(bp,-bid*PI*.5)-vec2(.637,0.);float br=length(bq);
      float badgeReveal=smoothstep(.55+bid*.055,.82+bid*.06,time);
      float badgeD=min(abs(br-.106),abs(br-.088));
      float badge=stroke(badgeD,.0022,pixel);
      badge=max(badge,stroke(emblem(vec2(-bq.y,bq.x)/.071,bid)*.071,.0017,pixel));
      badge*=badgeReveal;
      float clearance=smoothstep(.108,.118,br); // only removes other sigil lines, never the ground
      vec2 gp=turn(p,time*PI/90.);float webD=10.;
      for(int i=0;i<12;i++){
        float fi=float(i),theta=fi*TAU/12.;vec2 v=polar(theta,.774);
        float grow=clamp((time-(.15+fi*.018))/.36,0.,1.);
        webD=min(webD,trace(gp,v,polar(theta+TAU/12.,.774),grow));
        webD=min(webD,trace(gp,v,polar(theta+TAU*4./12.,.774),grow));
        webD=min(webD,trace(gp,v,polar(theta+TAU*5./12.,.774),grow));
      }
      float web=stroke(webD,.00095,pixel)*smoothstep(.15,.22,time)*smoothstep(.39,.41,r)*fine*(1.-smoothstep(.451,.464,r)*(1.-smoothstep(.552,.565,r)));
      // Central diamonds and concentric sun remain anchored to the contact point.
      float coreD=min(abs(r-.397),min(abs(r-.34),abs(r-.178)));
      float diamond=abs(abs(p.x)+abs(p.y)-.31)*.7071;
      vec2 cp=turn(p,PI*.25);diamond=min(diamond,abs(abs(cp.x)+abs(cp.y)-.31)*.7071);
      coreD=min(coreD,diamond);
      coreD=min(coreD,emblem(p/.115,0.)*.115);
      float core=stroke(coreD,.0018,pixel)*sweep;
      float pulse=1.+.25*smoothstep(0.,.08,uPulseAge)*(1.-smoothstep(.08,.35,uPulseAge));
      float fade=(1.-smoothstep(11.35,12.2,time))*uCancel;
      float sustain=mix(1.,.44,smoothstep(1.4,2.9,time));
      float major=max(frame*.34,max(core*.32*pulse,badge*.40*pulse));
      float minor=max(outer*.30,inner*.27)*pulse;
      float alpha=max(major,max(minor,web*(.115+extra*.04))*clearance)*fade*sustain;
      vec3 color=mix(uColor,vec3(1.,.985,.92),clamp(max(core,badge)*.55,0.,.55));
      gl_FragColor=vec4(color,alpha);${J}
    }`),Q=ue("relic-impact",10,`${xe}varying vec2 vUv;void main(){float age=max(0.,uImpactAge);vec2 p=(vUv*2.-1.)*5.;float r=length(p),a=atan(p.y,p.x);float front=.1+4.4*(1.-pow(1.-clamp(age/.65,0.,1.),3.));float ring=exp(-pow((r-front)/.11,2.))*(1.-smoothstep(.3,.65,age));float water=relicWater(p,age);ring*=mix(1.,.12+.88*water,clamp(uDetail,0.,1.));float wake=exp(-pow((r-front+.22)/.24,2.))*(1.-smoothstep(.25,.65,age))*water*.24;for(int j=1;j<5;j++){float k=float(j);float behind=front*(1.-k*.11);float pressure=exp(-pow((r-behind)/(.055+k*.016),2.));wake+=pressure*(.23-k*.027)*(.22+.78*relicWater(p,age-k*.018))*(1.-smoothstep(.22,.65,age))*smoothstep(.015,.07,age);}float peak=smoothstep(0.,.045,age)*(1.-smoothstep(.08,.2,age));float flash=exp(-r*r*3.5)*peak;float rays=pow(max(0.,cos(a*9.+.7)),18.)*exp(-r*1.7)*peak;float valid=step(0.,uImpactAge);gl_FragColor=vec4(mix(uColor,vec3(1.),clamp(flash+rays,0.,1.)),(ring*.8+wake+flash+rays)*valid*uCancel);${J}}`,.045),De=we("relic-healing-wave",new e.PlaneGeometry(1,1,160,16),"varying vec2 vUv;varying float vClip;void main(){vUv=uv;float age=max(0.,uPulseAge),p=clamp(age/1.6,0.,1.),a=uv.x*6.283185;float width=mix(1.2,.6,p);float r=uRadius-(1.-uv.y)*width;vClip=smoothstep(0.,.15,r);float ripple=(sin(a*11.-age*6.)+sin(a*19.+age*4.))*.018;float crest=pow(max(0.,sin(uv.y*3.141593)),1.7)*.36*(1.-p*.6);vec3 q=vec3(cos(a)*(max(0.,r)+ripple),.055+crest,sin(a)*(max(0.,r)+ripple));gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",`${xe}varying vec2 vUv;varying float vClip;void main(){float t=max(0.,uPulseAge),p=t/1.6,x=vUv.x*6.283185,y=vUv.y;float fade=smoothstep(0.,.075,t)*(1.-smoothstep(1.05,1.6,t))*step(0.,uPulseAge);float edge=exp(-pow((y-.76)/.11,2.));float body=pow(max(0.,sin(y*3.141593)),.8);float feather=smoothstep(0.,.32,y)*(1.-smoothstep(.64,1.,y));float flow=pow(.5+.5*sin(y*32.-t*10.+sin(x*13.-t*3.)*.55),6.)*.13*uDetail;float breakup=.88+.12*sin(x*23.-t*5.);vec2 wp=vec2(cos(x),sin(x))*(uRadius-(1.-y)*mix(1.2,.6,p));float water=relicWater(wp,t);float liquid=mix(1.,.10+.90*water,clamp(uDetail,0.,1.));float alpha=(body*(.29+flow)*liquid+edge*.62*(.28+.72*water))*pow(feather,1.6)*fade*vClip*breakup*uCancel;vec3 color=mix(uColor,vec3(1.,.99,.91),edge*.9);gl_FragColor=vec4(color,alpha);${J}}`),Ie=we("relic-healing-echo",new e.PlaneGeometry(1,1,128,4),"varying vec2 vUv;void main(){vUv=uv;float a=uv.x*6.283185;float r=max(0.,uRadius*.81-(1.-uv.y)*.38);gl_Position=projectionMatrix*modelViewMatrix*vec4(cos(a)*r,.035,sin(a)*r,1.);}",`${xe}varying vec2 vUv;void main(){float theta=vUv.x*6.283185;float water=relicWater(vec2(cos(theta),sin(theta))*(uRadius*.81-(1.-vUv.y)*.38),uPulseAge);float a=pow(max(0.,sin(vUv.y*3.14159)),3.)*smoothstep(0.,.24,vUv.y)*(1.-smoothstep(.72,1.,vUv.y))*smoothstep(.1,.3,uPulseAge)*(1.-smoothstep(.8,1.55,uPulseAge))*.23;gl_FragColor=vec4(uColor,a*uCancel*mix(1.,.18+.82*water,clamp(uDetail,0.,1.)));${J}}`),qe=r.seed>>>0,je=()=>(qe=1664525*qe+1013904223>>>0,qe/4294967296);function Qe(L,Y=L){let oe=new e.PlaneGeometry(1,1),Ae=new e.InstancedBufferGeometry;Ae.setIndex(oe.index.clone());for(let be of Object.keys(oe.attributes))Ae.setAttribute(be,oe.attributes[be].clone());oe.dispose();let Ne=new Float32Array(L*4),Ue=qe;for(let be=0;be<Ne.length;be++)Ne[be]=je(),be===Y*4-1&&(Ue=qe);return qe=Ue,Ae.setAttribute("aSeed",new e.InstancedBufferAttribute(Ne,4)),Ae}let Ke=[],Ve=[];function re(L,Y,oe,Ae,Ne,Ue){let be=oe-L,Re=Ae-Y,_e=Math.hypot(be,Re),C=-Re/_e*Ne,ce=be/_e*Ne,ne=[[L+C,.025,Y+ce],[L-C,.025,Y-ce],[oe-C*.55,.025,Ae-ce*.55],[oe+C*.55,.025,Ae+ce*.55]];for(let Te of[0,1,2,0,2,3])Ke.push(...ne[Te]),Ve.push(Te===0||Te===3?0:1,Ue+(Te>=2?.15:0))}for(let L=0;L<13;L++){let Y=L*Math.PI*2/13+je()*.12,oe=.1,Ae=Math.cos(Y)*oe,Ne=Math.sin(Y)*oe;for(let Ue=0;Ue<6;Ue++){let be=oe+.2+je()*.3,Re=Y+(je()-.5)*.3,_e=Math.cos(Re)*be,C=Math.sin(Re)*be;if(re(Ae,Ne,_e,C,.035*(1-Ue/8),Ue/7),Ue===2||Ue===4){let ce=Re+(je()>.5?.6:-.6),ne=be+.35;re(_e,C,Math.cos(ce)*ne,Math.sin(ce)*ne,.018,Ue/7+.08)}Ae=_e,Ne=C,oe=be}}let Fe=new e.BufferGeometry;Fe.setAttribute("position",new e.Float32BufferAttribute(Ke,3)),Fe.setAttribute("uv",new e.Float32BufferAttribute(Ve,2));let O=we("relic-ground-cracks",Fe,K,`varying vec2 vUv;void main(){float t=uImpactAge,edge=abs(vUv.x-.5)*2.;float reveal=smoothstep(vUv.y*.17,vUv.y*.17+.035,t);float fade=1.-smoothstep(.65,1.5,t);float center=1.-smoothstep(.55,1.,edge);vec3 col=mix(vec3(.32,.25,.17),vec3(.035,.025,.018),center);gl_FragColor=vec4(col,reveal*fade*uCancel*.86);${he}}`),ze=we("relic-impact-debris",Qe(240,48),"attribute vec4 aSeed;varying vec2 vUv;varying float vFade,vShade;void main(){vUv=uv*2.-1.;float age=max(0.,uImpactAge),delay=aSeed.w*.045,t=max(0.,age-delay),a=aSeed.x*6.283185;float lifetime=.65+aSeed.y*.75;float speed=2.+aSeed.z*3.3,vy=2.3+aSeed.y*2.3;vec3 p=vec3(cos(a)*(.15+speed*t),.06+vy*t-4.9*t*t,sin(a)*(.15+speed*t));vFade=step(delay,age)*step(0.,uImpactAge)*(1.-smoothstep(lifetime*.65,lifetime,t))*smoothstep(-.12,.04,p.y);p.y=max(.025,p.y);vShade=.4+aSeed.z*.5;vec4 mv=modelViewMatrix*vec4(p,1.);float rot=aSeed.z*6.283+t*(3.+aSeed.y*5.);vec2 q=mat2(cos(rot),-sin(rot),sin(rot),cos(rot))*position.xy;mv.xy+=q*vec2(.11+aSeed.w*.18,.07+aSeed.z*.14)*uSize;gl_Position=projectionMatrix*mv;}",`varying vec2 vUv;varying float vFade,vShade;void main(){float d=max(abs(vUv.x)*.80+abs(vUv.y)*.39,max(abs(vUv.y)*.86,abs(vUv.x+vUv.y*.38)*.77));float mask=1.-smoothstep(.65,.70,d);float top=step(vUv.x*.38-.12,vUv.y);float side=step(-.12,vUv.x+vUv.y*.25);float grain=.94+.06*sin(vUv.x*37.+vUv.y*51.);vec3 c=mix(vec3(.08,.065,.05),vec3(.48,.41,.31),.18+top*.44+side*.12+vShade*.13)*grain;gl_FragColor=vec4(c,mask*vFade*uCancel);${he}}`),Be=we("relic-impact-dust",Qe(32),"attribute vec4 aSeed;varying vec2 vUv;varying float vAge,vSeed,vFade;void main(){vUv=uv*2.-1.;float age=max(0.,uImpactAge),delay=.035+aSeed.z*.09,t=max(0.,age-delay),a=aSeed.x*6.283185;float radius=.35+(1.-exp(-t*3.2))*(2.4+aSeed.y*1.2);vec3 p=vec3(cos(a)*radius,.15+sin(min(t/1.5,1.)*3.14159)*(.25+aSeed.w*.32),sin(a)*radius);vAge=t;vSeed=aSeed.y*31.;vFade=smoothstep(delay,delay+.08,age)*(1.-smoothstep(.5,1.5,age))*step(0.,uImpactAge);float grow=.3+(1.-exp(-t*5.))*(.85+aSeed.w*.55);vec4 mv=modelViewMatrix*vec4(p,1.);mv.xy+=position.xy*vec2(grow,grow*.6)*uSize;gl_Position=projectionMatrix*mv;}",`varying vec2 vUv;varying float vAge,vSeed,vFade;float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}void main(){vec2 p=vUv;float turn=vAge*.7;vec2 q=mat2(cos(turn),-sin(turn),sin(turn),cos(turn))*p;float n=noise(q*3.+vec2(vSeed,-vAge*.9))*.65+noise(q*7.+vSeed+vAge*.5)*.35;float shape=1.-smoothstep(.32,.98,length(p)+(.5-n)*.35);float erosion=smoothstep(.15+vAge*.15,.6,n);float alpha=shape*erosion*vFade*uCancel*.43;vec3 col=mix(vec3(.17,.15,.12),vec3(.46,.40,.32),n*.65+(p.y+.5)*.15);gl_FragColor=vec4(col,alpha);${he}}`),R=we("relic-magic-smoke-ring",Qe(48),"attribute vec4 aSeed;varying vec2 vUv,vRingPos;varying float vSeed,vRoll;void main(){vUv=uv*2.-1.;float t=max(0.,uPulseAge),p=clamp(t/1.6,0.,1.);float a=aSeed.x*6.283185;float r=uRadius*.85;float radialRoll=sin(t*7.+aSeed.z*6.283)*.16*sin(p*3.14159);vec3 center=vec3(cos(a)*(r+radialRoll),sin(a*5.+t*5.)*.13+sin(t*6.+aSeed.y*6.283)*.12,sin(a)*(r+radialRoll));float width=min(r*.58,1.8+aSeed.z*.65)*(1.-p*.25);float height=(.45+aSeed.w*.55)*smoothstep(0.,.16,t)*(1.-p*.28);vec3 right=normalize(vec3(modelViewMatrix[0][0],modelViewMatrix[1][0],modelViewMatrix[2][0]));vec3 up=normalize(vec3(modelViewMatrix[0][1],modelViewMatrix[1][1],modelViewMatrix[2][1]));height*=sqrt(pow(uSmokeThickness*up.y,2.)+max(0.,1.-up.y*up.y));vec3 q=center+right*position.x*width+up*position.y*height;vRingPos=q.xz;vSeed=aSeed.y*27.;vRoll=aSeed.z*6.283+t*(1.2+aSeed.w);gl_Position=projectionMatrix*modelViewMatrix*vec4(q,1.);}",`varying vec2 vUv,vRingPos;varying float vSeed,vRoll;float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float noise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);}void main(){float t=max(0.,uPulseAge);vec2 p=vUv;float angle=vRoll+length(p)*1.2;vec2 q=mat2(cos(angle),-sin(angle),sin(angle),cos(angle))*p;float n=noise(q*2.7+vec2(vSeed,-t*1.4))*.6+noise(q*6.3+vec2(-t*.8,vSeed))*.28+noise(q*11.+vSeed)*.12;float envelope=pow(1.-smoothstep(.12,1.08,length(p)+(.5-n)*.22),1.5);float cloud=smoothstep(.22,.66,n);float curl=exp(-pow((n-.52)/.07,2.))*(.55+.45*uDetail);float radius=length(vRingPos),inner=max(.72,uRadius*.85-.88);float hole=smoothstep(inner,inner+.32,radius)*(1.-smoothstep(uMaxRadius-.3,uMaxRadius,radius));float fade=smoothstep(.04,.18,t)*(1.-smoothstep(.95,1.6,t))*step(0.,uPulseAge);float alpha=envelope*(cloud*.10+curl*.065)*hole*fade*uCancel;vec3 color=mix(uColor,vec3(1.,.98,.9),clamp(curl*.45+cloud*.25,0.,.65));gl_FragColor=vec4(color,alpha);${X}}`);R.position.y=1.5,R.geometry.instanceCount=48;let Le=R.geometry.getAttribute("aSeed");for(let L=0;L<48;L++)Le.setX(L,(L+.5+(Le.getX(L)-.5)*.4)/48);let Ge=we("relic-motes",Qe(96),"attribute vec4 aSeed;varying vec2 vUv;varying float vFade;void main(){vUv=uv*2.-1.;float a=aSeed.x*6.283185;vec3 p;float fade=0.;if(uEmitTime<1.35){float t=clamp(uTime/1.35,0.,1.);float r=(1.-t)*(.6+aSeed.y*1.6);p=vec3(cos(a)*r,.08+aSeed.z*.45*(1.-t),sin(a)*r);fade=sin(t*3.14159)*.55;}else{float birth=floor(uEmitTime*.6+aSeed.y)/.6-aSeed.y/.6;float age=max(0.,uTime-birth),life=1.35;float r=.2+aSeed.z*1.6;p=vec3(cos(a)*r,.15+age*(.45+aSeed.w),sin(a)*r);fade=sin(clamp(age/life,0.,1.)*3.14159)*.36;if(uPulseAge>=0.){float pt=uPulseAge,pr=uRadius*(.8+aSeed.z*.15);p=vec3(cos(a)*pr,.08+pt*(.3+aSeed.w*.6),sin(a)*pr);fade=smoothstep(0.,.12,pt)*(1.-smoothstep(.5,1.5,pt))*.65;}}vFade=fade*(1.-smoothstep(11.5,12.7,uTime));vec4 mv=modelViewMatrix*vec4(p,1.);mv.xy+=position.xy*vec2(.028+aSeed.w*.032,.06+aSeed.z*.06)*uSize;gl_Position=projectionMatrix*mv;}",`varying vec2 vUv;varying float vFade;void main(){float d=abs(vUv.x)+abs(vUv.y);float a=(1.-smoothstep(.15,1.,d))*vFade*uCancel;gl_FragColor=vec4(mix(uColor,vec3(1.),.6),a);${he}}`),ie=null,Pe={value:new e.Matrix4};function Ye(L){if(L){L.wrapper.removeFromParent();for(let Y of L.materials)Y.material.dispose();for(let Y of L.skeletons)Y.dispose();L.model.traverse(Y=>{Y.isInstancedMesh&&Y.dispose()})}}function $e(L,Y={}){if(T)throw new Error("Cannot replace a disposed effect.");if(L===null)return Ye(ie),ie=null,at(),null;if(!L?.isObject3D)throw new TypeError("setObject expects a loaded Three.js Object3D, such as gltf.scene.");let oe=Y.height??3,Ae=Y.rotation??[0,0,0];if(!Number.isFinite(oe)||oe<=0||!Array.isArray(Ae)||Ae.length!==3||!Ae.every(Number.isFinite))throw new TypeError("height must be positive; rotation must contain three radians.");let Ne=0,Ue=[];if(L.traverse(Re=>{if(Ue.push(Re),Re===v||Re===m)throw new TypeError("Cannot mount the effect inside itself.");if(Re.isSprite||Re.isPoints||Re.isLine||Re.isBatchedMesh)throw new TypeError("Use a mesh/group model; sprites, points, lines and batched meshes are not supported.");if(Re.isMesh){Ne++;for(let _e of[Re.material].flat())if(!_e||!(_e.isMeshBasicMaterial||_e.isMeshStandardMaterial||_e.isMeshLambertMaterial||_e.isMeshPhongMaterial||_e.isMeshToonMaterial||_e.isMeshMatcapMaterial)||_e.onBeforeCompile.toString().slice(_e.onBeforeCompile.toString().indexOf("{")+1,_e.onBeforeCompile.toString().lastIndexOf("}")).trim()!=="")throw new TypeError("Use standard Three.js mesh materials without custom shader hooks.")}}),!Ne)throw new TypeError("Model must contain at least one mesh.");let be={wrapper:new e.Group,model:L.clone(!0),materials:[],skeletons:new Set};try{let Re=[];be.model.traverse(ve=>Re.push(ve));let _e=new Map(Ue.map((ve,ee)=>[ve,Re[ee]]));for(let ve=0;ve<Ue.length;ve++)if(Ue[ve].isSkinnedMesh){let ee=Ue[ve],j=Re[ve];if(ee.skeleton.bones.some(le=>!_e.has(le)))throw new TypeError("Pass the full model including all skeleton bones.");j.skeleton=ee.skeleton.clone(),be.skeletons.add(j.skeleton),j.skeleton.bones=ee.skeleton.bones.map(le=>_e.get(le)),j.bindMatrix.copy(ee.bindMatrix),j.bindMatrixInverse.copy(ee.bindMatrixInverse)}let C=new Map;be.model.traverse(ve=>{if(!ve.isMesh)return;ve.castShadow=!1;let ee=j=>{if(C.has(j))return C.get(j);let le=j.clone();return C.set(j,le),be.materials.push({material:le,opacity:j.opacity,depthWrite:j.depthWrite}),le.transparent=!0,le.onBeforeCompile=pe=>{pe.uniforms.uRelicWorldToRoot=Pe,pe.vertexShader=`varying float vRelicGroundY;uniform mat4 uRelicWorldToRoot;
`+pe.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
              vec4 relicLocal=vec4(transformed,1.);
              #ifdef USE_INSTANCING
                relicLocal=instanceMatrix*relicLocal;
              #endif
              vRelicGroundY=(uRelicWorldToRoot*modelMatrix*relicLocal).y;`),pe.fragmentShader=`varying float vRelicGroundY;
`+pe.fragmentShader.replace("#include <clipping_planes_fragment>",`#include <clipping_planes_fragment>
if(vRelicGroundY<0.)discard;`)},le.customProgramCacheKey=()=>"sacred-relic-custom-model-ground-v1",le};ve.material=Array.isArray(ve.material)?ve.material.map(ee):ee(ve.material),ve.onBeforeRender=()=>{U.updateWorldMatrix(!0,!1),Pe.value.copy(U.matrixWorld).invert()}}),be.model.position.set(0,0,0),be.model.updateMatrix(),be.wrapper.name="sacred-relic-custom-model",be.wrapper.add(be.model),be.wrapper.rotation.set(...Ae),be.wrapper.updateMatrixWorld(!0);let ce=new e.Box3().setFromObject(be.wrapper,!0),ne=ce.getSize(new e.Vector3);if(ce.isEmpty()||!Number.isFinite(ne.y)||ne.y<1e-6)throw new TypeError("Model must have finite non-zero height.");let Te=oe/ne.y;be.wrapper.scale.setScalar(Te),be.wrapper.position.set(-(ce.min.x+ce.max.x)*.5*Te,-ce.min.y*Te,-(ce.min.z+ce.max.z)*.5*Te)}catch(Re){throw Ye(be),Re}return Ye(ie),ie=be,m.add(be.wrapper),at(),be.model}function Ze(){return T||h>=13-1e-9||D>=0&&h-D>=.45-1e-9?"finished":D>=0||h>=11.35-1e-9?"ending":h<1.35-1e-9?"starting":"active"}function at(){let L=D<0?h:Math.min(h,D),Y=D<0?1:1-c(0,.45,h-D),oe=L>=1.35-1e-9?Math.max(0,h-1.35):null,Ae=-1,Ne=null;for(let C=0;C<5;C++){let ce=3.35+C*2,ne=h-ce;L>=ce-1e-9&&ne>=-1e-9&&ne<1.6-1e-9&&(Ae=C,Ne=Math.max(0,ne))}let Ue=Ne===null?0:.12+(9*d.spread-.12)*(1-Math.pow(1-Ne/1.6,2));E.uTime.value=h,E.uEmitTime.value=L,E.uImpactAge.value=oe??-1,E.uPulseAge.value=Ne??-1,E.uRadius.value=Ue,E.uMaxRadius.value=9*d.spread,E.uCancel.value=Y,U.scale.setScalar(d.size),v.visible=Ze()!=="finished";let be=A((L-1)/.35,0,1),Re=A((L-1.35)/.08,0,1);m.position.y=7.5*(1-be*be)-.6*(1-Math.pow(1-Re,3)),z.value=Math.max(0,-m.position.y),m.visible=L>=1-1e-9&&h<12.2&&Y>0;let _e=c(1,1.04,L)*(1-c(11.35,12.2,h))*Y;E.uBodyFade.value=_e,te.opacity=_e,P.opacity=_e,te.depthWrite=_e>.98,P.depthWrite=_e>.98;for(let C of m.children)(C.name==="relic-triangle-border"||C.name==="relic-triangle-face")&&(C.visible=!ie);if(ie)for(let C of ie.materials)C.material.opacity=C.opacity*_e,C.material.depthWrite=C.depthWrite&&_e>.98;se.visible=h<12.2,ae.visible=L>=1&&h<1.48&&D<0,Q.visible=oe!==null&&oe<.65,De.visible=Ie.visible=R.visible=Ae>=0,O.visible=Be.visible=ze.visible=oe!==null&&oe<1.5,ze.geometry.instanceCount=Math.round(240*d.density),Be.geometry.instanceCount=Math.round(32*d.density),Ge.geometry.instanceCount=Math.round(96*d.density),Ge.visible=h<12.7,v.userData.sacredRelicState={time:h,impactAge:oe,pulseIndex:Ae,pulseAge:Ne,waveRadius:Ue,smokeRadius:Ue*.85,smokeHeight:1.5,smokeThickness:5,cancelFade:Y}}function Ce(L={}){if(T)return;let Y=d??{color:r.color,size:1,speed:1,detail:1,density:.5,spread:1};d={...Y};for(let oe of Object.keys(Y))Object.hasOwn(L,oe)&&(d[oe]=L[oe]);for(let oe of["size","speed","detail","density","spread"]){let Ae=oe==="density"?.125:oe==="spread"?.5:.25,Ne=oe==="density"?1:oe==="spread"?1.5:2;d[oe]=A(Number.isFinite(d[oe])?d[oe]:Y[oe],Ae,Ne)}/^#[0-9a-f]{6}$/i.test(d.color)||(d.color=Y.color),E.uColor.value.set(d.color),E.uSize.value=d.size,E.uDetail.value=d.detail,te.color.set(d.color).multiplyScalar(.82),at()}return Ce(u),{group:v,update(L){T||Ze()==="finished"||!Number.isFinite(L)||L<0||(h+=L*d.speed,at())},setOptions:Ce,setObject:$e,hit(){this.stop()},stop(){T||D>=0||Ze()==="finished"||(D=h,at())},reset(){T||(h=0,D=-1,at())},dispose(){if(!T){Ye(ie),ie=null,T=!0,v.visible=!1,v.removeFromParent();for(let L of S)L.dispose();for(let L of F)L.dispose();S.clear(),F.clear(),v.clear()}},get settings(){return{...d}},get elapsed(){return h},get phase(){return Ze()},get finished(){return Ze()==="finished"},get particleCount(){return R.geometry.instanceCount+ze.geometry.instanceCount+Be.geometry.instanceCount+Ge.geometry.instanceCount},get lifecycle(){return{start:1.35,end:1.65}}}}function ta(e){return 1.7*e}function aa(e,r,u={}){let v=new e.Group;v.name=r.id;let U={start:r.lifecycle?.start??1.2,end:r.lifecycle?.end??1.4},m,S=0,F=-1,h=!1,D=!1,T=0,d=0,A=!1,c=Math.random()*4294967296>>>0,E=(C,ce=0)=>{let ne=(c^r.seed^Math.imul(C+1,2654435761)^Math.imul(ce+1,2246822507))>>>0;return ne=Math.imul(ne^ne>>>16,2146121005),ne=Math.imul(ne^ne>>>15,2221713035),((ne^ne>>>16)>>>0)/4294967296},me=new e.Vector3(1,0,0),he=new e.Vector3(1,0,0),J=new e.Matrix4,X=new e.Matrix4,xe=new e.Vector3,K=new Set,we=new Set,ue={uTime:{value:0},uCharge:{value:0},uEnd:{value:-1},uImpact:{value:0},uFlight:{value:0},uSize:{value:1},uDetail:{value:1},uColor:{value:new e.Color(r.color)}},te=`uniform float uTime,uCharge,uEnd,uImpact,uFlight,uSize,uDetail;uniform vec3 uColor;
    float hash(float n){return fract(sin(n*127.1+311.7)*43758.5453);}
    float fade(){return uEnd<0.0?1.0:1.0-smoothstep(0.0,uImpact>.5?.10:1.0,uEnd);}
    float charged(){return smoothstep(0.0,.2,uCharge);}
    // Fivefold instantaneous discharge energy, draining within 90ms; no range change.
    float contactPunch(float age){return 1.0+4.0*(1.0-smoothstep(.012,.09,max(0.0,age)));}
    const float PI=3.14159265359;`,P=`
#include <tonemapping_fragment>
#include <colorspace_fragment>
`;function z(C,ce,ne={},Te=!0){let ve=new e.ShaderMaterial({uniforms:{...ue,...ne},vertexShader:te+C,fragmentShader:te+ce,transparent:!0,depthWrite:!1,depthTest:!0,side:e.DoubleSide,forceSinglePass:!0,blending:Te?e.AdditiveBlending:e.NormalBlending,toneMapped:!1});return we.add(ve),ve}function b(C,ce,ne,Te=2){K.add(ce);let ve=new e.Mesh(ce,ne);return ve.name=C,ve.renderOrder=Te,ve.frustumCulled=!1,v.add(ve),ve}function V(){let C=[],ce=[],ne=[],Te=[[-1.7,0],[-1.48,.045],[.4,.055],[1.18,.09],[1.7,0]];Te.forEach(([j,le])=>{for(let pe=0;pe<4;pe++){let fe=pe*Math.PI/2+Math.PI/4;C.push(j,Math.cos(fe)*le,Math.sin(fe)*le)}}),ne.push(...Array(C.length/3).fill(0));for(let j=0;j<Te.length-1;j++)for(let le=0;le<4;le++){let pe=j*4+le,fe=j*4+(le+1)%4;ce.push(pe,fe,pe+4,fe,fe+4,pe+4)}for(let j=0;j<4;j++){let le=j*Math.PI/2+Math.PI/4,pe=Math.cos(le),fe=Math.sin(le),Se=C.length/3,i=[[.18,.49],[.6,.46],[1.6,.055],[.89,.21],[.46,.24]];for(let k of[-1,1])for(let[B,H]of i){let g=(.035+.055*Math.min(1,H/.3))*k;C.push(B,pe*H-fe*g,fe*H+pe*g),ne.push(1)}for(let k=1;k<4;k++)ce.push(Se,Se+k+1,Se+k,Se+5,Se+5+k,Se+6+k);for(let k=0;k<5;k++){let B=(k+1)%5;ce.push(Se+k,Se+B,Se+k+5,Se+B,Se+B+5,Se+k+5)}}for(let j=0;j<4;j++){let le=j*Math.PI/2,pe=Math.cos(le),fe=Math.sin(le),Se=C.length/3;C.push(-1.62,pe*.06,fe*.06,-1.48,pe*.18,fe*.18,-.92,pe*.06,fe*.06,-1.45,pe*.06-fe*.035,fe*.06+pe*.035),ne.push(1,1,1,1),ce.push(Se,Se+1,Se+3,Se+1,Se+2,Se+3,Se+2,Se,Se+3,Se,Se+2,Se+1)}let ve=new e.BufferGeometry;ve.setAttribute("position",new e.Float32BufferAttribute(C,3)),ve.setAttribute("aBlade",new e.Float32BufferAttribute(ne,1)),ve.setIndex(ce);let ee=ve.toNonIndexed();return ve.dispose(),ee.computeVertexNormals(),ee}let W=`attribute float aBlade;varying float vBlade;varying vec3 vN,vV,vP;
    void main(){vec3 p=position*uSize;p.yz*=mix(.06,1.0,smoothstep(.05,.78,uCharge));
    vBlade=aBlade;vP=position;vec4 mv=modelViewMatrix*vec4(p,1);vN=normalize(normalMatrix*normal);vV=-mv.xyz;gl_Position=projectionMatrix*mv;}`,N=`varying float vBlade;varying vec3 vN,vV,vP;
    void main(){float rim=pow(1.0-abs(dot(normalize(vN),normalize(vV))),1.4);
    float reveal=smoothstep(-.2,.15,uCharge*3.8-(vP.x+1.7));float stripe=pow(.5+.5*sin(vP.x*24.0-uTime*15.0),14.0);
    float a=reveal*charged()*fade();
    // Contact erodes the arrow from tip to tail instead of fading a solid card.
    if(uImpact>.5){float age=max(0.0,uEnd)*${U.end.toFixed(4)};float cell=hash(floor(vP.x*23.0)+floor(atan(vP.z,vP.y)*5.0)*37.0);
      a*=1.0-smoothstep(.03,.10,age+(vP.x+1.7)*.010+cell*.015);}
    if(a<.003)discard;
    float head=smoothstep(.35,.62,vP.x),center=exp(-length(vP.yz)*26.0);
    float tip=smoothstep(1.08,1.7,vP.x),ridge=pow(rim,2.0);
    float tension=smoothstep(.86,1.0,uCharge)*.14;
    vec3 gold=uColor*(.48+.30*abs(normalize(vN).y));
    float hot=clamp((1.0-vBlade)*.90+center*.45+tip*.65+ridge*.22+stripe*.04+tension*tip,0.0,.95);
    vec3 col=mix(gold,vec3(1.0,.99,.88),hot);
    gl_FragColor=vec4(col,a*.94);${P}}`;b("projectile-core",V(),z(W,N,{},!1));let G=new e.BufferGeometry,Z=[],I=[],ae=[];for(let C=0;C<3;C++){let ce=C*Math.PI/3,ne=Math.cos(ce),Te=Math.sin(ce),ve=Z.length/3;Z.push(-2,-ne*.95,-Te*.95,1.9,-ne*.95,-Te*.95,1.9,ne*.95,Te*.95,-2,ne*.95,Te*.95),I.push(0,0,1,0,1,1,0,1),ae.push(ve,ve+1,ve+2,ve,ve+2,ve+3)}G.setAttribute("position",new e.Float32BufferAttribute(Z,3)),G.setAttribute("uv",new e.Float32BufferAttribute(I,2)),G.setIndex(ae),b("electric-arrow-halo",G,z("varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position*uSize,1);}",`varying vec2 vUv;void main(){float x=vUv.x,y=abs(vUv.y*2.0-1.0);float head=exp(-pow((x-.76)*7.0,2.0));float w=.08+head*.25;
    float core=exp(-pow(y/w,2.0)*3.0),halo=exp(-pow(y/(w+.25),2.0)*4.0);float taper=pow(max(0.0,sin(x*PI)),.6);
    float pulse=.94+.06*sin(uTime*13.0+x*8.0);float a=(core*.20+halo*.11)*taper*charged()*fade()*pulse*min(uDetail,1.5);
    if(a<.002)discard;gl_FragColor=vec4(uColor,a);${P}}`),3);function se(C,ce,ne,Te=0){let ve=[],ee=[],j=0;for(let fe=0;fe<C*2*(ce+1)+Te;fe++){let Se=fe>=C*2*(ce+1)?64:ne;ve.push({offset:j,segments:Se,points:new Float32Array((Se+1)*3)});for(let i=0;i<Se;i++){let k=j+i*2;ee.push(k,k+1,k+2,k+1,k+3,k+2)}j+=(Se+1)*2}let le=new e.BufferGeometry;for(let[fe,Se]of[["position",3],["aTangent",3],["aWidth",1],["aEvent",4],["uv",2]])le.setAttribute(fe,new e.BufferAttribute(new Float32Array(j*Se),Se).setUsage(e.DynamicDrawUsage));le.setIndex(ee);let pe=new Float64Array(C*2);return pe.fill(NaN),{geometry:le,paths:ve,channels:C,forks:ce,cache:pe,mode:-1,seed:-1,dirty:!1}}let Q=`attribute vec3 aTangent;attribute float aWidth;attribute vec4 aEvent;
    uniform float uClock,uCutoff,uAttack;varying float vF,vAcross,vEnergy,vRing,vAge;
    void main(){vF=uv.x;vAcross=uv.y;vRing=step(1.5,aEvent.w);vec3 p=position;
      float age=uClock-aEvent.x,life=max(.001,aEvent.y);vAge=age;
      float growth=smoothstep(0.0,uAttack,age);
      float live=smoothstep(0.0,.005,age)*pow(max(0.0,1.0-max(0.0,age)/life),.48);
      float ember=.10*exp(-max(0.0,age-life)*70.0)*step(life,age)*step(age,life+.04);
      vEnergy=(live+ember)*aEvent.z*smoothstep(vF-.07,vF+.015,growth);
      if(uCutoff>=0.0&&aEvent.x>uCutoff)vEnergy=0.0;
      if(vRing>.5){float t=max(0.0,age);p*=1.0-exp(-t*11.0);vEnergy=smoothstep(0.0,.025,age)*(1.0-smoothstep(.22,1.15,age))*aEvent.z;}
      vec4 mv=modelViewMatrix*vec4(p*uSize,1);vec2 tangent=(modelViewMatrix*vec4(aTangent,0)).xy;
      vec2 n=normalize(vec2(-tangent.y,tangent.x)+vec2(.00001,0));mv.xy+=n*uv.y*aWidth*uSize;
      gl_Position=projectionMatrix*mv;}`;function De(C,ce){return z(Q,`uniform float uClock;varying float vF,vAcross,vEnergy,vRing,vAge;
      void main(){float core=exp(-abs(vAcross)*mix(7.0,20.0,vRing)),halo=pow(max(0.0,1.0-abs(vAcross)),3.0);
      float energy=vEnergy*${ce==="impact"?"mix(contactPunch(uClock),1.0,vRing)":ce==="trail"?"smoothstep(.55,1.0,uCharge)*fade()*uFlight":"charged()*fade()"};
      float band=1.0;
      if(vRing>.5){float sector=floor(vF*23.0),edge=fract(vF*23.0);
        float breakTime=.19+hash(sector+7.0)*.48;
        band=(.46+.20*sin(vF*PI*18.0-uTime*5.0))*(1.0-smoothstep(breakTime,breakTime+.20,vAge));
        band*=mix(1.0,smoothstep(.02,.12,edge)*(1.0-smoothstep(.82,.98,edge)),smoothstep(.12,.42,vAge));}
    float a=(core*.95+halo*.32)*energy*band*min(1.35,.65+uDetail*.35);
      if(a<.002)discard;vec3 color=mix(uColor,vec3(1.0,.99,.87),core*(vRing>.5?.20:.82));
      gl_FragColor=vec4(color,a);${P}}`,{uClock:C,uAttack:{value:ce==="impact"?.012:.024},uCutoff:ce==="impact"?{value:-1}:je})}let Ie={value:0},qe={value:0},je={value:-1},Qe=se(4,3,32),Ke=se(3,0,16),Ve=se(8,3,32,2);b("electric-arrow-arcs",Qe.geometry,De(Ie,"arrow"),4);let re=new Float64Array(3),Fe=new Float64Array(3);function O(C,ce,ne,Te,ve,ee=0){let j=C.points,le=C.segments;for(let pe=0;pe<3;pe++)j[pe]=ce[pe],j[le*3+pe]=ne[pe];for(let pe=le;pe>1;pe/=2){let fe=pe/2,Se=ve*Math.pow(pe/le,.72);for(let i=fe;i<le;i+=pe)for(let k=0;k<3;k++)j[i*3+k]=(j[(i-fe)*3+k]+j[(i+fe)*3+k])*.5+(E(Te,i*3+k)-.5)*2*Se*(k===0?.55:1)}for(let pe=0;pe<=le;pe++){let fe=pe*3;if(ee){let Se=Math.hypot(j[fe],j[fe+1],j[fe+2]);if(Se>ee)for(let i=0;i<3;i++)j[fe+i]*=ee/Se}else{j[fe]=e.MathUtils.clamp(j[fe],-4.2,1.72);let Se=Math.hypot(j[fe+1],j[fe+2]);Se>1.35&&(j[fe+1]*=1.35/Se,j[fe+2]*=1.35/Se)}}}function ze(C,ce,ne,Te,ve,ee,j=0){let le=C.paths[ce],pe=le.points,fe=le.segments,Se=C.geometry.attributes;for(let i=0;i<=fe;i++){let k=Math.max(0,i-1)*3,B=Math.min(fe,i+1)*3,H=pe[B]-pe[k],g=pe[B+1]-pe[k+1],$=pe[B+2]-pe[k+2],ye=1/(Math.hypot(H,g,$)||1);for(let f=0;f<2;f++){let p=le.offset+i*2+f;Se.position.setXYZ(p,pe[i*3],pe[i*3+1],pe[i*3+2]),Se.aTangent.setXYZ(p,H*ye,g*ye,$*ye),Se.aWidth.setX(p,ee*(j===2?1:1-i/fe*.82)),Se.uv.setXY(p,i/fe,f?1:-1),Se.aEvent.setXYZW(p,ne,Te,ve,j)}}C.dirty=!0}function Be(C,ce,ne,Te,ve,ee){let j=C===Ve,le=C===Ke,pe=j?1e4:le?2e4:0,fe=pe+ce*701+ne*47,Se=ne>0&&ne%2===1&&E(fe,99)<.5?ne-1:ne,i=pe+ce*701+Se*47,k=(ce*2+Te)*(C.forks+1),B=.09+E(fe,1)*.05,H=j?E(432,2)*Math.PI*2+[0,.85,2.7,4.15][ce%4]+(E(i,2)-.5)*.68:E(i,2)*Math.PI*2,g=Math.min(1,Math.max(0,ve)/U.start),$=1.05+E(fe,5)*.4,ye=.235,f=.4;if(j){let M=ce>=4,t=M?(E(i,3)-.5)*.18:.15+E(i,3)*.68,o=Math.sqrt(1-t*t),x=M?1.6+E(i,4)*1.25:2.45+E(i,4)*.8;re.fill(0),Fe[0]=t*x,Fe[1]=Math.cos(H)*o*x,Fe[2]=Math.sin(H)*o*x,f=M?.28:.52,ye=M?.11:.25,$*=M?Math.max(0,1-Math.max(0,ve-.22)/.55)*.42:ve<.45?1.12:0}else if(le)re[0]=-1.2,re[1]=Math.cos(H)*.06,re[2]=Math.sin(H)*.06,Fe[0]=-2-E(i,4)*2.1,Fe[1]=Math.cos(H+.6)*.36,Fe[2]=Math.sin(H+.6)*.36,f=.16,ye=.095,$*=.58;else{let M=1-.72*e.MathUtils.smoothstep(g,.875,1),t=(.38+E(i,3)*.65)*M;re[0]=g<.3?-1.7:-1.6+E(i,6)*.9,re[1]=Math.cos(H)*(g<.3?.88:t),re[2]=Math.sin(H)*(g<.3?.88:t),Fe[0]=g<.3?-.55+g*3:.9+E(i,7)*.72,Fe[1]=Math.cos(H+E(i,8)*2)*.1,Fe[2]=Math.sin(H+E(i,8)*2)*.1,f=(.36+E(i,10)*.38)*M,$*=g<.25?ce<2?.65:0:g<.5?ce<3?.85:0:1,ee===1&&(re[0]-=.85,re[1]*=1.25,re[2]*=1.25,f=.34+E(i,10)*.2)}(ne<0||ve<0)&&($=0);let p=C.paths[k];O(p,re,Fe,i,f,j?3.25:0),ze(C,k,ve,B,$,ye);for(let M=1;M<=C.forks;M++){let t=i+M*151,o=5+Math.floor(E(t,12)*19),x=o*3;for(let y=0;y<3;y++)re[y]=p.points[x+y];let a=E(t,13)*Math.PI*2,s=(j?.6:.3)+E(t,14)*(j?.8:.66);Fe[0]=re[0]+(j?(E(t,15)-.25)*s:ee===1?-.3-s*.6:.16+E(t,15)*.45),Fe[1]=re[1]+Math.cos(a)*s,Fe[2]=re[2]+Math.sin(a)*s,!j&&g>.86&&ee===0&&(Fe[1]*=.65,Fe[2]*=.65),O(C.paths[k+M],re,Fe,t,.14+s*.16,j?3.25:0);let n=E(fe,30+M)<.18?0:$*(.38+E(t,31)*.3);ze(C,k+M,ve+o/p.segments*(j?.012:.024),B*.65,n,ye*.5,1)}}function R(C,ce,ne=0){let Te=C===Ve?.15:C===Ke?.16:.145;(C.seed!==c||C.mode!==ne)&&(C.cache.fill(NaN),C.seed=c,C.mode=ne);for(let ve=0;ve<C.channels;ve++){let ee=C===Ve?ve<4?ve*.002:.035+(ve-4)*.022:ve*Te/C.channels,j=Math.floor((ce-ee+1e-9)/Te);for(let le=0;le<2;le++){let pe=j-le,fe=ve*2+le;if(C.cache[fe]===pe)continue;C.cache[fe]=pe;let Se=pe*Te+ee+(C===Ve&&pe===0&&ve<4?0:E(ve+pe*47,C===Ve?700:300)*.012);Be(C,ve,pe,le,Se,ne)}}if(C.dirty){for(let ve of Object.values(C.geometry.attributes))ve.needsUpdate=!0;C.dirty=!1}}let Le=b("electric-arrow-sigil",new e.PlaneGeometry(2.6,2.6),z("varying vec2 vUv;void main(){vUv=uv*2.0-1.0;gl_Position=projectionMatrix*modelViewMatrix*vec4(position*uSize,1);}",`varying vec2 vUv;float line(float d,float w){return 1.0-smoothstep(w,w+max(fwidth(d),.001),abs(d));}
    void main(){float r=length(vUv),a=atan(vUv.y,vUv.x)+uTime*.23;float rings=line(r-.89,.004)+line(r-.82,.002)+line(r-.57,.003);
    float sector=fract(a/(2.0*PI)*20.0),x=(sector-.5)*2.0,y=(r-.7)/.08;
    float rune=max(line(x,.085)*step(abs(y),.8),line(y-x*.65,.10)*step(abs(x),.65))*step(abs(y),1.0);
    float ticks=line(sin(a*32.0),.12)*step(.91,r)*step(r,.95);
    float t=max(0.0,uTime-${U.start.toFixed(4)});float alive=charged()*(1.0-smoothstep(0.0,.42,t))*fade();
    float spokes=line(sin(a*6.0),.03)*step(.3,r)*step(r,.52);float bloom=exp(-pow((r-.87)*25.0,2.0))*.21+exp(-r*r*5.0)*.10;
    float focus=mix(1.0,.43,smoothstep(.25,.9,uCharge));
    float alpha=(rings*.9+rune*.8+ticks*.7+spokes*.4+bloom)*alive*focus; if(r>1.0||alpha<.003)discard;gl_FragColor=vec4(uColor,alpha*min(uDetail,1.4));${P}}`),1);Le.rotation.y=Math.PI/2,b("projectile-trails",Ke.geometry,De(Ie,"trail"),3);for(let C=0;C<2;C++){let ce=Ve.paths.length-2+C,ne=Ve.paths[ce],Te=3.25-C*.45;for(let ve=0;ve<=ne.segments;ve++){let ee=ve/ne.segments*Math.PI*2,j=ve*3;ne.points[j]=C?Math.sin(ee)*Te*.58:0,ne.points[j+1]=Math.cos(ee)*Te,ne.points[j+2]=Math.sin(ee)*Te*(C?.82:1)}ze(Ve,ce,.08+C*.1,1.1,.44,.13,2)}let Ge=b("lifecycle-impact",Ve.geometry,De(qe,"impact"),4),ie=b("lifecycle-contact-glow",new e.PlaneGeometry(2,2),z("varying vec2 vUv;void main(){vUv=uv*2.0-1.0;vec4 center=modelViewMatrix*vec4(0,0,0,1);center.xy+=position.xy*uSize*(.65+(1.0-exp(-max(uEnd,0.0)*14.0))*1.9);gl_Position=projectionMatrix*center;}",`varying vec2 vUv;void main(){float t=uEnd*${U.end.toFixed(4)},r=length(vUv),a=atan(vUv.y,vUv.x);
    float hot=exp(-r*r*55.0)*exp(-t*27.0);
    float horizontal=exp(-abs(vUv.y)*90.0)*exp(-abs(vUv.x)*5.0);
    float vertical=exp(-abs(vUv.x)*120.0)*exp(-abs(vUv.y)*9.0);
    float rays=(horizontal+vertical*.45)*exp(-t*24.0);
    float cloud=exp(-r*r*12.0)*exp(-t*7.0);
    // The brief contact peak yields to the lightning web and two shock rings.
    float alpha=((hot*1.15+rays*.85)*contactPunch(t)+cloud*.24)*(1.0-smoothstep(.72,1.0,r));
    if(alpha<.003)discard;gl_FragColor=vec4(mix(uColor,vec3(1.0,.99,.86),clamp(hot*1.3+rays,0.0,.95)),alpha);${P}}`),5),Pe=new e.PlaneGeometry(1,1),Ye=new e.InstancedBufferGeometry;Ye.setIndex(Pe.index.clone());for(let C of Object.keys(Pe.attributes))Ye.setAttribute(C,Pe.attributes[C].clone());Pe.dispose();let $e=new Float32Array(r.maxParticles*4),Ze=r.seed,at=()=>(Ze=Ze*1664525+1013904223>>>0,Ze/4294967296);for(let C=0;C<$e.length;C++)$e[C]=at();Ye.setAttribute("aSeed",new e.InstancedBufferAttribute($e,4));let Ce=b("electric-arrow-particles",Ye,z(`attribute vec4 aSeed;uniform vec3 uContact;varying vec2 vUv;varying float vFade;
    void main(){vUv=uv*2.0-1.0;float a=aSeed.x*PI*2.0,z=aSeed.y*2.0-1.0;vec3 dir=vec3(z,sqrt(1.0-z*z)*cos(a),sqrt(1.0-z*z)*sin(a));vec3 p;
    if(uImpact>.5){float age=max(0.0,uEnd)*${U.end.toFixed(4)};float t=max(0.0,age-aSeed.w*.14);p=uContact+dir*(.1+(1.0-exp(-t*3.0))*(2.2+aSeed.z*.8))*uSize;p.y-=t*t*.16*uSize;vFade=smoothstep(0.0,.04,t)*(1.0-smoothstep(.30+aSeed.z*.3,1.35,t));}
    else{float f=fract(aSeed.z+uTime*.5);p=vec3(-2.2+f*3.6,dir.y,dir.z)*(1.0-f*.65)*uSize;vFade=sin(f*PI)*charged()*fade()*.6;}
    vec4 mv=modelViewMatrix*vec4(p,1);mv.xy+=position.xy*(.017+aSeed.w*.027)*uSize;gl_Position=projectionMatrix*mv;}`,`varying vec2 vUv;varying float vFade;void main(){float d=abs(vUv.x)+abs(vUv.y);float a=(1.0-smoothstep(.4,1.0,d))*vFade;if(a<.003)discard;gl_FragColor=vec4(mix(uColor,vec3(1),.35),a);${P}}`,{uContact:{value:new e.Vector3}}),4);function L(){return D||F>=0&&S-F>=U.end-1e-9?"finished":F>=0?"ending":S>=U.start-1e-9?"active":"starting"}function Y(){ue.uTime.value=S,ue.uCharge.value=Math.min(1,(F<0?S:F)/U.start),ue.uEnd.value=F<0?-1:(S-F)/U.end,ue.uImpact.value=h?1:0,ue.uFlight.value=T>0?1:0,Ie.value=S,qe.value=Math.max(0,S-F),je.value=F;let C=F<0?S:F;R(Qe,C,T>0?1:0),R(Ke,C),h&&R(Ve,Math.min(.7,S-F)),v.visible=L()!=="finished",Ge.visible=h&&L()==="ending",ie.visible=Ge.visible&&ue.uEnd.value<.65,Le.visible=S<U.start+.42&&L()!=="finished",A?(v.updateWorldMatrix(!0,!1),X.copy(v.matrixWorld).invert(),Le.matrix.multiplyMatrices(X,J),Le.matrix.decompose(Le.position,Le.quaternion,Le.scale)):(Le.position.set(-1.7*m.size,0,0),Le.rotation.set(0,Math.PI/2,0),Le.scale.set(1,1,1))}function oe(C={}){if(D)return;let ce=m??{color:r.color,size:1,speed:1,detail:1,density:r.defaultDensity??.5};m={...ce,...C},delete m.quantity,delete m.spread,delete m.panelCount;for(let ne of["size","speed","detail","density"]){let Te=ne==="density"?.125:.25,ve=ne==="density"?1:2;m[ne]=e.MathUtils.clamp(Number.isFinite(m[ne])?m[ne]:ce[ne],Te,ve)}/^#[0-9a-f]{6}$/i.test(m.color)||(m.color=r.color),ue.uColor.value.set(m.color),ue.uSize.value=m.size,ue.uDetail.value=m.detail,d=Math.round(r.maxParticles*m.density),Ye.instanceCount=d,Y()}function Ae(){A||(v.updateWorldMatrix(!0,!0),J.copy(Le.matrixWorld),A=!0)}function Ne(C){D||L()==="finished"||!Number.isFinite(C)||C<0||(F<0&&(T>0||S+C*m.speed>=U.start)&&Ae(),S+=C*m.speed,F<0&&T>0&&v.position.addScaledVector(me,C*T),Y())}function Ue(){D||F>=0||(Ae(),F=S,Y())}function be(C,ce){if(!(D||F>=0||C&&![C.x,C.y,C.z].every(Number.isFinite))){if(Ae(),Ge.position.set(ta(m.size),0,0),C){xe.copy(C),v.parent&&(v.parent.updateWorldMatrix(!0,!1),v.parent.worldToLocal(xe));let ne=Ge.position.clone().multiply(v.scale).applyQuaternion(v.quaternion);v.position.copy(xe).sub(ne)}ie.position.copy(Ge.position),Ce.material.uniforms.uContact.value.copy(Ge.position),v.updateWorldMatrix(!0,!1),X.copy(v.matrixWorld).invert(),xe.copy(ce??he.clone().transformDirection(v.matrixWorld).negate()),(!Number.isFinite(xe.lengthSq())||xe.lengthSq()<1e-10)&&xe.copy(he).transformDirection(v.matrixWorld).negate(),xe.transformDirection(X),Ge.quaternion.setFromUnitVectors(he,xe),h=!0,Ue()}}function Re(C={}){if(!D){if(C.variationSeed!==void 0&&(!Number.isInteger(C.variationSeed)||C.variationSeed<0||C.variationSeed>4294967295))throw new RangeError("variationSeed must be an unsigned 32-bit integer");c=C.variationSeed??c+2654435769>>>0,S=0,F=-1,h=!1,A=!1,Ge.position.set(0,0,0),ie.position.set(0,0,0),Ge.quaternion.identity(),Y()}}function _e(){if(!D){D=!0,v.visible=!1,v.removeFromParent();for(let C of K)C.dispose();for(let C of we)C.dispose();K.clear(),we.clear(),v.clear()}}return oe(u),{group:v,update:Ne,setOptions:oe,hit:be,stop:Ue,reset:Re,dispose:_e,setEndpoints(){},setDirection(C,ce=4){D||F>=0||!C||!Number.isFinite(C.lengthSq())||C.lengthSq()===0||(me.copy(C).normalize(),T=Number.isFinite(ce)?Math.max(0,ce):0,v.quaternion.setFromUnitVectors(he,me))},get variationSeed(){return c},get settings(){return{...m}},get elapsed(){return S},get phase(){return L()},get finished(){return L()==="finished"},get particleCount(){return d},get lifecycle(){return{...U}}}}function zt(e,r,u={}){let v=r.id==="spatial-smear",U=new e.Group;U.name=r.id;let m=64,S=.18,F=new Float32Array(384),h=new Float32Array(256),D=new Float32Array(128),T=[],d=Array.from({length:m},()=>new e.Vector3),A=Array.from({length:m},()=>new e.Vector3),c=new Float64Array(m);for(let O=0;O<m;O++)if(h.set([O/63,0,O/63,1],O*4),O<63){let ze=O*2;T.push(ze,ze+1,ze+2,ze+1,ze+3,ze+2)}let E=new e.Matrix4,me=new e.Vector3,he=new e.Vector3,J=new e.Vector3,X=new e.Vector3(0,1,0),xe=new e.Vector3,K=new e.Vector3,we=null,ue=0,te=0,P=-1,z=!1,b,V={uColor:{value:new e.Color},uDetail:{value:1},uDensity:{value:.5}},W="attribute float aAge;varying vec2 vUv;varying float vAge;void main(){vUv=uv;vAge=aAge;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",N=`uniform vec3 uColor;uniform float uDetail,uDensity;varying vec2 vUv;varying float vAge;
    void main(){float age=clamp(vAge,0.0,1.0),y=vUv.y;float fade=pow(1.0-age,1.35);float alpha;vec3 color=uColor;
    #if SMEAR_LAYER == 0
      float lines=0.0;for(int i=0;i<8;i++){float f=float(i);float center=.12+f*.105;float aa=max(fwidth(y),.002);lines+=(1.0-smoothstep(.005,.005+aa,abs(y-center)))*step(f+.5,uDensity*8.0);}
      // Make the fresh leading face readable across the blade, not just at its tip.
      // Retain the actual weapon endpoints and the existing width control.
      float head=1.0-smoothstep(0.0,.28,age);
      float body=mix(.12+.35*y,.42+.12*y,head);
      alpha=(body+lines*.13*uDetail)*smoothstep(0.0,.08,y)*fade;
    #elif SMEAR_LAYER == 1
      alpha=exp(-pow((1.0-y)*7.5,2.0))*.48*uDetail*fade;
    #else
      float aa=max(fwidth(y),.002);alpha=(1.0-smoothstep(.01,.022+aa,1.0-y))*.95*fade;color=mix(uColor,vec3(.86,1.,1.),.8);
    #endif
    if(alpha<.002)discard;gl_FragColor=vec4(color,alpha);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
    }`,G=W.replace("void main(){","varying vec4 vScreen;void main(){").replace("gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);","vScreen=projectionMatrix*modelViewMatrix*vec4(position,1.0);gl_Position=vScreen;"),Z=`uniform float uDetail;varying vec2 vUv;varying float vAge;varying vec4 vScreen;
    uniform sampler2D transmissionSamplerMap;uniform vec2 transmissionSamplerSize;
    void main(){
      // Zero-thickness sheets must not sample the transmission capture while writing it.
      #ifdef FLIP_SIDED
        // uDetail is clamped to a positive value. Keep the original no-write
        // discard at runtime, but retain an output for ANGLE's validation.
        if(uDetail>=0.0)discard;
        gl_FragColor=vec4(0.0);
      #else
      float age=clamp(vAge,0.0,1.0),y=vUv.y;
      float coverage=pow(1.0-age,1.35)*smoothstep(0.0,.08,y)*(1.0-smoothstep(.96,1.0,y));
      if(coverage<.002||vScreen.w<=0.0)discard;
      vec2 screen=vScreen.xy/vScreen.w*.5+.5;
      // Screen derivatives follow the real ribbon, including arbitrary weapon rotations.
      vec2 dx=dFdx(vUv),dy=dFdy(vUv),pixel=vec2(dFdx(screen.x),dFdy(screen.y));
      float det=dx.x*dy.y-dx.y*dy.x;
      if(abs(det)<1e-10)discard;
      vec2 across=vec2(-dy.x,dx.x)/det*pixel,flow=vec2(dy.y,-dx.y)/det*pixel;
      flow=flow/max(length(flow),1e-6)*min(length(across)*.28,.09);
      float band=sin(y*66.0+sin(age*13.0)*1.25-age*19.0);
      float fine=sin(y*157.0+age*33.0)*.12;
      vec2 delta=(flow*(.35+.65*band+fine)+across*(band*.065+fine*.04))*uDetail*coverage;
      vec2 inset=.5/max(transmissionSamplerSize,vec2(1.0));
      float edge=max(0.0,min(min(screen.x-inset.x,1.0-inset.x-screen.x),min(screen.y-inset.y,1.0-inset.y-screen.y)));
      delta*=smoothstep(0.0,max(.04,length(delta)*1.35),edge);
      gl_FragColor=vec4(texture2D(transmissionSamplerMap,clamp(screen+delta,inset,1.0-inset)).rgb,coverage);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      #endif
    }`,I=N.replace("*.48*uDetail*fade","*.16*uDetail*fade").replace("if(alpha<.002)discard;",`
    #if SMEAR_LAYER == 1
      float lines=0.0;for(int i=0;i<8;i++){float f=float(i),center=.12+f*.105,aa=max(fwidth(y),.002);lines+=(1.0-smoothstep(.004,.004+aa,abs(y-center)))*step(f+.5,uDensity*8.0);}
      alpha+=lines*.055*uDetail*fade;
    #endif
    if(alpha<.002)discard;`),ae=[],se=[];for(let O=0;O<3;O++){let ze=new e.BufferGeometry;ze.setAttribute("position",new e.BufferAttribute(F,3).setUsage(e.DynamicDrawUsage)),ze.setAttribute("uv",new e.BufferAttribute(h,2)),ze.setAttribute("aAge",new e.BufferAttribute(D,1).setUsage(e.DynamicDrawUsage)),ze.setIndex(T),ze.setDrawRange(0,0),ae.push(ze);let Be;v&&O===0?(Be=new e.MeshPhysicalMaterial({transmission:1,roughness:0,metalness:0,side:e.DoubleSide,transparent:!0,depthTest:!0,depthWrite:!1}),Be.forceSinglePass=!0,Be.uniforms=V,Be.vertexShader=G,Be.fragmentShader=Z,Be.onBeforeCompile=Le=>{Object.assign(Le.uniforms,V),Le.vertexShader=Be.vertexShader,Le.fragmentShader=Be.fragmentShader,Be.userData.transmissionUniforms=Le.uniforms},Be.customProgramCacheKey=()=>Be.vertexShader+`
`+Be.fragmentShader):Be=new e.ShaderMaterial({vertexShader:W,fragmentShader:v?I:N,uniforms:V,defines:{SMEAR_LAYER:O},side:e.DoubleSide,transparent:!0,depthTest:!0,depthWrite:!1,blending:O===0?e.NormalBlending:e.AdditiveBlending}),se.push(Be);let R=new e.Mesh(ze,Be);R.name=r.id+"-"+["blade","halo","edge"][O],R.frustumCulled=!1,R.renderOrder=O+1,U.add(R)}function Q(O={}){if(!z){b={color:r.color,size:1,speed:1,detail:1,density:.5,...b,...O},delete b.quantity,delete b.spread,delete b.panelCount;for(let ze of["size","speed","detail","density"])b[ze]=e.MathUtils.clamp(Number(b[ze])||(ze==="density"?.125:.25),ze==="density"?.125:.25,ze==="density"||ze==="size"?1:2);/^#[0-9a-f]{6}$/i.test(b.color)||(b.color=r.color),V.uColor.value.set(b.color),V.uDetail.value=b.detail,V.uDensity.value=b.density,De()}}function De(){U.updateWorldMatrix(!0,!1),E.copy(U.matrixWorld).invert();for(let O=0;O<ue;O++)K.copy(A[O]),xe.copy(A[O]).lerp(d[O],b.size),xe.applyMatrix4(E),K.applyMatrix4(E),xe.toArray(F,O*6),K.toArray(F,O*6+3),D[O*2]=D[O*2+1]=Math.min(1,(te-c[O])/S);for(let O of ae)O.attributes.position.needsUpdate=!0,O.attributes.aAge.needsUpdate=!0,O.setDrawRange(0,Math.max(0,ue-1)*6)}function Ie(){for(let O=1;O<ue;O++)d[O-1].copy(d[O]),A[O-1].copy(A[O]),c[O-1]=c[O];ue--}function qe(O){if(!(z||!Number.isFinite(O)||O<0||Fe.finished)){for(te+=O*b.speed;ue&&te-c[0]>S;)Ie();if(we&&P<0){we.updateWorldMatrix(!0,!1),me.copy(J).applyMatrix4(we.matrixWorld),he.copy(X).applyMatrix4(we.matrixWorld);let ze=me.distanceTo(he);Number.isFinite(ze)&&ze>1e-6?((O>.25||ue&&Math.max(me.distanceTo(d[ue-1]),he.distanceTo(A[ue-1]))>ze*3)&&(ue=0),(!ue||Math.max(me.distanceToSquared(d[ue-1]),he.distanceToSquared(A[ue-1]))>ze*ze*1e-10)&&(ue===m&&Ie(),d[ue].copy(me),A[ue].copy(he),c[ue]=te,ue++)):ue=0}De(),U.visible=!Fe.finished}}function je(){z||(ue=0,te=0,P=-1,U.visible=!0,De())}function Qe(){!z&&P<0&&(P=te)}function Ke(O,{base:ze=[0,0,0],tip:Be=[0,1,0]}={}){if(z)return Fe;if(!O?.isObject3D)throw new TypeError("attachWeapon requires a THREE.Object3D");let R=(Le,Ge)=>{if(Le?.isVector3)Ge.copy(Le);else if(Array.isArray(Le)&&Le.length===3)Ge.fromArray(Le);else throw new TypeError("Blade points must be Vector3 or [x,y,z]");if(![Ge.x,Ge.y,Ge.z].every(Number.isFinite))throw new TypeError("Blade points must be finite")};if(R(ze,xe),R(Be,K),xe.distanceToSquared(K)<1e-12)throw new RangeError("Blade base and tip must differ");return J.copy(xe),X.copy(K),we=O,je(),Fe}function Ve(){we=null,Qe()}function re(){if(!z){z=!0,we=null,ue=0,U.visible=!1,U.removeFromParent();for(let O of ae)O.dispose();for(let O of se)O.dispose();U.clear()}}let Fe={group:U,update:qe,setOptions:Q,reset:je,stop:Qe,dispose:re,attachWeapon:Ke,detachWeapon:Ve,hit(){},setDirection(){},setEndpoints(){},get settings(){return{...b}},get elapsed(){return te},get particleCount(){return 0},get lifecycle(){return{start:.001,end:S}},get phase(){return Fe.finished?"finished":P>=0?"ending":te<.001?"starting":"active"},get finished(){return z||P>=0&&te-P>=.179999999}};return Q(u),Fe}let oa=Object.freeze({"sacred-relic-descent":ea,"electric-magic-arrow-strike":aa,"weapon-smear":zt,"spatial-smear":zt});function ia(e,r={}){let u=oa[e.id];return u?u(l,e,r):Zt(e,r)}return et.createEffect=ia,et})({},ga),lt=xa.createEffect;var ya={id:"steam-jet",lifecycle:{start:.5,end:1.2},name:"\u6C96\u5929\u6C7D\u67F1",english:"Rising Steam Jet",category:"smoke",color:"#d1dfe8",description:"\u4E00\u80A1\u7D30\u9577\u84B8\u6C7D\u5FEB\u901F\u5F80\u4E0A\u885D\uFF0C\u5230\u9802\u7AEF\u5F8C\u6563\u6210\u8584\u9727\u3002",tags:"\u84B8\u6C23 \u5DE5\u696D \u5674\u5C04 \u84B8\u6C7D\u5674\u767C Steam jet",maxParticles:96,kind:5,variant:2,duration:5,burst:!1,seed:211301,schools:["water"]},wa={speed:1,detail:1,color:"#d1dfe8",size:1,density:.5};function ut(et={}){return lt(ya,{...wa,...et})}var ba={id:"smoke-puff",lifecycle:{start:.35000000000000003,end:1.575},name:"\u9A5F\u6563\u7159\u5718",english:"Dispersing Smoke Puff",category:"smoke",color:"#b1afc8",description:"\u4E00\u5718\u7159\u5FEB\u901F\u81A8\u8139\u518D\u6563\u53BB\uFF0C\u9069\u5408\u51FA\u73FE\u3001\u6D88\u5931\u6216\u843D\u5730\u6642\u4F7F\u7528\u3002",tags:"\u7159 \u6D88\u5931 \u5FCD\u8005 \u843D\u5730 \u6D88\u6563\u7159\u5718 Smoke puff",maxParticles:96,kind:5,variant:3,duration:3.5,burst:!0,seed:220488},Sa={speed:1,detail:1,color:"#b1afc8",size:1,density:.5};function pt(et={}){return lt(ba,{...Sa,...et})}var Aa={id:"healing-field",lifecycle:{start:.7,end:1},name:"\u7642\u5149\u6CD5\u9663",english:"Healing Sigil",category:"area",color:"#86e9b2",description:"\u5730\u4E0A\u7684\u9B54\u6CD5\u5716\u6848\u4E00\u5708\u5708\u767C\u5149\uFF0C\u5C0F\u5341\u5B57\u5411\u4E0A\u98C4\uFF0C\u9069\u5408\u88DC\u8840\u6642\u4F7F\u7528\u3002",tags:"\u56DE\u8840 \u6CBB\u7642 \u8F14\u52A9 \u5149\u74B0 \u6CBB\u7642\u9818\u57DF Healing field",maxParticles:512,kind:2,variant:0,duration:5,burst:!1,seed:82683,schools:["light"]},za={speed:1,detail:1,color:"#86e9b2",size:1,density:.5};function mt(et={}){return lt(Aa,{...za,...et})}return ha(Pa);})();;return __V}
