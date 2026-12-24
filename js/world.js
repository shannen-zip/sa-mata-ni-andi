/* ---------- world + projection (design space 1600×900) ---------- */
const VX=800,HZ=420,F=820,RD=2.6,RX=4.8,LX=-4.6,ZN=.6;
let CAMZ=0,CX=3.0,EY=1.05,CZ=0;
/* The street is kept: every shape is worked out once, in metres, while REC is on, and afterwards only moved into view.
   Nothing is redrawn from scratch while walking, so walls, trees and wires glide past without jumping. */
const UM=90;let REC=false,RZ=0;
function P(x,y,z){if(REC){RZ=z;return[x*UM,-y*UM,UM]}const d=Math.max(z-CAMZ,.3);return[VX+(x-CX)*F/d,HZ+(EY-y)*F/d,F/d]}
const dp=z=>Math.max(z-CAMZ,.3);
const swz=z=>clamp(F/dp(z)*.02,.55,2.3),hzo=z=>clamp(1-(dp(z)-12)/150,.42,1),hzs=z=>clamp(1-(dp(z)-10)/110,.3,1);
const Oz=(z,x={})=>REC?Object.assign({sw:1,fo:1,so:1,hz:1,z},x):Object.assign({sw:swz(z),fo:hzo(z),so:hzs(z)},x);
const ZLO=0,inB=()=>true;
/* one kept drawing: flat shapes facing the street (path), shapes that run along it (points in space), and lettering */
class Rec{constructor(){this.o=[]}
 st(fill,o){const hz=!!o.hz;return{fill,m:o.sw==null?1:hz?o.sw:o.sw/1.8,fo:o.fo==null?1:o.fo,so:o.so==null?1:o.so,hz,st:o.stroke||INK,far:o.far||0}}
 add(d,fill,o={}){if(fill.startsWith('url('))return;const q=this.st(fill,o);q.k=0;q.path=new Path2D(d);q.z=RZ;const v=d.match(/-?[\d.]+/g)||[0,0];let a=1e9,e=-1e9,g=1e9,h=-1e9;for(let i=0;i+1<v.length;i+=2){const x=+v[i],y=+v[i+1];a=Math.min(a,x);e=Math.max(e,x);g=Math.min(g,y);h=Math.max(h,y)}q.x0=a/UM;q.x1=e/UM;q.sz=Math.max(e-a,h-g)/UM;q.zs=o.z==null?RZ:o.z;this.o.push(q)}
 poly(pts,closed,fill,o={}){const q=this.st(fill,o);q.k=1;q.closed=closed;q.p=new Float32Array(pts.flat());let a=1e9,b=-1e9,lo=[1e9,1e9,1e9],hi=[-1e9,-1e9,-1e9];for(const v of pts){a=Math.min(a,v[2]);b=Math.max(b,v[2]);for(let i=0;i<3;i++){lo[i]=Math.min(lo[i],v[i]);hi[i]=Math.max(hi[i],v[i])}}
  q.z0=a;q.z1=b;q.zs=o.z==null?a:o.z;q.sz=Math.max(hi[0]-lo[0],hi[1]-lo[1],(hi[2]-lo[2])*.4);this.o.push(q)}
 text(t,x,y,size,fill,mw,font='"Gochi Hand"'){this.o.push({k:2,t,x,y,size,fill,mw,font,z:RZ,zs:RZ,hz:true,fo:1,so:1,m:0})}}
/* slightly uneven edges, fixed once */
function wob3(c,amp){const out=[],n=c.length;for(let i=0;i<n;i++){const a=c[i],b=c[(i+1)%n],L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])||1,k=clamp(Math.round(L/.8),1,10),nx=c.fl===0?1:0;
  for(let j=0;j<k;j++){const t=j/k,o=(R()-.5)*2*amp*(j?1:.5),o2=(R()-.5)*2*amp*(j?1:.5);out.push([lerp(a[0],b[0],t)+(nx?0:o*(c.fl===1?1:0)),lerp(a[1],b[1],t)+(c.fl===1?0:o),lerp(a[2],b[2],t)+o2])}}return out}
/* wall along the street, ground, wall across the street, line in space, free shape in space */
function qX(b,x,z1,z2,y1,y2,fill,o={}){if(z2<=z1)return null;const c=[[x,y1,z1],[x,y2,z1],[x,y2,z2],[x,y1,z2]];c.fl=0;b.poly(o.amp===0?c:wob3(c,.011),true,fill,o);return true}
function qG(b,x1,x2,z1,z2,y,fill,o={}){if(z2<=z1)return null;const c=[[x1,y,z1],[x2,y,z1],[x2,y,z2],[x1,y,z2]];c.fl=1;b.poly(o.amp===0?c:wob3(c,.011),true,fill,o);return true}
function qZ(b,z,x1,x2,y1,y2,fill,o){const d=dPoly([P(x1,y1,z),P(x1,y2,z),P(x2,y2,z),P(x2,y1,z)],o&&o.amp);b.add(d,fill,o);return d}
function l3(b,a,c,o){const L=Math.hypot(a[0]-c[0],a[1]-c[1],a[2]-c[2]),k=clamp(Math.round(L/.9),1,8),p=[];for(let i=0;i<=k;i++){const t=i/k,e=i&&i<k?.006:.002;p.push([lerp(a[0],c[0],t)+(R()-.5)*e,lerp(a[1],c[1],t)+(R()-.5)*e,lerp(a[2],c[2],t)+(R()-.5)*e])}b.poly(p,false,'none',o)}
const flat3=(b,pts,fill,o)=>b.poly(pts,true,fill,o);
/* wheel or round thing facing sideways */
const discX=(b,x,y,z,r,fill,o)=>{const p=[];for(let i=0;i<16;i++){const a=i/16*6.2832;p.push([x,y+Math.sin(a)*r,z+Math.cos(a)*r])}b.poly(p,true,fill,o)};

/* distance haze: solid colours are mixed towards the sky, so nothing behind them shows through */
const HAZE={};
function hazed(col,k){const i=Math.round(k*40);if(i<=0||col[0]!=='#')return col;const m=HAZE[col]||(HAZE[col]=[]);if(!m[i]){const t=i/40,h=[214,228,216];m[i]='rgb('+h.map((v,j)=>Math.round(lerp(parseInt(col.slice(1+j*2,3+j*2),16),v,t))).join(',')+')'}return m[i]}
/* put a kept drawing on screen. ox, oy, oz move it; al fades it */
let M0=null,CULL=[-20,1620];const PB=new Float32Array(256);
function drawRec(c,r,ox=0,oy=0,oz=0,al=1){const cam=CAMZ-oz,cx=CX-ox,ey=EY-oy,m=M0,n0=r.nr||.75,n1=r.nf||(r.nr?.2:.45);let tz=NaN,s=1;const base=()=>{if(tz===tz){c.setTransform(m.a,m.b,m.c,m.d,m.e,m.f);tz=NaN;s=1}};
 for(const q of r.o){const ds=Math.max(q.zs-cam,1);let a=al,near;
  if(q.k===1){if(q.z1-cam<=ZN)continue;near=Math.max(q.z0-cam,ZN);if(q.sz*F/Math.max(near,1.2)<1.6)continue}
  else{near=q.z-cam;if(near<n0)continue;a*=clamp((near-n0)/n1,0,1);if(q.k===0){const f=F/near,px=q.sz*f;if(px<1.2)continue;a*=clamp((px-1.2)/1.6,0,1);if(VX+(q.x1-cx)*f<CULL[0]-6||VX+(q.x0-cx)*f>CULL[1]+6)continue}}
  if(q.far){a*=clamp((q.far-near)/12,0,1)}if(a<=.01)continue;
  const fog=q.hz?1-clamp(1-(ds-12)/150,.42,1):0,fo=q.fo*a,so=q.so*a*(q.hz?clamp(1-(ds-10)/110,.3,1):1)*(q.m<=.62?clamp((58-ds)/18,0,1):1),lw=clamp(F/ds*.02,.55,2.3)*q.m*LW;
  if(q.k===1){base();const p=q.p,n=p.length;let clip=q.z0-cam<ZN;c.beginPath();
   if(!clip){let lo=1e9,hi=-1e9;for(let i=0,j=0;i<n;i+=3){const f=F/(p[i+2]-cam),X=VX+(p[i]-cx)*f;if(X<lo)lo=X;if(X>hi)hi=X;PB[j++]=X;PB[j++]=HZ+(ey-p[i+1])*f}if(hi<CULL[0]||lo>CULL[1])continue;for(let j=0,e=n/3*2;j<e;j+=2)j?c.lineTo(PB[j],PB[j+1]):c.moveTo(PB[j],PB[j+1]);if(q.closed)c.closePath();
    if(q.fill!=='none'){c.globalAlpha=fo;c.fillStyle=hazed(q.fill,fog);c.fill()}if(q.m>0&&so>.01){c.globalAlpha=so;c.lineWidth=lw;c.strokeStyle=q.st;c.stroke()}}
   else{/* part of it is behind us: cut it off there, and leave the cut edge without a line */
    const V3=[],E=[];const cnt=n/3;for(let i=0;i<(q.closed?cnt:cnt-1);i++){const A=i*3,B=(i+1)%cnt*3,da=p[A+2]-cam,db=p[B+2]-cam,ia=da>=ZN,ib=db>=ZN;let P1=[p[A],p[A+1],da],P2=[p[B],p[B+1],db];if(!ia&&!ib)continue;
     if(ia!==ib){const t=(ZN-da)/(db-da),I=[lerp(p[A],p[B],t),lerp(p[A+1],p[B+1],t),ZN];if(ia)P2=I;else P1=I}V3.push(P1,P2);E.push([P1,P2])}
    const pr=v=>[VX+(v[0]-cx)*F/v[2],HZ+(ey-v[1])*F/v[2]];
    if(q.fill!=='none'&&V3.length){V3.forEach((v,i)=>{const g=pr(v);i?c.lineTo(g[0],g[1]):c.moveTo(g[0],g[1])});c.closePath();c.globalAlpha=fo;c.fillStyle=hazed(q.fill,fog);c.fill()}
    if(q.m>0&&so>.01){c.beginPath();let last=null;for(const[u,v]of E){const g=pr(u),h=pr(v);if(last!==null&&Math.abs(last[0]-g[0])+Math.abs(last[1]-g[1])<.01)c.lineTo(h[0],h[1]);else{c.moveTo(g[0],g[1]);c.lineTo(h[0],h[1])}last=h}c.globalAlpha=so;c.lineWidth=lw;c.strokeStyle=q.st;c.stroke()}}
   continue}
  if(q.z!==tz){tz=q.z;const f=F/(q.z-cam);s=f/UM;const X=VX-cx*f,Y=HZ+ey*f;c.setTransform(m.a*s,m.b*s,m.c*s,m.d*s,m.a*X+m.c*Y+m.e,m.b*X+m.d*Y+m.f)}
  if(q.k===2){c.globalAlpha=fo;c.font=`400 ${q.size}px ${q.font},system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=hazed(q.fill,fog);if(q.mw)c.fillText(q.t,q.x,q.y,q.mw);else c.fillText(q.t,q.x,q.y);continue}
  if(q.fill!=='none'){c.globalAlpha=fo;c.fillStyle=hazed(q.fill,fog);c.fill(q.path)}
  if(q.m>0&&so>.01){c.globalAlpha=so;c.lineWidth=lw/s;c.strokeStyle=q.st;c.stroke(q.path)}}
 base();c.globalAlpha=1}
/* run a drawing function once and keep the result */
function keep(f,seed=1){const c0=CAMZ,r0=R;REC=true;CAMZ=-1e4;R=rng(seed);const b=new Rec();f(b);REC=false;CAMZ=c0;R=r0;b.z1=-1e9;for(const q of b.o)b.z1=Math.max(b.z1,q.k===1?q.z1:q.z);return b}

const FACADE=['#EBC062','#97C7B3','#E3907A','#BCD08A','#F3DCB3','#F6DFA6','#D3C6E2','#F1C8B0'];
const ROOF=['#C4553D','#C4553D','#3E8686','#4F8C5A'],AWN=[TERRA,SAGE,INDIGO,MUST],CURT=[MUST,PINK,PAPER,TERRA_L],SACH=[TERRA,MUST,INDIGO,SAGE,PINK,PAPER];
const STORE1=66,STORE2=78,SITE1=113,SITE2=127,MARKET=209;
function gen(seed,side){const r=rng(seed),a=[];let z=-14;
 while(z<MARKET-1){let w=4+r()*4.5,type=r()<.36?'two':r()<.5?'wall':'house';
  if(side>0&&z<STORE1&&z+w>STORE1)w=STORE1-z;
  if(side>0&&z>=STORE1&&z<STORE2){a.push({z1:STORE1,z2:STORE2,h:3.5,col:PAPER,type:'store',rs:r()*1e6|0});z=STORE2+.1;continue}
  if(side>0&&z<SITE1&&z+w>SITE1)w=SITE1-z;
  if(side>0&&z>=SITE1&&z<SITE2){a.push({z1:SITE1,z2:SITE2,h:6.6,col:'#CDB894',type:'site',rs:r()*1e6|0});z=SITE2+.1;continue}
  if(z+w>MARKET)w=MARKET-z;
  if(w<1.2){z+=w;continue}
  const h=type==='two'?5.7+r()*1.3:type==='wall'?2.3:3.1+r()*.8;
  a.push({z1:z,z2:z+w,h,col:FACADE[(r()*FACADE.length)|0],type,rs:r()*1e6|0});z+=w+(r()<.3?.6:.05)}return a}
const BR=gen(21,1),BL=gen(9,-1);
const POLES=[];for(let i=0,z=5;z<205;i++,z+=18){POLES.push({x:4.45,z,t:i%3===0});POLES.push({x:-2.85,z:z+9===104?117:z+9,hoop:i===1})}
const PATCH=[];{const r=rng(7);for(let k=0;k<44;k++){const z=r()*190,x=-2.3+r()*3.8;PATCH.push({z,x,w:.4+r()*1.1,l:.6+r()*2})}}

/* ---------- world drawing (ported from the riso mockup) ---------- */
function windowAt(b,x,s,wz,y1,y2,r,awn,zm){const o=Oz(zm);
 qX(b,x,wz-.1,wz+1.4,y1-.1,y2+.12,PAPER,o);qX(b,x,wz,wz+1.3,y1,y2,GLASS,Object.assign({},o,{sw:o.sw*.7}));
 if(r()<.6){const a=r()<.5;qX(b,x,wz+(a?0:.75),wz+(a?.55:1.3),y1+.05,y2,CURT[(r()*CURT.length)|0],Object.assign({},o,{sw:0}))}
 const gl=Object.assign({},o,{sw:o.sw*.55});for(let k=1;k<5;k++){const zk=wz+k*.26;l3(b,[x,y1,zk],[x,y2,zk],gl)}l3(b,[x,(y1+y2)/2,wz],[x,(y1+y2)/2,wz+1.3],gl);
 if(awn)flat3(b,[[x,y2+.32,wz-.2],[x,y2+.32,wz+1.5],[x-s*.55,y2,wz+1.5],[x-s*.55,y2,wz-.2]],awn,o)}
function plant(b,x,z,r){if(z-CAMZ<ZN+.3||!inB(z))return;const p=P(x,.15,z),s=p[2],o=Oz(z);
 b.add(dPoly([[p[0]-s*.2,p[1]-s*.34],[p[0]+s*.21,p[1]-s*.36],[p[0]+s*.16,p[1]],[p[0]-s*.15,p[1]+s*.01]]),r()<.5?TERRA:PAPER,o);
 for(let i=0;i<5;i++)b.add(dBlob(p[0]+(r()-.5)*s*.5,p[1]-s*(.42+r()*.4),s*.14,s*.24,.15,7,(r()-.5)*1.4),i%2?SAGE:SAGE_D,o);
 if(r()<.5)for(let i=0;i<3;i++)b.add(dBlob(p[0]+(r()-.5)*s*.4,p[1]-s*(.6+r()*.3),s*.06,s*.05,.2,6),PINK,Object.assign({},o,{sw:o.sw*.6}))}
function building(b,bl,side){R=rng((bl.rs^23741)+7);const x=side>0?RX:LX,s=side,r=rng(bl.rs),zm=(bl.z1+bl.z2)/2,o=Oz(zm),shaded=side>0;
 if(bl.type==='site'){siteBuilding(b,bl,o);return}
 if(bl.type==='wall'){const xb=x+s*3.2;qX(b,xb,bl.z1,bl.z2,0,4.7,FACADE[(r()*FACADE.length)|0],o);
  const n=Math.floor((bl.z2-bl.z1-.6)/2.3);for(let i=0;i<n;i++)windowAt(b,xb,s,bl.z1+.5+i*2.3,2.9,3.9,r,null,zm+3);
  qG(b,xb-s*.7,xb,bl.z1,bl.z2,4.7,INDIGO,Object.assign({},o,{fo:o.fo*.55}));qX(b,xb-s*.7,bl.z1,bl.z2,4.7,4.92,ROOF[(r()*ROOF.length)|0],o);
  qZ(b,bl.z1,side>0?x:x-3.2,side>0?x+3.2:x,0,2.3,bl.col,o);
  const d=qX(b,x,bl.z1,bl.z2,0,2.3,bl.col,o);if(shaded&&d)b.add(d,'url(#hatch)',{sw:0,off:false});
  const gz=bl.z1+(bl.z2-bl.z1)*.35;qX(b,x,gz,gz+2.2,.1,2.05,SAGE_D,o);for(let k=1;k<9;k++)l3(b,[x,.15,gz+k*.244],[x,2.0,gz+k*.244],Object.assign({},o,{sw:o.sw*.5,stroke:PAPER}));
  for(let i=0;i<22;i++){const z=bl.z1+r()*(bl.z2-bl.z1);if(z-CAMZ<ZN+.2||!inB(z)){r();r();r();continue}const p=P(x-s*.15,2.2+r()*.7,z),rad=p[2]*(.2+r()*.22);b.add(dBlob(p[0],p[1],rad,rad*.85,.2,7),i%3?(r()<.5?PINK:TERRA):SAGE,Object.assign({},o,{sw:o.sw*.6}))}
  return}
 qZ(b,bl.z1,side>0?x:x-2.6,side>0?x+2.6:x,0,bl.h,bl.col,o);
 const d=qX(b,x,bl.z1,bl.z2,0,bl.h,bl.col,o);if(shaded&&d)b.add(d,'url(#hatch)',{sw:0,off:false});
 qX(b,x,bl.z1,bl.z2,0,.45,TERRA,Object.assign({},o,{fo:o.fo*.55}));
 const rc=ROOF[(r()*ROOF.length)|0];
 if(bl.type==='store'){
  qX(b,x,bl.z1+.7,bl.z2-.7,.85,2.7,INK,Object.assign({},o,{fo:.85}));
  for(let row=0;row<3;row++)for(let z=bl.z1+.9;z<bl.z2-.9;z+=.34)qX(b,x,z,z+.22,1.15+row*.48,1.42+row*.48,SACH[(r()*SACH.length)|0],Object.assign({},o,{sw:o.sw*.5}));
  for(let z=bl.z1+.8,i=0;z<bl.z2-.9;z+=.42,i++)qX(b,x,z,z+.18,2.7-.36-(i%3)*.12,2.7,SACH[i%SACH.length],Object.assign({},o,{sw:o.sw*.5}));
  for(let z=bl.z1+.7;z<=bl.z2-.7;z+=.36)l3(b,[x,.85,z],[x,2.7,z],Object.assign({},o,{sw:o.sw*.45,stroke:PAPER}));
  qG(b,x-s*.42,x,bl.z1+.7,bl.z2-.7,.85,BROWN,o);qX(b,x-s*.42,bl.z1+.7,bl.z2-.7,.15,.85,TERRA,o);
  qG(b,x-s*1.1,x,bl.z1+.2,bl.z2-.2,2.95,INDIGO,Object.assign({},o,{fo:.7}));
  for(let z=bl.z1+.2,i=0;z<bl.z2-.3;z+=.5,i++)qX(b,x-s*1.1,z,z+.5,2.72,2.95,i%2?PAPER:TERRA,Object.assign({},o,{sw:o.sw*.6}));
  const cz=bl.z1-.2;qZ(b,cz,x-s*1.35,x-s*.55,.15,1.0,TERRA,o);qZ(b,cz-.01,x-s*1.3,x-s*.6,.82,.94,PAPER,Object.assign({},o,{sw:o.sw*.5}));
  plant(b,x-s*.35,bl.z2-.3,r);
 }else{
  const floors=bl.type==='two'?[[1.25,2.3],[3.75,4.75]]:[[1.25,2.3]],door=bl.z2-bl.z1>3.2,dz=bl.z2-1.55,awn=r()<.7?AWN[(r()*AWN.length)|0]:null;
  floors.forEach(([y1,y2],fi)=>{for(let wz=bl.z1+.6;wz+1.4<(fi===0&&door?dz-.3:bl.z2-.4);wz+=2.3)windowAt(b,x,s,wz,y1,y2,r,fi===0?awn:null,zm)});
  if(door){qX(b,x,dz,dz+1,.45,2.35,BROWN,o);qX(b,x,dz+.15,dz+.85,.65,1.35,TERRA,Object.assign({},o,{sw:o.sw*.6}));qX(b,x,dz+.15,dz+.85,1.5,2.2,TERRA,Object.assign({},o,{sw:o.sw*.6}));
   if(dz+.8-CAMZ>ZN&&inB(dz+.8)){const p=P(x,1.3,dz+.8);b.add(dBlob(p[0],p[1],p[2]*.04,p[2]*.04,.2,5),MUST,Object.assign({},o,{sw:o.sw*.5}))}qG(b,x-s*.35,x,dz-.1,dz+1.1,.3,PAPER,o)}
  if(bl.type==='two'){const bz1=bl.z1+.5,bz2=bl.z2-.5;
   qG(b,x-s*1.0,x,bz1,bz2,3.1,INDIGO,Object.assign({},o,{fo:.55}));qX(b,x-s*1.0,bz1,bz2,3.1,3.32,PAPER,o);
   for(let z=bz1;z<=bz2;z+=.26)l3(b,[x-s,3.32,z],[x-s,3.98,z],Object.assign({},o,{sw:o.sw*.6}));qX(b,x-s,bz1,bz2,3.94,4.03,PAPER,o);
   for(let i=0;i<4;i++){const z=bz1+.4+r()*(bz2-bz1-1);qX(b,x-s,z,z+.38,3.35-r()*.2,3.98,[TERRA,INDIGO,MUST,PAPER,SAGE,PINK][(r()*6)|0],o)}}
  qG(b,x-s*.75,x,bl.z1-.05,bl.z2+.05,bl.h,INDIGO,Object.assign({},o,{fo:o.fo*.6}));qX(b,x-s*.75,bl.z1-.05,bl.z2+.05,bl.h,bl.h+.24,rc,o);
  const pz=bl.z1+.4+r()*1.2;if(r()<.55)plant(b,x-s*.3,pz,r);
  if(r()<.5)qX(b,x,bl.z1+.25,bl.z1+.6,1.5,1.95,PAPER,Object.assign({},o,{sw:o.sw*.6}))}}
function pole(b,p){const{x,z}=p;if(z-CAMZ<ZN)return;const o=Oz(z),a=P(x,0,z),s=a[2];
 b.add(dBlob(a[0]+s*.55,a[1],s*.85,s*.08,.1,8),INDIGO,{sw:0,off:false,fo:.22});
 qZ(b,z,x-.13,x+.13,0,8.2,PAPER,o);qZ(b,z,x-.14,x+.14,1.4,2.2,[MUST,TERRA,INDIGO_L][(z|0)%3],o);
 qZ(b,z-.02,x-.9,x+.9,7.25,7.42,BROWN,o);
 for(const off of[-.75,.02,.73]){const q=P(x+off,7.52,z-.03);b.add(dBlob(q[0],q[1],s*.06,s*.07,.2,6),PAPER,Object.assign({},o,{sw:o.sw*.6}))}
 if(p.t){qZ(b,z-.06,x+.2,x+.72,5.4,6.55,INDIGO_L,o);for(let i=0;i<3;i++){const q=P(x+.46,5.6+i*.32,z-.07);b.add(dLine([[q[0]-s*.24,q[1]],[q[0]+s*.24,q[1]]],.5),'none',Object.assign({},o,{sw:o.sw*.6}))}
  for(let i=0;i<4;i++){const q=P(x-.1,5.9-i*.12,z-.05);b.add(dSmooth([[q[0]-s*.3,q[1]-s*.1],[q[0]-s*.05,q[1]+s*(.25+i*.06)],[q[0]+s*.25,q[1]-s*.05]],false),'none',Object.assign({},o,{sw:o.sw*.6}))}}
 if(p.hoop&&z-.4-CAMZ>ZN+.6&&inB(z-.4)){const bz=z-.4;qX(b,-2.62,bz-.6,bz+.6,3.0,3.95,PAPER,o);qX(b,-2.6,bz-.2,bz+.2,3.08,3.4,'none',Object.assign({},o,{stroke:TERRA}));
  const ct=P(-2.15,3.05,bz),e1=P(-2.4,3.05,bz),e2=P(-1.9,3.05,bz);b.add(dBlob(ct[0],ct[1],Math.abs(e2[0]-e1[0])/2,3,.1,8),'none',Object.assign({},o,{stroke:TERRA,sw:o.sw*1.3}));
  for(let i=0;i<4;i++){const t=i/3;b.add(dLine([[lerp(e1[0],e2[0],t),ct[1]+2],[lerp(e1[0],e2[0],.25+t*.5),ct[1]+s*.4]],.4),'none',Object.assign({},o,{sw:o.sw*.5}))}}}
function tricycle(b,z){if(z-CAMZ<ZN+.4)return;const x1=-2.45,x2=-1.15,o=Oz(z),g=P((x1+x2)/2,0,z);b.add(dBlob(g[0],g[1],g[2]*.9,g[2]*.1,.1,8),INDIGO,{sw:0,off:false,fo:.25});
 for(const wx of[x1+.2,x2-.1,-.95]){const p=P(wx,.28,z+.05);b.add(dBlob(p[0],p[1],p[2]*.11,p[2]*.28,.08,7),INK,o)}
 qZ(b,z,x1,x2,.35,1.45,INDIGO,o);qZ(b,z-.01,x1+.12,x2-.12,.95,1.38,INDIGO_L,o);qZ(b,z-.02,x1-.08,x2+.08,1.45,1.62,PAPER,o);
 qZ(b,z-.01,x1,x2,.55,.68,MUST,o);qZ(b,z-.01,x1,x2,.42,.5,TERRA,o);qZ(b,z+.3,-1.1,-.82,.45,1.05,INK,o);
 const q=P(-1.75,1.18,z-.02);b.add(dBlob(q[0],q[1],q[2]*.11,q[2]*.12,.1,7),SKIN_N,o)}
function dog(b,x,z){if(z-CAMZ<ZN+.4)return;const p=P(x,.15,z),s=p[2],o=Oz(z);b.add(dBlob(p[0],p[1]-s*.17,s*.42,s*.17,.08,9),TERRA_L,o);b.add(dBlob(p[0]+s*.4,p[1]-s*.2,s*.16,s*.13,.1,8),TERRA_L,o);
 b.add(dBlob(p[0]+s*.33,p[1]-s*.26,s*.07,s*.1,.15,6,.5),BROWN,o);b.add(dSmooth([[p[0]+s*.4,p[1]-s*.2],[p[0]+s*.44,p[1]-s*.18],[p[0]+s*.48,p[1]-s*.2]],false),'none',Object.assign({},o,{sw:o.sw*.8}));
 b.add(dSmooth([[p[0]-s*.4,p[1]-s*.2],[p[0]-s*.55,p[1]-s*.3],[p[0]-s*.5,p[1]-s*.4]],false),'none',o)}
function cart(b,x,z){if(z-CAMZ<ZN+.6)return;const o=Oz(z);folk(b,x+.25,z+.7,{h:1.55,shirt:PAPER,pants:INDIGO});
 for(const wx of[-.4,.4]){const p=P(x+wx,.25,z+.02);b.add(dBlob(p[0],p[1],p[2]*.2,p[2]*.2,.08,8),INK,o)}
 qZ(b,z,x-.6,x+.6,.35,1.15,TERRA,o);qZ(b,z-.01,x-.6,x+.6,.6,.74,MUST,o);qZ(b,z-.01,x-.6,x+.6,.86,.96,INDIGO,o);
 for(const dx of[-.35,0,.35]){const p=P(x+dx,1.2,z-.02);b.add(dBlob(p[0],p[1],p[2]*.15,p[2]*.07,.1,7),PAPER,o)}
 l3(b,[x,1.15,z-.03],[x,2.2,z-.03],o);const u=P(x,2.25,z-.03);b.add(dSmooth([[u[0]-u[2]*.95,u[1]+u[2]*.25],[u[0]-u[2]*.4,u[1]-u[2]*.35],[u[0]+u[2]*.45,u[1]-u[2]*.38],[u[0]+u[2]*1.0,u[1]+u[2]*.22]],true),MUST,o)}
function storeSign(b){const x=RX,sz=STORE1,o=Oz(sz);if(sz-CAMZ<ZN+.5||!inB(sz))return;qZ(b,sz,x-2.3,x-.2,2.95,3.8,TERRA,o);
 const a=P(x-2.22,3.73,sz),c=P(x-.28,3.02,sz),hh=c[1]-a[1];l3(b,[x-2.1,3.8,sz],[x-2.1,4.3,sz],o);
 b.text('TINDAHAN NI BABY',(a[0]+c[0])/2,(a[1]+c[1])/2,hh*.42,PAPER,Math.abs(c[0]-a[0])*.86)}
function tree(b,x,z,seed){if(z-CAMZ<ZN+.5)return;const bs=P(x,.15,z),s=bs[2],t=P(x,3.3,z),o=Oz(z,{sw:1.25});
 b.add(dBlob(bs[0]+s*1.1,bs[1],s*2.1,s*.22,.1,10),INDIGO,{sw:0,off:false,fo:.22});
 b.add(dLimb(bs[0],bs[1],s*.42,t[0]+s*.1,t[1],s*.26,s*.12),BROWN,o);
 for(const[dx,dy]of[[-1.2,-1.0],[1.0,-1.3],[.25,-1.8]])b.add(dLimb(t[0],t[1],s*.18,t[0]+dx*s,t[1]+dy*s,s*.08),BROWN,o);
 const cx=t[0]+s*.25,cy=t[1]-s*1.15,r=rng(seed),r0=R;R=r;const blobs=[];for(let i=0;i<14;i++){const a=r()*6.28,d=Math.sqrt(r())*s*1.6;blobs.push([cx+Math.cos(a)*d*1.3,cy+Math.sin(a)*d*.85,s*(.55+r()*.5)])}
 for(const[x0,y0,rad]of blobs)b.add(dBlob(x0,y0,rad,rad*.8,.12,8,r()*3),SAGE_D,o);
 for(const[x0,y0,rad]of blobs)if(r()<.6)b.add(dBlob(x0+rad*.2,y0-rad*.2,rad*.55,rad*.42,.15,7,r()*3),SAGE,{sw:0});
 for(let i=0;i<26;i++){const a=r()*6.28,d=Math.sqrt(r())*s*1.9;b.add(dBlob(cx+Math.cos(a)*d*1.2,cy+Math.sin(a)*d*.8,s*.07,s*.055,.2,6),i%3?PINK:MUST,{sw:1.2})}R=r0}
/* by: stands beside the way, so it slides out of the picture and never has to fade while it is still in view */
const OBJ=[];POLES.forEach(p=>OBJ.push({z:p.z,by:1,f:b=>pole(b,p)}));
[[30,101],[57,102],[97,103],[130,104,-2.75]].forEach(([z,s,x])=>OBJ.push({z,by:!!x,f:b=>tree(b,x||-3.9,z,s)}));   // the last one stands at the curb, so the left sidewalk is free to walk on
OBJ.push({z:18,f:b=>tricycle(b,18)},{z:24,f:b=>dog(b,-3.7,24)},{z:52,f:b=>cart(b,-3.9,52)},{z:STORE1,f:b=>storeSign(b)},
 {z:20.5,f:b=>folk(b,3.9,20.5,{h:1.55,shirt:INDIGO,pants:INK})},{z:36,f:b=>folk(b,-3.6,36,{h:1.6,shirt:PINK,pants:INDIGO})},{z:47,f:b=>folk(b,-3.3,47,{h:1.4,shirt:MUST,pants:INDIGO})},
 {z:88,f:b=>folk(b,4.2,88,{h:1.65,shirt:SAGE,pants:BROWN})},{z:190,f:b=>folk(b,-3.4,190,{h:1.5,shirt:TERRA,pants:INK})});
/* a small sari-sari stand on the sidewalk near the gate, so there is a store to look at in scene 2 */
function stand2(b){const z=16.6,x1=3.42,x2=4.72,o=Oz(z),t=Object.assign({},o,{sw:o.sw*.6});qX(b,x1,z,z+1.3,.15,2.35,'#8FB7A6',o);qZ(b,z,x1,x2,.15,2.35,'#A9CDBB',o);qZ(b,z-.01,x1+.1,x2-.1,1.0,2.12,NIGHT,o);
 for(let r=0;r<2;r++)for(let i=0;i<5;i++)qZ(b,z-.02,x1+.17+i*.2,x1+.33+i*.2,1.72-r*.3,1.98-r*.3,SACH[(i*2+r*3)%6],t);for(let i=0;i<4;i++){const p=P(x1+.25+i*.27,1.09,z-.03);b.add(dBlob(p[0],p[1],p[2]*.085,p[2]*.11,.05,9),[TERRA_L,MUST_L,INDIGO_L,PINK][i],t)}
 qZ(b,z-.12,x1-.06,x2+.06,.9,1.01,WOOD,o);qZ(b,z-.02,x1+.12,x2-.12,.28,.8,TERRA,t);for(let i=0;i<6;i++)qZ(b,z-.3,x1-.08+i*.243,x1-.08+(i+1)*.243,2.12,2.42,i%2?PAPER:TERRA,o);
 qZ(b,z-.05,x1+.02,x2-.02,2.46,2.86,MUST_L,o);const p=P((x1+x2)/2,2.655,z-.06);b.text('TINDAHAN',p[0],p[1],p[2]*.3,TERRA,p[2]*1.1)}
OBJ.push({z:16.6,f:stand2});
[8,14,44,58].forEach((z,i)=>OBJ.push({z,f:b=>plant(b,i===1?4.5:4.4-(i%2)*.15,z,rng(300+i))}));
function skyBd(){R=rng(5);const b=new Bd();b.add(dPoly([[-500,-600],[2100,-600],[2100,1300],[-500,1300]],0),PAPER,{sw:0,off:false});
 b.add(dPoly([[-500,-600],[2100,-600],[2100,HZ-150],[-500,HZ-150]],0),SKYC,{sw:0,off:false});
 b.add(dPoly([[-500,HZ-150],[2100,HZ-150],[2100,HZ-60],[-500,HZ-60]],0),'#D8E3D3',{sw:0,off:false});
 b.add(dPoly([[-500,HZ-60],[2100,HZ-60],[2100,HZ+20],[-500,HZ+20]],0),'#F1DFBF',{sw:0,off:false});
 const sx=1390,sy=110;b.add(dBlob(sx,sy,62,58,.06,11),MUST,{sw:2.4});
 for(let i=0;i<11;i++){const a=i/11*6.28+R()*.2,r1=80+R()*8,r2=r1+18+R()*14;b.add(dLine([[sx+Math.cos(a)*r1,sy+Math.sin(a)*r1],[sx+Math.cos(a)*r2,sy+Math.sin(a)*r2]],.5),'none',{sw:2.4})}
 for(const[cx,cy,k]of[[230,95,1.1],[700,60,.8],[1010,170,.6],[480,215,.5],[-200,140,.9],[1800,60,.8]])b.o.push(...KIT.cloud(cx-110*k,cy,.9*k));
 for(const[bx,by]of[[530,140],[565,128],[548,160]])b.add(dSmooth([[bx-12,by],[bx-5,by-7],[bx,by],[bx+5,by-8],[bx+13,by-1]],false),'none',{sw:2});
 const ridge=(base,amp,col,fo,seed)=>{const r=rng(seed),ph=[r()*6,r()*6],pts=[[-500,HZ+6]];for(let x=-500;x<=2100;x+=60){const t=x/1600;pts.push([x,HZ-(base+amp*(.5+.3*Math.sin(t*5+ph[0])+.2*Math.sin(t*13+ph[1])))*900])}pts.push([2100,HZ+6]);b.add(dPoly(pts,1.5),col,{sw:1.4,fo,so:.6})};
 ridge(.05,.09,INDIGO_L,.85,4);ridge(.02,.05,SAGE_L,1,9);
 const tx=VX-170;b.add(dPoly([[tx,HZ],[tx,HZ-110],[tx+22,HZ-110],[tx+22,HZ]]),INDIGO_L,{sw:1.3,so:.6});b.add(dPoly([[tx-4,HZ-110],[tx+11,HZ-142],[tx+26,HZ-110]]),INDIGO_L,{sw:1.3,so:.6});b.add(dLine([[tx+11,HZ-142],[tx+11,HZ-165]]),'none',{sw:1.3,so:.6});b.add(dLine([[tx+5,HZ-156],[tx+17,HZ-156]]),'none',{sw:1.3,so:.6});
 const wx=VX+110;b.add(dBlob(wx,HZ-100,26,15,.06,8),INDIGO_L,{sw:1.3,so:.6});for(const o of[-18,-6,7,18])b.add(dLine([[wx+o,HZ-90],[wx+o*1.2,HZ]]),'none',{sw:1.3,so:.6});
 return b}
/* ---------- the whole street, kept ---------- */
const STREET3={ground:null,houses:[],things:[]};
function buildStreet(){REC=false;
 STREET3.ground=keep(b=>{const zE=242;
  for(const p of PATCH){R=rng(Math.round(p.z*1000)+3);qG(b,p.x,Math.min(p.x+p.w,RD-.3),p.z,p.z+p.l,0,'#A79884',Oz(p.z,{fo:.6,sw:.6,far:62}))}
  for(let z=-11;z<zE;z+=6){R=rng((z+200)*31+11);qG(b,-.08,.08,z,z+3,0,PAPER,Oz(z,{sw:.5,far:130}))}
  for(let z=-12;z<zE;z+=3)for(const[x,y]of[[-RD,0],[-RD,.15],[RD,.15]])b.poly([[x,y,z],[x,y,z+3]],false,'none',Oz(z));
  for(let z=-12;z<zE;z+=1.2){R=rng(Math.round((z+20)*10)+17);l3(b,[RD,.15,z],[RX,.15,z],Oz(z,{sw:.45,so:.6,far:60}));l3(b,[LX,.15,z],[-RD,.15,z],Oz(z,{sw:.45,so:.6,far:60}))}
  for(const bl of BR){const w=Math.min((bl.type==='wall'?4.7:bl.h)*.52,RX+1.2),z1=bl.z1-.7,z2=bl.z2-.7;flat3(b,[[RX,.1,z1],[RX-w,.1,z1],[RX-w,.1,z2],[RX,.1,z2]],INDIGO,{sw:0,fo:.22})}},7);
 const far=(a,c)=>c.z1-a.z1,it=[],th=[];
 for(const[list,sd]of[[BL,-1],[BR,1]])for(const bl of list.slice().sort(far))it.push({z1:bl.z1-.7,z2:bl.z2+.2,r:keep(b=>building(b,bl,sd))});
 for(const o of OBJ.slice().sort((a,c)=>c.z-a.z)){const k=keep(o.f,Math.round(Math.abs(o.z)*97)+5);if(o.by){k.nr=.6;k.nf=.03}th.push({z:o.z,r:k})}
 STREET3.houses=it;STREET3.things=th}
function drawStreet(c){M0=c.getTransform();c.lineCap='round';c.lineJoin='round';
 const g=(x1,y1,x2,y2,col)=>{c.fillStyle=col;const n=F/ZN,f=F/200,p=[[x1,y1,n],[x2,y2,n],[x2,y2,f],[x1,y1,f]];c.beginPath();p.forEach(([x,y,k],i)=>{const X=VX+(x-CX)*k,Y=HZ+(EY-y)*k;i?c.lineTo(X,Y):c.moveTo(X,Y)});c.closePath();c.fill()};
 c.globalAlpha=1;c.fillStyle=WALK;c.fillRect(-480,HZ,2560,900);
 g(-RD,0,RD,0,ROAD);g(RD,.15,RX,.15,WALK);g(LX,.15,-RD,.15,WALK);g(-RD,0,-RD,.15,PAPER);
 drawRec(c,STREET3.ground);
 for(const i of STREET3.houses){if(i.r.z1-CAMZ<ZN)continue;const d=i.z1-CAMZ,a=clamp((132-d)/22,0,1);if(a>0)drawRec(c,i.r,0,0,0,a)}}
/* one post, tree, plant or stand */
function drawThing(c,i){if(i.r.z1-CAMZ<ZN)return;const a=clamp((132.7-i.z+CAMZ)/22,0,1);if(a>0)drawRec(c,i.r,0,0,0,a)}
/* wires hang between fixed pairs of poles, in metres, like everything else */
function wire3(b,x1,y1,z1,x2,y2,z2,sag,m=.75){const sg=sag*Math.hypot(x1-x2,z1-z2)*.055,p=[],n=12;for(let i=0;i<=n;i++){const t=i/n;p.push([lerp(x1,x2,t),lerp(y1,y2,t)-sg*4*t*(1-t),lerp(z1,z2,t)])}b.poly(p,false,'none',{sw:m,hz:1,z:Math.min(z1,z2),far:120})}
let WIRES=null;
function buildWires(){WIRES=keep(b=>{for(const sd of[1,-1]){const ps=POLES.filter(p=>Math.sign(p.x)===sd);
  ps.forEach((a,i)=>{const c=ps[i+1];if(c){for(const o of[-.75,.02,.73])wire3(b,a.x+o,7.52,a.z,c.x+o,7.52,c.z,.55);wire3(b,a.x+.15,6.3,a.z,c.x+.15,6.3,c.z,.8)}const z=a.z+2.6,h=(sd>0?BR:BL).find(q=>q.z1<=z&&q.z2>=z);if(h&&h.type!=='site')wire3(b,a.x,6.6,a.z,(sd>0?RX:LX)+(h.type==='wall'?sd*3.2:0),h.type==='wall'?4.2:Math.min(h.h-.2,5),z,.25,.65)})}
 for(let i=0;i<12;i++){const A=POLES[i*2],B=POLES[i*2+1];if(!A||!B)continue;wire3(b,A.x-.75,7.52,A.z,B.x+.73,7.52,B.z,.7);wire3(b,A.x,6.3,A.z,B.x,6.3,B.z,.9)}
 bunting(b)},19)}
