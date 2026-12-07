---
description: Executa o pipeline de uma tarefa RawSpec, da exploração ao registo, com as verificações pedidas ao utilizador
agent: orquestrador
model: opencode-go/minimax-m3
---

# /orquestrar

Executa o pipeline de uma tarefa RawSpec v2. As verificações são executadas pelo
**utilizador**: o `executor` prepara o pedido de `pnpm test` e `pnpm test:e2e`, e
a evidência devolvida vai ao `verificador`.

`TASK-ID` identifica a task a executar, por exemplo `TASK-005`. A change é
inferida do ficheiro da task. Sem argumento, apresenta as tasks elegíveis.

## Antes de começar

Lê `AGENTS.md`. A regra de resumo prévio aplica-se a este comando.

Resolve a task e confirma o estado. Os comandos seguintes são executados pelo
**utilizador**; apresenta-os e espera pelo resultado:

```bash
node scripts/rawspec-v2-cli.mjs resolve $ARGUMENTS
node scripts/rawspec-v2-cli.mjs next --change <change-id>
```

Se a task não existir, for ambígua ou já estiver arquivada, pára e reporta.

## Controle de sessão

Cada task roda em uma sessão própria. Pare e peça uma sessão nova quando a task
terminar, quando ela voltar à implementação pela segunda vez, quando 25 ou mais
dos 40 `steps` forem usados, ou quando o usuário ou a interface indicar que o
contexto está grande.

Ao parar, não inicie etapa nova. Use o bloco `CONTINUAR EM NOVA SESSAO` definido
no agente `orquestrador` e peça ao usuário para abrir uma sessão nova e colar o
bloco. O estado oficial continua no plano de ação da task.

## Pipeline

Executa as etapas por ordem, usando os agentes indicados.

1. **Exploração** — invoca o agente `explorador`.

   ```bash
   node scripts/rawspec-v2-cli.mjs resolve $ARGUMENTS
   ```

   Este comando é pedido ao utilizador. Pára se o explorador reportar uma
   divergência que exija decisão do utilizador.

2. **Clareza** — invoca o agente `analista-clareza` com o ficheiro da task.

   **Gate:** abaixo de 90/100, pára. Apresenta a pontuação critério a critério
   e pergunta ao usuário como reformular a task. Não implemente.

3. **Aprovação** — apresentas o resumo segundo `AGENTS.md`: a tarefa, o que
   será feito, os ficheiros afectados e as verificações.

   Se houver discrepância entre a task e o repositório, pára e pergunta.

4. **Implementação** — invoca o agente `implementador`, restrito aos ficheiros
   de `## Arquivos`. Ao terminar, pede ao `guardiao` o comando `begin-verify` e
   apresenta-o ao utilizador, para a task passar a `VERIFYING`.

5. **Verificação** — invoca o agente `executor`, que devolve o pedido com estes
   comandos, por esta ordem. Apresenta-os ao utilizador e espera:

   1. `pnpm test`
   2. `pnpm test:e2e`

   Recebes a evidência de cada um: o comando exato, o código de saída e a
   saída relevante. Não avanças sem a evidência dos dois.

   Envias a evidência ao agente `verificador`, que a avalia sem executar shell.

   - Se falhar: pára e apresenta a saída relevante ao utilizador. Pede ao
     `guardiao` o `fail` com o motivo e volta a 4. Na segunda falha pelo mesmo
     motivo, o `implementador` sobe de tier de modelo.
   - Se estiver em falta ou for ambígua: pede ao utilizador o que falta e
     confirma de novo com o `executor`.

6. **Revisor A** — invoca o agente `revisor`, com foco em correção funcional.

   - Reprovou: peça ao `guardiao` o `fail` e volte a 4 com os achados. Não
     invoque o `revisor-b`.
   - Aprovou: continue.

7. **Revisor B** — invoca o agente `revisor-b`, com foco em acessibilidade,
   tipagem, performance e segurança, só depois de o `revisor` aprovar.

   - Reprovou: se o achado se reproduzir, peça ao `guardiao` o `fail` e volte a
     4 com os achados. Se houver contestação, o `guardiao` desempata.
   - Aprovou: continue.

8. **Registo** — invoca o agente `guardiao`.

   O `guardiao` prepara a verificação com `verify`, o histórico e o ADR quando
   aplicável, e o `commit-task`. Apresentas cada comando ao utilizador e esperas.
   O `commit-task` corre `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`,
   por esta ordem, aplica o gate de âmbito e faz commit e push se tudo passar. Os
   hooks do Husky podem repetir parte destas verificações.

   Depois do push, o `commit-task` abre o pull request da branch da tarefa para
   `main`. A criação é idempotente: se já existir um pull request aberto para a
   branch, o URL existente é reportado e nenhum duplicado é criado. O pull
   request nunca é fundido automaticamente.

   Se o `gh` não estiver disponível, a autenticação falhar, ou a criação do pull
   request falhar, o `commit-task` reporta o erro exacto. O commit e o push
   permanecem válidos, e a verificação da tarefa não é reprovada por causa do
   pull request. Reporta o URL e o estado do pull request.

   O `guardiao` devolve também a próxima task a realizar. Apresenta-a no campo
   `PROXIMA:` da saída final. É informação: não a implementes nem alteres o seu
   estado.

## Regras

- Não escrevas código tu próprio. Delega.
- **Nunca executes comandos.** `pnpm test`, `pnpm test:e2e`, `git` e
  `node scripts/` são do utilizador: apresenta o comando exato, o efeito esperado
  e espera pelo resultado.
- Não peças commit nem push fora do `commit-task`. O comando é do utilizador, e
  o `guardiao` prepara-o.
- Não peças pull requests à mão. O `commit-task` abre o pull request depois do
  push.
- Não faças merge de pull requests.
- Não escrevas em `src/content/`. O conteúdo real é do utilizador.
- Nunca alteres o status de aprovação de uma mudança ou de uma task.
- Se qualquer gate falhar, pára e apresenta o resultado. Não avances.
- Depois de uma `FALHA`, repita apenas a verificação que falhou e os revisores
  que reprovaram. Não repita o pipeline inteiro.
- Se uma etapa precisar de uma decisão que é do utilizador, pergunta. Não
  decidas por ele.

## Formato de saída

```text
TAREFA: <id> — <título>
ESTADO: <etapa em que ficou>
PONTUACAO: <clareza>/100
FICHEIROS: <tocados>
COMANDOS: <os comandos pedidos ao utilizador, pela ordem, ou "nenhum">
VERIFICACOES: <resultado do verificador, ou "pendente">
BRANCH: <branch da tarefa, ou "nenhuma">
PUSH: <enviado para origin/<branch>, não enviado, ou falhou com a primeira linha do erro>
PR: <URL do pull request, "já existia: <url>", ou "falhou: <primeira linha do erro>">
PROXIMA: <id e título da próxima task, ou "nenhuma — a change NNN-slug está completa">
PEDIDO: <o que precisas do utilizador, ou "nenhum">
```
