// Língua dos jogos: txl('português','english') escolhe o texto; Lingua(mapa) troca o que está escrito na página.
self.EN=/^#en/.test(location.hash);self.txl=(p,e)=>EN?e:p;
self.Lingua=(t,m)=>{if(!EN)return;document.documentElement.lang='en';document.title=t;const w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT);while(w.nextNode()){const n=w.currentNode,k=n.data.trim();if(m[k]&&!/SCRIPT|STYLE/.test(n.parentNode.tagName))n.data=m[k]}for(const e of document.querySelectorAll('[aria-label]')){const k=m[e.getAttribute('aria-label')];if(k)e.setAttribute('aria-label',k)}};
