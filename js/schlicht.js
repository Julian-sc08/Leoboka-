/* Schlichter Anfang: Neue Etagen haben nur das Nötigste (im Laden die Regale und Truhen, im Café Theke und Stühle), den Rest richtet man selbst ein.
   Das gilt nur für neue Spielstände und neu freigeschaltete Häuser. In Spielständen, die es schon gab, bleiben alle offenen Etagen genau, wie sie sind (Merker 'voll:<Etage>'). */
const GRUND={ /* Raum → Namen der Dinge; ':2' = nur die ersten zwei */
 waschkeller:'Boiler,Kellerregal,Lampe',werkstatt:'Werkzeugwand,Lampe',
 flur:'Tür,Garderobe,Schuhbank,Fußmatte,Lampe',wohnzimmer:'Kamin,Heizung,Lampe',kueche:'Küchenschrank,Hängeschrank,Arbeitsplatte,Kochplatte,Küchentheke,Lampe',garten:'Gartenhaus,Apfelbaum,Tür,Teich',
 kinderzimmer:'Würfelregal,Heizung',bad:'Regalbrett:1',schlafzimmer:'Heizung,Lampe',spielzimmer:'Tafel,Würfelregal',dachboden:'Glühbirne',terrasse:'Lichterkette,Blumenkasten',
 lager:'Lagerregal,Palette,Sackkarre,Paket:5',obst:'Obststand,Gemüse-Insel,Schild:1',markt:'Supermarkt-Regal,Bäckerei-Regal,Kühltruhe,Kühlregal,Schild',
 mode:'Würfelregal,Spiegel,Schild,Kleiderstange,Kleid,Schneiderpuppe',umkleide:'Umkleide-Vorhang,Bank,Schild,Spiegel:1',
 cafe:'Schild:1,Lampe,Regalbrett:2',theke:'Theke,Rückschrank,Tafel,Kuchenvitrine,Kasse',draussen:'Straßenlaterne,Bank,Herbstbaum:2,Mülltonne',backstube:'Backofen,Blechwagen,Regalbrett:2,Mehlsack:2',dachcafe:'Sonnenschirm,Lichterkette,Eiswagen',
 empfang:'Empfangstresen,Schild,Computer,Kreuz,Wasserspender',wartezimmer:'Wartestuhl,Anzeige,Spieltisch',behandlung:'Behandlungsliege,Medizinschrank,Arztlampe,Sehtafel:1,Waage',roentgen:'Röntgengerät,Röntgentisch,Röntgenbild:1,Schalttafel,Schild:1',
 krankenzimmer:'Vorhangstange,Vorhang,Herzmonitor,Tropf,Nachttisch',heli:'Windsack,Treppenhaus,Leitkegel',
 mensa:'Essensausgabe,Küchentheke,Glasscheibe,Speiseplan,Warmhalteschale',eingang:'Spind,Schild,Pinnwand,Hakenleiste',klasse:'Tafel,Lehrerpult,Würfelregal,Uhr',kunst:'Würfelregal,Maltisch,Trockenständer',musik:'Lautsprecher,Runder Teppich,Notenständer:1',sternwarte:'Teleskop,Antenne,Schränkchen',
 tierladen:'Käfigregal,Ladentheke,Schild,Kasse',aquarien:'Aquarium,Aquariumkies,Schild:1',tierpension:'Hundehütte,Kratzsäule,Kletterbrett',hundewiese:'Hundehütte,Sprungreifen,Hürde,Wasserhahn',
 camper:'Küchenzeile,Hängeschrank,Dachbox,Lampe:1',zeltplatz:'Tanne,Steg,Segelboot'};
/* Erste Möbel und Figuren aus DEF, die auch im schlichten Raum da sind */
const GRUNDM={'haus:eg':'teppich2 sofa lampe herd kuehlschrank tisch stuhl mia tom','haus:og1':'bett badewanne toilette waschbecken noah','haus:og2':'bett schrank','haus:keller':'waschmaschine werkbank','haus:dach':'',
 'laden:eg':'wagen kasse ben','laden:keller':'','laden:og1':'kleiderstaender hocker','cafe:eg':'tisch stuhl kaffeemaschine paul','cafe:og1':'tisch','cafe:dach':'tisch hocker',
 'klinik:eg':'ada','klinik:og1':'rollstuhl','klinik:og2':'krankenbett','schule:eg':'schulbank kim','schule:og1':'staffelei klavier','schule:keller':'tisch','schule:dach':'teleskop',
 'tiere:eg':'hundekorb welpe lina','tiere:og1':'hundekorb welpe emil','tiere:dach':'hund','camping:eg':'zelt lagerfeuer campingstuhl noah'};
/* Unordnung zum Aufräumen gibt es nur noch in Kinder- und Spielzimmer */
const MESSNEU=new Set(['haus:og1','haus:og2']);
const messDa=(s,k)=>MESSNEU.has(k)||!!s.flags['mess:'+k]||!!s.flags['voll:'+k];

const GRUNDC={};
/* Räume im Einkaufszentrum (m_…) sind immer komplett eingerichtet */
function grundIn(r,name,nr){if(r.startsWith('m_'))return true;const g=GRUNDC[r]??=Object.fromEntries((GRUND[r]||'').split(',').filter(Boolean).map(q=>{const[n,c]=q.split(':');return[n,+c||99]}));return nr<=(g[name]||0)}
for(const r in PROPS)PROPS[r].forEach(id=>{const it=ITEM[id],nr=+it.key.slice(it.name.length)||1;it.grund=grundIn(r,it.name,nr)});
const isVoll=key=>!!(typeof S!=='undefined'&&S&&S.flags&&S.flags['voll:'+key]);
/* gehört das Ding zur Einrichtung dieser Etage? */
const basis=id=>{const it=ITEM[id];return!Aussen.RAUS.has(id)&&(it.grund||isVoll(it.floor))};
const floorProps=key=>allProps(key).filter(basis);
const defOf=key=>{const g=GRUNDM[key];if(g===undefined||isVoll(key))return DEF[key]||[];const w=new Set(g.split(' '));return(DEF[key]||[]).filter(r=>w.has(r[1]))};

/* Alte Spielstände: an der Einrichtung wird nichts geändert, die offenen Etagen werden nur als 'voll' gemerkt */
function schlichtAlt(s){
 if(s.flags.schlicht)return;s.flags.schlicht=1;
 for(const k of [...Object.keys(s.scenes),...(s.own.f||[])])s.flags['voll:'+k]=1;
}
/* Vorschaubild ohne das, was am Anfang nicht drin ist */
function schlichtBild(s,r,n){
 const re=/<(\/?)g\b([^>]*)>/g;let out='',last=0,depth=0,m;
 while(m=re.exec(s)){
  if(depth){depth+=m[1]?-1:1;if(!depth)last=re.lastIndex;continue}
  if(m[1]||!m[2].startsWith(' class="ob"'))continue;
  const name=(m[2].match(/ data-n="([^"]*)"/)||[])[1];n[name]=(n[name]||0)+1;
  if(!grundIn(r,name,n[name])){out+=s.slice(last,m.index);depth=1}
 }
 return out+(depth?'':s.slice(last));
}
/* Raum leeren: alles weg außer Figuren und Waren */
function raumLeer(r){
 const k=curRooms().indexOf(r),a=k*1600,b=a+1600,sc=scene();if(k<0)return 0;let n=0;
 for(let i=sc.length-1;i>=0;i--){const o=sc[i];if(o.k==='c'||o.x<a||o.x>=b)continue;n++;unlinkAt(i);sc.splice(i,1)}
 return n;
}
