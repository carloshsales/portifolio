# Change 018 — Redesenhar o tema Game por inteiro e tornar o mecanismo de temas capaz de identidades distintas

- Status: APPROVED
- Tipo: Nova funcionalidade
- Prioridade: Alta
- Data: 2026-11-30
- Relacionadas: `016-reformular-o-tema-game` (a paleta medida que esta change parte), `001-portfolio-mvp` (TASK-011, navegação por rotas)

## 1. Objetivo

Redesenhar o tema **Game** por inteiro, para que reproduza a referência que
lhe deu origem — o menu de pausa de *Yakuza: Like a Dragon* — em **todas as
suas dimensões**: o menu lateral, os cartões, as secções, a tipografia, a
angulação e a disposição.

E, no mesmo movimento, tornar o **mecanismo de temas** capaz de suportar
identidades verdadeiramente distintas, para que cada tema seja uma coisa
única e não uma variação de cor da mesma interface.

Ao final desta change:

- o tema Game tem o **menu lateral redesenhado** segundo a referência;
- **todos os elementos** da página mudam com o tema: cartões, secções,
  títulos, etiquetas, botões, painéis, a fotografia e a barra inferior;
- o mecanismo de temas sabe descrever **forma, disposição, tipografia e
  textura**, e não só cor;
- o **tema Comum permanece exactamente igual**, e o conteúdo, as rotas, a
  ordem de tabulação e o `aria-current` mantêm-se.

## 2. Problema

A change 016 mediu a paleta da referência e aplicou-a. O resultado foi um
tema **mais fiel na cor e mais tímido na forma**.

A limitação não é do mecanismo de temas, mas da **amplitude com que foi
concebido**: os tokens que existem hoje são quase todos de cor. Não há token
para a **largura** de um painel, para o **recorte** de um cartão, para a
**disposição** dos elementos, para a **forma** de um botão ou para a
**altura** de uma barra.

Consequência: para mudar a *forma* de um elemento, é preciso escrever CSS
específico do tema — como `[data-theme='game'] .navLink { border-radius: 0 }`
em `src/components/Sidebar.module.css:118`. Isso funciona, mas não
escala: com quatro temas anunciados, cada elemento acabaria com quatro
regras condicionais, e o resultado seria uma teia de `!important` em vez de
um sistema.

O mesmo problema aparece na estrutura. A largura da barra lateral é
**`300px` escrita à mão em dois sítios** — `src/components/Sidebar.module.css:154`
e `src/routes/__root.module.css:39` — e a altura da barra inferior é o
token `--nav-height-mobile`. Um tema que mude a largura da barra tem de
mudar os dois sítios, ou o conteúdo fica desalinhado. A referência tem a
barra consideravelmente mais larga, com os itens em blocos altos.

### O que a referência mostra, e o que o tema actual não faz

| Elemento | Referência | Tema actual (change 016) |
|---|---|---|
| Menu lateral | Barra larga, com **painéis angulares empilhados**, cada item no seu próprio bloco recortado | Lista simples de links com padding uniforme |
| Item activo | **Faixa angular dourada**, com o texto preto, e o bloco tem altura de painel | Bloco dourado, mas com a altura de uma linha |
| Ícones | Em quadrado, à esquerda, grandes, com peso | Ícones de traço pequenos, inline |
| Marca | À esquerda, com uma **linha horizontal** que atravessa toda a barra | Marca solta no canto |
| Tipografia | **Condensada e versalete** em toda a navegação | Barlow Condensed, mas com a forma da lista actual |
| Cartões | Arestas angulares, sem raio | `border-radius: 0.75rem` |
| Secções | Títulos com marca angular | Títulos normais |
| Bar inferior | Com a mesma linguagem angular | Barra simples com `border-radius` herdado |

### O que a change 016 já deu, e que serve de base

A paleta foi **medida nos pixels** da referência, e as razões de contraste
foram verificadas: 16.16, 10.26, 8.49, 3.22 e 2.03. A Barlow Condensed foi
escolhida por comparação renderizada. O `--nav-shape` existe, e o item
activo já é um bloco dourado com texto preto.

Esta change não repete esse trabalho. **Parte dele.**

## 3. Escopo

### 3.1 Incluído

- **O menu lateral do Game redesenhado**, segundo a referência: painéis
  angulares empilhados, itens em blocos altos, ícone quadrado à esquerda,
  faixa angular dourada no activo, marca com linha horizontal que
  atravessa a barra.
- **Todos os elementos da página** com forma própria no tema Game: cartões
  das quatro secções de conteúdo, títulos de secção, etiquetas de
  tecnologia, painéis de habilidade, botões de acção, links de contacto e o
  estado vazio.
- **O mecanismo de temas alargado**, para que um tema possa descrever
  forma, disposição, tipografia e textura — e não só cor.
- **A largura da barra lateral e a altura da barra inferior** tokens, para
  que um tema as possa mudar sem alinhar à mão.
- **Uma tarefa por tema**, para os temas seguintes. Esta change faz o Game
  e deixa o mecanismo pronto.

### 3.2 Fora do escopo

- **Os temas Quadrinhos HQ, Vaporwave e Blueprint.** Continuam anunciados e
  desativados. Cada um vem na sua própria task, com a sua própria
  referência.
- **A arte da referência.** O personagem, a cidade e as árvores vermelhas são
  fotografia de arte, não interface, e não são extraíveis como tema.
- **O conteúdo, as rotas e a estrutura semântica.** Nenhuma secção, item de
  menu, texto ou link muda.
- **A ordem de tabulação, o `aria-current` e os alvos de toque de 44px.**
- **O tema Comum.** Não muda de um pixel.
- **Fotografias ou imagens novas em `public/`.**

## 4. Comportamento proposto

### 4.1 O mecanismo de temas, alargado

Hoje, os tokens de tema são sobretudo de cor. A change acrescenta quatro
famílias, que são o que permite a um tema ser uma coisa diferente:

| Família | Exemplos | O que permite |
|---|---|---|
| **Superfície** | `--surface-radius`, `--surface-border`, `--surface-shadow` | Cartões com arestas angulares e sem raio |
| **Forma** | `--nav-shape`, `--card-shape`, `--button-shape`, `--chip-shape` | Recortes distintos por elemento |
| **Disposição** | `--sidebar-width`, `--nav-height-mobile`, `--card-gap`, `--panel-padding` | Menus e grelhas com outras proporções |
| **Tipografia** | `--font-display`, `--font-heading`, `--font-body`, `--font-mono`, `--tracking-wide` | Cada tema com a sua voz |

**Os tokens com valor por omissão são os valores actuais.** A regra é a
mesma da change 016: o valor por omissão tem de ser o valor de hoje, para
que o tema Comum e todos os valores por omissão fiquem idênticos.

**A regra de omissão é a do `--nav-shape`:** especificidade zero, com
`:where(:root)`, para que o bloco de cada tema ganhe sem `!important` e sem
depender da ordem de importação.

### 4.2 A largura da barra lateral, tokenizada

Hoje `300px` está escrito à mão em `src/components/Sidebar.module.css:154` e
em `src/routes/__root.module.css:39`. Passa a ser `--sidebar-width`, com
`300px` por omissão, e o Game declara o seu.

Isto é o que torna a barra larga da referência possível **sem** duplicar o
valor em dois sítios, e sem o risco de os dois divergirem.

### 4.3 O menu lateral do Game

O menu é reconstruído segundo a referência:

- **Painéis angulares empilhados.** Cada item de navegação é o seu próprio
  bloco, com recorte angular, e uma altura que o dá presença de painel.
- **O item activo** é o bloco dourado, com texto e ícone pretos, e o
  recorte angular que já existe.
- **Os ícones** ficam num quadrado à esquerda, com o peso da referência.
- **A marca** fica no topo, com uma linha horizontal que atravessa a barra,
  como na referência.
- **A tipografia** é a Barlow Condensed em versalete, com o peso e o
  espaçamento que a medição indicar.

**A estrutura semântica não muda.** O `<nav>` continua a ser um `nav`, a
lista continua a ser uma lista, e cada item continua a ser um link com o
seu `aria-label`. A mudança é toda de apresentação.

### 4.4 Os restantes elementos

Cada elemento da página recebe a linguagem angular do tema:

- **os cartões** das quatro secções de conteúdo, sem raio, com a borda e a
  sombra próprias do tema;
- **os títulos de secção**, com o mesmo corte angular;
- **as etiquetas de tecnologia**, com a forma do tema, e não `999px`;
- **os painéis de habilidade**, com o recorte e a moldura do tema;
- **os botões de acção** e **os links de contacto**, com a forma e a
  angulação do tema;
- **o estado vazio**, alinhado com a tipografia do tema.

### 4.5 A barra inferior

A barra inferior do ecrã estreito tem de continuar a funcionar: 44px de
alvo de toque, sem overflow horizontal, e sem cobrir o conteúdo. A forma
muda com o tema; **a estrutura e as garantias não**.

## 5. Requisitos

### 5.1 Funcionais

- O tema Game aplica a paleta medida na change 016, sem alteração.
- O menu lateral do Game reproduz a estrutura da referência.
- Todos os elementos da página mudam de forma com o tema.
- A largura da barra lateral é lida de um token, nos dois sítios.
- O tema Comum é **pixel a pixel** igual ao actual.

### 5.2 Não funcionais

- Nenhuma cor fixa nova fora dos ficheiros de token.
- O contraste continua a cumprir WCAG 2.2 AA, com os valores medidos na
  change 016.
- O `aria-current="page"`, a ordem de tabulação e os alvos de toque de
  44px mantêm-se.
- A estrutura semântica de todas as páginas é idêntica entre temas.
- Nenhuma alteração a `src/content/`, `src/data/`, às rotas ou ao router.
- O `prefers-reduced-motion` continua a ser respeitado.

## 6. Critérios de aceitação

- `--sidebar-width` existe, e é lido nos dois sítios que hoje escrevem
  `300px`.
- O tema Game declara a sua largura, e o layout desktop fica alinhado, sem
  sobreposição nem espaço morto.
- As quatro famílias de tokens novas existem, com valor por omissão igual
  ao valor actual.
- O menu do Game tem os painéis angulares, o ícone quadrado e a faixa
  angular no activo.
- Os cartões, títulos, etiquetas, painéis, botões e links de contacto têm
  forma própria no Game, diferente da do Comum.
- O tema Comum não muda de aspecto, verificado por comparação visual.
- A estrutura semântica é idêntica nos dois temas, verificada no DOM.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e`
  passam.

## 7. Riscos e mitigação

- **Risco: o menu redesenhado quebra a navegação por teclado.** Mitigação:
  a estrutura semântica não muda, e os testes E2E existentes de ordem de
  tabulação, `aria-current` e alvos de toque têm de continuar a passar sem
  alteração. A alteração visual é CSS.
- **Risco: a barra mais larga come o conteúdo.** Mitigação: a largura é um
  token lido nos dois sítios, e a medição no browser confirma o alinhamento
  nos três viewports.
- **Risco: as formas angulares cortam o contorno de foco.** Já aconteceu na
  change 016, e resolve-se com `clip-path: none` no `:focus-visible`. O
  mesmo mecanismo é aplicado a todos os elementos com recorte.
- **Risco: a teia de regras por tema cresce.** Mitigação: é precisamente o
  que a alargamento do mecanismo evita. A regra é: **se um tema precisa de
  uma excepção, falta um token.**
- **Risco: a forma deixa de ser legível.** Mitigação: a verificação visual
  mede o contraste no pior pixel, como na change 016.

## 8. Decisões confirmadas

- **É uma change nova**, e não uma alteração da change 016, que está
  completa e verificada.
- **A change faz o Game, em profundidade**, e deixa o mecanismo pronto para
  os outros temas, que vêm em tasks próprias.
- **O menu do Game reproduz a referência**, e não apenas a inspira.
- **O conteúdo, a acessibilidade e o tema Comum mantêm-se.** Só a
  apresentação muda.
- **Cada tema será uma coisa única.** Esta change entrega o Game como
  demonstração de que o mecanismo o permite.

## 9. Aprovação

Esta proposta depende de aprovação humana antes do início da implementação.
A aprovação é registada pelo utilizador, alterando `Status` para `APPROVED`.

Aprovada pelo utilizador em 2026-11-30, com o objectivo de redesenhar o tema
Game por inteiro segundo a referência, alargar o mecanismo de temas para
descrever forma, disposição, tipografia e textura, e manter o conteúdo, a
acessibilidade e o tema Comum intactos.
