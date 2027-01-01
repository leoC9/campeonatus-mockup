"use client"

import { useState } from "react"

import { SwapBoard, SwapSlot } from "@/components/eternatus"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const START: Record<string, string> = {
  "1A": "rafa.nog",
  "1B": "nanda.tcg",
  "2A": "lipe.pkm",
  "2B": "pedro.hbk",
  "3A": "duda.ttar",
  "3B": "kaio.mew",
  bye: "bia.charizard",
}

export function SwapBoardDemo({ locked = false }: { locked?: boolean }) {
  const [seats, setSeats] = useState(START)
  const slot = (id: string, place: string, className?: string) => (
    <SwapSlot id={id} label={seats[id]!} place={place} className={className}>
      <span className="truncate type-body font-medium">{seats[id]}</span>
    </SwapSlot>
  )

  return (
    <SwapBoard
      locked={locked}
      onSwap={(from, to) => setSeats((s) => ({ ...s, [from]: s[to]!, [to]: s[from]! }))}
    >
      <Table className="table-fixed">
        <TableHeader>
          <TableRow>
            <TableHead className="w-20">Mesa</TableHead>
            <TableHead className="text-right">Jogador A</TableHead>
            <TableHead>Jogador B</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {["1", "2", "3"].map((table) => (
            <TableRow key={table}>
              <TableCell>{table}</TableCell>
              <TableCell>{slot(`${table}A`, `mesa ${table}, jogador A`, "justify-end")}</TableCell>
              <TableCell>{slot(`${table}B`, `mesa ${table}, jogador B`)}</TableCell>
            </TableRow>
          ))}
          <TableRow>
            <TableCell>Bye</TableCell>
            <TableCell>{slot("bye", "bye", "justify-end")}</TableCell>
            <TableCell />
          </TableRow>
        </TableBody>
      </Table>
    </SwapBoard>
  )
}
