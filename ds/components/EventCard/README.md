Cartão de evento da vitrine: data, status, nome, formato e ação.

**Você fornece:** `when` (eyebrow, "QUINTA · 19H30"), `title`, `meta` ("Standard · Suíço 4 · Bo3"), `status` + `statusTone`, e `children` para o rodapé (preço/vagas e a ação). Opcional: `cover`.

- Em lista vertical no celular, em grade de três no desktop.
- Rodapé: `R$ 25,00 · 18/24` à esquerda, `Button variant="link"` à direita.
- `cover`: a capa 5:2 no topo, um `<img>` que preenche o espaço. Com capa, o rodapé perde a divisória e leva um botão em `block`.
- Evento fechado: status `neutral` "Em breve" e ação "Avise-me".
- Nome longo quebra a linha dentro do cartão (vem do `CardTitle`).
