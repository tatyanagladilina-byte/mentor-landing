{const rec=document.querySelector("#allrecords .tgl").closest(".t-rec"); if(rec) rec.classList.add("tgl-rec")}
{
const R=document.querySelector('#allrecords .tgl'), $=(s,r=R)=>r.querySelector(s), $$=(s,r=R)=>[...r.querySelectorAll(s)];
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const cl=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), lerp=(a,b,t)=>a+(b-a)*t;
const seg=(p,a,b)=>cl((p-a)/(b-a)), ease=t=>t*t*(3-2*t);
const dk=new Set(''.split(' ')), at=n=>(dk.has(n)?'dk/':'')+n;
const img=n=>`<img src="https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/${at(n)}.webp" alt="" loading="lazy">`;
/* the phones stand right after the pages, before the live homepage */

/* content built from data */


/* rows of networks around the homepage ("me"): wide screens and tall screens */
const netRows={wide:[['unichain','base','rootstock','zetachain'],['fhenix','optimism','me','tac','match'],['morph','moca','filecoin','kite']],
 tall:[['match','base','fhenix'],['unichain','zetachain'],['optimism','me','tac'],['rootstock','filecoin'],['kite','morph','moca']]};
if($('.nets'))$('.nets').innerHTML=netRows.wide.flat().map(k=>k==='me'?'<div class="me"><div><img class="bg" src="https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/nb-bg.webp" alt=""><img class="w1" src="https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/nb-win1.webp" alt=""><img class="w2" src="https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/nb-win2.webp" alt=""><img class="lg" src="https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/nb-logo.webp" alt=""></div></div>':`<img data-k="${k}" src="https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/sk-${k}.webp" alt="">`).join('');
const netEl=Object.fromEntries($$('.nets>*').map(e=>[e.dataset.k||'me',e]));
/* column span on desktop, on phone, background, picture and its place */
/* design system: 31 parts from the components page of the 3.0 demo; the third value is the width of the sheet */
const comps=[['addr','Addresses',1168],['fromto','From and to',576],['full','Full address',576],['tip','Tooltips',1168],['words','Transaction in words',1168],['search','Search',1168],['recent','Recent searches',576],['nothing','Nothing found',576],['btn','Buttons',576],['size','Button sizes',576],['acc','Account',576],['act','Actions',576],['icon','Icon buttons',576],['small','Small buttons',576],['ver','Verified contract',576],['wal','Wallet',576],['proxy','Proxy contract',576],['page','Page alerts',1168],['stat','Statuses',1168],['menu','Site menu',280],['chart','Main chart',1168],['mini','Small chart',380],['cross','Cross-chain',576],['top','Top accounts',379],['empty','Empty state',576],['quick','Quick settings',320],['adv','Site settings',832],['rpc','Custom RPC',1168],['wid','Widgets',1168],['nft','NFT cards',1168],['dapp','Dapps',1168]];
const DL=k=>'ui-'+k;
const NC=comps.length, step=360/NC, ring=$('.ring'), axis=$('.axis'), sheet=$('.spec');
axis.innerHTML=comps.map(([k,n],i)=>`<div><span class="fr"><b>${n}</b>${img(DL(k))}</span></div>`).join('');
let spin=0, vel=0, grab=null, moved=0, ringOn=false, ringRun=false, hoverRing=false, to=null, wasT=0, open=-1;
/* cards are laid out at twice the size, so the near ones stay sharp; the viewer stands inside the circle: the middle card is far and flat, the side ones come closer and turn in */
const cards=[...axis.children], wide=matchMedia('(min-width:768px)'), gap=()=>wide.matches?18:25;
const turn=()=>{const G=gap(), edge=Math.atan(ring.clientWidth/2/(cards[0].offsetWidth/(wide.matches?.6:.82)))*57.3+G/2+2; cards.forEach((c,i)=>{const u=(((i+spin/step+NC/2)%NC)+NC)%NC-NC/2, a=u*G, on=Math.abs(a)<Math.min(78,edge); c.style.setProperty('--ang',(on?-a:0).toFixed(3)+'deg'); c.classList.toggle('off',!on)})};
addEventListener('resize',()=>turn());
turn();
function roll(t){
  if(!ringOn||document.hidden||sheet.open){ringRun=false;return}
  const dt=Math.min(.05,(t-wasT)/1000); wasT=t;
  if(to!=null){spin=lerp(spin,to,.16); if(Math.abs(spin-to)<.05) to=null}
  else if(!grab){spin+=vel*dt; vel=lerp(vel,still||hoverRing?0:-3,.04)}
  turn(); requestAnimationFrame(roll);
}
const go=()=>{if(!ringRun&&ringOn){ringRun=true;wasT=performance.now();requestAnimationFrame(roll)}};
new IntersectionObserver(e=>{ringOn=e[0].isIntersecting;go()}).observe(ring);
document.addEventListener('visibilitychange',go);
ring.addEventListener('pointerdown',e=>{if(e.button) return; grab={x:e.clientX,s:spin,l:e.clientX,t:e.timeStamp}; moved=0; vel=0; to=null});
addEventListener('pointermove',e=>{if(!grab) return; const d=e.clientX-grab.x, k=step/(cards[0].offsetWidth*.54); moved=Math.max(moved,Math.abs(d)); spin=grab.s+d*k; const q=Math.max(1,e.timeStamp-grab.t); vel=lerp(vel,(e.clientX-grab.l)*k/q*1000,.4); grab.l=e.clientX; grab.t=e.timeStamp; go()});
for(const n of ['pointerup','pointercancel']) addEventListener(n,()=>{grab=null});
ring.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse') hoverRing=true}); ring.addEventListener('pointerleave',()=>hoverRing=false);
const sets={p:[['n3l-home','Homepage','home'],['n3l-tx','Transaction','tx'],['n3l-contract','Contract','contract'],['n3l-address','Address','address']]}; let bag=sets.p;
function show(i,b=bag){bag=b; open=(i+bag.length)%bag.length; const [k,n,,w]=bag[open]; $('#sheet-t').textContent=n; $('.pane').innerHTML=`${w?`<picture><source media="(max-width:767px)" srcset="https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/${k.replace('uis-','uim-')}.webp">`:''}<img src="https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/${at(k)}.webp" alt="${n}"${k[0]==='m'&&k[1]==='-'?' class="tall"':w?` style="display:block;width:min(100%,${w}px);margin:0 auto"`:''}>${w?'</picture>':''}`; $('.pane').scrollTo(0,0); if(!sheet.open) sheet.showModal(); alive(bag[open][2])}
$$('.cd .pic').forEach(b=>{const f=()=>show(+b.dataset.p,sets.p); b.addEventListener('click',f); b.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}})});
sheet.addEventListener('click',e=>{const b=e.target.closest('[data-go]'); if(e.target===sheet||b&&b.dataset.go==='0') sheet.close(); else if(b) show(open+ +b.dataset.go)});
sheet.addEventListener('close',go);

/* live homepage: the network buttons, the color picker and the theme buttons repaint the page inside the frame, nothing changes by itself */
const play=$('#live'), pf=$('#live iframe'), pv=$('.lv'), pick=$('#own'), netB=$$('.lnet button'), schB=$$('.lth button');
let wearing={id:'eth',color:'#FF6A00',scheme:'light'}, liveOn=false, demoH=0;
function dress(id,color,wipe,scheme){
  wearing={id,color:color||wearing.color,scheme:scheme||wearing.scheme}; const c=wearing.color;
  netB.forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===id));
  schB.forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===wearing.scheme)); play.classList.toggle('mine',id==='own');
  play.style.setProperty('--own',c); pick.value=c.toLowerCase();
  if(!liveOn&&play.classList.contains('off')) $('.lv img').src=`https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/${wearing.scheme!=='light'?'n3l-th-'+wearing.scheme:['eth','own'].includes(id)?'n3l-th-light':'n3l-full-'+id}.webp`;
  if(liveOn) pf.contentWindow.postMessage({wear:wearing,wipe},'*');
}
$('.lnet').addEventListener('click',e=>{const b=e.target.closest('button'); if(b) dress(b.dataset.k,null,true)});
$('.lth').addEventListener('click',e=>{const b=e.target.closest('button'); if(b&&b.dataset.t!==wearing.scheme) dress(wearing.id,null,true,b.dataset.t)});
/* the field lies over its button: one click puts your color on and opens the picker of the system */
pick.addEventListener('click',()=>{if(wearing.id!=='own') dress('own',null,true)});
pick.addEventListener('input',()=>dress('own',pick.value.toUpperCase()));
/* a wide frame shows the desktop page at 1280 or more, a narrow one the phone page */
function room(){const w=pv.clientWidth, L=innerWidth>=960?Math.max(1280,w):w, z=w/L; pf.style.width=L+'px'; pf.style.transform=z<1?`scale(${z})`:''; if(demoH){const cap=innerWidth>=960?1e4:innerWidth>=768?1080:640; pf.style.height=demoH+'px'; pv.style.height=Math.min(cap,Math.floor(demoH*z))+'px'}}
let roomW=innerWidth; addEventListener('resize',()=>{if(innerWidth!==roomW){roomW=innerWidth;demoH=0} room()}); room();
addEventListener('message',e=>{
  if(e.source!==pf.contentWindow||!e.data||!e.data.demo) return; const d=e.data.demo;
  if(d==='ready'){liveOn=true; play.classList.add('ok'); dress(wearing.id)}
  else if(d.open) openLive(d.open);
  else if(+d.h>0&&d.h<9000){if(+d.h>demoH){demoH=+d.h; room()}} /* keeps the tallest height, so nothing below jumps when a network has fewer rows */
});
/* the page is fetched here and written into the frame: a sandboxed frame may not load the case's own files itself */
let demoDoc=null; const getDemo=()=>demoDoc=demoDoc||Promise.all(['index.html','app.js'].map(f=>fetch(pf.dataset.src+f).then(r=>{if(!r.ok) throw r.status; return r.text()}))).then(([h,j])=>h.replace(/<script src="app.js"><\/script>/,()=>'<script>'+j.replace(/<\/script/gi,'<\\/script')+'<\/script>')).catch(e=>{demoDoc=null; throw e});
const boot=()=>getDemo().then(h=>{pf.srcdoc=h}).catch(()=>play.classList.add('off'));
new IntersectionObserver((es,o)=>{if(es.some(e=>e.isIntersecting)){o.disconnect(); boot(); setTimeout(()=>{if(!liveOn){play.classList.add('off'); dress(wearing.id)}},9000)}},{rootMargin:'120% 0px'}).observe(play);
/* a page of the prototype in the viewer window: the shot stands there until the page is ready, then the page takes its place and scrolls itself */
const titles={home:'Homepage',tx:'Transaction',address:'Address',contract:'Contract'}; let lf=null, lp='', lw=null;
function alive(page,wear){
  lf=null; sheet.classList.toggle('live',!!page); if(!page) return;
  const f=document.createElement('iframe'); f.title=titles[page]+' page of Blockscout concept, live'; f.setAttribute('sandbox','allow-scripts'); $('.pane').append(f);
  lf=f; lp=page; lw=wear||{id:'eth',color:'#FF6A00'}; fitLive(); getDemo().then(h=>{if(lf===f) f.srcdoc=h}).catch(()=>{if(lf===f){f.remove(); lf=null; sheet.classList.remove('live')}});
}
/* from a link in the live homepage: the same window, in the colors the homepage wears */
function openLive(page){const i={tx:1,contract:2,address:3}[page]; if(!i) return; show(i,sets.p); $('.pane').innerHTML=''; alive(page,{...wearing})}
function fitLive(){if(!lf) return; const p=$('.pane'), w=p.clientWidth, L=innerWidth>=960?Math.max(1280,w):w, z=w/L; lf.style.cssText=`width:${L}px;height:${Math.ceil(p.clientHeight/z)}px;transform:scale(${z})`}
addEventListener('resize',fitLive); sheet.addEventListener('close',()=>{if(lf) lf.remove(); lf=null; sheet.classList.remove('live')});
addEventListener('message',e=>{if(!lf||e.source!==lf.contentWindow||!e.data||!e.data.demo) return; const d=e.data.demo;
  if(d==='ready'){lf.contentWindow.postMessage({wear:{...lw,page:lp}},'*'); const f=lf; setTimeout(()=>f.classList.add('in'),240)}
  else if(d==='close') sheet.close(); else if(titles[d.page]) $('#sheet-t').textContent=titles[d.page]});

/* search tile: a tab shows its part of the results */
const sTabs=$$('.sq button'), sPics=$$('.sq picture');
sTabs.forEach((b,i)=>b.addEventListener('click',()=>{sTabs.forEach((x,j)=>x.setAttribute('aria-pressed',j===i)); sPics.forEach((x,j)=>x.classList.toggle('on',j===i))}));
/* x, y, width, height in the pixels of each screenshot: summary, status, from and to, value */
const txRows={'.t-d':[2560,1620,...[[160,352,992,80],[192,728,564,240],[192,1176,1248,156],[200,1416,1440,164]]],'.t-m':[780,2480,...[[16,416,700,136],[40,1008,342,272],[40,1864,692,264],[48,2248,684,216]]]};
for(const [q,[iw,ih,...rows]] of Object.entries(txRows)){
  const pg=$(q+' .pg');
  for(const [x,y,w,h] of rows){
    const d=document.createElement('div'), i=pg.firstElementChild.cloneNode(); d.className='hl';
    d.style.cssText=`left:${x/iw*100}%;top:${y/ih*100}%;width:${w/iw*100}%;height:${h/ih*100}%`;
    i.style.cssText=`width:${iw/w*100}%;height:${ih/h*100}%;left:${-x/w*100}%;top:${-y/h*100}%`; d.append(i); pg.append(d);
  }
}
/* text for the lit rows: row, words, side */
const said=[[0,'Transaction interpretation','l'],[1,'Status','l'],[2,'Sender and&nbsp;recipient','l'],[3,'Details','l']];
$('.tips').innerHTML=said.map(()=>'<path pathLength="1"/>').join('');
$('#two .frame').insertAdjacentHTML('beforeend',said.map(t=>`<p class="tip">${t[3]||t[1]}</p>`).join(''));
const tipEls=$$('.tip'), tipLines=$$('.tips path');
for(const [q,[iw,ih,...rows]] of Object.entries(txRows)) rows.forEach(([x,y,w,h],i)=>$(q+' .pg').insertAdjacentHTML('beforeend',`<span class="cap" style="left:${x/iw*100}%;top:${(i>1?y:y+h)/ih*100}%${i>1?';translate:0 -100%':''}${q==='.t-d'?';--cf:12px':''}">${said[i][1]}</span>`));
{const c=$('.t-m').cloneNode(true); c.firstElementChild.src='https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/tx3m-long.webp'; $('.mate').append(c)}
/* unpack the big screens before they are needed, so the scroll stays smooth */
new IntersectionObserver((es,o)=>{if(es[0].isIntersecting){o.disconnect();$$('#two img,#boom img').forEach(i=>{i.loading='eager';if(i.decode&&i.offsetParent)i.decode().catch(()=>{})})}},{rootMargin:'150% 0px'}).observe($('#two'));
/* new rows keep coming while the feed is on screen */

const tokens=['#5353D3','#7272E9','#9B9BFF','#6D6DD7','#D3D3F5','#718096','#A0AEC0','#F7FAFC','#232B37','#101112'];
const phases=[['Market audit','3&nbsp;months',90,'#A3A4AF'],['Hypotheses','10&nbsp;days',10,'var(--ink)'],['Visual concepts','1&nbsp;month',30,'#74757F'],['Design system','2&nbsp;months',60,'var(--a)'],['Promo sections','15&nbsp;days',15,'var(--ink)']];
let day=0; $('.ph5 ol').innerHTML=phases.map(([n,d,k,c])=>{const h=`<li style="--n:${k};--s:${day};--c:${c}"><p><span>${n}</span><b>${d}</b></p><i aria-hidden="true"><svg viewBox="0 0 ${k} 1" preserveAspectRatio="none" shape-rendering="crispEdges"><path d="${Array.from({length:k},(_,j)=>`M${j} 0h.68v1h-.68z`).join('')}"/></svg></i></li>`; day+=k; return h}).join('');
const enter=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');enter.unobserve(e.target)}}),{rootMargin:'0px 0px -20% 0px'});
$$('.hd,.ph5,.dt').forEach(e=>enter.observe(e));


/* who uses it: 100 blades = 100% */
const who=[['75%','check one transaction','Transactions',0,75,'u-txn','Transaction details page'],['15%','read contracts','Contracts',75,90,'u-contract','Contract details page'],['10%','check their portfolio','Portfolio',90,100,'m-4','Address page with net worth and tokens']];
const pol=(r,v)=>{const a=v/100*2*Math.PI;return [(360+r*Math.sin(a)).toFixed(1),(360-r*Math.cos(a)).toFixed(1)].join(' ')};
const arc=(r,a,b)=>`A${r} ${r} 0 ${Math.abs(b-a)>50?1:0} ${b>a?1:0} ${pol(r,b)}`;
const wedge=(r1,r2,a,b)=>`M${pol(r2,a)}${arc(r2,a,b)}L${pol(r1,b)}${arc(r1,b,a)}Z`;

/* 3,000 networks */
const cv=$('#grow canvas'), cx=cv.getContext('2d'), logos=new Image(); let cells=[],cw=0,chh=0;
const pal=['#4443CB','#4443CB','#8B89FF','#E4E2FF','#E3122B','#0A4BFF','#FF3EC4','#005741','#4EA62F','#F4D1F1','#FFFFFF','#A33BD6','#E4DED0','#0090FF','#FF9100'];
const NN=3000, big='3,000+', off=document.createElement('canvas'), ox=off.getContext('2d',{willReadFrequently:true}); let tileS=[], logoC=[], dot=4;
/* every logo becomes a ready tile in three sizes, and gives the colour it keeps when it gets tiny */
function bake(){
  const N=logos.width/132|0; off.width=N; off.height=1; tileS=[132,48,16].map(z=>{const t=document.createElement('canvas'); t.width=N*z; t.height=z; const g=t.getContext('2d'); for(let i=0;i<N;i++){g.fillStyle='#fff'; g.beginPath(); g.roundRect(i*z,0,z,z,z*.18); g.fill(); g.save(); g.clip(); g.globalCompositeOperation='multiply'; g.imageSmoothingQuality='high'; g.drawImage(logos,i*132,0,132,132,i*z+z*.1,z*.1,z*.8,z*.8); g.restore()} return{t,z}});
  const d=tileS[1].t.getContext('2d').getImageData(0,0,N*48,48).data; logoC=[];
  for(let i=0;i<N;i++){let R=0,G=0,B=0,w=1e-6; for(let y=8;y<40;y++)for(let x=8;x<40;x++){const k=((y*N*48)+i*48+x)*4, r=d[k],g=d[k+1],b=d[k+2], m=Math.max(r,g,b)-Math.min(r,g,b)+(765-r-g-b)*.08; if(r+g+b<700){R+=r*m;G+=g*m;B+=b*m;w+=m}} const l=Math.max(0,140-Math.max(R,G,B)/w); logoC.push(`rgb(${R/w+l|0},${G/w+l|0},${B/w+l*1.2|0})`)}
}
const pale={'#E4E2FF':'#4443CB','#F4D1F1':'#FF3EC4','#E4DED0':'#8B89FF'};
function plan(){
  const r=Math.min(devicePixelRatio||1,2); cw=cv.clientWidth; chh=cv.clientHeight; cv.width=cw*r; cv.height=chh*r; cx.setTransform(r,0,0,r,0,0);
  const cols=Math.ceil(Math.sqrt(NN*cw/chh)), rows=Math.ceil(NN/cols); cells=[]; let q=7; const rnd=()=>(q=(q*16807)%2147483647)/2147483647;
  for(let y=0;y<rows;y++)for(let x=0;x<cols;x++){const c=pal[rnd()*pal.length|0]; cells.push({x:x-cols/2,y:y-rows/2,c,e:pale[c]||c,r:rnd(),d:Math.max(Math.abs(x+.5-cols/2)/cols,Math.abs(y+.5-rows/2)/rows)})}
  cells.sort((a,b)=>a.d-b.d); cells.length=NN;
  const L=logoC.length||18; let li=0; cells.forEach((c,i)=>{if(i%5<2){c.logo=li=(li+7)%L; if(logoC.length) c.e=logoC[li]}});
  cells.cols=cols;
  /* where each tile lands: points of a grid that fall inside the digits */
  ox.font='700 100px Outfit,sans-serif'; const fs=Math.min(Math.min(cw*.86,1240)/ox.measureText(big).width*100,chh*.52)|0;
  off.width=cw; off.height=Math.ceil(fs*1.2); ox.font=`700 ${fs}px Outfit,sans-serif`; ox.textAlign='center'; ox.textBaseline='alphabetic'; ox.fillText(big,cw/2,fs*.9);
  const d=ox.getImageData(0,0,off.width,off.height).data, W=off.width, H=off.height; let lo=1,hi=24,pts=[];
  const take=s=>{const o=[]; for(let y=s/2;y<H;y+=s)for(let x=s/2;x<W;x+=s) if(d[((y|0)*W+(x|0))*4+3]>127) o.push([x,y]); return o};
  for(let i=0;i<14;i++){const m=(lo+hi)/2, o=take(m); if(o.length>=NN){lo=m;pts=o}else hi=m}
  while(pts.length>NN) pts.splice(rnd()*pts.length|0,1);
  dot=lo; const top=chh*.42-fs*.55;
  /* the caption is as wide as the number, right under the comma; two lines on phones */
  const num=ox.measureText(big).width, cap=(cw<768?['networks run','on Blockscout']:['networks run on Blockscout']).map(t=>ox.measureText(t).width/fs), fz=Math.floor(num/Math.max(...cap)/4)*4, st=$('#grow p').style;
  st.setProperty('--fz',fz+'px'); st.setProperty('--fs2',Math.max(20,Math.round(fz*(cw<768?.72:.64)/4)*4)+'px'); st.setProperty('--cap',Math.round((fs*.5+(cw<768?4:0))/4)*4+'px');
  /* neighbours stay neighbours: match columns of the screen to columns of the digits */
  const by=(k,m)=>(a,b)=>k(a)-k(b)||m(a)-m(b), A=[...cells].sort(by(c=>c.x,c=>c.y)), P=pts.sort((a,b)=>a[0]-b[0]), band=50;
  for(let i=0;i<NN;i+=band){const a=A.slice(i,i+band).sort((m,n)=>m.y-n.y), b=P.slice(i,i+band).sort((m,n)=>m[1]-n[1]); a.forEach((c,j)=>{const t=b[j]||P[j%P.length]||[cw/2,chh/2]; c.tx=t[0]; c.ty=t[1]+top})}
}
function grow(p){
  const z=ease(seg(p,.03,.44)), f=seg(p,.48,.8), n=100*Math.pow(30,z), s=Math.max(cw/cells.cols,chh/(NN/cells.cols))*Math.sqrt(NN/n), g=Math.max(1,s*.06), a=s-2*g, end=dot*.94;
  cx.clearRect(0,0,cw,chh);
  for(const c of cells){
    let x=cw/2+c.x*s+s/2, y=chh/2+c.y*s+s/2, w=a, k=0;
    if(f){k=ease(cl((f*1.5-c.r*.3-(1-c.d*2)*.2))); x=lerp(x,c.tx,k); y=lerp(y,c.ty,k)-Math.sin(k*Math.PI)*chh*.06*(c.r-.5); w=lerp(a,end,k)}
    if(x-w>cw||y-w>chh||x+w<0||y+w<0) continue;
    cx.fillStyle=k>.5||c.logo!=null?c.e:c.c; const sm=w<10;
    const la=c.logo!=null&&tileS.length?1-k:0;
    if(la<1){if(sm) cx.fillRect(x-w/2,y-w/2,w,w); else{cx.beginPath();cx.roundRect(x-w/2,y-w/2,w,w,w*.18);cx.fill()}}
    if(la>0){const t=tileS[w>60?0:w>18?1:2]; cx.globalAlpha=la; cx.drawImage(t.t,c.logo*t.z,0,t.z,t.z,x-w/2,y-w/2,w,w); cx.globalAlpha=1}
  }
  const q=ease(seg(p,.82,.9)), t=$('#grow p'); t.style.opacity=q; t.style.transform=`translateY(${(1-q)*24}px)`; $('#grow .std').style.opacity=ease(seg(p,.88,.95));
}
logos.onload=()=>{bake();plan();last.grow=-1;tick()};

/* scenes */
let mx=0,my=0,last={};
const evoI=$$('.screen>*'), yr=$('.year'), evoP=$('#evo .frame');
const mix=(a,b,t)=>`color-mix(in srgb,${b} ${Math.round(t*100)}%,${a})`;
/* themes: a click on a button, and the page opens out of that button */
const th=$$('#themes .frame>img'), tb=$$('.sw4 button'); let thNow=0, thZ=1;
if(th[0]) th[0].style.zIndex=1;
function theme(i){
  const b=tb[i];
    if(i===thNow) return; const p=$('#themes .frame').getBoundingClientRect(), r=b.getBoundingClientRect(), x=r.left-p.left+r.width/2, y=r.top-p.top+r.height/2, R=Math.hypot(Math.max(x,p.width-x),Math.max(y,p.height-y));
    const was=thNow; thNow=i; tb.forEach((e,k)=>e.setAttribute('aria-pressed',k===i)); th[i].style.zIndex=++thZ%18||(th.forEach((e,k)=>e.style.zIndex=k===i?2:k===was?1:0),thZ=2);
    if(!still) th[i].animate([{clipPath:`circle(0px at ${x}px ${y}px)`},{clipPath:`circle(${R}px at ${x}px ${y}px)`}],{duration:880,easing:'cubic-bezier(.4,0,.2,1)'});
}
tb.forEach((b,i)=>b.addEventListener('click',()=>theme(i)));
/* one device goes from the hash to the transaction; "beside" is the phone next to the laptop */
/* a lit row assembles from pixels, mostly left to right, like the devices that fall apart */
function pix(e,q){
  if(q>=1) return 'none'; if(q<=0) return 'inset(50%)';
  const w=e.offsetWidth, h=e.offsetHeight; let c=e._px;
  if(!c||c.w!==w||c.h!==h){const s=Math.max(6,Math.round(h/4)), cols=Math.ceil(w/s), rows=Math.ceil(h/s), l=[]; for(let y=0;y<rows;y++)for(let x=0;x<cols;x++) l.push([x*s,y*s,x/cols*.62+Math.random()*.38]); c=e._px={w,h,s,l}}
  const d=c.s+.5; let p=''; for(const [x,y,t] of c.l) if(t<q) p+=`M${x} ${y}h${d}v${d}h${-d}z`;
  return p?`path('${p}')`:'inset(50%)';
}
function walk(p,m,box,beside){
  /* home, focus, the hash is pasted at once, found, click, transaction page */
  const f=ease(seg(p,.08,.18)), ty=p>=.25?1:0, r=ease(seg(p,.33,.39)), c=ease(seg(p,.37,.52)), press=seg(p,.54,.57)*(1-seg(p,.57,.6)), o=ease(seg(p,.6,.7));
  const W=box.clientWidth, H=beside?W*1216/780:box.clientHeight, cur=$('.cur',box), tx=$('.tx',box), hide=$('.hide',box);
  hide.style.left=(m?0:lerp(9,90,ty))+'%';
  tx.style.opacity=o; tx.style.transform=`translateY(${lerp(48,0,o)}px)`;
  if(m){
    $('.sheet',box).style.opacity=f; $('.found',box).style.opacity=ty>0?1:0;
    $('.found',box).style.clipPath=`inset(${lerp(34.6,0,r)}% 0 ${lerp(55.6,0,r)}% 0)`; hide.style.visibility='hidden';
    cur.style.transform=`translate(${W*.5-cur.offsetWidth/2}px,${lerp(H*1.1,H*.572-cur.offsetWidth/2,c)}px) scale(${1-press*.32})`;
  }else{
    const k=lerp(1,1.44,f*(1-o));
    $('.cam',box).style.transform=`scale(${k})`; $('.dim',box).style.opacity=f*.24; $('.in',box).style.opacity=f; $('.res',box).style.opacity=r; $('.res',box).style.transform=`translateY(${lerp(-8,0,r)}px)`;
    cur.style.transform=`translate(${W*lerp(.86,.4,c)}px,${H*lerp(.88,.43,c)}px) scale(${1-press*.24})`;
  }
  cur.style.opacity=seg(p,.35,.39)*(1-seg(p,.6,.64));
  /* what happened, status, from and to, value */
  const pg=$('.pg',tx), at=beside?[.82,1,1.18,1.3]:m?[.8,.96,1.18,1.32]:[.82,1,1.13,1.26];
  pg.style.transform=m?`translateY(${-lerp(Math.max(0,pg.offsetHeight*.55-box.clientHeight)*ease(seg(p,.88,.96)),pg.offsetHeight-box.clientHeight,ease(seg(p,1.06,1.18)))}px)`:`scale(${lerp(1,1.2,ease(seg(p,.72,.84)))})`;
  const gone=i=>m&&!beside&&i<2?1-seg(p,1.06,1.11):1;
  $('.veil',pg).style.opacity=seg(p,at[0],at[0]+.06)*.92;
  $$('.hl',pg).forEach((e,i)=>{const q=seg(p,at[i],at[i]+.07); e.style.opacity=(q>0?1:0)*gone(i); e.style.clipPath=pix(e,q); e.style.transform=`scale(${lerp(.99,1.02,ease(q))})`});
  $$('.cap',pg).forEach((e,i)=>e.style.opacity=ease(seg(p,at[i]+.03,at[i]+.09))*gone(i));
  if(!m&&innerWidth>=960){
    const o=$('#two .frame').getBoundingClientRect(), z=$('.zoom').getBoundingClientRect(), hl=$$('.hl',pg), L=z.left-o.left, R=z.right-o.left, gut=16, gap=40;
    said.forEach(([row,,side],i)=>{
      const b=hl[row].getBoundingClientRect(), e=tipEls[i], y=b.top-o.top+b.height/2, q=ease(seg(p,at[row]+(side==='r'?.07:.02),at[row]+(side==='r'?.14:.09)));
      const wd=Math.min(280,L-gut-gap), ty=side==='l'?y:y-96;
      e.style.width=wd+'px'; e.style.opacity=q; e.style.transform=`translate(${side==='l'?L-gap-wd-(1-q)*16:R+gap+(1-q)*16}px,${ty}px) translateY(-50%)`;
      const from=side==='l'?b.left-o.left-2:b.right-o.left+2, end=side==='l'?L-gap+12:R+gap-12;
      tipLines[i].setAttribute('d',side==='l'?`M${end} ${y}H${from}`:`M${from} ${y}L${R+24} ${ty}H${end}`); tipLines[i].style.strokeDashoffset=1-q; tipLines[i].style.opacity=q?1:0;
    });
  }
 }
const draw={
 hero(p){return;
  p*=.38; /* the layers stop here: 73px apart on desktop, the point Tatyana chose. Scene height is cut to match, so the pace is the same */
  const g=lerp(24,window.innerWidth<768?96:176,ease(p)), n=5;
  $('.stack').style.transform=`translate(-50%,-50%) rotateX(${lerp(56,62,p)+my*4}deg) rotateZ(${lerp(-40,-24,p)+mx*6}deg) scale(${lerp(.8,.72,p)})`;
  $$('.stack>*').forEach((e,i)=>e.style.transform=`translateZ(${i<3?(i-3)*g*.5-g*2:(i-3-n/2+.5)*g}px)`);
 },
 idea(p){
  const box=$('.nets'), W=box.clientWidth, H=box.clientHeight, g=W<768?12:16, tall=W<H*1.2, rows=tall?netRows.tall:netRows.wide, R=rows.length;
  const w1=Math.max((H-g*(R-1))/R*2, W*(tall?.52:.28)), h1=w1/2, gut=W<768?16:32, w0=W-gut*2, h0=H+16;
  const e=ease(seg(p,.1,.76)), w=w0*Math.pow(w1/w0,e), h=h0*Math.pow(h1/h0,e), t=(w0-w)/(w0-w1), k=w/w1, far=1+(1-t)*(tall?1.2:.16);
  const cy=lerp(h0/2,(h1+g)*(R-1)/2+h1/2,t);
  rows.forEach((row,y)=>row.forEach((n,x)=>{
    const el=netEl[n]; if(n==='me'){el.style.width=w+'px';el.style.height=h+'px';el.style.transform=`translate(${W/2-w/2}px,${cy-h/2}px)`;
      const n=el.firstChild, iw=Math.max(w,h*2), ih=iw/2, m=ease(seg(e,.5,.96)), dy=m*ih*.13333, [,w1e,w2e,lg]=n.children;
      n.style.cssText=`width:${iw}px;height:${ih}px;left:${W>H?(w-iw)/2:0}px;top:${(h-ih)/2}px`;
      w1e.style.transform=w2e.style.transform=`translateY(${dy}px)`; w2e.style.opacity=cl(m*2-.6); w1e.style.visibility=m>=.8?'hidden':''; lg.style.opacity=cl(m*2-1); lg.style.transform=`translateY(${(1-m)*ih*.06}px)`; return}
    el.style.width=w1+'px';el.style.height=h1+'px';
    el.style.transform=`translate(${W/2+(x-(row.length-1)/2)*(w1+g)*k*far-w1/2}px,${cy+(y-(R-1)/2)*(h1+g)*k*far-h1/2}px) scale(${k})`;
  }));
  $('#idea h2').classList.toggle('on',e>.45);
 },
 old(p){$$('.wall div').forEach((r,i)=>r.style.transform=`translateX(${(i%2?-1:1)*lerp(-240,240,p)}px)`)},
 evo(p){
  const a=ease(seg(p,.1,.28)), b=ease(seg(p,.38,.56)), c=ease(seg(p,.66,.82));
  evoI[1].style.clipPath=`inset(0 0 0 ${100-a*100}%)`; evoI[2].style.clipPath=`inset(0 0 0 ${100-b*100}%)`; evoI[3].style.clipPath=`inset(0 0 0 ${100-c*100}%)`;
  /* under the fully open dark screen the light layers would show as a white rim */
  evoI.slice(0,3).forEach(e=>e.style.visibility=c===1?'hidden':''); evoI[3].parentNode.style.backgroundColor=c===1?'#F1F3F4':'';
  years(a,b,c); yr.textContent=c>.5?'2027 concept':b>.5?'2025':a>.5?'2024':'2023';
  evoP.style.backgroundColor=c>0?mix('#4443CB','#0F2A4D',c):b>0?mix('#1D6E96','#4443CB',b):mix('#3A2170','#1D6E96',a);
 },
 two(p){const m=innerWidth<768; walk(p,m,$(m?'.t-m':'.t-d')); if(!m) walk(p,true,$('.mate .t-m'),true)},
 pocket(p){
  /* the page scrolls down and back, the settings open, the theme turns dark */
  const box=$('.phone'), W=box.clientWidth, H=box.clientHeight, e=n=>$('.'+n,box), long=e('long'), far=Math.min(long.offsetHeight-H,H*1.4);
  const down=ease(seg(p,.06,.32)), back=ease(seg(p,.37,.54)), set=ease(seg(p,.65,.72)), dark=ease(seg(p,.85,.98));
  long.style.transform=`translateY(${-far*down*(1-back)}px)`;
  e('set').style.opacity=set*(1-dark); e('set').style.transform=`scale(${lerp(.88,1,set)})`;
  e('dark').style.clipPath=`circle(${dark*150}% at 77% 18.3%)`; e('dark').style.visibility=dark?'':'hidden';
  /* finger: where and when it presses, in the 390x844 screen */
  const f=[[0,200,640],[.06,200,600],[.32,200,280],[.37,200,280],[.54,200,600],[.62,354,24],[.75,354,24],[.82,301,119],[1,301,119]], tap=[.64,.84];
  let i=0; while(i<f.length-2&&p>f[i+1][0]) i++; const q=ease(seg(p,f[i][0],f[i+1][0])), k=W/390, dy=44, press=Math.max(...tap.map(t=>1-Math.min(1,Math.abs(p-t)/.02)));
  e('dot').style.transform=`translate(${lerp(f[i][1],f[i+1][1],q)*k-24}px,${(lerp(f[i][2],f[i+1][2],q)+dy)*k-24}px) scale(${(1-press*.4)*Math.max(.48,Math.min(1,k))})`; e('dot').style.opacity=1-seg(p,.9,.95);
 },
 grow(p){grow(p)}
};
const rest={hero:1,idea:1,old:.5,evo:1,two:1.4,boom:.14,themes:0,pocket:.88,grow:1}, cur={};
const sc=$$('.scene').filter(e=>draw[e.id]).map(e=>({e,id:e.id}));
let raf=0;
function tick(){
  raf=0; let more=false; const vh=innerHeight; if(extra()) more=true;
  for(const {e,id} of sc){
    if(plays[id]) continue;
    const r=e.getBoundingClientRect(); if(!still&&(r.bottom<-vh*.2||r.top>vh*1.2)) continue;
    const goal=still?rest[id]:cl(-r.top/(r.height-vh)), was=cur[id]??goal, now=Math.abs(goal-was)<.0004?goal:lerp(was,goal,.18);
    cur[id]=now; if(now!==goal) more=true;
    if(last[id]!==now||id==='hero'||id==='boom'){last[id]=now; if(draw[id](now)) more=true}
  }
  if(more&&!raf) raf=requestAnimationFrame(tick);
}
/* these scenes play by themselves once most of the screen is visible, and rewind after it leaves */
function player(id,box,a,b,ms){
  let raf=0, on=false; const pl={p:0,draw(){draw[id](pl.p)}}; pl.draw();
  const run=()=>{let t0=0; const f=t=>{t0=t0||t; pl.p=lerp(a,b,cl((t-t0)/ms)); pl.draw(); raf=pl.p<b?requestAnimationFrame(f):0}; raf=requestAnimationFrame(f)};
  new IntersectionObserver(es=>{
    const e=es[es.length-1];
    if(!e.isIntersecting){on=false;cancelAnimationFrame(raf);pl.p=0;pl.draw()}
    else if(e.intersectionRatio>=.6&&!on){on=true;Promise.all($$('#'+id+' img').filter(i=>i.offsetParent).map(i=>{i.loading='eager';return i.decode().catch(()=>{})})).then(()=>{if(on){cancelAnimationFrame(raf);run()}})}
  },{threshold:[0,.6]}).observe($(box));
  return pl;
}
window.pix=pix; window.phoneAt=p=>draw.pocket(p);
const plays=still?{}:{two:player('two','.lap',.04,1.4,8800)};
/* the word is as wide as its box */
function fit(){$$('.wm').forEach(e=>{e.style.fontSize='100px'; const p=e.parentNode; e.style.fontSize=Math.floor(100*p.clientWidth/e.offsetWidth/4)*4+'px'})}
/* first screen: the pieces start close to the eye, all around the window, and move away until they sit in the monitor.
   x, y, w, h in the 1328x1200 page, the direction it comes from in degrees (0 right, 90 down), start in ms */
const bits=[[88,72,1216,160,-90,0],[704,248,600,256,-14,60],[88,248,195,124,-168,90],[291,248,195,124,-136,120],[493,248,195,124,-68,150],[88,380,296,124,172,120],[392,380,296,124,112,180],
 [88,520,395,88,152,210],[499,520,394,88,84,240],[909,520,395,88,14,210],[88,624,352,400,128,270],[456,624,848,400,48,270],
 [24,72,48,312,180,330],[24,12,48,48,-150,360],[84,16,368,40,-112,360],[996,20,161,32,-54,360],[1165,20,99,32,-36,390],[1272,20,32,32,-24,420]];
const root0=document.documentElement;
let rise=[];
function built(now){const l=$('.bits'); root0.classList.remove('asm'); rise.forEach(x=>x.cancel()); rise=[]; if(l) now?l.remove():setTimeout(()=>l.remove(),400)}
async function intro(){
  if(!root0.classList.contains('asm')) return;
  const mon=$('.mon'), scr=$('.scr'), im=scr.querySelector('img');
  await Promise.race([im.decode().catch(()=>0),new Promise(r=>setTimeout(r,4000))]);
  if(!im.naturalWidth||scrollY>innerHeight*.4) return built(1);
  const k=im.offsetWidth/1328, vw=scr.clientWidth/k, vh=scr.clientHeight/k, W=innerWidth, m=mon.getBoundingClientRect(), z=m.width/mon.offsetWidth, b=scr.clientLeft;
  const layer=document.createElement('div'), slots=document.createElement('div'); layer.className='bits'; slots.className='slots'; layer.setAttribute('aria-hidden','true'); slots.setAttribute('aria-hidden','true');
  layer.style.cssText=`left:${b}px;top:${scr.clientTop}px`;
  const list=bits.map(([x,y,w,h,...r])=>[x,y,Math.min(w,vw-x),Math.min(h,vh-y),...r,w>vw-x]).filter(q=>!(q[6]&&q[2]<96)&&q[3]>=32);
  /* the eye looks at the middle of the monitor; sizes below are in the monitor's own pixels */
  const P=1600, S=W<768?3.4:4.4, ox=scr.clientWidth/2, oy=scr.clientHeight/2, cx=(W/2-m.left)/z-b, cy=(innerHeight/2-m.top)/z-scr.clientTop, hw=W/2/z, hh=innerHeight/2/z;
  layer.style.perspective=P+'px'; layer.style.perspectiveOrigin=`${ox}px ${oy}px`;
  const runs=list.map(([x,y,w,h,deg,late])=>{
    const box=`left:${x*k}px;top:${y*k}px;width:${w*k}px;height:${h*k}px;border-radius:${Math.min(12,h/5)*k}px`;
    const g=document.createElement('i'); g.style.cssText=box; slots.append(g);
    const e=document.createElement('b'); e.style.cssText=box+`;background:url(${im.currentSrc||im.src}) ${-x*k}px ${-y*k}px/${1328*k}px auto`; layer.append(e);
    /* just past the edge of the window in its direction, at the big size */
    const a=deg*Math.PI/180, c=Math.cos(a), s=Math.sin(a), far=Math.min((hw+w*k*S/2)/Math.max(.001,Math.abs(c)),(hh+h*k*S/2)/Math.max(.001,Math.abs(s)));
    const tx=(cx+c*far-ox)/S+ox-(x+w/2)*k, ty=(cy+s*far-oy)/S+oy-(y+h/2)*k;
    /* out of focus near the eye, sharp only when it sits in its place */
    const f=Math.round(4+Math.min(w,h)*k*.1), blur=q=>`blur(${(Math.min(f,14)*q).toFixed(1)}px)`;
    e.animate([{filter:blur(1)},{filter:blur(.8),offset:.4},{filter:blur(.5),offset:.62},{filter:blur(.2),offset:.84},{filter:'blur(0px)'}],{duration:1700,delay:late,fill:'both',id:'bit'});
    return e.animate([{transform:`translate3d(${tx}px,${ty}px,${P*(1-1/S)}px)`},{transform:'translate3d(0,0,0)'}],{duration:1700,delay:late,easing:'cubic-bezier(.42,.16,.2,1)',fill:'both',id:'bit'}).finished});
  scr.prepend(slots); mon.append(layer); root0.classList.add('fly');
  /* meanwhile the empty monitor comes up from below the window, a little out of focus, and lands together with the pieces */
  const low=Math.ceil((innerHeight-m.top)/z)+48, soft=W<768?8:12;
  rise=[scr,$('.lw')].flatMap(e=>[
    e.animate([{filter:`blur(${soft}px)`},{filter:`blur(${soft*.6}px)`,offset:.5},{filter:'blur(0px)'}],{duration:1700,fill:'both',id:'rise'}),
    e.animate([{translate:`0 ${low}px`},{translate:'0 0'}],{duration:1700,easing:'cubic-bezier(.3,.24,.2,1)',fill:'both',id:'rise'})]);
  /* the phone's address bar also fires resize, so only a new width counts */
  const skip=()=>{if(innerWidth!==W){removeEventListener('resize',skip); built(1)}}; addEventListener('resize',skip);
  Promise.all(runs).then(()=>{removeEventListener('resize',skip); built()}).catch(()=>built(1));
}
/* years ride in along the line and stop at their places */
function years(a,b,c){const n=c>.5?3:b>.5?2:a>.5?1:0, W=$('.line').clientWidth; $$('.line b').forEach((e,i)=>{const k=[1,a,b,c][i]; e.style.transform=`translateX(${lerp(W+160,Math.min(i*W/4,W-e.offsetWidth),k)}px)`; e.classList.toggle('on',i===n)})}
/* the monitor rises and grows, the slabs step at their own pace */
const topB=$('#top'), stg=$('.stage'), scr0=$('.scr'), mon=$('.mon'), w1=$('h1 .wm'), cds=$$('.cd'), pace=[0,-.12,.06,-.1]; let hp=null;
function extra(){
  const vh=innerHeight, W=innerWidth; let more=false;
  const r=topB.getBoundingClientRect(); if(r.bottom>-80){
    const goal=still?0:cl(-r.top/Math.max(1,r.height-vh)); hp=hp==null?goal:Math.abs(goal-hp)<.0004?goal:lerp(hp,goal,.16); if(hp!==goal) more=true;
    const t=ease(hp), up=w1.offsetHeight*.94;
    const z0=Math.min(1,(stg.clientHeight-(W<768?32:56))/scr0.offsetHeight);
    mon.style.transform=`translateY(${lerp(W<768?8:16,-up*(W<768?.9:1),t)}px) scale(${lerp(z0,1,t)})`; w1.style.transform=`translateY(${-t*56}px)`; w1.style.opacity=1-seg(hp,.4,.9)}
  if(W>=768&&!still) cds.forEach((e,i)=>{if(!pace[i]) return; const b=e.parentNode.getBoundingClientRect(), y=b.top+e.offsetTop-e.parentNode.offsetTop+e.offsetHeight/2-vh/2; e.style.transform=`translateY(${Math.round(cl(y,-vh,vh)*-pace[i])}px)`}); else cds.forEach(e=>e.style.transform='');
  return more}
{const mn=$('#mn'); $('#mb').addEventListener('click',()=>mn.showModal()); $('#mx').addEventListener('click',()=>mn.close()); mn.addEventListener('click',e=>{if(e.target===mn||e.target.closest('nav a')) mn.close()})}

const ask=()=>{if(!raf) raf=requestAnimationFrame(tick)};
addEventListener('scroll',ask,{passive:true});
addEventListener('resize',()=>{fit();plan();last={};Object.values(plays).forEach(x=>x.draw());ask()});
if(!still) addEventListener('pointermove',e=>{if(e.pointerType==='mouse'&&scrollY<innerHeight*1.2){mx=e.clientX/innerWidth-.5;my=.5-e.clientY/innerHeight;ask()}},{passive:true});
fit(); plan(); tick(); document.fonts&&document.fonts.load('700 100px Outfit').then(()=>{fit();intro();plan();last.grow=-1;tick()}); logos.crossOrigin='anonymous'; logos.src='https://tatyanagladilina-byte.github.io/mentor-landing/blockscout-concept/logos.webp';
}
;
{const box=document.querySelector('#duo'), dv=box.querySelector('.dv'), fl=box.querySelector('.fl'), q=s=>box.querySelector(s), oi=q('.ou img'), os=q('.ou .sh'), rs=q('.rt .sh'), is=q('.inn .sh'), ii=q('.inn img');
const cl=x=>Math.min(1,Math.max(0,x)), mix=(a,b,p)=>a+(b-a)*p, ease=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, seg=(p,a,b)=>cl((p-a)/(b-a));
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
/* p: 0 closed, 1 open. lit: outer screen on */
function pose(p,lit){const k=ease(p), small=innerWidth<768&&innerHeight>innerWidth?1.32-.32*side:.76;
  dv.style.transform=`translateX(calc(var(--u)*${mix(-35,0,k)*mix(small,1,k)})) scale(${mix(small,1,k)}) rotateY(${Math.sin(Math.PI*k)*-10}deg) rotateX(${Math.sin(Math.PI*k)*4}deg)`;
  fl.style.transform=`rotateY(${-180*k}deg)`;
  oi.style.filter=k>.04&&k<.5?`blur(${(seg(k,.04,.4)*8).toFixed(1)}px)`:''; os.style.opacity=Math.max(.8*(1-lit),seg(k,.2,.5)*.4);
  rs.style.opacity=.72*(1-seg(k,.3,.86)); is.style.opacity=1-seg(k,.56,1); ii.style.filter=k>.5&&k<.98?`blur(${((1-seg(k,.5,.96))*8).toFixed(1)}px)`:''}
/* the folding phone opens completely, moves aside, then an ordinary iPhone comes to stand next to it and is used.
   Plays once while on screen, starts over the next time it comes into view. A click folds and unfolds the big one */
const LIT=600, OPEN=2000, SHUT=1500, A=900, LAMP=A+OPEN+300, SIDE=LAMP+2700, WALK=SIDE+1000, END=WALK+6400, pair=q('.pair');
let t=0, last=0, run=false, own=null, p=0, raf=0, side=0;
/* the three places light up one after another and stay lit while the phone is open */
const veil=box.querySelectorAll('.lt i'), spots=box.querySelectorAll('.lz');
const marks=box.querySelectorAll('.inn .lz'), names=box.querySelectorAll('.lb'), wires=box.querySelectorAll('.lbs path');
function lamp(){const o=seg(p,.92,1); veil.forEach(e=>e.style.opacity=.8*o*seg(t,LAMP,LAMP+400));
  spots.forEach((e,i)=>{const a=LAMP+200+i%3*700, q=seg(t,a,a+600); e.style.opacity=q>0?o:0; e.style.clipPath=window.pix(e,q)});
  const P=pair.getBoundingClientRect(), D=q('.fl .inn').getBoundingClientRect(), wide=D.left-P.left>=140;
  names.forEach((e,i)=>{const a=LAMP+300+i*700, k=p<1?0:ease(seg(t,a,a+600)); e.style.opacity=k; wires[i].style.opacity=k?1:0; wires[i].style.strokeDashoffset=1-k; if(!k) return;
    const r=marks[i].getBoundingClientRect(), w=e.offsetWidth, h=e.offsetHeight, L=D.left-P.left, T=D.top-P.top, B=D.bottom-P.top, x0=r.left-P.left, y0=r.top-P.top;
    if(wide){const y=y0+r.height/2, x=L-40; e.style.transform=`translate(${x-w-(1-k)*16}px,${y-h/2}px)`; wires[i].setAttribute('d',`M${x+12} ${y}H${x0-2}`)}
    else{const up=i!==1, x=x0+r.width*[.8,.5,.32][i], y=up?T-12:B+12; e.style.transform=`translate(${x-w/2}px,${up?y-h:y}px)`; wires[i].setAttribute('d',`M${x} ${up?y+2:y-2}V${up?y0-2:y0+r.height+2}`)}})}
function show(){
  if(own==null) p=cl((t-A)/OPEN);
  side=ease(seg(t,SIDE,WALK)); pose(p,cl(t/LIT)); lamp(); pair.style.setProperty('--m',side.toFixed(4)); window.phoneAt(seg(t,WALK,END));
}
function step(now){const d=Math.min(50,now-last); last=now; t=Math.min(END,t+d);
  if(own!=null&&p!==own) p=own>p?Math.min(own,p+d/OPEN):Math.max(own,p-d/SHUT);
  show(); run=t<END||own!=null&&p!==own; if(run) raf=requestAnimationFrame(step)}
const go=()=>{if(run) return; run=true; last=performance.now(); raf=requestAnimationFrame(step)};
if(calm){p=side=1; t=END; pose(1,1); lamp(); pair.style.setProperty('--m',1); window.phoneAt(.8)} else show();
let on=false; if(!calm) new IntersectionObserver(es=>{const e=es[es.length-1];
  if(!e.isIntersecting){on=false; cancelAnimationFrame(raf); run=false; t=0; own=null; show()}
  else if(e.intersectionRatio>=.35&&!on){on=true; Promise.all([...box.querySelectorAll('img')].map(i=>{i.loading='eager';return i.decode().catch(()=>{})})).then(()=>{if(on) go()})}
},{threshold:[0,.35]}).observe(pair);
q('.duo').addEventListener('click',()=>{own=own==null?(p>.5?0:1):1-own; if(calm){p=own;pose(p,1);lamp()} else go()});
addEventListener('resize',()=>{if(calm){pose(p,1);lamp();window.phoneAt(.8)} else if(!run) show()})}
/* two groups, one explorer: a beam runs from each group to the parts it looks at, and the parts take their real weight */
(()=>{const box=document.querySelector('.sees'); if(!box) return;
const card=box.querySelector('.ex'), svg=box.querySelector('.beams'), sets=[...box.querySelectorAll('ol')];
const mix=(a,b,t)=>a+(b-a)*t, ease=x=>1-Math.pow(1-x,3); let W=0, H=0, done=matchMedia('(prefers-reduced-motion:reduce)').matches, grow=done?1:0;
function draw(){const B=box.getBoundingClientRect(), C=card.getBoundingClientRect(); W=B.width; H=B.height; svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
 const wide=innerWidth>=960, k=wide?.2:.32;
 svg.querySelectorAll('path').forEach(p=>{const s=+p.dataset.s, L=sets[s].children, r=L[+p.dataset.i].getBoundingClientRect();
  const top=L[0].getBoundingClientRect().top-B.top, end=L[L.length-1].getBoundingClientRect().bottom-B.top, mid=mix(top,end,s?(wide?.2:.5):(wide?.64:.5));
  const x0=s?W:0, x1=(s?C.right:C.left)-B.left+(s?-1:1), a=r.top-B.top, b=r.bottom-B.top, m=(top+end)/2, a0=mid+(a-m)*k, b0=mid+(b-m)*k, h=(x0+x1)/2;
  p.setAttribute('d',`M${x0} ${a0}C${h} ${a0} ${h} ${a} ${x1} ${a}V${b}C${h} ${b} ${h} ${b0} ${x0} ${b0}Z`)});
 for(const [n,g] of [...svg.querySelectorAll('linearGradient')].entries()){const s=n>2?1:0; g.setAttribute('x1',s?W:0); g.setAttribute('x2',(s?C.right:C.left)-B.left)}}
const set=t=>{grow=t; box.style.setProperty('--k',t.toFixed(4)); draw()};
set(grow); let w=innerWidth; addEventListener('resize',()=>{if(innerWidth!==w){w=innerWidth; draw()}}); document.fonts&&document.fonts.ready.then(draw);
if(done){box.classList.add('on'); return}
new IntersectionObserver((es,o)=>{if(!es.some(e=>e.isIntersecting)) return; o.disconnect(); draw(); box.classList.add('on');
 const t0=performance.now()+900; requestAnimationFrame(function f(n){const x=Math.min(1,Math.max(0,(n-t0)/1200)); set(ease(x)); if(x<1) requestAnimationFrame(f)})},{threshold:.4}).observe(card)})();
/* the same dial for the networks: 100 blades are 100 networks, the lit ones made this choice. Counted on 27 Dec 2026 in the open settings (envs.js) of 259 public explorers from chains.blockscout.com: a chart on the homepage 234, own logo 219, own banner colors 163 */
(()=>{const box=document.querySelector('.netw'); if(!box) return; const q=e=>box.querySelector(e), R=matchMedia('(prefers-reduced-motion:reduce)').matches;
const pol=(r,v)=>{const a=v/50*Math.PI;return (360+r*Math.sin(a)).toFixed(1)+' '+(360-r*Math.cos(a)).toFixed(1)}, arc=(r,a,b)=>`A${r} ${r} 0 ${Math.abs(b-a)>50?1:0} ${b>a?1:0} ${pol(r,b)}`, wedge=(r1,r2,a,b)=>`M${pol(r2,a)}${arc(r2,a,b)}L${pol(r1,b)}${arc(r1,b,a)}Z`;
const S=[[90,'show a chart on\u00a0the\u00a0homepage','Statistics'],[85,'add their own logo','Logo'],[63,'set their own banner\u00a0colors','Colors']];
q('.dial').innerHTML=`<svg viewBox="0 0 720 720" aria-hidden="true"><path class="band" d="${wedge(176,232,0,50)}${wedge(176,232,50,100)}"/>${Array.from({length:100},(_,i)=>`<path class="bl" style="--i:${i}" d="M${pol(248,i+.5)}L${pol(344,i+.5)}"/>`).join('')}<path class="fill"/><path id="labn" fill="none" d="M${pol(192,1)}${arc(192,1,27)}"/><text><textPath href="#labn" startOffset="50%"></textPath></text><path class="lead" pathLength="1"/></svg><p aria-live="off"><b></b><span></span></p>`;
q('.view').innerHTML=`<h3>Homepage</h3><div class="nb">${S.map(s=>`<button type="button">${s[2]}</button>`).join('')}</div><div class="hp" aria-hidden="true"><p class="hlogo"><i></i><i></i></p><p class="hban"><i></i><i></i></p><div class="hstat"><p><i></i><i></i><i></i><i></i></p><p class="hbars">${[52,64,58,72,66,80,70,88,76,92,84,100].map((h,i)=>`<i style="--h:${h}%;--i:${i}"></i>`).join('')}</p></div></div>`;
const bl=[...box.querySelectorAll('.bl')], bt=[...box.querySelectorAll('button')], lead=q('.lead'), fill=q('.fill'); let at=0, auto=!R, seen=false, now=0, raf=0;
/* the line leaves the dial where the share ends and comes to the card at the height of its tabs */
function line(){const d=q('.dial').getBoundingClientRect(), h=q('.view').getBoundingClientRect(), b=q('.nb').getBoundingClientRect(), u=720/d.width, n=S[at][0]; if(!d.width) return;
 const y=(b.top+b.height/2-d.top)*u, end=100-Math.acos(Math.max(-1,Math.min(1,(360-y)/360)))/2/Math.PI*100; lead.setAttribute('d',`M${pol(344,n-.5)}L${pol(360,n-.5)}${arc(360,n-.5,end)}H${((h.right-d.left)*u).toFixed(1)}`)}
function lit(v){now=v; bl.forEach((e,i)=>e.classList.toggle('lit',i<Math.round(v))); q('.dial b').textContent=Math.round(v)+'%'; const c=Math.max(1,v)-.3; fill.setAttribute('d',`M${pol(232,.3)}A232 232 0 ${c>50?1:0} 1 ${pol(232,c)}L${pol(176,c)}A176 176 0 ${c>50?1:0} 0 ${pol(176,.3)}Z`)}
function pick(k){at=k; bt.forEach((e,i)=>e.setAttribute('aria-pressed',i===k)); q('.hp').dataset.k=k; q('.dial span').textContent=S[k][1]; q('textPath').textContent=S[k][2]; line(); lead.style.animation='none'; void lead.getBoundingClientRect(); lead.style.animation='';
 cancelAnimationFrame(raf); const a=now, z=S[k][0]; if(R){lit(z);return} const t0=performance.now(); raf=requestAnimationFrame(function f(t){const x=Math.min(1,Math.max(0,(t-t0)/800)); lit(a+(z-a)*(1-Math.pow(1-x,3))); if(x<1) raf=requestAnimationFrame(f)})}
bt.forEach((e,i)=>{e.addEventListener('click',()=>{auto=false;pick(i)})}); lit(R?S[0][0]:0); new ResizeObserver(line).observe(box);
if(R) pick(0); else{q('.dial span').textContent=S[0][1]; bt[0].setAttribute('aria-pressed',true)}
let went=R; new IntersectionObserver(e=>{seen=e[0].isIntersecting; if(seen&&!went){went=true; box.classList.add('on'); pick(0)}},{threshold:.4}).observe(q('.dial')); if(R) box.classList.add('on');
setInterval(()=>{if(auto&&seen&&!document.hidden) pick((at+1)%3)},3600)})();
/* two dials side by side, users over networks: only the figures. Same numbers as the two sections above */
(()=>{const box=document.querySelector('.duet'); if(!box) return; const R=matchMedia('(prefers-reduced-motion:reduce)').matches, [A,B]=box.children;
const pol=(r,v)=>{const a=v/50*Math.PI;return (360+r*Math.sin(a)).toFixed(1)+' '+(360-r*Math.cos(a)).toFixed(1)}, arc=(r,a,b)=>`A${r} ${r} 0 ${Math.abs(b-a)>50?1:0} ${b>a?1:0} ${pol(r,b)}`, wedge=(r1,r2,a,b)=>`M${pol(r2,a)}${arc(r2,a,b)}L${pol(r1,b)}${arc(r1,b,a)}Z`;
const blades=(a,b)=>Array.from({length:b-a},(_,i)=>`<path class="bl" style="--i:${a+i}" d="M${pol(248,a+i+.5)}L${pol(344,a+i+.5)}"/>`).join(''), mid=n=>`<p aria-live="off"><strong>${n}</strong><b></b><span></span></p>`;
/* users: three shares of one whole */
const U=[[75,'check one\u00a0transaction','Transactions',0,75],[15,'read contracts','Contracts',75,90],[10,'check their portfolio','Portfolio',90,100]];
A.innerHTML=`<svg viewBox="0 0 720 720" role="group" aria-label="Users, shares of visitors"><circle class="disc" cx="360" cy="360" r="360"/>${U.map(([n,t,s,a,b],k)=>{const [r,p,q]=k?[192,a,b]:[216,62,13]; return `<g tabindex="0" role="button" aria-label="${n}% ${t}"><path class="hit" d="${wedge(176,344,a,b)}"/><path class="band" d="${wedge(176,232,a+.3,b-.3)}"/>${blades(a,b)}<path id="du${k}" fill="none" d="M${pol(r,p)}${arc(r,p,q)}"/><text><textPath href="#du${k}" startOffset="50%">${s}</textPath></text></g>`}).join('')}</svg>${mid('Users')}`;
/* networks: two answers, not shares of one whole, so the ring is split 50/50 and the figure is said in the middle */
const N=[[90,'show a chart on\u00a0the\u00a0homepage','Statistics',0,50],[85,'add their own logo or\u00a0colors','Customization',50,100]];
B.innerHTML=`<svg viewBox="0 0 720 720" role="group" aria-label="Networks, what they set up">${N.map(([v,t,l,a,b],k)=>`<g tabindex="0" role="button" aria-label="${v}% ${t}"><path class="hit" d="${wedge(176,344,a,b)}"/><path class="band" d="${wedge(176,232,a+.3,b-.3)}"/>${blades(a,b)}<path id="dn${k}" fill="none" d="M${pol(192,a+5)}${arc(192,a+5,b-5)}"/><text><textPath href="#dn${k}" startOffset="50%">${l}</textPath></text></g>`).join('')}</svg>${mid('Networks')}`;
const gs=[...A.querySelectorAll('g')], ng=[...B.querySelectorAll('g')], say=(d,n,t)=>{d.querySelector('b').textContent=n+'%'; if(t) d.querySelector('span').textContent=t}; let u=0, n=0, auto=!R, seen=false;
const users=k=>{u=k; gs.forEach((g,i)=>g.setAttribute('aria-pressed',i===k)); say(A,U[k][0],U[k][1])};
const nets=k=>{n=k; ng.forEach((g,i)=>g.setAttribute('aria-pressed',i===k)); say(B,N[k][0],N[k][1])};
const act=(g,f)=>{g.addEventListener('click',()=>{auto=false;f()}); g.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();auto=false;f()}})};
gs.forEach((g,i)=>{act(g,()=>users(i)); g.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){auto=false;if(i!==u)users(i)}})}); ng.forEach((g,i)=>{act(g,()=>nets(i)); g.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse'){auto=false;if(i!==n)nets(i)}})});
/* no entrance on scroll: both dials are complete from the start, only the figures take turns while in view */
users(0); nets(0);
new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.35}).observe(box);
/* they take turns, one changes at a time */
let turn=0; setInterval(()=>{if(auto&&seen&&!document.hidden){if(turn++%2) nets((n+1)%2); else users((u+1)%3)}},2400)})();