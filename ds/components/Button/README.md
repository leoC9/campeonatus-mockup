Botão de ação: o principal preenchido em `navy-800`, os outros em outline ou sem borda.

**Você fornece:** `children` (verbo no infinitivo: "Inscrever-se", "Confirmar inscrição"), `onClick`, e opcionalmente `variant`, `size`, `block`, `disabled`.

- `primary` — fundo `navy-800`, texto `on-navy`; a ação principal da tela. Uma por tela.
- `secondary` — outline `control-border`, texto `ink` ("Cancelar", "Importar da anterior").
- `link` — ação de linha em tabela ou cartão ("Abrir", "Standings", "Drop").
- `ghost` — sem borda, `ink-muted`, para botão só com ícone numa linha de tabela. Leva `aria-label` e `Tooltip`. Com texto, em `size="sm"`, só para "Limpar filtros" no fim da faixa de filtros do `DataTable`. Bloqueado com motivo: `aria-disabled` no lugar de `disabled`, para continuar no teclado.
- `danger-ghost` — sem borda, texto `danger-ink`, para tirar algo que dá para pôr de volta ("Remover" a imagem). O que não volta abre um `ConfirmDialog`.
- `hero` / `hero-ghost` — só dentro de `Hero`, sobre `navy-950`: dourado para a principal, claro para a secundária. A exceção é o Sair do backoffice: `hero-ghost` `size="sm"` no rodapé da `Sidebar`, sobre `navy-800`.
- `block` ocupa a largura toda — use no celular para o CTA do formulário.
- `size="md"` (padrão) — 44px de altura, texto 15: a ação principal e a secundária da tela, no tamanho de toque do celular.
- `size="sm"` — 32px de altura, texto 13: ação de contexto num cabeçalho ou cartão ("Novo campeonato" ao lado do título do painel, a ação de um `Alert`). Nunca o CTA do formulário.

- `size="icon"` — só o ícone: 44px no celular, 32px no desktop.

Fundo sólido só no `primary` e no confirmar do `ConfirmDialog`. Nunca pílula; não coloque ícone decorativo.
