# MLP Studio · site oficial (versão 11)

Landing page da **MLP Studio**, que cria sites e landing pages sob medida e atende online, em qualquer cidade.
Contato do site: WhatsApp (12) 99229-4740 · Instagram @mlp.studioo.

A versão 9 foi refeita do zero, com uma direção visual diferente da versão 8. Ela manteve as informações sobre a Mariana e a foto aprovada, e a formação foi atualizada para **Técnico em Informática concluído no Senac São José dos Campos**.

### O que mudou na versão 11

- **Link da Sol Produções Aéreas:** o site da Sol agora está no repositório novo, `www.solproducoesaereas.com.br`. O botão "Abrir o site", o link da tabela, o cartão do topo, o endereço na barra do navegador e o QR code apontam para https://linkdomeusite-ship-it.github.io/www.solproducoesaereas.com.br/

### O que mudou na versão 10

- **Funciona em todos os aparelhos:** celular dobrável (280 px), celulares pequenos e grandes, celular deitado, tablets em pé e deitados, notebooks com tela baixa, monitores Full HD, 2K, ultrawide e 4K, e TVs. Veja a seção 3.
- **Visual mais macio:** cantos bem arredondados, botões em formato de pílula, sombras suaves no lugar de bordas e cartões que flutuam no topo da página. A referência de vitrine de compras foi usada só como princípio: as cores, as fontes e a marca continuam sendo as da MLP Studio.
- **Topo:** os três trabalhos aparecem como cartões flutuando. O do meio tem a caixa de seleção com alças, a marca da MLP.
- **Painel:** abas em pílula. No celular e no tablet, a galeria vira um trilho que desliza para o lado, com setas.
- **Toque:** todos os links e botões têm pelo menos 44 px de altura.
- **Medidas em rem:** o site acompanha o tamanho de letra escolhido no aparelho e cresce junto nas telas grandes.

---

## 1. O que tem nesta pasta

```
mlp-studio/
├── index.html                 o site inteiro (textos, seções e links)
├── css/style.css              visual: cores, fontes, espaçamentos e animações
├── js/script.js               interações (menu, vitrine, painel, busca, orçamento)
├── imagens/
│   ├── mariana-mlp-studio.webp      sua foto (recorte da foto da versão 8)
│   ├── trabalhos/                   capturas reais dos 3 sites + QR codes
│   └── clientes/                    ícones dos clientes (usados nos atalhos do topo e no painel)
├── assets/
│   ├── fonts/                 Bricolage Grotesque e IBM Plex Mono + licenças (OFL)
│   ├── favicon.svg, favicon-32.png, apple-touch-icon.png, icon-192.png, icon-512.png
│   ├── og-image.jpg           imagem que aparece quando o link é compartilhado (1200 × 630)
│   ├── site.webmanifest       nome e ícones para "adicionar à tela inicial"
│   └── LICENSE-bootstrap-icons.txt
├── bootstrap/                 Bootstrap 5.3 (arquivos locais, sem depender de CDN)
├── .nojekyll                  faz o GitHub Pages publicar os arquivos como estão
└── README.md                  este guia
```

Não há arquivo `CNAME` porque não foi informado um domínio próprio. Veja a seção 6.

## 2. Seções do site

| Seção | O que faz |
| --- | --- |
| Início | Título, texto de apresentação, busca rápida (Serviço · Segmento · Cidade) que abre o WhatsApp com a mensagem pronta, atalhos para os 3 sites entregues e os cartões flutuantes com as capturas |
| Trabalhos | Vitrine dos 3 sites: no computador, as telas ficam fixas e rolam por dentro conforme a página desce; cada projeto tem link e QR code para abrir no celular |
| Painel | Tabela e galeria com todos os projetos (segmento, região, formato, entrega, link). No celular e no tablet, a galeria desliza para o lado |
| Serviços | Lista numerada de 01 a 06 |
| Processo | As 5 etapas, do formulário ao site no ar |
| Sobre | Foto, frase que acende palavra por palavra, formação e contatos |
| Orçamento | 3 perguntas com barra de progresso; no fim abre o WhatsApp com tudo preenchido |
| Dúvidas | 5 perguntas frequentes |

## 3. Aparelhos e telas

| Aparelho | Como o site se adapta |
| --- | --- |
| Celular dobrável fechado e celulares pequenos (280 a 360 px) | Uma coluna, letras e cartões menores, nada corta nem rola para o lado |
| Celulares comuns e grandes (390 a 430 px) | Uma coluna, botão flutuante só com o ícone do WhatsApp, galeria em trilho |
| Celular deitado | O menu rola por dentro quando não cabe na altura; a vitrine fica em sequência, sem fixar |
| Tablet em pé (768 a 834 px) | Busca em uma linha só, galeria em trilho, menu de três tracinhos |
| Tablet deitado e notebook (1024 a 1440 px) | Menu completo, vitrine fixa com as telas rolando por dentro |
| Notebook com tela baixa (altura menor que 600 px) | A vitrine não fixa, para nada ficar cortado |
| Monitor Full HD, 2K, ultrawide e 4K, TVs | Tudo cresce junto (letras, espaços e imagens), sem ficar pequeno no meio da tela |

Também foram cuidados:

- **iPhone com entalhe e barra de gestos:** o conteúdo e o botão flutuante respeitam a área segura da tela.
- **Zoom no iPhone:** os campos de texto usam letra de 16 px, então a tela não dá zoom sozinha ao tocar neles.
- **Modo escuro forçado:** o site pede ao navegador para não escurecer as cores automaticamente (isso estragaria as cores dos projetos).
- **Contraste alto e cores forçadas do Windows:** os textos ficam mais escuros e os botões ganham contorno.
- **Impressão:** ao imprimir, o menu, a busca, o orçamento e o botão flutuante somem e os textos aparecem completos.

Navegadores: Chrome, Edge, Samsung Internet e Firefox atuais, e Safari a partir do iOS/macOS 15. Em navegadores mais antigos o site abre normalmente, só sem alguns efeitos.

## 4. Como abrir e testar no computador

1. Descompacte o ZIP.
2. No VS Code: **Arquivo → Abrir pasta…** e escolha a pasta `mlp-studio`.
3. Instale a extensão **Live Server** (autor: Ritwick Dey) e clique em **Go Live**, no canto inferior direito.

Abrir o `index.html` com dois cliques também funciona, mas o Live Server mostra o site exatamente como ele fica no ar.

## 5. Como publicar no GitHub Pages

1. Entre em [github.com](https://github.com) com a conta da MLP Studio.
2. Clique em **New repository**. Nome sugerido: `mlp-studio`. Marque **Public** (no plano gratuito, o GitHub Pages só publica repositórios públicos) e clique em **Create repository**.
3. Clique em **uploading an existing file** e arraste **o conteúdo** da pasta (não a pasta em si). O `index.html` precisa ficar na raiz, junto com `css`, `js`, `imagens`, `assets`, `bootstrap` e `.nojekyll`.
   - O `.nojekyll` começa com ponto e pode ficar oculto no computador. Se ele não for enviado, o site funciona do mesmo jeito.
4. Clique em **Commit changes**.
5. Vá em **Settings → Pages** e escolha: **Source:** Deploy from a branch · **Branch:** `main` · pasta `/ (root)` · **Save**.
6. Espere 1 a 2 minutos. O endereço aparece no topo da página, no formato `https://NOME-DA-CONTA.github.io/mlp-studio/`.

O GitHub Pages diferencia maiúsculas de minúsculas. Não renomeie arquivos sem atualizar os caminhos no `index.html`.

### Depois de publicar: imagem de compartilhamento

O WhatsApp e o Instagram só mostram a imagem de prévia quando o endereço dela é completo. No `index.html`, troque:

```html
<meta property="og:image" content="assets/og-image.jpg">
```

por (com o endereço real do site):

```html
<meta property="og:image" content="https://NOME-DA-CONTA.github.io/mlp-studio/assets/og-image.jpg">
<meta property="og:url" content="https://NOME-DA-CONTA.github.io/mlp-studio/">
```

## 6. Domínio próprio (opcional)

1. Registre o domínio no [Registro.br](https://registro.br) (ex.: `mlpstudio.com.br`).
2. Crie um arquivo chamado `CNAME` (sem extensão) na raiz do repositório, contendo só o domínio: `www.mlpstudio.com.br`.
3. No Registro.br, em **DNS → Editar zona**, crie:
   - um registro **CNAME** `www` apontando para `NOME-DA-CONTA.github.io`;
   - quatro registros **A** para o domínio sem www: `185.199.108.153`, `185.199.109.153`, `185.199.110.153` e `185.199.111.153`.
4. No GitHub, em **Settings → Pages → Custom domain**, digite o domínio, salve e marque **Enforce HTTPS** quando liberar.

## 7. Como fazer alterações

- **WhatsApp:** no `js/script.js`, troque o número em `NUMERO_WHATSAPP` (formato 55 + DDD + número). No `index.html`, procure por `wa.me/5512992294740` e troque nos links fixos (Sobre, chamada final, rodapé e botão flutuante).
- **Textos:** estão todos no `index.html`, separados por comentários (`HERO`, `TRABALHOS`, `SERVIÇOS`...).
- **Cores:** no começo do `css/style.css`, em `:root` (`--papel`, `--tinta`, `--ameixa`...). As cores de cada projeto na vitrine ficam em `.tema-sol`, `.tema-chacara` e `.tema-pietra`.
- **Cantos e sombras:** também em `:root`: `--raio-cartao` (cartões), `--raio-imagem` (imagens dentro dos cartões) e as sombras `--sombra-...`.
- **Medidas:** estão em `rem` (1rem = 16px; por exemplo, 1.5rem = 24px). Só as linhas finas de 1 ou 2 px ficam em `px`.
- **Sua foto:** substitua `imagens/mariana-mlp-studio.webp` por outra imagem quadrada com o mesmo nome.
- **Novo trabalho no portfólio:**
  1. Tire uma captura da página inteira no computador (largura 1440) e no celular (largura 390) e salve em `imagens/trabalhos/` como `NOME-computador.webp`, `NOME-celular.webp`, `NOME-capa.webp` e `NOME-celular-capa.webp`.
  2. Copie um bloco `<article class="projeto ...">` e uma `<div class="cena" ...>` no `index.html`, troque `data-projeto` / `data-cena` pelo novo nome e ajuste os textos.
  3. Crie as cores do novo tema no CSS (`.tema-NOME { ... }`), copiando um tema que já existe.
  4. Acrescente uma linha na tabela e um cartão na galeria do Painel.
  5. Se quiser que ele apareça no topo, troque um dos três cartões `flutua` no `index.html`.
- **QR codes:** os arquivos `imagens/trabalhos/qr-*.svg` abrem os endereços do GitHub Pages de cada projeto. Se um endereço mudar, gere um QR novo (qualquer gerador de QR em SVG) e substitua o arquivo.

## 8. Como funcionam as partes interativas

- **Busca do topo e orçamento em 3 etapas:** não enviam nada para servidor. Elas só montam o texto e abrem `wa.me` com a mensagem pronta; a pessoa confere e envia no WhatsApp. Nada é armazenado (por isso não há aviso de cookies, e o aviso de privacidade fica embaixo do orçamento).
- **Vitrine fixa:** funciona a partir de 992 px de largura e 600 px de altura (tablet deitado, notebook e monitor). Nas telas menores, os projetos aparecem em sequência, com as capturas estáticas.
- **Frase que acende:** funciona em todas as telas, conforme a página desce.
- **Galeria em trilho:** abaixo de 992 px, a galeria do Painel desliza para o lado com o dedo; as setas aparecem quando há mais cartões para ver.
- **Movimento reduzido:** se a pessoa desativou animações no aparelho, o site mostra tudo parado e completo.

## 9. Tecnologias

HTML5 semântico, CSS3 com variáveis, JavaScript puro, Bootstrap 5.3 (menu do celular e perguntas frequentes), Bootstrap Icons (WhatsApp e Instagram), fontes Bricolage Grotesque e IBM Plex Mono (licença OFL, arquivos locais).

## 10. Links dos trabalhos usados no site

| Projeto | Endereço usado no site |
| --- | --- |
| Sol Produções Aéreas | https://linkdomeusite-ship-it.github.io/www.solproducoesaereas.com.br/ |
| Chácara do Correia | https://linkdomeusite-ship-it.github.io/chacara-do-correia/ |
| Pietra Garcia Studio | https://linkdomeusite-ship-it.github.io/Pietra-Garcia-Studio/ |

Confira se o GitHub Pages está ativado em cada um desses repositórios (Settings → Pages). Se algum ainda não estiver, o link e o QR code daquele projeto ficam sem abrir.
