import type * as React from "react"

// O Radix foca o item de um menu também no mouse, e o `:focus-visible` não
// separa os dois. O contorno segue a última entrada: tecla mostra, mouse
// esconde. No conteúdo, com `group/menu`; no item, `keyboardOutlineItem`.
const show = (event: React.KeyboardEvent<HTMLElement>) => {
  event.currentTarget.dataset.keyboard = ""
}

const keyboardOutline = {
  onKeyDown: show,
  // Aberto por Enter, o menu só recebe a soltura da tecla.
  onKeyUp: show,
  onPointerMove: (event: React.PointerEvent<HTMLElement>) => {
    delete event.currentTarget.dataset.keyboard
  },
}

const keyboardOutlineItem =
  "outline-none group-data-keyboard/menu:focus:outline-2 group-data-keyboard/menu:focus:-outline-offset-2 group-data-keyboard/menu:focus:outline-navy-800 group-data-keyboard/menu:focus:outline-solid"

export { keyboardOutline, keyboardOutlineItem }
