// Filmati con musica sul canale YouTube dello studio. Partono da soli con il suono; se il browser non lo permette partono muti.
const TUBO={plus:'oLM2j8PhB1A','jelly-fish':'NlEwEb0beq0','stick-it':'2sOanFSuQvU'};
const tubo=p=>TUBO[p[0]]?`<figure class="fm yt${p[0]==='stick-it'?' q1':''}" data-y="${TUBO[p[0]]}" data-n="${p[1].replace(/<[^>]*>/g,' ')}"></figure>`:'';
const tuboAvvia=R=>R.querySelectorAll('[data-y]').forEach(b=>{const id=b.dataset.y,H='https://www.youtube-nocookie.com',f=document.createElement('iframe'),fermo=matchMedia('(prefers-reduced-motion:reduce)').matches;let stato=-9,pronto=false,muto=false,visto=false;
 f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';f.title='Video: '+b.dataset.n;
 f.src=`${H}/embed/${id}?enablejsapi=1&autoplay=${fermo?0:1}&playsinline=1&rel=0&hl=${L}&origin=${encodeURIComponent(location.origin)}`;
 const di=(func,args=[])=>f.contentWindow&&f.contentWindow.postMessage(JSON.stringify({event:'command',func,args}),H);
 const senti=e=>{if(!f.isConnected){removeEventListener('message',senti);return}if(e.source!==f.contentWindow||e.origin!==H)return;let m;try{m=JSON.parse(e.data)}catch(_){return}pronto=true;const s=m.info&&typeof m.info==='object'?m.info.playerState:m.event==='onStateChange'?m.info:undefined;if(typeof s==='number'){if(s===0&&stato!==0){di('seekTo',[0,true]);di('pauseVideo')}stato=s}};
 addEventListener('message',senti);
 f.addEventListener('load',()=>{let n=0;const t=setInterval(()=>{if(!f.isConnected||pronto||n++>20)return clearInterval(t);f.contentWindow.postMessage(JSON.stringify({event:'listening',id}),H)},250);
  if(!fermo)setTimeout(()=>{if(f.isConnected&&pronto&&stato!==1&&stato!==3&&!muto){muto=true;di('mute');di('playVideo')}},2600)});
 new IntersectionObserver((e,o)=>{if(!b.isConnected)return o.disconnect();const v=e[e.length-1].isIntersecting;if(v&&!visto){visto=true;b.append(f)}else if(!v&&visto&&stato===1)di('pauseVideo')},{threshold:.25}).observe(b)});
const tuboFerma=R=>R.querySelectorAll('[data-y] iframe').forEach(f=>f.remove());
