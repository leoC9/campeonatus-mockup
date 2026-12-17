"use client"

import * as React from "react"
import { cn } from "cn"
import { Tooltip as TooltipPrimitive } from "radix-ui"

// Dica curta ao passar o mouse ou focar: `navy-800` com texto `on-navy` em
// caption 12. Nunca guarda informação que não esteja em outro lugar.
function TooltipProvider({
  delayDuration = 300,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Provider>) {
  return (
    <TooltipPrimitive.Provider
      data-slot="tooltip-provider"
      delayDuration={delayDuration}
      {...props}
    />
  )
}

function Tooltip({
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Root>) {
  return (
    <TooltipProvider>
      <TooltipPrimitive.Root data-slot="tooltip" {...props} />
    </TooltipProvider>
  )
}

// Ao fechar uma janela, o foco volta ao botão que a abriu: com o mouse, a dica
// não reabre. O foco só a abre para quem usa o teclado.
function TooltipTrigger({
  className,
  onFocus,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Trigger>) {
  return (
    <TooltipPrimitive.Trigger
      data-slot="tooltip-trigger"
      className={cn(
        "rounded-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800",
        className
      )}
      onFocus={(event) => {
        onFocus?.(event)
        if (!event.currentTarget.matches(":focus-visible")) event.preventDefault()
      }}
      {...props}
    />
  )
}

function TooltipContent({
  className,
  sideOffset = 6,
  children,
  ...props
}: React.ComponentProps<typeof TooltipPrimitive.Content>) {
  return (
    <TooltipPrimitive.Portal>
      <TooltipPrimitive.Content
        data-slot="tooltip-content"
        sideOffset={sideOffset}
        className={cn(
          "z-50 max-w-[min(260px,var(--radix-tooltip-content-available-width))] rounded-md bg-navy-800 px-2.5 py-1.5 type-caption text-balance text-on-navy shadow-panel",
          className
        )}
        {...props}
      >
        {children}
        <TooltipPrimitive.Arrow className="fill-navy-800" width={10} height={5} />
      </TooltipPrimitive.Content>
    </TooltipPrimitive.Portal>
  )
}

export { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger }
