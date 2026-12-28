// Filmati con musica sul canale YouTube dello studio, che partono da soli con il suono. Dove YouTube non li fa vedere
// (paese bloccato, rete, errore) resta il filmato senza musica del sito. [id, larghezza, altezza]
const TUBO={plus:['oLM2j8PhB1A',1280,720],'jelly-fish':['NlEwEb0beq0',1280,720],'stick-it':['2sOanFSuQvU',900,900]};
const tubo=p=>{const t=TUBO[p[0]],n=p[1].replace(/<[^>]*>/g,' ');return t?`<figure class="fm yt${t[1]===t[2]?' q1':''}" data-y="${t[0]}" data-n="${n}"><video muted loop playsinline preload="metadata" poster="video/${p[0]}.jpg" width="${t[1]}" height="${t[2]}" aria-label="Video: ${n}"><source src="video/${p[0]}.mp4" type="video/mp4"></video></figure>`:''};
const tuboAvvia=R=>R.querySelectorAll('[data-y]').forEach(b=>{const id=b.dataset.y,H='https://www.youtube-nocookie.com',v=b.querySelector('video');
 if(matchMedia('(prefers-reduced-motion:reduce)').matches){v.controls=true;return}
 let stato=-9,muto=false,visto=false,deciso='',f=null,t1=0;
 const di=(func,args=[])=>f&&f.contentWindow&&f.contentWindow.postMessage(JSON.stringify({event:'command',func,args}),H);
 const muta=()=>{if(deciso)return;deciso='sito';clearInterval(t1);removeEventListener('message',senti);if(f)f.remove();f=null;b.classList.remove('va');suona(v)};
 const parte=()=>{if(deciso)return;deciso='tubo';clearInterval(t1);v.pause();b.classList.add('va')};
 const senti=e=>{if(!f||!f.isConnected){removeEventListener('message',senti);return}if(e.source!==f.contentWindow||e.origin!==H)return;let m;try{m=JSON.parse(e.data)}catch(_){return}
  if(m.event==='onError')return muta();const i=m.info,s=i&&typeof i==='object'?i.playerState:m.event==='onStateChange'?i:undefined;if(typeof s!=='number')return;
  if(s===1)parte();if(s===0&&stato!==0){di('seekTo',[0,true]);di('pauseVideo')}stato=s};
 const prova=()=>{f=document.createElement('iframe');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title='Video: '+b.dataset.n;
  f.src=`${H}/embed/${id}?enablejsapi=1&autoplay=1&playsinline=1&rel=0&hl=${L}&origin=${encodeURIComponent(location.origin)}`;addEventListener('message',senti);
  f.addEventListener('load',()=>{let n=0;t1=setInterval(()=>{if(!f||!f.isConnected||n++>24)return clearInterval(t1);f.contentWindow.postMessage(JSON.stringify({event:'listening',id}),H);di('addEventListener',['onError']);di('addEventListener',['onStateChange'])},250);
   setTimeout(()=>{if(f&&!deciso&&!muto){muto=true;di('mute');di('playVideo')}},2200)});
  b.append(f);setTimeout(muta,7000)};
 new IntersectionObserver((e,o)=>{if(!b.isConnected)return o.disconnect();const s=e[e.length-1].isIntersecting;if(s&&!visto){visto=true;prova()}else if(!s&&deciso==='tubo'&&stato===1)di('pauseVideo')},{threshold:.25}).observe(b)});
const tuboFerma=R=>R.querySelectorAll('[data-y] iframe').forEach(f=>f.remove());
