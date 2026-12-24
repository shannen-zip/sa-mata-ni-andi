/* Scene 4, the pinch: a close-up of Andi's face while Tita Baby's hand comes in, takes the cheek, tugs softly and lets go.
   Everything is worked out from one clock, S.ku (seconds), so each part eases into the next without a jump.
   The same picture is used again when the story shows what Andi feels. */
const KUROT={touch:1.75,tug:2.05,free:3.05,end:4.6};
/* Tita Baby's hand, wrist and pink sleeve. The hand itself is pinchParts() in hands.js. */
function pinchHand(c,g){const{I,T,F,palm}=pinchParts(g),shp=f=>dSmooth([...f.L,...f.T,...f.Q,...(f.top?[f.top]:[])],true),
 arm=dSmooth([[-236,96],[-234,150],[-262,230],[-352,420],[-180,470],[-128,280],[-118,190],[-114,120]],true),sleeve=dSmooth([[-300,262],[-214,254],[-110,296],[-96,470],[-420,470],[-352,330]],true);
 const fill=(d,w=9)=>{const p=new Path2D(d);line(c,w*2,INK);c.stroke(p);return p},skin=ds=>{const ps=ds.map(d=>fill(d));c.fillStyle=SKIN_A;for(const p of ps)c.fill(p)};
 skin([arm,dSmooth(palm,true),shp(T),shp(I),...F.map(shp)]);
 {const p=new Path2D(sleeve);c.fillStyle=PINK;line(c,17,INK);c.stroke(p);c.fill(p)}
 /* three curled fingers, side by side, their nails against the palm */
 for(const f of F){const p=new Path2D(shp(f));c.fillStyle=SKIN_A;c.fill(p);line(c,7.5,INK);c.stroke(p);const[x,y,a,w]=f.e;c.save();c.translate(x-Math.cos(a)*w*.1,y-Math.sin(a)*w*.1);c.rotate(a);c.beginPath();c.ellipse(0,0,w*.72,w*.58,0,0,6.3);c.fillStyle=TERRA;c.fill();line(c,4,INK);c.stroke();c.restore()}
 /* the thumb lies over them: only its upper edge needs a line where it crosses the hand */
 c.fillStyle=SKIN_A;c.fill(new Path2D(shp(T)));line(c,8.5,INK);c.stroke(new Path2D(dSmooth(T.L.slice(Math.round(T.L.length*.2),Math.round(T.L.length*.56)),false)));
 /* small folds where the fingers bend, and painted nails */
 line(c,5,INK);const fold=(...p)=>c.stroke(new Path2D(dSmooth(p,false))),at2=(f,u,v)=>{const i=Math.round((f.L.length-1)*u),a=f.L[i],q=f.Q[f.Q.length-1-i];return[lerp(a[0],q[0],v),lerp(a[1],q[1],v)]};
 for(const f of F)fold(at2(f,.42,.3),at2(f,.45,.5),at2(f,.42,.7));
 fold(at2(I,.5,.86),at2(I,.52,.68),at2(I,.5,.52));fold(at2(T,.64,.14),at2(T,.66,.32),at2(T,.64,.48));
 for(const[f,s]of[[I,-1],[T,1]]){const[x,y,a,w]=f.e;c.save();c.translate(x-Math.cos(a)*w*.35,y-Math.sin(a)*w*.35);c.rotate(a);c.translate(0,s*w*.42);c.beginPath();c.ellipse(0,0,w*.86,w*.42,s*-.08,0,6.3);c.fillStyle=TERRA;c.fill();line(c,4,INK);c.stroke();c.restore()}}
const kurotPts=(P,k)=>P.map(([x,y])=>[x*k,(y+270)*k]);
/* a closed outline with slightly soft corners, like the drawing kit makes */
const corners=P=>{const o=[];P.forEach((a,i)=>{const b=P[(i+1)%P.length],l=Math.hypot(b[0]-a[0],b[1]-a[1]),q=Math.min(.3,16/l);for(const t of[q,1-q])o.push([lerp(a[0],b[0],t),lerp(a[1],b[1],t)])});return dSmooth(o,true)};
const KHAIR=[[-62,-226],[-68,-270],[-56,-306],[-28,-325],[0,-330],[28,-325],[56,-306],[68,-270],[62,-226],[46,-226],[45,-268],[24,-283],[0,-278],[-24,-283],[-45,-268],[-46,-226]];
/* t = S.ku. The middle of the face is at 0,0 and the drawing is about 400 wide. */
function pinchShot(c,t){const K=KUROT,T=RM?(t>.01?K.tug+.2:0):t,
 near=ramp(.35,1.6,T),hold=ramp(K.touch-.1,K.touch+.2,T)*(1-ramp(K.free,K.free+.3,T)),away=ramp(K.free+.12,K.free+1.25,T),
 tug=RM?.5:hold*(.45+.55*Math.sin((T-K.tug)*3.6)*ramp(K.touch,K.tug+.2,T)),red=ramp(K.touch,K.tug+.35,T),shut=ramp(K.touch-.05,K.touch+.18,T)*(1-ramp(K.free+.3,K.free+.62,T)),after=ramp(K.free+.1,K.free+.8,T),
 k=3.35,look=near*(1-ramp(K.free+.3,K.free+.7,T));
 /* the pinched spot, and how far it is pulled toward the hand */
 const P=[-116,100],pull=hold*(16+tug*20),px=P[0]-pull,py=P[1]+pull*.22;
 c.fillStyle='#CFE6E4';c.fillRect(-700,-600,1400,1200);c.save();c.translate(-pull*.35+after*16,after*3);c.rotate(-pull*.0016+after*.03);
 const body=(d,f,w=11)=>{const p=new Path2D(d);line(c,w,INK);c.fillStyle=f;c.fill(p);c.stroke(p)},E=(x,y,rx,ry)=>dSmooth(Array.from({length:16},(_,i)=>[x+Math.cos(i/16*6.2832)*rx*1.01,y+Math.sin(i/16*6.2832)*ry*1.01]),true),up=(shut+after*.4)*10;
 body(corners([[-150,196-up],[150,196-up],[176,480],[-176,480]]),MUST);for(const m of[-1,1])body(E(m*150,246-up,62,68),MUST);
 body(corners([[-38,140],[38,140],[38,204],[-38,204]]),SKIN_A);
 body(E(0,0,191,181),SKIN_A);
 /* blush, then the sore cheek */
 for(const m of[-1,1]){c.fillStyle='#EC8F7B';c.globalAlpha=.72;c.beginPath();c.ellipse(m*114-(m<0?pull*.6:0),92,33,20,0,0,6.3);c.fill()}
 if(red>0){c.globalAlpha=red*.8;c.fillStyle='#DF6B55';c.beginPath();c.ellipse(-112-pull*.85,94,36+red*12,24+red*9,-.1,0,6.3);c.fill()}c.globalAlpha=1;
 body(corners(kurotPts(KHAIR,k)),INK,9);
 /* eyes: they follow the hand, squeeze shut, then look down and away */
 const ex=-look*11*(1-shut)+after*9,ey=after*9;
 for(const m of[-1,1]){const x=m*67+ex,y=27+ey,o=1-shut;if(o>.08){c.fillStyle=INK;c.beginPath();c.ellipse(x,y,18.500,22*o,0,0,6.3);c.fill();}
  if(shut>.5){c.globalAlpha=(shut-.5)*2;line(c,9,INK);c.stroke(new Path2D(dSmooth([[m*67-23,24],[m*67-9,34],[m*67+9,34],[m*67+23,24]],false)));line(c,5,INK);c.stroke(new Path2D(dSmooth([[m*67+m*31,16],[m*67+m*38,12]],false)+dSmooth([[m*67+m*32,28],[m*67+m*41,29]],false)));c.globalAlpha=1}
  /* worried brows */const w=Math.max(near*.5,shut,after*.85);if(w>.02){c.globalAlpha=w;line(c,8,INK);c.stroke(new Path2D(dSmooth([[m*92+ex*.4,-14+w*7],[m*68+ex*.4,-23+w*2],[m*43+ex*.4,-26-w*7+shut*5]],false)));c.globalAlpha=1}}
 /* mouth: its corner goes along with the pull */
 {const q=pull,w=Math.max(shut,after);line(c,9.500,INK);c.stroke(new Path2D(dSmooth([[-30-q*.75,lerp(116,122,w)+q*.1],[-12-q*.35,lerp(117,108,w)],[6,lerp(117,121,w)],[28,lerp(116,111,w)+after*5]],false)))}
 c.restore();
 /* the skin between the fingers, and short stretch lines */
 if(hold>.02){c.save();c.globalAlpha=Math.min(1,hold*2);const p=[[px+34,py-19],[px+24,py-16],[px+8,py-12],[px-7,py],[px+8,py+12],[px+22,py+16],[px+32,py+20]];c.fillStyle='#E27A62';c.fill(new Path2D(dSmooth(p,true)));line(c,7,INK);c.stroke(new Path2D(dSmooth(p.slice(1,-1),false)));c.restore()}
 /* the hand */
 const hx=lerp(-330,0,near)-away*400,hy=lerp(120,0,near)+away*110,g=RM?hold<.5?1:0:1-ramp(K.touch-.35,K.touch+.12,T)*(1-ramp(K.free,K.free+.35,T));
 if(away<1&&!(RM&&hold<.01)){c.save();c.translate(px+hx+2,py+hy);c.rotate((1-near)*.16+tug*hold*-.03+away*.1);c.scale(.9,.9);pinchHand(c,g);c.restore()}
 /* small marks beside the sore cheek afterwards */
 const s=ramp(K.free+.5,K.free+1,T);
 if(s>.01){const b=HW(Math.sin(S.gt*3))*4;for(const[w,col]of[[14,INK],[7,MUST_L]]){line(c,w,col);c.globalAlpha=s;c.beginPath();for(const a of[-2.62,3.14,2.62]){c.moveTo(-108+Math.cos(a)*(78+b),98+Math.sin(a)*(70+b));c.lineTo(-108+Math.cos(a)*(106+b),98+Math.sin(a)*(96+b))}c.stroke()}c.globalAlpha=1}}
/* Andi from the front with both hands over the ears. e: 0 = hands down, 1 = hands on the ears. Same face as above. */
function earShot(c,e){const k=3.35,t=HW(S.gt),q=eio(clamp(e,0,1)),up=q*20,sway=Math.sin(t*2.2)*.012*q;
 const body=(d,f,w=11)=>{const p=new Path2D(d);line(c,w,INK);c.fillStyle=f;c.fill(p);c.stroke(p)},E=(x,y,rx,ry)=>dSmooth(Array.from({length:16},(_,i)=>[x+Math.cos(i/16*6.2832)*rx*1.01,y+Math.sin(i/16*6.2832)*ry*1.01]),true);
 c.fillStyle='#CFE6E4';c.fillRect(-700,-600,1400,1200);
 /* the noise that is kept out */
 for(const m of[-1,1])for(let i=0;i<3;i++){const u=RM?.2+i*.3:1-(t*.45+i/3)%1;c.globalAlpha=q*(RM?.8:Math.sin(Math.PI*u));for(const[w,col]of[[17,INK],[9,TERRA]]){line(c,w,col);c.beginPath();c.arc(m*222,14,84+u*92,m>0?-.7:Math.PI-.7,m>0?.7:Math.PI+.7);c.stroke()}}c.globalAlpha=1;
 c.save();c.rotate(sway);
 body(corners([[-150,196-up],[150,196-up],[176,480],[-176,480]]),MUST);
 body(corners([[-38,140],[38,140],[38,204],[-38,204]]),SKIN_A);body(E(0,0,191,181),SKIN_A);
 for(const m of[-1,1]){c.fillStyle='#EC8F7B';c.globalAlpha=.72;c.beginPath();c.ellipse(m*104,92,33,20,0,0,6.3);c.fill()}c.globalAlpha=1;
 body(dSmooth(kurotPts(KHAIR,k),true),INK,9);
 for(const m of[-1,1]){line(c,9,INK);c.stroke(new Path2D(dSmooth([[m*67-23,24],[m*67-9,34],[m*67+9,34],[m*67+23,24]],false)));line(c,8,INK);c.stroke(new Path2D(dSmooth([[m*94,-12],[m*68,-20],[m*42,-32]],false)))}
 line(c,9.5,INK);c.stroke(new Path2D(dSmooth([[-30,124],[-12,110],[8,122],[28,112]],false)));
 /* arms: elbows out, hands flat over the ears */
 for(const m of[-1,1]){const b=new Bd(),A=[m*196,252-up],H=[m*lerp(330,232,q),lerp(420,84,q)],W=[m*lerp(300,386,q),lerp(330,268,q)],w=armPts(A,W,H).pop();
  limbHand(b,A,W,H,84,66,'ear',{k:1.2,flip:m>0?-1:1,turn:m*lerp(0,-.3,q)-(Math.atan2(w[3],w[2])+Math.PI/2)*q,sw:5});b.draw(c);body(E(m*160,250-up,66,70),MUST)}
 c.restore()}
/* On a phone the picture is too narrow for two raised hands, so this close-up shows them instead, just above the caption.
   It follows S.ear: the picture opens, then the hands go up. It makes room for the headphones.
   It sits under the face of whoever is in front of Andi, smaller when the caption is tall. */
function drawEarShot(c,mx,my,hx,hy){const a=thinView()&&!S.phones?clamp(S.ear/.3,0,1)*(1-clamp(S.ph*4,0,1)):0;if(a<.01){S.earBox=null;return}
 const t=S.set==='tindahan'?titaAt():null,p=$('cap').getBoundingClientRect(),low=p.height?S.top+p.top*S.unit-30:748,
  chin=t?t.y+300*t.k+hy:mx>VIS[0]-150&&mx<VIS[1]+150?my+183:-1e4,ry=clamp((low-chin-22)/2,96,158),to=[Math.min(718,low)-ry,ry];
 S.earBox=S.earBox?S.earBox.map((v,i)=>lerp(v,to[i],.15)):to;const[y,r]=S.earBox;
 inset(c,t?t.x+hx:at(.5),y,r*1.18,r,a,c=>{const k=r/292;c.scale(k,k);c.translate(0,14);earShot(c,clamp((S.ear-.3)/.4,0,1))})}
/* where the close-up sits: beside Tita Baby on a wide screen, under her face on a phone */
function pinchBox(low){if(S.tall)return low?[at(.5),716,280,236]:[at(.5),372,232,196];const x0=884,x1=VIS[1]-26,rx=Math.min(350,(x1-x0)/2);return[x1-rx-Math.max(0,(x1-x0-2*rx)*.4),low?410:372,rx,Math.min(278,rx*.86)*(low?1:.92)]}
function drawPinch(c,a,low){if(a<.01)return;const[x,y,rx,ry]=pinchBox(low);inset(c,x,y,rx,ry,a,c=>{const k=ry/278;c.scale(k,k);c.translate(rx/k>300?62:46,-4);pinchShot(c,S.ku)})}
