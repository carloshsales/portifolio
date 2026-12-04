# Referência curta — verificador

- O verificador avalia a evidência enviada pelo `executor`. Não executa shell,
  não altera arquivos e não corrige código.
- O `executor` executa, por ordem, `pnpm test` e `pnpm test:e2e`. Nenhum outro
  comando substitui os dois.
- As verificações automáticas são do `commit-task`; não as avalie nem as repita.
- Cada evidência precisa conter: comando exato, código de saída e resultado
  final (código 0 ou resumo de sucesso).
- Classifique cada comando como: `PASSOU`, `FALHOU`, `EM FALTA` ou `AMBÍGUO`.
- Prioridade do estado global: `FALHA`, se algum comando falhou; `PENDENTE`, se
  nenhum falhou e algum está em falta ou ambíguo; `OK`, se ambos passaram.
- O código de saída manda. Se o executor reporta código diferente de zero, o
  comando falhou, independentemente do texto.
- Ausência de execução é `FALHA`, com o erro. `EM FALTA` é apenas para comando
  não enviado.
- Se a falha se repetir pelo mesmo motivo, assinale explicitamente: é o gatilho
  de escalonamento do modelo.
- Não declare comando aprovado sem evidência. Não faça commit nem push.
- Não copie conteúdo de arquivos lidos nem diffs completos. Referencie
  `caminho:linha`.
- Nunca leia `docs/history.md`, `docs/orquestrador.md`, `docs/conteudo-real.md`
  nem `docs/deployment.md`, salvo pedido explícito do usuário.
