import Link from "next/link"

import {
  CroppedImage,
  Eyebrow,
  SiteHeader,
  SiteNavLink,
  StandingsRow,
  StandingsTable,
  StickyActionBar,
  type StandingsPlayer,
} from "@/components/eternatus"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"

// Detalhe público de um evento finalizado (E1-PUB-03 + E1-PUB-06), com dados fixos.
// Container de 1120px com padding 24/32, como app/(public)/(content)/eventos/[id]/page.tsx.
// Até lg, uma coluna de leitura (max-w-2xl); no desktop, duas colunas: o evento à
// esquerda e o standings à direita. Rodapé da loja com o link "Legal e Termos" (CAM-71).
// Fica numa rota própria porque a StickyActionBar é fixa e cobriria a vitrine inteira.
// O standings público nunca mostra crédito, nome completo nem POPID.

const players: StandingsPlayer[] = [
  { position: 1, name: "rafa.nog", record: "4–0–0", points: 12, owr: "61.10%", oowr: "55.80%" },
  { position: 2, name: "nanda.tcg", record: "3–1–0", points: 9, owr: "58.30%", oowr: "54.20%" },
  { position: 3, name: "lipe.pkm", record: "3–1–0", points: 9, owr: "55.00%", oowr: "51.70%" },
  { position: 4, name: "pedro.hbk", record: "3–1–0", points: 9, owr: "52.40%", oowr: "50.10%" },
  { position: 5, name: "bia.charizard", record: "2–2–0", points: 6, owr: "49.00%", oowr: "48.30%" },
  { position: 6, name: "duda.ttar", record: "2–2–0", points: 6, owr: "47.20%", oowr: "49.00%" },
  { position: 7, name: "kaio.mew", record: "2–2–0", points: 6, owr: "46.80%", oowr: "50.60%" },
  { position: 8, name: "thi.gardevoir", record: "2–2–0", points: 6, owr: "44.40%", oowr: "47.10%" },
  { position: 9, name: "vini.miraidon", record: "2–2–0", points: 6, owr: "42.60%", oowr: "46.00%" },
  { position: 10, name: "ana.dragapult", record: "2–2–0", points: 6, owr: "41.90%", oowr: "45.20%" },
  { position: 11, name: "tati.snorlax", record: "1–2–1", points: 4, owr: "46.10%", oowr: "47.60%" },
  { position: 12, name: "caio.lostbox", record: "1–3–0", points: 3, owr: "53.80%", oowr: "50.90%" },
  { position: 13, name: "fe.raging", record: "1–3–0", points: 3, owr: "51.20%", oowr: "49.40%" },
  { position: 14, name: "gui.gholdengo", record: "1–3–0", points: 3, owr: "48.70%", oowr: "48.80%" },
  { position: 15, name: "joao.ptcg", record: "1–1–0", points: 3, owr: "40.20%", oowr: "44.90%", dropped: true },
  { position: 16, name: "mari.arceus", record: "0–3–1", points: 1, owr: "43.90%", oowr: "46.50%" },
  { position: 17, name: "rick.pidgeot", record: "0–4–0", points: 0, owr: "55.60%", oowr: "49.30%" },
  { position: 18, name: "leo.pidgey", record: "0–4–0", points: 0, owr: "52.00%", oowr: "45.80%" },
]

export default function EventoFinalizado() {
  const hasDrop = players.some((p) => p.dropped)

  return (
    <div className="flex flex-1 flex-col bg-paper max-md:has-[[data-slot=sticky-action-bar]:not([data-hidden])]:pb-[calc(68px+env(safe-area-inset-bottom))] [&_[data-slot=sticky-action-bar-spacer]]:hidden">
      <SiteHeader>
        <SiteNavLink asChild>
          <Link href="/evento-finalizado" aria-current="page">
            Eventos
          </Link>
        </SiteNavLink>
        <SiteNavLink asChild>
          <Link href="/#sobre">Sobre</Link>
        </SiteNavLink>
      </SiteHeader>

      <main className="flex-1 px-6 py-12 md:px-8">
        <div className="mx-auto max-w-[1120px]">
          {/* Celular e tablet: uma coluna. Desktop (lg): o evento numa coluna de 340px que
              acompanha a rolagem, e o standings no resto da largura. */}
          <div className="flex max-w-2xl flex-col gap-6 lg:grid lg:max-w-none lg:grid-cols-[340px_minmax(0,1fr)] lg:items-start lg:gap-14">
            <aside className="flex flex-col gap-6 lg:sticky lg:top-6 lg:gap-5">
              <div className="overflow-hidden rounded-lg border border-line">
                {/* A capa vem em 5:2; na coluna do desktop ela fica 4:3 e corta as laterais. */}
                <CroppedImage src="/demo/capa-evento.svg" alt="" className="lg:aspect-4/3" />
              </div>
              <header className="flex flex-col gap-2">
                <Eyebrow>Quinta, 18/09 · 19h30</Eyebrow>
                <h1 className="m-0 type-h1 text-balance wrap-anywhere">Liguinha Eternatus #24</h1>
                <p className="m-0 type-small text-ink-muted tabular-nums">
                  Standard · Bo3 · 18 jogadores · 4 rodadas
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <Badge tone="neutral">Finalizado</Badge>
                  <Badge tone="outline">Campeonato</Badge>
                </div>
              </header>

              <p className="m-0 type-body text-pretty wrap-anywhere">
                Liguinha semanal da casa, em suíço com partidas em melhor de 3. Pagamento no balcão
                até 19h15, antes da chamada de presença.
              </p>
            </aside>

            <section id="standings" className="flex scroll-mt-6 flex-col gap-4">
              <div className="flex flex-col gap-1">
                <h2 className="m-0 type-h3">Standings final</h2>
                <p className="m-0 type-small text-ink-muted">
                  Desempate: pontos, OWR, OOWR, confronto direto e sorteio.
                </p>
                <p className="m-0 type-small text-ink-muted md:hidden">
                  Toque no jogador para ver OWR e OOWR.
                </p>
              </div>

              <div className="flex flex-col gap-2 md:hidden">
                {players.map((p) => (
                  <StandingsRow
                    key={p.position}
                    position={p.position}
                    name={p.name}
                    owr={p.owr}
                    oowr={p.oowr}
                    points={p.points}
                    record={p.record}
                    dropped={p.dropped}
                    highlight={p.position === 1}
                  />
                ))}
              </div>

              <StandingsTable
                className="hidden md:block"
                caption="Standings final da Liguinha Eternatus #24"
                players={players}
              />

              {hasDrop ? (
                <p className="m-0 type-caption text-ink-muted">
                  Quem deu drop fica na posição que os pontos dão.
                </p>
              ) : null}
            </section>
          </div>

          <StickyActionBar className="md:hidden" hideWhenInView="standings">
            <Button asChild block>
              <a href="#standings">Ver standings</a>
            </Button>
          </StickyActionBar>
        </div>
      </main>

      <footer className="border-t border-line bg-cream px-6 py-6 md:px-8">
        <div className="mx-auto flex max-w-[1120px] flex-col gap-1">
          <p className="m-0 type-small font-medium text-ink">Eternatus Card House</p>
          <p className="m-0 type-small text-ink-muted">Campeonatos de Pokémon TCG</p>
          <a
            href="#legal"
            className="self-start type-small text-navy-800 underline underline-offset-3"
          >
            Legal e Termos
          </a>
        </div>
      </footer>
    </div>
  )
}
