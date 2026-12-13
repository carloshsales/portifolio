# Portfolio — Documentação Geral do Projeto

**Documento:** visão geral, requisitos, decisões e histórico
**Projeto:** portfólio pessoal
**Repositório:** `carloshsales/portifolio`
**Diretório local:** `C:\workspace\projects\portfolio`
**Idioma da interface, do conteúdo, dos comentários e da documentação:**
português do Brasil (pt-BR)
**Estado:** em desenvolvimento
**Objetivo prioritário:** concluir o MVP do portfólio

> Este documento é a **referência de projeto** e não uma especificação. Descreve o
> que o portfólio é, o que ele deve conter e como o trabalho é conduzido.
>
> As especificações executáveis vivem em `specs/changes/`, e o formato do
> processo está definido em [`rawspec-v2.md`](rawspec-v2.md). O histórico
> append-only de decisões está em [`history.md`](history.md), e as decisões
> estruturais em [`decisions/`](decisions/).
>
> Este documento reflecte sempre o **estado verificado no repositório**. Quando
> divergir dele, o repositório é a fonte de verdade e este documento está
> desatualizado.

---

## 1. Visão do projeto

### 1.1 Objetivo

Desenvolver um portfólio profissional para apresentar competências técnicas,
conhecimentos, projetos pessoais e experimentos de desenvolvimento.

O portfólio deve demonstrar não apenas conhecimentos de programação, mas também
capacidade de:

- desenvolver aplicações com boas práticas;
- projetar soluções e arquiteturas;
- aplicar princípios de segurança;
- trabalhar com qualidade de código e testes;
- utilizar ferramentas modernas de desenvolvimento;
- utilizar inteligência artificial como ferramenta de apoio à engenharia de software;
- organizar e executar projetos de maneira estruturada.

O projeto também funciona como uma demonstração prática das habilidades técnicas
do desenvolvedor.

### 1.2 Público-alvo

- recrutadores;
- empresas de tecnologia;
- desenvolvedores;
- profissionais da área de tecnologia;
- pessoas interessadas nos projetos apresentados.

### 1.3 Direcionamento

O resultado deve transmitir profissionalismo, domínio técnico, organização e
personalidade.

Não deve parecer um site genérico de desenvolvedor. Os efeitos visuais são
permitidos, desde que não comprometam a legibilidade. A regra é **medida**, e
não um juízo subjectivo: uma textura de fundo é aceite quando o texto do resumo
mantém o contraste mínimo de 4.5:1 no pior pixel que fica sob ele, com todas as
camadas compostas.

Esta regra foi revista pela change 016. Deixou de impedir que um tema declare
uma identidade mais forte, e passou a exigir medição de legibilidade, em vez de
um limite arbitrário de opacidade. Por isso o tema Game tem texturas mais
presentes do que tinha na TASK-016, e o tema Comum não muda.

A identidade deve ser moderna, minimalista e visualmente marcante.

### 1.4 Idioma

A **interface e o conteúdo** do portfólio estão em **português brasileiro**
(pt-BR). Aplica-se a títulos, rótulos, textos de secção, mensagens de estado
vazio e descrições de conteúdo.

Os **comentários e a documentação do código-fonte** também seguem o português
do Brasil (pt-BR).

> Os dois registos coexistiram durante o desenvolvimento inicial, com texto
> visível misturado ("Contacto", "Onde me podes encontrar" e "Contato" na mesma
> aplicação). O texto visível foi uniformizado em pt-BR.

---

## 2. Escopo do produto

### 2.1 Estrutura principal

O portfólio é uma aplicação multi-página, com navegação lateral e rotas
próprias por secção.

**Menu implementado, com seis secções:**

1. Início
2. Projetos
3. Contato
4. Jogos
5. Artigos
6. Experimentos

Cada secção tem uma URL própria, sem âncora: `/`, `/projetos`, `/contato`,
`/jogos`, `/artigos` e `/experimentos`. A navegação é feita pelo clique no item
de menu, e cada página tem a sua própria barra de rolagem vertical. O link da
secção actual está marcado com `aria-current="page"`.

As habilidades e tecnologias são apresentadas como um bloco dentro da secção
**Início**, que apresenta também a identidade, o resumo profissional e a
fotografia. As habilidades **não** têm secção própria no menu, nem rota
própria.

**Secções implementadas, com conteúdo por preencher:**

| Secção | Estado | Conteúdo previsto |
|---|---|---|
| Jogos | por construir | projetos de desenvolvimento de jogos, protótipos e jogos durante o aprendizado |
| Artigos | por construir | conhecimentos, experiências técnicas e conteúdos sobre desenvolvimento de software |
| Experimentos | por construir | protótipos, testes de tecnologias, provas de conceito, pequenas aplicações, estudos técnicos e experimentos com IA |

Estas três secções já têm rota e são navegáveis, mas ainda não têm conteúdo
real. A construção do conteúdo exige tarefas próprias na change
`001-portfolio-mvp`, com respeito pelo grafo de dependências.

### 2.2 Conteúdo de cada secção

#### Início

Apresentação pessoal e profissional. Contém:

- apresentação resumida;
- ilustração sem moldura;
- chamadas para a ação que direcionam para as secções existentes;
- o bloco de habilidades.

As chamadas para a ação só aparecem quando existe conteúdo correspondente.

A tela inicial não mostra título nem subtítulo, e o logo foi retirado. A
identidade é o conteúdo: a ilustração, o resumo e as ações de entrada. O
`h1` da página continua a ser o nome do perfil, escondido da vista mas
presente na árvore de acessibilidade, para que a regra de um `h1` por
página se mantenha.

O fundo decorativo — as ondas horizontais e as estrelas de quatro pontas —
vive numa camada fixa de ecrã inteiro, montada pelo layout raiz e só na
landing. Por estar fora da área de conteúdo que rola, acompanha o scroll em
vez de ser arrastado com a secção, e chega aos limites do ecrã e não aos
limites da coluna de conteúdo. As linhas atravessam o ecrã de ponta a
ponta, e o menu lateral e a barra superior não têm fundo próprio: a textura
do tema e o desenho do fundo passam por baixo deles.

#### Projetos

Apresentação de projetos de desenvolvimento. Cada projeto pode apresentar:

- nome;
- descrição;
- objetivo;
- tecnologias utilizadas;
- principais funcionalidades;
- imagens ou capturas de ecrã;
- repositório;
- demonstração, quando disponível.

#### Habilidades

Linguagens, frameworks, ferramentas e competências, agrupadas por categoria. O
bloco vive dentro da secção **Início** e não tem item de menu próprio.

#### Contato

Área destinada a facilitar o contacto profissional. Os canais de contacto são
definidos com informações verdadeiras, sem inventar endereços ou perfis.

### 2.3 Restrições de conteúdo

A apresentação de experiências profissionais e de empresas onde o desenvolvedor
trabalhou foi removida completamente do âmbito.

O foco permanece em:

- competências;
- conhecimentos técnicos;
- projetos;
- tecnologias;
- experimentos;
- capacidade de desenvolvimento.

Não inventar experiências profissionais, empresas, qualificações, projetos ou
resultados.

---

## 3. Identidade visual

### 3.1 Direção aprovada

A identidade visual implementada é a definida na change
`020-design-system`. A fonte de verdade dos tokens é
[`specs/changes/020-design-system/design.md`](../specs/changes/020-design-system/design.md);
esta secção resume a direção e o que está implementado no código.

A linguagem combina:

- fundo grafite `#202020` como palco, com superfícies escuras e bordas
  discretas;
- destaque lima — `#b2e204` no uso normal e `#c8ff01` no hover, nas
  estrelas e no brilho;
- tipografia New Amsterdam nos títulos e na navegação, e Barlow no corpo,
  nas descrições e na interface;
- superfícies sem raio, com réguas de 1 px e 2 px, sem sombras nem relevo;
- barra superior fixa com três páginas — Início, Contato e Sobre mim;
- navegação lateral por âncoras na landing page;
- ondas horizontais e estrelas de quatro pontas como movimento de fundo, com
  alternativa estática para `prefers-reduced-motion`.

O resultado é profissional, moderno e com personalidade, sem voltar ao
glassmorphism nem ao destaque laranja da identidade anterior.

### 3.2 Paleta de cores

| Papel | Token | Valor |
|---|---|---|
| Fundo principal | `--color-bg` | `#202020` |
| Superfície | `--color-surface` | `#292929` |
| Superfície elevada | `--color-surface-raised` | `#323232` |
| Borda | `--color-border` | `#3c3c3c` |
| Divisória | `--color-line` | `#575757` |
| Divisória forte | `--color-line-strong` | `#737373` |
| Texto principal | `--color-text` | `#ffffff` |
| Texto secundário | `--color-text-muted` | `#c7c7c7` |
| Texto terciário | `--color-text-subtle` | `#8f8f8f` |
| Destaque | `--color-accent` | `#b2e204` |
| Hover, estrelas e brilho | `--color-accent-bright` | `#c8ff01` |
| Lima esmaecido | `--color-accent-muted` | `#748f10` |
| Fundo tênue com lima | `--color-accent-soft` | `#32381c` |
| Texto sobre lima | `--color-on-accent` | `#202020` |
| Profundidade | `--color-ink` | `#141414` |
| Média vazia | `--color-media-placeholder` | `#d9d9d9` |
| Estado online | `--color-online` | `#b2e204` |
| Estrela | `--color-star` | `#c8ff01` |

Os valores vivem em `src/styles/themes/comum.css`; a estrutura comum está em
`src/styles/tokens.css`. O identificador do tema continua `comum`, para não
partir o `data-theme` nem o script de arranque. O `design.md` é a fonte de
verdade dos tokens e das transparências derivadas do lima.

### 3.2.1 Temas

A paleta acima é a do tema **Comum**, que é o tema por omissão. Cada tema
define a sua paleta num bloco próprio, em `src/styles/themes/`.

O tema activo é escolhido pelo atributo `data-theme` no elemento `<html>`.

| Tema | Estado |
|---|---|
| Comum | Implementado, e o único activo |
| Game | Implementado e redesenhado pela change `018` |
| Quadrinhos HQ | Anunciado, por implementar |
| Vaporwave | Anunciado, por implementar |
| Blueprint | Anunciado, por implementar |

**O selector de tema está temporariamente indisponível.** O botão que o
abria foi retirado da barra lateral, e o tema Comum passou a ser o único
tema activo. A aplicação aplica `data-theme="comum"` antes da primeira
pintura, e ignora qualquer valor guardado no `localStorage` sob a chave
`portfolio-theme`.

**Nada foi excluído.** O componente `ThemeSwitcher`, a lista de temas em
`src/components/themes.ts` e o bloco do tema Game em
`src/styles/themes/game.css` continuam no repositório, e o Game continua
correcto. O que se retirou foi o acesso, não o tema: repôr o selector é
reintroduzir o componente no cabeçalho (o import e o elemento) e uma leitura
do `localStorage` no script de `index.html`.

**O Game foi redesenhado pela change
`018-redesenhar-o-tema-game-por-inteiro`.** A identidade actual reproduz o
menu de pausa de *Yakuza: Like a Dragon* em paleta, forma e tipografia. O Game
continua intacto no repositório: os seus tokens vivem em
`src/styles/themes/game.css`, e nenhum valor do Game é reutilizado no tema
Comum, nem o contrário.

**Um tema por implementar não é clicável.** Quando o selector voltar,
aparece no menu desativado, e só passa a ser implementado na sua
própria task.

**A paleta de cada tema é definida por tokens semânticos**, e não por
cores fixas nos componentes. Os componentes consomem `--color-accent`,
`--color-surface` e os restantes, e por isso a troca de tema é uma
mudança de tokens.

**Um tema não é só uma paleta.** Para que cada tema possa ser uma coisa
única, e não uma variação de cor da mesma interface, o mecanismo descreve
quatro famílias, e não só a cor:

| Família | Tokens | O que permite |
|---|---|---|
| Superfície | `--surface-radius`, `--surface-border`, `--surface-shadow`, `--chip-radius`, `--button-radius`, `--panel-radius` | Cartões, etiquetas e botões com forma própria |
| Forma | `--nav-shape`, `--card-shape`, `--panel-shape`, `--chip-shape` | Recortes angulares por elemento |
| Disposição | `--layout-sidenav-width`, `--card-gap`, `--panel-padding` | Menus e grelhas com outras proporções |
| Tipografia | `--tracking-wide`, `--tracking-label` | Cada tema com a sua voz |

Os valores por omissão são os valores actuais, e vivem em
`src/styles/globals.css`, em `:where(:root)`, com especificidade zero. O
bloco de cada tema ganha sem `!important` e sem depender da ordem de
importação.

**A regra do mecanismo:** se um tema precisa de uma excepção, falta um
token. As regras condicionais `[data-theme='...']` são para o que não
cabe num token, e não para a forma.

**O tema Game** reproduz a referência que lhe deu origem, o menu de pausa de
*Yakuza: Like a Dragon*. A paleta foi medida nos pixels dessa imagem, de
1672 × 941 px, e não descrita de memória. A razão de contraste de cada par é
calculada com a fórmula WCAG 2.x sobre os valores de `src/styles/themes/game.css`:

| Papel | Token | Valor | Razão de contraste |
|---|---|---|---|
| Fundo principal | `--color-bg` | `#060505` | — |
| Superfície | `--color-surface` | `#0d0d0d` | — |
| Destaque principal | `--color-accent` | `#df9a02` | 8.49:1 sobre o fundo |
| Destaque secundário | `--color-accent-muted` | `#864e03` | decoração (pinceladas) |
| Texto principal | `--color-text` | `#e5e5e5` | 16.16:1 sobre o fundo |
| Texto secundário | `--color-text-muted` | `#b8b8b8` | 10.26:1 sobre o fundo |
| Vermelho decorativo | `--color-danger` | `#702d25` | 2.03:1 — só decoração |
| Vermelho de interface | `--color-danger-strong` | `#a83a34` | 3.22:1 — elemento de interface |
| Texto sobre o destaque | `--color-on-accent` | `#060505` | 8.49:1 sobre `#df9a02` |

São dois dourados distintos. O destaque (`#df9a02`) é o do item activo, e o
secundário (`#864e03`) é o das pinceladas.

O item activo da navegação é um bloco dourado, com o texto e o ícone pretos. O
recorte angular vem do token `--nav-shape`. A navegação e os títulos usam a
Barlow Condensed (`--font-nav` e `--font-heading`), em versalete: peso 500 no
item activo e 300 nos inactivos.

As texturas têm a opacidade escolhida pela medição no pior pixel, com as
camadas compostas:

- o fundo tem granulação a 0.24 e duas faixas diagonais, a 0.02 e 0.035. O
  texto do resumo (`#b8b8b8`) dá 5.20:1;
- a barra lateral tem a pincelada dourada do canto superior esquerdo a 0.35,
  com granulação a 0.16 e faixas a 0.02. O logótipo dá 3.79:1, e o texto
  secundário 4.58:1.

Cada camada de fundo tem o seu tamanho e a sua repetição. Os longhands
`background-repeat`, `background-size` e `background-attachment` repetem a
lista quando têm menos valores do que camadas, e uma camada a menos faz a
outra herdar o tamanho da granulação.

**A forma do tema Game** vem dos tokens, e não de regras condicionais:

- as superfícies não têm raio (`--surface-radius: 0`), e os cartões, painéis
  e etiquetas têm o corte angular de `--card-shape`, `--panel-shape` e
  `--chip-shape`;
- a barra lateral do Game mantém as medidas próprias da change `018`,
  diferentes das 240 px do tema Comum, porque os itens são painéis com altura;
- a navegação usa o espaçamento de `--tracking-wide`, e as etiquetas o de
  `--tracking-label`.

No menu lateral, cada item é um painel com o ícone num quadrado à esquerda.
O item activo é o bloco dourado, com o texto preto e o ícone recortado
dourado sobre um quadrado preto, como na referência. A marca tem a linha
horizontal que atravessa a barra, e a linha é um pseudo-elemento, para não
acrescentar um elemento ao DOM da barra lateral.

> O vermelho decorativo do tema Game dá 2.03:1 sobre o fundo principal, e por
> isso só é usado em decoração. Quando precisa de ser lido como elemento de
> interface, usa-se o `--color-danger-strong`, que dá 3.22:1.

### 3.3 Tipografia

A tipografia da identidade Comum vive nos tokens `--font-display`,
`--font-body` e `--font-mono`, em `src/styles/themes/comum.css`.

| Uso | Família | Peso |
|---|---|---|
| Títulos e navegação | New Amsterdam | 400 |
| Textos, descrições e interface | Barlow | 400, 500 e 600 |
| Informações técnicas e códigos | Monoespacial do sistema (`ui-monospace`, `Cascadia Code`, `Courier New`) | 400 |

A New Amsterdam tem um único peso (400). A hierarquia faz-se por tamanho,
caixa alta e `letter-spacing`, e não por `font-weight` sintético. A Barlow
carrega os pesos 400, 500 e 600, sem itálico.

As fontes são carregadas do Google Fonts com `preconnect` e `display=swap`.
As famílias são declaradas em cada tema, e não em `tokens.css`.

O tema Game mantém as suas próprias famílias — Knewave na marca e Barlow
Condensed nos títulos e na navegação, com Nunito Sans no corpo —, declaradas
em `src/styles/themes/game.css`, e continua intacto.

### 3.4 Componentes e efeitos visuais

A interface usa a `SiteHeader` fixa, a `TopNav` com três páginas, a `SideNav`
com as cinco âncoras e as primitivas `Button`, `Chip`, `Card`, `MediaFrame`,
`BadgeSquare`, `EmptyState`, `SkillRail` e `ProjectShowcase`. O catálogo de
`/design-system` mostra os tokens, a tipografia, as primitivas e o movimento.

Diretrizes da linguagem:

- barra superior fixa com as páginas Início, Contato e Sobre mim;
- navegação lateral fixa por âncoras na landing (`#inicio`, `#projetos`,
  `#jogos`, `#artigos` e `#experimentos`);
- ilustração do herói sem moldura, encostada ao topo da página;
- superfícies sem raio e sem sombra, com réguas de 1 px e 2 px;
- ondas horizontais e estrelas de quatro pontas como fundo decorativo fixo,
  que acompanha o scroll e atravessa o ecrã inteiro;
- movimento apenas em `transform` e `opacity`, pausado fora do ecrã;
- estado activo com cor e régua, nunca só cor;
- transições curtas e consistentes.

### 3.5 Responsividade

A decisão responsiva registada na secção 11 de `design.md`, aceite com a
change `020-design-system`, define quatro intervalos. O código implementa-os
assim:

| Nome | Intervalo | Comportamento |
|---|---|---|
| Desktop | ≥ 1200 px | Navegação lateral fixa de 240 px; margem de 72 px; o conteúdo começa depois da largura da lateral. |
| Compacto | 1024–1199 px | A navegação lateral passa a faixa horizontal com scroll; margem de 72 px. |
| Tablet | 768–1023 px | Coluna única; margem de 24 px; o hero empilha ilustração, conteúdo e habilidades. |
| Mobile | < 768 px | A faixa de âncoras desaparece; margem de 20 px; a barra superior reduz o espaçamento e a fonte. |

O desenvolvimento é mobile-first. As media queries usam valores literais, e
não as custom properties dos breakpoints, porque essas não funcionam dentro de
`@media`.

### 3.6 Acessibilidade

Objetivo: WCAG 2.2 AA. Os contrastes foram medidos com a fórmula WCAG 2.x
sobre o fundo `#202020`:

| Par | Razão | Uso |
|---|---|---|
| `#ffffff` / `#202020` | 16.29:1 | texto principal |
| `#b2e204` / `#202020` | 10.68:1 | destaque e ligações |
| `#c8ff01` / `#202020` | 13.78:1 | hover e estrelas |
| `#c7c7c7` / `#202020` | 9.64:1 | texto secundário |
| `#8f8f8f` / `#202020` | 5.04:1 | texto terciário |

O lima nunca serve de fundo a texto claro: quando é fundo, o texto é
`--color-on-accent` (`#202020`), com 10.68:1.

Requisitos implementados:

- foco visível de 2 px, com deslocamento de 2 px;
- alvos de toque de 44 × 44 px;
- um único `h1` por página;
- `skip link` para `#conteudo`;
- `aria-current` na página e na secção activa;
- estado activo com régua de 2 px, não só cor;
- HTML semântico e estrutura correcta de títulos;
- `prefers-reduced-motion` desliga as linhas, as estrelas e o scroll suave;
- camadas decorativas com `aria-hidden` e `pointer-events: none`;
- ilustração com texto alternativo definido pelo autor.

---

## 4. Arquitetura e tecnologias

### 4.1 Stack aprovada

| Área | Tecnologia |
|---|---|
| Interface | React |
| Linguagem | TypeScript |
| Build | Vite |
| Estilização | CSS Modules |
| Testes | Vitest |
| Testes de componentes | Testing Library |
| Testes end-to-end | Playwright |
| Qualidade | ESLint |
| Formatação | Prettier |
| Hooks Git | Husky |
| Gerenciador de pacotes | pnpm |
| Integração contínua | GitHub Actions |

### 4.2 Versões registadas

Versões observadas durante a configuração inicial:

- React: `19.3.1`
- React DOM: `19.3.1`
- Vite: `8.3.8`
- TypeScript: `6.0.3`
- `@vitejs/plugin-react`: `6.3.0`

São versões registadas no histórico, e não uma garantia de que continuem a ser as
versões instaladas. Confirmar em `package.json`.

### 4.3 Princípios arquiteturais

- TypeScript Strict.
- Componentes reutilizáveis.
- Separação de responsabilidades.
- Estilização modular.
- Organização clara dos ficheiros.
- Código sustentável.
- Baixo acoplamento.
- Simplicidade adequada ao âmbito.
- Evitar abstrações desnecessárias.

### 4.4 Escopo de infraestrutura

Direção aprovada para o MVP:

- aplicação estática;
- dados versionados no repositório;
- deploy estático;
- sem backend para o MVP;
- sem base de dados para o MVP;
- sem painel administrativo para o MVP.

### 4.5 Nota sobre uma arquitetura anterior

Numa fase anterior foi discutida uma arquitetura com backend, painel
administrativo em `/admin`, um único utilizador registado, um único domínio,
acesso administrativo de qualquer lugar, sem cadastro público, sem restrição de
IP e sem MFA obrigatório inicialmente.

Essa arquitetura foi substituída pela proposta de portfólio estático, sem backend
nem painel administrativo, que foi aprovada.

A proposta de painel administrativo **não é requisito do MVP**. Requisitos de
autenticação, autorização, base de dados, gestão de utilizadores e proteção de
APIs pertenciam a essa discussão anterior e não são implementados
automaticamente no MVP estático.

Se o âmbito mudar futuramente, têm de ser especificados de novo.

---

## 5. Segurança e qualidade

O objetivo de demonstrar boas práticas de segurança foi explicitamente discutido
durante o planeamento.

A segurança é considerada no desenvolvimento, mesmo que o MVP não possua
backend.

### 5.1 Requisitos relevantes

- validação de dados;
- prevenção de vulnerabilidades no frontend;
- uso seguro de dependências;
- proteção de informações sensíveis;
- não expor tokens ou segredos no código;
- configuração segura de build e deploy;
- revisão de dependências;
- qualidade do código;
- testes automatizados;
- verificação de acessibilidade.

### 5.2 Segurança futura

Os requisitos de autenticação, autorização, base de dados, gestão de utilizadores
e proteção de APIs não são implementados automaticamente no MVP estático.

Caso o âmbito mude futuramente, deverão ser especificados novamente.

---

## 6. Ferramentas e ambiente de desenvolvimento

### 6.1 Ambiente registado

- sistema operativo: Windows;
- terminal: Git Bash;
- editor e agente de desenvolvimento: OpenCode;
- ferramentas de IA: Cursor e OpenCode;
- controlo de versão: Git;
- repositório remoto: GitHub;
- gerenciador de pacotes: pnpm.

Versões registadas:

- Node.js `v24.15.0`
- npm `12.2.0`
- pnpm `12.18.0`
- Git `2.54.0.windows.1`
- OpenCode `v2.2.0`

### 6.1.1 Servidor de desenvolvimento

O servidor de desenvolvimento é arrancado pelo **utilizador**, com `pnpm dev`.
Nenhum agente o corre por conta própria, conforme a ADR-012: um servidor deixado
a correr por um agente ocupa a porta 5173 e deixa um processo vivo no ambiente
do utilizador, sem que ele o tenha pedido.

A regra abrange também o `pnpm preview`. Quando a verificação visual é precisa,
o agente pede ao utilizador que arranque o servidor e descreve o que quer que
seja observado em cada rota.

O `pnpm test:e2e` não é afectado: ele corre o `pnpm build` e o Playwright, que
arranjam o seu próprio `dist/` e o seu próprio servidor de teste.

### 6.2 Inteligência artificial no desenvolvimento

O projeto utiliza IA para auxiliar:

- planeamento;
- análise de código;
- decomposição de tarefas;
- implementação;
- revisão;
- testes;
- identificação de problemas.

O objetivo é utilizar IA com controlo e validação humana, não delegar decisões
críticas sem revisão.

### 6.3 Orquestrador de agentes

O projecto usa um orquestrador de agentes próprio, definido como configuração
nativa do OpenCode: agentes, comandos e permissões declarados em ficheiros
versionados. Não há código próprio, plugins nem serviços adicionais. A
referência completa está em [`docs/orquestrador.md`](orquestrador.md) e a
decisão está registada na ADR-007. A ADR-010 registou a verificação executada
por agente, hoje substituída pela regra de que os comandos são do utilizador; a
nota de substituição na própria ADR e a entrada de 2026-12-06 do histórico
registam a inversão. A indicação da próxima task ao terminar cada tarefa está
registada na ADR-011. A integração no `main` apenas por merge de pull request
aceite, e o servidor de desenvolvimento arrancado pelo utilizador, estão
registadas na ADR-012.

**Nove agentes:**

| Agente | Papel |
|---|---|
| `orquestrador` | Coordena o pipeline e delega cada etapa ao agente adequado. |
| `explorador` | Mapeia o repositório e detecta divergências. |
| `analista-clareza` | Avalia a tarefa contra os dez critérios dos §8.5. |
| `implementador` | Escreve o código, restrito ao âmbito da tarefa. |
| `executor` | Prepara o pedido de `pnpm test` e `pnpm test:e2e` e confere a evidência que o utilizador devolve. Não executa nem escreve. |
| `revisor` | Revê o diff, com foco em correcção funcional. |
| `revisor-b` | Segunda opinião, com foco em acessibilidade, tipagem, performance e segurança. |
| `verificador` | Avalia a evidência de `pnpm test` e `pnpm test:e2e` devolvida pelo utilizador. Não executa shell. |
| `guardiao` | Prepara e pede ao utilizador o estado RawSpec, o histórico, o `commit-task` e a próxima task. |

**Pipeline de oito etapas:**

1. exploração;
2. clareza, com gate aos 90/100;
3. aprovação humana;
4. implementação;
5. verificação: o `executor` prepara o pedido de `pnpm test` e `pnpm test:e2e`, por esta ordem, o utilizador executa, e o `verificador` avalia a evidência;
6. revisão A (`revisor`);
7. revisão B (`revisor-b`), só depois de a revisão A (`revisor`) aprovar;
8. registo: o `guardiao` prepara o `verify` e o `commit-task`, que o utilizador executa; o `commit-task` roda `pnpm lint`, `pnpm typecheck`, `pnpm test` e `pnpm build`.

A revisão é sequencial: o `revisor-b` só é invocado depois de o `revisor`
aprovar. Uma reprovação volta à implementação; depois de nova implementação,
repetem-se apenas a verificação que falhou e os revisores que reprovaram. Quando
há contestação, o `guardiao` desempata, pedindo ao usuário a reprodução do
achado, que o `verificador` avalia.

**Routing de modelos.** Cada etapa tem um modelo atribuído, medido num
bake-off sobre a TASK-005 real. O routing medido custa **$0,0593 por tarefa**,
contra $0,65 das sessões manuais. Todos os modelos são do provider
`opencode-go`.

**Comandos:**

- `/orquestrar [TASK-ID]` — conduz o pipeline, com a verificação pedida ao
  utilizador pelo agente `executor` antes da revisão e do registo.
- `/clarity [TASK-ID]` — avalia a clareza de uma tarefa, sem tocar em
  ficheiros.

**Limites conhecidos.** As permissões de caminho do OpenCode não são uma
barreira de integridade: uma escrita fora das ferramentas do agente contorna a
negação de edição, e a delegação a subagentes contorna as negativas de `edit` e
`shell`. A garantia real de âmbito é um gate aplicado depois da acção e antes do
commit, que compara os ficheiros tocados com a secção `## Arquivos` da tarefa.

---

## 7. Controlo de versão e Git

### 7.1 Repositório

`git@github.com:carloshsales/portifolio.git`

Diretório local registado:

`C:\workspace\projects\portfolio`

### 7.2 Branches

A branch de trabalho deve ser verificada antes de qualquer operação.

Cada tarefa é executada em branch própria, com o formato
`task/NNN-NNN-slug`, conforme a ADR-005. O `main` recebe a integração por
merge.

### 7.3 Restrições

Cada tarefa é executada em branch própria, conforme a ADR-005. O `commit-task` é
executado pelo utilizador, e o commit e o push acontecem quando as cinco
condições se cumprem:

1. a tarefa está `COMPLETED` e `VERIFIED`, com a evidência de `pnpm test` e
   `pnpm test:e2e` aceite pelo verificador;
2. a pontuação de clareza é igual ou superior a 90/100;
3. `lint`, `typecheck`, `test` e `build` passam no `commit-task`, por esta ordem;
4. os hooks do Husky passam, sem `--no-verify`;
5. os ficheiros tocados estão dentro do âmbito declarado na secção
   `## Arquivos` da tarefa.

Se uma condição falhar antes do commit, não há commit nem push. Se o push falhar
depois do commit, o commit fica local. Em ambos os casos, o `guardiao` prepara o
registo da razão, que o utilizador executa.

**O `main` só recebe trabalho por merge de pull request aceite.** A integração
é um passo manual, feito depois da revisão humana e da CI verde, conforme a
ADR-012. Nenhum agente funde uma pull request, e nenhuma alteração é empurrada
directamente para o `main`. O `commit-task` abre o pull request e acaba aí: a
fusão pertence a quem revê.

Permanecem as seguintes restrições:

- não fundir pull requests nem empurrar directamente para o `main`;
- não trocar de branch automaticamente;
- não criar worktrees para tarefas comuns;
- não descartar alterações não commitadas;
- não utilizar `git add -A` indiscriminadamente;
- não usar `--no-verify` para contornar verificações;
- não reescrever o histórico;
- inspecionar o estado do Git antes de alterações relevantes.

### 7.4 Husky

Configuração atual:

- `pre-commit`: `lint-staged` (ESLint e Prettier nos ficheiros preparados);
- `pre-push`: `typecheck`, testes e build.

Estas configurações devem ser preservadas enquanto continuarem funcionais. Os
hooks são sempre executados e podem repetir as verificações do `commit-task`.

### 7.5 Isolamento do repositório

Todas as operações Git do helper RawSpec fixam `GIT_DIR` e `GIT_WORK_TREE` ao
diretório Git do repositório indicado, em vez de o descobrirem por ascensão de
diretórios. A função `resolveGitDir`, em `scripts/rawspec-v2.mjs`, resolve o
diretório Git tanto quando `.git` é um diretório como quando é um ficheiro
`gitdir:` de um worktree.

O risco é concreto. Num worktree, `.git` é um ficheiro com a forma
`gitdir: <caminho>`, e o Git segue esse ficheiro em vez de criar um repositório
novo: um `git init` num diretório com um `.git` ficheiro reinitializa o
repositório partilhado, e um `git init --separate-git-dir` move o `.git` real
para outro sítio. Como o hook `pre-push` executa a suíte de testes a partir do
worktree, uma suíte que não fixe o diretório Git escreve no repositório real.

A suíte de testes do helper usa o mesmo mecanismo: os repositórios temporários
são criados com um diretório Git isolado e todos os comandos Git correm com
`GIT_DIR` e `GIT_WORK_TREE` fixos ao repositório de teste.

---

## 8. Planeamento e gestão das especificações

### 8.1 Decisão de armazenamento

ADR-001: **RawSpec em ficheiros Markdown versionados com Git**.

Linear foi considerado para acompanhamento de User Stories, mantendo o Markdown e
o Git como fonte de verdade das especificações.

### 8.2 Estrutura atual

```text
specs/
  changes/
    NNN-slug/
      proposal.md
      design.md
      tasks/
        TASK-NNN.md
        archive/
          TASK-NNN.md
    archive/
      NNN-slug/
docs/
  projeto.md          # esta documentação
  rawspec-v2.md      # formato e comandos do processo
  history.md         # histórico append-only
  decisions/         # ADR
  deployment.md      # publicação
  conteudo-real.md   # inventário do conteúdo a fornecer
```

Diretórios como `planning-artifacts/`, `implementation-artifacts/` e
`_bmad-output/` pertenceram a uma abordagem anterior e **não** existem no
repositório atual.

### 8.3 Problemas identificados

Durante o desenvolvimento do processo de especificações surgiram problemas:

- worktrees criadas sem necessidade;
- comandos personalizados utilizados incorretamente;
- excesso de complexidade na gestão de tarefas;
- tempo excessivo dedicado à infraestrutura de planeamento;
- dificuldade em manter o foco na conclusão do MVP.

A abordagem foi revista e substituída pelo RawSpec v2.

### 8.4 Direção atual

O processo atual:

- trabalha em branch por tarefa, sem worktrees desnecessárias;
- não depende de comandos personalizados para a gestão;
- preserva funcionalidades e configurações úteis;
- mantém especificações estruturadas;
- tem uma tarefa por ficheiro;
- permite arquivamento individual;
- exige aprovação humana;
- prioriza a implementação do portfólio.

### 8.5 Regra dos 90% de clareza

Cada tarefa passa por uma avaliação objetiva antes de ser implementada.

**Dez critérios, com dez pontos cada:**

1. objetivo e resultado esperado;
2. contexto e problema;
3. delimitação do âmbito;
4. comportamento esperado;
5. critérios de aceitação verificáveis;
6. requisitos e restrições técnicas;
7. dependências;
8. ficheiros ou módulos envolvidos;
9. estratégia de testes e validação;
10. exclusões e riscos conhecidos.

**Pontuação mínima:** 90/100.

**Regras adicionais:**

- objetivo, âmbito e critérios de aceitação são obrigatórios;
- contradições ou decisões críticas em aberto bloqueiam a aprovação;
- critérios não aplicáveis precisam de justificação;
- a avaliação apresenta evidências;
- a pontuação não substitui a aprovação humana;
- nenhuma implementação começa sem aprovação explícita.

O checklist de clareza do formato v2, em `specs/templates/task.md`, tem **oito
itens** e é o que está em uso. Os dez critérios acima são o critério de
qualidade do planeamento, e não o checklist mecânico do ficheiro de tarefa.

### 8.6 Ciclo de vida em uso

O ciclo de vida implementado pelo RawSpec v2 tem **oito estados**:

```text
PENDING → IN PROGRESS → VERIFYING → COMPLETED → ARCHIVED
```

Falha de verificação: `VERIFYING` regressa a `IN PROGRESS` com
`Verificação: FAILED (data) — motivo`.

O arquivamento de uma tarefa exige `COMPLETED` + `VERIFIED`, ausência de plano de
ação por resolver e aprovação humana explícita. O arquivamento preserva
especificação, critérios, aprovação, histórico, evidências e resultado da
validação.

---

## 9. Histórico das changes do MVP

### 9.1 Change 001 — Portfolio MVP

Diretório: `specs/changes/001-portfolio-mvp/`

Documentos: `proposal.md` e `design.md`, ambos com estado `APPROVED`. As tarefas
estão em `tasks/TASK-NNN.md`, com uma tarefa por ficheiro.

**Estado real verificado no repositório, em `main`:**

| Tarefa | Título | Estado |
|---|---|---|
| TASK-001 | Inicializar aplicação | `ARCHIVED` |
| TASK-002 | Configurar qualidade e Git Hooks | `ARCHIVED` |
| TASK-003 | Configurar estilos globais | `ARCHIVED` |
| TASK-004 | Rever e corrigir a estrutura de navegação | `ARCHIVED` |
| TASK-005 | Implementar seção inicial | `ARCHIVED` |
| TASK-006 | Rever e completar a seção de projetos | `ARCHIVED` |
| TASK-007 | Rever e completar a seção de habilidades | `ARCHIVED` |
| TASK-008 | Rever e completar a seção de contato | `ARCHIVED` |
| TASK-009 | Preparar a canalização de conteúdo real do portfólio | `COMPLETED` |
| TASK-010 | Revisar responsividade e performance | `COMPLETED` |
| TASK-011 | Transformar o portfólio numa aplicação multi-página | `IN PROGRESS` |
| TASK-012 | Manter a publicação em espera | `PENDING` |
| TASK-013 | Diagnóstico-first: falha `lint-staged could not find any staged files` no commit-task de TASK-006 | `ARCHIVED` |
| TASK-014 | Alargar o conteúdo e construir as secções de Jogos, Artigos e Experimentos | `COMPLETED` |
| TASK-015 | Adicionar o botão de selecção de tema | `COMPLETED` |
| TASK-016 | Criar o tema Game | `COMPLETED` |

> **Nota sobre o estado das tarefas.** As tasks 001 a 008 e a 013 estão
> `ARCHIVED`, em `specs/changes/001-portfolio-mvp/tasks/archive/`. As tasks 009 e
> 010 estão `COMPLETED` e verificadas. A task 011 está em curso, e as tasks 012 e
> 014 estão `PENDING`, por dependerem da 011.

### 9.2 Change 002 — RawSpec Task Commands

Diretório: `specs/changes/archive/002-rawspec-task-commands/`

Objetivo original: implementar comandos personalizados `/startspec`,
`/continuespec` e `/arquivespec`, com scripts partilhados, controlo de
dependências, estados e arquivamento.

Os documentos foram revistos e aprovados, mas a abordagem foi posteriormente
identificada como geradora de complexidade operacional, e o processo foi
refatorado.

**Direção atual:** a implementação dos comandos personalizados não foi retomada.
Os documentos são preservados como histórico e reaproveitam-se apenas as
decisões úteis.

### 9.3 Change 003, 004 e 005

As changes `003-rawspec-v2`, `004-rawspec-branch-per-task` e
`005-refactor-portfolio-baseline` estão arquivadas em `specs/changes/archive/`.

### 9.4 Change 016 — Reformular o tema Game

Diretório: `specs/changes/016-reformular-o-tema-game/`

Documentos: `proposal.md`, com estado `APPROVED`. A tarefa está em
`tasks/TASK-001.md`.

Objetivo: reformular o tema Game a partir da referência *Yakuza: Like a Dragon*.
A paleta passa a ser a medida nos pixels da referência. O item activo passa a
ser um bloco dourado com texto preto. O recorte angular passa a ser o token
`--nav-shape`, e a navegação passa a usar a Barlow Condensed.

Esta reformulação é trabalho novo sobre a TASK-016 da change 001. A TASK-016 fica
intacta, com o estado `COMPLETED` e a verificação `VERIFIED`. A regra de efeitos
é revista na secção 1.3.

### 9.5 Change 019 — Retirar o selector de tema

Diretório: `specs/changes/019-retirar-o-selector-de-tema/`

Documentos: `proposal.md`, com estado `APPROVED`. A tarefa está em
`tasks/TASK-001.md`, com o estado `COMPLETED` e a verificação `VERIFIED`.

Objetivo: retirar o botão de selecção de tema da barra lateral, e deixar o
tema Comum como o único tema activo. A aplicação aplica `data-theme="comum"`
antes da primeira pintura, e ignora o valor guardado no `localStorage`.

**Nada é excluído.** O componente `ThemeSwitcher`, a lista de temas e o bloco
do tema Game continuam no repositório, e o Game continua correcto. Retira-se
o acesso, não o tema, e a operação é reversível.

O tema Game fica à espera de ser redesenhado: a implementação actual está
verificada em termos técnicos, mas o resultado não é o que se quer mostrar.

---

## 10. Organização do conteúdo e autenticidade

O portfólio deve representar fielmente as habilidades e os projetos existentes.

Não utilizar:

- experiências profissionais inventadas;
- empresas fictícias;
- projetos apresentados como concluídos quando ainda são protótipos;
- tecnologias declaradas como dominadas sem fundamento;
- resultados ou métricas inventados.

Projetos em desenvolvimento podem ser apresentados como protótipos, estudos ou
projetos em andamento, quando isso corresponder à realidade.

O conteúdo real vive em `src/content/` e é exposto ao código através de
`src/data/`. O inventário do que é preciso fornecer está em
[`conteudo-real.md`](conteudo-real.md).

---

## 11. Prioridades do projeto

A prioridade atual é finalizar o MVP.

1. Consolidar o processo de desenvolvimento sem burocracia excessiva.
2. Verificar e preservar a fundação técnica já implementada.
3. Preservar os estilos globais e os tokens.
4. Preservar a navegação lateral, agora por rotas.
5. Preservar as secções de início, projetos e contacto, e o bloco de
   habilidades dentro de início.
6. Preencher o conteúdo real das secções já implementadas. As habilidades
   estão preenchidas; falta o perfil, os projetos e a fotografia.
7. Construir as secções de jogos, artigos e experimentos, com conteúdo real.
8. Preservar a responsividade e a acessibilidade.
9. Preparar a publicação estática, com a decisão do destino de alojamento.

A ordem definitiva respeita as dependências técnicas identificadas no
projeto. O grafo effective está no ficheiro de cada tarefa, no campo
`Depende de`.

---

## 12. Princípios de trabalho

1. O desenvolvimento do portfólio é mais importante do que desenvolver
   ferramentas de gestão.
2. O planeamento deve reduzir retrabalho, não gerar burocracia.
3. Nenhuma implementação sem entendimento suficiente do requisito.
4. Cada tarefa deve ser objetiva, verificável e rastreável.
5. A regra dos 90% de clareza é obrigatória.
6. A aprovação humana é obrigatória.
7. O código existente deve ser inspecionado antes de ser alterado.
8. Os testes precisam de ser executados e as suas evidências registadas. No fluxo
   padrão, o `executor` prepara o pedido de `pnpm test` e `pnpm test:e2e`, o
   utilizador executa, e o verificador avalia a evidência.
9. O âmbito não deve crescer sem necessidade.
10. O utilizador mantém a decisão final sobre mudanças relevantes.
11. O commit e o push seguem a regra da ADR-005: o `commit-task`, executado pelo
    utilizador, corre `lint`, `typecheck`, `test` e `build` e só commita e faz
    push quando as cinco condições da secção 7.3 se cumprem.
12. Não criar worktrees desnecessárias.
13. O agente apresenta o resumo do trabalho antes de o executar e pergunta ao
    utilizador sempre que existam discrepâncias.
14. O `main` só recebe trabalho por merge de pull request aceite. Nenhum agente
    funde uma pull request, e nenhuma alteração é empurrada directamente para o
    `main` (ADR-012).
15. O servidor de desenvolvimento é arrancado pelo utilizador. Nenhum agente
    corre `pnpm dev` nem `pnpm preview` por conta própria (ADR-012).

---

## 13. Pontos a confirmar no repositório

Esta documentação reúne decisões e informação registada em conversas. Não
substitui uma inspeção atual do código.

Antes de continuar, verificar:

- branch atual;
- alterações não commitadas;
- worktrees existentes;
- estado real da change 001;
- estado real das changes 002 a 005;
- quais tarefas já foram implementadas;
- quais testes existem;
- se as configurações do Husky continuam funcionais;
- quais instruções do OpenCode estão ativas;
- quais documentos ainda representam o âmbito aprovado;
- qual é a próxima tarefa elegível.

---

## 14. Definição de sucesso do MVP

O MVP estará concluído quando:

- todas as secções aprovadas estiverem implementadas;
- a navegação funcionar corretamente;
- o conteúdo representar fielmente o desenvolvedor;
- o layout funcionar em dispositivos móveis e desktop;
- a acessibilidade WCAG 2.2 AA tiver sido validada;
- os testes e verificações aplicáveis estiverem aprovados;
- o build de produção estiver a funcionar;
- o site estiver pronto para publicação estática.

**Resultado esperado:** um portfólio profissional, responsivo, acessível e
tecnicamente bem construído, que demonstre competências reais e funcione como
vitrine profissional do desenvolvedor.
