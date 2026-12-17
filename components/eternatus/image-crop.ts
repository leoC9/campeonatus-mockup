// Corte da capa em proporções, nunca em pixels de tela: o app salva este
// objeto e depois gera a imagem final com a mesma conta. Sem "use client",
// para o servidor também poder chamar `cropPlacement`.

type ImageCrop = {
  /** Largura ÷ altura da imagem original, já com a rotação EXIF aplicada. */
  ratio: number
  /** 1 = a imagem preenche o quadro 5:2; abaixo disso sobra fundo; até 2. */
  zoom: number
  /** Deslocamento do centro, em larguras do quadro com zoom 1. Positivo vai para a direita. */
  x: number
  /** Deslocamento do centro, em alturas do quadro com zoom 1. Positivo vai para baixo. */
  y: number
  /** O fundo da sobra: a própria imagem desfocada, o cartão (logo transparente) ou a cor lisa do logo, em RGB. */
  fill: "blur" | "transparent" | [number, number, number]
}

const FRAME_RATIO = 5 / 2
const MAX_ZOOM = 2

// O zoom em que a imagem aparece inteira. A menos de 1% de 5:2, conta como 5:2.
const minZoom = (ratio: number) => {
  const zoom = Math.min(ratio / FRAME_RATIO, FRAME_RATIO / ratio)
  return zoom > 0.99 ? 1 : zoom
}

const clamp = (value: number, limit: number) => Math.min(limit, Math.max(-limit, value))

// Onde a imagem fica no quadro, em frações da largura e da altura dele.
// `maxX` e `maxY` dizem quanto ela anda sem abrir buraco; zero, não anda. Sobra
// de até 1% não conta: é a imagem que já veio quase em 5:2.
// O ponto escolhido fica em `crop` mesmo quando não cabe: afastar e voltar não o perde.
const cropPlacement = (crop: ImageCrop) => {
  const width = Math.max(1, crop.ratio / FRAME_RATIO) * crop.zoom
  const height = Math.max(1, FRAME_RATIO / crop.ratio) * crop.zoom
  const maxX = width > 1.01 ? (width - 1) / 2 : 0
  const maxY = height > 1.01 ? (height - 1) / 2 : 0
  const x = clamp(crop.x * crop.zoom, maxX)
  const y = clamp(crop.y * crop.zoom, maxY)
  return { width, height, left: (1 - width) / 2 + x, top: (1 - height) / 2 + y, x, y, maxX, maxY }
}

// Fundo liso ou transparente quando os quatro cantos concordam.
function detectFill(image: HTMLImageElement): ImageCrop["fill"] {
  try {
    const size = 16
    const canvas = document.createElement("canvas")
    canvas.width = canvas.height = size
    const context = canvas.getContext("2d")
    if (!context) return "blur"
    context.drawImage(image, 0, 0, size, size)
    const { data } = context.getImageData(0, 0, size, size)
    const last = size * size - 1
    const pixel = (i: number) =>
      Array.from(data.subarray(i * 4, i * 4 + 4)) as [number, number, number, number]
    const first = pixel(0)
    const corners = [first, pixel(size - 1), pixel(last - size + 1), pixel(last)]
    if (corners.every(([, , , alpha]) => alpha < 10)) return "transparent"
    const [r, g, b] = first
    const same = corners.every(
      ([cr, cg, cb, alpha]) =>
        alpha > 250 && Math.abs(cr - r) + Math.abs(cg - g) + Math.abs(cb - b) < 40
    )
    return same ? [r, g, b] : "blur"
  } catch {
    // Imagem de outro domínio sem CORS: o canvas não deixa ler a cor.
    return "blur"
  }
}

// Logo de fundo liso começa inteiro, porque a sobra some no cartão. Foto começa preenchendo.
function initialCrop(image: HTMLImageElement): ImageCrop {
  const ratio = image.naturalWidth / image.naturalHeight
  const fill = detectFill(image)
  return { ratio, zoom: fill === "blur" ? 1 : minZoom(ratio), x: 0, y: 0, fill }
}

export { MAX_ZOOM, clamp, cropPlacement, initialCrop, minZoom, type ImageCrop }
