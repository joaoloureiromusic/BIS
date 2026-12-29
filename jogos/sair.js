// Botão "Sair" do site: a meio de um jogo volta ao menu desse jogo; já no menu, avisa o site para fechar.
addEventListener('message',e=>{if(e.source!==parent||!e.data?.bisSair)return;const vis=b=>!!b&&b.getClientRects().length>0&&getComputedStyle(b).visibility!='hidden',menu=()=>vis(document.getElementById('menu')),diz=o=>parent.postMessage(o,'*'),botao=()=>[...document.querySelectorAll('button')].find(b=>vis(b)&&/^(voltar ao menu|back to menu)$/i.test(b.textContent.trim())),
 tenta=n=>{if(n&&menu())return;const b=botao();if(b){b.click();return n<4&&setTimeout(()=>tenta(n+1),120)}if(n<2)return setTimeout(()=>tenta(n+1),90);
  // sem botão próprio: recomeça o jogo do princípio, que abre no menu dele (e sai da sala, se houver)
  history.replaceState(null,'',location.pathname+location.search+(/en/.test(location.hash)?'#en':'#pt'));location.reload()};
 if(menu())return diz({bisFora:1});diz({bisMenu:1});if(!botao()){const p=document.getElementById('ps')||document.getElementById('pause');if(vis(p))p.click()}tenta(0)});
// Jogos de duelo (matraquilhos, snooker, xadrez): cada vitória soma pontos para o quadro. Contra o computador valem 10 por nível, contra um amigo à distância valem 50.
self.bisVitoria=(b,k)=>{let v={};try{v=JSON.parse(localStorage.getItem('bis-vit')||'{}')||{}}catch(e){}v[b]=Math.min(1e6,(v[b]|0)+k);try{localStorage.setItem('bis-vit',JSON.stringify(v))}catch(e){}setTimeout(()=>self.bisScore?.(b,v[b]),600);return v[b]};
