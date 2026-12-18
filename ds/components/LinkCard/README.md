Cartão que é um link inteiro: nome com status ao lado, meta embaixo e, no pé, o que o cartão acompanha.

**Você fornece:** `href`, `title` ("Liguinha Eternatus #24"), `meta` ("19h30 · Standard · Bo3 · 17 ativos"), `status` + `statusTone`, o `aria-label` (obrigatório) e, em `children`, o pé (um `ProgressLine`, por exemplo).

- Na lista de eventos do backoffice, os campeonatos em andamento: status `info` "Em andamento" e, com todas as mesas reportadas, `ready` "Pronta para fechar". O pé é `<ProgressLine label="Rodada 3 de 4" detail="5 de 8 mesas" value={5} max={8} />` e o link abre a rodada.
- O `aria-label` diz tudo o que o cartão mostra e para onde ele leva: "Liguinha Eternatus #24, Rodada 3 de 4, 5 de 8 mesas reportadas, em andamento. Abrir a rodada."
- Hover com borda `navy-800` e fundo `card-hover`; foco com o anel `ring`. A troca de cor respeita `motion-reduce`. Vem do `Card interactive`.
- Padding 20/24, `shadow-card`, nome em `h3` e meta em `ui` `ink-muted` com `tabular-nums`. Nome longo quebra a linha. Em cartão estreito (container query `@max-sm`: até 384px de conteúdo, uns 434px de cartão; a prancha corta em 420px de cartão), o status fica sempre abaixo do nome, para os cartões de uma grade ficarem alinhados; mais largo, ele fica ao lado do nome quando cabe.
- Nada clicável dentro dele: o cartão inteiro já é o link.
- A grade (até três por linha, mínimo de 220px) é da tela, não do cartão.
