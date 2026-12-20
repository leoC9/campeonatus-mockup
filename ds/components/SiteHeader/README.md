Cabeçalho do site público: fundo `site`, o selo e o nome da loja à esquerda, levando à home, e a navegação com `SiteNavLink` à direita.

**Você fornece:** `children` com os links de navegação (`SiteNavLink`, na ordem: "Eventos", "Sobre") e, se mudarem, `name` (padrão "Eternatus") e `homeHref` (padrão `"/"`).

- O mesmo cabeçalho em todas as telas públicas (Home, Agenda, detalhe do evento, standings, autoinscrição). O backoffice não usa.
- Fundo `site`, 64px de altura, borda `line` embaixo, conteúdo até 1120px, alinhado com o `SiteFooter`.
- À esquerda, um link para `homeHref` com o selo (`eternatus-selo.png`) de 32px e o nome em `h3` `ink`. Abaixo de `sm` o nome some e o selo fica sozinho; o link continua com o nome acessível "{name}, início".
- O selo fica direto sobre `site`, claro, como o logo sobre `cream`. Nunca recolorido.
- O `nav` tem o nome "Principal".

### `SiteNavLink`

- Link de texto da navegação: `ui` médio em `ink-muted`, `radius-md`. Hover em `ink` sobre `card-hover`; foco com anel `navy-800`.
- A página atual leva `aria-current="page"`: fundo `info-soft`, texto `ink` em semibold. Só um link atual por vez; na Home, nenhum.
- Alvo de 44px abaixo de `md` e 36px no desktop, como os segmentos.
- Com `asChild`, empresta o estilo ao filho: use sobre o `Link` do Next. Sem ícone e sem botão preenchido no cabeçalho.
