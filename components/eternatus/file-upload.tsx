"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

import { FileDropArea } from "./file-drop-area"
import { fileRules } from "./file-rules"

// Imagem do evento ou logo da loja: área de soltar ou clicar, preview do
// arquivo escolhido, "Trocar" e "Remover". A restrição (tipos e tamanho)
// fica escrita; o erro aparece abaixo, em `danger`.
function FileUpload({
  label = "Imagem",
  accept = "image/png,image/jpeg",
  maxSizeMb = 2,
  src,
  fileName,
  error,
  id,
  onChange,
  className,
}: {
  label?: string
  /** Tipos aceitos, como no atributo `accept` do input. */
  accept?: string
  /** Tamanho máximo em MB; acima disso o componente avisa e não troca. */
  maxSizeMb?: number
  /** Imagem já salva, para a tela de edição. */
  src?: string
  /** Nome do arquivo já salvo, mostrado sob o preview. */
  fileName?: string
  /** Mensagem de erro vinda de fora (upload recusado pelo servidor). */
  error?: string
  id?: string
  /** `null` quando a pessoa remove a imagem. */
  onChange?: (file: File | null) => void
  className?: string
}) {
  const autoId = React.useId()
  const inputId = id ?? autoId
  const inputRef = React.useRef<HTMLInputElement>(null)
  const [file, setFile] = React.useState<File | null>(null)
  const [localError, setLocalError] = React.useState<string>()
  const [removed, setRemoved] = React.useState(false)

  const objectUrl = React.useMemo(
    () => (file ? URL.createObjectURL(file) : undefined),
    [file]
  )
  React.useEffect(
    () => () => {
      if (objectUrl) URL.revokeObjectURL(objectUrl)
    },
    [objectUrl]
  )

  const { check, restriction } = fileRules(accept, maxSizeMb)
  const message = error ?? localError
  const messageId = message ? `${inputId}-error` : undefined
  const restrictionId = `${inputId}-restriction`
  const shown = removed ? undefined : (objectUrl ?? src)

  function pick(next: File | undefined) {
    if (!next) return
    const problem = check(next)
    if (problem === "type") {
      setLocalError(`Arquivo em ${next.type || "formato desconhecido"}. Envie ${restriction}.`)
      return
    }
    if (problem === "size") {
      setLocalError(`Arquivo com ${(next.size / 1024 / 1024).toFixed(1).replace(".", ",")} MB. O limite é ${maxSizeMb} MB.`)
      return
    }
    setLocalError(undefined)
    setRemoved(false)
    setFile(next)
    onChange?.(next)
  }

  function remove() {
    setFile(null)
    setRemoved(true)
    setLocalError(undefined)
    if (inputRef.current) inputRef.current.value = ""
    onChange?.(null)
  }

  return (
    <div data-slot="file-upload" className={cn("flex flex-col gap-1.5", className)}>
      <Label htmlFor={inputId}>{label}</Label>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        className="peer sr-only"
        // Com imagem, o foco vai para "Trocar"; o input só recebe o arquivo.
        tabIndex={shown ? -1 : 0}
        aria-invalid={message ? true : undefined}
        aria-describedby={[restrictionId, messageId].filter(Boolean).join(" ")}
        onChange={(e) => pick(e.target.files?.[0])}
      />
      {shown ? (
        <div
          className={cn(
            "flex flex-col gap-3 rounded-lg border bg-card p-4",
            message ? "border-danger-ink" : "border-line"
          )}
        >
          {/* eslint-disable-next-line @next/next/no-img-element -- preview local via object URL */}
          <img
            src={shown}
            alt={file?.name ?? fileName ?? "Imagem escolhida"}
            className="max-h-40 w-fit max-w-full rounded-md border border-line object-contain"
          />
          <p className="m-0 truncate type-small text-ink-muted">
            {file?.name ?? fileName}
          </p>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => inputRef.current?.click()}>
              Trocar
            </Button>
            <Button variant="secondary" onClick={remove}>
              Remover
            </Button>
          </div>
        </div>
      ) : (
        <FileDropArea
          inputId={inputId}
          restriction={restriction}
          restrictionId={restrictionId}
          invalid={Boolean(message)}
          onFile={pick}
        />
      )}
      {shown ? (
        <span id={restrictionId} className="sr-only">
          {restriction}
        </span>
      ) : null}
      {message ? (
        <span id={messageId} role="alert" className="type-small text-danger-ink">
          {message}
        </span>
      ) : null}
    </div>
  )
}

export { FileUpload }
