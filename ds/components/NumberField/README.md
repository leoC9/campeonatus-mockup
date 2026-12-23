Número pequeno com botões − e + (vagas, rodadas, mesas), no lugar de digitar.

**Você fornece:** `label`, `value`+`onChange` (ou `defaultValue`), `min`, `max`, `step`, e opcionalmente `hint`, `error`, `disabled`, `help`, `helpLabel`.

- Botões de 44px nas pontas e o campo no meio, encostados num grupo com borda `control-border`; números tabulares.
- Teclado numérico no celular (`inputMode="numeric"`); setas para cima/baixo mudam o valor; o valor nunca sai de `min`…`max`.
- Botão fica desabilitado no limite. Diga o limite no `hint` ("Até 32 jogadores.").
- `error` entra no lugar do `hint` e deixa a borda e a mensagem em `danger`, ligadas ao campo por `aria-describedby`.
- Sem "*": o campo sempre tem um valor.
- `help` põe um "?" ao lado do rótulo com a dica num `Tooltip` (veja o `TextField`). Use quando a regra do campo não cabe no `hint`, como o padrão do timer por partida.
