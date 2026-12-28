/* Aufgaben: über 200 Stück in Gruppen. Jede Aufgabe: [Kennung, Name, Stand → [geschafft, Ziel], Sterne, Gruppe]
   Unordnung pro Etage (MESS) und Sachen, die früher fest gemalt waren (ADD); Gruppen wie 'schuhe' zählen extra */
const messF=k=>messN(k)+(ADD[k]||[]).filter(r=>r[6]===1).length;
const messG=g=>Object.values(ADD).reduce((a,l)=>a+l.filter(r=>r[6]===g).length,0);
const tidyT=(id,name,k,n)=>[id,name,s=>[Math.min((s.tidy||{})[k]||0,messF(k)),messF(k)],n,'haus',s=>messDa(s,k)];
const tidyG=(id,name,g,n)=>[id,name,s=>[Math.min((s.tidy||{})[g]||0,messG(g)),messG(g)],n,'haus',s=>!!s.flags['add1:haus:eg']];
const TCAT=[['alle','Alle'],['haus','Einrichten'],['stil','Verschönern'],['spiele','Spiele'],['leben','Leben'],['figuren','Figuren'],['laden','Einkaufen'],['orte','Orte']];
const flagN=(s,p)=>Object.keys(s.flags).filter(k=>k.startsWith(p)).length,flagT=(id,name,f,n,c)=>[id,name,s=>[s.flags[f]?1:0,1],n,c],statT=(id,name,k,z,n,c)=>[id,name,s=>[s.stats[k]||0,z],n,c];
const lvls=s=>GM.reduce((a,g)=>a+[1,2,3].filter(k=>s.flags[g.id+k]).length,0);
const TASKS=[
 statT('lb1','Leg jemandem eine Gesichtsmaske auf, wenn Pickel da sind','maske',1,20,'leben'),
 statT('lb2','Rasier einen Bart ab','rasur',1,20,'leben'),
 statT('lb3','Lass eine müde Figur im Bett ausschlafen','schlaf',1,20,'leben'),
 statT('lb4','Gib einer hungrigen oder durstigen Figur etwas','satt',1,20,'leben'),
 statT('lb5','Mach eine schmutzige Figur wieder sauber','bad',1,20,'leben'),
 statT('lb6','Bürste zerzauste Haare','haare',1,20,'leben'),
 statT('lb7','Zieh 5 Kleidungsstücke direkt auf Figuren','angez',5,30,'leben'),
 statT('lb8','Mach 3 Packungen auf','auspack',3,30,'leben'),
 statT('lb9','Leg eine Katze oder einen Hund auf einen Schlafplatz','nickerchen',1,20,'leben'),
 statT('lb10','Lass 15 Mal jemanden etwas essen','gegessen',15,60,'leben'),
 statT('lb11','Lass 15 Mal jemanden etwas trinken','getrunken',15,60,'leben'),
 statT('lb12','Putz jemandem die Zähne','zahn',1,20,'leben'),
 statT('lb13','Kümmere dich 10 Mal um jemanden','pflege',10,60,'leben'),
 statT('lb15','Lass Katzen oder Hunde 5 Mal aus dem Napf fressen','futter',5,30,'leben'),
 statT('lb14','Kümmere dich 50 Mal um jemanden','pflege',50,200,'leben'),
 ['t1','Stelle 3 Sachen auf',s=>[s.stats.placed,3],20,'haus'],
 tidyT('a1','Räum das Wohnzimmer auf','haus:eg',30),
 tidyG('a6','Stell die Schuhe im Flur ins Schuhregal','schuhe',30),
 ['t2','Zieh jemanden neu an',s=>[s.stats.dressed,1],20,'figuren'],
 ['t14','Tausche 3 Sachen gegen andere aus',s=>[s.stats.swapped,3],20,'haus'],
 ['t3','Hol dir etwas Neues',s=>[s.stats.bought,1],20,'laden'],
 ['t16','Kauf 5 Sachen im Supermarkt',s=>[s.stats.shop||0,5],30,'laden'],
 tidyT('a2','Räum das Kinderzimmer auf','haus:og1',40),
 tidyT('a3','Räum das Spielzimmer auf','haus:og2',40),
 tidyT('a4','Bring die Wäsche im Keller in den Wäschekorb','haus:keller',40),
 tidyT('a5','Räum das Klassenzimmer auf','schule:eg',50),
 tidyT('a7','Räum die Umkleide im Modeladen auf','laden:og1',30),
 ['t4','Gewinne ein Spiel',s=>[s.stats.wins,1],20,'spiele'],
 ['t5','Habe 6 Figuren',s=>[s.own.c.length,6],60,'figuren'],
 ['t6','Stelle 20 Sachen in eine Etage',s=>[Math.max(0,...Object.values(s.scenes).map(a=>a.filter(o=>o.r[0]!=='@').length)),20],60,'haus'],
 ['t15','Tausche 20 Sachen gegen andere aus',s=>[s.stats.swapped,20],80,'haus'],
 ['t7','Memory, Sternenfang und Rechenblitz auf Leicht geschafft',s=>[all3(1).filter(f=>s.flags[f]).length,3],60,'spiele'],
 ['t8','Gewinne 10 Spiele',s=>[s.stats.wins,10],100,'spiele'],
 ['t9','Memory, Sternenfang und Rechenblitz auf Mittel geschafft',s=>[all3(2).filter(f=>s.flags[f]).length,3],150,'spiele'],
 ['t10','Habe 5 Etagen offen',s=>[s.own.f.length,5],100,'orte'],
 ['t11','Kauf 25 Sachen',s=>[s.stats.bought,25],250,'laden'],
 ['t12','Memory, Sternenfang und Rechenblitz auf Schwer geschafft',s=>[all3(3).filter(f=>s.flags[f]).length,3],400,'spiele'],
 ['t13','Alle Häuser offen',s=>[s.own.b.filter(b=>!b.startsWith('wh_')).length,BUILD.filter(b=>!b.woche).length],500,'orte'],
 /* Einrichten */
 ...[[25,40],[75,80],[200,150]].map(([z,n])=>statT('hp'+z,`Stelle ${z} Sachen auf`,'placed',z,n,'haus')),
 statT('hs60','Tausche 60 Sachen gegen andere aus','swapped',60,150,'haus'),
 ...[[10,30],[25,60],[60,120],[120,300]].map(([z,n])=>['hd'+z,`Stelle ${z} verschiedene Dinge auf`,s=>[flagN(s,'pl:'),z],n,'haus']),
 ...[[10,30],[30,80],[60,150]].map(([z,n])=>statT('ht'+z,`Räum ${z} Sachen auf`,'tidied',z,n,'haus')),
 ...[['bett','ein Bett',15],['tisch','einen Tisch',15],['stuhl','einen Stuhl',15],['teppich','einen Teppich',15],['lampe','eine Stehlampe',15],['spiegel','einen Spiegel',20],['uhr','eine Wanduhr',20],['regal','ein Regal',20],['kuehlschrank','einen Kühlschrank',20],['herd','einen Herd',20],['badewanne','eine Badewanne',20],['waschmaschine','eine Waschmaschine',20],['tv','einen Fernseher',25],['klavier','ein Klavier',40],['gitarre','eine Gitarre',25],['aquarium','ein Aquarium',30],['katze','eine Katze',25],['hund','einen Hund',25],['hase','einen Hasen',25],['pony','ein Zauberpony',60],['papagei','einen Papagei',30],['teddy','einen Teddy',15],['truhe','eine Schatztruhe',30],['disco','eine Discokugel',40],['teleskop','ein Teleskop',40],['baum','einen Baum',20],['blumen','Blumen',15],['zelt','ein Zelt',30],['lagerfeuer','ein Lagerfeuer',30],['schaukel','eine Schaukel',30],['schneemann','einen Schneemann',30],['torte','eine Torte',20],['pizza','eine Pizza',15],['eis','ein Eis',15]].filter(f=>FAM[f[0]]).map(([f,n,c])=>flagT('hf_'+f,`Stell ${n} auf`,'pl:'+f,c,'haus')),
 /* Verschönern */
 ...MU.DZ.map(([d,n])=>flagT('sd_'+d,`Gib einer Sache das Design „${n}“`,'dz:'+d,20,'stil')),
 ['sdall','Probier alle Designs aus',s=>[flagN(s,'dz:'),MU.DZ.length],200,'stil'],
 flagT('sfa','Färb eine Sache um','farbe',15,'stil'),flagT('sfo','Gib einer Sache eine andere Form','form',20,'stil'),
 ...FEN.FO.slice(1).map((n,k)=>flagT('sw'+(k+1),`Gib einem Fenster die Form „${n}“`,'fen:'+(k+1),20,'stil')),
 ...[[3,30],[10,80],[25,200]].map(([z,n])=>['swn'+z,`Verschönere ${z} Fenster`,s=>[Object.keys(s.fix).filter(k=>/fenster|seite/.test(k)).length,z],n,'stil']),
 ...Object.entries(WPAP).map(([k,[n,p]])=>flagT('st_'+k,`Kleb die Tapete „${n}“ an eine Wand`,'wp:'+k,15+p,'stil')),
 ...[[1,15],[5,50],[15,120],[30,300]].map(([z,n])=>['sr'+z,z===1?'Gestalte Wand oder Boden in einem Raum neu':`Gestalte Wand oder Boden in ${z} Räumen neu`,s=>[Object.keys(s.wand).length,z],n,'stil']),
 ...[[5,40],[12,100]].map(([z,n])=>['sb'+z,`Probier ${z} verschiedene Böden aus`,s=>[flagN(s,'fl:'),z],n,'stil']),
 ...[[1,15],[5,40],[20,120]].map(([z,n])=>['sp'+z,z===1?'Tausch ein Bild an der Wand aus':`Tausch ${z} Bilder an den Wänden aus`,s=>[Object.keys(s.pics).length,z],n,'stil']),
 ['stf','Mal etwas auf eine Tafel',s=>[Object.keys(s.tafel||{}).length,1],20,'stil'],
 /* Spiele */
 ...[[25,150],[50,250],[100,400],[200,700]].map(([z,n])=>statT('gw'+z,`Gewinne ${z} Spiele`,'wins',z,n,'spiele')),
 ...[[5,40],[15,80],[30,150],[60,300],[100,500],[150,1500]].map(([z,n])=>['gl'+z,`Schaff ${z} verschiedene Stufen`,s=>[lvls(s),z],n,'spiele']),
 ...[[10,60],[25,150],[50,300]].map(([z,n])=>['gv'+z,`Gewinne ${z} verschiedene Spiele`,s=>[GM.filter(g=>s.flags[g.id+1]||s.flags[g.id+2]||s.flags[g.id+3]).length,z],n,'spiele']),
 ...GCAT.slice(1).map(([c,n])=>['gc_'+c,`Schaff alle Spiele der Gruppe „${n}“ auf Leicht`,s=>{const l=GM.filter(g=>g.cat===c);return[l.filter(g=>s.flags[g.id+1]).length,l.length]},150,'spiele']),
 ...GM.map(g=>['g3_'+g.id,`Alle drei Stufen bei „${g.name}“`,s=>[[1,2,3].filter(k=>s.flags[g.id+k]).length,3],60,'spiele']),
 ...[[1,20],[5,60],[20,150]].map(([z,n])=>statT('gk'+z,z===1?'Back einen Kuchen':`Back ${z} Kuchen`,'cakes',z,n,'spiele')),
 /* Figuren */
 ...[[5,30],[20,80],[50,150]].map(([z,n])=>statT('fd'+z,`Zieh ${z}-mal jemanden um`,'dressed',z,n,'figuren')),
 ['fc10','Habe 10 Figuren',s=>[s.own.c.length,10],150,'figuren'],['fcall','Habe alle Figuren',s=>[s.own.c.length,Object.keys(CH).length],500,'figuren'],
 ...[[1,15],[10,50]].map(([z,n])=>statT('fs'+z,z===1?'Setz eine Figur auf einen Stuhl oder ein Sofa':'Setz 10-mal eine Figur hin','sit',z,n,'figuren')),
 ...[[1,15],[10,50]].map(([z,n])=>statT('fh'+z,z===1?'Gib einer Figur etwas in die Hand':'Gib 10-mal einer Figur etwas in die Hand','hold',z,n,'figuren')),
 ...[[4,30],[8,80]].map(([z,n])=>['fp'+z,`Bring ${z} Figuren auf eine Etage`,s=>[Math.max(0,...Object.values(s.scenes).map(a=>a.filter(o=>o.k==='c').length)),z],n,'figuren']),
 /* Einkaufszentrum */
 ...(()=>{const M=GM.filter(g=>(g.room||'').startsWith('m_')),hat=(k,t,re,z,n)=>[k,t,s=>[s.own.i.filter(i=>re.test(i)).length,z],n,'laden'];return[
  ['mc0','Schalte das Einkaufszentrum frei',s=>[s.own.b.includes('mall')?1:0,1],50,'laden'],['mc1','Schalte alle 5 Etagen im Einkaufszentrum frei',s=>[s.own.f.filter(f=>f.startsWith('mall:')).length,5],200,'laden'],
  hat('mc2','Kauf 3 Handtaschen',/^ml_tasche/,3,60),hat('mc3','Kauf 5 krasse Klamotten',/^ml_(kleid|hose)/,5,100),hat('mc4','Kauf ein Handy oder andere Technik',/^ml_technik/,1,50),hat('mc5','Kauf 5 Sachen im Beauty-Laden',/^ml_makeup/,5,70),hat('mc6','Probier 6 Sorten Cookies',/^ml_keks/,6,40),hat('mc7','Kauf 4 Bücher in der Bücherhöhle',/^ml_buch/,4,50),
  ['mc8','Gewinne 6 Spiele im Einkaufszentrum',s=>[M.filter(g=>[1,2,3].some(k=>s.flags[g.id+k])).length,6],120,'spiele'],['mc9',`Gewinne alle ${M.length} Spiele im Einkaufszentrum`,s=>[M.filter(g=>[1,2,3].some(k=>s.flags[g.id+k])).length,M.length],300,'spiele'],statT('md1','Mach ein Foto in der Fotobox','fotos',1,20,'laden'),statT('md2','Mach 10 Fotos in der Fotobox','fotos',10,80,'laden'),statT('md3','Wünsch dir 3-mal etwas am Brunnen','wunsch',3,25,'laden'),statT('md4','Lass 3 Figuren über den Laufsteg gehen','laufsteg',3,40,'laden'),statT('md5','Rutsch 3-mal die Wasserrutsche hinunter','gerutscht',3,30,'laden'),statT('md6','Lies 5 Bücher zu Ende','gelesen',5,60,'laden'),statT('md7','Bestell 5-mal etwas zu essen oder zu trinken','bestellt',5,30,'laden'),['md8','Gewinne alle drei Spielautomaten',s=>[['rakete','froschi','drache'].filter(g=>[1,2,3].some(k=>s.flags[g+k])).length,3],90,'spiele']]})(),
 /* Einkaufen */
 ...[[15,50],[40,120],[100,300]].map(([z,n])=>statT('ls'+z,`Kauf ${z} Sachen im Supermarkt`,'shop',z,n,'laden')),
 ...[[1,15],[10,60],[50,250],[150,600]].map(([z,n])=>statT('ma'+z,`Löse ${z===1?'eine Mathe-Aufgabe':z+' Mathe-Aufgaben'}`,'mathe',z,n,'knobeln')),
 ...[[1,15],[10,60],[50,250],[150,600]].map(([z,n])=>statT('en'+z,`Löse ${z===1?'eine Englisch-Aufgabe':z+' Englisch-Aufgaben'}`,'englisch',z,n,'knobeln')),
 ...[[1,20],[5,50],[25,200],[100,600]].map(([z,n])=>statT('kp'+z,z===1?'Öffne eine Kapsel im Automaten':`Öffne ${z} Kapseln im Automaten`,'kapsel',z,n,'laden')),
 ...[[1,100],[4,300],[12,900]].map(([z,n])=>[`wh${z}`,z===1?'Hol dir ein Haus der Woche':`Habe ${z} Wochenhäuser`,s=>[s.own.b.filter(b=>b.startsWith('wh_')).length,z],n,'orte']),
 statT('fv5','Kauf 5 neue Farben oder Muster','farben',5,40,'laden'),
 ...[[50,300],[100,500],[200,900]].map(([z,n])=>statT('lb'+z,`Kauf ${z} Sachen`,'bought',z,n,'laden')),
 ...[[500,50],[2000,150],[10000,600]].map(([z,n])=>statT('lv'+z,`Verdien ${z} Sterne`,'verdient',z,n,'laden')),
 /* Orte */
 ...BUILD.flatMap(b=>b.floors.filter(f=>f.key!=='haus:eg').map(f=>flagT('o_'+f.key,`Besuch: ${b.name}, ${f.name}`,'visit:'+f.key,20,'orte'))),
 ['of10','Habe 10 Etagen offen',s=>[s.own.f.length,10],200,'orte'],['ofall','Habe alle Etagen offen',s=>[s.own.f.filter(f=>!f.startsWith('wh_')).length,BUILD.filter(b=>!b.woche).reduce((a,b)=>a+b.floors.length,0)],600,'orte'],
 ...[[1,15],[10,60]].map(([z,n])=>statT('op'+z,z===1?'Nimm etwas in der Tasche mit in ein anderes Zimmer':'Nimm 10-mal etwas in der Tasche mit','tasche',z,n,'orte'))
];
const taskSt=t=>{const[a,b]=t[2](S);return{t,a:Math.min(a,b),b,done:a>=b,got:S.claimed.includes(t[0])}};
/* manche Aufräum-Aufgaben gibt es nur, wenn dort auch etwas herumliegt */
const taskDa=t=>!t[5]||t[5](S)||S.claimed.includes(t[0]);
const tasksReady=()=>{const c=new Set(S.claimed);return TASKS.filter(t=>{if(c.has(t[0])||!taskDa(t))return false;const[a,b]=t[2](S);return a>=b}).length};
let tCat='alle',tGot=false;
function openTasks(){
 const all=TASKS.filter(taskDa).map(taskSt),ready=all.filter(x=>x.done&&!x.got),got=all.filter(x=>x.got).length,sum=ready.reduce((a,x)=>a+x.t[3],0);
 const l=all.filter(x=>(tCat==='alle'||x.t[4]===tCat)&&x.got===tGot);
 if(!tGot)l.sort((x,y)=>(y.done-x.done)||(tCat==='alle'?0:0)||((y.a/y.b>=.5)-(x.a/x.b>=.5)));
 const row=({t:[id,name,,rw],a,b,done,got})=>`<div class="task${got?' got':''}"><div class="grow"><b>${name}</b><div class="prog"><i style="width:${Math.min(100,a/b*100)}%"></i></div><small>${a} von ${b}</small></div>${got?'<span class="req">Abgeholt</span>':`<button class="btn${done?' go':''}" data-t="${id}" ${done?'':'disabled'} style="display:flex;align-items:center;gap:4px">${starIcon}${rw}</button>`}</div>`;
 const html=`<h2>Aufgaben</h2><div class="tcount"><p><b>${got} von ${all.length}</b> Aufgaben geschafft</p>${ready.length>1?`<button class="btn go" data-tall="1" style="display:flex;align-items:center;gap:4px">Alle ${ready.length} abholen ${starIcon}${sum}</button>`:''}</div>
  <div class="gtabs">${TCAT.map(([k,n])=>`<button class="chip" data-tc="${k}" aria-selected="${k===tCat}">${n}</button>`).join('')}</div>${l.map(row).join('')||`<p class="tgot">${tGot?'Hier ist noch nichts abgeholt.':'Hier ist alles geschafft. Stark!'}</p>`}
  <p class="tgot"><button class="btn alt" data-tg="1">${tGot?'Offene Aufgaben zeigen':'Geschaffte Aufgaben zeigen'}</button></p>`;
 const top=$('card').scrollTop,on=$('modal').classList.contains('on')&&$('mb').querySelector('[data-tg]');if(on)$('mb').innerHTML=html;else openModal(html);$('card').scrollTop=on?top:0;
 const pay=(ts,b)=>{let n=0;ts.forEach(t=>{if(!S.claimed.includes(t[0])){S.claimed.push(t[0]);n+=t[3]}});if(!n)return;const r=b.getBoundingClientRect();addCoins(n);snd('coin');FX.confettiDom(r.left+r.width/2,r.top+r.height/2);openTasks();toast(`${starIcon} +${n}`)};
 $('mb').onclick=e=>{const q=c=>e.target.closest(c);let b;if(b=q('[data-tc]')){tCat=b.dataset.tc;snd('flip');openTasks();$('card').scrollTop=0;return}if(q('[data-tg]')){tGot=!tGot;openTasks();$('card').scrollTop=0;return}
  if(b=q('[data-tall]')){pay(ready.map(x=>x.t),b);return}b=q('button[data-t]');if(b&&!b.disabled)pay([TASKS.find(x=>x[0]===b.dataset.t)],b)};
}
