type SlotRect = { id: string; left: number; top: number; width: number; height: number }
type SlotDirection = "up" | "down" | "left" | "right"

const center = ({ left, top, width, height }: SlotRect) => ({
  x: left + width / 2,
  y: top + height / 2,
})

// Para onde a seta leva a peça. Para cima e para baixo: a linha mais perto e, nela, a
// coluna mais perto. Para os lados: só na mesma linha.
function nextSlot(
  slots: readonly SlotRect[],
  fromId: string,
  direction: SlotDirection
): string | null {
  const from = slots.find((slot) => slot.id === fromId)
  if (!from) return null
  const origin = center(from)
  const vertical = direction === "up" || direction === "down"
  const sign = direction === "down" || direction === "right" ? 1 : -1

  let best: { id: string; along: number; across: number } | null = null
  for (const slot of slots) {
    const { x, y } = center(slot)
    const along = (vertical ? y - origin.y : x - origin.x) * sign
    const across = Math.abs(vertical ? x - origin.x : y - origin.y)
    // Um pixel de folga: as medidas do navegador vêm fracionadas.
    if (along <= 1 || (!vertical && across > from.height / 2)) continue
    const closer =
      !best ||
      along < best.along - 1 ||
      (Math.abs(along - best.along) <= 1 && across < best.across)
    if (closer) best = { id: slot.id, along, across }
  }
  return best?.id ?? null
}

export { nextSlot, type SlotDirection, type SlotRect }
