import * as React from "react"
import Image from "next/image"
import Link from "next/link"
import { cn } from "cn"

import selo from "@/public/brand/eternatus-selo.png"

type SiteFooterLink = { label: string; href: string }

// Rodapé do site público: `site-footer` com a régua `site-rule` de 3px em cima.
// Dentro, até 1120px como o SiteHeader: o selo, o nome da loja e a linha de
// apoio à esquerda; os links à direita. No celular empilha (marca em cima,
// links embaixo) e cada link tem 44px de alvo. Só no site público.
function SiteFooter({
  name,
  tagline = "Campeonatos de Pokémon TCG",
  links = [],
  className,
}: {
  /** Nome da loja ("Eternatus Card House"). */
  name: string
  /** Linha de apoio, em `on-navy-muted`. */
  tagline?: React.ReactNode
  /** Links do site, na ordem ("Eventos", "Sobre", "Legal e Termos"). */
  links?: SiteFooterLink[]
  className?: string
}) {
  return (
    <footer
      className={cn(
        "border-t-[3px] border-site-rule bg-site-footer px-6 text-on-navy md:px-8",
        className
      )}
    >
      <div className="mx-auto flex max-w-[1120px] flex-col items-start gap-3 py-7 md:flex-row md:items-center md:justify-between md:gap-4">
        <div className="flex items-center gap-3">
          <span className="flex size-10 flex-none items-center justify-center rounded-md bg-card p-1">
            <Image
              src={selo}
              alt=""
              width={32}
              height={32}
              className="size-8 object-contain"
            />
          </span>
          <div>
            <p className="m-0 type-small font-semibold">{name}</p>
            <p className="m-0 type-small text-on-navy-muted">{tagline}</p>
          </div>
        </div>
        {links.length > 0 ? (
          <nav aria-label="Rodapé" className="flex flex-wrap gap-x-5">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex min-h-11 items-center rounded-sm type-ui text-on-navy-muted no-underline hover:text-on-navy focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold md:min-h-0 md:py-1"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        ) : null}
      </div>
    </footer>
  )
}

export { SiteFooter, type SiteFooterLink }
