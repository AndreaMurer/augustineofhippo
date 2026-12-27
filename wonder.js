// Scheda di Wonder Ville: il container da aprire a mano e una sezione per ogni edificio.
const WONDER={
it:{h:'Aprilo tu',p:'Trascina il cursore e il container diventa una casa.',s:[
 ['casa','La Casa di Babbo Natale','Tre moduli, circa 45 metri quadrati, e una torre alta 8,70 metri. Il tetto è ripiegato nel modulo centrale: le due falde escono, ruotano e si chiudono sul colmo. A fine evento la sequenza si inverte e tutto rientra nel container.'],
 ['fabbrica','La Fabbrica','Si parte da tre moduli e si può raddoppiare a sei. Con le falde si alza anche il lucernario a tutta lunghezza. Finito il Natale basta cambiare allestimento e diventa un birrificio.'],
 ['posta','L’Ufficio Postale','Il più piccolo: due moduli, circa 30 metri quadrati, e la stessa torre della Casa. Qui la falda si apre in due tempi, prima si alza e poi si allunga fino al colmo.']]},
en:{h:'Open it yourself',p:'Drag the slider and the container becomes a house.',s:[
 ['casa','Santa’s House','Three modules, about 45 square metres, and a tower 8.70 metres high. The roof is folded inside the central module: the two pitches come out, rotate and close at the ridge. When the event is over the sequence is reversed and everything goes back into the container.'],
 ['fabbrica','The Factory','It starts from three modules and can double to six. The full-length skylight rises together with the roof. Once Christmas is over, a new set-up is all it takes to turn it into a brewery.'],
 ['posta','The Post Office','The smallest one: two modules, about 30 square metres, and the same tower as the House. Here the roof opens in two steps: first it lifts, then it extends to the ridge.']]}};
const wonder=(L,im)=>{const w=WONDER[L],I=(c,...n)=>`<div class="wi w${c}">${n.map(k=>im('wonder-ville-'+k)).join('')}</div>`,
 vi=(f,t)=>`<figure class="wf"><video controls controlslist="nodownload" playsinline muted loop preload="none" poster="video/wonder-ville-${f}.jpg" width="1280" height="720" aria-label="Video: ${t}"><source src="video/wonder-ville-${f}.mp4" type="video/mp4"></video></figure>`,
 bl=(c,[f,t,p],e='')=>`<section class="wb ${c}"><div class="wv"><h3>${t}</h3><p>${p}</p>${e}</div>${vi(f,t)}</section>`;
 return `<section class="wv"><h3>${w.h}</h3><p>${w.p}</p><div class="wa"><canvas width="1040" height="585" aria-hidden="true"></canvas><input type="range" min="0" max="59" value="0" step="1" aria-label="${w.h}"></div></section>`+
 bl('a',w.s[0])+I('y',8,2)+I('x',3,7)+bl('b',w.s[1])+I('k',11,1)+I('y',10,4)+bl('c',w.s[2],im('wonder-ville-6'))+`<div class="wg">${vi('giorno','Wonder Ville')}</div>`+I('u',9)};
const wonderAvvia=d=>{const c=d.querySelector('.wa canvas'),r=d.querySelector('.wa input');if(!c)return;const x=c.getContext('2d'),F=[];let toccato=false,v=0;
 const dis=()=>{const n=+r.value;let i=F[n];if(!(i&&i.complete&&i.naturalWidth))i=F.slice(0,n+1).reverse().find(q=>q&&q.complete&&q.naturalWidth);if(i)x.drawImage(i,0,0,1040,585);r.style.setProperty('--v',n/59*100+'%')};
 const carica=()=>{if(F.length)return;for(let k=0;k<60;k++){const i=new Image();i.onload=()=>{if(k<=+r.value)dis()};i.src=`video/apri/${String(k).padStart(2,'0')}.webp`;F.push(i)}};
 r.addEventListener('input',()=>{toccato=true;dis()});
 // si trascina anche direttamente sul disegno
 let da=null;c.addEventListener('pointerdown',e=>{toccato=true;da=[e.clientX,+r.value];c.setPointerCapture(e.pointerId)});c.addEventListener('pointermove',e=>{if(!da)return;r.value=Math.round(da[1]+(e.clientX-da[0])/c.clientWidth*75);dis()});['pointerup','pointercancel'].forEach(q=>c.addEventListener(q,()=>da=null));
 // la prima volta si apre appena da solo, per far capire che si muove
 const invito=()=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;const t0=performance.now(),a=()=>{if(toccato||!c.isConnected)return;const u=(performance.now()-t0)/3200;if(u>=1){r.value=0;dis();return}r.value=Math.round(Math.sin(u*Math.PI)*26);dis();requestAnimationFrame(a)};setTimeout(a,500)};
 new IntersectionObserver((e,o)=>{if(!e[e.length-1].isIntersecting)return;carica();if(e[e.length-1].intersectionRatio>.6){o.disconnect();invito()}},{rootMargin:'0px',threshold:[0,.65]}).observe(c)};
