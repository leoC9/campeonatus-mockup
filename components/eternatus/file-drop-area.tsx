"use client"

import * as React from "react"
import { cn } from "cn"
import { ImagePlusIcon } from "lucide-react"

// A área tracejada de soltar ou clicar, rótulo do <input type="file"> que vem
// antes dela com a classe `peer`. Peça interna de FileUpload e ImageCropField.
function FileDropArea({
  inputId,
  restriction,
  restrictionId,
  invalid,
  tall = false,
  onFile,
}: {
  inputId: string
  restriction: string
  restrictionId: string
  invalid: boolean
  /** 200px, com a restrição na mesma frase. */
  tall?: boolean
  onFile: (file: File | undefined) => void
}) {
  const [dragging, setDragging] = React.useState(false)
  const call = "Soltar a imagem aqui ou clicar para escolher"

  return (
    <label
      htmlFor={inputId}
      onDragOver={(e) => {
        e.preventDefault()
        setDragging(true)
      }}
      onDragLeave={() => setDragging(false)}
      onDrop={(e) => {
        e.preventDefault()
        setDragging(false)
        onFile(e.dataTransfer.files?.[0])
      }}
      className={cn(
        "flex cursor-pointer flex-col items-center justify-center rounded-lg border border-dashed bg-card px-6 text-center transition-colors hover:bg-neutral-soft peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-navy-800 [&_svg]:stroke-[1.5]",
        tall ? "min-h-50 gap-2.5 py-4 [&_svg]:size-7" : "min-h-[140px] gap-2 py-6 [&_svg]:size-6",
        invalid
          ? "border-danger-ink"
          : tall
            ? "border-control-border/60 hover:border-control-border"
            : "border-control-border",
        dragging && "bg-info-soft"
      )}
    >
      <ImagePlusIcon aria-hidden className="text-ink-muted" />
      {tall ? (
        <span className="type-ui text-balance text-ink">
          {call}{" "}
          <span id={restrictionId} className="text-ink-muted">
            ({restriction})
          </span>
        </span>
      ) : (
        <>
          <span className="type-body text-ink">{call}</span>
          <span id={restrictionId} className="type-small text-ink-muted">
            {restriction}
          </span>
        </>
      )}
    </label>
  )
}

export { FileDropArea }
