Menu suspenso genérico: lista `card` com `radius-md` e `shadow-panel`, aberta por um botão. Para ações de linha em tabela, use `ActionMenu`.

**Você fornece:** `DropdownMenu` com `DropdownMenuTrigger` (nome visível ou `aria-label`) e `DropdownMenuContent` com os `DropdownMenuItem` (`onSelect`, `tone`, `disabled`).

- Alinha à direita do gatilho e não sai da tela.
- Não é modal: a tela atrás continua rolando. Clicar fora ou Esc fecha.
- Só ações. Para escolher um valor, use `Segmented`; para trocar de conteúdo, `Tabs`.
