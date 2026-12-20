Cartão de evento do site, o mesmo na Home, na Agenda e na prévia do formulário: faixa do formato, topo 5:2, data, status, nome, meta e uma ação larga.

**Você fornece:** `when` (eyebrow, "QUINTA · 19H30"), `title`, `meta` ("Standard · Suíço 4 · Bo3"), `status` + `statusTone`, e `children` (a ação). Opcionais: `cover`, `accent` e `stretch`.

- Em lista vertical no celular, em grade de três no desktop.
- `cover`: a capa 5:2 no topo. Use `CroppedImage` com a capa salva (`alt=""`: o título já diz o evento).
- **Capa padrão:** sem `cover` (`undefined` ou `null`), o topo 5:2 continua lá: fundo `cream`, borda inferior `line` e o selo da loja centralizado, com 56px e 15% de opacidade (`alt=""`). Não passe placeholder ("Sem imagem", "Imagem de capa") em `cover`: a capa padrão é o lugar dele.
- `accent`: a faixa de 4px no topo do cartão, acima da capa, cortada pelo raio. `maroon`, `gold` ou `navy` (`navy-800`). Sem `accent`, sem faixa. Quem escolhe a cor é o app: vinho por padrão, `gold` no GLC, `navy` no evento sem campeonato (ADR 0017 do app). A faixa não diz nada sozinha: o formato continua escrito no `meta`.
- Sempre com topo: não existe cartão sem capa nem rodapé com preço e link. A ação é um `Button block`, sem divisória.
- **No site (Home, Agenda e a prévia do formulário):** o mesmo cartão em todo lugar. Leva `accent` e o botão "Ver evento" em `secondary` (outline) `block`. Com capa, a capa enviada; sem capa, a capa padrão. Na fileira, cartões com e sem capa ficam com o topo da mesma altura e a ação no pé.
- `stretch`: em grade de cartões. O cartão ocupa a altura da célula e a ação desce para o pé, então os cartões da fileira ficam com a mesma altura e o botão alinhado, mesmo com nome de duas linhas ou um com capa e outro sem. Vale com capa e com a capa padrão. Em lista vertical não precisa. Não estique o cartão por `className` mexendo nas peças de dentro.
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
