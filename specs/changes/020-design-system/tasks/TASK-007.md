# TASK-007 — Criar o catálogo de componentes em /design-system

- Change: 020-design-system
- Status: COMPLETED
- Depende de: TASK-005, TASK-006
- Início: 2026-12-09
- Verificação: VERIFIED (2026-12-09) — `pnpm lint` com 0 erros e 1 aviso pré-existente, `pnpm typecheck` sem erros, `pnpm test` com 480 passados e 1 skipped, `pnpm test:e2e` com 157 passados e 20 skipped.
- Evidência: `pnpm lint` exit 0, com 0 erros e 1 aviso pré-existente `react-refresh/only-export-components` em `src/routes/__root.tsx:6`; `pnpm typecheck` exit 0; `pnpm test` exit 0, com 7 ficheiros, 480 passed e 1 skipped (481); `pnpm test:e2e` exit 0, com 157 passed, 20 skipped e 0 failed nos três viewports, 21.6s, depois do build que o próprio comando corre. Os testes do catálogo em `e2e/navigation.spec.ts` passaram, e as leituras de estilo dos testes do tema Game em `e2e/theme.spec.ts` passaram a usar asserções web-first, que repetem até o valor estabilizar.
- Plano de ação: none

## Objetivo

Criar a rota `/design-system` com o catálogo dos tokens, da tipografia, das
primitivas, dos estados e do movimento, usando os mesmos componentes da
aplicação.

## Arquivos

- `src/routes/design-system.tsx` (criação)
- `src/sections/DesignSystem/DesignSystem.tsx` (criação)
- `src/sections/DesignSystem/DesignSystem.module.css` (criação)
- `src/components/CatalogSection.tsx` (criação)
- `src/components/CatalogSection.module.css` (criação)
- `src/router.tsx` (alteração)
- `src/sections/About/About.tsx` (alteração)
- `e2e/navigation.spec.ts` (alteração)
- `e2e/theme.spec.ts` (alteração; extensão de âmbito aprovada)

A alteração em `src/sections/About/About.tsx` é a ligação discreta para o
catálogo, prevista na secção 10.2 de `design.md`. A TASK-006 não cria essa
ligação, para não haver duas alterações ao mesmo ficheiro sem necessidade.

A alteração em `e2e/theme.spec.ts` é uma extensão de âmbito aprovada: troca as
leituras únicas de estilo dos testes do tema Game por asserções web-first, sem
alterar o CSS dos temas nem o comportamento do catálogo.

## Entregáveis

- Rota `/design-system` registada no router, com título `DESIGN SYSTEM`.
- Oito secções, pela ordem da secção 15.1 de `design.md`: fundamentos,
  tipografia, espaço e forma, primitivas, navegação, movimento,
  acessibilidade e tokens.
- As primitivas aparecem com `default`, `hover`, `focus`, `active` e
  `disabled`, usando `Button`, `Chip`, `Card`, `BadgeSquare`, `MediaFrame` e
  `EmptyState`.
- A secção de movimento mostra linhas e estrelas com um botão que alterna
  entre a versão animada e a estática.
- A tabela final lista todos os tokens com nome e valor.
- `src/sections/About/About.tsx` ganha a ligação discreta para
  `/design-system`.
- `e2e/navigation.spec.ts` cobre a abertura da rota a partir de `/sobre-mim`.

## Regras

- A página não tem tema nem CSS de identidade próprios: consome os tokens e os
  componentes da aplicação.
- Nenhuma cor ou tamanho é escrito directamente no catálogo.
- A rota não entra na barra superior nem na navegação lateral.
- A única entrada visível é a ligação em `/sobre-mim`.
- O catálogo mostra os valores reais; não descreve componentes que não
  existam.
- Sem dependências novas.

## Testes

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm test:e2e`
- Verificação de leitura: a rota não aparece em `TopNav` nem em `SideNav`;
  nenhum ficheiro do catálogo declara valores hexadecimais.

## Aceitação

`/design-system` abre, mostra as oito secções, reutiliza as primitivas com os
cinco estados, alterna o movimento para a versão estática, está ligada apenas a
partir de `/sobre-mim`, e `pnpm lint`, `pnpm typecheck`, `pnpm test` e
`pnpm test:e2e` passam.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE
