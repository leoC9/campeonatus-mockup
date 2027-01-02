import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// Só o principal é preenchido; o resto é outline ou sem borda. Cantos radius-md, nunca pílula.
const buttonVariants = cva(
  "group/button inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-md border font-medium whitespace-nowrap transition-colors select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 disabled:pointer-events-none disabled:opacity-45 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg]:stroke-[1.5]",
  {
    variants: {
      variant: {
        // A ação principal da tela. Uma por tela. Desabilitado, vira neutro em vez de apagar:
        // o texto pode ser o próprio recado ("Vagas esgotadas") e precisa ser lido.
        // `data-disabled`: a mesma cara sem `disabled`, para o botão não perder o foco.
        primary:
          "border-navy-800 bg-navy-800 text-on-navy hover:border-navy-700 hover:bg-navy-700 disabled:border-line disabled:bg-neutral-soft disabled:text-neutral-ink disabled:opacity-100 data-disabled:pointer-events-none data-disabled:border-line data-disabled:bg-neutral-soft data-disabled:text-neutral-ink",
        // "Cancelar", "Importar da anterior".
        secondary:
          "border-control-border bg-card text-ink hover:bg-neutral-soft",
        // Ação de linha em tabela ou cartão ("Abrir", "Standings", "Drop").
        link: "h-auto! border-transparent bg-transparent px-1! text-info-ink underline-offset-3 hover:underline",
        // Botão só com ícone numa linha de tabela. Fundo translúcido: funciona sobre a linha em hover.
        // Bloqueado com motivo: `aria-disabled` (continua no teclado), com o motivo em Tooltip.
        ghost:
          "border-transparent bg-transparent text-ink-muted hover:bg-navy-800/8 hover:text-navy-800 aria-disabled:cursor-not-allowed aria-disabled:bg-transparent aria-disabled:text-ink-muted/45",
        // Tira algo que dá para pôr de volta ("Remover" a imagem). O que não volta usa ConfirmDialog.
        "danger-ghost":
          "border-transparent bg-transparent text-danger-ink hover:bg-danger-soft/45",
        // hero-ghost: só no Sair do rodapé da Sidebar, em size="sm", sobre navy-800.
        "hero-ghost":
          "border-on-navy-muted bg-transparent text-on-navy hover:bg-on-navy/8 focus-visible:outline-gold",
      },
      size: {
        md: "h-11 px-6 type-body font-medium",
        // 44px no celular, 32px no desktop, como o `icon`.
        sm: "h-11 px-3 type-small font-medium md:h-8",
        // Só ícone, com `aria-label`: 44px no celular, 32px no desktop.
        icon: "size-11 md:size-8",
        // Só ícone, ao lado de botões `md` (a engrenagem do cabeçalho do Hub): 44px em todas as
        // larguras, com o ícone em 20px para não sumir no quadrado.
        "icon-md": "size-11 [&_svg:not([class*='size-'])]:size-5",
      },
      block: {
        true: "flex w-full",
        false: "",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
      block: false,
    },
  }
)

function Button({
  className,
  variant = "primary",
  size = "md",
  block = false,
  asChild = false,
  type = "button",
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      type={asChild ? undefined : type}
      className={cn(buttonVariants({ variant, size, block, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
