# TASK-004 — Compor o hero com ilustração, habilidades e fundo animado

- Change: 020-design-system
- Status: PENDING
- Depende de: TASK-003
- Início: —
- Verificação: PENDING
- Evidência: —
- Plano de ação: none

Entrada externa: o ficheiro `src/assets/hero.svg` é fornecido pelo utilizador
antes do início desta task. Sem ele, a task não inicia.

## Objetivo

Construir o hero da landing page com a ilustração presente em src/assets/hero.svg, a lista real de
habilidades e as camadas decorativas de linhas e estrelas, com alternativa
estática para `prefers-reduced-motion`.

## Arquivos

- `src/components/IllustrationFrame.tsx` (criação)
- `src/components/IllustrationFrame.module.css` (criação)
- `src/components/SkillRail.tsx` (criação)
- `src/components/SkillRail.module.css` (criação)
- `src/components/Starfield.tsx` (criação)
- `src/components/Starfield.module.css` (criação)
- `src/components/DriftLines.tsx` (criação)
- `src/components/DriftLines.module.css` (criação)
- `src/sections/Home/Home.tsx` (alteração)
- `src/sections/Home/Home.module.css` (alteração)
- `src/assets/hero.svg` (criação, fornecido pelo utilizador)
- `src/test/accessibility.test.tsx` (alteração)
- `e2e/responsive.spec.ts` (alteração)

## Entregáveis

- `IllustrationFrame` apresenta o SVG fornecido sem moldura: sem círculo, sem
  anel e sem fundo, com 700 px de largura no desktop e 70vw com máximo de
  420 px no mobile. O `alt` é definido pelo autor.
- `SkillRail` tem o título `HABILIDADES` a 28 px, a régua lima de 280 × 2 px e
  a lista achatada de `skillGroups` de `src/data/skills.ts`, a 14 px em New
  Amsterdam, caixa alta e passo de 32 px. A lista ocupa duas colunas e não tem
  rolagem: todos os nomes ficam visíveis.
- `SkillRail` mostra `EmptyState` quando não há habilidades, sem inventar
  entradas.
- `Starfield` desenha 40 a 60 estrelas de quatro pontas no desktop e 20 no
  mobile, com posições determinísticas, cintilação de 3 a 6 s e deriva máxima
  de 12 px em 120 s.
- `DriftLines` desenha três a cinco caminhos SVG de 1 px em lima a 35% de
  opacidade, com ciclos de 60 a 120 s.
- `Home` compõe a ilustração, o nome e a função de `src/data/profile.ts` e a
  `SkillRail`, conforme a secção 5.2 de `design.md`. A secção `#inicio`
  encosta ao topo da área de conteúdo, com margem mínima.
- Com `prefers-reduced-motion: reduce`, estrelas e linhas ficam estáticas e não
  há deslocação automática.

## Regras

- A ilustração não é desenhada pelo implementador; usa exclusivamente o SVG
  fornecido.
- As habilidades vêm apenas de `src/data/skills.ts`. Não se acrescentam
  níveis, percentagens ou qualificações.
- Nada usa `Math.random()` no render. As posições das estrelas são fixas no
  código.
- Nenhuma animação contínua com `requestAnimationFrame`; usa-se CSS em
  `transform` e `opacity`.
- As camadas decorativas têm `aria-hidden="true"` e
  `pointer-events: none`, e não provocam scroll horizontal.
- As animações pausam quando a secção sai do ecrã e quando o documento está
  oculto.
- Sem dependências novas.

## Testes

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm test:e2e`
- Verificação de leitura: nenhum ficheiro da task usa `Math.random`; a
  `SkillRail` importa de `src/data/skills`.

## Aceitação

O hero apresenta a ilustração fornecida, a lista real de habilidades e as
camadas animadas; com `prefers-reduced-motion` tudo fica estático; não há
scroll horizontal em 320 px; e `pnpm lint`, `pnpm typecheck`, `pnpm test` e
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
