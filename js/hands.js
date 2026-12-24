/* Hands and arms. An arm and its hand are always one shape: every part is outlined first and then filled, so no seam shows
   between shoulder, wrist and fingers. Hand poses are drawn in their own space (wrist at 0,0, fingers up, palm about 90 wide)
   and placed with xf(). */
const xf=(x,y,rot=0,k=1,flip=1)=>{const c=Math.cos(rot)*k,s=Math.sin(rot)*k;return(px,py)=>[x+px*flip*c-py*s,y+px*flip*s+py*c]};
/* finger or thumb: a rounded bar that can taper */
function capD(m,x1,y1,w1,x2,y2,w2){const a=Math.atan2(y2-y1,x2-x1),p=[];for(let i=0;i<=6;i++){const t=a+Math.PI/2+i/6*Math.PI;p.push(m(x1+Math.cos(t)*w1*.54,y1+Math.sin(t)*w1*.54))}for(let i=0;i<=6;i++){const t=a-Math.PI/2+i/6*Math.PI;p.push(m(x2+Math.cos(t)*w2*.54,y2+Math.sin(t)*w2*.54))}return dSmooth(p,true)}
const shapeD=(m,pts)=>dSmooth(pts.map(p=>m(...p)),true);
/* arm from shoulder A over elbow E to wrist H */
function armPts(A,E,H,n=12){const c=[2*E[0]-(A[0]+H[0])/2,2*E[1]-(A[1]+H[1])/2],q=[];/* rounder than a straight bend, but still an elbow */
 for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=u*u*A[0]+2*u*t*c[0]+t*t*H[0],y=u*u*A[1]+2*u*t*c[1]+t*t*H[1],dx=2*u*(c[0]-A[0])+2*t*(H[0]-c[0]),dy=2*u*(c[1]-A[1])+2*t*(H[1]-c[1]),l=Math.hypot(dx,dy)||1;q.push([x,y,dx/l,dy/l])}return q}
function armD(q,w1,w2){const n=q.length-1,L=[],R_=[];q.forEach(([x,y,dx,dy],i)=>{const t=i/n,w=(w1+(w2-w1)*t)*(1+.07*Math.sin(t*Math.PI))/2;L.push([x+dy*w,y-dx*w]);R_.push([x-dy*w,y+dx*w])});
 const e=q[n],s=q[0];return dSmooth([[s[0]-s[2]*w1*.35,s[1]-s[3]*w1*.35],...L,[e[0]+e[2]*w2*.4,e[1]+e[3]*w2*.4],...R_.reverse()],true)}
/* one silhouette out of many parts: every outline first, then every fill */
function uni(b,ds,fill,sw=2.4,o={}){const push=(d,f,w)=>{b.add(d,f,{sw:w,...o});if(b.o&&b.o.length)b.o[b.o.length-1].key=''};push(ds.join(''),'none',sw*2);for(const d of ds)push(d,fill,0)}
const crease=(b,m,ls,sw=1.8,o={})=>b.add(ls.map(l=>dSmooth(l.map(p=>m(...p)),false)).join(''),'none',{sw,...o});
/* short sleeve around the start of an arm */
function cuffD(q,w,back,fwd){const[x,y,dx,dy]=q[0],p=(l,s)=>[x+dx*l+dy*s,y+dy*l-dx*s];return dSmooth([p(-back,-w*.5),p(fwd*.3,-w*.56),p(fwd,-w*.6),p(fwd*1.06,-w*.3),p(fwd*1.1,0),p(fwd*1.06,w*.3),p(fwd,w*.6),p(fwd*.3,w*.56),p(-back,w*.5)],true)}

/* a finger that bends: a tube through three points, rounded at the tip and open at the root (the palm covers it) */
function finPts(p,w1,w2,n=8){const[A,M,B]=p,c=[2*M[0]-(A[0]+B[0])/2,2*M[1]-(A[1]+B[1])/2],L=[],Q=[];let e;
 for(let i=0;i<=n;i++){const t=i/n,u=1-t,x=u*u*A[0]+2*u*t*c[0]+t*t*B[0],y=u*u*A[1]+2*u*t*c[1]+t*t*B[1],dx=2*u*(c[0]-A[0])+2*t*(B[0]-c[0]),dy=2*u*(c[1]-A[1])+2*t*(B[1]-c[1]),l=Math.hypot(dx,dy)||1,w=(w1+(w2-w1)*t)/2;L.push([x+dy/l*w,y-dx/l*w]);Q.push([x-dy/l*w,y+dx/l*w]);if(i===n)e=[x,y,Math.atan2(dy,dx),w]}
 const T=[];for(let i=1;i<6;i++){const a=e[2]-Math.PI/2+i/6*Math.PI;T.push([e[0]+Math.cos(a)*e[3],e[1]+Math.sin(a)*e[3]])}return{L,T,Q:Q.reverse()}}
function finD(m,p,w1,w2){const f=finPts(p,w1,w2);return dSmooth([...f.L,...f.T,...f.Q].map(q=>m(...q)),true)}
/* the line around the end of a finger that lies over the hand, starting part of the way along it */
function tipLine(p,w1,w2,a=.35,z=a){const f=finPts(p,w1,w2),n=f.L.length;return[...f.L.slice(Math.round(n*a)),...f.T,...f.Q.slice(0,n-Math.round(n*z))]}
/* a finger with joints: a smooth line through the points, w = its width at each point */
function tube(P,W,n=7){const g=i=>P[clamp(i,0,P.length-1)],L=[],Q=[];let e;
 for(let i=0;i<P.length-1;i++)for(let j=i?1:0;j<=n;j++){const t=j/n,[a,b,c,d]=[g(i-1),g(i),g(i+1),g(i+2)],q=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t),v=k=>.5*(c[k]-a[k]+2*(2*a[k]-5*b[k]+4*c[k]-d[k])*t+3*(3*b[k]-a[k]-3*c[k]+d[k])*t*t),x=q(0),y=q(1),l=Math.hypot(v(0),v(1))||1,dx=v(0)/l,dy=v(1)/l,w=lerp(W[i],W[i+1],t)/2;
  L.push([x+dy*w,y-dx*w]);Q.push([x-dy*w,y+dx*w]);e=[x,y,Math.atan2(dy,dx),w]}
 const T=[];for(let i=1;i<7;i++){const a=e[2]-Math.PI/2+i/7*Math.PI;T.push([e[0]+Math.cos(a)*e[3],e[1]+Math.sin(a)*e[3]])}
 return{L,T,Q:Q.reverse(),e}}
/* a hand that pinches, seen from the palm side. (0,0) is where the tips of the thumb and the index finger meet, the wrist is
   at -176,150. Only those two fingers are stretched out; the other three (F) are curled into the palm, side by side.
   g = how far thumb and index finger are apart: 1 open, 0 closed. */
function pinchParts(g){const mix=(a,b)=>a.map((p,i)=>[lerp(p[0],b[i][0],g),lerp(p[1],b[i][1],g)]);
 return{I:tube(mix([[-128,-58],[-98,-92],[-52,-98],[-18,-62],[-1,-19]],[[-128,-58],[-98,-104],[-52,-116],[-13,-86],[2,-43]]),[48,47,44,38,29]),
  T:tube(mix([[-150,100],[-102,88],[-48,58],[-5,19]],[[-150,100],[-102,96],[-46,76],[2,52]]),[70,56,45,32]),
  F:[[[-203,-58],[-209,-18],[-196,22],39],[[-166,-80],[-172,-26],[-160,30],43],[[-124,-84],[-129,-28],[-118,30],45]].map(([a,b,c,w])=>{const f=tube([a,b,c],[w,w+1,w-7]);f.top=[a[0]+2,a[1]-w*.42];return f}),
  palm:[[-190,-74],[-146,-86],[-118,-66],[-114,-20],[-106,40],[-96,100],[-112,134],[-126,164],[-228,160],[-226,110],[-228,60],[-232,0],[-226,-52]]}}
/* the wrist end of every palm runs along the forearm, so the outline goes on without a notch */
const HAND={
 /* flat open hand: spread>0 fans the fingers */
 open(m,spread=.13){const f=[[-33,-74,54],[-11.5,-84,68],[11.5,-83,63],[32,-72,48]];
  return{parts:[shapeD(m,[[-26,46],[-29,12],[-38,-18],[-45,-52],[-43,-84],[-18,-100],[16,-100],[42,-84],[45,-52],[38,-16],[29,12],[26,46]]),
   ...f.map(([x,y,l],i)=>{const a=(i-1.5)*spread,c=(i-1.5)*spread*.55;return finD(m,[[x*.92,y+16],[x+Math.sin(a)*l*.5,y-Math.cos(a)*l*.5],[x+Math.sin(a+c*.2)*l,y-Math.cos(a+c*.2)*l]],25,20)}),finD(m,[[-22,-14],[-48-spread*60,-42],[-60-spread*120,-80]],32,21)],
   lines:[[[-18,-12],[-10,-34],[-20,-58]],...(spread<.06?[[[-22,-134],[-22,-92]],[[0,-150],[0,-96]],[[22,-140],[22,-92]]]:[[[-24,-66],[4,-73],[28,-64]]])]}},
 /* laid flat over an ear and seen from the front: the back of the hand, fingers together and up, the thumb slim along the cheek */
 ear(m){const F=[[-27,-72,40],[-9,-80,53],[9,-80,52],[26,-71,41]];return{parts:[shapeD(m,[[-26,46],[-29,14],[-37,-14],[-42,-46],[-38,-80],[-14,-94],[14,-94],[36,-80],[40,-46],[34,-14],[28,14],[26,46]]),...F.map(([x,y,l],i)=>finD(m,[[x*.98,y+18],[x*1.04,y-l*.5],[x*.9,y-l]],23,18)),finD(m,[[22,10],[45,-14],[51,-46]],23,16)],
   lines:[[[-18,-122],[-18,-86]],[[0,-130],[0,-88]],[[17,-121],[17,-86]],[[33,-8],[36,-26],[37,-44]]]}},
 /* closed around an edge on its right side: four fingers wrap over it */
 grip(m){return{parts:[shapeD(m,[[-27,60],[-34,30],[-47,2],[-42,-38],[-8,-54],[28,-46],[36,0],[30,36],[26,60]]),...[-36,-12,12,34].map((y,i)=>finD(m,[[-4,y],[22,y-2],[47-Math.abs(i-1.3)*5,y+1]],26,22)),finD(m,[[-22,-38],[2,-62],[30,-64]],28,21)],
   lines:[[[6,-24],[50,-23]],[[6,0],[52,1]],[[8,23],[47,24]]]}},
 /* hanging loosely, fingers a little curled */
 rest(m){const F=[[-27,-70,42],[-9,-78,52],[10,-77,49],[28,-67,37]];return{parts:[shapeD(m,[[-26,46],[-28,12],[-35,-18],[-40,-52],[-32,-82],[-8,-94],[14,-93],[36,-78],[41,-50],[35,-14],[28,12],[26,46]]),...F.map(([x,y,l],i)=>finD(m,[[x*.96,y+14],[x+1,y-l*.5],[x*.86+4,y-l]],23,18.5)),finD(m,[[-20,-12],[-43,-44],[-42,-82]],28,19)],
   lines:[[[-17,-116],[-18,-80]],[[1,-124],[1,-86]],[[20,-114],[20,-80]],[[-30,-66],[-26,-44],[-16,-28]]]}},
 /* holding something from below: four short fingers folded over its lower edge, thumb behind it */
 edge(m){return{parts:[shapeD(m,[[-26,46],[-29,12],[-39,-14],[-48,-46],[-38,-78],[38,-78],[48,-46],[38,-14],[29,12],[26,46]]),...[[-36,34],[-12,41],[12,41],[36,32]].map(([x,l])=>finD(m,[[x*.92,-46],[x*.98,-62-l*.5],[x*.97,-62-l]],26,22))],
   lines:[[[-24,-94],[-24,-58]],[[0,-98],[0,-56]],[[24,-94],[24,-58]]]}},
 /* the back of a hand held out to be taken: fingers together and a little bent, thumb along the side */
 mano(m){const F=[[-29,-72,50],[-10,-82,64],[10,-82,61],[29,-71,46]];return{parts:[shapeD(m,[[-27,46],[-30,12],[-38,-18],[-44,-52],[-38,-84],[-12,-98],[14,-98],[40,-84],[45,-52],[38,-16],[30,12],[27,46]]),...F.map(([x,y,l],i)=>finD(m,[[x*.96,y+16],[x*1.03,y-l*.5],[x*.8,y-l]],25,19)),finD(m,[[-26,-14],[-55,-50],[-52,-92]],29,20)],
   lines:[[[-19,-132],[-20,-88]],[[0,-142],[0,-92]],[[19,-130],[20,-86]],[[-26,-74],[-20,-80],[-14,-76]],[[-6,-82],[0,-87],[6,-82]],[[14,-78],[20,-81],[26,-74]]]}},
 /* thumb and index finger about to pinch: the hand from the close-up, made smaller */
 pinch(m){const p=pinchParts(.8),u=l=>l.map(([x,y])=>[(x+177)*.6,(y-132)*.6]),shp=f=>dSmooth(u([...f.L,...f.T,...f.Q,...(f.top?[f.top]:[])]).map(q=>m(...q)),true),n=p.T.L.length,nf=p.F[0].L.length;
  return{parts:[shapeD(m,u(p.palm)),shp(p.I),...p.F.map(shp),shp(p.T)],lines:[...p.F.map(f=>u([...f.L.slice(3),...f.T,...f.Q.slice(0,nf-3)])),u(p.T.L.slice(Math.round(n*.2),Math.round(n*.56)))]}}};
/* arm + hand together. at the wrist the hand turns by "turn" from the direction of the forearm */
function limbHand(b,A,E,H,w1,w2,pose,o={}){const q=armPts(A,E,H),e=q[q.length-1],k=(o.k||w2/62),rot=Math.atan2(e[3],e[2])+Math.PI/2+(o.turn||0),m=xf(H[0],H[1],rot,k,o.flip||1),h=HAND[pose](m,o.spread);
 uni(b,[armD(q,w1,w2),h.parts.join('')],o.fill||SKIN_A,o.sw||2.4,o.hz?{hz:1}:{});crease(b,m,h.lines,o.ln||1.8,o.hz?{hz:1}:{});return{q,m}}

/* Nanay holding Andi's hand. (x,y) is Nanay's wrist, rot the direction of her forearm. */
function claspHands(b,A,E,x,y,sleeve,k=1){const q=armPts(A,E,[x,y]),e=q[q.length-1],rot=Math.atan2(e[3],e[2]),m=xf(x,y,rot*.55+.12,k);
 /* Andi's arm comes up from below; the palm rests inside Nanay's */
 const w=m(104,34),K=m(74,10),r2=Math.atan2(K[1]-w[1],K[0]-w[0])+Math.PI/2;
 const aq=armPts(sleeve,[(sleeve[0]+w[0])/2+14,(sleeve[1]+w[1])/2-6],w);
 uni(b,[shapeD(m,[[58,-30],[104,-26],[126,6],[118,42],[84,56],[52,40]]),armD(aq,80,56)],SKIN_A);
 /* Nanay: back of the hand, then four fingers folded over Andi's */
 const fg=[[-31,58],[-10,68],[12,66],[32,54]];
 uni(b,[armD(q,80,68),shapeD(m,[[-16,-32],[16,-46],[62,-44],[84,-22],[84,24],[58,46],[12,42],[-16,34]]),...fg.map(([fy,l])=>capD(m,58,fy,25,58+l*.8,fy+9,22))],SKIN_N);
 crease(b,m,[-20,1,22].map(fy=>[[76,fy],[98,fy+3],[112,fy+7]]),2);
 /* Andi's thumb holds on from the near side */
 uni(b,[capD(m,92,58,24,42,34,20)],SKIN_A,2.2);
 b.add(dBlob(...m(97,-5),5,8,.05,8),MUST,{sw:1.4});return q}
