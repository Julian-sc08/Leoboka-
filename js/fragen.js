/* Lernaufgaben: Mathe (Klasse 1 bis 5 und leichte Brüche) und Englisch, 6. Klasse Gymnasium (Bayern), nach dem LehrplanPLUS.
   Eine Aufgabe ist {t Thema, q Frage (HTML), a [richtig, falsch …] oder e Zahl zum Eintippen, u Einheit, x Erklärung}. */
const Fragen=(()=>{
const z=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),w=a=>a[Math.floor(Math.random()*a.length)],mische=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=z(0,i);[a[i],a[j]]=[a[j],a[i]]}return a};
const ggt=(a,b)=>b?ggt(b,a%b):Math.abs(a),rd=x=>+x.toFixed(6),de=x=>String(rd(x)).replace('.',',').replace('-','−'),kl=x=>x<0?`(${de(x)})`:de(x);
const br=(a,b)=>`<span class="br"><i>${a}</i><i>${b}</i></span>`,kurz=(a,b)=>{const g=ggt(a,b);return[a/g,b/g]},bk=(a,b)=>{const[p,q]=kurz(a,b);return q===1?de(p):br(p,q)};
/* Auswahl aus Brüchen: alle Werte verschieden */
const wahl=(r,f,zeig=bk)=>{const o=[r],v=new Set([rd(r[0]/r[1])]);for(const x of f){if(o.length>3)break;if(!x||x[1]<=0||x[0]<=0)continue;const q=rd(x[0]/x[1]);if(v.has(q))continue;v.add(q);o.push(x)}let k=1;while(o.length<4){const x=[r[0]+k,r[1]],q=rd(x[0]/x[1]);if(!v.has(q)){v.add(q);o.push(x)}k++}return o.map(([a,b])=>zeig(a,b))};
const bild=(s,vb='0 0 260 150')=>`<svg class="lbild" viewBox="${vb}" aria-hidden="true"><g>${s}</g></svg>`,tx=(x,y,t,a='middle')=>`<text x="${x}" y="${y}" text-anchor="${a}">${t}</text>`;
const NAM=['Mia','Tom','Lina','Ben','Sara','Emil','Yuna','Noah','Kim','Jamal'];

/* Mathe nach dem Stand der Klasse (Ende Dezember, 6. Klasse): Grundlage ist alles aus Klasse 1 bis 5,
   dazu ab und zu ein leichter Bruch aus der 6. Keine Kommazahlen, keine Hochzahlen, kein Prozent. */
const tsd=n=>String(n).replace('-','−').replace(/\B(?=(\d{3})+$)/g,' ').replace(/^(−?\d) (\d{3})$/,'$1$2');
/* ---------- Klasse 1 bis 4 ---------- */
const M1=[
()=>{const a=z(3,12),b=z(3,12);return{t:'Einmaleins',q:`${a} · ${b} = ?`,e:a*b,x:`${a} · ${b} = ${a*b}`}},
()=>{const a=z(3,12),b=z(3,12);return{t:'Teilen',q:`${a*b} : ${a} = ?`,e:b,x:`${b} · ${a} = ${a*b}, also ${a*b} : ${a} = ${b}`}},
()=>{const a=z(15,89),b=z(15,89);return{t:'Plus',q:`${a} + ${b} = ?`,e:a+b,x:`${a} + ${b-b%10} = ${a+b-b%10}${b%10?`, dann + ${b%10} = ${a+b}`:''}`}},
()=>{const b=z(12,79),a=b+z(5,99);return{t:'Minus',q:`${a} − ${b} = ?`,e:a-b,x:`${a} − ${b-b%10} = ${a-b+b%10}${b%10?`, dann − ${b%10} = ${a-b}`:''}`}},
()=>{const a=z(120,899),b=z(105,899),p=Math.random()<.5;const[h,l]=a>b?[a,b]:[b,a];return{t:p?'Plus':'Minus',q:`${h} ${p?'+':'−'} ${l} = ?`,e:p?h+l:h-l,x:`Schreib die Zahlen untereinander. Ergebnis: ${tsd(p?h+l:h-l)}`}},
()=>{const a=z(2,9),b=z(12,99);return{t:'Malnehmen',q:`${a} · ${b} = ?`,e:a*b,x:`${a} · ${b-b%10} = ${a*(b-b%10)}${b%10?` und ${a} · ${b%10} = ${a*(b%10)}, zusammen ${a*b}`:''}`}},
()=>{const b=z(3,9),q=z(2,b*9+8),d=Math.floor(q/b),r=q%b;return{t:'Teilen mit Rest',q:`Welcher Rest bleibt? ${q} : ${b}`,e:r,x:`${b} · ${d} = ${b*d}, bis ${q} fehlen ${r}`}},
()=>{const a=z(13,99),d=z(2,2+Math.floor((99-13)/9));return{t:'Fehlende Zahl',q:`${a} + ? = ${a+d*4}`,e:d*4,x:`${a+d*4} − ${a} = ${d*4}`}},
()=>{const p=z(3,18),n=z(2,5),g=[20,50,100].find(g=>g>n*p);return{t:'Einkaufen',q:`${w(NAM)} kauft ${n} Hefte zu je ${p} € und zahlt mit ${g} €. Wie viel Euro gibt es zurück?`.replace('Hefte',p>9?'Bücher':'Stifte-Sets'),e:g-n*p,u:'€',x:`${n} · ${p} € = ${n*p} €. ${g} € − ${n*p} € = ${g-n*p} €`}},
()=>{const h=z(8,17),m=w([5,10,15,20,25,30,40,45,50]),d=w([15,20,25,30,35,40,45,50]),e=m+d,f=(H,M)=>`${H}:${String(M).padStart(2,'0')} Uhr`,r=[h+Math.floor(e/60),e%60];const o=[r,[r[0],(r[1]+10)%60],[r[0]+1,r[1]],[r[0],(r[1]+50)%60]];return{t:'Uhrzeit',q:`Ein Film fängt um ${f(h,m)} an und dauert ${d} Minuten. Wann ist er aus?`,a:o.map(q=>f(...q)),x:e<60?`${m} + ${d} = ${e} Minuten`:e===60?`Bis ${f(h+1,0)} sind es genau ${60-m} Minuten`:`Bis ${f(h+1,0)} sind es ${60-m} Minuten, dann noch ${e-60} Minuten`}},
()=>{const[a,b,f]=w([['m','cm',100],['km','m',1000],['kg','g',1000],['Stunden','Minuten',60],['cm','mm',10],['€','Cent',100],['Tage','Stunden',24]]),k=z(2,9);return{t:'Einheiten',q:`${k} ${a} = ? ${b}`,e:k*f,u:b,x:`${k} · ${f} ${b} = ${tsd(k*f)} ${b}`}},
()=>{const n=z(3,9),k=z(3,9),r=z(1,6);return{t:'Sachaufgabe',q:`In ${n} Tüten sind je ${k} Bonbons. ${w(NAM)} isst ${r}. Wie viele Bonbons sind noch da?`,e:n*k-r,x:`${n} · ${k} = ${n*k}, dann ${n*k} − ${r} = ${n*k-r}`}},
];
/* ---------- Klasse 5 ---------- */
const M5=[
()=>{const a=z(1200,8999),b=z(1100,8999),p=Math.random()<.5,[h,l]=a>b?[a,b]:[b,a];return{t:'Große Zahlen',q:`${tsd(h)} ${p?'+':'−'} ${tsd(l)} = ?`,e:p?h+l:h-l,x:`Schreib die Zahlen untereinander. Ergebnis: ${tsd(p?h+l:h-l)}`}},
()=>{const a=z(12,45),b=z(11,29);return{t:'Schriftlich malnehmen',q:`${a} · ${b} = ?`,e:a*b,x:`${a} · ${b-b%10} = ${a*(b-b%10)}${b%10?` und ${a} · ${b%10} = ${a*(b%10)}, zusammen ${tsd(a*b)}`:''}`}},
()=>{const a=z(112,689),b=z(3,9);return{t:'Schriftlich malnehmen',q:`${a} · ${b} = ?`,e:a*b,x:`${a-a%100} · ${b} = ${(a-a%100)*b} und ${a%100} · ${b} = ${a%100*b}, zusammen ${tsd(a*b)}`}},
()=>{const b=z(3,12),q=z(21,150);return{t:'Schriftlich teilen',q:`${tsd(b*q)} : ${b} = ?`,e:q,x:`Probe: ${q} · ${b} = ${tsd(b*q)}`}},
()=>{const a=z(3,60),k=w([10,100,1000]),p=Math.random()<.5;return{t:'Mit 10, 100 und 1000',q:p?`${a} · ${k} = ?`:`${tsd(a*k)} : ${k} = ?`,e:p?a*k:a,x:p?`Häng ${String(k).length-1} Null${k>10?'en':''} an: ${tsd(a*k)}`:`Streich ${String(k).length-1} Null${k>10?'en':''} weg: ${a}`}},
()=>{const a=z(5,40),b=z(3,9),c=z(3,9);return{t:'Punkt vor Strich',q:`${a} + ${b} · ${c} = ?`,e:a+b*c,x:`Zuerst mal: ${b} · ${c} = ${b*c}, dann ${a} + ${b*c} = ${a+b*c}`}},
()=>{const b=z(2,9),c=z(2,9),a=b*c+z(3,40);return{t:'Punkt vor Strich',q:`${a} − ${b} · ${c} = ?`,e:a-b*c,x:`Zuerst mal: ${b} · ${c} = ${b*c}, dann ${a} − ${b*c} = ${a-b*c}`}},
()=>{const b=z(2,9),a=b+z(2,15),c=z(2,9),p=Math.random()<.5,k=p?a+b:a-b;return{t:'Klammern',q:`(${a} ${p?'+':'−'} ${b}) · ${c} = ?`,e:k*c,x:`Klammer zuerst: ${a} ${p?'+':'−'} ${b} = ${k}, dann ${k} · ${c} = ${k*c}`}},
()=>{const a=w([25,50,20,125]),k={25:4,50:2,20:5,125:8}[a],b=z(3,39);return{t:'Geschickt rechnen',q:`${a} · ${b} · ${k} = ?`,e:a*b*k,x:`Tausche: ${a} · ${k} = ${a*k}, dann ${a*k} · ${b} = ${tsd(a*b*k)}`}},
()=>{const s=w([[10,'Zehner'],[100,'Hunderter'],[1000,'Tausender']]),a=z(s[0]*2,s[0]*60)+z(1,s[0]-1),r=Math.round(a/s[0])*s[0];return{t:'Runden',q:`Runde ${tsd(a)} auf ${s[1]}.`,e:r,x:`Schau auf die Stelle rechts daneben: Bis 4 wird abgerundet, ab 5 aufgerundet. Ergebnis: ${tsd(r)}`}},
()=>{const a=z(-15,12),b=z(3,20);return{t:'Temperatur',q:`Am Morgen sind es ${de(a)} °C. Bis Mittag wird es ${b} °C wärmer. Wie warm ist es dann?`,e:a+b,u:'°C',x:`${de(a)} + ${b} = ${de(a+b)}`}},
()=>{const a=z(2,20),b=a+z(1,20);return{t:'Minuszahlen',q:`${a} − ${b} = ?`,e:a-b,x:`Von ${a} bis 0 sind es ${a}, dann noch ${b-a} weiter ins Minus: ${de(a-b)}`}},
()=>{const a=-z(2,20),b=z(2,20),p=Math.random()<.6;return{t:'Minuszahlen',q:`${de(a)} ${p?'+':'−'} ${b} = ?`,e:p?a+b:a-b,x:`Auf der Zahlengeraden von ${de(a)} aus ${b} Schritte nach ${p?'rechts':'links'}: ${de(p?a+b:a-b)}`}},
()=>{const a=z(-10,15),b=-z(2,15),p=Math.random()<.5;return{t:'Minuszahlen',q:`${de(a)} ${p?'+':'−'} ${kl(b)} = ?`,e:p?a+b:a-b,x:p?`Plus und Minus wird Minus: ${de(a)} − ${-b} = ${de(a+b)}`:`Minus und Minus wird Plus: ${de(a)} + ${-b} = ${de(a-b)}`}},
()=>{const a=z(2,10)*w([-1,1]),b=-z(2,10);return{t:'Minuszahlen malnehmen',q:`${kl(a)} · ${kl(b)} = ?`,e:a*b,x:`${a<0?'Minus mal Minus ist Plus':'Plus mal Minus ist Minus'}: ${de(a*b)}`}},
()=>{const b=z(2,10),q=z(2,10),s=w([[-1,1],[1,-1],[-1,-1]]);return{t:'Minuszahlen teilen',q:`${kl(s[0]*b*q)} : ${kl(s[1]*b)} = ?`,e:s[0]*s[1]*q,x:`${s[0]===s[1]?'Gleiche Vorzeichen: Plus':'Verschiedene Vorzeichen: Minus'}. Ergebnis: ${de(s[0]*s[1]*q)}`}},
()=>{const l=new Set();while(l.size<4)l.add(z(-30,8));const a=[...l].sort((p,q)=>p-q);return{t:'Zahlen ordnen',q:'Welche Zahl ist am kleinsten?',a:a.map(de),x:`Sie steht auf der Zahlengeraden am weitesten links: ${a.map(de).join(' &lt; ')}`}},
()=>{const b=z(2,12),a=b+z(1,8);return{t:'Rechteck: Fläche',q:`Wie groß ist der Flächeninhalt?${bild(`<path d="M40 25H220V115H40Z"/>`+tx(130,137,a+' cm')+tx(212,75,b+' cm','end'))}`,e:a*b,u:'cm²',x:`Länge mal Breite: ${a} · ${b} = ${a*b} cm²`}},
()=>{const b=z(2,20),a=b+z(1,12);return{t:'Rechteck: Umfang',q:`Wie groß ist der Umfang?${bild(`<path d="M40 25H220V115H40Z"/>`+tx(130,137,a+' cm')+tx(212,75,b+' cm','end'))}`,e:2*(a+b),u:'cm',x:`Alle vier Seiten zusammen: 2 · (${a} + ${b}) = ${2*(a+b)} cm`}},
()=>{const a=z(3,12),p=Math.random()<.5;return{t:'Quadrat',q:`Ein Quadrat hat ${a} cm lange Seiten. Wie groß ist ${p?'der Umfang':'der Flächeninhalt'}?`,e:p?4*a:a*a,u:p?'cm':'cm²',x:p?`4 · ${a} = ${4*a} cm`:`${a} · ${a} = ${a*a} cm²`}},
()=>{const b=w([2,3,5,9,10]),q=z(11,60),g=b*q,s=new Set([g]);while(s.size<4){const n=g+z(-25,25);if(n>b&&n%b)s.add(n)}return{t:'Teilbarkeit',q:`Welche Zahl kann man durch ${b} teilen, ohne Rest?`,a:[...s].map(String),x:(b===3||b===9?`Die Quersumme von ${g} ist durch ${b} teilbar`:b===2?`${g} ist eine gerade Zahl`:`${g} endet auf ${g%10}`)+`: ${g} : ${b} = ${q}`}},
()=>{const p=w([7,11,13,17,19,23,29,31,37,41,43,47]),o=mische([9,15,21,25,27,33,35,39,45,49]).slice(0,3);return{t:'Primzahlen',q:'Welche Zahl ist eine Primzahl?',a:[p,...o].map(String),x:`${p} kann man nur durch 1 und ${p} teilen`}},
()=>{const g=z(2,6),[a,b]=w([[2,3],[3,4],[2,5],[3,5],[4,5],[1,2],[1,3]]);return{t:'Größter gemeinsamer Teiler',q:`Was ist die größte Zahl, durch die man ${a*g} und ${b*g} teilen kann?`,e:g,x:`${a*g} : ${g} = ${a} und ${b*g} : ${g} = ${b}. Weiter geht es nicht`}},
()=>{const a=z(2,5),b=z(2,5),c=z(2,3);return{t:'Möglichkeiten zählen',q:`${w(NAM)} hat ${a} T-Shirts, ${b} Hosen und ${c} Mützen. Wie viele verschiedene Outfits aus T-Shirt, Hose und Mütze gibt es?`,e:a*b*c,x:`${a} · ${b} · ${c} = ${a*b*c}`}},
()=>{const x=z(3,20),b=z(2,9),c=z(3,30);return{t:'Zahlenrätsel',q:`Ich denke mir eine Zahl, nehme sie mal ${b} und zähle ${c} dazu. Es kommt ${x*b+c} heraus. Welche Zahl war es?`,e:x,x:`Rückwärts: ${x*b+c} − ${c} = ${x*b}, dann ${x*b} : ${b} = ${x}`}},
()=>{const n=z(2,8),p=z(2,12),m=n+z(1,6);return{t:'Dreisatz',q:`${n} Eintrittskarten kosten ${n*p} €. Wie viel kosten ${m} Karten?`,e:m*p,u:'€',x:`1 Karte kostet ${n*p} : ${n} = ${p} €, ${m} Karten kosten ${m} · ${p} = ${m*p} €`}},
];
/* ---------- Klasse 6 bis zum Halbjahr: leichte Brüche ---------- */
const kreis=(a,b)=>{const T=k=>{const q=k/b*2*Math.PI;return`${(130+60*Math.sin(q)).toFixed(1)} ${(75-60*Math.cos(q)).toFixed(1)}`};return bild(Array.from({length:b},(_,k)=>`<path style="fill:${k<a?'#ffb84d':'#fff'}" d="M130 75L${T(k)}A60 60 0 0 1 ${T(k+1)}Z"/>`).join(''))};
const LB=[[1,2],[1,3],[2,3],[1,4],[3,4],[1,5],[2,5],[3,5],[4,5],[1,6],[5,6],[3,8],[5,8]];
const M6=[
()=>{const b=z(3,8),a=z(1,b-1),s=new Set([a+'/'+b]),l=[];[[b-a,b],[a,b+1],[a+1,b],[a,b-a+b],[1,b+2]].forEach(([p,q])=>{if(l.length<3&&p*b!==a*q&&!s.has(p+'/'+q)){s.add(p+'/'+q);l.push(br(p,q))}});return{t:'Brüche erkennen',q:`Welcher Bruchteil ist orange?${kreis(a,b)}`,a:[br(a,b),...l],x:`${a} von ${b} gleich großen Teilen: ${br(a,b)}`}},
()=>{const b=z(4,12),a=z(1,b-2),c=z(1,b-1-a);return{t:'Brüche plus',q:`${br(a,b)} + ${br(c,b)} = ?`,a:wahl([a+c,b],[[a+c,2*b],[a+c+1,b],[a*c,b],[a+c-1,b]],br),x:`Gleicher Nenner: nur die Zähler zusammenzählen. ${br(a+c,b)}${ggt(a+c,b)>1?' = '+bk(a+c,b):''}`}},
()=>{const b=z(4,12),a=z(2,b-1),c=z(1,a-1);return{t:'Brüche minus',q:`${br(a,b)} − ${br(c,b)} = ?`,a:wahl([a-c,b],[[a+c,b],[a-c+1,b],[a-c,2*b],[a-c+2,b]],br),x:`Gleicher Nenner: nur die Zähler abziehen. ${br(a-c,b)}${ggt(a-c,b)>1?' = '+bk(a-c,b):''}`}},
()=>{const b=z(2,5),k=z(2,3),n=b*k,p=Math.random()<.6,a=1;let c;do c=z(1,n-1);while(ggt(c,n)>1||(!p&&c>=k));const Z=p?k+c:k-c;return{t:'Brüche '+(p?'plus':'minus'),q:`${br(a,b)} ${p?'+':'−'} ${br(c,n)} = ?`,a:wahl([Z,n],[[p?a+c:Math.abs(a-c)||2,p?b+n:n],[Z+1,n],[Z+2,n],[p?a+c:Z+3,n]],br),x:`Mach zuerst die Nenner gleich: ${br(a,b)} = ${br(k,n)}. Dann ${br(k,n)} ${p?'+':'−'} ${br(c,n)} = ${br(Z,n)}${ggt(Z,n)>1?' = '+bk(Z,n):''}`}},
()=>{const[a,b]=w(LB),k=z(2,5);return{t:'Erweitern',q:`Welche Zahl fehlt? ${br(a,b)} = ${br('?',b*k)}`,e:a*k,x:`Unten wurde mal ${k} gerechnet, also oben auch: ${a} · ${k} = ${a*k}`}},
()=>{const[a,b]=w(LB),k=z(2,5);return{t:'Kürzen',q:`Welche Zahl fehlt? ${br(a*k,b*k)} = ${br('?',b)}`,e:a,x:`Unten wurde durch ${k} geteilt, also oben auch: ${a*k} : ${k} = ${a}`}},
()=>{const b=z(5,12),l=mische(Array.from({length:b-1},(_,k)=>k+1)).slice(0,4).sort((p,q)=>q-p);return{t:'Brüche vergleichen',q:'Welcher Bruch ist am größten?',a:l.map(a=>br(a,b)),x:`Bei gleichem Nenner zählt der Zähler: ${l[0]} ist am größten`}},
()=>{const l=mische([2,3,4,5,6,8,10]).slice(0,4).sort((p,q)=>p-q);return{t:'Brüche vergleichen',q:'Welcher Bruch ist am größten?',a:l.map(b=>br(1,b)),x:`Je weniger Teile, desto größer ist jedes Stück: ${br(1,l[0])}`}},
()=>{const[a,b]=w(LB),k=z(2,8),[u,n]=w([['Euro','€'],['Kindern','Kinder'],['Minuten','Minuten'],['Metern','m']]);return{t:'Bruchteile',q:`Wie viel sind ${br(a,b)} von ${b*k} ${u}?`,e:a*k,u:n,x:`${b*k} : ${b} = ${k}${a>1?`, dann ${k} · ${a} = ${a*k}`:''}`}},
()=>{const g=z(1,4),[a,b]=w(LB),Z=g*b+a;return{t:'Gemischte Zahlen',q:`Welche Zahl gehört nach oben? ${g} ${br(a,b)} = ${br('?',b)}`,e:Z,x:`${g} Ganze sind ${br(g*b,b)}, dazu ${br(a,b)}: ${br(Z,b)}`}},
()=>{const b=z(3,10),a=z(1,b-1);return{t:'Bis zum Ganzen',q:`${br(a,b)} vom Kuchen ist schon gegessen. Wie viel ist noch da?`,a:wahl([b-a,b],[[a,b],[b-a+1,b],[1,b+1],[b-a,2*b]],br),x:`Der ganze Kuchen ist ${br(b,b)}. ${br(b,b)} − ${br(a,b)} = ${br(b-a,b)}${ggt(a,b)>1?' = '+bk(b-a,b):''}`}},
];
const M=[...M1,...M5,...M6];
/* Von 20 Aufgaben kommen etwa 6 aus Klasse 1 bis 4, 9 aus Klasse 5 und 5 leichte Brüche aus der 6. */
const matheListe=()=>{const r=Math.random();return r<.3?M1:r<.75?M5:M6};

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
function eine(fach){let f;for(let k=0;k<30;k++){f=w(fach==='englisch'?E:matheListe())();const s=f.t+f.q;if(!zul.includes(s)&&!(fach!=='englisch'&&zul.slice(-3).some(q=>q.startsWith(f.t)))){zul.push(s);if(zul.length>60)zul.shift();break}}
 f.fach=fach;if(f.a){const r=f.a[0];f.a=mische([...new Set(f.a)]);f.r=f.a.indexOf(r)}return f}
const wert=s=>{s=String(s).trim().replace(/\s/g,'').replace(/−/g,'-').replace(',','.');return/^-?(\d+\.?\d*|\.\d+)$/.test(s)?+s:NaN};
const stimmt=(f,s)=>Math.abs(wert(s)-f.e)<1e-6;
return{eine,stimmt,de,M,E,E_,V,VOK}})();
