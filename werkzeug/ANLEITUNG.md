# Neue Sachen und Häuser zeichnen

Jeden Tag kommen fünf neue Sachen in den Automaten, jeden Montag ein neues „Haus der Woche“. Beides wird frisch gezeichnet (SVG im Code). Vorbilder, an denen sich alles messen muss:

- Sachen: `js/neu/tage-2026-12.js` (Thema „Winterhütte“)
- Haus: `js/neu/haus-2026-12-28.js` (Honighaus; nur für Aufbau und Genauigkeit, die Häuser selbst sollen normale Häuser sein), dazu die Räume im Einkaufszentrum in `js/mall.js`

Lies das passende Vorbild ganz, bevor du anfängst, und schau dir sein Bild an (`werkzeug/bild.js`).

## Ablauf

1. `git pull` auf `main`. `node werkzeug/neu.js was` sagt, welcher Tag oder welche Woche als Nächstes dran ist und was es schon gab.
2. Thema ausdenken, das es noch nicht gab und das auch keinem der letzten Tage ähnelt. Zur Jahreszeit passend ist schön.
3. `node werkzeug/neu.js datei tag DATUM` oder `… datei haus DATUM` legt die Datei an und trägt sie in `index.html` ein.
4. Zeichnen. Neue Tage in der Monatsdatei **unten anhängen** (vor der letzten `}`), nie etwas Altes ändern.
5. Bilder machen und **wirklich ansehen**:
   `node werkzeug/bild.js tag DATUM /tmp/tag.png` (dazu entsteht `/tmp/tag-raum.png`) oder `node werkzeug/bild.js haus DATUM /tmp/haus`.
   Verbessern, bis es so gut aussieht wie das Vorbild. Mindestens zwei Runden.
6. `node werkzeug/neu.js version`, dann `node werkzeug/pruefe.js --fest`. Es muss „ALLES OK“ dastehen.
7. Commit auf `main` und `git push origin main`. GitHub Pages stellt die neue Version von selbst bereit.

Geht etwas nicht: nichts Halbfertiges hochladen. Das Spiel nimmt dann von selbst einen fertigen Ersatz.

## Regeln

- Alles selbst ausgedacht. Keine Figuren, Namen, Logos oder Marken, die es schon gibt.
- Kindgerecht: nichts Gruseliges, keine Waffen, kein Alkohol, nichts mit echtem Geld.
- Keine echten Namen, E-Mail-Adressen oder anderes Persönliches in Code oder Commit-Texten. Das Repo ist öffentlich.
- Deutsche Namen mit richtigen Umlauten, kurz (höchstens etwa 26 Zeichen), jeder Name nur einmal im ganzen Spiel.
- Was einmal im Spiel war, bleibt für immer gleich. `werkzeug/fest.json` merkt sich das und `pruefe.js` passt auf.
- Nur diese Dateien ändern: `js/neu/…`, `index.html` (nur über `neu.js`), `version.json` und `js/sync.js` (nur über `neu.js`), `werkzeug/fest.json`.

## Eine Sache

```js
tag('2027-01-05','Thema',[
 {name:'…',fam:'sessel',w:220,h:226,bild:()=>fn(…), …},   // genau fünf
]);
```

- Der Nullpunkt liegt unten in der Mitte: x von `-w/2` bis `w/2`, y von `-h` (oben) bis `0` (steht auf dem Boden). Hängendes ebenso, mit der Unterkante bei etwa `y=0`; Teppiche liegen flach.
- `fam` ist die Art im Möbelmenü: sofa sessel sitzsack stuhl hocker tisch couchtisch schreibtisch bett hochbett nachttisch kommode schrank regal wandregal lampe haengelampe laterne lichterkette teppich bild spiegel standspiegel uhr vase topfpflanze baum teddy truhe geschenk ballon wimpel radio tv plattenspieler gitarre klavier globus aquarium zelt parkbank liegestuhl schaukel hundekorb katzenbaum vogelkaefig kuehlschrank herd spuele badewanne waschbecken geschirr torte eisbecher schulranzen tasche ml_fstuhl (Hängesessel) und mehr (siehe `FAML` im Spiel).
  Fünf **verschiedene** Arten: ein bis zwei große Möbel, ein Licht oder etwas zum Antippen, zwei kleinere Dinge.
- Übliche Größen: Sessel 210×220, Sofa 350×210, Bett 330×250 (Kopfende links), Schrank 240×380, Regal 220×330, Tisch 290×170, Lampe 150×300, Hängelampe 170×250, kleines Ding 110–150.
- `seat:[[x,y],…]` Sitzplätze (y = Sitzhöhe, etwa -100). Fürs Bett genau wie im Honighaus.
- `frei:true`, wenn etwas über dem Boden schwebt, zum Beispiel eine Schaukel an Seilen (die Seile gehen dann bis zur Decke).
- `sf:[x1,x2,y,Höhe]` Fläche, auf die man etwas stellen kann. `noSh:true`, wenn der Schatten schon gezeichnet ist oder stört.
- `fx`: `licht(x,y,r)` für Lampen; `{k:'one',dur:1200,snd:'klingel',front:(o,on,run)=>run?FX.T.stars(0,-100,6):''}` für einmal antippen; `{k:'tog',…}` für an und aus. Bausteine: `FX.T.glow steam notes flame bubbles stars`. Töne: klingel coin plopp blub on tick.

## Zeichenstil

- Rohlinge aus `js/draw.js`: `R(x,y,b,h,farbe,radius)` `C(x,y,r,farbe)` `E(x,y,rx,ry,farbe)` `P(pfad,farbe)` `CL(pfad,farbe,breite)` (farbige Linie), `STAR HEART petals books dk lt mix`. `N` als letztes Argument = ohne Umriss, `HL` = Glanz.
- Mit Licht und Schatten aus `ML`: `V` (Kasten), `Z` (Rohr), `K` (Kugel), `F` (Pfad), `G(x,y,inhalt,größe,drehung)`, `schein` (Lichtschein), `T` (Text). Alles in `fn(…)` packen, das macht feine Umrisse. Verläufe: `mlGold mlChrom mlGlas mlSpiegel mlRund`.
- Umriss dunkelbraun (`D_`), nie schwarz. Warme, satte Farben, drei bis fünf pro Sache.
- Immer: weicher Bodenschatten, Glanzlicht, Material erkennbar (Holzmaserung, Nähte, Knöpfe, Falten) und **eine besondere Idee**, die man sofort erkennt. Eine Sache ist mehr als ein Kasten mit aufgeklebtem Bild.
- Prüffrage: Erkennt man ohne Namen, was es ist? Gibt es schiefe Kanten, schwebende Teile, Überlappungen?

## Ein Haus

```js
haus('2027-01-04',{name,breite,wand,dach,fassade:(l,on)=>…,moebel:{schluessel:{…wie eine Sache…}},etagen:[{id:'eg',name,raeume:[{name,bild:()=>…,sachen:[…]}]}]});
```

- **Richtige, normale Häuser**, wie sie wirklich irgendwo stehen könnten. Beispiele: Strandvilla, Stadtvilla, Berghütte, Hochhaus, Reihenhaus, Bauernhof, Fachwerkhaus, Loft in einer alten Fabrik, Hausboot, moderner Bungalow, Ferienhaus am See, Altbau mit Stuck, Landhaus mit Garten, Penthouse, Gutshaus, Skihütte, Haus auf dem Weinberg, Finca, Schwedenhaus, Wohnung über einem Café.
  **Keine Quatschhäuser** aus Essen, Tieren oder Gegenständen (Honighaus, Kuchenhaus, Donuthaus …). So etwas darf höchstens eins von etwa zehn Häusern sein; das Honighaus vom 28.12.2026 zählt schon als eins, also frühestens wieder im März 2027. Es bleibt nur Vorbild dafür, **wie genau** gezeichnet wird, nicht für die Art von Haus.
- Kreativ wird es innen und im Detail: echte Baustile, schöne Materialien, stimmige Farben, besondere Möbel (Kamin, Leseecke im Erker, frei stehende Wanne, Küchenblock, Panoramafenster, Wendeltreppe in der Wand gemalt). Auch die Möbel sollen meist echt aussehen, nicht wie Tiere oder Essen.
- **1 bis 3 Stockwerke** (von Woche zu Woche abwechseln), **je 2 bis 3 Räume**. Nur ein Hochhaus darf mehr haben, 4 bis 6 Stockwerke, dann mit `hochhaus:true` bei `haus(…)`. Die Zahl der Stockwerke passt zur Vorderseite.
- **Reihenhaus**: zwei Häuser, die aneinandergebaut sind, mit zwei Türen, zwei Farben und einer Trennlinie in der Vorderseite. Innen gehört auf jedem Stockwerk der linke Raum zum linken und der rechte zum rechten Haus, jede Hälfte in ihrem eigenen Stil.
- Etagen von unten nach oben, eine heißt `eg` (sonst `keller`, `og`, `dach`).
- `fassade`: steht auf `GY`, Mitte ist `l.cx`, höchstens etwa 60 bis `GY` hoch, `breite` 620 bis 900. `on` = gehört schon jemandem, dann leuchten die Fenster (`<g class="wf" data-w="x,y,b,h"></g>` dahinter). Sie soll sich deutlich von den anderen Häusern in der Straße unterscheiden (Dachform, Material, Balkone, Garten). Tür etwas neben der Mitte: `tuer:±px`.
- `bild` eines Raums: 1600 breit, Wand bis `FY` (640). Reihenfolge: `wallC(farbe)`, dann Muster und Wandschmuck in `wd(…)` (verschwindet, wenn man die Wand selbst streicht), dann Fenster, dann `base(farbe)` und einer der Böden `woodFloor(a,b)` `tileFloor(a,b,größe)` `checkFloor(a,b)`.
  Links und rechts verdecken die Seitenwände je 132 Punkte.
- Fenster nur mit `fenster(x,y,b,h,rahmen,form,aussicht,vorhang)`; Formen 0–7 stehen in `js/frisch.js`, Aussicht `tag` (Wiesen), `stadt`, `meer` oder `berge`: nimm die, die zum Haus passt (Strandvilla `meer`, Berghütte `berge`, Hochhaus `stadt`).
- Wände so reich wie im Einkaufszentrum: Muster, Leisten, Nischen, Balken, Ranken, etwas Leuchtendes. Jeder Raum hat eine eigene Farbe und eine eigene Idee, alle zusammen passen zum Haus.
- **Kein `OB(…)`** und keine Möbel in der Wand. Alles, was man wegräumen können soll, steht in `sachen`: `['i',name,x,y,spiegeln,größe]`, eigene Möbel mit `'$schluessel'`.
- Räume dürfen ziemlich leer sein (drei bis sechs Sachen), aber was dasteht, ist besonders schön. Fünf bis neun eigene Möbel pro Haus, sie gehören danach zum Möbelmenü.
- Y-Werte: stehende Möbel an der Wand 740–800, vorne bis 930, Teppich 900–940, Hängelampe 280–320, Wandregal 340–420. Auf dem Bild nachsehen, dass nichts vor Fenstern oder ineinander steht.
