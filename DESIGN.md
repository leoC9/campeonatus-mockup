# DESIGN.md — Campeonatus (Eternatus Card House)

> Brief de design do projeto. O livro da marca completo (tom de voz, cor, controles, layout) está em
> [`ds/README.md`](ds/README.md); os valores que o código usa estão em `app/globals.css`.
> Ordem de leitura: tokens no código → este arquivo → `ds/README.md`.

## 1. Product truth
- **Usuários:** lojista de TCG no balcão (backoffice, desktop) e jogadores da loja (vitrine, inscrição e standings, no celular).
- **Propósito:** a loja roda campeonatos (Liguinha, GLC, pré-release) e mantém a base de jogadores sem planilha.
- **Restrições:** logo colorido só sobre `cream`/`paper`; português do Brasil com o vocabulário da mesa (Standings, Bo3, OWR, drop); telas públicas mobile-first, backoffice só desktop.
- **Sucesso:** jogador se inscreve em três campos; lojista reporta a rodada sem procurar nada.
- **Conteúdo real:** nomes de eventos, formatos e preços da loja. Nada de métrica ou depoimento inventado.

## 2. Design Read e superfícies
Lendo assim: o sistema do Campeonatus para lojistas e jogadores de TCG, linguagem de balcão de loja (creme quente, azul-marinho de estrutura, bordô e dourado do logo), em Next 16, Tailwind v4 e shadcn/Radix.

| Superfície | Tipo | V | M | D |
|---|---|---|---|---|
| Backoffice (campeonatos, rodadas, jogadores) | operate | 3 | 2 | 7 |
| Vitrine pública (eventos, inscrição, standings) | operate | 4 | 2 | 5 |
| Site da loja (hero, próximos eventos) | persuade | 5 | 3 | 4 |

## 3. Direção visual e proibições
- Bordas antes de sombra; cantos suaves, nunca pílula em botão.
- Fundo sólido só no botão `primary` (`navy-800`), um por tela, e no confirmar de uma janela (`danger-ink` quando não volta). Os outros botões são outline ou sem borda.
- O único campo escuro das telas públicas é o rodapé do site (`SiteFooter`, em `site-footer`), que fecha a página. O `Hero` é claro.
- **Exceção ao catálogo, com motivo:** o eyebrow acima do título é padrão da marca porque carrega dado (data e hora do evento, nome da liga, rótulo de painel), nunca enfeite como "NOVO" ou "INTRODUCING".
- **Exceção ao catálogo, com motivo:** uma família só (a fonte Inter) em todo o sistema; o contraste vem de peso e tamanho. É superfície de operação, densa, onde uma display com personalidade atrapalharia a leitura.

## 4. Tokens de cor

```design-tokens
fonts: Inter
colors: #e7e3d8, #f7f4ed, #fcfbf8, #eceff3, #dedad0, #8f8a7c, #141d3e, #1d2a56, #2b3a6e, #424773, #1c2344, #5b5f70, #7c2934, #c8903a, #8a5d17, #f3e6cc, #5c6270, #e6e8ec, #7d4a2a, #efdfd3, #b9bfd6, #d9e1ee, #2f3f75, #cbd4e4, #f5d0d8, #8a2436, #eae9e5, #5f5e5a, #dbe9dd, #23563a, #6ea8fe, #34d399, #faf8f3, #1b2a4a
radii: 0, 6px, 8px, 12px, 16px, 999px
```

O `npm run ds:build` falha se este bloco divergir de `ds/tokens.json`. Papéis e notas de uso de cada cor estão em `ds/tokens.json` e em `ds/README.md` (seção Cor). Contraste conferido: todo par de texto passa AA; o mais justo é `gold-deep` sobre `gold-soft` (4.65:1).

## 5. Tipografia
- Família: a fonte Inter, pesos 400, 500 e 600.
- Escala (`type-*` no `globals.css`): eyebrow 11 · caption 12 · small 13 · ui 14 · body 15 · lede 17 · h3 18 · h2 24 · h1 30 · hero 40 · display 48 · stat 32.
- Nenhum `text-[Npx]` solto nos componentes: tamanho novo entra como estilo na escala.
- Títulos com `text-balance`; ledes e descrições com `text-pretty`.

## 6. Espaço e layout
- Escala de 4px: `space-1` a `space-8` (4 · 8 · 12 · 16 · 24 · 32 · 48 · 64).
- Conteúdo até 1120px; texto até 620px.

## 7. Componentes
- Raio por papel: badge `radius-sm` 6 · botão e input `radius-md` 8 · cartão `radius-lg` 12 · janela `radius-xl` 16.
- Sombra só `shadow-card` (cartão) e `shadow-panel` (o que flutua).
- Alvo de toque: 44px nos controles das telas públicas (botão `md`, input, segmentos abaixo de `md`).
- Kit: shadcn sobre Radix, em `components/ui`; identidade em `components/eternatus`.

## 8. Movimento
Só troca de cor em hover e foco (`transition-colors`), a barra de progresso e a seta que gira ao abrir um menu; tudo com `motion-reduce`.

## 9. Imagem e conteúdo
Sem ilustração nem foto de banco. Os assets da marca são o logo, o selo (no cabeçalho e no rodapé do site, como marca d'água do hero e, apagado, na capa padrão do `EventCard`) e o brasão do padrão do site (`ds/assets/Logos`). Voz em `ds/README.md`.

## 10. Faça / Não faça
| Faça | Não faça |
|---|---|
| Status em `Badge` com palavra | Cor sozinha dizendo o estado |
| Valores em reais só onde o jogador paga | Crédito ou valor na tabela pública |
| Um botão `primary` por tela | Dois botões preenchidos na mesma tela |
| Verde (`ready`) só no que está pronto para avançar ou ao vivo | Verde como sucesso geral |
| Texto puro | Emoji em botão, badge ou lista |

## 11. Decision log
- **2026-10-28 · Estilo `ui` (14px/20px) na escala.** Tabela, sidebar, toggle e cartão de progresso usavam `text-[14px]` solto, fora da escala. Virou o estilo `type-ui`, documentado em `ds/tokens.json`. Botões passaram a usar `type-body`/`type-small` em vez de 15px/13px soltos.
- **2026-10-28 · Segmentos com 44px no celular.** `Toggle`/`Segmented` tinham 36px, abaixo do alvo de toque, nos filtros da vitrine pública. Ficam 44px abaixo de `md` e 36px no desktop.
- **2026-10-28 · Quebra de linha.** Títulos do `Hero`, `SectionHeading` e `CardTitle` com `text-balance`; textos de apoio com `text-pretty`. O hero deixava "quinta-feira." sozinho na 2ª linha.
- **2026-12-09 · Nome do produto: Campeonatus.** O app passou a se chamar Campeonatus, no lugar de Eternacamp. Mudaram o título da página, o título padrão da `Sidebar`, o exemplo do estilo `display` em `ds/tokens.json` e as URLs de exemplo do `CopyLinkField`. A loja continua Eternatus Card House.
- **2026-12-09 · Texto longo quebra a linha.** O título do `PageHeader` e o `CardTitle` (e com ele o `EventCard`) vazavam com um nome de campeonato ou nick longo sem espaço. Ganharam `wrap-anywhere`. Na mesma revisão, os textos de exemplo da home passaram a seguir as regras do campeonato: fechar a rodada não pareia a seguinte, late reg conta derrota em cada rodada já jogada, inclusive a atual, e o standings público nunca mostra crédito.
- **2026-12-09 · Sair no rodapé da Sidebar.** O backoffice precisa de uma ação Sair, e o DS não tinha botão para o navy fora do `Hero`. O `hero-ghost` em `size="sm"` passa a valer também no rodapé da `Sidebar`, abaixo do nome do lojista. Sobre `navy-800`, o texto `on-navy` dá 12,6:1, a borda `on-navy-muted` 7,6:1 e o foco `gold` 4,9:1.
- **2026-12-16 · Menu de ações "⋯".** As tabelas de jogadores e de mesas têm mais ações do que cabem na linha. Entram o `DropdownMenu` (Radix) e, sobre ele, o `ActionMenu`. O item bloqueado não some nem fica fora do teclado: mostra o motivo. Na mesma mudança, `Dialog` e `AlertDialog` abertos sem `Trigger` passam a devolver o foco a quem os abriu.
- **2026-12-17 · Botão principal preenchido.** Nas telas de eventos, "Criar" e "Salvar" em outline se confundiam com "Cancelar". O `primary` passa a ter fundo `navy-800` em todo o produto, com texto `on-navy` (12,6:1; no hover `navy-700`, 9,9:1). Entram também o `ghost` (botão só com ícone), o `danger-ghost` (tirar o que dá para pôr de volta) e o tamanho `icon`.
- **2026-12-17 · Tom `ready`.** A rodada com todas as mesas reportadas pede uma ação do lojista e ficava igual às outras. "Pronta para fechar" ganha um verde próprio (`ready-ink` sobre `ready-soft`, 6,8:1), restrito ao que está pronto para avançar.
- **2026-12-17 · Menu da linha mais leve.** O "⋯" vira "⋮", com 32px no desktop e hover translúcido, que funciona sobre a linha destacada. O motivo do item bloqueado sai do menu e vai para um `Tooltip`, aberto pelo mouse ou pelo foco; o leitor de tela continua lendo.
- **2026-12-17 · Peças da lista e do formulário de eventos.** `DataTable` ordena, abre pela linha e destaca a que mudou. `Tabs` ganha `variant="line"` para as partes de um formulário. `EventCard` aceita capa 5:2. `ConfirmDialog` aceita a pergunta curta em `title` e `tone="default"` para o que não tira nada do lugar. `Segmented` ganha `size="sm"`.
- **2026-12-17 · Capa com ajuste de corte.** O cartão do evento mostra a capa em 5:2, e o `FileUpload` só mostra o arquivo inteiro. Entram o `ImageCropField` (arrastar, setas, zoom, Inteira/Preencher) e o `CroppedImage`, que desenha o quadro do campo e a prévia com o mesmo corte. O corte é salvo em proporções, não em pixels, para o servidor gerar a imagem final com a conta de `cropPlacement`. Tipo e tamanho do arquivo passam pela mesma regra do `FileUpload`.
- **2026-12-17 · Busca e filtro de 36px.** Acima da tabela, um `Segmented` por filtro não cabe. Entram o `SearchField` e o `FilterSelect` (Select do Radix), com 36px no desktop e 44px no celular. Borda navy diz que a lista está filtrada. A seta do `FilterSelect` gira ao abrir, com `motion-reduce`.
- **2026-12-17 · Aviso flutuante.** Criar, duplicar ou excluir volta para uma lista, onde um `Alert` em linha empurraria a tabela. Entra o `FloatingAlert`, no topo e sobre o próprio `Alert`: some em 8 segundos, espera com o mouse ou o foco em cima e fecha no X. Fila e tempo são do `react-toastify` sem estilo, chamado por `notify`. Vale para todo sucesso que a tela não deixa claro, como salvar e cair no Hub. Só no backoffice e um por vez: no site, o jogador já tem a tela de confirmação. Erro nunca some sozinho, porque o lojista pode não estar olhando: ele e as pendências continuam no `Alert` em linha. Revanche e segundo bye aparecem na prévia da rodada, antes de gravar.
- **2026-12-17 · Confirmar destrutivo preenchido.** Com o `primary` preenchido, o confirmar em outline ficava mais fraco que o "Publicar" da mesma janela. "Excluir" e "Dropar" passam a ter fundo `danger-ink` com texto `on-navy` (8,0:1). O foco inicial continua em Cancelar.
- **2026-12-17 · Relógio da rodada em outline.** "Iniciar" e "Pausar" preenchidos disputavam com "Reportar rodada" na mesma tela. Os botões do `RoundTimer` passam todos a `secondary`.
- **2026-12-17 · Cartão clicável e progresso compacto.** Os campeonatos em andamento, no topo da lista de eventos, são cartões que abrem a rodada (CAM-95), e o DS não tinha cartão que fosse link. O `Card` ganha `interactive`: com `asChild` sobre um link, borda `navy-800` e fundo `card-hover` (`info-soft` a 45% sobre `card`, token novo) no hover, anel `ring` no foco, troca de cor com `motion-reduce`. Sobre ele vem o `LinkCard` (nome, status, meta e um pé livre) e, para o pé, o `ProgressLine` ("Rodada 3 de 4" e "5 de 8 mesas" sobre a barra de 6px). O verde de "Pronta para fechar" é o tom `ready`, não um hex da tela. A grade de até três por linha fica com a tela.
- **2026-12-17 · Sidebar que recolhe.** O backoffice ganha os campeonatos ao vivo no menu, e o lojista precisa de largura para a tabela de mesas. A `Sidebar` passa a ter 252px e recolhe para 64px pelo botão do topo ou por Ctrl+B (⌘+B no Mac); recolhida, a marca vira o botão de expandir e cada item mostra uma dica à direita. A escolha vale para todas as telas: fica no cookie `sidebar_recolhida`, que o app lê no servidor para abrir já na largura certa. O item ativo deixa de ter fundo e ganha traço mais grosso no ícone. Entram `on-navy-info` e `on-navy-ready`, só para os pontos dos campeonatos ao vivo.
- **2026-12-17 · Ajuda no rótulo do campo.** O formulário de campeonato precisa de uma dica ao lado de três rótulos (timer da rodada, máximo de jogadores, late registration), e o app montava isso por fora do DS, escondendo o rótulo do `NumberField`. `TextField` e `NumberField` ganham `help`: um "?" de 16px ao lado do rótulo abre a dica num `Tooltip`. O "?" é um botão fora do `<label>`, então o nome acessível do campo continua só o rótulo. O texto usa `type-eyebrow` (11px, o menor estilo da escala) sem caixa-alta. É peça do backoffice: abaixo dos 44px das telas públicas, com área de clique de 32px por um pseudo-elemento. O nome do botão é "Ajuda sobre {label}", trocável por `helpLabel`.
- **2026-12-18 · Cartão em grade e progresso no servidor.** Na lista de eventos, o selo ao lado do nome desalinhava os cartões da grade: em cartão estreito (`@max-sm`, até 384px de conteúdo, uns 434px de cartão; a prancha corta em 420px), o nome ocupa a linha e o status desce, como na prancha. O `ProgressLine` passa a ser `"use client"`: ele entrega uma função ao `Progress`, e uma página do servidor não podia usá-lo.
- **2026-12-18 · Capa salva e cartão do site.** O servidor passa a guardar a capa já cortada (JPG 1500 × 600), e não o ajuste. No `ImageCropField`, um `value` sem `file` mostra essa capa pronta, só com "Trocar" e "Remover": sem zoom, sem arrastar e sem medir a imagem; para mudar, envia-se outra. O site troca o cartão antigo pelo da prévia do formulário: o `EventCard` ganha `footer` (`block`: uma ação larga, sem divisória; `split`: preço e link, com divisória). Com capa, topo 5:2 e "Ver evento" em `block`; sem capa, o mesmo cartão, só sem o topo, sem arte nem bloco no lugar. O `CroppedImage` passa `loading` e `fetchPriority` à `<img>` e deixa a `<img>` com `alt=""`, com o nome no quadro (`role="img"`). Só `alt=""` não basta: o Chromium ainda desenha o ícone de imagem quebrada numa `<img>` com tamanho. Quem o cobre é o `::before` da `<img>` em `neutral-soft`, que o navegador só desenha quando ela não abre. Sendo só CSS, o componente continua sem `"use client"`.
- **2026-12-18 · Limpar filtros na faixa e motivo legível no Switch travado.** Com busca ou filtro em uso, "Limpar filtros" fica também no fim da faixa do `DataTable`, como `ghost` `sm` com texto. No `Switch` desabilitado só o label apaga: a descrição diz o motivo da trava e precisa ser lida, como na prancha Editar evento.
- **2026-12-18 · Cartões da grade com a mesma altura.** O site igualava a altura dos cartões de evento com seletores que entravam no `EventCard` (`data-slot=card-footer` e o `div` do corpo), e uma mudança de estrutura no DS quebraria isso calado. O `EventCard` ganha `stretch`: ocupa a altura da célula, a sobra fica sob o meta e o rodapé desce, com e sem capa, em `block` e `split`. Na fileira, o botão fica alinhado no pé.
- **2026-12-19 · Botão só de ícone na altura do `md`.** No cabeçalho do Hub, a engrenagem "Editar evento" usava `size="icon"` (32px no desktop) ao lado de "Iniciar campeonato" e "Finalizar campeonato" em `md` (44px), e a fileira ficava desalinhada. Entra o tamanho `icon-md`: só o ícone, 44px em todas as larguras e ícone de 20px (o de 16px sumia no quadrado), para o botão só de ícone ao lado de botões `md`. O `icon` continua para a linha de tabela.
- **2026-12-20 · Vazios da lista de eventos e filtro em uso.** A lista de eventos sem resultado mostrava um cartão tracejado dentro do cartão da tabela (CAM-123). O `EmptyState` ganha `variant="inline"`: sem borda e sem fundo, dentro de um `Card`, com 48px em cima e 32px embaixo. O `FilterSelect` em uso troca a borda navy por fundo `info-soft`, texto `info-ink` e borda `info-ink` a 20%, que se lê melhor ao lado do campo de busca; no hover, `info-soft-hover` (`info-ink` a 8% sobre `info-soft`, token novo). Vale também para a lista de jogadores.
- **2026-12-20 · Superfície do site público.** O detalhe do evento e o standings público (ADR 0017 do app, "Detalhe do evento e standings público"; CAM-125) pediam o chão e o rodapé da loja, e o site usava o mesmo `paper`/`cream` do backoffice. Entram o `SiteSurface` (token `site`, com o brasão da loja repetido a 7% num `::before` que sai na impressão e com `prefers-contrast: more`; `overflow-clip` para não quebrar o `sticky`) e o `SiteFooter` (`site-footer` com a régua `site-rule` de 3px, nome em `on-navy`, apoio e links em `on-navy-muted`, foco `gold`, links com 44px no celular). O selo vai num quadrado `card` com `radius-md`, nunca direto no azul-marinho, como pede a regra do logo. Os dois e os três tokens são só do site público; o backoffice continua `paper`/`cream`.
- **2026-12-20 · Rodapé do site sem régua.** A Home nova do site público (ADR 0018 do app, "Home pública e peças do site público"; CAM-127) fecha a página com o `SiteFooter` liso, e a decisão vale para todo o site público: a troca do chão claro para o `site-footer` já marca o fim da página. O `SiteFooter` perde a `border-t-[3px] border-site-rule` em todo o site, e o token `site-rule`, sem outro uso, sai do `globals.css`, do `ds/tokens.json` e do bloco `design-tokens`. Ficam só `site` e `site-footer`.
- **2026-12-20 · Faixa do formato e capa padrão no EventCard.** A Home e a Agenda do site (ADR 0018 do app, linhas "Card de evento" e "Prévia do formulário"; CAM-127) usam o mesmo cartão em toda a grade e na prévia do formulário. O `EventCard` ganha `accent` (`maroon`, `gold`, `navy`): uma faixa de 4px no topo, dentro do cartão, que o raio corta; sem `accent`, sem faixa. O app escolhe a cor: vinho por padrão, `gold` no GLC, `navy-800` no evento sem campeonato. Sem `cover`, o topo 5:2 passa a mostrar a capa padrão: `cream`, borda `line` e o selo da loja com 56px a 15% de opacidade, `alt=""`. Isso substitui a decisão de 2026-12-18 ("sem capa, o mesmo cartão, só sem o topo, sem arte nem bloco no lugar"): na grade, o cartão sem capa deixava a fileira com topos diferentes. O cartão sem topo e o rodapé `split` (preço e link) saem do DS, junto com a prop `footer`: o cartão tem sempre topo e uma ação larga.
- **2026-12-20 · Card ao vivo do site.** A Home pública mostra o campeonato em andamento num evento publicado (ADR 0018 do app, "Card ao vivo", "Quando o card aparece", "Vários campeonatos no ar" e "Cor do card ao vivo"; CAM-127). Entra o `LiveEventCard`: cabeçalho `ready-soft` com "Ao vivo agora" e a rodada em `ready-ink`, borda superior de 2px em `ready-ink`, nome e meta, a barra de 4px do `Progress` com "5 de 8 mesas reportadas" e, no pé, o link largo "Ver evento" em `maroon`, que abre o detalhe do evento. O tom `ready` passa a valer também para "ao vivo", além de "pronto para avançar". O ponto é parado: o card não tem animação, e a seção de movimento não muda. Com `active={false}` o card não renderiza nada; antes de parear a primeira rodada, sem `progress`, a barra e a linha das mesas somem. Na Home, só um card: o campeonato que começou primeiro.
- **2026-12-20 · Título de seção com traço.** A Home nova do site público (ADR 0018 do app, "Home pública e peças do site público"; CAM-127) abre as seções com o título e um traço vinho à esquerda, sem eyebrow. O `SectionHeading` ganha `variant="bar"`: `h2` com traço `maroon` de 3×20px em `radius-pill`, a 12px do texto, no alto da 1ª linha; `description` opcional; e `action` (`{ label, href }`), um link `maroon` com seta à direita, centrado na linha do título (o "Ver todos" da agenda). O DS não tinha link vinho; ele fica dentro do componente para não virar uma variante solta do `Button`. O `rule` continua o padrão, com o eyebrow obrigatório; no `bar` o tipo não aceita eyebrow.
- **2026-12-20 · Cabeçalho do site igual à Topbar.** A Topbar da Home nova vale para todas as telas públicas (ADR 0018 do app, "Home pública e peças do site público"; CAM-127), e o `SiteHeader` trazia o logo sobre `cream` com botões `link`. Ele passa a ter fundo `site`, 64px e borda `line`, com um link para a home (`homeHref`) com o selo de 32px e o nome (`name`) em `h3` `ink`, que some abaixo de `sm`; o selo deixa de ser só do rodapé. Entra o `SiteNavLink` (com `asChild`): `ui` médio em `ink-muted`, hover `ink` sobre `card-hover`, página atual (`aria-current="page"`) em `ink` semibold sobre `info-soft`, foco `navy-800` e alvo de 44px abaixo de `md` e 36px no desktop, como os segmentos de 28/10. As páginas de exemplo do mockup trocam os `Button variant="link"` do cabeçalho por ele.
- **2026-12-20 · Hero claro.** A Home nova do site público (ADR 0018 do app, "Home pública e peças do site público"; CAM-127) troca o hero escuro por uma faixa clara com o brasão da loja de marca d'água e, com campeonato no ar, o card ao vivo à direita. O `Hero` passa a ser só essa faixa clara: fundo `site`, título `ink` em `type-hero` (`type-hero-mobile` no celular), lede `ink-muted`, eyebrow opcional em `maroon`, `Button` comuns e `aside` numa grade 1.25fr/1fr a partir de `md`, que empilha no celular. A marca d'água é o selo a 8%, com 480px (420px abaixo de `lg`), saindo pelo canto inferior direito e escondido abaixo de `md`; o selo deixa de ser só do rodapé. O hero escuro sai do DS, junto com o botão `hero` (dourado), que só existia nele; o `hero-ghost` fica só para o Sair da Sidebar. O único campo escuro do site passa a ser o rodapé.
- **2026-12-21 · Linha de standings dentro de um card.** O standings público em página própria (ADR 0017 do app, "Detalhe do evento e standings público"; CAM-126) mostra a lista do celular dentro de um `Card`, e a moldura de cada linha virava cartão dentro de cartão. O app tirava a moldura por `className`. O `StandingsRow` ganha `variant="inline"`: linhas coladas, sem moldura, com a borda de cima como divisor; o top 3 mantém o fundo e o filete. O padrão, `card`, não muda.

## 12. Referências
- DS publicado: https://claude.ai/code/artifact/83624133-8752-4305-a3d1-efef319a8d42
- Fluxo repo → artifact: [`ds/WORKFLOW.md`](ds/WORKFLOW.md)
