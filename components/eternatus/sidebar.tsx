"use client"

import * as React from "react"
import Link from "next/link"
import { cn } from "cn"
import {
  ArrowUpRightIcon,
  GlobeIcon,
  LogOutIcon,
  PanelLeftCloseIcon,
  PanelLeftOpenIcon,
  TrophyIcon,
} from "lucide-react"

import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

import { SIDEBAR_COOKIE, SIDEBAR_COOKIE_MAX_AGE } from "./sidebar-state"

type SidebarItem = {
  label: string
  href: string
  /** Ícone da Lucide; é o que sobra com a Sidebar recolhida. */
  icon: React.ReactNode
  current?: boolean
}

type SidebarLiveTournament = {
  id: string | number
  /** Nome sem o número da edição: "Liguinha Eternatus". Corta com "…" quando não cabe. */
  name: string
  /** "#24". Nunca corta. */
  edition?: string
  round: number
  /** `ready` e `closed` pedem uma ação do lojista: o ponto fica verde. */
  status: "running" | "ready" | "closed"
  href: string
  current?: boolean
}

type SidebarAccount = {
  name: string
  /** "Organizador". */
  role: string
  /** Sem `href`, o perfil é só leitura. */
  href?: string
  current?: boolean
}

const LIVE_STATUS: Record<SidebarLiveTournament["status"], string> = {
  running: "Em andamento",
  ready: "Pronta para fechar",
  closed: "Fechada",
}

const WAITS_FOR_STORE = new Set<SidebarLiveTournament["status"]>(["ready", "closed"])

const SHORTCUT_KEYS = "Control+B Meta+B"

// O que some ao recolher. Só a opacidade: o leitor de tela continua lendo o nome do link.
const FADES =
  "transition-opacity duration-200 group-data-collapsed/sidebar:pointer-events-none group-data-collapsed/sidebar:opacity-0 motion-reduce:transition-none"

// Contorno de foco claro, porque o fundo é navy.
const FOCUS =
  "focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-on-navy"

// O traço do ícone engrossa no hover e no item atual: o item não tem fundo.
const ICON_WEIGHT =
  "[&_svg]:shrink-0 [&_svg]:stroke-[1.5] [&_svg]:transition-[stroke-width] [&_svg]:duration-150 hover:[&_svg]:stroke-[2.25] aria-[current=page]:[&_svg]:stroke-[2.25] motion-reduce:[&_svg]:transition-none"

const ITEM = cn(
  "flex min-h-10 items-center gap-2.5 overflow-hidden rounded-md px-3 type-ui text-on-navy-muted no-underline transition-colors hover:text-on-navy aria-[current=page]:font-medium aria-[current=page]:text-on-navy [&_svg]:size-4",
  ICON_WEIGHT,
  FOCUS,
)

// A plataforma não muda com a página aberta: não há o que assinar.
function subscribeNever() {
  return () => {}
}

function isMac() {
  return /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
}

function initials(name: string) {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase()
}

// Navegação lateral do backoffice, em navy. 252px expandida e 64px recolhida:
// os ícones, os pontos e o avatar ficam no mesmo eixo nos dois estados.
// Recolher vale para todas as telas: a escolha vai para o cookie `SIDEBAR_COOKIE`.
function Sidebar({
  items,
  live = [],
  account,
  onSignOut,
  siteHref,
  title = "Campeonatus",
  subtitle,
  collapsed: controlledCollapsed,
  defaultCollapsed = false,
  onCollapsedChange,
  className,
}: {
  items: SidebarItem[]
  /** Campeonatos com rodada em jogo. Sem nenhum, a seção "Ao vivo" some. */
  live?: SidebarLiveTournament[]
  account: SidebarAccount
  /** Sem ele, o Sair não aparece. */
  onSignOut?: () => void
  /** O site da loja, no rodapé. */
  siteHref?: string
  title?: string
  /** O nome da loja: "Eternatus TCG". */
  subtitle?: string
  collapsed?: boolean
  /** No app, `isSidebarCollapsed` do cookie, lido no servidor. */
  defaultCollapsed?: boolean
  onCollapsedChange?: (collapsed: boolean) => void
  className?: string
}) {
  const [ownCollapsed, setOwnCollapsed] = React.useState(defaultCollapsed)
  const collapsed = controlledCollapsed ?? ownCollapsed
  const mac = React.useSyncExternalStore(subscribeNever, isMac, () => false)
  const shortcut = mac ? "⌘+B" : "Ctrl+B"
  const liveTitleId = React.useId()
  const [openHint, setOpenHint] = React.useState<string | null>(null)
  const hints = React.useMemo(() => ({ openHint, setOpenHint }), [openHint])
  const expandButton = React.useRef<HTMLButtonElement>(null)
  const collapseButton = React.useRef<HTMLButtonElement>(null)
  // O botão que fez a troca some: o foco passa para o que entrou no lugar.
  const handOffFocus = React.useRef(false)

  const latest = React.useRef({
    collapsed,
    controlledCollapsed,
    onCollapsedChange,
  })
  React.useEffect(() => {
    latest.current = { collapsed, controlledCollapsed, onCollapsedChange }
  })

  const toggle = React.useCallback(() => {
    const {
      collapsed: was,
      controlledCollapsed: controlled,
      onCollapsedChange: notify,
    } = latest.current
    const next = !was
    const focused = document.activeElement
    handOffFocus.current = focused === expandButton.current || focused === collapseButton.current
    if (controlled === undefined) setOwnCollapsed(next)
    try {
      document.cookie = `${SIDEBAR_COOKIE}=${next ? "1" : "0"}; path=/; max-age=${SIDEBAR_COOKIE_MAX_AGE}; samesite=lax`
    } catch {
      // Sem cookie, como no canvas do DS, a escolha vale só nesta tela.
    }
    notify?.(next)
  }, [])

  React.useEffect(() => {
    if (!handOffFocus.current) return
    handOffFocus.current = false
    const target = collapsed ? expandButton : collapseButton
    target.current?.focus({ preventScroll: true })
  }, [collapsed])

  // Ctrl+B no Windows e no Linux, ⌘+B no Mac. Em texto editável, continua sendo negrito.
  React.useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      // O preenchimento automático do Chrome dispara `keydown` sem `key`.
      const key = event.key?.toLowerCase()
      if (event.repeat || event.shiftKey || event.altKey || key !== "b") return
      if (mac ? !event.metaKey || event.ctrlKey : !event.ctrlKey || event.metaKey) return
      if (event.target instanceof HTMLElement && event.target.isContentEditable) return
      event.preventDefault()
      toggle()
    }
    document.addEventListener("keydown", onKeyDown)
    return () => document.removeEventListener("keydown", onKeyDown)
  }, [mac, toggle])

  // Expandida, o texto já está à vista: a dica só entra quando sobra o ícone.
  const whenCollapsed = (text: string) => (collapsed ? text : undefined)

  return (
    <OpenHintContext.Provider value={hints}>
      <nav
        aria-label="Menu do backoffice"
        data-slot="sidebar"
        data-collapsed={collapsed || undefined}
        className={cn(
          "group/sidebar sticky top-0 z-30 flex h-dvh w-63 shrink-0 flex-col overflow-hidden bg-sidebar text-on-navy transition-[width] duration-200 ease-out data-collapsed:w-16 motion-reduce:transition-none",
          className,
        )}
      >
        <div className="flex shrink-0 items-center gap-3 border-b border-on-navy/10 px-4 py-5">
          {/* Expandida, a marca é só a marca; recolhida, é o botão de expandir. */}
          <Hint text={whenCollapsed(`Expandir menu (${shortcut})`)}>
            <button
              ref={expandButton}
              type="button"
              aria-label="Expandir menu"
              aria-expanded={false}
              aria-keyshortcuts={SHORTCUT_KEYS}
              aria-hidden={collapsed ? undefined : true}
              tabIndex={collapsed ? 0 : -1}
              onClick={toggle}
              className={cn(
                "group/brand pointer-events-none grid size-8 shrink-0 place-items-center rounded-md text-on-navy group-data-collapsed/sidebar:pointer-events-auto group-data-collapsed/sidebar:cursor-pointer [&_svg]:col-start-1 [&_svg]:row-start-1 [&_svg]:stroke-[1.5] [&_svg]:transition-opacity [&_svg]:duration-200 motion-reduce:[&_svg]:transition-none",
                FOCUS,
              )}
            >
              <TrophyIcon
                aria-hidden
                className="size-4 group-data-collapsed/sidebar:group-hover/brand:opacity-0 group-data-collapsed/sidebar:group-focus-visible/brand:opacity-0"
              />
              <PanelLeftOpenIcon
                aria-hidden
                className="size-4.5 opacity-0 group-data-collapsed/sidebar:group-hover/brand:opacity-100 group-data-collapsed/sidebar:group-focus-visible/brand:opacity-100"
              />
            </button>
          </Hint>
          <div className={cn("flex min-w-0 flex-col whitespace-nowrap", FADES)}>
            <span className="type-body font-semibold text-on-navy">{title}</span>
            {subtitle ? (
              <span className="truncate type-caption font-normal text-on-navy-muted">
                {subtitle}
              </span>
            ) : null}
          </div>
          <Hint text={collapsed ? undefined : `Recolher menu (${shortcut})`}>
            <button
              ref={collapseButton}
              type="button"
              aria-label="Recolher menu"
              aria-expanded
              aria-keyshortcuts={SHORTCUT_KEYS}
              onClick={toggle}
              className={cn(
                "ml-auto grid size-8 shrink-0 cursor-pointer place-items-center rounded-md text-on-navy-muted transition-[color,opacity,visibility] duration-200 hover:text-on-navy group-data-collapsed/sidebar:invisible group-data-collapsed/sidebar:opacity-0 motion-reduce:transition-none [&_svg]:size-4.5 [&_svg]:stroke-[1.5]",
                FOCUS,
              )}
            >
              <PanelLeftCloseIcon aria-hidden />
            </button>
          </Hint>
        </div>

        <div className="min-h-0 flex-1 overflow-x-hidden overflow-y-auto px-3 py-4 [scrollbar-width:thin]">
          <ul className="m-0 flex list-none flex-col gap-0.5 p-0">
            {items.map((item) => (
              <li key={item.href}>
                <Hint text={whenCollapsed(item.label)}>
                  <Link
                    href={item.href}
                    aria-current={item.current ? "page" : undefined}
                    className={ITEM}
                  >
                    {item.icon}
                    <span className={cn("min-w-0 flex-1 truncate", FADES)}>{item.label}</span>
                  </Link>
                </Hint>
              </li>
            ))}
          </ul>

          {live.length > 0 ? (
            <>
              {/* Recolhida, o título vira uma divisória curta no mesmo lugar. */}
              <div className="relative mt-6 mb-1.5 h-4 transition-[height,margin] duration-200 before:absolute before:top-0 before:left-2 before:h-px before:w-6 before:bg-on-navy/10 before:opacity-0 before:transition-opacity group-data-collapsed/sidebar:my-2 group-data-collapsed/sidebar:h-px group-data-collapsed/sidebar:before:opacity-100 motion-reduce:transition-none">
                <p
                  id={liveTitleId}
                  className={cn(
                    "absolute top-0 left-3 m-0 type-eyebrow whitespace-nowrap text-on-navy-muted uppercase",
                    FADES,
                  )}
                >
                  Ao vivo
                </p>
              </div>
              <ul aria-labelledby={liveTitleId} className="m-0 flex list-none flex-col gap-0.5 p-0">
                {live.map((tournament) => (
                  <LiveItem key={tournament.id} tournament={tournament} />
                ))}
              </ul>
            </>
          ) : null}
        </div>

        {siteHref ? (
          <div className="shrink-0 px-3 pb-3">
            <Hint text={whenCollapsed("Site da loja")}>
              <Link href={siteHref} className={ITEM}>
                <GlobeIcon aria-hidden />
                <span className={cn("min-w-0 flex-1 truncate", FADES)}>Site da loja</span>
                <ArrowUpRightIcon
                  aria-hidden
                  className={cn("size-3.5! text-on-navy-muted", FADES)}
                />
              </Link>
            </Hint>
          </div>
        ) : null}

        {/* Perfil e Sair lado a lado; recolhida, um embaixo do outro, no eixo dos ícones. */}
        <div className="relative h-17.25 shrink-0 border-t border-on-navy/10 transition-[height] duration-200 group-data-collapsed/sidebar:h-28.25 motion-reduce:transition-none">
          <Account account={account} hint={whenCollapsed(accountHint(account))} />
          {onSignOut ? (
            <Hint text="Sair da conta">
              <button
                type="button"
                aria-label="Sair da conta"
                onClick={onSignOut}
                className={cn(
                  "absolute top-4.5 right-3 grid size-8 cursor-pointer place-items-center rounded-md text-on-navy-muted transition-colors hover:text-danger-soft group-data-collapsed/sidebar:top-16 group-data-collapsed/sidebar:right-auto group-data-collapsed/sidebar:left-3.5 group-data-collapsed/sidebar:size-9 group-data-collapsed/sidebar:animate-in group-data-collapsed/sidebar:fade-in group-data-collapsed/sidebar:duration-200 motion-reduce:animate-none [&_svg]:size-4",
                  ICON_WEIGHT,
                  FOCUS,
                )}
              >
                <LogOutIcon aria-hidden />
              </button>
            </Hint>
          ) : null}
        </div>
      </nav>
    </OpenHintContext.Provider>
  )
}

function LiveItem({ tournament }: { tournament: SidebarLiveTournament }) {
  const { name, edition, round, href, current } = tournament
  const status = LIVE_STATUS[tournament.status]
  const fullName = edition ? `${name} ${edition}` : name
  return (
    <li>
      {/* A dica fica também expandida: o nome pode estar cortado. */}
      <Hint text={`${fullName} · Rodada ${round} · ${status}`}>
        <Link
          href={href}
          aria-current={current ? "page" : undefined}
          className={cn(
            ITEM,
            "min-h-9 group-data-collapsed/sidebar:mx-0.5 group-data-collapsed/sidebar:w-9 group-data-collapsed/sidebar:px-2.5",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "flex w-4 shrink-0 justify-center before:size-2 before:rounded-full",
              WAITS_FOR_STORE.has(tournament.status)
                ? "before:bg-on-navy-ready before:ring-4 before:ring-on-navy-ready/15"
                : "before:bg-on-navy-info",
            )}
          />
          {/* O nome corta antes da edição, que nunca some. */}
          <span className={cn("flex min-w-0 flex-1 gap-1 whitespace-nowrap", FADES)}>
            <span className="min-w-0 truncate">{name}</span>
            {edition ? <span className="shrink-0">{edition}</span> : null}
          </span>
          <span
            aria-hidden
            className={cn(
              "-ml-1 shrink-0 type-caption font-normal text-on-navy-muted tabular-nums",
              FADES,
            )}
          >
            R{round}
          </span>
          <span className="sr-only">
            , rodada {round}, {status.toLowerCase()}
          </span>
        </Link>
      </Hint>
    </li>
  )
}

// Recolhida, a dica do perfil diz para onde o link leva; sem link, diz o papel.
function accountHint({ name, role, href }: SidebarAccount): string {
  return `${name} · ${href ? "Meu perfil" : role}`
}

function Account({ account, hint }: { account: SidebarAccount; hint?: string }) {
  const place =
    "absolute top-3 right-13 left-3 h-11 py-1.5 pr-1.5 pl-1 group-data-collapsed/sidebar:right-3"
  const content = (
    <>
      <span
        aria-hidden
        className="grid size-8 shrink-0 place-items-center rounded-full bg-on-navy/14 type-caption font-semibold text-on-navy"
      >
        {initials(account.name)}
      </span>
      <span className={cn("flex min-w-0 flex-1 flex-col", FADES)}>
        <span className="truncate font-medium text-on-navy">{account.name}</span>
        <span className="truncate type-caption font-normal text-on-navy-muted">{account.role}</span>
      </span>
    </>
  )

  return (
    <Hint text={hint}>
      {account.href ? (
        <Link
          href={account.href}
          aria-label={`${account.name}, ${account.role}. Meu perfil`}
          aria-current={account.current ? "page" : undefined}
          className={cn(ITEM, place)}
        >
          {content}
        </Link>
      ) : (
        <div className={cn(ITEM, place, "hover:text-on-navy-muted hover:[&_svg]:stroke-[1.5]")}>
          {content}
        </div>
      )}
    </Hint>
  )
}

// Uma dica aberta por vez, como no canvas: a do foco sai quando o mouse abre outra.
const OpenHintContext = React.createContext<{
  openHint: string | null
  setOpenHint: React.Dispatch<React.SetStateAction<string | null>>
}>({ openHint: null, setOpenHint: () => {} })

// A dica à direita do item. Fica montada mesmo sem texto, para o item não ser
// recriado (e perder o foco) quando a Sidebar recolhe ou expande.
function Hint({ text, children }: { text?: string; children: React.ReactElement }) {
  const id = React.useId()
  const { openHint, setOpenHint } = React.useContext(OpenHintContext)
  return (
    <Tooltip
      open={Boolean(text) && openHint === id}
      onOpenChange={(open) =>
        setOpenHint((current) => (open ? id : current === id ? null : current))
      }
    >
      <TooltipTrigger asChild className={FOCUS}>
        {children}
      </TooltipTrigger>
      {text ? (
        <TooltipContent side="right" sideOffset={12}>
          {text}
        </TooltipContent>
      ) : null}
    </Tooltip>
  )
}

export { Sidebar, type SidebarAccount, type SidebarItem, type SidebarLiveTournament }
