"use client"

import { useState } from "react"

import { CroppedImage, EventCard, ImageCropField, type ImageCropValue } from "@/components/eternatus"
import { Button } from "@/components/ui/button"

// Demo da home: o campo à esquerda, o cartão do site à direita com o mesmo corte.
export function CoverImageDemo() {
  const [image, setImage] = useState<ImageCropValue | null>(null)

  return (
    <div className="grid items-start gap-6 rounded-lg border border-line bg-card p-4 md:grid-cols-[minmax(0,1fr)_368px] md:p-6">
      <ImageCropField label="Imagem do evento" value={image} onChange={setImage} />
      <div className="flex flex-col gap-1.5">
        <p className="m-0 type-small text-ink-muted">Prévia</p>
        <EventCard
          when="Sexta, 25/09 · 19h30"
          title="Liguinha Eternatus #25"
          meta="Standard · Bo3 · R$ 25,00 · 24 vagas"
          status="Rascunho"
          statusTone="neutral"
          cover={
            image ? (
              <CroppedImage src={image.src} crop={image.crop} alt="" />
            ) : (
              <p className="m-0 flex size-full items-center justify-center bg-neutral-soft type-small text-ink-muted">
                Sem imagem
              </p>
            )
          }
        >
          <Button variant="secondary" block>
            Ver evento
          </Button>
        </EventCard>
      </div>
    </div>
  )
}
