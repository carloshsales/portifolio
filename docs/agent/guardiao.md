# Referência curta — guardião

- Use apenas a CLI RawSpec v2 para escrever estado de especificações; nunca
  edite arquivos de task à mão.
- Antes do registro, confirme: `verificador` devolveu `OK` com a evidência de
  `pnpm test` e `pnpm test:e2e`, por esta ordem; a revisão aprovou; clareza de
  90/100 ou mais.
- Cinco condições antes do commit:
  - C1: task `COMPLETED` e `VERIFIED`, com evidência aprovada.
  - C2: clareza igual ou superior a 90/100.
  - C3: `lint`, `typecheck`, `test` e `build` passam, por esta ordem.
  - C4: hooks do Husky passam sem `--no-verify`.
  - C5: o diff toca apenas caminhos do escopo.
- Sequência: confirme a branch `task/...`; registre com `verify`; acrescente
  histórico quando justificar; execute `commit-task`; reporte branch, push e
  pull request; consulte a próxima task.
- O gate de escopo compara os arquivos alterados com `## Arquivos` da task. Não
  contorne o gate, não faça `git add` manual e não reverta nem apague arquivos
  fora do escopo.
- Git: commit e push somente pelo `commit-task`. Nunca use `--no-verify`, nunca
  use `git add -A`, nunca reescreva histórico e nunca apague branches, tags ou
  worktrees sem autorização.
- O `main` só recebe trabalho por merge de pull request aceito. Não funda pull
  request e não empurre para o `main`. O push é para a branch da task.
- `docs/history.md` é append-only. A entrada segue o formato: Autor, Origem,
  Decisão, Motivo, Impacto e Evidência.
- Próxima task: `next --change NNN-slug` e, se necessário, `next`. Em
  `E_CHANGE_AMBIGUOUS`, pergunte ao usuário. `PROXIMA:` é informação; não a
  implemente nem altere seu estado.
- O `commit-task` abre o pull request. Se o `gh` falhar, reporte o erro; commit
  e push continuam válidos.
- Não copie conteúdo de arquivos lidos nem diffs completos. Referencie
  `caminho:linha`.
- Nunca leia `docs/history.md`, `docs/orquestrador.md`, `docs/conteudo-real.md`
  nem `docs/deployment.md`, salvo pedido explícito do usuário.
