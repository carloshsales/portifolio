# TASK-001 — Substituir os tokens e a tipografia do tema Comum

- Change: 020-design-system
- Status: ARCHIVED
- Depende de: nenhuma
- Início: 2026-12-04
- Verificação: VERIFIED (2026-12-06) — pnpm test: exit 0, 7 ficheiros, 475 testes passaram, 1 ignorado; pnpm test:e2e: exit 0, build concluído, 144 testes, 136 passaram, 8 ignorados, 0 falhas; pnpm lint: exit 0, 0 erros e 1 aviso pré-existente; pnpm typecheck: exit 0; prettier --check: sem alterações; git diff -- src/styles/themes/game.css src/styles/themes/index.css: vazio
- Evidência: pnpm test: exit 0, 7 ficheiros, 475 testes passaram, 1 ignorado; pnpm test:e2e: exit 0, build concluído, 144 testes, 136 passaram, 8 ignorados, 0 falhas; pnpm lint: exit 0, 0 erros e 1 aviso pré-existente; pnpm typecheck: exit 0; prettier --check: sem alterações; git diff -- src/styles/themes/game.css src/styles/themes/index.css: vazio
- Plano de ação: none
- Arquivada em: 2026-12-06

## Objetivo

Aplicar ao tema Comum os tokens de cor, tipografia, espaço, forma, movimento e
camadas definidos em `design.md`, e carregar as famílias New Amsterdam e Barlow,
sem alterar o tema Game.

## Arquivos

- `index.html` (alteração)
- `src/styles/tokens.css` (alteração)
- `src/styles/themes/comum.css` (alteração)
- `src/styles/globals.css` (alteração)
- `src/components/Sidebar.module.css` (alteração)
- `src/components/ThemeSwitcher.module.css` (alteração)
- `src/test/theme.test.tsx` (alteração)
- `e2e/theme.spec.ts` (alteração)

## Entregáveis

- `index.html` carrega New Amsterdam 400 e Barlow 400, 500 e 600, com
  `display=swap` e os `preconnect` existentes. As famílias de que o tema Game
  depende — Knewave, Barlow Condensed, JetBrains Mono e Nunito Sans — continuam
  a ser carregadas.
- `src/styles/themes/comum.css` define os tokens da secção 4 de `design.md`,
  com fundo `#202020`, destaque `#b2e204` e sem qualquer valor da paleta
  anterior.
- `src/styles/tokens.css` mantém os tokens estruturais e acrescenta os tokens
  de movimento e de camadas que não dependem do tema.
- `src/styles/globals.css` não declara cores; apenas encaminha os tokens.
- `src/test/theme.test.tsx` verifica os valores de cor do tema e a presença das
  duas famílias novas.
- `src/components/Sidebar.module.css` e
  `src/components/ThemeSwitcher.module.css` usam `--heading-weight` nos textos
  em New Amsterdam, para que o Comum fique no peso 400 e o Game mantenha o
  peso que já usava, e a navegação lateral consome `--tracking-nav`.
- `e2e/theme.spec.ts` verifica a paleta, a cor do item activo, o raio por
  omissão e a tipografia sem negrito sintetizado do tema Comum.

## Regras

- O identificador do tema continua `comum`. `src/styles/themes/index.css` e
  `src/styles/themes/game.css` não são alterados.
- New Amsterdam só é usada no peso 400. Nenhum componente aplica `font-weight`
  superior a 400 sobre essa família.
- Nenhuma cor é escrita fora dos ficheiros de tokens; os CSS Modules consomem
  `var(--...)`.
- Nenhuma família tipográfica de que o tema Game dependa é removida do
  `index.html`.
- A escala de espaço de 4 px e os tokens estruturais existentes são
  preservados; apenas se acrescentam os novos.
- Sem dependências novas.

## Testes

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`
- `pnpm test:e2e`
- Verificação de leitura: `src/styles/themes/comum.css` não contém os valores
  do destaque laranja anterior, `Manrope` nem `Nunito Sans`; o diff de
  `src/styles/themes/game.css` está vazio.

## Aceitação

`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e`
passam. O tema Comum aplica `#202020`, `#b2e204` e as famílias New
Amsterdam/Barlow, e o tema Game não tem alterações.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE
