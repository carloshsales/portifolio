# TASK-001 — Redesenhar o tema Game por inteiro e alargar o mecanismo de temas

- Change: 018-redesenhar-o-tema-game-por-inteiro
- Status: COMPLETED
- Depende de: nenhuma
- Início: 2026-12-01
- Verificação: VERIFIED (2026-12-01) — pnpm lint exit 0 (0 erros, 1 aviso pre-existente); pnpm typecheck exit 0; pnpm test exit 0 (7 ficheiros, 468 passed | 1 skipped, 136.94s); pnpm build exit 0; pnpm test:e2e exit 0 (207 passed | 9 skipped, 3 viewports, 24.8s); bundle total_kb 409.49 (limite 450), max_kb 240.37 (limite 250). Medicao no browser: Game barra lateral 352px com margin-left 352px, Comum 300px; item activo rgb(223,154,2) com texto rgb(6,5,5) e recorte angular; painel com raio 0px e recorte no Game, raio 8px e clip-path none no Comum; icone em quadrado de 32px; estrutura semantica identica nos dois temas. Sem erros na consola.
- Evidência: pnpm lint exit 0 (0 erros, 1 aviso pre-existente); pnpm typecheck exit 0; pnpm test exit 0 (7 ficheiros, 468 passed | 1 skipped, 136.94s); pnpm build exit 0; pnpm test:e2e exit 0 (207 passed | 9 skipped, 3 viewports, 24.8s); bundle total_kb 409.49 (limite 450), max_kb 240.37 (limite 250). Medicao no browser: Game barra lateral 352px com margin-left 352px, Comum 300px; item activo rgb(223,154,2) com texto rgb(6,5,5) e recorte angular; painel com raio 0px e recorte no Game, raio 8px e clip-path none no Comum; icone em quadrado de 32px; estrutura semantica identica nos dois temas. Sem erros na consola.
- Plano de ação: none

## Objetivo

Redesenhar o tema **Game** por inteiro, segundo a referência que lhe deu
origem, e alargar o mecanismo de temas para que um tema possa descrever
**forma, disposição, tipografia e textura** — e não só cor.

Ao final desta task:

- o **menu lateral do Game** reproduz a estrutura da referência: painéis
  angulares empilhados, itens em blocos altos, ícone quadrado à esquerda,
  faixa angular dourada no activo, e marca com linha horizontal que
  atravessa a barra;
- **todos os elementos da página** mudam de forma com o tema: cartões,
  títulos de secção, etiquetas, painéis de habilidade, botões, links de
  contacto e o estado vazio;
- a **largura da barra lateral** é um token, lido nos dois sítios que hoje
  escrevem `300px`;
- as **quatro famílias de tokens novas** existem, com valor por omissão igual
  ao valor actual;
- o **tema Comum permanece exactamente igual**, e o conteúdo, as rotas, a
  estrutura semântica, a ordem de tabulação e o `aria-current` mantêm-se.

## Contexto

Esta change parte do trabalho da change `016-reformular-o-tema-game`, que
está completa e verificada. A paleta foi **medida nos pixels** da
referência, e as razões de contraste foram verificadas:

| Papel | Token | Valor | Razão |
|---|---|---|---|
| Fundo principal | `--color-bg` | `#060505` | — |
| Superfície | `--color-surface` | `#0d0d0d` | — |
| Destaque principal | `--color-accent` | `#df9a02` | 8.49 sobre o fundo |
| Destaque secundário | `--color-accent-muted` | `#864e03` | decoração |
| Texto principal | `--color-text` | `#e5e5e5` | 16.16 sobre o fundo |
| Texto secundário | `--color-text-muted` | `#b8b8b8` | 10.26 sobre o fundo |
| Vermelho decorativo | `--color-danger` | `#702d25` | 2.03 — só decoração |
| Vermelho de interface | `--color-danger-strong` | `#a83a34` | 3.22 — elemento de interface |
| Texto sobre o destaque | `--color-on-accent` | `#060505` | 8.49 sobre `#df9a02` |

**A paleta não muda nesta task.** O que muda é a **forma**.

### O limite do mecanismo actual

Os tokens de tema que existem são quase todos de cor. Não há token para a
largura de um painel, para o recorte de um cartão, para a disposição dos
elementos, para a forma de um botão ou para a altura de uma barra.

Para mudar a forma de um elemento, a solução actual é escrever CSS
específico do tema, como:

```css
[data-theme='game'] .navLink {
  border-radius: 0;
}
```

Funciona, mas não escala: com quatro temas anunciados, cada elemento
acaba com quatro regras condicionais, e o resultado é uma teia de
`!important` em vez de um sistema.

**A regra que esta task adopta:** se um tema precisa de uma excepção,
falta um token.

### A largura da barra lateral

`300px` está escrito à mão em **dois** sítios:

- `src/components/Sidebar.module.css:154` — `width: 300px`
- `src/routes/__root.module.css:39` — `margin-left: 300px`

A referência tem a barra consideravelmente mais larga, com os itens em
blocos altos. Para isso ser possível sem duplicar o valor em dois sítios — e
sem o risco de os dois divergirem — a largura passa a ser um token.

### A referência

A imagem de referência é o menu de pausa de *Yakuza: Like a Dragon*,
1672 × 941 px. O ficheiro original está em
`C:\Users\Carlos Henrique\Downloads\8d50b399-c28a-44fa-b895-2d08549d8e4e.png`
e serve de referência visual durante a execução.

O que a referência mostra, e o que a task reproduz:

| Elemento | Referência |
|---|---|
| Menu lateral | Barra larga, com **painéis angulares empilhados**, cada item no seu próprio bloco recortado |
| Item activo | **Faixa angular dourada**, com o texto preto |
| Ícones | Em quadrado, à esquerda, com peso |
| Marca | À esquerda, com uma **linha horizontal** que atravessa a barra |
| Tipografia | **Condensada e versalete** em toda a navegação |
| Cartões | Arestas angulares, sem raio |

### O que já existe, e serve de base

- O `--nav-shape` existe, e o item activo do Game já é um bloco dourado
  com texto preto, com o recorte angular.
- A Barlow Condensed já está carregada, e é a fonte do Game.
- Os `--font-*` já são por tema.
- Os tokens `--photo-*` já são por tema.

**Esta task constrói sobre isso. Não refaz a paleta.**

## Arquivos

- `src/styles/themes/game.css` (alteração)
- `src/styles/themes/comum.css` (alteração)
- `src/styles/tokens.css` (alteração)
- `src/styles/globals.css` (alteração)
- `src/components/Sidebar.module.css` (alteração)
- `src/components/Sidebar.tsx` (alteração)
- `src/components/ThemeSwitcher.module.css` (alteração)
- `src/components/Section.module.css` (alteração)
- `src/components/EmptyState.module.css` (alteração)
- `src/components/PhotoFrame.module.css` (alteração)
- `src/routes/__root.module.css` (alteração)
- `src/sections/Home/Home.module.css` (alteração)
- `src/sections/Projects/Projects.module.css` (alteração)
- `src/sections/Games/Games.module.css` (alteração)
- `src/sections/Articles/Articles.module.css` (alteração)
- `src/sections/Experiments/Experiments.module.css` (alteração)
- `src/sections/Skills/Skills.module.css` (alteração)
- `src/sections/Contact/Contact.module.css` (alteração)
- `src/test/theme.test.tsx` (alteração)
- `e2e/theme.spec.ts` (alteração)
- `e2e/responsive.spec.ts` (alteração)
- `docs/projeto.md` (alteração)
- `docs/history.md` (alteração)

Cada bullet da secção `## Arquivos` declara exactamente um caminho entre
crases. O parser de âmbito de `scripts/rawspec-v2.mjs` extrai apenas o
primeiro caminho de cada bullet, pelo que dois caminhos no mesmo bullet
produziriam um âmbito menor do que o declarado.

**O âmbito é deliberadamente largo**, e mais largo do que o das tasks
anteriores: um redesenho completo toca todos os estilos que têm forma. A
alternativa seria deixar metade dos elementos com a forma do tema Comum, o
que contradiz o objectivo.

**`src/components/Sidebar.tsx` é alterado** porque a marca da referência tem
uma linha horizontal que atravessa a barra, e essa linha é um elemento do
DOM, e não uma propriedade de fundo. **Os restantes ficheiros de
componente** (`ThemeSwitcher.tsx`, `Section.tsx`, `EmptyState.tsx`,
`PhotoFrame.tsx`) **não são alterados**: a forma é CSS.

**`e2e/responsive.spec.ts` é alterado** porque o teste da fotografia mede o
`border-radius` e o `object-fit` no elemento, e a forma da moldura muda com
o tema.

## Entregáveis

- As **quatro famílias de tokens novas**, com valor por omissão igual ao
  valor actual.
- O token `--sidebar-width`, lido nos dois sítios que hoje escrevem
  `300px`.
- O **menu lateral do Game** redesenhado segundo a referência.
- A **forma própria do Game** em todos os elementos da página.
- A **estrutura semântica idêntica** nos dois temas, verificada no DOM.
- Os **testes** que guarantee a Mecanismo e a identidade do Game.

## Identidade visual

### As quatro famílias de tokens

Os valores por omissão são os valores actuais, para que nada mude sem um
tema activo.

**Superfície:**

| Token | Por omissão | Efeito |
|---|---|---|
| `--surface-radius` | `0.75rem` | Raio dos cartões e painéis |
| `--surface-border` | `1px solid var(--color-overlay)` | Borda dos cartões |
| `--surface-shadow` | `none` | Sombra dos cartões |
| `--chip-radius` | `999px` | Raio das etiquetas |
| `--button-radius` | `999px` | Raio dos botões |
| `--panel-radius` | `0.5rem` | Raio dos painéis de habilidade |

**Forma:**

| Token | Por omissão | Efeito |
|---|---|---|
| `--nav-shape` | `polygon(0 0, 100% 18%, 100% 100%, 0 100%)` | Recorte do item activo |
| `--card-shape` | `none` | Recorte dos cartões |
| `--panel-shape` | `none` | Recorte dos painéis |
| `--chip-shape` | `none` | Recorte das etiquetas |

**Disposição:**

| Token | Por omissão | Efeito |
|---|---|---|
| `--sidebar-width` | `300px` | Largura da barra lateral |
| `--nav-height-mobile` | `4.75rem` | Altura da barra inferior |
| `--card-gap` | `var(--space-6)` | Espaço entre cartões |
| `--panel-padding` | `var(--space-3)` | Padding dos painéis |

**Tipografia:**

| Token | Por omissão | Efeito |
|---|---|---|
| `--tracking-wide` | `normal` | Espaçamento entre letras |
| `--tracking-label` | `0.04em` | Espaçamento das etiquetas |

### O menu lateral do Game

O Game declara a sua largura, e a barra passa a ter a presença da
referência:

- **`--sidebar-width`: `22rem`**, contra os `300px` do Comum.
- **Painéis angulares empilhados.** Cada item de navegação é o seu próprio
  bloco, com recorte angular e altura de painel, em vez de uma linha com
  padding uniforme.
- **O item activo** é o bloco dourado, com texto e ícone pretos, e o
  recorte que já existe.
- **Os ícones** ficam num quadrado à esquerda, com o peso da referência.
- **A marca** fica no topo, com uma linha horizontal que atravessa a barra.
- **A tipografia** é a Barlow Condensed em versalete, com o peso 300 nos
  inactivos e 500 no activo, e o espaçamento de `0.1em` que já existe.

### Os restantes elementos

Cada elemento recebe a linguagem angular do tema, e a forma passa a vir de
tokens, e não de regras condicionais:

- **os cartões** das quatro secções de conteúdo, com `--surface-radius: 0`,
  `--card-shape` com o corte angular, e a borda e a sombra do tema;
- **os títulos de secção**, com a mesma angularidade;
- **as etiquetas de tecnologia**, com `--chip-radius: 0` e o corte do tema;
- **os painéis de habilidade**, com `--panel-radius: 0` e `--panel-shape`;
- **os botões de acção** e **os links de contacto**, com `--button-radius: 0`
  e o corte do tema;
- **o estado vazio**, com a tipografia do tema.

**O `border-radius` dos elementos que o tema Game angula tem de ser
sobrescrito com `var(--surface-radius)` e friends**, e não escrito à mão,
para que o mecanismo continue a funcionar.

### A barra inferior

A barra inferior do ecrã estreito muda de forma com o tema, e mantém as
garantias: 44px de alvo de toque, sem overflow horizontal, e sem cobrir o
conteúdo. A altura passa a ser lida de `--nav-height-mobile`, que já é um
token.

## Regras

### Preservação

- **O conteúdo não muda.** Nem o texto, nem os títulos, nem a ordem das
  secções, nem os itens do menu, nem os links.
- **A estrutura semântica é idêntica nos dois temas.** O `<nav>` continua a
  ser um `nav`, a lista continua a ser uma lista, e cada item continua a
  ser um link com o seu `aria-label`. A verificação compara o DOM dos dois
  temas.
- **Nenhuma rota muda.** Nenhuma dependência de pacote é instalada: a
  Barlow Condensed já está carregada.
- **O layout mantém-se.** A barra lateral continua fixa no desktop, a barra
  inferior continua abaixo de 1024px, e a área de conteúdo continua com a
  sua própria barra de rolagem.
- **O `aria-current="page"`, a ordem de tabulação e os alvos de toque de
  44px mantêm-se.**
- **O `alt` da fotografia mantém-se.**
- **O ficheiro `public/images/foto-perfil.jpg` não é modificado.**

### Tokens

- **Nenhuma cor fixa nova.** Tudo o que é cor passa por token.
- **Cada valor por omissão é o valor actual.** A regra de omissão usa
  `:where(:root)`, com especificidade zero, como o `--nav-shape` da change
  016, para que o bloco de cada tema ganhe sem `!important`.
- **A regra da task:** se um tema precisa de uma excepção, falta um token.
  Não são aceites regras condicionais `[data-theme='game']` para propriedades
  que podem ser tokens.

### Acessibilidade

- **O objectivo continua a ser WCAG 2.2 AA.**
- **O contraste não muda**, porque a paleta não muda. Os valores medidos na
  change 016 mantêm-se, e o texto sobre o dourado continua a 8.49:1.
- **O foco continua visível.** Onde há recorte, o `clip-path` é suspenso no
  `:focus-visible`, como já acontece com o item activo.
- **O `color-scheme` continua `dark`.**
- **O `prefers-reduced-motion` continua a ser respeitado.**

### Ficheiros e organização

- **A ordem de importação mantém-se.** Os temas vêm depois dos tokens.
- **Os tokens de omissão vivem em `src/styles/globals.css`**, em blocos
  `:where(:root)`, e não em `tokens.css`, porque `tokens.css` é importado
  antes dos temas e a especificidade zero precisa de estar disponível para
  todos.

## Testes

- `pnpm lint`, `pnpm typecheck` e `pnpm test` passam.
- `pnpm build` gera o artefacto de produção.
- `pnpm test:e2e` passa nos três viewports.
- **Os testes E2E existentes passam sem alteração**, salvo os que medem
  directamente a forma, que têm de ser actualizados para o tema Game.

### Teste de componente, `src/test/theme.test.tsx`

Verifica:

1. **Os testes de tema existentes continuam a passar**: os dois temas
   implementados, a seleccionabilidade, a persistência, o `localStorage`
   indisponível, e os três temas desativados.
2. **Os tokens novos existem nos dois temas**, e o valor por omissão é o
   valor actual. O teste lê os ficheiros de tema, porque o Vitest não
   processa CSS e o jsdom não resolve `var()`.
3. **`axe` não encontra violações**, no componente, com o menu fechado e
   aberto, nos dois temas.

### Teste E2E, `e2e/theme.spec.ts`

Verifica:

1. **A paleta medida é aplicada**, e o tema Comum mantém a original.
2. **O item activo é um bloco dourado**, com o texto e o ícone pretos.
3. **A largura da barra lateral vem de `--sidebar-width`**, e o conteúdo
   principal fica alinhado com a barra, sem sobreposição nem espaço morto.
4. **A forma dos cartões e dos botões difere entre os dois temas**, medida
   no `border-radius` e no `clip-path` computados.
5. **A estrutura semântica é idêntica nos dois temas.** O teste compara a
   sequência de elementos e os seus papéis e atributos acessível, e não
   apenas a sua aparência.
6. **A navegação continua funcional**: ordem de tabulação, `aria-current` e
   alvos de toque.
7. **O tema Game não introduz overflow horizontal** nas seis rotas, nos
   três viewports.
8. **Nenhum erro na consola** ao alternar entre os temas.

### Teste E2E, `e2e/responsive.spec.ts`

Verifica:

1. **A fotografia continua a ser circular e proporcional**, nos dois temas,
   e com a moldura do tema Game.
2. **A barra inferior não cobre o conteúdo**, nos três viewports, e tem
   44px de alvo de toque.

### Verificação visual

No browser, sobre o build de produção, nos três viewports e nas seis rotas,
nos dois temas:

- o menu do Game reproduz a referência: painéis angulares, ícone quadrado,
  faixa angular dourada, marca com linha horizontal;
- os cartões, títulos, etiquetas, painéis e botões têm a forma do Game;
- o tema Comum está intacto;
- a barra mais larga não corta nem deixa espaço morto;
- o texto continua legível, e o contorno de foco continua visível.

## Aceitação

- As **quatro famílias de tokens** existem, com valor por omissão igual ao
  valor actual.
- **`--sidebar-width` é lido nos dois sítios**, e o Game declara o seu.
- **O menu do Game reproduz a referência**, e o Comum mantém o seu.
- **Todos os elementos da página mudam de forma com o tema**, verificado
  por medição no browser.
- **A estrutura semântica é idêntica nos dois temas**, verificada no DOM.
- **O tema Comum não muda de aspecto**, verificado por comparação visual.
- **O conteúdo, as rotas e as garantias de acessibilidade mantêm-se.**
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e`
  passam nos três viewports.

## Riscos

- **O menu redesenhado quebra a navegação por teclado.** A estrutura
  semântica não muda, e os testes E2E existentes de ordem de tabulação,
  `aria-current` e alvos de toque têm de continuar a passar. A alteração
  visual é CSS.
- **A barra mais larga come o conteúdo.** A largura é um token lido nos dois
  sítios, e a medição no browser confirma o alinhamento nos três
  viewports.
- **As formas angulares cortam o contorno de foco.** O `clip-path` é
  suspenso no `:focus-visible` em todos os elementos com recorte, e o
  contorno é verificado em cada um.
- **A teia de regras por tema cresce.** É o que o alargamento do mecanismo
  evita. A regra da task é explícita: se um tema precisa de uma excepção,
  falta um token.
- **A forma deixa de ser legível.** A verificação visual mede o contraste no
  pior pixel, como na change 016.
- **Os testes que medem a forma directamente precisam de ser actualizados.**
  São os da fotografia, em `e2e/responsive.spec.ts`, e a verificação visual
  confirma que a forma do Game é a pretendida.

## Exclusões

- **Os temas Quadrinhos HQ, Vaporwave e Blueprint.** Continuam anunciados e
  desativados, e cada um vem na sua própria task, com a sua referência.
- **A arte da referência.** O personagem, a cidade e as árvores vermelhas são
  fotografia de arte, não interface.
- **Não se criam secções, nem rotas, nem itens de menu.**
- **Não se modificam os conteúdos**, nem os textos, nem os dados.
- **Não se modifica `public/images/foto-perfil.jpg`**, nem qualquer outro
  ficheiro de imagem.
- **Não se instalam dependências.** A Barlow Condensed já está carregada.
- **Não se alteram as rotas, o router nem o layout raíz.**
- **Não se alteram `src/data/` nem `src/content/`.**
- **Não se altera a identidade do tema Comum.**
- **Não se toca em `src/components/ThemeSwitcher.tsx`, `Section.tsx`,
  `EmptyState.tsx` nem `PhotoFrame.tsx`.** A forma é CSS.
- **Não se toca no estado da change 016**, que está completa e verificada.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE (entrada: a referência Yakuza
  e a paleta medida na change 016; saída: o Game redesenhado em todas as
  dimensões, o mecanismo alargado, e o Comum intacto; erros: um
  contraste insuficiente é corrigido até atingir o mínimo, um recorte que
  corte o contorno de foco é suspenso no `:focus-visible`, e um alinhamento
  quebrado pela largura nova é corrigido nos dois sítios)
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE (as quatro
  famílias de tokens com os seus valores por omissão, a largura da barra, a
  estrutura do menu, a linguagem angular dos restantes elementos e as
  garantias estão decididos; o conteúdo e a estrutura semântica estão
  intactos, e não há decisões por tomar)
