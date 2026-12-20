import * as React from "react"
import Image from "next/image"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"

import { Badge, badgeVariants } from "@/components/ui/badge"
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"

import selo from "@/public/brand/eternatus-selo.png"

import { Eyebrow } from "./eyebrow"

// Faixa de 4px no topo, dentro do cartão (o raio corta). O app escolhe a cor.
const accentClass = {
  maroon: "bg-maroon",
  gold: "bg-gold",
  navy: "bg-navy-800",
} as const

// Cartão de evento do site, igual na Home, na Agenda e na prévia do formulário:
// faixa do formato, topo 5:2, data, status, nome, meta e uma ação larga.
// O topo mostra `cover`; sem `cover`, a capa padrão (o selo apagado sobre
// `cream`). Não existe cartão sem topo.
// `children`: a ação, um <Button block> ("Ver evento", em `secondary`).
// Evento fechado: status neutral "Em breve" e ação "Avise-me".
// Em grade, `stretch` deixa os cartões da fileira com a mesma altura e a ação embaixo.
function EventCard({
  when,
  title,
  meta,
  status,
  statusTone = "info",
  cover,
  accent,
  stretch = false,
  children,
  className,
}: {
  /** Eyebrow: "Quinta · 19h30". */
  when: string
  title: string
  /** "Standard · Bo3 · R$ 25,00 · 24 vagas". */
  meta: string
  status?: string
  statusTone?: VariantProps<typeof badgeVariants>["tone"]
  /** Capa do evento, cortada em 5:2: um `<CroppedImage alt="">` com a capa salva. Sem ela, a capa padrão. */
  cover?: React.ReactNode
  /** Faixa de 4px no topo: `maroon`, `gold` ou `navy` (navy-800). Sem `accent`, sem faixa. */
  accent?: "maroon" | "gold" | "navy"
  /** Ocupa a altura da célula da grade e empurra a ação para baixo: cartões da mesma fileira ficam iguais, com a ação alinhada. */
  stretch?: boolean
  /** A ação: um `<Button block>`. */
  children?: React.ReactNode
  className?: string
}) {
  const hasCover = cover != null && cover !== false
  return (
    <Card asChild className={cn("gap-0 overflow-hidden p-0 md:p-0", stretch && "h-full", className)}>
      <article>
        {accent ? (
          <div data-slot="event-card-accent" aria-hidden="true" className={cn("h-1 flex-none", accentClass[accent])} />
        ) : null}
        {hasCover ? (
          <div data-slot="event-card-cover" className="aspect-5/2 flex-none overflow-hidden border-b border-line">
            {cover}
          </div>
        ) : (
          <div
            data-slot="event-card-cover"
            data-default-cover=""
            className="flex aspect-5/2 flex-none items-center justify-center overflow-hidden border-b border-line bg-cream"
          >
            <Image src={selo} alt="" width={56} height={56} className="size-14 object-contain opacity-15" />
          </div>
        )}
        <div className={cn("flex flex-col gap-1.5 p-4 md:px-6 md:pt-5 md:pb-6", stretch && "flex-1")}>
          <CardHeader>
            <Eyebrow>{when}</Eyebrow>
            {status ? <Badge tone={statusTone}>{status}</Badge> : null}
          </CardHeader>
          <CardTitle>{title}</CardTitle>
          {/* Com `stretch`, a sobra de altura fica sob o meta: a ação desce e mantém o espaço de cima. */}
          <CardDescription className={stretch ? "flex-1" : undefined}>{meta}</CardDescription>
          {children ? <CardFooter className="border-t-0 pt-0">{children}</CardFooter> : null}
        </div>
      </article>
    </Card>
  )
}

export { EventCard }
