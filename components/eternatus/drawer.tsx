"use client"

import * as React from "react"
import { XIcon } from "lucide-react"
import { Dialog as DialogPrimitive } from "radix-ui"

import { useReturnFocus } from "@/components/ui/use-return-focus"

// Gaveta lateral do backoffice: abre pela direita, sobre a tela, para consultar
// ou mexer em algo sem sair dela. O topo fica parado e o conteúdo rola; a página
// atrás, não. Fecha no X, no Esc e clicando fora, sempre por `onOpenChange`.
// Menu, confirmação ou janela por cima fecham antes dela. Em z-45, fica abaixo
// deles e do `FloatingAlert`, todos em z-50.
function Drawer({
  title,
  description,
  trigger,
  triggerId,
  open,
  defaultOpen,
  onOpenChange,
  children,
}: {
  /** O que a gaveta mostra: "Inscritos". É o nome acessível dela. */
  title: string
  /** Uma linha de apoio: "Drop e late reg sem sair das mesas.". */
  description?: React.ReactNode
  /** O que abre a gaveta, normalmente um `Button`. Sem ele, use `open` e `onOpenChange`. */
  trigger?: React.ReactNode
  /** Id de quem abre a gaveta. Recebe o foco ao fechar se a página carregou com ela aberta. */
  triggerId?: string
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  children: React.ReactNode
}) {
  const body = React.useRef<HTMLDivElement>(null)
  const returnFocus = useReturnFocus({ fallbackId: triggerId })
  const keepOpen = React.useRef(false)

  // O clique que fecha um menu, ou no `FloatingAlert`, não fecha a gaveta. O Radix só
  // avisa no fim do clique, com o menu e o aviso já fora da tela: a conta é no começo.
  React.useEffect(() => {
    function check({ target }: PointerEvent) {
      keepOpen.current =
        document.querySelector("[role=menu][data-state=open]") !== null ||
        (target instanceof Element && target.closest("[data-slot=floating-alert]") !== null)
    }
    document.addEventListener("pointerdown", check, true)
    return () => document.removeEventListener("pointerdown", check, true)
  }, [])

  // Com o foco no topo, onde ele entra, as teclas de rolagem movem o conteúdo: uma
  // gaveta só com texto não tem onde pôr o foco lá dentro.
  function scrollBody(event: React.KeyboardEvent<HTMLElement>) {
    const { target, currentTarget, key } = event
    if (!body.current || event.ctrlKey || event.metaKey || event.altKey || event.shiftKey) return
    const onTop =
      target === currentTarget ||
      (target instanceof Element && target.closest("[data-slot=drawer-header]") !== null)
    const { clientHeight, scrollHeight } = body.current
    const steps: Record<string, number> = {
      ArrowDown: 40,
      ArrowUp: -40,
      PageDown: clientHeight * 0.9,
      PageUp: -clientHeight * 0.9,
      End: scrollHeight,
      Home: -scrollHeight,
    }
    const top = steps[key]
    if (!onTop || top === undefined) return
    event.preventDefault()
    body.current.scrollBy({ top })
  }

  return (
    <DialogPrimitive.Root open={open} defaultOpen={defaultOpen} onOpenChange={onOpenChange}>
      {trigger ? <DialogPrimitive.Trigger asChild>{trigger}</DialogPrimitive.Trigger> : null}
      <DialogPrimitive.Portal>
        <DialogPrimitive.Overlay
          data-slot="drawer-overlay"
          className="fixed inset-0 z-45 bg-navy-950/22 motion-safe:data-[state=open]:animate-in data-[state=open]:duration-200 data-[state=open]:fade-in-0"
        />
        <DialogPrimitive.Content
          data-slot="drawer"
          {...returnFocus}
          onPointerDownOutside={(event) => {
            if (keepOpen.current) event.preventDefault()
          }}
          onKeyDown={scrollBody}
          className="fixed inset-y-0 right-0 z-45 flex w-full max-w-[520px] flex-col border-l border-line bg-card text-ink shadow-panel outline-none motion-safe:data-[state=open]:animate-in data-[state=open]:duration-260 data-[state=open]:ease-out data-[state=open]:slide-in-from-right"
        >
          <div
            data-slot="drawer-header"
            className="flex shrink-0 items-start justify-between gap-4 border-b border-line pt-5 pr-5 pb-4 pl-6"
          >
            <div className="flex min-w-0 flex-col gap-1">
              <DialogPrimitive.Title
                data-slot="drawer-title"
                className="m-0 type-h3 wrap-anywhere text-balance"
              >
                {title}
              </DialogPrimitive.Title>
              {description ? (
                <DialogPrimitive.Description
                  data-slot="drawer-description"
                  className="m-0 type-small wrap-anywhere text-pretty text-ink-muted"
                >
                  {description}
                </DialogPrimitive.Description>
              ) : null}
            </div>
            <DialogPrimitive.Close
              data-slot="drawer-close"
              // Aberta com o mouse, o X recebe o foco sem contorno; a primeira tecla o mostra.
              className="-mt-1.5 -mr-1 inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-neutral-soft hover:text-ink focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy-800 in-data-pointer:outline-none md:size-9 [&_svg]:size-4.5 [&_svg]:stroke-[1.5]"
            >
              <XIcon aria-hidden />
              <span className="sr-only">Fechar</span>
            </DialogPrimitive.Close>
          </div>
          <div
            ref={body}
            data-slot="drawer-body"
            className="flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto overscroll-contain px-6 pt-5 pb-6"
          >
            {children}
          </div>
        </DialogPrimitive.Content>
      </DialogPrimitive.Portal>
    </DialogPrimitive.Root>
  )
}

export { Drawer }
