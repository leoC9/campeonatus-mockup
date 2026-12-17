As ações secundárias de uma linha de tabela, atrás de um botão "⋯".

**Você fornece:** `label` (o nome acessível: "Ações de rafa.nog", "Ações da mesa 3") e `items` (`{label, onSelect, tone?, disabledReason?}`). Opcional: `disabled`.

- A ação principal da linha fica à vista, em `Button variant="link"`; no menu entra o resto.
- Itens no infinitivo, do mais usado ao mais raro. `tone="danger"` no que tira algo do lugar, sempre por último.
- Ação que não dá agora leva `disabledReason`: o item continua na lista e no teclado, com o motivo embaixo. Ação que nunca vale naquela linha fica de fora.
- O que não volta abre um `ConfirmDialog` controlado (`open`/`onOpenChange`), fora do menu. O foco volta ao "⋯" quando ele fecha.
- Botão de 44px; itens de 44px no celular e 40px no desktop. Enter ou Espaço abre, setas navegam, Esc fecha.
