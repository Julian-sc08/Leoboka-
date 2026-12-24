/* Möbel in Schrägansicht wie in einem Puppenhaus: Oberseite und eine Seitenwand sind zu sehen.
   s=1: Seitenwand rechts (Möbel steht links der Raummitte), s=-1: links.
   Das Spiel nimmt automatisch die Ansicht, die zur Stelle im Raum passt. */
const A3=.36,B3=.72;
const dv3=(s,d)=>[s*A3*d,-B3*d];
const Q=(ps,c,a='')=>P('M'+ps.map(p=>f1(p[0])+' '+f1(p[1])).join('L')+'Z',c,a);
/* Punkt auf einer Oberseite: u von links (0) nach rechts (1), t von vorn (0) nach hinten (1) */
const onTop=(s,x1,x2,y,d,u,t)=>{const[dx,dy]=dv3(s,d);return[f1(x1+(x2-x1)*u+dx*t),f1(y+dy*t)]};
const topQ=(s,x1,x2,y,d,u1,u2,t1,t2,c,a)=>Q([onTop(s,x1,x2,y,d,u1,t1),onTop(s,x1,x2,y,d,u2,t1),onTop(s,x1,x2,y,d,u2,t2),onTop(s,x1,x2,y,d,u1,t2)],c,a);
/* Quader: Vorderseite x1..x2 / y1..y2, Tiefe d */
function cube(s,x1,y1,x2,y2,d,c,o={}){
 const[dx,dy]=dv3(s,d),xs=s>0?x2:x1;
 return(o.noSide?'':Q([[xs,y1],[xs+dx,y1+dy],[xs+dx,y2+dy],[xs,y2]],o.side||dk(c,.2)))
  +(o.noTop?'':Q([[x1,y1],[x2,y1],[x2+dx,y1+dy],[x1+dx,y1+dy]],o.top||lt(c,.16)))
  +(o.noFront?'':R(x1,y1,x2-x1,y2-y1,c,o.rx??3));
}
/* Schatten auf dem Boden unter dem ganzen Möbel */
const sh3=(s,x1,x2,d,op=.14)=>{const[dx,dy]=dv3(s,d);return Q([[x1-6,3],[x2+6,3],[x2+dx+6,dy],[x1+dx-6,dy]],'#3b2622',`${N} opacity="${op}"`)};
const grain3=(s,x1,x2,y,d,c)=>[.3,.64].map(t=>{const a=onTop(s,x1,x2,y,d,.06,t),b=onTop(s,x1,x2,y,d,.94,t),w=b[0]-a[0];return CL(`M${a[0]} ${a[1]}q${f1(w*.28)} ${t>.5?3:-3} ${f1(w*.55)} 0t${f1(w*.45)} 0`,c,2)}).join('');
const shine=(x,y,w)=>R(x,y,w,5,'#fff',3,`${N} opacity=".24"`);
/* Wellenkante nach links (für Decken) */
const waveL=W=>{const k=Math.max(2,Math.round(W/40)),w=W/k;let p='';for(let i=0;i<k;i++)p+=`q${f1(-w/2)} ${i%2?-7:7} ${f1(-w)} 0`;return p};
/* niedrige Bücher, die in ein Regalfach passen */
const bks=(x,y,n,k=0)=>{let r='',cx=x;for(let i=0;i<n;i++){const h=36+((i*37+k*11)%17),w=16+((i*13+k)%8);r+=R(cx,y-h,w,h,BC[(i+k)%BC.length],3)+R(cx+3,y-h+8,w-6,4,'#fff',1,`${N} opacity=".5"`);cx+=w+2}return r};
/* sf: Fläche oben drauf [x1,x2,y,Tiefe]; inR: Bereich zum Hineinsetzen [x1,x2,y1,y2] */
function up3(id,fn,w,h,sf,inR){
 const a=fn(1),b=fn(-1),full=v=>typeof v==='string'?v:v.b+v.f;
 upItem(id,full(a),w,h);const it=ITEM[id];if(!it)return;
 it.svgL=full(b);it.noSh=true;if(sf)it.sf=sf;if(inR)it.inR=inR;
 if(typeof a!=='string'){it.svgB=a.b;it.svgF=a.f;it.svgBL=b.b;it.svgFL=b.f}
}

up3('tisch',s=>{const d=60,[dx,dy]=dv3(s,d),xs=s>0?106:-106;
 return sh3(s,-122,122,d)
 +[-108,92].map(x=>R(x+dx,-116+dy,16,116,dk(woodD,.18),4)).join('')
 +Q([[xs,-116],[xs+dx,-116+dy],[xs+dx,-98+dy],[xs,-98]],dk(wood,.3))
 +R(-106,-116,212,18,dk(wood,.14),2)
 +[-108,92].map(x=>R(x,-116,16,116,woodD,4)+R(x-3,-10,22,10,dk(woodD,.2),3)).join('')
 +cube(s,-122,-142,122,-114,d,wood,{top:woodL})+shine(-116,-138,232)+grain3(s,-122,122,-142,d,dk(woodL,.12));
},290,200,[-122,122,-142,60]);

up3('couchtisch',s=>{const d=56,[dx,dy]=dv3(s,d),T=(u,t)=>onTop(s,-108,108,-86,d,u,t);
 const[bx,by]=T(.2,.5),[mx,my]=T(.6,.42),[px,py]=T(.86,.62),[zx,zy]=onTop(s,-98,98,-30,52,.6,.5);
 return sh3(s,-108,108,d)
 +[-94,80].map(x=>R(x+dx,-64+dy,14,64,dk(woodD,.18),4)).join('')
 +cube(s,-98,-30,98,-20,52,woodD,{top:wood})+R(zx-36,zy-8,66,8,'#4fa3e0',2)+R(zx-30,zy-14,58,7,'#f2d15c',2)
 +[-94,80].map(x=>R(x,-64,14,64,woodD,4)).join('')
 +cube(s,-108,-86,108,-62,d,wood,{top:woodL})+shine(-102,-82,204)+grain3(s,-108,108,-86,d,dk(woodL,.12))
 +dPlantS(px,py,'#fff',.3)
 +R(bx-38,by-14,72,14,'#4fa3e0',3)+R(bx-34,by-26,64,12,'#e05a47',3)+R(bx-30,by-36,56,10,'#f2d15c',3)
 +dMug(mx,my,'#ff8fa3');
},270,175,[-108,108,-86,56]);

up3('schreibtisch',s=>{const d=60,[dx,dy]=dv3(s,d),T=(u,t)=>onTop(s,-126,126,-152,d,u,t);
 const[lx,ly]=T(.13,.66),[bx,by]=T(.3,.62),[jx,jy]=T(.86,.58);
 const pa=[T(.46,.16),T(.7,.16),T(.7,.6),T(.46,.6)];
 return sh3(s,-126,126,d)
 +R(-118+dx,-132+dy,16,132,dk(woodD,.18),4)
 +cube(s,32,-132,118,-2,54,woodL,{noTop:true})+[-122,-86,-50].map(y=>R(42,y,66,30,wood,4)+C(75,y+15,4,woodD)).join('')
 +R(-118,-132,16,132,woodD,4)
 +cube(s,-126,-152,126,-130,d,wood,{top:woodL})+shine(-120,-148,240)
 +E(lx,ly,20,6,'#3c7d4f')+CL(`M${lx} ${ly}L${f1(lx-8)} ${f1(ly-54)}L${f1(lx+20)} ${f1(ly-80)}`,'#3c7d4f',6)+P(`M${f1(lx+8)} ${f1(ly-92)}L${f1(lx+50)} ${f1(ly-78)}L${f1(lx+40)} ${f1(ly-58)}L${f1(lx+2)} ${f1(ly-72)}Z`,'#6fbf86')
 +bks(bx-24,by,3,2)
 +Q(pa,'#fff')+CL(`M${pa[0][0]+8} ${f1(pa[0][1]-9)}h34M${pa[0][0]+12} ${f1(pa[0][1]-17)}h28`,'#9aa3ad',2)
 +R(jx-14,jy-34,28,34,'#e8743b',6)+CL(`M${jx-6} ${jy-34}l-6 -22M${jx+2} ${jy-34}l4 -26M${jx+8} ${jy-34}l10 -18`,'#4fa3e0',4);
},300,270,[-126,126,-152,60]);

up3('nachttisch',s=>{const d=46,[x,y]=onTop(s,-44,44,-92,d,.5,.5);
 return sh3(s,-44,44,d)+R(-40,-10,10,10,woodD)+R(30,-10,10,10,woodD)
 +cube(s,-44,-92,44,-8,d,wood,{top:woodL})+R(-34,-82,68,30,woodL,5)+C(0,-67,5,woodD)
 +R(-34,-46,68,30,dk(wood,.4),3)+R(-26,-26,40,8,'#4fa3e0',2,N)+R(-22,-32,32,6,'#f2d15c',2,N)
 +E(x,y,16,5,'#9aa3ad')+R(x-5,y-40,10,40,'#9aa3ad',3)+P(`M${x-30} ${y-36}L${x+30} ${y-36}L${x+20} ${y-70}L${x-20} ${y-70}Z`,'#f49ac1')+E(x,y-36,22,6,'#fff3b0',`${N} opacity=".6"`);
},140,190,[-44,44,-92,46]);

up3('kommode',s=>{const d=52,T=(u,t)=>onTop(s,-104,104,-156,d,u,t),[a,b]=T(.5,.5),[px,py]=T(.18,.55),[fx,fy]=T(.5,.74),[cx,cy]=T(.82,.4);
 return sh3(s,-100,100,d)+R(-92,-12,16,12,woodD)+R(76,-12,16,12,woodD)
 +cube(s,-98,-146,98,-12,d-4,wood,{noTop:true})
 +[-136,-96,-56].map(y=>R(-86,y,172,34,woodL,6)+R(-82,y+4,164,6,'#fff',2,`${N} opacity=".25"`)+E(-40,y+17,11,6,'#f2b33d')+E(40,y+17,11,6,'#f2b33d')).join('')
 +cube(s,-104,-156,104,-144,d,woodD,{top:wood})
 +E(a,b,64,11,'#fff8ec',`opacity=".9"`)
 +dFrameS(fx,fy,'#c46a9b','#fde3ec')+dPlantS(px,py,'#5ec7c2',.36)+dCandle(cx,cy,'#ff8fa3');
},240,250,[-104,104,-156,52]);

up3('schrank',s=>{const d=58,[hx,hy]=onTop(s,-108,108,-322,d+4,.3,.5);
 return sh3(s,-100,100,d)+R(-90,-14,18,14,woodD)+R(72,-14,18,14,woodD)
 +cube(s,-98,-304,98,-12,d,wood,{noTop:true})
 +[-1,1].map(k=>{const x=k<0?-88:4;return R(x,-292,84,270,woodL,6)+R(x+12,-280,60,110,dk(woodL,.08),6)+R(x+12,-158,60,120,dk(woodL,.08),6)+R(x+16,-276,52,6,'#fff',2,`${N} opacity=".3"`)}).join('')
 +R(-14,-180,8,34,'#f2b33d',4)+R(6,-180,8,34,'#f2b33d',4)+R(-100,-22,200,8,woodD,3)
 +cube(s,-108,-322,108,-302,d+4,woodD,{top:wood})
 +R(hx-32,hy-36,64,36,'#f49ac1',4)+E(hx,hy-36,32,9,'#f7b6d2')+CL(`M${hx-32} ${hy-16}h64`,'#e05a47',3);
},260,390,[-108,108,-322,62]);

up3('kuehlschrank',s=>{const d=54,[bx,by]=onTop(s,-74,74,-290,d,.5,.5);
 return sh3(s,-74,74,d)+R(-62,-8,18,8,'#9aa3ad',2)+R(44,-8,18,8,'#9aa3ad',2)
 +cube(s,-74,-290,74,-6,d,'#9fd9d1',{top:'#c6ece5',side:'#7fbcb3',rx:6})
 +R(-66,-282,132,90,'#b8e6df',12,N)+CL('M-74 -184H74','#3b2622',4)
 +R(52,-264,10,60,'#e6e9ec',5)+R(52,-168,10,100,'#e6e9ec',5)
 +C(-40,-240,12,'#e05a47')+P(STAR(-6,-236,12),'#f2d15c')+R(-50,-150,64,78,'#fff',3)+P('M-46 -86l14 -24l10 12l14 -30l16 42Z','#8cc96b',N)+C(-28,-132,8,'#f2b33d',N)+R(-26,-156,12,10,'#e05a47',2)
 +dBowl(bx,by,'#4fa3e0');
},190,350,[-74,74,-290,54]);

/* Bett: Die Decke liegt in einer eigenen Ebene, damit Figuren darunter schlüpfen können */
up3('bett',s=>{const d=90,M=(u,t)=>onTop(s,-128,126,-126,d,u,t),[px,py]=M(.13,.5);
 const b=sh3(s,-156,156,d)
  +cube(s,-158,-222,-128,-2,d,woodD,{top:lt(woodD,.2),side:dk(woodD,.12)})
  +cube(s,-128,-88,126,-22,d,wood,{noTop:true})+R(-114,-78,106,40,woodL,6)+R(2,-78,106,40,woodL,6)+R(-72,-62,24,8,'#f2b33d',4)+R(44,-62,24,8,'#f2b33d',4)
  +R(-128,-24,14,22,dk(woodD,.2))+R(108,-24,14,22,dk(woodD,.2))
  +cube(s,-128,-128,126,-86,d,'#fff8ec',{top:'#fffdf8',side:'#eadfcd',rx:8})+CL('M-120 -104H118','#e8dccb',2)
  +R(px-48,py-34,96,46,'#fff',20)+R(px-40,py-28,80,30,'#f3ede4',14,N)+R(px-38,py-8,84,40,'#ff8fa3',18)+P(HEART(px+4,py+12,9),'#fff',N);
 const c1=M(.36,0),c2=M(1,0),c3=M(1,1),c4=M(.36,1),xa=c1[0],tq=[c1,[c2[0]+4,c2[1]],[c3[0]+4,c3[1]],c4];
 const drape=`M${f1(xa-26)} -130H130V-60${waveL(156-xa)}Z`;
 const f=Q(tq,'#7fb8e6')+Q(tq,'url(#pat-sterne)',N)
  +Q([[xa-26,c1[1]],c1,c4,[c4[0]-26,c4[1]]],'#fff')
  +P(drape,'#7fb8e6')+P(drape,'url(#pat-sterne)',N)+P(`M${f1(xa-26)} -130H${xa}V-62q-13 7 -26 2Z`,'#fff')
  +CL(`M${f1(xa+56)} -126Q${f1(xa+66)} -96 ${f1(xa+56)} -64M${f1(xa+116)} -126Q${f1(xa+126)} -96 ${f1(xa+116)} -64`,'#5a9ad0',2.5)
  +cube(s,124,-142,154,-2,d,woodD,{top:lt(woodD,.2),side:dk(woodD,.12)});
 return{b,f};
},340,300,[-128,126,-126,90],[-34,124,-150,-40]);

up3('regal',s=>{const d=40,[dx,dy]=dv3(s,d),a=-72,b=72;
 const cell=(t,u,k)=>{const xi=s>0?a:b,x0=s>0?a+dx*.45+4:a+4,yb=f1(u+dy*.45);
  let r=R(a,t,b-a,u-t,dk(wood,.45),3)
   +Q(s>0?[[a,u],[b,u],[b,u+dy],[a+dx,u+dy]]:[[a,u],[b,u],[b+dx,u+dy],[a,u+dy]],dk(wood,.1))
   +Q([[xi,t],[xi+dx,t],[xi+dx,u+dy],[xi,u]],dk(wood,.28));
  if(k===0)r+=bks(x0,yb,5,0);
  if(k===1)r+=bks(x0,yb,3,3)+dPlantS(b-36+(s<0?dx*.45:0),yb,'#e05a47',.32);
  if(k===2)r+=R(x0,yb-36,62,36,'#e8c48a',6)+CL(`M${x0+8} ${yb-24}h46M${x0+8} ${yb-12}h46`,'#c99a6a',3)+bks(x0+68,yb,2,5);
  return r};
 return sh3(s,-86,86,d)
  +cube(s,-86,-268,86,-2,d,wood,{noTop:true})
  +cell(-254,-184,0)+cell(-172,-102,1)+cell(-90,-20,2)
  +cube(s,-92,-280,92,-266,d+4,woodD,{top:wood})
  +R(-90,-12,180,12,woodD,3);
},220,330,[-92,92,-280,44]);

up3('herd',s=>{const d=60,T=(u,t)=>onTop(s,-78,78,-150,d,u,t),[px,py]=T(.28,.72);
 return sh3(s,-78,78,d)
  +cube(s,-78,-150,78,0,d,'#f4f4f4',{top:'#e3e8ec',side:'#cdd4da'})
  +topQ(s,-78,78,-150,d,.05,.95,.08,.92,'#2a2a33')
  +[[.28,.3,0],[.72,.3,1],[.28,.72,0],[.72,.72,0]].map(([u,t,on])=>{const[x,y]=T(u,t);return E(x,y,24,8,'#4a4a58')+E(x,y,14,4.5,on?'#e05a47':'#3b3b48',N)}).join('')
  +R(px-28,py-36,56,36,'#9aa3ad',6)+E(px,py-36,28,8,'#b8c0c8')+R(px-40,py-30,12,6,'#6c757d',3)+R(px+28,py-30,12,6,'#6c757d',3)
  +R(-78,-150,156,26,'#e6e9ec',3)+C(-52,-137,7,'#6c757d')+C(-28,-137,7,'#6c757d')+C(28,-137,7,'#6c757d')+C(52,-137,7,'#e05a47')
  +R(-40,-118,80,6,'#9aa3ad',3)+R(-58,-106,116,72,'#2a2a33',8)+R(-46,-94,92,48,'#4a4a58',4,N)+P('M-40 -90l24 0l-30 40l-14 0Z','#fff',`${N} opacity=".18"`)
  +R(-70,-24,140,14,'#cfd6dd',3);
},200,240,[-78,78,-150,60]);

up3('spuele',s=>{const d=60,T=(u,t)=>onTop(s,-96,96,-124,d,u,t),[fx,fy]=T(.5,.88),[bx,by]=T(.88,.5),[hx,hy]=T(.1,.55);
 const p3=T(.72,.78),p4=T(.28,.78);
 return sh3(s,-94,94,d)
  +cube(s,-88,-110,88,-2,d-4,woodL,{noTop:true})+R(-80,-98,74,84,wood,6)+R(6,-98,74,84,wood,6)+C(-14,-56,4,woodD)+C(14,-56,4,woodD)
  +cube(s,-96,-124,96,-108,d,'#9aa3ad',{top:'#c5ccd3'})
  +topQ(s,-96,96,-124,d,.24,.76,.16,.8,'#6f7a84')+Q([T(.27,.16),T(.73,.16),[p3[0],p3[1]+10],[p4[0],p4[1]+10]],'#a8bac4',N)+C(...T(.5,.36),4,'#6f7a84',N)
  +R(fx-7,fy-44,14,44,'#cfd6dd',5)+P(`M${fx-7} ${fy-38}q0 -18 18 -18h14v12h-12q-6 0 -6 6Z`,'#cfd6dd')+C(fx-18,fy-20,6,'#e05a47')+C(fx+18,fy-20,6,'#4fa3e0')
  +R(bx-10,by-36,20,36,'#8cc96b',6)+R(bx-5,by-44,10,8,'#fff',2)
  +dPlantS(hx,hy,'#fff',.26);
},230,210,[-96,96,-124,60]);

up3('waschmaschine',s=>{const d=58,T=(u,t)=>onTop(s,-78,78,-172,d,u,t),[tx,ty]=T(.32,.5),[bx,by]=T(.78,.55);
 return sh3(s,-78,78,d)
  +cube(s,-78,-172,78,-4,d,'#f4f4f4',{top:'#e3e8ec',side:'#cdd4da'})
  +R(-78,-172,156,30,'#e8eef2',3)+C(-52,-157,7,'#e05a47')+C(-28,-157,6,'#9aa3ad')+R(10,-162,50,12,'#4a4a58',4)+R(14,-159,20,6,'#9fe6c0',2,N)
  +C(0,-78,54,'#cfd6dd')+C(0,-78,42,'#7fc3e0')+P('M-36 -70q14 18 36 6t34 -2q-8 30 -34 30t-36 -34Z','#f49ac1',N)+P('M-30 -62Q0 -42 30 -68Q20 -32 -14 -38Z','#fff',HL)+C(0,-78,42,'none')
  +R(-70,-16,140,8,'#cfd6dd',3)
  +R(tx-34,ty-12,68,12,'#f49ac1',4)+R(tx-30,ty-24,60,12,'#7fc3e0',4)+R(tx-26,ty-34,52,10,'#f2d15c',4)
  +R(bx-12,by-38,24,38,'#4fa3e0',6)+R(bx-6,by-46,12,8,'#fff',2);
},200,250,[-78,78,-172,58]);

up3('mikrowelle',s=>sh3(s,-72,72,46)+cube(s,-72,-98,72,-6,46,'#f4f4f4',{top:'#e3e8ec',side:'#cdd4da'})
 +R(-60,-86,88,68,'#2a2a33',6)+R(-52,-78,72,52,'#4a4a58',4,N)+E(-16,-34,28,6,'#6c757d',N)+P('M-46 -74l20 0l-24 40l-10 0Z','#fff',`${N} opacity=".15"`)
 +R(38,-86,24,68,'#dfe3e8',4)+R(41,-82,18,8,'#9fe6c0',2,N)+C(50,-60,5,'#6c757d')+C(50,-42,5,'#6c757d'),180,140,[-72,72,-98,46]);

up3('schulbank',s=>{const d=52,[dx,dy]=dv3(s,d),T=(u,t)=>onTop(s,-104,104,-132,d,u,t),[ex,ey]=T(.84,.62);
 return sh3(s,-100,100,d)
  +[-84,76].map(x=>R(x+dx,-90+dy,8,90,'#6c757d',3)).join('')
  +cube(s,-94,-114,94,-86,d-6,'#9aa3ad',{noTop:true})
  +[-84,76].map(x=>R(x,-90,8,90,'#7a8590',3)+R(x-6,-6,20,6,'#4a4a58',3)).join('')
  +cube(s,-104,-132,104,-114,d,woodL,{top:lt(woodL,.18)})
  +Q([T(.16,.18),T(.46,.18),T(.46,.82),T(.16,.82)],'#4fa3e0')+Q([T(.19,.26),T(.43,.26),T(.43,.74),T(.19,.74)],'#fff',N)
  +CL(`M${T(.23,.4).join(' ')}L${T(.39,.4).join(' ')}M${T(.23,.56).join(' ')}L${T(.36,.56).join(' ')}`,'#9aa3ad',2)
  +CL(`M${T(.56,.3).join(' ')}L${T(.76,.7).join(' ')}`,'#f2d15c',7)+R(ex-9,ey-7,18,10,'#f49ac1',3);
},250,190,[-104,104,-132,52]);

up3('werkbank',s=>{const d=60,[dx,dy]=dv3(s,d),T=(u,t)=>onTop(s,-124,124,-124,d,u,t),[tx,ty]=onTop(s,-104,104,-44,54,.3,.5);
 const h1=T(.12,.3),h2=T(.3,.62);
 return sh3(s,-124,124,d)
  +[-112,94].map(x=>R(x+dx,-102+dy,18,102,dk(woodD,.18),3)).join('')
  +cube(s,-104,-44,104,-32,54,woodD,{top:wood})+R(tx-32,ty-28,64,28,'#e05a47',4)+R(tx-14,ty-38,28,12,'none',5)+R(tx-32,ty-18,64,4,'#b5462f',0,N)
  +[-112,94].map(x=>R(x,-102,18,102,woodD,3)).join('')
  +cube(s,-124,-124,124,-100,d,woodL,{top:lt(woodL,.12)})+grain3(s,-124,124,-124,d,dk(woodL,.14))
  +Q([T(.46,.3),T(.8,.3),T(.8,.62),T(.46,.62)],'#e8c48a')
  +CL(`M${h1.join(' ')}L${h2.join(' ')}`,'#a5683f',8)+R(h2[0]-14,h2[1]-9,28,16,'#6c757d',3)
  +R(84,-152,40,30,'#6c757d',4)+R(78,-126,52,6,'#4a4a58',2)+CL('M124 -138h16','#9aa3ad',5);
},300,210,[-124,124,-124,60]);

up3('kasse',s=>{const d=64,T=(u,t)=>onTop(s,-110,110,-136,d,u,t),[rx2,ry2]=T(.8,.62),[ax,ay]=T(.2,.5),[mx,my]=T(.4,.45);
 return sh3(s,-106,106,d)
  +cube(s,-104,-124,104,0,d-4,'#3d7a8c',{noTop:true})+R(-104,-66,208,12,'#2f6f65',0,N)+R(-90,-110,80,30,'#4b8f9e',6)+R(10,-110,80,30,'#4b8f9e',6)
  +cube(s,-110,-136,110,-122,d,'#2f6f65',{top:'#5aa0ad'})
  +topQ(s,-110,110,-136,d,.04,.62,.18,.82,'#2a2a33')+[.13,.25,.37,.49].map(u=>CL(`M${T(u,.22).join(' ')}L${T(u,.78).join(' ')}`,'#4a4a58',2)).join('')
  +C(ax,ay-14,14,'#e05a47')+R(mx-12,my-36,24,36,'#fff',3)+R(mx-12,my-36,24,10,'#4fa3e0',3)
  +R(rx2-36,ry2-24,72,24,'#cfd6dd',6)+R(rx2-4,ry2-50,8,28,'#9aa3ad')+R(rx2-32,ry2-90,64,42,'#cfd6dd',8)+R(rx2-24,ry2-82,48,24,'#7fd3ea',3)+R(rx2-28,ry2-18,56,8,'#9aa3ad',2,N);
},250,260,[-110,110,-136,64]);

up3('krankenbett',s=>{const d=86,M=(u,t)=>onTop(s,-142,142,-140,d,u,t),[px,py]=M(.12,.5);
 const b=sh3(s,-150,150,d)
  +cube(s,-158,-204,-142,-40,d,'#9aa3ad',{top:'#c5ccd3',side:'#7a8590'})
  +L('M-120 -84V-36M120 -84V-36',6)+C(-120,-24,14,'#4a4a58')+C(120,-24,14,'#4a4a58')+C(-120,-24,5,'#9aa3ad',N)+C(120,-24,5,'#9aa3ad',N)
  +cube(s,-146,-114,146,-84,d,'#cfd6dd',{noTop:true})
  +cube(s,-142,-140,142,-112,d,'#f7f2e8',{top:'#fffdf8',side:'#e3dccd',rx:8})
  +R(px-46,py-30,92,42,'#fff',18)+R(px-38,py-24,76,28,'#f3ede4',12,N);
 const c1=M(.34,0),c2=M(1,0),c3=M(1,1),c4=M(.34,1),xa=c1[0],tq=[c1,[c2[0]+4,c2[1]],[c3[0]+4,c3[1]],c4],drape=`M${xa} -142H146V-94${waveL(146-xa)}Z`;
 const f=Q(tq,'#7fc3e0')+P(drape,'#7fc3e0')+CL(`M${f1(xa+60)} -138Q${f1(xa+70)} -116 ${f1(xa+60)} -96M${f1(xa+130)} -138Q${f1(xa+140)} -116 ${f1(xa+130)} -96`,'#5aa6c8',2.5)
  +cube(s,142,-164,158,-40,d,'#9aa3ad',{top:'#c5ccd3',side:'#7a8590'});
 return{b,f};
},360,290,[-142,142,-140,86],[-50,142,-164,-60]);

/* Badewanne: Wannenrand und Schaum liegen vorn, so sitzt man drin */
up3('badewanne',s=>{const d=84,[dx,dy]=dv3(s,d),T=(u,t)=>onTop(s,-148,148,-120,d,u,t),xs=s*148;
 const w1=T(.05,.14),w2=T(.95,.14),w3=T(.95,.86),w4=T(.05,.86),[fx,fy]=T(.07,.9),[ex,ey]=T(.72,.3);
 const b=sh3(s,-140,140,d)
  +Q([[xs,-120],[xs+dx,-120+dy],[xs+dx-s*14,-30+dy],[xs-s*14,-30]],'#e3edf2')
  +Q([T(0,0),T(1,0),T(1,1),T(0,1)],'#f7fbfd')
  +Q([T(.04,.13),T(.96,.13),T(.96,.87),T(.04,.87)],'#dcebf1')
  +Q([w1,w2,[w3[0],w3[1]+14],[w4[0],w4[1]+14]],'#9fdcf0',N)
  +CL(`M${T(.3,.55).join(' ')}q20 -4 40 0M${T(.58,.66).join(' ')}q20 -4 40 0`,'#fff',3)
  +R(fx-6,fy-50,12,50,'#cfd6dd',4)+P(`M${fx-6} ${fy-44}q0 -14 14 -14h22v12h-20q-4 0 -4 4Z`,'#cfd6dd')+C(fx-14,fy-26,6,'#e05a47')+C(fx+14,fy-26,6,'#4fa3e0');
 const f=P('M-148 -120L148 -120L134 -30Q128 -4 104 -4L-104 -4Q-128 -4 -134 -30Z','#fff')
  +P(s>0?'M96 -120H148L134 -30Q128 -4 104 -4Z':'M-96 -120H-148L-134 -30Q-128 -4 -104 -4Z','#000',SH)
  +E(-96,-6,14,8,'#f2b33d')+E(96,-6,14,8,'#f2b33d')
  +[-104,-68,-32,4,40,76,108].map((x,k)=>C(f1(x+dx*.22),f1(-122+dy*.18+(k%2)*7),22-(k%3)*3,'#eef9ff')).join('')
  +[-80,10,92].map(x=>C(f1(x+dx*.5),f1(-142+dy*.4),11,'#eef9ff')).join('')
  +E(ex,ey,17,11,'#f2d15c')+C(ex+12,ey-13,9,'#f2d15c')+P(`M${ex+20} ${ey-14}l10 3l-10 4Z`,'#f2a65a')+C(ex+14,ey-16,2,'#3b2622',N);
 return{b,f};
},350,230,null,[-130,130,-196,-56]);

up3('tv',s=>sh3(s,-60,60,44)+cube(s,-58,-12,58,0,44,'#333',{top:'#4a4a58',side:'#262626'})+R(-10,-48,20,38,'#333')
 +cube(s,-112,-194,112,-44,16,'#222',{top:'#3a3a44',side:'#151518',rx:12})
 +R(-98,-180,196,122,'#5ad1ff',6,N)+C(-40,-120,22,'#f2d15c',N)+P('M-98 -82Q0 -132 98 -86V-58H-98Z','#80b918',N)+P('M-80 -176l40 0l-60 110l-0 0Z','#fff',`${N} opacity=".14"`),250,220);

up3('klavier',s=>{const kd=36,K=(u,t)=>onTop(s,-128,128,-98,kd,u,t),[mx,my]=onTop(s,-124,124,-240,44,.72,.5);
 return sh3(s,-124,124,44)
  +cube(s,-124,-240,124,-2,44,'#2a2a33',{top:'#3b3b48',side:'#1f1f27'})
  +R(-100,-224,200,96,'#3b3b48',8,N)+P('M-34 -206h26v44h-26zM8 -198h26v36h-26z','#f7f2e8')+CL('M-28 -194h14M-28 -184h14M14 -186h14M14 -176h14','#9aa3ad',2)
  +R(-124,-80,248,78,'#2a2a33',4)+R(-90,-66,180,50,'#3b3b48',6,N)
  +cube(s,-128,-98,128,-80,kd,'#2a2a33',{top:'#f7f2e8',side:'#1f1f27'})
  +Array.from({length:14},(_,k)=>CL(`M${K((k+1)/15,0).join(' ')}L${K((k+1)/15,.96).join(' ')}`,'#cfc6b8',2)).join('')
  +[0,1,3,4,5,7,8,10,11,12].map(k=>{const u=(k+1)/15;return Q([K(u-.016,.42),K(u+.016,.42),K(u+.016,.98),K(u-.016,.98)],'#2a2a33',N)}).join('')
  +R(-120,-80,16,78,'#2a2a33')+R(104,-80,16,78,'#2a2a33')+R(-18,-14,12,8,'#f2b33d',2)+R(6,-14,12,8,'#f2b33d',2)
  +P(`M${mx-16} ${my}L${mx+16} ${my}L${mx+6} ${my-44}L${mx-6} ${my-44}Z`,'#a5683f')+CL(`M${mx} ${my-8}l10 -32`,'#f7f2e8',3);
},290,300,[-124,124,-240,44]);

up3('aquarium',s=>{const d=56,T=(u,t)=>onTop(s,-112,112,-188,d,u,t);
 return sh3(s,-122,122,d)
  +cube(s,-122,-36,122,0,d+4,'#6b4128',{top:'#8a5a3b'})+R(-110,-28,100,20,'#7a4a2c',4,N)+R(10,-28,100,20,'#7a4a2c',4,N)
  +cube(s,-112,-188,112,-36,d,'#90e0ef',{top:'#c9f2fa',side:'#79c9dc',rx:4})
  +CL(`M${T(.15,.4).join(' ')}q20 -5 40 0M${T(.5,.62).join(' ')}q20 -5 40 0`,'#fff',3)
  +R(-112,-64,224,28,'#ffe8a3',0,N)+P('M-80 -64Q-96 -104 -74 -138Q-70 -104 -64 -64Z','#2a9d8f')+P('M80 -64Q70 -96 88 -120Q92 -96 92 -64Z','#2a9d8f')
  +P('M10 -126Q40 -152 62 -126Q40 -100 10 -126ZM10 -126L-6 -140L-6 -112Z','#f2a65a')+P('M-40 -94Q-22 -110 -8 -94Q-22 -78 -40 -94ZM-40 -94L-52 -104L-52 -84Z','#ff5d73')
  +C(30,-154,5,'#fff',N)+C(36,-168,4,'#fff',N)+R(-100,-176,12,104,'#fff',4,`${N} opacity=".28"`);
},290,250);

up3('obstkiste',s=>{const d=50,T=(u,t)=>onTop(s,-76,76,-72,d,u,t);
 const fr=[[.32,.66,'#f2d15c'],[.7,.7,'#e63946'],[.18,.4,'#e63946'],[.5,.36,'#f2a65a'],[.82,.38,'#8cc96b']].map(([u,t,c])=>{const[x,y]=T(u,t);return C(x,f1(y-8),19,c)+C(f1(x-6),f1(y-15),5,'#fff',HL)}).join('');
 return sh3(s,-76,76,d)+cube(s,-76,-72,76,0,d,woodL,{noFront:true,top:dk(woodL,.45)})+fr+R(-76,-72,152,72,woodL,4)+L('M-76 -48H76M-76 -24H76',3);
},200,150);

/* runde oder weiche Möbel: Oberseite sichtbar, aber ohne Seitenwand */
upItem('hocker',
 R(-24,-92,10,82,dk(woodD,.18),4)+R(14,-92,10,82,dk(woodD,.18),4)
 +R(-40,-86,12,86,woodD,4)+R(28,-86,12,86,woodD,4)+R(-32,-42,64,8,woodD,3)
 +R(-50,-110,100,28,'#e05a47',12)+E(0,-108,50,15,'#f07a6a')+E(-14,-112,22,5,'#fff',HL),110,135);
ITEM.hocker.sf=[-50,50,-108,24];
ITEM.stuhl.sf=[-48,48,-112,20];

upItem('waschbecken',
 R(-14,-112,28,108,'#fff',8)+E(0,-4,24,7,'#f4f4f4')
 +P('M-68 -152Q-62 -100 0 -100Q62 -100 68 -152Z','#fff')+P('M34 -150Q48 -110 0 -100Q62 -100 68 -152Z','#000',SH)
 +E(0,-154,70,20,'#f7fbfd')+E(0,-151,52,12,'#cfe3ea')+C(0,-148,4,'#9aa3ad',N)
 +R(-62,-198,24,30,'#4fa3e0',6)+CL('M-56 -198l-6 -20M-46 -198l2 -22','#f2d15c',4)
 +R(-7,-196,14,36,'#cfd6dd',5)+R(-7,-196,28,10,'#cfd6dd',5)+C(-22,-176,7,'#e05a47')+C(22,-176,7,'#4fa3e0')
 +R(40,-194,22,26,'#f49ac1',6)+R(45,-202,12,8,'#fff',2),160,240);

upItem('sofa',
 R(-126,-22,14,22,woodD,3)+R(112,-22,14,22,woodD,3)
 +R(-150,-192,300,112,'#e8743b',30)+[-96,0,96].map(x=>R(x-46,-182,92,76,'#f2905a',22)+tuft(x-18,-146,'#f2905a')+tuft(x+18,-146,'#f2905a')).join('')
 +R(-146,-96,292,74,'#d9652e',20)
 +[-124,4].map(x=>R(x,-130,120,42,'#f7a774',16)+R(x,-104,120,36,'#f2905a',14)+CL(`M${x+10} -84H${x+110}`,'#d9652e',2.5)).join('')
 +R(-118,-168,74,50,'#5e9a6a',18)+R(-118,-168,74,50,'url(#pat-punkte)',18,N)+R(-32,-162,64,44,'#fff8ec',16)+P(HEART(0,-140,10),'#e05a47',N)
 +[-1,1].map(k=>{const x=k*148;return R(x-26,-152,52,130,'#d9652e',24)+E(x,-148,22,10,'#ec8a55')+CL(`M${x-18} -120q18 -8 36 0`,'#f2905a',3)}).join('')
 +P('M122 -156q30 -10 54 6l-4 80q-20 10 -40 2Z','#f2d15c')+CL('M128 -140q22 -6 40 4M126 -116q22 -6 42 4M126 -92q22 -6 42 4','#e8b93a',3)+[132,146,160].map(x=>CL(`M${x} -72v12`,'#e8b93a',3)).join(''),350,200);
ITEM.sofa.sf=[-124,124,-104,30];

upItem('sessel',
 R(-82,-22,12,22,woodD)+R(70,-22,12,22,woodD)
 +R(-78,-194,156,114,'#4fa3e0',40)+tuft(-30,-156,'#4fa3e0')+tuft(30,-156,'#4fa3e0')+tuft(0,-134,'#4fa3e0')
 +R(-76,-96,152,74,'#3d8ad0',22)
 +R(-62,-128,124,42,'#7cc3f0',16)+R(-62,-104,124,36,'#5ab2ea',14)
 +P('M-40 -194q30 -14 70 -4l6 60q-30 10 -70 2Z','#f2d15c')+CL('M-34 -176q30 -8 60 0M-32 -156q30 -8 60 0','#e8b93a',3)
 +[-1,1].map(k=>{const x=k*80;return R(x-20,-140,40,118,'#3d8ad0',20)+E(x,-136,17,8,'#5ab2ea')}).join(''),200,205);
ITEM.sessel.sf=[-62,62,-104,30];

/* Teppiche liegen in der Raumperspektive und haben Fransen */
upItem('teppich2',(()=>{const fx=k=>-176+k*70.4,bx=k=>-140+k*56,c=['#e8743b','#f7f2e8','#4f9a6a','#f2d15c','#3d7a8c'];
 return P('M-176 -8L176 -8L176 -1L-176 -1Z','#c9bfae')+[0,1,2,3,4].map(k=>P(`M${f1(fx(k))} -8L${f1(fx(k+1))} -8L${f1(bx(k+1))} -84L${f1(bx(k))} -84Z`,c[k],N)).join('')
  +P('M-176 -8L176 -8L140 -84L-140 -84Z','none')
  +CL(Array.from({length:22},(_,k)=>`M${-168+k*16} -1v9`).join(''),'#e8dccb',3)+CL(Array.from({length:18},(_,k)=>`M${-134+k*16} -84v-7`).join(''),'#e8dccb',3)})(),380,104);
upItem('teppich',E(0,-37,176,42,dk('#e8743b',.3))+E(0,-42,176,42,'#e8743b')+E(0,-42,140,32,'#f7e3c4')+E(0,-42,104,22,'#4f9a6a')+E(0,-42,60,12,'#f2d15c')+E(-40,-60,50,8,'#fff',`${N} opacity=".18"`),360,94);
