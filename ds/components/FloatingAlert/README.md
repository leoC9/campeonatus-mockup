Confirmação que flutua no topo da tela e some sozinha em 8 segundos.

**Você fornece:** `<FloatingAlert />` uma vez no layout e, na hora de avisar, `notify({ title, text?, action? })`. Opcional: `className`, para a posição.

- Só para o que deu certo e volta para uma lista: "Evento criado", "Cópia criada como rascunho". Erro e pendência ficam no `Alert` em linha, que não some.
- Um por vez: o novo troca o que está na tela e recomeça a contagem. Espera enquanto o mouse ou o foco está em cima. O X fecha, e Alt+T leva o foco até o aviso.
- `action` (`{ label, onClick }`) só quando o resultado não está à vista: "Ver na lista", com a linha fora do filtro.
- No desktop, o `text` fica em uma linha e corta com "…": ponha o nome do item, e não uma explicação.
- Por baixo é o `react-toastify` na versão sem estilo. Use `notify`, e não o `toast` da lib: `react-toastify` e `react-toastify/unstyled` não dividem a fila.
- A contagem é a animação `floating-alert-timer`, do `app/globals.css`. Sem ela, o aviso não some.
- Com a `Sidebar` de 200px, `className="left-50"` centraliza no conteúdo.
