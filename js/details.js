/* Viele kleine Details in jedem Raum. Sie sind fest im Hintergrund gemalt,
   damit sie beim Möbelrücken nicht im Weg sind. */
const DET=(()=>{
let n=0;const K=(c,s)=>(n+=c,s);
const G=(x,y,s,inner,r=0)=>`<g transform="translate(${x} ${y})${r?` rotate(${r})`:''}${s!==1?` scale(${s})`:''}">${inner}</g>`;
const W='#fff8ec',INK='#3b2622',CR=['#e05a47','#f2a65a','#f2d15c','#8cc96b','#4fa3e0','#9b7ad8','#ff8fa3'];
const thin=(d,c=INK,w=2.2)=>CL(d,c,w);

/* ---------- Wand ---------- */
const sock=(x,y)=>K(1,G(x,y,1,R(-11,-11,22,22,'#fbf8f2',4)+C(-4.5,0,2.2,INK,N)+C(4.5,0,2.2,INK,N)));
const swt=(x,y)=>K(1,G(x,y,1,R(-10,-15,20,30,'#fbf8f2',4)+R(-4.5,-9,9,15,'#ece5d8',2)));
const mot=(k,a,b)=>{const s=Math.min(a,b)*2,h=s/2;switch(k){
 case'sun':return P(`M${-a} ${b}Q${-a*.3} ${-b*.1} ${a} ${b*.45}V${b}Z`,'#8cc96b',N)+P(`M${-a} ${b}Q${a*.2} ${b*.2} ${a} ${b*.8}V${b}Z`,'#5ea84a',N)+C(a*.45,-b*.4,s*.13,'#f2b33d',N);
 case'heart':return P(HEART(0,0,s*.22),'#e05a47',N);
 case'star':return P(STAR(0,2,s*.34),'#f2d15c',N);
 case'cat':return C(0,h*.15,s*.24,'#f2a65a',N)+P(`M${-s*.2} ${-h*.05}l${s*.04} ${-s*.22}l${s*.14} ${s*.1}ZM${s*.2} ${-h*.05}l${-s*.04} ${-s*.22}l${-s*.14} ${s*.1}Z`,'#f2a65a',N)+C(-s*.08,h*.1,1.6,INK,N)+C(s*.08,h*.1,1.6,INK,N);
 case'flower':return CL(`M0 ${b}V0`,'#4f8a5c',2.5)+E(s*.08,b*.5,s*.08,s*.04,'#5ea84a',N)+petals(5,0,-h*.15,s*.12,s*.08,s*.11,'#ff8fa3')+C(0,-h*.15,s*.07,'#f2b33d',N);
 case'boat':return R(-a,b*.3,a*2,b*.7,'#4fa3e0',0,N)+P(`M${-s*.25} ${b*.3}h${s*.5}l${-s*.08} ${s*.12}h${-s*.34}Z`,'#e05a47',N)+P(`M0 ${b*.3}V${-b*.6}L${s*.24} ${b*.2}Z`,'#fff',N)+C(-a*.6,-b*.55,s*.09,'#f2d15c',N);
 case'house':return R(-a,b*.6,a*2,b*.4,'#8cc96b',0,N)+R(-s*.24,-h*.05,s*.48,s*.36,'#f2a65a',0,N)+P(`M${-s*.32} ${-h*.05}L0 ${-h*.65}L${s*.32} ${-h*.05}Z`,'#e05a47',N)+R(-s*.06,h*.25,s*.12,s*.18,'#8a5a3b',0,N);
 case'tree':return R(-a,b*.7,a*2,b*.3,'#8cc96b',0,N)+R(-s*.05,0,s*.1,b*.75,'#8a5a3b',0,N)+C(0,-h*.2,s*.3,'#5e9a6a',N)+C(-s*.1,-h*.3,s*.06,'#e63946',N)+C(s*.12,-h*.1,s*.06,'#e63946',N);
 case'fish':return P(`M${-s*.3} 0Q0 ${-s*.25} ${s*.25} 0Q0 ${s*.25} ${-s*.3} 0ZM${-s*.28} 0l${-s*.14} ${-s*.12}v${s*.24}Z`,'#f2a65a',N)+C(s*.12,-2,1.8,INK,N)+C(s*.32,-s*.25,s*.05,'#fff',N)+C(s*.38,-s*.38,s*.035,'#fff',N);
 case'rainbow':return['#e05a47','#f2d15c','#8cc96b','#4fa3e0'].map((c,i)=>CL(`M${-s*.38+i*s*.07} ${b*.6}A${s*.38-i*s*.07} ${s*.38-i*s*.07} 0 0 1 ${s*.38-i*s*.07} ${b*.6}`,c,s*.07)).join('');
 case'fam':return R(-a,b*.6,a*2,b*.4,'#8cc96b',0,N)+[-.24,0,.24].map((u,i)=>C(s*u,-h*.25+(i===1?4:0),s*.09,'#f5c9a0',N)+P(`M${s*u-s*.1} ${b*.6}L${s*u} ${-h*.1+(i===1?4:0)}L${s*u+s*.1} ${b*.6}Z`,['#e05a47','#4fa3e0','#9b7ad8'][i],N)).join('');
 case'moon':return R(-a,-b,a*2,b*2,'#2d3a6b',0,N)+P(`M${s*.1} ${-s*.25}A${s*.25} ${s*.25} 0 1 0 ${s*.12} ${s*.22}A${s*.2} ${s*.2} 0 1 1 ${s*.1} ${-s*.25}Z`,'#f2d15c',N)+C(-a*.55,-b*.5,1.8,'#fff',N)+C(a*.6,b*.2,1.8,'#fff',N)+C(-a*.3,b*.6,1.5,'#fff',N);
 case'mtn':return P(`M${-a} ${b}L${-a*.35} ${-b*.25}L${a*.05} ${b*.2}L${a*.45} ${-b*.5}L${a} ${b}Z`,'#7a8590',N)+P(`M${a*.45} ${-b*.5}l${s*.07} ${s*.12}h${-s*.14}Z`,'#fff',N)+P(`M${-a*.35} ${-b*.25}l${s*.06} ${s*.1}h${-s*.12}Z`,'#fff',N)+R(-a,b*.75,a*2,b*.25,'#8cc96b',0,N);
 case'abst':return C(-s*.15,-s*.1,s*.2,'#e05a47',N)+R(0,-s*.05,s*.3,s*.3,'#4fa3e0',0,N)+P(`M${-a} ${b}L${-s*.1} ${s*.05}L${s*.2} ${b}Z`,'#f2d15c',N);
 case'dog':return E(0,h*.2,s*.22,s*.18,'#c08a52',N)+E(-s*.2,h*.05,s*.07,s*.14,'#8a5a3b',N)+E(s*.2,h*.05,s*.07,s*.14,'#8a5a3b',N)+C(-s*.07,h*.12,1.6,INK,N)+C(s*.07,h*.12,1.6,INK,N)+C(0,h*.28,2.4,INK,N);
 case'photo':return C(0,-h*.1,s*.18,'#f5c9a0',N)+P(`M${-s*.2} ${-h*.2}q${s*.2} ${-s*.3} ${s*.4} 0`,'#8a5a3b',N)+P(`M${-s*.3} ${b}q${s*.3} ${-s*.6} ${s*.6} 0Z`,'#4fa3e0',N)+C(-s*.06,-h*.12,1.4,INK,N)+C(s*.06,-h*.12,1.4,INK,N);
 case'note':return CL(`M${-s*.15} ${h*.4}V${-h*.4}l${s*.3} ${-s*.08}V${h*.3}`,INK,2.2)+E(-s*.2,h*.42,s*.08,s*.06,INK,N)+E(s*.1,h*.32,s*.08,s*.06,INK,N);
 case'planet':return R(-a,-b,a*2,b*2,'#2d3a6b',0,N)+C(0,0,s*.2,'#f2a65a',N)+E(0,0,s*.36,s*.08,'none','style="fill:none;stroke:#f2d15c;stroke-width:2"')+C(-a*.6,-b*.6,1.6,'#fff',N)+C(a*.5,b*.5,1.6,'#fff',N);
 case'bfly':return P(`M0 0C${-s*.1} ${-s*.38} ${-s*.42} ${-s*.36} ${-s*.36} ${-s*.06}C${-s*.32} ${s*.1} ${-s*.12} ${s*.06} 0 0Z`,'#f49ac1',N)+P(`M0 0C${s*.1} ${-s*.38} ${s*.42} ${-s*.36} ${s*.36} ${-s*.06}C${s*.32} ${s*.1} ${s*.12} ${s*.06} 0 0Z`,'#f49ac1',N)+P(`M0 0C${-s*.06} ${s*.3} ${-s*.3} ${s*.3} ${-s*.24} ${s*.1}Z`,'#9b7ad8',N)+P(`M0 0C${s*.06} ${s*.3} ${s*.3} ${s*.3} ${s*.24} ${s*.1}Z`,'#9b7ad8',N)+E(0,0,s*.04,s*.2,INK,N)+C(-s*.2,-s*.18,s*.05,'#fff',N)+C(s*.2,-s*.18,s*.05,'#fff',N);
 case'balloon':return[[-.16,-.08,'#e05a47'],[.14,-.16,'#4fa3e0'],[0,.04,'#f2d15c']].map(([u,v,c])=>CL(`M${s*u} ${s*v+s*.14}Q${s*u*.5} ${s*.3} 0 ${b*.9}`,INK,1.2)+E(s*u,s*v,s*.12,s*.15,c,N)+C(s*u-s*.04,s*v-s*.06,s*.025,'#fff',N)).join('');
 case'rocket':return R(-a,-b,a*2,b*2,'#2d3a6b',0,N)+C(-a*.6,-b*.5,1.6,'#fff',N)+C(a*.6,b*.5,1.6,'#fff',N)+P(`M0 ${-s*.38}C${s*.14} ${-s*.24} ${s*.14} ${s*.1} ${s*.1} ${s*.2}H${-s*.1}C${-s*.14} ${s*.1} ${-s*.14} ${-s*.24} 0 ${-s*.38}Z`,'#e8e8ee',N)+C(0,-s*.08,s*.06,'#4fa3e0',N)+P(`M${-s*.1} ${s*.08}l${-s*.1} ${s*.14}h${s*.1}ZM${s*.1} ${s*.08}l${s*.1} ${s*.14}h${-s*.1}Z`,'#e05a47',N)+P(`M${-s*.06} ${s*.22}Q0 ${s*.42} ${s*.06} ${s*.22}Z`,'#f2b33d',N);
 case'cake':return P(`M${-s*.24} ${-s*.02}h${s*.48}l${-s*.06} ${s*.3}h${-s*.36}Z`,'#f49ac1',N)+CL(`M${-s*.14} 0l${s*.03} ${s*.26}M0 0v${s*.26}M${s*.14} 0l${-s*.03} ${s*.26}`,'#e06a9b',1.4)+P(`M${-s*.28} 0Q${-s*.3} ${-s*.26} 0 ${-s*.3}Q${s*.3} ${-s*.26} ${s*.28} 0Z`,'#fff8ec',N)+C(0,-s*.34,s*.06,'#e05a47',N)+[-.14,0,.12].map((u,i)=>R(s*u,-s*.2+i*3,s*.05,s*.02,['#4fa3e0','#f2d15c','#8cc96b'][i],1,N)).join('');
 case'dino':return R(-a,b*.6,a*2,b*.4,'#8cc96b',0,N)+P(`M${-s*.38} ${s*.18}Q${-s*.2} ${s*.02} ${-s*.08} ${s*.06}Q${s*.02} ${-s*.2} ${s*.2} ${-s*.22}Q${s*.34} ${-s*.22} ${s*.32} ${-s*.1}Q${s*.22} ${-s*.06} ${s*.16} ${s*.02}Q${s*.16} ${s*.24} ${s*.04} ${s*.26}Q${-s*.2} ${s*.28} ${-s*.38} ${s*.18}Z`,'#5ea84a',N)+C(s*.24,-s*.16,1.8,INK,N)+[-.06,.04,.14].map(u=>P(`M${s*u} ${-s*.04+s*u*.4}l${s*.04} ${-s*.08}l${s*.04} ${s*.06}Z`,'#f2b33d',N)).join('');
 case'uni':return P(`M${-s*.24} ${s*.34}Q${-s*.24} ${-s*.06} ${s*.04} ${-s*.12}Q${s*.24} ${-s*.14} ${s*.3} ${s*.02}Q${s*.26} ${s*.1} ${s*.12} ${s*.06}Q${s*.08} ${s*.22} ${s*.16} ${s*.34}Z`,'#fff',N)+P(`M${s*.1} ${-s*.12}L${s*.2} ${-s*.42}L${s*.18} ${-s*.1}Z`,'#f2d15c',N)+P(`M${-s*.02} ${-s*.12}Q${-s*.26} ${-s*.1} ${-s*.3} ${s*.2}Q${-s*.18} ${s*.02} ${-s*.06} ${s*.02}Z`,'#c4a0f0',N)+C(s*.18,-s*.02,1.8,INK,N)+C(s*.24,s*.02,s*.03,'#f49ac1',N);
 default:return'';}};
const pb={sun:'#bfe3f0',boat:'#bfe3f0',mtn:'#bfe3f0',tree:'#dff3f8',house:'#dff3f8',fish:'#bfe3f0',rainbow:'#dff3f8'};
const frm=(x,y,w,h,k,fc='#a5683f',bg)=>picSlot('f',o=>frm0(x,y,w,h,o&&o.m||k,o&&o.c||fc,o&&o.m?undefined:bg));
const frm0=(x,y,w,h,k,fc,bg)=>K(1,R(x-w/2,y,w,h,fc,3)+R(x-w/2+6,y+6,w-12,h-12,bg||pb[k]||W,1)+`<g transform="translate(${x} ${y+h/2})">${mot(k,w/2-6,h/2-6)}</g>`+R(x-w/2+6,y+6,w-12,h-12,'none',1));
const frmR=(x,y,r,k,fc='#e8b93a')=>picSlot('r',o=>frmR0(x,y,r,o&&o.m||k,o&&o.c||fc));
const frmR0=(x,y,r,k,fc)=>K(1,C(x,y,r,fc)+C(x,y,r-6,pb[k]||W)+`<g transform="translate(${x} ${y})">${mot(k,r*.7,r*.7)}</g>`);
const gal=(x,y,list)=>list.map(([dx,dy,w,h,k,fc])=>frm(x+dx,y+dy,w,h,k,fc)).join('');
const note=(x,y,c='#f7e08a',r=0)=>K(1,G(x,y,1,R(-14,-14,28,28,c,2)+R(-14,-14,28,6,dk(c,.12),1,N)+thin('M-8 -2h16M-8 5h11',dk(c,.4),1.8),r));
const kidArt=k=>{const a=[R(-32,-24,64,48,'#fff',2)];
 if(k==='sun')a.push(C(-14,-8,8,'#f2d15c',N)+thin('M-14 -20v-3M-2 -8h3M-26 -8h-3M-6 -16l2 -2M-22 -16l-2 -2','#f2b33d',2)+thin('M-28 16q14 -10 28 -2t28 -4','#5ea84a',3));
 if(k==='house')a.push(thin('M-14 16v-18h24v18M-18 -2l16 -14l16 14','#e05a47',2.6)+thin('M-4 16v-8h6v8','#8a5a3b',2.4)+C(18,-12,5,'#f2d15c',N));
 if(k==='flower')a.push(thin('M0 18V-2','#5ea84a',3)+petals(5,0,-8,7,5,6,'#ff6f91')+C(0,-8,4,'#f2d15c',N));
 if(k==='rainbow')a.push(['#e05a47','#f2d15c','#5ea84a','#4fa3e0'].map((c,i)=>thin(`M${-22+i*5} 14A${22-i*5} ${22-i*5} 0 0 1 ${22-i*5} 14`,c,3.4)).join(''));
 if(k==='cat')a.push(thin('M-10 14q-4 -18 10 -18t10 18M-10 -2l2 -10l6 6M10 -2l-2 -10l-6 6','#f2a65a',2.8)+C(-4,0,1.4,INK,N)+C(4,0,1.4,INK,N));
 if(k==='fam')a.push([-14,0,14].map((u,i)=>C(u,-8+(i===1?3:0),5,'#f5c9a0',N)+thin(`M${u} ${-3+(i===1?3:0)}v12M${u-6} ${4}h12M${u} ${9}l-5 8M${u} ${9}l5 8`,['#e05a47','#4fa3e0','#9b7ad8'][i],2.2)).join(''));
 if(k==='car')a.push(thin('M-22 8h44v-8l-8 -2l-6 -8h-16l-6 8l-8 2Z','#4fa3e0',2.8)+C(-12,10,4,INK,N)+C(12,10,4,INK,N));
 if(k==='heart')a.push(P(HEART(0,-2,9),'#ff6f91',N)+P(HEART(-18,8,4),'#f49ac1',N)+P(HEART(18,-10,4),'#e05a47',N));
 if(k==='star')a.push(P(STAR(0,0,15),'#f2d15c',N)+thin('M-20 -14l2 2M20 12l-2 -2M18 -14l-2 2',  '#f2b33d',2));
 if(k==='fish')a.push(thin('M-16 0q14 -14 30 0q-16 14 -30 0zM-16 0l-8 -7v14z','#4fa3e0',2.8)+C(8,-2,1.6,INK,N)+thin('M-28 16q8 -4 14 0t14 0t14 0t14 0','#7cc3f0',2));
 if(k==='tree')a.push(thin('M0 18v-16','#8a5a3b',3.6)+C(0,-8,12,'#5ea84a',N)+C(-5,-10,2.4,'#e05a47',N)+C(6,-4,2.4,'#e05a47',N)+thin('M-28 18h56','#8cc96b',3));
 if(k==='boat')a.push(thin('M-18 8h36l-6 8h-24zM0 8v-26l14 20h-14','#e05a47',2.6)+thin('M-28 18q7 -4 14 0t14 0t14 0t14 0','#4fa3e0',2.2));
 return a.join('')};
const kidpic=(x,y,k,r=0)=>picSlot('k',o=>kidpic0(x,y,o&&o.m||k,r));
const kidpic0=(x,y,k,r)=>K(1,G(x,y,1,kidArt(k)+R(-36,-28,16,8,'#f7f2e8',1,`${N} opacity=".8"`)+R(20,-28,16,8,'#f7f2e8',1,`${N} opacity=".8"`),r));
const cal=(x,y)=>K(1,G(x,y,1,R(-28,0,56,72,'#fff',3)+R(-28,0,56,16,'#e05a47',3)+[0,1,2,3].map(r=>[0,1,2,3,4].map(c=>R(-22+c*9.5,22+r*11,6,6,(r*5+c)===8?'#e05a47':'#d9d2c5',1,N)).join('')).join('')+C(-14,0,2.5,INK,N)+C(14,0,2.5,INK,N)));
const clock=(x,y,r=26,c=W,fr)=>K(1,C(x,y,r,fr||c)+(fr?C(x,y,r-5,c):'')+[0,1,2,3].map(i=>{const a=i*Math.PI/2;return thin(`M${f1(x+Math.cos(a)*(r-7))} ${f1(y+Math.sin(a)*(r-7))}L${f1(x+Math.cos(a)*(r-11))} ${f1(y+Math.sin(a)*(r-11))}`,INK,2)}).join('')+thin(`M${x} ${y}V${y-r*.55}M${x} ${y}L${f1(x+r*.4)} ${f1(y+r*.15)}`,INK,2.6)+C(x,y,2.2,INK,N));
const knob=(x,y,c='#a5683f')=>C(x,y,5,c);
/* ein Bild, das jetzt eine echte Sache ist: Nummer trotzdem weiterzählen, damit die anderen Bilder ihre Nummer behalten */
const picSkip=()=>{if(PICX.r)PICX.n++;return''};
const hookI={
 bag:c=>P('M-14 30Q0 -6 14 30','none','style="fill:none;stroke:#3b2622;stroke-width:3"')+R(-20,26,40,34,c,8)+P('M-20 34h40v-6q0 -2 -2 -2h-36q-2 0 -2 2Z',dk(c,.15))+C(0,38,3,'#f2d15c'),
 scarf:c=>R(-9,0,16,74,c,6)+R(4,0,14,58,dk(c,.1),6)+thin('M-9 20h16M-9 40h16M-9 60h16M4 18h14M4 38h14',lt(c,.4),3),
 hat:c=>E(0,18,24,6,dk(c,.12))+P('M-14 18q0 -18 14 -18t14 18Z',c)+R(-14,12,28,5,'#fff',2,`${N} opacity=".6"`),
 keys:c=>C(0,8,7,'none','style="fill:none;stroke:#9aa3ad;stroke-width:3"')+R(-6,12,5,20,'#e8b93a',2)+R(2,12,5,16,'#9aa3ad',2)+R(-14,8,10,14,c,3),
 umbrella:c=>thin('M0 0q-8 0 -8 8',INK,3)+P('M-6 8L-14 70L0 76L14 70L6 8Z',c)+thin('M0 8V76',dk(c,.3),2),
 apron:c=>thin('M-10 0Q0 12 10 0',INK,2)+P('M-14 10h28v12l8 6v40h-44v-40l8 -6Z',c)+R(-10,40,20,14,lt(c,.3),3),
 towel:c=>P('M-16 0h32v58q-16 6 -32 0Z',c)+thin('M-16 48q16 6 32 0',lt(c,.4),3),
 leash:c=>thin('M0 0q-16 20 -6 40q8 14 -4 30',c,4)+R(-10,66,10,8,'#9aa3ad',2),
 cap:c=>P('M-16 22q0 -20 16 -20t16 20Z',c)+P('M8 20h18q0 6 -6 6h-12Z',dk(c,.15))+C(0,4,3,dk(c,.2)),
 jacket:c=>P('M-22 4l12 -4l10 6l10 -6l12 4l6 50h-12l-2 -24v34h-28v-34l-2 24h-12Z',c)+thin('M0 6V62',dk(c,.3),2)+C(-4,22,2,INK,N)+C(-4,36,2,INK,N),
 rucksack:c=>R(-18,8,36,44,c,10)+R(-12,30,24,16,dk(c,.12),5)+thin('M-10 8q10 -14 20 0',INK,3),
 coil:c=>thin('M0 0v8',INK,2)+E(0,30,20,22,'none',`style="fill:none;stroke:${c};stroke-width:5"`)+E(0,32,14,16,'none',`style="fill:none;stroke:${c};stroke-width:5"`)+thin('M10 50q6 16 -2 26',c,5),
 net:c=>thin('M0 0V60',INK,3)+E(0,66,14,10,'none','style="fill:none;stroke:#3b2622;stroke-width:2.4;stroke-dasharray:3 3"'),
};
const hook=(x,y,k,c='#e05a47')=>K(1,G(x,y,1,(hookI[k]||hookI.bag)(c))+knob(x,y));
const shelf=(x1,x2,y,c='#b5734a')=>K(1,R(x1,y,x2-x1,10,c,3)+P(`M${x1+14} ${y+10}v14l14 -14Z`,dk(c,.15))+P(`M${x2-14} ${y+10}v14l-14 -14Z`,dk(c,.15)));
const bk=(x,y,n,k=0,s=1)=>K(n,s===1?books(x,y,n,k):G(x,y,s,books(0,0,n,k)));
const bkS=(x,y,n,k=0)=>{let s='';for(let i=0;i<n;i++){const w=50+((i*17+k*7)%20),h=10+(i+k)%3*2;s+=R(x-w/2+((i*7)%9)-4,y-(i+1)*14,w,h+2,BC[(i+k+3)%BC.length],3)}return K(n,s)};
const bunt=(x1,x2,y,c=7)=>K(1,dBunting(x1,x2,y,c));
const fairy=(x1,x2,y,s=40)=>K(1,dFairy(x1,x2,y,s));
const stk=(x,y,k,c,s=1)=>K(1,G(x,y,s,{star:P(STAR(0,0,16),c||'#f2d15c',N),moon:P('M4 -16A16 16 0 1 0 6 14A12 12 0 1 1 4 -16Z',c||'#f2d15c',N),cloud:P('M-20 8q-6 -14 8 -16q4 -12 16 -6q12 -6 16 6q10 2 4 16Z',c||'#fff',N),heart:P(HEART(0,0,12),c||'#ff8fa3',N),butterfly:E(-8,-6,8,10,c||'#9b7ad8',N)+E(8,-6,8,10,c||'#9b7ad8',N)+E(-6,8,6,7,lt(c||'#9b7ad8',.3),N)+E(6,8,6,7,lt(c||'#9b7ad8',.3),N)+R(-1.5,-10,3,22,INK,1.5,N),flower:petals(5,0,0,8,6,8,c||'#ff8fa3')+C(0,0,5,'#f2d15c',N),fish:P('M-14 0Q0 -12 12 0Q0 12 -14 0ZM-13 0l-8 -7v14Z',c||'#f2a65a',N)+C(5,-2,1.6,INK,N),dino:P('M-22 10q2 -14 16 -14q4 -12 14 -10q8 2 6 10q-4 2 -8 0v10q10 2 12 6h-40Z',c||'#8cc96b',N)}[k]));
const vent=(x,y)=>K(1,G(x,y,1,R(-30,-14,60,28,'#e8e2d6',4)+thin('M-22 -6h44M-22 0h44M-22 6h44','#b9b0a2',2.4)));
const thermo=(x,y)=>K(1,G(x,y,1,R(-14,-20,28,40,'#fbf8f2',6)+C(0,-4,8,'#ece5d8')+thin('M0 -4l4 -4',INK,2)+R(-8,8,16,6,'#7fd3ea',2,N)));
const smoke=(x,y=18)=>K(1,G(x,y,1,R(-18,0,36,9,'#fbf8f2',3)+E(0,9,16,5,'#f2eee6')+C(10,5,2,'#e05a47',N)));
const web=(x,y,s=1,fl=1)=>K(1,G(x,y,1,`<g transform="scale(${fl*s} ${s})">`+thin('M0 0L70 0M0 0L62 34M0 0L36 62M0 0L0 72','#9aa3ad',1.6)+[22,42,62].map(r=>thin(`M${r} 0Q${r*.82} ${r*.2} ${r*.88} ${r*.48}Q${r*.6} ${r*.62} ${r*.5} ${r*.86}Q${r*.18} ${r*.86} 0 ${r}`,'#9aa3ad',1.4)).join('')+'</g>'));
const spider=(x,y,len=40)=>K(1,thin(`M${x} ${y}v${len}`,'#9aa3ad',1.4)+thin(`M${x-9} ${y+len-4}l-4 -5M${x-9} ${y+len+2}l-6 1M${x-8} ${y+len+7}l-4 6M${x+9} ${y+len-4}l4 -5M${x+9} ${y+len+2}l6 1M${x+8} ${y+len+7}l4 6`,INK,2)+E(x,y+len+3,8,7,INK,N)+C(x-3,y+len,1.6,'#fff',N)+C(x+3,y+len,1.6,'#fff',N));
const mhole=(x,y)=>K(2,G(x,y,1,P('M-18 0V-14q0 -14 18 -14t18 14V0Z','#3b2622')+C(-6,-10,5,'#9aa3ad',N)+C(-13,-15,3.5,'#c5ccd3',N)+C(-4,-12,1.2,'#fff',N)+P('M-2 -6q10 6 22 2','none','style="fill:none;stroke:#9aa3ad;stroke-width:2"')));
const plant=(x,y,c,s)=>K(1,dPlantS(x,y,c,s));
const cact=(x,y)=>K(1,dCactus(x,y));
const jar=(x,y,c,h)=>K(1,dJar(x,y,c,h)),mug=(x,y,c)=>K(1,dMug(x,y,c)),vase=(x,y,c,f)=>K(1,dVase(x,y,c,f)),bottle=(x,y,c)=>K(1,dBottle(x,y,c)),can=(x,y,c)=>K(1,dCan(x,y,c));
const candle=(x,y,c)=>K(1,dCandle(x,y,c)),bowl=(x,y,c)=>K(1,dBowl(x,y,c)),duck=(x,y)=>K(1,dDuck(x,y)),trophy=(x,y)=>K(1,dTrophy(x,y)),basket=(x,y,w,c,f)=>K(1,dBasket(x,y,w,c,f));
const fs=(x,y,c,i)=>K(1,dFrameS(x,y,c,i)),toy=(x,y,c)=>K(1,dToy(x,y,c)),teapot=(x,y,c)=>K(1,dTeapot(x,y,c)),box=(x,y,c,w,h)=>K(1,dBox(x,y,c,w,h)),spray=(x,y,c)=>K(1,dSpray(x,y,c)),fishS=(x,y,c)=>K(1,dFish(x,y,c));
const shoe=(x,y,c)=>K(1,dShoe(x,y,c)),bird=(x,y,c)=>K(1,dBird(x,y,c)),cat=(x,y,c)=>K(1,dCat(x,y,c)),hangPl=(x,l,c)=>K(1,dHangPlant(x,l,c)),lampC=(x,l,c)=>K(1,dLamp(x,l,c)),poster=(x,y,w,h,bg,inn)=>K(1,dPoster(x,y,w,h,bg,inn));

/* ---------- Kleinkram zum Hinstellen ---------- */
const alarm=(x,y,c='#e05a47')=>K(1,G(x,y,1,C(-12,-34,6,c)+C(12,-34,6,c)+C(0,-18,16,c)+C(0,-18,11,W)+thin('M0 -18v-7M0 -18l5 3',INK,2)+R(-12,-4,5,5,INK,1,N)+R(7,-4,5,5,INK,1,N)));
const radio=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,R(-26,-30,52,30,c,6)+C(-11,-15,9,dk(c,.25))+thin('M-16 -15h10M-11 -20v10',lt(c,.3),1.6)+R(4,-24,16,6,'#fff8d6',2)+C(8,-10,3,W)+C(16,-10,3,W)+thin('M18 -30l10 -18',INK,2)));
const globe=(x,y)=>K(1,G(x,y,1,E(0,-3,14,4,'#a5683f')+R(-2,-14,4,12,'#a5683f')+C(0,-32,17,'#7cc3f0')+P('M-10 -40q8 -6 12 2q-6 4 -2 10q-8 2 -10 -12ZM4 -26q8 -4 10 4q-6 6 -10 -4Z','#8cc96b',N)+P('M-18 -32A18 18 0 0 0 16 -22','none','style="fill:none;stroke:#e8b93a;stroke-width:3"')));
const figur=(x,y,c='#c08a52')=>K(1,G(x,y,1,E(0,-12,12,12,c)+C(0,-30,10,c)+C(-8,-38,4,c)+C(8,-38,4,c)+C(-3,-31,1.4,INK,N)+C(3,-31,1.4,INK,N)+E(0,-27,3,2,lt(c,.4),N)));
const bunny=(x,y,c='#fff')=>K(1,G(x,y,1,E(0,-12,12,12,c)+C(0,-28,9,c)+E(-4,-44,3,9,c)+E(4,-44,3,9,c)+C(-3,-29,1.4,INK,N)+C(3,-29,1.4,INK,N)+C(0,-25,1.6,'#ff8fa3',N)));
const snowg=(x,y)=>K(1,G(x,y,1,R(-14,-12,28,12,'#a5683f',3)+C(0,-26,15,'#dff3fa')+P('M-6 -18l6 -14l6 14Z','#5e9a6a',N)+C(-6,-32,1.5,'#fff',N)+C(5,-36,1.5,'#fff',N)+C(8,-24,1.5,'#fff',N)));
const piggy=(x,y,c='#ff8fa3')=>K(1,G(x,y,1,E(0,-14,18,13,c)+E(16,-14,5,6,lt(c,.2))+P('M-8 -26l2 -8l6 6Z',c)+R(-10,-4,5,5,dk(c,.15),1)+R(6,-4,5,5,dk(c,.15),1)+R(-4,-27,8,2.5,INK,1,N)+C(9,-17,1.4,INK,N)));
const lampS=(x,y,c='#f2b33d')=>K(1,G(x,y,1,E(0,-3,14,4,'#9aa3ad')+R(-2,-34,4,32,'#9aa3ad')+P('M-18 -34h36l-8 -22h-20Z',c)+E(0,-34,15,3,'#fff3b0',N)));
const hourglass=(x,y)=>K(1,G(x,y,1,R(-12,-40,24,5,'#a5683f',2)+R(-12,-5,24,5,'#a5683f',2)+P('M-9 -35h18q0 10 -8 15q8 5 8 15h-18q0 -10 8 -15q-8 -5 -8 -15Z','#e8f6fb')+P('M-6 -6h12q-2 -6 -6 -8q-4 2 -6 8Z','#f2b33d',N)));
const shell=(x,y,c='#f7c6a3')=>K(1,G(x,y,1,P('M-12 0q-4 -16 12 -20q16 4 12 20Z',c)+thin('M0 -18V-2M-6 -16l3 14M6 -16l-3 14',dk(c,.2),1.6)));
const stone=(x,y,c='#b9b0a2',s=1)=>K(1,G(x,y,s,P('M-12 0q-4 -12 8 -14q12 -2 16 6q2 8 -4 8Z',c)+E(-2,-9,4,2,'#fff',`${N} opacity=".4"`)));
const ballS=(x,y,r=12,c='#e05a47')=>K(1,C(x,y-r,r,c)+P(`M${x-r} ${y-r}q${r} ${r*.6} ${r*2} 0`,'none',`style="fill:none;stroke:#fff;stroke-width:${Math.max(2,r*.22)}"`)+C(x-r*.35,y-r*1.35,r*.22,'#fff',`${N} opacity=".5"`));
const blocks=(x,y)=>K(3,G(x,y,1,R(-30,-22,22,22,'#e05a47',3)+R(-6,-22,22,22,'#4fa3e0',3)+R(-18,-44,22,22,'#f2d15c',3)+P('M-24 -8h10l-5 -9Z','#fff',N)+C(5,-11,5,'#fff',N)+P(STAR(-7,-33,6),'#fff',N)));
const car=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,P('M-24 -8v-8q0 -4 4 -4h6l6 -8h14l8 8h6q4 0 4 4v8Z',c)+P('M-12 -21l4 -5h6v5ZM2 -21v-5h6l4 5Z','#dff3fa',N)+C(-12,-6,6,INK)+C(12,-6,6,INK)+C(-12,-6,2,'#cfd6dd',N)+C(12,-6,2,'#cfd6dd',N)));
const slip=(x,y,c='#ff8fa3')=>K(1,G(x,y,1,E(-12,-5,13,6,c)+E(12,-4,13,6,c)+P('M-20 -6q8 -10 16 0Z',lt(c,.3))+P('M4 -5q8 -10 16 0Z',lt(c,.3))+C(-12,-10,3,'#fff',N)+C(12,-9,3,'#fff',N)));
const sockF=(x,y,c='#4fa3e0',r=0)=>K(1,G(x,y,1,P('M-6 -30h12v20q0 4 6 4h8q6 0 6 6t-6 6h-16q-10 0 -10 -10Z',c)+R(-6,-30,12,7,'#fff',2)+thin('M-6 -18h12',lt(c,.4),2.4),r));
const crayons=(x,y)=>K(3,G(x,y,1,R(-16,-26,32,26,'#f2d15c',3)+['#e05a47','#4fa3e0','#8cc96b','#9b7ad8'].map((c,i)=>R(-12+i*7,-36,5,14,c,1)+P(`M${-12+i*7} -36l2.5 -5l2.5 5Z`,c,N)).join('')+R(-16,-20,32,8,'#4fa3e0',1,N)+G(26,-3,1,R(-14,-3,28,6,'#e05a47',2)+P('M14 -3l6 3l-6 3Z','#e05a47',N),-8)+G(-30,-3,1,R(-12,-3,24,6,'#8cc96b',2)+P('M-12 -3l-6 3l6 3Z','#8cc96b',N),6)));
const paperF=(x,y,k='sun',r=0)=>K(1,G(x,y,1,`<g transform="translate(0 -11) scale(1 .45)">${kidArt(k)}</g>`,r));
const bookF=(x,y,c='#4fa3e0',r=0)=>K(1,G(x,y,1,P('M-30 0l4 -12h26v12ZM30 0l-4 -12h-26v12Z',c)+P('M-26 -12h26v10h-28ZM26 -12h-26v10h28Z','#fff',N)+thin('M-20 -8h16M-20 -5h14M4 -8h16M4 -5h14','#c9bfae',1.4)+thin('M0 -12V0',INK,2),r));
const pillowF=(x,y,c='#9b7ad8')=>K(1,G(x,y,1,P('M-34 0q-6 -16 4 -24q30 -6 60 0q10 8 4 24q-34 6 -68 0Z',c)+C(0,-12,4,dk(c,.2),N)));
const yarn=(x,y,c='#e05a47')=>K(1,G(x,y,1,C(0,-13,13,c)+thin('M-10 -20q10 4 20 0M-12 -12q12 6 24 0M-8 -4q8 4 16 0',dk(c,.2),1.8)+thin('M12 -6q12 4 18 6',c,2)));
const bone=(x,y,r=0)=>K(1,G(x,y,1,P('M-16 -9a5 5 0 1 1 3 -7l26 0a5 5 0 1 1 3 7a5 5 0 1 1 -3 7l-26 0a5 5 0 1 1 -3 -7Z','#f7f2e8'),r));
const petbowl=(x,y,c='#4fa3e0',f='#a5683f')=>K(1,G(x,y,1,P('M-24 -14h48l-6 14h-36Z',c)+E(0,-14,24,6,lt(c,.3))+E(0,-14,18,4,f,N)));
const mat=(x,y,w=180,c='#a5683f',txt)=>K(1,G(x,y,1,P(`M${-w/2} 0l14 -26h${w-28}l14 26Z`,c)+P(`M${-w/2+16} -6l9 -15h${w-50}l9 15Z`,dk(c,.12),N)));

/* ---------- Küche ---------- */
const spice=(x,y,c='#e05a47')=>K(1,G(x,y,1,R(-8,-24,16,24,'#f4efe6',3)+R(-8,-30,16,8,c,2)+R(-8,-16,16,8,lt(c,.45),1,N)));
const rack=(x,y,cols)=>{let s=R(x-8,y,cols.length*20+16,8,'#b5734a',3);cols.forEach((c,i)=>s+=spice(x+8+i*20,y,c));return K(1,s)};
const pan=(x,y,c='#3b3f46',r=26)=>K(1,G(x,y,1,thin(`M0 0V${r*.3}`,INK,2)+R(-4,r*.3,8,r*.9,c,3)+C(0,r*1.2+r,r,c)+C(0,r*1.2+r,r*.7,dk(c,.2),N)));
const ladle=(x,y)=>K(1,G(x,y,1,R(-3,0,6,52,'#9aa3ad',3)+P('M-12 50q0 16 12 16t12 -16Z','#9aa3ad')));
const spoonW=(x,y)=>K(1,G(x,y,1,R(-3,0,6,48,'#d39a68',3)+E(0,56,9,12,'#d39a68')));
const whisk=(x,y)=>K(1,G(x,y,1,R(-3,0,6,22,'#e05a47',3)+thin('M0 22q-14 22 0 34q14 -12 0 -34M0 22q-6 20 0 34q6 -14 0 -34','#9aa3ad',2)));
const towel=(x,y,c='#e05a47',chk=1)=>K(1,G(x,y,1,P('M-14 0h28v52q-14 4 -28 0Z',chk?'#fff':c)+(chk?thin('M-14 12h28M-14 26h28M-14 40h28M-6 0v54M6 0v54',c,3):thin('M-14 40h28',lt(c,.4),3))+R(-16,-4,32,8,'#b5734a',3)));
const board=(x,y,c='#d39a68')=>K(1,G(x,y,1,P('M-22 0v-60q0 -10 10 -10h24q10 0 10 10v60Z',c)+C(0,-58,5,dk(c,.3))+thin('M-14 -40v30M10 -44v34',dk(c,.12),2)));
const fr={apple:s=>C(0,-12,12,'#e63946')+thin('M0 -24q2 -6 5 -7',INK,2)+P('M2 -25q8 -6 12 0q-6 4 -12 0Z','#5e9a6a',N)+C(-4,-16,3,'#fff',`${N} opacity=".5"`),
 orange:s=>C(0,-12,12,'#f2a65a')+C(0,-23,2,'#5e9a6a',N)+C(-4,-15,3,'#fff',`${N} opacity=".4"`),
 lemon:s=>E(0,-10,14,10,'#f2d15c')+E(-14,-10,3,2,'#f2d15c',N)+E(14,-10,3,2,'#f2d15c',N),
 pear:s=>P('M0 -30q-5 0 -5 8q0 4 -5 9q-4 6 -1 11q3 3 11 3t11 -3q3 -5 -1 -11q-5 -5 -5 -9q0 -8 -5 -8Z','#b5d65a'),
 banana:s=>P('M-18 -4q16 10 34 -14q2 4 -2 8q-14 18 -34 10Z','#f2d15c')+R(14,-22,4,6,'#8a5a3b',1,N),
 tomato:s=>C(0,-11,11,'#e63946')+P('M-6 -21l6 3l6 -3l-2 5h-8Z','#5e9a6a',N),
 carrot:s=>P('M-4 -2l-4 -26h16l-4 26Z','#f2a65a')+P('M-2 -28q-6 -10 -2 -14M2 -28q2 -10 6 -12','none','style="fill:none;stroke:#5e9a6a;stroke-width:3"'),
 grapes:s=>[[-6,-22],[6,-22],[0,-14],[-8,-12],[8,-12],[0,-4]].map(([a,b])=>C(a,b,6,'#8e5bc4')).join(''),
 egg:s=>E(0,-10,8,10,'#fbf3e4'),
 cheese:s=>P('M-16 0v-16l30 -8v24Z','#f7d16a')+C(-6,-8,3,'#e8b93a',N)+C(6,-12,2,'#e8b93a',N),
 melon:s=>P('M-18 -4a18 18 0 0 0 36 0Z','#8cc96b')+P('M-14 -4a14 14 0 0 0 28 0Z','#ff6f91',N)+C(-5,0,1.5,INK,N)+C(4,1,1.5,INK,N)};
const fruit=(x,y,k='apple')=>K(1,G(x,y,1,(fr[k]||fr.apple)()));
const eggs=(x,y)=>K(1,G(x,y,1,R(-30,-14,60,14,'#c9b28e',3)+[-18,-6,6,18].map(u=>E(u,-18,6,8,'#fbf3e4')).join('')+R(-30,-10,60,10,'#d8c4a0',2)));
const loaf=(x,y)=>K(1,G(x,y,1,P('M-26 0q-6 -24 26 -26q32 2 26 26Z','#d9a05b')+thin('M-14 -16l6 -6M-2 -18l6 -6M10 -16l6 -6','#b8742f',2.4)));
const oil=(x,y,c='#e8c36a')=>K(1,G(x,y,1,P('M-9 0v-28q0 -6 5 -8v-10h8v10q5 2 5 8v28Z',c)+R(-5,-50,10,6,'#5e9a6a',2)+R(-9,-22,18,10,W,2,N)));
const plates=(x,y,c='#fff')=>K(1,G(x,y,1,[0,1,2,3].map(i=>E(0,-4-i*6,26,6,i%2?c:lt('#4fa3e0',.75))).join('')));
const cupH=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,thin('M0 0v6',INK,2)+R(-10,6,20,22,c,4)+P('M10 10q8 0 8 7t-8 7','none',`style="fill:none;stroke:${dk(c,.15)};stroke-width:3"`)));
const cookie=(x,y)=>K(1,G(x,y,1,R(-18,-38,36,38,'#e8f6fb',8)+R(-12,-46,24,10,'#d39a68',4)+[[-7,-14],[6,-10],[0,-24]].map(([a,b])=>C(a,b,7,'#d9a05b')+C(a-2,b,1.5,'#5a3520',N)).join('')+R(-14,-34,6,26,'#fff',3,`${N} opacity=".4"`)));
const herb=(x,y,c='#e8743b',k=0)=>K(1,plantFix(x,y,.215,[9,13,9][k]??9,c));
const roll=(x,y)=>K(1,G(x,y,1,R(-4,-46,8,6,'#9aa3ad',2)+R(-16,-40,32,38,'#fff',6)+R(-16,-40,10,38,'#f1ece3',4,N)+R(-3,-2,6,6,'#9aa3ad',2)));
const jamJ=(x,y,c='#c0392b')=>K(1,G(x,y,1,R(-11,-26,22,26,c,4)+P('M-13 -26h26l-4 -6h-18Z','#fff')+thin('M-13 -26q13 4 26 0','#e05a47',2)+R(-7,-18,14,8,W,2,N)));
const sack=(x,y,c='#e8dccb',t='')=>K(1,G(x,y,1,P('M-22 0q-6 -30 4 -44l-4 -8h44l-4 8q10 14 4 44Z',c)+thin('M-14 -44h28',dk(c,.3),3)+(t?`<text x="0" y="-16" font-size="12" text-anchor="middle" fill="${INK}" font-family="Fredoka,sans-serif" font-weight="600">${t}</text>`:'')));

/* ---------- Bad ---------- */
const tbrush=(x,y,c='#7cc3f0')=>K(2,G(x,y,1,R(-6,-40,4,30,'#e05a47',2)+R(-10,-46,10,8,'#fff',2)+R(3,-42,4,32,'#8cc96b',2)+R(2,-48,10,8,'#fff',2)+P('M-12 0l-2 -24h28l-2 24Z',c)));
const soap=(x,y,c='#ff8fa3')=>K(1,G(x,y,1,E(0,-3,18,4,'#e8f6fb')+R(-13,-14,26,12,c,6)+C(14,-20,4,'#e8f6fb',N)+C(20,-26,3,'#e8f6fb',N)));
const shamp=(x,y,c='#9b7ad8')=>K(1,G(x,y,1,R(-11,-40,22,40,c,8)+R(-5,-48,10,9,'#fff',2)+R(-7,-30,14,14,W,3,N)));
const sponge=(x,y)=>K(1,G(x,y,1,R(-16,-12,32,12,'#f2d15c',4)+R(-16,-16,32,5,'#8cc96b',2)+C(-6,-6,1.5,'#d9b23a',N)+C(6,-5,1.5,'#d9b23a',N)));
const tpaper=(x,y)=>K(1,G(x,y,1,R(-22,-4,44,6,'#9aa3ad',3)+C(0,14,16,'#fff')+C(0,14,5,'#e8e2d6')+P('M-16 14v26h14v-26','#fff')));
const towelR=(x,y,c='#7cc3f0',w=70)=>K(1,G(x,y,1,R(-w/2-8,-4,w+16,8,'#9aa3ad',4)+P(`M${-w/2} 0h${w}v70h${-w}Z`,c)+thin(`M${-w/2} 56h${w}`,lt(c,.4),3)));
const comb=(x,y)=>K(1,G(x,y,1,R(-16,-8,32,6,'#ff8fa3',2)+thin('M-13 -2v6M-8 -2v6M-3 -2v6M2 -2v6M7 -2v6M12 -2v6','#ff8fa3',2)));
const boat=(x,y,c='#e05a47')=>K(1,G(x,y,1,P('M-20 -12h40l-8 12h-24Z',c)+thin('M0 -12V-38',INK,2)+P('M2 -36l14 18h-14Z','#fff')));
const bubble=(x,y,r=8)=>K(0,C(x,y,r,'#eaf8ff',`opacity=".8"`)+C(x-r*.3,y-r*.3,r*.25,'#fff',N));

/* ---------- Draußen ---------- */
const gt=(x,y,c='#5ea84a')=>thin(`M${x-6} ${y}q-2 -10 -6 -14M${x} ${y}v-16M${x+6} ${y}q2 -10 6 -14`,c,2.6);
const flw=(x,y,c='#ff6f91',h=40)=>K(1,G(x,y,1,thin(`M0 0Q4 ${-h/2} 0 ${-h}`,'#4f8a5c',3)+E(6,-h*.4,7,3.5,'#5ea84a',N)+petals(5,0,-h,7,5,6.5,c)+C(0,-h,4.5,'#f2d15c',N)));
const tulip=(x,y,c='#e05a47',h=42)=>K(1,G(x,y,1,thin(`M0 0V${-h}`,'#4f8a5c',3)+P(`M-4 -6q-10 -12 -6 -22q6 8 6 20Z`,'#5ea84a',N)+P(`M-9 ${-h}q-2 -16 4 -18l5 6l5 -6q6 2 4 18q-9 8 -18 0Z`,c)));
const bush=(x,y,s=1,c='#5e9a6a',b)=>K(1,G(x,y,s,C(-24,-20,22,c)+C(22,-22,24,c)+C(0,-36,26,lt(c,.08))+R(-44,-14,88,14,c,7,N)+(b?[[-22,-28],[12,-40],[26,-20],[-4,-18],[-30,-12]].map(([a,q])=>C(a,q,4,b,N)).join(''):'')+P('M-16 -52q10 -8 22 -4','none','style="fill:none;stroke:#fff;stroke-width:3;opacity:.35"')));
const rock=(x,y,s=1,c='#b9b0a2')=>K(1,G(x,y,s,P('M-30 0q-6 -22 12 -30q20 -8 36 4q14 12 8 26Z',c)+P('M-14 -22q10 -6 20 -2','none','style="fill:none;stroke:#fff;stroke-width:3;opacity:.45"')));
const mush=(x,y,c='#e63946',s=1)=>K(1,G(x,y,s,R(-6,-18,12,18,'#fff8e7',4)+P('M-18 -16q0 -18 18 -18t18 18Z',c)+(c==='#e63946'?C(-7,-24,2.6,'#fff',N)+C(6,-27,2.2,'#fff',N)+C(0,-20,1.8,'#fff',N):'')));
const snail=(x,y)=>K(1,G(x,y,1,P('M-22 0q0 -6 10 -6h22q8 0 10 -8l4 -8q2 6 -2 14q-2 8 -10 8Z','#c9d97a')+C(-4,-16,12,'#d39a68')+thin('M-4 -16m-6 0a6 6 0 1 1 6 6a3 3 0 1 1 -3 -3','#a5683f',2)+thin('M14 -16l2 -8M18 -16l4 -6',INK,1.6)));
const bfly=(x,y,c='#9b7ad8',r=0)=>K(1,G(x,y,1,E(-7,-5,7,9,c)+E(7,-5,7,9,c)+E(-5,6,5,6,lt(c,.35))+E(5,6,5,6,lt(c,.35))+R(-1.5,-9,3,18,INK,1.5,N)+thin('M-1 -9l-4 -6M1 -9l4 -6',INK,1.4),r));
const bug=(x,y,r=0)=>K(1,G(x,y,1,C(0,0,7,'#e63946')+C(0,-7,3.5,INK,N)+thin('M0 -5V7',INK,1.4)+C(-3,1,1.5,INK,N)+C(3,-1,1.5,INK,N)+C(-3,4,1.2,INK,N),r));
const bee=(x,y)=>K(1,G(x,y,1,E(-3,-10,6,5,'#eaf8ff',`opacity=".9"`)+E(4,-10,6,5,'#eaf8ff',`opacity=".9"`)+E(0,0,10,7,'#f2d15c')+thin('M-3 -6v12M3 -6v12',INK,2)+C(9,-1,1.4,INK,N)));
const birdF=(x,y,s=1)=>K(1,thin(`M${x-12*s} ${y-6*s}Q${x-6*s} ${y-10*s} ${x} ${y}Q${x+6*s} ${y-10*s} ${x+12*s} ${y-6*s}`,INK,2.6));
const kite=(x,y,c='#e05a47')=>K(1,G(x,y,1,P('M0 -40l24 30l-24 40l-24 -40Z',c)+P('M0 -40l24 30h-48Z',lt(c,.25),N)+thin('M0 -40V30M-24 -10h48',dk(c,.25),2)+thin('M0 30q-20 30 -6 60q14 30 -10 60','#9aa3ad',1.6)+[[-6,60],[-2,94],[-10,128]].map(([a,b],i)=>P(`M${a-7} ${b-5}l7 5l-7 5ZM${a+7} ${b-5}l-7 5l7 5Z`,CR[i+2],N)).join('')));
const leaf=(x,y,c='#e8a43b',r=0)=>K(1,G(x,y,1,P('M-12 0q2 -12 12 -12q10 0 12 -4q-2 14 -12 16q-6 2 -12 0Z',c)+thin('M-10 -1q10 -4 20 -12',dk(c,.25),1.4),r));
const frog=(x,y)=>K(1,G(x,y,1,E(0,-10,16,11,'#5ea84a')+C(-8,-20,6,'#5ea84a')+C(8,-20,6,'#5ea84a')+C(-8,-21,3,'#fff',N)+C(8,-21,3,'#fff',N)+C(-8,-21,1.5,INK,N)+C(8,-21,1.5,INK,N)+thin('M-6 -10q6 4 12 0',INK,1.6)+E(-12,-1,7,3,'#4f8a5c',N)+E(12,-1,7,3,'#4f8a5c',N)));
const lily=(x,y,s=1,f)=>K(1,G(x,y,s,P('M0 0L22 -4A24 10 0 1 1 18 6Z','#5ea84a')+(f?petals(6,-4,-4,6,4,6,f)+C(-4,-4,3,'#f2d15c',N):'')));
const cone=(x,y)=>K(1,G(x,y,1,E(0,-10,8,12,'#a5683f')+thin('M-6 -16l12 4M-7 -8l14 4M-5 -2l10 3',dk('#a5683f',.3),1.8)));
const vg={carrot:()=>P('M-10 -4q-6 -8 0 -12q2 -12 4 -2M10 -4q6 -8 0 -12q-2 -12 -4 -2','#5ea84a')+P('M-6 0q6 -6 12 0Z','#f2a65a'),
 salad:()=>C(-6,-8,8,'#8cc96b')+C(6,-8,8,'#8cc96b')+C(0,-14,9,'#a7d77e')+thin('M0 -6v-10',lt('#8cc96b',.4),2),
 kohl:()=>C(0,-12,12,'#6fa86a')+thin('M-6 -16q6 -4 12 0M-8 -10q8 -4 16 0',dk('#6fa86a',.2),1.8),
 kuerbis:()=>E(-6,-10,9,10,'#e8743b')+E(6,-10,9,10,'#e8743b')+E(0,-10,7,11,'#f28c45')+thin('M0 -21v-5',INK,3),
 radies:()=>C(0,-6,7,'#e05a47')+thin('M0 -12q-4 -8 -8 -10M0 -12q4 -8 8 -10','#5ea84a',2.6)};
const veg=(x,y,k='salad')=>K(1,G(x,y,1,vg[k]()));
const tl={rake:()=>R(-3,-140,6,140,'#c99a6a',3)+R(-20,-148,40,8,'#9aa3ad',3)+thin('M-16 -140v8M-8 -140v8M0 -140v8M8 -140v8M16 -140v8','#9aa3ad',2.4),
 shovel:()=>R(-3,-120,6,100,'#c99a6a',3)+R(-10,-132,20,12,'#c99a6a',5)+P('M-14 -22h28v14q0 14 -14 18q-14 -4 -14 -18Z','#9aa3ad'),
 broom:()=>R(-3,-140,6,104,'#c99a6a',3)+P('M-16 0l6 -40h20l6 40Z','#e8c36a')+thin('M-8 0l2 -36M0 0v-36M8 0l-2 -36','#c9a23a',1.6)+R(-12,-44,24,8,'#e05a47',3),
 mop:()=>R(-3,-140,6,110,'#7cc3f0',3)+P('M-18 0q0 -30 18 -32q18 2 18 32Z','#fff')+thin('M-10 0v-22M-2 0v-28M6 0v-26M14 0v-16','#e8e2d6',2)};
const tool=(x,y,k='rake',r=0)=>K(1,G(x,y,1,tl[k](),r));
const potF=(x,y,c='#e8743b',f='#ff6f91',s=1)=>K(1,plantFix(x,y,s*.29,4,c,{fl:f}));
const lantern=(x,y,c='#3b3f46')=>K(1,G(x,y,1,R(-11,-32,22,30,'#fff3b0')+R(-11,-32,22,30,'none')+P('M-14 -32h28l-6 -8h-16Z',c)+R(-14,-4,28,5,c,2)+thin('M-6 -40q6 -8 12 0',c,2.4)+C(0,-17,5,'#f2b33d',N)));
const sign=(x,y,t,c='#fff8ec',w=90)=>K(1,G(x,y,1,R(-3,-40,6,40,'#a5683f',2)+R(-w/2,-70,w,34,c,5)+`<text x="0" y="-48" font-size="15" text-anchor="middle" fill="${INK}" font-family="Fredoka,sans-serif" font-weight="600">${t}</text>`));
const wbar=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,P('M-30 -26h50l-6 22h-36Z',c)+thin('M20 -26l22 -10M-26 -4l-10 0',INK,3)+C(-16,-2,7,INK)+C(-16,-2,2.5,'#cfd6dd',N)));
const hose=(x,y,c='#5ea84a')=>K(1,G(x,y,1,R(-6,-50,12,50,'#9aa3ad',2)+C(0,-30,22,'none',`style="fill:none;stroke:${c};stroke-width:6"`)+C(0,-30,14,'none',`style="fill:none;stroke:${c};stroke-width:6"`)+C(0,-30,6,c)));
const cloth=(x1,x2,y,items)=>{let s=thin(`M${x1} ${y}Q${(x1+x2)/2} ${y+24} ${x2} ${y}`,'#9aa3ad',2);const n2=items.length;
 items.forEach(([k,c],i)=>{const t=(i+1)/(n2+1),x=x1+(x2-x1)*t,yy=y+4*24*t*(1-t);s+=G(x,yy,1,{shirt:P('M-16 0l8 -2l8 4l8 -4l8 2l4 12l-8 2v22h-24v-22l-8 -2Z',c),sock:P('M-5 0h10v18q0 4 6 4h4q4 0 4 5t-5 5h-12q-7 0 -7 -8Z',c),towel:P('M-14 0h28v40h-28Z',c)+thin('M-14 32h28',lt(c,.4),2.5),dress:P('M-8 0h16l2 10l8 30h-36l8 -30Z',c),pants:P('M-12 0h24l2 40h-10l-4 -24l-4 24h-10Z',c)}[k]+R(-3,-4,6,8,'#e8b93a',1));n++});
 return s};

/* ---------- Läden, Café, Klinik, Schule ---------- */
const tag=(x,y,t,c='#f2d15c')=>K(1,G(x,y,1,P('M-18 -10h28l8 10l-8 10h-28Z',c)+C(10,0,2.4,W,N)+`<text x="-4" y="4.5" font-size="12" text-anchor="middle" fill="${INK}" font-family="Fredoka,sans-serif" font-weight="600">${t}</text>`));
const cans=(x,y,cols)=>K(cols.length,cols.map((c,i)=>dCan(x+i*30,y,c)).join(''));
const cereal=(x,y,c='#e05a47',k=0)=>K(1,G(x,y,1,R(-14,-46,28,46,c,3)+C(0,-26,8,k?'#f2d15c':'#fff',N)+R(-10,-42,20,6,'#fff',2,N)+R(-10,-10,20,4,lt(c,.4),1,N)));
const bottles=(x,y,cols)=>K(cols.length,cols.map((c,i)=>dBottle(x+i*24,y,c)).join(''));
const cupcake=(x,y,c='#ff8fa3')=>K(1,G(x,y,1,P('M-12 0l-3 -18h30l-3 18Z','#f2b33d')+thin('M-8 -16l2 14M0 -17v15M8 -16l-2 14',dk('#f2b33d',.2),1.6)+P('M-16 -18q-2 -14 16 -18q18 4 16 18Z',c)+C(0,-38,4,'#e63946')+C(-6,-26,1.4,'#fff',N)+C(5,-29,1.4,'#4fa3e0',N)));
const cupS=(x,y,c='#fff')=>K(1,G(x,y,1,E(0,-3,20,5,c)+P('M-13 -4l-2 -18h30l-2 18Z',c)+E(0,-22,15,4,'#8a5a3b',N)+P('M15 -18q8 0 8 6t-8 6','none','style="fill:none;stroke:#3b2622;stroke-width:3"')+thin('M-4 -30q-4 -6 0 -12M4 -30q-4 -6 0 -12','#c9bfae',2)));
const cake=(x,y,c='#ff8fa3')=>K(1,G(x,y,1,E(0,-3,22,5,'#fff')+P('M-16 -6v-20l30 -6v26Z','#f7e4c2')+P('M-16 -26l30 -6v8l-30 6Z',c)+C(0,-34,4,'#e63946')));
const cookieS=(x,y)=>K(1,G(x,y,1,E(0,-5,13,6,'#d9a05b')+C(-4,-6,1.6,'#5a3520',N)+C(4,-4,1.6,'#5a3520',N)+C(1,-8,1.4,'#5a3520',N)));
const menu=(x,y,w,h,lines=4)=>K(1,G(x,y,1,R(-w/2,0,w,h,'#3b3f46',6)+R(-w/2+6,6,w-12,h-12,'#2f3a33',3)+`<text x="0" y="28" font-size="19" text-anchor="middle" fill="#f2d15c" font-family="Fredoka,sans-serif" font-weight="600">Karte</text>`+Array.from({length:lines},(_,i)=>thin(`M${-w/2+18} ${44+i*18}h${w*.45}M${w/2-36} ${44+i*18}h18`,i%2?'#ff8fa3':'#fff',2.6)).join('')));
const pills=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,R(-9,-24,18,24,'#f2a65a',3,`opacity=".9"`)+R(-10,-30,20,8,'#fff',2)+R(-7,-16,14,8,W,2,N)+E(-3,-6,3,2,c,N)));
const aid=(x,y)=>K(1,G(x,y,1,R(-26,-34,52,34,'#fff',5)+R(-26,-34,52,8,'#e05a47',3)+R(-4,-24,8,18,'#e05a47',1,N)+R(-9,-19,18,8,'#e05a47',1,N)));
const eyechart=(x,y)=>K(1,G(x,y,1,R(-34,0,68,96,'#fff',3)+[[16,26],[13,46],[10,62],[8,76],[6,88]].map(([s,yy],i)=>`<text x="0" y="${yy}" font-size="${s+4}" text-anchor="middle" fill="${INK}" font-family="sans-serif" font-weight="700">${['E','F P','T O Z','L P E D','P E C F D'][i]}</text>`).join('')));
const xray=(x,y,k=0)=>K(1,G(x,y,1,R(-30,0,60,76,'#2f3a44',3)+R(-30,0,60,76,'none',3)+(k===0?thin('M-14 14q14 -6 28 0M-16 26q16 -6 32 0M-16 38q16 -6 32 0M-14 50q14 -6 28 0M0 10V64','#e8f6fb',3):k===1?thin('M-4 10v24l-8 30M4 10v24l8 30M-4 34h8','#e8f6fb',4):C(0,30,16,'none','style="fill:none;stroke:#e8f6fb;stroke-width:3"')+thin('M-6 30h4M2 30h4M-4 40q4 4 8 0','#e8f6fb',3))));
const card=(x,y,c='#ff8fa3',k='heart')=>K(1,G(x,y,1,P('M-16 0v-30l16 -4v34ZM16 0v-30l-16 -4v34Z',c)+(k==='heart'?P(HEART(-7,-16,5),'#fff',N):P(STAR(8,-16,7),'#fff',N))));
const steth=(x,y)=>K(1,G(x,y,1,thin('M-8 0q-10 30 6 44q12 8 16 -4M8 0q8 26 -2 40','#3b3f46',3.4)+C(14,42,7,'#9aa3ad')+C(-8,0,3,INK,N)+C(8,0,3,INK,N))+knob(x,y-4));
const sanit=(x,y)=>K(1,G(x,y,1,R(-10,-34,20,34,'#dff3fa',5)+R(-6,-44,12,10,'#fff',2)+R(4,-44,12,5,'#fff',2)+R(-7,-24,14,10,'#7cc3f0',2,N)));
const gloves=(x,y)=>K(1,G(x,y,1,R(-24,-26,48,26,'#7cc3f0',3)+P('M-6 -26q2 -14 8 -14q6 0 4 14Z','#dff3fa')));
const band=(x,y)=>K(1,G(x,y,1,C(0,-12,12,'#fff')+C(0,-12,5,'#e8e2d6')+P('M8 -4h18v6h-18Z','#fff')));
const abc=(x,y,str,cols)=>{let s='';[...str].forEach((ch,i)=>{const c=CR[i%CR.length];s+=G(x+i*46,y,1,R(-20,0,40,44,'#fff',4)+`<text x="0" y="33" font-size="28" text-anchor="middle" fill="${c}" font-family="Fredoka,sans-serif" font-weight="700">${ch}</text>`)});return K([...str].length,thin(`M${x-30} ${y-2}H${x+[...str].length*46-16}`,'#9aa3ad',2)+s)};
const nums=(x,y,str)=>K([...str].length,[...str].map((ch,i)=>G(x+i*40,y,1,C(0,18,18,CR[(i+3)%CR.length])+`<text x="0" y="26" font-size="22" text-anchor="middle" fill="#fff" font-family="Fredoka,sans-serif" font-weight="700">${ch}</text>`)).join(''));
const pencils=(x,y)=>K(1,G(x,y,1,R(-12,-28,24,28,'#4fa3e0',4)+['#e05a47','#f2d15c','#8cc96b'].map((c,i)=>R(-8+i*6,-46+i*3,5,20,c,1)).join('')+R(-12,-28,24,6,lt('#4fa3e0',.3),2,N)));
const ruler=(x,y,r=0)=>K(1,G(x,y,1,R(-40,-8,80,10,'#f2d15c',2)+thin('M-34 -8v4M-24 -8v4M-14 -8v4M-4 -8v6M6 -8v4M16 -8v4M26 -8v4',INK,1.4),r));
const paint=(x,y,c='#e05a47')=>K(1,G(x,y,1,R(-12,-22,24,22,'#fff',4)+R(-12,-22,24,8,c,3)+P('M-12 -14q6 8 10 0','none',`style="fill:none;stroke:${c};stroke-width:3"`)));
const brush=(x,y,c='#4fa3e0',r=0)=>K(1,G(x,y,1,R(-2,-50,4,36,'#d39a68',2)+R(-3,-16,6,8,'#9aa3ad',1)+P('M-4 -8q4 14 8 0Z',c),r));
const notes=(x,y,c='#9b7ad8')=>K(1,G(x,y,1,thin('M-6 4V-22l16 -4V0',c,3)+E(-10,4,6,4.5,c,N)+E(6,0,6,4.5,c,N)));
const maracas=(x,y)=>K(1,G(x,y,1,G(-8,0,1,R(-2,-22,4,22,'#a5683f',2)+E(0,-30,9,11,'#e05a47')+thin('M-6 -30h12','#f2d15c',2.4),-12)+G(10,0,1,R(-2,-22,4,22,'#a5683f',2)+E(0,-30,9,11,'#8cc96b')+thin('M-6 -30h12','#f2d15c',2.4),12)));
const triangle=(x,y)=>K(1,G(x,y,1,thin('M0 0V10',INK,1.6)+P('M0 10l20 34h-40Z','none','style="fill:none;stroke:#9aa3ad;stroke-width:4"')+thin('M22 18l-14 22','#9aa3ad',3)));
const flute=(x,y,r=0)=>K(1,G(x,y,1,R(-4,-60,8,60,'#f4efe6',3)+[-50,-40,-30,-20].map(u=>C(0,u,1.8,INK,N)).join('')+R(-5,-64,10,8,'#d39a68',3),r));
const planet=(x,y,r=20,c='#f2a65a',ring)=>K(1,C(x,y,r,c)+(ring?E(x,y,r*1.7,r*.38,'none',`style="fill:none;stroke:${ring};stroke-width:4"`):'')+C(x-r*.3,y-r*.3,r*.2,'#fff',`${N} opacity=".4"`)+thin(`M${x} ${y-r}V${y-r-40}`,'#9aa3ad',1.4));
const starmap=(x,y,w=90,h=70)=>K(1,G(x,y,1,R(-w/2,0,w,h,'#2d3a6b',3)+thin(`M${-w*.3} ${h*.3}L${-w*.1} ${h*.2}L${w*.05} ${h*.4}L${w*.25} ${h*.3}L${w*.3} ${h*.7}`,'#9cc6ea',1.4)+[[-.3,.3],[-.1,.2],[.05,.4],[.25,.3],[.3,.7],[-.25,.75],[.0,.8]].map(([a,b])=>C(a*w,b*h,2.6,'#f2d15c',N)).join('')));
const foodbag=(x,y,c='#e8743b',k='paw')=>K(1,G(x,y,1,P('M-20 0v-46l4 -6h32l4 6v46Z',c)+R(-14,-38,28,24,'#fff',4,N)+(k==='paw'?C(0,-24,5,c,N)+C(-6,-31,2.4,c,N)+C(0,-33,2.4,c,N)+C(6,-31,2.4,c,N):k==='fish'?P('M-8 -26q8 -8 14 0q-6 8 -14 0ZM-8 -26l-4 -4v8Z',c,N):P('M-4 -30q4 -6 8 0l-4 10Z',c,N))));
const mouseT=(x,y,c='#9aa3ad')=>K(1,G(x,y,1,P('M-14 0q0 -14 12 -14q10 0 14 14Z',c)+C(-4,-14,4,lt(c,.3))+thin('M-14 -2q-10 0 -14 -8','#ff8fa3',2)+C(10,-6,1.4,INK,N)));
const frisbee=(x,y,c='#f2d15c')=>K(1,G(x,y,1,E(0,-4,22,6,c)+E(0,-6,14,3,lt(c,.35),N)));
const ropeT=(x,y)=>K(1,G(x,y,1,thin('M-20 -6q10 -8 20 0t20 0','#e05a47',7)+thin('M-20 -6q10 -8 20 0t20 0','#fff',2.4)+C(-22,-6,6,'#4fa3e0')+C(22,-6,6,'#4fa3e0')));
const paw=(x,y,c='#a5683f',r=0)=>K(1,G(x,y,1,E(0,0,7,6,c,N)+C(-7,-8,3,c,N)+C(0,-11,3,c,N)+C(7,-8,3,c,N),r));
const hammer=(x,y)=>K(1,G(x,y,1,R(-3,0,6,56,'#d39a68',3)+R(-16,-6,32,12,'#7a8590',3)));
const saw=(x,y)=>K(1,G(x,y,1,P('M-10 0h20v16h-20Z','#e05a47')+P('M-8 16h16l-4 60l-12 -6Z','#cfd6dd')+thin('M-8 26l-3 2M-8 36l-3 2M-8 46l-3 2M-8 56l-3 2','#9aa3ad',2)));
const wrench=(x,y)=>K(1,G(x,y,1,R(-4,10,8,50,'#9aa3ad',3)+P('M-12 0q0 -10 12 -12q12 2 12 12l-6 12h-12Z','#9aa3ad')+R(-4,-12,8,10,'#fff',1,N)));
const screw=(x,y,c='#e05a47')=>K(1,G(x,y,1,R(-6,0,12,26,c,5)+R(-2,26,4,30,'#9aa3ad',1)));
const pliers=(x,y)=>K(1,G(x,y,1,thin('M-6 60L2 18M6 60L-2 18','#4fa3e0',6)+P('M-4 18l-2 -18h4l4 18Z','#9aa3ad')));
const peg=(x,y,w,h)=>K(1,R(x,y,w,h,'#d9b98a',4)+Array.from({length:Math.floor(w/24)*Math.floor(h/24)},(_,i)=>C(x+12+(i%Math.floor(w/24))*24,y+12+Math.floor(i/Math.floor(w/24))*24,2,'#a5844f',N)).join(''));
const paintcan=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,R(-16,-32,32,32,'#cfd6dd',3)+R(-16,-24,32,14,c,1,N)+P('M-16 -32q16 -6 32 0',c,`style="fill:none;stroke:${c};stroke-width:4"`)+thin('M-12 -32q12 -14 24 0',INK,2)));
const crate=(x,y,w=70,h=50,c='#d39a68',t='')=>K(1,G(x,y,1,R(-w/2,-h,w,h,c,3)+thin(`M${-w/2} ${-h*.5}h${w}`,dk(c,.2),2.5)+thin(`M${-w/2+8} ${-h+4}v${h-8}M${w/2-8} ${-h+4}v${h-8}`,dk(c,.15),2)+(t?R(-18,-h*.5-11,36,22,'#fff8ec',2)+`<text x="0" y="${-h*.5+5}" font-size="12" text-anchor="middle" fill="${INK}" font-family="Fredoka,sans-serif" font-weight="600">${t}</text>`:'')));
const sled=(x,y)=>K(1,G(x,y,1,R(-40,-26,80,10,'#c0392b',4)+thin('M-46 -6h86q10 0 10 -10M-30 -16v10M26 -16v10','#9aa3ad',4)));
const helmet=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,P('M-20 0q0 -26 20 -26t20 26Z',c)+thin('M-8 -24v8M0 -26v8M8 -24v8',dk(c,.2),2.4)+R(-22,-4,44,6,dk(c,.15),2)));
const bulb=(x,y,len=60)=>K(1,thin(`M${x} 18V${y+len}`,INK,2)+R(x-6,y+len,12,10,'#9aa3ad',2)+C(x,y+len+20,12,'#fff6c9')+C(x,y+len+20,30,'#fff3b0',`${N} opacity=".18"`));
const suit=(x,y,w=80,h=56,c='#a5683f')=>K(1,G(x,y,1,R(-w/2,-h,w,h,c,8)+R(-12,-h-8,24,10,'none',4)+thin(`M${-w/2+10} ${-h}v${h}M${w/2-10} ${-h}v${h}`,dk(c,.25),3)+R(-w/2+20,-h+14,14,10,'#e8b93a',2)));
const logS=(x,y,r=0)=>K(1,G(x,y,1,R(-34,-18,68,18,'#a5683f',9)+E(34,-9,6,9,'#e8c48a')+thin('M-20 -12h20M-10 -6h24',dk('#a5683f',.2),2),r));
const torch=(x,y,c='#e05a47')=>K(1,G(x,y,1,R(-22,-10,36,10,c,4)+P('M14 -12h8l6 -4v18l-6 -4h-8Z','#9aa3ad')+P('M28 -14l40 -10v30l-40 -8Z','#fff3b0',`${N} opacity=".4"`)));
const mapF=(x,y,r=0)=>K(1,G(x,y,1,P('M-30 0l4 -14l18 4l18 -4l18 4l-4 14l-18 -4l-18 4Z','#f4e3b5')+thin('M-20 -6q14 -8 30 -2',('#e05a47'),2)+C(16,-6,2.4,'#e05a47',N),r));
const rod=(x,y)=>K(1,G(x,y,1,thin('M0 0L36 -150',INK,3)+thin('M36 -150q14 40 6 90','#9aa3ad',1.2)+C(8,-30,7,'#9aa3ad')+C(42,-60,3,'#e05a47',N)));
const ffly=(x,y)=>K(1,C(x,y,9,'#fff3b0',`${N} opacity=".4"`)+C(x,y,3,'#f2d15c',N));
const marsh=(x,y,r=0)=>K(1,G(x,y,1,thin('M0 0L50 -30','#a5683f',3)+R(44,-40,14,12,'#fff',4)+R(52,-46,14,12,'#fff4f8',4),r));
const wsock=(x,y)=>K(1,G(x,y,1,R(-3,-140,6,140,'#9aa3ad',2)+P('M3 -138l64 10v22l-64 8Z','#f2a65a')+thin('M22 -136v26M40 -132v22',('#fff'),5)));
const ext=(x,y)=>K(1,G(x,y,1,R(-11,-50,22,50,'#e05a47',7)+R(-6,-60,12,12,INK,2)+thin('M6 -56q14 0 14 14',INK,3)+R(-8,-36,16,12,'#fff',2,N)));
const padl=(x,y,c='#f2d15c')=>K(1,G(x,y,1,E(0,-4,10,5,'#9aa3ad')+E(0,-7,6,4,c)+C(0,-7,14,c,`${N} opacity=".25"`)));
const chime=(x,y)=>K(1,G(x,y,1,thin('M0 0v10',INK,1.6)+E(0,12,16,4,'#a5683f')+[-10,-4,2,8].map((u,i)=>thin(`M${u} 14v${10+i*3}`,INK,1)+R(u-2,24+i*3,4,22+i*4,'#cfd6dd',2)).join('')));
const antenna=(x,y)=>K(1,G(x,y,1,R(-3,-90,6,90,'#9aa3ad',2)+thin('M-30 -80h60M-22 -60h44M-14 -40h28','#9aa3ad',3)));
const bench=(x,y,c='#a5683f')=>K(1,G(x,y,1,R(-60,-40,120,10,c,3)+R(-60,-70,120,10,c,3)+R(-52,-30,8,30,'#3b3f46',2)+R(44,-30,8,30,'#3b3f46',2)+R(-52,-60,8,22,'#3b3f46',2)+R(44,-60,8,22,'#3b3f46',2)));


/* ---------- weitere Helfer ---------- */
let sd=7;const rr=()=>((sd=sd*16807%2147483647)/2147483647);const seed=v=>{sd=v};
const bucket=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,P('M-20 -36h40l-5 36h-30Z',c)+E(0,-36,20,5,lt(c,.3))+thin('M-20 -34q20 -26 40 0',INK,2.4)));
const fuse=(x,y)=>K(1,G(x,y,1,R(-30,-40,60,80,'#e8e2d6',4)+R(-22,-30,44,40,'#cfc8bb',2)+[-16,-6,4,14].map(u=>R(u-3,-24,6,12,'#3b3f46',1,N)).join('')+P('M-6 22l8 -12h-4l4 -10','none','style="fill:none;stroke:#e05a47;stroke-width:3"')));
const bagF=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,R(-20,-46,40,46,c,12)+R(-14,-24,28,18,dk(c,.12),6)+thin('M-12 -46q12 -14 24 0',INK,3)+C(10,-36,4,'#f2d15c',N)));
const letter=(x,y,r=0,c='#fff')=>K(1,G(x,y,1,R(-18,-12,36,24,c,2)+thin('M-18 -12l18 13l18 -13',INK,1.8)+R(8,-9,7,8,'#e05a47',1,N),r));
const bathmat=(x,y,c='#9fd9d1')=>K(1,G(x,y,1,P('M-70 0q-6 -16 10 -24h120q16 8 10 24Z',c)+thin('M-56 -8h112M-58 -16h116',lt(c,.35),2.6)));
const scaleW=(x,y)=>K(1,G(x,y,1,P('M-28 0l6 -10h44l6 10Z','#e8e2d6')+R(-8,-8,16,5,'#7fd3ea',2,N)));
const it=(id,x,y,s=.5,f=1)=>ITEM[id]?K(1,`<g transform="translate(${x} ${y}) scale(${f*s} ${s})">${ITEM[id].svg}</g>`):'';
const fold=(x,y,c)=>K(1,dFolded(x,y,c));
const photos=(x1,x2,y,cols,sag=20)=>{let s=thin(`M${x1} ${y}Q${(x1+x2)/2} ${y+sag*2} ${x2} ${y}`,'#9aa3ad',1.6);cols.forEach((c,i)=>{const t=(i+.5)/cols.length,x=x1+(x2-x1)*t,yy=y+4*sag*t*(1-t);s+=G(x,yy,1,R(-17,2,34,40,'#fff',2)+R(-13,6,26,24,c,1,N)+C(-4,14,4,'#fff',`${N} opacity=".7"`)+R(-3,-2,6,7,'#e8b93a',1),(i%2?5:-5))});return K(cols.length,s)};
const mobile=(x,y=18,len=70)=>K(1,G(x,y,1,thin(`M0 0v${len}`,INK,1.6)+thin(`M-40 ${len}h80`,'#a5683f',3)+[[-40,24,'star','#f2d15c'],[0,34,'moon','#fff'],[40,20,'cloud','#7cc3f0']].map(([u,l,k,c])=>thin(`M${u} ${len}v${l}`,INK,1.2)+`<g transform="translate(${u} ${len+l+12}) scale(.8)">${{star:P(STAR(0,0,14),c),moon:P('M4 -14A14 14 0 1 0 6 12A10 10 0 1 1 4 -14Z',c),cloud:P('M-16 6q-6 -12 6 -14q4 -10 14 -5q10 -4 13 5q8 2 3 14Z',c)}[k]}</g>`).join('')));
const plan=(x,y,w=110,h=80)=>K(1,G(x,y,1,R(-w/2,0,w,h,'#3d6fb0',2)+thin(`M${-w/2+12} ${h-14}h${w*.5}v${-h*.5}h${w*.25}`,'#dff3fa',2)+thin(`M${-w/2+20} 16h30M${-w/2+20} 26h20`,'#dff3fa',1.6)+C(w*.25,h*.35,10,'none','style="fill:none;stroke:#dff3fa;stroke-width:2"')+R(-w/2-2,-4,10,10,'#e05a47',1,N)+R(w/2-8,-4,10,10,'#e05a47',1,N)));
const cord=(x,y,c='#f2a65a')=>K(1,G(x,y,1,E(0,-12,24,12,'none',`style="fill:none;stroke:${c};stroke-width:5"`)+E(0,-12,16,8,'none',`style="fill:none;stroke:${c};stroke-width:5"`)+R(18,-8,12,10,'#3b3f46',2)));
const jars=(x,y,cols,dx=26)=>K(cols.length,cols.map((c,i)=>G(x+i*dx,y,1,R(-10,-26,20,26,'#e8f6fb',4)+R(-10,-14,20,14,c,3,N)+R(-11,-31,22,7,'#d39a68',2)+R(-6,-24,4,18,'#fff',2,`${N} opacity=".5"`))).join(''));
const stk2=(x1,y1,x2,y2,n,kinds,cols,sdv=3)=>{seed(sdv);let s='';for(let i=0;i<n;i++){const k=kinds[i%kinds.length],c=cols[i%cols.length];s+=stk(f1(x1+(x2-x1)*rr()),f1(y1+(y2-y1)*rr()),k,c,.6+rr()*.5)}return s};
const bed=(x1,x2,y,n,sdv=5,cols=['#ff6f91','#f2d15c','#9b7ad8','#e05a47','#fff','#f2a65a','#7cc3f0'])=>{seed(sdv);let s='';for(let i=0;i<n;i++){const x=f1(x1+(x2-x1)*(i+.5)/n+(rr()-.5)*14),c=cols[Math.floor(rr()*cols.length)],h=28+rr()*22;s+=gt(x+8,y+2)+(rr()<.35?tulip(x,y+f1(rr()*6),c,h):flw(x,y+f1(rr()*6),c,h))}return s};
const grass=(x1,x2,y1,y2,n,sdv=9)=>{seed(sdv);let s='';for(let i=0;i<n;i++)s+=gt(f1(x1+(x2-x1)*rr()),f1(y1+(y2-y1)*rr()),rr()<.5?'#5ea84a':'#4f8a5c');return s};
const toyRow=(x,y,list)=>list.map(([f,...a],i)=>f(...a)).join('');


const rhorse=(x,y,c='#f2f2ee')=>K(1,G(x,y,1,P('M-60 -6Q0 16 60 -6','none','style="fill:none;stroke:#a5683f;stroke-width:8"')+thin('M-34 -2l8 -40M34 -2l-8 -40M-26 -42l-6 38M26 -42l6 38',INK,5)+E(0,-50,40,18,c)+P('M30 -60l14 -34q10 -6 18 2l8 16q-4 6 -12 2l-8 -6l-4 22Z',c)+P('M40 -96q-10 6 -12 24q-6 -14 4 -28Z','#e05a47')+C(54,-88,2,INK,N)+P('M-38 -54q-20 2 -22 24','none','style="fill:none;stroke:#e05a47;stroke-width:7;stroke-linecap:round"')+R(-14,-70,28,10,'#e05a47',3)));
const plane=(x,y,s=1)=>K(1,G(x,y,s,P('M-40 0q0 -8 10 -8h50l14 -14h8l-6 14h8q6 0 6 8t-6 8h-74q-10 0 -10 -8Z','#fff')+P('M-4 -2l-10 18h8l14 -18Z','#cfd6dd')+[-24,-14,-4,6].map(u=>C(u,-2,2.4,'#7cc3f0',N)).join('')+thin('M50 0h80','#fff',3)));
const balloonA=(x,y,c='#e05a47')=>K(1,G(x,y,1,P('M0 -90q-40 0 -40 38q0 26 30 46h20q30 -20 30 -46q0 -38 -40 -38Z',c)+P('M0 -90q-14 0 -14 38q0 26 10 46h8q10 -20 10 -46q0 -38 -14 -38Z','#f2d15c',N)+thin('M-10 -6l2 14M10 -6l-2 14',INK,1.6)+R(-10,8,20,14,'#a5683f',3)));
const chalk=(x,y,c='#fff')=>K(1,R(x-8,y-6,16,6,c,2));
const doodle=(x,y,k)=>K(1,G(x,y,1,{sun:C(0,0,14,'none','style="fill:none;stroke:#fff;stroke-width:3"')+thin('M0 -22v-6M0 22v6M-22 0h-6M22 0h6M-16 -16l-4 -4M16 16l4 4M-16 16l-4 4M16 -16l4 -4','#fff',3),
 house:thin('M-20 18v-22h40v22M-26 -2l26 -22l26 22M-4 18v-12h8v12','#fff',3),
 flower:thin('M0 22V0','#fff',3)+C(0,-8,8,'none','style="fill:none;stroke:#fff;stroke-width:3"')+C(-10,-12,5,'none','style="fill:none;stroke:#ffd3e0;stroke-width:2.5"')+C(10,-12,5,'none','style="fill:none;stroke:#ffd3e0;stroke-width:2.5"'),
 smile:C(0,0,18,'none','style="fill:none;stroke:#f7e08a;stroke-width:3"')+C(-6,-4,1.8,'#f7e08a',N)+C(6,-4,1.8,'#f7e08a',N)+thin('M-8 5q8 8 16 0','#f7e08a',3),
 cat:thin('M-14 16q-4 -26 14 -26t14 26M-14 -2l2 -14l8 8M14 -2l-2 -14l-8 8','#fff',3),
 star:P(STAR(0,0,18),'none','style="fill:none;stroke:#f7e08a;stroke-width:3"')}[k]));
const growth=(x,y)=>K(1,G(x,y,1,R(-16,-260,32,250,'#fff8ec',4)+Array.from({length:12},(_,i)=>thin(`M-16 ${-24-i*20}h${i%2?10:16}`,INK,1.6)).join('')+P('M-2 -250q-16 -40 8 -46q20 6 10 30Z','#f2b33d')+C(6,-282,5,'#f2b33d')+C(8,-283,1.4,INK,N)+R(-14,-20,28,10,'#8cc96b',3,N)));
const dcatcher=(x,y)=>K(1,G(x,y,1,thin('M0 0v12',INK,1.6)+C(0,34,22,'none','style="fill:none;stroke:#a5683f;stroke-width:4"')+thin('M-14 26l28 16M14 26l-28 16M0 12v44',lt('#a5683f',.3),1.2)+[-12,0,12].map((u,i)=>thin(`M${u} 54v26`,INK,1.2)+E(u,84+i*4,4,9,['#ff8fa3','#7cc3f0','#f2d15c'][i])).join('')));
const lampF=(x,y,c='#f2b33d')=>K(1,G(x,y,1,E(0,-4,20,6,'#9aa3ad')+R(-3,-120,6,116,'#9aa3ad')+P('M-26 -120h52l-10 -34h-32Z',c)+E(0,-120,22,4,'#fff3b0',N)));
const cushion=(x,y,c='#ff8fa3',r=0)=>K(1,G(x,y,1,R(-26,-30,52,30,c,12)+C(0,-15,3,dk(c,.2),N),r));


/* ---------- Füll-Helfer: Regale und Krimskrams mit Zufall (immer gleich) ---------- */
const pick=a=>a[Math.floor(rr()*a.length)];
const PO={
 kids:[[34,(x,y)=>toy(x,y,pick(CR))],[52,(x,y)=>car(x,y,pick(CR))],[36,(x,y)=>duck(x,y)],[26,x=>bunny(x,arguments[1])],[28,(x,y)=>figur(x,y,pick(['#c08a52','#f2a65a','#9aa3ad']))],[28,(x,y)=>ballS(x,y,12,pick(CR))],[62,(x,y)=>blocks(x+12,y)],[36,(x,y)=>globe(x,y)],[40,(x,y)=>piggy(x,y,pick(['#ff8fa3','#7cc3f0']))],[30,(x,y)=>snowg(x,y)],[40,(x,y)=>bk(x-18,y,2,Math.floor(rr()*7),.7)],[36,(x,y)=>it(pick(['teddy','puppe','einhorn','kreisel','spielauto']),x,y,.3)],[28,(x,y)=>trophy(x,y)],[30,(x,y)=>alarm(x,y,pick(CR))]],
 books:[[54,(x,y)=>bk(x-26,y,3,Math.floor(rr()*7),.75)],[74,(x,y)=>bk(x-36,y,4,Math.floor(rr()*7),.75)],[30,(x,y)=>plant(x,y,pick(['#e8743b','#fff','#4fa3e0']),.26)],[30,(x,y)=>vase(x,y,pick(['#fff','#4fa3e0','#f2d15c']),pick(['#ff6f91','#f2d15c','#9b7ad8']))],[34,(x,y)=>fs(x,y,pick(['#a5683f','#e8b93a']),pick(['#bfe3f0','#fde3ec']))],[28,(x,y)=>candle(x,y)],[30,(x,y)=>hourglass(x,y)],[36,(x,y)=>globe(x,y)],[26,(x,y)=>figur(x,y)],[40,(x,y)=>box(x,y,pick(['#d39a68','#7cc3f0','#f49ac1']),40,28)]],
 kitchen:[[24,(x,y)=>jar(x,y,pick(CR),pick([32,40,46]))],[18,(x,y)=>spice(x,y,pick(CR))],[30,(x,y)=>can(x,y,pick(CR))],[24,(x,y)=>bottle(x,y,pick(['#5e9a6a','#e05a47','#e8c36a']))],[34,(x,y)=>mug(x,y,pick(CR))],[48,(x,y)=>bowl(x,y,pick(CR))],[52,(x,y)=>teapot(x,y,pick(['#ff8fa3','#7cc3f0','#f2d15c']))],[38,(x,y)=>cookie(x,y)],[54,(x,y)=>plates(x,y)],[24,(x,y)=>oil(x,y)],[24,(x,y)=>jamJ(x,y,pick(['#c0392b','#8e5bc4','#f2a65a']))],[26,(x,y)=>fruit(x,y,pick(['apple','orange','lemon','pear','tomato']))]],
 bath:[[24,(x,y)=>shamp(x,y,pick(CR))],[30,(x,y)=>soap(x,y,pick(['#ff8fa3','#f2d15c','#8cc96b']))],[24,(x,y)=>bottle(x,y,pick(['#7cc3f0','#ff8fa3','#9b7ad8']))],[30,(x,y)=>spray(x,y,pick(['#4fa3e0','#ff8fa3']))],[36,(x,y)=>duck(x,y)],[30,(x,y)=>tbrush(x,y,pick(['#7cc3f0','#f2d15c']))],[30,(x,y)=>plant(x,y,'#fff',.24)],[28,(x,y)=>candle(x,y)],[26,(x,y)=>shell(x,y,pick(['#f7c6a3','#ff8fa3','#fff']))],[34,(x,y)=>sponge(x,y)],[36,(x,y)=>fold(x,y,pick(['#7cc3f0','#f49ac1','#f2d15c']))]],
 tools:[[30,(x,y)=>paintcan(x,y,pick(CR))],[24,(x,y)=>jar(x,y,'#9aa3ad',32)],[30,(x,y)=>spray(x,y,pick(CR))],[40,(x,y)=>box(x,y,pick(['#d39a68','#e05a47','#4fa3e0']),40,28)],[24,(x,y)=>bottle(x,y,'#e8c36a')],[34,(x,y)=>cord(x,y,pick(CR))],[40,(x,y)=>helmet(x,y,pick(CR))]],
 attic:[[46,(x,y)=>it(pick(['radio','globus','plattenspieler','trommel','xylophon','teddy','puppe','vogelkaefig','spielauto','kreisel','einhorn','laterne','geschenk']),x,y,.34)],[60,(x,y)=>crate(x,y,56,40,pick(['#d39a68','#c99a6a']),'')],[64,(x,y)=>suit(x,y,60,40,pick(['#a5683f','#3d7ab8','#c46a9b']))],[40,(x,y)=>bkS(x,y,3,Math.floor(rr()*7))],[30,(x,y)=>vase(x,y,'#fff','#ff6f91')],[40,(x,y)=>box(x,y,'#d39a68',40,30)]],
 shop:[[30,(x,y)=>can(x,y,pick(CR))],[30,(x,y)=>cereal(x,y,pick(CR),rr()<.5?1:0)],[24,(x,y)=>bottle(x,y,pick(['#5e9a6a','#e05a47','#4fa3e0','#f2d15c']))],[24,(x,y)=>jamJ(x,y,pick(['#c0392b','#8e5bc4','#f2a65a']))],[24,(x,y)=>jar(x,y,pick(CR),36)],[40,(x,y)=>box(x,y,pick(['#d39a68','#7cc3f0','#f49ac1','#8cc96b']),40,30)],[26,(x,y)=>oil(x,y)]],
 floor:[[34,(x,y)=>toy(x,y,pick(CR))],[52,(x,y)=>car(x,y,pick(CR))],[28,(x,y)=>ballS(x,y,12,pick(CR))],[62,(x,y)=>blocks(x+12,y)],[60,(x,y)=>bookF(x,y,pick(CR),Math.round(rr()*16-8))],[46,(x,y)=>crayons(x,y)],[60,(x,y)=>paperF(x,y,pick(['sun','house','flower','rainbow','cat','car']),Math.round(rr()*20-10))],[40,(x,y)=>sockF(x,y,pick(CR),Math.round(rr()*40-20))],[44,(x,y)=>slip(x,y,pick(CR))],[30,(x,y)=>duck(x,y)]]
};
PO.kids[3]=[26,(x,y)=>bunny(x,y)];
const shelves=(x,y,w,rows,dy,pool,sdv=1,c='#b5734a')=>{seed(sdv);let s='';for(let r=0;r<rows;r++){const yy=y+r*dy;s+=shelf(x,x+w,yy,c);let cx=x+12;for(let k=0;k<40;k++){const [iw,fn]=pick(PO[pool]);if(cx+iw>x+w-8)break;s+=fn(f1(cx+iw/2),yy);cx+=iw+6+Math.floor(rr()*8)}}return s};
const fillRow=(x,y,w,pool,sdv=1)=>{seed(sdv);let s='',cx=x;for(let k=0;k<40;k++){const [iw,fn]=pick(PO[pool]);if(cx+iw>x+w)break;s+=fn(f1(cx+iw/2),y);cx+=iw+6+Math.floor(rr()*8)}return s};
const clutter=(x1,x2,y1,y2,n,pool,sdv=1)=>{seed(sdv);const L=[];for(let i=0;i<n;i++)L.push([f1(x1+(x2-x1)*(i+rr()*.8)/n),f1(y1+(y2-y1)*rr()),pick(PO[pool])]);return L.sort((a,b)=>a[1]-b[1]).map(([x,y,[w,fn]])=>fn(x,y)).join('')};
const pinboard=(x,y,w,h,sdv=1)=>{seed(sdv);let s=K(1,R(x,y,w,h,'#d9b98a',4)+R(x+6,y+6,w-12,h-12,'#e8cfa4',2,N));const cols=Math.max(1,Math.floor(w/62)),rows=Math.max(1,Math.floor(h/56));
 for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const cx=x+(c+.5)*w/cols,cy=y+(r+.5)*h/rows+4,t=rr();s+=t<.3?note(f1(cx),f1(cy),pick(['#f7e08a','#ff8fa3','#9fd9d1','#c9b6f0']),Math.round(rr()*16-8)):t<.6?g(f1(cx),f1(cy),kidpic(0,0,pick(['sun','house','flower','rainbow','cat','fam','car']),Math.round(rr()*10-5)),0,.7):t<.8?K(1,G(f1(cx),f1(cy),1,R(-16,-20,32,40,'#fff',2)+R(-12,-16,24,24,pick(CR),1,N)+R(-3,-23,6,6,'#e05a47',1),Math.round(rr()*12-6))):letter(f1(cx),f1(cy),Math.round(rr()*20-10))}
 return s};


PO.laundry=[[40,(x,y)=>sockF(x,y,pick(CR),Math.round(rr()*40-20))],[36,(x,y)=>fold(x,y,pick(['#7cc3f0','#f49ac1','#f2d15c','#8cc96b']))],[44,(x,y)=>slip(x,y,pick(CR))],[60,(x,y)=>bookF(x,y,'#fff',Math.round(rr()*16-8))]];
const flag=(x,y,c='#e05a47')=>K(1,G(x,y,1,R(-2,-70,4,70,'#9aa3ad',2)+P('M2 -68q14 -6 28 0t28 0v22q-14 -6 -28 0t-28 0Z',c)));
const dish=(x,y)=>K(1,G(x,y,1,R(-3,-30,6,30,'#9aa3ad',2)+P('M-22 -52q4 26 30 30Z','#e8e2d6')+thin('M-6 -40l10 -10',INK,2)));
const tpRoll=(x,y)=>K(1,G(x,y,1,R(-14,-26,28,26,'#fff',8)+E(0,-26,14,5,'#f1ece3')+E(0,-26,5,2,'#d9d2c5',N)));
const planter=(x1,x2,y,n,sdv)=>K(1,R(x1,y-26,x2-x1,26,'#a5683f',5)+R(x1,y-26,x2-x1,7,'#8a5a3b',3,N))+bed(x1+10,x2-10,y-22,n,sdv);


/* ---------- Laden-Helfer ---------- */
const PR=['0,99','1,49','2,29','-20%','1,19','0,79','3,49','1,99','0,59','2,99'];
const TX=(x,y,t,fs=15,c=INK,w=600)=>`<text x="${x}" y="${y}" font-size="${fs}" text-anchor="middle" fill="${c}" font-family="Fredoka,sans-serif" font-weight="${w}">${t}</text>`;
const blab=(x,y,k=0)=>K(1,G(x,y,1,R(-20,-12,40,24,'#fff8ec',3)+[C(-7,0,6,'#e05a47',N)+C(7,0,6,'#8cc96b',N),thin('M-12 6l6 -8l6 8M0 6l6 -8l6 8',INK,2),R(-13,-6,26,4,'#9aa3ad',1,N)+R(-13,2,17,4,'#9aa3ad',1,N),C(0,1,7,'#f2a65a',N)+thin('M0 -6v-4','#5e9a6a',2),P('M-12 4q12 -16 24 -6','none','style="fill:none;stroke:#f2d15c;stroke-width:5;stroke-linecap:round"')][k%5]));
const plaque=(x,y,t,c='#fff8ec',w=90,tc=INK)=>K(1,G(x,y,1,R(-w/2,0,w,34,c,5)+C(-w/2+8,17,2,INK,N)+C(w/2-8,17,2,INK,N)+TX(0,23,t,15,tc)));
const chalkB=(x,y,w,h,t,lines=[])=>K(1,R(x-w/2,y,w,h,'#a5683f',6)+R(x-w/2+7,y+7,w-14,h-14,'#2f3a33',3)+tafelSlot(x-w/2+7,y+7,w-14,h-14,'#2f3a33',()=>TX(x,y+32,t,18,'#f2d15c')+lines.map((l,i)=>TX(x,y+56+i*20,l,14,'#fff',500)).join('')));
const braid=(x,y,len=180,k=0)=>{const n=Math.floor((len-10)/20);let s=thin(`M0 0V${len}`,'#c9a97a',3);for(let i=0;i<n;i++){const yy=14+i*20,sx=i%2?-1:1;s+=k?C(sx*7,yy+8,10,'#f6efe2')+thin(`M${sx*7} ${yy-2}v-5`,'#c9b28e',2)+thin(`M${sx*7-4} ${yy+12}q4 -6 8 0`,'#e0d2bd',1.4):`<g transform="scale(${sx} 1)">${P(`M2 ${yy}c12 3 12 18 6 30c-2 -10 -10 -18 -6 -30Z`,'#e63946')+thin(`M2 ${yy}l-3 -5`,'#5e9a6a',2.4)}</g>`}return K(1,G(x,y,1,s))};
const hscale=(x,y,len=60)=>K(1,G(x,y,1,thin(`M0 0V${len}`,INK,2)+C(0,len+22,22,'#f4f1ea')+C(0,len+22,16,'#fff',N)+thin(`M0 ${len+22}l8 -10`,'#e05a47',2.4)+thin(`M0 ${len+44}V${len+56}M0 ${len+56}L-34 ${len+96}M0 ${len+56}L34 ${len+96}`,INK,1.8)+P(`M-40 ${len+96}h80q-6 18 -40 18t-40 -18Z`,'#cfd6dd')+C(-10,len+90,8,'#e05a47')+C(8,len+88,8,'#8cc96b')));
const coin=(x,y)=>K(1,G(x,y,1,E(0,-4,9,5,'#f2c94c')+E(0,-5,5,2.5,'#e0b23a',N)));
const wetSign=(x,y)=>K(1,G(x,y,1,P('M-24 0l14 -70h20l14 70Z','#f2d15c')+P('M0 -58l11 19h-22Z','none','style="fill:none;stroke:#3b2622;stroke-width:2.4"')+R(-1,-52,2,7,INK,1,N)+C(0,-43,1.3,INK,N)+thin('M-14 -18q6 -6 12 0t12 0','#4fa3e0',2.4)));
const canPyr=(x,y,n=3,cols=CR)=>{let s='';for(let r=0;r<n;r++){const k=n-r;s+=cans(f1(x-(k-1)*15),y-r*40,Array.from({length:k},(_,i)=>cols[(r*3+i)%cols.length]))}return s};
const candyRack=(x,y)=>K(1,G(x,y,1,R(-30,-90,60,90,'#cfd6dd',4)+R(-26,-86,52,24,'#fff',2,N)+R(-26,-56,52,24,'#fff',2,N)+[-16,0,16].map((u,i)=>thin(`M${u} -64v-12`,INK,1.6)+C(u,-76,7,['#ff6f91','#f2d15c','#7cc3f0'][i])).join('')+[-16,0,16].map((u,i)=>R(u-7,-52,14,18,['#8a5a3b','#e05a47','#9b7ad8'][i],2)).join('')+R(-30,-6,60,6,'#9aa3ad',2)));
const hangSign=(x,y,t,c='#fff8ec',w=90)=>K(1,G(x,y,1,thin(`M${-w/2+10} 0v30M${w/2-10} 0v30`,INK,1.6)+R(-w/2,30,w,32,c,6)+TX(0,52,t)));
const milk=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,R(-10,-34,20,34,'#fff',2)+P('M-10 -34l10 -10l10 10Z','#fff')+R(-10,-22,20,10,c,1,N)));
const yog=(x,y,c='#ff8fa3')=>K(1,G(x,y,1,P('M-10 0l-2 -20h24l-2 20Z','#fff')+R(-12,-24,24,5,c,2)+R(-8,-14,16,6,c,1,N)));
const water6=(x,y)=>K(1,G(x,y,1,[-24,-8,8,24].map(u=>R(u-7,-40,14,34,'#bfe3f0',4)+R(u-3,-46,6,7,'#4fa3e0',2)).join('')+R(-32,-22,64,20,'#4fa3e0',3)+R(-20,-16,40,8,'#fff',2,N)));
const aframe=(x,y,t='Angebot',lines=[])=>K(1,G(x,y,1,P('M-34 0l8 -100h52l8 100','none','style="fill:none;stroke:#a5683f;stroke-width:6"')+P('M-28 -6l7 -88h42l7 88Z','#2f3a33')+TX(0,-70,t,13,'#f2d15c')+lines.map((l,i)=>TX(0,-48+i*16,l,11,'#fff',500)).join('')));
const flBucket=(x,y,c='#9aa3ad',f='#ff6f91')=>K(1,G(x,y,1,[-12,0,12].map((u,i)=>thin(`M${u*.5} -30L${u} -66`,'#4f8a5c',3)+petals(5,u,-70,6,5,6,i==1?'#f2d15c':f)+C(u,-70,3,'#f2b33d',N)).join('')+P('M-20 -34h40l-5 34h-30Z',c)+R(-22,-38,44,7,dk(c,.12),3)));
const shades=(x,y)=>K(3,G(x,y,1,R(-34,0,68,150,'#f4f1ea',6)+[0,1,2].map(i=>{const c=['#3b3f46','#e05a47','#4fa3e0'][i],yy=30+i*44;return E(-12,yy,11,9,c)+E(12,yy,11,9,c)+thin(`M-2 ${yy-2}h4`,INK,2)+E(-15,yy-3,3,2,'#fff',`${N} opacity=".6"`)+E(9,yy-3,3,2,'#fff',`${N} opacity=".6"`)}).join('')));
const necklace=(x,y,c='#f2d15c')=>K(1,G(x,y,1,C(0,0,3,'#9aa3ad')+P('M-14 4q14 50 28 0','none',`style="fill:none;stroke:${c};stroke-width:2.4"`)+C(0,30,6,c)+C(-2,28,1.6,'#fff',N)));
const poster2=(x,y,w,h,bg,t,tc='#fff')=>K(1,G(x,y,1,R(-w/2,0,w,h,bg,4)+P(STAR(0,h*.36,w*.28),lt(bg,.25),N)+TX(0,h*.8,t,Math.round(w*.24),tc,700)+C(-w/2+8,8,3,'#e05a47',N)+C(w/2-8,8,3,'#e05a47',N)));
const hat=(x,y,c='#f2b33d')=>K(1,dHat(x,y,c));
const hatStand=(x,y,c='#f2b33d')=>K(1,G(x,y,1,R(-14,-4,28,4,'#3b3f46',2)+R(-2,-40,4,36,'#3b3f46',1))+dHat(x,y-40,c));
const shoebox=(x,y,c='#e05a47')=>K(1,G(x,y,1,R(-30,-24,60,24,c,3)+R(-32,-26,64,8,dk(c,.15),3)+R(-10,-16,20,8,'#fff',2,N)));
const pouf=(x,y,c='#ff8fa3')=>K(1,G(x,y,1,E(0,-4,40,8,dk(c,.2))+R(-40,-40,80,36,c,16)+E(0,-40,40,9,lt(c,.2))+C(0,-40,3,dk(c,.25),N)));
const ustand=(x,y)=>K(3,G(x,y,1,[['#e05a47',-10,-6],['#4fa3e0',0,2],['#f2d15c',10,8]].map(([c,u,r])=>`<g transform="rotate(${r} ${u} -40)">${P(`M${u-6} -40l2 -64q4 -8 8 0l2 64Z`,c)+thin(`M${u} -108v-8q0 -8 7 -8t6 7`,INK,3)}</g>`).join('')+R(-22,-44,44,44,'#3b3f46',6)+R(-22,-32,44,5,'#9aa3ad',1,N)));
const bagS=(x,y,c='#ff8fa3')=>K(1,G(x,y,1,P('M-12 -44q12 -20 24 0','none','style="fill:none;stroke:#3b2622;stroke-width:3"')+R(-22,-44,44,44,c,3)+P(HEART(0,-24,6),'#fff',N)));
const hanger=(x,y,r=0)=>K(1,G(x,y,1,P('M-30 0l30 -18l30 18Z','none','style="fill:none;stroke:#a5683f;stroke-width:4;stroke-linejoin:round"')+thin('M0 -18v-6q0 -6 6 -6t4 6',INK,2.4),r));
const btn=(x,y,c='#e05a47')=>K(1,G(x,y,1,C(0,-5,6,c)+C(-2,-5,1.2,INK,N)+C(2,-5,1.2,INK,N)));
const drape=(x,y,c='#f2d15c')=>K(1,G(x,y,1,P('M-12 0h24v70l-6 -4l-6 6l-6 -6l-6 4Z',c)+R(-12,0,24,8,dk(c,.12),2,N)));
const tape=(x,y)=>K(1,G(x,y,1,E(0,-10,14,10,'#c9a97a')+E(0,-10,6,5,'#f4f1ea')));
const clip=(x,y)=>K(1,G(x,y,1,R(-24,0,48,64,'#a5683f',4)+R(-19,8,38,52,'#fff',2)+R(-10,-4,20,10,'#9aa3ad',2)+thin('M-12 22h24M-12 32h24M-12 42h16',INK,1.4)));
const arrowF=(x,y,r=0)=>K(1,G(x,y,1,P('M-30 -6h30v-10l24 16l-24 16v-10h-30Z','#f4f1ea',`${N} opacity=".85"`),r));
const pallet=(x,y,w=200)=>K(1,R(x-w/2,y-12,w,12,'#c99a6a',2)+[0,.5,1].map(u=>R(f1(x-w/2+u*(w-22)),y,22,8,'#a5683f',1)).join(''));


/* ---------- Café-Helfer ---------- */
const hlan=(x,y,len=40,c='#ff8fa3')=>K(1,G(x,y,1,thin(`M0 0v${len}`,INK,1.4)+R(-6,len,12,5,dk(c,.25),1)+E(0,len+20,15,16,c)+thin(`M-15 ${len+20}h30M-9 ${len+7}q-5 13 0 26M9 ${len+7}q5 13 0 26`,dk(c,.15),1.2)+R(-6,len+35,12,4,dk(c,.25),1)));
const napkins=(x,y)=>K(1,G(x,y,1,R(-18,-24,36,24,'#cfd6dd',3)+P('M-14 -24q4 -12 14 -12t14 12','#fff')));
const straws=(x,y)=>K(1,G(x,y,1,[['#e05a47',-6,-10],['#4fa3e0',0,0],['#f2d15c',6,10]].map(([c,u,r])=>`<g transform="rotate(${r} ${u} -24)">${R(u-2,-50,4,30,c,2)}</g>`).join('')+P('M-12 -26h24l-3 26h-18Z','#eaf5f8')));
const magRack=(x,y)=>K(1,G(x,y,1,R(-26,-76,22,40,'#fff',2,'transform="rotate(-8 -15 -56)"')+R(-4,-80,24,44,'#7cc3f0',2,'transform="rotate(6 8 -58)"')+R(-30,-44,60,44,'#a5683f',4)+thin('M-22 -30h44',dk('#a5683f',.2),2)));
const hop=(x,y)=>K(1,`<g transform="translate(${x} ${y}) scale(1 .72)">`+[[0,0,'1'],[0,-36,'2'],[-27,-72,'3'],[27,-72,'4'],[0,-108,'5'],[-27,-144,'6'],[27,-144,'7']].map(([a,b,t])=>R(a-26,b-34,52,34,'none',2,'style="fill:none;stroke:#fff;stroke-width:3"')+TX(a,b-10,t,18,'#fff')).join('')+P('M-30 -180q30 -36 60 0','none','style="fill:none;stroke:#fff;stroke-width:3"')+'</g>');
const pretzel=(x,y)=>{const d='M0 96c-32 0 -46 -28 -36 -48c10 -20 36 -16 36 6c0 -22 26 -26 36 -6c10 20 -4 48 -36 48Z';return K(1,G(x,y,1,thin('M0 0v22',INK,2)+R(-26,20,52,10,'#3b3f46',3)+P(d,'none','style="fill:none;stroke:#8a5a2b;stroke-width:13;stroke-linejoin:round"')+P(d,'none','style="fill:none;stroke:#d9a05b;stroke-width:8;stroke-linejoin:round"')+P('M-20 74l40 -30M20 74l-40 -30','none','style="fill:none;stroke:#d9a05b;stroke-width:8"')+[[-24,60],[22,58],[0,88]].map(([a,b])=>C(a,b,1.6,'#fff',N)).join('')))};
const trolley=(x,y)=>K(4,G(x,y,1,R(-62,-170,6,160,'#9aa3ad',2)+R(56,-170,6,160,'#9aa3ad',2)+[30,80,130].map(b=>R(-60,-b,120,6,'#cfd6dd',2)+[-40,-14,12,38].map(u=>E(u,-b-7,11,7,'#d9a05b')+thin(`M${u-4} ${-b-10}l6 -2`,'#b8742f',1.6)).join('')).join('')+C(-52,-6,7,'#3b3f46')+C(52,-6,7,'#3b3f46')));
const plantStand=(x,y)=>K(7,G(x,y,1,thin('M-44 0L-18 -100M44 0L18 -100','#8a5a3b',4)+R(-46,-20,92,8,'#a5683f',2)+R(-34,-60,68,8,'#a5683f',2)+R(-22,-100,44,8,'#a5683f',2)+[[-30,-20],[0,-20],[30,-20],[-16,-60],[16,-60],[0,-100]].map(([a,b],i)=>[[-5,-20],[0,-26],[5,-20]].map(([c,d])=>E(a+c,b+d,4,7,'#5e9a6a')).join('')+P(`M${a-9} ${b-15}h18l-3 15h-12Z`,['#e8743b','#4fa3e0','#ffffff','#f2d15c','#e8743b','#ff8fa3'][i])).join('')));
const iceCart=(x,y)=>K(2,G(x,y,1,R(-3,-206,6,110,'#9aa3ad',2)+P('M-66 -196q66 -52 132 0Z','#ff8fa3')+thin('M-34 -196q34 -32 68 0','#fff',3)+[-32,-8,16].map((u,i)=>C(u,-104,9,['#ff8fa3','#fff3b0','#8cc96b'][i])+P(`M${u-8} -98l8 20l8 -20Z`,'#e8b45a')).join('')+R(-56,-80,112,64,'#fff8ec',6)+R(-56,-80,112,14,'#7cc3f0',4)+TX(0,-34,'Eis',20,'#e05a47',700)+C(-40,-12,12,'#3b3f46')+C(40,-12,12,'#3b3f46')+C(-40,-12,4,'#9aa3ad',N)+C(40,-12,4,'#9aa3ad',N)));
const cloudS=(x,y,s=1)=>K(1,cloud(x,y,s));
const flourS=(x,y)=>K(1,G(x,y,1,P('M-40 0q-10 -14 10 -18q10 -14 30 -6q22 -6 30 10q14 6 -4 14Z','#fbf7ef',N)));
const fprint=(x,y,r=0)=>K(1,G(x,y,1,E(0,0,8,12,'#fbf7ef',N)+[-6,-2,2,6].map(u=>C(u,-16,2.6,'#fbf7ef',N)).join(''),r));
const lbl=(x,y,t,w=46)=>K(1,G(x,y,1,R(-w/2,-9,w,18,'#fff8ec',3)+TX(0,4.5,t,11)));
PO.lunch=[[48,(x,y)=>lunchbox(x,y,pick(['#8cc96b','#ff8fa3','#7cc3f0','#f2d15c']))],[20,(x,y)=>bottleK(x,y,pick(['#4fa3e0','#ff8fa3','#8cc96b']))],[26,(x,y)=>fruit(x,y,pick(['apple','pear','banana','orange']))],[22,(x,y)=>milk(x,y)],[30,(x,y)=>spoonS(x,y,Math.round(rr()*60-30))],[30,(x,y)=>fork(x,y,Math.round(rr()*60-30))],[26,(x,y)=>cookieS(x,y)]];
PO.bake=[[54,(x,y)=>loaf(x,y)],[26,(x,y)=>cookieS(x,y)],[34,(x,y)=>cupcake(x,y,pick(['#ff8fa3','#7cc3f0','#fff3b0']))],[60,(x,y)=>eggs(x,y)],[22,(x,y)=>milk(x,y)],[44,(x,y)=>sack(x,y,'#e8dccb','')],[44,(x,y)=>cake(x,y,pick(['#ff8fa3','#8a5a3b','#fff3b0']))]];


/* ---------- Klinik-Helfer ---------- */
const infoP=(x,y,w,h,t,k='hand')=>{const m=h*.62;const ic={hand:[0,1,2,3].map(i=>R(-13+i*7,m-30,6,22,'#f7c6a3',3)).join('')+R(-14,m-14,28,26,'#f7c6a3',8)+R(10,m-8,14,7,'#f7c6a3',3)+C(-22,m-30,5,'#bfe9f7')+C(22,m-38,4,'#bfe9f7')+C(18,m+16,3,'#bfe9f7'),
 apple:C(0,m,h*.17,'#e05a47')+thin(`M0 ${f1(m-h*.17)}v-8`,'#8a5a3b',3)+E(8,f1(m-h*.19),7,4,'#5ea84a'),
 tooth:P(`M-14 ${m-14}q14 -10 28 0q4 20 -4 34q-4 4 -6 -8q-4 -8 -8 0q-2 12 -6 8q-8 -14 -4 -34Z`,'#fff')+C(-6,m-4,1.6,INK,N)+C(6,m-4,1.6,INK,N),
 heart:P(HEART(0,m+8,h*.15),'#e05a47')}[k]||'';return K(1,G(x,y,1,R(-w/2,0,w,h,'#fff',3)+R(-w/2,0,w,22,'#7cc3f0',3,N)+TX(0,16,t,11,'#fff')+ic+C(0,-2,3,'#e05a47',N)))};
const lollyJar=(x,y)=>K(1,G(x,y,1,[[-8,'#ff6f91',-10],[0,'#f2d15c',0],[8,'#7cc3f0',10]].map(([u,c,r])=>`<g transform="rotate(${r} ${u} -20)">${thin(`M${u} -20v-26`,'#fff',2.4)+C(u,-50,7,c)+thin(`M${u-4} -52q4 -4 8 0`,'#fff',1.4)}</g>`).join('')+R(-16,-30,32,30,'#eaf5f8',8,'opacity=".8"')));
const tissue=(x,y)=>K(1,G(x,y,1,R(-20,-20,40,20,'#7cc3f0',3)+P('M-8 -20q-2 -14 8 -16q8 6 6 16','#fff')));
const guide=(x1,x2,y,c)=>K(1,R(x1,y-4,x2-x1-16,8,c,2,N)+P(`M${x2-18} ${y-12}l18 12l-18 12Z`,c,N));
const cups=(x,y)=>K(1,G(x,y,1,R(-10,0,20,70,'#cfd6dd',4)+P('M-12 70l3 16h18l3 -16Z','#fff')));
const bin=(x,y,c='#9aa3ad')=>K(1,G(x,y,1,P('M-16 -40h32l-4 40h-24Z',c)+R(-18,-44,36,6,dk(c,.15),2)));
const weed=(x,y,h=60,c='#5ea84a')=>K(1,thin(`M${x} ${y}q-12 ${-h*.3} 0 ${-h*.55}t0 ${-h*.45}`,c,5));
const roadMat=(x,y,w=360,h=110)=>K(1,`<g transform="translate(${x} ${y}) scale(1 .6)">`+R(-w/2,-h,w,h*2,'#8cc96b',10)+P(`M${-w/2+24} 0h${w-48}`,'none','style="fill:none;stroke:#6c757d;stroke-width:34;stroke-linecap:round"')+P(`M${-w/2+24} 0h${w-48}`,'none','style="fill:none;stroke:#fff;stroke-width:3;stroke-dasharray:14 12"')+R(-w/2+30,-h+14,50,40,'#e05a47',4)+R(w/2-80,-h+18,40,34,'#f2d15c',4)+C(-w/2+60,h-34,18,'#5e9a6a')+C(w/2-50,h-38,16,'#5e9a6a')+'</g>');
const balloonS=(x,y,c='#ff6f91',len=90)=>K(1,G(x,y,1,thin(`M0 0q-8 ${-len/2} 0 ${-len}`,INK,1.4)+E(0,-len-22,17,21,c)+P(`M-4 ${-len}l4 -3l4 3Z`,c)+E(-6,-len-30,4,6,'#fff',`${N} opacity=".5"`)));
const rad=(x,y)=>K(1,G(x,y,1,P('M0 -30l28 48h-56Z','#f2d15c')+C(0,4,3,INK,N)+[0,120,240].map(a=>`<path d="M0 4L-7 -8A14 14 0 0 1 7 -8Z" fill="${INK}" class="n" transform="rotate(${a} 0 4)"/>`).join('')));
const spot=(x,y=18)=>K(1,G(x,y,1,P('M-14 24h28l34 96h-96Z','#fff3b0',`${N} opacity=".16"`)+R(-12,0,24,10,'#cfd6dd',3)+P('M-10 10h20l6 14h-32Z','#9aa3ad')));
const feet=(x,y,c='#f2d15c')=>K(1,G(x,y,1,E(-14,0,9,14,c,N)+E(14,-4,9,14,c,N)+[-20,-14,-8].map(u=>C(u,-18,2.6,c,N)).join('')+[8,14,20].map(u=>C(u,-22,2.6,c,N)).join('')));
const hazard=(x1,x2,y)=>K(1,R(x1,y-6,x2-x1,12,'#f2d15c',2,N)+Array.from({length:Math.floor((x2-x1)/24)},(_,i)=>P(`M${x1+i*24} ${y+6}l12 -12h8l-12 12Z`,INK,N)).join(''));
const panel=(x,y)=>K(1,G(x,y,1,R(-50,0,100,70,'#cfd6dd',5)+R(-42,8,46,28,'#2f3a44',3)+thin('M-38 26l8 -8l6 6l10 -12l6 6','#8cc96b',2)+[[18,16,'#e05a47'],[34,16,'#8cc96b'],[18,34,'#f2d15c'],[34,34,'#4fa3e0']].map(([a,b,c])=>C(a,b,5,c)).join('')+R(-42,46,84,14,'#9aa3ad',3)+[-30,-14,2,18].map(u=>R(u-5,49,10,8,'#fff',2,N)).join('')));
const garland=(x,y,str,dx=34)=>{const L=[...str];let s=thin(`M${x-16} ${y}H${x+L.length*dx-18}`,'#9aa3ad',1.6),n=0;L.forEach((ch,i)=>{if(ch===' ')return;n++;s+=G(x+i*dx,y,1,R(-14,2,28,32,'#fff',3)+TX(0,26,ch,20,CR[i%CR.length],700),i%2?3:-3)});return K(n,s)};
const gift=(x,y,c='#ff8fa3',s=1)=>K(1,G(x,y,s,R(-22,-36,44,36,c,3)+R(-4,-36,8,36,'#f2d15c',1,N)+R(-24,-44,48,10,dk(c,.12),3)+P('M0 -44q-18 -16 -14 -2ZM0 -44q18 -16 14 -2Z','#f2d15c')));
const crutch=(x,y,r=-6)=>K(1,G(x,y,1,thin('M-6 0L-10 -200M6 0L10 -200','#9aa3ad',4)+R(-14,-206,28,8,'#3b3f46',3)+R(-10,-110,20,6,'#3b3f46',2)+R(-4,-6,8,8,'#3b3f46',2),r));
const tank=(x,y)=>K(1,G(x,y,1,thin('M-22 0l6 -30M22 0l-6 -30M-18 -10h36',INK,3)+R(-26,-80,52,52,'#a5683f',6)+P('M-30 -80l30 -20l30 20Z','#8a5a3b')+thin('M-26 -62h52M-26 -46h52',dk('#a5683f',.2),2)));
const lightD=(x,y)=>K(1,G(x,y,1,C(0,-6,13,'#8cc96b',`${N} opacity=".25"`)+E(0,-3,9,5,'#3b3f46')+C(0,-6,5,'#8cc96b')));
const hoseReel=(x,y)=>K(1,G(x,y,1,R(-34,-80,68,80,'#e05a47',6)+R(-34,-80,68,14,'#c0392b',4)+C(0,-40,22,'#c0392b')+C(0,-40,8,'#e05a47')+thin('M0 -62a22 22 0 0 1 0 44','#f2d15c',4)));
const wstation=(x,y)=>K(1,G(x,y,1,R(-3,-140,6,140,'#9aa3ad',2)+thin('M0 -140l-22 -6M0 -140l22 -6M0 -140v-20',INK,2)+C(-24,-146,7,'#fff')+C(24,-146,7,'#fff')+C(0,-162,7,'#fff')+P('M6 -110h30l-8 8l8 8h-30Z','#e05a47')));
const exitHut=(x,y)=>K(1,G(x,y,1,R(-80,-170,160,170,'#cfc8bb',4)+R(-88,-178,176,14,'#9aa3ad',4)+R(-30,-130,60,130,'#7c8fa6',4)+C(18,-64,4,'#f2d15c')+R(-64,-150,22,16,'#fff3b0',2)))+plaque(x,y-214,'Ausgang','#8cc96b',96,'#fff');
const phones=(x,y)=>K(1,G(x,y,1,P('M-18 -10q0 -30 18 -30t18 30','none','style="fill:none;stroke:#3b3f46;stroke-width:5"')+R(-25,-16,14,20,'#f2d15c',5)+R(11,-16,14,20,'#f2d15c',5)));
const stepS=(x,y,c='#7cc3f0')=>K(1,G(x,y,1,R(-34,-24,68,24,c,4)+R(-34,-46,40,22,c,4)+R(-30,-44,32,6,'#fff',2,N)));
const binP=(x,y)=>K(1,G(x,y,1,R(-18,-50,36,50,'#cfd6dd',8)+R(-20,-54,40,8,'#9aa3ad',4)+R(-6,-4,12,6,'#3b3f46',2)));
PO.med=[[34,(x,y)=>band(x,y)],[22,(x,y)=>pills(x,y,pick(['#4fa3e0','#e05a47','#8cc96b']))],[40,(x,y)=>card(x,y,pick(['#ff8fa3','#7cc3f0','#f2d15c']),pick(['heart','star']))],[36,(x,y)=>it('teddy',x,y,.24)],[40,(x,y)=>tissue(x,y)],[48,(x,y)=>gloves(x,y)]];
const nstand=(x,y)=>K(1,G(x,y,1,R(-34,-80,68,80,'#f4f1ea',5)+R(-28,-62,56,24,'#e8e2d6',3)+R(-6,-54,12,5,'#9aa3ad',2,N)+R(-28,-32,56,26,'#e8e2d6',3)+R(-6,-24,12,5,'#9aa3ad',2,N)));
const SKY=[[0,180],[170,260],[400,150],[560,300],[760,200],[960,260],[1180,170],[1340,240]];
const winDet=(base,cut,frac=.5,sdv=7,ex=[])=>{seed(sdv);let s='',n=0;SKY.forEach(([x,h])=>{for(let k=0;k<Math.floor(h/60);k++){const wy=base-h+20+k*60;if(wy+26>cut)continue;[x+30,x+120].forEach(wx=>{const r1=rr(),t=Math.floor(rr()*6);if(r1>frac)return;if(ex.some(([a,b,c,d])=>wx<c&&wx+40>a&&wy<d&&wy+26>b))return;n++;s+=G(wx,wy,1,[
 P('M0 0h14l-10 26h-4ZM40 0h-14l10 26h4Z','#ff8fa3',N),
 E(20,20,8,7,'#5e9a6a',N)+E(13,16,5,6,'#6fb07a',N)+R(14,19,12,7,'#e8743b',1,N),
 P('M12 26q-2 -10 4 -14l-1 -7l4 3h4l4 -3l-1 7q6 4 4 14Z','#3b3f46',N),
 C(20,12,5,'#7c8fa6',N)+P('M10 26q0 -9 10 -9t10 9Z','#7c8fa6',N),
 R(0,0,40,12,'#e8dccb',1,N)+thin('M2 4h36M2 8h36','#cfc2ad',1),
 thin('M20 0v6','#3b2622',1.2)+C(20,10,9,'#fff',`${N} opacity=".4"`)+C(20,10,4,'#fff',N)][t])})}});return K(n,s)};


/* ---------- Schul-Helfer ---------- */
const juice=(x,y,c='#f2a65a')=>K(1,G(x,y,1,P('M-9 -28h18l-2 28h-14Z','#eaf5f8')+P('M-8 -18h16l-1 18h-14Z',c,N)+thin('M3 -28l6 -12','#e05a47',2.4)));
const shaker=(x,y,c='#fff')=>K(1,G(x,y,1,R(-7,-24,14,24,c,4)+R(-7,-28,14,7,'#9aa3ad',3)));
const squeeze=(x,y,c='#e05a47')=>K(1,G(x,y,1,R(-9,-30,18,30,c,6)+P('M-4 -30l4 -10l4 10Z',dk(c,.2))));
const cutlery=(x,y)=>K(1,G(x,y,1,thin('M-6 -20v-16M0 -20v-20M6 -20v-14','#9aa3ad',3)+R(-12,-22,24,22,'#7cc3f0',4)));
const lunchbox=(x,y,c='#8cc96b')=>K(1,G(x,y,1,R(-24,-22,48,22,c,6)+R(-24,-24,48,8,dk(c,.12),4)+R(-6,-30,12,6,dk(c,.2),2)));
const fork=(x,y,r=0)=>K(1,G(x,y,1,thin('M-16 0h22M6 -4h10M6 0h12M6 4h10','#9aa3ad',2.4),r));
const spoonS=(x,y,r=0)=>K(1,G(x,y,1,thin('M-16 0h18','#9aa3ad',2.6)+E(8,0,7,4,'#9aa3ad'),r));
const bottleK=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,R(-9,-36,18,36,c,6)+R(-6,-44,12,9,dk(c,.25),3)+R(-9,-24,18,8,'#fff',1,N)));
const trayRack=(x,y)=>K(1,G(x,y,1,R(-46,-130,6,130,'#9aa3ad',2)+R(40,-130,6,130,'#9aa3ad',2)+[30,60,90,120].map((b,i)=>R(-44,-b,88,8,['#e05a47','#f2d15c','#4fa3e0','#8cc96b'][i],2)).join('')));
const peas=(x,y)=>K(1,G(x,y,1,[[-12,0],[-4,4],[6,-2],[14,3],[2,8]].map(([a,b])=>C(a,b,3.4,'#8cc96b')).join('')));
const puddle=(x,y,c='#f2a65a')=>K(1,G(x,y,1,P('M-30 0q-8 -10 8 -12q14 -8 30 0q18 2 8 12q-20 8 -46 0Z',c,`${N} opacity=".7"`)));
const medal=(x,y,c='#e8b93a')=>K(1,G(x,y,1,P('M-8 -40l8 16l8 -16','none','style="fill:none;stroke:#e05a47;stroke-width:4"')+C(0,-14,10,c)+P(STAR(0,-14,5),lt(c,.4),N)));
const scooter=(x,y,c='#e05a47',r=0)=>K(1,G(x,y,1,C(-30,-8,8,'#3b3f46')+C(30,-8,8,'#3b3f46')+R(-34,-16,64,7,c,3)+thin('M26 -14L34 -76',c,5)+thin('M24 -78h22',INK,4),r));
const jrope=(x,y)=>K(1,G(x,y,1,P('M-40 0q40 26 80 0','none','style="fill:none;stroke:#ff6f91;stroke-width:3"')+R(-48,-12,10,22,'#f2d15c',4)+R(38,-12,10,22,'#f2d15c',4)));
const abacus=(x,y)=>K(1,G(x,y,1,R(-34,-60,6,60,'#a5683f',2)+R(28,-60,6,60,'#a5683f',2)+R(-34,-62,68,6,'#a5683f',2)+[0,1,2,3].map(r=>thin(`M-28 ${-48+r*12}h56`,'#9aa3ad',1.4)+[0,1,2,3,4].map(i=>C(-22+i*8+(r%2)*6,-48+r*12,4,CR[(r+i)%CR.length])).join('')).join('')));
const terr=(x,y)=>K(1,G(x,y,1,E(0,-6,20,5,'#a5683f',N)+E(-8,-16,7,10,'#5ea84a',N)+P('M6 -6q-2 -10 6 -10q6 0 4 10Z','#f2a65a',N)+R(-24,-40,48,40,'#eaf5f8',8,'opacity=".55"')));
const paperPlane=(x,y,r=0)=>K(1,G(x,y,1,P('M-22 0l44 -14l-18 22l-6 -6Z','#fff')+thin('M-22 0l20 2',INK,1),r));
const wchart=(x,y)=>K(1,G(x,y,1,R(-46,0,92,64,'#fff',4)+TX(0,16,'Wetter',12)+C(-26,40,9,'#f2d15c')+P('M-4 46q-4 -12 8 -12q2 -8 10 -4q10 -2 8 10q4 6 -4 6Z','#cfe8f5')+thin('M26 32v12M32 34v12M38 32v12','#4fa3e0',2)));
const palette=(x,y)=>K(1,G(x,y,1,P('M-50 10q-10 -50 40 -56q50 -4 58 30q4 20 -16 18q-16 -2 -14 14q2 18 -24 22q-36 4 -44 -28Z','#e8c48a')+E(4,0,8,6,'#f4f1ea')+[[-30,-10,'#e05a47'],[-14,-30,'#f2d15c'],[10,-34,'#4fa3e0'],[30,-22,'#8cc96b'],[-28,14,'#9b7ad8']].map(([a,b,c])=>C(a,b,8,c,N)).join('')));
const splat=(x,y,c='#4fa3e0',s=1)=>K(1,G(x,y,s,P('M-20 -4q-14 -16 6 -18q4 -14 18 -6q16 -6 14 10q12 10 -4 16q-4 14 -18 6q-18 6 -16 -8Z',c,`${N} opacity=".75"`)+C(26,-14,4,c,`${N} opacity=".75"`)+C(-26,10,3,c,`${N} opacity=".75"`)));
const tube=(x,y,c='#e05a47',r=0)=>K(1,G(x,y,1,P('M-16 -8h24l6 3v4l-6 3h-24q-4 -5 0 -10Z','#f4f1ea')+R(-12,-8,14,10,c,2,N)+R(14,-6,6,6,INK,1,N),r));
const clay=(x,y,c='#ff8fa3')=>K(1,G(x,y,1,E(0,-8,12,8,c)+C(-4,-16,5,lt(c,.2))+C(-6,-17,1.2,INK,N)+C(-2,-17,1.2,INK,N)));
const hprint=(x,y,c='#e05a47',r=0)=>K(1,G(x,y,1,E(0,0,11,12,c,`${N} opacity=".85"`)+[[-12,-14,-20],[-5,-20,-6],[3,-21,4],[10,-17,16],[16,-2,50]].map(([a,b,q])=>`<ellipse cx="${a}" cy="${b}" rx="3.6" ry="8" fill="${c}" class="n" opacity=".85" transform="rotate(${q} ${a} ${b})"/>`).join(''),r));
const dryRack=(x,y)=>K(4,G(x,y,1,thin('M-80 0L-70 -140M80 0L70 -140M-76 -60h152M-74 -100h148M-72 -136h144','#a5683f',4)+[[-40,-100,'#f2d15c'],[30,-100,'#7cc3f0'],[-5,-60,'#ff8fa3']].map(([a,b,c])=>R(a-28,b,56,36,'#fff',2)+C(a-8,b+14,7,c,N)+P(`M${a-20} ${b+32}q12 -14 22 -4q8 -8 16 4Z`,'#8cc96b',N)).join('')));
const scissors=(x,y,r=0)=>K(1,G(x,y,1,C(-12,-4,5,'none','style="fill:none;stroke:#e05a47;stroke-width:3"')+C(-12,6,5,'none','style="fill:none;stroke:#e05a47;stroke-width:3"')+thin('M-8 -2L18 6M-8 4L18 -4','#9aa3ad',2.6),r));
const glue=(x,y)=>K(1,G(x,y,1,R(-7,-26,14,26,'#fff',4)+R(-5,-34,10,9,'#e05a47',3)+R(-7,-18,14,8,'#f2d15c',1,N)));
const pchain=(x1,x2,y,sag=24)=>{let s='';const L=Math.floor((x2-x1)/16);for(let i=0;i<=L;i++){const t=i/L,c=CR[i%CR.length];s+=E(f1(x1+(x2-x1)*t),f1(y+Math.sin(Math.PI*t)*sag),8,6,'none',`style="fill:none;stroke:${c};stroke-width:3.5"`)}return K(1,s)};
const tamb=(x,y)=>K(1,G(x,y,1,C(0,0,24,'#f4e3b5')+C(0,0,24,'none','style="fill:none;stroke:#e05a47;stroke-width:6"')+[0,90,180,270].map(a=>`<g transform="rotate(${a})">${R(-5,-30,10,6,'#f2d15c',2)}</g>`).join('')));
const sheet=(x,y,r=0)=>K(1,G(x,y,1,R(-26,0,52,66,'#fff',2)+[12,26,40].map(b=>thin(`M-20 ${b}h40M-20 ${b+3}h40M-20 ${b+6}h40`,'#9aa3ad',.8)).join('')+C(-8,18,2.6,INK,N)+C(4,30,2.6,INK,N)+C(12,44,2.6,INK,N)+thin('M-5.4 18v-8M6.6 30v-8M14.6 44v-8',INK,1.2),r));
const cdRack=(x,y)=>K(1,G(x,y,1,R(-30,-120,60,120,'#3b3f46',4)+Array.from({length:9},(_,i)=>R(-24,-112+i*12,48,9,CR[i%CR.length],1,N)).join('')));
const uke=(x,y,c='#e8b45a',r=-10)=>K(1,G(x,y,1,R(-4,-120,8,60,'#8a5a3b',2)+R(-7,-132,14,14,'#8a5a3b',3)+E(0,-40,20,26,c)+E(0,-66,15,16,c)+C(0,-50,6,INK,N)+R(-10,-22,20,4,'#8a5a3b',1,N),r));
const amp=(x,y)=>K(1,G(x,y,1,R(-40,-66,80,66,'#3b3f46',6)+R(-34,-48,68,40,'#5b5f66',4)+C(-16,-58,3,'#f2d15c',N)+C(-4,-58,3,'#f2d15c',N)+C(8,-58,3,'#f2d15c',N)+C(0,-28,14,'#3b3f46')));
const gcase=(x,y)=>K(1,G(x,y,1,P('M-80 0q-14 -20 4 -36q20 -8 40 4h70q12 -6 16 4v28Z','#3b3f46')+R(-20,-24,12,6,'#9aa3ad',2,N)));
const mstand=(x,y)=>K(1,G(x,y,1,thin('M0 0V-110M-26 0L0 -20L26 0',INK,3)+P('M-34 -150h68l-4 40h-60Z','#3b3f46')+R(-26,-146,24,32,'#fff',1,N)+R(2,-146,24,32,'#fff',1,N)));
const sticks=(x,y)=>K(1,G(x,y,1,thin('M-24 0L22 -8M-22 6L24 2','#d39a68',4)+C(22,-8,3,'#d39a68')+C(24,2,3,'#d39a68')));
const vinyl=(x,y,r=28,c='#e05a47')=>K(1,C(x,y,r,'#2b2b2b')+C(x,y,r*.75,'none',`style="fill:none;stroke:#444;stroke-width:1"`)+C(x,y,r*.32,c)+C(x,y,2,INK,N));
const disco=(x,y=18,len=60)=>K(1,G(x,y,1,thin(`M0 0v${len}`,INK,1.6)+C(0,len+24,24,'#cfd6dd')+[-14,-4,6,16].map(u=>thin(`M${u-10} ${len+4}v40`,'#9aa3ad',1)).join('')+thin(`M-24 ${len+16}h48M-24 ${len+30}h48`,'#9aa3ad',1)+C(-8,len+16,4,'#fff',N)+C(10,len+30,3,'#fff3b0',N)));
const twinkle=(x,y,s=1,c='#fff3b0')=>K(1,G(x,y,s,P('M0 -10q2 8 10 10q-8 2 -10 10q-2 -8 -10 -10q8 -2 10 -10Z',c,N)));
const constel=(x,y,pts)=>K(1,G(x,y,1,thin('M'+pts.map(p=>p.join(' ')).join('L'),'#9cc6ea',1.4)+pts.map(([a,b])=>C(a,b,3,'#fff3b0',N)).join('')));
const shoot=(x,y)=>K(1,G(x,y,1,P('M0 -2l-90 32l92 -24Z','#fff',`${N} opacity=".5"`)+P(STAR(0,0,7),'#fff3b0',N)));
const ufo=(x,y)=>K(1,G(x,y,1,P('M-20 4l-16 40h72l-16 -40Z','#fff3b0',`${N} opacity=".15"`)+P('M-16 -8q16 -24 32 0Z','#bfe9f7')+E(0,-4,40,10,'#9aa3ad')+[-24,-8,8,24].map(u=>C(u,-3,3,'#f2d15c',N)).join('')));
const sat=(x,y)=>K(1,G(x,y,1,R(-8,-8,16,16,'#cfd6dd',2)+R(-36,-6,24,12,'#4fa3e0',1)+R(12,-6,24,12,'#4fa3e0',1)+thin('M0 -8v-10',INK,1.4),-20));
const owl=(x,y)=>K(1,G(x,y,1,P('M-14 -40l4 -8l4 6ZM14 -40l-4 -8l-4 6Z','#a5683f')+E(0,-22,16,22,'#a5683f')+E(0,-10,9,8,'#e8c48a',N)+C(-6,-30,6,'#fff')+C(6,-30,6,'#fff')+C(-6,-30,3,INK,N)+C(6,-30,3,INK,N)+P('M-3 -24l3 5l3 -5Z','#f2b33d',N)));
const thermos=(x,y)=>K(1,G(x,y,1,R(-10,-46,20,46,'#e05a47',6)+R(-8,-54,16,10,'#9aa3ad',3)+R(-10,-28,20,6,'#fff',1,N)));
const binoc=(x,y)=>K(1,G(x,y,1,R(-22,-20,18,20,'#3b3f46',5)+R(4,-20,18,20,'#3b3f46',5)+R(-6,-16,12,8,'#5b5f66',2)+E(-13,-20,8,3,'#9cc6ea',N)+E(13,-20,8,3,'#9cc6ea',N)));
const vane=(x,y)=>K(1,G(x,y,1,thin('M0 0V-50M-14 -36h28',INK,2.4)+P('M-20 -50l16 -6v12Z','#f2d15c')+P('M4 -54h18v8h-18Z','#f2d15c')));
const sbag=(x,y,c='#7cc3f0')=>K(1,G(x,y,1,R(-60,-24,120,24,c,12)+R(-60,-24,36,24,lt(c,.3),12)+thin('M-20 -20v16',dk(c,.2),2)));
const planetS=(x,y,r,c,ring)=>K(1,(ring?E(x,y,r*1.8,r*.4,'none',`style="fill:none;stroke:${ring};stroke-width:3"`):'')+C(x,y,r,c)+C(f1(x-r*.3),f1(y-r*.3),f1(r*.25),'#fff',`${N} opacity=".4"`));
const blanket=(x,y,w=240,h=70,c='#ff8fa3')=>K(1,G(x,y,1,P(`M${-w/2} 0l20 ${-h}h${w-40}l20 ${h}Z`,c)+thin(`M${-w/2+40} 0l14 ${-h}M${-w/2+90} 0l8 ${-h}M${w/2-90} 0l-8 ${-h}M${w/2-40} 0l-14 ${-h}`,'#fff',3)));


/* ---------- Tier-Helfer ---------- */
const collar=(x,y,c='#e05a47')=>K(1,G(x,y,1,E(0,20,14,18,'none',`style="fill:none;stroke:${c};stroke-width:5"`)+C(0,40,6,'#f2d15c')+C(0,40,2,INK,N)));
const carrier=(x,y,c='#7cc3f0')=>K(1,G(x,y,1,R(-46,-50,92,50,c,10)+R(-30,-62,60,14,dk(c,.2),7)+R(-24,-58,48,6,lt(c,.4),3,N)+R(12,-42,28,34,'#3b3f46',4)+thin('M19 -42v34M26 -42v34M33 -42v34','#9aa3ad',2)+R(-38,-40,8,22,lt(c,.3),3,N)));
const wbot=(x,y)=>K(1,G(x,y,1,R(-7,0,14,44,'#e9fbff',5)+R(-7,24,14,20,'#7fd3ea',5,N)+R(-5,-6,10,8,'#4fa3e0',2)+thin('M0 44v12','#9aa3ad',3)));
const hhouse=(x,y,c='#d39a68')=>K(1,G(x,y,1,P('M-30 0v-30l30 -22l30 22v30Z',c)+thin('M-36 -26l36 -28l36 28',dk(c,.3),6)+P('M-10 0v-12a10 10 0 0 1 20 0v12Z','#3b2622')));
const perch=(x,y,w=56,len=50)=>K(1,G(x,y,1,thin(`M${-w/2+4} 0v${len}M${w/2-4} 0v${len}`,'#9aa3ad',1.6)+R(-w/2,len,w,7,'#a5683f',3)));
const seedD=(x,y)=>K(1,G(x,y,1,P('M-16 -10h32l-4 10h-24Z','#f2d15c')+[-8,-2,4,10].map(u=>C(u,-11,2.4,'#c08a52',N)).join('')));
const mirror=(x,y)=>K(1,G(x,y,1,thin('M0 0v12','#9aa3ad',1.6)+E(0,26,10,14,'#cfe8f5')+E(0,26,10,14,'none','style="fill:none;stroke:#e05a47;stroke-width:3"')+thin('M-3 20l4 -4',W,1.6)));
const hay=(x,y,w=60)=>K(1,G(x,y,1,R(-w/2,-24,w,24,'#e8c86a',4)+thin(Array.from({length:Math.floor(w/10)},(_,i)=>`M${-w/2+5+i*10} -21l3 16`).join(''),'#c9a23f',1.4)+thin(`M${-w/2} -13h${w}`,'#a5683f',2)));
const carrot=(x,y,r=0)=>K(1,G(x,y,1,P('M-4 -2l24 -3l-24 -7Z','#f28c38')+thin('M-4 -7l-9 -7M-4 -7l-11 0M-4 -7l-9 6','#5ea84a',2.6),r));
const catgrass=(x,y)=>K(1,G(x,y,1,P('M-16 -22h32l-4 22h-24Z','#e8743b')+thin('M-10 -22l-6 -28M-4 -22l-2 -34M2 -22l4 -32M8 -22l8 -26M0 -22v-24','#5ea84a',2.6)));
const wand=(x,y,r=0)=>K(1,G(x,y,1,thin('M0 0l60 -46','#a5683f',3)+P('M60 -46q20 10 14 36','none','style="fill:none;stroke:#9aa3ad;stroke-width:1.4"')+P('M74 -10q-10 10 -2 24q8 -8 2 -24Z','#ff6f91')+P('M74 -10q10 6 8 22q-8 -4 -8 -22Z','#7cc3f0'),r));
const kib=(x,y)=>K(1,G(x,y,1,[[-14,0],[-6,4],[2,-2],[10,3],[16,-1],[-2,7]].map(([a,b])=>C(a,b,3,'#a5683f',N)).join('')));
const pawTrail=(x1,y1,x2,y2,n,c='#a5683f')=>{let s='';const o=`${N} opacity=".5"`,rot=Math.round(Math.atan2(y2-y1,x2-x1)*57.3+90);for(let i=0;i<n;i++){const t=i/(n-1),px=x1+(x2-x1)*t,py=y1+(y2-y1)*t+(i%2?7:-7);s+=G(f1(px),f1(py),.8,E(0,0,7,6,c,o)+C(-7,-8,3,c,o)+C(0,-11,3,c,o)+C(7,-8,3,c,o),rot)}return K(Math.ceil(n/2),s)};
const dogF=(c='#c08a52')=>E(-19,-2,8,15,dk(c,.25))+E(19,-2,8,15,dk(c,.25))+C(0,0,19,c)+E(0,8,10,7,lt(c,.45),N)+C(-7,-4,2.6,INK,N)+C(7,-4,2.6,INK,N)+E(0,4,4,3,INK,N);
const catF=(c='#f2a65a')=>P('M-17 -8l2 -18l12 9ZM17 -8l-2 -18l-12 9Z',c)+C(0,0,18,c)+C(-7,-3,2.6,INK,N)+C(7,-3,2.6,INK,N)+P('M-3 4h6l-3 3Z','#ff8fa3',N)+thin('M-6 7l-14 -2M-6 9l-14 4M6 7l14 -2M6 9l14 4',INK,1);
const petPic=(x,y,k='dog',c,fc='#a5683f',bg='#fff3d6')=>K(1,G(x,y,1,R(-34,-34,68,68,fc,4)+R(-28,-28,56,56,bg,2)+(k==='cat'?catF(c||'#f2a65a'):dogF(c||'#c08a52'))));
const adopt=(x,y,k='dog',c)=>K(1,G(x,y,1,R(-50,0,100,124,'#fff',3)+C(0,6,4,'#e05a47')+`<g transform="translate(0 50)">${k==='cat'?catF(c||'#9aa3ad'):dogF(c||'#c08a52')}</g>`+TX(0,92,'Suche',13)+TX(0,108,'Zuhause',13)+P(HEART(38,112,5),'#e05a47',N)));
const gpig=(x,y,c='#e8b07c')=>K(1,G(x,y,1,E(0,-14,22,14,c)+E(-8,-18,8,7,'#fff',N)+C(14,-20,2.4,INK,N)+E(10,-26,5,3,dk(c,.2),N)));
const valance=(x1,x2,y,c='#ff8fa3')=>{let s=R(x1,y-6,x2-x1,8,'#a5683f',3);const n2=Math.floor((x2-x1)/40);for(let i=0;i<n2;i++)s+=P(`M${x1+i*40} ${y}h40v14a20 20 0 0 1 -40 0Z`,i%2?lt(c,.35):c);return K(1,s)};
const suncatch=(x,y,len=60,c='#f2d15c')=>K(1,G(x,y,1,thin(`M0 0v${len}`,'#9aa3ad',1.4)+P(STAR(0,len+12,12),c,'opacity=".85"')+C(0,len+30,4,'#7cc3f0',`opacity=".85"`)));
const dangle=(x,y,len=50,c='#9aa3ad')=>K(1,G(x,y,1,thin(`M0 0v${len}`,'#9aa3ad',1.4)+E(0,len+8,9,7,c)+C(-6,len+2,3,'#ff8fa3',N)+thin(`M8 ${len+10}q8 4 6 12`,INK,1.4)));
const litter=(x,y,c='#7cc3f0')=>K(1,G(x,y,1,P('M-46 0l-6 -30h104l-6 30Z',c)+R(-52,-34,104,8,dk(c,.15),3)+E(-10,-34,30,3,'#e8dccb',N)+thin('M30 -34l22 -30',  '#e05a47',4)+R(46,-74,16,14,'#e05a47',3)));
const kitten=(x,y,c='#9aa3ad')=>K(1,G(x,y,1,E(0,-12,24,14,c)+C(-18,-18,11,c)+P('M-26 -24l2 -10l7 6ZM-12 -26l2 -10l5 8Z',c)+thin('M-22 -18q2 2 4 0M-15 -18q2 2 4 0',INK,1.4)+thin('M22 -6q14 4 6 -12',c,6)));
const catbed=(x,y,c='#c46a9b')=>K(1,G(x,y,1,E(0,-12,44,14,c)+E(0,-16,34,8,lt(c,.4),N)));
const wdisp=(x,y)=>K(1,G(x,y,1,P('M-30 0l4 -12h52l4 12Z','#4fa3e0')+R(-14,-62,28,50,'#e9fbff',8)+R(-14,-40,28,28,'#7fd3ea',6,N)+R(-6,-70,12,10,'#4fa3e0',3)));
const squeak=(x,y,r=0)=>K(1,G(x,y,1,E(0,-10,18,10,'#f2d15c')+C(16,-20,8,'#f2d15c')+P('M22 -20l10 2l-10 4Z','#f28c38')+P('M12 -28q2 -8 6 -2q2 -6 6 0Z','#e05a47')+C(17,-22,1.6,INK,N),r));
const gbrush=(x,y,r=0)=>K(1,G(x,y,1,R(-30,-10,34,14,'#a5683f',6)+R(4,-6,30,6,'#a5683f',3)+thin('M-26 4v6M-18 4v6M-10 4v6M-2 4v6','#3b3f46',2),r));
const tball=(x,y)=>K(1,G(x,y,1,C(0,-9,9,'#d6e94a')+P('M-8 -13q8 6 16 0','none','style="fill:none;stroke:#fff;stroke-width:1.6"')));
/* Aquarium */
const castle=(x,y,c='#d9c9a3')=>K(1,G(x,y,1,R(-26,-36,52,36,c,2)+R(-38,-54,20,54,c,2)+R(18,-54,20,54,c,2)+R(-38,-62,7,9,c,1)+R(-25,-62,7,9,c,1)+R(18,-62,7,9,c,1)+R(31,-62,7,9,c,1)+P('M-8 0v-14a8 8 0 0 1 16 0v14Z','#3b2622')+R(-31,-44,7,10,'#3b2622',3,N)+R(25,-44,7,10,'#3b2622',3,N)+thin('M28 -62v-16',INK,2)+P('M28 -78l12 4l-12 4Z','#e05a47')));
const chest=(x,y)=>K(1,G(x,y,1,R(-24,-22,48,22,'#a5683f',3)+P('M-24 -22q0 -16 24 -16t24 16Z','#c08a52')+thin('M-24 -14h48','#e8b93a',3)+R(-4,-20,8,10,'#e8b93a',2)+C(14,-44,4,'#e9fbff',`opacity=".7"`)+C(20,-58,3,'#e9fbff',`opacity=".7"`)));
const starF=(x,y,c='#f2a65a',r=0)=>K(1,G(x,y,1,P(STAR(0,-8,12),c)+C(0,-8,3,lt(c,.35),N),r));
const coral=(x,y,c='#ff6f91')=>K(1,G(x,y,1,thin('M0 0v-30M0 -16l-14 -14M0 -22l12 -16M-14 -30v-10M12 -38l6 -8',c,6)));
const crab=(x,y,c='#e05a47')=>K(1,G(x,y,1,thin('M-10 -6l-10 6M-8 -4l-6 8M10 -6l10 6M8 -4l6 8',c,2.4)+E(0,-10,14,9,c)+thin('M-12 -14l-6 -6M12 -14l6 -6',c,3)+C(-19,-22,5,c)+C(19,-22,5,c)+thin('M-5 -17v-6M5 -17v-6',INK,1.6)+C(-5,-23,2,INK,N)+C(5,-23,2,INK,N)));
const anchor=(x,y)=>K(1,G(x,y,1,thin('M0 -4v-42M-10 -36h20M-18 -16q18 18 36 0','#7a7f86',5)+C(0,-50,5,'none','style="fill:none;stroke:#7a7f86;stroke-width:3"'),-12));
const bubs=(x,y,n=5)=>K(1,G(x,y,1,Array.from({length:n},(_,i)=>C(i%2?4:-4,-i*22,3+i*.8,'#e9fbff','style="fill:#e9fbff;stroke:#fff;stroke-width:1.4;opacity:.7"')).join('')));
const pebbles=(x1,x2,y,sdv=3)=>{seed(sdv);let s='';const L=Math.floor((x2-x1)/12);for(let i=0;i<L;i++)s+=E(f1(x1+i*12+rr()*4),f1(y+rr()*4),5,3.4,['#ff8fa3','#7cc3f0','#f2d15c','#8cc96b','#fff','#9b7ad8'][Math.floor(rr()*6)],N);return K(Math.ceil(L/5),s)};
const anem=(x,y,c='#9b7ad8')=>K(1,G(x,y,1,thin('M-12 0q-6 -20 -2 -30M-6 0q-2 -22 2 -34M0 0q2 -24 0 -36M6 0q4 -20 4 -32M12 0q6 -18 2 -28',c,4)+E(0,0,14,4,dk(c,.2))));
const diver=(x,y)=>K(1,G(x,y,1,R(-10,-30,20,30,'#f2b33d',4)+C(0,-40,13,'#e8b93a')+C(0,-40,7,'#bfe9f7')+R(-14,-6,28,6,'#7a7f86',2)));
const ship=(x,y)=>K(1,G(x,y,1,P('M-50 0q10 -26 50 -30q40 4 50 30Z','#8a5a3b')+thin('M-34 -10h68M-40 -4h80','#6b4128',2)+thin('M0 -28l12 -42','#8a5a3b',5)+P('M12 -64l24 12l-26 6Z','#e8e2d6')+C(-20,-18,4,'#3b2622',N)+C(20,-18,4,'#3b2622',N),-6));
const fishGar=(x1,x2,y,sag=16)=>{let s=thin(`M${x1} ${y}Q${(x1+x2)/2} ${y+sag*2} ${x2} ${y}`,'#9aa3ad',1.6);const L=Math.floor((x2-x1)/70);for(let i=1;i<L;i++){const t=i/L,xx=x1+(x2-x1)*t,yy=y+4*sag*t*(1-t),c=CR[i%CR.length];s+=G(f1(xx),f1(yy),1,thin('M0 0v8',INK,1)+P('M-14 18q12 -12 24 0q-12 12 -24 0Z',c)+P('M8 18l9 -7v14Z',c)+C(-7,16,1.6,INK,N))}return K(L-1,s)};
const netH=(x,y,r=-14)=>K(1,G(x,y,1,thin('M0 0v-90','#a5683f',4)+P('M-16 -90q16 44 32 0Z','#fff','opacity=".7"')+E(0,-90,16,5,'none','style="fill:none;stroke:#3b3f46;stroke-width:3"'),r));
const fishFood=(x,y,c='#f2b33d')=>K(1,G(x,y,1,R(-11,-28,22,28,c,4)+R(-12,-34,24,8,'#e05a47',3)+P('M-6 -14q6 -6 10 0q-4 6 -10 0ZM4 -14l5 -4v8Z','#4fa3e0',N)));
const tankS=(x,y,c='#f2a65a')=>K(1,G(x,y,1,R(-34,-44,68,44,'#7fd3ea',4)+R(-34,-10,68,10,'#e8d49a',0,N)+P('M-8 -26q8 -8 16 0q-8 8 -16 0ZM8 -26l6 -5v10Z',c,N)+R(-38,-48,76,6,'#4b5a66',3)));
const hlamp=(x,y)=>K(1,G(x,y,1,thin('M0 0v12',INK,2)+C(0,34,26,'#fff3b0',`${N} opacity=".35"`)+P('M-18 30l6 -18h24l6 18Z','#3b3f46')+E(0,31,10,4,'#fff3b0',N)));
const wdish=(x,y)=>K(1,G(x,y,1,E(0,-6,30,9,'#9aa3ad')+E(0,-8,22,5,'#7fd3ea',N)));
const cave=(x,y)=>K(1,G(x,y,1,P('M-48 0q6 -46 48 -48q42 2 48 48Z','#9aa3ad')+P('M-16 0q2 -22 16 -22t16 22Z','#3b3f46',N)+thin('M-30 -30q10 -8 20 -6',W,2)));
const lettuce=(x,y)=>K(1,G(x,y,1,P('M-16 0q-6 -18 6 -22q8 -10 16 0q12 4 6 22Z','#8cc96b')+thin('M0 -2v-18',lt('#8cc96b',.4),2)));
const noKnock=(x,y)=>K(1,G(x,y,1,C(0,0,20,'#fff')+C(0,0,20,'none','style="fill:none;stroke:#e05a47;stroke-width:4"')+R(-8,-8,16,16,'#e8b07c',5)+thin('M-14 14l28 -28','#e05a47',4)));
const plushF=(x,y,c='#f2a65a')=>K(1,G(x,y,1,P('M-30 -14q24 -26 50 0q-26 24 -50 0Z',c)+P('M18 -14l16 -12v24Z',c)+thin('M-8 -26q4 12 0 24',dk(c,.2),2)+C(-18,-16,3,INK,N)));
/* Hundewiese */
const slalom=(x1,x2,y,n=5)=>{let s='';for(let i=0;i<n;i++){const x=f1(x1+(x2-x1)*i/(n-1));s+=E(x,y,10,3,'#3b3f46',N)+R(x-4,y-80,8,80,'#fff',3)+R(x-4,y-64,8,12,i%2?'#4fa3e0':'#e05a47',0,N)+R(x-4,y-36,8,12,i%2?'#4fa3e0':'#e05a47',0,N)}return K(n,s)};
const tunnel=(x,y,c='#7cc3f0')=>K(2,G(x,y,1,P('M-80 -70h140q30 0 30 35t-30 35h-140Z',c)+thin('M-50 -70v70M-20 -70v70M10 -70v70M40 -70v70',dk(c,.15),2)+E(-80,-35,18,35,dk(c,.2))+E(-80,-35,12,28,'#3b3f46',N)));
const pool=(x,y,w=180,c='#7cc3f0')=>K(2,G(x,y,1,E(0,-w/7,w/2,w/7,'#4fa3e0')+E(0,-w/7-3,w/2-12,w/7-9,c)+E(-w/6,-w/7-6,w/10,4,'#fff',`${N} opacity=".55"`)));
const molehill=(x,y)=>K(1,G(x,y,1,P('M-30 0q10 -26 30 -28q20 2 30 28Z','#8a5a3b')+C(-12,-8,3,'#6b4128',N)+C(10,-14,3,'#6b4128',N)));
const tap=(x,y)=>K(1,G(x,y,1,R(-10,-10,24,12,'#9aa3ad',3)+R(10,-6,8,16,'#9aa3ad',2)+C(-2,-16,7,'#e05a47')+thin('M14 10q2 40 34 46q30 6 40 20','#5ea84a',5)));
const bagDisp=(x,y)=>K(1,G(x,y,1,R(-3,-100,6,100,'#5ea84a',2)+R(-18,-136,36,42,'#5ea84a',5)+R(-12,-128,24,18,'#fff',3,N)+E(0,-118,4,3,'#5ea84a',N)+C(-4,-123,1.6,'#5ea84a',N)+C(0,-124,1.6,'#5ea84a',N)+C(4,-123,1.6,'#5ea84a',N)+R(-6,-100,12,10,'#3b3f46',2)));
const wtower=(x,y)=>K(1,G(x,y,1,thin('M-14 0l4 -16M14 0l-4 -16',INK,2.4)+R(-20,-48,40,32,'#a5683f',4)+thin('M-20 -38h40M-20 -26h40','#8a5a3b',2)+P('M-24 -48l24 -16l24 16Z','#8a5a3b')));
const chim=(x,y)=>K(1,G(x,y,1,R(-12,-30,24,30,'#c9573f',2)+R(-15,-34,30,6,'#9aa3ad',2)+C(-2,-46,8,'#fff',`${N} opacity=".6"`)+C(8,-60,10,'#fff',`${N} opacity=".45"`)));

/* ---------- Camping-Helfer ---------- */
const solar=(x,y,w=200)=>K(1,G(x,y,1,thin(`M${-w/2+20} 0v-8M${w/2-20} 0v-8`,INK,2.4)+P(`M${-w/2} -8l12 -20h${w-24}l12 20Z`,'#3d5a8a')+thin(`M${-w/6} -28l-4 20M${w/6} -28l4 20M${-w/2+6} -18h${w-12}`,'#9cc6ea',1.6)));
const roofbox=(x,y,c='#3b3f46')=>K(1,G(x,y,1,P('M-130 0q0 -40 60 -44h140q60 4 60 44Z',c)+thin('M-100 -14h200',lt(c,.3),3)));
const jerry=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,R(-22,-50,44,50,c,6)+R(-12,-60,10,12,dk(c,.3),2)+R(2,-58,16,6,dk(c,.3),3)+thin('M-14 -38l28 26M14 -38l-28 26',dk(c,.15),2)));
const gasB=(x,y)=>K(1,G(x,y,1,R(-20,-64,40,64,'#9aa3ad',14)+R(-8,-74,16,12,'#5b5f66',3)+R(-20,-40,40,8,'#e05a47',0,N)));
const chock=(x,y)=>K(1,G(x,y,1,P('M-18 0l18 -16l18 16Z','#f2d15c')));
const flip=(x,y,c='#ff6f91',r=0)=>K(1,G(x,y,1,E(0,-10,9,20,c)+thin('M0 -22l-7 10M0 -22l7 10','#fff',2.4),r));
const stkT=(x,y,t,c='#f2d15c',tc=INK)=>K(1,G(x,y,1,E(0,0,30,20,c)+E(0,0,25,15,'none',`style="fill:none;stroke:#fff;stroke-width:2"`)+TX(0,5,t,12,tc)));
const mlight=(x,y)=>K(1,G(x,y,1,R(-8,-12,16,24,'#f2a65a',5)+R(-5,-9,10,8,'#fff3b0',3,N)));
const cpin=(x,y,c='#e05a47')=>thin(`M${x} ${y+4}v6`,INK,1.4)+C(x,y,4,c);
const mapW=(x,y,w=150,h=100)=>K(3,G(x,y,1,R(0,0,w,h,'#bfe3f0',3)+P(`M${w*.08} ${h*.3}q${w*.1} ${-h*.2} ${w*.24} ${-h*.06}q${w*.06} ${h*.2} ${-w*.04} ${h*.36}q${-w*.16} ${h*.12} ${-w*.2} ${-h*.3}Z`,'#8cc96b',N)+P(`M${w*.5} ${h*.18}q${w*.2} ${-h*.08} ${w*.36} ${h*.1}q${w*.06} ${h*.3} ${-w*.14} ${h*.44}q${-w*.24} ${h*.1} ${-w*.22} ${-h*.54}Z`,'#8cc96b',N)+thin(`M${w*.2} ${h*.4}Q${w*.4} ${h*.95} ${w*.7} ${h*.5}`,'#e05a47',2)+cpin(w*.2,h*.36)+cpin(w*.7,h*.46,'#4fa3e0')+cpin(w*.45,h*.66,'#f2d15c')));
const potC=(x,y,c='#e05a47')=>K(1,G(x,y,1,R(-20,-26,40,26,c,4)+R(-22,-30,44,6,dk(c,.2),3)+R(-4,-36,8,6,dk(c,.3),2)+thin('M-20 -18h-6M20 -18h6',INK,3)));
const spade=(x,y,c='#4fa3e0',r=0)=>K(1,G(x,y,1,thin('M0 0v-40',c,4)+P('M-9 0h18l-3 16h-12Z',c)+R(-8,-46,16,6,c,3),r));
const stepsS=(x1,y1,x2,y2,n)=>{let s='';const rot=Math.round(Math.atan2(y2-y1,x2-x1)*57.3+90);for(let i=0;i<n;i++){const t=i/(n-1),px=x1+(x2-x1)*t,py=y1+(y2-y1)*t+(i%2?8:-8);s+=G(f1(px),f1(py),1,E(0,0,6,10,'#c4b28a',N)+C(-3,-13,2.4,'#c4b28a',N)+C(2,-14,2.4,'#c4b28a',N),rot)}return K(Math.ceil(n/2),s)};
const hammock=(x1,x2,y,c='#e05a47')=>K(2,thin(`M${x1} ${y}Q${(x1+x2)/2} ${y+56} ${x2} ${y}`,c,9)+thin(`M${x1+16} ${y+10}Q${(x1+x2)/2} ${y+58} ${x2-16} ${y+10}`,'#fff',2.4));
const fwood=(x,y)=>K(2,G(x,y,1,[[-26,0],[0,0],[26,0],[-13,-20],[13,-20],[0,-40]].map(([a,b])=>C(a,b-10,11,'#a5683f')+C(a,b-10,6,'#e8c48a',N)).join('')));
const stump=(x,y)=>K(1,G(x,y,1,R(-26,-30,52,30,'#8a5a3b',4)+E(0,-30,26,8,'#e8c48a')+E(0,-30,14,4,'none','style="fill:none;stroke:#c9a06a;stroke-width:2"')+thin('M-26 0l-10 6M26 0l10 6','#8a5a3b',5)));
const signP=(x,y,t1,t2)=>K(2,G(x,y,1,R(-4,-120,8,120,'#8a5a3b',2)+P('M-6 -112h82l14 12l-14 12h-82Z','#e8c48a')+TX(38,-95,t1,13)+P('M6 -76h-82l-14 12l14 12h82Z','#e8c48a')+TX(-38,-59,t2,13)));
const lring=(x,y)=>K(1,G(x,y,1,C(0,0,18,'#fff')+P('M0 -18a18 18 0 0 1 18 18h-9a9 9 0 0 0 -9 -9ZM0 18a18 18 0 0 1 -18 -18h9a9 9 0 0 0 9 9Z','#e05a47',N)+C(0,0,9,'#a5683f')+C(0,0,18,'none')));
const reeds=(x,y)=>K(1,G(x,y,1,thin('M-8 0q-4 -30 -2 -50M0 0q2 -34 0 -62M8 0q6 -24 8 -44','#4f8a5c',3)+R(-5,-68,7,20,'#8a5a3b',3)+R(4,-58,6,16,'#8a5a3b',3)));
const sbagR=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,R(-34,-30,68,30,c,15)+E(30,-15,6,15,dk(c,.2))+thin('M-12 -30v30M10 -30v30',dk(c,.25),3)));
const pack=(x,y,c='#e05a47')=>K(1,G(x,y,1,R(-24,-60,48,60,c,10)+R(-17,-32,34,22,dk(c,.12),6)+R(-24,-66,48,16,dk(c,.2),7)+R(-30,-12,60,12,'#4fa3e0',6)));
const compass=(x,y)=>K(1,G(x,y,1,C(0,-12,12,'#e8b93a')+C(0,-12,9,'#fff')+P('M0 -20l3 8h-6Z','#e05a47',N)+P('M0 -4l3 -8h-6Z','#3b3f46',N)));
const guitar=(x,y,r=-14)=>K(1,G(x,y,1,R(-4,-150,8,80,'#8a5a3b',2)+R(-7,-164,14,16,'#8a5a3b',3)+E(0,-46,30,36,'#e8a85a')+E(0,-86,22,22,'#e8a85a')+C(0,-66,9,INK,N)+R(-14,-24,28,5,'#8a5a3b',1,N),r));
const eagle=(x,y)=>K(1,G(x,y,1,P('M-40 0q20 -16 40 -2q20 -14 40 2q-20 -6 -40 6q-20 -12 -40 -6Z','#5b3a2a')+C(2,-2,4,'#fff',N)));
const hut=(x,y)=>K(1,G(x,y,1,R(-16,-16,32,16,'#a5683f',2)+P('M-20 -16l20 -16l20 16Z','#e05a47')+R(-4,-10,8,10,'#3b2622',1,N)));
const cross=(x,y)=>K(1,G(x,y,1,thin('M0 0v-30M-9 -22h18','#5b3a2a',3)));
const jumpF=(x,y,c='#f2a65a')=>K(1,G(x,y,1,thin('M-30 14q30 -10 60 0','#fff',2)+P('M-14 4q12 -24 28 -6q-14 18 -28 6Z',c)+P('M-14 4l-8 -10l2 14Z',c)+C(6,-6,1.8,INK,N)+C(24,-14,2.4,'#fff',N)+C(30,-6,2,'#fff',N)));
const duckL=(x,y,f=1)=>K(1,G(x,y,1,E(0,-8,20,10,'#b08a5a')+C(16*f,-20,8,'#2f7a4f')+P(`M${22*f} -20l${10*f} 2l${-10*f} 4Z`,'#f2b33d')+C(18*f,-22,1.6,INK,N)+thin(`M${-14*f} -10q8 -6 18 0`,'#fff',2)+E(0,2,26,3,'#fff',`${N} opacity=".45"`)));
const moonS=(x,y,r=22)=>K(1,G(x,y,1,P(`M0 ${-r}a${r} ${r} 0 1 0 0 ${2*r}a${r*.8} ${r*.8} 0 1 1 0 ${-2*r}Z`,'#fff8dc',`${N} opacity=".85"`)));
const bhouse=(x,y,c='#e05a47')=>K(1,G(x,y,1,R(-14,-30,28,30,'#e8c48a',2)+P('M-18 -30l18 -14l18 14Z',c)+C(0,-16,5,'#3b2622',N)+thin('M0 -8v6',INK,2)));
const squirrel=(x,y)=>K(1,G(x,y,1,P('M10 -10q24 -6 18 -30q-6 -14 -18 -4q12 4 6 18Z','#c46a2a')+E(0,-12,12,12,'#c46a2a')+C(-8,-26,8,'#c46a2a')+P('M-10 -34l2 -6l4 5Z','#c46a2a')+C(-11,-27,1.6,INK,N)+E(-4,-12,4,6,'#e8c48a',N)));


/* ---------- Extra-Helfer ---------- */
const buggy=(x,y,c='#9b7ad8')=>K(1,G(x,y,1,P('M-40 -42q0 -40 40 -40v40Z',dk(c,.15))+R(-44,-44,84,28,c,10)+thin('M40 -40l18 -36h12',INK,3)+thin('M-30 -16l-6 10M30 -16l6 10',INK,2.4)+C(-36,-6,8,'#3b3f46')+C(36,-6,8,'#3b3f46')+C(-36,-6,3,'#cfd6dd',N)+C(36,-6,3,'#cfd6dd',N)));
const ticket=(x,y)=>K(1,G(x,y,1,E(0,0,22,5,'#9aa3ad')+R(-3,-100,6,100,'#9aa3ad',2)+R(-20,-132,40,36,'#e05a47',6)+R(-12,-104,24,10,'#fff',2,N)+TX(0,-110,'Nr.',12,'#fff')));
const coatR=(x,y)=>K(2,G(x,y,1,R(-3,-170,6,170,'#8a5a3b',2)+thin('M-24 0l24 -14l24 14','#8a5a3b',4)+P('M-30 -152h22l4 80h-30Z','#4fa3e0')+P('M8 -156q12 0 14 8l4 52h-22Z','#e05a47')));
const stoolR=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,thin('M0 -14l-22 10M0 -14l22 10M0 -14v12','#9aa3ad',3)+R(-3,-46,6,32,'#9aa3ad',2)+E(0,-50,26,9,c)+C(-22,-2,4,INK,N)+C(22,-2,4,INK,N)+C(0,0,4,INK,N)));
const scaleC=(x,y)=>K(1,G(x,y,1,R(-30,-12,60,12,'#e8e2d6',3)+R(-6,-150,12,140,'#cfd6dd',3)+R(-18,-176,36,28,'#fff',4)+thin('M-12 -160h24',INK,1.4)+thin('M0 -170v8','#e05a47',2)));
const medCart=(x,y)=>K(1,G(x,y,1,R(-56,-96,112,84,'#fff',6)+[-84,-56].map(b=>R(-48,b,96,22,'#e8f6fb',3)+R(-8,b+8,16,5,'#9aa3ad',2,N)).join('')+R(-60,-100,120,8,'#7cc3f0',3)+C(-44,-6,6,INK)+C(44,-6,6,INK)+R(-34,-118,20,18,'#e05a47',3)+thin('M-24 -114v10M-29 -109h10','#fff',3)+R(12,-116,14,16,'#f2a65a',3)));
const ptowel=(x,y)=>K(1,G(x,y,1,R(-24,-30,48,46,'#fff',6)+R(-18,16,36,14,'#f7f2e8',1)+R(-10,-22,20,6,'#cfd6dd',2,N)));
const chairP=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,thin('M-18 0v-40M18 0v-40',INK,3)+R(-22,-46,44,8,c,4)+R(-22,-92,10,50,c,4)));
const otable=(x,y)=>K(1,G(x,y,1,R(-30,-12,60,8,'#9aa3ad',3)+R(-4,-100,8,90,'#9aa3ad',2)+R(-40,-110,80,10,'#d9b58a',3)+R(-30,-126,18,16,'#fff',2)+C(18,-118,7,'#e05a47')+C(-6,-4,4,INK,N)+C(22,-4,4,INK,N)));
const puzzle=(x,y)=>K(1,G(x,y,1,[[-16,-6,'#e05a47'],[0,-8,'#4fa3e0'],[16,-5,'#f2d15c'],[-6,4,'#8cc96b']].map(([a,b,c])=>R(a-7,b-5,14,10,c,2)+C(a+7,b,3,c,N)).join('')));
const acUnit=(x,y)=>K(1,G(x,y,1,R(-50,-60,100,60,'#cfd6dd',4)+C(-14,-30,22,'#9aa3ad')+thin('M-14 -50v40M-34 -30h40M-28 -44l28 28M0 -44l-28 28','#cfd6dd',2)+thin('M16 -50h26M16 -40h26M16 -30h26M16 -20h26','#9aa3ad',2)));
const stretcher=(x,y)=>K(1,G(x,y,1,thin('M-56 -10v10M56 -10v10',INK,3)+thin('M-82 -17h164','#9aa3ad',3)+R(-70,-24,140,14,'#e05a47',4)+R(-64,-30,40,10,'#fff',5)));
const ventP=(x,y)=>K(1,G(x,y,1,R(-8,-30,16,30,'#9aa3ad',2)+P('M-16 -30q16 -16 32 0Z','#cfd6dd')));
const rpin=(x,y,r=0)=>K(1,G(x,y,1,R(-36,-4,12,6,'#a5683f',3)+R(24,-4,12,6,'#a5683f',3)+R(-24,-8,48,14,'#e8c48a',7),r));
const mcan=(x,y)=>K(1,G(x,y,1,P('M-18 0v-50l6 -10v-8h24v8l6 10v50Z','#cfd6dd')+R(-14,-74,28,8,'#9aa3ad',3)+thin('M-18 -30h36','#9aa3ad',2)));
const trayS=(x,y)=>K(1,G(x,y,1,[0,1,2,3].map(i=>R(-36,-8-i*7,72,6,i%2?'#9aa3ad':'#b8c0c8',2)).join('')));
const butter=(x,y)=>K(1,G(x,y,1,P('M-18 0v-12l6 -6h30v18Z','#f7e08a')+P('M-18 -12l6 -6h30l-6 6Z','#fff3b0')));
const wcan=(x,y,c='#4fa3e0')=>K(1,G(x,y,1,thin('M18 -20l26 -20',c,5)+P('M40 -46l10 -4l-2 12Z',dk(c,.2))+R(-20,-34,40,34,c,6)+thin('M-12 -34q12 -22 24 0',dk(c,.2),4)));
const rocket=(x,y)=>K(1,G(x,y,1,thin('M-18 0h36','#9aa3ad',3)+P('M-8 -20l8 14l8 -14Z','#f2b33d')+P('M-12 -36l-12 16v6l12 -6ZM12 -36l12 16v6l-12 -6Z','#e05a47')+P('M-12 -20v-50q12 -26 24 0v50Z','#fff')+C(0,-56,6,'#7cc3f0')));
const planis=(x,y)=>K(1,G(x,y,1,C(0,-22,20,'#2a3a6a')+C(0,-22,20,'none','style="fill:none;stroke:#e8b93a;stroke-width:4"')+[[-8,-28],[6,-16],[2,-32],[-4,-12],[10,-26]].map(([a,b])=>C(a,b,1.8,'#fff3b0',N)).join('')));
const bongo=(x,y)=>K(1,G(x,y,1,P('M-34 0l-4 -40h30l-4 40Z','#c46a2a')+E(-23,-40,15,4,'#f4e3b5')+P('M4 0l-4 -34h34l-4 34Z','#e8743b')+E(17,-34,17,4,'#f4e3b5')));
const harm=(x,y)=>K(1,G(x,y,1,R(-24,-12,48,12,'#9aa3ad',2)+Array.from({length:6},(_,i)=>R(-19+i*7,-8,4,4,'#3b3f46',1,N)).join('')));
const mic=(x,y)=>K(1,G(x,y,1,thin('M0 0v-120M-24 0l24 -14l24 14M0 -120l16 -18',INK,3)+R(10,-160,14,24,'#3b3f46',7)));
const paperRoll=(x,y)=>K(1,G(x,y,1,P('M-60 0l-40 0q-6 -6 0 -6h40Z','#fff')+R(-60,-24,120,24,'#fff',12)+E(60,-12,6,12,'#e8e2d6')+E(60,-12,2,4,'#a5683f',N)));
const apronF=(x,y,c='#9b7ad8')=>K(1,G(x,y,1,thin('M-14 -20q-10 -10 -24 -4M14 -20q10 -10 24 -4',c,2.4)+P('M-26 0q-6 -16 10 -20h32q16 4 10 20Z',c)+C(6,-8,4,lt(c,.3),N)));
const sculpt=(x,y)=>K(1,G(x,y,1,R(-22,-60,44,60,'#fff',2)+R(-26,-64,52,6,'#e8e2d6',2)+P('M-12 -64q-4 -20 8 -30q-10 -10 4 -18q14 8 4 18q12 10 8 30Z','#e8a85a')));
const pizzaS=(x,y,r=0)=>K(1,G(x,y,1,P('M-18 0l18 -34l18 34Z','#f2b33d')+thin('M-18 0q18 8 36 0','#d39a68',5)+C(-4,-10,4,'#e05a47',N)+C(6,-18,3,'#e05a47',N),r));
const bagD=(x,y)=>K(1,G(x,y,1,thin('M-14 -40q14 -16 28 0','#3b3f46',4)+P('M-34 0v-30q0 -10 10 -10h48q10 0 10 10v30Z','#3b3f46')+R(-6,-36,12,8,'#e8b93a',2)+R(-8,-26,16,14,'#fff',2,N)+thin('M0 -24v10M-5 -19h10','#e05a47',2.4)));
const apronS=(x,y)=>K(1,G(x,y,1,E(0,0,22,5,'#9aa3ad')+R(-3,-150,6,150,'#9aa3ad',2)+thin('M-20 -150h40',INK,3)+P('M-24 -150h48v90q-24 10 -48 0Z','#4fa3e0')+R(-18,-140,36,6,dk('#4fa3e0',.2),2,N)));
const callB=(x,y)=>K(1,G(x,y,1,thin('M0 0q-6 40 4 70','#9aa3ad',2)+R(-6,68,16,22,'#fff',4)+C(2,78,5,'#e05a47',N)));
const leashF=(x,y,c='#e05a47')=>K(1,G(x,y,1,thin('M-30 0q-4 -14 14 -14q22 0 18 10q-4 8 -18 6q-16 -2 -8 -10q8 -6 22 2q14 8 28 2',c,4)+R(36,-6,10,8,'#9aa3ad',2)));
const bike=(x,y,c='#e05a47')=>K(2,G(x,y,1,C(-44,-30,28,'none','style="fill:none;stroke:#3b3f46;stroke-width:5"')+C(44,-30,28,'none','style="fill:none;stroke:#3b3f46;stroke-width:5"')+thin('M-44 -30L0 -30L-12 -72L34 -72L0 -30M-12 -72L-44 -30M34 -72L44 -30',c,4.5)+thin('M-12 -72v-8M-24 -82h22M34 -72l-4 -14h14',INK,4)+C(0,-30,6,INK)));

/* ---------- Räume ---------- */
const D={};

const g=(x,y,str,r=0,sc=1)=>G(x,y,sc,str,r);
D.waschkeller=()=>[web(136,22),spider(1086,78,56),knob(150,330,'#9aa3ad'),knob(520,330,'#9aa3ad'),cloth(150,520,330,[['sock','#e05a47'],['shirt','#7cc3f0'],['towel','#f2d15c'],['pants','#4fa3e0'],['sock','#8cc96b'],['dress','#ff8fa3']]),towel(560,84,'#f2d15c',0),sockF(616,118,'#e05a47'),sockF(652,116,'#8cc96b'),hook(200,420,'bag','#ff8fa3'),hook(280,420,'towel','#7cc3f0'),hook(360,420,'apron','#8cc96b'),note(452,430,'#f7e08a',6),shelf(160,480,560),spray(186,560,'#4fa3e0'),bottle(222,560,'#e05a47'),box(272,560,'#f2b33d',46,34),jars(318,560,['#e05a47','#8cc96b','#4fa3e0']),fold(436,560,'#ff8fa3'),sock(520,604),swt(1104,446),thermo(1296,446),clock(1000,180,24,W,'#9aa3ad'),vent(1000,112),shelf(1100,1320,522),jamJ(1130,522,'#c0392b'),jamJ(1160,522,'#8e5bc4'),jamJ(1190,522,'#f2a65a'),jamJ(1220,522,'#e05a47'),plant(1272,522,'#fff',.28),plant(1140,232,'#e8743b',.3),cact(1200,232),radio(1304,232,'#e05a47'),tool(1112,642,'mop',-6),tool(1146,642,'broom',4),mhole(240,640)].join('');
D.werkstatt=()=>[web(136,22),spider(1104,82,44),wrench(180,352),screw(228,352,'#e05a47'),screw(258,352,'#4fa3e0'),pliers(296,348),hammer(356,356),saw(432,346),wrench(500,352),screw(544,352,'#f2d15c'),screw(574,352,'#8cc96b'),pliers(624,348),hook(180,482,'coil','#f2a65a'),hook(252,482,'apron','#8a5a3b'),hook(324,482,'jacket','#4fa3e0'),fuse(426,526),tool(506,642,'rake',-3),tool(546,642,'shovel',2),sock(640,604),sock(992,604),swt(992,524),clock(986,396,24,W,'#3b3f46'),jars(1218,330,['#9aa3ad','#e8b93a','#e05a47']),radio(1352,330,'#8cc96b'),crate(204,648,70,48,'#c99a6a','Spiele'),helmet(204,600,'#e05a47'),tool(1182,644,'broom',4),mhole(1184,640),bkS(1460,960,0)].join('');
D.flur=()=>[smoke(1000),frm(245,70,110,72,'house','#5e9a6a'),hook(392,388,'keys','#e05a47'),hook(426,388,'keys','#4fa3e0'),swt(366,452),cal(870,48),clock(870,186,26,W,'#a5683f'),kidpic(870,286,'fam',-4),hook(836,350,'scarf','#9b7ad8'),hook(906,350,'cap','#e05a47'),hook(744,196,'rucksack','#4fa3e0'),shelf(470,640,126),basket(512,126,60,'#d39a68'),box(590,126,'#9fd9d1',50,34),hook(1172,446,'leash','#e05a47'),sock(1200,604),sock(900,640-30),mat(250,690,170,'#a5683f')].join('');
D.wohnzimmer=()=>[smoke(700),frm(186,52,70,84,'photo','#e8b93a'),vase(266,207,'#fff','#ff6f91'),figur(306,207,'#c08a52'),fs(352,207,'#a5683f','#fde3ec'),logS(546,656,0),logS(556,640,6),swt(548,440),clock(842,150,22,W,'#3b3f46'),shelf(760,900,402),plant(788,402,'#e8743b',.28),bk(812,402,3,2,.7),cact(1180,438),cat(1290,438,'#f2a65a'),plant(1384,438,'#4fa3e0',.3),towel(1192,494,'#ff8fa3',0),sock(880,604),sock(1300,604)].join('');
D.kueche=()=>[smoke(860),note(250,186,'#f7e08a',-6),kidpic(420,170,'flower',3),rack(150,330,['#e05a47','#f2b33d','#5e9a6a','#9b7ad8','#4fa3e0','#e8743b']),thin('M600 272h120','#9aa3ad',4),ladle(622,272),spoonW(652,272),whisk(684,272),roll(470,300),herb(382,460,'#e8743b',0),cookie(820,460),fruit(860,460,'banana'),mug(902,460,'#ff8fa3'),sock(800,424),towel(166,530,'#e05a47',1),towel(900,530,'#4fa3e0',1),bunt(1110,1450,36,7),herb(1150,410,'#fff',1),herb(1340,410,'#4fa3e0',2),'',sock(1250,604),tool(1384,642,'mop',-4),tool(1430,642,'broom',4)].join('');
D.garten=()=>[grass(80,1580,660,960,60,11),bed(150,370,668,8,1),bed(760,840,668,3,2),bed(980,1110,668,4,3),bed(1420,1580,668,5,4),bush(1520,656,.8,'#5e9a6a','#ff6f91'),tool(720,642,'rake',6),tool(690,642,'shovel',-4),potF(470,642,'#e8743b','#ff6f91',.9),potF(650,642,'#e8743b','#f2d15c',.9),knob(140,330,'#9aa3ad'),R(366,330,8,312,'#9aa3ad',3),cloth(140,370,330,[['shirt','#4fa3e0'],['sock','#e05a47'],['towel','#f2d15c'],['dress','#ff8fa3'],['pants','#8cc96b']]),kite(1010,120,'#e05a47'),birdF(700,92),birdF(744,112,.8),birdF(1160,64),bfly(300,600,'#9b7ad8'),bfly(1050,610,'#f2a65a',15),bee(1500,612),bee(820,624),bird(1012,428,'#e05a47'),cat(1556,430,'#3b3f46'),mush(1330,664),mush(1360,670,'#a5683f',.8),hose(170,652)].join('');
D.kinderzimmer=()=>[smoke(1000),globe(300,300),piggy(352,300),trophy(398,300),stk2(150,330,420,410,6,['cloud','star','heart','butterfly','star','moon'],['#fff','#ff8fa3','#e05a47','#9b7ad8','#7cc3f0','#f2d15c'],4),abc(170,432,'NOAH'),kidpic(1420,380,'rainbow',5),kidpic(1000,470,'sun',-5),stk(1290,122,'moon'),stk(1452,200,'star','#ff8fa3',.8),photos(990,1460,92,['#7cc3f0','#f2d15c','#ff8fa3','#8cc96b','#9b7ad8'],10),sockF(682,520,'#f2d15c'),sockF(762,520,'#9b7ad8'),swt(1440,440)].join('');
D.bad=()=>[vent(1050,62),hook(170,252,'towel','#f2d15c'),hook(232,252,'towel','#8cc96b'),shell(402,272,'#f7c6a3'),shell(432,272,'#ff8fa3'),candle(720,272),plant(762,272,'#fff',.25),shelf(150,360,420),tbrush(190,420,'#7cc3f0'),soap(252,420,'#ff8fa3'),shamp(300,420,'#9b7ad8'),sponge(342,420),tpaper(560,520),sock(690,384),frm(1000,116,80,70,'fish','#4fa3e0'),stk(700,320,'fish','#f2a65a'),stk(760,362,'fish','#ff8fa3',.8),stk(716,410,'fish','#f2d15c',.7),bubble(980,560,10),bubble(1010,520,7),bubble(960,500,6)].join('');


D.schlafzimmer=()=>[smoke(1000),frm(214,468,70,90,'photo','#a5683f'),frm(330,478,90,70,'moon','#e8b93a'),gal(682,96,[[0,0,70,90,'flower','#f49ac1'],[0,110,90,66,'mtn','#a5683f'],[0,194,60,60,'heart','#e05a47']]),stk2(470,452,780,512,5,['heart','star','heart','star','moon'],['#ff8fa3','#f2d15c','#e05a47','#fff','#f2d15c'],6),hook(1196,330,'bag','#c46a9b'),hook(1246,330,'scarf','#7cc3f0'),hook(1292,330,'hat','#f2b33d'),hangPl(1170,60,'#e8743b'),dcatcher(1120,250),plant(238,418,'#e8743b',.28),candle(296,418),fs(346,418,'#a5683f','#bfe3f0'),cal(1400,292),swt(1440,446)].join('');
D.spielzimmer=()=>[smoke(1000),K(4,tafelSlot(132,172,376,236,'#3d7a8c',()=>`<text x="320" y="300" text-anchor="middle" font-family="Fredoka" font-size="64" fill="#fff" class="n">1+1=2</text>`+doodle(200,250,'sun')+doodle(430,280,'house')+doodle(470,360,'flower')+doodle(300,360,'smile'))),chalk(200,424),chalk(232,424,'#ff8fa3'),chalk(262,424,'#f7e08a'),sponge(330,426),abc(170,452,'ABCDEFGH'),kidpic(206,570,'cat',-4),kidpic(304,576,'car',3),kidpic(402,570,'rainbow',-3),kidpic(500,576,'flower',4),stk2(600,262,980,346,6,['star','heart','cloud','butterfly','flower','dino'],['#f2d15c','#ff8fa3','#fff','#9b7ad8','#ff6f91','#8cc96b'],8),shelf(600,960,400,'#f4f1ea'),figur(640,400,'#c08a52'),bunny(690,400),toy(742,400,'#e05a47'),duck(790,400),car(850,400,'#4fa3e0'),'',plant(1080,386,'#e8743b',.28),car(1150,386,'#f2d15c'),duck(1220,386),snowg(1300,386),cact(1400,386),mobile(1000,18,36),photos(1060,1430,430,['#f2d15c','#7cc3f0','#ff8fa3','#8cc96b','#9b7ad8'],14),sock(1010,600),growth(1470,640)].join('');
D.dachboden=()=>[spider(1240,160,40),web(1468,410,1,-1),gal(450,196,[[0,0,80,100,'photo','#a5683f'],[-40,120,60,70,'flower','#e8b93a'],[40,120,60,70,'dog','#8a5a3b']]),clock(1420,400,26,'#fff8ec','#a5683f'),frmR(1260,384,34,'photo','#e8b93a'),K(1,knob(950,420)),K(1,knob(950,500)),picSkip(),picSkip(),mhole(890,640)].join('');
D.terrasse=()=>[plane(380,150,.9),balloonA(1180,260,'#e05a47'),kite(820,170,'#9b7ad8'),birdF(560,110),birdF(600,130,.8),birdF(1030,90),chime(1100,44),antenna(620,262),bird(330,474,'#e05a47'),bird(1250,474,'#4fa3e0'),cat(1500,474,'#f2a65a'),herb(240,690,'#e8743b',0),herb(340,690,'#fff',2),herb(1260,690,'#e8743b',1),herb(1360,690,'#e8743b',2),potF(460,686,'#e8743b','#ff6f91'),potF(1430,688,'#4fa3e0','#f2d15c'),bfly(500,620,'#ff8fa3'),bfly(1340,610,'#f2a65a',-15),bee(1420,640),''].join('');
D.kinderzimmer=(()=>{const base=D.kinderzimmer;return()=>base()+[mobile(1150,18,40),dcatcher(1460,250),jars(440,300,['#e05a47','#f2d15c']),hangPl(1460,40,'#4fa3e0'),kidpic(1440,520,'cat',4),stk2(990,300,1040,420,3,['star','heart','moon'],['#f2d15c','#ff8fa3','#fff'],12)].join('')})();
D.bad=(()=>{const base=D.bad;return()=>base()+[duck(1300,192),duck(1340,192),shelf(1000,1100,560),shamp(1026,560,'#7cc3f0'),soap(1066,560,'#f2d15c'),towelR(240,520,'#ff8fa3',60),hook(380,240,'towel','#9b7ad8'),'',fishS(1480,410,'#f2a65a'),bubble(700,560,8),bubble(730,520,6)].join('')})();


D.waschkeller=(()=>{const b=D.waschkeller;return()=>b()+[towel(900,84,'#9fd9d1',0),sockF(950,118,'#f2d15c'),sockF(990,116,'#ff8fa3')].join('')})();
D.werkstatt=(()=>{const b=D.werkstatt;return()=>b()+[shelves(1060,560,224,1,0,'tools',7),plan(1250,96,100,70)].join('')})();
D.kinderzimmer=(()=>{const b=D.kinderzimmer;return()=>b()+[stk2(990,316,1460,420,8,['star','heart','cloud','moon','butterfly','flower','dino','star'],['#f2d15c','#ff8fa3','#fff','#f2d15c','#9b7ad8','#ff6f91','#8cc96b','#7cc3f0'],33),pinboard(640,426,180,58,5)].join('')})();
D.bad=(()=>{const b=D.bad;return()=>b()+[shelves(1250,470,200,2,72,'bath',41)].join('')})();
D.schlafzimmer=(()=>{const b=D.schlafzimmer;return()=>b()+[shelves(1170,446,120,2,70,'books',51),mobile(820,18,30)].join('')})();
D.spielzimmer=(()=>{const b=D.spielzimmer;return()=>b()+[stk2(1060,34,1430,80,6,['star','cloud','star','heart','moon','star'],['#f2d15c','#fff','#ff8fa3','#e05a47','#f2d15c','#7cc3f0'],62)].join('')})();
D.dachboden=(()=>{const b=D.dachboden;return()=>b()+[web(140,420,.8,1)].join('')})();
D.terrasse=(()=>{const b=D.terrasse;return()=>b()+[flag(300,300,'#e05a47'),dish(700,262),bird(980,362,'#9aa3ad'),bird(1030,362,'#9aa3ad'),bird(620,262,'#9aa3ad'),birdF(260,180),birdF(1440,170,.8),bfly(900,640,'#7cc3f0',10),bee(260,640)].join('')})();


D.lager=()=>[web(136,22),web(1468,22,1,-1),spider(1104,60,40),bulb(300,18,40),bulb(1300,18,40),...[180,300,420,700,820,940,1220,1340].flatMap((x,i)=>[155,355,555].map((y,j)=>(j==2&&x<400)?'':blab(x,y,i*3+j))),tag(240,190,'A1','#fff8ec'),tag(240,390,'A2','#fff8ec'),tag(440,590,'A3','#fff8ec'),tag(760,190,'B1','#fff8ec'),tag(760,390,'B2','#fff8ec'),tag(760,590,'B3','#fff8ec'),tag(1280,190,'C1','#fff8ec'),tag(1280,390,'C2','#fff8ec'),tag(1280,590,'C3','#fff8ec'),plaque(555,56,'Lager','#fff8ec',96),cal(555,112),note(528,236,'#f7e08a',-5),note(582,250,'#ff8fa3',6),clip(555,300),swt(540,452),sock(570,560),clock(1075,86,26,W,'#3b3f46'),fuse(1075,210),plaque(1075,280,'Ausgang','#8cc96b',104,'#fff'),ext(1112,560),box(1428,636,'#d39a68',44,34),box(1428,602,'#c99a6a',40,30),cat(820,90,'#3b3f46'),tape(440,90),tape(1230,90),crate(1060,650,84,50,'#4fa3e0','Tee'),bottles(1036,600,['#4fa3e0','#7cc3f0','#4fa3e0']),tool(1306,642,'broom',4),mhole(900,640)].join('');
D.obst=()=>[braid(160,104,200,0),braid(476,104,150,1),chalkB(330,140,190,128,'Heute frisch!',['Erdbeeren','Kirschen','Spargel']),braid(1110,104,210,0),hscale(1240,104,50),braid(1360,104,130,1)].join('');
D.markt=()=>[stk(1180,96,'star','#f2d15c'),stk(1240,104,'heart','#ff8fa3',.8),hangSign(1350,110,'Kasse','#f2d15c',90)].join('');
D.mode=()=>[fairy(140,550,36,20),frm(240,64,70,90,'flower','#f49ac1'),frm(340,74,70,70,'star','#e8b93a'),frm(440,64,70,90,'heart','#a5683f'),...[210,270,330,390,450,510].map((x,i)=>tag(x,348,['9€','12€','7€','15€','-30%','5€'][i],'#fff8ec')),shelf(600,720,260),shoe(632,260,'#e05a47'),shoe(690,260,'#4fa3e0'),shelf(600,720,370),shoe(632,370,'#f2b33d'),shoe(690,370,'#ff8fa3'),shelf(600,720,480),shoe(632,480,'#8cc96b'),shoe(690,480,'#9b7ad8'),shades(960,350),hook(900,540,'scarf','#ff8fa3'),hook(960,540,'scarf','#7cc3f0'),hook(1020,540,'scarf','#f2d15c'),necklace(1110,440,'#f2d15c'),necklace(1160,440,'#ff8fa3'),necklace(1210,440,'#7cc3f0'),poster2(1300,450,96,130,'#ff6f91','Neu!'),plant(190,440,'#fff',.26),fold(272,440,'#7cc3f0'),hatStand(362,440,'#f2b33d'),cact(450,440),box(530,440,'#f49ac1',50,30),ustand(1180,712)].join('');
D.umkleide=()=>[hangSign(350,96,'Besetzt','#ff8fa3',86),hangSign(850,96,'Frei','#8cc96b',64),hangSign(1335,96,'Besetzt','#ff8fa3',86),nums(240,110,'1'),nums(740,110,'2'),nums(1240,110,'3'),drape(456,92,'#f2d15c'),drape(1430,92,'#9b7ad8'),hook(165,300,'bag','#c46a9b'),hook(165,430,'hat','#f2b33d'),fold(610,572,'#7cc3f0'),bagF(690,572,'#ff8fa3'),hat(770,572,'#f2b33d'),shoebox(866,572,'#4fa3e0')].join('');


D.cafe=()=>[bunt(140,470,28,5),hangSign(300,96,'Offen','#8cc96b',70),stk(200,420,'heart','#ff8fa3',.8),stk(420,200,'star','#f2d15c',.8),frm(520,120,60,72,'cat','#a5683f'),frm(520,226,60,60,'sun','#e8b93a'),clock(520,350,24,W,'#a5683f'),fairy(500,1000,28,26),fairy(1120,1460,40,20),...[1180,1240,1300,1360,1420].map((x,i)=>cupH(x,178,CR[i])),teapot(1362,310,'#ff8fa3'),jar(1432,310,'#f2b33d',36),hook(540,470,'jacket','#4fa3e0'),hook(620,470,'bag','#ff8fa3'),hook(1100,470,'scarf','#f2d15c'),hook(1180,470,'umbrella','#9b7ad8'),cat(300,540,'#f2a65a'),ustand(180,712),magRack(1180,712)].join('');
D.theke=()=>[frm(420,350,64,76,'star','#e8b93a'),clock(560,400,26,W,'#a5683f'),hook(200,380,'apron','#ff8fa3'),cupS(1070,412),cupS(1130,412,'#ff8fa3'),napkins(570,542),cupcake(1066,542),jar(1446,542,'#f2d15c',40),straws(1180,542),...[[960,140],[1100,140],[1240,140],[1380,140],[960,270],[1160,270],[1360,270]].map(([x,y],i)=>tag(x,y,['1,80','0,90','2,20','1,50','0,60','3,00','1,20'][i],'#fff8ec'))].join('');
D.draussen=()=>[birdF(560,110),birdF(600,130,.8),birdF(1100,80),kite(700,150,'#9b7ad8'),...[[300,250,'#e8743b',20],[620,330,'#e05a47',-30],[900,180,'#f2b33d',45],[1180,300,'#e8743b',-10],[1420,220,'#e05a47',60],[460,380,'#f2b33d',-50]].map(([x,y,c,r])=>leaf(x,y,c,r)),cat(1500,432,'#3b3f46'),bird(800,434,'#e05a47'),bird(860,434,'#4fa3e0'),potF(1120,432,'#e8743b','#ff6f91',.8),poster2(860,470,84,110,'#7cc3f0','Fest!'),doodle(330,560,'sun'),doodle(960,560,'smile'),doodle(1420,560,'star'),doodle(1520,590,'flower'),plaque(1040,330,'Café','#fff8ec',70),aframe(300,712,'Café',['Kakao','Kuchen']),hop(1260,940),doodle(1000,800,'house'),doodle(1080,880,'cat')].join('');
D.backstube=()=>[clock(600,62,22,W,'#3b3f46'),pinboard(545,110,92,172,7),pretzel(300,18),plaque(850,30,'Backstube','#fff8ec',120),jar(170,140,'#fff',40),box(240,140,'#c9a97a',56,30),plates(400,140),jar(470,140,'#e8c36a',40),hook(600,330,'apron','#fff'),hook(660,330,'apron','#ff8fa3'),towel(600,470,'#e05a47'),towel(660,470,'#4fa3e0',0),shelf(660,1040,330),fillRow(672,330,360,'kitchen',122),shelf(700,1040,600),fillRow(712,600,320,'kitchen',121),thin('M1080 50h360','#9aa3ad',4),whisk(1110,50),ladle(1170,50),spoonW(1230,50),whisk(1290,50),ladle(1350,50),spoonW(1410,50),lbl(1115,160,'Zucker'),lbl(1215,160,'Salz'),lbl(1315,160,'Mehl'),lbl(1415,160,'Hefe'),tool(1446,642,'broom',4)].join('');
D.dachcafe=()=>[...[[180,62],[520,66],[860,56],[1180,48],[1460,44]].map(([x,y],i)=>hlan(x,y,30,['#ff8fa3','#f2d15c','#7cc3f0','#ff8fa3','#8cc96b'][i])),birdF(400,150),birdF(440,170,.8),birdF(1000,120),birdF(1500,140,.8),plane(760,130,.8),balloonA(1480,300,'#9b7ad8'),cloudS(240,180,.6),cloudS(1080,230,.5),antenna(640,282),dish(1000,322),flag(330,322,'#e05a47'),antenna(1460,342),bunt(300,1100,334,9),herb(560,482,'#e8743b',0),herb(610,482,'#4fa3e0',1),herb(660,482,'#fff',2),bird(940,484,'#9aa3ad'),bird(990,484,'#9aa3ad'),cat(1370,484,'#f2a65a'),lantern(1050,484),hlan(140,300,24,'#f2d15c'),hlan(460,300,24,'#7cc3f0'),hlan(940,300,24,'#ff8fa3'),hlan(1260,300,24,'#8cc96b'),bfly(400,460,'#ff8fa3'),bfly(1200,450,'#f2a65a',15),bee(500,470),bee(1240,480),bfly(800,420,'#9b7ad8',-10),iceCart(1290,712),plantStand(900,712),aframe(300,720,'Dachcafé',['Eis 1,50','Limo 2,00']),bunt(1100,1600,334,6),'',chime(470,300),hlan(340,64,30,'#7cc3f0'),hlan(700,62,30,'#f2d15c'),hlan(1320,46,30,'#ff8fa3')].join('');


D.empfang=()=>[pinboard(140,40,200,120,31),infoP(420,60,100,140,'Hände waschen','hand'),cal(900,190),sanit(915,470),cups(1050,430),infoP(1170,440,100,120,'Gesund essen','apple'),lollyJar(730,522),tissue(860,522),plant(1110,402,'#fff',.24),card(1180,402,'#ff8fa3'),card(1220,402,'#7cc3f0','star'),'',guide(900,1560,900,'#e05a47'),guide(900,1560,924,'#4fa3e0'),guide(900,1560,948,'#8cc96b')].join('');
D.wartezimmer=()=>[bunt(480,880,40,7),clock(1010,110,24,W,'#3b3f46'),kidpic(960,250,'sun',-4),kidpic(1070,270,'fam',5),fishS(1220,262,'#f2a65a'),fishS(1330,304,'#ff8fa3'),fishS(1250,336,'#f2d15c'),bubble(1300,236,6),bubble(1310,216,4),bubble(1206,230,5),weed(1180,372,70),weed(1370,372,56,'#4f8a5c'),stone(1280,372,'#b9b0a2',.6),stone(1320,374,'#d9b38c',.5),plaque(1275,148,'Nicht klopfen!','#fff8ec',130),bookF(560,502,'#4fa3e0',-6),bagF(840,502,'#ff8fa3'),'',blocks(1180,500),duck(1260,500),ballS(1320,488,12,'#4fa3e0'),car(1400,500,'#e05a47'),balloonS(1130,500,'#ff6f91',100),balloonS(1440,500,'#7cc3f0',120),magRack(420,712)].join('');
D.behandlung=()=>[hook(190,420,'jacket','#ffffff'),steth(290,440),shelf(150,350,590),gloves(186,590),band(240,590),pills(290,590,'#4fa3e0'),sanit(330,590),growth(410,620),plant(520,140,'#fff',.22),gloves(600,140),lollyJar(740,140),stk2(500,350,760,500,5,['star','heart','fish','star','dino'],['#f2d15c','#ff8fa3','#f2a65a','#7cc3f0','#8cc96b'],41),aid(838,250),clock(838,330,22,W,'#3b3f46'),swt(838,560),pills(1000,140,'#e05a47'),pills(1240,140,'#8cc96b')].join('');
D.roentgen=()=>[stk2(140,30,1100,96,9,['star','moon','star','star','star','moon','star','star','star'],['#f2d15c','#fff3b0','#fff3b0','#f2d15c','#fff','#f2d15c','#fff3b0','#f2d15c','#fff'],44),xray(830,110,0),xray(830,220,2),rad(830,380),swt(830,560),spot(300),spot(560),hook(420,520,'jacket','#9fd9d1'),hook(500,520,'jacket','#7cc3f0'),fold(1150,520,'#7cc3f0'),panel(1340,250),hazard(960,1340,668)].join('');
D.krankenzimmer=()=>[garland(160,34,'GUTE BESSERUNG',32),photos(390,600,150,['#7cc3f0','#f2d15c','#ff8fa3','#8cc96b'],12),kidpic(450,350,'sun',-4),kidpic(560,360,'house',4),card(760,382,'#ff8fa3'),card(800,382,'#7cc3f0','star'),'',plant(950,382,'#fff',.22),stk(700,150,'heart','#ff8fa3',.8),bird(900,300,'#e05a47'),kidpic(610,500,'rainbow',3),sanit(1050,450),swt(1050,530),sock(1050,600),crutch(150,704,-4),crutch(180,704,4),nstand(1000,712),cupS(984,632,'#7cc3f0'),pills(1018,632,'#e05a47')].join('');
D.heli=()=>[winDet(600,520,.95,61,[[100,330,300,420]]),birdF(500,90),birdF(540,110,.8),birdF(1000,60),birdF(1050,80,.7),birdF(1200,150),plane(700,60,.8),balloonA(1100,280,'#e05a47'),cloudS(1150,120,.5),cloudS(520,260,.4),antenna(660,302),dish(1060,342),flag(1270,432,'#e05a47'),tank(470,452),antenna(1440,362),bird(600,522,'#9aa3ad'),bird(640,522,'#9aa3ad'),bird(1260,522,'#e05a47'),wstation(200,700),crate(465,650,80,50,'#d39a68',''),hoseReel(900,700),exitHut(1390,700),...[0,45,90,135,180,225,270,315].map(a=>lightD(f1(800+440*Math.cos(a*Math.PI/180)),f1(826+136*Math.sin(a*Math.PI/180))))].join('');
D.dachcafe=(()=>{const b=D.dachcafe;return()=>winDet(580,480,.95,71,[[110,180,490,380],[910,180,1290,380],[0,390,240,700],[1390,390,1600,700],[700,460,880,700],[290,180,310,700],[1090,180,1110,700],[300,330,1600,385],[600,250,680,300],[960,300,1040,330],[1430,330,1480,370],[310,250,370,330]])+b()})();
D.terrasse=(()=>{const b=D.terrasse;return()=>winDet(560,470,.95,81,[[200,370,470,700],[1070,420,1230,700],[1390,420,1600,700],[280,220,370,310],[590,170,720,280],[780,130,870,330],[1140,150,1220,300],[950,330,1060,380],[600,240,640,270],[300,440,360,480]])+b()})();


D.mensa=()=>[bunt(140,490,26,5),kidpic(200,200,'sun',-4),kidpic(300,206,'house',3),kidpic(400,200,'flower',-2),infoP(1070,210,100,86,'Hände waschen','hand'),garland(190,332,'GUTEN APPETIT',36),thin('M790 300h330','#9aa3ad',3),...[820,870,920,970,1020,1070].map((x,i)=>cupH(x,300,CR[i])),note(1180,326,'#f7e08a',-5),note(1250,336,'#9fd9d1',4),clip(1350,300),doodle(920,110,'star'),doodle(940,210,'smile'),juice(270,516,'#f2a65a'),juice(296,516,'#e05a47'),juice(322,516,'#8cc96b'),juice(348,516,'#f2a65a'),shaker(640,516),shaker(660,516,'#3b3f46'),squeeze(760,516,'#e05a47'),squeeze(784,516,'#f2d15c'),napkins(880,516),cutlery(980,516),fruit(1090,516,'apple'),fruit(1120,516,'pear'),fruit(1150,516,'banana')].join('');
D.eingang=()=>[garland(170,60,'WILLKOMMEN',36),...[['Mia',240],['Tom',350],['Noah',460],['Ben',570],['Kim',680],['Lina',790],['Emil',900]].map(([t,x])=>lbl(x,300,t,44)),...[[240,'star','#f2d15c'],[350,'heart','#ff8fa3'],[460,'dino','#8cc96b'],[570,'butterfly','#9b7ad8'],[680,'flower','#ff6f91'],[790,'moon','#fff'],[900,'fish','#f2a65a']].map(([x,k,c])=>stk(x,530,k,c,.8)),ballS(240,200,12,'#f2a65a'),box(460,200,'#7cc3f0',50,30),plant(680,200,'#fff',.24),aid(1010,300),swt(1010,380),sanit(1010,470),medal(1230,130),frm(1300,30,90,70,'fam','#a5683f'),frm(1410,40,70,86,'photo','#e8b93a'),letter(1400,240,6),kidpic(1240,340,'sun',-3),ustand(1420,712)].join('');
D.klasse=()=>[cal(200,320),K(4,tafelSlot(280,120,820,280,'#2f5a48',()=>`<g font-family="Fredoka" font-size="56" fill="#f7f2e8" class="n"><text x="320" y="200">A B C   1 2 3</text><text x="320" y="290">3 + 4 = 7</text></g>`+doodle(950,180,'sun')+doodle(1030,300,'flower')+doodle(880,350,'smile')+TX(560,380,'Hausaufgabe: Seite 12',18,'#f4f1ea',500))),chalk(650,410,'#ff8fa3'),chalk(680,410,'#f7e08a'),chalk(710,410,'#7cc3f0'),note(1135,200,'#f7e08a',4),note(1135,300,'#9fd9d1',-4),herb(1220,402,'#e8743b',0),herb(1300,402,'#4fa3e0',1),terr(1380,402),kidpic(640,470,'cat',-4),kidpic(730,476,'house',3),kidpic(820,470,'rainbow',-2),kidpic(910,476,'fam',4),nums(620,560,'12345'),photos(1090,1300,450,['#f2d15c','#7cc3f0','#ff8fa3','#8cc96b'],10),wchart(1020,440),pencils(1060,540),abacus(1300,540)].join('');
D.kunst=()=>[pchain(140,940,36,22),mobile(420,18,30),mobile(1200,18,30),palette(830,140),splat(760,250,'#ff8fa3',.8),splat(940,250,'#8cc96b',.7),splat(220,250,'#9b7ad8',.6),kidpic(790,330,'rainbow',-3),tube(200,440,'#e05a47',-6),tube(300,440,'#4fa3e0',4),clay(400,440,'#ff8fa3'),clay(470,440,'#8cc96b'),tube(560,440,'#f2d15c',-3),clay(640,440,'#9b7ad8'),hprint(1150,250,'#e05a47',-10),hprint(1260,300,'#4fa3e0',8),hprint(1380,240,'#8cc96b',-4),hprint(1080,560,'#f2d15c',6),hprint(1220,580,'#ff8fa3',-8),hprint(1360,560,'#9b7ad8',10),dryRack(850,640)].join('');
D.musik=()=>[poster2(430,140,90,120,'#9b7ad8','Konzert'),mstand(400,712),'',stk2(140,560,500,630,5,['star','star','moon','star','star'],['#f2d15c','#fff3b0','#fff','#f2d15c','#fff3b0'],151),...[[240,64,'#f2d15c'],[380,54,'#ff8fa3'],[760,64,'#7cc3f0'],[1000,60,'#8cc96b'],[1180,84,'#f2d15c'],[1430,64,'#ff8fa3']].map(([x,y,c])=>notes(x,y,c)),vinyl(1000,200),vinyl(620,110,24,'#4fa3e0'),triangle(200,300),tamb(200,470),flute(430,470,-20),sheet(930,390,-4),sheet(690,400,4),cdRack(1220,640),uke(1310,640,'#e8b45a',-8),mstand(1000,712),spot(400),spot(1100),disco(760,18,50)].join('');
D.sternwarte=()=>[...[[60,250,.7],[340,130,.6],[560,180,.8],[820,250,.6],[1100,40,.7],[1240,300,.9],[1380,200,.6],[1520,330,.8],[40,420,.6],[1580,450,.7]].map(([x,y,s])=>twinkle(x,y,s,'#fff')),...[[120,60,1],[260,300,.8],[430,80,.6],[520,250,1],[700,60,.7],[760,200,.9],[900,320,.6],[980,190,1],[1060,300,.7],[1350,80,.8],[1420,300,1],[1500,200,.6],[1560,60,.9],[180,180,.7],[620,330,.6]].map(([x,y,s])=>twinkle(x,y,s)),constel(900,60,[[0,0],[40,10],[80,6],[110,30],[100,64],[140,74],[150,40]]),constel(120,380,[[0,0],[30,-30],[70,-24],[96,-56]]),shoot(1500,100),shoot(860,40),planetS(1460,420,16,'#9cc6ea'),planetS(980,400,10,'#ff8fa3','#f2d15c'),ufo(1300,330),sat(440,180),owl(420,402),vane(780,402),K(1,R(680,560,70,80,'#7c8fa6',4)+C(736,602,3,'#f2d15c',N)),lantern(714,550,'#f2d15c'),plaque(450,560,'Sternwarte','#fff8ec',110),fairy(320,880,622,10),K(1,thin('M1250 720l20 -80M1310 720l-20 -80','#a5683f',4))+starmap(1280,640,80,60)].join('');


D.tierladen=()=>[hangSign(1240,140,'Kleintiere','#fff8ec',130),...[[195,276,'1€'],[330,276,'2€'],[465,276,'2€'],[195,406,'5€'],[330,406,'5€'],[465,406,'4€'],[195,536,'3€'],[330,536,'3€'],[465,536,'1€']].map(([x,y,t])=>tag(x,y,t,'#f7e08a')),lbl(800,286,'Leinen',62),collar(670,312,'#9b7ad8'),collar(770,312,'#f2d15c'),collar(870,312,'#e05a47'),collar(962,312,'#4fa3e0'),adopt(616,468,'dog','#c08a52'),adopt(734,474,'cat','#9aa3ad'),pinboard(812,470,170,112,61),perch(1100,262),mirror(1210,262),seedD(1060,430),wbot(1420,272),hhouse(1292,430),hay(1418,430,40),bunny(1075,544),carrot(1100,546,-8),gpig(1410,544)].join('');
D.aquarien=()=>[fishGar(150,600,30),fishGar(1000,1450,30),pebbles(188,536,302,11),castle(380,310),shell(270,310,'#fff'),starF(500,312,'#f2a65a',12),bubs(528,290,6),snail(214,206),pebbles(626,976,302,12),chest(820,312),coral(946,312,'#ff6f91'),crab(720,312,'#e05a47'),bubs(642,292,5),pebbles(1064,1414,302,13),anchor(1160,312),coral(1250,312,'#f2d15c'),anem(1392,312,'#9b7ad8'),starF(1080,312,'#ff8fa3',-10),bubs(1406,290,5),hlamp(610,373),wdish(292,540),cave(650,545),lettuce(540,540),stone(360,544),stone(590,544,'#9aa3ad'),pebbles(806,1414,536,14),starF(832,544,'#f2a65a',8),diver(962,545),ship(1150,545),bubs(1190,470,4),anem(1322,545,'#ff8fa3'),shell(1372,544,'#fff'),shell(1402,545),lbl(361,338,'Goldfische',86),lbl(800,338,'Guppys',70),lbl(1238,338,'Neonfische',86),lbl(447,568,'Schildkröte',96),lbl(1110,568,'Tropenfische',104),thermo(580,190),noKnock(1020,220),netH(1036,712,-12)].join('');
D.tierpension=()=>[plaque(550,40,'Tierpension Pfötchen','#fff8ec',250),bunt(150,420,28,5),bunt(680,950,28,5),chalkB(260,100,200,150,'Heute',['8 Uhr Gassi','12 Uhr Futter','15 Uhr Spielen']),petPic(450,150,'dog','#c08a52'),petPic(540,170,'dog','#3b3f46'),petPic(630,150,'cat','#f2a65a','#e8b93a'),petPic(720,170,'dog','#f2d15c'),clock(860,150,28),medal(926,40,'#e8b93a'),pinboard(778,212,172,106,71),photos(400,700,262,['#f2d15c','#7cc3f0','#ff8fa3','#8cc96b','#9b7ad8'],14),hook(200,276,'towel','#7cc3f0'),hook(332,276,'leash','#9b7ad8'),hook(740,330,'leash','#e05a47'),paw(196,582,'#fff'),paw(466,582,'#fff'),paw(736,582,'#fff'),stk(636,560,'star','#f2d15c',.7),stk(906,560,'heart','#ff8fa3',.7),bird(550,368,'#f2d15c'),cushion(280,664,'#ff8fa3'),cushion(820,664,'#7cc3f0'),mat(280,690,130,'#c96a4a'),mat(550,690,130,'#4fa3e0'),mat(820,690,130,'#8cc96b'),valance(950,1330,52,'#ff8fa3'),suncatch(1050,74,50),bird(1230,286,'#4fa3e0'),birdF(1060,130),birdF(1095,112,.8),kidpic(1190,306,'cat',3),yarn(1190,430,'#e05a47'),dangle(1004,384,44,'#9aa3ad'),cushion(1432,170,'#9b7ad8'),dangle(1456,354,46,'#ff6f91'),plaque(1120,470,'Katzen-Ecke','#fff8ec',130)].join('');
D.hundewiese=()=>[winDet(560,470,.95,31,[[570,395,830,640],[100,420,260,640],[1370,420,1530,640]]),wtower(1100,300),antenna(640,260),dish(1420,320),potF(60,380,'#e8743b','#ff6f91',.8),chim(470,410),birdF(500,90),birdF(530,110,.8),birdF(562,84,.9),plane(1250,80,.7),balloonA(1460,230,'#9b7ad8'),cloudS(1120,50,.45),cloudS(430,40,.38),bunt(0,560,478,7),bunt(840,1360,478,7),plaque(1100,542,'Hundewiese','#fff8ec',150),pawTrail(290,598,540,598,6,'#f2d15c'),bird(352,470,'#e05a47'),bird(1252,470,'#4fa3e0'),cat(960,520,'#3b3f46'),tap(1290,588),vane(700,406),paw(614,530,'#fff'),bed(270,570,664,6,41),bed(830,1260,664,7,43),bagDisp(1340,700),grass(40,1560,690,860,14,47)].join('');
D.camper=()=>[solar(360,90,220),roofbox(820,90),antenna(1300,90),flag(990,90,'#e05a47'),birdF(600,40),birdF(630,56,.8),cloudS(1060,42,.45),plane(260,40,.55),mlight(100,420),mlight(1500,420),stkT(100,560,'Meer','#7cc3f0'),stkT(1500,250,'Berge','#8cc96b'),stkT(1500,600,'Sonne','#f2d15c'),fairy(150,1050,170,50),mapW(160,240,150,100),clock(420,250,26),photos(160,480,400,['#f2d15c','#7cc3f0','#ff8fa3','#8cc96b','#9b7ad8']),hook(190,494,'hat','#f2b33d'),hook(262,494,'scarf','#e05a47'),hook(456,494,'bag','#8cc96b'),suncatch(700,224,40),stk(890,250,'star','#f2d15c',.6),figur(640,428,'#c08a52'),shell(866,428,'#f7c6a3'),stk(1130,250,'star','#f2d15c',.7),stk(1400,206,'heart','#ff6f91',.7),stk(1170,206,'flower','#9b7ad8',.6),K(0,thin('M1078 298h150','#9aa3ad',3)),ladle(1100,298),spoonW(1150,298),whisk(1200,298),rack(1300,380,['#e05a47','#f2d15c','#8cc96b','#9b7ad8']),roll(1430,346),note(1250,320,'#f7e08a',4),towel(1120,462,'#e05a47'),teapot(1330,444,'#e05a47'),potC(1400,444,'#4fa3e0'),mug(1272,444,'#f2d15c'),soap(1094,444),stepsS(160,980,600,890,6)].join('');
D.zeltplatz=()=>[birdF(300,120),birdF(330,140,.8),birdF(362,114,.9),cloudS(500,80,.6),cloudS(1450,140,.5),balloonA(840,160,'#e05a47'),eagle(1000,200),twinkle(100,40,.6,'#fff'),twinkle(240,70,.5,'#fff'),twinkle(1560,40,.5,'#fff'),moonS(1500,64,20),hut(1300,342),cross(260,302),owl(212,520),bhouse(512,610),hammock(662,808,598,'#e05a47'),squirrel(370,648),cloth(70,200,590,[['towel','#ff8fa3'],['shirt','#4fa3e0']]),fairy(362,508,580,30),duckL(1350,604),duckL(1400,616,-1),lily(1520,600,1,'#ff8fa3'),lily(1566,618,.8),jumpF(1500,582,'#f2a65a'),reeds(1500,642),reeds(1586,642),rod(1420,622),lring(1430,668),bed(30,300,664,5,53),ffly(860,620),ffly(940,580),ffly(1050,640),ffly(760,560),ffly(1150,520),ffly(200,560),grass(20,1590,700,970,14,61)].join('');

D.empfang=(()=>{const b=D.empfang;return()=>b()+[frm(650,190,80,70,'house'),note(650,300,'#9fd9d1',3),thermo(176,330),cact(1400,400)].join('')})();
D.wartezimmer=(()=>{const b=D.wartezimmer;return()=>b()+[frmR(250,390,30,'sun'),note(1100,160,'#f7e08a',-4),stk2(880,320,1060,400,4,['star','heart','butterfly','flower'],['#f2d15c','#ff8fa3','#9b7ad8','#ff6f91'],83)].join('')})();
D.behandlung=(()=>{const b=D.behandlung;return()=>b()+[note(830,170,'#9fd9d1',4),ptowel(836,400),sanit(836,490),scaleC(680,712),balloonS(600,700,'#ff6f91',90)].join('')})();
D.roentgen=(()=>{const b=D.roentgen;return()=>b()+[twinkle(160,200,.5),twinkle(165,320,.5),twinkle(160,420,.5),twinkle(880,140,.5),twinkle(880,260,.5),twinkle(790,520,.5),plaque(830,446,'Bitte stillhalten!','#fff8ec',140)].join('')})();
D.krankenzimmer=(()=>{const b=D.krankenzimmer;return()=>b()+[bunt(620,1000,24,5),mobile(1050,18,46),frm(1050,140,60,60,'sun'),infoP(760,410,120,96,'Viel trinken','apple'),callB(846,520),fairy(1100,1420,46,40),stk2(640,110,980,360,5,['star','heart','butterfly','flower','moon'],['#f2d15c','#ff8fa3','#9b7ad8','#ff6f91','#fff'],91),kidpic(190,400,'sun',-3)].join('')})();
D.heli=(()=>{const b=D.heli;return()=>b()+[birdF(900,60),birdF(930,76,.8),birdF(1500,240,.7),birdF(1530,226,.6),cloudS(560,140,.4),bird(300,522,'#9aa3ad'),bird(1000,522,'#9aa3ad'),plaque(800,546,'Landeplatz','#fff8ec',120),hazard(1240,1440,720)].join('')})();
D.backstube=(()=>{const b=D.backstube;return()=>b()+[note(1410,420,'#f7e08a',4),note(1410,480,'#ff8fa3',-4)].join('')})();
D.dachcafe=(()=>{const b=D.dachcafe;return()=>b()+[hlan(180,296,30,'#f2d15c'),hlan(420,296,30,'#7cc3f0'),hlan(980,296,30,'#ff8fa3'),hlan(1220,296,30,'#8cc96b'),planter(400,640,690,4,81),bfly(720,600,'#f2d15c'),bee(1120,620)].join('')})();
D.cafe=(()=>{const b=D.cafe;return()=>b()+[frm(780,140,60,56,'sun'),hlan(1300,18,40,'#f2d15c')].join('')})();
D.theke=(()=>{const b=D.theke;return()=>b()+[note(300,400,'#f7e08a',3)].join('')})();
D.draussen=(()=>{const b=D.draussen;return()=>b()+[planter(1120,1380,664,4,99),bfly(1000,600,'#f2d15c')].join('')})();

D.markt=(()=>{const b=D.markt;return()=>b()+[].join('')})();
D.mode=(()=>{const b=D.mode;return()=>b()+[].join('')})();
D.umkleide=(()=>{const b=D.umkleide;return()=>b()+[fairy(140,600,24,40),fairy(1000,1460,24,40)].join('')})();
D.mensa=(()=>{const b=D.mensa;return()=>b()+[cupS(420,516),cupS(446,516,'#7cc3f0'),cupS(472,516,'#ff8fa3'),yog(520,516),yog(545,516,'#8cc96b'),milk(1200,516),milk(1225,516,'#ff8fa3'),chalk(980,258,'#ff8fa3')].join('')})();
D.kunst=(()=>{const b=D.kunst;return()=>b()+[stk2(1100,140,1440,400,4,['star','butterfly','flower','heart'],['#f2d15c','#9b7ad8','#ff6f91','#ff8fa3'],101),sculpt(1400,712)].join('')})();
D.musik=(()=>{const b=D.musik;return()=>b()+[fairy(140,1460,26,50),notes(300,200,'#8cc96b'),notes(900,150,'#ff8fa3'),notes(1450,130,'#7cc3f0'),vinyl(880,260,20,'#8cc96b')].join('')})();
D.sternwarte=(()=>{const b=D.sternwarte;return()=>b()+[...[[60,120,.5],[60,300,.6],[330,40,.5],[400,270,.5],[600,40,.6],[650,250,.5],[700,150,.5],[1180,380,.5],[860,140,.6],[1000,250,.5],[1080,170,.6],[1120,330,.5],[1300,210,.5],[1400,150,.6],[1540,260,.5],[1580,390,.5]].map(([x,y,s])=>twinkle(x,y,s)),shoot(400,60),sat(1200,40),planetS(80,500,12,'#8cc96b'),flag(560,368,'#e05a47')].join('')})();
D.tierpension=(()=>{const b=D.tierpension;return()=>b()+[stk2(960,560,1290,620,5,['heart','star','fish','flower','butterfly'],['#ff8fa3','#f2d15c','#7cc3f0','#ff6f91','#9b7ad8'],77),cloudS(1100,120,.35),flag(280,368,'#e05a47')].join('')})();
D.hundewiese=(()=>{const b=D.hundewiese;return()=>b()+[birdF(1000,60,.7),birdF(1030,74,.6),bed(110,250,602,3,49),bed(1380,1520,602,3,51),bfly(240,560,'#ff8fa3',-6)].join('')})();
/* ---------- Sternwarte: Kuppel mit Details ---------- */
D.sternwarte=(()=>{const b=D.sternwarte;
 const qb=(d,t)=>{const u=1-t,x0=600+d;return[(x0*(u*u+2*t*u)+600*t*t).toFixed(1),(640*u*u+360*(2*t*u+t*t)).toFixed(1)]};
 const seams=[-205,-115,115,205];
 const riv=(x,y,c='#c9cfd6',r=2.6)=>C(x,y,r,c,N);
 const port=(x,y,lit)=>K(1,C(x,y,23,'#c9cfd6')+C(x,y,15,lit?'#f2d15c':'#26306b')+(lit?C(x-4,y+3,6,'#e8b93a',N)+P(`M${x-9} ${y+15}q4 -14 13 -14q9 0 11 14Z`,'#8a6a4a',N):twinkle(x+3,y-2,.45))+CL(`M${x-9} ${y-6}q4 -6 10 -7`,'#fff',3)+Array.from({length:8},(_,k)=>riv(x+Math.cos(k*Math.PI/4)*19.5,y+Math.sin(k*Math.PI/4)*19.5,'#7f8894',1.8)).join(''));
 const tube='<g transform="rotate(-30 600 470)">'+R(560,380,240,60,'#3d5aa8',20)+R(560,388,232,10,'#5b7fd0',5,N)+R(688,377,16,66,'#26306b',4)+R(772,372,34,76,'#26306b',9)+E(806,410,6,25,'#9fe3f5')+R(616,360,64,16,'#c9cfd6',7)+R(630,374,6,8,'#9aa3ad',0)+R(664,374,6,8,'#9aa3ad',0)+C(640,410,5,'#f2d15c',N)+'</g>';
 const art=()=>'<clipPath id="domeClip"><path d="M300 640Q300 360 600 360Q900 360 900 640Z"/></clipPath><g clip-path="url(#domeClip)">'
  +P('M600 360Q900 360 900 640H760Q790 430 600 360Z','#7f8894','class="n" opacity=".35"')
  +CL('M352 600Q340 430 520 384','#fff',16).replace('/>',' opacity=".28" class="n"/>')
  +K(1,R(300,598,600,42,'#858e99',0))
  +K(4,seams.map(d=>CL(`M${600+d} 640Q${600+d} 360 600 360`,'#6b7480',3)).join(''))
  +K(2,CL('M306 528Q600 556 894 528','#6b7480',3)+CL('M330 452Q600 476 870 452','#6b7480',3))
  +K(1,seams.flatMap(d=>[.16,.36,.56].map(t=>{const [x,y]=qb(d,t);return riv(x,y)})).join(''))
  +K(1,Array.from({length:15},(_,k)=>riv(320+k*40,609)).join(''))
  +K(2,R(546,362,14,240,'#6b7480',0)+R(640,362,14,240,'#6b7480',0)+Array.from({length:6},(_,k)=>riv(553,384+k*38,'#c9cfd6',2.2)+riv(647,384+k*38,'#c9cfd6',2.2)).join(''))
  +'</g>'
  +R(560,360,80,280,'#2a3560',0,N)+K(4,[[576,506,.5],[620,532,.45],[588,578,.55],[616,612,.4]].map(([x,y,s])=>twinkle(x,y,s,'#fff')).join(''))+C(604,560,2,'#fff',N)+C(572,620,2,'#fff',N)
  +K(1,tube)
  +port(372,505,0)+port(828,505,1)
  +K(1,C(472,482,22,'#26306b')+C(472,482,9,'#f2a65a',N)+E(472,482,16,4,'none','style="fill:none;stroke:#f2d15c;stroke-width:3"')+C(460,468,2,'#fff',N)+C(486,494,2,'#fff',N)+C(484,466,1.6,'#fff',N))
  +K(1,G(1075,575,1,R(-25,-10,50,12,'#7f8894',3)+R(-7,-58,14,50,'#9aa3ad',3)+`<g transform="rotate(-28 0 -66)">${E(0,-66,48,18,'#e6eaef')+E(0,-62,37,11,'#c9cfd6',N)+thin('M0 -66V-100',INK,3)+C(0,-102,5,'#e05a47')}</g>`))
  +K(1,G(1205,584,1,R(-34,-46,68,46,'#5a6a9a',4)+R(-12,-30,24,30,'#2a3560',3)+P('M-40 -44l40 -24l40 24Z','#e05a47')+thin('M22 -58V-96M14 -88h16M16 -80h12',INK,2.4)+C(22,-98,3.5,'#f2d15c',N)));
 return()=>art()+b()})();
/* ---------- Mehr Hintergrund für Einzelräume ---------- */
const bxS=(x,y,k)=>K(1,G(x,y,1,[
 R(-11,-12,22,24,'#fff8ec',2)+thin('M-5 -7h10l-1.5 6q-3.5 3 -7 0ZM0 -1v6M-4 5h8','#e05a47',1.8),
 R(-12,-11,24,22,'#fff8ec',2)+thin('M-5 5v-11M-8 -2l3 -4l3 4M5 5v-11M2 -2l3 -4l3 4',INK,1.8),
 R(-22,-5,44,10,'#e8d5a3',2,'class="n" opacity=".9"')+thin('M-22 -5v10M22 -5v10','#c9b07a',1.4),
 P('M0 7l-8 -8a5 5 0 0 1 8 -6a5 5 0 0 1 8 6Z','#ff8fa3'),
 P(STAR(0,0,10),'#f2d15c'),
 R(-12,-11,24,22,'#fff8ec',2)+P('M-8 1a8 7 0 0 1 16 0Z','#4fa3e0')+thin('M0 1v6q0 2 2 2',INK,1.6),
 R(-14,-9,28,18,'#fff8ec',2)+TX(0,5,['12','7','30','5'][k%4],11)][k%7]));
D.lager=(()=>{const b=D.lager;const skip=new Set(['180,512','300,512','820,112','420,112','1220,112']);
 return()=>{const st=[];let k=0;[100,620,1140].forEach(x0=>[0,1,2].forEach(r=>[0,1,2].forEach(c=>{const x=x0+80+c*120,y=112+r*200;if(skip.has(x+','+y))return;st.push(bxS(x+((k*13)%17-8),y,k));k++})));return b()+st.join('')}})();
/* ---------- Mehr Wand-Deko (auto) ---------- */
D.kinderzimmer=(()=>{const b=D.kinderzimmer;return()=>b()+[kidpic(900,514,'rainbow',4),stk(440,546,'star','#f2d15c',.9),kidpic(1130,354,'cat',-3),stk(470,202,'moon','#f2d15c',.9),frmR(990,274,28,'sun'),kidpic(560,490,'house',3),stk(180,354,'cloud','#fff',.9),stk(1400,194,'heart','#ff6f91',.8),kidpic(390,482,'fam',2),stk(1350,362,'butterfly','#9b7ad8',.9),stk(200,90,'dino','#8cc96b',.9),kidpic(360,554,'car',-5),stk(180,530,'star','#ff8fa3',.7),frm(470,330,66,56,'dog','#e8743b'),note(980,130,'#f7e08a',-5),stk(330,346,'fish','#4fa3e0',.9),stk(1240,378,'star','#f2d15c',.9),frmR(990,194,26,'moon','#9b7ad8'),stk(470,466,'flower','#ff6f91',.9),paperPlane(260,378,-12),hprint(580,578,'#e05a47',-10),medal(1400,314),stk(1040,530,'butterfly','#f2a65a',.8),note(1060,362,'#ffd2a8',-6),stk(940,578,'star','#7cc3f0',.8),stk(330,226,'heart','#9b7ad8',.8),stkT(390,370,'Super!'),stk(500,570,'star','#f2d15c',.9),stk(1370,130,'moon','#f2d15c',.9)].join('')})();
D.spielzimmer=(()=>{const b=D.spielzimmer;return()=>b()+[kidpic(630,306,'rainbow',4),stk(1380,522,'star','#f2d15c',.9),kidpic(980,170,'cat',-3),stk(260,114,'moon','#f2d15c',.9),frmR(990,338,28,'sun'),kidpic(1130,538,'house',3),stk(810,330,'cloud','#fff',.9),stk(290,522,'heart','#ff6f91',.8),kidpic(720,290,'fam',2),stk(560,154,'butterfly','#9b7ad8',.9),frm(980,226,80,56,'rainbow','#f4f1ea'),stk(840,90,'dino','#8cc96b',.9),kidpic(1260,554,'car',-5),stk(1010,522,'star','#ff8fa3',.7),note(560,386,'#f7e08a',-5),stk(490,522,'fish','#4fa3e0',.9),kidpic(1350,578,'flower',-2),stk(900,314,'star','#f2d15c',.9),frmR(570,226,26,'moon','#9b7ad8'),stk(350,122,'flower','#ff6f91',.9),paperPlane(180,122,-12),medal(550,322),stk(1060,578,'butterfly','#f2a65a',.8),note(300,122,'#ffd2a8',-6),stk(910,90,'star','#7cc3f0',.8),stk(160,522,'heart','#9b7ad8',.8),stk(1040,482,'star','#f2d15c',.9),stk(1200,570,'moon','#f2d15c',.9)].join('')})();
D.flur=(()=>{const b=D.flur;return()=>b()+[frm(1390,322,90,62,'mtn','#4fa3e0'),frm(380,90,56,72,'flower','#e8b93a'),frmR(760,338,28,'sun'),frm(1160,338,64,52,'fam','#c08a52'),frm(1370,226,80,60,'boat','#3d7a8c'),frm(1170,250,52,64,'photo','#9b7ad8'),frmR(950,114,26,'flower','#ff8fa3'),frm(400,186,70,58,'house','#8cc96b'),note(180,178,'#f7e08a',-5),frmR(1130,114,28,'cat','#c08a52'),frm(790,98,52,52,'star','#26306b'),note(280,186,'#ffd2a8',-6)].join('')})();
D.wohnzimmer=(()=>{const b=D.wohnzimmer;return()=>b()+[frm(700,362,64,52,'fam','#c08a52'),frmR(610,386,26,'flower','#ff8fa3'),note(1430,378,'#f7e08a',-5),frmR(420,114,24,'star','#26306b'),note(900,146,'#ffd2a8',-6)].join('')})();
D.schlafzimmer=(()=>{const b=D.schlafzimmer;return()=>b()+[frm(1360,386,90,62,'mtn','#4fa3e0'),frm(1400,146,56,72,'flower','#e8b93a'),frmR(1070,114,26,'flower','#ff8fa3'),note(430,482,'#f7e08a',-5),photos(820-80,820+80,466,['#f2d15c','#7cc3f0','#ff8fa3','#8cc96b'],14),frm(1260,114,50,50,'heart','#4fa3e0'),frmR(1330,170,24,'star','#26306b'),note(620,530,'#ffd2a8',-6),frmR(1230,576,24,'heart','#e05a47'),note(770,336,'#f7e08a',-5),frmR(880,576,24,'star','#26306b')].join('')})();
D.dachboden=(()=>{const b=D.dachboden;return()=>b()+[frm(1050,194,90,62,'mtn','#4fa3e0'),frm(640,338,56,72,'flower','#e8b93a'),frmR(1340,410,28,'sun'),frm(500,98,64,52,'fam','#c08a52'),frm(1050,354,80,60,'boat','#3d7a8c'),frm(930,90,52,64,'photo','#9b7ad8'),frm(1170,330,60,74,'tree','#a5683f'),frmR(650,114,26,'flower','#ff8fa3'),frm(1330,274,70,58,'house','#8cc96b'),frm(630,218,54,54,'heart','#ff8fa3'),frm(1030,82,60,80,'abst','#3b3f46'),note(210,450,'#f7e08a',-5),frmR(920,362,28,'cat','#c08a52'),frm(1170,186,52,52,'star','#26306b'),note(460,498,'#ffd2a8',-6),frmR(890,568,24,'heart','#e05a47'),note(610,528,'#f7e08a',-5)].join('')})();
D.kueche=(()=>{const b=D.kueche;return()=>b()+[pan(1050,138),towel(1290,514,'#4fa3e0'),board(180,178),cupH(220,562,'#ff8fa3'),plates(940,106),herb(1220,554),spice(1030,106,'#e05a47'),note(1340,570,'#f7e08a',-5),spice(1340,538,'#e05a47')].join('')})();
D.backstube=(()=>{const b=D.backstube;return()=>b()+[cupH(710,226,'#ff8fa3'),plates(610,570),herb(1040,274),spice(880,258,'#e05a47'),note(1300,106,'#f7e08a',-5),herb(840,266),note(770,242,'#9fe6c0',4),note(920,242,'#ffd2a8',-6),spice(660,578,'#e05a47'),note(1100,104,'#f7e08a',-5),cupH(610,416,'#ff8fa3')].join('')})();
D.theke=(()=>{const b=D.theke;return()=>b()+[frm(1000,314,56,72,'flower','#e8b93a'),frmR(1420,338,26,'flower','#ff8fa3'),frm(1140,306,70,58,'house','#8cc96b'),note(350,450,'#f7e08a',-5),towel(490,378,'#4fa3e0'),note(770,178,'#9fe6c0',4),note(1280,186,'#ffd2a8',-6),stk(160,498,'heart','#9b7ad8',.8),note(1030,176,'#f7e08a',-5),cupH(660,304,'#ff8fa3'),herb(1430,200),spice(660,104,'#e05a47')].join('')})();
D.cafe=(()=>{const b=D.cafe;return()=>b()+[frm(210,370,56,72,'flower','#e8b93a'),frmR(680,170,26,'flower','#ff8fa3'),note(1000,362,'#f7e08a',-5),frm(900,146,54,54,'heart','#ff8fa3'),towel(170,122,'#4fa3e0'),note(1030,266,'#9fe6c0',4),frmR(600,170,26,'tree','#8cc96b'),note(170,482,'#ffd2a8',-6),stk(1170,242,'heart','#9b7ad8',.8),note(800,96,'#f7e08a',-5)].join('')})();
D.mensa=(()=>{const b=D.mensa;return()=>b()+[towel(1430,314,'#4fa3e0'),cupH(200,266,'#ff8fa3'),herb(1120,362),spice(780,370,'#e05a47'),spice(160,506,'#e05a47')].join('')})();
D.bad=(()=>{const b=D.bad;return()=>b()+[frm(790,130,80,60,'boat','#3d7a8c'),stk(210,170,'fish','#4fa3e0',.9),frmR(1110,122,26,'moon','#9b7ad8'),frm(900,98,76,56,'fish','#4fa3e0'),stk(460,90,'star','#f2d15c',.9),towel(690,114,'#4fa3e0'),stk(1010,226,'butterfly','#9b7ad8',.9),stk(430,218,'fish','#4fa3e0',.9),note(320,234,'#bfe3f0',6),stk(1140,226,'star','#7cc3f0',.8),stk(910,234,'butterfly','#f2a65a',.8),frmR(1080,226,24,'star','#26306b'),stk(680,242,'heart','#9b7ad8',.8),note(830,234,'#ffd2a8',-6),stk(990,82,'fish','#4fa3e0',.9),stk(750,90,'flower','#ff6f91',.9)].join('')})();
D.obst=(()=>{const b=D.obst;return()=>b()+[sign(680,378,'Angebot','#f2d15c',96),frm(1320,274,56,72,'flower','#e8b93a'),note(260,322,'#f7e08a',-5),sign(460,362,'Frisch!','#8cc96b',86),frm(1000,282,52,64,'photo','#9b7ad8'),frmR(840,306,24,'heart','#e05a47'),frm(1170,290,54,54,'heart','#ff8fa3'),note(1420,234,'#9fe6c0',4),frm(580,282,70,58,'house','#8cc96b'),frmR(360,322,28,'sun'),note(1160,234,'#ffc2d1',-2),frmR(920,322,26,'tree','#8cc96b'),note(760,298,'#ffd2a8',-6),stk(180,338,'star','#7cc3f0',.8),frm(1250,298,50,50,'heart','#4fa3e0'),stkT(1400,298,'Toll!','#8cc96b')].join('')})();
D.markt=(()=>{const b=D.markt;return()=>b()+[note(1430,130,'#f7e08a',-5),note(1270,226,'#ffd2a8',-6),stk(430,90,'star','#7cc3f0',.8),stkT(270,98,'Toll!','#8cc96b'),frmR(1400,212,22,'heart','#e05a47')].join('')})();
D.lager=(()=>{const b=D.lager;return()=>b()+[thermo(420,442),note(1340,450,'#f7e08a',-5),padl(170,242),vent(1220,242),note(190,450,'#9fe6c0',4),note(430,234,'#ffd2a8',-6),note(1430,240,'#f7e08a',-5),note(1190,440,'#ffd2a8',-6),note(300,256,'#9fe6c0',4),padl(300,440),thermo(1330,248)].join('')})();
D.mode=(()=>{const b=D.mode;return()=>b()+[frmR(680,186,24,'heart','#e05a47'),stk(1420,210,'heart','#ff6f91',.8),note(1070,506,'#ffc2d1',-2),stk(170,122,'star','#ff8fa3',.7),stk(620,578,'butterfly','#9b7ad8',.9),poster2(1170,498,90,64,'#ff8fa3','Neu!'),frmR(910,274,24,'star','#26306b'),stk(1140,90,'flower','#ff6f91',.9),note(560,370,'#ffd2a8',-6),stk(510,106,'star','#7cc3f0',.8),note(880,496,'#f7e08a',-5)].join('')})();
D.umkleide=(()=>{const b=D.umkleide;return()=>b()+[stk(1100,570,'heart','#ff6f91',.8),note(1040,586,'#ffc2d1',-2),stk(530,330,'star','#ff8fa3',.7),stk(1160,562,'butterfly','#9b7ad8',.9),stk(1140,90,'star','#7cc3f0',.8)].join('')})();
D.empfang=(()=>{const b=D.empfang;return()=>b()+[frm(730,354,54,54,'heart','#ff8fa3'),card(230,410,'#ff8fa3','heart'),note(520,202,'#f7e08a',-5),note(940,322,'#9fe6c0',4),stk(250,194,'star','#f2d15c',.9),stk(720,194,'star','#7cc3f0',.8),note(360,394,'#ffd2a8',-6),stk(850,394,'butterfly','#f2a65a',.8),frm(320,178,50,50,'heart','#4fa3e0'),stk(1050,186,'heart','#9b7ad8',.8)].join('')})();
D.wartezimmer=(()=>{const b=D.wartezimmer;return()=>b()+[eyechart(930,106),frm(1390,106,54,54,'heart','#ff8fa3'),card(330,402,'#ff8fa3','heart'),kidpic(960,330,'sun',-4),note(520,122,'#f7e08a',-5),frmR(1160,114,28,'sun'),note(720,154,'#9fe6c0',4),stk(180,394,'star','#f2d15c',.9),stk(190,90,'star','#7cc3f0',.8),frmR(1040,194,26,'tree','#8cc96b'),note(1090,330,'#ffd2a8',-6),stk(620,282,'butterfly','#f2a65a',.8),stk(810,282,'heart','#9b7ad8',.8)].join('')})();
D.behandlung=(()=>{const b=D.behandlung;return()=>b()+[eyechart(390,106),frm(1300,194,54,54,'heart','#ff8fa3'),card(740,578,'#ff8fa3','heart'),xray(930,202),kidpic(390,274,'sun',-4),note(220,522,'#f7e08a',-5),frmR(1220,210,28,'sun'),kidpic(510,570,'house',3),note(340,426,'#9fe6c0',4),kidpic(840,106,'fam',2),stk(1070,218,'star','#f2d15c',.9),stk(190,90,'star','#7cc3f0',.8),frmR(1140,202,26,'tree','#8cc96b'),note(1370,250,'#ffd2a8',-6),stk(1120,90,'butterfly','#f2a65a',.8),frm(1000,178,50,50,'heart','#4fa3e0'),stk(690,106,'heart','#9b7ad8',.8)].join('')})();
D.roentgen=(()=>{const b=D.roentgen;return()=>b()+[eyechart(950,242),frm(1360,354,54,54,'heart','#ff8fa3'),card(570,578,'#ff8fa3','heart'),xray(1230,202),kidpic(940,538,'sun',-4),frm(1070,194,56,72,'flower','#e8b93a'),note(760,538,'#f7e08a',-5),frmR(980,410,28,'sun'),kidpic(1320,458,'house',3),note(1400,202,'#9fe6c0',4),kidpic(1060,314,'fam',2),stk(1080,482,'star','#f2d15c',.9),poster2(670,538,96,64,'#8cc96b','Gesund!'),stk(360,538,'star','#7cc3f0',.8),note(900,194,'#ffd2a8',-6),stk(1220,474,'butterfly','#f2a65a',.8),frm(910,362,50,50,'heart','#4fa3e0'),stk(1010,82,'heart','#9b7ad8',.8)].join('')})();
D.krankenzimmer=(()=>{const b=D.krankenzimmer;return()=>b()+[frm(370,346,54,54,'heart','#ff8fa3'),card(990,506,'#ff8fa3','heart'),xray(570,226),kidpic(700,570,'sun',-4),frm(440,226,56,72,'flower','#e8b93a'),note(1370,450,'#f7e08a',-5),kidpic(880,514,'house',3),note(170,122,'#9fe6c0',4),kidpic(970,554,'fam',2),stk(200,554,'star','#f2d15c',.9),stk(350,114,'star','#7cc3f0',.8),frmR(260,114,26,'tree','#8cc96b'),note(540,122,'#ffd2a8',-6),stk(1050,370,'butterfly','#f2a65a',.8),stk(160,346,'heart','#9b7ad8',.8)].join('')})();
D.eingang=(()=>{const b=D.eingang;return()=>b()+[kidpic(1010,218,'rainbow',4),kidpic(310,154,'house',3),kidpic(1300,154,'cat',-3),note(1220,586,'#f7e08a',-5),stk(520,154,'star','#f2d15c',.9),note(170,154,'#9fe6c0',4),stk(1020,578,'moon','#f2d15c',.9),paperPlane(1410,162,-12),stk(410,130,'flower','#ff6f91',.9),stk(1370,578,'butterfly','#f2a65a',.8),note(240,130,'#ffd2a8',-6),paperPlane(1110,586,10),stk(1000,330,'star','#7cc3f0',.8)].join('')})();
D.klasse=(()=>{const b=D.klasse;return()=>b()+[kidpic(190,146,'rainbow',4),kidpic(190,498,'house',3),nums(850,530,'123'),note(550,482,'#f7e08a',-5),stk(350,482,'star','#f2d15c',.9),note(450,482,'#9fe6c0',4),stk(270,490,'moon','#f2d15c',.9),paperPlane(560,546,-12),stk(500,482,'flower','#ff6f91',.9),stk(400,482,'butterfly','#f2a65a',.8),stk(690,530,'star','#7cc3f0',.8),stk(790,528,'star','#f2d15c',.9),stk(1220,104,'heart','#ff6f91',.8)].join('')})();
D.kunst=(()=>{const b=D.kunst;return()=>b()+[palette(420,194),kidpic(1020,266,'rainbow',4),splat(720,170,'#f2d15c'),hprint(230,122,'#e05a47',-10),kidpic(580,234,'cat',-3),poster2(850,202,90,64,'#e05a47','Kunst!'),splat(780,466,'#ff6f91',.8),kidpic(300,226,'house',3),hprint(520,130,'#4fa3e0',8),kidpic(670,242,'flower',-2),frm(320,98,60,80,'abst','#3b3f46'),stk(1420,90,'star','#f2d15c',.9),stk(960,538,'flower','#ff6f91',.9),note(920,138,'#f7e08a',-5),stk(1110,90,'butterfly','#f2a65a',.8),paperPlane(490,266,-12),stk(160,258,'heart','#ff6f91',.8),note(940,290,'#ffd2a8',-6),stk(1290,88,'star','#f2d15c',.9),stk(730,584,'heart','#ff6f91',.8)].join('')})();
D.musik=(()=>{const b=D.musik;return()=>b()+[frm(530,234,60,60,'note','#9b7ad8'),notes(1300,466,'#9b7ad8'),notes(210,578,'#4fa3e0'),frmR(1070,138,28,'sun'),frm(290,90,60,60,'note','#9b7ad8'),notes(960,506,'#9b7ad8'),kidpic(820,170,'rainbow',4),note(610,538,'#f7e08a',-5),frm(950,282,52,52,'star','#26306b'),notes(1400,106,'#4fa3e0'),stk(400,506,'star','#f2d15c',.9),frm(1040,250,60,80,'abst','#3b3f46'),poster2(1110,538,90,64,'#9b7ad8','Musik!'),vinyl(350,306,22,'#4fa3e0'),vinyl(210,258,20,'#f2d15c'),sheet(490,522,-5),stk(760,434,'star','#7cc3f0',.8),note(1210,242,'#ffd2a8',-6),frmR(690,146,24,'star','#26306b'),stkT(1200,434,'Super!'),vinyl(560,162,22,'#4fa3e0'),stk(210,408,'star','#f2d15c',.9),stk(1240,96,'heart','#ff6f91',.8),note(460,400,'#f7e08a',-5),stk(1320,232,'flower','#ff6f91',.9),stk(320,592,'star','#7cc3f0',.8),note(970,128,'#ffd2a8',-6),stk(190,104,'butterfly','#f2a65a',.8),stk(870,400,'heart','#9b7ad8',.8),note(350,200,'#9fe6c0',4),stk(810,264,'moon','#f2d15c',.9)].join('')})();
D.werkstatt=(()=>{const b=D.werkstatt;return()=>b()+[hammer(690,482),saw(280,170),wrench(1430,122),ext(870,170),thermo(1150,394),note(540,258,'#f7e08a',-5),padl(310,586),vent(1350,394),hammer(740,338),wrench(410,258),note(970,474,'#9fe6c0',4),frm(280,266,70,58,'house','#8cc96b'),fuse(610,506),frm(800,106,64,54,'house','#e05a47'),note(1250,258,'#ffd2a8',-6),frm(1360,122,80,56,'mtn','#a5683f'),hammer(1430,258),wrench(750,426),note(900,288,'#f7e08a',-5),note(660,184,'#ffd2a8',-6),note(1050,400,'#9fe6c0',4),padl(1120,264),thermo(1250,392)].join('')})();
D.waschkeller=(()=>{const b=D.waschkeller;return()=>b()+[hammer(1390,410),saw(800,202),wrench(520,506),ext(300,170),thermo(1110,298),sign(720,290,'Ordnung!','#fff8ec',96),note(820,506,'#f7e08a',-5),padl(510,162),frm(410,106,90,62,'mtn','#4fa3e0'),vent(1220,434),hammer(670,450),wrench(1400,514),note(940,170,'#9fe6c0',4),frm(190,114,70,58,'house','#8cc96b'),fuse(580,506),note(1380,290,'#ffd2a8',-6),hammer(720,122),wrench(1100,346),note(530,288,'#f7e08a',-5),note(1060,200,'#ffd2a8',-6)].join('')})();
D.tierladen=(()=>{const b=D.tierladen;return()=>b()+[stk(910,274,'fish','#4fa3e0',.9),note(580,402,'#f7e08a',-5),stk(760,418,'butterfly','#9b7ad8',.9),stk(1390,210,'heart','#ff6f91',.8),stk(680,266,'flower','#ff6f91',.9),note(960,394,'#ffd2a8',-6),stk(480,578,'butterfly','#f2a65a',.8),stk(220,570,'fish','#4fa3e0',.9),paw(580,272,'#a5683f',-12),paw(860,408,'#c08a52',10),stk(1140,216,'fish','#4fa3e0',.9),stk(370,432,'heart','#ff6f91',.8)].join('')})();
D.aquarien=(()=>{const b=D.aquarien;return()=>b()+[stk(760,490,'fish','#4fa3e0',.9),stk(1020,162,'heart','#ff6f91',.8),hook(580,258,'leash','#9b7ad8'),stk(760,386,'fish','#4fa3e0',.9)].join('')})();
D.tierpension=(()=>{const b=D.tierpension;return()=>b()+[frm(1030,210,66,56,'dog','#e8743b'),frm(410,362,70,56,'cat','#a5683f'),frm(670,338,76,56,'fish','#4fa3e0'),frmR(930,378,28,'cat','#c08a52'),stk(1430,450,'fish','#4fa3e0',.9),note(1360,122,'#f7e08a',-5),stk(790,146,'butterfly','#9b7ad8',.9),stk(510,106,'heart','#ff6f91',.8),frmR(1190,130,24,'heart','#e05a47'),hook(250,274,'leash','#9b7ad8'),stk(1110,426,'flower','#ff6f91',.9),note(620,218,'#ffd2a8',-6),stk(390,234,'butterfly','#f2a65a',.8),stk(1260,330,'fish','#4fa3e0',.9),frmR(1260,130,24,'star','#26306b'),paw(920,160,'#a5683f',-12),paw(1430,592,'#c08a52',10),stk(1270,480,'fish','#4fa3e0',.9),stk(160,416,'heart','#ff6f91',.8),note(740,256,'#f7e08a',-5),stk(1000,480,'butterfly','#f2a65a',.8)].join('')})();
D.terrasse=(()=>{const b=D.terrasse;return()=>b()+[birdF(1230,282,.9)+birdF(1230+34,282-12,.7)+birdF(1230+60,282+8,.6),cloudS(450,330,.45),birdF(850,218,.8)+birdF(850+30,218+16,.6),balloonA(130,218,'#f2d15c'),birdF(640,138),cloudS(1070,178,.35),plane(1470,266,.6),birdF(310,186,.8)+birdF(310+30,186+16,.6),cloudS(510,218,.55),birdF(1210,82),balloonA(970,250,'#8cc96b'),birdF(200,266,.9)+birdF(200+34,266-12,.7)+birdF(200+60,266+8,.6),cloudS(1380,282,.35),birdF(740,218),cloudS(720,146,.45),birdF(890,314,.8)+birdF(890+30,314+16,.6)].join('')})();
D.dachcafe=(()=>{const b=D.dachcafe;return()=>b()+[birdF(390,82),birdF(610,82),birdF(220,82)].join('')})();
D.heli=(()=>{const b=D.heli;return()=>b()+[birdF(830,274,.9)+birdF(830+34,274-12,.7)+birdF(830+60,274+8,.6),cloudS(270,306,.45),birdF(1290,298,.8)+birdF(1290+30,298+16,.6),balloonA(130,186,'#f2d15c'),birdF(570,82),cloudS(1050,138,.35),kite(440,178,'#4fa3e0'),plane(740,106,.6),birdF(1260,82,.8)+birdF(1260+30,82+16,.6),cloudS(130,306,.55),birdF(410,418),balloonA(1200,266,'#8cc96b'),kite(960,154,'#ff8fa3'),birdF(230,178,.9)+birdF(230+34,178-12,.7)+birdF(230+60,178+8,.6),cloudS(730,274,.35),birdF(1460,234),cloudS(660,170,.45),birdF(1190,386,.8)+birdF(1190+30,386+16,.6)].join('')})();
D.hundewiese=(()=>{const b=D.hundewiese;return()=>b()+[birdF(1130,210,.9)+birdF(1130+34,210-12,.7)+birdF(1130+60,210+8,.6),cloudS(140,266,.45),birdF(680,122,.8)+birdF(680+30,122+16,.6),balloonA(420,242,'#f2d15c'),birdF(1470,90),cloudS(900,322,.35),kite(1330,138,'#4fa3e0'),plane(920,106,.6),birdF(1260,354,.8)+birdF(1260+30,354+16,.6),cloudS(830,210,.55),birdF(520,386),balloonA(550,218,'#8cc96b'),kite(1250,154,'#ff8fa3'),birdF(1460,290,.9)+birdF(1460+34,290-12,.7)+birdF(1460+60,290+8,.6),cloudS(1020,250,.35),birdF(140,82),cloudS(270,266,.45),birdF(1080,82,.8)+birdF(1080+30,82+16,.6)].join('')})();
D.garten=(()=>{const b=D.garten;return()=>b()+[birdF(430,250,.9)+birdF(430+34,250-12,.7)+birdF(430+60,250+8,.6),cloudS(1130,210,.45),birdF(1460,354,.8)+birdF(1460+30,354+16,.6),balloonA(800,306,'#f2d15c'),birdF(170,90),cloudS(240,306,.35),kite(640,122,'#4fa3e0'),plane(1290,250,.6),birdF(980,330,.8)+birdF(980+30,330+16,.6),cloudS(910,146,.55),birdF(1260,82),balloonA(260,202,'#8cc96b'),kite(550,130,'#ff8fa3'),birdF(1470,218,.9)+birdF(1470+34,218-12,.7)+birdF(1470+60,218+8,.6),cloudS(1120,362,.35),birdF(760,82),cloudS(350,290,.45),birdF(640,306,.8)+birdF(640+30,306+16,.6)].join('')})();
D.draussen=(()=>{const b=D.draussen;return()=>b()+[].join('')})();
D.zeltplatz=(()=>{const b=D.zeltplatz;return()=>b()+[birdF(410,266,.9)+birdF(410+34,266-12,.7)+birdF(410+60,266+8,.6),cloudS(1170,122,.45),birdF(1470,410,.8)+birdF(1470+30,410+16,.6),balloonA(130,170,'#f2d15c'),birdF(820,266),cloudS(1100,434,.35),kite(630,122,'#4fa3e0'),plane(1380,186,.6),birdF(950,98,.8)+birdF(950+30,98+16,.6),cloudS(140,330,.55),birdF(330,82),balloonA(990,314,'#8cc96b'),kite(560,242,'#ff8fa3'),birdF(240,226,.9)+birdF(240+34,226-12,.7)+birdF(240+60,226+8,.6),cloudS(1370,338,.35),birdF(450,442),cloudS(730,106,.45),birdF(470,122,.8)+birdF(470+30,122+16,.6)].join('')})();
/* ---------- Ende Wand-Deko ---------- */
return Object.assign(D,{$n:()=>n,$r:()=>{n=0},_mot:mot,_pb:pb,_kid:kidArt,$k:{sock,swt,frm,frmR,gal,note,kidpic,cal,clock,hook,shelf,bk,bkS,bunt,fairy,stk,vent,thermo,smoke,web,spider,mhole,plant,cact,jar,mug,vase,bottle,can,candle,bowl,duck,trophy,basket,fs,toy,teapot,box,spray,fishS,shoe,bird,cat,hangPl,lampC,poster,alarm,radio,globe,figur,bunny,snowg,piggy,lampS,hourglass,shell,stone,ballS,blocks,car,slip,sockF,crayons,paperF,bookF,pillowF,yarn,bone,petbowl,mat,spice,rack,pan,ladle,spoonW,whisk,towel,board,fruit,eggs,loaf,oil,plates,cupH,cookie,herb,roll,jamJ,sack,tbrush,soap,shamp,sponge,tpaper,towelR,comb,boat,bubble,gt,flw,tulip,bush,rock,mush,snail,bfly,bug,bee,birdF,kite,leaf,frog,lily,cone,veg,tool,potF,lantern,sign,wbar,hose,cloth,tag,cans,cereal,bottles,cupcake,cupS,cake,cookieS,menu,pills,aid,eyechart,xray,card,steth,sanit,gloves,band,abc,nums,pencils,ruler,paint,brush,notes,maracas,triangle,flute,planet,starmap,foodbag,mouseT,frisbee,ropeT,paw,hammer,saw,wrench,screw,pliers,peg,paintcan,crate,sled,helmet,bulb,suit,logS,torch,mapF,rod,ffly,marsh,wsock,ext,padl,chime,antenna,bench}});
})();
