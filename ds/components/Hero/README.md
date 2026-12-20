O topo das telas públicas, em duas variantes: `dark` (padrão), o campo escuro com eyebrow dourado, manchete e duas ações; e `light`, a faixa clara da Home do site, com o selo da loja de marca d'água.

**Você fornece:** `title` e, se houver, `eyebrow`, `lede` e `children` (os botões). No `light` (`variant="light"`), também `aside`, se houver, para a coluna à direita (o card ao vivo).

### `dark` (padrão)

- `eyebrow` ("Liga Eternatus · Pokémon TCG") em `gold`; `children` são os botões `hero` e `hero-ghost`.
- É o único campo escuro das telas públicas; fica logo abaixo do cabeçalho claro com o logo.
- Nunca coloque o logo dentro do hero.
- No celular, título em 30px/34px e botões lado a lado com largura igual.

### `light`

- Fundo `site` liso, título `ink` em `type-hero` (`type-hero-mobile` no celular), lede `ink-muted` em `type-lede`. Eyebrow opcional, em `maroon`.
- `children` são `Button` comuns do DS (um `primary`, os outros outline), nunca `hero` nem `hero-ghost`, que só funcionam sobre o escuro.
- A marca d'água é o selo (`eternatus-selo.png`) a 8%, com 480px (420px abaixo de `lg`), no canto inferior direito, saindo pela borda. Some abaixo de `md`. É decorativo: `alt=""`, `aria-hidden`, sem clique.
- Com `aside`, o hero vira uma grade de duas colunas, 1.25fr para o texto e 1fr para o `aside`, a partir de `md`; no celular, o `aside` desce para baixo do texto.
- Só no site público. Não leva o logo: o `SiteHeader` já traz a marca.
