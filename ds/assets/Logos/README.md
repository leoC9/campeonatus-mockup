# Logos

- `eternatus-logo.png` — o logo completo (frasco, cartas, dado, peão e o nome ETERNATUS Card House) com fundo transparente. É a versão de uso em todas as telas, sempre sobre `cream` ou `paper`.
- `eternatus-logo-original.png` — o arquivo enviado, com fundo branco. Guarde como fonte; não use sobre creme.

A marca tem várias cores (azul-marinho, bordô, branco) e não tem versão monocromática nem negativa: nunca a coloque sobre `navy-950`/`navy-800` nem a recolora. Altura mínima: 32px.

## Site público

- `eternatus-selo.png` — o selo da loja, com 32px, em dois lugares:
  - no `SiteHeader`, direto sobre `site`, ao lado do nome da loja, como link para a home;
  - no `SiteFooter`, dentro de um quadrado `card` de 40px com `radius-md`: o selo nunca fica direto sobre `site-footer` nem sobre `navy-950`/`navy-800`, pela mesma regra do logo.

  Nunca recolorido.
- `eternatus-pattern.png` — o brasão da loja em 224px, repetido a 112px e 7% de opacidade pelo `SiteSurface` sobre o token `site`. É textura de fundo, nunca logo: não use solto, em outro tamanho nem atrás de texto que precise de contraste fino.

Os dois são só do site público; o backoffice continua `paper`/`cream`. No código ficam em `public/brand/`.
