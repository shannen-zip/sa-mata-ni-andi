/* Settings and people for scenes 6 to 10.
   Two kinds of drawing live here:
   - street actors (ACTS): placed in the walkable street by x and z. Each is drawn once per pose and kept, then only moved
   - full sets (SETS): the fish stall and the waiting shed, drawn once in screen space */

/* ---------- small shape helpers ---------- */
const bx=(b,x,y,w,h,fill,sw=2.4,o={})=>b.add(dPoly([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],o.amp==null?1.1:o.amp),fill,Object.assign({sw},o));
const bl_=(b,x,y,rx,ry,fill,sw=2.4,o={})=>b.add(dBlob(x,y,rx,ry,.05,Math.max(9,Math.min(16,Math.round((rx+ry)/14)))),fill,Object.assign({sw},o));
const ln=(b,pts,sw=2.4,stroke)=>b.add(dLine(pts,.6),'none',stroke?{sw,stroke}:{sw});
const cv=(b,pts,sw=2.4,stroke)=>b.add(dSmooth(pts,false),'none',stroke?{sw,stroke}:{sw});
const ORANGE='#E8833A',CONC='#CDB894',CONC_D='#A79884',WOOD='#B27744',NIGHT='#5B4637';

/* ---------- street people ---------- */
/* o: h, shirt, pants, skin, hair, arm (down|up|mic|hammer|wave|bag|point), hat, sit, mouth, long */
function folk(B,x,z,o={}){/* each shape stays its own path, so overlapping skin shapes do not cancel out */
 const b={add(d,f,q){B.add(d,f,q);B.o[B.o.length-1].key=''}};if(z-CAMZ<ZN+.5)return;const p=P(x+(o.dx||0),o.y==null?.15:o.y,z),s=p[2],X=p[0],Y=p[1],h=(o.h||1.6)*s,ob=Oz(z),w=.8,T=(o.t||0)*6.2832;
 const O=(e={})=>Object.assign({},ob,{sw:w},e),skin=o.skin||SKIN_N,hair=o.hair||INK,sh=o.shirt||MUST,pn=o.pants||INDIGO,L=(x1,y1,w1,x2,y2,w2,f,bend)=>b.add(dLimb(X+x1*h,Y-y1*h,w1*h,X+x2*h,Y-y2*h,w2*h,(bend||0)*h),f,O());
 if(o.y==null)b.add(dBlob(X+h*.06,Y,h*.2,h*.028,.1,7),INDIGO,{sw:0,fo:.25});
 if(o.sit){L(-.06,.3,.1,-.1,.03,.07,pn);L(.06,.3,.1,.1,.03,.07,pn)}
 else{L(-.055,.46,.1,-.065,.03,.075,pn);L(.055,.46,.1,.065,.03,.075,pn);b.add(dBlob(X-h*.075,Y-h*.012,h*.055,h*.02,.1,6),NIGHT,O());b.add(dBlob(X+h*.075,Y-h*.012,h*.055,h*.02,.1,6),NIGHT,O())}
 /* where the right hand is, and how it is held */
 const hit=Math.pow(.5+.5*Math.cos(T),1.6),up=.025*Math.sin(T);
 const armR=o.arm==='mic'?[.2,.63,.09,.77]:o.arm==='up'||o.arm==='wave'?[.23,.8,.25+up*1.6,.98]:o.arm==='hammer'?[.25,.8-.06*hit,.21+.09*hit,.97-.24*hit]:o.arm==='point'?[.24,.7,.36,.72]:o.arm==='tool'?[.2,.62,.06,.52]:[.17,.62,.17,.47];
 const arm=(x1,y1,x2,y2,x3,y3,pose,q={})=>limbHand(B,[X+x1*h,Y-y1*h],[X+x2*h,Y-y2*h],[X+x3*h,Y-y3*h],h*.054,h*.044,pose,Object.assign({fill:skin,sw:w,ln:w*.45,k:h*.00072,hz:1},q));
 const sleeve=(x1,y1,x2,y2)=>L(x1,y1,.07,lerp(x1,x2,.62),lerp(y1,y2,.62),.068,sh);
 if(o.arm==='tool')arm(-.13,.76,-.21,.62,-.1,.52,'grip');else arm(-.13,.76,-.17,.62,-.165,.47,'rest');sleeve(-.13,.76,-.17,.62);
 const body=()=>b.add(dSmooth([[X-h*.12,Y-h*.8],[X+h*.12,Y-h*.8],[X+h*.15,Y-h*.6],[X+h*.13,Y-h*(o.long?.3:.42)],[X-h*.13,Y-h*(o.long?.3:.42)],[X-h*.15,Y-h*.6]],true),sh,O());
 body();if(o.vest){b.add(dPoly([[X-h*.12,Y-h*.62],[X+h*.12,Y-h*.62],[X+h*.12,Y-h*.57],[X-h*.12,Y-h*.57]],.3),MUST_L,O({sw:w*.5}))}
 if(o.arm==='hammer'){const hx=X+armR[2]*h,hy=Y-(armR[3]+.03)*h,a=-.9+1.1*hit,c=Math.cos(a)*h,n=Math.sin(a)*h;b.add(dLine([[hx-c*.05,hy-n*.05],[hx+c*.15,hy+n*.15]],0),'none',O({sw:w*3.4}));b.add(dLine([[hx-c*.05,hy-n*.05],[hx+c*.15,hy+n*.15]],0),'none',O({sw:w*1.8,stroke:WOOD}));b.add(dPoly([[hx+c*.13+n*.055,hy+n*.13-c*.055],[hx+c*.18+n*.055,hy+n*.18-c*.055],[hx+c*.18-n*.055,hy+n*.18+c*.055],[hx+c*.13-n*.055,hy+n*.13+c*.055]],0),CONC_D,O())}
 if(o.arm==='bag'){b.add(dSmooth([[X+h*.13,Y-h*.38],[X+h*.17,Y-h*.45],[X+h*.21,Y-h*.38]],false),'none',O());b.add(dPoly([[X+h*.11,Y-h*.385],[X+h*.23,Y-h*.385],[X+h*.25,Y-h*.2],[X+h*.09,Y-h*.2]],.6),o.bag||PAPER,O())}
 const front=()=>{if(o.arm==='mic'){b.add(dLimb(X+.085*h,Y-.77*h,h*.018,X+.055*h,Y-.83*h,h*.018),NIGHT,O({sw:w*.7}));b.add(dBlob(X+.05*h,Y-.842*h,h*.02,h*.022,.05,8),INK,O({sw:w*.6}))}
  arm(.13,.76,...armR,o.arm==='up'||o.arm==='wave'?'open':o.arm==='hammer'||o.arm==='mic'||o.arm==='bag'?'grip':'rest',{flip:-1,turn:o.arm==='wave'?up*5:0});sleeve(.13,.76,armR[0],armR[1])};
 if(o.arm!=='mic')front();
 b.add(dLimb(X,Y-h*.8,h*.06,X,Y-h*.84,h*.06),skin,O());
 if(o.bun)b.add(dBlob(X,Y-h*1.0,h*.045,h*.035,.1,7),hair,O());
 b.add(dBlob(X,Y-h*.9,h*.085,h*.092,.04,10),skin,O());
 if(o.back)b.add(dBlob(X,Y-h*.91,h*.09,h*.092,.05,10),hair,O());
 else b.add(dSmooth([[X-h*.09,Y-h*.89],[X-h*.09,Y-h*.96],[X-h*.03,Y-h*1.01],[X+h*.05,Y-h*1.005],[X+h*.095,Y-h*.95],[X+h*.09,Y-h*.89],[X+h*.05,Y-h*.94],[X-h*.03,Y-h*.95]],true),hair,O());
 if(o.hat==='helmet'){b.add(dSmooth([[X-h*.105,Y-h*.925],[X-h*.09,Y-h*1.0],[X,Y-h*1.035],[X+h*.09,Y-h*1.0],[X+h*.105,Y-h*.925]],true),MUST,O());b.add(dLine([[X-h*.12,Y-h*.925],[X+h*.12,Y-h*.925]],.3),'none',O({sw:w*1.3}))}
 if(o.hat==='party'){b.add(dPoly([[X-h*.05,Y-h*.98],[X+h*.05,Y-h*.98],[X,Y-h*1.12]],.4),PINK,O());b.add(dBlob(X,Y-h*1.12,h*.016,h*.016,.1,6),MUST,O())}
 if(!o.back){for(const e of[-1,1])b.add(dBlob(X+e*h*.032,Y-h*.895,h*.009,h*.011,.05,6),INK,{sw:0});
  for(const e of[-1,1])b.add(dBlob(X+e*h*.055,Y-h*.868,h*.016,h*.01,.1,6),PINK,{sw:0,fo:.8});
  if(o.mouth==='open')b.add(dBlob(X,Y-h*.855,h*.017,h*(.0145+.004*Math.sin(T*2)),.08,8),'#8A3B2E',{sw:0});else b.add(dSmooth([[X-h*.022,Y-h*.858],[X,Y-h*.85],[X+h*.022,Y-h*.858]],false),'none',O({sw:w*.5}))}
 if(o.arm==='mic')front()}

/* ---------- actors in the street ---------- */
const ACTS=[];
/* m: n poses played over per seconds, and dx/dy for a slow sway */
const act=(z,f,m={})=>ACTS.push(Object.assign({z,f,n:1,per:1,k:[]},m));
const WAVE_M={n:16,per:1.3},TALK_M={n:8,per:.9},HIT_M={n:16,per:1.15};
/* cone, barrier, sign */
function cone(b,x,z){const p=P(x,.02,z),s=p[2],o=Oz(z);b.add(dPoly([[p[0]-s*.22,p[1]],[p[0]+s*.22,p[1]],[p[0]+s*.2,p[1]-s*.07],[p[0]-s*.2,p[1]-s*.07]],.6),ORANGE,o);b.add(dPoly([[p[0]-s*.14,p[1]-s*.07],[p[0]+s*.14,p[1]-s*.07],[p[0]+s*.03,p[1]-s*.62],[p[0]-s*.03,p[1]-s*.62]],.6),ORANGE,o);b.add(dPoly([[p[0]-s*.1,p[1]-s*.25],[p[0]+s*.1,p[1]-s*.25],[p[0]+s*.07,p[1]-s*.4],[p[0]-s*.07,p[1]-s*.4]],.4),PAPER,Object.assign({},o,{sw:o.sw*.6}))}
function barrier(b,x1,x2,z,y0=0){const o=Oz(z);for(const x of[x1+.25,x2-.35])qZ(b,z+.02,x,x+.1,y0,1.15+y0,WOOD,o);
 for(const y of[.45,.85]){qZ(b,z,x1,x2,y+y0,y+.26+y0,PAPER,o);const n=Math.round((x2-x1)/.45);for(let i=0;i<n;i+=2){const a=x1+(x2-x1)*i/n,c=x1+(x2-x1)*(i+1)/n,sl=.12;const q=[P(a+sl,y+.26+y0,z-.01),P(Math.min(x2,c+sl),y+.26+y0,z-.01),P(c,y+y0,z-.01),P(a,y+y0,z-.01)];b.add(dPoly(q,.5),ORANGE,Object.assign({},o,{sw:o.sw*.5}))}qZ(b,z-.02,x1,x2,y+y0,y+.26+y0,'none',o)}}
function board(b,x1,x2,y1,y2,z,fill,lines,col=INK){const o=Oz(z);for(const x of[x1+.15,x2-.25])qZ(b,z+.03,x,x+.1,0,y1+.1,WOOD,o);qZ(b,z,x1,x2,y1,y2,fill,o);const a=P(x1,y2,z),c=P(x2,y1,z),h=(c[1]-a[1])/lines.length;
 lines.forEach((t,i)=>b.text(t,(a[0]+c[0])/2,a[1]+h*(i+.52),h*.78,col,(c[0]-a[0])*.88))}

/* scene 4: banana cue on the grill, on the sidewalk just before the store */
act(64.7,(b,t)=>{const z=64.7,x=3.72,o=Oz(z),T=t*6.2832;folk(b,x+.45,z+.5,{shirt:INDIGO_L,h:1.55,pants:'#6E5A4A',bun:1,long:1,arm:'tool',t});
 for(const dx of[.06,.84])qZ(b,z+.05,x+dx,x+dx+.06,.15,.8,NIGHT,o);qZ(b,z,x,x+.96,.74,.95,'#6B5348',o);qZ(b,z-.02,x+.12,x+.84,.44,.68,PAPER,o);const p=P(x+.48,.56,z-.03);b.text('BANANA CUE',p[0],p[1],p[2]*.15,TERRA,p[2]*.66);
 for(let i=0;i<5;i++)for(let j=0;j<3;j++){const q=P(x+.14+i*.17,.99+j*.075,z+.02+j*.05);b.add(dBlob(q[0],q[1],q[2]*.055,q[2]*.04,.06,8),['#C97F2B','#D08A32','#BF7426'][(i+j)%3],Object.assign({},o,{sw:o.sw*.6}))}
 for(let i=0;i<4;i++){const u=(t+i/4)%1,q=P(x+(i%2?.82:.06)+(i%2?.1:-.16)*u+Math.sin(T+i*2)*.03,1.18+u*.85,z-.04);const w=q[2]*(.02+.03*u),h=q[2]*(.13+.1*u);b.add(dSmooth([[q[0],q[1]-h],[q[0]+w*2,q[1]-h*.4],[q[0]+w*.6,q[1]+h*.3],[q[0]+w,q[1]+h],[q[0]-w,q[1]+h*.4],[q[0]+w*.4,q[1]-h*.3]],true),'#FFFDF6',{sw:0,fo:.6*Math.sin(Math.PI*u)})}},{n:20,per:5});

/* scene 6: birthday tables on the sidewalk, videoke, building site next door */
const PARTY=104;
act(PARTY+7.8,b=>{const z=PARTY+7.8,o=Oz(z);for(const x of[2.75,4.65])qZ(b,z,x,x+.08,0,2.75,PAPER,o)});
act(PARTY+4.6,b=>{table(b,2.95,4.45,PARTY+4.6,INDIGO_L)});
act(PARTY+5.2,b=>{folk(b,3.2,PARTY+5.2,{shirt:SAGE,h:1.5});folk(b,4.15,PARTY+5.2,{shirt:TERRA,h:1.55,bun:1})});
act(PARTY+3.0,(b,t)=>{folk(b,2.7,PARTY+3,{shirt:MUST,h:1.7,pants:NIGHT,arm:'up',t})},WAVE_M);
act(PARTY+1.35,(b,t)=>{folk(b,3.05,PARTY+1.35,{shirt:'#C7B8E0',h:1.45,bun:1,hat:'party',mouth:'open',t});folk(b,3.72,PARTY+1.35,{shirt:PINK,h:1.55,long:1,arm:'wave',mouth:'open',t});folk(b,4.35,PARTY+1.35,{shirt:INDIGO_L,h:1.6,pants:NIGHT})},WAVE_M);
act(PARTY+.7,b=>table(b,2.85,4.55,PARTY+.7,PAPER,1));
act(PARTY+1.0,(b,t)=>{/* videoke machine and Manong Junjun */const z=PARTY+1,o=Oz(z);qZ(b,z,.85,1.6,.05,1.45,INDIGO,o);qZ(b,z-.01,.93,1.52,.95,1.38,t<.5?SAGE_L:MUST_L,o);qZ(b,z-.01,.93,1.52,.15,.55,NIGHT,o);
 for(const x of[1.08,1.37]){const p=P(x,.35,z-.02);b.add(dBlob(p[0],p[1],p[2]*.11,p[2]*.11,.06,9),CONC_D,o)}qZ(b,z,.8,1.65,1.48,1.8,MUST_L,o);const v=P(1.22,1.64,z);b.text('VIDEOKE',v[0],v[1],v[2]*.17,TERRA);const n=P(1.22,1.17,z-.02);b.text('♪ 98',n[0],n[1],n[2]*.2,INK,0,'system-ui')},{n:2,per:4});
act(PARTY+.35,(b,t)=>folk(b,2.3,PARTY+.35,{shirt:TERRA,h:1.65,pants:NIGHT,arm:'mic',mouth:'open',t}),{...TALK_M,dx:t=>Math.sin(t*2.2)*.03});
/* children playing on the road */
act(PARTY-.2,(b,t)=>folk(b,.1,PARTY-.2,{shirt:SAGE,h:1.05,pants:TERRA,arm:'up',mouth:'open',t}),{...WAVE_M,dx:t=>Math.sin(t*1.7)*.45});
act(PARTY+2.2,(b,t)=>folk(b,-.6,PARTY+2.2,{shirt:MUST,h:1.0,pants:INDIGO,arm:'wave',mouth:'open',t}),{...WAVE_M,dx:t=>Math.sin(t*1.5+1)*.4});
act(PARTY-.05,b=>{/* tent roof, name banner, balloons: drawn in front of the guests */const z1=PARTY-.05,z2=PARTY+7.9,o=Oz(z1);
 for(const x of[2.7,4.65])qZ(b,z1,x,x+.08,0,2.6,PAPER,o);
 qG(b,2.55,4.85,z1-.1,z2,2.62,INDIGO_L,Object.assign({},o,{fo:.9}));
 for(let i=0;i<8;i++)qZ(b,z1-.12,2.55+i*.2875,2.55+(i+1)*.2875,2.42,2.95,i%2?PAPER:TERRA,o);
 const a=P(2.68,2.38,z1-.13),c=P(4.72,1.98,z1-.13);b.add(dPoly([[a[0],a[1]],[c[0],a[1]],[c[0],c[1]],[a[0],c[1]]],1),MUST_L,o);b.text('HAPPY BIRTHDAY!',(a[0]+c[0])/2,(a[1]+c[1])/2,(c[1]-a[1])*.66,TERRA,(c[0]-a[0])*.86);
 [[2.6,2.2,TERRA],[2.42,2.42,MUST],[2.72,2.55,SAGE],[4.78,2.2,PINK],[4.6,2.5,INDIGO_L]].forEach(([x,y,col],i)=>{const p=P(x,y,z1-.15),s=p[2],d=s*.01*(i%2?1:-1);b.add(dSmooth([[p[0],p[1]+s*.14],[p[0]+d*3,p[1]+s*.4]],false),'none',Object.assign({},o,{sw:o.sw*.6}));b.add(dBlob(p[0]+d,p[1],s*.13,s*.16,.04,10),col,o)})});
function table(b,x1,x2,z,cloth,feast){const o=Oz(z);if(z-CAMZ<ZN+.3)return;qG(b,x1-.03,x2+.03,z-.05,z+.6,.95,cloth,o);qZ(b,z-.05,x1,x2,.35,.95,cloth,o);
 const n=7,w=(x2-x1)/n;for(let i=0;i<n;i++)qZ(b,z-.06,x1+i*w,x1+(i+.5)*w,.35,.95,i%2?TERRA_L:PINK,Object.assign({},o,{sw:0,fo:o.fo*.55}));
 const it=(x,f)=>{const p=P(x,.97,z);f(p[0],p[1],p[2])};
 it(x1+.3,(x,y,s)=>{b.add(dBlob(x,y-s*.03,s*.24,s*.07,.05,10),WOOD,o);b.add(dBlob(x,y-s*.07,s*.2,s*.06,.12,9),MUST_L,o);for(const d of[-.1,.02,.12])b.add(dBlob(x+d*s,y-s*.09,s*.03,s*.018,.1,6),d>0?SAGE:TERRA,{sw:0})});
 if(feast)it((x1+x2)/2,(x,y,s)=>{bx(b,x-s*.17,y-s*.2,s*.34,s*.2,PINK,1.6);bx(b,x-s*.12,y-s*.33,s*.24,s*.13,PAPER,1.6);for(const d of[-.06,0,.06]){ln(b,[[x+d*s,y-s*.33],[x+d*s,y-s*.42]],1.6);b.add(dBlob(x+d*s,y-s*.44,s*.014,s*.022,.1,6),MUST,{sw:1})}});
 it(x2-.3,(x,y,s)=>{for(const[d,c]of[[-.14,TERRA],[0,NIGHT],[.12,SAGE_D]]){bx(b,x+d*s-s*.035,y-s*.22,s*.07,s*.22,c,1.4);bx(b,x+d*s-s*.015,y-s*.3,s*.03,s*.08,c,1.2)}})}
/* the unfinished building beside the party (part of the cached street) */
function siteBuilding(b,bl,o){const x=RX,z1=bl.z1,z2=bl.z2;qX(b,x+2.4,z1,z2,0,6.6,'#D8C3A3',o);
 for(const y of[2.2,4.4,6.6]){qG(b,x,x+2.4,z1,z2,y,CONC_D,o);qX(b,x,z1,z2,y-.28,y,CONC,o)}
 for(let z=z1;z<=z2-.4;z+=(z2-z1-.4)/3){qX(b,x,z,z+.42,0,6.6,CONC,o);for(const d of[.06,.2,.34])l3(b,[x,6.6,z+d],[x,7.35,z+d],Object.assign({},o,{stroke:TERRA}))}
 for(let r=0;r<3;r++)qX(b,x+.1,z1+4.7,z1+8.6,r*.42,r*.42+.4,r%2?CONC:'#D8C3A3',o);
 for(let z=z1+.2;z<z2;z+=1.7){l3(b,[x-.5,.15,z],[x-.5,6.9,z],Object.assign({},o,{stroke:WOOD,sw:o.sw*1.4}));if(z+1.7<z2)l3(b,[x-.5,2.1,z],[x-.5,4.3,z+1.7],Object.assign({},o,{stroke:WOOD}))}
 for(const y of[2.1,4.3])qX(b,x-.55,z1+.1,z2-.2,y,y+.14,WOOD,o);
 qZ(b,z1,x-.05,x+2.4,0,2.2,SAGE_D,Object.assign({},o,{fo:o.fo*.8}))}
act(SITE1+1.6,(b,t)=>folk(b,4.4,SITE1+1.6,{y:2.28,shirt:ORANGE,vest:1,hat:'helmet',arm:'hammer',h:1.6,t}),HIT_M);
act(SITE1+5,(b,t)=>folk(b,4.4,SITE1+5,{y:4.48,shirt:MUST,hat:'helmet',arm:'hammer',h:1.6,t}),HIT_M);
act(SITE1+.4,b=>folk(b,.4,SITE1+.4,{shirt:ORANGE,vest:1,hat:'helmet',h:1.62,pants:NIGHT}),{dx:t=>Math.sin(t*.35)*.5});

/* scene 7: the closed corner. Andi and Nanay come along the left sidewalk, so the signs and the worker who waves are there too. */
const BLOCK=150;
act(BLOCK+6,b=>{const o=Oz(BLOCK+6);const p=P(.9,0,BLOCK+4.5),s=p[2];b.add(dSmooth([[p[0]-s*1.5,p[1]],[p[0]-s*.7,p[1]-s*.75],[p[0],p[1]-s*1.05],[p[0]+s*.8,p[1]-s*.6],[p[0]+s*1.5,p[1]]],true),CONC_D,o);for(let i=0;i<9;i++)b.add(dBlob(p[0]+(R()-.5)*s*1.8,p[1]-R()*s*.5,s*.07,s*.05,.2,6),CONC,{sw:1})});
act(BLOCK+5.9,b=>qG(b,-1.5,1.1,BLOCK+1.4,BLOCK+6,.01,'#7A5A44',Oz(BLOCK+2)));
act(BLOCK+2.2,b=>{/* jackhammer */const j=0,x=-.05;folk(b,x,BLOCK+2.2,{y:.02+j,shirt:ORANGE,vest:1,hat:'helmet',h:1.65,pants:NIGHT});const a=P(x-.28,.85+j,BLOCK+2.15),c=P(x-.28,0,BLOCK+2.15),s=a[2],o=Oz(BLOCK+2.1);
 bx(b,a[0]-s*.1,a[1],s*.2,s*.5,TERRA,1.6);ln(b,[[a[0]-s*.24,a[1]],[a[0]+s*.24,a[1]]],3.4);ln(b,[[a[0],a[1]+s*.5],[c[0],c[1]]],3.2,CONC_D);
 for(let i=0;i<5;i++)b.add(dBlob(c[0]+(R()-.5)*s*.8,c[1]-R()*s*.3,s*.06,s*.04,.2,6),CONC,{sw:1.2,so:.7})},{dy:t=>Math.sin(t*30)*.006});
act(BLOCK+1.2,(b,t)=>folk(b,1.55,BLOCK+1.2,{shirt:ORANGE,vest:1,hat:'helmet',h:1.6,arm:'hammer',pants:INDIGO,t}),HIT_M);
act(BLOCK,b=>{barrier(b,-4.4,-1.6,BLOCK,.05);barrier(b,-1.4,1.5,BLOCK);barrier(b,1.7,4.7,BLOCK,.1)});
act(BLOCK-.05,b=>{board(b,-4.4,-2.5,1.35,2.3,BLOCK-.05,MUST,['BAWAL','DUMAAN']);board(b,-1.05,.8,1.75,2.5,BLOCK-.05,ORANGE,['ROAD UNDER','REPAIR'],PAPER)});
act(BLOCK-1.1,b=>{for(const x of[-1.15,.5,2.2])cone(b,x,BLOCK-1.1)});
act(BLOCK-.9,(b,t)=>folk(b,-1.85,BLOCK-.9,{shirt:ORANGE,vest:1,hat:'helmet',h:1.65,arm:'up',mouth:'open',pants:NIGHT,t}),WAVE_M);
/* on the way there: cones along the left curb, and a small sign that says what is ahead */
for(const z of[124,128.5,133,137.5,142])act(z,b=>cone(b,-2.3,z));
act(135,b=>board(b,-2.5,-1.3,.62,1.2,135,ORANGE,['ROAD UNDER','REPAIR'],PAPER));

/* scene 8: the market gate and its crowd */
const GATE=222;
const FISHZ=GATE+14;
/* inside: floor, side walls, back wall, and the fish stall they are walking to */
act(GATE+17.4,b=>{const z=GATE+17.4,o=Oz(z);qZ(b,z,-13,14,0,7,'#A8805A',o);for(let r=0;r<4;r++)for(let i=0;i<20;i++)qZ(b,z-.05,-9+i*.95,-8.35+i*.95,.6+r*1.3,1.4+r*1.3,SACH[(i*3+r*2)%6],Object.assign({},o,{sw:o.sw*.7}))});
act(GATE+17.3,b=>{const o=Oz(GATE+8);qG(b,-5,5.4,GATE+.1,GATE+17.2,.012,'#C9B79A',Object.assign({},o,{sw:0}));for(let i=0;i<9;i++)l3(b,[-5,.014,GATE+1+i*1.9],[5.4,.014,GATE+1+i*1.9],Object.assign({},o,{sw:o.sw*.5,so:.5}));for(const[x,z,k]of[[-.9,GATE+5,1],[.9,GATE+9.5,1.3],[-.3,GATE+12,.9]])flat3(b,Array.from({length:12},(_,i)=>{const a=i/12*6.2832;return[x+Math.cos(a)*.6*k,.016,z+Math.sin(a)*.7*k]}),'#B4C6C8',Object.assign({},o,{sw:o.sw*.5,so:.5}));
 qX(b,-5,GATE+.2,GATE+17.2,0,4.6,'#97C7B3',o);qX(b,5.4,GATE+.2,GATE+17.2,0,4.6,'#97C7B3',o)});
act(FISHZ+2.4,b=>{const z=FISHZ+2.4,o=Oz(z),t=Object.assign({},o,{sw:o.sw*.45,stroke:'#A9C6BC'});qZ(b,z,-2.6,3.3,0,3.6,'#D5E3DA',o);for(let x=-2.3;x<3.2;x+=.45)l3(b,[x,.6,z-.01],[x,3.5,z-.01],t);for(let y=.9;y<3.5;y+=.4)l3(b,[-2.6,y,z-.01],[3.3,y,z-.01],t);
 for(const[x,c]of[[-1.9,'#8FA9B5'],[-1.55,'#C9A79C'],[-1.2,'#8FA9B5']]){const p=P(x,1.75,z-.2);fish(b,p[0],p[1],p[2]*.0033,c,PAPER,-Math.PI/2)}});
act(FISHZ+1.3,b=>{folk(b,-.8,FISHZ+1.3,{shirt:'#79B8A6',h:1.62,bun:1});const p=P(-.8,.95,FISHZ+1.28),s=p[2];b.add(dPoly([[p[0]-s*.17,p[1]-s*.28],[p[0]+s*.17,p[1]-s*.28],[p[0]+s*.21,p[1]+s*.3],[p[0]-s*.21,p[1]+s*.3]],.6),PAPER,Oz(FISHZ+1.28))});
act(FISHZ,b=>{const z=FISHZ,o=Oz(z);flat3(b,[[-2.4,.95,z+.95],[2.9,.95,z+.95],[2.9,.6,z],[-2.4,.6,z]],'#E4F0EF',o);qZ(b,z,-2.4,2.9,0,.6,'#F6F1E4',o);
 for(let r=0;r<2;r++)for(let i=0;i<9;i++){const p=P(-2+i*.54+r*.2,.84-r*.14,z+.55-r*.35),k=[['#8FA9B5','#E8EEF0'],['#C98A7C','#F3D3C6'],['#6E8E9C','#DCE6E8']][(i/3)|0];fish(b,p[0],p[1],p[2]*.0031,k[0],k[1],-.1)}});
act(FISHZ-.2,b=>{const z=FISHZ-.2,o=Oz(z);for(const x of[-2.6,3])qZ(b,z,x,x+.1,0,3.1,WOOD,o);for(let i=0;i<14;i++)qZ(b,z-.05,-2.7+i*.421,-2.7+(i+1)*.421,2.78,3.15,i%2?'#FFFDF4':INDIGO,o);
 for(const x of[-.35,1.05])l3(b,[x,2.8,z],[x,2.5,z],o);qZ(b,z-.02,-.5,1.2,2.02,2.52,PAPER,o);const p=P(.35,2.27,z-.03);b.text('ISDAAN',p[0],p[1],p[2]*.42,'#2E6A6B',p[2]*1.5)});
for(const[x,c,d]of[[-3.4,TERRA,0],[-2.1,SAGE,1],[-.8,INDIGO_L,2],[.5,MUST,3],[1.7,PINK,4],[3,PAPER,5]])act(GATE+4+d*.02,b=>folk(b,x,GATE+4+d*.02,{shirt:c,h:1.5+(d%3)*.08,back:d%2,arm:d%2?'bag':'down'}),{near:1,dx:()=>makeWay(x,GATE+4)});
act(GATE,b=>{const z=GATE,o=Oz(z);
 qZ(b,z,-9,-4.4,0,5.4,'#97C7B3',o);qZ(b,z,5.2,10,0,5.4,'#97C7B3',o);qZ(b,z,-9,10,4.0,5.6,'#E9806A',o);
 for(const x of[-4.6,-.1,4.9])qZ(b,z-.05,x,x+.45,0,4.1,PAPER,o);
 qZ(b,z-.1,-9.3,10.3,5.6,5.95,'#C4553D',o);const q=[P(-3.4,5.95,z-.1),P(4.1,5.95,z-.1),P(.35,7.4,z-.1)];b.add(dPoly(q,1),'#F2C14E',o);
 const a=P(-3.2,5.35,z-.12),c=P(3.9,4.2,z-.12);b.add(dPoly([[a[0],a[1]],[c[0],a[1]],[c[0],c[1]],[a[0],c[1]]],1),PAPER,o);b.text('PALENGKE',(a[0]+c[0])/2,(a[1]+c[1])/2,(c[1]-a[1])*.86,TERRA);
 for(let i=0;i<5;i++){const x=-3.6+i*1.95;l3(b,[x,4,z-.2],[x,3.35,z-.2],o);const p=P(x,3.22,z-.2),s=p[2];b.add(dBlob(p[0],p[1],s*.3,s*.3,.05,10),'#FFE9A8',{sw:0,fo:.55});b.add(dBlob(p[0],p[1],s*.13,s*.15,.05,9),'#FFF3CC',o)}});
/* two rows of stalls with bright cloth roofs, narrowing the way in */
const FRUIT=[MUST,TERRA,SAGE,ORANGE,'#C7B8E0',SAGE_D];
function stall(b,side,z,i){const x1=side<0?-4.4:2.35,x2=side<0?-1.75:4.75,o=Oz(z);if(z-CAMZ<ZN+.4)return;
 qZ(b,z,x1,x2,.05,.72,[WOOD,TERRA,INDIGO][i%3],o);const n=4,w=(x2-x1)/n;
 for(let k=0;k<n;k++){qZ(b,z-.02,x1+k*w+.04,x1+(k+1)*w-.04,.62,.86,WOOD,Object.assign({},o,{sw:o.sw*.7}));const c=FRUIT[(k+i*2)%6];for(let r=0;r<2;r++)for(let m=0;m<4-r;m++){const p=P(x1+k*w+.13+m*.14+r*.07,.92+r*.11,z-.03);b.add(dBlob(p[0],p[1],p[2]*.075,p[2]*.07,.08,7),c,Object.assign({},o,{sw:o.sw*.6}))}}
 for(const x of[x1+.05,x2-.12])qZ(b,z,x,x+.07,.7,2.5,PAPER,o)}
function awning(b,side,z,i){const x1=side<0?-4.6:2.15,x2=side<0?-1.55:4.9,o=Oz(z);if(z-CAMZ<ZN+.4)return;qG(b,x1,x2,z-.6,z+2.1,2.55,'#FFFDF4',o);const n=9,w=(x2-x1)/n;
 for(let k=0;k<n;k++){const a=P(x1+k*w,2.62,z-.6),c=P(x1+(k+1)*w,2.62,z-.6),e=a[2]*.3;b.add(dSmooth([[a[0],a[1]],[c[0],c[1]],[c[0],c[1]+e*.8],[(a[0]+c[0])/2,a[1]+e*1.15],[a[0],a[1]+e*.8]],true),k%2?'#FFFDF4':[TERRA,INDIGO,SAGE][i%3],o)}}
[0,1,2].forEach(i=>{const z=GATE-6.2+i*2.6;for(const sd of[-1,1]){act(z,b=>stall(b,sd,z,i+(sd>0?1:0)));act(z-.61,b=>awning(b,sd,z,i+(sd>0?1:0)));
 act(z+.7,(b,t)=>folk(b,sd<0?-3.1:3.5,z+.7,{shirt:[PINK,SAGE,MUST][(i+(sd>0?1:0))%3],h:1.52,bun:1,arm:i===0?'wave':'down',mouth:i===0?'open':0,t}),i===0?WAVE_M:{})}});
[0,1,2,3].forEach(i=>{const z=GATE+2.6+i*2.7;for(const sd of[-1,1]){const q=i+(sd>0?2:3);act(z,b=>stall(b,sd,z,q));act(z-.61,b=>awning(b,sd,z,q));act(z+.7,(b,t)=>folk(b,sd<0?-3.1:3.5,z+.7,{shirt:[MUST,PINK,SAGE,INDIGO_L][q%4],h:1.52,bun:q%2,arm:i%2?'wave':'down',mouth:i%2?'open':0,t}),i%2?WAVE_M:{})}});
/* The way through the crowd: [z, x]. Andi and Nanay follow it as they walk, and whoever is about to be bumped takes a small step aside. */
const WAY=[[210,.8],[214.6,.8],[217.7,-.5],[219.2,.25],[221.6,1],[223.6,.7],[226,-.15],[228.4,-.75],[230.6,.45],[232.4,.45],[240,.35]];
function wayX(z){let i=0;while(i<WAY.length-2&&z>WAY[i+1][0])i++;const g=j=>WAY[clamp(j,0,WAY.length-1)],[z1,x1]=g(i),[z2,x2]=g(i+1),t=clamp((z-z1)/(z2-z1),0,1),m1=(x2-g(i-1)[1])/(z2-g(i-1)[0]||1),m2=(g(i+2)[1]-x1)/(g(i+2)[0]-z1||1),h=z2-z1,u=t*t,v=u*t;return(2*v-3*u+1)*x1+(v-2*u+t)*h*m1+(-2*v+3*u)*x2+(v-u)*h*m2}
function makeWay(x,z){if(!S.path)return 0;const f=eio(clamp((5.5-(z-V.z))/3,0,1)),g=x-wayX(z),need=.8;return Math.abs(g)<need?((g<0?-need:need)-g)*f:0}
const CROWD=[[-1.2,-5.6,TERRA,0,1.6],[1.55,-5.1,INDIGO_L,1,1.55],[.2,-4.2,SAGE,1,1.68],[-.7,-3.1,MUST,0,1.5],[1.1,-2.6,PINK,0,1.58],[-1.35,-2.0,'#C7B8E0',1,1.62],[.45,-1.3,PAPER,0,1.7],[1.6,-.7,TERRA,1,1.5],[-.4,-.4,INDIGO,1,1.64],
 [1.35,6.2,SAGE,0,1.6],[-1.5,7.3,PINK,1,1.55],[.1,8.3,INDIGO_L,1,1.66],[1.5,9.4,MUST,0,1.52],[-1.25,10.2,TERRA,0,1.6],[-.25,11,'#C7B8E0',0,1.5]];
CROWD.forEach(([x,dz,c,back,h],i)=>act(GATE+dz,(b,t)=>{folk(b,x,GATE+dz,{shirt:c,h,back,pants:i%2?NIGHT:INDIGO,bun:i%3===0,arm:i%2?'bag':'down',bag:i%4===1?SAGE_L:PAPER,mouth:i%3===0?'open':0,t})},{...(i%3===0?TALK_M:{}),near:1,dx:t=>Math.sin(t*.9+i*1.7)*.12-(dz<0?S.shade*(1.1+(i%3)*.25):0)+makeWay(x,GATE+dz)}));

/* keep every pose of every actor, then draw the ones in view, far to near */
function buildActs(){ACTS.sort((a,z)=>z.z-a.z);for(const a of ACTS)for(let i=0;i<a.n;i++){a.k[i]=keep(b=>a.f(b,i/a.n),Math.round(a.z*91)+3);if(a.near)a.k[i].nr=.42}}
function drawAct(c,a){const d=a.z-CAMZ;if(d>92||a.k[0].z1-CAMZ<ZN)return;const t=RM?0:S.gt,i=a.n>1?Math.floor((t/a.per+a.z*.37)%1*a.n):0;drawRec(c,a.k[i],a.dx?a.dx(t):0,a.dy?a.dy(t):0,0,clamp((92-d)/16,0,1))}
/* Everything that stands in the street, strictly from far to near: posts and trees, people, cones, barriers and signs, and
   whatever is driving by. Both lists are already sorted, so this only walks along them together. That way a cone further on
   goes behind a post and never in front of it. */
function drawThings(c){const T=STREET3.things,M=[];if(J.on)M.push([J.z,drawJeep]);if(TR.on)M.push([TR.z,drawTrike]);M.sort((a,b)=>b[0]-a[0]);let i=0,j=0,m=0;
 for(;;){const a=i<T.length?T[i].z:-1e9,b=j<ACTS.length?ACTS[j].z:-1e9,d=m<M.length?M[m][0]:-1e9;if(a<-1e8&&b<-1e8&&d<-1e8)return;if(d>=a&&d>=b)M[m++][1](c);else if(a>=b)drawThing(c,T[i++]);else drawAct(c,ACTS[j++])}}

/* ---------- full sets ---------- */
const SBOX={x0:-560,y0:-420,w:2720,h:1620};
/* side view of a jeepney, 760 wide, wheels drawn separately so they can turn */
function jeepSide(b,x,y,col,sign,k=1){const q=(px,py)=>[x+px*k,y+py*k],pl=(pts,f,sw=2.4)=>b.add(dPoly(pts.map(p=>q(...p)),1*k),f,{sw:sw*Math.max(.55,k)}),bb=(px,py,rx,ry,f,sw=2.2)=>b.add(dBlob(...q(px,py),rx*k,ry*k,.05,10),f,{sw:sw*Math.max(.55,k)});
 pl([[-20,-250],[560,-250],[560,-60],[-20,-60]],col.body);pl([[560,-150],[700,-138],[716,-60],[560,-60]],col.hood);pl([[560,-250],[590,-246],[640,-148],[560,-150]],GLASS);
 pl([[-34,-272],[596,-272],[604,-248],[-34,-248]],col.roof);
 for(let i=0;i<5;i++){pl([[16+i*104,-228],[104+i*104,-228],[104+i*104,-150],[16+i*104,-150]],GLASS,2);if(i!==2){const c=[SAGE,TERRA,INDIGO,PINK,MUST][i];bb(60+i*104,-168,26,20,c,1.8);bb(60+i*104,-196,17,19,SKIN_N,1.8);b.add(dSmooth([[43,-198],[46,-214],[62,-219],[77,-211],[78,-197]].map(p=>q(p[0]+i*104,p[1])),true),INK,{sw:1.2*k})}}
 pl([[-20,-146],[560,-146],[560,-132],[-20,-132]],col.a,1.8);pl([[-20,-126],[560,-126],[560,-116],[-20,-116]],col.b,1.6);
 for(let i=0;i<6;i++)pl([[24+i*92,-106],[70+i*92,-106],[84+i*92,-76],[38+i*92,-76]],i%2?col.a:col.b,1.6);
 pl([[572,-128],[690,-120],[694,-108],[572,-114]],col.a,1.6);bb(706,-98,13,17,MUST_L);pl([[694,-74],[738,-72],[738,-54],[694,-54]],PAPER);pl([[-46,-76],[-18,-76],[-18,-56],[-46,-56]],PAPER);
 b.add(dSmooth([[628,-146],[634,-172],[650,-182],[662,-174],[652,-166],[654,-144]].map(p=>q(...p)),true),PAPER,{sw:1.8*Math.max(.55,k)});
 pl([[170,-298],[380,-298],[380,-272],[170,-272]],PAPER,2);b.text(sign,...q(275,-284),24*k,TERRA);
 for(const wx of[92,612])bb(wx,-52,64,58,NIGHT,0)}
function wheel(c,x,y,r,a){c.save();c.translate(x,y);c.lineWidth=Math.max(3,r*.1);c.strokeStyle=INK;c.fillStyle='#4A3A32';c.beginPath();c.arc(0,0,r,0,6.3);c.fill();c.stroke();c.fillStyle=PAPER;c.beginPath();c.arc(0,0,r*.5,0,6.3);c.fill();c.stroke();c.rotate(a);c.beginPath();for(let i=0;i<3;i++){const t=i/3*Math.PI;c.moveTo(Math.cos(t)*r*.5,Math.sin(t)*r*.5);c.lineTo(-Math.cos(t)*r*.5,-Math.sin(t)*r*.5)}c.stroke();c.fillStyle=TERRA;c.beginPath();c.arc(0,0,r*.16,0,6.3);c.fill();c.restore()}
const JCOL=[{body:TERRA,hood:PAPER,roof:INDIGO,a:MUST,b:SAGE,sign:'CUBAO'},{body:'#3E8686',hood:MUST_L,roof:TERRA,a:MUST,b:PAPER,sign:'QUIAPO'},{body:MUST,hood:PAPER,roof:SAGE_D,a:TERRA,b:INDIGO,sign:'BACLARAN'},{body:INDIGO,hood:INDIGO_L,roof:MUST,a:PAPER,b:TERRA,sign:'DIVISORIA'}];

function fish(b,x,y,s,col,belly,rot=0){const c=Math.cos(rot),n=Math.sin(rot),q=(px,py)=>[x+(px*c-py*n)*s,y+(px*n+py*c)*s];
 b.add(dSmooth([[62,0],[96,-26],[88,0],[96,26]].map(p=>q(...p)),true),col,{sw:2});b.add(dSmooth([[-70,2],[-44,-22],[4,-30],[48,-14],[68,0],[46,13],[2,24],[-46,18]].map(p=>q(...p)),true),col,{sw:2.2});
 b.add(dSmooth([[-58,10],[-20,14],[30,10],[8,21],[-40,18]].map(p=>q(...p)),true),belly,{sw:0});b.add(dBlob(...q(-48,-3),5.5*s,5.5*s,.05,8),PAPER,{sw:1.4});b.add(dBlob(...q(-48,-3),2.2*s,2.2*s,.05,6),INK,{sw:0});
 b.add(dSmooth([q(-32,-16),q(-25,0),q(-32,14)],false),'none',{sw:1.6});for(const k of[-6,14,32])b.add(dSmooth([q(k,-10),q(k+6,0),q(k,8)],false),'none',{sw:1.1,so:.6})}
/* scene 9: fish stall. The counter is at Andi's eye level. */
function isdaBd(){R=rng(1209);const b=new Bd(),x0=-560,w=2720;
 bx(b,x0,-420,w,1620,'#D5E3DA',0);for(let x=x0;x<x0+w;x+=92)ln(b,[[x,-220],[x,560]],1,'#A9C6BC');for(let y=-150;y<560;y+=78)ln(b,[[x0,y],[x0+w,y]],1,'#A9C6BC');
 bx(b,x0,-440,w,340,WOOD);for(let i=0;i<21;i++)b.add(dSmooth([[x0+i*132,-100],[x0+(i+1)*132,-100],[x0+(i+1)*132,-46],[x0+(i+.5)*132,-24],[x0+i*132,-46]],true),i%2?'#FFFDF4':INDIGO,{sw:2.4});
 bx(b,560,18,470,104,PAPER);b.text('ISDAAN',795,72,92,'#2E6A6B');ln(b,[[620,18],[620,-34]]);ln(b,[[970,18],[970,-34]]);
 for(const x of[60,470,1180,1640]){ln(b,[[x,-40],[x,60]],2.6);b.add(dBlob(x,128,96,88,.04,14),'#FFE9A8',{sw:0,fo:.45});b.add(dPoly([[x-26,60],[x+26,60],[x+58,104],[x-58,104]],1),TERRA,{sw:2.4});b.add(dBlob(x,122,26,24,.04,10),'#FFF3CC',{sw:2.4})}
 /* hanging fish and a price card */
 for(const[x,c]of[[190,'#8FA9B5'],[262,'#C9A79C'],[334,'#8FA9B5']]){ln(b,[[x,-30],[x,232]],1.8);fish(b,x,300,.95,c,PAPER,-Math.PI/2)}
 return b}
function isdaFrontBd(){R=rng(1210);const b=new Bd(),x0=-560,w=2720;
 bx(b,x0,900,w,320,'#B7A998',0);for(let i=0;i<9;i++)b.add(dBlob(x0+180+i*300,980+(i%2)*60,120,20,.1,10),INDIGO_L,{sw:0,fo:.6});
 /* counter: white tile face, sloping ice bed */
 bx(b,x0,640,1700,300,'#F6F1E4');for(let x=x0;x<1140;x+=96)ln(b,[[x,650],[x,936]],1.2,'#CFC3AE');for(const y of[736,832])ln(b,[[x0,y],[1138,y]],1.2,'#CFC3AE');
 b.add(dPoly([[x0,470],[1080,470],[1140,640],[x0,640]],1.4),'#E4F0EF',{sw:2.6});
 for(let i=0;i<120;i++)b.add(dPoly([[x0+20+R()*1590,480+R()*145]].flatMap(([x,y])=>[[x,y],[x+18,y-6],[x+24,y+9],[x+5,y+13]]),.6),R()<.5?'#FFFFFF':'#C5DDDD',{sw:.8,so:.5});
 const kinds=[['#8FA9B5','#E8EEF0'],['#C98A7C','#F3D3C6'],['#6E8E9C','#DCE6E8']];
 for(let r=0;r<2;r++)for(let i=0;i<9;i++){const k=kinds[Math.floor(((i+9)%9)/3)];fish(b,x0+190+i*172+r*62,520+r*70,.95,k[0],k[1],-.12+(R()-.5)*.1)}
 for(const[x,t]of[[-150,'BANGUS'],[250,'TILAPIA'],[860,'GALUNGGONG']]){ln(b,[[x,470],[x,610]],2.4,WOOD);bx(b,x-92,414,184,60,MUST_L);b.text(t,x,445,33,INK,168)}
 /* blue tub on the wet floor */
 b.add(dPoly([[-90,860],[250,860],[214,1010],[-54,1010]],1.4),'#4F87A8',{sw:2.6});b.add(dBlob(80,860,170,24,.04,14),'#C5DDDD',{sw:2.6});fish(b,40,846,.8,'#8FA9B5',PAPER,.1);fish(b,130,850,.8,'#C98A7C',PAPER,-.1);
 return b}
/* hanging scale, swings a little */
function scaleBd(){R=rng(1211);const b=new Bd();ln(b,[[0,-420],[0,-96]],3);bl_(b,0,0,96,98,TERRA);bl_(b,0,0,76,78,PAPER,2);for(let i=0;i<12;i++){const a=i/12*6.283;ln(b,[[Math.cos(a)*62,Math.sin(a)*63],[Math.cos(a)*71,Math.sin(a)*72]],1.8)}ln(b,[[0,0],[34,-44]],3,TERRA);bl_(b,0,0,8,8,INK,0);
 for(const d of[-1,1])ln(b,[[d*30,94],[d*118,206]],2);b.add(dSmooth([[-140,204],[140,204],[108,246],[0,262],[-108,246]],true),CONC,{sw:2.6});fish(b,0,196,1.05,'#8FA9B5',PAPER,.05);return b}
const tinderaOps=s=>KIT.guest('tao',{TOP:'#79B8A6',PANTS:'#6E5A4A'},{apron:'#FFF9EE'},s),
 bataOps=(s,o)=>KIT.guest('kid',{SHIRT:'#5B9BC4',SHORTS:'#B9533A'},Object.assign({short:1},o),s);
/* Andi's hands on a tray lid, driving the pretend jeep */
function driveArt(seed){R=rng(seed);const b=new Bd();
 b.add(dBlob(800,800,232,138,.03,18),INDIGO,{sw:2.8});b.add(dBlob(800,800,184,100,.03,16),INDIGO_L,{sw:2.2});for(const x of[634,966])b.add(dLine([[800+(x<800?-50:50),796],[x,792]],.6),'none',{sw:4});b.add(dBlob(800,796,52,32,.05,11),TERRA,{sw:2.4});
 for(const m of[-1,1]){const q=limbHand(b,[800+m*330,1080],[800+m*318,930],[800+m*234,822],96,70,'grip',{flip:-m,k:1.06,turn:m*.42}).q;b.add(cuffD(q,96,150,34),MUST,{sw:2.6})}return b}

/* ---------- scene 4: Nanay and Andi face the sari-sari store. Tita Baby is inside, behind her counter. ---------- */
const TB={x:770,win:[380,1110,196,606]};   // where she stands, and the opening of the store
function snackPack(b,x,y,w,h,c,k){b.add(dSmooth([[x-w,y-h],[x,y-h*1.06],[x+w,y-h],[x+w*.92,y],[x+w,y+h],[x,y+h*1.05],[x-w,y+h],[x-w*.92,y]],true),c,{sw:2.2});b.o[b.o.length-1].key='';ln(b,[[x-w*.9,y-h*.7],[x+w*.9,y-h*.7]],1.2);b.add(dBlob(x,y+h*.1,w*.6,h*.5,.05,10),k?PAPER:MUST_L,{sw:1.5});b.o[b.o.length-1].key='';b.add(dBlob(x,y+h*.1,w*.26,h*.22,.06,8),k?ORANGE:'#D98E2B',{sw:1.2});b.o[b.o.length-1].key=''}
function tindahanBd(){R=rng(1701);const b=new Bd(),col=[TERRA,MUST,INDIGO,SAGE,PINK,'#8E6BB0'];
 bx(b,340,120,820,560,'#9A745C',0);bx(b,340,120,820,70,'#82604B',0);
 /* shelves full of goods */
 for(const[y,s]of[[318,0],[430,1],[545,2]]){let x=364;const q=rng(1710+s);while(x<1110){const t=q(),c=col[(q()*6)|0];
   if(t<.34){bx(b,x,y-66,34,66,c,2);b.o[b.o.length-1].key='';bx(b,x,y-48,34,26,PAPER,1.6);x+=42}
   else if(t<.62){b.add(dSmooth([[x+3,y],[x+2,y-46],[x+10,y-62],[x+11,y-80],[x+23,y-80],[x+24,y-62],[x+32,y-46],[x+31,y]],true),c,{sw:2});b.o[b.o.length-1].key='';bx(b,x+4,y-40,26,20,MUST_L,1.4);x+=42}
   else{const w=50+q()*20;bx(b,x,y-52,w,52,c,2);b.o[b.o.length-1].key='';ln(b,[[x+8,y-34],[x+w-8,y-34]],3,PAPER);ln(b,[[x+8,y-22],[x+w*.6,y-22]],3,PAPER);x+=w+8}}
  bx(b,348,y,790,13,WOOD,2.2)}
 return b}
function tindahanFrontBd(){R=rng(1702);const b=new Bd(),[x1,x2,y1,y2]=TB.win,L=-560,col=[TERRA,MUST,INDIGO,SAGE,PINK,'#8E6BB0'];
 /* the wall around the opening */
 for(const[x,y,w,h]of[[L,-420,x1-L,1330],[x1,-420,x2-x1,y1+420],[x1,y2,x2-x1,304],[x2,-420,82,1330]])bx(b,x,y,w,h,'#F4E3BE',0);
 for(let y=230;y<900;y+=58)ln(b,[[L,y],[x1,y]],1.1,'#DCC798');
 for(const l of[[[x2+82,-420],[x2+82,900]]])ln(b,l,2.6);
 bx(b,x1-18,y1-10,20,y2-y1+14,WOOD,2.4);bx(b,x2-2,y1-10,20,y2-y1+14,WOOD,2.4);
 /* strips of snack packs hang from the front of the store, on both sides of Tita Baby */
 for(const[x,n,s]of[[430,4,0],[506,3,1],[1000,3,2],[1068,4,3]]){ln(b,[[x,y1-20],[x,y1+n*76]],2.2);for(let i=0;i<n;i++)snackPack(b,x,y1+46+i*76,30,33,col[(s*2+i)%6],(i+s)%2)}
 /* roof edge and sign */
 bx(b,L,-440,2720,470,'#A9B7B4',0);for(let x=L;x<2160;x+=34)ln(b,[[x,-440],[x,26]],1.5,'#86979A');bx(b,L,26,2720,14,WOOD,2.4);
 for(let i=0;i<12;i++){const x=x1-68+i*73;b.add(dSmooth([[x,136],[x+73,136],[x+73,184],[x+36.5,212],[x,184]],true),i%2?PAPER:TERRA,{sw:2.4});b.o[b.o.length-1].key=''}bx(b,x1-72,122,884,18,'#C4553D',2.4);
 bx(b,492,18,560,98,TERRA);b.text('TINDAHAN NI BABY',772,68,70,PAPER,524);
 /* the counter, with a jar of candy and a dish of coins */
 bx(b,x1-34,y2+30,x2-x1+68,270,'#E9806A');for(let x=x1+40;x<x2+20;x+=92)ln(b,[[x,y2+40],[x,y2+292]],1.4,'#B65A47');bx(b,x1-34,y2+66,x2-x1+68,24,MUST_L,2);
 bx(b,x1-46,y2-4,x2-x1+92,38,WOOD);
 b.add(dSmooth([[398,y2-2],[394,y2-74],[406,y2-88],[472,y2-88],[484,y2-74],[480,y2-2]],true),'#D9ECEA',{sw:2.4});const q=rng(1720);for(let i=0;i<16;i++){b.add(dBlob(412+(i%5)*14+q()*4,y2-12-((i/5)|0)*15,8,7,.08,8),col[i%6],{sw:1.4});b.o[b.o.length-1].key=''}bx(b,400,y2-104,78,18,TERRA,2.2);
 b.add(dSmooth([[474,y2-14],[568,y2-14],[556,y2+4],[486,y2+4]],true),'#BCD0D6',{sw:2.2});for(const[x,y]of[[496,-18],[518,-22],[540,-18],[528,-16],[508,-15]]){b.add(dBlob(x,y2+y,10,6,.05,10),MUST,{sw:1.6});b.o[b.o.length-1].key=''}
 /* the street on the right, where banana cue is grilled */
 bx(b,x2+82,-420,1300,1240,'#A9CDBB',0);bx(b,x2+440,250,150,190,GLASS,2.4);bx(b,x2+428,236,174,14,WOOD,2);ln(b,[[x2+515,250],[x2+515,440]],2);ln(b,[[x2+440,345],[x2+590,345]],2);
 bx(b,x2+82,700,1300,40,TERRA,0);bx(b,L,860,2720,360,WALK,2.4);bx(b,x2+82,740,1300,122,WALK,0);ln(b,[[x2+82,740],[2160,740]],2.2);
 return b}
/* the grill: bananas on sticks over glowing charcoal. Coals and smoke move, so they are drawn live. */
const GR={x0:1206,x1:1486,y0:548,y1:634};
function ihawBd(){R=rng(1703);const b=new Bd(),{x0,x1,y0,y1}=GR,w=x1-x0;
 for(const x of[x0+26,x1-34]){b.add(dLimb(x+6,y1+30,9,x+(x<1400?-4:14),884,8),NIGHT,{sw:2.4});b.o[b.o.length-1].key=''}ln(b,[[x0+22,790],[x1-20,790]],5,NIGHT);
 b.add(dPoly([[x0+22,y0],[x1-22,y0],[x1,y1],[x0,y1]],1),'#4B3A33',{sw:2.6});return b}
function ihawFrontBd(){R=rng(1704);const b=new Bd(),{x0,x1,y0,y1}=GR,w=x1-x0;
 for(let i=0;i<=13;i++){const u=i/13;ln(b,[[x0+24+u*(w-48),y0+3],[x0+2+u*(w-4),y1-3]],2,'#8D8078')}
 for(let i=0;i<5;i++)saba(b,x0+44+i*47,y0-4,y1+34,i);
 b.add(dPoly([[x0-4,y1-6],[x1+4,y1-6],[x1-8,y1+52],[x0+8,y1+52]],1),'#6B5348',{sw:2.6});for(let i=0;i<7;i++)b.add(dBlob(x0+38+i*34,y1+26,5,5,.05,8),NIGHT,{sw:1.4});
 bx(b,x0+18,y1+64,w-36,62,PAPER);b.text('BANANA CUE',(x0+x1)/2,y1+97,46,TERRA,w-58);return b}
/* one stick of banana cue: three pieces glazed with brown sugar */
function saba(b,x,y1,y2,s=0){const n=(d,f,o)=>{b.add(d,f,o);b.o[b.o.length-1].key=''},h=(y2-y1)*.7;n(dLimb(x,y1+h*.5,4,x+1,y2,4),'#E3C08A',{sw:1.8});
 for(let i=0;i<3;i++){const y=y1+14+i*h/3,W=17;n(dSmooth([[x-W,y-9],[x-4,y-14],[x+W-2,y-9],[x+W,y+6],[x+3,y+13],[x-W+1,y+8]],true),['#C97F2B','#D08A32','#BF7426'][(i+s)%3],{sw:2.2});n(dSmooth([[x-10,y-5],[x-1,y-8],[x+9,y-5]],false),'none',{sw:2.6,stroke:'#F0BE6A'});n(dLine([[x-9,y+4],[x+8,y+5]],.4),'none',{sw:2,stroke:'#7E4518'})}}
/* someone buying: a small child at the end of the counter, next to the banana cue, seen from behind */
function suki(){const s0=[CAMZ,CX,EY];CAMZ=0;CX=0;EY=1.05;R=rng(1705);const b=new Bd();folk(b,.98,2.363,{h:.96,y:-.28,shirt:'#7FA9D8',pants:'#6E5A4A',back:1,arm:'up',t:.1});[CAMZ,CX,EY]=s0;return b}
/* the woven fan that keeps the charcoal glowing */
function pamaypayArt(){R=rng(1706);const b=new Bd();b.add(dLimb(0,8,9,0,-40,8),WOOD,{sw:2.4});b.add(dSmooth([[0,-34],[-40,-58],[-52,-100],[-30,-138],[0,-148],[30,-138],[52,-100],[40,-58]],true),MUST_L,{sw:2.6});for(let i=-3;i<=3;i++)ln(b,[[i*6,-44],[i*13,-134+Math.abs(i)*7]],1.6,'#C98B52');for(const y of[-70,-94,-118])ln(b,[[-44+Math.abs(y+96)*.3,y],[44-Math.abs(y+96)*.3,y]],1.6,'#C98B52');return b}
/* Tita Baby's own measures: head and shoulders follow how far she leans over the counter */
function titaAt(){const l=eio(clamp(S.lean,0,1)),k=lerp(.265,.325,l);return{k,x:TB.x+HW(Math.sin(S.gt*.9))*2,y:lerp(382,372,l)+HW(Math.sin(S.gt*1.5))*1.6,l}}
function titaBody(c){const t=titaAt();put(c,TFACE,t.x,t.y,t.k)}
/* both of her arms, from the shoulders to the fingertips. At rest the forearms lie on the counter, hands together. The arm on
   the right also waves, comes toward Andi's face (reach), goes to Andi's cheek (kurot, the rest is in js/pinch.js), or is held out for a mano. */
const TPOSE={rest:{h:[62,0],e:[158,184],k:.5,w:37,turn:0},wave:{h:[192,66],e:[176,176],k:.56,w:37,turn:.04},reach:{h:[186,122],e:[176,214],k:1.12,w:52,turn:.06},low:{h:[130,190],e:[176,140],k:.8,w:46,turn:-.2},kurot:{h:[250,112],e:[186,176],k:.7,w:44,turn:.1},mano:{h:[196,184],e:[164,154],k:.74,w:45,turn:.16}};
function titaArm(c,m,st){const t=titaAt(),s=t.k/.265,A=[t.x+m*300*1.24*t.k,t.y+300*1.56*t.k],p=TPOSE,top0=596-t.y,mix={h:[p.rest.h[0],top0],e:[p.rest.e[0],top0-24],k:p.rest.k,w:p.rest.w,turn:0};let pose='rest',top=.5;
 for(const q of['wave','reach','kurot','mano']){const u=eio(clamp(st[q]||0,0,1));if(u<=0)continue;const g=p[q==='kurot'&&S.tall?'low':q];for(const f of['h','e'])for(const i of[0,1])mix[f][i]=lerp(mix[f][i],g[f][i],u);for(const f of['k','w','turn'])mix[f]=lerp(mix[f],g[f],u);if(u>top*.5){pose={wave:'open',reach:'open',kurot:'pinch',mano:'mano'}[q];top=u}}
 const wv=pose==='open'&&!(st.reach>.02)?HW(Math.sin(S.gt*5.2)):0;
 const H=[t.x+m*(mix.h[0]+wv*11),t.y+mix.h[1]+(pose==='pinch'?HW(Math.sin(S.gt*2.1))*4:0)],E=[t.x+m*mix.e[0],t.y+mix.e[1]];
 const b=new Bd(),L=limbHand(b,A,E,H,44*s,mix.w,pose,{sw:2.5,ln:1.7,k:mix.k,flip:pose==='open'||pose==='pinch'?m:-m,turn:m*(mix.turn+wv*.16),spread:.13}),q=L.q;
 /* the puffed sleeve */
 const[,,dx,dy]=q[1];b.add(dLimb(A[0]-dx*12,A[1]-dy*12,70*s,A[0]+dx*36*s,A[1]+dy*36*s,64*s),PINK,{sw:2.5});b.draw(c);if(m>0)TIP=L.m(-6,-150)}
let TIP=[0,0];   // the fingertips of her right hand on the screen
function drawTindahan(c,hx,hy){const t=HW(S.gt);
 c.save();c.translate(hx*.86,hy*.86);blit(c,'tind');c.restore();
 c.save();c.translate(hx,hy);titaBody(c);blit(c,'tindF');drawIhaw(c,t);titaArm(c,-1,{});const out=S.reach>=.02||S.kurot>=.02||S.mano>=.02;if(!out)titaArm(c,1,{wave:S.tw});SA.suki.draw(c,1);if(out)titaArm(c,1,{wave:S.tw,reach:S.reach,kurot:S.kurot,mano:S.mano});
 c.restore()}
/* the vendor, the glowing coals and the smoke */
function drawIhaw(c,t){const{x0,x1,y0,y1}=GR,X=(x0+x1)/2-4;put(c,SA.ihaw,X,800,1.16);SA.ihawB.draw(c,1);
 c.save();for(let i=0;i<11;i++){const x=x0+34+i*21.5,y=y0+30+(i*37%44);c.globalAlpha=1;c.fillStyle='#E8642E';c.beginPath();c.ellipse(x,y,12,8,0,0,6.3);c.fill();c.globalAlpha=.35+.35*Math.sin(t*1.9+i*1.7);c.fillStyle='#FFC65A';c.beginPath();c.ellipse(x,y,7,4.5,0,0,6.3);c.fill()}c.restore();
 SA.ihawF.draw(c,1);
 /* one hand turns a stick, the other fans the coals */
 const b=new Bd(),k=1.16,A=[X-84,y0-84],B=[X+84,y0-84],hA=[x0+92+Math.sin(t*1.1)*5,y0-10],hB=[x1-14+Math.sin(t*3.1)*7,y0-14+Math.cos(t*3.1)*4],o={fill:SKIN_N,sw:2.5,ln:1.7};
 c.save();c.translate(hB[0]+4,hB[1]-14);c.rotate(.14+Math.sin(t*3.1)*.17);SA.pay.draw(c,1);c.restore();
 for(const[a,h,m]of[[A,hA,-1],[B,hB,1]]){const q=limbHand(b,a,[a[0]+m*38,(a[1]+h[1])/2+16],h,52,42,'grip',{...o,k:.62,flip:-m}).q;b.add(cuffD(q,58,20,46),INDIGO_L,{sw:2.5})}b.draw(c);
 /* soft smoke, on both sides of the vendor's face */
 for(const m of[0,1])haze(c,'#FFFDF6',.85,6,HW(t*.1)+m*.08,(u,i)=>[x0+(m?236:44)+(m?30:-46)*u+Math.sin(t*.6+i*1.9)*10,y0-8-u*250,24+48*u,Math.sin(Math.PI*u)])}

/* ---------- between scenes 9 and 10: the fruit stall next to the fish stall ---------- */
/* one hand of bananas ("piling"). The stem is at 0,0 and the fruit hangs about 215 down. */
function piling(b,x,y,k=1,seed=1,rot=0,green=0){const r=rng(seed),c=Math.cos(rot)*k,n=Math.sin(rot)*k,q=(a,e)=>[x+a*c-e*n,y+a*n+e*c],sw=2.6*clamp(k*1.1,.5,1.1),col=green?'#C9CF5A':'#F6CB3C',dk=green?'#A3AE45':'#DDA62A',add=(p,f,w,o={})=>{b.add(dSmooth(p.map(v=>q(...v)),o.open?false:true),f,{sw:w,...o});b.o[b.o.length-1].key=''};
 for(const[t,l]of[[-1,.86],[1,.86],[-.66,.95],[.66,.95],[-.33,1],[.33,1],[0,1.02]]){const e=(r()-.5)*8,P0=[t*20,6],P1=[t*150+e,70],P2=[t*118+e,205*l],L=[],Q=[],M=[];
  for(let i=0;i<=8;i++){const u=i/8,v=1-u,X=v*v*P0[0]+2*v*u*P1[0]+u*u*P2[0],Y=v*v*P0[1]+2*v*u*P1[1]+u*u*P2[1],dx=2*v*(P1[0]-P0[0])+2*u*(P2[0]-P1[0]),dy=2*v*(P1[1]-P0[1])+2*u*(P2[1]-P1[1]),m=Math.hypot(dx,dy),w=[7,11,17,21,23,22.5,20,14,7][i];L.push([X+dy/m*w,Y-dx/m*w]);Q.push([X-dy/m*w,Y+dx/m*w]);M.push([X+dy/m*w*.25*(t<0?1:-1),Y-dx/m*w*.25*(t<0?1:-1)])}
  add([...L,...Q.reverse()],col,sw);add(M.slice(2,8),'none',sw*.55,{open:1,stroke:dk});const T=P2,g=(P2[0]-P1[0])/200;add([[T[0]-6,T[1]-5],[T[0]+6,T[1]-5],[T[0]+5+g*9,T[1]+9],[T[0]-5+g*9,T[1]+9]],BROWN,sw*.6)}
 add([[-30,16],[-24,-8],[-13,-20],[-10,-46],[11,-48],[13,-20],[25,-8],[30,16],[0,28]],green?'#8E9A4A':'#B98A3A',sw)}
function sagingBd(){R=rng(1610);const b=new Bd(),x0=-210,w=2380;
 bx(b,x0,-420,w,1620,'#F3DFB4',0);for(let y=-150;y<560;y+=66)ln(b,[[x0,y],[x0+w,y]],1.1,'#DEC38C');
 bx(b,x0,-440,w,340,WOOD);for(let i=0;i<18;i++)b.add(dSmooth([[x0+i*132,-100],[x0+(i+1)*132,-100],[x0+(i+1)*132,-46],[x0+(i+.5)*132,-24],[x0+i*132,-46]],true),i%2?'#FFFDF4':SAGE,{sw:2.4});
 /* a pole with whole hands of bananas hanging from it */
 bx(b,x0,16,w,16,BROWN,2.2);
 [[-60,64,.9,1],[96,70,1,0],[262,66,.95,0],[424,72,.86,1],[1226,66,.92,1],[1384,72,1,0],[1550,66,.95,0],[1720,70,.9,1],[1890,66,1,0]].forEach(([x,y,k,g],i)=>{ln(b,[[x,26],[x,y-34*k]],3);piling(b,x,y,k,40+i,(i%2?1:-1)*.04,g)});
 bx(b,560,42,470,100,PAPER);b.text('PRUTASAN',795,94,86,SAGE_D,430);ln(b,[[620,42],[620,24]]);ln(b,[[970,42],[970,24]]);
 for(const x of[700,1130]){ln(b,[[x,-40],[x,-8]],2.6)}
 bx(b,x0-30,-100,64,1200,'#79B8A6');
 return b}
function sagingFrontBd(){R=rng(1611);const b=new Bd(),x0=-210,w=2380;
 bx(b,x0,900,w,320,'#B7A998',0);
 bx(b,x0,640,w,300,'#C98B52');for(let x=x0+90;x<x0+w;x+=150)ln(b,[[x,650],[x,936]],1.4,'#9C6536');bx(b,x0,640,w,22,'#E0A86C',2);
 b.add(dPoly([[x0,482],[x0+w,482],[x0+w,640],[x0,640]],1.4),'#CFE0B4',{sw:2.6});
 /* fruit in crates; the middle is all bananas */
 const crate=(x,wd,f)=>{f();bx(b,x,586,wd,60,WOOD,2.4);ln(b,[[x+6,616],[x+wd-6,616]],1.4)},heap=(x,wd,rx,ry,c,leaf)=>{for(let r=0;r<3;r++){const n=Math.floor((wd-30)/(rx*1.9))-r;for(let i=0;i<n;i++){b.add(dBlob(x+wd/2+(i-(n-1)/2)*rx*1.92,576-r*ry*1.5,rx,ry,.04,11),c,{sw:2.2});b.o[b.o.length-1].key='';if(leaf)b.add(dBlob(x+wd/2+(i-(n-1)/2)*rx*1.92,576-r*ry*1.5-ry*.7,5,4,.1,6),BROWN,{sw:1})}}};
 crate(-190,250,()=>heap(-190,250,30,24,MUST,0));crate(80,250,()=>heap(80,250,25,25,'#8DB255',1));
 crate(1130,250,()=>heap(1130,250,25,25,ORANGE,1));crate(1400,250,()=>heap(1400,250,31,25,MUST_L,0));crate(1670,250,()=>heap(1670,250,25,25,TERRA,1));
 for(const[x,k,s,g]of[[410,.62,71,0],[520,.64,72,0],[960,.6,75,1],[1062,.6,76,1]])piling(b,x,492,k,s,(s%2?.06:-.05),g);
 bx(b,344,600,762,46,WOOD,2.4);
 for(const[x,t]of[[205,'DALANDAN'],[1255,'ORANGE'],[-60,'MANGGA']]){ln(b,[[x,500],[x,560]],2.4,WOOD);bx(b,x-86,446,172,56,MUST_L);b.text(t,x,475,31,INK,156)}
 bx(b,642,618,190,54,MUST_L);b.text('LAKATAN',737,646,34,INK,170);
 return b}
/* the bunch Andi gets, the peso bill, and two hands that hold it from the sides */
const pilingArt=()=>{const b=new Bd();piling(b,0,0,1,9);return b};
function billArt(){R=rng(1613);const b=new Bd();b.add(dPoly([[-74,-38],[74,-40],[76,36],[-73,38]],1),'#E9B0A2',{sw:2.4});b.add(dPoly([[-62,-27],[62,-29],[63,25],[-61,27]],.8),'none',{sw:1.4});b.add(dBlob(-24,0,19,21,.04,11),PAPER,{sw:1.6});b.text('₱',30,2,42,INK,0,'Andika');return b}
function holdHandsArt(){const b=new Bd();for(const m of[-1,1]){const q=limbHand(b,[m*330,520],[m*318,340],[m*150,168],98,72,'grip',{flip:-m,k:1.02,turn:m*.62}).q;b.add(cuffD(q,98,60,90),MUST,{sw:2.6})}return b}
/* the shopping bag on the bench. The bananas are drawn between its back and its front. */
function benchBagArt(){R=rng(1614);const b=new Bd();
 b.add(dPoly([[-128,96],[128,92],[142,400],[-140,404]],2),MUST_L,{sw:2.8});b.add(dPoly([[-133,170],[133,164],[134,192],[-134,198]],1.2),TERRA,{sw:2.2});b.add(dPoly([[-134,208],[134,202],[135,216],[-135,222]],1),SAGE,{sw:1.8});
 for(let y=116;y<390;y+=26)for(let x=-112;x<=112;x+=24){if(y>158&&y<230)continue;const j=(R()-.5)*3;b.add(dLine([[x-5+j,y-5],[x+5+j,y+5]],.3)+dLine([[x+5+j,y-5],[x-5+j,y+5]],.3),'none',{sw:1.3,so:.6})}
 b.add(dSmooth([[-84,150],[-80,40],[0,-24],[80,40],[84,146]],false),'none',{sw:9});b.add(dSmooth([[-84,150],[-80,40],[0,-24],[80,40],[84,146]],false),'none',{sw:5,stroke:BROWN});return b}
function benchBagBackArt(){R=rng(1615);const b=new Bd();b.add(dPoly([[-120,82],[120,80],[128,130],[-128,132]],1.4),'#D9AE3F',{sw:2.6});
 /* what else they bought: leafy greens and the fish in paper */
 for(const[x,y,a]of[[-88,58,-.5],[-62,34,-.2],[-104,86,-.8]])b.add(dBlob(x,y,20,44,.08,9,a),SAGE,{sw:2.2});
 b.add(dPoly([[70,110],[58,30],[118,22],[116,112]],1.4),PAPER,{sw:2.4});b.add(dSmooth([[86,26],[70,-8],[90,4],[108,-12],[104,24]],true),'#8FA9B5',{sw:2.2});return b}
/* where the bunch is: S.give brings it from the counter to Andi, S.inbag puts it in the bag */
const HOLDX=()=>S.set==='shed'?(S.tall?800:760):S.tall?700:650,BAGAT=()=>S.tall?[800,668,.56]:[1392,560,.8];
function drawSaging(c,hx,hy){c.save();c.translate(hx*.8,hy*.8);blit(c,'saging');put(c,SA.prut,1010,880,1.42);c.restore();
 c.save();c.translate(hx,hy);blit(c,'sagingF');
 if(S.give<=0)put(c,SA.piling,737,470,.66,-.03);c.restore();
 /* a hint of light on it while Andi asks for it */
 if(S.want>.01){c.save();c.globalAlpha=S.want;c.translate(737+hx,528+hy);line(c,11,INK);for(const p of[0,1]){c.lineWidth=p?6:12;c.strokeStyle=p?MUST_L:INK;c.beginPath();for(let i=0;i<14;i++){const a=i/14*6.2832,q=1+.04*Math.sin(HW(S.gt)*2.4+i);if(Math.sin(a)>.4)continue;/* keep the price sign readable */c.moveTo(Math.cos(a)*138*q,Math.sin(a)*112*q);c.lineTo(Math.cos(a)*(168+i%2*16)*q,Math.sin(a)*(138+i%2*14)*q)}c.stroke()}c.restore()}
 const g=S.give,bu=bunchAt();
 /* Nanay pays */
 if(S.pay>.01){const e=eio(S.pay),b=new Bd(),H=[lerp(-120,650,e)+hx,lerp(300,452,e)+hy];if(S.paid<.99){c.save();c.globalAlpha=1-S.paid;put(c,SA.bill,H[0]+104,H[1]+8,.95,-.08);c.restore()}limbHand(b,[H[0]-900,H[1]-190],[H[0]-430,H[1]-20],H,80,70,'grip',{fill:SKIN_N,sw:2.9,k:1.02,turn:0,flip:1});b.draw(c)}
 /* the vendor hands it over */
 if(g>0&&g<1){const b=new Bd(),A=[934+hx*.8,470+hy*.8],k=clamp((g-.72)/.28,0,1),H=[lerp(bu[0]+26,900+hx,eio(k)),lerp(bu[1]-30,560+hy,eio(k))];limbHand(b,A,elbow(A,H,40),H,58,48,'grip',{fill:SKIN_N,sw:2.6,k:.78,flip:1,turn:-.5});b.add(dBlob(A[0]+6,A[1]+2,34,36,.04,11),'#5F8F6B',{sw:2.6});b.draw(c)}}
function bunchAt(){const g=S.give,u=eio(clamp(g,0,1)),from=S.set==='shed'?[HOLDX(),470]:[737,470],to=[HOLDX(),S.tall?500:452];return[lerp(from[0],to[0],u),lerp(from[1],to[1],u)-Math.sin(Math.PI*u)*130,lerp(.66,1,u)]}
/* the bunch in Andi's hands, and later in the bag */
function drawBunch(c,layer){const n=S.inbag,h=eio(clamp(S.hold,0,1)),k=S.tall?.8:1;if(S.give<=0)return;
 const a=bunchAt(),g=BAGAT(),u=eio(clamp(n/.72,0,1)),d=eio(clamp((n-.72)/.28,0,1)),x=lerp(a[0],g[0],u),y=lerp(lerp(a[1],g[1]-150*g[2],u),g[1]-6*g[2],d),z=lerp(a[2]*k,g[2]*.92,u);
 if((n>.72)===(layer==='bag'))put(c,SA.piling,x,y+(n>0?0:HW(Math.sin(S.gt*1.5))*3),z,Math.sin(u*Math.PI)*.12);
 if(layer!=='bag'&&h>.01){c.save();c.translate(x,y+(1-h)*560+u*620);c.scale(k,k);SA.hold.draw(c,1);c.restore()}}
function drawBag(c){const g=BAGAT();put(c,SA.bagB,g[0],g[1],g[2]);if(S.inbag>.72)drawBunch(c,'bag');put(c,SA.bagF,g[0],g[1],g[2])}

/* scene 10: inside the waiting shed, looking out at the road */
function shedBd(){const o=KIT.gateBg(true),b=new Bd();R=rng(1310);bx(b,-560,-420,2720,1100,SKYC,0);b.o=b.o.concat(o.filter(()=>true));
 for(const[x,col,h]of[[-540,'#97C7B3',290],[-250,CORAL_,250],[1590,MUST,300],[1860,'#BCD08A',270]]){bx(b,x,560-h,270,h,col);b.add(dPoly([[x-18,560-h],[x+288,560-h],[x+135,480-h]],1.2),'#C4553D',{sw:2.5});bx(b,x+40,610-h,80,80,GLASS,2);bx(b,x+158,610-h,80,80,GLASS,2)}
 bx(b,-560,560,2720,90,WALK);bx(b,-560,646,2720,560,ROAD);for(let x=-540;x<2160;x+=180)bx(b,x,770,90,14,PAPER,0);
 return b}
const CORAL_='#E9806A';
function shedFrontBd(){R=rng(1311);const b=new Bd();
 bx(b,-560,-440,2720,430,WOOD);for(let x=-540;x<2160;x+=150)ln(b,[[x,-430],[x+8,-14]],1.8);bx(b,-560,-16,2720,44,'#C4553D');
 bx(b,540,24,520,84,PAPER);b.text('WAITING SHED',800,67,66,'#2E6A6B',490);
 for(const x of[96,1420]){bx(b,x,26,74,1000,'#79B8A6');bx(b,x-10,850,94,60,'#3E8686');bx(b,x+10,300,54,120,MUST_L,2)}
 b.add(dPoly([[-560,900],[2160,900],[2160,1220],[-560,1220]],1.2),'#D8C3A3',{sw:2.6});ln(b,[[-560,930],[2160,930]],1.4);
 return b}
/* one raised hand with fingers, for happy flapping */
function flapArt(){const b=new Bd(),q=limbHand(b,[0,430],[8,240],[0,70],82,62,'open',{spread:.17,k:1,flip:1}).q;b.add(cuffD(q,84,60,120),MUST,{sw:2.6});return b}
/* Andi's favourite toy: a small jeepney held in both hands */
function toyJeepArt(seed){R=rng(seed);const b=new Bd();jeepSide(b,-238,96,JCOL[0],'ANDI',.68);return b}
function toyHandsArt(){const b=new Bd();
 for(const m of[-1,1]){const q=limbHand(b,[m*440,430],[m*400,230],[m*276,82],100,74,'grip',{flip:-m,k:1.06,turn:m*.45}).q;b.add(cuffD(q,100,60,70),MUST,{sw:2.6})}return b}
/* first-then card for scene 7 */
function unaTaposArt(seed){R=rng(seed);const b=new Bd(),c=STORY.scenes.daan.A.card;
 b.add(dPoly([[-400,-190],[400,-196],[404,196],[-398,190]],2),PAPER,{sw:3});bx(b,-376,-170,366,340,'#E3EDD3',2.4);bx(b,14,-170,366,340,'#FBE0AE',2.4);
 b.text('UNA',-193,-134,54,SAGE_D);b.text('TAPOS',197,-134,54,TERRA);
 /* street corner with a turning arrow */
 b.add(dPoly([[-290,92],[-222,92],[-222,20],[-70,20],[-70,-44],[-290,-44]],1.4),ROAD,{sw:2.4});b.add(dLine([[-256,80],[-256,-12],[-128,-12]],.6),'none',{sw:6,stroke:TERRA});b.add(dPoly([[-134,-38],[-90,-12],[-134,14]],.8),TERRA,{sw:2});
 bx(b,-190,40,96,52,'#97C7B3',2);b.add(dPoly([[-200,40],[-84,40],[-142,8]],.8),'#C4553D',{sw:2});
 /* market and a bunch of bananas */
 bx(b,46,-24,170,116,'#97C7B3');for(let i=0;i<5;i++)bx(b,40+i*36.4,-52,36.4,36,i%2?PAPER:TERRA,2);bx(b,98,24,66,68,NIGHT,2);b.text('PALENGKE',131,2,25,PAPER,150);
 for(const r of[0,1,2])b.add(dSmooth([[284,-40],[250+r*22,-8],[244+r*28,42],[262+r*30,72],[280+r*28,66],[270+r*26,34],[276+r*18,-4],[300,-34]],true),MUST,{sw:2.4});b.add(dBlob(292,-42,13,11,.1,7),BROWN,{sw:2});
 b.text(c.una,-193,132,31,INK,340,'Andika');b.text(c.tapos,197,132,31,INK,340,'Andika');
 return b}

/* ---------- caches and live drawing for the sets ---------- */
const SETC={},SA={drive:[],flap:[],toy:[],hands:[],ft:[],tind:[],bata:{}};let SCALE;
function buildSets(){SETC.K=K;for(const[k,f]of[['tind',tindahanBd],['tindF',tindahanFrontBd],['isda',isdaBd],['isdaF',isdaFrontBd],['saging',sagingBd],['sagingF',sagingFrontBd],['shed',shedBd],['shedF',shedFrontBd]]){SETC[k]=SETC[k]&&SETC[k].w===K?SETC[k]:{C:mkC(SBOX),w:K};toCache(SETC[k].C,SBOX,f())}
 SETC.jeeps=JCOL.map((c,i)=>{const box={x0:-60,y0:-310,w:810,h:330},C=mkC(box);R=rng(1400+i);const b=new Bd();jeepSide(b,0,0,c,c.sign);toCache(C,box,b);return{C,box}})}
function buildSetArt(){for(const i of[0]){SA.drive[i]=driveArt(1501+i);SA.flap[i]=flapArt(1511+i);SA.toy[i]=toyJeepArt(1521+i);SA.hands[i]=toyHandsArt(1531+i);SA.ft[i]=unaTaposArt(1541+i);SA.tind[i]=opsBd(tinderaOps(1551+i*777));
  for(const[k,o]of[['front',{mouth:'smile'}],['ask',{mouth:'open',arms:'reach'}],['para',{mouth:'open',arms:'para'}],['sad',{eyes:'down',mouth:'tight'}]])(SA.bata[k]||(SA.bata[k]=[]))[i]=opsBd(bataOps(1561+i*777,o))}
 SCALE=scaleBd();SA.piling=pilingArt();SA.bill=billArt();SA.hold=holdHandsArt();SA.bagF=benchBagArt();SA.bagB=benchBagBackArt();SA.suki=suki();SA.ihawB=ihawBd();SA.ihawF=ihawFrontBd();SA.pay=pamaypayArt();SA.ihaw=opsBd(KIT.guest('tao',{TOP:INDIGO_L,PANTS:'#6E5A4A'},{apron:'#FFF9EE'},2441));SA.prut=opsBd(KIT.guest('tao',{TOP:'#5F8F6B',PANTS:'#6E5A4A'},{apron:'#F6E3B4'},2333))}
const blit=(c,k)=>c.drawImage(SETC[k].C,SBOX.x0,SBOX.y0,SBOX.w,SBOX.h);
function put(c,b,x,y,k,r=0){c.save();c.translate(x,y);if(r)c.rotate(r);c.scale(k,k);b.draw(c,1);c.restore()}
function drawSet(c,hx,hy){const bo=0,step=S.gt;
 if(S.set==='saging'){drawSaging(c,hx,hy);return}
 if(S.set==='tindahan'){drawTindahan(c,hx,hy);return}
 if(S.set==='isda'){/* S.row: the two stalls stand side by side, and Andi and Nanay move along from one to the other */if(S.row>0){drawSaging(c,hx+(1-S.row)*1720,hy+Math.sin(S.bob)*3);if(S.row>=1)return;c.save();c.beginPath();c.rect(-900,-900,900+(1-S.row)*1720+hx*.8-206,3000);c.clip()}{const h0=hx;hx-=S.row*1720;c.save();c.translate(hx*.8,hy*.8);blit(c,'isda');put(c,SA.tind[bo],500,880,1.42);put(c,SCALE,1010,250,.92,Math.sin(step*1.6)*.02);c.restore();
  c.save();c.translate(hx,hy);blit(c,'isdaF');if(S.kid>.01)put(c,SA.bata[S.kidPose][bo],lerp(1900,1290,eio(S.kid)),900+(S.kidPose==='para'?Math.abs(Math.sin(step*5))*-14:0),1.72);c.restore();hx=h0}if(S.row>0)c.restore()}
 else{c.save();c.translate(hx*.75,hy*.75);blit(c,'shed');c.restore();
  c.save();c.translate(hx*.9,hy*.9);for(const j of S.jeeps){const g=SETC.jeeps[j.i],y=812+Math.sin(S.gt*9+j.i)*1.2;c.save();c.translate(j.x+345,y);c.scale(j.k||1,j.k||1);c.drawImage(g.C,g.box.x0-345,g.box.y0,g.box.w,g.box.h);wheel(c,92-345,-46,50,j.x/50);wheel(c,612-345,-46,50,j.x/50);c.restore()}c.restore();
  c.save();c.translate(hx,hy);blit(c,'shedF');c.restore()}}
function drawSetHands(c){const bo=0;
 if(S.set==='shed')drawBag(c);if(S.set==='saging'||S.set==='shed'&&S.inbag<=.72||S.hold>.01)drawBunch(c);
 if(S.flap>.01){const a=Math.sin(S.gt*15)*.2,y=lerp(1250,690,eio(S.flap));const hx=S.tall?195:400;put(c,SA.flap[bo],800-hx,y,1.05,-.12+a);c.save();c.translate(800+hx,y);c.scale(-1,1);put(c,SA.flap[bo],0,0,1.05,-.12+a);c.restore()}
 if(S.drive>.01){c.save();c.translate(800,655+(1-eio(S.drive))*500);c.rotate(Math.sin(S.gt*3)*.14);c.translate(-800,-800);SA.drive[bo].draw(c,1);c.restore()}}
function drawToy(c){const bo=0,y=1240-S.toy*675;c.save();c.translate(Math.min(800,VIS[1]-285),y);SA.toy[bo].draw(c,1);for(const wx of[92,612])wheel(c,-238+wx*.68,96-50*.68,38,S.wheel);if(S.toyHeld>.01){c.translate(0,(1-S.toyHeld)*420);SA.hands[bo].draw(c,1)}c.restore()}
