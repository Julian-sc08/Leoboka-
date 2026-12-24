/* Supermarkt: echte Waren zum Nehmen und Kaufen.
   Dazu Schuhe und andere Sachen, die vorher fest auf den Boden gemalt waren und jetzt aufgeräumt werden können. */
CAT.l='Supermarkt';
const WAREN=[];
{
const INK='#3b2622';
const sh=(d,o=.15)=>P(d,'#2b1d1a',`class="n" opacity="${o}"`);
const gl=(x,y,rx,ry,o=.55,r=0)=>`<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="#fff" class="n" opacity="${o}"${r?` transform="rotate(${r} ${x} ${y})"`:''}/>`;
const T=(x,y,t,fs,c='#fff',w=700)=>`<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${c}" font-family="Fredoka,sans-serif" font-weight="${w}" class="n">${t}</text>`;
const leaf=(x,y,l,a,c='#5ea84a')=>`<g transform="translate(${x} ${y}) rotate(${a})">${P(`M0 0Q${l*.5} ${-l*.45} ${l} 0Q${l*.5} ${l*.45} 0 0Z`,c)}${CL(`M2 0H${l*.82}`,dk(c,.28),1.5)}</g>`;
const tr=(x,y,a,s,inner)=>`<g transform="translate(${x} ${y})${a?` rotate(${a})`:''}${s&&s!==1?` scale(${s})`:''}">${inner}</g>`;
const dots=(pts,c,r=1.4,o=.5)=>pts.map(([x,y])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" class="n" opacity="${o}"/>`).join('');
const W=(id,name,price,w,h,svg,cat='l')=>{mk2(id,name,cat,price,w,h,svg);WAREN.push(id);return ITEM[id]};
const fam=(key,name,ids)=>famDef(key,name,ids);

/* ---------- Obst ---------- */
const apple=(c,b)=>P('M0 -44C-8 -50 -27 -52 -29 -32C-31 -12 -18 0 -8 0C-4 0 -2 -2 0 -2C2 -2 4 0 8 0C18 0 31 -12 29 -32C27 -52 8 -50 0 -44Z',c)
 +P('M-21 -40C-29 -28 -25 -12 -12 -4C-21 -15 -23 -27 -21 -40Z',b,'class="n" opacity=".6"')+CL('M-14 -36q-4 10 -1 20M-6 -40q-3 9 -1 16',b,2.2)
 +sh('M29 -32C31 -12 18 0 8 0C4 0 2 -2 0 -2C14 -6 22 -18 20 -36C24 -39 28 -37 29 -32Z',.2)+gl(-15,-32,5,9,.6,20)
 +CL('M0 -44Q1 -54 6 -59','#6b4226',3.4)+leaf(4,-53,18,-30);
fam('w_apfel','Apfel',[
 W('w_apfel','Roter Apfel',3,62,64,apple('#d8323c','#f4a24a')).id,
 W('w_apfel_gruen','Grüner Apfel',3,62,64,apple('#93c447','#dfe878')).id,
 W('w_apfel_gelb','Gelber Apfel',3,62,64,apple('#f2cf45','#ea7a3c')).id]);

const pear=c=>P('M0 -60C-6 -60 -9 -52 -10 -43C-11 -33 -25 -29 -25 -15C-25 -4 -14 0 0 0C14 0 25 -4 25 -15C25 -29 11 -33 10 -43C9 -52 6 -60 0 -60Z',c)
 +sh('M25 -15C25 -4 14 0 0 0C11 -4 17 -10 17 -20C17 -29 9 -33 8 -42L10 -43C11 -33 25 -29 25 -15Z',.2)
 +dots([[-12,-20],[-6,-12],[6,-24],[10,-12],[-2,-34],[4,-40],[-14,-8],[14,-20]],dk(c,.4),1.3,.55)+gl(-13,-20,4,8,.55,15)
 +CL('M0 -60Q1 -68 -3 -72','#6b4226',3.2)+leaf(-1,-66,15,-150);
fam('w_birne','Birne',[
 W('w_birne','Grüne Birne',3,56,76,pear('#a9c94c')).id,
 W('w_birne_gelb','Gelbe Birne',3,56,76,pear('#e6c84e')).id,
 W('w_birne_rot','Rote Birne',3,56,76,pear('#c8693c')).id]);

const pores=(cx,cy,r,c)=>dots(Array.from({length:14},(_,k)=>{const a=k*2.4,d=r*(.25+((k*37)%60)/100);return[cx+Math.cos(a)*d,cy+Math.sin(a)*d]}),c,1.1,.35);
const citrus=(c,rx,ry,top)=>E(0,-ry,rx,ry,c)+pores(0,-ry,rx*.8,dk(c,.35))+sh(`M${rx} ${-ry}A${rx} ${ry} 0 0 1 ${-rx*.2} ${-ry*.02}A${rx*.8} ${ry*.85} 0 0 0 ${rx*.7} ${-ry*1.6}A${rx} ${ry} 0 0 1 ${rx} ${-ry}Z`,.16)
 +gl(-rx*.42,-ry*1.38,rx*.2,ry*.13,.6,-30)+(top?P(STAR(0,-ry*2+3,5),'#6b8f3a')+leaf(2,-ry*2+2,15,-35):C(0,-ry*2+3,2.2,'#6b8f3a',N));
fam('w_orange','Orange',[
 W('w_orange','Orange',3,56,56,citrus('#f39a24',26,26,1)).id,
 W('w_mandarine','Mandarine',3,56,48,citrus('#f7a531',26,21,1)).id,
 W('w_grapefruit','Grapefruit',3,62,60,citrus('#f4b26a',29,28,0)).id]);
const lemon=c=>P('M-30 -21Q-33 -25 -26 -27C-18 -42 18 -42 26 -27Q33 -25 30 -21Q33 -17 26 -15C18 0 -18 0 -26 -15Q-33 -17 -30 -21Z',c)
 +pores(0,-21,20,dk(c,.35))+sh('M26 -15C18 0 -18 0 -26 -15C-10 -7 12 -8 26 -24Q33 -25 30 -21Q33 -17 26 -15Z',.16)+gl(-10,-30,9,4,.6,-8);
fam('w_zitrone','Zitrone',[
 W('w_zitrone','Zitrone',3,66,46,lemon('#f6dc45')).id,
 W('w_limette','Limette',3,66,46,lemon('#9bc93e')).id,
 W('w_zitrone_halb','Halbe Zitrone',3,62,40,E(0,-18,28,18,'#f6dc45')+E(0,-18,22,13,'#fbeea0')+[0,60,120,180,240,300].map(a=>`<path d="M0 -18L${(Math.cos(a*Math.PI/180)*20).toFixed(1)} ${(-18+Math.sin(a*Math.PI/180)*11).toFixed(1)}" style="stroke:#f6dc45;stroke-width:2.4" class="n"/>`).join('')+C(0,-18,3,'#fff',N)).id]);

const banana=(c,tip='#5a3b22')=>P('M-50 -24C-38 4 26 6 44 -20L40 -30C20 -12 -30 -12 -50 -24Z',c)+P('M-50 -24C-38 4 26 6 44 -20L42 -24C24 -2 -34 -4 -50 -24Z',dk(c,.14),'class="n" opacity=".7"')+CL('M-44 -20C-28 -6 20 -4 41 -25',lt(c,.35),2)+C(-50,-24,3.2,tip,N)+P('M38 -31L46 -38L52 -34L45 -20Z','#7b8b3a');
const bunch=(c,n=3)=>[[-16,-10],[-6,-3],[5,4]].slice(3-n).map(([a,dy],k)=>`<g transform="translate(0 ${dy}) rotate(${a} 46 -28)">${banana(k<n-1?dk(c,.06):c)}</g>`).join('')+P('M40 -42L54 -46L57 -32L45 -24Z','#6a7a32');
fam('w_banane','Bananen',[
 W('w_banane','Bananen',3,112,62,tr(0,12,0,1,bunch('#f6d548'))).id,
 W('w_banane_gruen','Grüne Bananen',3,112,62,tr(0,12,0,1,bunch('#c8d95a'))).id,
 W('w_banane_eine','Eine Banane',2,106,40,tr(0,8,0,1,banana('#f6d548'))).id]);

const grapes=c=>{const pts=[[-15,-66],[-5,-68],[5,-68],[15,-66],[-19,-54],[-9,-55],[1,-56],[11,-55],[19,-52],[-13,-42],[-3,-43],[7,-43],[15,-40],[-8,-30],[2,-31],[11,-29],[-3,-18],[7,-18],[2,-7]];
 return CL('M0 -70Q4 -80 10 -84','#6b4226',3.2)+leaf(8,-80,22,-20,'#6fae55')+pts.map(([x,y])=>C(x,y,8.5,x>6?dk(c,.12):c)+C(x-2.6,y-2.8,2.2,'#fff','class="n" opacity=".55"')).join('')};
fam('w_trauben','Weintrauben',[
 W('w_trauben','Blaue Trauben',3,62,90,grapes('#7a52a8')).id,
 W('w_trauben_gruen','Grüne Trauben',3,62,90,grapes('#b7d36a')).id,
 W('w_trauben_rot','Rote Trauben',3,62,90,grapes('#b3405a')).id]);

const punnet=(berries,c='#5e9a6a')=>berries+P('M-36 -30H36L30 0H-30Z',c)+CL('M-28 -22H28M-26 -12H26',dk(c,.22),2)+[-20,-8,4,16].map(x=>R(x,-27,6,22,dk(c,.12),1,N)).join('')+R(-38,-34,76,7,lt(c,.15),3);
const sberry=(x,y,a)=>tr(x,y,a,1,P('M0 12C-10 4 -12 -6 -8 -10C-4 -13 4 -13 8 -10C12 -6 10 4 0 12Z','#e0313f')+dots([[-4,-4],[3,-5],[-2,2],[4,1],[0,7]],'#f6dc6a',1.1,.9)+P('M-8 -10L-3 -14L0 -11L3 -14L8 -10L3 -9L0 -7L-3 -9Z','#4f9a3f'));
const rasp=(x,y,c)=>[[-4,-3],[4,-3],[0,-7],[-4,4],[4,4],[0,0],[0,7]].map(([a,b])=>C(x+a,y+b,3.6,c)).join('');
fam('w_beeren','Beeren',[
 W('w_erdbeeren','Erdbeeren',4,80,58,punnet(sberry(-18,-36,-15)+sberry(0,-40,5)+sberry(18,-36,18)+sberry(-8,-30,-5)+sberry(10,-30,10))).id,
 W('w_himbeeren','Himbeeren',4,80,54,punnet(rasp(-18,-36,'#d6336c')+rasp(0,-40,'#c92a5f')+rasp(18,-36,'#d6336c')+rasp(-8,-30,'#e04878')+rasp(10,-30,'#d6336c'),'#3d7a8c')).id,
 W('w_blaubeeren','Blaubeeren',4,80,52,punnet([[-22,-34],[-12,-37],[-2,-38],[8,-37],[18,-35],[26,-32],[-16,-30],[-6,-31],[4,-31],[14,-30]].map(([x,y])=>C(x,y,6,'#4a5aa8')+C(x+1.5,y-2,1.5,'#9fb0e8',N)).join(''),'#e8e0d0')).id]);

const pine=P('M0 -126Q-6 -104 -14 -98Q-24 -112 -24 -128Q-14 -112 -8 -106Q-12 -124 0 -140Q12 -124 8 -106Q14 -112 24 -128Q24 -112 14 -98Q6 -104 0 -126Z','#4f9a3f')+E(0,-50,27,48,'#e8a43a')
 +CL('M-22 -80L18 -18M-26 -52L4 -4M-14 -94L24 -40M22 -80L-18 -18M26 -52L-4 -4M14 -94L-24 -40',dk('#e8a43a',.3),2.2)+sh('M27 -50A27 48 0 0 1 0 -2A24 44 0 0 0 16 -88A27 48 0 0 1 27 -50Z',.16)+gl(-12,-70,5,12,.4,15);
const mango=E(0,-28,24,30,'#f2b33d',`transform="rotate(-24 0 -28)"`)+P('M-16 -8C-24 -20 -20 -44 -2 -54C-14 -40 -14 -20 -16 -8Z','#e05a47','class="n" opacity=".55"')+P('M14 -50C24 -40 22 -20 10 -8C16 -22 16 -38 14 -50Z','#8cc96b','class="n" opacity=".6"')+gl(-8,-38,4,9,.55,-20)+CL('M4 -56q2 -6 6 -8','#6b4226',3);
const coco=C(0,-30,30,'#8a5a3b')+CL('M-20 -48q8 4 10 14M14 -52q-4 8 -2 16M-26 -26q10 -2 16 4M22 -30q-8 0 -14 6M-12 -10q4 -6 12 -6',dk('#8a5a3b',.3),2.2)+C(-7,-44,3.4,'#3b2622',N)+C(5,-44,3.4,'#3b2622',N)+C(-1,-36,3.4,'#3b2622',N)+sh('M30 -30A30 30 0 0 1 2 0A26 26 0 0 0 20 -52A30 30 0 0 1 30 -30Z',.18);
fam('w_exotisch','Exotische Früchte',[
 W('w_ananas','Ananas',6,60,144,pine).id,
 W('w_mango','Mango',5,60,64,mango).id,
 W('w_kokos','Kokosnuss',5,64,62,coco).id]);

const wmelon=E(0,-40,58,40,'#3f8f3a')+CL('M-44 -66Q-38 -40 -46 -14M-24 -76Q-18 -40 -26 -4M0 -80Q6 -40 0 0M24 -76Q30 -40 22 -4M44 -66Q50 -40 42 -14','#2c6b2a',5)+sh('M58 -40A58 40 0 0 1 0 0A52 36 0 0 0 46 -64A58 40 0 0 1 58 -40Z',.15)+gl(-26,-60,12,6,.4,-15);
const hmelon=E(0,-34,40,34,'#e8cf5a')+CL('M-30 -56q16 8 28 -4q10 12 26 4M-36 -36q18 8 34 -4q12 12 36 4M-30 -16q16 8 28 -4q10 12 26 4',dk('#e8cf5a',.25),1.6)+sh('M40 -34A40 34 0 0 1 0 0A36 30 0 0 0 32 -54A40 34 0 0 1 40 -34Z',.15)+gl(-18,-50,8,4,.5,-15);
const mslice=P('M-46 -6Q0 -62 46 -6Z','#e8414f')+P('M-46 -6Q0 -62 46 -6L48 0H-48Z','#3f8f3a')+P('M-44 -7Q0 -58 44 -7Z','#e8414f')+R(-46,-8,92,4,'#d8f0c0',1,N)+[[-18,-22],[0,-30],[18,-22],[-8,-16],[10,-16]].map(([x,y])=>E(x,y,2,3.2,'#2b1d1a',N)).join('');
fam('w_melone','Melone',[
 W('w_wassermelone','Wassermelone',5,120,84,wmelon).id,
 W('w_honigmelone','Honigmelone',5,84,72,hmelon).id,
 W('w_melonenstueck','Melonenstück',3,100,50,mslice).id]);

/* ---------- Gemüse ---------- */
const tomato=(x,y,r,c)=>C(x,y,r,c)+sh(`M${x+r} ${y}A${r} ${r} 0 0 1 ${x-r*.3} ${y+r*.95}A${r*.85} ${r*.85} 0 0 0 ${x+r*.6} ${y-r*.8}A${r} ${r} 0 0 1 ${x+r} ${y}Z`,.16)+gl(x-r*.4,y-r*.4,r*.2,r*.32,.6,25)+P(STAR(x,y-r+2,r*.38),'#4f9a3f');
const vine=c=>CL('M-30 -46Q-8 -56 28 -48','#4f9a3f',4)+CL('M-22 -48v8M0 -52v10M22 -48v8','#4f9a3f',3)+tomato(-22,-22,17,c)+tomato(0,-26,19,c)+tomato(22,-20,16,c);
fam('w_tomaten','Tomaten',[
 W('w_tomaten','Rispentomaten',3,84,60,vine('#e23b36')).id,
 W('w_tomaten_gelb','Gelbe Tomaten',3,84,60,vine('#f4c43d')).id,
 W('w_tomaten_klein','Cocktailtomaten',3,80,52,punnet([[-22,-36],[-10,-38],[2,-39],[14,-37],[25,-34],[-16,-30],[-4,-31],[8,-31],[20,-30]].map(([x,y])=>C(x,y,6.5,'#e23b36')+C(x-2,y-2,1.6,'#fff','class="n" opacity=".6"')).join(''),'#3d7a8c')).id]);
const pepper=c=>P('M-22 -48C-29 -42 -27 -14 -21 -6C-16 0 -6 -2 0 -4C6 -2 16 0 21 -6C27 -14 29 -42 22 -48C14 -54 6 -46 0 -48C-6 -46 -14 -54 -22 -48Z',c)+CL('M-8 -44Q-12 -24 -8 -5M8 -44Q12 -24 8 -5',dk(c,.22),2.2)+sh('M22 -48C29 -42 27 -14 21 -6C16 0 10 -2 8 -4C14 -12 16 -30 12 -46C16 -50 19 -50 22 -48Z',.18)+gl(-14,-34,4,9,.55,8)+P('M-6 -47Q0 -54 6 -47Z','#4f8a3a')+CL('M0 -50Q0 -60 6 -64','#4f8a3a',5);
fam('w_paprika','Paprika',[
 W('w_paprika','Rote Paprika',3,58,70,pepper('#d92f2f')).id,
 W('w_paprika_gelb','Gelbe Paprika',3,58,70,pepper('#f4c73b')).id,
 W('w_paprika_gruen','Grüne Paprika',3,58,70,pepper('#5ea84a')).id]);
const cuc=tr(0,-15,-6,1,R(-50,-11,100,22,'#3f7f34',11)+CL('M-40 -4H38M-36 4H34','#6fae55',2.4)+dots([[-30,-6],[-14,2],[2,-5],[18,3],[32,-4],[-22,5],[10,6]],'#c8e8a0',1.6,.8)+gl(-14,-6,20,2.4,.35));
const zucc=tr(0,-15,-6,1,R(-50,-12,100,24,'#4e8f3e',12)+CL('M-44 -3H40M-40 5H36','#7fbf62',3)+R(42,-6,14,10,'#5e7a3a',3)+gl(-14,-6,20,2.6,.35));
const aub=P('M-46 -16C-46 -34 -14 -34 10 -28C30 -24 40 -16 40 -8C40 4 20 4 0 2C-24 0 -46 2 -46 -16Z','#5b2a6e')+P('M34 -24Q44 -30 52 -22Q46 -14 38 -12Z','#4f8a3a')+CL('M48 -24q6 -6 8 -12','#4f8a3a',4)+gl(-20,-22,16,4,.4,-4);
fam('w_gurke','Gurke & Co.',[
 W('w_gurke','Gurke',3,112,40,cuc).id,
 W('w_zucchini','Zucchini',3,114,42,zucc).id,
 W('w_aubergine','Aubergine',3,112,46,aub).id]);
const carrot=(x,y,a,c='#f08a24')=>tr(x,y,a,1,P('M-40 -7Q-44 0 -40 7L34 2Q38 0 34 -2Z',c)+CL('M-28 -5v4M-14 -5v5M0 -4v4M14 -3v4',dk(c,.25),1.6)+P('M-40 -5Q-60 -18 -66 -10Q-58 -4 -40 0Q-60 4 -64 14Q-54 12 -40 5Z','#5ea84a'));
fam('w_wurzel','Wurzelgemüse',[
 W('w_karotten','Karotten',3,116,44,carrot(10,-28,-6)+carrot(14,-18,2)+carrot(8,-10,8)).id,
 W('w_radieschen','Radieschen',3,90,52,[[-14,-16],[2,-12],[16,-18]].map(([x,y])=>P(`M${x-14} ${y-10}Q${x-34} ${y-40} ${x-26} ${y-44}Q${x-12} ${y-34} ${x-4} ${y-14}Z`,'#5ea84a')+C(x,y,11,'#d6304f')+CL(`M${x+10} ${y+4}q10 4 14 2`,'#f3e1d6',2)+C(x-3,y-3,2.4,'#fff','class="n" opacity=".6"')).join('')).id,
 W('w_rote_bete','Rote Bete',3,90,58,[[-16,-18],[14,-16]].map(([x,y])=>P(`M${x-6} ${y-14}Q${x-16} ${y-42} ${x-6} ${y-46}Q${x+2} ${y-30} ${x+2} ${y-14}Z`,'#7a2d4a')+C(x,y,15,'#7a1f3d')+CL(`M${x+4} ${y+14}q2 8 8 10`,'#7a1f3d',2.4)+C(x-5,y-5,3,'#fff','class="n" opacity=".4"')).join('')).id]);
const floret=(pts,c,st)=>R(-8,-34,16,34,st,6)+CL('M-4 -30l-10 -8M4 -30l10 -8',st,6)+pts.map(([x,y,r])=>C(x,y,r,c)).join('')+pts.slice(0,4).map(([x,y,r])=>C(x-r*.3,y-r*.3,r*.3,lt(c,.35),N)).join('');
const flp=[[-18,-44,14],[0,-50,16],[18,-44,14],[-10,-60,12],[10,-60,12],[0,-66,10]];
fam('w_kohl','Kohl & Salat',[
 W('w_brokkoli','Brokkoli',3,72,82,floret(flp,'#3f8a3a','#a8c97a')).id,
 W('w_blumenkohl','Blumenkohl',3,78,78,P('M-36 -30Q-40 -4 0 -2Q40 -4 36 -30Q20 -14 0 -16Q-20 -14 -36 -30Z','#5ea84a')+floret(flp,'#f4efe0','#d8e8b8').replace(/<rect[^>]*>/,'')).id,
 W('w_salat','Kopfsalat',3,78,64,E(0,-28,36,28,'#8cc96b')+CL('M-28 -34Q-10 -54 10 -40M-8 -54Q12 -58 26 -36M-30 -18Q-6 -6 18 -16M-20 -26Q0 -36 20 -24',dk('#8cc96b',.25),2.4)+E(0,-30,14,12,'#c8e88a',N)+gl(-18,-40,8,4,.4,-20)).id]);
const netbag=(items,net,lab)=>P('M-31 -72Q-37 -40 -31 -4Q0 4 31 -4Q37 -40 31 -72Z','#fff8ec','class="n" opacity=".35"')+items+'<g opacity=".7">'+CL('M-24 -72L-20 -4M-8 -75L-6 1M8 -75L6 1M24 -72L20 -4M-34 -50H34M-34 -27H34',net,1.5)+'</g>'+CL('M-31 -72Q-37 -40 -31 -4Q0 4 31 -4Q37 -40 31 -72',net,2.4)+P('M-11 -82H11L8 -72H-8Z',net)+R(-17,-46,34,17,lab,4)+R(-12,-41,24,4,'#fff',1,N);
const spud=(x,y,c,r=13)=>E(x,y,r*1.25,r,c)+dots([[x-4,y-2],[x+5,y+2],[x,y-5]],dk(c,.4),1.2,.7);
fam('w_netz','Kartoffeln & Zwiebeln',[
 W('w_kartoffeln','Kartoffeln',3,74,84,netbag([[-13,-58],[12,-60],[-15,-34],[13,-36],[-2,-15]].map(([x,y])=>spud(x,y,'#d8a95f')).join(''),'#c0392b','#8cc96b')).id,
 W('w_zwiebeln','Zwiebeln',3,74,84,netbag([[-12,-60],[12,-62],[-14,-36],[10,-38],[-2,-16]].map(([x,y])=>P(`M${x} ${y-16}Q${x+3} ${y-10} ${x+12} ${y-4}Q${x+14} ${y+10} ${x} ${y+10}Q${x-14} ${y+10} ${x-12} ${y-4}Q${x-3} ${y-10} ${x} ${y-16}Z`,'#c8873a')+CL(`M${x-4} ${y-6}q2 8 0 14M${x+4} ${y-6}q-2 8 0 14`,dk('#c8873a',.3),1.4)).join(''),'#e05a47','#f2d15c')).id,
 W('w_knoblauch','Knoblauch',3,74,84,netbag([[-12,-58],[12,-60],[0,-36],[-12,-14],[12,-16]].map(([x,y])=>P(`M${x} ${y-14}Q${x+4} ${y-8} ${x+12} ${y}Q${x+12} ${y+10} ${x} ${y+10}Q${x-12} ${y+10} ${x-12} ${y}Q${x-4} ${y-8} ${x} ${y-14}Z`,'#f4efe6')+CL(`M${x} ${y-8}v16M${x-6} ${y-2}q0 8 2 11M${x+6} ${y-2}q0 8 -2 11`,'#d8cfc0',1.4)).join(''),'#9b7ad8','#fff8ec')).id]);
const corn=tr(0,-16,-8,1,P('M-46 0Q-30 -16 34 -12Q48 -10 50 0Q48 10 34 12Q-30 16 -46 0Z','#f4c63d')+Array.from({length:9},(_,k)=>CL(`M${-36+k*9} -11V11`,'#e0a92a',1.6)).join('')+CL('M-38 -5H44M-38 5H44','#e0a92a',1.4)+P('M-52 -2Q-36 -22 4 -16Q-28 -8 -30 4Z','#8cc96b')+P('M-52 2Q-36 22 4 16Q-28 8 -30 -4Z','#6fae55'));
const champ=punnet([[-20,-36],[-4,-40],[12,-38],[24,-33],[-12,-30],[6,-30]].map(([x,y])=>R(x-3,y,6,7,'#efe3cf',2)+P(`M${x-10} ${y+1}Q${x} ${y-14} ${x+10} ${y+1}Z`,'#e8dcc6')+C(x-3,y-5,1.8,'#fff','class="n" opacity=".7"')).join(''),'#3d5aa8');
const basil=P('M-22 -34L22 -34L16 0H-16Z','#c96a4a')+R(-24,-40,48,9,'#b55a3c',3)+[[-14,-50,-30],[0,-58,0],[14,-50,30],[-6,-66,-15],[8,-66,15],[0,-48,0]].map(([x,y,a])=>tr(x,y,a,1,E(0,0,8,12,'#4f9a3f')+CL('M0 -9V9','#3d7a31',1.4))).join('');
fam('w_frisch','Mais, Pilze & Kräuter',[
 W('w_mais','Maiskolben',3,110,40,corn).id,
 W('w_champignons','Champignons',3,80,52,champ).id,
 W('w_basilikum','Basilikum',4,56,84,basil).id]);

/* ---------- Brot ---------- */
const loaf=P('M-44 0Q-50 -30 -20 -42Q0 -48 20 -42Q50 -30 44 0Z','#c98a4a')+CL('M-26 -30q8 10 6 22M-6 -38q8 12 6 26M14 -36q8 10 6 24',dk('#c98a4a',.35),3)+dots([[-30,-24],[-10,-30],[10,-28],[28,-20],[-18,-12],[22,-10]],'#fff',2,.55)+sh('M44 0Q50 -30 20 -42Q36 -26 30 0Z',.15);
const toast=P('M-28 0V-62Q-28 -84 0 -84Q28 -84 28 -62V0Z','#f4ead2','class="n" opacity=".9"')+P('M-24 -4V-60Q-24 -78 0 -78Q24 -78 24 -60V-4Z','#e9c48a')+P('M-20 -8V-58Q-20 -72 0 -72Q20 -72 20 -58V-8Z','#f6e6c4')+P('M-28 0V-62Q-28 -84 0 -84Q28 -84 28 -62V0Z','none')+R(-29,-40,58,18,'#4fa3e0',2)+T(0,-27,'Toast',12)+P('M-6 -86L0 -92L6 -86Z','#e05a47');
const bag=(inner,c='#e8d2a8')=>inner+P('M-30 0L-34 -70H34L30 0Z',c)+P('M-34 -70L-26 -78H26L34 -70Z',dk(c,.12))+CL('M-34 -58H34',dk(c,.15),2)+R(-16,-40,32,20,'#fff8ec',4)+P(HEART(0,-30,6),'#e05a47',N);
fam('w_brot','Brot',[
 W('w_bauernbrot','Bauernbrot',4,96,52,loaf).id,
 W('w_toast','Toastbrot',4,62,96,toast).id,
 W('w_baguette','Baguette',4,132,40,tr(0,-16,-10,1,P('M-62 2Q-66 -10 -54 -12L54 -12Q66 -10 62 2Q66 12 54 12L-54 12Q-66 10 -62 2Z','#d9a05b')+CL('M-40 -6l10 10M-16 -8l10 12M8 -8l10 12M32 -6l10 10',dk('#d9a05b',.35),3)+gl(-20,-6,26,2.4,.4))).id,
 W('w_broetchen','Brötchentüte',4,72,96,bag(C(-14,-72,14,'#d9a05b')+C(8,-76,14,'#e0aa66')+CL('M-20 -78q6 6 12 0M2 -82q6 6 12 0',dk('#d9a05b',.35),2.4))).id]);

/* ---------- Frühstück, Nudeln, Soßen ---------- */
const box=(w,h,c,lab,pic)=>R(-w/2,-h,w,h,c,4)+sh(`M${w/2-10} ${-h+4}H${w/2-4}V-4H${w/2-10}Z`,.12)+R(-w/2+6,-h+8,w-12,h*.26,'#fff8ec',4)+T(0,-h+8+h*.26*.72,lab,Math.min(15,w*.2),c)+pic+R(-w/2+4,-h+3,w*.4,4,'#fff',2,'class="n" opacity=".45"');
const bowl=(y,cer)=>cer+P(`M-24 ${y}Q-24 ${y+20} 0 ${y+20}Q24 ${y+20} 24 ${y}Z`,'#fff')+CL(`M-20 ${y+6}H20`,'#4fa3e0',2.4)+CL(`M14 ${y-4}l16 -16`,'#9aa3ad',3);
const balls=(y,c,n=9)=>Array.from({length:n},(_,k)=>C(-18+(k%5)*9+(k>4?4:0),y-2-(k>4?6:0),4.4,c)).join('');
const flakes=(y,c)=>[[-16,-4],[-6,-7],[4,-6],[14,-4],[-10,-11],[2,-12],[10,-10]].map(([x,d])=>E(x,y+d,6,3.6,c,`transform="rotate(${x*2} ${x} ${y+d})"`)).join('');
fam('w_muesli','Müsli & Flakes',[
 W('w_muesli_schoko','Schoko-Müsli',5,80,112,box(76,108,'#8a4f2a','Schoko',tr(0,-42,0,1,bowl(0,balls(0,'#5a3218')))+P(STAR(-24,-22,6),'#f2d15c',N))).id,
 W('w_muesli_frucht','Früchte-Müsli',5,80,112,box(76,108,'#d84a6a','Müsli',tr(0,-42,0,1,bowl(0,flakes(0,'#e8c27a')+C(-8,-8,4.4,'#e0313f')+C(8,-9,4.4,'#4a5aa8')))+P(HEART(-24,-20,5),'#fff',N))).id,
 W('w_cornflakes','Cornflakes',5,80,112,box(76,108,'#f2a12a','Flakes',tr(0,-42,0,1,bowl(0,flakes(0,'#f6d06a')))+C(24,-22,7,'#fff3b0',N))).id,
 W('w_haferflocken','Haferflocken',5,74,100,P('M-32 0L-34 -84Q-34 -96 -22 -96H22Q34 -96 34 -84L32 0Z','#4a86c5')+R(-26,-70,52,40,'#fff8ec',5)+T(0,-58,'Hafer',12,'#4a86c5')+flakes(-40,'#e8d2a0')+R(-34,-96,68,8,'#3d6fa8',3)).id]);
const spag=R(-22,-104,44,104,'#3d6fb0',3)+R(-14,-92,28,62,'#fff8ec',3)+Array.from({length:6},(_,k)=>CL(`M${-10+k*4} -88V-34`,'#f2c14e',2)).join('')+T(0,-14,'Spag.',11)+R(-22,-104,44,8,'#2f5a94',2);
const pbag=(c,shape)=>P('M-30 0L-32 -76L-26 -84L-20 -78L-14 -84L-8 -78L-2 -84L4 -78L10 -84L16 -78L22 -84L28 -78L32 -76L30 0Z','#fbf7ec')+shape+R(-31,-34,62,22,c,3)+T(0,-19,'Nudeln',12)+R(-31,-8,62,8,dk(c,.1),2);
const penne=[[-14,-62,30],[4,-66,-20],[16,-54,40],[-16,-46,-30],[2,-48,20],[14,-40,-10]].map(([x,y,a])=>tr(x,y,a,1,R(-9,-3.6,18,7.2,'#f2c14e',2)+CL('M-6 -2l4 4M0 -2l4 4',dk('#f2c14e',.25),1))).join('');
const farf=[[-14,-62],[8,-64],[-6,-48],[14,-46]].map(([x,y])=>P(`M${x-10} ${y-6}L${x} ${y}L${x-10} ${y+6}ZM${x+10} ${y-6}L${x} ${y}L${x+10} ${y+6}Z`,'#f2c14e')+C(x,y,2.4,dk('#f2c14e',.2),N)).join('');
const spir=[[-12,-62],[10,-60],[-4,-46],[16,-44],[-16,-44]].map(([x,y])=>CL(`M${x-8} ${y}q2 -6 4 0t4 0t4 0t4 0`,'#e8b83a',3.6)).join('');
fam('w_nudeln','Nudeln',[
 W('w_spaghetti','Spaghetti',4,48,108,spag).id,
 W('w_penne','Penne',4,68,88,pbag('#e05a47',penne)).id,
 W('w_farfalle','Farfalle',4,68,88,pbag('#5e9a6a',farf)).id,
 W('w_spirelli','Spirelli',4,68,88,pbag('#9b7ad8',spir)).id]);
const sack=(c,lab,lc,pic)=>P('M-28 0L-30 -70Q-30 -78 -22 -78H22Q30 -78 30 -70L28 0Z',c)+P('M-30 -70L-22 -86H22L30 -70Z',dk(c,.1))+R(-24,-56,48,22,lc,4)+T(0,-40,lab,12)+pic+sh('M20 -78H22Q30 -78 30 -70L28 0H20Z',.1);
fam('w_vorrat','Reis, Mehl & Zucker',[
 W('w_reis','Reis',5,64,90,sack('#fbf7ec','Reis','#3d6fb0',dots([[-14,-24],[-6,-20],[2,-26],[10,-22],[16,-26],[-10,-12],[4,-12],[14,-14]],'#c9c0aa',2,.9))).id,
 W('w_mehl','Mehl',4,64,90,sack('#f3e4c4','Mehl','#c0392b',CL('M0 -8V-30M0 -26l-6 -6M0 -20l-6 -6M0 -14l-6 -6M0 -26l6 -6M0 -20l6 -6M0 -14l6 -6','#c9a04a',2.4))).id,
 W('w_zucker','Zucker',4,64,74,R(-30,-70,60,70,'#fff',4)+R(-30,-70,60,16,'#4fa3e0',3)+T(0,-58,'Zucker',11)+[[-12,-36],[4,-38],[-4,-22],[12,-24]].map(([x,y])=>R(x-7,y-7,14,14,'#f4f4f2',2)).join('')+sh('M22 -66H30V-4H22Z',.1)).id]);
const jar=(fill,lid,lab,pic,w=46,h=66)=>R(-w/2,-h+10,w,h-10,fill,10)+R(-w/2+3,-h+2,w-6,12,lid,4)+R(-w/2+2,-h*.62,w-4,h*.36,lab,3)+pic+R(-w/2+6,-h+18,5,h-30,'#fff',2,'class="n" opacity=".45"');
const sqz=(c,cap,lab,pic)=>P('M-17 0Q-20 -40 -16 -62Q-14 -72 0 -72Q14 -72 16 -62Q20 -40 17 0Z',c)+P('M-7 -72L-6 -84H6L7 -72Z',cap)+P('M-4 -84L0 -92L4 -84Z',cap)+R(-15,-50,30,24,lab,3)+pic+R(-12,-62,4,40,'#fff',2,'class="n" opacity=".4"');
fam('w_sosse','Soßen',[
 W('w_tomatensosse','Tomatensoße',4,50,70,jar('#d63c2e','#e8b93a','#fff8ec',tomato(0,-32,8,'#e23b36')+leaf(6,-42,9,-20))).id,
 W('w_pesto','Pesto',4,50,70,jar('#5e8f2e','#3b3f46','#fff8ec',[[-6,-34,-30],[4,-30,20],[0,-40,0]].map(([x,y,a])=>tr(x,y,a,1,E(0,0,4,7,'#4f9a3f'))).join(''))).id,
 W('w_ketchup','Ketchup',4,42,96,sqz('#d6302c','#fff','#fff8ec',tomato(0,-38,7,'#e23b36'))).id,
 W('w_senf','Senf',4,42,96,sqz('#f2c22a','#e05a47','#fff8ec',T(0,-33,'Senf',9,'#c08a1a'))).id,
 W('w_mayo','Mayo',4,42,96,sqz('#fbf3dc','#4fa3e0','#4fa3e0',T(0,-33,'Mayo',9))).id]);
const can=(lab,pic)=>R(-22,-58,44,58,'#c9ced4',6)+R(-22,-50,44,42,lab,2)+pic+E(0,-58,22,5,'#e6e9ec')+E(0,-58,15,3,'#c9ced4',N)+R(-22,-6,44,4,'#aab2ba',1,N)+R(-16,-50,4,42,'#fff',1,'class="n" opacity=".35"');
fam('w_dose','Dosen',[
 W('w_dose_tomaten','Dosentomaten',4,48,64,can('#e05a47',tomato(0,-26,9,'#f05a4a'))).id,
 W('w_dose_mais','Mais in der Dose',4,48,64,can('#3d7a8c',dots([[-6,-32],[0,-30],[6,-32],[-6,-24],[0,-22],[6,-24],[-3,-17],[3,-17]],'#f4c63d',3.2,1))).id,
 W('w_dose_erbsen','Erbsen',4,48,64,can('#5e9a6a',[[-6,-30],[4,-32],[-2,-22],[8,-22],[-8,-20]].map(([x,y])=>C(x,y,4,'#9bd36a')).join(''))).id]);
fam('w_aufstrich','Aufstrich',[
 W('w_honig','Honig',5,52,70,jar('#f2a91e','#e8c84a','#fff8ec',P('M-8 -38l8 -5l8 5v9l-8 5l-8 -5Z','#f2b33d')+C(0,-33,2.4,'#3b2622',N))).id,
 W('w_marmelade','Marmelade',5,52,70,jar('#b3263c','#fff',`#fff8ec`,sberry(0,-32,0))+R(-20,-64,40,12,'url(#pat-karo)',4,'class="n"')).id,
 W('w_nusscreme','Nuss-Creme',5,52,70,jar('#5a3218','#fff','#fff8ec',C(-6,-33,6,'#8a5a3b')+C(6,-33,6,'#a5683f'))).id]);

/* ---------- Kühlregal ---------- */
const carton=(c,lab,pic,w=46,h=100)=>P(`M${-w/2} ${-h+22}L${-w/2+6} ${-h+6}H${w/2-6}L${w/2} ${-h+22}Z`,lt(c,.4))+R(-w/2+8,-h,w-16,8,lt(c,.4),2)+R(-w/2,-h+22,w,h-22,'#fbfaf6',3)+R(-w/2,-h*.55,w,h*.42,c,2)+T(0,-h*.18,lab,11)+pic+sh(`M${w/2-8} ${-h+22}H${w/2}V0H${w/2-8}Z`,.1);
fam('w_milch','Milch',[
 W('w_milch','Milch',4,50,104,carton('#4fa3e0','Milch',P('M-10 -70q6 -6 14 0q6 8 -2 12q-10 2 -12 -12Z','#3b2622','class="n" opacity=".75"')+C(10,-74,3,'#3b2622',N))).id,
 W('w_kakao','Kakao',4,50,104,carton('#8a5a3b','Kakao',C(0,-72,8,'#c08a52',N))).id,
 W('w_hafermilch','Hafermilch',4,50,104,carton('#e8b93a','Hafer',flakes(-68,'#e8d2a0'))).id]);
const cup=(c,pic)=>P('M-20 -42L20 -42L15 0H-15Z','#fbfaf6')+P('M-19 -34L19 -34L16 -10H-16Z',c)+pic+E(0,-42,20,4.5,'#d7dce0')+R(-14,-32,4,22,'#fff',1,'class="n" opacity=".45"');
fam('w_joghurt','Joghurt',[
 W('w_joghurt_erdbeer','Erdbeerjoghurt',3,46,48,cup('#f49ac1',sberry(0,-22,0))).id,
 W('w_joghurt_vanille','Vanillejoghurt',3,46,48,cup('#f2d15c',P(STAR(0,-22,7),'#fff',N))).id,
 W('w_joghurt_blau','Blaubeerjoghurt',3,46,48,cup('#7c8ad8',C(-4,-22,4,'#3d4a98')+C(4,-20,4,'#4a5aa8'))).id]);
fam('w_kaese','Käse & Butter',[
 W('w_kaese','Käse',4,74,50,P('M-34 0V-28L30 -44L34 -40V0Z','#f4c84a')+P('M-34 -28L30 -44L34 -40L-30 -24Z','#f9dc7a')+[[-18,-14,5],[0,-20,4],[14,-10,6],[22,-26,3.6]].map(([x,y,r])=>E(x,y,r,r*.8,'#e0a92a')).join('')+sh('M26 -38L34 -40V0H26Z',.12)).id,
 W('w_butter','Butter',4,64,34,R(-30,-30,60,30,'#f2cc3a',4)+R(-30,-30,60,8,'#f8e08a',3)+T(0,-8,'Butter',11,'#a5683f')+gl(-16,-25,8,2,.6)).id,
 W('w_frischkaese','Frischkäse',4,58,38,P('M-26 -30H26L24 0H-24Z','#fbfaf6')+E(0,-30,26,6,'#8cc96b')+R(-22,-22,44,12,'#8cc96b',2,'class="n" opacity=".55"')+T(0,-12,'Frisch',8,'#3d7a31')).id]);
const eggs=c=>R(-36,-24,72,24,'#c9bfae',4)+P('M-36 -24L-30 -44H30L36 -24Z','#d8cfbf')+[-24,-8,8,24].map(x=>E(x,-30,7,9,c)+C(x-2,-33,1.8,'#fff','class="n" opacity=".6"')).join('')+CL('M-28 -12v8M-12 -12v8M4 -12v8M20 -12v8','#b0a593',2);
fam('w_eier','Eier',[
 W('w_eier','Eier',4,78,50,eggs('#fbf7ef')).id,
 W('w_eier_braun','Braune Eier',4,78,50,eggs('#d9a777')).id,
 W('w_eier_bunt','Bunte Eier',5,78,50,R(-36,-24,72,24,'#c9bfae',4)+P('M-36 -24L-30 -44H30L36 -24Z','#d8cfbf')+[[-24,'#f49ac1'],[-8,'#8cc96b'],[8,'#7cc3f0'],[24,'#f2d15c']].map(([x,c])=>E(x,-30,7,9,c)+CL(`M${x-6} -30h12`,'#fff',1.8)).join('')).id]);

/* ---------- Getränke ---------- */
const bottle=(c,cap,lab,txt)=>P('M-15 0V-62Q-15 -74 -7 -80V-92H7V-80Q15 -74 15 -62V0Z',c,'opacity=".9"')+R(-8,-100,16,10,cap,3)+R(-15,-54,30,26,lab,2)+T(0,-37,txt,9)+CL('M-15 -14H15M-15 -8H15',dk(c,.15),1.4)+R(-11,-74,4,56,'#fff',2,'class="n" opacity=".45"');
fam('w_wasser','Wasser',[
 W('w_wasser','Stilles Wasser',3,36,104,bottle('#bfe3f0','#4fa3e0','#4fa3e0','Wasser')).id,
 W('w_sprudel','Sprudel',3,36,104,bottle('#c8ecd8','#5e9a6a','#5e9a6a','Sprudel')+dots([[-6,-20],[4,-26],[-2,-66],[6,-60]],'#fff',2,.9)).id,
 W('w_zitronenwasser','Zitronenwasser',3,36,104,bottle('#f4f1b8','#f2c22a','#f2c22a','Zitrone')).id]);
const juice=(c,pic,txt)=>R(-24,-92,48,92,c,4)+R(-20,-84,40,40,'#fff8ec',4)+pic+T(0,-24,txt,10)+R(10,-104,4,16,'#fff',1)+sh('M16 -92H24V-4H16Z',.1)+R(-24,-92,48,6,dk(c,.12),2);
fam('w_saft','Saft',[
 W('w_apfelsaft','Apfelsaft',4,52,108,juice('#5e9a6a',tr(0,-62,0,.5,apple('#d8323c','#f4a24a')),'Apfel')).id,
 W('w_orangensaft','Orangensaft',4,52,108,juice('#f39a24',tr(0,-56,0,.5,citrus('#f39a24',26,26,1)),'Orange')).id,
 W('w_multisaft','Multivitamin',4,52,108,juice('#d84a6a',tr(-6,-56,0,.36,banana('#f6d548'))+tr(8,-50,0,.36,apple('#93c447','#dfe878')),'Multi')).id]);

/* ---------- Süßes ---------- */
const chips=(c,lab)=>P('M-32 0Q-36 -44 -32 -88L-26 -84L-20 -88L-14 -84L-8 -88L-2 -84L4 -88L10 -84L16 -88L22 -84L28 -88L32 -88Q36 -44 32 0L26 4L20 0L14 4L8 0L2 4L-4 0L-10 4L-16 0L-22 4L-28 0Z',c)+R(-24,-70,48,20,'#fff8ec',6)+T(0,-55,'Chips',13,c)+E(-8,-30,12,9,'#f6d06a')+E(8,-26,11,8,'#f2c14e')+sh('M22 -86L32 -88Q36 -44 32 0L26 4L22 2Q26 -44 22 -86Z',.12)+R(-26,-82,5,64,'#fff',2,'class="n" opacity=".35"');
fam('w_chips','Chips',[
 W('w_chips','Paprika-Chips',4,72,96,chips('#e05a47')).id,
 W('w_chips_salz','Salz-Chips',4,72,96,chips('#f2b33d')).id,
 W('w_chips_kraeuter','Kräuter-Chips',4,72,96,chips('#5e9a6a')).id]);
const choco=(c,lab)=>tr(0,-36,0,1,R(-36,-34,72,34,c,3)+P('M18 -34H36V0H18L22 -17Z','#d8dde2')+[0,1].map(r=>[0,1].map(k=>R(23+k*7,-30+r*16,6,12,'#6b3b1e',1)).join('')).join('')+R(-32,-26,46,18,'#fff8ec',3)+T(-9,-13,'Schoko',10,c)+R(-34,-32,40,3,'#fff',1,'class="n" opacity=".4"'));
fam('w_schoko','Schokolade',[
 W('w_schoko','Vollmilch-Schokolade',4,78,40,choco('#7b4aa8')).id,
 W('w_schoko_zart','Zartbitter-Schokolade',4,78,40,choco('#5a3218')).id,
 W('w_schoko_weiss','Weiße Schokolade',4,78,40,choco('#5ec7c2')).id]);
const bear=(x,y,c)=>C(x,y-9,4,c)+C(x-3.5,y-12,1.8,c)+C(x+3.5,y-12,1.8,c)+E(x,y-2,4.4,5.4,c);
const gummy=c=>P('M-26 0L-28 -74H28L26 0Z',c)+P('M-28 -74L-24 -80L-20 -74L-16 -80L-12 -74L-8 -80L-4 -74L0 -80L4 -74L8 -80L12 -74L16 -80L20 -74L24 -80L28 -74Z',dk(c,.12))+R(-20,-66,40,16,'#fff8ec',5)+T(0,-54,'Gummi',10,c)+bear(-12,-26,'#e0313f')+bear(0,-20,'#f2c22a')+bear(12,-28,'#5ea84a')+bear(-4,-36,'#f49ac1')+bear(10,-12,'#f39a24')+R(-22,-70,4,60,'#fff',2,'class="n" opacity=".35"');
fam('w_gummi','Gummibärchen',[
 W('w_gummi','Gummibärchen',4,60,84,gummy('#d84a6a')).id,
 W('w_gummi_blau','Saure Bärchen',4,60,84,gummy('#4a86c5')).id,
 W('w_gummi_gelb','Fruchtbärchen',4,60,84,gummy('#f2a12a')).id]);

/* ---------- Haushalt ---------- */
const roll=(x,y,r=14,h=34)=>R(x-r,y-h,r*2,h,'#fbfaf6',4)+E(x,y-h,r,r*.35,'#f1ede4')+E(x,y-h,r*.35,r*.14,'#d8cfbf',N);
fam('w_papier','Papier',[
 W('w_klopapier','Klopapier',6,94,84,[-30,0,30].map(x=>roll(x,-36)).join('')+[-30,0,30].map(x=>roll(x,0)).join('')+R(-46,-74,92,74,'#bfe3f0',8,'class="n" opacity=".25"')+R(-30,-30,60,18,'#4fa3e0',4)+T(0,-17,'Weich',10)).id,
 W('w_kuechenrolle','Küchenrolle',5,66,96,roll(-15,0,15,90)+roll(15,0,15,90)+R(-30,-60,60,20,'#8cc96b',3)+T(0,-46,'Rolle',10)+CL('M-30 -80H30M-30 -20H30','#d8cfbf',1.6)).id,
 W('w_taschentuecher','Taschentücher',5,76,62,R(-36,-40,72,40,'#f49ac1',5)+E(0,-40,16,4,'#d84a8a')+P('M-8 -40Q-14 -58 0 -60Q12 -58 8 -40Z','#fff')+P(HEART(-18,-20,6),'#fff',N)+P(HEART(18,-20,6),'#fff',N)+sh('M28 -40H36V-2H28Z',.12)).id]);
const pump=(c,cap,lab,txt,w=36,h=94)=>R(-w/2,-h+20,w,h-20,c,8)+R(-6,-h+8,12,12,cap,2)+R(-4,-h,20,6,cap,2)+R(-w/2+3,-h*.6,w-6,h*.3,lab,3)+T(0,-h*.42,txt,9,c)+R(-w/2+5,-h+26,4,h-34,'#fff',2,'class="n" opacity=".4"');
fam('w_bad','Bad & Pflege',[
 W('w_shampoo','Shampoo',5,40,98,pump('#7c5ac8','#fff','#fff8ec','Haar')).id,
 W('w_duschgel','Duschgel',5,40,98,pump('#3fb0a8','#f2d15c','#fff8ec','Dusche')).id,
 W('w_zahnpasta','Zahnpasta',4,80,32,R(-36,-28,64,28,'#fff',4)+R(-36,-28,20,28,'#e05a47',3)+P('M28 -22H36V-6H28Z','#4fa3e0')+T(10,-10,'Zahn',10,'#4fa3e0')+R(-30,-24,4,20,'#fff',1,'class="n" opacity=".5"')).id,
 W('w_seife','Seife',4,64,34,R(-28,-28,56,28,'#f6b8c8',12)+E(0,-14,16,6,'#fbe0e8',N)+T(0,-9,'Seife',9,'#c46a9b')+C(18,-34,5,'#fff','class="n" opacity=".8"')+C(26,-40,3,'#fff','class="n" opacity=".8"')).id]);
fam('w_putzen','Putzen',[
 W('w_spueli','Spülmittel',5,40,98,P('M-16 0V-60Q-16 -70 -8 -74V-84H8V-74Q16 -70 16 -60V0Z','#7fc35a','opacity=".92"')+R(-5,-92,10,9,'#e05a47',2)+R(-14,-50,28,24,'#fff8ec',3)+P('M0 -46q-6 8 0 12q6 -4 0 -12Z','#4fa3e0')+R(-11,-64,4,50,'#fff',2,'class="n" opacity=".4"')).id,
 W('w_waschmittel','Waschmittel',6,76,96,R(-34,-80,68,80,'#4fa3e0',6)+R(-16,-94,32,16,'#3d6fa8',6)+C(0,-44,20,'#fff')+C(0,-44,14,'#7fd3ea')+P('M-8 -40q8 -8 16 0','none','style="fill:none;stroke:#fff;stroke-width:3"')+T(0,-10,'Wäsche',11)+R(-28,-74,5,60,'#fff',2,'class="n" opacity=".35"')).id,
 W('w_schwamm','Schwämme',4,70,38,R(-32,-34,64,34,'#fbfaf6',4,'class="n" opacity=".6"')+R(-28,-30,26,26,'#f2d15c',4)+R(-28,-30,26,8,'#5ea84a',2)+R(2,-30,26,26,'#f49ac1',4)+R(2,-30,26,8,'#4fa3e0',2)+R(-32,-34,64,34,'none',4)).id]);

/* ---------- Sachen zum Aufräumen (vorher fest gemalt) ---------- */
const sneaker=(c,s='#fff')=>P('M-34 0V-14Q-34 -30 -22 -32L-6 -34Q2 -22 14 -18L30 -14Q38 -12 38 -4V0Z',c)+R(-36,-6,76,8,s,4)+CL('M-12 -30l6 8M-6 -32l6 8M0 -30l6 6',s,2.4)+C(-26,-22,3,s,N)+P('M24 -14Q34 -12 36 -6L22 -6Z',s,'class="n" opacity=".7"')+CL('M-30 -12H18',dk(c,.2),1.8);
const boot=c=>P('M-22 0V-62Q-22 -70 -14 -70H6Q12 -70 12 -62V-26Q30 -24 34 -12V0Z',c)+R(-24,-6,60,8,dk(c,.35),4)+R(-24,-72,38,8,dk(c,.15),3)+R(-16,-62,5,40,'#fff',2,'class="n" opacity=".35"');
const slipper=c=>P('M-34 0Q-38 -16 -22 -20L18 -22Q36 -20 36 -6V0Z',c)+P('M-2 -21Q8 -36 22 -22Z',lt(c,.35))+dots([[-24,-10],[-12,-12],[0,-10],[12,-12],[24,-10]],'#fff',2.4,.7)+R(-36,-5,74,6,dk(c,.25),3)+C(10,-28,5,'#fff');
fam('w_schuhe','Schuh',[
 W('w_turnschuh','Roter Turnschuh',0,80,40,sneaker('#e05a47'),'a').id,
 W('w_turnschuh_blau','Blauer Turnschuh',0,80,40,sneaker('#3d6fb0'),'a').id,
 W('w_turnschuh_gelb','Gelber Turnschuh',0,80,40,sneaker('#f2c22a'),'a').id,
 W('w_turnschuh_rosa','Rosa Turnschuh',0,80,40,sneaker('#f49ac1'),'a').id,
 W('w_turnschuh_gruen','Grüner Turnschuh',0,80,40,sneaker('#5ea84a'),'a').id,
 W('w_stiefel','Gelber Gummistiefel',0,62,76,boot('#f2c22a'),'a').id,
 W('w_stiefel_rot','Roter Gummistiefel',0,62,76,boot('#e05a47'),'a').id,
 W('w_hausschuh','Rosa Hausschuh',0,78,40,slipper('#f49ac1'),'a').id,
 W('w_hausschuh_blau','Blauer Hausschuh',0,78,40,slipper('#7cc3f0'),'a').id]);
const sbox=c=>R(-36,-30,72,30,c,3)+R(-38,-36,76,10,dk(c,.15),3)+R(-10,-22,20,10,'#fff',2,N);
fam('w_schuhkarton','Schuhkarton',[
 W('w_schuhkarton','Blauer Schuhkarton',0,80,40,sbox('#4fa3e0'),'j').id,
 W('w_schuhkarton_gelb','Gelber Schuhkarton',0,80,40,sbox('#f2d15c'),'j').id,
 W('w_schuhkarton_rosa','Rosa Schuhkarton',0,80,40,sbox('#f49ac1'),'j').id]);
const rhorse=(c,m)=>P('M-70 -6Q0 22 70 -6','none','style="fill:none;stroke:#a5683f;stroke-width:9"')+CL('M-40 -2l10 -46M40 -2l-10 -46M-30 -48l-6 44M30 -48l6 44',INK,6)
 +E(0,-62,46,22,c)+P('M30 -74Q44 -110 64 -112Q78 -106 74 -94Q66 -82 52 -72Z',c)+C(62,-100,3,INK,N)+P('M30 -76Q36 -108 56 -114Q40 -96 38 -78Z',m)+P('M-44 -64Q-70 -56 -64 -30Q-56 -44 -46 -50Z',m)+R(-16,-88,30,12,'#e05a47',5)+E(0,-62,46,22,'none');
fam('w_schaukelpferd','Schaukelpferd',[
 W('w_schaukelpferd','Schaukelpferd',0,160,124,rhorse('#f2f2ee','#c46a9b'),'d').id,
 W('w_schaukelpferd_braun','Braunes Schaukelpferd',0,160,124,rhorse('#c08a52','#5a3b22'),'d').id,
 W('w_schaukelpferd_rosa','Rosa Schaukelpferd',0,160,124,rhorse('#f6b8c8','#9b7ad8'),'d').id]);
const suitc=c=>R(-42,-58,84,58,c,9)+R(-14,-68,28,12,'none',5,'style="fill:none;stroke:#3b2622;stroke-width:6"')+CL('M-30 -58V0M30 -58V0',dk(c,.25),3)+R(-36,-48,12,8,'#e8b93a',2)+R(24,-48,12,8,'#e8b93a',2)+C(-18,-24,6,'#fff',N)+P(STAR(14,-22,7),'#f2d15c',N);
fam('w_koffer','Koffer',[
 W('w_koffer','Rosa Koffer',0,92,76,suitc('#c46a9b'),'d').id,
 W('w_koffer_blau','Blauer Koffer',0,92,76,suitc('#3d6fb0'),'d').id,
 W('w_koffer_braun','Brauner Koffer',0,92,76,suitc('#a5683f'),'d').id]);
const pcan=c=>R(-24,-50,48,50,'#c9ced4',4)+R(-24,-38,48,26,c,2)+E(0,-50,24,6,'#e6e9ec')+P('M-10 -54Q-6 -66 6 -60L4 -52Z',c)+CL('M-24 -50Q0 -80 24 -50','#8a939c',2.4)+P(`M-24 -12Q-20 -2 -14 -12Z`,c);
fam('w_farbdose','Farbeimer',[
 W('w_farbdose','Roter Farbeimer',0,56,64,pcan('#e05a47'),'j').id,
 W('w_farbdose_blau','Blauer Farbeimer',0,56,64,pcan('#4fa3e0'),'j').id,
 W('w_farbdose_gelb','Gelber Farbeimer',0,56,64,pcan('#f2c22a'),'j').id]);
const bkorb=(c,bread)=>bread+P('M-46 -30H46L38 0H-38Z',c)+CL('M-42 -20H42M-40 -10H40',dk(c,.25),2)+CL('M-30 -30L-26 0M-10 -30V0M10 -30V0M30 -30L26 0',dk(c,.18),1.8)+R(-48,-34,96,8,dk(c,.12),4);
fam('w_brotkorb','Brotkorb',[
 W('w_brotkorb','Brotkorb',4,100,62,bkorb('#c99a6a',tr(-12,-30,-8,.5,loaf)+tr(16,-28,6,.55,loaf)),'e').id,
 W('w_brotkorb_broetchen','Brötchenkorb',4,100,58,bkorb('#d9b47a',C(-20,-34,12,'#d9a05b')+C(0,-38,13,'#e0aa66')+C(20,-34,12,'#d9a05b')),'e').id,
 W('w_brotkorb_brezel','Brezelkorb',4,100,60,bkorb('#a5683f',CL('M-30 -34q8 -18 16 0q-8 10 -16 0zM2 -34q8 -18 16 0q-8 10 -16 0z','#b5651d',6)),'e').id]);

/* ---------- Tiefkühltruhe ---------- */
const frost=(pts)=>pts.map(([x,y,r])=>P(STAR(x,y,r||4),'#fff','class="n" opacity=".75"')).join('');
const pizzaBox=(c,top)=>R(-42,-78,84,78,c,6)+R(-42,-78,84,16,dk(c,.2),5)+T(0,-65,'PIZZA',12)+C(0,-34,24,'#f0c26a')+C(0,-34,19,'#d8432f',N)+top
 +sh('M32 -60H38V-4H32Z',.12)+frost([[-32,-20,4],[30,-12,3]])+R(-38,-75,30,4,'#fff',2,'class="n" opacity=".4"');
fam('w_tk_pizza','Pizza',[
 W('w_tk_pizza','Pizza Margherita',6,88,82,pizzaBox('#e05a47',[[-8,-40],[8,-30],[-6,-26],[9,-44],[0,-36]].map(([x,y])=>C(x,y,4.4,'#fff3c4',N)).join('')+leaf(-12,-30,10,-30,'#3f8f3a')+leaf(10,-40,10,150,'#3f8f3a'))).id,
 W('w_tk_pizza_salami','Salami-Pizza',6,88,82,pizzaBox('#3d5aa8',[[-9,-40],[9,-41],[-8,-27],[8,-27],[0,-34]].map(([x,y])=>C(x,y,5.4,'#a33a2c')+C(x-1.5,y-1.5,1.3,'#e8a08a',N)).join(''))).id,
 W('w_tk_pizza_gemuese','Gemüse-Pizza',6,88,82,pizzaBox('#4f9a6a',CL('M-12 -42q5 -4 10 0M4 -28q5 -4 10 0','#5ea84a',4)+[[-6,-30],[10,-42],[-12,-36]].map(([x,y])=>C(x,y,3.6,'#2a2a33',N)+C(x,y,1.4,'#f0c26a',N)).join('')+C(6,-34,4,'#f2d15c',N))).id]);
const tub=(c,lid,lab)=>P('M-33 -52H33L27 0H-27Z',c)+E(0,-52,35,7,lid)+R(-35,-58,70,8,lid,4)+R(-29,-40,58,20,'#fff8ec',5,N)+T(0,-26,lab,10.5,dk(c,.45))
 +C(-16,-46,7,lt(c,.35),N)+sh('M22 -52H33L27 0H18Z',.12)+frost([[-22,-10,3.5],[18,-14,3]]);
fam('w_eiscreme','Eiscreme',[
 W('w_eiscreme','Vanilleeis',5,74,62,tub('#f7e3a1','#f2c94c','Vanille')).id,
 W('w_eiscreme_schoko','Schokoeis',5,74,62,tub('#9a5a34','#6b3b20','Schoko')).id,
 W('w_eiscreme_erdbeer','Erdbeereis',5,74,62,tub('#ffa8bf','#e85d84','Erdbeer')).id]);
const lolly=(body,extra='')=>R(-4,-30,8,30,'#e8c48a',3)+body+extra+gl(-8,-74,3,10,.5);
fam('w_eis_stiel','Eis am Stiel',[
 W('w_eis_stiel','Erdbeer-Eis am Stiel',3,44,96,lolly(P('M-16 -26V-78Q-16 -94 0 -94Q16 -94 16 -78V-26Z','#ff7a9c')+P('M-16 -60Q-8 -52 0 -60Q8 -68 16 -60V-26H-16Z','#ffd1dc'))).id,
 W('w_eis_stiel_schoko','Schoko-Eis am Stiel',3,44,96,lolly(P('M-16 -26V-78Q-16 -94 0 -94Q16 -94 16 -78V-26Z','#7a4426')+P('M-16 -84Q-10 -78 -6 -86Q0 -78 6 -86Q10 -78 16 -84V-78Q16 -94 0 -94Q-16 -94 -16 -78Z','#5a2f18',N),[[-8,-60],[6,-48],[-4,-40],[8,-70]].map(([x,y])=>C(x,y,2.2,'#e8c48a',N)).join(''))).id,
 W('w_eis_stiel_rakete','Raketen-Eis',3,44,104,lolly(P('M-14 -26V-66H14V-26Z','#4fa3e0')+P('M-14 -66V-80H14V-66Z','#f2d15c')+P('M-14 -80L0 -102L14 -80Z','#e05a47')+P('M-14 -26l-6 8V-40ZM14 -26l6 8V-40Z','#e05a47'))).id]);
const tray=(w,inner)=>R(-w/2,-14,w,14,'#f4f6f8',5)+inner+R(-w/2+2,-36,w-4,34,'#e8f6fb',8,'class="n" opacity=".35"')+frost([[-w/2+12,-26,3.4]]);
fam('w_fisch','Fisch',[
 W('w_fischstaebchen','Fischstäbchen',5,86,62,R(-40,-58,80,58,'#2f6fb3',6)+R(-40,-58,80,15,'#1f4f86',5)+T(0,-46,'Fisch',11.5)+[0,1,2].map(k=>R(-28,-36+k*10,44,8,'#e8a64a',3)).join('')+P('M22 -26q6 -8 14 0q-8 8 -14 0ZM22 -26l-5 -4v8Z','#f2d15c')+frost([[-30,-8,3.5],[30,-50,3]])).id,
 W('w_lachs','Lachs',6,90,42,tray(86,P('M-36 -16Q-30 -36 0 -34Q30 -36 36 -16Z','#f48a5a')+CL('M-24 -18Q-20 -28 -10 -30M-8 -18Q-4 -28 6 -31M8 -18Q12 -28 22 -30','#ffd8c0',3))).id,
 W('w_fisch_ganz','Ganzer Fisch',6,110,44,tray(104,P('M-34 -22Q-10 -40 22 -24L40 -34V-10L22 -20Q-10 -6 -34 -22Z','#9fb8c8')+C(-24,-25,3,'#2a2a33',N)+CL('M-14 -30V-16M-4 -32V-14','#7a96a8',2))).id]);
fam('w_fleisch','Fleisch',[
 W('w_haehnchen','Hähnchen',6,96,56,tray(92,E(0,-24,30,20,'#f4cfa6')+E(-26,-18,10,7,'#f4cfa6')+E(26,-18,10,7,'#f4cfa6')+gl(-8,-32,10,4,.5))).id,
 W('w_keulen','Hähnchenkeulen',5,90,40,tray(86,[-18,14].map(x=>E(x,-24,13,10,'#f0c08e')+R(x+8,-26,16,5,'#f7e8d4',2)+C(x+24,-24,4,'#f7e8d4')).join(''))).id,
 W('w_wuerstchen','Würstchen',4,90,36,tray(86,[-22,0,22].map(x=>R(x-9,-32,18,22,'#d9734f',9)+CL(`M${x-4} -26v10`,'#f0a080',2)).join(''))).id]);
const fbag=(c,lab,pic)=>P('M-30 -84Q0 -90 30 -84L28 -4Q0 2 -28 -4Z',c)+CL('M-30 -84Q0 -90 30 -84','#fff',4)+E(0,-44,20,22,'#fff8ec',N)+pic+T(0,-66,lab,11)+sh('M20 -84L28 -84L26 -4L18 -4Z',.12)+frost([[-20,-16,3.4],[20,-74,3]]);
fam('w_tk_gemuese','Tiefkühl-Gemüse',[
 W('w_tk_erbsen','Erbsen',4,64,88,fbag('#4f9a6a','Erbsen',[[-8,-48],[6,-50],[-2,-38],[10,-38],[-12,-36],[2,-56]].map(([x,y])=>C(x,y,5,'#7cc35a')).join(''))).id,
 W('w_tk_spinat','Spinat',4,64,88,fbag('#2f6b3f','Spinat',leaf(-14,-40,16,-20,'#3f8f3a')+leaf(-4,-50,18,-60,'#2f7a34')+leaf(2,-36,16,10,'#4fa34a'))).id,
 W('w_tk_beeren','Beeren',4,64,88,fbag('#7a3b8f','Beeren',C(-8,-46,7,'#d8324c')+C(6,-40,6,'#5a3b9a')+C(-2,-34,5,'#2f4a9a')+C(8,-52,5,'#d8324c'))).id]);
}

/* ---------- Wohin damit? ---------- */
{const setK=(fams,key,val)=>fams.forEach(f=>(FAM[f]?FAM[f].ids:ITEM[f]?[f]:[]).forEach(id=>ITEM[id][key]=val));
 setK(['schuhregal'],'box','h');setK(['w_schuhe'],'tidy','h');setK(['w_schaukelpferd'],'tidy','s');
 setK(['kasse'],'till',1);
 BOXN.h='das Schuhregal';
 /* kleine Sachen: unsichtbare Tippfläche drumherum */
 WAREN.forEach(id=>{const it=ITEM[id];if(it.w*it.h>26000)return;const pw=it.w+20,ph=it.h+18,r=`<rect class="n hit" x="${-pw/2}" y="${-ph+6}" width="${pw}" height="${ph}" fill="transparent"/>`;it.svg=r+it.svg;const a=IT.find(x=>x[0]===id);a[6]=it.svg});
}

/* Supermarkt-Regale: [Ware, x, y]. Gekaufte Plätze werden wieder aufgefüllt. */
const SHOP={};
{const L=[],row=(ids,x1,x2,y)=>{const st=(x2-x1)/ids.length;ids.forEach((id,k)=>L.push([id,Math.round(x1+st*(k+.5)),y]))};
 /* Obst & Gemüse (Raum 1): vier Stufen-Stände an der Wand, oben y 468, unten y 558 */
 row(['w_apfel','w_apfel_gruen','w_apfel_gelb','w_birne'],160,450,468);row(['w_birne_gelb','w_birne_rot','w_mango','w_kokos'],160,450,558);
 row(['w_banane','w_banane_gruen','w_banane_eine'],490,780,468);row(['w_orange','w_mandarine','w_grapefruit','w_zitrone','w_limette'],490,780,558);
 row(['w_trauben','w_trauben_gruen','w_trauben_rot','w_ananas'],820,1110,468);row(['w_erdbeeren','w_himbeeren','w_blaubeeren','w_melonenstueck'],820,1110,558);
 row(['w_tomaten','w_paprika','w_paprika_gelb','w_paprika_gruen'],1150,1440,468);row(['w_gurke','w_zucchini','w_aubergine'],1150,1440,558);
 /* Gemüse-Insel in der Mitte */
 row(['w_wassermelone','w_honigmelone','w_kartoffeln','w_zwiebeln','w_knoblauch','w_basilikum','w_brokkoli','w_blumenkohl'],470,1130,722);
 row(['w_karotten','w_radieschen','w_rote_bete','w_tomaten_klein','w_tomaten_gelb','w_salat','w_mais','w_champignons'],470,1130,748);
 /* Supermarkt (Raum 2) */
 const o=1600;
 row(['w_toast','w_broetchen','w_bauernbrot'],o+160,o+420,390);row(['w_baguette','w_brotkorb_broetchen','w_brotkorb_brezel'],o+160,o+420,506);row(['w_mehl','w_zucker','w_brotkorb'],o+160,o+420,620);
 row(['w_muesli_schoko','w_muesli_frucht','w_cornflakes','w_haferflocken'],o+470,o+810,250);
 row(['w_spaghetti','w_penne','w_farfalle','w_spirelli','w_reis'],o+470,o+810,370);
 row(['w_tomatensosse','w_pesto','w_ketchup','w_senf','w_mayo','w_honig'],o+470,o+810,490);
 row(['w_dose_tomaten','w_dose_mais','w_dose_erbsen','w_marmelade','w_nusscreme'],o+470,o+810,610);
 row(['w_wasser','w_sprudel','w_zitronenwasser','w_apfelsaft','w_orangensaft','w_multisaft'],o+870,o+1210,250);
 row(['w_chips','w_chips_salz','w_chips_kraeuter','w_gummi','w_gummi_blau'],o+870,o+1210,370);
 row(['w_schoko','w_schoko_zart','w_schoko_weiss','w_gummi_gelb'],o+870,o+1210,490);
 row(['w_klopapier','w_spueli','w_shampoo','w_zahnpasta','w_seife'],o+870,o+1210,610);
 row(['w_milch','w_kakao','w_hafermilch'],o+1256,o+1446,390);
 row(['w_joghurt_erdbeer','w_joghurt_vanille','w_joghurt_blau','w_butter'],o+1256,o+1446,500);
 row(['w_kaese','w_frischkaese','w_eier'],o+1256,o+1446,610);
 /* Kühltruhe in der Mitte: hinten die hohen Sachen, vorne Eisbecher, Fisch und Fleisch */
 row(['w_tk_pizza','w_tk_pizza_salami','w_tk_pizza_gemuese','w_tk_erbsen','w_tk_spinat','w_tk_beeren','w_eis_stiel','w_eis_stiel_schoko','w_eis_stiel_rakete'],o+500,o+1100,746);
 row(['w_eiscreme','w_eiscreme_schoko','w_eiscreme_erdbeer','w_fischstaebchen','w_lachs','w_fisch_ganz','w_haehnchen','w_keulen','w_wuerstchen'],o+500,o+1100,776);
 SHOP['laden:eg']={list:L.filter(e=>ITEM[e[0]]),clear:[[400,1200,680,880],[2830,3100,700,810]],clear2:[[2060,2740,680,900]]};}

/* Kühltruhe (fest, Art änderbar) und Glastüren am Kühlregal */
const TRU={x1:480,x2:1120,yb:890,h:110,d:52};
const isLight=h=>{const n=parseInt(h.slice(1),16);return(n>>16)*.299+((n>>8)&255)*.587+(n&255)*.114>170};
function truheSvg(st){const c=fixC('truhe',st),{x1,x2,yb,h,d}=TRU,yt=yb-h,yk=yt-d,s1=fgS(x1,d),s2=fgS(x2,d),cx=(x1+x2)/2;
 let s=E(cx,yb+4,(x2-x1)/2+30,16,'#2b1d1a',`${N} opacity=".14"`);
 s+=P(`M${x1-8} ${yt+4}L${x2+8} ${yt+4}L${f1(x2+8+s2)} ${yk}L${f1(x1-8+s1)} ${yk}Z`,c.r);
 s+=P(`M${x1+10} ${yt-4}L${x2-10} ${yt-4}L${f1(x2-12+s2*.9)} ${yk+7}L${f1(x1+12+s1*.9)} ${yk+7}Z`,c.i);
 s+=[[.18,.4],[.42,.7],[.66,.35],[.86,.65]].map(([u,t])=>E(f1(x1+(x2-x1)*u),f1(yt-4-(d-10)*t),22,5,'#fff',`${N} opacity=".55"`)).join('');
 s+=R(x1,yt,x2-x1,h,c.b,10)+R(x1+12,yb-20,x2-x1-24,20,dk(c.b,.32),4,N);
 s+=R(x1+18,yt+38,x2-x1-36,36,c.s,9,N)+`<text x="${cx}" y="${yt+63}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="22" fill="${isLight(c.s)?dk(c.r,.35):'#fff'}" class="n">Tiefkühltruhe</text>`;
 s+=[x1+50,x2-50].map(x=>{const y=yt+56;return`<g transform="translate(${x} ${y})" class="n">`+[0,60,120].map(a=>`<path d="M0 -12V12M-4 -9L0 -5L4 -9M-4 9L0 5L4 9" transform="rotate(${a})" style="fill:none;stroke:${isLight(c.s)?dk(c.r,.35):'#fff'};stroke-width:2.6;stroke-linecap:round"/>`).join('')+'</g>'}).join('');
 return s}
function truheLip(st){const c=fixC('truhe',st),{x1,x2,yb,h}=TRU,yt=yb-h;
 return R(x1-8,yt-26,x2-x1+16,30,'#e3f6fc',6,'fill-opacity=".62"')+R(x1-8,yt-26,x2-x1+16,7,c.r,4)+R(x1-10,yt-2,x2-x1+20,12,c.r,5)
  +[.2,.55,.85].map(u=>P(`M${f1(x1+(x2-x1)*u)} ${yt-17}l26 0l-10 14l-26 0Z`,'#fff',`${N} opacity=".5"`)).join('')}
/* Glastüren: zu = man sieht hinein, antippen macht sie auf */
function doorSvg(st,open,anim){const c=fixC('kuehl',st);
 const door=(xa,xb,side)=>`<g class="dr${side}${open?' op':''}${anim?(open?' opening':' closing'):''}">`
  +R(xa,279,xb-xa,344,'#e6f8fd',6,'fill-opacity=".3"')+R(xa+3,282,xb-xa-6,338,'none',5,`style="fill:none;stroke:${c.t};stroke-width:7"`)
  +R(side==='L'?xb-18:xa+10,400,8,80,'#eef1f4',4)+P(`M${xa+14} 300h22l-30 90v-40Z`,'#fff',`${N} opacity=".55"`)+'</g>';
 return door(1252,1351,'L')+door(1351,1450,'R')}
FG.markt=[{x1:TRU.x1-12,x2:TRU.x2+12,yb:TRU.yb,yt:TRU.yb-TRU.h,d:TRU.d,fix:'markt:truhe0',dyn:()=>truheSvg(fixSt('markt:truhe0'))},
 {x1:1240,x2:1462,yb:641,yt:280,d:0,top:false,door:'markt:kuehl0',dyn:()=>doorSvg(fixSt('markt:kuehl0'),typeof DOORS!=='undefined'&&DOORS.has('markt:kuehl0'),typeof doorAnim!=='undefined'&&doorAnim==='markt:kuehl0')}];
FIXP['markt:truhe0']={kind:'truhe',f:st=>truheSvg(st),vb:[440,700,720,220]};

/* Gemüse-Insel: steht frei im Raum, Figuren dahinter sind halb verdeckt */
FG.obst=[(()=>{const x1=450,x2=1150,yb=860,h=110,d=40,yt=yb-h,cx=(x1+x2)/2;
 let s=counter3d({x1,x2,yb,h,d,c:'#c99a6a',ct:'#8a5a3b'});
 s+=[0,1,2].map(k=>CL(`M${x1+8} ${yt+24+k*24}H${x2-8}`,'#a8743f',2)).join('');
 s+=R(cx-120,yt+22,240,46,'#2f3b36',9)+R(cx-114,yt+28,228,34,'none',6,'style="fill:none;stroke:#8a6a4a;stroke-width:3"')+`<text x="${cx}" y="${yt+53}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="600" font-size="23" fill="#fff" class="n">Frisches Gemüse</text>`;
 return fgPiece(x1,x2,yb,h,d,s)})()];

/* Einkaufswagen: Sachen kann man hineinlegen, das Gitter vorne liegt davor */
{const front=`<g class="n" opacity=".85">`+CL('M-86 -150L-70 -62M-58 -150L-48 -62M-30 -150L-25 -62M0 -150V-62M30 -150L25 -62M58 -150L48 -62M86 -150L70 -62','#8a939c',2.4)+CL('M-84 -132H84M-80 -102H80','#8a939c',2.4)+CL('M-90 -160H90L70 -60H-70Z','#3b2622',4.5)+'</g>';
 (FAM.wagen?FAM.wagen.ids:['wagen']).forEach(id=>{const it=ITEM[id];if(!it||it.svgF)return;it.svgB=it.svg;it.svgF=front;it.inR=[-80,80,-150,-62];it.cart=1});}

/* Sachen, die früher fest gemalt waren: kommen einmal pro Etage dazu (auch in alte Spielstände).
   [Art, Name, x, y, Spiegeln, Größe, Unordnung: 1 oder Gruppe] */
const ADD={
 'haus:eg':[['i','schuhregal',1020,700,1,.85],
  ['i','w_turnschuh',470,716,1,1,'schuhe'],['i','w_turnschuh_blau',545,728,-1,1,'schuhe'],['i','w_stiefel',640,708,1,.9,'schuhe'],
  ['i','w_turnschuh_gelb',860,850,1,1,'schuhe'],['i','w_turnschuh_rosa',1240,790,-1,1,'schuhe'],['i','w_hausschuh',700,915,1,1,'schuhe'],['i','w_stiefel_rot',300,870,-1,.9,'schuhe']],
 'haus:dach':[['i','w_schaukelpferd',800,740,1,1],['i','w_koffer',1290,706,-1,.85],['i','gitarre',1210,716,1,.45],['i','buecher',340,692,1,.6],['i','globus',204,612,1,.4]],
 'haus:keller':[['i','w_farbdose',2590,700,1,.9],['i','w_farbdose_blau',2665,714,-1,.9],['i','w_farbdose_gelb',2745,702,1,.9]],
 'laden:og1':[['i','w_schuhkarton',650,716,1,1],['i','w_schuhkarton_gelb',650,690,1,.9],
  ['i','w_turnschuh',1900,700,1,1,1],['i','w_turnschuh',1960,714,-1,1,1],['i','w_turnschuh_blau',2900,700,1,1,1],['i','w_turnschuh_blau',2960,714,-1,1,1],
  ['i','schuhregal',2690,694,1,.8],['i','waeschekorb',3020,716,1,.8],['i','shirt_rot',2440,880,1,1,1],['i','socke_blau',2640,930,-1,1,1]],
 'klinik:og1':[['i','w_hausschuh_blau',2040,702,1,.8],['i','w_hausschuh_blau',2105,714,1,.8]],
 'klinik:og2':[['i','w_hausschuh_blau',1180,702,1,.8],['i','w_hausschuh_blau',1245,714,1,.8],['i','teddy',1320,706,1,.5]],
 'cafe:og1':[['i','w_brotkorb',640,708,1,1]],
 'tiere:og1':[['i','ball_gelb',546,704,1,.5]]
};
