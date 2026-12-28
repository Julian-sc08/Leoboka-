/* Wer steht vor wem? Regeln für große Möbel und Figuren.
   - Große Möbel kleben nie auf anderen Möbeln (jedes wird für sich verschoben).
   - Figuren stehen nur hinter Sachen, über die man drüberschauen kann (Tresen, Herd, Stuhl). Vor allem anderen stehen sie davor. */
const Tiefe=(()=>{
 const GF=new Set('sofa sessel sitzsack stuhl hocker tisch couchtisch schreibtisch bett hochbett nachttisch kommode schrank regal kuehlschrank herd spuele badewanne toilette waschbecken waschmaschine baum klavier standspiegel kleiderstaender schaufensterpuppe schuhregal infusion rollstuhl krankenbett schulbank tafel werkbank leiter katzenbaum zelt lagerfeuer grill campingstuhl liegestuhl parkbank sonnenschirm schaukel wagen truhe pony schneemann staffelei hamsterkaefig waeschekorb'.split(' '));
 const gross=o=>{if(o.k!=='i')return false;const it=ITEM[o.r];if(it.flat||it.hang||Tiere.ist(o))return false;const w=it.w*o.s,h=it.h*o.s;
  if(h>270||w>310)return true;
  return(GF.has(it.fam)||it.cab||!!SEAT[o.r]||!!it.fg||(it.prop||it.kat)&&!!it.z&&h>140)&&(h>105||w>170)};
 /* steht die Figur frei im Raum (nicht im Bett, in der Wanne oder auf dem Sofa)? */
 const steht=o=>o.k==='c'&&!o.sit&&!o.hb;
 /* darf eine Figur in oder auf diesem Bereich sein? */
 const darf=(q,z)=>z.t==='in'?!z.nc:!!SEAT[q.r];
 /* wie hoch ist der feste Teil (ohne Topf auf dem Herd oder Rückenlehne)? */
 const hoch=q=>{const it=ITEM[q.r];return(it.fg?it.fg[2]:it.sf?Math.max(-it.sf[2],0)+B3*it.sf[3]*.5:it.h*.94)*q.s};
 const theke=q=>{const it=ITEM[q.r];return!!it.fg||((it.prop||it.kat)&&/theke|tresen|küchenzeile/i.test(it.name))};
 const tresen=q=>{const it=ITEM[q.r];return theke(q)||(!!it.sf&&hoch(q)<=225*Math.max(1,q.s))||(!!SEAT[q.r]&&it.h<=215&&!SEAT[q.r][0][2])};
 const breit=o=>o.k==='c'?58*(chCfg(o).size||1)*o.s:ITEM[o.r].w*.3*o.s;
 const gesicht=o=>o.y-(o.k==='c'?178*(chCfg(o).size||1):ITEM[o.r].h*.5)*o.s;
 const deckt=(q,o)=>{const w=breit(o),b=ITEM[q.r].w*q.s*.44;return Math.min(o.x+w,q.x+b)-Math.max(o.x-w,q.x-b)>w*.7};
 const wurzel=(par,j)=>{let n=0;while(par[j]>=0&&n++<6)j=par[j];return j};
 /* neue Tiefe: vor alles, was das Gesicht verdecken würde */
 function hebe(sc,k,par,i,kk=k[i]){
  const o=sc[i],fy=gesicht(o),kopf=o.k==='c'?o.y-285*(chCfg(o).size||1)*o.s:fy;let m=kk;
  sc.forEach((q,j)=>{if(j===i||!(k[j]>kk)||q.k!=='i'||q.hb||lay(q)!==2||Tiere.ist(q))return;
   if(par[j]>=0){const r=wurzel(par,j);if(r===i||sc[r].k!=='i'||theke(sc[r])||ITEM[q.r].w*q.s<150||ITEM[q.r].till)return}
   if(!deckt(q,o))return;
   const top=q.y-hoch(q);if(top>=(o.k==='c'&&theke(q)?kopf:fy)||q.y<fy)return;
   if(k[j]>m)m=k[j]});
  return m>kk?m+.02+o.y*1e-6:kk}
 /* nach dem Loslassen: wer dicht hinter einem Tresen steht, rückt so weit nach hinten, dass man das Gesicht sieht */
 function aufstellen(){
  const sc=scene();sc.forEach((o,i)=>{if(!steht(o))return;let dy=0;
   sc.forEach(q=>{if(q.k!=='i'||q.hb||lay(q)!==2||!tresen(q)||q.y<=o.y||!deckt(q,o))return;const d=gesicht(o)-(q.y-hoch(q)-6);if(d>0&&d<130&&d>dy)dy=d});
   if(dy>0)moveObj(i,0,-Math.ceil(dy))})}
 return{gross,steht,darf,hebe,aufstellen,tresen,gesicht,hoch}
})();
