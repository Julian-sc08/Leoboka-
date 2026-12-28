/* Katzen und Hunde laufen von alleine herum. Beim Laufen sieht man sie von der Seite, in der Pause sitzen oder schlafen sie wie immer. */
const Tiere=(()=>{
 const F={katze:['k','#ff9f1c'],katze_schwarz:['k','#3f444b'],katze_grau:['k','#9ba3ae'],katze_weiss:['k','#f7f4ec'],katze_d1:['k','#f2a65a','#d9853b'],katze_d2:['k','#c9c4bd','#a39d95'],katze_d3:['k','#3f444b'],katze_d4:['k','#5b4a6b'],katze_d6:['k','#ffffff',0,1],katze_d7:['k','#f2a65a','#d9753b'],katze_d8:['k','#8a5a3b','#6f452b'],katze_d9:['k','#a9b4c2','#8b97a6'],
  hund:['h','#c98a58','#8f5a33'],hund_schwarz:['h','#4a4f57','#2f3339'],hund_weiss:['h','#ffffff','#e5dfd2'],welpe:['h','#e6bf8d','#a5683f'],welpe_braun:['h','#b5764a','#7a4a2c'],hund_d1:['h','#a5611f','#7d4614',0,.62],hund_d2:['h','#ffffff','#ffffff',1],hund_d3:['h','#ffffff','#3b3f46',0,1.1,1],hund_d4:['h','#e6bf8d','#4a4a58',0,.85],hund_d5:['h','#8391a3','#5f6d80',0,1,0,1],hund_d6:['h','#c98a58','#8f5a33'],hund_d7:['h','#f4e0c2','#a5611f'],hund_d8:['h','#d3dae2','#ffffff',1],hund_d9:['h','#f2a65a','#d9853b',0,.7,0,1]};
 const KIPP={katze_d5:1,hund_d10:1}; /* im Karton und im Schuh: hüpfen samt Karton */
 const art=o=>{if(o.k!=='i')return null;const it=ITEM[o.r];if(!it)return null;if(F[o.r])return F[o.r];if(KIPP[o.r])return 1;
  if((it.prop||it.kat)&&it.name==='Katze'){if(it._tf===undefined){const s=it.svg;it._tf=/#9aa3ad|#9ba3ae|#8f98a3/i.test(s)?'#9ba3ae':/#f2a65a/i.test(s)?'#f2a65a':'#3f444b'}return it._tk??=['k',it._tf]}return null};
 const ist=o=>!!o&&!!art(o);
 const bein=(x,c,h,n)=>`<g class="lbein" style="animation-delay:${n?'-.26s':'0s'}">${R(x-8,-h,16,h,c,7)}</g>`;
 function bild(o){
  const a=art(o);if(a===1)return itemSvg(o);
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
  return`<g transform="scale(${z})"><g class="lkoerp">${s}</g></g>`}

 /* ---------- Bewegung ---------- */
 const Z=new WeakMap(),geht=o=>{const z=Z.get(o);return!!z&&z.a==='geh'},unten=o=>{const z=Z.get(o);return!!z&&z.unten};
 const frei=o=>unten(o)&&!o.hb&&!o.sit;
 const box=o=>{const it=ITEM[o.r];return it.prop||it.kat?.6:1};
 const ziel=o=>{const n=curRooms().length,r=clamp(Math.floor(o.x/1600),0,n-1);return{x:r*1600+190+Math.random()*1220,y:800+Math.random()*165}};
 let last=0,tick=0,an=true;
 const neuMal=()=>renderObjs();
 function start(o,z,t){const p=ziel(o);if(Math.abs(p.x-o.x)<150)p.x=clamp(o.x+(o.x%1600<800?1:-1)*(260+Math.random()*300),190,floorW(S.cur)-190);
  z.von=[o.x,o.y];z.zu=[p.x,p.y];
  if(!z.unten&&(o.y<780||z.auf)){z.a='spr';z.t0=t;z.dau=620;z.zu=[clamp(o.x+(p.x>o.x?1:-1)*90,120,floorW(S.cur)-120),Math.max(820,Math.min(960,o.y+90))]}
  else{z.a='geh';z.unten=true;z.v=(art(o)!==1&&art(o)[0]==='h'?125:100)*(.8+Math.random()*.6)*(.55+.45*box(o))}
  o.f=z.zu[0]>=o.x?1:-1;if(art(o)!==1&&spiegel(o)&&z.a!=='geh')o.f*=-1}
 /* manche Tiere schauen auf ihrem Bild nach links */
 const spiegel=o=>/^katze(_schwarz|_grau|_weiss|_d1)?$|^hund_d6$/.test(o.r);
 function setz(o,i){const el=_nodes.get(o)?.x?.el;if(!el)return;el.setAttribute('transform',tf(o))}
 function schritt(t){
  requestAnimationFrame(schritt);const dt=Math.min(60,t-last);last=t;
  if(!an||document.hidden||inW||!S||SLOT==null||!S.cur||$('modal').classList.contains('on'))return;
  const sc=scene();if(!sc)return;let mal=false,sort=false;if(t-tick>240){tick=t;sort=true}
  for(let i=0;i<sc.length;i++){const o=sc[i];if(!ist(o)||o.p)continue;
   let z=Z.get(o);if(!z)Z.set(o,z={a:'ruh',bis:t+800+Math.random()*3500,unten:false});
   if(i===sel||(drag&&(drag.i===i||(drag.car&&drag.car.some(c=>c.j===i))))||o.hb||o.sit||pMode==='swap'&&sel===i){if(z.a!=='ruh')mal=true;z.a='ruh';z.unten=false;z.bis=t+2500;continue}
   if(!_nodes.has(o)){z.bis=t+3000;z.a='ruh';continue}
   if(z.a==='ruh'){if(t<z.bis)continue;if(drag)continue;z.auf=(_par[i]??-1)>=0;start(o,z,t);mal=true;continue}
   if(z.a==='spr'){const q=Math.min(1,(t-z.t0)/z.dau);o.x=z.von[0]+(z.zu[0]-z.von[0])*q;o.y=z.von[1]+(z.zu[1]-z.von[1])*q-Math.sin(q*Math.PI)*70;if(q>=1){o.y=z.zu[1];z.unten=true;z.auf=false;z.a='ruh';z.bis=t+250;mal=true}else setz(o,i);continue}
   const dx=z.zu[0]-o.x,dy=z.zu[1]-o.y,d=Math.hypot(dx,dy),w=z.v*dt/1000;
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
 return{ist,geht,frei,bild,stopp(){an=false},los(){an=true},Z}
})();
