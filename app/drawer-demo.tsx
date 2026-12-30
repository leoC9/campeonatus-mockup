"use client"

import { useState } from "react"

import {
  ActionMenu,
  ConfirmDialog,
  Drawer,
  ScorePicker,
  SearchField,
  TextField,
  type ScoreOption,
} from "@/components/eternatus"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

const players = [
  ["rafa.nog", "Rafael Nogueira", "4128907"],
  ["nanda.tcg", "Fernanda Lima", "3390215"],
  ["lipe.pkm", "Felipe Araújo", "27811"],
  ["pedro.hbk", "Pedro Henrique", "5102338"],
  ["bia.charizard", "Beatriz Souza", "6023491"],
  ["duda.ttar", "Eduarda Castro", "1874420"],
  ["kaio.mew", "Kaio Ribeiro", "2290781"],
  ["thi.gardevoir", "Thiago Mendes", "4471920"],
  ["vini.miraidon", "Vinícius Rocha", "3185566"],
  ["ana.dragapult", "Ana Carolina", "6604812"],
  ["caio.lostbox", "Caio Moreira", "1209934"],
  ["fe.raging", "Fernando Dias", "8830127"],
  ["gui.gholdengo", "Guilherme Paz", "5520918"],
  ["tati.snorlax", "Tatiane Alves", "7741203"],
  ["mari.arceus", "Mariana Freitas", "3098821"],
  ["rick.pidgeot", "Ricardo Melo", "6157742"],
] as const

/** O conteúdo da gaveta: busca, lista, menu por linha e as janelas que abrem por cima. */
export function DrawerPlayers() {
  const [query, setQuery] = useState("")
  const [editing, setEditing] = useState<string | null>(null)
  const [dropping, setDropping] = useState<string | null>(null)
  const shown = players.filter((player) => player.join(" ").toLowerCase().includes(query.toLowerCase()))

  return (
    <>
      <SearchField
        label="Buscar inscrito"
        placeholder="Buscar por nick, nome ou POPID…"
        value={query}
        onChange={setQuery}
      />
      <ul aria-label="Inscritos" className="-mx-6 my-0 flex list-none flex-col p-0">
        {shown.map(([nick, name, popid]) => (
          <li
            key={nick}
            className="flex min-h-14 items-center gap-3 border-t border-line px-6 py-1.5 first:border-t-0"
          >
            <span className="flex min-w-0 flex-1 flex-col">
              <strong className="truncate type-body font-semibold">{nick}</strong>
              <span className="truncate type-small text-ink-muted tabular-nums">{`${name} · ${popid}`}</span>
            </span>
            <ActionMenu
              label={`Ações de ${nick}`}
              items={[
                { label: "Editar", onSelect: () => setEditing(nick) },
                { label: "Dropar", tone: "danger", onSelect: () => setDropping(nick) },
              ]}
            />
          </li>
        ))}
      </ul>
      <Dialog open={editing !== null} onOpenChange={(open) => !open && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Editar inscrição</DialogTitle>
            <DialogDescription>A alteração vale só para a Liguinha #24.</DialogDescription>
          </DialogHeader>
          <TextField label="Nickname na liga" defaultValue={editing ?? ""} required />
          <DialogFooter>
            <Button onClick={() => setEditing(null)}>Salvar</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      <ConfirmDialog
        open={dropping !== null}
        onOpenChange={(open) => !open && setDropping(null)}
        action={`dropar ${dropping} da Liguinha #24`}
        consequence="O jogador sai dos pareamentos a partir da próxima rodada. Os pontos até aqui ficam no standings."
        confirmLabel="Dropar jogador"
      />
    </>
  )
}

export function DrawerDemo() {
  return (
    <Drawer
      trigger={<Button variant="secondary">Inscritos</Button>}
      title="Inscritos"
      description="Drop e late reg sem sair das mesas."
    >
      <DrawerPlayers />
    </Drawer>
  )
}

const bo1: ScoreOption[] = [
  { value: "1-0", label: "1–0", ariaLabel: "1 a 0, vitória de pedro.hbk" },
  { value: "empate", label: "Empate", text: true },
  { value: "0-1", label: "0–1", ariaLabel: "0 a 1, vitória de bia.charizard" },
]
const bo3: ScoreOption[] = [
  { value: "2-0", label: "2–0", ariaLabel: "2 a 0, vitória de pedro.hbk" },
  { value: "2-1", label: "2–1", ariaLabel: "2 a 1, vitória de pedro.hbk" },
  { value: "empate", label: "Empate", text: true },
  { value: "1-2", label: "1–2", ariaLabel: "1 a 2, vitória de bia.charizard" },
  { value: "0-2", label: "0–2", ariaLabel: "0 a 2, vitória de bia.charizard" },
]
const bo5: ScoreOption[] = [
  { value: "3-0", label: "3–0", ariaLabel: "3 a 0, vitória de pedro.hbk" },
  { value: "3-1", label: "3–1", ariaLabel: "3 a 1, vitória de pedro.hbk" },
  { value: "3-2", label: "3–2", ariaLabel: "3 a 2, vitória de pedro.hbk" },
  { value: "empate", label: "Empate", text: true },
  { value: "2-3", label: "2–3", ariaLabel: "2 a 3, vitória de bia.charizard" },
  { value: "1-3", label: "1–3", ariaLabel: "1 a 3, vitória de bia.charizard" },
  { value: "0-3", label: "0–3", ariaLabel: "0 a 3, vitória de bia.charizard" },
]

export function ScorePickerDemo() {
  const [score, setScore] = useState<string | null>(null)

  return (
    // 430px é a largura útil do Dialog, onde o lojista reporta a mesa.
    <div className="flex w-full max-w-[430px] flex-col gap-4">
      <ScorePicker label="Placar em Bo3" options={bo3} value={score} onChange={setScore} />
      <ScorePicker label="Placar em Bo1" options={bo1} defaultValue="1-0" />
      <ScorePicker label="Placar em Bo5" options={bo5} defaultValue="empate" />
      <ScorePicker label="Placar gravado" options={bo3} defaultValue="2-1" disabled />
    </div>
  )
}
