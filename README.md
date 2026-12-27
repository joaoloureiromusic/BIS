# Bis

Jogos rápidos para o telemóvel, em português e inglês. Abrir `index.html`.

## Publicidade

Tudo se configura no topo do script de `index.html`, na constante `ADS`:

- `client`, `lista`, `saida`: códigos do AdSense (conta, banner entre jogos, banner ao sair de um jogo). Vazios, nada da Google é carregado.
- `vagos`: `true` mostra os retângulos "Espaço disponível"; `false` esconde-os.
- `PUBS`: banners próprios ou vendidos diretamente. Só estes aparecem na faixa do fim da partida.

Antes de ligar o AdSense: domínio próprio, conta aprovada, `ads.txt` na raiz e mensagem de consentimento ativa.

## Páginas de texto

`servidor/textos.py` tem as regras e dicas de cada jogo. `python3 servidor/paginas.py` cria as páginas dos jogos, contacto, privacidade, `sitemap.xml` e `robots.txt`. O e-mail de contacto põe-se em `EMAIL`, no mesmo ficheiro.
