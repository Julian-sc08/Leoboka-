/* Die Stadt: eine lange Straße, an der alle Häuser stehen. Gehweg-Oberkante bei GY. */
const GY=760,WW=13500;
const WL=[
 {id:'haus',x:340,w:760,door:[720,560]},
 {id:'laden',x:1500,w:980,door:[1990,520]},
 {id:'cafe',x:2760,w:780,door:[3150,600]},
 {id:'klinik',x:3780,w:1120,door:[4230,590]},
 {id:'schule',x:5160,w:1160,door:[5740,540]},
 {id:'tiere',x:7560,w:780,door:[7950,600]},
 {id:'camping',x:8640,w:1400,door:[8845,560]},
 {id:'neubau',x:10460,w:700,door:[10810,560]},
 {id:'wohnung',x:11420,w:720,door:[11780,560]},
 {id:'strand',x:12430,w:800,door:[12830,500]}
];
const WLM={};WL.forEach(l=>WLM[l.id]=l);
const fOwn=(b,f)=>owned('f',b+':'+f);

/* Fenster: hell erleuchtet, wenn die Etage offen ist, sonst Rollladen zu */
function wWin(x,y,w,h,on,o={}){
 const fr=o.frame||'#fff8ec';
 let s=R(x-9,y-9,w+18,h+18,fr,o.r??6);
 if(on){s+=`<g class="wf" data-w="${x},${y},${w},${h}"></g>`;
  s+=R(x,y,w,h,o.glass||'#ffe7a3',3)+R(x,y,w,h*.42,'#fff4c9',3,N)+(o.inside||'')
   +(o.curt?P(`M${x} ${y}h${w*.26}q-${w*.06} ${h*.5} 0 ${h}h-${w*.26}Z`,o.curt,N)+P(`M${x+w} ${y}h-${w*.26}q${w*.06} ${h*.5} 0 ${h}h${w*.26}Z`,o.curt,N):'')
   +P(`M${x+8} ${y+h-10}L${x+w*.38} ${y+8}L${x+w*.5} ${y+8}L${x+18} ${y+h-10}Z`,'#fff',`${N} opacity=".45"`)
   +(o.bars===false?'':R(x+w/2-4,y,8,h,fr,0,N)+R(x,y+h*.45-4,w,8,fr,0,N))+R(x,y,w,h,'none',3);
 }else{
  s+=R(x,y,w,h,'#8496a8',3)+CL(Array.from({length:Math.floor(h/13)},(_,k)=>`M${x+2} ${y+10+k*13}H${x+w-2}`).join(''),'#6c7e90',3)+R(x,y,w,h,'none',3);
 }
 if(o.shut)s+=R(x-9-w*.42,y-9,w*.42,h+18,o.shut,4)+R(x+w+9,y-9,w*.42,h+18,o.shut,4)+CL(`M${x-9-w*.36} ${y+h*.2}h${w*.3}M${x-9-w*.36} ${y+h*.5}h${w*.3}M${x-9-w*.36} ${y+h*.8}h${w*.3}M${x+w+15} ${y+h*.2}h${w*.3}M${x+w+15} ${y+h*.5}h${w*.3}M${x+w+15} ${y+h*.8}h${w*.3}`,dk(o.shut,.2),3);
 if(o.sill!==false)s+=R(x-18,y+h+6,w+36,12,dk(fr,.12),4);
 if(o.flowers)s+=R(x-6,y+h+18,w+12,22,o.flowers,4)+Array.from({length:Math.floor(w/26)},(_,k)=>C(x+8+k*26,y+h+14,9,['#ff6f91','#f2d15c','#fff','#c46a9b'][k%4])).join('');
 return s;
}
/* großes Vorhängeschloss für zue Häuser */
const bigLock=(x,y)=>`<g transform="translate(${x} ${y})">${P('M-26 0V-22a26 26 0 0 1 52 0V0','none','style="fill:none;stroke:#3b2622;stroke-width:12"')+P('M-26 0V-22a26 26 0 0 1 52 0V0','none','style="fill:none;stroke:#c9ced4;stroke-width:6"')+R(-40,-4,80,64,'#f2b33d',12)+C(0,22,9,'#3b2622',N)+R(-4,24,8,18,'#3b2622',3,N)}</g>`;
const barrier=(x,y,w)=>R(x,y+30,12,70,'#fff')+R(x+w-12,y+30,12,70,'#fff')+R(x-10,y,w+20,34,'#fff',6)+Array.from({length:Math.ceil(w/50)},(_,k)=>P(`M${x-10+k*50} ${y}h24l-22 34h-24z`,'#e05a47',N)).join('')+R(x-10,y,w+20,34,'none',6);
const arrow=(x,y)=>`<g class="arw" transform="translate(${x} ${y})"><g>${P('M-22 -40h44v26h22L0 14L-44 -14h22Z','#ffd23f')}</g></g>`;
const bush=(x,y,s=1,c='#6fb35e')=>`<g transform="translate(${x} ${y}) scale(${s})">${C(-34,-26,30,dk(c,.1))+C(30,-28,32,dk(c,.1))+C(0,-44,38,c)+C(-14,-52,10,'#fff',HL)}</g>`;
const lamp=x=>`<g class="slamp" data-x="${x+42}"></g>`+R(x-8,GY-300,16,300,'#4b5a66',4)+P(`M${x} ${GY-300}q0 -40 40 -40`,'none','style="fill:none;stroke:#4b5a66;stroke-width:10"')+P(`M${x+22} ${GY-344}h40l-6 26h-28Z`,'#4b5a66')+E(x+42,GY-314,14,8,'#fff3b0')+R(x-16,GY-18,32,18,'#4b5a66',4);
const bench=x=>R(x,GY-60,150,16,'#b86f3c',4)+R(x,GY-100,150,14,'#b86f3c',4)+R(x,GY-80,150,14,'#b86f3c',4)+R(x+14,GY-44,12,44,'#4b5a66',3)+R(x+124,GY-44,12,44,'#4b5a66',3);
const hydrant=x=>R(x-18,GY-70,36,64,'#e05a47',10)+R(x-26,GY-56,52,14,'#c0392b',6)+E(x,GY-72,20,10,'#c0392b')+R(x-24,GY-8,48,10,'#c0392b',3);
const fence=(x,w,c='#fff8ec')=>R(x,GY-62,w,12,c,3)+R(x,GY-32,w,12,c,3)+Array.from({length:Math.floor(w/30)},(_,k)=>P(`M${x+6+k*30} ${GY}v-80l9 -12l9 12v80z`,c)).join('');
const flowersRow=(x,w)=>Array.from({length:Math.floor(w/34)},(_,k)=>CL(`M${x+17+k*34} ${GY}v-30`,'#4f8a5c',4)+petals(5,x+17+k*34,GY-36,8,6,9,['#ff6f91','#f2d15c','#b48ee0','#fff'][k%4])+C(x+17+k*34,GY-36,5,'#f2b33d',N)).join('');
const car=(x,y,c,s=1,amb)=>`<g transform="translate(${x} ${y}) scale(${s})">${E(0,0,170,12,'#000',SH)+P(amb?'M-160 -20V-130q0 -12 12 -12H40q30 0 50 30L150 -80q14 4 14 20V-20Z':'M-160 -24V-70q0 -14 14 -16l40 -6L-60 -136q10 -8 24 -8H50q16 0 26 10L120 -92l26 6q16 4 16 20V-24Z',c)
 +(amb?R(-150,-130,120,60,'#bfe3f0',6)+R(-20,-130,60,60,'#bfe3f0',6)+P('M52 -130h34l44 56h-78Z','#bfe3f0')+R(-160,-62,324,18,'#e05a47',0,N)+R(-104,-118,24,52,'#e05a47',2,N)+R(-118,-104,52,24,'#e05a47',2,N)+R(-50,-158,40,18,'#4fa3e0',6)+C(-30,-158,30,'#4fa3e0',`${N} opacity=".25"`):
  P('M-50 -132H-6V-90H-96Z','#bfe3f0')+P('M6 -132H48q10 0 18 8L96 -90H6Z','#bfe3f0')+R(-8,-84,16,6,dk(c,.3),2,N))
 +C(-96,-20,30,'#3b3f46')+C(-96,-20,13,'#cfd6dd')+C(100,-20,30,'#3b3f46')+C(100,-20,13,'#cfd6dd')+E(152,-64,10,8,'#fff3b0')}</g>`;
const smoke=(x,y)=>`<g class="smk">${C(x,y,16,'#fff',`opacity=".8"`)+C(x+18,y-34,22,'#fff',`opacity=".6"`)+C(x+4,y-74,28,'#fff',`opacity=".4"`)}</g>`;

/* ---------- Mein Haus ---------- */
function wHaus(l,own){
 const x=l.x,w=l.w,cx=x+w/2,wall='#f2c38b',roof='#c9573f',sh='#5e9a6a';
 let s=E(cx,GY+6,w/2+80,16,'#000',SH);
 s+=R(x+w-190,60,56,150,'#b5523d',4)+R(x+w-198,52,72,20,'#8e3d2c',4)+(own?smoke(x+w-160,30):'');
 s+=R(x,200,w,GY-200,wall)+CL(Array.from({length:21},(_,k)=>`M${x+3} ${222+k*22}H${x+w-3}`).join(''),dk(wall,.07),2)+R(x-8,200,20,GY-200,lt(wall,.3))+R(x+w-12,200,20,GY-200,lt(wall,.3));
 s+=R(x-8,370,w+16,12,lt(wall,.35),4)+R(x-8,530,w+16,12,lt(wall,.35),4);
 /* Keller-Sockel */
 s+=R(x-14,690,w+28,70,'#b9a892',4)+CL(`M${x} 714H${x+w}M${x} 738H${x+w}`+[60,170,280,390,500,610,720].map((a,k)=>`M${x+a+(k%2)*40} 690v24M${x+a+20} 714v24M${x+a+(k%2)*30} 738v22`).join(''),'#9c8b75',3);
 s+=[x+70,x+520].map(a=>wWin(a,700,120,40,fOwn('haus','keller'),{frame:'#e8e0d0',sill:false,bars:false})).join('');
 /* EG */
 s+=wWin(x+80,560,150,100,fOwn('haus','eg'),{shut:sh,flowers:'#a5683f',curt:'#ff8fa3'})+wWin(x+530,560,150,100,fOwn('haus','eg'),{shut:sh,flowers:'#a5683f',curt:'#ff8fa3'});
 /* OG1, OG2 */
 [[400,'og1','#7fd3ea'],[240,'og2','#b48ee0']].forEach(([y,f,c])=>{s+=[x+70,x+305,x+540].map(a=>wWin(a,y,150,100,fOwn('haus',f),{shut:sh,curt:c,flowers:f==='og1'?'#a5683f':null})).join('')});
 /* Tür mit Vordach und Treppe */
 const dx=l.door[0]-70;
 s+=R(dx-10,546,160,154,'#fff8ec',8)+R(dx,556,140,144,'#2f7d8c',6)+R(dx+16,572,108,50,'#bfe3f0',6)+R(dx+16,636,48,50,dk('#2f7d8c',.12),4)+R(dx+76,636,48,50,dk('#2f7d8c',.12),4)+C(dx+120,640,7,'#f2b33d')
  +P(`M${dx-40} 546L${dx+70} 500L${dx+180} 546Z`,roof)+R(dx-40,540,220,12,dk(roof,.2),4)+R(dx+160,580,30,40,'#fff8ec',6)+E(dx+175,600,9,12,'#fff3b0')
  +R(dx-20,700,180,20,'#d8cfc0',3)+R(dx-36,720,212,20,'#cfc5b4',3)+R(dx-52,740,244,20,'#c4b9a6',3)+R(dx-60,580,36,26,'#fff8ec',4)+`<text x="${dx-42}" y="601" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="20" fill="#2f7d8c" class="n">1</text>`;
 /* Dach */
 s+=P(`M${x-46} 210L${cx} 40L${x+w+46} 210Z`,roof);
 let t='';for(let y=70,r=0;y<206;y+=24,r++){const hw=(y-40)/170*(w/2+46);t+=`M${cx-hw+4} ${y}H${cx+hw-4}`;for(let a=cx-hw+20+(r%2)*22;a<cx+hw-10;a+=44)t+=`M${a} ${y}v${-Math.min(22,y-46)}`}
 s+=CL(t,dk(roof,.2),3)+R(x-56,204,w+112,16,dk(roof,.25),6);
 s+=C(cx,140,42,'#fff8ec')+(fOwn('haus','dach')?C(cx,140,32,'#ffe7a3')+CL(`M${cx-32} 140H${cx+32}M${cx} 108V172`,'#fff8ec',7):C(cx,140,32,'#8496a8')+CL(`M${cx-30} 132H${cx+30}M${cx-30} 148H${cx+30}`,'#6c7e90',3))+C(cx,140,32,'none');
 s+=bush(x+30,GY,1.1)+bush(x+w-30,GY,1,'#7cbf6a')+R(x+w+40,GY-120,14,120,'#4b5a66',3)+R(x+w+16,GY-160,62,46,'#e05a47',10)+R(x+w+24,GY-142,40,6,'#3b2622',3,N);
 return s;
}
/* ---------- Einkaufsladen ---------- */
function wLaden(l,own){
 const x=l.x,w=l.w,cx=x+w/2,wall='#dcebd3',g='#3f8a5c';
 let s=E(cx,GY+6,w/2+60,16,'#000',SH);
 /* Dachschild */
 s+=R(cx-200,150,14,140,'#4b5a66')+R(cx+186,150,14,140,'#4b5a66')+R(cx-300,110,600,96,'#fff8ec',22)+R(cx-288,120,576,76,g,16)+`<text x="${cx+20}" y="178" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="54" fill="#fff" class="n">Supermarkt</text>`
  +`<g transform="translate(${cx-236} 160)">${P('M-26 -14h52l-8 30h-36Z','#ffd23f')+CL('M-16 -14q16 -24 32 0','#ffd23f',6)}</g>`;
 s+=R(x,280,w,GY-280,wall)+R(x-16,270,w+32,24,dk(wall,.25),6)+CL(Array.from({length:18},(_,k)=>`M${x+3} ${300+k*24}H${x+w-3}`).join(''),dk(wall,.05),2);
 /* Modeladen oben */
 const mode=fOwn('laden','og1');
 const manne=(a,c)=>`<g transform="translate(${a} 440)">${C(0,-80,12,'#f2d5b8',N)+P('M-24 -64h48l18 70h-84Z',c,N)+R(-3,6,6,14,'#6c7e90',0,N)}</g>`;
 s+=[x+70,x+380,x+690].map((a,k)=>wWin(a,320,220,120,mode,{frame:'#fff8ec',bars:false,glass:'#fde3ec',inside:manne(a+70,['#c46a9b','#7fd3ea','#f2b33d'][k])+manne(a+150,['#9b7ad8','#ff6f91','#5e9a6a'][k])})).join('');
 s+=R(cx-70,462,140,40,'#ff6f91',12)+`<text x="${cx}" y="491" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="26" fill="#fff" class="n">Mode</text>`;
 /* Markise */
 const ay=510,by=570,n=14,sw=(w+40)/n;
 for(let k=0;k<n;k++){const a=x-20+k*sw;s+=P(`M${a+20*(1-k/n)} ${ay}H${a+sw+20*(1-(k+1)/n)}L${a+sw} ${by}H${a}Z`,k%2?'#fff':g,N)+C(a+sw/2,by,sw/2,k%2?'#fff':g)}
 s+=P(`M${x} ${ay}H${x+w}L${x+w+20} ${by}H${x-20}Z`,'none');
 /* Schaufenster Supermarkt */
 const on=fOwn('laden','eg');
 const shelf=a=>[0,1,2].map(r=>R(a,610+r*28,150,6,'#c9a97a',2,N)+Array.from({length:7},(_,k)=>R(a+6+k*20,592+r*28,14,18,['#e05a47','#f2b33d','#4fa3e0','#8cc96b','#ff6f91','#fff','#e8743b'][(k+r*2)%7],2,N)).join('')).join('');
 s+=wWin(x+50,590,330,110,on,{frame:'#2f6f4a',bars:false,glass:'#e9f7f2',inside:shelf(x+70)+shelf(x+220),sill:false});
 s+=wWin(x+w-380,590,330,110,on,{frame:'#2f6f4a',bars:false,glass:'#e9f7f2',inside:shelf(x+w-360)+shelf(x+w-210),sill:false});
 const dx=l.door[0];
 s+=R(dx-110,580,220,180,'#2f6f4a',6)+R(dx-98,592,94,168,'#cdeef5',3)+R(dx+4,592,94,168,'#cdeef5',3)+P(`M${dx-90} 740L${dx-40} 600L${dx-24} 600L${dx-74} 740Z`,'#fff',`${N} opacity=".5"`)+R(dx-60,560,120,16,'#ffd23f',4);
 /* Lager-Sockel */
 s+=R(x-10,700,w+20,60,'#a7b0b8',4)+[x+80,x+w-240].map(a=>wWin(a,712,160,34,fOwn('laden','keller'),{frame:'#7a8590',sill:false,bars:false})).join('');
 /* Obstkisten */
 const crate=(a,c1,c2)=>R(a,GY-56,110,56,'#c08a52',4)+CL(`M${a} ${GY-28}h110`,'#9c6a3c',3)+[0,1,2,3].map(k=>C(a+16+k*26,GY-62,14,k%2?c1:c2)).join('')+[0,1,2].map(k=>C(a+29+k*26,GY-80,14,k%2?c2:c1)).join('');
 s+=crate(x+60,'#e05a47','#c0392b')+crate(x+180,'#f2a65a','#e8743b')+crate(x+w-300,'#8cc96b','#5e9a6a')+crate(x+w-180,'#f2d15c','#e8c23a');
 /* Einkaufswagen */
 s+=`<g transform="translate(${dx+150} ${GY})">${P('M0 -90h90l-12 56h-66Z','#cfd6dd')+CL('M10 -78h70M14 -62h62M18 -46h54M30 -90v56M50 -90v56M70 -90v56','#9aa3ad',3)+CL('M-20 -100h20l12 66h70','#4b5a66',6)+C(14,-12,10,'#3b3f46')+C(76,-12,10,'#3b3f46')}</g>`;
 return s;
}
/* ---------- Kaffeehaus ---------- */
function wCafe(l,own){
 const x=l.x,w=l.w,cx=x+w/2,wall='#f7d9b8',tl='#2f6f65';
 let s=E(cx,GY+6,w/2+70,16,'#000',SH);
 /* Dachterrasse */
 const dach=fOwn('cafe','dach');
 s+=R(x+40,214,w-80,120,lt(wall,.2))+R(x+w-260,180,180,154,'#fff8ec',6)+wWin(x+w-230,210,120,70,dach,{frame:'#fff8ec',bars:false,curt:'#e8743b'});
 if(dach){
  s+=R(x+170,120,10,200,'#8a5a3b')+P(`M${x+40} 160Q${x+175} 60 ${x+310} 160Z`,tl)+P(`M${x+85} 160Q${x+175} 70 ${x+175} 160Z`,'#fff8ec',N)+P(`M${x+40} 160Q${x+175} 60 ${x+310} 160Z`,'none')
   +R(x+120,280,110,12,'#8a5a3b',4)+R(x+170,292,10,40,'#8a5a3b');
  s+=`<path d="M${x+20} 200Q${x+w/2} 250 ${x+w-20} 200" style="fill:none;stroke:#3b2622;stroke-width:3"/>`+Array.from({length:10},(_,k)=>{const a=x+50+k*(w-100)/9,t=(a-x-20)/(w-40),yy=200+4*50*t*(1-t);return C(a,yy+10,9,['#ffd23f','#ff6f91','#7fd3ea'][k%3])}).join('');
 }else s+=R(x+170,170,12,160,'#8a5a3b')+P(`M${x+176} 150q-16 70 0 150q16 -80 0 -150Z`,tl)+barrier(x+60,270,160);
 s+=potPlant(x+60,334,'#e8743b')+potPlant(x+w-40,334,'#c46a9b');
 s+=Array.from({length:Math.floor((w)/40)+1},(_,k)=>R(x+k*40-4,250,8,84,'#fff8ec',2)).join('')+R(x-10,246,w+20,12,'#fff8ec',4);
 /* Haus */
 s+=R(x,330,w,GY-330,wall)+R(x-16,322,w+32,22,tl,6)+CL(Array.from({length:17},(_,k)=>`M${x+3} ${366+k*22}H${x+w-3}`).join(''),dk(wall,.06),2);
 s+=R(x,680,w,80,'#b9634a')+CL(`M${x} 706H${x+w}M${x} 732H${x+w}`,'#9a4f3a',3);
 /* Backstube */
 const bk=fOwn('cafe','og1');
 const bread=a=>E(a,412,26,14,'#d9a05b')+CL(`M${a-12} 406l6 10M${a} 404l6 10M${a+12} 406l6 10`,'#a8723a',3);
 s+=[x+70,x+320,x+570].map(a=>wWin(a,370,140,90,bk,{frame:'#fff8ec',inside:bread(a+40)+bread(a+100),bars:false,flowers:'#8a5a3b'})).join('');
 /* Brezel-Schild */
 s+=R(x+w-10,384,80,10,'#3b3f46',3)+CL(`M${x+w+60} 394v20`,'#3b3f46',4)+`<g transform="translate(${x+w+60} 450)">${CL('M0 30C-60 10 -50 -40 -14 -26C6 -18 4 10 -18 22M0 30C60 10 50 -40 14 -26C-6 -18 -4 10 18 22','#3b2622',20)+CL('M0 30C-60 10 -50 -40 -14 -26C6 -18 4 10 -18 22M0 30C60 10 50 -40 14 -26C-6 -18 -4 10 18 22','#d9a05b',12)}</g>`;
 /* Namensschild */
 s+=R(cx-170,478,340,60,'#fff8ec',14)+`<text x="${cx}" y="520" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="38" fill="${tl}" class="n">Kaffeehaus</text>`;
 /* Markise */
 const ay=548,by=596,n=12,sw=(w+40)/n;
 for(let k=0;k<n;k++){const a=x-20+k*sw;s+=P(`M${a+14*(1-k/n)} ${ay}H${a+sw+14*(1-(k+1)/n)}L${a+sw} ${by}H${a}Z`,k%2?'#fff8ec':tl,N)+P(`M${a} ${by}q${sw/2} 26 ${sw} 0Z`,k%2?'#fff8ec':tl)}
 s+=P(`M${x+6} ${ay}H${x+w-6}L${x+w+20} ${by}H${x-20}Z`,'none');
 /* Schaufenster mit Kuchen */
 const on=fOwn('cafe','eg');
 const cakes=a=>R(a,668,170,8,'#c9a97a',2,N)+P(`M${a+20} 668v-30h50v30Z`,'#ff9fb5',N)+R(a+20,646,50,6,'#fff',0,N)+C(a+45,634,6,'#e05a47',N)+P(`M${a+96} 668v-22h46v22Z`,'#d9a05b',N)+R(a+96,646,46,6,'#6b3e26',0,N)+E(a+40,620,0,0,'#fff');
 s+=wWin(x+60,620,200,60,on,{frame:'#fff8ec',bars:false,inside:cakes(x+76),sill:false})+wWin(x+w-260,620,200,60,on,{frame:'#fff8ec',bars:false,inside:cakes(x+w-244),sill:false});
 const dx=l.door[0];
 s+=R(dx-70,606,140,154,'#fff8ec',8)+R(dx-58,618,116,142,tl,4)+R(dx-44,632,88,70,'#cdeef5',4)+C(dx+40,712,6,'#f2b33d');
 /* Tafel + Tischchen draußen */
 const tbl=a=>R(a-4,GY-78,8,78,'#4b5a66')+E(a,GY-80,46,10,'#fff8ec')+R(a-30,GY-4,60,6,'#4b5a66',3)+R(a-20,GY-104,16,20,'#fff',3)+R(a+6,GY-100,14,16,'#c46a9b',3);
 s+=tbl(x+120)+tbl(x+w-110)+`<g transform="translate(${dx-180} ${GY})">${P('M-40 0L-24 -110h48L40 0','#3b3f46')+R(-22,-100,44,70,'#2d3436',4,N)+`<text x="0" y="-74" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15" fill="#fff" class="n">Heute:</text><text x="0" y="-52" text-anchor="middle" font-family="Fredoka,sans-serif" font-size="15" fill="#ffd23f" class="n">Kuchen</text>`}</g>`;
 return s;
}
/* ---------- Krankenhaus ---------- */
function wKlinik(l,own){
 const x=l.x,w=l.w,cx=x+w/2,wall='#eef4f6',ac='#7fc3cf';
 let s=E(cx,GY+6,w/2+60,16,'#000',SH);
 const tw=220,mw=w-tw;
 /* Dach mit Landeplatz */
 const heli=fOwn('klinik','dach');
 s+=R(x+120,236,460,22,'#9aa3ad',4)+CL(`M${x+150} 258l40 22M${x+540} 258l-40 22`,'#7a8590',6)+R(x+620,180,8,80,'#9aa3ad')+P(`M${x+628} 184l60 10l-4 22l-56 -8Z`,'#e8743b');
 if(heli)s+=`<g transform="translate(${x+350} 236)">${R(-150,-6,300,6,'#4b5a66',3)+CL('M-90 -6v-14M90 -6v-14','#4b5a66',5)+P('M-110 -20q-10 -66 60 -70h70q60 0 80 40l10 30Z','#e05a47')+P('M-60 -80h60q30 0 46 30h-106Z','#bfe3f0')+P('M90 -60h140v18h-130Z','#e05a47')+R(222,-90,14,48,'#e05a47',4)+R(-10,-100,20,12,'#4b5a66',3)+CL('M-170 -104H170','#4b5a66',8)+R(-30,-50,30,8,'#fff',2,N)+R(-19,-61,8,30,'#fff',2,N)}</g>`;
 else s+=barrier(x+270,170,140);
 /* Hauptbau */
 s+=R(x,260,mw,GY-260,wall)+R(x-14,250,mw+14,22,dk(wall,.25),6);
 [[420,'og2'],[580,'og1']].forEach(([y],k)=>s+=R(x,y-14,mw,14,ac,0));
 const row=(y,f,h)=>Array.from({length:6},(_,k)=>wWin(x+40+k*(mw-80)/6+14,y,(mw-80)/6-28,h,fOwn('klinik',f),{frame:'#fff',glass:'#d8f1f7',sill:false,bars:false,curt:'#b7e0d0'})).join('');
 s+=row(290,'og2',100)+row(450,'og1',100);
 /* Turm mit Kreuz */
 s+=R(x+mw,160,tw,GY-160,lt(ac,.55))+R(x+mw-10,150,tw+20,22,dk(ac,.2),6)+R(x+mw+40,190,140,140,'#fff',16)+R(x+mw+92,206,36,108,'#e05a47',4)+R(x+mw+56,242,108,36,'#e05a47',4)
  +[380,470,560,650].map(y=>wWin(x+mw+80,y,60,56,true,{frame:'#fff',glass:'#d8f1f7',sill:false,bars:false})).join('');
 /* Erdgeschoss / Empfang */
 const on=fOwn('klinik','eg'),dx=l.door[0];
 s+=wWin(x+40,620,240,110,on,{frame:'#fff',glass:'#d8f1f7',sill:false,bars:false,inside:R(x+80,690,120,40,'#7fc3cf',4,N)+C(x+140,672,12,'#f2d5b8',N)})+wWin(x+mw-280,620,240,110,on,{frame:'#fff',glass:'#d8f1f7',sill:false,bars:false,inside:Array.from({length:4},(_,k)=>R(x+mw-260+k*56,690,40,40,'#4fa3e0',6,N)).join('')});
 s+=R(dx-130,620,260,140,'#7a8590',4)+R(dx-118,632,116,128,'#cdeef5',3)+R(dx+2,632,116,128,'#cdeef5',3)+P(`M${dx-100} 740L${dx-60} 640L${dx-44} 640L${dx-84} 740Z`,'#fff',`${N} opacity=".5"`)
  +R(dx-200,560,400,34,ac,6)+R(dx-200,560,400,34,'none',6)+`<text x="${dx}" y="587" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="28" fill="#fff" class="n">Krankenhaus</text>`
  +R(dx-188,594,16,166,'#cfd6dd',3)+R(dx+172,594,16,166,'#cfd6dd',3);
 s+=bush(x+30,GY,.9)+bush(x+mw-200,GY,.8,'#7cbf6a');
 return s;
}
/* ---------- Schule ---------- */
function wSchule(l,own){
 const x=l.x,w=l.w,cx=x+w/2,wall='#f2e2b8',roof='#3d5aa8',br='#c9734f';
 let s=E(cx,GY+6,w/2+70,16,'#000',SH);
 /* Sternwarte */
 const st=fOwn('schule','dach');
 s+=R(cx-80,130,160,140,'#e8d3a0')+(st?CL(`M${cx+20} 70L${cx+110} 10`,'#3b2622',30)+CL(`M${cx+20} 70L${cx+110} 10`,'#9aa3ad',20):'')
  +P(`M${cx-100} 136a100 100 0 0 1 200 0Z`,'#b8c4d0')+CL(`M${cx-60} 70Q${cx} 30 ${cx+60} 70M${cx-90} 104H${cx+90}`,'#9aa3ad',3)
  +(st?P(`M${cx-8} 37a100 100 0 0 1 40 6L${cx+22} 136H${cx-8}Z`,'#2d3436'):'')+R(cx-110,130,220,16,'#9aa3ad',6)
  +C(cx,210,40,'#fff8ec')+C(cx,210,30,'#fff')+CL(`M${cx} 210V188M${cx} 210L${cx+16} 218`,'#3b2622',5);
 /* Dach */
 s+=P(`M${x-40} 350L${x+80} 250H${x+w-80}L${x+w+40} 350Z`,roof);
 let t='';for(let y=274;y<346;y+=24){const k=(y-250)/100;t+=`M${x+80-120*k+6} ${y}H${x+w-80+120*k-6}`}
 s+=CL(t,dk(roof,.2),3)+R(x-50,344,w+100,16,dk(roof,.25),6)+R(cx-80,230,160,110,'#e8d3a0')+R(cx-80,230,160,110,'none');
 /* Mauer */
 s+=R(x,356,w,GY-356,wall);
 let b='';for(let y=372,r=0;y<690;y+=22,r++){b+=`M${x+2} ${y}H${x+w-2}`;for(let a=x+(r%2)*30+20;a<x+w;a+=60)b+=`M${a} ${y}v-22`}
 s+=CL(b,dk(wall,.07),2);
 const deco=a=>CL(`M${a} 386q45 20 90 0`,'#3b2622',2)+[0,1,2,3].map(k=>P(`M${a+8+k*22} ${389+(k%3?5:2)}l8 16l8 -16Z`,['#ff6f91','#ffd23f','#7fd3ea','#8cc96b'][k],N)).join('');
 const o1=fOwn('schule','og1'),eg=fOwn('schule','eg');
 [x+60,x+230,x+400,x+w-490,x+w-320,x+w-150].forEach(a=>{s+=wWin(a,380,90,110,o1,{frame:'#fff8ec',inside:deco(a)})+wWin(a,550,90,110,eg,{frame:'#fff8ec'})});
 /* Mensa-Sockel */
 s+=R(x-12,690,w+24,70,br,4)+CL(`M${x} 712H${x+w}M${x} 736H${x+w}`,dk(br,.2),3);
 s+=[x+80,x+w-320].map(a=>wWin(a,702,240,40,fOwn('schule','keller'),{frame:'#fff8ec',sill:false})).join('');
 /* Portal */
 const dx=l.door[0];
 s+=R(dx-110,520,220,190,'#fff8ec',4)+P(`M${dx-130} 520L${dx} 450L${dx+130} 520Z`,'#fff8ec')+R(dx-100,470,200,40,'none')
  +`<text x="${dx}" y="508" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="${roof}" class="n">Schule</text>`
  +R(dx-80,560,160,150,'#a5683f',6)+P(`M${dx-80} 600a80 50 0 0 1 160 0Z`,'#bfe3f0')+CL(`M${dx} 560V710`,'#7a4a2c',4)+C(dx-14,650,6,'#f2b33d')+C(dx+14,650,6,'#f2b33d')
  +R(dx-130,710,260,18,'#d8cfc0',3)+R(dx-150,728,300,18,'#cfc5b4',3)+R(dx-170,746,340,16,'#c4b9a6',3)+R(dx-128,524,22,186,'#fff8ec',3)+R(dx+106,524,22,186,'#fff8ec',3);
 /* Fahnenmast, Fahrräder */
 s+=R(x+w+60,180,10,GY-180,'#9aa3ad',4)+C(x+w+65,176,10,'#f2b33d')+P(`M${x+w+70} 190h110l-20 30l20 30h-110Z`,'#ff6f91');
 const bike=(a,c)=>C(a,GY-26,24,'none')+C(a+70,GY-26,24,'none')+CL(`M${a} ${GY-26}L${a+26} ${GY-70}H${a+60}L${a+70} ${GY-26}M${a+26} ${GY-70}L${a+40} ${GY-26}L${a+60} ${GY-70}`,c,6)+CL(`M${a+18} ${GY-80}h20M${a+56} ${GY-80}l8 -8`,'#3b2622',5);
 s+=bike(x+40,'#e05a47')+bike(x+150,'#4fa3e0');
 return s;
}
/* ---------- Tierladen ---------- */
function wTiere(l,own){
 const x=l.x,w=l.w,cx=x+w/2,wall='#e3f2e6',g='#5e9a6a';
 let s=E(cx,GY+6,w/2+60,16,'#000',SH);
 const dach=fOwn('tiere','dach');
 s+=R(x+30,250,w-60,110,'#9ad17a',0)+Array.from({length:Math.floor(w/40)},(_,k)=>R(x+20+k*40,240,8,110,'#fff8ec',2)).join('')+R(x+10,236,w-20,12,'#fff8ec',4);
 if(dach)s+=`<g transform="translate(${x+w-200} 350)">${P('M-70 0V-80L0 -130L70 -80V0Z','#a5683f')+P('M-80 -76L0 -140L80 -76Z','#c9573f')+P('M-26 0V-36a26 26 0 0 1 52 0V0Z','#3b2622')}</g>`+tree(x+140,350,.7,'#5e9a6a','#73b27a')+`<g transform="translate(${x+330} 350)">${dDog(0,0,'#d39a68')}</g>`;
 else s+=barrier(x+250,280,200);
 s+=R(x,350,w,GY-350,wall)+R(x-14,340,w+28,22,g,6)+CL(Array.from({length:18},(_,k)=>`M${x+3} ${384+k*22}H${x+w-3}`).join(''),dk(wall,.06),2);
 const og=fOwn('tiere','og1');
 s+=[x+60,x+300,x+540].map((a,k)=>wWin(a,390,180,100,og,{frame:'#fff8ec',bars:false,curt:'#f2c38b',inside:k===1?`<g transform="translate(${a+90} 490)">${dCat(0,0,'#f2a65a')}</g>`:k===0?`<g transform="translate(${a+80} 490)">${dDog(0,0,'#e8c08e')}</g>`:''})).join('');
 /* Markise + Schild */
 const ay=530,by=580,n=12,sw=(w+40)/n;
 for(let k=0;k<n;k++){const a=x-20+k*sw;s+=P(`M${a+14*(1-k/n)} ${ay}H${a+sw+14*(1-(k+1)/n)}L${a+sw} ${by}H${a}Z`,k%2?'#fff8ec':g,N)+P(`M${a} ${by}q${sw/2} 26 ${sw} 0Z`,k%2?'#fff8ec':g)}
 s+=P(`M${x+6} ${ay}H${x+w-6}L${x+w+20} ${by}H${x-20}Z`,'none');
 s+=R(cx-160,470,320,54,'#fff8ec',14)+`<text x="${cx+16}" y="508" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="34" fill="${g}" class="n">Tierladen</text>`+`<g transform="translate(${cx-122} 500)">${E(0,0,10,8,'#e8743b',N)+C(-9,-11,4,'#e8743b',N)+C(-3,-14,4,'#e8743b',N)+C(4,-14,4,'#e8743b',N)+C(10,-10,4,'#e8743b',N)}</g>`;
 const on=fOwn('tiere','eg');
 s+=wWin(x+50,620,240,110,on,{frame:'#fff8ec',bars:false,sill:false,glass:'#d8f1f7',inside:`<g transform="translate(${x+120} 730)">${R(-40,-90,16,90,'#d9b58a')+R(-60,-100,80,16,'#c46a9b',6)}</g>`+R(x+190,660,80,60,'#7fd3ea',4,N)+dFish(x+225,690,'#f2a65a')})
  +wWin(x+w-290,620,240,110,on,{frame:'#fff8ec',bars:false,sill:false,glass:'#d8f1f7',inside:`<g transform="translate(${x+w-200} 730)">${dCage(0,0,`<g transform="translate(0 -40)">${dBird(0,0,'#f2d15c')}</g>`)}</g>`});
 const dx=l.door[0];
 s+=R(dx-70,606,140,154,'#fff8ec',8)+R(dx-58,618,116,142,g,4)+R(dx-44,632,88,70,'#cdeef5',4)+C(dx+40,712,6,'#f2b33d');
 s+=`<g transform="translate(${x+w+40} ${GY})">${dDog(0,0,'#a5683f')}</g>`+R(x-60,GY-30,60,30,'#4fa3e0',6)+E(x-30,GY-30,30,8,'#7fd3ea');
 return s;
}
/* ---------- Campingplatz ---------- */
function wCamping(l,own){
 const x=l.x,w=l.w,cx=x+w/2;
 let s=E(cx,GY+6,w/2+80,16,'#000',SH);
 s+=[0,1,2,3].map(k=>pine(x+60+k*320,GY,1.1+(k%2)*.3,k%2?'#3c7d4f':'#4f8a5c')).join('');
 /* Wohnmobil */
 const on=fOwn('camping','eg');
 s+=`<g transform="translate(${x+440} 0)">${R(0,420,520,300,'#5ec7c2',40)+R(0,620,520,24,'#e8743b',0,N)+R(0,644,520,12,'#f2d15c',0,N)+R(0,420,520,300,'none',40)
  +R(-10,700,540,30,'#9aa3ad',10)+C(110,730,46,'#3b3f46')+C(110,730,18,'#cfd6dd')+C(410,730,46,'#3b3f46')+C(410,730,18,'#cfd6dd')
  +R(40,470,80,170,'#4aa9a4',8)+R(52,486,56,60,'#bfe3f0',6)}${wWin(200,470,240,110,on,{frame:'#fff8ec',curt:'#ff8fa3'})}</g>`;
 /* Zelt + Feuer */
 s+=P(`M${x+1010} ${GY}L${x+1130} ${GY-200}L${x+1270} ${GY}Z`,'#e8743b')+P(`M${x+1130} ${GY-200}L${x+1270} ${GY}L${x+1290} ${GY}L${x+1150} ${GY-190}Z`,'#c4572c')+P(`M${x+1100} ${GY}L${x+1130} ${GY-130}L${x+1160} ${GY}Z`,'#3b2622');
 if(on)s+=`<g transform="translate(${x+1340} ${GY})">${[-30,0,30].map(a=>C(a,-6,10,'#9aa3ad')).join('')+P('M-24 -10q-6 -50 24 -90q8 44 24 50q10 24 0 40Z','#e8743b')+P('M-10 -10q0 -30 10 -54q10 30 18 36q0 10 -6 18Z','#f2d15c')}</g>`;
 /* Tor */
 const dx=l.door[0];
 s+=R(dx-200,330,30,GY-330,'#8a5a3b',4)+R(dx+170,330,30,GY-330,'#8a5a3b',4)+R(dx-230,310,460,70,'#a5683f',12)+`<text x="${dx}" y="358" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="36" fill="#fff8ec" class="n">Campingplatz</text>`
  +P(`M${dx-230} 310l40 -40h380l40 40Z`,'#5e9a6a');
 return s;
}
const WDRAW={haus:wHaus,laden:wLaden,cafe:wCafe,klinik:wKlinik,schule:wSchule,tiere:wTiere,camping:wCamping,neubau:wNeubau,wohnung:wWohnung,strand:wStrand};
function wBuilding(id){
 const l=WLM[id],own=owned('b',id);
 const plot=BMAP[id].plot&&!own;let s=plot?wPlatz(l):WDRAW[id](l,own);
 if(plot);else if(!own)s+=`<g class="lockd">${barrier(l.door[0]-110,GY-110,220)+bigLock(l.door[0],l.door[1]-30)}</g>`;
 else s+=arrow(l.door[0],l.door[1]-60);
 return`<g class="bd${own||plot?'':' lock'}" data-b="${id}" role="button" tabindex="0" aria-label="${plot?'Bauplatz: ':''}${BMAP[id].name}${own||plot?'':' (verschlossen)'}">${s}</g>`;
}
/* kleines Einzelbild für das Freischalt-Fenster */
function bldPic(id){const l=WLM[id];return`<svg viewBox="${l.x-120} 0 ${l.w+240} ${GY+40}"><g class="bgs">${R(l.x-120,0,l.w+240,GY+40,'#bfe3f0',0,N)+R(l.x-120,GY,l.w+240,40,'#e6dccb',0,N)+WDRAW[id](l,owned('b',id))}</g></svg>`}

/* ---------- Landschaft zwischen den Häusern ---------- */
let worldCache={k:'',s:''};
function worldBg(){
 const k=S.own.b.join()+'|'+S.own.f.join();
 if(worldCache.k===k)return worldCache.s;
 let s=`<defs><linearGradient id="wsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fcbef"/><stop offset=".75" stop-color="#d9f1f8"/></linearGradient></defs>`+R(0,0,WW,1000,'url(#wsky)',0,N);
 s+=C(5900,110,60,'#ffd84d')+C(5900,110,90,'#ffd84d',`${N} opacity=".25"`);
 [[300,120,.9],[1250,90,.7],[2300,140,1],[3500,80,.8],[4500,130,.9],[6600,90,.8],[7100,150,.7],[5200,60,.6]].forEach(([a,b,c])=>s+=cloud(a,b,c));
 /* Hügel und ferne Bäume */
 for(let a=-200;a<WW+400;a+=520)s+=E(a,700,420,170,['#a5d98a','#98d07e'][(a/520|0)%2],N);
 for(let a=60;a<WW;a+=170)s+=C(a,620+((a*7)%40),38+((a*3)%18),['#7cbf6a','#6fb35e','#8fcf74'][(a/170|0)%3],N);
 s+=R(0,660,WW,110,'#8cc96b',0,N);
 /* Häuser */
 s+=WL.map(l=>wBuilding(l.id)).join('');
 /* Deko zwischen den Häusern */
 s+=tree(160,GY,1.1,'#6fb35e','#8fcf74')+R(1180,GY-220,180,120,'#fff8ec',16)+R(1262,GY-100,16,100,'#8a5a3b')
  +`<text x="1270" y="${GY-170}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#e8743b" class="n">Leo</text><text x="1270" y="${GY-134}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#e8743b" class="n">Boka</text>`
  +fence(-20,300)+flowersRow(20,260)+lamp(1140)+bush(1420,GY,.8,'#7cbf6a');
 s+=tree(2600,GY,1,'#7cbf6a','#a5d98a')+bench(2520)+lamp(2690)+hydrant(2560);
 s+=tree(3660,GY,1.15,'#6fb35e','#8fcf74')+flowersRow(3580,190);
 s+=lamp(5000)+tree(5050,GY,1,'#7cbf6a','#8fcf74')+bench(4960);
 /* Spielplatz am Ende */
 const px=6950;
 s+=R(px-40,GY-14,420,14,'#e8d49a',6)+P(`M${px} ${GY}L${px+40} ${GY-220}H${px+70}L${px+30} ${GY}Z`,'#4fa3e0')+R(px+40,GY-236,100,20,'#f2b33d',4)+P(`M${px+140} ${GY-230}Q${px+190} ${GY-200} ${px+230} ${GY-60}Q${px+250} ${GY-10} ${px+300} ${GY-10}V${GY-34}Q${px+270} ${GY-34} ${px+256} ${GY-70}Q${px+214} ${GY-210} ${px+140} ${GY-200}Z`,'#ff6f91')+CL(`M${px+50} ${GY-216}V${GY}M${px+130} ${GY-216}V${GY}`,'#4fa3e0',10);
 s+=CL(`M${px-260} ${GY}L${px-200} ${GY-260}L${px-140} ${GY}M${px-60} ${GY}L${px} ${GY-260}L${px+60} ${GY}M${px-200} ${GY-260}H${px}`,'#e8743b',12)+CL(`M${px-130} ${GY-252}V${GY-90}M${px-70} ${GY-252}V${GY-90}`,'#3b2622',3)+R(px-140,GY-94,80,14,'#ffd23f',4);
 s+=tree(7380,GY,1.1,'#6fb35e','#8fcf74')+bush(6560,GY,.7)+lamp(8460)+bench(8470)+tree(10230,GY,1.2,'#6fb35e','#8fcf74');
 /* Gehweg und Straße */
 s+=R(0,GY,WW,64,'#e6dccb',0,N)+CL(Array.from({length:Math.ceil(WW/90)},(_,k)=>`M${k*90} ${GY}V${GY+64}`).join(''),'#d3c6b0',3)+R(-10,GY,WW+20,64,'none')
  +R(-10,GY+64,WW+20,18,'#c9c2b5')+R(0,GY+82,WW,200,'#6f7a85',0,N)
  +CL(Array.from({length:Math.ceil(WW/200)},(_,k)=>`M${k*200+40} 930H${k*200+140}`).join(''),'#fff',10)
  +Array.from({length:7},(_,k)=>R(4980+k*40-140,GY+92,24,150,'#fff',2,N)).join('');
 s+=car(4560,982,'#fff',.9,1)+car(1300,982,'#ff6f91',.8)+car(6000,982,'#7fd3ea',.8);
 /* Bushaltestelle */
 s+=R(6620,GY-260,12,260,'#4b5a66')+C(6626,GY-270,30,'#ffd23f')+`<text x="6626" y="${GY-260}" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#2f6f4a" class="n">H</text>`;
 worldCache={k,s};
 return s;
}
