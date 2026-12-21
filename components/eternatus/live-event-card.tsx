"use client"

import * as React from "react"
import { cn } from "cn"
import Link from "next/link"

import { Progress } from "@/components/ui/progress"

// Card ao vivo do site público (ADR 0018 do app): o campeonato em andamento num
// evento publicado. Cabeçalho `ready-soft` com "Ao vivo agora" e a rodada, nome e
// meta, a barra das mesas reportadas e, no pé, o link largo "Ver evento".
// O tom `ready` vale aqui para "ao vivo"; o ponto é parado, sem animação.
// Com `active={false}` não renderiza nada: o app liga quando há campeonato no ar.
// Sem `progress` (antes de parear a primeira rodada), a barra e a linha das mesas somem.
// É "use client" porque passa uma função (getValueLabel) ao Progress.
function LiveEventCard({
  active = true,
  title,
  meta,
  round,
  progress,
  href,
  linkLabel = "Ver evento",
  label = "Ao vivo agora",
  className,
}: {
  /** Padrão `true`. Com `false`, o card não aparece. */
  active?: boolean
  /** "Liguinha Eternatus #24". */
  title: string
  /** "Standard · Bo3 · 17 jogadores". */
  meta?: string
  /** "Rodada 3 de 4". */
  round?: string
  /** Mesas reportadas da rodada. `null` ou ausente antes de parear a primeira rodada. */
  progress?: { reported: number; tables: number } | null
  /** O detalhe do evento em andamento. */
  href: string
  /** Padrão "Ver evento". */
  linkLabel?: string
  /** Padrão "Ao vivo agora". */
  label?: string
  className?: string
}) {
  if (!active) return null

  // Sem mesa (tables 0) é como antes de parear: o Progress do Radix pede max > 0.
  const tables = progress && progress.tables > 0 ? progress : null
  const tablesText = tables
    ? `${tables.reported} de ${tables.tables} ${tables.tables === 1 ? "mesa reportada" : "mesas reportadas"}`
    : null

  return (
    <div
      data-slot="live-event-card"
      className={cn(
        "flex flex-col overflow-hidden rounded-lg border border-t-2 border-line border-t-ready-ink bg-card text-ink shadow-card",
        className
      )}
    >
      <div className="flex items-center justify-between gap-3 bg-ready-soft px-5 py-2.5 type-caption">
        <span className="inline-flex items-center gap-1.5 font-semibold tracking-[0.12em] text-ready-ink uppercase">
          <span aria-hidden="true" className="size-2 shrink-0 rounded-pill bg-ready-ink" />
          {label}
        </span>
        {round ? (
          <span className="font-medium text-ready-ink tabular-nums">{round}</span>
        ) : null}
      </div>
      <div className="px-5 pt-4">
        <p className="type-h3 wrap-anywhere text-ink">{title}</p>
        {meta ? <p className="mt-0.5 type-ui text-ink-muted tabular-nums">{meta}</p> : null}
        {tables && tablesText ? (
          <>
            <Progress
              value={Math.min(tables.reported, tables.tables)}
              max={tables.tables}
              aria-label={round ? `Mesas reportadas, ${round}` : "Mesas reportadas"}
              getValueLabel={() => tablesText}
              className="mt-4 h-1"
            />
            <p className="mt-2 type-small text-ink-muted tabular-nums">{tablesText}</p>
          </>
        ) : null}
      </div>
      <Link
        href={href}
        className="mt-4 flex items-center justify-between gap-3 border-t border-line px-5 py-3 type-ui font-medium text-maroon underline-offset-3 hover:underline focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy-800"
      >
        {linkLabel}
        <span aria-hidden="true">→</span>
      </Link>
    </div>
  )
}

export { LiveEventCard }
