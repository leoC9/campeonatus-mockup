Aviso que flutua no topo da tela: a confirmação some sozinha em 8 segundos, o erro fica até a pessoa fechar.

**Você fornece:** `<FloatingAlert />` uma vez no layout e, na hora de avisar, `notify({ title, text?, action?, tone? })`. Para tirar o aviso, `dismissNotice()`; para tirar só aquele, e nunca um mais novo, a função que o `notify` devolve. Opcional: `className`, para a posição.

- **Sucesso, só no backoffice:** para todo sucesso que a tela seguinte não deixa claro: criar e voltar para a lista ("Evento criado"), duplicar, salvar o evento e cair no Hub ("Evento salvo"). Se a tela já mostra o resultado, sem aviso.
- **Erro, no site:** `tone: "danger"`, só para a falha de envio de um formulário (as vagas acabaram, sem internet). Fica até a pessoa fechar ou reenviar: ao reenviar, a tela chama `dismissNotice()`. O layout continua montado quando a página muda, então o formulário chama também ao desmontar.
- **Erro, na tela do campeonato:** `tone: "danger"` para as recusas do card da rodada e da tabela de mesas. Fica até o lojista fechar, tentar de novo, a situação mudar ou sair da página. No modal da mesa, o erro continua dentro dele.
- **No resto do backoffice, erro continua no `Alert` em linha**, como toda pendência. O lojista está atendendo no balcão e pode não estar olhando.
- **Erro de campo continua no campo**, no site e no backoffice.
- No site, sucesso não vai aqui: o jogador já tem a tela de confirmação da inscrição.
- **Revanche e segundo bye nunca vão aqui:** aparecem na prévia da rodada, antes de gravar.
- **Um por vez:** o novo troca o que está na tela e recomeça a contagem. O sucesso espera enquanto o mouse ou o foco está em cima. O X fecha, e Alt+T leva o foco até o aviso.
- `action` (`{ label, onClick }`) só quando o resultado não está à vista: "Ver na lista", com a linha fora do filtro.
- No desktop, o `text` do sucesso fica em uma linha e corta com "…": ponha o nome do item, e não uma explicação. O do erro quebra linha: diga o que fazer.
- Por baixo é o `react-toastify` na versão sem estilo. Use `notify`, e não o `toast` da lib: `react-toastify` e `react-toastify/unstyled` não dividem a fila.
- A contagem é a animação `floating-alert-timer`, do `app/globals.css`. Sem ela, o aviso não some: é assim que o erro fica.
- Com a `Sidebar` fixa na lateral (o padrão, `sticky`), centraliza sozinho no conteúdo, expandida ou recolhida. Com a `Sidebar` em `static`, como numa vitrine, fica no centro da tela.
