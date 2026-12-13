# Change 020 — Nova identidade visual e design system

- Status: APPROVED
- Tipo: Nova funcionalidade
- Prioridade: Alta
- Data: 2026-12-04
- Relacionadas: `001-portfolio-mvp`, `018-redesenhar-o-tema-game-por-inteiro`, `019-retirar-o-selector-de-tema`

## 1. Objetivo

Substituir a identidade visual actual pela direcção definida nas duas
referências enviadas pelo utilizador, e formalizar essa direcção num design
system documentado e verificável.

Ao final da change:

- o tema por omissão usa o fundo `#202020`, o destaque lima e a tipografia
  New Amsterdam com Barlow;
- a aplicação tem uma barra superior com três páginas exclusivas e uma
  navegação lateral por âncoras na landing page;
- as linhas decorativas derivam lentamente e as estrelas cintilam, com
  alternativa estática para `prefers-reduced-motion`;
- existe uma página `/design-system` que mostra os tokens, a tipografia e as
  primitivas;
- o design system está descrito em `design.md`, com medições, componentes,
  estados e a proposta responsiva.

A implementação é feita por tarefas próprias. Esta proposta e o `design.md`
não alteram código.

## 2. Problema

A identidade actual — fundo grafite, destaque laranja, barra lateral com seis
rotas e tipografia Manrope/Nunito Sans — já não representa a direcção que o
utilizador quer mostrar. As duas referências enviadas definem outra linguagem:
fundo `#202020`, destaque lima, títulos altos em New Amsterdam, navegação
superior curta e navegação lateral por secções.

O repositório não tem um design system formal. As cores, a tipografia e as
formas estão dispersas por tokens, temas e CSS Modules, sem uma página que
mostre os componentes nem uma regra escrita para os estados. Sem essa camada,
cada página nova volta a decidir cores, espaçamentos e estados de forma
independente.

A referência cobre a landing e a secção de projectos. As páginas de Contato,
Sobre e o catálogo não têm referência própria; foram autorizadas como extensão
da mesma linguagem, sujeitas a aceite.

## 3. Escopo

### 3.1 Incluído

- **Tokens semânticos novos**: cor, tipografia, espaço, forma, movimento e
  camadas, com os valores medidos nas referências.
- **Substituição do tema Comum** pelos novos valores. O identificador
  `comum` mantém-se, para não partir o `data-theme` nem o script de arranque.
- **Tipografia**: New Amsterdam para títulos e navegação; Barlow para
  subtítulos, descrições e interface.
- **Barra superior** com `INÍCIO`, `CONTATO` e `SOBRE MIM`, e o bloco de
  identidade com o estado `Online`.
- **Navegação lateral por âncoras** na landing: `INÍCIO`, `PROJETOS`,
  `JOGOS`, `ARTIGOS`, `EXPERIMENTOS`.
- **Landing page** com secções de altura de ecrã, incluindo o hero, a lista de
  habilidades e a secção de projectos.
- **Primitivas de conteúdo**: título de secção, botão, etiqueta, cartão, selo
  quadrado e estado vazio.
- **Movimento**: linhas à deriva e campo de estrelas de quatro pontas, com
  alternativa estática.
- **Página `/design-system`**, com tokens, tipografia, primitivas, estados e
  movimento.
- **Páginas de Contato e Sobre**, como extensões da linguagem para aceite.
- **Proposta responsiva** documentada, para aceite.
- **Actualização de `docs/projeto.md`** para reflectir a nova direcção.

### 3.2 Fora do escopo

- **O tema Game.** Nenhum token, textura, forma ou pictograma do Game é
  alterado. O Game continua no repositório, sem selector, como ficou na change
  019.
- **A ilustração do hero.** O SVG é fornecido pelo utilizador. A change prepara
  o encaixe e o texto alternativo, não desenha a ilustração.
- **Conteúdo real novo.** Não se inventam projectos, artigos, jogos,
  experimentos, experiências ou qualificações. Usa-se o conteúdo já existente
  em `src/content/`.
- **Publicação e alojamento.** Ficam na change própria.
- **Formulário de contacto.** A aplicação continua estática.
- **Selector de tema.** Continua retirado.

## 4. Comportamento proposto

### 4.1 Navegação

A barra superior tem três páginas exclusivas:

- `INÍCIO` → `/`
- `CONTATO` → `/contato`
- `SOBRE MIM` → `/sobre-mim`

A navegação lateral navega por âncoras dentro da landing page:

- `INÍCIO` → `#inicio`
- `PROJETOS` → `#projetos`
- `JOGOS` → `#jogos`
- `ARTIGOS` → `#artigos`
- `EXPERIMENTOS` → `#experimentos`

As rotas antigas `/projetos`, `/jogos`, `/artigos` e `/experimentos` passam a
redireccionar para a âncora correspondente da landing page.

### 4.2 Landing page

Cada secção ocupa pelo menos a altura do ecrã e tem uma composição própria. A
secção inicial apresenta a ilustração sem moldura, a identidade e a lista de
habilidades, e encosta ao topo da página com margem mínima. A secção de
projectos segue a referência enviada: título a 48 px,
bloco de imagem com 756 × 492 px e selo quadrado de 148 × 148 px com contorno
lima.

A lista lateral de habilidades usa os nomes reais de `src/content/skills.ts`.
A referência repete o mesmo rótulo em todas as linhas; a implementação usa um
nome por linha, sem níveis de proficiência.

### 4.3 Movimento

As linhas decorativas deslocam-se lentamente, em ciclos longos, sem saltos e
sem capturar a interacção. As estrelas de quatro pontas cintilam com brilho
suave e deslocação mínima.

Com `prefers-reduced-motion: reduce`, as linhas e as estrelas ficam estáticas,
e não há deslocação automática da página.

### 4.4 Design system

`/design-system` mostra, com os próprios componentes da aplicação:

- paleta e contrastes medidos;
- escala tipográfica e regras de uso das duas famílias;
- espaçamento, grelha e breakpoints;
- primitivas com os estados `default`, `hover`, `focus`, `active` e
  `disabled`;
- movimento, com uma amostra e a alternativa estática;
- notas de acessibilidade.

A página não é um tema à parte: consome os mesmos tokens e os mesmos
componentes.

## 5. Requisitos

### 5.1 Funcionais

- A barra superior navega para `/`, `/contato` e `/sobre-mim`.
- A navegação lateral navega por âncoras e marca a secção visível.
- As rotas antigas redireccionam para as âncoras, sem 404.
- A landing apresenta as cinco secções e a lista real de habilidades.
- A secção de projectos reproduz a composição da referência.
- `/design-system` mostra tokens, tipografia, primitivas e movimento.
- As páginas de Contato e Sobre usam a mesma linguagem e o conteúdo existente.

### 5.2 Não funcionais

- **WCAG 2.2 AA** no texto, no foco, no teclado e nos alvos de toque.
- **Contraste mínimo de 4.5:1** para texto normal, medido sobre o fundo.
- **`prefers-reduced-motion`** respeitado em todas as animações.
- **Sem cores fixas nos componentes**: tudo passa por tokens semânticos.
- **Sem dependências novas** para o movimento; CSS e SVG chegam.
- **Sem deslocamento de layout** causado pelas fontes ou pelas camadas
  decorativas.
- **TypeScript estrito** e CSS Modules, como no resto do projecto.
- **O tema Game não é alterado** nem removido.

## 6. Critérios de aceitação

- `design.md` descreve tokens, tipografia, layout, primitivas, movimento,
  responsivo, acessibilidade e catálogo, com os valores medidos.
- As duas referências estão citadas no documento, com as medições que as
  sustentam.
- A proposta responsiva está explícita e é sujeita a aceite.
- As páginas sem referência (Contato, Sobre, catálogo) estão descritas como
  extensões, e não como reproduções.
- Cada fatia de implementação tem uma tarefa `PENDING`, com ficheiros,
  entregáveis, testes e aceitação.
- Nenhum ficheiro de `src/` é alterado nesta fase.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e`
  passam depois de a implementação estar concluída.

## 7. Riscos e mitigação

- **Risco: a identidade nova ficar a meio caminho entre a antiga e a nova.**
  Mitigação: o tema Comum é substituído por inteiro; nenhum valor laranja
  permanece activo, e o catálogo mostra os tokens em uso.
- **Risco: o tema Game partir.** Mitigação: o Game não é tocado; os seus
  tokens e as suas fontes continuam declarados, e os testes do Game continuam
  a passar.
- **Risco: New Amsterdam não servir para texto corrido.** Mitigação: a família
  só é usada em títulos e navegação; o corpo e as descrições usam Barlow.
- **Risco: Nova Amsterdam ter apenas o peso 400.** Mitigação: não se usa
  `font-weight` sintético; a hierarquia faz-se por tamanho, caixa e
  espaçamento.
- **Risco: o movimento prejudicar a leitura ou o desempenho.** Mitigação:
  camadas decorativas com `aria-hidden`, `pointer-events: none`, pausa fora do
  ecrã e alternativa estática.
- **Risco: a lista de habilidades repetir o rótulo da referência.** Mitigação:
  a referência é um mockup; a implementação usa os nomes reais de
  `src/content/skills.ts`, como confirmado pelo utilizador.
- **Risco: a página de projectos não ter texto na referência.** Mitigação: a
  composição textual fica marcada como extensão para aceite, e não como
  reprodução.
- **Risco: as rotas antigas perderem favoritos.** Mitigação: redireccionamento
  para as âncoras, sem 404.

## 8. Decisões confirmadas

- **Fidelidade à referência**: não se acrescenta nada visual que não esteja nas
  referências, salvo as extensões de Contato, Sobre e catálogo, sujeitas a
  aceite.
- **Tipografia**: New Amsterdam como primária; Barlow como secundária, para
  subtítulos e descrições.
- **Navegação**: três páginas exclusivas na barra superior; âncoras na landing
  para a navegação lateral.
- **Idioma**: interface em pt-BR; `HOME`, `CONTACTS` e `ABOUT ME` passam a
  `INÍCIO`, `CONTATO` e `SOBRE MIM`.
- **Tema**: o novo visual substitui o tema Comum; o Game fica intacto.
- **Catálogo**: rota `/design-system`.
- **Habilidades**: a lista usa as habilidades reais já presentes no projecto.
- **Movimento**: linhas lentas e fluidas; estrelas com cintilação realista.
- **Responsivo**: a proposta é apresentada para aceite, porque a referência só
  cobre desktop.
- **Ilustração**: fornecida pelo utilizador em SVG, quando a tarefa do hero
  for executada.

## 9. Aprovação

Esta proposta depende de aprovação humana antes do início da implementação.

Estado actual: aguarda o aceite do utilizador para o `design.md` e para a
proposta responsiva.
