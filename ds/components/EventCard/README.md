Cartão de evento da vitrine: data, status, nome, formato e ação.

**Você fornece:** `when` (eyebrow, "QUINTA · 19H30"), `title`, `meta` ("Standard · Suíço 4 · Bo3"), `status` + `statusTone`, e `children` para o rodapé. Opcionais: `cover`, `accent`, `footer` e `stretch`.

- Em lista vertical no celular, em grade de três no desktop.
- `cover`: a capa 5:2 no topo. Use `CroppedImage` com a capa salva (`alt=""`: o título já diz o evento).
- **Capa padrão:** sem `cover` (`undefined` ou `null`), o topo 5:2 continua lá: fundo `cream`, borda inferior `line` e o selo da loja centralizado, com 56px e 15% de opacidade (`alt=""`). Não passe placeholder ("Sem imagem", "Imagem de capa") em `cover`: a capa padrão é o lugar dele.
- `cover={false}`: o cartão sem topo, para listas compactas (o desenho antigo). Use `false` mesmo; `cond && <CroppedImage />` também dá `false` e tira o topo, então escreva `cond ? <CroppedImage /> : undefined`.
- `accent`: a faixa de 4px no topo do cartão, acima da capa, cortada pelo raio. `maroon`, `gold` ou `navy` (`navy-800`). Sem `accent`, sem faixa. Quem escolhe a cor é o app: vinho por padrão, `gold` no GLC, `navy` no evento sem campeonato (ADR 0017 do app). A faixa não diz nada sozinha: o formato continua escrito no `meta`.
- `footer="block"`: uma ação larga (`Button block`), sem divisória. É o padrão com topo (capa ou capa padrão).
- `footer="split"`: `R$ 25,00 · 18/24` à esquerda, `Button variant="link"` à direita, com divisória. É o padrão com `cover={false}`.
- **No site (Home, Agenda e a prévia do formulário):** o mesmo cartão em todo lugar. Leva `accent`, `footer="block"` e o botão "Ver evento" em `secondary` (outline) `block`. Com capa, a capa enviada; sem capa, a capa padrão. Na fileira, cartões com e sem capa ficam com o topo da mesma altura e a ação no pé.
- `stretch`: em grade de cartões. O cartão ocupa a altura da célula e a ação desce para o pé, então os cartões da fileira ficam com a mesma altura e o botão alinhado, mesmo com nome de duas linhas ou um com capa e outro sem. Vale com capa, com a capa padrão e com `cover={false}`, com `footer="block"` e `"split"`. Em lista vertical não precisa. Não estique o cartão por `className` mexendo nas peças de dentro.
- Evento fechado: status `neutral` "Em breve" e ação "Avise-me".
- Nome longo quebra a linha dentro do cartão (vem do `CardTitle`).

```tsx
<EventCard
  when="Sexta, 25/09 · 19h30"
  status="Inscrições abertas"
  title="Liguinha Eternatus #25"
  meta="Standard · Bo3 · R$ 25,00 · 24 vagas"
  accent={event.format === "glc" ? "gold" : event.hasTournament ? "maroon" : "navy"}
  stretch
  cover={event.coverUrl ? <CroppedImage src={event.coverUrl} alt="" loading="lazy" /> : undefined}
>
  <Button variant="secondary" block asChild>
    <Link href={`/eventos/${event.slug}`}>Ver evento</Link>
  </Button>
</EventCard>
```
