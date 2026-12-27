'use strict';
// SHATTERBELT 2.0 — WebGL 2 rocks that really come apart. Every rock is an icosphere cut into six pieces;
// the pieces are the shards you see after a break. Also draws drones, the hollow moon and its tunnel.
window.Rocks3D=function(canvas){
const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:false,powerPreference:'high-performance'});if(!gl)return null;
const VS=`#version 300 es
precision highp float;
in vec3 aPos;in vec3 aNor;in vec2 aEI;in vec3 aCol;
uniform mat3 uR;uniform vec3 uP,uS;uniform vec4 uProj;uniform float uRoll;
out vec3 vW,vL,vN,vC;out vec2 vEI;
void main(){vec3 q=uR*(aPos*uS);vW=q+uP;vL=aPos;vN=uR*(aNor/uS);vEI=aEI;vC=aCol;float z=vW.z,cr=cos(uRoll),sr=sin(uRoll);vec2 w=vec2(vW.x*cr+vW.y*sr,-vW.x*sr+vW.y*cr);gl_Position=vec4(w.x*uProj.x+uProj.z*z,w.y*uProj.y+uProj.w*z,1.008*z-1.42,z);}`;
const FS=`#version 300 es
precision highp float;
uniform mat3 uR;in vec3 vW,vL,vN,vC;in vec2 vEI;
uniform int uKind,uMat;uniform float uT,uCrack,uHot,uScroll,uHeat,uExit,uSeed;uniform vec3 uP,uMark,uShip;
out vec4 o;
float h3(vec3 p){p=fract(p*.3183+vec3(.11,.47,.29));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float ns(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z);}
// noise with its exact gradient: smooth relief at any resolution (screen derivatives gave blocks on phones)
vec4 nd(vec3 p){vec3 i=floor(p),f=fract(p),u=f*f*(3.-2.*f),d=6.*f*(1.-f);float a=h3(i),b=h3(i+vec3(1,0,0)),c=h3(i+vec3(0,1,0)),e=h3(i+vec3(1,1,0)),g=h3(i+vec3(0,0,1)),h=h3(i+vec3(1,0,1)),k=h3(i+vec3(0,1,1)),l=h3(i+vec3(1,1,1));
 float k1=b-a,k2=c-a,k3=g-a,k4=a-b-c+e,k5=a-c-g+k,k6=a-b-g+h,k7=-a+b+c-e+g-h-k+l;
 return vec4(d*vec3(k1+k4*u.y+k6*u.z+k7*u.y*u.z,k2+k5*u.z+k4*u.x+k7*u.z*u.x,k3+k6*u.x+k5*u.y+k7*u.x*u.y),a+k1*u.x+k2*u.y+k3*u.z+k4*u.x*u.y+k5*u.y*u.z+k6*u.z*u.x+k7*u.x*u.y*u.z);}
vec3 bump(vec3 n,vec3 g){return normalize(n-(g-dot(g,n)*n));}
void main(){
 vec3 V=normalize(-vW),N=normalize(vN);if(dot(N,V)<0.)N=-N;vec3 c;float a=1.;
 if(uKind>=2){ // cave wall and slabs
  vec3 q=vec3(vW.xy,vW.z+uScroll);vec4 n4=nd(q*.55),m4=nd(q*1.9),g4=nd(q*6.);float n=n4.w,m=m4.w,g=g4.w;
  N=bump(N,(n4.xyz*.44+m4.xyz*.665+g4.xyz*.48)*.9);float vein=1.-smoothstep(.0,.055,abs(ns(q*.42+7.)-.5));
  vec3 base=mix(vec3(.10,.085,.10),vec3(.36,.30,.29),m*.7+g*.3);if(uKind==3)base*=1.35;
  vec3 Ld=uShip-vW;float d2=dot(Ld,Ld);c=base*(vec3(.12,.15,.22)+max(0.,dot(N,normalize(Ld)))*vec3(.75,1.05,1.25)*70./(30.+d2));
  c+=base*max(0.,dot(N,vec3(0,0,-1)))*.25;c+=vein*mix(vec3(.1,.75,.95),vec3(1.,.36,.08),uHeat)*(.5+.4*sin(uT*3.+q.z*.3));
  c+=vec3(1.,.25,.05)*uHeat*exp(-vW.z*.09)*.55*(.7+.3*sin(uT*17.));
  if(vEI.y>.5)c+=vec3(1.,.45,.12)*(.35+.65*g);
  float f=smoothstep(26.,120.,vW.z);c=mix(c,mix(vec3(.012,.02,.04),vec3(1.,.95,.85),uExit),f);
 }else if(uKind==1){ // drone hull
  vec3 L=normalize(vec3(.6,.7,-.45));c=vC*(.25+1.15*max(0.,dot(N,L)))+vC*max(0.,dot(N,normalize(vec3(-.8,.1,-.4))))*vec3(.3,.6,1.);if(vC.r>.9)c=vC*1.5;
 }else{
  float in_=vEI.y,n,g;vec4 n4=nd(vL*4.+uSeed),g4=nd(vL*13.+uSeed);n=n4.w;g=g4.w;vec3 gn=uR*n4.xyz*4.,gg=uR*g4.xyz*13.;vec3 base;float spec=.12,sh=14.;
  if(uMat==0&&uSeed==5.){vec4 b1=nd(vL*9.),b2=nd(vL*24.),b3=nd(vL*61.);float a1=b1.w,a2=b2.w,a3=b3.w;float cr=smoothstep(.30,.42,a1)*.6+a2*.5+a3*.22;float dc=clamp((a1-.30)/.12,0.,1.);N=bump(N,uR*(b1.xyz*9.*6.*dc*(1.-dc)/.12*.6+b2.xyz*12.+b3.xyz*13.4)*.045);base=mix(vec3(.16,.14,.14),vec3(.66,.59,.53),cr*.62+a3*.25)*(.7+.5*smoothstep(.2,.5,a1));}
  else if(uMat==0){N=bump(N,(gn*.55+gg*.28)*.19);base=mix(vec3(.17,.13,.115),vec3(.62,.50,.41),n*.65+g*.4);}
  else if(uMat==1){N=bump(N,(gn*.3+gg*.06)*.16);base=mix(vec3(.16,.42,.62),vec3(.86,.97,1.),n*.7+g*.35);spec=1.1;sh=60.;}
  else if(uMat==2){N=bump(N,(gg*.22+gn*.1)*.10);base=mix(vec3(.20,.21,.25),vec3(.58,.56,.55),g*.7+n*.3);float ru=smoothstep(.55,.75,n);base=mix(base,vec3(.42,.20,.10),ru*.6);spec=1.25*(1.-ru*.7);sh=34.;}
  else{vec3 fN=normalize(cross(dFdx(vW),dFdy(vW)));if(dot(fN,V)<0.)fN=-fN;N=fN;base=mix(vec3(.42,.08,.62),vec3(1.,.45,.95),n);spec=1.5;sh=40.;}
  vec3 L=normalize(vec3(.62,.70,-.42)),L2=normalize(vec3(-.86,.12,-.30));
  float d=max(0.,dot(N,L)),d2=max(0.,dot(N,L2)),r=pow(1.-max(0.,dot(N,V)),3.);
  c=base*(vec3(.075,.095,.15)+d*vec3(1.75,1.38,1.05)+d2*vec3(.12,.42,.72));
  c+=spec*pow(max(0.,dot(N,normalize(L+V))),sh)*vec3(1.,.93,.82)+r*(uMat==1?vec3(.35,.75,1.):vec3(.10,.24,.42));
  if(uMat==3)c+=vec3(.55,.10,.62)*(.45+.35*sin(uT*5.+uSeed));
  vec3 hot=uMat==1?vec3(.35,.85,1.):uMat==3?vec3(1.,.4,1.):vec3(1.,.42,.08);
  if(in_>.5){vec3 cool=base*.45;float big=uSeed==5.?1.:0.,q1=ns(vL*mix(5.,16.,big)+3.),q2=ns(vL*mix(17.,52.,big));float deep=1.-vEI.x+(q1-.5)*.55+(q2-.5)*.3;float lava=smoothstep(.12,.75,deep)*uHot;vec3 ember=mix(hot*vec3(.75,.28,.35),hot*1.25+vec3(.12,.16,.06),smoothstep(.45,1.05,deep+q2*.2));vec3 crust=cool*(.55+d*1.7+d2*.8)*(.55+.9*q2);c=mix(crust,ember*(.65+.7*q1),clamp(lava,0.,1.));c+=hot*.10*uHot;}
  else{float w=(uSeed==5.?.004:.012)+(uSeed==5.?.022:.05)*uCrack;float ln=1.-smoothstep(w*.35,w,vEI.x+(g-.5)*.03);c=mix(c,hot*1.6,ln*clamp(uCrack*1.4,0.,1.));c*=1.-(1.-smoothstep(0.,.05,vEI.x))*.35;
   if(dot(uMark,uMark)>.5){float m=dot(normalize(vW-uP),uMark);float star=uSeed==5.?smoothstep(.93,1.,m+(ns(vL*20.)-.5)*.09)*(.5+uCrack):smoothstep(.80,1.,m+(g-.5)*.10);c+=hot*star*(1.2+.5*sin(uT*7.));}}
  float f=smoothstep(45.,135.,vW.z)*.5;c=mix(c,vec3(.03,.05,.10),f);a=uKind==0&&uSeed!=5.?1.-smoothstep(112.,128.,uP.z):1.;
 }
 c=pow(max(c/(1.+c*.22),0.),vec3(.88));o=vec4(min(c*1.12,1.),a);
}`;
let P;try{const sh=(t,s)=>{let x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(x));return x};P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(P))}catch(e){console.warn('3D rocks unavailable',e);return null}
const U={};for(const k of ['uR','uP','uS','uProj','uKind','uMat','uT','uCrack','uHot','uScroll','uHeat','uExit','uSeed','uMark','uShip','uRoll'])U[k]=gl.getUniformLocation(P,k);
const A=['aPos','aNor','aEI','aCol'].map(k=>gl.getAttribLocation(P,k));
function upload(d){let vao=gl.createVertexArray(),b=gl.createBuffer();gl.bindVertexArray(vao);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(d),gl.STATIC_DRAW);[[3,0],[3,12],[2,24],[3,32]].forEach(([n,o],i)=>{if(A[i]<0)return;gl.enableVertexAttribArray(A[i]);gl.vertexAttribPointer(A[i],n,gl.FLOAT,false,44,o)});gl.bindVertexArray(null);return {vao,b,n:d.length/11}}
const sub=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],nrm=a=>{let l=Math.hypot(...a)||1;return a.map(v=>v/l)};
function rng(s){return()=>{s=(s*16807)%2147483647;return s/2147483647}}
function ico(level){let t=(1+Math.sqrt(5))/2,v=[[-1,t,0],[1,t,0],[-1,-t,0],[1,-t,0],[0,-1,t],[0,1,t],[0,-1,-t],[0,1,-t],[t,0,-1],[t,0,1],[-t,0,-1],[-t,0,1]].map(nrm),f=[[0,11,5],[0,5,1],[0,1,7],[0,7,10],[0,10,11],[1,5,9],[5,11,4],[11,10,2],[10,7,6],[7,1,8],[3,9,4],[3,4,2],[3,2,6],[3,6,8],[3,8,9],[4,9,5],[2,4,11],[6,2,10],[8,6,7],[9,8,1]];
 for(let l=0;l<level;l++){let m=new Map(),mid=(a,b)=>{let k=a<b?a+'_'+b:b+'_'+a;if(!m.has(k)){m.set(k,v.length);v.push(nrm(v[a].map((x,i)=>x+v[b][i])))}return m.get(k)};f=f.flatMap(([a,b,c])=>{let x=mid(a,b),y=mid(b,c),z=mid(c,a);return [[a,x,z],[b,y,x],[c,z,y],[x,y,z]]})}return {v,f}}
const BASE=ico(3);
function makeRock(seed,sphere=BASE,rough=1,n=6){let R=rng(seed*7919+13);for(let i=0;i<5;i++)R();let dir=()=>nrm([R()*2-1,R()*2-1,R()*2-1]);
 let waves=Array.from({length:7},(_,i)=>({d:dir(),f:1.6+i*.9,p:R()*6.3,a:.12/(1+i*.75)})),cr=Array.from({length:9},()=>({d:dir(),s:.22+R()*.42,h:.05+R()*.09})),st=[.86+R()*.3,.82+R()*.3,.86+R()*.3];
 let v=sphere.v.map(q=>{let r=1;for(let w of waves)r+=w.a*rough*Math.sin(dot(q,w.d)*w.f*2+w.p);for(let c of cr){let x=Math.acos(Math.min(1,dot(q,c.d)))/c.s;if(x<1)r-=c.h*rough*(1-x*x);else if(x<1.3)r+=c.h*rough*.45*(1-(x-1)/.3)}return rough<.5?q.map(x=>x*r):q.map((x,i)=>x*r*st[i])});
 let seeds=[dir()];while(seeds.length<n){let best=null,bd=9;for(let i=0;i<14;i++){let c=dir(),m=Math.max(...seeds.map(s=>dot(s,c)));if(m<bd){bd=m;best=c}}seeds.push(best)}
 let near=q=>{let a=-2,b=-2,k=0;seeds.forEach((s,i)=>{let d=dot(q,s);if(d>a){b=a;a=d;k=i}else if(d>b)b=d});return [k,a-b]};
 let edge=sphere.v.map(q=>near(q)[1]),nor=v.map(()=>[0,0,0]);for(let [a,b,c] of sphere.f){let g=cross(sub(v[b],v[a]),sub(v[c],v[a]));for(let i of [a,b,c])for(let j=0;j<3;j++)nor[i][j]+=g[j]}nor=nor.map(nrm);
 let own=sphere.f.map(f=>near(nrm([0,1,2].map(j=>f.reduce((s,i)=>s+sphere.v[i][j],0))))[0]);
 let put=(o,i,c)=>o.push(v[i][0]-c[0],v[i][1]-c[1],v[i][2]-c[2],...nor[i],edge[i],0,1,1,1),whole=[];for(let f of sphere.f)for(let i of f)put(whole,i,[0,0,0]);
 let em=new Map();sphere.f.forEach((f,k)=>{for(let e=0;e<3;e++){let a=f[e],b=f[(e+1)%3],key=a<b?a+'_'+b:b+'_'+a;(em.get(key)||em.set(key,[]).get(key)).push([k,a,b])}});
 let pieces=seeds.map((s,p)=>{let o=[],ids=new Set();sphere.f.forEach((f,k)=>{if(own[k]===p)f.forEach(i=>ids.add(i))});if(!ids.size)return null;let c=[0,0,0];for(let i of ids)for(let j=0;j<3;j++)c[j]+=v[i][j]/ids.size;c=c.map(x=>x*.62);
  sphere.f.forEach((f,k)=>{if(own[k]===p)for(let i of f)put(o,i,c)});
  for(let l of em.values()){if(l.length<2||own[l[0][0]]===own[l[1][0]])continue;let e=own[l[0][0]]===p?l[0]:own[l[1][0]]===p?l[1]:null;if(!e)continue;let a=v[e[1]],b=v[e[2]],g=nrm(cross(a,b));{let C=[0,1,2].map(j=>(a[j]+b[j])*.5*.5+(R()-.5)*.12);for(let [t0,t1,t2] of [[a,b,C],[b,[0,0,0],C],[[0,0,0],a,C]]){let g2=nrm(cross(sub(t1,t0),sub(t2,t0)));for(let q of [t0,t1,t2])o.push(q[0]-c[0],q[1]-c[1],q[2]-c[2],...g2,q===a||q===b?1:q===C?.5:0,1,1,1,1)}}}
  return {m:upload(o),c}}).filter(Boolean);
 return {whole:upload(whole),pieces}}
const SHAPES=Array.from({length:6},(_,i)=>makeRock(i+3));let MOON=null;
// tunnel: periodic along z so copies join without a seam
const TL=60;let tube=(()=>{let n=36,k=30,pt=(i,j)=>{let a=(i%n)/n*Math.PI*2,z=j/k*TL,q=j/k*Math.PI*2,r=1+.07*Math.sin(a*3+q*2)+.06*Math.sin(a*5-q*3+1)+.045*Math.sin(a*9+q*5)+.05*Math.sin(q*4+a);return [Math.cos(a)*r,Math.sin(a)*r,z]},o=[];for(let j=0;j<k;j++)for(let i=0;i<n;i++){let a=pt(i,j),b=pt(i+1,j),c=pt(i+1,j+1),d=pt(i,j+1);for(let t of [[a,b,c],[a,c,d]]){for(let q of t){let m=Math.hypot(q[0],q[1]);o.push(...q,-q[0]/m,-q[1]/m,0,1,0,1,1,1)}}}return upload(o)})();
function makeSlab(hx,hy,hr,seed){let R=rng(seed*331+77),n=44,rad=[1,1.28,1.9,3.2,9],o=[],J=Array.from({length:n},()=>R()),pt=(i,k)=>{i%=n;let a=i/n*Math.PI*2,r=hr*rad[k]*(k===0?1+.16*J[i]:1+.05*(J[(i*7+k)%n]-.5));return [hx+Math.cos(a)*r,hy+Math.sin(a)*r,(k===0?.5:k===1?-1.1:-.4)+1.3*J[(i*3+k*5)%n]]};
 for(let i=0;i<n;i++){for(let k=0;k<4;k++){let a=pt(i,k),b=pt(i+1,k),c=pt(i+1,k+1),d=pt(i,k+1);for(let t of [[a,b,c],[a,c,d]]){let g=nrm(cross(sub(t[1],t[0]),sub(t[2],t[0])));for(let q of t)o.push(...q,...g,1,k===0?1:0,1,1,1)}}
  let a=pt(i,0),b=pt(i+1,0),c=[b[0],b[1],5],d=[a[0],a[1],5];for(let t of [[a,b,c],[a,c,d]])for(let q of t)o.push(...q,...nrm([hx-q[0],hy-q[1],0]),1,1,1,1,1)}return upload(o)}
function hull(m){let o=[];for(let f of m.f)for(let i=1;i<f.ix.length-1;i++){let t=[m.v[f.ix[0]],m.v[f.ix[i]],m.v[f.ix[i+1]]],g=nrm(cross(sub(t[1],t[0]),sub(t[2],t[0])));for(let q of t)o.push(...q,...g,1,0,...f.c.map(x=>x/255))}return upload(o)}
function rot(v,[ax,ay,az]){let [x,y,z]=v,c=Math.cos(ax),s=Math.sin(ax);[y,z]=[y*c-z*s,y*s+z*c];c=Math.cos(ay);s=Math.sin(ay);[x,z]=[x*c+z*s,-x*s+z*c];c=Math.cos(az);s=Math.sin(az);return [x*c-y*s,x*s+y*c,z]}
let usable=true;canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();usable=false});
const MAT={rock:0,ice:1,metal:2,crystal:3},I=[1,0,0,0,1,0,0,0,1];let drone=null;
function draw(m,p,s,ang,o={}){gl.uniformMatrix3fv(U.uR,false,ang?[...rot([1,0,0],ang),...rot([0,1,0],ang),...rot([0,0,1],ang)]:I);gl.uniform3f(U.uP,p[0],p[1],p[2]);gl.uniform3f(U.uS,...(Array.isArray(s)?s:[s,s,s]));gl.uniform1i(U.uKind,o.kind||0);gl.uniform1i(U.uMat,o.mat||0);gl.uniform1f(U.uCrack,o.crack||0);gl.uniform1f(U.uHot,o.hot||0);gl.uniform1f(U.uSeed,o.seed||0);gl.uniform3f(U.uMark,...(o.mark||[0,0,0]));gl.bindVertexArray(m.vao);gl.drawArrays(gl.TRIANGLES,0,m.n)}
return {get usable(){return usable},shapes:SHAPES.length,pieces:i=>SHAPES[i].pieces.map(p=>p.c),rot,
 resize(w,h,d){canvas.width=Math.max(1,Math.round(w*d));canvas.height=Math.max(1,Math.round(h*d));gl.viewport(0,0,canvas.width,canvas.height)},
 clear(){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT)},
 begin(w,h,f,cx,cy,t,e={}){gl.clearColor(0,0,0,0);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.enable(gl.DEPTH_TEST);gl.useProgram(P);gl.uniform4f(U.uProj,2*f/w,2*f/h,2*cx/w-1,1-2*cy/h);gl.uniform1f(U.uT,t%1000);gl.uniform1f(U.uRoll,e.roll||0);gl.uniform1f(U.uScroll,e.scroll||0);gl.uniform1f(U.uHeat,e.heat||0);gl.uniform1f(U.uExit,e.exit||0);gl.uniform3f(U.uShip,...(e.ship||[0,0,10]))},
 rock(a,p){let S=SHAPES[a.g3%SHAPES.length],o={mat:MAT[a.kind]||0,seed:(a.g3||0)*3.7,crack:a.glow||0,hot:a.hot||0,mark:a.mark&&!a.shard?[a.mark[0],a.mark[1],-Math.sqrt(Math.max(.05,1-a.mark[0]**2-a.mark[1]**2))]:null};draw(a.shard?S.pieces[a.piece%S.pieces.length].m:S.whole,p,a.scale||a.r,[a.ax,a.ay,a.az],o)},
 drone(m,p,s,ang){drone=drone||hull(m);draw(drone,p,s,ang,{kind:1})},
 moon(p,s,ang,crack,open,hot,plain){MOON=MOON||makeRock(41,ico(4),.42,9);if(open<=0){draw(MOON.whole,p,s,ang,{crack:plain?0:crack,seed:5,mark:!plain&&crack<1?[0,0,-1]:null});return}for(let q of MOON.pieces){let c=rot(q.c,ang),k=s*(1+open);draw(q.m,[p[0]+c[0]*k,p[1]+c[1]*k,p[2]+c[2]*k],s,[ang[0]+q.c[1]*open*.7,ang[1]+q.c[0]*open*.7,ang[2]],{seed:5,hot,crack:1})}},
 tunnel(off,sx,sy,camx,camy,camz){for(let i=-1;i<3;i++)draw(tube,[-camx,-camy,i*TL-(off%TL)-camz],[sx,sy,1],null,{kind:2})},
 makeSlab,freeSlab(m){gl.deleteBuffer(m.b);gl.deleteVertexArray(m.vao)},slab(m,p){draw(m,p,1,null,{kind:3})}};
};
