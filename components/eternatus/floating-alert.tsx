"use client"

import * as React from "react"
import { cn } from "cn"
import { CheckIcon } from "lucide-react"

import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

type FloatingNotice = {
  /** O que aconteceu: "Evento criado". */
  title: string
  /** Em quê, numa linha: "Liguinha #25 ficou como rascunho.". */
  text?: string
  /** Uma ação, em `Button variant="link" size="sm"`: "Editar", "Ver na lista". */
  action?: React.ReactNode
}

const DURATION = 8000

// Confirmação que flutua no topo e some sozinha em 8 segundos. Espera enquanto
// o mouse ou o foco está em cima. Fica montado sempre: a região `status`
// precisa existir antes do texto para o leitor de tela anunciar.
function FloatingAlert({
  notice,
  onClose,
  className,
}: {
  /** O aviso na tela; `null` esconde. Guarde em estado: cada objeto novo recomeça a contagem. */
  notice: FloatingNotice | null
  onClose: () => void
  /** Posição: com a Sidebar de 200px, `left-50` centraliza no conteúdo. */
  className?: string
}) {
  const box = React.useRef<HTMLDivElement>(null)
  const timer = React.useRef<number | undefined>(undefined)
  const cameFrom = React.useRef<HTMLElement | null>(null)
  const latestClose = React.useRef(onClose)
  React.useEffect(() => {
    latestClose.current = onClose
  })

  const hold = React.useCallback(() => window.clearTimeout(timer.current), [])
  const count = React.useCallback(() => {
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => latestClose.current(), DURATION)
  }, [])

  React.useEffect(() => {
    if (!notice) return
    // Um aviso novo pode entrar já com o mouse ou o foco em cima.
    const el = box.current
    if (!el?.matches(":hover") && !el?.contains(document.activeElement)) count()
    return hold
  }, [notice, count, hold])

  return (
    <div
      data-slot="floating-alert"
      role="status"
      className={cn(
        "pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4",
        className
      )}
    >
      {notice ? (
        <div
          ref={box}
          onMouseEnter={hold}
          onMouseLeave={(e) => {
            if (!e.currentTarget.contains(document.activeElement)) count()
          }}
          onFocus={(e) => {
            hold()
            const from = e.relatedTarget
            if (from instanceof HTMLElement && !e.currentTarget.contains(from)) cameFrom.current = from
          }}
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.matches(":hover")) count()
          }}
          className="pointer-events-auto max-w-full rounded-lg shadow-panel md:max-w-140"
        >
          {/* A região `status` é a de fora; duas fariam o leitor de tela repetir. */}
          <Alert
            role={undefined}
            title={notice.title}
            icon={<CheckIcon aria-hidden />}
            action={
              <>
                {notice.action}
                <Button
                  variant="link"
                  size="sm"
                  onClick={() => {
                    const back = cameFrom.current
                    cameFrom.current = null
                    onClose()
                    if (back?.isConnected) back.focus({ preventScroll: true })
                  }}
                >
                  Fechar
                </Button>
              </>
            }
            // Compacto: no desktop, texto à esquerda e ações à direita; no celular,
            // ações embaixo com 44px de toque.
            className="px-4 py-2.5 wrap-anywhere max-md:[&_[data-slot=alert-action]]:-mt-2 max-md:[&_[data-slot=alert-action]]:-mb-2 max-md:[&_[data-slot=alert-action]]:-ml-1 max-md:[&_[data-slot=button]]:py-3 md:[&>div]:grid md:[&>div]:grid-cols-[minmax(0,1fr)_auto] md:[&>div]:items-center md:[&>div]:gap-x-4 md:[&>div]:gap-y-0 md:[&_[data-slot=alert-action]]:col-start-2 md:[&_[data-slot=alert-action]]:row-span-2 md:[&_[data-slot=alert-action]]:row-start-1 md:[&_[data-slot=alert-action]]:mt-0 md:[&_[data-slot=alert-action]]:flex-nowrap md:[&_[data-slot=alert-action]]:gap-4 md:[&_[data-slot=alert-description]]:truncate"
          >
            {notice.text}
          </Alert>
        </div>
      ) : null}
    </div>
  )
}

export { FloatingAlert, type FloatingNotice }
