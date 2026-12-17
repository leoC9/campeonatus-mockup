"use client"

import * as React from "react"
import { cn } from "cn"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"

// Menu suspenso: lista `card` com radius-md e shadow-panel (é o que flutua),
// aberta por um botão. Não modal: a tela atrás continua rolando.
function DropdownMenu({
  modal = false,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Root>) {
  return <DropdownMenuPrimitive.Root modal={modal} {...props} />
}

function DropdownMenuTrigger({
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Trigger>) {
  return <DropdownMenuPrimitive.Trigger data-slot="dropdown-menu-trigger" {...props} />
}

function DropdownMenuContent({
  className,
  align = "end",
  sideOffset = 4,
  onKeyDown,
  onKeyUp,
  onPointerMove,
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Content>) {
  // O Radix foca o item também no mouse, e o `:focus-visible` não separa os dois.
  // O contorno segue a última entrada: tecla mostra, mouse esconde.
  const keyboard = (event: React.KeyboardEvent<HTMLDivElement>) => {
    event.currentTarget.dataset.keyboard = ""
  }

  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        align={align}
        sideOffset={sideOffset}
        collisionPadding={16}
        onKeyDown={(event) => {
          keyboard(event)
          onKeyDown?.(event)
        }}
        // O menu aberto por Enter só recebe a soltura da tecla.
        onKeyUp={(event) => {
          keyboard(event)
          onKeyUp?.(event)
        }}
        onPointerMove={(event) => {
          delete event.currentTarget.dataset.keyboard
          onPointerMove?.(event)
        }}
        className={cn(
          "group/menu z-50 flex max-h-(--radix-dropdown-menu-content-available-height) max-w-[280px] min-w-[200px] flex-col overflow-y-auto rounded-md border border-line bg-card p-1 text-ink shadow-panel outline-none",
          className
        )}
        {...props}
      />
    </DropdownMenuPrimitive.Portal>
  )
}

// `tone="danger"` para o que tira algo do lugar (remover, dropar).
function DropdownMenuItem({
  className,
  tone = "default",
  ...props
}: React.ComponentProps<typeof DropdownMenuPrimitive.Item> & {
  tone?: "default" | "danger"
}) {
  return (
    <DropdownMenuPrimitive.Item
      data-slot="dropdown-menu-item"
      data-tone={tone}
      className={cn(
        "flex min-h-11 cursor-pointer flex-col justify-center rounded-sm px-3 py-2 type-ui font-medium outline-none select-none group-data-keyboard/menu:focus:outline-2 group-data-keyboard/menu:focus:-outline-offset-2 group-data-keyboard/menu:focus:outline-navy-800 group-data-keyboard/menu:focus:outline-solid data-disabled:pointer-events-none data-disabled:opacity-45 md:min-h-10",
        tone === "danger"
          ? "text-danger-ink data-highlighted:bg-danger-soft"
          : "text-ink data-highlighted:bg-info-soft/45",
        className
      )}
      {...props}
    />
  )
}

export { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger }
