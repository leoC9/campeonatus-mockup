Rodapé do site público: fundo `site-footer` liso, sem régua, com o selo e o nome da loja à esquerda e os links à direita.

**Você fornece:** `name` (o nome da loja), `links` (`{ label, href }[]`, na ordem) e, se mudar, `tagline` (padrão "Campeonatos de Pokémon TCG").

- Só no site público, e só a partir de 768px. No celular não aparece: os links ficam no `SiteHeader`, e o fim da tela é da `StickyActionBar`. O backoffice não tem rodapé.
- Vem logo abaixo do `SiteSurface`, fechando a página. A troca do chão claro para o `site-footer` já marca o fim: não ponha régua, borda nem faixa colorida em cima.
- Largura até 1120px, alinhada com o `SiteHeader`. Marca e links numa linha.
- Nome da loja em `on-navy`; a linha de apoio e os links em `on-navy-muted`, que vão a `on-navy` no hover. Foco em `gold`.
- O selo (`eternatus-selo.png`) mede 32px, num quadrado `card` de 40px com `radius-md`, nunca direto no azul-marinho: é o único lugar onde ele aparece.
- Links curtos, sem ícone. Não leva endereço nem contato enquanto o conteúdo da loja não estiver definido.
