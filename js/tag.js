/* Tag und Nacht: 20 Minuten Tag, 5 Minuten Nacht, immer im Wechsel (nach der Uhr, also auf jedem Gerät gleich).
   Nachts ist es dunkel. Alle Lampen gehen an und machen ihren Raum hell. Ohne Lampe bleibt der Raum dunkel. */
const Tag=(()=>{
 const TAGL=20*60e3,NACHTL=5*60e3,GANZ=TAGL+NACHTL,NSN='http://www.w3.org/2000/svg';
 let fest=null,jetzt=null,AUS=new WeakSet(),sig='',uhrT=0,zugT=0;
 const lage=()=>{const p=Date.now()%GANZ;return p<TAGL?{n:false,rest:TAGL-p,q:p/TAGL}:{n:true,rest:GANZ-p,q:(p-TAGL)/NACHTL}};
 const nacht=()=>jetzt===null?(jetzt=fest?fest==='nacht':lage().n):jetzt;

 /* ---------- Was leuchtet? [Radius, Höhe des Lichts (Anteil), Farbe, macht den ganzen Raum hell] ---------- */
 const W='255,214,130',FEU='255,170,80',BL='140,190,255';
 const FL={lampe:[620,.8,W,1],haengelampe:[720,.3,W,1],laterne:[400,.45,W,1],lichterkette:[260,.55,W,.7],disco:[560,.6,'235,150,255',1],lagerfeuer:[620,.4,FEU,1]};
 const NL={Lampe:[720,.25,W,1],Wandlampe:[440,.5,W,1],Glühbirne:[620,.4,W,1],Laterne:[420,.4,W,1],Strahler:[620,.3,W,1],Straßenlaterne:[640,.92,W,1],Straßenlampe:[640,.9,W,1],Bodenlicht:[170,.5,W,.2],Arztlampe:[680,.3,'235,245,255',1],Wärmelampe:[420,.3,FEU,.6],Lichterkette:[260,.4,W,.7],Kerze:[280,.8,FEU,.4],Lampion:[340,.4,W,.6],Kamin:[640,.22,FEU,1],Discokugel:[480,.5,'235,150,255',1],Kronleuchter:[760,.4,W,1],Hängelampe:[520,.3,W,1],Leuchtschrift:[560,.5,'255,170,225',.8],Starspiegel:[420,.5,W,.7],Friseurspiegel:[330,.6,W,.7],Schminktisch:[320,.7,W,.7],Videowand:[460,.5,BL,.6],Spielautomat:[260,.65,BL,.3],Greifautomat:[360,.6,'255,170,225',.4],Fotobox:[360,.6,'255,170,225',.4],Barbierlicht:[200,.5,W,.2],Glühwürmchen:[110,.5,'220,255,120',0]};
 function licht(o){
  if(o.k!=='i')return null;const it=ITEM[o.r],b=FX.B[o.r];let q=it.prop||it.kat?NL[it.name]:FL[it.fam];
  if(q&&b&&b.k==='tog'&&b.def&&AUS.has(o))return null;
  if(!q){if(it.fam==='tv'&&(o.ch||0)%5!==4)q=[330,.6,BL,.2];else if(it.fam==='laptop')q=[170,.6,BL,0];else if(it.fam==='aquarium'||(it.name==='Aquarium'&&(it.prop||it.kat)))q=[230,.5,BL,.1];else if(it.name==='Kerze im Glas')q=[220,.9,FEU,.3];else return null}
  const y=o.y-it.h*o.s*q[1],z=Math.max(.6,Math.min(1.25,o.s)),L=[];
  if(q===FL.lichterkette||q===NL.Lichterkette){const n=Math.max(1,Math.round(it.w*o.s/190));for(let k=0;k<n;k++)L.push([o.x-it.w*o.s/2+(k+.5)*it.w*o.s/n,y,q[0]*z])}
  else L.push([o.x,y,q[0]*z]);
  return{p:L,c:q[2],a:q[3]}}
 const hatLicht=sc=>sc.some(o=>{const l=o.k==='i'&&ITEM[o.r]&&licht(o);return l&&l.a>=.4});

 /* ---------- Dunkelheit malen ---------- */
 const M=8,cv=document.createElement('canvas');
 const ebene=()=>{let g=$('nacht');if(!g){g=document.createElementNS(NSN,'g');g.id='nacht';g.setAttribute('pointer-events','none');$('spots').before(g)}return g};
 function himmel(){let g=$('himmelN');if(!g){g=document.createElementNS(NSN,'g');g.id='himmelN';g.setAttribute('pointer-events','none');$('bg').after(g)}
  if(!nacht()||!S||!S.cur&&!inW){g.innerHTML='';return}
  const st=(x0,w,h,n,s)=>{let r=s,z=()=>(r=(r*16807)%2147483647)/2147483647;return Array.from({length:n},(_,k)=>{const x=x0+z()*w,y=16+z()*h;return`<circle class="n${k%4?'':' fxt'}" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${(1.6+z()*2.4).toFixed(1)}" fill="#fff"${k%4?'':` style="animation-delay:-${(k*.7).toFixed(1)}s"`}/>`}).join('')},
   mond=(x,y)=>C(x,y,62,'#fff3c4',`${N} opacity=".16"`)+C(x,y,40,'#fff3c4',N)+C(x-12,y-8,8,'#e8d9a0',N)+C(x+14,y+10,6,'#e8d9a0',N)+C(x+8,y-16,4,'#e8d9a0',N);
  const def='<linearGradient id="nhim" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0b1236"/><stop offset=".62" stop-color="#16225a" stop-opacity=".98"/><stop offset="1" stop-color="#16225a" stop-opacity="0"/></linearGradient>';
  if(inW){g.innerHTML='';return}
  const rs=curRooms();g.innerHTML=def+rs.map((r,k)=>isIn(r)||r==='sternwarte'||r==='zeltplatz'||r==='camper'?'':R(k*1600,0,1600,470,'url(#nhim)',0,N)+st(k*1600+30,1540,260,46,77+k*13)+(k&&!isIn(rs[k-1])?'':mond(k*1600+1240,110))).join('')}
 function lichter(){const sc=scene(),out=[];sc.forEach(o=>{const l=licht(o);if(l&&!(typeof _weg!=='undefined'&&_weg.has(o)))out.push(l)});return out}
 function malen(zwang){
  const g=ebene();
  if(!nacht()||!S||SLOT==null){GAME.classList.remove('nachts');if(sig){sig='';g.innerHTML='';g.style.opacity=0}return}
  if(inW){stadt(g,zwang);return}
  const sc=scene();if(!sc)return;const L=lichter(),o=sel>=0?sc[sel]:null,so=o?objMid(o):null,rs=curRooms();
  const s=S.cur+'|'+rs.map(r=>JSON.stringify(S.fix&&S.fix[r+':fenster0']||0)).join()+'|'+L.map(l=>l.p.map(q=>q.map(Math.round)).join()+l.a).join(';')+'|'+(so?[so.x,so.y].map(Math.round):'');
  if(s===sig&&!zwang)return;sig=s;
  GAME.classList.add('nachts');const n=rs.length,B=1600/M,H=1000/M,x=cv.getContext('2d');cv.width=n*B;cv.height=H;
  rs.forEach((r,k)=>{const inn=isIn(r),x1=k*1600+(inn?BXC:0),x2=k*1600+1600-(inn?BXC:0);
   const da=L.flatMap(l=>l.p.map(p=>({x:p[0],y:p[1],r:p[2],c:l.c,a:l.a}))).filter(l=>inn?l.x>=x1&&l.x<=x2:l.x>x1-l.r&&l.x<x2+l.r&&!isIn(rs[clamp(Math.floor(l.x/1600),0,n-1)]));
   const st=Math.min(2.4,da.reduce((a,l)=>a+l.a*(l.x>=x1&&l.x<=x2?1:.2),0)),dunkel=(inn?.8:.6)-(inn?.2:.1)*Math.min(1,st)-(inn?.11:.06)*Math.max(0,st-1);
   x.save();x.beginPath();x.rect(k*B,0,B,H);x.clip();x.globalCompositeOperation='source-over';x.fillStyle=`rgba(11,13,44,${dunkel.toFixed(3)})`;x.fillRect(k*B,0,B,H);
   x.beginPath();x.rect(x1/M,0,(x2-x1)/M,H);x.clip();
   x.globalCompositeOperation='destination-out';
   const kreis=(cx,cy,r,stops)=>{const q=x.createRadialGradient(cx/M,cy/M,0,cx/M,cy/M,r/M);stops.forEach(([p,c])=>q.addColorStop(p,c));x.fillStyle=q;x.fillRect((cx-r)/M,(cy-r)/M,2*r/M,2*r/M)};
   da.forEach(l=>kreis(l.x,l.y,l.r,[[0,'rgba(0,0,0,.96)'],[.35,'rgba(0,0,0,.72)'],[.7,'rgba(0,0,0,.28)'],[1,'rgba(0,0,0,0)']]));
   /* durch das Fenster sieht man den Nachthimmel */
   if(inn)((roomArt(r).w||{}).wins||[]).forEach(([a,b,w,h,,id,form,def])=>{x.fillStyle='rgba(0,0,0,.62)';const d=FEN.licht((id?fixSt(id):0)||def||0,w,h,form).d;if(!d){x.fillRect((k*1600+a)/M,b/M,w/M,h/M);return}x.beginPath();d.forEach(([u,v],i)=>x[i?'lineTo':'moveTo']((k*1600+a+u*w)/M,(b+v*h)/M));x.closePath();x.fill()});
   if(so&&so.x>=k*1600&&so.x<k*1600+1600)kreis(so.x,so.y,300,[[0,'rgba(0,0,0,.8)'],[.6,'rgba(0,0,0,.6)'],[1,'rgba(0,0,0,0)']]);
   x.globalCompositeOperation='source-over';
   da.forEach(l=>kreis(l.x,l.y,l.r*.8,[[0,`rgba(${l.c},.42)`],[.22,`rgba(${l.c},.2)`],[1,`rgba(${l.c},0)`]]));
   x.restore()});
  let im=g.querySelector('image');if(!im){g.innerHTML='';im=document.createElementNS(NSN,'image');im.setAttribute('preserveAspectRatio','none');im.setAttribute('height',1000);g.appendChild(im)}
  im.setAttribute('width',n*1600);im.setAttribute('href',cv.toDataURL());zeig(g)}
 const zeig=g=>{if(g.style.opacity!=='1'){void g.getBoundingClientRect();g.style.opacity=1}};
 /* Stadt bei Nacht: Fenster leuchten nur bei Häusern, in denen eine Lampe steht */
 function hausHell(id){const b=BMAP[id];return!!b&&owned('b',id)&&b.floors.some(f=>{if(!owned('f',f.key))return false;const sc=S.scenes[f.key];if(!sc)return defOf(f.key).some(([k,r])=>k==='i'&&ITEM[r]&&FL[ITEM[r].fam])||(isVoll(f.key)&&allProps(f.key).some(id=>NL[ITEM[id].name]));
   if(hatLicht(sc))return true;const off=new Set(S.off&&S.off[f.key]||[]);return!(MAT&&MAT.s===S&&MAT.key===f.key)&&allProps(f.key).some(id=>!off.has(id)&&basis(id)&&NL[ITEM[id].name])})}
 function stadt(g,zwang){
  if(sig==='stadt'&&!zwang)return;sig='stadt';GAME.classList.add('nachts');const X=Array.from({length:120},(_,k)=>[(k*911)%WW,20+(k*137)%250,1.6+(k%4)*.7]);let s=R(0,0,WW,1000,'#0c1240',0,`${N} opacity=".7"`);
  s+=X.map(([x,y,r],k)=>`<circle class="n${k%5?'':' fxt'}" cx="${x}" cy="${y}" r="${r}" fill="#fff" opacity=".9"/>`).join('')+`<g class="mitk" data-p="1">${C(1180,140,90,'#fff3c4',`${N} opacity=".2"`)+C(1180,140,56,'#fff3c4',N)+C(1163,128,12,'#e8d9a0',N)+C(1197,155,9,'#e8d9a0',N)+C(1193,117,6,'#e8d9a0',N)}</g>`;
  const hell={},ub=$('bg').getCTM().inverse();document.querySelectorAll('#bg .bd .wf').forEach(w=>{const id=w.closest('.bd').dataset.b;if(!(hell[id]??=hausHell(id)?1:2)||hell[id]===2)return;const[x,y,b,h]=w.dataset.w.split(',').map(Number),m=ub.multiply(w.getCTM());s+=`<g transform="matrix(${[m.a,m.b,m.c,m.d,m.e,m.f].map(v=>+v.toFixed(3)).join(' ')})">${R(x,y,b,h,'#ffd86b',3,`${N} opacity=".82"`)+C(x+b/2,y+h/2,Math.max(b,h)*.95,'url(#fxGlow)',`${N} opacity=".5"`)}</g>`});
  document.querySelectorAll('#bg .slamp').forEach(w=>{const x=+w.dataset.x;s+=C(x,GY-312,210,'url(#fxGlow)',N)+E(x,GY+20,150,26,'#ffe27a',`${N} opacity=".22"`)});
  g.innerHTML=s;Aussen.cam(camX,VW);zeig(g)}

 /* ---------- Wechsel ---------- */
 function wechsel(n){
  jetzt=n;AUS=new WeakSet();sig='';if(!S||SLOT==null)return;
  if(inW)malen(true);else if(S.cur){drawBg();himmel();renderObjs();malen(true)}
  if(!n){const g=ebene();g.style.opacity=0;setTimeout(()=>{if(!nacht())g.innerHTML=''},5200)}
  if(n)setTimeout(()=>{if(nacht())Leben.abend()},3500);
  uhr();toast(n?'Es wird Nacht. Alle Lampen gehen an!':'Guten Morgen! Es ist wieder Tag.',2600)}
 function uhr(){const e=$('uhrT');if(!e)return;const l=fest?{n:fest==='nacht',rest:0,q:.5}:lage(),u=2*Math.PI*13,m=Math.max(1,Math.ceil(l.rest/6e4));
  e.setAttribute('title',l.n?`Nacht, noch ${m} Min.`:`Tag, noch ${m} Min.`);
  e.innerHTML=`<svg viewBox="0 0 32 32" role="img" aria-label="${l.n?'Nacht':'Tag'}, noch ${m} Minuten"><circle cx="16" cy="16" r="13" fill="${l.n?'#26306b':'#bfe6f7'}" stroke="#d8cbb8" stroke-width="3"/><circle cx="16" cy="16" r="13" fill="none" stroke="${l.n?'#9b7ad8':'#f2a21b'}" stroke-width="3" stroke-linecap="round" stroke-dasharray="${(u*(1-l.q)).toFixed(1)} 99" transform="rotate(-90 16 16)"/>${l.n?'<path d="M18.500 9.500a7 7 0 1 0 4.500 10.500a6 6 0 0 1 -4.500 -10.500Z" fill="#fff3b0"/>':'<circle cx="16" cy="16" r="5" fill="#ffc21a"/><path d="M16 7.500v1.800M16 22.700v1.800M7.500 16h1.800M22.700 16h1.800M10 10l1.300 1.300M20.700 20.700l1.300 1.300M22 10l-1.300 1.300M11.300 20.700L10 22" stroke="#f2a21b" stroke-width="2" stroke-linecap="round"/>'}</svg>`}
 addEventListener('load',()=>{uhr();setInterval(()=>{const n=fest?fest==='nacht':lage().n;if(n!==nacht())wechsel(n);if(++uhrT%10===1)uhr()},1000)});
 return{nacht,malen,himmel,licht,hausHell,wechsel,
  stell(x){fest=x;const n=fest?fest==='nacht':lage().n;if(n!==nacht())wechsel(n)},
  an:(o,b)=>!AUS.has(o),schalt(o){if(AUS.has(o))AUS.delete(o);else AUS.add(o)},
  zug(){const t=performance.now();if(nacht()&&t-zugT>90){zugT=t;malen()}}}
})();
