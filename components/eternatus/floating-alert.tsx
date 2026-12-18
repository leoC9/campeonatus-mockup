"use client"

import * as React from "react"
import { cn } from "cn"
import { CheckIcon, XIcon } from "lucide-react"
import { ToastContainer, toast, type ToastContentProps } from "react-toastify/unstyled"

import { Alert } from "@/components/ui/alert"
import { Button } from "@/components/ui/button"

type FloatingNotice = {
  /** O que aconteceu: "Evento criado". */
  title: string
  /** Em quê, numa linha: "Liguinha #25 ficou como rascunho.". */
  text?: string
  /** Só quando o resultado não está à vista: "Ver na lista". */
  action?: { label: string; onClick: () => void }
}

const ID = "floating-alert"

// O aviso mais novo. Fica aqui, e não na fila da lib, para valer também quando
// vários chegam antes de o `FloatingAlert` montar.
let latest: { notice: FloatingNotice; turn: number } | undefined

// Mostra o aviso no `FloatingAlert` da página. Um por vez: o novo troca o que
// está na tela e recomeça a contagem. Pode vir antes de navegar, com o
// `FloatingAlert` no layout.
function notify(notice: FloatingNotice) {
  latest = { notice, turn: (latest?.turn ?? 0) + 1 }
  // A `key` nova faz o leitor de tela anunciar até um aviso igual ao anterior.
  const render = ({ closeToast }: ToastContentProps) =>
    latest ? <Notice key={latest.turn} notice={latest.notice} close={closeToast} /> : null
  if (toast.isActive(ID)) toast.update(ID, { render })
  else toast(render, { toastId: ID, ariaLabel: "Aviso" })
}

// Só no backoffice e só para sucesso: erro nunca some sozinho, vai no `Alert`.
// Confirmação que flutua no topo e some sozinha em 8 segundos. Espera enquanto
// o mouse ou o foco está em cima. Fila, tempo e atalho (Alt+T) são do
// react-toastify, na versão sem estilo; o visual é o `Alert`. Uma vez por
// layout, montado sempre: é a região que o leitor de tela acompanha.
function FloatingAlert({
  className,
}: {
  /** Posição. Com a `Sidebar` fixa na lateral, ele já centraliza no conteúdo. */
  className?: string
}) {
  const cameFrom = React.useRef<HTMLElement | null>(null)

  return (
    <div
      data-slot="floating-alert"
      onFocus={(e) => {
        toast.pause({ id: ID })
        const from = e.relatedTarget
        if (from instanceof HTMLElement && !e.currentTarget.contains(from)) cameFrom.current = from
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget) && !e.currentTarget.querySelector(":hover"))
          toast.play({ id: ID })
      }}
      onMouseLeave={(e) => {
        // O react-toastify retoma ao sair o mouse; com o foco dentro, segue parado.
        if (e.currentTarget.contains(document.activeElement)) toast.pause({ id: ID })
      }}
      onKeyDown={(e) => {
        // No Esc, o react-toastify retoma a contagem mesmo com o foco no aviso.
        if (e.key === "Escape") e.nativeEvent.stopPropagation()
      }}
      onClick={(e) => {
        // Fechar tira do lugar o botão com o foco: ele volta para onde estava,
        // a não ser que a ação já o tenha levado a outro lugar.
        if (!(e.target as Element).closest("[data-slot=button]")) return
        if (!e.currentTarget.contains(document.activeElement)) return
        const back = cameFrom.current
        cameFrom.current = null
        if (back?.isConnected) back.focus({ preventScroll: true })
      }}
    >
      <ToastContainer
        position="top-center"
        autoClose={8000}
        transition={false}
        closeButton={false}
        icon={false}
        draggable={false}
        pauseOnFocusLoss={false}
        role="group"
        aria-label="Avisos, Alt+T"
        hideProgressBar
        // A contagem é esta animação: sem ela, o aviso não some.
        progressClassName="animate-[floating-alert-timer_8s_linear_forwards]"
        className={cn(
          // Com a Sidebar fixa na lateral (`sticky`, o padrão), centraliza no conteúdo e acompanha
          // quando ela recolhe. Numa vitrine com a Sidebar `static`, fica no centro da tela.
          "pointer-events-none fixed inset-x-0 top-6 z-50 flex justify-center px-4 outline-none transition-[left] duration-200 in-[body:has([data-slot=sidebar].sticky)]:left-63 in-[body:has([data-slot=sidebar].sticky[data-collapsed])]:left-16 motion-reduce:transition-none",
          className
        )}
        toastClassName="pointer-events-auto max-w-full rounded-lg shadow-panel focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-navy-800 md:max-w-140"
      />
    </div>
  )
}

function Notice({ notice, close }: { notice: FloatingNotice; close: () => void }) {
  const { title, text, action } = notice
  return (
    <Alert
      // A região que anuncia é a do `FloatingAlert`; duas fariam o leitor de tela repetir.
      role={undefined}
      title={title}
      icon={<CheckIcon aria-hidden />}
      action={
        <>
          {action ? (
            <Button
              variant="link"
              size="sm"
              onClick={() => {
                action.onClick()
                close()
              }}
            >
              {action.label}
            </Button>
          ) : null}
          <Button variant="ghost" size="icon" aria-label="Fechar" onClick={close}>
            <XIcon aria-hidden />
          </Button>
        </>
      }
      // Compacto: texto à esquerda, X à direita.
      className="py-2.5 pr-2 pl-4 wrap-anywhere [&_[data-slot=alert-action]]:col-start-2 [&_[data-slot=alert-action]]:row-span-2 [&_[data-slot=alert-action]]:row-start-1 [&_[data-slot=alert-action]]:mt-0 [&_[data-slot=alert-action]]:flex-nowrap [&_[data-slot=alert-action]]:items-center [&>div]:grid [&>div]:grid-cols-[minmax(0,1fr)_auto] [&>div]:items-center [&>div]:gap-x-4 [&>div]:gap-y-0 [&>svg]:mt-1 md:[&_[data-slot=alert-description]]:truncate"
    >
      {text}
    </Alert>
  )
}

export { FloatingAlert, notify, type FloatingNotice }
