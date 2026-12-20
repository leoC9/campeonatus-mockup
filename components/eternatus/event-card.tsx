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

// Cartão de evento da vitrine: data, status, nome, formato e ação.
// Rodapé `split`: "R$ 25,00 · 18/24" à esquerda, <Button variant="link"> à direita, com divisória.
// Rodapé `block`: a ação ocupa a largura toda (<Button block>), sem divisória.
// O topo 5:2 mostra `cover`; sem `cover`, a capa padrão (o selo apagado sobre
// `cream`). Com topo, o rodapé padrão é `block`. `cover={false}` tira o topo e
// volta ao cartão simples, com rodapé `split` por padrão.
// `accent` põe a faixa de 4px do formato acima do topo.
// Evento fechado: status neutral "Em breve" e ação "Avise-me".
// Em grade, `stretch` deixa os cartões da fileira com a mesma altura e o rodapé embaixo.
function EventCard({
  when,
  title,
  meta,
  status,
  statusTone = "info",
  cover,
  accent,
  footer = cover === false ? "split" : "block",
  stretch = false,
  children,
  className,
}: {
  /** Eyebrow: "Quinta · 19h30". */
  when: string
  title: string
  /** "Standard · Suíço 4 · Bo3". */
  meta: string
  status?: string
  statusTone?: VariantProps<typeof badgeVariants>["tone"]
  /** Capa do evento, cortada em 5:2: um `<CroppedImage alt="">` com a capa salva. Sem ela (`undefined` ou `null`), a capa padrão. `false`: cartão sem topo. Cuidado com `cond && <X/>`: dá `false`. */
  cover?: React.ReactNode
  /** Faixa de 4px no topo: `maroon`, `gold` ou `navy` (navy-800). Sem `accent`, sem faixa. */
  accent?: "maroon" | "gold" | "navy"
  /** "split": preço à esquerda e link à direita, com divisória. "block": uma ação larga, sem divisória. Padrão: "block" com topo, "split" com `cover={false}`. */
  footer?: "split" | "block"
  /** Ocupa a altura da célula da grade e empurra o rodapé para baixo: cartões da mesma fileira ficam iguais, com a ação alinhada. */
  stretch?: boolean
  children?: React.ReactNode
  className?: string
}) {
  const body = (
    <>
      <CardHeader>
        <Eyebrow>{when}</Eyebrow>
        {status ? <Badge tone={statusTone}>{status}</Badge> : null}
      </CardHeader>
      <CardTitle>{title}</CardTitle>
      {/* Com `stretch`, a sobra de altura fica sob o meta: o rodapé desce e mantém o espaço de cima. */}
      <CardDescription className={stretch ? "flex-1" : undefined}>{meta}</CardDescription>
      {children ? (
        <CardFooter className={footer === "block" ? "border-t-0 pt-0" : undefined}>{children}</CardFooter>
      ) : null}
    </>
  )

  const stripe = accent ? (
    <div data-slot="event-card-accent" aria-hidden="true" className={cn("h-1 flex-none", accentClass[accent])} />
  ) : null

  if (cover === false) {
    if (!stripe) {
      return (
        <Card asChild className={cn(stretch && "h-full", className)}>
          <article>{body}</article>
        </Card>
      )
    }
    return (
      <Card asChild className={cn("gap-0 overflow-hidden p-0 md:p-0", stretch && "h-full", className)}>
        <article>
          {stripe}
          <div className={cn("flex flex-col gap-1.5 p-4 md:p-6", stretch && "flex-1")}>{body}</div>
        </article>
      </Card>
    )
  }

  return (
    <Card asChild className={cn("gap-0 overflow-hidden p-0 md:p-0", stretch && "h-full", className)}>
      <article>
        {stripe}
        {cover == null ? (
          <div
            data-slot="event-card-cover"
            data-default-cover=""
            className="flex aspect-5/2 flex-none items-center justify-center overflow-hidden border-b border-line bg-cream"
          >
            <Image src={selo} alt="" width={56} height={56} className="size-14 object-contain opacity-15" />
          </div>
        ) : (
          <div data-slot="event-card-cover" className="aspect-5/2 flex-none overflow-hidden border-b border-line">
            {cover}
          </div>
        )}
        <div className={cn("flex flex-col gap-1.5 p-4 md:px-6 md:pt-5 md:pb-6", stretch && "flex-1")}>{body}</div>
      </article>
    </Card>
  )
}

export { EventCard }
