import * as React from "react"
import { cn } from "cn"

import { cropPlacement, type ImageCrop } from "./image-crop"

const percent = (value: number) => `${value * 100}%`

// A capa com o corte escolhido no ImageCropField, em 5:2 e em qualquer largura.
// O próprio campo desenha o quadro com este componente: o que se ajusta é o que aparece.
function CroppedImage({
  src,
  crop,
  alt,
  className,
}: {
  src: string
  /** O corte salvo. Sem ele, a imagem preenche o quadro pelo centro. */
  crop?: ImageCrop
  /** O que a imagem mostra; vazio quando o título ao lado já diz. */
  alt: string
  className?: string
}) {
  const place = crop ? cropPlacement(crop) : undefined
  const covers = !place || (place.width > 0.999 && place.height > 0.999)
  const flat = crop && Array.isArray(crop.fill) ? crop.fill : undefined

  return (
    <div
      data-slot="cropped-image"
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
          draggable={false}
          className="absolute inset-0 size-full scale-125 object-cover blur-[2.5cqw]"
        />
      ) : null}
      {/* eslint-disable-next-line @next/next/no-img-element -- object URL ou imagem já tratada */}
      <img
        src={src}
        alt={alt}
        draggable={false}
        className={cn("absolute block max-w-none", !place && "inset-0 size-full object-cover")}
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
