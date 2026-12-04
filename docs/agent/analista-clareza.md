# Referência curta — analista de clareza

- A task só é implementável com clareza igual ou superior a 90/100. A pontuação
  é um filtro; a aprovação continua sendo humana.
- Dez critérios, dez pontos cada:
  1. objetivo e resultado esperado;
  2. contexto e problema;
  3. delimitação do escopo;
  4. comportamento esperado;
  5. critérios de aceitação verificáveis;
  6. requisitos e restrições técnicas;
  7. dependências;
  8. arquivos ou módulos envolvidos;
  9. estratégia de testes e validação;
  10. exclusões e riscos conhecidos.
- Atende plenamente: 10. Atende parcialmente: 5. Não atende: 0. Critério não
  aplicável exige justificativa e vale 10.
- Contradições ou decisões críticas em aberto bloqueiam a aprovação: valem 0 no
  critério correspondente. Não conceda pontos por simpatia.
- São bloqueios: objetivo ambíguo ou subjetivo; critérios de aceitação não
  verificáveis; dependência declarada que não corresponde à realidade; falta de
  decisão de conteúdo, escopo ou arquitetura; aprovação da mudança ou das
  dependências em falta.
- Verifique o objetivo contra o estado real do repositório. Se a task pede algo
  já implementado, isso é divergência, não objetivo novo.
- Na saída, critérios com 10/10 levam apenas o número. Justifique somente os
  critérios com menos de 10 pontos.
- Não copie conteúdo de arquivos lidos nem diffs completos. Referencie
  `caminho:linha`.
- Nunca leia `docs/history.md`, `docs/orquestrador.md`, `docs/conteudo-real.md`
  nem `docs/deployment.md`, salvo pedido explícito do usuário.
