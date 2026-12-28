// Testi dei progetti: le colonne si dividono solo a fine frase e la posizione cambia da progetto a progetto,
// seguendo se possibile i bordi delle foto che vengono subito dopo.
const largoPag=()=>innerWidth>=900;
const tagli=p=>{const o=[];let c=0;[...p.childNodes].forEach(n=>{const s=n.textContent;if(n.nodeType===3){const r=/[.!?][”"»]?\s+(?=[A-ZÀ-Ý“"«])/g;let m;while(m=r.exec(s))o.push({n,i:m.index+m[0].length,c:c+m.index+m[0].length});if(/[.!?][”"»]?\s+$/.test(s)&&n.nextSibling)o.push({n,i:s.length,c:c+s.length})}c+=s.length});return o};
// divide i paragrafi in k gruppi di peso simile; meglio la fine di un paragrafo, altrimenti la fine di una frase
const spartisci=(ps,k)=>{const G=[];let R=ps.slice();for(let q=k;q>1;q--){const L_=R.map(p=>p.textContent.length+45),tot=L_.reduce((a,b)=>a+b,0),meta=tot/q;let ac=0,best=null;
  R.forEach((p,j)=>{if(j){const e=Math.abs(ac-meta)*.62;if(!best||e<best.e)best={e,j,t:null}}if(p.tagName==='P')tagli(p).forEach(t=>{const l=p.textContent.length;if(t.c<70||l-t.c<70)return;const e=Math.abs(ac+t.c-meta);if(!best||e<best.e)best={e,j,t}});ac+=L_[j]});
  if(!best)break;if(best.t){const p=R[best.j],r=document.createRange(),b=p.cloneNode(false);r.setStart(best.t.n,best.t.i);r.setEndAfter(p.lastChild);b.append(r.extractContents());p.after(b);p.normalize();G.push(R.slice(0,best.j+1));R=[b,...R.slice(best.j+1)]}else{G.push(R.slice(0,best.j));R=R.slice(best.j)}}G.push(R);return G};
const soloLink=p=>p&&p.tagName==='P'&&p.querySelector('a')&&![...p.childNodes].some(n=>n.nodeType===3&&n.data.trim());
const impagina=(R,n)=>{if(!largoPag())return;R.querySelectorAll('.t:not(.pv):not(.ig)').forEach(T=>{const ps=[...T.children],lk=soloLink(ps[ps.length-1])?ps.pop():null;if(!ps.length)return;
  T.querySelectorAll('strong,a').forEach(x=>{if(x.textContent.length<23)x.classList.add('nb')});const c=ps.reduce((a,p)=>a+p.textContent.length,0),k=c<430?1:c<1750?2:3,G=spartisci(ps,k);T.innerHTML='';G.forEach((g,j)=>{const b=document.createElement('div');b.className='ic i'+j;b.append(...g);T.append(b)});if(lk){const b=document.createElement('div');b.className='ic il';b.append(lk);T.append(b)}
  const v=G.length===1?3:G.length===2?(lk?5:3):2;T.className=`t ig k${G.length} v${n%v}${lk?' cl_':''}`;segui(T)})};
// foto affiancate subito sotto: le due colonne partono dagli stessi bordi
const segui=T=>{T.classList.remove('if');if(!largoPag()||!T.classList.contains('k2'))return;let s=T.nextElementSibling;if(!s)return;const b=T.getBoundingClientRect(),im=[...s.querySelectorAll('img,video')].map(i=>i.getBoundingClientRect()).filter(r=>r.width>60);if(s.tagName==='IMG')return;if(!im.length)return;
  const y=Math.min(...im.map(r=>r.top));if(y-b.bottom>420)return;const f=im.filter(r=>r.top-y<r.height*.5).sort((a,c)=>a.left-c.left),W=b.width;if(f.length!==2||f[1].left<f[0].right-5||f[0].width<W*.27||f[1].width<W*.27)return;
  const cs=getComputedStyle(T),pl=parseFloat(cs.paddingLeft),x1=Math.max(pl,f[0].left-b.left),x2=f[1].left-b.left,x3=Math.min(W-pl,f[1].right-b.left);q=W-2*pl;T.style.setProperty('--gt',`${(x1-pl)/q*100}% ${(x2-x1)/q*100}% ${(x3-x2)/q*100}%`);T.classList.add('if')};
addEventListener('resize',()=>{if(largoPag()&&d.open)impagina(d,quale());document.querySelectorAll('dialog .t.ig').forEach(segui)});
const quale=()=>Math.max(0,P.findIndex(p=>'#'+p[0]===location.hash));
// Who: anche qui le due colonne si dividono a fine frase
const chi=()=>{const x=document.querySelector('.wh .tx');if(!x||x.querySelector('.mta'))return;const G=spartisci([x],2);if(G.length<2)return;const b=G[1][0],m=[x,b].map(p=>{const s=document.createElement('span');s.className='mta';s.append(...p.childNodes);return s});b.remove();x.append(m[0],' ',m[1])};
