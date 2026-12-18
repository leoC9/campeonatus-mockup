"use client"

import * as React from "react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"

import { CroppedImage } from "./cropped-image"
import { FileDropArea } from "./file-drop-area"
import { fileRules } from "./file-rules"
import { MAX_ZOOM, clamp, cropPlacement, initialCrop, minZoom, type ImageCrop } from "./image-crop"
import { Segmented } from "./segmented"

type ImageCropValue = {
  /** URL da capa salva (já cortada em 5:2) ou, com `file`, o object URL que o campo criou. */
  src: string
  /** O corte da imagem escolhida agora. Sem `file`, é ignorado: a capa salva já vem cortada. */
  crop?: ImageCrop
  /** O arquivo escolhido agora, para o envio. Ausente na capa já salva. */
  file?: File
}

const KEY_STEP = 0.02
const ARROWS: Record<string, [number, number]> = {
  ArrowLeft: [-KEY_STEP, 0],
  ArrowRight: [KEY_STEP, 0],
  ArrowUp: [0, -KEY_STEP],
  ArrowDown: [0, KEY_STEP],
}

const near = (a: number, b: number) => Math.abs(a - b) < 0.005

// "Preencher" fica sempre no meio do slider; na imagem já em 5:2, no começo.
function zoomToSlider(zoom: number, min: number) {
  if (min === 1) return (zoom - 1) * 100
  return zoom <= 1 ? ((zoom - min) / (1 - min)) * 50 : 50 + (zoom - 1) * 50
}

function sliderToZoom(position: number, min: number) {
  if (min === 1) return 1 + position / 100
  return position <= 50 ? min + ((1 - min) * position) / 50 : 1 + (position - 50) / 50
}

// Capa do evento: soltar ou escolher a imagem e ajustar o trecho que aparece no
// cartão. Controlado: `value` guarda a imagem e o corte; a prévia é o CroppedImage.
// A capa já salva (sem `file`) aparece pronta, sem ajuste: para mudar, envia-se outra.
function ImageCropField({
  label = "Imagem",
  value,
  onChange,
  accept = "image/png,image/jpeg",
  maxSizeMb = 2,
  error,
  id,
  className,
}: {
  label?: string
  /** `null` sem imagem. Numa edição, `{ src }` da capa já cortada. */
  value: ImageCropValue | null
  /** A cada imagem escolhida ou ajuste; `null` quando a pessoa remove. */
  onChange: (value: ImageCropValue | null) => void
  /** Tipos aceitos, como no atributo `accept` do input. */
  accept?: string
  /** Tamanho máximo em MB; acima disso o campo avisa e não troca. */
  maxSizeMb?: number
  /** Mensagem de erro vinda de fora (upload recusado pelo servidor). */
  error?: string
  id?: string
  className?: string
}) {
  const autoId = React.useId()
  const inputId = id ?? autoId
  const inputRef = React.useRef<HTMLInputElement>(null)
  const frameRef = React.useRef<HTMLDivElement>(null)
  const focusNext = React.useRef<HTMLElement | "frame" | null>(null)
  const lastPick = React.useRef(0)
  const drag = React.useRef<{ clientX: number; clientY: number; x: number; y: number } | null>(null)
  const sliding = React.useRef(false)
  // O problema vale para a imagem que estava na tela: outra no lugar o apaga.
  const [refusal, setRefusal] = React.useState<{ src?: string; text: string }>()
  const [movedSrc, setMovedSrc] = React.useState<string>()
  // A capa salva que não abriu (404, link vencido): guarda o src para o aviso.
  const [brokenSrc, setBrokenSrc] = React.useState<string>()

  const src = value?.src
  const problem = refusal && refusal.src === src ? refusal.text : undefined
  const setProblem = (text?: string) => setRefusal(text ? { src, text } : undefined)
  // A capa salva já vem cortada em 5:2: aparece como está, sem medir nem ajustar.
  const saved = Boolean(value && !value.file)
  const crop = saved ? undefined : value?.crop
  const broken = saved && brokenSrc === src

  // Só o erro da capa salva: a imagem nova já foi aberta em pick(). Abre de novo
  // aqui, e não no onError da <img>, porque o erro pode chegar antes da hidratação.
  React.useEffect(() => {
    if (!saved || !src) return
    let current = true
    const image = new Image()
    image.onerror = () => {
      if (current) setBrokenSrc(src)
    }
    image.src = src
    return () => {
      current = false
    }
  }, [saved, src])

  // O object URL só é liberado quando outra imagem entra no lugar: com o campo
  // fora da tela (outra aba do formulário), o valor continua com quem usa.
  const previous = React.useRef(value)
  React.useEffect(() => {
    const old = previous.current
    previous.current = value
    if (old?.file && old.src !== value?.src) URL.revokeObjectURL(old.src)
  }, [value])

  React.useEffect(() => {
    const target = focusNext.current
    focusNext.current = null
    if (target) (target === "frame" ? frameRef.current : target)?.focus({ preventScroll: true })
  }, [src])

  const latestChange = React.useRef(onChange)
  React.useEffect(() => {
    latestChange.current = onChange
  })

  const { check, restriction, typeMessage } = fileRules(accept, maxSizeMb)
  const message = problem ?? error ?? (broken ? "Não deu para abrir a imagem salva. Troque ou remova." : undefined)
  const messageId = message ? `${inputId}-error` : undefined
  const restrictionId = `${inputId}-restriction`
  const hintId = `${inputId}-hint`

  const place = crop ? cropPlacement(crop) : undefined
  const min = crop ? minZoom(crop.ratio) : 1
  const movable = Boolean(place && (place.maxX || place.maxY))
  const offCenter = Boolean(place && (Math.abs(place.x) > 0.0005 || Math.abs(place.y) > 0.0005))
  const flat = Boolean(crop && crop.fill !== "blur")

  function pick(file: File | undefined) {
    if (!file) return
    const refused = check(file)
    if (refused) {
      const size = (file.size / 1024 / 1024).toFixed(1).replace(".", ",")
      setProblem(
        refused === "type"
          ? typeMessage
          : `Arquivo com ${size} MB. O limite é ${maxSizeMb} MB.`
      )
      return
    }
    const turn = ++lastPick.current
    const url = URL.createObjectURL(file)
    const image = new Image()
    image.onload = () => {
      // Outra imagem foi escolhida enquanto esta abria.
      if (turn !== lastPick.current) return URL.revokeObjectURL(url)
      setProblem(undefined)
      focusNext.current = "frame"
      latestChange.current({ src: url, crop: initialCrop(image), file })
    }
    image.onerror = () => {
      URL.revokeObjectURL(url)
      if (turn === lastPick.current) setProblem("Não deu para abrir essa imagem. Tente outra.")
    }
    image.src = url
  }

  function remove() {
    lastPick.current++
    setProblem(undefined)
    focusNext.current = inputRef.current
    onChange(null)
  }

  function adjust(next: Partial<ImageCrop>) {
    if (!value || !crop) return
    setProblem(undefined)
    onChange({ ...value, crop: { ...crop, ...next } })
  }

  // Leva o centro para x, y (frações do quadro), sem abrir buraco.
  function moveTo(x: number, y: number) {
    if (!crop || !place) return
    const nextX = place.maxX ? clamp(x, place.maxX) : place.x
    const nextY = place.maxY ? clamp(y, place.maxY) : place.y
    if (nextX === place.x && nextY === place.y) return
    setMovedSrc(src)
    adjust({
      x: place.maxX ? nextX / crop.zoom : crop.x,
      y: place.maxY ? nextY / crop.zoom : crop.y,
    })
  }

  function center() {
    if (!offCenter) return
    setMovedSrc(src)
    adjust({ x: 0, y: 0 })
  }

  const layer = place
    ? {
        width: `${place.width * 100}%`,
        height: `${place.height * 100}%`,
        left: `${place.left * 100}%`,
        top: `${place.top * 100}%`,
      }
    : undefined

  return (
    <div data-slot="image-crop-field" className={cn("relative flex flex-col gap-1.5", className)}>
      <Label htmlFor={inputId}>{label}</Label>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        className="peer sr-only"
        // Com imagem, o foco vai para "Trocar"; o input só recebe o arquivo.
        tabIndex={value ? -1 : 0}
        aria-invalid={message ? true : undefined}
        aria-describedby={[restrictionId, messageId].filter(Boolean).join(" ")}
        onChange={(e) => {
          const file = e.target.files?.[0]
          // Vazio, para a mesma imagem poder ser escolhida de novo.
          e.target.value = ""
          pick(file)
        }}
      />
      {value ? (
        <>
          <span id={restrictionId} className="sr-only">
            {restriction}
          </span>
          <div
            data-slot="image-crop-area"
            onPointerDown={(e) => {
              if (e.button || !movable || !place) return
              e.currentTarget.setPointerCapture(e.pointerId)
              drag.current = { clientX: e.clientX, clientY: e.clientY, x: place.x, y: place.y }
            }}
            onPointerMove={(e) => {
              const frame = frameRef.current?.getBoundingClientRect()
              if (!drag.current || !frame) return
              moveTo(
                drag.current.x + (e.clientX - drag.current.clientX) / frame.width,
                drag.current.y + (e.clientY - drag.current.clientY) / frame.height
              )
            }}
            onPointerUp={() => (drag.current = null)}
            onPointerCancel={() => (drag.current = null)}
            onDoubleClick={center}
            // Soltar um arquivo aqui troca a imagem, em vez de o navegador abrir o arquivo.
            onDragOver={(e) => e.preventDefault()}
            onDrop={(e) => {
              e.preventDefault()
              pick(e.dataTransfer.files?.[0])
            }}
            className={cn(
              "flex items-center justify-center overflow-hidden rounded-md border bg-neutral-soft/45 px-6 py-4 select-none [&_img]:pointer-events-none",
              message ? "border-danger-ink" : "border-line",
              movable && "cursor-grab active:cursor-grabbing",
              // No toque, a página ainda rola no eixo em que a imagem não anda.
              place?.maxX && place.maxY ? "touch-none" : place?.maxX ? "touch-pan-y" : place?.maxY ? "touch-pan-x" : ""
            )}
          >
            <div
              ref={frameRef}
              data-slot="image-crop-frame"
              role={saved ? "img" : "group"}
              aria-label={saved ? "Capa salva" : "Posição da imagem no cartão"}
              aria-describedby={hintId}
              tabIndex={movable ? 0 : -1}
              onKeyDown={(e) => {
                const step = ARROWS[e.key]
                if (!step || !movable || !place || e.target !== e.currentTarget) return
                e.preventDefault()
                moveTo(place.x + step[0], place.y + step[1])
              }}
              className="relative aspect-5/2 w-full max-w-160 outline-none before:pointer-events-none before:absolute before:-inset-0.5 before:z-1 before:border-2 before:border-card before:outline-1 before:outline-control-border/60 focus-visible:after:pointer-events-none focus-visible:after:absolute focus-visible:after:inset-0 focus-visible:after:z-2 focus-visible:after:border-2 focus-visible:after:border-navy-800 focus-visible:after:outline-2 focus-visible:after:-outline-offset-4 focus-visible:after:outline-card"
            >
              {/* Embaixo, a imagem toda, com a sobra apagada; por cima, o trecho que vai para o cartão. */}
              {movable ? (
                <div
                  aria-hidden
                  data-slot="image-crop-rest"
                  className={cn("absolute inset-0", flat && "opacity-30")}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- object URL ou imagem já tratada */}
                  <img src={value.src} alt="" draggable={false} className="absolute max-w-none" style={layer} />
                  {flat ? null : <span className="absolute bg-navy-950/50" style={layer} />}
                </div>
              ) : null}
              <CroppedImage src={value.src} crop={crop} alt="" className="absolute inset-0" />
              {movable && !offCenter && movedSrc !== src ? (
                <span
                  aria-hidden
                  className="pointer-events-none absolute bottom-2 left-1/2 z-3 -translate-x-1/2 rounded-sm bg-navy-950/78 px-2 py-1 type-small whitespace-nowrap text-card"
                >
                  Arraste para posicionar
                </span>
              ) : null}
              {offCenter ? (
                <span
                  className="absolute right-2 bottom-2 z-3 flex cursor-default"
                  onPointerDown={(e) => e.stopPropagation()}
                  onDoubleClick={(e) => e.stopPropagation()}
                >
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => {
                      center()
                      frameRef.current?.focus({ preventScroll: true })
                    }}
                  >
                    Centralizar
                  </Button>
                </span>
              ) : null}
            </div>
          </div>
          <span id={hintId} className="sr-only">
            {saved
              ? "A capa como aparece no cartão. Para mudar, envie outra imagem."
              : movable
                ? "Arraste para escolher o trecho que aparece no cartão. Use as setas do teclado para mover."
                : min === 1
                  ? "A imagem já está na proporção do cartão."
                  : "A imagem aparece inteira no cartão."}
          </span>
        </>
      ) : (
        <FileDropArea
          tall
          inputId={inputId}
          restriction={`${restriction} · ideal: 1500 × 600`}
          restrictionId={restrictionId}
          invalid={Boolean(message)}
          onFile={pick}
        />
      )}
      {message ? (
        <span id={messageId} role="alert" className="type-small text-danger-ink">
          {message}
        </span>
      ) : null}
      {value ? (
        <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-2">
          {crop ? (
            <>
              <label className="flex min-w-28 flex-1 items-center gap-3 type-ui text-ink-muted">
                Zoom
                <input
                  type="range"
                  min={0}
                  max={100}
                  step={1}
                  value={Math.round(zoomToSlider(crop.zoom, min))}
                  aria-valuetext={`${Math.round(crop.zoom * 100)}%`}
                  onPointerDown={() => (sliding.current = true)}
                  onPointerUp={() => (sliding.current = false)}
                  onPointerCancel={() => (sliding.current = false)}
                  onKeyDown={() => (sliding.current = false)}
                  onChange={(e) => {
                    const position = Number(e.target.value)
                    // Com o mouse, o slider gruda em "Preencher"; no teclado não, para não travar.
                    const snap = sliding.current && min !== 1 && Math.abs(position - 50) <= 3
                    const zoom = sliderToZoom(snap ? 50 : position, min)
                    adjust({ zoom: Math.min(MAX_ZOOM, Math.max(min, zoom)) })
                  }}
                  className="m-0 h-11 w-0 min-w-0 flex-1 cursor-pointer rounded-sm accent-navy-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 md:h-5"
                />
              </label>
              {min === 1 ? null : (
                <Segmented
                  size="sm"
                  label="Como a imagem aparece no cartão"
                  options={[
                    { value: "whole", label: "Inteira" },
                    { value: "fill", label: "Preencher" },
                  ]}
                  value={near(crop.zoom, min) ? "whole" : near(crop.zoom, 1) ? "fill" : ""}
                  onChange={(mode) => adjust({ zoom: mode === "whole" ? min : 1 })}
                />
              )}
            </>
          ) : null}
          <div className="flex items-center gap-1">
            <Button
              variant="secondary"
              size="sm"
              className="h-11 md:h-8"
              onClick={() => inputRef.current?.click()}
            >
              Trocar
            </Button>
            <Button variant="danger-ghost" size="sm" className="h-11 md:h-8" onClick={remove}>
              Remover
            </Button>
          </div>
        </div>
      ) : null}
    </div>
  )
}

export { ImageCropField, type ImageCropValue }
