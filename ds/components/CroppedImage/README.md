A capa com o corte escolhido no `ImageCropField`, em 5:2 e em qualquer largura.

**Você fornece:** `src`, `alt` e, quando houver, `crop`. Opcionais: `loading` e `fetchPriority`, que vão direto para a `<img>`.

- É o mesmo desenho do quadro do `ImageCropField`: a prévia e o cartão mostram exatamente o que foi ajustado.
- Sem `crop`, a imagem preenche o quadro pelo centro. É o caso da capa que o servidor já gerou em 5:2 (JPG 1500 × 600).
- Ocupa a largura de quem o contém e não arredonda: quem corta os cantos é o cartão. No `EventCard`, entra na área da capa.
- `alt` vazio quando o título ao lado já diz o que é. Com texto, o nome vai para o quadro (`role="img"`) e a `<img>` fica com `alt=""`.
- Imagem que não abre não mostra o ícone de imagem quebrada nem o texto alternativo: fica o fundo `neutral-soft` em 5:2. Quem cobre o ícone é o `::before` da `<img>`, que o navegador só desenha na imagem quebrada. É só CSS, sem `onError`: o componente não tem `"use client"` e serve em componente do servidor.
- `loading="lazy"` nos cartões abaixo da dobra; `fetchPriority="high"` só na capa que aparece primeiro na tela.
