import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "cn"
import { Slot } from "radix-ui"

import selo from "@/public/brand/eternatus-selo.png"

// Cabeçalho do site público (a Topbar do ADR 0018 do app): fundo `site`, 64px,
// borda `line` embaixo, até 1120px. À esquerda, o link para a home com o selo
// de 32px e o nome da loja em `h3` (o nome some abaixo de `sm`); à direita, a
// navegação com `SiteNavLink`.
function SiteHeader({
  homeHref = "/",
  name = "Eternatus",
  children,
  className,
}: {
  /** Destino do selo e do nome. */
  homeHref?: string
  /** Nome ao lado do selo. Some abaixo de `sm`, mas continua no nome do link. */
  name?: string
  /** Os links de navegação (`SiteNavLink`), na ordem. */
  children?: React.ReactNode
  className?: string
}) {
  return (
    <header
      data-slot="site-header"
      className={cn("border-b border-line bg-site px-6 md:px-8", className)}
    >
      <div className="mx-auto flex h-16 max-w-[1120px] items-center justify-between gap-2 sm:gap-3">
        <Link
          href={homeHref}
          aria-label={`${name}, início`}
          className="-ml-1 inline-flex items-center gap-2 rounded-md p-1 text-ink no-underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800"
        >
          <Image
            src={selo}
            alt=""
            width={32}
            height={32}
            loading="eager"
            className="size-8 flex-none object-contain"
          />
          <span className="hidden type-h3 sm:inline">{name}</span>
        </Link>
        {children ? (
          <nav aria-label="Principal" className="flex items-center gap-0.5 sm:gap-1">
            {children}
          </nav>
        ) : null}
      </div>
    </header>
  )
}

// Link de navegação do `SiteHeader`: `ui` médio em `ink-muted`; hover `ink`
// sobre `card-hover`; a página atual (`aria-current="page"`) em `ink` semibold
// sobre `info-soft`. Alvo de 44px abaixo de `md` e 36px no desktop.
// Com `asChild`, empresta o estilo ao filho (o `Link` do Next).
function SiteNavLink({
  asChild = false,
  className,
  ...props
}: React.ComponentProps<"a"> & { asChild?: boolean }) {
  const Comp = asChild ? Slot.Root : "a"

  return (
    <Comp
      data-slot="site-nav-link"
      className={cn(
        "inline-flex min-h-11 items-center rounded-md px-2 type-ui font-medium text-ink-muted no-underline transition-colors hover:bg-card-hover hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 motion-reduce:transition-none aria-[current=page]:bg-info-soft aria-[current=page]:font-semibold aria-[current=page]:text-ink sm:px-2.5 md:min-h-9",
        className
      )}
      {...props}
    />
  )
}

export { SiteHeader, SiteNavLink }
