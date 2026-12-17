// Tipo e tamanho aceitos num upload: o texto da restrição e a checagem, para
// FileUpload e ImageCropField não divergirem. `accept` vale como no input:
// "image/png", "image/*" ou ".png".
function fileRules(accept: string, maxSizeMb: number) {
  const types = accept
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean)
  const any = !types.length || types.some((t) => t.endsWith("/*"))
  const typeLabel = any
    ? "imagem"
    : types.map((t) => t.replace(/^(image\/|\.)/, "").replace("jpeg", "jpg").toUpperCase()).join(" ou ")

  const matches = (file: File) =>
    types.some((t) =>
      t.startsWith(".")
        ? file.name.toLowerCase().endsWith(t)
        : t.endsWith("/*")
          ? file.type.startsWith(t.slice(0, -1))
          : file.type === t
    )

  return {
    restriction: `${typeLabel} até ${maxSizeMb} MB`,
    typeMessage: any ? "Use uma imagem." : `Use uma imagem ${typeLabel}.`,
    check(file: File): "type" | "size" | null {
      if (types.length && !matches(file)) return "type"
      if (file.size > maxSizeMb * 1024 * 1024) return "size"
      return null
    },
  }
}

export { fileRules }
