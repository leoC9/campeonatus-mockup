"use client"

import { cn } from "cn"

import { Progress } from "@/components/ui/progress"

// Progresso compacto, dentro de um cartão: "Rodada 3 de 4" à esquerda (medium),
// "5 de 8 mesas" à direita (ink-muted), sobre a barra de 6px. Para o painel da
// rodada, com o número grande, use o ProgressCard.
// É "use client" porque passa uma função (getValueLabel) ao Progress, e um
// componente do servidor não pode fazer isso.
function ProgressLine({
  label,
  detail,
  value,
  max,
  className,
}: {
  /** "Rodada 3 de 4". Também é o nome acessível da barra. */
  label: string
  /** "5 de 8 mesas". Também é o valor lido da barra. */
  detail: string
  value: number
  max: number
  className?: string
}) {
  return (
    <div data-slot="progress-line" className={cn("flex flex-col gap-2", className)}>
      <div className="flex justify-between gap-3 type-ui tabular-nums">
        <span className="min-w-0 font-medium text-ink">{label}</span>
        <span className="shrink-0 text-ink-muted">{detail}</span>
      </div>
      <Progress
        value={value}
        max={max}
        aria-label={label}
        getValueLabel={() => detail}
      />
    </div>
  )
}

export { ProgressLine }
