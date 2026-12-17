"use client"

import * as React from "react"
import { cn } from "cn"
import { DropdownMenu as DropdownMenuPrimitive } from "radix-ui"

import { keyboardOutline, keyboardOutlineItem } from "./keyboard-outline"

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
  return (
    <DropdownMenuPrimitive.Portal>
      <DropdownMenuPrimitive.Content
        data-slot="dropdown-menu-content"
        align={align}
        sideOffset={sideOffset}
        collisionPadding={16}
        onKeyDown={(event) => {
          keyboardOutline.onKeyDown(event)
          onKeyDown?.(event)
        }}
        onKeyUp={(event) => {
          keyboardOutline.onKeyUp(event)
          onKeyUp?.(event)
        }}
        onPointerMove={(event) => {
          keyboardOutline.onPointerMove(event)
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
        "flex min-h-11 cursor-pointer flex-col justify-center rounded-sm px-3 py-2 type-ui font-medium select-none data-disabled:pointer-events-none data-disabled:opacity-45 md:min-h-10",
        keyboardOutlineItem,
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
