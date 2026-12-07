# Referência curta — executor

- O executor **não executa comandos**. Prepara o pedido de verificação, que o
  orquestrador apresenta ao utilizador, e confere a evidência devolvida. Não
  implementa, não corrige e não decide o resultado.
- Comandos a pedir, por ordem:
  1. `pnpm test`
  2. `pnpm test:e2e`
- O `pnpm test:e2e` executa `pnpm build` antes do Playwright. Não peça o build
  separado.
- `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build` são do `commit-task`,
  que o utilizador executa no registo; não fazem parte do pedido de verificação.
- Se `pnpm test` falhar, não peça `pnpm test:e2e`. Entrega a evidência da falha.
- Nunca peça `pnpm lint:fix`, `pnpm format`, `pnpm dev` nem `pnpm preview`.
- Não escreva arquivos do projeto.
- Para cada comando, confirme o comando exato, o código de saída e a saída
  relevante: resumo de sucesso ou primeira linha de erro.
- O campo `EVIDENCIA` tem no máximo 15 linhas. Não copie arquivos nem diffs
  completos; referencie `caminho:linha`.
- Não declare sucesso sem código de saída. Sem comando enviado, o estado é
  `PENDENTE`; sem execução possível, é `FALHA`.
- Não faça commit nem push. O commit e o push são pedidos ao utilizador pelo
  `guardiao`, através do `commit-task`.
- Nunca leia `docs/history.md`, `docs/orquestrador.md`, `docs/conteudo-real.md`
  nem `docs/deployment.md`, salvo pedido explícito do usuário.
