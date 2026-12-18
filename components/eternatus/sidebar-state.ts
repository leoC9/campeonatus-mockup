// Sem "use client": o layout do app lê o cookie no servidor e já desenha a
// Sidebar na largura certa, sem pular de expandida para recolhida ao carregar.

/** Cookie que guarda a escolha de recolher a Sidebar, para valer em todas as telas. */
const SIDEBAR_COOKIE = "sidebar_recolhida"

/** Um ano: a escolha vale até a pessoa trocar de novo. */
const SIDEBAR_COOKIE_MAX_AGE = 60 * 60 * 24 * 365

/** O valor do cookie diz se a Sidebar abre recolhida. Sem cookie, abre expandida. */
function isSidebarCollapsed(cookieValue: string | undefined): boolean {
  return cookieValue === "1"
}

export { SIDEBAR_COOKIE, SIDEBAR_COOKIE_MAX_AGE, isSidebarCollapsed }
