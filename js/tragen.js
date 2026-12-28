/* Tragen, Sitzen, Hineinlegen:
   - Figuren setzen sich auf Stühle, Sofas, Bänke …
   - Tüten: Sachen hineinlegen, einer Figur in die Hand geben
   - Schränke, Kommoden, Nachttische, Spülen und Kühlschränke gehen auf und zu,
     drinnen und in offenen Regalen kann man Sachen einräumen */

/* ---------- Sitzplätze: [x, y] auf dem Möbel (y = Sitzfläche) ---------- */
const SEAT={};
{const put=(ids,p)=>ids.forEach(id=>{if(ITEM[id])SEAT[id]=p});
 const fam=(k,p)=>(FAM[k]?FAM[k].ids:[k]).forEach(id=>{if(ITEM[id])SEAT[id]=p});
 fam('sofa',[[-80,-100],[0,-100],[80,-100]]);
 fam('sessel',[[0,-100]]);put(['sessel_korb'],[[0,-110]]);put(['thron'],[[0,-86]]);
 fam('stuhl',[[0,-108]]);put(['buerostuhl'],[[0,-118]]);
 fam('hocker',[[0,-104]]);put(['hocker_pilz'],[[0,-88]]);put(['hocker_holz'],[[0,-82]]);put(['hocker_bar'],[[0,-172]]);
 fam('sitzsack',[[0,-64]]);fam('toilette',[[0,-110]]);
 fam('campingstuhl',[[0,-100]]);
 fam('parkbank',[[-90,-50],[0,-50],[90,-50]]);fam('schaukel',[[0,-56]]);
 fam('rollstuhl',[[-6,-112]]);fam('pony',[[-30,-150]]);}

/* ---------- Einkaufstüten (zwei Ebenen: hinten, dazwischen die Sachen, vorne) ---------- */
{const bag=(id,name,c,c2,print)=>{
  const b=P('M-46 -104H46L42 -6H-42Z',dk(c,.3))+R(-44,-104,88,12,'#2b1d1a',4,`${N} opacity=".18"`)+CL('M-24 -100Q-24 -138 0 -138Q24 -138 24 -100',dk(c,.38),6);
  const f=P('M-50 -84H50L46 0H-46Z',c)+R(-50,-84,100,11,dk(c,.1),2)+print
   +CL('M-24 -84Q-24 -128 0 -128Q24 -128 24 -84',c2,6)+P('M36 -84H50L46 0H34Z','#2b1d1a',`${N} opacity=".1"`);
  mk2(id,name,'l',0,110,145,b+f);const it=ITEM[id];if(!it)return id;
  Object.assign(it,{svgB:b,svgF:f,inR:[-38,38,-64,-18],cont:1,bag:1,grip:128});return id};
 famDef('tuete','Einkaufstüte',[
  bag('tuete','Papiertüte','#c99a6a','#8a5a3b',CL('M-30 -58H30M-30 -48H16','#8a5a3b',2.6)+P(STAR(0,-26,12),'#f2d15c')),
  bag('tuete_stoff','Stoffbeutel','#4fa3e0','#f4f1ea',P(HEART(0,-38,15),'#ff8fa3')),
  bag('tuete_streifen','Streifentasche','#fff8ec','#e05a47',[-34,-14,6,26].map(x=>R(x,-72,10,70,'#e05a47',2,N)).join(''))]);
 SHOP['laden:eg'].list.push(['tuete',2786,962],['tuete_stoff',2902,962],['tuete_streifen',3018,962]);}

/* ---------- Schränke & Co: auf und zu ---------- */
/* Farbe eines Rechtecks aus dem fertigen Bild lesen (so passt es auch zu umgefärbten Sorten) */
const rectFill=(svg,x,y,w,h)=>{const m=svg&&svg.match(new RegExp(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="[^"]*" fill="(#[0-9a-fA-F]{3,6})"`));return m?m[1]:null};
const OPN=(()=>{
 /* Innenraum: Rückwand, Boden, Seitenwand, Bretter */
 function inner(s,sp,C){
  const[x1,y1,x2,y2]=sp.inner,fr=sp.fridge,di=sp.di||34,dx=s*A3*di,dy=-B3*di;
  const bk=fr?'#eef8fb':dk(C.body,.3),wl=fr?'#d2e6ee':dk(C.body,.44),fl=fr?'#e0f0f5':dk(C.body,.18);
  let r=R(x1,y1,x2-x1,y2-y1,bk,4)
   +Q(s>0?[[x1,y2],[x2,y2],[x2,y2+dy],[x1+dx,y2+dy]]:[[x1,y2],[x2,y2],[x2+dx,y2+dy],[x1,y2+dy]],fl,N)
   +(s>0?Q([[x1,y1],[x1+dx,y1],[x1+dx,y2+dy],[x1,y2]],wl,N):Q([[x2,y1],[x2+dx,y1],[x2+dx,y2+dy],[x2,y2]],wl,N))
   +R(x1,y1,x2-x1,18,'#000',3,`${N} opacity=".13"`);
  if(fr)r+=E((x1+x2)/2,y1+12,Math.min(40,(x2-x1)*.3),7,'#fff6c8',N)+P(`M${(x1+x2)/2-34} ${y1+14}L${x1+6} ${y2-8}H${x2-6}L${(x1+x2)/2+34} ${y1+14}Z`,'#fff9dc',`${N} opacity=".28"`);
  (sp.boards||[]).forEach(([y,a,b])=>{const t=dy*.75;
   r+=Q(s>0?[[a,y],[b,y],[b,y+t],[a+dx*.75,y+t]]:[[a,y],[b,y],[b+dx*.75,y+t],[a,y+t]],fr?'#d8eef6':lt(C.body,.1),fr?`opacity=".9"`:'')+R(a,y,b-a,7,fr?'#c4e2ec':C.body,2)});
  if(sp.deco)r+=sp.deco(s,C);
  return r}
 /* Tür offen: Innenseite, neben dem Scharnier, leicht perspektivisch */
 function door([x1,y1,x2,y2,sd],sp,C){
  const w=x2-x1,h=y2-y1,k=f1(.3*w),e=Math.min(12,h*.045),hx=sd<0?x1:x2;
  const pt=(u,v)=>[f1(hx+sd*k*u),f1(y1-e*u+(h+2*e*u)*v)],q=(u1,u2,v1,v2,c,a)=>Q([pt(u1,v1),pt(u2,v1),pt(u2,v2),pt(u1,v2)],c,a);
  const c=C.door;let r=q(0,1,0,1,dk(c,.07))+q(.16,.84,.05,.95,lt(c,.1),N)+q(.84,1,0,1,dk(c,.22));
  if(sp.mirror&&sd<0)r+=q(.22,.78,.1,.62,'#cfe8f3')+q(.3,.42,.16,.52,'#fff',`${N} opacity=".6"`);
  if(sp.fridge)[.16,.44,.72].filter(v=>v*h<h-20).forEach((v,i)=>{r+=q(.08,.92,v+.1,v+.16,'#e9f4f8');
   const[ax,ay]=pt(.3,v+.1),[bx,by]=pt(.66,v+.1);
   r+=i%2?E(ax,ay-6,4,6,'#fff8ec')+E(ax+7,ay-6,4,6,'#fff8ec')+R(bx-4,by-24,8,24,'#8cc96b',3):R(ax-4,ay-26,8,26,'#e05a47',3)+R(bx-4,by-20,8,20,'#f2d15c',3)});
  return`<g class="dpn" style="transform-origin:${hx}px ${f1((y1+y2)/2)}px">${r}</g>`}
 /* Schublade herausgezogen */
 function drawer([x1,y1,x2,y2,p],s,C,knob){
  const dx=f1(-s*A3*p),dy=f1(B3*p),h=y2-y1;
  const b=R(x1,y1,x2-x1,h,dk(C.body,.55),3)
   +Q([[x1,y1],[x2,y1],[x2+dx,y1+dy],[x1+dx,y1+dy]],dk(C.door,.22))
   +Q([[x1+6,y1+4],[x2-6,y1+4],[x2+dx-6,y1+dy+2],[x1+dx+6,y1+dy+2]],dk(C.door,.32),N);
  const xs=s>0?x2:x1;
  const f=Q([[xs,y1],[xs+dx,y1+dy],[xs+dx,y2+dy],[xs,y2]],dk(C.door,.16))
   +R(x1+dx,y1+dy,x2-x1,h,C.door,5)+R(x1+dx+4,y1+dy+4,x2-x1-8,5,'#fff',2,`${N} opacity=".25"`)+knob(x1+dx,x2+dx,y1+dy+h/2);
  return{b,f:`<g class="dwr" style="--dx:${-dx}px;--dy:${-dy}px">${f}</g>`}}
 const KNOB=(svg,a,b,y)=>{const m=svg.match(/<ellipse cx="-40" cy="-119" rx="11" ry="6" fill="(#[0-9a-fA-F]{3,6})"/);const c=m?m[1]:'#f2b33d';return E(a+(b-a)*.27,y,11,6,c)+E(a+(b-a)*.73,y,11,6,c)};
 const KNOBN=(svg,a,b,y)=>{const m=svg.match(/<circle cx="0" cy="-67" r="5" fill="(#[0-9a-fA-F]{3,6})"/);return C((a+b)/2,y,5,m?m[1]:'#8a5a3b')};
 const SP={
  schrank:{body:[-98,-304,196,292],doorC:[-88,-292,84,270],doors:[[-98,-304,0,-12,-1],[0,-304,98,-12,1]],inner:[-92,-298,92,-18],di:40,mirror:1,
   boards:[[-214,0,92],[-134,0,92]],inR:[-90,90,-296,-14],shelves:[[-223,6,86],[-143,6,86],[-28,-86,86]],
   deco:(s,C)=>{const y=-266;return R(-90,y-4,180,7,'#9aa3ad',3)+[[-74,'#ff8fa3','k'],[-48,'#4fa3e0','h'],[-22,'#f2d15c','k']].map(([x,c,t])=>
    CL(`M${x} ${y+3}v-6q0 -6 5 -6`,'#6c757d',2.5)+(t==='k'?P(`M${x-13} ${y+8}L${x} ${y+3}L${x+13} ${y+8}L${x+19} ${y+92}H${x-19}Z`,c):P(`M${x-15} ${y+8}L${x} ${y+3}L${x+15} ${y+8}V${y+70}H${x-15}Z`,c)+CL(`M${x} ${y+8}v58`,dk(c,.2),2))).join('')}},
  kommode:{body:[-98,-146,196,134],doorC:[-86,-136,172,34],drawers:[[-86,-136,86,-102,36]],knob:KNOB,inR:[-86,86,-128,-70],shelves:[[-97,-74,74]]},
  nachttisch:{body:[-44,-92,88,84],doorC:[-34,-82,68,30],drawers:[[-34,-82,34,-52,28]],knob:KNOBN,inR:[-34,34,-76,-36],shelves:[[-50,-26,26]]},
  spuele:{body:[-88,-110,176,108],doorC:[-80,-98,74,84],doors:[[-88,-108,0,-4,-1],[0,-108,88,-4,1]],inner:[-84,-106,84,-8],di:30,
   inR:[-80,80,-100,-6],shelves:[[-14,-74,74]],deco:()=>CL('M0 -106V-82q0 20 -20 20h-30','#9aa3ad',9)+CL('M0 -106V-82q0 20 -20 20h-30','#cfd6dd',4)},
  kuehl:{body:[-74,-290,148,284],fridge:1,inner:[-68,-284,68,-12],di:30,inR:[-66,66,-270,-8]}
 };
 function make(id,sp){
  const it=ITEM[id];if(!it||!it.svgL||it.cab)return;
  const C={body:rectFill(it.svg,...sp.body)||'#c99a6a'};C.door=sp.doorC?rectFill(it.svg,...sp.doorC)||C.body:C.body;
  const build=s=>{let b=sp.inner?inner(s,sp,C):'',f='';
   (sp.drawers||[]).forEach(d=>{const r=drawer(d,s,C,(a,c,y)=>sp.knob(it.svg,a,c,y));b+=r.b;f+=r.f});
   (sp.doors||[]).forEach(d=>{f+=door(d,sp,C)});return{b,f}};
  const a=build(1),l=build(-1);
  it.svgB=it.svg;it.svgF=it.svg;it.svgBL=it.svgL;it.svgFL=it.svgL;
  it.svgBo=it.svg+a.b;it.svgFo=a.f;it.svgo=it.svgBo+a.f;
  it.svgBLo=it.svgL+l.b;it.svgFLo=l.f;it.svgLo=it.svgBLo+l.f;
  Object.assign(it,{cab:1,inR:sp.inR,shelves:sp.shelves});
  FX.B[id]={k:'tog',def:false,snd:'door',snd2:'shut'};
 }
 ['schrank','kommode','nachttisch','spuele'].forEach(k=>(FAM[k]?FAM[k].ids:[k]).forEach(id=>make(id,SP[k])));
 /* Kühlschränke: oben Gefrierfach, unten Kühlfach; der große hat zwei Türen nebeneinander */
 (FAM.kuehlschrank?FAM.kuehlschrank.ids:['kuehlschrank']).forEach(id=>{
  const cut=id==='kuehl_retro'?-218:-184,two=id==='kuehl_silber',mid=f1((cut-12)/2);
  const sp=Object.assign({},SP.kuehl,two?{doors:[[-74,-290,0,-6,-1],[0,-290,74,-6,1]],boards:[[-196,-66,66],[-106,-66,66]],shelves:[[-205,-60,60],[-115,-60,60],[-22,-60,60]]}
   :{doors:[[-74,-290,74,cut,-1],[-74,cut,74,-6,-1]],boards:[[mid,-66,66]],shelves:[[cut-8,-60,60],[mid-9,-60,60],[-22,-60,60]],
    deco:()=>R(-68,cut-2,136,10,'#cfe3ea',3)+[-50,-10,30].map(x=>P(`M${x} -284l6 10l6 -10`,'#fff',`${N} opacity=".8"`)).join('')});
  make(id,sp);if(ITEM[id])ITEM[id].fridge=1});
 /* Offene Regale: immer offen, Bretter vorne drüber */
 const regal=id=>{const it=ITEM[id];if(!it||it.shelves)return;const c=rectFill(it.svg,-86,-268,172,266)||'#c99a6a',cd=rectFill(it.svg,-90,-12,180,12)||dk(c,.2);
  const f=[[-86,-268,14,266],[72,-268,14,266],[-72,-268,144,14],[-72,-184,144,12],[-72,-102,144,12],[-72,-20,144,18]].map(([x,y,w,h])=>R(x,y,w,h,c,0,N)).join('')
   +[[-254,-184],[-172,-102],[-90,-20]].map(([t,u])=>R(-72,t,144,u-t,'none',3)).join('')+R(-86,-268,172,266,'none',3)
   +R(-92,-280,184,14,cd,3)+R(-90,-12,180,12,cd,3);
  Object.assign(it,{svgB:it.svg,svgBL:it.svgL,svgF:f,svgFL:f,inR:[-72,72,-262,-22],shelves:[[-197,-66,66],[-115,-66,66],[-33,-66,66]]})};
 (FAM.regal?FAM.regal.ids:['regal']).forEach(regal);
 /* Wandbrett: oben drauf stellen */
 (FAM.wandregal?FAM.wandregal.ids:['wandregal']).forEach(id=>{const it=ITEM[id];if(it&&!it.shelves)Object.assign(it,{inR:[-110,110,-96,-26],shelves:[[-40,-104,104]]})});
 return{SP,make};
})();

/* ---------- Liegeplätze: [x, y der Kopfmitte, {l Art, dx Schräge, k Größe, a Drehung, b Decke}] ---------- */
const LIEG={
 bett:[[-84,-152,{l:'bett',dx:16,k:.78,a:-90,b:[-36,122,-206,-62]}]],
 kranken:[[-94,-164,{l:'bett',dx:16,k:.78,a:-90,b:[-46,140,-218,-94]}]],
 hoch:(o,u)=>[[-88,-134,{l:'bett',k:.6,a:-90,b:[-48,118,-170,-74],c:u}],[-88,-294,{l:'bett',k:.6,a:-90,b:[-48,118,-330,-234],c:o}]],
 wanne:[[78,-204,{l:'wanne',k:.68,a:14}]],
 liegestuhl:[[48,-128,{l:'liege',k:.62,a:55}]]};
const sk1=o=>CH[o.r].type==='robo'?'#8d99ae':chCfg(o).skin;
{const fam=(k,p)=>(FAM[k]?FAM[k].ids:[k]).forEach(id=>{if(ITEM[id]&&!SEAT[id])SEAT[id]=typeof p==='function'?p(ITEM[id]):p});
 fam('bett',LIEG.bett);fam('krankenbett',LIEG.kranken);fam('badewanne',LIEG.wanne);fam('liegestuhl',LIEG.liegestuhl);
 fam('hochbett',it=>LIEG.hoch(rectFill(it.svg,-60,-268,190,34)||'#e05a47',rectFill(it.svg,-60,-108,190,34)||'#4fa3e0'));
 ['@behandlung/Behandlungsliege','k:behandlung/Behandlungsliege'].forEach(id=>{if(ITEM[id])SEAT[id]=[[-190,-ITEM[id].h-20,{l:'liege',k:.9,a:-90}]]})}

/* ---------- Hilfen für app.js ---------- */
const TR={
 uid:()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6),
 /* Hand (Seite k = -1 / 1 im Bild der Figur) in Weltkoordinaten; beim Tragen ist sie höher */
 hand(c,z,k){const li=TR.liegt(c,scene());if(li)return{x:c.x+li.q.f*li.q.s*(k>0?92:46),y:c.y+34*li.q.s};return{x:c.x+c.f*c.s*z*70*k,y:c.y-160*z*c.s}},
 holdable:id=>{const it=ITEM[id];return!!it&&!it.cart&&!it.cab&&!it.shelves&&!it.hang&&!it.flat&&!SEAT[id]&&!it.till&&it.h<=190&&it.w<=180},
 grip:id=>{const it=ITEM[id];return it.grip??Math.round(it.h*.55)},
 /* Sitzplätze eines Möbels in Weltkoordinaten */
 seats:o=>{const v=itemVar(o)?-1:1;return(SEAT[o.r]||[]).map(([x,y,l],n)=>({n,l:l&&l.l,x:o.x+o.f*o.s*(x+(l&&l.dx||0)*v),y:o.y+y*o.s}))},
 /* Liegeplatz einer Figur (oder null, wenn sie steht oder sitzt) */
 liegt(o,sc){if(!o.sit||o.k!=='c')return null;const q=sc.find(p=>p.id===o.sit),p=q&&SEAT[q.r]&&SEAT[q.r][o.seat||0];return p&&p[2]?Object.assign({x:p[0],y:p[1],q},p[2]):null},
 /* Figur hingelegt: Der Nullpunkt ist die Kopfmitte. a = Drehung, k = Größe, b = Decke [x1,x2,oben,unten] im Maß des Möbels */
 liegBild(o,li,svg,z){
  const r=li.q.s/o.s,K=li.k*r*Math.min(z,.95)/.9/z,hy=(CH[o.r].type==='robo'?252:286)*z,v=itemVar(li.q)?-1:1,x0=li.x+(li.dx||0)*v,y0=li.y;
  let s=`<g transform="rotate(${li.a}) scale(${K.toFixed(3)}) translate(0 ${hy.toFixed(0)})">${svg}</g>`,t='';
  if(li.b){const[a,b,y1,y2]=li.b,x1=a+(li.dx||0)*v-x0,x2=b-x0,u=y1-y0,w=y2-y0,it=ITEM[li.q.r],c=li.c||(it.svgF||'').match(/fill="(#[0-9a-f]{3,6})"/i)?.[1]||'#7fb8e6',pat=li.c?'':(it.svgF||'').match(/url\(#pat-\w+\)/)?.[0],
    d=`M${f1(x1)} ${w}L${f1(x1-6)} ${f1(u+26)}Q${f1(x1)} ${u} ${f1(x1+34)} ${u-4}Q${f1(x1+80)} ${u-6} ${f1((x1+x2)/2+30)} ${u+14}T${f1(x2-14)} ${u+26}Q${f1(x2)} ${u+30} ${f1(x2)} ${u+52}V${w}${waveL(x2-x1)}Z`,
    e=x1+26;
   const sk=chCfg(o),hc=sk.type==='robo'?'#5c677d':sk.skin;
   t=P(d,c)+(pat?P(d,pat,N):'')+P(`M${f1(x1)} ${w}L${f1(x1-6)} ${f1(u+26)}Q${f1(x1)} ${u} ${f1(e)} ${f1(u-4)}Q${f1(e-12)} ${f1((u+w)/2)} ${f1(e)} ${w+3}Q${f1((x1+e)/2)} ${w+9} ${f1(x1)} ${w}Z`,'#fff')
    +CL(`M${f1(x1+80)} ${f1(u+34)}Q${f1(x1+92)} ${f1((u+w)/2+8)} ${f1(x1+82)} ${w-10}M${f1(x2-34)} ${f1(u+52)}q8 18 0 34`,dk(c,.2),2.5)
    +[.36,.72].map(q=>C(f1(x1+8),f1(u+(w-u)*q),f1(11*Math.min(z,1)/.9),hc)).join('')}
  if(li.l==='wanne')t=[[-52,34,20],[-22,46,24],[14,50,25],[48,38,21],[-70,18,13],[66,16,14]].map(([x,y,q])=>C(x,y,q,'#eef9ff')).join('')+C(-26,-58,13,'#eef9ff')+C(-6,-68,16,'#eef9ff')+C(14,-60,12,'#eef9ff')
   +[0,1].map(q=>P(`M${-172+q*26} 48q-3 -26 9 -28q12 0 10 28Z`,sk1(o))+[0,1,2].map(m=>C(-169+q*26+m*6,20-(m===1?3:0),4.4,sk1(o))).join('')).join('')+[[-186,48,17],[-158,54,18],[-128,48,17]].map(([x,y,q])=>C(x,y,q,'#eef9ff')).join('');
  if(li.l!=='wanne')t+=`<g class="zz" pointer-events="none" transform="scale(${o.f*li.q.f<0?-1:1} 1)">${[0,1,2].map(n=>`<text class="n" x="${10+n*14}" y="${-66-n*6}" font-family="Fredoka,sans-serif" font-weight="700" font-size="${34+n*8}" fill="#5a78c8" style="animation-delay:${(n*1.1).toFixed(1)}s">z</text>`).join('')}</g>`;
  return s+(t&&(li.l==='wanne'||li.b)?`<g transform="scale(${r.toFixed(3)})">${t}</g>`:t)},
 /* Figur sitzt: die Oberschenkel liegen so weit über den Füßen */
 SITY:92
};
