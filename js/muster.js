/* Muster: jedes Ding gibt es in vielen Designs (Punkte, Zebra, Galaxie ...), in jeder Farbe und oft auch in anderen Formen.
   Gemerkt wird das am Ding selbst: o.d = Design, o.fa = Farbe, o.v = andere Form. */
const MU=(()=>{
const n1=N,fl=(x,y,r,c,m)=>petals(5,x,y,r,r*.62,r*.8,c).replace(/<ellipse/g,`<ellipse ${n1}`)+C(x,y,r*.55,m,n1);
const flake=(x,y,r)=>[0,60,120].map(a=>`<path class="n" d="M${x-r} ${y}H${x+r}M${x-r*.6} ${y-r*.3}l${r*.25} ${r*.3}l${-r*.25} ${r*.3}M${x+r*.6} ${y-r*.3}l${-r*.25} ${r*.3}l${r*.25} ${r*.3}" transform="rotate(${a} ${x} ${y})" style="fill:none;stroke:#fff;stroke-width:3;stroke-linecap:round"/>`).join('');
const wl=(d,c,w)=>`<path class="n" d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
const r=(x,y,w,h,c,o=1)=>`<rect class="n" x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" opacity="${o}"/>`;
const p=(d,c,o=1)=>`<path class="n" d="${d}" fill="${c}" opacity="${o}"/>`;
const spots=(l,c)=>l.map(([x,y,a,b,t])=>`<ellipse class="n" cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${c}" transform="rotate(${t||0} ${x} ${y})"/>`).join('');
/* [Kennung, Name, Grundfarbe, Breite, Höhe, Bild, Drehung] */
const DZ=[
['punkte','Punkte','#ff8fa3',40,40,C(10,10,7,'#fff',n1)+C(30,30,7,'#fff',n1)],
['streifen','Streifen','#4fa3e0',30,30,r(0,0,13,30,'#fff',.92),30],
['herzen','Herzen','#ffc4d3',48,48,P(HEART(13,13,9),'#e0405a',n1)+P(HEART(37,37,9),'#e0405a',n1)],
['sterne','Sterne','#35407a',56,56,P(STAR(15,16,11),'#ffd84a',n1)+P(STAR(42,43,11),'#ffd84a',n1)+C(43,13,2.6,'#fff',n1)+C(14,43,2.6,'#fff',n1)],
['blumen','Blümchen','#8fd6b4',56,56,fl(15,15,8,'#fff','#ffc93c')+fl(42,42,8,'#fff','#ff8fa3')],
['karo','Karo','#e8604c',44,44,r(0,0,22,44,'#fff',.42)+r(0,0,44,22,'#fff',.42)],
['regenbogen','Regenbogen','#ffffff',96,96,['#ff6b6b','#ffa94d','#ffe066','#69db7c','#5cb8ff','#b197fc'].map((c,k)=>r(k*16,0,16.5,96,c,.88)).join(''),24],
['gold','Gold','#f0bd32',110,110,r(0,0,26,110,'#fff3b8',.75)+r(36,0,8,110,'#fff3b8',.6)+r(70,0,24,110,'#c98a12',.28),28],
['holz','Holz','#bd8150',90,46,r(0,0,90,3,'#6e4326',.75)+wl('M4 14Q24 8 46 14T86 14M4 34Q30 28 52 34T88 33','#8a5532',2.6)+`<ellipse class="n" cx="62" cy="24" rx="9" ry="4.5" fill="#8a5532"/>`],
['erdbeere','Erdbeere','#ea4a5a',40,44,spots([[10,11,3,5,12],[30,33,3,5,-12]],'#ffe58a')],
['melone','Melone','#58b56d',48,60,p('M6 0Q18 15 8 30T8 60H22Q32 45 20 30T20 0Z','#2f7d49',.9)],
['zebra','Zebra','#fbf8f1',64,56,p('M0 6Q18 0 34 8T64 6V15Q46 20 32 17T0 16Z','#33302e')+p('M0 34Q14 26 28 34T64 33V41Q48 48 30 44T0 44Z','#33302e')+p('M14 24Q24 20 38 25Q26 30 14 24Z','#33302e')],
['leopard','Leopard','#f0bd73',64,64,spots([[16,16,10,8,20],[47,24,9,7,-30],[24,48,9,8,0],[54,54,8,6,40]],'#6b3f22')+spots([[17,17,5,4,20],[47,24,4.5,3.4,-30],[24,49,4.5,4,0],[54,54,4,3,40]],'#d08f43')+spots([[34,8,3,2],[38,38,3,3],[6,36,3,2],[8,58,3,2]],'#6b3f22')],
['galaxie','Galaxie','#4a348f',110,100,spots([[30,30,30,14,-24],[84,74,26,12,-24]],'#8a4fc4')+spots([[34,28,16,6,-24],[82,76,13,5,-24]],'#e67ac8')+C(76,24,9,'#ffb45c',n1)+`<ellipse cx="76" cy="24" rx="16" ry="4" transform="rotate(-20 76 24)" style="fill:none;stroke:#ffe0a8;stroke-width:2.6"/>`+[[12,8],[56,12],[100,44],[16,62],[48,58],[34,88],[66,94],[104,8]].map(([x,y],k)=>C(x,y,k%3?1.9:3,'#fff',n1)).join('')],
['eis','Eiskristall','#7cc8ee',64,64,flake(17,17,12)+flake(48,48,12)+C(48,16,2.4,'#fff',n1)+C(16,48,2.4,'#fff',n1)],
['streusel','Streusel','#f9a9c9',60,60,[[10,10,'#fff',30],[34,8,'#ffe066',-40],[52,22,'#5cb8ff',70],[22,28,'#69db7c',-15],[42,40,'#fff',20],[10,46,'#ff6b6b',60],[28,52,'#b197fc',-50],[53,54,'#ffa94d',10]].map(([x,y,c,a])=>`<rect class="n" x="${x-6}" y="${y-2.4}" width="12" height="4.8" rx="2.4" fill="${c}" transform="rotate(${a} ${x} ${y})"/>`).join('')],
['wolken','Wölkchen','#8ccbf2',76,56,[[22,20],[60,46]].map(([x,y])=>C(x-9,y,6.5,'#fff',n1)+C(x,y-4,8.5,'#fff',n1)+C(x+10,y,6.5,'#fff',n1)+r(x-10,y-1,21,7.5,'#fff')).join('')],
['dino','Dschungel','#3f9d6b',80,80,[[18,22,-35,'#7bd389'],[58,16,40,'#256b48'],[36,56,10,'#7bd389'],[68,60,-60,'#256b48']].map(([x,y,a,c])=>`<g transform="translate(${x} ${y}) rotate(${a})">${p('M0 -17Q13 -4 0 17Q-13 -4 0 -17Z',c)}${wl('M0 -11V12',dk(c,.25),1.8)}</g>`).join('')]
];
const BY={};DZ.forEach(d=>BY[d[0]]=d);
/* die Muster einmal in fünf Größen anlegen, damit sie auf kleinen Sachen nicht riesig sind */
const SZ=[.34,.55,.85,1.3,.2];
{const h=DZ.map(([id,,,w,hh,s,a])=>SZ.map((z,k)=>`<pattern id="dz-${id}-${k}" width="${w}" height="${hh}" patternUnits="userSpaceOnUse" patternTransform="scale(${z})${a?` rotate(${a})`:''}">${s}</pattern>`).join('')).join('');
 const e=document.createElement('div');e.setAttribute('aria-hidden','true');e.style.cssText='position:absolute;width:0;height:0;overflow:hidden';e.innerHTML=`<svg width="0" height="0"><defs>${h}</defs><g id="muMess" style="stroke:none"></g></svg>`;document.body.appendChild(e)}
const szOf=(w,h)=>{const m=Math.sqrt(w*h);return m<34?4:m<62?0:m<120?1:m<330?2:3};

/* ---------- Welche Farbe ist die Hauptfarbe? Die mit der größten Fläche. ---------- */
const full=c=>(c.length===4?'#'+[...c.slice(1)].map(q=>q+q).join(''):c).toLowerCase(),HL={},hl=c=>HL[c]??=h2l(c),sat=q=>q[1]*(1-Math.abs(2*q[2]-1));
const same=(c,m)=>{const q=hl(c),D=hl(m);if(c===m)return true;if(q[2]<.2)return false;const g=sat(q)<.14;return sat(D)<.14?g&&Math.abs(q[2]-D[2])<.3:!g&&Math.abs((q[0]-D[0]+540)%360-180)<=32&&sat(q)-sat(D)<.24};
const mess=s=>{const m=document.getElementById('muMess');m.innerHTML=s;return m};
const mainC=new Map(),SOFT=new Set(); /* SOFT: ganz durchscheinende Sachen wie Pfützen */
function mainOf(key,svg){
 if(mainC.has(key))return mainC.get(key);
 const m=mess(svg),A={};let soft=false;
 const count=all=>m.querySelectorAll('rect,circle,ellipse,path,polygon').forEach(e=>{const f=e.getAttribute('fill');if(!f||f[0]!=='#'||e.closest('defs,clipPath,mask')||(!all&&e.closest('[opacity]')))return;let a=0;try{const b=e.getBBox(),t=e.getCTM();a=b.width*b.height*(t?Math.abs(t.a*t.d-t.b*t.c):1)}catch(_){}const c=full(f);A[c]=(A[c]||0)+a});
 count(false);if(!Object.keys(A).length){count(true);soft=Object.keys(A).length>0}
 m.innerHTML='';const L=Object.keys(A);let best=null,bv=0;
 L.forEach(c=>{if(hl(c)[2]<.2)return;let v=A[c]*.01;L.forEach(d=>{if(same(d,c))v+=A[d]});if(v>bv){bv=v;best=c}});
 if(!best)best=L.sort((a,b)=>A[b]-A[a])[0]||null;
 if(soft)SOFT.add(key);mainC.set(key,best);return best;
}
/* ---------- Anmalen ---------- */
const cache=new Map();
function paint(svg,key,o,w,h){
 if(!svg||(!o.d&&!o.fa))return svg;const D=BY[o.d],ck=(o.d||'')+(o.fa||'')+svg;if(cache.has(ck))return cache.get(ck);if(cache.size>600)cache.clear();
 const to=o.fa||D[2],T=h2l(to),m=mainOf(key,svg),soft=SOFT.has(key),M=m&&hl(m),pat=D&&`url(#dz-${o.d}-${szOf(w,h)})`;
 const conv=c0=>{const c=full(c0);if(!m||!same(c,m))return null;return l2h(T[0],T[1],Math.max(.06,Math.min(.985,T[2]+(hl(c)[2]-M[2])*.8)))};
 const out=svg.replace(/<(rect|circle|ellipse|path|polygon|line)\b[^>]*>/g,(t,tag)=>{
  const op=/ opacity="/.test(t),fm=t.match(/ fill="(#[0-9a-fA-F]{3,6})"/),st=t.match(/stroke:(#[0-9a-fA-F]{3,6})/);
  if(!m){/* nur Linien (Vögel, Netze, Leinen) */
   if(fm||op)return t;if(st)return t.replace(st[0],'stroke:'+to)+(D?t.replace(st[0],'stroke:'+pat):'');
   if(/ fill="none"/.test(t)&&!/ style="/.test(t))return t.replace(/<\w+/,q=>q+` style="stroke:${to}"`)+(D?t.replace(/<\w+/,q=>q+` style="stroke:${pat}"`):'');return t}
  if(op&&!soft)return t;let u=t;
  if(st){const c=conv(st[1]);if(c)u=u.replace(st[0],'stroke:'+c)}
  if(!fm)return u;const c=conv(fm[1]);if(!c)return u;u=u.replace(fm[0],` fill="${c}"`);
  if(!D||!t.endsWith('/>'))return u;
  return u+t.replace(fm[0],` fill="${pat}"`).replace(/ class="[^"]*"/g,'').replace(/ style="[^"]*"/g,'').replace('<'+tag,`<${tag} class="n"`);
 });
 cache.set(ck,out);return out;
}

/* ---------- Andere Formen ---------- */
const FA={Angel:'angel',Rettungsring:'rettungsring',Segelboot:'boot',Schiffswrack:'boot',Flugzeug:'flieger',Papierflieger:'flieger',Adler:'adler',Spiegel:'spiegel','Runder Spiegel':'spiegel',Uhr:'uhr',Bücher:'buchreihe',Vase:'vase',Blumenvase:'vase',Teddy:'teddy',Teppich:'teppich','Runder Teppich':'teppich',Kasse:'kasse',Hut:'hut',Mütze:'hut',Schal:'schal',Schuh:'w_schuhe',Katze:'katze',Vogel:'vogel',Luftballon:'ballon',Ball:'ball',Globus:'globus',Gitarre:'gitarre',Ukulele:'gitarre',Geige:'gitarre',Trommel:'trommel',Mikrofon:'mikrofon',Radio:'radio',Nachttisch:'nachttisch',Staffelei:'staffelei',Teleskop:'teleskop',Discokugel:'disco',Lichterkette:'lichterkette',Wimpelkette:'wimpel',Girlande:'wimpel',Sonnenschirm:'sonnenschirm',Laterne:'laterne',Vogelhaus:'vogelhaus',Pilz:'pilz',Apfel:'apfel',Birne:'birne',Banane:'banane',Brot:'brot',Brötchen:'croissant',Brezel:'brezel',Milch:'w_milch',Joghurt:'w_joghurt',Saft:'saft',Koffer:'w_koffer',Schulranzen:'schulranzen',Rucksack:'schulranzen',Karton:'karton',Kiste:'karton',Paket:'karton',Schachtel:'karton',Schuhkarton:'w_schuhkarton',Farbdose:'w_farbdose',Bilderrahmen:'rahmen',Socke:'socke',Hose:'hose',Hemd:'shirt',Törtchen:'muffin',Cupcake:'muffin',Hase:'hase',Hamster:'hamster',Eule:'eule',Buch:'buch',Bauklötze:'kloetze',Spielzeugauto:'spielauto',Mülltonne:'muelleimer',Leitkegel:'pylone',Schatztruhe:'truhe',Tropf:'infusion',Kratzsäule:'katzenbaum',Futternapf:'napf',Wassernapf:'napf',Computer:'laptop',Kissen:'',Korb:'waeschekorb',Marmelade:'w_aufstrich',Ketchup:'w_sosse',Tasche:'tuete',Tasse:'kakao',Becher:'kakao',Kochtopf:'',Seife:'w_bad',Shampoo:'w_bad',Käse:'w_kaese',Möhre:'karotte',Lampe:'haengelampe',Lampion:'haengelampe',Wandlampe:'haengelampe',Kleiderstange:'kleiderstaender',Schneiderpuppe:'schaufensterpuppe',Baumkübel:'topfpflanze',Aquarium:'aquarium',Hundehütte:'',Schildkröte:'schildkroete',Kreidetafel:'',Klopapier:'w_papier',Küchenrolle:'w_papier',Taschentücher:'w_papier',Blechdose:'w_dose',Dose:'w_dose',Flasche:'w_wasser',Sprühflasche:'w_putzen','Erste-Hilfe-Koffer':'arztkoffer',Warmhalteschale:'',Schirmständer:'',Blume:'blumen',Tulpe:'blumen'};
const famOfName=n=>FAM[FA[n]]||null;
function arts(it){
 if(!it.prop||it.z||it.fg||SEAT[it.id])return[];const s=it.svg;if(/ data-[pxt]="/.test(s))return[];
 if(PROPS[it.room].some(id=>ITEM[id].par===it.idx))return[];
 const own='@'+it.room+'/'+it.key,l=(ARTN[it.name]||[]).filter(id=>id!==own),f=famOfName(it.name);
 const gut=(id,m)=>{const q=ITEM[id],a=q.w/q.h/(it.w/it.h),z=Math.min(it.w*1.3/q.w,it.h*1.12/q.h);return a<m&&a>1/m&&z<2.4},r=l.concat(f?f.ids:[]).filter(id=>gut(id,2.4));
 /* dazu verwandte Sachen; passt zu wenig in den Platz, darf die Form stärker abweichen */
 const v=verwandt(it.name).filter(id=>!r.includes(id));let e=v.filter(id=>gut(id,2.4));if(r.length+e.length<12)e=e.concat(v.filter(id=>!e.includes(id)&&gut(id,14)));
 return r.concat(e).slice(0,Math.max(r.length,48));
}
/* eine andere Form an die Stelle des Dings setzen: gleich groß, Sachen am Boden unten, hängende oben oder mittig */
const boxC={};
const boxOf=id=>boxC[id]??=(()=>{const m=mess(ITEM[id].svg);let b;try{b=m.getBBox();b={x:b.x,y:b.y,w:b.width,h:b.height}}catch(_){b=null}m.innerHTML='';return b&&b.w>1&&b.h>1?b:{x:-ITEM[id].w/2,y:-ITEM[id].h,w:ITEM[id].w,h:ITEM[id].h}})();
function form(it,v){
 const q=ITEM[v];if(!q)return it.svg;const b=boxOf(v),z=Math.min(it.w*1.3/b.w,it.h*1.12/b.h),top=it.hang&&it.hy-it.h<CT+30;
 const y=top?-it.h-b.y*z:it.hang?-it.h/2-(b.y+b.h/2)*z:-(b.y+b.h)*z;
 return`<g class="${q.prop?'bgs':'spr'}" transform="translate(${f1(-(b.x+b.w/2)*z)} ${f1(y)}) scale(${z.toFixed(3)})">${q.svg}</g>`;
}
/* fertiges Bild eines gemalten Dings: s = sein eigenes Bild */
function prop(o,it,s,l){
 if(o.v&&ITEM[o.v]){if(l==='b'||l==='f')return s;return paint(form(it,o.v),o.v,o,it.w,it.h)}
 return paint(s,o.r+(/ data-[px]="/.test(it.svg)?JSON.stringify(S.fix||0):''),o,it.w,it.h);
}
const item=(o,it,s)=>paint(s,it.dyn?s:o.r,o,it.w,it.h);

/* ---------- Aussuchen ---------- */
const pic=(it,s,cls)=>`<svg viewBox="${view(it.w,it.h)}" aria-hidden="true"><g class="${cls}">${s}</g></svg>`;
function html(o){
 const it=ITEM[o.r],pr=!!it.prop,cls=linie(it),A=pr?arts(it):[];let h='';
 const show=x=>{const q=Object.assign({r:o.r},x);return pr?prop(q,it,it.svg):item(q,it,it.dyn?it.dyn(o):it.svg)};
 if(A.length)h+=`<div class="opt"><b>Form</b></div><div class="pgrid sm">${['',...A].map(v=>{const own=!v||v[0]==='@'||owned('i',v),n=!v?'Wie am Anfang':v[0]==='@'?it.name:ITEM[v].name;
  return`<button class="tile dz${own?'':' lock'}${(o.v||'')===v?' cur':''}" data-dv="${v}" aria-label="${n}">${own?'':Lern.schild('i',v)}${pic(it,show({v}),cls)}<span>${n}</span></button>`}).join('')}</div>`;
 h+=`<div class="opt"><b>Design</b><small class="fpr">neues Muster ${starIcon}${Lern.MUSTER}</small></div><div class="pgrid sm">${[['','Ohne Muster'],...DZ].map(([d,n])=>`<button class="tile dz${Lern.hatFarbe(o.r,'d',d)?'':' lock'}${(o.d||'')===d?' cur':''}" data-dz="${d}" aria-label="${n}">${pic(it,show({v:o.v,d,fa:d?undefined:o.fa}),cls)}<span>${n}</span></button>`).join('')}</div>`;
 h+=`<div class="opt"><b>${o.d?'Farbe vom Muster':'Farbe'}</b><small class="fpr">neue Farbe ${starIcon}${Lern.FARBE}</small><div class="sw"><button class="orig" data-fa="" aria-label="Farbe wie am Anfang" aria-pressed="${!o.fa}">${ICO.reset}</button>${FARB.map(([c,n])=>`<button class="${Lern.hatFarbe(o.r,'fa',c)?'':'zu'}" data-fa="${c}" style="background:${c}" aria-label="${n}" aria-pressed="${o.fa===c}"></button>`).join('')}</div></div>`;
 return h;
}
function click(e){
 const o=scene()[sel];if(!o||o.k!=='i'||o.p)return false;const b=e.target.closest('[data-dz],[data-dv],[data-fa]');if(!b)return false;const D=b.dataset;
 const put=(k,v)=>{if(v)o[k]=v;else delete o[k]};
 const done=()=>{if(D.dz)S.flags['dz:'+D.dz]=1;if(D.fa)S.flags.farbe=1;if(D.dv)S.flags.form=1;pickAnim=true;snd('swap');const st=$('pBody').scrollTop;renderObjs();renderPanel();$('pBody').scrollTop=st;save()};
 {const a='dz'in D?'d':'fa'in D?'fa':'',v=a==='d'?D.dz:D.fa;if(a&&!Lern.hatFarbe(o.r,a,v)){
  const it=ITEM[o.r],pr=!!it.prop,q=Object.assign({r:o.r},a==='d'?{v:o.v,d:v}:{v:o.v,d:o.d,fa:v}),bild=pic(it,pr?prop(q,it,it.svg):item(q,it,it.dyn?it.dyn(o):it.svg),linie(it)),n=a==='d'?'Muster: '+DZ.find(z=>z[0]===v)[1]:'Farbe: '+(FARB.find(z=>z[0]===v)||[0,'neu'])[1];
  Lern.farbe(o,a,v,n,bild,()=>{if(!scene().includes(o))return;put(a,v);if(a==='d')delete o.fa;done()});return true}}
 if('dz'in D){put('d',D.dz);if(D.dz)delete o.fa}
 else if('dv'in D){const v=D.dv;if(v&&v[0]!=='@'&&!owned('i',v)){openLock('i',v,()=>{closeModal();put('v',v);done()});return true}put('v',v)}
 else put('fa',D.fa);
 done();return true;
}
return{FA,DZ,paint,prop,item,html,click,arts,mainOf,n:DZ.length+1};
})();
