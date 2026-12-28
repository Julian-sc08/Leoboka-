/* Theken und Pulte, die frei im Raum stehen.
   Sie werden zusammen mit den Figuren nach Tiefe sortiert: wer weiter hinten steht, ist halb verdeckt. */
const FG={};
_ob=1; /* was auf den Theken steht, sind auch einzelne Dinge */
/* Theken und Pulte sind selbst Dinge; nur Geländer und Zäune gehören zum Haus */
const FGN={theke:'Theke',empfang:'Empfangstresen',mensa:'Essensausgabe',klasse:'Lehrerpult',tierladen:'Ladentheke',kueche:'Küchentheke',spielzimmer:'Bällebad',obst:'Gemüse-Insel',markt:'Kühltruhe'};
const fgS=(x,d)=>(800-x)*.0016*d; /* hintere Kante rückt Richtung Raummitte */
function counter3d({x1,x2,yb,h,d=36,c,ct,kick=true}){
 const yt=yb-h,yk=yt-d,s1=fgS(x1,d),s2=fgS(x2,d);
 let s=E((x1+x2)/2,yb+4,(x2-x1)/2+30,16,'#2b1d1a',`${N} opacity=".14"`);
 if(x2<800)s+=P(`M${x2} ${yt}L${f1(x2+s2)} ${yk}L${f1(x2+s2)} ${yb-d}L${x2} ${yb}Z`,dk(c,.25));
 if(x1>800)s+=P(`M${x1} ${yt}L${f1(x1+s1)} ${yk}L${f1(x1+s1)} ${yb-d}L${x1} ${yb}Z`,dk(c,.25));
 s+=R(x1,yt,x2-x1,h,c,4);
 if(kick)s+=R(x1+10,yb-22,x2-x1-20,22,dk(c,.32),3,N);
 s+=P(`M${x1-10} ${yt+4}L${x2+10} ${yt+4}L${f1(x2+10+s2)} ${yk}L${f1(x1-10+s1)} ${yk}Z`,ct);
 s+=P(`M${f1(x1+s1)} ${yk+6}L${f1(x2+s2)} ${yk+6}`,'none',`style="fill:none;stroke:#fff;stroke-width:4;opacity:.35"`);
 s+=R(x1-12,yt-2,x2-x1+24,14,dk(ct,.2),4);
 return s;
}
const fgPiece=(x1,x2,yb,h,d,svg)=>({x1:x1-12,x2:x2+12,yb,yt:yb-h,d,svg});

/* Café: Theke mit Glasvitrine und Kasse */
FG.theke=[(()=>{const x1=560,x2=1450,yb=800,h=230,d=34,yt=yb-h,yk=yt-d,ym=yt-d*.45;
 let s=counter3d({x1,x2,yb,h,d,c:'#c96f3b',ct:'#8a4b2a'});
 s+=R(x1+16,yt+24,x2-x1-32,10,'#e8a06a',0,N)+Array.from({length:9},(_,k)=>R(x1+22+k*97,yt+52,84,44,['#e05a47','#f2b33d','#5e9a89','#e8743b','#3d7a8c'][k%5],6)).join('')
  +Array.from({length:8},(_,k)=>CL(`M${x1+120+k*97} ${yt+112}V${yb-30}`,'#a85a2e',3)).join('');
 s+=OB('Kuchenvitrine',R(600,ym-128,430,128,'#d6eef6',12,'fill-opacity=".5"')+R(612,ym-66,406,8,'#9aa3ad',2,N)+R(600,ym-128,430,128,'none',12)+P(`M630 ${ym-116}l40 0l-60 100l-10 0Z`,'#fff',`${N} opacity=".4"`),{t:'s',c:1,z:[[600,1030,ym-128,60],[612,1018,ym-64,58],[612,1018,ym-3,58]]})
  +[640,720,800,880,960].map((x,k)=>OB('Törtchen',E(x+20,ym-70,30,9,'#e8b86d')+E(x+20,ym-76,22,6,['#e05a47','#f49ac1','#8a4b2a','#f2d15c','#8cc96b'][k]))).join('')
  +[660,760,860,960].map((x,k)=>OB('Gebäckteller',E(x,ym-10,34,9,'#fff8ec')+(k%2?P(`M${x-24} ${ym-12}q24 -40 48 0Z`,'#d08c4a'):E(x,ym-26,26,16,'#e0a35a')))).join('');
 s+=OB('Kasse',R(1230,ym-86,140,70,'#4b5a66',10)+R(1244,ym-76,70,30,'#9fe6c0',4)+R(1330,ym-78,28,48,'#e05a47',4)+R(1250,ym-16,110,12,'#3b3f46',3))
  +dJar(1120,ym,'#f2b33d',60)+dMug(1410,ym,'#5ec7c2');
 return fgPiece(x1,x2,yb,h,d,s)})()];

/* Krankenhaus: Empfangstresen */
FG.empfang=[(()=>{const x1=200,x2=880,yb=790,h=240,d=36,yt=yb-h,yk=yt-d,ym=yt-d*.5;
 let s=counter3d({x1,x2,yb,h,d,c:'#f7f2e8',ct:'#7fc3b4'});
 s+=R(x1,yt+30,x2-x1,18,'#bfe3dc',0,N)+R(x1,yt+30,x2-x1,18,'none')+C(540,yt+130,40,'#fff')+R(530,yt+104,20,52,'#e05a47',3,N)+R(514,yt+120,52,20,'#e05a47',3,N)
  +[[300,'#e8f3f1'],[780,'#e8f3f1']].map(([x,c])=>R(x-60,yt+70,120,110,c,8)).join('');
 s+=OB('Computer',R(270,yk-66,130,80,'#2a3a5a',8)+R(282,yk-56,106,58,'#5fe0ff',4,`${N} opacity=".55"`)+CL(`M296 ${yk-30}h20l8 -14l10 26l8 -12h40`,'#fff',3)+R(326,yk+14,18,10,'#9aa3ad')+E(335,yk+26,34,6,'#9aa3ad'))
  +OB('Tastatur',P(`M420 ${ym+4}L520 ${ym+4}L514 ${ym-10}L426 ${ym-10}Z`,'#e6e9ec'))
  +OB('Klingel',E(640,ym+2,24,7,'#c9a14a')+P(`M618 ${ym}q22 -34 44 0Z`,'#f2b33d')+C(640,ym-36,5,'#c9a14a'))
  +dPlantS(820,ym+4,'#fff',.36)+OB('Zettel',R(560,ym-30,46,34,'#fff8ec',3)+CL(`M566 ${ym-20}h34M566 ${ym-10}h26`,'#9aa3ad',3));
 return fgPiece(x1,x2,yb,h,d,s)})()];

/* Schule: Essensausgabe in der Mensa */
FG.mensa=[(()=>{const x1=170,x2=1430,yb=770,h=210,d=46,yt=yb-h,yk=yt-d;
 let s=counter3d({x1,x2,yb,h,d,c:'#cfd6dd',ct:'#aab3bb'});
 s+=Array.from({length:7},(_,k)=>R(x1+20+k*178,yt+30,160,h-70,'#dde3e8',8)+CL(`M${x1+70+k*178} ${yt+60}h60`,'#9aa3ad',6)).join('');
 s+=[[300,'#f2d15c'],[520,'#e05a47'],[740,'#8cc96b'],[960,'#f2a65a'],[1180,'#c46a3b']].map(([x,c])=>{const sh=fgS(x,d*.5);return OB('Warmhalteschale',P(`M${x-80} ${yt-6}L${x+80} ${yt-6}L${f1(x+74+sh)} ${yk+10}L${f1(x-74+sh)} ${yk+10}Z`,'#7a8590')+E(x+sh/2,yt-16,62,9,c,N)+E(x+sh/2-20,yt-18,10,5,lt(c,.3),N))}).join('');
 s+=OB('Glasscheibe',[x1+30,560,960,x2-30].map(x=>R(x-4,yk-120,8,126,'#9aa3ad',2)).join('')+P(`M${x1+30} ${yk-120}H${x2-30}V${yk-60}H${x1+30}Z`,'#d6eef6','fill-opacity=".45"')+P(`M${x1+60} ${yk-110}l40 0l-30 40l-40 0Z`,'#fff',`${N} opacity=".5"`));
 s+=OB('Tabletts',[0,1,2,3].map(k=>R(1290,yk+8-k*12,110,11,'#e05a47',3)).join(''))+dBowl(1350,yk-40,'#fff8ec');
 return fgPiece(x1,x2,yb,h,d,s)})()];

/* Schule: Lehrerpult */
FG.klasse=[(()=>{const x1=170,x2=560,yb=810,h=190,d=36,yt=yb-h,ym=yt-d*.5;
 let s=counter3d({x1,x2,yb,h,d,c:'#a5683f',ct:'#c08a52',kick:false});
 s+=R(x1+24,yt+30,x2-x1-48,h-56,'#b97a4c',8)+R(x1+24,yt+30,x2-x1-48,h-56,'none',8)+C((x1+x2)/2,yt+90,24,'#f2d15c')+P(STAR((x1+x2)/2,yt+90,16),'#fff',N);
 s+=OB('Bücher',books(220,ym+2,3,2))+OB('Apfel',C(400,ym-22,22,'#e05a47')+R(398,ym-50,4,12,'#6b4128')+P(`M402 ${ym-46}q14 -12 22 -2q-12 8 -22 2Z`,'#8cc96b'))+OB('Stiftebecher',R(470,ym-46,40,46,'#4fa3e0',6)+CL(`M480 ${ym-46}l-6 -26M492 ${ym-46}l4 -30M502 ${ym-46}l10 -22`,'#e8743b',5));
 return fgPiece(x1,x2,yb,h,d,s)})()];

/* Tierladen: Ladentheke mit Kasse */
FG.tierladen=[(()=>{const x1=1000,x2=1430,yb=790,h=210,d=34,yt=yb-h,ym=yt-d*.5;
 let s=counter3d({x1,x2,yb,h,d,c:'#5e9a6a',ct:'#d9b58a'});
 s+=R(x1+20,yt+30,x2-x1-40,h-70,'#73b27a',8)+`<g transform="translate(${(x1+x2)/2} ${yt+100})">${E(0,8,22,17,'#fff8ec',N)+C(-20,-14,9,'#fff8ec',N)+C(-7,-22,9,'#fff8ec',N)+C(8,-22,9,'#fff8ec',N)+C(21,-13,9,'#fff8ec',N)}</g>`;
 s+=OB('Kasse',R(1240,ym-80,130,66,'#4b5a66',10)+R(1254,ym-70,64,28,'#9fe6c0',4)+R(1328,ym-72,30,44,'#e8743b',4)+R(1250,ym-14,110,12,'#3b3f46',3))
  +dJar(1080,ym,'#e8b07c',64)+[0,1,2].map(k=>OB('Leckerli',E(1150+k*22,ym-6-(k%2)*8,12,7,'#c08a52'))).join('')+dBowl(1180,ym,'#e05a47');
 return fgPiece(x1,x2,yb,h,d,s)})()];

/* Etagen-Vorschau mit Theken */
function floorPic(key){return floorBg(key,1)+floorOf(key).rooms.map((r,k)=>(FG[r]||[]).map(p=>p.wand||p.door||grundIn(r,FGN[r]||'Theke',1)?`<g transform="translate(${k*1600} 0)">${(p.back||'')+schlichtBild(p.dyn?p.dyn():p.svg,r,{})}</g>`:'').join('')).join('')}

/* ---------- Mauerstücke, Bällebad und Geländer ---------- */
/* Theke, die an der rechten Seitenwand hängt und bis xi in den Raum ragt */
function wingR(xi,yb,h,d,c,ct){
 const yt=yb-h,xw=f1(1600-pX(BXC,yb)),xwb=f1(1600-pX(BXC,yb-d)),si=f1(fgS(xi,d));
 return E((xi+xw)/2,yb+4,(xw-xi)/2+20,14,'#2b1d1a',`${N} opacity=".14"`)
  +P(`M${xi} ${yt}L${xi+si} ${yt-d}L${xi+si} ${yb-d}L${xi} ${yb}Z`,dk(c,.25))
  +P(`M${xi} ${yt}H${xw}V${yb}H${xi}Z`,c)
  +P(`M${xi-10} ${yt+4}L${xw} ${yt+4}L${xwb} ${yt-d}L${f1(xi-10+si)} ${yt-d}Z`,ct)
  +P(`M${xi-12} ${yt-2}H${xw}V${yt+12}H${xi-12}Z`,dk(ct,.2));
}
FG.kueche=[(()=>{const xi=1170,yb=950,h=196,d=42,yt=yb-h,xw=1600-pX(BXC,yb),ym=yt-d*.5;
 let s=wingR(xi,yb,h,d,'#8cc3b2','#c99a6a');
 s+=[0,1,2].map(k=>R(xi+22+k*124,yt+34,106,h-58,'#fff8ec',8)+R(xi+64+k*124,yt+50,22,7,'#c9a97a',3)).join('')+R(xi,yb-16,f1(xw-xi),16,'#6fa898',0,N);
 s+=dBowl(1260,ym+2,'#fff8ec')+dMug(1350,ym,'#e05a47')+dMug(1400,ym+4,'#4fa3e0')
  +OB('Blumenvase',R(1196,ym-40,30,40,'#4fa3e0',8)+[[-14,-62,'#f49ac1'],[0,-74,'#f2d15c'],[14,-60,'#e05a47']].map(([dx,dy,c])=>CL(`M1211 ${ym-38}L${1211+dx*.6} ${ym+dy+8}`,'#4f9a6a',3)+C(1211+dx,ym+dy,9,c)).join(''));
 return fgPiece(xi,xw,yb,h,d,s)})()];

/* Bällebad: hinterer Teil gehört zum Raum, vorderer Teil verdeckt, wer drinsitzt */
const PIT={x1:960,x2:1430,yb:930,h:130,d:84};
const pitBalls=(t1,t2,n,seed)=>{const{x1,x2,yb,h,d}=PIT,yt=yb-h;let r=0,s='';const rn=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const L=[];for(let k=0;k<n;k++){const t=t1+(t2-t1)*rn(),u=.03+.94*rn(),x=x1+(x2-x1)*u+fgS(x1+(x2-x1)*u,d*t),y=yt+16-d*t+rn()*6;L.push([x,y,15+rn()*5,['#e05a47','#4fa3e0','#f2d15c','#8cc96b','#f49ac1','#f2a65a'][k%6]])}
 L.sort((a,b)=>a[1]-b[1]);return L.map(([x,y,rr,c])=>C(f1(x),f1(y),f1(rr),c)+C(f1(x-rr*.35),f1(y-rr*.35),f1(rr*.3),'#fff',HL)).join('')};
const pitBack=()=>{const{x1,x2,yb,h,d}=PIT,yt=yb-h,s1=f1(fgS(x1,d)),s2=f1(fgS(x2,d));
 return P(`M${x1+s1} ${yt-d}H${x2+s2}V${yt-d+30}H${x1+s1}Z`,'#4fa3e0')+P(`M${x2} ${yt}L${x2+s2} ${yt-d}V${yt-d+30}L${x2} ${yt+30}Z`,'#3d8ad0')
  +P(`M${x1+s1-6} ${yt-d-8}H${x2+s2+6}V${yt-d+6}H${x1+s1-6}Z`,'#fff8ec')+P(`M${x2+6} ${yt-6}L${x2+s2+6} ${yt-d-8}V${yt-d+6}L${x2+6} ${yt+8}Z`,'#fff8ec')
  +pitBalls(.5,1,46,5)};
FG.spielzimmer=[(()=>{const{x1,x2,yb,h,d}=PIT,yt=yb-h,s1=f1(fgS(x1,d));
 let s=E((x1+x2)/2,yb+4,(x2-x1)/2+26,16,'#2b1d1a',`${N} opacity=".14"`)+pitBalls(0,.55,48,9)
  +P(`M${x1} ${yt}L${x1+s1} ${yt-d}V${yb-d}L${x1} ${yb}Z`,'#d94f3d')
  +R(x1,yt,x2-x1,h,'#e05a47',4)+[0,1,2,3].map(k=>R(x1+14+k*((x2-x1-28)/4),yt+24,(x2-x1-28)/4-10,h-40,['#4fa3e0','#f2d15c','#8cc96b','#f49ac1'][k],14)+C(x1+14+k*((x2-x1-28)/4)+((x2-x1-28)/4-10)/2,yt+24+(h-40)/2,14,'#fff',`${N} opacity=".5"`)).join('')
  +P(`M${x1-6} ${yt+8}L${x1+s1-6} ${yt-d+6}V${yt-d-8}L${x1-6} ${yt-6}Z`,'#fff8ec')+R(x1-10,yt-10,x2-x1+20,22,'#fff8ec',11);
 return Object.assign(fgPiece(x1,x2,yb,h,d,s),{top:false,back:pitBack(),pit:1})})()];

/* Geländer vorn auf den Dachterrassen */
const railFront=(c,glass)=>{const yb=962,h=118,yt=yb-h,x1=26,x2=1574;
 let s=glass?R(x1,yt+14,x2-x1,h-14,'#d6f1fa',0,`${N} fill-opacity=".3"`)+Array.from({length:8},(_,k)=>CL(`M${x1+80+k*196} ${yb-20}l50 -70M${x1+104+k*196} ${yb-16}l24 -34`,'#fff',3)).join('')
  :Array.from({length:52},(_,k)=>R(x1+16+k*30,yt+16,7,h-20,c,2)).join('');
 s+=Array.from({length:9},(_,k)=>R(x1+k*((x2-x1-14)/8),yt-2,14,h+2,dk(c,.12),3)).join('')
  +P(`M${x1} ${yt+2}H${x2}L${x2-4} ${yt-12}H${x1+4}Z`,lt(c,.25))+R(x1-4,yt-2,x2-x1+8,14,c,6)+R(x1,yb-10,x2-x1,8,dk(c,.12),2);
 return [Object.assign(fgPiece(x1,x2,yb,h,12,s),{top:false})]};
const fenceFront=()=>{const yb=962,h=96,yt=yb-h,x1=26,x2=1574;
 let s=R(x1,yt+22,x2-x1,14,'#c99a6a',3)+R(x1,yt+62,x2-x1,14,'#c99a6a',3)
  +Array.from({length:30},(_,k)=>P(`M${x1+10+k*52} ${yb}V${yt+8}l13 -14l13 14V${yb}Z`,'#fff8ec')).join('');
 return [Object.assign(fgPiece(x1,x2,yb,h,8,s),{top:false})]};
FG.terrasse=railFront('#f7f2e8',true);
FG.dachcafe=railFront('#2f6f65',true);
FG.sternwarte=railFront('#5a6a9a',false);
FG.hundewiese=fenceFront();
for(const k of['terrasse','dachcafe','sternwarte','hundewiese'])FG[k].forEach(p=>p.wand=1);
_ob=0;
