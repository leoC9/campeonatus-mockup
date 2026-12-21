"use client"

import * as React from "react"
import { cn } from "cn"
import { ChevronDownIcon } from "lucide-react"
import { Collapsible as CollapsiblePrimitive } from "radix-ui"

import { Badge } from "@/components/ui/badge"

import { podium, PositionChip } from "./podium"

// Linha da tabela pública no celular: posição, jogador, OWR, pontos e V–D–E
// (vitórias–derrotas–empates, ex.: "3–0–1").
// Top 3 com medalha e moldura tingida (ouro, prata, bronze); `highlight`
// reforça o líder. `credit` só no standings final.
// Com `oowr`, a linha expande (Radix Collapsible) para mostrar OWR e OOWR.
// `card`: moldura própria, solta na página. `inline`: sem moldura, dentro de um
// Card; a borda de cima divide as linhas e o top 3 mantém o fundo e o filete.
const VARIANT_CLASS = {
  card: { frame: "rounded-lg", plain: "" },
  inline: {
    frame: "rounded-none border-r-0 border-b-0",
    plain: "border-l-0 bg-transparent",
  },
} as const

function StandingsRow({
  variant = "card",
  position,
  name,
  owr,
  oowr,
  points,
  record,
  credit,
  highlight = false,
  dropped = false,
  me = false,
  className,
}: {
  /** `card` (padrão): moldura própria. `inline`: sem moldura, dentro de um Card, com as linhas coladas. */
  variant?: keyof typeof VARIANT_CLASS
  position: number
  /** Nickname do jogador. */
  name: string
  /** "61,1%". */
  owr: string
  /** "54,2%". Quando vem, OWR e OOWR ficam numa área expansível. */
  oowr?: string
  points: number
  /** Campanha em vitórias–derrotas–empates (V–D–E), ex.: "3–0–1". */
  record: string
  /** "R$ 42,00". Só no standings final; nunca na tabela ao vivo. */
  credit?: string
  highlight?: boolean
  /** Jogador que deu drop: Badge "Drop" e nome em `ink-muted`. */
  dropped?: boolean
  /** Linha do próprio jogador: contorno `navy-800`. */
  me?: boolean
  className?: string
}) {
  const [open, setOpen] = React.useState(false)
  const expandable = oowr != null
  const place = podium(position)

  const summary = (
    <div
      className={cn(
        "grid w-full items-center gap-3 px-4 py-3 text-left tabular-nums",
        expandable ? "grid-cols-[auto_1fr_auto_16px]" : "grid-cols-[auto_1fr_auto]"
      )}
    >
      <PositionChip position={position} />
      <span className="flex min-w-0 flex-col">
        <span className="flex min-w-0 items-center gap-2">
          <span
            className={cn(
              "truncate",
              dropped ? "text-ink-muted" : "text-ink",
              place && !dropped && "font-semibold"
            )}
          >
            {name}
          </span>
          {dropped ? <Badge tone="neutral">Drop</Badge> : null}
        </span>
        {!expandable ? (
          <span className="type-caption font-normal text-ink-muted">
            OWR {owr}
          </span>
        ) : null}
      </span>
      <span className="flex flex-col items-end">
        <span className="font-semibold text-ink">{points} pts</span>
        <span className="type-caption font-normal text-ink-muted">{record}</span>
        {credit ? (
          <span className="type-caption font-normal text-ink">Crédito {credit}</span>
        ) : null}
      </span>
      {expandable ? (
        <ChevronDownIcon
          aria-hidden
          className={cn(
            "size-4 stroke-[1.5] text-ink-muted transition-transform motion-reduce:transition-none",
            open && "rotate-180"
          )}
        />
      ) : null}
    </div>
  )

  const frame = cn(
    "border bg-card",
    VARIANT_CLASS[variant].frame,
    me && "outline-2 -outline-offset-1 outline-navy-800",
    place ? [place.row, "border-l-[3px]", place.rail] : "border-line",
    highlight ? "border-gold" : place && "border-line",
    !place && VARIANT_CLASS[variant].plain,
    className
  )

  if (!expandable) {
    return (
      <div data-slot="standings-row" data-variant={variant} className={frame}>
        {summary}
      </div>
    )
  }

  return (
    <CollapsiblePrimitive.Root
      data-slot="standings-row"
      data-variant={variant}
      open={open}
      onOpenChange={setOpen}
      className={frame}
    >
      <CollapsiblePrimitive.Trigger
        className="flex w-full cursor-pointer rounded-lg bg-transparent p-0 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
        aria-label={`${name}: ver desempates`}
      >
        {summary}
      </CollapsiblePrimitive.Trigger>
      <CollapsiblePrimitive.Content className="border-t border-line px-4 py-3 tabular-nums">
        <dl className="m-0 grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 type-small">
          <dt className="text-ink-muted">OWR</dt>
          <dd className="m-0 text-ink">{owr}</dd>
          <dt className="text-ink-muted">OOWR</dt>
          <dd className="m-0 text-ink">{oowr}</dd>
        </dl>
      </CollapsiblePrimitive.Content>
    </CollapsiblePrimitive.Root>
  )
}

export { StandingsRow }
