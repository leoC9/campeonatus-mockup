"use client"

import * as React from "react"
import { cn } from "cn"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

type ScoreOption<Value extends string = string> = {
  value: Value
  /** O placar, com meia-risca: "2–1". Ou o texto: "Empate". */
  label: string
  /** O que o leitor de tela fala: "2 a 1, vitória de pedro.hbk". Sem ele, o `label`. */
  ariaLabel?: string
  /** Opção de texto, e não de placar: "Empate". Fica menor que os números. */
  text?: boolean
}

// O placar de uma partida em um clique: opções lado a lado, da mesma largura, em
// que se escolhe uma. É um grupo de rádio: um Tab entra nele e as setas trocam a
// escolha. Com `value={null}`, nada marcado.
function ScorePicker<Value extends string = string>({
  options,
  label,
  value,
  defaultValue,
  onChange,
  disabled = false,
  className,
}: {
  /** Na ordem da tela. O número de colunas é o de opções: 3 na Bo1, 5 na Bo3, 7 na Bo5. */
  options: ScoreOption<Value>[]
  /** Nome acessível do grupo: "Placar da partida". */
  label: string
  /** `null` é nada escolhido. */
  value?: Value | null
  defaultValue?: Value
  onChange?: (value: Value) => void
  disabled?: boolean
  className?: string
}) {
  // O Radix marca a opção quando o foco chega nela, num `setTimeout`, e só com a seta
  // ainda apertada. Num toque muito rápido, ou com a página travada, a tecla já subiu:
  // o foco andaria sem a escolha. `released` é esse caso, e só nele a opção é marcada aqui.
  const arrow = React.useRef<"idle" | "pressed" | "released">("idle")

  return (
    <RadioGroupPrimitive.Root
      data-slot="score-picker"
      aria-label={label}
      value={value}
      defaultValue={defaultValue}
      onValueChange={(next) => onChange?.(next as Value)}
      disabled={disabled}
      onKeyDown={(event) => {
        const modified = event.ctrlKey || event.metaKey || event.altKey || event.shiftKey
        arrow.current = event.key.startsWith("Arrow") && !modified ? "pressed" : "idle"
      }}
      onKeyUp={() => {
        if (arrow.current === "pressed") arrow.current = "released"
      }}
      className={cn("relative grid w-full auto-cols-fr grid-flow-col gap-2", className)}
    >
      {options.map((option) => (
        <RadioGroupPrimitive.Item
          key={option.value}
          value={option.value}
          aria-label={option.ariaLabel}
          onFocus={(event) => {
            const missed = arrow.current === "released"
            arrow.current = "idle"
            if (missed) event.currentTarget.click()
          }}
          data-slot="score-picker-item"
          className={cn(
            "flex h-14 min-w-0 cursor-pointer items-center justify-center rounded-md border border-control-border bg-card text-ink tabular-nums transition-colors hover:bg-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 disabled:pointer-events-none disabled:opacity-45 data-[state=checked]:border-2 data-[state=checked]:border-navy-800 data-[state=checked]:bg-info-soft data-[state=checked]:text-info-ink",
            option.text
              ? // Na Bo5 são sete colunas, e "Empate" não cabe em 15px numa janela de 480px.
                cn("font-medium", options.length > 5 ? "type-small" : "type-body")
              : "type-h3"
          )}
        >
          {option.label}
        </RadioGroupPrimitive.Item>
      ))}
    </RadioGroupPrimitive.Root>
  )
}

export { ScorePicker, type ScoreOption }
