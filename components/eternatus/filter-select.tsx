"use client"

import * as React from "react"
import { cn } from "cn"
import { CheckIcon, ChevronDownIcon } from "lucide-react"
import { Select as SelectPrimitive } from "radix-ui"

import { keyboardOutline, keyboardOutlineItem } from "@/components/ui/keyboard-outline"

type FilterOption = { value: string; label: string }

// Filtro de lista com opção única: "Situação: Todos". A primeira opção é o
// padrão; com outra escolhida, o filtro em uso fica em `info-soft`, texto
// `info-ink` e borda `info-ink` a 20%.
function FilterSelect({
  label,
  options,
  value,
  onChange,
  disabled = false,
  id,
  className,
}: {
  /** O que o filtro separa: "Situação", "Formato". */
  label: string
  /** A primeira é o padrão, sem filtro: "Todos". Nenhum `value` pode ser vazio. */
  options: FilterOption[]
  value: string
  onChange: (value: string) => void
  disabled?: boolean
  id?: string
  className?: string
}) {
  const current = options.find((o) => o.value === value) ?? options[0]
  const active = current !== options[0]

  return (
    <SelectPrimitive.Root value={current?.value} onValueChange={onChange} disabled={disabled}>
      <SelectPrimitive.Trigger
        id={id}
        data-slot="filter-select"
        data-active={active || undefined}
        aria-label={`${label}: ${current?.label ?? ""}`}
        className={cn(
          "group inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-md border border-control-border bg-card pr-3.5 pl-4 type-ui whitespace-nowrap text-ink transition-colors hover:bg-info-soft/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 disabled:pointer-events-none disabled:opacity-45 not-data-active:data-[state=open]:border-navy-800 not-data-active:data-[state=open]:bg-card data-active:border-info-ink/20 data-active:bg-info-soft data-active:text-info-ink data-active:hover:bg-info-soft-hover md:h-9",
          className
        )}
      >
        <span>
          <span className="text-ink-muted group-data-active:text-current">{label}:</span>{" "}
          <span className="font-medium">{current?.label}</span>
        </span>
        <ChevronDownIcon
          aria-hidden
          className="size-4 shrink-0 stroke-[1.5] text-ink-muted transition-transform group-data-active:text-current group-data-[state=open]:rotate-180 motion-reduce:transition-none"
        />
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          data-slot="filter-select-content"
          aria-label={label}
          position="popper"
          align="start"
          sideOffset={6}
          collisionPadding={16}
          {...keyboardOutline}
          className="group/menu z-50 max-h-(--radix-select-content-available-height) min-w-(--radix-select-trigger-width) overflow-hidden rounded-md border border-line bg-card text-ink shadow-panel"
        >
          <SelectPrimitive.Viewport className="min-w-46 p-1.5">
            {options.map((option) => (
              <SelectPrimitive.Item
                key={option.value}
                value={option.value}
                className={cn(
                  "flex min-h-11 cursor-pointer items-center justify-between gap-2 rounded-sm p-2 type-ui select-none data-highlighted:bg-info-soft/45 data-[state=checked]:font-medium data-[state=checked]:text-navy-800 md:min-h-9",
                  keyboardOutlineItem
                )}
              >
                <SelectPrimitive.ItemText>{option.label}</SelectPrimitive.ItemText>
                <SelectPrimitive.ItemIndicator>
                  <CheckIcon aria-hidden className="size-4 stroke-[1.5]" />
                </SelectPrimitive.ItemIndicator>
              </SelectPrimitive.Item>
            ))}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}

export { FilterSelect, type FilterOption }
