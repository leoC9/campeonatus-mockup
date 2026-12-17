Confirmação que flutua no topo da tela e some sozinha em 8 segundos.

**Você fornece:** `notice` (`{ title, text?, action? }` ou `null`) e `onClose`. Opcional: `className`, para a posição.

- Só para o que deu certo e volta para uma lista: "Evento criado", "Cópia criada como rascunho". Erro e pendência ficam no `Alert` em linha, que não some.
- Espera enquanto o mouse ou o foco está em cima; ao sair, a contagem recomeça.
- Guarde o `notice` em estado. Cada objeto novo troca o aviso e recomeça a contagem.
- Uma ação, em `Button variant="link" size="sm"`. "Fechar" já vem. A ação que resolve o aviso chama o mesmo `onClose` da tela.
- Deixe o componente montado o tempo todo, mesmo com `notice={null}`: o leitor de tela só anuncia numa região que já existia.
- Com a `Sidebar` de 200px, `className="left-50"` centraliza no conteúdo.
