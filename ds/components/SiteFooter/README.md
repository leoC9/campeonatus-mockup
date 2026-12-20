Rodapé do site público: `site-footer` com a régua `site-rule` de 3px em cima, o selo e o nome da loja à esquerda e os links à direita.

**Você fornece:** `name` (o nome da loja), `links` (`{ label, href }[]`, na ordem) e, se mudar, `tagline` (padrão "Campeonatos de Pokémon TCG").

- Só no site público. O backoffice não tem rodapé.
- Vem logo abaixo do `SiteSurface`, fechando a página.
- Largura até 1120px, alinhada com o `SiteHeader`. No desktop marca e links numa linha; no celular empilha, marca em cima e links embaixo, cada link com 44px de alvo.
- Nome da loja em `on-navy`; a linha de apoio e os links em `on-navy-muted`, que vão a `on-navy` no hover. Foco em `gold`.
- O selo (`eternatus-selo.png`) mede 32px, num quadrado `card` de 40px com `radius-md`, nunca direto no azul-marinho: é o único lugar onde ele aparece.
- Links curtos, sem ícone. Não leva endereço nem contato enquanto o conteúdo da loja não estiver definido.
