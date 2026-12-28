/* Hilfen für neue Sachen und Häuser:
     node werkzeug/neu.js was        Für welchen Tag und welche Woche fehlt etwas? Was gab es schon?
     node werkzeug/neu.js datei tag 2027-01-05     legt die Datei für den Monat an und trägt sie in index.html ein
     node werkzeug/neu.js datei haus 2027-01-04    dasselbe für ein Haus
     node werkzeug/neu.js version    erhöht die Version (js/sync.js und version.json zusammen) */
const fs=require('fs'),path=require('path'),W=path.resolve(__dirname,'..'),les=f=>fs.readFileSync(path.join(W,f),'utf8'),sch=(f,s)=>fs.writeFileSync(path.join(W,f),s);
const[,,cmd,art,datum]=process.argv,ord=path.join(W,'js/neu'),iso=d=>d.toISOString().slice(0,10),plus=(d,n)=>iso(new Date(Date.parse(d)+n*864e5));
const jetzt=new Intl.DateTimeFormat('sv-SE',{timeZone:'Europe/Berlin',dateStyle:'short',timeStyle:'short'}).format(new Date()),heute=process.env.HEUTE||jetzt.slice(0,10),std=+(process.env.STUNDE||jetzt.slice(11,13));
const alle=fs.readdirSync(ord).filter(f=>f.endsWith('.js')).sort().map(f=>[f,fs.readFileSync(path.join(ord,f),'utf8')]);
if(cmd==='was'){
 const tage=[],haus=[];alle.forEach(([f,s])=>{for(const m of s.matchAll(/^tag\('([\d-]+)','([^']+)'/gm))tage.push([m[1],m[2],[...s.slice(m.index,(i=>i<0?undefined:i)(s.indexOf("\ntag('",m.index+5))).matchAll(/^ \{name:'([^']+)'/gm)].map(x=>x[1])]);for(const m of s.matchAll(/^haus\('([\d-]+)',\{name:'([^']+)'/gm))haus.push([m[1],m[2]])});
 /* Was schon läuft, wird nicht mehr ausgetauscht: heute nur bis 10 Uhr, diese Woche nur am Montag bis 13 Uhr */
 let t=std<10?heute:plus(heute,1);while(tage.some(x=>x[0]===t))t=plus(t,1);
 const wt=(new Date(heute).getUTCDay()+6)%7;let w=plus(heute,wt===0&&std<13?0:7-wt);while(haus.some(x=>x[0]===w))w=plus(w,7);
 console.log('Heute (Deutschland): '+heute+'\nNächster freier Tag:  '+t+'\nNächste freie Woche: '+w+'\n\nBisherige Tage:\n'+tage.map(x=>` ${x[0]} ${x[1]}: ${x[2].join(', ')}`).join('\n')+'\n\nBisherige Häuser:\n'+haus.map(x=>` ${x[0]} ${x[1]}`).join('\n'));
}else if(cmd==='datei'){
 const f=art==='tag'?`tage-${datum.slice(0,7)}.js`:`haus-${datum}.js`,p='js/neu/'+f;
 if(!fs.existsSync(path.join(W,p)))sch(p,art==='tag'?`/* Frisch gezeichnete Sachen im Monat ${datum.slice(0,7)}. Aufbau: siehe werkzeug/ANLEITUNG.md */\n{const{fn,V,Z,K,F,G,schein}=ML,{tag,licht,D_}=Frisch;\n\n}\n`:`/* Haus der Woche ab Montag, ${datum}. Aufbau: siehe werkzeug/ANLEITUNG.md */\n{const{fn,V,Z,K,F,G,schein,T}=ML,{haus,fenster,licht,D_}=Frisch;\n\n}\n`);
 let h=les('index.html');if(!h.includes(p)){h=h.replace('<script src="js/neues.js"></script>',`<script src="${p}"></script>\n<script src="js/neues.js"></script>`);sch('index.html',h)}console.log(p);
}else if(cmd==='version'){
 const v=JSON.parse(les('version.json')).v+1;let s=les('js/sync.js');if(!/\bGV=\d+/.test(s))throw Error('GV nicht gefunden');sch('js/sync.js',s.replace(/\bGV=\d+/,'GV='+v));sch('version.json',`{"v":${v}}\n`);console.log('Version '+v);
}else console.log('was | datei tag|haus DATUM | version');
