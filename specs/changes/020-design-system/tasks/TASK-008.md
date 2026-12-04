# TASK-008 — Actualizar a documentação da direcção visual

- Change: 020-design-system
- Status: PENDING
- Depende de: TASK-007
- Início: —
- Verificação: PENDING
- Evidência: —
- Plano de ação: none

## Objetivo

Actualizar `docs/projeto.md` para que a direcção visual documentada corresponda
à identidade implementada e a `design.md` da change 020.

## Arquivos

- `docs/projeto.md` (alteração)

## Entregáveis

- A secção de identidade visual de `docs/projeto.md` descreve o fundo
  `#202020`, o destaque lima, a tipografia New Amsterdam/Barlow, a barra
  superior de três páginas e a navegação lateral por âncoras.
- A descrição da linguagem remete para
  `specs/changes/020-design-system/design.md` como fonte de verdade dos tokens.
- A secção de responsivo regista os quatro breakpoints e a decisão aceite.
- A secção de acessibilidade regista os contrastes medidos, o foco e
  `prefers-reduced-motion`.
- O estado de aprovação da change 020 não é alterado.

## Regras

- Só `docs/projeto.md` é alterado; nenhum ficheiro de `src/` é tocado.
- `docs/history.md` não é reescrito; é append-only e o registo é do `guardiao`.
- Nenhum conteúdo é inventado; a documentação descreve o que foi implementado.
- A referência ao tema Game mantém a informação de que ele continua intacto.
- Interface e documentação em pt-BR.

## Testes

- `pnpm format:check`
- `pnpm lint`
- `pnpm typecheck`
- `pnpm test`
- `pnpm build`

## Aceitação

`docs/projeto.md` descreve a identidade implementada, remete para `design.md`,
não altera o estado de aprovação e todas as verificações listadas passam.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE
