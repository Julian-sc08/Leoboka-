/* Katalog: alles, was von Anfang an in den Räumen ist, gibt es auch als eigenes Möbelstück im Menü (kostenlos, so oft man will).
   Kennung 'k:raum/Name3' = ein neues Exemplar des Dings '@raum/Name3'. Das Bild kommt aus dem unveränderten Raum. */
const KATG={},KATF=[];
/* Bilder eines Raums so, wie er ganz am Anfang aussieht (ohne die Änderungen im Spielstand) */
const REIN={};
function reinRaum(r){
 if(REIN[r])return REIN[r];const alt=S,a=_artC[r],o=_obsC[r],m={};
 try{S=Object.assign({},S||{},{wand:{},pics:{},fix:{},tafel:{}});delete _obsC[r];
  obsOf(r).forEach(q=>m[q.key]={svg:q.svg,back:q.back||''})}
 finally{S=alt;if(a)_artC[r]=a;else delete _artC[r];if(o)_obsC[r]=o;else delete _obsC[r]}
 return REIN[r]=m;
}
const katRein=s=>s.replace(/ class="(?:tfl|pic|fix)"/g,'').replace(/ data-[a-z]+="[^"]*"/g,'');
class KatDing{
 _w(k){const q=reinRaum(this.room)[this.key];return q&&q[k]?`<g transform="translate(${-this.ax} ${-this.hy})">${katRein(q[k])}</g>`:''}
 get svg(){return this._s??=this._w('back')+this._w('svg')}
}
class KatPit extends KatDing{get svgB(){return this._b??=this._w('back')}get svgF(){return this._f??=this._w('svg')}}
KATL.forEach(([g,n,ic,zeilen])=>{const fams=KATG[g]={n,ic,l:[]};
 zeilen.split('\n').forEach(z=>{const[name,l]=z.split('='),ids=[];
  l.split(' ').forEach(q=>{const[r,nr]=q.split('/'),src=ITEM['@'+r+'/'+name+nr];if(!src)return;
   const id='k:'+r+'/'+name+nr,it=Object.assign(src.fg&&src.fg.length&&ROOMF[r]&&src instanceof DingPit?new KatPit():new KatDing(),
    {id,name,cat:'k',kat:1,price:0,noShop:1,noSh:1,room:r,key:src.key,ax:src.ax,hy:src.hy,w:src.w,h:src.h,flat:src.flat,hang:src.hang,fam:'k:'+name});
   ['z','c','shelves','inR'].forEach(k=>{if(src[k])it[k]=src[k]});
   if(src.fg&&!src.inR&&src.fg[4])it.sf=[src.fg[0],src.fg[1],-src.fg[2],src.fg[3]];
   if(SEAT['@'+r+'/'+src.key])SEAT[id]=SEAT['@'+r+'/'+src.key];
   ITEM[id]=it;ids.push(id)});
  if(ids.length){FAM['k:'+name]={key:'k:'+name,name,ids,cat:'k'};fams.l.push('k:'+name);KATF.push('k:'+name)}})});
/* Tafeln aus den Räumen: jede neue Tafel hat ihre eigenen Striche */
['Tafel','Kreidetafel'].forEach(n=>FAM['k:'+n]&&FAM['k:'+n].ids.forEach(id=>{const it=ITEM[id];
 Object.defineProperty(it,'board',{configurable:true,get(){
  const q=reinRaum(this.room)[this.key],t=q&&(q.svg.match(/class="tfl" data-t="([^"]+)"/)||[])[1],P=t&&TAFP[t],b=P?[P.x-this.ax,P.y-this.hy,P.w,P.h]:null;
  if(P)this.bbg=P.bg;Object.defineProperty(this,'board',{value:b});return b}})}));

/* ---------- Fotoketten: jede Klammer hält ein Foto oder ein Bild ---------- */
{const ids=[],stil=[
  ['bunt','Bunte Fotokette',5,'polar','#8a5a3b',['#ff8fa3','#f2d15c','#8cc96b','#7cc3f0','#c9a8f2']],
  ['drei','Kleine Fotokette',3,'polar','#9aa3ad',['#e8b93a','#e8b93a','#e8b93a']],
  ['licht','Fotokette mit Lichtern',5,'polar','#4b5060',['#f7f2e8','#f7f2e8','#f7f2e8','#f7f2e8','#f7f2e8']],
  ['holz','Fotokette mit Holzrahmen',4,'holz','#a5683f',['#a5683f','#8a5a3b','#a5683f','#8a5a3b']],
  ['herz','Fotokette mit Herzen',4,'polar','#e07aa5',['#ff6f91','#ff6f91','#ff6f91','#ff6f91']],
  ['pastell','Pastell-Fotokette',6,'farbe','#9b7ad8',['#ffc4d3','#ffe9a8','#c3efa5','#aef3ea','#c5e6ff','#dccbff']],
  ['strick','Fotoleiter',3,'leiter','#a5683f',['#e05a47','#f2a65a','#4fa3e0']]];
 stil.forEach(([k,name,n,art,seil,col])=>{const id='k:fotokette_'+k,W=art==='leiter'?130:n*92+30,H=art==='leiter'?n*112+20:150,fw=[];let s='';
  const bild=(x,y,rot,c,i)=>{const w=68,h=80,rand=art==='holz'?c:art==='farbe'?c:'#fff',fh=art==='holz'?h-16:h-26;
   s+=`<g transform="translate(${x} ${y}) rotate(${rot})">${R(-w/2,0,w,h,rand,art==='holz'?5:3)}${R(-w/2+8,8,w-16,fh,['#bfe3f0','#ffe9a8','#d4efdc','#fbd8e0','#e2d5f4','#ffd6bd'][i%6],2,N)}${k==='herz'?P(HEART(0,0,10),c):art==='holz'?C(0,2,4,'#e8b93a'):R(-5,-9,10,18,art==='farbe'?'#fff':c,2)}</g>`;
   fw.push([-w/2+8,8,w-16,fh,rot,x,y])};
  if(art==='leiter'){s+=CL(`M-40 ${-H}V-6M40 ${-H}V-6`,seil,4);for(let i=0;i<n;i++){const y=-H+10+i*112;s+=R(-60,y,120,8,'#c98a52',4);bild(0,y+12,0,col[i],i)}}
  else{const x1=-W/2+4,x2=W/2-4,yy=t=>-H+8+4*26*t*(1-t);s+=CL(`M${x1} ${-H+8}Q0 ${-H+60} ${x2} ${-H+8}`,seil,4)+C(x1,-H+8,5,'#e8b93a')+C(x2,-H+8,5,'#e8b93a');
   if(k==='licht')for(let i=0;i<=n;i++){const t=(i+.04)/(n+.08)*.96+.02;s+=C(+f1(x1+(x2-x1)*t),+f1(yy(t)+9),7,['#ffe066','#ff8fa3','#8fd0f5'][i%3])}
   for(let i=0;i<n;i++){const t=(i+.5)/n;bild(+f1(x1+(x2-x1)*t),+f1(yy(t)+4),i%2?4:-4,col[i],i)}}
  ITEM[id]={id,name,cat:'k',kat:1,price:0,noShop:1,noSh:1,w:W,h:H,hang:true,flat:false,svg:s,fam:'k:Fotokette',fw};ids.push(id)});
 FAM['k:Fotokette']={key:'k:Fotokette',name:'Fotokette',ids,cat:'k'};KATG.bild.l.unshift('k:Fotokette');KATF.unshift('k:Fotokette')}

/* ---------- Eigene Fotos: liegen getrennt vom Spielstand, für alle Spielstände zusammen ---------- */
const Fotos=(()=>{
 const MAX=20,OK=/^data:image\/(?:jpeg|png|webp);base64,[A-Za-z0-9+/=]+$/;let D={t:0,l:{},weg:[]};
 const box=document.createElement('div');box.setAttribute('aria-hidden','true');box.style.cssText='position:absolute;width:0;height:0;overflow:hidden';document.body.appendChild(box);
 const ids=()=>Object.keys(D.l).filter(k=>/^[a-z0-9]+$/.test(k)&&D.l[k]&&OK.test(D.l[k].u));
 function malen(){box.innerHTML=`<svg width="0" height="0"><defs>${ids().map(k=>{const{u,w,h}=D.l[k],a=+w||100,b=+h||100;return`<symbol id="ph-${k}" viewBox="0 0 ${a} ${b}" preserveAspectRatio="xMidYMid slice"><image width="${a}" height="${b}" href="${u}"/></symbol>`}).join('')}</defs></svg>`}
 const norm=d=>({t:d&&d.t||0,l:Object.assign({},d&&d.l),weg:(d&&d.weg||[]).slice(-200)});
 /* zwei Geräte: alle Fotos behalten, gelöschte bleiben gelöscht */
 function misch(a,b){a=norm(a);b=norm(b);const weg=[...new Set([...a.weg,...b.weg])],l=Object.assign({},b.l,a.l);weg.forEach(k=>delete l[k]);return{t:Math.max(a.t,b.t),l,weg}}
 function laden(){D=norm(lget(LK.fotos));malen()}
 function sichern(){D.t=Date.now();lset(LK.fotos,D);malen();Sync.mark('fotos')}
 const lesen=f=>new Promise((ok,no)=>{const r=new FileReader();r.onload=()=>{const im=new Image();im.onload=()=>ok(im);im.onerror=no;im.src=r.result};r.onerror=no;r.readAsDataURL(f)});
 async function neu(file){
  if(ids().length>=MAX){toast(`Es passen ${MAX} Fotos hinein. Lösche erst eins mit dem kleinen x.`,3200);return null}
  let im;try{im=await lesen(file)}catch(e){toast('Dieses Bild kann ich nicht öffnen.',2600);return null}
  let g=260,u='',w,h;for(let q=.74;;){const z=Math.min(1,g/Math.max(im.naturalWidth,im.naturalHeight));w=Math.max(1,Math.round(im.naturalWidth*z));h=Math.max(1,Math.round(im.naturalHeight*z));
   const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,w,h);x.drawImage(im,0,0,w,h);u=c.toDataURL('image/jpeg',q);
   if(u.length<=11000||g<90)break;if(q>.55)q-=.08;else{g*=.85;q=.7}}
  const k='p'+Date.now().toString(36)+Math.floor(Math.random()*1296).toString(36);D.l[k]={u,w,h};sichern();
  if(!lget(LK.fotos)?.l?.[k])toast('Der Speicher ist voll. Das Foto ist nur bis zum Schließen da.',3400);
  return k}
 function weg(k){delete D.l[k];D.weg.push(k);sichern()}
 return{ids,laden,neu,weg,misch,hat:k=>!!D.l[k],MAX}})();

/* ---------- Bilderrahmen: Wo ist das Fenster für das Foto? ---------- */
const FOTON=new Set(['Foto','Bilderrahmen','Bild','Kinderbild','Tierfoto','Kunstbild','Poster','Tierposter']);
const fotoDing=it=>!!it&&(!!it.fw||((it.prop||it.kat)&&FOTON.has(it.name))||it.fam==='bild'||it.fam==='rahmen');
const fotoFenster=(()=>{const C_={};return id=>C_[id]??=(()=>{
 const it=ITEM[id];if(it.fw)return it.fw.map(([x,y,w,h,r,tx,ty])=>({x,y,w,h,m:`translate(${tx} ${ty}) rotate(${r})`}));
 const g=document.getElementById('muMess');g.innerHTML=it.prop?`<g>${it.svg}</g>`:it.svg;const L=[];
 g.querySelectorAll('rect,circle,ellipse').forEach(e=>{if(e.closest('defs,clipPath,mask')||e.classList.contains('hit')||e.getAttribute('fill')==='none')return;let b,t;try{b=e.getBBox();t=g.getCTM().inverse().multiply(e.getCTM())}catch(_){return}
  if(b.width<4||b.height<4)return;L.push({x:b.x,y:b.y,w:b.width,h:b.height,m:`matrix(${[t.a,t.b,t.c,t.d,t.e,t.f].map(v=>+v.toFixed(4)).join(' ')})`,rund:e.tagName!=='rect',f:b.width*b.height*Math.abs(t.a*t.d-t.b*t.c),cx:t.a*(b.x+b.width/2)+t.c*(b.y+b.height/2)+t.e,cy:t.b*(b.x+b.width/2)+t.d*(b.y+b.height/2)+t.f})});
 g.innerHTML='';if(!L.length)return[];
 const o=L.reduce((a,b)=>b.f>a.f?b:a),zw=Math.sqrt(o.f)*.2,inn=L.filter(q=>q!==o&&q.f>=o.f*.24&&q.f<=o.f*.93&&Math.abs(q.cx-o.cx)<zw&&Math.abs(q.cy-o.cy)<zw).sort((a,b)=>b.f-a.f);
 /* mehrere Leisten ineinander: das innerste Feld, das noch groß genug ist */
 let k=inn[0];for(const q of inn)if(k&&q.f<k.f&&q.f>k.f*.62&&q.rund===k.rund&&Math.abs(q.cx-k.cx)<4&&Math.abs(q.cy-k.cy)<6)k=q;
 if(!k){const d=Math.min(o.w,o.h)*.09;k=Object.assign({},o,{x:o.x+d,y:o.y+d,w:o.w-2*d,h:o.h-2*d})}
 return[k]})()})();
let _fcn=0;
/* Fotos und Bilder, die jemand in ein Ding gesteckt hat: o.ft = {Platz: 'f:Foto' oder 'm:Motiv'} */
function fotoLage(o){
 if(!o.ft||o.v)return'';const it=ITEM[o.r];if(!fotoDing(it))return'';
 return fotoFenster(o.r).map((w,k)=>{const v=o.ft[k];if(!v)return'';const a=v.slice(2);let s;
  if(v[0]==='f'){if(!Fotos.hat(a))return'';s=`<use class="n" href="#ph-${a}" x="${f1(w.x)}" y="${f1(w.y)}" width="${f1(w.w)}" height="${f1(w.h)}"/>`}
  else if(v[0]==='b'){s=typeof Fotobox!=='undefined'?Fotobox.svg(a,w):'';if(!s)return''}
  else if(MOTS.includes(a))s=R(+f1(w.x),+f1(w.y),+f1(w.w),+f1(w.h),DET._pb[a]||'#fff8ec',0,N)+`<g transform="translate(${f1(w.x+w.w/2)} ${f1(w.y+w.h/2)})">${DET._mot(a,w.w/2,w.h/2)}</g>`;
  else return'';
  /* gespiegelte Sachen: das Foto selbst bleibt richtig herum */
  if(o.f<0)s=`<g transform="translate(${f1(2*w.x+w.w)} 0) scale(-1 1)">${s}</g>`;
  const c='fcl'+(_fcn=(_fcn+1)%1e6);
  return`<g transform="${w.m}"><clipPath id="${c}">${w.rund?`<ellipse cx="${f1(w.x+w.w/2)}" cy="${f1(w.y+w.h/2)}" rx="${f1(w.w/2)}" ry="${f1(w.h/2)}"/>`:`<rect x="${f1(w.x)}" y="${f1(w.y)}" width="${f1(w.w)}" height="${f1(w.h)}"/>`}</clipPath><g clip-path="url(#${c})">${s}</g></g>`}).join('');
}
let FPL=0; /* gewählter Platz an der Fotokette */
function fotoHtml(o){
 const it=ITEM[o.r];if(!fotoDing(it)||o.v)return'';const w=fotoFenster(o.r);if(!w.length)return'';if(FPL>=w.length)FPL=0;const cur=(o.ft||{})[FPL]||'';
 const t=(v,n,s,x='')=>`<div class="fow"><button class="tile pat${cur===v?' cur':''}" data-fo="${v}" aria-label="${n}">${s}</button>${x}</div>`;
 return`<div class="opt"><b>${w.length>1?'Welches Foto tauschen?':'Foto oder Bild'}</b></div>${w.length>1?`<div class="chips">${w.map((_,k)=>`<button class="chip${k===FPL?' on':''}" data-fpl="${k}" aria-pressed="${k===FPL}">${k+1}</button>`).join('')}</div>`:''}
 <div class="pgrid sm"><div class="fow"><button class="tile pat fneu" data-fneu="1"><svg viewBox="0 0 100 100" aria-hidden="true"><rect x="14" y="30" width="72" height="50" rx="9" fill="#8df3e3" stroke="#3b2622" stroke-width="5"/><path d="M36 30l6-11h16l6 11" fill="#8df3e3" stroke="#3b2622" stroke-width="5" stroke-linejoin="round"/><circle cx="50" cy="55" r="15" fill="#fff" stroke="#3b2622" stroke-width="5"/></svg><span>Eigenes Foto</span></button></div>`
  +(typeof Fotobox!=='undefined'?Fotobox.kachel(t):'')
  +Fotos.ids().map((k,i)=>t('f:'+k,'Eigenes Foto '+(i+1),`<svg viewBox="0 0 100 100" aria-hidden="true"><use href="#ph-${k}" width="100" height="100"/></svg>`,`<button class="fx" data-fweg="${k}" aria-label="Foto ${i+1} löschen">×</button>`)).join('')
  +t('','Wie am Anfang',`<svg viewBox="-12 -12 48 48" aria-hidden="true" style="color:#1d2b2a">${ICO.reset.replace('<svg ','<svg width="24" height="24" ')}</svg>`)
  +MOTS.map(m=>t('m:'+m,'Bild '+m,`<svg viewBox="-50 -50 100 100" aria-hidden="true"><rect x="-50" y="-50" width="100" height="100" fill="${DET._pb[m]||'#fff8ec'}"/>${DET._mot(m,42,42)}</svg>`)).join('')+'</div>';
}
function fotoClick(e){
 const o=scene()[sel];if(!o||o.k!=='i')return false;const b=e.target.closest('[data-fo],[data-fpl],[data-fneu],[data-fweg]');if(!b)return false;const D=b.dataset;
 const neu=()=>{const st=$('pBody').scrollTop;renderObjs();if(pMode==='swap')renderPanel();$('pBody').scrollTop=st;save()};
 const setz=(q,k,v)=>{const f=Object.assign({},q.ft);if(v)f[k]=v;else delete f[k];if(Object.keys(f).length)q.ft=f;else delete q.ft};
 if(D.fpl){FPL=+D.fpl;const st=$('pBody').scrollTop;renderPanel();$('pBody').scrollTop=st;snd('pop')}
 else if(D.fweg){const k=D.fweg;openModal('<h2>Foto löschen?</h2><p>Das Foto verschwindet auch aus allen Rahmen und Fotoketten.</p><div class="chips sl-yn"><button class="btn go" id="foJa">Löschen</button><button class="btn alt" id="foNein">Behalten</button></div>');
  $('foJa').onclick=()=>{Fotos.weg(k);closeModal();neu();snd('flip')};$('foNein').onclick=()=>closeModal()}
 else if(D.fneu){const i=document.createElement('input');i.type='file';i.accept='image/*';i.style.display='none';i.id='foIn';document.body.appendChild(i);const platz=FPL,n=fotoFenster(o.r).length;
  i.onchange=async()=>{const f=i.files[0];i.remove();if(!f)return;const k=await Fotos.neu(f);if(!k)return;if(scene()&&scene().includes(o)){setz(o,platz,'f:'+k);if(n>1&&platz<n-1&&FPL===platz)FPL++}snd('swap');neu()};
  i.oncancel=()=>i.remove();i.click()}
 else{setz(o,FPL,D.fo);const n=fotoFenster(o.r).length;if(D.fo&&n>1&&FPL<n-1)FPL++;snd('swap');neu()}
 return true;
}

/* ---------- Bereich im Menü ---------- */
let KATQ='';
const katKopf=()=>`<div class="kstr" role="group" aria-label="Gruppen">${Object.entries(KATG).map(([k,g])=>`<button data-sub="${k}" class="${k===BSUB.alles&&!KATQ?'on':''}" aria-label="${g.n}" title="${g.n}" aria-pressed="${k===BSUB.alles&&!KATQ}">${mini('i',FAM['k:'+g.ic].ids[0])}</button>`).join('')}</div>`;
const katAbschnitt=(n,ids)=>`<section class="ksec"><h4>${n}${ids.length>1?`<i>${ids.length}</i>`:''}</h4><div class="igrid">${ids.map(id=>itTile('i',id,1)).join('')}</div></section>`;
const glatt=s=>s.toLowerCase().replace(/ä/g,'a').replace(/ö/g,'o').replace(/ü/g,'u').replace(/ß/g,'ss').replace(/[-\s]+/g,'');
/* „Vögel“, „Bäume“ und „Kerzen“ finden auch Vogel, Baum und Kerze */
const stamm=q=>[q,...['en','er','n','e','s'].filter(x=>q.length-x.length>=3&&q.endsWith(x)).map(x=>q.slice(0,-x.length))];
/* andere Wörter für dieselbe Sache */
const KATW={'Boot':'schiff segelboot camping','Flieger':'flugzeug','Schwimmweste':'camping','Skincare':'hautpflege kosmetik creme pflege beauty','Gesichtscreme':'creme hautcreme','Offene Creme':'gesichtscreme','Tuchmaske':'gesichtsmaske','Vitamin-Serum':'gesichtsserum','Seifenspender':'flüssigseife','Handcreme':'creme','Körperlotion':'creme bodylotion','Lippenpflege':'lippenstift labello','Föhn':'haartrockner fön','Handy':'telefon smartphone','Klapphandy':'telefon','Haare & Stylen':'schminke haarpflege','Schminktasche':'make-up schminke','Haushalt':'putzen','Lagerfeuer':'feuer camping','Zelt':'camping','Campingstuhl':'camping','Kühlbox':'camping','Angel':'camping angelrute fischen','Rettungsring':'camping schwimmring','Segelboot':'schiff segelschiff camping','Hemd':'t-shirt tshirt','Pflanze':'blumentopf topfpflanze','Laubbaum':'baum','Tanne':'tannenbaum baum','Palme':'baum','Vogel':'möwe','Adler':'vogel','Eule':'vogel','Ente':'vogel','Strauch':'busch','Bilderrahmen':'rahmen','Straßenlampe':'laterne strassenlaterne','Schaukelgestell':'schaukel spielplatz','Rutsche':'spielplatz','Uhr':'wanduhr','Hochhaus':'haus gebäude','Leitkegel':'pylone hütchen','Fotokette':'fotos bilderkette','Rauchmelder':'feuermelder','Fotoleine':'fotokette leine','Zettel':'post-it postit notiz','Papierhandtücher':'seifenspender spender','Desinfektion':'seifenspender spender','Lampe':'nachtlicht nachtlampe nachtlämpchen','Laterne':'nachtlicht','Regalbrett':'mini-regal wandregal','Sparschwein':'schwein','Marmelade':'marmeladenglas','Glas':'marmeladenglas','Buch':'bücher','Klopapier':'toilettenpapier','Messlatte':'größe messen','Hut':'hüte','Fläschchen':'seifenspender','Seife':'seifenspender','Bodenlicht':'nachtlicht'};
function katInhalt(){
 if(KATQ){const Q=stamm(glatt(KATQ)),l=[];if(!Q[0])return'';
  /* 0 = genau so, 1 = fängt so an, 2 = kommt darin vor, 3 = nur in einem anderen Wort dafür */
  const rang=(n,x)=>{const g=glatt(n),w=x?x.split(' ').map(glatt):[];return Math.min(9,...Q.map((q,i)=>g===q?0:w.includes(q)?.5:g.startsWith(q)?1+i*.01:g.includes(q)?2+i*.01:w.some(y=>y.includes(q))?3:9))};
  KATF.forEach(f=>{const F=FAM[f],r=rang(F.name,KATW[F.name]);if(r<9)l.push([F.name,F.ids,r])});
  FAML.forEach(F=>{const r=rang(F.name,KATW[F.name]),ids=F.ids.filter(id=>!ITEM[id].noShop&&(r<9||rang(ITEM[id].name,KATW[ITEM[id].name])<9));if(ids.length)l.push([F.name,ids,r<9?r:4])});
  const fg=Object.keys(CH).map(c=>[c,rang(CH[c].name+(/figur|mensch|kind/.test(glatt(KATQ))?' '+glatt(KATQ):''))]).filter(a=>a[1]<9).map(a=>a[0]);
  l.sort((a,b)=>a[2]-b[2]);
  if(fg.length&&(!l.length||l[0][2]>=1))return`<section class="ksec"><h4>Figuren</h4><div class="igrid">${fg.map(c=>itTile('c',c)).join('')}</div></section>`+l.slice(0,30).map(a=>katAbschnitt(a[0],a[1])).join('');
  return l.length?l.slice(0,40).map(a=>katAbschnitt(a[0],a[1])).join(''):'<p class="sub mid">Dazu gibt es nichts. Probier ein anderes Wort.</p>'}
 const g=KATG[BSUB.alles]||KATG.bild;return`<h3 class="kh">${g.n}</h3>`+g.l.map(f=>katAbschnitt(FAM[f].name,FAM[f].ids)).join('');
}
/* Das Suchfeld steht oben in jedem Reiter und sucht immer in allem */
const sucheFeld=()=>`<input class="ksuche" id="ksuche" type="search" placeholder="Alles suchen, z. B. Angel" aria-label="Sachen suchen" autocomplete="off" enterkeyhint="search">`;
const katHtml=()=>`${sucheFeld()}<div id="kliste">${KATQ||BERK==='alles'?katInhalt():gitter()}</div>`;
/* Bilder erst malen, wenn man hinscrollt */
let katIO=null;
function katMalen(){
 if(katIO)katIO.disconnect();const L=$('pBody').querySelectorAll('.tile[data-lz]');if(!L.length)return;
 katIO=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const t=e.target;katIO.unobserve(t);if(t.dataset.lz){delete t.dataset.lz;t.insertAdjacentHTML('afterbegin',mini('i',t.dataset.id))}}),{root:$('pBody'),rootMargin:'300px 0px'});
 L.forEach(t=>katIO.observe(t));
}
