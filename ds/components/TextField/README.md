Campo de texto com label acima, como no formulário de inscrição por link.

**Você fornece:** `label`, `value`/`defaultValue`, `onChange`, e opcionalmente `hint`, `error`, `placeholder`, `type`, `id`, `required`, `help`, `helpLabel`.

- Label em `small` `ink-muted`. Com `required`, um "*" em `danger-ink` depois do texto. Marque todo campo que a pessoa precisa preencher, no site e no backoffice; opcional não leva "*" nem "(opcional)".
- O "*" é só visual: o leitor de tela ouve "obrigatório" pelo `required` do campo, e o nome acessível continua só o rótulo. Use `noValidate` no `<form>`, para o erro sair no campo, e não no balão do navegador.
- `hint` explica o porquê do campo ("Usado para o seu histórico na liga.").
- `error` entra no lugar do `hint`, na mesma linha; sem erro, o `hint` volta. Põe a borda do campo em `danger-ink` e a mensagem abaixo, em `small` `danger-ink`, ligada ao campo por `aria-invalid` e `aria-describedby`. A mensagem diz o que fazer ("POPID com 7 dígitos.").
- Formulários públicos pedem no máximo três campos: nome, nickname, POPID.

**Ajuda no rótulo (`help`)** — igual no `NumberField`.

- `help` é o texto da dica: um "?" de 16px aparece ao lado do rótulo e abre um `Tooltip` no hover e no foco do teclado. Sem `help`, nada muda.
- Use quando o campo tem uma regra que o lojista precisa às vezes, mas que ocupa espaço demais no `hint` (padrão do timer por partida, bye com número ímpar). O que a pessoa precisa para preencher fica no `hint`.
- Só no backoffice, que é desktop: no celular o tooltip não abre. Por isso o "?" tem 16px, abaixo dos 44px das telas públicas; a área de clique vai a 32px sem mudar o desenho.
- O "?" é um `button` fora do `<label>`: clicar no rótulo foca o campo, e o nome acessível do campo continua só o rótulo.
- O nome do "?" para o leitor de tela é "Ajuda sobre {label}". Quando o rótulo tem unidade ou não lê bem assim, passe `helpLabel` ("Ajuda sobre o timer da rodada").
- Desenho: círculo com borda `control-border`, `ink-muted`, texto em `type-eyebrow` (11px, peso 500) sem caixa-alta, o menor estilo da escala; `navy-800` no hover e no foco.
