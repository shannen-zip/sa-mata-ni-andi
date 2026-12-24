/* Real recordings. The clips are made by tools/make-sounds.sh and arrive in assets/audio/sounds.js.
   Until a clip is ready, or if one is missing, the story uses the sound generated in engine.js instead. */

/* How loud each clip plays (1 = as recorded). "loop" is the length of the repeating part, in seconds. */
const MIX={
 street:{vol:.95,loop:54},       // scenes 1 to 7 and 10
 taho:{vol:.6},icecream:{vol:.5},dog:{vol:.6},tilaok:{vol:.55},   // one at random while walking; tilaok = rooster
 jeepney:{vol:1.7,loop:8},       // scenes 3 and 10
 honk:{vol:.9},                  // every time a jeepney honks
 calm:{vol:.8,loop:96,dry:1,slow:1.6},   // scene 5, inside Andi's headphones, and the ending page
 pabili:{vol:.45},               // scene 4, far away
 videoke:{vol:1,loop:47},construction:{vol:.45,loop:36},hammering:{vol:.5,loop:33},   // scene 6, together
 roadwork:{vol:.85,loop:28},truck:{vol:.5},      // scene 7
 market:{vol:1,loop:48},         // scenes 8 and 9
 fish:{vol:.42,loop:29}};         // scene 9, soft
/* The street gets quieter during a scene, and stops at the market. */
const STREET={walk:1,mata:.45,busina:.45,tita:.45,ingay:.3,daan:.3,palengke:0,isda:0,shed:.8};
const PLACE={lakad:{videoke:1,construction:1,hammering:1,roadwork:1},videoke:{videoke:1,construction:1,hammering:1},jackhammer:{roadwork:1},palengke:{market:1},isda:{market:.08,fish:1}};

const SND={buf:{},on:{},shot:null,shotEnd:0,last:'',bag:[],walked:0,next:1.2,truck:0};
const has=k=>!!(ac&&SND.buf[k]);
/* turn the clips into playable sound, once both the audio and the clips are there */
function loadSounds(){if(!ac||!window.SOUND_DATA||SND.loading)return;SND.loading=true;
 for(const k of Object.keys(MIX)){const d=SOUND_DATA[k];if(!d)continue;const s=atob(d),a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);
  ac.decodeAudioData(a.buffer,b=>{SND.buf[k]=b},()=>{})}
 window.SOUND_DATA=null}
/* one playing clip: source, tone filter, left-right, volume */
function voice(k,vol=0){const s=ac.createBufferSource(),f=ac.createBiquadFilter(),g=ac.createGain(),p=ac.createStereoPanner?ac.createStereoPanner():null,L=MIX[k].loop;s.buffer=SND.buf[k];f.type='lowpass';f.frequency.value=18000;g.gain.value=vol;
 s.connect(f);if(p){f.connect(p);p.connect(g)}else f.connect(g);g.connect(MIX[k].dry?dry:master);
 if(L){s.loop=true;s.loopStart=.1;s.loopEnd=.1+L;s.start(0,.1)}else s.start();return{s,f,g,p,k}}
const glide=(p,v,t=.4)=>p.setTargetAtTime(v,ac.currentTime,t);
function endVoice(v,t=.4){if(!v)return;glide(v.g.gain,0,t);try{v.s.stop(ac.currentTime+t*6)}catch(e){}}
/* keep a repeating clip at a level; it starts when first needed and is let go when silent */
function level(k,to){if(!has(k))return;let v=SND.on[k];if(!v){if(to<=0)return;v=SND.on[k]=voice(k)}
 if(v.to!==to){v.to=to;glide(v.g.gain,to*MIX[k].vol,to?MIX[k].slow||.7:.5);if(!to){endVoice(v,MIX[k].slow||.5);delete SND.on[k]}}}
/* play a clip once; returns false when there is no recording for it */
function once(k,vol=1,pan=0){if(!has(k))return false;const v=voice(k,vol*MIX[k].vol);if(v.p)v.p.pan.value=pan;return v}
function call(k,pan){const v=once(k,1,pan);if(!v)return;SND.shot=v;SND.shotEnd=S.gt+SND.buf[k].duration;SND.last=k;
 word(STORY.words[k],{sx:pan<0?360:1240,sy:250,size:40,color:pan<0?MUST_L:TERRA_L,life:2.6})}
/* a street call: taho, sorbetes, a dog or a rooster, one at a time. The order is random, but each one gets its turn before
   any comes back, and never the same one twice in a row */
function streetCalls(dt){if(!S.canWalk||S.amb||S.quiet>0||S.speed<1||S.gt<SND.shotEnd)return;SND.next-=dt;if(SND.next>0)return;
 SND.next=9+Math.random()*6;
 if(!SND.bag.length)for(const k of['taho','icecream','dog','tilaok'])if(has(k))SND.bag.splice((Math.random()*(SND.bag.length+1))|0,0,k);
 const i=SND.bag.findIndex(k=>k!==SND.last);if(i>=0)call(SND.bag.splice(i,1)[0],Math.random()<.5?-.6:.6);else SND.bag=[]}

/* called on every frame: decides what should be heard here and now */
function mixSounds(dt){if(!ac)return;if(!SND.loading)loadSounds();
 const live=running&&(S.mode==='pov'||T.walk||S.fade<1),amb=S.chaos?S.chaosAmb:S.amb,busy=cardFn||S.choosing?.6:1,up=1+S.shown/200;
 /* a card or a choice is open: everything steps back so people can read and talk */
 let st=!live?0:S.quiet>0?.12:amb==='palengke'||amb==='isda'?0:S.chaos?.9:S.canWalk||S.mode==='third'?(amb?.5:STREET.walk):STREET[S.scene]??STREET.walk;
 if(S.phones)st*=.7;
 if(J.on)st*=.6;   // let the jeepney come through
  /* while the senses are shown, one sound comes forward and the rest waits */
 const bed=!SN.k||SN.k==='feels'||SN.k==='hears'&&SN.done?1:SN.k==='hears'?.3:.45,lead=k=>SN.solo?k===SN.solo?1.2:.1:bed;
 const want=live&&S.quiet<=0&&PLACE[amb]||{};
 /* scene 6 is heard from down the road and grows as they walk toward it */
 /* and it fades behind them on the way to the road work, which grows in the same way */
 const party=S.chaos?1:clamp((V.z-80)/18,.25,1)*clamp((126-V.z)/18,0,1),near=k=>amb!=='videoke'&&amb!=='lakad'?1:k==='roadwork'?clamp((V.z-114)/26,0,1):party,soft=S.ambSoft?.35:1;
 for(const k of['videoke','construction','hammering','roadwork','market','fish'])level(k,want[k]?+(want[k]*near(k)*soft*busy*lead(k)*(S.chaos?1.15:1)).toFixed(2):0);
 level('calm',live&&S.music?+(S.choosing||cardFn?.8:1).toFixed(2):!running&&!$('end').hidden?.7:0);
 level('street',+(st*busy*up*bed).toFixed(2));
 if(want.roadwork&&amb!=='lakad'&&!S.chaos&&!(SN.k==='hears'&&!SN.done)){SND.truck-=dt;if(SND.truck<=0){SND.truck=15;SND.tv=once('truck',soft,.4)}}else{SND.truck=2.5;if(SND.tv){endVoice(SND.tv);SND.tv=null}}
 if(SND.shot){if(S.gt>SND.shotEnd)SND.shot=null;else{const q=S.canWalk?1:.4,k=SND.shot.k;if(SND.shot.q!==q){SND.shot.q=q;glide(SND.shot.g.gain,q*MIX[k].vol,.5)}}}
 streetCalls(dt)}
function stopSounds(){if(!ac)return;for(const k of Object.keys(SND.on))level(k,0);endVoice(SND.shot);endVoice(SND.tv);SND.shot=SND.tv=null;SND.shotEnd=0;SND.next=1.2;SND.last='dog';
 SND.bag=Math.random()<.5?['taho','icecream']:['icecream','taho']}   // a rooster and a dog are heard by themselves at the start, so the vendors go first

/* A passing vehicle. "ahead" is how far in front it is and "side" how far to the side, in metres. Pitch, loudness, tone and
   direction all follow from that: higher and brighter while it comes closer, dropping as it goes by. */
const PASS_SPEED=34,AIR=343;   // a bit faster than a real jeepney, so the change in pitch is easy to hear
function pass(v,ahead,side,vol){const r=Math.hypot(ahead,side),near=clamp(5/r,0,1);
 glide(v.s.playbackRate,1/(1-PASS_SPEED*(ahead/r)/AIR),.06);glide(v.g.gain,vol*MIX.jeepney.vol*Math.pow(near,1.15),.08);glide(v.f.frequency,clamp(14000*near,650,12000),.08);
 if(v.p)glide(v.p.pan,clamp(side/r*(ahead<0?1.1:.9),-.9,.9),.1)}
