const $=id=>document.getElementById(id);
const INK='#3A2A22',PAPER='#FFF9EE',TERRA='#D9603F',TERRA_L='#F3C9AE',INDIGO='#40609A',INDIGO_L='#B9CBE8',MUST='#F2BE2E',MUST_L='#FBE3A0',SAGE='#7FAE63',SAGE_D='#4F8C5A',SAGE_L='#D4E3B6',PINK='#F0A3A0',BROWN='#A86B35',SKIN_N='#D99E6E',SKIN_A='#D99E6E',GLASS='#CBE5E4',ROAD='#B9AC9A',WALK='#E9D7BA',SKYC='#BFDCDF',TOP='#E07B57',PANTS='#4E5F8F',LW=2.0;
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const lerp=(a,b,t)=>a+(b-a)*t,clamp=(v,a,b)=>v<a?a:v>b?b:v,eio=t=>t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2,ein=t=>t*t*t;
function rng(s){s=Math.max(1,Math.floor(s)%2147483646);return()=>(s=(s*16807)%2147483647)/2147483647}
let R=rng(1);const f1=v=>Math.round(v*10)/10;

/* ---------- hand-drawn path helpers ---------- */
function wob(pts,closed,amp,seg=32){const out=[],n=pts.length;
 for(let i=0;i<(closed?n:n-1);i++){const a=pts[i],b=pts[(i+1)%n],L=Math.hypot(b[0]-a[0],b[1]-a[1])||1,k=Math.max(1,Math.min(16,Math.round(L/seg))),nx=-(b[1]-a[1])/L,ny=(b[0]-a[0])/L;
  for(let j=0;j<k;j++){const t=j/k,o=(R()-.5)*2*amp*(j===0?.4:1);out.push([a[0]+(b[0]-a[0])*t+nx*o,a[1]+(b[1]-a[1])*t+ny*o])}}
 if(!closed)out.push(pts[n-1]);return out}
const pstr=w=>w.map(p=>f1(p[0])+' '+f1(p[1])).join('L');
function dPoly(pts,amp=1.1){return'M'+pstr(wob(pts,true,amp))+'Z'}
function dLine(pts,amp=.7){return'M'+pstr(wob(pts,false,amp,40))}
function dSmooth(pts,closed){let d='';const n=pts.length;if(!closed){d='M'+f1(pts[0][0])+' '+f1(pts[0][1]);for(let i=1;i<n-1;i++){const m=[(pts[i][0]+pts[i+1][0])/2,(pts[i][1]+pts[i+1][1])/2];d+='Q'+f1(pts[i][0])+' '+f1(pts[i][1])+' '+f1(m[0])+' '+f1(m[1])}return d+'L'+f1(pts[n-1][0])+' '+f1(pts[n-1][1])}
 for(let i=0;i<n;i++){const p=pts[i],q=pts[(i+1)%n],m=[(p[0]+q[0])/2,(p[1]+q[1])/2];if(!i){const pm=pts[n-1];d+='M'+f1((pm[0]+p[0])/2)+' '+f1((pm[1]+p[1])/2)}d+='Q'+f1(p[0])+' '+f1(p[1])+' '+f1(m[0])+' '+f1(m[1])}return d+'Z'}
function blobPts(cx,cy,rx,ry,amp=.1,n=9,rot=0){const p=[];for(let i=0;i<n;i++){const a=rot+i/n*6.2832+(R()-.5)*.3,k=1+(R()-.5)*2*amp;p.push([cx+Math.cos(a)*rx*k,cy+Math.sin(a)*ry*k])}return p}
const dBlob=(cx,cy,rx,ry,amp,n,rot)=>dSmooth(blobPts(cx,cy,rx,ry,amp,n,rot),true);
function dLimb(x1,y1,w1,x2,y2,w2,bend=0){const dx=x2-x1,dy=y2-y1,l=Math.hypot(dx,dy)||1,nx=-dy/l,ny=dx/l,mx=(x1+x2)/2+nx*bend,my=(y1+y2)/2+ny*bend,wm=(w1+w2)/2*(1+(R()-.5)*.12);
 return dSmooth([[x1+nx*w1/2,y1+ny*w1/2],[mx+nx*wm/2,my+ny*wm/2],[x2+nx*w2/2,y2+ny*w2/2],[x2+dx/l*w2*.45,y2+dy/l*w2*.45],[x2-nx*w2/2,y2-ny*w2/2],[mx-nx*wm/2,my-ny*wm/2],[x1-nx*w1/2,y1-ny*w1/2],[x1-dx/l*w1*.3,y1-dy/l*w1*.3]],true)}

/* ---------- ink builder: fill printed 2px off-register, ink outline on top (canvas or SVG) ---------- */
function mkTile(n){const T=document.createElement('canvas'),q=3,s=n==='hatch'?9:n==='hatchInk'?7:26;T.width=T.height=s*q;const c=T.getContext('2d');c.scale(q,q);c.lineCap='round';
 if(n==='polka'){c.fillStyle=PAPER;c.beginPath();c.ellipse(6.6,7.6,1.9,1.6,.4,0,6.3);c.fill();c.beginPath();c.ellipse(19,19.8,2.1,1.6,-.3,0,6.3);c.fill()}
 else{c.strokeStyle=n==='hatch'?INDIGO:INK;c.globalAlpha=n==='hatch'?.55:.5;c.lineWidth=n==='hatch'?1.6:1.1;for(const o of[-s,0,s]){c.beginPath();if(n==='hatch'){c.moveTo(o,s);c.lineTo(o+s,0)}else{c.moveTo(o,0);c.lineTo(o+s,s)}c.stroke()}}return T}
const TILES={};
function pat(c,f){if(f[0]!=='u')return f;const n=f.slice(5,-1),m=c.__p||(c.__p={});if(!m[n]){const p=c.createPattern(TILES[n]||(TILES[n]=mkTile(n)),'repeat');try{p.setTransform(new DOMMatrix().scale(1/3))}catch(e){}m[n]=p}return m[n]}
class Bd{constructor(){this.o=[]}
 add(d,fill,o={}){if(typeof fill==='string'&&fill.startsWith('url(#hatch'))return;const sw=o.sw==null?1.8:Math.round(o.sw*2)/2,fo=o.fo==null?1:Math.round(o.fo*10)/10,so=o.so==null?1:Math.round(o.so*10)/10,off=false,st=o.stroke||INK;
  const key=[fill,sw,fo,so,off,st].join('|'),l=this.o[this.o.length-1];if(l&&l.d!=null&&l.key===key&&!l.P)l.d+=d;else this.o.push({key,d,fill,sw,fo,so,off,st})}
 text(t,x,y,size,fill,mw,font='"Gochi Hand"',fo=1){this.o.push({t,x,y,size,fill,mw,font,fo})}
 svg(){return this.o.map(p=>{if(p.t!=null)return`<text x="${f1(p.x)}" y="${f1(p.y+p.size*.35)}" font-family='${p.font}' font-size="${f1(p.size)}" fill="${p.fill}" text-anchor="middle">${p.t}</text>`;let s='';
  if(p.fill!=='none')s+=`<path d="${p.d}" fill="${p.fill.replace('url(#','url(#s')}"${p.fo<1?` fill-opacity="${p.fo}"`:''}${p.off?' transform="translate(2 1.5)"':''}/>`;
  if(p.sw>0)s+=`<path d="${p.d}" fill="none" stroke="${p.st}" stroke-width="${p.abs?p.sw:p.sw*LW}"${p.so<1?` stroke-opacity="${p.so}"`:''} stroke-linecap="round" stroke-linejoin="round"/>`;return s}).join('')}
 draw(c,s=1){c.lineCap='round';c.lineJoin='round';const a0=c.globalAlpha;for(const p of this.o){
  if(p.t!=null){c.globalAlpha=a0*p.fo;c.font=`400 ${p.size}px ${p.font},system-ui,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillStyle=p.fill;if(p.mw)c.fillText(p.t,p.x,p.y,p.mw);else c.fillText(p.t,p.x,p.y);continue}
  const P2=p.P||(p.P=new Path2D(p.d));
  if(p.fill!=='none'){c.globalAlpha=a0*p.fo;c.fillStyle=pat(c,p.fill);if(p.off){c.translate(2*s,1.5*s);c.fill(P2);c.translate(-2*s,-1.5*s)}else c.fill(P2)}
  if(p.sw>0){c.globalAlpha=a0*p.so;c.lineWidth=p.sw*s*(p.abs?1:LW);c.strokeStyle=p.st;c.stroke(P2)}}
  c.globalAlpha=a0}}

/* ---------- shared drawing kit: same Andi, Nanay and gate scene as the intro ---------- */
const KIT=(()=>{
const INK='#3A2A22',PAPER='#FFF9EE',CHEEK='#EC8F7B',SHOE='#F7EEDF',GLASS='#CBE5E4',CORAL='#E9806A',TEAL='#3E8686',MUST='#F2C14E';
/* Andi and Nanay's own colours. guest() swaps them to draw the other people with the same kit. */
const OWN={SKIN:'#D99E6E',HAIR:'#3A2C27',SHIRT:'#F2BE2E',SHORTS:'#40609A',TOP:'#E07B57',PANTS:'#4E5F8F'};
let {SKIN,HAIR,SHIRT,SHORTS,TOP,PANTS}=OWN;
let seed=1,OX=0,OY=0,OPS=[];
const rnd=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const J=a=>(rnd()-.5)*2*a,f=x=>Math.round(x*10)/10;
function smooth(p,closed){const n=p.length;const g=i=>closed?p[(i+n)%n]:p[Math.max(0,Math.min(n-1,i))];let d=`M${f(p[0][0])} ${f(p[0][1])}`;const last=closed?n:n-1;
 for(let i=0;i<last;i++){const a=g(i-1),b=g(i),c=g(i+1),e=g(i+2);d+=`C${f(b[0]+(c[0]-a[0])/6)} ${f(b[1]+(c[1]-a[1])/6)} ${f(c[0]-(e[0]-b[0])/6)} ${f(c[1]-(e[1]-b[1])/6)} ${f(c[0])} ${f(c[1])}`}
 return d+(closed?'Z':'')}
function sub(pts,closed,j=1.5,corner=true,step=70){pts=pts.map(q=>[q[0]+OX,q[1]+OY]);const n=pts.length,out=[],lim=closed?n:n-1;
 for(let i=0;i<lim;i++){const a=pts[i],b=pts[(i+1)%n],len=Math.hypot(b[0]-a[0],b[1]-a[1])||1,c=Math.min(.25,9/len),k=Math.max(1,Math.round(len/step));
  const ts=[0];if(corner)ts.push(c);for(let s=1;s<k;s++)ts.push(s/k);if(corner)ts.push(1-c);
  for(const t of ts)out.push([a[0]+(b[0]-a[0])*t+J(j),a[1]+(b[1]-a[1])*t+J(j)])}
 if(!closed){const e=pts[n-1];out.push([e[0]+J(j),e[1]+J(j)])}return out}
const polyD=(p,closed,j=1.5,corner=true)=>smooth(sub(p,closed,j,corner),closed);
function ellD(cx,cy,rx,ry,j=1.4){cx+=OX;cy+=OY;const n=Math.max(10,Math.round((rx+ry)/9)),o=rnd()*6.28,p=[];for(let i=0;i<n;i++){const a=o+i/n*6.2832;p.push([cx+Math.cos(a)*(rx+J(j)),cy+Math.sin(a)*(ry+J(j))])}return smooth(p,true)}
const sh=(d,fill,sw=5,op=1)=>{OPS.push({d,fill,sw,fo:op,so:op,off:false,st:INK,abs:true});return ''};
const st=(d,col,sw)=>{OPS.push({d,fill:'none',sw,fo:1,so:1,off:false,st:col,abs:true});return ''};
const R=(x,y,w,h,fill,sw=5,j=1.5)=>sh(polyD([[x,y],[x+w,y],[x+w,y+h],[x,y+h]],true,j),fill,sw);
const P=(p,fill,sw=5,j=1.5)=>sh(polyD(p,true,j),fill,sw);
const Pc=(p,fill,sw=5,j=1.2)=>sh(polyD(p,true,j,false),fill,sw);
const E=(cx,cy,rx,ry,fill,sw=5,j=1.4)=>sh(ellD(cx,cy,rx,ry,j),fill,sw);
const L=(p,sw=5,col=INK,j=1.2,corner=true)=>st(polyD(p,false,j,corner),col,sw);
const Lc=(p,sw=5,col=INK,j=1.2)=>L(p,sw,col,j,false);
const Rf=(x,y,w,h,fill)=>sh(`M${x+OX} ${y+OY}h${w}v${h}h${-w}Z`,fill,0);
/* arm and hand as one shape: shoulder, elbow, wrist, then how the hand is held */
function armH(p,w,pose='rest',o={}){const at=q=>[q[0]+OX,q[1]+OY],b={o:OPS,add(d,fill,q){OPS.push({d,fill,sw:q.sw,fo:1,so:1,off:false,st:INK,abs:true})}};limbHand(b,at(p[0]),at(p[1]),at(p[2]),w+2,w-2,pose,Object.assign({fill:SKIN,sw:4.6,ln:2.2,k:.27},o));return ''}
function limb(p,w,fill){const d=polyD(p,false,.8);st(d,INK,w+10);st(d,fill,w);return ''}
function ring(x,y){const d=ellD(x,y,7,9,.6);st(d,INK,10);st(d,MUST,5);return ''}
function cloud(x,y,s,fill='#FFFFFF'){const parts=[[0,0,70,42],[60,-30,64,52],[128,-6,66,44],[184,12,50,32],[78,18,112,32]];
 const ds=parts.map(([px,py,rx,ry])=>ellD(x+px*s,y+py*s,rx*s,ry*s,1.2));
 for(const d of ds)OPS.push({d,fill:INK,sw:Math.max(6,10*s),fo:1,so:1,off:false,st:INK,abs:true});for(const d of ds)sh(d,fill,0);return ''}
const HAIRPTS=[[-62,-226],[-68,-270],[-56,-306],[-28,-325],[0,-330],[28,-325],[56,-306],[68,-270],[62,-226],[46,-226],[45,-268],[24,-283],[0,-278],[-24,-283],[-45,-268],[-46,-226]];
const SHORTPTS=[[-60,-272],[-64,-296],[-44,-326],[0,-336],[44,-326],[64,-296],[60,-272],[46,-284],[26,-298],[4,-292],[-22,-300],[-44,-286]];
const cheeks=(x,y,rx=10,ry=6)=>sh(ellD(-x,y,rx,ry),CHEEK,0,.75)+sh(ellD(x,y,rx,ry),CHEEK,0,.75);
function kidF(o={}){const e=o.eyes||'front',a=o.arms||'down',y0=o.sit?62:0,Y=v=>v+y0;let s='';
 if(!o.sit)s+=limb([[-18,-104],[-19,-14]],22,SKIN)+limb([[18,-104],[19,-14]],22,SKIN)+E(-22,-8,24,12,SHOE,4)+E(22,-8,24,12,SHOE,4)+P([[-42,-142],[42,-142],[46,-90],[6,-90],[0,-104],[-6,-90],[-46,-90]],SHORTS);
 else s+=E(-54,-22,60,20,SKIN)+E(54,-22,60,20,SKIN)+E(-12,-14,18,11,SHOE,4)+E(12,-12,18,11,SHOE,4)+P([[-48,-82],[48,-82],[66,-36],[-66,-36]],SHORTS);
 const arm=m=>{
  if(a=='clasp'&&m<0)return'';
  if(a=='down'||a=='clasp'||(a=='reach'&&m<0)||(a=='hold'&&m>0)||(a=='para'&&m<0))return armH([[46*m,Y(-198)],[59*m,Y(-160)],[60*m,Y(-120)]],20,'rest',{flip:-m});
  if(a=='reach')return armH([[46,Y(-198)],[78,Y(-156)],[112,Y(-134)]],20,'open',{turn:-.5,spread:.1});
  if(a=='out')return armH([[46*m,Y(-200)],[100*m,Y(-208)],[140*m,Y(-200)]],20,'open',{flip:m});
  if(a=='hold')return armH([[-46,Y(-200)],[-80,Y(-216)],[-100,Y(-234)]],20,'rest');
  if(a=='para')return armH([[46,Y(-200)],[88,Y(-240)],[90,Y(-298)]],20,'open',{flip:-1});
  return ''};
 s+=arm(-1)+arm(1);
 s+=P([[-44,Y(-216)],[44,Y(-216)],[50,Y(-130)],[-50,Y(-130)]],SHIRT)+E(-44,Y(-198),18,20,SHIRT)+E(44,Y(-198),18,20,SHIRT);
 s+=R(-11,Y(-230),22,18,SKIN,4)+E(0,Y(-270),57,54,SKIN)+Pc((o.short?SHORTPTS:HAIRPTS).map(([x,y])=>[x,Y(y)]),HAIR);
 if(e=='shut')s+=L([[-30,Y(-264)],[-14,Y(-259)]],4)+L([[14,Y(-259)],[30,Y(-264)]],4);
 else{const dx=e=='side'?13:0,dy=e=='down'?8:0;s+=E(-20+dx,Y(-262+dy),5.5,6.5,INK,0,.4)+E(20+dx,Y(-262+dy),5.5,6.5,INK,0,.4)}
 s+=cheeks(34,Y(-242));
 s+=o.mouth=='smile'?Lc([[-13,Y(-238)],[0,Y(-228)],[13,Y(-238)]],4):o.mouth=='open'?E(0,Y(-234),9,8,'#8A3B2E',3):o.mouth=='tight'?L([[-11,Y(-234)],[-4,Y(-238)],[3,Y(-234)],[10,Y(-237)]],4):L([[-7,Y(-235)],[7,Y(-235)]],4);
 if(a=='ears')for(const m of[-1,1])s+=armH([[50*m,Y(-196)],[98*m,Y(-206)],[70*m,Y(-248)]],19,'open',{flip:-m,spread:.04,turn:m*.35})+E(44*m,Y(-198),18,20,SHIRT);
 return s}
function bayong(x,y){let s=Lc([[x-6,y],[x-32,y+44]],5)+Lc([[x+6,y],[x+32,y+44]],5);
 s+=P([[x-50,y+42],[x+50,y+42],[x+44,y+140],[x-44,y+140]],'#FBE3A0')+R(x-49,y+64,98,16,'#D9603F',4)+L([[x-47,y+90],[x+47,y+90]],4,'#7FAE63');
 for(const yy of[y+106,y+126])for(let xx=x-30;xx<=x+30;xx+=20)s+=L([[xx-5,yy-5],[xx+5,yy+5]],3,INK,.3)+L([[xx+5,yy-5],[xx-5,yy+5]],3,INK,.3);
 return s}
function nanay(a,o={}){let s='';const ex=o.face?0:10;
 s+=P([[-50,-186],[50,-186],[48,-12],[8,-12],[0,-150],[-8,-12],[-48,-12]],PANTS)+E(-28,-7,26,11,'#7A4B3A',4)+E(28,-7,26,11,'#7A4B3A',4);
 if(a!='bust')s+=armH([[-56,-292],[-71,-240],[-72,-190]],22,'rest',{k:.3});
 if(a=='call')s+=armH([[56,-292],[98,-296],[58,-334]],22,'open',{k:.3,flip:-1});
 else if(a=='hold')s+=armH([[56,-292],[86,-262],[100,-242]],22,'rest',{k:.3});
 else if(a!='bust'&&a!='clasp')s+=armH([[56,-292],[71,-240],[72,-190]],22,'rest',{k:.3,flip:-1});
 s+=P([[-56,-312],[56,-312],[62,-178],[-62,-178]],TOP)+E(-56,-294,20,22,TOP)+E(56,-294,20,22,TOP);
 s+=R(-12,-328,24,20,SKIN,4)+E(0,-372,52,56,SKIN)+E(0,-444,26,20,HAIR);
 s+=Pc([[-56,-350],[-60,-392],[-40,-424],[0,-434],[40,-424],[60,-392],[56,-350],[44,-360],[40,-394],[10,-404],[-30,-398],[-44,-376],[-46,-350]],HAIR);
 s+=ring(-54,-344)+ring(54,-344)+E(-18+ex,-366,5,6,INK,0,.3)+E(18+ex,-366,5,6,INK,0,.3)+cheeks(30,-346,9,5);
 s+=a=='call'?E(8,-340,7,8,'#8A3B2E',3):o.cross?Lc([[-11+ex,-338],[ex,-342],[11+ex,-338]],4)+L([[-28+ex,-383],[-11+ex,-381]],4)+L([[28+ex,-383],[11+ex,-381]],4):Lc([[-12+ex,-343],[ex,-336],[12+ex,-343]],4);
 if(o.bay)s+=bayong(-73,-178);
 return s}
function gateBg(noGate){seed=404;OPS=[];OX=OY=0;
 Rf(-50,-20,1700,600,'#BFDCDF');E(1460,120,60,60,'#FFC857');cloud(260,110,.5);cloud(980,70,.4);
 [[-30,300,300,MUST],[290,260,250,'#97C7B3'],[570,330,330,CORAL],[920,280,270,'#BCD08A'],[1220,420,300,'#F3DCB3']].forEach(([x,ww,h,col])=>{R(x,560-h,ww,h,col);P([[x-20,560-h],[x+ww+20,560-h],[x+ww/2,560-h-80]],'#C4553D');for(let k=0;k<2;k++)R(x+30+k*(ww/2),560-h+50,ww/3-20,80,GLASS,4)});
 const bez=t=>[(1-t)**2*-20+2*(1-t)*t*800+t*t*1620,(1-t)**2*80+2*(1-t)*t*190+t*t*100];
 Lc([0,.25,.5,.75,1].map(bez),3);for(let i=1;i<24;i++){const[x,y]=bez(i/24);P([[x-16,y],[x+16,y],[x,y+34]],[CORAL,MUST,TEAL,'#79B8A6','#C7B8E0'][i%5],3,.8)}
 R(-50,560,1700,90,'#E9D7BA');R(-50,646,1700,300,'#B9AC9A');for(let x=0;x<1600;x+=180)R(x,770,90,14,'#F7EEDF',0);
 if(noGate)return OPS;
 R(160,330,70,320,'#EFE0C6');R(150,316,90,24,'#D8C3A3',4);R(780,330,70,320,'#EFE0C6');R(770,316,90,24,'#D8C3A3',4);
 for(let x=100;x<160;x+=14)L([[x,370],[x,640]],4,TEAL);L([[90,370],[160,370]],4,TEAL);L([[90,640],[160,640]],4,TEAL);
 return OPS}
/* Nanay and Andi side by side, holding hands */
function chars(s){seed=s;OPS=[];OX=456;OY=820;nanay('clasp',{bay:1});OX=690;kidF({arms:'clasp'});OX=OY=0;
 armH([[644,622],[622,652],[592,643]],20,'rest',{turn:.25});E(646,622,18,20,SHIRT);
 armH([[512,528],[536,590],[566,622]],22,'grip',{k:.3,turn:-.35});E(512,526,20,22,TOP);return OPS}
function mom(s,cross){seed=s;OPS=[];OX=0;OY=372;nanay('bust',{face:1,cross});OX=OY=0;return OPS}
function cl(x,y,s){OPS=[];cloud(x,y,s);return OPS}
function guest(kind,pal,o,s){({SKIN,HAIR,SHIRT,SHORTS,TOP,PANTS}=Object.assign({},OWN,pal));seed=s;OPS=[];OX=OY=0;
 if(kind==='kid')kidF(o);else{nanay(o.pose||'stand',o);if(o.apron){P([[-40,-262],[40,-262],[56,-120],[-56,-120]],o.apron);L([[-40,-262],[-30,-312]],5);L([[40,-262],[30,-312]],5)}}
 ({SKIN,HAIR,SHIRT,SHORTS,TOP,PANTS}=OWN);return OPS}
return{gateBg,chars,mom,cloud:cl,guest}})();
const opsBd=o=>{const b=new Bd();b.o=o;return b};
function momBd(s,cross){const b=opsBd(KIT.mom(s,cross)),k=3.3;return{draw(c,sc=1){c.save();c.scale(k,k);b.draw(c,sc*1.9/k);c.restore()}}}
const BAND=['#E9806A','#F2C14E','#3E8686','#79B8A6','#C7B8E0'];
function bunting(b){for(const bz of[9,23,37]){const a=P(LX+.6,5.4,bz),c2=P(RX-.6,5.6,bz),s=a[2],o={hz:1,far:95},pt=t=>[a[0]+(c2[0]-a[0])*t,a[1]+(c2[1]-a[1])*t+Math.sin(t*Math.PI)*s*.8],l=[];for(let i=0;i<=12;i++)l.push(pt(i/12));
 b.add(dSmooth(l,false),'none',{sw:.65,...o});const sz=s*.16;for(let i=1;i<18;i++){const[x,y]=pt(i/18);b.add(dPoly([[x-sz,y],[x+sz,y],[x,y+sz*2]],0),BAND[i%5],{sw:.65,...o})}}}
