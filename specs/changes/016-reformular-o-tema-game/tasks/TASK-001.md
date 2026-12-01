# TASK-001 — Reformular o tema Game a partir da referência Yakuza

- Change: 016-reformular-o-tema-game
- Status: COMPLETED
- Depende de: nenhuma
- Início: 2026-11-30
- Verificação: VERIFIED (2026-12-01) — pnpm lint exit 0 (0 erros, 1 aviso pre-existente em src/routes/__root.tsx); pnpm typecheck exit 0; pnpm test exit 0 (7 ficheiros, 462 passed | 1 skipped, 127.90s); pnpm build exit 0; pnpm test:e2e exit 0 (196 passed | 5 skipped, 3 viewports, 23.1s); bundle total_kb 407.12 (limite 450), max_kb 240.37 (limite 250); prettier --check limpo em docs/projeto.md, docs/history.md e change. Medicao no browser: Game fundo rgb(6,5,5), activo rgb(223,154,2) texto rgb(6,5,5), clip-path polygon(0px 0px, calc(100%-16px) 0px, 100% 50%, calc(100%-16px) 100%, 0px 100%), Barlow Condensed 500/300; Comum inalterado (fundo rgb(23,23,23), activo rgba(255,146,43,0.12), clip-path none, Nunito Sans 500/400). Foco activo Game: outline 2px offset 2px cor rgb(223,154,2), clip-path none, :focus-visible true. Zero erros de consola. Contraste WCAG: 16.16, 10.26, 8.49, 3.22, 2.03; pior pixel composto 5.20/3.79/4.58.
- Evidência: pnpm lint exit 0 (0 erros, 1 aviso pre-existente em src/routes/__root.tsx); pnpm typecheck exit 0; pnpm test exit 0 (7 ficheiros, 462 passed | 1 skipped, 127.90s); pnpm build exit 0; pnpm test:e2e exit 0 (196 passed | 5 skipped, 3 viewports, 23.1s); bundle total_kb 407.12 (limite 450), max_kb 240.37 (limite 250); prettier --check limpo em docs/projeto.md, docs/history.md e change. Medicao no browser: Game fundo rgb(6,5,5), activo rgb(223,154,2) texto rgb(6,5,5), clip-path polygon(0px 0px, calc(100%-16px) 0px, 100% 50%, calc(100%-16px) 100%, 0px 100%), Barlow Condensed 500/300; Comum inalterado (fundo rgb(23,23,23), activo rgba(255,146,43,0.12), clip-path none, Nunito Sans 500/400). Foco activo Game: outline 2px offset 2px cor rgb(223,154,2), clip-path none, :focus-visible true. Zero erros de consola. Contraste WCAG: 16.16, 10.26, 8.49, 3.22, 2.03; pior pixel composto 5.20/3.79/4.58.
- Plano de ação: none

## Objetivo

Reformular a identidade visual do tema **Game** para reproduzir a referência
que lhe deu origem — o menu de pausa de *Yakuza: Like a Dragon* — com a
paleta **medida nos pixels da referência**, o item activo **invertido** (bloco
dourado com texto preto), o recorte angular **tokenizado** e a navegação em
**Barlow Condensed**.

Ao final desta task:

- o tema Game aplica a paleta medida, com os valores da secção «Identidade
  visual»;
- o item activo da navegação é um bloco dourado com o texto e o ícone pretos;
- o `clip-path` do item activo vem de um token, `--nav-shape`;
- a navegação do tema Game usa a Barlow Condensed;
- o **tema Comum permanece exactamente igual**, e a identidade actual não
  muda de um pixel;
- **todo o conteúdo, a estrutura, o layout, a navegação e o comportamento do
  portfólio permanecem exactamente iguais**. Só a apresentação muda.

## Contexto

Esta task reformula o tema Game implementado pela TASK-016 da change
`001-portfolio-mvp`, que fica intacta com o seu estado `VERIFIED`.

A TASK-016 foi verificada **contra a descrição verbal** da referência, e não
contra a referência vista. A medição dos pixels da referência, feita nesta
task, expõe três desvios.

### A medição

A imagem de referência tem 1672 × 941 px. A medição foi feita com um script
que descodifica a imagem num canvas, no browser, e lê os valores RGB. As
regiões foram amostradas por média, com filtro de luminância para separar o
fundo do texto.

**As paletas medidas:**

| Papel | Medido | Nota |
|---|---|---|
| Fundo/menu | `#060505` | L ≈ 5 |
| Painel do menu | `#030303` | L ≈ 3 |
| Texto principal | `#e5e5e5` | L = 229 |
| Texto secundário | `#b8b8b8` | L = 184 |
| Texto terciário | `#6b6c6b` | L = 108 |
| Dourado do item activo | `#df9a02` (mediana `#e39d03`) | L = 158 |
| Dourado das pinceladas | `#7a4705` → `#864e03` | L = 77 |
| Dourado do logo | `#b37616` (mediana `#d08510`) | L = 124 |
| Dourado de ícones | `#d3942c` (mediana `#e7a132`) | L = 154 |
| Vermelho das árvores | `#702d25` / `#621d15` | L = 59 / 43 |
| Cena (céu, cidade) | `#63625d` → `#d1bfae` | Fotografia, não é interface |

**O contraste medido, com a fórmula WCAG 2.x:**

| Par | Razão | Mínimo | Resultado |
|---|---|---|---|
| `#e5e5e5` sobre `#060505` | 16.16 | 4.5 | passa |
| `#b8b8b8` sobre `#060505` | 10.26 | 4.5 | passa |
| `#6b6c6b` sobre `#060505` | 4.24 | 3 | passa, só texto grande e interface |
| `#df9a02` sobre `#060505` | 8.49 | 3 | passa |
| `#df9a02` sobre `#030303` | 8.49 | 3 | passa |
| `#060505` sobre `#df9a02` | 8.49 | 4.5 | passa |
| `#702d25` sobre `#060505` | 2.03 | 3 | **falha — só decoração** |

**A descoberta que guia a task:** a referência tem **dois dourados
distintos** — o do item activo (`#df9a02`, saturado) e o das pinceladas
(`#864e03`, escuro). O tema actual tem um só (`#f5b800`), o que não
reproduz a referência.

**O vermelho medido dá 2.03:1**, mais baixo que o `#8d2925` actual (2.36).
Confirma a regra da TASK-016: o vermelho é decorativo, e nunca texto, nem
borda que transmita estado, nem indicador.

### O que a referência mostra e o tema actual não faz

| Elemento | Referência | Tema actual |
|---|---|---|
| Item activo | Bloco dourado, texto **preto** por cima | Barra vertical de 3px, texto dourado |
| Texto do menu | Condensado, versalete, leve | Manrope normal |
| Dourados | Dois distintos | Um só |
| Pinceladas | Recorte diagonal visível, tinta | Gradientes ténues a `0.008` |

### Os limites do mecanismo, e como são removidos

Três mudanças de mecanismo são necessárias, e as três são retrocompatíveis:

1. **`clip-path` não é um token.** Está escrito em
   `src/components/Sidebar.module.css:103`. Para a forma variar por tema,
   passa a ser `var(--nav-shape)`, com o valor por omissão igual ao actual.
2. **A tipografia não é por tema.** `--font-heading`, `--font-body` e
   `--font-mono` vivem em `src/styles/tokens.css:15-17` e são globais.
   Descem para os blocos de tema, com o bloco Comum a manter os valores
   actuais.
3. **Não há fonte condensada carregada.** As três fontes actuais — Manrope,
   Nunito Sans e JetBrains Mono — não reproduzem a forma condensada e
   versalete da referência.

### A escolha da fonte, verificada por comparação renderizada

Barlow Condensed, Oswald e Saira Condensed foram comparadas por
renderização, lado a lado com o texto da referência.

**Barlow Condensed é a escolha.** É a que mais se aproxima da forma da
referência, e é a única das três que tem itálico — que é o que dá a
inclinação de pincelada do texto original. O peso 500 em versalete aproxima
o `CONTINUAR` da referência; o peso 300 com espaçamento aberto aproxima o
`INVENTÁRIO`.

A fonte carrega do Google Fonts, com `display=swap`, como as três actuais.
Não é uma dependência de pacote, e não pesa no orçamento de bundle.

### A regra de efeitos, revista

`docs/projeto.md:60` diz que o resultado não deve usar "uma estética
excessivamente gamer, cyberpunk ou carregada de efeitos". A TASK-016
cumpriu essa regra à risca: as texturas do fundo foram atenuadas de `0.022`
para `0.008`, e a granulação de `0.5` para `0.16`, depois de a verificação
visual mostrar o texto degradado.

O resultado é um tema legível, mas **mais tímido do que a referência**, e é
essa contenção que o utilizador identifica como a razão de não gostar do
resultado.

A regra não é revogada. É **revista**: passa a exigir que os efeitos não
comprometam a legibilidade — **medição em vez de juízo subjectivo** — e
deixa de impedir que um tema declare uma identidade mais forte.

## Arquivos

- `src/styles/themes/game.css` (alteração)
- `src/styles/themes/comum.css` (alteração)
- `src/styles/tokens.css` (alteração)
- `src/components/Sidebar.module.css` (alteração)
- `src/components/PhotoFrame.module.css` (alteração)
- `src/styles/globals.css` (alteração)
- `index.html` (alteração)
- `src/test/theme.test.tsx` (alteração)
- `e2e/theme.spec.ts` (alteração)
- `docs/projeto.md` (alteração)
- `docs/history.md` (alteração)
- `specs/changes/016-reformular-o-tema-game/proposal.md` (alteração)
- `specs/changes/016-reformular-o-tema-game/tasks/TASK-001.md` (alteração)

Cada bullet da secção `## Arquivos` declara exactamente um caminho entre
crases. O parser de âmbito de `scripts/rawspec-v2.mjs` extrai apenas o
primeiro caminho de cada bullet, pelo que dois caminhos no mesmo bullet
produziriam um âmbito menor do que o declarado.

**A alteração de `src/styles/tokens.css` é indispensável:** é onde a
tipografia desce para os blocos de tema. **A alteração de
`src/styles/themes/comum.css` é indispensável:** é onde o bloco Comum
declara os valores actuais de `--font-heading`, `--font-body` e
`--font-mono`, para que a identidade actual não mude de um pixel.

**`src/styles/globals.css` é alterado** porque a regra dos efeitos e a
documentação da fonte ficam na cadeia de importação, e porque o `--nav-shape`
precisa de um valor por omissão que não dependa do tema activo.

## Entregáveis

- Os tokens do tema Game com os valores medidos da secção «Identidade
  visual».
- O token `--nav-shape`, com o valor por omissão igual ao `clip-path` actual.
- O token `--font-display`, e a tipografia por tema.
- A Barlow Condensed carregada do Google Fonts, e usada na navegação do tema
  Game.
- O item activo como bloco dourado, com o texto e o ícone pretos.
- As texturas do tema Game reconstruídas a partir da referência, com os
  valores medidos.
- A regra de efeitos revista em `docs/projeto.md`, e a nova identidade do
  tema Game documentada.

## Identidade visual

### A paleta medida

| Papel | Token | Valor | Razão |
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

**O `--color-danger-strong` mantém `#a83a34`**, que é o valor actual. O
vermelho medido na referência (`#702d25`) dá 2.03:1 e serve só para
decoração; quando o vermelho tem de ser lido, usa-se a variante clara, que
passa os 3:1.

**As transparências** acompanham o novo destaque dourado, e recalculam-se a
partir de `#df9a02`:

| Token | Valor |
|---|---|
| `--color-accent-soft` | `rgba(223, 154, 2, 0.14)` |
| `--color-accent-border` | `rgba(223, 154, 2, 0.45)` |
| `--color-accent-hover` | `rgba(223, 154, 2, 0.28)` |
| `--color-accent-faint` | `rgba(223, 154, 2, 0.07)` |
| `--color-accent-outline` | `rgba(223, 154, 2, 0.4)` |

### A navegação invertida

O item activo deixa de ser um realce e passa a ser um **bloco dourado**:

- fundo `--color-accent` (`#df9a02`);
- texto e ícone em `--color-on-accent` (`#060505`);
- recorte angular por `var(--nav-shape)`.

O item activo mantém a sua posição na lista, o seu `aria-current="page"`, o
seu alvo de toque de 44px e a sua ordem de tabulação. **Só a apresentação
muda.**

Os itens inactivos mantêm o tratamento actual: texto claro sobre fundo
escuro, com o realce no hover.

### A forma

O `--nav-shape` é o `clip-path` do item activo. O valor por omissão é o
actual, `polygon(0 0, 100% 18%, 100% 100%, 0 100%)`, e o tema Game usa um
recorte com a ponta mais pronunciada, para reproduzir a forma da referência.

O `clip-path` é declarado **apenas** no tema Game. O valor por omissão
garante que a ausência do token não deixe o item sem recorte.

### A tipografia

A Barlow Condensed entra como `--font-display`, e é a fonte da navegação e
dos títulos no tema Game.

- A navegação usa versalete, com o peso e o espaçamento entre letras a
  reproduzir a referência.
- O peso 500 acompanha o item activo e o 300 os itens inactivos.
- O `--font-display` **não é usado no tema Comum**, e o bloco Comum mantém
  `--font-heading`, `--font-body` e `--font-mono` com os valores actuais.

Os pesos a carregar da Barlow Condensed são `300;400;500;600`, que cobrem a
navegação e os títulos sem carregar a família inteira.

### As texturas

As texturas do fundo e da barra lateral são reconstruídas a partir da
referência, em CSS, com os valores medidos:

- **A pincelada dourada** do canto superior esquerdo, com o dourado escuro
  `#864e03`, que é a segunda cor dourada da referência.
- **A granulação cinematográfica**, com a opacidade medida contra a
  legibilidade do texto, e não contra um limite arbitrário.
- **As faixas diagonais**, que na referência são as arestas dos painéis do
  menu.

**A opacidade de cada textura é ajustada até o texto do resumo ficar
legível.** A medição decide, e não a preferência. A regra revista exige
esta medição, e é o critério de aceitação.

**Cada camada de fundo tem o seu tamanho e a sua repetição.** Os longhands
`background-repeat`, `background-size` e `background-attachment` repetem a
lista quando têm menos valores do que camadas. Com uma camada a menos, a
segunda faixa diagonal do fundo ficava com o tamanho e a repetição da
granulação, e as faixas da barra lateral perdiam o passo de 26px, porque o
ladrilho era esticado pela altura da barra.

O fundo do tema Game tem três camadas, e os longhands têm três valores. A
barra lateral tem três camadas, e os longhands têm três valores, com as
faixas a `auto` para que o passo de 26px se mantenha.

### A fotografia

O tratamento cinematográfico mantém-se, com os valores medidos na referência
para a pele e para o traje: a pele iluminada dá `#cda389` e o traje
`#090808`, o que confirma o contraste alto e a dessaturação parcial do
tratamento actual.

Os tokens `--photo-*` são reajustados ao novo fundo, e a moldura circular
mantém-se. O ficheiro `public/images/foto-perfil.jpg` **não é modificado**.

**Todas as cores das camadas da fotografia passam por token**, incluindo a
granulação, que passa a usar `--photo-grain`. Os valores por omissão
pertencem ao tema Comum, para que a fotografia continue igual antes da
mudança.

## Regras

### Preservação

- **O conteúdo não muda.** Nem o texto, nem os títulos, nem a ordem das
  secções, nem os itens do menu, nem os links.
- **Nenhum componente é criado, removido ou reordenado.**
- **Nenhuma rota muda.** Nenhuma dependência de pacote é instalada: a
  Barlow Condensed carrega de uma CDN, como as três fontes actuais.
- **O layout mantém-se.** A barra lateral continua fixa no desktop, a barra
  inferior continua abaixo de 1024px, e a área de conteúdo continua com a
  sua própria barra de rolagem.
- **O `aria-current="page"`, a ordem de tabulação e os alvos de toque de
  44px mantêm-se.**
- **O `alt` da fotografia mantém-se.**

### O tema Comum

- **A identidade do tema Comum não muda de um pixel.** O bloco Comum
  declara os valores actuais de `--font-heading`, `--font-body` e
  `--font-mono`, e o `--nav-shape` por omissão é o `clip-path` actual.
- **A verificação visual compara o antes e o depois**, sobre o build de
  produção.

### Tokens

- **Nenhuma cor fixa nova é introduzida.** Tudo o que é cor passa por token.
- **Os tokens de cor têm nomes semânticos**, e não de cor.
- **Os tokens de tema ficam em `src/styles/themes/`.**
- **O `--nav-shape` tem um valor por omissão** em `src/styles/globals.css`,
  para que a ausência do token não quebre o recorte.

### Acessibilidade

- **O objectivo continua a ser WCAG 2.2 AA.**
- **O contraste é medido**, para cada par da tabela da secção «Identidade
  visual», e tem de atingir 4.5:1 para texto normal e 3:1 para texto grande
  e componente de interface.
- **O `--color-danger` `#702d25` não atinge 3:1**, e por isso é usado só em
  decoração. Quando precisar de ser lido, usa-se o `--color-danger-strong`.
- **O foco continua visível**, com `var(--color-accent)`.
- **O `color-scheme` continua `dark`.**
- **O `prefers-reduced-motion` continua a ser respeitado.**

### Ficheiros e organização

- **`src/styles/themes/game.css` é importado por
  `src/styles/themes/index.css`**, e este é importado por
  `src/styles/globals.css`.
- **A ordem de importação mantém-se.** Os temas vêm depois dos tokens, e
  não antes: com a mesma especificidade, ganha o bloco que vem por último.
- **A Barlow Condensed é carregada em `index.html`**, na mesma tag de
  `<link>` que as outras fontes, com `display=swap`.

## Testes

- `pnpm lint`, `pnpm typecheck` e `pnpm test` passam.
- `pnpm build` gera o artefacto de produção.
- `pnpm test:e2e` passa nos três viewports.
- **Os testes E2E existentes passam sem alteração.** As suites actuais
  verificam a ordem de tabulação, o `aria-current`, os alvos de toque, a
  ausência de overflow e o ficheiro original da fotografia.

### Teste de componente, `src/test/theme.test.tsx`

Verifica:

1. **O menu tem dois temas implementados**, e os outros três continuam
   desativados.
2. **O Game é seleccionável**, e o Comum volta a ser seleccionável.
3. **A selecção persiste**, e um valor inválido é ignorado.
4. **O `localStorage` indisponível não parte a aplicação.**
5. **Os tokens do tema Game são os medidos.** O teste lê
   `getComputedStyle` do `--color-accent` com `data-theme="game"` e verifica
   que é `#df9a02`, e que com `data-theme="comum"` continua `#ff922b`.
6. **O `--nav-shape` existe nos dois temas.**
7. **`axe` não encontra violações**, no componente, com o menu fechado e
   aberto, nos dois temas.

### Teste E2E, `e2e/theme.spec.ts`

Verifica:

1. **O tema Game é seleccionável**, e o `data-theme="game"` fica no
   `<html>`.
2. **A paleta medida é aplicada.** O `--color-accent` calculado é
   `rgb(223, 154, 2)`, e o `--color-bg` é `rgb(6, 5, 5)`.
3. **O item activo é um bloco dourado**, com o texto preto. O fundo
   calculado do link activo é `rgb(223, 154, 2)`, e a cor do texto é
   `rgb(6, 5, 5)`.
4. **A navegação usa a Barlow Condensed.** A família calculada do rótulo do
   item activo contém `Barlow Condensed`.
5. **O tema Comum volta a ser seleccionável**, e a sua paleta é a original.
6. **A selecção persiste** entre recarregamentos e entre páginas.
7. **A fotografia não muda de ficheiro.**
8. **O tema Game não introduz overflow horizontal** em nenhuma das seis
   rotas, nos três viewports.
9. **A navegação continua funcional**: ordem de tabulação, `aria-current` e
   alvos de toque.
10. **Nenhum erro na consola** ao alternar entre os temas.

### Verificação de contraste

O contraste é medido para cada par da tabela da secção «Identidade visual»,
com um script, e tem de atingir 4.5:1 para texto normal e 3:1 para texto
grande e componente de interface.

### Verificação visual

No browser, sobre o build de produção, nos três viewports e nas seis rotas,
nos dois temas:

- a paleta medida do tema Game está aplicada, e o Comum está intacto;
- o item activo é um bloco dourado com texto preto, e o recorte angular é
  visível;
- a navegação usa a Barlow Condensed, em versalete;
- as texturas estão presentes, e o texto do resumo continua legível sobre
  elas;
- a aplicação não tem overflow horizontal.

## Aceitação

- `src/styles/themes/game.css` existe, com os valores medidos da secção
  «Identidade visual», e `src/styles/themes/index.css` importa-o.
- **A paleta medida está aplicada e verificada**, com as razões de contraste
  da tabela.
- **O item activo do tema Game é um bloco dourado** (`#df9a02`) com texto
  preto (`#060505`), medidos no browser.
- **O `clip-path` do item activo vem de `--nav-shape`**, e o valor por
  omissão produz o recorte actual.
- **`--font-display` existe**, e o tema Comum não o usa.
- **A Barlow Condensed é carregada do Google Fonts**, e a navegação do tema
  Game usa-a.
- **O tema Comum não muda de aspecto**, verificado por comparação visual
  sobre o build de produção.
- **O conteúdo, a estrutura, o layout, a navegação e o comportamento estão
  intactos.** Os testes E2E existentes passam sem alteração.
- **`docs/projeto.md` reflecte a regra de efeitos revista** e a nova
  identidade do tema Game.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e`
  passam nos três viewports.

## Riscos

- **As texturas da referência competem com o texto.** A TASK-016 atenuou-as
  exactamente por isso. A mitigação é a medição de legibilidade: a
  opacidade de cada textura é ajustada até o texto do resumo ficar legível.
  **A medição decide, e não a preferência.**
- **A Barlow Condensed aumenta o peso do carregamento.** É uma família com
  quatro pesos, carregada de uma CDN com `display=swap`. O orçamento de
  bundle não é afectado, porque a fonte não é empacotada.
- **Mover a tipografia para os blocos de tema quebra o tema Comum.** O
  bloco Comum declara os valores actuais, e a verificação visual compara o
  antes e o depois.
- **O `clip-path` como token não é suportado em algum browser.** O valor
  por omissão garante que a ausência do token não deixe o item sem recorte.
- **O `--color-danger` `#702d25` dá 2.03:1.** É mais baixo que o valor
  actual, e por isso a regra de uso decorativo fica mais apertada. O
  `--color-danger-strong` fica reservado para quando o vermelho tem de ser
  lido.
- **O item activo dourado pode falhar o contraste com o texto.** A medição
  dá 8.49:1, que passa. **A medição final decide**, e o `--color-on-accent`
  é corrigido até atingir o mínimo.

## Exclusões

- **A arte da referência não é reproduzida.** O personagem, a cidade e as
  árvores vermelhas são fotografia de arte, não interface. Não são
  extraíveis como tema.
- **Não se implementam os temas Quadrinhos HQ, Vaporwave e Blueprint.**
  Continuam anunciados e desativados.
- **Não se redesenha, reestrutura ou reconstrói o portfólio.**
- **Não se criam secções, nem rotas, nem itens de menu.**
- **Não se modificam os conteúdos**, nem os textos, nem os dados.
- **Não se modifica `public/images/foto-perfil.jpg`**, nem qualquer outro
  ficheiro de imagem. O efeito é todo em CSS.
- **Não se instalam dependências de pacote.** A Barlow Condensed carrega de
  uma CDN.
- **Não se alteram as rotas, o router nem o layout raíz.**
- **Não se alteram `src/data/` nem `src/content/`.**
- **Não se altera a identidade do tema Comum.**
- **Não se altera o estado da TASK-016**, que fica intacta com o seu estado
  `VERIFIED`.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE (entrada: a medição dos pixels
  da referência, registada na secção «Contexto»; saída: o tema Game com a
  paleta medida, o item activo invertido, o recorte tokenizado e a
  Barlow Condensed; erros: um contraste insuficiente é corrigido até
  atingir o mínimo, e uma textura que degrade a legibilidade é atenuada
  até o texto ficar legível)
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE (a paleta, os
  dois dourados, o contraste mínimo, a fonte, os pesos, o valor por omissão
  de `--nav-shape` e a regra de efeitos revista estão decididos; o conteúdo
  e a estrutura estão intactos, e não há decisões por tomar)
