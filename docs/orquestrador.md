# Orquestrador de agentes

Referência do orquestrador de agentes do projecto: routing de modelos, agentes,
gates, permissões e economia de tokens.

O orquestrador é **configuração nativa do OpenCode** — agentes, comandos e
permissões. Não há código próprio, plugins nem serviços adicionais. A reversão
é a remoção de três directórios.

## 1. Onde está o quê

```text
opencode.json                              # permissões globais, cache, experimental
.opencode/agents/                          # nove agentes
.opencode/commands/                        # /orquestrar e /clarity
bakeoff/                                   # fundamentação medida do routing
docs/decisions/ADR-007-orquestrador-de-agentes.md
```

## 2. Tabela de routing

Os modelos foram comparados num bake-off sobre a TASK-005 real, com cinco
defeitos plantados num fixture e pontuação por correspondência semântica.
Resultados completos em [`bakeoff/README.md`](../bakeoff/README.md).

| Etapa | Agente | Modelo | Variante | Input | Output | Cache read | Score |
|---|---|---|---|---|---|---|---|
| Orquestração | `orquestrador` | `opencode-go/minimax-m3` | — | $0.30 | $1.20 | $0.06 | 76,5 |
| Exploração | `explorador` | `opencode-go/beam-free` | max | $0 | $0 | $0 | 79,5 |
| Clareza | `analista-clareza` | `opencode-go/minimax-m3` | — | $0.30 | $1.20 | $0.06 | 76,5 |
| Implementação | `implementador` | `opencode-go/claude-haiku-5-5` | max | $0.10 | $0.50 | $0.01 | 79,5 |
| Verificação (pedido) | `executor` | `opencode-go/claude-haiku-5-5` | high | $0.10 | $0.50 | $0.01 | — |
| Verificação (avaliação) | `verificador` | `opencode-go/claude-haiku-5-5` | high | $0.10 | $0.50 | $0.01 | — |
| Revisão A | `revisor` | `opencode-go/minimax-m3` | — | $0.30 | $1.20 | $0.06 | 76,5 |
| Revisão B | `revisor-b` | `opencode-go/kimi-k2.7-code` | — | $0.95 | $4.00 | $0.19 | 83,5 |
| Registo | `guardiao` | `opencode-go/beam-free` | medium | $0 | $0 | $0 | 79,5 |

Custos em USD por milhão de tokens. A coluna "cache read" é o preço do prompt
cacheado, que domina o custo real dos agentes de contexto longo.

**As variantes só existem para alguns modelos.** Um `#variante` inválida faz o
agente falhar a carregar com `Variant unavailable for <modelo>: <variante>`. A
variante `#high` só é válida em modelos cujo `reasoning_options` declara
`effort` — o `gpt-6-luna`, o `beam-free` e o `claude-haiku-5-5`. O
`minimax-m3` e o `kimi-k2.7-code` só declaram `toggle`, pelo que não têm
variantes de effort e são usados sem sufixo. A verificação
`bakeoff/validate.mjs` resolve cada modelo e variante declarados contra o
catálogo e falha se algum não resolver.

**Todos os modelos são do provider `opencode-go`.** O provider `opencode`
(Personal) responde "Insufficient balance" nesta conta. `muse-spark-1.3-contributor`
exige consentimento adicional e os modelos `deepseek` exigem região "Global".
Nenhum é usado.

### 2.1 Cache TTL por modelo

O TTL do cache de prompts não é uniforme: o upstream aceita valores diferentes
conforme o modelo, e um valor único ao nível do provider não serve todos.

| Modelo | TTL aceito | Erro com outro valor |
|---|---|---|
| `beam-free` | exactamente `30m` | `Invalid value for 'prompt_cache_options.ttl': value is not one of the allowed values ["30m"]` |
| `claude-haiku-5-5` | `5m` ou `1h` | `tools.N.custom.cache_control.ephemeral.ttl: Input should be '5m' or '1h'` |
| `minimax-m3`, `kimi-k2.7-code` | `30m` | — |

Por isso a configuração declara `30m` ao nível do provider, e um override de
`5m` para o `claude-haiku-5-5` ao nível do modelo:

```jsonc
{
  "providers": {
    "opencode-go": {
      "settings": { "cache": { "ttl": "30m" } },
      "models": {
        "claude-haiku-5-5": { "settings": { "cache": { "ttl": "5m" } } }
      }
    }
  }
}
```

Sem o override, os agentes `implementador`, `executor` e `verificador` — os
três que usam `claude-haiku-5-5` — falham em cada pedido, com o erro do
upstream. A verificação `bakeoff/validate.mjs` confere os dois níveis.

**As variantes de effort são `max` ou `high`.** A prioridade é qualidade, não
latência.

### 2.2 Faixas de escalonamento

| Faixa | Modelos | Quando entra |
|---|---|---|
| T0 — Exploração e registo | `beam-free` | Exploração de ficheiros, registo mecânico |
| T1 — Implementação e verificação | `claude-haiku-5-5`, `minimax-m3` | Implementação, verificação, revisão |
| T2 — Revisão difícil | `kimi-k2.7-code`, `mimo-v2.6-pro` | Após duas falhas do mesmo critério |

`gpt-5.5`, `gpt-5.5-pro` e `gemini-3.1-pro` estão **excluídos** do routing.
`gpt-6-luna` deixou o routing em 2026-11-24, substituído por `minimax-m3`
(ADR-009).

### 2.3 Regras de escalonamento

| Gatilho | Efeito |
|---|---|
| Implementação falha duas vezes pelo mesmo motivo | `implementador` sobe de T1 para T2 |
| Revisão reprova duas vezes pelo mesmo motivo | `revisor` sobe de T1 para T2 |
| Task passa mais de uma vez por `VERIFYING` | `verificador` sobe de T1 para T2 |

A contagem vive no plano de acção da task, não na memória do agente.

## 3. Os nove agentes

| Agente | Modo | Papel | Formato de saída |
|---|---|---|---|
| `orquestrador` | primary | Coordena o pipeline, apresenta os comandos ao utilizador e indica a próxima task | `TAREFA / ESTADO / MOTIVO / COMANDOS / BRANCH / PUSH / PROXIMA / PEDIDO` |
| `explorador` | subagent | Mapeia o repositório | `ESTADO / MOTIVO / FICHEIROS / DEPENDENCIAS / DIVERGENCIAS` |
| `analista-clareza` | subagent | Aplica a regra dos 90% | `ESTADO / PONTUACAO / CRITERIOS / BLOQUEIOS` |
| `implementador` | subagent | Escreve o código | `ESTADO / MOTIVO / ARQUIVOS / VERIFICACOES` |
| `executor` | subagent | Prepara o pedido de `pnpm test` e `pnpm test:e2e` e confere a evidência devolvida | `ESTADO / MOTIVO / VERIFICACOES / EVIDENCIA` |
| `verificador` | subagent | Avalia a evidência do utilizador, sem shell | `ESTADO / MOTIVO / VERIFICACOES / ERRO / EVIDENCIA / PEDIDO` |
| `revisor` | subagent | Revisão, correcção funcional | `ESTADO / MOTIVO / ACHADOS` |
| `revisor-b` | subagent | Revisão, qualidade de engenharia | `ESTADO / MOTIVO / ACHADOS` |
| `guardiao` | subagent | Prepara e pede ao utilizador o RawSpec, o histórico, o commit, o push e a próxima task | `ESTADO / MOTIVO / TASK / CONDICOES / BRANCH / COMMIT / PUSH / PR / PROXIMA / EVIDENCIA` |

`executor` e `verificador` são agentes separados de propósito: um prepara e
confere o pedido, o outro avalia a evidência. Nenhum dos dois executa shell, o
que preserva a independência do gate (ADR-010).

`revisor` e `revisor-b` têm focos distintos para reduzir a correlação entre
os achados. O `revisor` procura **correcção funcional**; o `revisor-b` procura
**acessibilidade, tipagem, performance e segurança**.

## 4. Permissões

### 4.1 Permissões globais

```jsonc
{
  "permissions": [
    { "action": "shell", "resource": "git push *", "effect": "deny" },
    { "action": "shell", "resource": "rm -rf *", "effect": "deny" },
    { "action": "shell", "resource": "rm -fr *", "effect": "deny" },
    { "action": "shell", "resource": "git reset --hard *", "effect": "deny" },
    { "action": "shell", "resource": "git checkout -- *", "effect": "deny" },
    { "action": "shell", "resource": "git restore *", "effect": "deny" },
    { "action": "shell", "resource": "git clean *", "effect": "deny" },
    { "action": "shell", "resource": "git branch -D *", "effect": "deny" },
    { "action": "edit", "resource": "src/content/**", "effect": "deny" },
    { "action": "read", "resource": "*.env", "effect": "ask" },
    { "action": "read", "resource": "*.env.*", "effect": "ask" }
  ]
}
```

As regras globais de shell são uma segunda camada. Como todos os agentes negam
o shell, `git push *` e `git branch -D *` também passam a `deny`: nenhum agente
chega a pedir permissão para os executar.

### 4.2 Permissões por agente

| Agente | Regras | Efeito |
|---|---|---|
| `explorador` | `edit: *` deny; `shell: *` deny; `subagent: *` deny | Não escreve nem delega escrita |
| `analista-clareza` | `edit: *` deny; `shell: *` deny; `subagent: *` deny | Não escreve nem delega escrita |
| `revisor` | `edit: *` deny; `shell: *` deny; `subagent: *` deny | Não escreve nem delega escrita |
| `revisor-b` | `edit: *` deny; `shell: *` deny; `subagent: *` deny | Não escreve nem delega escrita |
| `verificador` | `edit: *` deny; `shell: *` deny; `subagent: *` deny | Avalia a evidência; não executa |
| `executor` | `edit: *` deny; `shell: *` deny; `subagent: *` deny | Prepara o pedido de verificação; não executa nem escreve |
| `implementador` | `edit: src/**` allow; `edit: src/content/**` ask; `shell: *` deny | Escreve código; o conteúdo exige o utilizador |
| `guardiao` | `shell: *` deny; `edit: *` deny; `subagent: *` deny | Lê ficheiros e pede os comandos ao utilizador |
| `orquestrador` | `shell: *` deny | Coordena e delega; não executa comandos |

**Todos os agentes negam o shell.** A regra de execução atribui ao utilizador
qualquer comando, incluindo os de leitura, e a configuração acompanha-a: nenhum
agente tem `allow` de shell, e o `orquestrador` deixou de ter `ask`. Um comando
que falte é pedido ao utilizador com o texto exacto, o efeito esperado e o
resultado que se aguarda.

A matriz anterior, em que o `executor` executava `pnpm test` e o `guardiao`
executava `git`, deixou de existir. A ordem das regras shell também deixou de
ser load-bearing, porque não há allow específico nenhum. O histórico da medição
está em [`docs/history.md`](history.md); a garantia real de âmbito continua a
ser o gate do `commit-task`, descrito abaixo.

### 4.3 Duas limitações medidas

As permissões de caminho do OpenCode **não são uma barreira de integridade**.
Ambas as limitações foram verificadas empiricamente, não assumidas.

**A escrita fora das ferramentas do agente contorna a negativa de caminho.** Um
`deny` em `edit: src/content/**` bloqueia a ferramenta de escrita, mas o mesmo
conteúdo pode ser escrito por um processo externo. Verificadas cinco vias; a
quinta executou com sucesso. Hoje nenhum agente tem shell, mas o gate de âmbito
continua a ser a garantia real.

**A delegação a subagentes contorna as negativas de `edit` e `shell`.** Um
agente com ambas em `deny` pode escrever ficheiros, porque delega a escrita a
outro agente que tem permissão. Verificado com `revisor`, que invocou o agente
`implementador` para criar um ficheiro.

**Consequência.** A negação de `subagent` em todos os agentes que não coordenam
é essencial: sem ela, `edit` e `shell` em `deny` são decorativos.

### 4.4 O que mudou com a regra nova

A regra de execução passou a atribuir ao utilizador **qualquer** comando. A
configuração dos agentes seguiu-a: o `executor` deixou de correr `pnpm test` e
`pnpm test:e2e`, o `guardiao` deixou de correr `git` e a CLI RawSpec, e o
`implementador` deixou de correr as verificações da task. Todos passaram a
`shell: *` deny, e o `executor` e o `guardiao` ganharam `subagent: *` deny, para
que a negação de escrita não fosse contornada por delegação.

A medição antiga do `executor` — em que negar `edit` e `subagent` em conjunto
removia a ferramenta de shell — deixou de se aplicar, porque já não há shell a
remover. A regra da ordem das allow específicas também deixou de se aplicar,
porque não existe nenhuma. O que se mantém é a garantia real de âmbito: o gate
pós-escrita do `commit-task`, descrito abaixo.

**A garantia real de âmbito é o gate pós-escrita**, não as permissões. O
`commit-task` aplica-o antes de qualquer `git add`. Compara os ficheiros alterados,
obtidos com `git status --porcelain --untracked-files=all`, com a secção
`## Arquivos` da task e com os ficheiros de especificação que a CLI actualiza. A
lista inclui todos os ficheiros alterados, independentemente de como foram
escritos. Um ficheiro fora do âmbito bloqueia o commit e o push com
`E_SCOPE_VIOLATION`.

## 5. Pipeline

```text
/orquestrar TASK-NNN
        │
        ├─[1] explorador ─────────► mapa de ficheiros e divergências
        ├─[2] analista-clareza ───► pontuação /100
        │       └─ score < 90 ────► STOP
        ├─[3] APROVAÇÃO ──────────► resumo + discrepâncias → utilizador
        │       └─ discrepância ──► STOP
        ├─[4] implementador ──────► código
        ├─[5] verificação
        │       ├─ guardiao prepara begin-verify (task em VERIFYING)
        │       ├─ executor prepara o pedido: pnpm test e, depois, pnpm test:e2e
        │       ├─ utilizador executa e devolve a saída
        │       ├─ verificador avalia a evidência, sem shell
        │       ├─ evidência em falta ou ambígua ─► o utilizador repete
        │       └─ falha ─────────────────────────► guardiao prepara fail, volta a [4]
        ├─[6] revisor A ──────────► achados
        │       └─ reprovou ─────► guardiao prepara fail, volta a [4] (sem revisor B)
        ├─[7] revisor B ──────────► só depois de A aprovar
        │       └─ desacordo ─────► desempate pelo guardiao
        └─[8] guardiao ───────────► prepara verify, histórico, ADR e commit-task
                ├─ utilizador executa lint, typecheck, test, build, por esta ordem
                ├─ gate de âmbito e hooks do Husky
                ├─ push bloqueado ─► commit local; razão registada
                └─ próxima task ───► next --change, depois next
```

### 5.1 Regras da revisão sequencial

A revisão é sequencial: o `revisor-b` só é invocado depois de o `revisor`
aprovar.

| Situação | Resultado |
|---|---|
| A aprova e B aprova | A implementação é aceite |
| A reprova | Volta à implementação; B não é invocado |
| A aprova e B reprova | Volta à implementação com os achados de B; se houver contestação, o `guardiao` desempata |
| A aprova e B reprova sem achado | Bloqueante, por ser o caso mais conservador |

**Ressalva medida.** O bake-off mostrou que `gpt-6-luna` e `kimi-k2.7-code`
encontraram exactamente o mesmo conjunto de defeitos e produziram o mesmo falso
positivo. **Não são independentes.** O ganho da revisão em par está em cobrir
modos de falha que um deles não reconhece, não em duplicar a mesma análise.

**Ressalva medida com o routing actual.** O revisor A passou de `gpt-6-luna`
para `minimax-m3` (ADR-009). Os dois revisores passaram a ter **perfis de erro
distintos**, o que reforça a independência da revisão em par, mas com uma
ressalva: o `minimax-m3` tem recall de 100% e **12 falsos positivos**, contra 1
do `gpt-6-luna` e do `kimi-k2.7-code`. Encontra mais defeitos e inventa muito
mais. Num pipeline onde a reprovação bloqueia a implementação, cada falso
positivo consome um ciclo de retrabalho. A revisão em par é o que absorve este
custo: o `revisor-b` reprova um achado falso, o `guardiao` desempata e o
utilizador confirma a reprodução.

**Desempate.** Quando discordam, o `guardiao` escala a revisão para
`kimi-k2.7-code` e pede ao utilizador a reprodução do achado. O `verificador`
avalia a evidência enviada. Um achado que não se reproduz é registado como falso
positivo conhecido e não bloqueia.

**Reprovação.** Qualquer reprovação devolve a tarefa a `IN PROGRESS`: o `guardiao`
regista `fail` com o achado como motivo, e a implementação recomeça. Depois de nova
implementação, repetem-se apenas a verificação que falhou e os revisores que
reprovaram. O pipeline inteiro não é repetido.

### 5.2 Condições do commit e do push

O `guardiao` só **prepara** o commit e o push, através do `commit-task`, e só
quando as cinco condições se cumprem. O utilizador executa o comando. A primeira
condição que falhar interrompe.

| # | Condição | Verificação |
|---|---|---|
| C1 | Task `COMPLETED` e `VERIFIED`, com a evidência de `pnpm test` e `pnpm test:e2e` aceite pelo verificador | Saída de `rawspec-v2-cli.mjs resolve` e parecer do verificador |
| C2 | Clareza ≥ 90/100 | Plano de acção da task |
| C3 | `lint`, `typecheck`, `test` e `build` passam, por esta ordem | Saída do `commit-task`, devolvida pelo utilizador |
| C4 | Hooks do Husky passam sem `--no-verify` | Saída do `commit-task` (`git commit` e `git push`) |
| C5 | O diff toca apenas caminhos do âmbito | Gate de âmbito do `commit-task` (`E_SCOPE_VIOLATION`) |

O `commit-task` executa C3 e C5 antes de qualquer `git add`. Os hooks podem repetir
parte das verificações de C3; essa repetição é aceite e não substitui C3. Se o push
falhar depois do commit, o commit fica local e a razão é registada.

### 5.3 A próxima task

Quando uma task termina, o `guardiao` identifica a próxima a realizar, para
que o utilizador saiba o que se segue sem precisar de perguntar.

A procura segue esta ordem:

1. `node scripts/rawspec-v2-cli.mjs next --change NNN-slug` — a change da task
   que acabou de terminar, porque é onde o trabalho continua.
2. Se essa change já não tiver tasks pendentes, `node scripts/rawspec-v2-cli.mjs next`
   — percorre todas as changes aprovadas.

A ordem dentro de uma change segue o grafo de dependências: a task que
desbloqueia mais trabalho vem primeiro por construção.

| Resultado | Significado | O que reportar |
|---|---|---|
| Task devolvida | Há trabalho elegível | `PROXIMA: TASK-007 — Implementar seção de habilidades` |
| `E_NOTHING_TO_START` | Não há mais tasks pendentes | `PROXIMA: nenhuma — a change NNN-slug está completa` |
| `E_CHANGE_NOT_APPROVED` | Só há tasks em changes não aprovadas | Falta aprovar uma change |
| `E_CHANGE_AMBIGUOUS` | Várias changes aprovadas com tasks pendentes | Lista as mudanças e pergunta |

O `PROXIMA:` é **informação**, não uma ordem de execução. Nenhum agente
implementa a task seguinte nem altera o seu estado. Quando não há próxima task,
o `guardiao` não inventa trabalho: a decisão de criar ou aprovar uma change
nova é do utilizador.

### 5.4 Duas regras que nenhum agente contorna

Registradas na ADR-012.

**O `main` só recebe trabalho por merge de pull request aceite.** O
`commit-task` abre o pull request e acaba aí. A fusão é manual, feita depois
da revisão humana e da CI verde. Nenhum agente funde uma pull request, e
nenhuma alteração é empurrada directamente para o `main`.

**O servidor de desenvolvimento é arrancado pelo utilizador.** Nenhum agente
corre `pnpm dev` nem `pnpm preview` por conta própria. Quando a verificação
visual é precisa, o agente pede ao utilizador que arranque o servidor e
descreve o que quer que seja observado em cada rota.

O `pnpm test:e2e` não é afectado: ele corre o `pnpm build` e o Playwright, que
arranjam o seu próprio `dist/` e o seu próprio servidor de teste.

### 5.5 Controle de sessão

Cada task roda em uma sessão própria. O orquestrador para e pede uma sessão nova
quando a task termina, quando a task volta à implementação pela segunda vez,
quando usa 25 ou mais dos 40 `steps`, ou quando o usuário ou a interface indica
contexto grande.

Ao parar, nenhuma etapa nova começa. O orquestrador escreve o bloco
`CONTINUAR EM NOVA SESSAO`, com task, change, branch, etapa, próximo passo,
falhas anteriores e pendências, e pede ao usuário para colar o bloco em uma
sessão nova. O plano de ação da task continua sendo o estado oficial; o bloco é
um atalho, e o histórico não é relido.

## 6. Economia de tokens

Custos medidos no bake-off, não estimados.

| Cenário | Custo/task | 12 tasks MVP | 30 execuções/mês |
|---|---|---|---|
| Pipeline completo, com revisão em par | **$0,0593** | **$0,71** | **$1,78** |
| Com escalonamento do revisor | $0,0739 | $0,89 | $2,22 |
| Com escalonamento duplo | $0,0777 | $0,93 | $2,33 |
| Referência: revisão simples | $0,0453 | $0,54 | $1,36 |
| Sessões manuais actuais | $0,65 | $7,80 | $19,50 |

O pipeline de oito etapas custa **5,9 cêntimos por task**, contra os 65
cêntimos das sessões manuais. O limite de USD 0,50 por task tem uma margem
de 8,4×.

O custo subiu 2,5× com a troca de `gpt-6-luna` por `minimax-m3` (ADR-009): o
`minimax-m3` custa $0,0134 por revisão, contra $0,0018 do `gpt-6-luna`, e
ocupa três das oito etapas. A margem de segurança do limite de USD 0,50
continua confortável.

A verificação passou a ter duas etapas, `executor` e `verificador` (ADR-010).
Como as duas usam `claude-haiku-5-5`, o custo por task subiu de $0,0576 para
$0,0593.

Os valores são a soma exacta das medições do bake-off, recalculada por
`node bakeoff/calc-cost.mjs`.

A razão do custo baixo é o contexto mínimo por etapa. As etapas do pipeline
recebem a task, o ficheiro e o resultado da etapa anterior. As sessões manuais
gastavam em média 279K tokens de input e 17,9M de cache read por task, porque
reliam o repositório inteiro a cada passo.

### 6.1 Medidas de contenção

Os valores acima vêm do bake-off, com contexto mínimo. Não medem o uso real, que
inclui o contexto acumulado da sessão do orquestrador, a releitura de documentos
longos e a repetição do pipeline após cada falha. As medidas abaixo reduzem esse
custo:

- **Sessão própria por task.** O orquestrador para nos critérios da §5.5 e deixa
  um bloco de continuação curto. O histórico não é relido.
- **Referências curtas.** Cada agente referencia `docs/agent/<agente>.md`, de 1 a
  2 KB, em vez de `docs/projeto.md` (37 KB), `docs/rawspec-v2.md` (22 KB) ou
  `docs/orquestrador.md` (24 KB). `docs/history.md` (124 KB),
  `docs/orquestrador.md`, `docs/conteudo-real.md` e `docs/deployment.md` não são
  lidos sem pedido explícito do usuário.
- **Saídas limitadas.** A evidência do `executor` e do `implementador` tem no
  máximo 15 linhas; os revisores entregam no máximo 10 achados; o analista não
  justifica critérios com 10/10. Nenhum agente copia arquivos ou diffs.
- **Revisão sequencial.** O `revisor-b` só entra depois de o `revisor` aprovar.
- **Repetição parcial.** Depois de uma falha, repetem-se apenas a verificação que
  falhou e os revisores que reprovaram.
- **Esforço de raciocínio.** A redução de `executor` e `verificador` para a
  variante mais baixa e de `implementador` para `high`, com subida no
  escalonamento, está proposta e depende de aprovação; não foi aplicada.

## 7. Verificação

**Fluxo padrão.** O `executor` prepara o pedido com estes comandos, por esta
ordem, e o utilizador executa-os:

```bash
pnpm test
pnpm test:e2e
```

O utilizador devolve a evidência de cada comando: o comando exacto, o código de
saída e a saída relevante. O `executor` confere a evidência e o `verificador`
avalia-a, sem executar shell. Se um comando falhar, a saída relevante é
apresentada e o pipeline para. Se a evidência estiver em falta ou for ambígua, o
utilizador repete o que falta.

O `pnpm test:e2e` executa `pnpm build` antes do Playwright, porque o `vite preview`
serve `dist/`, que é ignorado pelo Git e não existe num clone novo.

**Verificações automáticas.** O `commit-task`, quando o utilizador o executa, corre
`pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`, por esta ordem. Os hooks
do Husky permanecem activos e podem repetir parte delas.

**Papel do utilizador.** O utilizador executa **todos** os comandos: as
verificações, a CLI RawSpec, o `commit-task` e o servidor de desenvolvimento.
Intervém também nas decisões de âmbito, nas discrepâncias entre a task e o
repositório e nos desempates de revisão.

**Scripts `bakeoff/`.** Os sete scripts abaixo não fazem parte do fluxo padrão e
são pedidos ao utilizador. Servem para reexecutar a medição do routing e validar a
configuração do orquestrador quando esta muda. Verificam o comportamento real, não
a narração do agente.

```bash
node bakeoff/validate.mjs                     # 20 verificações de configuração, agentes, comandos e documentação
node bakeoff/check-agents.mjs                 # os 9 agentes são descobertos
node bakeoff/check-permissions.mjs             # quem escreve, quem não escreve e quem recusa comandos
node bakeoff/check-content-gate.mjs            # o conteúdo real exige autorização
node bakeoff/check-scope-gate.mjs              # o gate de âmbito bloqueia escritas fora do âmbito
node bakeoff/score.mjs bakeoff/results.json    # o ranking medido
node bakeoff/calc-cost.mjs                    # o custo por task, recalculado
```

`validate.mjs` é a verificação de regressão do projecto. Confere a
configuração contra o schema publicado, o frontmatter dos nove agentes, os
modelos, a negação de shell em todos os agentes, as três negações dos agentes
de leitura, as referências dos comandos, a integridade do histórico, a coerência
dos custos documentados com a medição e o grafo de dependências da change.

`check-permissions.mjs` verifica o comportamento real: quem escreve ficheiros,
quem não escreve e quem recusa os comandos. Um comando recusado pela camada de
permissões produz `No tool named "shell" is currently available`; o teste aceita
essa assinatura ou a recusa explícita do agente, e falha se aparecer evidência
de execução.

## 8. Ficheiros relacionados

- `docs/projeto.md` — visão, âmbito e princípios de trabalho.
- `docs/rawspec-v2.md` — formato das especificações, comandos e fluxo de commit e push (§15).
- `docs/history.md` — histórico append-only.
- `docs/decisions/ADR-007-orquestrador-de-agentes.md` — a decisão.
- `docs/decisions/ADR-009-routing-minimax-m3.md` — a troca de `gpt-6-luna` por `minimax-m3`.
- `docs/decisions/ADR-010-verificacao-executada-por-agente.md` — a separação
  entre o pedido e a avaliação da verificação, hoje ambos sem shell.
- `docs/decisions/ADR-011-proxima-task-ao-terminar.md` — a indicação da próxima task ao terminar cada tarefa.
- `AGENTS.md` — regras de execução a que os agentes estão sujeitos.
- `bakeoff/README.md` — a fundamentação medida do routing.
