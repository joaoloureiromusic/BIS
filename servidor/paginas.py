"""Cria as páginas de texto do site: uma por jogo (xadrez/index.html e xadrez/en.html), contacto, privacidade e sitemap.
Correr na pasta do site: python3 servidor/paginas.py. Textos dos jogos em textos.py.
Os links partilhados levam #j no fim e abrem logo o jogo; sem isso, mostram a página com as regras."""
import re, os, html, sys
sys.path.insert(0, 'servidor'); sys.dont_write_bytecode = True
from textos import TX
SITE = 'https://gamesbis.com/'
EMAIL = 'info@gamesbis.com'  # reencaminhado pela Cloudflare para o Gmail do site
DATA = ('1 de janeiro de 2027', '1 January 2027')
s = open('index.html', encoding='utf8').read()
J = re.findall(r" \{id:'(\w+)',n:'([^']*)'(?:,ne:'([^']*)')?.*?pt:'(.*?)',en:(['\"])(.*?)\5,", s, re.S)
e = html.escape
CSS = """:root{color-scheme:light dark;--bg:light-dark(#ffcb2e,#1c1230);--ink:light-dark(#1c1230,#fff3cf);--pan:light-dark(#fff6dc,#2b1d47);--hot:#e8352b}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:500 18px/1.6 Outfit,system-ui,sans-serif}
h1,h2,.logo,.go{font-family:"Dela Gothic One",Outfit,sans-serif;font-weight:400;line-height:1.1;text-wrap:balance}h1{font-size:clamp(32px,9vw,52px);margin:0}h2{font-size:24px;margin:34px 0 10px}
p{margin:0 0 14px}a{color:inherit}:focus-visible{outline:4px solid var(--hot);outline-offset:3px}.w{max-width:760px;margin:auto;padding-inline:18px}
header .w{display:flex;align-items:center;justify-content:space-between;padding-block:14px}header a{min-height:44px;display:flex;align-items:center;font-weight:700}.logo{font-size:34px;text-decoration:none}.logo::after{content:"";width:10px;height:10px;border-radius:50%;background:var(--hot);margin:14px 0 0 4px}
.capa{display:block;width:100%;aspect-ratio:16/9;object-fit:cover;border-radius:24px;margin-bottom:20px}.lead{margin-top:14px}
.go{display:flex;align-items:center;justify-content:center;background:var(--hot);color:#fff;text-decoration:none;border-radius:20px;min-height:62px;font-size:23px;margin:18px 0 22px}
ol,ul{margin:0;padding-inline-start:24px}li{margin-bottom:9px;padding-inline-start:4px}li::marker{font-weight:700}
.mais{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;margin-bottom:40px}.mais a{font-weight:700;line-height:1.25;font-size:16px}.mais img{display:block;width:100%;aspect-ratio:4/3;object-fit:cover;border-radius:16px;margin-bottom:7px}
@media(max-width:420px){.mais{grid-template-columns:1fr 1fr}.mais a:last-child{display:none}}
footer{background:#1c1230;color:#fff3cf;font-size:16px;margin-top:40px}footer .w{display:flex;flex-wrap:wrap;gap:4px 22px;padding-block:16px}footer a{min-height:44px;display:flex;align-items:center}"""
ROD = {'pt': ('Todos os jogos', 'Contacto', 'Privacidade'), 'en': ('All games', 'Contact', 'Privacy')}
fich = lambda lg: '' if lg == 'pt' else 'en.html'
urls = []
def pagina(pasta, lg, titulo, desc, corpo, img='capas/bis.jpg', cabeca=''):
    os.makedirs(pasta, exist_ok=True); u = f'{SITE}{pasta}/'; urls.append(u + fich(lg))
    t, d, o = e(titulo), e(desc), 'en' if lg == 'pt' else 'pt'; a, b, c = ROD[lg]
    open(f"{pasta}/{'index.html' if lg == 'pt' else 'en.html'}", 'w', encoding='utf8').write(f'''<!DOCTYPE html>
<html lang="{'pt-PT' if lg == 'pt' else 'en'}"><head><meta charset="utf-8"><title>{t} · Bis</title><meta name="viewport" content="width=device-width,initial-scale=1">{cabeca}
<meta name="description" content="{d}"><meta property="og:type" content="website"><meta property="og:site_name" content="Bis"><meta property="og:title" content="{t}"><meta property="og:description" content="{d}">
<meta property="og:url" content="{u}{fich(lg)}"><meta property="og:image" content="{SITE}{img}"><meta name="twitter:card" content="summary_large_image">
<link rel="canonical" href="{u}{fich(lg)}"><link rel="alternate" hreflang="pt" href="{u}"><link rel="alternate" hreflang="en" href="{u}en.html"><link rel="icon" type="image/svg+xml" href="../icones/bis.svg">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Dela+Gothic+One&family=Outfit:wght@500;700&display=swap"><style>
{CSS}</style></head><body>
<header><div class="w"><a class="logo" href="../">Bis</a><a href="{'en.html' if o == 'en' else './'}" lang="{o}">{'English' if o == 'en' else 'Português'}</a></div></header>
<main class="w">{corpo}</main>
<footer><div class="w"><a href="../">{a}</a><a href="../contacto/{fich(lg)}">{b}</a><a href="../privacidade/{fich(lg)}">{c}</a></div></footer>
<script>document.querySelectorAll('a[href="../"],.go').forEach(a=>a.addEventListener('click',()=>{{try{{const b=JSON.parse(localStorage.getItem('bis')||'{{}}')||{{}};b.lang='{lg}';localStorage.setItem('bis',JSON.stringify(b))}}catch(e){{}}}}))</script><script async src="https://gc.zgo.at/count.js" data-goatcounter="https://bis.goatcounter.com/count"></script></body></html>
''')
nome = lambda j, lg: j[1] if lg == 'pt' else j[2] or j[1]
for i, j in enumerate(J):
    for lg in ('pt', 'en'):
        ap, rg, di = TX[j[0]][lg]; pt = lg == 'pt'; n = nome(j, lg)
        li = lambda l: ''.join(f'<li>{e(x)}</li>' for x in l)
        mais = ''.join(f'<a href="../{k[0]}/{fich(lg)}"><img src="../capas/{k[0]}.jpg" alt="" loading="lazy">{e(nome(k, lg))}</a>' for k in (J[(i + q) % len(J)] for q in (1, 2, 3)))
        pagina(j[0], lg, n, j[3] if pt else j[5], f'''<img class="capa" src="../capas/{j[0]}.jpg" alt=""><h1>{e(n)}</h1><a class="go" href="../#{j[0]}">{'Jogar' if pt else 'Play'}</a>
{''.join(f'<p>{e(x)}</p>' for x in ap)}
<h2>{'Como se joga' if pt else 'How to play'}</h2><ol>{li(rg)}</ol>
<h2>{'Dicas' if pt else 'Tips'}</h2><ul>{li(di)}</ul>
<h2>{'Outros jogos' if pt else 'More games'}</h2><div class="mais">{mais}</div>''', f'capas/{j[0]}.jpg', f"<script>if(location.hash=='#j')location.replace('../#{j[0]}')</script>")
for lg in ('pt', 'en'):
    pt = lg == 'pt'
    pagina('desafio', lg, 'Desafio do dia' if pt else 'Daily challenge', 'Uma missão nova por dia no Street & Roll. Cumpre-as e ganha cinco músicos novos.' if pt else 'A new Street & Roll mission every day. Complete them to win five new musicians.', f'''<img class="capa" src="../capas/palco.jpg" alt=""><h1>{'Desafio do dia' if pt else 'Daily challenge'}</h1><a class="go" href="../#desafio">{'Aceitar o desafio' if pt else 'Take the challenge'}</a>
<p>{'Todos os dias há uma missão nova no Street &amp; Roll, igual para toda a gente. Podes tentar as vezes que quiseres até à meia-noite.' if pt else 'There is a new Street &amp; Roll mission every day, the same for everyone. Try as many times as you like until midnight.'}</p>
<h2>{'O que ganhas' if pt else 'What you win'}</h2><p>{'Cada missão cumprida dá-te um músico que não se consegue de outra maneira, por esta ordem:' if pt else 'Each completed mission wins you a musician you cannot get any other way, in this order:'}</p>
<ul>{'<li>Zé Fole, o acordeonista.</li><li>Sax Lou, a saxofonista.</li><li>Avó Rock, com a sua pandeireta.</li><li>Vito, o violinista de smoking.</li><li>Don Grave, o contrabaixista.</li>' if pt else '<li>Zé Fole, the accordionist.</li><li>Sax Lou, the saxophonist.</li><li>Granny Rock and her tambourine.</li><li>Vito, the violinist in a tuxedo.</li><li>Don Grave, the double bass player.</li>'}</ul>
<p>{'Depois de ganhos, são teus. Quem jogar contigo em grupo também os vê. Ficam guardados neste telemóvel.' if pt else 'Once won, they are yours. Friends who play with you will see them too. They are saved on this phone.'}</p>''', 'capas/palco.jpg', "<script>if(location.hash=='#j')location.replace('../#desafio')</script>")
cont = f'<a href="mailto:{EMAIL}">{EMAIL}</a>'
pagina('contacto', 'pt', 'Contacto', 'Como falar com quem faz o Bis.', f'''<h1>Contacto</h1><p class="lead">Feito em Lisboa por João Loureiro.</p>
<h2>Fala connosco</h2><p>Escreve para {cont}. Lemos tudo, mesmo que a resposta demore uns dias.</p>
<h2>Se encontraste um erro</h2><p>Diz-nos o nome do jogo, o telemóvel que usas e o que estavas a fazer. Uma captura de ecrã ajuda muito.</p>
<h2>Ideias e publicidade</h2><p>Aceitamos sugestões de jogos e também falamos com quem quiser anunciar no site.</p>''')
pagina('contacto', 'en', 'Contact', 'How to reach the people behind Bis.', f'''<h1>Contact</h1><p class="lead">Made in Lisbon by João Loureiro.</p>
<h2>Get in touch</h2><p>Write to {cont}. We read everything, even if a reply takes a few days.</p>
<h2>Found a bug?</h2><p>Tell us the name of the game, the phone you use and what you were doing. A screenshot helps a lot.</p>
<h2>Ideas and advertising</h2><p>We welcome ideas for games, and we are happy to talk to anyone who wants to advertise here.</p>''')
pagina('privacidade', 'pt', 'Privacidade', 'Que dados o Bis guarda, para quê e como os podes apagar.', f'''<h1>Privacidade</h1><p class="lead">Podes jogar tudo sem registo e sem nos dizeres quem és. Esta página explica o que fica guardado, onde e como o apagas. Atualizada a {DATA[0]}.</p>
<h2>O teu progresso</h2><p>Os prémios, níveis, recordes, opções dos jogos, perguntas já vistas e a tua alcunha, se a tiveres, ficam guardados no teu navegador. Quando jogas, guardamos também uma cópia no nosso servidor, para não perderes tudo se o navegador a apagar. Não pedimos nome, e-mail nem telefone.</p>
<h2>O cookie que reconhece o teu telemóvel</h2><p>Para encontrar a tua cópia, o site usa um só cookie, chamado bis_passe. É nosso, dura até 400 dias depois da última visita e serve apenas para repor o teu progresso. Não serve para publicidade e não segue o que fazes noutros sites. Quem só visita e não joga não o recebe.</p>
<h2>Como apagar a cópia</h2><p>Toca em «Recuperar o progresso», no fundo da página principal, e escolhe «Apagar o passe». A cópia desaparece na hora e não voltamos a criá-la nesse navegador. O cookie passa a guardar só essa escolha. Uma cópia que ninguém use durante 24 meses também é apagada.</p><p>Com o código que aparece nesse ecrã podes recuperar o progresso noutro telemóvel. Quem o tiver também lá chega, por isso não o publiques. Para travar abusos, contamos as tentativas por hora com uma marca calculada a partir do teu IP, que apagamos ao fim de um dia. Os dados ficam num servidor da Supabase em França.</p>
<h2>Nos recordes, se quiseres entrar</h2><p>Guardamos a alcunha e o boneco que escolheres, as tuas melhores pontuações, a data e um código ao acaso que liga tudo ao teu navegador. A alcunha e as pontuações são públicas, por isso não uses o teu nome completo. Estes dados estão num servidor da Supabase em França.</p><p>Para apagar tudo, abre um jogo, toca na tua alcunha, em cima, e escolhe «Apagar o meu nome e recordes». Fica apagado na hora.</p>
<h2>Visitas</h2><p>Contamos as visitas, os jogos abertos e as partilhas com o GoatCounter, sem cookies e sem saber quem és.</p>
<h2>Jogar com amigos</h2><p>Quando jogas por link, os dispositivos ligam-se diretamente uns aos outros. Para isso, o endereço de internet (IP) de cada um passa pelo serviço PeerJS e por um servidor da Google que ajuda a fazer a ligação, e pode ser visto pelo outro dispositivo. A alcunha aparece a quem está na sala. Não guardamos nada da partida.</p>
<h2>Serviços que entregam o site</h2><p>O site está alojado no GitHub Pages, passa pela rede da Cloudflare e os tipos de letra vêm do Google Fonts. Como em qualquer site, estas empresas recebem o teu IP para te enviarem as páginas.</p>
<h2>Publicidade e cookies</h2><p>Hoje, os banners são nossos: não usam cookies e não te seguem. Se tocares num, sais para outro site, com as regras dele.</p><p>Podemos vir a mostrar anúncios da Google. Nesse caso, a Google e outros fornecedores poderão usar cookies para mostrar anúncios com base nas tuas visitas a este e a outros sites. Antes disso, pedimos-te consentimento. Podes desligar os anúncios personalizados nas <a href="https://adssettings.google.com/" rel="noopener">definições de anúncios da Google</a> e ler <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">como a Google usa estes dados</a>.</p>
<h2>Os teus direitos</h2><p>O responsável pelos dados é João Loureiro, em Lisboa. Guardamos os recordes porque escolheste entrar neles, e a cópia do progresso para o jogo não se perder. Apagas as duas coisas quando quiseres. Podes pedir para ver, corrigir ou apagar os teus dados na <a href="../contacto/">página de contacto</a>. Se achares que algo não está bem, também podes queixar-te à <a href="https://www.cnpd.pt/" rel="noopener">Comissão Nacional de Proteção de Dados</a>.</p>''')
pagina('privacidade', 'en', 'Privacy', 'What data Bis stores, why, and how to delete it.', f'''<h1>Privacy</h1><p class="lead">You can play everything without signing up or telling us who you are. This page explains what is stored, where, and how to delete it. Updated on {DATA[1]}.</p>
<h2>Your progress</h2><p>Prizes, levels, scores, game options, questions you have already seen and your nickname, if you have one, are kept in your browser. When you play, we also keep a copy on our server, so you don’t lose everything if the browser clears it. We don’t ask for your name, email or phone number.</p>
<h2>The cookie that recognises your phone</h2><p>To find your copy, the site uses a single cookie called bis_passe. It is our own, lasts up to 400 days after your last visit and is only used to restore your progress. It is not used for advertising and does not track what you do on other sites. If you only visit and don’t play, you don’t get it.</p>
<h2>How to delete the copy</h2><p>Tap “Get your progress back” at the bottom of the home page and choose “Delete the pass”. The copy is gone at once and we won’t create it again in that browser. The cookie then only remembers that choice. A copy nobody uses for 24 months is also deleted.</p><p>With the code shown on that screen you can get your progress back on another phone. Anyone who has it can do the same, so don’t post it. To prevent abuse, we count attempts per hour using a mark calculated from your IP address, which we delete after a day. The data is on a Supabase server in France.</p>
<h2>In the high scores, if you join</h2><p>We store the nickname and character you choose, your best scores, the date and a random code that links them to your browser. Nicknames and scores are public, so don’t use your full name. This data is on a Supabase server in France.</p><p>To delete everything, open a game, tap your nickname at the top and choose “Delete my name and scores”. It is gone at once.</p>
<h2>Visits</h2><p>We count visits, games opened and shares with GoatCounter, without cookies and without knowing who you are.</p>
<h2>Playing with friends</h2><p>When you play by link, the devices connect directly to each other. To do that, each internet (IP) address goes through the PeerJS service and a Google server that helps make the connection, and the other device may see it. People in the room see your nickname. We store nothing from the match.</p>
<h2>Services that deliver the site</h2><p>The site is hosted on GitHub Pages and delivered through Cloudflare’s network, and its fonts come from Google Fonts. As with any site, these companies receive your IP address in order to send you the pages.</p>
<h2>Advertising and cookies</h2><p>Today the banners are our own: they use no cookies and do not track you. If you tap one, you leave for another site with its own rules.</p><p>We may show Google ads in the future. If so, Google and other vendors may use cookies to serve ads based on your visits to this and other sites. We will ask for your consent first. You can turn off personalised ads in <a href="https://adssettings.google.com/" rel="noopener">Google’s ad settings</a> and read <a href="https://policies.google.com/technologies/partner-sites" rel="noopener">how Google uses this data</a>.</p>
<h2>Your rights</h2><p>João Loureiro, in Lisbon, is responsible for this data. We keep your scores because you chose to join, and the copy of your progress so your game isn’t lost. You can delete both at any time. You can ask to see, correct or delete your data through the <a href="../contacto/en.html">contact page</a>. If something seems wrong, you can also complain to the Portuguese data protection authority, <a href="https://www.cnpd.pt/" rel="noopener">CNPD</a>.</p>''')
open('sitemap.xml', 'w').write('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + ''.join(f'<url><loc>{u}</loc></url>\n' for u in [SITE] + urls) + '</urlset>\n')
open('robots.txt', 'w').write(f'User-agent: *\nAllow: /\nSitemap: {SITE}sitemap.xml\n')
print(len(J), len(urls))
