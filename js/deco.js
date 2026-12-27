/* Deko, die fest zu den Räumen gehört: volle Regale, Pflanzen, Bilder, Teppiche.
   Kleine Sachen: x = Mitte, y = Unterkante. */
let _rs=7;const rnd=()=>(_rs=(_rs*16807)%2147483647)/2147483647;
const PALx=['#e05a47','#f2b33d','#4fa3e0','#5e9a6a','#c46a9b','#e8743b','#6a7fc4','#5ec7c2','#ff8fa3','#f2d15c'];
const pc=k=>PALx[k%PALx.length];

const dJar=(x,y,c,h=46)=>OB('Glas',R(x-18,y-h,36,h,'#eaf5f8',9)+R(x-15,y-h*.62,30,h*.58,c,6,N)+R(x-20,y-h-10,40,13,dk(c,.25),4)+R(x-12,y-h+6,5,h-16,'#fff',2,HL));
const dMug=(x,y,c)=>OB('Tasse',`<path d="M${x+12} ${y-28}q18 0 18 12t-18 12" style="fill:none;stroke:#3b2622;stroke-width:9"/><path d="M${x+12} ${y-28}q18 0 18 12t-18 12" style="fill:none;stroke:${c};stroke-width:4"/>`+R(x-16,y-36,32,36,c,6)+R(x-11,y-30,6,22,'#fff',3,HL));
const dPlantS=(x,y,c='#e8743b',s=.42)=>plantFix(x,y,s*.5,2,c);
const dVase=(x,y,c,f='#ff6f91')=>OB('Vase',CL(`M${x} ${y-40}L${x-14} ${y-86}M${x} ${y-40}L${x+2} ${y-96}M${x} ${y-40}L${x+16} ${y-82}`,'#4f8a5c',4)+C(x-14,y-90,11,f)+C(x+2,y-100,11,'#f2d15c')+C(x+16,y-86,11,lt(f,.3))+P(`M${x-14} ${y}q-12 -26 4 -40h20q16 14 4 40Z`,c)+R(x-9,y-34,4,22,'#fff',2,HL));
const dBox=(x,y,c,w=52,h=38)=>OB('Schachtel',R(x-w/2,y-h,w,h,c,5)+R(x-w/2,y-h,w,9,dk(c,.14),4)+R(x-8,y-h*.62,16,8,'#fff',2,`${N} opacity=".55"`));
const dBottle=(x,y,c)=>OB('Flasche',P(`M${x-13} ${y}v-44q0 -10 8 -14v-14h10v14q8 4 8 14v44Z`,c)+R(x-6,y-80,12,8,dk(c,.3),2)+R(x-13,y-34,26,16,'#fff',0,`${N} opacity=".7"`));
const dCan=(x,y,c)=>OB('Dose',R(x-15,y-40,30,40,c,4)+R(x-15,y-30,30,16,'#fff',0,`${N} opacity=".7"`)+E(x,y-40,15,4,lt(c,.3)));
const dCandle=(x,y,c='#fff8ec')=>OB('Kerze',R(x-8,y-42,16,42,c,3)+P(`M${x} ${y-64}q10 12 0 20q-10 -8 0 -20Z`,'#ffb84d')+C(x,y-50,16,'#fff3b0',`${N} opacity=".35"`));
const dBowl=(x,y,c='#4fa3e0')=>OB('Schüssel',C(x-14,y-26,12,'#e05a47')+C(x+6,y-30,12,'#f2b33d')+C(x+20,y-24,11,'#8cc96b')+P(`M${x-34} ${y-22}h68q-6 22 -34 22t-34 -22Z`,c));
const dDuck=(x,y)=>OB('Quietscheente',E(x,y-14,20,14,'#ffd23f')+C(x+10,y-32,12,'#ffd23f')+P(`M${x+20} ${y-32}l12 4l-12 4Z`,'#e8743b')+C(x+13,y-35,2.5,'#3b2622',N));
const dTrophy=(x,y)=>OB('Pokal',R(x-18,y-10,36,10,'#8a5a3b',2)+R(x-4,y-26,8,16,'#f2b33d')+P(`M${x-20} ${y-58}h40q0 32 -20 32t-20 -32Z`,'#f2b33d')+P(`M${x-6} ${y-54}l3 16`,'none'));
const dBasket=(x,y,w=80,c='#d39a68',fill='')=>OB('Korb',fill+P(`M${x-w/2} ${y-40}h${w}l-8 40h${-w+16}Z`,c)+CL(`M${x-w/2+6} ${y-26}h${w-12}M${x-w/2+10} ${y-12}h${w-20}`,dk(c,.25),3));
const dFrameS=(x,y,c='#a5683f',in1='#bfe3f0')=>OB('Bilderrahmen',R(x-24,y-52,48,52,c,4)+R(x-16,y-44,32,36,in1,2)+C(x-4,y-30,7,'#f2d15c',N)+P(`M${x-16} ${y-8}l12 -12l8 6l12 -10v16Z`,'#8cc96b',N));
const dCactus=(x,y)=>plantFix(x,y,.23,3,'#e8743b');
const dToy=(x,y,c)=>OB('Spielzeugbagger',R(x-22,y-26,44,26,c,6)+C(x-12,y-2,7,'#3b3f46')+C(x+12,y-2,7,'#3b3f46')+R(x-12,y-40,22,16,'#bfe3f0',4));
const dTeapot=(x,y,c)=>OB('Teekanne',`<path d="M${x+24} ${y-30}q22 -6 18 -26" style="fill:none;stroke:#3b2622;stroke-width:10"/><path d="M${x+24} ${y-30}q22 -6 18 -26" style="fill:none;stroke:${c};stroke-width:5"/>`+E(x,y-24,28,24,c)+R(x-12,y-54,24,10,dk(c,.2),4)+C(x,y-58,5,dk(c,.2))+R(x-14,y-34,6,14,'#fff',3,HL));
const dStack=(x,y,c)=>OB('Tellerstapel',[0,1,2,3].map(k=>E(x,y-6-k*9,30,7,k%2?c:'#fff8ec')).join(''));
const dSpray=(x,y,c)=>OB('Sprühflasche',R(x-14,y-48,28,48,c,6)+R(x-6,y-62,12,14,'#fff')+R(x+6,y-60,12,6,'#fff',2));
const dFish=(x,y,c='#f2a65a')=>OB('Fisch',P(`M${x-16} ${y}q16 -12 30 0q-14 12 -30 0Z`,c)+P(`M${x-16} ${y}l-10 -8v16Z`,c)+C(x+6,y-2,2.4,'#3b2622',N));

/* eine Sache auf einem Brett: wenn sie nicht schon genau ein Ding ist, wird sie eins */
const ob1=(s,n)=>{if(!_ob||!s)return s;if(!splitObs(s).bg)return s;const m=s.match(/data-n="([^"]+)"/);return OB(n||(m?m[1]:'Bücher'),s)};
/* Regalbrett mit Sachen drauf */
function dShelf(x,y,w,items,c=woodD){
 const n=items.length;let s=OB('Regalbrett',R(x,y,w,16,c,4)+P(`M${x+20} ${y+16}h16v6l-16 22Z`,dk(c,.2))+P(`M${x+w-36} ${y+16}h16l0 28l-16 -22Z`,dk(c,.2)),{t:'h',z:[[x,x+w,y]]});
 items.forEach((f,k)=>s+=ob1(f(x+(k+.5)*w/n,y)));
 return s;
}
/* Würfelregal am Boden */
function dCubby(x,w,cols,rows,c,items){
 const ch=96,h=rows*ch+24,y=FY+24-h,cw=(w-20)/cols;let it='';const z=[[x,x+w,y-8]];let s=R(x,y,w,h,c,8)+R(x-6,y-8,w+12,16,dk(c,.12),5);
 for(let r=0;r<rows;r++)for(let k=0;k<cols;k++){const cx=x+10+k*cw,cy=y+14+r*ch;s+=R(cx+4,cy,cw-8,ch-12,dk(c,.22),5);z.push([cx+4,cx+cw-4,cy+ch-12]);const f=items[(r*cols+k)%items.length];if(f)it+=ob1(f(cx+cw/2,cy+ch-12))}
 return OB('Würfelregal',s+R(x+8,FY+20,14,10,dk(c,.3),2)+R(x+w-22,FY+20,14,10,dk(c,.3),2),{t:'s',c:1,z})+it;
}
/* Hängepflanze */
const dHangPlant=(x,len,c='#e8743b')=>plantFix(x,len+40,.6,12,c,{hang:1});
/* große Bodenpflanze vor der Wand */
const dFloorPlant=(x,s=1,c='#f2f2ee',kind=0)=>plantFix(x,FY+30,s,kind?1:0,c);
/* Bild an der Wand */
const dPic=(x,y,w,h,c,kind=0)=>picSlot('f',o=>o&&o.m?OB('Bild',R(x,y,w,h,o.c||c,6)+R(x+10,y+10,w-20,h-20,DET._pb[o.m]||'#fff8ec',2,N)+`<g transform="translate(${x+w/2} ${y+h/2})">${DET._mot(o.m,w/2-10,h/2-10)}</g>`,{t:'h'}):dPic0(x,y,w,h,o&&o.c||c,kind));
const dPic0=(x,y,w,h,c,kind=0)=>OB('Bild',R(x,y,w,h,c,6)+`<g>${R(x+10,y+10,w-20,h-20,['#bfe3f0','#fde3ec','#fff3c9','#d9f0d0'][kind%4],2)}${kind%3===0?P(`M${x+10} ${y+h-10}l${w*.3} ${-h*.4}l${w*.2} ${h*.2}l${w*.15} ${-h*.15}l${w*.35-20} ${h*.35}Z`,'#8cc96b',N)+C(x+w*.7,y+h*.32,Math.min(w,h)*.1,'#f2b33d',N):kind%3===1?C(x+w/2,y+h/2,Math.min(w,h)*.22,pc(kind+3),N)+C(x+w/2+8,y+h/2-6,Math.min(w,h)*.08,'#fff',HL):P(HEART(x+w/2,y+h/2,Math.min(w,h)*.2),pc(kind+4),N)}</g>`,{t:'h'});
/* Teppich (flach) */
const dRug=(cx,cy,w,h,c1,c2,c3)=>{let s=`<path d="${Array.from({length:Math.floor(h/10)},(_,k)=>`M${cx-w/2-14} ${cy-h/2+6+k*10}h14M${cx+w/2} ${cy-h/2+6+k*10}h14`).join('')}" style="fill:none;stroke:#f7f2e8;stroke-width:3"/>`+R(cx-w/2,cy-h/2,w,h,c1,10);
 s+=R(cx-w/2+16,cy-h/2+12,w-32,h-24,c2,6,N);const n=Math.floor((w-60)/60);for(let k=0;k<n;k++)s+=P(`M${cx-w/2+46+k*60} ${cy}l22 ${-h/4}l22 ${h/4}l-22 ${h/4}Z`,k%2?c3:c1,N);return OB('Teppich',s,{t:'f'})};
const dRugO=(cx,cy,rx,ry,cs)=>OB('Runder Teppich',cs.map((c,k)=>E(cx,cy,rx*(1-k*.2),ry*(1-k*.2),c,k?N:'')).join(''),{t:'f'});
const dBunting=(x1,x2,y,n)=>{let s=`<path d="M${x1} ${y}Q${(x1+x2)/2} ${y+50} ${x2} ${y}" style="fill:none;stroke:#3b2622;stroke-width:3"/>`;for(let k=0;k<n;k++){const t=(k+.5)/n,a=x1+(x2-x1)*t,b=y+4*25*t*(1-t)*2;s+=P(`M${a-18} ${b}h36l-18 36Z`,pc(k))}return OB('Wimpelkette',s,{t:'h'})};
const dPoster=(x,y,w,h,bg,inner)=>OB('Poster',R(x,y,w,h,bg,4)+(inner||'')+C(x+w/2,y+8,5,'#e05a47'),{t:'h'});
const dLeaves=(x1,x2,y1,y2,n,seed=3)=>{_rs=seed;let s='';for(let k=0;k<n;k++){const x=x1+rnd()*(x2-x1),y=y1+rnd()*(y2-y1),r=rnd()*360,c=['#e8743b','#f2b33d','#c0392b','#d9803f'][k%4];s+=OB('Blatt',`<path d="M${x} ${y}q10 -12 20 0q-10 12 -20 0Z" fill="${c}" class="n" transform="rotate(${r.toFixed(0)} ${x+10} ${y})"/>`,{t:'h'})}return s};
const dLamp=(x,len,c)=>OB('Lampe',lampH(x,len,c)+C(x,len+118,60,'#fff3b0',`${N} opacity=".18" pointer-events="none"`),{t:'h'});
const dFairy=(x1,x2,y,sag=40)=>{let s=`<path d="M${x1} ${y}Q${(x1+x2)/2} ${y+sag*2} ${x2} ${y}" style="fill:none;stroke:#3b2622;stroke-width:2.5"/>`;const n=Math.floor((x2-x1)/50);for(let k=0;k<=n;k++){const t=k/n,a=x1+(x2-x1)*t,b=y+sag*4*t*(1-t);s+=C(a,b+7,7,'#fff3b0')+C(a,b+7,14,'#fff3b0',`${N} opacity=".3" pointer-events="none"`)}return OB('Lichterkette',s,{t:'h'})};
const dCoat=(x,y,c)=>OB('Jacke',C(x,y,6,'#8a5a3b')+P(`M${x-6} ${y+4}h12l26 30l-10 120h-44l-10 -120Z`,c)+CL(`M${x} ${y+20}v120`,dk(c,.2),3),{t:'h'});
const dBag=(x,y,c)=>OB('Tasche',CL(`M${x-16} ${y-40}q16 -30 32 0`,dk(c,.3),5)+R(x-26,y-42,52,42,c,8)+R(x-6,y-30,12,8,'#f2b33d',2));
const dShoe=(x,y,c)=>OB('Schuh',P(`M${x-26} ${y}v-18q0 -10 10 -10h14q6 10 18 12q10 2 10 16Z`,c)+R(x-26,y-6,52,6,'#fff',2,N));
const dFolded=(x,y,c)=>OB('Wäschestapel',[0,1,2].map(k=>R(x-30,y-16-k*16,60,16,k%2?lt(c,.25):c,5)).join(''));
const dHat=(x,y,c)=>OB('Hut',E(x,y-6,34,8,c)+P(`M${x-20} ${y-8}q0 -34 20 -34t20 34Z`,c)+R(x-20,y-16,40,7,dk(c,.3),2,N));
const dPaws=(x1,x2,y1,y2,c)=>{_rs=11;let s='';for(let k=0;k<12;k++){const x=x1+rnd()*(x2-x1),y=y1+rnd()*(y2-y1);s+=`<g opacity=".25" class="n">${E(x,y,10,8,c,N)+C(x-10,y-12,4,c,N)+C(x-3,y-16,4,c,N)+C(x+5,y-16,4,c,N)+C(x+11,y-11,4,c,N)}</g>`}return s};
const dClock=(x,y,r=40)=>OB('Uhr',C(x,y,r,'#fff8ec')+C(x,y,r-8,'#fff')+CL(`M${x} ${y}V${y-r*.55}M${x} ${y}L${x+r*.4} ${y+6}`,'#3b2622',5)+C(x,y,4,'#3b2622',N),{t:'h'});
const dDog=(x,y,c='#d39a68')=>OB('Hund',E(x,y-26,30,20,c)+C(x+28,y-44,18,c)+E(x+20,y-40,8,14,dk(c,.25))+C(x+34,y-46,3,'#3b2622',N)+C(x+44,y-40,4,'#3b2622',N)+R(x-24,y-14,10,14,c,4)+R(x+12,y-14,10,14,c,4)+CL(`M${x-28} ${y-34}q-14 -10 -10 -22`,c,7));
const dCat=(x,y,c='#9aa3ad')=>OB('Katze',E(x,y-22,26,20,c)+C(x+20,y-42,16,c)+P(`M${x+8} ${y-52}l4 -16l10 10ZM${x+24} ${y-56}l10 -12l4 16Z`,c)+C(x+16,y-44,2.5,'#3b2622',N)+C(x+26,y-44,2.5,'#3b2622',N)+CL(`M${x-24} ${y-14}q-22 -4 -18 -30`,c,7));
const dBird=(x,y,c='#4fa3e0')=>OB('Vogel',E(x,y-16,16,13,c)+C(x+10,y-26,9,c)+P(`M${x+18} ${y-27}l9 3l-9 3Z`,'#f2b33d')+C(x+12,y-28,2,'#3b2622',N)+P(`M${x-14} ${y-18}l-14 -2l8 10Z`,dk(c,.2)));
const dCage=(x,y,inner)=>OB('Vogelkäfig',CL(`M${x} ${y-160}v-20`,'#9aa3ad',3)+P(`M${x-50} ${y}v-90q0 -70 50 -70t50 70v90Z`,'#fff8ec',`opacity=".35"`)+(inner||'')+`<path d="M${x-50} ${y}v-90q0 -70 50 -70t50 70v90${[-30,-10,10,30].map(a=>`M${x+a} ${y}V${y-150+Math.abs(a)}`).join('')}M${x-50} ${y-90}h100" style="fill:none;stroke:#9aa3ad;stroke-width:4"/>`+R(x-56,y-10,112,12,'#9aa3ad',4),{t:'h'});

/* ---------- Deko je Raum ---------- */
const DECO={
 waschkeller:()=>dShelf(540,400,300,[x=>dBottle(x,400,'#4fa3e0'),x=>dBox(x,400,'#f2a65a'),x=>dSpray(x,400,'#8cc96b'),x=>dBottle(x,400,'#c46a9b'),x=>dBox(x,400,'#fff',46,30)])
  +mv(-110,OB('Boiler',R(1440,250,130,390,'#e6e9ec',30)+R(1452,300,106,8,'#c9ced4',0,N)+C(1505,360,22,'#cfd6dd')+CL('M1505 360l10 -12','#e05a47',4)+R(1470,600,20,40,'#9aa3ad')+R(1520,600,20,40,'#9aa3ad')+CL('M1470 250V30M1540 250V30','#9aa3ad',10),{t:'s'}))
  +dLamp(820,40,'#9aa3ad')+dPic(1150,280,160,110,'#7a8590',2),
 werkstatt:()=>OB('Spachtel',P('M180 180l36 0l-6 70h-24Z','#e05a47')+R(186,250,12,70,'#8a5a3b',4),{t:'h'})+OB('Beil',R(410,200,80,26,'#c9ced4',4)+R(470,206,90,14,'#8a5a3b',4),{t:'h'})+OB('Kabel',CL('M600 180c20 0 30 30 10 50l-30 60','#4b5a66',8),{t:'h'})
  +dShelf(1050,480,400,[x=>dCan(x,480,'#e05a47'),x=>dCan(x,480,'#4fa3e0'),x=>dBox(x,480,'#c08a52',70,44),x=>dJar(x,480,'#9aa3ad',40),x=>dSpray(x,480,'#f2b33d')])
  +[0,1,2,3].map(k=>OB('Holzlatte',P(`M${780+k*36} ${FY+20}L${800+k*36} 330L${826+k*36} 330L${806+k*36} ${FY+20}Z`,[woodL,wood,'#c99a6a',woodD][k]),{t:'s'})).join('')
  +OB('Fahrradreifen',C(800,250,56,'none','style="fill:none;stroke:#3b3f46;stroke-width:12"')+C(800,250,10,'#9aa3ad')+CL('M800 194V306M744 250H856','#9aa3ad',3),{t:'h'})
  +OB('Holzkiste',R(1300,FY-90,150,110,'#c08a52',4)+CL(`M1300 ${FY-50}h150`,'#9c6a3c',4),{t:'s',c:1,z:[[1300,1450,FY-90]]})+OB('Werkzeugkasten',R(1340,FY-150,110,60,'#e05a47',6)+R(1370,FY-168,50,20,'none',4,'style="fill:none;stroke:#3b2622;stroke-width:6"'))+dLamp(700,30,'#4b5a66'),
 flur:()=>dPic(1180,90,110,130,'#a5683f',0)+dPic(1310,110,120,90,'#e05a47',1)+dPic(1220,240,90,90,'#3d7a8c',2)+dLamp(700,0,'#e8743b')
  +dFloorPlant(1400,.8,'#e8e0d0')
  +OB('Sprechanlage',R(380,270,52,80,'#f2d15c',8)+[0,1,2].map(k=>C(394+k*12,300,4,'#3b2622',N)).join(''),{t:'h'}),
 wohnzimmer:()=>OB('Runder Spiegel',C(305,120,66,'#c9a97a')+C(305,120,54,'#e6f4f8')+P('M270 150l40 -50','none','style="fill:none;stroke:#fff;stroke-width:6"'),{t:'h'})+dCandle(170,210)+dCandle(200,210,'#ff8fa3')+dFrameS(430,210,'#3d7a8c')
  +dHangPlant(525,0)+dFloorPlant(1400,.9,'#c46a9b',1)+dBasket(560,FY+26,90,'#a5683f',R(520,FY-30,80,16,'#8a5a3b',6)+R(526,FY-46,72,16,'#a5683f',6))
  +dFairy(1000,1440,40,24),
 kueche:()=>OB('Schneidebrett',R(220,380,120,70,'#e8c07a',6)+C(320,400,8,'#a5683f'))+dBowl(470,450,'#4fa3e0')+dJar(560,450,'#f2b33d',50)+dJar(610,450,'#e05a47',40)
  +OB('Kochlöffel',R(730,370,40,80,'#9aa3ad',6)+CL('M740 370l-8 -40M752 370l2 -46M762 370l10 -38','#8a5a3b',5))+dTeapot(960,450,'#5ec7c2')
  +OB('Hakenleiste',R(820,270,230,10,'#4b5a66',4),{t:'h'})+[860,930,1000].map((x,k)=>OB(k===1?'Pfanne':'Topflappen',CL(`M${x} 280v20`,'#4b5a66',3)+(k===1?C(x,340,34,'#3b3f46')+R(x-6,300,12,10,'#3b3f46'):E(x,330,20,26,['#e8743b','#5e9a6a','#e05a47'][k])+R(x-4,300,8,14,'#8a5a3b')),{t:'h'})).join('')
  +dPlantS(1180,456,'#5ec7c2',.32)+dPlantS(1380,456,'#f2b33d',.32)+mv(-700,dPoster(1490,100,90,120,'#fff8ec',R(1500,124,70,20,'#e05a47',2,N)+CL('M1504 160h60M1504 176h50M1504 192h56','#9aa3ad',3))),
 kinderzimmer:()=>dCubby(1250,200,2,2,'#fff8ec',[(x,y)=>dToy(x,y,'#e05a47'),(x,y)=>dBasket(x,y,60,'#5ec7c2'),(x,y)=>books(x-30,y,3,2),(x,y)=>dDuck(x,y)])
  +dPoster(1080,430,140,170,'#3d5aa8',P('M1150 460l20 50h-40Z','#e05a47',N)+R(1138,510,24,50,'#fff',6,N)+C(1150,530,7,'#4fa3e0',N)+P('M1138 560l-12 20h20ZM1162 560l12 20h-20Z','#e05a47',N)+C(1100,470,3,'#fff',N)+C(1195,560,3,'#fff',N))
  +STARS([[180,450],[300,470],[480,420],[1000,480]])+dHangPlant(450,0,'#ff8fa3'),
 bad:()=>dDuck(316,182)+dDuck(358,182)+mv(-120,OB('Regalbrett',R(1250,180,320,14,'#fff',4),{t:'h',z:[[1250,1570,180]]})+[x=>dBottle(x,180,'#5ec7c2'),x=>dSpray(x,180,'#ff8fa3'),x=>dJar(x,180,'#f2d15c',40),x=>dPlantS(x,180,'#fff',.34)].map((f,k)=>f(1290+k*80)).join('')
  +OB('Handtuchstange',R(1260,300,300,10,'#9aa3ad',4),{t:'h'})+[[1300,'#4fa3e0'],[1390,'#f2d15c'],[1480,'#ff8fa3']].map(([x,c])=>OB('Handtuch',R(x-34,304,68,120,c,8)+R(x-34,400,68,10,'#fff',0,`${N} opacity=".6"`),{t:'h'})).join(''))
  +dPlantS(620,296,'#fff',.34)+dFloorPlant(1100,.8,'#fff',1),
 schlafzimmer:()=>dShelf(1000,250,380,[x=>books(x-40,250,4,1),x=>dPlantS(x,250,'#c46a9b'),x=>dFrameS(x,250),x=>dCandle(x,250)])
  +dFairy(560,1000,28,24)+OB('Fotoleine',`<path d="M380 360Q640 400 900 360" style="fill:none;stroke:#3b2622;stroke-width:3"/>`,{t:'h'})+[440,540,640,740,840].map((x,k)=>OB('Foto',R(x-28,370+(k%2)*6,56,66,'#fff',3)+R(x-22,376+(k%2)*6,44,40,['#bfe3f0','#fde3ec','#fff3c9','#d9f0d0','#e6e9fb'][k],2)+R(x-4,362+(k%2)*6,8,14,'#f2b33d',2),{t:'h'})).join('')
  +dFloorPlant(1400,.85,'#e8e0d0'),
 spielzimmer:()=>dCubby(560,420,4,2,'#fff8ec',[(x,y)=>dToy(x,y,'#4fa3e0'),(x,y)=>dDuck(x,y),(x,y)=>dBasket(x,y,60,'#ff8fa3',C(x,y-44,14,'#f2d15c')),(x,y)=>books(x-30,y,3,4),(x,y)=>dBox(x,y,'#8cc96b',60,40),(x,y)=>OB('Ball',C(x,y-26,26,'#e05a47')+P(`M${x-26} ${y-26}q26 -12 52 0`,'none')),(x,y)=>dToy(x,y,'#f2b33d'),(x,y)=>dCactus(x,y)])
  +dBunting(300,820,40,8),
 dachboden:()=>''
  +OB('Koffer',R(1300,FY-60,200,80,'#c96a4a',10)+R(1300,FY-60,200,14,dk('#c96a4a',.2),6)+R(1380,FY-84,40,24,'none',4,'style="fill:none;stroke:#3b2622;stroke-width:6"'),{t:'s',z:[[1300,1500,FY-60]]})
  +dFairy(260,1320,250,50)+dFloorPlant(1540,.7,'#c96a4a',1),
 terrasse:()=>dFloorPlant(330,1.1,'#e8743b',1)+dFloorPlant(1160,1,'#4fa3e0')+dFloorPlant(1490,.9,'#f2f2ee',1)+OB('Blumenkasten',R(500,480,300,40,'#a5683f',6)+[0,1,2,3,4,5,6].map(k=>C(520+k*44,476,14,pc(k))).join(''),{t:'h'})+dRug(800,820,520,130,'#e8743b','#f7e3c4','#5ec7c2'),
 lager:()=>mv(130,OB('Palette',R(30,FY-30,200,50,'#c08a52',3),{t:'s',c:1,z:[[30,230,FY-30]]})+[0,1,2].map(k=>dBox(80+k*60,FY-30,'#d39a68',56,50)).join('')+dBox(110,FY-80,'#d39a68',56,50))
  +mv(-140,OB('Sackkarre',P(`M1540 ${FY+20}V${FY-200}h16v190h40v10Z`,'#e05a47')+C(1560,FY+20,14,'#3b3f46'),{t:'s'})),
 obst:()=>'',
 markt:()=>'',
 mode:()=>['#c46a9b','#e8743b','#3d7a8c','#f2d15c'].map((c,k)=>dBag(1090+k*100,410,c)).join('')
  +OB('Hutstange',R(890,150,170,10,'#c9a97a',4),{t:'h'})+[930,1020].map((x,k)=>OB('Hut',CL(`M${x} 160v20`,'#9aa3ad',3)+dHat(x,224,pc(k+2)),{t:'h'})).join('')+dHat(975,330,'#f2b33d')
  +dCubby(160,420,4,2,'#fff8ec',[(x,y)=>dFolded(x,y,'#4fa3e0'),(x,y)=>dFolded(x,y,'#e05a47'),(x,y)=>dFolded(x,y,'#f2d15c'),(x,y)=>dFolded(x,y,'#8cc96b'),(x,y)=>dShoe(x,y,'#e05a47'),(x,y)=>dShoe(x,y,'#2a2a33'),(x,y)=>dShoe(x,y,'#f49ac1'),(x,y)=>dShoe(x,y,'#fff')])
  +OB('Schneiderpuppe',`<g transform="translate(1410 ${FY+24})">${R(-4,-40,8,40,'#9aa3ad')+E(0,0,40,8,'#9aa3ad')+P('M-46 -60l18 -170h56l18 170Z','#c46a9b')+C(0,-250,24,'#f7f2e8')+R(-8,-230,16,10,'#f7f2e8')+R(-40,-150,80,14,'#f2b33d',4)}</g>`,{t:'s'}),
 umkleide:()=>[[610,'#ff8fa3'],[1100,'#5ec7c2']].map(([x,c])=>OB('Spiegel',R(x-60,120,120,200,'#c9a97a',50)+R(x-48,132,96,176,'#e6f4f8',44)+P(`M${x-30} 280l40 -120`,'none','style="fill:none;stroke:#fff;stroke-width:6"'),{t:'h'})+OB('Hakenleiste',R(x-50,360,100,10,'#8a5a3b',3),{t:'h'})+dCoat(x-26,370,c)+dCoat(x+26,370,dk(c,.2))).join('')
  +sign(640,20,320,'Umkleide','#9b7ad8')+OB('Bank',R(560,FY-70,380,24,'#8a5a3b',6)+R(580,FY-46,14,66,'#6b4128')+R(906,FY-46,14,66,'#6b4128'),{t:'s',z:[[560,940,FY-69]]}),
 cafe:()=>dPlantS(200,535,'#e8743b',.36)+dPlantS(400,535,'#f2d15c',.36)+dHangPlant(1020,60,'#c46a9b')+dPic(560,300,100,120,'#5a3a2a',1)+dPic(680,320,90,90,'#5a3a2a',0)+dPic(820,300,120,100,'#5a3a2a',2)
  +dFloorPlant(1400,.85,'#e8e0d0',1)+OB('Schild',R(1040,340,400,70,'#2a2a33',10)+`<text x="1240" y="388" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="32" fill="#fff" class="n">Heute: Zimtschnecke</text>`,{t:'h'}),
 theke:()=>dJar(1220,430,'#d9a05b',70)+dJar(1300,430,'#e05a47',60)+dStack(1380,430,'#5ec7c2')+dStack(1440,430,'#ff8fa3')+dMug(680,400,'#5ec7c2')+dPoster(380,480,120,120,'#f7d9b8',dMug(440,580,'#e05a47'))+dFloorPlant(240,.8,'#e8e0d0',1),
 backstube:()=>OB('Hakenleiste',R(640,120,420,10,'#4b5a66',4),{t:'h'})+[[690,'#c9ced4'],[770,'#d39a68'],[850,'#c9ced4'],[930,'#a5683f'],[1010,'#c9ced4']].map(([x,c],k)=>OB(k%2?'Kochlöffel':'Pfanne',CL(`M${x} 130v16`,'#4b5a66',3)+(k%2?R(x-8,146,16,60,c,6):C(x,176,26,c)+R(x-4,146,8,10,c)),{t:'h'})).join('')
  +mv(-80,OB('Blechwagen',R(1160,380,340,FY-360,'#9aa3ad',6)+R(1172,392,316,FY-384,'#c9ced4',4)+[0,1,2].map(k=>R(1176,420+k*72,308,8,'#7a8590',2)).join(''),{t:'s',c:1,z:[[1160,1500,380],[1176,1484,424],[1176,1484,496],[1176,1484,568]]})+[0,1,2].map(k=>[0,1,2,3,4].map(j=>OB('Brötchen',E(1210+j*60,412+k*72,22,12,k%2?'#d9a05b':'#c08a52'))).join('')).join(''))
  +'',
 dachcafe:()=>dFloorPlant(120,1,'#e8743b',1)+dFloorPlant(800,.9,'#5ec7c2')+dFloorPlant(1500,1,'#c46a9b',1)+[300,1100].map(x=>OB('Blumenkasten',R(x,500,200,36,'#a5683f',6)+[0,1,2,3,4].map(k=>C(x+20+k*40,494,13,pc(k+1))).join(''),{t:'h'})).join(''),
 empfang:()=>dClock(1280,62,36)+mv(-520,dPoster(1500,220,90,130,'#fff',P(HEART(1545,280,22),'#e05a47',N)+CL('M1515 320h60','#9aa3ad',4)))+dFloorPlant(1390,.85,'#e8e0d0',1)
  +OB('Wasserspender',R(950,FY-170,70,190,'#e6f4f8',8)+R(958,FY-260,54,96,'#bfe3f0',20)+R(950,FY-80,70,10,'#9aa3ad',0,N),{t:'s'})+'',
 wartezimmer:()=>dShelf(480,230,400,[x=>books(x-40,230,4,2),x=>dPlantS(x,230,'#5ec7c2'),x=>dBox(x,230,'#f49ac1'),x=>books(x-40,230,3,5)])
  +[0,1,2,3].map(k=>OB('Kinderbild',R(500+k*100,300+(k%2)*14,80,90,'#fff',3)+R(508+k*100,308+(k%2)*14,64,60,['#fde3ec','#fff3c9','#d9f0d0','#e6e9fb'][k],2)+(k%2?C(540+k*100,330+(k%2)*14,14,'#f2b33d',N):P(HEART(540+k*100,336+(k%2)*14,14),'#e05a47',N)),{t:'h'})).join('')
  +dFloorPlant(220,.85,'#f2b33d',1)+dCoat(430,370,'#e05a47')+OB('Hakenleiste',R(390,360,80,10,'#8a5a3b',4),{t:'h'}),
 behandlung:()=>dShelf(900,140,560,[x=>dJar(x,140,'#fff',50),x=>dJar(x,140,'#4fa3e0',44),x=>dBottle(x,140,'#e05a47'),x=>dJar(x,140,'#8cc96b',40),x=>dBox(x,140,'#fff',60,40)])
  +mv(-140,OB('Arztlampe',R(1560,180,12,FY-160,'#9aa3ad',4)+CL('M1566 180L1480 120','#9aa3ad',8)+P('M1440 100h80l-10 40h-60Z','#fff8ec')+E(1480,142,30,8,'#fff3b0'),{t:'s'}))
  +dPoster(480,40,180,90,'#fff',CL('M500 90h40l14 -24l14 40l14 -20h60','#e05a47',5)),
 roentgen:()=>mv(-100,OB('Schild',R(1250,40,260,60,'#e05a47',12)+`<text x="1380" y="82" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="#fff" class="n">Röntgen</text>`+C(1530,70,14,'#ffd23f'),{t:'h'}))
  +mv(50,OB('Hakenleiste',R(120,420,100,10,'#9aa3ad',4),{t:'h'})+OB('Bleischürze',P('M140 430h60l10 170h-80Z','#4fa3e0'),{t:'h'})+OB('Bleischürze',P('M210 430h60l10 170h-80Z','#e8743b'),{t:'h'}))+dFloorPlant(1420,.8,'#e8e0d0'),
 krankenzimmer:()=>dVase(680,380,'#5ec7c2')+mv(-50,OB('Tropf',CL('M1460 60V640','#9aa3ad',6)+R(1440,FY-10,40,14,'#9aa3ad',4)+R(1420,100,60,90,'#bfe3f0',14)+CL('M1450 190v40q0 40 -60 60','#9aa3ad',3),{t:'s'}))
  +[0,1,2].map(k=>OB('Genesungskarte',R(300+k*90,470+k*4,70,90,['#fde3ec','#fff3c9','#e6e9fb'][k],4)+P(HEART(335+k*90,510+k*4,16),pc(k),N),{t:'h'})).join('')
  +`<g>${[[1250,'#ff6f91'],[1300,'#4fa3e0'],[1340,'#f2d15c']].map(([x,c],k)=>OB('Luftballon',CL(`M${x} 400Q${x+20} 330 ${x-10} ${250-k*20}`,'#3b2622',2)+E(x-10,220-k*20,34,42,c),{t:'h'})).join('')}</g>`,
 heli:()=>[300,700,1100,1500].map(x=>OB('Bodenlicht',C(x,FY+40,12,'#ffd23f')+C(x,FY+40,24,'#ffd23f',`${N} opacity=".3"`),{t:'s'})).join('')+[[120,900],[1480,940]].map(([x,y])=>OB('Leitkegel',P(`M${x-30} ${y}l20 -70h20l20 70Z`,'#e8743b')+R(x-16,y-44,32,10,'#fff',0,N)+R(x-40,y-4,80,10,'#e8743b',3),{t:'s'})).join(''),
 mensa:()=>dClock(1070,150,46)+mv(-110,dPoster(1250,60,300,230,'#fff8ec',`<text x="1400" y="104" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#4f9a6a" class="n">Iss bunt!</text>`+P('M1290 270L1400 120L1510 270Z','#8cc96b')+P('M1330 216H1470L1400 120Z','#f2b33d',N)+P('M1365 168H1435L1400 120Z','#e05a47',N))),
 eingang:()=>mv(-100,OB('Hakenleiste',R(1000,440,560,10,'#8a5a3b',4),{t:'h'})+[[1060,'#e05a47'],[1180,'#4fa3e0'],[1300,'#f2d15c'],[1420,'#8cc96b'],[1520,'#c46a9b']].map(([x,c])=>OB('Schulranzen',C(x,452,6,'#9aa3ad')+R(x-34,462,68,86,c,16)+R(x-24,500,48,30,dk(c,.15),8)+CL(`M${x-20} 462v-10M${x+20} 462v-10`,dk(c,.3),4))).join(''))
  +dTrophy(1100,130)+dTrophy(1150,130)+OB('Regalbrett',R(1060,130,140,10,'#8a5a3b',3),{t:'h',z:[[1060,1200,130]]}),
 klasse:()=>dCubby(980,470,5,1,'#e8d3a0',[(x,y)=>books(x-30,y,3,1),(x,y)=>dBox(x,y,'#e05a47',60,44),(x,y)=>OB('Globus',C(x,y-34,30,'#4fa3e0')+P(`M${x-24} ${y-50}q20 10 10 30q20 0 30 -10`,'#8cc96b',N)),(x,y)=>books(x-30,y,3,4),(x,y)=>dBasket(x,y,60,'#f2d15c')])
  +dPlantS(1215,560,'#e05a47',.3),
 kunst:()=>dCubby(160,540,4,2,'#d39a68',[(x,y)=>dJar(x,y,'#4fa3e0',50)+CL(`M${x-6} ${y-56}l-6 -30M${x+6} ${y-56}l8 -28`,'#8a5a3b',5),(x,y)=>dBox(x,y,'#ff8fa3',66,40),(x,y)=>[0,1,2].map(j=>OB('Farbflasche',R(x-36+j*24,y-60,20,60,pc(j),8))).join(''),(x,y)=>dJar(x,y,'#f2b33d',46),(x,y)=>OB('Papierstapel',R(x-40,y-20,80,20,'#fff',4)+R(x-40,y-36,80,16,'#e8e0d0',4)),(x,y)=>dJar(x,y,'#e05a47',40),(x,y)=>dBox(x,y,'#8cc96b',66,40),(x,y)=>OB('Farbpalette',C(x,y-26,26,'#fff8ec')+C(x-8,y-30,6,'#e05a47',N)+C(x+8,y-28,6,'#4fa3e0',N)+C(x,y-16,6,'#f2d15c',N))])
  +[[880,'#e05a47'],[970,'#4fa3e0']].map(([x,c])=>OB('Malkittel',C(x,340,6,'#9aa3ad')+P(`M${x-30} 350h60l6 120h-72Z`,c),{t:'h'})).join('')+dHangPlant(1000,0,'#f2b33d'),
 musik:()=>[[1150,'#e8743b'],[1260,'#c46a9b'],[1370,'#5ec7c2']].map(([x,c])=>OB('Gitarre',R(x-5,160,10,150,'#6b4128')+E(x,340,40,50,c)+E(x,300,30,32,c)+C(x,330,10,'#3b2622',N)+R(x-14,150,28,22,'#3b2622',4),{t:'h'})).join('')
  +mv(-120,OB('Lautsprecher',R(1480,FY-200,100,220,'#2a2a33',10)+C(1530,FY-140,32,'#4b5a66')+C(1530,FY-140,12,'#2a2a33',N)+C(1530,FY-50,22,'#4b5a66'),{t:'s'}))+dPoster(620,200,140,180,'#f2b33d',C(690,280,40,'#2a2a33',N)+C(690,280,12,'#e05a47',N))
  +dRugO(800,880,300,70,['#c46a9b','#f2b33d','#5ec7c2']),
 sternwarte:()=>OB('Planet',C(300,200,30,'#e8743b')+E(300,200,50,10,'none','style="fill:none;stroke:#f2d15c;stroke-width:4"'),{t:'h'})+OB('Planet',C(520,120,14,'#7fd3ea'),{t:'h'})+C(1600-180,380,8,'#fff'),
 /* neue Räume (keine Extra-Deko nötig, sind schon voll) */
};
const mv=(dx,s,dy=0)=>`<g transform="translate(${dx} ${dy})">${s}</g>`;
const STARS=l=>l.map(([x,y],k)=>OB('Stern',P(STAR(x,y,14+(k%2)*6),['#f2d15c','#ffd23f','#fff3b0'][k%3]),{t:'h'})).join('');
