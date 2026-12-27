// Foto fatte dalla stessa inquadratura: una scena sola che cambia da se' o toccando i nomi. [numero della foto, italiano, inglese]
const VISTE={
plus:[[1,'Chiuso','Closed'],[3,'Cassetto','Drawer'],[5,'Braccio','Arm'],[2,'Giradischi','Turntable'],[4,'Musicassetta','Cassette'],[6,'Memoria esterna','External memory']],
'magic-desk':[[1,'Chiusa','Closed'],[3,'Lo scomparto nascosto','The hidden compartment']],
'cocktail-magic-cabinet':[[2,'Il vassoio','The tray'],[4,'Il cassetto','The drawer'],[3,'Il ghiaccio','The ice']],
agricooltur:[[1,'Il raccolto','The harvest'],[2,'L’impianto','The system']],
barcaggio:[[6,'Chiuso','Closed'],[3,'Aperto','Open']],
shepherd:[[6,'Chiuso','Closed'],[4,'Aperto','Open']],
'verba-volant':[[2,'Stilografica','Fountain pen'],[4,'Roller','Rollerball'],[3,'A sfera','Ballpoint']],
'sit-stand':[[4,'Finitura rigata','Ribbed finish'],[6,'Finitura legno','Wood finish']],
'enso-rims':[[1,'Grafica 1','Graphic 1'],[2,'Grafica 2','Graphic 2'],[3,'Grafica 3','Graphic 3']],
'tft-fiat-500':[[1,'Turbo','Turbo'],[2,'Eco index','Eco index'],[3,'Gas','Gas'],[4,'Fari','Headlamps'],[5,'Orologio','Clock'],[6,'Pneumatici','Tyres']]};
const inVista=(p,n)=>(VISTE[p[0]]||[]).some(v=>n===p[0]+'-'+v[0]);
const viste=p=>{const v=VISTE[p[0]];return v?`<section class="cvv" data-v><div class="cvs">${v.map((x,k)=>`<img class="nz${k?'':' on'}" src="img/${p[0]}-${x[0]}.jpg" width="1600" height="1004" alt="${p[1]}, ${x[L==='it'?1:2]}"${k?' loading="lazy"':''}>`).join('')}</div><div class="cvb">${v.map((x,k)=>`<button type="button" aria-pressed="${!k}">${x[L==='it'?1:2]}</button>`).join('')}</div></section>`:''};
const visteAvvia=R=>R.querySelectorAll('[data-v]').forEach(s=>{const I=[...s.querySelectorAll('img')],B=[...s.querySelectorAll('button')];let k=0,tocco=false,vista=false;
 const va=n=>{const c=k;k=(n+I.length)%I.length;if(c===k)return;I.forEach((m,j)=>{m.classList.toggle('on',j===k);m.classList.toggle('era',j===c)});B.forEach((b,j)=>b.setAttribute('aria-pressed',j===k))};
 B.forEach((b,j)=>b.addEventListener('click',()=>{tocco=true;va(j)}));s.querySelector('.cvs').addEventListener('click',()=>{tocco=true;va(k+1)});
 new IntersectionObserver(e=>vista=e[e.length-1].isIntersecting,{threshold:.4}).observe(s.querySelector('.cvs'));if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
 const t=setInterval(()=>{if(!s.isConnected||tocco){clearInterval(t);return}if(vista&&!document.hidden)va(k+1)},I.length>3?1900:2500)});
// Audio dei filmati che girano muti: parte solo se lo chiede chi guarda
document.addEventListener('click',e=>{const b=e.target.closest('.suo');if(!b)return;const a=b.parentNode.querySelector('audio');if(a){a.paused?a.play().catch(()=>{}):a.pause();b.setAttribute('aria-pressed',!a.paused);return}const v=b.parentNode.querySelector('video');v.muted=!v.muted;if(!v.muted){v.currentTime=0;v.play().catch(()=>{})}b.setAttribute('aria-pressed',!v.muted)});
const SUONI={'stick-it':'stick-it','jelly-fish':'mare',shrimp:'mare'};
const suono=id=>SUONI[id]?`<audio loop preload="none" src="video/audio/${SUONI[id]}.m4a"></audio><button type="button" class="suo" aria-pressed="false">Audio</button>`:'';
document.addEventListener('close',e=>e.target.querySelectorAll&&e.target.querySelectorAll('audio').forEach(a=>a.pause()),true);
// Brani famosi dei filmati originali: solo il collegamento al video ufficiale, niente registrazioni sul sito
const BRANI={'stick-it':['Il filmato originale girava su “You Spin Me Round” dei Dead or Alive.','The original clip ran to “You Spin Me Round” by Dead or Alive.','https://www.youtube.com/watch?v=PGNiXGX2nLU']};
const brano=id=>{const b=BRANI[id];return b?`<p class="bra">${b[L==='it'?0:1]} <a href="${b[2]}" target="_blank" rel="noopener">${L==='it'?'Ascoltala su YouTube':'Listen on YouTube'}</a></p>`:''};
