/* Haus der Woche ab Montag, 04.01.2027: Strandvilla mit drei Stockwerken, heller Putz, Sandstein, Holz und Glas. */
{const{fn,V,Z,K,F,G,schein}=ML,{haus,fenster,licht,D_}=Frisch;
const WE='#fbf8f1',SA='#e6d3b1',HO='#c99a66',HT='#a87646',BL='#2f5d7c',ME='#7fb5b5',LE='#efe6d6',GO='#d8ad55';
/* Naturstein: Reihen aus verschieden breiten Steinen */
const stein=(x,y,w,h,s,col=['#dcc6a0','#cfb58c','#e6d4b3','#c4a880','#d8c3a4'],rh=34,fuge='#a98f6b')=>{const q=ML.rnd(s);let r=R(x,y,w,h,fuge,3);for(let b=y+2;b<y+h-6;b+=rh){const hh=Math.min(rh-3,y+h-2-b);for(let a=x+2;a<x+w-3;){let l=rh*(1.1+q()*1.7);if(x+w-3-a-l<rh*.8)l=x+w-3-a;r+=R(f1(a),f1(b),f1(l),f1(hh),col[Math.floor(q()*col.length)],5,N)+R(f1(a+5),f1(b+3),f1(l-14),2.500,'#fff',1,`${N} opacity=".35"`)+R(f1(a+3),f1(b+hh-4),f1(l-6),3,'#5f4a30',1,`${N} opacity=".13"`);a+=l+3}}return r};
/* Rattan-Geflecht in einer Fläche */
const flecht=(x1,x2,y1,y2,n,c,b=2)=>CL(Array.from({length:n},(_,k)=>{const a=x1+(x2-x1)*k/(n-1);return`M${f1(a)} ${y1}L${f1(x1+x2-a)} ${y2}`}).join(''),c,b);
const falten=(x,y,w,h,n,c)=>CL(Array.from({length:n},(_,k)=>`M${f1(x+w*(k+.5)/n)} ${y}q${k%2?4:-4} ${f1(h/2)} 0 ${h}`).join(''),c,2.200);
/* Palmwedel und Dünengras */
const wedel=(x,y,z,r,c,d=c)=>G(x,y,CL('M0 0Q-6 -70 14 -140',d,4)+[0,1,2,3,4,5,6,7].map(k=>[-1,1].map(s=>P(`M${f1(-3+k*k*.3)} ${-16-k*16}q${s*(20-k)} ${-20} ${s*(56-k*5)} ${-14-k*2}q${s*-22} ${20} ${s*-(56-k*5)} ${14+k*2}Z`,c,N)).join('')).join(''),z,r);
const gras=(x,y,z,s=1)=>CL(Array.from({length:9},(_,k)=>`M${f1(x+(k-4)*4*z)} ${y}q${f1((k-4)*3*z)} ${f1(-26*z)} ${f1((k-4+s)*9*z)} ${f1(-(44+(k*13)%22)*z)}`).join(''),'#7f9a5a',3.500)+CL(Array.from({length:5},(_,k)=>`M${f1(x+(k-2)*6*z)} ${y}q${f1((k-2)*4*z)} ${f1(-22*z)} ${f1((k-2-s)*9*z)} ${f1(-(36+(k*17)%18)*z)}`).join(''),'#a9bd77',3);
const kissen=(x,y,c,r=0,m='')=>G(x,y,F('M-31 -34Q0 -28 31 -34Q26 0 32 28Q0 22 -32 28Q-26 0 -31 -34Z',c)+m,1,r);
/* weiße Balkendecke und Leisten */
const decke=(c,xs=[260,530,800,1070,1340])=>V(-4,0,1608,30,c,0)+xs.map(x=>V(x-20,0,40,46,lt(c,.1),3)).join('')+R(-4,30,1608,9,'#1d1020',0,`${N} opacity=".07"`);
const leiste=(y,c,h=14)=>V(-4,y,1608,h,c,2)+R(-4,y+h,1608,7,'#1d1020',0,`${N} opacity=".07"`);
/* Wandleuchte, fest an der Wand */
const wleuchte=(x,y,c=GO)=>schein(x,y,84,130)+fn(V(x-5,y-10,10,20,c,3)+V(x-15,y-34,30,24,'#fff5d6',5)+V(x-15,y+10,30,24,'#fff5d6',5));

haus('2027-01-04',{name:'Strandvilla',breite:890,tuer:62,wand:WE,dach:HO,
 /* ---------- Vorderseite: drei versetzte Ebenen mit Glasbalkonen und Dachterrasse ---------- */
 fassade:(l,on)=>{const x=l.cx,gl=on?'#ffe7a8':'#8fb3c4',gd=on?'#f7cf83':'#7398ac';
  /* große Scheibe: n Flügel */
  const f=(a,b,w,h,n,in_='')=>(on?`<g class="wf" data-w="${a},${b},${w},${h}"></g>`:'')+R(a-7,b-7,w+14,h+14,'#4a4540',4)+R(a,b,w,h,gl,1)+R(a,b+h*.62,w,h*.38,gd,0,`${N} opacity=".5"`)+in_+P(`M${a+w*.08} ${b+h}L${a+w*.3} ${b}H${a+w*.4}L${a+w*.18} ${b+h}ZM${a+w*.62} ${b+h}L${a+w*.84} ${b}H${a+w*.88}L${a+w*.66} ${b+h}Z`,'#fff',`${N} opacity=".33"`)+Array.from({length:n-1},(_,k)=>R(f1(a+w*(k+1)/n-3),b,6,h,'#4a4540',0)).join('');
  const vor=(a,b,h,s=1)=>P(`M${a} ${b}h${26*s}q${-4*s} ${h/2} ${-6*s} ${h}h${-20*s}Z`,'#fffdf7')+CL(`M${a+9*s} ${b+3}v${h-6}M${a+17*s} ${b+3}q${-2*s} ${h/2} ${-3*s} ${h-6}`,'#ddd2bd',1.600);
  /* Glasgeländer */
  const gel=(a,w,y,h=46)=>{const n=Math.round(w/70);return R(a,y,w,h,'#d8eef3',1,'opacity=".5"')+P(`M${a+12} ${y+h}l22 ${-h}h16l-22 ${h}ZM${a+w*.55} ${y+h}l22 ${-h}h10l-22 ${h}Z`,'#fff',`${N} opacity=".55"`)+Array.from({length:n+1},(_,k)=>Z(f1(a+k*(w-6)/n),y-4,6,h+4,'#a9b2b5',1)).join('')+Z(a-5,y-10,w+10,9,HO,4)};
  const holz=(a,b,w,h)=>V(a,b,w,h,HO,1)+CL(Array.from({length:Math.floor(w/13)},(_,k)=>`M${a+13*(k+1)-3} ${b+2}V${b+h-2}`).join(''),HT,2.200);
  const platte=(a,b,w,h=20)=>V(a,b,w,h,'#fffdf8',2);
  const lampe=(a,b)=>(on?schein(a,b,40,52):'')+fn(V(a-6,b-15,12,30,on?'#fff1bd':'#e8e3d6',3)+V(a-8,b-19,16,6,'#4a4540',1)+V(a-8,b+13,16,6,'#4a4540',1));
  const topf=(a,b,z=1)=>G(a,b,[-46,-24,0,24,46].map((r,i)=>`<g transform="rotate(${r} 0 -26)">${P('M0 -24Q-12 -50 0 -78Q12 -50 0 -24Z',i%2?'#6f9f62':'#86b374')}</g>`).join('')+F('M-20 -30H20L15 0H-15Z','#e9e2d3','mlZ'),z);
  return E(x,GY+7,450,17,'#000',SH)
   /* Dachgeschoss */
   +fn(V(x-168,214,424,166,WE,1)+holz(x+72,216,58,164)+f(x-146,240,196,134,3,vor(x-146,240,134)+vor(x+50,240,134,-1))+f(x+152,250,82,82,1,topf(x+190,331,.5))
    +V(x+176,150,44,52,WE,2)+V(x+170,144,56,11,'#cfc6b4',2)
    +V(x-226,190,520,25,'#fffdf8',3)+R(x-220,214,508,9,HO,1)+R(x-168,223,424,8,'#1d1020',0,`${N} opacity=".13"`))
   /* Dachterrasse links: Schirm, Liege, Geländer */
   +fn(Z(x-262,250,6,124,HT,2)+F(`M${x-330} 262Q${x-318} 222 ${x-259} 214Q${x-200} 222 ${x-188} 262Q${x-206} 254 ${x-223} 262Q${x-241} 254 ${x-259} 262Q${x-277} 254 ${x-295} 262Q${x-312} 254 ${x-330} 262Z`,'#fffaf0')+P(`M${x-295} 262Q${x-288} 228 ${x-259} 214Q${x-277} 232 ${x-277} 257ZM${x-223} 262Q${x-230} 228 ${x-259} 214Q${x-241} 232 ${x-241} 257Z`,BL)+K(x-259,212,5,GO))
   +topf(x-196,376,.8)+fn(gel(x-338,166,334,42))+topf(x+286,376,.9)+fn(gel(x+262,128,334,42))
   /* erster Stock */
   +fn(platte(x-352,376,756,22)+V(x-300,398,680,166,WE,1)+R(x-300,398,680,10,'#1d1020',0,`${N} opacity=".12"`)+holz(x+12,400,96,164)
    +f(x-276,420,262,144,4,vor(x-276,420,144)+vor(x-14,420,144,-1)+(on?CL(`M${x-178} 420v26`,D_,2)+P(`M${x-199} 462q4 -16 21 -16t21 16Z`,'#c98f4e'):''))
    +f(x+30,424,60,88,1)+f(x+134,420,220,144,3,vor(x+354,420,144,-1)+vor(x+134,420,144)))
   +lampe(x+1,452)+lampe(x+121,452)
   +fn(gel(x-392,392,514,48)+gel(x+112,296,514,48))
   /* Erdgeschoss */
   +fn(platte(x-408,560,824,24)+V(x-372,584,752,GY-584,WE,1)+R(x-372,584,752,11,'#1d1020',0,`${N} opacity=".13"`)+stein(x+148,586,232,GY-586,71,undefined,24)
    +f(x-346,606,312,GY-606-16,4,vor(x-346,606,GY-622)+vor(x-34,606,GY-622,-1)+(on?P(`M${x-262} ${GY-16}v-34q0 -8 8 -8h112q8 0 8 8v34Z`,'#a9835a',`${N} opacity=".55"`)+CL(`M${x-112} ${GY-16}v-78`,'#8a6a48',3)+P(`M${x-130} ${GY-90}l8 -24h20l8 24Z`,'#fff6d2'):''))
    +f(x+214,618,132,72,2)+V(x+206,696,148,12,'#fffdf8',2)
    +gras(x+232,697,.42)+gras(x+262,697,.5,-1)+gras(x+296,697,.42)+gras(x+328,697,.5,-1))
   /* Haustür mit Vordach */
   +fn(R(x-2,602,128,GY-602,'#4a4540',3)+V(x+8,612,80,GY-612,BL,2)+R(x+20,626,56,34,lt(BL,.12),3)+R(x+20,670,56,58,lt(BL,.12),3)+R(x+94,612,24,GY-626,gl,1)+Z(x+76,664,6,40,'url(#mlGold)',3)+V(x-20,584,164,14,HO,2)+V(x-16,GY-14,156,16,'#d9cbb0',3))
   +lampe(x-14,650)+lampe(x+136,650)
   /* Holzdeck, Liege, Surfbretter, Palmen und Dünengras */
   +fn(V(x-430,GY-16,402,18,HO,2)+CL(Array.from({length:12},(_,k)=>`M${x-398+k*32} ${GY-14}v13`).join(''),HT,2.200)
    +G(x-206,GY-16,CL('M-58 0L-50 -20M36 0L32 -20',HT,6)+F('M-62 -28H44V-18H-62Z',HO)+F('M-60 -42H30Q42 -42 42 -28H-60Z','#fffaf0')+F('M-60 -30L-98 -66L-88 -76L-46 -42Z','#fffaf0')+CL('M-30 -41v12M-10 -41v12M10 -41v12',BL,4))
    +G(x+412,GY,F('M0 0Q-22 -70 0 -166Q22 -70 0 0Z','#fffaf0')+CL('M0 -6V-158',BL,3)+P('M-11 -96Q0 -90 11 -96L12 -74Q0 -68 -12 -74Z',ME),1,7)+G(x+386,GY,F('M0 0Q-20 -64 0 -150Q20 -64 0 0Z',ME)+CL('M0 -6V-142','#fffaf0',3),1,3))
   +ML.palme(x-376,GY-14,.74,'#efe7d6')+gras(x+178,GY,.75)+gras(x+352,GY,.9,-1)+gras(x+438,GY,.7)+gras(x-436,GY,.8,-1)
   +(on?schein(x-190,640,150,70):'')},

 /* ---------- Möbel, die es nur mit diesem Haus gibt ---------- */
 moebel:{
  sofa:{name:'Leinensofa Dünenblick',fam:'sofa',w:400,h:206,sf:[-120,120,-102,30],seat:[[-86,-98],[0,-98],[86,-98]],
   bild:()=>fn(E(0,-3,192,11,'#1d1020',`${N} opacity=".16"`)+[-168,-56,56,168].map(x=>F(`M${x-8} -26H${x+8}L${x+5} 0H${x-5}Z`,HT,'mlZ')).join('')+V(-186,-38,372,15,HO,5)+CL('M-160 -31h70M-40 -30h96M96 -31h60',HT,1.800)
    +F('M-172 -40V-168Q-172 -190 -150 -190H150Q172 -190 172 -168V-40Z','#e9dfcd')+[-111,0,111].map(x=>F(`M${x-54} -92V-178Q${x-54} -198 ${x-34} -199Q${x} -203 ${x+34} -199Q${x+54} -198 ${x+54} -178V-92Z`,LE)+CL(`M${x-46} -174Q${x-44} -190 ${x-30} -191H${x+30}Q${x+44} -190 ${x+46} -174`,'#fffaf0',2.500)+CL(`M${x-20} -112q6 -14 2 -26M${x+26} -110q-4 -10 0 -20`,'#d6c8af',2)).join('')
    +[-111,0,111].map(x=>V(x-55,-104,110,40,'#f6efe1',13)+CL(`M${x-46} -74H${x+46}`,'#d6c8af',2)).join('')+V(-168,-66,336,30,LE,8)+CL('M-160 -44H160','#d3c4a9',2)
    +[-1,1].map(s=>F(`M${s*196} -34V-122Q${s*196} -144 ${s*176} -144Q${s*156} -144 ${s*156} -122V-34Z`,LE)+CL(`M${s*188} -44V-120Q${s*187} -134 ${s*176} -135`,'#fffaf0',2.500)).join('')
    +kissen(-128,-122,BL,-9,CL('M-26 -14Q0 -8 26 -14M-26 2Q0 8 26 2','#fffaf0',4))+kissen(-84,-114,SA,8,CL('M-20 -18L20 16M20 -18L-20 16','#c7a877',2.500))+kissen(122,-120,ME,8,[-14,0,14].map(y=>CL(`M-22 ${y-2}q6 -7 11 0t11 0t11 0t11 0`,'#fffaf0',3)).join(''))
    +F('M154 -146Q176 -152 198 -146L200 -72Q178 -64 156 -72Z','#cfe0e4')+CL('M157 -128Q178 -122 199 -128M156 -112Q178 -106 199 -112M157 -90Q178 -84 200 -90',BL,3)+CL([160,169,178,187,196].map(x=>`M${x} -70v11`).join(''),'#cfe0e4',4))},
  kamin:{name:'Kamin aus Sandstein',fam:'laterne',w:320,h:420,sf:[-134,134,-262,90],noSh:true,
   fx:{k:'tog',def:true,snd:'on',back:(o,on)=>on?FX.T.glow(-36,-120,190):'',front:(o,on)=>on?FX.T.flame(-36,-62,.95):''},
   bild:()=>fn(E(0,-3,158,11,'#1d1020',`${N} opacity=".16"`)+stein(-122,-412,244,158,17)+R(-122,-412,244,158,'url(#mlZ)',3,N)+V(-134,-420,268,16,'#cbb48f',4)+stein(-146,-246,292,234,29)+R(-146,-246,292,234,'none',3)+R(-146,-242,292,14,'#1d1020',0,`${N} opacity=".16"`)
    +V(-160,-266,320,26,HT,5)+CL('M-140 -256h84M-34 -251h110M96 -257h44M-120 -248h50','#7f5630',2)+V(-160,-22,320,22,'#cbb48f',4)
    /* Feuerraum */
    +V(-112,-200,152,166,'#5c5148',4)+R(-102,-190,132,156,'#2f2422',2)+P('M-102 -34V-62Q-70 -84 -40 -70Q-8 -90 30 -62V-34Z','#7a3320',N)+[[-58,-44,-7],[-14,-43,8],[-38,-58,-2]].map(([x,y,r])=>G(x,y,Z(-34,-8,68,16,'#8a5432',7)+C(34,0,7.500,'#e0b27c')+C(34,0,3.500,'#c08c56',N),1,r)).join('')+CL('M-90 -34V-46H18V-34M-66 -46v-9M-36 -46v-9M-6 -46v-9','#6b5f57',4)+P('M-94 -60L-60 -188H-40L-76 -60Z','#fff',`${N} opacity=".12"`)
    /* Holzfach */
    +V(58,-200,72,166,'#5c5148',4)+R(66,-192,56,150,'#3a2c26',2)+[[80,-54],[107,-54],[80,-81],[107,-81],[93,-105],[80,-129],[107,-129]].map(([x,y],i)=>C(x,y,13,['#d9a86c','#e4bd88','#cf9a5c'][i%3])+C(x,y,8,'none',`style="fill:none;stroke:#a5703f;stroke-width:1.800"`)+C(x,y,3,'#a5703f',N)+CL(`M${x-11} ${y+7}q-4 -7 0 -14`,'#7a4a2c',3)).join('')
    /* Steuerrad an der Esse */
    +G(0,-338,[0,45,90,135].map(r=>`<g transform="rotate(${r})">${Z(-4,-56,8,112,HT,4)}</g>`).join('')+`<circle r="36" style="fill:none;stroke:${D_};stroke-width:15"/><circle r="36" style="fill:none;stroke:${HO};stroke-width:10"/>`+K(0,0,11,GO)))},
  insel:{name:'Kochinsel mit Marmor',fam:'tisch',w:400,h:196,sf:[-150,60,-172,36],
   bild:()=>fn(E(0,-3,190,11,'#1d1020',`${N} opacity=".16"`)+V(-168,-150,336,138,BL,3)+V(-160,-16,320,16,'#26394a',2)+[-108,0,108].map(x=>V(x-48,-138,96,112,lt(BL,.08),4)+R(x-36,-126,72,88,'none',3,`style="fill:none;stroke:${dk(BL,.3)};stroke-width:3"`)+R(x-33,-123,66,82,'none',2,`style="fill:none;stroke:${lt(BL,.35)};stroke-width:1.500"`)+Z(x-14,-119,28,7,'url(#mlGold)',3)).join('')
    +V(-190,-172,380,26,'#fbfaf6',4)+V(-190,-150,24,150,'#f3f1ea',2)+V(166,-150,24,150,'#f3f1ea',2)+CL('M-176 -160q40 -10 76 0t70 -4M20 -154q36 -12 70 -4t60 -8M-184 -120q12 20 6 44t6 40M172 -128q14 24 4 52t8 46','#c3c5c6',2)
    /* Brett mit Brot und Schale mit Zitronen */
    +G(116,-172,E(0,-3,38,7,'#1d1020',`${N} opacity=".12"`)+[[-16,-27],[2,-31],[18,-27]].map(([x,y])=>E(x,y,13,10,'#f4cf45')+E(x-4,y-4,4,2.500,'#fff',HL)).join('')+P('M4 -40q10 -10 20 -4q-8 10 -20 4Z','#6f9f62')+F('M-38 -26H38Q34 0 12 0H-12Q-34 0 -38 -26Z','#e8f0ee')+CL('M-32 -17Q0 -9 32 -17',BL,3)))},
  lampe:{name:'Rattanlampe',fam:'haengelampe',w:190,h:270,fx:licht(0,-30,150),
   bild:()=>fn(R(-2.500,-270,5,130,'#6b4c33',1)+V(-13,-150,26,16,HT,5)+E(0,-24,82,13,'#8a5f38')+E(0,-26,70,9,'#fff0b8',N)+K(0,-34,14,'#fff6d2')+F('M-20 -138H20Q74 -108 86 -28Q0 -8 -86 -28Q-74 -108 -20 -138Z','#d9ab6c','mlZ')
    +CL([-.8,-.55,-.3,0,.3,.55,.8].map(k=>`M${f1(k*20)} -137Q${f1(k*76)} -104 ${f1(k*88)} ${f1(-19-Math.abs(k)*7)}`).join(''),'#a87640',2.200)+CL('M-46 -120Q0 -108 46 -120M-64 -96Q0 -80 64 -96M-77 -68Q0 -50 77 -68M-83 -46Q0 -27 83 -46','#a87640',2.200)+CL('M-86 -29Q0 -9 86 -29','#8a5f38',6)+CL('M-34 -122Q-58 -96 -66 -56','#f6dcae',4))},
  bett:{name:'Himmelbett Meeresbrise',fam:'bett',w:370,h:372,sf:[-108,120,-124,70],seat:[[-76,-150,{l:'bett',dx:16,k:.78,a:-90,b:[-32,122,-208,-62]}]],
   bild:()=>{const vh=(x,s)=>F(`M${x} -346H${x+s*62}Q${x+s*58} -250 ${x+s*22} -196Q${x+s*34} -120 ${x+s*40} -22H${x-s*6}Z`,'#fffdf8')+CL(`M${x+s*14} -340Q${x+s*16} -240 ${x+s*6} -200M${x+s*30} -340Q${x+s*30} -250 ${x+s*13} -202M${x+s*46} -340Q${x+s*44} -250 ${x+s*18} -200M${x+s*8} -186Q${x+s*14} -110 ${x+s*12} -28M${x+s*16} -186Q${x+s*26} -110 ${x+s*27} -28`,'#ddd3c0',2)+V(x+(s<0?-24:-4),-204,28,12,BL,5);
    return fn(E(0,-3,190,12,'#1d1020',`${N} opacity=".16"`)+P('M-160 -346H160V-90H-160Z','#fffdf8',`${N} opacity=".55"`)+falten(-150,-340,300,240,13,'#e6ddcb')
     +V(-166,-232,70,140,HO,10)+R(-156,-222,50,120,'#ecd6ae',6)+flecht(-154,-108,-220,-104,7,'#c79b60')+[-162,162].map(x=>Z(x-8,-356,16,356,HO,4)+K(x,-362,10,HO)).join('')+V(-174,-356,348,15,HO,5)
     +V(-160,-82,320,56,HO,8)+CL('M-130 -62h90M0 -50h110M-110 -42h60M60 -66h70',HT,2)
     +V(-150,-126,300,50,'#fffdf8',16)+V(-140,-186,90,54,'#fff',21)+V(-134,-176,76,40,'#dbe8ea',16)+CL('M-122 -166q26 8 50 0',ME,3)
     +F('M-46 -142Q-52 -160 -30 -160H132Q152 -158 148 -126V-66Q142 -54 126 -56H-34Q-50 -58 -46 -84Z','#86aebf')+CL('M-20 -134H146M-18 -112H147M-18 -90H147M-16 -70H146','#e9f3f5',3.500)
     +F('M-48 -140Q-52 -160 -30 -160H-10Q-20 -110 -12 -56H-34Q-50 -58 -46 -84Z','#fffdf8')+CL('M-32 -150Q-36 -110 -30 -66','#d9cfbb',2.500)
     +F('M66 -161H120Q114 -110 120 -48Q92 -42 66 -48Q60 -110 66 -161Z',SA)+CL('M72 -146H114M70 -128H113M69 -110H113M69 -92H114M70 -74H116','#c5a873',2.500)+CL([72,82,92,102,112].map(x=>`M${x} -46v10`).join(''),SA,4)
     +vh(-166,1)+vh(166,-1))}},
  wanne:{name:'Frei stehende Badewanne',fam:'badewanne',w:350,h:246,inR:[-120,120,-190,-50],seat:[[56,-196,{l:'wanne',k:.68,a:14}]],
   ...(()=>{const b=fn(E(0,-3,150,11,'#1d1020',`${N} opacity=".16"`)+CL('M-150 -4V-214Q-150 -238 -128 -238Q-106 -238 -106 -214V-196',D_,13)+CL('M-150 -4V-214Q-150 -238 -128 -238Q-106 -238 -106 -214V-196',GO,8)+CL('M-153 -10V-212','#fff0c0',2)+V(-162,-10,24,10,GO,3)+K(-150,-168,8,GO)+E(4,-140,154,23,'#fffefb')+E(4,-138,138,16,'#a9dbe4')),
     f=fn(F('M-150 -142Q-150 -124 4 -120Q158 -124 158 -142Q160 -70 112 -26Q104 -16 88 -16H-80Q-96 -16 -104 -26Q-152 -70 -150 -142Z','#fdfcf8')+CL('M-146 -136Q-130 -114 4 -112Q138 -114 154 -136','#d9d4c8',2.500)+P('M-134 -112Q-126 -60 -92 -34Q-108 -70 -112 -110Z','#fff',N)+P('M150 -122Q148 -70 108 -28Q100 -20 88 -20H40Q118 -40 126 -114Z','#1d1020',`${N} opacity=".07"`)+V(-86,-20,180,20,HO,5)
      +[[-104,-138,17],[-78,-146,21],[-48,-140,18],[-22,-146,20],[104,-144,19],[128,-138,14]].map(([x,y,r])=>C(x,y,r,'#fff')+C(x-r*.3,y-r*.3,r*.3,'#d8f0f5',N)).join('')
      +F('M-44 -158H26L34 -118H-52Z',HO)+CL('M-22 -156L-28 -120M4 -156L8 -120',HT,2)+G(-26,-140,Z(-8,-22,16,22,'#fff6e0',2)+P('M0 -40q6 8 0 13q-6 -5 0 -13Z','#ffb347'))+G(8,-134,P('M-16 -4Q-8 -12 0 -4Q8 -12 16 -4V2Q8 -5 0 2Q-8 -5 -16 2Z','#fff')+CL('M0 -4V2',D_,2)));
    return{svgB:b,svgF:f,bild:()=>b+f}})()},
  waschtisch:{name:'Waschtisch aus Treibholz',fam:'waschbecken',w:280,h:206,noSh:true,
   bild:()=>fn(E(0,-3,130,10,'#1d1020',`${N} opacity=".16"`)+[-112,112].map(x=>F(`M${x-11} -112H${x+11}L${x+8} 0H${x-8}Z`,HT,'mlZ')).join('')+V(-122,-42,244,14,HO,4)
    +F('M-136 -124Q-90 -132 -30 -127Q40 -134 136 -125L132 -102Q60 -108 0 -101Q-70 -107 -134 -100Z',HO)+CL('M-120 -116q50 -6 90 0M-10 -112q50 -8 120 -2M-60 -107q14 -4 30 0',HT,2)+K(64,-113,3,HT)
    +[[-86,'#fffaf0'],[-60,ME],[-34,'#fffaf0']].map(([x,c])=>C(x,-55,13,c)+CL(`M${x+6} -55a6 6 0 1 1 -6 -6`,dk(c,.25),2)).join('')+C(-73,-77,13,BL)+CL('M-67 -77a6 6 0 1 1 -6 -6','#fffaf0',2)
    +F('M26 -84H98L90 -42H34Z','#d9ab6c')+CL('M30 -72H94M31 -60H92M36 -84l4 42M50 -84l2 42M64 -84v42M78 -84l-3 42M90 -84l-4 42','#a87640',2)+CL('M44 -84Q62 -104 80 -84','#a87640',4)
    +E(-20,-162,58,10,'#e9e6de')+E(-20,-161,48,6,'#bfe3ea',N)+F('M-78 -162Q-20 -146 38 -162Q34 -128 4 -127H-44Q-74 -128 -78 -162Z','#fffefa')+CL('M-66 -144Q-60 -134 -46 -132','#d9d4c8',2.500)
    +CL('M58 -126V-184Q58 -198 40 -198Q22 -198 20 -182',D_,12)+CL('M58 -126V-184Q58 -198 40 -198Q22 -198 20 -182',GO,7)+V(48,-134,20,10,GO,3)+K(70,-158,6,GO)
    +G(100,-126,V(-11,-34,22,34,'#a9d3d0',5)+V(-5,-44,10,11,GO,2)+CL('M0 -44h-11',GO,4)+R(-6,-24,12,12,'#fffaf0',2,N))+G(-112,-126,CL('M0 -14Q-6 -34 -14 -44M0 -14Q2 -38 0 -54M0 -14Q8 -32 14 -42','#7f9a5a',3)+[[-14,-44],[0,-54],[14,-42]].map(([x,y])=>E(x,y,5,9,'#efe0c0')).join('')+F('M-10 -22H10L7 0H-7Z',BL,'mlZ')))},
  haengesessel:{name:'Hängesessel aus Rattan',fam:'ml_fstuhl',frei:true,w:250,h:640,seat:[[0,-122]],sf:[-52,52,-124,24],
   bild:()=>fn(CL('M0 -634V-330',D_,9)+CL('M0 -634V-330','#d9b27a',5)+CL('M0 -620l-3 6M0 -590l-3 6M0 -560l-3 6M0 -530l-3 6M0 -500l-3 6M0 -470l-3 6M0 -440l-3 6M0 -410l-3 6M0 -380l-3 6',HT,2)+V(-20,-640,40,12,'#6b4c33',4)+CL('M0 -338L-34 -308M0 -338L34 -308',D_,8)+CL('M0 -338L-34 -308M0 -338L34 -308','#d9b27a',4)+K(0,-338,8,GO)
    +F('M0 -316Q112 -306 116 -188Q116 -84 0 -72Q-116 -84 -116 -188Q-112 -306 0 -316Z','#d9ab6c')+P('M0 -296Q92 -288 94 -188Q92 -104 0 -94Q-92 -104 -94 -188Q-92 -288 0 -296Z','#9b6d3e')+CL([-72,-48,-24,0,24,48,72].map(x=>`M${f1(x*.5)} -294Q${f1(x*1.35)} -200 ${x} -110`).join('')+'M-66 -266Q0 -250 66 -266M-84 -236Q0 -216 84 -236M-93 -204Q0 -182 93 -204M-93 -172Q0 -150 93 -172','#c9975a',2.500)
    +CL('M-104 -230q-8 40 -2 76M104 -230q8 40 2 76M-60 -296q60 -20 120 0','#f3d6a4',3)+CL('M-98 -270l12 8M-110 -236l13 5M-115 -200h14M-113 -160l14 -3M-104 -126l13 -8M98 -270l-12 8M110 -236l-13 5M115 -200h-14M113 -160l-14 -3M104 -126l-13 -8','#a87640',3)
    +F('M-84 -138Q-88 -96 -40 -90H40Q88 -96 84 -138Q0 -116 -84 -138Z','#fffaf0')+CL('M-74 -118Q0 -98 74 -118','#d9cfbb',2.500)+kissen(-40,-160,BL,-12,CL('M-24 -14Q0 -8 24 -14M-25 2Q0 8 25 2','#fffaf0',4))+kissen(36,-156,SA,10,CL('M-20 -18L20 16M20 -18L-20 16','#c7a877',2.500))
    +CL([-60,-30,0,30,60].map(x=>`M${x} ${f1(-76+Math.abs(x)*.12)}v18`).join(''),'#8a6a48',2.500)+[-60,-30,0,30,60].map((x,i)=>K(x,f1(-56+Math.abs(x)*.12),6,i%2?ME:'#fffaf0')).join(''))},
  teppich:{name:'Juteteppich Wellengang',fam:'teppich',w:520,h:150,
   bild:()=>fn(P('M-206 -142H206L254 -8H-254Z','#c9a87a')+P('M-198 -136H198L241 -14H-241Z','#ecdcbd')+P('M-188 -129H188L226 -21H-226Z',BL)+P('M-184 -125H184L219 -25H-219Z','#f4ead6',N)
    +[[-110,178,9],[-88,184,10],[-64,192,11],[-39,200,12]].map(([y,w,a],i)=>{const n=8,b=2*w/n;let d=`M${-w} ${y}`;for(let k=0;k<n;k++)d+=`q${f1(b/2)} ${k%2?a:-a} ${f1(b)} 0`;return CL(d,[ME,BL,'#9cc7c9',BL][i],[7,5,8,5][i])}).join('')+CL('M-206 -142H206L254 -8H-254Z','#b18f60',3)
    +CL(Array.from({length:12},(_,k)=>`M${f1(-208-k*4)} ${f1(-138+k*11.200)}h-14M${f1(208+k*4)} ${f1(-138+k*11.200)}h14`).join(''),'#e3cba0',4))}
 },

 /* ---------- Etagen (von unten nach oben) ---------- */
 etagen:[
 {id:'eg',name:'Wohnzimmer und Küche',raeume:[
  {name:'Wohnzimmer',
   bild:()=>{const w='#f3ecdf';let s=wallC(w)+wd(Array.from({length:15},(_,k)=>R(0,40+k*40,1600,2.500,'#dccfb8',0,N)+R(0,43+k*40,1600,2,'#fff',0,`${N} opacity=".7"`)).join('')
     /* Natursteinwand mit Lichtleisten hinter dem Kamin */
     +stein(166,40,418,FY-40,43,['#eadcc2','#e2d1b2','#f0e5cf','#dccaa9'],46,'#cdb991')+R(166,40,418,60,'url(#mlLicht)',0,N)+R(150,36,16,FY-36,HO,0)+R(584,36,16,FY-36,HO,0)
     +wleuchte(214,250)+wleuchte(536,250));
    s+=decke('#fffdf7')+fenster(730,120,620,340,'#fffdf7',4,'meer','#fbf6ea');
    s+=R(935,120,10,340,'#fffdf7')+R(1135,120,10,340,'#fffdf7');
    return s+base('#fffdf7')+woodFloor('#e6cda6','#cba87a')},
   sachen:[['i','$teppich',1010,935],['i','$kamin',375,745],['i','$sofa',1010,800],['i','couchtisch_d1',1010,912],['i','lampe_weiss',645,775],['i','monstera',1370,775]]},
  {name:'Küche',
   bild:()=>{const w='#dce8ea';let s=wallC(w)+wd(Array.from({length:11},(_,k)=>R(66+k*146,0,3,330,'#c8d8db',0,N)+R(69+k*146,0,2,330,'#f2f8f9',0,N)).join('')
     /* Fischgrätfliesen */
     +R(0,330,1600,FY-330,'#fbfaf5',0,N)+(()=>{let d='',c='';for(let i=0;i<34;i++)for(let r=0;r<8;r++){const x=i*48,y=322+r*44;d+=`M${x} ${y+24}l24 -24v44l-24 24ZM${x+24} ${y}l24 24v44l-24 -24Z`;if((i*7+r*5)%11===0)c+=`M${x} ${y+24}l24 -24v44l-24 24Z`;if((i*5+r*3)%13===0)c+=`M${x+24} ${y}l24 24v44l-24 -24Z`}return`<clipPath id="svk"><rect x="0" y="330" width="1600" height="${FY-330}"/></clipPath><g clip-path="url(#svk)">${P(c,'#bcd9d8',N)}<path d="${d}" style="fill:none;stroke:#d9d8cd;stroke-width:2.500"/></g>`})()+leiste(320,HO)
     +R(0,335,1600,46,'url(#mlLicht)',0,`${N} opacity=".55"`));
    s+=decke('#fffdf7',[300,600,900,1200])+fenster(1010,120,360,300,'#fffdf7',1,'meer','#fbf6ea');
    return s+base('#fffdf7')+tileFloor('#efe6d4','#d8c9ac',130)},
   sachen:[['i','kuehl_silber',235,740],['i','herd',420,740],['i','spuele_d2',632,740],['i','$lampe',560,300],['i','$lampe',800,300],['i','$insel',690,940],['i','ml_barhocker_d2',938,930],['i','tisch',1215,870],['i','stuhl_land',1040,885],['i','stuhl_land',1390,885,-1],['i','vase_d2',1210,722,1,.55]]}
 ]},
 {id:'og',name:'Schlafen, Baden und Spielen',raeume:[
  {name:'Schlafzimmer',
   bild:()=>{const w='#bfd3da';let s=wallC(w)+wd([[230,250,1.1,-24],[330,190,.9,14],[620,270,1.1,22],[540,150,.8,-30],[900,560,.8,0],[1420,300,1.1,20],[1300,180,.9,-20],[1240,420,.9,-34],[690,440,.9,-14],[180,470,.9,16]].map(([x,y,z,r],i)=>wedel(x,y,z,r,i%2?'#b1c8d0':'#cbdce1',i%2?'#a5bec7':'#d8e6ea')).join('')
     +R(0,470,1600,FY-470,'#fbf9f3',0,N)+Array.from({length:14},(_,k)=>R(12+k*116,494,92,126,'none',3,`style="fill:none;stroke:#d8d0c0;stroke-width:3"`)+R(16+k*116,498,84,118,'none',2,`style="fill:none;stroke:#fff;stroke-width:2"`)).join('')+leiste(458,'#fffdf7'));
    s+=V(-4,0,1608,26,'#fffdf7',0)+V(-4,26,1608,10,'#efe8d9',0)+fenster(745,120,380,320,'#fffdf7',5,'meer','');
    
    return s+base('#fffdf7')+woodFloor('#d9b88c','#bd9566')},
   sachen:[['i','$teppich',800,935],['i','$bett',370,800],['i','nachttisch_weiss',645,775],['i','kommode_weiss',1330,765],['i','bild_meer',1330,310],['i','sessel_korb',980,800]]},
  {name:'Badezimmer',
   bild:()=>{const w='#f5f3ec';let s=wallC(w)+wd(
     /* schmale senkrechte Fliesen in Meergrün */
     R(0,300,1600,FY-300,'#6fa9a8',0,N)+[0,1,2,3,4,5].map(r=>Array.from({length:62},(_,k)=>R(k*26+1.500,303+r*57,23,54,['#8fc3c0','#82b8b6','#9accc9','#8abfbd','#a6d3cf'][(k*7+r*11+(k*r)%5)%5],3,N)+R(k*26+5,306+r*57,4,40,'#fff',2,`${N} opacity=".28"`)).join('')).join('')+leiste(288,GO,10)
     +Array.from({length:9},(_,k)=>CL(`M${-10+k*200} 96q50 -26 100 0t100 0M${-10+k*200} 168q50 -26 100 0t100 0M${-10+k*200} 240q50 -26 100 0t100 0`,'#e6e1d3',4)).join('')
     +wleuchte(236,380)+wleuchte(464,380));
    s+=V(-4,0,1608,26,'#fffdf7',0)+fenster(610,110,440,330,'#fffdf7',2,'meer','');
    return s+base('#fffdf7')+tileFloor('#f1ede2','#d9d2c1',150)},
   sachen:[['i','$waschtisch',350,750],['i','spiegel_rund',350,410],['i','$wanne',830,800],['i','monstera',1090,760],['i','toilette',1310,750]]},
  {name:'Kinderzimmer',
   bild:()=>{const w='#cfe8f1';const boot=(x,y,z,c)=>G(x,y,CL('M0 0V-84',HT,5)+F('M6 -82Q48 -44 52 -10H6Z',c)+F('M-6 -70Q-30 -36 -34 -10H-6Z','#fffaf0')+F('M-50 -4H58Q50 26 30 28H-26Q-44 26 -50 -4Z',HO)+CL('M-40 8H48','#fffaf0',4)+P('M0 -84l18 7l-18 7Z','#e2695a'),z);
     const welle=(y,c,a,b=100,o=0)=>{let d=`M${-o} ${y}`;for(let k=0;k<Math.ceil(1700/b)+1;k++)d+=`q${b/4} ${-a} ${b/2} 0t${b/2} 0`;return P(d+`V${FY}H${-o}Z`,c,N)};
     const moewe=(x,y,z)=>G(x,y,CL('M-30 -6Q-16 -20 0 0Q16 -20 30 -6','#fff',6)+C(0,2,4,'#fff',N),z);
     let s=wallC(w)+wd(cloud(560,120,.7)+cloud(1300,100,.9)+cloud(230,150,.6)+moewe(450,220,1)+moewe(520,190,.7)+moewe(1330,230,.9)
     +welle(430,'#a5d5df',12,160,40)+boot(600,458,.86,'#e2695a')+welle(486,'#83c1cf',12,140,10)+welle(540,'#5fa6b9',12,150,70)+welle(596,'#43869d',10,130,20)
     /* Leuchtturm auf der Düne */
     +P('M930 640Q1020 490 1180 460Q1360 440 1600 480V640Z','#ecd9ae',N)+G(1180,470,schein(0,-176,90,60)+F('M-30 0L-20 -150H20L30 0Z','#fffaf0','mlZ')+[0,1].map(k=>P(`M${-27.300+k*4.500} ${-38-k*66}L${-25.100+k*4.500} ${-72-k*66}H${25.100-k*4.500}L${27.300-k*4.500} ${-38-k*66}Z`,'#e2695a')).join('')+V(-27,-158,54,10,'#4a4540',3)+V(-16,-190,32,32,'#ffe9a0',2)+F('M-22 -190L0 -214L22 -190Z','#e2695a')+R(-8,-26,16,26,BL,6))
     +gras(1080,560,.8));
    s+=V(-4,0,1608,26,'#fffdf7',0)+fenster(730,120,330,270,'#fffdf7',3,'meer','');
    return s+base('#fffdf7')+woodFloor('#ecd3ab','#d2b081')},
   sachen:[['i','teppich_wellen',830,935],['i','hochbett_weiss',330,790],['i','schreibtisch_weiss',890,775],['i','buerostuhl',760,850],['i','sitzsack',1130,890],['i','regal_weiss',1355,770]]}
 ]},
 {id:'dach',name:'Musikzimmer und Wintergarten',raeume:[
  {name:'Musikzimmer',
   bild:()=>{const w='#d8b183';let s=wallC(w)+wd(Array.from({length:67},(_,k)=>R(k*24,0,17,FY,k%5===2?'#dcb78b':'#d3a978',0,N)+R(k*24+17,0,7,FY,'#a87c4e',0,N)+R(k*24+2,0,2.500,FY,'#f0d3ab',0,`${N} opacity=".7"`)).join('')
     +R(0,28,1600,150,'url(#mlLicht)',0,`${N} opacity=".9"`)
     /* helle Nische mit Lichtrand */
     +V(176,110,376,330,'#fbf6ea',12)+R(188,122,352,306,'#e9dcc4',8,N)+R(188,122,352,60,'url(#mlLicht)',8,N)
     +G(-3,20,CL('M230 330Q290 290 340 322T450 316T584 330M230 356Q290 316 340 348T450 342T584 356M230 382Q290 342 340 374T450 368T584 382',ME,5)+C(480,236,40,'#f0b765',N)+C(480,236,40,'url(#mlRund)',N)+CL('M330 236Q344 222 358 238Q372 222 386 236M280 268Q290 258 300 270Q310 258 320 268','#8c7a5e',4),.9));
    s+=V(-4,0,1608,28,'#fffdf7',0)+fenster(910,110,270,330,'#fffdf7',4,'meer','#fbf6ea')+R(1040,110,10,330,'#fffdf7');
    return s+base('#8f6840')+woodFloor('#c79b6b','#a67a4b')},
   sachen:[['i','klavier_d1',390,790],['i','hocker_holz',265,850,1,.8],['i','$haengesessel',690,655],['i','monstera',1045,770],['i','regal_weiss',1365,775],['i','lampe_weiss',880,800]]},
  {name:'Wintergarten',
   bild:()=>{const w='#f7e7d6';const bl=(x,y,r)=>[0,1,2].map(k=>`<g transform="rotate(${k*120+r} ${x} ${y})">${P(`M${x} ${y}q-13 -8 0 -22q13 14 0 22Z`,k%2?'#e27aa4':'#ee94b8')}</g>`).join('')+C(x,y,2.500,'#fff3b0',N);
     const q=ML.rnd(913);
     let s=wallC(w)+wd(R(0,0,1600,FY,'#f9ecdd',0,N)+Array.from({length:18},(_,k)=>R(0,40+k*34,1600,1.500,'#ecd6bf',0,N)).join('')
      +R(0,520,1600,FY-520,'#fffaf0',0,N)+Array.from({length:40},(_,k)=>R(k*40+38,522,3,FY-522,'#e2d5c0',0,N)).join('')+leiste(508,'#fffdf7'));
    s+=[[452,290],[858,290]].map(([x,b])=>fenster(x,120,b,350,'#fffdf7',2,'meer','')).join('');
    /* Pergola-Balken mit Bougainvillea */
    s+=V(-4,0,1608,26,HO,0)+Array.from({length:9},(_,k)=>V(140+k*162,0,26,58,HT,3)).join('')
     +wd(CL('M132 60Q300 96 470 56T800 62T1130 56T1470 62','#7a5a38',6)+CL('M800 62Q816 200 794 330T806 480M300 58Q312 130 296 200M1300 58Q1288 130 1304 200','#7a5a38',5)
      +Array.from({length:44},(_,k)=>{const v=k<26,m=k-26,x=v?140+k*51:m<12?800+q()*16-8:(m%2?1296:302)+q()*16-8,y=v?62+q()*26:m<12?104+m*31:100+(m-12)*19;return P(`M${f1(x)} ${f1(y)}q16 -14 26 0q-12 12 -26 0Z`,k%2?'#7da866':'#5f8f52')+bl(f1(x-6),f1(y+8),k*37)+(k%3?bl(f1(x+14),f1(y+15),k*61):'')}).join(''));
    return s+base('#fffdf7')+woodFloor('#e0bd8c','#bb9160')},
   sachen:[['i','k:m_pool/Palme',222,770],['i','liegestuhl_d6',560,850],['i','couchtisch_d2',830,890],['i','laterne',830,814],['i','teleskop_gold',1100,840],['i','k:m_pool/Palme2',1392,790]]}
 ]}
 ]});
}
