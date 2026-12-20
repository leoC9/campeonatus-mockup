Cabeçalho de seção em duas variantes: `rule` (padrão), para documento, com eyebrow `maroon`, régua `line` e título `h2`; e `bar`, para o site público, com um traço vinho à esquerda do título.

**Você fornece:** `title` e, opcionalmente, `description`. No `rule`, também `eyebrow` (obrigatório). No `bar` (`variant="bar"`), sem eyebrow e, se houver, `action` (`{ label, href }`): um link curto à direita, na linha do título.

- `rule` abre cada seção de página de documento ou proposta: eyebrow com a régua à direita, título `h2` e parágrafo `ink-muted` de até 620px.
- `bar` abre as seções do site público ("Próximos eventos", "Sobre a loja"): título `h2` com um traço `maroon` de 3×20px (`radius-pill`) a 12px do texto. Não leva eyebrow; o tipo não aceita.
- No `bar`, o traço fica no alto da 1ª linha do título, e a `action` fica centrada na linha do título, colada à direita. O componente desenha o link: `type-ui` médio em `maroon`, com a seta "→", sublinhado no hover e foco com anel `navy-800` ("Ver todos" leva à agenda). Só um link.
- Não use dentro de cartão; lá o título é `CardTitle`.
