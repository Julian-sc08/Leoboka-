/* Was sonst nur im Hintergrund oder in der Stadt gemalt ist (Sonne, Hochhäuser, Zäune, Autos, Fenster …), auch als eigenes Möbelstück.
   Gehört zum Katalog (katalog.js): kostenlos, Kennung 'k:x/Name3'. */
{
const neu=(g,name,typ,l)=>{const ids=[],M=document.getElementById('muMess');
 l.forEach((s,i)=>{M.innerHTML=s;let b;try{b=M.getBBox()}catch(e){b=null}M.innerHTML='';if(!b||!b.width)return;
  const id='k:x/'+name+(i?i+1:'');ITEM[id]={id,name,cat:'k',kat:1,price:0,noShop:1,noSh:1,w:Math.round(b.width),h:Math.round(b.height),flat:typ==='f',hang:typ==='h',fam:'k:'+name,
   svg:`<g transform="translate(${f1(-b.x-b.width/2)} ${f1(-b.y-b.height)})">${s}</g>`};ids.push(id)});
 dazu(g,name,ids)};
const dazu=(g,name,ids)=>{const f=FAM['k:'+name];if(f){f.ids.push(...ids);return}FAM['k:'+name]={key:'k:'+name,name,ids,cat:'k'};KATG[g].l.push('k:'+name);KATF.push('k:'+name)};
const ln=(d,c,w)=>`<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
const schrift=(x,y,t,c,fs)=>`<text x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${fs}" fill="${c}" class="n">${t}</text>`;

/* Himmel */
neu('himmel','Sonne','h',['#ffd84d','#ffb347','#ff8f5c'].map(c=>C(0,0,90,c,`${N} opacity=".25"`)+C(0,0,64,c)).concat([C(0,0,50,'#ffd84d')+Array.from({length:10},(_,k)=>`<path d="M-9 -60L0 -84L9 -60Z" fill="#ffb347" transform="rotate(${k*36})"/>`).join('')+C(-16,-6,5,'#3b2622',N)+C(16,-6,5,'#3b2622',N)+ln('M-16 14Q0 30 16 14','#3b2622',4)]));
neu('himmel','Vollmond','h',['#f7f2e8','#ffe9a8'].map(c=>C(0,0,70,c)+C(-20,-10,14,dk(c,.14),N)+C(20,20,10,dk(c,.14),N)+C(24,-28,7,dk(c,.14),N)));
neu('himmel','Sternschnuppe','h',['#fff3b0','#aef3ea','#ffc4d3'].map(c=>`<path class="n" d="M0 0L-120 34L-8 14Z" fill="${c}" opacity=".7"/>`+P(STAR(0,4,18),c)));
neu('himmel','Sternbild','h',[[[0,0],[40,16],[78,8],[104,44],[150,50],[140,92],[98,84]],[[0,0],[40,-34],[78,4],[120,-30],[160,8]],[[0,60],[34,20],[70,0],[70,60],[34,20]]].map(l=>ln('M'+l.map(p=>p.join(' ')).join('L'),'#9fb6e8',3)+l.map(([x,y])=>P(STAR(x,y,9),'#fff3b0',N)).join('')));
neu('himmel','Regenbogen','h',[['#ff6b6b','#ffa94d','#ffe066','#69db7c','#5cb8ff','#b197fc'],['#ffc4d3','#ffd6bd','#fff3b0','#c3efa5','#c5e6ff','#dccbff']].map(l=>l.map((c,k)=>`<path class="n" d="M${-150+k*15} 0A${150-k*15} ${150-k*15} 0 0 1 ${150-k*15} 0h-15A${135-k*15} ${135-k*15} 0 0 0 ${-135+k*15} 0Z" fill="${c}"/>`).join('')));

/* Stadt und Straße */
KATG.stadt={n:'Stadt & Straße',ic:'Auto',l:[]};
neu('stadt','Auto','s',['#ff6f91','#7fd3ea','#ffd23f','#8cc96b','#9b7ad8','#f7f2e8'].map(c=>car(0,0,c,1)));
neu('stadt','Krankenwagen','s',[car(0,0,'#fff',1,1)]);
const rad=c=>C(0,-26,24,'none')+C(76,-26,24,'none')+ln('M0 -26L26 -70H60L76 -26M26 -70L40 -26L60 -70M0 -26H40','#3b2622',9)+ln('M0 -26L26 -70H60L76 -26M26 -70L40 -26L60 -70M0 -26H40',c,5)+ln('M18 -82H34M60 -70L56 -88H70','#3b2622',5);
neu('stadt','Fahrrad','s',['#e05a47','#4fa3e0','#8cc96b','#ffd23f','#ff8fa3'].map(rad));
neu('stadt','Hochhaus','s',[[180,'#9fb6c9'],[260,'#b7a6cf'],[150,'#d9b38c'],[300,'#9fb6c9'],[200,'#c9d6a3'],[260,'#e8a87c']].map(([h,c])=>R(0,-h,200,h,c,4)+Array.from({length:Math.floor((h-16)/56)},(_,k)=>R(30,-h+20+k*56,40,26,'#fff3b0',3,N)+R(120,-h+20+k*56,40,26,'#fff3b0',3,N)).join('')));
/* die Häuser aus der Stadt als kleine Spielzeughäuser */
{const ids=[];WL.forEach((l,i)=>{if(!WDRAW[l.id])return;const id='k:x/Spielzeughaus'+(i?i+1:''),z=.32;
 const it={id,name:'Spielzeughaus',cat:'k',kat:1,price:0,noShop:1,noSh:1,w:Math.round((l.w+170)*z),h:Math.round(690*z),fam:'k:Spielzeughaus',flat:false,hang:false};
 Object.defineProperty(it,'svg',{get(){if(this._s)return this._s;const alt=S;try{S=Object.assign({},S||{},{own:{b:BUILD.map(b=>b.id),f:BUILD.flatMap(b=>b.floors.map(f=>f.key)),c:[],i:[],w:[],t:[]}});
  return this._s=`<g transform="scale(${z}) translate(${-l.x-l.w/2} ${-GY})">${WDRAW[l.id](l,true)}</g>`}finally{S=alt}}});ITEM[id]=it;ids.push(id)});dazu('stadt','Spielzeughaus',ids)}
neu('stadt','Straßenlampe','s',[lamp(0)]);neu('stadt','Parkbank','s',[bench(0)]);neu('stadt','Hydrant','s',[hydrant(0)]);
neu('stadt','Bushaltestelle','s',[R(-6,-260,12,260,'#4b5a66')+C(0,-270,30,'#ffd23f')+schrift(0,-260,'H','#2f6f4a',30)]);
neu('stadt','Ortsschild','s',[R(-90,-220,180,120,'#fff8ec',16)+R(-8,-100,16,100,'#8a5a3b')+schrift(0,-170,'Leo','#e8743b',30)+schrift(0,-134,'Boka','#e8743b',30)]);
neu('stadt','Rutsche','s',[['#4fa3e0','#f2b33d','#ff6f91'],['#8cc96b','#9b7ad8','#ffd23f']].map(([a,b,c])=>P('M0 0L40 -220H70L30 0Z',a)+P('M140 -230Q190 -200 230 -60Q250 -10 300 -10V-34Q270 -34 256 -70Q214 -210 140 -200Z',c)+ln('M50 -216V0M130 -216V0','#3b2622',13)+ln('M50 -216V0M130 -216V0',a,8)+R(40,-236,100,20,b,4)));
neu('stadt','Schaukelgestell','s',[['#e8743b','#ffd23f'],['#4fa3e0','#ff8fa3']].map(([a,b])=>{const d='M-260 0L-200 -260L-140 0M-60 0L0 -260L60 0M-200 -260H0';return ln(d,'#3b2622',15)+ln(d,a,9)+ln('M-130 -252V-90M-70 -252V-90','#3b2622',3)+R(-140,-94,80,14,b,4)}));
neu('stadt','Absperrung','s',[barrier(0,-100,200)]);
neu('stadt','Zebrastreifen','f',[R(-150,-60,300,60,'#6f7a85',4,N)+[0,1,2,3,4,5].map(k=>R(-138+k*48,-56,26,52,'#fff',2,N)).join('')]);
neu('stadt','Gullydeckel','f',[E(0,0,80,26,'#6c757d')+ln('M-50 -8H50M-60 2H60M-46 12H46','#4b5a66',4)]);
neu('stadt','Landeplatz','f',[E(0,0,210,60,'#f2d15c')+E(0,0,190,52,'#6c757d')+schrift(0,28,'H','#f7f2e8',80)]);
neu('stadt','Wohnmobil','s',[R(0,-310,520,290,'#5ec7c2',40)+R(0,-110,520,24,'#e8743b',0,N)+R(0,-86,520,12,'#f2d15c',0,N)+R(0,-310,520,290,'none',40)+R(-10,-34,540,24,'#9aa3ad',10)+C(110,-40,44,'#3b3f46')+C(110,-40,18,'#cfd6dd')+C(410,-40,44,'#3b3f46')+C(410,-40,18,'#cfd6dd')+R(40,-266,80,170,'#4aa9a4',8)+R(52,-250,56,60,'#bfe3f0',6)+R(190,-262,260,120,'#fff8ec',8)+R(202,-250,236,96,'#bfe3f0',4)]);
neu('stadt','Sternwarte','s',[P('M-150 0Q-150 -220 0 -220Q150 -220 150 0Z','#9aa3ad')+R(-24,-218,48,218,'#26306b',4)+ln('M-146 -50Q0 -36 146 -50M-120 -120Q0 -104 120 -120','#6b7480',3)+[-14,8,-4].map((x,k)=>C(x,-180+k*60,4,'#fff3b0',N)).join('')]);

/* Zäune, Fenster und Mauern */
KATG.zaun={n:'Fenster, Zäune & Wände',ic:'Fenster',l:[]};
const fenst=(c,o,cu,rund)=>rund?C(0,-100,100,c)+C(0,-100,80,'#bfe3f0')+cloud(-10,-90,.5)+ln('M0 -180V-20M-80 -100H80','#3b2622',13)+ln('M0 -180V-20M-80 -100H80',c,8)
 :R(-130,-240,260,230,c,8)+`<g transform="translate(-114 -224)">${o==='berge'?R(0,0,228,198,'#bfe3f0',0,N)+P('M0 198V130L60 70L110 130L160 60L228 140V198Z','#8cc96b',N):`<svg width="228" height="198" viewBox="0 0 228 198">${outside(228,198,o)}</svg>`}</g>`+R(-114,-224,228,198,'none',2)+R(-6,-224,12,198,c,0)+R(-114,-140,228,12,c,0)+R(-146,-14,292,18,dk(c,.12),5)
 +(cu?R(-164,-262,328,14,'#8a5a3b',6)+P('M-150 -250h50q-8 130 -36 240h-22Z',cu)+P('M150 -250h-50q8 130 36 240h22Z',cu):'');
neu('zaun','Fenster','h',[['#a5683f','tag'],['#fff8ec','tag','#ff8fa3'],['#4f9a6a','tag'],['#4fa3e0','stadt'],['#8a5a3b','nacht','#3d5aa8'],['#fff8ec','nacht','#c4abe7'],['#5b3a29','herbst'],['#fff8ec','berge','#f2d15c'],['#9b7ad8','stadt','#e2d5f4'],['#8a5a3b','tag','',1],['#fff8ec','tag','',1]].map(a=>fenst(...a)));
const zaun=(n,c)=>R(0,-62,n*30,12,c,3)+R(0,-32,n*30,12,c,3)+Array.from({length:n},(_,k)=>P(`M${6+k*30} 0v-80l9 -12l9 12v80z`,c)).join('');
neu('zaun','Zaun','s',['#fff8ec','#c98d5a','#8cc96b','#ff8fa3','#7cc3f0'].map(c=>zaun(9,c)).concat([zaun(4,'#fff8ec'),zaun(4,'#c98d5a')]));
const gel=(n,c)=>R(0,-130,n*50,14,c,4)+R(0,-60,n*50,10,c,4)+Array.from({length:n+1},(_,k)=>R(k*50-4,-130,8,130,c,2)).join('');
neu('zaun','Geländer','s',['#f7f2e8','#2f6f65','#e05a47','#4b5a66'].map(c=>gel(6,c)));
const mark=(a,b,n)=>R(0,0,n*50,50,a,0)+Array.from({length:n},(_,k)=>P(`M${k*50} 50h50v20a25 25 0 0 1-50 0Z`,k%2?a:b)).join('');
neu('zaun','Markise','h',[['#4f9a6a','#fff8ec'],['#e05a47','#fff8ec'],['#2f6f65','#fff8ec'],['#ff8fa3','#fff'],['#4fa3e0','#fff']].map(([a,b])=>mark(a,b,8)));
neu('zaun','Mauer','s',[['#c96a4a','#a5523a'],['#b8b0a2','#968e80'],['#e8d49a','#c9b478']].map(([c,d])=>R(0,-150,360,150,c,2)+ln('M0 -120H360M0 -90H360M0 -60H360M0 -30H360'+[0,1,2,3,4].map(r=>[0,1,2,3,4,5].map(k=>`M${k*60+(r%2?30:60)} ${-150+r*30}v30`).join('')).join(''),d,3)+R(-10,-166,380,20,'#b8b0a2',4)));
neu('zaun','Balken','h',[R(0,-420,34,420,'#8a5a3b',2),R(0,-30,520,30,'#8a5a3b',2)]);
neu('zaun','Rohre','h',[['#9aa3ad'],['#a99a84'],['#d08f5a']].map(([c])=>R(0,30,600,22,c,0)+R(0,70,600,14,dk(c,.1),0)+[60,300,510].map(x=>R(x,20,30,74,dk(c,.2),6)).join('')));
neu('zaun','Mauseloch','s',[P('M-26 0V-20a26 26 0 0 1 52 0V0Z','#2a2a33')+E(4,-10,13,9,'#9aa3ad',N)+C(-3,-19,5,'#9aa3ad',N)+C(8,-20,5,'#9aa3ad',N)+C(-3,-11,2,'#fff',N)+C(-9,-8,2.4,'#ff8fa3',N)]);
neu('zaun','Abfluss','f',[C(0,0,30,'#9aa3ad')+C(0,0,18,'#7a8590',N)+[[-7,-7],[7,-7],[-7,7],[7,7],[0,0]].map(([x,y])=>C(x,y,3,'#3b3f46',N)).join('')]);
neu('zaun','Absperrband','h',[R(0,0,240,18,'#f2d15c',2)+Array.from({length:9},(_,k)=>P(`M${8+k*26} 18l12 -18h10l-12 18Z`,'#3b3f46',N)).join('')]);
neu('zaun','Pfeile','f',[['#e05a47','#4fa3e0','#8cc96b']].map(l=>l.map((c,k)=>R(0,k*22,220,8,c,0,N)+P(`M216 ${k*22-7}l18 11l-18 11Z`,c,N)).join('')));
neu('zaun','Punkte','h',['#a3c9ec','#c3efa5','#ffc4d3','#ffb59e','#dccbff','#ffe9a8'].map(c=>C(0,0,40,c,N)));

/* Landschaft */
neu('garten','Berg','s',[P('M-220 0L0 -260L220 0Z','#9aa3c9')+P('M-46 -206L0 -260L46 -206L22 -216L0 -196L-22 -214Z','#fff',N),P('M-200 0L0 -190L200 0Z','#8cc96b'),P('M-180 0L0 -230L180 0Z','#c98d5a')]);
neu('garten','Hügel','s',['#a5d98a','#6fb35e','#e8d49a'].map(c=>P('M-240 0Q-120 -110 0 -110T240 0Z',c)));
neu('garten','Meer','f',[R(-260,-90,520,90,'#4fb6d9',0,N)+R(-260,-90,520,8,'#8fdcf0',0,N)+[[-200,-50],[-60,-24],[80,-56],[180,-20]].map(([x,y])=>ln(`M${x} ${y}q14 -12 28 0t28 0`,'#fff',4)).join('')]);
neu('garten','Sandweg','f',[P('M-160 0Q-60 -60 -130 -120H-10Q60 -60 40 0Z','#e0cf9f')]);
neu('garten','Gras','s',['#6fb35e','#4f8a5c','#a5d98a'].map(c=>ln('M-24 0Q-26 -18 -34 -28M-12 0Q-12 -26 -16 -40M0 0V-46M12 0Q12 -26 18 -38M24 0Q26 -16 34 -26',c,5)));
neu('pflanze','Laubbaum','s',[['#6fb35e','#8fcf74'],['#7cbf6a','#a5d98a'],['#f2a65a','#f2b33d']].map(([a,b])=>tree(0,0,1,a,b)));
neu('pflanze','Blumenreihe','s',[`<g transform="translate(0 ${-GY})">${flowersRow(0,190)}</g>`]);
neu('pflanze','Strauch','s',['#6fb35e','#7cbf6a','#a5d98a','#ff8fa3'].map(c=>bush(0,0,1,c)));
}
