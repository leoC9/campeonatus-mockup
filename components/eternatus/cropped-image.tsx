import * as React from "react"
import { cn } from "cn"

import { cropPlacement, type ImageCrop } from "./image-crop"

const percent = (value: number) => `${value * 100}%`
const brokenCover = "before:absolute before:inset-0 before:bg-neutral-soft"

type FetchPriority = "high" | "low" | "auto"

// O React 19 (o app) só aceita `fetchPriority`; o 18 (o canvas) só conhece o
// atributo em minúsculas e avisa no console com a forma em camelCase.
function priorityProp(value?: FetchPriority) {
  if (!value) return {}
  return React.version.startsWith("18.") ? { fetchpriority: value } : { fetchPriority: value }
}

// A capa com o corte escolhido no ImageCropField, em 5:2 e em qualquer largura.
// O próprio campo desenha o quadro com este componente: o que se ajusta é o que aparece.
// Sem "use client": serve também em componente do servidor. A <img> fica com alt
// vazio e o nome vai para o quadro (role="img"), para não aparecer texto
// alternativo; o ::before da <img>, que o navegador só desenha quando ela não
// abre, cobre o ícone de imagem quebrada com o fundo do quadro.
function CroppedImage({
  src,
  crop,
  alt,
  loading,
  fetchPriority,
  className,
}: {
  src: string
  /** O corte salvo. Sem ele, a imagem preenche o quadro pelo centro. */
  crop?: ImageCrop
  /** O que a imagem mostra; vazio quando o título ao lado já diz. */
  alt: string
  /** Vai para a `<img>`: "lazy" nos cartões abaixo da dobra. */
  loading?: "eager" | "lazy"
  /** Vai para a `<img>`: "high" na capa que aparece primeiro. */
  fetchPriority?: FetchPriority
  className?: string
}) {
  const place = crop ? cropPlacement(crop) : undefined
  const covers = !place || (place.width > 0.999 && place.height > 0.999)
  const flat = crop && Array.isArray(crop.fill) ? crop.fill : undefined

  return (
    <div
      data-slot="cropped-image"
      role={alt ? "img" : undefined}
      aria-label={alt || undefined}
      className={cn(
        "@container relative aspect-5/2 w-full overflow-hidden",
        crop?.fill === "transparent" ? "bg-card" : "bg-neutral-soft",
        className
      )}
      style={flat ? { backgroundColor: `rgb(${flat.join(" ")})` } : undefined}
    >
      {/* O desfoque acompanha a largura do quadro: 16px em 640px. */}
      {crop?.fill === "blur" && !covers ? (
        // eslint-disable-next-line @next/next/no-img-element -- object URL ou imagem já tratada
        <img
          src={src}
          alt=""
          aria-hidden
          loading={loading}
          draggable={false}
          className={cn("absolute inset-0 size-full scale-125 object-cover blur-[2.5cqw]", brokenCover)}
        />
      ) : null}
      {/* eslint-disable-next-line @next/next/no-img-element -- object URL ou imagem já tratada */}
      <img
        src={src}
        alt=""
        loading={loading}
        {...priorityProp(fetchPriority)}
        draggable={false}
        className={cn(
          "absolute block max-w-none",
          !place && "inset-0 size-full object-cover",
          brokenCover
        )}
        style={
          place
            ? {
                width: percent(place.width),
                height: percent(place.height),
                left: percent(place.left),
                top: percent(place.top),
              }
            : undefined
        }
      />
    </div>
  )
}

export { CroppedImage }
