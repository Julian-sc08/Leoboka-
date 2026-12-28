/* Katzen und Hunde laufen von alleine herum. Beim Laufen sieht man sie von der Seite, in der Pause sitzen oder schlafen sie wie immer. */
const Tiere=(()=>{
 const F={katze:['k','#ff9f1c'],katze_schwarz:['k','#3f444b'],katze_grau:['k','#9ba3ae'],katze_weiss:['k','#f7f4ec'],katze_d1:['k','#f2a65a','#d9853b'],katze_d2:['k','#c9c4bd','#a39d95'],katze_d3:['k','#3f444b'],katze_d4:['k','#5b4a6b'],katze_d6:['k','#ffffff',0,1],katze_d7:['k','#f2a65a','#d9753b'],katze_d8:['k','#8a5a3b','#6f452b'],katze_d9:['k','#a9b4c2','#8b97a6'],
  hund:['h','#c98a58','#8f5a33'],hund_schwarz:['h','#4a4f57','#2f3339'],hund_weiss:['h','#ffffff','#e5dfd2'],welpe:['h','#e6bf8d','#a5683f'],welpe_braun:['h','#b5764a','#7a4a2c'],hund_d1:['h','#a5611f','#7d4614',0,.62],hund_d2:['h','#ffffff','#ffffff',1],hund_d3:['h','#ffffff','#3b3f46',0,1.1,1],hund_d4:['h','#e6bf8d','#4a4a58',0,.85],hund_d5:['h','#8391a3','#5f6d80',0,1,0,1],hund_d6:['h','#c98a58','#8f5a33'],hund_d7:['h','#f4e0c2','#a5611f'],hund_d8:['h','#d3dae2','#ffffff',1],hund_d9:['h','#f2a65a','#d9853b',0,.7,0,1]};
 const KIPP={katze_d5:1,hund_d10:1}; /* im Karton und im Schuh: hüpfen samt Karton */
 /* wie das Tier gerade aussieht: bei gemalten Tieren zählt die ausgesuchte Form */
 const aus=o=>o.v&&ITEM[o.v]?o.v:o.r;
 const art=o=>{if(o.k!=='i')return null;const r=aus(o),it=ITEM[r];if(!ITEM[o.r]||o.v&&!ist({k:'i',r:o.r}))return null;if(F[r])return F[r];if(KIPP[r]||Beweg.typ(o.r))return 1;
  if((it.prop||it.kat)&&it.name==='Katze'){if(it._tf===undefined){const s=it.svg;it._tf=/#9aa3ad|#9ba3ae|#8f98a3/i.test(s)?'#9ba3ae':/#f2a65a/i.test(s)?'#f2a65a':'#3f444b'}return it._tk??=['k',it._tf]}return null};
 const ist=o=>!!o&&!!art(o);
 /* Katzen und Hunde: nur die haben Hunger und schlafen auf Möbeln */
 const haus=o=>ist(o)&&!Beweg.typ(o.r);
 /* ausgesuchte Farbe und Muster gelten auch beim Laufen und Schlafen */
 const malt=(s,o,w)=>{if(!o.fa&&!o.d)return s;const r=aus(o),m=MU.mainOf(r,ITEM[r].svg);return MU.paint(s,m&&s.toLowerCase().includes('"'+m+'"')?r:'tier:'+w+':'+r,o,170,140)};
 const bein=(x,c,h,n)=>`<g class="lbein" style="animation-delay:${n?'-.26s':'0s'}">${R(x-8,-h,16,h,c,7)}</g>`;
 function bild(o){
  const a=art(o);if(a===1)return Beweg.typ(o.r)?Beweg.lauf(o):itemSvg(o);
  const[t,c,c2=dk(c,.2),fl,lh=1,pkt,weiss]=a,d=dk(c,.16),b=t==='k'?40:46*lh,ky=-b-24;let s='';
  /* hintere Beine, Schwanz, Körper, vordere Beine, Kopf (schaut nach rechts) */
  s+=bein(-36,d,b+8,1)+bein(42,d,b+8,0);
  if(t==='k')s+=`<g class="lschw">${CL(`M-54 ${ky-6}Q-86 ${ky-10} -84 ${ky-52}`,'#3b2622',19)+CL(`M-54 ${ky-6}Q-86 ${ky-10} -84 ${ky-52}`,c,11)}</g>`;
  else s+=`<g class="lschw">${CL(`M-58 ${ky-8}L-88 ${ky-44}`,'#3b2622',19)+CL(`M-58 ${ky-8}L-88 ${ky-44}`,c,11)}</g>`;
  s+=t==='k'?R(-62,ky-24,124,50,c,25):R(-66,ky-28,134,56,c,27);
  if(fl)s+=[-44,-14,16,44].map(x=>C(x,ky+(x%4?4:-6),21,c)).join('')+R(-46,ky-12,94,24,c,0,N);
  if(pkt)s+=[[-38,-8,8],[-10,8,6],[14,-10,7],[36,8,6]].map(([x,y,r])=>C(x,ky+y,r,c2,N)).join('');
  if(weiss)s+=P(`M30 ${ky+26}Q70 ${ky+24} 66 ${ky-6}Q44 ${ky-2} 30 ${ky+26}Z`,'#fff',N);
  if(t==='k'&&!fl)s+=[-28,-6,16].map(x=>CL(`M${x} ${ky-22}q5 12 0 22`,c2,5)).join('');
  s+=bein(-46,c,b+10,0)+bein(50,c,b+10,1);
  const kx=74,hy=ky-40;
  if(t==='k')s+=P(`M${kx-28} ${hy-12}L${kx-24} ${hy-50}L${kx-2} ${hy-26}Z`,c)+P(`M${kx+4} ${hy-26}L${kx+24} ${hy-50}L${kx+30} ${hy-12}Z`,c)+C(kx,hy,31,c)+C(kx+2,hy-4,4.5,'#3b2622',N)+C(kx+20,hy-4,4.5,'#3b2622',N)+P(`M${kx+9} ${hy+6}h9l-4.500 6Z`,'#ff7f94',N)+CL(`M${kx+6} ${hy+14}q7 6 14 0`,'#3b2622',2.5)+CL(`M${kx-6} ${hy+8}l-20 -3M${kx-6} ${hy+13}l-19 4`,'#3b2622',2);
  else s+=(fl?C(kx-4,hy-26,20,c):'')+C(kx,hy,33,c)+E(kx+30,hy+8,19,14,weiss?'#fff':lt(c,.45))+E(kx+44,hy+1,8,6,'#3b2622',N)+C(kx+10,hy-8,4.5,'#3b2622',N)+CL(`M${kx+24} ${hy+16}q8 5 15 0`,'#3b2622',2.5)+(weiss?P(`M${kx-22} ${hy-18}L${kx-18} ${hy-58}L${kx+6} ${hy-30}Z`,c):E(kx-14,hy+2,12,26,c2,`transform="rotate(12 ${kx-14} ${hy})"`))+R(kx-32,hy+27,40,9,'#e63946',4,'transform="rotate(-14 '+(kx-12)+' '+(hy+30)+')"');
  const it=ITEM[o.r],z=it.prop||it.kat?.5:o.r.startsWith('welpe')?.8:t==='k'?.86:.98;
  return`<g transform="scale(${z})"><g class="lkoerp">${malt(s,o,'lauf')}</g></g>`}

 /* ---------- Bewegung ---------- */
 const Z=new WeakMap(),liegt=o=>!!o.sit&&ist(o)&&art(o)!==1,geht=o=>{const z=Z.get(o);return!!z&&z.a==='geh'},unten=o=>{const z=Z.get(o);return!!z&&z.unten};
 const frei=o=>unten(o)&&!o.hb&&!o.sit;
 const box=o=>{const it=ITEM[o.r];return it.prop||it.kat?.6:1};
 const ziel=o=>{const n=curRooms().length,r=clamp(Math.floor(o.x/1600),0,n-1);return{x:r*1600+190+Math.random()*1220,y:800+Math.random()*165}};
 let last=0,tick=0,an=true;
 const neuMal=()=>renderObjs();
 /* ---------- Schlafplätze: Kissen, Körbchen, Stühle, Sofas, Betten ---------- */
 const PL={bett:[[62,-128,99]],krankenbett:[[58,-136,99]],hochbett:[[66,-104,99]],hundekorb:[[0,-26,90]],liegestuhl:[[-40,-62,99]],toilette:[]};
 function plaetze(q){if(q.k!=='i'||q.hb||q.p)return[];const it=ITEM[q.r];let l=PL[it.fam];
  if(!l){if(SEAT[q.r]&&!SEAT[q.r][0][2]&&!/toilette|pony|schaukel|rollstuhl/.test(it.fam||''))l=SEAT[q.r].map(([x,y],n)=>[x,y+6,90+n]);
   else if(it.name==='Kissen'&&!it.hang)l=[[0,-it.h*.45,90]];else if(it.fam==='katzenbaum'&&it.sf)l=[[(it.sf[0]+it.sf[1])/2,it.sf[2]-4,90]];else return[]}
  return l.map(([x,y,n])=>({x:q.x+q.f*q.s*x,y:q.y+y*q.s,n,q}))}
 const besetzt=(p,o)=>scene().some(c=>c!==o&&c.sit&&c.sit===p.q.id&&((c.seat||0)===p.n||c.k==='c'&&p.n>=90&&p.n<99&&(c.seat||0)===p.n-90));
 function platz(o,q){if(Beweg.kasten(o)){Beweg.platz(o,q);return}const p=plaetze(q).find(p=>p.n===o.seat);if(!p){delete o.sit;delete o.seat;return}o.x=p.x;o.y=p.y}
 function hin(o,p,lang){o.sit=oid(p.q);o.seat=p.n;o.x=p.x;o.y=p.y;const z=Z.get(o)||{};z.a='lieg';z.unten=false;const t=performance.now();z.bis=t+(lang?18000+Math.random()*12000:7000+Math.random()*8000);z.wach=z.bis+45000+Math.random()*45000;Z.set(o,z)}
 /* Tier auf ein Möbel gezogen */
 function leg(d){const o=scene()[d.i];if(!ist(o))return false;const kf=Beweg.typ(o.r)&&Beweg.wo(o,scene().filter((q,j)=>!d.car.some(c=>c.j===j)),1);if(kf){Beweg.setze(o,kf);const g={x:0,y:0,s:o.s,kx:o.kx,ky:o.ky};Beweg.platz(g,kf.q);shift(d,g.x,g.y);snd('pop');return true}
  if(!haus(o))return false;let b=null,bd=120;scene().forEach((q,j)=>{if(j===d.i||d.car.some(c=>c.j===j))return;plaetze(q).forEach(p=>{const e=Math.hypot(p.x-o.x,(p.y-o.y)*.9);if(e<bd&&!besetzt(p,o)){bd=e;b=p}})});if(!b)return false;
  const x=b.x,y=b.y;shift(d,x,y);hin(o,b,1);snd('pop');S.stats.nickerchen=(S.stats.nickerchen||0)+1;return true}
 /* eine Figur setzt sich dahin: das Tier macht Platz */
 function runter(q,n){scene().forEach(o=>{if(o.k!=='c'&&o.sit===q.id&&o.seat===90+n){delete o.sit;delete o.seat;Z.set(o,{a:'ruh',bis:performance.now()+200,unten:false})}})}
 /* zusammengerollt schlafen */
 function schlaf(o){const a=art(o),[t,c,c2=dk(c,.2),fl,,pkt,weiss]=a;let s;
  if(t==='k')s=E(8,-28,60,28,c)+(fl?'':[-6,14,34].map(x=>CL(`M${x} -54q7 10 2 20`,c2,5)).join(''))+CL('M58 -22Q66 4 8 -6L-14 -7','#3b2622',21)+CL('M58 -22Q66 4 8 -6L-14 -7',c,13)+P('M-66 -40L-64 -72L-42 -56ZM-28 -56L-10 -70L-10 -38Z',c)+E(-38,-34,31,25,c)+CL('M-54 -34q6 6 12 0M-34 -34q6 6 12 0','#3b2622',3)+P('M-42 -26h8l-4 5Z','#ff7f94',N)+CL('M-58 -24l-18 -2M-58 -19l-17 4','#3b2622',2);
  else s=E(14,-30,62,30,c)+(fl?[-20,6,32,56].map(x=>C(x,-46,17,c)).join('')+E(16,-30,50,20,c,N):'')+(pkt?[[0,-42,8],[26,-34,7],[46,-44,6]].map(([x,y,r])=>C(x,y,r,c2,N)).join(''):'')+CL('M70 -26Q92 -20 84 -44','#3b2622',17)+CL('M70 -26Q92 -20 84 -44',c,9)+R(-66,-14,52,14,c,7)+E(-40,-34,32,27,c)+E(-62,-26,17,13,weiss?'#fff':lt(c,.45))+E(-75,-32,7,5,'#3b2622',N)+CL('M-50 -40q6 6 12 0','#3b2622',3)+(weiss?P('M-38 -58L-30 -82L-14 -52Z',c):E(-18,-32,11,24,c2,'transform="rotate(-14 -18 -32)"'));
  const it=ITEM[o.r],z=it.prop||it.kat?.5:o.r.startsWith('welpe')?.8:t==='k'?.86:.98;
  return`<g transform="scale(${z})"><g class="latem">${malt(s,o,'schlaf')}</g><g class="zz" pointer-events="none" transform="translate(-46 0) scale(${o.f<0?-1:1} 1)">${[0,1].map(n=>`<text class="n" x="${n*14}" y="${-62-n*8}" font-family="Fredoka,sans-serif" font-weight="700" font-size="${24+n*7}" fill="#5a78c8" style="animation-delay:${n*1.2}s">z</text>`).join('')}</g></g>`}
 /* Wohin? Manchmal zum Futter, zu Knabberzeug am Boden oder auf einen Schlafplatz, sonst irgendwohin */
 /* Fressnapf auf derselben Etage (steht am Boden, nicht im Schrank) */
 const istNapf=q=>q.k==='i'&&!q.hb&&!q.p&&q.y>700&&(ITEM[q.r].fam==='napf'||ITEM[q.r].name==='Futternapf')&&!_weg.has(q);
 const napf=o=>scene().filter(istNapf).sort((a,b)=>Math.abs(a.x-o.x)-Math.abs(b.x-o.x))[0]||null;
 const amNapf=(o,q)=>{const s=q.x>=o.x?-1:1,x=q.x+s*(ITEM[q.r].w*q.s*.28+62*box(o)),W=floorW(S.cur);return{fr:q,x:x<60||x>W-60?q.x-s*(ITEM[q.r].w*q.s*.28+62*box(o)):x,y:clamp(q.y-6,760,985)}};
 const frisst=o=>Z.get(o)?.a==='fress';
 /* hungrig und ein Napf ist da: gleich losgehen */
 function eile(o){const z=Z.get(o);if(z&&(z.a==='ruh'||z.a==='lieg')&&napf(o))z.bis=Math.min(z.bis,performance.now())}
 function wunsch(o,t){if(!haus(o))return null;if(o.hu){const q=napf(o);if(q)return amNapf(o,q)}const sc=scene(),nah=q=>Math.abs(q.x-o.x)<1500,u=Math.random();
  if(u<.3){const l=sc.filter(q=>q.k==='i'&&!q.hb&&!q.p&&nah(q)&&q.y>770&&(ITEM[q.r].fam==='snack'||istNapf(q)));if(l.length){const q=l[Math.floor(Math.random()*l.length)];if(istNapf(q))return amNapf(o,q);return{fr:q,x:q.x+(q.x>o.x?-52:52),y:clamp(q.y+4,790,980)}}}
  if(!(t<Z.get(o)?.wach)&&Math.random()<(art(o)!==1&&art(o)[0]==='k'?.2:.18)&&art(o)!==1){const l=sc.filter(nah).flatMap(plaetze).filter(p=>!besetzt(p,o)&&!_weg.has(p.q));if(l.length){const p=l[Math.floor(Math.random()*l.length)];return{pl:p,x:p.x,y:clamp(p.q.y+26,800,985)}}}
  return null}
 function start(o,z,t){const p=ziel(o);if(Math.abs(p.x-o.x)<150)p.x=clamp(o.x+(o.x%1600<800?1:-1)*(260+Math.random()*300),190,floorW(S.cur)-190);
  z.pl=z.fr=null;if(z.unten&&!z.auf){const w=wunsch(o,t);if(w){p.x=w.x;p.y=w.y;z.pl=w.pl;z.fr=w.fr}}
  z.von=[o.x,o.y];z.zu=[p.x,p.y];
  if(!z.unten&&(o.y<780||z.auf)){z.a='spr';z.t0=t;z.dau=620;z.zu=[clamp(o.x+(p.x>o.x?1:-1)*90,120,floorW(S.cur)-120),Math.max(820,Math.min(960,o.y+90))]}
  else{z.a='geh';z.unten=true;z.v=(Beweg.typ(o.r)?.[0]||(art(o)!==1&&art(o)[0]==='h'?125:100))*(.8+Math.random()*.6)*(.55+.45*box(o))}
  o.f=z.zu[0]>=o.x?1:-1;if(art(o)!==1&&spiegel(o)&&z.a!=='geh')o.f*=-1}
 /* manche Tiere schauen auf ihrem Bild nach links */
 const spiegel=o=>/^katze(_schwarz|_grau|_weiss|_d1)?$|^hund_d6$/.test(aus(o));
 function setz(o,i){const el=_nodes.get(o)?.x?.el;if(!el)return;el.setAttribute('transform',tf(o))}
 function schritt(t){
  requestAnimationFrame(schritt);const dt=Math.min(60,t-last);last=t;
  if(!an||document.hidden||inW||!S||SLOT==null||!S.cur||$('modal').classList.contains('on'))return;
  const sc=scene();if(!sc)return;let mal=false,sort=false;if(t-tick>240){tick=t;sort=true}
  for(let i=0;i<sc.length;i++){const o=sc[i];if(!ist(o)||o.p)continue;
   let z=Z.get(o);if(!z)Z.set(o,z=o.sit?{a:'lieg',bis:t+5000+Math.random()*8000}:{a:'ruh',bis:t+800+Math.random()*3500,unten:false});
   if(i===sel||(drag&&(drag.i===i||(drag.car&&drag.car.some(c=>c.j===i))))||o.hb||pMode==='swap'&&sel===i){if(z.a!=='ruh')mal=true;z.a='ruh';z.unten=false;z.bis=t+2500;continue}
   const bt=Beweg.typ(o.r);
   if(bt){if(Beweg.kasten(o))continue;
    if(!z.kf){z.kf=1;const p=!o.sit&&!z.unten&&Beweg.wo(o,sc);if(p){Beweg.setze(o,p);Beweg.platz(o,p.q);mal=true;continue}}
    /* wer auf dem Pony sitzt oder klein auf dem Tisch steht: hierbleiben */
    if(o.id&&sc.some(c=>c.sit===o.id)||(z.a==='ruh'&&!z.unten&&ITEM[o.r].w*o.s<200&&(_par[i]??-1)>=0)){if(z.a==='geh')mal=true;z.a='ruh';z.bis=t+2500;continue}}
   if(z.a==='lieg'){if(o.sit&&(t<z.bis||drag))continue;delete o.sit;delete o.seat;z.a='ruh';z.unten=false;z.bis=t+400;z.auf=true;mal=true;continue}
   if(o.sit){z.a='lieg';z.bis=t+12000;continue}
   if(z.a==='fress'){if(t>z.mampf){z.mampf=t+800;FX.sound('mampf')}if(t<z.bis&&sc.includes(z.fr))continue;if(drag)continue;const satt=t>=z.bis;z.fr=null;z.a='ruh';z.bis=t+1500;if(spiegel(o))o.f*=-1;if(satt)Leben.tierSatt(o);renderObjs();return}
   if(z.a==='hopp'){const p=z.pl,q=Math.min(1,(t-z.t0)/520);if(!sc.includes(p.q)||besetzt(p,o)){z.a='ruh';z.bis=t+300;mal=true;continue}
    o.x=z.von[0]+(p.x-z.von[0])*q;o.y=z.von[1]+(p.y-z.von[1])*q-Math.sin(q*Math.PI)*60;if(q>=1){hin(o,p);if(Math.random()<.5)o.f=p.q.f;mal=true;save(true)}else setz(o,i);continue}
   if(!_nodes.has(o)){z.bis=t+3000;z.a='ruh';continue}
   if(z.a==='ruh'){if(t<z.bis)continue;if(drag)continue;z.auf=z.auf||(_par[i]??-1)>=0;start(o,z,t);mal=true;continue}
   if(z.a==='spr'){const q=Math.min(1,(t-z.t0)/z.dau);o.x=z.von[0]+(z.zu[0]-z.von[0])*q;o.y=z.von[1]+(z.zu[1]-z.von[1])*q-Math.sin(q*Math.PI)*70;if(q>=1){o.y=z.zu[1];z.unten=true;z.auf=false;z.a='ruh';z.bis=t+250;mal=true}else setz(o,i);continue}
   const dx=z.zu[0]-o.x,dy=z.zu[1]-o.y,d=Math.hypot(dx,dy),w=z.v*dt/1000;
   if(d<=w+1&&z.pl){const p=plaetze(z.pl.q).find(p=>p.n===z.pl.n);if(p&&sc.includes(p.q)&&Math.hypot(p.x-o.x,p.y-o.y)<330&&!besetzt(p,o)){z.pl=p;z.a='hopp';z.t0=t;z.von=[o.x,o.y];continue}z.pl=null}
   if(d<=w+1&&z.fr&&istNapf(z.fr)&&sc.includes(z.fr)&&!drag&&Math.abs(z.fr.x-o.x)<190&&Math.abs(z.fr.y-o.y)<60){z.a='fress';z.bis=t+3600;z.mampf=t+300;o.x=Math.round(z.zu[0]);o.y=Math.round(z.zu[1]);o.f=z.fr.x>=o.x?1:-1;renderObjs();return}
   if(d<=w+1&&z.fr&&sc.includes(z.fr)&&!istNapf(z.fr)&&!drag){const q=z.fr;z.fr=null;o.x=Math.round(z.zu[0]);o.y=Math.round(z.zu[1]);o.f=q.x>=o.x?1:-1;if(spiegel(o))o.f*=-1;z.a='ruh';z.bis=t+2600;if(Math.hypot(q.x-o.x,q.y-o.y)<120){FX.sound('mampf');Leben.herzen(o.x,o.y-120,2);if(ITEM[q.r].fam==='snack'){Leben.weg(q);save(true)}}renderObjs();return}
   if(d<=w+1){o.x=Math.round(z.zu[0]);o.y=Math.round(z.zu[1]);z.a='ruh';z.bis=t+(Math.random()<.35?300:1200+Math.random()*3800);if(spiegel(o))o.f*=-1;mal=true;continue}
   o.x+=dx/d*w;o.y+=dy/d*w;setz(o,i);if(sort&&!drag)stelle(sc,o,i)}
  if(mal&&!drag&&!pan?.moved)neuMal();else if(mal)verz=true;
  if(verz&&!drag&&!pan?.moved&&!mal){verz=false;neuMal()}
 }
 let verz=false;
 /* laufendes Tier zwischen den anderen Sachen einsortieren, ohne alles neu zu malen */
 function stelle(sc,o,i){const el=_nodes.get(o)?.x?.el,L=_liste;if(!el||!L||!el.parentNode||_kk.length!==sc.length)return;
  const k=Tiefe.hebe(sc,_kk,_par,i,2e5+o.y);_kk[i]=k;const me=L.find(e=>e.i===i);if(!me)return;me.k=k;
  let nach=null,nk=1e12;for(const e of L)if(e!==me&&e.k>k&&e.k<nk&&e.el&&e.el.parentNode===el.parentNode){nach=e.el;nk=e.k}
  if(el.nextSibling!==nach){if(nach)el.parentNode.insertBefore(el,nach);else{const kn=el.parentNode.querySelector(':scope>.knb');el.parentNode.insertBefore(el,kn)}}}
 addEventListener('load',()=>requestAnimationFrame(schritt));
 return{haus,istNapf,napf,frisst,eile,art,liegt,schlaf,platz,leg,runter,plaetze,hin,ist,geht,frei,bild,stopp(){an=false},los(){an=true},Z}
})();
