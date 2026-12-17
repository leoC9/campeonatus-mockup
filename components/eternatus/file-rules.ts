// Tipo e tamanho aceitos num upload: o texto da restrição e a checagem, para
// FileUpload e ImageCropField não divergirem.
function fileRules(accept: string, maxSizeMb: number) {
  const types = accept
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean)
  const typeLabel = types
    .map((t) => t.replace(/^image\//, "").replace("jpeg", "JPG").toUpperCase())
    .join(" ou ")

  return {
    typeLabel,
    restriction: `${typeLabel} até ${maxSizeMb} MB`,
    check(file: File): "type" | "size" | null {
      if (types.length && !types.includes(file.type)) return "type"
      if (file.size > maxSizeMb * 1024 * 1024) return "size"
      return null
    },
  }
}

export { fileRules }
