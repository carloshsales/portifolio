# Referência curta — executor

- O executor executa as verificações manuais e entrega a evidência ao
  `verificador`. Não implementa, não corrige e não decide o resultado.
- Comandos permitidos, por ordem:
  1. `pnpm test`
  2. `pnpm test:e2e`
- Também pode executar, para diagnóstico, `pnpm lint`, `pnpm typecheck`,
  `pnpm format:check` e `pnpm build`. Todos são de leitura.
- `pnpm test:e2e` executa `pnpm build` antes do Playwright. Não rode o build
  separado.
- `pnpm lint`, `pnpm typecheck` e `pnpm build` são do `commit-task`; não os
  repita.
- Se `pnpm test` falhar, não avance para `pnpm test:e2e`. Entregue a evidência da
  falha.
- Não execute `pnpm lint:fix`, `pnpm format`, `pnpm dev` nem `pnpm preview`.
- Não escreva arquivos do projeto. O build escreve apenas em `dist/`, que é
  ignorado pelo Git.
- Para cada comando, registre o comando exato, o código de saída e a saída
  relevante: resumo de sucesso ou primeira linha de erro.
- O campo `EVIDENCIA` tem no máximo 15 linhas. Não copie arquivos nem diffs
  completos; referencie `caminho:linha`.
- Não repita um comando que já passou. Não declare sucesso sem código de saída.
- Não faça commit nem push. O commit e o push são do `guardiao`, pelo
  `commit-task`.
- Nunca leia `docs/history.md`, `docs/orquestrador.md`, `docs/conteudo-real.md`
  nem `docs/deployment.md`, salvo pedido explícito do usuário.
