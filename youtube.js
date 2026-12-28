// Filmati del sito: partono da soli, muti e in continuo, senza pulsanti. [larghezza, altezza]
const TUBO={plus:[1280,720],'jelly-fish':[1280,720]};
const tubo=p=>{const t=TUBO[p[0]],n=p[1].replace(/<[^>]*>/g,' ');return t?`<figure class="fm yt" data-y><video muted loop playsinline preload="metadata" poster="video/${p[0]}.jpg" width="${t[0]}" height="${t[1]}" aria-label="Video: ${n}"><source src="video/${p[0]}.mp4" type="video/mp4"></video></figure>`:''};
const tuboAvvia=R=>R.querySelectorAll('[data-y] video').forEach(v=>{if(matchMedia('(prefers-reduced-motion:reduce)').matches)v.controls=true;else suona(v)});
const tuboFerma=()=>{};
