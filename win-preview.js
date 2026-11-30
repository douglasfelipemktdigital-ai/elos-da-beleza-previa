let timer,hide,serial=0;const names={enzima:'Aplicação de enzima',redux30:'Sessão Redux30',lipo:'Lipo sem Cortes',hidrolipo:'Hidrolipo'};
export function mountWinPreview(){const run=++serial;clearTimeout(timer);clearTimeout(hide);document.querySelector('.win-preview')?.remove();
 const demo=document.body.dataset.review==='true';
 timer=setTimeout(async()=>{if(run!==serial||!document.querySelector('#experiencias')||document.hidden)return;try{if(sessionStorage.getItem('elos_notice_closed'))return;}catch{}
 let rows;try{rows=demo?[{unit:'Bangu',prize:'redux30',count:1}]:await(await fetch('./api/recent-wins')).json();}catch{return;}
 if(run!==serial||!Array.isArray(rows)||!rows.length||!document.querySelector('#experiencias'))return;
 const r=rows.find(r=>names[r.prize]);if(!r)return;const key=r.unit+':'+r.prize;try{if(!demo&&sessionStorage.getItem('elos_seen_'+key))return;sessionStorage.setItem('elos_seen_'+key,'1');}catch{}
 const notice=document.createElement('aside');notice.className='win-preview';notice.setAttribute('aria-label','Prêmios da unidade');notice.innerHTML='<span class="win-preview-icon" aria-hidden="true">✧</span><div><small></small><strong></strong><p></p></div><button aria-label="Fechar aviso">×</button>';
 notice.querySelector('small').textContent=demo?'DEMONSTRAÇÃO · GANHO FICTÍCIO':'GIROS REAIS · ÚLTIMAS 24 HORAS';notice.querySelector('strong').textContent=r.unit+' · '+names[r.prize];notice.querySelector('p').textContent=r.count+' prêmio'+(r.count===1?' conquistado':'s conquistados')+' na roleta. Resgate sujeito às regras.';
 notice.querySelector('button').onclick=()=>{try{sessionStorage.setItem('elos_notice_closed','1');}catch{}clearTimeout(hide);notice.remove();};document.body.append(notice);hide=setTimeout(()=>notice.remove(),7000);
 },16000);
}
window.addEventListener('hashchange',()=>{serial++;clearTimeout(timer);clearTimeout(hide);document.querySelector('.win-preview')?.remove();});
