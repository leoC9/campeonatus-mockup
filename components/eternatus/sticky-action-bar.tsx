"use client"

import * as React from "react"
import { cn } from "cn"

// Barra do CTA das telas públicas. No celular fica no fim da tela, à frente do
// conteúdo, durante toda a rolagem, do começo ao fim da página; a partir de 768px
// é uma linha comum da página.
// `children`: um `Button block`. A barra vai por último, fora das margens da
// página, num pai que ocupa a tela toda: ela só gruda dentro dele, e no celular
// nada vem depois (não há rodapé).
// Com `hideWhenInView`, a barra some no celular enquanto qualquer parte do
// elemento com esse id está na tela, acima da barra (ex.: o "Ver standings" some
// quando o standings aparece). Volta quando ele sai.
function StickyActionBar({
  hint,
  hideWhenInView,
  children,
  className,
}: {
  /** Linha curta acima do botão ("R$ 25,00 no balcão · 18 de 24 vagas"). */
  hint?: React.ReactNode
  /** Id do elemento que esconde a barra enquanto aparece na tela. */
  hideWhenInView?: string
  children: React.ReactNode
  className?: string
}) {
  const hidden = useInView(hideWhenInView)

  return (
    <div
      data-slot="sticky-action-bar"
      data-hidden={hidden ? "" : undefined}
      className={cn(
        "sticky bottom-0 z-40 flex flex-col gap-1 border-t border-line bg-cream px-4 pt-3 pb-[calc(12px+env(safe-area-inset-bottom))] max-md:data-hidden:hidden md:static md:z-auto md:border-0 md:bg-transparent md:p-0",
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
  )
}

/** Verdadeiro enquanto alguma parte do elemento `id` está na tela, acima da barra. */
function useInView(id: string | undefined) {
  // Com id, começa oculta: o servidor não sabe onde o elemento está, e a barra não pisca sobre ele
  // antes da hidratação. O observer mostra a barra se o elemento não estiver na tela.
  const [inView, setInView] = React.useState(Boolean(id))

  React.useEffect(() => {
    if (!id) return
    const target = document.getElementById(id)
    if (!target) return
    const observer = new IntersectionObserver(
      (entries) => {
        // Numa rolagem rápida, um callback traz várias mudanças do mesmo alvo: vale a última.
        const entry = entries.at(-1)
        if (entry) setInView(entry.isIntersecting)
      },
      // A faixa de baixo é a da barra (com hint, ~90px): o que fica atrás dela não conta.
      { rootMargin: "0px 0px -96px 0px" }
    )
    observer.observe(target)
    return () => observer.disconnect()
  }, [id])

  return inView
}

export { StickyActionBar }
