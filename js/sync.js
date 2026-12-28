/* Leo Boka: Spielstände speichern und zwischen Geräten abgleichen.
   Alles liegt zuerst im Browser. Abgeglichen wird entweder mit der Claude-Datenbank
   (wenn das Spiel in Claude läuft) oder wie beim Planer mit einem privaten GitHub-Repo.
   Der GitHub-Schlüssel bleibt nur auf dem jeweiligen Gerät. */
const DATEN_REPO='Julian-sc08/Priv_Leoboka';
/* Version des Spiels. Bei jedem Update hier UND in version.json um 1 erhöhen.
   Ein Gerät mit älterer Version darf neuere Spielstände weder öffnen noch überschreiben. */
const GV=10;
const SLOTS=3;
const LK={slot:n=>'bunthausen-s'+n,eltern:'bunthausen-eltern',sperre:'bunthausen-sperre',token:'bunthausen-token',verbunden:'bunthausen-verbunden',alt:'bunthausen-v2',fotos:'bunthausen-fotos'};
const lget=k=>{try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}};
const lset=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
const ldel=k=>{try{localStorage.removeItem(k)}catch(e){}};
const recKey=n=>n==='fotos'?LK.fotos:n==='eltern'?LK.eltern:LK.slot(+n.slice(4));
/* Stände, die noch von einer Version ohne Nummer stammen: der Stand im Abgleich hat dann Vorrang */
for(let i=1;i<=SLOTS;i++){const x=lget(LK.slot(i));if(x&&!x.gv&&!x.alt){x.alt=1;lset(LK.slot(i),x)}}
const isGame=r=>!!(r&&!r.leer&&r.own);

const b64dec=b=>new TextDecoder().decode(Uint8Array.from(atob(b.replace(/\s/g,'')),c=>c.charCodeAt(0)));
function b64enc(str){const u=new TextEncoder().encode(str);let bin='';for(let i=0;i<u.length;i+=8192)bin+=String.fromCharCode(...u.subarray(i,i+8192));return btoa(bin)}
const syncErr=code=>Object.assign(new Error(code),{code});

/* GitHub: eine Datei pro Spielstand (spiel1.json …; die früheren slot1.json … werden nur noch gelesen, weil alte Versionen des Spiels dort hineinschreiben) und eltern.json im privaten Repo */
function ghBackend(token,repo=DATEN_REPO){
 const API='https://api.github.com/repos/'+repo,H={Authorization:'Bearer '+token,Accept:'application/vnd.github+json'};
 const req=async(url,opt)=>{try{return await fetch(url,opt)}catch(e){throw syncErr('netz')}};
 const bad=r=>syncErr(r.status===401||r.status===403||r.status===404?'schluessel':'netz');
 const dat=n=>n.replace(/^slot/,'spiel');
 const hol=async f=>{const r=await req(`${API}/contents/${f}.json?t=${Date.now()}`,{headers:H,cache:'no-store'});
  if(r.status===404)return null;if(!r.ok)throw bad(r);const j=await r.json();return{data:JSON.parse(b64dec(j.content)),ver:j.sha}};
 return{kind:'gh',id:'gh:'+repo,gap:20000,
  async check(){const r=await req(API+'?t='+Date.now(),{headers:H,cache:'no-store'});if(!r.ok)throw bad(r);return true},
  async get(n){const r=await hol(dat(n));if(r||dat(n)===n)return r;
   const a=await hol(n);return a?{data:a.data,ver:undefined,frueher:1}:null},
  async put(n,data,ver,keep){
   const r=await req(`${API}/contents/${dat(n)}.json`,{method:'PUT',headers:H,keepalive:!!keep,body:JSON.stringify({
    message:'Leo Boka: '+(n==='fotos'?'Fotos':n==='eltern'?'Eltern-Code':'Spielstand '+n.slice(4))+' gespeichert',content:b64enc(JSON.stringify(data)),...(ver?{sha:ver}:{})})});
   if(r.status===409||r.status===422)throw syncErr('konflikt');if(!r.ok)throw bad(r);return(await r.json()).content.sha}
 };
}

/* Claude: ein Dokument pro Spielstand im eigenen Bereich des Kontos */
function cdBackend(db,uid){
 const P='data/users/'+uid+'/';let alt;
 const altGet=async()=>{if(alt===undefined){try{const s=await db.doc(P+'save2').get();alt=s.exists&&s.data()?.json?JSON.parse(s.data().json):null}catch(e){alt=null}}return alt};
 return{kind:'claude',id:'claude:'+uid,gap:1500,
  async check(){return true},
  async get(n){let s;try{s=await db.doc(P+n).get()}catch(e){throw syncErr('netz')}
   if(s.exists&&s.data()?.json)return{data:JSON.parse(s.data().json),ver:null};
   /* der frühere einzelne Spielstand wird Spielstand 1, sein Code der Eltern-Code */
   if(n==='slot1'){const a=await altGet();if(a){const c=Object.assign({},a);delete c.code;delete c.fails;delete c.lockUntil;return{data:c,ver:null}}}
   if(n==='eltern'){const a=await altGet();if(a&&a.code)return{data:{code:a.code,t:a.t||1},ver:null}}
   return null},
  async put(n,data){try{await db.doc(P+n).set({json:JSON.stringify(data),t:data.t||0})}catch(e){throw syncErr('netz')}return null}
 };
}

/* Abgleich: wer zuletzt etwas geändert hat (t), gewinnt. Gelöschte Spielstände bleiben als {leer:true,t} stehen. */
const Sync=(()=>{
 const NAMES=['slot1','slot2','slot3','eltern','fotos'];
 let be=null,state='lokal',ver={},dirty=new Set(),timer=null,last=0,busy=false,again=false,pulling=null,lastPull=0,lastOk=0;
 let onChange=()=>{},onState=()=>{},onFrei=()=>{};const zu=new Set(),neuer=r=>!!(r&&r.data&&r.data.gv>GV);
 const tt=r=>r&&r.t||0;
 const setState=s=>{if(state!==s){state=s;onState(s)}};
 const fail=e=>setState(e&&e.code==='schluessel'?'schluessel':'offline');
 /* Fotos von zwei Geräten zusammenlegen statt überschreiben */
 const fotoMix=(loc,neu)=>{const m=Fotos.misch(loc,neu),k=x=>Object.keys(x.l||{}).sort().join()+'|'+(x.weg||[]).slice().sort().join();adopt('fotos',m);if(k(m)!==k(neu))dirty.add('fotos')};
 /* zur Sicherheit den verdrängten Stand auf dem Gerät aufheben */
 function adopt(n,data){dirty.delete(n);if(/^slot/.test(n)){const o=lget(recKey(n));if(isGame(o)&&o.id===data.id&&tt(o)!==tt(data))lset('bunthausen-vorher-'+n,o);delete data.alt;data.gv??=GV}lset(recKey(n),data);onChange(n,data)}
 /* beim ersten Verbinden: ein anderes Spiel von diesem Gerät rückt in einen freien Platz */
 function moveLocal(res){
  for(let i=0;i<SLOTS;i++){
   const loc=lget(LK.slot(i+1)),r=res[i]&&res[i].data;
   if(!isGame(loc)||!isGame(r)||!loc.id||loc.id===r.id)continue;
   for(let j=0;j<SLOTS;j++){const rj=res[j]&&res[j].data,lj=lget(LK.slot(j+1));
    if(j!==i&&!isGame(rj)&&!isGame(lj)){const g=Object.assign({},loc,{t:Date.now()});lset(LK.slot(j+1),g);res[j]={data:g,ver:res[j]&&res[j].ver,neu:1};dirty.add('slot'+(j+1));onChange('slot'+(j+1),g);break}}
  }
 }
 async function doPull(){
  const res=await Promise.all(NAMES.map(n=>be.get(n)));
  const first=lget(LK.verbunden)!==be.id;
  if(first)moveLocal(res);
  NAMES.forEach((n,i)=>{
   const r=res[i],loc=lget(recKey(n));
   if(!r){if(loc)dirty.add(n);return}
   if(neuer(r)){zu.add(n);dirty.delete(n);Version.pruef(true);return}
   zu.delete(n);ver[n]=r.ver;if(r.neu)return;if(r.frueher)dirty.add(n);
   if(!loc){adopt(n,r.data);if(r.frueher)dirty.add(n);return}
   if(n==='fotos'){fotoMix(loc,r.data);return}
   if(first){
    /* ein Code, der schon im Abgleich liegt, gewinnt gegen einen nur hier gesetzten */
    if(n==='eltern'){if(r.data.code)adopt(n,r.data);else if(loc.code)dirty.add(n);return}
    /* ein anderes, hier neu angefangenes Spiel: liegt jetzt in einem freien Platz oder bleibt in seinem leeren Platz */
    if(isGame(loc)&&loc.id&&(!isGame(r.data)||loc.id!==r.data.id)){if(isGame(r.data))adopt(n,r.data);else dirty.add(n);return}
   }
   if((loc.alt&&r.data.gv)||tt(r.data)>tt(loc)){adopt(n,r.data);if(r.frueher)dirty.add(n);return}
   if(loc.alt){delete loc.alt;loc.gv=GV;lset(recKey(n),loc);onFrei(n)}
   if(tt(loc)>tt(r.data))dirty.add(n);
  });
  lset(LK.verbunden,be.id);lastPull=lastOk=Date.now();setState('ok');
  if(dirty.size)schedule(true);
 }
 function pull(){
  if(!be)return Promise.resolve();if(pulling)return pulling;
  const b=be;
  pulling=doPull().catch(e=>{if(be===b)fail(e)}).finally(()=>{pulling=null});
  return pulling;
 }
 async function pushOne(n,keep){
  const loc=lget(recKey(n));if(!loc||zu.has(n))return;if(/^slot/.test(n))loc.gv??=GV;
  try{ver[n]=await be.put(n,loc,ver[n],keep)}
  catch(e){
   if(e.code!=='konflikt')throw e;
   const r=await be.get(n);if(neuer(r)){zu.add(n);Version.pruef(true);return}ver[n]=r?r.ver:undefined;
   if(n==='fotos'){if(r)fotoMix(loc,r.data);ver[n]=await be.put(n,lget(recKey(n)),ver[n],keep);return}
   if(r&&((loc.alt&&r.data.gv)||tt(r.data)>tt(loc))){adopt(n,r.data);return}
   ver[n]=await be.put(n,loc,ver[n],keep);
  }
 }
 function schedule(soon){
  if(!be||timer||state==='schluessel')return;
  const wait=soon?300:Math.max(2500,be.gap-(Date.now()-last));
  timer=setTimeout(()=>{timer=null;flush()},wait);
 }
 async function flush(keep){
  if(!be||!dirty.size)return;
  if(busy){again=true;return}
  busy=true;setState('speichert');const b=be;
  try{
   for(const n of [...dirty]){dirty.delete(n);try{await pushOne(n,keep)}catch(e){dirty.add(n);throw e}}
   lastOk=Date.now();setState('ok');
  }catch(e){if(be===b)fail(e)}
  finally{last=Date.now();busy=false;if(again||dirty.size){again=false;schedule()}}
 }
 return{
  get state(){return state},get kind(){return be?be.kind:null},get lastOk(){return lastOk},get pending(){return dirty.size},
  hooks(change,st,frei){onChange=change;onState=st;onFrei=frei||onFrei},
  async use(backend){
   be=backend;ver={};clearTimeout(timer);timer=null;setState('laedt');
   try{await be.check()}catch(e){if(be===backend)fail(e);return false}
   await pull();return state==='ok';
  },
  stop(){be=null;ver={};clearTimeout(timer);timer=null;setState('lokal')},
  mark(n){dirty.add(n);schedule()},
  pull,
  pullSoon(){if(be&&Date.now()-lastPull>4000)pull()},
  flushNow(keep){clearTimeout(timer);timer=null;return flush(keep)}
 };
})();

/* Neue Version da? Dann alle Dateien frisch holen und neu laden (nur auf der Internetseite, in Claude passiert das von selbst). */
const Version=(()=>{
 let dran=false,letzte=0;
 async function pruef(jetzt){
  if(dran||window.claude||!/^http/.test(location.protocol)||(!jetzt&&Date.now()-letzte<60000))return false;
  dran=true;letzte=Date.now();
  try{
   const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return false;const v=(await r.json()).v;
   if(!(v>GV))return false;
   const m=JSON.parse(sessionStorage.getItem('bunthausen-neu')||'null');if(m&&m.v===v&&Date.now()-m.t<120000)return false;
   await Sync.flushNow();
   const alle=await Promise.all([location.pathname,...[...document.scripts].map(x=>x.src).filter(Boolean)].map(u=>fetch(u,{cache:'reload'})));
   if(alle.some(x=>!x.ok))return false;
   sessionStorage.setItem('bunthausen-neu',JSON.stringify({v,t:Date.now()}));location.reload();return true;
  }catch(e){return false}finally{dran=false}
 }
 return{pruef};
})();
