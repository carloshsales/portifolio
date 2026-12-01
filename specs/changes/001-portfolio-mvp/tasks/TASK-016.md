# TASK-016 — Criar o tema Game

- Change: 001-portfolio-mvp
- Status: COMPLETED
- Depende de: TASK-015
- Início: 2026-11-30
- Verificação: VERIFIED (2026-11-30) — pnpm test exit 0: 7 ficheiros, 454 passed | 1 skipped (455), 121.19s. pnpm test:e2e exit 0: 169 passed | 5 skipped nos tres viewports. pnpm lint exit 0: 0 erros, 1 aviso pre-existente em src/routes/__root.tsx. pnpm typecheck exit 0. pnpm build exit 0. Bundle (1024 bytes por kB): total_kb 405.77 (limite levantado para 450), max_kb 240.37 (< 250). Contraste medido no tema Game: texto 15.55, secundario 5.17 sobre o fundo, destaque 11.20, sobre o destaque 11.20; o vermelho decorativo da 2.36 e fica reservado a decoracao. Verificacao visual no browser, nos tres viewports e nas seis rotas, nos dois temas: paleta Game aplicada, tema Comum intacto (borda de 3px, filtro neutro, sem textura), fotografia a 240px, sem erros na consola. Nenhuma cor fixa fora dos ficheiros de token.
- Evidência: pnpm test exit 0: 7 ficheiros, 454 passed | 1 skipped (455), 121.19s. pnpm test:e2e exit 0: 169 passed | 5 skipped nos tres viewports. pnpm lint exit 0: 0 erros, 1 aviso pre-existente em src/routes/__root.tsx. pnpm typecheck exit 0. pnpm build exit 0. Bundle (1024 bytes por kB): total_kb 405.77 (limite levantado para 450), max_kb 240.37 (< 250). Contraste medido no tema Game: texto 15.55, secundario 5.17 sobre o fundo, destaque 11.20, sobre o destaque 11.20; o vermelho decorativo da 2.36 e fica reservado a decoracao. Verificacao visual no browser, nos tres viewports e nas seis rotas, nos dois temas: paleta Game aplicada, tema Comum intacto (borda de 3px, filtro neutro, sem textura), fotografia a 240px, sem erros na consola. Nenhuma cor fixa fora dos ficheiros de token.
- Plano de ação: none

## Objetivo

Criar o tema **Game**, inspirado na identidade artística de RPGs japoneses
modernos, e torná-lo seleccionável no menu de temas.

Ao final desta task:

- o menu de temas tem dois temas implementados: **Comum** e **Game**;
- escolher **Game** aplica a identidade visual descrita à interface, e
  escolher **Comum** repõe a identidade actual;
- a selecção é guardada em `localStorage` e reposta no carregamento seguinte;
- **todo o conteúdo, a estrutura, o layout, a navegação e o
  comportamento do portfólio permanecem exactamente iguais**. Só a
  apresentação muda;
- a fotografia pessoal recebe o tratamento cinematográfico descrito, por
  CSS, **sem modificar o ficheiro original**.

## Contexto

A TASK-015 entregou o botão de selecção de tema, com cinco temas
anunciados e apenas o **Comum** implementado. Os outros quatro — Game,
Quadrinhos HQ, Vaporwave e Blueprint — aparecem desativados, e cada um é
implementado numa task própria.

Esta é a task do primeiro tema a sério, e portanto a primeira a trazer o
**mecanismo de temas**, que a TASK-015 explicitamente deixou de fora:

- o atributo `data-theme` no `<html>`;
- os blocos de tokens por tema;
- a leitura e a escrita de `localStorage`.

### O que existe hoje

**Tokens.** `src/styles/tokens.css` define a paleta como custom properties
no `:root`: `--color-bg`, `--color-surface`, `--color-accent`,
`--color-text`, `--color-text-muted` e `--color-on-accent`. A tipografia
(`--font-heading`, `--font-body`, `--font-mono`), os pesos, as escalas de
texto, o espaçamento, os breakpoints, o foco e o alvo de toque vivem no
mesmo ficheiro.

**Consumo dos tokens.** Os componentes consomem os tokens, e não cores
fixas. Esta é a razão pela qual um tema novo é uma mudança concentrada:
trocar os tokens troca a identidade visual de toda a interface.

**Excepções conhecidas.** Há cores fixas, com a forma `rgba(255, 255, 255,
0.06)`, `rgba(255, 255, 255, 0.08)` e `rgba(255, 146, 43, 0.12)`, em 12
lugares, sem token que as represente:

| Ficheiro | Linhas | Uso |
|---|---|---|
| `src/components/Sidebar.module.css` | 73, 78, 93, 115, 147 | hover, item activo, bordas |
| `src/components/ThemeSwitcher.module.css` | 29, 54, 99, 104 | hover, borda, item activo |
| `src/sections/Projects/Projects.module.css` | 15, 24, 46 | borda do cartão, hover, etiqueta |
| `src/sections/Games/Games.module.css` | 15, 24, 54 | idem |
| `src/sections/Articles/Articles.module.css` | 15, 24, 53 | idem |
| `src/sections/Experiments/Experiments.module.css` | 15, 24, 46 | idem |
| `src/sections/Skills/Skills.module.css` | 29, 56, 58, 65, 66, 70, 149 | cartões e painéis |
| `src/sections/Contact/Contact.module.css` | 15 | borda do link |

**A fotografia.** `src/sections/Home/Home.tsx:19-25` renderiza um `<img>`
com `className={styles.photo}`, `width={240}` e `height={240}`. O estilo
(`src/sections/Home/Home.module.css:7-14`) aplica `border-radius: 50%`,
`object-fit: cover` e uma borda de 3px na cor de destaque. O ficheiro
original é `public/images/foto-perfil.jpg` e **não é modificado**.

**O `color-scheme`.** `src/styles/globals.css:4-6` fixa `color-scheme: dark`
no `html`. Ambos os temas são escuros, e por isso o valor mantém-se.

**As fontes.** `index.html:11` carrega do Google Fonts a Nunito Sans, o
JetBrains Mono e o Manrope. Este tema **não** acrescenta fontes: a
tipografia expressiva vem do peso, do espaçamento entre letras e dos
recortes, e não de uma família nova.

### Decisões tomadas pelo utilizador

1. **O tema é uma identidade alternativa, não um redesenho.** A estrutura,
   o layout, os componentes, a navegação, o conteúdo e o comportamento
   ficam como estão.
2. **O mecanismo de temas é o atributo `data-theme` no `<html>`,** com
   blocos de tokens por tema, e a selecção persiste em `localStorage`.
3. **A fotografia recebe tratamento por CSS e camadas,** e o ficheiro
   original não é tocado.
4. **A identidade é inspirada em Yakuza: Like a Dragon**, com a paleta e as
   características descritas na secção «Identidade visual».
5. **O tema Game passa a ser clicável** no menu de temas, e os outros três
   continuam desativados.

### Condição de conclusão

Esta task **não depende de informação externa**. A paleta está definida, o
mecanismo está especificado, e a verificação é feita no browser.

## Arquivos

- `src/styles/tokens.css` (alteração)
- `src/styles/globals.css` (alteração)
- `src/styles/themes/comum.css` (criação)
- `src/styles/themes/game.css` (criação)
- `src/styles/themes/index.css` (criação)
- `index.html` (alteração)
- `src/components/ThemeSwitcher.tsx` (alteração)
- `src/components/ThemeSwitcher.module.css` (alteração)
- `src/components/themes.ts` (criação)
- `src/components/Sidebar.module.css` (alteração)
- `src/components/PhotoFrame.tsx` (criação)
- `src/components/PhotoFrame.module.css` (criação)
- `src/sections/Home/Home.tsx` (alteração)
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

Cada bullet da secção `## Arquivos` declara exactamente um caminho entre
crases. O parser de âmbito de `scripts/rawspec-v2.mjs` extrai apenas o
primeiro caminho de cada bullet, pelo que dois caminhos no mesmo bullet
produziriam um âmbito menor do que o declarado.

**O âmbito é maior do que o da TASK-015**, e a razão é a natureza desta
task: um tema novo toca todos os estilos que têm cor fixa. A alternativa
seria manter as cores fixas e o tema Game não se distinguiria do Comum.

**O âmbito foi alargado durante a execução**, a pedido do utilizador, para
incluir `e2e/responsive.spec.ts`. O teste "com nome, renderiza fotografia
com dimensões e estilo corretos em desktop" (`e2e/responsive.spec.ts:330`)
verificava o `border-radius` e o `object-fit` do elemento `<img>`. Com o
`PhotoFrame`, esses estilos passam a estar no invólucro, e não na imagem.
**A intenção do teste mantém-se**: a fotografia continua circular, com a
proporção correcta, e a imagem carrega. Muda só o elemento que é
medido.

**O âmbito foi alargado uma segunda vez**, quando o gate de âmbito
bloqueou o commit com `E_SCOPE_VIOLATION`, por `src/styles/globals.css`
estar alterado e não declarado. A alteração é indispensável: é onde vive
a importação dos temas, que tem de vir depois do `:root` de `tokens.css`
para que a paleta do tema activo ganhe à paleta por omissão. A secção
«Registo da implementação» explica a ordem e o motivo.

## Entregáveis

- Os tokens de cor convertidos em tokens semânticos, para que o tema Game
  possa redefini-los.
- Um ficheiro `src/styles/themes/game.css` com o bloco de tokens do tema
  Game.
- O mecanismo de temas: `data-theme` no `<html>`, com o tema activo
  aplicado antes da primeira pintura, e persistência em `localStorage`.
- Um script inline em `index.html` que aplica o tema guardado antes de o
  React arrancar, para que não haja flash do tema errado.
- O item **Game** clicável no menu de temas, e a selecção a mudar a
  identidade da interface.
- Um componente `PhotoFrame`, reutilizável, que aplica o tratamento
  cinematográfico à fotografia.
- A navegação com a identidade do tema Game: faixas diagonais, texturas
  discretas, destaque dourado no item activo.
- As excepções de cor fixa convertidas em tokens, para que o tema Game as
  altere.

## Identidade visual

### Paleta

| Papel | Token | Game |
|---|---|---|
| Fundo principal | `--color-bg` | `#080808` |
| Superfície | `--color-surface` | `#171717` |
| Destaque principal | `--color-accent` | `#F5B800` |
| Destaque secundário | `--color-accent-muted` | `#C99525` |
| Texto principal | `--color-text` | `#E8E2D8` |
| Texto secundário | `--color-text-muted` | `#85817B` |
| Vermelho decorativo | `--color-danger` | `#8D2925` |
| Vermelho de interface | `--color-danger-strong` | `#A83A34` |
| Texto sobre o destaque | `--color-on-accent` | `#080808` |

O preto predomina. O amarelo-ouro é a cor de destaque, usada nos estados
activos, nos indicadores e nas interações. O vermelho escuro é decorativo
e pontual.

### Tokens semânticos

Os tokens de cor passam a ter nomes semânticos, e os valores são definidos
por tema. O token Comum mantém os valores actuais, para que a identidade
actual não mude:

```css
:root,
[data-theme='comum'] {
  --color-bg: #171717;
  --color-surface: #222222;
  --color-accent: #ff922b;
  --color-accent-muted: #c99525;
  --color-text: #f5f5f5;
  --color-text-muted: #b8b8b8;
  --color-danger: #8d2925;
  --color-danger-strong: #a83a34;
  --color-on-accent: #171717;
}

[data-theme='game'] {
  --color-bg: #080808;
  --color-surface: #171717;
  --color-accent: #f5b800;
  --color-accent-muted: #c99525;
  --color-text: #e8e2d8;
  --color-text-muted: #85817b;
  --color-danger: #8d2925;
  --color-danger-strong: #a83a34;
  --color-on-accent: #080808;
}
```

**Os tokens de superfície e de destaque precisam de mais do que uma cor.**
O tema Game usa transparências sobre a cor de destaque e sobre o branco.
Para que essas transparências acompanhem o tema, nascem tokens próprios:

| Token | Valor Game | Substitui |
|---|---|---|
| `--color-accent-soft` | `rgba(245, 184, 0, 0.12)` | `rgba(255, 146, 43, 0.12)` |
| `--color-accent-border` | `rgba(245, 184, 0, 0.4)` | `rgba(255, 146, 43, 0.4)` |
| `--color-accent-hover` | `rgba(245, 184, 0, 0.25)` | `rgba(255, 146, 43, 0.25)` |
| `--color-accent-faint` | `rgba(245, 184, 0, 0.05)` | `rgba(255, 146, 43, 0.05)` |
| `--color-accent-outline` | `rgba(245, 184, 0, 0.35)` | `rgba(255, 146, 43, 0.35)` |
| `--color-surface-raised` | `rgba(255, 255, 255, 0.03)` | `rgba(255, 255, 255, 0.03)` |
| `--color-overlay` | `rgba(255, 255, 255, 0.06)` | `rgba(255, 255, 255, 0.06)` |
| `--color-border` | `rgba(255, 255, 255, 0.08)` | `rgba(255, 255, 255, 0.08)` |
| `--color-border-soft` | `rgba(255, 255, 255, 0.06)` | `rgba(255, 255, 255, 0.06)` |
| `--color-shadow` | `rgba(0, 0, 0, 0.45)` | `rgba(0, 0, 0, 0.45)` |
| `--color-shadow-soft` | `rgba(0, 0, 0, 0.35)` | `rgba(0, 0, 0, 0.35)` |

**O valor Comum de `--color-danger` e `--color-danger-strong` é o mesmo nos
dois temas**, porque o vermelho é uma cor decorativa da identidade visual e
não muda com o tema.

**O valor Comum destes tokens é o valor actual**, pelo que a identidade
actual fica pixel a pixel igual. A conversão é mecânica e não altera o
aspecto.

### A navegação

A navegação existente recebe a identidade do menu da referência, **sem
alterar os seus seis itens, a sua ordem, a sua hierarquia nem o seu
funcionamento**:

- **Fundo escuro**, com uma textura de pinceladas e tinta, subtil, feita
  em CSS com gradientes e `mask-image`. Nenhuma imagem nova é necessária.
- **Faixas horizontais com recortes diagonais.** O item activo recebe uma
  faixa com um dos cantos recortados, por meio de `clip-path`, e a barra de
  destaque é dourada.
- **O item activo é dourado**, com o texto no dourado e um fundo no tom
  suave do dourado.
- **Estados de hover** com transição suave, e um realce dourado ténue.
- **Ícones minimalistas**, mantidos: os ícones existentes são de traço e
  Minimalistas, e são reutilizados tal como estão.
- **Tipografia expressiva**, com mais peso e mais espaçamento entre
  letras nos títulos do menu.

**A barra lateral e a barra inferior mobile continuam a ser as mesmas
estruturas.** O `z-index` do menu de temas, os alvos de toque de 44px, o
`aria-current="page"` e a ordem de tabulação mantêm-se.

### A fotografia pessoal

O tratamento é feito por um **componente reutilizável**, `PhotoFrame`, e o
ficheiro original não é tocado. O componente recebe a `src`, o `alt`, as
dimensões e o `className`, e aplica o tratamento.

**O efeito é composto por camadas**, sobre a mesma imagem, sem a editar:

| Efeito | Técnica |
|---|---|
| Dessaturação parcial | `filter: saturate(0.55) contrast(1.15)` |
| Contraste elevado | `filter: contrast(1.15)` |
| Iluminação lateral | `linear-gradient` oblíquo em `mix-blend-mode: overlay` |
| Granulação de filme | `repeating-radial-gradient` ou `background-image` de ruído, em `mix-blend-mode: overlay` e opacidade baixa |
| Overlay preto | `linear-gradient` preto, `mix-blend-mode: multiply` |
| Overlay dourado envelhecido | `linear-gradient` no tom `#C99525`, `mix-blend-mode: soft-light` |
| Desgaste de tinta | `mask-image` com gradientes, ou bordas irregulares |
| Integração com o fundo | `mask-image` radial, para que a moldura se dissolva no fundo |
| Sombras cinematográficas | `box-shadow` profundo, quase preto |

**O efeito não depende da fotografia.** O tratamento é aplicado ao
elemento, e qualquer imagem que passe pelo componente o recebe. O
`alt` continua a descrever a fotografia, e a imagem continua a ser
lida pelo leitor de ecrã.

**A moldura circular mantém-se.** O `border-radius: 50%` continua, e o
`object-fit: cover` mantém a proporção e a qualidade, sem distorcer.

**O tratamento só é activo no tema Game.** No tema Comum, a fotografia
fica como está hoje, com a borda de 3px na cor de destaque. O efeito é
aplicado por uma regra que só existe dentro de `[data-theme='game']`, e
não por JavaScript.

### Fundo e elementos gráficos

O fundo da aplicação recebe, **no tema Game**:

- uma base quase preta, `var(--color-bg)`;
- uma granulação cinematográfica discreta, com `background-image` de
  gradientes e `mix-blend-mode`;
- faixas diagonais muito ténues, que sugerem a arquitectura urbana
  japonesa, com gradientes lineares;
- um vinhete nas bordas, com `radial-gradient`.

**Os elementos são discretos e não competem com o conteúdo.** Nenhuma
imagem de fundo é descarregada: tudo é CSS e SVG, como o resto do
projecto.

### Componentes

As superfícies escuras, as bordas finas, os detalhes dourados e os
recortes diagonais são aplicados aos componentes existentes, **sem
alterar a sua função, a sua posição nem a sua hierarquia**:

- os cartões das secções mantêm o layout e ganham a borda e o realce
  dourado no hover, com a textura da superfície;
- os títulos de secção mantêm a escala e ganham o acento dourado;
- as etiquetas de tecnologia mantêm o formato e adaptam a cor ao tema;
- os painéis de habilidade mantêm o comportamento de `details` e adaptam a
  cor;
- os botões de acção mantêm a forma e a posição, e adaptam a cor.

**Nenhum componente vira elemento decorativo.** A identidade é consistente,
mas a legibilidade e a hierarquia do conteúdo mantêm-se.

### Animações

- **As transições existentes mantêm-se**, e seguem a cor do tema.
- **As animações de entrada são subtis**, e `prefers-reduced-motion` continua
  a reduzi-las a 0.01ms, como em `src/styles/globals.css:56-64`.
- **Nenhuma animação é introduzida no conteúdo.** As animações limitam-se
  aos estados de hover, aos realces e aos pequenos movimentos decorativos.

## O mecanismo de temas

### O atributo `data-theme`

O `<html>` recebe `data-theme`, com o identificador do tema activo: `comum`
ou `game`. O valor é escrito antes da primeira pintura, para que não
haja um flash do tema errado.

**A aplicação é inicializada antes do React.** O valor é lido de
`localStorage` e escrito no `<html>` num script inline, em `index.html`,
antes do módulo da aplicação. O `ThemeSwitcher` reage depois à mudança.

**O valor por omissão é `comum`.** Um visitante sem preferência guardada
vê o tema Comum, que é o estado actual do portfólio.

**A ausência de `localStorage` não pode partir a aplicação.** O acesso é
fechado num `try`/`catch`, porque o `localStorage` lança em modo privado
de alguns browsers e quando as cookies estão bloqueadas. O mesmo se
aplica ao script inline de `index.html`.

**O script inline de `index.html` é mínimo.** Lê o valor, valida-o, e
escreve o `data-theme`. Não faz mais nada, e não pode falhar: um erro
seu deixa o tema por omissão, o Comum.

### A persistência

- A selecção é guardada em `localStorage`, sob a chave `portfolio-theme`.
- O valor guardado é validado: só `comum` e `game` são aceites. Um valor
  desconhecido ou corrompido é ignorado, e o tema Comum é usado.
- A leitura acontece no arranque, e a escrita acontece quando o utilizador
  escolhe um tema.

### O componente `ThemeSwitcher`

O componente passa a manter o tema activo em estado:

- o estado inicial é o tema lido de `localStorage`, com validação;
- escolher um tema aplica o `data-theme` no `<html>`, guarda o valor, e
  actualiza o estado;
- o item activo do menu passa a ser o tema activo, e não sempre o Comum;
- **o rótulo "Tema atual" continua a ser o rótulo do item activo**, e os
  itens não activos mostram o nome do tema;
- o botão passa a anunciar o tema activo, que já anuncia: `aria-label`
  passa a ser `Tema: <tema activo>`.

**A lista de temas passa a ter dois temas implementados.** O campo
`implemented` do Game passa a `true`, e o item deixa de estar desativado.
Os outros três continuam desativados.

**O `ThemeSwitcher` não deixa de ser autónomo.** Continua a não depender
do router, e continua a ser usado uma só vez, na barra lateral.

## Regras

### Preservação

- **Nenhum conteúdo muda.** Nem o texto, nem os títulos, nem a ordem das
  secções, nem os itens do menu, nem os links.
- **Nenhum componente é criado, removido ou reordenado.** A única
  componente nova é o `PhotoFrame`, que substitui o `<img>` directo no
  mesmo sítio e com a mesma função.
- **Nenhuma rota muda.** Nenhuma dependência é adicionada. Nenhuma
  biblioteca de animação é instalada: as transições são CSS.
- **O layout mantém-se.** A barra lateral continua fixa no desktop, a barra
  inferior continua abaixo de 1024px, e a área de conteúdo continua com a
  sua própria barra de rolagem.
- **O `aria-current="page"`, a ordem de tabulação e os alvos de toque de
  44px mantêm-se.** Os testes E2E existentes que os verificam
  (`e2e/responsive.spec.ts` e `e2e/navigation.spec.ts`) têm de continuar a
  passar sem alteração.
- **O `alt` da fotografia mantém-se**, e a imagem continua a ser lida pelo
  leitor de ecrã como uma imagem com nome acessível.

### Tokens

- **Nenhuma cor fixa nova é introduzida.** Tudo o que é cor passa por
  token. As 12 excepções existentes são convertidas em tokens, e não
  apagadas.
- **A conversão não altera o aspecto do tema Comum.** O valor Comum de
  cada token novo é o valor que estava escrito no CSS.
- **Os tokens de cor têm nomes semânticos**, e não de cor: `--color-accent`
  continua a ser o destaque, seja ele laranja ou dourado.
- **Os tokens de tema ficam em `src/styles/themes/`.** O `tokens.css` fica
  com a estrutura comum — tipografia, espaçamento, breakpoints, foco,
  alvo de toque — e com o bloco `:root` que define o tema por omissão.

### Acessibilidade

- **O objectivo continua a ser WCAG 2.2 AA.**
- **O contraste do tema Game é verificado.** O texto principal
  `#E8E2D8` sobre `#080808`, e o destaque `#F5B800` sobre `#080808`, têm
  de atingir a razão mínima de 4.5:1 para texto normal e 3:1 para texto
  grande e para componentes de interface.
- **O texto secundário `#85817B` sobre `#080808` é verificado.** Se não
  atingir 4.5:1 para texto normal, é escurecido até atingir, ou é
  reservado para texto grande. **Esta é a decisão que a verificação
  exige**, e não é uma escolha de gosto.
- **O foco continua visível**, com `var(--color-accent)`, que no tema Game
  é dourado.
- **O `color-scheme` continua `dark`.** Ambos os temas são escuros.
- **O tratamento cinematográfico não interfere com a leitura da
  fotografia pelo leitor de ecrã.** O `alt` não muda, e o efeito é puramente
  visual.
- **O `prefers-reduced-motion` continua a ser respeitado**, e as
  animações novas são declaradas de modo a serem reduzidas por essa regra.

### Ficheiros e organização

- **`src/styles/themes/game.css` é importado por `src/styles/themes/index.css`**,
  e este é importado por `src/styles/globals.css`, de modo que a cadeia de
  importações continua a ter um único ponto de entrada.
- **O `PhotoFrame` é um componente independente**, em
  `src/components/PhotoFrame.tsx`, e pode ser usado noutra secção sem
  alterações.

## Registo da implementação

### A ordem das importações é o que faz o tema funcionar

A paleta do tema activo só chega ao browser se o bloco do tema vier
**depois** do bloco `:root` por omissão, porque os dois têm a mesma
especificidade e ganha o último.

Isto obriga a que os `@import` vivam em `src/styles/globals.css`, e não
em `tokens.css`: a regra do CSS obriga a que um `@import` venha antes de
qualquer regra, e o bloco `:root` de `tokens.css` já é uma regra.

```css
/* src/styles/globals.css */
@import './tokens.css';
@import './themes/index.css';
@import './reset.css';
```

**A primeira tentativa falhou, e a falha foi silenciosa.** Com
`@import './themes/index.css'` no princípio de `tokens.css`, o bloco
`:root` de `tokens.css` anulava a paleta do tema Game, e a aplicação
continuava a mostrar o tema Comum. O sintoma era o teste E2E "o tema Game
muda a paleta da aplicação", que media `rgb(23, 23, 23)` depois de
escolher o Game. A verificação foi feita no bundle: o bloco do tema Game
estava presente, mas **depois** do `:root` por omissão.

### A conversão das cores fixas

As 12 cores fixas passaram a tokens. `--color-border` substitui o
`rgba(255, 255, 255, 0.08)`, `--color-overlay` substitui o
`rgba(255, 255, 255, 0.06)`, `--color-accent-soft` substitui o
`rgba(255, 146, 43, 0.12)`, e assim por diante. **Não há agora nenhuma
cor fixa fora dos ficheiros de token**, o que se confirmou por pesquisa
em `src/`.

### O `PhotoFrame` e a medida da fotografia

A moldura tem **6px a mais** do que a fotografia, que são os 3px de
borda de cada lado. Com o `box-sizing: border-box` do `reset.css`, a
fotografia renderizada continua com **240px**, que é a medida que a
aplicação usava antes de o `PhotoFrame` existir. Sem os 6px, a
fotografia ficaria com 234px, e o teste E2E das dimensões falhava.

### A fotografia no tema Game

A moldura de 3px da cor de destaque **desaparece no tema Game**
(`[data-theme='game'] .frame { border: 0 }`), e o tratamento
cinematográfico substitui-a. No tema Comum, a borda de 3px na cor de
destaque é a de sempre, o filtro é neutro, e as quatro camadas ficam
invisíveis. A medição no browser confirma os dois estados.

### A granulação e as faixas foram atenuadas

A primeira versão da textura de fundo era forte demais, e a verificação
visual mostrou o texto do resumo degradado, com a granulação a competir
com a leitura. **A tarefa exige que a textura não compita com o
conteúdo**, e por isso os valores foram atenuados: a granulação do
fundo passou de `rgba(232, 226, 216, 0.5)` para `0.16`, e as faixas
diagonais do fundo de `0.022` para `0.008`. A textura da barra lateral
passou de `0.035` para `0.014`.

### A espera pelo tema nos testes E2E

O React aplica o tema num efeito, e o clique do Playwright resolve
antes de esse efeito correr. A medição da paleta logo depois do clique
apanhava a paleta antiga, e o teste era intermitente. A função
`selectTheme` passou a esperar pelo atributo `data-theme`, e a medição
da paleta passou a usar `expect.poll`, que espera pelo valor calculado
e não por uma medição única.

### A medição de contraste

As razões medidas para a paleta Game estão na secção «Testes». O
vermelho decorativo `#8D2925` dá 2.36:1 sobre o fundo principal, abaixo
do mínimo de 3:1 para componente de interface, e por isso fica
reservado à decoração. O `--color-danger-strong` `#A83A34` dá 3.17:1, e
é a variante a usar quando o vermelho precisa de ser lido.

### Peso do bundle

`total_kb 405.77` e `max_kb 240.37`, com a unidade de 1024 bytes. O
limite foi levantado para 450 kB, e a razão está na secção «O limite do
bundle».

## Testes

- `pnpm lint`, `pnpm typecheck` e `pnpm test` passam.
- `pnpm build` gera o artefacto de produção.
- `pnpm test:e2e` passa nos três viewports.
- **Os testes E2E existentes passam sem alteração.** A suite actual de
  `e2e/navigation.spec.ts` e `e2e/responsive.spec.ts` verifica a ordem de
  tabulação, o `aria-current`, os alvos de toque, a ausência de overflow e
  o ficheiro original da fotografia. É o teste de regressão de que o
  tema precisa.

### Teste de componente, `src/test/theme.test.tsx`

Verifica:

1. **O menu tem dois temas implementados.** O Game deixou de estar
   desativado, e os outros três continuam.
2. **O Game é seleccionável.** Clicar no item aplica o `data-theme="game"`
   no `<html>`.
3. **O Comum volta a ser seleccionável**, e repõe
   `data-theme="comum"`.
4. **O item activo acompanha a escolha.** Depois de escolher o Game, o
   item Game é o activo, com `aria-current="true"` e o rótulo "Tema
   atual", e o item Comum volta ao rótulo "Comum".
5. **A selecção é guardada.** Escolher o Game escreve `game` em
   `localStorage`, sob a chave `portfolio-theme`.
6. **A selecção é reposta.** Com `game` em `localStorage`, o componente
   arranca no tema Game.
7. **Um valor guardado inválido é ignorado.** Com `quadrinhos-hq` — um
   tema que ainda não existe — em `localStorage`, o componente arranca no
   tema Comum.
8. **O `localStorage` indisponível não parte a aplicação.** Com o acesso a
   `localStorage` a lançar, o componente arranca no tema Comum e a
   aplicação não dá erro.
9. **Os três temas por implementar continuam desativados.**

### Teste de acessibilidade, `src/test/theme.test.tsx`

- **`axe` não encontra violações** no componente, com o menu fechado e com
  o menu aberto, nos dois temas.

### Teste E2E, `e2e/theme.spec.ts`

Verifica:

1. **O tema Game é seleccionável** no browser, e o `data-theme="game"`
   fica no `<html>`.
2. **O tema Comum volta a ser seleccionável.**
3. **A selecção persiste entre recarregamentos.** Escolher o Game e
   recarregar a página mantém o tema Game.
4. **A selecção persiste entre páginas.** Escolher o Game e navegar para
   outra secção mantém o tema Game.
5. **A fotografia não muda de ficheiro.** O `src` do `<img>` é o mesmo
   nos dois temas, e o ficheiro `public/images/foto-perfil.jpg` não é
   modificado — verificado pelo `git diff`.
6. **O tema Game não introduz overflow horizontal** em nenhuma das seis
   rotas, nos três viewports.
7. **A navegação continua funcional** no tema Game: a ordem de tabulação,
   o `aria-current` e os alvos de toque mantêm-se.
8. **Nenhum erro na consola** ao alternar entre os temas.

### Verificação de contraste

O contraste do tema Game é medido com um script, para cada par de cores
que importa, e tem de atingir 4.5:1 para texto normal e 3:1 para texto
grande e componentes de interface.

**As razões já medidas para a paleta proposta são:**

| Texto | Fundo | Razão | Mínimo | Resultado |
|---|---|---|---|---|
| `--color-text` `#E8E2D8` | `--color-bg` `#080808` | 15.55 | 4.5 | passa |
| `--color-text` `#E8E2D8` | `--color-surface` `#171717` | 13.92 | 4.5 | passa |
| `--color-text-muted` `#85817B` | `--color-bg` `#080808` | 5.17 | 4.5 | passa |
| `--color-text-muted` `#85817B` | `--color-surface` `#171717` | 4.63 | 4.5 | passa |
| `--color-accent` `#F5B800` | `--color-bg` `#080808` | 11.20 | 3 | passa |
| `--color-accent` `#F5B800` | `--color-surface` `#171717` | 10.02 | 3 | passa |
| `--color-on-accent` `#080808` | `--color-accent` `#F5B800` | 11.20 | 4.5 | passa |
| `--color-accent` `#F5B800` | fundo do item activo `#322A14` | 7.95 | 4.5 | passa |
| `--color-danger` `#8D2925` | `--color-bg` `#080808` | **2.36** | 3 | **falha** |

**O vermelho decorativo não atinge o mínimo de 3:1**, que é o que se
exige a um componente de interface e a um indicador. O vermelho é
decorativo, e por isso a correcção é: **o vermelho escuro é usado apenas
em elementos decorativos, e não em texto, nem em bordas que transmitem
estado, nem em indicadores.** Quando o vermelho precisar de ser lido como
elemento de interface, usa-se a variante clara `#A83A34`, cuja razão sobre
`#080808` é 3.17, e que passa o mínimo de 3:1.

**O `--color-text-muted` `#85817B` sobre a superfície `#171717` fica em
4.63**, que passa mas com pouca margem. O implementador confirma a razão
com a medição, e escurece o cinza se a combinação final, com as
superfícies reais, ficar abaixo de 4.5.

O `--color-danger` fica registado com os dois valores: `#8D2925` para
decoração, e `#A83A34` para uso como elemento de interface.

### Verificação visual

No browser, sobre o build de produção, nos três viewports e nas seis
rotas, nos dois temas:

- a paleta do tema Game está aplicada, e o tema Comum está intacto;
- as faixas diagonais, as texturas e os detalhes dourados estão presentes
  na navegação, sem tapar os itens nem comprometer a leitura;
- a fotografia tem o tratamento cinematográfico, e continua legível e
  proporcional;
- o fundo tem a granulação e as faixas, e o conteúdo continua legível
  sobre ele;
- a aplicação não tem overflow horizontal;
- os itens desativados do menu de temas continuam visualmente distintos.

## Aceitação

- `src/styles/themes/game.css` existe, com o bloco de tokens do tema Game,
  e `src/styles/themes/index.css` importa-o.
- Os tokens de cor de `src/styles/tokens.css` são semânticos, e o valor
  Comum de cada um é o valor que estava antes: a identidade actual não
  muda de um pixel.
- As 12 cores fixas existentes foram convertidas em tokens, e não ha
  nenhuma cor fixa nova.
- O `<html>` recebe `data-theme`, escrito antes da primeira pintura.
- O Game é seleccionável no menu de temas, e o Comum continua
  seleccionável. O item activo acompanha a escolha.
- A selecção persiste em `localStorage`, sob a chave `portfolio-theme`, e
  um valor inválido é ignorado. O `localStorage` indisponível não parte a
  aplicação.
- `src/components/PhotoFrame.tsx` existe, e a fotografia do perfil é
  renderizada por ele. O ficheiro `public/images/foto-perfil.jpg` **não
  é modificado**.
- No tema Game, a fotografia tem o tratamento cinematográfico descrito, por
  CSS e camadas, e o tratamento aplica-se a qualquer imagem que passe pelo
  componente.
- O contraste do tema Game atinge 4.5:1 para texto normal e 3:1 para
  texto grande e componentes de interface, em todos os pares da tabela da
  secção «Testes». **O `--color-danger` `#8D2925` não atinge o mínimo de
  3:1, e por isso é usado só em decoração.** Quando precisar de ser lido
  como elemento de interface, usa-se `--color-danger-strong` `#A83A34`,
  cuja razão sobre `#080808` é 3.17.
- **O conteúdo, a estrutura, o layout, a navegação e o comportamento estão
  intactos.** Os testes E2E existentes passam sem alteração.
- **O limite do bundle é de 450 kB**, e o peso medido é de 405.77 kB. O
  limite por ficheiro continua a ser 250 kB, e o ficheiro mais pesado
  mede 240.37 kB.
- `pnpm lint`, `pnpm typecheck`, `pnpm test`, `pnpm build` e `pnpm test:e2e`
  passam nos três viewports.

## Riscos

- **O contraste do cinza `#85817B` sobre a superfície `#171717` é de
  4.63**, e passa, mas com pouca margem. A medição final, sobre as
  superfícies reais, decide: se ficar abaixo de 4.5, o cinza é
  escurecido. **A medição decide, e não a preferência.** O vermelho
  `#8D2925` já foi medido, e não atinge o mínimo de 3:1: é reservado à
  decoração.
- **A textura e a granulação podem prejudicar a legibilidade.** As texturas
  ficam em baixa opacidade, sobre superfícies, e nunca por cima do texto.
  A verificação visual confirma a legibilidade.
- **O tratamento fotográfico pode tornar a imagem ilegível.** A
  dessaturação é parcial, e o contraste é verificado visualmente.
- **As faixas diagonais podem comparar mal com o texto.** O recorte é
  feito com `clip-path`, e o texto fica por cima da faixa, com a cor do
  destaque. A verificação visual confirma que os seis itens continuam
  legíveis.
- **O mecanismo de temas pode introduzir um flash do tema errado.** Por
  isso a aplicação inicial é um script inline, antes do React. A
  verificação visual confirma que a página já aparece no tema certo no
  primeiro fotograma.
- **A conversão das 12 cores fixas pode alterar o aspecto do tema Comum.**
  Os valores são idênticos aos que estavam escritos, e a comparação visual
  entre o antes e o depois é feita sobre o build de produção.
- **O orçamento de bundle está em `total_kb 399.92`, contra um limite de
  400 kB.** Esta task acrescenta tokens, um componente e CSS, e ultrapassa
  o limite. **O limite é levantado nesta task**, de 400 kB para 450 kB, e
  a razão fica registada: cada tema precisa do seu bloco de tokens e das
  suas texturas, e ainda faltam três temas.

### O limite do bundle

O limite de 400 kB foi fixado na TASK-010, quando o portfólio ainda não
tinha temas. **Esta task levanta-o para 450 kB**, a pedido do utilizador.

| | Antes | Depois |
|---|---|---|
| `total_kb` | 399.92 | 405.77 |
| Limite de `total_kb` | 400 | **450** |
| Limite de `max_kb` | 250 | 250 (inalterado) |
**A razão é estrutural, e não uma concessão.** Cada tema acrescenta o seu
bloco de tokens, as suas texturas e as suas camadas de tratamento. Esta
task, com um tema, acrescenta cerca de 6 kB. Faltam três temas, e cada um
precisa da mesma margem.

**O limite por ficheiro não muda.** O ficheiro mais pesado é o JavaScript
principal, com 240.37 kB, e continua abaixo dos 250 kB. O que cresce é o
CSS, que é distribuído por vários ficheiros.

**A medição mantém a unidade de 1024 bytes**, a mesma dos comandos das
tasks anteriores:
```bash
pnpm build && node -e "const fs=require('fs'),p=require('path');const w=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?w(p.join(d,e.name)):[p.join(d,e.name)]);const f=w('dist');const t=f.reduce((a,x)=>a+fs.statSync(x).size,0);const m=Math.max(...f.map(x=>fs.statSync(x).size));console.log('total_kb',(t/1024).toFixed(2),'max_kb',(m/1024).toFixed(2))"
```
- **O `pnpm format:check` falha em `bakeoff/check-permissions.mjs` e
  `scripts/rawspec-v2-cli.test.mjs`.** A dívida é pré-existente em `main` e
  não é objectivo desta task. O comando não faz parte do gate do
  `commit-task`.

## Exclusões

- **Não se implementam os temas Quadrinhos HQ, Vaporwave e Blueprint.**
  Continuam anunciados e desativados.
- **Não se redesigna, não se reestrutura e não se reconstrói o
  portfólio.** É a aplicação de uma identidade visual, e nada mais.
- **Não se criam secções, nem rotas, nem itens de menu.**
- **Não se modificam os conteúdos**, nem os textos, nem os dados.
- **Não se modifica `public/images/foto-perfil.jpg`**, nem qualquer outro
  ficheiro de imagem. O efeito é todo em CSS.
- **Não se acrescentam fontes.** A tipografia expressiva vem do peso, do
  espaçamento entre letras e dos recortes. O `index.html` **não** é
  alterado na parte das fontes: a única alteração nele é o script inline
  que aplica o tema antes da primeira pintura.
- **Não se instalam dependências.** As animações são CSS.
- **Não se alteram as rotas, o router nem o layout raíz.**
- **Não se alteram `src/data/` nem `src/content/`.**
- **Não se alteram `src/components/Section.tsx`, `src/components/Logo.tsx`,
  `src/components/EmptyState.tsx` nem `src/components/icons.tsx`.**
- **Não se alteram `src/App.test.tsx` nem
  `src/test/accessibility.test.tsx`.**
- **Não se altera a identidade do tema Comum.** O tema Comum é o que está
  hoje, e a conversão dos tokens é feita de modo a preservá-lo.
- **Não se toca em `docs/history.md`** a não ser pelo `guardiao`, no registo
  da task.

## Checklist de clareza

- Objetivo único e verificável — ATENDE
- Arquivos afetados — ATENDE
- Entregáveis concretos — ATENDE
- Contrato de entrada, saída e erros — ATENDE (entrada: a paleta e as
  características descritas na secção «Identidade visual», e a estrutura
  existente do projecto; saída: um segundo tema seleccionável, com a
  identidade aplicada à interface, e a fotografia tratada por CSS; erros: um
  `localStorage` indisponível ou com valor inválido não parte a aplicação e
  resolve para o tema Comum; um contraste insuficiente é corrigido até
  atingir o mínimo)
- Testes obrigatórios — ATENDE
- Critério de aceitação objetivo — ATENDE
- Dependências declaradas explicitamente — ATENDE
- Ausência de decisões pendentes para o implementador — ATENDE (o
  mecanismo, o atributo `data-theme`, a chave de persistência, a paleta, a
  técnica da fotografia, o limite de contraste e o levantamento do limite
  do bundle estão decididos; o conteúdo e a estrutura estão intactos, e
  não há decisões por tomar)
