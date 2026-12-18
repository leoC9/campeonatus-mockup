Confirmação que flutua no topo da tela e some sozinha em 8 segundos.

**Você fornece:** `<FloatingAlert />` uma vez no layout e, na hora de avisar, `notify({ title, text?, action? })`. Opcional: `className`, para a posição.

- Para todo sucesso que a tela seguinte não deixa claro: criar e voltar para a lista ("Evento criado"), duplicar, salvar o evento e cair no Hub ("Evento salvo"). Se a tela já mostra o resultado, sem aviso.
- **Erro nunca some sozinho:** fica no `Alert` em linha, como toda pendência. O lojista está atendendo no balcão e pode não estar olhando.
- **Só no backoffice.** No site, o jogador já tem a tela de confirmação da inscrição.
- **Revanche e segundo bye nunca vão aqui:** aparecem na prévia da rodada, antes de gravar.
- **Um por vez:** o novo troca o que está na tela e recomeça a contagem. Espera enquanto o mouse ou o foco está em cima. O X fecha, e Alt+T leva o foco até o aviso.
- `action` (`{ label, onClick }`) só quando o resultado não está à vista: "Ver na lista", com a linha fora do filtro.
- No desktop, o `text` fica em uma linha e corta com "…": ponha o nome do item, e não uma explicação.
- Por baixo é o `react-toastify` na versão sem estilo. Use `notify`, e não o `toast` da lib: `react-toastify` e `react-toastify/unstyled` não dividem a fila.
- A contagem é a animação `floating-alert-timer`, do `app/globals.css`. Sem ela, o aviso não some.
- Com a `Sidebar` fixa na lateral (o padrão, `sticky`), centraliza sozinho no conteúdo, expandida ou recolhida. Com a `Sidebar` em `static`, como numa vitrine, fica no centro da tela.
