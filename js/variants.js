/* Sorten: jedes Möbel gibt es mehrmals (Sofa, Kühlschrank, Bett ...).
   Sachen aus derselben Familie kann man im Raum gegeneinander austauschen. */
const addI=(id,name,cat,price,w,h,flag)=>{IT.push([id,name,cat,price,w,h,'',flag]);return ITEM[id]={id,name,cat,price,w,h,svg:'',flat:flag==='f',hang:flag==='h'}};
const mk2=(id,name,cat,price,w,h,svg,flag)=>{addI(id,name,cat,price,w,h,flag);upItem(id,svg,w,h);return ITEM[id]};
const mk3=(id,name,cat,price,w,h,fn,sf,inR)=>{addI(id,name,cat,price,w,h);up3(id,fn,w,h,sf,inR);return ITEM[id]};
const rot=(a,x,y,s)=>`<g transform="rotate(${a} ${x} ${y})">${s}</g>`;
const gl=`${N} opacity=".25"`;
/* Kissen mit Motiv */
function pillow(x,y,c,kind,w=70,h=50){
 let s=R(x-w/2,y-h/2,w,h,c,h*.38);
 if(kind==='heart')s+=P(HEART(x,y+2,10),'#e05a47',N);
 if(kind==='star')s+=P(STAR(x,y+2,14),'#f2d15c',N);
 if(kind==='dots')s+=R(x-w/2,y-h/2,w,h,'url(#pat-punkte)',h*.38,N);
 if(kind==='stripe')s+=CL(`M${x-w/2+10} ${y-7}h${w-20}M${x-w/2+10} ${y+7}h${w-20}`,dk(c,.25),5);
 if(kind==='flower')s+=petals(5,x,y+1,7,5,7,'#fff')+C(x,y+1,4,'#f2b33d',N);
 return s+R(x-w/2+9,y-h/2+6,w-18,7,'#fff',4,gl);
}

/* ---------- Sofas ---------- */
function sofaG(o){
 const c=o.c,cl=lt(c,.2),cll=lt(c,.32),cd=dk(c,.14),cs=dk(c,.32),sq=o.arm==='square',rl=o.arm==='roll',lg=o.legC||woodD;
 let s='';
 if(o.legs==='taper')s+=P('M-130 -24h18l-6 24h-8Z',lg)+P('M112 -24h18l-4 24h-8Z',lg);
 else if(o.legs==='gold')s+=[-120,120].map(x=>R(x-5,-24,10,16,'#e8b93a',2)+C(x,-6,7,'#f2c94c')).join('');
 else if(o.legs==='low')s+=R(-128,-14,44,14,dk(c,.4),5)+R(84,-14,44,14,dk(c,.4),5);
 else s+=R(-126,-22,14,22,lg,3)+R(112,-22,14,22,lg,3);
 s+=R(-150,-194,300,114,c,sq?14:30);
 if(o.back==='tuft'){let b='',d='';for(let r=0;r<3;r++)for(let k=0;k<7;k++){const x=-117+k*39+(r%2?19.5:0),y=-174+r*24;if(x>124)continue;b+=C(x,y,3.6,cs,N);d+=`M${x-6} ${y-5}l-6 -5M${x+6} ${y-5}l6 -5M${x-6} ${y+5}l-6 5M${x+6} ${y+5}l6 5`}s+=CL(d,cd,2)+b}
 else if(o.back==='channel')s+=[-108,-72,-36,0,36,72,108].map(x=>R(x-17,-186,34,96,cl,16)+R(x-9,-178,6,64,'#fff',3,gl)).join('');
 else s+=[-96,0,96].map(x=>R(x-46,-184,92,78,cl,22)+tuft(x-18,-148,cl)+tuft(x+18,-148,cl)).join('');
 if(o.pat)s+=R(-150,-194,300,114,`url(#${o.pat})`,sq?14:30,N);
 if(o.shine)s+=R(-136,-188,110,9,'#fff',5,gl)+R(10,-188,80,9,'#fff',5,gl);
 s+=R(-146,-96,292,74,cd,sq?10:20)+[-124,4].map(x=>R(x,-130,120,42,cll,16)+R(x,-104,120,36,cl,14)+CL(`M${x+10} -84H${x+110}`,cd,2.5)).join('');
 (o.pil||[]).forEach(([x,col,kind,r])=>s+=rot(r||0,x,-140,pillow(x,-140,col,kind)));
 s+=[-1,1].map(k=>{const x=k*148;
  if(sq)return R(x-24,-152,48,130,cd,8)+R(x-24,-152,48,18,cl,7)+R(x-16,-126,6,88,'#fff',3,gl);
  if(rl)return R(x-26,-138,52,116,cd,12)+C(x,-140,28,cl)+CL(`M${x+k*12} -140a${12} 12 0 1 ${k>0?0:1} ${-k*12} 12`,cd,3);
  return R(x-26,-152,52,130,cd,24)+E(x,-148,22,10,cl)+CL(`M${x-18} -120q18 -8 36 0`,cl,3)}).join('');
 if(o.blanket){const bc=o.blanket;s+=P('M122 -156q30 -10 54 6l-4 80q-20 10 -40 2Z',bc)+CL('M128 -140q22 -6 40 4M126 -116q22 -6 42 4M126 -92q22 -6 42 4',dk(bc,.18),3)+[132,146,160].map(x=>CL(`M${x} -72v12`,dk(bc,.18),3)).join('')}
 return s;
}
[['sofa_samt','Samtsofa',40,{c:'#f49ac1',back:'channel',legs:'gold',pil:[[-62,'#fff8ec','heart',-8],[56,'#f2d15c','',7]]}],
 ['sofa_chester','Chesterfield-Sofa',50,{c:'#3f7a5a',back:'tuft',arm:'roll',pil:[[-20,'#f2b33d','',-6]]}],
 ['sofa_kuschel','Kuschelsofa',30,{c:'#7cc3f0',legs:'low',pil:[[-80,'#fff','star',-10],[66,'#ff8fa3','dots',8]],blanket:'#f2d15c'}],
 ['sofa_leder','Ledersofa',45,{c:'#a0623a',arm:'square',legC:'#2a2a33',shine:1,pil:[[64,'#e8dccb','stripe',6]]}],
 ['sofa_retro','Retro-Sofa',35,{c:'#e8b93a',back:'channel',arm:'square',legs:'taper',pil:[[-70,'#e05a47','flower',-6]]}],
 ['sofa_stern','Sternensofa',60,{c:'#7a63c9',pat:'pat-sterne',legs:'gold',pil:[[-70,'#f2d15c','star',-8],[64,'#fff','heart',8]]}]
].forEach(([id,n,p,o])=>{mk2(id,n,'m',p,350,200,sofaG(o));ITEM[id].sf=[-124,124,-104,30]});

/* ---------- Sessel ---------- */
function sesselG(o){
 const c=o.c,cl=lt(c,.2),cll=lt(c,.32),cd=dk(c,.14),cs=dk(c,.32),sq=o.arm==='square',lg=o.legC||woodD;
 let s='';
 if(o.legs==='gold')s+=[-68,68].map(x=>R(x-5,-24,10,16,'#e8b93a',2)+C(x,-6,7,'#f2c94c')).join('');
 else if(o.legs==='taper')s+=P('M-82 -24h16l-6 24h-7Z',lg)+P('M66 -24h16l-3 24h-7Z',lg);
 else s+=R(-82,-22,12,22,lg)+R(70,-22,12,22,lg);
 if(o.ears)s+=P('M-74 -204Q-112 -200 -104 -148Q-98 -112 -70 -104Z',cd)+P('M74 -204Q112 -200 104 -148Q98 -112 70 -104Z',cd);
 s+=R(-78,-204,156,124,c,o.ears?28:40);
 if(o.back==='tuft'){let b='',d='';for(let r=0;r<3;r++)for(let k=0;k<4;k++){const x=-48+k*32+(r%2?16:0),y=-184+r*24;if(x>56)continue;b+=C(x,y,3.4,cs,N);d+=`M${x-6} ${y-5}l-5 -4M${x+6} ${y-5}l5 -4M${x-6} ${y+5}l-5 4M${x+6} ${y+5}l5 4`}s+=CL(d,cd,2)+b}
 else if(o.back==='channel')s+=[-48,-16,16,48].map(x=>R(x-14,-194,28,100,cl,14)+R(x-7,-186,5,66,'#fff',3,gl)).join('');
 else s+=tuft(-30,-162,c)+tuft(30,-162,c)+tuft(0,-140,c);
 if(o.pat)s+=R(-78,-204,156,124,`url(#${o.pat})`,40,N);
 if(o.shine)s+=R(-60,-196,70,8,'#fff',4,gl);
 s+=R(-76,-96,152,74,cd,sq?10:22)+R(-62,-128,124,42,cll,16)+R(-62,-104,124,36,cl,14);
 if(o.pil)s+=rot(-8,0,-150,pillow(0,-150,o.pil[0],o.pil[1],64,44));
 s+=[-1,1].map(k=>{const x=k*80;return sq?R(x-20,-142,40,120,cd,8)+R(x-20,-142,40,16,cl,6):R(x-20,-140,40,118,cd,20)+E(x,-136,17,8,cl)}).join('');
 return s;
}
[['sessel_ohren','Ohrensessel',35,{c:'#c8443a',ears:1,back:'tuft',legs:'taper',pil:['#f2d15c','']}],
 ['sessel_samt','Samtsessel',40,{c:'#f49ac1',back:'channel',legs:'gold'}],
 ['sessel_leder','Ledersessel',35,{c:'#7a4a2c',arm:'square',shine:1,legC:'#2a2a33',pil:['#e8dccb','stripe']}],
 ['sessel_kuschel','Kuschelsessel',30,{c:'#9fd9d1',pat:'pat-punkte',pil:['#ff8fa3','heart']}]
].forEach(([id,n,p,o])=>{mk2(id,n,'m',p,200,210,sesselG(o));ITEM[id].sf=[-62,62,-104,30]});
mk2('sessel_korb','Korbsessel','m',45,230,290,(()=>{const c='#d9a86c',cd='#b5814a';
 let s=P('M-42 -70L42 -70L24 -38L44 -2H-44L-24 -38Z',c)+CL('M-34 -58h68M-30 -14h60M-14 -70L0 -2M14 -70L0 -2','#b5814a',2.5);
 s+=P('M-104 -118Q-122 -270 0 -282Q122 -270 104 -118Z',c);
 let d='';for(let k=1;k<5;k++){const r=k/5;d+=`M${-104*r} -118Q${-122*r} ${-118-152*r} 0 ${-118-164*r}Q${122*r} ${-118-152*r} ${104*r} -118`}
 for(let k=-5;k<=5;k++)d+=`M0 -118L${k*21} ${-118-150+Math.abs(k)*6}`;
 s+=CL(d,cd,2.5)+P('M-104 -118Q-122 -270 0 -282Q122 -270 104 -118Z','none')
  +R(-80,-108,160,40,cd,18)+R(-70,-136,140,34,'#fff8ec',16)+R(-70,-114,140,26,'#f3ede4',12)+rot(-6,0,-168,pillow(0,-168,'#5ec7c2','flower',70,48));
 return s})());
ITEM.sessel_korb.sf=[-70,70,-114,26];

/* ---------- Sitzsäcke ---------- */
const sackP='M-84 -6Q-96 -96 -20 -124Q60 -134 86 -60Q96 -10 60 -4Z';
const sackG=(c,extra='')=>P(sackP,c)+extra+CL('M-30 -110Q10 -100 20 -60',dk(c,.2),3)+P('M30 -118Q70 -100 80 -50L60 -40Q50 -90 30 -118Z','#000',SH)+E(-40,-88,22,9,'#fff',gl);
mk2('sitzsack_rot','Roter Sitzsack','m',25,180,130,sackG('#e05a47'));
mk2('sitzsack_gelb','Punkte-Sitzsack','m',25,180,130,sackG('#f2b33d',P(sackP,'url(#pat-punkte)',N)));
mk2('sitzsack_herz','Herzchen-Sitzsack','m',30,180,130,sackG('#ff8fa3',P(sackP,'url(#pat-herzen)',N)));
mk2('sitzsack_ball','Fußball-Sitzsack','m',35,180,130,sackG('#fafafa',P('M-12 -96l16 -6l12 12l-6 16h-18l-8 -12Z','#2a2a33',N)+P('M-70 -40l14 -10l14 8l-2 18l-18 2Z','#2a2a33',N)+P('M46 -40l16 -6l10 14l-10 14l-14 -6Z','#2a2a33',N)+CL('M4 -102l-2 -18M16 -84l30 -10M-18 -86l-30 -14M-52 -38l-8 -26M10 -66l14 26','#9aa3ad',2)));

/* ---------- Stühle ---------- */
function stuhlG(o){
 const f=o.f,fl=lt(f,.16),fd=dk(f,.2),cu=o.cu;let s='';
 if(o.back==='shell'){
  s+=CL('M-34 -92L-46 0M34 -92L46 0',o.leg,8)+CL('M-16 -92L-10 -4M16 -92L10 -4',dk(o.leg,.2),6)+CL('M-40 -40h80',o.leg,4);
  s+=P('M-50 -110Q-60 -212 0 -214Q60 -212 50 -110Q46 -90 0 -90Q-46 -90 -50 -110Z',f)+P('M-34 -190Q-30 -206 -6 -206',fl,'style="fill:none;stroke:#fff;stroke-width:6;opacity:.35"')+E(0,-108,48,13,fl)+E(0,-110,30,6,'#fff',gl);
  return s}
 if(o.metal)s+=CL('M-36 -92L-44 0M36 -92L44 0',f,6)+CL('M-28 -92L-34 0M28 -92L34 0',dk(f,.3),4)+CL('M-40 -36q40 12 80 0',f,4);
 else s+=R(-42,-80,12,80,fd)+R(30,-80,12,80,fd)+R(-36,-30,72,8,fd,3);
 if(o.back==='round'){s+=CL('M-30 -96V-150M30 -96V-150',f,6)+CL('M-30 -150Q-34 -206 0 -206Q34 -206 30 -150',f,6)+CL('M-14 -150q0 -22 14 -22t14 22q0 14 -14 14',f,3.5)+C(0,-160,5,f)}
 else{s+=R(-38,-204,14,128,f,6)+R(24,-204,14,128,f,6);
  if(o.back==='ladder')s+=[-196,-168,-140].map(y=>R(-34,y,68,14,fl,6)).join('');
  else if(o.back==='slats')s+=R(-40,-208,80,20,f,8)+[-22,-8,6,20].map((x,k)=>R(x-1,-188,12,80,['#e05a47','#f2b33d','#4fa3e0','#8cc96b'][k],4)).join('');
  else if(o.back==='pad')s+=R(-42,-210,84,100,cu,26)+[-20,0,20].map(x=>CL(`M${x} -198v74`,dk(cu,.2),2.5)).join('')+R(-30,-202,24,8,'#fff',4,gl);
  else s+=R(-40,-208,80,22,fd,8)+[-18,-4,10].map(x=>R(x,-186,8,78,fl,3)).join('')}
 s+=R(-50,-96,100,22,o.back==='round'?o.seat:fl,8);
 if(cu)s+=R(-48,-114,96,24,cu,11)+C(0,-102,4,dk(cu,.2),N)+R(-38,-110,30,6,'#fff',3,gl);
 else if(o.back==='round')s+=E(0,-98,50,10,lt(o.seat,.15));
 return s;
}
[['stuhl_land','Landhausstuhl',10,{f:'#f4f1ea',back:'ladder',cu:'#7cc3f0'}],
 ['stuhl_bistro','Bistrostuhl',15,{f:'#2f3640',metal:1,back:'round',seat:'#b5734a'}],
 ['stuhl_schale','Schalenstuhl',20,{f:'#e05a47',back:'shell',leg:'#c99a6a'}],
 ['stuhl_bunt','Regenbogenstuhl',20,{f:'#f7f2e8',back:'slats',cu:'#f2d15c'}],
 ['stuhl_samt','Samtstuhl',25,{f:'#e8b93a',back:'pad',cu:'#f49ac1',metal:1}]
].forEach(([id,n,p,o])=>{mk2(id,n,'m',p,110,214,stuhlG(o));ITEM[id].sf=[-48,48,-112,20]});

/* ---------- Hocker ---------- */
mk2('hocker_pilz','Pilzhocker','m',15,120,130,R(-26,-82,52,82,'#fff8e7',20)+R(-26,-82,14,82,'#000',20,SH)+E(0,-90,58,26,'#e63946')+E(0,-98,48,15,'#f05a66',N)+[[-30,-94,7],[2,-104,8],[30,-92,6],[-10,-82,5],[22,-78,5]].map(([x,y,r])=>C(x,y,r,'#fff',N)).join(''));
ITEM.hocker_pilz.sf=[-50,50,-92,24];
mk2('hocker_holz','Holzklotz','m',10,110,110,R(-44,-90,88,90,'#a5683f',12)+CL('M-30 -70v50M-8 -60v52M16 -74v62M34 -54v40','#7a4a2c',3)+E(0,-90,44,12,'#e8c48a')+E(0,-90,30,8,'none','style="fill:none;stroke:#c99a6a;stroke-width:3"')+E(0,-90,14,4,'#c99a6a',N));
ITEM.hocker_holz.sf=[-42,42,-86,22];
mk2('hocker_bar','Barhocker','m',20,110,206,CL('M-30 -170L-40 0M30 -170L40 0M0 -170V0','#9aa3ad',7)+CL('M-34 -62h68','#9aa3ad',5)+R(-48,-190,96,26,'#2a2a33',12)+E(0,-190,48,10,'#4a4a58')+R(-34,-186,30,6,'#fff',3,gl));
ITEM.hocker_bar.sf=[-46,46,-176,22];

/* ---------- Tische (3D) ---------- */
const tischG=o=>s=>{const d=60,[dx,dy]=dv3(s,d),xs=s>0?106:-106,top=o.top,topL=o.topL,leg=o.leg;
 let r=sh3(s,-122,122,d)
  +[-108,92].map(x=>R(x+dx,-116+dy,16,116,dk(leg,.18),4)).join('')
  +Q([[xs,-116],[xs+dx,-116+dy],[xs+dx,-98+dy],[xs,-98]],dk(top,.3))+R(-106,-116,212,18,dk(top,.14),2)
  +[-108,92].map(x=>(o.taper?P(`M${x} -116h16l-4 116h-8Z`,leg):R(x,-116,16,116,leg,4))+R(x-3,-10,22,10,dk(leg,.2),3)).join('')
  +cube(s,-122,-142,122,-114,d,top,{top:topL})+shine(-116,-138,232)+(o.grain?grain3(s,-122,122,-142,d,dk(topL,.12)):'');
 if(o.glass)r+=CL(`M${onTop(s,-122,122,-142,d,.12,.2).join(' ')}L${onTop(s,-122,122,-142,d,.3,.8).join(' ')}M${onTop(s,-122,122,-142,d,.2,.2).join(' ')}L${onTop(s,-122,122,-142,d,.38,.8).join(' ')}`,'#fff',4);
 if(o.cloth){const cc=o.cloth,dr=`M-130 -146H130V-84${waveL(260)}Z`,sx=s*130;
  r+=Q([[sx,-146],[sx+dx,-146+dy],[sx+dx,-98+dy],[sx,-84]],dk(cc,.2))+topQ(s,-122,122,-142,d,0,1,0,1,cc)+P(dr,cc);
  if(o.cpat)r+=topQ(s,-122,122,-142,d,0,1,0,1,`url(#${o.cpat})`,N)+P(dr,`url(#${o.cpat})`,N);
  const[vx,vy]=onTop(s,-122,122,-142,d,.5,.5);r+=dVase(vx,vy,'#fff8ec','#ff6f91')}
 return r};
[['tisch_weiss','Weißer Tisch',15,{top:'#f4f1ea',topL:'#fffdf8',leg:'#e3ddd2',taper:1}],
 ['tisch_decke','Tisch mit Tischdecke',25,{top:wood,topL:woodL,leg:woodD,cloth:'#e05a47',cpat:'pat-karo'}],
 ['tisch_glas','Glastisch',30,{top:'#9fd3e6',topL:'#d3eff8',leg:'#9aa3ad',glass:1}],
 ['tisch_bunt','Kindertisch',20,{top:'#f2d15c',topL:'#f7e08a',leg:'#4fa3e0'}],
 ['tisch_dunkel','Dunkler Holztisch',20,{top:'#7a4a2c',topL:'#9a6440',leg:'#5a3520',grain:1}]
].forEach(([id,n,p,o])=>mk3(id,n,'m',p,290,200,tischG(o),[-122,122,-142,60]));

/* Couchtische */
const ctG=o=>s=>{const d=56,[dx,dy]=dv3(s,d),T=(u,t)=>onTop(s,-108,108,-86,d,u,t),[zx,zy]=onTop(s,-98,98,-30,52,.5,.5);
 return sh3(s,-108,108,d)
  +[-94,80].map(x=>R(x+dx,-64+dy,14,64,dk(o.leg,.18),4)).join('')
  +cube(s,-98,-30,98,-20,52,o.leg,{top:o.shelfC||o.top})+o.low(zx,zy)
  +[-94,80].map(x=>R(x,-64,14,64,o.leg,4)).join('')
  +cube(s,-108,-86,108,-62,d,o.top,{top:o.topL})+shine(-102,-82,204)+o.up(T,s)};
[['couchtisch_weiss','Weißer Couchtisch',20,{top:'#f4f1ea',topL:'#fffdf8',leg:'#d9d2c5',
   low:(x,y)=>dBasket(x,y,90,'#c9a97a'),up:(T)=>{const[a,b]=T(.24,.5),[c,e]=T(.72,.55);return R(a-36,b-10,68,10,'#9b7ad8',3)+R(a-32,b-20,62,10,'#5ec7c2',3)+dVase(c,e,'#4fa3e0','#f2d15c')}}],
 ['couchtisch_glas','Glas-Couchtisch',30,{top:'#9fd3e6',topL:'#d3eff8',leg:'#e8b93a',shelfC:'#d3eff8',
   low:(x,y)=>R(x-40,y-12,76,12,'#e05a47',3)+R(x-34,y-22,64,10,'#f2d15c',3),up:(T)=>{const[a,b]=T(.5,.5);return dBowl(a,b,'#fff8ec')+CL(`M${T(.1,.2).join(' ')}L${T(.22,.8).join(' ')}`,'#fff',4)}}],
 ['couchtisch_mint','Spieltisch',20,{top:'#7ccfc0',topL:'#a7e3d8',leg:'#3d8a7c',
   low:(x,y)=>dToy(x,y,'#e05a47'),up:(T,s)=>{const g=[];for(let i=0;i<4;i++)for(let j=0;j<4;j++)if((i+j)%2)g.push(Q([T(.3+i*.1,.15+j*.18),T(.4+i*.1,.15+j*.18),T(.4+i*.1,.33+j*.18),T(.3+i*.1,.33+j*.18)],'#3b2622',N));
    const[a,b]=T(.14,.5),[c,e]=T(.86,.4);return topQ(s,-108,108,-86,56,.3,.7,.15,.87,'#fff8ec')+g.join('')+R(a-10,b-20,20,20,'#fff',4)+C(a-4,b-14,2.5,'#3b2622',N)+C(a+4,b-6,2.5,'#3b2622',N)+C(c,e-10,9,'#e05a47')+C(c+18,e-6,9,'#4fa3e0')}}]
].forEach(([id,n,p,o])=>mk3(id,n,'m',p,270,175,ctG(o),[-108,108,-86,56]));

/* Schreibtische */
const deskG=(c,cl,cd,cup)=>s=>{const d=60,[dx,dy]=dv3(s,d),T=(u,t)=>onTop(s,-126,126,-152,d,u,t);
 const[lx,ly]=T(.13,.66),[bx,by]=T(.3,.62),[jx,jy]=T(.86,.58),pa=[T(.46,.16),T(.7,.16),T(.7,.6),T(.46,.6)];
 return sh3(s,-126,126,d)+R(-118+dx,-132+dy,16,132,dk(cd,.18),4)
  +cube(s,32,-132,118,-2,54,cl,{noTop:true})+[-122,-86,-50].map(y=>R(42,y,66,30,c,4)+C(75,y+15,4,cd)).join('')
  +R(-118,-132,16,132,cd,4)+cube(s,-126,-152,126,-130,d,c,{top:cl})+shine(-120,-148,240)
  +E(lx,ly,20,6,'#3c7d4f')+CL(`M${lx} ${ly}L${f1(lx-8)} ${f1(ly-54)}L${f1(lx+20)} ${f1(ly-80)}`,'#3c7d4f',6)+P(`M${f1(lx+8)} ${f1(ly-92)}L${f1(lx+50)} ${f1(ly-78)}L${f1(lx+40)} ${f1(ly-58)}L${f1(lx+2)} ${f1(ly-72)}Z`,'#6fbf86')
  +bks(bx-24,by,3,2)+Q(pa,'#fff')+CL(`M${pa[0][0]+8} ${f1(pa[0][1]-9)}h34M${pa[0][0]+12} ${f1(pa[0][1]-17)}h28`,'#9aa3ad',2)
  +R(jx-14,jy-34,28,34,cup,6)+CL(`M${jx-6} ${jy-34}l-6 -22M${jx+2} ${jy-34}l4 -26M${jx+8} ${jy-34}l10 -18`,'#4fa3e0',4)};
mk3('schreibtisch_weiss','Weißer Schreibtisch','m',45,300,270,deskG('#f4f1ea','#fffdf8','#d9d2c5','#4fa3e0'),[-126,126,-152,60]);
mk3('schreibtisch_rosa','Rosa Schreibtisch','m',50,300,270,deskG('#f7a1b8','#fbc6d4','#d97a94','#f2d15c'),[-126,126,-152,60]);

/* Nachttische */
const nachtG=(c,cl,cd,lamp)=>s=>{const d=46,[x,y]=onTop(s,-44,44,-92,d,.5,.5);
 return sh3(s,-44,44,d)+R(-40,-10,10,10,cd)+R(30,-10,10,10,cd)
  +cube(s,-44,-92,44,-8,d,c,{top:cl})+R(-34,-82,68,30,cl,5)+C(0,-67,5,cd)
  +R(-34,-46,68,30,dk(c,.4),3)+R(-26,-26,40,8,'#4fa3e0',2,N)+R(-22,-32,32,6,'#f2d15c',2,N)
  +E(x,y,16,5,'#9aa3ad')+R(x-5,y-40,10,40,'#9aa3ad',3)+P(`M${x-30} ${y-36}L${x+30} ${y-36}L${x+20} ${y-70}L${x-20} ${y-70}Z`,lamp)+E(x,y-36,22,6,'#fff3b0',`${N} opacity=".6"`)};
mk3('nachttisch_weiss','Weißer Nachttisch','m',15,140,190,nachtG('#f4f1ea','#fffdf8','#d9d2c5','#7cc3f0'),[-44,44,-92,46]);
mk3('nachttisch_mint','Minzgrüner Nachttisch','m',15,140,190,nachtG('#7ccfc0','#a7e3d8','#3d8a7c','#f2d15c'),[-44,44,-92,46]);

/* Kommoden */
const kommG=(c,cl,cd,knob,deco)=>s=>{const d=52,T=(u,t)=>onTop(s,-104,104,-156,d,u,t),[a,b]=T(.5,.5);
 return sh3(s,-100,100,d)+R(-92,-12,16,12,cd)+R(76,-12,16,12,cd)
  +cube(s,-98,-146,98,-12,d-4,c,{noTop:true})
  +[-136,-96,-56].map(y=>R(-86,y,172,34,cl,6)+R(-82,y+4,164,6,'#fff',2,gl)+E(-40,y+17,11,6,knob)+E(40,y+17,11,6,knob)).join('')
  +cube(s,-104,-156,104,-144,d,cd,{top:c})+E(a,b,64,11,'#fff8ec',`opacity=".9"`)+deco(T)};
mk3('kommode_weiss','Weiße Kommode','m',35,240,250,kommG('#e9e4da','#fbf8f2','#cfc8bb','#e8b93a',T=>{const[x,y]=T(.22,.55),[a,b]=T(.55,.6),[c,e]=T(.84,.45);return dVase(x,y,'#5ec7c2','#ff6f91')+dFrameS(a,b,'#e8b93a','#fde3ec')+dCandle(c,e,'#fff8ec')}),[-104,104,-156,52]);
mk3('kommode_mint','Minzgrüne Kommode','m',35,240,250,kommG('#7ccfc0','#a7e3d8','#3d8a7c','#fff8ec',T=>{const[x,y]=T(.2,.55),[a,b]=T(.55,.55),[c,e]=T(.84,.45);return dPlantS(x,y,'#f2b33d',.36)+dTeapot(a,b,'#ff8fa3')+dMug(c,e,'#4fa3e0')}),[-104,104,-156,52]);
mk3('kommode_gelb','Gelbe Kommode','m',35,240,250,kommG('#f2c94c','#f7dd8a','#c99a26','#4fa3e0',T=>{const[x,y]=T(.25,.55),[a,b]=T(.6,.55),[c,e]=T(.86,.45);return dToy(x,y,'#4fa3e0')+dDuck(a,b)+dCandle(c,e,'#ff8fa3')}),[-104,104,-156,52]);

/* Kleiderschränke */
const schrankG=(c,cl,cd,knob,box)=>s=>{const d=58,[hx,hy]=onTop(s,-108,108,-322,d+4,.3,.5);
 return sh3(s,-100,100,d)+R(-90,-14,18,14,cd)+R(72,-14,18,14,cd)
  +cube(s,-98,-304,98,-12,d,c,{noTop:true})
  +[-1,1].map(k=>{const x=k<0?-88:4;return R(x,-292,84,270,cl,6)+R(x+12,-280,60,110,dk(cl,.08),6)+R(x+12,-158,60,120,dk(cl,.08),6)+R(x+16,-276,52,6,'#fff',2,gl)}).join('')
  +R(-14,-180,8,34,knob,4)+R(6,-180,8,34,knob,4)+R(-100,-22,200,8,cd,3)
  +cube(s,-108,-322,108,-302,d+4,cd,{top:c})
  +R(hx-32,hy-36,64,36,box,4)+E(hx,hy-36,32,9,lt(box,.3))+CL(`M${hx-32} ${hy-16}h64`,dk(box,.25),3)};
mk3('schrank_weiss','Weißer Schrank','m',60,260,390,schrankG('#e9e4da','#fbf8f2','#cfc8bb','#e8b93a','#7cc3f0'),[-108,108,-322,62]);
mk3('schrank_rosa','Rosa Schrank','m',60,260,390,schrankG('#f7a1b8','#fbc6d4','#d97a94','#fff8ec','#f2d15c'),[-108,108,-322,62]);
mk3('schrank_blau','Blauer Schrank','m',60,260,390,schrankG('#6fa8dc','#9cc6ea','#3d73a8','#f2d15c','#ff8fa3'),[-108,108,-322,62]);

/* Bücherregale */
const regalG=(c,cd,cellC)=>s=>{const d=40,[dx,dy]=dv3(s,d),a=-72,b=72;
 const cell=(t,u,k)=>{const xi=s>0?a:b,x0=s>0?a+dx*.45+4:a+4,yb=f1(u+dy*.45),cc=cellC?cellC[k]:dk(c,.45);
  let r=R(a,t,b-a,u-t,cc,3)+Q(s>0?[[a,u],[b,u],[b,u+dy],[a+dx,u+dy]]:[[a,u],[b,u],[b+dx,u+dy],[a,u+dy]],dk(c,.1))+Q([[xi,t],[xi+dx,t],[xi+dx,u+dy],[xi,u]],dk(cc,.15));
  if(k===0)r+=bks(x0,yb,5,1);
  if(k===1)r+=dToy(x0+30,yb,'#e05a47')+bks(x0+70,yb,2,4);
  if(k===2)r+=dBasket(x0+34,yb,64,'#c9a97a')+bks(x0+74,yb,2,6);
  return r};
 return sh3(s,-86,86,d)+cube(s,-86,-268,86,-2,d,c,{noTop:true})+cell(-254,-184,0)+cell(-172,-102,1)+cell(-90,-20,2)
  +cube(s,-92,-280,92,-266,d+4,cd,{top:c})+R(-90,-12,180,12,cd,3)};
mk3('regal_weiss','Weißes Regal','m',40,220,330,regalG('#ece7dd','#cfc8bb',['#d9d2c5','#d9d2c5','#d9d2c5']),[-92,92,-280,44]);
mk3('regal_bunt','Buntes Regal','m',45,220,330,regalG('#f4f1ea','#d9d2c5',['#7cc3f0','#f7a1b8','#f7dd8a']),[-92,92,-280,44]);

/* ---------- Betten ---------- */
const bettG=o=>s=>{const d=90,M=(u,t)=>onTop(s,-128,126,-126,d,u,t),[px,py]=M(.13,.5),fr=o.fr,frL=lt(fr,.2),frD=dk(fr,.12),bl=o.bl,bs=o.base||fr;
 const hh=o.headH||222;
 const b=sh3(s,-156,156,d)
  +cube(s,-158,-hh,-128,-2,d,fr,{top:frL,side:frD})+(o.head?o.head(s,hh):'')
  +cube(s,-128,-88,126,-22,d,bs,{noTop:true})+R(-114,-78,106,40,lt(bs,.18),6)+R(2,-78,106,40,lt(bs,.18),6)+R(-72,-62,24,8,o.knob||'#f2b33d',4)+R(44,-62,24,8,o.knob||'#f2b33d',4)
  +R(-128,-24,14,22,dk(fr,.2))+R(108,-24,14,22,dk(fr,.2))
  +cube(s,-128,-128,126,-86,d,'#fff8ec',{top:'#fffdf8',side:'#eadfcd',rx:8})+CL('M-120 -104H118','#e8dccb',2)
  +R(px-48,py-34,96,46,'#fff',20)+R(px-40,py-28,80,30,'#f3ede4',14,N)+R(px-38,py-8,84,40,o.pl,18)+(o.plm?o.plm(px+4,py+12):'');
 const c1=M(.36,0),c2=M(1,0),c3=M(1,1),c4=M(.36,1),xa=c1[0],tq=[c1,[c2[0]+4,c2[1]],[c3[0]+4,c3[1]],c4];
 const drape=`M${f1(xa-26)} -130H130V-60${waveL(156-xa)}Z`;
 const f=Q(tq,bl)+(o.pat?Q(tq,`url(#${o.pat})`,N):'')
  +Q([[xa-26,c1[1]],c1,c4,[c4[0]-26,c4[1]]],o.fold||'#fff')
  +P(drape,bl)+(o.pat?P(drape,`url(#${o.pat})`,N):'')+P(`M${f1(xa-26)} -130H${xa}V-62q-13 7 -26 2Z`,o.fold||'#fff')
  +CL(`M${f1(xa+56)} -126Q${f1(xa+66)} -96 ${f1(xa+56)} -64M${f1(xa+116)} -126Q${f1(xa+126)} -96 ${f1(xa+116)} -64`,dk(bl,.2),2.5)
  +cube(s,124,-142,154,-2,d,fr,{top:frL,side:frD});
 return{b,f}};
const bedTips=(c)=>(s,hh)=>{const[dx,dy]=dv3(s,90);return C(-143,-hh-8,10,c)+C(-143+dx,-hh+dy-8,10,c)};
[['bett_prinzessin','Prinzessinnenbett',60,{fr:'#f49ac1',base:'#f7b6d2',bl:'#ffc2d6',pat:'pat-herzen',pl:'#fff',plm:(x,y)=>P(STAR(x,y,10),'#f2d15c',N),headH:262,head:bedTips('#f2c94c'),knob:'#fff'}],
 ['bett_weiss','Weißes Bett',30,{fr:'#ece7dd',base:'#e3ddd2',bl:'#9fd9d1',pat:'pat-punkte',pl:'#f2d15c',plm:(x,y)=>P(HEART(x,y,9),'#fff',N)}],
 ['bett_karo','Holzbett mit Karodecke',30,{fr:'#7a4a2c',base:'#9a6440',bl:'#e05a47',pat:'pat-karo',pl:'#4fa3e0'}],
 ['bett_stern','Sternenbett',50,{fr:'#3d5aa8',base:'#5a76c2',bl:'#2d3a6b',pat:'pat-sterne',pl:'#f2d15c',plm:(x,y)=>P(STAR(x,y,10),'#fff',N),head:bedTips('#f2d15c'),fold:'#f7f2e8'}],
 ['bett_blumen','Blumenbett',40,{fr:'#d39a68',base:'#e8b98a',bl:'#8cc96b',pat:'pat-blumen',pl:'#ff8fa3',plm:(x,y)=>petals(5,x,y,6,4,6,'#fff')}]
].forEach(([id,n,p,o])=>mk3(id,n,'m',p,340,o.headH>222?330:300,bettG(o),[-128,126,-126,90],[-34,124,-150,-40]));
const hochG=(fr,f2,fl,b1,b2)=>R(-146,-330,24,330,fr,8)+R(122,-330,24,330,fr,8)+R(-140,-80,280,40,f2,10)+R(-132,-100,264,24,'#fff',10)+R(-60,-108,190,34,b1,12)+R(-140,-240,280,40,f2,10)+R(-132,-260,264,24,'#fff',10)+R(-60,-268,190,34,b2,12)+R(-140,-312,280,14,f2,6)+[0,1,2,3].map(k=>R(96,-200+k*36,30,8,fl,3)).join('')+R(-120,-112,52,24,'#fff',10)+R(-120,-272,52,24,'#fff',10);
mk2('hochbett_weiss','Weißes Etagenbett','m',80,300,330,hochG('#d9d2c5','#ece7dd','#fbf8f2','#f49ac1','#5ec7c2'));
mk2('hochbett_bunt','Buntes Etagenbett','m',90,300,330,hochG('#4fa3e0','#f2d15c','#ff8fa3','#8cc96b','#9b7ad8'));

/* ---------- Lampen ---------- */
const glw=(x,y,r)=>C(x,y,r,'#fff3b0',`${N} opacity=".22"`);
mk2('lampe_bogen','Bogenlampe','m',30,250,310,E(-70,-8,40,10,'#4a4a58')+CL('M-70 -10V-200Q-70 -300 40 -290Q80 -286 84 -246','#9aa3ad',8)+P('M50 -250Q84 -280 118 -250L124 -232H44Z','#e8b93a')+E(84,-232,40,8,'#fff3b0',N)+P('M44 -232L-10 0H178L124 -232Z','#fff3b0',`${N} opacity=".12"`)+R(56,-262,30,6,'#fff',3,gl));
mk2('lampe_pilz','Pilzlampe','m',25,170,210,R(-22,-120,44,120,'#fff8e7',16)+E(0,-4,40,8,'#e8dccb')+P('M-80 -116Q-78 -206 0 -208Q78 -206 80 -116Q40 -102 0 -102Q-40 -102 -80 -116Z','#e63946')+P('M-74 -116Q-40 -104 0 -104Q40 -104 74 -116Q40 -122 0 -122Q-40 -122 -74 -116Z','#fff3b0',N)+[[-40,-166,12],[4,-186,10],[40,-158,9],[-8,-140,7],[56,-134,6],[-58,-138,6]].map(([x,y,r])=>C(x,y,r,'#fff',N)).join('')+glw(0,-110,70));
mk2('lampe_weiss','Weiße Stehlampe','m',15,130,300,E(0,-8,40,10,'#e3ddd2')+R(-4,-232,8,224,'#cfc8bb')+R(-48,-296,96,72,'#fffaf0',10)+R(-48,-296,96,72,'url(#pat-streifen)',10,N)+E(0,-224,46,8,'#fff3b0',N)+P('M-48 -224L-110 0H110L48 -224Z','#fff3b0',`${N} opacity=".1"`));
mk2('lampe_lava','Lavalampe','m',20,90,150,P('M-26 -12L-14 -120h28L26 -12Z','#9b7ad8')+P('M-18 -110L-24 -24h48L18 -110Z','#ff8fa3',`opacity=".9"`)+C(-4,-48,9,'#f2b33d',N)+C(6,-82,7,'#f2b33d',N)+E(0,-96,6,8,'#f2b33d',N)+R(-28,-24,56,24,'#4a4a58',6)+R(-16,-136,32,18,'#4a4a58',6)+glw(0,-70,46));
/* Hängelampen */
mk2('haenge_kugel','Kugellampe','m',20,120,330,L('M0 -326V-110',4)+R(-8,-114,16,14,'#e8b93a',3)+C(0,-62,46,'#fff6d8')+C(0,-62,46,'#fff3b0',`${N} opacity=".5"`)+P('M-26 -86Q-30 -64 -18 -44','none','style="fill:none;stroke:#fff;stroke-width:6"')+glw(0,-60,80),'h');
mk2('haenge_korb','Korblampe','m',25,150,330,L('M0 -326V-110',4)+P('M-64 -40Q-60 -112 0 -114Q60 -112 64 -40Z','#d9a86c')+CL('M-52 -60H52M-40 -84H40M-20 -104H20M-32 -42L-20 -110M0 -40V-114M32 -42L20 -110M-56 -44L-44 -96M56 -44L44 -96','#b5814a',2.5)+E(0,-38,64,9,'#fff3b0')+glw(0,-30,70),'h');
mk2('haenge_papier','Papierlampe','m',20,130,330,L('M0 -326V-130',4)+E(0,-72,58,58,'#ff8fa3')+CL('M-56 -90Q0 -98 56 -90M-58 -72H58M-56 -54Q0 -46 56 -54M-46 -110Q0 -118 46 -110M-46 -34Q0 -26 46 -34','#e0607a',2.5)+R(-14,-134,28,8,'#fff',3)+R(-14,-18,28,8,'#fff',3)+E(-22,-90,12,22,'#fff',gl)+glw(0,-70,80),'h');

/* ---------- Bilder ---------- */
const bildG=(fc,inner,bg='#bfe3f0')=>R(-74,-138,148,118,fc,6)+R(-60,-124,120,90,bg,2)+inner+R(-60,-124,120,90,'none',2)+R(-74,-138,148,8,'#fff',3,gl);
mk2('bild_katze','Katzenbild','m',15,150,140,bildG('#c46a9b',E(0,-50,34,22,'#f2a65a',N)+C(0,-86,22,'#f2a65a',N)+P('M-18 -100l2 -18l12 10ZM18 -100l-2 -18l-12 10Z','#f2a65a',N)+C(-8,-88,3,'#3b2622',N)+C(8,-88,3,'#3b2622',N)+P('M-4 -80h8l-4 4Z','#e05a47',N)+CL('M30 -46q24 -6 20 -32','#f2a65a',7),'#fde3ec'),'h');
mk2('bild_berge','Bergbild','m',15,150,140,bildG('#8a5a3b',P('M-60 -34L-26 -92L-2 -60L22 -100L60 -40V-34Z','#7a8590',N)+P('M-26 -92L-18 -78L-30 -76ZM22 -100L32 -82L16 -84Z','#fff',N)+C(-36,-108,10,'#f2b33d',N)+R(-60,-46,120,12,'#8cc96b',0,N)),'h');
mk2('bild_meer','Meerbild','m',15,150,140,bildG('#4fa3e0',R(-60,-70,120,36,'#3d7ab8',0,N)+P('M-60 -66q15 -8 30 0t30 0t30 0t30 0V-60H-60Z','#7cc3f0',N)+P('M-10 -78h36l-8 12h-22Z','#e05a47',N)+P('M6 -78V-112L28 -82Z','#fff',N)+C(36,-106,9,'#f2d15c',N)),'h');
mk2('bild_blume','Blumenbild','m',15,150,140,bildG('#f2d15c',CL('M0 -40V-84M0 -60q-14 -4 -20 -14','#4f8a5c',4)+petals(6,0,-92,10,7,10,'#ff6f91')+C(0,-92,7,'#f2b33d',N),'#fff3c9'),'h');
mk2('bild_bunt','Buntes Bild','m',20,150,140,bildG('#2a2a33',C(-26,-88,22,'#e05a47',N)+R(0,-112,40,40,'#4fa3e0',0,N)+P('M-50 -38L-16 -76L18 -38Z','#f2d15c',N)+R(20,-62,30,24,'#8cc96b',0,N),'#fff8ec'),'h');
mk2('bild_herz','Herzbild','m',15,150,140,bildG('#e05a47',P(HEART(0,-82,26),'#e05a47',N)+P(HEART(-36,-56,8),'#ff8fa3',N)+P(HEART(38,-104,8),'#ff8fa3',N),'#fde3ec'),'h');
/* Spiegel */
mk2('spiegel_rund','Runder Spiegel','m',25,150,170,C(0,-84,70,'#e8b93a')+C(0,-84,58,'#d6eef6')+CL('M-30 -110l22 -20M-34 -88l40 -36','#fff',5),'h');
mk2('spiegel_sonne','Sonnenspiegel','m',35,190,200,Array.from({length:16},(_,k)=>{const a=k*Math.PI/8;return CL(`M${f1(Math.cos(a)*58)} ${f1(-100+Math.sin(a)*58)}L${f1(Math.cos(a)*(k%2?84:94))} ${f1(-100+Math.sin(a)*(k%2?84:94))}`,'#e8b93a',7)}).join('')+C(0,-100,58,'#e8b93a')+C(0,-100,46,'#d6eef6')+CL('M-22 -118l16 -14M-26 -100l30 -28','#fff',5),'h');
mk2('spiegel_eckig','Holzspiegel','m',25,140,230,R(-60,-226,120,214,woodD,8)+R(-48,-214,96,190,'#d6eef6',4)+CL('M-30 -180l30 -26M-34 -150l46 -40','#fff',5)+dPlantS(40,-14,'#fff',.3),'h');
/* Uhren */
mk2('uhr_kuckuck','Kuckucksuhr','m',30,140,240,P('M-56 -150L0 -200L56 -150Z','#7a4a2c')+R(-46,-152,92,100,'#a5683f',6)+R(-12,-146,24,22,'#3b2622',4)+P('M-6 -136l12 0l-6 -8Z','#f2d15c',N)+C(0,-96,26,'#fff8ec')+CL('M0 -96V-112M0 -96l10 6','#3b2622',3.5)+CL('M-14 -52V-10M14 -52V-24','#3b3f46',3)+E(-14,-8,8,12,'#e8b93a')+E(14,-22,8,12,'#e8b93a')+P('M-62 -152l10 -10l10 10ZM42 -152l10 -10l10 10Z','#5e9a6a',N),'h');
mk2('uhr_katze','Katzenuhr','m',25,130,240,P('M-44 -210l8 -30l18 20ZM44 -210l-8 -30l-18 20Z','#2a2a33')+E(0,-180,48,40,'#2a2a33')+E(-16,-184,10,12,'#fff')+E(16,-184,10,12,'#fff')+C(-14,-182,5,'#3b2622',N)+C(18,-182,5,'#3b2622',N)+P('M-6 -166h12l-6 6Z','#ff8fa3',N)+R(-34,-140,68,96,'#2a2a33',20)+C(0,-100,26,'#fff8ec')+CL('M0 -100V-116M0 -100l10 6','#3b2622',3.5)+CL('M30 -60q26 0 20 -40','#2a2a33',8),'h');
/* Wandbretter */
mk2('wandregal_weiss','Pflanzenbrett','m',20,240,150,R(-112,-40,224,18,'#ece7dd',4)+R(-90,-22,12,22,'#cfc8bb')+R(78,-22,12,22,'#cfc8bb')+dPlantS(-74,-40,'#fff',.34)+dCactus(-14,-40)+dPlantS(40,-40,'#e8743b',.3)+dJar(84,-40,'#8cc96b',36),'h');
mk2('wandregal_spiel','Spielzeugbrett','m',20,240,150,R(-112,-40,224,18,'#f2d15c',4)+R(-90,-22,12,22,'#c99a26')+R(78,-22,12,22,'#c99a26')+dToy(-68,-40,'#e05a47')+dDuck(-10,-40)+R(24,-76,30,36,'#4fa3e0',4)+R(28,-112,26,36,'#f49ac1',4)+R(60,-76,30,36,'#8cc96b',4),'h');

/* ---------- Teppiche ---------- */
const fr2=(x1,x2,y,n)=>CL(Array.from({length:n},(_,k)=>`M${f1(x1+(x2-x1)*k/(n-1))} ${y}v9`).join(''),'#e8dccb',3);
mk2('teppich_blumen','Blumenteppich','m',20,360,100,E(0,-37,176,42,dk('#f49ac1',.3))+E(0,-42,176,42,'#f49ac1')+E(0,-42,150,34,'#fde3ec',N)+[-110,-55,0,55,110].map((x,k)=>petals(5,x,-42+(k%2?8:-6),10,8,6,['#e05a47','#f2b33d','#9b7ad8','#4fa3e0','#e05a47'][k])+E(x,-42+(k%2?8:-6),6,4,'#f2d15c',N)).join(''),'f');
mk2('teppich_stern','Sternteppich','m',25,340,110,`<g transform="translate(0 -46) scale(1 .38)">${P(STAR(0,6,150),dk('#f2d15c',.3))+P(STAR(0,0,150),'#f2d15c')+P(STAR(0,0,104),'#f7e08a',N)}</g>`,'f');
mk2('teppich_herz','Herzteppich','m',25,320,110,`<g transform="translate(0 -50) scale(1 .4)">${P(HEART(0,10,118),dk('#e05a47',.3))+P(HEART(0,0,118),'#e05a47')+P(HEART(0,-4,84),'#ff8fa3',N)}</g>`,'f');
mk2('teppich_regen','Regenbogenteppich','m',30,380,104,(()=>{const c=['#e05a47','#f2a65a','#f2d15c','#8cc96b','#4fa3e0','#9b7ad8'];let s=P('M-176 -8L176 -8L140 -84L-140 -84Z',dk('#e05a47',.3))+P('M-176 -10L176 -10L176 -4L-176 -4Z','#c9bfae');
 c.forEach((col,k)=>{const t1=k/6,t2=(k+1)/6,y1=-10-74*t1,y2=-10-74*t2,x1=176-36*t1,x2=176-36*t2;s+=P(`M${f1(-x1)} ${f1(y1)}L${f1(x1)} ${f1(y1)}L${f1(x2)} ${f1(y2)}L${f1(-x2)} ${f1(y2)}Z`,col,N)});
 return s+P('M-176 -10L176 -10L140 -84L-140 -84Z','none')+fr2(-168,168,-4,22)})(),'f');
mk2('teppich_wellen','Wellenteppich','m',20,360,100,E(0,-37,176,42,dk('#4fa3e0',.3))+E(0,-42,176,42,'#4fa3e0')+CL('M-140 -58q20 -10 40 0t40 0t40 0t40 0t40 0t40 0M-160 -40q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0M-130 -22q20 -10 40 0t40 0t40 0t40 0t40 0t40 0','#bfe3f0',4),'f');

/* ---------- Kühlschränke ---------- */
const kuehlG=o=>s=>{const d=54,c=o.c,[bx,by]=onTop(s,-74,74,-290,d,.5,.5),hd=o.h||'#e6e9ec';
 let r=sh3(s,-74,74,d)+R(-62,-8,18,8,'#9aa3ad',2)+R(44,-8,18,8,'#9aa3ad',2)
  +cube(s,-74,-290,74,-6,d,c,{top:lt(c,.28),side:dk(c,.18),rx:o.rx||6})+R(-66,-282,132,90,lt(c,.14),Math.max(10,(o.rx||6)*1.4),N);
 if(o.two)r+=CL('M0 -290V-6','#3b2622',4)+R(-14,-226,8,100,hd,4)+R(6,-226,8,100,hd,4)+R(-62,-262,40,58,'#4a525c',6)+R(-56,-256,28,24,'#7fd3ea',4,N)+R(-46,-228,8,14,'#9aa3ad',2)+R(30,-270,30,8,'#7fd3ea',3,N);
 else r+=CL(`M-74 ${o.cut||-184}H74`,'#3b2622',4)+R(52,(o.cut||-184)-80,10,60,hd,5)+R(52,(o.cut||-184)+16,10,100,hd,5);
 return r+(o.deco||'')+(o.top?o.top(bx,by):dBowl(bx,by,'#4fa3e0'))};
[['kuehl_retro','Retro-Kühlschrank',40,{c:'#f7a1b8',rx:26,cut:-218,h:'#eef1f4',deco:R(-26,-270,52,12,'#eef1f4',6)+R(-58,-200,10,74,'#eef1f4',5)+C(-30,-150,10,'#fff',N),top:(x,y)=>dJar(x,y,'#f2b33d',40)}],
 ['kuehl_silber','Großer Kühlschrank',60,{c:'#c5ccd3',two:1,h:'#8a939c',deco:R(20,-150,40,30,'#fff',3)+CL('M26 -140h28M26 -132h20','#9aa3ad',2),top:(x,y)=>dBottle(x-14,y,'#5e9a6a')+dCan(x+16,y,'#e05a47')}],
 ['kuehl_gelb','Gelber Kühlschrank',30,{c:'#f2d15c',deco:R(-56,-156,58,70,'#fff',3)+C(-40,-136,9,'#f2a65a',N)+P('M-52 -96l12 -22l10 10l14 -24l12 36Z','#4fa3e0',N)+R(-46,-170,10,10,'#e05a47',2)+P('M10 -262l6 12h-12Z','#e05a47')+C(30,-250,8,'#4fa3e0')+R(6,-232,14,14,'#8cc96b',3)+P(HEART(32,-222,7),'#f49ac1'),top:(x,y)=>dBasket(x,y,70,'#c9a97a',C(x-12,y-44,10,'#e63946')+C(x+12,y-44,10,'#8cc96b'))}],
 ['kuehl_blau','Blauer Kühlschrank',30,{c:'#6fa8dc',deco:P(STAR(-40,-244,13),'#f2d15c')+P(STAR(28,-140,10),'#fff')+P(HEART(-30,-120,10),'#ff8fa3')+C(20,-246,10,'#8cc96b')+R(-50,-100,60,40,'#fff',3)+CL('M-44 -88h48M-44 -78h36M-44 -68h40','#9aa3ad',2),top:(x,y)=>dPlantS(x,y,'#fff',.3)}]
].forEach(([id,n,p,o])=>mk3(id,n,'k',p,190,350,kuehlG(o),[-74,74,-290,54]));

/* ---------- Herde ---------- */
const herdG=o=>s=>{const d=60,T=(u,t)=>onTop(s,-78,78,-150,d,u,t),[px,py]=T(.28,.72),c=o.c;
 return sh3(s,-78,78,d)+cube(s,-78,-150,78,0,d,c,{top:o.top||lt(c,.2),side:dk(c,.18)})
  +topQ(s,-78,78,-150,d,.05,.95,.08,.92,o.hob||'#2a2a33')
  +[[.28,.3,0],[.72,.3,1],[.28,.72,0],[.72,.72,0]].map(([u,t,on])=>{const[x,y]=T(u,t);return E(x,y,24,8,'#4a4a58')+E(x,y,14,4.5,on?'#e05a47':'#3b3b48',N)}).join('')
  +R(px-28,py-36,56,36,o.pot,6)+E(px,py-36,28,8,lt(o.pot,.3))+R(px-40,py-30,12,6,dk(o.pot,.3),3)+R(px+28,py-30,12,6,dk(o.pot,.3),3)
  +R(-78,-150,156,26,o.panel,3)+[-52,-28,28].map(x=>C(x,-137,7,o.knob)).join('')+C(52,-137,7,'#e05a47')
  +R(-40,-118,80,6,o.handle,3)+R(-58,-106,116,72,'#2a2a33',8)+R(-46,-94,92,48,'#4a4a58',4,N)+P('M-40 -90l24 0l-30 40l-14 0Z','#fff',`${N} opacity=".18"`)
  +(o.chrome?R(-78,-34,156,8,'#eef1f4',3)+R(-78,-150,156,6,'#eef1f4',3):'')+R(-70,-24,140,14,o.foot||'#cfd6dd',3)};
mk3('herd_retro','Retro-Herd','k',40,200,240,herdG({c:'#e05a47',top:'#ef7d6d',panel:'#f4f1ea',knob:'#2a2a33',handle:'#eef1f4',pot:'#f2d15c',chrome:1,foot:'#2a2a33'}),[-78,78,-150,60]);
mk3('herd_schwarz','Schwarzer Herd','k',45,200,240,herdG({c:'#3a4048',top:'#4a525c',hob:'#1b1f24',panel:'#2a2f36',knob:'#9aa3ad',handle:'#9aa3ad',pot:'#e8743b'}),[-78,78,-150,60]);
mk3('herd_mint','Minzgrüner Herd','k',35,200,240,herdG({c:'#9fd9d1',panel:'#f4f1ea',knob:'#e05a47',handle:'#eef1f4',pot:'#ff8fa3',chrome:1}),[-78,78,-150,60]);

/* ---------- Spülen ---------- */
const spuleG=(c,door,knob)=>s=>{const d=60,T=(u,t)=>onTop(s,-96,96,-124,d,u,t),[fx,fy]=T(.5,.88),[bx,by]=T(.88,.5),[hx,hy]=T(.1,.55),p3=T(.72,.78),p4=T(.28,.78);
 return sh3(s,-94,94,d)
  +cube(s,-88,-110,88,-2,d-4,c,{noTop:true})+R(-80,-98,74,84,door,6)+R(6,-98,74,84,door,6)+C(-14,-56,4,knob)+C(14,-56,4,knob)
  +cube(s,-96,-124,96,-108,d,'#9aa3ad',{top:'#c5ccd3'})
  +topQ(s,-96,96,-124,d,.24,.76,.16,.8,'#6f7a84')+Q([T(.27,.16),T(.73,.16),[p3[0],p3[1]+10],[p4[0],p4[1]+10]],'#a8bac4',N)+C(...T(.5,.36),4,'#6f7a84',N)
  +R(fx-7,fy-44,14,44,'#cfd6dd',5)+P(`M${fx-7} ${fy-38}q0 -18 18 -18h14v12h-12q-6 0 -6 6Z`,'#cfd6dd')+C(fx-18,fy-20,6,'#e05a47')+C(fx+18,fy-20,6,'#4fa3e0')
  +R(bx-10,by-36,20,36,'#f2b33d',6)+R(bx-5,by-44,10,8,'#fff',2)+dMug(hx,hy,'#ff8fa3')};
mk3('spuele_weiss','Weiße Spüle','k',20,230,210,spuleG('#ece7dd','#fbf8f2','#e8b93a'),[-96,96,-124,60]);
mk3('spuele_blau','Blaue Spüle','k',20,230,210,spuleG('#5b8fc4','#7cabd8','#f2d15c'),[-96,96,-124,60]);

/* ---------- Kleine Küchengeräte ---------- */
mk2('wasserkocher','Wasserkocher','k',15,130,140,E(0,-8,46,9,'#4a4a58')+P('M-36 -14L-30 -104Q0 -118 30 -104L36 -14Z','#f4f1ea')+P('M30 -96q30 4 28 34t-24 34','none','style="fill:none;stroke:#3b2622;stroke-width:12"')+P('M30 -96q30 4 28 34t-24 34','none','style="fill:none;stroke:#e05a47;stroke-width:6"')+P('M-30 -100l-20 -14l4 18Z','#f4f1ea')+R(-14,-120,28,10,'#e05a47',4)+R(-22,-80,10,44,'#7fd3ea',4,N)+R(-24,-94,6,50,'#fff',3,gl));
mk2('mixer','Mixer','k',20,110,190,R(-36,-46,72,46,'#e05a47',12)+C(0,-24,8,'#fff')+P('M-30 -48L-26 -150H26L30 -48Z','#e8f6fb')+P('M-27 -60L-25 -110H25L27 -60Z','#ff8fa3',`${N} opacity=".9"`)+C(-8,-90,5,'#e05a47',N)+C(10,-76,4,'#f2d15c',N)+R(-30,-164,60,16,'#2a2a33',6)+R(-20,-140,6,80,'#fff',3,gl));

/* ---------- Badewannen ---------- */
const wanneG=o=>s=>{const d=84,[dx,dy]=dv3(s,d),T=(u,t)=>onTop(s,-148,148,-120,d,u,t),xs=s*148,c=o.c;
 const w1=T(.05,.14),w2=T(.95,.14),w3=T(.95,.86),w4=T(.05,.86),[fx,fy]=T(.07,.9),[ex,ey]=T(.72,.3);
 const b=sh3(s,-140,140,d)
  +Q([[xs,-120],[xs+dx,-120+dy],[xs+dx-s*14,-30+dy],[xs-s*14,-30]],dk(c,.1))
  +Q([T(0,0),T(1,0),T(1,1),T(0,1)],o.rim||lt(c,.5))+Q([T(.04,.13),T(.96,.13),T(.96,.87),T(.04,.87)],o.inn||'#dcebf1')
  +Q([w1,w2,[w3[0],w3[1]+14],[w4[0],w4[1]+14]],o.water||'#9fdcf0',N)
  +CL(`M${T(.3,.55).join(' ')}q20 -4 40 0M${T(.58,.66).join(' ')}q20 -4 40 0`,'#fff',3)
  +R(fx-6,fy-50,12,50,o.tap||'#cfd6dd',4)+P(`M${fx-6} ${fy-44}q0 -14 14 -14h22v12h-20q-4 0 -4 4Z`,o.tap||'#cfd6dd')+C(fx-14,fy-26,6,'#e05a47')+C(fx+14,fy-26,6,'#4fa3e0');
 const claw=x=>P(`M${x-14} -14q-6 14 -18 14h40q-8 -6 -6 -14Z`,'#e8b93a')+C(x,-14,9,'#e8b93a');
 const f=P('M-148 -120L148 -120L134 -30Q128 -4 104 -4L-104 -4Q-128 -4 -134 -30Z',c)
  +P(s>0?'M96 -120H148L134 -30Q128 -4 104 -4Z':'M-96 -120H-148L-134 -30Q-128 -4 -104 -4Z','#000',SH)
  +(o.claw?claw(-100)+claw(100):E(-96,-6,14,8,o.foot||'#f2b33d')+E(96,-6,14,8,o.foot||'#f2b33d'))+(o.band?R(-140,-112,280,10,o.band,5,N):'')
  +[-104,-68,-32,4,40,76,108].map((x,k)=>C(f1(x+dx*.22),f1(-122+dy*.18+(k%2)*7),22-(k%3)*3,o.foam||'#eef9ff')).join('')
  +[-80,10,92].map(x=>C(f1(x+dx*.5),f1(-142+dy*.4),11,o.foam||'#eef9ff')).join('')
  +(o.toy?o.toy(ex,ey):E(ex,ey,17,11,'#f2d15c')+C(ex+12,ey-13,9,'#f2d15c')+P(`M${ex+20} ${ey-14}l10 3l-10 4Z`,'#f2a65a')+C(ex+14,ey-16,2,'#3b2622',N));
 return{b,f}};
mk3('wanne_rosa','Rosa Badewanne','k',50,350,230,wanneG({c:'#f7a1b8',rim:'#fde3ec',foam:'#fff4f8'}),null,[-130,130,-196,-56]);
mk3('wanne_fuss','Wanne mit Löwenfüßen','k',60,350,240,wanneG({c:'#f4f4f4',claw:1,band:'#e8b93a',tap:'#e8b93a'}),null,[-130,130,-196,-56]);
mk3('wanne_blau','Blaue Badewanne','k',50,350,230,wanneG({c:'#7cc3f0',rim:'#d8eefa',foot:'#fff',toy:(x,y)=>P(`M${x-20} ${y}q20 -16 40 0q-20 14 -40 0Z`,'#f2a65a')+P(`M${x-20} ${y}l-12 -9v18Z`,'#f2a65a')+C(x+10,y-3,2.5,'#3b2622',N)}),null,[-130,130,-196,-56]);

/* ---------- Toiletten & Waschbecken ---------- */
const kloG=(c,seat)=>R(-40,-190,80,70,c,12)+R(-6,-180,12,8,'#cfd6dd',3)+P('M-60 -112Q-62 -60 -20 -46L-24 0H24L20 -46Q62 -60 60 -112Z',c)+E(0,-112,60,14,seat||lt(c,.3))+E(0,-112,42,8,'#cfe8ff',N)+P('M30 -110Q58 -100 40 -60L20 -46L24 0H14Z','#000',SH)+R(-30,-184,20,6,'#fff',3,gl);
mk2('klo_rosa','Rosa Toilette','k',15,130,190,kloG('#f7a1b8','#fde3ec'));
mk2('klo_holz','Toilette mit Holzbrille','k',20,130,190,kloG('#fafafa','#c99a6a')+E(0,-112,50,10,'none','style="fill:none;stroke:#a5683f;stroke-width:3"'));
const beckenG=(c,pedestal)=>(pedestal||R(-14,-112,28,108,c,8)+E(0,-4,24,7,dk(c,.05)))
 +P('M-68 -152Q-62 -100 0 -100Q62 -100 68 -152Z',c)+P('M34 -150Q48 -110 0 -100Q62 -100 68 -152Z','#000',SH)
 +E(0,-154,70,20,lt(c,.4))+E(0,-151,52,12,'#cfe3ea')+C(0,-148,4,'#9aa3ad',N)
 +R(-7,-196,14,36,'#cfd6dd',5)+R(-7,-196,28,10,'#cfd6dd',5)+C(-22,-176,7,'#e05a47')+C(22,-176,7,'#4fa3e0');
mk2('becken_rosa','Rosa Waschbecken','k',15,160,240,beckenG('#f7a1b8')+R(-62,-198,24,30,'#fff',6)+CL('M-56 -198l-6 -20M-46 -198l2 -22','#4fa3e0',4)+dDuck(52,-166));
mk2('becken_schrank','Waschtisch mit Schrank','k',25,190,240,beckenG('#fafafa',R(-86,-110,172,108,'#7cc3f0',8)+R(-76,-100,74,86,'#9cd2f4',6)+R(2,-100,74,86,'#9cd2f4',6)+C(-12,-58,5,'#fff')+C(12,-58,5,'#fff')+R(-90,-118,180,12,'#ece7dd',4))+R(-62,-198,24,30,'#8cc96b',6)+R(40,-194,22,26,'#f49ac1',6));
/* Waschmaschine & Trockner */
const waschG=(c,drum,win,extra)=>s=>{const d=58,T=(u,t)=>onTop(s,-78,78,-172,d,u,t),[tx,ty]=T(.32,.5),[bx,by]=T(.78,.55);
 return sh3(s,-78,78,d)+cube(s,-78,-172,78,-4,d,c,{top:lt(c,.25),side:dk(c,.15)})
  +R(-78,-172,156,30,lt(c,.15),3)+C(-52,-157,7,'#e05a47')+C(-28,-157,6,'#9aa3ad')+R(10,-162,50,12,'#4a4a58',4)+R(14,-159,20,6,'#9fe6c0',2,N)
  +C(0,-78,54,'#cfd6dd')+C(0,-78,42,win)+drum+P('M-30 -62Q0 -42 30 -68Q20 -32 -14 -38Z','#fff',HL)+C(0,-78,42,'none')
  +R(-70,-16,140,8,'#cfd6dd',3)+R(tx-34,ty-12,68,12,'#f49ac1',4)+R(tx-30,ty-24,60,12,'#7fc3e0',4)+(extra?extra(bx,by):R(bx-12,by-38,24,38,'#4fa3e0',6)+R(bx-6,by-46,12,8,'#fff',2))};
mk3('trockner','Trockner','k',40,200,250,waschG('#f4f4f4',P('M-30 -86q10 -20 30 -8t26 18q-12 22 -32 14t-24 -24Z','#f2d15c',N)+P('M-4 -60q14 -14 30 -4','#e05a47','style="fill:none;stroke:#e05a47;stroke-width:8;stroke-linecap:round"'),'#5d6b78',(x,y)=>dBasket(x,y,60,'#c9a97a',R(x-20,y-52,40,14,'#ff8fa3',6))),[-78,78,-172,58]);
mk3('waschmaschine_bunt','Bunte Waschmaschine','k',35,200,250,waschG('#9fd9d1',P('M-36 -70q14 18 36 6t34 -2q-8 30 -34 30t-36 -34Z','#f2d15c',N),'#7fc3e0'),[-78,78,-172,58]);

/* ---------- Essen ---------- */
const plate=(w=60)=>E(0,-6,w,12,'#fff')+E(0,-8,w*.72,7,'#f1ece3',N);
mk2('erdbeeren','Erdbeeren','e',5,130,85,P('M-56 -40h112q-8 40 -56 40t-56 -40Z','#fff')+[[-30,-44],[0,-50],[28,-44],[-14,-58],[14,-60]].map(([x,y])=>P(`M${x-12} ${y}q12 -6 24 0q-2 20 -12 26q-10 -6 -12 -26Z`,'#e63946')+P(`M${x-8} ${y-2}l8 -8l8 8Z`,'#5e9a6a',N)+C(x-4,y+8,1.6,'#fff3b0',N)+C(x+4,y+12,1.6,'#fff3b0',N)).join('')+R(-48,-36,40,6,'#fff',3,gl));
mk2('trauben','Weintrauben','e',5,100,120,CL('M0 -110q4 -10 12 -12','#6b4a2e',4)+P('M10 -112q22 -12 30 6q-18 6 -30 -6Z','#5e9a6a')+[[-14,-96],[2,-98],[18,-94],[-22,-78],[-6,-80],[10,-78],[26,-76],[-14,-60],[2,-62],[18,-58],[-6,-42],[10,-42],[2,-24]].map(([x,y])=>C(x,y,10,'#8e5bc4')+C(x-3,y-3,3,'#fff',gl)).join(''));
mk2('birne','Birne','e',5,90,115,P('M0 -96q-14 0 -14 22q0 10 -14 26q-12 16 -6 32q8 18 34 18t34 -18q6 -16 -6 -32q-14 -16 -14 -26q0 -22 -14 -22Z','#b5d65a')+CL('M0 -96q2 -10 -2 -16','#6b4a2e',4)+P('M2 -104q16 -14 26 -2q-14 8 -26 2Z','#5e9a6a')+E(-12,-44,6,12,'#fff',gl));
mk2('brezel','Brezel','e',5,130,95,P('M-50 -30q-12 -40 22 -50q30 -6 28 24q-2 24 0 0q-2 -30 28 -24q34 10 22 50q-10 28 -50 26q-40 2 -50 -26Z','none','style="fill:none;stroke:#3b2622;stroke-width:24;stroke-linecap:round"')+P('M-50 -30q-12 -40 22 -50q30 -6 28 24q-2 24 0 0q-2 -30 28 -24q34 10 22 50q-10 28 -50 26q-40 2 -50 -26Z','none','style="fill:none;stroke:#b8742f;stroke-width:15;stroke-linecap:round"')+[[-40,-50],[-20,-70],[24,-68],[44,-44],[0,-8],[-30,-10],[34,-12]].map(([x,y])=>R(x,y,4,3,'#fff',1,N)).join(''));
mk2('kekse','Kekse','e',5,140,70,plate(62)+[[-28,-20],[0,-26],[28,-20]].map(([x,y])=>E(x,y,24,10,'#d9a05b')+[[-8,-2],[6,1],[0,-5],[10,-4]].map(([a,b])=>C(x+a,y+b,2.6,'#5a3520',N)).join('')).join(''));
mk2('eisbecher','Eisbecher','e',10,110,170,P('M-14 -6h28l-6 -30h-16Z','#dff3fa')+P('M-46 -96q4 50 46 58q42 -8 46 -58Z','#dff3fa')+C(-20,-104,22,'#ff8fa3')+C(20,-104,22,'#f7e4c2')+C(0,-120,22,'#8a5a3b')+P('M-18 -138q18 -26 36 0q-8 10 -18 6q-10 4 -18 -6Z','#fff')+C(0,-152,9,'#e63946')+CL('M0 -160q4 -10 10 -12','#4f8a5c',3)+R(20,-160,8,40,'#f2b33d',3)+R(-40,-90,6,34,'#fff',3,gl));
mk2('lolli','Lolli','e',5,80,160,R(-4,-80,8,80,'#fff8ec',3)+C(0,-112,34,'#ff8fa3')+CL('M0 -112m-24 0a24 24 0 1 0 24 -24a16 16 0 1 0 16 16a8 8 0 1 0 -8 8','#fff',6)+C(-12,-124,6,'#fff',gl)+P('M-6 -80l6 10l6 -10Z','#e05a47'));
mk2('saft','Orangensaft','e',5,80,130,P('M-26 -96L-20 0H20L26 -96Z','#e8f6fb')+P('M-24 -80L-19 -4H19L24 -80Z','#f2a65a',`${N} opacity=".95"`)+CL('M8 -128L-4 -40','#e05a47',5)+C(24,-96,16,'#f2b33d')+C(24,-96,11,'#f7d16a',N)+CL('M24 -96l0 -10M24 -96l9 5M24 -96l-9 5','#f2b33d',2)+R(-20,-76,6,60,'#fff',3,gl));
mk2('limo','Limonade','e',5,60,150,P('M-20 -4V-86q0 -16 12 -20V-130h16V-106q12 4 12 20V-4Z','#bfe8b0')+R(-20,-80,40,30,'#fff',0,`${N} opacity=".85"`)+C(0,-65,8,'#f2d15c',N)+R(-10,-142,20,14,'#e05a47',4)+C(-8,-30,3,'#fff',N)+C(6,-44,2.5,'#fff',N)+C(-2,-18,2,'#fff',N));
mk2('pfannkuchen','Pfannkuchen','e',10,140,100,plate(64)+[0,1,2,3].map(k=>E(0,-18-k*12,46,11,k%2?'#e8b86d':'#f2c98a')).join('')+P('M-30 -64q30 -14 60 0q-4 14 -10 30q-4 -16 -10 -12q-6 20 -14 4q-6 -10 -12 0q-6 -10 -14 -22Z','#b5651d')+R(-10,-78,20,12,'#fff3b0',3)+C(30,-14,6,'#e63946')+C(40,-18,6,'#e63946'));
mk2('spaghetti','Spaghetti','e',10,150,80,plate(66)+P('M-44 -18q-6 -28 44 -32q50 4 44 32q-44 10 -88 0Z','#f7d98a')+CL('M-36 -22q14 -18 30 -6t30 -8M-30 -30q20 -12 38 -2t26 -6M-20 -38q14 -6 26 0','#e8c36a',3)+P('M-24 -36q24 -18 48 0q-24 10 -48 0Z','#e05a47')+C(-12,-40,9,'#8a5a3b')+C(12,-42,9,'#8a5a3b')+P('M-4 -54l6 -6l6 6l-6 4Z','#5e9a6a'));
mk2('burger','Burger','e',10,120,110,E(0,-10,48,10,'#d9a05b')+R(-48,-26,96,16,'#d9a05b',8)+R(-52,-40,104,14,'#6b3a24',7)+P('M-50 -40l10 12l10 -10l12 12l10 -12l12 10l10 -10l12 10l14 -12Z','#f2d15c')+P('M-54 -48q10 8 20 0t20 0t20 0t20 0t20 0q4 4 8 0','#8cc96b','style="fill:none;stroke:#5e9a6a;stroke-width:8;stroke-linecap:round"')+R(-40,-56,80,10,'#e63946',4)+P('M-50 -56q0 -48 50 -48t50 48Z','#e8a65a')+[[-24,-84],[0,-92],[22,-82],[-8,-72],[14,-70]].map(([x,y])=>E(x,y,3,2,'#fff8ec',N)).join(''));

/* ---------- Pflanzen ---------- */
mk2('tulpen','Tulpen','p',10,120,200,[[-26,-150,-14,'#e63946'],[0,-170,0,'#ff8fa3'],[26,-148,14,'#f2b33d'],[-12,-130,-6,'#9b7ad8'],[14,-134,8,'#e63946']].map(([x,y,r,c])=>CL(`M0 -70Q${x*.3} ${(y-70)/2} ${x} ${y+16}`,'#4f8a5c',4)+rot(r,x,y,P(`M${x-12} ${y}q-2 -24 6 -26l6 8l6 -8q8 2 6 26q-12 12 -24 0Z`,c))).join('')+P('M-12 -96q-20 20 -4 30M12 -96q22 18 4 30','none','style="fill:none;stroke:#5e9a6a;stroke-width:6"')+P('M-30 0q-14 -46 6 -76h48q20 30 6 76Z','#bfe3f0')+R(-22,-70,8,56,'#fff',4,gl));
mk2('rosen','Rosenstrauch','p',15,150,180,P('M-44 -60h88l-12 60h-64Z','#c46a9b')+R(-50,-70,100,16,'#a5527f',8)+[[-40,-110],[-6,-140],[30,-116],[-26,-84],[14,-92],[44,-80],[-50,-80]].map(([x,y],k)=>E(x,y,16,10,k%2?'#5e9a6a':'#4f8a5c')).join('')+[[-28,-120,'#e63946'],[6,-150,'#ff6f91'],[34,-126,'#e63946'],[-8,-102,'#ff6f91'],[26,-92,'#e63946']].map(([x,y,c])=>C(x,y,15,c)+CL(`M${x-6} ${y-2}q6 -8 12 0q-4 8 -10 4`,dk(c,.25),2.5)).join(''));
mk2('bonsai','Bonsai','p',25,170,150,R(-64,-30,128,30,'#3d7a8c',6)+R(-70,-38,140,12,'#2f6f65',5)+CL('M-6 -36Q-14 -66 10 -80Q30 -92 20 -110M4 -78Q-26 -86 -40 -100','#6b4a2e',9)+[[-46,-104,30,16],[22,-116,34,18],[-4,-124,26,14],[44,-96,24,12]].map(([x,y,a,b])=>E(x,y,a,b,'#4f8a5c')+E(x-4,y-4,a*.6,b*.5,'#73b27a',N)).join('')+E(0,-38,56,6,'#8a5a3b',N));
mk2('palme','Zimmerpalme','p',30,240,310,P('M-40 -76h80l-10 76h-60Z','#e8743b')+R(-46,-86,92,16,'#c65f2c',8)+CL('M0 -84Q4 -160 -6 -230','#8a5a3b',12)+CL('M0 -110h0M-2 -140h0M-4 -170h0M-5 -200h0','#6b4a2e',14)+[[-110,-210,-1],[110,-220,1],[-90,-260,-1],[90,-270,1],[0,-300,0]].map(([x,y,k])=>P(`M-6 -230Q${x*.5} ${y-40} ${x} ${y}Q${x*.6} ${y-6} -6 -222Z`,'#4f9a6a')+CL(`M-6 -228Q${x*.5} ${y-30} ${x} ${y}`,'#3c7d4f',2.5)).join(''));
mk2('kirschbaum','Kirschbaum','p',40,290,355,R(-25,-200,50,200,'#8d5a3b',8)+CL('M0 -150L-40 -210M6 -170L50 -220','#8d5a3b',10)+C(-75,-220,62,'#f7b6d2')+C(75,-220,62,'#f7b6d2')+C(0,-275,74,'#f9c9dc')+[[-90,-230],[-60,-190],[-20,-300],[30,-260],[80,-240],[100,-200],[-40,-260],[10,-220],[60,-300]].map(([x,y])=>petals(5,x,y,6,4,6,'#fff')+C(x,y,3,'#e63946',N)).join('')+P('M-60 -320Q-20 -346 20 -340Q-20 -330 -46 -306Z','#fff',HL));
mk2('pilzgruppe','Pilzgruppe','p',10,150,110,[[-36,0,.8,'#a5683f'],[30,0,.65,'#c08a52'],[0,0,1,'#e63946']].map(([x,y,s,c])=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-16,-52,32,52,'#fff8e7',10)+P('M-48 -48Q0 -124 48 -48Z',c)+(c==='#e63946'?C(-18,-70,7,'#fff',N)+C(14,-80,6,'#fff',N)+C(4,-58,5,'#fff',N):'')}</g>`).join('')+[-60,62].map(x=>CL(`M${x} 0l-6 -18M${x} 0l4 -20M${x} 0l12 -14`,'#5e9a6a',3)).join(''));

/* ---------- Spielsachen, Feste, Musik, Technik ---------- */
mk2('puppe','Puppe','d',15,90,160,R(-26,-88,52,72,'#9b7ad8',18)+P('M-30 -26L30 -26L38 -4H-38Z','#9b7ad8')+R(-22,-14,10,14,'#f5c9a0',4)+R(12,-14,10,14,'#f5c9a0',4)+C(0,-116,28,'#f5c9a0')+P('M-30 -118q0 -34 30 -34t30 34q-10 -16 -30 -16t-30 16Z','#f2b33d')+CL('M-28 -110q-8 24 -4 44M28 -110q8 24 4 44','#f2b33d',8)+C(-9,-116,3.5,'#3b2622',N)+C(9,-116,3.5,'#3b2622',N)+C(-15,-106,4,'#ff8fa3',`${N} opacity=".6"`)+C(15,-106,4,'#ff8fa3',`${N} opacity=".6"`)+P('M-6 -102q6 5 12 0','none','style="fill:none;stroke:#3b2622;stroke-width:2.5"')+R(-26,-70,52,10,'#fff',0,`${N} opacity=".5"`));
mk2('spielauto','Spielzeugauto','d',15,150,85,P('M-66 -20V-44q0 -10 10 -12l24 -4l14 -24h44l18 24l16 4q6 2 6 12V-20Z','#e05a47')+P('M-24 -60l10 -18h22v18ZM14 -60v-18h18l12 18Z','#bfe3f0')+C(-38,-18,16,'#3b3f46')+C(38,-18,16,'#3b3f46')+C(-38,-18,6,'#cfd6dd',N)+C(38,-18,6,'#cfd6dd',N)+R(52,-44,12,8,'#f2d15c',3)+R(-64,-44,8,8,'#fff',2));
mk2('einhorn','Plüsch-Einhorn','d',30,150,160,E(0,-46,48,32,'#fff')+R(-38,-30,14,30,'#fff',7)+R(22,-30,14,30,'#fff',7)+C(34,-92,26,'#fff')+P('M40 -116l10 -38l6 40Z','#f2d15c')+CL('M42 -126l10 -6M44 -136l8 -6','#e8b93a',2)+P('M18 -110q-24 -4 -30 22q-6 22 -26 24q18 -24 10 -40Z','#f49ac1')+P('M10 -104q-20 8 -20 34','none','style="fill:none;stroke:#9b7ad8;stroke-width:8;stroke-linecap:round"')+P('M-46 -56q-24 6 -22 34','none','style="fill:none;stroke:#7cc3f0;stroke-width:10;stroke-linecap:round"')+C(42,-94,4,'#3b2622',N)+C(48,-84,5,'#ff8fa3',`${N} opacity=".6"`));
mk2('kreisel','Kreisel','d',10,90,110,P('M0 -2L-40 -60Q0 -80 40 -60Z','#4fa3e0')+P('M-40 -60Q0 -80 40 -60Q0 -44 -40 -60Z','#e05a47')+P('M-28 -46L0 -2L-12 -50Z','#fff',gl)+R(-5,-98,10,32,'#f2d15c',4)+CL('M-34 -56Q0 -66 34 -56','#f2d15c',4));
mk2('kuerbis','Kürbis','d',15,130,110,E(-26,-44,30,40,'#e8743b')+E(26,-44,30,40,'#e8743b')+E(0,-46,30,44,'#f28c45')+CL('M0 -88q2 -14 10 -18','#5e9a6a',6)+P('M-26 -56l8 -14l8 14ZM10 -56l8 -14l8 14Z','#3b2622',N)+P('M-24 -32q24 16 48 0l-6 8l-6 -6l-6 8l-6 -6l-6 8l-6 -6l-6 6Z','#3b2622',N));
mk2('osterkorb','Osterkorb','d',15,140,120,CL('M-44 -50Q0 -120 44 -50','#c9a97a',8)+P('M-52 -50h104l-12 50h-80Z','#d9a86c')+CL('M-50 -34h100M-46 -18h92','#b5814a',3)+[[-30,-54,'#f49ac1'],[-6,-60,'#7cc3f0'],[18,-56,'#f2d15c'],[36,-50,'#8cc96b']].map(([x,y,c])=>E(x,y,13,17,c)+CL(`M${x-10} ${y-2}q10 6 20 0`,'#fff',2.5)).join('')+P('M-52 -50q10 -10 20 0t20 0t20 0t20 0t24 0','#8cc96b','style="fill:none;stroke:#8cc96b;stroke-width:6"'));
mk2('xylophon','Xylophon','d',20,170,90,R(-74,-30,148,12,'#8a5a3b',5)+['#e05a47','#f2a65a','#f2d15c','#8cc96b','#4fa3e0','#9b7ad8'].map((c,k)=>R(-66+k*22,-54+k*2,18,40-k*4,c,4)+C(-57+k*22,-48+k*2,2.5,'#fff',N)).join('')+CL('M30 -70L70 -96M44 -64L80 -80','#c99a6a',4)+C(70,-96,6,'#e05a47')+C(80,-80,6,'#e05a47')+C(-60,-10,8,'#3b3f46')+C(60,-10,8,'#3b3f46'));
mk2('mikrofon','Mikrofon','d',25,100,230,E(0,-6,40,9,'#2a2a33')+R(-4,-170,8,164,'#4a4a58',3)+CL('M0 -170l18 -20','#4a4a58',6)+rot(40,22,-196,R(12,-228,22,40,'#2a2a33',10)+E(23,-226,14,12,'#9aa3ad')+CL('M14 -232h18M14 -224h18','#6c757d',2)));
mk2('konsole','Spielkonsole','d',30,160,90,R(-56,-40,112,34,'#2a2a33',8)+R(-50,-34,60,4,'#4fa3e0',2,N)+C(40,-24,4,'#7fd3ea',N)+P('M-70 -8q-10 -24 10 -30h34q20 6 10 30q-6 10 -18 0h-18q-12 10 -18 0Z','#e05a47')+P('M14 -8q-10 -24 10 -30h34q20 6 10 30q-6 10 -18 0h-18q-12 10 -18 0Z','#4fa3e0')+CL('M-52 -22h12M-46 -28v12M50 -26h0M56 -20h0','#fff',4));
mk2('plattenspieler','Plattenspieler','d',30,170,100,R(-72,-50,144,46,'#a5683f',8)+R(-72,-50,144,10,'#8a5a3b',6)+E(-14,-50,46,12,'#2a2a33')+E(-14,-50,14,4,'#e05a47',N)+CL('M50 -54L30 -64L6 -56','#cfd6dd',4)+C(50,-54,6,'#9aa3ad')+C(-50,-24,6,'#f2d15c')+C(-30,-24,6,'#f2d15c')+P('M60 -86l4 -10l4 10l-4 4Z','#3b2622',N)+P('M46 -96v-14l10 -2v14','none','style="fill:none;stroke:#3b2622;stroke-width:2.5"'));
mk2('mikroskop','Mikroskop','d',40,120,180,R(-44,-16,88,16,'#2a2a33',6)+CL('M18 -16Q34 -70 6 -110','#4a4a58',12)+R(-30,-62,50,8,'#4a4a58',3)+rot(-24,-6,-112,R(-16,-158,24,80,'#f4f1ea',8)+R(-12,-176,16,22,'#2a2a33',4))+R(-24,-58,18,10,'#9aa3ad',3)+C(28,-92,8,'#9aa3ad'));
mk2('lichterkette','Lichterkette','d',20,320,120,CL('M-150 -110Q0 -10 150 -110','#3b2622',2.5)+Array.from({length:9},(_,k)=>{const t=(k+.5)/9,x=-150+300*t,y=-110+4*100*t*(1-t);return C(x,y+10,8,['#f2d15c','#ff8fa3','#7fd3ea','#8cc96b'][k%4])+C(x,y+10,16,'#fff3b0',`${N} opacity=".3"`)+R(x-4,y-2,8,6,'#4a4a58',2)}).join(''),'h');
mk2('wimpel','Wimpelkette','d',15,320,110,CL('M-150 -100Q0 -40 150 -100','#3b2622',2.5)+Array.from({length:8},(_,k)=>{const t=(k+.5)/8,x=-150+300*t,y=-100+4*60*t*(1-t);return P(`M${f1(x-16)} ${f1(y)}h32l-16 38Z`,PALx[k%10])}).join(''),'h');

/* ---------- Laden & Berufe ---------- */
mk2('einkaufskorb','Einkaufskorb','j',10,140,110,CL('M-40 -60Q0 -120 40 -60','#e05a47',7)+P('M-56 -60h112l-12 60h-88Z','#e05a47')+CL('M-48 -40h96M-44 -20h88M-30 -60v60M-10 -60v60M10 -60v60M30 -60v60','#b5462f',2.5)+C(-26,-66,12,'#e63946')+R(-6,-88,22,30,'#fff',4)+R(-6,-88,22,8,'#4fa3e0',3)+P('M24 -66q10 -20 24 -6','#f2d15c','style="fill:none;stroke:#f2d15c;stroke-width:9;stroke-linecap:round"'));
mk2('schaufensterpuppe','Schaufensterpuppe','j',35,130,340,E(0,-6,40,9,'#4a4a58')+R(-4,-120,8,114,'#4a4a58',3)+P('M-40 -230Q-46 -150 -28 -120H28Q46 -150 40 -230Q20 -246 0 -246Q-20 -246 -40 -230Z','#f49ac1')+P('M-40 -230Q-46 -150 -28 -120H28Q46 -150 40 -230Q20 -246 0 -246Q-20 -246 -40 -230Z','url(#pat-punkte)',N)+P('M-28 -124L28 -124L48 -40H-48Z','#9b7ad8')+R(-10,-268,20,24,'#f2e6d8',6)+E(0,-290,22,26,'#f2e6d8')+P('M-26 -300q4 -28 26 -28t26 28q-10 -12 -26 -12t-26 12Z','#e8b93a'));
mk2('schuhregal','Schuhregal','j',25,190,170,R(-84,-150,168,150,'#c99a6a',6)+[-108,-60].map(y=>R(-80,y,160,8,'#a5683f',3)).join('')+dShoe(-46,-112,'#e05a47')+dShoe(30,-112,'#4fa3e0')+dShoe(-46,-64,'#f2d15c')+dShoe(30,-64,'#9b7ad8')+dShoe(-46,-14,'#2a2a33')+dShoe(30,-14,'#ff8fa3'));
mk2('infusion','Infusionsständer','j',20,120,300,E(0,-6,46,10,'#9aa3ad')+C(-38,-6,7,'#4a4a58')+C(38,-6,7,'#4a4a58')+R(-4,-270,8,264,'#cfd6dd',3)+CL('M-30 -268h60','#cfd6dd',6)+P('M14 -262h28v52q0 14 -14 14t-14 -14Z','#e8f6fb')+R(16,-236,24,30,'#ff8fa3',4,`${N} opacity=".6"`)+CL('M28 -196q4 60 -30 90','#9aa3ad',3)+R(-40,-150,30,40,'#4fa3e0',6)+R(-34,-142,18,16,'#9fe6c0',3,N));
mk2('schulranzen','Schulranzen','j',15,120,130,R(-46,-110,92,106,'#4fa3e0',18)+P('M-46 -76q0 -34 46 -34t46 34v12h-92Z','#3d7ab8')+R(-14,-72,28,18,'#f2d15c',5)+R(-34,-46,68,36,'#3d7ab8',10)+P(STAR(22,-28,9),'#f2d15c',N)+C(-28,-28,6,'#e05a47',N)+R(-40,-6,12,8,'#2a2a33',3)+R(28,-6,12,8,'#2a2a33',3));
mk2('tafel','Tafel','j',30,230,270,CL('M-80 -4L-60 -250M80 -4L60 -250','#a5683f',10)+R(-96,-240,192,140,'#a5683f',8)+R(-86,-230,172,120,'#2f6f65',4)+CL('M-70 -200q10 -14 20 0t20 0M-66 -170h40M-10 -196h50M-10 -178h40','#fff',3)+P(STAR(48,-138,14),'none','style="fill:none;stroke:#f2d15c;stroke-width:3"')+R(-80,-102,160,10,'#8a5a3b',3)+R(-60,-108,22,6,'#fff',2)+R(-30,-108,18,6,'#f49ac1',2));
mk2('werkzeugkiste','Werkzeugkiste','j',15,160,100,R(-66,-60,132,60,'#e05a47',8)+R(-66,-60,132,16,'#c0392b',6)+CL('M-30 -60q0 -26 30 -26t30 26','#4a4a58',7)+R(-10,-46,20,12,'#9aa3ad',3)+CL('M-52 -60l-6 -30M40 -60l14 -28','#9aa3ad',6)+R(-62,-96,10,10,'#f2d15c',2)+R(50,-96,14,10,'#4a4a58',2));
mk2('leiter','Leiter','j',20,130,310,CL('M-40 -2L-26 -300M40 -2L26 -300','#c99a6a',12)+[-40,-90,-140,-190,-240].map((y,k)=>CL(`M${-38+k*2.4} ${y}H${38-k*2.4}`,'#a5683f',9)).join('')+R(-30,-306,60,10,'#e05a47',4));
