/* Neue Designs 6: Supermarkt. Frische Sachen werden angerichtet (ANR), Verpacktes kommt in andere Verpackungen. */
{
const FB=['#e05a47','#f2873d','#ffd23f','#8cc96b','#5ec7c2','#4fa3e0','#9b7ad8','#ff8fa3'];
const lab=(x,y,w,h,c,t,m)=>R(x-w/2,y,w,h,'#fff',5)+(m?m(x,y+h*.4,h*.5):'')+tx(x,y+h-6,Math.min(16,w/(t.length*.62)),t,dk(c,.35));
const VP={
 karton:(n,c,m)=>['im Karton',100,120,s=>cube(s,-34,-96,26,0,22,c,{top:lt(c,.4)})+lab(-4,-80,48,54,c,n,m)],
 flasche:(n,c,m)=>['in der Flasche',64,136,P('M-9 -124H9V-102Q24 -90 24 -68V0H-24V-68Q-24 -90 -9 -102Z',c)+R(-12,-134,24,14,'#fff',4)+lab(0,-60,48,44,c,n,m)+glz(-17,-66,4,56)],
 beutel:(n,c,m)=>['im Beutel',90,116,P('M-34 -104L34 -104Q40 -50 34 0H-34Q-40 -50 -34 -104Z',c)+R(-36,-110,72,12,dk(c,.15),2)+CL('M-30 -92H30','#fff',2.5)+lab(0,-80,54,56,c,n,m)],
 dose:(n,c,m)=>['in der Dose',70,90,R(-28,-76,56,70,c,5)+E(0,-76,28,7,'#e6e9ec')+E(0,-6,28,6,'#cfd6dd')+lab(0,-62,56,46,c,n,m)],
 glas:(n,c,m)=>['im Schraubglas',74,96,R(-30,-74,60,74,lt(c,.3),11)+R(-28,-88,56,17,'#e05a47',4)+lab(0,-56,44,42,c,n,m)+glz(-25,-64,5,48)],
 kanister:(n,c,m)=>['im Kanister',110,126,P('M-42 -88Q-42 -108 -22 -108H30Q42 -108 42 -94V0H-42Z',c)+R(-30,-98,34,15,'#fff',7)+R(18,-122,20,16,'#e05a47',3)+lab(0,-66,60,52,c,n,m)],
 becher:(n,c,m)=>['im Becher',80,82,P('M-32 -64H32L25 0H-25Z',c)+E(0,-65,34,7,'#fff')+lab(0,-54,42,40,c,n,m)],
 sack:(n,c,m)=>['im Sack',110,126,P('M-14 -108Q-26 -118 -20 -122H20Q26 -118 14 -108Q50 -80 44 0H-44Q-50 -80 -14 -108Z',lt(c,.35))+CL('M-16 -106H16','#8a5a3b',6)+lab(0,-72,56,52,c,n,m)],
 eimer:(n,c,m)=>['im Eimerchen',96,110,CL('M-34 -66Q0 -118 34 -66','#9aa3ad',4)+P('M-36 -66H36L28 0H-28Z',c)+E(0,-67,37,7,lt(c,.4))+lab(0,-54,48,42,c,n,m)],
 tube:(n,c,m)=>['in der Tube',64,124,P('M-26 -112H26L18 -20H-18Z',c)+R(-28,-118,56,10,dk(c,.2),2)+R(-13,-20,26,20,'#fff',4)+lab(0,-92,38,46,c,n,m)],
 spender:(n,c,m)=>['im Spender',84,136,hk6('M0 -92V-118H-26')+R(-12,-98,24,12,'#fff',3)+R(-28,-88,56,88,c,12)+lab(0,-66,46,48,c,n,m)],
 spray:(n,c,m)=>['zum Sprühen',80,136,P('M-12 -94H12L16 -124H-26V-110H-10Z','#fff')+CL('M-14 -110q-8 6 -4 14','#3b2622',4)+P('M-14 -94H14Q28 -80 28 -60V0H-28V-60Q-28 -80 -14 -94Z',c)+lab(0,-58,44,44,c,n,m)],
 baer:(n,c,m)=>['als Bärchen-Packung',90,120,C(-24,-96,12,c)+C(24,-96,12,c)+R(-34,-98,68,98,c,24)+gsi(0,-70,1.1)+lab(0,-46,46,38,c,n,m)],
 rund:(n,c,m)=>['in der runden Box',104,70,R(-44,-40,88,40,c,8)+E(0,-42,46,14,lt(c,.35))+(m?m(0,-43,18):'')+tx(0,-14,Math.min(17,80/(n.length*.6)),n,'#fff')]
};
function hk6(d){return CL(d,'#3b2622',13)+CL(d,'#cfd6dd',7)}
const zusatz={
 pack:(f,h)=>['Dreierpack',150,Math.round(h*1.1+16),[-42,0,42].map(x=>dn_(f,x,-6,h)).join('')+P(`M-68 ${-h*.42}H68V0H-68Z`,'#4fa3e0','opacity=".88"')+tx(0,-h*.12,h*.24,'3 für 2','#fff')],
 stapel:(f,h)=>['Stapel',150,Math.round(h*2.05+8),[-42,0,42].map(x=>dn_(f,x,0,h*.86)).join('')+[-21,21].map(x=>dn_(f,x,-h*.86,h*.86)).join('')+P(STAR(0,-h*1.72-6,14),'#ffd23f')],
 geschenk:(f,h)=>['Geschenkkorb',140,126,CL('M-46 -40Q0 -168 46 -40','#a5683f',6)+dn_(f,-20,-34,Math.min(h,62),-8)+dn_(f,20,-34,Math.min(h,62),8)+P('M-54 -44H54L42 0H-42Z','#d9a86c')+CL('M-50 -28H50M-46 -13H46','#a5683f',3)+P('M0 -44l-20 -11v20ZM0 -44l20 -11v20Z','#e63946')+C(0,-44,5,'#ff8fa3')],
 regal:(f,h)=>['Aufsteller',150,170,R(-56,-150,112,150,'#ffd23f',5)+P('M-56 -150Q0 -186 56 -150Z','#e63946')+tx(0,-152,15,'NEU!','#fff')+[-96,-46,4].slice(0,2).map((y,k)=>R(-48,y-44,96,48,'#fff8ec',3)+[-28,0,28].map(x=>dn_(f,x,y+2,40)).join('')).join('')+[-28,0,28].map(x=>dn_(f,x,-6,40)).join('')+R(-52,-8,104,8,'#e0ac1a',2)]
};
const G=(fam,n,arten,c='#4fa3e0',mo,mn)=>{if(!FAM[fam])return;const f=FAM[fam].ids[0],b=ITEM[f],m=mo||((x,y,h)=>dn_(f,x,y+h*.42,h));
 arten.split(' ').forEach(a=>{const[k,h]=a.split(':');
  if(VP[k]){const[v,w,hh,s]=VP[k](mn||n,c,m);DZ(fam,n+' '+v,w,hh,s)}
  else if(zusatz[k]){const[v,w,hh,s]=zusatz[k](f,+h||Math.min(78,b.h));DZ(fam,n+(k==='geschenk'?'-':' ')+v,w,hh,s)}
  else DZ(fam,...ANR[k](f,/gesicht|plusch|magnet/.test(k)?ITEM[f].name:n,...(h?[+h]:[])))})};
/* Obst, Gemüse, Brot: offen angerichtet */
const obst='kiste netz schale korb tuete folie gesicht glas teller';
G('w_apfel','Äpfel',obst+' eimer');G('w_birne','Birnen',obst+' eimer');G('w_orange','Orangen',obst);G('w_zitrone','Zitronen',obst);
G('w_banane','Bananen','kiste:46 schale:50 korb:54 tuete:64 folie:34 gesicht:56 teller:36 magnet:40');
G('w_trauben','Trauben','kiste:44 schale:44 korb:42 tuete:50 folie:38 gesicht:90 teller:48 glocke:60 netz');
G('w_beeren','Beeren','kiste:34 schale:36 korb tuete:36 folie:28 gesicht:64');G('w_beeren','Beeren','glas eimer','#e63946');
G('w_exotisch','Ananas','kiste:54 korb:56 tuete:60 gesicht:96 teller:56 schale:50 netz:40');
G('w_melone','Melonen','kiste:46 korb:44 gesicht:80 folie:34 teller:42 schale:42 netz:36');
G('w_tomaten','Tomaten',obst);G('w_paprika','Paprika',obst+' spiess');
G('w_gurke','Gurken','kiste:26 korb:28 tuete:30 folie:20 gesicht:44 teller:26 glas:22');
G('w_wurzel','Karotten','kiste:28 korb:30 tuete:30 folie:20 gesicht:44 teller:26 eimer:30');
G('w_kohl','Brokkoli','kiste korb tuete gesicht schale teller netz');
G('w_netz','Kartoffeln','kiste:40 korb:40 tuete:44 schale:40 eimer:42 gesicht:80');G('w_netz','Kartoffeln','sack','#c98a5a');
G('w_frisch','Mais','kiste:26 korb:28 tuete:30 folie:20 gesicht:44 teller:26 schale:28');
G('w_brot','Brote','korb:34 tuete:38 kiste:32 glocke:44 gesicht:56 teller:30');
G('w_brotkorb','Brotkorb','tuete:40 kiste:34 gesicht:60 teller:34 glocke:44 karton:36 korb:34');
G('w_eier','Eier','korb:34 schale:34 kiste:30 gesicht:50 teller:32 glocke:42 karton:32 tuete:36');
G('w_kaese','Käse','teller:32 glocke:44 korb:34 folie:28 gesicht:54 kiste:32 tuete:36');
G('w_fisch','Fisch','teller:34 folie:30 korb:34 gesicht:58 kiste:34 schale:32 eimer:36');
G('w_fleisch','Hähnchen','teller:32 folie:26 gesicht:52 kiste:30 glocke:40 spiess:26 schale:30');
G('w_eis_stiel','Eis am Stiel','eimer:58 glas:40 karton:48 gesicht:92 korb:52 tuete:56 kiste:50');
/* Verpacktes */
G('w_muesli','Müsli','beutel dose glas becher eimer pack stapel:70','#f2873d');
G('w_nudeln','Nudeln','karton beutel dose glas sack rund pack:80','#ffd23f');
G('w_vorrat','Reis','karton dose glas sack kanister baer pack:76 beutel','#8cc96b');
G('w_sosse','Soße','karton kanister glas eimer pack:66','#e05a47');G('w_sosse','Soße','tube dose','#e8b93a');
G('w_dose','Tomaten','glas becher karton pack stapel eimer rund','#4fa3e0');
G('w_aufstrich','Honig','tube eimer becher baer pack karton rund','#e8b93a');
G('w_milch','Milch','flasche kanister beutel becher pack:80 baer glas','#4fa3e0');
G('w_joghurt','Joghurt','glas eimer flasche tube pack:46 baer karton','#ff8fa3');
G('w_wasser','Wasser','kanister dose karton glas pack:84 becher stapel:64','#8fd0f5');
G('w_saft','Saft','flasche dose kanister glas pack:80 beutel becher','#f2873d');
G('w_chips','Chips','dose karton eimer rund becher pack:74 baer sack stapel:64','#f2873d');
G('w_schoko','Schoko','karton dose glas rund baer eimer geschenk beutel becher','#8a5a3b');
G('w_gummi','Bärchen','dose glas eimer rund baer pack:70 becher karton geschenk','#ff6f91');
G('w_papier','Papier','karton beutel pack:60 stapel:50 rund geschenk sack','#8fd0f5');
G('w_bad','Dusche','tube spender flasche baer pack:78 karton','#5ec7c2');
G('w_putzen','Putzen','spray kanister eimer karton pack:78 beutel spender','#8cc96b');
G('w_tk_pizza','Pizza','rund beutel folie:30 pack:64 stapel:52 gesicht:80 karton','#e05a47');
G('w_eiscreme','Eis','becher eimer rund karton pack:52 dose baer','#ffb3c9');
G('w_tk_gemuese','Gemüse','karton beutel eimer dose rund pack:70 stapel:60','#8cc96b');
G('w_farbdose','Farbe','tube eimer flasche spray kanister pack:58 stapel:52 becher karton','#9b7ad8');
/* Laden-Sachen mit eigenen Formen */
const S=(n,w,h,s)=>DZ('w_schuhe',n,w,h,s),so=(c)=>R(-38,-7,76,7,c,3);
S('Sandale',80,40,so('#c98a5a')+P('M-34 -8Q-34 -30 -18 -30L-12 -8ZM2 -8Q8 -26 24 -22L34 -8Z','#ff8fa3'));
S('Ballerina',84,36,P('M-38 -24Q-24 -26 -18 -12Q0 -12 10 -20Q34 -18 38 -4Q30 0 -36 0Q-42 -12 -38 -24Z','#ff9fd0')+P('M12 -20l-8 -6v10ZM12 -20l8 -6v10Z','#fff'));
S('Flip-Flops',90,34,[[-20,'#5ec7c2'],[20,'#5ec7c2']].map(([x,c])=>E(x,-9,18,9,c)+CL(`M${x-10} -8Q${x} -26 ${x+10} -8`,'#ffd23f',4)).join(''));
S('Hoher Schuh',80,56,P('M-34 -48Q-24 -50 -18 -30Q10 -14 36 -4V0H8Q-10 -14 -22 -16L-26 0H-32Q-28 -20 -34 -48Z','#e63946'));
S('Rollschuh',84,76,P('M-28 -72H4V-44Q34 -40 34 -20H-28Z','#fff')+R(-32,-22,68,8,'#ff6f91',3)+[-22,-2,22].map(x=>C(x,-7,7,'#ffd23f')).join('')+CL('M-10 -62h12M-10 -52h12','#ff6f91',4));
S('Hasen-Pantoffel',84,56,E(16,-42,6,14,'#fff')+E(30,-40,6,14,'#fff')+P('M-36 -20Q-10 -24 0 -32Q36 -34 38 -10Q36 0 -34 0Q-42 -10 -36 -20Z','#fff')+C(20,-18,2.5,'#3b2622',N)+C(30,-18,2.5,'#3b2622',N)+C(26,-12,2.5,'#ff8fa3',N));
S('Wanderstiefel',84,70,P('M-30 -66H4V-36Q38 -34 38 -10H-32Z','#8a5a3b')+so('#3b3f46')+CL('M-6 -56h12M-4 -46h12M0 -36h12','#ffd23f',4));
S('Schlittschuh',90,80,P('M-28 -76H4V-46Q34 -42 34 -22H-30Z','#8fd0f5')+CL('M-20 -22V-8M20 -22V-8M-36 -6H34Q42 -6 42 -14','#9aa3ad',5)+CL('M-12 -66h12M-12 -56h12','#fff',4));
const K=(n,w,h,s)=>DZ('w_schuhkarton',n,w,h,s);
K('Offener Schuhkarton',90,64,P('M-38 -34L-44 -58H36L38 -34Z','#c98a5a')+dn_('w_turnschuh',0,-24,28)+R(-40,-32,80,32,'#d9a86c',3)+tx(0,-9,18,'42','#8a5230'));
K('Schuhkarton-Stapel',90,96,[['#e63946',0],['#4fa3e0',-30],['#ffd23f',-60]].map(([c,y])=>R(-36,y-24,72,24,c,2)+R(-39,y-30,78,10,lt(c,.3),2)).join(''));
K('Schuh-Tüte',84,100,CL('M-14 -76Q-14 -98 0 -98Q14 -98 14 -76','#a5683f',4)+R(-34,-78,68,78,'#ff8fa3',3)+dn_('w_turnschuh_blau',0,-26,26));
K('Runde Hut-Schuh-Box',90,64,R(-36,-44,72,44,'#9b7ad8',4)+E(0,-46,40,10,'#dccbff')+P('M0 -50l-14 -9v14ZM0 -50l14 -9v14Z','#ffd23f'));
K('Schuh-Koffer',96,70,CL('M-12 -56Q-12 -68 0 -68Q12 -68 12 -56','#3b3f46',5)+R(-42,-56,84,56,'#5ec7c2',8)+CL('M-42 -28H42','#3d9c97',4)+R(-7,-34,14,12,'#ffd23f',3));
K('Geschenk-Schuhkarton',88,62,R(-38,-34,76,34,'#8cc96b',3)+R(-41,-44,82,12,'#a9dd8a',3)+R(-6,-44,12,44,'#e63946',0)+P('M0 -46l-16 -10v14ZM0 -46l16 -10v14Z','#e63946'));
K('Glas-Schuhbox',96,64,dn_('w_turnschuh_gelb',0,-5,32)+R(-42,-52,84,52,'#dff3fb',6,'opacity=".45"')+R(-42,-52,84,52,'none',6)+R(-44,-58,88,10,'#cfd6dd',3));
K('Schuh-Schublade',96,54,R(-42,-48,84,48,'#c98a5a',4)+R(-36,-40,72,32,'#e8c194',3)+R(-12,-28,24,8,'#8a5230',3));
K('Gestreifter Karton',88,54,R(-38,-40,76,40,'#fff',3)+[-30,-10,10,28].map(x=>R(x-5,-40,10,40,'#ff6f91',0,N)).join('')+R(-41,-50,82,14,'#ff8fa3',3)+R(-38,-36,76,36,'none',3));
const P_=(n,w,h,s)=>DZ('w_schaukelpferd',n,w,h,s),kuf=(c='#c98a5a')=>CL('M-66 -16Q0 16 66 -16','#3b2622',14)+CL('M-66 -16Q0 16 66 -16',c,8);
P_('Schaukel-Elefant',160,130,kuf()+[-30,16].map(x=>R(x,-36,16,30,'#8fa3b5',4)).join('')+E(-4,-62,48,32,'#a9bccb')+C(44,-78,27,'#a9bccb')+E(36,-78,15,20,'#c6d4df')+CL('M62 -70Q76 -60 66 -40','#3b2622',15)+CL('M62 -70Q76 -60 66 -40','#a9bccb',9)+C(56,-84,3.5,'#3b2622',N)+R(-22,-98,34,12,'#ff8fa3',5));
P_('Schaukel-Dino',160,140,kuf('#ffd23f')+P('M-68 -50Q-50 -96 0 -90Q20 -90 26 -110Q40 -134 64 -116Q74 -100 50 -94Q50 -40 10 -36H-30Q-50 -36 -68 -50Z','#8cc96b')+[-30,-6,16].map(x=>P(`M${x-8} -88l8 -16l9 15Z`,'#f2873d')).join('')+[-28,8].map(x=>R(x,-40,16,32,'#6fae55',4)).join('')+C(50,-112,3.5,'#3b2622',N));
P_('Schaukel-Motorrad',160,120,kuf('#4fa3e0')+C(-34,-32,20,'#3b3f46')+C(36,-32,20,'#3b3f46')+C(-34,-32,8,'#cfd6dd')+C(36,-32,8,'#cfd6dd')+P('M-46 -58Q0 -84 34 -62L20 -36H-26Z','#e63946')+R(-40,-72,40,10,'#3b3f46',5)+CL('M30 -60L40 -94H24','#3b2622',7));
P_('Schaukel-Schaf',150,120,kuf('#8a5230')+[-26,14].map(x=>R(x,-34,12,28,'#4a4a58',4)).join('')+[[-34,-56],[-10,-68],[16,-66],[-16,-48],[12,-46],[-2,-58]].map(([x,y])=>C(x,y,20,'#fff')).join('')+E(44,-72,16,20,'#4a4a58')+C(48,-76,3,'#fff',N)+C(38,-90,10,'#fff'));
P_('Schaukel-Rakete',150,130,kuf('#e63946')+P('M-60 -56L-74 -84L-44 -76ZM-60 -46L-74 -22L-44 -30Z','#e63946')+P('M-60 -76H20Q56 -72 68 -52Q56 -32 20 -28H-60Z','#f4f6f8')+C(24,-54,12,'#8fd0f5')+R(-34,-88,36,14,'#ffd23f',6));
P_('Schaukel-Schwan',150,140,kuf('#ffd23f')+P('M-62 -66Q-50 -18 4 -18Q50 -18 46 -56Q0 -80 -62 -66Z','#fff')+CL('M36 -50Q62 -74 44 -100Q36 -118 54 -122','#3b2622',19)+CL('M36 -50Q62 -74 44 -100Q36 -118 54 -122','#fff',12)+P('M58 -128l18 7l-18 6Z','#f2873d')+C(52,-123,3,'#3b2622',N));
P_('Schaukel-Boot',160,110,kuf('#8a5230')+P('M-66 -56H66Q54 -14 0 -14Q-54 -14 -66 -56Z','#4fa3e0')+CL('M-58 -40H58','#fff',5)+R(-20,-70,40,14,'#c98a5a',4)+CL('M-46 -56V-96M-46 -96l22 10l-22 9','#e63946',4));
P_('Schaukel-Einhorn',160,150,kuf('#ff9fd0')+[-34,18].map(x=>R(x,-40,14,32,'#fff',4)).join('')+R(-50,-78,90,42,'#fff',20)+P('M18 -70L32 -122Q56 -128 62 -108L70 -92L46 -88L38 -58Z','#fff')+P('M34 -120L38 -146L48 -120Z','#ffd23f')+C(48,-108,3,'#3b2622',N)+CL('M28 -118Q8 -100 16 -72','#9b7ad8',9)+CL('M-48 -70q-20 6 -16 28','#9b7ad8',8));
P_('Schaukel-Biene',150,120,kuf('#8cc96b')+E(-14,-86,20,14,'#dff3fb')+E(10,-90,20,14,'#dff3fb')+E(0,-52,48,30,'#ffd23f')+CL('M-16 -78V-26M8 -80V-24','#3b2622',9)+C(40,-60,18,'#ffd23f')+C(46,-64,3,'#3b2622',N)+CL('M38 -78l-4 -14M48 -76l4 -14','#3b2622',3));
const O=(n,w,h,s)=>DZ('w_koffer',n,w,h,s);
O('Roll-Koffer',80,130,CL('M-12 -96V-122H12V-96','#3b2622',9)+CL('M-12 -96V-122H12V-96','#9aa3ad',4)+R(-30,-98,60,90,'#ff8fa3',9)+[-14,0,14].map(x=>CL(`M${x} -88V-18`,'#ff6f91',4)).join('')+C(-18,-5,6,'#3b3f46')+C(18,-5,6,'#3b3f46'));
O('Leder-Koffer',110,80,CL('M-14 -62Q-14 -76 0 -76Q14 -76 14 -62','#5b3a22',6)+R(-48,-62,96,62,'#a5683f',6)+[-30,20].map(x=>R(x,-62,11,62,'#6b4128',1)+R(x-1,-38,13,10,'#e8b93a',2)).join(''));
O('Bären-Koffer',100,100,C(-28,-78,12,'#c9935f')+C(28,-78,12,'#c9935f')+R(-42,-80,84,76,'#c9935f',22)+gsi(0,-46,1.3)+E(0,-34,9,6,'#f0d3b0')+C(-24,-3,5,'#3b3f46')+C(24,-3,5,'#3b3f46'));
O('Reisetasche',130,80,CL('M-24 -54Q-24 -76 0 -76Q24 -76 24 -54','#26508a',6)+R(-56,-58,112,58,'#4fa3e0',20)+R(-24,-40,48,26,'#8fd0f5',6)+CL('M-46 -50H46','#26508a',4));
O('Aktenkoffer',110,76,CL('M-14 -60V-70H14V-60','#3b2622',8)+R(-48,-60,96,58,'#3b3f46',5)+CL('M-48 -34H48','#6c757d',3)+[-26,26].map(x=>R(x-6,-40,12,10,'#e8b93a',2)).join(''));
O('Aufkleber-Koffer',106,84,CL('M-14 -66Q-14 -78 0 -78Q14 -78 14 -66','#8a5230',5)+R(-46,-66,92,64,'#e8c194',8)+P(STAR(-24,-42,12),'#e63946')+C(14,-46,11,'#4fa3e0')+P(HEART(26,-18,9),'#ff6f91')+R(-34,-22,28,13,'#8cc96b',2));
O('Haustier-Koffer',116,94,CL('M-16 -78Q-16 -92 0 -92Q16 -92 16 -78','#3b3f46',5)+R(-50,-80,100,78,'#8cc96b',14)+R(-34,-62,68,42,'#3b2516',6)+C(0,-40,15,'#f2a65a')+gsi(0,-42,.6)+CL('M-20 -62V-20M20 -62V-20','#cfd6dd',4));
O('Kinder-Koffer zum Reiten',120,86,CL('M34 -58L50 -80','#3b2622',7)+C(-38,-10,10,'#ffd23f')+C(36,-10,10,'#ffd23f')+P('M-54 -34Q-54 -62 -30 -60Q0 -44 34 -62Q56 -60 54 -34Q50 -10 0 -10Q-50 -10 -54 -34Z','#ff6f7f')+C(-38,-40,5,'#fff')+C(-38,-40,2.5,'#3b2622',N));
O('Schatz-Koffer offen',120,94,P('M-46 -44L-54 -88H54L46 -44Z','#7a5cc0')+[[-22,-46,'#ffd23f'],[0,-52,'#5ec7c2'],[22,-46,'#ff8fa3']].map(([x,y,c])=>R(x-12,y-10,24,20,c,4)).join('')+R(-50,-44,100,44,'#9b7ad8',6)+R(-8,-44,16,14,'#ffd23f',3));
/* Einkaufstüten: hinten Tasche, vorne Bild (als ein Ding, Ware schaut oben raus) */
const U=(n,w,h,s)=>DZ('tuete',n,w,h,s);
U('Stoff-Beutel',110,150,CL('M-24 -96Q-24 -142 0 -142Q24 -142 24 -96','#a5683f',5)+P('M-40 -98H40L46 0H-46Z','#fff3d8')+P(HEART(0,-46,20),'#ff6f91',N));
U('Netz-Beutel mit Obst',110,150,CL('M-20 -90Q-20 -140 0 -140Q20 -140 20 -90','#8cc96b',5)+dn_('w_apfel',-16,-14,34)+dn_('w_orange',16,-14,34)+dn_('w_zitrone',0,-44,28)+CL('M-28 -92Q-54 -30 0 -2Q54 -30 28 -92ZM-38 -64L22 -10M38 -64L-22 -10M-28 -92L42 -36M28 -92L-42 -36','#5e9a4a',2.5));
U('Bären-Tüte',110,150,C(-30,-108,13,'#c9935f')+C(30,-108,13,'#c9935f')+CL('M-14 -108Q-14 -138 0 -138Q14 -138 14 -108','#8a5230',5)+R(-42,-110,84,108,'#c9935f',12)+gsi(0,-60,1.5)+E(0,-46,10,7,'#f0d3b0'));
U('Kleine Papiertüte',90,120,P('M-32 -96L-22 -88L-11 -98L0 -88L11 -98L22 -88L32 -96L30 0H-30Z','#d9b48a')+dn_('w_apfel',0,-14,40)+tx(0,-66,15,'Frisch','#8a5230'));
U('Rucksack-Tüte',110,140,CL('M-26 -110Q-50 -60 -30 -8M26 -110Q50 -60 30 -8','#3b2622',8)+R(-36,-114,72,112,'#5ec7c2',12)+R(-26,-50,52,36,'#c6f0ec',6)+CL('M-28 -84H28','#3d9c97',4));
U('Geschenk-Tüte Stern',100,140,CL('M-18 -92Q-18 -128 0 -128Q18 -128 18 -92','#e8b93a',4)+P('M-20 -90L-10 -112L0 -96L12 -114L20 -90Z','#fff')+R(-36,-92,72,92,'#9b7ad8',3)+P(STAR(0,-46,22),'#ffd23f'));
U('Kühl-Tasche',120,120,CL('M-24 -84Q-24 -112 0 -112Q24 -112 24 -84','#26508a',6)+R(-48,-86,96,84,'#cfe6f5',9)+CL('M0 -66V-22M-19 -55L19 -33M19 -55L-19 -33','#4fa3e0',5)+CL('M-44 -76H44','#4fa3e0',4));
U('Korb-Tasche',130,120,CL('M-30 -62Q0 -136 30 -62','#8a5230',7)+dn_('w_baguette',0,-54,24,-20)+P('M-54 -66H54L40 0H-40Z','#e8c86a')+CL('M-50 -48H50M-46 -30H46M-42 -12H42','#c79a2a',4)+petals(5,30,-54,8,6,8,'#ff8fa3')+C(30,-54,4,'#fff'));
}
