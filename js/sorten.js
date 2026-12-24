/* Sorten 2: Jedes Ding gibt es in mindestens 3 Designs.
   Die neuen Designs entstehen aus dem Original: andere Farben, Muster, andere Bilder.
   Danach bekommt jede Sache ihre eigene Familie (Staffelei nur mit Staffeleien, Globus nur mit Globen ...). */
const SRT=(()=>{
const hx=c=>{c=c.slice(1);if(c.length===3)c=c.replace(/./g,'$&$&');return[0,2,4].map(i=>parseInt(c.substr(i,2),16)/255)};
const toHsl=([r,g,b])=>{const mx=Math.max(r,g,b),mn=Math.min(r,g,b),l=(mx+mn)/2;let h=0,s=0;
 if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h*=60}return[h,s,l]};
const cl=v=>Math.max(0,Math.min(1,v));
const toHex=(h,s,l)=>{h=((h%360)+360)%360;s=cl(s);l=cl(l);const k=n=>(n+h/30)%12,a=s*Math.min(l,1-l),
 f=n=>l-a*Math.max(-1,Math.min(k(n)-3,Math.min(9-k(n),1)));return'#'+[f(0),f(8),f(4)].map(v=>Math.round(v*255).toString(16).padStart(2,'0')).join('')};
const inH=(h,lo,hi)=>lo<=hi?h>=lo&&h<=hi:h>=lo||h<=hi;
/* Regel: [vonH, bisH, Ziel, sMal, lMal, minS, minL, maxL, maxS]
   Ziel: Farbton (Zahl), '#hex' (Farbe, Helligkeit wird mitgenommen), '+n' (Farbton drehen),
   'k' schwarz, 'w' weiß, 'g' gold, 's' silber, 'p' pastell, 'd' dunkler */
function conv(h,s,l,to,sm,lm,minL,maxL){
 if(typeof to==='number')return toHex(to,s*sm,l*lm);
 if(to[0]==='#'){const[th,ts,tl]=toHsl(hx(to));return toHex(th,ts*sm,tl+(l-(minL+maxL)/2)*.7*lm)}
 if(to[0]==='+')return toHex(h+ +to.slice(1),s*sm,l*lm);
 switch(to){case'k':return toHex(h,s*.15,.13+l*.26);case'w':return toHex(h,s*.2,.87+l*.11);
  case'g':return toHex(44,.8,Math.min(.74,l*lm*1.02));case's':return toHex(210,.08,.5+l*.38);
  case'p':return toHex(h,s*.75,l+(1-l)*.42);case'd':return toHex(h,s,l*.68)}
 return toHex(h,s,l);
}
function rc(svg,rules){
 return svg.replace(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b/g,c=>{const[h,s,l]=toHsl(hx(c));
  for(const r of rules){const[lo,hi,to,sm=1,lm=1,minS=.3,minL=.22,maxL=.95,maxS=1]=r;
   if(!inH(h,lo,hi)||s<minS||s>maxS||l<minL||l>maxL)continue;return conv(h,s,l,to,sm,lm,minL,maxL)}
  return c});
}
const KEYS=['svg','svgL','svgB','svgF','svgBL','svgFL'];
function make(base,id,name,rules,o={},n=1){
 const b=ITEM[base];if(!b||ITEM[id])return null;
 const it=Object.assign({},b,{id,name});delete it.fam;
 it.price=o.p??(b.price?b.price+n*10:n*10+5);
 for(const k of KEYS){if(!b[k])continue;let s=b[k];
  if(o.rep)o.rep.forEach(([a,z])=>{s=s.split(a).join(z)});
  s=rc(s,rules);
  if(o.add&&!/B/.test(k))s+=typeof o.add==='function'?o.add(k):o.add;
  if(o.under&&!/F/.test(k))s=o.under+s;
  it[k]=s}
 ITEM[id]=it;IT.push([id,name,b.cat,it.price,it.w,it.h,it.svg,b.flat?'f':b.hang?'h':undefined]);
 return it;
}
/* V('basis',[[endung,name,regeln,optionen],...]) */
const made={};
function V(base,list){made[base]=[base];list.forEach(([suf,name,rules,o],k)=>{const id=base+'_'+suf;if(make(base,id,name,rules,o||{},k+1))made[base].push(id)})}
return {V,rc,make,made,toHex};
})();

/* ---------- Farbbereiche ---------- */
const sR=[340,16],sO=[17,37],sY=[38,56],sG=[60,160],sT=[160,186],sB=[187,236],sV=[237,292],sP=[293,339];
const rR=(to,sm=1,lm=1)=>[...sR,to,sm,lm,.5,.3,.72];   /* Rot (nicht Rosa) */
const rB=(to,sm=1,lm=1)=>[...sB,to,sm,lm,.4];
const rY=(to,sm=1,lm=1)=>[...sY,to,sm,lm,.6];
const rO=(to,sm=1,lm=1)=>[...sO,to,sm,lm,.6,.3,.75];
const rG=(to,sm=1,lm=1)=>[...sG,to,sm,lm,.2];
const rV=(to,sm=1,lm=1)=>[...sV,to,sm,lm,.4];
const rWh=(to)=>[0,360,to,1,1,0,.97,1.01,.05];          /* reines Weiß */
const rGr=(to,a,b)=>[0,360,to,1,1,0,a,b,.2];            /* Grautöne in einem Helligkeitsbereich */

/* ---------- Bilder und Muster für einzelne Designs ---------- */
const easel=k=>{
 if(k==='nacht')return R(-62,-210,124,110,'#26306b',4)+C(26,-178,14,'#fff3b0',N)+C(33,-183,12,'#26306b',N)+P(STAR(-30,-186,7),'#f2d15c',N)+P(STAR(-4,-164,5),'#fff',N)+P(STAR(-44,-150,4),'#fff',N)+P(STAR(8,-196,4),'#fff',N)+P('M-62 -106Q-20 -140 20 -118Q40 -130 62 -116V-102H-62Z','#3d5aa8',N);
 if(k==='blume')return R(-62,-210,124,110,'#fff8ec',4)+CL('M0 -128V-172','#5ea84a',4)+P('M0 -146q-18 -4 -22 -16q16 -2 22 10Z','#8cc96b',N)+petals(6,0,-176,13,8,12,'#ff6f91')+C(0,-176,7,'#f2d15c',N)+P('M-16 -102q-6 -22 4 -30h24q10 8 4 30Z','#4fa3e0');
 if(k==='katze')return R(-62,-210,124,110,'#e8f6fb',4)+P('M-26 -166l4 -28l20 16ZM26 -166l-4 -28l-20 16Z','#f2a65a')+C(0,-150,30,'#f2a65a')+C(-11,-155,4,'#3b2622',N)+C(11,-155,4,'#3b2622',N)+P('M-4 -144h8l-4 5Z','#ff6f91',N)+CL('M-34 -146h16M-34 -139h16M18 -146h16M18 -139h16','#3b2622',1.6);
 return '';
};
const easelLegs=c=>[['<path d="M-60 0L0 -260L60 0M0 -260V-10" fill="none" stroke-width="8"/>','<path d="M-60 0L0 -260L60 0M0 -260V-10" fill="none" stroke-width="8"/>'+CL('M-60 0L0 -260L60 0M0 -260V-10',c,3.5)]];
const scopeG=s=>`<g transform="rotate(-25 0 -130)">${s}</g>`;
const pent=(x,y,r,c='#2a2a33')=>P(Array.from({length:5},(_,k)=>{const a=-Math.PI/2+k*Math.PI*2/5;return(k?'L':'M')+f1(x+Math.cos(a)*r)+' '+f1(y+Math.sin(a)*r)}).join('')+'Z',c,N);
const dots=(pts,c='#fff',r=6)=>pts.map(([x,y])=>C(x,y,r,c,N)).join('');

const V=SRT.V;
/* ---------- Entdecken ---------- */
V('globus',[['antik','Alter Globus',[rB('#e8d5a8'),rG('#b5814a'),[18,30,'g',1,1.3,.3,.2,.5]]],
 ['nacht','Leuchtglobus',[rB('#26306b'),rG('#f2d15c'),[18,30,'s',1,1,.3,.2,.5]]],
 ['rosa','Fantasie-Globus',[rB('#ff8fa3'),rG('#9b7ad8'),[18,30,'#f4f1ea',1,1,.3,.2,.5]]]]);
V('staffelei',[['schwarz','Schwarze Staffelei',[[20,36,'k',1,1,.3]],{add:easel('nacht'),rep:easelLegs('#3b3f46')}],
 ['weiss','Weiße Staffelei',[[20,36,'w',1,1,.3]],{add:easel('blume'),rep:easelLegs('#fbf8f2')}],
 ['rosa','Rosa Staffelei',[[20,36,340,1.3,1.18,.3]],{add:easel('katze'),rep:easelLegs('#ff8fa3')}]]);
V('mikroskop',[['rosa','Rosa Mikroskop',[[0,360,'#ffc2d1',1,1,0,.9,.97,.4],rGr('#c46a9b',.1,.4)]],['weiss','Weißes Mikroskop',[rGr('#f4f1ea',.1,.4),rGr('#cfd6dd',.55,.7)]],
 ['blau','Blaues Mikroskop',[[0,360,'#bfe3f0',1,1,0,.9,.97,.4],rGr('#3d5aa8',.1,.4)]]]);
V('teleskop',[['rot','Rotes Teleskop',[[220,265,355,.9,1]]],
 ['gold','Goldenes Teleskop',[[220,265,'g']],{add:scopeG(R(-44,-174,70,16,'#cfd6dd',7)+R(-24,-160,8,12,'#9aa3ad',2))}],
 ['stern','Sternen-Teleskop',[[220,265,'#26306b']],{add:scopeG(P(STAR(-44,-130,9),'#f2d15c',N)+P(STAR(-6,-128,6),'#fff',N)+P(STAR(30,-132,8),'#f2d15c',N))}]]);
/* ---------- Spielsachen ---------- */
V('teddy',[['weiss','Eisbär-Teddy',[[20,36,'#f4f1ea',1,1,.35,.35,.7],rR(205)]],['rosa','Rosa Teddy',[[20,36,345,1.3,1.3,.35,.35,.7],rR(47,1.2,1.12)]]]);
V('ball',[['blau','Blauer Ball',[rR(205)]],['fussball','Fußball',[rR('w')],{add:pent(0,-42,13)+pent(-27,-31,8)+pent(27,-31,8)+pent(-15,-69,8)+pent(15,-69,8)}],
 ['gelb','Gelber Ball',[rR(47,1.2,1.12)]]]);
V('kloetze',[['pastell','Pastell-Bauklötze',[[0,360,'p',1,1,.3]]],['holz','Holz-Bauklötze',[[0,360,'#d39a68',1,1,.3,.3,.75]]]]);
V('puppe',[['rot','Puppe im roten Kleid',[rV(7,1.2,.95),[36,44,'#6b4128',1,1,.6,.45,.7]]],['blau','Puppe im blauen Kleid',[rV(205,1.1,.95),[36,44,18,1,1,.6,.45,.7]]]]);
V('spielauto',[['blau','Blaues Spielzeugauto',[rR(205)]],
 ['polizei','Polizeiauto',[rR('w')],{add:R(-62,-40,126,8,'#4fa3e0',2,N)+R(-8,-94,16,10,'#4fa3e0',3)+R(-2,-92,4,6,'#fff',1,N)}],
 ['taxi','Gelbes Taxi',[rR(47,1.2,1.12)],{add:R(-15,-93,30,10,'#2a2a33',3)+R(-9,-91,18,6,'#f2d15c',2,N)}]]);
V('kreisel',[['rosa','Rosa Kreisel',[rY(340,1.1,1.15),rB(270),rR(47,1.2,1.1)]],['gruen','Grüner Kreisel',[rY(100,.6,.95),rB(47,1.2,1.1),rR(205)]]]);
V('einhorn',[['blau','Blaues Einhorn',[rWh('#cfe8ff')]],['lila','Lila Einhorn',[rWh('#e6dcff'),[...sP,205,1,1,.4],[340,356,47,1,1,.5,.6,.95]]]]);
V('truhe',[['rosa','Rosa Schmucktruhe',[[18,30,340,1.1,1.9,.3,.2,.45],rB(270)]],['blau','Blaue Piratentruhe',[[18,30,215,1,1.2,.3,.2,.45],rB(0)]]]);
/* ---------- Feste ---------- */
V('ballon',[['rosa','Rosa Luftballons',[[340,360,330,.9,1.08,.5],rB(345,1,1.15),rY(300,.6,1.05)]],['blau','Blaue Luftballons',[[340,360,215,.8,.95,.5],rB(230,.8,.9),rY(195,.8,1)]]]);
V('geschenk',[['rot','Rotes Geschenk',[rB(355,.9,1),rY('w')]],
 ['gruen','Grünes Geschenk mit Punkten',[rB(110,.6,.9),rY(355,.85,.95)],{add:dots([[-30,-62],[-30,-24],[30,-62],[30,-24],[-36,-94],[36,-94]])}]]);
V('kuerbis',[['weiss','Weißer Kürbis',[rO('#f4ecdc')]],['gruen','Grüner Kürbis',[rO(95,.55,.9)]]]);
V('osterkorb',[['blau','Blauer Osterkorb',[[28,40,205,1.1,1,.35,.4,.7]]],['rosa','Rosa Osterkorb',[[28,40,340,1.3,1.1,.35,.4,.7]]]]);
V('schneemann',[['blau','Schneemann mit blauem Schal',[rR(205,1,1.05)]],['gruen','Schneemann mit grünem Schal',[rR(120,.6,.9),[225,245,'#e05a47',1,1,.1,.18,.3,.3]]]]);
/* ---------- Musik ---------- */
V('gitarre',[['blau','Blaue Gitarre',[[0,18,205,.9,1,.5,.4,.75]]],['schwarz','Schwarze Gitarre',[[0,18,'k',1,1,.5,.4,.75]]]]);
V('trommel',[['blau','Blaue Trommel',[rR(205)]],['gelb','Gelbe Trommel',[rR(47,1.2,1.12)]]]);
V('xylophon',[['pastell','Pastell-Xylophon',[[36,360,'p',1,1,.4],[0,15,'p',1,1,.4],[28,33,'p',1,1,.8]]],
 ['holz','Holz-Xylophon',[[36,360,'#d39a68',1,1,.4,.3,.75],[0,15,'#c99a6a',1,1,.4,.3,.75],[28,33,'#b5814a',1,1,.8,.3,.75]]]]);
V('mikrofon',[['gold','Goldenes Mikrofon',[rGr('#e8b93a',.4,.7)]],['rosa','Rosa Mikrofon',[rGr('#ff8fa3',.25,.5)]]]);
V('klavier',[['weiss','Weißes Klavier',[rGr('#f4f1ea',.15,.3)]],['rot','Rotes Klavier',[rGr('#b5302a',.15,.3)]]]);
/* ---------- Technik ---------- */
V('radio',[['blau','Blaues Radio',[rO(205,.85,1),[...sB,25,1.5,1.3,.3]]],['mint','Mintgrünes Radio',[rO(165,.55,1.1),[...sB,345,1.5,1.5,.3]]]]);
V('tv',[['weiss','Weißer Fernseher',[rGr('#e9eef2',.12,.35)]],['nacht','Fernseher mit Sternenhimmel',[rB('#26306b'),[70,90,'#1f4d3a',1,1,.5],rY('#fff3b0')]],
 ['trick','Fernseher mit Trickfilm',[rB(330,.8,1.05),[70,90,270,.7,1.2,.5]]]]);
V('laptop',[['rosa','Rosa Laptop',[rGr('#ff8fa3',.55,.9)]],['gold','Goldener Laptop',[rGr('#e8b93a',.55,.9)]]]);
V('konsole',[['lila','Lila Spielkonsole',[rB(270,.8,1.05),rR(330,1,1.1)]],['gruen','Grüne Spielkonsole',[rB(100,.6,.95),rR(47,1.2,1.1)]]]);
V('plattenspieler',[['blau','Blauer Plattenspieler',[[18,30,210,1,1.1,.35,.3,.6],rR(47,1.2,1.1)]],['rosa','Rosa Plattenspieler',[[18,30,340,1.1,1.35,.35,.3,.6],rY(205)]]]);
/* ---------- Party ---------- */
V('disco',[['gold','Goldene Discokugel',[rGr('#e8b93a',.4,.9)]],['rosa','Rosa Discokugel',[rGr('#ff8fa3',.4,.9)]]]);
V('lichterkette',[['rosa','Rosa Lichterkette',[[0,360,340,1,1,.4,.55,.95]]],['blau','Blaue Lichterkette',[[0,360,205,.9,1,.4,.55,.95]]]]);
V('wimpel',[['pastell','Pastell-Wimpelkette',[[0,360,'p',1,1,.2,.3]]],['bunt','Kunterbunte Wimpelkette',[[0,360,'+150',1,1,.2,.3]]]]);
/* ---------- Laden ---------- */
V('obstkiste',[['orangen','Kiste mit Orangen',[rR(28,1.1,1.1),rY(30),rG(30,1.6,1.05)]],['aepfel','Kiste mit grünen Äpfeln',[rR(95,.65,1.05),rY(90,.6,.95),rO(85,.6,.95)]]]);
V('einkaufskorb',[['blau','Blauer Einkaufskorb',[[0,16,205,1,1,.5,.3,.72]]],['gruen','Grüner Einkaufskorb',[[0,16,120,.6,.95,.5,.3,.72]]]]);
V('wagen',[['blau','Blauer Einkaufswagen',[rR(205),rGr('#bfe3f0',.75,.9)]],['gelb','Gelber Einkaufswagen',[rR(47,1.2,1.12),rGr('#f7e08a',.75,.9)]]]);
V('kasse',[['rot','Rote Kasse',[[160,200,355,1.4,1.5,.3,.2,.7]]],['lila','Lila Kasse',[[160,200,270,1.2,1.5,.3,.2,.7]]]]);
V('kleiderstaender',[['pastell','Kleiderständer mit Pastellkleidern',[[0,360,'p',1,1,.4,.3]]],['winter','Kleiderständer mit Winterjacken',[[0,360,'d',1,1,.4,.3]]]]);
V('schaufensterpuppe',[['blau','Schaufensterpuppe im blauen Kleid',[[...sP,205,.9,.95,.4],rV(47,1.4,1.05)]],['gruen','Schaufensterpuppe im grünen Kleid',[[...sP,120,.55,.95,.4],rV(30,1.4,1.02)]]]);
V('schuhregal',[['weiss','Weißes Schuhregal',[[18,32,'w',1,1,.4,.3,.65]]],['blau','Blaues Schuhregal',[[18,32,210,1,1.05,.4,.3,.65]]]]);
/* ---------- Klinik ---------- */
V('arztkoffer',[['blau','Blauer Arztkoffer',[rR(205)]],['gruen','Grüner Arztkoffer',[rR(140,.55,.85)]]]);
V('infusion',[['gelb','Infusionsständer mit gelbem Beutel',[[340,360,47,.85,.95,.5,.6,.9],rB(30)]],['lila','Infusionsständer mit lila Beutel',[[340,360,270,.6,.9,.5,.6,.9],rB(340,1.2,1.1)]]]);
V('rollstuhl',[['rot','Roter Rollstuhl',[rB(355)]],['gruen','Grüner Rollstuhl',[rB(140,.8,1.05)]]]);
V('krankenbett',[['rosa','Krankenbett mit rosa Decke',[rB(340,1.2,1.05)]],['gelb','Krankenbett mit gelber Decke',[rB(47,1.3,1.05)]]]);
/* ---------- Schule ---------- */
V('schulbank',[['weiss','Weiße Schulbank',[[20,36,'w',1,1,.3,.3,.75]]],['bunt','Bunte Schulbank',[[20,36,47,1.4,1.05,.3,.3,.75],rB(355)]]]);
V('buecher',[['pastell','Pastell-Bücherstapel',[[0,360,'p',1,1,.4]]],['bunt','Bunter Bücherstapel',[[0,360,'+120',1,1,.4]]]]);
V('schulranzen',[['rosa','Rosa Schulranzen',[rB(340,1.4,1.35)]],['gruen','Grüner Schulranzen',[rB(120,.75,1.05)]]]);
V('tafel',[['schwarz','Schwarze Tafel',[[160,186,'#2b2b33',1,1,.3]]],['weiss','Whiteboard',[[160,186,'#fbf8f2',1,1,.3],rWh('#4fa3e0'),[18,30,'#cfd6dd',1,1,.35,.3,.5]]]]);
/* ---------- Werkstatt ---------- */
V('werkbank',[['blau','Blaue Werkbank',[[15,32,212,.8,1.1,.3,.2,.6]]],['hell','Helle Werkbank',[[15,32,34,1,1.35,.3,.2,.6]]]]);
V('werkzeugkiste',[['blau','Blaue Werkzeugkiste',[rR(210)]],['gelb','Gelbe Werkzeugkiste',[rR(45,1.2,1.15)]]]);
V('leiter',[['alu','Alu-Leiter',[[18,32,'s',1,1,.35,.3,.7]]],['gelb','Gelbe Leiter',[[18,32,45,1.6,1.25,.35,.3,.7]]]]);
/* ---------- Tiere ---------- */
V('katze',[['schwarz','Schwarze Katze',[[28,42,'#3b3f46',1,1,.6,.4,.7]]],['grau','Graue Katze',[[28,42,'#9aa3ad',1,1,.6,.4,.7]]],['weiss','Weiße Katze',[[28,42,'#f4f1ea',1,1,.6,.4,.7]]]]);
V('hund',[['schwarz','Schwarzer Hund',[[20,34,'#3b3f46',1,1,.35,.3,.65]]],['weiss','Weißer Hund',[[20,34,'#f4f1ea',1,1,.35,.3,.65],rR(205)]]]);
V('welpe',[['braun','Brauner Welpe',[[20,40,'#8a5a3b',1,1,.4,.35,.8]]]]);
V('hase',[['braun','Brauner Hase',[rWh('#c99a6a')]],['grau','Grauer Hase',[rWh('#cfd6dd')]]]);
V('hamster',[['weiss','Weißer Hamster',[[25,35,'#f4f1ea',1,1,.5,.6,.8]]],['grau','Grauer Hamster',[[25,35,'#b8bec6',1,1,.5,.6,.8]]]]);
V('igel',[['hell','Heller Igel',[[18,30,30,1,1.45,.35,.2,.45]]],['grau','Grauer Igel',[[18,30,'#6c757d',1,1,.35,.2,.45]]]]);
V('schildkroete',[['braun','Braune Schildkröte',[rG(28,1.4,.95)]],['gelb','Gelbe Schildkröte',[rG(48,1.6,1.08)]]]);
V('pony',[['blau','Blaues Zauberpony',[[330,345,205,1,.98,.5,.9,1],rV(190,1,.95),[345,360,230,.8,.95,.5]]],['gold','Goldenes Zauberpony',[[330,345,50,1,.98,.5,.9,1],rV(330),[345,360,25,1,1,.5]]]]);
V('vogel',[['gelb','Kanarienvogel',[rB(50,1,1.05)]],['rot','Roter Vogel',[rB(5,.85,.95)]]]);
V('papagei',[['blau','Blauer Papagei',[rR(210),rB(47,1.2,1.1)]],['gruen','Grüner Papagei',[rR(110,.65,.95)]]]);
V('eule',[['weiss','Schneeeule',[[25,40,'#f4f1ea',1,1,.15,.4,.7]]],['grau','Graue Eule',[[25,40,'#8a8f96',1,1,.15,.4,.7]]]]);
V('hundekorb',[['blau','Blauer Hundekorb',[[10,22,210,.9,1.05,.4,.35,.65],[28,36,200,.8,1,.6,.7,.95]]],['gruen','Grüner Hundekorb',[[10,22,130,.6,1,.4,.35,.65],[28,36,90,.7,1,.6,.7,.95]]]]);
V('napf',[['blau','Blauer Futternapf',[[0,16,205,1,1,.5,.3,.72]]],['gelb','Gelber Futternapf',[[0,16,45,1.2,1.12,.5,.3,.72]]]]);
V('katzenbaum',[['blau','Blauer Kratzbaum',[[310,340,205,1.2,1,.25]]],['grau','Grauer Kratzbaum',[[310,340,'#9aa3ad',1,1,.25,.25,.7]]]]);
V('vogelkaefig',[['gold','Goldener Vogelkäfig',[rGr('#e8b93a',.55,.75)]],['rosa','Rosa Vogelkäfig',[[...sT,340,1.5,1.25,.3],rGr('#f49ac1',.55,.75)]]]);
V('hamsterkaefig',[['blau','Blauer Hamsterkäfig',[rY(205,.8,.95)]],['gruen','Grüner Hamsterkäfig',[rY(110,.6,.9)]]]);
V('aquarium',[['weiss','Weißes Aquarium',[[15,30,'w',1,1,.3,.15,.5]]]]);
V('fischglas',[['blau','Goldfischglas mit blauen Fischen',[[15,35,205,.85,.95,.6,.4,.75]]]]);
/* ---------- Camping & Garten ---------- */
V('zelt',[['blau','Blaues Zelt',[[12,30,210,.85,1,.5]]],['gruen','Grünes Zelt',[[12,30,125,.6,.95,.5]]]]);
V('lagerfeuer',[['blau','Blaues Zauberfeuer',[rO(200),rY(190,1,1.05)]],['lila','Lila Zauberfeuer',[rO(285,.8),rY(320,1,1.05)]]]);
V('grill',[['schwarz','Schwarzer Grill',[rR('k')]],['blau','Blauer Grill',[rR(205)]]]);
V('kuehlbox',[['rot','Rote Kühlbox',[rB(355)]],['gruen','Grüne Kühlbox',[rB(130,.75,.95)]]]);
V('laterne',[['gold','Goldene Laterne',[[0,360,'#c9962f',1,1,0,.2,.32,.15]]],['rot','Rote Laterne',[[0,360,'#c0392b',1,1,0,.2,.32,.15]]]]);
V('campingstuhl',[['rot','Roter Campingstuhl',[rB(355)]],['gruen','Grüner Campingstuhl',[rB(130,.8,.95)]]]);
V('liegestuhl',[['blau','Blauer Liegestuhl',[rR(205)]],['gruen','Grüner Liegestuhl',[rR(120,.6,.95),rY('w')]]]);
V('parkbank',[['gruen','Grüne Parkbank',[[18,30,140,.6,1,.35,.3,.6]]],['weiss','Weiße Parkbank',[[18,30,'w',1,1,.35,.3,.6]]]]);
V('sonnenschirm',[['blau','Blauer Sonnenschirm',[[330,360,205,.8,.95,.5,.5,.9]]],['gelb','Gelber Sonnenschirm',[[330,360,47,.9,1,.5,.5,.9]]]]);
V('schaukel',[['blau','Blaue Schaukel',[rR(205),rY(340,1,1.1)]],['gruen','Grüne Schaukel',[rR(120,.6,.95),rY(25)]]]);
V('gartenzwerg',[['blau','Gartenzwerg mit blauer Mütze',[rR(205),rB(355)]],['gruen','Gartenzwerg mit grüner Mütze',[rR(120,.6,.9),rB(47,1.2,1.1)]]]);
V('giesskanne',[['rot','Rote Gießkanne',[[...sT,355,1.5,1,.3]]],['gelb','Gelbe Gießkanne',[[...sT,47,1.7,1.12,.3]]]]);
V('vogelhaus',[['rot','Vogelhaus mit rotem Dach',[rB(355),rR(205)]],['gruen','Vogelhaus mit grünem Dach',[rB(120,.7,.95)]]]);
V('pylone',[['gelb','Gelber Leitkegel',[rO(47,1.05,1.12)]],['blau','Blauer Leitkegel',[rO(205,.85,1)]]]);
V('muelleimer',[['blau','Blaue Tonne',[rG(212,1.6,1.05)]],['gelb','Gelbe Tonne',[rG(47,3,1.45)]]]);
V('pilz',[['braun','Steinpilz',[rR('#8a5a3b')]]]);
/* ---------- Küchengeräte ---------- */
V('kaffeemaschine',[['rot','Rote Kaffeemaschine',[[0,360,'#e05a47',1,1,0,.6,.8,.2],[200,240,'#3b3f46',1,1,.1,.35,.5,.3]]],['mint','Mintgrüne Kaffeemaschine',[[0,360,'#9fe0d6',1,1,0,.6,.8,.2],[200,240,'#2f6f65',1,1,.1,.35,.5,.3]]]]);
V('toaster',[['mint','Mintgrüner Toaster',[rR(165,.6,1.05)]],['gelb','Gelber Toaster',[rR(47,1.2,1.12)]]]);
V('mikrowelle',[['rot','Rote Mikrowelle',[rGr('#e05a47',.75,.97)]],['schwarz','Schwarze Mikrowelle',[rGr('#3b3f46',.75,.97)]]]);
V('wasserkocher',[['blau','Blauer Wasserkocher',[rR(205)]],['gruen','Grüner Wasserkocher',[rR(120,.6,.95)]]]);
V('mixer',[['blau','Blauer Mixer mit Kiwi-Smoothie',[[0,16,205,1,1,.5,.3,.72],[340,360,100,.6,.9,.5,.7,.9]]],['gelb','Gelber Mixer mit Orangensaft',[[0,16,47,1.2,1.12,.5,.3,.72],[340,360,30,.9,.95,.5,.7,.9]]]]);
/* ---------- Obst ---------- */
V('apfel',[['gruen','Grüner Apfel',[rR(95,.75,1.08)]],['gelb','Gelber Apfel',[rR(48,1.1,1.15)]]]);
V('banane',[['gruen','Grüne Banane',[rY(80,.6,.95)]],['rot','Rote Banane',[rY(8,.8,.9)]]]);
V('birne',[['gelb','Gelbe Birne',[[60,90,48,1.3,1.08,.4]]],['rot','Rote Birne',[[60,90,5,1.1,.95,.4]]]]);
V('erdbeeren',[['heidel','Heidelbeeren',[rR(235,.6,.85)]],['himbeer','Himbeeren',[rR(325,1,1.25)]]]);
V('trauben',[['gruen','Grüne Weintrauben',[rV(85,.9,1.12)]],['rot','Rote Weintrauben',[rV(350,.9,.95)]]]);
V('melone',[['gelb','Gelbe Wassermelone',[[0,10,48,1,1.05,.5]]],['honig','Honigmelone',[[0,10,32,.95,1.08,.5],rG(70,1,1.4)]]]);
V('karotte',[['lila','Lila Karotte',[rO(285,.6,.8)]],['gelb','Gelbe Karotte',[rO(46,1,1.1)]]]);
/* ---------- Gebäck & Süßes ---------- */
V('brot',[['dunkel','Vollkornbrot',[[20,40,28,.9,.7,.3]]],['hell','Weißbrot',[[20,40,36,.8,1.3,.3]]]]);
V('croissant',[['schoko','Schoko-Croissant',[[20,40,22,.7,.62,.3]]],['gold','Butter-Croissant',[[20,40,40,1.15,1.1,.3]]]]);
V('brezel',[['schoko','Schoko-Brezel',[[20,40,22,.7,.6,.3]]],['zucker','Zucker-Brezel',[[20,40,32,.9,1.3,.3]]]]);
V('muffin',[['blau','Blaubeer-Muffin',[[20,26,30,1.2,1.65,.35,.3,.45],[330,355,205,.7,.95,.5,.6,.85]]],['gruen','Pistazien-Muffin',[[20,26,85,1,1.5,.35,.3,.45],[330,355,120,.55,.9,.5,.6,.85]]]]);
V('donut',[['schoko','Schoko-Donut',[[340,360,'#6b4128',1,1,.8,.7,.85]]],['vanille','Vanille-Donut',[[340,360,'#fff3d0',1,1,.8,.7,.85]]]]);
V('zimtschnecke',[['schoko','Schoko-Schnecke',[[28,40,24,.75,.62,.5,.5,.7]]],['rosa','Zuckerschnecke mit rosa Guss',[rWh('#ffc8dd')]]]);
V('kekse',[['schoko','Schoko-Kekse',[[28,40,'#6b4128',1,1,.5,.5,.7],[18,26,'#fff8ec',1,1,.4,.15,.3]]],['rosa','Rosa Kekse',[[28,40,345,.9,1.25,.5,.5,.7]]]]);
V('torte',[['schoko','Schokotorte',[[330,345,'#8a5a3b',1,1,.5,.8,.95],[25,35,'#6b4128',1,1,.6,.5,.75]]]]);
V('eis',[['schoko','Schoko-Eis',[[330,345,'#8a5a3b',1,1,.5,.75,.95],[200,215,'#fff3d0',1,1,.5,.75,.95]]],['minze','Minz-Eis',[[330,345,'#9fe6c0',1,1,.5,.75,.95],[200,215,'#f7e08a',1,1,.5,.75,.95]]]]);
V('eisbecher',[['schoko','Schoko-Eisbecher',[[340,355,'#8a5a3b',1,1,.5,.7,.9]]],['minze','Minz-Eisbecher',[[340,355,'#9fe6c0',1,1,.5,.7,.9]]]]);
V('lolli',[['blau','Blauer Lolli',[[340,360,205,.8,.95,.5,.5,.85],[0,16,215,1,1,.5,.3,.72]]],['gruen','Grüner Lolli',[[340,360,100,.55,.95,.5,.5,.85],[0,16,130,.6,.9,.5,.3,.72]]]]);
/* ---------- Getränke & Essen ---------- */
V('kakao',[['rot','Kakao in roter Tasse',[rB(355)]],['gelb','Kakao in gelber Tasse',[rB(47,1.2,1.1)]]]);
V('cappuccino',[['blau','Cappuccino in blauer Tasse',[rWh('#7cc3f0')]],['rosa','Cappuccino in rosa Tasse',[rWh('#ff8fa3')]]]);
V('milch',[['schoko','Kakaomilch',[rB('#8a5a3b')]],['erdbeer','Erdbeermilch',[rB(340,1.3,1.25)]]]);
V('saft',[['apfel','Apfelsaft',[[25,50,60,.9,1.05,.6]]],['kirsch','Kirschsaft',[[25,50,355,.85,.9,.6],[0,16,205,1,1,.5,.3,.72]]]]);
V('limo',[['himbeer','Himbeer-Limo',[[90,120,340,1.2,1,.4]]],['zitrone','Zitronen-Limo',[[90,120,52,1.4,1,.4]]]]);
V('pizza',[['pilz','Pilzpizza',[[350,360,'#c99a6a',1,1,.8,.2,.4]]],['gemuese','Gemüsepizza',[[350,360,110,.5,1.6,.8,.2,.4]]]]);
V('sandwich',[['kaese','Käsesandwich',[rR(47,1.2,1.12)]],['vollkorn','Vollkorn-Sandwich',[[30,45,28,.9,.7,.5,.5,.8]]]]);
V('pfannkuchen',[['blau','Pfannkuchen mit Blaubeeren',[rR(235,.6,.85)]],['schoko','Pfannkuchen mit Schokosoße',[[25,32,'#5a3520',1,1,.6,.3,.5]]]]);
V('spaghetti',[['pesto','Spaghetti mit Pesto',[[40,50,75,.7,.95,.5,.6,.9],rR(110,.6,.9),[20,28,'#4f8a5c',1,1,.3,.3,.5]]],['rosa','Rosa Zaubernudeln',[[40,50,340,.9,1.02,.5,.6,.9],rR(205),[20,28,'#f2d15c',1,1,.3,.3,.5]]]]);
V('burger',[['veggie','Veggie-Burger',[[15,22,100,.6,1.6,.4,.2,.35],[28,36,42,.8,1.12,.5,.5,.75]]],['schwarz','Burger mit schwarzem Brötchen',[[30,36,'k',1,1,.5,.5,.7]]]]);

/* ---------- Aufräumen: Kisten, Körbe und Sachen, die rumliegen ---------- */
CAT.a='Aufräumen';
{const sq=(s,k=.52)=>`<g transform="scale(1 ${k})">${s}</g>`;
/* Spielzeugkiste: oben schauen Spielsachen raus */
mk2('kiste','Spielzeugkiste','a',0,210,170,
 C(-50,-128,26,'#4fa3e0')+P('M-74 -136q24 10 48 -4','none',`style="fill:none;stroke:#fff;stroke-width:6"`)+
 C(6,-152,10,'#c68b59')+C(38,-152,10,'#c68b59')+C(22,-134,24,'#c68b59')+E(22,-126,10,7,'#f1d3b3')+C(15,-138,3,'#3b2622',N)+C(29,-138,3,'#3b2622',N)+
 R(56,-158,36,36,'#f2d15c',6)+CL('M66 -128l8 -22l8 22M69 -136h10','#e05a47',3)+
 R(-98,-120,196,120,'#e05a47',16)+R(-84,-100,168,84,'#ef7a66',12,N)+P(STAR(0,-58,28),'#f2d15c')+
 R(-104,-132,208,24,'#c0392b',12)+R(-90,-128,70,7,'#fff',3,HL)+R(-96,-82,10,30,'#a83226',5,N)+R(86,-82,10,30,'#a83226',5,N));
/* Wäschekorb aus Weide */
mk2('waeschekorb','Wäschekorb','a',0,170,182,
 P('M-60 -124q4 -46 44 -40l14 40Z','#4fa3e0')+R(-46,-160,16,26,'#3d8ad0',5,N)+P('M0 -126q0 -40 22 -46h18v30q0 16 -16 18Z','#ff8fa3')+R(2,-176,40,11,'#fff',4,N)+P('M30 -128l36 -30l14 28Z','#8cc96b')+
 P('M-74 -128L-62 0H62L74 -128Z','#e8c98f')+
 CL('M-71 -100H71M-68 -72H68M-65 -44H65M-63 -18H63','#c9a86a',3)+
 CL('M-48 -126L-42 -4M-24 -126L-21 -4M0 -126V-4M24 -126L21 -4M48 -126L42 -4','#d6b57a',2.5)+
 R(-80,-138,160,18,'#d9b47a',9)+R(-58,-118,26,9,'#7a5a3a',4,N)+R(32,-118,26,9,'#7a5a3a',4,N));
/* Papierkorb */
mk2('papierkorb','Papierkorb','a',0,110,158,
 P('M-30 -118l8 -34l26 4l4 30Z','#fff8ec')+CL('M-20 -136h18M-22 -128h20','#9aa3ad',2)+C(14,-128,20,'#fff')+CL('M2 -136l10 6l8 -10M8 -120l12 -2','#cfd6dd',2.5)+
 P('M-44 -114L-34 0H34L44 -114Z','#5e9a6a')+
 CL('M-26 -108L-21 -6M-9 -110L-7 -6M9 -110L7 -6M26 -108L21 -6','#4f8a5c',3)+
 R(-48,-122,96,14,'#4f8a5c',7)+R(-40,-119,30,5,'#fff',2,HL));
/* Socke, liegend (von oben gesehen, flach) */
const sock=(c,s)=>sq(P('M-24 -100H8V-56Q8 -44 18 -38L48 -24Q62 -16 56 -2Q50 8 34 4L-8 -8Q-24 -14 -24 -32Z',c)+
 R(-26,-106,36,18,s,6)+P('M30 -30Q56 -22 56 -6Q52 6 36 4L22 0Z',s,N)+P('M-24 -36Q-24 -14 -8 -8L4 -6Q-4 -24 -8 -44Z',s,N)+R(-24,-76,32,7,s,0,N)+R(-24,-62,32,7,s,0,N),.5);
mk2('socke','Socke','a',0,110,56,sock('#fff','#e05a47'));
/* T-Shirt, liegend */
mk2('shirt','T-Shirt','a',0,130,56,sq(P('M-26 -104Q0 -90 26 -104L60 -86L48 -58L34 -64V0H-34V-64L-48 -58L-60 -86Z','#4fa3e0')+P('M-14 -100Q0 -92 14 -100','none',`style="fill:none;stroke:#3b2622;stroke-width:4"`)+P(STAR(0,-46,16),'#f2d15c',N)+R(-34,-10,68,8,'#3d8ad0',0,N),.5));
/* Hose, liegend */
mk2('hose','Hose','a',0,120,62,sq(P('M-36 -116H36L44 0H8L0 -70L-8 0H-44Z','#3d6fb0')+R(-36,-116,72,14,'#2f5a94',3)+C(0,-109,3,'#f2d15c',N)+CL('M-30 -96q10 8 18 0M30 -96q-10 8 -18 0','#7fa6d8',2.5)+CL('M-40 -14H-10M10 -14H40','#7fa6d8',2.5),.52));
/* Papierknäuel */
mk2('papier','Papierknäuel','a',0,56,46,P('M-22 -6Q-28 -14 -25 -24L-20 -22L-19 -34Q-12 -42 -3 -42L-2 -37L8 -41Q19 -37 22 -28L17 -24L25 -17Q24 -6 15 -2L10 -6L4 0Q-8 2 -14 -3Z','#fff')+CL('M-14 -26l9 5l5 -11M3 -32l3 11l11 2M-11 -12l9 -4l5 6M8 -14l7 -6','#c5ccd3',2)+P('M-16 -34q6 -6 14 -6','none',`style="fill:none;stroke:#fff;stroke-width:3"`));
/* offenes Bilderbuch */
mk2('buch','Bilderbuch','a',0,124,52,P('M-58 -10L0 0L58 -10V-36L0 -26L-58 -36Z','#e05a47')+
 P('M-54 -14L0 -4V-32Q-24 -46 -54 -40Z','#fff')+P('M54 -14L0 -4V-32Q24 -46 54 -40Z','#fff')+
 CL('M-46 -32L-10 -27M-46 -25L-10 -20M-46 -18L-16 -14','#9aa3ad',2)+C(26,-26,9,'#f2d15c',N)+P('M12 -14l10 -10l8 6l12 -10l6 8V-12Z','#8cc96b',N));
/* Stifte: Buntstifte, Wachsmalstifte, Filzstifte */
const pen=(x,y,a,c)=>rot(a,x,y,R(x-42,y-6,66,12,c,2)+P(`M${x+24} ${y-6}L${x+42} ${y}L${x+24} ${y+6}Z`,'#f1d3b3')+P(`M${x+36} ${y-2}L${x+42} ${y}L${x+36} ${y+2}Z`,c,N)+R(x-46,y-6,8,12,'#ff8fa3',2));
mk2('stifte','Buntstifte','a',0,124,40,pen(-8,-10,-6,'#e05a47')+pen(6,-22,5,'#4fa3e0')+pen(-2,-30,-2,'#8cc96b'));
const cray=(x,y,a,c)=>rot(a,x,y,R(x-24,y-8,40,16,c,6)+P(`M${x+16} ${y-8}Q${x+30} ${y-6} ${x+30} ${y}Q${x+30} ${y+6} ${x+16} ${y+8}Z`,c)+R(x-14,y-8,22,16,'#fff',0,`${N} opacity=".55"`));
mk2('stifte_wachs','Wachsmalstifte','a',15,124,40,cray(-34,-10,-8,'#f2b33d')+cray(16,-12,10,'#9b7ad8')+cray(-6,-26,3,'#e05a47')+cray(36,-28,-12,'#4fa3e0'));
const felt=(x,y,a,c)=>rot(a,x,y,R(x-40,y-7,58,14,'#fff',5)+R(x+16,y-7,26,14,c,6)+R(x-44,y-5,8,10,c,3)+R(x-30,y-3,30,6,c,3,`${N} opacity=".35"`));
mk2('stifte_filz','Filzstifte','a',25,124,40,felt(-6,-10,4,'#e05a47')+felt(8,-24,-5,'#8cc96b')+felt(-4,-36,2,'#9b7ad8'));
}
V('kiste',[['holz','Holzkiste',[rR('#c99a6a',1,1)]],['blau','Blaue Kiste',[rR(212,.85,1)]],['rosa','Rosa Kiste',[rR(335,.95,1.15)]]]);
V('waeschekorb',[['weiss','Weißer Wäschekorb',[[30,45,'w',1,1,.3,.4,.85]]],['blau','Blauer Wäschekorb',[[30,45,205,1,1,.3,.4,.85]]]]);
V('papierkorb',[['rot','Roter Papierkorb',[rG(355,2.2,1.1)]],['gelb','Gelber Papierkorb',[rG(45,2.6,1.35)]]]);
V('socke',[['blau','Blaue Socke',[rWh('#4fa3e0'),rR('w')]],['gelb','Gelbe Socke',[rWh('#f2d15c'),rR(270,.7,1.05)]],['gruen','Grün gestreifte Socke',[rR(140,.6,.95)]]]);
V('shirt',[['rot','Rotes T-Shirt',[rB(355),[...sY,'w',1,1,.6]]],['gruen','Grünes T-Shirt',[rB(120,.6,.9)]]]);
V('hose',[['rot','Rote Hose',[rB(355,1,1)]],['gruen','Grüne Hose',[rB(120,.6,.9)]]]);
V('papier',[['blau','Blaues Papier',[rWh('#bfe3f0')]],['gelb','Gelber Zettel',[rWh('#fff3b0')]]]);
V('buch',[['blau','Blaues Bilderbuch',[rR(212)]],['gruen','Grünes Bilderbuch',[rR(130,.6,.9)]]]);

/* ---------- Familien: was man gegeneinander austauschen kann (immer dieselbe Sache) ---------- */
const FAM={},FAML=[];
function famDef(key,name,ids){ids=ids.filter(id=>ITEM[id]&&!ITEM[id].fam);if(!ids.length)return;const f={key,name,ids,cat:ITEM[ids[0]].cat};ids.forEach(id=>ITEM[id].fam=key);FAM[key]=f;FAML.push(f)}
{const M=b=>SRT.made[b]||[b];
[['sofa','Sofa',['sofa','sofa_samt','sofa_chester','sofa_kuschel','sofa_leder','sofa_retro','sofa_stern']],
 ['sessel','Sessel',['sessel','sessel_ohren','sessel_samt','sessel_leder','sessel_kuschel','sessel_korb','thron']],
 ['sitzsack','Sitzsack',['sitzsack','sitzsack_rot','sitzsack_gelb','sitzsack_herz','sitzsack_ball']],
 ['stuhl','Stuhl',['stuhl','stuhl_land','stuhl_bistro','stuhl_schale','stuhl_bunt','stuhl_samt','buerostuhl']],
 ['hocker','Hocker',['hocker','hocker_pilz','hocker_holz','hocker_bar']],
 ['tisch','Tisch',['tisch','tisch_weiss','tisch_decke','tisch_glas','tisch_bunt','tisch_dunkel']],
 ['couchtisch','Couchtisch',['couchtisch','couchtisch_weiss','couchtisch_glas','couchtisch_mint']],
 ['schreibtisch','Schreibtisch',['schreibtisch','schreibtisch_weiss','schreibtisch_rosa']],
 ['bett','Bett',['bett','bett_prinzessin','bett_weiss','bett_karo','bett_stern','bett_blumen']],
 ['hochbett','Etagenbett',['hochbett','hochbett_weiss','hochbett_bunt']],
 ['nachttisch','Nachttisch',['nachttisch','nachttisch_weiss','nachttisch_mint']],
 ['kommode','Kommode',['kommode','kommode_weiss','kommode_mint','kommode_gelb']],
 ['schrank','Kleiderschrank',['schrank','schrank_weiss','schrank_rosa','schrank_blau']],
 ['regal','Regal',['regal','regal_weiss','regal_bunt']],
 ['lampe','Stehlampe',['lampe','lampe_bogen','lampe_pilz','lampe_weiss','lampe_lava']],
 ['haengelampe','Hängelampe',['haengelampe','haenge_kugel','haenge_korb','haenge_papier','kronleuchter']],
 ['teppich','Teppich',['teppich','teppich2','teppich_blumen','teppich_stern','teppich_herz','teppich_regen','teppich_wellen']],
 ['bild','Bild',['bild','bild_katze','bild_berge','bild_meer','bild_blume','bild_bunt','bild_herz']],
 ['spiegel','Spiegel',['spiegel','spiegel_rund','spiegel_sonne','spiegel_eckig']],
 ['uhr','Wanduhr',['uhr','uhr_kuckuck','uhr_katze']],
 ['wandregal','Wandbrett',['wandregal','wandregal_weiss','wandregal_spiel']],
 ['kuehlschrank','Kühlschrank',['kuehlschrank','kuehl_retro','kuehl_silber','kuehl_gelb','kuehl_blau']],
 ['herd','Herd',['herd','herd_retro','herd_schwarz','herd_mint']],
 ['spuele','Spüle',['spuele','spuele_weiss','spuele_blau']],
 'kaffeemaschine','toaster','mikrowelle','wasserkocher','mixer',
 ['badewanne','Badewanne',['badewanne','wanne_rosa','wanne_fuss','wanne_blau']],
 ['toilette','Toilette',['toilette','klo_rosa','klo_holz']],
 ['waschbecken','Waschbecken',['waschbecken','becken_rosa','becken_schrank']],
 ['waschmaschine','Waschmaschine',['waschmaschine','waschmaschine_bunt','trockner']],
 'apfel','banane','birne','erdbeeren','trauben','melone','karotte',
 'brot','croissant','brezel','muffin','donut','zimtschnecke','kekse',
 ['torte','Torte',[...M('torte'),'tortenstaender']],'eis','eisbecher','lolli',
 'kakao','cappuccino','milch','saft','limo',
 'pizza','sandwich','pfannkuchen','spaghetti','burger',
 ['blumen','Blumen',['blume','tulpen','rosen','sonnenblume']],
 ['topfpflanze','Topfpflanze',['topfpflanze','monstera','kaktus','bonsai','palme']],
 ['baum','Baum',['baum','kirschbaum','tanne']],
 ['pilz','Pilz',[...M('pilz'),'pilzgruppe']],
 'teddy','ball','kloetze','puppe','spielauto','kreisel','einhorn','truhe',
 'ballon','geschenk','kuerbis','osterkorb','schneemann',
 'gitarre','trommel','xylophon','mikrofon','klavier',
 'radio','tv','laptop','konsole','plattenspieler',
 'globus','staffelei','mikroskop','teleskop',
 'disco','lichterkette','wimpel',
 'obstkiste','einkaufskorb','wagen','kasse',
 'kleiderstaender','schaufensterpuppe','schuhregal',
 'arztkoffer','infusion','rollstuhl','krankenbett',
 'schulbank','buecher','schulranzen','tafel',
 'werkbank','werkzeugkiste','leiter',
 'katze',['hund','Hund',[...M('hund'),...M('welpe')]],'hase','hamster','igel','schildkroete','pony',
 'vogel','papagei','eule',
 'hundekorb','napf','katzenbaum','vogelkaefig','hamsterkaefig',
 ['aquarium','Aquarium',[...M('fischglas'),...M('aquarium')]],
 'zelt','lagerfeuer','grill','kuehlbox','laterne',
 'campingstuhl','liegestuhl','parkbank','sonnenschirm','schaukel',
 'gartenzwerg','giesskanne','vogelhaus','pylone','muelleimer',
 'kiste','waeschekorb','papierkorb','socke','shirt','hose','papier','buch',['stifte','Stifte',['stifte','stifte_wachs','stifte_filz']]
].forEach(e=>typeof e==='string'?famDef(e,ITEM[e]?ITEM[e].name:e,M(e)):famDef(...e));
IT.forEach(a=>{if(!ITEM[a[0]].fam)famDef(a[0],ITEM[a[0]].name,[a[0]])});}

/* ---------- Was wohin gehört: Spielsachen in die Kiste, Wäsche in den Korb, Papier in den Papierkorb ---------- */
{const setK=(fams,key,val)=>fams.forEach(f=>FAM[f]&&FAM[f].ids.forEach(id=>ITEM[id][key]=val));
setK(['kiste'],'box','s');setK(['waeschekorb'],'box','w');setK(['papierkorb','muelleimer'],'box','m');
setK(['teddy','ball','kloetze','puppe','spielauto','kreisel','einhorn','buch','stifte'],'tidy','s');
setK(['socke','shirt','hose'],'tidy','w');setK(['papier'],'tidy','m');}
/* kleine Sachen lassen sich leichter antippen: unsichtbare Tippfläche */
IT.forEach(a=>{const it=ITEM[a[0]];if(!it.tidy||it.w*it.h>26000)return;const pw=it.w+16,ph=it.h+14,r=`<rect class="n hit" x="${-pw/2}" y="${-ph+4}" width="${pw}" height="${ph}" fill="transparent"/>`;
 ['svg','svgL'].forEach(k=>{if(it[k])it[k]=r+it[k]});a[6]=it.svg});
const BOXN={s:'die Spielzeugkiste',w:'den Wäschekorb',m:'den Papierkorb'};
/* Unordnung pro Etage: [Art, Name, x, y, Spiegeln, Größe, 1 = muss aufgeräumt werden] */
const MESS={
 'haus:eg':[['i','kiste',1720,790],['i','waeschekorb',1420,800,1,.9],['i','papierkorb',3080,770,1,.9],
  ['i','socke',1930,935,1,1,1],['i','shirt_rot',2520,955,-1,1,1],['i','papier',2760,905,1,1,1],['i','spielauto',2420,968,-1,1,1],
  ['i','ball_gelb',3010,950,1,.8,1],['i','buch',1800,900,1,1,1],['i','kloetze_pastell',2160,958,1,.8,1]],
 'haus:og1':[['i','kiste',130,800],['i','waeschekorb',1480,810,1,.9],['i','papierkorb',1090,770,1,.85],
  ['i','socke',520,935,1,1,1],['i','socke_blau',1050,952,-1,1,1],['i','shirt',660,885,1,1,1],['i','hose',1170,905,-1,1,1],
  ['i','papier',960,880,1,1,1],['i','papier_gelb',330,968,1,1,1],['i','buch_blau',420,905,1,1,1],['i','stifte',880,962,1,1,1],
  ['i','ball',1330,940,1,.8,1],['i','spielauto_polizei',690,965,-1,.9,1],['i','kreisel',300,900,1,.8,1]],
 'haus:og2':[['i','kiste_holz',1830,800],
  ['i','teddy_rosa',1760,935,1,.7,1],['i','puppe_blau',2150,955,-1,.8,1],['i','spielauto_taxi',2620,935,1,.9,1],['i','kreisel_gruen',2290,968,1,.8,1],
  ['i','einhorn',2980,955,-1,.7,1],['i','buch_gruen',2480,885,1,1,1],['i','stifte_wachs',1900,885,1,1,1]],
 'haus:keller':[['i','waeschekorb_blau',1080,800],
  ['i','socke',300,930,1,1,1],['i','socke_gelb',880,955,-1,1,1],['i','socke_gruen',1320,915,1,1,1],
  ['i','shirt_gruen',520,890,1,1,1],['i','shirt_rot',1150,945,-1,1,1],['i','hose',430,948,1,1,1]],
 'schule:eg':[['i','papierkorb_rot',1740,790],['i','kiste_blau',3110,800,1,.9],
  ['i','papier',2160,905,1,1,1],['i','papier_blau',2610,880,1,1,1],['i','papier',3040,952,-1,1,1],
  ['i','stifte_filz',2600,966,1,1,1],['i','buch',2240,962,-1,1,1],['i','stifte',1880,885,1,1,1]]
};
const messN=k=>(MESS[k]||[]).filter(r=>r[6]).length;
