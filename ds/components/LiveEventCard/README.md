Card ao vivo do site público: o campeonato em andamento num evento publicado, com "Ao vivo agora", a rodada, a barra das mesas reportadas e o link "Ver evento".

**Você fornece:** `title` ("Liguinha Eternatus #24"), `meta` ("Standard · Bo3 · 17 jogadores"), `round` ("Rodada 3 de 4"), `progress` (`{ reported: 5, tables: 8 }`), `href` (o detalhe do evento) e, se precisar, `active`, `linkLabel` (padrão "Ver evento") e `label` (padrão "Ao vivo agora").

- Só um card na Home: o campeonato que começou primeiro entre os que estão no ar. Os outros aparecem na Agenda (ADR 0018 do app).
- O app liga o card com `active` quando há campeonato em andamento num evento publicado. Com `active={false}` ele não renderiza nada: sem campeonato no ar, a Home não mostra card nem espaço vazio.
- Antes de parear a primeira rodada, `progress` fica `null` (ou ausente) e a barra e a linha das mesas somem. Sem `round`, o cabeçalho mostra só o rótulo.
- "Ver evento" leva ao detalhe do evento em andamento. É o único link do card: o resto do cartão não é clicável. Sublinha no hover; foco com anel `navy-800` por dentro do cartão.
- Tom `ready` (`ready-soft`/`ready-ink`), que aqui vale para "ao vivo". O ponto de 8px é parado: nada pisca nem pulsa.
- Borda superior de 2px em `ready-ink`, `radius-lg`, `shadow-card`. Nome em `h3`, meta em `ui` `ink-muted`, barra de 4px do `Progress` (trilho `neutral-soft`, preenchimento `navy-600`) com nome "Mesas reportadas, Rodada 3 de 4" e valor "5 de 8 mesas reportadas".
- Largura e posição na Home são da tela, não do card.
