// Publish only authorized, genuine clinic cases. An empty catalogue renders nothing.
const esc=s=>String(s||'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
let catalogue;
export async function mountResults(){
 const slot=document.querySelector('#results-slot');if(!slot)return;
 try{catalogue??=await (await fetch('./results.json')).json();}catch{return;}
 const validAsset=src=>/^\.\/assets\/results\/[\w.-]+$/.test(src);
 const cases=catalogue.filter(r=>r.authorized===true&&r.label&&(validAsset(r.image)||(validAsset(r.before)&&validAsset(r.after))));
 if(!slot.isConnected||!cases.length)return;
 slot.innerHTML=`<section class="section results"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Cuidado que se vê</div><h2>Histórias de <em>transformação.</em></h2></div><p>Cada jornada de cuidado é única. Conheça alguns registros de evolução corporal.</p></div><div class="results-controls"><button class="btn outline small" data-result="prev">Anterior</button><button class="btn outline small" data-result="pause">Pausar</button><button class="btn outline small" data-result="next">Próximo</button></div><div class="results-track" tabindex="0" aria-label="Resultados de procedimentos">${cases.map(r=>`<article class="result-card">${r.image?`<img class="result-composite" loading="lazy" src="${esc(r.image)}" alt="Comparativo de evolução corporal · ${esc(r.label)}">`:`<div class="result-pair"><figure><img loading="lazy" src="${esc(r.before)}" alt="Antes · ${esc(r.label)}"><figcaption>ANTES</figcaption></figure><figure><img loading="lazy" src="${esc(r.after)}" alt="Depois · ${esc(r.label)}"><figcaption>DEPOIS</figcaption></figure></div>`}<h3>${esc(r.label)}</h3><p>${esc(r.clinic)}${r.context?' · '+esc(r.context):''}</p></article>`).join('')}</div><p class="fineprint mt">Resultados individuais; não representam garantia de resultado nem necessariamente uma única sessão.</p></div></section>`;
 const track=slot.querySelector('.results-track'),pause=slot.querySelector('[data-result=pause]');const motion=matchMedia('(prefers-reduced-motion: reduce)');let paused=motion.matches,hover=false;
 const label=()=>pause.textContent=paused?'Reproduzir':'Pausar';label();
 const move=direction=>{const step=track.querySelector('article').getBoundingClientRect().width+24;track.scrollTo({left:direction>0&&track.scrollLeft>=track.scrollWidth-track.clientWidth-4?0:Math.max(0,track.scrollLeft+step*direction),behavior:motion.matches?'instant':'smooth'});};
 slot.querySelectorAll('[data-result]').forEach(b=>b.onclick=()=>{if(b.dataset.result==='pause'){paused=!paused;label();}else move(b.dataset.result==='next'?1:-1);});
 slot.onpointerenter=e=>{if(e.pointerType==='mouse')hover=true;};slot.onpointerleave=()=>hover=false;
 const timer=setInterval(()=>{if(!slot.isConnected){clearInterval(timer);return;}if(!paused&&!hover&&!(matchMedia('(hover: hover)').matches&&slot.contains(document.activeElement))&&!document.hidden)move(1);},4500);
}
