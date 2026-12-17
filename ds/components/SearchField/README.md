Busca de uma lista, com a lupa dentro do campo.

**Você fornece:** `label` (nome acessível: "Buscar evento"), `value` e `onChange(texto)`. Opcional: `placeholder`, que por padrão é o `label` com reticências ("Buscar evento...").

- 36px no desktop e 44px no celular. Borda em `navy-800` com o foco e enquanto houver texto.
- Filtra enquanto a pessoa digita, sem botão. Esc limpa o campo no Chrome e no Safari.
- Sem resultado, mostre um `EmptyState` com "Limpar filtros".
