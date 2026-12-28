/* Einkaufszentrum zum Anfassen: was beim Antippen passiert. Automaten und Fotobox öffnen, bestellen, umziehen, Spiegelbild, Bücher lesen … */
const MallSpiel=(()=>{const B=FX.B,X=FX.T,A0=(n,f)=>Object.keys(ITEM).forEach(id=>{const it=ITEM[id];if((it.prop||it.kat)&&it.name===n&&(it.room||id.slice(1)).startsWith('m_'))f(id,it)}),M=(n,b)=>n.split('|').forEach(q=>A0(q,id=>B[id]=b));
 const eins=(dur,snd,cls,front,use)=>({k:'one',dur,snd,cls:(o,on,run)=>run&&cls?' '+cls:'',front:front?(o,on,run)=>run?front(o,ITEM[o.r]):'':undefined,use});
 const stern=(o,it)=>X.stars(0,-it.h*.75,8),z1=a=>a[Math.floor(Math.random()*a.length)],nr=(f,...n)=>n.map(i=>FAM[f].ids[i-1]);
 /* erst nach dem Antippen, nur beim Spielen und nur, wenn man noch da ist */
 const dann=(f,ms=260)=>o=>{if(BM)return;const k=S.cur;setTimeout(()=>{if(S&&S.cur===k&&!inW&&!BM&&SLOT!=null&&!drag&&!$('modal').classList.contains('on')&&$('tafel').hidden)f(o)},ms)};
 /* die Figur, die am nächsten steht */
 const figur=(o,weit=1100,stumm)=>{const l=(scene()||[]).filter(c=>c.k==='c'&&Math.abs(c.x-o.x)<weit&&!Leben.FLUG.has(c)).sort((a,b)=>Math.hypot(a.x-o.x,a.y-o.y)-Math.hypot(b.x-o.x,b.y-o.y));if(!l[0]&&!stumm)toast('Stell erst eine Figur hierher.',2000);return l[0]};
 const spielA=id=>dann(()=>openGameLv(id));
 /* etwas kommt heraus und liegt dann davor (kostenlos, höchstens 6 auf einer Etage) */
 function gib(o,r,x,y){const sc=scene();if(sc.filter(q=>q.gw).length>=6){toast('Hier liegt schon genug. Nimm erst etwas mit oder iss es auf!',2400);return false}const i=placeNew('i',r,{x:clamp(Math.round(x??o.x),60,floorW(S.cur)-60),y:Math.round(y??Math.min(960,o.y+60))});if(typeof i==='number'){scene()[i].gw=1;if(sel>=0)sel=-1;renderObjs();save()}return true}

 /* ---------- Spielhalle ---------- */
 A0('Spielautomat',(id,it)=>{B[id]=eins(1500,'game','fxb-sh',(o,q)=>X.notes(0,-q.h,4,1),spielA({'2':'froschi','3':'drache'}[(it.key||'').slice(-1)]||'rakete'))});
 M('Greifautomat',eins(1300,'game','fxb-sh',stern,o=>dann(()=>{PREIS={g:'greifer',o};openGameLv('greifer')})(o)));M('Fotobox',eins(500,'plopp','',null,dann(o=>Fotobox.auf(o))));
 let PREIS=null;{const f0=finish;finish=function(won,text,pic){const g=G&&G.g;f0(won,text,pic);if(PREIS&&g===PREIS.g){const{o}=PREIS;if(won&&!inW&&scene()&&scene().includes(o)&&scene().filter(q=>q.gw).length<6){const r=z1(FAM.ml_pluesch.ids);gib(o,r);const h=$('mb').querySelector('.res .big');if(h)h.insertAdjacentHTML('beforebegin',`<p>${ITEM[r].name} liegt jetzt vor dem Automaten!</p>`)}}};
  const c0=openGames;openGames=function(){PREIS=null;return c0.apply(this,arguments)}}
 const gl0=openGameLv;openGameLv=function(id){if(PREIS&&PREIS.g!==id)PREIS=null;return gl0(id)};

 /* ---------- Lichter und Schilder: an und aus ---------- */
 const licht=(f)=>({k:'tog',def:true,snd:'on',back:(o,on)=>on&&f?f(o,ITEM[o.r]):''});
 M('Ladenschild|Leuchtschrift|Lichterkette',licht());M('Hängelampe',licht((o,it)=>X.glow(0,-10,70)));M('Strahler',licht((o,it)=>X.glow(0,4,46)));M('Kronleuchter',licht((o,it)=>X.glow(0,-it.h*.45,130)));M('Lichtbahn',licht());
 M('Barbierlicht',{k:'tog',def:true,snd:'whirr',cls:(o,on)=>'',back:(o,on)=>on?X.glow(0,-116,80):''});
 const funkel=(o,it)=>Array.from({length:9},(_,k)=>`<g transform="translate(${f1((k%3-1)*it.w*.3)} ${f1(-it.h*(.25+Math.floor(k/3)*.25))}) scale(.55)">${X.stars(0,0,4)}</g>`).join('');
 M('Bodenmuster|Samtteppich|Runder Teppich|Leseteppich',eins(1100,'xylo','',funkel));
 M('Blütenteppich',eins(1500,'xylo','',(o,it)=>['#ff8fb8','#fff','#c9a8f2','#ff9fc0','#ffd23f','#ff8fb8'].map((c,k)=>`<path class="lkr" d="M0 -10Q9 0 0 10Q-9 0 0 -10Z" transform="translate(${(k-2.5)*46} ${-it.h*.6})" fill="${c}" style="--dx:${(k-2.5)*26}px;--dy:${-60-k%3*30}px"/>`).join('')));

 /* ---------- Eingangshalle ---------- */
 const WUNSCH=['Du wünschst dir einen Regenbogen.','Du wünschst dir Eis zum Frühstück.','Du wünschst dir, dass alle heute lachen.','Du wünschst dir ein fliegendes Fahrrad.','Du wünschst dir einen Tag am Strand.','Du wünschst dir eine Pyjamaparty.','Du wünschst dir einen kleinen Drachen.','Du wünschst dir Schnee im Sommer.','Pssst! Wünsche muss man geheim halten.'];
 M('Brunnenbecken',eins(1700,'coin','',(o,it)=>`<g transform="translate(0 ${-it.h*.4})">${[-60,0,60].map((dx,k)=>`<g class="lkr" style="--dx:${dx}px;--dy:70px;animation-delay:${k*.16}s">${C(0,-80,11,'#ffd23f')+C(0,-80,6,'#ffe9a8',N)}</g>`).join('')}</g>`+X.bubbles(0,-it.h*.2,90,8,120)+stern(o,it),o=>{S.stats.wunsch=(S.stats.wunsch||0)+1;setTimeout(()=>FX.sound('wasser'),350);dann(()=>{toast('Platsch! '+z1(WUNSCH),2600);save()},700)(o)}));
 M('Etagenplan',eins(500,'beep','whops',null,dann(()=>openHouse('mall'))));
 M('Preisschild',{k:'ch',n:5,snd:'flip',front:o=>{const t=['',['2 für 1','heute'],['Neu!','frisch da'],['−50 %','nur heute'],['Tipp','vom Team']][(o.ch||0)%5];return t?R(-44,-64,88,44,['','#c22f6d','#3b6bff','#e0503f','#4f9a5c'][o.ch%5],5)+`<text class="n" y="-41" text-anchor="middle" font-size="20" font-weight="700" font-family="Fredoka,sans-serif" fill="#fff">${t[0]}</text><text class="n" y="-26" text-anchor="middle" font-size="12" font-weight="600" font-family="Fredoka,sans-serif" fill="#fff">${t[1]}</text>`:''}});

 /* ---------- Bestellen: Karte mit Bildern, das Essen kommt auf den Tisch ---------- */
 function karte(o,titel,ids){if(sel>=0)deselect();snd('flip');openModal(`<h2>${titel}</h2><p class="sub">Was darf es sein? Es kostet nichts.</p><div class="pgrid mkarte">${ids.map(r=>`<button class="tile" data-mk="${r}">${mini('i',r)}<span>${ITEM[r].name}</span></button>`).join('')}</div>`);
  $('mb').onclick=e=>{const b=e.target.closest('[data-mk]');if(!b)return;const k=S.cur;closeModal();FX.sound('klingel');setTimeout(()=>{if(S.cur!==k||inW||!scene())return;const sp=(scene().filter(q=>q.gw).length%4-1.5)*90;if(gib(o,b.dataset.mk,o.x+sp,Math.min(965,Math.max(o.y+70,800)))){S.stats.bestellt=(S.stats.bestellt||0)+1;save();toast('Guten Appetit! Zieh es zum Mund einer Figur.',2200)}},420)}}
 const best=(n,t,ids)=>M(n,eins(700,'klingel','',stern,dann(o=>karte(o,t,ids()))));
 best('Karte|Kekstheke','Cookie-Karte',()=>FAM.ml_keks.ids);best('Pizzastand','Pizza-Karte',()=>nr('ml_essen',1,2,7,10).concat(nr('ml_trinken',5,8)));best('Burgerstand','Burger-Karte',()=>nr('ml_essen',3,8,6).concat(nr('ml_trinken',4,8,10)));best('Sushistand','Sushi-Karte',()=>nr('ml_essen',4,5,12).concat(nr('ml_trinken',1,2)));best('Eisstand','Eis-Karte',()=>nr('ml_essen',9,10,11).concat(nr('ml_keks',10),nr('ml_trinken',4,10)));
 best('Barhaus|Strandbar','Getränke-Karte',()=>FAM.ml_trinken.ids);
 M('Etagere|Keksregal',eins(900,'plopp','whops',stern,o=>dann(()=>{if(gib(o,z1(FAM.ml_keks.ids.slice(0,9)),o.x+(Math.random()-.5)*160,Math.max(800,Math.min(960,o.y+90))))toast('Ein Probierkeks für dich!',1600)},300)(o)));
 M('Keksofen',eins(2600,'whirr','fxb-sh',(o,it)=>X.steam(0,-it.h,4,1.3)+X.glow(0,-it.h*.45,90,'fxFire'),o=>dann(()=>{FX.sound('klingel');if(gib(o,z1(FAM.ml_keks.ids.slice(0,9)),o.x+90,820))toast('Pling! Der Keks ist fertig gebacken.',1800)},2500)(o)));
 M('Cocktailglas',eins(1800,'blubb','whops',(o,it)=>X.bubbles(0,-it.h*.6,60,6,20)));

 /* ---------- Bücher lesen ---------- */
 const TEXT=[
  ['Der Mondfuchs lebt auf der hellen Seite vom Mond.','Jede Nacht zählt er die Fenster auf der Erde. Heute fehlt eins: Es ist dunkel geblieben.','Da pustet er ein bisschen Mondlicht hinunter. Im Fenster lacht ein Kind und winkt ihm zu.'],
  ['Post für alle! Der kleine Drache Funk fliegt die Briefe aus.','Beim Niesen verbrennt ihm ein Umschlag. Oh nein, war das eine Einladung?','Er klopft an und erzählt die Wahrheit. „Dann komm du doch zum Fest!“, sagt die alte Eule.'],
  ['Der Geheimclub 7 trifft sich unter der Treppe. Das Passwort heißt Pudding.','Jemand hat alle Kekse gegessen. Die Spur aus Krümeln führt in den Garten.','Dort sitzt ein Igel mit kugelrundem Bauch. Er wird Mitglied Nummer 8.'],
  ['Die Sonne ist ein Stern. Sie ist so groß, dass die Erde mehr als eine Million Mal hineinpasst.','Der Jupiter ist der größte Planet. Der Saturn hat Ringe aus Eis und Stein.','Sternschnuppen sind gar keine Sterne. Es sind kleine Steinchen, die in der Luft verglühen.'],
  ['Paul kocht Regenbogen-Nudeln. Dafür braucht er Paprika, Mais, Erbsen und Möhren.','Erst alles klein schneiden, dann mit den Nudeln in die große Pfanne.','Umrühren, probieren, fertig! Paul sagt: Das Wichtigste ist, dass man zusammen isst.'],
  ['Auf dem Ponyhof Sonnental wohnt Pony Flocke. Flocke hat Angst vor Pfützen.','Heute hat es geregnet. Mit einer Möhre in der Hand geht ihr ganz langsam los.','Platsch! Flocke steht mitten in der Pfütze und will gar nicht mehr heraus.'],
  ['Unter dem Meer ist es bunt. Clownfische wohnen zwischen den Armen der Seeanemonen.','Ein Oktopus hat acht Arme und drei Herzen. Er kann seine Farbe wechseln.','Der Blauwal ist das größte Tier der Welt. Seine Zunge ist so schwer wie ein Elefant.'],
  ['In der alten Burg macht es nachts huuuh! Alle haben Angst.','Nur Lotte nicht. Sie nimmt die Taschenlampe und geht nachsehen.','Hinter der Tür sitzt ein kleines Gespenst. Es hat sich verlaufen und möchte gern ein Schlaflied.'],
  ['Auf der Erde gibt es sieben Kontinente. Der größte heißt Asien, der kleinste Australien.','Der höchste Berg ist der Mount Everest. Dort oben liegt immer Schnee.','Fast drei Viertel der Erde sind mit Wasser bedeckt. Darum sieht sie von oben blau aus.'],
  ['Detektivin Pip hat einen neuen Fall: Wo ist der goldene Knopf?','Sie misst Fußspuren und fragt die Katze. Die Katze sagt nichts, aber sie klimpert beim Laufen.','Der Knopf hängt am Halsband! Fall gelöst. Zur Belohnung gibt es Kakao.'],
  ['ZACK! Blitz-Ben saust durch die Stadt, schneller als jeder Bus.','Oh nein: Das Eis der ganzen Klasse schmilzt! WUSCH! Ben dreht sich im Kreis.','Der kalte Wind rettet jede Kugel. „Danke, Ben!“ SCHLECK!'],
  ['Liebes Tagebuch, heute war ich im Einkaufszentrum.','Ich bin gerutscht, habe Fotos gemacht und einen Frosch über die Straße gebracht.','Das war der beste Tag. Morgen gehe ich wieder hin!']];
 function lesen(id,k=0){const n=FAM.ml_buch.ids.indexOf(id),t=TEXT[n];if(!t)return;const it=ITEM[id],off=k>=0;
  const html=`<h2>${it.name}</h2><div class="mbuch"><div class="mbs">${k?`<span class="mbz">${['','✦','✦ ✦','✦ ✦ ✦'][k]}</span>`:''}<svg viewBox="${-it.w/2-6} ${-it.h-6} ${it.w+12} ${it.h+12}"><g class="spr">${it.svg}</g></svg></div><div class="mbs"><p>${t[k]}</p><small>Seite ${k+1} von ${t.length}</small></div></div><div class="row mbr"><button class="btn alt" data-ls="-1" ${k?'':'disabled'}>Zurück</button><button class="btn go" data-ls="1">${k<t.length-1?'Umblättern':'Zuklappen'}</button></div>`;
  if($('modal').classList.contains('on'))$('mb').innerHTML=html;else openModal(html);FX.sound('raschel');
  $('mb').onclick=e=>{const b=e.target.closest('[data-ls]');if(!b)return;const m=k+ +b.dataset.ls;if(m>=t.length){S.stats.gelesen=(S.stats.gelesen||0)+1;save();closeModal();snd('ok');return}lesen(id,m)}}
 FAM.ml_buch.ids.forEach(id=>B[id]=eins(500,'raschel','fxb-wig',null,dann(()=>{if(sel>=0)deselect();lesen(id)})));
 const regalBuch=()=>{if(sel>=0)deselect();openModal(`<h2>Welches Buch möchtest du lesen?</h2><div class="pgrid mkarte">${FAM.ml_buch.ids.map(r=>`<button class="tile" data-mk="${r}">${mini('i',r)}<span>${ITEM[r].name}</span></button>`).join('')}</div>`);snd('flip');$('mb').onclick=e=>{const b=e.target.closest('[data-mk]');if(b)lesen(b.dataset.mk)}};
 M('Bücherwand|Büchertisch',eins(600,'raschel','whops',stern,dann(regalBuch)));

 /* ---------- Umziehen, Frisieren, Schminken ---------- */
 const frei=sl=>WARD[sl].filter(x=>!x[2]||owned('w',sl+':'+x[0]));
 const neuesOutfit=c=>{c.o=c.o||{};['top','pat','bot','shoes'].forEach(k=>c.o[k]=z1(frei(k))[0]);['topC','botC','shoeC'].forEach(k=>c.o[k]=z1(PAL));if(Math.random()<.4)c.o.extra=z1(frei('extra'))[0]};
 const mensch=c=>{const t=chCfg(c).type;return t!=='robo'&&t!=='alien'};
 function stil(o,titel,teile,wer){const l=scene().filter(c=>c.k==='c'&&mensch(c));let c=wer||[figur(o,1e5,1)].find(q=>q&&mensch(q))||l[0];if(!c){toast('Stell erst eine Figur hierher.',2000);return}if(sel>=0)deselect();
  const ein={hs:['Frisur','hs'],hair:['Haarfarbe',HAIRPAL],lashes:['Extras',[['lashes','Wimpern'],['freckles','Sommersprossen']]],mood:['Gesicht','mood'],glasses:['Brille','glasses'],hat:['Kopfschmuck','hat'],top:['Oberteil','top'],topC:['Farbe oben',PAL],pat:['Muster','pat'],bot:['Hose oder Rock','bot'],botC:['Farbe unten',PAL],shoes:['Schuhe','shoes'],extra:['Schmuck und Taschen','extra']};
  const mal=()=>{const g=chCfg(c),st=$('mb').querySelector('.mst')?.scrollTop||0,html=`<h2>${titel}</h2><div class="fbox"><div class="fbl"><div class="fbs msp"><svg viewBox="-150 -462 300 ${teile.includes('bot')?472:352}"><rect class="n" x="-150" y="-462" width="300" height="472" fill="#e6f1fa"/><path class="n" d="M-150 -60L10 -430H90L-150 110Z" fill="#fff" opacity=".5"/><g class="spr">${person(g)}</g></svg></div>${l.length>1?`<button class="btn alt" data-ms="wer">Andere Figur</button>`:''}</div><div class="fbr mst fbw2"><div class="opt">${teile.map(k=>{const[n,q]=ein[k];return`<b>${n}</b>`+(k==='lashes'?`<div class="chips">${q.map(([a,m])=>`<button class="chip${g[a]?' on':''}" data-ms="${a}" data-v="${g[a]?0:1}">${m}</button>`).join('')}</div>`:Array.isArray(q)?`<div class="sw">${q.map(v=>`<button data-ms="${k}" data-v="${v}" style="background:${v}" aria-label="Farbe ${v}" aria-pressed="${g[k]===v}"></button>`).join('')}</div>`:`<div class="chips">${frei(q).map(([v,m])=>`<button class="chip${g[k]===v?' on':''}" data-ms="${k}" data-v="${v}">${m}</button>`).join('')}</div>`)}).join('')}</div></div></div>`;
   if($('modal').classList.contains('on'))$('mb').innerHTML=html;else openModal(html,1);$('mb').querySelector('.mst').scrollTop=st;$('mb').onclick=e=>{const b=e.target.closest('[data-ms]');if(!b)return;const k=b.dataset.ms;if(k==='wer'){c=l[(l.indexOf(c)+1)%l.length];snd('flip');mal();return}c.o=c.o||{};c.o[k]=['lashes','freckles'].includes(k)?+b.dataset.v:b.dataset.v;S.stats.dressed++;snd('pop');renderObjs();save();mal()}};mal()}
 M('Umkleidekabine',eins(1500,'raschel','whops',stern,o=>dann(()=>{const c=figur(o,900);if(!c)return;if(!mensch(c)){toast('Diese Figur braucht keine neuen Kleider.',1800);return}const F=Leben.FLUG;F.add(c);renderObjs();FX.sound('raschel');setTimeout(()=>{F.delete(c);if(!S||!scene()||!scene().includes(c))return;neuesOutfit(c);S.stats.dressed++;renderObjs();save();FX.confetti(c.x,c.y-250*c.s,18);snd('gift')},1000)},60)(o)));
 M('Kleiderstange|Modetheke|Podest',eins(700,'raschel','',stern,dann(o=>stil(o,'Kleiderschrank',['top','topC','pat','bot','botC','shoes']))));
 M('Friseurspiegel|Frisuren-Poster|Salontheke',eins(700,'gift','',stern,dann(o=>stil(o,'Beim Friseur',['hs','hair','hat']))));
 M('Schminktisch|Beautytheke',eins(700,'gift','',stern,dann(o=>stil(o,'Vor dem Spiegel',['lashes','mood','glasses','hat']))));
 M('Taschenregal|Schmuckvitrine|Schmuckbaum',eins(700,'gift','',stern,dann(o=>stil(o,'Schmuck und Taschen',['extra','glasses','hat']))));
 M('Beautyregal|Pröbchen',eins(1200,'spray','fxb-wig',(o,it)=>['#ffb3d0','#c9b4ee','#a5e6d0','#fff3c0'].map((c,k)=>`<circle class="lkr" cx="0" cy="${f1(-it.h*.7)}" r="${10+k*3}" fill="${c}" style="stroke-width:2;--dx:${(k-1.5)*50}px;--dy:${-50-k%2*30}px"/>`).join('')+stern(o,it)));
 /* Spiegelbild der Figur, die davor steht */
 let sp=0;const spiegel=(x,y,w,h,rund,k)=>o=>{const c=figur(o,700,1);if(!c)return X.stars(x,y,8);const i='msp'+(sp=(sp+1)%99);return`<clipPath id="${i}">${rund?`<ellipse cx="${x}" cy="${y}" rx="${w/2}" ry="${h/2}"/>`:`<rect x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}"/>`}</clipPath><g clip-path="url(#${i})"><g class="bgs" transform="translate(${x} ${rund?y+296*k:y+h/2-8}) scale(${-k} ${k})">${person(Object.assign({},chCfg(c),{mood:'lachen'}))}</g></g>`+X.stars(x,y-h*.4,6)};
 M('Starspiegel',eins(2600,'gift','',spiegel(0,-361,240,418,0,.95)));

 /* ---------- Laufsteg: eine Figur läuft und die Jury gibt Punkte ---------- */
 let laeuft=0;const JURY=new WeakMap();
 const anim=(c,ms,weg,ende)=>{const L=$('fx'),F=Leben.FLUG,k=S.cur,g=document.createElementNS('http://www.w3.org/2000/svg','g'),z=c.s*1;g.innerHTML=`<g class="bgs">${person(Object.assign({},chCfg(c),{mood:'lachen'}))}</g>`;F.add(c);scene().forEach(q=>{if(c.id&&q.hb===c.id)F.add(q)});laeuft=1;if(sel>=0)sel=-1;renderObjs();L.appendChild(g);const t0=performance.now();
  const f=t=>{const u=Math.max(0,Math.min(1,(t-t0)/ms)),da=S&&S.cur===k&&!inW&&scene()&&scene().includes(c);if(u<1&&da){const[x,y,r=0,s=1,fx=1]=weg(u);g.setAttribute('transform',`translate(${f1(x)} ${f1(y)}) rotate(${f1(r)}) scale(${f1(z*s*fx*100)/100} ${f1(z*s*100)/100})`);requestAnimationFrame(f);return}
   g.remove();laeuft=0;F.delete(c);if(!S)return;Object.values(S.scenes).forEach(sc=>(sc||[]).forEach(q=>F.delete(q)));if(da){ende();renderObjs();save()}};requestAnimationFrame(f)};
 const hinstell=(c,x,y)=>{const i=scene().indexOf(c);if(i<0)return;if(c.sit){delete c.sit;delete c.seat}moveObj(i,x-c.x,y-c.y)};
 const los=(o,weit,f)=>{if(laeuft)return;const c=figur(o,weit);if(c)f(c)};
 M('Laufsteg',eins(1200,'music','',funkel,o=>dann(()=>los(o,1200,c=>{const jury=scene().find(q=>q.k==='i'&&ITEM[q.r].name==='Jury-Tafel');[900,1500,2100,2700].forEach(t=>setTimeout(()=>{if(laeuft)FX.sound('schnapp')},t));
   anim(c,4600,u=>{const w=Math.abs(Math.sin(u*46))*9,vor=u<.42?u/.42:u<.6?1:1-(u-.6)/.4*.55;return[o.x+Math.sin(u*46)*5,o.y-235+vor*205-w,u>.42&&u<.6?Math.sin((u-.42)*70)*4:Math.sin(u*46)*2.5,.72+vor*.28,u>.47&&u<.53?-1:1]},()=>{hinstell(c,o.x,o.y-60);const p=7+Math.floor(Math.random()*4);if(jury){JURY.set(jury,p)}FX.confetti(c.x,c.y-280,26);snd('coin');S.stats.laufsteg=(S.stats.laufsteg||0)+1;toast(`Die Jury gibt ${p} Punkte!`,2200)})}),80)(o)));
 M('Jury-Tafel',Object.assign(eins(1200,'gift','whops',null,o=>JURY.set(o,7+Math.floor(Math.random()*4))),{front:(o,on,run)=>{const p=JURY.get(o);return(p?R(-104,-82,208,48,'#33283f',4,N)+`<text class="n" y="-46" text-anchor="middle" font-size="34" font-weight="700" font-family="Fredoka,sans-serif" fill="#7cf0ff">${p} Punkte</text>`:'')+(run?X.stars(0,-100,9):'')}}));
 /* Schaufensterpuppe: anderes Kleid */
 M('Schaufensterpuppe',{k:'ch',n:7,snd:'swap',front:o=>{const k=(o.ch||0)%7;if(!k)return'';const it=ITEM[nr('ml_kleid',1,2,11,14,6,7)[k-1]];return`<g transform="translate(0 -98) scale(1.12)"><g class="spr">${it.svg}</g></g>`}});
 M('Einkaufstüten',eins(900,'raschel','whops',stern,o=>dann(()=>{const r=z1([...FAM.ml_schmuck.ids,...FAM.ml_makeup.ids,...FAM.ml_pluesch.ids]);if(gib(o,r,o.x+(Math.random()-.5)*160,950))toast(`In der Tüte war: ${ITEM[r].name}!`,2200)},300)(o)));
 M('Taschennische',eins(1500,'xylo','',(o,it)=>X.spin(0,-it.h*.5,Array.from({length:8},(_,k)=>`<path class="n" d="M0 0L-9 -84L9 -84Z" fill="#fff3b0" opacity=".55" transform="rotate(${k*45})"/>`).join(''))+stern(o,it)));
 M('Riesentasche',eins(1100,'plopp','whops',stern,spielA('taschen')));M('Terminbuch',eins(700,'raschel','whops',null,spielA('friseur')));M('Handytisch',eins(700,'beep','',stern,spielA('handyfix')));

 /* ---------- Technik ---------- */
 M('Videowand',{k:'ch',n:X.TVCH.length,snd:'beep',front:o=>{const c=X.TVCH[(o.ch||0)%X.TVCH.length](458,246);return c?X.scr(-230,-258,458,246,c)+R(-230,-258,458,246,'none',3):''}});
 const tz=(y,z,t,c='#fff')=>`<text class="n" y="${y}" text-anchor="middle" font-size="${z}" font-weight="700" font-family="Fredoka,sans-serif" fill="${c}">${t}</text>`;
 M('Handy-Riese',{k:'ch',n:5,snd:'beep',front:o=>{const k=(o.ch||0)%5,bg=c=>R(-54,-262,108,248,c,14,N);let sel_;
  if(k===1)return bg('#7b2fd0')+tz(-214,20,'Musik')+C(0,-150,36,'#ff6f91')+C(0,-150,10,'#fff',N)+X.notes(0,-120,4)+P('M-7 -72L10 -62L-7 -52Z','#fff',N)+CL('M-34 -90H34','#fff',4);
  if(k===2)return bg('#dff3e4')+tz(-226,17,'Nachrichten','#2f6b3a')+[['Hallo!',-1,-196],['Kommst du?',1,-158],['Ja, gleich!',-1,-120],['Juhu!',1,-82]].map(([t,f,y])=>R(f>0?-28:-48,y-18,76,28,f>0?'#8cc96b':'#fff',10,N)+`<text class="n" x="${f>0?10:-10}" y="${y+1}" text-anchor="middle" font-size="12.500" font-weight="600" font-family="Fredoka,sans-serif" fill="#23262e">${t}</text>`).join('');
  if(k===3){const c=scene()&&figur(o,900,1);return bg('#8fd8f5')+(c?`<svg x="-54" y="-236" width="108" height="170" viewBox="-110 -400 220 346"><g class="bgs">${person(chCfg(c))}</g></svg>`:'')+C(0,-40,15,'#fff')+C(0,-40,9,'#ff5d73',N)}
  if(k===4)return bg('#1d1030')+tz(-226,17,'Froschi','#ffb52e')+R(-46,-206,92,60,'#3f9fe0',4,N)+R(-46,-146,92,60,'#4a4d5c',4,N)+R(-40,-196,44,16,'#a0683c',8)+R(0,-172,40,16,'#a0683c',8)+R(-34,-136,34,18,'#e0503f',5)+R(6,-110,34,18,'#ffd23f',5)+E(0,-68,13,10,'#5fd07f')+C(-7,-78,5,'#fff')+C(7,-78,5,'#fff');return''}});
 M('Technikregal',eins(1500,'game','',(o,it)=>X.notes(-it.w*.25,-it.h*.8,3,1)+X.notes(it.w*.25,-it.h*.5,3,1)+funkel(o,it)));

 /* ---------- Dach: Pool, Rutsche, Sonnenschirm ---------- */
 M('Pool',eins(1700,'wasser','',(o,it)=>[-.3,0,.3].map(q=>X.bubbles(it.w*q,-it.h*.35,80,6,60)).join('')+[-1,0,1].map(k=>`<ellipse class="fxsp n" cx="${k*it.w*.22}" cy="${-it.h*.45}" rx="70" ry="16" style="fill:none;stroke:#fff;stroke-width:6;--dx:0px;--dy:0px"/>`).join('')));
 const RW_=[[-124,-452],[-56,-452],[34,-390],[54,-300],[80,-226],[150,-190],[214,-186],[250,-168],[300,-130]];
 M('Wasserrutsche',eins(1200,'wasser','',(o,it)=>X.bubbles(it.w*.4,-it.h*.35,70,7,40),o=>dann(()=>los(o,2400,c=>{setTimeout(()=>FX.sound('sing'),500);
   anim(c,3000,u=>{const f=o.f*o.s,n=RW_.length-1;if(u<.22){const q=u/.22;return[o.x-124*f,o.y+(-452*q)*o.s,0,.62]}const q=Math.pow((u-.22)/.78,1.35)*n,i=Math.min(n-1,Math.floor(q)),t=q-i,a=RW_[i],b=RW_[i+1];return[o.x+(a[0]+(b[0]-a[0])*t)*f,o.y+(a[1]+(b[1]-a[1])*t+34)*o.s,i<1?0:-22*o.f,.62]},()=>{const pool=scene().find(q=>q.k==='i'&&ITEM[q.r].name==='Pool'&&Math.abs(q.x-o.x)<900);if(pool){hinstell(c,pool.x+(Math.random()-.75)*300*pool.s,pool.y-22*pool.s);FX.poof(c.x,c.y-150)}else hinstell(c,clamp(o.x+320*o.f,60,floorW(S.cur)-60),Math.min(960,o.y+110));FX.sound('wasser');S.stats.gerutscht=(S.stats.gerutscht||0)+1;toast('Platsch! Das war eine schnelle Rutschpartie.',2000)})}),80)(o)));
 M('Sonnenschirm',{k:'tog',def:true,snd:'flip',cls:(o,on)=>on?'':' mzu',front:()=>''});

 /* ---------- Waren ---------- */
 const GW=(f,b,re)=>FAM[f]&&FAM[f].ids.forEach(id=>{if(!re||re.test(ITEM[id].name))B[id]=b});
 const musik=(o,it)=>X.notes(0,-it.h,5,1),herzen=(o,it)=>[-26,0,26].map((x,k)=>`<g class="fxk" style="animation-delay:${k*.2}s"><path d="${HEART(0,0,10)}" transform="translate(${x} ${f1(-it.h-8)}) scale(1.1)" fill="#ff6f91" stroke="#3b2622" stroke-width="2.500"/></g>`).join(''),kruemel=c=>(o,it)=>[-3,-1,1,3].map((k,i)=>`<path class="lkr" d="M-4 -3L5 -4L4 4Z" transform="translate(0 ${f1(-it.h*.6)})" fill="${c}" style="stroke-width:1.500;--dx:${k*16}px;--dy:${40+i%2*14}px"/>`).join('');
 GW('ml_technik',eins(1700,'game','fxb-sh',(o,it)=>['#ff6f91','#ffd23f','#4fd08a','#4fa3e0','#9b7ad8'].map((c,k)=>`<g class="fxk" style="animation-delay:${k*.13}s"><rect x="${-54+k*23}" y="${f1(-it.h-24-k%2*12)}" width="18" height="18" rx="5" fill="${c}" stroke="#3b2622" stroke-width="2.500"/></g>`).join('')));
 GW('ml_technik',eins(1900,'music','fxb-dance',musik),/kopfh|musikbox/i);GW('ml_technik',eins(2400,'whirr','wflug'),/drohne/i);GW('ml_technik',eins(1600,'xylo','fxb-wig',stern),/vr/i);GW('ml_technik',eins(1300,'beep','whops',herzen),/watch/i);
 GW('ml_technik',eins(500,'schnapp','',null,dann(o=>Fotobox.auf(o))),/kamera/i);
 GW('ml_tasche',eins(1700,'plopp','whops',(o,it)=>['ml_makeup','ml_technik','ml_schmuck'].map((f,k)=>`<g class="fxk" style="animation-delay:${k*.22}s"><g transform="translate(${(k-1)*38} ${f1(-it.h-18)})">${ic(FAM[f].ids[(o.r.length+k*4+(o.r.charCodeAt(o.r.length-1)))%10],36)}</g></g>`).join('')));
 GW('ml_kleid',eins(1300,'raschel','wwieg',stern));GW('ml_hose',eins(1300,'raschel','wwieg',stern));GW('ml_hut',eins(1100,'gift','whops',stern));GW('ml_schmuck',eins(1300,'gift','',stern));GW('ml_schmuck',eins(1300,'klingel','fxb-wig',stern),/uhr/i);
 GW('ml_schuh',eins(1300,'drum','fxb-hop',null));GW('ml_schuh',eins(1900,'whirr','wfahr'),/roll/i);GW('ml_schuh',eins(1300,'squeak','fxb-hop',herzen),/hasen/i);
 GW('ml_makeup',eins(1200,'spray','whops',(o,it)=>['#ff8fb8','#c9b4ee','#ffd98a'].map((c,k)=>`<circle class="lkr" cx="0" cy="${f1(-it.h*.8)}" r="${9+k*3}" fill="${c}" style="stroke-width:2;--dx:${(k-1)*44}px;--dy:-46px"/>`).join('')+stern(o,it)));
 GW('ml_keks',eins(900,'mampf','whops',kruemel('#c98a52')));GW('ml_keks',eins(1300,'gift','whops',stern),/dose|box|turm/i);
 GW('ml_essen',eins(1700,'raschel','whops',(o,it)=>X.steam(0,-it.h,3,.9)));GW('ml_essen',eins(1100,'klingel','whops',stern),/eis|salat|sushi|donut/i);
 GW('ml_trinken',eins(1700,'blubb','whops',(o,it)=>X.bubbles(0,-it.h*.55,55,6,16)));GW('ml_trinken',eins(1700,'gluck','whops',(o,it)=>X.steam(0,-it.h,3,.9)),/heiß/i);
 GW('ml_pool',eins(1700,'squeak','wschaukel',(o,it)=>X.bubbles(0,-10,50,5,it.w*.4)));GW('ml_pool',eins(1500,'boing','wball'),/ball/i);GW('ml_pool',eins(1300,'wasser','fxb-sh',(o,it)=>[0,1,2,3,4].map(k=>`<circle class="lkr" cx="${f1(-it.w*.45)}" cy="${f1(-it.h*.65)}" r="6" fill="#8fd8f0" style="stroke-width:2;--dx:${-60-k*22}px;--dy:${-20+k*12}px;animation-delay:${k*.08}s"/>`).join('')),/spritze/i);
 GW('ml_pluesch',eins(1500,'squeak','fxb-hop',herzen));
 GW('ml_fstuhl',eins(1200,'whirr','fxb-bump',stern));GW('ml_fstuhl',eins(2200,'whirr','fxb-sh',(o,it)=>X.steam(0,-it.h+40,4,1.1)),/trocken/i);GW('ml_fstuhl',eins(2000,'wasser','',(o,it)=>X.bubbles(it.w*.3,-it.h*.55,50,6,24)),/wasch/i);GW('ml_fstuhl',eins(1700,'hupe','fxb-sh',stern),/rennauto/i);GW('ml_fstuhl',eins(1700,'whirr','wdreh'),/drehhocker/i);
 GW('ml_barhocker',eins(1700,'whirr','wdreh'));GW('ml_barhocker',eins(2400,'boing','wschaukel'),/schaukel/i);GW('ml_liege',eins(1300,'raschel','whops',stern));GW('ml_liege',eins(2400,'boing','wschaukel'),/schaukel/i);
 return{karte,lesen,stil,figur}})();
