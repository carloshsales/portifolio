# TASK-003 — Substituir a barra lateral pela navegação por âncoras

- Change: 020-design-system
- Status: COMPLETED
- Depende de: TASK-002
- Início: 2026-12-06
- Verificação: VERIFIED (2026-12-07) — `pnpm lint` sem erros, `pnpm typecheck` exit 0, `pnpm test` com 475 passados e 1 skipped, `pnpm test:e2e` com 160 passados e 20 skipped.
- Evidência: `pnpm lint` exit 0, com 0 erros e 1 aviso pré-existente `react-refresh/only-export-components` em `src/routes/__root.tsx:6`; `pnpm typecheck` exit 0; `pnpm test` exit 0, com 7 ficheiros, 475 passed e 1 skipped (476), 116.11s — o teste novo de `src/App.test.tsx` para o nome do cabeçalho fora da landing explica a subida de 474 para 475; `pnpm test:e2e` exit 0, com 160 passed, 20 skipped e 0 failed nos três viewports, 23.3s, depois do build que o próprio comando corre. As 20 omissões são os testes protegidos por `test.skip` nos viewports onde a navegação por secções não é renderizada, por escolha de design registada.
- Plano de ação: none

## Objetivo

Trocar a barra lateral de rotas por uma navegação de âncoras na landing page, e
fazer a rota `/` apresentar as cinco secções com o item activo sincronizado com
a secção visível.

## Arquivos

- `src/components/SideNav.tsx` (criação)
- `src/components/SideNav.module.css` (criação)
- `src/components/Sidebar.tsx` (remoção)
- `src/components/Sidebar.module.css` (remoção)
- `src/routes/__root.tsx` (alteração)
- `src/routes/__root.module.css` (alteração)
- `src/routes/index.tsx` (alteração)
- `src/sections/Landing/Landing.tsx` (criação)
- `src/sections/Landing/Landing.module.css` (criação)
- `src/components/Section.tsx` (alteração)
- `src/components/Section.module.css` (alteração)
- `src/components/Logo.tsx` (alteração)
- `src/components/SiteHeader.tsx` (alteração)
- `src/components/IdentityStatus.tsx` (alteração)
- `src/sections/Home/Home.tsx` (alteração)
- `src/sections/Skills/Skills.tsx` (alteração)
- `src/styles/globals.css` (alteração)
- `src/styles/tokens.css` (alteração)
- `src/styles/themes/game.css` (alteração)
- `src/test/accessibility.test.tsx` (alteração)
- `src/test/setup.ts` (alteração)
- `src/test/theme.test.tsx` (alteração)
- `src/test/content.test.tsx` (alteração)
- `src/App.test.tsx` (alteração)
- `e2e/navigation.spec.ts` (alteração)
- `e2e/responsive.spec.ts` (alteração)
- `e2e/theme.spec.ts` (alteração)
- `README.md` (alteração)
- `docs/deployment.md` (alteração)
- `opencode.json` (alteração)
- `AGENTS.md` (alteração)
- `docs/rawspec-v2.md` (alteração)
- `docs/decisions/ADR-005-branch-por-tarefa.md` (alteração)
- `docs/decisions/ADR-007-orquestrador-de-agentes.md` (alteração)
- `docs/decisions/ADR-008-pull-request-automatico.md` (alteração)
- `docs/decisions/ADR-010-verificacao-executada-por-agente.md` (alteração)
- `docs/projeto.md` (alteração)
- `docs/orquestrador.md` (alteração)
- `.opencode/agents/executor.md` (alteração)
- `.opencode/agents/orquestrador.md` (alteração)
- `.opencode/agents/verificador.md` (alteração)
- `.opencode/agents/revisor.md` (alteração)
- `.opencode/agents/revisor-b.md` (alteração)
- `.opencode/agents/implementador.md` (alteração)
- `.opencode/agents/explorador.md` (alteração)
- `.opencode/agents/guardiao.md` (alteração)
- `.opencode/commands/startspec.md` (alteração)
- `.opencode/commands/continuespec.md` (alteração)
- `.opencode/commands/orquestrar.md` (alteração)
- `.opencode/commands/arquivespec.md` (alteração)
- `.opencode/commands/archivespec.md` (alteração)
- `.opencode/commands/logspec.md` (alteração)
- `.opencode/commands/clarity.md` (alteração)
- `docs/agent/executor.md` (alteração)
- `docs/agent/verificador.md` (alteração)
- `docs/agent/orquestrador.md` (alteração)
- `docs/agent/implementador.md` (alteração)
- `docs/agent/revisor.md` (alteração)
- `docs/agent/revisor-b.md` (alteração)
- `docs/agent/guardiao.md` (alteração)
- `bakeoff/validate.mjs` (alteração)
- `bakeoff/check-permissions.mjs` (alteração)
- `specs/changes/020-design-system/tasks/TASK-002.md` (alteração: `Verificação`
  passa de `PASSED` para `VERIFIED (2026-12-06)`, valor que o parser aceita)

A alteração em `src/routes/__root.tsx` sobrepõe-se intencionalmente à TASK-002:
a TASK-002 monta a barra superior e esta task retira a `Sidebar` do layout. A
ordem do grafo garante a sequência, e a sobreposição não é uma divergência de
âmbito. O `src/routes/__root.module.css` acompanha o `__root.tsx`: a área de
conteúdo deixa de partilhar o espaço da barra lateral, passa a reservá-lo com
`margin-left: var(--layout-sidenav-width)` e a receber o deslize suave das
âncoras, que o `prefers-reduced-motion` desactiva.

Os ficheiros `src/components/Logo.tsx`, `src/sections/Home/Home.tsx`,
`src/styles/globals.css`, `src/styles/tokens.css`, `src/styles/themes/game.css`,
`src/test/setup.ts`, `src/test/theme.test.tsx`, `src/test/content.test.tsx`,
`src/App.test.tsx` e `e2e/theme.spec.ts` entram no âmbito porque a remoção da
`Sidebar` deixa-os obsoletos: o `Logo` só era importado pela `Sidebar`,
`--sidebar-width` e `--nav-height-mobile` ficavam sem consumidor, e os testes
mediam a estrutura semântica, os ícones e a navegação por rotas da barra
lateral removida. O `Home` passa a ser o `h1` da identidade da landing, e por
isso entra no âmbito. O `Skills` sobe um nível no título, porque o `h1` da
secção `#inicio` passa a ser a identidade, e a ordem dos títulos não pode
saltar um nível. O `tokens.css` recebe os tokens de disposição da secção 5.1
de `design.md`, de que a navegação lateral depende. O `setup.ts` recebe um
duplo de `IntersectionObserver`, que o jsdom não implementa e de que a
navegação por âncoras depende. O `game.css` perde o `--sidebar-width`, que
deixou de ter consumidor.

O `AGENTS.md` e o `docs/rawspec-v2.md` entram no âmbito por decisão do
utilizador, tomada durante a execução desta tarefa: a regra de execução passa a
atribuir ao utilizador **qualquer** comando, e não apenas as verificações e a
publicação, e a alteração documental acompanha o commit da tarefa em vez de
seguir numa branch separada. O `AGENTS.md` revê as três regras que não se
negociam, a secção 0.1, as regras de workflow e a secção de verificações. O
`docs/rawspec-v2.md` revê a política de Git (§9), as verificações (§10) e os
comandos da CLI (§11).

Pelo mesmo motivo e por pedido expresso do utilizador, a regra é aplicada a
**todos** os agentes, comandos e documentos que ainda atribuíam comandos ao
agente. O `.opencode/agents/guardiao.md` e o `docs/agent/guardiao.md` passam a
descrever um guardião que não executa comandos: confirma as condições, prepara e
pede ao utilizador o `verify`, o `log`, o `commit-task` e o `next`, e interpreta
o resultado devolvido. O `.opencode/agents/executor.md` e o
`docs/agent/executor.md` passam a preparar o pedido de verificação e a conferir a
evidência devolvida. Os restantes agentes que ainda atribuíam comandos ao agente
perdem o shell, com excepção do analista de clareza, cujas instruções nunca os
atribuíram: o `implementador` deixa de correr as verificações da task, o
`orquestrador` deixa de pedir permissão para comandos ao vivo e passa a
apresentá-los, e os revisores recebem o diff do utilizador. Os sete comandos `.opencode/commands/*` passam a declarar
que os seus comandos são executados pelo utilizador. O `docs/projeto.md` e o
`docs/orquestrador.md` acompanham a mesma divisão de responsabilidades, e o
`opencode.json` deixa de pedir permissão para `git push` e `git branch -D`. O
`README.md` e o `docs/deployment.md` passam a declarar que a publicação é do
utilizador. As ADR-005, ADR-007, ADR-008 e ADR-010 recebem nota de actualização,
por descreverem o desenho anterior em que o agente executava comandos; o corpo
original mantém-se como registo histórico. O `bakeoff/validate.mjs` e o `bakeoff/check-permissions.mjs`
passam a exigir a negação de shell em todos os agentes, em vez da matriz de
comandos do `executor`.

A remoção da `Sidebar` retirou também a marca que anunciava o nome do perfil com
`aria-label` em todas as páginas. Para não perder esse anúncio, o `SiteHeader`
passa a indicar ao `IdentityStatus` se está na landing: na rota `/`, o nome
continua oculto à acessibilidade, porque o `h1` da secção `#inicio` já o anuncia,
e nas restantes páginas o nome do cabeçalho volta a ser anunciado. O
`src/App.test.tsx` cobre os dois casos.

## Entregáveis

- `SideNav` com `INÍCIO`, `PROJETOS`, `JOGOS`, `ARTIGOS` e `EXPERIMENTOS`,
  a 48 px em New Amsterdam, passo de 90 px no desktop.
- `Landing` compõe `Home`, `Projects`, `Games`, `Articles` e `Experiments` na
  rota `/`, cada uma com a sua âncora (`#inicio`, `#projetos`, `#jogos`,
  `#artigos`, `#experimentos`).
- A `Sidebar` e o respectivo módulo são removidos depois de `__root.tsx`
  deixar de os importar.
- O item activo é actualizado por `IntersectionObserver`, com
  `rootMargin: '-40% 0px -55% 0px'`, e usa `aria-current="true"` mais uma
  régua de 2 px.
- `Section` passa a ter `min-height: 100svh` e `scroll-margin-top` igual a
  `--space-6`. A revisão corrigiu a proposta inicial — altura da barra superior
  mais `--space-6` — porque a área de conteúdo já começa abaixo da barra e a
  soma contava o afastamento duas vezes.
- `SideNav` só aparece na rota `/`; nas restantes páginas existe apenas a barra
  superior.
- O `h1` de identidade nasce no topo da secção `#inicio`, no `Landing`, a
  partir do nome em `src/data/profile.ts`, e reutiliza o `Logo`. A página
  continua a ter um único `h1`, como exige a secção 13.2 de `design.md`.
- O nome do perfil no `IdentityStatus` continua oculto à acessibilidade na
  landing, onde o `h1` da secção `#inicio` o anuncia, e é anunciado nas
  restantes páginas, que perdem a marca da `Sidebar`.
- `e2e/navigation.spec.ts` cobre as cinco âncoras e o item activo;
  `e2e/responsive.spec.ts` cobre o desaparecimento da navegação lateral no
  mobile.

## Regras

- A navegação usa âncoras nativas, sem sequestrar o scroll e sem alterar a
  rota.
- O scroll suave só é aplicado quando `prefers-reduced-motion` não está activo.
- Nenhuma secção muda de conteúdo nesta task; a composição interna é das
  TASK-004 e TASK-005.
- A navegação lateral não é renderizada fora da landing.
- O estado activo não depende só da cor.
- Sem scroll horizontal em 320 px.
- Interface em pt-BR.

## Testes

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm test:e2e`

## Aceitação

`/` mostra as cinco secções com âncoras, os cinco itens da navegação lateral
rolam para a secção certa, o item activo acompanha o scroll, a `Sidebar` já não
existe no código e `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm test:e2e`
passam.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE
