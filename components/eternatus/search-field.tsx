"use client"

import * as React from "react"
import { cn } from "cn"
import { SearchIcon } from "lucide-react"

import { Input } from "@/components/ui/input"

// Busca de uma lista, com a lupa dentro do campo. Borda navy com o foco e
// enquanto houver texto: mostra que a lista está filtrada.
function SearchField({
  label,
  value,
  onChange,
  placeholder = `${label}...`,
  className,
  ...props
}: Omit<React.ComponentProps<"input">, "onChange" | "value" | "type" | "ref"> & {
  /** Nome acessível e placeholder: "Buscar evento". */
  label: string
  value: string
  onChange: (value: string) => void
}) {
  return (
    <div data-slot="search-field" className={cn("relative w-full", className)}>
      <SearchIcon
        aria-hidden
        className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 stroke-[1.5] text-ink-muted"
      />
      <Input
        autoComplete="off"
        {...props}
        type="search"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={cn(
          "pl-9 type-ui hover:border-ink-muted focus-visible:border-navy-800 focus-visible:-outline-offset-2 md:h-9",
          value && "border-navy-800 hover:border-navy-800"
        )}
      />
    </div>
  )
}

export { SearchField }
