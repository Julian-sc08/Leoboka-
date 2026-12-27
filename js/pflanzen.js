/* Feste Pflanzen in den Räumen: Sie bleiben stehen, aber man kann die Pflanze und den Topf aussuchen (S.fix).
   Alle Pflanzen werden in einem gemeinsamen Maßstab gemalt: Topf oben 112 breit, 66 hoch, Boden bei y=0. */
const PFL=(()=>{
 const G2=(x,y,r,s)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''}">${s}</g>`;
 const lf=(x,y,rx,ry,r,c)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${c}" transform="rotate(${r} ${x} ${y})"/>`;
 const GR=['#4f9a6a','#5e9a6a','#73b27a','#4f8a5c','#5ea84a'];
 /* Wedel aus einer Mittelrippe mit kleinen Blättchen (Farn, Palme) */
 const frond=(x0,y0,cx,cy,x1,y1,n,len,c,c2)=>{let s=CL(`M${x0} ${y0}Q${cx} ${cy} ${x1} ${y1}`,c2,3);
  for(let i=1;i<=n;i++){const t=.12+.84*i/n,u=1-t,px=u*u*x0+2*u*t*cx+t*t*x1,py=u*u*y0+2*u*t*cy+t*t*y1,dx=2*u*(cx-x0)+2*t*(x1-cx),dy=2*u*(cy-y0)+2*t*(y1-cy),a=Math.atan2(dy,dx)*180/Math.PI,l=len*(1-t*.55);
   s+=lf(px+Math.cos((a-60)*Math.PI/180)*l*.5,py+Math.sin((a-60)*Math.PI/180)*l*.5,l*.55,l*.2,a-60,i%2?c:c2)+lf(px+Math.cos((a+60)*Math.PI/180)*l*.5,py+Math.sin((a+60)*Math.PI/180)*l*.5,l*.55,l*.2,a+60,i%2?c2:c)}
  return s};
 const heartLeaf=(x,y,s,r,c)=>`<g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">${P('M0 10C-14 0 -12 -12 0 -6C12 -12 14 0 0 10Z',c)}</g>`;
 const tulip=(x,y,c)=>P(`M${x-17} ${y-16}Q${x-20} ${y+18} ${x} ${y+22}Q${x+20} ${y+18} ${x+17} ${y-16}L${x+9} ${y-4}L${x} ${y-22}L${x-9} ${y-4}Z`,c)+CL(`M${x-8} ${y-2}Q${x-9} ${y+12} ${x} ${y+16}`,lt(c,.45),3);
 const sun=(x,y,r,c)=>petals(14,x,y,r*1.35,r*.42,r*.85,c)+C(x,y,r,'#8a5a3b')+[[-.4,-.3],[.3,-.4],[0,0],[-.3,.35],[.4,.3]].map(([a,b])=>C(x+a*r,y+b*r,r*.12,'#5e3a22',N)).join('');
 /* [Name, Teile hinter dem Topf, Teile vor dem Topf, Höhe über dem Topf] */
 const PL=[
  ['Schwertpflanze',()=>Array.from({length:9},(_,k)=>{const a=-80+k*20,h=170+((k*37)%60);return P(`M0 -60Q${a*.4} ${-h*.6} ${a} ${-h}Q${a*.3} ${-h*.5} 6 -60Z`,k%2?'#5e9a6a':'#73b27a')}).join('')],
  ['Großblatt',()=>[[-60,-200,-20],[50,-220,25],[-10,-260,0],[-80,-120,-40],[80,-140,40]].map(([a,b,r])=>`<g transform="rotate(${r} 0 -60)">${P(`M0 -60Q${a-30} ${b+40} ${a} ${b}Q${a+40} ${b+50} 0 -60Z`,'#4f9a6a')+CL(`M0 -60Q${a*.6} ${b*.6} ${a} ${b}`,'#3c7d4f',3)}</g>`).join('')],
  ['Grünpflanze',()=>P('M0 -70Q-70 -90 -92 -140Q-40 -120 0 -70Z','#73b27a')+P('M0 -70Q66 -86 96 -128Q44 -116 0 -70Z','#5e9a6a')
   +P('M0 -70Q-87 -127 -57 -218Q-11 -146 0 -70Z','#5e9a6a')+P('M0 -70Q84 -119 65 -207Q11 -154 0 -70Z','#4f8a5c')+P('M0 -70Q-15 -184 11 -245Q38 -165 0 -70Z','#73b27a')
   +CL('M-2 -76Q-30 -140 -52 -208M2 -76Q34 -130 60 -198M2 -78Q8 -160 10 -236','#3c7d4f',2.5)],
  ['Kaktus',()=>P('M-22 -150H-52Q-70 -150 -70 -168V-204Q-70 -218 -58 -218Q-46 -218 -46 -204V-176H-22Z','#5ea84a')+P('M22 -118H52Q70 -118 70 -136V-178Q70 -192 58 -192Q46 -192 46 -178V-144H22Z','#5ea84a')
   +R(-24,-250,48,192,'#5ea84a',24)+CL('M-8 -236V-70M8 -236V-70M-58 -206V-166M58 -180V-140','#4a8f3a',3)+R(-17,-236,7,150,'#fff',4,HL)
   +[[-24,-206],[24,-186],[-24,-136],[24,-104],[-24,-92],[-70,-190],[70,-160]].map(([x,y])=>CL(`M${x} ${y}l${x<0?-8:8} -4M${x} ${y}l${x<0?-8:8} 4`,'#fff8ec',2)).join('')
   +petals(5,0,-252,10,9,12,'#ff8fa3')+C(0,-252,6,'#f2d15c',N)],
  ['Blumen',fc=>CL('M0 -80Q-30 -120 -48 -164M0 -80Q-2 -140 0 -194M0 -80Q30 -120 46 -166M0 -80Q-14 -110 -22 -134M0 -80Q16 -110 26 -138','#4f8a5c',4)
   +lf(-40,-96,34,15,-20,'#5ea84a')+lf(40,-100,34,15,20,'#4f9a6a')+lf(-20,-84,30,12,-8,'#4f9a6a')+lf(24,-86,28,12,8,'#5ea84a')+lf(0,-112,22,14,0,'#73b27a')
   +[[-48,-168,fc],[0,-198,lt(fc,.25)],[46,-170,fc],[-22,-138,lt(fc,.25)],[26,-142,fc]].map(([x,y,c])=>petals(5,x,y,15,11,14,c)+C(x,y,8,'#f2d15c',N)).join('')],
  ['Tulpen',()=>P('M-6 -66Q-62 -120 -46 -192Q-20 -120 -2 -66Z','#5ea84a')+P('M6 -66Q66 -110 54 -178Q22 -116 2 -66Z','#4f9a6a')
   +[[-36,-206,'#e05a47'],[-6,-238,'#ff8fa3'],[24,-214,'#f2d15c'],[50,-184,'#e05a47'],[-58,-172,'#c46a9b']].map(([x,y])=>CL(`M0 -70Q${x*.3} ${(y-70)/2} ${x} ${y+20}`,'#4f8a5c',5)).join('')
   +[[-36,-206,'#e05a47'],[-6,-238,'#ff8fa3'],[24,-214,'#f2d15c'],[50,-184,'#e05a47'],[-58,-172,'#c46a9b']].map(([x,y,c])=>tulip(x,y,c)).join('')],
  ['Sonnenblume',()=>CL('M0 -70Q-10 -160 -22 -246','#4f8a5c',8)+CL('M6 -70Q30 -140 38 -192','#4f8a5c',7)
   +P('M-8 -140q-50 -10 -60 -46q40 -6 60 30Z','#5ea84a')+P('M14 -120q46 -4 60 -40q-42 -8 -60 26Z','#4f9a6a')+P('M-14 -196q-40 0 -52 -30q34 -8 50 20Z','#5ea84a')
   +sun(38,-208,15,'#f2b33d')+sun(-22,-266,22,'#f7c843')],
  ['Palme',()=>R(-12,-214,24,150,'#b07a48',10)+[-96,-118,-140,-162,-184,-204].map(y=>CL(`M-12 ${y}q12 7 24 0`,'#8a5a3b',2.5)).join('')
   +[[-140,-150,-180],[-110,-200,-260],[-40,-250,-300],[0,-216,-320],[40,-250,-300],[110,-200,-260],[140,-150,-180]].map(([x,y,cy])=>frond(0,-214,x*.45,cy,x,y,8,34,'#5ea84a','#3f8a4e')).join('')
   +C(-9,-208,10,'#8a5a3b')+C(9,-206,10,'#7a4a2b')+C(0,-198,9,'#8a5a3b')],
  ['Zitronenbaum',()=>P('M-8 -66L-6 -150Q0 -160 6 -150L8 -66Z','#8a5a3b')+CL('M-2 -120L-24 -150M2 -130L22 -160','#8a5a3b',5)
   +C(0,-238,48,'#5e9a6a')+C(-44,-196,42,'#4f8a5c')+C(44,-198,42,'#4f8a5c')+C(-6,-192,46,'#73b27a')+C(22,-224,34,'#73b27a')+P('M-36 -236Q-20 -268 14 -264Q-14 -252 -26 -226Z','#fff',HL)
   +[[-34,-206],[30,-192],[4,-250],[-50,-178],[52,-216],[-8,-170],[20,-160]].map(([x,y])=>E(x,y,10,8,'#f7d65c')+lf(x+6,y-7,5,2.5,-30,'#3c7d4f')).join('')],
  ['Kräuter',()=>CL('M0 -70V-146M0 -100L-30 -120M0 -110L30 -130','#4f8a5c',4)
   +[[-48,-96,-40],[48,-98,40],[-30,-118,-25],[30,-120,25],[0,-150,0],[-52,-124,-55],[52,-126,55],[-16,-142,-15],[18,-144,15],[0,-104,0],[-22,-90,-10],[24,-92,10],[0,-126,0]]
    .map(([x,y,r],k)=>lf(x,y,21,13,r,['#5ea84a','#73b27a','#4f9a6a'][k%3])+CL(`M${x-Math.cos(r*Math.PI/180)*14} ${y-Math.sin(r*Math.PI/180)*14}L${x+Math.cos(r*Math.PI/180)*14} ${y+Math.sin(r*Math.PI/180)*14}`,'#3c7d4f',1.6)).join('')],
  ['Farn',()=>[[-120,-110,-170],[-96,-180,-240],[-40,-230,-280],[10,-246,-300],[56,-222,-280],[104,-170,-230],[126,-104,-160]].map(([x,y,cy])=>frond(0,-70,x*.42,cy,x,y,9,30,'#5ea84a','#3f8a4e')).join('')],
  ['Lavendel',()=>P('M-4 -66Q-50 -96 -60 -130Q-24 -104 -2 -70Z','#8fb39a')+P('M4 -66Q48 -96 58 -128Q24 -104 2 -70Z','#7fa58c')
   +[[-58,-190],[-36,-226],[-14,-246],[8,-236],[30,-220],[52,-196],[-24,-180],[20,-182]].map(([x,y])=>CL(`M0 -72Q${x*.3} ${(y-72)/2} ${x} ${y}`,'#7fa58c',3)).join('')
   +[[-58,-190],[-36,-226],[-14,-246],[8,-236],[30,-220],[52,-196],[-24,-180],[20,-182]].map(([x,y],k)=>[0,1,2,3,4].map(j=>E(x+(j%2?3:-3)+(x*.3-x)*j*.04,y+j*9,6,7.5,j%2?'#9b7ad8':'#b49be6')).join('')).join('')],
  ['Hängepflanze',()=>heartLeaf(-26,-96,2.2,-20,'#5ea84a')+heartLeaf(22,-100,2.2,25,'#73b27a')+heartLeaf(0,-118,2.4,0,'#5ea84a')+heartLeaf(-46,-84,2,-50,'#73b27a')+heartLeaf(46,-86,2,50,'#5ea84a'),
   ()=>[[-48,60],[-24,96],[2,40],[26,110],[50,70]].map(([x,len],k)=>CL(`M${x} -76Q${x+(k%2?16:-16)} ${-30+len*.4} ${x+(k%2?-6:6)} ${len}`,'#4f8a5c',3)
    +Array.from({length:Math.floor((len+76)/30)},(_,j)=>heartLeaf(x+(j%2?9:-9),-56+j*30,1.5,j%2?35:-35,j%2?'#73b27a':'#5ea84a')).join('')).join('')],
  ['Schnittlauch',()=>Array.from({length:15},(_,k)=>{const x=-42+k*6,h=150+((k*29)%50);return CL(`M${x} -70Q${x*1.1} ${-70-h*.5} ${x*1.5} ${-70-h}`,k%2?'#4f9a3f':'#5ea84a',4)}).join('')
   +[[-30,-236],[18,-226],[54,-198]].map(([x,y])=>C(x,y,12,'#c79be0')+C(x-4,y-4,4,'#e2cdf2',N)).join('')]
 ];
 /* Töpfe: Breite oben 112, unten 84, Rand oben */
 const hw=y=>42+14*(-y)/66;
 const band=(y1,y2,c)=>P(`M${-hw(y1)} ${y1}H${hw(y1)}L${hw(y2)} ${y2}H${-hw(y2)}Z`,c,N);
 const trap=(c,rc)=>P('M-56 -66h112l-14 66h-84Z',c)+R(-62,-76,124,18,rc||dk(c,.1),6);
 const shine=R(-42,-56,9,42,'#fff',4,HL);
 const TP=[
  ['Einfach',c=>trap(c)+shine],
  ['Terrakotta',()=>P('M-62 -6h124l-8 10h-108Z','#b85d36')+trap('#d77a4c','#c0663b')+CL('M-50 -40H50','#b85d36',3)+shine],
  ['Weiß',()=>P('M-58 -70H58Q58 -16 30 -2Q0 6 -30 -2Q-58 -16 -58 -70Z','#f7f6f2')+R(-62,-78,124,14,'#ebe8e0',7)+R(-44,-62,9,40,'#fff',4,HL)],
  ['Korb',()=>trap('#dcb57c','#c49a62')+[-52,-38,-24,-10].map((y,r)=>CL(`M${-hw(y)+3} ${y}H${hw(y)-3}`,'#b48a52',2.5)+Array.from({length:7},(_,k)=>CL(`M${-45+k*15+(r%2?7:0)} ${y-6}v12`,'#b48a52',2.2)).join('')).join('')
   +CL('M-58 -67'+Array.from({length:12},(_,k)=>`l5 ${k%2?5:-5}l5 ${k%2?-5:5}`).join(''),'#9a7040',2)],
  ['Streifen',()=>trap('#4f8fd6','#3d7ab8')+band(-58,-48,'#fff')+band(-38,-28,'#fff')+band(-18,-8,'#fff')],
  ['Punkte',()=>trap('#f49ac1','#e07aa5')+[[-34,-50],[0,-46],[34,-50],[-20,-24],[18,-22],[-38,-12],[38,-12]].map(([x,y])=>C(x,y,6,'#fff',N)).join('')+shine],
  ['Gold',()=>trap('#efc24a','#d9a62a')+P(STAR(0,-34,12),'#fff3b0')+R(-44,-56,8,40,'#fff',4,'class="n" opacity=".55"')+R(-30,-56,4,40,'#fff',2,HL)],
  ['Smaragd',()=>trap('#3fa37a','#2f8a64')+P('M-54 -62H54L54 -54Q46 -44 40 -54Q32 -40 24 -54Q16 -46 8 -54Q0 -38 -8 -54Q-16 -46 -24 -54Q-32 -42 -40 -54Q-48 -46 -54 -54Z','#7fd3b0',N)+shine],
  ['Beton',()=>R(-50,-72,100,72,'#b9bcbf',8)+R(-54,-78,108,12,'#a8abae',6)+[[-30,-50],[12,-40],[30,-20],[-14,-16],[-36,-28],[24,-58],[0,-28]].map(([x,y])=>C(x,y,2.5,'#8f9295',N)).join('')+R(-42,-62,8,50,'#fff',4,HL)],
  ['Gesicht',()=>trap('#ffd6bd','#f4b89a')+E(-20,-42,5,7,'#3b2622',N)+E(20,-42,5,7,'#3b2622',N)+C(-18,-45,2,'#fff',N)+C(22,-45,2,'#fff',N)
   +E(-34,-28,9,5,'#ff8fa3','class="n" opacity=".7"')+E(34,-28,9,5,'#ff8fa3','class="n" opacity=".7"')+CL('M-12 -26q12 11 24 0','#3b2622',3.5)],
  ['Regenbogen',()=>trap('#e05a47','#fff8ec')+band(-53,-40,'#f2a65a')+band(-40,-27,'#f2d15c')+band(-27,-14,'#8cc96b')+band(-14,-1,'#4fa3e0')+R(-62,-76,124,18,'#fff8ec',6)],
  ['Holzkübel',()=>P('M-56 -72Q-60 -34 -46 0H46Q60 -34 56 -72Z','#b07a48')+CL('M-30 -70Q-34 -34 -26 -2M0 -72V0M30 -70Q34 -34 26 -2','#8a5a3b',2.5)+CL('M-58 -58H58M-52 -14H52','#6b7280',6)+E(0,-72,56,7,'#8a5a3b')]
 ];
 const enc=(p,t)=>1+p+16*t,dec=(st,p0)=>st?[(st-1)%16%PL.length,Math.floor((st-1)/16)%TP.length]:[p0,0];
 /* eine Pflanze im Grundmaßstab; c0 ist die alte Topffarbe, o.fl die Blütenfarbe */
 const art=(p,t,c0,o={})=>{const pl=PL[p]||PL[0],fc=o.fl||'#ff6f91';return pl[1](fc)+(TP[t]||TP[0])[1](c0||'#e8743b')+(pl[2]?pl[2](fc):'')};
 /* Platz für eine Pflanze in einem Raum: stehend (x,y = Mitte unten) oder hängend (len = Oberkante vom Topf) */
 const slot=(x,y,s,p0,c0,o={})=>OB('Pflanze',fixSlot('pflanze',st=>{const[p,t]=dec(st,p0),w=(3.2/s).toFixed(2);
  const ropes=o.hang?CL(`M${x} 0L${x-50*s} ${y-70*s}M${x} 0L${x+50*s} ${y-70*s}M${x} 0V${y-72*s}`,'#c9a97a',3):'';
  return ropes+`<g class="pfl" style="--psw:${w}" transform="translate(${x} ${y}) scale(${s})">${art(p,t,c0,p===p0?o:{})}</g>`},
  o.hang?[x-150*s,0,300*s,y+120*s]:[x-150*s,y-300*s,300*s,320*s],{p0}),{t:o.hang?'h':'s'});
 return{PL,TP,enc,dec,art,slot};
})();
const plantFix=PFL.slot,potPlantFx=(x,y,c)=>plantFix(x,y,.5,2,c);
