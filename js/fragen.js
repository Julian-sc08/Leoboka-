/* Lernaufgaben: Mathe und Englisch, 6. Klasse Gymnasium (Bayern), abgeglichen mit dem LehrplanPLUS (M6 1–3, E6 Grammatik und Wortschatz).
   Eine Aufgabe ist {t Thema, q Frage (HTML), a [richtig, falsch …] oder e Zahl zum Eintippen, u Einheit, x Erklärung}. */
const Fragen=(()=>{
const z=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),w=a=>a[Math.floor(Math.random()*a.length)],mische=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=z(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const ggt=(a,b)=>b?ggt(b,a%b):Math.abs(a),rd=x=>+x.toFixed(6),de=x=>String(rd(x)).replace('.',',').replace('-','−'),kl=x=>x<0?`(${de(x)})`:de(x);
const br=(a,b)=>`<span class="br"><i>${a}</i><i>${b}</i></span>`,kurz=(a,b)=>{const g=ggt(a,b);return[a/g,b/g]},bk=(a,b)=>{const[p,q]=kurz(a,b);return q===1?de(p):br(p,q)};
/* Auswahl aus Brüchen: alle Werte verschieden */
const wahl=(r,f)=>{const o=[r],v=new Set([rd(r[0]/r[1])]);for(const x of f){if(o.length>3)break;if(!x||x[1]<=0||x[0]<=0)continue;const q=rd(x[0]/x[1]);if(v.has(q))continue;v.add(q);o.push(x)}let k=1;while(o.length<4){const x=[r[0]+k,r[1]],q=rd(x[0]/x[1]);if(!v.has(q)){v.add(q);o.push(x)}k++}return o.map(([a,b])=>bk(a,b))};
const teiler=()=>{let a,b;do{b=z(3,12);a=z(1,b-1)}while(ggt(a,b)>1);return[a,b]};
const bild=(s,vb='0 0 260 150')=>`<svg class="lbild" viewBox="${vb}" aria-hidden="true"><g>${s}</g></svg>`,tx=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const NAM=['Mia','Tom','Lina','Ben','Sara','Emil','Yuna','Noah','Kim','Jamal'];

const M=[
/* ---------- Brüche ---------- */
()=>{const[a,b]=teiler(),k=z(2,9);return{t:'Kürzen',q:`Kürze vollständig: ${br(a*k,b*k)}`,a:[br(a,b),...(()=>{const s=new Set([a+'/'+b]),l=[];[[a+1,b],[a,b+1],[a*k,b],[b,a],[a,b*k],[a+1,b+1],[a+2,b],[a,b+2]].forEach(([p,q])=>{if(l.length<3&&!s.has(p+'/'+q)&&p*b!==a*q){s.add(p+'/'+q);l.push(br(p,q))}});return l})()],x:`Zähler und Nenner durch ${k} teilen: ${br(a*k,b*k)} = ${br(a,b)}`}},
()=>{const[a,b]=teiler(),k=z(2,9);return{t:'Erweitern',q:`Welche Zahl gehört in die Lücke? ${br(a,b)} = ${br('?',b*k)}`,e:a*k,x:`Der Nenner wurde mit ${k} erweitert, also auch der Zähler: ${a} · ${k} = ${a*k}`}},
()=>{let a,b,c,d;do{[a,b]=teiler();[c,d]=teiler()}while(b===d);const l=a*d,r=c*b,s=l<r?'<':l>r?'>':'=',o=['<','>','='].map(q=>q.replace('<','&lt;').replace('>','&gt;')),i=['<','>','='].indexOf(s);return{t:'Brüche vergleichen',q:`Welches Zeichen passt? ${br(a,b)} <b class="lk">?</b> ${br(c,d)}`,a:[o[i],...o.filter((_,k)=>k!==i)],x:`Auf den gleichen Nenner bringen: ${br(l,b*d)} und ${br(r,b*d)}`}},
()=>{let a,b,c,d;do{[a,b]=teiler();[c,d]=teiler()}while(b===d);const p=Math.random()<.5||a*d<=c*b,Z=p?a*d+c*b:a*d-c*b,n=b*d;return{t:'Brüche '+(p?'addieren':'subtrahieren'),q:`${br(a,b)} ${p?'+':'−'} ${br(c,d)} = ?`,a:wahl([Z,n],[[p?a+c:Math.abs(a-c),p?b+d:Math.max(2,Math.abs(b-d))],[p?a+c:Math.abs(a-c)||1,n],[Z+1,n],[Z,b+d]]),x:`Erst auf einen gemeinsamen Nenner: ${br(a*d,n)} ${p?'+':'−'} ${br(c*b,n)} = ${br(Z,n)}${ggt(Z,n)>1?' = '+bk(Z,n):''}`}},
()=>{const[a,b]=teiler(),[c,d]=teiler();return{t:'Brüche multiplizieren',q:`${br(a,b)} · ${br(c,d)} = ?`,a:wahl([a*c,b*d],[[a*d,b*c],[a+c,b+d],[a*c,b+d],[a*c+1,b*d]]),x:`Zähler mal Zähler, Nenner mal Nenner: ${br(a*c,b*d)}${ggt(a*c,b*d)>1?' = '+bk(a*c,b*d):''}`}},
()=>{const[a,b]=teiler(),[c,d]=teiler();return{t:'Brüche dividieren',q:`${br(a,b)} : ${br(c,d)} = ?`,a:wahl([a*d,b*c],[[a*c,b*d],[b*c,a*d],[a*d+1,b*c],[a+d,b+c]]),x:`Mit dem Kehrbruch malnehmen: ${br(a,b)} · ${br(d,c)} = ${bk(a*d,b*c)}`}},
()=>{const[a,b]=teiler(),k=z(3,15),[u,n]=w([['kg','kg'],['€','€'],['km','km'],['Minuten','min'],['m','m'],['Schüler','']]);return{t:'Bruchteile',q:`Wie viel sind ${br(a,b)} von ${b*k} ${u}?`,e:a*k,u:n,x:`${b*k} : ${b} = ${k}, dann ${k} · ${a} = ${a*k}`}},
()=>{const g=z(2,9),[a,b]=teiler();const Z=g*b+a;return{t:'Gemischte Zahlen',q:`Schreibe als Bruch: ${g} ${br(a,b)}`,a:[br(Z,b),br(g*a,b),br(g+a,b),br(Z+b,b)].filter((q,i,l)=>l.indexOf(q)===i).concat(br(Z+1,b)).slice(0,4),x:`${g} · ${b} + ${a} = ${Z}, der Nenner bleibt ${b}`}},
()=>{const[a,b]=teiler(),k=z(2,9),g=b*k;return{t:'Das Ganze finden',q:`${br(a,b)} einer Klebebandrolle sind ${a*k} m. Wie lang ist die ganze Rolle?`,e:g,u:'m',x:`${br(1,b)} sind ${a*k} : ${a} = ${k} m. Das Ganze sind ${b} · ${k} = ${g} m`}},
/* ---------- Dezimalzahlen ---------- */
()=>{const[a,b]=w([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,8],[3,8],[5,8],[7,8],[3,20],[7,20],[9,25],[11,50],[7,10],[1,25],[13,20]]);return{t:'Bruch als Dezimalzahl',q:`Schreibe als Dezimalzahl: ${br(a,b)}`,e:a/b,x:`${a} : ${b} = ${de(a/b)}`}},
()=>{const[a,b]=w([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,8],[3,8],[5,8],[7,20],[9,20],[6,25],[3,50]]);return{t:'Dezimalzahl als Bruch',q:`Welcher Bruch ist gleich ${de(a/b)}?`,a:wahl([a,b],[[a+1,b],[a,b+1],[b-a,b],[a,b*2],[a+2,b]]),x:`${br(a,b)} = ${a} : ${b} = ${de(a/b)}`}},
()=>{const a=z(105,9890)/100,b=z(12,995)/10,p=Math.random()<.5||a<b;return{t:'Dezimalzahlen',q:`${de(a)} ${p?'+':'−'} ${de(b)} = ?`,e:p?a+b:a-b,x:`Komma unter Komma schreiben. Ergebnis: ${de(p?a+b:a-b)}`}},
()=>{const a=z(2,95)/10,b=z(2,95)/10;return{t:'Dezimalzahlen malnehmen',q:`${de(a)} · ${de(b)} = ?`,e:a*b,x:`Rechne ${rd(a*10)} · ${rd(b*10)} = ${rd(a*b*100)}. Zusammen zwei Stellen nach dem Komma: ${de(a*b)}`}},
()=>{const b=z(2,12)/10,q=z(3,45);return{t:'Dezimalzahlen teilen',q:`${de(b*q)} : ${de(b)} = ?`,e:q,x:`Bei beiden Zahlen das Komma verschieben: ${de(b*q*10)} : ${de(b*10)} = ${q}`}},
()=>{const s=w([1,2]),a=z(10000,99999)/1000,r=Math.round(a*10**s+1e-9)/10**s;return{t:'Runden',q:`Runde ${String(a.toFixed(3)).replace('.',',')} auf ${s===1?'Zehntel':'Hundertstel'}.`,e:r,x:`Die nächste Stelle entscheidet: ab 5 wird aufgerundet. ${r.toFixed(s).replace('.',',')}`}},
()=>{const l=new Set();while(l.size<4)l.add(rd(w([0,1])+w([z(1,9)/10,z(1,99)/100,z(1,999)/1000])));const a=[...l].sort((p,q)=>p-q);return{t:'Dezimalzahlen ordnen',q:'Welche Zahl ist am kleinsten?',a:a.map(de),x:`Der Größe nach: ${a.map(de).join(' &lt; ')}`}},
/* ---------- Prozent und Anteile ---------- */
()=>{const p=w([5,10,15,20,25,30,40,50,60,75,80]),g=z(2,25)*20;return{t:'Prozent',q:`Wie viel sind ${p} % von ${g} €?`,e:g*p/100,u:'€',x:`1 % sind ${de(g/100)} €, ${p} % sind ${de(g*p/100)} €`}},
()=>{const p=w([10,20,25,30,40,50,60,70,75,80,90]),g=w([20,40,60,80,100,120,200,300]),a=g*p/100;return{t:'Prozentsatz',q:`${a} von ${g} Kindern fahren mit dem Bus. Wie viel Prozent sind das?`,e:p,u:'%',x:`${br(a,g)} = ${br(p,100)} = ${p} %`}},
()=>{const p=w([10,20,25,50]),g=z(3,30)*20,a=g*p/100;return{t:'Grundwert',q:`${p} % sind ${a} g. Wie viel sind 100 %?`,e:g,u:'g',x:`${100/p} mal so viel: ${a} · ${100/p} = ${g} g`}},
()=>{const p=w([10,20,25,30,50]),g=z(2,12)*20;return{t:'Rabatt',q:`Eine Jacke kostet ${g} €. Es gibt ${p} % Rabatt. Wie viel kostet sie jetzt?`,e:g*(100-p)/100,u:'€',x:`${p} % von ${g} € sind ${de(g*p/100)} €. ${g} € − ${de(g*p/100)} € = ${de(g*(100-p)/100)} €`}},
()=>{const[a,b]=w([[1,2],[1,4],[3,4],[1,5],[2,5],[3,5],[7,10],[3,20],[9,20],[4,25],[11,50]]);return{t:'Bruch und Prozent',q:`Wie viel Prozent sind ${br(a,b)}?`,e:a/b*100,u:'%',x:`${br(a,b)} = ${br(a*100/b,100)} = ${de(a/b*100)} %`}},
()=>{const n=w([20,25,40,50,200]),k=z(2,n/2),h=k/n*100;return{t:'Relative Häufigkeit',q:`${w(NAM)} dreht ein Glücksrad ${n}-mal. Rot kommt ${k}-mal. Wie groß ist die relative Häufigkeit in Prozent?`,e:h,u:'%',x:`${k} : ${n} = ${de(k/n)} = ${de(h)} %`}},
/* ---------- Rationale Zahlen ---------- */
()=>{const a=z(-25,25),b=z(-25,-2),p=Math.random()<.5;return{t:'Negative Zahlen',q:`${de(a)} ${p?'+':'−'} ${kl(b)} = ?`,e:p?a+b:a-b,x:p?`${de(a)} − ${-b} = ${de(a+b)}`:`Minus und Minus wird Plus: ${de(a)} + ${-b} = ${de(a-b)}`}},
()=>{const a=z(2,12)*w([-1,1]),b=-z(2,12);return{t:'Negative Zahlen malnehmen',q:`${kl(a)} · ${kl(b)} = ?`,e:a*b,x:`${a<0?'Minus mal Minus ist Plus':'Plus mal Minus ist Minus'}: ${de(a*b)}`}},
()=>{const b=z(2,12)*w([-1,1]),q=z(2,12)*w([-1,1]);return{t:'Negative Zahlen teilen',q:`${kl(b*q)} : ${kl(b)} = ?`,e:q,x:`${b*q<0===b<0?'Gleiche Vorzeichen: Plus':'Verschiedene Vorzeichen: Minus'}. Ergebnis: ${de(q)}`}},
()=>{const a=z(-12,4),b=z(3,18);return{t:'Temperatur',q:`Am Morgen sind es ${de(a)} °C. Bis Mittag steigt die Temperatur um ${b} °C. Wie warm ist es dann?`,e:a+b,u:'°C',x:`${de(a)} + ${b} = ${de(a+b)}`}},
()=>{const a=z(-9,9),b=z(2,9),c=-z(2,9);return{t:'Rechenregeln',q:`${de(a)} + ${b} · ${kl(c)} = ?`,e:a+b*c,x:`Punkt vor Strich: ${b} · ${kl(c)} = ${de(b*c)}, dann ${de(a)} − ${-b*c} = ${de(a+b*c)}`}},
()=>{const a=z(2,9)/10,b=z(2,9)/10,c=z(2,9);return{t:'Rechenregeln',q:`(${de(a)} + ${de(b)}) · ${c} = ?`,e:(a+b)*c,x:`Klammer zuerst: ${de(a+b)} · ${c} = ${de((a+b)*c)}`}},
()=>{const l=new Set();while(l.size<4)l.add(z(-30,8)/2);const a=[...l].sort((p,q)=>q-p);return{t:'Zahlen ordnen',q:'Welche Zahl ist am größten?',a:a.map(de),x:`Auf der Zahlengeraden steht sie am weitesten rechts: ${a.map(de).join(' &gt; ')}`}},
/* ---------- Flächen und Körper ---------- */
()=>{const g=z(3,16),h=z(2,14);return{t:'Dreieck',q:`Berechne den Flächeninhalt.${bild(`<path d="M30 125H230L95 25Z"/><path class="h" d="M95 25V125"/>`+tx(130,145,g+' cm')+tx(104,85,h+' cm','start'))}`,e:g*h/2,u:'cm²',x:`Grundseite mal Höhe durch 2: ${g} · ${h} : 2 = ${de(g*h/2)} cm²`}},
()=>{const g=z(3,18),h=z(2,14),s=h+z(1,4);return{t:'Parallelogramm',q:`Berechne den Flächeninhalt.${bild(`<path d="M20 125H180L240 30H80Z"/><path class="h" d="M80 30V125"/>`+tx(100,145,g+' cm')+tx(88,85,h+' cm','start')+tx(228,90,s+' cm','start'),'0 0 290 150')}`,e:g*h,u:'cm²',x:`Grundseite mal Höhe: ${g} · ${h} = ${g*h} cm². Die schräge Seite brauchst du nicht`}},
()=>{const a=z(6,16),c=z(2,a-1),h=z(2,12);return{t:'Trapez',q:`Berechne den Flächeninhalt.${bild(`<path d="M20 125H240L180 30H70Z"/><path class="h" d="M70 30V125"/>`+tx(130,145,a+' cm')+tx(125,22,c+' cm')+tx(78,85,h+' cm','start'))}`,e:(a+c)*h/2,u:'cm²',x:`(${a} + ${c}) · ${h} : 2 = ${de((a+c)*h/2)} cm²`}},
()=>{const a=z(2,12),b=z(2,12),c=z(2,10);return{t:'Quader',q:`Berechne das Volumen.${bild(`<path d="M30 60H170V130H30ZM30 60L75 25H215L170 60ZM170 60L215 25V95L170 130Z"/>`+tx(100,148,a+' cm')+tx(205,125,b+' cm','start')+tx(24,100,c+' cm','end'),'-30 0 300 152')}`,e:a*b*c,u:'cm³',x:`${a} · ${b} · ${c} = ${a*b*c} cm³`}},
()=>{const a=z(2,9),b=z(2,9),c=z(2,9);return{t:'Oberfläche',q:`Ein Quader ist ${a} cm lang, ${b} cm breit und ${c} cm hoch. Wie groß ist seine Oberfläche?`,e:2*(a*b+a*c+b*c),u:'cm²',x:`2 · (${a*b} + ${a*c} + ${b*c}) = ${2*(a*b+a*c+b*c)} cm²`}},
()=>{const a=z(2,12),V=a*z(2,9)*z(2,9),f=V/a;return{t:'Quader: Höhe',q:`Ein Aquarium fasst ${V} dm³. Der Boden ist ${f} dm² groß. Wie hoch steht das Wasser?`,e:a,u:'dm',x:`Volumen durch Grundfläche: ${V} : ${f} = ${a} dm`}},
()=>{const[a,b,f]=w([['m²','dm²',100],['dm²','cm²',100],['cm²','mm²',100],['ha','a',100],['m³','dm³',1000],['dm³','cm³',1000],['cm³','mm³',1000],['l','ml',1000],['dm³','ml',1000],['m³','l',1000]]),r=Math.random()<.5,k=w([z(2,9),z(11,95)/10,z(2,40)]);return{t:'Einheiten umwandeln',q:r?`${de(k)} ${a} = ? ${b}`:`${de(k*f)} ${b} = ? ${a}`,e:r?k*f:k,u:r?b:a,x:`1 ${a} = ${f} ${b}`}},
/* ---------- Potenzen, periodische Dezimalbrüche, Anteile ---------- */
()=>{const[a,b]=w([[1,2],[2,3],[1,3],[3,4],[2,5],[3,5],[1,4],[3,10]]),n=z(2,3),H_='<sup>'+n+'</sup>';return{t:'Potenzen',q:`(${br(a,b)})${H_} = ?`,a:wahl([a**n,b**n],[[a*n,b*n+1],[a*n,b],[a**n,b],[a,b**n],[a+n,b+n]]),x:`${Array(n).fill(br(a,b)).join(' · ')} = ${br(a**n,b**n)}`}},
()=>{const a=w([-5,-4,-3,-2,-10]),n=z(2,4);return{t:'Potenzen',q:`(${de(a)})<sup>${n}</sup> = ?`,e:a**n,x:`${Array(n).fill(kl(a)).join(' · ')} = ${de(a**n)}. ${n%2?'Ungerader':'Gerader'} Exponent: ${n%2?'negativ':'positiv'}`}},
()=>{const a=z(2,12)/10;return{t:'Potenzen',q:`${de(a)}<sup>2</sup> = ?`,e:a*a,x:`${de(a)} · ${de(a)} = ${de(a*a)}`}},
()=>{const a=w([2,3,4,5,10]),n=z(1,a>5?3:a>3?2:4),f=[[a*n,1],[1,a*n===a**n?a*n+1:a*n],[1,a+n===a**n?a+n+3:a+n]];return{t:'Negative Exponenten',q:`${a}<sup>−${n}</sup> = ?`,a:wahl([1,a**n],f),x:`Ein negativer Exponent bedeutet: 1 durch die Potenz. ${a}<sup>−${n}</sup> = ${n>1?`${br(1,a+'<sup>'+n+'</sup>')} = `:''}${br(1,a**n)}`}},
()=>{const n=z(1,4);return{t:'Zehnerpotenzen',q:`Schreibe als Dezimalzahl: 10<sup>−${n}</sup>`,a:[1,2,0,3].map(k=>de(k===0?-(10**n):10**-(n+(k===1?0:k===2?1:-1)))).filter((q,i,l)=>l.indexOf(q)===i),x:`10<sup>−${n}</sup> = 1 : ${10**n} = ${de(10**-n)}`}},
()=>{const a=w([1,2,4,5,7,8]),p=q=>`0,<span style="text-decoration:overline">${q}</span>`;return{t:'Periodische Dezimalbrüche',q:`Schreibe als Bruch: ${p(a)}`,a:[bk(a,9),bk(a,10),bk(a,100),bk(a,99)],x:`Eine Ziffer Periode heißt Neuntel: ${p(a)} = ${br(a,9)}`}},
()=>{const g=w([[3,8],[7,20],[4,25],[9,40],[1,16],[11,50],[3,125]]),f=mische([[1,3],[2,7],[5,6],[4,9],[7,12],[8,15],[5,11],[3,14]]).slice(0,3);return{t:'Endlich oder periodisch',q:'Welcher Bruch ergibt einen endlichen Dezimalbruch?',a:[br(...g),...f.map(q=>br(...q))],x:`Im gekürzten Nenner ${g[1]} stecken nur die Primfaktoren 2 und 5. ${br(...g)} = ${de(g[0]/g[1])}`}},
()=>{const[a,b]=w([[1,2],[2,3],[3,4],[1,3],[3,5]]),[c,d]=w([[1,2],[1,4],[2,5],[1,5],[3,4]]),k=z(1,4),g=b*d*k;return{t:'Anteile von Anteilen',q:`In der Schule sind ${g} Kinder. ${br(a,b)} davon machen Sport, und von diesen spielen ${br(c,d)} Fußball. Wie viele Kinder spielen Fußball?`,e:a*c*k,u:'Kinder',x:`${br(c,d)} von ${br(a,b)} von ${g}: ${br(c,d)} · ${de(g*a/b)} = ${a*c*k}`}},
()=>{const[wt,n]=w([['Vierte',4],['Fünfte',5],['Zehnte',10],['Zweite',2],['Zwanzigste',20]]);return{t:'Prozent im Alltag',q:`„Jeder ${wt} kommt mit dem Rad.“ Wie viel Prozent sind das?`,e:100/n,u:'%',x:`${br(1,n)} = ${br(100/n,100)} = ${100/n} %`}},
()=>{const g=w([200,300,400,500,800,1000]),p=w([1,2,3,4,5]);return{t:'Zinsen',q:`${w(NAM)} hat ${g} € auf dem Sparkonto. Die Bank zahlt ${p} % Zinsen im Jahr. Wie viel Euro Zinsen sind das nach einem Jahr?`,e:g*p/100,u:'€',x:`1 % von ${g} € sind ${g/100} €, ${p} % sind ${g*p/100} €`}},
()=>{const p=w([10,20,25,30,40,60,70,75]),r=60,a=p/100*2*Math.PI,X=130+r*Math.sin(a),Y=75-r*Math.cos(a);return{t:'Kreisdiagramm',q:`Der farbige Teil ist ${p} % vom Kreis. Wie viel Grad hat sein Winkel?${bild(`<circle cx="130" cy="75" r="${r}" fill="#fff" stroke="#3b2622" stroke-width="3"/><path d="M130 75V15A${r} ${r} 0 ${p>50?1:0} 1 ${X.toFixed(1)} ${Y.toFixed(1)}Z"/>`)}`,e:p*3.6,u:'°',x:`Der ganze Kreis hat 360°. ${p} % von 360° sind ${de(p*3.6)}°`}},
()=>{const b=w([4,5,6,8]),a=z(1,b-1),c=z(1,b-1),g=z(1,4),h=z(1,4),Z=(g+h)*b+a+c;return{t:'Gemischte Zahlen addieren',q:`${g} ${br(a,b)} + ${h} ${br(c,b)} = ?`,a:wahl([Z,b],[[(g+h)*b+a*c,b],[Z+b,b],[Z,2*b],[Z-1,b]]),x:`Ganze und Brüche getrennt: ${g+h} + ${br(a+c,b)} = ${bk(Z,b)}`}},
/* ---------- Sachaufgaben ---------- */
()=>{const n=z(2,6),p=z(11,49)/10,g=w([20,50]);return n*p<g?{t:'Sachaufgabe',q:`${w(NAM)} kauft ${n} Hefte zu je ${p.toFixed(2).replace('.',',')} € und bezahlt mit ${g} €. Wie viel Euro gibt es zurück?`,e:g-n*p,u:'€',x:`${n} · ${de(p)} € = ${de(n*p)} €. ${g} € − ${de(n*p)} € = ${de(g-n*p)} €`}:M[11]()},
()=>{const l=w([1,1.5,2,3,4.5,6]),g=w([.2,.25,.3,.5]);return{t:'Sachaufgabe',q:`In einem Krug sind ${de(l)} Liter Saft. Wie viele Gläser mit ${de(g)} Liter kann man damit füllen?`,e:l/g,...(Number.isInteger(rd(l/g))?{x:`${de(l)} : ${de(g)} = ${de(l/g)}`}:{q:`In einem Krug sind 3 Liter Saft. Wie viele Gläser mit ${de(g)} Liter kann man damit füllen?`,e:3/g,x:`3 : ${de(g)} = ${de(3/g)}`})}},
()=>{const l=Array.from({length:4},()=>z(3,20)),s=l.reduce((a,b)=>a+b),r=(4-s%4)%4;l[3]+=r;const S_=s+r;return{t:'Mittelwert',q:`${w(NAM)} liest an vier Tagen ${l.slice(0,3).join(', ')} und ${l[3]} Seiten. Wie viele Seiten sind das im Durchschnitt pro Tag?`,e:S_/4,u:'Seiten',x:`Zusammen ${S_} Seiten, geteilt durch 4 = ${S_/4}`}},
()=>{const p=[2,3,4,5,6][z(0,4)],e=z(8,30)/10,q=p+z(1,5);return{t:'Dreisatz',q:`${p} kg Äpfel kosten ${de(p*e)} €. Wie viel kosten ${q} kg?`,e:q*e,u:'€',x:`1 kg kostet ${de(e)} €, ${q} kg kosten ${de(q*e)} €`}}
];

/* ---------- Englisch ---------- */
/* Grundform, Simple Past, Past Participle, Deutsch, falsche Formen */
const V=`be was/were been sein beed|become became become werden becomed|begin began begun anfangen beginned|break broke broken zerbrechen breaked|bring brought brought bringen brang|build built built bauen builded|buy bought bought kaufen buyed|catch caught caught fangen catched|choose chose chosen auswählen choosed|come came come kommen comed|cost cost cost kosten costed|do did done tun doed|draw drew drawn zeichnen drawed|drink drank drunk trinken drinked|drive drove driven fahren drived|eat ate eaten essen eated|fall fell fallen fallen falled|feel felt felt fühlen feeled|find found found finden finded|fly flew flown fliegen flyed|forget forgot forgotten vergessen forgetted|get got got bekommen getted|give gave given geben gived|go went gone gehen goed|grow grew grown wachsen growed|have had had haben haved|hear heard heard hören heared|hide hid hidden verstecken hided|hold held held halten holded|keep kept kept behalten keeped|know knew known wissen knowed|leave left left verlassen leaved|lose lost lost verlieren losed|make made made machen maked|meet met met treffen meeted|pay paid paid bezahlen payed|put put put legen putted|read read read lesen readed|ride rode ridden reiten rided|run ran run rennen runned|say said said sagen sayed|see saw seen sehen seed|sell sold sold verkaufen selled|send sent sent schicken sended|sing sang sung singen singed|sit sat sat sitzen sitted|sleep slept slept schlafen sleeped|speak spoke spoken sprechen speaked|spend spent spent verbringen spended|swim swam swum schwimmen swimmed|take took taken nehmen taked|teach taught taught unterrichten teached|tell told told erzählen telled|think thought thought denken thinked|throw threw thrown werfen throwed|understand understood understood verstehen understanded|wake woke woken aufwachen woked|wear wore worn tragen weared|win won won gewinnen winned|write wrote written schreiben writed`.split('|').map(l=>l.split(' '));
/* Sätze mit Lücke: Satz | richtig | falsch, falsch, falsch | Erklärung */
const satz=(t,s)=>s.trim().split('\n').map(l=>{const[q,r,f,x]=l.split('|').map(y=>y.trim());return{t,q,r,f:f.split(';').map(y=>y.trim()),x}});
const E_=[
...satz('Simple past oder present perfect',`
Yesterday we ___ a great film at the cinema.|saw|have seen;see;has seen|„Yesterday“ ist vorbei: simple past
I ___ my homework already. Can I go out now?|have done|did;do;has done|„Already“ mit Ergebnis für jetzt: present perfect
She ___ to London three times in her life.|has been|was;have been;went|Bis heute im Leben: present perfect
Tom ___ his arm last week.|broke|has broken;breaks;have broken|„Last week“ ist vorbei: simple past
___ you ever ___ sushi?|Have … eaten|Did … eaten;Have … ate;Has … eaten|„Ever“ steht mit dem present perfect
We ___ our grandparents in 2024.|visited|have visited;visit;has visited|Eine Jahreszahl in der Vergangenheit: simple past
Look! Somebody ___ the window.|has broken|have broken;broke has;break|Man sieht das Ergebnis jetzt: present perfect
I ___ my keys. I can’t find them!|have lost|has lost;lose;am losing|Die Schlüssel sind jetzt weg: present perfect
Oh no! I ___ my finger. It hurts!|have cut|has cut;am cut;did cut|Man sieht das Ergebnis jetzt: present perfect
Mum ___ a cake. It smells great!|has made|have made;makes;has make|Der Kuchen ist jetzt fertig: present perfect
When ___ you ___ up this morning?|did … get|have … got;do … got;did … got|„When“ fragt nach einem Zeitpunkt: simple past
We ___ dinner two hours ago.|had|have had;has had;have|„Ago“ steht mit dem simple past
Mum hasn’t come home ___.|yet|already;ever;ago|„Noch nicht“ heißt „not … yet“
I have ___ been to Scotland, but I’d like to go.|never|ever;yet;ago|„Noch nie“ heißt „never“`),
...satz('Fragen und Verneinung',`
___ you go to school yesterday?|Did|Do;Were;Have|Fragen im simple past mit „did“ und Grundform
She ___ the bus this morning, so she was on time.|didn’t miss|didn’t missed;doesn’t missed;not missed|Nach „didn’t“ steht die Grundform
Where ___ last summer?|did they go|they went;did they went;do they went|did + Subjekt + Grundform
Why ___ so sad yesterday?|were you|did you be;was you;are you|„Be“ braucht kein „did“
My brother ___ like spinach.|doesn’t|don’t;isn’t;aren’t|he, she, it: doesn’t
Who ___ the window yesterday?|broke|did break;did broke;break|Fragt „who“ nach dem Subjekt, braucht man kein „did“
I ___ at home when you called.|wasn’t|didn’t be;weren’t;don’t was|I was, verneint wasn’t
How long ___ the trip take?|did|was;has;were|Fragen im simple past mit „did“`),
...satz('Past progressive',`
I ___ TV when the phone rang.|was watching|watched was;were watching;am watching|Das lief gerade, als etwas passierte: was/were + -ing
What ___ at eight o’clock last night?|were you doing|did you doing;was you doing;are you doing|you → were
They ___ football when it started to rain.|were playing|was playing;played were;are playing|they → were
While Mum was cooking, Dad ___ the table.|was laying|were laying;lays;is laying|Zwei Handlungen liefen gleichzeitig: past progressive
She was riding her bike when she ___ a fox.|saw|was seeing;seen;sees|Das plötzliche Ereignis steht im simple past
We ___ when the teacher came in.|weren’t talking|wasn’t talking;didn’t talking;not were talking|we → weren’t`),
...satz('Zukunft',`
Look at those black clouds! It ___ rain.|is going to|will to;goes to;is go to|Man sieht schon, was gleich passiert: going to
I think our team ___ the match tomorrow.|will win|is win;wins will;won|Vermutung mit „I think“: will
We ___ Grandma next weekend. We’ve already bought the tickets.|are going to visit|will to visit;visited;are visit|Ein fester Plan: going to
The phone is ringing. I ___ it!|’ll answer|’m answer;answered;am going answer|Ein spontaner Entschluss: will
___ you help me with my homework, please?|Will|Are;Did;Going|Eine Bitte: will
In 2050 people ___ in flying cars, maybe.|will travel|travelled;are travel;will travels|Vorhersage: will + Grundform
What ___ do this afternoon?|are you going to|do you going to;will you to;are you go to|Plan erfragen: are you going to
Don’t worry, I ___ tell anybody.|won’t|willn’t;don’t will;am not|will not = won’t`),
...satz('Steigerung',`
My brother is ___ than me.|taller|more tall;tallest;as tall|Kurze Adjektive: -er than
This is the ___ book I have ever read.|most interesting|interestingest;more interesting;most interested|Lange Adjektive: the most …
English is ___ than Maths for me.|easier|more easy;easyer;easiest|easy → easier
Today is the ___ day of the year.|hottest|hotest;most hot;hotter|hot → hottest, mit doppeltem t
My marks are ___ than last year.|better|gooder;more good;best|good – better – best
That was the ___ film ever!|worst|baddest;worse;most bad|bad – worse – worst
Tim is as ___ as his father.|tall|taller;tallest;more tall|as … as mit der Grundform
A car is ___ expensive than a bike.|more|most;much as;many|Lange Adjektive: more … than
The Zugspitze is Germany’s ___ mountain.|highest|most high;higher;highst|Superlativ mit -est
This bag isn’t as ___ as that one.|heavy|heavier;heaviest;more heavy|not as … as mit der Grundform
London is ___ than Munich.|bigger|biger;more big;biggest|big → bigger, mit doppeltem g
She has got ___ friends than her sister.|more|most;much;many|many – more – most`),
...satz('some, any, much, many',`
Have you got ___ brothers or sisters?|any|some;much;a little|In Fragen meistens „any“
There isn’t ___ milk in the fridge.|any|some;no;many|In verneinten Sätzen „any“
I’d like ___ water, please.|some|any;many;a|In bejahten Sätzen „some“
How ___ apples do we need?|many|much;any;little|Zählbar: many
How ___ money have you got?|much|many;any;few|Nicht zählbar: much
There were only ___ people at the bus stop.|a few|a little;much;any|Zählbar: a few
Can I have ___ sugar in my tea?|a little|a few;many;any|Nicht zählbar: a little
There is ___ at the door.|somebody|anybody;somewhere;anywhere|Bejahter Satz, eine Person: somebody
I can’t see ___ in the dark.|anything|something;nothing;somebody|Verneinter Satz: anything
Would you like ___ to eat?|something|anything;somebody;any|Beim Anbieten: some-`),
...satz('If-Sätze (Typ 1)',`
If it rains, we ___ at home.|will stay|stay will;stayed;would stayed|Hauptsatz: will + Grundform
If you ___ hard, you will pass the test.|work|will work;worked;works|Im if-Satz steht das simple present
We’ll miss the train if we ___.|don’t hurry|won’t hurry;didn’t hurry;not hurry|Im if-Satz kein „will“
If she ___ time, she will help us.|has|will have;have;had|she → has
You ___ ill if you eat all that chocolate.|will be|are being;be;were|Folge: will
If Tom doesn’t come, I ___ angry.|will be|am be;was;would been|Folge: will + Grundform`),
...satz('Relativsätze',`
The girl ___ lives next door is from Spain.|who|which;whose;where|Personen: who
This is the book ___ I told you about.|which|who;whose;where|Dinge: which oder that
That’s the boy ___ bike was stolen.|whose|who;which;who’s|„Dessen“ heißt whose
A vet is a person ___ helps sick animals.|who|which;whose;what|Personen: who
The town ___ I live is very small.|where|which;who;whose|Orte: where
I like films ___ make me laugh.|that|who;whose;where|Dinge: that oder which
Wo kann man „who“ oder „which“ weglassen?|The boy (who) I met is nice.|The boy (who) met me is nice.;The dog (which) bit me is big.;The girl (who) lives here is ten.|Weglassen geht nur, wenn danach schon ein Subjekt steht`),
...satz('Hilfsverben',`
Last year I ___ wear glasses at school.|had to|must;must to;have|„Musste“ heißt „had to“
You ___ do it now. You can do it later.|don’t have to|mustn’t;can’t to;haven’t|„Brauchst nicht“ heißt „don’t have to“
You ___ use your phone in the test. It’s forbidden!|mustn’t|don’t have to;needn’t;may|„Darfst nicht“ heißt „mustn’t“
When I was four, I ___ swim.|couldn’t|can’t;mustn’t;don’t can|can → could, verneint couldn’t
___ I open the window, please?|May|Must to;Am;Do|Höflich fragen: May I …?
You look tired. You ___ go to bed early.|should|should to;are;have|Ein Rat: should + Grundform
Were you ___ to finish the race?|able|can;allowed can;could|be able to = können
We ___ go to the beach tomorrow. We don’t know yet.|might|must to;are;should to|„Vielleicht“: might
We are ___ to stay up late on Saturdays.|allowed|may;let;can|be allowed to = dürfen`),
...satz('Question tags',`
You are from Munich, ___?|aren’t you|don’t you;are you;isn’t it|are → aren’t
She can swim, ___?|can’t she|doesn’t she;can she;isn’t she|can → can’t
He likes pizza, ___?|doesn’t he|isn’t he;does he;don’t he|likes → doesn’t
They played well, ___?|didn’t they|don’t they;weren’t they;did they|played → didn’t
It isn’t cold today, ___?|is it|isn’t it;does it;was it|Verneinter Satz → bejahtes Anhängsel
We don’t have school tomorrow, ___?|do we|don’t we;have we;are we|don’t → do
Tom was late again, ___?|wasn’t he|didn’t he;was he;isn’t he|was → wasn’t
You haven’t seen my phone, ___?|have you|haven’t you;did you;do you|haven’t → have
Your sister is ten, ___?|isn’t she|hasn’t she;is she;doesn’t she|is → isn’t
You won’t tell Mum, ___?|will you|won’t you;do you;are you|won’t → will`),
...satz('Fragen mit Präpositionen',`
Who are you waiting ___?|for|on;at;to|to wait for = warten auf
What are you looking ___? – My keys.|for|on;after;by|to look for = suchen
Where do you come ___?|from|of;out;at|to come from = kommen aus
Who did you go to the cinema ___?|with|by;to;of|mit wem = who … with
What are you talking ___?|about|over;at;from|to talk about = reden über
What are you listening ___?|to|on;at;for|to listen to = zuhören
What is this film ___?|about|over;at;to|Worum geht es: about
Welche Frage ist richtig?|Who are you talking to?|To who you are talking?;Who you are talking to?;Who to are you talking?|Die Präposition steht am Ende`),
...satz('Bindewörter',`
We went swimming ___ it was cold.|although|because;so that;that|„Obwohl“ heißt „although“
I’ll write it down ___ I don’t forget it.|so that|although;while;because of|„Damit“ heißt „so that“
___ Dad was cooking, we laid the table.|While|Although;So that;During|„Während“ mit Satz heißt „while“
She was tired, ___ she didn’t go to bed.|but|because;so that;while|„Aber“ heißt „but“
He took an umbrella ___ it was raining.|because|although;so that;but|„Weil“ heißt „because“
___ she is only ten, she speaks three languages.|Although|Because;So that;But|„Obwohl“ heißt „although“
Speak louder ___ everybody can hear you.|so that|although;or;who|„Damit“ heißt „so that“`),
...satz('Fahrplan und Termine',`
Our train ___ at 9.15 tomorrow.|leaves|left;has left;leave|Fahrpläne stehen im simple present
The film ___ at eight tonight.|starts|start;has started;starting|Feste Anfangszeiten: simple present
What time ___ the museum open on Sunday?|does|is;do;did|Öffnungszeiten: simple present`),
...satz('Wortstellung',`
Welcher Satz ist richtig?|We went to the zoo yesterday.|We went yesterday to the zoo.;Yesterday went we to the zoo.;We yesterday to the zoo went.|Ort vor Zeit
Welcher Satz ist richtig?|I always have breakfast at seven.|I have always breakfast at seven.;Always I breakfast have at seven.;I have breakfast always at seven.|always steht vor dem Vollverb
Welcher Satz ist richtig?|She is never late.|She never is late.;Never she is late.;She is late never.|never steht nach „be“
Welcher Satz ist richtig?|He likes music very much.|He likes very much music.;He very much music likes.;Very much likes he music.|Verb und Objekt bleiben zusammen
Welcher Satz ist richtig?|They play tennis in the park on Sundays.|They play on Sundays tennis in the park.;They play in the park tennis on Sundays.;On Sundays play they tennis in the park.|Subjekt, Verb, Objekt, Ort, Zeit
Welcher Satz ist richtig?|Yesterday I met my friend in town.|Yesterday met I my friend in town.;I met yesterday in town my friend.;Yesterday I my friend in town met.|Auch nach „Yesterday“ steht das Subjekt vor dem Verb`)
];
const VOK=[`False friends: bekommen=get; das Handy=mobile phone; der Chef=boss; das Gymnasium=grammar school; die Turnhalle=gym; das Rezept (Kochen)=recipe; die Arzneimittel=medicine; die Brücke=bridge; das Geschenk=present; das Gift=poison; der Herd=cooker; also=so; werden=become; der Rock=skirt`,
`Einkaufen: der Preis=price; das Wechselgeld=change; der Kassenzettel=receipt; das Sonderangebot=special offer; der Kunde=customer; die Umkleidekabine=changing room; billig=cheap; teuer=expensive; anprobieren=try on; bezahlen=pay for`,
`Reisen: der Flughafen=airport; das Gepäck=luggage; die Abfahrt=departure; der Bahnsteig=platform; der Fahrplan=timetable; die Fahrkarte=ticket; die Reise=journey; die Unterkunft=accommodation; im Ausland=abroad; die Verspätung=delay`,
`Schule: der Stundenplan=timetable; das Fach=subject; die Note=mark; die Pause=break; der Schulleiter=headteacher; der Aufsatz=essay; das Lineal=ruler; das Wörterbuch=dictionary; die Turnhalle=gym; der Klassenkamerad=classmate`,
`Natur: der Wald=forest; der Fluss=river; der Berg=mountain; die Insel=island; die Küste=coast; das Tal=valley; die Umwelt=environment; das Wetter=weather; der Sturm=storm; der See=lake`,
`Körper und Gesundheit: das Knie=knee; der Ellbogen=elbow; die Schulter=shoulder; der Magen=stomach; der Husten=cough; das Fieber=temperature; die Kopfschmerzen=headache; der Zahnarzt=dentist; die Medizin=medicine; die Verletzung=injury`,
`Gefühle: enttäuscht=disappointed; stolz=proud; eifersüchtig=jealous; aufgeregt=excited; gelangweilt=bored; ängstlich=scared; überrascht=surprised; einsam=lonely; wütend=angry; schüchtern=shy`,
`Stadt: die Kreuzung=crossroads; die Ampel=traffic lights; der Gehweg=pavement; die Brücke=bridge; das Rathaus=town hall; die Bücherei=library; die Bushaltestelle=bus stop; geradeaus=straight on; abbiegen=turn; gegenüber von=opposite`,
`Freizeit und Medien: die Nachricht=message; herunterladen=download; der Bildschirm=screen; die Werbung=advert; der Zuschauer=spectator; die Mannschaft=team; gewinnen=win; verlieren=lose; der Wettbewerb=competition; üben=practise`,
`Tiere und Bauernhof: das Schaf=sheep; die Gans=goose; der Esel=donkey; der Käfig=cage; die Feder=feather; der Schwanz=tail; füttern=feed; das Nest=nest; der Igel=hedgehog; das Eichhörnchen=squirrel`,
`Verben: sich erinnern=remember; vergessen=forget; erklären=explain; entscheiden=decide; versprechen=promise; verbessern=improve; sich beschweren=complain; leihen (von jemandem)=borrow; verleihen=lend; erreichen=reach`].map(l=>{const[t,r]=l.split(': ');return{t,l:r.split('; ').map(q=>q.split('='))}});
const E=[
()=>{const v=w(V.slice(1).filter(q=>q[0]!==q[1])),f=[...new Set([v[4],v[2],v[0],v[0]+'ed',v[1]+'ed',v[0]+'en'])].filter(q=>q!==v[1]);return{t:'Unregelmäßige Verben',q:`Wie heißt das simple past von <b>to ${v[0]}</b> (${v[3]})?`,a:[v[1],...f.slice(0,3)],x:`${v[0]} – ${v[1]} – ${v[2]}`}},
()=>{const v=w(V.filter(q=>q[0]!==q[1])),f=[...new Set([v[4],v[1],v[0],v[0]+'en',v[0]+'ed',v[1]+'en',v[1]+'s'])].filter(q=>q!==v[2]);return{t:'Unregelmäßige Verben',q:`Die dritte Form (past participle) von <b>to ${v[0]}</b> (${v[3]}):`,a:[v[2],...f.slice(0,3)],x:`${v[0]} – ${v[1]} – ${v[2]}`}},
()=>{const g=w(VOK),l=mische(g.l),r=l[0];const an=Math.random()<.5;return{t:'Wortschatz: '+g.t,q:an?`Was heißt <b>${r[0]}</b> auf Englisch?`:`Was heißt <b>${r[1]}</b> auf Deutsch?`,a:l.slice(0,4).map(q=>q[an?1:0]),x:`${r[1]} = ${r[0]}`}},
...Array.from({length:9},()=>()=>{const s=w(E_);return{t:s.t,q:s.q.replace(/___/g,'<b class="lk">___</b>'),a:[s.r,...s.f],x:s.x}})
];
let zul=[];
/* eine Aufgabe, die nicht gerade erst dran war */
function eine(fach){const L=fach==='englisch'?E:M;let f;for(let k=0;k<30;k++){f=w(L)();const s=f.t+f.q;if(!zul.includes(s)&&!(fach!=='englisch'&&zul.slice(-3).some(q=>q.startsWith(f.t)))){zul.push(s);if(zul.length>60)zul.shift();break}}
 f.fach=fach;if(f.a){const r=f.a[0];f.a=mische([...new Set(f.a)]);f.r=f.a.indexOf(r)}return f}
const wert=s=>{s=String(s).trim().replace(/\s/g,'').replace(/−/g,'-').replace(',','.');return/^-?(\d+\.?\d*|\.\d+)$/.test(s)?+s:NaN};
const stimmt=(f,s)=>Math.abs(wert(s)-f.e)<1e-6;
return{eine,stimmt,de,M,E,E_,V,VOK}})();
