/* Fotobox: Figuren aussuchen, Hintergrund und Rahmen wählen, 3-2-1, Foto! Das Foto kommt aus dem Automaten und hängt danach als Sache an der Wand.
   Gespeichert in S.fbox[id] = {p:[{r,o}], b: Hintergrund, k: Verkleidung, s: Sticker, m:[[Gesicht je Figur] je Aufnahme]}. Rahmen zeigen es über o.ft = {Platz: 'b:id.Aufnahme'}. */
const Fotobox=(()=>{
 const W=300,H=340,MAX=60,st5=(x,y,r,c,a=N)=>P(STAR(x,y,r),c,a),hz_=(x,y,k,c)=>`<g transform="translate(${x} ${y}) scale(${k})">${P(HEART(0,0,10),c,N)}</g>`;
 const viele=(n,f)=>Array.from({length:n},(_,k)=>f(k,(k*97+31)%W,(k*61+17)%H)).join(''),fl=c=>R(0,0,W,H,c,0,N);
 const palm=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})">${CL('M0 0Q14 -70 4 -140','#8a5a3b',13)+[[-70,-150],[-54,-186],[4,-204],[62,-184],[78,-146]].map(([a,b])=>P(`M4 -140Q${(a+4)/2} ${b-22} ${a} ${b+16}Q${(a+4)/2} ${b+14} 4 -140Z`,'#4f9a5c',N)).join('')}</g>`;
 const BG={
  rosa:['Rosa Herzen',()=>fl('#ffc4dd')+viele(20,(k,x,y)=>hz_(x,y,.8+k%3*.35,k%2?'#ff8fb8':'#fff'))],
  strand:['Strand',()=>fl('#8fd8f5')+C(236,64,34,'#ffe27a',N)+R(0,196,W,70,'#3f9fd0',0,N)+R(0,250,W,90,'#f5dca0',0,N)+CL('M0 216q20 -10 40 0t40 0t40 0t40 0t40 0t40 0t40 0t40 0','#d9f4ff',4)+palm(36,290,1.1)],
  all:['Weltall',()=>fl('#1a1650')+viele(34,(k,x,y)=>C(x,y,1+k%3,'#fff',N))+C(62,74,32,'#ff9f45',N)+`<ellipse cx="62" cy="74" rx="52" ry="11" transform="rotate(-18 62 74)" style="fill:none;stroke:#ffd98a;stroke-width:6"/>`+C(250,120,18,'#7cc3f0',N)+st5(214,40,13,'#ffd23f')],
  disco:['Disco',()=>fl('#3a1a5e')+[[30,'#ff4fa8'],[110,'#36c5e0'],[190,'#ffd23f'],[270,'#7ed957']].map(([x,c])=>P(`M${x} -10L${x-70} 350H${x+50}Z`,c,`${N} opacity=".28"`)).join('')+CL('M150 0V28','#c3ccd6',3)+C(150,52,26,'#dfe5ec',N)+viele(9,(k)=>R(130+k%3*14,34+Math.floor(k/3)*13,10,9,['#fff','#9ec7ff','#ffb3d6'][k%3],1,N))],
  wald:['Zauberwald',()=>fl('#bfe8c0')+[[30,1.1],[110,.85],[200,.95],[276,1.15]].map(([x,s])=>`<g transform="translate(${x} 300) scale(${s})">${R(-9,-70,18,74,'#8a5a3b',3,N)+P('M0 -230L58 -130H-58ZM0 -176L70 -62H-70Z','#4f9a6a',N)}</g>`).join('')+R(0,282,W,60,'#7ecb5f',0,N)+[[60,300],[238,312]].map(([x,y])=>R(x-6,y-14,12,18,'#fff3e0',4,N)+P(`M${x-20} ${y-12}Q${x} ${y-42} ${x+20} ${y-12}Z`,'#e0503f',N)+C(x-6,y-20,3,'#fff',N)+C(x+7,y-18,3.5,'#fff',N)).join('')],
  regen:['Regenbogen',()=>fl('#cdeaff')+['#ff6f6f','#ffb04f','#ffe05a','#7ed957','#5ab4f0','#a98af0'].map((c,k)=>`<circle cx="150" cy="300" r="${230-k*22}" style="fill:none;stroke:${c};stroke-width:23"/>`).join('')+[[34,298],[266,298]].map(([x,y])=>C(x-24,y+8,24,'#fff',N)+C(x,y-8,30,'#fff',N)+C(x+26,y+8,24,'#fff',N)).join('')],
  party:['Party',()=>fl('#fff0b8')+viele(30,(k,x,y)=>R(x,y,10,6,['#ff6f91','#4fa3e0','#7ed957','#ffb52e'][k%4],1,`${N} transform="rotate(${k*37%180} ${x} ${y})"`))+CL('M0 30Q150 90 300 30','#8a5a3b',3)+[0,1,2,3,4,5,6].map(k=>{const t=(k+.5)/7,x=t*300,y=30+120*t*(1-t);return P(`M${f1(x-17)} ${f1(y)}H${f1(x+17)}L${f1(x)} ${f1(y+34)}Z`,['#ff6f91','#4fa3e0','#ffd23f','#7ed957'][k%4],N)}).join('')],
  meer:['Unterwasser',()=>fl('#2f8fd0')+P('M0 0H300V60Q150 100 0 60Z','#5ab8ea',N)+viele(14,(k,x,y)=>`<circle cx="${x}" cy="${y}" r="${4+k%4*2}" style="fill:#bfe9ff;opacity:.6;stroke:none"/>`)+[[50,100,'#ffb52e',1],[250,70,'#ff6f91',-1],[256,206,'#ffd23f',-1]].map(([x,y,c,f])=>`<g transform="translate(${x} ${y}) scale(${f} 1)">${P('M-18 0L-36 -13V13Z',c,N)+E(0,0,23,14,c,N)+C(11,-4,3.4,'#23262e',N)}</g>`).join('')+[20,46,250,276].map((x,k)=>CL(`M${x} 340q-14 -30 0 -60t0 -${50+k*8}`,'#2f9a6a',9)).join('')],
  schloss:['Schloss',()=>fl('#ffd9b8')+C(60,70,26,'#fff3c4',N)+R(70,150,160,200,'#c9b4ee',0,N)+[[40,110],[200,110]].map(([x,y])=>R(x,y,60,240,'#d9c8f5',0,N)+P(`M${x-8} ${y}L${x+30} ${y-76}L${x+68} ${y}Z`,'#e0559a',N)+R(x+20,y+40,20,34,'#6a4a9a',10,N)).join('')+R(122,210,56,140,'#6a4a9a',28,N)+CL('M70 34V10M230 34V10','#8a5a3b',3)+P('M230 10l26 8l-26 8ZM70 10l26 8l-26 8Z','#ffd23f',N)],
  winter:['Schnee',()=>fl('#cfe6fa')+P('M0 240Q80 190 160 236T300 220V340H0Z','#fff',N)+viele(36,(k,x,y)=>C(x,y,2+k%3*1.3,'#fff',N))+`<g transform="translate(258 300)">${C(0,-24,30,'#fff')+C(0,-70,21,'#fff')+C(-7,-74,2.6,'#23262e',N)+C(7,-74,2.6,'#23262e',N)+P('M0 -68l18 4l-18 4Z','#ff9f45',N)}</g>`],
  stadt:['Stadt bei Nacht',()=>fl('#2b2a5e')+C(240,58,24,'#fff3c4',N)+[[0,150,60],[56,100,54],[106,170,60],[162,120,52],[210,180,46],[252,130,60]].map(([x,y,w],k)=>R(x,y,w,H-y,['#4a4890','#3d3b7a','#55539e'][k%3],0,N)+Array.from({length:12},(_,j)=>R(x+8+j%3*(w-20)/2.4,y+14+Math.floor(j/3)*30,9,13,(j*7+k)%4?'#ffd98a':'#6a68b0',1,N)).join('')).join('')],
  streifen:['Bunte Streifen',()=>['#ff8fa3','#ffd98a','#a6e39a','#8fd0f5','#c9a8f2'].map((c,k)=>[0,1].map(j=>P(`M${k*60+j*300-180} 0h60l180 340h-60Z`,c,N)).join('')).join('')+P('M0 0H0Z','#fff',N)]};
 const KL_={ohne:['Ohne',{}],herz:['Herzbrille',{glasses:'herz',glC:'#ff4f7a'}],stern:['Sternbrille',{glasses:'stern',glC:'#ffb52e'}],sonne:['Sonnenbrille',{glasses:'sonne',glC:'#23262e'}],krone:['Krone',{hat:'krone',hatC:'#ffd23f'}],ohren:['Katzenohren',{hat:'katzenohren',hatC:'#4a4a58'}],zyl:['Zylinder',{hat:'zylinder',hatC:'#2a2a33',extra:'schal',extraC:'#e05a47'}],zauber:['Zauberhut',{hat:'zauberhut',hatC:'#9b7ad8'}],cowboy:['Cowboy',{hat:'cowboy',hatC:'#a5683f'}],bart:['Schnurrbart',{beard:'schnurr',glasses:'rund',glC:'#23262e'}],blume:['Blumenkette',{extra:'blumen',extraC:'#ff6f91',hat:'strohhut',hatC:'#f2d15c'}],helm:['Raumhelm',{hat:'helm'}]};
 const sprech=t=>P('M176 20H280Q292 20 292 32V62Q292 74 280 74H222L204 94L206 74H176Q164 74 164 62V32Q164 20 176 20Z','#fff')+`<text class="n" x="228" y="57" text-anchor="middle" font-size="27" font-weight="700" font-family="Fredoka,sans-serif" fill="#d8308a">${t}</text>`;
 const STK={ohne:['Ohne',()=>''],herzen:['Herzen',()=>[[34,40,2.2],[266,52,1.8],[28,300,1.7],[270,300,2.3],[150,24,1.3]].map(([x,y,k],i)=>hz_(x,y,k,i%2?'#fff':'#ff4f7a')).join('')],sterne:['Sterne',()=>[[36,42,22],[262,40,17],[30,296,16],[268,298,23],[146,22,12]].map(([x,y,r],i)=>st5(x,y,r,i%2?'#fff':'#ffd23f','')).join('')],blumen:['Blumen',()=>[[32,308],[86,324],[146,316],[208,326],[268,308]].map(([x,y],i)=>[0,1,2,3,4].map(q=>C(f1(x+Math.cos(q*1.257)*13),f1(y+Math.sin(q*1.257)*13),10,['#ff8fb8','#fff','#ffd23f','#c9a8f2','#ff9f45'][i],N)).join('')+C(x,y,8,i===2?'#ff9f45':'#ffe9a8',N)).join('')],hi:['Hallo!',()=>sprech('Hallo!')],cool:['Cool!',()=>sprech('Cool!')],bff:['Beste Freunde',()=>R(30,288,240,40,'#ff6f91',20)+`<text class="n" x="150" y="316" text-anchor="middle" font-size="25" font-weight="700" font-family="Fredoka,sans-serif" fill="#fff">Beste Freunde</text>`],konf:['Konfetti',()=>viele(44,(k,x,y)=>y>90&&y<270&&x>50&&x<250?'':C(x,y,4+k%3,['#ff6f91','#ffd23f','#7ed957','#4fa3e0','#fff'][k%5],N))],blitz:['Blitze',()=>[[40,30,1],[262,36,-1],[36,262,1],[266,262,-1]].map(([x,y,f])=>`<g transform="translate(${x} ${y}) scale(${f} 1)">${P('M6 -22L-16 8H-2L-8 32L18 -2H3Z','#ffd23f')}</g>`).join('')],pfoten:['Pfoten',()=>[[38,44],[262,58],[34,296],[268,290]].map(([x,y],k)=>E(x,y+6,13,11,k%2?'#fff':'#8a5a3b',N)+[-15,-5,6,16].map((d,j)=>C(x+d,y-11-(j%3?4:0),5,k%2?'#fff':'#8a5a3b',N)).join('')).join('')]};
 const ORT={1:[[150,196,.98]],2:[[92,192,.66],[210,196,.66]],3:[[62,190,.54],[238,190,.54],[150,214,.58]],4:[[102,128,.5],[202,128,.5],[66,232,.52],[234,232,.52]]};
 const GES=WARD.mood.map(m=>m[0]),nett=['froh','lachen','staunen','cool'];
 /* ein Bild, 300 x 340 */
 function bild(f,n=0,tipp){const O=ORT[Math.min(4,f.p.length)]||[],m=f.m[n]||f.m[0]||[];
  return(BG[f.b]||BG.rosa)[1]()+f.p.slice(0,4).map((q,i)=>{if(!CH[q.r])return'';const[x,y,s]=O[i],c=Object.assign({},CH[q.r],q.o||{},(KL_[f.k]||KL_.ohne)[1],{mood:GES.includes(m[i])?m[i]:'froh'}),r=((i*5+n*7+f.p.length)%5-2)*2.2;
   return`<g${tipp?` data-fbp="${i}" style="cursor:pointer"`:''} transform="translate(${x} ${f1(y+296*s)}) rotate(${f1(r)} 0 ${f1(-120*s)}) scale(${s})">${person(c)}</g>`}).join('')+(STK[f.s]||STK.ohne)[1]()}
 const L=()=>S.fbox||(S.fbox={}),hat=id=>!!(S&&S.fbox&&Object.prototype.hasOwnProperty.call(S.fbox,id)&&S.fbox[id]&&S.fbox[id].p);
 /* fertig gemalte Bilder merken, damit viele Fotos an der Wand nichts kosten */
 const CA=new Map();
 function svg(a,w){const[id,n]=String(a).split('.');if(!hat(id))return'';const k=id+'.'+(+n||0);let s=CA.get(k);if(!s||s.f!==S.fbox[id]){s={f:S.fbox[id],h:bild(S.fbox[id],+n||0)};if(CA.size>200)CA.clear();CA.set(k,s)}
  return`<svg x="${f1(w.x)}" y="${f1(w.y)}" width="${f1(w.w)}" height="${f1(w.h)}" viewBox="0 0 ${W} ${H}" preserveAspectRatio="xMidYMid slice"><g class="spr" style="--w:4px">${s.h}</g></svg>`}

 /* ---------- Rahmen: 12 Fotos und 5 Fotostreifen ---------- */
 const leer=(x,y,w,h)=>R(x,y,w,h,'#ffd9e8',2,N)+C(x+w*.36,y+h*.52,w*.15,'#fff',N)+C(x+w*.66,y+h*.5,w*.17,'#fff',N)+P(`M${x+w*.12} ${y+h}Q${x+w*.36} ${y+h*.58} ${x+w*.56} ${y+h}Z`,'#fff',N)+P(`M${x+w*.42} ${y+h}Q${x+w*.66} ${y+h*.56} ${x+w*.94} ${y+h}Z`,'#fff',N);
 const F1=(n,deko,o={})=>{const w=o.w||124,h=o.h||146,x=-44,y=o.y??-h+12;return[n,w,h,deko(w,h)+leer(x,y,88,100)+R(x,y,88,100,'none',2),{fw:[[x,y,88,100,0,0,0]],price:o.p||20,hang:true}]};
 const bl=(x,y,c,r=8)=>[0,1,2,3,4].map(q=>C(f1(x+Math.cos(q*1.257)*r),f1(y+Math.sin(q*1.257)*r),r*.72,c,N)).join('')+C(x,y,r*.55,'#ffd23f',N);
 const rund=(w,h,f,z=26)=>Array.from({length:z},(_,k)=>{const U=2*(w+h),t=k/z*U;let x,y;if(t<w){x=t;y=0}else if(t<w+h){x=w;y=t-w}else if(t<2*w+h){x=2*w+h-t;y=h}else{x=0;y=U-t}return f(f1(x-w/2),f1(y-h),k)}).join('');
 const F3=(n,deko)=>{const y=[-222,-153,-84],w=78;return[n,w,232,deko(w,232)+y.map(q=>leer(-30,q,60,64)+R(-30,q,60,64,'none',2)).join(''),{fw:y.map(q=>[-30,q,60,64,0,0,0]),price:25,hang:true}]};
 DFAM('fb_foto','Fotobox-Fotos','d',[
  F1('Sofortbild weiß',(w,h)=>R(-54,-h,108,h,'#fffdf6',4)+hz_(0,-16,1,'#ff6f91'),{w:108}),
  F1('Fotorahmen Gold',(w,h)=>R(-62,-124,124,124,'#e8b93a',6)+rund(110,110,(x,y)=>C(+x,+y-7,7,'#f7d873',N),22)+R(-51,-113,102,102,'#b9791c',3)+C(0,-124,10,'#f7d873')+C(0,0,9,'#f7d873'),{h:134,y:-112}),
  F1('Fotorahmen Holz',(w,h)=>R(-60,-126,120,126,'#b5783f',7)+CL('M-54 -100v70M54 -110v80M-40 -120h70M-30 -6h64','#8a5a2f',2.5)+R(-50,-116,100,106,'#7b4a28',3),{h:126,y:-113}),
  F1('Fotorahmen Herz',(w,h)=>R(-60,-128,120,128,'#ff8fb8',16)+rund(104,112,(x,y,k)=>hz_(+x,+y-8,.7,k%2?'#fff':'#ff4f7a'),20),{h:128,y:-114}),
  F1('Fotorahmen Neon',(w,h)=>R(-60,-128,120,128,'#23203f',10)+`<rect x="-54" y="-122" width="108" height="116" rx="9" style="fill:none;stroke:#ff4fa8;stroke-width:6"/><rect x="-54" y="-122" width="108" height="116" rx="9" style="fill:none;stroke:#ffd9ec;stroke-width:2"/>`,{h:128,y:-114}),
  F1('Fotorahmen Sterne',(w,h)=>R(-60,-128,120,128,'#3b4fa8',8)+rund(104,112,(x,y,k)=>st5(+x,+y-8,k%2?8:5,k%2?'#ffd23f':'#fff'),22),{h:128,y:-114}),
  F1('Fotorahmen Blumen',(w,h)=>R(-58,-128,116,128,'#d9f0d0',8)+rund(108,118,(x,y,k)=>bl(+x,+y-5,['#ff8fb8','#fff','#c9a8f2','#ff9f45'][k%4],7),18),{w:132,h:134,y:-114}),
  F1('Fotorahmen Regenbogen',()=>['#ff6f6f','#ffb04f','#ffe05a','#7ed957','#5ab4f0','#a98af0'].map((c,k)=>R(-62+k*3,-130+k*3,124-k*6,130-k*6,c,12-k,k?N:'')).join(''),{h:130,y:-115}),
  F1('Fotorahmen Wolke',()=>rund(100,106,(x,y,k)=>C(+x,+y-14,14+k%3*2,'#fff'),14)+R(-50,-122,100,110,'#fff',8,N),{w:134,h:136,y:-117}),
  F1('Fotorahmen Klebeband',()=>R(-52,-120,104,118,'#fff',2)+`<g transform="rotate(-38 -48 -116)">${R(-68,-124,40,16,'#8fd0f5',1,`${N} opacity=".85"`)}</g><g transform="rotate(38 48 -116)">${R(28,-124,40,16,'#ffd23f',1,`${N} opacity=".85"`)}</g>`,{h:126,y:-114}),
  F1('Fotorahmen Katze',()=>P('M-58 -104L-52 -150L-18 -126ZM58 -104L52 -150L18 -126Z','#ffb04f')+P('M-48 -118L-46 -136L-30 -124ZM48 -118L46 -136L30 -124Z','#ff8fa3',N)+R(-60,-128,120,128,'#ffb04f',20)+CL('M-58 -40h-14M-58 -30l-13 5M58 -40h14M58 -30l13 5','#8a5a2f',3),{w:146,h:152,y:-114}),
  F1('Fotorahmen Glitzer',()=>R(-60,-128,120,128,'#c9a8f2',8)+rund(104,112,(x,y,k)=>C(+x,+y-8,3+k%3*1.6,['#fff','#ff8fb8','#ffe9a8','#8fd0f5'][k%4],N),38),{h:128,y:-114}),
  F3('Fotostreifen weiß',(w,h)=>R(-39,-h,w,h,'#fffdf6',3)),
  F3('Fotostreifen Pink',(w,h)=>R(-39,-h,w,h,'#ff6fae',8)+hz_(0,-9,.7,'#fff')),
  F3('Fotostreifen Film',(w,h)=>R(-39,-h,w,h,'#23262e',3)+Array.from({length:15},(_,k)=>R(-37.5,-h+7+k*15,5.5,8,'#fff',1,N)+R(32,-h+7+k*15,5.5,8,'#fff',1,N)).join('')),
  F3('Fotostreifen Sterne',(w,h)=>R(-39,-h,w,h,'#4a3fa8',8)+[[-34,-150],[34,-86],[34,-218],[-34,-22],[0,-9]].map(([x,y])=>st5(x,y,6,'#ffd23f')).join('')),
  F3('Fotostreifen Regenbogen',(w,h)=>['#ff6f6f','#ffb04f','#ffe05a','#7ed957','#5ab4f0','#a98af0'].map((c,k)=>R(-39,-h+k*h/6,w,h/6+1,c,0,N)).join('')+R(-39,-h,w,h,'none',3))
 ],{hang:true});

 /* fehlende Bilder einsetzen: neues Ding aus dem Menü zeigt das neueste Foto, ein Streifen alle drei Aufnahmen */
 function neu(o){if(!o||o.k!=='i'||ITEM[o.r].fam!=='fb_foto')return;const n=ITEM[o.r].fw.length,f=o.ft||{};let id=Object.values(f).find(v=>v[0]==='b')?.slice(2).split('.')[0];if(!id&&!o.ft)id=Object.keys(L()).pop();if(!id||!hat(id))return;
  const z=S.fbox[id].m.length;o.ft=Object.assign({},f);for(let k=0;k<n;k++)o.ft[k]??=`b:${id}.${k%z}`}
 const kachel=(t)=>S.fbox?Object.keys(S.fbox).filter(hat).reverse().flatMap((id,i)=>S.fbox[id].m.map((_,n)=>t(`b:${id}.${n}`,'Fotobox-Foto '+(i+1),`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${svg(id+'.'+n,{x:0,y:0,w:W,h:H})}</svg>`))).join(''):'';
 const gross=(r,ft,c='')=>{const i=ITEM[r];return`<svg class="${c}" viewBox="${-i.w/2-12} ${-i.h-10} ${i.w+24} ${i.h+20}"><g class="spr">${i.svg}${fotoLage({k:'i',r,f:1,ft})}</g></svg>`};

 /* ---------- Die Kabine ---------- */
 let Z=null,lauf=0;
 const alle=()=>{const m=new Map(),nimm=(o)=>{if(o.k==='c'&&CH[o.r]&&!m.has(o.r))m.set(o.r,{r:o.r,o:Object.assign({},o.o)})};(scene()||[]).forEach(nimm);const da=m.size;Object.values(S.scenes).forEach(sc=>(sc||[]).forEach(nimm));(S.pocket||[]).forEach(g=>g&&g.o&&nimm(g.o));S.own.c.forEach(r=>nimm({k:'c',r}));return{l:[...m.values()],da}};
 const TB=[['wer','Wer?'],['bg','Hintergrund'],['kl','Verkleiden'],['st','Sticker'],['ra','Rahmen']];
 function auf(o){
  const{l}=alle(),nah=(scene()||[]).filter(c=>c.k==='c'&&o&&Math.abs(c.x-o.x)<620).sort((a,b)=>Math.abs(a.x-o.x)-Math.abs(b.x-o.x)).slice(0,3).map(c=>c.r),wer=l.filter(q=>nah.includes(q.r));if(!wer.length&&l.length)wer.push(l[0]);
  if(sel>=0)deselect();Z={o,ort:S.cur,l,p:wer,b:'rosa',k:'ohne',s:'ohne',r:FAM.fb_foto.ids[0],m:[wer.map(()=>'froh')],tab:'wer',busy:0};openModal('<div id="fbx"></div>',1);malen();
 }
 const foto=()=>({p:Z.p.map(q=>Object.keys(q.o||{}).length?{r:q.r,o:q.o}:{r:q.r}),b:Z.b,k:Z.k,s:Z.s,m:Z.m});
 function malen(){const X=$('fbx');if(!X||!Z)return;const oben=X.querySelector('.fbw')?.scrollTop||0,k=(a,v,on,n,s)=>`<button class="fbk${on?' on':''}" data-fb="${a}" data-v="${v}" aria-label="${n}" aria-pressed="${!!on}"><svg viewBox="0 0 ${W} ${H}" aria-hidden="true"><g class="spr" style="--w:4px">${s}</g></svg><span>${n}</span></button>`;
  const T={wer:()=>Z.l.map(q=>k('wer',q.r,Z.p.includes(q),CH[q.r].name,fl('#e9f3ff')+`<g transform="translate(150 490)">${person(Object.assign({},CH[q.r],q.o))}</g>`)).join(''),
   bg:()=>Object.entries(BG).map(([i,[n,f]])=>k('bg',i,Z.b===i,n,f())).join(''),
   kl:()=>Object.entries(KL_).map(([i,[n,c]])=>k('kl',i,Z.k===i,n,fl('#fff3d6')+`<g transform="translate(150 480) scale(.95)">${person(Object.assign({},CH[Z.p[0]?.r||'mia'],Z.p[0]?.o,c))}</g>`)).join(''),
   st:()=>Object.entries(STK).map(([i,[n,f]])=>k('st',i,Z.s===i,n,fl('#cfe9ff')+f())).join(''),
   ra:()=>FAM.fb_foto.ids.map(r=>`<button class="fbk${Z.r===r?' on':''}" data-fb="ra" data-v="${r}" aria-label="${ITEM[r].name}" aria-pressed="${Z.r===r}">${mini('i',r)}<span>${ITEM[r].name.replace(/^Foto(rahmen|streifen) /,(_,a)=>a==='streifen'?'3er ':'')}</span></button>`).join('')};
  const alb=Object.keys(L()).filter(hat).length;
  X.innerHTML=`<h2>Fotobox</h2><div class="fbox"><div class="fbl"><div class="fbs"><svg id="fbp" viewBox="0 0 ${W} ${H}" role="img" aria-label="Vorschau"><g class="spr" style="--w:4px">${bild(foto(),0,1)}</g></svg><div class="fbz" id="fbz" aria-live="polite"></div></div><button class="btn go" data-fb="los" ${Z.p.length?'':'disabled'}>Foto machen</button><p class="req">${Z.p.length?'Tipp auf ein Gesicht, dann guckt es anders.':'Such erst jemanden aus.'}</p></div>
   <div class="fbr"><div class="fbt">${TB.map(([a,n])=>`<button class="chip" data-fb="tab" data-v="${a}" aria-selected="${Z.tab===a}">${n}</button>`).join('')}${alb?`<button class="chip" data-fb="tab" data-v="alb" aria-selected="${Z.tab==='alb'}">Album (${alb})</button>`:''}</div><div class="fbw">${Z.tab==='alb'?album():T[Z.tab]()}</div></div></div>`;
  X.querySelector('.fbw').scrollTop=oben;X.onclick=klick}
 const album=()=>Object.keys(S.fbox).filter(hat).reverse().map(id=>`<div class="fow"><button class="fbk" data-fb="druck" data-v="${id}" aria-label="Foto noch mal ausdrucken">${`<svg viewBox="0 0 ${W} ${H}" aria-hidden="true">${svg(id+'.0',{x:0,y:0,w:W,h:H})}</svg>`}<span>Ausdrucken</span></button><button class="fx" data-fb="weg" data-v="${id}" aria-label="Foto löschen">×</button></div>`).join('');
 function klick(e){const g=e.target.closest('[data-fbp]');if(g&&!Z.busy){const i=+g.dataset.fbp,m=Z.m[0];m[i]=GES[(GES.indexOf(m[i])+1)%GES.length];snd('pop');malen();return}
  const b=e.target.closest('[data-fb]');if(!b||Z.busy)return;const v=b.dataset.v;
  switch(b.dataset.fb){
   case'tab':Z.tab=v;snd('flip');malen();$('fbx').querySelector('.fbw').scrollTop=0;return;
   case'wer':{const q=Z.l.find(x=>x.r===v),i=Z.p.indexOf(q);if(i>=0){Z.p.splice(i,1);Z.m[0].splice(i,1)}else{if(Z.p.length>=4){toast('Es passen höchstens 4 in die Fotobox.',2000);return}Z.p.push(q);Z.m[0].push('froh')}snd('pop');malen();return}
   case'bg':Z.b=v;snd('swap');malen();return;case'kl':Z.k=v;snd('swap');malen();return;case'st':Z.s=v;snd('pop');malen();return;case'ra':Z.r=v;snd('pop');malen();return;
   case'los':los();return;
   case'druck':drucken(v,S.fbox[v].m.length>1&&ITEM[Z.r].fw.length<3?'fb_foto_d12':Z.r);return;
   case'weg':if(b.dataset.ja){delete S.fbox[v];snd('flip');save();if(!Object.keys(S.fbox).length)Z.tab='wer';malen()}else{b.dataset.ja=1;b.textContent='Weg?';b.style.width='auto'}return;
   case'nochmal':malen();return;
   case'raus':{const id=merken(Z.f);if(id)drucken(id,Z.r);return}}}
 const warte=ms=>new Promise(r=>setTimeout(r,ms));
 /* 3, 2, 1 und Blitz; beim Streifen drei Aufnahmen mit anderen Gesichtern */
 async function los(){if(!Z.p.length)return;const n=ITEM[Z.r].fw.length,my=++lauf,ok=()=>my===lauf&&Z&&$('fbz');Z.busy=1;$('fbx').querySelectorAll('button').forEach(b=>b.disabled=true);const M=[],z0=Z.m[0].slice();
  for(let a=0;a<n;a++){if(a)Z.m[0]=Z.p.map((_,i)=>nett[(i*3+a+Math.floor(Math.random()*4))%4]);const g=$('fbp')?.firstElementChild;if(!g)return;g.innerHTML=bild(foto(),0);
   for(const t of a?[2,1]:[3,2,1]){if(!ok())return;$('fbz').innerHTML=`<b>${t}</b>`;snd('beep');await warte(620)}if(!ok())return;$('fbz').innerHTML='<i class="fbf"></i>';FX.sound('schnapp');M.push(Z.m[0].slice());await warte(430)}
  if(!ok())return;$('fbz').innerHTML='';Z.f=Object.assign(foto(),{m:M});Z.m[0]=z0;Z.busy=0;S.stats.fotos=(S.stats.fotos||0)+1;save();
  const tmp='tmp';L()[tmp]=Z.f;const ft={};for(let k=0;k<n;k++)ft[k]=`b:tmp.${k}`;const h=gross(Z.r,ft,'fbg');delete S.fbox[tmp];
  $('fbx').innerHTML=`<h2>Fertig!</h2><div class="fbe">${h}<div class="row"><button class="btn go" data-fb="raus">Ausdrucken</button><button class="btn alt" data-fb="nochmal">Noch mal</button></div><p class="req">Das Foto kommt aus dem Automaten. Du kannst es überall aufhängen.</p></div>`;snd('coin')}
 function merken(f){if(Object.keys(L()).length>=MAX){toast(`Das Album ist voll (${MAX} Fotos). Lösche erst ein altes Foto im Album.`,3200);Z.tab='alb';malen();return null}
  const id='f'+Date.now().toString(36)+Math.floor(Math.random()*36).toString(36);S.fbox[id]=JSON.parse(JSON.stringify(f));return id}
 function drucken(id,r){const o=Z.o,ort=Z.ort,z=S.fbox[id].m.length,ft={};ITEM[r].fw.forEach((_,k)=>ft[k]=`b:${id}.${k%z}`);give('i',r);Z=null;closeModal();save();if(S.cur!==ort||inW)return;
  const W_=floorW(S.cur),it=ITEM[r],q=ITEM[o?.r],box=q&&q.name==='Fotobox',da=o&&scene().includes(o),sx=da?o.x+(box?114*o.f*o.s:0):camX+visW()/2,sy=da?o.y-(box?150:q.h)*o.s:500;let x=sx+(box?170:110);if(x>W_-80)x=sx-(box?330:110);const y=box?560:Math.min(620,sy+it.h);
  const fertig=()=>{if(S.cur!==ort||inW||SLOT==null)return;const i=placeNew('i',r,{x:Math.round(x),y:Math.round(y)});if(typeof i!=='number')return;scene()[i].ft=ft;scene()[i].f=1;renderObjs();save();toast('Dein Foto ist da! Zieh es dahin, wo es hängen soll.',2800)};
  FX.sound('whirr');const L_=$('fx');if(!L_||(typeof reduced==='function'&&reduced())){fertig();return}
  const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=`<g class="spr">${it.svg}${fotoLage({k:'i',r,f:1,ft})}</g>`;L_.appendChild(g);const t0=performance.now(),fr=t=>{const u=Math.max(0,(t-t0)/1500);if(u>=1||S.cur!==ort||inW){g.remove();fertig();return}
   const a=Math.min(1,u/.5),b=Math.max(0,(u-.5)/.5),e=b*b*(3-2*b),k=.45+.55*e;g.setAttribute('transform',`translate(${f1(sx+(x-sx)*e)} ${f1(sy+a*it.h*.45+(y-sy-it.h*.45)*e-Math.sin(b*Math.PI)*60)}) scale(${f1(k*100)/100})`);g.style.opacity=Math.min(1,a*3);requestAnimationFrame(fr)};requestAnimationFrame(fr)}
 return{auf,svg,neu,kachel,hat,bild,BG,KL:KL_,STK}})();
