# Change 016 — Reformular o tema Game a partir da referência Yakuza

- Status: APPROVED
- Tipo: Melhoria de processo
- Prioridade: Alta
- Data: 2026-11-30
- Relacionadas: `001-portfolio-mvp` (TASK-016)

## 1. Objetivo

Reformular a identidade visual do tema **Game** para que reproduza a
referência que lhe deu origem: o menu de pausa de *Yakuza: Like a Dragon*.

O tema Game actual foi implementado a partir de uma **descrição verbal** da
referência, e não da referência vista. Daí resultam três desvios que a
referência permite agora medir e corrigir:

1. **A paleta não foi medida.** Os valores actuales (`#f5b800`,
   `#e8e2d8`, `#85817b`) foram escolhidos por aproximação. A medição dos
   pixels da referência dá valores diferentes, e em especial revela **dois
   dourados distintos** onde o tema actual tem um só.
2. **O item activo tem a relação invertida.** Na referência, o item activo é
   um **bloco dourado com o texto preto por cima**. O tema actual põe o
   texto dourado sobre fundo escuro.
3. **A tipografia não reproduz a referência.** O texto da referência é
   condensado e versalete. As três fontes actuais não têm essa forma.

Esta change endurece o tema Game e, com isso, corrige a identidade do
portfólio inteiro no tema mais procurado pelos visitantes de games.

## 2. Problema

O tema Game foi verificado e está `VERIFIED`, mas foi verificado **contra a
descrição**, não contra a referência. A diferença é visível: quem conhece a
referência reconhece o menu, mas o tema não se parece com ele.

A implementação actual também esbarra num limite estrutural do mecanismo de
temas, documentado nesta change:

- **`clip-path` não é um token.** O recorte diagonal do item activo está
  escrito em `src/components/Sidebar.module.css:103`. Para a forma variar por
  tema, tem de passar a ser um token.
- **A tipografia não é por tema.** `--font-heading`, `--font-body` e
  `--font-mono` vivem em `src/styles/tokens.css:15-17` e são globais. Para o
  tema Game ter a sua própria forma de letra, a tipografia tem de descer para
  os blocos de tema.
- **Não há fonte condensada carregada.** As três fontes actuais — Manrope,
  Nunito Sans e JetBrains Mono — não reproduzem a forma condensada e
  versalete da referência.

E há uma regra do projecto que trava a correcção:

> `docs/projeto.md:60` — "Não deve parecer um site genérico de desenvolvedor,
> nem utilizar uma estética excessivamente gamer, cyberpunk ou carregada de
> efeitos."

Esta regra foi cumprida à risca pela TASK-016: as texturas do fundo foram
atenuadas de `0.022` para `0.008` e a granulação de `0.5` para `0.16`
depois de a verificação visual mostrar o texto degradado. O resultado é um
tema **medido e legível**, mas **mais tímido do que a referência**, e é
precisamente essa contenção que o utilizador identifica como a razão de não
gostar do resultado.

A regra não é revogada. É **revista**: passa a exigir que os efeitos não
comprometam a legibilidade — medição em vez de juízo subjectivo — e deixa de
impedir que um tema declare uma identidade mais forte.

## 3. Escopo

### 3.1 Incluído

- **Medição dos pixels da referência.** A paleta do tema passa a ser
  medida, com os valores registados na task e o contraste verificado.
- **Dois dourados.** O dourado do item activo (`#df9a02`) e o dourado das
  pinceladas (`#864e03`) passam a ser tokens distintos, porque na referência
  são cores distintas.
- **O item activo como bloco dourado**, com o texto preto por cima, e o
  recorte angular por token.
- **Tokens de forma.** O `clip-path` do item activo passa a ser
  `var(--nav-shape)`, com o valor por omissão igual ao actual.
- **Tipografia por tema.** `--font-heading`, `--font-body` e `--font-mono`
  descem para os blocos de tema, com o bloco Comum a manter os valores
  actuais.
- **Uma fonte condensada nova**, a Barlow Condensed, carregada do Google
  Fonts e usada no tema Game.
- **Texturas reconstruídas a partir da referência**, em CSS, com os valores
  medidos.
- **Revisão da regra de efeitos** em `docs/projeto.md`.

### 3.2 Fora do escopo

- **A arte da referência.** O personagem, a cidade e as árvores vermelhas são
  fotografia de arte, não interface. Não são extraíveis como tema, e a
  change não os tenta reproduzir.
- **O tema Comum.** A sua identidade não muda de um pixel.
- **Os temas Quadrinhos HQ, Vaporwave e Blueprint.** Continuam anunciados e
  desativados.
- **A TASK-016.** Fica intacta, com o seu estado `VERIFIED`. A regra de
  `AGENTS.md` proíbe alterar o estado de uma task, e esta change é o
  registo do trabalho que a sua reformulação faz.
- **Novas rotas, secções, conteúdo ou dependências de pacote.** A Barlow
  Condensed carrega de uma CDN, como as três fontes actuais.
- **Fotografias ou imagens novas em `public/`.**

## 4. Comportamento proposto

O tema Game passa a ter a identidade medida da referência. O tema Comum
permanece exactamente como está.

### 4.1 A paleta medida

| Papel | Token | Valor medido | Razão de contraste |
|---|---|---|---|
| Fundo principal | `--color-bg` | `#060505` | — |
| Superfície | `--color-surface` | `#0d0d0d` | — |
| Destaque principal | `--color-accent` | `#df9a02` | 8.49 sobre `#060505` |
| Destaque secundário | `--color-accent-muted` | `#864e03` | decoração |
| Texto principal | `--color-text` | `#e5e5e5` | 16.16 sobre `#060505` |
| Texto secundário | `--color-text-muted` | `#b8b8b8` | 10.26 sobre `#060505` |
| Vermelho decorativo | `--color-danger` | `#702d25` | 2.03 — só decoração |
| Vermelho de interface | `--color-danger-strong` | `#a83a34` | 3.22 — elemento de interface |
| Texto sobre o destaque | `--color-on-accent` | `#060505` | 8.49 sobre `#df9a02` |

O `--color-danger` medido dá 2.03:1, mais baixo que o `#8d2925` actual
(2.36). Confirma a regra da TASK-016: o vermelho é **decorativo**, e nunca
texto, nem borda que transmita estado, nem indicador.

### 4.2 O item activo invertido

O item activo deixa de ser um realce e passa a ser um **bloco dourado**:

- fundo `--color-accent` (`#df9a02`);
- texto e ícone em `--color-on-accent` (`#060505`);
- o `clip-path` angular passa a ser `var(--nav-shape)`.

Esta inversão é a alteração mais visível, e a que faz o tema passar a
reconhecer-se como a referência.

### 4.3 A tipografia

A Barlow Condensed entra como `--font-display`, e é a fonte da navegação e
dos títulos no tema Game. Mantém-se em versalete, com o peso e o
espaçamento entre letras a reproduzir a referência.

A verificação de fonte foi feita por comparação renderizada: entre Barlow
Condensed, Oswald e Saira Condensed, **a Barlow Condensed é a que mais se
aproxima** da forma da referência, e é a única das três com itálico — que é
o que dá a inclinação de pincelada do texto original.

### 4.4 O mecanismo estendido

Três mudanças de mecanismo, todas retrocompatíveis:

| Mudança | Onde | Efeito no tema Comum |
|---|---|---|
| `--nav-shape` | novo token | `clip-path` actual, idêntico |
| `--font-display` | novo token | sem uso no tema Comum |
| `--font-*` por tema | `tokens.css` + blocos de tema | valores actuais, idênticos |

## 5. Requisitos

### 5.1 Funcionais

- O tema Game aplica a paleta medida na secção 4.1.
- O item activo é um bloco dourado com texto preto.
- O `clip-path` do item activo é lido de `--nav-shape`.
- A navegação do tema Game usa a Barlow Condensed.
- O tema Comum é **pixel a pixel** igual ao actual.

### 5.2 Não funcionais

- Nenhuma cor fixa nova fora dos ficheiros de token.
- O contraste medido atinge 4.5:1 para texto normal e 3:1 para texto grande
  e componente de interface, em todos os pares da tabela da secção 4.1.
- O `--color-danger` não é usado onde tenha de ser lido.
- A regra de efeitos revista mede a legibilidade, em vez de acretionar.
- Nenhuma alteração a `src/content/`, `src/data/`, às rotas ou ao router.

## 6. Critérios de aceitação

- `src/styles/themes/game.css` contém os valores medidos da secção 4.1.
- `--nav-shape` existe nos dois temas, e o valor Comum produz o `clip-path`
  actual.
- `--font-display` existe, e o tema Comum não o usa.
- A tipografia do tema Game é a Barlow Condensed, carregada do Google Fonts.
- O item activo do tema Game tem fundo `#df9a02` e texto `#060505`, medidos
  no browser.
- As razões de contraste da secção 4.1 são medidas e reproduzidas.
- O tema Comum não muda de aspecto, verificado por comparação visual.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e`
  passam.
- `docs/projeto.md` reflecte a regra de efeitos revista e a nova identidade.

## 7. Riscos e mitigação

- **Risco: as texturas da referência competem com o texto.** A TASK-016
  atenuou-as precisamente por isso. Mitigação: a medição de legibilidade é
  o critério, e a opacidade de cada textura é ajustada até o texto do resumo
  ficar legível. A regra revista exige medição, não um limite arbitrário.
- **Risco: a Barlow Condensed aumenta o peso do carregamento.** Mitigação: é
  uma família com poucos pesos, carregada de uma CDN com `display=swap`, como
  as três actuais. O orçamento de bundle não é afectado, porque a fonte não
  é empacotada.
- **Risco: mover a tipografia para os blocos de tema quebra o tema Comum.**
  Mitigação: o bloco Comum declara os valores actuais, e a verificação
  visual compara o antes e o depois.
- **Risco: o `clip-path` como token não é suportado em algum browser.**
  Mitigação: `clip-path` aceita `var()` nos browsers modernos. A regra tem
  um valor por omissão, para que a ausência do token não deixe o item sem
  recorte.
- **Risco: o item activo dourado com texto preto falha o contraste.** A
  medição dá 8.49:1, que passa. A medição final decide.

## 8. Decisões confirmadas

- **É uma change nova**, e não uma reescrita da TASK-016. A TASK-016 fica
  intacta com o seu estado `VERIFIED`.
- **A Barlow Condensed é a fonte condensada.** A escolha foi verificada por
  comparação renderizada contra as alternativas.
- **O item activo é um bloco dourado com texto preto**, e não um realce
  discreto.
- **A regra de efeitos é revista**, e passa a exigir medição de legibilidade
  em vez de impor contenção subjectiva.
- **O tema Comum não muda.**

## 9. Aprovação

Esta proposta depende de aprovação humana antes do início da implementação.
A aprovação é registada pelo utilizador, alterando `Status` para `APPROVED`.

Aprovada pelo utilizador em 2026-11-30, com a medição da referência Yakuza
como base, a Barlow Condensed como fonte condensada, o item activo como bloco
dourado com texto preto, e a revisão da regra de efeitos.
