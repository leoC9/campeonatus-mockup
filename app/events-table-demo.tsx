"use client"

import { useState } from "react"
import { GlobeCheckIcon, GlobeIcon } from "lucide-react"

import { ActionMenu, ConfirmDialog, DataTable, type DataTableSort } from "@/components/eternatus"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

type EventRow = {
  id: number
  name: string
  startsAt: string
  date: string
  published: boolean
  live?: boolean
}

const initial: EventRow[] = [
  { id: 24, name: "Liguinha Eternatus #24", startsAt: "2026-09-18", date: "18/09 · 19h30", published: true, live: true },
  { id: 25, name: "Liguinha Eternatus #25", startsAt: "2026-09-25", date: "25/09 · 19h30", published: true },
  { id: 26, name: "Liguinha Eternatus #26", startsAt: "2026-10-02", date: "02/10 · 19h30", published: false },
]

// Demo da home: ordena, publica com confirmação e destaca a linha que mudou.
export function EventsTableDemo() {
  const [rows, setRows] = useState(initial)
  const [sort, setSort] = useState<DataTableSort>({ key: "startsAt", direction: "asc" })
  const [changed, setChanged] = useState<number | null>(null)
  const [asking, setAsking] = useState<{ action: "publish" | "delete"; row: EventRow } | null>(null)

  const sign = sort.direction === "asc" ? 1 : -1
  const key = sort.key === "name" ? "name" : "startsAt"
  const sorted = [...rows].sort((a, b) => sign * a[key].localeCompare(b[key], "pt-BR"))

  return (
    <Card className="px-0 pb-2 md:px-0 md:pb-2">
      <DataTable<EventRow>
        rows={sorted}
        sort={sort}
        onSortChange={setSort}
        rowHref={(row) => `#evento-${row.id}`}
        isRowHighlighted={(row) => row.id === changed}
        columns={[
          { key: "name", label: "Evento", sortable: true, rowLink: true },
          { key: "startsAt", label: "Data", numeric: true, sortable: true, render: (row) => row.date },
          {
            key: "status",
            label: "Situação",
            render: (row) =>
              row.live ? (
                <Badge tone="ready">Pronta para fechar</Badge>
              ) : (
                <Badge tone={row.published ? "info" : "outline"}>
                  {row.published ? "Publicado" : "Rascunho"}
                </Badge>
              ),
          },
          {
            key: "actions",
            label: "Ações",
            actions: true,
            render: (row) => (
              <>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={row.published ? `${row.name}: já publicado` : `Publicar ${row.name}`}
                      aria-disabled={row.published || undefined}
                      onClick={() => !row.published && setAsking({ action: "publish", row })}
                    >
                      {row.published ? <GlobeCheckIcon aria-hidden /> : <GlobeIcon aria-hidden />}
                    </Button>
                  </TooltipTrigger>
                  <TooltipContent>{row.published ? "Já publicado" : "Publicar"}</TooltipContent>
                </Tooltip>
                <ActionMenu
                  label={`Ações de ${row.name}`}
                  items={[
                    { label: "Editar", onSelect: () => setChanged(row.id) },
                    {
                      label: "Excluir",
                      tone: "danger",
                      onSelect: () => setAsking({ action: "delete", row }),
                      disabledReason: row.live ? "Campeonato em andamento" : undefined,
                    },
                  ]}
                />
              </>
            ),
          },
        ]}
      />
      <ConfirmDialog
        open={asking?.action === "publish"}
        onOpenChange={(open) => !open && setAsking(null)}
        title={`Publicar ${asking?.row.name}?`}
        consequence="O evento entra na agenda do site e abre as inscrições."
        confirmLabel="Publicar"
        tone="default"
        onConfirm={() => {
          if (!asking) return
          setRows(rows.map((row) => (row.id === asking.row.id ? { ...row, published: true } : row)))
          setChanged(asking.row.id)
        }}
      />
      <ConfirmDialog
        open={asking?.action === "delete"}
        onOpenChange={(open) => !open && setAsking(null)}
        title={`Excluir ${asking?.row.name}?`}
        consequence="O evento sai da lista e do site, com as inscrições. Não dá para desfazer."
        confirmLabel="Excluir"
        onConfirm={() => asking && setRows(rows.filter((row) => row.id !== asking.row.id))}
      />
    </Card>
  )
}
