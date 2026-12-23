# Maison Jonas

Catálogo estático (HTML, CSS e JavaScript, sem backend) de perfumaria, cosméticos e itens de casa, com atendimento pelo WhatsApp. Sem preços no site.

## Páginas

| Arquivo | O que tem |
| --- | --- |
| `index.html` | Início: os três departamentos, "Chegaram agora" e como pedir |
| `perfumes.html` | Perfumes e body splashes, com busca e filtros |
| `cosmeticos.html` | Corpo, rosto e cabelo |
| `casa.html` | Roupas de cama, lençóis e enxoval (ainda sem itens) |

Cada produto tem link próprio, por exemplo `perfumes.html#yara`.

## Adicionar ou mudar um produto

1. Coloque a foto (de preferência com fundo branco) em `assets/`.
2. Adicione o item em `products.js`. As instruções estão no topo do arquivo.
3. Tire o fundo: `pip install "rembg[cpu]" && python3 tools/cutout.py`. Confira o resultado em `assets/cut/`, porque o modelo às vezes apaga parte de uma caixa (o arquivo explica como corrigir).
4. Rode `pip install pillow && python3 tools/thumbs.py` para gerar as versões leves em `assets/min/`.

As imagens ficam guardadas no navegador por um dia. Ao trocar a foto de um produto, use um nome de arquivo novo.

Nos perfumes, `cat` diz o grupo: `masc` ou `fem`. Cada perfume fica em um grupo só. Body splash usa `splash`.

`novo: true` faz o produto aparecer em "Chegaram agora".

Quando entrarem os primeiros itens de casa, ajuste também o texto do bloco Casa em `index.html`, que hoje diz que os itens ainda vão entrar.

## Animações

- Troca de página: depois que a primeira abre, o `app.js` deixa as outras prontas na memória e troca só o conteúdo, sem recarregar. Se isso falhar, os links funcionam como links normais.
- Toque: o botão reage assim que o dedo encosta (classe `press`), antes do clique terminar.
- Produto: a foto sai do card e vira a foto grande. No celular dá para arrastar para baixo e fechar.
- Filtros: os cards deslizam para o lugar novo.
- Só `transform` e `opacity`, sem biblioteca. Quem ativou "reduzir movimento" no aparelho não vê animação.

Os frascos da vitrine da página inicial são recortes gerados por `tools/thumbs.py` (lista `VITRINE`).

## Visual e desempenho

- Inspirado nas páginas da Apple: fonte do sistema, muito espaço. Claro por padrão e escuro quando o aparelho está no modo escuro (o tema escuro é do próprio site, para o navegador não inventar cores). A serifa (Cormorant Garamond, licença OFL) fica só na marca.
- Fotos sem fundo, em WebP de 360 e 720 px, carregadas conforme a rolagem. Nenhum recurso externo.
- Em aparelhos com até 4 GB de RAM o cabeçalho não usa desfoque.
