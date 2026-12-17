"use client"

import { useState } from "react"

import { Button } from "@/components/ui/button"
import {
  FilterSelect,
  FloatingAlert,
  SearchField,
  type FloatingNotice,
} from "@/components/eternatus"

const events = [
  { name: "Liguinha Eternatus #24", status: "andamento", format: "standard" },
  { name: "Gym Leader Challenge #09", status: "publicado", format: "glc" },
  { name: "Liguinha Eternatus #26", status: "rascunho", format: "standard" },
  { name: "Liguinha Eternatus #23", status: "encerrado", format: "standard" },
]
const statuses = [
  { value: "todos", label: "Todos" },
  { value: "andamento", label: "Em andamento" },
  { value: "rascunho", label: "Rascunho" },
  { value: "publicado", label: "Publicado" },
  { value: "encerrado", label: "Encerrado" },
]
const formats = [
  { value: "todos", label: "Todos" },
  { value: "standard", label: "Standard" },
  { value: "glc", label: "GLC" },
]

// Demo da home: a faixa de filtros de uma lista e o aviso de confirmação.
export function EventFiltersDemo() {
  const [search, setSearch] = useState("")
  const [status, setStatus] = useState("todos")
  const [format, setFormat] = useState("todos")
  const [notice, setNotice] = useState<FloatingNotice | null>(null)

  const shown = events.filter(
    (e) =>
      e.name.toLowerCase().includes(search.trim().toLowerCase()) &&
      (status === "todos" || e.status === status) &&
      (format === "todos" || e.format === format)
  )

  function duplicate(name: string) {
    setNotice({
      title: "Cópia criada como rascunho",
      text: name,
      action: (
        <Button variant="link" size="sm" onClick={() => setNotice(null)}>
          Editar
        </Button>
      ),
    })
  }

  return (
    <div className="rounded-lg border border-line bg-card">
      <div className="flex flex-wrap items-center gap-2 border-b border-line px-4 py-3 md:px-6">
        <SearchField label="Buscar evento" value={search} onChange={setSearch} className="md:w-72" />
        <FilterSelect label="Situação" options={statuses} value={status} onChange={setStatus} />
        <FilterSelect label="Formato" options={formats} value={format} onChange={setFormat} />
      </div>
      <ul className="m-0 flex list-none flex-col p-0">
        {shown.map((e) => (
          <li
            key={e.name}
            className="flex items-center justify-between gap-3 border-line px-4 py-2 type-ui not-first:border-t md:px-6"
          >
            {e.name}
            <Button variant="link" size="sm" onClick={() => duplicate(e.name)}>
              Duplicar
            </Button>
          </li>
        ))}
        {shown.length ? null : (
          <li className="px-4 py-3 type-ui text-ink-muted md:px-6">Nenhum evento com esse filtro.</li>
        )}
      </ul>
      <FloatingAlert notice={notice} onClose={() => setNotice(null)} />
    </div>
  )
}
