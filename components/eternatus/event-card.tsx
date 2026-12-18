import * as React from "react"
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

import { Eyebrow } from "./eyebrow"

// Cartão de evento da vitrine: data, status, nome, formato e ação.
// Rodapé `split`: "R$ 25,00 · 18/24" à esquerda, <Button variant="link"> à direita, com divisória.
// Rodapé `block`: a ação ocupa a largura toda (<Button block>), sem divisória.
// Com `cover`, a capa 5:2 fica no topo e o rodapé é `block`. Sem capa, o mesmo
// cartão com `footer="block"` é o card com capa sem o topo.
// Evento fechado: status neutral "Em breve" e ação "Avise-me".
function EventCard({
  when,
  title,
  meta,
  status,
  statusTone = "info",
  cover,
  footer = cover ? "block" : "split",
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
  /** Capa do evento, cortada em 5:2: um `<img className="size-full object-cover">`, por exemplo. */
  cover?: React.ReactNode
  /** "split": preço à esquerda e link à direita, com divisória. "block": uma ação larga, sem divisória. Padrão: "block" com capa, "split" sem. */
  footer?: "split" | "block"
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
      <CardDescription>{meta}</CardDescription>
      {children ? (
        <CardFooter className={footer === "block" ? "border-t-0 pt-0" : undefined}>{children}</CardFooter>
      ) : null}
    </>
  )

  if (!cover) {
    return (
      <Card asChild className={className}>
        <article>{body}</article>
      </Card>
    )
  }

  return (
    <Card asChild className={cn("gap-0 overflow-hidden p-0 md:p-0", className)}>
      <article>
        <div data-slot="event-card-cover" className="aspect-5/2 overflow-hidden border-b border-line">
          {cover}
        </div>
        <div className="flex flex-col gap-1.5 p-4 md:px-6 md:pt-5 md:pb-6">{body}</div>
      </article>
    </Card>
  )
}

export { EventCard }
