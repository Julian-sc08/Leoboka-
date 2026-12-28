/* Leo Boka: Spielablauf, Speichern, Etagen, Inventar, Eltern-Code */
const $=i=>document.getElementById(i);

/* ---------- Spielstand ---------- */
function fresh(){
 return {v:2,gv:GV,t:0,id:Math.random().toString(36).slice(2,10),name:'',avatar:'mia',coins:80,snd:true,cur:'haus:eg',inW:true,cam:{'haus:eg':1600,welt:0},hint:0,
  own:{b:['haus'],f:['haus:eg'],c:Object.keys(CH).filter(k=>!CH[k].price),i:IT.filter(a=>!a[3]).map(a=>a[0]),w:[],t:[]},
  lern:{},fb:[],scenes:{},off:{},flags:{schlicht:1},tidy:{},wand:{},pics:{},fix:{},pocket:[],stats:{placed:0,dressed:0,bought:0,wins:0,swapped:0,tidied:0,shop:0,cakes:0,sit:0,hold:0,tasche:0,verdient:0},claimed:[]};
}
function fix(s){const d=fresh();if(!s||s.v!==2)return d;Neues.kenne(s);if(!s.fb)s.fb=Lern.altFarben(s);delete d.id;for(const k in d)if(k!=='gv'&&s[k]===undefined)s[k]=d[k];for(const k in d.own)s.own[k]??=d.own[k];for(const k in d.stats)s.stats[k]??=0;
 delete s.code;delete s.fails;delete s.lockUntil;
 /* Dinge, die diese Version nicht kennt, werden aufgehoben statt gelöscht und kommen später an ihren Platz zurück */
 const kennt=o=>o&&(o.k==='c'?CH[o.r]:ITEM[o.r]),unb=[];
 (s.unb||[]).forEach(u=>{if(kennt(u.o)&&s.scenes[u.f])s.scenes[u.f].push(u.o);else unb.push(u)});
 for(const k in s.scenes)s.scenes[k]=(s.scenes[k]||[]).filter(o=>kennt(o)||(o&&unb.push({f:k,o}),false));
 if(unb.length)s.unb=unb;else delete s.unb;
 schlichtAlt(s);
 s.pocket=(s.pocket||[]).filter(g=>g&&g.o&&(g.o.k==='c'?CH[g.o.r]:ITEM[g.o.r])).map(g=>(g.car=(g.car||[]).filter(o=>o&&(o.k==='c'?CH[o.r]:ITEM[o.r])),g));return s}
let S,SLOT=null,sel=-1,G=null;
let ELT=lget(LK.eltern)||{code:null,t:0},LOCK=lget(LK.sperre)||{fails:0,until:0};
/* soft = nur Kamera oder Etage gewechselt: wird gemerkt, zählt aber nicht als Änderung zum Abgleichen */
function save(soft){if(SLOT==null||!S)return;if(!soft){S.t=Date.now();if(!S.alt)S.gv=GV}lset(LK.slot(SLOT),packS());if(!soft)Sync.mark('slot'+SLOT)}
function setCode(v){ELT={code:v?hcode(v):null,t:Date.now()};lset(LK.eltern,ELT);Sync.mark('eltern')}

/* ---------- Besitz & Code ---------- */
const OWNK={b:'b',f:'f',c:'c',i:'i',w:'w',t:'t'};
const owned=(k,id)=>k==='i'&&ITEM[id]&&ITEM[id].kat?true:S.own[OWNK[k]].includes(id);
/* Dinge aus den Räumen sind mit etwas feineren Linien gemalt */
const linie=it=>it&&(it.prop||it.kat)?'bgs':'spr';
const give=(k,id)=>{if(!owned(k,id))S.own[OWNK[k]].push(id)};
const wardPrice=key=>{const[slot,v]=key.split(':');const e=WARD[slot].find(x=>x[0]===v);return e&&e[2]||0};
const wardName=key=>{const[slot,v]=key.split(':');return WARD[slot].find(x=>x[0]===v)[1]};
const hcode=s=>{let h=2166136261;for(const ch of'bunthausen:'+s+':ok'){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};

/* ---------- Kleine Helfer ---------- */
const view=(w,h)=>`${-w/2-10} ${-h-10} ${w+20} ${h+20}`;
const chCfg=inst=>{const c=Object.assign({},CH[inst.r],inst.o||{});return inst.lz?Leben.cfg(c,inst.lz):c};
const sizeOf=(t,id)=>{if(t==='c'){const z=chSize(id);return[320*z,460*z]}const i=ITEM[id];return[i.w,i.h]};
const miniC={};
const mini=(t,id)=>miniC[t+id]??=(()=>{const[w,h]=sizeOf(t,id);return`<svg viewBox="${view(w,h)}" aria-hidden="true"><g class="${t==='c'?'spr':linie(ITEM[id])}">${t==='c'?person(CH[id]):ITEM[id].svg}</g></svg>`})();
/* 3D-Möbel: links der Raummitte sieht man die rechte Seite, rechts davon die linke */
const itemVar=o=>{if(o.k!=='i')return 0;const it=ITEM[o.r];if(!it.svgL)return 0;const right=((o.x%1600)+1600)%1600<800;return(o.f>=0)===right?0:1};
const itemSvg=(o,l)=>{const s=Leben.bild(o,itemSvgO(o,l));return o.ft&&l!=='b'?s+fotoLage(o):s};
const itemSvgO=(o,l)=>{const it=ITEM[o.r];return it.prop?propSvg(o,l):o.d||o.fa?MU.item(o,it,itemSvg0(o,l)):itemSvg0(o,l)};
const itemSvg0=(o,l)=>{const it=ITEM[o.r],v=itemVar(o);
 if(it.dyn)return l==='b'||l==='f'?'':it.dyn(o);
 if(o.on&&it.svgBo)return l==='b'?(v?it.svgBLo:it.svgBo):l==='f'?(v?it.svgFLo:it.svgFo):(v?it.svgLo:it.svgo);
 return l==='b'?(v?it.svgBL:it.svgB):l==='f'?(v?it.svgFL:it.svgF):(v?it.svgL:it.svg)};
/* feste Kennung für Verbindungen (sitzt auf, hält in der Hand) */
const oid=o=>o.id||(o.id=TR.uid());
const byId=(sc,id)=>id?sc.findIndex(q=>q.id===id):-1;
const tf=o=>`translate(${o.x.toFixed(0)} ${o.y.toFixed(0)}) scale(${(o.f*o.s).toFixed(2)} ${o.s.toFixed(2)})`;
const scene=()=>S.scenes[S.cur];
const bldOf=key=>BMAP[key.split(':')[0]];
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const reduced=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
let AC,toastT;
function snd(type){
 if(S&&S.snd===false)return;
 try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();
  const notes={pop:[660],lift:[520,780],coin:[880,1175,1568],bad:[260,200],buy:[523,659,784,1046],flip:[520],ok:[700,940],door:[392,523,659],swap:[600,900,1200]}[type]||[600];
  notes.forEach((f,k)=>{const o=AC.createOscillator(),g=AC.createGain();o.type='triangle';o.frequency.value=f;const t=AC.currentTime+k*.07;g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.16,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.connect(g).connect(AC.destination);o.start(t);o.stop(t+.2)});
 }catch(e){}
}
function toast(html,ms=1600){const t=$('toast');t.innerHTML=html;t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),ms)}
function addCoins(n){S.coins+=n;S.stats.verdient=(S.stats.verdient||0)+n;renderCoins();save()}

/* ---------- Vollbild-Kamera ----------
   Die Spielfläche ist immer 1000 hoch; wie breit man sieht, hängt vom Bildschirm ab. */
const svg=$('stage'),GAME=$('game');
let camX=0,inW=false,wkDir=1,wkT,VW=1600,SPX=1;
const curW=()=>inW?WW:floorW(S.cur);
const camRange=()=>{const W=curW();return W>=VW?[0,W-VW]:[(W-VW)/2,(W-VW)/2]};
const svgPx=()=>svg.getBoundingClientRect().width||1;
const panelPx=()=>GAME.classList.contains('pon')&&!inW&&!GAME.classList.contains('pcol')&&!GAME.classList.contains('ghost')?$('panel').offsetWidth+14:0;
const visW=()=>VW*Math.max(.25,1-panelPx()/svgPx());
function fitStage(){const r=svg.getBoundingClientRect();if(r.width>0&&r.height>0){VW=1000*r.width/r.height;SPX=1000/r.height}if(S)setCam(camX);if(S&&typeof drawSpots==='function')drawSpots()}
function setCam(x,saveIt){
 const[a,b]=camRange(),old=camX;camX=clamp(x,a,b);
 svg.setAttribute('viewBox',`${camX.toFixed(1)} 0 ${VW.toFixed(1)} 1000`);
 S.cam[inW?'welt':S.cur]=Math.round(camX);renderDots();
 if(inW){Aussen.cam(camX,VW);moveWalker(camX-old)}
 if(saveIt)save(1);
}
function moveWalker(d){
 const g=$('wk');if(!g)return;
 if(d>.5)wkDir=1;else if(d<-.5)wkDir=-1;
 g.setAttribute('transform',`translate(${(camX+VW/2).toFixed(0)} ${GY+52}) scale(${wkDir*.36} .36)`);
 if(Math.abs(d)>.5){g.classList.add('walk');clearTimeout(wkT);wkT=setTimeout(()=>g.classList.remove('walk'),180)}
}
let anim=null;
function panTo(x){
 const[a,b]=camRange(),to=clamp(x,a,b),from=camX,t0=performance.now(),d=reduced()?1:380;
 cancelAnimationFrame(anim);
 const step=t=>{const k=Math.min(1,(t-t0)/d),e=1-Math.pow(1-k,3);setCam(from+(to-from)*e);if(k<1)anim=requestAnimationFrame(step);else save(1)};
 anim=requestAnimationFrame(step);
}

/* ---------- Etagen ---------- */
function enterFloor(key,quiet){
 if(MAT&&(MAT.s!==S||MAT.key!==key))dematerialize();
 inW=false;S.inW=false;GAME.classList.remove('inw');hudOrt();
 S.cur=key;S.flags['visit:'+key]=1;sel=-1;if(pMode==='swap'||pMode==='dress'||pMode==='pic'||pMode==='fix')closePanel();
 if(!S.scenes[key])S.scenes[key]=defOf(key).map(([k,r,x,y,f=1,s=1])=>({k,r,x,y,f,s}));
 if(MESS[key]&&(MESSNEU.has(key)||isVoll(key))&&!S.flags['mess:'+key]){S.flags['mess:'+key]=1;MESS[key].forEach(([k,r,x,y,f=1,s=1,m=0])=>S.scenes[key].push(m?{k,r,x,y,f,s,m:1}:{k,r,x,y,f,s}))}
 addStuff(key);materialize(key);restock(key);
 S.scenes[key].forEach((c,ci)=>{if(c.k==='c'&&c.sit&&TR.liegt(c,S.scenes[key]))snapSit(ci)});
 drawBg();Tag.himmel();
 renderObjs();
 wRoom=-1;setCam(S.cam[key]??0);
 const b=bldOf(key),f=floorOf(key);
 $('placeT').textContent=`${b.name} · ${f.name}`;
 renderLift();
 if(!quiet){snd('door');save(1)}
 const left=S.scenes[key].filter(o=>o.m).length;
 if(left&&!S.flags['messHint:'+key]){S.flags['messHint:'+key]=1;setTimeout(()=>toast('Hier ist es unordentlich! Zieh die Sachen in die Kiste, den Wäschekorb, den Papierkorb oder das Schuhregal.',3600),quiet?900:450)}
 else if(SHOP[key]&&!S.flags.shopIntro){S.flags.shopIntro=1;setTimeout(()=>toast(key.startsWith('mall')?'Willkommen im Einkaufszentrum! Nimm dir Sachen aus dem Regal und zieh sie zum Bezahlen auf die Kasse.':'Willkommen im Supermarkt! Nimm dir Sachen aus dem Regal, leg sie in den Einkaufswagen und löse an der Kasse ein paar Aufgaben.',4200),quiet?900:450)}
}
function drawBg(){Aussen.rand();$('bg').innerHTML=`<g class="bgs">${floorBg(S.cur)}</g>`;markPic();markFix();if(typeof drawSpots==='function')drawSpots()}
/* Was früher fest gemalt war, kommt einmal dazu; im Supermarkt werden die Regale gefüllt */
function addStuff(key){
 const sc=S.scenes[key];
 if(isVoll(key)&&ADD[key]&&!S.flags['add1:'+key]){S.flags['add1:'+key]=1;
  ADD[key].forEach(([k,r,x,y,f=1,s=1,m=0])=>{if(k==='i'&&!ITEM[r])return;const o={k,r,x,y,f,s};if(m)o.m=m;sc.push(o)})}
 if(isVoll(key)&&ADD2[key]&&!S.flags['add2:'+key]){S.flags['add2:'+key]=1;
  ADD2[key].forEach(([k,r,x,y,f=1,s=1])=>{if(k==='i'&&!ITEM[r])return;sc.push({k,r,x,y,f,s})})}
 const sh=SHOP[key];if(!sh)return;
 if(!S.flags['shop1:'+key]){S.flags['shop1:'+key]=1;
  (sh.clear||[]).forEach(([x1,x2,y1,y2])=>sc.forEach(o=>{if(!o.p&&o.x>x1&&o.x<x2&&o.y>y1&&o.y<y2)o.y=Math.min(990,y2+40)}))}
 if(sh.clear2&&!S.flags['shop2:'+key]){S.flags['shop2:'+key]=1;
  sh.clear2.forEach(([x1,x2,y1,y2])=>sc.forEach(o=>{if(!o.p&&o.x>x1&&o.x<x2&&o.y>y1&&o.y<y2)o.y=Math.min(990,y2+40)}))}
}
/* leere Plätze im Regal wieder auffüllen (nur wenn dort nichts mehr steht) */
function restock(key){
 const sh=SHOP[key],sc=S.scenes[key];if(!sh||!sc)return 0;let n=0;
 sh.list.forEach(([r],si)=>{if(sc.some(o=>o.sh===si))return;const h=shopPos(key,si);if(!h)return;const{x,y,s}=h;if(sc.some(o=>!propOf(o)&&Math.abs(o.x-x)<22&&Math.abs(o.y-y)<14))return;sc.push({k:'i',r,x,y,f:1,s,p:1,sh:si});n++});
 return n;
}
function renderLift(){
 const b=bldOf(S.cur),i=b.floors.findIndex(f=>f.key===S.cur);
 const up=b.floors[i+1],dn=b.floors[i-1];
 $('lift').innerHTML=`<button class="lb" id="lUp" ${up?'':'disabled'} aria-label="Eine Etage hoch">${up?(owned('f',up.key)?'':lockIcon):''}<svg viewBox="0 0 24 24"><path d="M5 15l7-7 7 7" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>
  <button class="lf" id="lHouse" aria-label="Alle Etagen">${b.floors.slice().reverse().map(f=>`<i class="${f.key===S.cur?'on':''}${owned('f',f.key)?'':' lo'}"></i>`).join('')}</button>
  <button class="lb" id="lDn" ${dn?'':'disabled'} aria-label="Eine Etage runter">${dn?(owned('f',dn.key)?'':lockIcon):''}<svg viewBox="0 0 24 24"><path d="M5 9l7 7 7-7" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
 $('lUp').onclick=()=>up&&goFloor(up.key);$('lDn').onclick=()=>dn&&goFloor(dn.key);$('lHouse').onclick=()=>openHouse(b.id);
}
function goFloor(key){if(owned('f',key))enterFloor(key);else openLock('f',key)}
function renderDots(){
 const[a,b]=camRange();$('panL').hidden=camX<=a+1;$('panR').hidden=camX>=b-1;
 if(inW){const mid=camX+VW/2;const SL=WL.slice().sort((a,b)=>a.x-b.x);let cur=0,best=1e9;SL.forEach((l,k)=>{const d=Math.abs(l.x+l.w/2-mid);if(d<best){best=d;cur=k}});
  $('dots').innerHTML=SL.map((l,k)=>`<button data-w="${l.id}" aria-label="${BMAP[l.id].name}" class="${k===cur?'on':''}"></button>`).join('');return}
 const n=floorOf(S.cur).rooms.length,cur=clamp(Math.floor((camX+visW()/2)/1600),0,n-1);
 if(pMode==='wand'&&cur!==wRoom&&Date.now()-wLock>700){wRoom=cur;renderPanel()}
 $('dots').innerHTML=n>1?floorOf(S.cur).rooms.map((r,k)=>`<button data-k="${k}" aria-label="Raum ${k+1}" class="${k===cur?'on':''}"></button>`).join(''):'';
}
$('dots').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.w){const l=WLM[b.dataset.w];panTo(l.x+l.w/2-VW/2)}else panTo(+b.dataset.k*1600+800-visW()/2)});
$('panL').onclick=()=>panTo(camX-visW()*.62);$('panR').onclick=()=>panTo(camX+visW()*.62);
svg.addEventListener('wheel',e=>{const d=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.shiftKey?e.deltaY:0;if(!d)return;e.preventDefault();cancelAnimationFrame(anim);setCam(camX+d*2)},{passive:false});

/* ---------- Anzeige der Sachen ---------- */
/* Vordergrund: Geländer und Zäune (fest), Theken (Dinge, pk = Nummer in der Szene) und die Glastür am Kühlregal */
const fgList=()=>{const sc=scene(),out=floorOf(S.cur).rooms.flatMap((r,k)=>(FG[r]||[]).filter(p=>p.wand||p.door).map(p=>Object.assign({ox:k*1600},p)));
 sc.forEach((q,i)=>{const it=propOf(q);if(!it||!it.fg)return;const[a,b,h,d,top]=it.fg,xa=q.x+q.f*q.s*a,xb=q.x+q.f*q.s*b;out.push({pk:i,ox:0,x1:Math.min(xa,xb),x2:Math.max(xa,xb),yb:q.y,yt:q.y-h*q.s,d:d*q.s,top})});
 return out.filter(p=>{if(!p.door)return true;const j=sc.findIndex(q=>q.r==='@markt/Kühlregal');p.host=j;return j>=0})};
const lay=o=>o.k==='i'?(Tiere.ist(o)?2:ITEM[o.r].flat?0:ITEM[o.r].hang?1:2):2;
/* Flächen zum Draufstellen (Tisch, Sofa) und Hineinlegen (Bett, Wanne) */
function zonesOf(sc){
 const zones=[];
 sc.forEach((p,i)=>{if(p.k!=='i')return;const it=ITEM[p.r];
  const mk=(a,b,y1,y2,t,nc)=>{const xa=p.x+p.f*p.s*a,xb=p.x+p.f*p.s*b;zones.push({i,t,nc,x1:Math.min(xa,xb),x2:Math.max(xa,xb),y1:p.y+y1*p.s,y2:p.y+y2*p.s})};
  if((it.prop||it.kat)&&it.c)zones.push({i,t:'st',a:it.w*it.h*p.s*p.s,x1:p.x-it.w*p.s/2,x2:p.x+it.w*p.s/2,y1:p.y-it.h*p.s,y2:p.y});
  if((it.prop||it.kat)&&it.z&&!it.hang&&it.z.length===1&&it.z[0][1]-it.z[0][0]>180){const z=it.z[0];mk(z[0]-it.ax,z[1]-it.ax,z[2]-it.hy-30,z[2]-it.hy+34,'on')}
  if(it.inR){const[a,b,y1,y2]=it.inR;mk(a,b,y1,y2,'in',!!(it.cab||it.shelves||it.bag))}
  if(it.sf){const[a,b,y0,d]=it.sf,w=A3*d;mk(a-w,b+w,y0-B3*d-8,y0+14,'on')}});
 return zones;
}
const inZ=(o,z)=>o.x>z.x1&&o.x<z.x2&&o.y>z.y1&&o.y<z.y2;
/* wer in der Hand gehalten wird oder sitzt, gehört zu Figur bzw. Sitz; Figuren passen nicht in Schränke und Tüten */
const inZo=(o,z)=>!o.hb&&!o.sit&&!(z.nc&&o.k==='c')&&inZ(o,z);
/* Tiefe: weiter hinten = früher gemalt; was auf oder in etwas steht, kommt danach */
function depthKeys(sc,fg,zones,par=[]){
 const home=sc.map(o=>atHome(o)),fp=[],at=sc.map(()=>-1),ix={};
 /* Dinge an ihrem Platz: hinter allem anderen, in der Reihenfolge, in der sie gemalt wurden */
 const k=sc.map((o,i)=>home[i]&&!ITEM[o.r].fg?ITEM[o.r].ord-1e5:lay(o)*1e5+o.y),onFg=sc.map(()=>false),pr=[];
 sc.forEach((o,i)=>{const it=propOf(o);if(it){ix[o.r]=i;pr.push(i)}});pr.sort((a,b)=>ITEM[sc[a].r].idx-ITEM[sc[b].r].idx);
 pr.forEach(i=>{const it=ITEM[sc[i].r];if(it.par<0||sc[i].hb||sc[i].sit)return;const j=ix[PROPS[it.room][it.par]];if(j!==undefined&&attached(sc[i],it,sc[j]))at[i]=j});
 const los=sc.map(o=>Tiefe.steht(o)||Tiere.frei(o)),gr=sc.map(o=>Tiefe.gross(o));
 sc.forEach((o,i)=>{if(lay(o)!==2||o.hb||o.sit||at[i]>=0||(home[i])||los[i]||gr[i])return;for(const p of fg)if(p.top!==false&&p.pk!==i&&o.x>p.x1+p.ox&&o.x<p.x2+p.ox&&o.y>p.yt-p.d-34&&o.y<p.yt+14){k[i]=2e5+p.yb+.5+o.y*1e-4;onFg[i]=true;if(p.pk>=0)fp[i]=p.pk;break}});
 for(let n=0;n<3;n++){
  /* steht es in mehreren Bereichen (Apfel in der Tüte vor der Badewanne), zählt das vorderste */
  pr.forEach(i=>{const j=at[i];if(j>=0&&!(home[i]&&home[j]&&!ITEM[sc[j].r].fg&&k[j]<0))k[i]=k[j]+.0005+ITEM[sc[i].r].idx*2e-6});
  sc.forEach((o,i)=>{par[i]=at[i]>=0?at[i]:fp[i]??-1;const L=lay(o);if(!L||at[i]>=0||home[i]||gr[i]||Tiere.frei(o))return;let m=-1e9;
   if(L===1){const it=ITEM[o.r],my=o.y-it.h*o.s/2,a=it.w*it.h*o.s*o.s;for(const z of zones)if(z.t==='st'&&z.i!==i&&z.a>a*1.6&&at[z.i]!==i&&o.x>z.x1&&o.x<z.x2&&my>z.y1&&my<z.y2){const v=k[z.i]+.0009;if(v>m){m=v;par[i]=a>16e3?-1:z.i}}if(m>k[i])k[i]=m;return}
   for(const z of zones)if(z.t!=='st'&&z.i!==i&&at[z.i]!==i&&inZo(o,z)&&(!los[i]||Tiefe.darf(sc[z.i],z))&&(!onFg[i]||onFg[z.i])){const v=k[z.i]+(z.t==='in'?.001:.003)+o.y*5e-7;if(v>m){m=v;par[i]=z.i}}if(m>k[i])k[i]=m});
  sc.forEach((o,i)=>{if(los[i]&&par[i]<0&&!home[i])k[i]=Math.max(k[i],Tiefe.hebe(sc,k,par,i))});
  /* Sitzende vor dem Sitz, Gehaltenes direkt vor der Figur */
  sc.forEach((o,i)=>{if(o.sit){const j=byId(sc,o.sit);if(j>=0){const li=TR.liegt(o,sc);k[i]=li&&li.l==='wanne'?k[j]+.001:Math.max(k[i],k[j]+.004)}}if(o.hb){const j=byId(sc,o.hb);if(j>=0)k[i]=k[j]+.0005}});
 }
 return k;
}
/* Schrank, Kommode, Kühlschrank zu: was drin liegt, ist nicht zu sehen (mit allem, was darin oder darauf steckt) */
function versteckt(sc,zs,par){
 const w=new Set();
 sc.forEach((o,i)=>{if(i===sel||o.p||o.k!=='i'||o.hb||o.sit)return;const j=par[i];if(!(j>=0)||sc[j].k!=='i'||!ITEM[sc[j].r].cab||sc[j].on)return;
  const it=ITEM[o.r];if(it.cab||it.shelves||it.h*o.s>200||it.w*o.s>190)return;
  if(zs.some(z=>z.i===j&&z.t==='in'&&inZo(o,z)))w.add(i)});
 for(let n=0,m=-1;w.size!==m&&n<4;n++){m=w.size;sc.forEach((o,i)=>{if(i!==sel&&!w.has(i)&&w.has(par[i]))w.add(i)})}
 return w;
}
/* Was oben drauf steht oder drin liegt, wandert beim Verschieben mit */
function carriedBy(i){
 const sc=scene(),par=[],out=[];depthKeys(sc,fgList(),zonesOf(sc),par);
 const add=p=>{const id=sc[p].id;sc.forEach((o,j)=>{if(j===i||out.includes(j))return;if(par[j]===p||(id&&(o.sit===id||o.hb===id))){out.push(j);add(j)}})};
 if(sc[i]&&lay(sc[i])>0)add(i);
 return out;
}
/* ein Ding samt allem, was darauf, darin oder in seiner Hand ist, verschieben */
function moveObj(j,dx,dy){const sc=scene(),W=floorW(S.cur);if(!sc[j]||(!dx&&!dy))return;[j,...carriedBy(j)].forEach(q=>{sc[q].x=clamp(sc[q].x+dx,0,W);sc[q].y=clamp(sc[q].y+dy,60,1000)})}
/* gehaltene Sachen an die Hände der Figur hängen */
function snapHeld(ci){const sc=scene(),c=sc[ci];if(!c||c.k!=='c'||!c.id)return;const z=chCfg(c).size||1;
 sc.forEach((o,j)=>{if(o.hb!==c.id)return;const h=TR.hand(c,z,o.hk||1);moveObj(j,h.x-o.x,h.y+TR.grip(o.r)*o.s-o.y)})}
/* Sitzende wieder auf ihren Platz setzen (nach Spiegeln, Größer, Kleiner) */
function snapSit(ci){const sc=scene(),c=sc[ci];if(!c||!c.sit)return;const j=byId(sc,c.sit),q=sc[j];if(!q){delete c.sit;return}
 if(c.k!=='c'){Tiere.platz(c,q);return}
 const st=TR.seats(q)[c.seat||0];if(!st){delete c.sit;return}const z=(chCfg(c).size||1)*c.s;if(st.l){c.f=q.f;moveObj(ci,st.x-c.x,st.y-c.y);return}moveObj(ci,st.x-c.x,st.y+TR.SITY*z-c.y)}
function snapSitters(j){const sc=scene(),q=sc[j];if(!q||!q.id)return;sc.forEach((c,ci)=>{if(c.sit===q.id){snapSit(ci);snapHeld(ci)}})}
/* bevor etwas aus dem Raum verschwindet: Sitzende stehen auf, Gehaltenes fällt auf den Boden */
function unlinkAt(i,floorY){const sc=scene(),o=sc[i];if(!o||!o.id)return;
 sc.forEach((q,j)=>{if(q.sit===o.id){delete q.sit;delete q.seat;moveObj(j,0,Math.min(1000,o.y+30)-q.y)}
  if(q.hb===o.id){delete q.hb;delete q.hk;moveObj(j,0,Math.min(1000,(floorY??o.y)+8)-q.y)}})}
let pickAnim=false;
const HOLD={},HANDS={};
/* Figur mit Sitzhaltung und Armen, die etwas tragen */
const pcfg=o=>{const c=chCfg(o),li=TR.liegt(o,scene());if(li)c.pose=li.l;else if(o.sit)c.pose='sit';const h=o.id&&HOLD[o.id];if(h)c.hold=h;const m=Leben.mimik(o);if(m)c.mood=m;return c};
function linkMaps(sc){for(const k in HOLD)delete HOLD[k];for(const k in HANDS)delete HANDS[k];
 sc.forEach(o=>{if(o.sit&&byId(sc,o.sit)<0){delete o.sit;delete o.seat}
  if(!o.hb)return;const c=sc.find(q=>q.id===o.hb&&q.k==='c');if(!c){delete o.hb;delete o.hk;return}
  const g=chCfg(c);(HOLD[c.id]=HOLD[c.id]||[]).push(o.hk||1);HANDS[o.id]={skin:g.skin,r:14*(g.size||1)*c.s}})}
const _dly=new WeakMap();let _dn=0;const dly=o=>{let d=_dly.get(o);if(d===undefined)_dly.set(o,d=(_dn++*.731%4.2).toFixed(2));return d};
function objHtml(o,i,l,cls=''){
 const isC=o.k==='c',it=isC?null:ITEM[o.r],s=i===sel,z=isC?(chCfg(o).size||1):1;
 const li=isC?TR.liegt(o,scene()):null,full=isC?(li?TR.liegBild(o,li,person(pcfg(o)),z):person(pcfg(o))):Tiere.geht(o)?Tiere.bild(o):Tiere.frisst(o)?`<g class="lfress">${Tiere.bild(o)}</g>`:Tiere.liegt(o)?Tiere.schlaf(o):s?itemSvg(o):Beweg.bild(o,itemSvg(o),o.p?-1:_par[i]);
 let body=l==='b'?itemSvg(o,'b'):l==='f'?itemSvg(o,'f'):full;
 if(it&&(it.prop||it.kat)&&l!=='f')body=propHit(it)+body;
 if(o.p&&l!=='b')body+=ptag(o);
 if(it&&it.board&&l!=='b')body+=tafObjSvg(o,it);
 if(o.hb&&l!=='b'&&HANDS[o.id]){const h=HANDS[o.id],y=-TR.grip(o.r),r=h.r/o.s;body+=`<g pointer-events="none">${C(0,y,f1(r),h.skin)+E(f1(-r*.3),f1(y-r*.3),f1(r*.36),f1(r*.28),lt(h.skin,.3),N)}</g>`}
 const fx=isC?null:FX.parts(o);let fb='',ff='',fc=isC?' fxb-br':'';
 if(fx){if(l!=='f'&&fx.back)fb=`<g pointer-events="none">${fx.back}</g>`;if(l!=='b'&&fx.front)ff=`<g pointer-events="none">${fx.front}</g>`;fc=Tiere.geht(o)?(o.r==='katze_d5'||o.r==='hund_d10'?' lhuepf':''):fx.cls;if(fx.dim)body=`<g filter="url(#fxOff)">${body}</g>`}
 if(isC)ff=Leben.blase(o,z);else if(o.hu&&l!=='b')ff+=Leben.tierBlase(o);
 let shd='',ol='',xb='';
 if(BM&&!s&&!o.p&&l!=='f')ol=`<g class="olw">${full}</g>`;
 if(l!=='f'){shd=o.hb||o.sit?'':isC?pShadow(z):iShadow(it);
  if(s){ol=`<g class="ol2">${full}</g><g class="ol1">${full}</g>`;if(isC||!(it.flat||it.hang))shd+=E(0,-2,Math.round(isC?86*z:it.w*.4),14,'#3b2622','class="n lsh"');if(!o.p&&cls.includes('drg'))xb=xbtn(o,it,li?z*.3:z)}}
 return`<g class="o${l==='f'?' of':''}${s?' sel':''}${s&&pickAnim?' new':''}${TR.anim===o?' opn':''}${cls}" data-i="${i}" transform="${tf(o)}" style="--d:-${dly(o)}s"><g class="shd">${shd}</g><g class="in ${linie(it)}"><g class="fxb${fc}">${fb}${ol}${body}${ff}</g>${xb}</g></g>`;
}
/* Knopf „Aussehen ändern“ an der ausgewählten Sache (immer gleich groß auf dem Bildschirm) */
function xbtn(o,it,z){
 const isC=!it,h=isC?330*z:it.h,w=isC?170*z:it.w,k=23*SPX/24;
 const bx=w*.5*o.f,by=isC?-h*.95:it.hang?-Math.min(h*.42,150):-h*.95;
 const icon=isC?`<path d="M-9 -13l-9 5l3 8l5 -2v15h20v-15l5 2l3 -8l-9 -5q-4 5 -9 0Z" fill="#ff8fa3" style="stroke-width:2.6"/>`
  :`<path d="M1 -15c-10 0 -17 7 -17 15s7 15 16 15c4 0 5 -3 3 -6c-2 -3 0 -6 4 -6h4c5 0 7 -3 7 -6c0 -7 -7 -12 -17 -12Z" fill="#f4d7a1" style="stroke-width:2.6"/>`+[[-8,-3,'#ff5d73'],[-1,-9,'#ffd23f'],[7,-7,'#4fa3e0'],[-7,6,'#8cc96b']].map(([x,y,c])=>`<circle class="n" cx="${x}" cy="${y}" r="3.4" fill="${c}"/>`).join('');
 return`<g class="xb" transform="translate(${bx.toFixed(0)} ${by.toFixed(0)}) scale(${(k*o.f/o.s).toFixed(3)} ${(k/o.s).toFixed(3)})"><circle class="n" r="36" fill="#fff" opacity="0"/><circle r="24" fill="#fff8ec" style="stroke-width:4"/>${icon}</g>`+flipBtn(o,it,k);
}
/* runder Knopf unten: umdrehen */
function flipBtn(o,it,k){const y=it&&it.hang?30*k/o.s:34*k/o.s;
 return`<g class="xb fb" transform="translate(0 ${y.toFixed(0)}) scale(${(k*o.f/o.s*.86).toFixed(3)} ${(k/o.s*.86).toFixed(3)})"><circle class="n" r="36" fill="#fff" opacity="0"/><circle r="24" fill="#1b8fd6" style="stroke:#fff;stroke-width:5"/><path d="M-11 -4H9M3 -11L10 -4L3 3M11 6H-9M-3 -1L-10 6L-3 13" style="fill:none;stroke:#fff;stroke-width:4"/></g>`}
function fgHtml(p){const svg=p.dyn?p.dyn():p.svg,on=p.fix&&pMode==='fix'&&fixId===p.fix;
 return`<g class="bgs fgp${p.fix?' fix':''}${on?' on':''}${p.door?' door':''}"${p.fix||p.door?'':' pointer-events="none"'}${p.fix?` data-x="${p.fix}"`:''}${p.door?` data-d="${p.door}"`:''} transform="${p.door?doorTf(p):`translate(${p.ox} 0)`}">${svg}</g>`}
const doorTf=p=>{const q=scene()[p.host],it=ITEM[q.r];return`translate(${q.x} ${q.y}) scale(${q.f*q.s} ${q.s}) translate(${-it.ax} ${-it.hy})`};
/* Glastüren (Kühlregal): offen oder zu, nur solange das Spiel läuft */
const DOORS=new Set();let doorAnim=null;
function toggleDoor(id){if(DOORS.has(id))DOORS.delete(id);else DOORS.add(id);doorAnim=id;snd('door');if(sel>=0)sel=-1;renderObjs()}
/* Schild am Regal: Stift = so viele Aufgaben, Stern = nur eine andere Farbe von etwas, das man schon hat */
const PSTIFT='<path d="M-20 21l1.500-5.500L-8 5l4.500 4.500L-14.500 20Z" fill="#ffd23f" style="stroke-width:2;stroke-linejoin:round"/><path d="M-10.700 7.700l4.500 4.500" style="stroke-width:2"/>';
const ptag=o=>{const f=`text-anchor="middle" font-weight="700" font-family="Fredoka,sans-serif"`,c=owned('i',o.r)?null:Lern.kosten('i',o.r);
 return`<g class="ptag" transform="scale(${o.f<0?-1:1} 1)">${c?`${R(-26,1,52,26,c.n?'#e4f6ff':'#fff8ec',7)}${c.n?PSTIFT:`<path d="${STAR(-11,14,8)}" fill="#ffd23f" style="stroke-width:2"/>`}<text x="10" y="20.5" font-size="18" fill="#2a1a17" ${f}>${c.n||c.p}</text>`:`${R(-30,3,60,24,'#e9f7d8',7)}<text x="0" y="21" font-size="16" fill="#1f4a28" ${f}>deins</text>`}</g>`};
let _kk=[],_par=[],_liste=[],_weg=new Set();
function renderObjs(){
 updPocket();
 if(inW)return;
 const sc=scene();linkMaps(sc);
 const fg=fgList(),zs=zonesOf(sc),par=[],k=depthKeys(sc,fg,zs,par),list=[],weg=versteckt(sc,zs,par);
 sc.forEach((o,i)=>{if(weg.has(i)||Leben.FLUG.has(o))return;const two=o.k==='i'&&ITEM[o.r].svgF;list.push({i,k:two&&atHome(o)?ITEM[o.r].ord-1e5:k[i],l:two?'b':''});if(two)list.push({i,k:k[i]+.002,l:'f'})});
 fg.forEach(p=>{if(p.wand)list.push({p,k:2e5+p.yb});else if(p.door)list.push({p,k:atHome(sc[p.host])?2e5+p.yb:k[p.host]+.0045})});
 list.sort((a,b)=>a.k-b.k);_par=par;paint(list,sc);_kk=k;_liste=list;_weg=new Set([...weg].map(i=>sc[i]));
 /* Knöpfe der ausgewählten Sache liegen über allem anderen */
 {const o=sc[sel];if(o&&!o.p)$('objs').appendChild(mkG(`<g class="o sel knb" data-i="${sel}" transform="${tf(o)}"><g></g><g class="in spr">${xbtn(o,o.k==='c'?null:ITEM[o.r],o.k==='c'?(chCfg(o).size||1)*(TR.liegt(o,sc)?.3:1):1)}</g></g>`))}
 doorAnim=null;TR.anim=null;
 pickAnim=false;Tag.malen();Uhr.stell();
}
/* Nur neu malen, was sich geändert hat (in einem Raum sind schnell 400 Sachen) */
let _nodes=new Map();
function paint(list,sc){
 const box=$('objs'),old=_nodes,neu=new Map(),miss=[],els=[];
 list.forEach((e,n)=>{const ref=e.p?e.p.fix||e.p.door||'w'+e.p.ox:sc[e.i],html=e.p?fgHtml(e.p):objHtml(sc[e.i],'~',e.l),sl=e.l||'x';e.sel=!e.p&&e.i===sel;
  const h=e.sel?objHtml(sc[e.i],e.i,e.l):html,was=old.get(ref)?.[sl];let m=neu.get(ref);if(!m)neu.set(ref,m={});
  if(was&&was.h===h&&!e.sel){m[sl]=was;els[n]=was.el;if(!e.p){was.el.dataset.i=e.i;was.el.classList.remove('tgt');const g=was.el.children[1];if(g&&g.classList.contains('hop'))g.classList.remove('hop')}}
  else miss.push([n,m,sl,h,e.i])});
 if(miss.length){const t=document.createElementNS('http://www.w3.org/2000/svg','g');t.innerHTML=miss.map(q=>q[3]).join('');[...t.children].forEach((el,q)=>{const[n,m,sl,h,i]=miss[q];if(i!==undefined)el.dataset.i=i;m[sl]={h,el};els[n]=el})}
 if(miss.length>list.length*.6)box.replaceChildren(...els);
 else{const keep=new Set(els);[...box.children].forEach(c=>{if(!keep.has(c))c.remove()});let at=box.firstChild;els.forEach(el=>{if(el===at)at=at.nextSibling;else box.insertBefore(el,at)})}
 list.forEach((e,n)=>e.el=els[n]);_nodes=neu;
}
function renderCoins(){
 $('coins').textContent=S.coins;
 const n=tasksReady();
 const b=$('tbadge');b.hidden=!n;b.textContent=n;const b2=$('tbadge2');b2.hidden=!n;b2.textContent=n;
 $('sndT').textContent=S.snd?'Ton an':'Ton aus';$('bSnd').setAttribute('aria-pressed',S.snd);
}

/* ---------- Antippen, Hochheben, Verschieben ----------
   1x tippen: hochheben (ausgewählt). Dann ziehen: verschieben.
   Nochmal tippen: Austausch-Inventar. Woanders hintippen: wieder absetzen. */
let drag=null,pan=null,tileDn=null,lastSpawn=0,edgeT=null;
const pt=e=>{const p=svg.createSVGPoint();p.x=e.clientX;p.y=e.clientY;return p.matrixTransform(svg.getScreenCTM().inverse())};
const overPocket=e=>{const r=$('pocketT').getBoundingClientRect();return r.width>0&&e.clientX>r.left-10&&e.clientX<r.right+10&&e.clientY>r.top-10&&e.clientY<r.bottom+10};
const overTrash=e=>{const r=$('trash').getBoundingClientRect();return e.clientX>r.left-10&&e.clientX<r.right+10&&e.clientY>r.top-10&&e.clientY<r.bottom+10};
const overPanel=e=>{if(!GAME.classList.contains('pon'))return false;const r=$('panel').getBoundingClientRect();return e.clientX>r.left&&e.clientY>r.top&&e.clientY<r.bottom};
const mkG=html=>{const t=document.createElementNS('http://www.w3.org/2000/svg','g');t.innerHTML=html;return t.firstElementChild};
function hop(i){$('objs').querySelectorAll(`g.o[data-i="${i}"]:not(.sel) .in`).forEach(g=>{g.classList.remove('hop');void g.getBBox();g.classList.add('hop')})}
function selectObj(i){
 if(sel!==i&&(pMode==='swap'||pMode==='dress'))closePanel();
 if(pMode==='pic'||pMode==='fix')closePanel();
 const o=scene()[i],r=o&&o.k==='i'&&!o.p?FX.use(o):0;
 if(r&&o.on&&ITEM[o.r].cab)TR.anim=o;
 sel=i;pickAnim=true;renderObjs();if(!r)snd('lift');else if(r===2)save();hideHint();
 if(o&&o.p&&!S.flags.shopHint){S.flags.shopHint=1;toast('Zieh es in den Einkaufswagen oder tipp nochmal drauf zum Kaufen.',3000)}
 else if(o&&o.k==='i'&&(ITEM[o.r].board||(propOf(o)&&ITEM[o.r].svg.includes('class="tfl"')))&&!S.flags.boardHint){S.flags.boardHint=1;toast('Tipp nochmal auf die Tafel, dann kannst du darauf malen.',3000)}
 else if(r&&!S.flags.xbHint){S.flags.xbHint=1;save();toast('Tipp nochmal drauf zum Spielen. Mit der Farbpalette änderst du das Aussehen.',3400)}
}
/* Antippen der ausgewählten Sache: Licht, Musik, Geräte, Tiere … */
function tapAct(i){const o=scene()[i];if(!o||o.k!=='i'||o.p)return false;if(ITEM[o.r].board)return openTafelObj(i);if(propOf(o)){const t=ITEM[o.r].svg.match(/class="tfl" data-t="([^"]+)"/);if(t){openTafel(t[1]);return true}if(BM)return false}const r=FX.use(o);if(!r)return false;if(o.on&&ITEM[o.r].cab)TR.anim=o;renderObjs();if(r===2)save();return true}
const objMid=o=>({x:o.x,y:o.y-(o.k==='c'?150*(chCfg(o).size||1):ITEM[o.r].h*.5)*o.s});
function deselect(){sel=-1;if(pMode==='swap'||pMode==='dress')closePanel();renderObjs()}
svg.addEventListener('pointerdown',e=>{
 if(drag||pan||e.button>0)return;
 cancelAnimationFrame(anim);closeMenu();
 try{svg.setPointerCapture(e.pointerId)}catch(_){}
 let g=inW?null:e.target.closest('g.o');
 if(!g&&!inW&&sel>=0&&e.target.closest('.door')&&scene()[sel]?.r==='@markt/Kühlregal')g=$('objs').querySelector(`g.o[data-i="${sel}"]`);
 const i=g?+g.dataset.i:-1;
 if(g&&i===sel){const o=scene()[i],p=pt(e);drag={i,dx:o.x-p.x,dy:o.y-p.y,sx:e.clientX,sy:e.clientY,moved:false,lx:e.clientX,ly:e.clientY,pid:e.pointerId,btn:!!e.target.closest('.xb'),fb:!!e.target.closest('.fb'),lzb:!!e.target.closest('.lzb')};return}
 if(g&&direkt(i)){const o=scene()[i],p=pt(e);drag={i,dx:o.x-p.x,dy:o.y-p.y,sx:e.clientX,sy:e.clientY,moved:false,lx:e.clientX,ly:e.clientY,pid:e.pointerId,direct:true,lzb:!!e.target.closest('.lzb')};return}
 pan={sx:e.clientX,sy:e.clientY,cx:camX,moved:false,b:inW?e.target.closest('.bd')?.dataset.b:null,cand:i,pid:e.pointerId,pic:!inW&&i<0?e.target.closest('.pic')?.dataset.p:null,fix:!inW&&i<0?e.target.closest('.fix')?.dataset.x:null,tfl:!inW&&i<0?e.target.closest('.tfl')?.dataset.t:null,gsp:!inW?e.target.closest('.gsp')?.dataset.g:null,gel:!inW?e.target.closest('.gsp'):null,door:!inW&&i<0?e.target.closest('.door')?.dataset.d:null};
});
/* Was man ohne vorher anzutippen ziehen kann: beim Einrichten alles, sonst Figuren, Tiere und kleine Sachen */
function direkt(i){const o=scene()[i];if(!o)return false;if(BM||o.k==='c')return true;const it=ITEM[o.r];return it.cat==='t'||TR.holdable(o.r)}
/* Waren werden an der Kasse nur bezahlt, wenn man sie selbst, im Wagen oder in der Tüte hinbringt */
const goodsMove=d=>{const o=scene()[d.i];return!!o&&(o.p||(!propOf(o)&&d.car.some(c=>scene()[c.j].p)))};
function startDrag(){
 const d=drag,sc=scene(),o=sc[d.i],objs=$('objs');
 if(d.direct){sel=d.i;if(!BM&&pMode&&pMode!=='c'&&pMode!=='pocket'||BM&&(pMode==='swap'||pMode==='dress'))closePanel()}
 if(o.k==='c'&&TR.liegt(o,sc)){const h=286*(chCfg(o).size||1)*o.s;o.y+=h;d.dy+=h} /* aufstehen: der Kopf bleibt unter dem Finger */
 d.moved=true;d.x0=o.x;d.y0=o.y;GAME.classList.add('drag');$('trash').classList.add('on');if(!d.spawn)$('pocketT').classList.add('on');hideHint();
 if(o.hb){d.hb0=[o.hb,o.hk];delete o.hb;delete o.hk}if(o.sit){delete o.sit;delete o.seat}
 const order=[...objs.querySelectorAll('g.o')].map(g=>+g.dataset.i);
 d.car=carriedBy(d.i).map(j=>({j,x0:sc[j].x,y0:sc[j].y})).sort((a,b)=>order.indexOf(a.j)-order.indexOf(b.j));
 const ids=new Set([d.i,...d.car.map(c=>c.j)]);
 {const zs=zonesOf(sc),par=[];depthKeys(sc,fgList(),zs,par);const s0=sel;sel=-1;const w=versteckt(sc,zs,par);sel=s0;d.car.forEach(c=>{c.weg=w.has(c.j)})}
 objs.querySelectorAll('g.o').forEach(g=>{if(ids.has(+g.dataset.i))g.remove()});
 if(o.k==='i'&&!o.p&&(o.m||ITEM[o.r].tidy)){const want=ITEM[o.r].tidy;objs.querySelectorAll('g.o').forEach(g=>{const q=sc[+g.dataset.i];if(q&&q.k==='i'&&ITEM[q.r].box&&(!want||ITEM[q.r].box===want))g.classList.add('tgt')})}
 if(goodsMove(d))objs.querySelectorAll('g.o').forEach(g=>{const q=sc[+g.dataset.i];if(q&&q.k==='i'&&ITEM[q.r].till)g.classList.add('tgt')});
 d.v=itemVar(o);d.g=mkG(objHtml(o,d.i,'',' drg'));objs.appendChild(d.g);
 d.car.forEach(c=>{c.v=itemVar(sc[c.j]);if(c.weg){c.g=mkG('<g></g>');return}c.g=mkG(objHtml(sc[c.j],c.j,'',' car'));objs.appendChild(c.g)});
 if(ids.has(fgList().find(p=>p.door)?.host))objs.querySelectorAll('.door').forEach(g=>g.remove());
 if(!edgeT)edgeT=requestAnimationFrame(edgePan);
}
function placeDragged(){
 const d=drag,sc=scene(),o=sc[d.i],W=floorW(S.cur);
 if(itemVar(o)!==d.v){d.v=itemVar(o);const g=mkG(objHtml(o,d.i,'',' drg'));d.g.replaceWith(g);d.g=g}
 d.g.setAttribute('transform',tf(o));
 d.car.forEach(c=>{const q=sc[c.j];q.x=clamp(c.x0+o.x-d.x0,0,W);q.y=clamp(c.y0+o.y-d.y0,60,1000);
  if(!c.weg&&itemVar(q)!==c.v){c.v=itemVar(q);const g=mkG(objHtml(q,c.j,'',' car'));c.g.replaceWith(g);c.g=g}
  c.g.setAttribute('transform',tf(q))});
 Tag.zug();
}
function edgePan(){
 if(!drag||!drag.moved){edgeT=null;return}
 const r=svg.getBoundingClientRect(),right=r.right-panelPx(),m=Math.max(36,Math.min(80,r.width*.07));let dd=0;
 if(drag.lx<r.left+m)dd=-22;else if(drag.lx>right-m)dd=22;
 if(dd){const before=camX;setCam(camX+dd);if(camX!==before){const o=scene()[drag.i];o.x=clamp(o.x+(camX-before),0,floorW(S.cur));placeDragged()}}
 edgeT=requestAnimationFrame(edgePan);
}
addEventListener('pointermove',e=>{
 if(PD){if(e.pointerId===PD.pid)malZug(e);return}
 if(tileDn&&e.pointerId===tileDn.pid&&!drag){tileMove(e);return}
 if(pan&&pan.gsp&&e.pointerId===pan.pid){if(!pan.moved&&Math.hypot(e.clientX-pan.sx,e.clientY-pan.sy)>9){pan.moved=true;pan.gel.classList.add('zug');snd('pop')}if(pan.moved)spotZug(pan,e);return}
 if(pan&&e.pointerId===pan.pid){const dx=e.clientX-pan.sx,dy=e.clientY-pan.sy;if(!pan.moved&&Math.hypot(dx,dy)>9)pan.moved=true;if(pan.moved)setCam(pan.cx-dx*VW/svgPx());return}
 if(!drag||e.pointerId!==drag.pid)return;
 drag.lx=e.clientX;drag.ly=e.clientY;
 if(!drag.moved&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)>9)startDrag();
 if(!drag.moved)return;
 const o=scene()[drag.i],p=pt(e);
 o.x=clamp(p.x+drag.dx,0,floorW(S.cur));o.y=clamp(p.y+drag.dy,60,1000);
 placeDragged();Leben.reib(drag,p);
 $('trash').classList.toggle('hot',overTrash(e));$('pocketT').classList.toggle('hot',!drag.spawn&&overPocket(e));
});
/* ---------- Aufräumen ----------
   Unordnung (o.m) kommt in die passende Kiste, in den Mülleimer oder mit "Wegräumen" weg. */
function boxAt(e,i){
 const sc=scene(),o=sc[i],p=pt(e),it=ITEM[o.r],c={x:o.x,y:o.y-it.h*o.s*.5};let best=-1,bd=1e9;
 sc.forEach((q,j)=>{if(j===i||q.k!=='i'||!ITEM[q.r].box)return;const b=ITEM[q.r],hw=b.w*q.s*.5+26,top=q.y-b.h*q.s-34,bot=q.y+26;
  [p,c].forEach(t=>{if(Math.abs(t.x-q.x)<hw&&t.y>top&&t.y<bot){const dd=Math.abs(t.x-q.x)+Math.abs(t.y-(q.y-b.h*q.s*.5));if(dd<bd){bd=dd;best=j}}})});
 return best;
}
function tidyObj(i,bx){
 const sc=scene(),o=sc[i];if(!o)return;
 unlinkAt(i);sc.splice(i,1);sel=-1;if(pMode==='swap'||pMode==='dress')closePanel();
 if(o.m){const g=o.m===1?S.cur:o.m;S.tidy[g]=(S.tidy[g]||0)+1}
 S.stats.tidied=(S.stats.tidied||0)+1;
 const left=sc.filter(q=>q.m).length;
 renderObjs();renderCoins();save();
 {const m=objMid(o);FX.poof(m.x,m.y,.75)}
 if(bx>=0){const j=bx>i?bx-1:bx,b=sc[j];hop(j);if(b)FX.sparkle(b.x,b.y-ITEM[b.r].h*b.s*.8)}
 if(o.m&&!left)FX.confetti(camX+visW()/2,430,46);
 if(!o.m){snd('pop');toast(`Weggeräumt in ${BOXN[ITEM[o.r].tidy]||'die Kiste'}!`,1500);return}
 snd(left?'coin':'buy');
 toast(left?`Aufgeräumt! Noch ${left} ${left===1?'Sache':'Sachen'}.`:`${starIcon} Alles aufgeräumt! Hol dir deine Sterne bei den Aufgaben.`,left?1500:3200);
}
/* Kasse in der Nähe? */
function tillAt(e,i){
 const sc=scene(),o=sc[i],p=pt(e);let best=-1,bd=1e9;
 sc.forEach((q,j)=>{if(j===i||q.k!=='i'||!ITEM[q.r].till)return;const b=ITEM[q.r],hw=b.w*q.s*.5+30,top=q.y-b.h*q.s-70,bot=q.y+40;
  [p,{x:o.x,y:o.y}].forEach(t=>{if(Math.abs(t.x-q.x)<hw&&t.y>top&&t.y<bot){const dd=Math.abs(t.x-q.x);if(dd<bd){bd=dd;best=j}}})});
 return best;
}
/* Loslassen: in Tüte oder Wagen, in die Hand einer Figur, in Schrank oder Regal; Figuren setzen sich */
function shift(d,nx,ny){const sc=scene(),o=sc[d.i],dx=nx-o.x,dy=ny-o.y,W=floorW(S.cur);o.x=nx;o.y=ny;d.car.forEach(c=>{const q=sc[c.j];q.x=clamp(q.x+dx,0,W);q.y=clamp(q.y+dy,60,1000)})}
/* fast am alten Platz losgelassen: genau dort einrasten */
function snapHome(d){const o=scene()[d.i],it=propOf(o);if(!it||it.floor!==S.cur||o.f!==1||o.s!==1||Math.hypot(o.x-it.hx,o.y-it.hy)>12)return false;shift(d,it.hx,it.hy);return true}
function dropOn(d,p){
 const sc=scene(),o=sc[d.i];if(o&&Leben.auf(d,p))return true;if(!o||lay(o)!==2)return false;
 if(o.k==='c'){const r=sitDown(d);snapHeld(d.i);return r}
 const it=ITEM[o.r];if(it.cart||Tiefe.gross(o))return false;
 return intoCont(d,p)||(TR.holdable(o.r)&&giveTo(d,p))||Tiere.leg(d)||(!it.cab&&!it.bag&&intoCab(d,p));
}
function intoCont(d,p){
 const sc=scene(),o=sc[d.i],it=ITEM[o.r],skip=new Set([d.i,...d.car.map(c=>c.j)]);
 const zs=zonesOf(sc).filter(z=>z.t==='in'&&!skip.has(z.i)&&ITEM[sc[z.i].r].cont&&!(it.bag&&ITEM[sc[z.i].r].bag)&&!(it.cont&&!it.bag));
 let best=zs.find(z=>inZo(o,z))||null,bd=1e9;
 if(best&&!ITEM[sc[best.i].r].bag)return true;
 if(!best)for(const z of zs){const c=sc[z.i],big=ITEM[c.r].cart,mx=big?36:26,top=(big?70:50)+ITEM[c.r].h*c.s*.25,bot=big?80:34;
  [p,{x:o.x,y:o.y}].forEach((t,n)=>{if(t.x>z.x1-mx&&t.x<z.x2+mx&&t.y>z.y1-top&&t.y<z.y2+bot){const dd=Math.abs(t.x-(z.x1+z.x2)/2)+Math.abs(t.y-(z.y1+z.y2)/2)+n*30;if(dd<bd){bd=dd;best=z}}})}
 if(!best)return false;
 const c=sc[best.i],ny=ITEM[c.r].bag?c.y-84*c.s+ITEM[o.r].h*o.s*.45:o.y;
 shift(d,clamp(o.x,best.x1+12,best.x2-12),clamp(ny,best.y1+8,best.y2-4));hop(best.i);snd('pop');return true;
}
function giveTo(d,p){
 const sc=scene(),o=sc[d.i];let best=-1,bd=1e9;
 sc.forEach((c,j)=>{if(c.k!=='c'||j===d.i||d.car.some(x=>x.j===j))return;const z=(chCfg(c).size||1)*c.s,hw=88*z;
  if(p.x>c.x-hw&&p.x<c.x+hw&&p.y>c.y-370*z&&p.y<c.y-16*z){const dd=Math.abs(p.x-c.x);if(dd<bd){bd=dd;best=j}}});
 if(best<0)return false;
 const c=sc[best];oid(c);oid(o);
 const used=sc.filter(q=>q!==o&&q.hb===c.id).map(q=>q.hk||1);
 let k=(p.x>=c.x?1:-1)*c.f;if(used.includes(k))k=-k;
 if(used.includes(k)){const j=sc.findIndex(q=>q!==o&&q.hb===c.id&&(q.hk||1)===k);if(j>=0){delete sc[j].hb;delete sc[j].hk;moveObj(j,(k*c.f)*40,Math.min(1000,c.y+10)-sc[j].y)}}
 o.hb=c.id;o.hk=k;const h=TR.hand(c,chCfg(c).size||1,k);shift(d,h.x,h.y+TR.grip(o.r)*o.s);hop(best);snd('pop');
 S.stats.hold=(S.stats.hold||0)+1;
 if(!S.flags.holdHint){S.flags.holdHint=1;toast('Jetzt trägt die Figur das. Zieh die Figur, dann kommt es mit.',3000)}
 return true;
}
function intoCab(d,p){
 const sc=scene(),o=sc[d.i],skip=new Set([d.i,...d.car.map(c=>c.j)]);let best=null,bd=1e9;
 sc.forEach((q,j)=>{if(skip.has(j)||q.k!=='i')return;const it=ITEM[q.r];if(!it.shelves)return;
  const[a,b,y1,y2]=it.inR,xa=q.x+q.f*q.s*a,xb=q.x+q.f*q.s*b,X1=Math.min(xa,xb)-10,X2=Math.max(xa,xb)+10,Y1=q.y+y1*q.s-34,Y2=q.y+y2*q.s+18;
  [p,{x:o.x,y:o.y}].forEach((t,n)=>{if(t.x>X1&&t.x<X2&&t.y>Y1&&t.y<Y2){const dd=Math.abs(t.x-q.x)+n*20;if(dd<bd){bd=dd;best={j,t}}}})});
 if(!best)return false;
 const q=sc[best.j],it=ITEM[q.r];let sh=null,sd=1e9;
 it.shelves.forEach(([y,a,b])=>{const xa=q.x+q.f*q.s*a,xb=q.x+q.f*q.s*b,lo=Math.min(xa,xb),hi=Math.max(xa,xb),wy=q.y+y*q.s;
  if(best.t.x<lo-34||best.t.x>hi+34)return;const dd=Math.abs(o.y-wy)*(o.y>wy+24?1.5:1);if(dd<sd){sd=dd;sh={wy,lo,hi}}});
 if(!sh)return false;
 if(it.cab&&!q.on){q.on=true;FX.sound('door');TR.anim=q}
 shift(d,clamp(o.x,sh.lo+10,sh.hi-10),sh.wy);hop(best.j);snd('pop');return true;
}
function sitDown(d){
 const sc=scene(),c=sc[d.i],z=(chCfg(c).size||1)*c.s;let best=null,bd=1e9;
 /* Betten, Liegen und Wannen: hinlegen, wenn Füße oder Körpermitte auf dem Möbel sind */
 sc.forEach((q,j)=>{if(j===d.i||q.k!=='i'||!SEAT[q.r]||!SEAT[q.r][0][2]||d.car.some(x=>x.j===j)||c.y>q.y+60)return;
  const it=ITEM[q.r],ty=q.y-it.h*q.s,m=c.y-150*z;if(Math.abs(c.x-q.x)>it.w*q.s*.52||!((c.y>ty&&c.y<=q.y+14)||(m>ty&&m<q.y)))return;
  TR.seats(q).forEach(st=>{if(q.id&&sc.some(o=>o!==c&&o.sit===q.id&&(o.seat||0)===st.n))return;
   const dd=Math.abs(m-st.y)+Math.abs(c.x-q.x)*.2;if(dd<bd){bd=dd;best={j,st}}})});
 if(best){const q=sc[best.j];oid(q);oid(c);c.sit=q.id;c.seat=best.st.n;c.f=q.f;Tiere.runter(q,best.st.n);shift(d,best.st.x,best.st.y);snapHeld(d.i);snd('pop');S.stats.sit=(S.stats.sit||0)+1;
  if(!S.flags.liegHint){S.flags.liegHint=1;toast(best.st.l==='wanne'?'Ab in die Wanne! Zieh die Figur heraus, dann steht sie wieder auf.':'Gute Nacht! Zieh die Figur aus dem Bett, dann steht sie wieder auf.',2800)}
  return true}
 sc.forEach((q,j)=>{if(j===d.i||q.k!=='i'||!SEAT[q.r]||SEAT[q.r][0][2]||d.car.some(x=>x.j===j)||c.y>q.y+14)return;
  const w=Math.max(60,ITEM[q.r].w*q.s*(SEAT[q.r].length>1?.17:.36));
  TR.seats(q).forEach(st=>{if(q.id&&sc.some(o=>o!==c&&o.sit===q.id&&(o.seat||0)===st.n))return;
   const dx=Math.abs(st.x-c.x),rel=c.y-st.y;if(dx<w&&rel>-70&&rel<130){const dd=dx+Math.abs(rel-TR.SITY*z);if(dd<bd){bd=dd;best={j,st}}}})});
 if(!best)return false;
 const q=sc[best.j];oid(q);oid(c);c.sit=q.id;c.seat=best.st.n;Tiere.runter(q,best.st.n);shift(d,best.st.x,best.st.y+TR.SITY*z);snd('pop');
 S.stats.sit=(S.stats.sit||0)+1;
 if(!S.flags.sitHint){S.flags.sitHint=1;toast('Hingesetzt! Zieh die Figur weg, dann steht sie wieder auf.',2800)}
 return true;
}
/* ---------- Mitnehmen: in die Tasche und in einem anderen Raum wieder auspacken ---------- */
function toPocket(d){
 const sc=scene(),o=sc[d.i];
 if(propOf(o)&&!o.p){const g=d.car.filter(c=>sc[c.j].p).map(c=>sc[c.j]);if(g.length){const me=o,car=d.car.map(c=>[c,sc[c.j]]);g.forEach(q=>sc.splice(sc.indexOf(q),1));d.i=sc.indexOf(me);d.car=car.filter(([,q])=>!g.includes(q)).map(([c,q])=>Object.assign(c,{j:sc.indexOf(q)}))}}
 const js=[d.i,...d.car.map(c=>c.j)];
 const back=()=>{o.x=d.x0;o.y=d.y0;d.car.forEach(c=>{sc[c.j].x=c.x0;sc[c.j].y=c.y0});renderObjs();save()};
 if(js.some(j=>sc[j].p)){snd('bad');toast('Bezahl das erst an der Kasse!',2400);back();return}
 if(js.some(j=>sc[j].m)){snd('bad');toast('Räum das lieber auf!',2200);back();return}
 const strip=q=>{const c=Object.assign({},q);delete c.sh;return c};
 const g={o:strip(o),car:d.car.map(c=>Object.assign(strip(sc[c.j]),{dx:Math.round(sc[c.j].x-o.x),dy:Math.round(sc[c.j].y-o.y)}))};
 delete g.o.sit;delete g.o.seat;
 js.slice().sort((a,b)=>b-a).forEach(j=>{unlinkAt(j);sc.splice(j,1)});
 S.pocket.push(g);S.stats.tasche=(S.stats.tasche||0)+1;sel=-1;if(pMode==='swap'||pMode==='dress')closePanel();
 const r=$('pocketT').getBoundingClientRect();FX.confettiDom(r.left+r.width/2,r.top,14);snd('swap');
 toast(S.pocket.length<2?'In der Tasche! Unten links findest du sie wieder, auch in anderen Häusern.':'In der Tasche!',2800);
 renderObjs();save();if(pMode==='pocket')renderPanel();
}
function updPocket(){const b=$('bPocket');if(!b||!S)return;b.hidden=inW||!S.pocket.length;$('pkN').textContent=S.pocket.length}
const pkName=g=>(g.o.k==='c'?(chCfg(g.o).name||CH[g.o.r].name):ITEM[g.o.r].name)+(g.car.length?` + ${g.car.length}`:'');
const pkMini=g=>{const o=g.o,[w,h]=o.k==='c'?[320*(chCfg(o).size||1),460*(chCfg(o).size||1)]:[ITEM[o.r].w,ITEM[o.r].h];
 return`<svg viewBox="${view(w,h)}" aria-hidden="true"><g class="${o.k==='c'?'spr':linie(ITEM[o.r])}">${o.k==='c'?person(chCfg(o)):propOf(o)?itemSvg(o):itemSvg(Object.assign({},o,{on:0}))}</g></svg>`};
function renderPocket(){const T=$('pTitle'),B=$('pbar'),Y=$('pBody');T.textContent='Mitgenommen';B.hidden=true;B.innerHTML='';
 Y.innerHTML=S.pocket.length?`<p class="sub">Tippe an, was hier ausgepackt werden soll.</p><div class="pgrid">${S.pocket.map((g,n)=>`<button class="tile" data-pk="${n}">${g.car.length?`<span class="pkn">+${g.car.length}</span>`:''}${pkMini(g)}<span>${pkName(g)}</span></button>`).join('')}</div>`
  :`<p class="sub">Die Tasche ist leer. Zieh beim Verschieben eine Figur oder Sache auf „Mitnehmen“ unten links. Dann kannst du sie in ein anderes Haus mitnehmen.</p>`}
function unpack(n){
 const g=S.pocket[n];if(!g||inW)return;const sc=scene(),W=floorW(S.cur),it=g.o.k==='i'?ITEM[g.o.r]:null;
 const x=clamp(camX+visW()/2+(Math.random()-.5)*160,90,W-90),y=it&&it.hang?300:it&&it.flat?900:860+Math.random()*60;
 const o=Object.assign({},g.o,{x,y});sc.push(o);
 g.car.forEach(c=>{const q=Object.assign({},c,{x:clamp(x+c.dx,0,W),y:clamp(y+c.dy,60,1000)});delete q.dx;delete q.dy;sc.push(q)});
 S.pocket.splice(n,1);sel=sc.indexOf(o);pickAnim=true;
 if(o.k==='c')snapHeld(sel);
 const m=objMid(o);FX.poof(m.x,m.y);snd('pop');
 if(!S.pocket.length)closePanel();else renderPanel();
 renderObjs();save();
}
function backHome(i){const o=scene()[i],e=o&&SHOP[S.cur]?.list[o.sh];if(!e)return;delete o.hb;delete o.hk;const h=shopPos(S.cur,o.sh);if(!h){scene().splice(i,1);return}o.x=h.x;o.y=h.y;o.f=1;o.s=h.s;o.r=o.r||e[0]}
/* Waren kaufen: einmal bezahlen, dann gehört die Sorte dir und liegt auch im Inventar */
function buyObjs(list,at){
 const os=list.map(j=>scene()[j]),an=at>=0?scene()[at]:null,key=S.cur,need=[...new Set(os.map(o=>o.r))].filter(id=>!owned('i',id));
 const fertig=cost=>{
  const sc=scene();if(S.cur!==key||inW)return;need.forEach(id=>give('i',id));S.stats.bought+=need.length;S.stats.shop=(S.stats.shop||0)+need.length;
  const name=os.length===1?ITEM[os[0].r].name:os.length+' Sachen';
  os.forEach(o=>{delete o.p;delete o.sh});
  restock(S.cur);renderObjs();renderCoins();save();if(an&&sc.includes(an))hop(sc.indexOf(an));snd(cost?'buy':'pop');
  {const q=an||os[0];if(q){const m=objMid(q);FX.confetti(m.x,m.y-60,cost?36:18)}}
  toast(cost?`${name} ${os.length===1?'gehört':'gehören'} dir! ${os.length===1?'Das':'Die'} findest du jetzt auch beim Einrichten (Stuhl-Knopf).`:`${name}: mitgenommen!`,2800);
  if(pMode==='swap'&&sel>=0)renderPanel()};
 if(!need.length){fertig(0);return true}
 const ok=Lern.kasse(need,fertig);renderObjs();save();return ok;
}
function endPointer(e){
 if(PD){if(e.pointerId===PD.pid)malEnde(e);return}
 if(drag&&drag.direct&&e.pointerId===drag.pid){const d=drag;if(!d.moved){drag=null;if(d.lzb&&Leben.hilfe(d.i))return;selectObj(d.i);return}endDrag(e);if(!BM&&sel>=0){sel=-1;renderObjs()}return}
 endDrag(e);
}
function endDrag(e){
 if(tileDn&&e.pointerId===tileDn.pid&&!drag){tileDn=null;return}
 if(pan&&e.pointerId===pan.pid){const p=pan;pan=null;
  if(p.moved){if(p.gsp)drawSpots();save();return}
  if(p.gsp&&BM){toast('Zieh das Schild dahin, wo du es haben willst.',2200);return}
  if(p.b){goBuilding(p.b);return}
  if(inW)return;
  if(p.gsp)openGameLv(p.gsp);else if(p.cand>=0)selectObj(p.cand);else if(p.door)toggleDoor(p.door);else if(sel>=0)deselect();else if(p.tfl)openTafel(p.tfl);else if(p.pic)openPic(p.pic);else if(p.fix)openFix(p.fix);else if(pMode==='pic'||pMode==='fix')closePanel();
  return}
 if(!drag||e.pointerId!==drag.pid)return;
 const d=drag;drag=null;const trash=d.moved&&overTrash(e),pocket=d.moved&&!d.spawn&&!trash&&overPocket(e);GAME.classList.remove('drag','ghost');$('trash').classList.remove('on','hot');$('pocketT').classList.remove('on','hot');
 if(!d.moved){if(d.lzb&&Leben.hilfe(d.i))return;if(d.fb){doAct('flip');return}if(d.btn||!tapAct(d.i))openObjPanel(d.i);return}
 if(d.spawn)lastSpawn=Date.now();if(d.spawn&&pMode==='c')closePanel();
 if(SHOP[S.cur])setTimeout(()=>{if(!drag&&restock(S.cur)){renderObjs();save()}},400);
 const sc=scene(),o=sc[d.i];
 if(o&&o.k==='i'&&!d.spawn&&!o.p&&(o.m||ITEM[o.r].tidy)){
  if(o.m&&trash){tidyObj(d.i,-1);return}
  const bx=trash?-1:boxAt(e,d.i);
  if(bx>=0){const want=ITEM[o.r].tidy,has=ITEM[sc[bx].r].box;
   if(!want||want===has){tidyObj(d.i,bx);return}
   o.y=clamp(Math.max(o.y,sc[bx].y+40),60,1000);snd('bad');toast(`Das gehört in ${BOXN[want]}!`,2200)}}
 if(o&&o.p&&trash){backHome(d.i);renderObjs();save();snd('pop');toast('Das gehört dem Laden. Zurück ins Regal!',2000);return}
 if(o&&pocket){toPocket(d);return}
 if(o&&!trash&&!d.spawn){const tl=tillAt(e,d.i);
  if(tl>=0&&goodsMove(d)){const list=[d.i,...d.car.map(c=>c.j)].filter(j=>sc[j]&&sc[j].p);if(list.length){buyObjs(list,tl);return}}}
 const gone=trash||(d.spawn&&overPanel(e));
 if(o&&!gone&&!snapHome(d))dropOn(d,pt(e));
 if(o&&(trash||(d.spawn&&!gone))){const m=objMid(o);FX.poof(m.x,m.y,trash?.8:1)}
 if(gone){d.car.forEach(c=>{sc[c.j].x=c.x0;sc[c.j].y=c.y0});const kids=d.car.map(c=>sc[c.j]);unlinkAt(d.i,d.y0);sc.splice(d.i,1);dropKids(o,kids);sel=-1;if(pMode==='swap'||pMode==='dress')closePanel();snd('flip')}
 else{if(o&&o.id&&o.k==='i')snapSitters(d.i);if(o&&lay(o)===2)Tiefe.aufstellen();if(d.spawn&&pMode&&!BM&&pMode!=='c'&&$('panel').getBoundingClientRect().width>innerWidth*.55)closePanel()}
 renderObjs();save();
}
addEventListener('pointerup',endPointer);
addEventListener('pointercancel',e=>{
 if(PD&&e.pointerId===PD.pid){malEnde({clientX:-999,clientY:-999});return}
 if(drag&&e.pointerId===drag.pid){if(drag.moved)endPointer({pointerId:e.pointerId,clientX:-9999,clientY:-9999});else drag=null;return}
 if(pan&&e.pointerId===pan.pid){if(pan.gsp)drawSpots();pan=null}if(tileDn&&e.pointerId===tileDn.pid)tileDn=null;
});

/* ---------- Inventar rechts ---------- */
let pMode=null,invCat='m',dTab='kopf',dressCounted=false;
const ICO={
 flip:'<svg viewBox="0 0 24 24"><path d="M12 3v18" stroke="currentColor" stroke-width="2.4" stroke-dasharray="3 3"/><path d="M9 7L3 17h6ZM15 7l6 10h-6Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>',
 big:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M11 8v6M8 11h6M16 16l4.5 4.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 small:'<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.4"/><path d="M8 11h6M16 16l4.5 4.5" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg>',
 del:'<svg viewBox="0 0 24 24"><path d="M6 8h12l-1.2 12H7.2Z" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/><path d="M4 6h16M10 6V3.5h4V6" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round"/></svg>',
 rnd:'<svg viewBox="0 0 24 24"><rect x="4" y="4" width="16" height="16" rx="4" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="9" cy="9" r="1.6" fill="currentColor"/><circle cx="15" cy="15" r="1.6" fill="currentColor"/><circle cx="15" cy="9" r="1.6" fill="currentColor"/><circle cx="9" cy="15" r="1.6" fill="currentColor"/></svg>',
 left:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 right:'<svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 reset:'<svg viewBox="0 0 24 24"><path d="M5 12a7 7 0 1 0 2.2-5.1" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4 4v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>'
};
function openPanel(m){
 if(m==='i'||m==='wand'){BMODE=m;if(m==='wand')BERK='farbe';else if(BERK==='farbe')BERK='bett';bauAn()}
 else if(m==='c'&&BM)bauAus();
 if(MEHR)mehr(false);pMode=m;GAME.classList.remove('pcol','ghost');GAME.classList.toggle('tron',m==='c');GAME.classList.toggle('pon',m!=='c');$('panel').inert=m==='c';$('tray').inert=m!=='c';renderPanel();updHud();renderDots();$('pBody').scrollTop=0}
function closePanel(){if(!pMode)return;const wasFix=pMode==='fix',zu=BM&&pMode!=='i'&&pMode!=='wand';if(!zu)BM=false;pMode=zu?BMODE:null;if(!zu){const b=GAME.classList.contains('bm');GAME.classList.remove('pon','pcol','tron','bm');$('panel').inert=true;$('tray').inert=true;if(b&&!inW&&S&&scene())renderObjs()}GAME.classList.remove('ghost');if(picId){picId=null;markPic()}if(wasFix){fixId=null;markFix()}if(zu){renderPanel();$('pBody').scrollTop=0}updHud();renderDots()}
function updHud(){$('bChars').setAttribute('aria-pressed',pMode==='c');$('bItems').setAttribute('aria-pressed',pMode==='i');$('bWand').setAttribute('aria-pressed',pMode==='wand')}
const tileHtml=(k,id,cur)=>{const d=k==='c'?CH[id]:ITEM[id],own=owned(k,id);
 return`<button class="tile${own?'':' lock'}${cur?' cur':''}" data-k="${k}" data-id="${id}">${own?'':Lern.schild(k,id)}${mini(k,id)}<span>${d.name}</span></button>`};
const famRep=f=>f.ids.find(id=>owned('i',id))||f.ids.slice().sort((a,b)=>ITEM[a].price-ITEM[b].price)[0];
const famTile=f=>{const rep=famRep(f),ok=owned('i',rep);
 return`<button class="tile${ok?'':' lock'}" data-k="i" data-id="${rep}">${ok?'':Lern.schild('i',rep)}<span class="cnt" title="${f.ids.length+MU.n-1} Sorten">${f.ids.length+MU.n-1}</span>${mini('i',rep)}<span>${f.name}</span></button>`};
const actsHtml=o=>`<div class="acts">${[['flip','Spiegeln'],['big','Größer'],['small','Kleiner']].concat(o.k==='c'?[['rnd','Zufall'],['reset','Wie vorher']]:[]).concat([['del',o.m?'Wegräumen':'Weg']]).map(([a,n])=>`<button class="act${a==='del'?' go':''}" data-a="${a}"><i>${ICO[a]}</i>${n}</button>`).join('')}</div>`;
function renderPanel(){
 const T=$('pTitle'),B=$('pbar'),Y=$('pBody'),bau=pMode==='i'||pMode==='wand';
 $('panel').classList.toggle('bau',bau);if(BM)leiste();if(bau)malRaum();
 if(pMode==='c'){strasse();return}
 if(pMode==='i'){T.textContent=BEREICH[BERK].n;B.hidden=true;B.innerHTML='';Y.innerHTML=katHtml();$('ksuche').value=KATQ;katMalen();return}
 if(pMode==='wand'){renderWand();Y.insertAdjacentHTML('afterbegin',sucheFeld());return}
 if(pMode==='pic'){renderPic();return}
 if(pMode==='fix'){renderFix();return}
 if(pMode==='pocket'){renderPocket();return}
 const o=scene()[sel];if(!o){closePanel();return}
 if(pMode==='swap'&&o.p){const it=ITEM[o.r],own=owned('i',o.r),f=FAM[it.fam];T.textContent=it.name;B.hidden=true;B.innerHTML='';
  Y.innerHTML=`<div class="shopbox">${mini('i',o.r)}${own?'<p class="sub">Das hast du schon gekauft. Du kannst es einfach mitnehmen.</p>':`<p class="price">${Lern.schild('i',o.r)}</p>`}<button class="btn go" data-a="buy">${own?'Mitnehmen':Lern.kosten('i',o.r).n?'Mit Aufgaben holen':'Kaufen'}</button><button class="btn alt" data-a="home">Zurück ins Regal</button><p class="req">Tipp: Leg Sachen in den Einkaufswagen und schieb ihn zur Kasse.</p></div>`
   +(f&&f.ids.length>1?`<p class="sub">Andere Sorte nehmen:</p><div class="pgrid">${f.ids.map(id=>tileHtml('i',id,id===o.r).replace(' lock','')).join('')}</div>`:'');return}
 if(pMode==='swap'&&propOf(o)){T.textContent=ITEM[o.r].name;B.hidden=true;B.innerHTML='';Y.innerHTML=actsHtml(o)+fotoHtml(o)+propPanel(o);return}
 if(pMode==='swap'){const it=ITEM[o.r],f0=FAM[it.fam],f=it.kat?{name:f0.name,ids:[...new Set([...f0.ids,...verwandt(it.name).slice(0,60)])]}:f0;T.textContent=f.ids.length>1?f.name+' aussuchen':f.name;B.hidden=true;B.innerHTML='';
  Y.innerHTML=actsHtml(o)+fotoHtml(o)+(f.ids.length>1?`<p class="sub">Tippe ein anderes an, dann wird getauscht.</p><div class="pgrid">${f.ids.map(id=>tileHtml('i',id,id===o.r)).join('')}</div>`:'')+MU.html(o);return}
 if(pMode==='dress')renderDress(o);
}
function openObjPanel(i){const o=scene()[i];if(!o)return;dressCounted=false;openPanel(o.k==='c'?'dress':'swap');
 requestAnimationFrame(()=>{const vw=visW(),l=camX+90,r=camX+vw-90;if(o.x<l||o.x>r)panTo(o.x-vw/2)})}
function placeNew(k,id,at){
 const sc=scene(),it=k==='i'?ITEM[id]:null,W=floorW(S.cur),vw=visW();
 const x=at?at.x:clamp(camX+vw/2+(Math.random()-.5)*Math.min(420,vw*.4),70,W-70);
 const y=at?at.y:it&&it.hang?250+Math.random()*120:it&&it.flat?870+Math.random()*70:790+Math.random()*150;
 sc.push({k,r:id,x,y,f:it&&it.kat||Math.random()<.5?1:-1,s:1});
 Fotobox.neu(sc[sc.length-1]);sel=sc.length-1;pickAnim=true;S.stats.placed++;if(k==='i'&&it.fam&&!it.kat)S.flags['pl:'+it.fam]=1;snd('pop');renderObjs();renderCoins();save();hideHint();
 if(!at){const m=objMid(sc[sel]);FX.poof(m.x,m.y)}
 return sel;
}
function swapTo(id){const o=scene()[sel];if(!o||o.r===id)return;o.r=id;if(o.k==='i'){Fotobox.neu(o);snapSitters(sel)}S.stats.swapped++;pickAnim=true;snd('swap');renderObjs();renderPanel();renderCoins();save()}
function tileTap(t){
 const k=t.dataset.k,id=t.dataset.id;
 if(pMode==='swap'){const o=scene()[sel];if(o&&o.p){swapTo(id);return}if(!owned('i',id)){openLock('i',id,()=>{closeModal();swapTo(id)});return}swapTo(id);return}
 if(!owned(k,id)){openLock(k,id,()=>{closeModal();renderPanel();placeNew(k,id)});return}
 placeNew(k,id);
}
function doAct(a){
 const o=scene()[sel];if(!o)return;
 if(a==='flip'||a==='big'||a==='small')withKids(sel,()=>{
  if(a==='flip')o.f*=-1;
  if(a==='big')o.s=Math.min(2.2,+(o.s+.15).toFixed(2));
  if(a==='small')o.s=Math.max(.4,+(o.s-.15).toFixed(2))});
 if(a==='buy'){buyObjs([sel],-1);return}
 if(a==='home'||(a==='del'&&o.p)){backHome(sel);sel=-1;closePanel();snd('pop');renderObjs();save();return}
 if(a==='del'){if(o.m){tidyObj(sel,-1);return}const m=objMid(o),kids=propOf(o)?carriedBy(sel).map(j=>scene()[j]):[];unlinkAt(sel);scene().splice(sel,1);dropKids(o,kids);sel=-1;closePanel();snd('flip');renderObjs();save();FX.poof(m.x,m.y,.8);return}
 if(a==='rnd'&&o.k==='c'){randomDress(o);if(!dressCounted){dressCounted=true;S.stats.dressed++}}
 if(a==='reset'){o.o={};delete o.an}
 if(a==='flip'||a==='big'||a==='small'||a==='rnd'||a==='reset'){if(o.k==='c'){snapSit(sel);snapHeld(sel)}else snapSitters(sel)}
 snd('pop');renderObjs();if(pMode==='dress')renderPanel();renderCoins();save();
}
$('panel').addEventListener('click',e=>{
 const c=e.target.closest('[data-cat]');if(c){invCat=c.dataset.cat;renderPanel();$('pBody').scrollTop=0;return}
 const t=e.target.closest('[data-tab]');if(t){dTab=t.dataset.tab;renderPanel();return}
 const pk=e.target.closest('[data-pk]');if(pk){unpack(+pk.dataset.pk);return}
 const a=e.target.closest('[data-a]');if(a){doAct(a.dataset.a);return}
 if(pMode==='swap'&&(fotoClick(e)||MU.click(e)||propClick(e)))return;
 if(pMode==='wand'||pMode==='pic'){wandClick(e);return}
 if(pMode==='fix'){fixClick(e);return}
 const tl=e.target.closest('.tile');if(tl){if(Date.now()-lastSpawn<600)return;tileTap(tl);return}
 if(pMode==='dress')dressClick(e);
});
$('pX').onclick=()=>closePanel();
$('pBody').addEventListener('input',e=>{if(e.target.id!=='ksuche')return;KATQ=e.target.value.trim();
 if(pMode==='wand'){if(!KATQ)return; /* von den Farben aus gesucht: weiter bei „Alles“, das Feld bleibt dasselbe, damit die Tastatur offen bleibt */
  BERK='alles';BMODE=pMode='i';GAME.classList.remove('pcol');[...$('pBody').children].forEach(c=>{if(c!==e.target)c.remove()});e.target.insertAdjacentHTML('afterend','<div id="kliste"></div>');leiste();malRaum();updHud()}
 $('kliste').innerHTML=KATQ||BERK==='alles'?katInhalt():gitter();if(BERK==='alles')$('pRoom').innerHTML=katKopf();katMalen()});
$('bChars').onclick=()=>{closeMenu();if(sel>=0)deselect();pMode==='c'?closePanel():openPanel('c')};
$('bItems').onclick=()=>{closeMenu();BM?bauAus():openPanel('i')};
$('bWand').onclick=()=>{closeMenu();if(pMode==='wand'){bauAus();return}if(sel>=0)deselect();wRoom=-1;openPanel('wand')};
$('bFace').onclick=$('bDress').onclick=()=>{closeMenu();mehr(false);anziehen()};
$('bMore').onclick=()=>{closeMenu();mehr(!MEHR)};
$('bShop').onclick=()=>{closeMenu();mehr(false);if(inW){hausLaden();return}BERK='laden';openPanel('i')};
$('cbar').onclick=e=>{const b=e.target.closest('[data-bc]');if(b){snd('pop');setBereich(b.dataset.bc);return}if(e.target.closest('#bX2'))bauAus()};
$('pHan').onclick=()=>{GAME.classList.toggle('pcol');renderDots();snd('pop')};
{const f=e=>{const b=e.target.closest('[data-sub]');if(b&&(e.type==='click'||e.key==='Enter'||e.key===' ')){e.preventDefault();setSub(b.dataset.sub)}};$('pRoom').addEventListener('click',f);$('pRoom').addEventListener('keydown',f)}
$('tray').addEventListener('click',e=>{if(e.target.closest('#trayX')){closePanel();return}const g=e.target.closest('[data-fg]');if(g){FGC=g.dataset.fg;strasse();$('trayB').scrollLeft=0;snd('pop');return}
 const f=e.target.closest('[data-fav]');if(f){const l=S.fav||(S.fav=[]),k=l.indexOf(f.dataset.fav);k<0?l.push(f.dataset.fav):l.splice(k,1);const x=$('trayB').scrollLeft;strasse();$('trayB').scrollLeft=x;save();snd('pop');return}
 const t=e.target.closest('.tile');if(t&&Date.now()-lastSpawn>600)tileTap(t)});
$('trayB').addEventListener('pointerdown',e=>{const t=e.target.closest('.tile');if(!t||e.button>0||drag)return;tileDn={k:'c',id:t.dataset.id,sx:e.clientX,sy:e.clientY,pid:e.pointerId,up:1}});
$('trayB').addEventListener('wheel',e=>{if(!e.deltaX&&e.deltaY){$('trayB').scrollLeft+=e.deltaY;e.preventDefault()}},{passive:false});
$('bPocket').onclick=()=>{closeMenu();if(pMode==='pocket'){closePanel();return}if(sel>=0)deselect();openPanel('pocket')};
/* Aus dem Inventar in den Raum ziehen */
$('pBody').addEventListener('pointerdown',e=>{
 if(pMode==='wand'&&!e.button&&!drag){const b=e.target.closest('[data-wc],[data-wp],[data-wf]');if(b){const d=b.dataset;if(d.wp&&WPAP[d.wp][1]&&!owned('t',d.wp))return;tileDn={ch:d.wc?{c:d.wc}:d.wf?{f:d.wf}:{p:d.wp||undefined},sx:e.clientX,sy:e.clientY,pid:e.pointerId}}return}
 const t=e.target.closest('.tile');if(!t||!t.dataset.k||e.button>0||pMode==='swap'||drag)return;tileDn={k:t.dataset.k,id:t.dataset.id,sx:e.clientX,sy:e.clientY,pid:e.pointerId}});
function tileMove(e){
 const d=tileDn,dx=e.clientX-d.sx,dy=e.clientY-d.sy;
 if(d.up?Math.abs(dx)>14&&Math.abs(dx)>Math.abs(dy):Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){tileDn=null;return}
 if(d.up?dy<-18:dx<-18&&Math.abs(dx)>Math.abs(dy)*1.1){
  tileDn=null;if(d.ch){lastSpawn=Date.now();malStart(d,e);return}if(!owned(d.k,d.id)||inW)return;
  const p=pt(e),W=floorW(S.cur),i=placeNew(d.k,d.id,{x:clamp(p.x,0,W),y:clamp(p.y+(d.up?170:50),60,1000)}),o=scene()[i];
  GAME.classList.add('ghost');
  drag={i,dx:o.x-p.x,dy:o.y-p.y,sx:e.clientX,sy:e.clientY,moved:false,lx:e.clientX,ly:e.clientY,pid:e.pointerId,spawn:true};
  startDrag();
 }
}

/* ---------- Wände, Böden und Bilder ändern ---------- */
let wRoom=-1,wLock=0,picId=null;
const RNAME={a_automat:'Automatenraum',m_halle:'Eingangshalle',m_cookie:'Cookie-Laden',m_buch:'Bücherhöhle',m_mode:'Modeladen Glitzer',m_anprobe:'Laufsteg',m_tasche:'Taschenladen',m_handy:'Handyladen',m_skin:'Beauty-Laden',m_friseur:'Friseur',m_food:'Essensmeile',m_arcade:'Spielhalle',m_pool:'Dachpool',m_dachbar:'Dachcafé',n_eins:'Raum 1',n_zwei:'Raum 2',n_drei:'Raum 3',w_wohn:'Wohnzimmer',w_koch:'Küche',w_schlaf:'Schlafzimmer',w_bad:'Bad',s_wohn:'Wohnzimmer',s_meer:'Terrasse am Meer',s_schlaf:'Schlafzimmer',s_bad:'Bad',flur:'Flur',wohnzimmer:'Wohnzimmer',kueche:'Küche',garten:'Garten',kinderzimmer:'Kinderzimmer',bad:'Bad',schlafzimmer:'Schlafzimmer',spielzimmer:'Spielzimmer',dachboden:'Dachboden',terrasse:'Terrasse',waschkeller:'Waschkeller',werkstatt:'Werkstatt',lager:'Lager',obst:'Obst & Gemüse',markt:'Supermarkt',mode:'Modeladen',umkleide:'Umkleide',cafe:'Café',theke:'Theke',draussen:'Draußen',backstube:'Backstube',dachcafe:'Dachcafé',empfang:'Empfang',wartezimmer:'Wartezimmer',behandlung:'Behandlung',roentgen:'Röntgen',krankenzimmer:'Krankenzimmer',heli:'Landeplatz',mensa:'Mensa',eingang:'Eingang',klasse:'Klassenzimmer',kunst:'Kunstraum',musik:'Musikraum',sternwarte:'Sternwarte',tierladen:'Tierladen',aquarien:'Aquarien',tierpension:'Tierpension',hundewiese:'Hundewiese',camper:'Wohnmobil',zeltplatz:'Zeltplatz'};
Object.assign(RNAME,Frisch.raum);
const roomName=r=>RNAME[r]||r[0].toUpperCase()+r.slice(1);
const curRooms=()=>floorOf(S.cur).rooms;
/* Kann man in diesem Raum Wand und Boden ändern? (einmal ausprobieren und merken) */
const capC={};
function wallCaps(r){
 if(capC[r])return capC[r];
 const kr=_rw,kw=_wov,kp=PICX.r;PICX.r='';let c={w:false,f:false,wall:'#f3e9d8'};
 try{if(isIn(r)){_rw={};_wov=null;RM[r]();c.wall=_rw.wall||c.wall;_rw={};_wov={c:'#123457'};c.w=RM[r]().includes('#123457');_rw={};_wov={f:'teppich_lila'};c.f=RM[r]().includes('wp-teppich')}}catch(e){}
 _rw=kr;_wov=kw;PICX.r=kp;return capC[r]=c;
}
const flPrevC={};
const flPrev=k=>flPrevC[k]??=(()=>{const kr=_rw;_rw={};const s=FLOORS[k][1]();_rw=kr;return s})();
function renderWand(){
 const T=$('pTitle'),B=$('pbar'),Y=$('pBody'),rooms=curRooms(),n=rooms.length;
 if(wRoom<0||wRoom>=n)wRoom=clamp(Math.floor((camX+visW()/2)/1600),0,n-1);
 const r=rooms[wRoom],cap=wallCaps(r),cur=S.wand[r]||{};
 T.textContent='Wände & Boden';B.hidden=true;B.innerHTML='';
 const sub=BSUB.farbe;let h=`<div class="wnav"><button data-wr="-1" ${wRoom>0?'':'disabled'} aria-label="Raum davor">${ICO.left}</button><b>${roomName(r)}</b><button data-wr="1" ${wRoom<n-1?'':'disabled'} aria-label="Nächster Raum">${ICO.right}</button></div>`;
 const tip=`<div class="chips unten"><button class="chip" data-wreset="1">${ICO.reset} Wand und Boden wie am Anfang</button>${roomMoved(r)?`<button class="chip" data-rback="1">${ICO.reset} Sachen wieder an ihren Platz</button>`:''}<button class="chip" data-rleer="1">${ICO.del} Raum leer machen</button></div>`;
 if(!cap.w&&!cap.f){Y.innerHTML=h+`<p class="sub">${isIn(r)?'Diesen Raum kann man nicht anmalen.':'Hier draußen gibt es keine Wände zum Anmalen.'}</p>`+tip;return}
 if(sub==='eimer'&&cap.w)h+=`<div class="toene">${TOENE.map((c,k)=>`<button data-wc="${c}" style="background:${c}" aria-label="Wandfarbe ${k+1}" aria-pressed="${cur.c===c}"></button>`).join('')}</div>`;
 if(sub==='tapete'&&cap.w){const base=cur.c||cap.wall;
  h+=`<div class="igrid zwei">${[['','Ohne',0],...Object.entries(WPAP).map(([k,[nm,pr]])=>[k,nm,pr])].map(([k,nm,pr])=>{const lk=pr&&!owned('t',k);return`<button class="tile rolle${lk?' lock':''}${cur.p===k?' cur':''}" data-wp="${k}" aria-label="Tapete ${nm}" title="${nm}">${lk?`${Lern.schild("t",k)}`:''}<svg viewBox="0 0 100 130" aria-hidden="true"><g class="bgs"><path d="M10 14H90V118q-20 -10 -40 0t-40 0Z" fill="${base}"/>${k?`<path class="n" d="M12 16H88V114q-19 -8 -38 1t-38 1Z" fill="url(#wp-${k})"/>`:''}<rect x="4" y="4" width="92" height="20" rx="10" fill="${dk(base,.12)}"/><ellipse cx="90" cy="14" rx="5" ry="9" fill="#fff"/></g></svg></button>`}).join('')}</div>`}
 if(sub==='boden'&&cap.f)h+=`<div class="igrid zwei">${Object.entries(FLOORS).map(([k,[nm]])=>`<button class="tile rolle${cur.f===k?' cur':''}" data-wf="${k}" aria-label="Boden ${nm}" title="${nm}"><svg viewBox="630 660 340 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><g class="bgs">${flPrev(k)}</g></svg></button>`).join('')}</div>`;
 h+=tip;
 Y.innerHTML=h;
}
function setWand(ch){
 const r=curRooms()[wRoom];if(!r)return;if(ch&&ch.p)S.flags['wp:'+ch.p]=1;if(ch&&ch.f)S.flags['fl:'+ch.f]=1;
 if(ch===null)delete S.wand[r];
 else{const w=Object.assign({},S.wand[r],ch);for(const k in w)if(w[k]===undefined)delete w[k];if(Object.keys(w).length)S.wand[r]=w;else delete S.wand[r]}
 snd('pop');drawBg();const st=$('pBody').scrollTop;renderPanel();$('pBody').scrollTop=st;save();
}
const MOTS=['sun','heart','star','flower','tree','house','cat','dog','fish','boat','rainbow','fam','moon','mtn','planet','photo','note','abst','bfly','balloon','rocket','cake','dino','uni'];
const KIDM=['sun','house','flower','rainbow','cat','fam','car','heart','star','fish','tree','boat'];
const FRAMEC=['#a5683f','#8a5a3b','#e8b93a','#f2f2ee','#3b3f46','#e05a47','#ff8fa3','#f49ac1','#9b7ad8','#4fa3e0','#5ec7c2','#8cc96b'];
function openPic(id){picId=id;if(sel>=0)deselect();openPanel('pic');markPic()}
function markPic(){const g=$('bg');g.querySelectorAll('.pic.on').forEach(e=>e.classList.remove('on'));if(pMode==='pic'&&picId)g.querySelectorAll(`.pic[data-p="${picId}"]`).forEach(e=>e.classList.add('on'))}
function renderPic(){
 const el=$('bg').querySelector(`.pic[data-p="${picId}"]`);if(!el){closePanel();return}
 $('pTitle').textContent=el.dataset.t==='k'?'Kinderbild aussuchen':'Bild aussuchen';$('pbar').hidden=true;$('pbar').innerHTML='';$('pBody').innerHTML=picHtml(el.dataset.t);
}
function picHtml(t){
 const cur=S.pics[picId]||{},kid=t==='k';
 const tile=m=>`<button class="tile pat${cur.m===m?' cur':''}" data-pm="${m}" aria-label="Bild ${m}"><svg viewBox="${kid?'-36 -30 72 60':'-50 -50 100 100'}" aria-hidden="true">${kid?DET._kid(m):`<rect x="-50" y="-50" width="100" height="100" fill="${DET._pb[m]||'#fff8ec'}"/>${DET._mot(m,42,42)}`}</svg></button>`;
 return`<p class="sub">Tippe ein Bild an, dann wird es getauscht.</p><div class="pgrid sm">${(kid?KIDM:MOTS).map(tile).join('')}</div>`
  +(kid?'':`<div class="opt"><b>Rahmen</b><div class="sw">${FRAMEC.map(c=>`<button data-pc="${c}" style="background:${c}" aria-label="Rahmenfarbe" aria-pressed="${cur.c===c}"></button>`).join('')}</div></div>`)
  +`<div class="chips" style="margin-top:12px"><button class="chip" data-preset="1">${ICO.reset} Wie am Anfang</button></div>`;
}
function setPic(ch){if(!picId)return;if(ch===null)delete S.pics[picId];else S.pics[picId]=Object.assign({},S.pics[picId],ch);snd('pop');drawBg();renderObjs();const st=$('pBody').scrollTop;renderPanel();$('pBody').scrollTop=st;save()}
let fixId=null;
function openFix(id){if(!FIXP[id])return;fixId=id;if(sel>=0)deselect();openPanel('fix');markFix()}
function markFix(){document.querySelectorAll('#bg .fix.on,#objs .fix.on').forEach(e=>e.classList.remove('on'));if(pMode==='fix'&&fixId)document.querySelectorAll(`#bg .fix[data-x="${fixId}"],#objs .fix[data-x="${fixId}"]`).forEach(e=>e.classList.add('on'))}
const sameKind=id=>{const r=id.split(':')[0],k=FIXP[id].kind;return Object.keys(FIXP).filter(x=>x.split(':')[0]===r&&FIXP[x].kind===k)};
function renderFix(){
 const P=FIXP[fixId];if(!P){closePanel();return}
 $('pTitle').textContent=FIXK[P.kind].t+' ändern';$('pbar').hidden=true;$('pbar').innerHTML='';$('pBody').innerHTML=fixHtml(fixId);
}
function fixHtml(id){
 const P=FIXP[id],K=FIXK[P.kind],cur=fixSt(id),[x,y,w,h]=P.vb,more=sameKind(id).length>1;
 const allB=n=>more&&n?`<div class="chips" style="margin-top:12px"><button class="chip" data-fxall="1">Alle ${n} hier genauso</button></div>`:'';
 const tile=(st,on,n)=>`<button class="tile fixt${on?' cur':''}" data-fx="${st}" aria-label="${n}"><svg viewBox="${x} ${y} ${w} ${h}" aria-hidden="true"><g class="bgs">${P.f(st)}</g></svg><span class="nm">${n}</span></button>`;
 if(K.two){const[p,t]=PFL.dec(cur,P.p0??0);
  return`<p class="sub">Such dir die Pflanze und den Topf aus.</p><div class="opt"><b>Pflanze</b></div><div class="pgrid">${PFL.PL.map(([n],k)=>tile(PFL.enc(k,t),k===p,n)).join('')}</div>`
   +`<div class="opt"><b>Topf</b></div><div class="pgrid">${PFL.TP.map(([n],k)=>tile(PFL.enc(p,k),k===t,n)).join('')}</div>`
   +allB(K.pl)}
 if(P.kind==='fenster'){const[s,c,v]=FEN.dec(cur),sw=(L,k,f)=>L.map(([n,col],q)=>`<button data-fx="${f(q)}" class="${col===null?'orig':col===''?'none':''}" style="background:${col||'#fff8ec'}" aria-label="${n}" title="${n}" aria-pressed="${q===k}">${col===null?ICO.reset:col===''?'<svg viewBox="0 0 24 24"><path d="M5 19L19 5" stroke="#e05a47" stroke-width="3" stroke-linecap="round"/></svg>':''}</button>`).join('');
  return`<p class="sub">Das Fenster bleibt fest. Such dir Form und Farbe aus.</p><div class="opt"><b>Farbe</b><div class="sw">${sw(FEN.CO,c,q=>FEN.enc(s,q,v))}</div>${P.side?'':`<b>Vorhang</b><div class="sw">${sw(FEN.VO,v,q=>FEN.enc(s,c,q))}</div>`}<b>Form</b></div><div class="pgrid">${FEN.FO.map((n,k)=>tile(FEN.enc(k,c,v),k===s,n)).join('')}</div>`+allB('Fenster')+`<div class="chips" style="margin-top:12px"><button class="chip" data-fx="0">${ICO.reset} Wie am Anfang</button></div>`}
 return`<p class="sub">Tippe an, wie ${K.pr} aussehen soll.</p><div class="pgrid">${K.st.map(([n],k)=>`<button class="tile fixt${k===cur?' cur':''}" data-fx="${k}" aria-label="${n}"><svg viewBox="${x} ${y} ${w} ${h}" aria-hidden="true"><g class="bgs">${P.f(k)}</g></svg><span class="nm">${n}</span></button>`).join('')}</div>`
  +allB(K.pl);
}
function setFix(k,all){const ids=all?sameKind(fixId):[fixId];if(k&&FIXP[fixId]?.kind==='fenster')S.flags['fen:'+FEN.dec(k)[0]]=1;ids.forEach(id=>{if(k)S.fix[id]=k;else delete S.fix[id]});snd('swap');drawBg();renderObjs();const st=$('pBody').scrollTop;renderPanel();$('pBody').scrollTop=st;save()}
function fixClick(e){const b=e.target.closest('[data-fx]');if(b){setFix(+b.dataset.fx);return}if(e.target.closest('[data-fxall]'))setFix(fixSt(fixId),true)}
function wandClick(e){
 const q=sel=>e.target.closest(sel);let b;
 if(b=q('[data-wr]')){wRoom=clamp(wRoom+(+b.dataset.wr),0,curRooms().length-1);wLock=Date.now();panTo(wRoom*1600+800-visW()/2);renderPanel();snd('pop');return}
 if(b=q('[data-wc]')){setWand({c:b.dataset.wc});return}
 if(b=q('[data-wp]')){const k=b.dataset.wp,pr=k?WPAP[k][1]:0;if(pr&&!owned('t',k)){openLock('t',k,()=>{closeModal();setWand({p:k})});return}setWand({p:k});return}
 if(b=q('[data-wf]')){setWand({f:b.dataset.wf});return}
 if(q('[data-wreset]')){setWand(null);return}
 if(q('[data-rleer]')){const r=curRooms()[wRoom];openModal(`<h2>${roomName(r)} leer machen?</h2><p>Alle Möbel und Sachen in diesem Raum kommen weg. Figuren bleiben da.</p><div class="chips sl-yn"><button class="btn alt" id="rlNo">Nein</button><button class="btn go" id="rlYes">Leer machen</button></div>`);
  $('rlNo').onclick=closeModal;$('rlYes').onclick=()=>{closeModal();raumLeer(r);sel=-1;renderObjs();renderPanel();save();snd('flip');toast('Alles leer! Jetzt kannst du neu einrichten.',2200)};return}
 if(q('[data-rback]')){roomBack(curRooms()[wRoom]);sel=-1;restock(S.cur);renderObjs();renderPanel();save();snd('ok');toast('Alles steht wieder an seinem Platz!',2000);return}
 if(b=q('[data-pm]')){setPic({m:b.dataset.pm});return}
 if(b=q('[data-pc]')){setPic({c:b.dataset.pc});return}
 if(q('[data-preset]'))setPic(null);
}

/* ---------- Anziehen (im Inventar rechts) ---------- */
const DTABS=[['haare','Haare'],['gesicht','Gesicht'],['kopf','Mützen'],['brille','Brillen'],['oben','Oberteil'],['unten','Hose & Rock'],['schuhe','Schuhe'],['extra','Extras']];
function renderDress(o){
 const c=chCfg(o),robo=c.type==='robo',alien=c.type==='alien';
 const tabs=DTABS.filter(([k])=>robo?['gesicht','oben'].includes(k):!(alien&&k==='haare'));
 if(!tabs.some(t=>t[0]===dTab))dTab=tabs[0][0];
 $('pTitle').textContent=c.name;
 const B=$('pbar');B.hidden=false;B.innerHTML=tabs.map(([k,n])=>`<button class="chip" data-tab="${k}" aria-selected="${k===dTab}">${n}</button>`).join('');
 const sw=(key,list)=>`<div class="sw">${list.map(v=>`<button data-k="${key}" data-v="${v}" style="background:${v}" aria-label="Farbe ${v}" aria-pressed="${c[key]===v}"></button>`).join('')}</div>`;
 const ch=(slot,list)=>`<div class="chips">${list.map(([v,n,pr])=>{const key=slot+':'+v,lk=pr&&!owned('w',key);return`<button class="chip${String(c[slot])===String(v)?' on':''}" data-k="${slot}" data-v="${v}"${lk?` data-lock="${key}"`:''}>${n}${lk?' '+lockIcon:''}</button>`}).join('')}</div>`;
 const tog=(key,label)=>`<button class="chip${c[key]?' on':''}" data-k="${key}" data-v="${c[key]?0:1}">${label}</button>`;
 const body={
  haare:`<b>Frisur</b>${ch('hs',WARD.hs)}<b>Haarfarbe</b>${sw('hair',HAIRPAL)}`,
  gesicht:`<b>Gesicht</b>${ch('mood',WARD.mood)}${robo?'':`<b>Haut</b>${sw('skin',SKINPAL)}<div class="chips">${tog('lashes','Wimpern')}${tog('freckles','Sommersprossen')}</div><b>Bart</b>${ch('beard',WARD.beard)}`}`,
  kopf:`<b>Mützen und Hüte</b>${ch('hat',WARD.hat)}<b>Farbe</b>${sw('hatC',PAL)}`,
  brille:`<b>Brille</b>${ch('glasses',WARD.glasses)}<b>Gestell</b>${sw('glC',PAL)}`,
  oben:robo?`<b>Farbe</b>${sw('topC',PAL)}`:`<b>Oberteil</b>${ch('top',WARD.top)}<b>Farbe</b>${sw('topC',PAL)}<b>Muster</b>${ch('pat',WARD.pat)}`,
  unten:`<b>Hose oder Rock</b>${ch('bot',WARD.bot)}<b>Farbe</b>${sw('botC',PAL)}${c.top==='kleid'||c.top==='kittel'?'<p class="req">Beim Kleid und Kittel sieht man die Hose nur halb oder gar nicht.</p>':''}`,
  schuhe:`<b>Schuhe</b>${ch('shoes',WARD.shoes)}<b>Farbe</b>${sw('shoeC',PAL)}`,
  extra:`<b>Extras</b>${ch('extra',WARD.extra)}<b>Farbe</b>${sw('extraC',PAL)}`
 }[dTab];
 $('pBody').innerHTML=actsHtml(o)+`<div class="opt">${body}</div>`;
}
function dressClick(e){
 const o=scene()[sel];if(!o||o.k!=='c')return;o.o=o.o||{};
 const b=e.target.closest('button[data-k]');if(!b)return;
 if(b.dataset.lock){openLock('w',b.dataset.lock,()=>{closeModal();renderPanel()});return}
 let v=b.dataset.v;if(['lashes','freckles'].includes(b.dataset.k))v=+v;o.o[b.dataset.k]=v;
 if(!dressCounted){dressCounted=true;S.stats.dressed++}
 snd('pop');const st=$('pBody').scrollTop;renderObjs();renderPanel();$('pBody').scrollTop=st;renderCoins();save();
}
function randomDress(o){
 o.o=o.o||{};const pick=a=>a[Math.floor(Math.random()*a.length)],free=slot=>WARD[slot].filter(x=>!x[2]||owned('w',slot+':'+x[0]));
 const c=chCfg(o);if(c.type!=='robo'){['hat','glasses','top','pat','bot','shoes','extra'].forEach(sl=>o.o[sl]=pick(free(sl))[0]);if(c.type!=='alien'){o.o.hs=pick(free('hs'))[0];o.o.hair=pick(HAIRPAL)}}
 ['topC','botC','hatC','shoeC','extraC','glC'].forEach(k=>o.o[k]=pick(PAL));o.o.mood=pick(WARD.mood)[0];
}

/* ---------- Fenster ---------- */
function openModal(html,wide){closeMenu();$('mb').onclick=null;$('mb').innerHTML=html;$('card').classList.toggle('wide',!!wide);$('modal').classList.add('on');$('mx').focus()}
function closeModal(){stopGame();$('modal').classList.remove('on');$('mb').innerHTML='';$('mb').onclick=null;if(inW&&SLOT!=null)drawWorld()}
function stopGame(){if(G){G.timers.forEach(t=>{clearInterval(t);clearTimeout(t)});G=null}}
$('mx').addEventListener('click',closeModal);
$('modal').addEventListener('click',e=>{if(e.target===$('modal'))closeModal()});

/* ---------- Stadt ---------- */
function drawWorld(){
 GAME.classList.remove('weit');
 $('bg').innerHTML=`<g class="bgs welt">${worldBg()}</g>`;
 $('objs').innerHTML=`<g id="wk"><g class="wkin spr">${pShadow(1)+person(CH[S.avatar]||CH.mia)}</g></g>`;
 Aussen.cam(camX,VW);moveWalker(0);Tag.himmel();Tag.malen(true);
}
function goWorld(atStart){
 const from=bldOf(S.cur).id;
 inW=true;S.inW=true;sel=-1;cancelAnimationFrame(anim);BM=false;closePanel();mehr(false);hudOrt();closeMenu();
 GAME.classList.add('inw');updPocket();
 drawWorld();
 $('placeT').textContent='Leo Boka · Stadt';
 setCam(atStart?(S.cam.welt??0):WLM[from].door[0]-VW/2);
 if(!atStart){snd('door');save(1)}
}
let goT;
function goBuilding(id){
 if(!owned('b',id)){openLock('b',id);return}
 const b=BMAP[id],last=bldOf(S.cur).id===id&&owned('f',S.cur)?S.cur:null;
 const f=last||(b.floors.find(f=>f.id==='eg'&&owned('f',f.key))||b.floors.find(f=>owned('f',f.key))).key;
 panTo(WLM[id].door[0]-VW/2);clearTimeout(goT);
 goT=setTimeout(()=>{if(inW){lade();enterFloor(f)}},reduced()?50:450);
}
function openHouse(id){
 const b=BMAP[id];
 openModal(`<h2>${b.name}</h2><p>Wähle eine Etage. Verschlossene Etagen öffnest du mit 5 Aufgaben.</p><div class="house">${b.floors.slice().reverse().map(f=>{const own=owned('f',f.key);
  return`<button class="fr${own?'':' lock'}${f.key===S.cur?' cur':''}" data-f="${f.key}"><svg viewBox="0 0 ${floorW(f.key)} 1000" preserveAspectRatio="xMinYMid slice"><g class="bgs">${floorPic(f.key)}</g></svg><span>${f.name}${own?'':' '+lockIcon}</span></button>`}).join('')}</div><div class="row" style="justify-content:flex-start"><button class="btn alt" id="toMap">Raus in die Stadt</button></div>`,1);
 $('mb').onclick=e=>{const f=e.target.closest('[data-f]');if(f){if(owned('f',f.dataset.f)){closeModal();enterFloor(f.dataset.f)}else openLock('f',f.dataset.f)}if(e.target.id==='toMap'){closeModal();goWorld()}};
}

/* ---------- Freischalten ---------- */
function lockInfo(k,id){
 if(k==='b')return{name:BMAP[id].name,pic:bldPic(id),price:BMAP[id].price||0};
 if(k==='f'){const f=floorOf(id),b=bldOf(id);return{name:`${b.name}: ${f.name}`,pic:`<svg viewBox="0 0 ${floorW(id)} 1000" preserveAspectRatio="xMidYMid slice"><g class="bgs">${floorPic(id)}</g></svg>`,price:0}}
 if(k==='t'){const[nm,pr]=WPAP[id];return{name:`Tapete „${nm}“`,pic:`<svg viewBox="0 0 120 120"><rect width="120" height="120" fill="#9cc6e6"/><rect width="120" height="120" fill="url(#wp-${id})"/></svg>`,price:pr}}
 if(k==='w'){const[slot,v]=id.split(':');const demo=Object.assign({},CH.mia,{[slot]:v});return{name:wardName(id),pic:`<svg viewBox="${view(320,460)}"><g class="spr">${person(demo)}</g></svg>`,price:wardPrice(id)}}
 const d=k==='c'?CH[id]:ITEM[id];return{name:d.name,pic:mini(k,id),price:d.price};
}
function keypad(id){return`<div class="pad" id="${id}"><div class="dots" aria-live="polite"></div><div class="keys">${[1,2,3,4,5,6,7,8,9].map(n=>`<button class="btn alt" data-n="${n}">${n}</button>`).join('')}<button class="btn alt" data-n="del">Löschen</button><button class="btn alt" data-n="0">0</button><button class="btn go" data-n="ok">OK</button></div><p class="msg"></p></div>`}
function wirePad(id,onOk){
 const el=$(id);let v='';
 const show=()=>{el.querySelector('.dots').innerHTML=Array.from({length:Math.max(4,v.length)},(_,k)=>`<i class="${k<v.length?'on':''}"></i>`).join('')};show();
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const n=b.dataset.n;
  if(n==='del')v=v.slice(0,-1);else if(n==='ok'){const r=onOk(v);v='';if(!el.isConnected)return;if(r){el.querySelector('.msg').textContent=r;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}}
  else if(v.length<6)v+=n;show()};
}
function tryCode(v){
 if(Date.now()<LOCK.until)return`Zu viele Versuche. Warte ${Math.ceil((LOCK.until-Date.now())/1000)} Sekunden.`;
 if(hcode(v)===ELT.code){LOCK.fails=0;lset(LK.sperre,LOCK);return true}
 LOCK.fails++;if(LOCK.fails>=5){LOCK.fails=0;LOCK.until=Date.now()+60000}lset(LK.sperre,LOCK);snd('bad');return false;
}
function unlockNow(k,id){
 give(k,id);
 if(k==='b'){const b=BMAP[id],first=b.floors.find(f=>f.id==='eg')||b.floors[0];give('f',first.key);if(b.plot)b.floors.forEach(f=>give('f',f.key))}
 if(k==='f'){give('b',id.split(':')[0])}
 if(k==='b'){(Frisch.dazu[id]||[]).forEach(q=>give('i',q));Neues.menue();Neues.strasse()}
 snd('buy');save();if(pMode)renderPanel();renderCoins();
}
function openLock(k,id,after){
 const info=lockInfo(k,id),c=Lern.kosten(k,id),key=k+':'+id,rich=S.coins>=(c.p||0);
 const done=()=>{unlockNow(k,id);toast(`${info.name} ist offen!`);
  if(after){after();return}
  if(k==='b'){const b=BMAP[id];closeModal();enterFloor((b.floors.find(f=>f.id==='eg')||b.floors[0]).key);return}
  if(k==='f'){closeModal();enterFloor(id);return}
  closeModal()};
 openModal(`<div class="buy">${info.pic}<div><h2>${info.name}</h2>
  ${c.n?`${k==='b'?'<p>Dieses Haus bekommst du, wenn du 10 Mathe-Aufgaben löst.</p>':''}${Lern.knoepfe(c.n,c.nur,(S.lern||{})[key])}`
   :`<p>Eine andere Farbe von etwas, das du schon hast.</p><p class="big preis">${starIcon} ${c.p}</p>${rich?'<button class="btn go" id="doBuy">Mit Sternen kaufen</button>':`<p>Dir ${c.p-S.coins===1?'fehlt noch 1 Stern':`fehlen noch ${c.p-S.coins} Sterne`}. <button class="btn alt" id="toGames">Sterne verdienen</button></p>`}`}
  <details class="ecode"><summary>Mit Eltern-Code öffnen</summary>${ELT.code?keypad('lockpad'):'<p class="req">Es gibt noch keinen Eltern-Code. Er wird im Eltern-Bereich festgelegt.</p>'}</details>
  </div></div>`);
 $('mb').onclick=e=>{const b=e.target.closest('[data-lf]');if(b)Lern.start({key,n:c.n,nur:c.nur,titel:info.name,pic:info.pic,fertig(){S.stats.bought++;done()}},b.dataset.lf)};
 $('doBuy')?.addEventListener('click',()=>{S.coins-=c.p;S.stats.bought++;done()});
 $('toGames')?.addEventListener('click',openGames);
 if(ELT.code)wirePad('lockpad',v=>{const r=tryCode(v);if(r===true){done();return null}return r||'Der Code stimmt leider nicht.'});
}

/* ---------- Eltern-Bereich ---------- */
function codeSetup(after){
 openModal(`<h2>Eltern-Bereich</h2><p>Leg einen Geheimcode mit 4 bis 6 Ziffern fest. Mit ihm schaltest du Häuser, Etagen und alles andere frei. Er gilt für alle Spielstände. Schreib ihn dir auf und verrat ihn nicht!</p>${keypad('pp')}`);
 let first=null;
 wirePad('pp',v=>{if(v.length<4)return'Mindestens 4 Ziffern.';if(!first){first=v;$('pp').querySelector('.msg').textContent='Gib den Code zur Sicherheit noch einmal ein.';return null}
  if(v!==first){first=null;return'Die Codes waren verschieden. Bitte nochmal von vorn.'}setCode(v);after();return null});
}
function openParent(){
 if(!ELT.code){codeSetup(parentPanel);return}
 openModal(`<h2>Eltern-Bereich</h2><p>Bitte den Eltern-Code eingeben.</p>${keypad('pp')}`);
 wirePad('pp',v=>{const r=tryCode(v);if(r===true){parentPanel();return null}return r||'Der Code stimmt leider nicht.'});
}
function parentPanel(){
 const row=(k,id,label)=>`<button class="chip${owned(k,id)?' on':''}" data-k="${k}" data-id="${id}">${owned(k,id)?'Offen':'Zu'} · ${label}</button>`;
 openModal(`<h2>Eltern-Bereich</h2>
  <p class="req">Vorschlag: 30 Minuten lernen = 1 neue Etage. Eine 2 oder besser in der Schulaufgabe = 1 neues Haus. Du entscheidest!</p>
  <h3>Häuser und Etagen</h3>
  ${BUILD.map(b=>`<div class="pblock"><b>${b.name}</b><div class="chips">${row('b',b.id,'Haus')}${b.floors.map(f=>row('f',f.key,f.name)).join('')}</div></div>`).join('')}
  <h3>Sterne schenken</h3><div class="chips"><button class="chip" data-gift="25">+25 Sterne</button><button class="chip" data-gift="100">+100 Sterne</button><button class="chip" data-gift="500">+500 Sterne</button></div>
  <h3>Alles auf einmal</h3><div class="chips"><button class="chip" data-all="c">Alle Figuren</button><button class="chip" data-all="i">Alle Sachen</button><button class="chip" data-all="w">Alle Kleider</button><button class="chip" data-all="t">Alle Tapeten</button></div>
  <h3>Code und Geräte</h3><div class="chips"><button class="chip" id="newCode">Code ändern</button>${window.claude?.use?'':'<button class="chip" id="pSync">Geräte verbinden</button>'}</div>`,1);
 $('mb').onclick=e=>{const b=e.target.closest('button');if(!b)return;
  if(b.dataset.k){const k=b.dataset.k,id=b.dataset.id;
   if(owned(k,id)){if(id==='haus'||id==='haus:eg'){toast('Das bleibt immer offen');return}
    S.own[k]=S.own[k].filter(x=>x!==id);if(k==='b')S.own.f=S.own.f.filter(x=>!x.startsWith(id+':'));
    if(!owned('f',S.cur)||!owned('b',S.cur.split(':')[0]))enterFloor('haus:eg',true)}
   else unlockNow(k,id);
   if(!inW)renderLift();save();parentPanel();return}
  if(b.dataset.gift){addCoins(+b.dataset.gift);snd('coin');toast(`${starIcon} +${b.dataset.gift}`);return}
  if(b.dataset.all){const k=b.dataset.all;if(k==='c')Object.keys(CH).forEach(id=>give('c',id));if(k==='i')IT.forEach(a=>give('i',a[0]));if(k==='w')Object.keys(WARD).forEach(sl=>WARD[sl].forEach(x=>x[2]&&give('w',sl+':'+x[0])));if(k==='t')Object.keys(WPAP).forEach(id=>give('t',id));save();if(pMode)renderPanel();snd('buy');toast('Freigeschaltet!');return}
  if(b.id==='newCode'){codeSetup(()=>{parentPanel();toast('Neuer Code gespeichert')});return}
  if(b.id==='pSync')openSync()};
}

/* ---------- Aufgaben ---------- */
/* ---------- Knöpfe oben, Menü ---------- */
function closeMenu(){$('menu').hidden=true;$('bMenu').setAttribute('aria-expanded','false')}
$('bMenu').onclick=()=>{const open=$('menu').hidden;closeMenu();if(open){$('menu').hidden=false;$('bMenu').setAttribute('aria-expanded','true')}};
document.addEventListener('pointerdown',e=>{if(!$('menu').hidden&&!e.target.closest('#menu,#bMenu'))closeMenu()},true);
$('bMap').onclick=()=>{if(BM){bauAus();return}if(inW){showSlots();return}lade();goWorld()};
/* oben links: im Haus zurück in die Stadt, in der Stadt zu den Spielständen */
function hudOrt(){const b=$('bMap'),t=inW?'Zu den Spielständen':'Raus in die Stadt';b.setAttribute('aria-label',t);b.title=t}
$('bGames').onclick=openGames;$('bCoins').onclick=openGames;$('bTasks').onclick=openTasks;
$('mParent').onclick=()=>{closeMenu();openParent()};
$('bSnd').onclick=()=>{S.snd=!S.snd;renderCoins();save();snd('pop')};
$('place').onclick=()=>{if(inW)toast('Tippe auf ein Haus!');else openHouse(bldOf(S.cur).id)};
const fsEl=document.documentElement,fsOn=()=>document.fullscreenElement||document.webkitFullscreenElement;
if(document.fullscreenEnabled||document.webkitFullscreenEnabled){$('bFull').hidden=false;
 $('bFull').onclick=()=>{closeMenu();try{if(fsOn())(document.exitFullscreen||document.webkitExitFullscreen).call(document);else(fsEl.requestFullscreen||fsEl.webkitRequestFullscreen).call(fsEl)}catch(e){}};
 document.addEventListener('fullscreenchange',()=>{$('fullT').textContent=fsOn()?'Bildschirm verkleinern':'Ganzer Bildschirm'})}
addEventListener('keydown',e=>{
 if(TAF.id)return;
 if($('modal').classList.contains('on')){if(e.key==='Escape')closeModal();return}
 if(SLOT==null)return;
 if(/INPUT|TEXTAREA/.test(document.activeElement?.tagName))return;
 if(e.key==='Escape'){if(!$('menu').hidden)closeMenu();else if(sel>=0&&BM&&(pMode==='i'||pMode==='wand'))deselect();else if(pMode)closePanel();else if(sel>=0)deselect();return}
 if(e.key==='ArrowLeft')panTo(camX-visW()*.5);if(e.key==='ArrowRight')panTo(camX+visW()*.5);
 if(inW){if(e.key==='Enter'||e.key===' '){const b=document.activeElement?.closest?.('.bd');if(b){e.preventDefault();goBuilding(b.dataset.b)}}return}
 if(e.key==='ArrowUp')$('lUp')?.click();if(e.key==='ArrowDown')$('lDn')?.click();
 if((e.key==='Delete'||e.key==='Backspace')&&sel>=0&&!e.target.closest?.('#panel'))doAct('del');
});
/* Bildchen auf den großen Knöpfen */
function hudIcons(){
 if(!$('icoC'))return;$('icoC').setAttribute('viewBox','-118 -398 236 236');$('icoC').innerHTML=`<g class="spr">${person(CH[S.avatar]||CH.mia)}</g>`;
 $('icoI').setAttribute('viewBox','-186 -236 372 268');$('icoI').innerHTML=`<g class="spr">${ITEM.sofa.svg}</g>`;
}
let hintT;
function showHint(){if((S.hint||0)>=4)return;S.hint=(S.hint||0)+1;const h=$('hint');h.textContent='Figuren kannst du einfach ziehen. Oben rechts auf die Formen und dann auf den Stuhl tippen: Dann kannst du alles einrichten.';h.classList.remove('off');clearTimeout(hintT);hintT=setTimeout(hideHint,9000)}
function hideHint(){$('hint').classList.add('off')}

/* ---------- Spielstände ---------- */
const AVS=['mia','ben','noah','lina','emil','lu','robo','nova'];
const SLC=['#ff9aa8','#ffd23f','#93d9ab'];
const esc=v=>String(v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const icoHouse='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 11.5L12 4l8.5 7.5M6 10v10h12V10" fill="#fff8ec" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const icoPen='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 19l1-4.5L15.5 5a2.1 2.1 0 0 1 3 3L9 17.5Z" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/><path d="M13.5 7l3 3" stroke="currentColor" stroke-width="2.4"/></svg>';
const icoBin='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M9.5 7V4.8h5V7M7 7l1 13h8l1-13" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>';
const icoCloud='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18.5h10.5a4 4 0 0 0 .6-8 5.5 5.5 0 0 0-10.6-1.2A4.6 4.6 0 0 0 7 18.5Z" fill="#fff" stroke="currentColor" stroke-width="2.3" stroke-linejoin="round"/></svg>';
function avatarSvg(id){if(!CH[id])id='mia';const[w,h]=sizeOf('c',id),a=w*.74;return`<svg viewBox="${(-a/2).toFixed(0)} ${(-h+2).toFixed(0)} ${a.toFixed(0)} ${a.toFixed(0)}" aria-hidden="true"><g class="spr">${person(CH[id])}</g></svg>`}
function wann(t){
 if(!t)return'';const now=new Date(),d0=new Date(now.getFullYear(),now.getMonth(),now.getDate()).getTime();
 if(t>=d0)return'Heute gespielt';const n=Math.ceil((d0-t)/864e5);if(n<=1)return'Gestern gespielt';if(n<7)return`Vor ${n} Tagen gespielt`;
 return'Gespielt am '+new Date(t).toLocaleDateString('de-DE',{day:'numeric',month:'long'});
}
function renderSlots(){
 $('slotGrid').innerHTML=[1,2,3].map(n=>{
  const r=lget(LK.slot(n)),c=SLC[n-1];
  if(!isGame(r))return`<button class="slot leer" data-act="new" data-n="${n}" style="--c:${c}"><span class="sl-av sl-plus"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5.5v13M5.5 12h13" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/></svg></span><span class="sl-txt"><b class="sl-name">Neues Spiel</b><span class="sl-when">Platz ${n} ist frei</span></span></button>`;
  const name=esc(r.name||'Spielstand '+n);
  return`<div class="slot" style="--c:${c}"><button class="sl-main" data-act="play" data-n="${n}"><span class="sl-av">${avatarSvg(r.avatar)}</span><span class="sl-txt"><b class="sl-name">${name}</b><span class="sl-stats"><span>${starIcon}${r.coins|0}</span><span>${icoHouse}${(r.own.b||[]).length} ${(r.own.b||[]).length===1?'Haus':'Häuser'}</span></span><span class="sl-when">${wann(r.t)}</span></span><span class="btn sl-go">Spielen</span></button><button class="rb sl-edit" data-act="edit" data-n="${n}" aria-label="${name}: Name und Bild ändern" title="Ändern">${icoPen}</button><button class="rb sl-del" data-act="del" data-n="${n}" aria-label="${name} löschen" title="Löschen">${icoBin}</button></div>`;
 }).join('');
 renderSyncPill();
}
function syncText(){
 const st=Sync.state,k=Sync.kind;
 if(k==='claude')return st==='offline'?'Gerade offline':'Im Claude-Konto gespeichert';
 if(!k)return window.claude?.use?'Auf diesem Gerät gespeichert':'Geräte verbinden';
 return{ok:'Auf allen Geräten gleich',laedt:'Lädt …',speichert:'Speichert …',offline:'Offline – speichert später',schluessel:'Schlüssel prüfen'}[st]||'';
}
function renderSyncPill(){const b=$('bSync');b.innerHTML=icoCloud+`<span>${syncText()}</span>`;b.dataset.st=Sync.kind?Sync.state:'lokal'}
function withCode(msg,fn){
 if(!ELT.code){fn();return}
 openModal(`<h2>Eltern-Code</h2><p>${msg}</p>${keypad('wc')}`);
 wirePad('wc',v=>{const r=tryCode(v);if(r===true){fn();return null}return r||'Der Code stimmt leider nicht.'});
}
function editSlot(n,isNew){
 const r=isNew?null:lget(LK.slot(n));if(!isNew&&!isGame(r))return;
 let av=r&&r.avatar||AVS[(n-1)*2%AVS.length];
 openModal(`<h2>${isNew?'Neues Spiel':'Spielstand ändern'}</h2><p class="sl-q">Wie heißt du?</p><input id="slName" class="inp" maxlength="16" autocomplete="off" placeholder="Dein Name" value="${esc(r&&r.name||'')}" aria-label="Name"><p class="sl-q">Such dir ein Bild aus:</p><div class="avs">${AVS.map(id=>`<button class="av" data-av="${id}" aria-pressed="${id===av}" aria-label="${esc(CH[id].name)}">${avatarSvg(id)}</button>`).join('')}</div><button class="btn go sl-ok" id="slOk">${isNew?'Los geht’s!':'Fertig'}</button>`);
 $('mb').onclick=e=>{const b=e.target.closest('[data-av]');if(!b)return;av=b.dataset.av;$('mb').querySelectorAll('[data-av]').forEach(x=>x.setAttribute('aria-pressed',x===b));snd('pop')};
 $('slOk').onclick=()=>{
  const name=$('slName').value.trim().slice(0,16);
  if(isNew){const s=fresh();s.name=name;s.avatar=av;s.t=Date.now();lset(LK.slot(n),s);Sync.mark('slot'+n);closeModal();snd('door');openSlot(n);return}
  const s=lget(LK.slot(n));if(isGame(s)){s.name=name;s.avatar=av;s.t=Date.now();lset(LK.slot(n),s);Sync.mark('slot'+n)}
  closeModal();renderSlots();
 };
}
function delSlot(n){
 const r=lget(LK.slot(n));if(!isGame(r))return;const name=esc(r.name||'Spielstand '+n);
 withCode('Zum Löschen den Eltern-Code eingeben.',()=>{
  openModal(`<h2>„${name}“ löschen?</h2><p>Alles in diesem Spielstand ist dann weg: Sterne, Häuser und eingerichtete Räume.</p><div class="chips sl-yn"><button class="btn alt" id="slNo">Behalten</button><button class="btn go" id="slYes">Löschen</button></div>`);
  $('slNo').onclick=closeModal;
  $('slYes').onclick=()=>{lset(LK.slot(n),{leer:true,t:Date.now()});Sync.mark('slot'+n);closeModal();renderSlots();snd('flip');toast('Spielstand gelöscht')};
 });
}
function openSync(){
 if(window.claude?.use){openModal(`<h2>Speichern</h2><p>${Sync.kind==='claude'?'Die Spielstände sind in deinem Claude-Konto gespeichert und überall gleich, wo du Leo Boka in Claude öffnest.':'Die Spielstände sind auf diesem Gerät gespeichert.'}</p>`);return}
 const tok=lget(LK.token);
 if(tok&&Sync.kind==='gh'&&Sync.state!=='schluessel'){
  const zeit=Sync.lastOk?new Date(Sync.lastOk).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}):'';
  openModal(`<h2>Geräte verbunden</h2><p>Die Spielstände liegen in deinem privaten GitHub-Repo und sind auf allen verbundenen Geräten gleich.</p><p class="req">${syncText()}${zeit&&Sync.state==='ok'?' · zuletzt abgeglichen um '+zeit+' Uhr':''}</p><div class="chips sl-yn"><button class="btn" id="syNow">Jetzt abgleichen</button><button class="btn alt" id="syOff">Dieses Gerät trennen</button></div>`);
  $('syNow').onclick=async()=>{$('syNow').disabled=true;await Sync.flushNow();await Sync.pull();if($('syNow'))openSync();if(!$('slots').hidden)renderSlots()};
  $('syOff').onclick=()=>withCode('Zum Trennen den Eltern-Code eingeben.',()=>{ldel(LK.token);ldel(LK.verbunden);Sync.stop();closeModal();if(!$('slots').hidden)renderSlots();toast('Getrennt. Die Spielstände bleiben auf diesem Gerät.',2400)});
  return;
 }
 openModal(`<h2>Geräte verbinden</h2><p>Mit dem GitHub-Schlüssel sind die Spielstände auf allen Geräten gleich. Der Schlüssel bleibt nur auf diesem Gerät gespeichert.</p><form id="syForm" class="syf"><input id="syTok" class="inp" type="password" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="github_pat_…" aria-label="GitHub-Schlüssel" required><button class="btn go" type="submit">Verbinden</button></form><p class="req" id="syMsg">${tok&&Sync.state==='schluessel'?'Der gespeicherte Schlüssel funktioniert nicht mehr. Bitte neu eingeben.':''}</p>`);
 $('syForm').onsubmit=async e=>{e.preventDefault();const v=$('syTok').value.trim();if(!v)return;$('syMsg').textContent='Verbinde …';
  const err=await connectGh(v);if(err){if($('syMsg'))$('syMsg').textContent=err;return}
  closeModal();if(!$('slots').hidden)renderSlots();toast('Verbunden! Die Spielstände sind jetzt auf allen Geräten gleich.',2600)};
}
async function connectGh(tok){
 const be=ghBackend(tok);
 try{await be.check()}catch(e){return e.code==='schluessel'?`Der Schlüssel passt nicht. Er braucht Zugriff auf das Repo „${DATEN_REPO.split('/')[1]}“ mit „Contents: Read and write“.`:'Keine Verbindung. Ist das Gerät online?'}
 lset(LK.token,tok);await Sync.use(be);return null;
}
function openSlot(n,s){
 const r=s||lget(LK.slot(n));if(!isGame(r)){showSlots();return}
 if(r.gv>GV){showSlots();toast('Das Spiel wird erst aktualisiert. Bitte gleich nochmal antippen.',3200);Version.pruef(true);return}
 SLOT=n;S=fix(r);
 IT.filter(x=>!x[3]).forEach(x=>give('i',x[0]));Object.keys(CH).filter(k=>!CH[k].price).forEach(k=>give('c',k));Neues.start();
 if(!owned('f',S.cur))S.cur='haus:eg';
 $('slots').hidden=true;GAME.classList.remove('onsl');
 sel=-1;BM=false;closePanel();closeMenu();lade();
 fitStage();renderCoins();hudIcons();
 if(S.inW)goWorld(true);else enterFloor(S.cur,true);
 if(!S.inW)showHint();
 save(1);
}
function showSlots(){
 if(SLOT!=null){save(1);Sync.flushNow()}
 SLOT=null;sel=-1;BM=false;closePanel();mehr(false);closeMenu();if($('modal').classList.contains('on'))closeModal();
 cancelAnimationFrame(anim);hideHint();
 GAME.classList.add('onsl');$('slots').hidden=false;$('slots').scrollTop=0;
 slotsBg();renderSlots();Sync.pullSoon();
}
let slBg=false;
function slotsBg(){
 if(slBg)return;slBg=true;
 const keep=S;let s='';
 try{S={own:{b:BUILD.map(b=>b.id),f:BUILD.flatMap(b=>b.floors.map(f=>f.key)),c:[],i:[],w:[]},flags:{},scenes:{}};s=worldBg()}catch(e){}
 S=keep;worldCache={k:'',s:''};
 $('slotsBg').innerHTML=`<g class="bgs">${s}</g>`;
}
$('slotGrid').onclick=e=>{const b=e.target.closest('[data-act]');if(!b)return;const n=+b.dataset.n,a=b.dataset.act;
 if(a==='play'){snd('door');openSlot(n)}else if(a==='new')editSlot(n,true);else if(a==='edit')editSlot(n,false);else if(a==='del')delSlot(n)};
$('bSync').onclick=openSync;
$('mSlots').onclick=()=>{closeMenu();showSlots()};

/* ---------- Abgleich ---------- */
async function syncStart(){
 if(window.claude?.use){
  try{const[db,user]=await Promise.all([claude.use('db'),claude.use('user')]);if(!db||!user)return;const id=await user.id();if(id)await Sync.use(cdBackend(db,id))}catch(e){}
  return;
 }
 const tok=lget(LK.token);if(tok)await Sync.use(ghBackend(tok));
}
let keyWarned=false;
Sync.hooks((n,data)=>{
 if(n==='fotos'){Fotos.laden();if(SLOT!=null&&S&&!inW)renderObjs();return}
 if(n==='eltern'){ELT=data&&data.t!=null?data:{code:null,t:0};return}
 const k=+n.slice(4);
 if(!$('slots').hidden)renderSlots();
 if(k!==SLOT)return;
 if(!isGame(data)){SLOT=null;showSlots();toast('Dieser Spielstand wurde auf einem anderen Gerät gelöscht.',2800);return}
 S=fix(data);Neues.start();sel=-1;BM=false;closePanel();if($('modal').classList.contains('on'))closeModal();
 renderCoins();hudIcons();if(S.inW)goWorld(true);else enterFloor(S.cur,true);
 toast('Neuer Stand von einem anderen Gerät',2200);
},st=>{
 if(!$('slots').hidden)renderSyncPill();
 if(st==='schluessel'&&!keyWarned&&Sync.kind==='gh'){keyWarned=true;toast('Speichern auf anderen Geräten klappt gerade nicht. Eltern: Schlüssel prüfen.',3200)}
},n=>{if(SLOT===+n.slice(4)&&S){delete S.alt;S.gv=GV}});
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='hidden')Sync.flushNow(true);else{Version.pruef();Sync.pullSoon()}});
addEventListener('pagehide',()=>Sync.flushNow(true));
setInterval(()=>{if(!$('slots').hidden&&document.visibilityState==='visible'){Version.pruef();Sync.pullSoon()}},30000);

/* ---------- Start ---------- */
/* der frühere einzelne Spielstand wird Spielstand 1 */
function migrate(d){
 let old=lget(LK.alt);const h=d&&!d.slot&&d.s;
 if(h&&(!old||(h.t||0)>=(old.t||0)))old=h;
 if(!old||!old.own)return false;
 if(!lget(LK.slot(1))){const s=Object.assign({},old);delete s.code;delete s.fails;delete s.lockUntil;lset(LK.slot(1),s)}
 if(old.code&&!lget(LK.eltern))lset(LK.eltern,{code:old.code,t:old.t||1});
 ldel(LK.alt);return true;
}
function start(d){
 const mig=migrate(d);
 ELT=lget(LK.eltern)||{code:null,t:0};Fotos.laden();
 fitStage();
 if(d&&d.slot&&isGame(d.s))openSlot(d.slot,d.s);
 else if(mig&&d&&d.s&&!d.slot)openSlot(1);
 else showSlots();
 syncStart();Version.pruef();
}
addEventListener('resize',fitStage);
if(window.ResizeObserver)new ResizeObserver(()=>fitStage()).observe(svg);
const hot=window.claude?.hot;
hot?.snapshot?.(()=>({slot:SLOT,s:SLOT!=null?S:null}));
hot&&hot.ready?hot.ready(start):start(hot?.data??{});
