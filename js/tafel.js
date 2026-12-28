/* Tafeln: Antippen öffnet die Tafel groß, dann kann man mit Kreide (oder auf dem Whiteboard mit Stiften) darauf malen.
   Gespeichert pro Tafel in S.tafel[id] = {w: 1 wenn das Alte weggewischt ist, v: Zähler, s: [[Farbe, Breite, "x,y x,y …"], …]}.
   Die Punkte sind so umgerechnet, dass jede Tafel 820 breit ist. So sieht Kreide auf kleinen und großen Tafeln gleich aus. */
const TAFP={},TNW=820;
const CHALK=[['#f7f4ea','Weiß'],['#f7e08a','Gelb'],['#ff9fb8','Rosa'],['#8fd0f5','Blau'],['#a6e39a','Grün'],['#ffb36b','Orange'],['#c9a8f2','Lila']];
const MARK=[['#3b3f46','Schwarz'],['#e05a47','Rot'],['#ff6f91','Pink'],['#3d7ab8','Blau'],['#4f9a6a','Grün'],['#f2a65a','Orange'],['#9b7ad8','Lila']];
const tafLight=bg=>{const c=String(bg).replace('#','');if(c.length<6)return false;return parseInt(c.slice(0,2),16)+parseInt(c.slice(2,4),16)+parseInt(c.slice(4,6),16)>480};
const tafPal=bg=>tafLight(bg)?MARK:CHALK;
const tafSt=id=>(typeof S!=='undefined'&&S&&S.tafel||{})[id]||null;
const tafRectFill=(svg,x,y,w,h)=>{const m=String(svg).match(new RegExp(`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="[^"]*" fill="(#[0-9a-fA-F]{6})"`));return m&&m[1]};
/* Striche einer Tafel als SVG (x,y = linke obere Ecke, w = Breite der Tafel) */
function tafStrokes(st,x,y,w,bg){
 if(!st||!st.s||!st.s.length)return'';const pal=tafPal(bg);
 return`<g${tafLight(bg)?'':' filter="url(#chalkF)"'} transform="translate(${x} ${y}) scale(${+(w/TNW).toFixed(5)})">${st.s.map(([c,sw,pts])=>`<path d="M${pts.replace(/ /g,'L')}" style="fill:none;stroke:${c<0?bg:(pal[c]||pal[0])[0]};stroke-width:${sw};stroke-linecap:round;stroke-linejoin:round;opacity:${c<0?1:.93}"/>`).join('')}</g>`;
}
/* Platz für eine Tafel im Raum; def malt, was am Anfang darauf steht */
function tafelSlot(x,y,w,h,bg,def){
 const inner=st=>R(x,y,w,h,bg,4,N)+(st&&st.w?'':def())+tafStrokes(st,x,y,w,bg);
 if(typeof FIXX==='undefined'||!FIXX.r)return inner(null);
 const n=FIXX.n.tafel=(FIXX.n.tafel||0)+1,id=FIXX.r+':tafel'+(n-1);
 TAFP[id]={x,y,w,h,bg,def};
 return`<g class="tfl" data-t="${id}">${inner(tafSt(id))}</g>`;
}
const tafSig=rooms=>{const T=typeof S!=='undefined'&&S&&S.tafel||{};return Object.keys(T).filter(k=>rooms.includes(k.split(':')[0])).sort().map(k=>k+'='+(T[k].v||0)).join(',')};

/* Tafeln zum Hinstellen (Sachen mit it.board): die Striche gehören zur Sache */
['tafel','tafel_schwarz','tafel_weiss'].concat(Object.keys(ITEM).filter(k=>k.startsWith('tafel_'))).forEach(id=>{if(ITEM[id])ITEM[id].board=[-86,-230,172,120]});
const tafObjBg=o=>{const it=ITEM[o.r],[x,y,w,h]=it.board;if(it.bbg)return it.bbg;return tafRectFill(it.svg,x,y,w,h)||'#2f6f65'};
function openTafelObj(i){
 const o=scene()[i],it=o&&ITEM[o.r];if(!it||!it.board)return false;
 const[x,y,w,h]=it.board,id='o:'+oid(o),look=itemSvg(o);
 TAFP[id]={x,y,w,h,bg:tafObjBg(o),def:()=>look,obj:1};openTafel(id);return true;
}
function tafObjSvg(o,it){
 const st=o.id&&tafSt('o:'+o.id);if(!st)return'';const[x,y,w,h]=it.board,bg=tafObjBg(o);
 return`<g transform="scale(${o.f<0?-1:1} 1)" pointer-events="none">${st.w?R(x,y,w,h,bg,3,N):''}${tafStrokes(st,x,y,w,bg)}</g>`;
}

/* ---------- Die große Tafel zum Malen ---------- */
const TAF={id:null,col:0,wide:0,sponge:false,cur:null,pts:null};
const TMAXP=7000;
function openTafel(id){
 const P=TAFP[id];if(!P)return;
 if(sel>=0)deselect();if(pMode)closePanel();closeMenu();
 tafInit();TAF.id=id;TAF.sponge=false;TAF.cur=null;
 S.tafel=S.tafel||{};
 const M=P.w*.032,sv=$('tsvg');
 sv.setAttribute('viewBox',`${P.x-M} ${P.y-M} ${P.w+2*M} ${P.h+2*M}`);
 sv.style.aspectRatio=`${P.w+2*M} / ${P.h+2*M}`;
 $('tframe').innerHTML=R(P.x-M,P.y-M,P.w+2*M,P.h+2*M,'#8a5a3b',M*.7,N)+R(P.x-M*.7,P.y-M*.7,P.w+M*1.4,P.h+M*1.4,'#a5683f',M*.5,N);
 tafDraw();tafTools();
 $('tafel').hidden=false;GAME.classList.add('tafon');snd('pop');
 tafMsg(S.flags.tafelHint?'':(tafLight(P.bg)?'Mal mit dem Finger! Mit dem Schwamm kannst du wegwischen.':'Mal mit dem Finger wie mit Kreide! Mit dem Schwamm kannst du wegwischen.'));S.flags.tafelHint=1;
}
let tafMT=0;
function tafMsg(t){const m=$('tmsg');clearTimeout(tafMT);m.textContent=t;m.classList.toggle('on',!!t);if(t)tafMT=setTimeout(()=>m.classList.remove('on'),3600)}
function tafDraw(){
 const P=TAFP[TAF.id],st=tafSt(TAF.id);
 $('tbg').innerHTML=R(P.x,P.y,P.w,P.h,P.bg,4,N)+(st&&st.w?'':P.def());
 $('tlines').innerHTML=tafStrokes(st,P.x,P.y,P.w,P.bg);
}
function tafTools(){
 const P=TAFP[TAF.id],lgt=tafLight(P.bg);
 $('tlive').setAttribute('filter',lgt?'none':'url(#chalkF)');
 $('tcols').innerHTML=tafPal(P.bg).map(([c,n],k)=>`<button class="tchalk${lgt?' pen':''}${!TAF.sponge&&TAF.col===k?' on':''}" data-tc="${k}" aria-label="${lgt?'Stift':'Kreide'} ${n}" style="--c:${c}"><i></i></button>`).join('')
  +`<button class="tsponge${TAF.sponge?' on':''}" data-tsp="1" aria-label="Schwamm"><i></i></button>`
  +`<button class="twide" data-tw="1" aria-label="${TAF.wide?'Dick':'Dünn'}, tippen zum Wechseln"><i style="--w:${TAF.wide?16:7}px"></i></button>`;
}
function tafChange(f){const id=TAF.id,st=S.tafel[id]||(S.tafel[id]={w:0,v:0,s:[]});f(st);st.v=(st.v||0)+1;tafDraw()}
function closeTafel(){
 if(!TAF.id)return;TAF.id=null;TAF.cur=null;$('tlive').innerHTML='';
 $('tafel').hidden=true;GAME.classList.remove('tafon');
 drawBg();renderObjs();save();snd('pop');
}
/* fast gerade Stücke weglassen, damit der Spielstand klein bleibt */
function tafThin(p){
 if(p.length<3)return p;const out=[p[0]];
 for(let k=1;k<p.length-1;k++){const a=out[out.length-1],b=p[k],c=p[k+1],dx=c[0]-a[0],dy=c[1]-a[1],L=Math.hypot(dx,dy)||1;
  if(Math.abs((b[0]-a[0])*dy-(b[1]-a[1])*dx)/L>1.1||Math.hypot(b[0]-a[0],b[1]-a[1])>60)out.push(b)}
 out.push(p[p.length-1]);return out;
}
function tafInit(){
 if(tafInit.done)return;tafInit.done=1;
 const sv=$('tsvg');
 const at=e=>{const P=TAFP[TAF.id],m=sv.getScreenCTM().inverse(),p=new DOMPoint(e.clientX,e.clientY).matrixTransform(m),k=TNW/P.w;
  return[Math.round(Math.max(-6,Math.min(TNW+6,(p.x-P.x)*k))),Math.round(Math.max(-6,Math.min(P.h*k+6,(p.y-P.y)*k)))]};
 const total=()=>{const st=tafSt(TAF.id);return st?st.s.reduce((a,s)=>a+s[2].split(' ').length,0):0};
 const live=c=>{const P=TAFP[TAF.id],path=document.createElementNS('http://www.w3.org/2000/svg','path');
  path.setAttribute('style',`fill:none;stroke:${c.c<0?P.bg:tafPal(P.bg)[c.c][0]};stroke-width:${c.w};stroke-linecap:round;stroke-linejoin:round;opacity:${c.c<0?1:.93}`);
  $('tlive').appendChild(path);c.path=path};
 const commit=c=>{const pts=tafThin(TAF.pts);if(pts.length===1)pts.push([pts[0][0]+1,pts[0][1]]);
  tafChange(st=>st.s.push([c.c,c.w,pts.map(q=>q.join(',')).join(' ')]))};
 sv.addEventListener('pointerdown',e=>{
  if(!TAF.id||TAF.cur)return;e.preventDefault();
  if(total()>TMAXP){tafMsg('Die Tafel ist ganz voll! Wisch ein bisschen ab.');return}
  const P=TAFP[TAF.id],p=at(e);try{sv.setPointerCapture(e.pointerId)}catch(_){}
  const c={pid:e.pointerId,c:TAF.sponge?-1:TAF.col,w:TAF.sponge?46:TAF.wide?17:8,last:p};
  $('tlive').setAttribute('transform',`translate(${P.x} ${P.y}) scale(${+(P.w/TNW).toFixed(5)})`);
  TAF.cur=c;TAF.pts=[p];live(c);c.path.setAttribute('d',`M${p[0]},${p[1]}L${p[0]+.1},${p[1]}`);
 });
 sv.addEventListener('pointermove',e=>{
  const c=TAF.cur;if(!c||e.pointerId!==c.pid)return;
  const evs=e.getCoalescedEvents?e.getCoalescedEvents():[];
  for(const ev of evs.length?evs:[e]){const p=at(ev);if(Math.hypot(p[0]-c.last[0],p[1]-c.last[1])<4)continue;c.last=p;TAF.pts.push(p)}
  if(TAF.pts.length>=400){const last=TAF.pts[TAF.pts.length-1];commit(c);live(c);TAF.pts=[last]}
  c.path.setAttribute('d','M'+TAF.pts.map(q=>q.join(',')).join('L'));
 });
 const end=e=>{const c=TAF.cur;if(!c||e.pointerId!==c.pid)return;TAF.cur=null;commit(c);$('tlive').innerHTML=''};
 sv.addEventListener('pointerup',end);sv.addEventListener('pointercancel',end);
 $('tafel').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b||!TAF.id)return;
  if(b.dataset.tc){TAF.col=+b.dataset.tc;TAF.sponge=false;tafTools();snd('pop');return}
  if(b.dataset.tsp){TAF.sponge=!TAF.sponge;tafTools();snd('pop');return}
  if(b.dataset.tw){TAF.wide=TAF.wide?0:1;tafTools();snd('pop');return}
  if(b.id==='tUndo'){const st=tafSt(TAF.id);if(st&&st.s.length){tafChange(st=>st.s.pop());snd('pop')}return}
  if(b.id==='tWipe'){tafChange(st=>{st.s=[];st.w=1});FX.sound('shut');return}
  if(b.id==='tReset'){delete S.tafel[TAF.id];tafDraw();snd('swap');return}
  if(b.id==='tDone'){closeTafel();return}
 });
 document.addEventListener('keydown',e=>{if(TAF.id&&e.key==='Escape')closeTafel()});
}
