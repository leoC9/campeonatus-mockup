Lugar vazio dito com palavras: nenhum campeonato, nenhuma inscrição, standings ainda sem rodada.

**Você fornece:** `title`, e opcionalmente `description`, `icon` (traço da Lucide, 24px), a ação em `children` (`Button`) e `variant`.

- Título em `h3`, texto em `body` `ink-muted` até 420px.
- Ritmo, nas duas variantes: ícone → título 16px, título → descrição 8px, descrição → ação 20px. Sem ícone, o título abre o bloco.
- `variant="page"` (padrão): borda tracejada `control-border` sobre `card`, solto na página.
- `variant="inline"`: sem borda e sem fundo, dentro de um `Card`, abaixo da faixa de busca e filtros. Respiro de 48px em cima, 32px embaixo e 24px dos lados (com os 8px do pé do `Card`, 40px). Dentro de um `Card`, sempre `inline`: o tracejado ali vira um cartão dentro do outro.
- O título diz o que não há; a descrição, o próximo passo ("Crie o primeiro para abrir as inscrições.").
- Ação só quando a pessoa pode resolver dali. Na tabela pública, sem ação: "A primeira rodada ainda não começou."
- Ícone opcional e sem preenchimento; nunca ilustração.
