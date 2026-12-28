/* Fast alles tut etwas beim Antippen: Spielzeug, Wasser, Pflanzen, Fahrzeuge, Instrumente, Sprays …
   Was hier nicht vorkommt, wackelt nur kurz (und das nächste Antippen öffnet wie immer das Aussehen). */
{const B=FX.B,T=FX.T,st=a=>`style="${a}"`;
 const eins=(dur,snd,cls,front,use)=>({k:'one',dur,snd,cls:(o,on,run)=>run&&cls?' '+cls:'',front:front?(o,on,run)=>run?front(o,ITEM[o.r]):'':undefined,use});
 /* Familien (Kennung) und feste Sachen (Name) mit derselben Wirkung */
 const F=(keys,b,neu)=>keys.split(' ').forEach(k=>FAM[k]&&FAM[k].ids.forEach(id=>{if(neu||!B[id])B[id]=b}));
 const NM={};Object.entries(ITEM).forEach(([id,it])=>{if(it.prop||it.kat)(NM[it.name]??=[]).push(id)});
 const G=(names,b)=>names.split('|').forEach(n=>(NM[n]||[]).forEach(id=>B[id]??=b));
 const W=(fam,re,b)=>FAM[fam]&&FAM[fam].ids.forEach(id=>{if(!B[id]&&re.test(ITEM[id].name))B[id]=b});
 const herz=(x,y,n=3)=>Array.from({length:n},(_,k)=>`<path class="fxk" d="${HEART(x-28+k*28,y,13)}" fill="#ff6f91" ${st(`animation-delay:${k*.18}s;stroke-width:3`)}/>`).join('');
 const strahl=(x,y,l,n=3,c='#7fc3e0')=>Array.from({length:n},(_,k)=>`<path class="fxc" d="M${f1(x+(k-(n-1)/2)*11)} ${f1(y)}v${f1(l)}" ${st(`fill:none;stroke:${c};stroke-width:6;stroke-dasharray:12 8;stroke-linecap:round`)}/>`).join('');
 const wolke=(x,y,d=1,c='#fff')=>Array.from({length:6},(_,k)=>`<circle class="wspr" cx="${x}" cy="${y}" r="${9+k%3*4}" fill="${c}" ${st(`stroke-width:2;stroke:#cfd6dd;--dx:${d*(34+k*16)}px;--dy:${(k%3-1)*24-12}px;animation-delay:${k*.07}s`)}/>`).join('');
 const blatt=(it,c)=>Array.from({length:5},(_,k)=>`<path class="lkr" d="M0 0q9 -8 15 2q-9 7 -15 -2Z" fill="${c||['#8cc96b','#f49ac1','#ffd23f'][k%3]}" transform="translate(${f1((k-2)*it.w*.16)} ${f1(-it.h*.7)})" ${st(`stroke-width:2;--dx:${(k-2)*16}px;--dy:${60+k%2*30}px`)}/>`).join('');
 const funk=(o,it)=>T.stars(0,-it.h*.65,6),oben=(o,it)=>T.stars(0,-it.h*.9,7),musik=(o,it)=>T.notes(0,-it.h-8,4,1);
 const kuschel=eins(1100,'squeak','fxb-hop',(o,it)=>herz(0,-it.h*.9));
 F('teddy puppe einhorn gartenzwerg',kuschel);G('Teddy|Dino|Hängespielzeug|Knetfigur|Spielzeughaus|Schneiderpuppe|Quietscheente|Ente|Taucher',kuschel);W('badsachen',/ente/i,kuschel);
 const tier=s=>eins(1050,s,'fxb-hop',(o,it)=>herz(0,-it.h,2));
 G('Hase|Hamster|Meerschweinchen|Eichhörnchen|Schnecke|Krebs|Biene|Spinne|Schmetterling|Seestern|Tierfoto|Tierposter',tier('squeak'));G('Vogel|Adler',tier('tweet'));G('Eule',tier('hoot'));G('Katze',tier('meow'));F('vogelhaus vogelkaefig adler',eins(1200,'tweet','fxb-wig',(o,it)=>T.notes(0,-it.h*.8,3,1)));G('Vogelhaus|Vogelschaukel|Vogelspiegel',eins(1200,'tweet','fxb-wig',(o,it)=>T.notes(0,-it.h*.8,3,1)));F('hamsterkaefig',tier('squeak'));G('Hamsterhaus|Laufrad|Käfigregal|Mauseloch|Hundehütte',tier('squeak'));
 G('Fisch|Springfisch|Fischgirlande|Aquarium|Terrarium|Seeanemone|Koralle|Muschel|Teich|Meer|Schiffswrack|Luftblasen|Seifenblase',eins(2600,'blubb','fxb-wig',(o,it)=>T.bubbles(0,-it.h*.5,70,5,it.w*.4)));
 F('aquarium',{k:'one',dur:2600,snd:'blubb',cls:()=>'',front:(o,on,run)=>(/^aquarium(_weiss)?$/.test(o.r)?T.bubbles(32,-62,100,3,10):/^fischglas/.test(o.r)?T.bubbles(-20,-36,70,3,8):'')+(run?T.bubbles(0,-ITEM[o.r].h*.4,ITEM[o.r].h*.4,4,ITEM[o.r].w*.2):'')},1);
 F('uhr',eins(1500,'klingel','fxb-sh'));G('Uhr|Klingel|Rufknopf|Sprechanlage',eins(1200,'klingel','fxb-wig',musik));
 F('ball',eins(1500,'boing','wball'));G('Ball|Kugel|Bällebad|Wollknäuel|Würfel|Klotz|Bauklötze',eins(1500,'boing','wball'));
 F('ballon',{k:'one',dur:1500,snd:'knall',cls:(o,on,run)=>run?' wplatz':' fxb-bob',front:(o,on,run)=>run?T.stars(0,-170,8):''},1);G('Luftballon',eins(1500,'knall','wplatz',oben));
 F('kreisel globus',eins(1700,'whirr','wdreh'));G('Globus|Discokugel|Schallplatte|Sanduhr|Planet|Windspiel|Satellit|Wetterfahne|Mobile',eins(1700,'xylo','wdreh'));
 F('spielauto',eins(1900,'hupe','wfahr'));G('Auto|Spielzeugauto|Spielzeugbagger|Krankenwagen|Wohnmobil|Sackkarre|Blechwagen|Eiswagen|Fahrrad|Koffer',eins(1900,'hupe','wfahr'));
 F('flieger',eins(2400,'whirr','wflug'));G('Flugzeug|Papierflieger|Drachen|Ufo|Heißluftballon|Segelboot|Wolke|Sternschnuppe',eins(2400,'whirr','wflug'));F('boot',eins(2400,'blubb','wschaukel',(o,it)=>T.bubbles(0,-10,50,5,it.w*.4)));
 F('schaukel w_schaukelpferd',eins(2400,'boing','wschaukel'));G('Baumschaukel|Hängematte|Schaukelgestell|Windsack|Lampion|Traumfänger|Sonnenfänger|Glühbirne',eins(2400,'xylo','wschaukel'));
 F('wimpel',eins(1800,'xylo','wwieg'));G('Wimpelkette|Girlande|Papierkette|Fahne|Vorhang|Umkleide-Vorhang|Seil|Wäscheleine|Handtuch|Geschirrtuch|Stoffbahn|Markise|Medaille',eins(1800,'raschel','wwieg'));
 const buch=eins(1300,'raschel','fxb-wig',(o,it)=>`<g transform="translate(0 ${-it.h})">${['A','B','C'].map((t,k)=>`<text class="fxk" x="${-26+k*22}" y="-4" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="${['#e05a47','#4fa3e0','#8cc96b'][k]}" ${st(`animation-delay:${k*.18}s;stroke:#fff;stroke-width:5;paint-order:stroke`)}>${t}</text>`).join('')}</g>`);
 F('buch buecher buchreihe papier',buch);G('Buch|Bücher|Zeitschriften|Notenblatt|Brief|Zettel|Papierstapel|Ordner|Kalender|Landkarte|Bauplan',buch);
 F('giesskanne',eins(1700,'wasser','wkipp',(o,it)=>strahl(-it.w*.52,-it.h*.45,44)));
 F('waschbecken',eins(2300,'wasser','',(o,it)=>strahl(0,-it.h*.62,34)+T.bubbles(0,-it.h*.55,40,3,30)));F('badewanne',eins(2800,'wasser','',(o,it)=>T.bubbles(-30,-it.h*.62,80,6,110)));F('toilette',eins(2000,'spuel','fxb-rum',(o,it)=>T.bubbles(0,-it.h*.55,50,4,24)));
 G('Wasserhahn|Gartenschlauch|Hydrant|Wasserspender|Tropf|Wasserturm|Feuerwehrschlauch',eins(1700,'wasser','fxb-wig',(o,it)=>strahl(0,-it.h*.4,Math.min(40,it.h*.4))));F('infusion',eins(1800,'blubb','',(o,it)=>T.bubbles(0,-it.h*.7,40,4,14)));
 F('blumen topfpflanze baum vase pilz',eins(1700,'raschel','wwieg',(o,it)=>blatt(it)));G('Blume|Pflanze|Tulpe|Blumenvase|Vase|Blumenkasten|Blumenreihe|Blumenständer|Strauch|Busch|Efeu|Gras|Schilf|Seerose|Unkraut|Palme|Baumkübel|Pilz|Blatt',eins(1700,'raschel','wwieg',(o,it)=>blatt(it)));G('Laubbaum|Tanne|Herbstbaum|Apfelbaum',eins(1700,'raschel','wwieg',(o,it)=>blatt(it,'#f2a65a')));
 F('truhe osterkorb karton',eins(1400,'gift','fxb-wig',oben,o=>FX.confetti(o.x,o.y-ITEM[o.r].h*o.s*.8,16)));G('Schatztruhe|Paket|Geschenk|Schachtel|Karton',eins(1400,'gift','fxb-wig',oben,o=>FX.confetti(o.x,o.y-ITEM[o.r].h*o.s*.8,16)));
 F('papierkorb muelleimer waeschekorb kiste w_koffer w_schuhkarton schulranzen werkzeugkiste arztkoffer kuehlbox einkaufskorb obstkiste wagen',eins(900,'shut','whops'));G('Mülltonne|Korb|Kiste|Holzkiste|Rucksack|Tasche|Werkzeugkasten|Erste-Hilfe-Koffer|Schuhkarton|Schulranzen|Mehlsack',eins(900,'shut','whops'));
 F('kloetze',eins(1200,'drum','whops',funk));F('kuerbis schneemann',eins(1300,'gift','fxb-wig',funk));
 F('teleskop mikroskop',eins(1700,'xylo','fxb-wig',oben));G('Teleskop|Stern|Mond|Vollmond|Sonne|Sternbild|Regenbogen|Herz|Pokal|Punkte|Schneekugel|Glühwürmchen',eins(1500,'xylo','fxb-wig',funk));
 const farbe=eins(1300,'blubb','fxb-wig',(o,it)=>['#e05a47','#ffd23f','#4fa3e0','#8cc96b','#9b7ad8'].map((c,k)=>`<circle class="lkr" cx="0" cy="${f1(-it.h*.8)}" r="${7+k%3*3}" fill="${c}" ${st(`stroke-width:2;--dx:${(k-2)*30}px;--dy:${40+k%2*36}px`)}/>`).join(''));
 F('staffelei stifte w_farbdose',farbe);G('Staffelei|Farbdose|Farbflasche|Farbtopf|Farbtube|Farbpalette|Farbpfütze|Stiftebecher|Kreide|Maltisch',farbe);
 const klang=s=>eins(1700,s,'fxb-dance',musik);G('Triangel|Schlüssel|Glas|Streuer|Trinkflasche|Teller|Tellerstapel',klang('klingel'));G('Tamburin|Trommel|Kochtopf|Topf|Pfanne|Blechdose|Dose',klang('drum'));G('Flöte',klang('tweet'));G('Geige|Ukulele|Gitarre',klang('strum'));G('Radio|Lautsprecher|Note|Mikrofon|Notenständer',klang('music'));
 G('Kasse',eins(1100,'kaching','',oben));G('Sparschwein',eins(1100,'kaching','fxb-hop',oben));
 G('Computer|Tastatur|Anzeige|Herzmonitor|Röntgengerät|Schalttafel|Wetterstation|Thermostat|Sicherungskasten|Rauchmelder',eins(900,'beep','fxb-wig',funk));
 /* Lichtschalter: alle Lampen im Zimmer */
 G('Lichtschalter',eins(400,'on','fxb-wig',null,o=>{const r=Math.floor(o.x/1600),l=scene().filter(q=>q.k==='i'&&Math.floor(q.x/1600)===r&&B[q.r]&&B[q.r].k==='tog'&&B[q.r].def);if(!l.length)return;if(Tag.nacht()){const an=l.some(q=>Tag.an(q));l.forEach(q=>{if(Tag.an(q)===an)Tag.schalt(q)});Tag.malen(true)}else{const an=l.some(q=>q.on===undefined||q.on);l.forEach(q=>q.on=!an)}save()}));
 G('Kerze',eins(2600,'on','',(o,it)=>T.flame(0,-it.h+6,.3)));G('Kamin',eins(2600,'raschel','',(o,it)=>T.flame(0,-it.h*.16,.8)));F('lagerfeuer grill',Object.assign({},B.lagerfeuer,{k:'one',dur:1600,snd:'raschel',front:(o,on,run)=>(/_d\d+$/.test(o.r)?'':ITEM[o.r].fam==='grill'?T.steam(-6,-150,3,1.15,'#c9cfd6'):T.flame(0,-30,run?1.35:1))+(run?T.stars(0,-ITEM[o.r].h*.7,6):''),back:o=>ITEM[o.r].fam==='grill'||/_d\d+$/.test(o.r)?'':T.glow(0,-84,118,'fxFire')}),1);
 const spray=eins(900,'spray','whops',(o,it)=>wolke(it.w*.3,-it.h*.86));G('Sprühflasche|Feuerlöscher|Desinfektion|Seife|Shampoo',spray);
 W('styling',/spray/i,spray);W('styling',/föhn/i,eins(1500,'whirr','fxb-sh',(o,it)=>T.steam(it.w*.5,-it.h*.7,3,.8)));W('badsachen',/parfüm/i,eins(1100,'spray','whops',(o,it)=>wolke(it.w*.3,-it.h*.8,1,'#ffd9ec')+herz(30,-it.h*1.1,2)));W('badsachen',/elektrisch/i,eins(1100,'micro','fxb-sh'));W('badsachen',/schwamm|zahnpasta|becher/i,eins(1300,'blubb','whops',(o,it)=>T.bubbles(0,-it.h*.7,50,4,24)));
 W('skincare',/spray|sonnencreme/i,spray);W('skincare',/badekugel/i,eins(1600,'blubb','wball',(o,it)=>T.bubbles(0,-it.h*.7,60,5,30)));F('skincare',eins(1000,'plopp','whops',(o,it)=>T.stars(0,-it.h,5)));
 F('styling badsachen maske',eins(1000,'plopp','fxb-wig',(o,it)=>T.stars(0,-it.h*.9,5)));W('rasierer',/schaum/i,eins(1000,'spray','whops',(o,it)=>wolke(0,-it.h*.9,.6)));W('rasierer',/elektro|trimmer/i,eins(1200,'rasier','fxb-sh'));F('rasierer',eins(800,'strich','fxb-wig',funk));
 W('tasche',/handy|telefon/i,eins(1600,'game','fxb-sh',musik));W('tasche',/kamera/i,eins(700,'schnapp','',(o,it)=>`<circle class="n fxsp" cx="0" cy="${-it.h*.6}" r="60" fill="#fff"/>`));W('tasche',/schlüssel/i,klang('klingel'));F('tasche',eins(900,'plopp','whops'));
 F('geschirr',klang('klingel'));F('haushalt buero',eins(900,'plopp','whops'));F('w_putzen w_bad',spray);F('w_dose',klang('drum'));F('napf',eins(1200,'raschel','whops',(o,it)=>blatt(it,'#b5814a')));G('Futternapf|Körnernapf|Leckerli|Wassernapf',eins(1200,'raschel','whops',(o,it)=>blatt(it,'#b5814a')));
 F('snack',eins(700,'plopp','whops'));F('shirt hose socke hut schal w_schuhe',eins(800,'raschel','fxb-wig'));
 /* alles Übrige wackelt kurz */
 Object.entries(ITEM).forEach(([id,it])=>{if(!B[id]&&!/tafel/i.test(it.name)&&it.fam!=='tafel'&&!it.flat&&!it.till&&it.w<420)B[id]={k:'one',weich:1,dur:450,cls:(o,on,run)=>run?' whops':''}});
}
