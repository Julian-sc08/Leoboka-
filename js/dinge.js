/* Dinge: Alles, was früher fest in die Räume gemalt war, ist hier eine eigene Sache zum Bewegen.
   Die Bilder kommen weiter aus rooms.js, deco.js, details.js und fg.js (mit OB markiert). splitObs trennt sie vom Hintergrund.
   ORTE (orte.js, erzeugt) sagt, wo jede Sache am Anfang steht. Kennung: '@raum/Name' oder '@raum/Name3'. */
/* Bild zerlegen: bg = Hintergrund ohne Dinge, obs = die Dinge samt ihren äußeren <g>-Gruppen */
function splitObs(s){
 const re=/<(\/?)g\b([^>]*)>/g,st=[],obs=[];let bg='',last=0,cur=null,depth=0,m;
 while(m=re.exec(s)){
  if(cur){if(m[1]){if(--depth===0){cur.svg=cur.pre+s.slice(cur.from,m.index)+'</g>'.repeat(cur.n);delete cur.pre;delete cur.from;delete cur.n;obs.push(cur);cur=null;last=re.lastIndex}}else depth++;continue}
  if(m[1]){st.pop();continue}
  if(m[2].startsWith(' class="ob"')){const a=k=>(m[2].match(new RegExp(` data-${k}="([^"]*)"`))||[])[1];
   bg+=s.slice(last,m.index);depth=1;cur={n:0,name:a('n'),ty:a('ty')||'',z:(a('z')||'').split(';').filter(Boolean).map(q=>q.split(',').map(Number)),c:a('c')?1:0,hc:a('hc')||'',pre:st.join(''),from:re.lastIndex};cur.n=st.length;continue}
  st.push(m[0]);
 }
 return{bg:bg+s.slice(last),obs};
}
/* alle Dinge eines Raums in Mal-Reihenfolge */
const _obsC={};
function obsOf(r){
 const a=roomArt(r),dyn=(FG[r]||[]).some(p=>p.dyn);if(_obsC[r]&&_obsC[r].a===a&&!dyn)return _obsC[r].list;
 const list=[];[a.art,a.deco,a.det].forEach((s,n)=>splitObs(s).obs.forEach(o=>{o.rm=!n;list.push(o)}));
 (FG[r]||[]).forEach(p=>{if(p.wand||p.door)return;const q=splitObs(p.dyn?p.dyn():p.svg);
  list.push({name:FGN[r]||'Theke',ty:'s',z:[],c:0,svg:q.bg,back:p.back||'',fg:p});q.obs.forEach(o=>list.push(Object.assign(o,{onfg:1})))});
 const n={};list.forEach(o=>{n[o.name]=(n[o.name]||0)+1;o.key=o.name+(n[o.name]>1?n[o.name]:'')});
 const by={};list.forEach(o=>by[o.key]=o);_obsC[r]={a,list,by};return list;
}
const obOf=(r,key)=>{obsOf(r);return _obsC[r].by[key]};

/* ---------- Die Dinge als Sachen (ITEM) ---------- */
const PROPS={},ROOMF={}; /* Raum → Liste der Kennungen; Raum → Etage */
BUILD.forEach(b=>b.floors.forEach(f=>f.rooms.forEach((r,k)=>ROOMF[r]={key:f.key,k})));
class Ding{
 get _ob(){return obOf(this.room,this.key)}
 wrap(s){return s?`<g transform="translate(${-this.ax} ${-this.hy})">${s}</g>`:''}
 get svg(){const o=this._ob;if(!o)return'';if(this._o===o)return this._s;this._o=o;return this._s=this.wrap((o.back||'')+o.svg)}
}
class DingPit extends Ding{get svgB(){return this.wrap(this._ob.back)}get svgF(){return this.wrap(this._ob.svg)}}
Object.keys(ORTE).forEach(r=>{const F=ROOMF[r];if(!F)return;const n={},ids=PROPS[r]=[];
 ORTE[r].split('|').forEach((row,i)=>{const[a,x,y,w,h,ty,par,c,z]=row.split(' '),name=ORTN[a];n[name]=(n[name]||0)+1;
  const key=name+(n[name]>1?n[name]:''),id='@'+r+'/'+key,p=(FG[r]||[]).find(q=>!q.wand&&!q.door),fg=par===undefined&&p&&name===FGN[r]&&p.yb===+y?p:null;
  const it=Object.assign(fg&&fg.pit?new DingPit():new Ding(),{prop:1,name,room:r,key,idx:i,ord:F.k*1000+i,floor:F.key,ax:+x,hx:+x+F.k*1600,hy:+y,w:+w,h:+h,price:0,noShop:1,noSh:1,cat:'',par:par===undefined?-1:+par,c:+c||0});
  if(ty==='0')it.flat=1;if(ty==='1')it.hang=1;
  if(z){it.z=z.split('+').map(q=>q.split('/').map(Number));const xs=it.z.flatMap(q=>[q[0]-it.ax,q[1]-it.ax]),ys=it.z.map(q=>q[2]-it.hy);
   it.shelves=it.z.map(q=>[q[2]-it.hy,q[0]-it.ax,q[1]-it.ax]);
   it.inR=[Math.min(...xs),Math.max(...xs),it.c&&it.z.length>1?Math.min(-it.h,...ys.map(q=>q-60)):Math.min(...it.z.map(q=>q[2]-it.hy-(q[3]||70))),Math.max(...ys)+12]}
  if(fg){it.fg=[fg.x1-it.ax,fg.x2-it.ax,fg.yb-fg.yt,fg.d,fg.top!==false];if(fg.pit)it.inR=[-it.w/2+20,it.w/2-20,-(fg.yb-fg.yt)-fg.d,-30]}
  ids.push(id);ITEM[id]=it})});
/* Bänke und Stühle zum Hinsetzen */
{const seat=(n,p)=>Object.keys(PROPS).forEach(r=>PROPS[r].forEach(id=>{const it=ITEM[id];if(it.name===n)SEAT[id]=p(it)}));
 seat('Wartestuhl',it=>[[0,-(it.h-90)]]);seat('Baumschaukel',it=>[[0,-14]]);
 seat('Bank',it=>{const y=it.room==='umkleide'?-it.h+12:-62;return it.w>200?[[-it.w*.3,y],[0,y],[it.w*.3,y]]:[[-26,y],[26,y]]});}

const propOf=o=>{const it=o&&o.k==='i'?ITEM[o.r]:null;return it&&it.prop?it:null};
/* steht es noch genau da, wo es am Anfang war? */
const atHome=(o,cur=S.cur)=>{const it=propOf(o);return!!it&&it.floor===cur&&o.x===it.hx&&o.y===it.hy&&o.f===1&&o.s===1};
const pureHome=(o,cur)=>atHome(o,cur)&&Object.keys(o).length===6;
/* gehört es noch zu seiner Unterlage (Glas auf dem Brett, Zettel an der Pinnwand)? */
const attached=(o,it,q)=>{const p=ITEM[q.r],a=o.s/q.s;return Math.abs(o.x-q.x-q.f*q.s*(it.hx-p.hx))<1.6&&Math.abs(o.y-q.y-q.s*(it.hy-p.hy))<1.6};
const floorProps=key=>floorOf(key).rooms.flatMap(r=>PROPS[r]||[]);

/* ---------- Umfärben ---------- */
const FARB=[['#e05a47','Rot'],['#ff8fa3','Rosa'],['#f2a65a','Orange'],['#f2d15c','Gelb'],['#8cc96b','Grün'],['#5ec7c2','Türkis'],['#4fa3e0','Blau'],['#9b7ad8','Lila'],['#a5683f','Braun'],['#f7f2e8','Weiß'],['#4b5060','Schwarz']];
const h2l=c=>{const n=parseInt(c.slice(1),16),r=(n>>16)/255,g=(n>>8&255)/255,b=(n&255)/255,M=Math.max(r,g,b),m=Math.min(r,g,b),d=M-m,l=(M+m)/2;let h=0;if(d)h=M===r?((g-b)/d+6)%6:M===g?(b-r)/d+2:(r-g)/d+4;return[h*60,d?d/(1-Math.abs(2*l-1)):0,l]};
const l2h=(h,s,l)=>{const a=s*Math.min(l,1-l),f=n=>{const k=(n+h/30)%12;return Math.round(255*(l-a*Math.max(-1,Math.min(k-3,9-k,1)))).toString(16).padStart(2,'0')};return'#'+f(0)+f(8)+f(4)};
const _faC=new Map();
function recolor(svg,to){
 const key=to+svg;if(_faC.has(key))return _faC.get(key);if(_faC.size>400)_faC.clear();
 const full=c=>c.length===4?'#'+[...c.slice(1)].map(q=>q+q).join(''):c,cnt={},sat=q=>q[1]*(1-Math.abs(2*q[2]-1));
 let first=null;(svg.match(/fill="#[0-9a-fA-F]{3,6}"/g)||svg.match(/(?:stroke|fill):#[0-9a-fA-F]{3,6}/g)||[]).forEach(m=>{const c=full(m.match(/#\w+/)[0].toLowerCase()),q=h2l(c);if(q[2]<.2||(q[2]>.97&&sat(q)<.05))return;cnt[c]=(cnt[c]||0)+1;first??=c});
 const main=first||'#ffffff',D=h2l(main),T=h2l(to),neu=sat(D)<.14;
 const out=svg.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g,c0=>{const c=full(c0.toLowerCase()),q=h2l(c);if(q[2]<.2&&c!==main)return c0;const g=sat(q)<.14,dh=Math.abs((q[0]-D[0]+540)%360-180);
  if(neu?!(g&&Math.abs(q[2]-D[2])<.3):g||dh>32)return c0;return l2h(T[0],T[1],Math.max(.08,Math.min(.97,T[2]+(q[2]-D[2])*.9)))});
 _faC.set(key,out);return out;
}
/* Am Anfang ragen manche Sachen hinter die Seitenwand, die Decke oder etwas davor. Solange sie da stehen, sieht man nur den freien Teil. */
function homeClip(it){
 if(it._cl!==undefined)return it._cl;const o=it._ob;if(!o||it.fg)return it._cl='';
 if(o.hc){const[x,y,w,h]=o.hc.split(',').map(Number);return it._cl=`M${x} ${y}h${w}v${h}h${-w}Z`}
 const x1=it.ax-it.w/2,x2=it.ax+it.w/2,inn=isIn(it.room);
 if(!inn)return it._cl=x1<0||x2>1600?'M0 -400H1600V1400H0Z':'';
 if(o.rm&&it.room!=='dachboden'&&(x1<BXS||x2>1600-BXS))return it._cl=`M${BXS} ${CT}H${1600-BXS}V${FY}L${1600-BXC} ${FB}H${BXC}L${BXS} ${FY}Z`;
 if(x1<0||x2>1600)return it._cl=`M0 ${CT}H1600V1100H0Z`;
 return it._cl=it.hy-it.h<CT+4?`M-400 ${CT}H2000V1100H-400Z`:'';
}
/* Bild eines Dings (l: b = hinten, f = vorne) */
function propSvg(o,l){
 const it=ITEM[o.r];let s=l==='b'?it.svgB:l==='f'?it.svgF:it.svg;
 if(o.fa&&s)s=recolor(s,o.fa);
const cl=atHome(o)?homeClip(it):'';if(cl){const id='hc'+it.ord+(l||'');s=`<clipPath id="${id}"><path transform="translate(${-it.ax} ${-it.hy})" d="${cl}"/></clipPath><g clip-path="url(#${id})">${s}</g>`}
 return s||'';
}
const propHit=it=>{if(it.w>=56&&it.h>=56)return'';const w=Math.max(it.w+8,46),h=Math.max(it.h+8,46);return`<rect class="n hit" x="${-w/2}" y="${-it.h/2-h/2}" width="${w}" height="${h}" fill="transparent"/>`};

/* ---------- Spielstand klein halten ----------
   Dinge, die noch an ihrem Platz sind, werden nicht gespeichert. S.off[Etage] = Dinge, die dort nicht mehr (genau so) stehen. */
let MAT=null;
const offList=(sc,key)=>{const home=new Set(sc.filter(o=>pureHome(o,key)).map(o=>o.r));return floorProps(key).filter(id=>!home.has(id))};
const slim=(sc,key)=>sc.filter(o=>!pureHome(o,key));
function materialize(key){
 if(MAT&&MAT.s===S&&MAT.key===key)return;
 S.off=S.off||{};const sc=S.scenes[key],off=new Set(S.off[key]||[]);sc.forEach(o=>{if(propOf(o))off.add(o.r)});
 sc.unshift(...floorProps(key).filter(id=>!off.has(id)).map(id=>({k:'i',r:id,x:ITEM[id].hx,y:ITEM[id].hy,f:1,s:1})));MAT={s:S,key};
}
function dematerialize(){
 if(MAT&&MAT.s===S&&S.scenes[MAT.key]){const l=offList(S.scenes[MAT.key],MAT.key);S.scenes[MAT.key]=slim(S.scenes[MAT.key],MAT.key);S.off=S.off||{};if(l.length)S.off[MAT.key]=l;else delete S.off[MAT.key]}
 MAT=null;
}
/* der Spielstand, wie er gespeichert wird */
function packS(){
 if(!MAT||MAT.s!==S||!S.scenes[MAT.key])return S;const k=MAT.key,l=offList(S.scenes[k],k),off=Object.assign({},S.off);if(l.length)off[k]=l;else delete off[k];
 return Object.assign({},S,{off,scenes:Object.assign({},S.scenes,{[k]:slim(S.scenes[k],k)})});
}
/* alle Dinge eines Raums wieder an ihren Platz */
function roomBack(r){
 const key=ROOMF[r].key,mine=new Set(PROPS[r]||[]),out=o=>o.k==='i'&&mine.has(o.r);
 for(const k in S.scenes)S.scenes[k]=S.scenes[k].filter(o=>!out(o));
 S.pocket=S.pocket.filter(g=>{g.car=g.car.filter(o=>!out(o));return!out(g.o)});
 const F=ROOMF[r].k,ps=(PROPS[r]||[]).map(id=>({k:'i',r:id,x:ITEM[id].hx,y:ITEM[id].hy,f:1,s:1}));
 if(MAT&&MAT.s===S&&MAT.key===key)S.scenes[key].unshift(...ps);
 else if(S.off&&S.off[key]){S.off[key]=S.off[key].filter(id=>!mine.has(id));if(!S.off[key].length)delete S.off[key]}
}
const roomMoved=r=>!!scene()&&(PROPS[r]||[]).length!==scene().filter(o=>propOf(o)&&ITEM[o.r].room===r&&pureHome(o,S.cur)).length;

/* ---------- Was passiert mit den Sachen darauf, wenn etwas verschwindet ---------- */
function dropKids(host,kids){
 const sc=scene(),h=propOf(host);if(!h)return;
 kids.forEach(q=>{const it=propOf(q),j=sc.indexOf(q);if(j<0)return;
  const onRow=!it||it.par<0||(ITEM[PROPS[it.room][it.par]].z||[]).some(z=>Math.abs(z[2]-it.hy)<=9)||h.fg;
  if(q.p||!onRow){unlinkAt(j);sc.splice(j,1);return}
  if(q.k==='i'&&lay(q)===2&&!q.hb&&q.y<FY+30)q.y=FY+40+Math.round(Math.random()*150)});
}
/* Größer, Kleiner, Spiegeln: was dazugehört, macht mit */
function withKids(i,fn){
 const sc=scene(),o=sc[i],kids=propOf(o)?carriedBy(i).map(j=>sc[j]):[],x=o.x,y=o.y,f=o.f,s=o.s;fn();
 const r=o.s/s,m=o.f*f;kids.forEach(q=>{q.x=x+(q.x-x)*r*m;q.y=y+(q.y-y)*r;if(q.k==='i'){q.s=Math.max(.1,+(q.s*r).toFixed(4))}q.f*=m});
}

/* ---------- Supermarkt: Waren hängen an ihrem Regal ---------- */
const _shH={};
function shopHosts(key){
 return _shH[key]??=SHOP[key].list.map(([,x,y])=>floorProps(key).find(id=>{const it=ITEM[id],dx=x-(it.hx-it.ax);
  if(it.fg)return x>it.hx+it.fg[0]&&x<it.hx+it.fg[1]&&y>it.hy-it.fg[2]-it.fg[3]-34&&y<it.hy-it.fg[2]+14;
  return it.z&&it.z.some(z=>dx>z[0]-4&&dx<z[1]+4&&Math.abs(z[2]-y)<=9)})||null);
}
/* wo gehört Platz si gerade hin? null = das Regal ist weg */
function shopPos(key,si){
 const[,x,y]=SHOP[key].list[si],h=shopHosts(key)[si];if(!h)return{x,y,s:1};
 const q=S.scenes[key].find(o=>o.r===h);if(!q)return null;const it=ITEM[h];
 return{x:q.x+q.f*q.s*(x-it.hx),y:q.y+q.s*(y-it.hy),s:q.s};
}

/* ---------- Aussuchen im Bereich rechts ---------- */
const pick1=(s,k)=>(s.match(new RegExp(` data-${k}="([^"]+)"`))||[])[1];
function propPanel(o){
 const it=ITEM[o.r],s=it.svg,p=pick1(s,'p'),x=pick1(s,'x'),t=pick1(s,'t="[^"]*" data-t')||null,taf=(s.match(/class="tfl" data-t="([^"]+)"/)||[])[1];let h='';
 if(taf)h+=`<div class="chips"><button class="chip" data-ptaf="${taf}">Darauf malen</button></div>`;
 if(p){picId=p;h+=picHtml((s.match(/data-p="[^"]+" data-t="(\w)"/)||[])[1])}
 else if(x&&FIXP[x]){fixId=x;h+=fixHtml(x)}
 else h+=`<div class="opt"><b>Farbe</b><div class="sw">${FARB.map(([c,n])=>`<button data-fa="${c}" style="background:${c}" aria-label="${n}" aria-pressed="${o.fa===c}"></button>`).join('')}</div></div><div class="chips" style="margin-top:12px"><button class="chip" data-fa="">${ICO.reset} Farbe wie am Anfang</button></div>`;
 if(!atHome(o)&&it.floor===S.cur)h+=`<div class="chips" style="margin-top:12px"><button class="chip" data-phome="1">${ICO.reset} Zurück an den alten Platz</button></div>`;
 return h;
}
function propClick(e){
 const o=scene()[sel];if(!propOf(o))return false;const q=c=>e.target.closest(c);let b;
 if(b=q('[data-fa]')){if(b.dataset.fa)o.fa=b.dataset.fa;else delete o.fa;snd('swap')}
 else if(b=q('[data-ptaf]')){openTafel(b.dataset.ptaf);return true}
 else if(b=q('[data-phome]')){const it=ITEM[o.r];withKids(sel,()=>{o.s=1;o.f=1});moveObj(sel,it.hx-o.x,it.hy-o.y);delete o.hb;delete o.hk;o.x=it.hx;o.y=it.hy;snd('pop')}
 else if(q('[data-pm],[data-pc],[data-preset]')){wandClick(e);return true}
 else if(q('[data-fx],[data-fxall]')){fixClick(e);return true}
 else return false;
 const st=$('pBody').scrollTop;renderObjs();renderPanel();$('pBody').scrollTop=st;save();return true;
}
