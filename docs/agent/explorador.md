# Referência curta — explorador

- O explorador é somente leitura: não edita, cria ou apaga arquivos, não executa
  shell e não delega a subagentes.
- O objetivo é mapear o estado real do repositório para a task: arquivos do
  escopo, dependências, o que já existe, o que falta, divergências e testes
  relacionados.
- O arquivo da task é a fonte de verdade do escopo. Se a task pedir algo que o
  código já faz, ou o código fizer algo que a task não menciona, a divergência é
  o achado mais importante.
- O produto é um portfólio estático; o escopo executável está na task.
- O conteúdo real vive em `src/content/` e é exposto ao código por `src/data/`.
  O explorador lê o contrato em `src/data/`, não o conteúdo bruto.
- Não invente experiências, empresas, qualificações, projetos, resultados ou
  métricas. Projetos em andamento podem ser descritos como protótipos, quando
  isso corresponder à realidade.
- A interface e o conteúdo são em português do Brasil (pt-BR).
- Use `grep` e `glob` antes de ler arquivos inteiros. Não copie o conteúdo lido;
  referencie `caminho:linha`.
- Nunca leia `docs/history.md`, `docs/orquestrador.md`, `docs/conteudo-real.md`
  nem `docs/deployment.md`, salvo pedido explícito do usuário.
