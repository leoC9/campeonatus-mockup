"use client"

import { dismissNotice, notify } from "@/components/eternatus"
import { Button } from "@/components/ui/button"

// Demo da home: a falha de envio de um formulário do site. O aviso aparece no
// `FloatingAlert` da página, que fica na lista de eventos.
export function SendErrorDemo() {
  return (
    <div className="flex flex-wrap gap-3">
      <Button
        variant="secondary"
        onClick={() =>
          notify({
            tone: "danger",
            title: "Não foi possível enviar",
            text: "Confira sua internet e tente de novo.",
          })
        }
      >
        Simular falha de envio
      </Button>
      <Button variant="link" onClick={dismissNotice}>
        Tirar o aviso
      </Button>
    </div>
  )
}
