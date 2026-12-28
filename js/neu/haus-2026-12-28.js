/* Haus der Woche ab Montag, 28.12.2026: Honighaus, ein Bienenkorb mit zwei Stockwerken. Dient auch als Vorlage. */
{const{fn,V,Z,K,F,G,schein,T}=ML,{haus,fenster,licht,D_}=Frisch;
const HO='#f3b02f',HD='#c97f12',HL_='#ffe3a1',CR='#fff6e0',BR='#8a5432',BD='#5f3a24',GR='#7da65c';
/* Sechseck mit Mittelpunkt x,y */
const six=(x,y,r)=>'M'+[0,1,2,3,4,5].map(k=>`${f1(x+Math.sin(k*Math.PI/3)*r)} ${f1(y-Math.cos(k*Math.PI/3)*r)}`).join('L')+'Z';
const waben=(x,y,r,l,o)=>l.map(([a,b],i)=>o(x+(a+(b%2?.5:0))*r*1.8,y+b*r*1.56,i)).join('');
const biene=(x,y,z=1,r=0)=>G(x,y,E(-3,-12,8,12,'#e8f6fd',`transform="rotate(-24 -3 -12)"`)+E(8,-12,7,11,'#e8f6fd',`transform="rotate(20 8 -12)"`)+E(0,0,17,12,'#ffcf3f')+CL('M-5 -11.500V11.500M4 -11.500V11.500','#4a2c1c',5)+C(12,-2,2,D_,N)+CL('M14 -9q4 -8 9 -7M10 -10q1 -9 6 -10',D_,2),z,r);
const blume=(x,y,c,r=11)=>petals(6,x,y,r,r*.55,r*.85,c)+C(x,y,r*.5,'#ffd23f');
const tropf=(x,w,y,n,s)=>{let d=`M${x} ${y}H${x+w}`;const b=w/n;for(let k=n-1;k>=0;k--){const t=18+((k*s)%46);d+=`V${y+t}a${f1(b*.25)} ${f1(b*.25)} 0 0 1 ${f1(-b*.5)} 0V${y+12}a${f1(b*.25)} ${f1(b*.2)} 0 0 0 ${f1(-b*.5)} 0`}return d+'Z'};
/* Decke mit Balken und Honigtropfen, die über die Wand laufen */
const balken=c=>V(-4,0,1608,40,c,0)+[220,620,1020,1420].map(x=>V(x-24,0,48,62,dk(c,.12),6)+C(x,48,5,'#e3b44c')).join('');
const leiste=(y,c)=>V(-4,y,1608,15,c,3)+R(-4,y+15,1608,8,'#1d1020',0,`${N} opacity=".08"`);
const nische=(x,y,w,h,c,inhalt)=>P(`M${x-14} ${y+h+14}V${y+w/2}A${w/2+14} ${w/2+14} 0 0 1 ${x+w+14} ${y+w/2}V${y+h+14}Z`,dk(c,.28))+P(`M${x} ${y+h}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w} ${y+w/2}V${y+h}Z`,dk(c,.14))+P(`M${x} ${y+h}V${y+w/2}A${w/2} ${w/2} 0 0 1 ${x+w/2} ${y}Q${x+w*.16} ${y+w*.3} ${x+w*.16} ${y+h}Z`,'#1d1020',`${N} opacity=".1"`)+inhalt;

haus('2026-12-28',{name:'Honighaus',breite:760,wand:CR,dach:HO,
 /* ---------- Vorderseite: ein großer Bienenkorb aus Strohringen ---------- */
 fassade:(l,on)=>{const x=l.cx,ring=[[716,318],[646,326],[576,318],[506,300],[436,272],[366,234],[298,186],[236,126]];
  const f=(a,b,r)=>P(six(a,b,r+11),BR)+(on?`<g class="wf" data-w="${a-r},${b-r},${2*r},${2*r}"></g>`:'')+P(six(a,b,r),on?'#ffe7a3':'#8496a8')+CL(`M${a} ${b-r}V${b+r}M${f1(a-r*.86)} ${b}H${f1(a+r*.86)}`,BR,6)+P(`M${a-r*.5} ${b+r*.3}L${a-r*.1} ${b-r*.6}L${a+r*.15} ${b-r*.6}L${a-r*.25} ${b+r*.4}Z`,'#fff',`${N} opacity=".4"`)+V(a-r-8,b+r+4,2*r+16,13,BR,4)+[-.6,-.2,.2,.6].map((k,i)=>blume(a+k*r*1.3,b+r+2,['#ff7f9f','#fff','#c79bff','#ff9f5a'][i],10)).join('');
  return E(x,GY+7,390,18,'#000',SH)+fn(ring.map(([y,w],i)=>V(x-w,y-34,2*w,76,i%2?'#eeb347':'#f7c662',37)+CL(Array.from({length:Math.floor(w/34)},(_,k)=>{const a=x-w+34+k*(2*w-68)/Math.max(1,Math.floor(w/34)-1);return`M${f1(a-9)} ${y-20}l18 44`}).join(''),'#d99a2c',3)).join('')
   +V(x-54,164,108,46,'#f7c662',22)+P(tropf(x-150,300,212,7,17),'#ffb41f')+P(`M${x-130} 214h80v9h-80Z`,'#fff',`${N} opacity=".45"`)+K(x,154,16,'#e3b44c'))
   +f(x-168,436,46)+f(x+168,436,46)+f(x,372,50)+f(x-214,606,42)+f(x+214,606,42)
   /* Tür mit Vordach */
   +fn(P(`M${x-92} ${GY}V600Q${x-92} 512 ${x} 512Q${x+92} 512 ${x+92} 600V${GY}Z`,BD)+F(`M${x-74} ${GY}V602Q${x-74} 530 ${x} 530Q${x+74} 530 ${x+74} 602V${GY}Z`,'#b5713d')+CL(`M${x-37} 546V${GY-6}M${x} 532V${GY-6}M${x+37} 546V${GY-6}`,'#8f5529',3)+P(six(x,606,29),BD)+P(six(x,606,22),on?'#ffe7a3':'#8496a8')+K(x+54,662,8,'#ffd23f')
    +F(`M${x-128} 522Q${x} 430 ${x+128} 522Q${x+100} 512 ${x+84} 524Q${x+62} 508 ${x+42} 522Q${x+20} 506 ${x} 522Q${x-20} 506 ${x-42} 522Q${x-62} 508 ${x-84} 524Q${x-100} 512 ${x-128} 522Z`,HO)+V(x-118,GY-16,236,18,'#c9b89d',5))
   /* Schild und Laternen */
   +fn(CL(`M${x-300} ${GY}V600`,BD,12)+V(x-376,570,152,62,'#fff3d2',12)+T(x-300,610,27,'Honighaus',BD)+K(x-300,564,8,'#ffd23f'))+[-122,122].map(a=>(on?schein(x+a,624,46):'')+fn(V(x+a-12,604,24,38,'#ffe9a8',5)+V(x+a-16,596,32,10,BD,4)+V(x+a-16,640,32,8,BD,3))).join('')
   +biene(x+306,300,1.5,-12)+biene(x-330,250,1.2,14)+biene(x+120,128,1.1,-20)+CL(`M${x+338} 318q40 26 70 2`,'#fff',3).replace('/>',' stroke-dasharray="3 9"/>')
   /* Blumen davor */
   +[[-352,1],[-332,.8],[286,1],[312,.86],[340,1.05],[-262,.7]].map(([a,z],i)=>CL(`M${x+a} ${GY}V${f1(GY-52*z)}`,'#5e9a4a',5)+P(`M${x+a} ${GY-14}q18 -22 26 -8q-8 14 -26 8Z`,'#6fae58')+blume(x+a,f1(GY-58*z),['#ff7f9f','#fff','#c79bff','#ff9f5a','#7fb8ee','#ff7f9f'][i],15)).join('')},

 /* ---------- Möbel, die es nur mit diesem Haus gibt ---------- */
 moebel:{
  sofa:{name:'Hummelsofa',fam:'sofa',w:360,h:214,sf:[-120,120,-104,30],seat:[[-74,-100],[0,-100],[74,-100]],
   bild:()=>fn(E(0,-3,176,12,'#1d1020',`${N} opacity=".16"`)+[-128,-44,44,128].map(x=>Z(x-8,-26,16,26,BR,5)).join('')+F('M-146 -28V-142Q-146 -206 -96 -206H96Q146 -206 146 -142V-28Z','#f2b53a')+[-92,0,92].map(x=>F(`M${x-24} -28V-204H${x+24}V-28Z`,'#5a3a28')).join('')+CL('M-138 -140Q-138 -197 -94 -197H94Q138 -197 138 -140','#ffd982',4)
    +[-118,-40,40].map((x,i)=>V([-122,-40,42][i],-108,80,46,'#fff1cf',18)).join('')+V(-146,-66,292,42,'#f2b53a',14)+[-92,0,92].map(x=>V(x-24,-66,48,42,'#5a3a28',4)).join('')+[-1,1].map(s=>F(`M${s*178} -22V-108Q${s*178} -138 ${s*150} -138Q${s*122} -138 ${s*122} -108V-22Z`,'#e39f22')+C(s*150,-112,15,'#ffd982')+C(s*150,-112,6,'#e39f22',N)).join('')
    +G(-104,-118,F('M-32 -36Q0 -28 32 -36Q26 0 34 30Q0 22 -34 30Q-26 0 -32 -36Z','#fff6e0')+biene(0,0,1),1,-8)+G(100,-118,F('M-32 -36Q0 -28 32 -36Q26 0 34 30Q0 22 -34 30Q-26 0 -32 -36Z','#7da65c')+blume(0,-2,'#fff',15),1,9))},
  tisch:{name:'Wabentisch',fam:'couchtisch',w:270,h:116,sf:[-104,104,-92,34],
   bild:()=>fn(E(0,-3,116,10,'#1d1020',`${N} opacity=".15"`)+[-78,0,78].map((x,i)=>Z(x-8,-76+(i===1?6:0),16,i===1?70:76,BR,5)).join('')+P('M-132 -84L-66 -58H66L132 -84V-72L66 -44H-66L-132 -72Z',HD)+F('M-132 -84L-66 -112H66L132 -84L66 -58H-66Z',HO)+P('M-108 -85L-56 -106H56L108 -85L56 -65H-56Z','#ffd36b',N)
    +[[-52,-88],[0,-96],[0,-76],[52,-88]].map(([x,y])=>P(`M${x-24} ${y}l12 -8h24l12 8l-12 8h-24Z`,'#f7bb3f',`style="stroke:${HD};stroke-width:2"`)).join('')+P('M-92 -88L-50 -104H-20L-70 -86Z','#fff',`${N} opacity=".45"`))},
  lampe:{name:'Bienenkorb-Lampe',fam:'haengelampe',w:170,h:280,fx:licht(0,-44,150),
   bild:()=>fn(R(-2.500,-280,5,130,BD,1)+[[-140,34],[-116,54],[-90,68],[-62,76]].map(([y,w],i)=>V(-w,y-16,2*w,32,i%2?'#eeb347':'#f7c662',16)+CL(Array.from({length:Math.floor(w/11)},(_,k)=>`M${f1(-w+16+k*(2*w-32)/Math.max(1,Math.floor(w/11)-1))} ${y-8}l6 16`).join(''),'#d99a2c',2)).join('')+K(0,-160,9,'#e3b44c')+E(0,-44,64,10,'#fff3b0')+P('M-15 -62A15 17 0 0 1 15 -62V-46H-15Z',BD)+biene(52,-128,.9,-14)+biene(-58,-86,.7,10))},
  ofen:{name:'Honigherd',fam:'herd',w:260,h:340,sf:[-110,110,-176,120],noSh:true,fx:{k:'tog',snd:'on',back:(o,on)=>on?FX.T.glow(0,-90,120):'',front:(o,on)=>on?FX.T.steam(-52,-224,2,1):''},
   bild:()=>fn(E(0,-3,128,11,'#1d1020',`${N} opacity=".16"`)+V(-118,-330,236,60,'#f7c662',16)+F('M-118 -276H118L94 -238H-94Z','#e39f22')+R(-100,-240,200,64,'#fff3d2',0)+[0,1,2,3,4].map(k=>P(six(-80+k*40,-208,19),k%2?'#ffe3a1':'#fff9ea',`style="stroke:#eac16a;stroke-width:2.500"`)).join('')
    +V(-124,-180,248,20,'#6b4a36',6)+V(-116,-162,232,146,'#ffcf62',12)+[-84,-50,50,84].map(x=>K(x,-142,9,'#fff6e0')).join('')+V(-26,-152,52,20,'#5a3a28',6)+T(0,-137,13,'180°','#ffd36b')+V(-92,-122,184,90,'#fff3d2',12)+V(-76,-108,152,62,'#4a2a1c',8)+E(-28,-58,30,13,'#d9984e')+E(34,-58,30,13,'#c97f3c')+P('M-66 -52L-26 -104H-6L-46 -52Z','#fff',`${N} opacity=".18"`)+Z(-70,-124,140,9,'url(#mlGold)',4)+[-94,94].map(x=>V(x-13,-18,26,18,BR,4)).join('')
    +G(-52,-180,F('M-34 -40H34V-8Q34 0 24 0H-24Q-34 0 -34 -8Z','#d9534a')+V(-40,-46,80,10,'#ef7d72',5)+K(0,-51,6,'#ffd23f')+CL('M-40 -28h-8M40 -28h8',D_,7)))},
  regal:{name:'Honigregal',fam:'wandregal',w:260,h:240,sf:[-112,112,-226,30],
   bild:()=>{const glas=(x,y,c,z=1)=>G(x,y,V(-17,-42,34,42,c,8)+R(-13,-38,7,32,'#fff',3,`${N} opacity=".5"`)+R(-11,-26,24,15,'#fff6e0',2)+P(six(1,-18.500,5),HO,N)+V(-19,-51,38,12,'#d9534a',4)+R(-19,-46,38,3,'#fff',0,`${N} opacity=".5"`),z);
    const w=(x,y,i)=>P(six(x,y,54),BR)+P(six(x,y,44),i%2?'#6d4128':'#7a4a2c');return fn([[-94,-176],[0,-176],[94,-176],[-47,-95],[47,-95]].map(([x,y],i)=>w(x,y,i)).join('')+glas(-94,-150,'#f2a51f')+glas(0,-150,'#ffc94d',1.05)+G(94,-150,F('M-20 -34H20L15 0H-15Z','#5ea8a0')+[-28,0,28].map(r=>`<path d="M-6 -32Q-12 -52 0 -70Q12 -52 6 -32Z" fill="#6fae58" transform="rotate(${r} 0 -32)"/>`).join(''))+glas(-61,-69,'#e08a14',.9)+glas(-30,-69,'#ffd36b',.9)+G(47,-69,K(0,-19,20,'#fff6e0')+CL('M-14 -18q14 8 28 0','#d9534a',3)+V(-9,-44,18,8,'#d9534a',3)))}},
  bett:{name:'Wabenbett',fam:'bett',w:430,h:270,sf:[-108,120,-124,70],seat:[[-76,-150,{l:'bett',dx:16,k:.78,a:-90,b:[-32,122,-208,-62]}]],
   bild:()=>fn(E(0,-3,170,12,'#1d1020',`${N} opacity=".16"`)+P(six(-122,-168,102),BR)+F(six(-122,-168,86),HO)+[[-122,-214],[-162,-191],[-82,-191]].map(([x,y])=>P(six(x,y,21),'#ffd36b',`style="stroke:${HD};stroke-width:2.500"`)).join('')+V(-166,-96,32,96,BR,8)+V(130,-150,32,150,BR,10)+K(146,-156,13,'#e3b44c')+V(-140,-80,280,62,'#c58a52',10)+[-70,6,82].map(x=>P(six(x,-49,19),'#e0ab70',`style="stroke:#a56a38;stroke-width:2.500"`)).join('')
    +V(-134,-124,270,48,'#fffdf6',16)+V(-128,-184,92,52,'#fff',22)+V(-122,-178,78,36,'#fff1cf',16)+F('M-46 -140Q-52 -158 -30 -158H122Q142 -156 138 -124V-68Q132 -56 116 -58H-34Q-50 -60 -46 -82Z','#f7bb3f')+[[-2,-128],[42,-104],[86,-128],[-2,-80],[86,-80],[126,-104]].map(([x,y])=>P(six(x,y,23),'#ffd982',`style="stroke:#e39f22;stroke-width:2.500"`)).join('')+F('M-48 -138Q-52 -158 -30 -158H-12Q-22 -108 -14 -58H-34Q-50 -60 -46 -82Z','#fff6e0')+biene(48,-104,1.15,-8)+CL('M-30 -148Q-36 -108 -30 -68','#ead9b4',3))},
  nacht:{name:'Honigtopf-Nachttisch',fam:'nachttisch',w:140,h:136,sf:[-46,46,-122,44],noSh:true,
   bild:()=>fn(E(0,-3,56,8,'#1d1020',`${N} opacity=".16"`)+F('M-46 -110H46Q70 -66 52 -14Q46 0 0 0Q-46 0 -52 -14Q-70 -66 -46 -110Z','#e39f22')+P('M-46 -106H46Q50 -84 42 -76Q34 -70 30 -84Q26 -58 14 -60Q6 -62 6 -80Q0 -88 -6 -80Q-10 -48 -22 -52Q-30 -56 -30 -82Q-38 -72 -46 -84Z','#ffd36b')+V(-56,-122,112,18,BR,8)+V(-30,-44,60,28,'#fff6e0',6)+T(0,-24,17,'Honig',BD)+P('M-50 -78Q-46 -96 -36 -100Q-44 -76 -44 -52Z','#fff',HL))},
  teppich:{name:'Wabenteppich',fam:'teppich',w:460,h:140,
   bild:()=>fn(P('M-226 -68L-130 -134H130L226 -68L130 -4H-130Z',HD)+P('M-208 -69L-122 -127H122L208 -69L122 -12H-122Z','#ffe3a1')+[[-130,-69],[0,-69],[130,-69],[-65,-98],[65,-98],[-65,-40],[65,-40],[0,-116],[0,-22]].map(([x,y],i)=>P(`M${x-44} ${y}l21 -${i>6?10:24}h46l21 ${i>6?10:24}l-21 ${i>6?10:24}h-46Z`,['#f7bb3f','#fff6e0','#f3a92a'][i%3],`style="stroke:${HD};stroke-width:2.500"`)).join('')+G(0,-69,biene(0,4,1.7)))},
  schaukel:{name:'Blütenschaukel',fam:'ml_fstuhl',frei:true,w:220,h:640,seat:[[0,-122]],sf:[-52,52,-124,24],
   bild:()=>fn(CL('M-60 -634L-82 -134M60 -634L82 -134',D_,9)+CL('M-60 -634L-82 -134M60 -634L82 -134','#d9b27a',5)+[-60,60].map(x=>K(x,-634,9,'#e3b44c')).join('')+[[-64,-540],[-70,-400],[-78,-230],[66,-480],[72,-340],[79,-200]].map(([x,y],i)=>P(`M${x} ${y}q${i<3?-20:20} -14 ${i<3?-24:24} 4q${i<3?10:-10} 12 ${i<3?24:-24} -4Z`,GR)+blume(x,y,['#ff9fbb','#fff','#c79bff'][i%3],10)).join('')
    +[-2,-1,0,1,2].map(k=>`<g transform="rotate(${k*30} 0 -120)">${F('M-34 -124Q-46 -196 0 -226Q46 -196 34 -124Z',k%2?'#ffb7cb':'#ff9fbb')}</g>`).join('')+V(-88,-140,176,34,'#ffe3a1',16)+E(0,-136,74,12,'#fff6e0',N)+V(-80,-110,160,14,BR,7))}
 },

 /* ---------- Etagen (von unten nach oben) ---------- */
 etagen:[
 {id:'eg',name:'Stube und Honigküche',raeume:[
  {name:'Honigstube',
   bild:()=>{const w='#ffe9b8';let s=wallC(w)+wd(Array.from({length:20},(_,k)=>R(k*80,0,40,440,'#ffe3a6',0,N)).join('')
     +R(0,440,1600,FY-440,'#f0b545',0,N)+Array.from({length:23},(_,k)=>[0,1,2].map(r=>P(six(20+k*72+(r%2?36:0),470+r*62,38),['#f7c257','#efb03d','#f4ba4b'][(k+r)%3],`style="stroke:#dc9a2a;stroke-width:3"`)).join('')).join('')+leiste(430,BR));
    s+=balken('#a5683f')+wd(P(tropf(150,520,40,9,23),'#ffbf38')+P(tropf(960,470,40,8,31),'#ffbf38')+P('M170 42h210v8h-210ZM990 42h170v8h-170Z','#fff',`${N} opacity=".5"`));
    s+=fenster(260,150,280,250,BR,2,'tag','#fff3d2')+fenster(1060,150,280,250,BR,2,'tag','#fff3d2');
    /* gemauerter Bogen mit Licht in der Mitte */
    s+=nische(660,170,280,470,'#f0b545',schein(800,330,150,170)+[250,340,430,520].map((y,i)=>V(672,y+34,256,13,BR,3)+(i<3?R(672,y+47,256,8,'#1d1020',0,`${N} opacity=".18"`):'')).join(''));
    return s+base(BR)+woodFloor('#e3b878','#c69555')},
   sachen:[['i','$teppich',800,930],['i','$sofa',400,790],['i','$tisch',760,900],['i','$lampe',800,300],['i','vase',745,512],['i','buchreihe',850,512],['i','geschirr',800,602],['i','topfpflanze',1180,740],['i','standspiegel',1390,760]]},
  {name:'Honigküche',
   bild:()=>{const w='#f3f7e6';let s=wallC(w)+wd(Array.from({length:14},(_,k)=>Array.from({length:4},(_,r)=>G(60+k*118+(r%2?59:0),110+r*88,blume(0,0,k%2?'#ffd98a':'#f7b9c8',8)+P('M8 10q14 -2 16 12q-14 2 -16 -12Z','#b9d49a',N))).join('')).join(''));
    /* Fliesenspiegel aus Waben */
    s+=wd(R(0,400,1600,FY-400,'#fff9ea',0,N)+Array.from({length:25},(_,k)=>[0,1,2,3].map(r=>P(six(16+k*66+(r%2?33:0),430+r*57,35),(k*7+r*3)%5?'#fffdf6':(k+r)%2?'#ffd36b':'#bcd79a',`style="stroke:#ecd9ad;stroke-width:3"`)).join('')).join('')+leiste(390,'#7da65c'));
    s+=balken('#7da65c')+fenster(620,120,360,230,'#fffaf0',1,'tag','#ffd36b');
    return s+base('#7da65c')+checkFloor('#fff6e0','#f7cf7a')},
   sachen:[['i','$ofen',320,740],['i','spuele',620,740],['i','kuehlschrank',1370,745],['i','$regal',1185,345],['i','tisch',960,890],['i','stuhl',770,900],['i','stuhl',1150,900,-1]]}
 ]},
 {id:'og',name:'Wabenzimmer und Blütenzimmer',raeume:[
  {name:'Wabenzimmer',
   bild:()=>{const w='#5b4a86';let s=wallC(w)+wd(Array.from({length:21},(_,k)=>[0,1,2,3,4,5,6].map(r=>P(six(k*82+(r%2?41:0),40+r*71,44),(k*5+r*3)%7===0?'#6d5b9c':'#5f4e8b',`style="stroke:#6a5899;stroke-width:3"`)).join('')).join('')+[[200,110],[330,220],[560,90],[1040,110],[1240,230],[1380,100],[480,330],[1130,360]].map(([x,y],i)=>P(STAR(x,y,i%3?9:14),'#ffe08a',N)).join('')
     +R(0,520,1600,FY-520,'#4d3d75',0,N)+leiste(512,'#e3b44c'));
    /* leuchtende Waben über dem Bett */
    s+=wd(schein(400,250,230,180)+waben(400,250,46,[[-1,-1],[0,-1],[-1,0],[0,0],[1,0],[-1,1],[0,1]],(x,y,i)=>P(six(x,y,46),'#e39f22')+P(six(x,y,37),['#ffd36b','#fff1b8','#ffe08a','#fff6d6','#ffc94d','#ffe9a8','#ffd36b'][i],N)));
    s+=fenster(700,120,300,300,'#e3b44c',3,'nacht');
    return s+base('#e3b44c')+woodFloor('#b98a5e','#94683f')},
   sachen:[['i','$bett',400,800],['i','$nacht',690,770],['i','$teppich',900,935],['i','kommode',1220,745],['i','lichterkette',1200,170]]},
  {name:'Blütenzimmer',
   bild:()=>{const w='#ffeef3';const ranke=(x,s)=>CL(`M${x} 640Q${x+s*70} 520 ${x+s*10} 400T${x+s*50} 170T${x+s*190} 60`,'#7da65c',9)+[[34,540,1],[36,450,-1],[16,350,1],[44,260,-1],[52,160,1],[120,92,-1]].map(([a,b,k],i)=>P(`M${x+s*a} ${b}q${26*k*s} -26 ${46*k*s} -4q${-18*k*s} 24 ${-46*k*s} 4Z`,i%2?'#8dbb6a':'#6f9c50')+blume(x+s*(a-16*k),b-14,['#ff8fb0','#fff','#ffc04d','#c79bff'][i%4],i%2?20:26)).join('');
    let s=wallC(w)+wd(Array.from({length:11},(_,k)=>R(k*150,0,75,FY,'#ffe6ee',0,N)).join('')+R(0,560,1600,80,'#cfe3b4',0,N)+leiste(552,'#fffaf0'));
    s+=wd(ranke(210,1)+ranke(1400,-1))+fenster(470,110,290,370,'#fffaf0',7,'tag','')+fenster(840,110,290,370,'#fffaf0',7,'tag','')+V(-4,0,1608,34,'#fffaf0',0);
    return s+base('#fffaf0')+woodFloor('#f1d9b8','#dcbc92')},
   sachen:[['i','$schaukel',800,655],['i','staffelei',360,790],['i','topfpflanze',1130,740],['i','sitzsack',1250,900],['i','katze',620,900]]}
 ]}
 ]});
}
