/* Weitere Minispiele, jedes hat seinen Raum. Dort steht ein kleines Spiel-Schild zum Antippen. */
GM.push(
 {id:'kuchen',name:'Kuchen backen',desc:'Rühr den Teig, back den Kuchen und verzier ihn ganz nach deinem Geschmack.',lv:['Ohne Rezept','Mit Rezept, schön goldbraun backen','Eine Bestellung genau backen'],room:'backstube',spot:[330,250],wide:1},
 {id:'cafe',name:'Café-Bestellungen',desc:'Die Gäste bestellen. Stell alles aufs Tablett und servier es.',lv:['4 Gäste, ohne Zeit','6 Gäste in 100 Sekunden','8 Gäste, Bestellung merken'],room:'theke',spot:[1200,430],wide:1},
 {id:'melodie',name:'Melodie nachspielen',desc:'Hör gut zu und spiel die Töne auf dem Xylophon nach.',lv:['4 Töne','6 Töne','8 Töne, schneller'],room:'musik',spot:[1240,470]},
 {id:'sterne',name:'Sternbilder',desc:'Verbinde die Sterne der Reihe nach. Was entsteht wohl?',lv:['3 Bilder','3 Bilder in 2 Minuten','In Zweierschritten zählen'],room:'sternwarte',spot:[1296,620],wide:1},
 {id:'tiere',name:'Tierpflege',desc:'Die Tiere brauchen dich: füttern, waschen, bürsten und spielen.',lv:['Ein Tier','Zwei Tiere in 2½ Minuten','Drei Tiere in 3 Minuten'],room:'tierpension',spot:[395,690],wide:1}
);
Object.assign(GM.find(g=>g.id==='math'),{room:'klasse',spot:[1420,430]});
Object.assign(GM.find(g=>g.id==='mem'),{room:'spielzimmer',spot:[770,420]});
const GROOM={backstube:'in der Backstube im Café',theke:'an der Theke im Café',musik:'im Musikraum der Schule',sternwarte:'in der Sternwarte der Schule',tierpension:'in der Tierpension',klasse:'im Klassenzimmer',spielzimmer:'im Spielzimmer zu Hause'};
Object.assign(GFN,{kuchen:gKuchen,cafe:gCafe,melodie:gMelodie,sterne:gSterne,tiere:gTiere});

/* ---------- Spiel-Schilder in den Räumen ---------- */
const GSI={
 kuchen:`<g transform="translate(0 15) scale(.1)">${''}</g>`,
 cafe:R(-12,-8,22,22,'#fff',5)+CL('M10 -2q8 0 8 7t-8 7','#3b2622',3)+P('M-9 -14q2 -4 0 -8M-1 -14q2 -4 0 -8','none','style="fill:none;stroke:#9aa3ad;stroke-width:2.5"'),
 melodie:P('M-6 10V-14L12 -18V6','none','style="fill:none;stroke:#3b2622;stroke-width:3.5"')+E(-10,10,6,5,'#9b7ad8')+E(8,6,6,5,'#9b7ad8'),
 sterne:P(STAR(0,0,17),'#ffd23f'),
 tiere:E(0,6,10,8,'#c08a52')+C(-11,-5,4.5,'#c08a52')+C(-4,-12,4.5,'#c08a52')+C(4,-12,4.5,'#c08a52')+C(11,-5,4.5,'#c08a52'),
 math:`<text x="0" y="7" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="19" fill="#4fa3e0" class="n">1+2</text>`,
 mem:R(-15,-12,16,22,'#ff8fa3',3)+R(-1,-10,16,22,'#4fa3e0',3)+P(HEART(7,1,5),'#fff',N)
};
GSI.kuchen=`<g transform="translate(0 16) scale(.085)">${cakeSvg({f:'torte2',d:2,b:0,g:1,dr:1,cr:-1,t:[[17,-40,-236],[17,0,-240],[17,40,-236]]})}</g>`;
function drawSpots(){
 const g=$('spots');if(!g)return;
 if(inW||!S||SLOT==null||!S.cur){g.innerHTML='';return}
 const fl=floorOf(S.cur);if(!fl){g.innerHTML='';return}
 g.innerHTML=GM.filter(x=>x.room&&!x.automat&&fl.rooms.includes(x.room)).map(x=>{const P0=(S.gpos||{})[x.id]||x.spot,X=fl.rooms.indexOf(x.room)*1600+P0[0],won=[1,2,3].filter(k=>S.flags[x.id+k]).length;
  return`<g class="gsp" data-g="${x.id}" transform="translate(${X} ${P0[1]}) scale(${(SPX*1.05).toFixed(3)})" role="button" aria-label="Spiel: ${x.name}"><g class="gspi">
   <circle r="40" fill="#fff" opacity="0"/><circle r="27" fill="#fff8ec" style="stroke:#3b2622;stroke-width:3.5"/><g class="spr gss">${GSI[x.id]||''}</g>
   <g transform="translate(19 19)"><circle r="11" fill="#ff6f91" style="stroke:#3b2622;stroke-width:3"/><path d="M-3.5 -6L6 0L-3.5 6Z" fill="#fff" class="n"/></g>
   ${won?`<g transform="translate(-21 -20)"><circle r="10" fill="#ffd23f" style="stroke:#3b2622;stroke-width:2.5"/><text y="4.5" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="12" fill="#3b2622" class="n">${won}</text></g>`:''}</g></g>`}).join('');
}
/* Schild verschieben: S.gpos[Spiel] = [x im Raum, y], bleibt im Spielstand */
function spotZug(p,e){
 const g=GM.find(x=>x.id===p.gsp),k=floorOf(S.cur).rooms.indexOf(g.room),q=pt(e),x=Math.round(clamp(q.x,40,floorW(S.cur)-40)),y=Math.round(clamp(q.y,70,950));
 (S.gpos=S.gpos||{})[g.id]=[x-k*1600,y];p.gel.setAttribute('transform',`translate(${x} ${y}) scale(${(SPX*1.05).toFixed(3)})`);
}
function openGameLv(id){
 const g=GM.find(x=>x.id===id);if(!g)return;stopGame();if(sel>=0)deselect();snd('pop');
 openModal(`<div class="games one">${gameCard(g)}</div><p class="gall"><button class="btn alt" id="allG">Alle Spiele ansehen</button></p>`);
 $('mb').onclick=e=>{const b=e.target.closest('button[data-g]');if(b){startGame(b.dataset.g,+b.dataset.l);return}if(e.target.closest('#allG'))openGames()};
}

/* kleiner Ton für Spiele */
function gTone(f,d=.42,type='triangle',vol=.28){
 if(S&&S.snd===false)return;
 try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
  const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime;o.type=type;o.frequency.value=f;
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d);
  o.connect(g).connect(AC.destination);o.start(t);o.stop(t+d+.05)}catch(e){}
}
const gTimer=(lim,onEnd)=>{if(!lim)return;let t=lim;const el=$('hz');if(el)el.textContent='Zeit: '+t;
 G.timers.push(setInterval(()=>{t--;const e=$('hz');if(e)e.textContent='Zeit: '+Math.max(0,t);if(t<=0)onEnd()},1000));return()=>t};
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

/* ---------- Café-Bestellungen ---------- */
const CF=[
 ['kakao','Kakao',R(-15,-10,26,26,'#e05a47',6)+CL('M11 -4q9 0 9 8t-9 8','#3b2622',3.5)+E(-2,-10,13,5,'#8a5a3b')+E(-4,-14,9,5,'#fffdf7')],
 ['saft','Saft',P('M-11 -16H11L8 18H-8Z','#e9f6fb')+P('M-10 -6H10L8 18H-8Z','#ffb02e',N)+CL('M4 -22L1 -2','#ff6f91',3)],
 ['milch','Milch',P('M-11 -16H11L8 18H-8Z','#e9f6fb')+P('M-10.5 -10H10.5L8 18H-8Z','#ffffff',N)],
 ['tee','Tee',P('M-16 -4H12Q12 16 -2 16Q-16 16 -16 -4Z','#9fe6c0')+CL('M12 0q8 0 6 7','#3b2622',3)+CL('M-2 -4V-16','#9aa3ad',2)+R(-6,-22,8,8,'#f2d15c',2)],
 ['croissant','Croissant',P('M-20 8Q-16 -12 0 -12Q16 -12 20 8Q12 2 6 4Q0 -2 -6 4Q-12 2 -20 8Z','#e3a64a')+CL('M-8 -8L-4 2M8 -8L4 2','#b87a2a',2.5)],
 ['muffin','Muffin',P('M-13 18L-16 0H16L13 18Z','#8fd0f5')+P('M-18 2C-18 -18 18 -18 18 2Z','#8a5a3b')+C(-5,-8,2.4,'#f2d15c',N)+C(6,-6,2.4,'#ff6f91',N)],
 ['torte','Kuchen',P('M-18 12L-18 -4L16 -16L18 12Z','#f2d29b')+P('M-18 -4L16 -16L18 -6Z','#ff9fb8')+C(2,-16,4,'#c8102e')],
 ['brezel','Brezel',P('M0 14C-22 14 -22 -14 -8 -14C2 -14 2 0 0 4C-2 0 -2 -14 8 -14C22 -14 22 14 0 14Z','none','style="fill:none;stroke:#b8742a;stroke-width:7;stroke-linejoin:round"')+C(-8,-4,1.4,'#fff',N)+C(8,-4,1.4,'#fff',N)],
 ['eis','Eis',P('M-10 0L0 22L10 0Z','#e3a64a')+C(-5,-5,9,'#ff9fb8')+C(5,-5,9,'#fff3b0')+C(0,-13,8,'#8a5a3b')],
 ['keks','Keks',C(0,0,16,'#d9a35b')+[[-6,-5],[6,-3],[-1,6],[7,7],[-8,5]].map(([a,b])=>C(a,b,2.4,'#5a3218',N)).join('')],
 ['donut','Donut',C(0,2,16,'#e0a15a')+P('M-14 0Q-14 -12 0 -12Q14 -12 14 0Q10 7 6 3Q0 9 -6 4Q-11 8 -14 0Z','#ff9fb8')+C(0,0,5,'#f7eee0')]
];
const cfIcon=k=>`<svg viewBox="-26 -26 52 52" aria-hidden="true"><g class="spr">${CF[k][2]}</g></svg>`;
function gCafe(l){
 const N=[4,6,8][l],nm=[6,9,11][l],lim=[0,100,120][l],hide=l===2;
 const menu=shuffle(CF.map((_,i)=>i)).slice(0,nm).sort((a,b)=>a-b);
 const guests=shuffle(Object.keys(CH)).slice(0,N);
 let n=0,tray=[],ord=[],ok=0,lock=false,peek=0;
 $('mb').innerHTML=head('cafe',l)+`<div class="hud2"><span id="hz">${lim?'Zeit: '+lim:'Ohne Zeit'}</span><span id="hn"></span></div>
  <div class="cafe"><div class="cguest"><div class="cpic" id="cPic"></div><div class="cbub" id="cBub"></div></div>
  <p class="cmsg" id="cMsg"></p><div class="ctray" id="cTray"></div>
  <div class="cmenu" id="cMenu">${menu.map(k=>`<button class="cbtn" data-k="${k}">${cfIcon(k)}<span>${CF[k][1]}</span></button>`).join('')}</div>
  <div class="row"><button class="btn alt" id="cClr">Tablett leeren</button><button class="btn go" id="cServe">Servieren</button></div></div>`;
 const showBub=()=>{$('cBub').innerHTML=ord.map(k=>cfIcon(k)).join('');$('cBub').dataset.o=ord.join(',');$('cBub').classList.remove('hid');
  if(hide){clearTimeout(peek);peek=setTimeout(()=>{const b=$('cBub');if(b){b.classList.add('hid');b.innerHTML='<b>?</b><small>Tipp hier zum Nochmal-Zeigen</small>'}},4200);G.timers.push(peek)}};
 const next=()=>{if(n>=N){finish(true,`Alle ${N} Gäste sind glücklich!`);return}
  const k=[[1,2],[2,3],[3,4]][l],cnt=k[0]+Math.floor(Math.random()*(k[1]-k[0]+1));
  ord=Array.from({length:cnt},()=>menu[Math.floor(Math.random()*menu.length)]).sort((a,b)=>a-b);tray=[];lock=false;
  $('cPic').innerHTML=mini('c',guests[n]);$('cPic').className='cpic in';showBub();drawTray();
  $('hn').textContent=`Gast ${n+1} / ${N}`;$('cMsg').textContent=hide?'Merk dir die Bestellung gut!':'Was möchte der Gast? Tipp es an.'};
 const drawTray=()=>{$('cTray').innerHTML=tray.length?tray.map((k,i)=>`<button class="cbtn sm" data-r="${i}" aria-label="${CF[k][1]} wieder runter">${cfIcon(k)}</button>`).join(''):'<span class="cempty">Tablett</span>'};
 $('mb').querySelector('.cafe').addEventListener('click',e=>{if(lock)return;const b=e.target.closest('button,#cBub');if(!b)return;
  if(b.id==='cBub'){if(hide&&b.classList.contains('hid')){showBub();snd('flip')}return}
  if(b.dataset.k!=null){if(tray.length>=6)return;tray.push(+b.dataset.k);snd('pop');drawTray()}
  else if(b.dataset.r!=null){tray.splice(+b.dataset.r,1);snd('flip');drawTray()}
  else if(b.id==='cClr'){tray=[];drawTray()}
  else if(b.id==='cServe'){if(!tray.length)return;const s=tray.slice().sort((a,b)=>a-b);
   if(s.join()===ord.join()){lock=true;ok++;n++;snd('coin');$('cMsg').textContent=['Danke, lecker!','Mmmh, super!','Genau richtig!','Vielen Dank!'][n%4];$('cPic').className='cpic happy';
    G.timers.push(setTimeout(next,900))}
   else{snd('bad');$('cMsg').textContent='Hmm, das habe ich nicht bestellt.';tray=[];drawTray();if(hide)showBub()}}
 });
 gTimer(lim,()=>finish(false,`Die Zeit ist um. ${ok} von ${N} Gästen bedient.`));
 next();
}

/* ---------- Melodie nachspielen ---------- */
function gMelodie(l){
 const goal=[4,6,8][l],sp=[720,560,430][l],tries=[99,2,1][l],F=[523.25,587.33,659.25,698.46,783.99,880],COL=['#e05a47','#f2853d','#f2d15c','#8cc96b','#4fa3e0','#9b7ad8'];
 let seq=[],pos=0,busy=true,left=tries;
 $('mb').innerHTML=head('melodie',l)+`<div class="hud2"><span id="hr"></span><span id="ht"></span></div><p class="mmsg" id="mMsg"></p>
  <div class="xylo" id="xy">${F.map((f,i)=>`<button class="xbar" data-i="${i}" style="--c:${COL[i]};--h:${100-i*9}%" aria-label="Ton ${i+1}"><i></i><i></i></button>`).join('')}</div>
  <div class="row"><button class="btn alt" id="mRep">Nochmal anhören</button></div>`;
 const bar=i=>$('xy').children[i];
 const hit=(i,d=.42)=>{gTone(F[i],d);const b=bar(i);b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),Math.min(300,sp*.6))};
 const info=()=>{$('hr').textContent=`Töne: ${seq.length} / ${goal}`;$('ht').textContent=tries<9?`Hilfen: ${left}`:'Ohne Fehler-Grenze'};
 const play=()=>{busy=true;pos=0;$('mMsg').textContent='Hör gut zu …';$('xy').classList.add('listen');
  seq.forEach((i,k)=>G.timers.push(setTimeout(()=>hit(i),500+k*sp)));
  G.timers.push(setTimeout(()=>{busy=false;$('xy').classList.remove('listen');$('mMsg').textContent='Jetzt du!'},500+seq.length*sp))};
 const grow=()=>{let i;do{i=Math.floor(Math.random()*6)}while(seq.length&&i===seq[seq.length-1]&&Math.random()<.6);seq.push(i)};
 for(let k=0;k<[2,3,3][l];k++)grow();G.mel=seq;
 $('xy').addEventListener('pointerdown',e=>{const b=e.target.closest('.xbar');if(!b)return;e.preventDefault();const i=+b.dataset.i;hit(i);if(busy)return;
  if(i!==seq[pos]){busy=true;
   if(left<=0){snd('bad');G.timers.push(setTimeout(()=>finish(false,`Du hast ${seq.length-1} Töne geschafft. Ziel waren ${goal}.`),500));return}
   if(tries<9)left--;info();$('mMsg').textContent='Fast! Hör nochmal genau hin.';G.timers.push(setTimeout(play,900));return}
  pos++;if(pos<seq.length)return;busy=true;
  if(seq.length>=goal){G.timers.push(setTimeout(()=>finish(true,`Alle ${goal} Töne richtig nachgespielt!`),500));return}
  $('mMsg').textContent='Super! Noch ein Ton dazu …';grow();info();G.timers.push(setTimeout(play,900))});
 $('mRep').onclick=()=>{if(busy)return;if(tries<9){if(left<=0){$('mMsg').textContent='Keine Hilfen mehr übrig.';return}left--;info()}play()};
 info();play();
}

/* ---------- Sternbilder ---------- */
const SB=[
 ['ein Haus',[[20,90],[20,48],[12,48],[50,14],[88,48],[80,48],[80,90]]],
 ['ein Herz',[[50,88],[18,58],[12,34],[26,18],[50,30],[74,18],[88,34],[82,58]]],
 ['ein Fisch',[[8,50],[28,30],[52,26],[72,40],[92,24],[86,50],[92,76],[72,60],[52,74],[28,70]]],
 ['ein Boot',[[10,64],[40,64],[48,10],[82,56],[56,64],[92,64],[78,88],[24,88]]],
 ['ein Stern',Array.from({length:10},(_,k)=>{const a=-Math.PI/2+k*Math.PI/5,r=k%2?18:44;return[Math.round(50+Math.cos(a)*r),Math.round(54+Math.sin(a)*r)]})],
 ['eine Rakete',[[50,6],[63,24],[64,58],[78,78],[63,74],[60,88],[40,88],[37,74],[22,78],[36,58],[37,24]]],
 ['eine Katze',[[22,42],[26,12],[42,28],[58,28],[74,12],[78,42],[80,62],[66,80],[50,86],[34,80],[20,62]]],
 ['eine Krone',[[14,80],[10,30],[30,52],[40,18],[50,46],[60,18],[70,52],[90,30],[86,80]]],
 ['ein Pilz',[[38,90],[38,60],[14,58],[10,44],[22,26],[40,14],[60,14],[78,26],[90,44],[86,58],[62,60],[62,90]]],
 ['ein Hase',[[34,92],[24,70],[28,50],[36,42],[30,8],[42,6],[46,38],[54,38],[58,6],[70,8],[64,42],[72,50],[76,70],[66,92]]],
 ['ein Schmetterling',[[50,30],[70,12],[88,22],[85,45],[62,52],[80,62],[78,85],[58,80],[50,60],[42,80],[22,85],[20,62],[38,52],[15,45],[12,22],[30,12]]]
];
function gSterne(l){
 const pool=[[0,1,2,3],[4,5,6,7],[8,9,10,2]][l],pics=shuffle(pool.slice()).slice(0,3),lim=[0,120,150][l],step=l===2?2:1;
 let pi=0,nx=0,lock=false;
 $('mb').innerHTML=head('sterne',l)+`<div class="hud2"><span id="hz">${lim?'Zeit: '+lim:'Ohne Zeit'}</span><span id="hn"></span></div><p class="mmsg" id="sMsg"></p>
  <svg class="sky2" id="sSky" viewBox="-6 -6 112 112" aria-label="Sternenhimmel"></svg>`;
 const bgSt=Array.from({length:40},(_,k)=>C(((k*37)%106-3).toFixed(0),((k*61)%106-3).toFixed(0),(.25+(k%3)*.2).toFixed(2),'#fff',`class="n" opacity="${(.3+(k%4)*.15).toFixed(2)}"`)).join('');
 const draw=()=>{const [name,pts]=SB[pics[pi]],done=nx>=pts.length;
  let s=bgSt;
  if(done)s+=`<path d="M${pts.map(p=>p.join(' ')).join('L')}Z" fill="#ffd23f" opacity=".28" class="n"/>`;
  for(let k=1;k<Math.min(nx,pts.length);k++)s+=`<line x1="${pts[k-1][0]}" y1="${pts[k-1][1]}" x2="${pts[k][0]}" y2="${pts[k][1]}" style="stroke:#fff3a0;stroke-width:1.2;stroke-linecap:round"/>`;
  if(done)s+=`<line x1="${pts[pts.length-1][0]}" y1="${pts[pts.length-1][1]}" x2="${pts[0][0]}" y2="${pts[0][1]}" style="stroke:#fff3a0;stroke-width:1.2;stroke-linecap:round"/>`;
  s+=pts.map((p,k)=>`<g class="sdot${k<nx?' got':''}${k===nx&&l===0?' nxt':''}" data-k="${k}"><circle cx="${p[0]}" cy="${p[1]}" r="6" fill="#fff" opacity="0"/><path d="${STAR(p[0],p[1],k<nx?3.2:2.6)}" fill="${k<nx?'#ffd23f':'#fff'}" class="n"/><text x="${p[0]+3.2}" y="${p[1]-2.6}" font-family="Fredoka" font-weight="700" font-size="4.4" fill="#cfe0ff" class="n">${(k+1)*step}</text></g>`).join('');
  $('sSky').innerHTML=s;$('hn').textContent=`Bild ${pi+1} / ${pics.length}`;
  if(!done)$('sMsg').textContent=nx?`Weiter mit ${(nx+1)*step}!`:`Fang bei ${step} an und tipp die Sterne der Reihe nach an.`};
 $('sSky').addEventListener('pointerdown',e=>{const g=e.target.closest('.sdot');if(!g||lock)return;e.preventDefault();const k=+g.dataset.k,pts=SB[pics[pi]][1];
  if(k!==nx){if(k>nx){snd('bad');g.classList.add('shake');setTimeout(()=>g.classList.remove('shake'),400)}return}
  nx++;gTone(520+nx*40,.25,'sine',.2);draw();
  if(nx>=pts.length){lock=true;snd('ok');$('sMsg').textContent=`Das ist ${SB[pics[pi]][0]}!`;
   G.timers.push(setTimeout(()=>{pi++;nx=0;lock=false;if(pi>=pics.length){finish(true,'Alle Sternbilder gefunden!');return}draw()},1500))}});
 gTimer(lim,()=>finish(false,`Die Zeit ist um. ${pi} von ${pics.length} Bildern geschafft.`));
 draw();
}

/* ---------- Tierpflege ---------- */
const TN={hunger:['Hunger','futter'],durst:['Durst','wasser'],spiel:['Langeweile','ball'],muede:['Müde','kissen'],fell:['Zerzaust','buerste'],dreck:['Dreckig','seife']};
const TTOOL=[['futter','Futter'],['wasser','Wasser'],['ball','Ball'],['kissen','Kissen'],['buerste','Bürste'],['seife','Seife'],['dusche','Dusche']];
const TIC={
 futter:E(0,6,17,8,'#e05a47')+E(0,1,14,5,'#8a5a3b')+C(-5,-1,3,'#a8764a',N)+C(4,-2,3,'#a8764a',N),
 wasser:E(0,6,17,8,'#4fa3e0')+E(0,2,13,4,'#bfe6ff',N),
 ball:C(0,0,14,'#f2d15c')+P('M-14 0Q0 -8 14 0M-10 10Q0 2 10 10','none','style="fill:none;stroke:#e05a47;stroke-width:3"'),
 kissen:R(-17,-9,34,20,'#c9a8f2',9)+C(0,1,3,'#9b7ad8',N),
 buerste:R(-16,-4,24,12,'#c08a52',4)+R(8,-2,12,6,'#c08a52',3)+CL('M-13 8v6M-8 8v6M-3 8v6M2 8v6','#3b2622',2),
 seife:R(-14,-7,28,16,'#ffc9d6',7)+C(10,-12,4,'#fff')+C(16,-6,3,'#fff'),
 dusche:CL('M-12 -14Q6 -18 6 -4','#9aa3ad',4)+E(6,-2,9,4,'#9aa3ad')+CL('M0 4l-3 8M6 4v9M12 4l3 8','#4fa3e0',2.5)
};
const tIcon=k=>`<svg viewBox="-22 -22 44 44" aria-hidden="true"><g class="spr">${TIC[k]}</g></svg>`;
function gTiere(l){
 const NP=[1,2,3][l],NN=[3,4,5][l],lim=[0,150,180][l];
 const kinds=shuffle(['hund','katze','hase','welpe','hamster'].filter(k=>ITEM[k])).slice(0,NP);
 const pets=kinds.map(k=>{const base=['hunger','durst','spiel','muede'],ex=l>=1?['fell']:[],ex2=l>=2?['dreck']:[];
  const need=shuffle(base.slice()).slice(0,NN-ex.length-ex2.length).concat(ex,ex2);return{k,need:shuffle(need),foam:0,rub:0,happy:0}});
 let pi=0,tool=null,lock=false;
 $('mb').innerHTML=head('tiere',l)+`<div class="hud2"><span id="hz">${lim?'Zeit: '+lim:'Ohne Zeit'}</span><span id="hn"></span></div><p class="mmsg" id="tMsg"></p>
  <svg class="tst" id="tSt" viewBox="-200 -250 400 270"></svg><div class="krow" id="tTo">${TTOOL.map(([k,n])=>`<button class="kbtn" data-t="${k}">${tIcon(k)}<span>${n}</span></button>`).join('')}</div>`;
 const P0=()=>pets[pi],it=()=>ITEM[P0().k];G.tneed=()=>pets[pi]?pets[pi].need.slice():null;
 const draw=(fx='')=>{const p=P0(),I=it(),sc=Math.min(300/I.w,210/I.h,1.6);
  let s=E(0,8,130,14,'#3b2622','class="n" opacity=".12"')+`<g class="spr tpet${p.happy?' hop':''}" transform="scale(${sc.toFixed(3)})">${I.svg}</g>`;
  const h=I.h*sc,w=I.w*sc;
  if(p.need.includes('dreck')&&p.foam<1)s+=[[-.25,.45],[.2,.3],[0,.62],[.3,.55]].map(([a,b],k)=>E((a*w).toFixed(0),(-b*h).toFixed(0),14-k,9,'#8a6a3e',`class="n" opacity=".85"`)).join('');
  if(p.foam>0)s+=Array.from({length:Math.round(p.foam*14)},(_,k)=>C((((k*53)%100-50)/100*w).toFixed(0),(-((k*37)%80+10)/100*h).toFixed(0),6+(k%3)*3,'#fff','opacity=".92"')).join('');
  if(p.need.includes('fell'))s+=[[-.3,.7],[.25,.75],[.05,.5]].map(([a,b])=>CL(`M${(a*w).toFixed(0)} ${(-b*h).toFixed(0)}l-6 -12m10 12l2 -13m6 13l8 -10`,'#3b2622',2.5)).join('');
  const nd=p.need.map(n=>n==='dreck'&&p.foam>=1?'dusche':TN[n][1]);
  s+=nd.length?`<g transform="translate(${Math.min(120,w*.45).toFixed(0)} ${(-h-10).toFixed(0)})">${E(0,0,18+nd.length*20,28,'#fff')+nd.map((k,i)=>`<g transform="translate(${(i-(nd.length-1)/2)*38} 0) scale(.8)"><g class="spr">${TIC[k]}</g></g>`).join('')}</g>`:'';
  s+=fx;$('tSt').innerHTML=s;$('hn').textContent=`Tier ${pi+1} / ${NP}`};
 const msg=t=>{$('tMsg').textContent=t};
 const doneNeed=n=>{const p=P0();p.need=p.need.filter(x=>x!==n);snd('ok');
  if(!p.need.length){p.happy=1;lock=true;draw(`<g class="spr">${[[-60,-200],[0,-230],[60,-200]].map(([x,y])=>P(HEART(x,y,12),'#ff6f91')).join('')}</g>`);msg('Juhu, jetzt geht es mir richtig gut!');
   G.timers.push(setTimeout(()=>{pi++;lock=false;if(pi>=NP){finish(true,NP>1?'Alle Tiere sind glücklich!':'Das Tier ist glücklich!');return}tool=null;sel2();draw();msg('Das nächste Tier braucht dich!')},1500));return}
  draw()};
 const sel2=()=>$('tTo').querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===tool));
 $('tTo').onclick=e=>{const b=e.target.closest('[data-t]');if(!b)return;tool=b.dataset.t;sel2();snd('pop');
  msg({futter:'Tipp auf das Tier zum Füttern.',wasser:'Tipp auf das Tier, dann trinkt es.',ball:'Tipp auf das Tier zum Spielen.',kissen:'Tipp auf das Tier, dann kann es schlafen.',buerste:'Bürste das Fell: wisch mit dem Finger über das Tier.',seife:'Reib das Tier mit Seife ein: wisch hin und her.',dusche:'Spül den Schaum ab: wisch über das Tier.'}[tool])};
 const sv=$('tSt'),at=e=>{const m=sv.getScreenCTM().inverse();return new DOMPoint(e.clientX,e.clientY).matrixTransform(m)};let last=null;
 const onPet=p=>{const I=it(),sc=Math.min(300/I.w,210/I.h,1.6);return Math.abs(p.x)<Math.max(90,I.w*sc*.6)&&p.y<20&&p.y>-Math.max(140,I.h*sc)-30};
 sv.onpointerdown=e=>{if(lock||!tool)return;const p=at(e);if(!onPet(p))return;try{sv.setPointerCapture(e.pointerId)}catch(_){}
  const P1=P0(),tap={futter:'hunger',wasser:'durst',ball:'spiel',kissen:'muede'}[tool];
  if(tap){if(P1.need.includes(tap)){doneNeed(tap);msg({hunger:'Mmmh, lecker!',durst:'Ahh, das tut gut!',spiel:'Hui, das macht Spaß!',muede:'Ein kurzes Nickerchen …'}[tap])}else{snd('bad');msg('Das braucht es gerade nicht.')}return}
  if(tool==='buerste'&&!P1.need.includes('fell')){snd('bad');msg('Das Fell ist schon schön glatt.');return}
  if(tool==='seife'&&!(P1.need.includes('dreck')&&P1.foam<1)){snd('bad');msg(P1.foam>=1?'Jetzt die Dusche!':'Das Tier ist schon sauber.');return}
  if(tool==='dusche'&&!(P1.need.includes('dreck')&&P1.foam>=1)){snd('bad');msg(P1.need.includes('dreck')?'Erst einseifen!':'Das Tier ist schon sauber.');return}
  last=p};
 sv.onpointermove=e=>{if(!last||lock)return;const p=at(e),d=Math.hypot(p.x-last.x,p.y-last.y);if(d<3)return;last=p;if(!onPet(p))return;const P1=P0();
  if(tool==='seife'){P1.foam=Math.min(1,P1.foam+d/900);if(Math.random()<.2)gTone(900+Math.random()*400,.08,'sine',.06);draw();if(P1.foam>=1){snd('ok');msg('Schön eingeseift! Jetzt die Dusche.');last=null}}
  else if(tool==='dusche'){P1.rub+=d/800;const left=Math.max(0,1-P1.rub);draw(Array.from({length:6},(_,k)=>CL(`M${(p.x+(k-3)*8).toFixed(0)} ${(p.y-30).toFixed(0)}l-2 12`,'#4fa3e0',2.5)).join(''));
   if(left<=0){P1.foam=0;P1.rub=0;last=null;doneNeed('dreck');msg('Blitzsauber!')}}
  else if(tool==='buerste'){P1.rub+=d/700;if(P1.rub>=1){P1.rub=0;last=null;doneNeed('fell');msg('Das Fell glänzt!')}}};
 sv.onpointerup=sv.onpointercancel=()=>{last=null};
 gTimer(lim,()=>finish(false,`Die Zeit ist um. ${pi} von ${NP} Tieren versorgt.`));
 draw();msg('Schau in die Denkblase: Was braucht das Tier? Such unten das Richtige aus.');
}
