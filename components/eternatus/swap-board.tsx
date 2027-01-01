"use client"

import * as React from "react"
import {
  closestCenter,
  type CollisionDetection,
  DndContext,
  type DragEndEvent,
  DragOverlay,
  type KeyboardCoordinateGetter,
  KeyboardSensor,
  type KeyboardSensorProps,
  MouseSensor,
  pointerWithin,
  TouchSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import { cn } from "cn"
import { GripVerticalIcon } from "lucide-react"
import { createPortal } from "react-dom"

import { nextSlot, type SlotDirection } from "./swap-grid"

type GripSide = "start" | "end"

type SlotData = {
  label: string
  place: string
  grip: GripSide
  className?: string
  content: React.ReactNode
  focus: () => void
}

const LockedContext = React.createContext(false)

const ARROWS: Record<string, SlotDirection | undefined> = {
  ArrowUp: "up",
  ArrowDown: "down",
  ArrowLeft: "left",
  ArrowRight: "right",
}

// O Tab desiste, como o Esc: sair com a peça na mão deixaria o foco longe dela.
const KEYBOARD_CODES = { start: ["Space"], cancel: ["Escape", "Tab"], end: ["Space"] }

// O sensor da lib só larga a peça com uma tecla: quem clica em outro ponto seguiria com ela na
// mão, e o Espaço seguinte faria uma troca sem querer. Aqui, clicar ou perder o foco desiste.
class FocusedKeyboardSensor extends KeyboardSensor {
  constructor(props: KeyboardSensorProps) {
    const over = new AbortController()
    super({
      ...props,
      onEnd: () => {
        over.abort()
        props.onEnd()
      },
      onCancel: () => {
        over.abort()
        props.onCancel()
      },
    })
    const piece = props.event.target as HTMLElement
    const page = piece.ownerDocument
    // `handleCancel` é privado só nos tipos. O evento novo poupa o clique do `preventDefault`.
    const sensor = this as unknown as { handleCancel: (event: Event) => void }
    const giveUp = () => sensor.handleCancel(new Event("cancel"))
    const options = { capture: true, signal: over.signal }
    piece.addEventListener("blur", giveUp, options)
    page.addEventListener("pointerdown", giveUp, options)
    // A peça pode ter saído da página sem avisar: a tecla é de quem está com o foco.
    page.addEventListener("keydown", () => page.activeElement !== piece && giveUp(), options)
  }
}

const INSTRUCTIONS = {
  draggable:
    "Aperte Espaço para pegar. Use as setas para escolher o lugar e Espaço para trocar. Esc desiste.",
}

// No mouse e no toque, só vale o lugar debaixo do cursor: fora de um lugar, nada muda.
// No teclado não há cursor: vale o lugar mais perto da peça.
const collision: CollisionDetection = (args) =>
  args.pointerCoordinates ? pointerWithin(args) : closestCenter(args)

const arrowCoordinates: KeyboardCoordinateGetter = (event, { active, context }) => {
  const direction = ARROWS[event.code]
  if (!direction) return undefined
  event.preventDefault()
  const slots = [...context.droppableRects].map(([id, rect]) => ({
    id: String(id),
    left: rect.left,
    top: rect.top,
    width: rect.width,
    height: rect.height,
  }))
  const next = nextSlot(slots, String(context.over?.id ?? active), direction)
  const rect = next === null ? undefined : context.droppableRects.get(next)
  return rect ? { x: rect.left, y: rect.top } : undefined
}

// A alça e o recuo somam 24px: quem usa desconta isso da célula, e o texto não anda.
const GRIP_PADDING: Record<GripSide, string> = { start: "pl-1 pr-3", end: "justify-end pr-1 pl-3" }

function Piece({ grip, children }: { grip: GripSide; children: React.ReactNode }) {
  const handle = <GripVerticalIcon aria-hidden className="size-4 shrink-0 text-control-border transition-colors group-data-[state=idle]/slot:group-hover/slot:text-ink group-focus-visible/slot:text-ink motion-reduce:transition-none" />
  return (
    <>
      {grip === "start" ? handle : null}
      <span className="flex min-w-0">{children}</span>
      {grip === "end" ? handle : null}
    </>
  )
}

const slotData = (item: { data: { current?: unknown } }) => item.data.current as SlotData

// Lugares em que arrastar uma peça sobre outra troca as duas. Não desenha nada: envolve a
// tabela ou a lista que tem os `SwapSlot`. Quem usa guarda a ordem e a troca em `onSwap`.
function SwapBoard({
  onSwap,
  locked = false,
  children,
}: {
  /** Os `id` dos dois lugares. Não é chamado ao soltar fora de um lugar ou no próprio. */
  onSwap: (fromId: string, toId: string) => void
  /** Ninguém se arrasta: enquanto salva, por exemplo. */
  locked?: boolean
  children: React.ReactNode
}) {
  const id = React.useId()
  const [held, setHeld] = React.useState<SlotData | null>(null)
  const sensors = useSensors(
    useSensor(MouseSensor, { activationConstraint: { distance: 4 } }),
    // No toque, segurar pega a peça; deslizar continua rolando a página.
    useSensor(TouchSensor, { activationConstraint: { delay: 200, tolerance: 8 } }),
    useSensor(FocusedKeyboardSensor, {
      coordinateGetter: arrowCoordinates,
      keyboardCodes: KEYBOARD_CODES,
      scrollBehavior: "auto",
    })
  )

  function drop({ active, over, activatorEvent }: DragEndEvent) {
    setHeld(null)
    if (!over || over.id === active.id) return
    onSwap(String(active.id), String(over.id))
    // No teclado, o foco acompanha a peça até o lugar novo.
    if (activatorEvent.type === "keydown") slotData(over).focus()
  }

  return (
    <LockedContext.Provider value={locked}>
      <DndContext
        id={id}
        sensors={sensors}
        collisionDetection={collision}
        onDragStart={({ active }) => setHeld(slotData(active))}
        onDragEnd={drop}
        onDragCancel={() => setHeld(null)}
        accessibility={{
          restoreFocus: false,
          screenReaderInstructions: INSTRUCTIONS,
          announcements: {
            onDragStart: ({ active }) => `${slotData(active).label}, na mão.`,
            onDragOver: ({ active, over }) => {
              if (!over) return "Fora de um lugar."
              if (over.id === active.id) return `${slotData(active).label} na mão, no próprio lugar.`
              const { label, place } = slotData(over)
              return `Trocar com ${label}, ${place}.`
            },
            onDragEnd: ({ active, over }) =>
              over && over.id !== active.id
                ? `${slotData(active).label} e ${slotData(over).label} trocaram de lugar.`
                : "Nada mudou.",
            onDragCancel: ({ active }) => `Nada mudou. ${slotData(active).label} ficou onde estava.`,
          },
        }}
      >
        {children}
        {held
          ? createPortal(
              <DragOverlay dropAnimation={null} transition="none">
                <div
                  data-slot="swap-overlay"
                  className={cn(
                    "flex size-full min-w-0 cursor-grabbing items-center gap-1 bg-card type-ui text-ink shadow-panel outline-1 -outline-offset-1 outline-navy-800",
                    GRIP_PADDING[held.grip],
                    held.className,
                    "m-0"
                  )}
                >
                  <Piece grip={held.grip}>{held.content}</Piece>
                </div>
              </DragOverlay>,
              document.body
            )
          : null}
      </DndContext>
    </LockedContext.Provider>
  )
}

// Um lugar e a peça que está nele. Parado, só mostra a alça: parece a célula comum da
// tabela e a ocupa inteira. Com a peça sobre um alvo, o lugar de origem mostra quem viria
// para ele, porque a peça na mão cobre o alvo.
function SwapSlot({
  id,
  label,
  place,
  grip = "start",
  className,
  children,
}: {
  /** O lugar, e não a peça: continua o mesmo depois da troca. */
  id: string
  /** Quem está nele: "pedro.hbk". Vai nos anúncios. */
  label: string
  /** Onde fica: "mesa 3, jogador A". Completa o nome para o leitor de tela. */
  place: string
  /** O lado da alça de 6 pontos. `end` também alinha a peça à direita. */
  grip?: GripSide
  className?: string
  children: React.ReactNode
}) {
  const locked = React.useContext(LockedContext)
  const element = React.useRef<HTMLDivElement | null>(null)
  const data: SlotData = {
    label,
    place,
    grip,
    className,
    content: children,
    focus: () => element.current?.focus(),
  }
  const {
    attributes,
    listeners,
    setNodeRef: setPiece,
    isDragging,
    over,
  } = useDraggable({
    id,
    data,
    disabled: locked,
    attributes: { roleDescription: "peça que troca de lugar" },
  })
  const { setNodeRef: setPlace, isOver } = useDroppable({ id, data, disabled: locked })
  const setNode = React.useCallback(
    (node: HTMLDivElement | null) => {
      element.current = node
      setPiece(node)
      setPlace(node)
    },
    [setPiece, setPlace]
  )
  const incoming = isDragging && over && over.id !== id ? slotData(over).content : null
  const state = locked ? "locked" : isDragging ? "dragging" : isOver ? "target" : "idle"

  return (
    <div
      ref={setNode}
      data-slot="swap-slot"
      data-state={state}
      {...attributes}
      {...listeners}
      className={cn(
        "group/slot relative flex min-h-11 min-w-0 cursor-grab touch-manipulation items-center gap-1 select-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-navy-800",
        "data-[state=dragging]:bg-info-soft/45 data-[state=dragging]:outline-none",
        "data-[state=target]:bg-info-soft data-[state=target]:outline-2 data-[state=target]:-outline-offset-2 data-[state=target]:outline-navy-800",
        "data-[state=locked]:cursor-default data-[state=locked]:opacity-45",
        GRIP_PADDING[grip],
        className
      )}
    >
      <Piece grip={grip}>
        {isDragging && !incoming ? (
          <span className="flex min-w-0 opacity-45">{children}</span>
        ) : (
          (incoming ?? children)
        )}
      </Piece>
      <span className="sr-only">{`, ${place}`}</span>
    </div>
  )
}

export { SwapBoard, SwapSlot }
