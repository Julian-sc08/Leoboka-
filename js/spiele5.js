/* Spiele 5: Liste der neuen Spiele, ihre Räume und die Übersicht */
const GCAT=[['alle','Alle'],['lernen','Lernen'],['merken','Merken'],['action','Flitzen'],['knobeln','Knobeln'],['kreativ','Kreativ']];
{const cat={mem:'merken',star:'action',math:'lernen',kuchen:'kreativ',cafe:'merken',melodie:'merken',sterne:'lernen',tiere:'kreativ'};GM.forEach(g=>g.cat=cat[g.id])}
/* [Kennung, Name, Gruppe, Raum, Bildchen, Beschreibung, Leicht, Mittel, Schwer, breit] */
[
['uhr','Wie spät ist es?','lernen','eingang','uhr','Lies die Uhr ab und tipp die richtige Zeit an.','Volle Stunden','Halbe und Viertelstunden','Auf fünf Minuten genau'],
['geld','Genau bezahlen','lernen','markt','kasse','Leg passend Geld für deinen Einkauf hin.','Bis 10 Euro','Bis 50 Euro','Mit Cent, ohne Anzeige',1],
['wort','Wörter legen','lernen','klasse','T:ABC','Bring die Buchstaben in die richtige Reihenfolge.','Kurze Wörter','Mittlere Wörter','Lange Wörter'],
['englisch','Englisch-Profi','lernen','empfang','T:Hi!','Lerne englische Wörter mit Bildern.','Bild und Wort','Welches Bild passt?','Mit weniger Zeit'],
['reim','Reimpaare','lernen','schlafzimmer','buch','Finde das Wort, das sich reimt.','Drei zur Auswahl','Vier zur Auswahl','Schnell reimen'],
['anlaut','Buchstaben-Detektiv','lernen','kinderzimmer','T:A?','Finde den gesuchten Buchstaben.','Womit fängt es an?','Womit hört es auf?','Welcher fehlt?'],
['flaggen','Flaggen der Welt','lernen','heli','F','Welche Flagge gehört zu welchem Land?','10 Länder','16 Länder','22 Länder, Flagge suchen'],
['schatten','Schatten-Rätsel','merken','roentgen','S:teddy','Welcher Schatten gehört zu welchem Bild?','Ganz verschieden','Sehr ähnlich','Nur der Schatten'],
['muster','Muster fortsetzen','lernen','kunst','M','Was kommt als Nächstes in der Reihe?','Zwei Formen','Drei Formen','Form und Farbe gemischt'],
['gegenteil','Gegenteile','lernen','behandlung','T:+ −','Finde das Gegenteil.','Einfache Wörter','Mehr Wörter','Unter Zeitdruck'],
['zaehl','Zählmeister','lernen','tierladen','T:123','Zähl die Tiere und Sachen auf dem Bild.','Bis 9','Bis 14, mit Ablenkung','Bis 20, mit viel Ablenkung'],
['artikel','Der, die oder das?','lernen','wartezimmer','T:der','Welches kleine Wort gehört davor?','8 Wörter','10 Wörter','15 Wörter in 50 Sekunden'],
['fehlt','Was fehlt?','merken','lager','karton','Merk dir die Sachen. Eine verschwindet!','4 Sachen','6 Sachen','9 Sachen'],
['anders','Einer ist anders','merken','umkleide','shirt','Finde das Bild, das nicht dazupasst.','9 Bilder','16 Bilder','25 Bilder'],
['wimmel','Wimmelbild','merken','werkstatt','werkzeugkiste','Such die Sachen im großen Durcheinander.','4 Sachen suchen','6 Sachen suchen','8 Sachen suchen',1],
['simon','Lichter merken','merken','bad','L','Merk dir die Reihenfolge der Lichter.','4 Lichter','7 Lichter','10 Lichter, schneller'],
['burger','Burger-Meister','merken','mensa','burger','Merk dir den Burger und bau ihn nach.','3 Schichten','4 Schichten','6 Schichten'],
['fangen','Obst fangen','action','obst','einkaufskorb','Fang das Obst mit deinem Korb.','12 Früchte','20 Früchte, ohne Schuhe','30 Früchte, schneller',1],
['maulwurf','Maulwurf-Alarm','action','garten','P','Erwisch die Maulwürfe, wenn sie auftauchen.','14 Maulwürfe','22 Maulwürfe','32, aber keine Häschen',1],
['huepf','Katzen-Hüpfer','action','hundewiese','katze','Spring über alle Hindernisse.','20 Sekunden','30 Sekunden','45 Sekunden',1],
['flieger','Papierflieger','action','terrasse','V','Flieg durch die Lücken.','6 Lücken','12 Lücken','20 enge Lücken',1],
['schlange','Hungrige Schlange','action','aquarien','Z','Friss dich satt und werde immer länger.','6 Leckerbissen','12 Leckerbissen','20 Leckerbissen, schneller',1],
['ziegel','Steine-Ball','action','spielzimmer','B','Triff mit dem Ball alle bunten Steine.','3 Reihen','4 Reihen','6 Reihen, schneller',1],
['rennen','Auto-Slalom','action','camper','spielauto','Weich den anderen Autos aus und sammle Sterne.','25 Sekunden','35 Sekunden','45 Sekunden, viel Verkehr',1],
['ballon','Zahlen-Ballons','action','dachcafe','ballon','Platze nur die richtigen Zahlen.','Der Reihe nach bis 10','Gerade Zahlen','Die Dreierreihe',1],
['angeln','Angelteich','action','zeltplatz','w_fisch_ganz','Lass den Haken im richtigen Moment runter.','6 Fische','9 Fische nach Farbe','12 Fische nach Farbe',1],
['turm','Turm stapeln','action','cafe','kloetze','Stapel die Teile so genau wie möglich.','8 Stockwerke','13 Stockwerke','18 Stockwerke',1],
['tanz','Tanz-Pfeile','action','musik','disco','Triff die Pfeile im richtigen Moment.','20 Schritte','34 Schritte','50 Schritte',1],
['schiebe','Schiebepuzzle','knobeln','flur','rahmen','Schieb die Teile an ihren Platz.','9 Teile, kurz gemischt','9 Teile, gut gemischt','16 Teile in 5 Minuten'],
['puzzle','Bilder-Puzzle','knobeln','wohnzimmer','bild','Tausch die Teile, bis das Bild stimmt.','6 Teile','12 Teile','20 Teile ohne Vorlage'],
['laby','Katzen-Irrgarten','knobeln','dachboden','I','Hilf der Katze durch den Irrgarten.','Kleiner Irrgarten','Mittel, 90 Sekunden','Riesig, 2 Minuten',1],
['drei','Drei Früchte','knobeln','kueche','w_erdbeeren','Bring drei gleiche Früchte in eine Reihe.','30 Früchte','50 Früchte','75 Früchte, 6 Sorten'],
['tictac','Drei gewinnt','knobeln','draussen','X','Schlag Robo mit drei Herzen in einer Reihe.','1 Sieg, Robo träumt','2 Siege','2 Siege, Robo passt auf'],
['vier','Vier gewinnt','knobeln','krankenzimmer','4','Bring vier rote Steine in eine Reihe.','Robo übt noch','Robo ist gut','Robo ist ein Profi'],
['licht','Licht aus!','knobeln','sternwarte','lampe','Schalte alle Lampen aus.','3 mal 3 Lampen','4 mal 4 Lampen','5 mal 5 Lampen'],
['rohre','Rohre drehen','knobeln','waschkeller','R','Dreh die Rohre, bis das Wasser fließt.','Kleines Rohrnetz','Mittel, 2½ Minuten','Groß, 3 Minuten',1],
['sortier','Farben umfüllen','knobeln','theke','G','Sortier die Farben in die Gläser.','3 Farben','5 Farben','7 Farben'],
['sudoku','Obst-Sudoku','knobeln','wohnzimmer','w_orange','Jede Frucht nur einmal pro Reihe.','4 mal 4, einfach','4 mal 4, knifflig','6 mal 6'],
['wortsuche','Wörter suchen','knobeln','eingang','T:?W','Finde die versteckten Wörter im Buchstabensalat.','4 Wörter','5 Wörter','7 Wörter, auch schräg'],
['malen','Malen nach Zahlen','kreativ','kunst','staffelei','Mal jedes Feld in der richtigen Farbe aus.','Ein Bild','Zwei Bilder','Zwei Bilder in 2 Minuten'],
['mode','Modenschau','kreativ','mode','kleiderstaender','Zieh dein Model genauso an wie auf dem Foto.','Haare, Oberteil, Hose','Auch die Farben','Auch Hut und Brille',1],
['muell','Müll trennen','kreativ','draussen','muelleimer','Wirf alles in die richtige Tonne.','3 Tonnen','4 Tonnen','4 Tonnen, wenig Zeit']
].forEach(([id,name,cat,room,ico,desc,a,b,c,wide])=>{GM.push({id,name,cat,room,desc,lv:[a,b,c],wide});
 GSI[id]=ico.startsWith('T:')?`<text x="0" y="7" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${ico.length>4?16:20}" fill="${{A:'#e05a47',H:'#4fa3e0','+':'#9b7ad8','1':'#3f9d6b',d:'#e8743b','?':'#4fa3e0'}[ico[2]]||'#4fa3e0'}" class="n">${ico.slice(2)}</text>`
  :ico==='F'?R(-16,-12,32,8,'#222',0,N)+R(-16,-4,32,8,'#d00',0,N)+R(-16,4,32,8,'#fc0',0,N)+R(-16,-12,32,24,'none',2,'style="fill:none"')
  :ico==='M'?C(-11,-4,6,'#e8604c')+R(-3,-10,12,12,'#ffd23f',2)+C(15,-4,5,'#e8604c')+CL('M-14 11H14','#3b2622',2.5)
  :ico==='L'?C(-8,-8,7,'#e8604c')+C(8,-8,7,'#4fa3e0')+C(-8,8,7,'#ffd23f')+C(8,8,7,'#69c37b')
  :ico==='P'?`<g transform="scale(.36) translate(0 -14)">${MOLE}</g>`
  :ico==='V'?P('M-18 0L18 -12L-2 13L-5 4Z','#fff')+P('M-5 4L18 -12L-10 1Z','#dbe7f0')
  :ico==='Z'?CL('M-15 9Q-9 -9 -2 3T11 -5','#5a8fe0',9)+C(12,-7,6.5,'#4a7fd4')+C(14,-9,1.6,'#fff',N)
  :ico==='B'?R(-16,-14,14,8,'#e8604c',2)+R(1,-14,14,8,'#ffd23f',2)+C(2,2,4.5,'#ff8fa3')+R(-12,11,24,5,'#fff',2)
  :ico==='I'?CL('M-15 -13H15V13H-15V-5H-3V5H6V-5','#8a5a3b',3.5)
  :ico==='X'?P(HEART(-8,-6,8),'#ff6f91')+R(2,2,13,13,'#8fb6e0',3)
  :ico==='4'?[-12,-4,4,12].map((k,i)=>C(k,k*.8,5,i<3?'#e8604c':'#ffd23f')).join('')
  :ico==='R'?CL('M-16 -6H2V14','#3b2622',12)+CL('M-16 -6H2V14','#4fa3e0',7.5)
  :ico==='G'?P('M-13 -15V9Q-13 15 -7 15T-1 9V-15','#fff')+R(-12,0,10,12,'#e8604c',3,N)+P('M2 -15V9Q2 15 8 15T14 9V-15','#fff')+R(3,-4,10,16,'#4fa3e0',3,N)
  :`<g class="sicn">${ico.startsWith('S:')?`<g class="sil">${ic(ico.slice(2),38)}</g>`:ic(ico,38)}</g>`});
GSI.star=P(STAR(0,0,17),'#ffd23f')+C(-4,-2,1.8,'#3b2622',N)+C(4,-2,1.8,'#3b2622',N);
Object.assign(GROOM,{eingang:'in der Eingangshalle der Schule',markt:'im Supermarkt',empfang:'am Empfang im Krankenhaus',schlafzimmer:'im Schlafzimmer zu Hause',kinderzimmer:'im Kinderzimmer zu Hause',heli:'auf dem Landeplatz vom Krankenhaus',roentgen:'beim Röntgen im Krankenhaus',kunst:'im Kunstraum der Schule',behandlung:'im Behandlungszimmer',tierladen:'im Tierladen',wartezimmer:'im Wartezimmer',lager:'im Lager vom Einkaufsladen',umkleide:'in der Umkleide im Modeladen',werkstatt:'in der Werkstatt im Keller',bad:'im Bad zu Hause',mensa:'in der Mensa der Schule',obst:'in der Obstabteilung',garten:'im Garten zu Hause',hundewiese:'auf der Hundewiese',terrasse:'auf der Dachterrasse zu Hause',aquarien:'bei den Aquarien im Tierladen',camper:'am Wohnmobil',dachcafe:'auf der Dachterrasse im Café',zeltplatz:'auf dem Zeltplatz',cafe:'im Café',flur:'im Flur zu Hause',wohnzimmer:'im Wohnzimmer zu Hause',dachboden:'auf dem Dachboden',kueche:'in der Küche zu Hause',draussen:'draußen vor dem Café',krankenzimmer:'im Krankenzimmer',waschkeller:'im Waschkeller',mode:'im Modeladen'});
/* Wo das Schild im Raum hängt (von gen_spots.js an die freieste Stelle gelegt) */
const GSPOT={uhr:[800,685],geld:[280,700],wort:[1160,400],englisch:[800,445],reim:[600,475],anlaut:[860,445],flaggen:[800,475],schatten:[780,595],muster:[800,685],gegenteil:[800,625],zaehl:[900,625],artikel:[460,565],fehlt:[1060,475],anders:[800,700],wimmel:[440,610],simon:[780,475],burger:[800,820],fangen:[1400,700],maulwurf:[800,475],huepf:[880,430],flieger:[840,475],schlange:[680,595],ziegel:[1020,415],rennen:[800,475],ballon:[680,520],angeln:[940,475],turm:[800,475],tanz:[600,595],schiebe:[820,475],puzzle:[800,475],laby:[800,475],drei:[1240,460],tictac:[480,475],vier:[900,640],licht:[820,475],rohre:[820,325],sortier:[480,640],sudoku:[560,505],wortsuche:[1040,640],malen:[1100,325],mode:[1080,565],muell:[1140,475]};
GM.forEach(g=>{if(!g.spot)g.spot=GSPOT[g.id]||[1300,560]});

/* ---------- Übersicht ---------- */
let gCat='alle';
const gWon=g=>[1,2,3].filter(k=>S.flags[g.id+k]).length;
function openGames(){
 stopGame();const all=GM.reduce((a,g)=>a+gWon(g),0);
 const draw=()=>{const l=GM.filter(g=>gCat==='alle'||g.cat===gCat);
  $('mb').innerHTML=`<h2>Spiele</h2><p>${GM.length} Spiele mit je drei Stufen. Du hast schon <b>${all} von ${GM.length*3}</b> Stufen geschafft.</p><div class="gtabs">${GCAT.map(([k,n])=>`<button class="chip" data-gc="${k}" aria-selected="${k===gCat}">${n}</button>`).join('')}</div>
   <div class="ggrid">${l.map(g=>{const w=gWon(g);return`<button class="gt${w===3?' all':''}" data-go="${g.id}"><svg viewBox="-24 -24 48 48" aria-hidden="true"><g class="spr gss">${GSI[g.id]||''}</g></svg><span>${g.name}</span><i aria-label="${w} von 3 Stufen geschafft">${[1,2,3].map(k=>`<svg viewBox="-12 -12 24 24" class="${S.flags[g.id+k]?'on':''}"><path d="${STAR(0,0,11)}"/></svg>`).join('')}</i></button>`}).join('')}</div>`};
 openModal('',1);draw();$('card').scrollTop=0;requestAnimationFrame(()=>$('card').scrollTop=0);
 $('mb').onclick=e=>{const c=e.target.closest('[data-gc]');if(c){gCat=c.dataset.gc;snd('flip');draw();return}const b=e.target.closest('[data-go]');if(b)openGameLv(b.dataset.go)};
}
