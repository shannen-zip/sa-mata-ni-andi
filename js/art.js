/* ---------- characters and hands (screen-space riso art) ---------- */
/* the woven bag, hanging from Nanay's forearm: the handles meet at 0,0 */
function bagArt(seed){R=rng(seed);const b=new Bd(),X=-190,Y=-450;
 b.add(dSmooth([[70+X,615+Y],[95+X,500+Y],[178+X,440+Y]],false),'none',{sw:6,stroke:BROWN});b.add(dSmooth([[262+X,605+Y],[250+X,500+Y],[202+X,440+Y]],false),'none',{sw:6,stroke:BROWN});
 b.add(dBlob(120+X,600+Y,60,20,.15,8,-.2),INDIGO_L,{sw:2});b.add(dBlob(205+X,596+Y,44,26,.12,8),PAPER,{sw:2});b.add(dBlob(165+X,590+Y,26,24,.15,7),SAGE,{sw:2});
 b.add(dPoly([[22+X,605+Y],[312+X,592+Y],[332+X,965+Y],[6+X,980+Y]],2.4),MUST_L,{sw:2.6});
 b.add(dPoly([[16+X,700+Y],[318+X,690+Y],[319+X,716+Y],[15+X,727+Y]],1.4),TERRA,{sw:2});b.add(dPoly([[15+X,736+Y],[320+X,726+Y],[320+X,740+Y],[14+X,750+Y]],1.2),SAGE,{sw:1.6});
 for(let y=622;y<960;y+=26)for(let x=34;x<310;x+=24){if(y>690&&y<752)continue;const j=(R()-.5)*3,p=x+X+j,q=y+Y;b.add(dLine([[p-5,q-5],[p+5,q+5]],.3)+dLine([[p+5,q-5],[p-5,q+5]],.3),'none',{sw:1.2,so:.55})}return b}
/* one of Andi's hands, held over an ear at the edge of the picture */
function earArt(seed,right){const b=new Bd(),X=v=>right?1600-v:v,q=limbHand(b,[X(40),1050],[X(160),850],[X(136),610],104,78,'open',{spread:.035,k:1.28,flip:right?-1:1,turn:right?-.04:.04}).q;b.add(cuffD(q,106,120,90),MUST,{sw:2.6});return b}
/* the same on a phone: pressed to the side of the head, large and close, half past the edge of the narrow picture */
function earArtN(right){const b=new Bd(),X=v=>right?1600-v:v,q=limbHand(b,[X(216),1180],[X(204),940],[X(66),700],134,116,'open',{spread:.02,k:2.05,flip:right?-1:1,turn:right?-.45:.45}).q;b.add(cuffD(q,138,120,90),MUST,{sw:2.6});return b}
/* w = distance between the two outer edges, top = how high the band goes */
const PHN=800;
function phonesArt(w=1600,top=-40){R=rng(77);const b=new Bd(),s=130*w/1600;b.add(dSmooth([[70,520],[70+s,top+130],[w/2,top],[w-70-s,top+130],[w-70,520],[w-110,530],[w-110-s,top+180],[w/2,top+60],[110+s,top+180],[110,530]],true),INDIGO,{sw:2.6});
 for(const[x,y,rot]of[[95,560,.1],[w-95,555,-.08]]){b.add(dBlob(x,y,92,150,.06,10,rot),INDIGO,{sw:2.6});b.add(dBlob(x+(x<w/2?28:-28),y,52,110,.08,9,rot),PAPER,{sw:2})}return b}
function titaFaceArt(seed){R=rng(seed);const b=new Bd(),r=300;
 const sh=dSmooth([[-r*1.36,r*1.24],[-r*.5,r*.98],[r*.5,r*.98],[r*1.36,r*1.24],[r*1.5,r*1.9],[r*1.36,r*2.7],[r*1.42,r*3.8],[-r*1.42,r*3.8],[-r*1.36,r*2.7],[-r*1.5,r*1.9]],true);b.add(sh,PINK,{sw:2.6});b.add(sh,'url(#polka)',{sw:0,off:false});
 b.add(dLimb(0,r*.7,r*.6,r*.02,r*1.12,r*.68),SKIN_A,{sw:2.4});
 /* the hair is one solid shape behind the head, with curls around its edge, so no skin can show through */
 const hair=(d,sw)=>{b.add(d,INK,{sw});b.o[b.o.length-1].key=''};
 hair(dSmooth([[-r*1.02,r*.42],[-r*1.2,r*.05],[-r*1.14,-r*.5],[-r*.72,-r*.98],[0,-r*1.16],[r*.72,-r*.98],[r*1.14,-r*.5],[r*1.2,r*.05],[r*1.02,r*.42]],true),2.4);
 for(let i=0;i<15;i++){const a=Math.PI*(.86+i*.0914);hair(dBlob(Math.cos(a)*r*1.06,Math.sin(a)*r*1.0-r*.06,r*.25,r*.24,.06,10,i),2.4)}
 b.add(dBlob(0,0,r*.86,r*1.0,.05,12,.1),SKIN_A,{sw:2.6});
 /* hairline: a solid band over the top of the head, then the curls that fall on the forehead */
 hair(dSmooth([[-r*.95,-r*.2],[-r*1.0,-r*.7],[-r*.6,-r*1.12],[0,-r*1.2],[r*.6,-r*1.12],[r*1.0,-r*.7],[r*.95,-r*.2],[r*.78,-r*.46],[r*.5,-r*.7],[0,-r*.8],[-r*.5,-r*.7],[-r*.78,-r*.46]],true),0);
 for(let i=0;i<7;i++){const t=i/6*2-1;hair(dBlob(t*r*.74,-r*(.8-.34*t*t),r*.17,r*.155,.08,9,i*1.7),0)}
 b.add(dBlob(-r*.35,-r*.02,r*.25,r*.22,.06,10),'none',{sw:4.5});b.add(dBlob(r*.37,-r*.05,r*.23,r*.24,.07,10),'none',{sw:4.5});b.add(dSmooth([[-r*.11,-r*.06],[0,-r*.1],[r*.14,-r*.07]],false),'none',{sw:4});
 b.add(dBlob(-r*.33,r*.01,r*.045,r*.052,.1,6),INK,{sw:0,off:false});b.add(dBlob(r*.36,-r*.04,r*.042,r*.054,.1,6),INK,{sw:0,off:false});
 b.add(dSmooth([[-r*.55,-r*.3],[-r*.38,-r*.42],[-r*.18,-r*.33]],false),'none',{sw:5});b.add(dSmooth([[r*.18,-r*.36],[r*.36,-r*.47],[r*.56,-r*.36]],false),'none',{sw:5});
 b.add(dSmooth([[-r*.3,r*.42],[0,r*.5],[r*.33,r*.4],[r*.06,r*.72]],true),TERRA,{sw:3});b.add(dLine([[-r*.2,r*.47],[r*.24,r*.45]],.4),'none',{sw:2.5,stroke:PAPER});
 b.add(dBlob(-r*.56,r*.34,r*.15,r*.1,.15,7),PINK,{sw:0,off:false,fo:.8});b.add(dBlob(r*.58,r*.3,r*.14,r*.1,.15,7),PINK,{sw:0,off:false,fo:.8});
 b.add(dBlob(-r*.9,r*.42,r*.06,r*.06,.1,7),PAPER,{sw:2});b.add(dBlob(r*.93,r*.38,r*.075,r*.07,.1,7),PAPER,{sw:2});return b}
function waveArt(){const b=new Bd(),q=limbHand(b,[10,430],[14,250],[0,66],84,62,'open',{spread:.16,k:1,flip:1}).q;b.add(cuffD(q,86,60,100),MUST,{sw:2.6});return b}
function leavesArt(seed){R=rng(seed);const b=new Bd();b.add('M-300 -460H1900V10H-300Z',SAGE_D,{sw:0});for(let i=0;i<30;i++){const x=-150+i*65+(R()-.5)*40,y=-40+R()*150+(i%3)*30;b.add(dBlob(x,y,90+R()*50,70+R()*35,.12,9,R()*3),i%3?SAGE_D:SAGE,{sw:2.2})}
 for(let i=0;i<34;i++)b.add(dBlob(-100+R()*1800,R()*200,10,8,.2,6),i%3?PINK:MUST,{sw:1.2});for(let i=0;i<7;i++)b.add(dBlob(200+i*190+(R()-.5)*60,700+R()*150,70,22,.2,8),MUST_L,{sw:0,off:false,fo:.5});return b}
function openingBd(){return opsBd(KIT.gateBg())}
function jeepFrontBd(){R=rng(909);const b=new Bd();
 b.add(dPoly([[4,22],[191,22],[191,250],[4,250]],1),TERRA,{sw:2});
 b.add(dPoly([[0,2],[195,0],[196,24],[-1,25]],1),INDIGO,{sw:2});for(let i=0;i<9;i++)b.add(dBlob(12+i*21.5,6,3.4,3,.15,6),i%2?MUST:PAPER,{sw:1.2});
 b.add(dPoly([[32,28],[163,27],[162,49],[33,50]],.8),PAPER,{sw:2});
 b.add(dPoly([[13,53],[95,52],[95,108],[14,109]],.8),GLASS,{sw:2});b.add(dPoly([[100,52],[182,53],[181,108],[100,108]],.8),GLASS,{sw:2});
 b.add(dLine([[26,104],[54,58]],.4)+dLine([[40,104],[64,64]],.4),'none',{sw:1.6,stroke:PAPER});
 b.add(dBlob(141,100,25,10,.1,8),SAGE,{sw:1.6});b.add(dBlob(140,80,11,12.5,.1,8),SKIN_N,{sw:1.6});b.add(dSmooth([[128,77],[131,66],[146,64],[153,73]],false)+'Z',TERRA,{sw:1.6});
 b.add(dBlob(135.5,81,1.4,1.6,.1,5),INK,{sw:0,off:false});b.add(dBlob(144,80,1.3,1.5,.1,5),INK,{sw:0,off:false});
 b.add(dLine([[133,76.5],[138,75.5]],.1),'none',{sw:1.4});b.add(dSmooth([[136,86],[140,88.5],[144,86.5]],false),'none',{sw:1.4});
 b.add(dLine([[60,53],[60,70]],.2),'none',{sw:1.4});for(let i=0;i<4;i++)b.add(dBlob(60+(i%2),72+i*3.4,1.6,1.6,.1,5),MUST,{sw:.8});b.add(dBlob(60,87,3.2,3.6,.1,6),TERRA,{sw:1});
 b.add(dPoly([[95,52],[100,52],[100,108],[95,108]],.3),PAPER,{sw:1.4});
 b.add(dPoly([[4,110],[191,110],[191,118],[4,118]],.6),MUST,{sw:1.6});b.add(dPoly([[4,118],[191,118],[191,123],[4,123]],.6),SAGE,{sw:1.4});
 const hood=dPoly([[30,123],[165,123],[172,171],[23,171]],.8);b.add(hood,PAPER,{sw:2});b.add(hood,'url(#hatchInk)',{sw:0,off:false});b.add(dLine([[97,125],[97,169]],.4),'none',{sw:1.4});
 for(const[x,c]of[[50,INDIGO],[146,TERRA]]){b.add(dLine([[x,123],[x+1,97]],.3),'none',{sw:2});b.add(dBlob(x+1,95,4,4.4,.12,6),MUST,{sw:1.4});b.add(dPoly([[x+2,99],[x+18,104],[x+2,109]],.4),c,{sw:1.2})}
 b.add(dPoly([[82,123],[97,111],[113,123]],.4),PAPER,{sw:1.6});
 b.add(dPoly([[4,123],[30,123],[23,190],[4,190]],.8),TERRA,{sw:2});b.add(dPoly([[165,123],[191,123],[191,190],[172,190]],.8),TERRA,{sw:2});
 for(let i=0;i<3;i++){b.add(dPoly([[6,136+i*16],[24,130+i*16],[24,135+i*16],[6,141+i*16]],.3),MUST,{sw:1});b.add(dPoly([[189,131+i*17],[172,139+i*17],[172,144+i*17],[189,136+i*17]],.3),MUST,{sw:1})}
 b.add(dPoly([[56,173],[139,172],[140,221],[55,221]],.8),PAPER,{sw:2});for(let i=0;i<8;i++)b.add(dLine([[63+i*10.4,177],[63+i*10.4,216]],.3),'none',{sw:1.6});
 b.add(dBlob(30,197,18.5,17,.06,9),PAPER,{sw:2});b.add(dBlob(31,196,10,9.5,.1,7),MUST_L,{sw:1.2});b.add(dBlob(165,195,16.5,17.5,.06,9),PAPER,{sw:2});b.add(dBlob(164,196,9,10,.1,7),MUST_L,{sw:1.2});
 const bump=dPoly([[0,226],[195,227],[195,243],[0,242]],.8);b.add(bump,PAPER,{sw:2});b.add(bump,'url(#hatchInk)',{sw:0,off:false});b.add(dPoly([[80,229],[115,229],[115,240],[80,240]],.3),PAPER,{sw:1.2});
 b.add(dPoly([[12,243],[48,243],[47,270],[13,269]],.8),INK,{sw:1.6});b.add(dPoly([[147,243],[183,243],[184,269],[148,270]],.8),INK,{sw:1.6});
 b.text('CUBAO',97.5,39,16,TERRA);b.text('NYX 214',97.5,235.5,6.6,INK,0,'Andika');return b}

