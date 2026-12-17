As ações secundárias de uma linha de tabela, atrás de um botão "⋮".

**Você fornece:** `label` (o nome acessível: "Ações de rafa.nog", "Ações da mesa 3") e `items` (`{label, onSelect, tone?, disabledReason?}`). Opcional: `disabled`.

- A ação principal da linha fica à vista: `Button variant="link"` ou a própria linha (`rowHref` do `DataTable`). No menu entra o resto.
- Itens no infinitivo, do mais usado ao mais raro. `tone="danger"` no que tira algo do lugar, sempre por último.
- Ação que não dá agora leva `disabledReason`: o item continua na lista e no teclado, com o motivo em `Tooltip`, no mouse e no foco. Ação que nunca vale naquela linha fica de fora.
- O que não volta abre um `ConfirmDialog` controlado (`open`/`onOpenChange`), fora do menu. O foco volta ao "⋮" quando ele fecha.
- Botão e itens de 44px no celular; no desktop, botão de 32px e itens de 40px. Enter ou Espaço abre, setas navegam, Esc fecha.
