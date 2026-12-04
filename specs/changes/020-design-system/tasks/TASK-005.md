# TASK-005 — Construir a secção de projetos conforme a referência

- Change: 020-design-system
- Status: PENDING
- Depende de: TASK-003
- Início: —
- Verificação: PENDING
- Evidência: —
- Plano de ação: none

## Objetivo

Reproduzir a composição da referência `Desktop - 2.png` na secção de projectos e
criar as primitivas de conteúdo que essa composição usa.

## Arquivos

- `src/sections/Projects/Projects.tsx` (alteração)
- `src/sections/Projects/Projects.module.css` (alteração)
- `src/components/ProjectShowcase.tsx` (criação)
- `src/components/ProjectShowcase.module.css` (criação)
- `src/components/MediaFrame.tsx` (criação)
- `src/components/MediaFrame.module.css` (criação)
- `src/components/BadgeSquare.tsx` (criação)
- `src/components/BadgeSquare.module.css` (criação)
- `src/components/Button.tsx` (criação)
- `src/components/Button.module.css` (criação)
- `src/components/Chip.tsx` (criação)
- `src/components/Chip.module.css` (criação)
- `src/components/Card.tsx` (criação)
- `src/components/Card.module.css` (criação)
- `src/components/EmptyState.tsx` (alteração)
- `src/components/EmptyState.module.css` (alteração)
- `e2e/responsive.spec.ts` (alteração)

## Entregáveis

- Título `PROJETOS` a 48 px em lima, com 80 px abaixo da barra superior.
- Bloco de média de 756 × 492 px no desktop, em `MediaFrame`, com fundo
  `--color-media-placeholder` quando o projecto não tem imagem.
- Selo de 148 × 148 px em `BadgeSquare`, com contorno de 1 px em
  `--color-accent`, alinhado ao topo da média e 58 px à direita.
- Nome do projecto a 48 px abaixo da média, descrição em Barlow 16 px com
  largura máxima de 60 ch, tecnologias em `Chip` e ligações em `Button`
  discreto.
- Projectos seguintes empilhados com o mesmo padrão e `--space-20` entre eles.
- `Button`, `Chip`, `Card` e `EmptyState` com os estados `default`, `hover`,
  `focus`, `active` e `disabled` da secção 7 de `design.md`.
- No tablet a média ocupa 100% com proporção 756:492; no mobile o selo passa a
  96 × 96 px.
- `e2e/responsive.spec.ts` cobre a proporção da média e o tamanho do selo.

## Regras

- Não se acrescentam campos aos dados nem imagens inventadas. Sem imagem, o
  `MediaFrame` mostra o fundo de média vazia.
- Não se inventam métricas, datas, clientes ou resultados.
- A composição textual abaixo da média é a extensão aprovada na secção 10.3 de
  `design.md`.
- Todos os componentes usam tokens semânticos; nenhuma cor é escrita
  directamente.
- `Card` não tem sombra; `BadgeSquare` e `Button` têm raio 0.
- As ligações externas mantêm `rel="noreferrer noopener"`.
- Interface em pt-BR.

## Testes

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm test:e2e`

## Aceitação

A secção de projectos usa o título a 48 px, a média de 756 × 492 px e o selo de
148 × 148 px no desktop, as primitivas têm os cinco estados, o conteúdo vem de
`src/data/projects.ts` sem invenções, e `pnpm lint`, `pnpm typecheck`,
`pnpm test` e `pnpm test:e2e` passam.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE
