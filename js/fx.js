/* Leben im Spiel: Sachen zum Antippen (Licht, Musik, Fernseher, Küchengeräte, Tiere),
   Dampf und Blubberblasen, dazu Puff-Wölkchen, Sternchen und Konfetti. */
const FX=(()=>{
 const RUN=new WeakMap(),B={};
 const put=(bases,b)=>bases.forEach(base=>(SRT.made[base]||[base]).forEach(id=>{if(ITEM[id])B[id]=b}));
 const st=a=>`style="${a}"`;
 const NC=['#e05a47','#4fa3e0','#8cc96b','#f2b33d','#9b7ad8'];

 /* ---------- Bausteine ---------- */
 const glow=(x,y,r,g='fxGlow')=>`<circle class="n fxg" cx="${x}" cy="${y}" r="${r}" fill="url(#${g})"/>`;
 const steam=(x,y,n=3,s=1,c='#cfd6dd')=>`<g transform="translate(${x} ${y}) scale(${s})">${Array.from({length:n},(_,k)=>`<path class="fxs" d="M${((k-(n-1)/2)*11).toFixed(0)} 0q-7 -9 0 -18t0 -18" ${st(`animation-delay:${(k*2.4/n).toFixed(2)}s;fill:none;stroke:${c};stroke-width:6;stroke-linecap:round`)}/>`).join('')}</g>`;
 const noteG=c=>`<path d="M5 -1V-24q9 3 9 12" ${st(`fill:none;stroke:${c};stroke-width:3.6;stroke-linecap:round`)}/><ellipse class="n" cx="0" cy="0" rx="7" ry="5.2" transform="rotate(-22)" fill="${c}"/>`;
 const notes=(x,y,n=3,burst)=>`<g transform="translate(${x} ${y})">${Array.from({length:n},(_,k)=>`<g class="fxn${burst?' b':''}" ${st(`animation-delay:${(burst?k*.14:k*.7).toFixed(2)}s;--dx:${[-26,22,-8,32,-18][k%5]}px`)}>${noteG(NC[(k+(burst?2:0))%5])}</g>`).join('')}</g>`;
 const bubbles=(x,y,h,n=3,w=10)=>`<g transform="translate(${x} ${y})">${Array.from({length:n},(_,k)=>`<circle class="n fxu" cx="${((k%2?1:-1)*w*k/n).toFixed(0)}" cy="0" r="${4+(k%2)*2}" fill="#fff" ${st(`animation-delay:${(k*2.6/n).toFixed(2)}s;--h:${h}`)}/>`).join('')}</g>`;
 const spin=(x,y,inner,cls='fx-spin',sy=1)=>`<g transform="translate(${x} ${y}) scale(1 ${sy})"><g class="${cls}">${inner}</g></g>`;
 const flame=(x,y,s=1,c='#ffd23f')=>`<g transform="translate(${x} ${y}) scale(${s})"><g class="fxf"><path class="n" d="M0 0C-26 0 -32 -26 -18 -48C-14 -36 -8 -34 -6 -40C-8 -62 4 -84 18 -96C12 -74 30 -60 28 -36C26 -12 16 0 0 0Z" fill="${c}" opacity=".9"/></g>${[-14,6,18].map((dx,k)=>`<circle class="n fxk" cx="${dx}" cy="-70" r="4" fill="#ffb347" ${st(`animation-delay:${k*.5}s`)}/>`).join('')}</g>`;
 const stars=(x,y,n=6)=>`<g transform="translate(${x} ${y})">${Array.from({length:n},(_,k)=>{const a=k/n*Math.PI*2-Math.PI/2;return`<path class="fxsp" d="${STAR(0,0,10)}" fill="#ffd23f" ${st(`stroke-width:2.5;--dx:${(Math.cos(a)*60).toFixed(0)}px;--dy:${(Math.sin(a)*60).toFixed(0)}px;animation-delay:${(k*.04).toFixed(2)}s`)}/>`}).join('')}</g>`;
 const scr=(x,y,w,h,inner)=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" overflow="hidden">${inner}</svg>`;
 const cloud=(y,s=1)=>`<g class="fxmv" ${st('--mx:260px')}><g transform="translate(0 ${y}) scale(${s})"><path class="n" d="M-30 0q-14 0 -14 -12t14 -12q4 -12 18 -11q8 -9 20 -2q14 -2 16 12q12 2 10 14Z" fill="#fff" opacity=".95"/></g></g>`;

 /* Fernsehprogramme (w×h Bildschirm) */
 const fish=(c)=>`<path class="n" d="M0 0q14 -12 30 0q-16 12 -30 0ZM0 0l-10 -8v16Z" fill="${c}"/><circle class="n" cx="22" cy="-2" r="2" fill="#1b1f24"/>`;
 const TVCH=[
  (w,h)=>cloud(h*.24,.8),
  (w,h)=>`<rect class="n" width="${w}" height="${h}" fill="#2f8fc4"/><rect class="n" y="${h-16}" width="${w}" height="16" fill="#f2d79a"/>`
   +[w*.15,w*.8].map(x=>`<path class="n" d="M${x} ${h-14}q-10 -22 0 -44q8 22 2 44Z" fill="#2a9d8f"/>`).join('')
   +`<g transform="translate(${w*.2} ${h*.42})"><g class="fxsw" ${st(`--mx:${w*.5}px`)}>${fish('#f2a65a')}</g></g><g transform="translate(${w*.6} ${h*.66}) scale(-.8 .8)"><g class="fxsw" ${st(`--mx:${w*.45}px;animation-delay:-1.4s`)}>${fish('#ff5d73')}</g></g>`
   +bubbles(w*.85,h-20,h-26,3,6),
  (w,h)=>`<rect class="n" width="${w}" height="${h}" fill="#1b2a5a"/>`+Array.from({length:9},(_,k)=>`<circle class="n fxt" cx="${(k*37+11)%w}" cy="${(k*23+9)%(h-10)}" r="2.6" fill="#fff" ${st(`animation-delay:${(k*.3).toFixed(1)}s`)}/>`).join('')
   +`<circle class="n" cx="${w*.8}" cy="${h*.3}" r="${h*.16}" fill="#f2b33d"/><ellipse class="n" cx="${w*.8}" cy="${h*.3}" rx="${h*.27}" ry="${h*.06}" fill="none" ${st('stroke:#ffd9a0;stroke-width:3')}/>`
   +`<g transform="translate(${w*.15} ${h*.85}) rotate(-35)"><g class="fxsw" ${st(`--mx:${w*.45}px`)}><path class="n" d="M0 -10h26q14 10 0 20h-26Z" fill="#e6e9ec"/><path class="n" d="M0 -10l-10 -6v32l10 -6Z" fill="#e05a47"/><circle class="n" cx="16" cy="0" r="4" fill="#5ad1ff"/><path class="n fxt" d="M-10 -4l-14 4l14 4Z" fill="#ffb347"/></g></g>`,
  (w,h)=>`<rect class="n" width="${w}" height="${h}" fill="#ffd1dc"/><rect class="n" y="${h-18}" width="${w}" height="18" fill="#8cc96b"/>`
   +`<g transform="translate(${w*.3} ${h-30})"><g class="fxbo" ${st(`--my:-${h*.5}px`)}><circle class="n" r="12" fill="#ff5d73"/><path class="n" d="M-12 0a12 12 0 0 0 24 0Z" fill="#fff" opacity=".6"/></g></g>`
   +`<g transform="translate(${w*.68} ${h-18})"><path class="n" d="M-16 0v-26h32v26Z" fill="#9b7ad8"/><path class="n" d="M-20 -26l20 -18l20 18Z" fill="#e05a47"/></g>`,
  (w,h)=>`<rect class="n" width="${w}" height="${h}" fill="#1b1f24"/><path class="n" d="M${w*.1} ${h*.1}h${w*.22}l-${w*.3} ${h*.8}h-${w*.04}Z" fill="#fff" opacity=".08"/>`
 ];
 const LAPCH=[
  ()=>'',
  (w,h)=>`<rect class="n" width="${w}" height="${h}" fill="#fff8ec"/>`+['#ff5d73','#ffd23f','#8cc96b','#4fa3e0','#9b7ad8'].map((c,k)=>`<rect class="n" x="${8+k*20}" y="${h*.2}" width="14" height="${h*.6}" rx="5" fill="${c}"/>`).join('')+`<path class="n fxt" d="${HEART(w-18,14,8)}" fill="#ff5d73"/>`,
  (w,h)=>`<rect class="n" width="${w}" height="${h}" fill="#26306b"/><rect class="n" y="${h-10}" width="${w}" height="10" fill="#8cc96b"/>`+`<g transform="translate(${w*.25} ${h-12})"><g class="fxbo" ${st(`--my:-${h*.55}px`)}><path class="n" d="${STAR(0,-10,10)}" fill="#ffd23f"/></g></g><g transform="translate(${w*.6} ${h-10})"><rect class="n" x="0" y="-16" width="16" height="16" fill="#e05a47"/><rect class="n" x="22" y="-26" width="16" height="26" fill="#4fa3e0"/></g>`
 ];

 /* ---------- Was welche Sache kann ---------- */
 const lamp=(x,y,r)=>({k:'tog',def:true,snd:'on',back:(o,on)=>on?glow(x,y,r):''});
 put(['lampe'],lamp(0,-212,105));put(['lampe_bogen'],lamp(85,-240,95));put(['lampe_pilz'],lamp(0,-128,112));
 put(['lampe_weiss'],lamp(0,-232,100));put(['lampe_lava'],lamp(0,-75,64));
 put(['haengelampe','haenge_korb'],lamp(0,-38,95));put(['haenge_kugel','haenge_papier'],lamp(0,-76,95));
 put(['kronleuchter'],{k:'tog',def:true,snd:'on',back:(o,on)=>on?glow(0,-200,125):'',
  front:(o,on)=>on?[-70,-35,0,35,70].map((x,k)=>`<g transform="translate(${x} -224)"><g class="fxf" ${st(`animation-delay:${k*.13}s`)}><ellipse class="n" cx="0" cy="-4" rx="5" ry="9" fill="#ffd23f"/></g></g>`).join(''):''});
 put(['laterne'],{k:'tog',def:true,snd:'on',back:(o,on)=>on?glow(0,-82,74):'',front:(o,on)=>on?`<g transform="translate(0 -66)"><g class="fxf"><path class="n" d="M0 0q-10 -14 0 -32q10 18 0 32Z" fill="#ffd23f"/></g></g>`:''});
 put(['lichterkette'],{k:'tog',def:true,snd:'on',front:(o,on)=>on?Array.from({length:9},(_,k)=>{const t=(k+.5)/9,x=-150+300*t,y=-100+400*t*(1-t);return`<circle class="n fxt" cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="17" fill="url(#fxGlow)" ${st(`animation-delay:${(k*.27).toFixed(2)}s`)}/>`}).join(''):''});
 put(['disco'],{k:'tog',def:true,snd:'music',back:(o,on)=>on?glow(0,-180,130,'fxDisco'):'',
  front:(o,on)=>on?spin(0,-180,['#ff5d73','#ffd23f','#5ec7c2','#9b7ad8','#8cc96b','#4fa3e0'].map((c,k)=>{const a=k*Math.PI/3;return`<circle class="n" cx="${(Math.cos(a)*80).toFixed(0)}" cy="${(Math.sin(a)*80).toFixed(0)}" r="10" fill="${c}" opacity=".9"/>`}).join(''),'fx-spin',.45):''});
 put(['radio'],{k:'tog',def:false,snd:'music',front:(o,on)=>on?notes(24,-96,3):'',cls:(o,on)=>on?' fxb-dance':''});
 put(['plattenspieler'],{k:'tog',def:false,snd:'music',
  front:(o,on)=>on?spin(-14,-50,'<circle class="n" cx="30" cy="0" r="5" fill="#fff" opacity=".85"/><circle class="n" cx="-22" cy="0" r="3.5" fill="#fff" opacity=".55"/>','fx-spin fast',.26)+notes(44,-72,3):''});
 put(['tv'],{k:'ch',n:TVCH.length,snd:'beep',front:o=>{const c=TVCH[(o.ch||0)%TVCH.length](196,122);return c?scr(-98,-180,196,122,c):''}});
 put(['laptop'],{k:'ch',n:LAPCH.length,snd:'beep',front:o=>{const c=LAPCH[(o.ch||0)%LAPCH.length](116,66);return c?scr(-58,-96,116,66,c):''}});
 put(['konsole'],{k:'one',dur:1400,snd:'game',cls:(o,on,run)=>run?' fxb-sh':'',front:(o,on,run)=>run?stars(0,-60,5):''});
 put(['kaffeemaschine'],{k:'one',dur:3200,snd:'brew',front:(o,on,run)=>run?`<path class="fxc" d="M0 -82V-58" ${st('fill:none;stroke:#7a4a2c;stroke-width:7;stroke-dasharray:10 8')}/>`+steam(0,-64,2,.8):''});
 put(['toaster'],{k:'one',dur:1150,snd:'toast',front:(o,on,run)=>run?`<g class="fxp">${[-19,19].map(x=>`<rect x="${x-12}" y="-118" width="24" height="28" rx="7" fill="#e8b86d" ${st('stroke-width:3.5')}/><rect class="n" x="${x-8}" y="-114" width="16" height="20" rx="5" fill="#f6d9a6"/>`).join('')}</g>`:''});
 put(['mikrowelle'],{k:'one',dur:3000,snd:'micro',front:(o,on,run)=>run?`<rect class="n fxg" x="-52" y="-78" width="72" height="52" rx="4" fill="#ffd56b" opacity=".55"/><g transform="translate(-22 -36)"><g class="fxsw" ${st('--mx:14px')}><ellipse class="n" cx="0" cy="2" rx="14" ry="4" fill="#fff8ec"/><circle class="n" cx="0" cy="-6" r="7" fill="#e05a47"/></g></g>`:''});
 put(['wasserkocher'],{k:'one',dur:3500,snd:'kettle',front:(o,on,run)=>run?steam(-44,-112,3,.9):'',cls:(o,on,run)=>run?' fxb-rum':''});
 put(['mixer'],{k:'one',dur:2000,snd:'whirr',cls:(o,on,run)=>run?' fxb-sh':'',
  front:(o,on,run)=>run?spin(0,-88,'<ellipse class="n" cx="0" cy="0" rx="20" ry="8" fill="#fff" opacity=".5"/><circle class="n" cx="13" cy="0" r="5" fill="#e05a47"/><circle class="n" cx="-12" cy="2" r="4" fill="#f2d15c"/>','fx-spin fast',.6):''});
 /* Herd: glühende Platten (3D-Oberseite, je nach Blickrichtung) und Dampf aus dem Topf */
 put(['herd','herd_retro','herd_schwarz','herd_mint'],{k:'tog',def:false,snd:'on',front:(o,on)=>{if(!on)return'';
  const sd=typeof itemVar==='function'&&itemVar(o)?-1:1,T=(u,t)=>[(-78+156*u+21.6*sd*t).toFixed(1),(-150-43.2*t).toFixed(1)];
  return[[.28,.3],[.72,.3],[.72,.72]].map(([u,t])=>{const[x,y]=T(u,t);return`<ellipse class="n fxg" cx="${x}" cy="${y}" rx="25" ry="9" fill="#ff8a3d" opacity=".5"/><ellipse class="n" cx="${x}" cy="${y}" rx="15" ry="5" fill="#ff4d2e"/><ellipse class="n" cx="${x}" cy="${y}" rx="8" ry="2.6" fill="#ffb347"/>`}).join('')
   +(()=>{const[x,y]=T(.28,.72);return steam(+x,+y-42,3,.85)})()}});
 put(['waschmaschine','waschmaschine_bunt','trockner'],{k:'tog',def:false,snd:'wash',cls:(o,on)=>on?' fxb-rum':'',
  front:(o,on)=>on?`<g transform="translate(0 -78)"><circle class="n" r="41" fill="#7fc3e0" opacity=".92"/>${spin(0,0,['#f49ac1','#f2d15c','#8cc96b','#fff'].map((c,k)=>{const a=k*Math.PI/2;return`<ellipse class="n" cx="${(Math.cos(a)*19).toFixed(0)}" cy="${(Math.sin(a)*19).toFixed(0)}" rx="14" ry="8" fill="${c}"/>`}).join(''),'fx-spin fast')}<path class="n" d="M-26 -22q10 -10 26 -12" ${st('fill:none;stroke:#fff;stroke-width:5;opacity:.6')}/></g>`:''});
 put(['aquarium'],{k:'idle',front:()=>bubbles(32,-62,100,3,10)});
 put(['fischglas'],{k:'idle',front:()=>bubbles(-20,-36,70,3,8)});
 put(['uhr'],{k:'idle',front:()=>`<g transform="translate(0 -55)"><g class="fx-tick"><path d="M0 5V-36" ${st('fill:none;stroke:#e05a47;stroke-width:2.8;stroke-linecap:round')}/></g><circle class="n" cx="0" cy="0" r="3.6" fill="#e05a47"/></g>`});
 put(['lagerfeuer'],{k:'idle',back:()=>glow(0,-84,118,'fxFire'),front:()=>flame(0,-30,1)});
 put(['grill'],{k:'idle',front:()=>steam(-6,-150,3,1.15,'#c9cfd6')});
 put(['cappuccino'],{k:'idle',front:()=>steam(0,-70,2,.75)});
 put(['kakao'],{k:'idle',front:()=>steam(0,-96,2,.75)});
 put(['ballon'],{k:'idle',cls:()=>' fxb-bob'});
 put(['gitarre'],{k:'one',dur:2000,snd:'strum',front:(o,on,run)=>run?notes(32,-150,4,1):'',cls:(o,on,run)=>run?' fxb-dance':''});
 put(['trommel'],{k:'one',dur:1600,snd:'drum',front:(o,on,run)=>run?notes(0,-124,3,1):'',cls:(o,on,run)=>run?' fxb-bump':''});
 put(['xylophon'],{k:'one',dur:2000,snd:'xylo',front:(o,on,run)=>run?notes(0,-92,4,1):''});
 put(['klavier'],{k:'one',dur:2200,snd:'piano',front:(o,on,run)=>run?notes(0,-300,4,1):''});
 put(['mikrofon'],{k:'one',dur:2000,snd:'sing',front:(o,on,run)=>run?notes(44,-232,3,1):''});
 put(['kasse'],{k:'one',dur:1100,snd:'kaching',front:(o,on,run)=>run?stars(80,-238,6):''});
 put(['geschenk'],{k:'one',dur:1300,snd:'gift',cls:(o,on,run)=>run?' fxb-wig':'',use:o=>confetti(o.x,o.y-125*o.s)});
 const pet=s=>({k:'one',dur:1050,snd:s,cls:(o,on,run)=>run?' fxb-hop':' fxb-br'});
 put(['katze'],pet('meow'));put(['hund','welpe'],pet('woof'));put(['hase','hamster','igel','schildkroete'],pet('squeak'));
 put(['vogel','papagei'],pet('tweet'));put(['pony'],pet('neigh'));put(['eule'],pet('hoot'));

 /* ---------- Töne ---------- */
 function tone(f,at,dur,{w='triangle',g=.13,to=null}={}){
  const T=AC.currentTime+at,o=AC.createOscillator(),gn=AC.createGain();o.type=w;o.frequency.setValueAtTime(f,T);
  if(to)o.frequency.exponentialRampToValueAtTime(to,T+dur);
  gn.gain.setValueAtTime(.0001,T);gn.gain.exponentialRampToValueAtTime(g,T+.012);gn.gain.exponentialRampToValueAtTime(.0001,T+dur);
  o.connect(gn).connect(AC.destination);o.start(T);o.stop(T+dur+.05);
 }
 const seq=(fs,gap,dur,opt)=>fs.forEach((f,k)=>tone(f,k*gap,dur,opt));
 function sound(t){
  if(!t||(S&&S.snd===false))return;
  try{AC=AC||new(window.AudioContext||window.webkitAudioContext)();if(AC.state==='suspended')AC.resume();
   ({on:()=>seq([880,1320],.06,.12),off:()=>seq([660,440],.06,.12),
    music:()=>seq([523,659,784,659,698,880,784,523],.15,.22,{w:'sine',g:.12}),
    beep:()=>seq([988,1318],.07,.08,{w:'square',g:.05}),
    game:()=>seq([660,880,660,1320],.08,.08,{w:'square',g:.05}),
    brew:()=>[150,120,170,135,160,125,150].forEach((f,k)=>tone(f,k*.32,.2,{w:'sine',g:.12})),
    toast:()=>{tone(220,0,.1,{w:'square',g:.06,to:110});tone(900,.03,.12,{g:.1})},
    micro:()=>{tone(118,0,2.7,{w:'sine',g:.05});tone(1568,2.8,.8,{w:'sine',g:.12});tone(2093,2.8,.9,{w:'sine',g:.08})},
    kettle:()=>{tone(260,0,3,{w:'sine',g:.05,to:900});tone(1200,3.1,.08,{w:'square',g:.04})},
    whirr:()=>tone(160,0,1.9,{w:'sawtooth',g:.035,to:300}),
    wash:()=>{tone(70,0,1.1,{w:'square',g:.03});seq([880,1320],.06,.12)},
    strum:()=>seq([196,247,294,392,494,659],.03,.7),
    drum:()=>{tone(120,0,.3,{w:'sine',g:.35,to:55});tone(120,.28,.3,{w:'sine',g:.3,to:55});tone(160,.5,.25,{w:'sine',g:.3,to:70})},
    xylo:()=>seq([1047,1175,1319,1568,1760],.1,.35,{w:'sine',g:.12}),
    piano:()=>{[523,659,784].forEach(f=>tone(f,0,.9,{g:.08}));[587,740,880].forEach(f=>tone(f,.4,.9,{g:.08}))},
    sing:()=>seq([523,659,523,784,659],.18,.24,{w:'sine',g:.12}),
    kaching:()=>{seq([1319,1760,2637],.06,.2);tone(220,0,.05,{w:'square',g:.05})},
    gift:()=>seq([784,988,1175,1568],.07,.16),
    meow:()=>{tone(700,0,.12,{to:900,g:.1});tone(900,.12,.28,{to:520,g:.1})},
    woof:()=>{tone(320,0,.14,{w:'square',g:.06,to:170});tone(300,.2,.14,{w:'square',g:.06,to:160})},
    squeak:()=>{tone(1800,0,.07,{w:'sine',to:2500});tone(1900,.1,.07,{w:'sine',to:2600})},
    tweet:()=>[0,.1,.2].forEach(a=>tone(2200,a,.07,{w:'sine',to:2900,g:.08})),
    neigh:()=>{tone(500,0,.18,{w:'sawtooth',g:.05,to:900});tone(900,.18,.35,{w:'sawtooth',g:.05,to:400})},
    hoot:()=>{tone(420,0,.28,{w:'sine',to:380});tone(400,.38,.36,{w:'sine',to:350})},
    door:()=>{tone(300,0,.22,{w:'sine',g:.08,to:520});tone(140,.02,.08,{w:'square',g:.03})},
    plopp:()=>tone(420,0,.12,{w:'sine',g:.14,to:860}),
    boing:()=>{tone(180,0,.22,{w:'sine',g:.2,to:420});tone(180,.42,.2,{w:'sine',g:.14,to:380});tone(180,.8,.16,{w:'sine',g:.09,to:340})},
    knall:()=>{tone(900,0,.06,{w:'square',g:.12,to:120});tone(140,.02,.16,{w:'square',g:.1,to:60})},
    ratsch:()=>[0,.05,.1,.15].forEach((a,k)=>tone(1400+k*300,a,.05,{w:'sawtooth',g:.05,to:700})),
    raschel:()=>[0,.07,.15,.21].forEach((a,k)=>tone(2100-k*240,a,.05,{w:'sawtooth',g:.025,to:1300})),
    mampf:()=>[0,.12].forEach(a=>tone(260,a,.08,{w:'square',g:.07,to:130})),
    gluck:()=>[0,.16].forEach(a=>tone(300,a,.13,{w:'sine',g:.16,to:560})),
    blubb:()=>[0,.13,.24,.4].forEach((a,k)=>tone(320+k*70,a,.1,{w:'sine',g:.12,to:620+k*80})),
    wasser:()=>[0,.18,.36,.54,.72,.9].forEach((a,k)=>tone(700+(k%3)*160,a,.16,{w:'sine',g:.05,to:460})),
    spuel:()=>{tone(700,0,1.3,{w:'sawtooth',g:.035,to:120});tone(300,.9,.4,{w:'sine',g:.1,to:520})},
    spray:()=>tone(3200,0,.35,{w:'sawtooth',g:.022,to:2300}),
    rasier:()=>{tone(150,0,.45,{w:'sawtooth',g:.04});tone(2400,.05,.25,{w:'sawtooth',g:.015,to:1700})},
    strich:()=>tone(900,0,.22,{w:'triangle',g:.05,to:1500}),
    klingel:()=>{seq([1568,2093],.12,.5,{w:'sine',g:.12})},
    hupe:()=>[0,.22].forEach(a=>{tone(392,a,.15,{w:'square',g:.05});tone(494,a,.15,{w:'square',g:.05})}),
    schnapp:()=>{tone(1500,0,.04,{w:'square',g:.08});tone(700,.07,.05,{w:'square',g:.08})},
    shut:()=>{tone(170,0,.1,{w:'sine',g:.16,to:90});tone(900,.02,.04,{w:'square',g:.02})}
   }[t]||(()=>{}))();
  }catch(e){}
 }

 /* ---------- Puff, Sterne, Konfetti (in der Welt) ---------- */
 const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
 function addFx(html,ms){const L=document.getElementById('fx');if(!L||calm())return;const g=document.createElementNS('http://www.w3.org/2000/svg','g');g.innerHTML=html;L.appendChild(g);setTimeout(()=>g.remove(),ms)}
 function poof(x,y,s=1){addFx(`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)}) scale(${s.toFixed(2)})" class="fxpf">${Array.from({length:8},(_,k)=>{const a=k/8*Math.PI*2+.3;return`<circle r="${15+(k%3)*6}" fill="#fff" stroke="#e3dccf" stroke-width="3" style="--dx:${(Math.cos(a)*52).toFixed(0)}px;--dy:${(Math.sin(a)*34-8).toFixed(0)}px"/>`}).join('')}</g>`,750)}
 function sparkle(x,y){addFx(`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${Array.from({length:7},(_,k)=>{const a=k/7*Math.PI*2-Math.PI/2;return`<path class="fxsp" d="${STAR(0,0,13)}" fill="#ffd23f" stroke="#3b2622" stroke-width="3" style="--dx:${(Math.cos(a)*80).toFixed(0)}px;--dy:${(Math.sin(a)*80).toFixed(0)}px;animation-delay:${(k*.03).toFixed(2)}s"/>`}).join('')}</g>`,1100)}
 function confetti(x,y,n=34){const C=['#ff5d73','#ffd23f','#5ec7c2','#9b7ad8','#8cc96b','#4fa3e0','#ff8fa3'];
  addFx(`<g transform="translate(${x.toFixed(0)} ${y.toFixed(0)})">${Array.from({length:n},(_,k)=>{const dx=(Math.random()*2-1)*240,dy=-130-Math.random()*210,r=(Math.random()*2-1)*560;
   return`<rect class="fxcf" x="-6" y="-4" width="${k%3?13:9}" height="${k%3?7:9}" rx="2" fill="${C[k%C.length]}" style="--dx:${dx.toFixed(0)}px;--dy:${dy.toFixed(0)}px;--r:${r.toFixed(0)}deg;animation-delay:${(Math.random()*.12).toFixed(2)}s"/>`}).join('')}</g>`,1700)}

 /* Konfetti über allem (z. B. über dem Aufgaben-Fenster), x/y in Bildschirm-Pixeln */
 function confettiDom(x,y,n=40){if(calm())return;const C=['#ff5d73','#ffd23f','#5ec7c2','#9b7ad8','#8cc96b','#4fa3e0','#ff8fa3'];
  const d=document.createElement('div');d.id='dconf';
  d.innerHTML=Array.from({length:n},(_,k)=>`<i style="left:${x}px;top:${y}px;background:${C[k%C.length]};--dx:${((Math.random()*2-1)*220).toFixed(0)}px;--dy:${(-120-Math.random()*200).toFixed(0)}px;--r:${((Math.random()*2-1)*600).toFixed(0)}deg;animation-delay:${(Math.random()*.12).toFixed(2)}s"></i>`).join('');
  document.body.appendChild(d);setTimeout(()=>d.remove(),1800)}

 /* ---------- Schnittstelle ---------- */
 const of=o=>o&&o.k==='i'?B[o.r]||null:null;
 const isOn=(o,b)=>b.k==='tog'&&b.def&&Tag.nacht()?Tag.an(o):b.k==='tog'?(o.on===undefined?b.def:!!o.on):true;
 const running=o=>(RUN.get(o)||0)>Date.now();
 function parts(o){const b=of(o);if(!b)return null;const on=isOn(o,b),run=running(o);
  return{back:b.back?b.back(o,on,run):'',front:b.front?b.front(o,on,run):'',cls:b.cls?b.cls(o,on,run):'',dim:b.k==='tog'&&b.def&&!on}}
 /* Antippen: 0 = nichts, 1 = kurze Aktion, 2 = Zustand geändert (speichern) */
 function use(o){const lb=Leben.tipp(o)||Becken.hahn(o);if(lb)return lb;const b=of(o);if(!b)return 0;
  if(b.k==='tog'&&b.def&&Tag.nacht()){Tag.schalt(o);sound(Tag.an(o)?b.snd:'off');return 1}
  if(b.k==='tog'){o.on=!isOn(o,b);sound(o.on?b.snd:(b.snd2||'off'));return 2}
  if(b.k==='ch'){o.ch=((o.ch||0)+1)%b.n;sound(b.snd);return 2}
  if(b.k==='one'){if(b.weich&&BM)return 0;RUN.set(o,Date.now()+b.dur);sound(b.snd);if(b.use)b.use(o);
   setTimeout(()=>{if(typeof drag!=='undefined'&&!drag&&typeof inW!=='undefined'&&!inW&&SLOT!=null)renderObjs()},b.dur+40);return b.weich?0:1}
  return 0}
 return{T:{glow,steam,notes,spin,flame,bubbles,stars,scr,TVCH,lamp},parts,use,can:o=>!!of(o)&&of(o).k!=='idle',poof,sparkle,confetti,confettiDom,sound,B};
})();
