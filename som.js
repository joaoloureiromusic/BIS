/* SOM. Carrega-se antes de tudo em cada jogo.
   1) No iPhone, o interruptor de silêncio cala o som das páginas; em modo "playback" ouve-se como num vídeo.
   2) Uma chamada, um alarme ou a mudança de aplicação interrompem o som; ao toque seguinte volta a ligar-se. */
(()=>{'use strict';
const N=self.AudioContext||self.webkitAudioContext;if(!N||self.bisSom)return;
const L=[],io=/iP(hone|ad|od)/.test(navigator.userAgent)||/Mac/.test(navigator.platform)&&navigator.maxTouchPoints>1;let el=null;
const sessao=()=>{try{if(navigator.audioSession){if(navigator.audioSession.type!='playback')navigator.audioSession.type='playback';return true}}catch(e){}return false};
// iPhones mais antigos: um som mudo a tocar numa etiqueta de áudio faz o mesmo efeito
const mudo=()=>{if(!io||navigator.audioSession)return;if(!el){const n=800,b=new Uint8Array(44+n),d=new DataView(b.buffer),t=(o,s)=>[...s].forEach((c,i)=>b[o+i]=c.charCodeAt(0));t(0,'RIFF');d.setUint32(4,36+n,true);t(8,'WAVEfmt ');d.setUint32(16,16,true);d.setUint16(20,1,true);d.setUint16(22,1,true);d.setUint32(24,8000,true);d.setUint32(28,8000,true);d.setUint16(32,1,true);d.setUint16(34,8,true);t(36,'data');d.setUint32(40,n,true);b.fill(128,44);el=document.createElement('audio');el.src=URL.createObjectURL(new Blob([b],{type:'audio/wav'}));el.loop=true;el.setAttribute('playsinline','');el.setAttribute('x-webkit-airplay','deny');el.disableRemotePlayback=true}if(el.paused)el.play().catch(()=>{})};
class C extends N{constructor(...a){sessao();super(...a);L.push(this)}}
if(self.AudioContext)self.AudioContext=C;if(self.webkitAudioContext)self.webkitAudioContext=C;
let ult=0;const acorda=()=>{if(document.hidden||!L.length)return;sessao();mudo();for(const c of L){if(c.state=='closed')continue;if(c.state!='running'){c.resume().catch(()=>{});continue}
  // diz que está a tocar mas o relógio parou: desliga e volta a ligar
  const t=performance.now();if(t-ult<1500)continue;const a=c.currentTime;setTimeout(()=>{if(!document.hidden&&c.state=='running'&&c.currentTime==a)c.suspend().then(()=>c.resume()).catch(()=>{})},350)}if(performance.now()-ult>1500)ult=performance.now()};
for(const k of['touchend','pointerup','click','keydown'])addEventListener(k,acorda,{capture:true,passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden)el?.pause();else setTimeout(acorda,60)});addEventListener('pageshow',acorda);addEventListener('focus',acorda);
self.bisSom={L,acorda}})();
