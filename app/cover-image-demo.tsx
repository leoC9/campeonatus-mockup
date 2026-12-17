"use client"

import { useState } from "react"

import { CroppedImage, ImageCropField, type ImageCropValue } from "@/components/eternatus"

// Demo da home: o campo à esquerda, a prévia à direita com o mesmo corte.
export function CoverImageDemo() {
  const [image, setImage] = useState<ImageCropValue | null>(null)

  return (
    <div className="grid items-start gap-6 rounded-lg border border-line bg-card p-4 md:grid-cols-[minmax(0,1fr)_300px] md:p-6">
      <ImageCropField label="Imagem do evento" value={image} onChange={setImage} />
      <div className="flex flex-col gap-1.5">
        <p className="m-0 type-small text-ink-muted">Prévia</p>
        <div className="overflow-hidden rounded-lg border border-line shadow-card">
          {image ? (
            <CroppedImage src={image.src} crop={image.crop} alt="Capa do evento" />
          ) : (
            <p className="m-0 flex aspect-5/2 items-center justify-center bg-neutral-soft type-small text-ink-muted">
              Sem imagem
            </p>
          )}
        </div>
      </div>
    </div>
  )
}
