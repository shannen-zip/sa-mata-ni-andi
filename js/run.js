/* The walk itself: camera, stress and order of scenes. The words are in content/scenes.js. */

/* how much each scene moves the meter: trigger, helpful, unhelpful */
const DELTA={mata:[8,-10,22],busina:[28,-28,14],tita:[15,-25,30],ingay:[14,-24,26],daan:[14,-22,26],palengke:[18,-24,28],isda:[5,-18,20],shed:[-6,-14,18]};
const CAN_MELT=['tita','ingay','daan','palengke'];
let tipped=false;

async function fadeOut(col=[246,228,196],ms=600){S.fadeCol=col;await tw(S,'fade',1,ms)}
async function fadeIn(ms=800){await tw(S,'fade',0,ms)}
function stand(z,cx=3){V.z=z;CX=cx;EY=1.05;V.yaw=V.pitch=0;S.speed=0;words.length=0;TRIG.forEach(t=>{if(t.z<z)t.done=true})}
async function cut(z,cx,f){hideCap();$('toast').hidden=true;await fadeOut();for(const j of S.jeeps||[])endVoice(j.v);S.jeeps=[];place(z,cx,f);await fadeIn()}
function place(z,cx,f){S.set=S.path=null;S.shade=S.momLow=S.ear=S.eyes=S.lean=S.tw=S.reach=S.mano=S.kid=S.flap=S.drive=S.ft=S.row=S.want=S.pay=S.paid=S.give=S.hold=S.inbag=0;stand(z,cx);if(f)f()}
/* step sideways across the street */
async function sidestep(to,ms){tw(S,'bob',S.bob+ms/180,ms);await tw(CAM,'x',to,ms)}
const COARSE=matchMedia('(pointer: coarse)').matches,walkHint=()=>COARSE?STORY.ui.walkTouch:STORY.ui.walk;

/* a calm, leafy spot beside the road; returns a function that brings them back */
async function toQuiet(dark){const back={z:V.z,CX};await fadeOut(dark?[58,42,34]:undefined);S.chaos=false;words.length=0;S.set=null;S.shade=S.eyes=0;
 if(V.z>80)V.z=84;S.quiet=1;S.momLow=1;CX=4.1;EY=.62;V.yaw=-.76;V.pitch=0;S.ear=.7;await fadeIn(900);
 return async()=>{await fadeOut();S.quiet=0;S.toyHeld=0;S.momLow=0;S.ear=0;S.toy=0;V.z=back.z;CX=back.CX;EY=1.05;V.yaw=0;V.pitch=0;await fadeIn()}}

/* ask, act it out, then explain. fx.A and fx.B move the picture; everything said comes from the content file. */
async function decide(id,fx){const s=STORY.scenes[id],u=STORY.ui,[,good,bad]=DELTA[id],ord=s.first==='A'?['A','B']:['B','A'];
 $('toast').hidden=true;hideCap();const k=ord[await choose(s.q,ord.map(k=>s[k].label))],ok=k==='A';
 const push=d=>{if(d>0&&S.stress+d>=100&&!S.melted&&CAN_MELT.includes(id))tipped=true;addStress(d)};
 const c=s[k];S.picks.push({n:s.n,icon:id,scene:s.title,label:c.label,good:ok});
  if(fx[k])await fx[k]();await say('',c.action);if(fx[k+'line'])await fx[k+'line']();
  if(c.line)await say('Nanay',c.line,ok?{voice:'soft'}:{garble:true});
  push(ok?good:bad);if(fx[k+'after'])await fx[k+'after']();for(const t of c.after)await say('',t);hideCap();
  await card(ok?u.good:u.bad,ok?leadHtml(s.why):`<p class="tag">${u.better}</p><p class="lead">${esc(s.A.label)}.</p><p>${esc(s.whyB||s.why)}</p>`,u.next,ok?'good':'bad',citeHtml(s.cite));
 if(fx.end)await fx.end(k);
 if(tipped){tipped=false;await meltdown(id)}
 return k}
const LEFT=-3.6;   // the middle of the left sidewalk
const start=id=>{const s=STORY.scenes[id];mark(s.title);addStress(DELTA[id][0]);return s};

/* ---------- scene 1 ---------- */
async function opening(){S.mode='third';T.walk=true;const o=STORY.opening;
 for(let i=0;i<o.length-1;i++)await say('',o[i]);
 await say('',o[o.length-1],{auto:1900});hideCap();T.walk=false;
 await tw(T,'zoom',1,2800,t=>t);await fadeOut(undefined,450);
 S.mode='pov';V.pitch=-.5;V.yaw=-.05;await tw(S,'fade',0,1200);$('hud').hidden=false;
 await say('',STORY.povStart);rooster();word(STORY.words.rooster,{wx:5.2,wy:3.6,wz:V.z+20,size:32,color:TERRA_L,life:2.2});hideCap();await tw2(V,{yaw:0,pitch:0},900)}

/* ---------- scene 2: eye contact ---------- */
async function sMata(){await walkTo(10,COARSE?STORY.ui.walkTouch:STORY.ui.walk1);const s=STORY.scenes.mata;
 TR.x=0;TR.on=true;TR.z=V.z+1;TR.v=4.5;motor();tw2(V,{yaw:-.3,pitch:0},900);
 await say('',s.happens[0]);TR.on=true;if(TR.z-V.z>30){TR.z=V.z+1;motor()}await say('',s.happens[1]);
 hideCap();start('mata');await tw2(V,{yaw:-1,pitch:.66},1500);tw(S,'momInt',1,1300);await say('',s.struggle);await senses('mata');
 await say('Nanay',s.dialogue[0].line);tw(S,'momInt',.25,700);tw2(V,{yaw:-.45,pitch:.12},900);await say('Andi',s.dialogue[1].line,{note:s.dialogue[1].note});
 await decide('mata',{
  A:async()=>{tw(S,'momInt',0,700);tw2(V,{yaw:-.8,pitch:.72},1200)},
  Aafter:async()=>{tw2(V,{yaw:-.3,pitch:.05},1400);TR.x=0;TR.on=true;TR.z=V.z+2;motor()},
  B:async()=>{S.lurch=.6;S.cross=true;tw(S,'momInt',1,500);tw2(V,{yaw:-1,pitch:.66},700)},
  Bafter:async()=>{tw(S,'momInt',.3,900);tw2(V,{yaw:-.35,pitch:-.42},1100)},
  end:async()=>{S.cross=false;tw(S,'momInt',0,500);await tw2(V,{yaw:0,pitch:0},800)}})}

/* ---------- scene 3: horn ---------- */
async function sBusina(){await walkTo(31,walkHint());const s=STORY.scenes.busina;await tw2(V,{yaw:-.15,pitch:0},500);
 J.on=true;J.z=V.z+95;J.v=15;engineStart();toast(STORY.toasts.jeep,2400);
 await until(()=>J.z-V.z<13);horn();S.horn=1;setTimeout(()=>S.horn=Math.max(S.horn,.9),950);
 word(STORY.words.horn,{wx:-1.25,wy:3.1,wz:J.z,follow:1,size:80,color:MUST,life:1.3,keep:1});
 setTimeout(()=>word(STORY.words.horn2,{sx:560,sy:250,size:104,color:MUST,life:1.4,keep:1}),950);
 start('busina');tw(S,'ear',1,350);await until(()=>!J.on||J.z<V.z+1);await wait(700);
 fx('cover',1,900);await say('',s.happens[0]);fx('cover',0,400);await senses('busina');fx('cover',1,900);await lines(s.dialogue.slice(0,1));fx('cover',0,400);await lines(s.dialogue.slice(1));let back=null;
 await decide('busina',{
  A:async()=>{hideCap();back=await toQuiet()},Aafter:async()=>{tw(S,'ear',0,2600)},
  B:async()=>{S.lurch=1;tw(V,'z',V.z+1.4,500)},Bafter:async()=>{tw(S,'ear',1,300);fx('cover',1,900);tw(V,'pitch',-.2,900)},
  end:async()=>{fx('cover',0,400);if(back)await back();tw(S,'ear',0,500);await tw2(V,{yaw:0,pitch:0},400)}})}

/* ---------- scene 4: Tita Baby ---------- */
const STORE_Z=69;   // on the sidewalk in front of the store
async function sTita(){await walkTo(STORE_Z,walkHint());const s=STORY.scenes.tita,w=STORY.words;
 /* they turn to the right and face the store. Tita Baby stays behind her counter the whole time. */
 await tw2(V,{yaw:.45,pitch:0},900);await dissolve(()=>{S.set='tindahan';V.yaw=0;S.speed=0},1300);
 S.tw=0;tw(S,'tw',1,700);await say('',s.happens[0]);tw(S,'lean',1,1100);
 await say(s.dialogue[0].who,s.dialogue[0].line);hideCap();tw(S,'tw',0,500);
 /* her arm goes out, and the close-up shows Andi's face while she pinches (js/pinch.js) */
 S.ku=0;tw(S,'kurot',1,1100);await wait(250);fx('cheek',1,700);const clock=tw(S,'ku',KUROT.end,KUROT.end*1000,t=>t);
 await until(()=>S.ku>=KUROT.touch);squeak();word(w.kurot,{sx:S.tall?at(.5):790,sy:S.tall?516:775,size:76,color:MUST_L,life:1.7,keep:1});start('tita');
 await until(()=>S.ku>=KUROT.free+.3);tw(S,'kurot',0,1100);tw(S,'lean',.2,1300);await clock;fx('cheek',0,600);
 S.lurch=.4;await say('',s.struggle);await senses('tita');
 tw(S,'lean',.55,900);tw(S,'mano',1,1100);await say(s.dialogue[1].who,s.dialogue[1].line,{garble:true});await say(s.dialogue[2].who,s.dialogue[2].line);
 await decide('tita',{
  A:async()=>{tw(S,'mano',0,900);tw(S,'lean',.1,1000)},Aafter:async()=>{S.wave=1;tw(S,'tw',1,600);setTimeout(()=>{S.wave=0;tw(S,'tw',0,600)},5200)},
  B:async()=>{S.lurch=1;tw(S,'lean',1,600);word(w.mano,{sx:S.tall?820:1180,sy:470,size:76,color:PINK,life:1.3,keep:1})},Bafter:async()=>{S.lurch=.6;tw(S,'lean',.6,900)},
  end:async()=>{S.wave=0;tw(S,'mano',0,700);tw(S,'tw',0,500);await tw(S,'lean',0,700)}});
 if(S.set==='tindahan'){hideCap();await dissolve(()=>{S.set=null;V.yaw=.45},1200);await tw2(V,{yaw:0,pitch:0},900)}}

/* ---------- scene 6: videoke and building site ---------- */
async function sIngay(){if(V.z<84)await walkTo(84,walkHint());S.amb='videoke';await walkTo(99.3,walkHint());const s=STORY.scenes.ingay;
 tw2(V,{yaw:-.12,pitch:.02},700);await say('',s.happens[0]);tw2(V,{yaw:.16,pitch:.12},1200);await say('',s.happens[1]);
 start('ingay');tw2(V,{yaw:-.06,pitch:.02},900);await senses('ingay');await lines(s.dialogue);
 await decide('ingay',{
  A:async()=>{hideCap();tw(V,'yaw',-.3,500);tw(V,'z',V.z+1.6,1900);await sidestep(-3.7,1900);tw(V,'yaw',.3,900)},Aafter:async()=>{S.ambSoft=true;tw(S,'ear',0,1500)},
  B:async()=>{S.lurch=.7;tw(V,'z',V.z+1.5,900);tw(V,'yaw',.02,600)},Bafter:async()=>{tw(S,'ear',1,400);S.lurch=.5},
  end:async()=>{tw(S,'ear',0,500);await tw2(V,{yaw:0,pitch:0},400)}});
 /* scenes 6 to 7 are one unbroken walk on the left sidewalk. If they stayed with the party, they cross now. */
 hideCap();S.area=null;S.ambSoft=false;S.amb='lakad';S.scene='daan';const L=STORY.links;
 if(CX>0){toast(L.tawid,5000);tw(V,'yaw',-.3,700);tw(V,'z',V.z+1.2,2900);await sidestep(LEFT,2900);await tw(V,'yaw',0,500)}else{toast(L.tuloy,5000);tw(CAM,'x',LEFT,900)}
 await walkTo(119,walkHint());await tw2(V,{yaw:-.78,pitch:.68},1300);await say('Nanay',L.nanay);hideCap();await tw2(V,{yaw:0,pitch:0},1000)}

/* ---------- scene 7: closed corner ---------- */
async function sDaan(){S.amb='lakad';until(()=>V.z>139.5).then(()=>tw(CAM,'x',-3.05,2600));await walkTo(144.3,walkHint());S.amb='jackhammer';const s=STORY.scenes.daan;
 tw2(V,{yaw:-.1,pitch:.02},700);await say('',s.happens[0]);start('daan');S.lurch=.35;await say('',s.happens[1]);await senses('daan');
 S.lurch=.5;await lines(s.dialogue);
 await decide('daan',{
  A:async()=>{tw(S,'ear',0,600);tw(S,'momLow',1,1100);tw2(V,{yaw:-.72,pitch:0},1100)},Aline:async()=>{hideCap();await tw(S,'ft',1,800)},
  Aafter:async()=>{S.ambSoft=true},
  B:async()=>{S.lurch=1;tw2(V,{yaw:.55,pitch:-.05},450)},Bafter:async()=>{tw(S,'ear',1,400);tw(CAM,'y',.62,900);tw2(V,{yaw:.2,pitch:-.2},900)},
  end:async()=>{tw(S,'ft',0,500);tw(S,'ear',0,500);S.amb=null;S.area=null;S.ambSoft=false}});
 await cut(199,.35);await say('',s.bridge);hideCap()}

/* ---------- scene 8: market gate ---------- */
async function sPalengke(){S.amb='palengke';await walkTo(212.4,walkHint());const s=STORY.scenes.palengke;
 tw2(V,{yaw:-.08,pitch:.08},900);await say('',s.happens[0]);tw2(V,{yaw:.1,pitch:0},900);await say('',s.happens[1]);
 start('palengke');hideCap();tw(S,'ear',1,400);await tw(S,'eyes',1,450);await wait(500);tw(S,'eyes',.16,900);fx('cover',1,900);await say('',s.struggle);fx('cover',0,400);await senses('palengke');await lines(s.dialogue,{garble:true});
 await decide('palengke',{
  A:async()=>{hideCap();tw(S,'eyes',0,500);tw(S,'momLow',1,1300);tw(V,'yaw',-.74,1300);tw(S,'shade',1,1500);await sidestep(1.6,1300)},Aafter:async()=>{S.ambSoft=true;S.area=null;tw(S,'ear',0,2600)},
  B:async()=>{tw(S,'eyes',0,300);S.lurch=1;tw(V,'z',V.z+2.1,900)},Bafter:async()=>{S.lurch=.8;tw(S,'ear',1,300)},
  end:async()=>{tw(S,'eyes',0,400)}});
 /* then through the crowd, step by step, to the fish stall at the far end */
 hideCap();S.ambSoft=false;S.area='palengke';tw(S,'shade',0,1800);tw(S,'ear',0,900);tw(S,'momLow',0,1300);tw(CAM,'y',1.05,900);await tw2(V,{yaw:0,pitch:0},1300);
 S.path=wayX;toast(STORY.links.siksikan,5500);await walkTo(233.2,walkHint());S.area=null}

/* ---------- scene 9: fish stall ---------- */
async function sIsda(){/* time has passed: shopping is under way, and Andi is happily telling a story */const set=()=>{S.set='isda';S.area='isda';S.amb='isda';S.stress=Math.min(S.stress,58)};if(S.path)await dissolve(()=>place(213,.35,set));else await cut(213,.35,()=>{set();V.yaw=-.25});const s=STORY.scenes.isda,d=s.dialogue;
 tw(V,'yaw',.12,1600);tw(S,'kid',1,1600);await say('',s.happens[0]);start('isda');
 S.kidPose='ask';await say(d[0].who,d[0].line);S.kidPose='front';await say(d[1].who,d[1].line);
 S.kidPose='ask';await say(d[2].who,d[2].line,{note:d[2].note});S.kidPose='front';await say(d[3].who,d[3].line);
 await say('',s.struggle);await senses('isda');
 await decide('isda',{
  Aafter:async()=>{S.kidPose='para';word(STORY.words.para,{sx:1010,sy:300,size:70,color:MUST,life:2.2,keep:1});squeak();motor();tw(S,'drive',1,900)},
  B:async()=>{S.lurch=1;S.kidPose='sad';tw(V,'yaw',-.35,700)},Bafter:async()=>{tw2(V,{yaw:-.3,pitch:-.3},1000)}});
 await sSaging()}

/* ---------- between scenes 9 and 10: the banana Andi asked for in scene 2 ---------- */
async function sSaging(){const L=STORY.links.saging;S.area=null;S.ambSoft=true;tw(S,'drive',0,600);tw(S,'ear',0,600);await tw2(V,{yaw:0,pitch:0},900);
 await say('',L.punta);hideCap();S.kidPose='front';
 if(RM)await dissolve(()=>{S.set='saging'});else{tw(S,'bob',S.bob+20,3800);await tw(S,'row',1,3800);S.set='saging'}S.row=0;
 tw(S,'want',1,600);await say('Andi',L.andi);await say('Nanay',L.nanay,{voice:'soft'});tw(S,'want',0,500);
 say('',L.bayad,{auto:5200});await tw(S,'pay',1,1300);await wait(500);coins();tw(S,'paid',1,500);await wait(500);tw(S,'pay',0,1100);await wait(500);
 tw(S,'hold',1,1900);await tw(S,'give',1,2200);happy();addStress(-6);
 await say(L.tinderaName,L.tindera);await say('',L.hawak);hideCap();S.ambSoft=false}

/* ---------- scene 10: waiting shed ---------- */
async function sShed(){const set=()=>{S.set='shed';S.area=null;S.amb=null;S.jeeps=[];S.jeepT=.3;S.count=0;S.jeepGo=330;S.give=S.hold=1;S.stress=Math.min(S.stress,44)};if(S.set==='saging')await dissolve(()=>place(213,.35,set),1500);else await cut(213,.35,set);const s=STORY.scenes.shed;
 await say('',s.bridge);start('shed');tw(S,'hold',0,1500);tw(S,'inbag',1,1900);await say('',s.happens[0]);tw(S,'flap',1,900);await senses('shed');await lines(s.dialogue);
 await decide('shed',{
  Aafter:async()=>{S.calm=true},
  B:async()=>{S.lurch=.4;tw(S,'flap',0,600)},Bafter:async()=>{S.jeepGo=230;tw2(V,{yaw:-.05,pitch:-.3},1200)}});S.calm=false}

/* Andi wears the headphones only while calming down after the meltdown. They come off before the walk goes on. */
async function phonesOff(){if(!S.phones)return;S.phones=S.music=false;$('phTag').hidden=true;muffle(false);S.ph=1;await tw(S,'ph',0,1100)}

/* ---------- scene 5: meltdown, once per walk, after whichever choice tips the meter ---------- */
async function meltdown(from){const m=STORY.meltdown,u=STORY.ui,A=S.amb||{daan:'jackhammer'}[from],vis=S.set;S.melted=S.melt=true;S.stress=100;mark(m.title);surge();S.chaos=true;S.chaosT=0;S.chaosAmb=A;S.amb=null;const area=S.area;S.area=null;
 tw(S,'ear',1,300);for(const k of['reach','mano','tw'])tw(S,k,0,500);tw(S,'lean',.3,800);tw2(V,{yaw:0,pitch:-.18},500);tw(CAM,'y',.6,900);
 for(const t of m.looks){tw(FX,'cover',/tainga/.test(t)?1:0,900);await say('',t)}tw(FX,'cover',0,400);
 await say(from==='tita'?m.bystander.whoTita:m.bystander.who,m.bystander.line,{garble:true});hideCap();
 const ul=a=>`<ul>${a.map(t=>`<li>${esc(t)}</li>`).join('')}</ul>`;
 await card(m.vs.title,`<div class="vs"><div><h3>Tantrum</h3>${ul(m.vs.tantrum)}</div><div><h3>Meltdown</h3>${ul(m.vs.meltdown)}</div></div>`,m.vs.btn,'wide',citeHtml(m.cite));
 let back=null;const fx=[
  async st=>{hideCap();back=await toQuiet(true);S.stress=78;tw(S,'ph',1,1300).then(()=>{S.ph=0;S.phones=true;S.music=true;$('phTag').hidden=false;muffle(true)});await say('',st.right.action)},
  async st=>{await say('',st.right.action);S.calm=true;tw(S,'stress',52,2500);tw(S,'ear',.3,2000);await say('Nanay',st.right.line,{voice:'soft'})},
  async st=>{tw(S,'ear',0,800);tw(S,'toy',1,1200);await say('',st.right.action);tw(S,'stress',32,3500);await say('Nanay',st.right.line,{voice:'soft'})}];
 for(const[n,st]of m.steps.entries())for(;;){const ord=st.first==='A'?['right','wrong']:['wrong','right'],k=ord[await choose(st.q,ord.map(x=>st[x].label))],c=st[k],ok=k==='right';
  S.picks.push({n:m.n,icon:'melt'+n,scene:`${m.title}, ${n+1}`,label:c.label,good:ok});
  if(ok){await fx[n](st);hideCap();await card(st.name,leadHtml(st.why),u.next,'good',citeHtml(m.cite));break}
  S.lurch=.7;for(let q=0;q<3;q++)chaosWord();await say('',c.action);if(c.line)await say('Nanay',c.line,{garble:true});hideCap();
  await card(u.worse,`${leadHtml(st.why)}<p><b>${u.again}</b></p>`,u.againBtn,'bad',citeHtml(m.cite))}
 S.melt=false;S.wheelV=2.6;tw(S,'toyHeld',1,1100);tw(S,'stress',26,4000);
 for(const l of m.recovery){if(l.hold){S.wheelV=0;hideCap();await tw(S,'toy',0,700);await phonesOff();await back();back=null}await say(l.who,l.line,{voice:l.who==='Nanay'?'soft':undefined})}
 hideCap();S.calm=false;S.music=false;S.set=vis==='tindahan'?null:vis}

/* ---------- order of the walk ---------- */
const WALK_ORDER=[['mata',sMata,4,3],['busina',sBusina,25,3],['tita',sTita,55,3],['ingay',sIngay,90,3],['daan',sDaan,124,LEFT],['palengke',sPalengke,205,.35],['isda',sIsda,213,.35],['shed',sShed,213,.35]];
let runId=0;
async function run(from){if(running)return;running=true;tipped=false;reset();stopSounds();TR.on=false;S.area=null;$('end').hidden=true;$('start').hidden=true;
 let i=0;
 if(!from)await opening();
 else{S.mode='pov';$('hud').hidden=false;S.stress=S.shown=from==='meltdown'?90:28;const id=from==='meltdown'?'tita':from;i=WALK_ORDER.findIndex(w=>w[0]===id);stand(from==='meltdown'?STORE_Z:WALK_ORDER[i][2],WALK_ORDER[i][3]);
  if(from==='meltdown'){S.set='tindahan';await wait(600);await meltdown('tita');i++}}
 for(;i<WALK_ORDER.length;i++){S.scene=WALK_ORDER[i][0];await WALK_ORDER[i][1]()}
 hideCap();for(const j of S.jeeps||[])endVoice(j.v,.8);S.jeeps=[];await fadeOut(undefined,1100);$('hud').hidden=true;$('toast').hidden=true;S.set=null;muffle(false);showEnd();running=false;stopSounds()}

/* ---------- ending ---------- */
/* one small drawing per scene, and one for each step of the meltdown: 48 x 48, flat colours with an ink outline, like the scenes */
const PICO={
 mata:`<path d="M4 25C12 12 36 12 44 25 36 37 12 37 4 25z" fill="#FFFFFF"/><circle cx="24" cy="24.500" r="7.600" fill="${BROWN}"/><circle cx="24" cy="24.500" r="2.600" fill="${INK}"/><path d="M12.500 13.500 10 9.500M24 10.500V6M35.500 13.500 38 9.500" fill="none"/>`,
 busina:`<path d="M5.500 19.500H14L28 10v28L14 28.500H5.500z" fill="${MUST}"/><path d="M14 19.500v9M33.500 18c2.600 3.600 2.600 8.400 0 12M38.500 12.500c5 6.800 5 16.200 0 23" fill="none"/>`,
 tita:`<path d="M8 20h32v21H8z" fill="${BROWN}"/><path d="M13 23.500h22V33H13z" fill="${MUST_L}"/><path d="M8 8h32l4 10.500c0 5-6.700 5-6.700 0 0 5-6.650 5-6.650 0 0 5-6.650 5-6.650 0 0 5-6.650 5-6.650 0 0 5-6.650 5-6.650 0 0 5-6.700 5-6.700 0z" fill="${TERRA}"/><path d="M10.700 18.500 13.800 8M17.350 18.500 19 8M24 18.500V8M30.650 18.500 29 8M37.300 18.500 34.200 8" fill="none"/>`,
 ingay:`<path d="M21 6.500h6L36.500 37h-25z" fill="${TERRA}"/><path d="M17.900 16.500h12.200l2.500 8H15.400z" fill="#FFFFFF"/><path d="M5.500 36.500h37V42h-37z" fill="${TERRA}"/>`,
 daan:`<path d="M12 27v14.500M36 27v14.500" fill="none" stroke-width="4"/><path d="M4 11.500h40V27H4z" fill="#FFFFFF"/><path d="M11 11.500h8L11.500 27h-7.500v-1zM27 11.500h8L27.500 27h-8zM43 11.500h1v13L42.800 27h-7.300z" fill="${TERRA}" stroke-width="1.400"/><path d="M4 11.500h40V27H4z" fill="none"/>`,
 palengke:`<path d="M2.500 37c0-8 3.500-13 9-13s9 5 9 13z" fill="${SAGE}"/><circle cx="11.500" cy="17" r="5" fill="${SKIN_N}"/><path d="M27.500 37c0-8 3.500-13 9-13s9 5 9 13z" fill="${INDIGO_L}"/><circle cx="36.500" cy="17" r="5" fill="${SKIN_N}"/><path d="M12.500 42c0-10 4.500-16 11.500-16s11.500 6 11.500 16z" fill="${MUST}"/><circle cx="24" cy="17.500" r="6.400" fill="${SKIN_N}"/>`,
 isda:`<path d="M3.500 24.500C11 13 25 12 33.500 21.500L43 14c-1.700 7-1.700 14 0 21l-9.500-7.500C25 37 11 36 3.500 24.500z" fill="#9CC3CF"/><path d="M18 16.500c3.200 5 3.200 11 0 16M25 21.500c1.500 2 1.500 4.200 0 6.200" fill="none"/><circle cx="11.500" cy="22.500" r="1.900" fill="${INK}" stroke="none"/>`,
 shed:`<path d="M10 16v26M38 14v28" fill="none" stroke-width="3.200"/><path d="M3.500 11.500 44.500 6v7L3.500 18.500z" fill="${TERRA}"/><path d="M14.500 35v6.500M33.500 35v6.500" fill="none"/><path d="M12 29.500h24V35H12z" fill="${BROWN}"/>`,
 /* Andi with both hands over the ears */
 meltdown:`<path d="M9.500 30C6 13 13 5.500 24 5.500S42 13 38.500 30z" fill="${INK}"/><ellipse cx="24" cy="26.500" rx="13.200" ry="13.500" fill="${SKIN_A}"/><path d="M10.800 21.500C12 13 18 11.500 24 11.500s12 1.500 13.200 10c-4-3-8.700-3.800-13.200-3.800s-9.200.8-13.200 3.800z" fill="${INK}"/><path d="M15.800 26.200c1.200 1.500 3.400 1.500 4.600 0M27.600 26.200c1.200 1.500 3.400 1.500 4.600 0M20.500 34.300c2-2 5-2 7 0" fill="none"/><path d="M4 42.500c0-6 .8-13 2.800-17.500 1.400-3 5.600-2.200 5.600 1.200 0 5.300-1 11.300-2.400 16.300zM44 42.500c0-6-.8-13-2.800-17.500-1.400-3-5.600-2.200-5.600 1.200 0 5.300 1 11.300 2.400 16.300z" fill="${SKIN_A}"/>`,
 melt0:`<path d="M9 27v-3C9 4.500 39 4.500 39 24v3" fill="none" stroke-width="3.600"/><path d="M5.500 25.500H14V41h-3.500c-3 0-5-2-5-5zM42.500 25.500H34V41h3.500c3 0 5-2 5-5z" fill="${INDIGO_L}"/>`,
 melt1:`<path d="M9.500 7h29c2.500 0 4 1.500 4 4v18c0 2.500-1.500 4-4 4H24l-9.500 8.500V33h-5c-2.500 0-4-1.500-4-4V11c0-2.500 1.500-4 4-4z" fill="#FFFFFF"/><path d="M24 28.500c-5.200-3.400-8-6.200-7.900-9.500 0-4.700 6-5.700 7.900-1.600 1.900-4.100 7.900-3.100 7.900 1.600.1 3.300-2.700 6.100-7.900 9.500z" fill="${PINK}"/>`,
 melt2:`<path d="M4 34V17c0-3 1.500-4.500 4.500-4.500H31L35.500 22l8 2.500V34z" fill="${TERRA}"/><path d="M8.500 17H15v6.500H8.500zM18.500 17H25v6.500h-6.500zM28.500 17H31l2.700 6.500h-5.200z" fill="${GLASS}"/><path d="M4 28.500h39.500" fill="none" stroke="${MUST}" stroke-width="3"/><circle cx="13" cy="35" r="5" fill="${INK}"/><circle cx="35" cy="35" r="5" fill="${INK}"/><circle cx="13" cy="35" r="1.500" fill="${PAPER}" stroke="none"/><circle cx="35" cy="35" r="1.500" fill="${PAPER}" stroke="none"/>`};
const pickIcon=k=>`<svg class="pi" viewBox="0 0 48 48" aria-hidden="true" fill="none" stroke="${INK}" stroke-width="2.400" stroke-linejoin="round" stroke-linecap="round">${PICO[k]||''}</svg>`;
/* the reference list: web pages grouped by organisation, then books. "Name. The rest" is split at the first full stop or comma. */
function sourceList(){const Q=STORY.sources,E=STORY.ending,cut=s=>/^(.+?)[.,] (.+)$/.exec(s).slice(1),by={};
 for(const k of['apa','nas','nasStim','nhs','rcn']){const[o,t]=cut(Q[k].full);(by[o]=by[o]||[]).push(`<span>${esc(t)} <a href="${esc(Q[k].url)}" target="_blank" rel="noopener">${esc(Q[k].url.replace(/^https:\/\/(www\.)?/,'').split('/')[0])}</a></span>`)}
 const row=(o,h)=>`<li><b>${esc(o)}</b>${h}</li>`,[dsmBy,dsmT]=cut(STORY.dsmFull),[nel,nelT]=cut(Q.nelson.full);
 return`<div class="srcs"><section><h3>${esc(E.srcWeb)}</h3><ul>${Object.entries(by).map(([o,a])=>row(o,a.join(''))).join('')}</ul></section>
 <section><h3>${esc(E.srcBook)}</h3><ul>${row(dsmBy,`<span>${esc(dsmT.trim())}:</span><ul>${['dsmB2','dsmB4','dsmA'].map(k=>`<li>${esc(Q[k].dsm)}</li>`).join('')}</ul>`)}${row(nel,`<span>${esc(nelT)}</span>`)}</ul></section></div>`}
/* in the joined site <html data-home="index.html"> names the intro, and the ending gets a button back to it */
const HOME=document.documentElement.dataset.home;
/* the text levels of the ending: the first sentence is the lead, the rest is softer. A text with a colon is cut there, one long sentence before its reason. */
function endLead(t){let[a,b]=firstCut(t);const m=/^(.+?:)\s+(.+)$/.exec(t)||!b&&/^(.+?,)\s+((?:dahil|pero) .+)$/.exec(t);if(m)[a,b]=[m[1],m[2]];return`<p class="lead">${esc(a)}</p>`+(b?`<p>${esc(b)}</p>`:'')}
function showEnd(){const el=$('end'),E=STORY.ending,u=STORY.ui,log=S.log.length?S.log:[[0,15],[1,15]],t0=log[0][0],t1=log[log.length-1][0]||1,
  /* a phone gets a narrower chart, so its words stay readable */
  slim=innerWidth<=760,GW=slim?430:900,GR=GW-30,fs=slim?21:15,X=t=>30+(t-t0)/((t1-t0)||1)*(GW-60),Y=v=>200-v*1.7;
 R=rng(33);const line=log.length>1?dLine(log.map(([t,v])=>[X(t),Y(v)]),.6):'';let lastX=-99;
 const mk=S.marks.map((m,i)=>{const v=(log.find(l=>l[0]>=m.t)||log[log.length-1])[1],x=Math.max(X(m.t),lastX+25),y=Y(v);lastX=x;return`<path d="${dBlob(x,y,11,10.5,.08,8)}" fill="${INK}"/><text x="${f1(x)}" y="${f1(y+5)}" text-anchor="middle" font-size="15" font-family="Gochi Hand" fill="${PAPER}">${i+1}</text>`}).join('');
 const bad=S.picks.some(p=>!p.good),lead=S.melted?E.melted:bad?E.mixed:E.calm;
 const take=Object.entries(STORY.scenes).concat([['meltdown',STORY.meltdown]]).sort((a,b)=>a[1].n-b[1].n),
  /* what was chosen in one scene; the meltdown has several steps, each with its own drawing */
  lab=`<span class="lab">${esc(E.pick)}</span>`,many=n=>n===STORY.meltdown.n,
  mine=n=>S.picks.filter(p=>p.n===n).map((p,i)=>`${many(n)&&!i?lab:''}<div class="mine ${p.good?'g':'b'}">${many(n)?pickIcon(p.icon):''}<div>${many(n)?'':lab}<em>${VERDICT[p.good?'good':'bad']}${p.good?u.good:u.bad}</em><span class="what">${esc(p.label)}</span></div></div>`).join('');
 el.innerHTML=`<div class="ew"><h1>${esc(E.title)}</h1><div class="intro">${endLead(lead)}</div>
 <h2>${esc(E.recap)}</h2><ul class="recap">${take.map(([id,s])=>`<li class="${id==='meltdown'||!mine(s.n)?'full':''}">${pickIcon(id)}<div class="rc"><h3>${esc(s.title)}</h3>${endLead(s.takeaway)}</div>${mine(s.n)&&`<div class="rp">${mine(s.n)}</div>`}</li>`).join('')}</ul>
 <h2>${esc(E.graph)}</h2><div class="fig pan"><svg viewBox="0 0 ${GW} 214" role="img" aria-label="${esc(E.graph)}">
  <path d="${dPoly([[30,Y(100)],[GR,Y(100)],[GR,Y(70)],[30,Y(70)]],1)}" fill="${TERRA_L}" opacity=".7"/><path d="${dLine([[30,Y(100)],[GR,Y(100)]],.6)}" stroke="${TERRA}" stroke-width="2" stroke-dasharray="6 6" fill="none" stroke-linecap="round"/>
  <text x="34" y="${Y(100)-7}" font-size="${fs+3}" fill="${TERRA}" font-family="Gochi Hand">${u.levels[3]}</text><text x="34" y="${Y(100)+fs+3}" font-size="${fs}" fill="${INK}" font-family="Andika">${u.levels[2]}</text><text x="34" y="${Y(0)-7}" font-size="${fs}" fill="${INK}" font-family="Andika">${u.levels[0]}</text>
  <path d="${dLine([[30,Y(0)],[GR,Y(0)]],.6)}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/><path d="${line}" fill="none" stroke="${INDIGO}" stroke-width="3.5" stroke-linejoin="round" stroke-linecap="round"/>${mk}</svg>
  <ol class="legend">${S.marks.map((m,i)=>`<li><b>${i+1}</b>${esc(m.label)}</li>`).join('')}</ol></div>
 <div class="btns"><button id="full">${esc(E.again)}</button>${HOME?`<button id="home">${esc(E.full)}</button>`:''}</div>
 <h2 class="sm">${esc(E.sources)}</h2>${sourceList()}
 <p class="tanda">${VERDICT.bad}<span><b>${esc(E.note[0])}</b> ${esc(E.note[1])}</span></p></div>`;
 el.hidden=false;el.scrollTop=0;S.fade=0;$('full').onclick=()=>run();if(HOME)$('home').onclick=()=>location.href=HOME}
