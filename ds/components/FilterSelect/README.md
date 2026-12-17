Filtro de lista com opção única, num botão "Situação: Todos".

**Você fornece:** `label`, `options` (`{value, label}[]`), `value` e `onChange(value)`. Opcionais: `disabled`, `id`.

- A primeira opção é o padrão, sem filtro ("Todos"). Com outra escolhida, borda e texto em `navy-800`.
- 36px no desktop e 44px no celular. Na mesma linha do `SearchField`, acima da tabela.
- A escolhida leva um check; hover das opções em `info-soft` a 45%. Enter, Espaço ou setas abrem; letra pula para a opção; Esc fecha.
- Nenhum `value` pode ser texto vazio: use `todos`.
- Até quatro opções curtas que merecem ficar à vista são um `Segmented`.
