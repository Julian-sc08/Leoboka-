/* Alle anderen Tiere bewegen sich auch: Schildkröten, Hamster, Hasen, Igel, Vögel und Ponys laufen frei herum,
   im Käfig nur im Käfig, Fische schwimmen in ihrem Becken. Gespeichert wird davon nichts außer dem Platz freier Tiere. */
const Beweg=(()=>{
 /* ---------- Wer läuft frei herum? v = Tempo, m = Gangart ---------- */
 const ART={hase:[95,'hopp'],hamster:[70,'watsch'],igel:[45,'watsch'],schildkroete:[26,'kriech'],pony:[105,'trab'],vogel:[60,'watsch'],papagei:[60,'hopp'],eule:[55,'hopp']};
 const EXTRA={hase_d3:0,hamster_d2:0,hamster_d3:[70,'roll'],hamster_d4:0,hamster_d7:[60,'hopp'],igel_d1:[45,'roll'],igel_d5:0,igel_d6:0,igel_d9:0,schildkroete_d3:[40,'hopp'],schildkroete_d4:[45,'watsch'],schildkroete_d6:[150,'trab'],pony_d5:0,
  vogel:0,vogel_gelb:0,vogel_rot:0,papagei:0,papagei_blau:0,papagei_gruen:0,papagei_d1:0,papagei_d2:0,papagei_d3:0,papagei_d4:0,papagei_d5:0,papagei_d6:0,papagei_d7:0,papagei_d9:0,eule_d4:0,eule_d5:0,eule_d8:0,eule_d9:0};
 const typ=r=>{if(r in EXTRA)return EXTRA[r]||null;const it=ITEM[r];return it&&!it.prop&&!it.kat&&ART[it.fam]||null};
 const f0=v=>+v.toFixed(1);

 /* ---------- Bausteine: hin und her mit Umdrehen, dazu Hüpfen oder Wippen ---------- */
 let nr=0;
 const hinher=(s,a,b,v,inn='',seed=nr++)=>{a=Math.min(0,a);b=Math.max(0,b);if(b-a<6)return`<g class="bw bwn" style="animation-delay:-${seed*.7%3}s">${s}</g>`;
  const t=Math.max(4,(b-a)*2/v+1.5),d=f0((seed*2.37)%t);
  return`<g class="bw bwx" style="--a:${f0(a)}px;--b:${f0(b)}px;animation-duration:${f0(t)}s;animation-delay:-${d}s"><g class="bw bwf" style="animation-duration:${f0(t)}s;animation-delay:-${d}s">${inn?`<g class="bw ${inn}">${s}</g>`:s}</g></g>`};
 const still=(s,k,seed=0)=>`<g class="bw ${k}" style="animation-delay:-${f0(seed*1.3%6)}s">${s}</g>`;
 /* damit nach dem Neumalen nichts springt, laufen alle nach derselben Uhr */
 document.addEventListener('animationstart',e=>{const c=e.target.classList;if(c&&c.contains('bw')&&e.target.getAnimations)e.target.getAnimations().forEach(a=>{if(a.startTime!==0)a.startTime=0})},true);

 /* ---------- Tiere, die in Becken und Käfige gemalt sind ---------- */
 const IN={aquarium:[[-108,108]],fischglas:[[-60,60]],aquarium_d1:[[-132,132]],aquarium_d2:[[-30,30]],aquarium_d3:[[-80,80]],aquarium_d4:[[-85,85]],aquarium_d6:[[-30,30]],aquarium_d7:[[-72,72]],aquarium_d8:[[-58,58]],
  hamsterkaefig:[[-106,8]],hamsterkaefig_d1:[[-24,24]],hamsterkaefig_d2:[[-108,-16]],hamsterkaefig_d3:[[-34,72]],hamsterkaefig_d4:[[-116,-24],[4,112]],hamsterkaefig_d5:[[-22,22]],hamsterkaefig_d6:[[-72,72]],hamsterkaefig_d7:[[-98,-24]],hamsterkaefig_d8:[[-22,22]],hamsterkaefig_d9:[[-72,72]],
  vogelkaefig:[[-42,42]],vogelkaefig_d1:[[-56,56]],vogelkaefig_d2:[[-70,-10],[14,90]],vogelkaefig_d3:[[-44,44]],vogelkaefig_d4:[[-32,32]],vogelkaefig_d5:[[-48,48]],vogelkaefig_d6:[[-42,42]],vogelkaefig_d7:[[-70,70]],vogelkaefig_d8:[[-38,38]],vogelkaefig_d9:[[-50,50]]};
 const stamm=r=>r.replace(/_(blau|gruen|gold|rosa|weiss|gelb|rot)$/,'');
 const raum=(r,x)=>{const l=IN[stamm(r)]||[];return l.find(b=>x>=b[0]&&x<=b[1])||l[0]||[x-26,x+26]};
 const GR=/<g transform="translate\((-?[\d.]+) (-?[\d.]+)\) scale\(([\d.]+)\)">((?:(?!<\/?g\b).)*)<\/g>/gs;
 const SIG=[[/^<path d="M-12 0Q8 -16/,-24,28,13,'bwo'],[/^<circle cx="0" cy="-46" r="36"/,-38,52,16,'bwh'],[/^<ellipse cx="0" cy="-28" rx="42"/,-42,55,15,'bww']];
 const um=(s,von,bis,fn)=>{const i=s.indexOf(von);if(i<0)return s;let j=bis?s.indexOf(bis,i):s.length;if(j<0)return s;return s.slice(0,i)+fn(s.slice(i,j))+s.slice(j)};
 const C1=new Map(),merke=(k,fn)=>{let v=C1.get(k);if(v===undefined){if(C1.size>400)C1.clear();C1.set(k,v=fn())}return v};
 /* ein Stück aus zwei Formen (Fisch: Körper und Flosse, dazu Auge) */
 const teile=(s,re,fn)=>s.replace(re,(m,...a)=>fn(m,a));
 function bau(r,s){
  const b=stamm(r);let n=0;
  s=s.replace(GR,(m,x,y,k,inn)=>{const q=SIG.find(q=>q[0].test(inn));if(!q)return m;x=+x;k=+k;let R0=raum(r,x);
   if(b==='aquarium_d6'){const w=[[-48,36],[-128,28],[-192,20]].reduce((p,c)=>Math.abs(c[0]-y)<Math.abs(p[0]-y)?c:p)[1];R0=[-w,w]}
   if(b==='vogelkaefig_d7')R0=[Math.max(-68,x-24),Math.min(68,x+24)];
   return hinher(m,R0[0]-(x+q[1]*k),R0[1]-(x+q[2]*k),q[3],q[4],++n*3)});
  if(b==='aquarium')s=teile(teile(s,/<path d="M10 -126Q[^>]*>/,m=>hinher(m,-92,40,15,'bwo',2)),/<path d="M-40 -94Q[^>]*>/,m=>hinher(m,-52,108,12,'bwo',5));
  if(b==='fischglas')s=teile(teile(s,/<path d="M-26 -60q[^>]*><path[^>]*><circle[^>]*>/,m=>hinher(m,-20,48,12,'bwo',2)),/<path d="M10 -90q[^>]*><path[^>]*><circle[^>]*>/,m=>hinher(m,-62,24,14,'bwo',4));
  if(b==='hamsterkaefig')s=teile(teile(s,/<ellipse cx="-50" cy="-60"[^>]*><circle[^>]*><ellipse[^>]*>/,m=>hinher(m,-24,24,14,'bww',3)),/<path d="M50 -86l-30[^>]*>/,m=>`<g transform="translate(50 -86)"><g class="bw bwr"><g transform="translate(-50 86)">${m}</g></g></g>`);
  if(b==='hamsterkaefig_d8')s=s.replace(/(<g transform="rotate\((?:0|45|90|135) 0 -92\)">.*?<\/g>){4}/s,m=>`<g transform="translate(0 -92)"><g class="bw bwr"><g transform="translate(0 92)">${m}</g></g></g>`);
  if(b==='vogelkaefig')s=teile(s,/<g transform="translate\(-4 -40\)">.*?<\/g>/s,m=>hinher(m,-8,14,8,'bwh',2));
  if(b==='aquarium_d5')s=s.replace(/<path d="M(-40 -110|6 -90)Q[^>]*><path[^>]*>/g,(m,a)=>still(m,'bwq',a==='6 -90'?2:0));
  if(b==='vogel')s=um(s,'<path d="M-24 -40L','',m=>hinher(m,-14,14,9,'bwh',nr++));
  if(b==='papagei')s=um(s,'<ellipse cx="0" cy="-256"','',m=>hinher(m,-26,26,9,'bwh',nr++));
  if(/^papagei_d[1-4679]$/.test(r)){const i=s.search(/<g transform="translate\([^)]*\) scale\([\d.]+\)"><path d="M-16 -20/);if(i>=0)s=r==='papagei_d3'?s.replace(/<g transform="translate\([^)]*\) scale\([\d.]+\)"><path d="M-16 -20.*?<\/g>/gs,m=>still(m,'bwh',++n)):s.slice(0,i)+still(s.slice(i),'bwn',1)}
  if(r==='eule_d8')s=s.replace(/<g transform="translate\((-?36) 0\)">.*?<\/g>/gs,(m,x)=>still(m,'bwn',x>0?2:0));
  if(r==='hamster_d2')s=um(s,'<ellipse cx="-2" cy="-52"','<circle cx="0" cy="-74" r="5"',m=>still(m,'bww'));
  if(r==='pony_d5')s=still(s,'bws');
  if(/^(papagei_d5|eule_d4|adler|adler_d3|adler_d6|adler_d11)$/.test(r))s=hinher(s,-70,70,26,'bwo',nr++);
  if(/^(hase_d3|hamster_d4|igel_d[569]|eule_d[59])$/.test(r))s=`<g class="bw bwa">${s}</g>`;
  if(/^@aquarien\/Aquarium4$/.test(r))s=teile(s,/<ellipse cx="390" cy="536" rx="46"[^>]*><ellipse[^>]*><circle[^>]*>/,m=>hinher(m,-250,230,14,'',1));
  if(/Terrarium$/.test(r))s=teile(s,/<path d="M6 -6q-2[^>]*>/,m=>hinher(m,-18,8,5,'',1));
  return s}
 const HAT=/^(aquarium|fischglas|hamsterkaefig|vogelkaefig|vogel|papagei|eule|adler|hase_d3|hamster_d[24]|igel_d[569]|pony_d5)|^@aquarien\/Aquarium4$|Terrarium$/;

 /* ---------- Käfige und Becken, in die man Tiere setzen kann: [links, rechts, Boden, oben] ---------- */
 const KB={hamsterkaefig:[[-106,106,-36,-152]],hamsterkaefig_d3:[[-104,104,-22,-128]],hamsterkaefig_d6:[[-74,74,-14,-84],[-74,74,-88,-162],[-74,74,-166,-244]],hamsterkaefig_d9:[[-75,75,-30,-114]],
  vogelkaefig_d1:[[-64,64,-22,-150]],vogelkaefig_d2:[[-112,112,-24,-336]],vogelkaefig:[[-48,48,-168,-320]],
  aquarium:[[-108,108,-46,-190]],aquarium_d1:[[-134,134,-30,-150]],aquarium_d3:[[-90,90,-30,-166]],aquarium_d4:[[-88,88,-138,-282]]};
 const REGAL=[[-200,-10,-230,-400],[10,200,-230,-400],[-200,-10,-40,-210],[10,200,-40,-210]];
 function boxen(q){if(q.k!=='i'||q.hb||q.p)return null;const it=ITEM[q.r];
  if(it.prop||it.kat){if(it.name==='Käfigregal')return{t:'k',l:REGAL};if(it.name==='Aquarium')return{t:'w',l:[[-it.w/2+17,it.w/2-17,-4,-it.h]]};return null}
  if(it.fam==='aquarium'){const b=stamm(q.r);return{t:'w',l:KB[b]||(IN[b]||[]).map(x=>[x[0],x[1],-4,-it.h])}}
  const l=KB[stamm(q.r)];return l?{t:'k',l}:null}
 /* in welchem Käfig oder Becken ist dieses Tier? (dx, dy: Platz im Käfig) */
 function wo(o,sc,fest){const it=ITEM[o.r],w=it.w*o.s,h=it.h*o.s,nass=/^(Fisch|Krebs|Schnecke)$/.test(it.name)||it.fam==='schildkroete',nur=/^(Fisch|Krebs|Schnecke)$/.test(it.name);let best=null,bd=1e9;
  for(const q of sc){if(q===o)continue;const B=boxen(q);if(!B||(B.t==='w'?!nass:nur))continue;
   for(const b of B.l){const x=(o.x-q.x)/(q.s*q.f),y=(o.y-q.y)/q.s,W=(b[1]-b[0])*q.s;if(x<b[0]||x>b[1]||y>b[2]+(fest?24:8)||y<b[3]||w>W+2||h>(b[2]-b[3])*q.s+14)continue;const d=Math.abs(x-(b[0]+b[1])/2)+Math.abs(y-b[2])*.5;if(d<bd){bd=d;best={q,b}}}}
  return best}
 const kasten=o=>o.seat===70&&!!o.sit;
 function setze(o,p){const w=ITEM[o.r].w*o.s/2/p.q.s,x=(o.x-p.q.x)/(p.q.s*p.q.f),l=p.b[0]+w,r=p.b[1]-w;o.sit=oid(p.q);o.seat=70;o.kx=f0(l>r?(p.b[0]+p.b[1])/2:Math.max(l,Math.min(r,x)));o.ky=p.b[2]}
 function platz(o,q){o.x=q.x+q.f*q.s*(o.kx||0);o.y=q.y+q.s*(o.ky||0)}

 /* ---------- Beine: schmale Teile, die bis zum Boden reichen, schwingen beim Laufen ---------- */
 let mess=null;
 function beine(s){return merke('b'+s,()=>{
  if(!mess){mess=document.createElementNS('http://www.w3.org/2000/svg','svg');mess.setAttribute('style','position:absolute;left:-9999px;top:0;width:10px;height:10px;visibility:hidden');document.body.appendChild(mess)}
  mess.innerHTML=s;let g=mess;while(g.children.length===1&&g.firstElementChild.tagName==='g')g=g.firstElementChild;const L=[];
  try{const G=g.getBBox();[...g.children].forEach(e=>{const b=e.getBBox(),boden=G.y+G.height;if(b.y+b.height>boden-13&&b.width<G.width*.31&&b.height<G.height*.42&&b.height>3)L.push([b.x+b.width/2,e])})}catch(e){}
  const gr=[];L.forEach(([x,e])=>{const q=gr.find(q=>Math.abs(q.x-x)<11);if(q)q.e.push(e);else gr.push({x,e:[e]})});
  if(gr.length>1)gr.forEach((q,n)=>{const w=document.createElementNS('http://www.w3.org/2000/svg','g');w.setAttribute('class','lbein');if(n%2)w.setAttribute('style','animation-delay:-.26s');q.e[0].before(w);q.e.forEach(e=>w.appendChild(e))});
  const r=mess.innerHTML;mess.innerHTML='';return r})}
 const lauf=o=>{const a=typ(o.r),s=itemSvg(o);return`<g class="bg-${a[1]}">${a[1]==='hopp'||a[1]==='roll'?s:beine(s)}</g>`};

 /* ---------- Bild eines Tiers oder Käfigs, das nicht herumläuft ---------- */
 const seed=o=>{let h=0;for(const c of o.id||o.r)h=(h*31+c.charCodeAt(0))%997;return h};
 function bild(o,s,par){
  const it=ITEM[o.r],r=o.r;
  if(HAT.test(r))s=merke(r+'|'+s,()=>bau(r,s));
  const frei=typ(r);
  if(frei){const w=it.w*o.s/2;
   if(kasten(o)){const q=scene()[byId(scene(),o.sit)],B=q&&boxen(q),b=B&&B.l.find(b=>b[2]===o.ky&&o.kx>=b[0]&&o.kx<=b[1]);
    if(b){const l=(b[0]-o.kx)*q.s+w,e=(b[1]-o.kx)*q.s-w,v=frei[0]*.45;return dreh(o,q.f,l,e,(a,z)=>hinher(lauf(o),a,z,v,'',seed(o)))}return s}
   return par>=0?hinher(s,-13,13,8,frei[1]==='hopp'?'bwh':'bww',seed(o)):s}
  if(!(it.prop||it.kat))return s;
  const n=it.name;if(!/^(Fisch|Krebs|Schnecke|Meerschweinchen|Hamster|Vogel|Schmetterling|Biene|Spinne|Ente|Eichhörnchen|Hase|Eule|Adler|Springfisch)$/.test(n))return s;
  const k=seed(o);
  if(/^(Fisch|Krebs|Schnecke|Meerschweinchen|Hamster|Vogel|Hase)$/.test(n)&&!(n==='Vogel'&&it.w<30)){const p=wo(o,scene());
   if(p){const w=it.w*o.s/2,x=(o.x-p.q.x)*p.q.f,l=p.b[0]*p.q.s+w-x,e=p.b[1]*p.q.s-w-x;
    return dreh(o,p.q.f,Math.max(l,-170),Math.min(e,170),(a,z)=>hinher(s,a,z,n==='Fisch'?20:n==='Schnecke'?4:14,n==='Fisch'?'bwo':n==='Vogel'||n==='Hase'?'bwh':n==='Schnecke'?'':'bww',k))}
   if(/Fisch|Krebs|Schnecke/.test(n))return s}
  if(n==='Schmetterling'||n==='Biene')return still(still(s,'bwfl',k),'bwfz',k);
  if(n==='Vogel')return it.w<30?still(still(s,'bwfs',k),'bwz',k):still(s,'bwh',k);
  if(n==='Spinne')return still(s,'bwq',k);
  if(n==='Ente')return hinher(s,-26,26,9,'bwo',k);
  if(n==='Adler')return hinher(s,-80,80,22,'bwo',k);
  if(n==='Springfisch')return still(s,'bwq',k);
  if(n==='Eule')return still(s,'bwn',k);
  return still(s,'bwh',k)}
 /* Grenzen sind im Raum gemessen, das Bild kann gespiegelt und größer sein */
 function dreh(o,f,l,e,fn){if(f<0){}const a=l/o.s,b=e/o.s;return o.f<0?fn(-b,-a):fn(a,b)}
 return{typ,lauf,bild,wo,setze,platz,kasten,boxen}
})();
