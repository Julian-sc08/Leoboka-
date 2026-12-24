/* Räume: jeder Raum ist 1600 breit und 1000 hoch, der Boden beginnt bei y=640 */
const FY=640;
/* Puppenhaus-Ansicht: hinten ist der Raum schmaler, Seitenwände und Boden laufen schräg nach vorn */
const BXC=24,BXS=132,FB=972,CT=18,KX=(800-BXS)/(800-BXC);
const pB=xf=>800+(xf-800)*KX;
const pX=(xf,y)=>pB(xf)+(xf-pB(xf))*(y-FY)/(FB-FY);
const rowY=(n,a=.8)=>Array.from({length:n+1},(_,i)=>FY+(FB-FY)*(Math.exp(a*i/n)-1)/(Math.exp(a)-1));
const f1=v=>Math.round(v*10)/10;
let _rw={};
const rw=o=>(Object.assign(_rw,o),'');
/* Eigene Wahl pro Raum: Wandfarbe c, Tapete p, Boden f (aus S.wand). _wov gilt, während ein Raum gemalt wird. */
let _wov=null;
const wovOn=()=>!!(_wov&&(_wov.c||_wov.p!==undefined));
/* Wandschmuck, der zur ursprünglichen Wand gehört: fällt weg, wenn jemand die Wand selbst gestaltet */
const wd=s=>wovOn()?'':s;
const wallC=(c)=>{const o=_wov;if(o&&o.c)c=o.c;_rw.wall=c;let s=R(0,0,1600,FY,c,0,N);if(o&&o.p){_rw.pat='wp-'+o.p;s+=R(0,0,1600,FY,`url(#wp-${o.p})`,0,N)}return s};
const wallPat=(id)=>wovOn()?'':(_rw.pat=id,R(0,0,1600,FY,`url(#${id})`,0,N));
const wains=(c1,c2,top=450)=>(_rw.wains=[c1,c2,top],R(0,top,1600,FY-top,c1,0,N)+[30,230,430,630,830,1030,1230,1430].map(x=>R(x,top+28,150,FY-top-50,c2,10)).join('')+R(-4,top-12,1608,18,dk(c1,.15),4));
const dado=(top,c,rc,rh=16)=>(_rw.dado=[top,c,rc,rh],R(0,top,1600,FY-top,c,0,N)+R(-4,top-10,1608,rh,rc,4));
const base=c=>(_rw.base=c,R(-4,FY-14,1608,18,c,4));
const woodF0=(c1,c2)=>{_rw.floor=c1;const W=(1600-2*BXC)/14,ys=rowY(6);let q='',d='';
 for(let i=-5;i<=19;i++){const a=BXC+i*W,b=a+W;
  if(i%2)q+=`M${f1(a)} ${FB}L${f1(b)} ${FB}L${f1(pB(b))} ${FY}L${f1(pB(a))} ${FY}Z`;
  d+=`M${f1(a)} ${FB}L${f1(pB(a))} ${FY}`;
  for(let r=0;r<6;r++)if(((i+20)*5+r*3)%4===0){const y=ys[r]+(ys[r+1]-ys[r])*(.25+(((i+20)*7+r)%5)*.12);d+=`M${f1(pX(a,y))} ${f1(y)}L${f1(pX(b,y))} ${f1(y)}`}}
 return R(0,FY,1600,1000-FY,c1,0,N)+`<path d="${q}" fill="${dk(c1,.045)}" class="n"/><path d="${d}" style="fill:none;stroke:${c2};stroke-width:3.5"/>`+R(0,FY,1600,40,'url(#flAO)',0,N)};
const tileF0=(c1,c2,s=100)=>{_rw.floor=c1;const n=Math.max(3,Math.round((FB-FY)/(s*.62))),ys=rowY(n,.6);let d='';
 for(let x=800-Math.ceil(1500/s)*s;x<=2300;x+=s)d+=`M${f1(x)} ${FB}L${f1(pB(x))} ${FY}`;
 ys.slice(1,-1).forEach(y=>d+=`M0 ${f1(y)}H1600`);
 return R(0,FY,1600,1000-FY,c1,0,N)+`<path d="${d}" style="fill:none;stroke:${c2};stroke-width:4"/>`+R(0,FY,1600,40,'url(#flAO)',0,N)};
const checkF0=(c1,c2)=>{_rw.floor=c1;const s=(1600-2*BXC)/16,ys=rowY(5,.6);let q='';
 for(let i=-6;i<22;i++)for(let r=0;r<5;r++)if((i+r+6)%2){const a=BXC+i*s,b=a+s,y1=ys[r],y2=ys[r+1];q+=`M${f1(pX(a,y1))} ${f1(y1)}L${f1(pX(b,y1))} ${f1(y1)}L${f1(pX(b,y2))} ${f1(y2)}L${f1(pX(a,y2))} ${f1(y2)}Z`}
 return R(0,FY,1600,1000-FY,c1,0,N)+`<path d="${q}" fill="${c2}" class="n"/>`+R(0,FY,1600,40,'url(#flAO)',0,N)};
const carpetF=c=>{_rw.floor=c;return R(0,FY,1600,1000-FY,c,0,N)+R(0,FY,1600,1000-FY,'url(#wp-teppich)',0,N)+R(0,FY,1600,40,'url(#flAO)',0,N)};
/* Böden zum Aussuchen */
const FLOORS={
 holz_hell:['Helles Holz',()=>woodF0('#ecd0a8','#d2ab7c')],
 holz:['Holz',()=>woodF0('#d6a774','#b98756')],
 holz_dunkel:['Dunkles Holz',()=>woodF0('#9c6b48','#7b5136')],
 holz_grau:['Graues Holz',()=>woodF0('#d3cbc1','#b0a596')],
 holz_rosa:['Rosa Holz',()=>woodF0('#f1c8cf','#dba4ae')],
 fliesen:['Weiße Fliesen',()=>tileF0('#f6f5f1','#dedcd4',100)],
 fliesen_blau:['Blaue Fliesen',()=>tileF0('#d2e8f4','#a8cde4',100)],
 fliesen_mint:['Mint-Fliesen',()=>tileF0('#d6f0e4','#a9dbc4',100)],
 fliesen_gelb:['Gelbe Fliesen',()=>tileF0('#fbedbf','#ecd38a',100)],
 schach:['Schachbrett',()=>checkF0('#f6f1e6','#4a4a58')],
 schach_rosa:['Rosa Karo',()=>checkF0('#fff2f5','#f5b9c8')],
 schach_blau:['Blaues Karo',()=>checkF0('#eef6fb','#9cc6e6')],
 teppich_blau:['Blauer Teppich',()=>carpetF('#93badf')],
 teppich_rosa:['Rosa Teppich',()=>carpetF('#f2b9c8')],
 teppich_gruen:['Grüner Teppich',()=>carpetF('#a5d095')],
 teppich_lila:['Lila Teppich',()=>carpetF('#c7b4e8')],
 teppich_grau:['Grauer Teppich',()=>carpetF('#c4c8cc')]
};
const flOv=()=>_wov&&_wov.f&&FLOORS[_wov.f];
const woodFloor=(c1,c2)=>flOv()?FLOORS[_wov.f][1]():woodF0(c1,c2);
const tileFloor=(c1,c2,s)=>flOv()?FLOORS[_wov.f][1]():tileF0(c1,c2,s);
const checkFloor=(c1,c2)=>flOv()?FLOORS[_wov.f][1]():checkF0(c1,c2);
/* Wandfarben und Tapeten zum Aussuchen */
const WALLC=[['#fff4dc','Creme'],['#f7f4ee','Weiß'],['#fbd8e0','Rosa'],['#f5abc0','Pink'],['#ffd6bd','Pfirsich'],['#fbe6a0','Gelb'],['#d4efdc','Mint'],['#b7dca3','Grün'],['#cfe4d0','Salbei'],['#cfe9f6','Himmelblau'],['#a3c9ec','Blau'],['#b3e3e0','Türkis'],['#e2d5f4','Flieder'],['#c4abe7','Lila'],['#dde1e5','Grau'],['#eadcc4','Sand'],['#e9a98a','Terrakotta'],['#36426c','Nachtblau']];
const WPAP={punkte:['Punkte',0],streifen:['Streifen',0],sterne:['Sterne',15],herzen:['Herzen',15],blumen:['Blümchen',20],karo:['Karos',15],wellen:['Wellen',20],wolken:['Wolken',20],rauten:['Rauten',15],regenbogen:['Regenbogen',30]};
/* Bilder an der Wand: jedes bekommt eine feste Nummer pro Raum, damit man es austauschen kann (S.pics) */
const PICX={r:'',p:'a',n:0};
const picSlot=(t,f)=>{if(!PICX.r)return f(null);const id=PICX.r+':'+PICX.p+(PICX.n++),o=(typeof S!=='undefined'&&S&&S.pics||{})[id];return`<g class="pic" data-p="${id}" data-t="${t}">${f(o)}</g>`};
/* Feste Einrichtung (Regale, Kühlregal, Stände): bleibt stehen, aber man kann ihre Art ändern (S.fix) */
const FIXX={r:'',n:{}},FIXP={};
const fixSt=id=>(typeof S!=='undefined'&&S&&S.fix||{})[id]||0;
const fixSlot=(kind,f,vb)=>{if(!FIXX.r)return f(0);const n=FIXX.n[kind]=(FIXX.n[kind]||0)+1,id=FIXX.r+':'+kind+(n-1);FIXP[id]={kind,f,vb};return`<g class="fix" data-x="${id}">${f(fixSt(id))}</g>`};
const outside=(w,h,kind)=>{
 if(kind==='nacht')return R(0,0,w,h,'#1d2b4f',0,N)+C(w*.7,h*.3,24,'#fff3b0',N)+[[.2,.2],[.4,.5],[.8,.7],[.3,.8],[.6,.15]].map(([a,b])=>C(w*a,h*b,3,'#fff',N)).join('');
 if(kind==='stadt')return R(0,0,w,h,'#bfe3f0',0,N)+cloud(w*.3,h*.25,.5)+[[.05,.45],[.25,.3],[.45,.5],[.62,.25],[.82,.4]].map(([a,b],k)=>R(w*a,h*b,w*.17,h,['#d9b38c','#9fb6c9','#e8a87c','#b7a6cf','#c9d6a3'][k],4)+R(w*a+10,h*b+14,w*.05,h*.06,'#fff3b0',2,N)+R(w*a+w*.1,h*b+14,w*.05,h*.06,'#fff3b0',2,N)).join('');
 if(kind==='herbst')return R(0,0,w,h,'#cfe6f0',0,N)+`<g transform="translate(${w*.5} ${h})">${R(-14,-h*.55,28,h*.55,'#8a5a3b',6)+C(-50,-h*.6,60,'#f2a65a')+C(50,-h*.62,60,'#e8743b')+C(0,-h*.8,70,'#f2b33d')}</g>`;
 return R(0,0,w,h,'#bfe3f0',0,N)+cloud(w*.3,h*.28,.55)+`<g transform="translate(${w*.72} ${h})">${R(-12,-h*.4,24,h*.4,'#8a5a3b',6)+C(-40,-h*.5,44,'#7cbf6a')+C(40,-h*.5,44,'#7cbf6a')+C(0,-h*.66,54,'#8fcf74')}</g>`;
};
const win=(x,y,w,h,f,kind='tag',curt)=>(_rw.wins=(_rw.wins||[]).concat([[x,y,w,h,kind]]),'')+(curt?P(`M${x-40} ${y-14}Q${x-56} ${y+h*.6} ${x-20} ${y+h+20}L${x+10} ${y+h+20}Q${x-10} ${y+h*.5} ${x+14} ${y-14}Z`,curt)+P(`M${x+w+40} ${y-14}Q${x+w+56} ${y+h*.6} ${x+w+20} ${y+h+20}L${x+w-10} ${y+h+20}Q${x+w+10} ${y+h*.5} ${x+w-14} ${y-14}Z`,curt):'')
 +R(x-16,y-16,w+32,h+32,f,10)+`<g transform="translate(${x} ${y})">${outside(w,h,kind)}</g>`+R(x,y,w,h,'none')+R(x+w/2-7,y,14,h,f)+R(x,y+h*.45,w,12,f)+R(x-28,y+h+10,w+56,22,dk(f,.15),6)+P(`M${x+14} ${y+h-20}L${x+w*.35} ${y+14}L${x+w*.45} ${y+14}L${x+24} ${y+h-20}Z`,'#fff',`${N} opacity=".3"`)
 +(curt?R(x-60,y-30,w+120,14,dk(f,.3),7):'');
const door=(x,c,glass)=>R(x-10,FY-420,190,420,dk(c,.2),10)+R(x,FY-410,170,410,c,8)+(glass?R(x+30,FY-380,110,150,'#bfe3f0',8):R(x+22,FY-388,126,150,dk(c,.1),8))+R(x+22,FY-210,126,170,dk(c,.1),8)+C(x+148,FY-220,10,'#f2b33d');
const radiator=(x,w=200)=>R(x,FY-150,w,100,'#f4f4f4',10)+Array.from({length:Math.floor(w/24)},(_,k)=>L(`M${x+14+k*24} ${FY-140}V${FY-60}`,3)).join('')+R(x+10,FY-50,10,36,'#cfd6dd')+R(x+w-20,FY-50,10,36,'#cfd6dd');
const socket=(x,y=FY-80)=>R(x,y,36,36,'#f7f2e8',6)+C(x+12,y+18,3,'#3b2622',N)+C(x+24,y+18,3,'#3b2622',N);
const sw=(x,y=300)=>R(x,y,34,52,'#f7f2e8',6)+R(x+10,y+12,14,26,'#e8e0d0',3);
const frame=(x,y,w,h,c,inner)=>picSlot('f',o=>{if(o&&o.c)c=o.c;if(o&&o.m&&typeof DET!=='undefined'){const a=(w-24)/2,b=(h-24)/2;inner=R(0,0,w-24,h-24,DET._pb[o.m]||'#fff8ec',2,N)+`<g transform="translate(${a} ${b})">${DET._mot(o.m,a,b)}</g>`}return R(x,y,w,h,c,6)+`<g transform="translate(${x+12} ${y+12})">${R(0,0,w-24,h-24,'#f7f2e8',2)}${inner||''}</g>`});
const shelfB=(x,y,w,k=0)=>R(x,y,w,18,woodD,4)+R(x+14,y+18,12,20,dk(woodD,.2),3)+R(x+w-26,y+18,12,20,dk(woodD,.2),3)+books(x+12,y,Math.floor(w/40),k);
const glow=(x,y,r)=>C(x,y,r,'#fff3b0',`${N} opacity=".22"`);
const sun=(x,y)=>C(x,y,64,'#ffd84d')+C(x,y,90,'#ffd84d',`${N} opacity=".25"`);
const sky=(id,a='#8fd3f0',b='#dff3f8')=>`<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs>`+R(0,0,1600,1000,`url(#${id})`,0,N);
const sign=(x,y,w,t,c='#e05a47',bg='#fff8ec')=>R(x,y,w,80,bg,20)+`<text x="${x+w/2}" y="${y+56}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="46" fill="${c}" class="n">${t}</text>`;
const pipes=(c='#9aa3ad')=>R(0,30,1600,22,c,0)+R(0,70,1600,14,dk(c,.1),0)+[200,700,1300].map(x=>R(x,20,30,74,dk(c,.2),6)).join('');
const string=(y=50)=>`<path d="M0 ${y}Q400 ${y+70} 800 ${y}T1600 ${y}" fill="none" stroke-width="4"/>`+Array.from({length:16},(_,k)=>{const x=k*100+50,yy=y+Math.sin((x%800)/800*Math.PI)*34*(x<800?1:1);return C(x,yy+16,11,['#ff6f91','#f2b33d','#7fd3ea','#a7e07a'][k%4])}).join('');
const railing=(y,c='#f7f2e8')=>R(0,y,1600,14,c,4)+R(0,y+70,1600,10,c,4)+Array.from({length:33},(_,k)=>R(k*50,y,8,120,c,2)).join('');
const skyline=(y)=>[[0,180,'#9fb6c9'],[170,260,'#b7a6cf'],[400,150,'#d9b38c'],[560,300,'#9fb6c9'],[760,200,'#c9d6a3'],[960,260,'#e8a87c'],[1180,170,'#b7a6cf'],[1340,240,'#9fb6c9']].map(([x,h,c])=>R(x,y-h,200,h+20,c,4)+Array.from({length:Math.floor(h/60)},(_,k)=>R(x+30,y-h+20+k*60,40,26,'#fff3b0',3,N)+R(x+120,y-h+20+k*60,40,26,'#fff3b0',3,N)).join('')).join('');

const RM={
 /* ---------- Mein Haus ---------- */
 waschkeller:()=>wallC('#c9d1d6')+`<path d="M0 120H1600M0 240H1600M0 360H1600M0 480H1600" style="stroke:#b7c0c6;stroke-width:4"/>`+pipes()+R(1100,120,260,110,'#7a8590',8)+R(1116,134,228,82,'#bfe3f0',4)+P('M1116 216L1180 160L1240 200L1290 150L1344 216Z','#8cc96b',N)
  +L('M120 200H760',3)+[[160,'#e05a47'],[290,'#4fa3e0'],[420,'#f2d15c'],[560,'#8cc96b']].map(([x,c])=>P(`M${x} 200L${x+80} 200L${x+70} 300L${x+10} 300Z`,c)+R(x+30,192,8,14,'#f2b33d',2)).join('')
  +R(880,300,180,22,woodD,4)+R(890,240,60,60,'#f2a65a',4)+R(960,250,80,50,'#e8e0d0',4)+R(880,420,180,22,woodD,4)+R(900,350,50,70,'#4fa3e0',6)+R(960,370,60,50,'#e05a47',6)+R(872,240,14,400,woodD)+R(1054,240,14,400,woodD)
  +base('#9aa3ad')+tileFloor('#b7c0c6','#a2abb2',120)+C(500,860,30,'#9aa3ad')+C(500,860,18,'#7a8590',N),
 werkstatt:()=>wallC('#d6c7b0')+pipes('#a99a84')+R(140,140,560,300,'#c9a97a',10)+Array.from({length:9*5},(_,k)=>C(170+(k%9)*62,170+Math.floor(k/9)*58,4,'#8a6a4a',N)).join('')
  +L('M220 200V320M200 200H240',8)+P('M330 190L380 190L370 330L340 330Z','#e05a47')+L('M470 200L520 330',8)+R(500,180,40,40,'#9aa3ad',6)+C(620,260,40,'none')+L('M620 200V320',5)
  +R(900,200,500,24,woodD,4)+[[920,'#e05a47'],[1000,'#4fa3e0'],[1080,'#f2d15c'],[1160,'#8cc96b'],[1240,'#9b7ad8']].map(([x,c])=>R(x,130,60,70,c,6)+E(x+30,130,30,8,dk(c,.2))).join('')+R(900,330,500,24,woodD,4)+R(940,270,120,60,'#a5683f',6)+R(1100,290,90,40,'#cfd6dd',6)
  +base('#8a6a4a')+tileFloor('#a9a198','#978f86',170)+E(500,860,120,30,'#8a8178',`${N} opacity=".5"`)+E(1200,780,80,20,'#4fa3e0',`${N} opacity=".4"`),
 flur:()=>wallC('#f3e3c8')+wallPat('pat-wand1')+wains('#c98d5a','#d9a06c',430)+door(160,'#a5683f',true)+R(130,FY-14,260,30,'#8a5a3b',4)
  +R(470,170,300,20,woodD,6)+[500,580,660,740].map((x,k)=>C(x,200,9,'#f2b33d')+(k<3?P(`M${x-34} 210Q${x} 196 ${x+34} 210L${x+40} 380Q${x} 392 ${x-40} 380Z`,['#e05a47','#4fa3e0','#f2d15c'][k]):'')).join('')
  +R(480,500,280,90,woodL,8)+[510,580,650,720].map((x,k)=>P(`M${x} 520Q${x+20} 500 ${x+44} 520V548H${x}Z`,['#4a4a58','#e05a47','#f49ac1','#3d5aa8'][k])).join('')
  +E(1040,260,80,120,woodL)+E(1040,260,66,106,'#d6eef6')+P('M1000 210L1030 180M996 250L1050 196','none')
  +R(1250,440,70,150,'#4fa3e0',12)+L('M1270 440L1260 330M1290 440L1300 320',5)+sw(380)+socket(1400)
  +base('#8a5a3b')+woodFloor('#d8a874','#bf8e5c')+R(600,700,420,120,'#c95b4a',30,'transform="skewX(-12)"')+R(600,700,420,120,'none',30,'transform="skewX(-12)"'),
 wohnzimmer:()=>wallC('#f6e7d0')+wallPat('pat-wand2')+wains('#7fb7a6','#8cc3b2')+win(980,110,380,300,'#e07a3f','tag','#f2a65a')
  +R(130,230,360,410,'#c07a5a',6)+R(110,210,400,40,'#a5603f',8)+R(190,380,240,260,'#3b2622',120)+R(210,420,200,220,'#2a2a33',100,N)+P('M260 640Q270 560 300 600Q310 520 340 590Q360 560 370 640Z','#f2853d',N)+P('M290 640Q300 590 315 610Q330 580 345 640Z','#f2d15c',N)
  +R(160,170,60,40,'#4fa3e0',6)+R(400,160,50,50,'#f2d15c',25)+frame(560,120,180,220,woodD,P('M10 180Q70 60 156 150V196H10Z','#8cc96b',N)+C(110,60,22,'#f2a65a',N))+frame(770,180,120,120,'#3d7a8c',C(48,48,30,'#f49ac1',N))
  +lampH(800,0,'#3d7a8c')+radiator(1070)+socket(600)+base('#5e9a89')+woodFloor('#e8c194','#d4a574')+P('M1000 640L1380 640L1500 960L900 960Z','#fff',`${N} opacity=".14"`),
 kueche:()=>wallC('#fdf4e3')+`<defs><pattern id="kt" width="60" height="60" patternUnits="userSpaceOnUse"><rect width="60" height="60" fill="#e8f3ef"/><path d="M0 0H60V60" fill="none" stroke="#cfe3dc" stroke-width="4"/></pattern></defs>`+R(0,250,1600,240,'url(#kt)',0,N)
  +R(60,60,700,190,'#e8f1ec',10)+[60,235,410,585].map(x=>R(x+10,72,155,166,'#f7fbf9',8)+R(x+80,200,20,8,'#9aa3ad',4)).join('')+R(40,40,740,24,woodD,6)
  +R(40,470,1000,170,'#e8f1ec',6)+[40,290,540,790].map(x=>R(x+12,520,226,110,'#f7fbf9',8)+R(x+110,530,30,8,'#9aa3ad',4)).join('')+R(30,450,1020,30,'#9c6b4a',8)
  +R(300,380,40,70,'#cfd6dd',6)+R(150,410,80,40,'#e05a47',8)+R(170,390,40,20,'#e05a47',6)+R(640,400,120,50,'#2a2a33',6)+E(670,398,24,6,'#4a4a58')+E(730,398,24,6,'#4a4a58')+R(830,330,30,120,woodL,4)+C(845,320,18,'#8cc96b')
  +win(1120,110,320,280,'#4f9a6a','tag')+potPlant(1280,410,'#e05a47')+C(950,180,50,'#f7f2e8')+L('M950 180V150M950 180L970 192',4)+lampH(560,0,'#e05a47')+base('#9c6b4a')+checkFloor('#f3ead8','#e0cfae'),
 kinderzimmer:()=>wallC('#e6e9fb')+wallPat('pat-sterne-w')+dado(420,'#f9d3e0','#f49ac1',18)+win(560,100,340,280,'#f7f2e8','tag','#9b7ad8')
  +string(30)+R(120,180,300,20,woodL,4)+R(150,120,60,60,'#e05a47',6)+C(260,150,30,'#f2d15c')+R(320,110,60,70,'#8cc96b',6)+R(120,300,300,20,woodL,4)+books(130,300,6,2)
  +frame(1040,120,150,180,'#f49ac1',P(STAR(63,78,40),'#f2d15c',N))+frame(1230,170,140,140,'#7fd3ea',C(58,58,36,'#e05a47',N)+C(46,48,6,'#fff',N))
  +radiator(630)+socket(980)+base('#f49ac1')+woodFloor('#f1d2a8','#dfb987'),
 bad:()=>wallC('#e9f6f8')+`<defs><pattern id="bt" width="80" height="80" patternUnits="userSpaceOnUse"><rect width="80" height="80" fill="#bfe8ee"/><path d="M0 0H80V80" fill="none" stroke="#a3d8e0" stroke-width="5"/></pattern></defs>`+dado(280,'url(#bt)','#7fc3cf')
  +win(1200,90,240,160,'#f7f2e8','tag')+R(1200,90,240,160,'#fff',0,`${N} opacity=".45"`)+E(560,200,90,120,'#cfd6dd')+E(560,200,76,106,'#d6eef6')+R(470,340,180,14,'#cfd6dd',6)+R(500,320,30,24,'#f49ac1',4)+R(560,316,20,28,'#8cc96b',4)
  +R(860,180,24,24,'#cfd6dd',12)+L('M872 204V330',6)+R(800,320,150,12,'#cfd6dd',6)+R(820,330,48,160,'#f49ac1',8)+R(876,330,48,140,'#7fd3ea',8)
  +R(160,120,200,20,'#cfd6dd',6)+R(180,80,40,40,'#f2d15c',8)+R(240,90,50,30,'#fff',6)+C(320,100,20,'#8cc96b')+base('#7fc3cf')+tileFloor('#f4f8f8','#cfe1e4',80)+E(800,820,120,40,'#7fd3ea',`${N} opacity=".5"`),
 schlafzimmer:()=>wallC('#e8ddf0')+wd(Array.from({length:20},(_,k)=>R(k*80,0,40,FY,'#ddd0ea',0,N)).join(''))+win(220,110,320,290,'#a5683f','nacht','#3d5aa8')
  +frame(760,130,260,170,woodD,P('M10 140Q80 40 140 110Q180 60 236 120V146H10Z','#7fd3ea',N)+C(180,50,20,'#f2d15c',N))+frame(1080,160,110,140,'#c46a9b',P(HEART(43,56,24),'#f49ac1',N))
  +lampH(1350,0,'#9b7ad8')+radiator(1300,180)+socket(700)+base('#9b7ad8')+woodFloor('#d9b48a','#c39b6e'),
 spielzimmer:()=>wallC('#fff1c9')+wd(Array.from({length:8},(_,k)=>C(100+k*200,120,40,['#e05a47','#4fa3e0','#8cc96b','#f49ac1'][k%4],`${N} opacity=".25"`)).join(''))+dado(440,'#f2d15c','#f2a65a')
  +win(1060,110,360,260,'#4fa3e0','stadt')+R(120,160,400,260,'#2f6f65',10)+R(132,172,376,236,'#3d7a8c',4)+`<text x="320" y="300" text-anchor="middle" font-family="Fredoka" font-size="64" fill="#fff" class="n">1+1=2</text>`+R(120,420,400,14,woodD,4)
  +[620,700,780,860].map((x,k)=>R(x,140,60,90,['#e05a47','#8cc96b','#4fa3e0','#f49ac1'][k],6)+C(x+30,166,14,'#fff',N)).join('')+P('M600 120L960 120','none')
  +socket(560)+base('#f2a65a')+checkFloor('#7fd3ea','#9fe0ee'),
 dachboden:()=>wallC('#d6b48a')+Array.from({length:12},(_,k)=>L(`M${k*140} 0V640`,4)).join('')+P('M0 0L560 0L0 420Z','#8a5a3b')+P('M1600 0L1040 0L1600 420Z','#8a5a3b')+L('M0 420L560 0M1600 420L1040 0',10)
  +C(800,240,110,woodD)+C(800,240,92,'#bfe3f0')+cloud(780,230,.5)+R(794,148,12,184,woodD)+R(708,234,184,12,woodD)
  +L('M600 0V160',3)+C(600,176,18,'#fff3b0')+glow(600,176,90)+P('M1180 300l60 0l-30 -40z','none')+L('M1200 90q40 30 80 0q-20 40 0 70q-40-10-80 0q20-30 0-70',2)
  +R(180,500,160,140,'#c9a97a',6)+R(180,500,160,20,'#a5835a',4)+R(360,540,120,100,'#c9a97a',6)+L('M180 560H340M360 580H480',2)+base('#8a5a3b')+woodFloor('#c49a6c','#a87f55'),
 terrasse:()=>sky('sk1')+sun(1360,150)+cloud(420,140,1)+cloud(900,90,.7)+skyline(560)+R(0,560,1600,80,'#a3c9a8',0,N)
  +railing(470)+string(60)+R(0,FY,1600,360,'#c9a27a',0,N)+`<path d="M0 712H1600M0 784H1600M0 856H1600M0 928H1600" style="stroke:#b08a62;stroke-width:4"/>`
  +potPlant(140,640,'#e05a47')+potPlant(1480,640,'#4fa3e0'),
 /* ---------- Einkaufsladen ---------- */
 lager:()=>wallC('#c8c0b4')+`<path d="M0 160H1600M0 320H1600M0 480H1600" style="stroke:#b3aa9c;stroke-width:4"/>`+pipes('#a39a8c')
  +[100,620,1140].map(x=>R(x,180,400,20,'#e05a47')+R(x,380,400,20,'#e05a47')+R(x,580,400,20,'#e05a47')+R(x,170,16,470,'#3d5aa8')+R(x+384,170,16,470,'#3d5aa8')+[0,1,2].map(r=>[0,1,2].map(c=>R(x+30+c*120,90+r*200,100,90,'#d6a86a',4)+L(`M${x+30+c*120} ${135+r*200}H${x+130+c*120}`,3)).join('')).join('')).join('')
  +base('#6c757d')+tileFloor('#9a9a9a','#8a8a8a',200)+R(0,780,1600,16,'#f2d15c',0,N)+R(0,900,1600,16,'#f2d15c',0,N),
 obst:()=>wallC('#fff4dc')+R(0,0,1600,120,'#4f9a6a',0,N)+Array.from({length:16},(_,k)=>P(`M${k*100} 120H${k*100+100}V150A50 50 0 0 1 ${k*100} 150Z`,k%2?'#fff':'#4f9a6a')).join('')+sign(520,180,560,'Obst & Gemüse','#4f9a6a')
  +base('#4f9a6a')+checkFloor('#f4efe4','#e3dccd')+[[150,'Äpfel & Birnen'],[480,'Bananen & Zitrus'],[810,'Beeren & Trauben'],[1140,'Gemüse']].map(([x,t])=>fixSlot('stand',st=>pStand(x,310,t,st),[x-30,360,370,310])).join(''),
 markt:()=>wallC('#eef3f6')+R(0,0,1600,120,'#e05a47',0,N)+sign(150,150,300,'Supermarkt','#e05a47')
  +base('#9aa3ad')+tileFloor('#f4f4f2','#dedcd6',100)+fixSlot('brot',st=>breadRack(150,430,st),[118,236,344,430])+fixSlot('regal',st=>mShelf(460,820,st),[440,110,400,560])+fixSlot('regal',st=>mShelf(860,1220,st),[840,110,400,560])+fixSlot('kuehl',st=>fridgeW(1240,1462,st),[1214,236,274,430]),
 mode:()=>wallC('#fbe7ec')+wallPat('pat-wand2')+sign(560,60,480,'Mode & Schuhe','#c46a9b')
  +R(160,180,420,20,'#cfd6dd',6)+[190,250,310,370,430,490].map((x,k)=>L(`M${x+20} 200v12`,3)+P(`M${x} 222L${x+20} 210L${x+40} 222L${x+46} 330H${x-6}Z`,['#e05a47','#4fa3e0','#f2d15c','#9b7ad8','#8cc96b','#f49ac1'][k])).join('')
  +R(1040,160,400,20,woodD,4)+R(1040,280,400,20,woodD,4)+R(1040,400,400,20,woodD,4)+[1060,1150,1240,1330].map((x,k)=>P(`M${x} 160Q${x} 130 ${x+30} 130H${x+60}Q${x+80} 140 ${x+80} 160Z`,['#e05a47','#4a4a58','#f2d15c','#f49ac1'][k])+P(`M${x} 280Q${x} 250 ${x+30} 250H${x+60}Q${x+80} 260 ${x+80} 280Z`,['#4fa3e0','#a5683f','#8cc96b','#9b7ad8'][k])).join('')
  +E(800,360,70,150,woodL)+E(800,360,58,138,'#d6eef6')+base('#c46a9b')+woodFloor('#e9d3c0','#d4b9a0'),
 umkleide:()=>wallC('#f3e9f6')+[200,700,1200].map(x=>R(x-20,80,340,20,'#9aa3ad',6)+P(`M${x} 100H${x+300}V600Q${x+260} 580 ${x+230} 600Q${x+190} 570 ${x+150} 600Q${x+110} 570 ${x+70} 600Q${x+40} 580 ${x} 600Z`,['#c46a9b','#4f9a6a','#3d5aa8'][[200,700,1200].indexOf(x)])+L(`M${x+70} 110V590M${x+150} 110V590M${x+230} 110V590`,2)).join('')
  +base('#9b7ad8')+tileFloor('#c9b6d9','#bba6cd',240)+E(800,820,300,60,'#b39cc9',N),
 /* ---------- Kaffeehaus ---------- */
 cafe:()=>wallC('#cfe5dc')+wd(rw({pat:'pat-fliese'})+R(0,0,1600,440,'url(#pat-fliese)',0,N))+wains('#2f6f65','#3a8075',440)+win(110,90,340,440,'#5a3a2a','herbst')
  +lampH(620,0,'#24574f')+lampH(900,0,'#24574f')+glow(620,60,70)+glow(900,60,70)+sign(560,220,420,'Café Wolke')
  +R(1020,160,440,18,woodD,4)+[1040,1120,1200,1280,1360].map((x,k)=>R(x,100,50,60,['#f7f2e8','#4fa3e0','#f7f2e8','#e05a47','#f7f2e8'][k],8)).join('')+R(1020,300,440,18,woodD,4)+potPlant(1100,300,'#f2a65a')+books(1200,300,5,1)
  +base('#24574f')+woodFloor('#e5c39a','#cfa676'),
 theke:()=>wallC('#cfe5dc')+rw({dado:[440,'#2f6f65','#24574f',14],base:'#24574f'})+wd(rw({pat:'pat-fliese'})+R(0,0,1600,440,'url(#pat-fliese)',0,N))+R(0,440,1600,200,'#2f6f65',0,N)+R(160,40,470,300,'#2a2a33',14)+`<g font-family="Fredoka" font-size="34" fill="#fff" class="n"><text x="200" y="110">Kakao  2,50</text><text x="200" y="170">Kuchen  3,00</text><text x="200" y="230">Croissant  1,80</text><text x="200" y="290">Eis  1,50</text></g>`
  +R(700,0,30,440,woodD)+R(720,120,820,18,woodD,4)+R(720,260,820,18,woodD,4)+[760,860,960,1060,1160,1260,1360,1460].map((x,k)=>k%2?E(x+30,106,40,16,'#e0a35a'):P(`M${x} 120Q${x+30} 76 ${x+60} 120Z`,'#d08c4a')).join('')+[760,900,1040,1180,1320].map((x,k)=>E(x+40,240,40,22,k%2?'#c46a3b':'#e8b86d')).join('')
  +R(730,440,760,200,'#24574f',6)+[750,940,1130,1320].map(x=>R(x,462,170,160,'#2f6f65',6)+R(x+74,530,22,8,'#c9a97a',3)).join('')+P('M722 444H1500L1496 410H726Z','#8a4b2a')+R(720,430,782,16,'#6b3a22',4)
  +woodFloor('#e5c39a','#cfa676'),
 backstube:()=>wallC('#f6efe4')+rw({dado:[300,'url(#pat-fliese)','#b5d3c6',10]})+R(0,300,1600,340,'url(#pat-fliese)',0,N)+R(120,140,420,500,'#9aa3ad',16)+R(150,180,360,140,'#4a4a58',10)+R(170,200,320,100,'#f2853d',6,`fill-opacity=".6"`)+R(150,350,360,140,'#4a4a58',10)+R(170,370,320,100,'#f2853d',6,`fill-opacity=".6"`)+C(500,530,10,'#e05a47')+C(460,530,10,'#f2d15c')
  +[700,820,940].map((x,k)=>R(x,380,100,140,'#f7f2e8',30)+`<text x="${x+50}" y="470" text-anchor="middle" font-family="Fredoka" font-size="26" fill="#a5683f" class="n">Mehl</text>`).join('')
  +R(1060,180,400,18,woodD,4)+R(1060,320,400,18,woodD,4)+[1080,1180,1280,1380].map(x=>R(x,140,70,40,'#cfd6dd',6)+E(x+35,280,40,30,'#e0a35a')).join('')+base('#9aa3ad')+tileFloor('#efe6d8','#d8ccb8',100),
 dachcafe:()=>sky('sk2','#f7b98a','#fde3c8')+C(1300,260,90,'#ffd84d')+skyline(580)+R(0,560,1600,80,'#c4b2a0',0,N)+railing(480,'#2f6f65')+string(80)
  +[300,1100].map(x=>R(x-6,280,12,360,'#f7f2e8')+P(`M${x-180} 300Q${x} 160 ${x+180} 300Z`,'#e05a47')+P(`M${x-100} 300Q${x-60} 200 ${x} 186Q${x-30} 220 ${x-40} 300Z`,'#fff')).join('')
  +R(0,FY,1600,360,'#d8b896',0,N)+tileFloor('#d8b896','#c4a27e',120),
 /* ---------- Krankenhaus ---------- */
 empfang:()=>wallC('#eaf4f2')+dado(440,'#bfe3dc','#7fc3b4')+sign(500,80,600,'Krankenhaus','#3d7a8c')+R(770,180,60,160,'#e05a47',8)+R(720,230,160,60,'#e05a47',8)
  +R(220,330,380,16,woodD,4)+[0,1,2,3,4,5,6,7].map(k=>R(236+k*44,250,34,80,['#4fa3e0','#e05a47','#f2d15c','#8cc96b','#9b7ad8','#4fa3e0','#f2a65a','#5ec7c2'][k],4)+R(244+k*44,300,18,10,'#fff',2,N)).join('')
  +win(1100,120,360,260,'#f7f2e8','stadt')+base('#7fc3b4')+tileFloor('#f4f8f8','#d6e6e6',100),
 wartezimmer:()=>wallC('#fdf6e8')+dado(440,'#f2d6a8','#e8a87c')+R(160,120,300,200,'#f7f2e8',8)+`<text x="310" y="180" text-anchor="middle" font-family="Fredoka" font-size="40" fill="#3d7a8c" class="n">Bitte warten</text>`+`<text x="310" y="260" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="70" fill="#e05a47" class="n">12</text>`
  +[500,640,780,920].map(x=>R(x,500,120,20,'#4fa3e0',6)+R(x,420,120,80,'#4fa3e0',14)+L(`M${x+10} 520V640M${x+110} 520V640`,5)).join('')+R(1150,200,260,180,'#5ec7c2',10)+R(1166,216,228,148,'#bfe8ee',4)+P('M1200 300Q1230 280 1260 300Q1230 320 1200 300ZM1200 300L1186 290V310Z','#f2a65a',N)
  +R(1100,500,360,140,'#f2d15c',20)+C(1180,560,22,'#e05a47')+R(1240,540,60,50,'#4fa3e0',6)+base('#e8a87c')+tileFloor('#f7efe2','#e6d8c2',100),
 behandlung:()=>wallC('#e7f3f7')+wd(R(0,0,1600,FY,'url(#pat-fliese)',0,`${N} opacity=".5"`))+R(140,120,180,260,'#fff',8)+[0,1,2,3,4].map(k=>`<text x="230" y="${180+k*44}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${44-k*7}" fill="#2a2a33" class="n">${['E','F P','T O Z','L P E D','P E C F D'][k]}</text>`).join('')
  +R(480,140,300,380,'#f7f2e8',10)+R(494,154,272,170,'#d6eef6',4)+[520,580,640,700].map((x,k)=>R(x,200,30,60,['#e05a47','#4fa3e0','#f2d15c','#8cc96b'][k],6)).join('')+R(494,340,272,160,'#eef2f5',4)+R(620,400,30,8,'#9aa3ad',3)
  +R(900,330,600,310,'#cfe3e8',6)+R(880,300,640,40,'#7fc3cf',10)+R(1000,250,180,50,'#fff',20)+R(980,400,60,240,'#9aa3ad',4)+base('#7fc3cf')+tileFloor('#f4f8f8','#cfe1e4',100),
 roentgen:()=>wallC('#2f4858')+R(200,100,560,400,'#1b263b',16)+R(220,120,520,360,'#0e1a2a',8)+`<g style="stroke:#cfe8ff;stroke-width:8;fill:none;stroke-linecap:round"><circle cx="480" cy="190" r="44"/><path d="M480 234V420M420 270H540M410 300Q480 330 550 300M410 330Q480 360 550 330M410 360Q480 390 550 360M480 420L440 470M480 420L520 470M420 270L380 360M540 270L580 360"/></g>`
  +R(900,120,500,40,'#9aa3ad',10)+R(1120,160,60,200,'#9aa3ad')+R(1040,360,220,80,'#cfd6dd',20)+C(1150,400,24,'#e05a47')+R(1000,520,300,120,'#cfd6dd',10)+base('#1b263b')+tileFloor('#5c6b78','#4a5866',100),
 krankenzimmer:()=>wallC('#f3f6ee')+dado(440,'#d8ebc8','#8cc96b')+win(640,100,340,260,'#f7f2e8','tag')+R(1100,40,20,560,'#9aa3ad')+L('M200 60H1500',6)+P('M1120 70Q1180 320 1130 600H1400Q1440 320 1400 70Z','#a7d3e8')+L('M1200 80Q1220 340 1200 600M1300 80Q1320 340 1300 600',2)
  +R(140,160,240,160,'#2a3a5a',10)+R(156,176,208,128,'#0e1a2a',4)+CL('M170 240H220L235 200L255 280L270 240H350','#5fe0ff',5)+R(250,320,20,320,'#9aa3ad')+C(1020,300,40,'#f7f2e8')+P('M1000 300h40M1020 280v40','none')+base('#8cc96b')+tileFloor('#f4f8f2','#dde8d4',100),
 heli:()=>sky('sk3')+sun(1400,130)+cloud(300,120,1)+cloud(800,200,.8)+skyline(600)+R(0,FY,1600,360,'#6c757d',0,N)+E(800,820,420,120,'#f2d15c')+E(800,820,380,104,'#6c757d')+`<text x="800" y="880" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="150" fill="#f7f2e8" class="n">H</text>`
  +railing(520,'#e05a47')+R(120,340,10,300,'#9aa3ad')+P('M130 340L280 370L280 410L130 400Z','#f2853d')+L('M180 350V400M230 360V406',3),
 /* ---------- Schule ---------- */
 mensa:()=>wallC('#fef0d8')+rw({dado:[300,'url(#pat-fliese)','#b5d3c6',10]})+R(0,300,1600,340,'url(#pat-fliese)',0,N)+sign(160,100,320,'Mensa','#e8743b')+R(500,60,500,200,'#2a2a33',12)+`<g font-family="Fredoka" font-size="34" fill="#fff" class="n"><text x="540" y="120">Mo: Nudeln</text><text x="540" y="170">Di: Pizza</text><text x="540" y="220">Mi: Suppe</text></g>`
  +R(200,470,1200,170,'#b7c0c6',6)+P('M192 474H1408L1402 452H198Z','#9aa3ad')+[[300,'#9aa3ad',70],[480,'#e05a47',56],[680,'#9aa3ad',80],[900,'#4fa3e0',60],[1120,'#9aa3ad',66],[1300,'#f2a65a',52]].map(([x,c,w])=>R(x-w/2,452-w*.9,w,w*.9,c,8)+R(x-w/2-6,452-w*.9-8,w+12,12,dk(c,.2),5)).join('')
  +R(260,310,500,14,'#9aa3ad',4)+[300,370,440,510,580,650,720].map((x,k)=>E(x,300,26,8,'#fff8ec')).join('')+base('#9aa3ad')+checkFloor('#f2ead8','#e0d2b4'),
 eingang:()=>wallC('#eef0f5')+dado(440,'#c3cde0','#3d5aa8')+sign(560,70,480,'Grundschule','#3d5aa8')
  +Array.from({length:8},(_,k)=>R(80+k*110,200,100,440,['#4fa3e0','#e05a47','#f2d15c','#8cc96b'][k%4],6)+R(100+k*110,240,60,10,'#fff',3,N)+R(100+k*110,264,60,10,'#fff',3,N)+R(150+k*110,400,14,40,'#3b2622',4)).join('')
  +R(1080,200,400,260,'#c9a97a',10)+[[1100,220,'#fff3b0'],[1240,230,'#bfe3f0'],[1340,300,'#f49ac1'],[1120,330,'#d6f0c6']].map(([x,y,c])=>R(x,y,110,100,c,4)+C(x+55,y+8,8,'#e05a47')).join('')+base('#3d5aa8')+tileFloor('#f4f4f2','#dcdcd8',100),
 klasse:()=>wallC('#f8f3e6')+dado(440,'#e8d6b6','#a5683f')+R(260,100,860,320,'#6b4a2e',14)+R(280,120,820,280,'#2f5a48',6)+`<g font-family="Fredoka" font-size="56" fill="#f7f2e8" class="n"><text x="320" y="200">A B C   1 2 3</text><text x="320" y="290">3 + 4 = 7</text></g>`+R(400,410,200,12,'#a5683f',4)+R(430,400,40,10,'#fff',3)
  +Array.from({length:10},(_,k)=>R(160+k*128,30,112,50,['#e05a47','#4fa3e0','#f2d15c','#8cc96b','#9b7ad8'][k%5],6)+`<text x="${216+k*128}" y="70" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="36" fill="#fff" class="n">${'ABCDEFGHIJ'[k]}</text>`).join('')
  +win(1180,150,260,240,'#f7f2e8','tag')+C(200,250,54,'#f7f2e8')+L('M200 250V214M200 250L228 266',5)+base('#a5683f')+woodFloor('#d8b48a','#c39b6e'),
 kunst:()=>wallC('#fdf7ee')+[[100,80,'#e05a47'],[300,160,'#f2d15c'],[600,60,'#4fa3e0'],[1100,120,'#8cc96b'],[1400,200,'#9b7ad8']].map(([x,y,c])=>P(`M${x} ${y}q30 -20 50 10q30 -10 30 20q20 30 -10 40q-10 30 -40 10q-30 10 -40 -20q-30 -20 10 -60z`,c,`${N} opacity=".55"`)).join('')
  +L('M100 300H900',3)+[150,320,490,660].map((x,k)=>L(`M${x+70} 300v10`,3)+R(x,306,140,110,'#fff',3)+[C(x+70,360,30,'#f2d15c',N),P(`M${x+20} 400L${x+70} 330L${x+120} 400Z`,'#8cc96b',N),P(HEART(x+70,362,26),'#f49ac1',N),C(x+50,350,20,'#4fa3e0',N)+C(x+90,370,24,'#e05a47',N)][k]).join('')
  +win(1100,140,360,280,'#f2a65a','tag')+R(1000,480,560,160,woodL,8)+[1040,1140,1240,1340,1440].map((x,k)=>R(x,420,50,60,['#e05a47','#4fa3e0','#f2d15c','#8cc96b','#9b7ad8'][k],8)+R(x+20,370,10,50,woodL,3)).join('')+base('#a5683f')+woodFloor('#dcc5a6','#c9ad88')+E(600,820,60,20,'#4fa3e0',`${N} opacity=".5"`)+E(400,900,40,14,'#e05a47',`${N} opacity=".5"`),
 musik:()=>wallC('#2f3e5e')+wd(Array.from({length:10},(_,k)=>R(k*160,0,80,FY,'#36486c',0,N)).join(''))+[[200,200],[500,140],[900,220],[1300,160]].map(([x,y])=>P(`M${x} ${y}v-60h40v14h-28v46`,'#f2d15c')+E(x-10,y,16,12,'#f2d15c')).join('')
  +L('M200 360H1400',3)+[300,560,820,1080].map((x,k)=>[E(x,460,40,90,'#e8743b')+R(x-6,300,12,120,'#6b4128'),R(x-60,400,120,90,'#e05a47',8)+E(x,400,60,14,'#f7f2e8'),R(x-20,330,40,160,'#cfd6dd',6)+C(x,330,30,'#f2d15c'),R(x-70,380,140,110,'#9b7ad8',10)+C(x,435,30,'#2a2a33')][k]).join('')
  +base('#1f2a44')+woodFloor('#b08a62','#97724d'),
 sternwarte:()=>R(0,0,1600,1000,'#141d3a',0,N)+Array.from({length:80},(_,k)=>C((k*197)%1600,(k*83)%600,1+(k%3),'#fff',N)).join('')+C(1200,180,70,'#f7f2e8')+C(1180,170,14,'#d9d9d9',N)+C(1220,200,10,'#d9d9d9',N)+P('M0 640Q800 480 1600 640Z','#2a3560')
  +P('M300 640Q300 360 600 360Q900 360 900 640Z','#9aa3ad')+R(560,360,80,280,'#2a3560',0,N)+`<g transform="rotate(-30 600 470)">${R(560,380,240,60,'#3d5aa8',20)}</g>`+R(0,FY,1600,360,'#3a456e',0,N)+tileFloor('#3a456e','#2f3a60',120)
};

/* ---------- Häuser und Etagen ---------- */
/* Supermarkt-Möbel an der Wand (die Waren darauf sind echte Sachen zum Nehmen) */
const fShadow=(x1,x2)=>E((x1+x2)/2,FY+10,(x2-x1)/2+16,12,'#2b1d1a',`${N} opacity=".12"`);
/* Arten der festen Möbel: [Name, Farben …] */
const FIXK={
 stand:{a:'Der Obststand',pr:'er',pl:'Obststände',t:'Obststand',st:[['Holz',{l:'#d6a774',d:'#a8743f',i:'#6b4a2e',j:'#553a24'}],['Grün',{l:'#86c784',d:'#4f9a6a',i:'#2f5f43',j:'#24503a'}],['Weiß',{l:'#f4efe4',d:'#c9bfae',i:'#8a7f70',j:'#6f6658'}],['Rot',{l:'#ea7b70',d:'#b8453c',i:'#6b2a24',j:'#58221d'}],['Blau',{l:'#86bde4',d:'#3d7aa8',i:'#2a4a66',j:'#203c55'}],['Rosa',{l:'#f7b3c6',d:'#d2708f',i:'#7a3b52',j:'#633043'}]]},
 brot:{a:'Das Bäckerei-Regal',pr:'es',pl:'',t:'Bäckerei-Regal',st:[['Orange',{a:'#e8743b',l:'#d6a774',d:'#a8743f',b:'#f3e2c4'}],['Rot',{a:'#e05a47',l:'#d6a774',d:'#a8743f',b:'#f3e2c4'}],['Blau',{a:'#4fa3e0',l:'#e8e2d6',d:'#9aa3ad',b:'#eef3f6'}],['Grün',{a:'#5ea84a',l:'#d6a774',d:'#a8743f',b:'#eef5e4'}],['Rosa',{a:'#ff8fa3',l:'#f4efe4',d:'#c9bfae',b:'#fff1f4'}],['Dunkles Holz',{a:'#3d5aa8',l:'#8a5a3b',d:'#5e3a22',b:'#e9d3b0'}]]},
 regal:{a:'Das Regal',pr:'es',pl:'Regale',t:'Regal',st:[['Metall',{b:'#dfe4e8',p:'#9aa3ad',s:'#b8c0c8',l:'#fff',perf:1}],['Holz',{b:'#ecd3aa',p:'#a8743f',s:'#c99a62',l:'#f6e6c8',wood:1}],['Weiß',{b:'#f8f8f6',p:'#cfd6dd',s:'#e3e8ec',l:'#fff',perf:1}],['Rosa',{b:'#ffdbe4',p:'#e58aa5',s:'#f4a9bd',l:'#fff5f8'}],['Mint',{b:'#d3f0e9',p:'#5fb3a1',s:'#9fd9d1',l:'#f2fbf9'}],['Sternenhimmel',{b:'#3e4c70',p:'#26306b',s:'#6a7aa0',l:'#9aa8c8',stars:1}]]},
 kuehl:{a:'Das Kühlregal',pr:'es',pl:'',t:'Kühlregal',st:[['Blau',{b:'#7fd3ea',t:'#4fa3e0',i:'#eaf9fd',s:'#b8d8e4'}],['Mint',{b:'#a6e3d3',t:'#3fae94',i:'#effbf7',s:'#bfe3d8'}],['Rosa',{b:'#ffc6d4',t:'#ff7a9c',i:'#fff3f6',s:'#f2c9d4'}],['Silber',{b:'#cdd4db',t:'#7d8994',i:'#f4f6f8',s:'#d5dbe1'}],['Lila',{b:'#cfbcf2',t:'#8f6fd1',i:'#f6f1ff',s:'#d9cdef'}],['Gelb',{b:'#f7e08a',t:'#e0a92a',i:'#fffbea',s:'#efe0a8'}]]},
 truhe:{a:'Die Kühltruhe',pr:'sie',pl:'',t:'Kühltruhe',st:[['Weiß',{b:'#f4f6f8',s:'#4fa3e0',r:'#dfe5ea',i:'#d9f2fb'}],['Blau',{b:'#5aa9e6',s:'#f4f6f8',r:'#3d86c4',i:'#d9f2fb'}],['Rot',{b:'#e8604f',s:'#fff8ec',r:'#c0453a',i:'#dff4fb'}],['Mint',{b:'#9fd9d1',s:'#2f8f7f',r:'#78bfb5',i:'#e2f7f4'}],['Gelb',{b:'#f7d65c',s:'#3d5aa8',r:'#d9b53a',i:'#e2f5fb'}],['Lila',{b:'#b49be6',s:'#fff8ec',r:'#8f6fd1',i:'#e6e9fb'}]]}};
const fixC=(k,st)=>(FIXK[k].st[st]||FIXK[k].st[0])[1];
const pStand=(x,w,t,st=0)=>{const c=fixC('stand',st),wl=c.l,wd=c.d;
 return fShadow(x,x+w)+R(x+6,392,w-12,FY-392,c.i,4)+R(x-8,382,16,FY+14-382,wd,4)+R(x+w-8,382,16,FY+14-382,wd,4)
  +R(x+8,418,w-16,52,c.j,3,N)+R(x-4,466,w+8,24,wl,4)+CL(`M${x} 478H${x+w}`,wd,2)
  +R(x+8,500,w-16,60,c.j,3,N)+R(x-4,556,w+8,26,wl,4)+CL(`M${x} 569H${x+w}`,wd,2)
  +R(x+2,582,w-4,FY+6-582,wl,3)+CL(`M${x+4} 600H${x+w-4}M${x+4} 622H${x+w-4}`,wd,2)
  +R(x+w/2-84,588,168,34,'#2f3b36',7)+`<text x="${x+w/2}" y="611" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="17" fill="#fff" class="n">${t}</text>`};
const breadRack=(x1,x2,st=0)=>{const c=fixC('brot',st),w=x2-x1,wl=c.l,wd=c.d;let s=fShadow(x1,x2)+R(x1+6,292,w-12,FY-292,c.b,4)+R(x1-8,276,16,FY+14-276,wd,4)+R(x2-8,276,16,FY+14-276,wd,4);
 s+=P(`M${x1-18} 256H${x2+18}L${x2+8} 290H${x1-8}Z`,c.a)+Array.from({length:Math.ceil((w+16)/40)},(_,k)=>P(`M${x1-8+k*40} 290h40v8a20 20 0 0 1 -40 0Z`,k%2?'#fff8ec':c.a)).join('')
  +`<text x="${(x1+x2)/2}" y="281" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="21" fill="#fff" class="n">Bäckerei</text>`;
 [390,506,620].forEach(y=>{s+=R(x1-2,y,w+4,14,wl,4)+CL(`M${x1} ${y+7}H${x2}`,wd,2)});return s};
const mShelf=(x1,x2,st=0)=>{const c=fixC('regal',st),w=x2-x1;let s=fShadow(x1,x2)+R(x1,130,w,FY-130,c.b,6)+(c.perf?R(x1,130,w,FY-130,'url(#pat-perf)',6,N):'')
  +(c.wood?Array.from({length:Math.floor(w/64)},(_,k)=>CL(`M${x1+40+k*64} 136V${FY-6}`,dk(c.b,.14),2)).join(''):'')
  +(c.stars?Array.from({length:Math.floor(w/26)},(_,k)=>C(x1+14+((k*53)%(w-28)),146+((k*89)%(FY-170)),k%4?1.8:3,'#fff3b0',`${N} opacity=".8"`)).join(''):'')
  +R(x1-6,122,14,FY+14-122,c.p,4)+R(x2-8,122,14,FY+14-122,c.p,4);
 [250,370,490,610].forEach(y=>{s+=R(x1-2,y,w+4,12,c.s,3)+R(x1+4,y+12,w-8,10,c.l,2)});return s};
const fridgeW=(x1,x2,st=0)=>{const c=fixC('kuehl',st),w=x2-x1;
 return fShadow(x1,x2)+R(x1,248,w,FY+12-248,c.b,10)+R(x1+12,280,w-24,FY-20-280,c.i,6)+R(x1,248,w,28,c.t,8)
  +`<text x="${(x1+x2)/2}" y="270" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="19" fill="#fff" class="n">Kühlregal</text>`
  +[390,500,610].map(y=>R(x1+12,y,w-24,10,c.s,2)).join('')+R(x1+6,FY-10,w-12,22,c.t,4)};
const BUILD=[
 {id:'haus',name:'Mein Haus',wall:'#f2c38b',roof:'#c9573f',floors:[
  {id:'keller',name:'Keller',rooms:['waschkeller','werkstatt']},
  {id:'eg',name:'Erdgeschoss',rooms:['flur','wohnzimmer','kueche']},
  {id:'og1',name:'1. Stock',rooms:['kinderzimmer','bad']},
  {id:'og2',name:'2. Stock',rooms:['schlafzimmer','spielzimmer']},
  {id:'dach',name:'Dach',rooms:['dachboden','terrasse']}]},
 {id:'laden',name:'Einkaufsladen',wall:'#cfe3c4',roof:'#4f9a6a',floors:[
  {id:'keller',name:'Lager',rooms:['lager']},
  {id:'eg',name:'Supermarkt',rooms:['obst','markt']},
  {id:'og1',name:'Modeladen',rooms:['mode','umkleide']}]},
 {id:'cafe',name:'Kaffeehaus',wall:'#f7d9b8',roof:'#2f6f65',floors:[
  {id:'eg',name:'Café',rooms:['cafe','theke']},
  {id:'og1',name:'Backstube',rooms:['backstube']},
  {id:'dach',name:'Dachterrasse',rooms:['dachcafe']}]},
 {id:'klinik',name:'Krankenhaus',wall:'#eef4f6',roof:'#7fc3cf',floors:[
  {id:'eg',name:'Empfang',rooms:['empfang','wartezimmer']},
  {id:'og1',name:'Behandlung',rooms:['behandlung','roentgen']},
  {id:'og2',name:'Krankenzimmer',rooms:['krankenzimmer']},
  {id:'dach',name:'Landeplatz',rooms:['heli']}]},
 {id:'schule',name:'Schule',wall:'#f2e2b8',roof:'#3d5aa8',floors:[
  {id:'keller',name:'Mensa',rooms:['mensa']},
  {id:'eg',name:'Erdgeschoss',rooms:['eingang','klasse']},
  {id:'og1',name:'1. Stock',rooms:['kunst','musik']},
  {id:'dach',name:'Sternwarte',rooms:['sternwarte']}]}
];
const BMAP={};BUILD.forEach(b=>{BMAP[b.id]=b;b.floors.forEach(f=>f.key=b.id+':'+f.id)});
const floorOf=key=>{const[b,f]=key.split(':');return BMAP[b].floors.find(x=>x.id===f)};
const floorW=key=>floorOf(key).rooms.length*1600;
const _bgCache={};
/* Draußen-Räume: ohne Decke und Seitenwände */
const OPEN_G=new Set(['garten','draussen','zeltplatz','camper']),OPEN_R=new Set(['terrasse','dachcafe','heli','hundewiese','sternwarte']);
const isIn=r=>!OPEN_G.has(r)&&!OPEN_R.has(r);
const BOXDEFS=`<defs><clipPath id="rc"><rect x="0" y="-60" width="1600" height="1120"/></clipPath><linearGradient id="flAO" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2b1d1a" stop-opacity=".16"/><stop offset="1" stop-color="#2b1d1a" stop-opacity="0"/></linearGradient><linearGradient id="aoL" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b1d1a" stop-opacity=".15"/><stop offset="1" stop-color="#2b1d1a" stop-opacity="0"/></linearGradient><linearGradient id="swS" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#2b1d1a" stop-opacity=".2"/><stop offset="1" stop-color="#2b1d1a" stop-opacity=".06"/></linearGradient></defs>`;
/* Seitenwand links (rechts gespiegelt): u = Tiefe 0 vorne .. 1 hinten, yb = Höhe gemessen an der Rückwand */
const swX=u=>BXC+u*(BXS-BXC);
const swY=(u,yb)=>{const yf=FB-(FY-yb)*(FB-CT)/(FY-CT);return yf+(yb-yf)*u};
const swQ=(u1,u2,y1,y2)=>`M${f1(swX(u1))} ${f1(swY(u1,y1))}L${f1(swX(u2))} ${f1(swY(u2,y1))}L${f1(swX(u2))} ${f1(swY(u2,y2))}L${f1(swX(u1))} ${f1(swY(u1,y2))}Z`;
function sideWall(w,side,nb,outer){
 let s=P(swQ(0,1,CT,FY),w.wall||'#efe6da',N);
 if(w.pat)s+=P(swQ(0,1,CT,FY),`url(#${w.pat})`,N);
 if(w.dado){const[t,c,rc,rh]=w.dado;s+=P(swQ(0,1,t,FY),c,N)+P(swQ(0,1,t-10,t-10+rh),rc)}
 if(w.wains){const[c1,c2,t]=w.wains;s+=P(swQ(0,1,t,FY),c1,N)+P(swQ(.2,.8,t+28,FY-22),c2)+P(swQ(0,1,t-12,t+6),dk(c1,.15))}
 if(nb){ /* Durchgang zum Nachbarraum */
  const out=nb==='out',inner=out?'#dff3f8':dk(nb,.32);
  s+=P(swQ(.25,.75,176,FY),'#f7f2e8')+P(swQ(.3,.7,200,FY),inner);
  if(out)s+=P(swQ(.3,.7,470,FY),'#8cc96b',N)+P(swQ(.3,.7,200,280),'#bfe3f0',N);
  else s+=P(swQ(.3,.7,560,FY),dk(nb,.45),N)+P(swQ(.3,.37,200,FY),'#000',`${N} opacity=".18"`);
  s+=P(swQ(.3,.7,200,FY),'none');
 }else if(outer){ /* Fenster in der Außenwand */
  s+=P(swQ(.27,.73,150,410),'#f7f2e8')+P(swQ(.32,.68,172,390),'#bfe3f0')+P(swQ(.32,.68,300,390),'#d6eef6',N)+P(swQ(.32,.5,172,260),'#fff',`${N} opacity=".35"`)
   +P(swQ(.49,.51,172,390),'#f7f2e8')+P(swQ(.32,.68,276,286),'#f7f2e8')+P(swQ(.24,.76,402,418),dk('#f7f2e8',.12));
 }
 s+=P(swQ(0,1,FY-16,FY),w.base||'#c9b8a0');
 s+=P(swQ(0,1,CT,FY),'url(#swS)',`${N} opacity="${side==='L'?.7:1}"`)+P(swQ(0,1,CT,FY),'none');
 return side==='R'?`<g transform="matrix(-1 0 0 1 1600 0)">${s}</g>`:s;
}
function boxOver(p,k,parts,lvl){
 const w=p.w,L=parts[k-1],Rn=parts[k+1];
 const nb=q=>q?(isIn(q.r)?(q.w.wall||'#efe6da'):'out'):null;
 let s=R(BXS,CT,44,FY-CT,'url(#aoL)',0,N)+`<g transform="matrix(-1 0 0 1 1600 0)">${R(BXS,CT,44,FY-CT,'url(#aoL)',0,N)}</g>`+R(0,CT,1600,46,'url(#flAO)',0,N);
 s+=P(`M${BXS} ${FY}L${BXC} ${FB}L${BXC+70} ${FB}L${BXS+36} ${FY}Z`,'#2b1d1a',`${N} opacity=".08"`)+P(`M${1600-BXS} ${FY}L${1600-BXC} ${FB}L${1600-BXC-70} ${FB}L${1600-BXS-36} ${FY}Z`,'#2b1d1a',`${N} opacity=".1"`);
 (w.wins||[]).forEach(([x,y,ww,h,kind])=>{if(kind==='nacht'||y+h>FY-20)return;const y1=FY+Math.max(10,(FY-y-h)*.3),y2=Math.min(FB-20,FY+(FY-y)*.34),sh=(y2-y1)*.5;
  for(const[u1,u2]of[[0,.47],[.53,1]])for(const[t1,t2]of[[0,.46],[.54,1]]){const ya=f1(y1+(y2-y1)*t1),yb=f1(y1+(y2-y1)*t2),xa=x+12+(ww-24)*u1,xb=x+12+(ww-24)*u2;
   s+=P(`M${f1(xa+sh*t1)} ${ya}L${f1(xb+sh*t1)} ${ya}L${f1(xb+sh*t2)} ${yb}L${f1(xa+sh*t2)} ${yb}Z`,'#fffbe6',`${N} opacity=".24"`)}});
 if(p.r!=='dachboden')s+=sideWall(w,'L',nb(L),!L&&lvl!=='keller')+sideWall(w,'R',nb(Rn),!Rn&&lvl!=='keller');
 s+=R(BXC,FB-9,1600-2*BXC,9,dk(w.floor||'#c9a27a',.22),0,N);
 return s;
}
/* Rahmen: Decke, Zwischenwände und Bodenplatte als Schnitt durchs Haus */
function frameCut(parts,cut){
 const n=parts.length,Wd=n*1600,band=k=>{const a=parts[k-1],c=parts[k];return !!((a&&isIn(a.r))||(c&&isIn(c.r)))};
 let s=R(0,FB,Wd,1000-FB,cut,0,N)+R(0,FB+9,Wd,6,lt(cut,.35),0,N),d='';
 parts.forEach((p,k)=>{if(OPEN_G.has(p.r)){_rs=k+3;s+=R(k*1600,FB,1600,1000-FB,'#8a5a3b',0,N)+R(k*1600,FB,1600,6,'#6fae55',0,N);for(let j=0;j<26;j++)s+=E(k*1600+rnd()*1600,FB+10+rnd()*16,6+rnd()*6,4,'#a5734d',N)}});
 parts.forEach((p,k)=>{const x0=k*1600,inn=isIn(p.r),bl=band(k),br=band(k+1),x1=x0+(bl?BXC:0),x2=x0+1600-(br?BXC:0);
  if(inn){s+=R(x0,0,1600,CT,cut,0,N);d+=`M${x1} ${CT}H${x2}`}
  d+=`M${x1} ${FB}H${x2}`;
  if(bl)d+=`M${x1} ${inn?CT:0}V${FB}`;if(br)d+=`M${x2} ${inn?CT:0}V${FB}`;});
 for(let k=0;k<=n;k++)if(band(k)){const x=k*1600,a=Math.max(0,x-BXC),b=Math.min(Wd,x+BXC);s+=R(a,0,b-a,1000,cut,0,N);if(k>0&&k<n)s+=R(x-BXC+8,CT+4,6,FB-CT-8,lt(cut,.35),0,N)}
 return s+`<path d="${d}" style="fill:none;stroke:#3b2622;stroke-width:4"/>`;
}
/* Was jemand in diesen Räumen geändert hat (Wände, Böden, Bilder): gehört zum Zwischenspeicher-Schlüssel */
function floorSig(fl){
 if(typeof S==='undefined'||!S)return'';const W=S.wand||{},PI=S.pics||{},FI=S.fix||{},mine=k=>fl.rooms.includes(k.split(':')[0]);
 return fl.rooms.map(r=>JSON.stringify(W[r]||0)).join('|')+'#'+Object.keys(PI).filter(mine).sort().map(k=>k+'='+JSON.stringify(PI[k])).join(',')
  +'#'+Object.keys(FI).filter(mine).sort().map(k=>k+'='+FI[k]).join(',');
}
function floorBg(key){
 const fl=floorOf(key),sig=floorSig(fl),c=_bgCache[key];
 if(c&&c.sig===sig)return c.s;
 const bld=BMAP[key.split(':')[0]],cut=bld.wall,W=typeof S!=='undefined'&&S&&S.wand||{};
 const parts=fl.rooms.map(r=>{_rw={};_wov=isIn(r)?W[r]||null:null;Object.assign(PICX,{r,p:'a',n:0});Object.assign(FIXX,{r,n:{}});const art=RM[r]();FIXX.r='';_wov=null;return{r,art,w:_rw}});
 let s=BOXDEFS+parts.map((p,k)=>{
  Object.assign(PICX,{r:p.r,p:'b',n:0});const deco=typeof DECO!=='undefined'&&DECO[p.r]?DECO[p.r]():'';
  Object.assign(PICX,{r:p.r,p:'c',n:0});const det=typeof DET!=='undefined'&&DET[p.r]?'<g class="dt">'+DET[p.r]()+'</g>':'';
  return`<g transform="translate(${k*1600} 0)"><g clip-path="url(#rc)">${p.art}${isIn(p.r)?boxOver(p,k,parts,fl.id):''}${deco}${det}</g></g>`}).join('');
 s+=frameCut(parts,cut);
 PICX.r='';_bgCache[key]={sig,s};
 return s;
}
/* Erste Einrichtung pro Etage: [Art, Name, x, y, Spiegeln, Größe] */
const DEF={
 'haus:eg':[['i','teppich2',2300,880],['i','sofa',2150,760],['i','couchtisch',2250,880],['i','sessel',2900,830],['i','lampe',1830,720],['i','kommode',2620,700],['i','tv',2620,560,1,.8],['i','herd',3700,640],['i','kuehlschrank',4300,650],['i','tisch',3650,880],['i','stuhl',3520,900],['i','stuhl',3790,900,-1],['i','apfel',3650,742],['c','mia',2300,940],['c','tom',2850,920],['i','katze',2050,960,-1,.8]],
 'haus:og1':[['i','bett',350,820],['i','teppich',800,900],['i','teddy',262,676,1,.8],['i','kommode',1250,780],['i','ballon',1400,700],['i','badewanne',2400,780],['i','toilette',2050,760],['i','waschbecken',2750,700],['c','noah',800,940]],
 'haus:og2':[['i','bett',600,820],['i','nachttisch',300,780],['i','schrank',1050,720],['i','sitzsack',2300,860],['i','kloetze',2440,940],['i','ball',2000,940]],
 'haus:keller':[['i','waschmaschine',700,760],['i','werkbank',2400,780]],
 'haus:dach':[['i','truhe',500,760,1,.8],['i','sitzsack',2600,860],['i','topfpflanze',2200,760]],
 'laden:eg':[['i','obstkiste',300,880],['i','wagen',1250,905],['i','kasse',2900,850],['c','ben',2010,960]],
 'laden:keller':[['i','obstkiste',600,800],['i','obstkiste',900,820]],
 'laden:og1':[['i','kleiderstaender',800,820],['i','spiegel',1500,600],['i','hocker',2200,880]],
 'cafe:eg':[['i','tisch',800,860],['i','stuhl',680,880],['i','stuhl',920,880,-1],['i','kaffeemaschine',2900,420],['i','croissant',2400,415],['c','paul',2420,700]],
 'cafe:og1':[['i','tisch',900,860],['i','brot',880,722],['i','torte',960,724,1,.7]],
 'cafe:dach':[['i','tisch',500,880],['i','tisch',1100,880],['i','hocker',400,900],['i','hocker',1200,900]],
 'klinik:eg':[['c','ada',520,700],['i','topfpflanze',1550,700]],
 'klinik:og1':[['i','arztkoffer',1150,640],['i','rollstuhl',500,860]],
 'klinik:og2':[['i','krankenbett',600,840],['i','blume',900,840]],
 'klinik:dach':[],
 'schule:eg':[['i','schulbank',2400,820],['i','schulbank',2800,820],['i','schulbank',2400,960],['i','schulbank',2800,960],['c','kim',2000,920],['i','globus',3000,640]],
 'schule:og1':[['i','staffelei',600,840],['i','klavier',2400,780],['i','trommel',2900,880]],
 'schule:keller':[['i','tisch',500,880],['i','tisch',1100,880],['i','pizza',500,742]],
 'schule:dach':[['i','teleskop',1100,880]]
};
