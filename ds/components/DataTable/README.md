Tabela densa do backoffice e da tabela pública no desktop.

**Você fornece:** `columns` (`{key,label,width?,align?,numeric?,sortable?,rowLink?,actions?,render?}`) e `rows`. Opcionais: `sort` + `onSortChange`, `rowHref`, `isRowHighlighted`.

- Sem zebra: linhas separadas por `line`; cabeçalho em eyebrow `ink-muted`.
- Colunas numéricas com `numeric` e, se for o placar, `align:'right'`.
- Situação em `Badge`; ação da linha em `Button variant="link"` na última coluna, alinhada à direita.
- **Ordenar:** `sortable` na coluna, `sort` (`{key,direction}`) e `onSortChange`. A tabela mostra a ordem e avisa a troca; quem usa entrega `rows` já na ordem.
- **Linha clicável:** `rowHref` diz o destino e `rowLink` marca a coluna do link (o nome). A linha toda clica e fica em `info-soft` a 45% no hover. Os botões da linha vão na coluna `actions`, que fica por cima do link. A tabela clicável traz o próprio recuo lateral: num `Card`, tire o dele (`px-0 md:px-0`).
- **Com filtros em cima:** `SearchField` e `FilterSelect` no topo do mesmo `Card`, numa faixa com 12px em cima e embaixo e uma linha `line` antes da tabela. Dê `width` às colunas ("42%"), para não mudarem de lugar quando o filtro troca as linhas: o texto que não cabe corta com "…", e abaixo de 720px a tabela rola. Com busca ou filtro em uso e a lista com resultado, "Limpar filtros" (`Button` `link` `size="sm"`) no fim da faixa. Sem resultado, o "Limpar filtros" fica só no `EmptyState` `variant="inline"` embaixo da faixa, em `secondary`. Os dois levam o foco de volta à busca.
- **Linha que acabou de mudar:** `isRowHighlighted`, junto com o aviso do que aconteceu.
