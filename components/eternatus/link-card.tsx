import * as React from "react"
import { type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import Link from "next/link"

import { Badge, badgeVariants } from "@/components/ui/badge"
import { Card } from "@/components/ui/card"

// Cartão que é um link inteiro: nome com status ao lado, meta embaixo e, no pé,
// o que o cartão acompanha (um ProgressLine, por exemplo). Na lista de eventos,
// os campeonatos em andamento: "Em andamento" em info, "Pronta para fechar" em ready.
// Em cartão estreito (`@max-sm`: até 384px de conteúdo, uns 434px de cartão; na prancha, 420px), o nome ocupa a linha inteira e o status
// desce, para os cartões de uma grade ficarem alinhados.
// O aria-label diz tudo o que o cartão mostra e para onde ele leva.
function LinkCard({
  href,
  title,
  meta,
  status,
  statusTone = "info",
  children,
  className,
  ...props
}: Omit<React.ComponentProps<"a">, "href" | "title" | "children" | "aria-label"> & {
  href: string
  /**
   * Obrigatório. Sem ele o nome do link junta o texto do cartão inteiro e o rótulo da
   * barra sai duplicado. "Liguinha Eternatus #24, Rodada 3 de 4, 5 de 8 mesas
   * reportadas, em andamento. Abrir a rodada."
   */
  "aria-label": string
  /** "Liguinha Eternatus #24". */
  title: string
  /** "19h30 · Standard · Bo3 · 17 ativos". */
  meta?: string
  status?: string
  statusTone?: VariantProps<typeof badgeVariants>["tone"]
  /** O pé do cartão, abaixo do nome e da meta. */
  children?: React.ReactNode
}) {
  return (
    <Card
      asChild
      interactive
      className={cn("@container justify-between gap-5 px-6 py-5 md:py-5", className)}
    >
      <Link href={href} {...props}>
        <div className="flex min-w-0 flex-col gap-1.5">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
            <span className="min-w-0 type-h3 wrap-anywhere text-ink @max-sm:basis-full">{title}</span>
            {status ? <Badge tone={statusTone}>{status}</Badge> : null}
          </div>
          {meta ? <span className="type-ui text-ink-muted tabular-nums">{meta}</span> : null}
        </div>
        {children}
      </Link>
    </Card>
  )
}

export { LinkCard }
