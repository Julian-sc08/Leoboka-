/* Minispiele: Sterne verdienen */
const FN={mem1:'Memory leicht',mem2:'Memory mittel',mem3:'Memory schwer',star1:'Sternenfang leicht',star2:'Sternenfang mittel',star3:'Sternenfang schwer',math1:'Rechenblitz leicht',math2:'Rechenblitz mittel',math3:'Rechenblitz schwer'};
const RW=[25,60,150];
const GM=[
 {id:'mem',name:'Memory',desc:'Dreh Karten um und finde alle Paare.',lv:['6 Paare, ohne Zeit','8 Paare in 90 Sekunden','12 Paare in 100 Sekunden']},
 {id:'star',name:'Sternenfang',desc:'Tippe die Sterne an, bevor sie verschwinden. 30 Sekunden.',lv:['15 Sterne fangen','25 Sterne, schneller','32 Sterne, Donnerwolken meiden']},
 {id:'math',name:'Rechenblitz',desc:'10 Aufgaben. Mindestens 8 richtig, bevor die Zeit um ist.',lv:['Plus und Minus bis 10','Plus und Minus bis 50','Mal-Aufgaben und bis 100']}
];
const all3=l=>['mem','star','math'].map(g=>g+l);
const GFN={mem:gMem,star:gStar,math:gMath};
const gameCard=g=>`<div class="game"><h3>${g.name}</h3><p>${g.desc}${g.room&&typeof GROOM!=='undefined'&&GROOM[g.room]?` <small class="gwhere">Auch ${GROOM[g.room]} zu finden.</small>`:''}</p><div class="lv">${g.lv.map((l,k)=>`<button class="btn${S.flags[g.id+(k+1)]?' done':''}" data-g="${g.id}" data-l="${k}"><span style="display:flex;gap:4px;align-items:center">${['Leicht','Mittel','Schwer'][k]} · ${starIcon}${RW[k]}</span><small>${l}${S.flags[g.id+(k+1)]?' · geschafft':''}</small></button>`).join('')}</div></div>`;
function openGames(){
 stopGame();
 openModal(`<h2>Spiele</h2><p>Gewinne Sterne. Schwere Stufen bringen mehr und schalten die tollsten Sachen frei.</p><div class="games">${GM.map(gameCard).join('')}</div>`);
 $('mb').querySelector('.games').addEventListener('click',e=>{const b=e.target.closest('button[data-g]');if(!b)return;startGame(b.dataset.g,+b.dataset.l)});
}
function startGame(g,l){stopGame();G={g,l,timers:[]};const gm=GM.find(x=>x.id===g);$('mb').onclick=null;$('card').classList.toggle('wide',!!(gm&&gm.wide));$('card').scrollTop=0;GFN[g](l)}
function finish(won,text,pic=''){
 if(!G)return;const {g,l}=G;stopGame();
 const rw=won?RW[l]:5;
 if(won){const first=!S.flags[g+(l+1)];S.flags[g+(l+1)]=true;S.stats.wins++;snd('coin');if(first)text+=' Neue Sachen könnten jetzt frei sein!'}else snd('bad');
 addCoins(rw);
 const gm=GM.find(x=>x.id===g);
 $('mb').innerHTML=`<div class="res"><h2>${won?'Super gemacht!':'Fast!'}</h2>${pic}<p>${text}</p><div class="big">+${rw} ${starIcon}</div>
  <div class="row"><button class="btn go" id="again">Nochmal</button><button class="btn alt" id="back">Andere Spiele</button><button class="btn alt" id="home">Zurück zum Spielen</button></div></div>`;
 $('again').onclick=()=>startGame(g,l);$('back').onclick=openGames;$('home').onclick=closeModal;
 if(typeof drawSpots==='function')drawSpots();
}
const head=(g,l)=>`<h2>${GM.find(x=>x.id===g).name} · ${['Leicht','Mittel','Schwer'][l]}</h2>`;

/* Memory */
function gMem(l){
 const pairs=[6,8,12][l],cols=[4,4,6][l],lim=[0,90,100][l];
 const pool=IT.map(a=>a[0]).filter(id=>!ITEM[id].flat&&!ITEM[id].hang).sort(()=>Math.random()-.5).slice(0,pairs);
 const cards=[...pool,...pool].sort(()=>Math.random()-.5);
 $('mb').innerHTML=head('mem',l)+`<div class="hud2"><span id="hz">${lim?'Zeit: '+lim:'Ohne Zeit'}</span><span id="hp">Paare: 0 / ${pairs}</span></div><div class="mem" style="grid-template-columns:repeat(${cols},minmax(0,1fr));max-width:${cols*96}px;margin:auto">${cards.map((id,i)=>`<button class="mc back" data-i="${i}" aria-label="Karte">${mini('i',id)}</button>`).join('')}</div>`;
 let open=[],found=0,busy=false,t=lim;
 if(lim)G.timers.push(setInterval(()=>{t--;$('hz').textContent='Zeit: '+t;if(t<=0)finish(false,`Du hast ${found} von ${pairs} Paaren gefunden.`)},1000));
 $('mb').querySelector('.mem').addEventListener('click',e=>{
  const b=e.target.closest('.mc');if(!b||busy||!b.classList.contains('back'))return;
  b.classList.remove('back');b.classList.add('open');open.push(b);snd('flip');
  if(open.length<2)return;
  const[a,c]=open;open=[];
  if(cards[a.dataset.i]===cards[c.dataset.i]){a.className=c.className='mc ok';found++;$('hp').textContent=`Paare: ${found} / ${pairs}`;snd('ok');
   if(found===pairs){const g=G;g.timers.push(setTimeout(()=>{if(G===g)finish(true,lim?`Alle Paare mit ${t} Sekunden übrig!`:'Alle Paare gefunden!')},500))}}
  else{busy=true;G.timers.push(setTimeout(()=>{a.className=c.className='mc back';busy=false},750))}
 });
}
/* Sternenfang */
function gStar(l){
 const goal=[15,25,32][l],every=[900,700,560][l],life=[1700,1150,900][l],bad=[0,0,.25][l];
 let score=0,t=30;
 $('mb').innerHTML=head('star',l)+`<div class="hud2"><span id="hz">Zeit: 30</span><span id="hs">Sterne: 0 / ${goal}</span></div><div id="sky"></div>${bad?'<p>Vorsicht: Donnerwolken kosten 2 Sterne!</p>':''}`;
 const sky=$('sky'),cloud=`<svg viewBox="-60 -50 120 100" class="spr"><g>${E(-20,0,32,24,'#6c757d')+E(20,-6,36,28,'#6c757d')+E(0,10,48,22,'#6c757d')+P('M-6 24L-18 50L0 40L-8 62','none','stroke="#ffd23f" stroke-width="7"')}</g></svg>`;
 const star=`<svg viewBox="-60 -60 120 120" class="spr"><path d="${STAR(0,0,52)}" fill="#ffd23f"/>${C(-14,-4,5,'#1b1b1b',N)+C(14,-4,5,'#1b1b1b',N)+L('M-10 12Q0 20 10 12',4)}</svg>`;
 const spawn=()=>{const isBad=Math.random()<bad,el=document.createElement('button');el.className='fs';el.setAttribute('aria-label',isBad?'Wolke':'Stern');
  el.style.left=(10+Math.random()*80)+'%';el.style.top=(12+Math.random()*76)+'%';el.innerHTML=isBad?cloud:star;
  el.addEventListener('pointerdown',ev=>{ev.preventDefault();if(!el.isConnected)return;el.remove();if(isBad){score=Math.max(0,score-2);snd('bad')}else{score++;snd('pop')}$('hs').textContent=`Sterne: ${score} / ${goal}`});
  sky.appendChild(el);G.timers.push(setTimeout(()=>el.remove(),life*(isBad?1.4:1)))};
 spawn();G.timers.push(setInterval(spawn,every));
 G.timers.push(setInterval(()=>{t--;$('hz').textContent='Zeit: '+t;if(t<=0)finish(score>=goal,`Du hast ${score} Sterne gefangen. Ziel waren ${goal}.`)},1000));
}
/* Rechenblitz */
function gMath(l){
 const lim=[90,75,60][l],ri=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
 const gen=()=>{let a,b,op;
  if(l===0){op=Math.random()<.6?'+':'−';if(op==='+'){a=ri(0,10);b=ri(0,10-a)}else{a=ri(1,10);b=ri(0,a)}}
  else if(l===1){op=Math.random()<.5?'+':'−';if(op==='+'){a=ri(5,40);b=ri(2,50-a)}else{a=ri(10,50);b=ri(2,a)}}
  else{const r=Math.random();if(r<.5){op='×';a=ri(2,10);b=ri(2,10)}else if(r<.75){op='+';a=ri(15,70);b=ri(5,100-a)}else{op='−';a=ri(30,100);b=ri(5,a)}}
  const v=op==='+'?a+b:op==='−'?a-b:a*b,opts=new Set([v]);
  while(opts.size<4){const w=v+ri(-(l?10:3),l?10:3);if(w>=0&&w!==v)opts.add(w)}
  return{q:`${a} ${op} ${b}`,v,opts:[...opts].sort(()=>Math.random()-.5)}};
 let n=0,right=0,t=lim,cur,lock=false;
 $('mb').innerHTML=head('math',l)+`<div class="hud2"><span id="hz">Zeit: ${lim}</span><span id="hn"></span></div><div class="q" id="q"></div><div class="ans" id="ans"></div>`;
 const next=()=>{if(n>=10){finish(right>=8,`${right} von 10 richtig.`);return}cur=gen();lock=false;$('hn').textContent=`Aufgabe ${n+1} / 10 · richtig: ${right}`;$('q').textContent=cur.q+' = ?';$('ans').innerHTML=cur.opts.map(o=>`<button class="btn alt" data-v="${o}">${o}</button>`).join('')};
 $('ans').addEventListener('click',e=>{const b=e.target.closest('button');if(!b||lock)return;lock=true;n++;
  if(+b.dataset.v===cur.v){right++;b.classList.add('right');snd('ok');G.timers.push(setTimeout(next,350))}
  else{b.classList.add('wrong');snd('bad');$('ans').querySelector(`[data-v="${cur.v}"]`).classList.add('right');G.timers.push(setTimeout(next,1000))}});
 G.timers.push(setInterval(()=>{t--;$('hz').textContent='Zeit: '+t;if(t<=0)finish(false,`Die Zeit ist um. ${right} von 10 richtig.`)},1000));
 next();
}

