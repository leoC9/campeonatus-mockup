"use client"

import * as React from "react"

import { Label } from "@/components/ui/label"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Rótulo comum do TextField e do NumberField. Com `help`, ganha um "?" ao lado
// que abre a dica num `Tooltip`. O "?" fica fora do <label>: clicar no rótulo
// não o aciona e ele não entra no nome acessível do campo.
// Texto do "?" em `type-eyebrow` (11px, peso 500), o menor estilo da escala,
// sem o caixa-alta e o espaçamento de eyebrow. O `before:` amplia a área de
// clique para 32px sem mudar o desenho de 16px.
function FieldLabel({
  htmlFor,
  label,
  help,
  helpLabel,
}: {
  htmlFor: string
  label: string
  help?: string
  helpLabel?: string
}) {
  if (!help) return <Label htmlFor={htmlFor}>{label}</Label>

  return (
    <div data-slot="field-label" className="flex min-w-0 items-center gap-1">
      <Label htmlFor={htmlFor}>{label}</Label>
      <Tooltip>
        <TooltipTrigger
          type="button"
          aria-label={helpLabel ?? `Ajuda sobre ${label}`}
          className="relative inline-flex size-4 shrink-0 cursor-help items-center justify-center rounded-pill border border-control-border bg-transparent type-eyebrow leading-none tracking-normal normal-case text-ink-muted transition-colors before:absolute before:-inset-2 before:content-[''] hover:border-navy-800 hover:text-navy-800 focus-visible:border-navy-800 focus-visible:text-navy-800 motion-reduce:transition-none"
        >
          ?
        </TooltipTrigger>
        <TooltipContent>{help}</TooltipContent>
      </Tooltip>
    </div>
  )
}

export { FieldLabel }
