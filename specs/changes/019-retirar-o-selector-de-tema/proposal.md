# Change 019 — Retirar o selector de tema e deixar o tema Comum como único activo

- Status: APPROVED
- Tipo: Melhoria de processo
- Prioridade: Alta
- Data: 2026-12-01
- Relacionadas: `018-redesenhar-o-tema-game-por-inteiro` (o trabalho cujo selector esta change retira), `015-verificacao-executada-por-agente` (procedimento de verificação)

## 1. Objetivo

Retirar, **por agora**, o botão de selecção de tema da barra lateral, e
deixar o **tema Comum como o único tema activo** da aplicação.

Nenhum tema, componente, token ou folha de estilos é excluído. O selector
volta a estar disponível quando o utilizador quiser.

Ao final desta change:

- a aplicação **não mostra** o botão de selecção de tema;
- a aplicação aplica **sempre o tema Comum**, mesmo que o `localStorage`
  guarde o valor `game` de uma sessão anterior;
- o **tema Game continua no código**, com os seus tokens, as suas texturas
  e os seus pictogramas, pronto a ser reposto;
- o componente `ThemeSwitcher` e os seus testes **continuam intactos**.

## 2. Problema

A aplicação tem dois temas implementados, o Comum e o Game, e um selector
que permite alternar entre eles. O selector foi construido para uma fase
em que a identidade visual estava em experimentação: o Game era uma
promessa, e o selector existia para a mostrar lado a lado com o Comum.

Essa fase passou. A identidade visual está decidida, e o **tema Comum é a
identidade principal** do portfólio. O selector deixou de ter utilidade
como ferramenta de trabalho e passou a ser ruído na barra lateral: é um
controlo de desenvolvimento exposto na interface pública.

O Game, por outro lado, não está pronto. A change 018 está concluída e
verificada em termos técnicos, mas o resultado **não é** o que se quer
mostrar: o menu redesenhado não reproduz a referência com fidelity
suficiente. Retirar o selector não resolve o Game — apenas deixa de o
expor.

### O que esta change não faz

Não apaga o Game. A decisão sobre o Game é de **redesenho**, e não de
remoção, e ela é objecto de trabalho próprio.

## 3. Escopo

### 3.1 Incluído

- **O `<ThemeSwitcher>` deixa de ser renderizado** pelo `Sidebar`. O
  componente, o seu CSS e a sua lista de temas ficam intactos.
- **O script inline de `index.html` deixa de aceitar o valor guardado** e
  aplica sempre `comum`. Sem isto, um visitante com `game` guardado
  continuaria a ver o tema Game, e o selector não seria a única forma de
  o alcançar.
- **Os testes que assumem o botão visível** são actualizados para a nova
  realidade.
- **A documentação regista** que o selector está temporariamente
  indisponível.

### 3.2 Fora do escopo

- **O tema Game.** Nenhum token, textura, forma ou pictograma seu é
  alterado ou removido.
- **O componente `ThemeSwitcher`.** Não é apagado, nem comentado, nem
  escondido por CSS. Continua pronto a ser montado.
- **Os testes do componente.** `src/test/theme.test.tsx` continua a testar
  o `ThemeSwitcher` isoladamente, e continua a passar sem alteração.
- **O mecanismo de temas.** O atributo `data-theme` no `html`, o bloco de
  cada tema em `src/styles/themes/` e a ordem de importação mantêm-se.
- **O `localStorage`.** A chave `portfolio-theme` continua a ser lida e
  escrita pelo componente, que continua a funcionar quando é montado.
- **A navegação, o conteúdo, as rotas e a estrutura semântica.**
- **As três Families de tokens** (superfície, forma, disposição e
  tipografia) introduzidas pela change 018.

## 4. Comportamento proposto

### 4.1 A barra lateral

O `Sidebar` deixa de renderizar o selector. A marca, o bloco de
identidade, a navegação e a marca mantêm-se, e por esta ordem.

O `ThemeSwitcher` fica **fora** do `nav` quando é montado, e continua
fora. A sua ausência não altera a estrutura semântica: o `<nav>` continua
a ser um `nav`, a lista continua a ser uma lista, e o `aria-current="page"`
continua a marcar exactamente um item.

### 4.2 O tema aplicado

O script inline de `index.html` é a primeira coisa que corre, antes da
primeira pintura, e é o que evita que a página apareça com o tema errado.
Passa a aplicar sempre `comum`:

- **não lê** o `localStorage` para escolher o tema;
- **aplica** `data-theme="comum"` no `html`.

O valor guardado é **ignorado**, e não apagado. O `localStorage` continua
a ser do utilizador, e o `ThemeSwitcher` continua a encontrar o valor
guardado se voltar a ser montado.

### 4.3 O componente

O `ThemeSwitcher` continua a funcionar exactamente como funciona hoje:
abre e fecha o menu, guarda a selecção, aplica o `data-theme`, e anuncia
o tema activo. A change apenas deixa de o montar.

Isto é o que faz a operação **reversível**: repor o selector é
reintroduzir duas linhas no `Sidebar` (o import e o elemento) e uma leitura
do `localStorage` no script inline.

## 5. Requisitos

### 5.1 Funcionais

- A aplicação **não mostra** o botão de selecção de tema.
- A aplicação aplica **sempre** o tema Comum, em todas as rotas.
- Um `localStorage` com `portfolio-theme` a `game` **não** produz o tema
  Game.
- O tema Comum **mantém-se exactamente igual** ao actual.
- O `ThemeSwitcher` **continua compilando e funcional** quando montado.

### 5.2 Não funcionais

- **Nenhum tema é excluído.** O Game e os seus tokens ficam no repositório.
- **Nenhuma rota muda.**
- **Nenhuma dependência é instalada.**
- **A estrutura semântica da barra lateral mantém-se**, verificada no DOM.
- **O `aria-current="page"`, a ordem de tabulação e os alvos de toque de
  44px mantêm-se.**
- **Nenhuma cor fixa nova**, e nenhum token alterado.
- **O `prefers-reduced-motion` continua a ser respeitado.**

## 6. Critérios de aceitação

- O botão de selecção de tema **não está no DOM** da aplicação.
- O `html` tem `data-theme="comum"` em todas as seis rotas, mesmo com
  `portfolio-theme` a `game` guardado.
- O tema Comum **mantém a paleta, a tipografia e a forma** actuais.
- A navegação, o `aria-current` e a ordem de tabulação **mantêm-se**.
- `src/test/theme.test.tsx` **continua a passar**, sem alteração.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e`
  passam.

## 7. Riscos e mitigação

- **Risco: o selector não pode ser reposto.** Mitigação: o componente, o
  CSS e a lista de temas ficam intactos, e o script inline volta a ler o
  `localStorage`. Repor o selector é reverter duas linhas no `Sidebar` e
  reintroduzir a leitura do `localStorage`.
- **Risco: o Game fica inacessível e ninguém o nota.** Mitigação: esta
  change é exactamente o registo disso. O Game tem de ser redesenhado, e
  o trabalho fica registado na change 018 e nesta.
- **Risco: a removal do botão altera a ordem de tabulação.** Mitigação: o
  selector é o último elemento focável da barra lateral, e a remoção
  retira um elemento do fim da sequência, sem affectar a ordem dos
  restantes. Os testes E2E de tabulação confirmam-no.
- **Risco: os alvos de toque da barra lateral mudam.** Mitigação: o
  selector é o único elemento que sai, e os testes E2E de alvos de toque
  são actualizados para a contagem nova.
- **Risco: um valor guardado invalido continua a ser lido pelo
  componente.** Mitigação: é intencional. O componente está intacto e
  funcional, e o seu contrato não muda.

## 8. Decisões confirmadas

- **O Game não é apagado.** A remoção de um tema é de irreversível; a
  retirada de um selector, não.
- **O Comum é o tema principal**, e é o único activo.
- **A operação é reversível**, e a reversibilidade é o critério que
  justifica não apagar nada.
- **O `localStorage` é ignorado, não apagado.** O que é do utilizador
  não se toca.

## 9. Aprovação

Esta proposta depende de aprovação humana antes do início da
implementação.

Aprovada pelo utilizador em 2026-12-01, com o objectivo de retirar o
selector de tema da barra lateral e de deixar o tema Comum como único
tema activo, sem excluir o tema Game nem o componente que o selecciona.

A implementação foi executada na branch
`task/018-001-redesenhar-o-tema-game-por-inteiro-e-alargar-o-mecanismo-de-`,
que já continha o trabalho da change 018 por commitar. A TASK-001 da
change 019 ficou concluída e verificada.
