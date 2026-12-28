/* Verwandte Formen: Zu jedem kleinen Ding aus den Räumen gibt es beim Tauschen auch passende andere Sachen.
   Je Zeile: Namen der Raum-Dinge | Möbelfamilien. Alle in einer Zeile dürfen gegeneinander getauscht werden. */
const VERW={};
`Bild,Kinderbild,Tierfoto,Kunstbild,Foto,Tierposter,Poster,Kreidebild,Landkarte,Bauplan,Bilderrahmen,Handabdruck,Sehtafel,Röntgenbild|rahmen
Fotokette,Fotoleine,Papierkette,Fischgirlande,Girlande,Wimpelkette,Leine,Wäscheleine,Kette,Seil,Lichterkette|wimpel lichterkette
Pinnwand,Infotafel,Speiseplan,Wettertafel,Kalender,Aufsteller,Klemmbrett,Hinweisschild,Notenblatt,Sehtafel,Tafel,Kreidetafel,Anzeige,Schalttafel|tafel
Messlatte,Leiste,Holzlatte,Vorhangstange,Vorhangborte,Handtuchstange,Handtuchhalter,Hakenleiste,Leinen-Leiste,Kleiderstange,Hutstange,Balken,Rohre|brett
Stern,Mond,Vollmond,Sonne,Planet,Herz,Wolke,Sternschnuppe,Sternbild,Regenbogen,Kugel|ballon
Biene,Schmetterling,Vogel,Glühwürmchen,Eule,Spinne,Springfisch,Drachen|vogel papagei eule
Heißluftballon,Ufo,Satellit,Drachen,Windsack|flieger ballon
Mobile,Traumfänger,Windspiel,Sonnenfänger,Hängespielzeug,Lampion,Fahne,Halsband|wimpel disco
Seifenblase,Luftblasen,Punkte,Bällebad|ball
Kerze,Glühbirne,Bodenlicht,Laterne|laterne lampe
Strahler,Arztlampe,Wärmelampe,Glühbirne,Hängewaage|haengelampe
Straßenlaterne,Straßenlampe|lampe laterne
Lichtschalter,Steckdose,Rauchmelder,Thermostat,Sprechanlage,Klingel,Rufknopf,Sicherungskasten,Lüftung,Schalttafel,Kabel,Knauf,Desinfektion,Papierhandtücher|uhr
Feuerlöscher,Hydrant,Gasflasche,Boiler,Feuerwehrschlauch,Wasserspender|muelleimer
Heizung,Kamin|kommode lagerfeuer
Tastatur,Radio,Computer,Anzeige,Herzmonitor,Lautsprecher|radio laptop konsole
Antenne,Satellitenschüssel,Solaranlage,Wetterstation,Wetterfahne,Windsack,Wasserturm,Gipfelkreuz,Kreuz,Fahne|teleskop
Zettel,Brief,Karte,Kärtchen,Genesungskarte,Etikett,Preisschild,Klebeband,Notenblatt|papier
Schild,Hängeschild,Ortsschild,Warnzeichen,Hinweisschild,Aufsteller,Absperrung,Pfeile|pylone tafel
Buchstabe,Zahl,Note,Pfote,Medaille,Pokal,Aufkleber|kloetze
Kreide,Stiftebecher,Farbpalette,Farbtube,Farbflasche,Farbtopf,Kochlöffel|stifte buero
Farbklecks,Farbpfütze,Pfütze,Aufkleber,Handabdruck|teppich
Papierstapel,Zeitschriften,Ordner,Servietten,Stofftuch,Stoffbahn|papier buch buecher
Knetfigur,Skulptur,Rechenrahmen,Dino,Würfel,Spielzeugbagger,Quietscheente,Sparschwein,Schneekugel,Sanduhr,Pokal,Hüpfkästchen|kloetze kreisel spielauto
Trockenständer,Maltisch,Lehrerpult,Spieltisch,Arbeitsplatte,Kochplatte|schreibtisch tisch
Malkittel,Schürze,Bleischürze,Kleid,Jacke,Hemd,Hose,Handschuhe|shirt hose
Helm,Hut,Mütze|hut
Spind,Schränkchen,Medizinschrank,Küchenschrank,Rückschrank|schrank kommode
Baumschaukel,Vogelschaukel,Hängematte,Schaukelgestell,Rutsche,Kletterbrett|schaukel
Regalbrett,Gewürzregal,CD-Regal,Hängeschrank,Kästchen,Würfelregal|brett wandregal
Kellerregal,Lagerregal,Supermarkt-Regal,Bäckerei-Regal,Kühlregal,Käfigregal,Blechwagen,Palette,Hutständer|regal
Nachttisch|nachttisch
Schuhbank,Garderobe|schuhregal kleiderstaender
Bank,Parkbank,Wartestuhl,Baumstamm|parkbank stuhl
Fußmatte,Zebrastreifen,Gullydeckel,Landeplatz,Trittstein,Teppich,Runder Teppich,Sandweg|teppich
Tür,Treppenhaus,Umkleide-Vorhang,Vorhang,Fenster,Glasscheibe,Mauseloch,Trittstufe|schrank standspiegel
Kissen|hundekorb
Schirmständer,Regenschirm,Papierkorb|papierkorb sonnenschirm
Schlüssel,Knauf,Leckerli,Anker,Kratzsäule|tasche
Spinne,Spinnennetz,Schnecke,Krebs,Meerschweinchen,Eichhörnchen|hamster igel
Kiste,Holzkiste,Schatztruhe,Koffer,Karton,Paket,Schachtel|kiste truhe
Brillenständer,Handschuhe,Tasche|tasche
Zahnbürsten,Fläschchen,Schwamm,Cremedose,Badekugel,Seife,Shampoo,Taschentücher,Tücher|skincare badsachen
Muschel,Seestern,Koralle,Seeanemone,Krebs,Seerose,Fisch,Springfisch,Taucher,Schnecke|schildkroete
Handtuch,Wäsche,Wäschestapel,Geschirrtuch,Topflappen,Stoffbahn,Stofftuch,Tücher|socke schal
Waschpulver,Schwamm,Mehlsack,Heu|w_putzen w_vorrat
Besen,Schrubber,Rechen,Schaufel,Gartengerät,Wäschepfosten,Kescher,Krücke,Sackkarre|haushalt leiter
Glas,Lutscherglas,Keksglas,Gewürz,Streuer,Ölflasche,Pfeffermühle,Strohhalme,Marmelade|w_aufstrich w_sosse
Teller,Tellerstapel,Schüssel,Besteck,Topf,Kochtopf,Pfanne,Teekanne,Kelle,Schneebesen,Schneidebrett,Tabletts,Kochlöffel|geschirr
Küchentheke,Küchenzeile,Backofen,Theke,Ladentheke,Kuchenvitrine,Essensausgabe,Kühltruhe,Empfangstresen|herd spuele kommode
Zopf,Törtchen,Gebäckteller,Warmhalteschale|croissant muffin zimtschnecke
Möhre,Salat|karotte w_wurzel
Hose|hose
Becherspender,Beutelspender,Taschentücher,Pflasterrolle,Pillendose|w_bad badsachen
Triangel,Tamburin,Flöte,Schallplatte,Notenständer,Lautsprecher|xylophon trommel gitarre
Pflanze,Efeu,Blumenkasten,Blumenständer,Schilf,Strauch,Baumkübel,Busch,Palme|topfpflanze blumen
Blatt,Unkraut,Gras,Blumenreihe,Seerose,Moos|blumen
Apfelbaum,Herbstbaum,Tanne,Laubbaum,Palme,Baumstamm|baum
Stein,Baumstamm,Berg,Hügel,Meer,Trittstein,Höhle|pilz lagerfeuer
Gartenhaus,Hütte,Hundehütte,Burg,Sternwarte,Hochhaus,Spielzeughaus,Wohnmobil,Bushaltestelle|zelt vogelhaus
Teich,Aquariumkies,Terrarium,Aquarium,Schiffswrack|aquarium
Gartenschlauch,Wasserhahn,Abfluss|giesskanne waschbecken
Eiswagen,Dachbox,Auto,Krankenwagen,Fahrrad,Wohnmobil|wagen spielauto
Steg,Palette,Holzlatte|parkbank
Anker,Kescher,Steg|angel boot rettungsring
Ente,Meerschweinchen,Eichhörnchen|hase igel hamster
Wasserschale,Körnernapf,Trinkflasche,Futternapf,Wassernapf|napf
Laufrad,Hamsterhaus,Höhle,Käfigregal,Vogelspiegel|hamsterkaefig vogelkaefig
Wollknäuel,Leckerli,Halsband|ball
Sprungreifen,Hürde,Reifen,Fahrradreifen,Absperrband,Absperrung|pylone schaukel
Obststand,Gemüse-Insel|obstkiste einkaufskorb
Hängewaage,Waage|kasse
Stethoskop,Pflasterrolle,Tropf,Krücke|arztkoffer infusion
Röntgengerät,Herzmonitor|infusion mikroskop tv
Röntgentisch,Behandlungsliege|krankenbett
Hammer,Säge,Schraubenschlüssel,Schraubenzieher,Zange,Feile,Beil,Brechstange,Spachtel,Klotz,Werkzeugkasten|werkzeugkiste
Werkzeugwand|werkbank
Zaun,Geländer,Mauer,Balken|parkbank
Markise|sonnenschirm`.split('\n').forEach(z=>{const[a,b]=z.split('|'),n=a.split(',');
 n.forEach(k=>{const v=VERW[k]??={f:[],n:[]};b.split(' ').filter(Boolean).forEach(f=>v.f.includes(f)||v.f.push(f));n.forEach(q=>q!==k&&!v.n.includes(q)&&v.n.push(q))})});
/* alle Kennungen, gegen die man ein Raum-Ding tauschen kann: zuerst gleiche, dann passende Möbel, dann verwandte Dinge */
const verwandt=name=>{const v=VERW[name],F=FAM[MU.FA[name]],e=FAM['k:'+name],l=[...(e?e.ids:[]),...(F?F.ids:[])];
 if(v){v.f.forEach(f=>FAM[f]&&l.push(...FAM[f].ids));v.n.forEach(n=>FAM['k:'+n]&&l.push(...FAM['k:'+n].ids.slice(0,2)))}
 return[...new Set(l)].filter(id=>!ITEM[id].noShop||ITEM[id].kat)};
