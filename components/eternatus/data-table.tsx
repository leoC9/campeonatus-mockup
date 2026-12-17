import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import { ArrowDownIcon, ArrowUpIcon, ChevronsUpDownIcon } from "lucide-react"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type DataTableColumn<Row> = {
  key: string
  label: string
  align?: "left" | "right"
  /** "40%": segura a largura quando as linhas mudam. O nome que não cabe corta com "…". */
  width?: string
  /** Algarismos tabulares (datas, contagens, placar). */
  numeric?: boolean
  /** O cabeçalho vira botão de ordenar. Precisa de `sort` e `onSortChange`. */
  sortable?: boolean
  /** Com `rowHref`, a coluna do link da linha: o nome do item. */
  rowLink?: boolean
  /** Com `rowHref`, a coluna dos botões da linha: fica por cima do link. */
  actions?: boolean
  render?: (row: Row) => React.ReactNode
}

type DataTableSort = { key: string; direction: "asc" | "desc" }

// Tabela densa do backoffice e da tabela pública no desktop.
// Situação em <Badge>; ação da linha em <Button variant="link"> na última
// coluna, alinhada à direita. Com `rowHref`, a linha inteira é o link e as
// ações secundárias vão num <ActionMenu>.
function DataTable<Row extends { id?: string | number }>({
  columns,
  rows,
  sort,
  onSortChange,
  rowHref,
  isRowHighlighted,
  className,
}: {
  columns: DataTableColumn<Row>[]
  /** Já na ordem certa: a tabela avisa a troca, quem usa ordena. */
  rows: Row[]
  sort?: DataTableSort
  onSortChange?: (sort: DataTableSort) => void
  /** Para onde a linha leva. O link fica na coluna `rowLink`. */
  rowHref?: (row: Row) => string
  /** A linha que acabou de mudar ("Campeonato criado"). */
  isRowHighlighted?: (row: Row) => boolean
  className?: string
}) {
  // A linha clicável tem fundo no hover: o texto não pode encostar na borda dele.
  const edge = rowHref && "first:pl-4 last:pr-4 md:first:pl-6 md:last:pr-6"

  // Com largura definida, o conteúdo não empurra as colunas; em tela estreita, a tabela rola.
  const fixed = columns.some((c) => c.width)

  return (
    <Table
      className={cn(
        rowHref && "[&_tbody_tr:last-child_td]:border-b-0",
        fixed && "min-w-180 table-fixed",
        className
      )}
    >
      <TableHeader>
        <TableRow>
          {columns.map((c) => {
            const direction = sort?.key === c.key ? sort.direction : undefined
            return (
              <TableHead
                key={c.key}
                style={{ width: c.width }}
                aria-sort={
                  direction ? (direction === "asc" ? "ascending" : "descending") : undefined
                }
                className={cn(c.align === "right" && "text-right", edge)}
              >
                {c.sortable && onSortChange ? (
                  <SortButton
                    direction={direction}
                    onClick={() =>
                      onSortChange({ key: c.key, direction: direction === "asc" ? "desc" : "asc" })
                    }
                  >
                    {c.label}
                  </SortButton>
                ) : (
                  c.label
                )}
              </TableHead>
            )
          })}
        </TableRow>
      </TableHeader>
      <TableBody>
        {rows.map((row, i) => (
          <TableRow
            key={row.id ?? i}
            data-highlighted={isRowHighlighted?.(row) || undefined}
            className={cn(
              "data-highlighted:bg-info-soft/45",
              rowHref &&
                "transition-colors hover:bg-info-soft/45 has-[a:focus-visible]:bg-info-soft/45 has-[a:focus-visible]:outline-2 has-[a:focus-visible]:-outline-offset-2 has-[a:focus-visible]:outline-navy-800 has-[[aria-expanded=true]]:bg-info-soft/45"
            )}
          >
            {columns.map((c) => {
              const content = c.render
                ? c.render(row)
                : (row[c.key as keyof Row] as React.ReactNode)
              return (
                <TableCell
                  key={c.key}
                  className={cn(
                    c.align === "right" && "text-right",
                    c.numeric && "tabular-nums",
                    fixed && !c.actions && "truncate",
                    rowHref && "relative",
                    edge
                  )}
                >
                  {/* O link cobre cada célula, e não a linha: até o Safari 26, `relative` em
                      <tr> não vale, e o link da última linha cobriria a tabela toda. */}
                  {rowHref && !c.rowLink ? (
                    <Link
                      href={rowHref(row)}
                      aria-hidden
                      tabIndex={-1}
                      className="absolute inset-0 outline-none"
                    />
                  ) : null}
                  {rowHref && c.rowLink ? (
                    <Link
                      href={rowHref(row)}
                      title={fixed && typeof content === "string" ? content : undefined}
                      className="font-medium text-ink no-underline outline-none after:absolute after:inset-0"
                    >
                      {content}
                    </Link>
                  ) : rowHref && c.actions ? (
                    <div
                      className={cn(
                        "relative z-1 flex w-fit items-center gap-1",
                        // O desenho do ícone, e não a área de toque, alinha com o título da coluna.
                        c.align === "right" ? "-mr-3.5 ml-auto md:-mr-2" : "-ml-3.5 md:-ml-2"
                      )}
                    >
                      {content}
                    </div>
                  ) : (
                    content
                  )}
                </TableCell>
              )
            })}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}

// O ícone diz a ordem atual; a coluna parada mostra as duas setas, apagadas.
function SortButton({
  direction,
  ...props
}: React.ComponentProps<"button"> & { direction?: "asc" | "desc" }) {
  const Icon =
    direction === "asc" ? ArrowUpIcon : direction === "desc" ? ArrowDownIcon : ChevronsUpDownIcon
  return (
    <button
      type="button"
      className={cn(
        "-m-1.5 inline-flex cursor-pointer items-center gap-1 rounded-sm p-1.5 text-inherit uppercase transition-colors hover:text-navy-800 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy-800 [&>svg]:size-3.5 [&>svg]:stroke-[1.5]",
        direction ? "text-navy-800" : "[&:not(:hover)>svg]:opacity-55"
      )}
      {...props}
    >
      {props.children}
      <Icon aria-hidden />
    </button>
  )
}

export { DataTable, type DataTableColumn, type DataTableSort }
