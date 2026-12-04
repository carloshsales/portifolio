# TASK-003 — Substituir a barra lateral pela navegação por âncoras

- Change: 020-design-system
- Status: PENDING
- Depende de: TASK-002
- Início: —
- Verificação: PENDING
- Evidência: —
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
- `src/routes/index.tsx` (alteração)
- `src/sections/Landing/Landing.tsx` (criação)
- `src/sections/Landing/Landing.module.css` (criação)
- `src/components/Section.tsx` (alteração)
- `src/components/Section.module.css` (alteração)
- `src/test/accessibility.test.tsx` (alteração)
- `e2e/navigation.spec.ts` (alteração)
- `e2e/responsive.spec.ts` (alteração)

A alteração em `src/routes/__root.tsx` sobrepõe-se intencionalmente à TASK-002:
a TASK-002 monta a barra superior e esta task retira a `Sidebar` do layout. A
ordem do grafo garante a sequência, e a sobreposição não é uma divergência de
âmbito.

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
- `Section` passa a ter `min-height: 100svh` e `scroll-margin-top` igual à
  altura da barra superior mais `--space-6`.
- `SideNav` só aparece na rota `/`; nas restantes páginas existe apenas a barra
  superior.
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
