# ADR-012: Merges para `main` só após aceitação da PR, e servidor de desenvolvimento tocado pelo utilizador

- Status: Accepted
- Data: 2026-11-30

## Contexto

O fluxo do projecto já produzia um pull request por tarefa, aberto
automaticamente pelo `commit-task` (ADR-008), e nunca o fundia. O que não
estava escrito era *quem* funde, e em que momento.

Duas práticas foram institucionalizadas ao longo das sessões sem ficarem
registadas em nenhum sítio:

1. **O `main` só recebe trabalho depois de a PR ser aceite.** A integração
   no `main` é feita por merge da PR, depois de revisão humana e da CI verde.
   Nenhum agente funde, e nenhuma alteração é empurrada directamente para o
   `main`.

2. **O servidor de desenvolvimento é arrancado pelo utilizador.** Quando o
   utilizador inspecciona a aplicação em execução, é ele que corre
   `pnpm dev`. Um agente que arranque o servidor por conta própria ocupa a
   porta 5173 e deixa um processo a viver no terminal do utilizador, sem
   que ele o tenha pedido.

O project's registo de ADRs documenta decisões de arquitectura e de fluxo
relevantes, e é consultável por qualquer agente antes de agir. Duas regras
que valem para toda a sessão não podem depender da memória de quem as
aprendeu numa conversa.

## Alternativas consideradas

1. **Não registar as regras.** Descartado: as práticas acima já foram
   seguidas de forma consistente, o que prova que são desejadas. O que
   faltava era a registo, não a vontade.
2. **Registar apenas no `AGENTS.md`.** Descartado: o `AGENTS.md` é lido
   pelos agentes, mas o `docs/projeto.md` é o documento que descreve o
   projecto e o seu fluxo a quem chega por fora. Uma regra de fluxo
   describe-se nos dois sítios, e funda-se num ADR que explique o porquê.
3. **Registar no `AGENTS.md` e no `docs/projeto.md`, sem ADR.** Descartado:
   as duas regras justificam-se por razões que valem a pena deixar por
   escrito — a integração no `main` é uma questão de controlo de acesso, e o
   servidor de desenvolvimento é uma questão de higiene do ambiente de
   trabalho.

## Decisão

### 1. O `main` só recebe trabalho por merge de PR aceite

As alterações de uma tarefa seguem o fluxo da ADR-005: branch própria,
commit e push automáticos para `origin/task/NNN-NNN-slug`, pull request
aberto para `main` (ADR-008). A integração no `main` é um passo separado e
manual, feito depois de a PR ser aceite.

Regras:

- **Nenhum agente funde uma pull request.** A fusão pertence a quem revê.
- **Nenhuma alteração é empurrada directamente para o `main`.** O `main`
  só recebe commits de merge de pull requests.
- **A PR é o único portão.** Só entra no `main` o que passou por revisão
  humana e pela CI.
- **A branch de tarefa permanece disponível** depois do merge, para
  referência e para o registo da tarefa.

### 2. O servidor de desenvolvimento é arrancado pelo utilizador

`pnpm dev` é executado pelo utilizador, e não por um agente.

Regras:

- **Nenhum agente arranca `pnpm dev`** por conta própria, nem deixa o
  processo a correr em segundo plano.
- **Nenhum agente ocupa a porta 5173** sem o utilizador pedir.
- **O `pnpm preview` também não é arrancado por um agente**, pelo mesmo
  motivo: ocupa uma porta e deixa um processo vivo no ambiente do
  utilizador.
- **Quando a verificação visual for precisa, o agente pede ao utilizador
  que arranque o servidor**, e descreve o que quer que seja observado.
- **O `pnpm test:e2e` não é afectado.** Ele corre o `pnpm build` e o
  Playwright, que arranjam o seu próprio `dist/` e o seu próprio servidor
  de teste, sem depender do servidor de desenvolvimento.

## Justificativa

A primeira regra transforma o `main` num ponto de controlo real. Sem ela,
"o `main` recebe integração por merge" é um facto do histórico, não uma
regra: um agente sob pressão, ou um comando a mais, podem empurrar
directamente para o `main` e o resultado é indistinguível de trabalho
revisado. Escrever a regra transforma a prática em restrição verificável.

A segunda regra protege o ambiente de trabalho do utilizador. Um servidor
de desenvolvimento deixado a correr por um agente ocupa um porto e
consome memória sem que o utilizador o tenha pedido, e competes com o
servidor que o utilizador arranca para inspecionar a aplicação. A
verificação visual é o momento em que os dois Servers ficam lado a lado, e é
por isso que a regra menciona explicitamente o `preview`.

Ambas as regras são sobre **quem age**, não sobre **o que se pode fazer**.
O `pnpm dev` continua a existir, e o `gh pr merge` continua disponível.
O que muda é quem os executa.

## Consequências

**Positivas**

- O `main` tem um significado claro: contém apenas trabalho revisto.
- O histórico de merges documenta, por pull request, o que entrou e porquê.
- O ambiente do utilizador não sofre com processos que não pediu.
- As duas regras ficam escritas, e não dependem de memória.

**Negativas**

- Um agente que queira verificar visualmente tem de pedir o arranque do
  servidor ao utilizador, e esperar pela resposta. É uma paragem
  intencional.
- Um agente não pode fechar o ciclo completo de uma tarefa sozinho: a
  fusão fica sempre a alguém de fora.

**Neutras**

- A ADR-008 continua válida: a criação do pull request continua
  automática e idempotente.
- A ADR-005 continua válida: branch por tarefa, commit e push
  automáticos.
- O `commit-task` não muda. Estas regras não alteram o gate de âmbito, as
  condições de commit e push, nem a criação do pull request.
