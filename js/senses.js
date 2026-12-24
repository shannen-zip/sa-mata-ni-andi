/* What Andi sees, hears, smells and feels, shown in the picture and played as sound.
   In content/scenes.js each sense line is cut into parts with |. The first part belongs to the first cue below, the second
   part to the second cue, and so on. While a cue is on, its part of the line is highlighted.
     sees    the light stays on one thing at a time and the rest goes dim
     hears   one sound comes forward, with rings at the place it comes from
     smells  a soft, see-through haze drifts from its source toward Andi, and spreads out and fades on the way
     feels   something happens to the picture itself, or to Andi's body */

const SN={k:null,done:false,cues:[],i:-1,t:0,veil:0,hole:[800,450,300,200],spot:null,solo:null,scents:[],rings:[],pops:[],hx:0,hy:0,spans:[]};
const FX={heart:0,prick:0,startle:0,tangle:0,grip:0,cheek:0,heat:0,sweat:0,press:0,feet:0,joy:0,quest:0,wind:0,ears:0,route:0,story:0,stare:0,glare:0,shine:0,colors:0,aside:0};
const fx=(k,to=1,ms=700)=>tw(FX,k,to,ms);
const goal=(o,k)=>{const t=tweens.find(t=>t.o===o&&t.k===k);return t?t.to:o[k]};
/* place something at a share of the visible width, so it is also on screen on a phone */
const at=u=>VIS[0]+u*(VIS[1]-VIS[0]);
const HW=t=>RM?0:t;

/* ---------- small sounds made here ---------- */
function ping(type,f,t0,dur,peak,f2,pan=0){if(!ac)return;const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);
 g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(peak,t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(g);if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(master)}else g.connect(master);o.start(t0);o.stop(t0+dur+.05)}
function hiss(f1_,f2_,q,peak,up,down){if(!ac)return;const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=wb;s.loop=true;f.type='bandpass';f.Q.value=q;f.frequency.setValueAtTime(f1_,t);f.frequency.exponentialRampToValueAtTime(f2_,t+up+down*.5);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+up);g.gain.exponentialRampToValueAtTime(.0001,t+up+down);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+up+down+.1)}
/* sound words that stay fully visible until just before they go */
const sw=(t,o)=>word(t,Object.assign({solid:1},o));
const later=(ms,f)=>{const id=SN.id;setTimeout(()=>{if(SN.id===id&&SN.k)f()},ms)};
function coins(){if(!ac)return;const t=ac.currentTime;[0,.09,.2,.36,.43,.62,.95,1.02,1.2].forEach((d,i)=>{const f=[3900,4700,3500,5200,4300,3700,4900,4100,3600][i];ping('sine',f,t+d,.32,.05,0,.35);ping('sine',f*1.53,t+d,.18,.028,0,.35)})}
function basin(v=.3){if(!ac)return;const t=ac.currentTime;noiseBurst(t,260,1.2,v,.22);for(const[f,p]of[[190,.5],[437,.35],[803,.22],[1270,.1]])ping('sine',f,t,.5,v*p);noiseBurst(t+.24,420,1.4,v*.45,.14)}
const sniff=()=>{hiss(900,2300,1.1,.045,.34,.12);later(520,()=>hiss(1000,2500,1.1,.055,.42,.14))};
const gust=()=>hiss(260,620,.7,.13,1.3,2.2);
const sizzle=()=>{for(let i=0;i<9;i++)later(i*140,()=>noiseBurst(ac?ac.currentTime:0,4200+Math.random()*1800,1.2,.022,.16))};
const drip=()=>{if(!ac)return;const t=ac.currentTime;for(const d of[0,.7,1.25])ping('sine',1250,t+d,.13,.07,520,-.1)};
const happy=()=>{if(!ac)return;const t=ac.currentTime;[523,659,784,1047].forEach((f,i)=>ping('triangle',f,t+i*.13,.3,.05))};
function honk(v=.13,ds=[[0,.35],[.5,.5]],pan=0){if(!ac)return;
 /* the recorded honk is already two short beeps. Far away it is softer and duller. */
 if(has('honk')){const f=()=>{const x=once('honk',clamp(v/.17,.2,1),pan);if(x&&v<.15)x.f.frequency.value=v<.09?2200:4200};f();if(ds.length>1&&ds[1][0]>.7)setTimeout(f,900);return}
const t=ac.currentTime,ws=ac.createWaveShaper(),g=ac.createGain();ws.curve=curve(6);g.gain.value=0;ws.connect(g);if(ac.createStereoPanner){const p=ac.createStereoPanner();p.pan.value=pan;g.connect(p);p.connect(master)}else g.connect(master);
 for(const[s,d]of ds){g.gain.setValueAtTime(0,t+s);g.gain.linearRampToValueAtTime(v,t+s+.03);g.gain.setValueAtTime(v,t+s+d);g.gain.linearRampToValueAtTime(0,t+s+d+.06)}
 for(const f of[415,494]){const o=ac.createOscillator();o.type='square';o.frequency.value=f;o.connect(ws);o.start(t);o.stop(t+2)}}

/* ---------- drawings ---------- */
const SMK='#A79C90';
const ICON={
 usok(b){for(const[x,y,r]of[[-46,18,34],[44,22,32],[-14,-18,44],[34,-26,30],[0,26,38]])b.add(dBlob(x,y,r,r*.86,.07,10),SMK,{sw:2.2});b.o.forEach(o=>o.key='');b.add(dBlob(-14,-16,40,34,.05,10),SMK,{sw:0});b.add(dBlob(0,18,44,28,.05,10),SMK,{sw:0});b.add(dSmooth([[-34,-22],[-18,-36],[2,-26],[-4,-10]],false),'none',{sw:1.8});b.add(dSmooth([[14,16],[30,6],[42,20]],false),'none',{sw:1.8})},
 pandesal(b){for(const[x,y]of[[-40,-8],[40,-6],[0,-26]]){b.add(dBlob(x,y,42,30,.04,12),'#E0A254',{sw:2.4});b.o[b.o.length-1].key='';b.add(dSmooth([[x-24,y-6],[x,y-14],[x+24,y-6]],false),'none',{sw:1.8,stroke:'#8A5526'});for(const d of[-16,2,18])b.add(dBlob(x+d,y+6-Math.abs(d)*.2,2.4,2,.1,6),'#F7E3BC',{sw:0})}
  b.add(dPoly([[-88,8],[88,8],[66,58],[-66,58]],1.4),MUST_L,{sw:2.6});for(const y of[24,41])b.add(dLine([[-78+y*.3,y],[78-y*.3,y]],.8),'none',{sw:1.6,stroke:BROWN});for(let x=-54;x<=54;x+=18)b.add(dLine([[x,12],[x*.9,54]],.6),'none',{sw:1.4,stroke:BROWN})},
 pabango(b){b.add(dBlob(0,22,52,50,.03,14),'#E9B9DC',{sw:2.6});b.add(dSmooth([[-40,26],[-14,18],[14,30],[42,22],[32,56],[0,66],[-32,56]],true),'#C98AC4',{sw:0});b.add(dPoly([[-15,-46],[15,-46],[15,-26],[-15,-26]],.8),MUST,{sw:2.2});b.add(dPoly([[-22,-66],[20,-66],[20,-46],[-22,-46]],.8),PAPER,{sw:2.2});b.add(dBlob(42,-58,19,17,.05,10),TERRA_L,{sw:2.2});b.add(dSmooth([[-34,6],[-26,-8],[-12,-14]],false),'none',{sw:2.4,stroke:PAPER});
  for(const[x,y]of[[-46,-66],[-62,-50],[-64,-80],[-84,-62]])b.add(dBlob(x,y,5,5,.1,7),'#C98AC4',{sw:1.2})},
 banana(b){b.add(dLine([[-86,54],[92,-62]],.6),'none',{sw:5});b.add(dLine([[-86,54],[92,-62]],.6),'none',{sw:2.6,stroke:'#E3C08A'});for(const d of[-42,2,46]){const x=d,y=-d*.65,q=(px,py)=>[x+px*.84+py*.55,y-px*.55+py*.84];b.add(dSmooth([[-24,-24],[4,-32],[26,-20],[28,14],[4,30],[-24,22]].map(p=>q(...p)),true),'#C8761F',{sw:2.4});b.o[b.o.length-1].key='';b.add(dSmooth([[-14,-14],[2,-20],[14,-12]].map(p=>q(...p)),false),'none',{sw:3,stroke:'#F2B84B'})}},
 semento(b){b.add(dSmooth([[-60,-52],[56,-56],[66,-20],[62,56],[-58,60],[-68,-10]],true),'#CFC7B8',{sw:2.6});b.add(dPoly([[-56,-52],[54,-56],[58,-38],[-60,-34]],1),'#A79884',{sw:2});b.text('SEMENTO',0,6,30,INK,106);b.add(dLine([[-34,30],[34,28]],.6),'none',{sw:2.4,stroke:TERRA});for(const[x,y]of[[-76,64],[-52,72],[70,66],[84,56]])b.add(dBlob(x,y,9,6,.15,7),'#A79884',{sw:1.6})},
 alikabok(b){for(const[x,y,r]of[[-48,8,32],[40,4,38],[0,-14,40]]){b.add(dBlob(x,y,r,r*.76,.1,10),'#DCC49C',{sw:2.2});b.o[b.o.length-1].key=''}b.add(dBlob(0,2,56,24,.06,10),'#DCC49C',{sw:0});for(const[x,y]of[[-78,-26],[-56,-42],[74,-36],[86,-10],[-20,-60],[26,-62],[-88,8]])b.add(dBlob(x,y,6,5,.2,7),'#B99C6C',{sw:1.2})},
 isda(b){fish(b,0,0,1.15,'#8FA9B5','#E8EEF0',-.15)},
 karne(b){b.add(dSmooth([[-70,-6],[-40,-48],[20,-50],[66,-18],[60,30],[10,50],[-48,42]],true),'#C8574B',{sw:2.6});b.add(dSmooth([[-52,-4],[-30,-32],[16,-34],[46,-12],[42,16],[6,32],[-36,28]],true),'#E58B7E',{sw:0});b.add(dBlob(8,-4,17,14,.06,9),PAPER,{sw:2});b.add(dSmooth([[-40,10],[-22,2],[-14,18]],false),'none',{sw:3,stroke:PAPER})},
 basa(b){b.add(dPoly([[-84,6],[-20,-34],[86,-14],[24,34]],1.2),'#B6AEA2',{sw:2.6});b.add(dBlob(4,0,48,17,.08,11,.1),'#9CB9C4',{sw:2});for(const[x,y]of[[-28,-52],[18,-64],[50,-44]])b.add(dSmooth([[x,y-14],[x+9,y+4],[x,y+12],[x-9,y+4]],true),'#9CB9C4',{sw:2})},
 mangga(b){b.add(dSmooth([[-58,14],[-42,-34],[12,-50],[58,-16],[48,34],[-4,52],[-46,42]],true),MUST,{sw:2.6});b.add(dSmooth([[8,-46],[50,-18],[44,22],[22,2]],true),ORANGE,{sw:0,fo:.8});b.add(dLine([[10,-50],[18,-68]],.4),'none',{sw:3.4,stroke:BROWN});b.add(dSmooth([[18,-66],[48,-86],[76,-68],[46,-56]],true),SAGE_D,{sw:2.2})},
 pawis(b){for(const[x,y,k]of[[-30,4,1.2],[26,-14,.95],[40,40,.62]])b.add(dSmooth([[x,y-46*k],[x+22*k,y+4*k],[x+14*k,y+26*k],[x,y+31*k],[x-14*k,y+26*k],[x-22*k,y+4*k]],true),'#BFE0E8',{sw:2.4});b.add(dSmooth([[-42,14],[-38,26],[-28,30]],false),'none',{sw:2.4,stroke:PAPER})},
 yelo(b){for(const[x,y,r]of[[-34,14,-.12],[38,18,.14],[4,-32,.05]]){const c=Math.cos(r),n=Math.sin(r),q=(px,py)=>[x+px*c-py*n,y+px*n+py*c];b.add(dPoly([[-32,-28],[32,-28],[32,32],[-32,32]].map(p=>q(...p)),1.2),'#B4DCE8',{sw:2.4});b.o[b.o.length-1].key='';b.add(dLine([q(-20,-14),q(-4,-18)],.4),'none',{sw:3,stroke:'#FFFFFF'})}},
 martilyo(b){b.add(dLine([[-54,64],[22,-34]],.6),'none',{sw:9});b.add(dLine([[-54,64],[22,-34]],.6),'none',{sw:6,stroke:WOOD});b.add(dPoly([[-18,-62],[8,-84],[74,-26],[52,-2]],1.2),CONC_D,{sw:2.6})},
 barena(b){b.add(dPoly([[-70,-40],[34,-40],[34,2],[-70,2]],1.2),TERRA,{sw:2.6});b.add(dPoly([[-58,2],[-24,2],[-32,62],[-64,62]],1.2),NIGHT,{sw:2.6});b.add(dPoly([[34,-32],[56,-26],[56,-12],[34,-6]],.8),CONC_D,{sw:2.2});b.add(dLine([[56,-19],[104,-19]],.5),'none',{sw:4});b.add(dLine([[-54,-20],[10,-20]],.5),'none',{sw:3,stroke:MUST})},
 barya(b){for(const[x,y,r]of[[-36,22,30],[30,28,34],[2,-24,32]]){b.add(dBlob(x,y,r,r*.94,.02,14),r>33?CONC:MUST,{sw:2.4});b.o[b.o.length-1].key='';b.add(dBlob(x,y,r*.72,r*.68,.02,12),'none',{sw:1.4});b.text('₱',x,y+2,r*1.05,INK,0,'Andika')}},
 banyera(b){b.add(dPoly([[-86,-34],[86,-34],[64,46],[-64,46]],1.4),'#4F87A8',{sw:2.6});b.add(dBlob(0,-34,87,17,.03,14),'#C5DDDD',{sw:2.6});fish(b,-16,-44,.62,'#8FA9B5',PAPER,.2);fish(b,26,-42,.6,'#C98A7C',PAPER,-.15)},
 kutsilyo(b){b.add(dPoly([[-34,-32],[92,-44],[98,-4],[-34,8]],1.2),'#D9E2E4',{sw:2.6});b.add(dPoly([[-96,-30],[-34,-28],[-34,-4],[-96,-4]],1.4),WOOD,{sw:2.6});for(const[x,y]of[[-8,34],[18,46],[42,30],[66,42],[30,66]])b.add(dBlob(x,y,9,7,.1,8),'#BCD0D6',{sw:1.6})}};
const SCOL={usok:'#83786F',pandesal:'#DDA04A',pabango:'#D184D2',banana:'#E8952F',semento:'#978C80',alikabok:'#BDA684',isda:'#6E9DAF',karne:'#D9695C',basa:'#7F949D',mangga:'#F2B92C',pawis:'#8FC59A',yelo:'#7CC4DF'};
const SART={};
function buildSenseArt(){let n=0;const mk=(k,f)=>{R=rng(2101+n++*13);const b=new Bd();f(b);SART[k]=b};
 for(const k in ICON)mk(k,ICON[k]);
 mk('heart',b=>{b.add(dSmooth([[0,62],[-46,24],[-68,-14],[-54,-50],[-22,-54],[0,-28],[22,-54],[54,-50],[68,-14],[46,24]],true),TERRA,{sw:3});b.add(dSmooth([[-46,-16],[-40,-34],[-26,-38]],false),'none',{sw:3.4,stroke:TERRA_L})});
 mk('star',b=>b.add(dPoly(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?15:34;return[Math.cos(a)*r,Math.sin(a)*r]}),.8),MUST,{sw:2.2}));
 mk('drop',b=>b.add(dSmooth([[0,-34],[17,4],[10,20],[0,24],[-10,20],[-17,4]],true),'#BFE0E8',{sw:2.2}));
 mk('leaf',b=>{b.add(dSmooth([[-26,4],[-6,-14],[26,-6],[4,12]],true),SAGE,{sw:2});b.add(dLine([[-22,3],[18,-4]],.4),'none',{sw:1.4})});
 /* two grown-ups, seen from a child's height, pressing in from the side */
 const body=(col,pn,bag)=>b=>{b.add(dSmooth([[-420,-160],[70,-150],[190,-60],[226,160],[206,520],[-420,520]],true),col,{sw:3});b.add(dPoly([[-420,500],[206,500],[214,1100],[-420,1100]],1.4),pn,{sw:3});
  if(bag){b.add(dSmooth([[206,470],[214,380],[262,372],[280,470]],false),'none',{sw:4});b.add(dPoly([[158,466],[330,460],[346,700],[146,706]],1.6),bag,{sw:2.8})}
  const q=limbHand(b,[150,30],[238,210],[236,392],104,82,bag?'grip':'rest',{fill:SKIN_N,sw:2.9,k:1.2}).q;b.add(cuffD(q,120,90,120),col,{sw:2.8})};
 mk('press0',body(TERRA,INDIGO,MUST_L));mk('press1',body('#8FB7A6',NIGHT,0));
 /* Andi's legs and white shoes on the wet floor, the same ones as in the opening picture */
 mk('feet',b=>{b.add(dPoly([[-340,-240],[340,-240],[340,240],[-340,240]],0),'#C9DAD6',{sw:0});b.add(dPoly([[-340,-240],[340,-240],[340,-96],[-340,-96]],0),'#A9CDBB',{sw:0});b.add(dLine([[-340,-96],[340,-96]],.6),'none',{sw:2.4});
  for(const y of[-50,14,96])b.add(dLine([[-340,y],[340,y]],.6),'none',{sw:1.6,stroke:'#93AFA8'});for(let i=-4;i<=4;i++)b.add(dLine([[i*62,-96],[i*112,240]],.6),'none',{sw:1.6,stroke:'#93AFA8'});
  b.add(dSmooth([[-262,104],[-214,62],[-96,44],[60,40],[196,56],[268,98],[232,150],[96,178],[-70,182],[-216,156]],true),'#A9CFDD',{sw:2.4});
  b.add(dSmooth([[-206,112],[-164,88],[-112,80]],false),'none',{sw:4,stroke:'#FFFFFF'});b.add(dSmooth([[150,148],[200,132],[226,108]],false),'none',{sw:4,stroke:'#FFFFFF'})});
 mk('feet2',b=>{const n=(d,f,o)=>{b.add(d,f,o);b.o[b.o.length-1].key=''};
  /* what the water mirrors */
  for(const m of[-1,1])n(dSmooth([[m*22,118],[m*96,118],[m*118,136],[m*92,152],[m*34,150]],true),'#8FBACB',{sw:0});
  for(const m of[-1,1]){const X=v=>m*v;
   /* leg, a little wider at the calf, then the ankle */
   n(dSmooth([[X(26),-250],[X(24),-120],[X(32),-20],[X(36),40],[X(80),40],[X(86),-20],[X(98),-120],[X(96),-250]],true),SKIN_A,{sw:3});
   n(dSmooth([[X(50),-226],[X(62),-218],[X(76),-226]],false),'none',{sw:2.2});
   /* sock */
   n(dSmooth([[X(31),4],[X(58),10],[X(86),4],[X(84),46],[X(34),46]],true),PAPER,{sw:2.6});n(dLine([[X(34),16],[X(84),16]],.4),'none',{sw:1.6,stroke:TERRA});
   /* shoe from the front: tongue, laces, rounded toe and sole */
   n(dSmooth([[X(30),32],[X(58),24],[X(88),32],[X(104),70],[X(116),104],[X(104),128],[X(62),134],[X(24),128],[X(14),102],[X(22),66]],true),'#FFFFFF',{sw:3});
   n(dSmooth([[X(20),92],[X(62),76],[X(110),94]],false),'none',{sw:2.2});
   for(const y of[44,57,70])n(dLine([[X(40+(y-44)*.1),y],[X(80+(y-44)*.1),y+2]],.4),'none',{sw:3});
   n(dSmooth([[X(13),108],[X(62),120],[X(117),108],[X(112),130],[X(62),140],[X(20),131]],true),'#E3DCCB',{sw:2.6})}
  /* drops thrown up around the shoes */
  for(const[x,y,k,a]of[[-150,56,1,-.5],[-176,92,.7,-.8],[150,52,1,.5],[182,86,.75,.9],[0,72,.8,0],[-128,20,.7,-.3],[134,16,.7,.35]]){const c=Math.cos(a)*k,q=Math.sin(a)*k,p=(u,v)=>[x+u*c-v*q,y+u*q+v*c];n(dSmooth([p(0,-20),p(10,2),p(6,12),p(0,14),p(-6,12),p(-10,2)],true),'#BFE0E8',{sw:2.2})}});
 
 /* a tangled line for being pulled in every direction at once */
 const r=rng(77),p=[[-330,30],[-250,-20]];for(let i=0;i<34;i++){const a=i*2.03+r()*.9,d=70+r()*90;p.push([Math.cos(a)*d*1.55,Math.sin(a)*d*.95])}p.push([250,20],[330,-30]);SART.tangle=new Path2D(dSmooth(p,false));SART.tl=9500;
 SART.prick=Array.from({length:46},(_,i)=>{const a=i/46*6.2832+(r()-.5)*.08;return[a,.80+r()*.05,.93+r()*.12,i%3]})}

/* ---------- drawing the four senses ---------- */
const line=(c,w,col)=>{c.lineCap=c.lineJoin='round';c.lineWidth=w;c.strokeStyle=col};
const icon=(c,k,x,y,s=1,a=1,r=0)=>{if(a<=.01)return;c.save();c.globalAlpha*=a;put(c,SART[k],x,y,s,r);c.restore()};
/* a round light that rests on one thing; everything else goes dim */
function drawVeil(c){const[x,y,rx,ry]=SN.hole,v=SN.veil;if(v<.01)return;const b=[];for(let i=0;i<14;i++){const a=i/14*6.2832,k=1+.035*Math.sin(i*2.3+1);b.push([x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k])}const d=dSmooth(b,true),h=new Path2D(d);
 c.save();const o=new Path2D('M-500 -500H2100V1500H-500Z'+d);c.globalAlpha=v;c.fillStyle='#33241D';c.fill(o,'evenodd');c.globalAlpha=Math.min(1,v*2);line(c,11,INK);c.stroke(h);line(c,5.5,MUST);c.stroke(h);c.restore()}
const pos=q=>typeof q.p==='function'?q.p():q.fix?q.p:[q.p[0]+SN.hx,q.p[1]+SN.hy];
function drawRings(c){for(const q of SN.rings){if(q.a<.01)continue;const[x,y]=pos(q),n=3;c.save();for(let i=0;i<n;i++){const u=(HW(S.gt*.55)+i/n+.12)%1,r=(q.r||60)+u*(q.w||130),a=q.a*(RM?.9:Math.sin(Math.PI*Math.min(1,u*1.05)));if(a<=0)continue;c.globalAlpha=a;for(const m of[0,Math.PI]){for(const[w,col]of[[11,INK],[5.5,q.c||PAPER]]){line(c,w,col);c.beginPath();c.arc(x,y,r,m-.62,m+.62);c.stroke()}}}c.restore()}
 for(const q of SN.pops){const[x,y]=pos(q);icon(c,q.ic,x,y+(q.hit?-Math.abs(Math.sin(HW(S.gt*7)))*14:0),(q.s||1.1)*(.7+.3*q.a),q.a,q.hit?Math.sin(HW(S.gt*7))*.14:0)}}
/* scent: a soft haze that leaves its source, drifts toward Andi, and grows wider and fainter as it comes close.
   It must look diffused and see-through, never like ribbons, so this is the one thing in the
   story with soft edges and no ink outline. Each puff is painted once per colour, then only moved, turned and faded. */
const PUFFS={},SMOKY={usok:1,alikabok:1};
function puffArt(col){if(PUFFS[col])return PUFFS[col];const n=parseInt(col.slice(1),16),rgb=(n>>16)+','+(n>>8&255)+','+(n&255);R=rng(4100+n%997);
 return PUFFS[col]=[0,1,2].map(()=>{const k=document.createElement('canvas');k.width=k.height=256;const q=k.getContext('2d'),dot=(x,y,r,a)=>{const g=q.createRadialGradient(x,y,0,x,y,r);for(const[p,v]of[[0,1],[.35,.72],[.65,.28],[1,0]])g.addColorStop(p,`rgba(${rgb},${a*v})`);q.fillStyle=g;q.fillRect(x-r,y-r,r*2,r*2)};
  dot(128,128,118,.2);for(let i=0;i<9;i++){const a=R()*6.2832,d=20+R()*42;dot(128+Math.cos(a)*d,128+Math.sin(a)*d*.8,34+R()*28,.17)}
  /* faint curls inside, so it reads as something in the air and not as fog */
  for(let m=0;m<2;m++){const a0=R()*6.2832,w=R()<.5?-1:1;for(let i=0;i<44;i++){const u=i/43,a=a0+w*u*3.6,d=22+u*56;dot(128+Math.cos(a)*d,128+Math.sin(a)*d*.74,12+13*Math.sin(Math.PI*u),.075*Math.sin(Math.PI*u))}}
  return k})}
const ramp=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)};
function haze(c,col,a,n,time,f){const art=puffArt(col);for(let j=0;j<n;j++){const u=(j/n+time)%1,[x,y,r,al]=f(u,j);if(al*a<.012)continue;c.save();c.globalAlpha=Math.min(1,al*a);c.translate(x,y);c.rotate(j*2.4+(j%2?-1:1)*HW(S.gt)*.16);c.drawImage(art[j%3],-r,-r,r*2,r*2);c.restore()}}
function drawScents(c){const k=S.tall?.74:1,N=[at(.5),668],L=SN.scents.filter(s=>s.a>.01);
 L.forEach((s,si)=>{const[x,y]=[at(s.u),s.y],C=[lerp(x,N[0],.3),Math.min(y,N[1])-20+(s.dip==null?40:s.dip)*.5],g=s.g*1.25;
  haze(c,SCOL[s.ic],s.a*.66,s.n||16,HW(S.gt*.055)+si*.37,(u,j)=>{const v=1-u,h=((j*.618)%1)*2-1,wide=(26+190*u*u)*k;
   return[v*v*x+2*v*u*C[0]+u*u*N[0]+h*wide*1.5+Math.sin(HW(S.gt*.5)+j*1.9)*(10+26*u),v*v*y+2*v*u*C[1]+u*u*N[1]+Math.cos(j*2.7)*wide*.55+Math.cos(HW(S.gt*.42)+j*1.3)*(8+16*u),(74+150*u)*k,ramp(0,.12,u)*(1-ramp(.66,1,u))*(1-ramp(g-.25,g,u))]});
  /* smoke and dust are soft at the source too; the other smells show the thing they come from */
  if(SMOKY[s.ic]){const q=(s.s||1.2)*k*(.7+.3*Math.min(1,s.g*2));haze(c,SCOL[s.ic],s.a*.7,8,0,(u,j)=>[x+Math.cos(j*2.4)*44*q+Math.sin(HW(S.gt*.7)+j)*7,y+Math.sin(j*2.4)*30*q-j%3*10+Math.cos(HW(S.gt*.6)+j*1.7)*6,(58+j%3*14)*q,.95])}});
 L.forEach((s,si)=>{if(!SMOKY[s.ic])icon(c,s.ic,at(s.u),s.y+HW(Math.sin(S.gt*1.4+si)*5),(s.s||1.15)*(.6+.4*Math.min(1,s.g*2)),s.a)})}
/* a small framed close-up, as in a comic */
function inset(c,x,y,rx,ry,a,f){const e=eio(clamp(a,0,1));c.save();c.globalAlpha=e;c.translate(x,y+(1-e)*60);const P2=new Path2D(dSmooth(Array.from({length:18},(_,i)=>{const a=i/18*6.2832,q=1.01+.014*Math.sin(i*2.6);return[Math.cos(a)*rx*q,Math.sin(a)*ry*q]}),true));c.save();c.clip(P2);f(c);c.restore();line(c,16,INK);c.stroke(P2);line(c,9,PAPER);c.stroke(P2);c.restore()}
function drawFeel(c){const t=HW(S.gt),W0=VIS[0],W1=VIS[1],mid=at(.5),wd=(W1-W0)/2,k=S.tall?.72:1,b=S.beat;
 if(FX.heat>.01){c.save();c.globalAlpha=FX.heat*.2;c.fillStyle='#E8642E';c.fillRect(-500,-500,2600,2000);c.globalAlpha=FX.heat*.85;for(let i=0;i<8;i++){const x=at(.06+i*.126),o=(t*.16+i*.37)%1,y=640-o*330,L=[];for(let j=0;j<=6;j++)L.push([x+Math.sin(j*1.5+t*1.1+i)*13,y-j*24]);const P2=new Path2D(dSmooth(L,false));c.globalAlpha=FX.heat*Math.sin(Math.PI*(RM?.5:o))*.8;line(c,11,INK);c.stroke(P2);line(c,6,ORANGE);c.stroke(P2)}c.restore()}
 for(const[m,a]of[[0,FX.press],[1,FX.press]])if(a>.01){const e=eio(a),br=1+.012*Math.sin(t*1.6+m*2);c.save();if(m){c.translate(W1+(1-e)*520-(S.tall?-90:20)*1,190);c.scale(-br,br)}else{c.translate(W0-(1-e)*520+(S.tall?-90:20),170);c.scale(br,br)}SART['press'+m].draw(c,1);c.restore()}
 if(FX.route>.01){const e=eio(clamp(FX.route,0,1)),hx=SN.hx,q=u=>{const v=1-u;return[v*v*985+2*v*u*910+u*u*760+hx,v*v*735+2*v*u*600+u*u*490]};c.save();for(let i=0;i<7;i++){const u=i/7;if(u>e)break;const a=q(u),z=q(u+.075),s=1-u*.35;for(const[w,col]of[[34*s,INK],[22*s,MUST]]){line(c,w,col);c.beginPath();c.moveTo(...a);c.lineTo(...z);c.stroke()}}
  if(e>.9){c.globalAlpha=(e-.9)*10;for(const[w,col]of[[30,INK],[19,TERRA]]){line(c,w,col);c.beginPath();c.moveTo(705+hx,404);c.lineTo(785+hx,478);c.moveTo(785+hx,404);c.lineTo(705+hx,478);c.stroke()}}c.restore()}
 if(FX.stare>.01){const T=titaAt(),s=T.k;c.save();for(const ex of[-.35,.37])for(let i=0;i<3;i++){const u=(t*.3+i/3)%1;c.globalAlpha=FX.stare*(RM?.6:Math.sin(Math.PI*u));line(c,6,TERRA);c.beginPath();c.arc(T.x+SN.hx+ex*300*s,T.y+SN.hy-6*s,(72+u*70)*s,0,6.3);c.stroke()}c.restore()}
 if(FX.ears>.01&&!thinView()){c.save();for(const m of[0,1])for(let i=0;i<4;i++){const u=1-(t*.45+i/4)%1,r=70+u*230;c.globalAlpha=FX.ears*(RM?.7:Math.sin(Math.PI*u));for(const[w,col]of[[13,INK],[7,TERRA]]){line(c,w,col);c.beginPath();c.arc(m?W1-70*k:W0+70*k,430,r*k,m?Math.PI-.6:-.6,m?Math.PI+.6:.6);c.stroke()}}c.restore()}
 if(FX.prick>.01){c.save();c.translate(mid,S.tall?300:400);for(const[a,r1,r2,n]of SART.prick){const z=1-.045*Math.sin(t*2+n*2)-.05*b,X=Math.cos(a)*wd*1.02,Y=Math.sin(a)*(S.tall?580:445);if(Y>300)continue;c.globalAlpha=FX.prick;for(const[w,col]of[[10,INK],[5.5,n?TERRA:MUST]]){line(c,w,col);c.beginPath();c.moveTo(X*r1*z,Y*r1*z);c.lineTo(X*r2,Y*r2);c.stroke()}}c.restore()}
 if(FX.startle>.01){const e=FX.startle,s=1.35-.35*eio(clamp(e*1.6,0,1)),L=[];for(let i=0;i<44;i++){const a=i/44*6.2832,r=i%2?1.12:.8-(i%3)*.05;L.push([mid+Math.cos(a)*wd*r*s,390+Math.sin(a)*400*r*s])}c.save();c.globalAlpha=Math.min(1,e*1.5);const d='M'+L.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z';c.fillStyle=MUST_L;c.fill(new Path2D('M-600 -600H2200V1600H-600Z'+d),'evenodd');line(c,6,INK);c.stroke(new Path2D(d));c.restore()}
 if(FX.tangle>.01){const e=clamp(FX.tangle,0,1);c.save();c.translate(mid,225);c.scale(k*1.05,k*1.05);c.rotate(Math.sin(t*.7)*.03);c.setLineDash([SART.tl*eio(e),SART.tl]);c.globalAlpha=Math.min(1,e*4);line(c,19,PAPER);c.stroke(SART.tangle);line(c,8,INK);c.stroke(SART.tangle);c.restore()}
 if(FX.sweat>.01)for(let i=0;i<9;i++){const u=(t*(.07+i%3*.018)+i*.31)%1,x=at([.05,.13,.24,.36,.5,.63,.75,.87,.95][i]);icon(c,'drop',x+Math.sin(u*9+i)*5,150+u*520,(.95+(i%3)*.3)*k,FX.sweat*clamp(Math.sin(Math.PI*u)*2.2,0,1))}
 if(FX.wind>.01){c.save();for(let i=0;i<7;i++){const u=RM?.5:(t*(.21+i%3*.04)+i*.29)%1,y=150+i*72,x=W1+260-u*(W1-W0+760),L=[];for(let j=0;j<=10;j++)L.push([x+j*42,y+Math.sin(j*.75+i)*13]);if(i%2)L.unshift([x+34,y+42],[x-4,y+48],[x-22,y+22]);const P2=new Path2D(dSmooth(L,false));c.globalAlpha=FX.wind*.95;line(c,11,INK);c.stroke(P2);line(c,6,'#FFFFFF');c.stroke(P2)}c.restore();
  for(let i=0;i<8;i++){const u=RM?.5:(t*(.17+i%4*.03)+i*.41)%1;icon(c,'leaf',W1+60-u*(W1-W0+120),140+i*66+Math.sin(u*8+i)*34,1.1,FX.wind,-u*7)}}
 if(FX.joy>.01){for(let i=0;i<7;i++){const a=-2.75+i*.39,x=mid+Math.cos(a)*wd*.62,y=470+Math.sin(a)*300+Math.sin(t*1.8+i*1.3)*12;if(i%2){c.save();c.globalAlpha=FX.joy;c.translate(x,y);c.scale(.36*k,.36*k);c.rotate(Math.sin(t*1.8+i)*.06);SA.toy[0].draw(c,1);for(const wx of[92,612])wheel(c,-238+wx*.68,62,38,t*3);c.restore()}else icon(c,i%4?'star':'heart',x,y,(i%4?1.15:.62)*k,FX.joy,Math.sin(t*1.2+i)*.16)}}
 if(FX.story>.01){const x=S.tall?mid:mid-20,y=290;for(const[dx,dy,r]of[[60,205,17],[34,262,11],[14,304,7]]){c.save();c.globalAlpha=clamp(FX.story*2-1,0,1);c.beginPath();c.arc(x+dx,y+dy,r*1.5,0,6.3);c.fillStyle=PAPER;c.fill();line(c,6,INK);c.stroke();c.restore()}
  inset(c,x,y,232*k,152*k,FX.story,c=>{c.scale(k,k);c.fillStyle='#CFE6E4';c.fillRect(-300,-300,600,600);c.fillStyle=ROAD;c.fillRect(-300,74,600,200);const d=Math.sin(t*1.3)*16;c.save();c.translate(d+4,34);c.scale(.68,.68);SA.toy[0].draw(c,1);for(const wx of[92,612])wheel(c,-238+wx*.68,62,38,t*4);c.restore()});
  for(const[i,dx,dy]of[[0,-215,-118],[1,214,-122],[2,-8,-178]])icon(c,i===2?'heart':'star',x+dx*k,y+dy*k+Math.sin(t*1.7+i*2)*8,(i===2?.6:1.2)*k,FX.story,Math.sin(t*1.2+i)*.16)}
 if(FX.quest>.01){c.save();c.textAlign='center';c.textBaseline='middle';for(let i=0;i<3;i++){const x=mid+(i-1)*150*k,y=250+Math.abs(i-1)*46+Math.sin(t*1.7+i)*9;c.globalAlpha=clamp(FX.quest*3-i,0,1);c.font=`400 ${(i===1?170:120)*k}px "Gochi Hand",system-ui,sans-serif`;c.lineJoin='round';c.lineWidth=16;c.strokeStyle=INK;c.strokeText('?',x,y);c.fillStyle=[INDIGO_L,MUST,PINK][i];c.fillText('?',x,y)}c.restore()}
 if(FX.feet>.01)inset(c,S.tall?mid:mid+72,400,Math.min(300,wd*.9),232,FX.feet,c=>{const n=S.tall?.95:1.04;c.scale(n,n);SART.feet.draw(c,1);for(let i=0;i<3;i++){const u=(t*.32+i/3)%1;c.globalAlpha=RM?.7:Math.sin(Math.PI*u)*.9;line(c,4,'#FFFFFF');c.beginPath();c.ellipse(0,122,96+u*150,22+u*40,0,0,6.3);c.stroke()}c.globalAlpha=1;SART.feet2.draw(c,1);
  /* cold */for(const[x,y]of[[-226,-20],[222,-34],[-238,-150],[232,-164]]){line(c,5,INDIGO);c.beginPath();for(let i=0;i<3;i++){const a=i*Math.PI/3+.2;c.moveTo(x+Math.cos(a)*21,y+Math.sin(a)*21);c.lineTo(x-Math.cos(a)*21,y-Math.sin(a)*21)}c.stroke()}});
 drawPinch(c,FX.cheek);
 if(FX.heart>.01){const x=at(S.tall?.82:FX.cheek>.01||SN.hu?.2:.8),y=S.tall?600:565,s=(1+.22*b)*1.15*k;c.save();c.globalAlpha=FX.heart;for(let i=0;i<2;i++){line(c,6,TERRA);c.globalAlpha=FX.heart*b*(1-i*.4);c.beginPath();c.arc(x,y,(96+i*30+(1-b)*36)*k,-.7,.7);c.stroke();c.beginPath();c.arc(x,y,(96+i*30+(1-b)*36)*k,Math.PI-.7,Math.PI+.7);c.stroke()}c.globalAlpha=1;icon(c,'heart',x,y,s,FX.heart);c.restore()}}
/* what a sense adds to the scene itself: hanging packs, a reaching hand, glare, sparkle on the fish */
function drawSights(c){const t=HW(S.gt);
}
function drawGlare(c){const t=HW(S.gt);if(FX.glare>.01){c.save();for(const[x,y,r,p]of[[270,190,.95,0],[1350,185,1.2,1.4]]){const X=x+SN.hx,Y=y+SN.hy,g=FX.glare*(1+.05*Math.sin(t*1.1+p));for(const[k,a]of[[1.35,.26],[.8,.4],[.34,.95]]){const L=[];for(let i=0;i<20;i++){const an=i/20*6.2832+.1+t*.03,q=(i%2?150:290)*r*k*g;L.push([X+Math.cos(an)*q,Y+Math.sin(an)*q*.86])}c.globalAlpha=a*FX.glare;c.fillStyle='#FFFFFF';c.beginPath();L.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fill()}}c.restore()}}
function drawShine(c){const t=HW(S.gt);
 if(FX.shine>.01){c.save();for(let i=0;i<9;i++){const x=90+i*120+SN.hx,y=500+(i*47%110)+SN.hy,u=.5+.5*Math.sin(t*1.5+i*1.9),q=(12+18*u);c.globalAlpha=FX.shine*(.35+.65*u);c.fillStyle='#FFFFFF';line(c,2.6,INK);c.beginPath();c.moveTo(x,y-q);c.quadraticCurveTo(x,y,x+q,y);c.quadraticCurveTo(x,y,x,y+q);c.quadraticCurveTo(x,y,x-q,y);c.quadraticCurveTo(x,y,x,y-q);c.fill();c.stroke()}c.restore()}
 if(FX.colors>.01){const col=[MUST,TERRA,SAGE,ORANGE,'#C7B8E0',PINK,INDIGO_L];c.save();for(let i=0;i<34;i++){const r=(i*.618)%1,s=(i*.367+.13)%1,x=at(.03+.94*r)+Math.sin(t*.8+i)*9,y=(s<.36?205+s*170:s*330+300)+Math.cos(t*.9+i*2)*9;const q=(17+(i%4)*8)*clamp(FX.colors*2.4-i/34*1.4,0,1);if(q<1)continue;c.fillStyle=col[i%7];line(c,3.4,INK);c.beginPath();c.ellipse(x,y,q,q*.93,0,0,6.3);c.fill();c.stroke()}c.restore()}}
/* scene 7: Andi holds on tighter. The view closes in on the two hands and Andi's other hand comes up and folds around Nanay's.
   g goes from 0 to 1. Everything is drawn by drawClasp in engine.js, only nearer. */
const GRIP=()=>{const e=eio(clamp(FX.grip,0,1)),k=lerp(1,S.tall?1.25:1.62,e);return{e,k,x:lerp(494,S.tall?at(.5):770,e),y:lerp(596,S.tall?470:430,e)}};
function gripHand(b,x,y){const e=eio(clamp((FX.grip-.3)/.7,0,1)),sq=RM?0:Math.sin(HW(S.gt)*3.4)*2.2;if(e<=0)return;
 const H=[x+lerp(300,446,e),y+lerp(1010,664,e)+sq],q=limbHand(b,[x+330,y+1330],[x+352,y+980],H,84,62,'grip',{sw:2.6,ln:2,k:.98,flip:1,turn:.28}).q;b.add(cuffD(q,90,60,150),MUST,{sw:2.6})}
function drawGripLines(c){const G=GRIP(),t=HW(S.gt);c.save();c.globalAlpha=clamp(FX.grip*2-1,0,1);c.translate(G.x,G.y);for(const p of[0,1]){line(c,p?7:13,p?TERRA:INK);c.beginPath();for(let i=0;i<10;i++){const a=-2.75+i*.29,q=1+.05*Math.sin(t*3.4+i),r1=178+(i%2)*8;c.moveTo(Math.cos(a)*r1*q,Math.sin(a)*r1*.92*q);c.lineTo(Math.cos(a)*(r1+44+(i%2)*20)*q,Math.sin(a)*(r1+44+(i%2)*20)*.92*q)}c.stroke()}c.restore()}
function drawSense(c,hx,hy){if(!SN.k&&SN.veil<.01&&!SN.live)return;SN.hx=hx;SN.hy=hy;drawSights(c);drawShine(c);drawVeil(c);drawGlare(c);drawRings(c);drawScents(c);drawFeel(c)}

/* ---------- running the cues ---------- */
function updateSense(dt){if(SN.spot){const w=SN.spot(),q=Math.min(1,dt*(SN.fresh?60:4.5));SN.fresh=false;for(let i=0;i<4;i++)SN.hole[i]=lerp(SN.hole[i],w[i],q)}
 if(!SN.k||SN.done)return;SN.t-=dt;if(SN.t>0)return;
 const prev=SN.cues[SN.i];if(prev&&prev.off)prev.off();SN.i++;SN.spans.forEach((s,i)=>s.className=i===SN.i?'now':i<SN.i?'was':'');
 const q=SN.cues[SN.i];for(const r of SN.rings)if(!r.stay)tw(r,'a',0,400);for(const r of SN.pops)tw(r,'a',0,350);SN.solo=null;
 if(!q){SN.done=true;SN.spans.forEach(s=>s.className='was');tw(SN,'veil',0,900);SN.spot=null;if(SN.k==='sees'||SN.k==='hears')tw2(V,SN.base,1000);return}
 SN.t=q.t||2.2;if(q.look)tw2(V,q.look,1000);if(q.to)for(const k in q.to)tw(S,k,q.to[k],q.ms||700);
 if(q.spot){const f=typeof q.spot==='function'?q.spot:()=>[q.spot[0]+SN.hx,q.spot[1]+SN.hy,q.spot[2],q.spot[3]];SN.fresh=!SN.spot;SN.spot=f;if(SN.k!=='feels')tw(SN,'veil',SN.k==='sees'?.6:.42,600)}
 SN.focus=q.focus?()=>q.focus:null;if(q.ring){if(Array.isArray(q.ring.p)&&!q.ring.fix)SN.focus=()=>q.ring.p[0];else if(q.ring.f)SN.focus=()=>q.ring.f===1?q.ring.p()[0]:q.ring.f;const r=Object.assign({a:0},q.ring);SN.rings.push(r);tw(r,'a',1,300)}
 if(q.pop){const r=Object.assign({a:0},q.pop);SN.pops.push(r);tw(r,'a',1,300)}
 if(q.scent){const s=Object.assign({a:0,g:0},q.scent);if(typeof s.u==='function')s.u=s.u();SN.scents.push(s);tw(s,'a',1,400);tw(s,'g',1,1500,t=>t);sniff()}
 if(q.solo)SN.solo=q.solo;
 if(q.go)q.go()}
const SKEYS=['lean','reach','tw','eyes','ear','momInt','flap','momLow'];
/* one line at a time: a row of four signs, and the line itself in parts */
async function senses(id){const o=STORY.scenes[id].senses,all=['sees','hears','smells','feels'].filter(k=>o[k]),C=CUES[id];
 SN.id=(SN.id||0)+1;SN.live=true;SN.hu=0;SN.base={yaw:goal(V,'yaw'),pitch:goal(V,'pitch')};const keep={};for(const k of SKEYS)keep[k]=goal(S,k);SN.keep=keep;
 for(const k of all){const c=C[k]||{};SN.id++;
  const el=$('sense');el.innerHTML='<div class="sk"></div><p></p>';for(const q of all){const b=document.createElement('b');if(q===k)b.className='on';b.innerHTML=`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true">${SICO[q]}</svg>`;const s=document.createElement('span');s.textContent=STORY.ui[q];b.append(s);el.firstChild.append(b)}
  SN.spans=o[k].split('|').map(t=>{const s=document.createElement('span');s.textContent=t;el.lastChild.append(s);return s});
  $('cap').hidden=false;$('cap').classList.remove('wide');$('who').hidden=true;$('txt').hidden=true;el.hidden=false;$('more').hidden=false;
  Object.assign(SN,{k,done:false,cues:c.cues||[],i:-1,t:.25,spot:null,solo:null});
  SN.focus=null;SN.home=c.home||null;fx('aside',k==='feels'?0:1,700);if(c.start)c.start();
  await new Promise(res=>hold(res));
  /* tidy up: only what belongs to this sense goes away; Nanay's hand comes back for the feelings */
  const cur=SN.cues[SN.i];if(cur&&cur.off)cur.off();if(c.stop)c.stop();for(const r of SN.rings)tw(r,'a',0,350);for(const r of SN.pops)tw(r,'a',0,300);SN.spot=null;tw(SN,'veil',0,450);
  if(k==='smells')for(const s of SN.scents)tw(s,'a',0,450);
  if(k!=='feels'){for(const f of['glare','shine','colors'])if(FX[f]>0)fx(f,0,500);if(!SN.done)tw2(V,SN.base,900);for(const q of SKEYS)if(goal(S,q)!==keep[q])tw(S,q,keep[q],700)}}
 SN.k=null;SN.solo=null;SN.focus=SN.home=null;SN.done=true;S.heart=0;for(const f in FX)if(goal(FX,f)>0)fx(f,0,600);for(const s of SN.scents)tw(s,'a',0,600);for(const q of SKEYS)if(goal(S,q)!==keep[q])tw(S,q,keep[q],700);tw2(V,SN.base,900);
 const id0=SN.id;setTimeout(()=>{if(SN.id===id0){SN.rings=[];SN.pops=[];SN.scents=[];SN.live=false}},900)}
function resetSense(){SN.id=(SN.id||0)+1;Object.assign(SN,{k:null,done:false,cues:[],i:-1,veil:0,spot:null,solo:null,focus:null,home:null,scents:[],rings:[],pops:[],live:false});for(const f in FX)FX[f]=0;S.heart=0}

/* ---------- cues, scene by scene ---------- */
const track=(x,y,z,r)=>{const p=P(x,y,z);return[p[0]+SN.hx,p[1]+SN.hy,clamp(p[2]*r,90,360),clamp(p[2]*r*.86,80,300)]};
/* one more jeepney from the front. It is only seen, unless snd is true. */
const jeepBy=(d=40,snd)=>{if(J.on)engineStop();J.on=true;J.z=V.z+d;J.v=15;if(snd)engineStart()};
const jeepSpot=()=>J.on&&J.z-V.z>2.4?track(JX,1.25,J.z,1.9):[330+SN.hx,520+SN.hy,240,190];
const trikeBy=(d=3,v=4.2)=>{TR.x=0;TR.on=true;TR.z=V.z+d;TR.v=v},trikeSpot=()=>track(-1.75+(TR.x||0),.95,TR.z,1.25);
const MOUTH=()=>[800+(MOMY-V.yaw)*1100+12,-300+V.pitch*900+405-300+0];
const momFace=()=>{const x=800+(MOMY-V.yaw)*1100,y=-300+V.pitch*900;return[x+8,y-8,262,300]};
const nearJeep=()=>{const j=S.jeeps.filter(j=>j.x>-700&&j.x<900).sort((a,b)=>b.x-a.x)[0];return j?[(j.x+345)+SN.hx*.9,812-150+SN.hy*.9,440,200]:[200+SN.hx,640+SN.hy,440,200]};
const startle=()=>{fx('startle',1,220);later(1300,()=>fx('startle',0,700))};
const heart=(v=1)=>{S.heart=v;fx('heart',1,500)};
const CUES={
 mata:{
  sees:{cues:[
   {t:3.6,look:{yaw:-.3,pitch:0},go(){jeepBy(44);trikeBy(3)},spot:()=>J.on&&J.z-V.z<20&&J.z-V.z>2.4?jeepSpot():trikeSpot()},
   {t:2.6,look:{yaw:.15,pitch:0},spot:[955,365,150,205]},
   {t:2.4,look:{yaw:-1,pitch:.66},spot:momFace}]},
  hears:{cues:[
   {t:3.4,look:{yaw:-.3,pitch:0},go(){jeepBy(40,true);later(700,()=>{honk(.1,[[0,.3],[.45,.45]],-.4);sw(STORY.words.sense.piip,{sx:560,sy:330,size:60,color:MUST,life:1.9,keep:1})})},ring:{f:1,p:()=>jeepSpot().slice(0,2),r:80,c:MUST}},
   {t:2.8,look:{yaw:-1,pitch:.66},go(){mumble('mom',40,.13)},ring:{p:()=>{const m=momFace();return[m[0],m[1]+95]},r:150,w:170,c:PAPER}}]},
  smells:{start(){tw2(V,{yaw:-.35,pitch:0},900)},cues:[
   {t:2.6,go(){trikeBy(3);motor()},scent:{ic:'usok',u:.26,y:470,s:1.5}},
   {t:2.6,scent:{ic:'pandesal',u:.78,y:360,s:1.35}}]},
  feels:{cues:[
   {t:3.4,look:{yaw:-1,pitch:.66},to:{momInt:1},go(){fx('prick',1,900);heart(.9)}},
   {t:2,look:{yaw:-.62,pitch:.3},to:{momInt:.45},go(){mumble('mom',30,.05)}}]}},
 busina:{
  sees:{start(){tw(S,'ear',.0,500)},cues:[
   {t:3.2,go(){jeepBy(42)},spot:jeepSpot},{t:2.4,go(){trikeBy(4,4)},spot:trikeSpot},{t:2.4,look:{yaw:-.4,pitch:0},spot:[465,430,95,125]}]},
  hears:{cues:[
   /* one jeepney comes closer with its engine roaring and its horn on: one single animation */
   {t:4.4,go(){jeepBy(38,true);trikeBy(4,4);motor();later(450,()=>sw(STORY.words.sense.brrm,{sx:S.tall?800:700,sy:S.tall?345:548,size:64,color:TERRA_L,life:3.2,keep:1}));
     later(900,()=>{honk(.17,[[0,.55],[.8,.8]],-.3);S.horn=.55;tw(S,'ear',1,250);sw(STORY.words.horn,{sx:S.tall?720:500,sy:S.tall?250:300,size:92,color:MUST,life:2.9,keep:1})})},ring:{f:1,p:()=>jeepSpot().slice(0,2),r:100,w:260,c:MUST}}]},
  smells:{start(){tw(S,'ear',0,500)},cues:[{t:1.1,go(){motor();trikeBy(3)},scent:{ic:'usok',u:.2,y:480,s:1.6}},{t:.01,scent:{ic:'usok',u:.5,y:420,s:1.1,dip:90}},{t:1.8,scent:{ic:'usok',u:.8,y:470,s:1.3}}]},
  feels:{cues:[{t:1.9,go(){startle();S.lurch=.5}},{t:2.4,go(){heart(1)}},{t:3,to:{ear:1},go(){fx('ears');fx('prick',.8);ringOut()}}]}},
 tita:{
  sees:{cues:[
   {t:2.8,look:{yaw:-.06,pitch:0},spot:()=>[(S.tall?1010:512)+SN.hx,335+SN.hy,S.tall?160:165,270]},
   {t:2.3,look:{yaw:0,pitch:0},to:{lean:.6},spot:()=>{const t=titaAt();return[t.x+SN.hx,t.y-14+SN.hy,820*t.k,800*t.k]}},
   {t:2.8,to:{lean:.9,reach:1},ms:1500,spot:()=>[TIP[0]+4+SN.hx,TIP[1]+92+SN.hy,150,168]}]},
  hears:{cues:[
   {t:2.4,to:{lean:.7,tw:1},go(){mumble('tita',44,.15);sw(STORY.words.sense.uy,{sx:S.tall?622:1250,sy:S.tall?262:205,size:66,color:S.tall?MUST_L:PINK,life:2.4,keep:1})},ring:{fix:1,p:()=>{const t=titaAt();return[t.x+8,t.y+150*t.k]},r:150,w:190,c:PINK}},
   {t:2.5,to:{lean:.3},go(){coins();sw(STORY.words.sense.kling,{sx:S.tall?600:470,sy:500,size:54,color:MUST,life:2.4,keep:1})},ring:{p:[521,590],r:64,w:100,c:MUST}},
   {t:2.6,go(){if(!once('pabili',1.5,-.3))mumble('bata',14,.07);later(700,()=>mumble('mom',18,.05));later(1300,()=>mumble('bata',12,.05));sw(STORY.words.pabili,{sx:1120,sy:436,size:54,color:MUST_L,life:2.5,keep:1});later(900,()=>sw(STORY.words.sense.magkano,{sx:S.tall?960:930,sy:250,size:46,color:PAPER,life:2,keep:1}))},ring:{p:[1140,610],r:80,w:110,c:MUST_L}}]},
  smells:{home:770,cues:[{t:2.8,to:{lean:.7},scent:{ic:'pabango',u:()=>S.tall?.72:.605,y:S.tall?560:505,s:1.2,n:18}},{t:3,focus:1300,to:{lean:.2},go(){sizzle();if(S.tall)tw(SN.scents[0],'a',0,500)},scent:{ic:'banana',u:()=>S.tall?.62:.86,y:505,s:1.1}}]},
  feels:{home:770,cues:[{t:1.8,go(){startle();S.lurch=.4;SN.hu=1;heart(.8)}},{t:4.4,go(){S.ku=.3;tw(S,'ku',KUROT.end,(KUROT.end-.3)*1000,t=>t);fx('cheek',1,600);later((KUROT.touch-.3)*1000,squeak)},off(){fx('cheek',0,500)}},{t:3,to:{lean:1},go(){fx('stare');fx('prick')}}]}},
 ingay:{
  sees:{start(){tw(S,'ear',0,400)},cues:[
   {t:2.4,look:{yaw:.1,pitch:0},spot:[930,365,255,115]},{t:2,look:{yaw:-.05,pitch:0},spot:[640,400,610,300]},{t:2.4,look:{yaw:.1,pitch:0},spot:[925,440,250,140]},{t:2.6,look:{yaw:-.12,pitch:0},spot:[205,470,200,150]}]},
  hears:{start(){tw(S,'ear',0,400)},cues:[
   {t:3.6,solo:'videoke',go(){sw(STORY.words.handaan[0],{sx:690,sy:215,size:60,color:MUST_L,life:3.4,keep:1})},ring:{p:[672,350],r:70,w:140,c:MUST_L}},
   {t:3,solo:'hammering',go(){if(!has('hammering')){hammer();later(500,hammer);later(1000,hammer)}sw(STORY.words.sense.tok,{sx:1180,sy:S.tall?165:470,size:62,color:PAPER,life:2.8,keep:1})},pop:{ic:'martilyo',p:()=>[at(S.tall?.68:.78),S.tall?-10:310],hit:1,s:1.35},ring:{p:()=>[at(S.tall?.68:.78),S.tall?-10:310],r:120,w:110}},
   {t:3,solo:'construction',go(){drill(.11,.9);later(1300,()=>drill(.11,1));sw(STORY.words.sense.drill,{sx:1180,sy:S.tall?165:470,size:66,color:TERRA_L,life:2.8,keep:1})},pop:{ic:'barena',p:()=>[at(S.tall?.68:.78)+Math.sin(HW(S.gt*60))*2,S.tall?-10:310],s:1.4},ring:{p:()=>[at(S.tall?.68:.78),S.tall?-10:310],r:130,w:110,c:TERRA_L}}]},
  feels:{cues:[{t:2,go(){heart(.9);fx('prick',.9)}},{t:3.6,go(){fx('tangle',1,3200);[0,2,1,3,5].forEach((n,i)=>later(i*620,()=>sw(STORY.words.handaan[n],{sx:[430,1180,520,1130,840][i],sy:[430,240,250,520,560][i],size:46,color:[MUST_L,PAPER,PINK,TERRA_L,MUST][i],life:2.6,keep:1})))}}]}},
 daan:{
  sees:{start(){tw(S,'ear',0,400)},cues:[{t:2.4,spot:[930,464,450,90]},{t:2.4,look:{yaw:.12,pitch:0},spot:[1240,264,205,98]},{t:2.6,look:{yaw:0,pitch:0},spot:[1015,430,120,200]}]},
  hears:{cues:[
   {t:3,solo:'roadwork',go(){if(!has('roadwork')){drill(.1,.8);later(1100,()=>drill(.1,.9))}S.lurch=.15;sw(STORY.words.daan[0],{sx:1110,sy:190,size:58,color:TERRA_L,life:2.8,keep:1})},ring:{p:[1090,440],r:90,w:170,c:TERRA_L}},
   {t:2.5,solo:'none',go(){mumble('mom',26,.14);sw(STORY.words.daan[1],{sx:900,sy:205,size:52,color:MUST,life:2.4,keep:1})},ring:{p:[1015,325],r:75,w:120,c:MUST}},
   {t:3.8,solo:'none',go(){if(!once('truck',1.2,-.4))motor();trikeBy(3.5,.3);TR.x=.35;tw(TR,'x',1.05,1500);later(2300,()=>tw(TR,'x',7,3200));motor();later(900,()=>{motor();honk(.07,[[0,.25]],-.5)});sw(STORY.words.daan[3],{sx:1330,sy:590,size:58,color:PAPER,life:2.8,keep:1})},ring:{f:1100,p:()=>trikeSpot().slice(0,2),r:120,w:130}}]},
  smells:{cues:[{t:2.2,scent:{ic:'semento',u:.27,y:400,s:1.35}},{t:2.2,scent:{ic:'alikabok',u:.5,y:430,s:1.4,dip:70}},{t:2.4,scent:{ic:'usok',u:.86,y:400,s:1.35}}]},
  feels:{cues:[{t:2.4,go(){fx('quest',1,1000)},off(){fx('quest',0,400)}},{t:2,go(){heart(1)}},{t:3,go(){fx('route',1,1900);fx('prick',.8)},off(){fx('route',0,500);fx('prick',0,500)}},{t:3.4,go(){fx('grip',1,1300)}}]}},
 palengke:{
  sees:{start(){tw(S,'eyes',0,500);tw(S,'ear',0,500)},cues:[
   {t:2.6,look:{yaw:.0,pitch:0},spot:[770,440,400,205]},{t:3,look:{yaw:.1,pitch:.08},go(){fx('glare',1,1500)},off(){fx('glare',.55,600)},spot:()=>[1340+SN.hx,200+SN.hy,330,200]},{t:3.2,look:{yaw:.05,pitch:0},go(){fx('colors',1,2400)},spot:()=>[at(.5),430,(VIS[1]-VIS[0])*.49,270]}]},
  hears:{start(){tw(S,'eyes',0,500);tw(S,'ear',0,400)},cues:[
   {t:2.3,go(){mumble('tita',22,.14);sw(STORY.words.palengke[0],{sx:S.tall?700:330,sy:300,size:58,color:MUST,life:2.2,keep:1})},ring:{p:()=>[at(.06),400],r:120,w:150,c:MUST}},
   {t:2.3,go(){mumble('mom',20,.15);sw(STORY.words.palengke[1],{sx:820,sy:225,size:60,color:PINK,life:2.2,keep:1})},ring:{p:[745,345],r:80,w:150,c:PINK}},
   {t:2.4,go(){basin();later(1050,()=>basin(.22));S.lurch=.25;sw(STORY.words.palengke[2],{sx:S.tall?800:1250,sy:590,size:70,color:TERRA_L,life:2.2,keep:1})},pop:{ic:'banyera',p:()=>[at(S.tall?.72:.79),420],hit:1,s:1.4},ring:{p:()=>[at(S.tall?.72:.79),420],r:140,w:120,c:TERRA_L}},
   {t:3.2,solo:'market',go(){[3,4,5].forEach((n,i)=>later(i*430,()=>{mumble(['tita','mom','bata'][i],20,.09);sw(STORY.words.palengke[n],{sx:[430,1120,790][i],sy:[290,250,480][i],size:54,color:[PAPER,MUST_L,SAGE_L][i],life:2.6,keep:1})}))},ring:{p:()=>[at(.5),400],r:150,w:(VIS[1]-VIS[0])*.3}}]},
  smells:{cues:[{t:1.8,scent:{ic:'isda',u:.11,y:500,s:1.25,dip:-40}},{t:1.6,scent:{ic:'karne',u:.3,y:530,s:1.05,dip:-20}},{t:1.6,scent:{ic:'basa',u:.5,y:520,s:1.05}},{t:1.6,scent:{ic:'mangga',u:.7,y:530,s:1.05,dip:-20}},{t:2,scent:{ic:'pawis',u:.89,y:500,s:1.2,dip:-40}}],start(){tw(S,'eyes',S.tall?0:.12,500);tw(S,'ear',0,400)}},
  feels:{start(){tw(S,'eyes',0,400);tw(S,'ear',0,400)},cues:[{t:2.1,go(){fx('heat',1,900)}},{t:2.1,go(){fx('sweat',1,700)}},{t:2.4,go(){fx('press',.62,1500);heart(.9)}},{t:3.2,go(){fx('press',1,2000);fx('prick',.8)}}]}},
 isda:{
  sees:{cues:[{t:2.6,look:{yaw:0,pitch:0},go(){fx('shine')},spot:[620,555,500,105]},{t:2.4,look:{yaw:.15,pitch:0},spot:()=>[1010+SN.hx*.8,250+SN.hy*.8,150,190]},{t:2.4,look:{yaw:.3,pitch:0},spot:[1290,470,235,330]}]},
  hears:{cues:[
   {t:2.4,go(){mumble('tita',24,.075);sw(STORY.words.isda[0],{sx:S.tall?800:560,sy:250,size:50,color:MUST_L,life:2.3,keep:1})},ring:{f:1,p:()=>[500+SN.hx*.8,400+SN.hy*.8],r:110,w:110,c:MUST_L}},
   {t:3.2,solo:'fish',go(){if(!has('fish')){for(let i=0;i<5;i++)later(i*260,()=>noiseBurst(ac?ac.currentTime:0,3600,3,.05,.07))}sw(STORY.words.isda[1],{sx:S.tall?760:850,sy:340,size:54,color:PAPER,life:3,keep:1})},pop:{ic:'kutsilyo',p:()=>[at(S.tall?.55:.53),470],hit:1,s:1.15},ring:{f:700,p:()=>[at(S.tall?.55:.53),470],r:130,w:80}},
   {t:2.4,go(){mumble('bata',14,.09);sw(STORY.words.sense.laro,{sx:1290,sy:235,size:60,color:SAGE_L,life:2.3,keep:1})},ring:{p:[1290,445],r:140,w:110,c:SAGE_L}}]},
  smells:{home:640,cues:[{t:2.8,scent:{ic:'isda',u:.45,y:455,s:1.25,dip:60}},{t:2.6,scent:{ic:'yelo',u:.6,y:470,s:1.05,dip:60}}]},
  feels:{home:760,cues:[{t:3.4,go(){fx('feet',1,700);drip()},off(){fx('feet',0,400)}},{t:3.2,go(){fx('story',1,600);happy()}},{t:2.8,go(){fx('story',0,600);fx('quest',1,1000)}}]}},
 shed:{
  sees:{cues:[{t:7,look:{yaw:0,pitch:-.3},spot:nearJeep}]},
  hears:{cues:[{t:5,look:{yaw:0,pitch:-.3},go(){sw(STORY.words.shed[0],{sx:560,sy:330,size:74,color:TERRA_L,life:2.6,keep:1});later(2100,()=>{honk(.1,[[0,.7]],.2);sw(STORY.words.shed[1],{sx:1000,sy:400,size:80,color:MUST,life:2.2,keep:1})})},ring:{f:1,p:()=>nearJeep().slice(0,2),r:210,w:150,c:MUST}}]},
  feels:{start(){tw(S,'flap',.0,500)},cues:[{t:3,go(){fx('wind',1,700);gust()},off(){fx('wind',.35,900)}},{t:3.4,to:{eyes:.42},ms:1500,go(){later(1700,()=>tw(S,'eyes',.3,900))},off(){tw(S,'eyes',0,900)}},{t:3.4,to:{flap:1},ms:800,go(){fx('joy');happy()}}]}}};
/* the ringing that stays in the ears after a loud noise, very soft */
function ringOut(){if(ac)ping('sine',3300,ac.currentTime,2.4,.012)}
