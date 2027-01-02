Aviso em linha, no par fundo/texto do status, sempre com palavra.

**Você fornece:** `tone`, `title`, o texto em `children`, e opcionalmente `icon` (traço da Lucide) e `action` (`Button variant="link"` ou `size="sm"`).

- `info` — confirmação, próximo passo, aviso do evento. Confirmação usa `info` com o ícone de check: não há tom de sucesso. O verde do sistema é o `ready` da `Badge`, só para o que está pronto para avançar.
- `warn` (`gold-soft`/`gold-deep`) — atenção: late reg, prazo apertado.
- `danger` — erro ou pendência que trava: falta reportar, evento que não salvou. Falha de envio no site e recusa do card da rodada ou da tabela de mesas vão no `FloatingAlert`. Tem `role="alert"`.
- `neutral` — nota sem urgência: evento fechado, regra da casa.
- Título em `body` peso 500, texto em `small`; a borda é o próprio tom a 20%.
