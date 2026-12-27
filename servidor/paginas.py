"""Cria uma página de entrada por jogo (xadrez/index.html e xadrez/en.html), para que os links partilhados
mostrem a capa e o nome desse jogo. Correr na pasta do site sempre que há um jogo novo ou muda o endereço."""
import re, os, html
SITE = 'https://joaoloureiromusic.github.io/BIS/'  # mudar quando houver domínio próprio
s = open('index.html', encoding='utf8').read()
J = re.findall(r" \{id:'(\w+)',n:'([^']*)'(?:,ne:'([^']*)')?.*?pt:'(.*?)',en:(['\"])(.*?)\5,", s, re.S)
for id, n, ne, pt, _, en in J:
    os.makedirs(id, exist_ok=True)
    for f, lg, t, d in (('index.html', 'pt-PT', n, pt), ('en.html', 'en', ne or n, en)):
        t, d = html.escape(t), html.escape(d)
        open(f'{id}/{f}', 'w', encoding='utf8').write(f'''<!DOCTYPE html>
<html lang="{lg}"><head><meta charset="utf-8"><title>{t} · Bis</title><meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="description" content="{d}"><meta property="og:type" content="website"><meta property="og:site_name" content="Bis"><meta property="og:title" content="{t}"><meta property="og:description" content="{d}">
<meta property="og:url" content="{SITE}{id}/{'' if f == 'index.html' else f}"><meta property="og:image" content="{SITE}capas/{id}.jpg"><meta name="twitter:card" content="summary_large_image">
<meta http-equiv="refresh" content="1;url=../#{id}"><script>location.replace('../#{id}')</script></head>
<body style="background:#ffcb2e;font:700 20px system-ui;padding:40px"><a href="../#{id}" style="color:#1c1230">{t}</a></body></html>
''')
print(len(J), [j[0] for j in J])
