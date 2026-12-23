"use client"

import * as React from "react"

import { Label } from "@/components/ui/label"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

// Rótulo comum do TextField e do NumberField. Com `help`, ganha um "?" ao lado
// que abre a dica num `Tooltip`. O "?" fica fora do <label>: clicar no rótulo
// não o aciona e ele não entra no nome acessível do campo.
// Com `required`, um "*" em `danger-ink` depois do texto. Ele vem do CSS, com
// texto alternativo vazio: o nome do campo continua só o rótulo, e quem avisa o
// leitor de tela é o `required` do próprio campo.
// Navegador sem suporte a esse texto alternativo (Safari antes do 17.4) fica com o
// "*" simples.
// Texto do "?" em `type-eyebrow` (11px, peso 500), o menor estilo da escala,
// sem o caixa-alta e o espaçamento de eyebrow. O `before:` amplia a área de
// clique para 32px sem mudar o desenho de 16px.
function FieldLabel({
  htmlFor,
  label,
  help,
  helpLabel,
  required,
}: {
  htmlFor: string
  label: string
  help?: string
  helpLabel?: string
  required?: boolean
}) {
  const text = (
    <Label
      htmlFor={htmlFor}
      className={
        required
          ? "after:-ml-1.25 after:text-danger-ink after:content-['*'] supports-[content:'*'/'']:after:content-['*'_/_'']"
          : undefined
      }
    >
      {label}
    </Label>
  )
  if (!help) return text

  return (
    <div data-slot="field-label" className="flex min-w-0 items-center gap-1">
      {text}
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
