/* ---------- state ---------- */
const S={gt:0},V={},T={},J={on:false},keys={},words=[],tweens=[],waiters=[];
const TRIG=[
 {z:14,f:()=>toast(STORY.toasts.sabay,4200)},
 {z:20,f:()=>{SND.last='dog';if(!once('dog',1,-.6))bark();word('Aw! Aw!',{wx:-3.7,wy:.9,wz:24,size:40,color:TERRA_L,life:1.8});addStress(3)}},
 {z:23,f:()=>toast(STORY.toasts.filter,4800)},
 {z:46,f:()=>toast(STORY.toasts.tita,3000)},
 {z:53,f:()=>{if(once('pabili',1,.5))word(STORY.words.pabili,{wx:4.4,wy:2.6,wz:70,size:34,color:MUST_L,life:2.6})}},
 {z:90,f:()=>{S.area='handaan'}},
 {z:137,f:()=>{S.area='daan'}},
 {z:202,f:()=>{S.area='palengke'}}];
/* The meter: a scene's trigger can bring Andi close to the edge, but only an unhelpful choice tips it over. */
const CAP=96,CALM=24,FLOOR=12;
let advanceFn=null,chooseFn=null,cardFn=null,walkHeld=false,running=false;
const MOMY=-1.0;
function reset(){
 Object.assign(S,{mode:'third',stress:15,shown:15,phones:false,canWalk:false,look:false,speed:0,bob:0,ear:0,lean:0,tw:0,reach:0,mano:0,kurot:0,ku:0,momInt:0,momLow:0,wave:0,toy:0,ph:0,lurch:0,quiet:0,melt:false,calm:false,chaos:false,chaosT:0,fade:0,fadeCol:[247,242,231],choosing:false,horn:0,beat:0,logT:0,wordT:2,nextBeat:0,log:[],marks:[],picks:[],melted:false,area:null,areaT:1,amb:null,ambSoft:false,chaosAmb:null,scene:null,ambT:0,note:0,set:null,jeeps:[],jeepT:0,count:0,kid:0,kidPose:'front',flap:0,drive:0,ft:0,eyes:0,shade:0,cross:false,toyHeld:0,path:null,mix:0,row:0,want:0,pay:0,paid:0,give:0,hold:0,inbag:0,music:false,focus:800,wheel:0,wheelV:0});
 Object.assign(V,{z:0,yaw:0,pitch:0});Object.assign(T,{x:520,zoom:0});
 CX=3.0;EY=1.05;resetSense();
 if(J.on)engineStop();J.on=false;TRIG.forEach(t=>t.done=false);words.length=0;tweens.length=0;waiters.length=0;muffle(false);$('phTag').hidden=true}
function addStress(d){S.stress=d<0?Math.max(Math.min(S.stress,FLOOR),S.stress+d):Math.min(Math.max(CAP,S.stress),S.stress+d)}
function mark(label){S.marks.push({t:S.gt,label})}
/* where Andi stands across the street (x) and how high the eyes are (y), so both can glide */
const CAM={get x(){return CX},set x(v){CX=v},get y(){return EY},set y(v){EY=v}};
function tw(o,k,to,ms,e=eio){for(let i=tweens.length-1;i>=0;i--)if(tweens[i].o===o&&tweens[i].k===k)tweens.splice(i,1)[0].r();
 return new Promise(r=>{tweens.push({o,k,f:o[k],to,d:Math.max(.001,ms/1000),t:0,e,r})})}
function tw2(o,m,ms){return Promise.all(Object.keys(m).map(k=>tw(o,k,m[k],ms)))}
function until(c){return new Promise(r=>waiters.push({c,r}))}
const wait=ms=>new Promise(r=>setTimeout(r,ms));

/* ---------- audio ---------- */
let ac=null,master,dry,lp,ambG,hissG,humG,ringG,padG,wb,muted=false;
function initAudio(){
 if(ac)return;try{ac=new(window.AudioContext||window.webkitAudioContext)()}catch(e){ac=null;return}
 master=ac.createGain();master.gain.value=.9;lp=ac.createBiquadFilter();lp.type='lowpass';lp.frequency.value=18000;lp.Q.value=.5;
 const comp=ac.createDynamicsCompressor();comp.threshold.value=-18;comp.knee.value=6;comp.ratio.value=10;const out=ac.createGain();out.gain.value=.85;
 master.connect(lp);lp.connect(comp);comp.connect(out);out.connect(ac.destination);
 dry=ac.createGain();dry.gain.value=.9;dry.connect(comp);   // what plays inside the headphones, never muffled
 const n=ac.sampleRate*2,bb=ac.createBuffer(1,n,ac.sampleRate);wb=ac.createBuffer(1,n,ac.sampleRate);const d=bb.getChannelData(0),e=wb.getChannelData(0);let last=0;
 for(let i=0;i<n;i++){const w=Math.random()*2-1;e[i]=w;last=(last+.02*w)/1.02;d[i]=last*3.5}
 const loop=(b,type,f,q)=>{const s=ac.createBufferSource();s.buffer=b;s.loop=true;const fl=ac.createBiquadFilter();fl.type=type;fl.frequency.value=f;fl.Q.value=q;const g=ac.createGain();g.gain.value=0;s.connect(fl);fl.connect(g);g.connect(master);s.start();return g};
 ambG=loop(bb,'lowpass',520,.7);hissG=loop(wb,'highpass',3200,.7);
 const osc=(type,f,g)=>{const o=ac.createOscillator();o.type=type;o.frequency.value=f;o.connect(g);o.start();return o};
 humG=ac.createGain();humG.gain.value=0;const hf=ac.createBiquadFilter();hf.type='lowpass';hf.frequency.value=200;humG.connect(hf);hf.connect(master);osc('sawtooth',60,humG);
 ringG=ac.createGain();ringG.gain.value=0;ringG.connect(master);osc('sine',3400,ringG);
 padG=ac.createGain();padG.gain.value=0;padG.connect(master);for(const f of[196,247,294,392])osc('sine',f,padG)}
function setG(g,v){if(ac)g.gain.setTargetAtTime(v,ac.currentTime,.15)}
function tone(type,f,t0,dur,peak,f2){if(!ac)return;const o=ac.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t0);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t0+dur);const g=ac.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(peak,t0+.012);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);o.connect(g);g.connect(master);o.start(t0);o.stop(t0+dur+.05)}
function noiseBurst(t0,f,q,peak,dur){if(!ac)return;const s=ac.createBufferSource();s.buffer=wb;const fl=ac.createBiquadFilter();fl.type='bandpass';fl.frequency.value=f;fl.Q.value=q;const g=ac.createGain();g.gain.setValueAtTime(.0001,t0);g.gain.exponentialRampToValueAtTime(peak,t0+.008);g.gain.exponentialRampToValueAtTime(.0001,t0+dur);s.connect(fl);fl.connect(g);g.connect(master);s.start(t0);s.stop(t0+dur+.05)}
function curve(k){const n=1024,c=new Float32Array(n);for(let i=0;i<n;i++){const x=i*2/n-1;c[i]=(1+k)*x/(1+k*Math.abs(x))}return c}
function horn(){if(!ac)return;if(once('honk',1)){setTimeout(()=>once('honk',1.15),950);return}const t=ac.currentTime,ws=ac.createWaveShaper();ws.curve=curve(6);const g=ac.createGain();g.gain.value=0;ws.connect(g);g.connect(master);
 for(const[s,d]of[[0,.7],[.95,1.1]]){g.gain.setValueAtTime(0,t+s);g.gain.linearRampToValueAtTime(.22,t+s+.03);g.gain.setValueAtTime(.22,t+s+d);g.gain.linearRampToValueAtTime(0,t+s+d+.06)}
 for(const f of[415,494]){const o=ac.createOscillator();o.type='square';o.frequency.value=f;o.connect(ws);o.start(t);o.stop(t+2.3)}}
function engineStart(){if(!ac)return;if(has('jeepney')){J.snd=voice('jeepney');J.snd.real=true;pass(J.snd,95,-4.2,1);return}const g=ac.createGain();g.gain.value=0;const f=ac.createBiquadFilter();f.type='lowpass';f.frequency.value=420;
 const o1=ac.createOscillator(),o2=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain();o1.type=o2.type='sawtooth';o1.frequency.value=46;o2.frequency.value=93;l.frequency.value=9;lg.gain.value=6;
 l.connect(lg);lg.connect(o1.frequency);o1.connect(f);o2.connect(f);f.connect(g);g.connect(master);[o1,o2,l].forEach(o=>o.start());J.snd={g,os:[o1,o2,l]}}
function engineStop(){if(J.snd&&J.snd.real)endVoice(J.snd,.7);else if(J.snd&&ac){const t=ac.currentTime;J.snd.g.gain.setTargetAtTime(0,t,.2);J.snd.os.forEach(o=>o.stop(t+1))}J.snd=null}
function bark(){if(!ac)return;const t=ac.currentTime;noiseBurst(t,700,2.5,.35,.13);noiseBurst(t+.22,650,2.5,.3,.14)}
function bell(){if(!ac)return;const t=ac.currentTime;for(let i=0;i<2;i++){tone('sine',1760,t+i*.26,.22,.05);tone('sine',2640,t+i*.26,.16,.025)}}
function motor(){if(!ac)return;tone('sawtooth',85,ac.currentTime,.8,.04,150)}
function tok(){if(!ac)return;const t=ac.currentTime;for(let i=0;i<3;i++)tone('square',240,t+i*.17,.05,.05)}
function chirp(){if(!ac)return;const t=ac.currentTime;for(let i=0;i<3;i++)tone('sine',3100,t+i*.11,.07,.02,4300)}
function squeak(){if(!ac)return;tone('sine',900,ac.currentTime,.16,.12,1600)}
function rooster(){if(!ac)return;if(once('tilaok',.7,.5)){SND.last='tilaok';return}const t=ac.currentTime,o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';f.type='bandpass';f.frequency.value=1300;f.Q.value=2;
 [[0,520],[.15,820],[.3,650],[.45,900],[.9,560]].forEach(([d,v])=>o.frequency.linearRampToValueAtTime(v,t+d));g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.06,t+.05);g.gain.setValueAtTime(.06,t+.8);g.gain.linearRampToValueAtTime(0,t+.95);
 o.connect(f);f.connect(g);g.connect(master);o.start(t);o.stop(t+1)}
function mumble(kind,len,vol){if(!ac)return;const base=kind==='tita'?300:kind==='bata'?390:kind==='soft'?195:215,v=vol||(kind==='soft'?.05:.1),n=clamp(Math.round(len/4),3,22),t0=ac.currentTime+.02;
 const o=ac.createOscillator(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';f.type='bandpass';f.Q.value=3;g.gain.value=0;o.connect(f);f.connect(g);g.connect(master);
 for(let i=0;i<n;i++){const t=t0+i*.13+Math.random()*.02;o.frequency.setValueAtTime(base*(.9+Math.random()*.3),t);f.frequency.setValueAtTime(500+Math.random()*1100,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.03);g.gain.linearRampToValueAtTime(0,t+.11)}
 o.start(t0);o.stop(t0+n*.13+.2)}
function thump(v){if(!ac)return;const t=ac.currentTime;for(const[d,m]of[[0,1],[.2,.65]]){const o=ac.createOscillator(),g=ac.createGain();o.frequency.setValueAtTime(75,t+d);o.frequency.exponentialRampToValueAtTime(38,t+d+.16);g.gain.setValueAtTime(.0001,t+d);g.gain.exponentialRampToValueAtTime(Math.max(.002,v*m),t+d+.015);g.gain.exponentialRampToValueAtTime(.0001,t+d+.2);o.connect(g);g.connect(master);o.start(t+d);o.stop(t+d+.25)}}
function surge(){if(!ac)return;const t=ac.currentTime,s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain();s.buffer=wb;s.loop=true;f.type='bandpass';f.Q.value=1;f.frequency.setValueAtTime(300,t);f.frequency.exponentialRampToValueAtTime(2200,t+1.8);
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.22,t+1.6);g.gain.exponentialRampToValueAtTime(.0001,t+4);s.connect(f);f.connect(g);g.connect(master);s.start(t);s.stop(t+4.2)}
/* background sound for each place, all generated here */
const TUNE=[392,392,440,523,494,440,392,330,349,392,440,392,330,294,330,0];
function hammer(){if(!ac)return;const t=ac.currentTime;noiseBurst(t,1900,3,.16,.06);tone('triangle',310,t,.07,.07)}
function drill(v=.07,len=.5){if(!ac)return;const t=ac.currentTime,o=ac.createOscillator(),l=ac.createOscillator(),lg=ac.createGain(),f=ac.createBiquadFilter(),g=ac.createGain();o.type='sawtooth';o.frequency.value=62;l.type='square';l.frequency.value=17;lg.gain.value=v*.5;l.connect(lg);lg.connect(g.gain);f.type='bandpass';f.frequency.value=700;f.Q.value=.6;
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.04);g.gain.setValueAtTime(v,t+len);g.gain.linearRampToValueAtTime(0,t+len+.06);o.connect(f);f.connect(g);g.connect(master);for(const x of[o,l]){x.start(t);x.stop(t+len+.1)}}
function ambience(dt){S.ambT-=dt;if(S.ambT>0||!S.amb||S.quiet>.5||S.ambSoft||has(Object.keys(PLACE[S.amb]||{})[0]))return;S.note++;const n=S.note,t=ac?ac.currentTime:0;
 if(S.amb==='videoke'){S.ambT=.27;const f=TUNE[n%16];if(f){tone('square',f,t,.24,.022);tone('sine',f*2,t,.2,.02)}if(n%4===0)tone('sine',98,t,.2,.09);if(n%7===0)hammer();if(n%23===0)drill(.05,.8)}
 else if(S.amb==='jackhammer'){S.ambT=.9+Math.random()*.7;drill(.09,.65)}
 else if(S.amb==='palengke'){S.ambT=.35+Math.random()*.4;mumble(['tita','mom','bata'][n%3],14,.028);if(n%5===0)noiseBurst(t,420,2,.12,.12)}
 else if(S.amb==='isda'){S.ambT=.8+Math.random()*.6;noiseBurst(t,3600,3,.07,.07);noiseBurst(t+.13,3300,3,.06,.07)}
 else S.ambT=1}
function muffle(on){if(ac)lp.frequency.setTargetAtTime(on?750:18000,ac.currentTime,.25)}
function toggleMute(){muted=!muted;if(ac)for(const g of[master,dry])g.gain.setTargetAtTime(muted?0:.9,ac.currentTime,.05);const l=muted?STORY.ui.muted:STORY.ui.sound;$('muteL').textContent=l;$('mute').title=l+' (M)';$('mute').classList.toggle('muted',muted)}

/* ---------- words ---------- */
function word(text,o){words.push(Object.assign({text,size:30,color:PAPER,life:2,t:0,tilt:Math.random()*6},o))}
function areaWord(){const a=STORY.words[S.area];if(!a)return;const left=Math.random()<.5;S.areaN=(S.areaN||0)+1;word(a[S.areaN%a.length],{sx:S.area==='isda'?700+Math.random()*180:S.area==='daan'?560+Math.random()*380:left?300+Math.random()*260:1040+Math.random()*300,sy:S.area==='daan'?110+Math.random()*50:210+Math.random()*(S.area==='isda'?130:190),size:34+Math.random()*16,color:[MUST_L,TERRA_L,PINK,PAPER,SAGE_L][S.areaN%5],life:2.2})}
function ambientWord(){const r=Math.random();let w;
 if(r<.2){w={text:'bzzzz',wx:4.45,wy:6.8,wz:5+18*Math.ceil((V.z-2)/18),color:INDIGO_L}}
 else if(r<.36){w={text:'brrrm',wx:-1.4,wy:1,wz:V.z+35,color:TERRA_L};motor()}
 else if(r<.5){w={text:'kling kling',wx:-3.9,wy:2.2,wz:Math.max(V.z+8,52),color:MUST_L};bell()}
 else if(r<.64){w={text:'tsismisan...',wx:5.0,wy:1.8,wz:V.z+10,color:PINK};mumble('tita',28,.035)}
 else if(r<.78){w={text:'tok tok tok',wx:-5.0,wy:2.6,wz:V.z+16,color:PAPER};tok()}
 else if(r<.9){w={text:'tiktilaok!',wx:5.2,wy:3.6,wz:V.z+30,color:TERRA_L};rooster()}
 else{w={text:'twit twit',wx:-3.4,wy:5.6,wz:V.z+9,color:SAGE_L};chirp()}
 word(w.text,Object.assign(w,{size:30,life:2.1}));}
function chaosWord(){word(STORY.words.meltdown[(Math.random()*STORY.words.meltdown.length)|0],{sx:(S.chaosN=(S.chaosN||0)+1)%2?200+Math.random()*320:1080+Math.random()*320,sy:150+Math.random()*400,size:34+Math.random()*20,color:Math.random()<.5?TERRA:PAPER,life:1.3,keep:1});const r=Math.random();if(r<.2){if(!once('dog',.8))bark()}else if(r<.4)tok()}
function drawWords(c,hx,hy){c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';
 for(const w of words){let x,y;if(w.wz!=null){const z=w.follow&&J.on?J.z:w.wz;if(z-V.z<.8)continue;const p=P(w.wx,w.wy,z);x=p[0]+hx;y=p[1]+hy}else{x=w.sx;y=w.sy}
  sx.font=`400 ${f1(w.size*(w.solid?S.tall?.82:1.4:1.2))}px "Gochi Hand"`;const hw=Math.min((VIS[1]-VIS[0])/2,sx.measureText(w.text).width/2+30);x=clamp(x,VIS[0]+hw,VIS[1]-hw);y=clamp(y-w.t*26,90,800);const soft=S.phones&&!w.keep,sz=w.size*(w.solid?S.tall?.72:1.25:1+S.shown/400)*(soft?.65:1);
  c.save();c.translate(x,y);c.rotate(Math.sin(S.gt*1.5+w.tilt)*.03);c.globalAlpha=(w.solid?clamp((w.life-w.t)*2.4,0,1):clamp(1-Math.pow(w.t/w.life,2),0,1))*(soft?.55:1);c.font=`400 ${f1(sz*1.12)}px "Gochi Hand",system-ui,sans-serif`;
  c.lineWidth=Math.max(4,sz*.15);c.strokeStyle=INK;c.strokeText(w.text,0,0);c.fillStyle=w.color;c.fillText(w.text,0,0);c.restore()}}

/* ---------- canvases, caches ---------- */
const sc=$('scene'),sx=sc.getContext('2d'),glc=$('gl');
const SKY={x0:-480,y0:-560,w:2560,h:1100},OPC={x0:-30,y0:-40,w:1660,h:990};
let W=1,H=1,DPR=1,K=1,QF=1,skyC,openC;
let ART,BAG,EARL,EARR,EARLN,EARRN,MOM,MOMX,TFACE,WAVE,LEAVES,PHONES,PHONESN,JFRONT,JSIDE,TRIKE,SKYB,OPENB;
function mkC(box){const C=document.createElement('canvas');C.width=Math.ceil(box.w*K);C.height=Math.ceil(box.h*K);return C}
function toCache(C,box,b){const c=C.getContext('2d');c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,C.width,C.height);c.setTransform(K,0,0,K,-box.x0*K,-box.y0*K);b.draw(c)}
function buildStatic(){buildSets();SKYB=skyBd();OPENB=openingBd();skyC=mkC(SKY);toCache(skyC,SKY,SKYB);openC=mkC(OPC);toCache(openC,OPC,OPENB)}
function buildArtSets(){ART=opsBd(KIT.chars(5000));BAG=bagArt(301);EARL=earArt(401);EARR=earArt(403,1);EARLN=earArtN(0);EARRN=earArtN(1);MOM=momBd(611);MOMX=momBd(611,1);TFACE=titaFaceArt(711);WAVE=waveArt();LEAVES=leavesArt(971);
 buildStreet();buildWires();buildActs();JSIDE=keep(jeepBody,31);TRIKE=keep(b=>tricycle(b,0),77);
 buildSetArt();buildSenseArt();PHONES=phonesArt();PHONESN=phonesArt(PHN,-700);JFRONT=jeepFrontBd();$('art').setAttribute('viewBox','320 330 480 540');
 $('art').innerHTML=`<defs><pattern id="spolka" width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(12)"><path d="M5 6q2.4-1.6 3.6.4t-1.8 3.1-1.8-3.5zM17.5 18.2q2.6-1.2 3.3.8t-2.1 2.6-1.2-3.4z" fill="${PAPER}"/></pattern><pattern id="shatchInk" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(-30)"><path d="M0 1H7" stroke="${INK}" stroke-width="1.1" opacity=".5"/></pattern></defs><g class="breathe">${ART.svg()}</g>`}
function resize(){DPR=Math.min(1.5,devicePixelRatio||1);W=innerWidth;H=innerHeight;for(const c of[sc,glc]){c.width=Math.round(W*DPR*QF);c.height=Math.round(H*DPR*QF)}
 const nk=clamp(Math.max(W/1600,H/900)*DPR,.6,1.25);if(Math.abs(nk-K)>.08||!skyC){K=nk;buildStatic()}}

/* ---------- live drawing ---------- */
/* the long side of the jeepney, front bumper at z = 0 */
const JX=-1.25;
function jeepBody(b){const z=0,sxp=JX+.975,z2=5.8,o=Oz(0);
 qG(b,JX-1.1,JX+1.15,z-.25,z2+.2,.01,INDIGO,{sw:0,fo:.3});
 qX(b,sxp,z,z2,.45,1.25,TERRA,o);qX(b,sxp,z,z2,.86,.98,MUST,o);qX(b,sxp,z,z2,.6,.7,SAGE,o);qX(b,sxp,z+.3,z2-.3,1.3,1.95,GLASS,o);
 for(let zp=z+.3;zp<z2-.3;zp+=.9)qX(b,sxp,zp,zp+.08,1.3,1.95,PAPER,o);qX(b,sxp,z,z2,1.95,2.3,INDIGO,o);
 for(const wz of[1.05,4.8]){discX(b,sxp,.42,wz,.42,INK,o);discX(b,sxp,.42,wz,.19,PAPER,o)}}
function drawJeep(c){const z=J.z,d=z-CAMZ;if(d>130||d+6<ZN)return;const hop=Math.sin(S.gt*11)*.008,al=clamp((130-d)/20,0,1);drawRec(c,JSIDE,0,hop,z,al);
 if(d>ZN){const a=P(JX-.975,2.7+hop,z),cc=P(JX+.975,0,z),k=(cc[0]-a[0])/195;c.save();c.globalAlpha=al*hzo(z)*clamp((d-.6)/.8,0,1);c.translate(a[0],a[1]);c.scale(k,k);JFRONT.draw(c,clamp(1/k,.35,1.15));c.restore()}}
function drawMomIntensity(c,X,Y){const k=S.momInt,r=170;c.save();c.globalAlpha=k*.75;c.strokeStyle=TERRA;c.fillStyle=TERRA;c.lineWidth=5;c.lineCap='round';
 for(let i=1;i<=3;i++){const o=Math.sin(S.gt*2.2)*i*9*k;for(const[ex,ey]of[[-59,20],[59,20]]){c.beginPath();c.ellipse(X+ex+o,Y+ey-o*.4,8,9,0,0,6.3);c.fill()}
  c.beginPath();c.moveTo(X-46-o,Y+99+o*.3);c.quadraticCurveTo(X-o,Y+125+o*.3,X+46-o,Y+99+o*.3);c.stroke()}
 c.globalAlpha=k;c.font='400 34px "Gochi Hand",system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.lineWidth=5;c.strokeStyle=INK;c.lineJoin='round';
 ['tingin','kilay','ngiti','boses','galaw','kunot','kislap'].forEach((t,i)=>{const a=i/7*6.28+S.gt*.5,x=X+Math.cos(a)*r*1.6,y=Y+Math.sin(a)*r*1.35;c.strokeText(t,x,y);c.fillStyle=i%2?MUST:PAPER;c.fillText(t,x,y)});c.restore()}
function drawOpening(c){const ex=710,ey=558,z=T.zoom,k=1+ein(z)*130,q=Math.min(1,z*1.5),m=c.getTransform(),cx=(sc.width/2-m.e)/m.a,cy=(sc.height/2-m.f)/m.d;
 c.save();c.translate(lerp(ex,cx,q),lerp(ey,cy,q));c.scale(k,k);c.translate(-ex,-ey);
 /* a phone shows more sky and more road than the picture holds */
 c.fillStyle='#BFDCDF';c.fillRect(-60,-900,1720,1000);
 c.drawImage(openC,OPC.x0,OPC.y0,OPC.w,OPC.h);c.fillStyle='#B9AC9A';c.fillRect(-60,936,1720,900);ART.draw(c,1);c.restore()}
const TR={on:false,z:0};
function drawTrike(c){const d=TR.z-CAMZ;if(d<ZN||d>120)return;drawRec(c,TRIKE,TR.x||0,Math.sin(S.gt*12)*.006,TR.z,clamp((120-d)/20,0,1))}
/* the shaded edge of the market: cool tint, awning overhead, Nanay's shoulder keeps people off */
function drawShade(c){const k=S.shade;c.save();c.globalAlpha=k*.24;c.fillStyle='#3E5A6B';c.fillRect(-60,-420,1720,1480);c.globalAlpha=k;c.translate(0,(1-k)*-160);const b=new Bd();for(let i=0;i<11;i++){const x=-60+i*158;b.add(dSmooth([[x,-440],[x+158,-440],[x+158,96],[x+79,132],[x,96]],true),i%2?PAPER:SAGE,{sw:2.6})}b.draw(c);c.restore()}
/* Andi shuts both eyes for a moment */
function drawLids(c){const e=S.eyes*470;c.save();c.fillStyle='#8A5A3C';c.strokeStyle=INK;c.lineWidth=7;for(const m of[1,-1]){const y=m>0?-80:980,q=y+m*(e+80);c.beginPath();const e0=m>0?-460:1100;c.moveTo(-60,e0);c.lineTo(-60,q-m*60);c.quadraticCurveTo(800,q+m*70,1660,q-m*60);c.lineTo(1660,e0);c.closePath();c.fill();c.stroke()}c.restore()}
/* Nanay's arms are worked out live from her shoulders, so her hands always belong to her body.
   One hangs down. The other holds Andi's hand, or the first-then card in scene 7. */
const SHX=185,SHY=257,CARD=()=>({x:S.tall?800:1075,y:lerp(1200,350,eio(S.ft)),k:S.tall?.72:.88});
const elbow=(A,H,k)=>{const dx=H[0]-A[0],dy=H[1]-A[1],l=Math.hypot(dx,dy)||1;return[(A[0]+H[0])/2-dy/l*k,(A[1]+H[1])/2+dx/l*k]};
function momSleeve(b,A){b.add(dSmooth(Array.from({length:14},(_,i)=>{const a=i/14*6.2832;return[A[0]+Math.cos(a)*70,A[1]+Math.sin(a)*77]}),true),TOP,{sw:4.75})}
function drawMomArms(c,MX,MY){const b=new Bd(),t=S.ft,A=[MX-SHX,MY+SHY],B=[MX+SHX,MY+SHY],o={fill:SKIN_N,sw:2.9,k:1.12};
 limbHand(b,A,[A[0]-46,A[1]+170],[A[0]-40,A[1]+330],78,68,'rest',o);momSleeve(b,A);
 if(S.nohand&&t<=0){limbHand(b,B,[B[0]+46,B[1]+170],[B[0]+40,B[1]+330],78,68,'rest',{...o,flip:-1});momSleeve(b,B)}
 b.draw(c)}
/* scene 7: her arm reaches from the shoulder to the lower edge of the card, fingers folded over it between the two pictures */
function drawCardArm(c,MX,MY){const b=new Bd(),t=eio(clamp(S.ft*1.4,0,1)),B=[MX+SHX,MY+SHY],K=CARD(),H=[lerp(B[0]+40,K.x+6,t),lerp(B[1]+330,K.y+196*K.k+92,t)];
 limbHand(b,B,elbow(B,H,lerp(26,86,t)),H,78,68,'edge',{fill:SKIN_N,sw:2.9,k:1.05,flip:-1,turn:-1.0*t});momSleeve(b,B);b.draw(c)}
/* Nanay's hand around Andi's, with the bag on her forearm. MX, MY: where she is; x, y: where the hands are.
   drop: 0 = holding hands, 1 = her arm hangs down. In between, her hand passes under the picture, and the arm never leaves the shoulder.
   While only her side shows, the hanging arm leans back out of the picture, away from Andi's hand. */
function drawClasp(c,MX,MY,x,y,low,drop=0){const b=new Bd(),B=[MX+SHX,MY+SHY],mix=(u,v,t)=>[lerp(u[0],v[0],t),lerp(u[1],v[1],t)],h=[x+432,y+592],v=clamp((MX-VIS[0]+100)/250,0,1),R=[B[0]+lerp(-130,40,v),B[1]+330],P=[(R[0]+h[0])/2,Math.max(R[1],h[1],1180)];
 if(drop>.5){const t=eio(2-drop*2),H=mix(R,P,t);limbHand(b,B,mix([B[0]+lerp(-26,46,v),B[1]+170],elbow(B,H,-46),t),H,78,68,'rest',{fill:SKIN_N,sw:2.9,k:1.12,flip:-1});momSleeve(b,B);b.draw(c);return}
 const d=eio(drop*2),w=mix(h,P,d),E=elbow(B,w,-46),q=armPts(B,E,w);x=w[0]-432;y=w[1]-592;
 /* the bag hangs from her forearm and slides to her wrist as the hand goes down */
 const u=12*lerp(7/12,1,Math.max(d,clamp(low,0,1))),j=Math.min(11,Math.floor(u)),p=mix(q[j],q[j+1],u-j);
 if(BAG&&x<330){c.save();c.translate(p[0]-6,p[1]+8);BAG.draw(c,1);c.restore()}
 claspHands(b,B,E,w[0],w[1],[x+770,y+985],1.12);b.add(dSmooth([[632,892],[640,888],[806,838],[814,838],[900,990],[1150,1560],[1150,1570],[830,1600],[820,1590],[690,1040]].map(v=>[v[0]+x,v[1]+y]),true),MUST,{sw:2.6});momSleeve(b,B);if(FX.grip>.3)gripHand(b,x,y);b.draw(c)}
function drawPOV(c){const lx=V.yaw,py=V.pitch,hx=-lx*330-S.lurch*40,hy=py*380,bob=Math.sin(S.bob)*3;CZ=CAMZ=V.z;
 if(S.flap>.01){c.translate(800,900);c.rotate(Math.sin(S.gt*2.5)*.006*S.flap);c.translate(-800,-900)}
 if(S.set)drawSet(c,hx,hy);else{
 c.save();c.translate(-lx*140,py*300);c.drawImage(skyC,SKY.x0,SKY.y0,SKY.w,SKY.h);c.restore();
 c.save();c.translate(hx,hy+bob*.3);CULL=[VIS[0]-hx-20,VIS[1]-hx+20];drawStreet(c);drawRec(c,WIRES);drawThings(c);c.restore()}
 if(S.shade>.01)drawShade(c);
 if(S.quiet>0){c.save();c.globalAlpha=S.quiet;c.translate(-lx*200,0);LEAVES.draw(c);c.restore()}
 const MX=800+(MOMY-V.yaw)*1100,MY=-300+V.pitch*900+S.momLow*600+bob*.6,near=MX>-760&&MX<2300&&MY<1100,holds=S.quiet<.5&&(!S.set||S.set==='tindahan')&&S.ft<=.01;S.nohand=!holds;
 if(near){c.save();c.translate(MX,MY);(S.cross?MOMX:MOM).draw(c);c.restore();drawMomArms(c,MX,MY);if(S.momInt>.01)drawMomIntensity(c,MX,MY)}
 /* when both of Andi's hands are over the ears, or something is being pointed out, Nanay's hand is out of the picture.
    If her shoulder is in the picture, she lets the arm hang instead */
 const gone=Math.max(FX.aside,eio(clamp((S.ear-.25)/.45,0,1))),seen=near?clamp((MX+SHX+110-VIS[0])/40,0,1):0,away=gone*(1-seen)*1000;
 if(holds&&away<980){const G=GRIP();c.save();if(G.e>0){c.fillStyle='#3A2A22';c.globalAlpha=.3*G.e;c.fillRect(-600,-600,2800,2400);c.globalAlpha=1;c.translate(G.x,G.y);c.scale(G.k,G.k);c.translate(-494,-596)}
  drawClasp(c,MX-away,MY,-away-lx*380-S.lurch*70,py*700+bob+S.momLow*760,S.momLow,gone*seen);c.restore();if(G.e>.4)drawGripLines(c)}
 if(S.wave>0){c.save();c.translate(1080,760);c.rotate(Math.sin(S.gt*7)*.24);c.translate(0,-160);WAVE.draw(c);c.restore()}
 if(S.set)drawSetHands(c);
 if(S.toy>0)drawToy(c);
 if(S.ft>.01){const k=CARD();put(c,SA.ft[0],k.x,k.y,k.k,.012);if(near)drawCardArm(c,MX,MY)}
 if(S.ear>.02)drawEarHands(c);
 if(S.ph>0){c.save();c.globalAlpha=S.ph<.7?1:(1-S.ph)/.3;c.translate(0,lerp(S.tall?-1100:-720,0,eio(clamp(S.ph*1.5,0,1))));drawPhones(c);c.restore()}
 if(SN.live)drawSense(c,hx,hy);else drawPinch(c,FX.cheek,1);
 if(S.eyes>.01)drawLids(c);
 drawWords(c,hx,hy);drawEarShot(c,FX.cover)}

/* Andi's hands over the ears stay at the edges of what the screen shows. On a phone they are smaller, above the caption. */
const thinView=()=>VIS[1]-VIS[0]<900;
function drawEarHands(c){const w=VIS[1]-VIS[0],n=thinView(),k=clamp(w/1100,.74,1),out=(1-eio(clamp(S.ear,0,1)))*320,y=(1-k)*(S.tall?880:588);
 c.save();c.translate(VIS[0]-out,y);c.scale(k,k);(n?EARLN:EARL).draw(c);c.restore();
 c.save();c.translate(VIS[1]+out,y);c.scale(k,k);c.translate(-1600,0);(n?EARRN:EARR).draw(c);c.restore()}

/* the headphones reach from one visible edge to the other; a phone gets a narrow, tall pair */
function drawPhones(c){const w=VIS[1]-VIS[0],thin=thinView(),k=w/(thin?PHN:1600);c.translate(VIS[0],(1-k)*(S.tall?830:300));c.scale(k,k);(thin?PHONESN:PHONES).draw(c)}

/* ---------- WebGL sensory layer (from the WebGL mockup, retuned to the riso palette) ---------- */
let gl=null,glp=null,tex=null,U={};
const VS='attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec2 v;uniform sampler2D T;uniform vec2 R;uniform float t,st,horn,beat,ph,shake,rm;
float hash(vec2 q){return fract(sin(dot(q,vec2(12.9898,78.233)))*43758.5453);}
vec3 samp(vec2 uv,float a){vec2 d=uv-.5;return vec3(texture2D(T,uv+d*a).r,texture2D(T,uv).g,texture2D(T,uv-d*a).b);}
void main(){
 vec2 uv=v;float mo=1.-rm*.8;
 uv+=vec2(sin(t*37.)+.5*sin(t*13.),cos(t*29.))*shake*mo;
 uv=.5+(uv-.5)*(1.-.02*horn-.006*beat*max(0.,st-.7));
 /* Everything here stays light on purpose: at full stress people, signs and choices must still be easy to see, so the middle
    of the picture is left sharp and clear. The picture only sways a little, and only in the last zone of the meter. */
 float wv=max(0.,st-.72)*1.1*mo;uv.x+=sin(uv.y*28.+t*5.)*.0032*wv;uv.y+=cos(uv.x*22.+t*4.)*.0022*wv;
 float ab=.0008+.0022*pow(st,1.6)+.009*horn;
 float rb=.02*horn;
 vec3 col=vec3(0.);if(rb<.002){col=samp(uv,ab);}else{for(int i=0;i<8;i++){float k=float(i)/7.;col+=samp(.5+(uv-.5)*(1.-rb*k),ab);}col/=8.;}
 float l=dot(col,vec3(.299,.587,.114));col+=max(l-.7,0.)*.45*st*vec3(1.,.93,.78);
 l=dot(col,vec3(.299,.587,.114));col=mix(vec3(l),col,1.+.45*st-.25*ph);col=(col-.5)*(1.+.1*st)+.5;
 col=mix(col,col*vec3(.86,.9,1.08),ph*.55);
 /* a warm shade that closes in from the edges */
 float as=R.x/R.y;vec2 q=(v-.5)*(as>1.?vec2(as,1.):vec2(1.,1./as));float d=length(q);float r0=mix(1.02,.46,st)-.03*beat*st;
 float vig=smoothstep(r0,r0+.6,d);vec3 dark=mix(vec3(.137,.122,.125),vec3(.46,.17,.11),smoothstep(.7,1.,st));
 col=mix(col,dark,vig*(.2+.56*st));
 col+=vec3(.2,.06,.02)*smoothstep(.72,1.,st)*.12;
 col+=(hash(gl_FragCoord.xy)-.5)*.012;
 gl_FragColor=vec4(col,1.);}`;
function initGL(){try{gl=glc.getContext('webgl',{antialias:false,premultipliedAlpha:false})}catch(e){gl=null}if(!gl)return false;
 const sh=(type,src)=>{const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));return null}return s};
 const v=sh(gl.VERTEX_SHADER,VS),f=sh(gl.FRAGMENT_SHADER,FS);if(!v||!f){gl=null;return false}
 glp=gl.createProgram();gl.attachShader(glp,v);gl.attachShader(glp,f);gl.linkProgram(glp);if(!gl.getProgramParameter(glp,gl.LINK_STATUS)){gl=null;return false}
 gl.useProgram(glp);const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 const loc=gl.getAttribLocation(glp,'p');gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,2,gl.FLOAT,false,0,0);
 tex=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,tex);gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
 for(const[k,val]of[[gl.TEXTURE_MIN_FILTER,gl.LINEAR],[gl.TEXTURE_MAG_FILTER,gl.LINEAR],[gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE],[gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE]])gl.texParameteri(gl.TEXTURE_2D,k,val);
 for(const n of['T','R','t','st','horn','beat','ph','shake','rm'])U[n]=gl.getUniformLocation(glp,n);gl.uniform1i(U.T,0);return true}
function renderGL(){const pov=S.mode==='pov',st=pov?S.shown/100:0;gl.viewport(0,0,glc.width,glc.height);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,sc);
 gl.uniform2f(U.R,glc.width,glc.height);gl.uniform1f(U.t,S.gt);gl.uniform1f(U.st,st);gl.uniform1f(U.horn,S.horn);gl.uniform1f(U.beat,S.beat);gl.uniform1f(U.ph,S.phones&&pov?1:0);
 gl.uniform1f(U.shake,pov?Math.max(0,st-.75)/.25*.0012+S.lurch*.006+S.horn*.003:0);gl.uniform1f(U.rm,RM?1:0);gl.drawArrays(gl.TRIANGLES,0,3)}

/* ---------- loop ---------- */
let lastT=performance.now();
function update(dt){S.gt+=dt;updateSense(dt);mixSounds(dt);
 for(let i=tweens.length-1;i>=0;i--){const t=tweens[i];t.t+=dt;const p=Math.min(1,t.t/t.d);t.o[t.k]=t.f+(t.to-t.f)*t.e(p);if(p>=1){tweens.splice(i,1);t.r()}}
 if(S.mode==='third'&&T.walk)T.x+=dt*9;
 if(S.mode==='pov'){
  const want=S.canWalk&&(keys.up||walkHeld);S.speed=lerp(S.speed,want?(S.path?2.1:3.3):0,Math.min(1,dt*5));V.z+=S.speed*dt;S.bob+=S.speed*dt*2.6;
  /* in the market they follow the way through the crowd, a little slower than in the street */
  if(S.path)CX=lerp(CX,S.path(V.z),Math.min(1,S.speed*dt*2.4));
  if(S.look){const ty=(keys.left?-.6:0)+(keys.right?.6:0);V.yaw=lerp(V.yaw,ty,Math.min(1,dt*4));V.pitch=lerp(V.pitch,0,Math.min(1,dt*3))}
  /* walking lets a little of the stress go, down to an everyday level */
  if(S.speed>.5){if(S.stress>CALM)S.stress-=.45*dt;else addStress(.3*dt)}
  if(TR.on){TR.z+=(TR.v||6)*dt;if(TR.z-V.z>110)TR.on=false}
  S.wheel+=S.wheelV*dt;
  if(S.set==='shed')runJeeps(dt);
  ambience(dt);
  if(S.area&&!S.quiet&&!S.chaos&&(!SN.k||SN.k==='hears'&&SN.done)){S.areaT-=dt;if(S.areaT<=0&&!S.canWalk&&!S.reading){S.areaT=(S.phones?3.2:1.9)+Math.random();areaWord()}}
  for(const t of TRIG)if(!t.done&&S.canWalk&&V.z>=t.z){t.done=true;t.f()}
  if(S.canWalk&&!S.quiet){S.wordT-=dt;if(S.wordT<=0){S.wordT=(S.phones?3.6:1.7)+Math.random()*1.4;if(S.path)areaWord();else ambientWord()}}
  if(S.chaos){S.chaosT-=dt;if(S.chaosT<=0){S.chaosT=.7;chaosWord()}}
  if(J.on){const d=J.z-V.z;J.v=d>22?15:8;J.z-=J.v*dt;if(d<60&&d>0&&!SN.k)addStress(dt*(60-d)/60*2);if(J.snd&&J.snd.real)pass(J.snd,d,-4.2,1);else if(J.snd&&ac)J.snd.g.gain.setTargetAtTime(clamp(7/Math.max(2.5,Math.abs(d)),0,1)*.3,ac.currentTime,.05);if(J.z<V.z-14){J.on=false;engineStop()}}
  S.logT-=dt;if(S.logT<=0){S.logT=.25;S.log.push([S.gt,S.stress])}
  if((S.shown>35||S.heart)&&S.gt>=S.nextBeat){S.beat=1;thump(Math.max((S.shown-35)/65*.45,(S.heart||0)*.4));S.nextBeat=S.gt+60/(70+S.shown*.9)}
  if(Math.random()<dt*.15&&!S.melt&&!S.quiet)chirp()}
 S.shown=lerp(S.shown,S.stress,Math.min(1,dt*3));S.lurch=Math.max(0,S.lurch-dt*1.8);S.horn=Math.max(0,S.horn-dt*1.4);S.beat=Math.max(0,S.beat-dt*5);
 for(let i=words.length-1;i>=0;i--){words[i].t+=dt;if(words[i].t>words[i].life)words.splice(i,1)}
 for(let i=waiters.length-1;i>=0;i--)if(waiters[i].c()){const w=waiters.splice(i,1)[0];w.r()}
 if(ac){const pov=S.mode==='pov',st=S.shown;setG(ambG,has('street')?0:(pov?(S.quiet?.04:.17):.07)*(S.phones?.45:1)*(1+st/80));setG(hissG,S.quiet||!pov?0:Math.max(0,st-35)/65*.06*(S.phones?.3:1));setG(humG,S.quiet||!pov?0:Math.max(0,st-25)/75*.05);setG(ringG,S.melt&&!S.calm?.01:0);setG(padG,S.calm&&!(S.music&&has('calm'))?.03:0)}
 const st=S.shown;$('meter').style.width=st.toFixed(1)+'%';$('meter').style.background=st<40?'#7FAE63':st<70?'#F2B84B':'#D2694C';$('lvl').textContent=STORY.ui.levels[S.melt&&!S.calm?3:st<40?0:st<70?1:2]}
/* scene 10: jeepneys roll past the shed one after another; Andi counts them */
function runJeeps(dt){S.jeepT-=dt;if(S.jeepT<=0&&S.jeeps.length<2){S.jeepT=3.4;const v=has('jeepney')?voice('jeepney'):null;if(!v)motor();S.jeeps.push({x:-900,k:[1,.8,1.1,.9][(S.jeepN||0)%4],i:(S.jeepN=(S.jeepN||0)+1)%4,c:0,v})}
 for(const j of S.jeeps){j.x+=(S.jeepGo||330)*dt;if(j.v){pass(j.v,(600-j.x)/75,4.5,SN.k==='hears'?.42:.26);if(j.v.p)glide(j.v.p.pan,clamp((j.x-600)/900,-.8,.8),.1)}if(!j.c&&j.x>240){j.c=1;if(S.flap>.3&&(!SN.k||SN.k==='feels')){S.count++;const n=STORY.words.bilang;word(n[(S.count-1)%n.length],{sx:800,sy:330,size:66,color:MUST,life:1.7,keep:1});chirp()}}}S.jeeps=S.jeeps.filter(j=>{if(j.x<2100)return true;endVoice(j.v,.4)})}
/* How the 1600 x 900 picture sits in the window. On a tall phone screen the picture is drawn smaller so more of it
   shows, anchored to the bottom, and slides sideways to keep the person who matters in view. */
let VIS=[0,1600];
/* The opening: a wide screen shows the whole street. The narrower the screen, the closer Nanay and Andi come to the middle,
   and on a phone they are drawn small enough to show both, with their feet above the caption. */
const PAIR={x:546,w:555,feet:826};
function viewOpening(cover){const wide=sc.width/cover,s=Math.min(cover,sc.width/PAIR.w),x=Math.max(lerp(PAIR.x,800,clamp((wide-900)/500,0,1)),sc.width/s/2);let y=(sc.height-900*s)/2;
 if(s<cover){y=sc.height-160*sc.height/H-PAIR.feet*s;if(y>0)y/=2}
 S.tall=false;S.focus=800;VIS=[Math.max(0,x-sc.width/s/2),Math.min(1600,x+sc.width/s/2)];sx.setTransform(s,0,0,s,sc.width/2-x*s,y)}
function view(cover){if(S.mode==='third')return viewOpening(cover);const s=S.mode==='pov'?Math.min(cover,Math.max(sc.width/620,sc.height/1300)):cover,small=s<cover-.001;S.tall=small;
 const want=!small?800:SN.k&&(SN.spot||SN.focus||SN.home)?clamp(SN.spot?SN.hole[0]:SN.focus?SN.focus():SN.home,250,1350):S.ft>.4?800:S.set==='isda'?lerp(1130,820,S.row):S.set==='saging'?820:S.set==='tindahan'&&(S.mano>.4||S.reach>.4||S.kurot>.4)?840:S.momLow>.4?590:800;S.focus=small?lerp(S.focus,want,.12):800;const half=sc.width/s/2;VIS=[Math.max(0,S.focus-half),Math.min(1600,S.focus+half)];
 const y=small?sc.height-1008*s:(sc.height-900*s)/2;S.top=-y/s;S.unit=sc.height/H/s;/* the top edge of the screen, and one screen pixel, in picture units */
 sx.setTransform(s,0,0,s,sc.width/2-S.focus*s,y)}
const MIXC=document.createElement('canvas');
async function dissolve(f,ms=1100){MIXC.width=sc.width;MIXC.height=sc.height;MIXC.getContext('2d').drawImage(sc,0,0);S.mix=1;f();await tw(S,'mix',0,ms)}
function render(){
 const s=Math.max(sc.width/1600,sc.height/900);sx.setTransform(1,0,0,1,0,0);sx.fillStyle=PAPER;sx.fillRect(0,0,sc.width,sc.height);
 view(s);
 if(S.mode==='third')drawOpening(sx);else drawPOV(sx);
 /* one picture melts into the next */
 if(S.mix>0){sx.setTransform(1,0,0,1,0,0);sx.globalAlpha=S.mix;sx.drawImage(MIXC,0,0,sc.width,sc.height);sx.globalAlpha=1}
 if(S.fade>0){sx.setTransform(1,0,0,1,0,0);sx.fillStyle=`rgba(${S.fadeCol.join(',')},${S.fade})`;sx.fillRect(0,0,sc.width,sc.height)}
 if(gl)renderGL()}
/* If the computer cannot keep up, draw at a lower resolution. Frames are never skipped, because uneven steps are what makes a walk feel dizzy. */
let AUTOQ=true,pace=16,paceN=0;
function frame(now){const raw=now-lastT,dt=Math.min(.05,raw/1000);lastT=now;update(dt);render();
 if(AUTOQ&&raw<200&&S.mode==='pov'){pace=lerp(pace,raw,.04);if(++paceN>90&&pace>24&&QF>.6){QF=QF>.8?.75:.55;pace=16;paceN=0;resize();render()/* changing the size empties the picture, so draw again at once */}}
 requestAnimationFrame(frame)}

/* ---------- UI helpers ---------- */
function garble(s,lv){const p=clamp((lv-66)/420,0,.08);if(p<=0)return s;const G='~#%&*@?!';return[...s].map(ch=>ch===' '||Math.random()>p?ch:Math.random()<.5?G[(Math.random()*G.length)|0]:ch+ch).join('')}
const VOICE={'Nanay':'mom','Tita Baby':'tita','Andi':'bata','Anak ng tindera':'bata','Tindera sa bungad':'tita','Tindera ng prutas':'tita','Isang dumaraan':'tita'};
function hold(res,auto){const t0=performance.now(),f=()=>{if(performance.now()-t0<350)return;if(advanceFn===f)advanceFn=null;res()};advanceFn=f;if(auto)setTimeout(()=>{if(advanceFn===f){advanceFn=null;res()}},auto)}
function say(who,text,o={}){return new Promise(res=>{$('cap').hidden=false;$('who').textContent=who||'';$('who').hidden=!who;
 if(o.note){const n=document.createElement('small');n.textContent=o.note;$('who').append(n)}
 $('txt').hidden=false;$('sense').hidden=true;$('txt').textContent=o.garble?garble(text,S.stress):text;
 const v=o.voice||VOICE[who];if(v)mumble(v,text.length);$('more').hidden=!!o.auto;hold(res,o.auto)})}
/* the four signs used while the senses are shown (see senses.js) */
const SICO={sees:'<path d="M2.8 12.2c5.4-7.4 13-7.4 18.4 0-5.4 7-13 7-18.4 0zM12 9.2a2.9 2.9 0 1 1 0 5.8 2.9 2.9 0 0 1 0-5.8z"/>',hears:'<path d="M7 9.2C7 5.6 9.3 3.6 12.2 3.6s5.3 2.2 5.3 5.2c0 4-3.900 4.500-3.900 8.200 0 2-1.200 3.400-2.900 3.400-1.500 0-2.600-1-2.900-2.400M10 9.400c0-1.500.9-2.500 2.200-2.500s2.200.9 2.200 2.200"/>',smells:'<path d="M12.800 3.800c-.4 4.700-4.700 8.200-5.300 11.500-.4 2.300 1.500 3.500 3.200 2.800.8 1.500 3.300 1.500 4 0M17.300 7.200c1.600 1.400 1.600 2.900 0 4.300s-1.600 2.900 0 4.300"/>',feels:'<path d="M12 20.200C6.300 16.400 3 13.200 3.200 9.200c.1-2.600 2.200-4.600 4.600-4.500 1.800 0 3.200 1 4.200 2.600 1-1.600 2.400-2.600 4.200-2.600 2.500 0 4.600 1.900 4.600 4.500.1 4-3.200 7.200-8.800 11z"/>'};
async function lines(a,o={}){for(const d of a)await say(d.who,d.line,Object.assign({note:d.note},o))}
function hideCap(){$('cap').hidden=true;advanceFn=null}
let toastT=0;function toast(t,ms){const el=$('toast');el.textContent=t;el.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>el.hidden=true,ms)}
/* waits as long as the viewer needs; there is no time limit on a choice */
function choose(q,opts){return new Promise(res=>{const el=$('choice'),t0=performance.now();{/* what just happened in body text, then the question itself as the title */const m=/^(.+[.!”])\s+([^.!?]+\?)$/.exec(q),h=$('cq');h.textContent='';if(m){const s=document.createElement('small');s.textContent=m[1];h.append(s,' ')}h.append(m?m[2]:q)}const box=$('opts');box.innerHTML='';
 opts.forEach((t,i)=>{const b=document.createElement('button');b.className='opt';const k=document.createElement('kbd');k.textContent=i+1;const s=document.createElement('span');s.textContent=t;b.append(k,s);b.onclick=()=>fin(i);box.append(b)});
 el.classList.add('show');S.choosing=true;
 function fin(i){if(chooseFn!==fin||performance.now()-t0<250)return;el.classList.remove('show');chooseFn=null;S.choosing=false;res(i)}
 chooseFn=fin})}
const VERDICT={good:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4.4 12.8c1.9 1.6 3.6 3.4 5.2 5.3 3.2-4.6 6.5-8.6 10.2-12.4"/></svg>',bad:'<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.6 2.9 19.7h18.3zM12.1 9.6v4.6M12.1 17v.2"/></svg>'};
/* html: put class="lead" on the one sentence to remember, plain <p> on the details. cite: the source line at the bottom. */
function card(title,html,btn=STORY.ui.next,cls='',cite=''){return new Promise(r=>{const el=$('card');$('cardS').innerHTML=cite;el.className='veil show '+cls;$('cardT').innerHTML=(VERDICT[cls]||'');{const s=document.createElement('span');s.textContent=title;$('cardT').append(s)}$('cardB').innerHTML=html;const b=$('cardBtn');b.textContent=btn;const t0=performance.now();
 const fin=()=>{if(performance.now()-t0<400)return;el.className='veil';cardFn=null;b.onclick=null;r()};cardFn=fin;b.onclick=fin;setTimeout(()=>b.focus({preventScroll:true}),60)})}
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const citeHtml=k=>k&&k.length?`${STORY.ui.source}: ${k.map(x=>esc(STORY.sources[x].short)).join('; ')}`:'';
/* an explanation in two levels: its first sentence is the lead, the rest is the detail */
const firstCut=t=>{const m=/^(.+?[.!?][”"]?)\s+(?=[“"A-ZÀ-Ý])(.+)$/.exec(t);return m?[m[1],m[2]]:[t,'']};
const leadHtml=t=>{const[a,b]=firstCut(t);return`<p class="lead">${esc(a)}</p>`+(b?`<p>${esc(b)}</p>`:'')};
function showHint(t){$('hint').textContent=t;$('hint').hidden=!t;$('walk').hidden=!t}
async function walkTo(z,hint){S.canWalk=true;S.look=true;showHint(hint);await until(()=>V.z>=z);S.canWalk=false;S.look=false;showHint('');await tw2(V,{yaw:0,pitch:0},350)}

