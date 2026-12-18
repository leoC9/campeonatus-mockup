"use client"

import * as React from "react"
import { cn } from "cn"

// Barra do CTA das telas públicas. No celular fica fixa no rodapé, acima da
// área segura do aparelho; a partir de 768px entra no fluxo da página.
// `children`: um `Button block`. O espaçador evita que a barra cubra o fim
// do conteúdo. Com `hideWhenInView`, a barra some no celular quando o
// elemento com esse id chega à metade de cima da tela (ex.: o "Ver standings"
// some quando o standings aparece) e volta se a pessoa rolar para cima.
function StickyActionBar({
  hint,
  hideWhenInView,
  children,
  className,
}: {
  /** Linha curta acima do botão ("R$ 25,00 no balcão · 18 de 24 vagas"). */
  hint?: React.ReactNode
  /** Id do elemento que, ao chegar à metade de cima da tela, esconde a barra. */
  hideWhenInView?: string
  children: React.ReactNode
  className?: string
}) {
  const hidden = useReached(hideWhenInView)

  return (
    <>
      <div
        aria-hidden
        data-slot="sticky-action-bar-spacer"
        className={cn(
          "md:hidden",
          hint
            ? "h-[calc(90px+env(safe-area-inset-bottom))]"
            : "h-[calc(68px+env(safe-area-inset-bottom))]"
        )}
      />
      <div
        data-slot="sticky-action-bar"
        data-hidden={hidden ? "" : undefined}
        className={cn(
          "fixed inset-x-0 bottom-0 z-40 flex flex-col gap-1 border-t border-line bg-cream px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] max-md:data-hidden:hidden md:static md:z-auto md:border-0 md:bg-transparent md:p-0",
          className
        )}
      >
        {hint ? (
          <p className="m-0 type-small text-ink-muted tabular-nums">{hint}</p>
        ) : null}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          {children}
        </div>
      </div>
    </>
  )
}

/** Verdadeiro com o elemento `id` na metade de cima da tela ou já acima dela. */
function useReached(id: string | undefined) {
  const [reached, setReached] = React.useState(false)

  React.useEffect(() => {
    if (!id) return
    const target = document.getElementById(id)
    if (!target) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        // Fora da faixa, conta como alcançado se o elemento já subiu além da tela.
        setReached(entry.isIntersecting || entry.boundingClientRect.top < 0)
      },
      { rootMargin: "0px 0px -50% 0px" }
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [id])

  return reached
}

export { StickyActionBar }
