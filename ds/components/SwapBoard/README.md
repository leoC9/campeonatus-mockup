Troca por arrastar: soltar uma peça sobre outra troca as duas de lugar.

**Você fornece:** em volta de tudo, `SwapBoard` com `onSwap(fromId, toId)` e, se for o caso, `locked`. Em cada lugar, `SwapSlot` com `id`, `label` (quem está nele), `place` (onde fica) e o conteúdo.

- O `id` é do lugar, não da peça: depois da troca, o lugar fica e o conteúdo muda. Quem guarda a ordem é a tela.
- `SwapBoard` não desenha nada. Envolva a tabela inteira com ele, nunca só o `tbody`.
- Soltar fora de um lugar, ou no próprio, não chama `onSwap`.
- O `SwapSlot` ocupa a célula inteira e, parado, só mostra a alça: a tabela fica igual à normal. Tire o recuo da célula (`p-0`); ele vem da peça.
- Use `table-fixed`: sobre um alvo, o conteúdo do lugar de origem muda, e a coluna não pode mudar de largura no meio do arraste.
- O conteúdo traz o próprio estilo de texto (`type-body`): na mão, a peça sai da tabela.
- A alça de 6 pontos fica à esquerda da peça; com `grip="end"`, à direita, e a peça alinha à direita. A peça toda arrasta, não só a alça. No hover e no foco, a alça escurece; nada pinta. Do lado da alça o recuo soma 24px: desconte-os na célula para o texto não andar.
- Quatro estados: parado, arrastando, alvo (`info-soft` com contorno `navy-800`) e travado. Sobre um alvo, o lugar de origem mostra quem viria para ele.
- Teclado: Tab chega à peça, Espaço pega, as setas andam entre os lugares, Espaço troca e Esc desiste. O foco acompanha a peça; clicar em outro ponto também desiste.
- `place` em minúsculas, como se fala: "mesa 3, jogador A". Os anúncios ao leitor de tela já saem em pt-BR.
- No toque, é preciso segurar: deslizar continua rolando a página.
- Trocar não grava. Ofereça "Salvar" e "Cancelar" na tela.
- Para ordenar uma lista, ou mover sem trocar, este componente não serve.
