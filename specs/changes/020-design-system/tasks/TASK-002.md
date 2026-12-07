# TASK-002 — Criar a barra superior e o mapa de rotas

- Change: 020-design-system
- Status: COMPLETED
- Depende de: TASK-001
- Início: 2026-12-06
- Verificação: VERIFIED (2026-12-06)
- Evidência: verificação manual do utilizador em 2026-12-06, ao abrigo da ADR-013 — `pnpm test` exit 0 (7 ficheiros, 470 passed, 1 skipped) e `pnpm test:e2e` exit 0 (139 passed, 8 skipped); `pnpm lint`, `pnpm typecheck`, `pnpm build` e `prettier --check` nos ficheiros tocados também passaram
- Plano de ação: none

## Objetivo

Substituir a navegação global pela barra superior com três páginas exclusivas,
criar a rota `/sobre-mim` e redireccionar as rotas antigas para as âncoras da
landing page.

## Arquivos

- `src/routes/__root.tsx` (alteração)
- `src/routes/__root.module.css` (alteração)
- `src/routes/sobre-mim.tsx` (criação)
- `src/routes/projetos.tsx` (alteração)
- `src/routes/jogos.tsx` (alteração)
- `src/routes/artigos.tsx` (alteração)
- `src/routes/experimentos.tsx` (alteração)
- `src/router.tsx` (alteração)
- `src/components/SiteHeader.tsx` (criação)
- `src/components/SiteHeader.module.css` (criação)
- `src/components/TopNav.tsx` (criação)
- `src/components/TopNav.module.css` (criação)
- `src/components/IdentityStatus.tsx` (criação)
- `src/components/IdentityStatus.module.css` (criação)
- `src/components/Sidebar.module.css` (alteração — deslocar a barra lateral para baixo da barra superior no desktop)
- `src/sections/About/About.tsx` (criação)
- `src/sections/About/About.module.css` (criação)
- `e2e/navigation.spec.ts` (alteração)
- `src/App.test.tsx` (alteração)
- `src/test/content.test.tsx` (alteração)
- `src/test/accessibility.test.tsx` (alteração)
- `e2e/responsive.spec.ts` (alteração)
- `e2e/theme.spec.ts` (alteração)

## Entregáveis

- `SiteHeader` fixo no topo, com `TopNav` à esquerda e `IdentityStatus` à
  direita, e com uma divisória inferior de 1 px quando a página tem scroll.
- `TopNav` com `INÍCIO` → `/`, `CONTATO` → `/contato` e `SOBRE MIM` →
  `/sobre-mim`, com `aria-current="page"` na página actual.
- `IdentityStatus` com o nome de `src/data/profile.ts` e o estado `Online` com
  ponto decorativo em `--color-online`.
- Rota `/sobre-mim` com o componente `About`, ainda mínimo, para a TASK-006
  completar.
- As rotas `/projetos`, `/jogos`, `/artigos` e `/experimentos` redireccionam,
  pelo router, para `/#projetos`, `/#jogos`, `/#artigos` e `/#experimentos`.
- `src/router.tsx` inclui a rota nova.
- `e2e/navigation.spec.ts` cobre as três páginas, a marcação activa e os
  redireccionamentos.
- Os testes unitários e E2E restantes acompanham o novo mapa de rotas, sem
  perderem a cobertura das secções que passam a viver na landing.

## Regras

- O `skip link` para `#conteudo` mantém-se e continua a ser o primeiro elemento
  focável.
- O redireccionamento usa `redirect` do router, sem recarregar o documento e
  sem devolver 404.
- A `Sidebar` não é removida nesta task; a substituição é da TASK-003.
- Nenhum texto de conteúdo é inventado: o nome e o estado vêm de
  `src/data/profile.ts`.
- Alvos de toque de 44 × 44 px, foco visível e contraste conforme a secção 13
  de `design.md`.
- Interface em pt-BR.

## Testes

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm test:e2e`

## Aceitação

As três páginas da barra superior abrem, a ligação activa tem
`aria-current="page"`, as quatro rotas antigas chegam à âncora correspondente
sem 404, e `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm test:e2e` passam.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE
