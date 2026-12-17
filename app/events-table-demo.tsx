"use client"

import { useRef, useState } from "react"
import { GlobeCheckIcon, GlobeIcon } from "lucide-react"

import {
  ActionMenu,
  ConfirmDialog,
  DataTable,
  EmptyState,
  FilterSelect,
  FloatingAlert,
  SearchField,
  notify,
  type DataTableSort,
} from "@/components/eternatus"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

type EventRow = {
  id: number
  name: string
  startsAt: string
  date: string
  format: "standard" | "glc"
  published: boolean
  live?: boolean
}

const initial: EventRow[] = [
  { id: 24, name: "Liguinha Eternatus #24", startsAt: "2026-09-18", date: "18/09 · 19h30", format: "standard", published: true, live: true },
  { id: 25, name: "Liguinha Eternatus #25", startsAt: "2026-09-25", date: "25/09 · 19h30", format: "standard", published: true },
  { id: 9, name: "Gym Leader Challenge #09", startsAt: "2026-09-27", date: "27/09 · 14h", format: "glc", published: true },
  { id: 26, name: "Liguinha Eternatus #26", startsAt: "2026-10-02", date: "02/10 · 19h30", format: "standard", published: false },
]

const statuses = [
  { value: "todos", label: "Todos" },
  { value: "andamento", label: "Em andamento" },
  { value: "rascunho", label: "Rascunho" },
  { value: "publicado", label: "Publicado" },
]
const formats = [
  { value: "todos", label: "Todos" },
  { value: "standard", label: "Standard" },
  { value: "glc", label: "GLC" },
]
const statusOf = (row: EventRow) =>
  row.live ? "andamento" : row.published ? "publicado" : "rascunho"

// Demo da home: busca, filtra, ordena, publica com confirmação, avisa e destaca a
// linha que mudou.
export function EventsTableDemo() {
  const [rows, setRows] = useState(initial)
  const [sort, setSort] = useState<DataTableSort>({ key: "startsAt", direction: "asc" })
  const [changed, setChanged] = useState<number | null>(null)
  const [asking, setAsking] = useState<{ action: "publish" | "delete"; row: EventRow } | null>(null)

  const [search, setSearch] = useState("")
  const filters = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState("todos")
  const [format, setFormat] = useState("todos")

  const matches = (row: EventRow) =>
    row.name.toLowerCase().includes(search.trim().toLowerCase()) &&
    (status === "todos" || statusOf(row) === status) &&
    (format === "todos" || row.format === format)
  function clearFilters() {
    setSearch("")
    setStatus("todos")
    setFormat("todos")
  }
  // Fora do filtro, a linha que mudou não está à vista: o aviso leva até ela.
  function changedTo(row: EventRow, title: string) {
    setChanged(row.id)
    notify({
      title,
      text: row.name,
      action: matches(row) ? undefined : { label: "Ver na lista", onClick: clearFilters },
    })
  }
  function duplicate(row: EventRow) {
    const id = Math.max(...rows.map((r) => r.id)) + 1
    const copy = { ...row, id, name: `${row.name} (cópia)`, published: false, live: false }
    setRows([...rows, copy])
    changedTo(copy, "Cópia criada como rascunho")
  }

  const sign = sort.direction === "asc" ? 1 : -1
  const key = sort.key === "name" ? "name" : "startsAt"
  const sorted = rows.filter(matches).sort((a, b) => sign * a[key].localeCompare(b[key], "pt-BR"))

  return (
    <Card className="gap-2 px-0 pt-0 pb-2 md:px-0 md:pt-0 md:pb-2">
      <div
        ref={filters}
        className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3 md:px-6"
      >
        <SearchField label="Buscar evento" value={search} onChange={setSearch} className="md:w-72" />
        <FilterSelect label="Situação" options={statuses} value={status} onChange={setStatus} />
        <FilterSelect label="Formato" options={formats} value={format} onChange={setFormat} />
      </div>
      <DataTable<EventRow>
        rows={sorted}
        sort={sort}
        onSortChange={setSort}
        rowHref={(row) => `#evento-${row.id}`}
        isRowHighlighted={(row) => row.id === changed}
        columns={[
          { key: "name", label: "Evento", width: "42%", sortable: true, rowLink: true },
          { key: "startsAt", label: "Data", width: "20%", numeric: true, sortable: true, render: (row) => row.date },
          {
            key: "status",
            label: "Situação",
            width: "20%",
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
                    { label: "Duplicar", onSelect: () => duplicate(row) },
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
      {sorted.length ? null : (
        <div className="px-4 pb-2 md:px-6 md:pb-4">
          <EmptyState
            title="Nenhum evento encontrado"
            description="Tente outro nome ou troque o filtro."
          >
            <Button
              variant="secondary"
              onClick={() => {
                clearFilters()
                // O botão some com o filtro: o foco segue para a busca.
                filters.current?.querySelector("input")?.focus()
              }}
            >
              Limpar filtros
            </Button>
          </EmptyState>
        </div>
      )}
      <ConfirmDialog
        open={asking?.action === "publish"}
        onOpenChange={(open) => !open && setAsking(null)}
        title={`Publicar ${asking?.row.name}?`}
        consequence="O evento entra na agenda do site e abre as inscrições."
        confirmLabel="Publicar"
        tone="default"
        onConfirm={() => {
          if (!asking) return
          const row = { ...asking.row, published: true }
          setRows(rows.map((r) => (r.id === row.id ? row : r)))
          changedTo(row, "Evento publicado")
        }}
      />
      <ConfirmDialog
        open={asking?.action === "delete"}
        onOpenChange={(open) => !open && setAsking(null)}
        title={`Excluir ${asking?.row.name}?`}
        consequence="O evento sai da lista e do site, com as inscrições. Não dá para desfazer."
        confirmLabel="Excluir"
        onConfirm={() => {
          if (!asking) return
          setRows(rows.filter((row) => row.id !== asking.row.id))
          notify({ title: "Evento excluído", text: asking.row.name })
        }}
      />
      <FloatingAlert />
    </Card>
  )
}
