// Quadrante SBANG: le due ghiere e le lancette si muovono davvero. Prima il secondo fuso orario, poi il cronometro.
const quadrante=()=>{const it=L==='it',N=['Mumbai','Kathmandu',it?'Cronometro':'Chronograph'];
 return `<section class="qds" data-qd><div class="qdw"><div class="qd" role="img" aria-label="${it?'Quadrante SBANG visto dall’alto: le ghiere girano e segnano il secondo fuso orario':'SBANG dial from above: the bezels turn and show the second time zone'}">${['base','min','ore'].map(f=>`<img class="nz q-${f}" src="img/sbang-q-${f}.webp" width="1224" height="1700" alt="" loading="lazy">`).join('')}<svg viewBox="0 0 54 75" aria-hidden="true"><g class="lh"><path d="M25.8 30v-7.6"/></g><g class="ln"><path d="M25.8 26v-7.2"/></g></svg>${['lo','lm'].map(f=>`<img class="nz q-${f}" src="img/sbang-q-${f}.webp" width="1224" height="1700" alt="" loading="lazy">`).join('')}</div></div>
<div class="qdt"><p class="qa"></p><p class="qb"></p><p class="qc"></p><p class="qe" aria-live="off"></p><div class="cvb">${N.map((n,k)=>`<button type="button" aria-pressed="${!k}">${n}</button>`).join('')}</div></div></section>`};
const quadAvvia=R=>R.querySelectorAll('[data-qd]').forEach(s=>{const it=L==='it',$q=c=>s.querySelector(c),B=[...s.querySelectorAll('button')],calmo=matchMedia('(prefers-reduced-motion:reduce)').matches;
 let giro=0,tocco=false,vista=false,avviato=false,ora=610,gh=0,gm=0,modo=0; // ora: minuti sul quadrante; gh, gm: gradi delle ghiere
 const mod=(x,n)=>((x%n)+n)%n,due=n=>String(n).padStart(2,'0');
 const disegna=()=>{const H=ora/2,M=ora*6,r=(c,a)=>$q(c).style.transform=`rotate(${a}deg)`;r('.q-ore',gh);r('.q-min',gm);r('.q-lo',H);r('.q-lm',M);$q('.lh').setAttribute('transform',`rotate(${H} 25.8 37.5)`);$q('.ln').setAttribute('transform',`rotate(${M} 25.8 37.5)`)};
 const legge=()=>{const m=Math.round(mod(ora*6-gm,360)/6)%60,o=mod(ora/2-gh,360)/30;return [Math.round(mod(o-m/60,12))%12,m]};
 const T=(a,b,c,e)=>{$q('.qa').textContent=a;$q('.qb').textContent=b;$q('.qc').textContent=c;$q('.qe').textContent=e};
 const vai=(z,ms,g,ogni)=>new Promise(ok=>{const a=[ora,gh,gm],b=[z.ora??ora,z.gh??gh,z.gm??gm],fine=()=>{[ora,gh,gm]=b;disegna();ogni&&ogni();ok()};if(calmo)return fine();let t0=0;const f=t=>{if(g!==giro||!s.isConnected)return;t0=t0||t;const q=Math.min(1,(t-t0)/ms),e=q*q*(3-2*q);[ora,gh,gm]=a.map((x,i)=>x+(b[i]-x)*e);disegna();ogni&&ogni();if(q<1)requestAnimationFrame(f);else fine()};requestAnimationFrame(f)});
 const sosta=(ms,g)=>new Promise(ok=>{let r=ms;const t=setInterval(()=>{if(g!==giro||!s.isConnected)return clearInterval(t);if(!document.hidden&&vista)r-=100;if(r<=0){clearInterval(t);ok()}},100)});
 const orario=x=>due(Math.floor(x/60)%24)+':'+due(Math.round(x%60));
 const fuso=async(n,g)=>{const [c,d]=[['Mumbai',330],['Kathmandu',345]][n],z=610+d,Lo=it?'Londra':'London';ora=mod(ora,720);gh=mod(gh,360);gm=mod(gm,360);
  T(Lo,'10:10',c,it?'Le lancette segnano l’ora di casa.':'The hands show home time.');await vai({ora:610,gh:0,gm:0},900,g);await sosta(900,g);
  T(Lo,'10:10',c,it?'La ghiera interna porta le ore.':'The inner bezel sets the hours.');await vai({gh:-d/2},1900,g);await sosta(500,g);
  T(Lo,'10:10',c,it?'La ghiera esterna porta i minuti.':'The outer bezel sets the minutes.');await vai({gm:-(d%60)*6},1900,g);
  T(Lo,'10:10',c+' '+orario(z),it?(d%60===30?'Cinque ore e mezza di differenza, lette sulle ghiere.':'Cinque ore e tre quarti di differenza, lette sulle ghiere.'):(d%60===30?'Five and a half hours apart, read on the bezels.':'Five and three quarter hours apart, read on the bezels.'));await sosta(3600,g)};
 const crono=async g=>{gh=mod(gh,360);gm=mod(gm,360);const A=it?'Partenza':'Start',Z=it?'Arrivo':'Finish';T(A,'10:10','',it?'Il 12 va sulla lancetta delle ore, il 60 su quella dei minuti.':'The 12 goes on the hour hand, the 60 on the minute hand.');await vai({ora:610,gh:305,gm:60},1700,g);await sosta(1500,g);
  await vai({ora:1065},5200,g,()=>{const [h,m]=legge();T(ora>1064?Z:'',orario(ora),`${h} h ${due(m)} min`,it?'Le ghiere restano ferme e contano il tempo passato.':'The bezels stay still and count the time gone by.')});await sosta(3800,g)};
 const segna=n=>{modo=n;B.forEach((b,j)=>b.setAttribute('aria-pressed',j===n))};
 const corre=async n=>{const g=++giro;segna(n);await(n<2?fuso(n,g):crono(g));if(g===giro&&!tocco&&!calmo)corre((n+1)%3)};
 B.forEach((b,j)=>b.addEventListener('click',()=>{tocco=true;vista=true;corre(j)}));disegna();T(it?'Londra':'London','10:10','Mumbai',it?'Le lancette segnano l’ora di casa.':'The hands show home time.');
 new IntersectionObserver(e=>{vista=e[e.length-1].isIntersecting;if(vista&&!avviato){avviato=true;corre(0)}},{threshold:.35}).observe($q('.qd'))});
