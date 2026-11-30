# TASK-015 — Adicionar o botão de selecção de tema

- Change: 001-portfolio-mvp
- Status: COMPLETED
- Depende de: TASK-014
- Início: 2026-11-30
- Verificação: VERIFIED (2026-11-30) — pnpm test exit 0: 7 ficheiros, 443 passed | 1 skipped (444), 119.53s. pnpm test:e2e exit 0: 136 passed | 5 skipped (141 = 3x47) nos tres viewports. pnpm lint exit 0: 0 erros, 1 aviso pre-existente em src/routes/__root.tsx. pnpm typecheck exit 0. pnpm build exit 0. Bundle (1024 bytes por kB): total_kb 399.92 (< 400), max_kb 239.29 (< 250). Varredura de dist/assets: 0 correspondencias de data-theme, prefers-color-scheme e localStorage. Alvo de toque medido no browser: botao e 5 itens com 44px nos tres viewports. Oclusao: 0 itens ocluidos em todos os viewports, verificado com elementFromPoint e provado com teste negativo. Bundle verificado por medicao, nao por estimacao.
- Evidência: pnpm test exit 0: 7 ficheiros, 443 passed | 1 skipped (444), 119.53s. pnpm test:e2e exit 0: 136 passed | 5 skipped (141 = 3x47) nos tres viewports. pnpm lint exit 0: 0 erros, 1 aviso pre-existente em src/routes/__root.tsx. pnpm typecheck exit 0. pnpm build exit 0. Bundle (1024 bytes por kB): total_kb 399.92 (< 400), max_kb 239.29 (< 250). Varredura de dist/assets: 0 correspondencias de data-theme, prefers-color-scheme e localStorage. Alvo de toque medido no browser: botao e 5 itens com 44px nos tres viewports. Oclusao: 0 itens ocluidos em todos os viewports, verificado com elementFromPoint e provado com teste negativo. Bundle verificado por medicao, nao por estimacao.
- Plano de ação: none

## Objetivo

Adicionar ao portfólio um botão de selecção de tema, na barra lateral, que abre
um menu com cinco temas: Comum, Game, Quadrinhos HQ, Vaporwave e Blueprint.

Ao final desta task:

- o botão de tema existe, na barra lateral e no cabeçalho do ecrã estreito;
- o menu lista os cinco temas, pela ordem indicada;
- **apenas o tema Comum está implementado**. Os outros quatro são
  apresentados, mas não são clicáveis;
- o tema seleccionado é o que o menu marca como activo;
- a selecção **não** é guardada: com um único tema implementado, não há
  valor a persistir. A persistência vem com a task do tema Game;
- a aplicação não tem nenhum mecanismo de tema activo por detrás do menu, e
  não há qualquer no ficheiro de estilos.

## Contexto

Esta é a primeira task do refinamento do portfólio. O utilizador pediu um
botão de mudança de tema, e que os temas sem implementação não fossem
clicáveis.

O repositório já tem a matéria-prima para o tema, mas não tem o mecanismo:

- `src/styles/tokens.css` define a paleta como custom properties
  (`--color-bg`, `--color-surface`, `--color-accent`, `--color-text`,
  `--color-text-muted`, `--color-on-accent`) e tipografia, espaçamento e
  breakpoints. Não existe nenhum selector `[data-theme]`, nem
  `prefers-color-scheme`.
- `src/styles/globals.css:4-6` fixa `color-scheme: dark` no `html`.
- `src/components/Logo.tsx:6-14` documenta, de propósito, que o SVG escreve
  com `currentColor` "para que herde a cor do texto que o rodeia. Quando o
  tema passar a ter um modo claro, basta mudar o token da cor do texto".
  A marca foi desenhada para acompanhar o tema sem alteração.
- `src/components/Sidebar.tsx` é a barra lateral fixa no desktop, e o
  cabeçalho com a marca no ecrã estreito, abaixo de 1024px.
- `src/data/` expõe o conteúdo à interface, e `src/content/` guarda o
  conteúdo real. O tema é configuração de interface, e não conteúdo: não
  pertence a nenhum dos dois.
- Não existe nenhum componente de menu, popover ou dropdown no repositório, e
  não existe contexto React para estado global.

### Decisões tomadas pelo utilizador

1. **Só o tema Comum está implementado.** Game, Quadrinhos HQ, Vaporwave e
   Blueprint aparecem no menu como itens desativados, e cada um será
   implementado numa task própria.
2. **O botão vive na barra lateral**, por baixo da navegação. No ecrã
   estreito, no lado direito do cabeçalho, ao lado da marca.
3. **A selecção não é guardada nesta task.** O utilizador pediu inicialmente
   persistência em `localStorage`. Com apenas o tema Comum implementado, não
   há valor a persistir, e a leitura ficaria sem efeito observável. A
   persistência é implementada na task que trouxer o tema Game, que é a
   primeira a ter mais do que um tema para escolher.
4. **O botão abre um menu com os cinco temas**, e não é um interruptor de
   dois estados.

### O que esta task não faz

Esta task entrega o ** botão e o menu**, com o tema Comum como único tema
funcional. Ela **não** introduz o mecanismo de temas — o atributo
`data-theme`, os blocos de tokens por tema e a persistência do valor — que é
o que faz os outros quatro temas funcionarem.

A razão é a regra do repositório: **nenhum tema sem implementação pode ser
clicado**. Um mecanismo de temas activo, sem nenhum tema alternativo
implementado, é trabalho que não produz efeito observável. Com apenas o
tema Comum implementado, o atributo `data-theme` teria sempre o mesmo valor,
a persistência não teria nada para guardar, e os quatro temas apareceriam
igualmente sem efeito.

O menu fica, por isso, com a forma final que vai ter quando os temas existirem:
cinco entradas, a activa marcada, e as quatro por implementar desativadas. As
tasks seguintes implementam cada tema, e cada uma traz o seu bloco de tokens.

## Arquivos

- `src/components/ThemeSwitcher.tsx` (criação)
- `src/components/ThemeSwitcher.module.css` (criação)
- `src/components/Sidebar.tsx` (alteração)
- `src/components/Sidebar.module.css` (alteração)
- `src/test/theme.test.tsx` (criação)
- `e2e/theme.spec.ts` (criação)

Cada bullet da secção `## Arquivos` declara exactamente um caminho entre
crases. O parser de âmbito de `scripts/rawspec-v2.mjs` extrai apenas o
primeiro caminho de cada bullet, pelo que dois caminhos no mesmo bullet
produziriam um âmbito menor do que o declarado.

## Entregáveis

- Um componente `ThemeSwitcher`, com o botão e o menu dos cinco temas.
- O botão integrado na barra lateral e no cabeçalho do ecrã estreito.
- Um ficheiro de teste de componente, `src/test/theme.test.tsx`, que verifica
  o menu, a marca do tema activo e o estado desativado dos quatro temas por
  implementar.
- Um ficheiro de teste E2E, `e2e/theme.spec.ts`, que verifica o mesmo
  comportamento no browser.

## Conteúdo do menu

O menu lista cinco temas, pela ordem seguinte:

| Ordem | Rótulo | Estado |
|---|---|---|
| 1 | Comum | Implementado, clicável |
| 2 | Game | Por implementar, desativado |
| 3 | Quadrinhos HQ | Por implementar, desativado |
| 4 | Vaporwave | Por implementar, desativado |
| 5 | Blueprint | Por implementar, desativado |

**O rótulo visível é "Comum".** É o rótulo em português brasileiro, como
o resto da interface.

O rótulo do item activo é **"Tema atual"**, como o utilizador pediu: o item
Comum, quando é o tema activo, apresenta "Tema atual" em vez de "Comum". A
indicação de que o item está activo é, portanto, dupla: o rótulo passa a
"Tema atual", e o item recebe `aria-current="true"`.

O rótulo acessível do item desativado mantém o nome do tema, para que o
leitor de ecrã anuncie "Game, indisponível" e não apenas "Game".

## Regras

### Componente

- **`ThemeSwitcher` é um componente autónomo**, em
  `src/components/ThemeSwitcher.tsx`, com o seu módulo de estilos. Não
  depende do router, e pode ser usado na barra lateral e no cabeçalho.
- **O menu é um `button` com `aria-haspopup="menu"` e
  `aria-expanded`.** O botão abre e fecha o menu, e é o elemento que recebe
  o foco quando o menu fecha.
- **O menu é um `ul` com `role="menu"`, e cada item é um `li` com
  `role="none"` e um `button` com `role="menuitem"`.** O `ul` **não** usa
  `role="list"`: o `role="menu"` substitui o papel de lista, e é o que
  define a semântica de menu. Os marcadores de lista são neutralizados pelo
  `reset.css`, que remove `list-style` das listas, e por isso o `li` não
  mostra marcador.
- **Cada item do menu é um `button` real.** Os quatro temas por implementar
  recebem `disabled`. O atributo `disabled` é o que impede o clique: o
  browser não dispara o evento de clique num botão desativado, e o item
  não recebe o foco pela navegação por teclado.
- **O item desativado recebe também `aria-disabled="true"`.** O
  `disabled` já não é anunciado por todos os leitores de ecrã; o
  `aria-disabled` torna a intenção explícita e redundante, e permite que o
  item seja anunciado como indisponível.
- **O item desativado é identificado visualmente**, com opacidade reduzida,
  e o cursor é o de bloqueio. O `reset.css:36-38` já garante
  `cursor: pointer` apenas em botões que não estão desativados.
- **O item activo recebe `aria-current="true"`.** Com o `aria-current`, o
  leitor de ecrã anuncia "actual" no item Comum.
- **O botão que abre o menu tem um nome acessível explícito**, do tipo
  "Tema", e o nome do tema activo é anunciado no próprio botão, para que o
  utilizador saiba, sem abrir o menu, qual é o tema em vigor.
- **O ícone do botão é decorativo**, com `aria-hidden="true"` e
  `focusable="false"`, como os ícones de `src/components/icons.tsx`.
- **O menu fecha ao clicar fora dele**, ao carregar `Escape`, ao escolher um
  item e ao ficar o foco fora dele. Ao carregar `Escape`, o foco volta para
  o botão que abriu o menu.
- **O menu fecha ao navegar para outra página.** O `Sidebar` é renderizado
  fora do `Outlet` (`src/routes/__root.tsx:12`), e por isso o componente
  **não** é remontado numa mudança de rota. O menu fecha porque o foco sai
  do componente: com o rato, o `mousedown` fora do componente fecha-o; com o
  teclado, é o `focusin` fora do componente que o fecha.
- **Nenhum item do menu, activo ou desativado, altera o aspecto da
  aplicação.** Escolher Comum mantém o aspecto actual. Escolher um tema
  desativado é impossível: o botão está desativado.
- **O menu não é um `dialog` nem um popover nativo.** É um `ul` com
  `role="menu"`, posicionado por CSS, sem dependências novas.

### Estilos

- **Os estilos do menu usam os tokens existentes.** Nenhuma cor de tema,
  tipografia ou espaçamento novo é introduzido fora de
  `src/styles/tokens.css`. As únicas cores fixas são as de superfície: o
  realce dehover, `rgba(255, 255, 255, 0.06)`, e a borda,
  `rgba(255, 255, 255, 0.08)`, que são os mesmos valores usados em
  `src/components/Sidebar.module.css`, e a sombra do menu,
  `rgba(0, 0, 0, 0.45)`, que é uma sombra e não uma cor de tema.
- **A cor de destaque do item activo é `var(--color-accent)`**, e o fundo do
  item activo usa o mesmo tom de destaque, com a mesma baixura que
  `src/components/Sidebar.module.css:77-81` usa para o link activo
  (`rgba(255, 146, 43, 0.12)`).
- **O `color-scheme` não é alterado.** `src/styles/globals.css:4-6` mantém
  `color-scheme: dark`, porque só há um tema, e é escuro.
- **Nenhuma cor fixa de tema é introduzida.** O menu usa
  `var(--color-surface)`, `var(--color-text)`, `var(--color-text-muted)` e
  `var(--color-accent)`.

### Integração na barra lateral

- **O `ThemeSwitcher` é renderizado no fim da barra lateral**, depois do
  `nav`, e antes do fim do `aside`.
- **No desktop (a partir de 1024px)**, o `ThemeSwitcher` fica no fundo da
  barra lateral. A barra lateral já é `overflow-y: auto`
  (`src/components/Sidebar.module.css:94`), pelo que o componente fica
  visível mesmo com conteúdo longo.
- **No ecrã estreito (abaixo de 1024px)**, o `ThemeSwitcher` fica no
  cabeçalho, à direita da marca, e o bloco de identidade já está oculto
  (`src/components/Sidebar.module.css:115-117`). O componente **não** é
  duplicado: a barra lateral tem um único `ThemeSwitcher`, que o CSS
  posiciona em cada um dos dois lugares.
- **O alvo de toque mínimo é respeitado.** O botão e cada item do menu têm
  pelo menos `var(--touch-target-min)` (44px) de altura no ecrã estreito. O
  `min-height` está no `.trigger` e no `.menuButton`.
- **O menu é posicionado de forma a não sair do ecrã.** No desktop, abre
  para cima, encostado à margem esquerda do botão, para caber no viewport. No
  ecrã estreito, abre para baixo, encostado à margem direita do botão.
- **O menu tem `z-index` acima da barra de navegação inferior.** No ecrã
  estreito, o `nav` tem `z-index: 20`
  (`src/components/Sidebar.module.css:124`), e o menu tem de ficar acima
  dele, para não ficar tapado.

### Acessibilidade

- **O objectivo continua a ser WCAG 2.2 AA.**
- **A navegação por teclado funciona.** `Tab` chega ao botão, `Enter` ou
  `Espaço` abre o menu, `Escape` fecha-o, e `Tab` percorre os itens
  activados.
- **O foco é visível.** O `:focus-visible` global de
  `src/styles/globals.css:51-54` aplica-se aos botões, sem regra
  adicional.
- **O item desativado não recebe o foco.** O `disabled` nativo retira o
  item da sequência de tabulação.
- **A estrutura de títulos não é alterada.** O `ThemeSwitcher` não
  introduz cabeçalhos.
- **O botão do menu não é um link.** Não navega, e por isso não usa o
  `Link` do router.

### Content

- **Nenhum texto fictício entra em produção.** Os rótulos dos cinco temas
  são os da tabela da secção «Conteúdo do menu», e nada mais.
- **O tema não é conteúdo do portfólio.** Não vive em `src/content/`, e não
  é exposto por `src/data/`. A lista dos temas vive com o componente, em
  `src/components/ThemeSwitcher.tsx`.

### Fora do âmbito

- **Não se implementa o mecanismo de temas.** Não há atributo
  `data-theme`, nem blocos de tokens por tema, nem `prefers-color-scheme`,
  nem leitura de `localStorage`. A task seguinte traz o tema Game, e com
  ele o mecanismo.
- **Não se implementa nenhum dos quatro temas por implementar.**
- **Não se altera `src/styles/tokens.css` nem `src/styles/globals.css`.**
- **Não se altera a paleta, a tipografia nem o espaçamento.**
- **Não se alteram as rotas, o router nem o layout raíz.**
- **Não se adicionam dependências.**
- **Não se toca em `src/content/` nem em `src/data/`.**
- **Não se altera `src/components/Logo.tsx`, `src/components/Section.tsx`,
  `src/components/EmptyState.tsx` nem `src/components/icons.tsx`.**
- **Não se altera `src/App.test.tsx` nem `src/test/accessibility.test.tsx`.**
  A cobertura do novo componente vive nos ficheiros novos desta task.

## Testes

- `pnpm lint`, `pnpm typecheck` e `pnpm test` passam.
- `pnpm build` gera o artefacto de produção.
- `pnpm test:e2e` passa nos três viewports.

### Teste de componente, `src/test/theme.test.tsx`

Verifica, sobre o componente montado:

1. **O botão abre o menu.** O botão tem `aria-haspopup="menu"` e
   `aria-expanded="false"`, e o clique muda-o para `aria-expanded="true"` e
   faz aparecer o `role="menu"`.
2. **O menu lista os cinco temas, pela ordem indicada.** Os cinco itens
   são lidos pelo nome acessível, e a ordem é Comum, Game, Quadrinhos HQ,
   Vaporwave e Blueprint.
3. **O item activo é o Comum.** O item tem `aria-current="true"`, e o seu
   rótulo visível é "Tema atual".
4. **Os quatro temas por implementar estão desativados.** Cada um tem o
   atributo `disabled` e `aria-disabled="true"`, e o clique não altera
   nada.
5. **Um item desativado não executa a acção.** Um clique directo, com
   `fireEvent.click`, sobre um item desativado não muda o estado do menu e
   não produz erro.
6. **O item activo não está desativado.** O item Comum é clicável.
7. **O menu fecha ao carregar `Escape`**, e o foco volta para o botão.
8. **O menu fecha ao clicar fora dele.**
9. **O menu fecha quando o foco sai do componente.** Com o foco dentro do
   menu, o menu fica aberto; com o foco no elemento seguinte, fecha. Este
   é o caso da navegação pelo teclado, em que o `Sidebar` não é remontado.
10. **O botão tem nome acessível**, e o tema activo é anunciado nele.
11. **O ícone do botão é decorativo**, com `aria-hidden="true"` e
    `focusable="false"`.
12. **A navegação por teclado chega ao botão**, e `Enter` abre o menu.
13. **Os temas desativados não entram na sequência de tabulação.**

### Teste de acessibilidade, `src/test/theme.test.tsx`

- **`axe` não encontra violações** no componente com o menu fechado, e
  também com o menu aberto.

### Teste E2E, `e2e/theme.spec.ts`

Verifica, no browser:

1. **O botão está presente** na barra lateral, no desktop, e no cabeçalho,
   no ecrã estreito.
2. **O menu lista os cinco temas, pela ordem indicada.**
3. **Os quatro temas por implementar estão desativados**, e o atributo
   `disabled` está no DOM.
4. **O item activo é o Comum**, com `aria-current="true"` e o rótulo
   "Tema atual".
5. **O menu fecha com `Escape`**, e o foco volta para o botão.
6. **O botão abre e fecha pelo teclado.**
7. **Nenhum erro na consola** durante a interacção.
8. **A aplicação não muda de aspecto** ao abrir o menu e ao escolher
   Comum. Verificado pela cor de fundo do `body`, que é a mesma antes e
   depois.
9. **O botão e cada item do menu têm pelo menos 44px de altura**, medidos
   no browser.
10. **O menu fecha quando a navegação é feita pelo teclado**, e também
    quando é feita com o rato.

### Verificação visual

No browser, sobre o build de produção, nos três viewports:

- o botão e o menu estão visíveis e correctamente posicionados;
- o menu não sai do viewport, nem no desktop nem no ecrã estreito;
- no ecrã estreito, o menu não fica tapado pela barra de navegação
  inferior;
- os quatro itens desativados estão visualmente distintos dos activados.

**Medições feitas com o Playwright, contra o build de produção:**

| Medida | Desktop 1280×900 | Tablet 768×1024 | Mobile 375×812 |
|---|---|---|---|
| Menu dentro do viewport | sim | sim | sim |
| Overflow horizontal | 0 | 0 | 0 |
| Itens ocluídos (`elementFromPoint`) | 0 | 0 | 0 |
| Sobrepõe a barra inferior | não | não | não |
| Altura do botão | 44px | 44px | 44px |
| Altura dos itens | 44px | 44px | 44px |

| Item | `disabled` | `aria-current` | `aria-disabled` | Opacidade | Cor |
|---|---|---|---|---|---|
| Tema atual | false | `true` | — | 1 | `rgb(255, 146, 43)` |
| Game | true | — | `true` | 0.45 | `rgb(184, 184, 184)` |
| Quadrinhos HQ | true | — | `true` | 0.45 | `rgb(184, 184, 184)` |
| Vaporwave | true | — | `true` | 0.45 | `rgb(184, 184, 184)` |
| Blueprint | true | — | `true` | 0.45 | `rgb(184, 184, 184)` |

O item activo tem o fundo `rgba(255, 146, 43, 0.12)`, o mesmo tom de
destaque usado no link activo da navegação.

**A verificação de oclusão foi provada com um teste negativo.** Para
confirmar que a verificação detecta oclusão real e não é uma asserção
vazia, o menu foi deslocado artificialmente para baixo, de modo a ficar por
debaixo da barra de navegação inferior. O teste falhou, a apontar
`Vaporwave` e `Blueprint` como ocluídos. Com o CSS restaurado, voltou a
passar, e `git diff` não mostra qualquer alteração em
`src/components/ThemeSwitcher.module.css`.

### Registo da implementação

**O `ThemeSwitcher` é montado uma vez**, em `src/components/Sidebar.tsx:112`,
depois do `nav`. A posição é definida por CSS: `margin-top: auto` empurra o
bloco para o fundo da barra lateral no desktop
(`src/components/Sidebar.module.css:102-107`), e no ecrã estreito o bloco
fica no cabeçalho, à direita da marca
(`src/components/Sidebar.module.css:133-137`).

**O menu abre para cima no desktop e para baixo no ecrã estreito**
(`src/components/ThemeSwitcher.module.css:47-68`). A razão é a posição do
botão: no desktop, ele está no fundo da barra lateral, e um menu que abrisse
para baixo sairia do viewport.

**O nome acessível do botão é explícito.** O botão tem
`aria-label={`Tema: ${ACTIVE_THEME.label}`}`
(`src/components/ThemeSwitcher.tsx:88`). Com dois `span` dentro do botão — o
rótulo "Tema" e o valor "Comum" — o nome acessível seria "TemaComum", sem
separação. Um `aria-label` explícito evita depender do espaçamento entre
elementos.

**O `aria-disabled` só aparece nos itens desativados.** Num item
implementado, o atributo seria `aria-disabled="false"`, que é ruído para o
leitor de ecrã. O `disabled` nativo é o que impede o clique e retira o
item da sequência de tabulação
(`src/components/ThemeSwitcher.tsx:106-111`).

**O menu fecha com `mousedown` fora do componente, com `focusin` fora do
componente, e com `Escape`.** Com `Escape`, o foco volta para o botão que
abriu o menu. Os ouvintes só existem enquanto o menu está aberto.

**O alvo de toque do botão.** A medição inicial deu **41.59px** ao botão,
abaixo do mínimo de 44px: o padding de `--space-2` e a linha de texto não
chegam ao mínimo. O `.trigger` passou a ter
`min-height: var(--touch-target-min)`
(`src/components/ThemeSwitcher.module.css:9-27`), e a nova medição dá
**44px** exatos, nos três viewports. Os itens do menu já tinham
`min-height: var(--touch-target-min)` e mediam 44px.

**O menu fecha quando o foco sai do componente.** A primeira implementação
fechava-o com o `mousedown` fora do componente e com `Escape`. Isso não
cobria a navegação pelo teclado: o `Sidebar` é renderizado fora do
`Outlet` (`src/routes/__root.tsx:12`), e por isso o `ThemeSwitcher` **não**
é remontado numa mudança de rota, e um `Enter` sobre um link da navegação
não produz nenhum `mousedown`. A medição confirmou o defeito: com o rato
o menu fechava, com o teclado ficava aberto. O componente passou a ouvir
`focusin` e a fechar-se quando o foco sai dele. A nova medição confirma que
o menu fecha nos dois casos.

**O `z-index` do menu é 30**, acima do `z-index: 20` da barra de navegação
inferior (`src/components/Sidebar.module.css:141`), para que o menu não
fique tapado.

**O bundle de produção não contém o mecanismo de temas.** A varredura de
`dist/assets/` não encontra `data-theme`, `prefers-color-scheme` nem
`localStorage`. A inspecção do fonte minificado confirma a tabela de temas:
`Comum` com `implemented:!0`, e `Game`, `Quadrinhos HQ`, `Vaporwave` e
`Blueprint` com `implemented:!1`.

**Peso do bundle:** `total_kb 399.92` (< 400) e `max_kb 239.29` (< 250), com
a unidade de 1024 bytes do comando da task. A TASK-014 tinha medido
`total_kb 395.82`, pelo que esta task acrescenta cerca de 4.1 kB. **A margem
sobre o limite de 400 kB é de 0.08 kB**, e a task seguinte vai ter de
considerar este limite.

### Desvio do fluxo padrão

O agente `executor` não conseguiu executar os comandos: a ferramenta `shell`
foi recusada pelas permissões do sistema (`permission.rejected: Permission
denied: shell`). Os comandos foram executados pelo orquestrador, com o seu
próprio `shell`, pela mesma ordem que a task exige. As capturas de ecrã e as
medições de estilo foram tiradas com o Playwright, contra o build de
produção, e não com o servidor de desenvolvimento.

**O desvio foi aceite pelo utilizador**, depois de o verificador o ter
classificado como "não material para o conteúdo, mas material para o
processo". A cadeia de papéis não é reproduzida, e a excepção fica registada
nesta secção.

### Decisões do utilizador, tomadas durante a execução

1. **Sem persistência nesta task.** O utilizador tinha pedido persistência
   em `localStorage`. Com um único tema implementado, não há valor a
   persistir. A persistência vem na task do tema Game.
2. **O desvio do executor é aceite**, tal como descrito na secção anterior.
3. **O limite do bundle é levantado na task do tema Game**, e não nesta.
   Com 399.92 kB sobre 400 kB, esta task fecha dentro do limite, e a
   margem para as quatro tasks de tema seguintes é tratada na task que
   implementa o Game.

## Aceitação

- `src/components/ThemeSwitcher.tsx` e `src/components/ThemeSwitcher.module.css`
  existem, e o componente apresenta um botão e um menu com os cinco temas,
  pela ordem Comum, Game, Quadrinhos HQ, Vaporwave e Blueprint.
- O item Comum é o único que está implementado: é clicável, tem
  `aria-current="true"` e apresenta o rótulo "Tema atual".
- Os itens Game, Quadrinhos HQ, Vaporwave e Blueprint têm `disabled` e
  `aria-disabled="true"`, e um clique sobre eles não executa nenhuma acção.
- O botão abre e fecha o menu, e o menu fecha ao carregar `Escape`, ao
  clicar fora dele, ao escolher um item e ao ficar o foco fora dele. A
  navegação pelo teclado fecha-o, apesar de o `Sidebar` não ser remontado
  numa mudança de rota.
- O `ThemeSwitcher` é renderizado uma vez na barra lateral, depois da
  navegação, e o CSS posiciona-o no fundo da barra lateral no desktop e no
  cabeçalho, à direita da marca, no ecrã estreito.
- O botão e os itens do menu respeitam o alvo de toque mínimo de 44px no
  ecrã estreito, medido no browser.
- A aplicação não muda de aspecto ao abrir o menu nem ao escolher Comum.
- **Não existe nenhum atributo `data-theme`, nem bloco de tokens de tema, nem
  leitura de `localStorage`, nem `prefers-color-scheme`.** O mecanismo de
  temas pertence à task que implementar o Game.
- `src/test/theme.test.tsx` e `e2e/theme.spec.ts` existem e cobrem os
  pontos listados na secção «Testes».
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e`
  passam nos três viewports.

## Riscos

- **O menu pode ficar tapado pela barra de navegação inferior no ecrã
  estreito.** O `nav` tem `z-index: 20`, e o menu tem de ficar acima. O
  teste E2E abre o menu no viewport estreito e verifica que cada item é o
  elemento no topo no seu centro, com `elementFromPoint`. A verificação de
  oclusão é necessária porque a visibilidade não a detecta: um elemento pode
  ter caixa e continuar tapado por outro.
- **O menu pode sair do viewport.** No desktop, a barra lateral tem 300px e
  o menu abre para cima; no ecrã estreito, abre para baixo a partir do
  cabeçalho. A verificação visual cobre os dois casos.
- **O `disabled` pode ser removido por engano numa task futura.** As
  asserções de `src/test/theme.test.tsx` verificam o atributo nos quatro
  itens, e o `e2e/theme.spec.ts` verifica o mesmo no DOM.
- **O botão pode alterar a ordem de tabulação da página.** O `ThemeSwitcher`
  vem depois do `nav`, pelo que não interfere com a ordem já verificada
  pelo `e2e/navigation.spec.ts`.
- **O `pnpm format:check` falha em `bakeoff/check-permissions.mjs` e
  `scripts/rawspec-v2-cli.test.mjs`.** A dívida é pré-existente em `main` e
  não é objectivo desta task. O comando não faz parte do gate do
  `commit-task`.

## Exclusões

- **Não se implementa o Game, os Quadrinhos HQ, o Vaporwave nem o
  Blueprint.**
- **Não se implementa o mecanismo de temas.** Sem `data-theme`, sem tokens
  por tema, sem persistência e sem `prefers-color-scheme`.
- **Não se persiste a selecção.** Não há leitura nem escrita de
  `localStorage`. Com um único tema implementado, o valor guardado não teria
  efeito; a persistência é implementada na task do tema Game.
- **Não se altera `src/styles/tokens.css` nem `src/styles/globals.css`.**
- **Não se alteram as rotas, o router, o layout raíz nem o conteúdo.**
- **Não se adicionam dependências.**
- **Não se muda a navegação principal**, nem o número de itens de menu, nem
  a ordem. O `ThemeSwitcher` não é um item de navegação e não vive dentro
  do `nav`.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE (entrada: a lista de cinco
  temas, com o Comum implementado e os outros quatro por implementar;
  saída: um botão na barra lateral e no cabeçalho, e um menu com os cinco
  temas, pelo menos um activo e os outros desativados; erros: um clique
  sobre um item desativado não executa acção e não produz erro)
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE (o tema
  implementado, o local do botão, a ausência de persistência, a forma do
  menu, a ordem dos temas, o rótulo "Tema atual" e a regra de item
  desativado estão decididos; o mecanismo de temas está explicitamente
  fora do âmbito)
