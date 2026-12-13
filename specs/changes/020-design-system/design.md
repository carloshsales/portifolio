# Design — Nova identidade visual e design system

**Change:** `020-design-system`
**Status:** APPROVED
**Base:** `proposal.md`

## 1. Objetivo

Definir a linguagem visual medida nas duas referências enviadas pelo
utilizador, e especificar os tokens, as primitivas, o layout, o movimento, a
acessibilidade e o catálogo que a implementam.

Este documento é a fonte de verdade do design system. A implementação vive nas
tarefas, e nenhuma decisão de cor, tipografia ou forma deve ser tomada fora
dele.

## 2. Referências e método

### 2.1 Ficheiros

| Referência | Conteúdo | Dimensão |
|---|---|---|
| `Desktop - 1.png` | Landing page: hero, navegação e habilidades | 1440 × 1024 px |
| `Desktop - 2.png` | Secção de projectos | 1440 × 1024 px |

A referência está em inglês e em modo desktop. A interface é traduzida para
pt-BR, e o comportamento responsivo é proposto na secção 11.

### 2.2 Como os valores foram obtidos

- **Cor**: amostragem dos pixels e contagem de ocorrências.
- **Geometria**: coordenadas lidas do OCR e das regiões de cor.
- **Tipografia**: inferida pela altura das maiúsculas. A New Amsterdam tem
  `cap height` de 0.649 em, e a Barlow de aproximadamente 0.72 em. As quatro
  medidas de título da referência fecham exactamente na escala 48/28/24/20 px,
  e as duas medidas de corpo fecham em 18/14 px.

### 2.3 Paleta medida

| Cor | Ocorrência | Papel |
|---|---|---|
| `#202020` | 71.46% / 74.13% | fundo principal |
| `#D9D9D9` | 23.91% (só na referência 2) | média vazia |
| `#FFFFFF` | 0.73% | texto principal |
| `#C8FF01` | 0.53% | estrelas e brilho |
| `#B2E204` | 0.59% | destaque |
| `#C7C7C7` | 0.11% | texto secundário |
| `#8F8F8F` | 0.11% | texto terciário |
| `#737373` | 0.10% | linha forte |
| `#575757` | 0.03% | linha |
| `#3C3C3C` | 0.03% | borda |
| `#32381C` | 0.03% | superfície com lima |
| `#141414` | 0.12% | profundidade |

### 2.4 Geometria medida

| Elemento | Medida |
|---|---|
| Margem lateral | 72 px |
| Barra superior | texto em y=54; altura de maiúsculas 16 px |
| Navegação lateral | x=72; primeiro item em y=383; passo de 90 px; cap 31–33 px |
| Ilustração | forma circular de ~700 px, com anel lima deslocado — abandonedado; a ilustração entra sem moldura |
| Coluna de habilidades | x=1088; largura 280 px; régua lima de 280 × 2 px |
| Título de secção | x=73, y=179; cap 31 px; lima |
| Média de projecto | 756 × 492 px, em (72, 260) |
| Selo de projecto | 148 × 148 px, em (886, 272); contorno lima de 1 px |
| Estrela | losango de 4 pontas, ~36 × 36 px |
| Espaçamento entre média e selo | ~58 px |

## 3. Princípios

1. **Fidelidade à referência.** Nenhum elemento visual novo entra sem aceite.
   As extensões de Contato, Sobre e catálogo usam a mesma linguagem, e são
   apresentadas como extensão, não como reprodução.
2. **Grafite e lima.** O fundo é o palco; o lima é o foco. O lima não cobre
   grandes áreas com texto claro.
3. **Título alto, corpo sóbrio.** New Amsterdam dá a voz; Barlow garante a
   leitura. Nenhuma família faz o trabalho da outra.
4. **Linha fina, sem ornamento.** As divisões são regras de 1 px e 2 px. Não há
   sombras, gradientes de superfície nem relevo.
5. **Movimento discreto.** As linhas e as estrelas animam o fundo, nunca o
   conteúdo. Tudo pára com `prefers-reduced-motion`.
6. **Contraste medido.** Cada par texto/fundo tem uma razão calculada, e a
   tabela da secção 13 é o contrato.

## 4. Tokens

Os tokens vivem em `src/styles/tokens.css` e `src/styles/themes/comum.css`.
O identificador do tema mantém-se `comum`; o que muda são os valores.

### 4.1 Cor

| Token | Valor | Uso |
|---|---|---|
| `--color-bg` | `#202020` | fundo da aplicação |
| `--color-surface` | `#292929` | superfície derivada (branco a 4%) |
| `--color-surface-raised` | `#323232` | superfície elevada (branco a 8%) |
| `--color-border` | `#3c3c3c` | bordas de 1 px |
| `--color-line` | `#575757` | divisórias |
| `--color-line-strong` | `#737373` | divisórias em foco |
| `--color-text` | `#ffffff` | texto principal |
| `--color-text-muted` | `#c7c7c7` | texto secundário |
| `--color-text-subtle` | `#8f8f8f` | texto terciário |
| `--color-accent` | `#b2e204` | destaque e ligações |
| `--color-accent-bright` | `#c8ff01` | hover, estrelas e brilho |
| `--color-accent-muted` | `#748f10` | contornos não textuais |
| `--color-accent-soft` | `#32381c` | fundo ténue com lima |
| `--color-on-accent` | `#202020` | texto sobre lima |
| `--color-ink` | `#141414` | profundidade e sobreposição |
| `--color-media-placeholder` | `#d9d9d9` | média vazia |
| `--color-online` | `#b2e204` | ponto de estado |
| `--color-star` | `#c8ff01` | estrelas |

As transparências do lima são derivadas do token, e não escritas nos
componentes:

| Token | Valor |
|---|---|
| `--color-accent-soft-strong` | `rgba(178, 226, 4, 0.18)` |
| `--color-accent-border` | `rgba(178, 226, 4, 0.55)` |
| `--color-accent-faint` | `rgba(178, 226, 4, 0.08)` |
| `--color-accent-glow` | `rgba(200, 255, 1, 0.35)` |

O tema Game mantém os seus próprios tokens em `src/styles/themes/game.css`.
Nenhum valor do Game é reutilizado no tema Comum, nem o contrário.

### 4.2 Tipografia

| Token | Valor |
|---|---|
| `--font-display` | `'New Amsterdam', 'Arial Narrow', sans-serif` |
| `--font-body` | `'Barlow', system-ui, -apple-system, 'Segoe UI', sans-serif` |
| `--font-mono` | `ui-monospace, 'Cascadia Code', 'Courier New', monospace` |

A New Amsterdam tem **um único peso (400)**. Não se aplica `font-weight`
superior a 400: o navegador sintetizaria um negrito que a família não tem. A
hierarquia faz-se por tamanho, caixa alta e `letter-spacing`.

| Token | Tamanho | Família | Caixa | Uso |
|---|---|---|---|---|
| `--text-display-xl` | 48 px / 0.95 | New Amsterdam | alta | navegação lateral e títulos de secção |
| `--text-display-lg` | 28 px / 1.0 | New Amsterdam | alta | título da coluna de habilidades |
| `--text-display-md` | 24 px / 1.0 | New Amsterdam | alta | barra superior e títulos de cartão |
| `--text-display-sm` | 20 px / 1.1 | New Amsterdam | alta | linhas de habilidade |
| `--text-body-lg` | 18 px / 1.5 | Barlow | normal | nome na identidade |
| `--text-body` | 16 px / 1.5 | Barlow | normal | descrições e conteúdo |
| `--text-body-sm` | 14 px / 1.4 | Barlow | normal | estado `Online` e legendas |
| `--text-label` | 12 px / 1.2 | Barlow | alta | botões, etiquetas e metadados |

Tracking:

| Token | Valor | Uso |
|---|---|---|
| `--tracking-display` | `0.01em` | títulos New Amsterdam |
| `--tracking-nav` | `0.02em` | navegação lateral |
| `--tracking-label` | `0.12em` | botões, etiquetas e estado |

Pesos da Barlow: 400, 500 e 600. Não se carrega 300 nem itálico.

### 4.3 Espaço

A escala base é de 4 px, herdada do projecto:

| Token | Valor |
|---|---|
| `--space-1` | 0.25rem |
| `--space-2` | 0.5rem |
| `--space-3` | 0.75rem |
| `--space-4` | 1rem |
| `--space-5` | 1.25rem |
| `--space-6` | 1.5rem |
| `--space-8` | 2rem |
| `--space-10` | 2.5rem |
| `--space-12` | 3rem |
| `--space-16` | 4rem |
| `--space-20` | 5rem |

### 4.4 Forma

| Token | Valor | Uso |
|---|---|---|
| `--radius-none` | `0` | cartões, botões, etiquetas e selos |
| `--radius-circle` | `50%` | avatar |
| `--surface-radius` | `0` | superfícies |
| `--surface-border` | `1px solid var(--color-border)` | superfícies |
| `--surface-shadow` | `none` | superfícies |
| `--chip-radius` | `0` | etiquetas |
| `--button-radius` | `0` | botões |
| `--panel-radius` | `0` | painéis |
| `--rule-thickness` | `1px` | divisórias |
| `--rule-thickness-strong` | `2px` | régua de título |

Não há `border-radius` fora do círculo do avatar.

### 4.5 Movimento

| Token | Valor |
|---|---|
| `--duration-fast` | `160ms` |
| `--duration-base` | `280ms` |
| `--duration-slow` | `700ms` |
| `--ease-out` | `cubic-bezier(0.22, 1, 0.36, 1)` |
| `--line-drift-duration` | `60s` |
| `--star-twinkle-duration` | `4s` |
| `--star-drift-duration` | `120s` |

Não há `ease-in-out` com bounce, nem animações com mais de 120 s.

### 4.6 Camadas

| Token | Valor | Uso |
|---|---|---|
| `--z-background` | `0` | linhas e estrelas |
| `--z-content` | `1` | conteúdo |
| `--z-header` | `10` | barra superior |
| `--z-menu` | `20` | menu móvel |

## 5. Layout

### 5.1 Grelha desktop

A referência tem 1440 px, com margem de 72 px. A grelha de 12 colunas é
representada por cinco faixas:

| Faixa | Largura |
|---|---|
| margem | 72 px |
| navegação lateral | 240 px |
| intervalo | 48 px |
| conteúdo | 680 px |
| intervalo | 48 px |
| coluna de habilidades | 280 px |
| margem | 72 px |

Total: 1440 px.

Tokens de layout:

| Token | Valor |
|---|---|
| `--layout-margin` | `4.5rem` |
| `--layout-header-height` | `6rem` |
| `--layout-sidenav-width` | `15rem` |
| `--layout-rail-width` | `17.5rem` |
| `--layout-gap` | `3rem` |
| `--layout-section-min-height` | `100svh` |
| `--layout-media-width` | `47.25rem` |
| `--layout-media-height` | `30.75rem` |
| `--layout-badge-size` | `9.25rem` |

### 5.2 Estrutura da landing

```text
┌──────────────────────────────────────────────────────────────┐
│ INÍCIO   CONTATO   SOBRE MIM        CARLOS HENRIQUE          │
│                                        ● Online              │
│                                                              │
│  INÍCIO          ┌──────────────┐        HABILIDADES         │
│  PROJETOS        │              │        ───────────────     │
│  JOGOS           │  ilustração  │        TypeScript          │
│  ARTIGOS         │  rectangular │        React               │
│  EXPERIMENTOS    └──────────────┘        ...                 │
│                                                              │
└──────────────────────────────────────────────────────────────┘
```

- A barra superior é fixa no topo, com o fundo da página e uma divisória de
  1 px quando há scroll.
- A navegação lateral é fixa, centrada verticalmente, e só existe na landing.
- A ilustração pode exceder a altura da secção; o `overflow` é controlado pelo
  `main`, não pela página.
- A coluna de habilidades acompanha a ilustração no desktop.
- A secção `#inicio` encosta ao topo da área de conteúdo, com margem mínima.

### 5.3 Estrutura das secções

Cada secção da landing tem `min-height: 100svh`, `scroll-margin-top` igual à
altura da barra superior mais `--space-6`, e um `h2` visualmente explícito.

A secção de projectos segue a referência:

```text
PROJETOS
┌────────────────────────────────────┐      ┌──────────┐
│                                    │      │          │
│           média 756 × 492          │      │  selo    │
│                                    │      │ 148×148  │
│                                    │      │          │
└────────────────────────────────────┘      └──────────┘
```

- O título fica a 48 px, em lima, com 80 px abaixo da barra superior.
- A média começa 81 px abaixo do título.
- O selo alinha com o topo da média, deslocado 12 px para baixo, e fica 58 px à
  direita.
- O selo é um quadrado de 148 × 148 px com contorno de 1 px em
  `--color-accent`.
- A referência não mostra nome, descrição, tecnologias nem ligações. Essa
  composição é uma extensão para aceite (secção 10.3).

## 6. Navegação e rotas

### 6.1 Rotas

| Rota | Conteúdo | Navegação |
|---|---|---|
| `/` | landing com cinco secções | `INÍCIO` na barra superior |
| `/contato` | canais de contacto | `CONTATO` na barra superior |
| `/sobre-mim` | apresentação e percurso | `SOBRE MIM` na barra superior |
| `/design-system` | catálogo | ligação discreta em `/sobre-mim` |

As rotas antigas redireccionam:

| Antiga | Nova |
|---|---|
| `/projetos` | `/#projetos` |
| `/jogos` | `/#jogos` |
| `/artigos` | `/#artigos` |
| `/experimentos` | `/#experimentos` |

O redireccionamento usa o router, sem recarregar o documento.

### 6.2 Marcação

- A barra superior é um `<header>` com `<nav aria-label="Navegação do site">`.
- A navegação lateral é um `<nav aria-label="Secções da página">`.
- O item de página actual usa `aria-current="page"`.
- A secção visível usa `aria-current="true"` no link lateral.
- O estado activo não é só cor: tem também uma régua de 2 px em lima.

### 6.3 Âncoras

- `#inicio`, `#projetos`, `#jogos`, `#artigos`, `#experimentos`.
- O scroll é suave apenas quando `prefers-reduced-motion` não está activo.
- O item activo é actualizado por `IntersectionObserver`, com
  `rootMargin: '-40% 0px -55% 0px'`.
- Um clique numa âncora não muda a rota; a barra superior continua a marcar a
  página.

## 7. Componentes

### 7.1 `SiteHeader`

- **Anatomia**: `header` → marca à esquerda (só no mobile), navegação superior
  ao centro-esquerda, identidade à direita.
- **Tokens**: altura `--layout-header-height`; fundo `--color-bg`; divisória
  inferior de 1 px quando `data-scrolled`.
- **Estados**: repouso, scroll, menu aberto.
- **Mobile**: marca e botão `Menu`; a navegação passa para o painel.

### 7.2 `TopNav`

- Três ligações, 24 px New Amsterdam, caixa alta.
- **Repouso**: `--color-text-muted`.
- **Hover**: `--color-text`.
- **Activo**: `--color-accent` e régua de 2 px.
- **Foco**: anel de 2 px com deslocamento de 3 px.
- **Alvo**: 44 × 44 px mínimos, com padding vertical.

### 7.3 `IdentityStatus`

- Nome em Barlow 18 px, peso 500.
- Estado `Online` em Barlow 14 px, com ponto de 8 px em `--color-online`.
- O ponto tem `aria-hidden="true"`; o texto anuncia o estado.
- **Tokens**: `--color-text`, `--color-text-muted`, `--color-online`.

### 7.4 `SideNav`

- Cinco ligações, 48 px New Amsterdam, caixa alta, 90 px de passo.
- **Repouso**: `--color-accent`.
- **Hover**: `--color-accent-bright`, com deslocação de 4 px à direita.
- **Activo**: `--color-text` e régua de 2 px à esquerda.
- **Foco**: anel de 2 px.
- **Reduced motion**: sem deslocação no hover.
- Só aparece na landing.

### 7.5 `SectionHeading`

- Título em New Amsterdam 48 px, caixa alta, `--color-accent`.
- Régua opcional de 2 px em `--color-accent` com 280 px.
- **Nível**: `h2` nas secções; `h1` reservado à identidade da landing.
- **Variante compacta**: 28 px, usada na coluna de habilidades.

### 7.6 `SkillRail`

- Título `HABILIDADES` em 28 px.
- Régua de 280 × 2 px.
- Lista de nomes em New Amsterdam 14 px, caixa alta, passo de 32 px, sem
  divisórias.
- A lista ocupa duas colunas e não tem rolagem: todos os nomes ficam
  visíveis, sem altura máxima nem área de scroll. No mobile, abaixo de
  768 px, a lista passa a uma coluna.
- A lista vem de `skillGroups` em `src/data/skills.ts`, achatada por ordem de
  grupo.
- **Vazio**: `EmptyState` com estrela e texto `Habilidades por preencher`.
- Não há barras, percentagens nem níveis.

### 7.7 `Button`

| Variante | Fundo | Texto | Borda |
|---|---|---|---|
| primário | `--color-accent` | `--color-on-accent` | `--color-accent` |
| secundário | transparente | `--color-accent` | `--color-accent` |
| discreto | transparente | `--color-text` | `--color-line` |

- Altura mínima de 44 px; padding de 12 × 20 px; raio 0.
- Texto em Barlow 12 px, caixa alta, tracking `--tracking-label`.
- **Hover**: `--color-accent-bright` no fundo ou na borda.
- **Active**: deslocação de 1 px para baixo.
- **Focus**: anel de 2 px com deslocamento de 3 px.
- **Disabled**: borda `--color-line`, texto `--color-text-subtle`, sem hover.

### 7.8 `Chip`

- Borda de 1 px em `--color-accent-border`.
- Texto em Barlow 12 px, caixa alta, `--color-accent`.
- Padding de 6 × 10 px; raio 0.
- **Hover**: borda `--color-accent`.
- Uso: tecnologias, categorias e metadados.

### 7.9 `Card`

- Fundo transparente; borda de 1 px em `--color-border`; raio 0.
- Padding de `--space-6`.
- Título em 24 px; descrição em Barlow 16 px; metadados em 12 px.
- **Hover**: borda `--color-accent`.
- **Focus-within**: borda `--color-accent` e anel.
- **Média**: `MediaFrame` com proporção 16:9.
- O cartão não tem sombra.

### 7.10 `MediaFrame`

- Proporção padrão 16:9; a secção de projectos usa 756:492.
- Fundo `--color-media-placeholder` quando não há imagem.
- Imagem com `object-fit: cover` e `alt` obrigatório.
- Sem raio e sem sombra.

### 7.11 `BadgeSquare`

- 148 × 148 px no desktop; 96 × 96 px no mobile.
- Contorno de 1 px em `--color-accent`.
- Conteúdo: número do projecto, pictograma ou seta.
- Texto em 48 px New Amsterdam; pictograma com 32 px.
- **Hover**: fundo `--color-accent-soft-strong`.

### 7.12 `EmptyState`

- Estrela de 4 pontas em `--color-accent`.
- Título em 24 px; descrição em Barlow 16 px.
- Centrado, com `--space-16` de padding.
- Sem botão quando não há acção disponível.

### 7.13 `Star` e `Starfield`

- Estrela de 4 pontas em SVG, com `aria-hidden="true"`.
- Tamanhos: 8, 12, 20 e 36 px.
- Campo com 40 a 60 estrelas no desktop e 20 no mobile.
- Posições determinísticas, definidas em código, e não `Math.random()` no
  render.
- **Cintilação**: opacidade 0.04 → 0.55, 4–7 s, `alternate`, com a escala
  a acompanhar o brilho. O tecto é discreto de propósito: o fundo destaca a
  página sem competir com o texto.
- **Reduced motion**: estáticas, opacidade 0.4.

### 7.14 `DriftLines`

- Quatro caminhos SVG, traço de 1 px em `--color-accent` com 18% a 38% de
  opacidade, e `--color-text` nos traços attenuated.
- Cada caminho é uma onda horizontal que se repete com um período fixo, e
  é mais largo do que o ecrã por um período inteiro: a linha atravessa o
  ecrã de ponta a ponta, e não fica presa à secção que a contém.
- **Movimento**: o traço desloca-se um período ao longo do ciclo
  (`transform`, 100–140 s, linear) e o grupo sobe e desce (amplitude
  própria de cada linha, `ease-in-out`, alternado). Como o traço é mais
  largo do que o ecrã, a repetição é exacta e o deslocamento nunca se vê.
- `aria-hidden="true"` e `pointer-events: none`.
- **Reduced motion**: estáticas.
- Pausa quando a secção está fora do ecrã.

### 7.14.1 `Background`

- Camada fixa de ecrã inteiro, montada pelo layout raiz e só na landing.
- Vive por fora da área de conteúdo que rola, e por isso acompanha o
  scroll: um parallax limitado a 35% do deslocamento, e a uma fração da
  altura da janela.
- Como a barra superior e a navegação lateral não têm fundo próprio, o
  desenho passa por baixo delas.
- As estrelas ficam na camada, e as linhas numa cena mais alta do que a
  camada, para que o parallax nunca deixe a zona de baixo vazia.

### 7.15 `IllustrationFrame`

- A ilustração entra sem moldura: sem círculo, sem anel e sem fundo.
- A ilustração é um SVG fornecido pelo utilizador.
- `alt` obrigatório; se a ilustração for decorativa, `alt=""` e `aria-hidden`.
- `object-fit: contain`; sem `border-radius` e sem `overflow: hidden`, para
  que a proporção original do SVG seja preservada.
- **Desktop**: 700 px de largura. **Mobile**: 70vw, máximo de 420 px.

### 7.16 `CatalogSection`

- Usada só em `/design-system`.
- Título, descrição e uma grelha de amostras.
- Mostra o código do token ao lado da amostra.
- Não introduz estilos próprios: consome as primitivas.

## 8. Conteúdo

- A lista de habilidades usa `src/content/skills.ts`, exposta por
  `src/data/skills.ts`.
- Não se acrescentam níveis, percentagens ou qualificações.
- O nome e o estado vêm de `src/data/profile.ts`.
- As páginas de Contato e Sobre usam apenas o conteúdo existente.
- A referência repete `HARD SKILLS` em todas as linhas; é um placeholder do
  mockup. A implementação usa um nome real por linha.

## 9. Páginas com referência

### 9.1 Landing `/`

Ordem das secções:

1. `#inicio` — ilustração, identidade e `SkillRail`.
2. `#projetos` — composição da referência 2.
3. `#jogos` — mesma linguagem, com `Card`.
4. `#artigos` — mesma linguagem, com `Card`.
5. `#experimentos` — mesma linguagem, com `Card`.

As secções 3 a 5 não têm referência própria. Usam a linguagem definida, e são
apresentadas para aceite.

### 9.2 Secção de projectos

- Título `PROJETOS`.
- Média de 756 × 492 px.
- Selo de 148 × 148 px.
- Nome do projecto em 48 px, abaixo da média.
- Descrição em Barlow 16 px, com largura máxima de 60 ch.
- Tecnologias em `Chip`.
- Ligações em `Button` discreto.
- Projectos seguintes empilhados, com o mesmo padrão e `--space-20` entre
  eles.

## 10. Páginas sem referência (extensões para aceite)

Estas páginas não estão nas referências. São propostas na mesma linguagem, e
carecem de aceite antes da implementação.

### 10.1 Contato `/contato`

```text
CONTATO
──────────────────────────────────────────────
Fale comigo por um destes canais.

E-mail        carlos@...                     →
GitHub        github.com/carloshsales         →
LinkedIn      linkedin.com/in/...             →
```

- Título a 48 px.
- Introdução em Barlow 18 px.
- Canais como ligações de 28 px New Amsterdam, com régua de 1 px entre eles.
- **Hover**: cor lima e seta deslocada 4 px.
- Sem formulário.

### 10.2 Sobre `/sobre-mim`

```text
SOBRE MIM
──────────────────────────────────────────────
Resumo profissional em Barlow 18 px.

Percurso e foco em Barlow 16 px.
Ligação discreta para /design-system.
```

- Título a 48 px.
- Resumo e função vindos de `src/data/profile.ts`.
- Sem experiência profissional inventada.
- A ligação para o catálogo é a única entrada visível em `/design-system`.

### 10.3 Composição textual de projectos

A referência mostra apenas título, média e selo. A proposta é:

- nome do projecto em 48 px, abaixo da média;
- descrição em Barlow 16 px;
- tecnologias em `Chip`;
- ligações em `Button` discreto;
- nenhuma métrica inventada.

## 11. Proposta responsiva (para aceite)

A referência é desktop. Esta proposta define o que acontece abaixo disso.

### 11.1 Breakpoints

| Nome | Intervalo | Margem | Título XL | Navegação lateral |
|---|---|---|---|---|
| Desktop | ≥ 1200 px | 72 px | 48 px | fixa, 240 px |
| Compacto | 1024–1199 px | 48 px | 40 px | fixa, 200 px |
| Tablet | 768–1023 px | 32 px | 36 px | faixa horizontal |
| Mobile | < 768 px | 20 px | 32 px | menu em painel |

### 11.2 Desktop (≥ 1200 px)

- Grelha da secção 5.1.
- Ilustração de ~700 px.
- Coluna de habilidades à direita.
- Selo de projecto de 148 × 148 px.

### 11.3 Compacto (1024–1199 px)

- Margem de 48 px; navegação lateral de 200 px; coluna de habilidades de
  240 px.
- Ilustração reduzida para 520 px.
- Título XL para 40 px.
- O resto mantém-se.

### 11.4 Tablet (768–1023 px)

```text
┌────────────────────────────────────────────┐
│ INÍCIO  CONTATO  SOBRE MIM   CARLOS ●      │
├────────────────────────────────────────────┤
│ INÍCIO · PROJETOS · JOGOS · ARTIGOS · ...  │  faixa horizontal
│                                            │
│           ┌──────────────┐                 │
│           │  ilustração  │                 │
│           └──────────────┘                 │
│                                            │
│ HABILIDADES        TypeScript   React      │
│                    CSS Modules  ...        │
└────────────────────────────────────────────┘
```

- A navegação lateral passa a faixa horizontal com scroll, sticky sob a barra
  superior.
- A ilustração centra-se e a coluna de habilidades passa para duas colunas,
  abaixo do hero.
- A média de projecto ocupa 100% da largura, com proporção 756:492.
- O selo passa para 120 × 120 px e alinha à direita.

### 11.5 Mobile (< 768 px)

```text
┌──────────────────────────────┐
│ CARLOS HENRIQUE      ≡ Menu  │
├──────────────────────────────┤
│        ┌────────────┐        │
│        │ ilustração │        │
│        └────────────┘        │
│                              │
│ INÍCIO                       │
│ PROJETOS                     │
│ JOGOS                        │
│ ARTIGOS                      │
│ EXPERIMENTOS                 │
│                              │
│ HABILIDADES                  │
│ TypeScript                   │
│ React                        │
└──────────────────────────────┘
```

- A barra superior mostra a identidade e o botão `Menu`.
- O botão abre um painel de ecrã inteiro com dois grupos: `Páginas`
  (`Início`, `Contato`, `Sobre mim`) e `Secções` (`Início`, `Projetos`,
  `Jogos`, `Artigos`, `Experimentos`).
- O painel fecha com `Escape`, com o botão e com o clique fora; o foco fica
  preso dentro do painel enquanto está aberto.
- A navegação lateral fixa desaparece; as secções passam a lista vertical no
  hero.
- A ilustração ocupa 70vw, com máximo de 420 px.
- A média de projecto ocupa 100%, com proporção 756:492.
- O selo passa para 96 × 96 px.

### 11.6 Movimento no mobile

- Estrelas reduzidas a 20.
- Linhas reduzidas a três.
- `prefers-reduced-motion` desliga tudo.
- Sem parallax.

## 12. Movimento

### 12.1 Linhas

- SVG inline, três a cinco caminhos.
- Traço de 1 px, lima a 35%.
- Ciclos de 60 a 120 s, com durações diferentes por caminho.
- Apenas `transform` e `opacity`.
- Pausa quando a secção sai do ecrã e quando o documento está oculto.

### 12.2 Estrelas

- Estrelas de 4 pontas, como o losango medido a 36 × 36 px.
- Cintilação suave, sem piscar.
- Deriva máxima de 12 px.
- Posições determinísticas.
- Sem `box-shadow` animado.

### 12.3 Regras

- Nada anima o conteúdo.
- Nada usa `requestAnimationFrame` contínuo.
- Nada bloqueia a interacção.
- Tudo pára com `prefers-reduced-motion: reduce`.
- A página não ganha scroll horizontal por causa das camadas.

## 13. Acessibilidade

### 13.1 Contraste

Fórmula WCAG 2.x, sobre `#202020`:

| Par | Razão | Uso |
|---|---|---|
| `#ffffff` / `#202020` | 16.29:1 | texto principal |
| `#b2e204` / `#202020` | 10.68:1 | destaque e ligações |
| `#c8ff01` / `#202020` | 13.78:1 | hover e estrelas |
| `#c7c7c7` / `#202020` | 9.64:1 | texto secundário |
| `#8f8f8f` / `#202020` | 5.04:1 | texto terciário |
| `#202020` / `#b2e204` | 10.68:1 | texto sobre lima |
| `#737373` / `#202020` | 3.44:1 | linha forte, não textual |
| `#575757` / `#202020` | 1.81:1 | divisória, não textual |

O lima nunca é usado como fundo de texto claro. Quando é fundo, o texto é
`--color-on-accent`.

### 13.2 Requisitos

- Foco visível de 2 px, com deslocamento de 3 px, em todas as rotas.
- Alvos de toque de 44 × 44 px.
- Um único `h1` por página.
- `skip link` para `#conteudo`.
- `aria-current` na página e na secção.
- O estado activo tem régua, não só cor.
- `prefers-reduced-motion` respeitado.
- Estrelas e linhas com `aria-hidden`.
- Ilustração com texto alternativo definido pelo autor.
- Menu móvel com foco preso, `Escape` e `aria-expanded`.
- Sem scroll horizontal em 320 px.

## 14. Performance

- Fontes: New Amsterdam 400 e Barlow 400/500/600, com `display=swap` e
  `preconnect`.
- Sem dependências novas.
- Animações apenas em `transform` e `opacity`.
- Estrelas limitadas a 60 no desktop e 20 no mobile.
- Observadores desligados quando não são precisos.
- Nenhuma imagem acima de 200 KB sem necessidade.
- Sem deslocamento de layout: as fontes têm fallback com métricas próximas.

## 15. Catálogo `/design-system`

### 15.1 Estrutura

1. **Fundamentos** — paleta, contrastes e tokens de cor.
2. **Tipografia** — espécimes de New Amsterdam e Barlow, escala e tracking.
3. **Espaço e forma** — escala, grelha, raios e réguas.
4. **Primitivas** — botão, etiqueta, cartão, selo, média, estado vazio, cada um
   com `default`, `hover`, `focus`, `active` e `disabled`.
5. **Navegação** — barra superior, navegação lateral e menu móvel.
6. **Movimento** — amostra do fundo decorativo, com botão para alternar a
   versão estática.
7. **Acessibilidade** — contrastes, foco, alvos e `reduced motion`.
8. **Tokens** — tabela completa, com nome e valor.

### 15.2 Regras

- A página usa os mesmos componentes da aplicação.
- Não tem CSS de tema próprio.
- Não entra na navegação principal.
- A ligação está em `/sobre-mim`.
- O título é `DESIGN SYSTEM`.

## 16. Testes

### 16.1 Unitários

- Os tokens de cor têm os valores medidos.
- Os pares de texto passam 4.5:1.
- A configuração da navegação tem três páginas e cinco secções.
- O catálogo renderiza as oito secções.
- A lista de habilidades não tem entradas vazias.
- O `prefers-reduced-motion` é respeitado na configuração das animações.

### 16.2 End-to-end

- As três páginas da barra superior abrem.
- As cinco âncoras rolam para a secção certa.
- As rotas antigas redireccionam.
- O item activo muda ao rolar.
- O menu móvel abre, fecha com `Escape` e prende o foco.
- Não há scroll horizontal em 320 px.
- Os alvos de toque têm 44 px.
- Os contrastes são verificados com o axe.

## 17. Critérios de aceite

- A paleta, a tipografia e a geometria batem com as medições deste documento.
- O tema Comum é substituído por inteiro; o Game fica intacto.
- A barra superior e a navegação lateral cumprem a secção 6.
- A landing contém as cinco secções e a lista real de habilidades.
- A secção de projectos reproduz a referência 2.
- `/design-system` mostra tokens, tipografia, primitivas e movimento.
- `/contato` e `/sobre-mim` seguem as extensões aprovadas.
- A proposta responsiva da secção 11 é aceite.
- A acessibilidade da secção 13 é verificada.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e`
  passam.

## 18. Entradas externas

| Entrada | Para que serve | Estado |
|---|---|---|
| SVG da ilustração do hero | `IllustrationFrame` | aguarda envio |
| Aceite da proposta responsiva | secção 11 | aguarda aceite |
| Aceite das extensões | secção 10 | aguarda aceite |
| Referência da página de projectos | secção 9.2 | recebida (`Desktop - 2.png`) |
