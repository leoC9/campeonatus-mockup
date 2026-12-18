Capa do evento: escolher a imagem e ajustar o trecho que aparece no cartão, em 5:2.

**Você fornece:** `value` (`{ src, crop?, file? }` ou `null`) e `onChange(value | null)`. Opcionais: `label`, `accept`, `maxSizeMb`, `error`, `id`.

- Sem imagem: área tracejada de 200px, com a restrição e o tamanho ideal (1500 × 600) na mesma frase. Tipo ou tamanho fora da regra: a imagem não troca e o erro aparece em `danger`.
- Com imagem nova (`file` presente): arraste, use as setas do teclado ou o zoom. "Preencher" é o meio do slider, que gruda ali com o mouse. Inteira/Preencher some quando a imagem já é 5:2. "Centralizar" só aparece fora do centro; duplo clique faz o mesmo.
- Foto começa em "Preencher"; a sobra do corte fica sob `navy-950` a 50%, e o que não cobre o quadro é ela mesma desfocada. Logo de fundo liso ou transparente começa em "Inteira" e a sobra só esmaece.
- O `src` de uma imagem nova é um object URL: o campo o libera quando outra entra no lugar, então guarde o `file`, e não o `src` antigo, para desfazer. Ao sair do formulário, quem libera é a tela (`URL.revokeObjectURL`).
- `file` vem só na imagem escolhida agora: envie o arquivo e o `crop`. Na edição, passe `{ src }` da capa já cortada: o ajuste não é guardado; para mudar, envie de novo.
- Com a capa salva (`value` sem `file`): a capa aparece pronta, com `CroppedImage` sem corte, e só "Trocar" e "Remover". Sem zoom, sem arrastar; o campo não mede a imagem nem lê a cor dos cantos. Um `crop` que venha junto é ignorado. Soltar um arquivo no quadro também troca. Se a capa não abre (404, link vencido), o quadro fica no fundo neutro, com borda e aviso em `danger`: "Não deu para abrir a imagem salva. Troque ou remova."
- O `crop` (`ratio`, `zoom`, `x`, `y`, `fill`) é JSON em proporções, nunca em pixels. `cropPlacement(crop)` devolve o lugar da imagem em frações do quadro, para gerar a imagem final com a mesma conta. Aplique antes a rotação EXIF da foto. O desfoque é de 2,5% da largura do quadro, com a imagem ampliada em 25%.
- Para a prévia, use `CroppedImage` com o mesmo `src` e `crop`. Para um arquivo sem corte, como o logo da loja, use `FileUpload`.
