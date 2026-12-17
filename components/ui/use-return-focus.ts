import * as React from "react"

type AutoFocusHandlers = {
  onOpenAutoFocus?: (event: Event) => void
  onCloseAutoFocus?: (event: Event) => void
}

// A última entrada foi o teclado? O foco inicial de uma janela é dado por script,
// e aí o `:focus-visible` mostra o contorno até para quem abriu com o mouse.
let keyboard = false
if (typeof window !== "undefined") {
  window.addEventListener("keydown", () => (keyboard = true), true)
  window.addEventListener("pointerdown", () => (keyboard = false), true)
}

// O Radix só devolve o foco ao próprio Trigger. Uma janela controlada, sem
// Trigger, deixaria o foco perdido no body: aqui ela guarda quem estava com o
// foco ao abrir e devolve ao fechar. Se a linha de quem abriu foi excluída, o
// foco vai para a tabela dela. O handler de quem usa vem antes e pode
// assumir com `preventDefault`.
function useReturnFocus({ onOpenAutoFocus, onCloseAutoFocus }: AutoFocusHandlers) {
  const opener = React.useRef<Element | null>(null)
  const table = React.useRef<HTMLTableElement | null>(null)

  return {
    onOpenAutoFocus(event: Event) {
      opener.current = document.activeElement
      table.current = opener.current?.closest("table") ?? null
      const content = event.currentTarget
      if (!keyboard && content instanceof HTMLElement) {
        content.dataset.pointer = ""
        content.addEventListener("keydown", () => delete content.dataset.pointer, { once: true })
      }
      onOpenAutoFocus?.(event)
    },
    onCloseAutoFocus(event: Event) {
      onCloseAutoFocus?.(event)
      const element = opener.current
      if (event.defaultPrevented || !(element instanceof HTMLElement)) return
      if (element === document.body) return
      if (element.isConnected) {
        event.preventDefault()
        element.focus()
      } else if (table.current?.isConnected) {
        event.preventDefault()
        table.current.tabIndex = -1
        table.current.focus()
      }
    },
  }
}

export { useReturnFocus }
