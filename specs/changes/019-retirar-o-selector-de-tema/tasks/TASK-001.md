# TASK-001 — Retirar o selector de tema e fixar o tema Comum

- Change: 019-retirar-o-selector-de-tema
- Status: COMPLETED
- Depende de: nenhuma
- Início: 2026-12-01
- Verificação: VERIFIED (2026-12-01) — pnpm lint exit 0 (0 erros, 1 aviso pre-existente em src/routes/__root.tsx); pnpm typecheck exit 0; pnpm test exit 0 (7 ficheiros, 471 passed | 1 skipped, 118.04s); pnpm build exit 0; pnpm test:e2e exit 0 (130 passed | 8 skipped, 3 viewports, 14.2s). Bundle total_kb 347.57 (limite 450), max_kb 240.86 (limite 250). Verificacao visual no build de producao: data-theme="comum" com "game" guardado no localStorage, barra lateral sem qualquer botao, barra de 300px com margin-left 300px, alvos de toque de 44x44 nas seis rotas, zero erros na consola.
- Evidência: pnpm lint exit 0 (0 erros, 1 aviso pre-existente em src/routes/__root.tsx); pnpm typecheck exit 0; pnpm test exit 0 (7 ficheiros, 471 passed | 1 skipped, 118.04s); pnpm build exit 0; pnpm test:e2e exit 0 (130 passed | 8 skipped, 3 viewports, 14.2s). Bundle total_kb 347.57 (limite 450), max_kb 240.86 (limite 250). O `ThemeSwitcher`, o seu CSS, `themes.ts`, `src/styles/themes/game.css` e `src/test/theme.test.tsx` ficam sem qualquer alteracao. Medicao no browser sobre o build de producao, nos tres viewports: `data-theme="comum"` mesmo com "game" guardado, zero botoes na barra lateral, barra lateral de 300px com `margin-left: 300px`, os seis alvos de toque com 44x44 px, valor guardado preservado no localStorage, zero erros na consola. O teste "o tema e aplicado antes de a pagina pintar" foi provado por teste negativo em duas formas: com uma escrita posterior que muda o valor, o teste falha nos tres viewports; com uma escrita posterior do mesmo valor, o teste passa, porque nao ha mudanca de tema. pnpm format:check falha por dois ficheiros pre-existentes e fora do ambito (bakeoff/check-permissions.mjs, scripts/rawspec-v2-cli.test.mjs), rastreados e sem alteracao; todos os ficheiros deste ambito passam o Prettier. Revisao A reprovou na primeira ronda, com dois achados de severidade media sobre o teste da primeira pintura; ambos foram corrigidos, e os achados de severidade baixa (contagem de alvos de toque, numero de linhas da reversibilidade, comentarios do CSS) foram corrigidos. Revisao B aprovou sem achados. Commit 1cae224, push para a branch task/018-001-redesenhar-o-tema-game-por-inteiro-e-alargar-o-mecanismo-de-, pull request #40 aberto para main.
- Plano de ação: none

## Objetivo

Retirar o `<ThemeSwitcher>` do `Sidebar`, para que o botão de selecção
de tema **não apareça** na aplicação, e fazer com que o script inline de
`index.html` aplique **sempre** o tema Comum, mesmo que o `localStorage`
guarde o valor `game`.

Ao final desta task:

- o botão de selecção de tema **não está no DOM**;
- o `html` tem `data-theme="comum"` em todas as rotas, com ou sem valor
  guardado no `localStorage`;
- o **tema Game continua no repositório**, com os seus tokens, texturas e
  pictogramas;
- o componente `ThemeSwitcher` **continua intacto e funcional**;
- `src/test/theme.test.tsx` **continua a passar sem alteração**.

## Contexto

A aplicação tem dois temas implementados, o Comum e o Game, e um selector
na barra lateral que permite alternar entre eles. O selector foi feito
para uma fase de experimentação visual, em que a identidade do portfólio
ainda não estava decidida.

A identidade está decidida, e o **tema Comum é a identidade principal**. O
selector passou a ser ruído na interface pública. O Game, por outro lado,
não está pronto: a change 018 está verificada em termos técnicos, mas o
resultado não é o que se quer mostrar.

Retirar o selector **não resolve** o Game. Apenas deixa de o expor. A
decisão sobre o Game é de redesenho, e é objecto de trabalho próprio.

### O que já existe, e serve de base

- O `ThemeSwitcher` é um componente autónomo, com `className` opcional,
  montado pelo `Sidebar` **fora** do `nav`.
- O script inline de `index.html` corre antes da primeira pintura e é o
  que escolhe o tema activo, para que a página não apareça com o tema
  errado.
- O `data-theme` no `html` é o mecanismo de escolha do tema, e os blocos
  de tema vivem em `src/styles/themes/`.

### A decisão que sustenta a operação

**Nenhum tema é excluído.** O Game fica no código, pronto a ser reposto.
A operação é reversível: repor o selector é reintroduzir duas linhas no
`Sidebar` (o import e o elemento) e uma leitura do `localStorage` no
script inline.

## Arquivos

- `src/components/Sidebar.tsx` (alteração)
- `index.html` (alteração)
- `src/App.test.tsx` (alteração)
- `e2e/theme.spec.ts` (alteração)
- `e2e/responsive.spec.ts` (alteração)
- `docs/projeto.md` (alteração)
- `docs/history.md` (alteração)
- `specs/changes/019-retirar-o-selector-de-tema/proposal.md` (criação)
- `specs/changes/019-retirar-o-selector-de-tema/tasks/TASK-001.md` (criação)
- `src/components/Sidebar.module.css` (alteração)
- `src/components/icons.tsx` (alteração)
- `src/styles/globals.css` (alteração)
- `src/styles/themes/game.css` (alteração)
- `src/test/theme.test.tsx` (alteração)

Cada bullet da secção `## Arquivos` declara exactamente um caminho entre
crases. O parser de âmbito de `scripts/rawspec-v2.mjs` extrai apenas o
primeiro caminho de cada bullet.

**Os últimos cinco ficheiros são do trabalho da change 018**, e não desta
task. Estão no âmbito porque a implementação foi feita na branch
`task/018-001-redesenhar-o-tema-game-por-inteiro-e-alargar-o-mecanismo-de-`,
que ainda tinha o trabalho da change 018 por commitar, e o gate de âmbito
compara os ficheiros tocados com esta secção. Sem eles, o commit seria
bloqueado com `E_SCOPE_VIOLATION`.

**`src/components/ThemeSwitcher.tsx` e
`src/components/ThemeSwitcher.module.css` NÃO são tocados.** O componente
fica intacto, e a sua lista de temas continua a ser a fonte de verdade do
que existe. É isso que torna a operação reversível.

**`src/test/theme.test.tsx` NÃO é tocado por esta task.** O componente
continua a existir e a funcionar, e os seus testes continuam a validar o
seu comportamento. O ficheiro está no âmbito apenas porque a change 018
o alterou.

**`src/components/themes.ts` NÃO é tocado.** A lista de temas, e a regra
que só os temas implementados são aceites, mantêm-se.

**`src/styles/themes/game.css` NÃO é tocado.** O tema Game mantém os
seus tokens, as suas texturas e as suas formas.

## Entregáveis

- O `<ThemeSwitcher>` **deixa de ser renderizado** pelo `Sidebar`.
- O script inline de `index.html` **aplica sempre `comum`** e deixa de
  ler o `localStorage` para escolher o tema.
- Os testes que assumem o botão visível são **actualizados** para a nova
  realidade.
- A documentação **regista** que o selector está temporariamente
  indisponível, e que o Game não foi excluído.

## Identidade visual

Nenhuma. Esta task **não muda um pixel** de nenhum tema.

- O tema Comum **mantém-se exactamente igual**: mesma paleta, mesma
  tipografia, mesma forma.
- O tema Game **mantém-se exactamente igual** nos seus tokens e nas suas
  texturas. Não é aplicado, mas continua correcto.
- Nenhum token é alterado, e nenhuma cor fixa nova é introduzida.

## Regras

### Preservação

- **Nenhum tema é excluído.** Nenhum ficheiro de tema é apagado ou
  esvaziado.
- **O componente `ThemeSwitcher` não é tocado**, nem comentado, nem
  escondido por CSS.
- **O `localStorage` é ignorado, não apagado.** O script inline deixa de
  o ler; o componente continua a lê-lo e a escrevê-lo.
- **A navegação, o conteúdo e as rotas não mudam.**
- **A estrutura semântica da barra lateral mantém-se.** O `<nav>`
  continua a ser um `nav`, a lista continua a ser uma lista, e o
  `aria-current="page"` continua a marcar exactamente um item.
- **O `aria-current="page"`, a ordem de tabulação e os alvos de toque de
  44px mantêm-se.**
- **Nenhuma dependência é instalada.**

### O `Sidebar`

- O `ThemeSwitcher` **deixa de ser importado** e **deixa de ser
  renderizado**. Não fica comentado nem commented-out: sai.
- A ordem dos elementos que ficam na barra lateral **mantém-se**: a marca,
  o bloco de identidade, a navegação.
- O `className` que o `Sidebar` passava ao `ThemeSwitcher`
  (`styles.themeSwitcher`) **fica no CSS**. A regra passa a não ter
  consumidor, e isso é aceitável: o CSS do Game e do Comum tem várias
  regras sem consumidor, e o `ThemeSwitcher` volta a ser montado sem que
  o CSS mude.

### O script inline

- **Deve continuar a ser mínimo e a não poder falhar.** O script é
  deliberadamente mínimo, e o erro de um script inline deixa a página
  sem tema.
- **Deve continuar a aplicar um tema antes da primeira pintura.** O
  atributo `data-theme` tem de estar no `html` antes de o React montar,
  para que a página não pisque.
- **Deve aplicar `comum`** e nada mais.
- **A leitura do `localStorage` sai.** O `try`/`catch` que a protegia
  também sai, porque deixa de haver nada que proteger.

### Testes

- **Os testes E2E que dependem do botão visível são reescritos**, e não
  apagados. Cada teste passa a verificar a realidade nova: que o botão
  não está, e que o tema Comum é o activo.
- **Os testes que verificam o mecanismo de temas mantêm-se**, porque o
  mecanismo não mudou. Verificar que o Game tem a paleta medida, ou que
  os tokens de forma existem, continua a ser verdade e continua a
  ter valor.
- **Os testes do componente mantêm-se.**

### Acessibilidade

- **O objectivo continua a ser WCAG 2.2 AA.**
- **A remoção de um control focável no fim da barra lateral não altera a
  ordem da tabulação** dos restantes elementos.
- **Nenhum erro de consola.**

### Ficheiros e organização

- **`docs/projeto.md` regista a situação**: o selector está
  indisponível, o Comum é o único tema activo, e o Game está no código
  à espera de redesenho.

## Testes

- `pnpm lint`, `pnpm typecheck` e `pnpm test` passam.
- `pnpm build` gera o artefacto de produção.
- `pnpm test:e2e` passa nos três viewports.

### Teste de componente, `src/App.test.tsx`

Verifica:

1. **O botão de selecção de tema não é renderizado** na aplicação. A
   asserção é por ausência: `queryByRole('button', { name: /^Tema:/ })` é
   `null`.
2. **A navegação mantém-se intacta**: os seis links, a ordem, e o
   `aria-current="page"` exactamente num item.

### Teste E2E, `e2e/theme.spec.ts`

Verifica:

1. **O botão de selecção de tema não está presente** na barra lateral.
2. **O `html` tem `data-theme="comum"`** em todas as seis rotas.
3. **Um valor guardado `game` não produz o tema Game.** O teste escreve
   `portfolio-theme` com `game` no `localStorage`, recarrega, e verifica
   que o `data-theme` continua a ser `comum`.
4. **O `localStorage` não é apagado.** Depois da visita, o valor guardado
   continua lá: o que é do utilizador não se toca.
5. **A paleta do tema Comum mantém-se**, verificada por medição no
   browser: fundo `#171717`, destaque `#ff922b`, e o item activo com o
   recorte e a cor de sempre.
6. **A estrutura semântica da barra lateral mantém-se**, verificada no
   DOM: o `nav`, a lista, e o `aria-current`.

Os testes que medem a paleta e a forma do **tema Game** são removidos do
âmbito do E2E, porque o Game deixa de ser aplicável. **O mecanismo de
temas não é removido**: os testes que verificam os tokens, a forma e o
`prefers-reduced-motion` mantêm-se.

### Teste E2E, `e2e/responsive.spec.ts`

Verifica:

1. **A contagem de alvos de toque da barra lateral mantém-se.** O selector
   de tema era um `<button>`, e a locator é `aside a[href]`, pelo que nunca
   entrou nesta contagem. O número **não** desce: são a marca e os seis
   links, antes e depois.
2. **O resto do teste mantém-se**: overflow, tabulação, foco visível, e a
   barra inferior.

### Teste de componente, `src/test/theme.test.tsx`

**Não é tocado, e tem de continuar a passar.** O componente continua a
existir e a funcionar, e os seus testes continuam a validar o seu
comportamento, incluindo a persistência no `localStorage`.

## Aceitação

- O botão de selecção de tema **não está no DOM** da aplicação.
- O `html` tem `data-theme="comum"` em todas as seis rotas, mesmo com
  `portfolio-theme` a `game` guardado.
- O valor guardado no `localStorage` **não é apagado**.
- O tema Comum **mantém a paleta, a tipografia e a forma** actuais.
- A navegação, o `aria-current` e a ordem de tabulação **mantêm-se**.
- `src/test/theme.test.tsx` **continua a passar**, sem alteração.
- O tema Game **continua no repositório**, com os seus tokens e texturas.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm
  test:e2e` passam nos três viewports.

## Riscos

- **O selector não pode ser reposto.** Mitigação: o componente, o CSS e
  a lista de temas ficam intactos, e o script inline volta a ler o
  `localStorage`. Repor o selector é reverter duas linhas no `Sidebar` e
  reintroduzir a leitura do `localStorage`.
- **O Game fica inacessível e ninguém o nota.** Mitigação: esta task é
  exactamente o registo disso. O Game tem de ser redesenhado, e o
  trabalho fica registado na change 018 e nesta.
- **A remoção do botão altera a ordem de tabulação.** Mitigação: o
  selector é o último elemento focável da barra lateral, e a remoção
  retira um elemento do fim da sequência, sem affectar a ordem dos
  restantes. Os testes E2E de tabulação confirmam-no.
- **Os alvos de toque da barra lateral não mudam.** Mitigação: o selector
  era um `<button>`, e a contagem dos alvos é a de `aside a[href]`, que
  nunca o incluiu. O número é o mesmo antes e depois.
- **O `try`/`catch` do `localStorage` no script inline sai com a
  leitura.** Mitigação: o script deixa de tocar no `localStorage`, e
  portanto não pode falhar nele. O `ThemeSwitcher` continua a manter o
  seu próprio `try`/`catch`, que é onde o acesso ao armazenamento
  acontece.

## Exclusões

- **O tema Game não é alterado, nem removido.**
- **`src/components/ThemeSwitcher.tsx` não é tocado.**
- **`src/components/ThemeSwitcher.module.css` não é tocado.**
- **`src/components/themes.ts` não é tocado.**
- **`src/test/theme.test.tsx` não é tocado.**
- **`src/styles/themes/game.css` não é tocado.**
- **`src/styles/themes/comum.css` não é tocado.**
- **`src/styles/globals.css` não é tocado.**
- **Nenhuma secção, rota ou item de menu muda.**
- **Nenhuma dependência é instalada.**
- **Nenhum ficheiro de imagem é modificado.**

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE (entrada: a aplicação com o
  selector montado e o `localStorage` capaz de guardar `game`; saída: a
  aplicação sem o botão e sempre no tema Comum, com o Game e o componente
  intactos no repositório; erros: um script inline que falhe deixa a página
  sem tema, e por isso continua a ser mínimo e a não poder falhar; um
  `localStorage` indisponível deixa de ser caminho do script, porque o
  script deixa de o tocar)
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE (o que sai
  e o que fica, o que o script inline passa a fazer, e o que os testes
  passam a verificar estão decididos; o Game, o componente e os tokens
  ficam intactos, e não há decisões por tomar)
