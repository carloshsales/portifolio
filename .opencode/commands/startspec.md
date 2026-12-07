---
description: Inicia a execução de uma tarefa do RawSpec v2
argument-hint: [TASK-ID] [--change CHANGE-ID]
---

# /startspec

Inicia uma tarefa `PENDING` do RawSpec v2 em sua própria branch.

## Regras

- Com `TASK-ID`: resolva a tarefa, valide aprovação da mudança e dependências, e apresente o resumo prévio antes de pedir comandos.
- Sem argumento: peça ao utilizador `open` e `next` para selecionar a próxima tarefa pendente.
- Se já existir tarefa aberta, pergunte ao usuário antes de iniciar outra. Se ele recusar, interrompa e oriente `/continuespec`.
- Em ambiguidade de tarefa ou de mudança, apresente as candidatas e pergunte ao usuário; nunca escolha sozinho.
- A branch `task/NNN-NNN-slug` é criada pelo utilizador. Apresente o nome exato e os comandos `git checkout main`, `git pull` e `git checkout -b <branch>` (ou `git checkout <branch>`, se já existir), e aguarde a confirmação. O agente nunca cria branches nem executa `git`.
- Se a branch já existir, o caminho é `git checkout <branch>`. O `create-branch` da CLI é uma alternativa ao `git checkout -b` e responde `E_BRANCH_EXISTS` se a branch já existir.
- Nunca altere o status de aprovação.

## Como executar

Os comandos seguintes são executados pelo **utilizador**. Apresenta cada um com
o efeito esperado, e espera pelo resultado antes do seguinte.

```bash
node scripts/rawspec-v2-cli.mjs resolve TASK-NNN --change NNN-slug
git checkout main
git pull
git checkout -b task/NNN-NNN-slug
node scripts/rawspec-v2-cli.mjs start TASK-NNN --change NNN-slug
```

Se a branch já existir, troca o `git checkout -b task/NNN-NNN-slug` por
`git checkout task/NNN-NNN-slug`.

Sem argumento:

```bash
node scripts/rawspec-v2-cli.mjs open
node scripts/rawspec-v2-cli.mjs next
```

## Fechamento

Ao terminar a implementação, use `/continuespec` para passar a tarefa a `VERIFYING`. O `executor` prepara o pedido de `pnpm test` e `pnpm test:e2e`, por esta ordem, e o utilizador executa-os; o `verificador` avalia a evidência devolvida. Depois das revisões aprovadas, `/continuespec` prepara o registo da verificação e o `commit-task`, que o utilizador executa. O `commit-task` corre `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`; se passarem, faz commit, push e abre o pull request na branch da tarefa. No fim, pede ao utilizador `next` e reporta a próxima task a realizar.
