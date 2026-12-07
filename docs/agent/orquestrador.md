# Referência curta — orquestrador

- O arquivo da task em `specs/changes/NNN-slug/tasks/TASK-NNN.md` e o plano de
  ação são a fonte de verdade do escopo e do estado.
- O orquestrador coordena e delega; não implementa código e **não executa
  nenhum comando**. `pnpm`, `git`, `node` e `gh` são do usuário: os comandos são
  apresentados e o resultado é aguardado.
- Gates: clareza abaixo de 90/100 para o pipeline; discrepância entre task e
  repositório para e pergunta ao usuário; verificação sem evidência dos dois
  comandos não avança; revisão reprovada volta à implementação.
- O commit e o push são preparados pelo `guardiao` e executados pelo usuário,
  sempre pelo `commit-task`. O `main` só recebe trabalho por merge de pull
  request aceito; nenhum agente funde pull request nem empurra para o `main`.
- O servidor de desenvolvimento e o `pnpm preview` são arrancados pelo usuário,
  nunca pelo agente.
- Escalonamento: duas falhas do mesmo motivo sobem o `implementador` ou o
  `revisor`; mais de uma passagem por `VERIFYING` sobe o `verificador`. A
  contagem vive no plano de ação.
- Cada task roda em uma sessão própria. Pare e peça sessão nova quando: a task
  terminar; a task voltar à implementação pela segunda vez; 25 ou mais dos 40
  `steps` forem usados; ou o usuário ou a interface indicar contexto grande.
- Ao parar, não inicie etapa nova. Escreva o bloco `CONTINUAR EM NOVA SESSAO`
  com task, change, branch, etapa, próximo passo, falhas anteriores e pendências,
  e peça ao usuário para abrir uma sessão nova.
- Nunca leia `docs/history.md`, `docs/orquestrador.md`, `docs/conteudo-real.md`
  nem `docs/deployment.md`, salvo pedido explícito do usuário.
- Não copie conteúdo de arquivos lidos nem diffs completos na resposta.
  Referencie `caminho:linha`.
