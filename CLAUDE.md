# CLAUDE.md — Site dos Remanescentes

Site do grupo de homens **Remanescentes** (Igreja Quadrangular do Água Branca, Contagem/MG).
No ar em: https://remanescentesieq.github.io/remanescentes/

## Como falar com o Darlan
- Responda sempre em **português do Brasil**.
- O Darlan é leigo em tecnologia: explique em linguagem simples, sem jargão (nada de "PR", "merge", "branch" sem explicar).
- Mostre o resultado (link da página, print do computador e do celular) em vez de descrever o código.

## Como publicar
- Site estático (HTML + CSS + JS puro), publicado pelo **GitHub Pages a partir do branch `main`**, pasta raiz. Não há build nem CI.
- **Quando o Darlan pedir uma alteração, faça o commit e publique direto, sem perguntar.** Só pergunte antes se o pedido for ambíguo (dá para entender de mais de um jeito).
- Depois de publicar, espere 1 a 2 minutos e **confira o site no ar** (computador e celular). Só diga que está pronto depois de conferir.

## Estrutura
- `index.html` — Início (quem somos, trabalhos, próximo encontro, "O que vivemos em 2026", retrospectiva).
- `trabalhos.html` — Trabalhos missionários e galeria de atividades.
- `cronograma.html` — Cronograma 2027 mês a mês (o "próximo encontro" se atualiza sozinho pela data).
- `contribuir.html` — PIX com QR Code.
- `assets/style.css` — visual de todo o site. `assets/site.js` — menu, galerias/carrosséis (lista `ATIVIDADES`).
- `assets/config.js` — WhatsApp (número num lugar só), Instagram, endereço, PIX e a lista `origens` do rastreio (link `?origem=instagram` → mensagem "Vim pelo Instagram…").
- `assets/cronograma-2027.js` — eventos de 2027. `assets/cronograma/01.jpg`…`12.jpg` — artes de cada mês.
- `assets/img/` — capas (`capa-conferencia`, `capa-trilha`, `capa-acampamento`), logo, QR do PIX.
- `assets/fotos/` — fotos das galerias: cada foto precisa existir como `NOME.jpg` **e** `thumb_NOME.jpg`.
- `assets/video/` — vídeo da retrospectiva 2026 e capa do vídeo.
- `manifest.webmanifest`, `sw.js`, `assets/app/` — app (PWA): ícones, cópia offline e aviso "Instalar". O `sw.js` busca páginas/JS/CSS na internet primeiro, então mudanças aparecem sem mexer nele; fotos ficam guardadas (se trocar uma foto mantendo o mesmo nome, mude `CACHE` no `sw.js`).

## Cuidado: toda imagem citada tem que estar no repositório
Os dois problemas de 10/12/2026 (topo do Cronograma todo preto e carrosséis com fotos em branco) foram imagens citadas no código que não tinham sido enviadas.
- Antes de publicar, confira se todo arquivo citado em `*.html` e `assets/*.js` existe (fundo dos topos `hero-bg`, lista `ATIVIDADES`, miniaturas `thumb_`).
- Os originais do site ficam na pasta do projeto, em `site/site-remanescentes/` (fotos em `assets/fotos/`), e as capas em `site/`.
- Para testar as galerias, abra cada carrossel e veja se nenhuma imagem dá erro 404.
