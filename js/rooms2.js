/* Neue Orte: Garten, Café draußen, Tierladen, Campingplatz – und neue Sachen dazu */

/* ---------- Boden & Himmel für draußen ---------- */
const grassFloor=(c1='#8cc96b',c2='#7ab95b')=>R(0,FY,1600,360,c1,0,N)+(()=>{_rs=5;let s='';for(let k=0;k<70;k++){const x=rnd()*1600,y=FY+20+rnd()*340;s+=CL(`M${x} ${y}l-6 -14M${x} ${y}l2 -16M${x} ${y}l8 -12`,c2,3)}return s})();
const stoneFloor=(c1='#cfc8bc',c2='#b8b0a2')=>R(0,FY,1600,360,c1,0,N)+`<path d="${Array.from({length:5},(_,r)=>`M0 ${FY+r*76}H1600`+Array.from({length:9},(_,k)=>`M${(k*190+r*95)%1600} ${FY+r*76}v76`).join('')).join('')}" style="fill:none;stroke:${c2};stroke-width:4"/>`;
const hills=(y,c1,c2)=>E(300,y+40,520,150,c1,N)+E(1200,y+60,600,170,c2,N)+E(1700,y+30,400,140,c1,N);
const pine=(x,y,s=1,c='#3c7d4f')=>OB('Tanne',`<g transform="translate(${x} ${y}) scale(${s})">${R(-12,-60,24,60,'#8a5a3b',4)+P('M-80 -50L0 -170L80 -50Z',c)+P('M-66 -120L0 -230L66 -120Z',lt(c,.1))+P('M-50 -190L0 -290L50 -190Z',lt(c,.2))}</g>`,{t:'s'});
const autumnTree=(x,y,s=1,hc=0)=>OB('Herbstbaum',`<g transform="translate(${x} ${y}) scale(${s})">${R(-16,-150,32,150,'#8a5a3b',6)+CL('M0 -120L-50 -190M0 -110L46 -180','#8a5a3b',10)+C(-60,-210,60,'#e8743b')+C(50,-200,56,'#f2b33d')+C(-4,-260,70,'#d9803f')+C(40,-270,40,'#c0392b')+C(-30,-286,10,'#fff',HL)}</g>`,{t:'s',hc});
const palm=(x,y,s=1,hc=0)=>OB('Palme',`<g transform="translate(${x} ${y}) scale(${s})">${P('M-10 0Q-20 -150 10 -300L28 -296Q4 -150 14 0Z','#a5683f')+[[-130,-250],[130,-260],[-100,-340],[110,-340],[0,-380]].map(([a,b])=>P(`M18 -300Q${a/2} ${b-60} ${a} ${b}Q${a/2} ${b-20} 18 -296Z`,'#5e9a6a')).join('')}</g>`,{t:'s',hc});
const kennel=(x,c,nm)=>OB('Hundehütte',P(`M${x} ${FY+20}V${FY-170}L${x+110} ${FY-260}L${x+220} ${FY-170}V${FY+20}Z`,c)+P(`M${x-16} ${FY-164}L${x+110} ${FY-276}L${x+236} ${FY-164}L${x+220} ${FY-150}L${x+110} ${FY-246}L${x} ${FY-150}Z`,dk(c,.3))
 +P(`M${x+50} ${FY+20}V${FY-80}a60 60 0 0 1 120 0V${FY+20}Z`,'#3b2622')+R(x+70,FY-150,80,30,'#fff8ec',8)+`<text x="${x+110}" y="${FY-128}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="#3b2622" class="n">${nm}</text>`,{t:'s',c:1});
const tank=(x,y,w,h,fish,kind=0)=>{const fi=kind===2?'':fish.map(([fx,fy,c])=>OB('Fisch',dFish(x+w*fx,y+h*fy,c))).join('');let s=R(x-10,y-10,w+20,h+20,'#4b5a66',8)+R(x,y,w,h,kind===2?'#e8d9b0':'#7fd3ea',4)+R(x,y,w,h*.18,'#fff',0,`${N} opacity=".25"`);
 if(kind===2)s+=R(x,y+h-40,w,40,'#c9a97a',0,N)+E(x+w*.5,y+h-44,46,26,'#5e9a6a')+E(x+w*.5,y+h-44,30,16,'#73b27a',N)+C(x+w*.5+46,y+h-48,12,'#8cc96b')+CL(`M${x+30} ${y+h-40}q-10 -60 20 -90`,'#4f8a5c',6);
 else{s+=R(x,y+h-26,w,26,'#e8d49a',0,N)+[0.15,0.4,0.75].map((t,k)=>CL(`M${x+w*t} ${y+h-20}q${k%2?-16:16} -40 0 -${60+k*16}q${k%2?16:-16} -30 4 -60`,'#4f8a5c',7)).join('')
  +[0,1,2,3].map(k=>C(x+w*.85,y+h*.7-k*24,5+k%2*2,'#fff',`${N} opacity=".6"`)).join('')}
 return OB('Aquarium',s+R(x,y,w,h,'none',4)+R(x-14,y-22,w+28,14,'#2a2a33',4),{t:'s',c:1,z:[[x,x+w,y+h-8,h-10]]})+fi};

Object.assign(RM,{
 garten:()=>sky('skg','#8fd3f0','#e3f6fb')+sun(1380,120)+cloud(400,120,.8)+cloud(900,80,.6)+hills(560,'#a5d98a','#98d07e')
  +R(0,40,130,FY,'#f2c38b')+CL(Array.from({length:26},(_,k)=>`M0 ${60+k*22}H128`).join(''),'#e2b07a',2)+OB('Tür',R(20,260,90,380,'#2f7d8c',6)+C(96,460,7,'#f2b33d'),{t:'s'})
  +R(130,FY-170,1470,12,'#fff8ec',3)+R(130,FY-100,1470,12,'#fff8ec',3)+Array.from({length:49},(_,k)=>P(`M${140+k*30} ${FY}v-200l10 -14l10 14v200z`,'#fff8ec')).join('')
  +OB('Gartenhaus',`<g transform="translate(560 ${FY+10})">${R(-150,-250,300,250,'#a5683f',4)+CL('M-150 -200H150M-150 -150H150M-150 -100H150M-150 -50H150','#8a5a3b',3)+P('M-180 -240L0 -340L180 -240Z','#5e9a6a')+R(-50,-170,100,170,'#6b4128',4)+C(30,-90,7,'#f2b33d')+R(80,-200,50,50,'#bfe3f0',4)}</g>`,{t:'s',c:1})
  +OB('Apfelbaum',tree(1260,FY+20,1.6,'#5e9a6a','#73b27a'),{t:'s',c:1})+[[1200,300],[1290,340],[1330,270],[1240,250]].map(([x,d])=>OB('Apfel',C(x,FY-d,10,'#e05a47'))).join('')
  +OB('Baumschaukel',CL(`M1160 ${FY-180}V${FY-60}M1240 ${FY-180}V${FY-60}`,'#8a5a3b',3)+R(1150,FY-62,100,16,'#e8743b',4),{t:'s'})
  +OB('Vogelhaus',R(900,FY-260,12,280,'#8a5a3b')+P(`M850 ${FY-260}l56 -50l56 50Z`,'#e05a47')+R(862,FY-262,88,70,'#f2d15c',4)+C(906,FY-226,14,'#3b2622',N),{t:'s'})
  +grassFloor()+[[300,760],[420,820],[540,880],[660,950]].map(([x,y])=>OB('Trittstein',E(x,y,56,22,'#d8cfc0'),{t:'f'})).join('')+OB('Teich',E(1100,880,140,40,'#7fd3ea')+E(1100,876,120,30,'#a5e1f0',N)+C(1060,872,6,'#fff',HL),{t:'f'}),
 draussen:()=>sky('skd','#f6c99a','#fdeacb')+C(1300,150,60,'#ffd84d')+autumnTree(260,600,1.1,'-400,-400,2400,840')+autumnTree(900,560,.9,'-400,-400,2400,840')+autumnTree(1450,600,1.2,'-400,-400,2400,840')
  +R(0,0,1600,40,'#2f6f65',0,N)+Array.from({length:16},(_,k)=>P(`M${k*100} 40h100v30a50 50 0 0 1 -100 0Z`,k%2?'#fff8ec':'#2f6f65')).join('')
  +R(0,440,1600,200,'#c96a4a',0,N)+CL(Array.from({length:8},(_,r)=>`M0 ${465+r*25}H1600`+Array.from({length:17},(_,k)=>`M${k*100+(r%2)*50} ${440+r*25}v25`).join('')).join(''),'#a85a3c',3)+R(-10,430,1620,22,'#b8b0a2',4)
  +[[180,6],[700,4],[1200,7]].map(([x,n])=>OB('Efeu',Array.from({length:n},(_,k)=>CL(`M${x+k*24} 440q${k%2?16:-16} 60 ${k%2?-6:6} ${110+k*8}`,'#4f8a5c',4)+E(x+k*24+(k%2?6:-6),500+k*8,12,8,'#5e9a6a')).join(''),{t:'h'})).join('')
  +OB('Bank',`<g transform="translate(560 ${FY+10})">${R(-130,-70,260,16,'#a5683f',4)+R(-130,-120,260,16,'#a5683f',4)+R(-130,-96,260,16,'#a5683f',4)+R(-120,-54,16,54,'#4b5a66')+R(104,-54,16,54,'#4b5a66')}</g>`,{t:'s'})
  +OB('Straßenlaterne',`<g transform="translate(1050 ${FY+20})">${R(-10,-420,20,420,'#3b3f46',4)+R(-34,-470,68,60,'#3b3f46',8)+R(-24,-460,48,40,'#fff3b0',6)+C(0,-440,60,'#fff3b0',`${N} opacity=".25" pointer-events="none"`)+R(-24,-20,48,20,'#3b3f46',4)}</g>`,{t:'s'})
  +OB('Mülltonne',`<g transform="translate(200 ${FY+20})">${P('M-40 0l-8 -150h96l-8 150Z','#2f8a4f')+R(-52,-164,104,20,'#256f3f',6)+CL('M-20 -130v110M0 -130v110M20 -130v110','#256f3f',3)}</g>`,{t:'s'})
  +stoneFloor('#c9c2b8','#b0a89a')+E(800,860,80,28,'#8a8f96')+E(800,860,64,20,'#7a7f86',N)+CL('M752 860h96M776 846v28M824 846v28','#6c7178',3)+dLeaves(0,1600,440,640,10,4),
 tierladen:()=>wallC('#e3f2e6')+dPaws(0,1600,280,420,'#5e9a6a')+R(0,0,1600,110,'#5e9a6a',0,N)+Array.from({length:16},(_,k)=>P(`M${k*100} 110h100v26a50 50 0 0 1 -100 0Z`,k%2?'#fff8ec':'#5e9a6a')).join('')
  +sign(560,150,480,'Tierladen','#5e9a6a')+OB('Pfote',`<g transform="translate(610 190)">${E(0,0,14,11,'#e8743b',N)+C(-13,-15,6,'#e8743b',N)+C(-4,-20,6,'#e8743b',N)+C(6,-20,6,'#e8743b',N)+C(14,-14,6,'#e8743b',N)}</g>`,{t:'h'})
  +[0,1,2].map(r=>dShelf(150,260+r*130,390,r===0?[x=>dCan(x,260,'#e05a47'),x=>dCan(x,260,'#4fa3e0'),x=>dCan(x,260,'#f2b33d'),x=>dCan(x,260,'#e05a47'),x=>dCan(x,260,'#8cc96b'),x=>dCan(x,260,'#4fa3e0')]:r===1?[x=>dBox(x,390,'#e8743b',70,70)+`<text x="${x}" y="370" text-anchor="middle" font-family="Fredoka" font-size="14" fill="#fff" class="n">Hund</text>`,x=>dBox(x,390,'#c46a9b',70,70)+`<text x="${x}" y="370" text-anchor="middle" font-family="Fredoka" font-size="14" fill="#fff" class="n">Katze</text>`,x=>dBox(x,390,'#5ec7c2',70,70)+`<text x="${x}" y="370" text-anchor="middle" font-family="Fredoka" font-size="14" fill="#fff" class="n">Vogel</text>`,x=>dBox(x,390,'#f2b33d',70,60)]:[x=>dJar(x,520,'#f2b33d',50),x=>dJar(x,520,'#d39a68',50),x=>dJar(x,520,'#8cc96b',50),x=>dJar(x,520,'#e05a47',50)])).join('')
  +mv(-80,OB('Käfigregal',R(1100,240,440,FY-220,'#c9a97a',8)+[0,1].map(r=>[0,1].map(k=>R(1120+k*210,260+r*190,190,170,'#fff8ec',6)+CL(Array.from({length:9},(_,j)=>`M${1130+k*210+j*20} ${265+r*190}v160`).join(''),'#9aa3ad',3)).join('')).join(''),{t:'s',c:1,z:[[1100,1540,240],[1120,1310,424],[1330,1520,424],[1120,1310,616],[1330,1520,616]]})
  +dBird(1200,420,'#4fa3e0')+dBird(1250,410,'#f2d15c')+OB('Meerschweinchen',E(1440,402,28,20,'#e8b07c')+C(1460,392,4,'#3b2622',N))+OB('Ball',C(1215,600,26,'#fff')+C(1215,600,18,'#e05a47'))+OB('Laufrad',C(1430,590,32,'none','style="fill:none;stroke:#9aa3ad;stroke-width:6"'))+OB('Hamster',E(1460,612,24,16,'#c98b5a')))
  +OB('Leinen-Leiste',R(560,300,480,12,'#8a5a3b',4),{t:'h'})+[[620,'#e05a47'],[720,'#4fa3e0'],[820,'#8cc96b'],[920,'#f2b33d'],[1000,'#c46a9b']].map(([x,c])=>OB('Leine',CL(`M${x} 312v100q0 30 -20 40`,c,6)+R(x-8,312,16,14,'#9aa3ad',3),{t:'h'})).join('')
  +dBasket(760,FY+30,180,'#d39a68',C(700,FY-20,20,'#e05a47')+C(750,FY-26,22,'#f2d15c')+R(780,FY-40,50,18,'#4fa3e0',9)+C(830,FY-18,18,'#8cc96b'))+base('#5e9a6a')+tileFloor('#f1efe6','#dedad0',110),
 aquarien:()=>wallC('#1f4a5c')+[0,1,2,3,4,5,6,7].map(k=>C(100+k*200,60,40,'#7fd3ea',`${N} opacity=".08"`)).join('')
  +`<g transform="translate(800 330) scale(.86) translate(-800 -330)">${'' +tank(80,90,420,220,[[.3,.4,'#f2a65a'],[.6,.6,'#ff6f91'],[.4,.75,'#f2d15c']])+tank(590,90,420,220,[[.25,.5,'#4fa3e0'],[.7,.35,'#f2a65a'],[.5,.7,'#c46a9b']])+tank(1100,90,420,220,[[.3,.3,'#8cc96b'],[.6,.55,'#f2d15c']])
  +tank(80,380,620,200,[],2)+tank(800,380,720,200,[[.15,.4,'#ff6f91'],[.35,.6,'#f2a65a'],[.55,.35,'#4fa3e0'],[.75,.65,'#f2d15c'],[.9,.45,'#e05a47']])}</g>`
  +R(0,590,1600,50,'#2a2a33',0,N)+sign(620,10,360,'Aquarium','#1f4a5c','#d9f3f8')+tileFloor('#2d5566','#264a59',120),
 tierpension:()=>wallC('#fbe3c6')+dPaws(0,1600,40,300,'#c08a52')+dado(FY-120,'#f2c38b','#d9a05b')
  +kennel(170,'#e8743b','Bello')+kennel(440,'#4fa3e0','Luna')+kennel(710,'#8cc96b','Max')
  +winO(974,74,332,212,'#8a5a3b','tag','',f=>R(960,60,360,240,f,8)+R(974,74,332,212,'#bfe3f0',4)+P('M974 286L1060 200L1130 250L1200 180L1306 286Z','#8cc96b',N)+CL('M1140 74V286M974 180H1306',f,8))
  +[[980,360],[1160,430],[1310,330],[1310,170]].map(([x,y])=>OB('Kletterbrett',R(x,y,160,24,'#c08a52',6)+R(x+10,y+24,14,14,'#8a5a3b',2),{t:'h',z:[[x,x+160,y]]})).join('')+OB('Kratzsäule',R(1370,170,20,FY-150,'#d9b58a')+CL(Array.from({length:22},(_,k)=>`M1370 ${190+k*20}l20 8`).join(''),'#b8956a',2),{t:'s'})
  +dCat(1060,360,'#f2a65a')+dCat(1370,330,'#9aa3ad')+dCat(1250,430,'#3b3f46')+woodFloor('#e8c08e','#d4a874')+OB('Futternapf',E(1100,FY+20,46,12,'#e05a47')+E(1100,FY+14,34,7,'#a5683f',N),{t:'s'})+OB('Wassernapf',E(1220,FY+20,46,12,'#4fa3e0')+E(1220,FY+14,34,7,'#7fd3ea',N),{t:'s'}),
 hundewiese:()=>sky('skh','#8fd3f0','#e3f6fb')+sun(260,130)+cloud(800,100,.7)+skyline(560)+R(0,520,1600,120,'#b8b0a2',0,N)+railing(470,'#fff8ec')
  +[[180,'#e8743b'],[1450,'#4fa3e0']].map(([x,c])=>OB('Baumkübel',`<g transform="translate(${x} ${FY+30})">${R(-80,-70,160,70,c,6)+tree(0,-60,.8,'#5e9a6a','#73b27a')}</g>`,{t:'s',c:1})).join('')
  +OB('Hundehütte',`<g transform="translate(700 ${FY+20})">${P('M-120 0V-150L0 -240L120 -150V0Z','#a5683f')+P('M-136 -144L0 -256L136 -144L120 -130L0 -226L-120 -130Z','#c9573f')+P('M-50 0V-70a50 50 0 0 1 100 0V0Z','#3b2622')+R(-40,-150,80,28,'#fff8ec',6)+`<text x="0" y="-129" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="#3b2622" class="n">Wuff</text>`}</g>`,{t:'s',c:1})
  +grassFloor('#9ad17a','#86bf66')+[[1050,'#e05a47'],[1250,'#f2d15c']].map(([x,c])=>OB('Sprungreifen',CL(`M${x-70} 900V820a70 70 0 0 1 140 0V900`,c,14),{t:'s'})).join('')+OB('Hürde',CL('M400 760h200','#4fa3e0',12)+CL('M420 760v60M580 760v60','#fff',8),{t:'s'}),
 camper:()=>sky('skc','#7fcbef','#e3f6fb')+sun(1400,110)+hills(520,'#b8d98a','#a5cf7a')+palm(120,800,1,'-400,0,460,1000')+palm(1520,800,.9,'1540,0,460,1000')
  +R(0,800,1600,200,'#d9c9a3',0,N)+(()=>{_rs=8;let s='';for(let k=0;k<40;k++)s+=E(rnd()*1600,820+rnd()*170,6,4,'#c4b28a',N);return s})()
  +R(60,90,1480,720,'#5ec7c2',70)+R(60,748,1480,30,'#e8743b',0,N)+R(60,778,1480,14,'#f2d15c',0,N)+R(60,90,1480,720,'none',70)
  +R(140,150,1320,590,'#fff3e0',20)+R(140,150,1320,590,'url(#pat-wand2)',20,N)+R(140,FY,1320,100,'#d39a68',0,N)+CL('M140 672H1460M140 706H1460','#b8875a',3)
  +R(140,150,1320,590,'none',20)+win(560,220,380,200,'#fff8ec','tag','#ff8fa3')+OB('Hängeschrank',R(1080,170,360,110,'#fff8ec',10)+CL('M1260 170v110','#3b2622',3)+C(1240,226,6,'#c9a97a')+C(1280,226,6,'#c9a97a'),{t:'h',c:1})
  +OB('Küchenzeile',R(1080,450,360,190,'#fff8ec',8)+R(1060,440,400,20,'#c9a97a',6)+R(1120,470,120,60,'#cfd6dd',6)+E(1180,500,40,16,'#9aa3ad')+CL('M1206 470l14 -30','#9aa3ad',6)+C(1330,452,20,'#3b3f46')+C(1400,452,20,'#3b3f46')+R(1100,550,150,80,'#f2c38b',6)+R(1270,550,150,80,'#f2c38b',6),{t:'s',c:1,z:[[1060,1460,442]]})
  +dPlantS(760,428,'#e8743b',.4)+OB('Lampe',C(300,330,40,'#fff3b0',`${N} opacity=".25" pointer-events="none"`)+lampH(300,90,'#e8743b'),{t:'h'})
  +C(340,860,74,'#3b3f46')+C(340,860,30,'#cfd6dd')+C(1260,860,74,'#3b3f46')+C(1260,860,30,'#cfd6dd')+OB('Trittstufe',R(0,800,60,20,'#9aa3ad',4)),
 zeltplatz:()=>sky('skz','#f7b98a','#fde3c8')+C(1180,300,80,'#ffd84d')+P('M0 560L260 300L480 520L760 260L1060 540L1300 340L1600 560V640H0Z','#9aa3c9',N)+P('M700 320L760 260L820 320L790 310L760 330L730 310Z','#fff',N)
  +R(1000,560,600,80,'#7fd3ea',0,N)+E(1300,600,200,10,'#fff',`${N} opacity=".4"`)
  +[0,1,2,3,4,5].map(k=>pine(60+k*150,FY+10,.8+(k%3)*.15,k%2?'#3c7d4f':'#4f8a5c')).join('')
  +OB('Steg',`<g transform="translate(1250 ${FY+30})">${R(-200,-50,400,24,'#a5683f',4)+[-180,-90,0,90,180].map(x=>R(x-8,-26,16,60,'#8a5a3b')).join('')}</g>`,{t:'s',c:1,z:[[1050,1450,FY-20]]})+OB('Segelboot',`<g transform="translate(1250 ${FY+30})">${P('M-60 -50q60 30 120 0l-10 -40h-100Z','#e05a47')+R(-4,-150,8,100,'#8a5a3b')+P('M0 -150l60 40l-60 10Z','#fff8ec')}</g>`)
  +grassFloor('#8fc46b','#7ab35a')+P(`M300 ${FY}Q500 ${FY+80} 420 1000H640Q700 ${FY+80} 520 ${FY}Z`,'#d9c9a3',N)
});

/* ---------- neue Gebäude ---------- */
BUILD.find(b=>b.id==='haus').floors.find(f=>f.id==='eg').rooms.push('garten');
BUILD.find(b=>b.id==='cafe').floors.find(f=>f.id==='eg').rooms.push('draussen');
[{id:'tiere',name:'Tierladen',wall:'#e3f2e6',roof:'#5e9a6a',floors:[
  {id:'eg',name:'Tierladen',rooms:['tierladen','aquarien']},
  {id:'og1',name:'Tierpension',rooms:['tierpension']},
  {id:'dach',name:'Hundewiese',rooms:['hundewiese']}]},
 {id:'camping',name:'Campingplatz',wall:'#5ec7c2',roof:'#e8743b',floors:[
  {id:'eg',name:'Wohnmobil & Zelte',rooms:['camper','zeltplatz']}]}
].forEach(b=>{BUILD.push(b);BMAP[b.id]=b;b.floors.forEach(f=>f.key=b.id+':'+f.id)});

/* ---------- neue Sachen ---------- */
CAT.g='Garten & Camping';
const NEW_IT=[
 // Tiere
 ['hundekorb','Hundekorb','t',0,260,110,E(0,-40,124,40,'#c96a4a')+E(0,-52,100,26,'#f2c38b')+E(0,-56,84,18,'#fbe3c6',N)+P('M-124 -40q0 40 124 40t124 -40v-14q-4 44 -124 44t-124 -44Z','#a85a3c')+[-80,-40,0,40,80].map(x=>C(x,-22,4,'#fff',`${N} opacity=".6"`)).join('')],
 ['katzenbaum','Kratzbaum','t',40,230,380,R(-100,-14,200,14,'#c9a97a',6)+R(-70,-260,26,250,'#d9b58a')+R(40,-170,26,160,'#d9b58a')+CL(Array.from({length:12},(_,k)=>`M-70 ${-30-k*20}l26 8`).join('')+Array.from({length:7},(_,k)=>`M40 ${-30-k*20}l26 8`).join(''),'#b8956a',2)+R(-110,-196,140,22,'#c46a9b',8)+R(10,-196,110,22,'#c46a9b',8)+R(-100,-290,120,30,'#c46a9b',12)+P('M-90 -290v-40a50 50 0 0 1 100 0v40Z','#c46a9b')+C(-40,-316,22,'#7a3f63')+CL('M100 -174v50','#3b2622',2)+C(100,-114,12,'#f2d15c')],
 ['napf','Futternapf','t',0,140,60,P('M-56 -44h112l-14 44h-84Z','#e05a47')+E(0,-44,56,12,'#c0392b')+[[-26,-48],[-6,-50],[14,-47],[30,-49],[-16,-44],[4,-44]].map(([x,y])=>C(x,y,6,'#a5683f',N)).join('')+R(-30,-28,60,12,'#fff',4,`${N} opacity=".5"`)],
 ['vogelkaefig','Vogelkäfig','t',35,170,330,R(-6,-160,12,160,'#9aa3ad')+E(0,-4,50,10,'#9aa3ad')+`<g transform="translate(0 -160)">${dCage(0,0,CL('M-40 -40H40','#8a5a3b',6)+`<g transform="translate(-4 -40)">${dBird(0,0,'#5ec7c2')}</g>`)}</g>`],
 ['hamsterkaefig','Hamsterkäfig','t',30,240,160,R(-110,-40,220,40,'#4fa3e0',8)+P('M-110 -40v-90q0 -20 20 -20h180q20 0 20 20v90','#fff',`opacity=".25"`)+CL('M-110 -40v-90q0 -20 20 -20h180q20 0 20 20v90'+Array.from({length:10},(_,k)=>`M${-90+k*20} -150v110`).join(''),'#9aa3ad',3)+C(50,-86,40,'none','style="fill:none;stroke:#f2b33d;stroke-width:8"')+CL('M50 -86l-30 -26M50 -86l40 0M50 -86l-10 38','#f2b33d',3)+E(-50,-60,30,22,'#e8b07c')+C(-32,-70,4,'#3b2622',N)+E(-60,-80,8,6,'#e8b07c')],
 ['fischglas','Goldfischglas','t',25,160,170,P('M-40 -160h80q46 40 46 86t-86 74q-86 -26 -86 -74t46 -86Z','#bfe8f5')+P('M-80 -80h160q0 70 -80 80q-80 -10 -80 -80Z','#7fd3ea',`${N} opacity=".7"`)+dFish(-10,-60,'#f2a65a')+dFish(26,-90,'#e8743b')+C(-30,-120,6,'#fff',`${N} opacity=".7"`)+C(-20,-140,4,'#fff',`${N} opacity=".7"`)+E(0,-160,42,8,'#9fd9ec')],
 ['papagei','Papagei','t',60,170,300,R(-6,-200,12,200,'#8a5a3b')+E(0,-4,46,10,'#8a5a3b')+R(-70,-206,140,14,'#a5683f',6)+E(0,-256,30,46,'#e05a47')+C(6,-298,24,'#e05a47')+P('M26 -304q20 4 14 26q-10 -6 -18 -8Z','#f2d15c')+C(12,-302,8,'#fff')+C(14,-302,4,'#3b2622',N)+P('M-24 -270q-20 40 -6 90l24 -50Z','#4fa3e0')+P('M-10 -214l-8 50l14 -2l6 -48Z','#5e9a6a')],
 ['schildkroete','Schildkröte','t',20,160,80,E(56,-24,22,16,'#8cc96b')+C(70,-30,3,'#3b2622',N)+E(-40,-8,14,10,'#8cc96b')+E(30,-8,14,10,'#8cc96b')+P('M-66 -16q0 -60 66 -60t66 60Z','#5e9a6a')+P('M-30 -50l16 -16h28l16 16l-16 16h-28Z','#4f8a5c',N)+R(-70,-20,140,10,'#a5d98a',5)],
 ['welpe','Welpe','t',40,140,150,E(0,-50,44,34,'#e8c08e')+C(30,-96,32,'#e8c08e')+E(4,-100,12,24,'#a5683f',`transform="rotate(20 4 -100)"`)+E(56,-96,12,22,'#a5683f',`transform="rotate(-20 56 -96)"`)+C(22,-100,5,'#3b2622',N)+C(42,-100,5,'#3b2622',N)+E(34,-84,7,5,'#3b2622',N)+P('M30 -74q4 10 8 0','#e05a47')+R(-30,-20,16,20,'#e8c08e',6)+R(14,-20,16,20,'#e8c08e',6)+CL('M-40 -60q-24 -20 -14 -40','#e8c08e',10)+R(4,-70,52,8,'#e05a47',4)],
 ['igel','Igel','t',25,130,80,P('M-56 -6q-6 -56 40 -64q60 -6 70 50l-6 20Z','#8a5a3b')+CL('M-46 -40l-12 -14M-30 -56l-6 -18M-10 -64l0 -18M10 -64l8 -16M30 -56l14 -12','#6b4128',4)+P('M40 -36q30 6 32 26h-40Z','#e8c08e')+C(70,-12,5,'#3b2622',N)+C(52,-24,3,'#3b2622',N)],
 // Garten & Camping
 ['zelt','Zelt','g',30,380,250,P('M-180 0L-20 -240L160 0Z','#e8743b')+P('M-20 -240L160 0L190 0L20 -230Z','#c4572c')+P('M-60 0L-20 -170L20 0Z','#3b2622')+CL('M-20 -240l-10 -20M-180 0l-14 10M160 0l20 10','#8a5a3b',4)+P('M-20 -170L20 0h-10L-20 -150Z','#f2b33d')],
 ['lagerfeuer','Lagerfeuer','g',0,200,180,[-60,-30,0,30,60].map(x=>C(x,-10,16,'#9aa3ad')).join('')+R(-60,-30,120,22,'#8a5a3b',10)+P('M-40 -26q-10 -80 40 -150q10 70 40 80q20 40 0 70Z','#e8743b')+P('M-20 -26q0 -50 20 -90q14 50 30 60q0 20 -10 30Z','#f2d15c')+C(0,-80,90,'#ffd23f',`${N} opacity=".18"`)],
 ['grill','Grill','g',25,170,200,CL('M-40 0L0 -110L40 0M0 -110V0','#3b3f46',8)+P('M-66 -120h132q0 60 -66 60t-66 -60Z','#e05a47')+CL('M-60 -124H60','#9aa3ad',5)+E(-24,-132,20,8,'#a5683f')+E(20,-132,22,8,'#c0392b')+CL('M-30 -150q-10 -20 6 -40M10 -150q-10 -20 6 -40','#cfd6dd',4)],
 ['campingstuhl','Campingstuhl','g',15,150,170,CL('M-50 0L40 -100M50 0L-40 -100','#3b3f46',7)+P('M-56 -150h112l-12 70h-88Z','#4fa3e0')+R(-56,-96,112,24,'#3d8ad0',6)+CL('M-56 -100h-16M56 -100h16','#3b3f46',7)],
 ['kuehlbox','Kühlbox','g',15,170,120,R(-76,-96,152,96,'#4fa3e0',12)+R(-80,-110,160,24,'#fff',10)+CL('M-50 -110q50 -40 100 0','#3b3f46',6)+R(-60,-70,120,10,'#fff',4,`${N} opacity=".5"`)],
 ['laterne','Laterne','g',15,90,160,CL('M-20 -140q20 -30 40 0','#3b3f46',5)+R(-30,-140,60,16,'#3b3f46',4)+R(-26,-124,52,94,'#fff3b0',6)+P('M0 -100q12 18 0 34q-12 -16 0 -34Z','#e8743b')+R(-34,-34,68,20,'#3b3f46',6)+C(0,-80,60,'#fff3b0',`${N} opacity=".2"`)],
 ['pylone','Leitkegel','g',5,100,130,P('M-30 -10L-8 -124h16L30 -10Z','#e8743b')+R(-18,-80,36,14,'#fff',0,N)+R(-46,-12,92,12,'#e8743b',4)],
 ['gartenzwerg','Gartenzwerg','g',20,100,170,P('M-26 -86L0 -170L26 -86Z','#e05a47')+C(0,-76,22,'#f5c9a0')+P('M-22 -70q22 50 44 0q0 40 -22 48q-22 -8 -22 -48Z','#fff')+P('M-34 -10q0 -40 34 -46q34 6 34 46Z','#4fa3e0')+R(-30,-12,60,12,'#8a5a3b',4)+C(-7,-80,3,'#3b2622',N)+C(7,-80,3,'#3b2622',N)+C(0,-72,5,'#f2a0a0',N)],
 ['liegestuhl','Liegestuhl','g',30,260,150,CL('M-110 0L60 -130M110 0L-20 -70','#a5683f',8)+P('M-90 -18L40 -126L64 -110L-70 -4Z','#f2d15c')+P('M-74 -30L-50 -50L-40 -36L-64 -16Z','#e05a47',N)+P('M-30 -64L-6 -84L4 -70L-20 -50Z','#e05a47',N)+P('M14 -100L36 -118L46 -104L24 -86Z','#e05a47',N)],
 ['sonnenschirm','Sonnenschirm','g',30,300,330,R(-5,-300,10,300,'#a5683f')+E(0,-4,40,8,'#3b3f46')+P('M-140 -250Q0 -360 140 -250Z','#ff6f91')+P('M-70 -250Q-50 -300 0 -305Q-30 -290 -26 -250Z','#fff',N)+P('M26 -250Q30 -290 0 -305Q50 -300 70 -250Z','#fff',N)+P('M-140 -250Q0 -360 140 -250Z','none')],
 ['giesskanne','Gießkanne','g',5,160,110,P('M-50 -90h80v90h-80Z','#5ec7c2')+CL('M30 -40l36 -40','#3b2622',14)+CL('M30 -40l36 -40','#5ec7c2',8)+P('M60 -92l18 -8l6 18l-18 6Z','#5ec7c2')+CL('M-50 -80q-36 10 -20 50','#3b2622',8)+CL('M-50 -80q-36 10 -20 50','#5ec7c2',4)+R(-44,-60,68,10,'#fff',4,`${N} opacity=".5"`)],
 ['vogelhaus','Vogelhaus','g',20,140,300,R(-6,-180,12,180,'#8a5a3b')+P('M-60 -200L0 -260L60 -200Z','#e05a47')+R(-48,-204,96,70,'#f2d15c',4)+C(0,-174,14,'#3b2622',N)+R(-30,-140,60,10,'#8a5a3b',3)+`<g transform="translate(30 -264)">${dBird(0,0,'#4fa3e0')}</g>`],
 ['parkbank','Parkbank','g',20,300,160,R(-140,-110,280,18,'#a5683f',6)+R(-140,-84,280,18,'#a5683f',6)+R(-140,-58,280,22,'#b5734a',6)+CL('M-120 -36V0M120 -36V0M-120 -110V-36M120 -110V-36','#3b3f46',8)],
 ['muelleimer','Mülleimer','g',5,100,150,P('M-36 0l-6 -120h84l-6 120Z','#5e9a6a')+R(-44,-132,88,18,'#4f8a5c',6)+CL('M-16 -100v80M0 -100v80M16 -100v80','#4f8a5c',3)],
 ['schaukel','Schaukel','g',80,320,330,CL('M-140 0L-100 -320M140 0L100 -320M-110 -310H110','#e05a47',14)+CL('M-50 -310V-80M50 -310V-80','#3b2622',3)+R(-64,-84,128,18,'#f2d15c',6)],
 // Café
 ['cappuccino','Cappuccino','e',5,110,90,E(0,-6,50,10,'#fff')+P('M-36 -60h72q-6 54 -36 54t-36 -54Z','#fff')+E(0,-60,36,9,'#c08a52')+P(HEART(0,-60,8),'#fff8ec',N)+CL('M36 -48q20 0 16 18t-20 10','#3b2622',4)],
 ['zimtschnecke','Zimtschnecke','e',5,110,70,E(0,-30,50,30,'#d9a05b')+`<path d="M0 -30m-6 0a6 6 0 1 1 12 0a14 14 0 1 1 -28 0a22 22 0 1 1 44 0a30 30 0 1 1 -60 0" style="fill:none;stroke:#8a5a3b;stroke-width:4"/>`+P('M-30 -50q30 -10 60 0','none','style="fill:none;stroke:#fff;stroke-width:5"')],
 ['donut','Donut','e',5,100,60,E(0,-26,46,26,'#e8b07c')+E(0,-30,40,20,'#ff8fa3',N)+E(0,-30,12,7,'#3b2622',`${N} opacity=".5"`)+[[-24,-36,'#fff'],[16,-40,'#f2d15c'],[22,-24,'#4fa3e0'],[-18,-22,'#8cc96b']].map(([x,y,c])=>R(x,y,8,4,c,2,N)).join('')],
 ['tortenstaender','Tortenständer','e',25,170,190,E(0,-6,40,8,'#cfd6dd')+R(-6,-110,12,104,'#cfd6dd')+E(0,-110,76,12,'#e6e9ec')+R(-56,-176,112,64,'#ffc2d1',10)+R(-56,-176,112,16,'#fff',8)+[-36,-12,12,36].map(x=>C(x,-180,7,'#e05a47')).join('')]
];
NEW_IT.forEach(a=>{IT.push(a);ITEM[a[0]]={id:a[0],name:a[1],cat:a[2],price:a[3],w:a[4],h:a[5],svg:a[6],flat:a[7]==='f',hang:a[7]==='h'}});

/* Erste Einrichtung der neuen Etagen */
Object.assign(DEF,{
 'tiere:eg':[['i','hundekorb',600,900],['i','welpe',620,880],['i','katzenbaum',330,800],['i','napf',900,920],['i','fischglas',2400,760],['i','schildkroete',2900,900],['c','lina',1210,700]],
 'tiere:og1':[['i','hundekorb',400,900],['i','napf',800,900],['i','welpe',420,890,-1],['i','katze',1300,900],['c','emil',1000,940]],
 'tiere:dach':[['i','hund',500,880],['i','napf',900,900],['i','ball',1200,940]],
 'camping:eg':[['i','sitzsack',400,720],['i','tisch',800,720],['i','stuhl',680,730],['i','teddy',360,660,1,.7],['i','zelt',2100,860],['i','lagerfeuer',2600,900],['i','campingstuhl',2800,880,-1],['i','campingstuhl',2420,900],['i','laterne',1900,900],['i','kuehlbox',3000,920],['c','noah',2700,960],['i','grill',1450,930]]
});
DEF['haus:eg'].push(['i','liegestuhl',5150,880],['i','gartenzwerg',5650,900],['i','giesskanne',4980,950],['i','vogelhaus',5950,760]);
DEF['cafe:eg'].push(['i','tisch',3700,880],['i','cappuccino',3660,742],['i','zimtschnecke',3750,744],['i','hocker',3560,900],['i','hocker',3840,900],['i','muelleimer',3300,760]);
