Barra do CTA das telas públicas: no celular fica no fim da tela, à frente do conteúdo, durante toda a rolagem; a partir de 768px fica estática no fluxo.

**Você fornece:** o `Button block` em `children` e, opcionalmente, `hint` ("R$ 25,00 no balcão · 18 de 24 vagas").

- No celular: `cream` com borda `line` em cima, 16px de margem lateral e a área segura do aparelho (`safe-area-inset-bottom`) somada ao padding.
- Coloque a barra por último na página, fora das margens do conteúdo, num pai que ocupa a altura da tela: ela gruda só dentro dele. Dentro de um `Card`, para no fim do card.
- No celular nada vem depois da barra: o `SiteFooter` só aparece a partir de 768px. No fim da rolagem o conteúdo termina acima dela, sem espaçador.
- Nenhum elemento em volta pode ter `overflow` `auto`, `scroll` ou `hidden`: a barra deixa de grudar na tela.
- No desktop a barra perde fundo e borda e vira uma linha normal da página; o botão pode deixar de ser `block`.
- Uma barra por tela, com uma ação. Hint com números em tabular.
- `hideWhenInView` (id de um elemento da página): no celular, a barra some enquanto qualquer parte desse elemento aparece na tela, acima da barra, e volta quando ele sai. Se o elemento já aparece ao abrir a página, a barra nem chega a aparecer. Use quando a ação leva a um trecho da mesma página, como o "Ver standings" do detalhe do evento finalizado: dentro do standings, a barra não tem mais o que fazer.
