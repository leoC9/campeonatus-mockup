"use client"

import { useState } from "react"

import { ActionMenu, ConfirmDialog } from "@/components/eternatus"

// Demo da home: o ConfirmDialog vive fora do menu e é controlado, então o
// foco volta para o "⋯" quando a janela fecha.
export function ActionMenuDemo({ player, pending = false }: { player: string; pending?: boolean }) {
  const [dropping, setDropping] = useState(false)

  return (
    <>
      <ActionMenu
        label={`Ações de ${player}`}
        items={[
          { label: "Editar", onSelect: () => {} },
          {
            label: "Limpar resultado",
            onSelect: () => {},
            disabledReason: pending ? "A mesa ainda não tem resultado." : undefined,
          },
          { label: "Dropar", tone: "danger", onSelect: () => setDropping(true) },
        ]}
      />
      <ConfirmDialog
        open={dropping}
        onOpenChange={setDropping}
        action={`dropar ${player} da Liguinha #24`}
        consequence="O jogador sai dos pareamentos a partir da próxima rodada. Os pontos até aqui ficam no standings."
        confirmLabel="Dropar jogador"
      />
    </>
  )
}
