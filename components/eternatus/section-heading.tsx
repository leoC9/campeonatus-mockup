import * as React from "react"
import Link from "next/link"
import { cn } from "cn"

import { Eyebrow } from "./eyebrow"

type SectionHeadingBase = {
  title: React.ReactNode
  description?: React.ReactNode
  className?: string
}

type SectionHeadingProps =
  | (SectionHeadingBase & {
      /** Seção de documento: eyebrow `maroon` com régua `line` à direita. */
      variant?: "rule"
      eyebrow: string
      action?: never
    })
  | (SectionHeadingBase & {
      /** Seção do site público: traço vinho à esquerda do título, sem eyebrow. */
      variant: "bar"
      eyebrow?: never
      /** Link curto à direita, na linha do título: `{ label: "Ver todos", href: "/agenda" }`. Sai em vinho, com a seta. */
      action?: { label: string; href: string }
    })

// `rule` (padrão): seção de documento, eyebrow `maroon` + régua `line` à
// direita, título `h2`, parágrafo `ink-muted` de até 620px.
// `bar`: seção do site público, sem eyebrow; o `h2` leva um traço `maroon` de
// 3×20px à esquerda e, opcionalmente, um link `maroon` com seta à direita, na
// linha do título.
function SectionHeading(props: SectionHeadingProps) {
  const { title, description, className } = props

  const descriptionNode = description ? (
    <p className="m-0 max-w-[620px] text-pretty text-ink-muted">{description}</p>
  ) : null

  if (props.variant === "bar") {
    return (
      <header
        data-slot="section-heading"
        data-variant="bar"
        className={cn("flex flex-col gap-3", className)}
      >
        <div className="flex items-center justify-between gap-4">
          {/* O traço fica no alto da 1ª linha (30px de linha, 20px de traço):
              com o título em duas linhas, ele não desce para o meio. */}
          <h2 className="m-0 flex min-w-0 items-start gap-3 type-h2 text-balance text-ink">
            <span aria-hidden className="mt-1.25 h-5 w-0.75 flex-none rounded-pill bg-maroon" />
            <span className="min-w-0">{title}</span>
          </h2>
          {props.action ? (
            <Link
              href={props.action.href}
              className="flex-none rounded-sm type-ui font-medium text-maroon underline-offset-3 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
            >
              {props.action.label}
              <span aria-hidden> →</span>
            </Link>
          ) : null}
        </div>
        {descriptionNode}
      </header>
    )
  }

  return (
    <header
      data-slot="section-heading"
      data-variant="rule"
      className={cn("flex flex-col gap-3", className)}
    >
      <div className="flex items-center gap-3">
        <Eyebrow className="shrink-0">{props.eyebrow}</Eyebrow>
        <span aria-hidden className="h-px flex-1 bg-line" />
      </div>
      <h2 className="m-0 type-h2 text-balance text-ink">{title}</h2>
      {descriptionNode}
    </header>
  )
}

export { SectionHeading, type SectionHeadingProps }
