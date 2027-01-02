Botão de ação: o principal preenchido em `navy-800`, os outros em outline ou sem borda.

**Você fornece:** `children` (verbo no infinitivo: "Inscrever-se", "Confirmar inscrição"), `onClick`, e opcionalmente `variant`, `size`, `block`, `disabled`.

- `primary` — fundo `navy-800`, texto `on-navy`; a ação principal da tela. Uma por tela. Desabilitado, fica em `neutral-soft` com borda `line` e texto `neutral-ink` (5,3:1), porque o texto pode ser o recado ("Vagas esgotadas"). As outras variantes apagam para 45%.
  - Se o botão não pode perder o foco (o "Salvar" que fica sem nada para salvar), use `data-disabled=""` com `aria-disabled` no lugar de `disabled`: a cara é a mesma. O `data-disabled` só cuida do visual e do mouse; quem usa ignora o clique do teclado.
- `secondary` — outline `control-border`, texto `ink` ("Cancelar", "Importar da anterior").
- `link` — ação de linha em tabela ou cartão ("Abrir", "Standings", "Drop"). Em `size="sm"`, também o "Limpar filtros" no fim da faixa de filtros do `DataTable`.
- `ghost` — sem borda, `ink-muted`, para botão só com ícone numa linha de tabela. Leva `aria-label` e `Tooltip`. Bloqueado com motivo: `aria-disabled` no lugar de `disabled`, para continuar no teclado.
- `danger-ghost` — sem borda, texto `danger-ink`, para tirar algo que dá para pôr de volta ("Remover" a imagem). O que não volta abre um `ConfirmDialog`.
- `hero-ghost` — só no Sair do backoffice: `size="sm"` no rodapé da `Sidebar`, sobre `navy-800`, com texto `on-navy`, borda `on-navy-muted` e foco `gold`.
- `block` ocupa a largura toda — use no celular para o CTA do formulário.
- `size="md"` (padrão) — 44px de altura, texto 15: a ação principal e a secundária da tela, no tamanho de toque do celular.
- `size="sm"` — 44px no celular, 32px no desktop, texto 13: ação de contexto num cabeçalho ou cartão ("Novo campeonato" ao lado do título do painel, a ação de um `Alert`, o "Voltar" do site). Nunca o CTA do formulário.

- `size="icon"` — só o ícone: 44px no celular, 32px no desktop.
- `size="icon-md"` — só o ícone, 44px em todas as larguras e ícone de 20px: ao lado de botões `md`, para ter a mesma altura (a engrenagem "Editar evento" no cabeçalho do Hub). Leva `aria-label` e `Tooltip`.

Fundo sólido só no `primary` e no confirmar do `ConfirmDialog`. Nunca pílula; não coloque ícone decorativo.
