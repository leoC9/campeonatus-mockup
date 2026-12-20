import * as React from "react"
import { cn } from "cn"

import pattern from "@/public/brand/eternatus-pattern.png"

// Chão do site público: `site` com o brasão da loja repetido a 7%. Ocupa a área
// entre o SiteHeader e o SiteFooter e cresce até o rodapé (`flex: 1 0 auto`; o
// pai é uma coluna flex). O padrão é um ::before absoluto, atrás do conteúdo e
// sem receber clique; sai na impressão e com `prefers-contrast: more`.
// `overflow-clip` em vez de `overflow-hidden`: não vira contêiner de rolagem,
// e o `position: sticky` do conteúdo continua funcionando.
// Só no site público: o backoffice continua `paper`/`cream`.
function SiteSurface({
  as: Component = "div",
  children,
  className,
  style,
}: {
  /** `main` quando a superfície é a área principal da página (o SiteShell). */
  as?: "div" | "main"
  children?: React.ReactNode
  className?: string
  style?: React.CSSProperties
}) {
  return (
    <Component
      data-slot="site-surface"
      className={cn(
        "relative isolate flex-[1_0_auto] overflow-clip bg-site",
        "before:pointer-events-none before:absolute before:inset-0 before:bg-(image:--site-pattern) before:bg-size-[112px_112px] before:bg-repeat before:opacity-7 before:content-['']",
        "print:before:hidden contrast-more:before:hidden",
        className
      )}
      style={
        {
          "--site-pattern": `url(${pattern.src})`,
          ...style,
        } as React.CSSProperties
      }
    >
      <div className="relative">{children}</div>
    </Component>
  )
}

export { SiteSurface }
