"use client"

import * as React from "react"
import { EllipsisVerticalIcon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

type ActionMenuItem = {
  /** Verbo no infinitivo: "Editar", "Dropar", "Limpar resultado". */
  label: string
  onSelect: () => void
  /** `danger` para o que tira algo do lugar. */
  tone?: "default" | "danger"
  /** Por que não dá agora. Preenchido, o item não age e mostra o motivo em um tooltip. */
  disabledReason?: string
}

// As ações secundárias de uma linha de tabela, atrás de um "⋮". O item
// bloqueado continua no teclado e no leitor de tela, com o motivo em tooltip.
// A ação roda depois de o menu fechar e o foco voltar ao "⋮": a janela que
// ela abrir devolve o foco para lá.
function ActionMenu({
  label,
  items,
  disabled = false,
}: {
  /** Nome acessível do "⋮": "Ações de rafa.nog", "Ações da mesa 3". */
  label: string
  items: ActionMenuItem[]
  disabled?: boolean
}) {
  const baseId = React.useId()
  const [open, setOpen] = React.useState(false)
  // O Radix foca o item no mouse e no teclado: o foco decide qual motivo aparece.
  const [explained, setExplained] = React.useState<number | null>(null)
  const trigger = React.useRef<HTMLButtonElement>(null)
  const chosen = React.useRef<ActionMenuItem | null>(null)

  function finish(event: Event) {
    const item = chosen.current
    chosen.current = null
    if (!item) return
    event.preventDefault()
    // Escolhido com o mouse, o contorno de foco não aparece no "⋮" nem na janela que abrir.
    const focusVisible = (event.currentTarget as HTMLElement).dataset.keyboard !== undefined
    trigger.current?.focus({ focusVisible } as FocusOptions)
    item.onSelect()
  }

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      {/* O gatilho é o botão do próprio Radix: no canvas do DS (React 18) o Button não repassa ref. */}
      <DropdownMenuTrigger
        ref={trigger}
        type="button"
        disabled={disabled}
        aria-label={label}
        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-navy-800/8 hover:text-navy-800 focus-visible:outline-2 focus-visible:outline-navy-800 disabled:pointer-events-none disabled:opacity-45 data-[state=open]:bg-navy-800/8 data-[state=open]:text-navy-800 md:size-8"
      >
        <EllipsisVerticalIcon aria-hidden className="size-4" />
      </DropdownMenuTrigger>
      <DropdownMenuContent data-slot="action-menu" onCloseAutoFocus={finish}>
        {items.map((item, i) => {
          const blocked = Boolean(item.disabledReason)
          const reasonId = `${baseId}-${i}`
          return (
            <DropdownMenuItem
              key={item.label}
              tone={item.tone}
              textValue={item.label}
              aria-disabled={blocked || undefined}
              aria-describedby={blocked ? reasonId : undefined}
              className={
                blocked
                  ? "relative cursor-not-allowed text-ink-muted data-highlighted:bg-transparent"
                  : undefined
              }
              onFocus={() => setExplained(blocked ? i : null)}
              onBlur={() => setExplained(null)}
              onSelect={(event) => {
                if (blocked) event.preventDefault()
                else chosen.current = item
              }}
            >
              <span>{item.label}</span>
              {blocked ? (
                <>
                  <span id={reasonId} hidden>
                    {item.disabledReason}
                  </span>
                  <Tooltip open={explained === i}>
                    <TooltipTrigger asChild>
                      <span aria-hidden className="pointer-events-none absolute inset-0" />
                    </TooltipTrigger>
                    {/* O Esc chega primeiro ao tooltip: sem isto, o menu só fecharia no segundo. */}
                    <TooltipContent side="left" onEscapeKeyDown={() => setOpen(false)}>
                      {item.disabledReason}
                    </TooltipContent>
                  </Tooltip>
                </>
              ) : null}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { ActionMenu, type ActionMenuItem }
