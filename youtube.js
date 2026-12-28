// Filmati puliti del sito. Il pulsante giallo passa alla versione con la musica, sul canale YouTube dello studio:
// YouTube si carica solo dopo il tocco. Dove il video e' bloccato resta quello del sito. [id, larghezza, altezza]
const TUBO={plus:['oLM2j8PhB1A',1280,720],'jelly-fish':['NlEwEb0beq0',1280,720],'stick-it':['2sOanFSuQvU',900,900]};
const tubo=p=>{const t=TUBO[p[0]],n=p[1].replace(/<[^>]*>/g,' ');return t?`<figure class="fm yt${t[1]===t[2]?' q1':''}" data-y="${t[0]}" data-n="${n}"><video muted loop playsinline preload="metadata" poster="video/${p[0]}.jpg" width="${t[1]}" height="${t[2]}" aria-label="Video: ${n}"><source src="video/${p[0]}.mp4" type="video/mp4"></video><button type="button" class="mus">${L==='it'?'Con la musica':'With music'}</button></figure>`:''};
const tuboAvvia=R=>R.querySelectorAll('[data-y]').forEach(b=>{const id=b.dataset.y,H='https://www.youtube-nocookie.com',v=b.querySelector('video'),m=b.querySelector('.mus');let f=null,deciso=false,pronto=false,stato=-9,t1=0;
 if(matchMedia('(prefers-reduced-motion:reduce)').matches)v.controls=true;else suona(v);
 const di=(func,args=[])=>f&&f.contentWindow&&f.contentWindow.postMessage(JSON.stringify({event:'command',func,args}),H);
 const no=()=>{if(deciso)return;deciso=true;clearInterval(t1);removeEventListener('message',senti);if(f)f.remove();f=null;m.disabled=true;m.textContent=L==='it'?'Musica non disponibile nel tuo paese':'Music not available in your country';setTimeout(()=>m.remove(),3500)};
 const si=()=>{if(deciso)return;deciso=true;clearInterval(t1);const w=v.cloneNode(true);w.removeAttribute('loop');v.replaceWith(w);w.preload='none';v.pause();m.remove();b.classList.add('va')};
 const senti=e=>{if(!f||!f.isConnected){removeEventListener('message',senti);return}if(e.source!==f.contentWindow||e.origin!==H)return;let q;try{q=JSON.parse(e.data)}catch(_){return}
  if(q.event==='onError')return no();const i=q.info;if(i&&i.videoData&&i.videoData.errorCode)return no();const s=i&&typeof i==='object'?i.playerState:q.event==='onStateChange'?i:undefined;if(typeof s!=='number')return;
  pronto=true;if(s===1)si();if(s===0&&stato!==0){di('seekTo',[0,true]);di('pauseVideo')}stato=s};
 m.addEventListener('click',()=>{if(f)return;m.textContent=L==='it'?'Un attimo…':'One moment…';f=document.createElement('iframe');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title='Video: '+b.dataset.n;
  f.src=`${H}/embed/${id}?enablejsapi=1&autoplay=1&playsinline=1&rel=0&hl=${L}&origin=${encodeURIComponent(location.origin)}`;addEventListener('message',senti);
  f.addEventListener('load',()=>{let n=0;t1=setInterval(()=>{if(!f||!f.isConnected||n++>24)return clearInterval(t1);f.contentWindow.postMessage(JSON.stringify({event:'listening',id}),H);di('addEventListener',['onError']);di('addEventListener',['onStateChange'])},250);setTimeout(()=>{if(!deciso)di('playVideo')},1200)});
  b.append(f);setTimeout(()=>pronto?si():no(),7000)})});
const tuboFerma=R=>R.querySelectorAll('[data-y] iframe').forEach(f=>f.remove());
