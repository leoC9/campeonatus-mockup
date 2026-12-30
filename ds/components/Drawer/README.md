Gaveta lateral do backoffice: painel de 520px que abre pela direita, por cima da tela, para consultar ou mexer em algo sem sair dela.

**Você fornece:** `title`, `children` e um destes: `trigger` (um `Button`) ou `open`+`onOpenChange`. Opcionais: `description` (uma linha de apoio), `triggerId`, `defaultOpen`.

- Fecha no X, no Esc e clicando fora, sempre por `onOpenChange(false)`. A página atrás não rola; o conteúdo da gaveta rola, com o topo parado.
- **Com o estado na URL:** monte a gaveta só quando a URL pede. Ao fechar, ela some na hora, e a navegação para o endereço sem ela vem em seguida: não espere o servidor. No app, isso é o `UrlDrawer` (`components/app/url-drawer.tsx`): recebe `closeHref`, `triggerId` e o resto das props da `Drawer`, e a página do servidor pode montá-lo direto. Em `triggerId`, passe o `id` do link que abre: é para ele que o foco vai se a página já carregou com a gaveta aberta.
- `ActionMenu`, `ConfirmDialog` e `Dialog` funcionam dentro dela. O Esc e o clique fora fecham só o que está por cima. Coloque as janelas dentro da `Drawer`, não ao lado.
- Um aviso do `FloatingAlert` pode ser clicado sem fechar a gaveta.
- Com o foco no X, as setas, Page Up, Page Down, Home e End rolam o conteúdo, mesmo que ele seja só texto.
- Clique duplo no gatilho abre e fecha, como no `Dialog`.
- Conteúdo com 24px dos lados e 24px entre os blocos. Lista de ponta a ponta usa `-mx-6` e devolve os 24px na linha.
- Uma gaveta por vez. Para um formulário curto ou uma pergunta, use `Dialog` ou `ConfirmDialog`.
- Só no backoffice. Abaixo de 520px, ocupa a largura toda.
