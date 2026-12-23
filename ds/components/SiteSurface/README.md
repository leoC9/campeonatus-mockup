Chão do site público: fundo `site` com o brasão da loja repetido a 7%, entre o `SiteHeader` e o `SiteFooter`.

**Você fornece:** o conteúdo da página em `children` e, se a superfície for a área principal, `as="main"`.

- Só no site público. O backoffice continua `paper` e `cream`.
- Uma vez por página, logo abaixo do `SiteHeader`: a página pública não chama o `SiteSurface` de novo nem troca o fundo.
- Cresce até o rodapé ou, no celular, até o fim da tela (`flex: 1 0 auto`): o pai precisa ser uma coluna flex.
- O padrão (`eternatus-pattern.png`, 224px desenhado a 112px) fica num `::before` atrás do conteúdo, sem receber clique. Sai na impressão e com `prefers-contrast: more`.
- Usa `overflow-clip`, não `overflow-hidden`: o `position: sticky` do conteúdo continua funcionando.
- Cartões e painéis por cima continuam `card` ou `cream`; o padrão nunca fica atrás de texto solto que precise de contraste fino.
