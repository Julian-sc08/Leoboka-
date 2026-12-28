/* Bilder zum Anschauen, bevor etwas ins Spiel kommt:
     node werkzeug/bild.js tag 2026-12-29 ausgabe.png        alle fünf Sachen groß, hell und in einem Zimmer
     node werkzeug/bild.js haus 2026-12-28 ordner            Vorderseite, eigene Möbel und jede Etage */
const path=require('path'),fs=require('fs');let pw;try{pw=require('playwright')}catch(e){pw=require(process.env.PW||'/opt/node22/lib/node_modules/playwright')}
const[,,art,datum,ziel]=process.argv,z=datum.replace(/-/g,'');
(async()=>{const b=await pw.chromium.launch(),p=await b.newPage({viewport:{width:1500,height:900}}),fehler=[];p.on('pageerror',e=>fehler.push(e.stack.slice(0,400)));
await p.goto('file://'+path.resolve(__dirname,'../index.html'));await p.waitForTimeout(900);
await p.evaluate(()=>{const s=fresh();s.t=1;lset(LK.slot(1),Object.assign(s,{name:'Test'}));openSlot(1)});await p.waitForTimeout(1300);await p.addStyleTag({content:'#toast{display:none!important}'});
const blatt=async(ids,out)=>{const q=await b.newPage({viewport:{width:1500,height:ids.length>5?900:480}});await q.goto(p.url());await q.waitForTimeout(700);
 await q.evaluate(ids=>{const d=document.createElement('div');d.style.cssText='position:fixed;inset:0;z-index:9999;background:#f4ead9;display:flex;flex-wrap:wrap;gap:8px;padding:10px;justify-content:center;font:600 17px Fredoka;color:#222';
  d.innerHTML=ids.map(i=>{const t=ITEM[i];return`<div style="width:285px;height:425px;text-align:center"><svg viewBox="${-t.w/2-20} ${-t.h-20} ${t.w+40} ${t.h+34}" width="280" height="385"><g class="spr">${t.svg}</g></svg><br>${t.name} (${t.w}×${t.h})</div>`}).join('');document.body.appendChild(d)},ids);await q.waitForTimeout(300);await q.screenshot({path:out});await q.close()};
if(art==='tag'){const ids=await p.evaluate(d=>Frisch.tage[Frisch.nr(d)].ids,datum);await blatt(ids,ziel);
 await p.evaluate(ids=>{ids.forEach(i=>give('i',i));Neues.menue();enterFloor('haus:eg');S.scenes['haus:eg']=ids.map((r,k)=>({k:'i',r,x:260+k*240,y:ITEM[r].hang?300:ITEM[r].flat?900:830,f:1,s:1}));renderObjs();setCam(0)},ids);await p.waitForTimeout(1200);await p.screenshot({path:ziel.replace(/\.png$/,'-raum.png')})}
else{fs.mkdirSync(ziel,{recursive:true});const id='wh_neu_'+z,m=await p.evaluate(id=>Frisch.dazu[id],id);if(m.length)for(let i=0;i<m.length;i+=10)await blatt(m.slice(i,i+10),`${ziel}/moebel${i/10||''}.png`);
 for(const on of[0,1]){await p.evaluate(([id,on])=>{const o=S.own.b.slice();if(on)S.own.b.push(id);let d=document.getElementById('vb')||document.body.appendChild(Object.assign(document.createElement('div'),{id:'vb'}));d.style.cssText='position:fixed;inset:0;z-index:9999;background:#fff';d.innerHTML=bldPic(id).replace('<svg','<svg style="width:100%;height:100%"');S.own.b=o},[id,on]);await p.waitForTimeout(200);await p.screenshot({path:`${ziel}/vorn${on}.png`})}
 await p.evaluate(id=>{document.getElementById('vb').remove();unlockNow('b',id)},id);const f=await p.evaluate(id=>BMAP[id].floors.map(f=>[f.key,f.rooms.length]),id);
 for(const[k,n]of f)for(let r=0;r<n;r++){await p.evaluate(([k,r])=>{if(S.cur!==k||inW)enterFloor(k);setCam(r*1600)},[k,r]);await p.waitForTimeout(1500);await p.screenshot({path:`${ziel}/${k.split(':')[1]}${r}.png`})}}
console.log(fehler.length?'FEHLER\n'+fehler.join('\n'):'ok');await b.close()})();
