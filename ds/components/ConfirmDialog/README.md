O padrão de confirmação do produto: toda ação que não volta, ou que outras pessoas veem na hora, passa por esta janela.

**Você fornece:** `trigger` (um `Button`), `action` (verbo no infinitivo mais o objeto: "dropar rafa.nog da Liguinha #24"), `consequence`, `confirmLabel` (repete o verbo: "Dropar jogador") e `onConfirm`. No lugar de `action`, `title` com a pergunta curta inteira. Opcionais: `tone`, `cancelLabel` ("Cancelar"), `open`/`onOpenChange`, `defaultOpen`.

- **Título em pergunta:** "Tem certeza que quer <action>?". Use `title` só quando o objeto é um nome longo e a pergunta não cabe em uma ou duas linhas: "Excluir Liguinha Eternatus #26?".
- **Descrição é a consequência real:** o que some, o que fica, se dá para desfazer. Nunca "Esta ação não pode ser desfeita" sozinho.
- **Confirmar repete o verbo** ("Dropar jogador", "Excluir campeonato", "Encerrar rodada") preenchido em `danger-ink`. `tone="default"` troca para o botão `primary`, no que não tira nada do lugar ("Publicar"). Cancelar em `secondary`, à esquerda no desktop e embaixo no celular.
- Monta o `AlertDialog`: não fecha ao clicar fora, sem X, foco inicial em Cancelar. Ao fechar, o foco volta para quem abriu, com ou sem `trigger`. Se a linha de quem abriu saiu da tabela, vai para a tabela; se a lista recarrega depois de a janela fechar, a tela move o foco.
- Use para drop, exclusão, encerrar rodada, fechar inscrições, zerar o relógio. Para formulário em janela (editar inscrição, ajustar o tempo), use `Dialog`; o título vira o verbo no infinitivo mais o objeto ("Ajustar o tempo da rodada").
