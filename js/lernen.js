/* Freischalten durch Lernen.
   Neue Sachen, Figuren, Kleider, Tapeten, Etagen und Häuser gibt es für gelöste Aufgaben (fragen.js).
   Sterne sind nur noch für Varianten da: dieselbe Sache in anderer Farbe oder mit Muster. */
const stiftIcon='<svg class="st" viewBox="0 0 24 24"><path d="M4 20l1.6-6L16 3.6l4.4 4.4L10 18.400Z" fill="#ffd23f"/><path d="M4 20l1.600-6 4.400 4.400Z" fill="#fff3d6"/><path d="M13.600 6l4.400 4.400" /></svg>';
const Lern=(()=>{
const FARBE=5,MUSTER=10,HAUS=10,ETAGE=5,KASSE=10;
/* gleiche Form, nur andere Farben? */
const form={},gleich=id=>form[id]??=ITEM[id].svg.replace(/#[0-9a-f]{3,8}\b/gi,'#').replace(/\s+/g,' ');
const variante=id=>{const f=FAM[ITEM[id].fam];return!!f&&!ITEM[id].tag&&f.ids.some(q=>q!==id&&!ITEM[q].tag&&owned('i',q)&&gleich(q)===gleich(id))};
const stufe=p=>p<=12?1:p<=30?2:p<=60?3:p<=100?4:5;
/* was kostet etwas? {n Aufgaben} oder {p Sterne} */
function kosten(k,id){
 if(k==='b')return{n:HAUS,nur:'mathe'};if(k==='f')return{n:ETAGE};
 if(k==='t'||k==='w')return{n:2};
 if(k==='c')return{n:Math.max(2,stufe(CH[id].price))};
 return variante(id)?{p:ITEM[id].price}:{n:stufe(ITEM[id].price)};
}
const schild=(k,id)=>{const c=kosten(k,id);return c.n?`<span class="tag au" title="${c.n} ${c.n===1?'Aufgabe':'Aufgaben'}">${stiftIcon}${c.n}</span>`:`<span class="tag">${starIcon}${c.p}</span>`};
const aufg=n=>n===1?'1 Aufgabe':n+' Aufgaben';

/* ---------- Farben und Muster für Sterne ---------- */
const sorte=r=>{const it=ITEM[r];return it&&(it.prop||it.kat)?'k:'+it.name:r},fkey=(r,a,v)=>sorte(r)+'|'+a+':'+v;
const hatFarbe=(r,a,v)=>!v||S.fb.includes(fkey(r,a,v));
/* was in einem alten Spielstand schon angemalt ist, bleibt und gilt als gekauft */
function altFarben(s){const l=new Set(),q=o=>{if(o&&o.k==='i'&&ITEM[o.r]){if(o.fa)l.add(fkey(o.r,'fa',o.fa));if(o.d)l.add(fkey(o.r,'d',o.d))}};
 for(const k in s.scenes||{})(s.scenes[k]||[]).forEach(q);(s.pocket||[]).forEach(g=>{if(!g)return;q(g.o);(g.car||[]).forEach(q)});return[...l]}
function farbe(o,a,v,name,bild,after){
 const p=a==='d'?MUSTER:FARBE,rich=S.coins>=p,it=ITEM[o.r];
 openModal(`<div class="buy">${bild}<div><h2>${it.name}</h2><p>${name}</p><p class="big preis">${starIcon} ${p}</p>${rich?'<button class="btn go" id="doBuy">Mit Sternen kaufen</button>':`<p>Dir ${p-S.coins===1?'fehlt noch 1 Stern':`fehlen noch ${p-S.coins} Sterne`}. <button class="btn alt" id="toGames">Sterne verdienen</button></p>`}</div></div>`);
 $('doBuy')?.addEventListener('click',()=>{S.coins-=p;S.stats.bought++;S.stats.farben=(S.stats.farben||0)+1;S.fb.push(fkey(o.r,a,v));renderCoins();snd('buy');closeModal();after()});
 $('toGames')?.addEventListener('click',openGames);
}

/* ---------- Aufgaben lösen ---------- */
/* o = {key Merker, n wie viele, titel, pic, nur 'mathe', fertig()} */
function start(o,fach){
 fach=o.nur||fach||S.lfach||'mathe';if(!o.nur)S.lfach=fach;
 S.lern=S.lern||{};let f=null,ein='',zu=false,falsch=0,T=0;
 openModal('<div class="lern" id="lern"></div>');const el=$('lern'),da=()=>el.isConnected&&$('modal').classList.contains('on');
 const stand=()=>S.lern[o.key]||0;
 function neu(){f=Fragen.eine(fach);ein='';zu=false;mal()}
 function mal(){
  const s=stand();
  el.innerHTML=`<div class="lk1"><div class="lpic">${o.pic||''}</div><div class="grow"><h2>${o.titel}</h2><div class="lpk" role="img" aria-label="${s} von ${o.n} geschafft">${Array.from({length:o.n},(_,k)=>`<i class="${k<s?'on':k===s?'jetzt':''}"></i>`).join('')}</div></div></div>
   ${o.nur?'':`<div class="chips lfach"><button class="chip${fach==='mathe'?' on':''}" data-fach="mathe" aria-pressed="${fach==='mathe'}">Mathe</button><button class="chip${fach==='englisch'?' on':''}" data-fach="englisch" aria-pressed="${fach==='englisch'}">Englisch</button></div>`}
   <small class="lthema">${f.t}</small><div class="lq">${f.q}</div>
   ${f.a?`<div class="lwahl${f.a.some(q=>q.replace(/<[^>]+>/g,'').length>18)?' lang':''}">${f.a.map((q,k)=>`<button class="btn alt" data-a="${k}">${q}</button>`).join('')}</div>`
    :`<div class="lein"><output id="lein">${ein||'&nbsp;'}</output>${f.u?`<b>${f.u}</b>`:''}</div><div class="ltast">${['7','8','9','del','4','5','6','−','1','2','3',',','0','ok'].map(n=>`<button class="btn ${n==='ok'?'go':'alt'}${n==='ok'?' br2':n==='0'?' br2':''}" data-t="${n}"${n==='del'?' aria-label="Löschen"':n==='−'?' aria-label="Minus"':n===','?' aria-label="Komma"':''}>${n==='del'?'⌫':n==='ok'?'Fertig':n}</button>`).join('')}</div>`}
   <div class="lant" id="lant" aria-live="polite"></div>`;
 }
 function tipp(n){
  if(zu)return;
  if(n==='del')ein=ein.slice(0,-1);else if(n==='−')ein=ein[0]==='−'?ein.slice(1):'−'+ein;else if(n===','){if(!ein.includes(','))ein+=/\d$/.test(ein)?',':'0,'}
  else if(n==='ok'){if(/\d/.test(ein))antwort(Fragen.stimmt(f,ein));return}
  else if(ein.length<9)ein+=n;
  $('lein').innerHTML=ein||'&nbsp;';snd('pop');
 }
 function antwort(ok,b){
  if(zu)return;zu=true;clearTimeout(T);
  if(ok){S.lern[o.key]=stand()+1;S.stats[fach]=(S.stats[fach]||0)+1;falsch=0;save();snd('win');(b||$('lein')).classList.add('gut');
   const p=el.querySelectorAll('.lpk i')[stand()-1];if(p)p.className='on neu';$('lant').innerHTML='<b class="gut">Richtig!</b>';
   T=setTimeout(()=>{if(!da())return;if(stand()>=o.n){delete S.lern[o.key];save();o.fertig()}else neu()},850);return}
  falsch++;snd('bad');(b||$('lein')).classList.add('schlecht');if(f.a)el.querySelector(`[data-a="${f.r}"]`).classList.add('gut');
  const w=Math.min(3,falsch)*1500;
  $('lant').innerHTML=`<p><b class="schlecht">Leider falsch.</b> ${f.a?'':`Richtig ist <b>${Fragen.de(f.e)}${f.u?' '+f.u:''}</b>. `}${f.x}.</p><button class="btn go" id="lweiter" disabled>Neue Aufgabe</button>`;
  $('lant').scrollIntoView({block:'nearest'});T=setTimeout(()=>{const q=$('lweiter');if(q)q.disabled=false},w);
 }
 el.onclick=e=>{const b=e.target.closest('button');if(!b)return;const D=b.dataset;
  if(b.id==='lweiter')neu();else if(D.fach){if(fach!==D.fach&&!zu){S.lfach=fach=D.fach;neu()}}else if(D.t)tipp(D.t);else if('a'in D)antwort(+D.a===f.r,b)};
 const taste=e=>{if(!da()){removeEventListener('keydown',taste);return}const k=e.key;
  if(f.a)return;const n=/^\d$/.test(k)?k:k===','||k==='.'?',':k==='-'?'−':k==='Backspace'?'del':k==='Enter'&&!(document.activeElement&&document.activeElement.closest('#lern'))?'ok':null;if(n){e.preventDefault();tipp(n)}};
 addEventListener('keydown',taste);
 el.test={get f(){return f},antwort,tipp};neu();
}
/* Auswahl vor den Aufgaben: ein Fach oder nur Mathe */
const knoepfe=(n,nur,s=0)=>`<p class="big preis au">${stiftIcon} ${aufg(n)}</p>${s?`<p>${s} davon hast du schon.</p>`:''}<div class="chips lstart">${nur?`<button class="btn go" data-lf="mathe">Mathe-Aufgaben ${s?'weiter':'starten'}</button>`:'<button class="btn go" data-lf="mathe">Mathe</button><button class="btn go" data-lf="englisch">Englisch</button>'}</div>`;
/* Kasse im Einkaufszentrum und Supermarkt */
function kasse(ids,fertig){
 const n=Math.min(KASSE,ids.reduce((a,id)=>a+(kosten('i',id).n||0),0)),p=ids.reduce((a,id)=>a+(kosten('i',id).p||0),0);
 if(p>S.coins){const m=p-S.coins;snd('bad');toast(`Dir ${m===1?'fehlt noch 1 Stern':`fehlen noch ${m} Sterne`}. Verdien welche bei den Spielen!`,2800);return false}
 const zahl=()=>{S.coins-=p;fertig(n+p)};if(!n){zahl();return true}
 const o={key:'kasse:'+ids.slice().sort().join(),n,titel:ids.length===1?ITEM[ids[0]].name:ids.length+' neue Sachen',pic:mini('i',ids[0]),fertig(){closeModal();zahl()}};
 openModal(`<div class="buy"><div class="kpics">${ids.slice(0,6).map(id=>mini('i',id)).join('')}</div><div><h2>An der Kasse</h2><p>${ids.length===1?`<b>${ITEM[ids[0]].name}</b> ist neu für dich.`:`${ids.length} Sachen sind neu für dich.`} Neues gibt es für Aufgaben${p?`, dazu kommen ${p} Sterne für Varianten`:''}.</p>${knoepfe(n,0,(S.lern||{})[o.key])}</div></div>`);
 $('mb').onclick=e=>{const b=e.target.closest('[data-lf]');if(b)start(o,b.dataset.lf)};return true;
}
return{kosten,schild,aufg,variante,altFarben,hatFarbe,farbe,start,knoepfe,kasse,FARBE,MUSTER}})();
