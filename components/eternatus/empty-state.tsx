import * as React from "react"
import { cn } from "cn"

// Lugar vazio dito com palavras: título h3, texto `ink-muted` e, se houver
// um próximo passo, uma ação. Ícone de traço da Lucide, opcional.
// Ritmo do canvas: ícone → título 16px, título → descrição 8px, descrição →
// ação 20px, nas duas variantes.
// `page`: tracejado sobre `card`, sozinho na página. `inline`: sem borda nem
// fundo, dentro de um Card (abaixo da faixa de filtros, por exemplo).
const VARIANT_CLASS = {
  page: "rounded-lg border border-dashed border-control-border bg-card px-6 py-12",
  // O Card da lista já tem 8px no pé: 32 + 8 dão os 40px da prancha.
  inline: "px-6 pt-12 pb-8",
} as const

function EmptyState({
  variant = "page",
  icon,
  title,
  description,
  children,
  className,
}: {
  /** `page` (padrão): tracejado sobre card. `inline`: sem borda nem fundo, dentro de um Card. */
  variant?: keyof typeof VARIANT_CLASS
  /** Ícone de traço (Lucide), 24px, sem preenchimento. */
  icon?: React.ReactNode
  /** "Nenhum campeonato por aqui". */
  title: React.ReactNode
  /** "Crie o primeiro para abrir as inscrições." */
  description?: React.ReactNode
  /** Ação opcional, em `Button`. */
  children?: React.ReactNode
  className?: string
}) {
  return (
    <div
      data-slot="empty-state"
      data-variant={variant}
      className={cn(
        "flex flex-col items-center text-center",
        VARIANT_CLASS[variant],
        className
      )}
    >
      {icon ? (
        <span
          aria-hidden
          className="flex size-10 items-center justify-center rounded-md bg-neutral-soft text-ink-muted [&_svg]:size-6 [&_svg]:stroke-[1.5]"
        >
          {icon}
        </span>
      ) : null}
      <h3 className={cn("m-0 type-h3 text-balance text-ink", icon ? "mt-4" : null)}>{title}</h3>
      {description ? (
        <p className="m-0 mt-2 max-w-[420px] type-body text-pretty text-ink-muted">
          {description}
        </p>
      ) : null}
      {children ? <div className="mt-5 flex flex-wrap justify-center gap-3">{children}</div> : null}
    </div>
  )
}

export { EmptyState }
