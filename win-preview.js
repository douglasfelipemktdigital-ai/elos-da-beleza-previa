let timer,hide;
export function mountWinPreview(){
 clearTimeout(timer);clearTimeout(hide);document.querySelector('.win-preview')?.remove();
 if(document.body.dataset.review!=='true')return;
 if(sessionStorage.getItem('elos_notice_closed'))return;
 const notice=document.createElement('aside');notice.className='win-preview';notice.setAttribute('aria-label','Demonstração de aviso de prêmio');
 notice.innerHTML='<span class="win-preview-icon" aria-hidden="true">✧</span><div><small>DEMONSTRAÇÃO · GANHO FICTÍCIO</small><strong>Uma experiência conquistada</strong><p>Exemplo: uma participante ganhou uma sessão de Redux30.</p></div><button aria-label="Fechar demonstração">×</button>';
 notice.querySelector('button').onclick=()=>{sessionStorage.setItem('elos_notice_closed','1');clearTimeout(hide);notice.remove();};
 timer=setTimeout(()=>{if(!document.querySelector('#experiencias'))return;document.body.append(notice);hide=setTimeout(()=>notice.remove(),8000);},14000);
}
