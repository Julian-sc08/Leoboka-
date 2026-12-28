/* Möbel fürs Einkaufszentrum (Friseurstühle, Liegen, Barhocker) und was die festen Sachen dort beim Antippen tun */
{const{fn,V,Z,K,F,T,G}=ML,gold='url(#mlGold)',chr='url(#mlChrom)',hz=(x,y,r,c='#fff')=>P(HEART(x,y,r),c,N),st=(x,y,r,c='#fff')=>P(STAR(x,y,r),c,N);
 const fam=(key,name,l)=>DFAM(key,name,'c',l.map(([n,price,w,h,s,seat])=>[n,w,h,fn(s),{price,seat}]));
 /* Drehfuß mit Pumpe */
 const fuss=(c=chr)=>E(0,-7,48,9,c)+E(0,-10,48,9,'#eef2f5')+Z(-8,-56,16,48,c,2)+CL('M10 -26H34','#4a2f28',8)+CL('M10 -26H34','#cfd6dd',4.500)+R(-32,-30,64,8,c,4);
 const sitz=(c,b=108,l=136,o={})=>fuss(o.f)+V(-46,-l-82,92,l,c,o.r||18)+(o.i||'')+V(-b/2,-84,b,30,c,12)+P(`M${-b/2+8} -81H${b/2-8}L${b/2-14} -72H${-b/2+14}Z`,'#fff',`${N} opacity=".28"`)+[-1,1].map(q=>V(q>0?b/2-6:-b/2-12,-122,18,12,o.a||dk(c,.25),6)+R(q>0?b/2-1:-b/2-6,-111,7,34,'#cfd6dd',2)).join('');
 const kn=(c,l=[[-24,-180],[0,-180],[24,-180],[-24,-150],[0,-150],[24,-150],[-12,-165],[12,-165],[-12,-135],[12,-135]])=>l.map(([x,y])=>C(x,y,2.600,c)).join('');
 const S1=[[0,-84]];
 fam('ml_fstuhl','Friseurstühle',[
  ['Salonstuhl Lila',40,140,226,sitz('#8f6ad4',108,136,{i:kn('#5c3a9e')}),S1],
  ['Barbierstuhl Rot',55,150,246,V(-30,-246,60,34,'#c9303f',12)+sitz('#c9303f',112,138,{f:gold,a:gold,i:CL('M-28 -206V-96M-10 -210V-96M10 -210V-96M28 -206V-96','#8a1f2e',3)})+R(-40,-20,80,9,gold,3),S1],
  ['Haarwaschbecken-Stuhl',70,190,190,V(-88,-150,66,40,'#fff',10)+E(-55,-148,30,8,'#bfe3f0')+Z(-66,-112,22,108,'#e6ebf0',4)+CL('M-84 -150V-184Q-84 -196 -70 -192L-58 -182','#4a2f28',10)+CL('M-84 -150V-184Q-84 -196 -70 -192L-58 -182','#d5dde4',6)+F('M-30 -146Q-14 -150 -6 -96H76Q88 -94 86 -80L82 -62H-10Q-26 -64 -30 -84Z','#5ec7c2')+P('M-24 -140Q-14 -140 -8 -92H70L68 -84H-14Q-20 -110 -24 -140Z','#fff',HL)+V(2,-62,66,58,'#3fa39e',6)+R(-8,-8,86,8,'#2f7f7b',3)+C(96,-170,0,'#fff',N),[[30,-96]]],
  ['Trockenhaube',75,160,280,Z(52,-262,12,258,chr,3)+CL('M58 -258Q30 -276 8 -262','#4a2f28',13)+CL('M58 -258Q30 -276 8 -262','#cfd6dd',8)+F('M-46 -216Q-48 -268 0 -270Q48 -268 46 -216Q0 -204 -46 -216Z','#ffb9d0')+P('M-34 -222Q-34 -256 -10 -262Q-24 -244 -24 -220Z','#fff',HL)+[-24,0,24].map(x=>C(x,-219,4,'#7d2a4a')).join('')+K(30,-236,5,'#7ed98c')+sitz('#ff8fb8',108,104,{r:16}),S1],
  ['Kinderstuhl Rennauto',60,190,150,F('M-88 -28Q-92 -62 -60 -66L-36 -70Q-26 -104 0 -104H18L26 -70H70Q92 -66 88 -28Z','#e0313f')+P('M-28 -72Q-20 -96 0 -96H12L18 -72Z','#bfe6f4')+K(-52,-20,20,'#2a2a38')+K(52,-20,20,'#2a2a38')+C(-52,-20,8,'#e6ebf0')+C(52,-20,8,'#e6ebf0')+R(-86,-42,172,7,'#fff',0,N)+C(4,-50,13,'#fff')+T(4,-44,16,'7','#e0313f')+K(80,-54,6,'#ffe08a')+CL('M30 -72L44 -104M34 -108H56','#3b3f46',6),[[-2,-78]]],
  ['Einhorn-Stuhl',80,150,262,F('M-9 -218L0 -262L9 -218Z','#ffd23f')+P('M-38 -206L-46 -234L-20 -216ZM38 -206L46 -234L20 -216Z','#fff')+sitz('#fff',108,138,{r:34,a:'#b197fc',f:gold,i:CL('M-26 -166q8 8 16 0M10 -166q8 8 16 0','#4a2f28',3.4)+E(-28,-148,8,5,'#ffc4d8',N)+E(28,-148,8,5,'#ffc4d8',N)+petals(5,-22,-204,7,5,7,'#ff9fcb')+petals(5,22,-204,7,5,7,'#7cd8e8')}),S1],
  ['Muschelstuhl Gold',70,150,226,fuss(gold)+F('M-22 -84Q-78 -130 -58 -178Q-46 -206 -26 -200Q-14 -224 0 -224Q14 -224 26 -200Q46 -206 58 -178Q78 -130 22 -84Z','#f7b6c8')+CL('M0 -88V-216M-8 -88L-28 -192M8 -88L28 -192M-14 -88L-54 -166M14 -88L54 -166','#d9849f',3)+V(-52,-84,104,28,'#f7b6c8',13)+K(0,-70,6,'#fff'),S1],
  ['Holzstuhl Barbershop',50,140,216,fuss('#3b3f46')+V(-46,-214,92,28,'#a5683f',7)+[-34,-12,10].map(x=>Z(x,-190,24,110,'#c98a5a',4)).join('')+V(-54,-84,108,28,'#3b2a24',10)+CL('M-44 -70H44','#7a5a48',2)+[-1,1].map(q=>V(q>0?44:-62,-120,18,12,'#a5683f',5)+R(q>0?50:-56,-109,7,32,'#8a5230',2)).join(''),S1],
  ['Kosmetik-Drehhocker',25,110,110,E(0,-10,44,10,chr)+[-34,-12,12,34].map(x=>K(x,-5,6,'#3b3f46')).join('')+Z(-7,-76,14,64,chr,3)+V(-48,-100,96,30,'#7ed8d3',13)+CL('M-40 -86H40','#3fa39e',2.400),[[0,-98]]],
  ['Star-Sessel mit Glühbirnen',95,170,250,F('M-64 -84V-206Q-64 -246 0 -246Q64 -246 64 -206V-84Z','#2a2a38')+[[-54,-110],[-54,-140],[-54,-170],[-52,-200],[-34,-226],[0,-234],[34,-226],[52,-200],[54,-170],[54,-140],[54,-110]].map(([x,y])=>C(x,y,7,'#fff3c8')).join('')+sitz('#ffd23f',112,116,{r:20,a:'#2a2a38',i:st(0,-150,24,'#fff')}),S1]
 ]);
 /* ---------- Liegen ---------- */
 const LG=(x,y,k=.8,a=-90)=>[[x,y,{l:'liege',k,a}]],kis=(x,y,c='#fff')=>V(x-26,y-13,52,22,c,10);
 const rad=x=>K(x,-14,13,'#3b3f46')+C(x,-14,5,'#e6ebf0');
 fam('ml_liege','Edle Liegen',[
  ['Sonnenliege Bambus',45,280,130,[-96,-10,84].map(x=>Z(x,-50,11,50,'#b07a45',3)).join('')+Z(-124,-60,240,13,'#c98a5a',6)+F('M-122 -62L-128 -92Q-126 -102 -110 -100L-56 -78H112Q120 -78 120 -70V-62Z','#fff')+CL('M-20 -77V-62M30 -77V-62M78 -77V-62','#d9d2c4',2.400)+kis(-96,-100,'#5ec7c2'),LG(-96,-106)],
  ['Loungebett mit Vorhang',95,310,260,[-136,126].map(x=>Z(x,-248,10,246,'#e8d7c0',3)).join('')+V(-146,-256,292,14,'#e8d7c0',4)+F('M-136 -242Q-92 -200 -124 -78H-138ZM136 -242Q92 -200 124 -78H138Z','#fff','mlV')+V(-136,-60,272,46,'#c98a5a',6)+V(-132,-84,264,30,'#fff3e0',12)+kis(-98,-94,'#ff8fb8')+kis(94,-92,'#ffd23f'),LG(-94,-102)],
  ['Kosmetikliege Rosa',60,280,150,[-80,72].map(x=>Z(x,-66,12,62,chr,3)).join('')+R(-100,-8,200,8,'#cfd6dd',3)+V(-46,-60,92,18,'#fff',6)+F('M-126 -112Q-120 -126 -104 -118L-54 -88H112Q124 -88 124 -76Q124 -64 112 -64H-60Q-76 -64 -88 -76L-122 -98Z','#ffb9d0')+P('M-56 -84H110L108 -78H-62Z','#fff',HL)+V(-122,-128,44,18,'#fff',8),LG(-96,-124,.78,-74)],
  ['Massageliege Holz',55,280,130,CL('M-92 -72L-108 0M-92 -72L-60 0M92 -72L108 0M92 -72L60 0','#4a2f28',13)+CL('M-92 -72L-108 0M-92 -72L-60 0M92 -72L108 0M92 -72L60 0','#c98a5a',8)+Z(-116,-80,232,12,'#a5683f',4)+V(-120,-100,240,24,'#7ed8d3',11)+E(-104,-104,22,9,'#5ab8b3')+[62,78,94].map((x,i)=>V(x-20+i*2,-112-i*9,34,11,['#fff','#ffd9e6','#fff'][i],5)).join(''),LG(-94,-112)],
  ['Schaukel-Liege',70,290,150,CL('M-124 -10Q0 26 124 -10','#4a2f28',13)+CL('M-124 -10Q0 26 124 -10','#a5683f',8)+CL('M-70 6L-60 -70M80 4L70 -62','#4a2f28',12)+CL('M-70 6L-60 -70M80 4L70 -62','#a5683f',7)+F('M-130 -122Q-122 -134 -108 -124L-50 -80H40L104 -62Q118 -58 114 -48Q108 -42 96 -46L36 -62H-56Q-70 -62 -80 -72L-126 -110Z','#4fa3e0')+kis(-104,-124,'#fff'),LG(-94,-124,.78,-64)],
  ['Rolltuch-Liege Gelb',40,280,110,rad(-96)+Z(84,-52,10,52,'#fff',3)+Z(-120,-56,236,12,'#fff',6)+Array.from({length:11},(_,i)=>R(-114+i*21,-72,21,17,i%2?'#fff':'#ffd23f',0,N)).join('')+R(-114,-72,231,17,'none',6)+kis(-90,-78,'#ff8a5c'),LG(-92,-86)],
  ['Cabrio-Liege',90,300,140,F('M-140 -30Q-144 -76 -100 -78H100Q142 -74 140 -30Z','#ff6f91')+P('M-126 -62H124L128 -52H-130Z','#fff',HL)+rad(-88)+rad(88)+R(-128,-88,214,18,'#fff3e0',8)+kis(-98,-94,'#fff')+K(130,-52,7,'#ffe08a')+CL('M92 -78L108 -112','#bfe6f4',7),LG(-94,-102)],
  ['Wolkenliege',80,290,130,[[-110,-34,30],[-60,-30,32],[0,-28,34],[60,-30,32],[110,-34,30],[-116,-66,28]].map(([x,y,r])=>C(x,y,r,'#fff')).join('')+[[-110,-34,30],[-60,-30,32],[0,-28,34],[60,-30,32],[110,-34,30],[-116,-66,28]].map(([x,y,r])=>C(x,y,r-1.200,'#fff',N)).join('')+E(10,-54,104,8,'#e3effa',N)+st(70,-22,9,'#ffd98a')+st(-30,-18,7,'#ffd98a'),LG(-92,-76)],
  ['Glitzer-Diwan',110,290,170,[-104,96].map(x=>K(x,-9,9,gold)+Z(x-6,-36,12,24,gold,3)).join('')+F('M-134 -40V-140Q-130 -166 -106 -160Q-84 -152 -84 -118Q-30 -90 128 -92V-40Z','#7b3fa0')+V(-118,-84,250,40,'#9b5cc4',12)+[[-60,-66],[-20,-70],[20,-60],[60,-68],[100,-62],[-100,-120],[-112,-140]].map(([x,y])=>st(x,y,4.500,'#ffe3a0')).join('')+R(-130,-44,262,8,gold,3)+V(86,-104,42,20,gold,9),LG(-80,-104)],
  ['Surfbrett-Liege',65,300,110,CL('M-70 0L-50 -52L-30 0M50 0L70 -52L90 0','#4a2f28',12)+CL('M-70 0L-50 -52L-30 0M50 0L70 -52L90 0','#c98a5a',7)+F('M-142 -64Q-120 -80 20 -80Q120 -80 144 -64Q120 -50 20 -50Q-120 -50 -142 -64Z','#36c5b8')+CL('M-134 -64H136','#fff',4)+petals(5,70,-66,10,6,10,'#ffd23f')+kis(-92,-84,'#fff'),LG(-94,-92)]
 ]);
 /* ---------- Barhocker ---------- */
 const bh=(c=chr)=>E(0,-6,40,8,c)+Z(-6,-112,12,106,c,2)+CL('M-26 -44Q0 -34 26 -44','#4a2f28',9)+CL('M-26 -44Q0 -34 26 -44','#cfd6dd',5),H1=[[0,-128]];
 fam('ml_barhocker','Barhocker',[
  ['Barhocker Koralle',20,110,140,bh()+V(-44,-132,88,24,'#ff7f6b',11)+CL('M-36 -114H36','#d9584a',2.400),H1],
  ['Barhocker Ananas',25,110,146,CL('M-22 0L-14 -112M22 0L14 -112M-19 -40H19','#4a2f28',11)+CL('M-22 0L-14 -112M22 0L14 -112M-19 -40H19','#a5683f',6)+E(0,-122,46,18,'#ffd23f')+CL('M-32 -132L4 -106M-12 -138L28 -112M32 -132L-4 -106M12 -138L-28 -112','#e09f1f',2.400),H1],
  ['Barhocker Bambus',25,110,146,[-26,18].map(x=>Z(x,-114,9,114,'#d9a86a',3)).join('')+CL('M-22 -36H22M-22 -74H22','#4a2f28',9)+CL('M-22 -36H22M-22 -74H22','#cc9a5c',5)+E(0,-118,46,12,'#cc9a5c')+E(0,-126,44,12,'#f0dcae')+CL('M-30 -126H30M-24 -132H24M-24 -120H24','#c9a868',1.600),H1],
  ['Barhocker mit Lehne',35,120,190,bh()+V(-42,-188,84,44,'#5ec7c2',14)+R(-6,-148,12,22,'#3b3f46',2)+V(-46,-132,92,24,'#5ec7c2',11),H1],
  ['Kokosnuss-Hocker',25,110,146,CL('M-26 0L-12 -100M26 0L12 -100M0 0V-100','#4a2f28',10)+CL('M-26 0L-12 -100M26 0L12 -100M0 0V-100','#8a5a3b',6)+F('M-44 -128Q-44 -92 0 -90Q44 -92 44 -128Z','#7d4f2c')+E(0,-128,44,12,'#fff')+E(0,-128,34,8,'#e9f4f8',N),H1],
  ['Limetten-Hocker',25,110,146,bh('#fff')+V(-45,-134,90,28,'#8cc95a',13)+E(0,-132,44,11,'#6fae3a')+E(0,-132,38,9,'#dcf5a8',N)+CL('M-34 -132H34M0 -140V-124M-22 -138L22 -126M22 -138L-22 -126','#8cc95a',2),H1],
  ['Donut-Hocker',30,110,146,bh('#ff9fcb')+E(0,-118,48,16,'#e0a452')+F('M-47 -122Q-46 -140 0 -140Q46 -140 47 -122Q38 -112 26 -116Q12 -106 0 -112Q-14 -106 -26 -115Q-40 -112 -47 -122Z','#ff9fcb')+[[-30,-128],[-12,-134],[10,-133],[30,-127],[0,-122],[-18,-121],[18,-121]].map(([x,y],i)=>R(x-4,y,8,3,['#fff','#ffd23f','#4fa3e0'][i%3],1.500,N)).join(''),H1],
  ['Schaukel-Barhocker',40,120,200,CL('M-40 -196L-34 -120M40 -196L34 -120','#4a2f28',8)+CL('M-40 -196L-34 -120M40 -196L34 -120','#e8d7b8',4.500)+[-44,34].map(x=>Z(x,-200,10,198,'#a5683f',3)).join('')+V(-50,-200,100,12,'#a5683f',4)+V(-40,-130,80,20,'#c98a5a',5),H1],
  ['Goldhocker Samt',45,110,146,CL('M-28 0L-12 -110M28 0L12 -110M-21 -44H21','#4a2f28',9)+CL('M-28 0L-12 -110M28 0L12 -110M-21 -44H21','#f2c14e',5)+V(-46,-136,92,30,'#3f7f6b',14)+CL('M-38 -114H38','#f2c14e',3)+K(0,-126,4,'#f2c14e'),H1],
  ['Wellen-Hocker',30,110,146,Z(-32,-112,64,112,'#fff',10)+[-90,-66,-42,-18].map((y,i)=>CL(`M-28 ${y}q7 -10 14 0t14 0t14 0t14 0`,['#4fa3e0','#36c5b8'][i%2],4)).join('')+V(-46,-134,92,24,'#4fa3e0',11),H1]
 ]);
 /* dazustellen, was am Anfang im Salon, im Beautyladen und auf dem Dach steht */
 const D=DEF,nr=(f,i)=>FAM[f].ids[i-1];
 D['mall:og2'].push(['i',nr('ml_fstuhl',1),3530,790],['i',nr('ml_fstuhl',4),3860,790],['i',nr('ml_fstuhl',3),3370,920],['i',nr('ml_fstuhl',5),4110,800],['c','lea',3690,880],['i',nr('ml_liege',3),2960,740],['i',nr('ml_fstuhl',9),2790,790]);
 D['mall:dach']=D['mall:dach'].filter(e=>!['liegestuhl','hocker'].includes(e[1]));
 D['mall:dach'].push(['i',nr('ml_liege',1),250,850],['i',nr('ml_liege',10),1400,860],['i',nr('ml_liege',2),2850,800],['i',nr('ml_barhocker',1),1890,920],['i',nr('ml_barhocker',2),2030,930],['i',nr('ml_barhocker',7),2170,920]);
 D['mall:dach']=D['mall:dach'].filter(e=>e[1]!=='sofa_kuschel');
}
/* ---------- Antippen ---------- */
{const B=FX.B,X=FX.T,M=(n,b)=>Object.keys(ITEM).forEach(id=>{const it=ITEM[id];if((it.prop||it.kat)&&it.name===n&&(it.room||id.slice(1)).startsWith('m_'))B[id]=b});
 const eins=(dur,snd,cls,front,use)=>({k:'one',dur,snd,cls:(o,on,run)=>run&&cls?' '+cls:'',front:front?(o,on,run)=>run?front(o,ITEM[o.r]):'':undefined,use}),stern=(o,it)=>X.stars(0,-it.h*.8,7);
 const hoch=()=>{const f=bldOf(S.cur).floors,i=f.findIndex(x=>x.key===S.cur);if(!S.cur.startsWith('mall'))return;const z=f[i+1]||f[0];setTimeout(()=>{if(S.cur===f[i].key&&!inW)goFloor(z.key)},650)};
 M('Rolltreppe',eins(700,'whirr','',stern,hoch));
 M('Glasaufzug',eins(500,'door','',null,()=>{if(S.cur.startsWith('mall'))setTimeout(()=>openHouse('mall'),350)}));
 /* Greifautomat: ein Plüschtier fällt heraus (kostet nichts, liegt aber nur einmal da) */
 M('Greifautomat',eins(1300,'game','fxb-sh',stern,o=>{const l=FAM.ml_pluesch.ids,k=S.cur;if(!S.cur.startsWith('mall')||scene().filter(q=>q.gw).length>=3)return;setTimeout(()=>{if(S.cur!==k||inW)return;const i=placeNew('i',l[Math.floor(Math.random()*l.length)],{x:o.x,y:Math.min(960,o.y+60)});scene()[i].gw=1;snd('pop');renderObjs();save()},900)}));
 M('Spielautomat',eins(1500,'game','fxb-sh',(o,it)=>X.notes(0,-it.h,4,1)));
 M('Fotobox',eins(800,'schnapp','',(o,it)=>`<circle class="n fxsp" cx="-60" cy="${-it.h*.45}" r="110" fill="#fff"/>`));
 M('Wasserrutsche',eins(1700,'wasser','',(o,it)=>X.bubbles(it.w*.4,-it.h*.35,70,7,40)));
 M('Außendusche',eins(2200,'wasser','',(o,it)=>Array.from({length:4},(_,k)=>`<path class="fxc" d="M${-36+k*12} ${-it.h+70}v${f1(it.h-90)}" style="fill:none;stroke:#8fd8f0;stroke-width:5;stroke-dasharray:12 9;stroke-linecap:round"/>`).join('')));
 M('Keksofen',eins(1500,'klingel','',(o,it)=>X.steam(0,-it.h,4,1.3)));
 M('Starspiegel',eins(1100,'gift','',stern));M('Friseurspiegel',eins(1100,'gift','',stern));
 M('Laufsteg',eins(1400,'gift','',stern));M('Videowand',eins(1100,'beep','',stern));M('Handy-Riese',eins(1200,'game','fxb-sh',(o,it)=>X.notes(0,-it.h,3,1)));
 M('Barbierlicht',eins(1200,'whirr','fxb-sh'));M('Jury-Tafel',eins(1200,'gift','whops',stern));M('Umkleidekabine',eins(900,'raschel','whops',stern));
 M('Kronleuchter',eins(1300,'gift','',stern));M('Riesentasche',eins(900,'plopp','whops',stern));
 M('Kasse',eins(1100,'kaching','',stern));M('Bücherleiter',eins(900,'raschel','fxb-wig'));
 M('Schaufensterpuppe',eins(900,'plopp','whops',stern))}
