let observer,mutations,timer;
export function mountPremium(){
 observer?.disconnect();mutations?.disconnect();clearInterval(timer);
 const root=document.querySelector('.clinic-hero')?.closest('main');if(!root)return;
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const reveal=el=>{if(el.dataset.revealReady)return;el.dataset.revealReady='1';if(reduced)return;el.classList.add('soft-reveal');observer.observe(el);};
 observer=new IntersectionObserver(entries=>{for(const e of entries){if(e.isIntersecting){e.target.classList.add('is-visible');observer.unobserve(e.target);}}},{threshold:.06,rootMargin:'0px 0px -35px 0px'});
 const scan=()=>root.querySelectorAll('.clinic-intro,.prize-card,.section-head,.wheel-layout,.editorial,.unit-card,.step,.result-card,.closing').forEach(reveal);scan();
 mutations=new MutationObserver(scan);mutations.observe(root,{childList:true,subtree:true});
 const hero=root.querySelector('.clinic-hero'),images=[...hero.querySelectorAll('.clinic-backdrop img')];let active=0,paused=reduced;
 const controls=document.createElement('div');controls.className='hero-slide-controls';controls.setAttribute('aria-label','Imagens dos procedimentos');
 const names=['Redux30','Lipo sem Cortes','Aplicação de enzima','Hidrolipo'];
 images.forEach((img,i)=>{img.classList.toggle('slide-active',i===0);const b=document.createElement('button');b.className='slide-dot';b.setAttribute('aria-label','Mostrar '+names[i]);b.onclick=()=>{active=i;draw();};controls.append(b);});
 const caption=document.createElement('span');caption.className='slide-caption';controls.append(caption);
 const pause=document.createElement('button');pause.className='slide-pause';pause.onclick=()=>{paused=!paused;draw();};controls.append(pause);hero.append(controls);
 function draw(){images.forEach((img,i)=>img.classList.toggle('slide-active',i===active));controls.querySelectorAll('.slide-dot').forEach((b,i)=>b.setAttribute('aria-pressed',String(i===active)));caption.textContent=names[active];pause.textContent=paused?'Reproduzir':'Pausar';}draw();
 timer=setInterval(()=>{if(!hero.isConnected){clearInterval(timer);return;}if(!paused&&!document.hidden){active=(active+1)%images.length;draw();}},4500);
}
