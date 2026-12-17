import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

// Cartão `card` sobre `cream`: borda `line`, radius-lg, no máximo shadow-card.
// Padding space-4 no celular, space-5 (24px) no desktop.
const cardVariants = cva(
  "flex flex-col gap-1.5 rounded-lg border border-line bg-card p-4 text-ink shadow-card md:p-6",
  {
    variants: {
      // O cartão inteiro é um link (`asChild` + `<a>`/`<Link>`): borda `navy-800`
      // e fundo `info-soft` a 45% sobre `card` no hover; anel `ring` no foco.
      interactive: {
        true: "cursor-pointer transition-colors hover:border-navy-800 hover:bg-[color-mix(in_srgb,var(--info-soft)_45%,var(--card))] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring motion-reduce:transition-none",
        false: "",
      },
    },
    defaultVariants: {
      interactive: false,
    },
  }
)

function Card({
  className,
  interactive = false,
  asChild = false,
  ...props
}: React.ComponentProps<"div"> &
  VariantProps<typeof cardVariants> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "div"

  return (
    <Comp
      data-slot="card"
      data-interactive={interactive || undefined}
      className={cn(cardVariants({ interactive }), className)}
      {...props}
    />
  )
}

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn("flex items-center justify-between gap-2", className)}
      {...props}
    />
  )
}

function CardTitle({ className, ...props }: React.ComponentProps<"h3">) {
  return (
    <h3
      data-slot="card-title"
      className={cn("mt-1 type-h3 text-balance wrap-anywhere text-ink", className)}
      {...props}
    />
  )
}

function CardDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="card-description"
      className={cn("type-small text-ink-muted", className)}
      {...props}
    />
  )
}

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={className} {...props} />
}

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn(
        "mt-3 flex items-center justify-between border-t border-line pt-3 type-small text-ink-muted",
        className
      )}
      {...props}
    />
  )
}

export {
  Card,
  cardVariants,
  CardHeader,
  CardFooter,
  CardTitle,
  CardDescription,
  CardContent,
}
