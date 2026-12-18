/* eslint-disable @typescript-eslint/no-unused-vars -- props do Next são descartadas */
import * as React from "react"

// Substitui `next/link` no bundle do DS: um <a> comum. Repassa a `ref` porque o
// canvas roda React 18, e sem ela o Tooltip com `asChild` não acha o link.
const Link = React.forwardRef<
  HTMLAnchorElement,
  Omit<React.ComponentProps<"a">, "href"> & {
    href: string
    prefetch?: boolean
    replace?: boolean
    scroll?: boolean
  }
>(function Link({ href, prefetch: _prefetch, replace: _replace, scroll: _scroll, ...props }, ref) {
  return <a ref={ref} href={href} {...props} />
})

export default Link
