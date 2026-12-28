/* Spiele 3: Geschicklichkeit. Alles läuft über arena() und loop() aus spiele2.js. */
const ob=id=>ic(id,70);
/* Obst fangen */
function gFangen(l){const goal=[12,20,30][l],lim=[45,50,55][l],v0=[150,210,280][l],every=[1100,850,620][l],good=['apfel','banane','birne','w_orange','w_erdbeeren','karotte','trauben','w_ananas'],bad=['w_turnschuh','socke','papier','ball_fussball'];
 const A=arena('fangen',l,{bg:'#cdeffb',msg:l?'Fang das Obst, aber keine Schuhe und Socken!':'Schieb den Korb mit dem Finger und fang das Obst.'});A.B.innerHTML=R(-10,420,820,60,'#8fd17a');
 const k=addG(A.M,P('M-62 -40H62L48 22H-48Z','#d9a15a')+CL('M-54 -18H54M-50 2H50','#a86f34',4)+R(-68,-52,136,16,'#c08a48',7),400,410);let x=400,tx=400,its=[],n=0,h=3;const show=()=>setN(`${n} / ${goal} · ${hearts(h)}`);show();
 A.a.addEventListener('pointerdown',e=>tx=A.at(e).x);A.a.addEventListener('pointermove',e=>tx=A.at(e).x);keys(q=>{if(q==='l')tx=Math.max(60,x-150);if(q==='r')tx=Math.min(740,x+150)});
 const mk=()=>{const b=Math.random()<[0,.22,.3][l],id=rnd1(b?bad:good),X=ri(60,740);its.push({g:addG(A.M,ob(id),X,-40),x:X,y:-40,b,v:v0*(.85+Math.random()*.4),r:0})};mk();each(mk,every);
 loop(d=>{x+=(Math.max(60,Math.min(740,tx))-x)*Math.min(1,d*14);mvG(k,x,410);its=its.filter(o=>{o.y+=o.v*d;o.r+=60*d;mvG(o.g,o.x,o.y,1,o.b?o.r:0);
  if(o.y>360&&o.y<415&&Math.abs(o.x-x)<74){o.g.remove();if(o.b){h--;snd('bad');say('Igitt, das gehört nicht in den Korb!')}else{n++;snd('pop')}show();if(n>=goal)finish(true,`${goal} Früchte gefangen!`);else if(h<=0)finish(false,`${n} von ${goal} Früchten gefangen.`);return false}
  if(o.y>470){o.g.remove();return false}return true})});
 G.bot=()=>{const o=its.filter(q=>!q.b&&q.y<400).sort((a,b)=>b.y-a.y)[0],b=its.find(q=>q.b&&q.y>250&&q.y<420);if(o)tx=o.x;if(b&&Math.abs(b.x-tx)<90)tx=b.x+(b.x>400?-150:150)};
 gTimer(lim,()=>finish(false,`Die Zeit ist um. ${n} von ${goal} gefangen.`))}
/* Maulwurf */
const MOLE=E(0,20,46,56,'#7a5a48')+E(0,30,30,34,'#a98672',N)+E(0,-2,13,10,'#ff9fb8')+C(-17,-14,5,'#2b1d1a',N)+C(17,-14,5,'#2b1d1a',N)+CL('M-12 12Q0 22 12 12','#3b2622',4)+R(-7,15,14,11,'#fff',2);
function gMaulwurf(l){const goal=[14,22,32][l],lim=45,up=[1500,1050,800][l],every=[1000,720,540][l],P0=[];for(let r=0;r<3;r++)for(let c=0;c<4;c++)P0.push([110+c*193,130+r*135]);
 const A=arena('maulwurf',l,{h:460,bg:'#8fd17a',msg:l===2?'Tipp die Maulwürfe an, aber nicht die Häschen!':'Tipp die Maulwürfe an, bevor sie wieder verschwinden.'});
 A.B.innerHTML=P0.map(([x,y],i)=>`<clipPath id="mw${i}"><path d="M${x-80} ${y-130}h160V${y+8}Q${x} ${y+46} ${x-80} ${y+8}Z"/></clipPath>${E(x,y+8,78,24,'#5b3f2e')}<g clip-path="url(#mw${i})"><g class="mw" data-i="${i}"></g></g>${P(`M${x-78} ${y+8}Q${x} ${y+52} ${x+78} ${y+8}Q${x+70} ${y+44} ${x} ${y+44}Q${x-70} ${y+44} ${x-78} ${y+8}Z`,'#a5714b')}`).join('');
 const el=[...A.B.querySelectorAll('.mw')],st=P0.map(()=>null);let n=0;const show=()=>setN(`${n} / ${goal}`);show();
 const pop=()=>{const f=st.map((s,i)=>s?-1:i).filter(i=>i>=0);if(!f.length)return;const i=rnd1(f),b=l===2&&Math.random()<.24;st[i]={b,t:up/1000,h:0};el[i].innerHTML=b?ic('hase',120):MOLE};pop();each(pop,every);
 const hit=i=>{const s=st[i];if(!s||s.x)return;s.x=1;s.t=0;if(s.b){n=Math.max(0,n-2);snd('bad');say('Ups, das war ein Häschen!')}else{n++;snd('pop')}show();if(n>=goal)finish(true,`${goal} Maulwürfe erwischt!`)};
 A.a.addEventListener('pointerdown',e=>{const p=A.at(e);const i=P0.findIndex(([x,y])=>Math.abs(p.x-x)<82&&p.y>y-100&&p.y<y+40);if(i>=0)hit(i)});
 loop(d=>st.forEach((s,i)=>{const[x,y]=P0[i];if(!s){el[i].setAttribute('transform','translate(0 900)');return}s.t-=d;s.h+=((s.t>0?1:-.2)-s.h)*Math.min(1,d*12);mvG(el[i],x,y+80-s.h*88);if(s.t<=0&&s.h<.05)st[i]=null}));
 G.bot=()=>{const i=st.findIndex(s=>s&&!s.b&&!s.x&&s.h>.5);if(i>=0)hit(i)};gTimer(lim,()=>finish(n>=goal,`${n} von ${goal} erwischt.`))}
/* Hüpf-Rennen */
function gHuepf(l){const goal=[20,30,45][l],v0=[270,330,390][l],obs=[['pylone',62],['w_schuhkarton',58],['kaktus',74],['ball_fussball',56],['muelleimer',76]];
 const A=arena('huepf',l,{h:400,bg:'#bfe6f7',left:'0 m',msg:'Tippen zum Springen! Lange drücken springt höher.'});
 A.B.innerHTML=C(680,70,34,'#ffd23f')+`<g id="hB">${[0,300,620,900].map((x,i)=>cloud(x+60,90+i%2*46,.7)).join('')}</g>${R(-10,330,820,90,'#8fd17a')}<g id="hG">${Array.from({length:12},(_,i)=>CL(`M${i*90} 352l10 -12l10 12`,'#5fae4f',4)).join('')}</g>`;
 const c=addG(A.M,`<g transform="scale(-1 1)">${ic('katze',92)}</g>`,150,290);let y=0,v=0,hold=0,air=0,os=[],m=0,nx=1.4,h=3,inv=0;const jump=()=>{hold=1;if(!air){v=560;air=1;snd('flip')}};
 A.a.addEventListener('pointerdown',jump);A.a.addEventListener('pointerup',()=>hold=0);A.a.addEventListener('pointerleave',()=>hold=0);keys(k=>{if(k==='u'||k==='s'){jump();setTimeout(()=>hold=0,160)}});
 loop(d=>{const sp=v0*(1+m/goal*.25);m+=d*1;$('hz').textContent=`Zeit: ${Math.max(0,Math.ceil(goal-m))}`;setN(hearts(h));v-=(hold&&v>0?1050:1750)*d;y=Math.max(0,y+v*d);if(y===0){air=0;v=0}inv-=d;mvG(c,150,290-y,1,air?-v*.025:Math.sin(m*16)*3);c.style.opacity=inv>0&&Math.floor(inv*10)%2?.35:1;
  $('hG').setAttribute('transform',`translate(${-(m*sp%90)} 0)`);$('hB').setAttribute('transform',`translate(${-(m*30%300)} 0)`);
  nx-=d;if(nx<=0&&m<goal-1.6){const[id,z]=rnd1(obs);os.push({g:addG(A.M,ic(id,z),860,336-z*.5),x:860,z,id});nx=[1.7,1.35,1.1][l]+Math.random()*.7}
  os=os.filter(o=>{o.x-=sp*d;mvG(o.g,o.x,336-o.z*.5);if(inv<=0&&Math.abs(o.x-150)<o.z*.36+20&&y<o.z*.72){h--;inv=1.3;snd('bad');if(h<=0){finish(false,`Fast! Nur noch ${Math.ceil(goal-m)} Sekunden.`);return false}}if(o.x<-60){o.g.remove();return false}return true});
  if(G&&m>=goal)finish(true,'Im Ziel! Super gesprungen.')});
 G.bot=()=>{const o=os.find(q=>q.x>140);if(o&&o.x-150<130){jump();setTimeout(()=>hold=0,200)}}}
/* Papierflieger */
function gFlieger(l){const goal=[6,12,20][l],gap=[210,180,155][l],v0=[165,195,225][l],A=arena('flieger',l,{bg:'#a9dcf5',msg:'Tippen lässt den Flieger steigen. Flieg durch die Lücken!'});
 A.B.innerHTML=[60,330,610].map((x,i)=>cloud(x+60,80+i*70%200,.8)).join('')+R(-10,440,820,30,'#8fd17a');const f=addG(A.M,P('M-34 -4L36 -20L-6 22L-10 6Z','#fff')+P('M-10 6L36 -20L-18 0Z','#dbe7f0'),180,200);
 let y=200,v=0,ps=[],nx=0,n=0,h=3,inv=1.5;const flap=()=>{v=-265;snd('flip')},show=()=>setN(`${n} / ${goal} · ${hearts(h)}`);show();A.a.addEventListener('pointerdown',flap);keys(k=>{if(k==='u'||k==='s')flap()});
 loop(d=>{v+=640*d;y+=v*d;if(y<20){y=20;v=0}if(y>425){y=425;v=-240;if(inv<=0){h--;inv=1.6;snd('bad');show()}}inv-=d;mvG(f,180,y,1,Math.max(-24,Math.min(34,v*.08)));f.style.opacity=inv>0&&Math.floor(inv*8)%2?.4:1;
  nx-=d;if(nx<=0){const t=ri(50,420-gap-40),g=addG(A.M,R(-38,-20,76,t+20,'#69c37b',12)+R(-46,t-22,92,24,'#4f9a58',8)+R(-38,t+gap,76,460-t-gap,'#69c37b',12)+R(-46,t+gap-2,92,24,'#4f9a58',8),860,0);ps.push({g,x:860,t});nx=[2.5,2.05,1.7][l]}
  ps=ps.filter(p=>{p.x-=v0*d;mvG(p.g,p.x,0);if(inv<=0&&Math.abs(p.x-180)<62&&(y<p.t+12||y>p.t+gap-12)){h--;inv=1.6;snd('bad');show()}if(!p.k&&p.x<110){p.k=1;n++;snd('pop');show()}if(p.x<-70){p.g.remove();return false}return true});
  if(n>=goal)finish(true,`Durch ${goal} Lücken geflogen!`);else if(h<=0)finish(false,`${n} von ${goal} Lücken geschafft.`)});
 G.bot=()=>{const p=ps.find(q=>q.x>110),t=p?p.t+gap*.62:240;if(y>t&&v>-40)flap()}}
/* Hungrige Schlange */
function gSchlange(l){const W=16,H=9,z=50,goal=[6,12,20][l],sp=[300,220,165][l],A=arena('schlange',l,{h:450,bg:'#a8dd8b',msg:'Wisch in eine Richtung. Friss das Obst, aber nicht dich selbst!'});$('gm').insertAdjacentHTML('beforebegin',pad4());
 let s='';for(let y=0;y<H;y++)for(let x=0;x<W;x++)if((x+y)%2)s+=`<rect class="n" x="${x*z}" y="${y*z}" width="${z}" height="${z}" fill="#9ad47c"/>`;A.B.innerHTML=s;
 let b=[[5,4],[4,4],[3,4]],dir=[1,0],q=[],f=null,n=0,dead=0;const D={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]},fr=['apfel','w_erdbeeren','birne','w_orange','muffin'],fg=addG(A.M,''),sg=addG(A.M,'');
 const food=()=>{do f=[ri(0,W-1),ri(0,H-1)];while(b.some(p=>p[0]===f[0]&&p[1]===f[1]));fg.innerHTML=ic(rnd1(fr),46);mvG(fg,f[0]*z+25,f[1]*z+25)};
 const draw=()=>{const p=b.map(([x,y])=>`${x*z+25} ${y*z+25}`).join('L'),[hx,hy]=[b[0][0]*z+25,b[0][1]*z+25],[a,c]=dir;sg.innerHTML=LIMB('M'+p,'#5a8fe0',30)+C(hx,hy,22,'#4a7fd4')+[-1,1].map(k=>C(hx+a*7-c*9*k,hy+c*7+a*9*k,6.5,'#fff',N)+C(hx+a*9-c*9*k,hy+c*9+a*9*k,3,'#2b1d1a',N)).join('');setN(`${n} / ${goal}`)};
 dirs(A.a,k=>{const d=D[k],l_=q.length?q[q.length-1]:dir;if(d[0]===-l_[0]&&d[1]===-l_[1])return;if(q.length<2)q.push(d)});
 const free=(x,y)=>x>=0&&y>=0&&x<W&&y<H&&!b.slice(0,-1).some(p=>p[0]===x&&p[1]===y);food();draw();
 each(()=>{if(dead)return;if(q.length)dir=q.shift();const h=[b[0][0]+dir[0],b[0][1]+dir[1]];if(!free(...h)){dead=1;snd('bad');later(()=>finish(false,`Autsch! ${n} von ${goal} gefressen.`),500);return}b.unshift(h);if(h[0]===f[0]&&h[1]===f[1]){n++;snd('pop');if(n>=goal){dead=1;draw();later(()=>finish(true,`${goal} Leckerbissen gefressen!`),350);return}food()}else b.pop();draw()},sp);
 G.bot=()=>{const k=Object.values(D).filter(d=>!(d[0]===-dir[0]&&d[1]===-dir[1])&&free(b[0][0]+d[0],b[0][1]+d[1])).map(d=>[d,Math.abs(b[0][0]+d[0]-f[0])+Math.abs(b[0][1]+d[1]-f[1])-Object.values(D).filter(e=>free(b[0][0]+d[0]+e[0],b[0][1]+d[1]+e[1])).length*.4]).sort((x,y)=>x[1]-y[1])[0];if(k)q=[k[0]]}}
/* Ziegel-Ball */
function gZiegel(l){const rows=[3,4,6][l],cols=8,v0=[300,360,430][l],pw=[150,125,105][l],A=arena('ziegel',l,{h:500,bg:'#27406b',msg:'Schieb das Brett und triff alle Steine.'}),co=['#e8604c','#f2a65a','#ffd23f','#69c37b','#4fa3e0','#b197fc'];
 let br=[];for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=22+c*95,y=40+r*34;br.push({x,y,g:addG(A.M,R(0,0,90,28,co[r],8)+R(6,5,40,5,'#fff',2,gl),x,y)})}const all=br.length;
 const pg=addG(A.M,R(-pw/2,0,pw,20,'#fff8ec',10)),bg=addG(A.M,C(0,0,13,'#ff8fa3')+C(-4,-4,4,'#fff',N));let px=400,tx=400,x=400,y=420,vx=0,vy=0,on=0,h=3;const show=()=>setN(`${all-br.length} / ${all} · ${hearts(h)}`);show();
 const go=()=>{if(!on){on=1;const a=(Math.random()*.6-.3);vx=v0*Math.sin(a);vy=-v0*Math.cos(a)}};A.a.addEventListener('pointerdown',e=>{tx=A.at(e).x;go()});A.a.addEventListener('pointermove',e=>tx=A.at(e).x);keys(k=>{if(k==='l')tx=px-140;if(k==='r')tx=px+140;go()});
 loop(d=>{px+=(Math.max(pw/2,Math.min(800-pw/2,tx))-px)*Math.min(1,d*16);mvG(pg,px,455);if(!on){x=px;y=441}else for(let s=0;s<3;s++){const e=d/3;x+=vx*e;y+=vy*e;if(x<13){x=13;vx=Math.abs(vx)}if(x>787){x=787;vx=-Math.abs(vx)}if(y<13){y=13;vy=Math.abs(vy)}
   if(vy>0&&y>441&&y<470&&Math.abs(x-px)<pw/2+10){const a=(x-px)/(pw/2)*1.05;vx=v0*Math.sin(a);vy=-v0*Math.cos(a);y=441;snd('flip')}
   const i=br.findIndex(b=>x>b.x-11&&x<b.x+101&&y>b.y-11&&y<b.y+39);if(i>=0){const b=br[i];if(x>b.x-2&&x<b.x+92)vy=y>b.y+14?Math.abs(vy):-Math.abs(vy);else vx=x>b.x+45?Math.abs(vx):-Math.abs(vx);b.g.remove();br.splice(i,1);snd('pop');show()}
   if(y>520){h--;on=0;snd('bad');show();break}}
  mvG(bg,x,y);if(!br.length)finish(true,'Alle Steine getroffen!');else if(h<=0)finish(false,`${all-br.length} von ${all} Steinen getroffen.`)});
 G.bot=()=>{const t=br[0];tx=x-(vy>0&&t?Math.max(-.7,Math.min(.7,(t.x+45-x)/420))*pw/2:0);go()}}
/* Auto-Slalom */
function gRennen(l){const T=[25,35,45][l],v0=[250,330,385][l],need=[5,9,14][l],LX=[230,400,570],A=arena('rennen',l,{h:500,bg:'#8fd17a',msg:'Tipp links oder rechts, um auszuweichen. Sammle Sterne!'});
 A.B.innerHTML=R(140,-20,520,540,'#6b7280')+`<g id="rL">${Array.from({length:8},(_,i)=>R(309,i*80-80,12,42,'#fff',4,N)+R(479,i*80-80,12,42,'#fff',4,N)).join('')}</g><g id="rT">${Array.from({length:6},(_,i)=>`<g transform="translate(${i%2?725:70} ${i*180-180})">${ic(i%3?'baum':'tanne',100)}</g>`).join('')}</g>`;
 const top=c=>R(-34,-58,68,116,c,22)+R(-25,-28,50,24,'#cfeaf7',7)+R(-25,24,50,18,'#cfeaf7',6)+R(-22,-6,44,30,lt(c,.25),6,N)+C(-20,-52,6,'#fff3b0')+C(20,-52,6,'#fff3b0');
 const car=addG(A.M,top('#e8604c'));let ln=1,x=400,t=0,os=[],nx=.8,n=0,h=3,inv=0;const show=()=>setN(`★ ${n} / ${need} · ${hearts(h)}`);show();const go=k=>{ln=Math.max(0,Math.min(2,ln+k));snd('flip')};A.a.addEventListener('pointerdown',e=>go(A.at(e).x<x?-1:1));keys(k=>{if(k==='l')go(-1);if(k==='r')go(1)});
 loop(d=>{t+=d;inv-=d;const v=v0*(1+t/T*.3);$('hz').textContent='Zeit: '+Math.max(0,Math.ceil(T-t));x+=(LX[ln]-x)*Math.min(1,d*13);mvG(car,x,410,1,(LX[ln]-x)*.12);car.style.opacity=inv>0&&Math.floor(inv*10)%2?.4:1;$('rL').setAttribute('transform',`translate(0 ${t*v%80})`);$('rT').setAttribute('transform',`translate(0 ${t*v%360})`);
  nx-=d;if(nx<=0){const s=shuffle([0,1,2]);os.push({y:-80,l:s[0],k:0,g:addG(A.M,Math.random()<.6?top(rnd1(['#4fa3e0','#69c37b','#b197fc','#ffd23f'])):ic('pylone',80))});if(l===2&&Math.random()<.3)os.push({y:-80,l:s[2],k:0,g:addG(A.M,ic('pylone',80))});if(Math.random()<.8)os.push({y:-80,l:s[1],k:1,g:addG(A.M,P(STAR(0,0,30),'#ffd23f'))});nx=[1.35,1.05,.85][l]}
  os=os.filter(o=>{o.y+=v*d;mvG(o.g,LX[o.l],o.y);if(Math.abs(o.y-410)<(o.k?70:88)&&Math.abs(LX[o.l]-x)<62){if(o.k){n++;snd('coin');show();o.g.remove();return false}if(inv<=0){h--;inv=1.4;snd('bad');show()}}if(o.y>600){o.g.remove();return false}return true});
  if(h<=0)finish(false,'Das war ein Zusammenstoß zu viel.');else if(t>=T)finish(n>=need,`${n} Sterne gesammelt. Ziel waren ${need}.`)});
 G.bot=()=>{const near=os.filter(o=>!o.k&&o.y<500).sort((a,b)=>b.y-a.y)[0],row=near?os.filter(o=>!o.k&&Math.abs(o.y-near.y)<60).map(o=>o.l):[],st=os.filter(o=>o.k&&o.y<470&&(!near||o.y>near.y-60)).sort((a,b)=>b.y-a.y)[0],fr=[0,1,2].filter(k=>!row.includes(k)),c=st&&fr.includes(st.l)?st.l:fr.includes(ln)?ln:fr[0];if(c!==ln)go(Math.sign(c-ln))}}
/* Zahlen-Ballons */
function gBallon(l){const goal=[10,12,15][l],lim=[60,60,70][l],co=['#e8604c','#4fa3e0','#ffd23f','#69c37b','#b197fc','#ff8fa3'],A=arena('ballon',l,{bg:'#cdeffb',msg:['Platze die Ballons der Reihe nach: 1, 2, 3 …','Nur gerade Zahlen! Also 2, 4, 6, 8 …','Nur Zahlen aus der Dreierreihe! 3, 6, 9 …'][l]});let bs=[],n=0,h=3;const show=()=>setN(`${n} / ${goal} · ${hearts(h)}`);show();
 const ok=v=>l===0?v===n+1:l===1?v%2===0:v%3===0;
 const mk=()=>{let v;if(l===0){const on=bs.some(b=>b.v===n+1);v=!on?n+1:Math.min(goal,n+ri(2,5));if(bs.some(b=>b.v===v))return}else{v=ri(1,l===1?20:30);if(Math.random()<.5)v=l===1?ri(1,10)*2:ri(1,10)*3}
  const x=ri(60,740);if(bs.some(b=>b.y>340&&Math.abs(b.x-x)<90))return;bs.push({x,y:520,v,s:Math.random()*6,g:addG(A.M,CL('M0 48q8 20 0 40','#8b95a1',2.5)+P('M-7 50L0 40L7 50Z',co[v%6])+E(0,0,38,46,co[v%6])+E(-13,-17,8,12,'#fff',HL)+`<text class="n" y="11" text-anchor="middle" font-size="32" font-weight="700" fill="#2b1d1a">${v}</text>`)})};mk();each(mk,[750,600,520][l]);
 const hit=b=>{b.g.remove();bs.splice(bs.indexOf(b),1);if(ok(b.v)){n++;snd('pop');show();if(n>=goal)finish(true,'Alle richtigen Ballons geplatzt!')}else{h--;snd('bad');show();say(l===0?`Jetzt kommt die ${n+1}.`:l===1?`${b.v} ist ungerade.`:`${b.v} gehört nicht zur Dreierreihe.`);if(h<=0)finish(false,`${n} von ${goal} richtig.`)}};
 A.a.addEventListener('pointerdown',e=>{const p=A.at(e),b=[...bs].reverse().find(q=>Math.hypot(q.x-p.x,(q.y-p.y)*.85)<48);if(b)hit(b)});
 loop(d=>{bs=bs.filter(b=>{b.y-=[62,75,90][l]*d;b.s+=d;mvG(b.g,b.x+Math.sin(b.s*1.6)*10,b.y);if(b.y<-60){b.g.remove();return false}return true})});G.bot=()=>{const b=bs.find(q=>ok(q.v)&&q.y<440);if(b)hit(b)};gTimer(lim,()=>finish(false,`Die Zeit ist um. ${n} von ${goal}.`))}
/* Angeln */
const FI=c=>P('M26 0L48 -18V18Z',dk(c,.15))+E(0,0,34,20,c)+P('M-4 -18Q8 -32 16 -16Z',dk(c,.1))+C(-18,-5,5,'#fff',N)+C(-19,-5,2.6,'#2b1d1a',N)+CL('M-6 -8Q0 0 -6 8',dk(c,.25),3);
function gAngeln(l){const goal=[6,9,12][l],lim=[70,75,80][l],co=['#f2853d','#4fa3e0','#69c37b','#ff8fa3','#b197fc'],nm=['orange','blaue','grüne','rosa','lila'],A=arena('angeln',l,{h:480,bg:'#cdeffb',msg:''});
 A.B.innerHTML=R(-10,120,820,370,'#58b4dc',0,N)+CL('M0 120q25 -14 50 0'+'t50 0'.repeat(16),'#fff',5)+P('M-10 480Q200 440 420 470T820 450V500H-10Z','#e8cf98')+[90,330,640].map(x=>CL(`M${x} 470q-14 -30 0 -60q12 -26 0 -46`,'#3f9d6b',7)).join('')+P('M300 98H500L470 140H330Z','#a5683f')+`<g transform="translate(400 66)">${ic('katze',80)}</g>`;
 const ln=addG(A.M,''),hk=addG(A.M,CL('M0 -10V6q0 10 -9 10q-8 0 -8 -8','#5a6472',5));let fs=[],dn=0,y=120,got=null,n=0,want=ri(0,4),hx=470;
 const ask=()=>{if(l){const c=fs.filter(f=>!f.b).map(f=>f.c);want=c.length?rnd1(c):ri(0,4);say(`Fang jetzt einen ${['orangen','blauen','grünen','rosa','lila'][want]} Fisch!`)}else say('Tippen lässt den Haken runter. Fang die Fische!');setN(`${n} / ${goal}`)};
 const mk=()=>{if(fs.length>7)return;const b=l&&Math.random()<.2,d=Math.random()<.5?1:-1,c=ri(0,4);fs.push({x:d>0?-60:860,y:ri(190,430),d,b,c,v:[70,100,140][l]*(.7+Math.random()*.7),g:addG(A.M,b?ic('w_stiefel',62):FI(co[c]))})};for(let i=0;i<5;i++){mk();fs[fs.length-1].x=ri(60,740)}each(mk,900);ask();
 const drop=()=>{if(!dn&&!got){dn=1;snd('flip')}else if(dn===1)dn=-1};A.a.addEventListener('pointerdown',e=>{if(!dn&&!got)hx=Math.max(60,Math.min(740,A.at(e).x));drop()});keys(k=>{if(k==='l'&&!dn)hx-=50;if(k==='r'&&!dn)hx+=50;if(k==='d'||k==='s')drop()});
 loop(d=>{if(dn>0){y+=330*d;if(y>445)dn=-1}else if(dn<0){y-=380*d;if(y<=120){y=120;dn=0;if(got){const f=got;got=null;f.g.remove();if(f.b){snd('bad');say('Ein alter Stiefel!')}else if(l&&f.c!==want){snd('bad');say('Falsche Farbe, der darf weiterschwimmen.')}else{n++;snd('coin');if(n>=goal){setN(`${n} / ${goal}`);finish(true,`${goal} Fische geangelt!`);return}ask()}}}}
  ln.innerHTML=CL(`M470 58L${hx} 70V${y-10}`,'#5a6472',2.5);mvG(hk,hx,y);fs=fs.filter(f=>{f.x+=f.v*f.d*d;mvG(f.g,f.x,f.y);f.g.firstElementChild&&f.g.setAttribute('transform',`translate(${f.x.toFixed(1)} ${f.y}) scale(${-f.d} 1)`);if(!got&&dn&&Math.abs(f.x-hx)<34&&Math.abs(f.y-y)<24){got=f;dn=-1;return false}if(f.x<-90||f.x>890){f.g.remove();return false}return true});if(got)got.g.setAttribute('transform',`translate(${hx} ${y+22}) rotate(90)`)});
 G.bot=()=>{if(dn||got)return;const f=fs.map(f=>[f,(f.y-120)/330]).find(([f,t])=>!f.b&&(!l||f.c===want)&&f.x+f.v*f.d*t>70&&f.x+f.v*f.d*t<730);if(f){hx=f[0].x+f[0].v*f[0].d*f[1];drop()}};gTimer(lim,()=>finish(false,`Die Zeit ist um. ${n} von ${goal} Fischen.`))}
/* Turm stapeln */
function gTurm(l){const goal=[8,13,18][l],v0=[210,290,370][l],H=36,A=arena('turm',l,{h:500,bg:'#cdeffb',msg:'Tippen setzt das Teil ab. Je genauer, desto besser!'}),co=['#e8604c','#f2a65a','#ffd23f','#69c37b','#4fa3e0','#b197fc','#ff8fa3'],W=addG(A.M,R(-400,440,1600,90,'#8fd17a'));
 const box=(x,w,k,y)=>addG(W,R(0,0,w,H,co[k%7],6)+R(6,6,Math.max(4,w-12),6,'#fff',3,gl),x,y);let st=[{x:290,w:220}],n=0,x=0,d_=1,cam=0,end=0;box(290,220,6,440-H);let cur=box(0,220,0,440-2*H);
 const drop=()=>{if(end)return;const p=st[st.length-1],a=Math.max(x,p.x),b=Math.min(x+p.w,p.x+p.w);if(b-a<6){end=1;snd('bad');cur.style.transition='transform .6s';mvG(cur,x,900);later(()=>finish(false,`Dein Turm hat ${n} von ${goal} Stockwerken.`),700);return}
  let xa=a,w=b-a;const y=440-(n+2)*H;if(p.w-w<9){xa=p.x;w=p.w;say('Perfekt!');snd('coin')}else{say('');snd('pop')}cur.remove();box(xa,w,n,y);st.push({x:xa,w});n++;setN(`${n} / ${goal}`);if(n>=goal){end=1;later(()=>finish(true,`Ein Turm mit ${goal} Stockwerken!`),500);return}d_=n%2?-1:1;x=n%2?800-w:0;cur=box(x,w,n,440-(n+2)*H)};
 A.a.addEventListener('pointerdown',drop);keys(k=>{if(k==='s'||k==='d')drop()});setN(`0 / ${goal}`);
 loop(d=>{const w=st[st.length-1].w;if(!end){x+=v0*(1+n/goal*.35)*d_*d;if(x<0){x=0;d_=1}if(x>800-w){x=800-w;d_=-1}mvG(cur,x,440-(n+2)*H)}cam+=(Math.max(0,(n-6)*H)-cam)*Math.min(1,d*5);mvG(W,0,cam)});G.bot=()=>{const p=st[st.length-1];if(Math.abs(x-p.x)<10)drop()}}
/* Tanz-Pfeile */
function gTanz(l){const N_=[20,34,50][l],need=[14,26,40][l],v=[190,250,310][l],bt=[.75,.55,.42][l],LX=[190,330,470,610],K=['l','d','u','r'],co=['#e8604c','#4fa3e0','#69c37b','#ffd23f'],rt=[180,90,-90,0],A=arena('tanz',l,{h:440,bg:'#3a2a5e',msg:'Tipp die Spur an, wenn der Pfeil auf dem Kreis ist.'});
 const ar=(k,c)=>`<g transform="rotate(${rt[k]})">${P('M34 0L2 -30V-13H-30V13H2V30Z',c)}</g>`;A.B.innerHTML=LX.map((x,k)=>`<rect class="n" x="${x-62}" y="0" width="124" height="440" fill="${co[k]}" opacity=".13"/><g class="tz" transform="translate(${x} 370)">${C(0,0,46,'#fff','opacity=".25"')}${ar(k,'#8f7fb8')}</g>`).join('');
 const lt_=[...A.B.querySelectorAll('.tz')],F=[392,440,523,659];let t=-1.5,i=0,ns=[],ok=0,done=0;const show=()=>setN(`${ok} / ${need}`);show();
 const hit=k=>{const o=ns.filter(q=>q.k===k&&!q.x).sort((a,b)=>b.y-a.y)[0];lt_[k].classList.add('on');setTimeout(()=>lt_[k]?.classList.remove('on'),130);if(o&&Math.abs(o.y-370)<58){o.x=1;o.g.remove();ok++;done++;gTone(F[k],.25);say(Math.abs(o.y-370)<22?'Perfekt!':'Gut!');show()}else{say('Daneben!')}};
 A.a.addEventListener('pointerdown',e=>{const x=A.at(e).x;hit(LX.reduce((b,q,k)=>Math.abs(q-x)<Math.abs(LX[b]-x)?k:b,0))});keys(q=>{const k=K.indexOf(q);if(k>=0)hit(k)});
 loop(d=>{t+=d;while(i<N_&&t>i*bt){const k=ri(0,3);ns.push({k,y:-50,g:addG(A.M,ar(k,co[k]))});i++;if(l===2&&i%8===0&&i<N_){const k2=(k+ri(1,3))%4;ns.push({k:k2,y:-50,g:addG(A.M,ar(k2,co[k2]))});i++}}ns=ns.filter(o=>{if(o.x)return false;o.y+=v*d;mvG(o.g,LX[o.k],o.y);if(o.y>445){o.g.remove();done++;return false}return true});if(done>=N_)finish(ok>=need,`${ok} von ${N_} Schritten getroffen.`)});
 G.bot=()=>ns.filter(o=>!o.x&&Math.abs(o.y-370)<30).forEach(o=>hit(o.k))}
Object.assign(GFN,{fangen:gFangen,maulwurf:gMaulwurf,huepf:gHuepf,flieger:gFlieger,schlange:gSchlange,ziegel:gZiegel,rennen:gRennen,ballon:gBallon,angeln:gAngeln,turm:gTurm,tanz:gTanz});
