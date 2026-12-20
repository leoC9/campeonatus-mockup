import * as React from "react"
import Image from "next/image"
import { cn } from "cn"

import selo from "@/public/brand/eternatus-selo.png"

import { Eyebrow } from "./eyebrow"

type HeroBase = {
  eyebrow?: string
  title: React.ReactNode
  lede?: React.ReactNode
  children?: React.ReactNode
  className?: string
}

type HeroProps =
  | (HeroBase & {
      /** Campo escuro `navy-950` (padrão). `children`: botões `hero` e `hero-ghost`. */
      variant?: "dark"
      aside?: never
    })
  | (HeroBase & {
      /** Faixa clara `site` com o selo de marca d'água. `children`: `Button` comuns. */
      variant: "light"
      /** Coluna à direita (o card ao vivo). Empilha abaixo do texto no celular. */
      aside?: React.ReactNode
    })

// `dark` (padrão): o campo escuro do topo do site, o único das telas públicas.
// Fica logo abaixo do cabeçalho claro com o logo; nunca coloque o logo aqui
// dentro. `children`: botões `hero` e `hero-ghost`.
// `light`: a faixa clara da Home do site (ADR 0017 do app), fundo `site` com o
// selo de marca d'água no canto inferior direito, só a partir de `md`.
// `children`: `Button` comuns do DS; `aside`: uma coluna à direita.
function Hero(props: HeroProps) {
  const { eyebrow, title, lede, children, className } = props

  if (props.variant === "light") {
    const { aside } = props
    return (
      <section
        data-slot="hero"
        data-variant="light"
        className={cn(
          "relative overflow-hidden bg-site px-6 py-12 text-ink md:px-8 md:py-16",
          className
        )}
      >
        {/* Marca d'água: o selo a 8%, saindo pela borda direita e por baixo. */}
        <Image
          src={selo}
          alt=""
          aria-hidden
          width={480}
          draggable={false}
          className="pointer-events-none absolute -right-12.5 -bottom-18.5 hidden h-auto w-105 opacity-8 select-none md:block lg:-right-15 lg:-bottom-21 lg:w-120"
        />
        <div
          className={cn(
            "relative mx-auto grid max-w-[1120px] grid-cols-1 items-center gap-8",
            aside ? "md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-12" : null
          )}
        >
          <div className="flex min-w-0 flex-col items-start">
            {eyebrow ? <Eyebrow className="mb-3">{eyebrow}</Eyebrow> : null}
            <h1 className="m-0 max-w-[560px] type-hero-mobile text-balance text-ink md:type-hero">
              {title}
            </h1>
            {lede ? (
              <p className="m-0 mt-4 max-w-[460px] type-lede text-pretty text-ink-muted">
                {lede}
              </p>
            ) : null}
            {children ? (
              <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2">{children}</div>
            ) : null}
          </div>
          {aside ? <div className="min-w-0">{aside}</div> : null}
        </div>
      </section>
    )
  }

  return (
    <section
      data-slot="hero"
      data-variant="dark"
      className={cn("bg-navy-950 px-6 py-12 text-on-navy", className)}
    >
      <div className="mx-auto flex max-w-[1120px] flex-col gap-3">
        {eyebrow ? <Eyebrow tone="gold">{eyebrow}</Eyebrow> : null}
        <h1 className="m-0 max-w-[620px] type-hero-mobile text-balance md:type-hero">
          {title}
        </h1>
        {lede ? (
          <p className="m-0 max-w-[520px] type-lede text-pretty text-on-navy-muted">
            {lede}
          </p>
        ) : null}
        {children ? (
          // No celular, botões lado a lado com largura igual.
          <div className="mt-3 grid auto-cols-fr grid-flow-col gap-3 md:flex md:flex-wrap">
            {children}
          </div>
        ) : null}
      </div>
    </section>
  )
}

export { Hero, type HeroProps }
