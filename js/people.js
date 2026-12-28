/* Figuren: Körper, Frisuren, Kleidung, Mützen, Brillen */

/* ---------- Auswahl-Listen für den Kleiderschrank ---------- */
const WARD={
 hs:[['kurz','Kurz'],['stachel','Stachelig'],['bob','Bob'],['lang','Lang'],['seitenpony','Seitenpony'],['zoepfe','Zöpfe'],['pferd','Pferdeschwanz'],['dutt','Dutt'],['locken','Locken'],['afro','Afro'],['glatze','Glatze'],['tolle','Babylocke'],['spacebuns','Space Buns'],['wellen','Lange Wellen'],['iro','Irokese'],['flechtzopf','Flechtzopf'],['halbzopf','Halber Zopf']],
 hat:[['none','Keine'],['beanie','Bommelmütze'],['cap','Basecap'],['hut','Sonnenhut'],['stirnband','Stirnband'],['schleife','Schleife'],['kopfhoerer','Kopfhörer'],['katzenohren','Katzenohren'],['kochmuetze','Kochmütze'],['zylinder','Zylinder'],['zauberhut','Zauberhut'],['cowboy','Cowboyhut'],['ritter','Ritterhelm'],['schutzhelm','Schutzhelm'],['fischerhut','Fischerhut'],['barett','Barett'],['strohhut','Strohhut'],['diadem','Diadem',120],['krone','Krone',300],['helm','Raumhelm',400]],
 glasses:[['none','Keine'],['rund','Rund'],['eckig','Eckig'],['sonne','Sonnenbrille'],['herz','Herzbrille',150],['stern','Sternbrille',150],['katze','Katzenaugen-Brille'],['ski','Coole Sportbrille']],
 top:[['tshirt','T-Shirt'],['hoodie','Hoodie'],['pulli','Pulli'],['hemd','Hemd'],['jacke','Jacke'],['kleid','Kleid'],['lederjacke','Lederjacke'],['collegejacke','College-Jacke'],['jeansjacke','Jeansjacke'],['blazer','Blazer'],['fellmantel','Kuschelmantel'],['glitzershirt','Glitzershirt'],['glitzer','Glitzerkleid',80],['ballkleid','Ballkleid',120],['kittel','Arztkittel',100]],
 pat:[['none','Ohne'],['streifen','Streifen'],['punkte','Punkte'],['karo','Karo'],['sterne','Sterne'],['herzen','Herzen']],
 bot:[['jeans','Jeans'],['latz','Latzhose'],['shorts','Shorts'],['rock','Rock'],['leggings','Leggings'],['schlag','Schlaghose'],['cargo','Cargohose'],['tuell','Tüllrock'],['leder','Lederhose']],
 shoes:[['sneaker','Turnschuhe'],['stiefel','Stiefel'],['ballerina','Ballerinas'],['socken','Socken'],['hightop','High-Tops'],['plateau','Plateauschuhe'],['cowboy','Cowboystiefel'],['pumps','Glitzerpumps'],['sandalen','Sandalen']],
 extra:[['none','Nichts'],['schal','Schal'],['kette','Kette'],['schuerze','Schürze'],['umhang','Umhängetasche'],['herztasche','Herztasche'],['perlen','Perlenkette'],['blumen','Blumenkette']],
 beard:[['none','Kein Bart'],['schnurr','Schnurrbart'],['voll','Vollbart']],
 mood:[['froh','Froh'],['lachen','Lachen'],['staunen','Staunen'],['muede','Müde'],['traurig','Traurig'],['cool','Zwinkern']]
};
const PAL=['#e05a47','#f2a65a','#f2d15c','#8cc96b','#4f9a6a','#5ec7c2','#4fa3e0','#3d5aa8','#9b7ad8','#f49ac1','#f7f2e8','#9aa3ad','#4a4a58','#2a2a33','#a5683f','#6b4a2e'];
const HAIRPAL=['#1f1a1a','#3d2516','#6b3e26','#9a5a32','#d9803f','#e9c46a','#f6e0a0','#d9d9d9','#f49ac1','#7fd3ea','#9b7ad8','#8cc96b'];
const SKINPAL=['#ffe0c2','#f5c9a0','#e8b07c','#c98b5a','#9c6236','#6e4122','#a8e6a1'];

/* ---------- Teile ---------- */
function hairBack(o){
 const h=o.hair,hs=o.hs;
 if(hs==='lang'||hs==='seitenpony')return P('M-102 -262Q-114 -130 -74 -92L74 -92Q114 -130 102 -262Z',h)+P('M-70 -100Q-90 -150 -84 -200','none');
 if(hs==='bob')return P('M-102 -262Q-108 -186 -86 -168L86 -168Q108 -186 102 -262Z',h);
 if(hs==='zoepfe')return P('M-90 -246Q-140 -230 -132 -150Q-124 -120 -104 -128Q-110 -170 -84 -206Z',h)+P('M90 -246Q140 -230 132 -150Q124 -120 104 -128Q110 -170 84 -206Z',h)+C(-96,-226,11,'#e05a47')+C(96,-226,11,'#e05a47');
 if(hs==='pferd')return P('M64 -318Q150 -322 140 -200Q136 -170 118 -160Q126 -240 82 -270Z',h)+C(78,-300,12,'#e05a47');
 if(hs==='dutt')return C(0,-352,42,h)+P('M-30 -370Q0 -392 30 -370','none')+R(-36,-322,72,14,dk(h,.15),7);
 if(hs==='afro')return C(0,-268,128,h)+Array.from({length:14},(_,k)=>{const a=k/14*Math.PI*2;return C((Math.cos(a)*110).toFixed(0),(-268+Math.sin(a)*110).toFixed(0),24,h)}).join('');
 if(hs==='spacebuns')return [-1,1].map(k=>C(k*66,-338,36,h)+C(k*66,-338,22,dk(h,.1),N)+CL(`M${k*66-18} -340q18 -20 36 0M${k*66-12} -326q12 10 24 0`,dk(h,.28),3)+CL(`M${k*46} -308q${k*14} -4 ${k*26} 8`,'#ff6f91',7)).join('');
 if(hs==='wellen')return P('M-100 -268Q-136 -230 -116 -190Q-138 -160 -114 -126Q-122 -92 -88 -78Q-60 -70 -40 -84H40Q60 -70 88 -78Q122 -92 114 -126Q138 -160 116 -190Q136 -230 100 -268Z',h)+CL('M-96 -200Q-112 -160 -92 -130Q-98 -104 -80 -92M96 -200Q112 -160 92 -130Q98 -104 80 -92',dk(h,.2),3);
 if(hs==='flechtzopf')return CL('M70 -300Q120 -290 112 -230','#3b2622',38)+CL('M70 -300Q120 -290 112 -230',h,30)+[0,1,2,3,4].map(k=>E(110-k*3,-222+k*24,20-k*1.5,17,h)+CL(`M${98-k*3} ${-230+k*24}q12 14 24 2`,dk(h,.28),3)).join('')+R(86,-112,24,11,'#5ec7c2',4)+P('M88 -102L84 -76L98 -84L112 -76L108 -102Z',h);
 if(hs==='halbzopf')return P('M-102 -262Q-114 -130 -74 -92L74 -92Q114 -130 102 -262Z',h)+C(0,-354,30,h)+CL('M-14 -360q14 -14 28 0',dk(h,.25),3)+R(-22,-334,44,11,'#ff8fa3',5);
 if(hs==='locken')return Array.from({length:7},(_,k)=>C(-90+k*30,-170-(k%2)*12,26,h)).join('');
 return '';
}
function hairFront(o){
 const h=o.hair,hs=o.hs,hi=P('M-58 -318Q-26 -342 16 -338Q-24 -326 -48 -300Z',lt(h,.35),N);
 const mid=P('M-96 -236Q-106 -352 0 -350Q106 -352 96 -236Q86 -300 4 -314Q-86 -300 -96 -236Z',h);
 switch(hs){
  case 'kurz':return P('M-95 -252Q-104 -350 0 -350Q104 -350 95 -252Q90 -300 36 -312Q-30 -300 -95 -252Z',h)+hi+L('M36 -312Q30 -330 22 -344',3);
  case 'stachel':return P('M-96 -248L-104 -312L-74 -304L-72 -360L-40 -328L-12 -378L14 -330L46 -370L54 -322L86 -346L82 -300L102 -306L96 -248Q70 -300 0 -304Q-62 -300 -96 -248Z',h)+hi;
  case 'bob':return P('M-98 -226Q-106 -352 0 -350Q106 -352 98 -226L86 -226Q84 -272 72 -284L-72 -284Q-84 -272 -86 -226Z',h)+hi+L('M-40 -284V-292M0 -284V-294M40 -284V-292',3);
  case 'wellen':return mid+P('M-96 -250Q-122 -214 -102 -184Q-116 -158 -92 -132L-72 -138Q-88 -168 -80 -194Q-94 -220 -78 -252Z',h)+P('M96 -250Q122 -214 102 -184Q116 -158 92 -132L72 -138Q88 -168 80 -194Q94 -220 78 -252Z',h)+hi+CL('M-64 -322Q-30 -334 4 -316Q40 -334 70 -316',dk(h,.18),3);
  case 'iro':return E(-86,-268,12,34,dk(h,.05))+E(86,-268,12,34,dk(h,.05))+P('M-24 -322L-52 -372L-22 -362L-30 -412L-2 -380L10 -424L24 -380L50 -408L42 -362L66 -368L28 -318Q0 -306 -24 -322Z',h)+P('M-8 -330L-14 -376L2 -352L10 -396L16 -350L28 -372L18 -328Z',lt(h,.35),N);
  case 'spacebuns':return mid+hi+CL('M2 -350V-316',dk(h,.3),3);
  case 'halbzopf':return mid+P('M-96 -250Q-108 -170 -88 -130L-68 -134Q-84 -190 -78 -252Z',h)+P('M96 -250Q108 -170 88 -130L68 -134Q84 -190 78 -252Z',h)+hi+CL('M-30 -344Q-20 -330 -24 -316M30 -344Q20 -330 24 -316',dk(h,.22),3);
  case 'flechtzopf':return mid+hi;
  case 'lang':return mid+P('M-96 -250Q-108 -170 -88 -130L-68 -134Q-84 -190 -78 -252Z',h)+P('M96 -250Q108 -170 88 -130L68 -134Q84 -190 78 -252Z',h)+hi;
  case 'seitenpony':return P('M-98 -226Q-108 -352 0 -350Q106 -352 98 -250Q86 -300 36 -306Q72 -268 52 -206Q30 -262 -30 -294Q-72 -284 -98 -226Z',h)+P('M-96 -250Q-108 -170 -88 -130L-68 -134Q-84 -190 -78 -252Z',h)+hi;
  case 'zoepfe':case 'pferd':case 'dutt':return mid+hi;
  case 'locken':return Array.from({length:11},(_,k)=>{const r=(-172+k*16.4)*Math.PI/180;return C((Math.cos(r)*86).toFixed(1),(-252+Math.sin(r)*84).toFixed(1),30,h)}).join('')+C(-40,-318,8,lt(h,.35),N);
  case 'afro':return Array.from({length:9},(_,k)=>{const r=(-160+k*17.5)*Math.PI/180;return C((Math.cos(r)*84).toFixed(1),(-262+Math.sin(r)*74).toFixed(1),24,h)}).join('');
  case 'glatze':return E(-86,-262,14,32,h)+E(86,-262,14,32,h)+E(-30,-318,22,10,'#fff',HL);
  case 'tolle':return P('M-8 -330Q-30 -370 8 -376Q30 -360 6 -350Q18 -338 6 -332Z',h);
 }
 return '';
}
function eyesFace(o){
 const zu=o.pose==='bett'||o.pose==='liege',m=zu?'schlaf':o.mood||'froh',alien=o.type==='alien',ey=-244,ex=alien?44:38,sk=o.skin;let s='';
 const eye=(x,big)=>E(x,ey,big?12:10,big?15:13,'#231a1a',N)+C(x+3,ey-5,big?5:4,'#fff',N)+C(x-3,ey+4,1.8,'#fff',N);
 const shut=x=>L(`M${x-12} ${ey+3}Q${x} ${ey-12} ${x+12} ${ey+3}`,5);
 if(zu)s+=CL(`M${-ex-13} ${ey}Q${-ex} ${ey+13} ${-ex+13} ${ey}M${ex-13} ${ey}Q${ex} ${ey+13} ${ex+13} ${ey}`,'#3b2622',5);
 else if(alien)s+='<g class="eyes">'+E(-ex,ey,20,26,'#1d1d2b',N)+E(ex,ey,20,26,'#1d1d2b',N)+C(-ex+7,ey-10,7,'#fff',N)+C(ex+7,ey-10,7,'#fff',N)+'</g>';
 else if(m==='lachen')s+=shut(-ex)+shut(ex);
 else if(m==='muede')s+=L(`M${-ex-12} ${ey}Q${-ex} ${ey+9} ${-ex+12} ${ey}M${ex-12} ${ey}Q${ex} ${ey+9} ${ex+12} ${ey}`,5);
 else if(m==='cool')s+=eye(-ex)+shut(ex);
 else s+='<g class="eyes">'+eye(-ex,m==='staunen')+eye(ex,m==='staunen')+'</g>';
 if(o.lashes&&!alien&&m!=='lachen'&&m!=='muede')s+=L(`M${-ex-11} ${ey-8}l-8 -6M${-ex-6} ${ey-12}l-4 -8M${ex+11} ${ey-8}l8 -6M${ex+6} ${ey-12}l4 -8`,3.5);
 if(!alien&&o.hs!=='seitenpony'||m==='traurig'){const bc=dk(o.hair||'#3d2516',.2),t=m==='traurig'?6:m==='staunen'?-6:0;
  if(!alien)s+=CL(`M${-ex-14} ${-274+t}Q${-ex} ${-284-t} ${-ex+12} ${-276}`,bc,6)+(o.hs==='seitenpony'?'':CL(`M${ex-12} -276Q${ex} ${-284-t} ${ex+14} ${-274+t}`,bc,6));}
 if(!alien)s+=P('M-7 -222Q0 -214 7 -222Q4 -230 0 -230Q-4 -230 -7 -222Z',dk(sk,.18),N);
 if(o.freckles&&!alien)s+=[[-62,-222],[-52,-216],[-68,-212],[62,-222],[52,-216],[68,-212]].map(([x,y])=>C(x,y,2.6,dk(sk,.35),N)).join('');
 const my=-204;
 if(m==='lachen')s+=P(`M-18 ${my-2}Q0 ${my+28} 18 ${my-2}Z`,'#8a2f2f')+E(0,my+12,8,5,'#ff8c8c',N)+R(-10,my-2,20,6,'#fff',2,N);
 else if(m==='staunen')s+=E(0,my+6,8,10,'#8a2f2f');
 else if(m==='muede')s+=L(`M-8 ${my+4}H8`,4);
 else if(zu)s+=L(`M-9 ${my+2}Q0 ${my+10} 9 ${my+2}`,4.5);
 else if(m==='traurig')s+=L(`M-12 ${my+12}Q0 ${my} 12 ${my+12}`,4.5);
 else if(m==='cool')s+=L(`M-14 ${my+2}Q4 ${my+14} 16 ${my-2}`,4.5);
 else s+=L(`M-13 ${my}Q0 ${my+12} 13 ${my}`,4.5);
 s+=E(-62,-216,16,9,'#ff8f8f',`${N} opacity=".5"`)+E(62,-216,16,9,'#ff8f8f',`${N} opacity=".5"`);
 if(o.beard==='schnurr')s+=P('M-30 -208Q-16 -222 0 -212Q16 -222 30 -208Q16 -200 0 -206Q-16 -200 -30 -208Z',o.hair);
 if(o.beard==='voll')s+=P('M-88 -236Q-90 -170 0 -160Q90 -170 88 -236Q78 -196 40 -196Q20 -212 0 -208Q-20 -212 -40 -196Q-78 -196 -88 -236Z',o.hair)+P('M-24 -206Q0 -216 24 -206Q0 -198 -24 -206Z',o.hair);
 return s;
}
function shoe(x,t,c){
 const d=x<0?-1:1;
 if(t==='stiefel')return R(x-16,-52,32,42,c,8)+R(x-16,-52,32,10,dk(c,.18),5)+P(`M${x-22} -6Q${x-24} -24 ${x} -24Q${x+24} -24 ${x+22} -6Z`,c)+R(x-25,-9,50,10,dk(c,.4),5);
 if(t==='hightop')return R(x-15,-54,30,40,c,7)+CL(`M${x-9} -46l16 5M${x-9} -37l16 5M${x-9} -28l16 5`,'#fff',2.6)+C(x-1,-33,7,'#fff')+P(STAR(x-1,-33,5),dk(c,.2),N)+P(`M${x-24} -6Q${x-24} -24 ${x} -24Q${x+24} -24 ${x+24} -6Z`,c)+P(`M${x+6} -22Q${x+24} -20 ${x+24} -8H${x+8}Z`,'#fff')+R(x-27,-10,54,11,'#fff',5)+CL(`M${x-24} -4H${x+24}`,c,2.4);
 if(t==='plateau')return P(`M${x-22} -18Q${x-22} -34 ${x} -34Q${x+22} -34 ${x+22} -18Z`,c)+CL(`M${x-13} -30h26M${x-15} -24h30`,lt(c,.5),2.6)+R(x-25,-20,50,21,lt(c,.45),5)+CL(`M${x-22} -13H${x+22}M${x-22} -7H${x+22}`,dk(c,.1),2.2);
 if(t==='cowboy')return P(`M${x-17} -58L${x-6} -50L${x} -56L${x+6} -50L${x+17} -58V-22H${x-17}Z`,c)+CL(`M${x-10} -44Q${x} -34 ${x+10} -44M${x-10} -36Q${x} -26 ${x+10} -36`,'#f2d98a',2.4)+P(STAR(x,-28,5),'#f2d98a',N)+P(`M${x-20} -6Q${x-20} -24 ${x} -24Q${x+22} -22 ${x+28} -6Z`,c)+R(x-22,-9,18,10,dk(c,.45),2)+R(x-6,-7,34,7,dk(c,.45),3);
 if(t==='pumps')return P(`M${x-20} -8Q${x-22} -26 ${x-12} -26Q${x} -14 ${x+18} -14Q${x+26} -12 ${x+26} -4H${x-20}Z`,c)+R(x-20,-10,8,11,dk(c,.3),2)+[[-14,-16],[-4,-10],[6,-10],[16,-8]].map(([a,b])=>P(STAR(x+a,b,3.4),'#fff',N)).join('')+P(HEART(x+4,-17,5),'#fff');
 if(t==='sandalen')return R(x-24,-8,48,9,'#c98a52',4)+CL(`M${x-16} -8Q${x-6} -30 ${x+4} -8M${x} -8Q${x+10} -24 ${x+18} -8`,'#3b2622',9)+CL(`M${x-16} -8Q${x-6} -30 ${x+4} -8M${x} -8Q${x+10} -24 ${x+18} -8`,c,5)+petals(5,x,-20,4,3,4,'#fff')+C(x,-20,2.4,'#ffd23f',N);
 if(t==='socken')return P(`M${x-13} -46H${x+13}V-22Q${x+22} -16 ${x+22} -4H${x-15}Z`,c)+R(x-15,-50,30,10,lt(c,.35),4)+L(`M${x-12} -32H${x+12}`,2.5);
 if(t==='ballerina')return P(`M${x-22} -4Q${x-22} -18 ${x} -18Q${x+22} -18 ${x+22} -4Z`,c)+E(x,-16,8,5,dk(c,.2))+R(x-23,-6,46,7,dk(c,.35),3);
 return P(`M${x-24} -6Q${x-26} -28 ${x-2} -30Q${x+20} -30 ${x+24} -12L${x+24} -6Z`,c)+R(x-27,-10,52,11,'#f4f1ea',5)+L(`M${x-10} -26l8 5M${x-12} -19l8 5`,2.5)+P(`M${x+4} -28Q${x+18} -24 ${x+20} -12L${x+12} -12Q${x+12} -22 ${x+4} -28Z`,lt(c,.4),N);
}
function bottoms(o){
 const c=o.botC,b=o.bot;let s='';
 if(b==='rock')return P('M-40 -100L40 -100L58 -46Q0 -34 -58 -46Z',c)+L('M-20 -96L-30 -42M0 -96V-38M20 -96L30 -42',2.5)+R(-40,-104,80,12,dk(c,.15),6)+P('M30 -100L40 -100L58 -46L44 -43Z','#000',SH);
 if(b==='tuell')return [0,1,2].map(k=>P(`M-38 -100H38Q${70-k*6} ${-74+k*6} ${78-k*9} ${-38-k*12}${Array.from({length:8},(_,i)=>`q${-(78-k*9)/8} ${i%2?-9:9} ${-(78-k*9)/4} 0`).join('')}Q${-70+k*6} ${-74+k*6} -38 -100Z`,[dk(c,.1),c,lt(c,.3)][k])).join('')+[[-40,-54],[-14,-62],[18,-58],[42,-52],[2,-80]].map(([x,y])=>P(STAR(x,y,4.5),'#fff',N)).join('')+R(-40,-104,80,11,dk(c,.22),5);
 if(b==='schlag')return P('M-38 -100L38 -100L36 -54L48 -14L6 -14L3 -72L-3 -72L-6 -14L-48 -14L-36 -54Z',c)+CL('M-36 -46L-42 -18M36 -46L42 -18',lt(c,.3),2.5)+[-26,26].map(x=>petals(5,x,-28,6,4,5,'#fff')+C(x,-28,3.4,'#ffd23f',N)).join('')+CL('M-34 -88Q-22 -86 -20 -98M34 -88Q22 -86 20 -98',dk(c,.25),2.5)+R(-38,-104,76,12,dk(c,.2),5)+R(-7,-105,14,13,'#f2c14e',3);
 if(b==='cargo')return P('M-40 -100L40 -100L38 -20L7 -20L3 -70L-3 -70L-7 -20L-38 -20Z',c)+[-1,1].map(k=>R(k>0?20:-40,-66,20,24,dk(c,.12),3)+R(k>0?19:-41,-68,22,8,dk(c,.22),3)+C(k*30,-62,2.4,'#f2d98a',N)).join('')+R(-38,-28,32,10,dk(c,.18),4)+R(6,-28,32,10,dk(c,.18),4)+CL('M-22 -92V-72M22 -92V-72',dk(c,.22),2.4)+R(-39,-104,78,12,dk(c,.3),4)+R(-8,-104,16,12,'#cfd6dd',2);
 if(b==='leder')return P('M-38 -100L38 -100L33 -20L9 -20L3 -72L-3 -72L-9 -20L-33 -20Z',c)+P('M-32 -92L-26 -92L-24 -28L-29 -28ZM16 -88L21 -88L18 -34L14 -34Z','#fff',HL)+CL('M-28 -58h14M14 -58h14',dk(c,.35),2.5)+R(-38,-104,76,11,dk(c,.35),4)+[-28,-14,14,28].map(x=>C(x,-98,2.8,'#cfd6dd',N)).join('')+R(-8,-105,16,13,'#cfd6dd',3);
 if(b==='shorts')s+=P('M-38 -100L38 -100L38 -52L6 -52L3 -72L-3 -72L-6 -52L-38 -52Z',c)+R(-39,-60,40,10,dk(c,.12),4)+R(-1,-60,40,10,dk(c,.12),4);
 else s+=P('M-38 -100L38 -100L34 -20L8 -20L3 -72L-3 -72L-8 -20L-34 -20Z',c)+(b==='leggings'?'':R(-36,-34,30,12,dk(c,.15),5)+R(6,-34,30,12,dk(c,.15),5)+L('M-22 -70V-38M22 -70V-38',2)+P('M20 -100L38 -100L34 -20L24 -20Z','#000',SH));
 if(b==='jeans'||b==='shorts')s+=L('M-34 -88Q-22 -86 -20 -98M34 -88Q22 -86 20 -98',2.5)+C(0,-92,3.5,'#f2b33d');
 s+=R(-38,-104,76,12,dk(c,.12),5);
 return s;
}
function torso(o){
 const c=o.topC,t=o.top,pat=o.pat&&o.pat!=='none'?`url(#pat-${o.pat})`:'';
 const base='M-50 -86Q-56 -152 -38 -164Q0 -174 38 -164Q56 -152 50 -86Z';
 const shade=P('M26 -162Q54 -152 50 -86L34 -86Q42 -132 26 -162Z','#000',SH);
 const patOver=d=>pat?P(d,pat,N):'';
 if(t==='kleid'){const d='M-44 -166Q0 -174 44 -166L48 -122Q52 -100 74 -38Q0 -24 -74 -38Q-52 -100 -48 -122Z';
  return P(d,c)+patOver(d)+P('M28 -164L44 -166L48 -122Q52 -100 74 -38Q60 -34 46 -33Q40 -100 28 -164Z','#000',SH)+R(-50,-118,100,12,dk(c,.2),6)+L('M-20 -168Q0 -150 20 -168',3.5)}
 if(t==='glitzer'){const d='M-40 -160Q-20 -150 0 -160Q20 -150 40 -160L46 -118Q54 -88 64 -34Q32 -24 0 -30Q-32 -24 -64 -34Q-54 -88 -46 -118Z';let g='';for(let k=0;k<34;k++){const y=-150+(k*37%118),w=30+(y+150)*.24;g+=k%4?C(f1(((k*53)%100/50-1)*w),y,2.2,k%2?'#fff':lt(c,.6),`${N} opacity=".9"`):P(STAR(+f1(((k*53)%100/50-1)*w),y,5),'#fff',N)}
  return CL('M-28 -168L-30 -154M28 -168L30 -154',dk(c,.2),5)+P(d,c)+patOver(d)+g+P('M26 -154L40 -160L46 -118Q54 -88 64 -34L42 -28Q40 -100 26 -154Z','#000',SH)+R(-47,-116,94,10,'#f2d98a',5)+P(HEART(0,-110,8),'#fff')}
 if(t==='ballkleid'){const d='M-42 -164Q0 -148 42 -164L44 -116Q62 -96 94 -34Q46 -14 0 -20Q-46 -14 -94 -34Q-62 -96 -44 -116Z';
  return P(d,c)+patOver(d)+[-60,-20,20,60].map(x=>CL(`M${x*.4} -108Q${x*.8} -76 ${x} -30`,dk(c,.14),2.6)).join('')+P('M-90 -40q12 16 24 6q12 14 24 4q12 12 24 2q18 12 36 0q12 10 24 -2q12 10 24 -4q12 10 24 -6L94 -34Q46 -14 0 -20Q-46 -14 -94 -34Z',lt(c,.45))+[[-52,-58],[-26,-72],[4,-52],[34,-68],[58,-52],[-10,-94],[20,-96]].map(([x,y])=>P(STAR(x,y,5),'#fff',N)).join('')+R(-46,-120,92,12,lt(c,.4),6)+P('M0 -114L-26 -128V-100ZM0 -114L26 -128V-100Z',lt(c,.4))+C(0,-114,6,'#fff')+C(-52,-154,14,lt(c,.4))+C(52,-154,14,lt(c,.4))}
 if(t==='kittel'){const w='#f4f6f8';
  return P('M-52 -164Q0 -176 52 -164L58 -40Q0 -32 -58 -40Z',w)+P('M-16 -168L0 -128L16 -168Z',c)+P('M-16 -168L-30 -150L-6 -120L0 -128Z',dk(w,.06))+P('M16 -168L30 -150L6 -120L0 -128Z',dk(w,.06))+L('M0 -128V-42',2.5)+C(-6,-110,3.5,'#cfd6dd')+C(-6,-84,3.5,'#cfd6dd')+R(18,-120,24,26,w,3)+R(24,-132,5,16,'#3d5aa8',2)+R(-44,-76,26,22,w,3)+P('M30 -164Q56 -152 58 -40L44 -38Q48 -120 30 -164Z','#000',SH)}
 let s=P(base,c)+patOver(base)+shade;
 if(t==='glitzershirt')return s+Array.from({length:26},(_,k)=>k%3?C(f1(-40+(k*31)%80),f1(-156+(k*19)%64),2,'#fff',`${N} opacity=".9"`):P(STAR(-38+(k*31)%76,-154+(k*19)%60,4.5),'#fff',N)).join('')+P(HEART(0,-126,15),lt(c,.55))+CL('M-18 -168Q0 -150 18 -168','#f2d98a',4);
 if(t==='lederjacke')return s+P('M-14 -168L0 -92L14 -168Z','#fff')+P('M-34 -168L-12 -120L-2 -128L-10 -170ZM34 -168L12 -120L2 -128L10 -170Z',dk(c,.25))+CL('M-12 -120L6 -90M-40 -112l18 8M40 -112l-18 8',"#cfd6dd",3)+C(-28,-150,2.6,'#e6e9ec',N)+C(28,-150,2.6,'#e6e9ec',N)+R(-51,-96,102,11,dk(c,.3),4)+R(-9,-97,18,13,'#cfd6dd',3)+P('M-44 -150L-38 -156L-40 -108L-46 -112Z','#fff',HL);
 if(t==='collegejacke')return s+P('M-12 -168L0 -150L12 -168Z','#fff')+CL('M0 -150V-88','#fff',3)+[-140,-122,-104].map(y=>C(0,y,3.6,'#fff')).join('')+`<text x="-24" y="-120" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="#fff" class="n">L</text>`+R(14,-120,20,4,'#fff',2,N)+R(-51,-98,102,12,'#fff',5)+CL('M-48 -92H48',c,3)+CL('M-26 -170Q0 -156 26 -170','#fff',7)+CL('M-26 -170Q0 -156 26 -170',c,2.4);
 if(t==='jeansjacke')return s+P('M-14 -168L0 -96L14 -168Z','#fff8ec')+P('M-32 -170L-8 -146L-14 -168ZM32 -170L8 -146L14 -168Z',lt(c,.25))+[-1,1].map(k=>R(k>0?16:-36,-140,20,16,lt(c,.12),2)+C(k*26,-134,2.2,'#e8b93a',N)+CL(`M${k*14} -118V-92M${k*34} -118V-92`,lt(c,.4),2)).join('')+C(-26,-112,8,'#ffd23f')+P(HEART(27,-110,7),'#ff6f91')+R(-51,-98,102,12,dk(c,.12),4)+CL('M-46 -92H46',lt(c,.4),1.8);
 if(t==='blazer')return s+P('M-18 -170L0 -106L18 -170Z','#fff')+P('M-32 -168L0 -104L-6 -96L-40 -138L-30 -144ZM32 -168L0 -104L6 -96L40 -138L30 -144Z',lt(c,.16))+C(0,-94,3.6,'#f2c14e')+R(16,-126,18,4,dk(c,.25),2)+P('M18 -126l3 -10l5 5l4 -7l3 12Z','#ff8fa3')+CL('M-36 -106h14M22 -106h14',dk(c,.3),3);
 if(t==='fellmantel'){let f='';for(let k=0;k<12;k++){const a=k/12*Math.PI*2;f+=C(f1(Math.cos(a)*44),f1(-124+Math.sin(a)*38),15,c)}return f+P(base,c,N)+Array.from({length:22},(_,k)=>CL(`M${-40+(k*29)%80} ${-156+(k*17)%66}q3 6 0 10`,k%2?dk(c,.14):lt(c,.5),2.6)).join('')+CL('M0 -160V-90',dk(c,.25),3)+[-136,-112].map(y=>C(0,y,5,'#f2c14e')).join('')+[-28,-14,0,14,28].map(x=>C(x,-168+Math.abs(x)*.16,11,lt(c,.3))).join('')}
 if(t==='hoodie')s+=R(-50,-98,100,14,dk(c,.1),6)+P('M-32 -98L-26 -128L26 -128L32 -98Z',dk(c,.08))+P('M-34 -170Q0 -150 34 -170Q26 -182 0 -178Q-26 -182 -34 -170Z',dk(c,.15))+CL('M-12 -164V-132',lt(c,.6),3)+CL('M12 -164V-132',lt(c,.6),3)+C(-12,-130,4,'#fff')+C(12,-130,4,'#fff');
 else if(t==='pulli')s+=P('M-22 -170Q0 -156 22 -170Q16 -164 0 -162Q-16 -164 -22 -170Z',dk(c,.15))+R(-50,-98,100,12,dk(c,.12),5)+L('M-36 -98V-86M-20 -98V-86M-4 -98V-86M12 -98V-86M28 -98V-86',2);
 else if(t==='hemd')s+=P('M-22 -170L-4 -150L-2 -168ZM22 -170L4 -150L2 -168Z',lt(c,.55))+L('M0 -150V-88',2.5)+C(0,-138,3.5,'#fff')+C(0,-118,3.5,'#fff')+C(0,-98,3.5,'#fff')+R(14,-146,22,20,c,3)+L('M14 -140H36',2);
 else if(t==='jacke')s+=P('M-26 -172L-10 -148L-4 -168ZM26 -172L10 -148L4 -168Z',dk(c,.15))+L('M0 -166V-88',3)+R(-4,-150,8,14,'#cfd6dd',2)+L('M-40 -110L-24 -106M40 -110L24 -106',3)+R(-50,-96,100,10,dk(c,.15),5);
 else s+=L('M-18 -168Q0 -150 18 -168',3.5);
 return s;
}
function arms(o){
 const c=o.topC,t=o.top,sk=o.skin,long=['hoodie','pulli','hemd','jacke','kittel','lederjacke','collegejacke','jeansjacke','blazer','fellmantel'].includes(t),frei=t==='glitzer',sc=t==='kittel'?'#f4f6f8':t==='collegejacke'?'#f7f2e8':t==='ballkleid'?lt(c,.4):c;
 /* hold: Seiten (-1 links, 1 rechts), deren Hand etwas trägt: Arm etwas nach vorn, Hand höher */
 const hd=o.hold||[],H=k=>hd.includes(k),hx=k=>k*(H(k)?70:66),hy=k=>H(k)?-126:-86;
 const la=H(-1)?'M-42 -150L-68 -128':'M-42 -150L-64 -96',ra=H(1)?'M42 -150L68 -128':'M42 -150L64 -96';
 let s=LIMB(la,long?sc:sk,24)+LIMB(ra,long?sc:sk,24);
 if(long)s+=[-1,1].map(k=>H(k)?LIMB(`M${k*65} -133L${k*67} -130`,dk(sc,.12),26):LIMB(`M${k*61} -104L${k*63} -99`,dk(sc,.12),26)).join('');
 else if(!frei)s+=LIMB('M-42 -152L-50 -130',sc,30)+LIMB('M42 -152L50 -130',sc,30);
 return s+[-1,1].map(k=>C(hx(k),hy(k),14,sk)+E(hx(k)-4,hy(k)-4,5,4,lt(sk,.3),N)).join('');
}
function bib(o){
 if(o.bot!=='latz'||['kleid','kittel','glitzer','ballkleid'].includes(o.top))return '';
 const c=o.botC;
 return P('M-32 -140L-40 -168L-28 -172L-20 -140Z',c)+P('M32 -140L40 -168L28 -172L20 -140Z',c)+R(-32,-146,64,52,c,8)+R(-15,-134,30,22,dk(c,.1),4)+C(-25,-140,4.5,'#f2b33d')+C(25,-140,4.5,'#f2b33d')+L('M-15 -126H15',2);
}
function glassesSvg(o){
 const g=o.glasses,c=o.glC||'#2a2a33',y=-246,x=38;
 const fr=d=>`<path d="${d}" style="fill:none;stroke:${c};stroke-width:7;stroke-linejoin:round"/>`;
 if(g==='rund')return C(-x,y,25,'#ffffff',`fill-opacity=".2"`)+C(x,y,25,'#ffffff',`fill-opacity=".2"`)+fr(`M${-x-25} ${y}a25 25 0 1 0 50 0a25 25 0 1 0 -50 0M${x-25} ${y}a25 25 0 1 0 50 0a25 25 0 1 0 -50 0M-13 ${y-4}Q0 ${y-12} 13 ${y-4}`);
 if(g==='eckig')return R(-x-30,y-24,60,46,'#ffffff',14,`fill-opacity=".2"`)+R(x-30,y-24,60,46,'#ffffff',14,`fill-opacity=".2"`)+fr(`M${-x-30} ${y-10}q0-14 14-14h32q14 0 14 14v18q0 14-14 14h-32q-14 0-14-14zM${x-30} ${y-10}q0-14 14-14h32q14 0 14 14v18q0 14-14 14h-32q-14 0-14-14zM-8 ${y-6}H8`);
 if(g==='sonne')return P(`M${-x-32} ${y-18}H${-x+30}Q${-x+30} ${y+26} ${-x} ${y+24}Q${-x-34} ${y+20} ${-x-32} ${y-18}Z`,'#2b2b3b')+P(`M${x+32} ${y-18}H${x-30}Q${x-30} ${y+26} ${x} ${y+24}Q${x+34} ${y+20} ${x+32} ${y-18}Z`,'#2b2b3b')+L(`M-8 ${y-16}H8`,6)+P(`M${-x-20} ${y-10}l14 0l-14 14z`,'#fff',HL)+P(`M${x-20} ${y-10}l14 0l-14 14z`,'#fff',HL);
 if(g==='herz')return P(HEART(-x,y,26),'#ff6f91',`fill-opacity=".85"`)+P(HEART(x,y,26),'#ff6f91',`fill-opacity=".85"`)+L(`M-12 ${y-6}H12`,5);
 if(g==='katze')return [-1,1].map(k=>P(`M${k*12} ${y-6}Q${k*14} ${y-20} ${k*40} ${y-20}Q${k*62} ${y-22} ${k*76} ${y-40}Q${k*76} ${y+14} ${k*42} ${y+20}Q${k*12} ${y+18} ${k*12} ${y-6}Z`,mix(c,'#ffffff',.55),`fill-opacity=".4"`)+fr(`M${k*12} ${y-6}Q${k*14} ${y-20} ${k*40} ${y-20}Q${k*62} ${y-22} ${k*76} ${y-40}Q${k*76} ${y+14} ${k*42} ${y+20}Q${k*12} ${y+18} ${k*12} ${y-6}Z`)+C(k*66,y-22,3,'#fff',N)).join('')+fr(`M-12 ${y-8}Q0 ${y-14} 12 ${y-8}`);
 if(g==='ski')return CL(`M-96 ${y-6}H96`,'#3b2622',15)+CL(`M-96 ${y-6}H96`,c,9)+P(`M-74 ${y-26}Q0 ${y-38} 74 ${y-26}Q84 ${y+12} 52 ${y+22}Q24 ${y+26} 0 ${y+8}Q-24 ${y+26} -52 ${y+22}Q-84 ${y+12} -74 ${y-26}Z`,'#5ec7c2')+P(`M-74 ${y-26}Q0 ${y-38} 74 ${y-26}L70 ${y-6}Q0 ${y-18} -70 ${y-6}Z`,'#ff8fd0',`${N} opacity=".75"`)+P(`M-56 ${y-24}l16 -2l-18 30l-10 -4ZM10 ${y-28}l12 0l-18 30l-8 -4Z`,'#fff',HL);
 if(g==='stern')return P(STAR(-x,y,32),'#f2d15c',`fill-opacity=".9"`)+P(STAR(x,y,32),'#f2d15c',`fill-opacity=".9"`)+L(`M-14 ${y-4}H14`,5);
 return '';
}
function hatSvg(o){
 const c=o.hatC||'#3d5aa8';
 switch(o.hat){
  case 'beanie':return P('M-100 -266Q-104 -368 0 -370Q104 -368 100 -266Z',c)+L('M-60 -350Q-62 -310 -60 -290M-30 -362V-290M0 -366V-290M30 -362V-290M60 -350Q62 -310 60 -290',2)+R(-104,-296,208,40,dk(c,.14),20)+Array.from({length:13},(_,k)=>CL(`M${-84+k*14} -290V-262`,dk(c,.3),2.5)).join('')+C(0,-378,16,lt(c,.45))+C(-14,-388,13,lt(c,.45))+C(14,-388,13,lt(c,.45))+C(0,-398,12,lt(c,.45))+C(52,-276,10,'#fff')+C(52,-276,4,'#f2d15c',N)+P('M-70 -340Q-40 -360 -10 -358Q-40 -350 -62 -330Z','#fff',HL);
  case 'cap':return P('M-96 -272Q-98 -366 0 -366Q98 -366 96 -272Z',c)+L('M0 -366V-276M-50 -352Q-40 -312 -46 -276M50 -352Q40 -312 46 -276',2.5)+C(0,-368,8,dk(c,.2))+P('M-104 -280Q0 -306 104 -280Q114 -254 0 -250Q-114 -254 -104 -280Z',dk(c,.2))+P(STAR(0,-318,16),'#fff',N);
  case 'hut':return E(0,-296,158,32,c)+E(0,-296,110,20,dk(c,.1),N)+P('M-74 -298Q-78 -378 0 -378Q78 -378 74 -298Z',c)+R(-75,-322,150,22,'#e05a47',4)+C(50,-312,10,'#f49ac1')+C(62,-318,8,'#fff');
  case 'fischerhut':return P('M-84 -300Q-76 -372 0 -374Q76 -372 84 -300Z',c)+CL('M-58 -354Q0 -372 58 -354M0 -374V-304',dk(c,.2),2.6)+P('M-88 -304Q0 -322 88 -304L124 -262Q0 -286 -124 -262Z',lt(c,.12))+CL('M-108 -272Q0 -296 108 -272M-98 -284Q0 -306 98 -284',dk(c,.18),2)+petals(5,46,-334,9,6,8,'#fff')+C(46,-334,5,'#ffd23f');
  case 'barett':return P('M-92 -290Q-134 -344 -60 -376Q30 -404 104 -350Q126 -316 90 -290Q0 -324 -92 -290Z',c)+R(-94,-300,188,15,dk(c,.25),7)+CL('M24 -378q2 -14 8 -20',dk(c,.2),6)+P('M-70 -340Q-40 -366 0 -368Q-36 -350 -56 -326Z','#fff',HL)+P(STAR(58,-326,11),'#f2c14e');
  case 'strohhut':return E(0,-294,168,34,'#edcf8c')+[.9,.76,.62].map(q=>`<ellipse cx="0" cy="-294" rx="${168*q}" ry="${34*q}" style="fill:none;stroke:#c79f55;stroke-width:2.4"/>`).join('')+P('M-76 -298Q-80 -372 0 -374Q80 -372 76 -298Q0 -282 -76 -298Z','#f4dca2')+CL('M-72 -330Q0 -316 72 -330M-66 -350Q0 -338 66 -350M-40 -368L-46 -300M0 -374V-292M40 -368L46 -300','#d2ab62',2.2)+P('M-77 -318Q0 -300 77 -318L76 -298Q0 -282 -76 -298Z',c)+petals(6,52,-306,12,7,10,'#fff')+C(52,-306,7,'#ffd23f');
  case 'diadem':return CL('M-84 -304Q0 -356 84 -304','#3b2622',13)+CL('M-84 -304Q0 -356 84 -304','#e6e9ec',8)+P('M-50 -326Q-34 -346 -26 -372Q-14 -350 0 -396Q14 -350 26 -372Q34 -346 50 -326Q0 -344 -50 -326Z','#f4f6f9')+C(0,-358,10,c)+C(-26,-372,5,'#ff8fd0')+C(26,-372,5,'#ff8fd0')+C(0,-398,6,'#cfe8ff')+C(-34,-336,4,'#cfe8ff',N)+C(34,-336,4,'#cfe8ff',N)+P('M-4 -364l4 -3l2 5l-4 3Z','#fff',N);
  case 'stirnband':return P('M-96 -292Q0 -336 96 -292L96 -272Q0 -316 -96 -272Z',c)+P('M-30 -318l10 -6l10 6','none');
  case 'schleife':return P('M54 -336L20 -362Q10 -336 20 -312Z',c)+P('M54 -336L88 -362Q98 -336 88 -312Z',c)+C(54,-336,11,dk(c,.15));
  case 'kopfhoerer':return CL('M-96 -250Q-102 -376 0 -376Q102 -376 96 -250','#3b2622',22)+CL('M-96 -250Q-102 -376 0 -376Q102 -376 96 -250',c,14)+R(-118,-282,34,62,c,14)+R(84,-282,34,62,c,14)+R(-110,-270,12,38,dk(c,.25),6)+R(98,-270,12,38,dk(c,.25),6);
  case 'katzenohren':return CL('M-90 -290Q0 -366 90 -290',c,10)+P('M-70 -320L-88 -380L-34 -346Z',c)+P('M70 -320L88 -380L34 -346Z',c)+P('M-68 -332L-78 -364L-48 -346Z','#ffb3c6',N)+P('M68 -332L78 -364L48 -346Z','#ffb3c6',N);
  case 'kochmuetze':return R(-80,-334,160,54,'#fff',12)+C(-46,-364,42,'#fff')+C(46,-364,42,'#fff')+C(0,-392,50,'#fff')+L('M-40 -334V-290M0 -334V-290M40 -334V-290',2);
  case 'zylinder':return E(0,-302,132,24,c)+P('M-70 -304L-78 -412H78L70 -304Q0 -290 -70 -304Z',c)+E(0,-412,78,15,lt(c,.12))+P('M-72 -326Q0 -310 72 -326L70 -304Q0 -290 -70 -304Z','#e05a47')+P('M-58 -400L-50 -336','none')+P('M-56 -396h12l6 62h-12Z','#fff',HL);
  case 'zauberhut':return E(0,-300,136,26,c)+P('M-74 -302Q-40 -370 -6 -440Q6 -452 34 -436Q16 -428 24 -400Q48 -350 74 -302Q0 -286 -74 -302Z',c)+[[-22,-342,13],[26,-330,10],[4,-388,10]].map(([x,y,r])=>P(STAR(x,y,r),'#ffd23f',N)).join('')+P('M-72 -312Q0 -296 72 -312L74 -300Q0 -284 -74 -300Z',dk(c,.25));
  case 'cowboy':return P('M-160 -318Q-120 -290 0 -290Q120 -290 160 -318Q150 -268 0 -266Q-150 -268 -160 -318Z',c)+P('M-78 -292Q-86 -386 -44 -384Q-20 -384 0 -368Q20 -384 44 -384Q86 -386 78 -292Q0 -276 -78 -292Z',c)+P('M-80 -314Q0 -298 80 -314L78 -292Q0 -276 -78 -292Z',dk(c,.35));
  case 'ritter':return P('M-102 -236Q-112 -372 0 -374Q112 -372 102 -236L84 -226V-278H-84V-226Z',c)+P('M-92 -292H92V-270H-92Z',dk(c,.25))+[-60,-36,-12,12,36,60].map(x=>R(x-4,-318,8,20,dk(c,.45),3,N)).join('')+P('M-6 -372Q-30 -430 40 -430Q92 -424 88 -384Q60 -404 10 -372Z','#e05a47')+P('M-74 -346Q-50 -366 -20 -366Q-50 -350 -66 -326Z','#fff',HL);
  case 'schutzhelm':return P('M-100 -278Q-104 -374 0 -376Q104 -374 100 -278Z',c)+R(-14,-378,28,98,lt(c,.18),10)+R(-116,-292,232,22,dk(c,.12),11)+P('M-72 -342Q-52 -362 -26 -364Q-52 -346 -62 -320Z','#fff',HL);
  case 'krone':return P('M-56 -318L-56 -380L-28 -346L0 -392L28 -346L56 -380L56 -318Z','#f2b33d')+R(-58,-326,116,16,'#e8a23d',4)+C(0,-350,8,'#4fa3e0')+C(-34,-334,6,'#e05a47',N)+C(34,-334,6,'#e05a47',N);
  case 'helm':return C(0,-252,132,'#cfe8ff',`fill-opacity=".28"`)+E(-66,-312,20,34,'#fff',`${N} opacity=".6"`)+R(-60,-132,120,16,'#c9cfd6',8);
 }
 return '';
}
function extraSvg(o){
 const c=o.extraC||'#e05a47';
 if(o.extra==='schal')return R(-48,-184,96,30,c,15)+L('M-30 -182V-156M-10 -184V-154M10 -184V-154M30 -182V-156',2)+R(16,-170,26,70,c,8)+L('M20 -100v10M28 -100v10M36 -100v10',2.5)+R(16,-140,26,8,dk(c,.2),2,N);
 if(o.extra==='schuerze')return CL('M-30 -146L-26 -172M30 -146L26 -172',dk(c,.2),6)+P('M-32 -148H32L36 -116Q58 -100 56 -44Q0 -34 -56 -44Q-58 -100 -36 -116Z',c)+R(-22,-94,44,30,lt(c,.3),6)+L('M-22 -84H22',2.5);
 if(o.extra==='umhang'||o.extra==='herztasche')return CL('M-34 -168L42 -78','#3b2622',9)+CL('M-34 -168L42 -78',o.extra==='umhang'?'#f2c14e':dk(c,.12),4.500)+(o.extra==='umhang'?R(22,-92,54,42,c,9)+P('M22 -84Q22 -92 31 -92H67Q76 -92 76 -84V-74Q49 -60 22 -74Z',dk(c,.14))+R(43,-74,12,12,'#f2c14e',3)+CL('M28 -56H70',lt(c,.4),2):P(HEART(50,-72,29),c)+P(HEART(50,-72,20),lt(c,.25),N)+R(44,-88,12,8,'#f2c14e',3)+E(38,-84,6,4,'#fff',HL));
 if(o.extra==='perlen')return Array.from({length:11},(_,k)=>{const t=k/10,x=-28+56*t;return C(f1(x),f1(-168+4*28*t*(1-t)),6,k%2?'#fff':lt(c,.7))}).join('');
 if(o.extra==='blumen')return Array.from({length:9},(_,k)=>{const t=k/8,x=-36+72*t,y=-168+4*38*t*(1-t);return petals(5,+f1(x),+f1(y),7,5,7,['#ff8fd0','#ffd23f','#fff'][k%3])+C(f1(x),f1(y),4,'#f2a12a',N)}).join('');
 if(o.extra==='kette')return CL('M-26 -168Q0 -132 26 -168','#f2b33d',3)+P(HEART(0,-140,9),'#e05a47');
 return '';
}
function robo(o){
 const m=o.mood||'froh',c=o.topC||'#4fa3e0',e=m==='muede'?'#6c8aa0':'#5fe0ff';
 const wa=o.pose==='wanne',lg=wa||o.pose==='bett';
 let s=lg?'':R(-32,-70,24,70,'#8d99ae',10)+R(8,-70,24,70,'#8d99ae',10)+L('M-32 -40H-8M8 -40H32',2.5)+P('M-46 -4Q-46 -22 -20 -22Q2 -22 2 -4Z','#5c677d')+P('M46 -4Q46 -22 20 -22Q-2 -22 -2 -4Z','#5c677d');
 if(!wa)s+=LIMB('M-50 -150L-68 -96','#aeb8c4',22)+LIMB('M50 -150L68 -96','#aeb8c4',22)+C(-70,-86,15,'#5c677d')+C(70,-86,15,'#5c677d')+C(-48,-148,12,'#8d99ae')+C(48,-148,12,'#8d99ae')
  +R(-58,-168,116,106,c,26)+P('M30 -166Q58 -160 58 -100L58 -88Q46 -64 30 -64Z','#000',SH)+R(-32,-146,64,46,'#eef2f5',10)+C(-14,-124,7,'#e05a47')+C(10,-124,7,'#f2d15c')+R(-24,-110,48,4,'#9aa3ad',2)+R(-10,-178,20,14,'#8d99ae',4);
 s+=R(-3,-380,6,46,'#8d99ae')+C(0,-384,13,'#e05a47')+C(-4,-388,4,'#fff',N)+R(-98,-340,196,178,'#d5dde5',48)+P('M50 -336Q98 -330 98 -260L98 -210Q96 -170 60 -164Z','#000',SH)+R(-76,-312,152,114,'#1b263b',30)
  +C(-106,-252,18,'#aeb8c4')+C(106,-252,18,'#aeb8c4')+C(-106,-252,7,'#e05a47',N)+C(106,-252,7,'#e05a47',N)+L('M-74 -330l12 10M74 -330l-12 10',3);
 if(o.pose==='bett'||o.pose==='liege')s+=CL('M-48 -258Q-34 -246 -20 -258M20 -258Q34 -246 48 -258',e,6)+R(-10,-230,20,6,e,3,N);else s+=m==='lachen'||m==='cool'?CL('M-48 -262Q-34 -278 -20 -262',e,7)+(m==='cool'?E(34,-260,12,15,e,N):CL('M20 -262Q34 -278 48 -262',e,7)):E(-34,-260,12,m==='staunen'?18:15,e,N)+E(34,-260,12,m==='staunen'?18:15,e,N);
 s+=m==='staunen'?C(0,-226,9,e,N):m==='traurig'?CL('M-18 -218Q0 -232 18 -218',e,6):m==='muede'?R(-12,-230,24,6,e,3,N):P('M-24 -234Q0 -210 24 -234Z',e,N);
 return `<g transform="scale(${o.size||1})">${s}</g>`;
}
function person(o){
 if(o.type==='robo')return robo(o);
 const sk=o.skin,alien=o.type==='alien',dress=['kleid','kittel','glitzer','ballkleid'].includes(o.top);
 /* schlankere, größere Kinder: Beine länger, Oberkörper und Kopf rutschen hoch */
 const D=34,K=1.4,up=x=>`<g transform="translate(0 ${-D})">${x}</g>`;
 let back='';
 if(o.hat==='helm')back+=R(-74,-182,148,116,'#c9cfd6',24)+R(-60,-170,20,90,'#9aa3ad',6,N);
 if(!alien)back+=hairBack(o);
 if(o.top==='hoodie')back+=P('M-64 -148Q-82 -200 -46 -204L46 -204Q82 -200 64 -148Z',dk(o.topC,.18));
 let legs='';
 const skinLegs=dress||o.bot==='rock'||o.bot==='shorts';
 let s;
 if(o.pose==='sit'){
  /* Sitzen: Oberschenkel zeigen nach vorn (kurz), Unterschenkel hängen herunter, Schuhe höher */
  const tc=o.top==='kittel'?'#f4f6f8':dress?o.topC:o.botC,lc=skinLegs?sk:o.botC;
  legs+=P('M-46 -130L-2 -130L-4 -96Q-26 -88 -48 -96Z',tc)+P('M2 -130L46 -130L48 -96Q26 -88 4 -96Z',tc)
   +P('M-40 -100L-12 -100L-14 -44L-36 -44Z',lc)+P('M12 -100L40 -100L36 -44L14 -44Z',lc)+P('M24 -100L40 -100L36 -44L28 -44Z','#000',SH)
   +E(-26,-98,22,9,dk(tc,.12),N)+E(26,-98,22,9,dk(tc,.12),N);
  s=up(back)+legs+`<g transform="translate(0 -38)">${shoe(-25,o.shoes,o.shoeC||'#f7f2e8')+shoe(25,o.shoes,o.shoeC||'#f7f2e8')}</g>`;
 }else if(o.pose==='bett'||o.pose==='wanne')s=up(back);
 else{
  if(skinLegs)legs+=P('M-29 -96L-7 -96L-9 -18L-27 -18Z',sk)+P('M7 -96L29 -96L27 -18L9 -18Z',sk)+P('M14 -96L29 -96L27 -18L20 -18Z','#000',SH);
  if(!dress)legs+=bottoms(o);
  s=up(back)+`<g transform="translate(0 -20) scale(1 ${K}) translate(0 20)">${legs}</g>`;
  s+=shoe(-19,o.shoes,o.shoeC||'#f7f2e8')+shoe(19,o.shoes,o.shoeC||'#f7f2e8');
 }
 let top=o.pose==='wanne'?'':arms(o)+torso(o)+bib(o)+extraSvg(o);
 // Kopf
 top+=R(-16,-182,32,24,dk(sk,.12),8)+C(-90,-246,18,sk)+C(90,-246,18,sk)+E(-92,-246,8,10,dk(sk,.12),N)+E(92,-246,8,10,dk(sk,.12),N);
 top+=E(0,-252,93,87,sk)+P('M40 -330Q92 -300 92 -252Q90 -200 50 -172Q78 -220 40 -330Z','#000',`${N} opacity=".06"`)+E(-40,-300,22,12,'#fff',`${N} opacity=".18"`);
 if(alien)top+=CL('M-36 -326L-56 -380','#3b2622',8)+CL('M36 -326L56 -380','#3b2622',8)+C(-56,-384,13,'#f2d15c')+C(56,-384,13,'#f2d15c');
 const mk=o.lz&&o.lz.mk;top+=eyesFace(o)+Leben.haut(o)+Leben.maske(o);
 if(!alien)top+=hairFront(o)+Leben.wirr(o);
 top+=(mk?'':glassesSvg(o))+hatSvg(o);
 s+=up(top);
 return `<g transform="scale(${o.size||1})">${s}</g>`;
}
/* Kleiner Schatten unter Figuren */
const pShadow=z=>E(0,-4,80*z,14*z,'#3b2622',`${N} opacity=".15"`);

/* ---------- Die Figuren ---------- */
const BASE={mood:'froh',hat:'none',glasses:'none',extra:'none',beard:'none',pat:'none',shoes:'sneaker',lashes:0,freckles:0};
const CH={
 mia:{name:'Mia',price:0,size:.9,skin:'#f5c9a0',hair:'#6b3e26',hs:'zoepfe',top:'tshirt',topC:'#e05a47',pat:'streifen',bot:'latz',botC:'#4fa3e0',shoeC:'#f7f2e8',freckles:1,lashes:1},
 ben:{name:'Ben',price:0,size:.9,skin:'#9c6236',hair:'#1f1a1a',hs:'kurz',top:'hoodie',topC:'#5ec7c2',bot:'jeans',botC:'#3d5aa8',shoeC:'#e05a47',hat:'cap',hatC:'#f2a65a'},
 noah:{name:'Noah',price:0,size:.92,skin:'#e8b07c',hair:'#f49ac1',hs:'kurz',top:'pulli',topC:'#4f9a6a',bot:'latz',botC:'#a5683f',shoeC:'#4a4a58',hat:'beanie',hatC:'#3d5aa8',glasses:'rund',glC:'#2a2a33'},
 lina:{name:'Lina',price:40,size:.9,skin:'#ffe0c2',hair:'#d9803f',hs:'pferd',top:'kleid',topC:'#9b7ad8',pat:'punkte',bot:'rock',botC:'#9b7ad8',shoes:'ballerina',shoeC:'#f49ac1',hat:'schleife',hatC:'#f49ac1',lashes:1,freckles:1},
 emil:{name:'Emil',price:40,size:.85,skin:'#c98b5a',hair:'#3d2516',hs:'afro',top:'tshirt',topC:'#f2d15c',pat:'sterne',bot:'shorts',botC:'#4f9a6a',shoeC:'#4fa3e0',hat:'kopfhoerer',hatC:'#e05a47'},
 sara:{name:'Mama Sara',price:60,size:1.05,skin:'#e8b07c',hair:'#3d2516',hs:'bob',top:'hemd',topC:'#f2a65a',bot:'jeans',botC:'#4a4a58',shoes:'stiefel',shoeC:'#a5683f',extra:'kette',lashes:1},
 tom:{name:'Papa Tom',price:60,size:1.08,skin:'#f5c9a0',hair:'#9a5a32',hs:'kurz',top:'pulli',topC:'#3d5aa8',pat:'karo',bot:'jeans',botC:'#6b4a2e',shoeC:'#4a4a58',beard:'voll',glasses:'eckig'},
 rosi:{name:'Oma Rosi',price:80,size:1,skin:'#ffe0c2',hair:'#d9d9d9',hs:'dutt',top:'kleid',topC:'#c46a9b',pat:'punkte',shoes:'ballerina',shoeC:'#6b4a2e',glasses:'rund',glC:'#a5683f',extra:'schal',extraC:'#8cc96b'},
 kurt:{name:'Opa Kurt',price:80,size:1.04,skin:'#ffe0c2',hair:'#d9d9d9',hs:'glatze',top:'hemd',topC:'#8cc96b',bot:'jeans',botC:'#6b4a2e',shoes:'stiefel',shoeC:'#4a4a58',beard:'schnurr',glasses:'eckig',glC:'#6b4a2e',hat:'hut',hatC:'#f2d15c'},
 lu:{name:'Baby Lu',price:100,size:.62,skin:'#f5c9a0',hair:'#d9803f',hs:'tolle',top:'tshirt',topC:'#f49ac1',pat:'herzen',bot:'leggings',botC:'#f7f2e8',shoeC:'#f49ac1'},
 ada:{name:'Dr. Ada',price:120,size:1.04,skin:'#6e4122',hair:'#1f1a1a',hs:'dutt',top:'kittel',topC:'#4fa3e0',bot:'jeans',botC:'#3d5aa8',shoeC:'#f7f2e8',glasses:'eckig',glC:'#3d5aa8',lashes:1},
 kim:{name:'Herr Kim',price:120,size:1.04,skin:'#f5c9a0',hair:'#1f1a1a',hs:'seitenpony',top:'jacke',topC:'#4a4a58',bot:'jeans',botC:'#2a2a33',shoeC:'#e05a47',glasses:'rund'},
 paul:{name:'Koch Paul',price:150,size:1.02,skin:'#c98b5a',hair:'#3d2516',hs:'kurz',top:'hemd',topC:'#f7f2e8',bot:'jeans',botC:'#4a4a58',shoeC:'#2a2a33',hat:'kochmuetze',beard:'schnurr',extra:'schal',extraC:'#e05a47'},
 robo:{name:'Robo',price:300,type:'robo',size:.95,topC:'#4fa3e0'},
 lea:{name:'Prinzessin Lea',price:400,size:.94,skin:'#ffe0c2',hair:'#f6e0a0',hs:'lang',top:'kleid',topC:'#f49ac1',pat:'sterne',shoes:'ballerina',shoeC:'#f2d15c',hat:'krone',lashes:1},
 zip:{name:'Alien Zip',price:500,type:'alien',size:.85,skin:'#a8e6a1',hair:'#4f9a6a',hs:'none',top:'jacke',topC:'#9b7ad8',bot:'leggings',botC:'#3d5aa8',shoeC:'#f2d15c'},
 nova:{name:'Astronautin Nova',price:600,size:1,skin:'#c98b5a',hair:'#3d2516',hs:'dutt',top:'jacke',topC:'#f7f2e8',bot:'leggings',botC:'#dfe3e8',shoes:'stiefel',shoeC:'#9aa3ad',hat:'helm',extra:'none'},
 flo:{name:'Friseur Flo',price:140,size:1.02,skin:'#f5c9a0',hair:'#7fd3ea',hs:'iro',top:'blazer',topC:'#4a4a58',bot:'leder',botC:'#2a2a33',shoes:'hightop',shoeC:'#ff6f91',extra:'schuerze',extraC:'#5ec7c2'},
 bella:{name:'Modestar Bella',price:180,size:.98,skin:'#c98b5a',hair:'#3d2516',hs:'wellen',top:'glitzer',topC:'#e0559a',bot:'leggings',botC:'#2a2a33',shoes:'pumps',shoeC:'#f2d15c',glasses:'katze',glC:'#e0559a',lashes:1},
 yuna:{name:'Yuna',price:120,size:.92,skin:'#ffe0c2',hair:'#9b7ad8',hs:'spacebuns',top:'collegejacke',topC:'#e05a47',bot:'tuell',botC:'#f49ac1',shoes:'plateau',shoeC:'#f49ac1',lashes:1},
 jamal:{name:'Jamal',price:120,size:.98,skin:'#6e4122',hair:'#1f1a1a',hs:'locken',top:'jeansjacke',topC:'#4f7fc0',bot:'cargo',botC:'#7a7a52',shoes:'hightop',shoeC:'#f2d15c',hat:'fischerhut',hatC:'#5ec7c2'}
};
for(const k in CH)CH[k]=Object.assign({},BASE,CH[k]);
const chSize=id=>CH[id].size||1;
