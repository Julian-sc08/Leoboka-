/* Jeden Tag fünf neue Sachen aus dem Automaten und jede Woche ein neues Haus.
   Beides hängt nur am Datum: kein Server, auf jedem Gerät gleich, auch ohne Internet. Tag 0 und Woche 0 beginnen am Montag, 28.12.2026. */
RM.a_automat=()=>wallC('#ffe3ef')+Array.from({length:14},(_,k)=>wd(R(k*120,0,60,FY,'#fff',0,`${N} opacity=".5"`))).join('')+win(110,140,300,280,'#fff8ec','stadt','#7fd6cf')+win(1190,140,300,280,'#fff8ec','stadt','#7fd6cf')+base('#f291b2')+checkFloor('#fff6fa','#ffd0e1');
{const b={id:'automat',name:'Automaten-Laden',wall:'#ffd0e1',roof:'#4dbdb5',floors:[{id:'eg',key:'automat:eg',name:'Automatenraum',rooms:['a_automat']}]};BUILD.push(b);BMAP.automat=b;ROOMF.a_automat={key:'automat:eg',k:0};PROPS.a_automat=[]}
/* ---------- Der Kapselautomat (auch als Möbelstück) ---------- */
const KAPF=['#ff6f91','#ffd23f','#5aa7dc','#7cc36a','#a68be0','#ff9f5a'];
const kapsel=(x,y,r,c,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})">${C(0,0,r,'#f7fbfd')+P(`M${-r} 0A${r} ${r} 0 0 1 ${r} 0Z`,c)+R(-r,-r*.1,2*r,r*.2,dk(c,.12),r*.1,N)+P(`M${-r*.62} ${-r*.2}Q${-r*.5} ${-r*.66} ${-r*.05} ${-r*.72}Q${-r*.4} ${-r*.45} ${-r*.38} ${-r*.16}Z`,'#fff',HL)}</g>`;
const automatBild=(()=>{const z=[[-62,-190,10],[-18,-184,-20],[30,-188,30],[72,-196,-8],[-84,-226,40],[-42,-224,-14],[4,-222,8],[48,-228,-34],[86,-236,20],[-66,-262,-26],[-22,-262,18],[24,-262,-10],[64,-266,36],[-44,-298,12],[0,-300,-24],[42,-302,16]];
 return R(-92,-20,40,20,'#4b5a66',5)+R(52,-20,40,20,'#4b5a66',5)+R(-108,-166,216,150,'#f2607d',22)+R(-108,-52,216,36,'#b8324f',0,N)+R(-108,-166,216,150,'none',22)+R(-118,-178,236,24,'#ffd23f',10)
 +C(0,-252,108,'#e6f6fb')+z.map(([x,y,r],k)=>kapsel(x*.98,y,21,KAPF[k%6],r)).join('')+C(0,-252,108,'none')+P('M-84 -270Q-78 -330 -20 -346Q-58 -314 -62 -262Z','#fff',HL)+R(-118,-178,236,24,'#ffd23f',10)
 +P('M-66 -346Q0 -372 66 -346L58 -334Q0 -356 -58 -334Z','#f2607d')+C(0,-368,14,'#ffd23f')+P(STAR(0,-368,9),'#fff',N)
 +R(-84,-140,168,34,'#fff8ec',10)+`<text class="n" x="0" y="-116" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="19" fill="#b8324f">JEDEN TAG NEU</text>`
 +C(-42,-72,25,'#cfd6dd')+R(-62,-79,40,14,'#8d99a6',6)+C(-42,-72,5,'#4b5a66',N)+P('M10 -42V-80Q10 -96 26 -96H66Q82 -96 82 -80V-42Z','#5c2433')+P('M10 -42V-62Q46 -76 82 -62V-42Z','#cfe9ef',`opacity=".7"`)+kapsel(46,-52,13,'#ffd23f',-14)})();
mk2('tagesautomat','Kapselautomat','d',0,240,390,automatBild);famDef('tagesautomat','Kapselautomat',['tagesautomat']);
DEF['automat:eg']=[['i','teppich',800,900],['i','tagesautomat',800,740],['i','sofa_kuschel',300,790],['i','topfpflanze',1130,740],['i','lichterkette',800,170]];
WL.push({id:'automat',x:6560,w:680,door:[6900,560]});WLM.automat=WL[WL.length-1];
WDRAW.automat=l=>{const x=l.x,w=l.w,cx=l.door[0],on=fOwn('automat','eg'),n=Neues.offen();
 let s=E(x+w/2,GY+6,w/2+50,16,'#000',SH)+R(x,350,w,GY-350,'#ffd9e6')+Array.from({length:7},(_,k)=>R(x+26+k*98,356,44,GY-356,'#ffe9f1',0,N)).join('')+R(x,700,w,60,'#d97a9c',0)+R(x-22,322,w+44,40,'#4dbdb5',10);
 s+=[x+40,x+w-200].map((a,i)=>wWin(a,480,160,170,on,{frame:'#fff8ec',inside:[0,1,2,3,4].map(k=>C(a+22+k*29,632,13,KAPF[(k+i*2)%6])).join('')})).join('')+tuer(l,'#f2607d',270);
 s+=Array.from({length:8},(_,k)=>P(`M${x-14+k*88.5} 408h88.5v34a44 26 0 0 1 -88.5 0Z`,k%2?'#fff8ec':'#4dbdb5')).join('')+R(x-20,396,w+40,16,'#36958f',6);
 s+=R(cx-10,290,20,40,'#4b5a66',4)+`<g transform="translate(${cx} 322) scale(.72)">${automatBild}</g>`;
 if(n)s+=`<g transform="translate(${x+w-70} 250) rotate(6)">${P(STAR(0,0,82),'#ffd23f')}<text class="n" x="0" y="0" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#3b2622">${n}</text><text class="n" x="0" y="22" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="19" fill="#3b2622">NEU</text></g>`;
 return s+bush(x+8,GY,.6)+bush(x+w-6,GY,.7,'#7cbf6a')};

const Neues=(()=>{
const T0=Date.UTC(2026,11,28),WL0=WL.length,B0=BUILD.length,WW0=WW,uhr={now:null};
/* Der neue Tag beginnt um 8 Uhr, die neue Woche am Montag um 10 Uhr */
const seit=std=>{const d=new Date((uhr.now||new Date()).getTime());d.setHours(d.getHours()-std);return Math.max(0,Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-T0)/864e5))};
const heute=()=>seit(8),woche=()=>Math.floor(seit(10)/7);
/* frisch gezeichnet, sonst aus den fertigen Entwürfen */
const satz=n=>Frisch.tage[n]||Tagware.tag(n),hausNr=n=>Frisch.wochen[n]||Wochenhaus.woche(n),WT=['Montag','Dienstag','Mittwoch','Donnerstag','Freitag','Samstag','Sonntag'];
const datum=n=>new Date(T0+n*864e5).toLocaleDateString('de-DE',{timeZone:'UTC',weekday:'long',day:'numeric',month:'long'});
const zu=n=>satz(n).ids.filter(id=>!S.own.i.includes(id));
const offen=()=>S&&S.own&&S.own.i?zu(heute()).length:0;

/* ---------- Spielstand: erst alles anlegen, was darin vorkommt ---------- */
function kenne(s){
 const q=o=>{if(o&&o.k==='i'&&typeof o.r==='string'){if(o.r.startsWith('ta_'))Tagware.def(o.r);if(typeof o.v==='string'&&o.v.startsWith('ta_'))Tagware.def(o.v)}};
 const own=s.own||{};(own.i||[]).forEach(id=>id.startsWith('ta_')&&Tagware.def(id));(own.b||[]).forEach(id=>id.startsWith('wh_')&&Wochenhaus.def(id));
 for(const k in s.scenes||{}){if(k.startsWith('wh_'))Wochenhaus.def(k.split(':')[0]);(s.scenes[k]||[]).forEach(q)}
 (s.unb||[]).forEach(u=>u&&q(u.o));(s.pocket||[]).forEach(g=>{if(g){q(g.o);(g.car||[]).forEach(q)}});
}
/* Möbelmenü: nur die eigenen Automaten-Sachen stehen bei ihren Verwandten */
function menue(){FAML.forEach(f=>{if(f.ids.some(id=>id.startsWith('ta_')))f.ids=f.ids.filter(id=>!id.startsWith('ta_'))});S.own.i.forEach(id=>{const it=id.startsWith('ta_')&&Tagware.def(id);if(it&&FAM[it.fam]&&!FAM[it.fam].ids.includes(id))FAM[it.fam].ids.push(id)})}
/* Straße: hinter dem Einkaufszentrum stehen die eigenen Wochenhäuser und der Bauplatz für das Haus dieser Woche */
function strasse(){
 const jetzt=hausNr(woche()),l=S.own.b.filter(id=>id.startsWith('wh_')&&Wochenhaus.def(id));if(!l.includes(jetzt)&&Wochenhaus.def(jetzt))l.push(jetzt);
 BUILD.length=B0;WL.length=WL0;let x=WW0+60;
 l.forEach(id=>{const q=WLM[id];q.x=x;q.door[0]=x+q.dx;q.cx=x+q.w/2;BUILD.push(BMAP[id]);WL.push(q);x+=q.w+240});WW=x;
}
let tagS=-1;
function start(){give('b','automat');give('f','automat:eg');menue();strasse();tagS=heute();
 const t=heute();if(S.flags.tagneu!==t){const w=S.flags.wocheneu!==woche();S.flags.tagneu=t;S.flags.wocheneu=woche();
  if(offen())setTimeout(()=>{if(S&&SLOT!=null&&!$('modal').classList.contains('on'))toast(w?'Neu: 5 Sachen im Automaten und ein neues Haus der Woche!':'Heute gibt es 5 neue Sachen im Automaten!',4200)},2600)}}
/* neuer Tag, während das Spiel offen ist: erst nachsehen, ob es eine neue Version mit frischen Sachen gibt */
async function pruef(){if(!S||SLOT==null||heute()===tagS||$('modal').classList.contains('on')||typeof drag!=='undefined'&&drag)return;if(await Version.pruef(true)||!S||SLOT==null)return;start();if(inW)drawWorld();save()}
addEventListener('visibilitychange',()=>document.hidden||setTimeout(pruef,900));setInterval(pruef,60000);

/* ---------- Automat ---------- */
let AN=null;
function auf(o,n=heute()){
 AN=o||null;const T=satz(n),h=heute(),alt=[];for(let k=h;k>=0&&alt.length<14;k--)if(k!==n&&zu(k).length)alt.push(k);
 T.ids.forEach(Tagware.def);const da=T.ids.filter(id=>S.own.i.includes(id)).length;
 openModal(`<div class="ka"><div class="kabild"><svg viewBox="-130 -395 260 400" aria-hidden="true"><g class="spr">${automatBild}</g></svg></div><div class="grow"><small class="lthema">${n===h?'Heute, ':''}${datum(n)}</small><h2>Thema: ${T.name}</h2>
  <p>${da===5?'Alle fünf Kapseln sind offen. '+(n===h?'Morgen ab 8 Uhr gibt es neue!':''):'Für jede Kapsel löst du eine Aufgabe. Was drin ist, gehört dir.'}</p>
  <div class="kaps">${T.ids.map((id,k)=>S.own.i.includes(id)?`<button class="kap auf" data-hin="${id}" aria-label="${ITEM[id].name} hinstellen">${mini('i',id)}<span>${ITEM[id].name}</span></button>`:`<button class="kap" data-kap="${id}" data-c="${k}" aria-label="Kapsel ${k+1} öffnen"><svg viewBox="-26 -26 52 52" aria-hidden="true"><g class="spr">${kapsel(0,0,22,KAPF[(k+n)%6],-12)}</g></svg><span>${stiftIcon} 1</span></button>`).join('')}</div></div></div>
  ${alt.length?`<h3>${n===h?'Frühere Tage':'Andere Tage'}</h3><div class="chips">${alt.map(k=>`<button class="chip" data-tag="${k}">${k===h?'Heute':datum(k)}: ${satz(k).name} (${zu(k).length})</button>`).join('')}</div>`:''}`,1);
 $('mb').onclick=e=>{const q=s=>e.target.closest(s);let b;
  if(b=q('[data-tag]'))auf(AN,+b.dataset.tag);
  else if(b=q('[data-hin]'))hin(b.dataset.hin);
  else if(b=q('[data-kap]')){const id=b.dataset.kap,c=KAPF[(+b.dataset.c+n)%6];Lern.start({key:'ta:'+id,n:1,titel:'Kapsel öffnen',pic:`<svg viewBox="-26 -26 52 52"><g class="spr">${kapsel(0,0,22,c,-12)}</g></svg>`,fertig(){bekommen(id,c,n)}})}};
}
function bekommen(id,c,n){
 give('i',id);S.stats.kapsel=(S.stats.kapsel||0)+1;menue();save();snd('gift');renderCoins();const it=ITEM[id],rest=zu(n).length;
 openModal(`<div class="kneu"><div class="kpop" style="--c:${c}"><i class="k1"></i><i class="k2"></i><div class="kd">${mini('i',id)}</div></div><h2>${it.name}</h2><p>Das gehört jetzt dir und steht auch beim Einrichten.</p><div class="chips lstart">${inW?'':'<button class="btn go" id="kHin">Hinstellen</button>'}<button class="btn alt" id="kMehr">${rest?`Nächste Kapsel (${rest})`:'Zurück zum Automaten'}</button></div></div>`);
 if(!reduced())FX.confettiDom(innerWidth/2,innerHeight*.4);
 $('kHin')&&($('kHin').onclick=()=>hin(id));$('kMehr').onclick=()=>auf(AN,n);
}
/* neben den Automaten stellen */
function hin(id){if(inW){toast('Geh erst in ein Haus, dann kannst du es hinstellen.',2400);return}closeModal();const o=AN&&scene().includes(AN)?AN:null,it=ITEM[id];
 const at=o?{x:clamp(o.x+(Math.random()<.5?-1:1)*(190+Math.random()*150),80,floorW(S.cur)-80),y:it.hang?260:it.flat?910:880}:null;placeNew('i',id,at);if(at){const m=objMid(scene()[sel]);FX.confetti(m.x,m.y-40,20)}sel=-1;renderObjs();save()}
FX.B.tagesautomat={k:'one',dur:700,snd:'coin',cls:(o,on,run)=>run?' fxb-sh':'',use:o=>{if(BM)return;const k=S.cur;setTimeout(()=>{if(S&&S.cur===k&&!inW&&!BM&&SLOT!=null&&!$('modal').classList.contains('on'))auf(o)},380)}};
/* Häuser früherer Wochen, die noch fehlen */
const verpasst=()=>{const l=[],q=id=>{if(!S.own.b.includes(id)&&!l.includes(id)&&id!==hausNr(woche()))l.push(id)};for(let n=woche()-1;n>=0&&l.length<12;n--)q(hausNr(n));q(Wochenhaus.woche(0));return l.filter(Wochenhaus.def)};
const nochTage=()=>7-seit(10)%7;
return{heute,woche,kenne,start,strasse,menue,auf,offen,verpasst,nochTage,uhr,satz,jetzt:()=>hausNr(woche()),sig:()=>offen()+'/'+WL.map(l=>l.id).join()}})();
