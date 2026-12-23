"use client"

import * as React from "react"
import { cn } from "cn"

import { Input } from "@/components/ui/input"

import { FieldLabel } from "./field-label"

// Campo de texto com label acima, como no formulário de inscrição por link.
// `hint` explica o porquê do campo ("Usado para o seu histórico na liga.");
// `error` entra no lugar do `hint`, com a borda e a mensagem em `danger`, ligadas
// ao campo. `required` põe um "*" no rótulo.
function TextField({
  label,
  help,
  helpLabel,
  hint,
  error,
  id,
  className,
  required,
  ...props
}: Omit<React.ComponentProps<"input">, "id"> & {
  label: string
  hint?: string
  /** "POPID com 7 dígitos." */
  error?: string
  /** Dica no "?" ao lado do rótulo, num `Tooltip`. Só no backoffice. */
  help?: string
  /** Nome do "?" para o leitor de tela. Padrão: "Ajuda sobre {label}". */
  helpLabel?: string
  id?: string
}) {
  const autoId = React.useId()
  const inputId = id ?? autoId
  const messageId = error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined

  return (
    <div className={cn("flex flex-col gap-1.5", className)}>
      <FieldLabel htmlFor={inputId} label={label} help={help} helpLabel={helpLabel} required={required} />
      <Input
        id={inputId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={messageId}
        {...props}
      />
      {error ? (
        <span id={messageId} className="type-small text-danger-ink">
          {error}
        </span>
      ) : hint ? (
        <span id={messageId} className="type-small text-ink-muted">
          {hint}
        </span>
      ) : null}
    </div>
  )
}

export { TextField }
