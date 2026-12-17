import * as React from "react"

type AutoFocusHandlers = {
  onOpenAutoFocus?: (event: Event) => void
  onCloseAutoFocus?: (event: Event) => void
}

// O Radix só devolve o foco ao próprio Trigger. Uma janela controlada, sem
// Trigger, deixaria o foco perdido no body: aqui ela guarda quem estava com o
// foco ao abrir e devolve ao fechar. O handler de quem usa vem antes e pode
// assumir com `preventDefault`.
function useReturnFocus({ onOpenAutoFocus, onCloseAutoFocus }: AutoFocusHandlers) {
  const opener = React.useRef<Element | null>(null)

  return {
    onOpenAutoFocus(event: Event) {
      opener.current = document.activeElement
      onOpenAutoFocus?.(event)
    },
    onCloseAutoFocus(event: Event) {
      onCloseAutoFocus?.(event)
      const element = opener.current
      if (event.defaultPrevented || !(element instanceof HTMLElement)) return
      if (element === document.body || !element.isConnected) return
      event.preventDefault()
      element.focus()
    },
  }
}

export { useReturnFocus }
