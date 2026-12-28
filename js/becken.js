/* Waschbecken: jedes hat einen Unterschrank mit zwei Türen (auf und zu, Sachen hineinlegen).
   Tippt man oben auf den Hahn, läuft kurz das Wasser. */
const Becken=(()=>{
 const LAUF=new WeakMap();let ty=0;
 const kn=(x,y,c)=>C(-x,y,4.500,c)+C(x,y,4.500,c);
 /* Unterschrank: halbe Breite x, oben y */
 const schrank=(x,y,c,d,k='#e8b93a',deko='')=>R(-x,y,2*x,-y-4,c,7)+R(-x+7,y+10,x-9,-y-22,d,5)+R(2,y+10,x-9,-y-22,d,5)+deko+kn(9,y/2,k);
 const rohr=t=>()=>CL(`M0 ${t}V${t+26}q0 18 18 18h26`,'#9aa3ad',9)+CL(`M0 ${t}V${t+26}q0 18 18 18h26`,'#cfd6dd',4);
 const tuch=()=>R(-46,-30,46,14,'#fff',5)+R(-44,-44,46,14,'#8fd0f5',5);
 const FUSS=/^<rect x="-14" y="-112"[^>]*><ellipse cx="0" cy="-4"[^>]*>/;
 /* Kennung: [halbe Breite, oben, neues Bild, Wasser [x, von, Länge], Inhalt] */
 const L_={
  waschbecken:[62,-106,s=>schrank(62,-106,'#dfe8ec','#fff','#9aa3ad')+s.replace(FUSS,''),[[14,-184,28]]],
  becken_rosa:[62,-106,s=>schrank(62,-106,'#f7a1b8','#fcd3de','#fff')+s.replace(FUSS,''),[[14,-184,28]]],
  becken_schrank:[86,-110,null,[[14,-184,28]]],
  waschbecken_d1:[60,-102,s=>s.replace(/<rect x="-72" y="-34"[^>]*><rect x="-40"[^>]*><rect x="-37"[^>]*>/,schrank(60,-102,'#b97c4e','#d9a273','#ffd23f')),[[24,-142,2]],tuch],
  waschbecken_d2:[56,-92,s=>schrank(56,-92,'#8cc96b','#b5e09a','#ffd23f',[-29,29].map(x=>P(`M${x} -24q-14 -8 -9 -24q15 6 9 24ZM${x} -24q14 -8 9 -24q-15 6 -9 24Z`,'#6fae55')).join(''))+s.replace(/^<rect[^>]*><path[^>]*>/,''),[[28,-152,32]]],
  waschbecken_d3:[124,-108,null,[[-56,-154,28],[68,-154,28]]],
  waschbecken_d4:[40,-80,s=>s.replace(/<path d="M-14 -80V0M14 -80V0"[^>]*>/,CL('M-22 -76V-4M22 -76V-4','#7a4526',3)+L('M0 -78V-2',3.500)+kn(8,-40,'#ffd23f')),[[12,-154,28]]],
  waschbecken_d5:[58,-84,s=>schrank(58,-84,'#4f8fc4','#8cc6ee','#fff')+`<g transform="translate(0 -36)">${s.replace(/^<rect[^>]*>/,'')}</g>`,[[-34,-168,30],[14,-168,30]]],
  waschbecken_d6:[56,-98,s=>schrank(56,-98,'#cfd6dd','#eef2f5','#ff8fa3')+`<g transform="translate(0 -30)">${s.replace(/<rect x="-7" y="-66"[^>]*><path d="M0 -30q[^>]*><path d="M0 -30q[^>]*>/,'')}</g>`,[[-2,-182,30]]],
  waschbecken_d7:[64,-112,null,[[4,-156,28]]]};
 for(const id in L_){const it=ITEM[id];if(!it)continue;const[x,y,neu,w,deco]=L_[id];if(neu)it.svg=neu(it.svg);if(id==='waschbecken_d6')it.h=206;it.svgL=it.svg;
  const m=id==='waschbecken_d4'?0:4,h=y===-80?80:id==='becken_schrank'||id==='waschbecken_d7'?-y-2-(id==='waschbecken_d7'?2:0):id==='waschbecken_d3'?100:-y-4,t=Math.max(y+4,-98);
  const dr={becken_schrank:[-76,-100,74,86],waschbecken_d3:[-118,-98,112,82],waschbecken_d7:[-56,-98,54,84],waschbecken_d4:[-40,-80,80,80]}[id]||[-x+7,y+10,x-9,-y-22];
  OPN.make(id,{body:id==='waschbecken_d1'?[-60,-102,120,98]:[-x,y,2*x,h],doorC:dr,doors:[[-x+2,t,0,-m-2,-1],[0,t,x-2,-m-2,1]],inner:[-x+5,t+2,x-5,-m-4],di:24,
   inR:[-x+6,x-6,t+4,-m-4],shelves:[[-m-10,-x+12,x-12]],deco:deco||rohr(t+2)});
  const B=FX.B[id];if(B)B.front=o=>(LAUF.get(o)||0)>Date.now()?w.map(([a,b,l])=>[-3,3].map(k=>`<path class="fxc" d="M${a+k} ${b}v${l}" style="fill:none;stroke:#6fbfe6;stroke-width:5;stroke-dasharray:12 8;stroke-linecap:round"/>`).join('')+FX.T.bubbles(a,b+l,42,3,20)).join(''):''}
 addEventListener('load',()=>svg.addEventListener('pointerdown',e=>{ty=pt(e).y},true));
 /* oben auf den Hahn getippt? */
 function hahn(o){if(!L_[o.r]||!(ty<o.y+(L_[o.r][1]-12)*o.s))return 0;LAUF.set(o,Date.now()+2600);FX.sound('wasser');setTimeout(()=>{if(!drag&&!inW&&SLOT!=null&&!PD)renderObjs()},2650);return 1}
 return{hahn}
})();
