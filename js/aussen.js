/* Draußen: ruhige, saubere Landschaften im Abendlicht. Ein Sonnenuntergang, ein, zwei Wolkenbänder und zwei Vögel, sonst nichts Überflüssiges.
   Gilt für die Außenbereiche der Häuser, den Blick aus dem Fenster und die Stadt. An selbst hingestellten Sachen ändert sich nichts. */
const Aussen=(()=>{
 const n0=v=>+v.toFixed(1),zuf=s=>()=>(s=(s*16807)%2147483647)/2147483647;
 const OL='#4a2f28';
 const ln=(d,c,w,a='')=>`<path d="${d}" class="n" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round" ${a}/>`;
 const lg=(id,st,x2=0,y2=1)=>`<linearGradient id="${id}" x1="0" y1="0" x2="${x2}" y2="${y2}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a===undefined?'':` stop-opacity="${a}"`}/>`).join('')}</linearGradient>`;
 const rg=(id,st)=>`<radialGradient id="${id}">${st.map(([o,c,a])=>`<stop offset="${o}" stop-color="${c}"${a===undefined?'':` stop-opacity="${a}"`}/>`).join('')}</radialGradient>`;
 /* ---------- Farben ---------- */
 const DEFS='<defs>'+lg('auH',[[0,'#4f6db0'],[.24,'#8583bf'],[.46,'#d294b2'],[.66,'#f7ab8f'],[.84,'#ffcb8c'],[1,'#ffe6ab']])+lg('auN',[[0,'#0b1236'],[.6,'#1a2660'],[1,'#3a3f7c']])
  +rg('auG',[[0,'#fff3c4',.95],[.16,'#ffe39a',.72],[.42,'#ffc27a',.34],[1,'#ffb070',0]])+lg('auS',[[0,'#fffbe6'],[.55,'#ffeaa0'],[1,'#ffc868']])
  +lg('auW',[[0,'#fff0dd',.95],[.5,'#ffc9ae',.85],[1,'#e79aa6',.25]])+lg('auB1',[[0,'#a08bb8'],[1,'#e0a9ae']])+lg('auB2',[[0,'#7e7ba8'],[1,'#c39aa8']])
  +lg('auK',[[0,'#fff1cf',.85],[1,'#fff1cf',0]])+lg('auL1',[[0,'#a9a87c'],[1,'#c9b080']])+lg('auL2',[[0,'#7d9a62'],[1,'#a3ad68']])+lg('auL3',[[0,'#58804e'],[1,'#7f9c58']])
  +lg('auR',[[0,'#c6c871'],[.12,'#9dbb5e'],[.5,'#74a650'],[1,'#54893f']])+lg('auM',[[0,'#ffd9a0'],[.3,'#f0a99a'],[.7,'#9a86b4'],[1,'#5f73a6']])
  +lg('auF',[[0,'#4a2a5a',.2],[.4,'#4a2a5a',.03],[.6,'#ffd9a0',.05],[1,'#ffd08a',.32]],1,0)+lg('auT',[[0,'#3a1f3a',.3],[1,'#3a1f3a',0]])+lg('auU',[[0,'#3a1f3a',0],[1,'#3a1f3a',.16]])
  +lg('auV',[[0,'#fff0c8',.5],[.35,'#fff0c8',.06],[1,'#2a1a3a',.12]])+lg('auC1',[[0,'#a18bb6'],[1,'#dcaab0']])+lg('auC2',[[0,'#75709f'],[1,'#b48fa6']])+lg('auC3',[[0,'#b48fa6'],[1,'#8a7596']])+lg('auA',[[0,'#7d7f92'],[1,'#5f6274']])+'</defs>';
 /* ---------- Himmel ---------- */
 const band=(x,y,w,h)=>{const u=w/100,v=h/20;return P(`M${n0(x)} ${n0(y)}q${n0(6*u)} ${n0(-5*v)} ${n0(17*u)} ${n0(-5*v)}q${n0(5*u)} ${n0(-7*v)} ${n0(16*u)} ${n0(-6*v)}q${n0(8*u)} ${n0(-6*v)} ${n0(18*u)} ${n0(-1*v)}q${n0(11*u)} ${n0(-3*v)} ${n0(17*u)} ${n0(4*v)}q${n0(9*u)} ${n0(-1*v)} ${n0(13*u)} ${n0(4*v)}q${n0(11*u)} 0 ${n0(19*u)} ${n0(4*v)}q${n0(-30*u)} ${n0(5*v)} ${n0(-58*u)} ${n0(4*v)}q${n0(-28*u)} ${n0(1*v)} ${n0(-42*u)} ${n0(-4*v)}Z`,'url(#auW)',N)};
 const vogel=(x,y,s)=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="bw bwfs"><path class="n" d="M0 3C-5 -5 -16 -15 -34 -13C-22 -9 -12 -1 -4 7Q0 10 4 7C12 -1 22 -9 34 -13C16 -15 5 -5 0 3Z" fill="#4b3a5c"/></g></g>`;
 const voegel=(x,y)=>`<g class="tagS"><g class="bw bwz">${vogel(x,y,1)+vogel(x+74,y+30,.7)}</g></g>`;
 const sonne=(x,y,r)=>`<g class="tagS">${C(x,y,r*7,'url(#auG)',N)+C(x,y,r,'url(#auS)',N)}</g>`;
 const himmel=(W,h,sx,sy,r=58,o={})=>R(0,0,W,h,'url(#auH)',0,N)+(o.vs?'':sonne(sx,sy,r))+band(W*.1,h*.3,W*.24,30)+band(sx-W*.06,sy+r*.35,W*.26,20)+(o.vx===undefined?'':voegel(o.vx,o.vy))+`<g class="nachtS">${R(0,0,W,h,'url(#auN)',0,N)}</g>`;
 /* ---------- Ferne ---------- */
 const welle=(y,a,s,W,st=26)=>{const f=[];for(let x=-10;x<=W+st;x+=st)f.push(`${x} ${n0(y-a*(.5+.32*Math.sin(x*.0041+s)+.2*Math.sin(x*.0093+s*2.3)+.08*Math.sin(x*.021+s*5)))}`);return f};
 const huegel=(y,a,s,W,f,b)=>P(`M-10 ${b}L${welle(y,a,s,W).join('L')}V${b}Z`,f,N);
 const berge=(y,a,s,W,f,b,schnee)=>{const z=zuf(s),p=[];let x=-120,k=0;while(x<W+240){const h=k%2?a*(.55+z()*.45):a*(.08+z()*.22);p.push([x,y-h]);x+=110+z()*110;k++}
  /* Kanten fein brechen */
  const q=[];p.forEach((v,i)=>{if(i){const u=p[i-1];for(let t=1;t<4;t++)q.push([u[0]+(v[0]-u[0])*t/4,u[1]+(v[1]-u[1])*t/4+(z()-.5)*a*.1])}q.push(v)});
  let r=P(`M-120 ${b}L${q.map(v=>v.map(n0).join(' ')).join('L')}V${b}Z`,f,N);
  p.forEach((v,i)=>{if(i%2===0||!p[i+1])return;const h=p[i+1][1]-v[1],w=p[i+1][0]-v[0];r+=P(`M${n0(v[0])} ${n0(v[1])}L${n0(v[0]+w*.22)} ${n0(v[1]+h*.24)}L${n0(v[0]+w*.16)} ${n0(v[1]+h*.42)}L${n0(v[0]+w*.4)} ${n0(v[1]+h*.6)}L${n0(p[i+1][0])} ${n0(p[i+1][1])}Z`,'#ffd3a6',`${N} opacity=".38"`);
   if(schnee)r+=P(`M${n0(v[0])} ${n0(v[1])}l${n0(w*.2)} ${n0(h*.21)}l${n0(-w*.07)} ${n0(-h*.03)}l${n0(-w*.06)} ${n0(h*.1)}l${n0(-w*.09)} ${n0(-h*.08)}l${n0(-w*.07)} ${n0(h*.06)}l${n0(-w*.07)} ${n0(-h*.04)}Z`,'#fff4e6',`${N} opacity=".92"`)});return r};
 const wald=(y,a,s,W,f,h,x0=0)=>{const z=zuf(s*77+5),yy=x=>y-a*(.5+.32*Math.sin(x*.0041+s)+.2*Math.sin(x*.0093+s*2.3));let d='';for(let x=x0-10;x<W+20;x+=9+z()*13){const g=h*(.55+z()*.6),b=yy(x)+8,w=g*.27;d+=`M${n0(x-w)} ${n0(b)}L${n0(x-w*.42)} ${n0(b-g*.36)}H${n0(x-w*.72)}L${n0(x-w*.24)} ${n0(b-g*.68)}H${n0(x-w*.44)}L${n0(x)} ${n0(b-g)}L${n0(x+w*.44)} ${n0(b-g*.68)}H${n0(x+w*.24)}L${n0(x+w*.72)} ${n0(b-g*.36)}H${n0(x+w*.42)}L${n0(x+w)} ${n0(b)}Z`}return P(d,f,N)};
 const stadt=(y,s,W,f,lo,hi,fen)=>{const z=zuf(s);let d='',w='',x=-20;while(x<W+20){const b=64+z()*86,h=lo+z()*(hi-lo),t=z();d+=`M${n0(x)} ${y}V${n0(y-h)}`+(t<.25?`h${n0(b*.28)}v${-18}h${n0(b*.44)}v18h${n0(b*.28)}`:t<.4?`l${n0(b/2)} -26l${n0(b/2)} 26`:t<.5?`h${n0(b*.48)}v-34h3v34h${n0(b*.52-3)}`:`h${n0(b)}`)+`V${y}Z`;
   if(fen)for(let r=0;r<Math.floor((h-24)/26);r++)for(let k=0;k<Math.floor((b-16)/20);k++)if(z()<.3)w+=`M${n0(x+12+k*20)} ${n0(y-h+16+r*26)}h8v11h-8Z`;x+=b+(z()<.3?14:1)}return P(d,f,N)+(fen?P(w,'#ffe2a0',`${N} opacity=".85"`):'')};
 /* ---------- Böden ---------- */
 const gras=(y,b,W,s=3)=>{const z=zuf(s*991);let r=R(0,y,W,b-y,'url(#auR)',0,N);const T=[];for(let k=0;k<W/26;k++){const t=Math.pow(z(),.8),yy=y+22+t*(b-y-30),q=.45+t*1.05;T.push([yy,`M${n0(z()*W)} ${n0(yy)}`,q])}
  T.sort((a,b)=>a[0]-b[0]);const D=['','',''];T.forEach(([,m,q],k)=>{D[k%3]+=[[-7,-15,-3],[0,-21,1],[8,-14,3]].map(([dx,dy,c])=>`${m}q${n0(c*q)} ${n0(dy*q*.6)} ${n0(dx*q)} ${n0(dy*q)}`).join('')});
  return r+ln(D[0],'#4b7f38',2.2)+ln(D[1],'#a9c96a',2)+ln(D[2],'#3f7032',2)};
 const dielen=(y,b,c)=>{const m=800,k=1.75,X=(x,t)=>m+(x-m)*(1+(k-1)*t),z=zuf(41);let r='';for(let i=-9;i<25;i++){const a=i*100,e=a+100,q=z();r+=P(`M${n0(X(a,0))} ${y}H${n0(X(e,0))}L${n0(X(e,1))} ${b}H${n0(X(a,1))}Z`,mix(c,q<.5?'#5a3420':'#ffe2b8',.03+q*.11),N);
   const f=a+20+z()*60,g=z()*.5,h=g+.25+z()*.25;r+=ln(`M${n0(X(f,g))} ${n0(y+(b-y)*g)}L${n0(X(f,h))} ${n0(y+(b-y)*h)}M${n0(X(f+14,g+.12))} ${n0(y+(b-y)*(g+.12))}L${n0(X(f+14,h-.05))} ${n0(y+(b-y)*(h-.05))}`,dk(c,.16),1.4)}
  for(let i=-9;i<=25;i++)r+=ln(`M${n0(X(i*100,0))} ${y}L${n0(X(i*100,1))} ${b}`,dk(c,.36),2.6)+ln(`M${n0(X(i*100,0)+3)} ${y}L${n0(X(i*100,1)+4)} ${b}`,lt(c,.28),1.2);return r+R(0,y,1600,b-y,'url(#auV)',0,N)};
 const platten=(y,b,c)=>{const m=800,k=1.6,X=(x,t)=>m+(x-m)*(1+(k-1)*t),z=zuf(57),Y=[0,.13,.3,.52,.79,1.1];let r=R(0,y,1600,b-y,c,0,N);for(let j=0;j<5;j++)for(let i=-3;i<11;i++){const o=j%2*80,a=i*160+o,q=z(),t=Y[j],u=Math.min(1,Y[j+1]);r+=P(`M${n0(X(a,t))} ${n0(y+(b-y)*t)}H${n0(X(a+160,t))}L${n0(X(a+160,u))} ${n0(y+(b-y)*u)}H${n0(X(a,u))}Z`,mix(c,q<.5?'#6a5a62':'#fff',q*.14),N)+ln(`M${n0(X(a,t))} ${n0(y+(b-y)*t)}H${n0(X(a+160,t))}M${n0(X(a,t))} ${n0(y+(b-y)*t)}L${n0(X(a,u))} ${n0(y+(b-y)*u)}`,dk(c,.24),2.4)+ln(`M${n0(X(a,t)+5)} ${n0(y+(b-y)*t+3)}H${n0(X(a+160,t)-5)}`,lt(c,.4),1.3)}return r+R(0,y,1600,b-y,'url(#auV)',0,N)};
 const wasser=(x,y,w,h,sx,s=9)=>{const z=zuf(s);let r=R(x,y,w,h,'url(#auM)',0,N),g='',d='';for(let k=0;k<h/7;k++){const t=k*7/h,yy=y+4+k*7,b=(16+t*74)*(.5+z()*.7),q=sx+(z()-.5)*(10+t*50);if(q-b>x&&q+b<x+w)g+=`M${n0(q-b)} ${n0(yy)}q${n0(b)} -3.500 ${n0(2*b)} 0q${n0(-b)} 3.500 ${n0(-2*b)} 0Z`}
  for(let k=0;k<h/9;k++){const t=z(),b=26+t*70,q=x+z()*(w-2*b);d+=`M${n0(q)} ${n0(y+6+t*(h-10))}q${n0(b/2)} -3 ${n0(b)} 0t${n0(b)} 0`}return r+ln(d,'#fff0dc',1.6,'opacity=".45"')+`<g class="tagS">${P(g,'#fff3c4',`${N} opacity=".85"`)}</g>`};
 /* ---------- Zäune und Geländer ---------- */
 const latten=(x1,x2,y,h)=>{let r=R(x1,y-h*.72,x2-x1,10,'#e6d3bd',2,`style="stroke:#8d6f62;stroke-width:1.8"`)+R(x1,y-h*.3,x2-x1,10,'#e6d3bd',2,`style="stroke:#8d6f62;stroke-width:1.8"`);for(let x=x1+6;x<x2-20;x+=38)r+=P(`M${x} ${y}V${y-h+12}q0 -4 12 -16q12 12 12 16V${y}Z`,'#fdf3e4','style="stroke:#8d6f62;stroke-width:1.8"')+R(x+2.5,y-h+14,5,h-16,'#d9bfb6',0,N)+R(x+18,y-h+14,3.5,h-16,'#fff',0,N);return r+R(x1,y-20,x2-x1,20,'url(#auU)',0,N)};
 const reling=(y,h,c)=>{let r='';for(let x=20;x<1600;x+=40)r+=R(x-2.500,y+8,5,h-8,c,0,N)+R(x+1,y+8,1.4,h-8,lt(c,.5),0,N);for(let x=0;x<=1600;x+=200)r+=R(x-6,y-2,12,h+2,dk(c,.08),2,`style="stroke:${dk(c,.4)};stroke-width:1.6"`);return r+R(-6,y-6,1612,13,c,5,`style="stroke:${dk(c,.4)};stroke-width:1.8"`)+R(0,y-4,1600,3.5,lt(c,.6),0,N)+R(0,y+h-8,1600,8,dk(c,.12),0,N)};
 const mauer=(y,b)=>{const z=zuf(23),h=23;let r=R(0,y,1600,b-y,'#a9614a',0,N);for(let j=0;j<(b-y)/h;j++)for(let k=-1;k<21;k++){const q=z();r+=R(k*80+(j%2)*40+1.5,y+j*h+1.500,77,h-3,mix('#c4755a',q<.5?'#7f4334':'#f0b08c',q*.34),2,N)}
  return R(0,y-60,0,0,'none')+`<g clip-path="url(#auMk)">${r}</g><clipPath id="auMk">${R(0,y,1600,b-y,'#000')}</clipPath>`+R(0,y,1600,b-y,'url(#auF)',0,N)+R(0,b-26,1600,26,'url(#auU)',0,N)+R(-6,y-16,1612,20,'#d9c9bb',3,'style="stroke:#7a5f58;stroke-width:1.8"')+R(0,y-14,1600,5,'#fff1df',0,N)+R(0,y+4,1600,14,'url(#auT)',0,N)};
 /* ---------- Bäume und Sachen, neu und genau gezeichnet ---------- */
 const krone=(cx,cy,rx,ry,c,s)=>{const z=zuf(s*131+7),K=[];for(let k=0;k<11;k++){const a=k/11*Math.PI*2+z()*.3;K.push([cx+Math.cos(a)*rx*.68,cy+Math.sin(a)*ry*.66,Math.min(rx,ry)*(.32+z()*.1)])}K.push([cx,cy,Math.min(rx,ry)*.76]);
  let r=K.map(([x,y,q])=>C(n0(x),n0(y),n0(q),dk(c,.2),`style="stroke:${OL};stroke-width:6"`)).join('')+K.map(([x,y,q])=>C(n0(x),n0(y),n0(q),dk(c,.2),N)).join('');
  /* Blattbüschel: unten links dunkel, oben rechts in der Sonne */
  const B=[];for(let k=0;k<64;k++){const a=z()*Math.PI*2,d=Math.sqrt(z())*.86;B.push([Math.cos(a)*d,Math.sin(a)*d,z()])}B.sort((a,b)=>(a[0]*.6-a[1])-(b[0]*.6-b[1]));
  B.forEach(([u,v,q])=>{const l=(u*.6-v)*.5+.32+(q-.5)*.2,x=cx+u*rx*.94,y=cy+v*ry*.94,g=Math.min(rx,ry)*(.12+q*.06);r+=P(`M${n0(x-g*1.3)} ${n0(y+g*.35)}q${n0(-g*.1)} ${n0(-g*.9)} ${n0(g*.75)} ${n0(-g*.8)}q${n0(g*.4)} ${n0(-g*.8)} ${n0(g*1.1)} ${n0(-g*.1)}q${n0(g*.9)} ${n0(g*.05)} ${n0(g*.75)} ${n0(g*.9)}q${n0(-g*1.3)} ${n0(g*.5)} ${n0(-g*2.6)} 0Z`,l<.32?mix(c,'#1d3a2c',.3-Math.max(0,l)*.5):mix(c,'#fff0a8',Math.min(.55,(l-.32)*.75)),N)});return r};
 const stamm=(x,y,h,w)=>P(`M${x-w*.5} ${y}q${w*.14} ${-h*.5} ${w*.08} ${-h}h${w*.76}q${-w*.06} ${h*.5} ${w*.18} ${h}q${-w*.5} ${-w*.12} ${-w*1.02} 0Z`,'#86583c',`style="stroke:${OL};stroke-width:3"`)+P(`M${x-w*.36} ${y-4}q${w*.12} ${-h*.5} ${w*.05} ${-h+6}h${w*.2}q${w*.06} ${h*.5} ${-w*.02} ${h-6}Z`,'#694029',N)+ln(`M${x+w*.2} ${y-h*.2}v${-h*.3}M${x+w*.02} ${y-h*.45}v${-h*.3}M${x+w*.24} ${y-h*.62}v${-h*.2}`,'#b98458',2);
 const baum=(x,y,s,c,k)=>`<g transform="translate(${x} ${y}) scale(${s})">${stamm(0,0,110,28)+krone(0,-142,82,64,c,k)}</g>`;
 const tanne=(x,y,s,c)=>{let r=stamm(0,0,60,24);const st=[[-44,84,96],[-104,70,88],[-158,56,82],[-206,42,84]];
  st.forEach(([b,w,h],k)=>{const Z=7,p=[];for(let i=0;i<=Z;i++){const t=i/Z*2-1;p.push(`${n0(t*w)} ${n0(b-Math.abs(t)*Math.abs(t)*-10)}`);if(i<Z)p.push(`${n0((t+1/Z)*w)} ${n0(b-13)}`)}const cc=mix(c,'#fff0a8',k*.05);
   r+=P(`M0 ${b-h}Q${-w*.28} ${b-h*.42} ${p.join('L')}Q${w*.28} ${b-h*.42} 0 ${b-h}Z`,dk(cc,.12),`style="stroke:${OL};stroke-width:3"`)+P(`M0 ${b-h+5}Q${w*.26} ${b-h*.42} ${n0(w-9)} ${b+5}L${n0(w*.6)} ${b-10}L${n0(w*.38)} ${b-2}L${n0(w*.18)} ${b-12}Q${w*.12} ${b-h*.5} 0 ${b-h+5}Z`,mix(cc,'#ffe9a0',.24),N)
    +ln([-.6,-.3,.05,.34].map((t,i)=>`M${n0(t*w*.5)} ${n0(b-h*(.42-Math.abs(t)*.2))}q${n0(t*8)} 9 ${n0(t*20)} ${15}`).join(''),dk(cc,.3),2)});return`<g transform="translate(${x} ${y}) scale(${s})">${r}</g>`};
 const bretter=(x,y,w,h,c,s,q=18)=>{const z=zuf(s);let r=R(x,y,w,h,dk(c,.2),2,`style="stroke:${OL};stroke-width:3"`);for(let k=0;k*q<h-1;k++){const g=Math.min(q-1.6,h-k*q-1);r+=R(x+1.5,y+k*q+1,w-3,g,mix(c,z()<.5?'#5a3420':'#ffe0b0',z()*.18),1,N)+R(x+1.500,y+k*q+1,w-3,2,lt(c,.28),0,N);const a=x+10+z()*(w-60);r+=ln(`M${n0(a)} ${n0(y+k*q+q*.55)}h${n0(18+z()*30)}`,dk(c,.2),1.2)}return r};
 const ziegel=(pts,c,n,id)=>{const[ax,ay,bx,by,cx,cy,dx,dy]=pts;let r=P(`M${ax} ${ay}L${bx} ${by}L${cx} ${cy}L${dx} ${dy}Z`,c,`style="stroke:${OL};stroke-width:3.2"`),d='',e='',z=zuf(id);for(let k=1;k<n;k++){const t=k/n,x1=ax+(dx-ax)*t,x2=bx+(cx-bx)*t,y=ay+(dy-ay)*t;d+=`M${n0(x1+3)} ${n0(y)}H${n0(x2-3)}`}for(let k=0;k<n;k++){const t=k/n,u=(k+1)/n,x1=ax+(dx-ax)*u,x2=bx+(cx-bx)*u,y=ay+(dy-ay)*t,y2=ay+(dy-ay)*u;for(let x=x1+14+(k%2)*11;x<x2-8;x+=22){e+=`M${n0(x)} ${n0(y2)}V${n0(Math.max(y+2,y2-(y2-y)))}`}}
  return r+ln(e,dk(c,.22),1.4)+ln(d,dk(c,.34),2)};
 const FYY=640;
 const BILD={
  '@garten/Gartenhaus':()=>`<g transform="translate(560 ${FYY+10})">${E(0,2,168,9,'#2a1a2a',`${N} opacity=".2"`)+bretter(-150,-246,300,246,'#b87a4e',11)+R(-150,-246,300,30,'url(#auT)',0,N)+[-150,138].map(x=>R(x,-246,12,246,'#8f5937',1,`style="stroke:${OL};stroke-width:2"`)).join('')
   +ziegel([-6,-340,6,-340,182,-236,-182,-236],'#5f8f63',6,5)+R(-186,-242,372,12,'#3f6a4a',4,`style="stroke:${OL};stroke-width:2.6"`)
   +R(-58,-176,116,176,'#f2e2cb',3,`style="stroke:${OL};stroke-width:2.6"`)+R(-49,-168,98,168,'#5c7f86',2,`style="stroke:${OL};stroke-width:2.2"`)+[[-40,-158],[4,-158],[-40,-82],[4,-82]].map(([x,y])=>R(x,y,36,66,'#4d6d74',2,N)+R(x,y,36,3,'#2f4950',0,N)+R(x,y+63,36,3,'#86a9ae',0,N)).join('')+C(38,-88,5.5,'#f2c14e','style="stroke:#7a5520;stroke-width:1.6"')
   +R(76,-204,60,58,'#f2e2cb',3,`style="stroke:${OL};stroke-width:2.4"`)+R(82,-198,48,46,'#ffdf9a',1,N)+P('M86 -152L112 -198H124L98 -152Z','#fff6d8',`${N} opacity=".7"`)+R(104,-198,4,46,'#f2e2cb',0,N)+R(82,-177,48,4,'#f2e2cb',0,N)+R(72,-146,68,8,'#dcc6a8',2,`style="stroke:${OL};stroke-width:2"`)}</g>`,
  '@garten/Apfelbaum':()=>baum(1260,FYY+20,1.6,'#6f9f4c',4),
  '@garten/Teich':()=>E(1100,881,142,41,'#a99a8c','style="stroke:#5f4d49;stroke-width:2.6"')+E(1100,879,128,33,'url(#auM)','style="stroke:#6b6a80;stroke-width:1.8"')+ln('M1010 872q24 -4 48 0t48 0M1096 892q20 -3 40 0t40 0M1130 866q18 -3 36 0','#fff4df',2,'opacity=".7"')+`<g>${Array.from({length:22},(_,k)=>{const a=k/22*Math.PI*2,q=(k*37%10)/10;return E(n0(1100+Math.cos(a)*136),n0(881+Math.sin(a)*37),n0(12+q*8),n0(6+q*3),mix('#b9aca0',q<.5?'#7d6f6a':'#f6e6d2',q*.5),'style="stroke:#5f4d49;stroke-width:1.6"')}).join('')}</g>`,
  '@garten/Vogelhaus':()=>R(900,FYY-260,12,280,'#93613f',2,`style="stroke:${OL};stroke-width:2.6"`)+R(907,FYY-258,3,276,'#c08d62',0,N)+bretter(864,FYY-262,84,70,'#e3b566',31,14)+C(906,FYY-226,14,'#3b2622',`style="stroke:#8a5a2c;stroke-width:3"`)+R(902,FYY-206,8,5,'#8a5a3b',2,N)+ziegel([902,FYY-310,910,FYY-310,966,FYY-258,846,FYY-258],'#c9584a',4,9),
  '@hundewiese/Hundehütte':()=>`<g transform="translate(700 ${FYY+20})">${E(0,2,140,9,'#2a1a2a',`${N} opacity=".2"`)+`<clipPath id="auHu"><path d="M-118 0V-150L0 -238L118 -150V0Z"/></clipPath><g clip-path="url(#auHu)">${bretter(-120,-242,240,242,'#c08655',17)}</g>`+P('M-118 0V-150L0 -238L118 -150V0Z','none',`style="stroke:${OL};stroke-width:3"`)
   +P('M-52 0V-70a52 52 0 0 1 104 0V0Z','#f2e2cb',`style="stroke:${OL};stroke-width:2.4"`)+P('M-42 0V-68a42 42 0 0 1 84 0V0Z','#3a2430',N)+P('M-42 0h84v-10q-42 -12 -84 0Z','#d98a7a',N)
   +P('M-140 -142L0 -256L140 -142L122 -126L0 -224L-122 -126Z','#c9584a',`style="stroke:${OL};stroke-width:3"`)+P('M0 -250L134 -142L126 -135L0 -238Z','#e98d74',N)+ln('M-110 -146l-10 -10M-82 -168l-10 -10M-54 -190l-10 -10M-26 -212l-10 -10M110 -146l10 -10M82 -168l10 -10M54 -190l10 -10M26 -212l10 -10','#8f3a34',2)
   +R(-40,-150,80,26,'#fdf3e4',5,`style="stroke:${OL};stroke-width:2"`)}<text x="0" y="-130" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="19" fill="#6b4030" class="n">Wuff</text></g>`,
  '@zeltplatz/Steg':()=>`<g transform="translate(1250 ${FYY+30})">${[-180,-90,0,90,180].map(x=>R(x-8,-30,16,64,'#7f5236',2,`style="stroke:${OL};stroke-width:2.4"`)+R(x+2,-28,4,60,'#b58258',0,N)).join('')+P('M-184 -66H184L200 -44H-200Z','#c39164',`style="stroke:${OL};stroke-width:2.6"`)+ln(Array.from({length:19},(_,k)=>`M${n0(-166+k*18.4)} -65L${n0(-180+k*20)} -45`).join(''),'#8f6040',1.6)+R(-200,-45,400,13,'#a06d47',2,`style="stroke:${OL};stroke-width:2.4"`)+R(-198,-43,396,3,'#dba878',0,N)}</g>`,
  '@zeltplatz/Segelboot':()=>`<g transform="translate(1250 ${FYY+30})">${R(-3,-152,6,96,'#8a5a3b',2,`style="stroke:${OL};stroke-width:2"`)+P('M5 -150Q48 -112 54 -72H5Z','#fdf3e4',`style="stroke:${OL};stroke-width:2.4"`)+P('M5 -110Q40 -100 48 -92L50 -84H5Z','#f2a78a',N)+P('M-6 -140Q-32 -106 -38 -74H-6Z','#f7e0c4',`style="stroke:${OL};stroke-width:2.2"`)+P('M-66 -66H66Q54 -36 34 -36H-38Q-58 -40 -66 -66Z','#c9584a',`style="stroke:${OL};stroke-width:2.6"`)+P('M-62 -62H62L60 -55H-60Z','#fdf3e4',N)}</g>`
 };
 [0,1,2,3,4,5].forEach(k=>BILD['@zeltplatz/Tanne'+(k?k+1:'')]=()=>tanne(60+k*150,FYY+10,.8+(k%3)*.15,k%2?'#3f7a55':'#558a58'));
 [[260,600,1.1,'#d9803f'],[900,560,.9,'#e0a043'],[1450,600,1.2,'#c8643c']].forEach(([x,y,s,c],k)=>BILD['@draussen/Herbstbaum'+(k?k+1:'')]=()=>`<g transform="translate(${x} ${y}) scale(${s})">${stamm(0,0,160,32)+krone(0,-226,108,96,c,k+3)}</g>`);
 [[180,'#d9744a'],[1450,'#5d8fb8']].forEach(([x,c],k)=>BILD['@hundewiese/Baumkübel'+(k?2:'')]=()=>`<g transform="translate(${x} ${FYY+30})">${baum(0,-56,.8,'#6f9f4c',k+8)+P('M-80 -70H80L72 0H-72Z',c,`style="stroke:${OL};stroke-width:2.8"`)+P('M30 -68H78L70 -2H34Z',lt(c,.25),N)+R(-84,-76,168,14,lt(c,.12),4,`style="stroke:${OL};stroke-width:2.6"`)}</g>`);
 /* ---------- Was draußen stehen bleibt: Name, höchstens so viele, mindestens so breit ---------- */
 const DA={garten:'Tür Gartenhaus Apfelbaum Apfel Baumschaukel Vogelhaus Trittstein Teich Pflanze Schaufel',terrasse:'Lichterkette Pflanze::120 Blumenkasten Teppich Katze',draussen:'Herbstbaum Bank Straßenlaterne Mülltonne Aufsteller',
  dachcafe:'Lichterkette Sonnenschirm Pflanze::120 Blumenkasten:2 Eiswagen Aufsteller',heli:'Windsack Bodenlicht:4 Leitkegel Treppenhaus',hundewiese:'Baumkübel Hundehütte Sprungreifen Hürde Wasserhahn',zeltplatz:'Tanne Steg Segelboot Ente:1 Schilf'};
 const WEG={camper:'Wolke Vogel Flugzeug Fahne Palme Antenne'};
 const RAUS=new Set();
 for(const r in DA){const m={},n={};DA[r].split(' ').forEach(q=>{const[a,b,c]=q.split(':');m[a]=[+b||99,+c||0]});(PROPS[r]||[]).forEach(id=>{const it=ITEM[id],q=m[it.name];n[it.name]=(n[it.name]||0)+1;if(!q||n[it.name]>q[0]||it.w<q[1])RAUS.add(id)})}
 for(const r in WEG)(PROPS[r]||[]).forEach(id=>{if(WEG[r].split(' ').includes(ITEM[id].name))RAUS.add(id)});
 /* ---------- Die Landschaften ---------- */
 const haus=()=>{let r=R(0,30,130,FYY-30,'#e9bf8f',0,N);for(let k=0;k<27;k++)r+=R(0,40+k*22.4,128,20,mix('#efc898','#b98458',(k*7%5)*.04),0,N)+R(0,40+k*22.4,128,2,'#fbe3c0',0,N)+R(0,58.500+k*22.4,128,2,'#c0906a',0,N);return r+R(122,30,10,FYY-30,'#fdf3e4',0,'style="stroke:#8d6f62;stroke-width:1.8"')};
 const dach=(c,boden)=>himmel(1600,560,1130,350,54,{vx:520,vy:150})+stadt(560,31,1600,'url(#auC1)',70,190)+stadt(562,87,1600,'url(#auC2)',40,140,1)+R(0,560,1600,84,'url(#auC3)',0,N);
 const LAND={
  garten:()=>himmel(1600,600,1210,330,58,{vx:760,vy:150})+huegel(520,90,1,1600,'url(#auL1)',660)+huegel(560,80,3.4,1600,'url(#auL2)',660)+wald(566,70,3.4,1600,'#6d8c58',44)+huegel(612,46,5,1600,'url(#auL3)',660)+haus()+latten(132,1600,FYY+4,124)+gras(FYY,1000,1600,3),
  terrasse:()=>dach()+reling(486,154,'#f3e7d8')+dielen(FYY,1000,'#c08a60'),
  dachcafe:()=>dach()+reling(486,154,'#4f8478')+dielen(FYY,1000,'#cfa37a'),
  heli:()=>dach()+reling(500,140,'#c9665a')+R(0,FYY,1600,360,'url(#auA)',0,N)+ln([720,800,890].map(y=>`M0 ${y}H1600`).join('')+[-200,260,800,1340,1800].map(x=>`M${800+(x-800)*.8} ${FYY}L${800+(x-800)*1.3} 1000`).join(''),'#50535f',2)+E(800,820,424,122,'#f4cf6a',N)+E(800,820,392,108,'#666a7b',N)+E(800,820,372,100,'none','style="stroke:#f7efe2;stroke-width:4"')+`<g transform="translate(800 822) scale(1 .62)">${P('M-74 -92h38v70h72v-70h38v184h-38v-78h-72v78h-38Z','#f7efe2',N)}</g>`+R(0,FYY,1600,360,'url(#auV)',0,N),
  hundewiese:()=>dach()+reling(500,140,'#f3e7d8')+gras(FYY,1000,1600,8),
  draussen:()=>himmel(1600,520,1160,300,56,{vx:560,vy:190})+huegel(430,110,2,1600,'url(#auL1)',520)+wald(440,100,2,1600,'#a08a68',46)+mauer(446,FYY)+Array.from({length:16},(_,k)=>P(`M${k*100} 40h100v32a50 46 0 0 1 -100 0Z`,k%2?'#fdf3e4':'#3f7a6c','style="stroke:#3a2a2c;stroke-width:2"')).join('')+R(0,0,1600,44,'#2f6256',0,N)+R(0,40,1600,5,'#24483f',0,N)+R(0,45,1600,26,'url(#auT)',0,N)+platten(FYY,1000,'#cdbfb2'),
  zeltplatz:()=>himmel(1600,600,1190,360,60,{vx:620,vy:150})+berge(560,300,19,1600,'url(#auB1)',640,1)+berge(580,170,53,1600,'url(#auB2)',640)+wald(596,26,4,1000,'#5f7f60',58)+wasser(960,556,640,92,1190)+gras(FYY,1000,1600,12)+P(`M330 ${FYY}Q500 ${FYY+80} 420 1000H640Q690 ${FYY+80} 500 ${FYY}Z`,'#dcc59c',N)+P(`M330 ${FYY}Q500 ${FYY+80} 420 1000H446Q520 ${FYY+80} 352 ${FYY}Z`,'#b99d74',N)+P(`M900 ${FYY+10}V562Q960 566 1000 584Q1010 604 1080 616Q1300 634 1600 630V${FYY+10}Z`,'#a9bb62',N)+ln('M960 566Q990 574 1000 584Q1010 604 1080 616Q1300 634 1600 630','#fff0cf',2.5,'opacity=".7"'),
  m_pool:()=>dach()+reling(486,154,'#f3e7d8')+platten(FYY,1000,'#e8d8c4'),
  m_dachbar:()=>dach()+reling(486,154,'#f3e7d8')+dielen(FYY,1000,'#cfa074'),
  s_meer:()=>himmel(1600,440,1120,392,62,{vx:560,vy:170})+wasser(0,430,1600,140,1120,5)+P('M0 556Q200 530 420 548T900 542T1600 552V660H0Z','#f3d9ab',N)+ln('M0 556Q200 530 420 548T900 542T1600 552','#fffaf0',7)+dielen(FYY,1000,'#d2a679'),
  camper:()=>himmel(1600,620,1300,330,56)+berge(600,220,29,1600,'url(#auB1)',800)+huegel(640,90,2.6,1600,'url(#auL2)',820)+huegel(730,60,5,1600,'url(#auL3)',820)};
 /* Hintergrund eines Raums, wenn er draußen liegt; sonst null */
 const C0={};
 function bg(r,art){if(!LAND[r])return null;const b=C0[r]??=DEFS+LAND[r]();if(r!=='camper')return b;
  /* Wohnmobil: nur die Landschaft dahinter ist neu */
  const s=splitObs(art).bg,i=s.indexOf('<rect x="0" y="800" width="1600" height="200"');return i<0?s:b+s.slice(i)}
 /* Vorschaubild: die Sachen, die am Anfang dastehen */
 const vorschau=r=>(PROPS[r]||[]).filter(id=>basis(id)).map(id=>`<g transform="translate(${ITEM[id].ax} ${ITEM[id].hy})">${ITEM[id].svg}</g>`).join('');
 /* Blick aus dem Fenster (w × h) */
 function fenster(w,h){const k=h/300,W=w/k;return DEFS+`<g transform="scale(${n0(k*100)/100})">${R(0,0,W+4,304,'url(#auH)',0,N)+sonne(W*.68,176,24)+band(W*.12,96,W*.42,14)+huegel(236,60,1.6,W+30,'url(#auL1)',304)+huegel(272,56,3.8,W+30,'url(#auL2)',304)+wald(276,50,3.8,W+20,'#5f8350',30)}</g>`}
 /* ---------- Stadt: Himmel und Berge wandern langsamer mit ---------- */
 const WB=5200;
 const welt=()=>DEFS+`<g class="mitk" data-p="1">${R(-60,0,3400,1000,'url(#auH)',0,N)}<g class="nachtS">${R(-60,0,3400,1000,'url(#auN)',0,N)}</g><g class="wsonne">${sonne(0,452,70)}</g>${band(120,190,560,34)+band(1240,300,700,26)+voegel(760,150)}</g>`
  +`<g class="mitk" data-p=".72">${berge(640,210,71,WB,'url(#auB1)',800,1)}</g><g class="mitk" data-p=".45">${huegel(660,90,2,WB*1.6,'url(#auL1)',800)+huegel(700,84,4.2,WB*1.6,'url(#auL2)',800)+wald(706,76,4.2,WB*1.6,'#6d8c58',40)}</g>`;
 function cam(x,vw){document.querySelectorAll('.mitk').forEach(g=>g.setAttribute('transform',`translate(${(x*g.dataset.p).toFixed(1)} 0)`));const s=document.querySelector('.wsonne');if(s)s.setAttribute('transform',`translate(${(vw*.66).toFixed(0)} 0)`)}
 const boden=(W,y)=>{const z=zuf(77);let r=`<g>${huegel(y-34,30,7,W,'url(#auL3)',y+4)}</g>`+R(0,y,W,66,'#e2d2c0',0,N);for(let k=0;k<W/120;k++){const q=z();r+=R(k*120+1.5,y+2,117,60,mix('#e6d6c4',q<.5?'#b8a094':'#fff6e6',q*.3),1,N)}
  return r+R(0,y,W,14,'url(#auT)',0,N)+R(0,y+62,W,16,'#c9b8a8',0,N)+R(0,y+62,W,4,'#fbeedc',0,N)+R(0,y+76,W,4,'#6f6470',0,N)+R(0,y+80,W,170,'url(#auA)',0,N)+R(0,y+80,W,16,'url(#auT)',0,N)+P(Array.from({length:Math.ceil(W/220)},(_,k)=>`M${k*220+40} 926h112l-3 9h-112Z`).join(''),'#fbeedc',N)};
 /* Hauswände bekommen Licht von rechts, Schatten unter dem Dach und am Boden */
 const licht=s=>s.replace(/<rect x="(-?[\d.]+)" y="(-?[\d.]+)" width="([\d.]+)" height="([\d.]+)" rx="0" fill="#[0-9a-f]{3,6}" [^>]*\/>/g,(m,x,y,w,h)=>+w>=200&&+h>=300?m+R(x,y,w,h,'url(#auF)',0,N)+R(x,y,w,46,'url(#auT)',0,N)+R(x,+y+ +h-90,w,90,'url(#auU)',0,N):m);
 /* Reine Außen-Etagen: der Himmel geht links und rechts vom Bild weiter */
 const rand=()=>GAME.classList.toggle('weit',!!S&&!inW&&floorOf(S.cur).rooms.every(r=>LAND[r]&&r!=='camper'));
 const busch=(x,y,s,c)=>`<g transform="translate(${x} ${y}) scale(${s})">${krone(0,-36,62,42,c,Math.round(x)%89+1)}</g>`;
 return{rand,busch,vorschau,RAUS,BILD,bg,fenster,welt,boden,cam,licht,baum,krone,tanne,DEFS,himmel,offen:r=>!!LAND[r]}
})();
