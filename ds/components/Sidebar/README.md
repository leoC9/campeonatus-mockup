Navegação lateral do backoffice, em navy: o menu, os campeonatos ao vivo, o site da loja e a conta.

**Você fornece:** `items` (`{label, href, icon, current}`), `account` (`{name, role, href?, current?}`) e, se houver, `live` (`{id, name, edition?, round, status, href, current?}`), `siteHref`, `onSignOut` e `subtitle` ("Eternatus TCG").

- 252px expandida, 64px recolhida, altura da janela, presa no topo. O conteúdo ao lado fica em `cream`.
- Recolhe pelo botão do topo ou por Ctrl+B (⌘+B no Mac). Recolhida, a marca vira o botão de expandir. Em campo de texto editável, o atalho continua sendo negrito.
- **A escolha vale para todas as telas.** Ela vai para o cookie `SIDEBAR_COOKIE` (`sidebar_recolhida`, um ano). No app, o layout do backoffice lê o cookie no servidor com `isSidebarCollapsed` e passa em `defaultCollapsed`, para a tela já abrir na largura certa, sem pular. Sem cookie, abre expandida.
- Ícones, pontos e avatar ficam no mesmo eixo nos dois estados: ao recolher, só a largura muda e o texto some.
- Recolhida, cada item mostra uma dica à direita com o nome. Os campeonatos ao vivo mostram a dica também expandida, porque o nome pode estar cortado.
- O item atual não tem fundo: fica em `on-navy`, peso 500, com o traço do ícone mais grosso. O hover só clareia o texto e engrossa o traço.
- **Ao vivo:** campeonatos com rodada em jogo, na ordem em que você passar. Sem nenhum, a seção some. O ponto é azul (`on-navy-info`) com a rodada em andamento e verde (`on-navy-ready`) quando a rodada está pronta para fechar ou fechada, esperando o lojista. O status também vai por escrito para o leitor de tela e na dica: a cor nunca é o único sinal. O nome corta com "…" antes do número da edição, que nunca some.
- Ícones da Lucide em 16px, traço 1.5. Um item por área do backoffice; na Entrega 1, só Eventos.
- Recolhida, a dica do perfil é "Admin Eternatus · Meu perfil" quando ele tem `href`, e o papel quando não tem.
- O Sair é um botão só com ícone ao lado do perfil, com a dica "Sair da conta". No app, `onSignOut` chama a server action de saída.
- Só desktop: o backoffice não tem versão de celular.
