"use client"

import * as React from "react"
import { EllipsisIcon } from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

type ActionMenuItem = {
  /** Verbo no infinitivo: "Editar", "Dropar", "Limpar resultado". */
  label: string
  onSelect: () => void
  /** `danger` para o que tira algo do lugar. */
  tone?: "default" | "danger"
  /** Por que não dá agora. Preenchido, o item não age e mostra o motivo embaixo. */
  disabledReason?: string
}

// As ações secundárias de uma linha de tabela, atrás de um "⋯". O item
// bloqueado continua no teclado e no leitor de tela, com o motivo.
// A ação roda depois de o menu fechar e o foco voltar ao "⋯": a janela que
// ela abrir devolve o foco para lá.
function ActionMenu({
  label,
  items,
  disabled = false,
}: {
  /** Nome acessível do "⋯": "Ações de rafa.nog", "Ações da mesa 3". */
  label: string
  items: ActionMenuItem[]
  disabled?: boolean
}) {
  const baseId = React.useId()
  const trigger = React.useRef<HTMLButtonElement>(null)
  const chosen = React.useRef<ActionMenuItem | null>(null)

  function finish(event: Event) {
    const item = chosen.current
    chosen.current = null
    if (!item) return
    event.preventDefault()
    trigger.current?.focus()
    item.onSelect()
  }

  return (
    <DropdownMenu>
      {/* O gatilho é o botão do próprio Radix: no canvas do DS (React 18) o Button não repassa ref. */}
      <DropdownMenuTrigger
        ref={trigger}
        type="button"
        disabled={disabled}
        aria-label={label}
        className="inline-flex size-11 shrink-0 cursor-pointer items-center justify-center rounded-md text-ink-muted transition-colors hover:bg-neutral-soft hover:text-ink focus-visible:outline-2 focus-visible:outline-navy-800 disabled:pointer-events-none disabled:opacity-45 data-[state=open]:bg-neutral-soft data-[state=open]:text-ink"
      >
        <EllipsisIcon aria-hidden className="size-5" />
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
              className={blocked ? "cursor-default text-ink-muted" : undefined}
              onSelect={(event) => {
                if (blocked) event.preventDefault()
                else chosen.current = item
              }}
            >
              <span>{item.label}</span>
              {blocked ? (
                <span id={reasonId} className="type-caption font-normal text-pretty text-ink-muted">
                  {item.disabledReason}
                </span>
              ) : null}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export { ActionMenu, type ActionMenuItem }
