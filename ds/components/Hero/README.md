O topo da Home do site: faixa clara `site` com a manchete, o selo da loja de marca d'água e, se houver, uma coluna à direita (o card ao vivo).

**Você fornece:** `title` e, se houver, `eyebrow`, `lede`, `children` (os botões) e `aside` (a coluna à direita).

- Fundo `site` liso, título `ink` em `type-hero` (`type-hero-mobile` no celular), lede `ink-muted` em `type-lede`. Eyebrow opcional, em `maroon`.
- `children` são `Button` comuns do DS: um `primary`, os outros outline.
- A marca d'água é o selo (`eternatus-selo.png`) a 8%, com 480px (420px abaixo de `lg`), no canto inferior direito, saindo pela borda. Some abaixo de `md`. É decorativo: `alt=""`, `aria-hidden`, sem clique.
- Com `aside`, o hero vira uma grade de duas colunas, 1.25fr para o texto e 1fr para o `aside`, a partir de `md`; no celular, o `aside` desce para baixo do texto.
- Só no site público, logo abaixo do `SiteHeader`. Não leva o logo: o cabeçalho já traz a marca.
- Não existe hero escuro: o único campo escuro do site é o rodapé (`SiteFooter`).
