/* Zeichenhelfer für alle SVG-Bilder in Leo Boka */
const R=(x,y,w,h,f,r=0,a='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${a}/>`;
const C=(x,y,r,f,a='')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${a}/>`;
const E=(x,y,a1,b,f,a='')=>`<ellipse cx="${x}" cy="${y}" rx="${a1}" ry="${b}" fill="${f}" ${a}/>`;
const P=(d,f,a='')=>`<path d="${d}" fill="${f}" ${a}/>`;
const L=(d,w=5)=>`<path d="${d}" fill="none" stroke-width="${w}"/>`;
/* farbige Linie (Farbe bleibt, auch wenn die Umrisslinie per CSS gesetzt ist) */
const CL=(d,c,w=4)=>`<path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
/* dicker runder Strich mit Umriss, z. B. für Arme */
const LIMB=(d,c,w)=>`<path d="${d}" style="fill:none;stroke:#3b2622;stroke-width:${w+9};stroke-linecap:round;stroke-linejoin:round"/><path d="${d}" style="fill:none;stroke:${c};stroke-width:${w};stroke-linecap:round;stroke-linejoin:round"/>`;
const N='class="n"';
const SH=`class="n" opacity=".12"`;            // Schatten-Fläche
const HL=`class="n" opacity=".4"`;             // Glanzlicht
const STAR=(cx,cy,r)=>{let d='';for(let k=0;k<10;k++){const a=-Math.PI/2+k*Math.PI/5,rr=k%2?r*.45:r;d+=(k?'L':'M')+(cx+Math.cos(a)*rr).toFixed(1)+' '+(cy+Math.sin(a)*rr).toFixed(1)}return d+'Z'};
const HEART=(cx,cy,s)=>`M${cx} ${cy+s*.9}C${cx-s*1.4} ${cy} ${cx-s*1.1} ${cy-s*1.1} ${cx} ${cy-s*.45}C${cx+s*1.1} ${cy-s*1.1} ${cx+s*1.4} ${cy} ${cx} ${cy+s*.9}Z`;
const mix=(a,b,t)=>{const p=h=>(h.length===4?'#'+h[1]+h[1]+h[2]+h[2]+h[3]+h[3]:h).slice(0,7).padEnd(7,'0').replace(/^#?/,'#').match(/[0-9a-f]{2}/gi).slice(0,3).map(v=>parseInt(v,16)||0);const A=p(a),B=p(b);return'#'+A.map((v,i)=>Math.round(v+(B[i]-v)*t).toString(16).padStart(2,'0')).join('')};
const dk=(c,t=.22)=>mix(c,'#000000',t),lt=(c,t=.35)=>mix(c,'#ffffff',t);
const starIcon=`<svg class="st" viewBox="-12 -12 24 24"><path d="${STAR(0,0,11)}"/></svg>`;
const lockIcon=`<svg class="lk" viewBox="0 0 14 16"><rect x="1" y="7" width="12" height="8" rx="2" fill="#3b2622"/><path d="M4 7V5a3 3 0 0 1 6 0v2" fill="none" stroke="#3b2622" stroke-width="2"/></svg>`;
const BC=['#e05a47','#3d7a8c','#f2b33d','#5e9a6a','#c46a9b','#e8743b','#6a7fc4'];
const books=(x,y,n,k=0)=>{let s='',cx=x;for(let i=0;i<n;i++){const h=46+((i*37+k*11)%22),w=16+((i*13+k)%8);s+=R(cx,y-h,w,h,BC[(i+k)%BC.length],3)+R(cx+3,y-h+8,w-6,4,'#fff',1,`${N} opacity=".5"`);cx+=w+2}return s};
const petals=(n,cx,cy,d,rx,ry,f)=>Array.from({length:n},(_,k)=>`<ellipse cx="${cx}" cy="${cy-d}" rx="${rx}" ry="${ry}" fill="${f}" transform="rotate(${k*360/n} ${cx} ${cy})"/>`).join('');
const cloud=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${P('M-80 20Q-100 -10 -66 -22Q-60 -60 -18 -50Q10 -80 46 -54Q86 -60 86 -20Q110 0 84 20Z','#fff')}</g>`;
const tree=(x,y,s,c1,c2)=>`<g transform="translate(${x} ${y}) scale(${s})">${R(-14,-90,28,90,'#8a5a3b',6)+C(-40,-110,46,c1)+C(40,-110,46,c1)+C(0,-150,58,c2)+P('M-30 -170Q-10 -196 20 -190Q-6 -180 -22 -160Z','#fff',HL)}</g>`;
const potPlant=(x,y,c='#e8743b')=>P(`M${x} ${y-40}Q${x-46} ${y-70} ${x-30} ${y-118}Q${x-6} ${y-80} ${x} ${y-40}Z`,'#5e9a6a')+P(`M${x} ${y-40}Q${x+44} ${y-66} ${x+34} ${y-112}Q${x+6} ${y-84} ${x} ${y-40}Z`,'#4f8a5c')+P(`M${x} ${y-40}Q${x-8} ${y-100} ${x+6} ${y-132}Q${x+20} ${y-90} ${x} ${y-40}Z`,'#73b27a')+P(`M${x-28} ${y-42}L${x+28} ${y-42}L${x+20} ${y}L${x-20} ${y}Z`,c)+R(x-30,y-46,60,10,dk(c,.12),4);
const lampH=(x,len,c)=>L(`M${x} 0V${len+60}`,3)+P(`M${x-46} ${len+112}L${x+46} ${len+112}L${x+28} ${len+60}L${x-28} ${len+60}Z`,c)+L(`M${x-38} ${len+100}H${x+38}`,2)+E(x,len+114,14,8,'#fff3b0');
