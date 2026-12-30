Seletor de placar: opções lado a lado, da mesma largura, para dizer o resultado de uma partida em um clique.

**Você fornece:** `options` (`{value, label, ariaLabel?, text?}`, na ordem da tela), `label` (nome acessível do grupo) e `value`+`onChange` ou `defaultValue`. Opcionais: `disabled`, `className`.

- `value={null}` é a mesa sem resultado: nada marcado. Clicar na opção marcada não desmarca; para limpar, a tela oferece outra ação.
- Placar com meia-risca ("2–1"), do lado de quem está à esquerda para o da direita, com "Empate" no meio. `text: true` na opção que é palavra, e não placar.
- `ariaLabel` diz o placar e quem vence: "2 a 1, vitória de pedro.hbk".
- É um grupo de rádio: um Tab entra nele, as setas trocam a escolha e o Espaço marca a opção com foco. Como a seta já escolhe, grave só no botão da janela, nunca no `onChange`.
- O número de colunas é o de opções: 3 na Bo1, 5 na Bo3, 7 na Bo5, com 8px entre elas. Cabe no `Dialog` de 480px.
- Para filtrar ou escolher uma configuração, use `Segmented`.
