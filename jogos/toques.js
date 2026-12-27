/* VIGIA DOS DEDOS. O telemóvel nem sempre avisa que um dedo largou o botão (um painel que aparece por baixo dele,
   um gesto do sistema, uma notificação). A cada toque confirma-se quantos dedos estão mesmo em cada botão e larga-se o resto. */
self.Toques=(()=>{'use strict';const L=[];
// m: Map ou Set com os dedos deste comando; f: o que fazer depois de mudar
const liga=(el,m,f)=>{L.push({el,n:()=>m.size,tira(q){for(const k of[...m.keys()].slice(0,m.size-q))m.delete(k);f()},larga(id){if(m.delete(id))f()}})};
// botão simples: solta() quando já não há dedo nenhum nele
const botao=(el,solta)=>{const m=new Set();el.addEventListener('pointerdown',e=>m.add(e.pointerId));liga(el,m,()=>{if(!m.size)solta()})};
const ve=e=>{for(const l of L){if(!l.n())continue;let q=0;for(const t of e.touches)if(l.el.contains(t.target))q++;if(l.n()>q)l.tira(q)}};
for(const k of['touchstart','touchend','touchcancel'])addEventListener(k,ve,{capture:true,passive:true});
for(const k of['pointerup','pointercancel'])addEventListener(k,e=>L.forEach(l=>l.larga(e.pointerId)),true);
const tudo=()=>L.forEach(l=>l.n()&&l.tira(0));addEventListener('blur',tudo);document.addEventListener('visibilitychange',tudo);
return{liga,botao,tudo}})();
