Progresso compacto dentro de um cartão: rótulo à esquerda, detalhe à direita e a barra de 6px embaixo.

**Você fornece:** `label` ("Rodada 3 de 4"), `detail` ("5 de 8 mesas"), `value` e `max`.

- Rótulo em `ui` medium `ink`, detalhe em `ui` `ink-muted`, os dois com `tabular-nums`. Barra do `Progress`: trilho `neutral-soft`, preenchimento `navy-600`.
- O `label` é o nome acessível da barra e o `detail` é o valor lido; a barra nunca é a única informação.
- No pé do `LinkCard`, nos campeonatos em andamento. No painel da rodada, com o número grande, use o `ProgressCard`.
- É um componente do cliente (`"use client"`): passa ao `Progress` a função que lê o valor. Pode ser usado direto numa página do servidor.
