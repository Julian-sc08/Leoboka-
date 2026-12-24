/* Kram: Sachen, die früher fest ins Bild gemalt waren (Dachboden-Krimskrams, Spiegel, Bilderrahmen …),
   sind jetzt echte Sachen zum Nehmen, Verschieben und Austauschen. Jede gibt es in mehreren Designs. */
{
const sty=s=>`style="${s}"`;
const shineL=(d,w=6)=>`<path d="${d}" ${sty(`fill:none;stroke:#fff;stroke-width:${w};stroke-linecap:round;opacity:.75`)}/>`;
const txt=(x,y,t,fs=14,c='#3b2622')=>`<text x="${x}" y="${y}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${c}" font-family="Fredoka,sans-serif">${t}</text>`;
const add=(key,name,list)=>{list.forEach(([id,n,cat,pr,w,h,svg,flag,ex])=>{mk2(id,n,cat,pr,w,h,svg,flag);if(ex&&ITEM[id])Object.assign(ITEM[id],ex)});famDef(key,name,list.map(a=>a[0]))};

/* ---------- Standspiegel ---------- */
const feet=c=>R(-60,-14,26,14,c,5)+R(34,-14,26,14,c,5);
add('standspiegel','Standspiegel',[
 ['standspiegel','Standspiegel','m',0,140,232,feet('#8a5a3b')+R(-56,-228,112,216,'#a5683f',10)+R(-44,-216,88,192,'#bfe3f0',4)
  +shineL('M-28 -192L-6 -214M-32 -150L12 -196')+CL('M-50 -110v40M50 -190v46','#8a5a3b',2.5)],
 ['standspiegel_rosa','Rosa Bogenspiegel','m',15,140,252,feet('#e07aa5')+P('M-56 -12V-168Q-56 -230 0 -230Q56 -230 56 -168V-12Z','#f49ac1')
  +P('M-44 -24V-166Q-44 -216 0 -216Q44 -216 44 -166V-24Z','#fde3ec')+shineL('M-26 -180L-6 -200M-30 -136L10 -178')+P(HEART(0,-240,11),'#ff6f91')+[-112,-70].map(y=>C(-50,y,3.5,'#fff',N)+C(50,y,3.5,'#fff',N)).join('')],
 ['standspiegel_gold','Goldener Ovalspiegel','m',25,140,240,P('M-46 -2Q-46 -18 0 -18Q46 -18 46 -2Z','#d9a62a')+R(-6,-96,12,80,'#c99a2e',4)
  +CL('M-56 -150Q-64 -92 0 -92Q64 -92 56 -150','#c99a2e',7)+E(0,-150,54,80,'#e8b93a')+E(0,-150,42,68,'#cfe9f6')+C(-56,-150,7,'#c99a2e')+C(56,-150,7,'#c99a2e')
  +shineL('M-22 -196L-2 -212M-28 -160L8 -196')+P(STAR(0,-232,9),'#fff3b0')],
 ['standspiegel_licht','Lichterspiegel','m',30,140,232,feet('#cfc8bb')+R(-58,-228,116,216,'#f7f6f2',8)+R(-44,-214,88,188,'#d9f0f7',3)
  +shineL('M-26 -190L-4 -212M-30 -148L12 -192')+[-206,-170,-134,-98,-62,-30].map(y=>C(-51,y,5,'#fff3b0')+C(51,y,5,'#fff3b0')).join('')+[-28,-9,10,29].map(x=>C(x,-221,5,'#fff3b0')).join('')],
 ['standspiegel_stern','Sternenspiegel','m',20,140,240,feet('#7a5cc0')+R(-56,-228,112,216,'#9b7ad8',26)+R(-44,-216,88,192,'#e6e9fb',18)
  +shineL('M-26 -190L-4 -212M-30 -146L12 -190')+[[-50,-222],[50,-222],[-50,-20],[50,-20],[0,-232]].map(([x,y])=>P(STAR(x,y,x?9:12),'#f2d15c')).join('')]
]);
/* ein Spiegel an der Wand mehr: silbern */
mk2('spiegel_silber','Silberspiegel','m',20,130,200,E(0,-100,58,94,'#cfd6dd')+E(0,-100,46,82,'#d6eef6')+shineL('M-26 -150L-6 -170M-30 -120L4 -154')+[[-58,-100],[58,-100],[0,-194],[0,-6]].map(([x,y])=>C(x,y,5,'#eef2f5')).join(''),'h');
if(FAM.spiegel&&ITEM.spiegel_silber&&!ITEM.spiegel_silber.fam){FAM.spiegel.ids.push('spiegel_silber');ITEM.spiegel_silber.fam='spiegel'}

/* ---------- leere Wandbretter: Sachen draufstellen ---------- */
const brett=c=>R(-118,-36,236,14,c,4)+R(-114,-24,228,3,dk(c,.2),1,N)+P('M-92 -22V0L-70 -22Z',dk(c,.18))+P('M92 -22V0L70 -22Z',dk(c,.18))+C(-100,-29,2,dk(c,.35),N)+C(100,-29,2,dk(c,.35),N);
const BRX={inR:[-114,114,-112,-28],shelves:[[-36,-108,108]]};
add('brett','Wandbrett',[
 ['brett','Holzbrett','m',0,240,60,brett('#b5734a'),'h',BRX],
 ['brett_weiss','Weißes Brett','m',10,240,60,brett('#f4f1ea'),'h',BRX],
 ['brett_rosa','Rosa Brett','m',15,240,60,brett('#f49ac1')+[-80,-40,0,40,80].map(x=>P(HEART(x,-30,4),'#fff',N)).join(''),'h',BRX],
 ['brett_dunkel','Dunkles Brett','m',10,240,60,brett('#6b4a2e'),'h',BRX],
 ['brett_regenbogen','Regenbogenbrett','m',20,240,60,R(-118,-36,236,14,'#e05a47',4)+['#f2a65a','#f2d15c','#8cc96b','#4fa3e0','#9b7ad8'].map((c,k)=>R(-118+(k+1)*39.3,-36,39.3,14,c,0,N)).join('')+R(-118,-36,236,14,'none',4)
  +P('M-92 -22V0L-70 -22Z','#c46a9b')+P('M92 -22V0L70 -22Z','#c46a9b'),'h',BRX]
]);

/* ---------- Bücherreihen ---------- */
const row=(cols,band,ex='')=>{let s='',x=-46;const H=[62,54,68,58,64],Wd=[16,14,18,15,17];
 for(let i=0;i<5;i++){const h=H[i],w=Wd[i],c=cols[i%cols.length];s+=R(x,-h,w,h,c,3)+R(x+3,-h+8,w-6,4,band,1,'class="n" opacity=".65"')+R(x+3,-16,w-6,4,band,1,'class="n" opacity=".65"');x+=w+2}
 return s+`<g transform="rotate(20 ${x} 0)">${R(x,-58,16,58,cols[1],3)+R(x+3,-50,10,4,band,1,'class="n" opacity=".65"')}</g>`+ex};
add('buchreihe','Bücherreihe',[
 ['buchreihe','Bücherreihe','d',0,100,74,row(['#e05a47','#3d7a8c','#f2b33d','#5e9a6a','#c46a9b'],'#fff')],
 ['buchreihe_maerchen','Märchenbücher','d',10,100,74,row(['#f49ac1','#b49be6','#9fd9d1','#f7d65c','#ffb38a'],'#fff',[[-38,-36],[-6,-34],[28,-36]].map(([x,y])=>P(STAR(x,y,5),'#fff8ec',N)).join(''))],
 ['buchreihe_alt','Alte Bücher','d',15,100,74,row(['#8a5a3b','#6b3b2a','#a5683f','#5e3a22','#7a4a2b'],'#e8b93a')],
 ['buchreihe_comic','Comichefte','d',10,100,74,row(['#f2d15c','#e05a47','#4fa3e0','#8cc96b','#ff8fa3'],'#3b2622')]
]);

/* ---------- Blumenvasen ---------- */
const vase=(vc,ex='')=>P('M-16 0Q-28 -22 -19 -44Q-11 -58 -13 -68H13Q11 -58 19 -44Q28 -22 16 0Z',vc)+E(0,-68,14,4.5,dk(vc,.15))+R(-12,-50,5,30,'#fff',3,HL)+ex;
const stems=pts=>pts.map(([x,y])=>CL(`M0 -66Q${x*.3} ${(y-66)/2} ${x} ${y}`,'#4f8a5c',3.5)).join('');
const rose=(x,y,c)=>C(x,y,11,c)+CL(`M${x-5} ${y+1}q5 -8 10 0q-4 6 -8 0`,dk(c,.25),2)+P(`M${x-6} ${y+9}q-8 6 -14 2q6 -8 14 -2Z`,'#5ea84a');
add('vase','Blumenvase',[
 ['vase','Blumenvase','p',0,80,146,stems([[-22,-112],[0,-130],[20,-110],[-8,-96],[12,-92]])
  +[[-22,-112,'#b49be6'],[0,-130,'#7cc3f0'],[20,-110,'#9b7ad8'],[-8,-96,'#7cc3f0'],[12,-92,'#b49be6']].map(([x,y,c])=>petals(5,x,y,7,5.5,7,c)+C(x,y,4,'#f2d15c',N)).join('')+vase('#f2d15c')],
 ['vase_tulpen','Tulpenvase','p',10,80,146,stems([[-20,-114],[2,-132],[22,-110]])+P('M-4 -66Q-30 -90 -26 -116Q-12 -92 -2 -68Z','#5ea84a')
  +[[-20,-114,'#e05a47'],[2,-132,'#ff8fa3'],[22,-110,'#f2d15c']].map(([x,y,c])=>P(`M${x-10} ${y-9}Q${x-12} ${y+10} ${x} ${y+12}Q${x+12} ${y+10} ${x+10} ${y-9}L${x+5} ${y-2}L${x} ${y-12}L${x-5} ${y-2}Z`,c)).join('')
  +vase('#f7f6f2',R(-20,-40,40,8,'#4fa3e0',2,N))],
 ['vase_sonne','Sonnenblumenvase','p',15,90,150,stems([[-18,-118],[16,-98]])+P('M-2 -80q-22 -8 -28 -26q22 -2 28 18Z','#5ea84a')
  +[[-18,-118,13],[16,-98,10]].map(([x,y,r])=>petals(12,x,y,r*1.3,r*.4,r*.8,'#f7c843')+C(x,y,r,'#8a5a3b')).join('')+vase('#4fa3e0',[-10,6].map(x=>C(x,-30,3,'#fff',N)).join(''))],
 ['vase_rosen','Rosenvase','p',20,80,146,stems([[-18,-110],[0,-128],[18,-108],[-4,-94]])+[[-18,-110],[0,-128],[18,-108],[-4,-94]].map(([x,y],k)=>rose(x,y,k%2?'#ff6f91':'#e05a47')).join('')+vase('#f49ac1',P(HEART(0,-30,6),'#fff',N))]
]);

/* ---------- Hüte ---------- */
add('hut','Hut',[
 ['hut','Rosa Hut','d',0,100,70,E(0,-10,46,9,dk('#c46a9b',.12))+P('M-28 -10Q-30 -56 0 -56Q30 -56 28 -10Z','#c46a9b')+R(-28,-24,56,8,'#fff',3,'class="n" opacity=".6"')+petals(5,20,-26,5,4,5,'#fff3b0')+C(20,-26,3,'#f2b33d',N)],
 ['hut_stroh','Strohhut','d',10,110,60,E(0,-10,52,11,'#e8c97a')+P('M-24 -12Q-24 -46 0 -46Q24 -46 24 -12Z','#efd48a')+R(-24,-24,48,8,'#e05a47',2)
  +CL('M-40 -12q40 8 80 0M-18 -36q18 -6 36 0','#c9a55a',2)],
 ['hut_zylinder','Zylinder','d',15,100,80,E(0,-8,44,8,'#3b3f46')+R(-26,-66,52,58,'#3b3f46',4)+R(-26,-24,52,10,'#e05a47',2)+E(0,-66,26,6,'#4a4f58')+R(-18,-58,6,30,'#fff',3,HL)],
 ['hut_zauber','Zauberhut','d',25,100,104,E(0,-10,46,9,'#6a4fb0')+P('M-30 -12L2 -96Q8 -102 11 -92L30 -12Z','#9b7ad8')
  +P(STAR(-6,-44,7),'#f2d15c')+P(STAR(12,-66,5),'#f2d15c')+P(STAR(14,-28,6),'#fff3b0')+P('M-12 -70a8 8 0 1 0 6 -12a6 6 0 1 1 -6 12Z','#f2d15c')]
]);

/* ---------- Schals ---------- */
const scarf=(c,ex='')=>P('M-18 -110Q0 -122 18 -110L16 -96H-16Z',dk(c,.12))+R(-20,-104,20,94,c,6)+R(2,-104,18,76,dk(c,.08),6)+ex
 +CL('M-16 -10v8M-10 -10v8M-4 -10v8M6 -28v8M12 -28v8',dk(c,.2),2.5);
add('schal','Schal',[
 ['schal','Lila Schal','d',0,60,122,scarf('#9b7ad8',CL('M-20 -80h20M-20 -56h20M-20 -32h20M2 -84h18M2 -60h18',lt('#9b7ad8',.4),3))],
 ['schal_ringel','Ringelschal','d',10,60,122,scarf('#e05a47',[-90,-70,-50,-30].map(y=>R(-20,y,20,9,'#fff',0,N)).join('')+[-92,-72,-52].map(y=>R(2,y,18,9,'#fff',0,N)).join(''))],
 ['schal_gruen','Grüner Punkteschal','d',10,60,122,scarf('#8cc96b',[[-12,-90],[-8,-64],[-14,-40],[-6,-22],[10,-86],[12,-58],[8,-40]].map(([x,y])=>C(x,y,3.5,'#fff',N)).join(''))],
 ['schal_gelb','Gelber Strickschal','d',10,60,122,scarf('#f2d15c',CL('M-16 -96l6 6l6 -6M-16 -76l6 6l6 -6M-16 -56l6 6l6 -6M-16 -36l6 6l6 -6M5 -94l6 6l6 -6M5 -70l6 6l6 -6M5 -46l6 6l6 -6',dk('#f2d15c',.18),2))]
]);

/* ---------- Bilderrahmen zum Hinstellen ---------- */
const pic=(fc,k)=>CL('M14 -26L34 0','#8a5a3b',5)+R(-40,-112,80,106,fc,4)+R(-33,-105,66,92,DET._pb[k]||'#fff8ec',2)
 +`<g transform="translate(0 -59)">${DET._mot(k,27,40)}</g>`+R(-33,-105,66,92,'none',2)+shineL('M-24 -96L-12 -108',4);
add('rahmen','Bilderrahmen',[
 ['rahmen','Sonnenbild','d',0,90,116,pic('#e8b93a','sun')],
 ['rahmen_foto','Familienfoto','d',0,90,116,pic('#a5683f','photo')],
 ['rahmen_berge','Bergbild','d',10,90,116,pic('#4fa3e0','mtn')],
 ['rahmen_blume','Blumenbild','d',10,90,116,pic('#ff8fa3','flower')],
 ['rahmen_katze','Katzenbild','d',15,90,116,pic('#8cc96b','cat')]
]);

/* ---------- Kartons: oben kann man etwas draufstellen ---------- */
const box=(c,lab,ex='',tape='#e8d3a0')=>R(-60,-92,120,92,c,4)+P('M-60 -92L-48 -104H48L60 -92Z',lt(c,.18))+R(-8,-104,16,104,tape,1,'class="n" opacity=".8"')
 +CL('M-60 -92H60',dk(c,.2),2)+(lab?R(-48,-66,46,24,'#fff8ec',3)+txt(-25,-49,lab,12):'')+ex;
const BOX={sf:[-56,56,-92,16]};
add('karton','Karton',[
 ['karton','Karton „Fotos“','d',0,130,106,box('#c9a97a','Fotos'),,BOX],
 ['karton_spiel','Spielzeugkarton','d',5,130,106,box('#d6b07e','Spiele',P(STAR(32,-40,12),'#f2d15c')),,BOX],
 ['karton_deko','Weihnachtskarton','d',10,130,106,box('#c9a97a','Deko',P('M32 -60l14 26h-28Z','#5e9a6a')+R(29,-34,6,8,'#8a5a3b',1)+C(32,-60,3,'#f2d15c',N),'#e05a47'),,BOX],
 ['karton_bunt','Bunter Karton','d',15,130,106,box('#f49ac1','',[[-30,-60],[28,-36],[-24,-26],[30,-74]].map(([x,y])=>P(HEART(x,y,7),'#fff',N)).join(''),'#fff8ec'),,BOX]
]);

/* Spiegel glitzern beim Antippen */
const glint=`<g transform="translate(0 -150)">${Array.from({length:6},(_,k)=>{const a=k/6*Math.PI*2-Math.PI/2;return`<path class="fxsp" d="${STAR(0,0,10)}" fill="#ffd23f" ${sty(`stroke-width:2.5;--dx:${(Math.cos(a)*64).toFixed(0)}px;--dy:${(Math.sin(a)*64).toFixed(0)}px;animation-delay:${(k*.05).toFixed(2)}s`)}/>`}).join('')}</g>`;
[...FAM.standspiegel.ids,...(FAM.spiegel?FAM.spiegel.ids:[])].forEach(id=>{if(ITEM[id]&&!FX.B[id])FX.B[id]={k:'one',dur:1100,snd:'gift',front:(o,on,run)=>run?(ITEM[id].hang?glint.replace('-150','-100'):glint):''}});
}

/* Was früher gemalt war, kommt einmal pro Etage als echte Sache dazu (auch in alte Spielstände).
   [Art, Name, x, y, Spiegeln, Größe] */
const ADD2={
 'haus:dach':[
  ['i','brett',245,433,1,.8],['i','buchreihe',196,404,1,.78],['i','vase',298,404,1,.56],
  ['i','brett',1325,562,1,1.06],['i','xylophon',1238,524,1,.32],['i','buecher_bunt',1300,524,1,.45],['i','w_koffer_braun',1372,524,1,.5],['i','teddy',1428,524,1,.38],
  ['i','karton_spiel',296,644,1,1.15],['i','karton',438,646,1,.92],['i','karton',204,660,1,.55],
  ['i','hut',950,452,1,.55],['i','schal',951,580,1,.66],
  ['i','rahmen',640,662,1,.92],['i','rahmen_foto',706,664,-1,.72],
  ['i','standspiegel_rosa',1050,661,1,.85],['i','standspiegel',1128,664,1,.95],
  ['i','lampe_weiss',1060,706,1,.52],['i','laterne',1262,678,1,.42],
  ['i','vogelkaefig',1508,694,1,.38],['i','stuhl',1440,718,1,.5],
  ['i','vogelhaus',1700,520,1,.3]],
 'haus:eg':[['i','spiegel',1040,388,1,1.28],['i','giesskanne',4614,410,1,.28]],
 'haus:og1':[['i','spiegel_silber',2160,330,1,1.3],['i','schildkroete',3040,690,1,.3]],
 'haus:og2':[['i','kreisel',2520,400,1,.34]],
 'cafe:dach':[['i','vogelhaus',300,500,1,.3]],
 'klinik:eg':[['i','teddy',1420,402,1,.26],['i','teddy',2580,502,1,.28]],
 'klinik:og2':[['i','teddy',880,382,1,.3]],
 'schule:og1':[['i','gitarre',3040,712,1,.4]]
};
