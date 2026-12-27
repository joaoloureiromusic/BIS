/* RECORDES DE TODA A GENTE.
   SERVIDOR: quando o site estiver num endereço público, criar um projeto grátis em supabase.com, correr lá o
   ficheiro servidor/recordes.txt e pôr aqui o endereço e a chave pública (sb_publishable_…). Vazio = usa o quadro da versão
   de teste dentro do Claude e, se não houver, só este dispositivo. */
self.Recordes=(()=>{'use strict';
const SERVIDOR={url:'https://liosnzmpcfhmdtudauwr.supabase.co',chave:'sb_publishable_i5xLUIezaPZjTIlAYRjfWA_qy8_lfkK'};// chave pública: pode estar à vista
const PISTAS=['Consoada','Doces','Sobremesas','Meia-noite','Duas mesas','Cozinha','Três mesas','Grande final','Meia rampa','Vaivém','Quatro cantos','Prova de fogo'],TRILHOS=['Christmas Eve','Sweets','Desserts','Midnight','Two tables','Kitchen','Three tables','Grand final','Half ramp','Back and forth','Four corners','Trial by fire'];
const DESC=[['Da Colina ao Rio','Hill to River'],['Morro das Cores','Colour Hill'],['Serra da Bruma','Misty Mountain'],['Noite de Arraial','Street Party Night'],['Bairro Alto à Baixa','Old Lisbon']];
let lang='pt';
const L={pt:{t:'Recordes',pts:n=>n+' pontos',am:(n,t)=>`${n} ${n==1?'amigo':'amigos'}, ${t}`,dr:(n,t)=>`${n} ${n==1?'porta':'portas'}, ${t}`,nv:(n,k)=>`Nível ${n}, ${k} vencidos`,camp:'Campeonato',tr:'Pista',vazio:'Ainda ninguém marcou aqui. Podes ser o primeiro!',tu:'tu',espera:'A carregar…',
 modo:{srv:'Toda a gente que joga no site.',claude:'Quadro partilhado da versão de teste.',local:'Por agora, só os teus recordes neste dispositivo.'},erro:'Não consegui chegar ao quadro. O teu recorde fica guardado e envio-o mais tarde.',
 q:s=>`${s}. Queres pôr o teu nome nos recordes?`,sim:'Sim, quero',nao:'Agora não',lug:(s,p)=>`${s}, ${p}.º lugar!`,env:s=>`${s}. Novo recorde teu!`,ver:'Ver',por:'Pôr o meu nome',
 pf:'Como queres aparecer?',al:'Alcunha',dica:'Usa uma alcunha, não o nome completo. Toda a gente a pode ver.',bo:'Boneco',ok:'Guardar',curto:'Escreve pelo menos 2 letras.',feio:'Essa não pode ser. Escolhe outra.',mudar:'Mudar alcunha ou boneco',entrar:'Entrar nos recordes',apagar:'Apagar o meu nome e recordes',certeza:'Tocar outra vez para apagar tudo',apagado:'Apagado.',falhou:'Não consegui apagar agora. Tenta mais tarde.',x:'Fechar',hon:'Quadro de honra',honp:'O melhor de cada jogo. Toca para ver os dez primeiros.',livre:'Lugar livre'},
en:{t:'High scores',pts:n=>n+' points',am:(n,t)=>`${n} ${n==1?'friend':'friends'}, ${t}`,dr:(n,t)=>`${n} ${n==1?'door':'doors'}, ${t}`,nv:(n,k)=>`Level ${n}, ${k} beaten`,camp:'Championship',tr:'Track',vazio:'Nobody has scored here yet. You could be first!',tu:'you',espera:'Loading…',
 modo:{srv:'Everyone who plays on the site.',claude:'Shared board of the test version.',local:'For now, only your own scores on this device.'},erro:'I could not reach the board. Your score is saved and will be sent later.',
 q:s=>`${s}. Want your name on the high scores?`,sim:'Yes please',nao:'Not now',lug:(s,p)=>`${s}, number ${p}!`,env:s=>`${s}. Your new best!`,ver:'See',por:'Add my name',
 pf:'How do you want to appear?',al:'Nickname',dica:'Use a nickname, not your full name. Everyone can see it.',bo:'Character',ok:'Save',curto:'Type at least 2 letters.',feio:'Not that one. Pick another.',mudar:'Change nickname or character',entrar:'Join the high scores',apagar:'Delete my name and scores',certeza:'Tap again to delete everything',apagado:'Deleted.',falhou:'Could not delete right now. Try later.',x:'Close',hon:'Hall of fame',honp:'The best in each game. Tap to see the top ten.',livre:'Open spot'}};
const T=()=>L[lang],mm=t=>Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0');
// cada quadro guarda um só número, maior é melhor; daqui sai o texto que se lê
const fmt=(b,s)=>{const t=T();if(b=='esquilos'){const n=Math.max(0,Math.ceil(s/1e4));return t.am(n,mm(n*1e4-s))}if(b=='portas'){const n=Math.ceil(s/1e5);return t.dr(n,mm(n*1e5-s))}if(b=='trambolho'){const n=Math.floor(s/1e5);return t.nv(n,s-n*1e5)}
 if(/^(corrida|descida)-\d/.test(b)){const v=-s/10;return Math.floor(v/60)+':'+(v%60).toFixed(1).padStart(4,'0').replace('.',lang=='pt'?',':'.')}return t.pts(s)};
const LIM={azulejo:[1,9e6],frota:[1,2000],ensaio:[1,9e5],estrada:[1,9e6],bola:[1,1e5],passo:[1,9e6],acorde:[1,2e5],riff:[1,9e6],esquilos:[-9999,320000],portas:[1,2e6],trambolho:[1e5,1099999],'corrida-c':[12,120]};
const valid=(b,s)=>{const l=/^corrida-(\d|1[01])$/.test(b)?[-9999,-300]:/^descida-[0-4]$/.test(b)?[-9999,-1200]:LIM[b];return!!l&&Number.isInteger(s)&&s>=l[0]&&s<=l[1]};
const get=(k,d)=>{try{return JSON.parse(localStorage.getItem(k))??d}catch(e){return d}},put=(k,v)=>{try{v==null?localStorage.removeItem(k):localStorage.setItem(k,JSON.stringify(v))}catch(e){}};
let eu=get('bis-eu',null),meus=get('bis-rec',{}),pend=get('bis-pend',[]),nao=false;
// na primeira vez com servidor, envia também os recordes que só estavam neste dispositivo
if(SERVIDOR.url&&get('bis-srv','')!=SERVIDOR.url){pend=Object.keys(meus).filter(b=>valid(b,meus[b]));put('bis-pend',pend);put('bis-srv',SERVIDOR.url)}
const rid=n=>[...crypto.getRandomValues(new Uint8Array(n))].map(x=>x.toString(16).padStart(2,'0')).join('');

/* ---- onde se guarda ---- */
const rpc=async(f,a)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),9000);try{const r=await fetch(SERVIDOR.url.replace(/\/$/,'')+'/rest/v1/rpc/'+f,{method:'POST',signal:c.signal,headers:{'Content-Type':'application/json',apikey:SERVIDOR.chave,...(/^eyJ/.test(SERVIDOR.chave)&&{Authorization:'Bearer '+SERVIDOR.chave})},body:JSON.stringify(a)});if(!r.ok)throw Error(r.status);const x=await r.text();return x?JSON.parse(x):null}finally{clearTimeout(t)}};
const srv={nome:'srv',top:(b,n)=>rpc('topo',{p_quadro:b,p_n:n}),save:(b,s)=>rpc('guardar',{p_quadro:b,p_id:eu.id,p_segredo:eu.k,p_nome:eu.nome,p_boneco:eu.av,p_s:s}),del:()=>rpc('apagar',{p_id:eu.id,p_segredo:eu.k})};
const cdb=db=>{const col=b=>db.collection('placar/'+b+'/j');return{nome:'claude',top:async(b,n)=>(await col(b).orderBy('s','desc').limit(n).get()).docs.map(d=>({id:d.id,...d.data()})),
 save:async(b,s)=>{const r=col(b).doc(eu.id),o=await r.get(),v=o.exists?o.data():null,m=v&&Number.isInteger(v.s)?Math.max(v.s,s):s;if(!v||v.s!==m||v.nome!==eu.nome||v.av!==eu.av)await r.set({nome:eu.nome,av:eu.av,s:m})},
 del:async()=>{for(const b in meus)await col(b).doc(eu.id).delete()}}};
const loc={nome:'local',top:async b=>eu&&b in meus?[{id:eu.id,nome:eu.nome,av:eu.av,s:meus[b]}]:[],save:async()=>{},del:async()=>{}};
let cl=null;const uso=self.claude?.use?Promise.resolve(self.claude.use('db')).then(d=>{if(d)cl=cdb(d)},()=>{}):Promise.resolve();
const onde=async()=>{if(SERVIDOR.url)return srv;if(!cl)await Promise.race([uso,new Promise(r=>setTimeout(r,8000))]);return cl||loc};
const prazo=p=>Promise.race([p,new Promise((_,n)=>setTimeout(()=>n(Error('prazo')),10000))]);
let fila=Promise.resolve();
// envia o que estiver por enviar, um de cada vez; o que falhar fica para a próxima
const envia=()=>fila=fila.then(async()=>{if(!eu)return false;const o=await onde();for(const b of[...pend]){try{await prazo(o.save(b,meus[b]));pend=pend.filter(x=>x!=b);put('bis-pend',pend)}catch(e){if(e.message!='400')return false;pend=pend.filter(x=>x!=b);put('bis-pend',pend)}}return true},()=>false);
const marca=b=>{if(!pend.includes(b))pend.push(b);put('bis-pend',pend)};
const limpa=r=>(Array.isArray(r)?r:[]).filter(x=>x&&typeof x.nome=='string'&&Number.isInteger(x.s)).map(x=>({id:String(x.id),nome:x.nome.slice(0,14),av:(x.av|0)%12,s:x.s}));
const topo=async(b,n)=>{const o=await onde();return{modo:o.nome,l:limpa(await prazo(o.top(b,n))).filter(x=>valid(b,x.s))}};

/* ---- bonecos originais ---- */
const AV=[['#ffb703','#e4572e','p'],['#8ecae6','#5a6b8c','p'],['#b7e4c7','#8a5a3b','o'],['#ffc8dd','#f4f1ea','c'],['#ffd166','#3fa34d','s'],['#cdb4db','#7b5ea7','p'],['#90e0ef','#2d3047','a'],['#f4a261','#fff1c9','b'],['#d8f3dc','#e07a9a','c'],['#a2d2ff','#f2a65a','o'],['#e9c46a','#6a994e','d'],['#ffadad','#4d7ea8','r']];
const boneco=i=>{const[f,c,e]=AV[i]||AV[0],D='#1c1230',o={p:`<path d="M13 24 15 8l11 8zM51 24 49 8l-11 8z" fill="${c}"/>`,o:`<circle cx="16" cy="19" r="7" fill="${c}"/><circle cx="48" cy="19" r="7" fill="${c}"/>`,c:`<rect x="18" y="2" width="9" height="24" rx="4.500" fill="${c}"/><rect x="37" y="2" width="9" height="24" rx="4.500" fill="${c}"/>`,s:`<circle cx="20" cy="18" r="8" fill="${c}"/><circle cx="44" cy="18" r="8" fill="${c}"/>`,a:`<path d="M12 17 20 13 27 20zM52 17 44 13 37 20z" fill="${c}"/>`,b:`<path d="M26 17q-1-10 6-9 7-1 6 9z" fill="#e4572e"/>`,d:`<path d="M20 20 24 9l5 9 3-12 3 12 5-9 4 11z" fill="#bc4749"/>`,r:`<path d="M32 16V7" stroke="${c}" stroke-width="3"/><circle cx="32" cy="6" r="4" fill="#ffd166"/>`}[e];
 const m={b:'<path d="M27 38h10l-5 8z" fill="#f77f00"/>',a:'<path d="M28 38h8l-4 8z" fill="#ffb703"/>',s:`<path d="M22 42q10 8 20 0" fill="none" stroke="${D}" stroke-width="3" stroke-linecap="round"/>`,r:`<path d="M23 44h18" stroke="${D}" stroke-width="3" stroke-linecap="round" stroke-dasharray="3 5"/>`}[e]||`<ellipse cx="32" cy="42" rx="10" ry="7.500" fill="#fff" opacity=".85"/><ellipse cx="32" cy="38.500" rx="3.400" ry="2.400" fill="${D}"/><path d="M32 41v2.500m-4 1.500q4 3 8 0" fill="none" stroke="${D}" stroke-width="2" stroke-linecap="round"/>`;
 const ey=e=='s'?16:32,ex=12,w=e=='a'||e=='s'||c=='#2d3047'?'<circle cx="20" cy="'+ey+'" r="6" fill="#fff"/><circle cx="44" cy="'+ey+'" r="6" fill="#fff"/>':'';
 return`<svg viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="18" fill="${f}"/>${o}<rect x="11" y="15" width="42" height="39" rx="${e=='r'?9:19}" fill="${c}"/>${w}<circle cx="${32-ex}" cy="${ey}" r="3.200" fill="${D}"/><circle cx="${32+ex}" cy="${ey}" r="3.200" fill="${D}"/>${m}</svg>`};

/* ---- ecrãs ---- */
const st=document.createElement('style');st.textContent=`#rk-f{position:fixed;left:8px;right:8px;top:56px;z-index:30;max-width:520px;margin:auto;background:#fff6dc;color:#1c1230;border-radius:18px;padding:12px 14px;box-shadow:0 8px 30px #0009;font:700 16px/1.3 Outfit,system-ui,sans-serif;display:flex;flex-wrap:wrap;align-items:center;gap:10px}#rk-f p{flex:1 1 200px}#rk-f button{min-height:44px;border-radius:14px;padding:6px 14px;font-weight:700;text-align:center;border:2px solid #1c1230}#rk-f .y,#rk-s .y{background:#1c1230;color:#fff6dc}
#rk-s{position:fixed;inset:0;z-index:40;background:#120a20b8;display:flex;align-items:flex-end;justify-content:center}#rk-s>div{width:100%;max-width:480px;max-height:94%;overflow:auto;background:#fff6dc;color:#1c1230;border-radius:24px 24px 0 0;padding:20px 16px 22px;font:500 16px/1.35 Outfit,system-ui,sans-serif;display:grid;gap:12px}#rk-s h2{font-size:25px}#rk-s button{min-height:46px;border-radius:14px;border:2px solid #1c1230;font-weight:700;text-align:center;padding:6px 12px}#rk-s .n{font-size:14.500px;color:#5a4310}#rk-s select,#rk-s input{font:700 18px Outfit,system-ui,sans-serif;color:#1c1230;background:#fff;border:2px solid #1c1230;border-radius:14px;min-height:50px;padding:6px 12px;width:100%}#rk-s label{display:grid;gap:5px;font-weight:700}
#rk-s ol{list-style:none;margin:0;padding:0;display:grid;gap:5px}#rk-s li{display:grid;grid-template-columns:24px 38px minmax(0,1fr) auto;gap:9px;align-items:center;background:#fff;border-radius:13px;padding:5px 12px 5px 9px;font-weight:700}#rk-s li.me{background:#ffcb2e}#rk-s li svg{width:38px;height:38px;display:block}#rk-s li span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}#rk-s li b{font-variant-numeric:tabular-nums;font-size:15px}
#rk-s .av{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:7px}#rk-s .av button{padding:3px;border-color:#0000;min-height:0}#rk-s .av svg{display:block;width:100%}#rk-s .av [aria-pressed=true]{border-color:#1c1230;background:#ffcb2e}#rk-s .e{color:#b3170c;font-weight:700;min-height:1.350em}#rk-s .d{border-color:#0000;color:#b3170c;font-size:15px}@media(min-width:600px){#rk-s{align-items:center}#rk-s>div{border-radius:24px}}`;document.head.append(st);
let faixa,folha,ft,volta;const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!=null)e.textContent=x;return e},bt=(x,f,c)=>{const b=el('button',c,x);b.onclick=f;return b};
const tira=()=>{clearTimeout(ft);faixa?.remove();faixa=null};
function mostra(x,bs,s){tira();faixa=el('div');faixa.id='rk-f';faixa.setAttribute('role','status');faixa.append(el('p','',x),...bs);document.body.append(faixa);ft=setTimeout(tira,s*1000)}
const fecha=()=>{folha?.remove();folha=null;volta?.focus?.();volta=null};
function abre(tit){const f=volta||document.activeElement;folha?.remove();volta=f;folha=el('div');folha.id='rk-s';folha.setAttribute('role','dialog');folha.setAttribute('aria-label',tit);folha.onclick=e=>{if(e.target==folha)fecha()};const d=el('div');d.append(el('h2','',tit));folha.append(d);document.body.append(folha);return d}
const linha=(b,r,i)=>{const li=el('li',eu&&r.id==eu.id?'me':'');li.append(el('b','',i+1));const a=el('i');a.innerHTML=boneco(r.av);li.append(a,el('span','',r.nome+(eu&&r.id==eu.id?` (${T().tu})`:'')),el('b','',fmt(b,r.s)));return li};
let nomeDe=g=>g;
function ver(b){const t=T(),g=b.split('-')[0];tira();const d=abre(t.t+': '+nomeDe(g));
 if(g=='corrida'||g=='descida'){const l=el('label','',t.tr),s=el('select');(g=='descida'?DESC.map((p,i)=>['descida-'+i,p[lang=='pt'?0:1]]):[['corrida-c',t.camp],...(lang=='pt'?PISTAS:TRILHOS).map((p,i)=>['corrida-'+i,p])]).forEach(([v,x])=>s.append(new Option(x,v,false,v==b)));s.onchange=()=>ver(s.value);l.append(s);d.append(l)}
 const o=el('ol'),n=el('p','n',t.espera);d.append(o,n);const este=folha;
 d.append(bt(eu?t.mudar:t.entrar,()=>perfil(b)));
 if(eu){let c=0;const x=bt(t.apagar,async()=>{if(!c++)return x.textContent=t.certeza;x.disabled=true;try{await prazo((await onde()).del());eu=null;meus={};pend=[];put('bis-eu',null);put('bis-rec',{});put('bis-pend',[]);put('bis-fora',1);nao=true;mudou();ver(b)}catch(e){x.disabled=false;x.textContent=t.falhou;c=0}},'d');d.append(x)}
 d.append(bt(t.x,fecha,'y'));
 envia().then(()=>topo(b,100)).then(({modo,l})=>{if(folha!=este)return;const i=eu?l.findIndex(r=>r.id==eu.id):-1;l.slice(0,10).forEach((r,k)=>o.append(linha(b,r,k)));if(i>9)o.append(linha(b,l[i],i));n.textContent=(l.length?'':t.vazio+' ')+t.modo[modo]},()=>{if(folha==este)n.textContent=t.erro})}
const FEIO=/caralh|foda-?se|fodid|merda|paneleir|fuck|shit|cunt|bitch|nigg|hitler|^(nazi|foda|fode|puta|cona|pila|cabrao|cabra0|sexo|sexy|porno?)s?$/,plano=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/1/g,'i').replace(/3/g,'e').replace(/4|@/g,'a').replace(/[^a-z0]/g,'');
function perfil(b){const t=T(),d=abre(t.pf);let av=eu?eu.av:Math.floor(Math.random()*12);const l=el('label','',t.al),i=el('input');i.maxLength=14;i.autocomplete='off';i.spellcheck=false;i.value=eu?.nome||'';l.append(i);const g=el('div','av');AV.forEach((_,k)=>{const x=bt('',()=>{av=k;m()});x.innerHTML=boneco(k);x.setAttribute('aria-label',t.bo+' '+(k+1));g.append(x)});const m=()=>[...g.children].forEach((x,k)=>x.setAttribute('aria-pressed',k==av));m();const e=el('p','e');e.setAttribute('role','alert');
 const ok=()=>{const n=i.value.replace(/[^\p{L}\p{N} ._'-]/gu,'').replace(/\s+/g,' ').trim().slice(0,14);if((n.match(/[\p{L}\p{N}]/gu)||[]).length<2)return e.textContent=t.curto;if(FEIO.test(plano(n)))return e.textContent=t.feio;const novo=!eu;eu={id:eu?.id||rid(12),k:eu?.k||rid(16),nome:n,av};put('bis-eu',eu);if(novo&&!get('bis-fora',0))antigos();put('bis-fora',null);Object.keys(meus).forEach(marca);mudou();if(b)return ver(b);fecha();envia()};
 i.onkeydown=x=>{if(x.key=='Enter')ok()};d.append(l,el('p','n',t.dica),g,e,bt(t.ok,ok,'y'),bt(t.x,fecha));i.focus()}
// recordes feitos antes de haver quadro também contam
function antigos(){const R=(b,s)=>{s=Math.round(s);if(valid(b,s)&&!(meus[b]>=s))meus[b]=s};for(const k of['azulejo','passo','acorde','frota','estrada','bola'])R(k,get(k,{})?.best);R('riff',get('riff',{})?.score);const g=get('gpc',{})?.best||{};for(const k in g)R('corrida-'+k,-g[k]*10);const p=get('portas',{})?.best||{};let n=0,q=0;while(p[n]>0)q+=p[n++];if(n)R('portas',n*1e5-Math.min(99999,q));put('bis-rec',meus)}
let mudou=()=>{};
async function pontos(b,s){if(!valid(b,s))return;const t=T(),novo=!(meus[b]>=s);if(novo){meus[b]=s;put('bis-rec',meus)}
 if(!eu){if(!nao)mostra(t.q(fmt(b,s)),[bt(t.sim,()=>{tira();perfil(b)},'y'),bt(t.nao,()=>{nao=true;tira()})],14);return}
 if(!novo)return;marca(b);mudou();const ok=await envia();if(folha)return;let p=0;if(ok)try{const r=await topo(b,100);p=r.modo=='local'?0:1+r.l.findIndex(x=>x.id==eu.id)}catch(e){}mostra(p?t.lug(fmt(b,s),p):t.env(fmt(b,s)),[bt(t.ver,()=>ver(b),'y')],6)}
// quadro de honra na página principal
async function honra(e,jogos,nm){const t=T();e.replaceChildren(el('h2','',t.hon),el('p','',t.honp));const bs=jogos.map(g=>[g.id=='corrida'?'corrida-c':g.id=='descida'?'descida-0':g.id,g]).map(([b,g])=>{const x=bt('',()=>ver(b));const a=el('i'),q=el('span'),n=el('b','',nm(g)),v=el('small','','…');q.append(n,v);x.append(a,q);e.append(x);return[b,a,v]});
 for(const[b,a,v]of bs)topo(b,20).then(({l})=>{const r=l[0];if(r){a.innerHTML=boneco(r.av);v.textContent=r.nome+', '+fmt(b,r.s)}else v.textContent=t.livre},()=>v.textContent=t.livre)}
addEventListener('keydown',e=>{if(e.key=='Escape')fecha()});
if(eu&&pend.length)envia();
return{pontos,ver,perfil,get eu(){return eu&&{nome:eu.nome,av:eu.av}},boneco,honra,tira,fecha,get por(){return T().por},set lang(v){lang=v},set nomes(f){nomeDe=f},set aoMudar(f){mudou=f},_:{fmt,valid,boneco,get eu(){return eu},get meus(){return meus},get pend(){return pend}}}})();
