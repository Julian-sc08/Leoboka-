/* Wanduhren gehen richtig: echte Uhrzeit, der Mittelpunkt kommt aus dem Bild jeder Uhr */
const Uhr=(()=>{
 const z=(n,k,x,y,l,w,c)=>`<g class="uz" data-z="${k}" data-m="${x} ${y}" transform="rotate(${n} ${x} ${y})">${CL(`M${x} ${y+(k==='s'?l*.16:0)}V${f1(y-l)}`,c,w)}</g>`;
 const RE=/<path d="M(-?[\d.]+) (-?[\d.]+)V(-?[\d.]+)M\1 \2[Ll]-?[\d.]+ -?[\d.]+"[^>]*>/;
 FAM.uhr.ids.forEach(id=>{const it=ITEM[id],neu=s=>s&&s.replace(RE,(_,X,Y,V)=>{const x=+X,y=+Y,l=y-V;return z(305,'h',x,y,l*.66,l>24?5.500:4,'#3b2622')+z(60,'m',x,y,l,l>24?4:3,'#3b2622')+z(180,'s',x,y,l*1.080,2,'#e05a47')+C(x,y,l>24?4:3,'#e05a47',N)}).replace('<text class="n"','<text class="n uzd"');
  it.svg=neu(it.svg);if(it.svgL)it.svgL=neu(it.svgL)});
 function stell(){const L=document.querySelectorAll('.uz,.uzd');if(!L.length)return;const d=new Date(),s=d.getSeconds(),m=d.getMinutes()+s/60,h=d.getHours()%12+m/60;
  L.forEach(e=>{if(e.dataset.z){const t=`rotate(${(e.dataset.z==='h'?h*30:e.dataset.z==='m'?m*6:s*6).toFixed(1)} ${e.dataset.m})`;if(e.getAttribute('transform')!==t)e.setAttribute('transform',t)}
   else{const t=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');if(e.textContent!==t)e.textContent=t}})}
 addEventListener('load',()=>setInterval(()=>{if(!document.hidden)stell()},1000));
 return{stell}
})();
