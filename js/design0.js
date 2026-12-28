/* Werkzeug für neue Designs: DZ('familie', 'Name', breite, höhe, bild, extra)
   bild = fertiges Bild oder Funktion (s = 1/-1, Ansicht von links/rechts), die ein Bild oder {b,f} liefert.
   extra: sf Fläche oben drauf, inR hinein, seat Sitzplätze, fx Antippen, p Preis, sowie alles andere fürs ITEM.
   Die Nummern (familie_d1, _d2 …) stehen in Spielständen: neue Designs immer nur hinten anhängen. */
const DZN={};
function DZ(fam,name,w,h,bild,ex={}){
 const F=FAM[fam],b=ITEM[F.ids[0]],n=DZN[fam]=(DZN[fam]||0)+1,id=fam+'_d'+n;
 const it=Object.assign({},b);['svg','svgL','svgB','svgF','svgBL','svgFL','svgBo','svgFo','svgo','svgBLo','svgFLo','svgLo','sf','inR','shelves','cab','noSh','grip','sofort'].forEach(k=>delete it[k]);
 Object.assign(it,{id,name,w,h,fam,price:ex.p??(b.price?b.price+(n%4)*5:n%3?0:5+n)});
 if(typeof bild==='function'){const a=bild(1),l=bild(-1),v=q=>typeof q==='string'?q:q.b+q.f;it.svg=v(a);it.svgL=v(l);if(typeof a!=='string'){it.svgB=a.b;it.svgF=a.f;it.svgBL=l.b;it.svgFL=l.f}}
 else if(typeof bild==='object'){it.svgB=bild.b;it.svgF=bild.f;it.svg=bild.b+bild.f}
 else it.svg=bild;
 const{seat,fx,p,...rest}=ex;Object.assign(it,rest);if(seat)SEAT[id]=seat;if(fx)FX.B[id]=fx;
 ITEM[id]=it;IT.push([id,name,b.cat,it.price,w,h,it.svg,b.flat?'f':b.hang?'h':undefined]);F.ids.push(id);return it;
}
/* Neue Familie: erstes Ding anlegen, dann kommen die anderen mit DZ dazu */
function DFAM(key,name,cat,list,ex={}){
 list.forEach(([n,w,h,svg,e],i)=>{if(!i){mk2(key,n,cat,0,w,h,svg);famDef(key,name,[key]);Object.assign(ITEM[key],ex,e||{});if(e&&e.seat)SEAT[key]=e.seat;if(e&&e.price)IT.find(a=>a[0]===key)[3]=e.price}else DZ(key,n,w,h,svg,Object.assign({},ex,e||{}))})}
/* ---------- kleine Zeichenhelfer ---------- */
const tx=(x,y,s,t,c='#3b2622',a='')=>`<text class="n" x="${x}" y="${y}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="${s}" fill="${c}" ${a}>${t}</text>`;
const g_=(x,y,k,s,r=0)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''} scale(${k})">${s}</g>`;
const glz=(x,y,w,h,r=4)=>R(x,y,w,h,'#fff',r,`${N} opacity=".4"`);
/* freundliches Gesicht */
const gsi=(x,y,k=1,c='#3b2622')=>C(x-9*k,y,3*k,c,N)+C(x+9*k,y,3*k,c,N)+CL(`M${x-5*k} ${y+5*k}q${5*k} ${5*k} ${10*k} 0`,c,2.4*k)+E(x-15*k,y+5*k,4*k,2.6*k,'#ff8f8f',`${N} opacity=".6"`)+E(x+15*k,y+5*k,4*k,2.6*k,'#ff8f8f',`${N} opacity=".6"`);
/* Polygon mit n Ecken */
const eck=(n,x,y,r,a0=-90)=>'M'+Array.from({length:n},(_,k)=>{const a=(a0+k*360/n)*Math.PI/180;return f1(x+Math.cos(a)*r)+' '+f1(y+Math.sin(a)*r)}).join('L')+'Z';
/* ein vorhandenes Ding klein ins Bild setzen: h = gewünschte Höhe, Fußpunkt x,y */
const dn_=(id,x,y,h,r=0)=>{const t=ITEM[id];return`<g transform="translate(${x} ${y})${r?` rotate(${r} 0 ${-h/2})`:''} scale(${(h/t.h).toFixed(3)})">${t.svg}</g>`};
/* Anrichten: dieselbe Sache richtig anders präsentiert */
const ANR={
 teller:(f,n,h=44)=>[n+' auf dem Teller',130,86,E(0,-12,56,14,'#fff')+E(0,-14,38,8,'#e6f0f5',N)+dn_(f,-17,-14,h,-8)+dn_(f,18,-12,h,8)],
 schale:(f,n,h=42)=>[n+' in der Schale',126,96,dn_(f,-24,-34,h,-14)+dn_(f,24,-34,h,14)+dn_(f,0,-44,h)+P('M-52 -46H52Q46 0 0 0Q-46 0 -52 -46Z','#8fd0f5')+CL('M-46 -30Q0 -16 46 -30','#fff',4)],
 etagere:(f,n,h=34)=>[n+' auf der Etagere',140,170,R(-4,-160,8,150,'#e8b93a',3)+C(0,-162,7,'#e8b93a')+[-36,-12,12,36].map(x=>dn_(f,x,-14,h)).join('')+E(0,-10,62,10,'#fff')+[-22,0,22].map(x=>dn_(f,x,-66,h)).join('')+E(0,-62,44,8,'#fff')+dn_(f,0,-116,h)+E(0,-112,26,6,'#fff')],
 gesicht:(f,n,h=84,fy=.42)=>[n+' mit Gesicht',120,130,CL('M-14 -22V-4M14 -22V-4M-34 -52L-52 -66M34 -52L52 -40','#3b2622',5)+E(-18,-4,9,5,'#e05a47')+E(18,-4,9,5,'#e05a47')+dn_(f,0,-18,h)+C(-11,-18-h*fy,8,'#fff')+C(11,-18-h*fy,8,'#fff')+C(-9,-18-h*fy,4,'#3b2622',N)+C(13,-18-h*fy,4,'#3b2622',N)+CL(`M-7 ${-18-h*fy+13}q7 8 14 0`,'#3b2622',3.5)],
 haufen:(f,n,h=44)=>[n+'-Pyramide',150,130,[-44,0,44].map(x=>dn_(f,x,0,h)).join('')+[-22,22].map(x=>dn_(f,x,-h*.78,h)).join('')+dn_(f,0,-h*1.56,h)],
 dose:(f,n,h=34)=>[n+' in der Brotdose',130,70,R(-56,-60,112,20,'#8cc96b',7)+dn_(f,-26,-22,h)+dn_(f,8,-22,h)+dn_(f,36,-22,h)+R(-56,-34,112,34,'#b8e6a0',9)+P(STAR(0,-16,9),'#fff',N)],
 glocke:(f,n,h=52)=>[n+' unter der Glasglocke',120,110,E(0,-8,50,9,'#d9a86c')+dn_(f,0,-14,h)+P('M-42 -12V-50A42 42 0 0 1 42 -50V-12Z','#dff3f8','opacity=".45"')+P('M-42 -12V-50A42 42 0 0 1 42 -50V-12','none')+C(0,-98,6,'#e8b93a')+CL('M-28 -30V-54','#fff',4)],
 tuete:(f,n,h=44)=>[n+' in der Papiertüte',96,130,dn_(f,-14,-66,h,-12)+dn_(f,16,-68,h,12)+P('M-36 -84L-24 -78L-12 -86L0 -78L12 -86L24 -78L36 -84L32 0H-32Z','#d9b48a')+P('M20 -80L36 -84L32 0H18Z','#000',SH)+P(HEART(-4,-38,10),'#e05a47',N)],
 kiste:(f,n,h=40)=>[n+'-Kiste',160,96,[-46,-16,16,46].map((x,k)=>dn_(f,x,-34-(k%2)*6,h,(k-1.5)*6)).join('')+[-40,-20].map(y=>R(-70,y,140,17,'#d9a86c',2)).join('')+R(-70,-44,9,44,'#b5814a',1)+R(61,-44,9,44,'#b5814a',1)],
 netz:(f,n,h=38)=>[n+'-Netz',100,120,dn_(f,-20,-6,h)+dn_(f,20,-6,h)+dn_(f,0,-30,h)+dn_(f,-10,-54,h*.9)+CL('M-40 -10Q-50 -60 -8 -94H8Q50 -60 40 -10Q0 6 -40 -10M-34 -4L20 -80M34 -4L-20 -80M-44 -40L4 -92M44 -40L-4 -92M-10 0L42 -50M10 0L-42 -50','#e05a47',2)+R(-12,-108,24,18,'#e05a47',3)],
 folie:(f,n,h=36)=>[n+' in der Schale mit Folie',140,64,P('M-60 -28H60L52 0H-52Z','#e6e9ec')+[-36,0,36].map(x=>dn_(f,x,-14,h)).join('')+P('M-62 -28Q0 -76 62 -28Z','#dff3f8',`${N} opacity=".4"`)+CL('M-62 -28Q0 -76 62 -28','#9fc4d4',3)+CL('M-34 -36Q-14 -48 4 -48','#fff',4)+R(20,-24,26,14,'#ffd23f',2)],
 korb:(f,n,h=40)=>[n+' im Henkelkorb',130,120,CL('M-46 -44Q-40 -112 0 -112Q40 -112 46 -44','#3b2622',12)+CL('M-46 -44Q-40 -112 0 -112Q40 -112 46 -44','#d9a86c',7)+dn_(f,-26,-36,h,-10)+dn_(f,26,-36,h,10)+dn_(f,0,-42,h)+P('M-54 -46H54L44 0H-44Z','#c98a5a')+CL('M-50 -30H50M-46 -15H46M-30 -46L-26 0M0 -46V0M30 -46L26 0','#a5683f',3)],
 glas:(f,n,h=34)=>[n+' im Einmachglas',86,110,R(-34,-80,68,80,'#e3f3fa',12)+dn_(f,-13,-8,h)+dn_(f,14,-10,h)+dn_(f,0,-38,h)+R(-34,-80,68,80,'#fff',12,`${N} opacity=".25"`)+R(-34,-80,68,80,'none',12)+R(-30,-94,60,16,'#e05a47',5)+R(-20,-32,40,20,'#fffdf7',3)+P(HEART(0,-22,6),'#e05a47',N)],
 eimer:(f,n,h=42)=>[n+' im Eimer',110,120,CL('M-40 -62Q0 -124 40 -62','#9aa3ad',4)+dn_(f,-18,-52,h,-12)+dn_(f,20,-52,h,12)+dn_(f,0,-60,h)+P('M-42 -64H42L32 0H-32Z','#4fa3e0')+CL('M-40 -48H40','#8fd0f5',5)],
 karton:(f,n,h=40)=>[n+' im Geschenkkarton',116,96,R(-46,-60,92,60,'#ffc9d6',5)+R(-36,-50,72,40,'#fff8ec',4)+dn_(f,-16,-12,h*.85)+dn_(f,16,-12,h*.85)+R(-50,-74,100,16,'#ff8fa3',5)+P('M0 -76l-20 -12v18ZM0 -76l20 -12v18Z','#ffd23f')+C(0,-76,5,'#f2b33d')],
 spiess:(f,n,h=34)=>[n+' am Spieß',60,170,CL('M0 0V-160','#3b2622',8)+CL('M0 0V-160','#d9a86c',4)+[-24,-58,-92,-126].map(y=>dn_(f,0,y,h)).join('')],
 plusch:(f,n,h=100)=>[n+'-Kuscheltier',130,120,dn_(f,0,-4,h)+gsi(0,-h*.42,1.6)+CL(`M-22 -6q22 10 44 0`,'#fff',3)+P('M34 -16l12 6l-8 8Z','#fff')],
 magnet:(f,n,h=56)=>[n+' am Stiel mit Schokolade',70,130,R(-4,-50,8,50,'#e8c194',3)+dn_(f,0,-46,h)+P('M-28 -78Q-28 -106 0 -106Q28 -106 28 -78Q20 -68 12 -78Q4 -64 -6 -78Q-16 -66 -28 -78Z','#6b3e26')+[[-12,-92,'#ffd23f'],[4,-96,'#ff8fa3'],[14,-86,'#8fd0f5']].map(([x,y,c])=>R(x,y,8,3,c,1.5,N)).join('')]
};
const anr=(fam,f,n,arten)=>arten.split(' ').forEach(a=>{const[k,h]=a.split(':');DZ(fam,...ANR[k](f,/gesicht|plusch|magnet/.test(k)?ITEM[f].name:n,...(h?[+h]:[])))});
