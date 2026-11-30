let cached;
const getData=async()=>cached||(cached=await (await fetch('./review-data.json')).json());
export async function reviewApi(path,body){
 const d=await getData(),url=new URL(path,'https://review.invalid'),unit=url.searchParams.get('unit')||'';
 if(path==='/config')return {units:d.units,prizes:[{id:'enzima',name:'Aplicação de enzima',description:'Uma sessão de cuidado corporal.',value:17740},{id:'redux30',name:'Sessão Redux30',description:'Uma sessão conforme avaliação profissional.',value:17740},{id:'lipo',name:'Lipo sem Cortes',description:'Cuidado estético sem cirurgia.',value:17740},{id:'hidrolipo',name:'Hidrolipo',description:'Uma sessão conforme indicação profissional.',value:17740}],campaignOpen:false,rulesVersion:'Em revisão',support:'Em configuração',privacyContact:'Em configuração',ga4Id:''};
 if(path==='/visit')return {ok:true};
 if(body!==undefined)throw new Error('Esta prévia é apenas para avaliação. Nenhum dado foi enviado ou alterado.');
 if(['/me','/capture'].includes(path)){const e=new Error('Prévia sem sessão de participante.');e.status=401;throw e;}
 let prospects=d.prospects.filter(p=>!unit||p.unit===unit),leads=d.leads.filter(p=>!unit||p.unit===unit);
 const from=url.searchParams.get('from'),to=url.searchParams.get('to');const within=p=>(!from||p.created_at.slice(0,10)>=from)&&(!to||p.created_at.slice(0,10)<=to);prospects=prospects.filter(within);leads=leads.filter(within);
 if(url.pathname==='/admin/dashboard')return {staff:{name:'Gestão · demonstração',unit:null},units:d.units,prospects,leads,metrics:{visits:unit?null:40,leads:leads.length,spins:0,participantsWhoSpun:0,referrals:leads.length*5,validated:0,bookings:0,attended:0,noShows:0,redeemed:0,buyers:0,revenue:0,cost:0,cac:null},traffic:prospects.length?[{page:'inicio',action:'page_view',total:unit?10:40,visitors:unit?8:32},{page:'participar',action:'participate_click',total:prospects.length,visitors:prospects.length}]:[],bookings:[],sales:[],expenses:[],timeline:prospects.map(p=>({type:'lead_captured',name:p.name,unit:p.unit,created_at:p.created_at})),queue:[],campaignOpen:false,rulesApproved:false,settings:{support:'',privacy_contact:'',holidays:[],ga4_id:''},byUnit:d.units.filter(u=>!unit||u.id===unit).map(u=>({unit:u.id,leads:leads.filter(l=>l.unit===u.id).length,bookings:0,revenue:0})),sources:[]};
 if(url.pathname.startsWith('/admin/leads/')){const l=d.leads.find(l=>l.id===path.split('/').pop());if(!l)throw new Error('Lead demonstrativo não encontrado.');return {lead:l,balance:l.balance,wins:[],referrals:[],bookings:[],history:[{type:'lead_registered',created_at:l.created_at}],social:{whatsapp:{accessedAt:l.created_at},youtube:{accessedAt:null},instagram:{accessedAt:null}}};}
 if(url.pathname==='/admin/slots')return [];
 throw new Error('Ação disponível somente no sistema funcional privado.');
}
