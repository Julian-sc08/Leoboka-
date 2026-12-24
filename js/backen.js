/* Kuchen backen und verzieren: Aussehen eines Kuchens und das Spiel in der Backstube */
const KU={
 dough:[['#f2d29b','Vanille'],['#8a5a3b','Schoko'],['#f4a8b8','Erdbeere'],['#f6dc74','Zitrone'],['#f2d29b','Regenbogen']],
 glaze:[['#6b3e26','Schoko'],['#fff8ec','Weiß'],['#ff9fb8','Rosa'],['#9fe6c0','Minze'],['#8fd0f5','Himmelblau'],['#f7e08a','Zitrone'],['#c9a8f2','Lila'],['#d9954a','Karamell']],
 cream:[['#fffdf7','Sahne'],['#ffc9d6','Rosa'],['#8a5a3b','Schoko'],['#c4f0d8','Minze'],['#fde9a0','Vanille']],
 forms:[['torte1','Torte'],['torte2','Zwei Stockwerke'],['torte3','Drei Stockwerke'],['gugel','Gugelhupf'],['cup','Riesen-Muffin'],['herz','Herz']],
 rain:['#ff8a8a','#ffc46b','#fff07a','#9be38f','#8fc8ff','#c6a2ff'],
 tiers:{torte1:[[290,140]],torte2:[[300,108],[210,94]],torte3:[[310,94],[230,82],[156,72]]},
 cols:['#ff6f91','#4fa3e0','#f2d15c','#8cc96b','#9b7ad8','#f2853d']
};
/* Beläge: [Name, Gruppe, Maler(x,y,i)] */
const KT=[
 ['Erdbeere','obst',(x,y)=>P(`M${x} ${y+15}C${x-19} ${y+2} ${x-15} ${y-13} ${x} ${y-11}C${x+15} ${y-13} ${x+19} ${y+2} ${x} ${y+15}Z`,'#e8473f')+[[-6,-3],[5,-4],[0,4],[-4,8],[6,6]].map(([a,b])=>E(x+a,y+b,1.6,2.4,'#ffe8a3',N)).join('')+P(`M${x-10} ${y-11}L${x-3} ${y-15}L${x} ${y-21}L${x+3} ${y-15}L${x+10} ${y-11}L${x+2} ${y-9}L${x-2} ${y-9}Z`,'#5fae4f')],
 ['Kirsche','obst',(x,y)=>CL(`M${x} ${y-4}Q${x+2} ${y-18} ${x+12} ${y-24}`,'#5d8a3a',3.5)+C(x,y+3,11,'#c8102e')+E(x-4,y-1,3,2.4,'#fff',HL)],
 ['Blaubeere','obst',(x,y)=>C(x,y,9,'#3d5a99')+C(x,y-6,2.5,'#24345e',N)+E(x-3,y-2,2.5,2,'#fff',HL)],
 ['Kiwi','obst',(x,y)=>C(x,y,15,'#7a5b2e')+C(x,y,12,'#8cc63f',N)+C(x,y,4,'#f3f0d0',N)+Array.from({length:8},(_,k)=>{const a=k*Math.PI/4;return C((x+Math.cos(a)*7.5).toFixed(1),(y+Math.sin(a)*7.5).toFixed(1),1.3,'#2b2b2b',N)}).join('')],
 ['Orange','obst',(x,y)=>C(x,y,15,'#f28c28')+C(x,y,11.5,'#ffc15e',N)+CL(`M${x-11} ${y}H${x+11}M${x} ${y-11}V${y+11}M${x-8} ${y-8}L${x+8} ${y+8}M${x+8} ${y-8}L${x-8} ${y+8}`,'#f7a33c',2)],
 ['Banane','obst',(x,y)=>C(x,y,12,'#f6e7a6')+C(x,y,3,'#d8c27a',N)+C(x,y,8,'none','style="fill:none;stroke:#eedb94;stroke-width:1.5"')],
 ['Himbeere','obst',(x,y)=>[[-5,-4],[5,-4],[0,-8],[-6,3],[6,3],[0,1],[-2,8],[3,8]].map(([a,b])=>C(x+a,y+b,5,'#e0446a')).join('')],
 ['Sahne','suess',(x,y)=>P(`M${x-15} ${y+8}Q${x-17} ${y-4} ${x-6} ${y-6}Q${x-8} ${y-15} ${x} ${y-20}Q${x+8} ${y-15} ${x+6} ${y-6}Q${x+17} ${y-4} ${x+15} ${y+8}Z`,'#fffdf7')],
 ['Schokolinse','suess',(x,y,i)=>E(x,y,10,7,KU.cols[i%6])+E(x-3,y-2,3.5,2,'#fff',HL)],
 ['Streusel','suess',(x,y,i)=>Array.from({length:9},(_,k)=>{const a=k*2.4+i,r=4+(k*7%11);return`<rect x="${(x+Math.cos(a)*r-4).toFixed(1)}" y="${(y+Math.sin(a)*r-1.5).toFixed(1)}" width="8" height="3" rx="1.5" fill="${KU.cols[(k+i)%6]}" transform="rotate(${(k*47)%180} ${(x+Math.cos(a)*r).toFixed(1)} ${(y+Math.sin(a)*r).toFixed(1)})" class="n"/>`}).join('')],
 ['Zuckerstern','suess',(x,y)=>P(STAR(x,y,13),'#ffd23f')],
 ['Zuckerherz','suess',(x,y)=>P(HEART(x,y,11),'#ff6f91')],
 ['Macaron','suess',(x,y,i)=>{const c=['#ffb3c7','#b8e6c9','#c9b8f0','#ffe08a'][i%4];return R(x-15,y-11,30,9,c,5)+R(x-13,y-3,26,5,'#fff8ec',2)+R(x-15,y+1,30,9,c,5)}],
 ['Keks','suess',(x,y)=>C(x,y,14,'#d9a35b')+[[-5,-4],[5,-2],[-1,5],[6,6],[-7,4]].map(([a,b])=>C(x+a,y+b,2.2,'#5a3218',N)).join('')],
 ['Donut','suess',(x,y,i)=>C(x,y,14,'#e0a15a')+P(`M${x-12} ${y-2}Q${x-12} ${y-12} ${x} ${y-12}Q${x+12} ${y-12} ${x+12} ${y-2}Q${x+9} ${y+5} ${x+6} ${y+1}Q${x} ${y+7} ${x-5} ${y+2}Q${x-10} ${y+6} ${x-12} ${y-2}Z`,['#ff9fb8','#8a5a3b','#fff8ec'][i%3])+C(x,y-3,4,'#f7eee0')],
 ['Lolli','suess',(x,y,i)=>CL(`M${x} ${y+2}V${y+24}`,'#fff',4)+C(x,y-6,13,KU.cols[i%6])+CL(`M${x} ${y-6}m-2 0a2 2 0 1 1 4 0a5 5 0 1 1 -9 0a8 8 0 1 1 15 2`,'#fff',2.5)],
 ['Marshmallow','suess',(x,y,i)=>R(x-11,y-9,22,18,['#fbe3ef','#fff8ec','#e3f1fb'][i%3],8)],
 ['Kerze','kerze',(x,y,i)=>R(x-5,y-34,10,34,KU.cols[i%6],3)+CL(`M${x-5} ${y-26}l10 -5M${x-5} ${y-14}l10 -5`,'#fff',2.5)+CL(`M${x} ${y-34}v-5`,'#3b2622',2)+P(`M${x} ${y-54}C${x-6} ${y-46} ${x-6} ${y-40} ${x} ${y-38}C${x+6} ${y-40} ${x+6} ${y-46} ${x} ${y-54}Z`,'#ffb02e','class="kfl"')+E(x,y-42,2.4,4,'#fff6b8',N)],
 ['Zahlenkerze','kerze',(x,y,i)=>R(x-12,y-36,24,36,'#fff',6)+`<text x="${x}" y="${y-9}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="28" fill="${KU.cols[i%6]}" class="n">${[1,2,3,4,5,6,7,8,9][i%9]}</text>`+CL(`M${x} ${y-36}v-5`,'#3b2622',2)+P(`M${x} ${y-56}C${x-6} ${y-48} ${x-6} ${y-42} ${x} ${y-40}C${x+6} ${y-42} ${x+6} ${y-48} ${x} ${y-56}Z`,'#ffb02e','class="kfl"')],
 ['Wunderkerze','kerze',(x,y)=>CL(`M${x} ${y}V${y-40}`,'#9aa3ad',3)+P(STAR(x,y-46,11),'#fff3a0','class="kfl"')+P(STAR(x,y-46,5),'#fff',N)],
 ['Krone','deko',(x,y)=>P(`M${x-20} ${y}L${x-23} ${y-24}L${x-10} ${y-11}L${x} ${y-28}L${x+10} ${y-11}L${x+23} ${y-24}L${x+20} ${y}Z`,'#f2c14e')+C(x,y-8,3.5,'#e05a47',N)+C(x-12,y-5,2.5,'#4fa3e0',N)+C(x+12,y-5,2.5,'#8cc96b',N)],
 ['Einhorn','deko',(x,y)=>P(`M${x-11} ${y}L${x} ${y-46}L${x+11} ${y}Z`,'#f7d774')+CL(`M${x-8} ${y-10}L${x+9} ${y-15}M${x-6} ${y-21}L${x+6} ${y-25}M${x-3} ${y-31}L${x+4} ${y-34}`,'#e0a83a',2.5)+E(x-17,y-2,8,5,'#ffc9d6')+E(x+17,y-2,8,5,'#c6a2ff')],
 ['Blume','deko',(x,y,i)=>petals(5,x,y,8,6,8,['#ff9fb8','#fff8ec','#c9a8f2','#8fd0f5'][i%4])+C(x,y,5,'#ffd23f')],
 ['Schmetterling','deko',(x,y,i)=>{const c=KU.cols[i%6];return E(x-9,y-5,9,11,c,'transform="rotate(-25 '+(x-9)+' '+(y-5)+')"')+E(x+9,y-5,9,11,c,'transform="rotate(25 '+(x+9)+' '+(y-5)+')"')+E(x-7,y+7,6,6,lt(c,.3))+E(x+7,y+7,6,6,lt(c,.3))+R(x-2,y-10,4,22,'#3b2622',2)}],
 ['Schild','deko',(x,y,i)=>CL(`M${x} ${y}V${y-22}`,'#c08a52',3.5)+R(x-28,y-44,56,24,'#fff8ec',6)+`<text x="${x}" y="${y-27}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="14" fill="#e05a47" class="n">${['Für dich','Hurra!','Lecker','Danke'][i%4]}</text>`],
 ['Waffel','deko',(x,y)=>`<g transform="rotate(14 ${x} ${y})">${R(x-4,y-30,8,32,'#e0b070',3)+CL(`M${x-4} ${y-22}l8 -4M${x-4} ${y-12}l8 -4M${x-4} ${y-2}l8 -4`,'#b98543',1.8)}</g>`],
 ['Stern-Topper','deko',(x,y)=>CL(`M${x} ${y}V${y-24}`,'#c08a52',3)+P(STAR(x,y-34,15),'#ffd23f')+C(x-4,y-36,1.8,'#3b2622',N)+C(x+4,y-36,1.8,'#3b2622',N)]
];
const KTG=[['obst','Obst'],['suess','Süßes'],['kerze','Kerzen'],['deko','Deko']];
const kDough=c=>{const b=c.b||0,base=KU.dough[c.d||0][0];return b<0?mix(base,'#fff7e2',-b*.5):mix(base,'#5a3218',b*.5)};
const kDrip=(xa,xb,yf,n,len,on)=>{let d='';const W=xb-xa,st=36;for(let k=0;k<=st;k++){const x=xa+W*k/st;let y=yf(x);if(on)for(let j=0;j<n;j++){const xj=xa+W*(j+.5)/n,dw=W/n*.3,t=(x-xj)/dw;if(t*t<1)y+=Math.sqrt(1-t*t)*len*(.55+.9*(((j*7+3)%5)/4))}d+=`L${x.toFixed(1)} ${y.toFixed(1)}`}return d};
const kDollop=(x,y,col,r=11)=>`<path d="M${(x-r).toFixed(1)} ${(y+r*.5).toFixed(1)}Q${(x-r*1.1).toFixed(1)} ${(y-r*.3).toFixed(1)} ${(x-r*.4).toFixed(1)} ${(y-r*.5).toFixed(1)}Q${(x-r*.3).toFixed(1)} ${(y-r*1.3).toFixed(1)} ${(x+r*.1).toFixed(1)} ${(y-r*1.5).toFixed(1)}Q${(x+r*.3).toFixed(1)} ${(y-r*1.1).toFixed(1)} ${(x+r*.4).toFixed(1)} ${(y-r*.5).toFixed(1)}Q${(x+r*1.1).toFixed(1)} ${(y-r*.3).toFixed(1)} ${(x+r).toFixed(1)} ${(y+r*.5).toFixed(1)}Z" fill="${col}"/>`;
const kStand=()=>P('M-46 0L-30 -24H30L46 0Z','#f4e6f0')+E(0,-30,176,15,'#fff8ec')+E(0,-33,150,8,'#f7eef4',N);
/* Das ganze Aussehen eines Kuchens (Teller unten bei y=0, Mitte bei x=0) */
function cakeSvg(c,noTop){
 const y0=-34,dc=kDough(c),gc=c.g>=0?KU.glaze[c.g][0]:null,cc=c.cr>=0?KU.cream[c.cr][0]:null,f=c.f||'torte1';
 let s=kStand(),front='';
 if(KU.tiers[f]){
  let yb=y0;
  KU.tiers[f].forEach(([w,h])=>{const a=w/2,ry=w*.09,yt=yb-h;
   s+=P(`M${-a} ${yt}V${yb}A${a} ${ry} 0 0 0 ${a} ${yb}V${yt}Z`,dc);
   if(c.d===4){for(let k=0;k<6;k++){const y1=yt+h*k/6,y2=yt+h*(k+1)/6;s+=P(`M${-a} ${y1.toFixed(1)}A${a} ${ry} 0 0 0 ${a} ${y1.toFixed(1)}V${y2.toFixed(1)}A${a} ${ry} 0 0 1 ${-a} ${y2.toFixed(1)}Z`,KU.rain[k],N)}
    s+=P(`M${-a} ${yt}V${yb}A${a} ${ry} 0 0 0 ${a} ${yb}V${yt}`,'none')}
   s+=P(`M${a*.62} ${yt+ry}V${yb+ry*.6}`,'none',`style="stroke:${dk(dc,.12)};stroke-width:10;opacity:.25"`);
   s+=E(0,yt,a,ry,lt(dc,.12));
   if(gc)s+=P(`M${-a} ${yt}`+kDrip(-a,a,x=>yt+ry*Math.sqrt(Math.max(0,1-(x/a)**2))+Math.max(8,h*.13),Math.max(4,Math.round(w/42)),h*.22,c.dr)+`L${a} ${yt}A${a} ${ry} 0 0 0 ${-a} ${yt}Z`,gc)+E(-a*.32,yt-ry*.1,a*.26,ry*.32,'#fff',HL);
   if(cc){const n=Math.max(8,Math.round(w/24));for(let k=0;k<n;k++){const t=k/n*Math.PI*2,x=(a-9)*Math.cos(t),y=yt+(ry-3)*Math.sin(t),d=kDollop(x,y,cc,w>200?11:9);if(Math.sin(t)<0)s+=d;else front+=d}}
   yb=yt});
  s+=front;
 }else if(f==='gugel'){
  s+=P(`M-140 ${y0}C-150 ${y0-70} -112 ${y0-150} 0 ${y0-154}C112 ${y0-150} 150 ${y0-70} 140 ${y0}A140 16 0 0 1 -140 ${y0}Z`,dc);
  if(c.d===4)s+=[0,1,2,3,4].map(k=>P(`M${-128+k*6} ${y0-20-k*24}Q0 ${y0-k*24+4} ${128-k*6} ${y0-20-k*24}`,'none',`style="stroke:${KU.rain[k]};stroke-width:14;opacity:.85"`)).join('');
  s+=[-105,-70,-35,0,35,70,105].map(x=>P(`M${(x*.3).toFixed(1)} ${y0-148}Q${(x*1.08).toFixed(1)} ${y0-80} ${x} ${(y0+16*Math.sqrt(1-(x/140)**2)).toFixed(1)}`,'none',`style="stroke:${dk(dc,.2)};stroke-width:3"`)).join('');
  if(gc)s+=P(`M-126 ${y0-92}C-118 ${y0-138} -70 ${y0-153} 0 ${y0-154}C70 ${y0-153} 118 ${y0-138} 126 ${y0-92}`+kDrip(126,-126,x=>y0-92+10*Math.sqrt(Math.max(0,1-(x/126)**2)),6,34,c.dr)+'Z',gc)+E(-50,y0-132,30,9,'#fff',HL);
  if(cc)s+=[-96,-64,-32,0,32,64,96].map(x=>kDollop(x,y0-118-Math.round(30*(1-(x/120)**2)),cc,10)).join('');
  s+=E(0,y0-150,24,7,dk(dc,.5));
 }else if(f==='cup'){
  const pc=['#ff9fb8','#8fd0f5','#9fe6c0','#f7e08a','#c9a8f2'][(c.d||0)%5];
  s+=P(`M-96 ${y0}L-122 ${y0-112}H122L96 ${y0}Z`,pc)+[-84,-56,-28,0,28,56,84].map(x=>P(`M${(x*.8).toFixed(1)} ${y0-4}L${x} ${y0-108}`,'none',`style="stroke:${dk(pc,.15)};stroke-width:3"`)).join('');
  s+=P(`M-132 ${y0-106}C-136 ${y0-196} 136 ${y0-196} 132 ${y0-106}Z`,dc);
  if(c.d===4)s+=[0,1,2].map(k=>E(-60+k*60,y0-140,14,8,KU.rain[k*2],N)).join('');
  if(gc)s+=P(`M-128 ${y0-108}C-150 ${y0-150} -90 ${y0-172} 0 ${y0-172}C90 ${y0-172} 150 ${y0-150} 128 ${y0-108}`+kDrip(128,-128,x=>y0-106+8*Math.sqrt(Math.max(0,1-(x/128)**2)),5,30,c.dr)+'Z',gc)
   +E(0,y0-186,86,26,lt(gc,.06))+E(0,y0-208,56,20,lt(gc,.1))+P(`M-22 ${y0-218}Q0 ${y0-262} 22 ${y0-218}Z`,lt(gc,.14))+E(-30,y0-192,22,6,'#fff',HL);
  if(cc)s+=[-90,-45,0,45,90].map(x=>kDollop(x,y0-112,cc,11)).join('');
 }else{
  const cy=y0-120,r=112;
  s+=P(HEART(12,cy+8,r),dk(dc,.28))+P(HEART(0,cy,r),dc);
  if(c.d===4)s+=[0,1,2,3,4].map(k=>P(HEART(0,cy-k*4,r*(.86-k*.16)),KU.rain[k],N)).join('');
  if(gc)s+=P(HEART(0,cy-4,r*.82),gc)+E(-46,cy-58,20,11,'#fff',HL);
  if(cc)s+=Array.from({length:9},(_,k)=>{const x=-r*.8+k*r*.2;return kDollop(Math.round(x),Math.round(cy-r*(.36+.38*Math.sin(Math.PI*Math.abs(x)/(r*.92))))+8,cc,10)}).join('');
 }
 if(!noTop)s+=(c.t||[]).map((t,i)=>KT[t[0]]?KT[t[0]][2](t[1],t[2],i):'').join('');
 return s;
}
/* Der eigene Kuchen als Sache im Raum */
{
 const it=ITEM.kuchen_eigen={id:'kuchen_eigen',name:'Dein Kuchen',cat:'e',price:0,w:340,h:330,svg:'',noShop:1};
 it.svg=cakeSvg({f:'torte1',d:0,b:0,g:2,dr:1,cr:0,t:[[0,-60,-180],[0,0,-186],[0,60,-180],[17,0,-200]]});
 it.dyn=o=>o.cake?cakeSvg(o.cake):it.svg;
}
/* Kleine Bildchen für die Knöpfe */
const KI={
 mehl:'<path d="M-18 16L-20 -10Q-14 -18 -10 -14L10 -14Q14 -18 20 -10L18 16Z" fill="#f7f2e8"/><text x="0" y="8" text-anchor="middle" font-size="9" font-family="Fredoka" font-weight="700" fill="#c08a52" class="n">Mehl</text>',
 eier:E(-7,4,9,12,'#fff6e8')+E(8,2,9,12,'#f3e0c4'),
 zucker:R(-15,-12,30,26,'#8fd0f5',4)+R(-10,-4,20,10,'#fff',2)+R(-6,-20,12,9,'#fff',2),
 milch:P('M-9 16V-6L-5 -14V-20H5V-14L9 -6V16Z','#fff')+R(-9,-2,18,9,'#4fa3e0',1,N),
 butter:P('M-18 8L-12 -6H18L12 8Z','#f7e08a')+P('M-18 8H12V14H-18Z','#f2d15c'),
 schoko:R(-14,-14,28,28,'#6b3e26',4)+CL('M-14 -5H14M-14 4H14M-5 -14V14M4 -14V14','#8a5a3b',2),
 erdbeer:P('M0 15C-17 2 -14 -12 0 -10C14 -12 17 2 0 15Z','#e8473f')+P('M-9 -10L0 -17L9 -10Z','#5fae4f'),
 zitrone:E(0,0,15,11,'#f6dc74')+E(14,0,3,3,'#f6dc74'),
 bunt:[0,1,2,3,4,5].map(k=>R(-15+k*5,-12,5,24,KU.rain[k],2,N)).join('')+R(-15,-12,30,24,'none',4)
};
KI.vanille=CL('M-14 14Q-2 4 12 -12','#5a3218',5)+petals(5,9,-9,5,3,5,'#fff3b0')+C(9,-9,2.5,'#f2d15c',N);
const kIcon=k=>`<svg viewBox="-22 -22 44 44" aria-hidden="true"><g class="spr">${KI[k]}</g></svg>`;
const KTY={17:22,18:24,19:24,20:12,21:20,24:20,25:12,26:24};
const kTopIcon=k=>`<svg viewBox="-30 -34 60 60" aria-hidden="true"><g class="spr">${KT[k][2](0,KTY[k]||0,1)}</g></svg>`;
const kCakeIcon=c=>`<svg viewBox="-180 -320 360 330" aria-hidden="true"><g class="spr">${cakeSvg(c)}</g></svg>`;

/* ---------- Das Spiel ---------- */
const KING=[['mehl','Mehl'],['eier','Eier'],['zucker','Zucker'],['milch','Milch'],['butter','Butter']];
const KFL=[['vanille','Vanille'],['schoko','Schoko'],['erdbeer','Erdbeere'],['zitrone','Zitrone'],['bunt','Regenbogen']];
function gKuchen(l){
 const ri=n=>Math.floor(Math.random()*n),order=l===2?{f:KU.forms[ri(6)][0],d:ri(4),g:ri(8),t:[0,1,10,11,17][ri(5)],n:2+ri(3)}:null;
 const recipe=l?KING.map(a=>a[0]).sort(()=>Math.random()-.5):null;
 const st={step:'teig',got:[],d:-1,stir:0,f:null,mist:0,q:2,cake:{f:'torte1',d:0,b:0,g:-1,dr:1,cr:-1,t:[]},tab:'guss',tool:null,hist:[]};
 G.kb=st;
 const wish=()=>order?`<div class="kwish"><b>Bestellung:</b> ${KU.forms.find(a=>a[0]===order.f)[1]} · ${KU.dough[order.d][1]} · ${KU.glaze[order.g][1]}-Guss · ${order.n} × ${KT[order.t][0]}</div>`:'';
 const frame=(title,stage,tools,msg)=>{
  const sn={teig:0,ruehr:0,ruehrt:0,form:1,ofen:1,deko:2}[st.step]||0;
  $('mb').innerHTML=head('kuchen',l)+`<div class="kb"><div class="ksteps">${['Teig','Backen','Verzieren'].map((n,k)=>`<span class="${k<=sn?'on':''}">${k+1} ${n}</span>`).join('')}</div>${wish()}
   <p class="kmsg" id="kMsg">${msg}</p><svg class="kst" id="kSt" viewBox="-400 -330 800 400">${stage}</svg><div class="ktools" id="kTo">${tools}</div></div>`;
 };
 const say=t=>{const m=$('kMsg');if(m)m.innerHTML=t};
 /* 1) Teig */
 const bowl=()=>{const n=st.got.length+(st.d>=0?1:0),lvl=Math.min(1,n/6),dc=st.d>=0?KU.dough[st.d][0]:'#f7ecd6',smooth=st.stir>=1;
  let s=E(0,-10,250,26,'#e9dcc6',N)+R(-400,-6,800,80,'#d9b48a',0)+R(-400,-14,800,14,'#c99a6a',0);
  s+=E(0,-150,170,34,'#cfe3ef')+E(0,-150,156,26,'#9fc4d8');
  if(n){const y=-124-26*lvl;s+=`<g id="kDough">${E(0,y,148*(.72+.28*lvl),22,smooth?dc:mix(dc,'#f7ecd6',.4))}${smooth?'':st.got.map((g,k)=>E(-70+k*34,y-4+(k%2)*6,17,7,{mehl:'#fffdf5',eier:'#ffd65a',zucker:'#ffffff',milch:'#fdfdfd',butter:'#f7e08a'}[g],N)).join('')}</g>`}
  s+=P('M-170 -150C-170 -40 -110 0 0 0C110 0 170 -40 170 -150A170 34 0 0 1 -170 -150Z','#8fd0f5')+P('M-120 -100Q-100 -40 -40 -24','none','style="stroke:#fff;stroke-width:8;opacity:.5"');
  if(st.step==='ruehr')s+=`<g id="kWhisk" transform="translate(30 -150)">${CL('M0 0L60 -150','#9aa3ad',10)+R(54,-190,16,48,'#e05a47',7)+E(-6,14,20,34,'none','style="fill:none;stroke:#9aa3ad;stroke-width:5"')+E(-6,14,10,34,'none','style="fill:none;stroke:#9aa3ad;stroke-width:5"')}</g>`;
  return`<g class="spr">${s}</g><g id="kFly"></g>`};
 const teigTools=()=>`<div class="krow"><span class="klab">Zutaten</span>${KING.map(([k,n])=>`<button class="kbtn${st.got.includes(k)?' used':''}" data-ing="${k}">${kIcon(k)}<span>${n}</span></button>`).join('')}</div>
  <div class="krow"><span class="klab">Geschmack</span>${KFL.map(([k,n],i)=>`<button class="kbtn${st.d===i?' on':''}" data-fl="${i}">${kIcon(k)}<span>${n}</span></button>`).join('')}</div>`;
 const recTxt=()=>recipe?'Rezept: '+recipe.map((k,i)=>`<b class="${st.got.includes(k)?'kdone':''}">${i+1}. ${KING.find(a=>a[0]===k)[1]}</b>`).join(' '):'';
 const showTeig=()=>{frame('',bowl(),teigTools(),recipe?recTxt():'Tipp alle Zutaten an und such dir einen Geschmack aus.');wireTeig()};
 const flyIn=k=>{const g=$('kFly');if(!g)return;g.innerHTML=`<g class="kfly">${`<g transform="scale(2.6)">${KI[k]}</g>`}</g>`};
 const wireTeig=()=>{$('kTo').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.ing){const k=b.dataset.ing;if(st.got.includes(k))return;
   if(recipe&&recipe[st.got.length]!==k){st.mist++;snd('bad');say(`Hoppla! Laut Rezept kommt jetzt ${KING.find(a=>a[0]===recipe[st.got.length])[1]}. `+recTxt());b.classList.add('shake');setTimeout(()=>b.classList.remove('shake'),400);return}
   st.got.push(k);snd('pop');const s=$('kSt');s.innerHTML=bowl();flyIn(k);b.classList.add('used');say(recipe?recTxt():`${st.got.length} von 5 Zutaten drin.`)}
  else if(b.dataset.fl){const i=+b.dataset.fl;
   if(order&&order.d!==i){st.mist++;snd('bad');say(`Die Bestellung wünscht sich ${KU.dough[order.d][1]}!`);return}
   st.d=i;snd('pop');$('kSt').innerHTML=bowl();flyIn(KFL[i][0]);$('kTo').querySelectorAll('[data-fl]').forEach(x=>x.classList.toggle('on',+x.dataset.fl===i))}
  if(st.step==='teig'&&st.got.length===5&&st.d>=0){st.step='wait';G.timers.push(setTimeout(()=>{if(G&&G.kb===st)showRuehr()},600))}
 }};
 /* Rühren */
 const showRuehr=()=>{st.step='ruehr';st.stir=0;
  frame('',bowl(),`<div class="kbar"><i id="kBar"></i></div><button class="btn go" id="kStir">Rühren</button>`,'Rühr mit dem Finger in der Schüssel im Kreis! Oder tipp oft auf „Rühren“.');
  const sv=$('kSt'),at=e=>{const m=sv.getScreenCTM().inverse();return new DOMPoint(e.clientX,e.clientY).matrixTransform(m)};let last=null,ang=0;
  const add=v=>{if(st.step!=='ruehr')return;st.stir=Math.min(1,st.stir+v);$('kBar').style.width=Math.round(st.stir*100)+'%';const w=$('kWhisk');if(w){ang+=v*900;w.setAttribute('transform',`translate(${(30*Math.cos(ang/57)).toFixed(1)} ${(-150+14*Math.sin(ang/57)).toFixed(1)})`)}
   if(st.stir>=1){st.step='ruehrt';snd('ok');sv.innerHTML=bowl();say('Super glatt! Jetzt kommt der Teig in eine Form.');G.timers.push(setTimeout(()=>{if(G&&G.kb===st)showForm()},900))}};
  sv.onpointerdown=e=>{last=at(e);try{sv.setPointerCapture(e.pointerId)}catch(_){}};
  sv.onpointermove=e=>{if(!last)return;const p=at(e),d=Math.hypot(p.x-last.x,p.y-last.y);if(d<4)return;last=p;if(Math.abs(p.x)<220&&p.y>-260&&p.y<20)add(d/1600)};
  sv.onpointerup=sv.onpointercancel=()=>{last=null};
  $('kStir').onclick=()=>{add(.09);snd('pop')};
 };
 /* 2) Form */
 const showForm=()=>{st.step='form';
  const pv=f=>kCakeIcon({f,d:st.d,b:0,g:-1,cr:-1,t:[]});
  frame('',`<g class="spr" id="kPrev">${cakeSvg({f:st.cake.f,d:st.d,b:-.4,g:-1,cr:-1,t:[]})}</g>`,`<div class="krow kforms">${KU.forms.map(([f,n])=>`<button class="kbtn kbig${st.cake.f===f?' on':''}" data-f="${f}">${pv(f)}<span>${n}</span></button>`).join('')}</div><button class="btn go" id="kOven">In den Ofen!</button>`,order?'Welche Form ist bestellt? Such sie aus.':'Such dir eine Kuchenform aus.');
  $('kTo').onclick=e=>{const b=e.target.closest('[data-f]');if(b){st.cake.f=b.dataset.f;snd('pop');$('kPrev').innerHTML=cakeSvg({f:st.cake.f,d:st.d,b:-.4,g:-1,cr:-1,t:[]});$('kTo').querySelectorAll('[data-f]').forEach(x=>x.classList.toggle('on',x===b))}
   if(e.target.closest('#kOven')){if(order&&order.f!==st.cake.f){st.mist++;snd('bad');say(`Bestellt ist die Form „${KU.forms.find(a=>a[0]===order.f)[1]}“.`);return}showOven()}};
 };
 /* 3) Ofen */
 const showOven=()=>{st.step='ofen';st.cake.d=st.d;
  const T=[9000,7000,5200][l],hw=[.17,.11,.075][l],mid=.62;let t0=performance.now(),done=false,raf=0;
  const ov=`<g class="spr">${R(-330,-320,660,330,'#9aa3ad',26)+R(-300,-290,600,230,'#4a4a58',18)+R(-280,-272,560,194,'#3b2f2a',10,N)+`<g id="kGlow"></g>`+R(-300,-40,600,30,'#b9c1c9',8)+C(220,-24,10,'#f2d15c')+C(260,-24,10,'#e05a47')}</g>
   <g id="kInOv" transform="translate(0 -84) scale(.62)"></g><g class="spr">${R(-280,-272,560,194,'none',10)+P('M-260 -260L-160 -96','none','style="stroke:#fff;stroke-width:10;opacity:.18"')}</g>`;
  frame('',ov,`<div class="kbake"><div class="kzone" style="left:${((mid-hw*2.2)*100).toFixed(1)}%;width:${(hw*4.4*100).toFixed(1)}%"></div><div class="kzone gold" style="left:${((mid-hw)*100).toFixed(1)}%;width:${(hw*200).toFixed(1)}%"></div><i id="kNeedle"></i><span class="kl">hell</span><span class="kr">dunkel</span></div><button class="btn go kbigb" id="kOut">Raus holen!</button>`,'Hol den Kuchen raus, wenn der Zeiger im goldenen Feld ist!');
  snd('door');
  const draw=p=>{const b=Math.max(-1,Math.min(1,(p-mid)/.38)),rise=.55+.45*Math.min(1,p/.5);st.cake.b=b;
   const g=$('kInOv');if(!g)return;g.innerHTML=`<g class="spr" transform="scale(1 ${rise.toFixed(3)})">${cakeSvg({f:st.cake.f,d:st.d,b,g:-1,cr:-1,t:[]})}</g>`;
   $('kNeedle').style.left=(p*100).toFixed(1)+'%';$('kGlow').innerHTML=`<rect x="-280" y="-272" width="560" height="194" fill="#ff9a3c" opacity="${(.15+.25*Math.sin(p*20)**2).toFixed(2)}" class="n"/>`};
  const out=()=>{if(done)return;done=true;cancelAnimationFrame(raf);const p=Math.min(1,(performance.now()-t0)/T),d=Math.abs(p-mid);
   st.q=d<=hw?2:d<=hw*2.2?1:0;snd(st.q?'ok':'bad');draw(p);
   say(st.q===2?'Perfekt goldbraun!':st.q===1?(p<mid?'Noch etwas hell, aber lecker!':'Etwas dunkel, aber lecker!'):(p<mid?'Oh, noch ganz hell. Na gut, verzieren wir ihn trotzdem!':'Ups, ganz schön dunkel! Wir verzieren ihn trotzdem.'));
   G.timers.push(setTimeout(()=>{if(G&&G.kb===st)showDeko()},1300))};
  const tick=()=>{if(!G||G.kb!==st||done)return;const p=(performance.now()-t0)/T;if(p>=1){out();return}draw(p);raf=requestAnimationFrame(tick)};
  tick();$('kOut').onclick=out;
 };
 /* 4) Verzieren */
 const showDeko=()=>{st.step='deko';
  frame('',`<g class="spr" id="kCake" transform="translate(0 40)"></g><g id="kTrash" transform="translate(330 -20)">${C(0,0,30,'#fff8ec','style="stroke:#3b2622;stroke-width:4"')+P('M-12 -8H12L10 16H-10ZM-15 -8H15M-5 -13H5','none','style="fill:none;stroke:#3b2622;stroke-width:3.5;stroke-linejoin:round"')}</g>`,'',
   'Tipp auf die Farben und dann auf den Kuchen. Deko kannst du verschieben oder in den Eimer ziehen.');
  renderDeko();tools();wireDeko();
 };
 const renderDeko=()=>{const g=$('kCake');if(g)g.innerHTML=cakeSvg(st.cake,true)+st.cake.t.map((t,i)=>`<g class="ktop" data-t="${i}">${KT[t[0]][2](t[1],t[2],i)}</g>`).join('')};
 const tabs=[['guss','Guss'],['creme','Sahne'],...KTG];
 const tools=()=>{const T=st.tab;let h=`<div class="ktabs">${tabs.map(([k,n])=>`<button class="ktab${T===k?' on':''}" data-tab="${k}">${n}</button>`).join('')}</div><div class="krow kopts">`;
  if(T==='guss')h+=`<button class="kbtn${st.cake.g<0?' on':''}" data-g="-1"><span class="ksw none"></span><span>Kein Guss</span></button>`+KU.glaze.map(([c,n],i)=>`<button class="kbtn${st.cake.g===i?' on':''}" data-g="${i}"><span class="ksw" style="background:${c}"></span><span>${n}</span></button>`).join('')+`<button class="kbtn${st.cake.dr?' on':''}" data-dr="1"><span class="ksw drip"></span><span>Tropfen</span></button>`;
  else if(T==='creme')h+=`<button class="kbtn${st.cake.cr<0?' on':''}" data-cr="-1"><span class="ksw none"></span><span>Keine</span></button>`+KU.cream.map(([c,n],i)=>`<button class="kbtn${st.cake.cr===i?' on':''}" data-cr="${i}"><span class="ksw cream" style="background:${c}"></span><span>${n}</span></button>`).join('');
  else h+=KT.map((t,k)=>t[1]===T?`<button class="kbtn${st.tool===k?' on':''}" data-top="${k}">${kTopIcon(k)}<span>${t[0]}</span></button>`:'').join('');
  h+=`</div><div class="krow"><button class="btn alt" id="kUndo">Zurück</button><button class="btn alt" id="kClr">Alles runter</button><button class="btn go" id="kDone">Fertig!</button></div>`;
  $('kTo').innerHTML=h};
 const wireDeko=()=>{
  $('kTo').onclick=e=>{const b=e.target.closest('button');if(!b)return;const C0=st.cake;
   if(b.dataset.tab){st.tab=b.dataset.tab;st.tool=null;tools();snd('pop');return}
   if(b.dataset.g!=null){st.hist.push(['g',C0.g]);C0.g=+b.dataset.g;FX.sound('on')}
   else if(b.dataset.dr){C0.dr=C0.dr?0:1;snd('pop')}
   else if(b.dataset.cr!=null){st.hist.push(['cr',C0.cr]);C0.cr=+b.dataset.cr;snd('pop')}
   else if(b.dataset.top){st.tool=+b.dataset.top;snd('pop');say(`<b>${KT[st.tool][0]}</b>: Tipp jetzt auf den Kuchen!`)}
   else if(b.id==='kUndo'){const h=st.hist.pop();if(!h)return;if(h[0]==='t')C0.t.pop();else C0[h[0]]=h[1];snd('pop')}
   else if(b.id==='kClr'){C0.t=[];C0.g=-1;C0.cr=-1;st.hist=[];snd('swap')}
   else if(b.id==='kDone'){endCake();return}
   renderDeko();tools()};
  const sv=$('kSt'),at=e=>{const m=$('kCake').getScreenCTM().inverse();return new DOMPoint(e.clientX,e.clientY).matrixTransform(m)};let drg=null;
  sv.onpointerdown=e=>{const g=e.target.closest('.ktop'),p=at(e);try{sv.setPointerCapture(e.pointerId)}catch(_){}
   if(g){const i=+g.dataset.t,t=st.cake.t[i];drg={i,dx:t[1]-p.x,dy:t[2]-p.y,moved:false};return}
   drg={place:true,p}};
  sv.onpointermove=e=>{if(!drg||drg.place)return;const p=at(e),t=st.cake.t[drg.i];t[1]=Math.round(Math.max(-300,Math.min(360,p.x+drg.dx)));t[2]=Math.round(Math.max(-340,Math.min(40,p.y+drg.dy)));drg.moved=true;
   const g=sv.querySelector(`.ktop[data-t="${drg.i}"]`);if(g)g.outerHTML=`<g class="ktop drag" data-t="${drg.i}">${KT[t[0]][2](t[1],t[2],drg.i)}</g>`;
   $('kTrash').classList.toggle('hot',Math.hypot(t[1]-330,t[2]+60)<60)};
  sv.onpointerup=e=>{const d=drg;drg=null;if(!d)return;$('kTrash').classList.remove('hot');
   if(d.place){if(st.tool==null){say('Such dir unten zuerst etwas aus, zum Beispiel Obst oder Kerzen.');return}
    const p=d.p;if(Math.abs(p.x)>200||p.y<-330||p.y>-10){snd('bad');return}
    if(st.cake.t.length>=60){say('Der Kuchen ist schon ganz voll!');return}
    st.cake.t.push([st.tool,Math.round(p.x),Math.round(p.y)]);st.hist.push(['t']);snd('pop');renderDeko();return}
   const t=st.cake.t[d.i];if(t&&Math.hypot(t[1]-330,t[2]+60)<60){st.cake.t.splice(d.i,1);FX.sound('toast')}
   renderDeko()};
 };
 /* Ende */
 const endCake=()=>{
  const C0=st.cake,cnt=order?C0.t.filter(t=>t[0]===order.t).length:0;
  let won=true,txt='';
  if(l===0)txt='Was für ein schöner Kuchen!';
  if(l===1){won=st.q>=1&&st.mist<=2;txt=won?'Rezept genau befolgt und schön gebacken!':st.q<1?'Der Kuchen war nicht richtig gebacken. Versuch es nochmal!':'Zu viele Rezept-Fehler. Versuch es nochmal!'}
  if(l===2){const okG=C0.g===order.g,okT=cnt>=order.n;won=st.q>=1&&st.mist<=1&&okG&&okT;
   txt=won?'Genau wie bestellt! Die Kundschaft ist begeistert.':!okG?`Bestellt war ${KU.glaze[order.g][1]}-Guss.`:!okT?`Es sollten ${order.n} × ${KT[order.t][0]} drauf sein.`:st.q<1?'Der Kuchen war nicht richtig gebacken.':'Zu viele Fehler beim Rezept.'}
  const cake=JSON.parse(JSON.stringify(C0));
  S.pocket.push({o:{k:'i',r:'kuchen_eigen',x:0,y:0,f:1,s:.3,cake},car:[]});
  S.stats.cakes=(S.stats.cakes||0)+1;save();
  finish(won,txt+' Dein Kuchen ist jetzt in deiner Tasche. Pack ihn aus, wo du willst!',`<div class="kres">${kCakeIcon(cake)}</div>`);
 };
 showTeig();
}
