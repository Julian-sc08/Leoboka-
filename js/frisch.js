/* Frisch gezeichnet: jeden Tag fünf neue Sachen (js/neu/tage-JJJJ-MM.js) und jeden Montag ein neues Haus (js/neu/haus-JJJJ-MM-TT.js).
   Wie man neue Sachen und Häuser anlegt, steht in werkzeug/ANLEITUNG.md.
   Fehlt ein Tag oder eine Woche, springen tagware.js und wochenhaus.js mit ihren fertigen Entwürfen ein.
   WICHTIG: Was einmal im Spiel war, nie löschen, umbenennen oder umsortieren. Es steht in Spielständen. */
const Frisch=(()=>{
const T0=Date.UTC(2026,11,28),tage={},wochen={},dazu={},raum={};
const nr=d=>{const[j,m,t]=d.split('-').map(Number);return Math.round((Date.UTC(j,m-1,t)-T0)/864e5)},zahl=d=>d.replace(/-/g,'');
/* Eine Sache anlegen: {name, fam, w, h, bild:()=>svg, seat, sf, fx, noSh, flat, hang} */
function sache(id,o){
 const b=ITEM[FAM[o.fam].ids[0]],{name,fam,w,h,bild,seat,fx,...rest}=o,it={id,name,cat:b.cat,price:0,w,h,fam,flat:b.flat,hang:b.hang,tag:1,noShop:1,...rest};
 let s;Object.defineProperty(it,'svg',{enumerable:true,get(){return s??=bild()}});
 ITEM[id]=it;if(seat)SEAT[id]=seat;if(fx)FX.B[id]=fx;return id;
}
/* Fünf Sachen für einen Tag */
function tag(datum,name,liste){const n=nr(datum);tage[n]={n,datum,name,ids:liste.map((o,k)=>sache('ta_neu_'+zahl(datum)+'_'+(k+1),o))}}
/* Ein Haus für die Woche, die am Montag 'datum' beginnt */
function haus(datum,o){
 const z=zahl(datum),id='wh_neu_'+z,M={};Object.entries(o.moebel||{}).forEach(([k,v],i)=>M['$'+k]=sache('ta_wh_'+z+'_'+(i+1),v));dazu[id]=Object.values(M);
 const b={id,name:o.name,plot:1,woche:1,frisch:1,hochhaus:!!o.hochhaus,price:0,wall:o.wand,roof:o.dach,floors:o.etagen.map(e=>({id:e.id,key:id+':'+e.id,name:e.name,rooms:e.raeume.map((_,i)=>id+'_'+e.id+i)}))};
 o.etagen.forEach((e,j)=>{const key=b.floors[j].key;e.raeume.forEach((r,i)=>{const q=b.floors[j].rooms[i];RM[q]=r.bild;raum[q]=r.name;ROOMF[q]={key,k:i};PROPS[q]??=[]});
  DEF[key]=e.raeume.flatMap((r,i)=>(r.sachen||[]).map(([k,n,x,...q])=>[k,M[n]||n,x+i*1600,...q]))});
 const w=o.breite,dx=w/2+(o.tuer||0);WLM[id]={id,x:16000,w,dx,door:[16000+dx,540],cx:16000+w/2};WDRAW[id]=(l,own)=>o.fassade(l,!!own);BMAP[id]=b;wochen[nr(datum)/7]=id;
}
/* Fenster mit eigener Form, das man im Spiel umgestalten kann.
   form: 0 klassisch, 1 Sprossen, 2 Rundbogen, 3 Bullauge, 4 modern, 5 mit Läden, 6 Herz, 7 Spitzbogen */
const fenster=(x,y,w,h,rahmen,form=0,aussicht='tag',vorhang='')=>{_rw.wins=(_rw.wins||[]).concat([[x,y,w,h,aussicht,FIXX.r?FIXX.r+':fenster'+(FIXX.n.fenster||0):'','',form]]);return fixSlot('fenster',st=>FEN.art(st||form,x,y,w,h,rahmen,aussicht,vorhang),[x-75,y-45,w+150,h+95],{curt:vorhang})};
/* Lampe zum An- und Ausschalten: Licht um den Punkt x,y mit Radius r */
const licht=(x,y,r)=>({k:'tog',def:true,snd:'on',back:(o,on)=>on?FX.T.glow(x,y,r):''});
return{tage,wochen,dazu,raum,nr,tag,haus,fenster,licht,D_:'#3b2622'}})();
