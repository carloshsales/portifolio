# AGENTS.md

Instruções para agentes que executam trabalho neste repositório.

Este projeto usa o formato de especificações RawSpec v2, documentado em
[`docs/rawspec-v2.md`](docs/rawspec-v2.md). As tarefas vivem em
`specs/changes/NNN-slug/tasks/TASK-NNN.md` e são executadas pelo helper
`scripts/rawspec-v2.mjs`, através da CLI `scripts/rawspec-v2-cli.mjs`.

A documentação geral do projeto — visão, âmbito, identidade visual, stack,
prioridades e princípios de trabalho — está em
[`docs/projeto.md`](docs/projeto.md). É a referência a consultar para melhorar o
teor das perguntas e das decisões, e não substitui a inspeção do repositório.

## Regra de execução: resumo prévio e resolução de discrepâncias

Ao ser pedido a execução de uma tarefa, o agente **tem de apresentar primeiro um
resumo do que será realizado** e, caso existam discrepâncias, **tem de perguntar ao
utilizador antes de agir**.

### 0. Regras que não se negociam

Três regras prevalecem sobre o resto deste documento:

- **O `main` só recebe trabalho por merge de pull request aceite.** Nenhum agente
  funde uma pull request, e nenhuma alteração é empurrada directamente para o
  `main`. A integração é um passo manual, feito depois da revisão humana e da CI
  verde. Ver a ADR-012.
- **O servidor de desenvolvimento é arrancado pelo utilizador.** Nenhum agente
  corre `pnpm dev` nem `pnpm preview` por conta própria, e nenhum ocupa a porta
  5173 sem o utilizador pedir. Quando a verificação visual for precisa, o agente
  pede ao utilizador que arranque o servidor e descreve o que quer que seja
  observado. Ver a ADR-012.
- **Nenhum agente executa comandos. Sem excepção.** Nenhum agente executa
  comandos de shell, seja `npm`, `pnpm`, `git`, `node`, `gh` ou qualquer outro.
  Isto inclui, sem se limitar a: `pnpm lint`, `pnpm typecheck`, `pnpm test`,
  `pnpm test:e2e`, `pnpm build`, `pnpm dev`, `pnpm preview`, `pnpm format:check`,
  `git status`, `git diff`, `git log`, `git branch`, `git checkout`, `git pull`,
  `git add`, `git commit`, `git push`, `gh pr create`, os scripts de `scripts/` e
  qualquer comando da CLI RawSpec (`node scripts/rawspec-v2-cli.mjs ...`). O
  agente escreve o código, revê o diff com as ferramentas de ficheiros de que
  dispõe, e **pede ao utilizador** que corra os comandos. O agente nunca
  commita, nunca empurra, nunca abre pull requests e nunca cria branches. Quando
  precisar do resultado de um comando, o agente pede ao utilizador que o execute
  e que lhe envie a saída.

O `pnpm test:e2e` não é afectado pela regra do servidor: ele corre o `pnpm build` e
o Playwright, que arranjam o seu próprio `dist/` e o seu próprio servidor de teste.
Mas continua a ser do utilizador, pela regra dos comandos.

### 0.1 Como o agente pede as verificações

Quando o trabalho fica pronto para ser verificado, o agente apresenta:

1. **O que mudou**, em termos concretos, com os ficheiros affectedos.
2. **A lista exacta dos comandos**, pela ordem em que devem correr.
3. **O que espera de cada um**, para que o utilizador saiba o que procurar.

O agente não corre os comandos, e não prossegue para o passo seguinte até o
utilizador confirmar o resultado. Se um comando falhar, o agente pede a saída do
erro e corrige.

A regra não se limita às verificações: **qualquer comando, de qualquer
ferramenta**, é pedido ao utilizador, incluindo os que apenas lêem, os que
inspeccionam o repositório e os que escrevem ou publicam. O agente usa as
ferramentas de ficheiros de que dispõe para ler e editar, e pede o resto.

O `commit-task` da CLI RawSpec (`node scripts/rawspec-v2-cli.mjs commit-task`)
agrega verificações, commit, push e pull request numa só operação, e por isso
**não é executado pelo agente**. O `commit-message`, que apenas imprime a
mensagem de commit sem escrever nada, também é pedido ao utilizador.

### 0.2 Início e fim de tarefa

#### Ao iniciar uma tarefa

O agente **nunca** cria branches nem executa `git checkout`/`git pull`. Em vez
disso, apresenta:

1. **A branch** — o nome exacto da branch da tarefa (no formato
   `task/<prefixo-da-mudança>-<número-da-tarefa>-<slug-do-título>`).
2. **Os comandos**, para o utilizador executar, por esta ordem:
   - `git checkout main`
   - `git pull`
   - `git checkout -b <branch>` (ou `git checkout <branch>` se a branch já existir)
3. **O pedido** — que o utilizador execute os comandos e confirme quando estiver
   na branch correcta, enviando a saída se houver dúvida ou erro.

O agente só prossegue depois da confirmação do utilizador.

#### Ao finalizar uma tarefa

O agente **nunca** executa verificações, `git add`, `git commit`, `git push` nem
`gh pr create`. Em vez disso, apresenta um passo a passo completo para o
utilizador executar:

1. **O que mudou** — resumo concreto e lista de ficheiros afectados.
2. **Verificações** — comandos exactos, por ordem, e o que esperar de cada um
   (ex.: `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, e/ou
   `pnpm test:e2e` quando aplicável).
3. **Commit** — os comandos exactos de staging (com caminhos explícitos) e de
   commit, incluindo a mensagem de commit sugerida.
4. **Push** — o comando exacto (`git push -u origin <branch>`).
5. **Pull request** — o comando exacto para abrir o PR (ex.:
   `gh pr create --base main --head <branch> --title "..." --body "..."`), com
   título e corpo sugeridos; ou a indicação de que o `commit-task` pode ser
   usado pelo utilizador, se preferir (deixando claro que é o utilizador quem o
   executa).
6. **Ponto de paragem** — o agente pede ao utilizador que execute os passos e
   envie os resultados/saídas relevantes; só continua depois disso.

O agente não agrupa estes passos como algo que ele próprio vá fazer: são
instruções para o utilizador.

### 1. Resumo prévio (sempre)

Antes de alterar ficheiros, o agente apresenta um resumo com:

- **A tarefa** — identificador, título e change a que pertence.
- **A branch** — nome exacto da branch da tarefa, e os comandos que o utilizador
  deve correr para a criar/sincronizar (ver 0.2), caso ainda não esteja nela.
- **O que será feito** — os entregáveis previstos, em termos concretos.
- **Os ficheiros afetados** — com a ação prevista em cada um (criação, alteração
  ou remoção).
- **As verificações** — os comandos que o utilizador deverá executar para
  comprovar o resultado (o agente não os executa).

O resumo é informativo: quando não existem discrepâncias, o agente prossegue
diretamente com a execução do código, sem esperar por confirmação adicional.
A confirmação do utilizador **é** necessária para a parte de comandos (criar a
branch no início; verificações, commit, push e PR no fim).

### 2. Discrepâncias (perguntar antes de agir)

O agente compara a tarefa com o estado real do repositório. Havendo qualquer
divergência, tem de a relatar e perguntar ao utilizador como proceder, **antes**
de modificar qualquer ficheiro.

Consideram-se discrepâncias:

- O código já existente cumpre, ou excede, o âmbito da tarefa.
- O âmbito da tarefa está obsoleto, incompleto ou conflituante com o estado real.
- A dependência declarada não corresponde à realidade do grafo de tarefas.
- A tarefa está ambígua quanto a objectivos, ficheiros ou critérios de aceitação.
- A aprovação da mudança ou das dependências está em falta.
- A tarefa exige decisão de âmbito, conteúdo ou arquitectura ainda não tomada.

Em cada caso, o agente:

1. **Apresenta** a discrepância, descrevendo o que encontrou e o que a tarefa pede.
2. **Propõe** as opções viáveis, com a recomendação identificada.
3. **Pergunta** ao utilizador qual o caminho a seguir, e **aguarda** a resposta.

### 3. Situações que não constituem discrepância

O agente não interrompe o fluxo por esclarecimentos já respondidos por outras
tarefas, por decisões registadas em `docs/history.md` ou em ADRs, nem por
detalhes de implementação cobertos pelo âmbito da própria tarefa.

### 4. Princípio de não falsificação

O agente **nunca** marca uma tarefa como concluída sem que o trabalho
correspondente tenha sido realmente executado e verificado. Quando o trabalho
solicitado já existe no repositório, a tarefa tem de ser reescrita para reflectir
a revisão e a verificação do código existente, e não a construção a partir de
raiz. A reescrita segue o formato v2 em `specs/templates/task.md` e preserva o
grafo de dependências.

## Regras de workflow

- Nunca alterar o status de aprovação de uma mudança ou de uma tarefa.
- Nunca fazer commit ou push sem a sequência da branch por tarefa (ADR-005).
- Nunca fundir uma pull request nem empurrar directamente para o `main`
  (ADR-012).
- Nunca arrancar `pnpm dev` nem `pnpm preview` por conta própria (ADR-012).
- **Nunca executar comandos de shell, sem excepção.** Isto inclui, sem se limitar
  a, `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm test:e2e`, `pnpm build`,
  `pnpm format:check`, `git status`, `git diff`, `git log`, `git branch`,
  `git checkout`, `git pull`, `git add`, `git commit`, `git push`,
  `gh pr create`, os scripts de `scripts/` e qualquer comando da CLI RawSpec.
  O agente pede sempre ao utilizador que execute o comando e devolva o
  resultado.
- Nunca usar `--no-verify` para contornar verificações.
- Resolver a tarefa e as dependências antes de agir.
- Validar a aprovação da mudança antes de iniciar uma tarefa.
- Perguntar sempre em ambiguidade de tarefa, de mudança ou de âmbito.

## Verificações

Comandos de verificação do projeto, definidos em `package.json`:

```bash
pnpm lint        # ESLint
pnpm typecheck   # verificação de tipos do TypeScript
pnpm test        # suíte Vitest
pnpm build       # build de produção
pnpm test:e2e    # suíte Playwright
pnpm format:check # verificação de formatação com Prettier
```

**Estes comandos são executados pelo utilizador.** O agente escreve o código,
revê o diff, e pede ao utilizador que os corra, pela ordem indicada, e que
comunique o resultado. O agente não os executa, nem executa o `commit-task`,
que os agrega com o commit, o push e a abertura do pull request. **A mesma regra
vale para qualquer outro comando**, de `npm`, `pnpm`, `git`, `node` ou `gh`.

### Divisão de responsabilidades

- **Executor (agente):** prepara e revê o diff, e **pede ao utilizador** que corra `pnpm test` e `pnpm test:e2e`, por esta ordem. A evidência que o agente traz é a do resultado devolvido pelo utilizador. Também pode pedir `pnpm lint`, `pnpm typecheck`, `pnpm format:check` e `pnpm build`, todos de leitura, para diagnosticar a causa de uma falha. Não escreve código e não avalia o resultado. O `pnpm test:e2e` corre o `pnpm build` antes do Playwright, porque o `vite preview` serve `dist/`, que é ignorado pelo Git. O executor **não executa** nenhum destes comandos.
- **Orquestrador:** revê o diff e envia a evidência ao `verificador`, antes do registo. Pede ao utilizador as verificações que ainda faltem.
- **Verificador:** avalia essa evidência sem executar shell. Se um comando falhar, o pipeline para para correção. Se a evidência estiver em falta ou for ambígua, pede complemento e não avança.
- **Utilizador:** intervém nas decisões de âmbito, discrepâncias e desempates de revisão. **Executa todos os comandos**: verificações (`pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build`, `pnpm test:e2e`), comandos de leitura/inspecção (`git status`, `git diff`, etc.), comandos de publicação (`git add`, `git commit`, `git push`, `gh pr create`), comandos da CLI RawSpec e arranque do servidor de desenvolvimento (ADR-012). É também quem funde a pull request em `main` (ADR-012).
- **`commit-task` (guardião):** depois da evidência e das revisões, o utilizador pode executar `node scripts/rawspec-v2-cli.mjs commit-task`, que corre `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`, por esta ordem. Se uma falhar, não há commit nem push. Os hooks do Husky permanecem ativos e podem repetir verificações. O agente **não** executa este comando: ele agrega verificação, commit, push e pull request numa só operação.
- **Pull request:** depois do commit e do push bem-sucedidos (feitos pelo utilizador, manualmente ou via `commit-task`), a pull request é aberta da branch da tarefa para `main`. A criação é idempotente: se já existir um pull request aberto para a branch, o URL existente é reportado e nenhum duplicado é criado. O pull request nunca é fundido automaticamente. Se o `gh` não estiver disponível, a autenticação falhar, ou a criação falhar, o erro é reportado com precisão; o commit e o push permanecem válidos e a verificação da tarefa não é reprovada por causa do pull request.
- Os sete scripts `bakeoff/*` não fazem parte do fluxo padrão.

## Comandos RawSpec

| Comando                                        | Responsabilidade                                                                                                                                                                                                        |
| ---------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/startspec [TASK-ID] [--change CHANGE-ID]`    | Prepara o início da tarefa: identifica a branch, pede ao utilizador que a crie/sincronize (`git checkout main`, `git pull`, `git checkout -b <branch>`) e só prossegue após confirmação. O agente não executa comandos. |
| `/continuespec [TASK-ID] [--change CHANGE-ID]` | Continua o trabalho, regista evidência com base no resultado devolvido pelo utilizador e entrega o passo a passo de commit/push/PR para o utilizador executar. O agente não executa comandos.                           |
| `/arquivespec TASK-ID [--change CHANGE-ID]`    | Arquiva uma tarefa após aprovação. O agente não executa comandos; se houver passos de git/CLI, entrega-os ao utilizador.                                                                                                |
| `/archivespec [CHANGE-ID]`                     | Arquiva uma mudança elegível. O agente não executa comandos; se houver passos de git/CLI, entrega-os ao utilizador.                                                                                                     |
| `/logspec ...`                                 | Registra histórico e, opcionalmente, cria um ADR. O agente não executa comandos; se houver passos de git/CLI, entrega-os ao utilizador.                                                                                 |

## Convenções do repositório

- **Sem comentários desnecessários** no código. O código explica-se a si próprio.
- **TypeScript estrito.** Sem `any` implícito, sem valores por omissão silenciosos.
- **CSS Modules** para estilos de componentes; tokens globais em
  `src/styles/tokens.css`.
- **Conteúdo real** vive em `src/content/` e é exposto ao código através de
  `src/data/`. Não inventar projetos, experiências ou informações profissionais.
- **Interface, conteúdo, comentários e documentação em português do Brasil**
  (pt-BR).
- **Histórico append-only.** Nunca reescrever entradas em `docs/history.md`.
