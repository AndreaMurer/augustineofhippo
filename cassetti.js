// Plus: i sei cassetti che si aprono e si chiudono, dal filmato originale del progetto. [secondo in cui comincia, italiano, inglese]
const CASSETTI=[[0,'Telecomando','Remote control'],[7.167,'Memoria esterna','External memory'],[14.167,'Lettore CD','CD player'],[20,'Musicassetta','Cassette'],[24.083,'Schede di memoria','Memory cards'],[27.875,'Giradischi','Turntable']];
const cassetti=()=>{const j=L==='it'?1:2,s=innerWidth*devicePixelRatio>1250?'':'-m';
 return `<section class="cvv" data-k><video class="kv" muted loop playsinline preload="metadata" poster="video/plus-cassetti.jpg" width="1920" height="1080" aria-label="Plus, ${L==='it'?'i cassetti si aprono e si chiudono':'the drawers open and close'}"><source src="video/plus-cassetti${s}.mp4" type="video/mp4"></video><div class="cvb">${CASSETTI.map((c,k)=>`<button type="button" aria-pressed="${!k}">${c[j]}</button>`).join('')}</div></section>`};
const cassAvvia=R=>R.querySelectorAll('[data-k]').forEach(s=>{const v=s.querySelector('video'),B=[...s.querySelectorAll('button')],fermo=matchMedia('(prefers-reduced-motion:reduce)').matches;let k=0,fine=0;
 const segna=n=>{k=n;B.forEach((b,j)=>b.setAttribute('aria-pressed',j===n))},dove=()=>{let n=0;CASSETTI.forEach((c,j)=>{if(v.currentTime>=c[0]-.02)n=j});return n};
 const apri=n=>{segna(n);v.currentTime=CASSETTI[n][0]+.01;fine=fermo?(CASSETTI[n+1]||[v.duration||37.2])[0]-.08:0;v.play().catch(()=>{})};
 v.addEventListener('timeupdate',()=>{if(v.seeking)return;if(fine&&v.currentTime>=fine){fine=0;v.pause();return}const n=dove();if(n!==k)segna(n)});
 B.forEach((b,n)=>b.addEventListener('click',()=>apri(n)));v.addEventListener('click',()=>apri((k+1)%B.length));if(!fermo)suona(v)});
