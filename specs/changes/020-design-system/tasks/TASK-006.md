# TASK-006 — Aplicar a linguagem às páginas de Contato e Sobre mim

- Change: 020-design-system
- Status: PENDING
- Depende de: TASK-002
- Início: —
- Verificação: PENDING
- Evidência: —
- Plano de ação: none

## Objetivo

Aplicar a linguagem da nova identidade às páginas `/contato` e `/sobre-mim`,
usando apenas o conteúdo real já existente.

## Arquivos

- `src/sections/Contact/Contact.tsx` (alteração)
- `src/sections/Contact/Contact.module.css` (alteração)
- `src/sections/About/About.tsx` (alteração)
- `src/sections/About/About.module.css` (alteração)
- `src/test/accessibility.test.tsx` (alteração)
- `src/App.test.tsx` (alteração)
- `e2e/navigation.spec.ts` (alteração)

Os dois últimos ficheiros entram no âmbito por decisão do utilizador, tomada
antes da execução: `/contato` e `/sobre-mim` passam a ter um `h1` próprio, e as
asserções que fixavam `h2` nesses testes acompanham o novo nível. A decisão
resolve a divergência entre o entregável desta task e a secção 7.5 de
`design.md`, que reservava o `h1` à identidade da landing.

## Entregáveis

- `Contato` com título a 48 px, introdução em Barlow 18 px e canais em ligações
  de 28 px em New Amsterdam, separados por réguas de 1 px.
- Em `hover`, os canais mudam para lima e a seta desloca-se 4 px.
- `Sobre mim` com título a 48 px e o resumo e a função de
  `src/data/profile.ts` em Barlow 18 px e 16 px.
- A página não apresenta experiência profissional, formação ou prémios que não
  estejam no conteúdo existente.
- `src/test/accessibility.test.tsx` cobre o `h1` único das duas páginas e os
  alvos de toque.

## Regras

- Só se usa `src/data/profile.ts` e o conteúdo já presente em `src/content/`.
- Não há formulário de contacto; a aplicação continua estática.
- A ligação para `/design-system` não é criada nesta task; pertence à TASK-007.
- Nenhuma cor é escrita directamente; usam-se os tokens semânticos.
- O foco visível e o contraste seguem a secção 13 de `design.md`.
- Interface em pt-BR.

## Testes

- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm test:e2e`

## Aceitação

`/contato` e `/sobre-mim` usam a tipografia e os tokens da nova identidade, o
conteúdo vem apenas dos dados existentes, cada página tem um único `h1`, e
`pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm test:e2e` passam.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE
