/* Neue Wohnhäuser vom Bauplatz: schlichte Räume mit wenigen Möbeln, alles andere richtet man selbst ein.
   Die Räume bestehen nur aus Wand, Boden und Fenstern. Alles andere sind normale Sachen aus dem Inventar. */
const glasT=(x,w,f)=>winO(x,150,w,430,f,'tag');
Object.assign(RM,{
 n_eins:()=>wallC('#eef0ea')+win(620,130,360,300,'#cfd6dd','stadt')+base('#c4cbcf')+woodFloor('#ddc4a0','#c2a47c'),
 n_zwei:()=>wallC('#eef0ea')+win(260,140,280,280,'#cfd6dd','tag')+win(1060,140,280,280,'#cfd6dd','tag')+base('#c4cbcf')+woodFloor('#ddc4a0','#c2a47c'),
 n_drei:()=>wallC('#eef0ea')+win(660,130,280,220,'#cfd6dd','tag')+base('#c4cbcf')+tileFloor('#eceae4','#d3cfc6',110),
 w_wohn:()=>wallC('#bfe0d2')+dado(500,'#a9d2c1','#8fbfac',14)+win(360,120,240,320,'#8aa0ad','stadt')+win(960,120,240,320,'#8aa0ad','stadt')+base('#8fbfac')+woodFloor('#d9cfc4','#beb1a2'),
 w_koch:()=>wallC('#fbeec4')+rw({dado:[330,'url(#pat-fliese)','#e9d58f',12]})+R(0,330,1600,FY-330,'url(#pat-fliese)',0,N)+R(-4,322,1608,14,'#e2b65a',4)+win(980,120,300,170,'#e2b65a','tag')+base('#e2b65a')+checkFloor('#fdf7e6','#f0dca0'),
 w_schlaf:()=>wallC('#f7d9dc')+win(620,120,360,300,'#fff8ec','nacht','#e58fa6')+base('#e58fa6')+woodFloor('#eccfae','#d3ae85'),
 w_bad:()=>wallC('#d9eef4')+dado(300,'url(#pat-fliese)','#86bfd0')+win(420,90,240,150,'#fff8ec','milch')+base('#86bfd0')+tileFloor('#f1f7f8','#c9dfe6',90),
 s_wohn:()=>wallC('#fff6e4')+Array.from({length:16},(_,k)=>wd(L(`M${k*100+50} 0V${FY}`,2).replace('/>',' opacity=".12"/>'))).join('')+glasT(240,460,'#f7f2e8')+glasT(900,460,'#f7f2e8')+base('#e8d5b0')+woodFloor('#eadbc0','#cdb994'),
 s_meer:()=>sky('skmeer','#7fd0f2','#e6f7fb')+sun(1240,170)+cloud(340,150,1)+cloud(860,100,.7)+R(0,430,1600,120,'#4fb6d9',0,N)+R(0,430,1600,8,'#8fdcf0',0,N)+[[120,470],[520,500],[900,466],[1300,508]].map(([x,y])=>CL(`M${x} ${y}q24 -14 48 0t48 0`,'#fff',5)).join('')
  +P('M0 540Q400 520 800 545T1600 535V640H0Z','#f6e3b4')+R(0,FY,1600,360,'#d9b98c',0,N)+`<path d="M0 712H1600M0 784H1600M0 856H1600M0 928H1600" style="stroke:#c09c6c;stroke-width:4"/>`,
 s_schlaf:()=>wallC('#cfe6f5')+win(220,120,340,300,'#fff8ec','tag','#fff1c9')+win(1040,120,340,300,'#fff8ec','tag','#fff1c9')+base('#9cc6e6')+woodFloor('#f0e2ca','#d6c3a0'),
 s_bad:()=>wallC('#fff1e2')+dado(320,'url(#pat-fliese)','#f2a65a')+win(660,90,280,170,'#fff8ec','milch')+base('#f2a65a')+tileFloor('#fdf3e6','#ecd6b8',100)
});
OPEN_R.add('s_meer');
[{id:'neubau',name:'Leeres Haus',plot:1,price:100,wall:'#e9e4d8',roof:'#7a8a99',floors:[{id:'eg',name:'Drei leere Räume',rooms:['n_eins','n_zwei','n_drei']}]},
 {id:'wohnung',name:'Stadtwohnung',plot:1,price:200,wall:'#f4c9b4',roof:'#5b7f95',floors:[{id:'eg',name:'Wohnung',rooms:['w_wohn','w_koch','w_schlaf','w_bad']}]},
 {id:'strand',name:'Strandhaus',plot:1,price:350,wall:'#fdf3df',roof:'#3fa7bd',floors:[{id:'eg',name:'Unten',rooms:['s_wohn','s_meer']},{id:'og1',name:'Oben',rooms:['s_schlaf','s_bad']}]}
].forEach(b=>{BUILD.push(b);BMAP[b.id]=b;b.floors.forEach(f=>f.key=b.id+':'+f.id)});
Object.assign(DEF,{
 'neubau:eg':[],
 'wohnung:eg':[['i','sofa',780,780],['i','haengelampe',800,330],['i','kuehlschrank',1900,690],['i','spuele',2180,690],['i','herd',2420,690],['i','tisch',2700,880],['i','stuhl',2570,900],['i','stuhl',2840,900,-1],
  ['i','bett',3560,800],['i','nachttisch',3900,740],['i','badewanne',5180,770],['i','toilette',5560,740],['i','waschbecken',5850,730],['i','spiegel',5850,390]],
 'strand:eg':[['i','sofa_kuschel',800,790],['i','topfpflanze',240,740],['i','liegestuhl',2300,850],['i','sonnenschirm',2480,820]],
 'strand:og1':[['i','bett_stern',800,800],['i','kommode_weiss',1280,710],['i','wanne_blau',2060,770],['i','toilette',2420,740],['i','waschbecken',2780,730]]
});
/* ---------- Häuser in der Stadt ---------- */
function wNeubau(l){const x=l.x,w=l.w,on=fOwn('neubau','eg');
 let s=E(x+w/2,GY+6,w/2+60,16,'#000',SH)+R(x,400,w,GY-400,'#e9e4d8')+CL(`M${x+4} 470H${x+w-4}M${x+4} 560H${x+w-4}M${x+4} 650H${x+w-4}`,'#d6cfbf',3);
 s+=R(x-24,370,w+48,40,'#7a8a99',6)+R(x-8,344,w+16,28,'#94a3b1',6);
 s+=[x+50,x+w-220].map(a=>wWin(a,480,170,130,on,{frame:'#fff'})).join('')+tuer(l,'#4fa3e0',300);
 return s+bush(x+30,GY,.6)+bush(x+w-20,GY,.7,'#7cbf6a')}
function tuer(l,c,h){const x=l.door[0];return R(x-66,GY-h+60,132,h-60,dk(c,.25),8)+R(x-54,GY-h+72,108,h-72,c,6)+R(x-32,GY-h+92,64,70,'#ffe7a3',6)+C(x+38,GY-90,7,'#ffd23f')+R(x-84,GY-14,168,14,'#b9a892',4)}
function wWohnung(l){const x=l.x,w=l.w,on=fOwn('wohnung','eg');
 let s=E(x+w/2,GY+6,w/2+60,16,'#000',SH)+R(x,120,w,GY-120,'#f4c9b4')+CL(Array.from({length:18},(_,k)=>`M${x+20+(k*173)%(w-80)} ${160+k*31}h34`).join(''),'#e3ab92',4);
 s+=P(`M${x-26} 130L${x+40} 40H${x+w-40}L${x+w+26} 130Z`,'#5b7f95')+CL(`M${x+10} 86H${x+w-10}`,'#48687c',4);
 [180,350].forEach(y=>[0,1,2].forEach(k=>{const a=x+60+k*(w-230)/2;s+=wWin(a,y,110,110,on||(k+y)%3===0,{frame:'#fff8ec',flowers:k===1?'#a5683f':0,curt:k!==1?'#8fd0c0':0})}));
 s+=wWin(x+60,560,150,110,on,{frame:'#fff8ec'})+wWin(x+w-210,560,150,110,on,{frame:'#fff8ec'})+R(x-6,520,w+12,14,'#fff8ec',4)+tuer(l,'#e05a47',250);
 return s+lamp(x-40)}
function wStrand(l){const x=l.x,w=l.w,on=fOwn('strand','eg'),up=fOwn('strand','og1');
 let s=E(x+w/2,GY+6,w/2+90,16,'#000',SH)+R(x-60,GY-16,w+120,16,'#f6e3b4',8);
 [x+30,x+w/2-8,x+w-46].forEach(a=>s+=R(a,GY-70,18,70,'#a5683f',3));
 s+=R(x,280,w,GY-350,'#fdf3df')+CL(Array.from({length:11},(_,k)=>`M${x+3} ${312+k*34}H${x+w-3}`).join(''),'#ecdcbb',3);
 s+=P(`M${x-50} 290L${x+w/2} 110L${x+w+50} 290Z`,'#3fa7bd')+CL(`M${x+w*.2} 220H${x+w*.8}M${x+w*.34} 170H${x+w*.66}`,'#2f8ca1',4)+C(x+w/2,214,32,'#fff8ec')+C(x+w/2,214,22,up?'#ffe7a3':'#8496a8');
 s+=wWin(x+80,330,160,110,up,{frame:'#fff',shut:'#8fd0de'})+wWin(x+w-240,330,160,110,up,{frame:'#fff',shut:'#8fd0de'})+R(x-10,486,w+20,14,'#fff',4)+wWin(x+60,530,190,110,on,{frame:'#fff'})+wWin(x+w-250,530,190,110,on,{frame:'#fff'});
 s+=R(x-70,GY-84,w+140,16,'#c99a62',4)+R(l.door[0]-54,GY-262,108,180,'#ffd23f',8)+R(l.door[0]-34,GY-244,68,66,'#d6eef6',6)+C(l.door[0]+38,GY-150,7,'#3b2622')+P(`M${l.door[0]-70} ${GY}l20 -70h100l20 70Z`,'#c99a62')+CL(`M${l.door[0]-60} ${GY-24}h120M${l.door[0]-54} ${GY-48}h108`,'#a5683f',4);
 return s+`<g transform="translate(${x+w+60} ${GY})">${P('M-10 0Q-20 -120 10 -230L26 -226Q4 -120 14 0Z','#b8854f')+[[-90,-250,-20],[-70,-300,10],[90,-290,-10],[110,-230,20],[10,-320,0]].map(([a,b])=>P(`M16 -230Q${a*.5} ${b-10} ${a} ${b+40}Q${a*.4} ${b+30} 16 -230Z`,'#5fae62')).join('')}</g>`}
/* Bauplatz: Zaun, Sand und ein Schild mit Hammer */
function wPlatz(l){const x=l.x,w=l.w,cx=l.door[0];
 return E(cx,GY-4,w/2,26,'#e2c98f')+P(`M${x+60} ${GY-6}q70 -84 150 0Z`,'#d9b878')+R(x+w-220,GY-46,130,22,'#c9764f',3)+R(x+w-200,GY-68,110,22,'#d98860',3)+R(x+w-210,GY-24,130,22,'#c9764f',3)
  +barrier(x+20,GY-110,170)+barrier(x+w-200,GY-190,150).replace(/^/,'<g transform="translate(0 80)">')+'</g>'
  +`<g class="platz" transform="translate(${cx} ${GY-270})">${R(-9,60,18,210,'#a5683f',4)+P('M0 -112L104 -36L64 86H-64L-104 -36Z','#2f8fd8','style="stroke:#fff;stroke-width:14"')+`<g transform="rotate(-38)">${R(-9,-34,18,100,'#fff',7,N)+P('M-46 -62h72q22 4 30 26h-26v8h-76Z','#fff',N)}</g>`+C(74,66,30,'#fff',N)+C(74,66,24,'#2f8fd8',N)+P('M69 51h10v10h10v10h-10v10h-10v-10h-10v-10h10Z','#fff',N)}</g>`
  +R(cx-150,GY-176,300,50,'#fff8ec',14)+`<text x="${cx}" y="${GY-141}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${BMAP[l.id].woche?26:30}" fill="#3b2622" class="n">${BMAP[l.id].woche?'Haus der Woche':BMAP[l.id].name}</text>`}
