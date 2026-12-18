Cartão de evento da vitrine: data, status, nome, formato e ação.

**Você fornece:** `when` (eyebrow, "QUINTA · 19H30"), `title`, `meta` ("Standard · Suíço 4 · Bo3"), `status` + `statusTone`, e `children` para o rodapé. Opcionais: `cover`, `footer` e `stretch`.

- Em lista vertical no celular, em grade de três no desktop.
- `cover`: a capa 5:2 no topo. Use `CroppedImage` com a capa salva (`alt=""`: o título já diz o evento).
- `footer="block"`: uma ação larga (`Button block`), sem divisória. É o padrão com capa.
- `footer="split"`: `R$ 25,00 · 18/24` à esquerda, `Button variant="link"` à direita, com divisória. É o padrão sem capa.
- **No site:** todo cartão leva `footer="block"` e o botão "Ver evento" em `block`. Com capa, o topo 5:2; sem capa, o mesmo cartão, só sem o topo. Nada de arte ou bloco no lugar da capa que falta. Na fileira, cartões com e sem capa ficam lado a lado com a mesma ação no pé.
- `stretch`: em grade de cartões. O cartão ocupa a altura da célula e a ação desce para o pé, então os cartões da fileira ficam com a mesma altura e o botão alinhado, mesmo com nome de duas linhas ou um com capa e outro sem. Vale com e sem `cover`, com `footer="block"` e `"split"`. Em lista vertical não precisa. Não estique o cartão por `className` mexendo nas peças de dentro.
- Evento fechado: status `neutral` "Em breve" e ação "Avise-me".
- Nome longo quebra a linha dentro do cartão (vem do `CardTitle`).

```tsx
<EventCard
  when="Sexta, 25/09 · 19h30"
  status="Inscrições abertas"
  title="Liguinha Eternatus #25"
  meta="Standard · Bo3 · R$ 25,00 · 24 vagas"
  footer="block"
  stretch
  cover={event.coverUrl ? <CroppedImage src={event.coverUrl} alt="" loading="lazy" /> : undefined}
>
  <Button variant="secondary" block asChild>
    <Link href={`/eventos/${event.slug}`}>Ver evento</Link>
  </Button>
</EventCard>
```
