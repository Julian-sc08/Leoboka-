/* Leben: Die Figuren brauchen etwas (Pickel, Bart, müde, Hunger, Durst, schmutzig, zerzaust),
   Sachen kann man auf sie ziehen (Maske, Rasierer, Kleidung, Essen), und fast alles tut etwas beim Antippen.
   Gemerkt wird an der Figur: o.lz = {pi Pickel, bart, mu müde, hu Hunger, du Durst, dr Schmutz, zz Haare, mk Maske, lip, sm Schminke, pad} */

/* ---------- Tuchmasken: M(Farbe, Deko) im Maß des Gesichts, Mitte 0/0 ---------- */
const MASKEN={};
{const loch='M-55 8a17 19 0 1 0 34 0a17 19 0 1 0 -34 0ZM21 8a17 19 0 1 0 34 0a17 19 0 1 0 -34 0ZM-22 50a22 10 0 1 0 44 0a22 10 0 1 0 -44 0Z';
 const M=(c,deko='',hin='')=>hin+`<path d="M0 -82C58 -82 86 -44 84 4C82 52 44 80 0 80C-44 80 -82 52 -84 4C-86 -44 -58 -82 0 -82Z${loch}" fill="${c}" fill-rule="evenodd"/>`+deko+CL('M-62 -38Q-44 -66 -14 -70','#fff',6).replace('<path','<path opacity=".55"')+CL('M-7 24Q0 32 7 24',dk(c,.25),4);
 const nase=c=>P('M-8 20Q0 16 8 20Q4 30 0 30Q-4 30 -8 20Z',c,N),bart=CL('M-34 34l-34 -6M-34 42l-34 4M34 34l34 -6M34 42l34 4','#6b5a52',3);
 const L_=[['Weiße Maske',M('#fdfbf4')],
  ['Panda-Maske',M('#fdfbf4',P('M-38 -20C-66 -18 -72 34 -46 40C-28 40 -14 20 -18 2C-20 -12 -28 -20 -38 -20ZM-55 8a17 19 0 1 0 34 0a17 19 0 1 0 -34 0Z','#3b3f46',`${N} fill-rule="evenodd"`)+P('M38 -20C66 -18 72 34 46 40C28 40 14 20 18 2C20 -12 28 -20 38 -20ZM21 8a17 19 0 1 0 34 0a17 19 0 1 0 -34 0Z','#3b3f46',`${N} fill-rule="evenodd"`)+nase('#3b3f46'),C(-62,-66,22,'#3b3f46')+C(62,-66,22,'#3b3f46'))],
  ['Katzen-Maske',M('#ffcf8a',CL('M-14 -76v22M0 -80v28M14 -76v22','#d9853b',7)+nase('#ff7f94')+bart,P('M-74 -40L-70 -104L-24 -76ZM74 -40L70 -104L24 -76Z','#ffcf8a'))],
  ['Hasen-Maske',M('#ffe3ec',nase('#ff8fa3')+bart+C(-58,34,9,'#ffb3c6',N)+C(58,34,9,'#ffb3c6',N),E(-34,-108,17,42,'#ffe3ec')+E(34,-108,17,42,'#ffe3ec')+E(-34,-106,8,28,'#ffb3c6',N)+E(34,-106,8,28,'#ffb3c6',N))],
  ['Tiger-Maske',M('#f7a13c',CL('M-78 -14l24 -4M-80 8l18 0M-76 30l22 -4M78 -14l-24 -4M80 8l-18 0M76 30l-22 -4M-16 -76l4 22M0 -80v28M16 -76l-4 22','#3b2622',6)+nase('#3b2622'),C(-60,-68,18,'#f7a13c')+C(60,-68,18,'#f7a13c'))],
  ['Gold-Maske',M('#f2c14e',[[-50,-42],[44,-50],[0,-46],[-62,36],[60,34],[0,70]].map(([x,y])=>P(STAR(x,y,9),'#fff3c4',N)).join(''))],
  ['Gurken-Maske',M('#dff3cf',[[0,-46],[-62,42],[62,42],[-44,-40],[44,-40]].map(([x,y])=>C(x,y,15,'#5e9a4a')+C(x,y,11,'#cdeaa5',N)+[0,1,2].map(k=>C(x+Math.cos(k*2.1)*5,y+Math.sin(k*2.1)*5,1.8,'#fff',N)).join('')).join(''))],
  ['Matcha-Maske',M('#8fbf6a',[[-54,-34],[34,-58],[62,36],[-30,64],[14,66],[-66,28]].map(([x,y],k)=>E(x,y,13,6,'#a9d487',`${N} transform="rotate(${k*40} ${x} ${y})"`)).join(''))],
  ['Erdbeer-Maske',M('#ff6f7f',[[-50,-40],[-18,-60],[18,-60],[50,-40],[-68,20],[68,20],[-44,56],[44,56],[0,-38],[0,70]].map(([x,y])=>E(x,y,3,5,'#ffe08a',N)).join(''),P('M-40 -72L-54 -100L-22 -86L0 -108L22 -86L54 -100L40 -72Z','#5ea84a'))],
  ['Wasser-Maske',M('#9fd9f2',[[-52,-36],[0,-52],[50,-40],[-64,36],[64,36],[0,68]].map(([x,y])=>P(`M${x} ${y-12}Q${x+11} ${y+3} ${x} ${y+8}Q${x-11} ${y+3} ${x} ${y-12}Z`,'#fff',`${N} opacity=".85"`)).join(''))],
  ['Kohle-Maske',M('#4a4f57',[[-50,-40],[26,-56],[60,34],[-60,40],[-10,68]].map(([x,y])=>C(x,y,4,'#7d858f',N)).join(''))],
  ['Sternen-Maske',M('#9b7ad8',[[-50,-42],[0,-54],[50,-42],[-64,34],[64,34]].map(([x,y],k)=>P(STAR(x,y,11),k%2?'#ffd23f':'#ffc9e4',N)).join(''))]];
 DFAM('maske','Gesichtsmaske','k',L_.map(([n,s])=>[n,100,116,`<g transform="translate(0 -46) scale(.52)">${s}</g>`]));
 FAM.maske.ids.forEach((id,k)=>{MASKEN[id]=L_[k][1]})}

/* ---------- Rasierer ---------- */
{const nass=(c,c2,x='')=>P(`M-8 0Q-12 -40 -5 -76H5Q12 -40 8 0Q0 5 -8 0Z`,c)+[-14,-24,-34].map(y=>R(-6,y,12,4,c2,2,N)).join('')+R(-24,-94,48,20,c2,6)+R(-20,-90,40,4,'#dfe6ec',2,N)+R(-20,-83,40,3,'#8d99ae',1,N)+x;
 DFAM('rasierer','Rasierer','k',[
  ['Rasierer',56,102,nass('#4fa3e0','#2f6fa8')],
  ['Elektro-Rasierer',56,110,R(-19,-74,38,74,'#3b3f46',14)+C(0,-44,8,'#5fe0ff')+R(-10,-20,20,5,'#8d99ae',2,N)+P('M-19 -72L-23 -92H23L19 -72Z','#cfd6dd')+[-14,0,14].map(x=>C(x,-94,9,'#8d99ae')+C(x,-94,4,'#e6eef3',N)).join('')],
  ['Rosa Rasierer',56,102,nass('#ff9fd0','#d9558f',P(HEART(0,-52,6),'#fff',N))],
  ['Rasiermesser',116,56,P('M-54 -16Q-56 -4 -44 -4L6 -10V-24Z','#8a5a3b')+C(4,-17,5,'#e8b93a')+P('M4 -28H48Q56 -18 46 -6H8Z','#dfe6ec')+CL('M14 -10H44','#8d99ae',3)],
  ['Barttrimmer',50,114,P('M-15 0L-19 -78H19L15 0Z','#e8b93a')+R(-7,-52,14,22,'#3b3f46',6)+R(-20,-88,40,12,'#3b3f46',3)+[-15,-9,-3,3,9,15].map(x=>R(x-2,-102,4,15,'#cfd6dd',1)).join('')],
  ['Silberner Rasierer',56,104,R(-5,-78,10,78,'#cfd6dd',4)+[-10,-20,-30,-40].map(y=>CL(`M-5 ${y}l10 -6`,'#8d99ae',2.500)).join('')+R(-25,-94,50,15,'#aeb8c4',5)+R(-28,-84,56,5,'#6c757d',2)],
  ['Einmal-Rasierer',50,92,P('M-5 0L-7 -66H7L5 0Z','#ffd23f')+R(-19,-82,38,17,'#fff8ec',4)+R(-16,-78,32,4,'#8d99ae',1,N)+R(-2,-60,4,50,'#fff',2,`${N} opacity=".6"`)],
  ['Dino-Rasierer',66,112,P('M-10 0Q-18 -40 -8 -70H8Q18 -40 10 0Z','#8cc96b')+P('M10 -16l14 -6l-10 -10l14 -8l-12 -8l12 -8l-14 -6Z','#f2873d')+C(-3,-52,3.500,'#3b2622',N)+C(6,-52,3.500,'#3b2622',N)+CL('M-5 -42q6 5 11 0','#3b2622',2.500)+R(-23,-88,46,20,'#5e9a6a',6)+R(-18,-84,36,4,'#dfe6ec',1,N)],
  ['Reise-Rasierer',64,76,R(-26,-42,52,42,'#e05a47',12)+R(-17,-30,34,6,'#fff8ec',3,N)+C(0,-13,6,'#ffd23f')+R(-21,-60,42,18,'#dfe6ec',4)+[-14,-7,0,7,14].map(x=>CL(`M${x} -57V-46`,'#8d99ae',2.500)).join('')],
  ['Goldener Rasierer',56,106,P('M-6 0Q-12 -20 -4 -36Q-10 -54 -5 -76H5Q10 -54 4 -36Q12 -20 6 0Z','#f2c14e')+C(0,-36,7,'#e05a47')+R(-24,-96,48,20,'#d9a520',8)+R(-19,-91,38,4,'#fff3c4',2,N)],
  ['Rasierschaum',52,118,R(-20,-80,40,80,'#4fa3e0',7)+R(-20,-58,40,26,'#fff',0,N)+P('M-10 -45q5 -8 10 0t10 0','none')+R(-9,-92,18,12,'#fff',3)+C(-4,-100,9,'#fff')+C(7,-104,8,'#fff')],
  ['Rasierpinsel',52,96,P('M-15 0Q-19 -16 -9 -28H9Q19 -16 15 0Z','#8a5a3b')+R(-11,-38,22,11,'#e8b93a',3)+P('M-11 -38Q-26 -66 -12 -82Q0 -90 12 -82Q26 -66 11 -38Z','#e6d3b3')+CL('M-5 -44Q-10 -62 -5 -76M5 -44Q10 -62 5 -76','#b79b76',2.500)]])}

/* ---------- Kleine Knabbersachen aus den Packungen ---------- */
{const baer=c=>C(-6,-27,4.500,c)+C(6,-27,4.500,c)+C(0,-22,8.500,c)+E(0,-9,9,10,c)+C(-3,-23,1.500,'#3b2622',N)+C(3,-23,1.500,'#3b2622',N);
 DFAM('snack','Knabberzeug','e',[
  ['Chip',52,34,P('M-20 -8Q-22 -22 0 -24Q24 -22 20 -8Q6 2 -20 -8Z','#f6d06a')+CL('M-10 -14Q2 -20 12 -12','#d9a93c',2.500)],
  ['Paprika-Chip',52,34,P('M-20 -6Q-16 -26 4 -24Q24 -18 18 -4Q0 -10 -20 -6Z','#f2a24e')+[[-6,-14],[4,-18],[10,-10]].map(([x,y])=>C(x,y,2,'#c8402e',N)).join('')],
  ['Kräuter-Chip',52,34,P('M-22 -12Q-12 -26 6 -24Q24 -16 16 -2Q-4 2 -22 -12Z','#efd98a')+[[-8,-12],[2,-18],[8,-8],[-1,-7]].map(([x,y])=>C(x,y,2,'#5e9a4a',N)).join('')],
  ['Rotes Gummibärchen',34,44,baer('#ff5d6b')],
  ['Grünes Gummibärchen',34,44,baer('#7cc95e')],
  ['Schokostück',44,34,R(-17,-22,34,22,'#7b4a2c',4)+R(-12,-18,24,13,'#94603c',3,N)],
  ['Popcorn',44,40,C(-8,-10,9,'#fff8e0')+C(8,-9,9,'#fff3c4')+C(0,-20,10,'#fffaf0')+C(1,-11,4,'#f2c14e',N)],
  ['Knusper-Ring',40,34,C(0,-14,13,'#e8a94f')+C(0,-14,5,'#fff8ec')],
  ['Erdnuss-Flip',48,30,P('M-18 -4Q-24 -18 -8 -20Q8 -26 18 -14Q20 -2 8 -4Q-6 2 -18 -4Z','#eebd6a')],
  ['Mini-Brezel',46,40,CL('M-12 -4Q-24 -22 -8 -26Q0 -26 8 -6M12 -4Q24 -22 8 -26Q0 -26 -8 -6','#3b2622',10)+CL('M-12 -4Q-24 -22 -8 -26Q0 -26 8 -6M12 -4Q24 -22 8 -26Q0 -26 -8 -6','#b8743c',6)],
  ['Fisch-Cracker',50,32,P('M-20 -12Q-4 -28 12 -13L22 -22V-3L12 -12Q-4 4 -20 -12Z','#f2a24e')+C(-10,-14,2,'#3b2622',N)],
  ['Salzstange',66,22,R(-28,-12,56,8,'#b8743c',4)+[-18,-6,6,18].map(x=>C(x,-9,1.600,'#fff',N)).join('')]])}

const Leben=(()=>{
 const T=FX.T,TRAN=new WeakMap(),KAU=new WeakMap(),ESS=new Map();
 const MANN=new Set(['tom','kurt','kim','paul']);
 const typ=c=>CH[c.r].type||'',mensch=c=>!typ(c),groesse=c=>(chCfg(c).size||1)*c.s;
 const name=c=>c.o&&c.o.name||CH[c.r].name;
 const zufall=a=>a[Math.floor(Math.random()*a.length)];
 const fam=o=>o.k==='i'?ITEM[o.r].fam||'':'',nam=o=>ITEM[o.r].name;
 const lz=c=>c.lz||(c.lz={});
 const ohne=(c,...ks)=>{if(!c.lz)return;ks.forEach(k=>delete c.lz[k]);if(!Object.keys(c.lz).length)delete c.lz};

 /* ---------- Bild: Haut, Bart, Augenringe, Masken ---------- */
 function cfg(c,z){c.lz=z;if(z.bart>=2&&(!c.beard||c.beard==='none'))c.beard='voll';if(z.mu)c.mood='muede';if(z.sm)c.lashes=1;return c}
 const PKT=[[-58,-262],[50,-222],[-26,-292],[24,-184],[62,-262]];
 function haut(o){const z=o.lz;if(!z)return'';let s='';const sk=o.skin||'#e8b07c';
  if(z.mu&&!(o.pose==='bett'||o.pose==='liege')){const e=o.type==='alien'?44:38;s+=[-e,e].map(x=>P(`M${x-17} -234Q${x} -212 ${x+17} -234Q${x} -224 ${x-17} -234Z`,'#7d5a86',`${N} opacity="${z.mu>1?.62:.34}"`)+CL(`M${x-14} -227Q${x} -214 ${x+14} -227`,dk(sk,.32),2.5)).join('')}
  if(z.bart===1)s+=Array.from({length:46},(_,k)=>{const a=(12+k%23*6.800)*Math.PI/180,r=k<23?1:.86;return C(f1(Math.cos(a)*80*r),f1(-244+Math.sin(a)*74*r),2,dk(o.hair||'#3d2516',.1),`${N} opacity=".75"`)}).join('')+[-16,-8,0,8,16].map(x=>C(x,-216,1.800,dk(o.hair||'#3d2516',.1),`${N} opacity=".75"`)).join('');
  if(z.dr)s+=[[-46,-196,20,10],[54,-270,16,9],[-20,-300,14,7]].slice(0,z.dr).map(([x,y,a,b],k)=>E(x,y,a,b,'#8a6238',`${N} opacity=".6" transform="rotate(${k*24-14} ${x} ${y})"`)+C(x+a,y+7,3.500,'#8a6238',`${N} opacity=".6"`)).join('');
  if(z.pi)s+=PKT.slice(0,z.pi).map(([x,y])=>C(x,y,9,'#ff7a6b',`${N} opacity=".5"`)+C(x,y,5.500,'#e8483a',N)+C(x-1,y-1,2.200,'#fff3d6',N)).join('');
  if(z.sm)s+=E(-60,-216,19,11,'#ff6f91',`${N} opacity=".55"`)+E(60,-216,19,11,'#ff6f91',`${N} opacity=".55"`)+[-38,38].map(x=>CL(`M${x-15} -258Q${x} -270 ${x+15} -258`,'#b26fd8',5)).join('');
  if(z.lip||z.sm)s+=P('M-15 -203Q-7 -211 0 -206Q7 -211 15 -203Q0 -189 -15 -203Z','#e8476a',N)+CL('M-10 -203Q0 -199 10 -203','#a82a48',2);
  if(z.sc)s+=[[-58,-196,17],[-36,-178,18],[-10,-172,18],[16,-172,18],[40,-180,18],[60,-198,16],[-18,-212,9],[0,-214,10],[18,-212,9]].map(([x,y,r])=>C(x,y,r,'#fff')).join('')+[[-46,-190,13],[-20,-176,14],[8,-176,14],[34,-184,13]].map(([x,y,r])=>C(x,y,r,'#fff',N)).join('');
  if(z.pad)s+=[-38,38].map(x=>P(`M${x-22} -232Q${x} -224 ${x+22} -232Q${x+16} -206 ${x} -206Q${x-16} -206 ${x-22} -232Z`,'#f4c95d')+CL(`M${x-10} -218q8 4 16 -1`,'#fff3c4',3)).join('');
  return s}
 const wirr=o=>o.lz&&o.lz.zz&&o.hs!=='glatze'?[[-62,-330,-96,-372],[-30,-346,-44,-398],[6,-350,20,-402],[40,-342,70,-390],[72,-318,112,-346],[-88,-296,-122,-318]].map(([x,y,a,b],k)=>P(`M${x-11} ${y+10}Q${(x+a)/2-(k%2?8:-6)} ${(y+b)/2} ${a} ${b}Q${(x+a)/2+14} ${(y+b)/2+8} ${x+13} ${y+8}Z`,o.hair)).join(''):'';
 const maske=o=>o.lz&&o.lz.mk?`<g transform="translate(0 -250)">${MASKEN[o.lz.mk.r]||MASKEN.maske}</g>`:'';
 function mimik(o){const k=KAU.get(o);return k&&k.bis>Date.now()?k.m:null}
 const gesicht=(c,m,ms)=>{KAU.set(c,{m,bis:Date.now()+ms});setTimeout(malen,ms+40)};
 const malen=()=>{if(!drag&&!inW&&SLOT!=null&&!PD)renderObjs()};

 /* ---------- Was die Figur gerade braucht: Denkblase ---------- */
 const NOT={mu:['ist müde und hat Augenringe. Leg die Figur ins Bett!'],pi:['hat Pickel. Eine Tuchmaske oder Creme hilft!'],bart:['wächst ein Bart. Zieh den Rasierer übers Gesicht!'],
  hu:['hat Hunger. Zieh etwas zu essen an den Mund!'],du:['hat Durst. Zieh etwas zu trinken an den Mund!'],dr:['ist schmutzig. Ab in die Wanne oder mit Seife abrubbeln!'],zz:['hat zerzauste Haare. Zieh die Haarbürste über den Kopf!']};
 const braucht=c=>c.lz?Object.keys(NOT).find(k=>c.lz[k]&&!(k==='bart'&&!MANN.has(c.r)))||null:null;
 const BILD={mu:()=>R(-30,-6,60,20,'#4fa3e0',5)+R(-32,-24,7,42,'#a5683f',3)+R(-25,-14,20,11,'#fff',5)+`<text class="n" x="6" y="-12" font-size="22" font-weight="700" font-family="Fredoka,sans-serif" fill="#5a78c8">zz</text>`,
  pi:()=>`<g transform="scale(.34)">${MASKEN.maske}</g>`,bart:()=>`<g transform="rotate(28) translate(0 28) scale(.6)">${ITEM.rasierer.svg.replace(/<rect class="n hit"[^>]*>/,'')}</g>`,
  hu:()=>C(-7,3,17,'#e05a47')+C(8,3,17,'#e05a47')+R(-14,-8,28,24,'#e05a47',8,N)+CL('M0 -12q1 -10 7 -13','#6b3e26',4)+E(12,-20,9,5,'#8cc96b'),
  du:()=>P('M-18 -14H16L11 22H-13Z','#fff')+P('M-16 0H14L11 20H-13Z','#7fc3e0',N)+CL('M2 -4L12 -28','#e05a47',5),
  dr:()=>P('M-30 -2H30Q30 22 12 22H-12Q-30 22 -30 -2Z','#fff')+C(-14,-10,9,'#bfe3f7')+C(2,-15,11,'#dff3ff')+C(16,-9,8,'#bfe3f7'),
  zz:()=>`<g transform="rotate(30) translate(0 34) scale(.62)">${ITEM.styling.svg.replace(/<rect class="n hit"[^>]*>/,'')}</g>`};
 function blase(c,z){const k=braucht(c);if(!k||c.lz.mk||TRAN.get(c)?.schl||TR.liegt(c,scene())&&k==='mu')return'';const li=TR.liegt(c,scene());
  const x=li?96:118*z,y=li?-120:-412*z,q=li?.9:1;
  return`<g class="lzb" transform="translate(${f1(x)} ${f1(y)}) scale(${f1(c.f<0?-q/c.s:q/c.s)} ${f1(q/c.s)})"><g class="lzw">${C(-34,46,8,'#fff')+C(-48,62,5,'#fff')+C(0,0,43,'#fff')}<g>${BILD[k]()}</g></g></g>`}

 /* ---------- Bedürfnisse kommen mit der Zeit ---------- */
 let naechst=0,an=true,ort='';
 function wahl(c){const z=c.lz||{},t=typ(c),l=[];if(c.lz&&braucht(c)||z.mk)return null;
  const nacht=Tag.nacht();l.push('mu',...(nacht?['mu','mu','mu']:[]));if(t==='robo')return'mu';
  l.push('hu','hu','du','du');if(t==='alien')return zufall(l);
  if(c.r!=='lu'){if(MANN.has(c.r)){if((chCfg(c).beard||'none')==='none')l.push('bart','bart','bart','bart');l.push('pi')}else l.push('pi','pi','pi','pi');l.push('zz','zz')}
  l.push('dr','dr');return zufall(l)}
 function gib(c,k){const z=lz(c);z[k]=k==='pi'?2+Math.floor(Math.random()*3):k==='dr'?3:k==='mu'?2:k==='zz'?2:1;return k}
 const leute=()=>scene().filter(o=>o.k==='c');
 function runde(){if(!an||document.hidden||inW||!S||SLOT==null||!S.cur||drag||PD||$('modal').classList.contains('on'))return;
  const L=leute();if(!L.length)return;const t=Date.now();let neu=false;
  L.forEach(c=>{const li=TR.liegt(c,scene()),z=c.lz,tr=TRAN.get(c)||{};TRAN.set(c,tr);
   if(li&&li.l!=='wanne'&&z&&z.mu){tr.schl=(tr.schl||0)+1;if(tr.schl===1)neu=true;if(tr.schl>=10){tr.schl=0;ohne(c,'mu','pad');lohn(c,'schlaf',`${name(c)} ist ausgeschlafen!`);neu=true}}else tr.schl=0;
   if(li&&li.l==='wanne'&&z&&(z.dr||z.zz)){tr.bad=(tr.bad||0)+1;const k=kopf(c);FX.poof(k.x+(Math.random()-.5)*160,k.y+40,.35);if(tr.bad>=5){tr.bad=0;ohne(c,'dr','zz');lohn(c,'bad',`${name(c)} ist wieder blitzsauber!`);neu=true}}else tr.bad=0;
   if(z&&z.mk&&t-z.mk.t>8000){ohne(c,'mk','pi');lohn(c,'maske',`Die Maske ist fertig. ${name(c)} hat ganz glatte Haut!`);neu=true}
   if(z&&z.pad&&t-z.pad>7000){delete z.pad;if(z.mu>1)z.mu=1;const k=kopf(c);FX.sparkle(k.x,k.y);if(!Object.keys(z).length)delete c.lz;neu=true}
   if(c.id&&!ESS.has(c)&&z&&(z.hu||z.du)){const q=scene().find(o=>o.hb===c.id&&(z.hu&&isst(o)||z.du&&trinkt(o)));if(q)essen(c,q)}});
  /* immer nur eine Figur auf einmal; die Pause von 2 bis 3 Minuten beginnt, wenn es allen gut geht */
  const pause=()=>t+120000+Math.random()*60000;
  if(ort!==SLOT+S.cur){ort=SLOT+S.cur;L.filter(c=>c.lz&&braucht(c)&&!c.lz.mk&&!c.sit).slice(1).forEach(c=>{ohne(c,...Object.keys(NOT));neu=true})}
  const offen=L.some(c=>c.lz&&(braucht(c)||c.lz.mk));
  if(offen||!naechst)naechst=pause();
  else if(t>naechst){naechst=pause();const c=zufall(L),k=wahl(c);if(k){gib(c,k);FX.sound('plopp');neu=true}}
  L.forEach(c=>{if(c.lz&&c.lz.bart===1&&Math.random()<.008){c.lz.bart=2;neu=true}});
  if(neu){malen();save(true)}}
 function abend(){if(!an||inW||!S.cur)return;const L=leute();if(!L.length||L.some(c=>c.lz&&(braucht(c)||c.lz.mk)))return;gib(zufall(L),'mu');malen();save(true)}
 function lohn(c,stat,text){S.stats[stat]=(S.stats[stat]||0)+1;S.stats.pflege=(S.stats.pflege||0)+1;addCoins(2);const k=kopf(c);FX.sparkle(k.x,k.y);herzen(k.x,k.y-60);snd('coin');gesicht(c,'lachen',2600);toast(`${text} ${starIcon} +2`,2600)}
 function herzen(x,y,n=3){const L=$('fx');if(!L)return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<g transform="translate(${f1(x)} ${f1(y)})">${Array.from({length:n},(_,k)=>`<path class="fxk" d="${HEART(-36+k*36,0,15)}" fill="#ff6f91" stroke="#3b2622" stroke-width="3" style="animation-delay:${k*.18}s"/>`).join('')}</g>`;L.appendChild(g);setTimeout(()=>g.remove(),2200)}

 /* ---------- Wo ist der Kopf, wen trifft der Finger ---------- */
 function kopf(c){const z=groesse(c),li=TR.liegt(c,scene());return li?{x:c.x,y:c.y,r:70*li.q.s}:{x:c.x,y:c.y-286*z,r:104*z,m:c.y-236*z}}
 const amKopf=(c,p,q=1.12)=>{const k=kopf(c);return Math.hypot(p.x-k.x,p.y-k.y)<k.r*q};
 function treffer(p,nurKopf){let b=null,bd=1e9;leute().forEach(c=>{const z=groesse(c),li=TR.liegt(c,scene());
  const hit=amKopf(c,p)||(!nurKopf&&!li&&Math.abs(p.x-c.x)<88*z&&p.y>c.y-370*z&&p.y<c.y+14);if(hit){const d=Math.abs(p.x-c.x)-c.y*.2;if(d<bd){bd=d;b=c}}});return b}
 /* eine Figur während des Ziehens neu malen */
 function neuC(c){const sc=scene(),i=sc.indexOf(c),n=_nodes.get(c)?.x;if(!drag){renderObjs();return}if(!n||!n.el.parentNode)return;
  const g=mkG(objHtml(c,i,''));n.el.replaceWith(g);const e=_liste.find(e=>e.i===i&&!e.p);if(e)e.el=g;n.el=g;n.h=''}

 /* ---------- Werkzeuge, die man über das Gesicht reibt ---------- */
 const WZ={};
 {const f=(k,re,w)=>FAM[k]&&FAM[k].ids.forEach(id=>{if(re.test(ITEM[id].name))WZ[id]=w});
  f('rasierer',/./,'bart');f('rasierer',/schaum|pinsel/i,'schaum');
  f('skincare',/creme|serum|wasser|peeling|roller|pads|aloe|lotion/i,'creme');f('skincare',/seife|waschgel|reinigung/i,'wasch');f('skincare',/lippen/i,'lippen');f('skincare',/augen-pads/i,'pads');
  f('styling',/bürste|kamm|haarspray/i,'haar');f('styling',/föhn/i,'haar');f('styling',/lockenstab|wickler/i,'locken');f('styling',/glätteisen/i,'glatt');f('styling',/haargummi/i,'zopf');f('styling',/schminktasche/i,'schminke');
  f('badsachen',/zahnbürste|zahnputz|zahnpasta/i,'zahn');f('badsachen',/schwamm|handtuch/i,'wasch');
  Object.entries(ITEM).forEach(([id,it])=>{if((it.prop||it.kat)&&it.w<150){const w=/^(Seife|Schwamm|Shampoo|Handtuch|Stofftuch|Tücher|Taschentücher)$/.test(it.name)?'wasch':/^Cremedose$/.test(it.name)?'creme':/^Zahnbürsten$/.test(it.name)?'zahn':0;if(w)WZ[id]=w}})}
 const WEG={bart:340,schaum:170,creme:200,wasch:200,haar:220,zahn:240,lippen:150,schminke:240,locken:260,glatt:260,zopf:200};
 function schritt(w,c){const z=lz(c),k=kopf(c),cf=chCfg(c);c.o=c.o||{};let fertig=true;
  if(!mensch(c)){if(!Object.keys(z).length)delete c.lz;if(w==='wasch'&&z.dr){}else{toast(`Das geht bei ${name(c)} nicht.`,1600);return false}}
  if(w==='bart'){const hat=(cf.beard||'none')!=='none'||z.bart;if(!hat){if(z.sc)delete z.sc;ohne(c);return false}
   FX.poof(k.x,k.y+60,.4);FX.sound('rasier');
   if((cf.beard||'none')!=='none'){c.o.beard='none';z.bart=1;fertig=false}else{delete z.bart;delete z.sc;ohne(c);lohn(c,'rasur',`Glatt rasiert! ${name(c)} sieht super aus.`)}}
  else if(w==='schaum'){z.sc=1;FX.sound('spray')}
  else if(w==='creme'){FX.sparkle(k.x,k.y);FX.sound('plopp');if(z.pi>1){z.pi--;fertig=false}else if(z.pi){ohne(c,'pi');lohn(c,'maske',`Keine Pickel mehr! ${name(c)} freut sich.`)}else{ohne(c);gesicht(c,'lachen',1500)}}
  else if(w==='wasch'){FX.poof(k.x+(Math.random()-.5)*90,k.y+30,.5);FX.sound('blubb');if(z.dr>1){z.dr--;fertig=false}else if(z.dr){ohne(c,'dr');lohn(c,'bad',`${name(c)} ist wieder sauber!`)}else{ohne(c,'sm','lip','sc');gesicht(c,'lachen',1500)}}
  else if(w==='haar'){FX.sound('strich');if(z.zz>1){z.zz=1;fertig=false}else if(z.zz){ohne(c,'zz');lohn(c,'haare','Die Haare sind wieder schön!')}else{ohne(c);FX.sparkle(k.x,k.y-60)}}
  else if(w==='zahn'){ohne(c);S.stats.zahn=(S.stats.zahn||0)+1;gesicht(c,'lachen',3000);FX.sparkle(k.x,k.y+40);FX.sound('blubb');toast('Blitzblanke Zähne!',1500)}
  else if(w==='lippen'){if(z.lip)delete z.lip;else z.lip=1;ohne(c);FX.sound('plopp')}
  else if(w==='schminke'){if(z.sm)delete z.sm;else z.sm=1;ohne(c);FX.sparkle(k.x,k.y);FX.sound('plopp')}
  else if(w==='locken'||w==='glatt'||w==='zopf'){delete z.zz;ohne(c);c.o.hs=w==='locken'?'locken':w==='glatt'?'lang':cf.hs==='pferd'?'zoepfe':'pferd';FX.poof(k.x,k.y-50,.6);FX.sparkle(k.x,k.y-60);FX.sound('plopp')}
  if(c.o&&!Object.keys(c.o).length)delete c.o;
  if(c.lz&&!Object.keys(c.lz).length)delete c.lz;save();return fertig}
 function reib(d,p){const o=scene()[d.i],w=o&&o.k==='i'&&!o.p&&WZ[o.r];if(!w||w==='pads'||d.fertig)return;
  const q={x:o.x,y:o.y-ITEM[o.r].h*o.s*.7},c=treffer(p,true)||treffer(q,true);
  if(!c){d.rl=null;return}if(d.rc!==c){d.rc=c;d.rw=0;d.rl=null}
  if(d.rl)d.rw+=Math.hypot(p.x-d.rl.x,p.y-d.rl.y);d.rl=p;
  if(d.rw>WEG[w]){d.rw=0;d.gerieben=true;const f=schritt(w,c);if(f&&w!=='creme'&&w!=='wasch'&&w!=='haar')d.fertig=true;neuC(c)}}

 /* ---------- Kleidung: auf die Figur ziehen zieht sie an ---------- */
 const KL={};
 {const t=(k,l)=>FAM[k]&&FAM[k].ids.forEach((id,n)=>{if(l[n])KL[id]=typeof l[n]==='string'?l[n].split(' '):l[n]});
  Object.entries(ITEM).forEach(([id,it])=>{if(it.w>200||it.h>260||SEAT[id])return;const n=it.name,s=
    /^(Kleid|Kleidchen|Malkittel)$/.test(n)?'top kleid':/^(Hemd)$/.test(n)?'top tshirt':/^Jacke$|^Bademantel$/.test(n)?'top jacke':/^Hose$/.test(n)?'bot jeans':/^Hut$/.test(n)?'hat hut':/^Mütze$/.test(n)?'hat cap':/^Helm$/.test(n)?'hat schutzhelm':
    /^(Schürze|Bleischürze)$/.test(n)?'extra schuerze':/^Schal$/.test(n)?'extra schal':/^Schuh$/.test(n)&&(it.prop||it.kat)?'shoes sneaker':/^Socke$/.test(n)?'shoes socken':/^Medaille$/.test(n)?'extra kette':
    /sonnenbrille/i.test(n)?'glasses sonne':/^(lese)?brille$/i.test(n)?'glasses rund':/^kopfhörer/i.test(n)?'hat kopfhoerer':/^Haarreif|^Haarspangen/.test(n)?'hat schleife':/^krone$/i.test(n)?'hat krone':0;if(s)KL[id]=s.split(' ')});
  t('shirt',['top tshirt sterne','top tshirt sterne','top tshirt sterne','top tshirt','top tshirt herzen','top hoodie','top pulli streifen','top tshirt','top tshirt','top kleid punkte','top hemd','top tshirt sterne']);
  t('hose',['bot jeans','bot jeans','bot jeans','bot shorts','bot latz','bot rock','bot leggings','bot jeans','bot leggings','bot jeans','bot rock','bot shorts']);
  if(FAM.socke)FAM.socke.ids.forEach(id=>KL[id]=['shoes','socken']);
  t('hut',['hat hut','hat hut','hat zylinder','hat zauberhut','hat zylinder','hat zauberhut','hat cap','hat cowboy','hat ritter','hat beanie']);
  if(FAM.schal)FAM.schal.ids.forEach(id=>KL[id]=['extra','schal']);
  if(FAM.w_schuhe)FAM.w_schuhe.ids.forEach(id=>KL[id]=['shoes',/stiefel|hoh|roll|schlitt/i.test(ITEM[id].name)?'stiefel':/turnschuh/i.test(ITEM[id].name)?'sneaker':'ballerina']);
  Object.entries(ITEM).forEach(([id,it])=>{if(it.kl)KL[id]=it.kl.split(' ')})}
 const FKEY={top:'topC',bot:'botC',hat:'hatC',shoes:'shoeC',extra:'extraC',glasses:'glC'},FB={},FEST={shirt_d4:'#4fa3e0',socke_d1:'#e05a47'};
 /* häufigste Farbe im Bild der Sache */
 function farbe(o){if(!o.fa&&!o.d&&(FEST[o.r]||ITEM[o.r].kc))return FEST[o.r]||ITEM[o.r].kc;const key=o.r+(o.fa||'')+(o.d||'');if(FB[key])return FB[key];if(o.fa)return FB[key]=o.fa;
  const s=document.createElementNS('http://www.w3.org/2000/svg','svg');s.style.cssText='position:absolute;width:10px;height:10px;left:-99px;visibility:hidden';s.innerHTML=itemSvg(o);document.body.appendChild(s);const m={};
  s.querySelectorAll('path,rect,circle,ellipse').forEach(e=>{const f=(e.getAttribute('fill')||'').toLowerCase();if(!/^#[0-9a-f]{3,6}$/.test(f)||e.closest('defs')||/^#(3b2622|2b1d1a|000)$/.test(f))return;const b=e.getBBox();m[f]=(m[f]||0)+b.width*b.height*(+(e.getAttribute('opacity')||1)<.5?.2:1)*(/^#f[c-f]f[a-f0-9][ef0-9]/.test(f)||f==='#fff'?.45:1)});
  s.remove();const l=Object.entries(m).sort((a,b)=>b[1]-a[1]);return FB[key]=l.length?l[0][0]:'#4fa3e0'}
 function anziehen(c,o){const[sl,wert,pat]=KL[o.r],t=typ(c);if(t==='robo'){toast('Robo braucht keine Kleidung.',1600);snd('bad');return false}
  const col=farbe(o),cf=chCfg(c);c.o=c.o||{};c.an=c.an||{};const alt=c.an[sl];
  c.o[sl]=wert;c.o[FKEY[sl]]=col;if(sl==='top')c.o.pat=pat||'none';if(sl==='bot'&&['kleid','kittel','glitzer','ballkleid'].includes(cf.top)){c.o.top='tshirt'}
  c.an[sl]=Object.assign({r:o.r},o.fa&&{fa:o.fa},o.d&&{d:o.d},o.v&&{v:o.v});
  const z=groesse(c),y=c.y-({hat:350,glasses:280,extra:200,top:170,bot:90,shoes:20}[sl])*z;weg(o);
  if(alt&&ITEM[alt.r]){const n=Object.assign({k:'i',x:clamp(c.x+130*(Math.random()<.5?-1:1),60,floorW(S.cur)-60),y:clamp(c.y+16,760,990),f:1,s:1},alt);if(ITEM[alt.r].hang)n.y=c.y-60;scene().push(n)}
  FX.poof(c.x,y,.6);FX.sparkle(c.x,y);snd('swap');gesicht(c,'lachen',1800);S.stats.dressed++;S.stats.angez=(S.stats.angez||0)+1;toast(`${name(c)} zieht an: ${ITEM[c.an[sl].r].name}`,1500);return true}

 /* Sache aus dem Raum nehmen (aufgegessen, angezogen, benutzt) */
 function weg(o){const sc=scene(),j=sc.indexOf(o);if(j<0)return;unlinkAt(j);sc.splice(j,1);if(sel===j)sel=-1;else if(sel>j)sel--;
  if(o.m){const g=o.m===1?S.cur:o.m;S.tidy[g]=(S.tidy[g]||0)+1;S.stats.tidied=(S.stats.tidied||0)+1}
  if(sel<0&&(pMode==='swap'||pMode==='dress'))closePanel()}

 /* ---------- Essen und Trinken ---------- */
 const ESSEN=new Set('ml_keks ml_essen snack apfel banane birne erdbeeren trauben melone karotte brot croissant brezel muffin donut zimtschnecke kekse torte eis eisbecher lolli pizza sandwich pfannkuchen spaghetti burger w_apfel w_birne w_orange w_banane w_trauben w_beeren w_exotisch w_melone w_tomaten w_paprika w_gurke w_wurzel w_brot w_joghurt w_kaese w_schoko w_eis_stiel w_eiscreme w_brotkorb'.split(' '));
 const TRINK=new Set('ml_trinken kakao cappuccino milch saft limo w_milch w_wasser w_saft'.split(' ')),TUETE=new Set('w_chips w_gummi w_muesli'.split(' '));
 const isst=o=>{if(o.k!=='i')return false;const it=ITEM[o.r];return ESSEN.has(it.fam)||TUETE.has(it.fam)||(!!(it.prop||it.kat)&&it.w<130&&/^(Apfel|Banane|Birne|Brezel|Brot|Brötchen|Cupcake|Törtchen|Möhre|Joghurt)$/.test(it.name))};
 const trinkt=o=>{if(o.k!=='i')return false;const it=ITEM[o.r];return TRINK.has(it.fam)||it.fam==='geschirr'&&/tasse|becher|glas/i.test(it.name)||(!!(it.prop||it.kat)&&it.w<110&&/^(Tasse|Becher|Saft|Milch|Trinkflasche)$/.test(it.name))};
 let laeuft=false;
 function essen(c,o){if(ESS.has(c)||typ(c)==='robo')return false;if(TR.liegt(c,scene()))return false;const tr=trinkt(o);if(TUETE.has(fam(o)))o.auf=1;ESS.set(c,{o,n:0,t:performance.now(),tr,biss:false});if(!laeuft){laeuft=true;requestAnimationFrame(kauen)}return true}
 function kauen(t){
  for(const[c,e]of ESS){const sc=scene(),o=e.o;if(inW||!sc||!sc.includes(c)||!sc.includes(o)||o.hb!==c.id||(drag&&drag.moved&&(sc[drag.i]===c||sc[drag.i]===o))){ESS.delete(c);continue}
   const q=(t-e.t)/900,el=_nodes.get(o)?.x?.el,k=kopf(c),it=ITEM[o.r],hin=q<.35?q/.35:q<.62?1:Math.max(0,1-(q-.62)/.38),w=hin*hin*(3-2*hin);
   const zx=k.x+(o.x-c.x)*.22,zy=k.m+(e.tr?it.h*.92:it.h*.5)*o.s;
   if(el)el.setAttribute('transform',`translate(${f1(o.x+(zx-o.x)*w)} ${f1(o.y+(zy-o.y)*w)}) scale(${(o.f*o.s).toFixed(2)} ${o.s.toFixed(2)}) rotate(${f1(e.tr?w*-24*Math.sign(o.x-c.x||1)*o.f:0)} 0 ${-it.h/2})`);
   if(!e.biss&&q>.45){e.biss=true;if(e.tr)FX.sound('gluck');else{FX.sound('mampf');if(!TUETE.has(it.fam))o.bi=(o.bi||0)+1;kruemel(k.x,k.m,TUETE.has(it.fam)?'#f6d06a':farbe(o))}KAU.set(c,{m:e.tr?'cool':'staunen',bis:Date.now()+420});if(!drag)renderObjs()}
   if(q>=1){e.n++;e.t=t;e.biss=false;if(!drag)renderObjs();
    if(!drag&&(e.n>=3||(o.bi||0)>=3)){ESS.delete(c);const z=c.lz||{},not=e.tr?z.du:z.hu;S.stats[e.tr?'getrunken':'gegessen']=(S.stats[e.tr?'getrunken':'gegessen']||0)+1;if(!e.tr&&!TUETE.has(it.fam))weg(o);
     if(not){ohne(c,e.tr?'du':'hu');lohn(c,'satt',e.tr?`Ahh! ${name(c)} hat keinen Durst mehr.`:`Lecker! ${name(c)} ist satt.`)}else{gesicht(c,'lachen',1800);herzen(k.x,k.y-60,2)}
     if(e.tr&&z.mu>1&&/kaffee|cappuccino|espresso|latte/i.test(it.name)){z.mu=1;toast('Kaffee macht ein bisschen wach. Schlafen hilft richtig!',2200)}
     renderObjs();save()}
    else if(e.n>=3&&drag)e.n=2}}
  if(ESS.size)requestAnimationFrame(kauen);else laeuft=false}
 function kruemel(x,y,c){const L=$('fx');if(!L)return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<g transform="translate(${f1(x)} ${f1(y)})">${Array.from({length:7},(_,k)=>`<circle class="lkr" r="${3+k%3*1.500}" fill="${c}" stroke="#3b2622" stroke-width="1.500" style="--dx:${f1((k-3)*17)}px;--dy:${60+k%3*24}px"/>`).join('')}</g>`;L.appendChild(g);setTimeout(()=>g.remove(),800)}
 /* angebissen */
 function biss(o,s){const n=o.bi;if(!n||o.k!=='i')return s;const it=ITEM[o.r],w=it.w,h=it.h,r=Math.min(w,h)*.27,id=`bs${Math.round(w)}x${Math.round(h)}n${n}`,L=[[w*.36,-h*.8],[w*.02,-h*.86],[w*.38,-h*.36]].slice(0,n);
  return`<mask id="${id}" maskUnits="userSpaceOnUse" x="${-w}" y="${-h*1.500}" width="${w*2}" height="${h*2}"><rect x="${-w}" y="${-h*1.500}" width="${w*2}" height="${h*2}" fill="#fff"/>${L.map(([x,y])=>[[0,0,1],[-r*.8,r*.35,.62],[r*.1,r*.8,.62]].map(([a,b,q])=>`<circle cx="${f1(x+a)}" cy="${f1(y+b)}" r="${f1(r*q)}" fill="#000" stroke="none"/>`).join('')).join('')}</mask><g mask="url(#${id})">${s}</g>`}
 /* aufgerissene Packung */
 const INH={w_chips:o=>/salz/i.test(nam(o))?0:/kräuter/i.test(nam(o))?2:1,w_gummi:()=>3+(Math.random()<.5?1:0),w_muesli:()=>7};
 function offen(o,s){if(!o.auf)return s;const it=ITEM[o.r],w=it.w*.34,y=-it.h+13,a=FAM.snack.ids[INH[it.fam]?INH[it.fam](o):0],b=ITEM[a].svg.replace(/<rect class="n hit"[^>]*>/,'');
  return s+E(0,y,w,8,'#5a3a28')+[[-w*.5,2,-20],[w*.5,3,24],[0,-1,4]].map(([x,dy,r])=>`<g transform="translate(${f1(x)} ${f1(y+dy)}) rotate(${r}) scale(.62)">${b}</g>`).join('')+P(`M${f1(-w)} ${f1(y)}L${f1(-w-12)} ${f1(y-10)}L${f1(-w-6)} ${f1(y+10)}ZM${f1(w)} ${f1(y)}L${f1(w+12)} ${f1(y-10)}L${f1(w+6)} ${f1(y+10)}Z`,farbe(Object.assign({},o,{auf:0})))}
 const bild=(o,s)=>o.auf||o.bi?biss(o,offen(o,s)):s;

 /* ---------- Loslassen auf einer Figur ---------- */
 function auf(d,p){const sc=scene(),o=sc[d.i];if(!o||o.k!=='i'||o.p||d.car.length&&!KL[o.r])return false;
  const it=ITEM[o.r],w=WZ[o.r],m=it.fam==='maske',mitte={x:o.x,y:o.y-it.h*o.s*.5};
  if(d.gerieben||w){const c=d.gerieben?d.rc:treffer(p,true)||treffer(mitte,true);if(c){
    if(w==='pads'){if(!mensch(c))return false;lz(c).pad=Date.now();FX.sound('plopp');zurueck(d);toast('Entspannen! Das hilft gegen Augenringe.',1800);save();return true}
    if(!d.gerieben)schritt(w,c);if(zurueck(d))return true}return false}
  if(m){const c=treffer(p)||treffer(mitte,true);if(!c)return false;if(!mensch(c)){toast(`Die Maske passt ${name(c)} nicht.`,1600);return false}
   lz(c).mk={r:o.r,t:Date.now()};delete c.lz.sm;weg(o);const k=kopf(c);FX.sparkle(k.x,k.y);snd('pop');toast('Kurz einwirken lassen …',1800);save();return true}
  if(it.fam==='skincare'&&it.name==='Tuchmaske'&&treffer(p)){tipp(o);const c=treffer(p);lz(c).mk={r:o.r,t:Date.now()};if(!mensch(c)){ohne(c,'mk');return false}weg(o);toast('Ausgepackt und aufgelegt! Kurz einwirken lassen …',2200);save();return true}
  if(KL[o.r]){const c=treffer(p)||treffer(mitte);return c&&!TR.liegt(c,sc)?anziehen(c,o):false}
  if(isst(o)||trinkt(o)){const c=treffer(p,true)||treffer(mitte,true);if(!c||TR.liegt(c,sc)||typ(c)==='robo'||it.w*o.s>200)return false;
   const k=kopf(c);gebe(c,o,d);essen(c,o);return true}
  return false}
 /* in die Hand geben (freie Seite), auch wenn der Finger am Mund war */
 function gebe(c,o,d){const sc=scene();oid(c);oid(o);const u=sc.filter(q=>q!==o&&q.hb===c.id).map(q=>q.hk||1);let k=(o.x>=c.x?1:-1)*c.f;if(u.includes(k))k=-k;
  if(u.includes(k)){const j=sc.findIndex(q=>q!==o&&q.hb===c.id&&(q.hk||1)===k);delete sc[j].hb;delete sc[j].hk;moveObj(j,k*c.f*40,Math.min(1000,c.y+10)-sc[j].y)}
  o.hb=c.id;o.hk=k;const h=TR.hand(c,chCfg(c).size||1,k);shift(d,h.x,h.y+TR.grip(o.r)*o.s)}
 /* Werkzeug wieder dahin, wo es war */
 function zurueck(d){const o=scene()[d.i];if(d.spawn){const c=d.rc||treffer({x:o.x,y:o.y});const x=c?c.x+120:o.x,y=c?c.y+14:900;shift(d,clamp(x,60,floorW(S.cur)-60),clamp(y,760,990));return true}
  if(d.hb0&&scene().some(c=>c.id===d.hb0[0])){[o.hb,o.hk]=d.hb0;const ci=byId(scene(),o.hb);snapHeld(ci);return true}
  shift(d,d.x0,d.y0);return true}

 /* ---------- Antippen ---------- */
 function tipp(o){if(o.k!=='i'||o.p||BM)return 0;const it=ITEM[o.r],m={x:o.x,y:o.y-it.h*o.s*.6};
  if(it.fam==='skincare'&&it.name==='Tuchmaske'){o.r=zufall(FAM.maske.ids);delete o.fa;delete o.d;delete o.v;fetzen(m.x,m.y,'#dccbff');FX.poof(m.x,m.y,.6);FX.sound('ratsch');S.stats.auspack=(S.stats.auspack||0)+1;setTimeout(()=>toast('Ausgepackt! Zieh die Maske jetzt auf ein Gesicht.',2600),30);return 2}
  if(o.hb){const c=scene().find(q=>q.id===o.hb);if(c&&(isst(o)||trinkt(o))){if(essen(c,o))return 2}}
  if(TUETE.has(it.fam)){const da=scene().filter(q=>fam(q)==='snack').length;
   if(!o.auf){o.auf=1;fetzen(m.x,o.y-it.h*o.s,farbe(o));FX.confetti(m.x,o.y-it.h*o.s,12);FX.sound('knall');S.stats.auspack=(S.stats.auspack||0)+1}else FX.sound('raschel');
   if(da<9)spritz(o,Math.min(o.auf===1&&da<6?3:1,9-da));else toast('Es liegt schon genug herum. Gib es erst mal jemandem zu essen!',2200);o.auf=2;return 2}
  return 0}
 /* Knabbersachen fliegen heraus und landen auf dem Boden davor */
 function spritz(o,n){const sc=scene(),it=ITEM[o.r],L=$('fx'),y0=o.y-it.h*o.s;
  for(let k=0;k<n;k++){const r=FAM.snack.ids[INH[it.fam](o)],x=clamp(o.x+(k-(n-1)/2)*74+(Math.random()-.5)*50+(n===1?(Math.random()<.5?-80:80):0),50,floorW(S.cur)-50),y=clamp(Math.max(o.y+20,830)+Math.random()*70,800,985),q={k:'i',r,x:Math.round(x),y:Math.round(y),f:Math.random()<.5?1:-1,s:1};sc.push(q);
   if(L&&!reduced()){const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=ITEM[r].svg;L.appendChild(g);const t0=performance.now();FLUG.add(q);
    const f=t=>{const u=Math.min(1,(t-t0)/620);g.setAttribute('transform',`translate(${f1(o.x+(x-o.x)*u)} ${f1(y0+(y-y0)*u-Math.sin(u*Math.PI)*170)}) rotate(${f1(u*360)})`);if(u<1)requestAnimationFrame(f);else{g.remove();FLUG.delete(q);malen()}};requestAnimationFrame(f)}}}
 const FLUG=new Set();
 function fetzen(x,y,c){const L=$('fx');if(!L||reduced())return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<g transform="translate(${f1(x)} ${f1(y)})">${[-50,-24,8,34,58].map((dx,k)=>`<path class="lkr" d="M-9 -7L8 -9L11 5L-6 9Z" fill="${k%2?c:lt(c,.4)}" stroke="#3b2622" stroke-width="2.500" style="--dx:${dx*1.600}px;--dy:${70+k%3*30}px"/>`).join('')}</g>`;L.appendChild(g);setTimeout(()=>g.remove(),800)}

 /* Denkblase angetippt: das Passende zeigen oder daneben legen */
 /* ---------- Hunger bei Katzen und Hunden: mit Napf gehen sie selbst fressen, ohne Napf kommt die Denkblase ---------- */
 let tierT=0;const tiername=o=>{const a=Tiere.art(o);return(a===1?/katze/i.test(o.r):a[0]==='k')?'Die Katze':'Der Hund'};
 function tierRunde(){if(!an||document.hidden||inW||!S||SLOT==null||!S.cur||drag||PD||$('modal').classList.contains('on'))return;
  const L=scene().filter(o=>o.k==='i'&&!o.p&&Tiere.haus(o));if(!L.length)return;const t=Date.now(),H=L.filter(o=>o.hu);
  if(H.length){tierT=t+120000+Math.random()*60000;H.forEach(o=>{if(Tiere.napf(o))Tiere.eile(o);else if(o.hu===1){o.hu=2;FX.sound(tiername(o)==='Die Katze'?'meow':'woof');malen();save(true)}})}
  else if(!tierT)tierT=t+45000;
  else if(t>tierT){zufall(L).hu=1;save(true)}}
 function tierBlase(o){if(!Tiere.haus(o)||Tiere.napf(o))return'';const it=ITEM[o.r],geht=Tiere.geht(o),k=it.prop||it.kat?.5:1,y=geht||Tiere.liegt(o)?-150*k:-it.h-22;
  return`<g class="lzb" transform="translate(${f1(geht?96*k:it.w*.34)} ${f1(y)}) scale(${f1(o.f<0?-.85/o.s:.85/o.s)} ${f1(.85/o.s)})"><g class="lzw">${C(-34,46,8,'#fff')+C(-48,62,5,'#fff')+C(0,0,43,'#fff')}${[[-14,-6],[0,-12],[14,-6],[-6,-3],[8,-2]].map(([x,q])=>E(x,q,8,6,'#a5602a')).join('')}${P('M-26 0H26L32 22H-32Z','#e05a47')+P(HEART(0,10,6),'#fff',N)}</g></g>`}
 function tierSatt(o){const h=o.hu;delete o.hu;S.stats.futter=(S.stats.futter||0)+1;const y=o.y-150*(ITEM[o.r].prop||ITEM[o.r].kat?.5:1);herzen(o.x,y,3);if(h===2){addCoins(2);snd('coin');toast(`${tiername(o)} ist satt! ${starIcon} +2`,2200)}save(true)}
 function tierHilfe(o){if(!o.hu)return false;const r=o.x+190<floorW(S.cur)-60?1:-1,q={k:'i',r:'napf',x:Math.round(o.x+190*r),y:Math.round(clamp(Math.max(o.y,860),780,985)),f:1,s:1};scene().push(q);renderObjs();save();const m=objMid(q);FX.poof(m.x,m.y,.8);snd('pop');toast(`${tiername(o)} hat Hunger. Hier ist ein Napf!`,2400);Tiere.eile(o);return true}

 function hilfe(i){if(scene()[i]?.k==='i')return tierHilfe(scene()[i]);const c=scene()[i],k=c&&braucht(c);if(!k)return false;const sc=scene(),frei=o=>o.k==='i'&&!o.p&&!o.hb&&!_weg.has(o),da=f=>sc.filter(o=>frei(o)&&f(o)).sort((a,b)=>Math.abs(a.x-c.x)-Math.abs(b.x-c.x))[0];
  const bett=o=>SEAT[o.r]&&SEAT[o.r].some(p=>p[2]&&p[2].l!=='wanne'),wanne=o=>SEAT[o.r]&&SEAT[o.r].some(p=>p[2]&&p[2].l==='wanne');
  let q,id,txt=`${name(c)} ${NOT[k][0]}`;
  if(k==='mu'){q=da(bett);if(!q){toast(`${name(c)} ist müde, aber hier ist kein Bett. Stell eins hin oder nimm die Figur in der Tasche mit.`,3600);snd('bad');return true}}
  else if(k==='dr'){q=da(wanne)||da(o=>WZ[o.r]==='wasch');id='skincare'}
  else if(k==='pi'){q=da(o=>fam(o)==='maske'||nam(o)==='Tuchmaske');id=FAM.skincare.ids.find(x=>ITEM[x].name==='Tuchmaske');txt=`${name(c)} hat Pickel. Tipp die Tuchmaske an, dann zieh sie aufs Gesicht!`}
  else if(k==='bart'){q=da(o=>WZ[o.r]==='bart');id='rasierer'}
  else if(k==='zz'){q=da(o=>WZ[o.r]==='haar');id='styling'}
  else if(k==='hu'){q=da(isst);id=zufall(['apfel','sandwich','muffin','banane'])}
  else{q=da(trinkt);id=zufall(['saft','limo','kakao'])}
  if(q&&Math.abs(q.x-c.x)>1500&&id)q=null;
  if(!q){const r=c.x+170<floorW(S.cur)-60?1:-1;q={k:'i',r:id,x:Math.round(c.x+170*r),y:Math.round(clamp(c.y+10,780,985)),f:1,s:1};sc.push(q);renderObjs();save();const m=objMid(q);FX.poof(m.x,m.y,.8)}
  else if(q.x<camX+80||q.x>camX+visW()-80)panTo(q.x-visW()/2);
  const j=sc.indexOf(q);setTimeout(()=>{if(!drag)hop(j)},350);setTimeout(()=>{if(!drag)hop(j)},1000);snd('pop');toast(txt,3600);return true}

 addEventListener('load',()=>setInterval(()=>{runde();tierRunde()},1000));
 return{tierRunde,tierBlase,tierSatt,tierBald(){tierT=1},cfg,haut,wirr,maske,mimik,blase,reib,auf,tipp,hilfe,bild,abend,weg,isst,trinkt,essen,gib,runde,braucht,herzen,kopf,KL,WZ,farbe,FLUG,schlaeft:c=>!!TRAN.get(c)?.schl,stopp(){an=false},los(){an=true;naechst=0},bald(){naechst=1}}
})();
