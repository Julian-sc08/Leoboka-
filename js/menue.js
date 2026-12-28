/* Menü zum Einrichten: Leiste mit Bereichen, gezeichnetes Zimmer als Auswahl, Figuren-Straße unten, Ladebild.
   BEREICH: Kennung → {n Name, i Bild für die Leiste, bg/bg2 Farben, l Linienfarbe, sel Farbe der Auswahl, s:[[Kennung, Name, Bild, x, y, Höhe, Familien]]}
   x,y = Fußpunkt (bei Hängendem auch unten) im gezeichneten Zimmer (360 × 150) */
const BEREICH={
 bett:{n:'Schlafen & Anziehen',i:'bett',bg:'#ffd9cf',bg2:'#fff1ec',l:'#e2574c',s:[
  ['bild','Bilder & Uhren','bild_herz',66,56,34,'bild rahmen fb_foto uhr'],['brett','Wandbretter','wandregal',138,54,30,'wandregal brett buchreihe regal'],['spiegel','Spiegel','standspiegel',206,104,72,'standspiegel spiegel'],['schrank','Schränke','schrank',318,112,92,'schrank kommode kleiderstaender schuhregal'],
  ['nacht','Nachttische & Lampen','nachttisch',36,124,44,'nachttisch lampe'],['bett','Betten','bett',112,130,58,'bett hochbett'],['teppich','Teppiche','teppich',196,142,17,'teppich'],['kleid','Kleidung','shirt',262,132,32,'shirt hose socke w_schuhe hut schal schaufensterpuppe w_schuhkarton']]},
 bad:{n:'Bad & Arzt',i:'toilette',bg:'#aef3ea',bg2:'#e4fbf9',l:'#1c9c96',s:[
  ['wanne','Badewannen','badewanne',58,126,56,'badewanne'],['klo','Toiletten','toilette',134,118,48,'toilette'],['becken','Waschbecken','waschbecken',190,112,56,'waschbecken'],['spiegel','Spiegel','spiegel_rund',190,44,34,'spiegel'],
  ['wasch','Waschen','waschmaschine',256,122,52,'waschmaschine waeschekorb'],['haut','Skincare & Stylen','skincare_d1',156,146,28,'skincare styling'],['pflege','Bad & Putzen','w_bad',228,142,24,'badsachen w_bad w_papier w_putzen haushalt'],['arzt','Arzt','rollstuhl',324,132,56,'arztkoffer infusion rollstuhl krankenbett']]},
 kueche:{n:'Küche & Essen',i:'herd',bg:'#ffc4d2',bg2:'#ffeaf0',l:'#d63f63',s:[
  ['herd','Herde & Spülen','herd',44,108,56,'herd spuele'],['geraet','Geräte','mikrowelle',104,64,26,'toaster mikrowelle wasserkocher mixer kaffeemaschine'],['kuehl','Kühlschränke','kuehlschrank',326,110,88,'kuehlschrank'],['geschirr','Geschirr & Töpfe','geschirr',60,54,22,'geschirr'],['vorrat','Vorräte','w_muesli',160,62,36,'w_muesli w_nudeln w_vorrat w_sosse w_dose w_aufstrich w_milch w_joghurt w_kaese w_eier'],
  ['tisch','Tische','tisch',196,120,40,'tisch'],['stuhl','Stühle & Hocker','stuhl',258,126,48,'stuhl hocker'],['trinken','Trinken','limo',222,64,30,'kakao cappuccino milch saft limo w_wasser w_saft'],
  ['obst','Obst & Gemüse','w_banane',26,144,20,'apfel banane birne erdbeeren trauben melone karotte w_apfel w_birne w_orange w_zitrone w_banane w_trauben w_beeren w_exotisch w_melone w_tomaten w_paprika w_gurke w_wurzel w_kohl w_netz w_frisch'],
  ['brot','Brot & Gerichte','brot',84,144,20,'brot croissant brezel w_brot w_brotkorb pizza sandwich pfannkuchen spaghetti burger w_tk_pizza w_fisch w_fleisch w_tk_gemuese'],['suess','Süßes','torte',140,145,26,'muffin donut zimtschnecke kekse torte eis eisbecher lolli w_chips w_schoko w_gummi w_eiscreme w_eis_stiel'],
  ['laden','Kaufladen','kasse',314,144,28,'kasse wagen einkaufskorb tuete obstkiste']]},
 wohnen:{n:'Wohnen',i:'sessel',bg:'#ffe58f',bg2:'#fff8dc',l:'#c8801a',s:[
  ['sofa','Sofas & Sessel','sofa',84,122,56,'sofa sessel sitzsack'],['tischchen','Kleine Tische','couchtisch',158,140,28,'couchtisch schreibtisch'],['licht','Hängelampen','haengelampe',180,62,60,'haengelampe lichterkette wimpel disco'],['steh','Stehlampen','lampe',216,116,72,'lampe laterne'],
  ['tv','Fernsehen & Musik','tv',268,112,46,'tv radio laptop plattenspieler konsole'],['regal','Regale','regal',330,114,82,'regal kommode wandregal brett'],['pflanze','Pflanzen','topfpflanze',22,120,56,'topfpflanze vase blumen'],['wand','Bilder & Spiegel','bild_berge',88,50,34,'bild rahmen fb_foto spiegel uhr'],['tasche','Handy & Co.','tasche',196,146,24,'tasche haushalt'],['fest','Feste','geschenk',236,144,26,'ballon geschenk kuerbis osterkorb schneemann']]},
 spiel:{n:'Spielen & Lernen',i:'teddy',bg:'#dccbff',bg2:'#f4eeff',l:'#7a4fc9',s:[
  ['teddy','Kuscheltiere & Puppen','teddy',44,130,44,'teddy puppe einhorn w_schaukelpferd'],['ball','Spielzeug','spielauto',104,142,24,'ball kloetze spielauto kreisel flieger k:Flugzeug'],['truhe','Kisten & Truhen','truhe',164,130,40,'truhe kiste karton w_koffer'],['musik','Musik','trommel',228,128,44,'gitarre trommel xylophon mikrofon klavier'],
  ['tafel','Tafeln & Malen','tafel',96,84,56,'tafel staffelei stifte'],['schule','Schule','schulbank',300,132,46,'schulbank buecher buch schulranzen'],['forsch','Forschen','globus',188,70,44,'globus mikroskop teleskop'],['konsole','Technik','konsole',258,60,22,'konsole laptop radio tv tagesautomat'],['buero','Büro & Basteln','buero',206,144,22,'buero stifte papier'],['werk','Werkstatt','w_farbdose',330,68,34,'werkbank werkzeugkiste leiter w_farbdose']]},
 garten:{n:'Garten & Tiere',i:'baum',bg:'#c3efa5',bg2:'#effbe6',l:'#3f8f3a',s:[
  ['baum','Pflanzen','baum',40,112,90,'baum topfpflanze blumen vase pilz'],['zelt','Camping','zelt',122,108,58,'zelt lagerfeuer grill kuehlbox laterne campingstuhl angel k:Angel rettungsring k:Rettungsring boot k:Segelboot k:Hängematte k:Steg'],['bank','Bänke & Schaukeln','parkbank',204,106,38,'parkbank liegestuhl sonnenschirm schaukel'],['deko','Garten-Deko','gartenzwerg',262,108,46,'gartenzwerg giesskanne vogelhaus pylone muelleimer papierkorb papier'],
  ['tier','Tiere','hund',84,142,34,'katze hund hase hamster igel schildkroete pony'],['vogel','Vögel','papagei',318,76,40,'vogel papagei eule adler k:Adler'],['tierzeug','Für Tiere','hundekorb',170,144,26,'hundekorb napf katzenbaum vogelkaefig hamsterkaefig aquarium'],['wasser','Aquarien','aquarium',316,142,34,'aquarium']]},
 mall:{n:'Einkaufszentrum',i:'ml_tasche_d3',bg:'#ffd0e4',bg2:'#fff0f7',l:'#c2307a',s:[
  ['mode','Krasse Klamotten','ml_kleid',44,94,72,'ml_kleid ml_hose'],['tasche','Taschen & Schmuck','ml_tasche',106,66,40,'ml_tasche ml_schmuck'],['schuh','Schuhe, Hüte & Brillen','ml_schuh',60,144,30,'ml_schuh ml_hut'],['technik','Handys & Technik','ml_technik',164,66,46,'ml_technik'],['makeup','Make-up & Beauty','ml_makeup',216,66,42,'ml_makeup skincare styling'],
  ['moebel','Friseurstühle, Liegen & Barhocker','ml_fstuhl',126,136,62,'ml_fstuhl ml_liege ml_barhocker'],['keks','Cookies','ml_keks_d2',182,140,30,'ml_keks'],['essen','Essen & Drinks','ml_trinken',262,66,50,'ml_essen ml_trinken'],['buch','Bücher','ml_buch',310,66,42,'ml_buch buecher'],['pool','Poolsachen','ml_pool',250,142,52,'ml_pool'],['plusch','Plüschtiere','ml_pluesch',318,142,54,'ml_pluesch']]},
 alles:{n:'Alles aus den Räumen',i:'*mobile',bg:'#ffd9ee',bg2:'#fff1f9',l:'#c0418a',s:[]},
 farbe:{n:'Wände & Boden',i:'*rolle',bg:'#c5e6ff',bg2:'#edf7ff',l:'#2f7fc4',s:[]},
 laden:{n:'Laden',i:'*wagen',bg:'#bdeec4',bg2:'#ecfaee',l:'#1f8f3c',s:[]}
};
const ICOW='<svg viewBox="0 0 24 24"><path d="M3 4h2.6l2 10.5h10.2l2-7.5H7" fill="none" stroke="#fff" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/><circle cx="9.5" cy="18.6" r="1.8" fill="#fff"/><circle cx="16.3" cy="18.6" r="1.8" fill="#fff"/></svg>';
const ICOM='<svg viewBox="0 0 24 24" fill="none" stroke="#3b2622" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1.5V5M4 5h16M4.6 5v6M12 5v9M19.4 5v5"/><path d="M4.6 10.6l1.3 2.6 2.9.4-2.1 2 .5 2.9-2.6-1.4L2 18.500l.5-2.900-2.100-2 2.900-.4Z" fill="#ffd23f"/><path d="M13.600 14.300a4 4 0 1 0 2 6.300 3.300 3.300 0 0 1-2-6.300Z" fill="#8fd0f5"/><path d="M19.400 16.200c-4.600-3-3-6.400-1-6.400.6 0 1 .5 1 .9 0-.4.400-.9 1-.9 2 0 3.600 3.400-1 6.400Z" fill="#ff6f91"/></svg>';
const ICOR='<svg viewBox="0 0 24 24"><rect x="4" y="3.5" width="13" height="6.5" rx="2" fill="#ff6f91" stroke="#3b2622" stroke-width="1.6"/><path d="M17 6.5h3v6h-8.5v3" fill="none" stroke="#3b2622" stroke-width="1.8" stroke-linejoin="round"/><rect x="9.8" y="15.2" width="3.4" height="6" rx="1.4" fill="#ffc928" stroke="#3b2622" stroke-width="1.5"/></svg>';
let BM=false,BMODE='i',BERK='bett',PD=null;const BSUB={bett:'bett',bad:'klo',kueche:'herd',wohnen:'sofa',spiel:'teddy',garten:'baum',mall:'mode',farbe:'eimer',laden:'bett',alles:'bild'};
const famIds=l=>{const seen=new Set();return l.split(' ').flatMap(f=>FAM[f]?FAM[f].ids:[]).filter(id=>!seen.has(id)&&seen.add(id))};
const subOf=(b,k)=>BEREICH[b].s.find(x=>x[0]===k);
/* Verkleinertes Bild einer Sache als Strichzeichnung */
const itId=k=>ITEM[k]?k:FAM[k].ids[0];
const strich=(id,x,y,h)=>{const it=ITEM[itId(id)],k=h/it.h;return`<g class="spr" transform="translate(${x} ${y}) scale(${k.toFixed(3)})" style="--w:${(1.7/k).toFixed(1)}px">${it.svg}</g><rect x="${x-Math.max(it.w*k,30)/2-3}" y="${y-Math.max(h,24)-3}" width="${Math.max(it.w*k,30)+6}" height="${Math.max(h,24)+6}" fill="transparent"/>`};
function zimmer(){
 const B=BEREICH[BERK],cur=BSUB[BERK],g=(k,n,s)=>`<g class="zs${k===cur?' on':''}" data-sub="${k}" role="button" tabindex="0" aria-label="${n}" aria-pressed="${k===cur}">${s}</g>`;let s='';
 const raum=BERK==='garten'?`<path class="zl" d="M0 108Q90 96 180 106T360 102"/>`:`<path class="zl" d="M28 0V106H332V0M28 106L0 150M332 106L360 150"/>`;
 if(BERK==='farbe'){const c=B.l,z=(d,f)=>`<path class="zp" d="${d}" style="--f:${f}"/>`;
  s=g('tapete','Tapete',z('M96 16H330V104H96Z','#ffd23f')+z('M126 16V104M156 16V104M186 16V104M216 16V104M246 16V104M276 16V104M306 16V104','none')+z('M64 14h34v74q-17 10-34 0Z','#ffe9a8'))
   +g('boden','Boden',z('M24 112H336L358 146H2Z','#ffb26b')+z('M84 112L72 146M144 112L138 146M206 112L212 146M270 112L284 146M12 128H348','none'))
   +g('fenster','Fenster',z('M226 30h78v54h-78Z','#9fdcf7')+z('M265 30v54M226 57h78M218 84h94v8h-94Z','none'))
   +g('eimer','Farbe',z('M22 62h52l-6 58H28Z','#ff6f91')+z('M20 62a28 9 0 0 1 56 0a28 9 0 0 1-56 0Z','#ffb3c4')+z('M22 58Q48 8 74 58','none')+z('M56 62q2 26 8 26t6-24','#ffb3c4'));
  return`<svg viewBox="0 0 360 150" style="--l:${c}">${s}</svg>`}
 if(BERK==='laden')return`<svg viewBox="0 0 360 150" style="--l:${B.l}"><path class="zl" d="M10 34H350L340 4H20ZM16 34V148M344 34V148M10 34${Array.from({length:10},()=>'q17 22 34 0').join('')}"/>${[['bett','bett'],['bad','toilette'],['kueche','herd'],['wohnen','sofa'],['spiel','teddy'],['garten','baum'],['mall','ml_tasche'],['figuren','']].map(([k,id],q)=>g(k,k==='figuren'?'Figuren':BEREICH[k].n,id?strich(id,38+q*41,k==='garten'?128:122,ITEM[itId(id)].h/ITEM[itId(id)].w>1?46:26):`<g class="spr" transform="translate(${38+q*41} 128) scale(.13)" style="--w:13px">${person(CH.robo)}</g><rect x="${17+q*41}" y="68" width="44" height="64" fill="transparent"/>`)).join('')}</svg>`;
 return`<svg viewBox="0 0 360 150" style="--l:${B.l}">${raum}${B.s.map(([k,n,id,x,y,h])=>g(k,n,strich(id,x,y,h))).join('')}</svg>`;
}
const itTile=(k,id,lz)=>{const own=owned(k,id),d=k==='c'?CH[id]:ITEM[id];return`<button class="tile it${own?'':' lock'}" data-k="${k}" data-id="${id}"${lz?' data-lz="1"':''} aria-label="${d.name}" title="${d.name}">${lz?'':mini(k,id)}${own?'':Lern.schild(k,id)}</button>`};
const cartN=()=>IT.filter(a=>!owned('i',a[0])).length;
function gitter(){
 if(BERK==='laden'){const k=BSUB.laden;let l;
  if(k==='figuren')l=Object.keys(CH).filter(c=>!owned('c',c)).sort((a,b)=>CH[a].price-CH[b].price).map(c=>itTile('c',c));
  else l=[...new Set(BEREICH[k].s.flatMap(x=>famIds(x[6])))].filter(id=>!owned('i',id)).sort((a,b)=>ITEM[a].price-ITEM[b].price).map(id=>itTile('i',id,1));
  return l.length?`<div class="igrid">${l.join('')}</div>`:'<p class="sub mid">Hier hast du schon alles!</p>'}
 const s=subOf(BERK,BSUB[BERK])||BEREICH[BERK].s[0],ids=famIds(s[6]);
 return`<div class="igrid">${ids.filter(id=>owned('i',id)).concat(ids.filter(id=>!owned('i',id)).sort((a,b)=>ITEM[a].price-ITEM[b].price)).map(id=>itTile('i',id,1)).join('')}</div>`;
}
function leiste(){$('cbar').innerHTML=`<div class="cpill">${Object.entries(BEREICH).map(([k,b])=>`<button class="cb${k==='laden'?' cart':''}${k===BERK?' on':''}" data-bc="${k}" aria-label="${b.n}" title="${b.n}" aria-pressed="${k===BERK}">${b.i==='*rolle'?ICOR:b.i==='*wagen'?ICOW:b.i==='*mobile'?ICOM:mini('i',itId(b.i))}</button>`).join('')}</div><button class="cx" id="bX2" aria-label="Einrichten beenden"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg></button>`}
function malRaum(){const B=BEREICH[BERK];$('panel').style.setProperty('--b1',B.bg);$('panel').style.setProperty('--b2',B.bg2);{const st=$('pRoom').querySelector('.kstr')?.scrollLeft||0;$('pRoom').innerHTML=BERK==='alles'?katKopf():zimmer();const n=$('pRoom').querySelector('.kstr');if(n)n.scrollLeft=st}}
function setBereich(k){KATQ='';BERK=k;BMODE=k==='farbe'?'wand':'i';if(k==='farbe'){if(sel>=0)deselect();wRoom=-1}GAME.classList.remove('pcol');openPanel(BMODE)}
function setSub(k){if(BERK==='farbe'&&k==='fenster'){const r=curRooms()[wRoom<0?0:wRoom],id=Object.keys(FIXP).find(x=>x.startsWith(r+':fenster'))||Object.keys(FIXP).find(x=>x.startsWith(r+':seite'));if(id&&$('bg').querySelector(`.fix[data-x="${id}"]`))openFix(id);else toast('Hier gibt es kein Fenster.');return}
 KATQ='';BSUB[BERK]=k;renderPanel();$('pBody').scrollTop=0;snd('pop')}
function bauAn(){if(BM)return;BM=true;GAME.classList.add('bm');mehr(false);renderObjs()}
function bauAus(){if(!BM&&!GAME.classList.contains('bm'))return;BM=false;GAME.classList.remove('bm','pcol');if(pMode)closePanel();if(!inW){sel=-1;renderObjs()}updHud()}
/* Farbtöne: je Reihe eine Farbe von hell nach dunkel */
const TOENE=[[0,.0],[34,.5],[24,.45],[2,.62],[20,.8],[45,.85],[78,.45],[125,.38],[165,.42],[188,.5],[208,.62],[228,.5],[262,.5],[300,.4],[338,.65]].flatMap(([h,s])=>[.95,.87,.77,.64,.46].map(l=>l2h(h,s,s?l:Math.min(.98,l+.02))));

/* ---------- Farbe, Tapete und Boden in den Raum ziehen ---------- */
function malStart(d,e){
 const c=d.ch.c,id=d.ch.p||d.ch.f;PD={ch:d.ch,pid:e.pointerId,k:-1};GAME.classList.add('ghost');$('trash').classList.add('on');GAME.classList.add('drag');
 const q=$('pchip');q.hidden=false;q.style.background=c||'#fff';q.innerHTML=c?'':d.ch.p?`<svg viewBox="0 0 120 120"><rect width="120" height="120" fill="#9cc6e6"/><rect width="120" height="120" fill="url(#wp-${id})"/></svg>`:d.ch.f?`<svg viewBox="630 660 340 300" preserveAspectRatio="xMidYMid slice"><g class="bgs">${flPrev(id)}</g></svg>`:'';malZug(e)}
function malZug(e){
 const q=$('pchip');q.style.transform=`translate(${e.clientX-32}px,${e.clientY-74}px)`;const p=pt(e),k=clamp(Math.floor(p.x/1600),0,curRooms().length-1),P=PD;P.x=p.x;P.y=p.y;
 $('trash').classList.toggle('hot',overTrash(e));
 if(P.k!==k){P.k=k;const r=curRooms()[k],cap=wallCaps(r);P.ok=P.ch.f?cap.f:cap.w;
  if(P.ok){const old=S.wand[r];S.wand[r]=Object.assign({},old,P.ch);let h='';try{h=floorBg(S.cur)}finally{if(old)S.wand[r]=old;else delete S.wand[r]}
   $('pv').innerHTML=`<clipPath id="pvc"><circle r="180"/></clipPath><g clip-path="url(#pvc)"><g class="bgs">${h}</g></g><circle id="pvr" r="180" fill="none" stroke="#fff" stroke-width="10"/>`}else $('pv').innerHTML=''}
 $('pv').querySelectorAll('circle[r="180"]').forEach(c=>{if(c.id==='pvr'||c.parentNode.id==='pvc'){c.setAttribute('cx',p.x);c.setAttribute('cy',p.y)}});
}
function malEnde(e){
 const P=PD;PD=null;const weg=overTrash(e);$('pchip').hidden=true;GAME.classList.remove('ghost','drag');$('trash').classList.remove('on','hot');
 const fertig=()=>{$('pv').innerHTML='';if(weg||e.clientX<-900)return;wRoom=P.k;wLock=Date.now();setWand(P.ch)};
 if(weg||e.clientX<-900){fertig();return}
 if(!P.ok){$('pv').innerHTML='';snd('bad');toast('Das kann man hier nicht anmalen.');return}
 if(reduced()){fertig();return}
 const cs=[$('pv').querySelector('#pvc circle'),$('pvr')],t0=performance.now(),step=t=>{const k=Math.min(1,(t-t0)/380),r=180+k*k*1700;cs.forEach(c=>c&&c.setAttribute('r',r));if(k<1)requestAnimationFrame(step);else fertig()};requestAnimationFrame(step);
}

/* ---------- Figuren-Straße unten ---------- */
const FGR={herz:['Lieblinge',null],alle:['Alle',null],kind:['Kinder',['mia','ben','noah','lina','emil','lu']],gross:['Erwachsene',['sara','tom','ada','kim','paul','rosi','kurt']],bunt:['Besondere',['robo','lea','zip','nova']]};
let FGC='alle';
function strasse(){
 const fav=S.fav||[],ids=Object.keys(CH).filter(id=>FGC==='alle'||(FGC==='herz'?fav.includes(id):FGR[FGC][1].includes(id))).sort((a,b)=>(owned('c',b)-owned('c',a))||(CH[a].price-CH[b].price));
 const hz=on=>`<svg viewBox="-12 -11 24 22"><path d="M0 9C-13 0 -10 -9 -4.5 -9C-1.5 -9 0 -6.5 0 -5C0 -6.5 1.5 -9 4.5 -9C10 -9 13 0 0 9Z" fill="${on?'#ff4f8b':'#fff'}" stroke="${on?'#fff':'#3b2622'}" stroke-width="2.2" stroke-linejoin="round"/></svg>`;
 $('trayB').innerHTML=ids.length?ids.map(id=>`<div class="fgw" style="--z:${CH[id].size||1}"><button class="tile ch${owned('c',id)?'':' lock'}" data-k="c" data-id="${id}" aria-label="${CH[id].name}">${mini('c',id)}${owned('c',id)?'':Lern.schild('c',id)}</button><button class="fav" data-fav="${id}" aria-pressed="${fav.includes(id)}" aria-label="${CH[id].name} als Liebling">${hz(fav.includes(id))}</button></div>`).join(''):'<p class="tleer">Tippe bei einer Figur auf das Herz, dann steht sie hier.</p>';
 const kopf=id=>avatarSvg(id);
 $('trayT').innerHTML=Object.entries(FGR).map(([k,[n]])=>`<button data-fg="${k}" class="${k===FGC?'on':''}" aria-label="${n}" title="${n}" aria-pressed="${k===FGC}">${k==='herz'?hz(1):k==='alle'?'<b>Alle</b>':kopf({kind:'mia',gross:'sara',bunt:'zip'}[k])}</button>`).join('')+'<button class="tx" id="trayX" aria-label="Schließen"><svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/></svg></button>';
}
/* Figur zum Umziehen: die ausgewählte, sonst die, die der Mitte am nächsten ist */
function anziehen(){
 if(inW)return;const sc=scene(),m=camX+visW()/2;let b=sel>=0&&sc[sel]&&sc[sel].k==='c'?sel:-1;
 if(b<0)sc.forEach((o,i)=>{if(o.k==='c'&&(b<0||Math.abs(o.x-m)<Math.abs(sc[b].x-m)))b=i});
 if(b<0){toast('Hol dir erst eine Figur: unten rechts auf die Figuren tippen.',2600);return}
 if(pMode==='c')closePanel();selectObj(b);openObjPanel(b)}

/* ---------- Knöpfe oben rechts auf- und zuklappen ---------- */
let MEHR=false;
function mehr(on){MEHR=on;GAME.classList.toggle('mehr',on);const b=$('bMore');b.setAttribute('aria-expanded',on);b.setAttribute('aria-label',on?'Knöpfe einklappen':'Mehr Knöpfe')}

/* ---------- Laden in der Stadt: Häuser ---------- */
function hausLaden(){
 const wo=Neues.jetzt(),hab=owned('b',wo),l=BUILD.filter(b=>!b.woche&&!owned('b',b.id)),v=Neues.verpasst(),t=Neues.nochTage();
 const kachel=(id,x='')=>`<button class="hk${x}" data-hb="${id}">${bldPic(id)}<b>${BMAP[id].name}</b><span>${owned('b',id)?'Gehört dir':stiftIcon+' 10 Mathe-Aufgaben'}</span></button>`;
 openModal(`<h2>Haus der Woche</h2><p>${hab?'Das hast du schon!':'Löse 10 Mathe-Aufgaben, dann gehört es für immer dir.'} ${t===1?'Morgen':'In '+t+' Tagen'} kommt das nächste.</p><div class="hgrid">${kachel(wo,' gross')}</div>
  ${v.length?`<h3>Aus früheren Wochen</h3><div class="hgrid">${v.map(id=>kachel(id)).join('')}</div>`:''}
  ${l.length?`<h3>Mehr Häuser</h3><div class="hgrid">${l.map(b=>kachel(b.id)).join('')}</div>`:''}`,1);
 $('mb').onclick=e=>{const b=e.target.closest('[data-hb]');if(!b)return;const id=b.dataset.hb;if(owned('b',id)){closeModal();goBuilding(id)}else openLock('b',id)};
}

/* ---------- Ladebild ---------- */
let ladeT;
function lade(){
 const el=$('lade');if(reduced()){el.hidden=true;return}
 const pick=a=>a[Math.floor(Math.random()*a.length)],c=pick(['#dffaf3','#ffeede','#f0e8ff','#e2f3ff','#fff5cf']),ch=S&&CH[S.avatar]?S.avatar:'mia',tier=pick(['katze','hund','hase','igel','papagei'].filter(k=>ITEM[k])),it=ITEM[tier];
 el.style.background=c;el.style.setProperty('--u',dk(c,.45));
 el.innerHTML=`<svg class="lf1" viewBox="-190 -480 560 510"><ellipse cx="0" cy="0" rx="120" ry="16" fill="#000" opacity=".08"/><g class="spr">${person(CH[ch])}</g><g class="spr ltier" transform="translate(230 6)">${it.svg}</g></svg><svg class="luhr" viewBox="-60 -66 120 126"><path d="M-34 40L-44 54M34 40L44 54M0 -46V-56M-12 -58H12" stroke="var(--u)" stroke-width="9" stroke-linecap="round"/><circle r="44" fill="#fff" stroke="var(--u)" stroke-width="9"/><path d="M0 -34v6M0 34v-6M34 0h-6M-34 0h6" stroke="var(--u)" stroke-width="4" stroke-linecap="round"/><path class="lz1" d="M0 0V-26" stroke="var(--u)" stroke-width="5" stroke-linecap="round"/><path class="lz2" d="M0 0H18" stroke="var(--u)" stroke-width="6" stroke-linecap="round"/></svg>`;
 el.hidden=false;el.classList.remove('aus');clearTimeout(ladeT);ladeT=setTimeout(()=>{el.classList.add('aus');ladeT=setTimeout(()=>{el.hidden=true;el.innerHTML=''},260)},850);
}
