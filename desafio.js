/* DESAFIO DO DIA. Uma missão por dia, igual para toda a gente, escolhida pela data. Duas semanas de missões que se repetem.
   Cada missão cumprida dá uma estrela (no máximo uma por dia). As estrelas ficam no telemóvel de cada pessoa e abrem os músicos convidados.
   t: abate (n inimigos), combo (n golpes seguidos), chefes (lista b, um a seguir ao outro), nivel (nível completo). v: vidas. s: limite em segundos. */
self.Desafio=(()=>{
 const M=[
 {h:'tar',t:'nivel',nv:4,v:1,tx:['Vence o nível 5 inteiro com o Rick D, só com uma vida','Clear the whole of level 5 with Rick D on a single life']},
 {h:'voz',t:'abate',nv:3,n:100,v:2,tx:['Derrota 100 inimigos seguidos com a Nessy, com duas vidas','Defeat 100 enemies in a row with Nessy on two lives']},
 {h:'bat',t:'combo',nv:4,n:120,v:2,tx:['Faz um combo de 120 golpes com o Grooveman, sem levar nenhum','Land a 120-hit combo with Grooveman without being hit']},
 {h:'pia',t:'chefes',nv:4,b:['dj','metro','diva'],v:3,tx:['Vence 3 chefes seguidos com a LadyK','Beat 3 bosses in a row with LadyK']},
 {h:'cla',t:'abate',nv:4,n:70,v:2,s:120,tx:['Derrota 70 inimigos em 2 minutos com o Acousticman','Defeat 70 enemies in two minutes with Acousticman']},
 {h:'bai',t:'nivel',nv:7,v:2,tx:['Vence o nível 8 inteiro com o Robinbass, com duas vidas','Clear the whole of level 8 with Robinbass on two lives']},
 {h:'gui',t:'chefes',nv:9,b:['barao'],v:2,tx:['Vence o Barão Playback e o Mega-Playback com o Johnny L, com duas vidas','Beat Baron Playback and Mega-Playback with Johnny L on two lives']},
 {h:'tec',t:'abate',nv:5,n:50,v:1,tx:['Derrota 50 inimigos com o Tonykey, só com uma vida','Defeat 50 enemies with Tonykey on a single life']},
 {h:'bai',t:'combo',nv:6,n:100,v:2,tx:['Faz um combo de 100 golpes com o Robinbass, sem levar nenhum','Land a 100-hit combo with Robinbass without being hit']},
 {h:'voz',t:'nivel',nv:5,v:1,tx:['Vence o nível 6 inteiro com a Nessy, só com uma vida','Clear the whole of level 6 with Nessy on a single life']},
 {h:'gui',t:'abate',nv:6,n:120,v:2,tx:['Derrota 120 inimigos seguidos com o Johnny L, com duas vidas','Defeat 120 enemies in a row with Johnny L on two lives']},
 {h:'cla',t:'chefes',nv:7,b:['sardinhao','sub'],v:2,tx:['Vence o Sardinhão e o Subwoofer com o Acousticman, com duas vidas','Beat Big Sardine and the Subwoofer with Acousticman on two lives']},
 {h:'pia',t:'abate',nv:7,n:80,v:2,s:180,tx:['Derrota 80 inimigos em 3 minutos com a LadyK','Defeat 80 enemies in 3 minutes with LadyK']},
 {h:'bat',t:'chefes',nv:9,b:['trinco','cabos','dj','diva','barao'],v:3,tx:['Vence 5 chefes seguidos com o Grooveman, a acabar no Barão','Beat 5 bosses in a row with Grooveman, ending with the Baron']}];
 const PREM=[['fol',1],['sax',3],['avo',5],['vio',8],['ctb',12]],K='bis-des',INI=Date.UTC(2026,11,28);
 const le=()=>{let o={};try{o=JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){}const f=o.f&&typeof o.f=='object'?o.f:{};return{e:Math.max(0,o.e|0),f}};
 const dia=()=>{const d=new Date;return Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-INI)/864e5)};
 const mod=(a,b)=>((a%b)+b)%b,missao=d=>M[mod(d,M.length)];
 const abre=e=>PREM.filter(p=>e>=p[1]).map(p=>p[0]);
 return{PREM,missao,
  // texto do convite para mandar a um amigo
  convite:p=>{const d=dia(),m=missao(d).tx[p?0:1],f=!!le().f[d];return p?`★ Desafio do dia no Bis: ${m}. ${f?'Eu já consegui. E tu?':'Consegues?'}`:`★ Daily challenge on Bis: ${m}. ${f?'I did it. Can you?':'Can you do it?'}`},
  dia,semana:d=>mod(d,7),feito:d=>!!le().f[d],estrelas:()=>le().e,aberto:n=>{const p=PREM.find(p=>p[0]==n);return!p||le().e>=p[1]},preco:n=>PREM.find(p=>p[0]==n)?.[1]||0,
  proximo:()=>{const e=le().e,p=PREM.find(p=>p[1]>e);return p?{n:p[0],falta:p[1]-e}:null},
  // devolve null se a estrela desse dia já estava ganha; senão, o músico que se abriu agora ('' se nenhum)
  ganha:d=>{const o=le();if(o.f[d])return null;const a=abre(o.e);o.f[d]=1;o.e++;for(const k of Object.keys(o.f))if(+k<d-30)delete o.f[k];try{localStorage.setItem(K,JSON.stringify(o))}catch(e){}return abre(o.e).find(n=>!a.includes(n))||''},
  resta:()=>{const n=new Date,f=new Date(n.getFullYear(),n.getMonth(),n.getDate()+1),m=Math.max(1,Math.round((f-n)/6e4));return m>=60?Math.floor(m/60)+'\u00a0h\u00a0'+String(m%60).padStart(2,'0'):m+'\u00a0min'}};
})();
