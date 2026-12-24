/* ---------- input ---------- */
const KU=['ArrowUp','w','W'],KL=['ArrowLeft','a','A'],KR=['ArrowRight','d','D'];
addEventListener('keydown',e=>{const k=e.key;if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(k)&&$('end').hidden)e.preventDefault();
 if(KU.includes(k))keys.up=true;if(KL.includes(k))keys.left=true;if(KR.includes(k))keys.right=true;
 if((k===' '||k==='Enter')&&!e.repeat){if(cardFn)cardFn();else if(advanceFn&&!chooseFn)advanceFn()}
 if(chooseFn&&['1','2','3'].includes(k)){const n=$('opts').children.length;if(+k<=n)chooseFn(+k-1)}
 if(k==='m'||k==='M')toggleMute()});
addEventListener('keyup',e=>{const k=e.key;if(k===' ')e.preventDefault();if(KU.includes(k))keys.up=false;if(KL.includes(k))keys.left=false;if(KR.includes(k))keys.right=false});
addEventListener('blur',()=>{keys.up=keys.left=keys.right=false;walkHeld=false});
for(const el of[sc,glc])el.addEventListener('click',()=>{if(advanceFn&&!chooseFn)advanceFn()});$('cap').addEventListener('click',()=>{if(advanceFn)advanceFn()});
const wbtn=$('walk');wbtn.addEventListener('pointerdown',e=>{walkHeld=true;wbtn.setPointerCapture(e.pointerId)});for(const ev of['pointerup','pointercancel','lostpointercapture'])wbtn.addEventListener(ev,()=>walkHeld=false);
$('mute').onclick=()=>{initAudio();toggleMute()};
const begin=from=>{initAudio();if(ac&&ac.state==='suspended')ac.resume();run(from)};
$('go').onclick=()=>begin();
/* scene picker on the start screen; ?eksena=7 in the address opens it with that scene ready */
{const list=Object.entries(STORY.scenes).map(([id,s])=>[id,s]).concat([['meltdown',STORY.meltdown]]).sort((a,b)=>a[1].n-b[1].n),want=+new URLSearchParams(location.search).get('eksena');
 for(const[id,s]of list){const b=document.createElement('button');b.className='ghost';b.innerHTML=`<b>${s.n}</b>`;b.append(s.title);b.onclick=()=>begin(id);b.dataset.id=id;$('jump').append(b);if(s.n===want){$('jump').parentElement.open=true;setTimeout(()=>b.focus(),50)}}}
addEventListener('resize',resize);

if(initGL())document.body.classList.add('gl');
reset();buildArtSets();resize();
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{buildStatic()});
requestAnimationFrame(frame);
