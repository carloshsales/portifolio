import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'

/*
 * O selector de tema saiu da barra lateral, e o tema Comum é o único activo.
 *
 * Os testes verificam essa realidade. O mecanismo de temas continua coberto:
 * os tokens do Game ficam no repositório, e os testes que os medem aplicam o
 * atributo `data-theme` à mão, sem passar pela interface.
 */

type ThemeId = 'comum' | 'game'

const PAGE_ROUTES = ['/', '/contato', '/sobre-mim'] as const

const SIDEBAR_ROUTES = [
  '/',
  '/projetos',
  '/contato',
  '/jogos',
  '/artigos',
  '/experimentos',
] as const

const NAVIGATION_NAME = 'Navegação principal'

const STORAGE_KEY = 'portfolio-theme'

/** Abaixo deste valor, a navegação é a barra inferior (ver `Sidebar.module.css`). */
const BOTTOM_BAR_BREAKPOINT_PX = 1024

function isBottomBarViewport(page: Page): boolean {
  return (page.viewportSize()?.width ?? 0) < BOTTOM_BAR_BREAKPOINT_PX
}

function navigation(page: Page): Locator {
  return page.getByRole('navigation', { name: NAVIGATION_NAME, exact: true })
}

function activeNavLink(page: Page): Locator {
  return navigation(page).locator('a[aria-current="page"]')
}

/**
 * Define o atributo `data-theme` à mão, sem passar pela interface.
 *
 * O componente que escrevia o atributo deixou de ser montado, e nada no React
 * o volta a escrever. Por isso o valor fica onde foi posto, até a página ser
 * recarregada. Esta via serve só para verificar o mecanismo: os tokens do Game
 * continuam no repositório, e um teste que os mede precisa de os conseguir
 * aplicar.
 */
function setThemeAttribute(page: Page, themeId: ThemeId): Promise<void> {
  return page.evaluate((id) => {
    document.documentElement.setAttribute('data-theme', id)
  }, themeId)
}

/**
 * Resolve um valor declarado com `var()` para o valor calculado pelo browser.
 *
 * A propriedade personalizada só é lida como texto, e o browser normaliza a cor
 * ou o recorte quando um elemento os usa. Por isso o valor é aplicado a um
 * elemento de teste, que é removido logo a seguir.
 */
function resolvedValue(page: Page, property: string, declared: string): Promise<string> {
  return page.evaluate(
    ({ name, value }) => {
      const probe = document.createElement('span')

      probe.style.setProperty(name, value)
      document.body.append(probe)

      const computed = getComputedStyle(probe).getPropertyValue(name)

      probe.remove()

      return computed
    },
    { name: property, value: declared },
  )
}

function resolvedColor(page: Page, token: string): Promise<string> {
  return resolvedValue(page, 'color', `var(${token})`)
}

/** Lê uma propriedade calculada de um elemento, ou de um pseudo-elemento. */
function computedStyle(
  locator: Locator,
  property: string,
  pseudo: string | null = null,
): Promise<string> {
  return locator.evaluate(
    (element, args) => getComputedStyle(element, args.pseudo).getPropertyValue(args.name),
    { name: property, pseudo },
  )
}

/**
 * Conta as camadas de um valor de `background`: as vírgulas fora de
 * parênteses, mais uma.
 */
function contarCamadas(valor: string): number {
  let profundidade = 0
  let camadas = 1

  for (const caractere of valor) {
    if (caractere === '(') profundidade += 1
    else if (caractere === ')') profundidade -= 1
    else if (caractere === ',' && profundidade === 0) camadas += 1
  }

  return camadas
}

test('o botão de selecção de tema não está presente na barra lateral', async ({ page }) => {
  await page.goto('/')

  await expect(page.getByRole('button', { name: /^Tema:/ })).toHaveCount(0)

  /*
   * A segunda asserção impede que outro botão ocupe o lugar do selector: a
   * barra lateral não tem nenhum botão.
   */
  await expect(page.locator('aside button')).toHaveCount(0)
})

test('o html tem data-theme="comum" em todas as páginas', async ({ page }) => {
  for (const route of PAGE_ROUTES) {
    await page.goto(route)

    const tema = await page.locator('html').getAttribute('data-theme')

    expect(tema, `data-theme em ${route}`).toBe('comum')
  }
})

test('o tema é aplicado antes de a página pintar', async ({ page }) => {
  /*
   * O script inline de `index.html` é o que aplica o tema, e corre antes do
   * módulo da aplicação. A garantia é dupla: o atributo tem de estar lá
   * antes de a página pintar, e não pode ser reescrito depois.
   *
   * O observador é instalado no `document-start`, e por isso apanha todas as
   * escritas do atributo, quaisquer que sejam. A asserção não depende do
   * instante em que o observador é instalado: interessa a sequência inteira.
   */
  await page.addInitScript(() => {
    const registos: (string | null)[] = []

    Object.defineProperty(window, '__temaRegistos', {
      configurable: true,
      value: registos,
    })

    const observar = (): void => {
      const html = document.documentElement

      registos.push(html.getAttribute('data-theme'))

      const observador = new MutationObserver(() => {
        registos.push(html.getAttribute('data-theme'))
      })

      observador.observe(html, { attributes: true, attributeFilter: ['data-theme'] })
    }

    /*
     * O `document-start` pode correr antes de o elemento `<html>` existir, e
     * nesse caso o `readystatechange` apanha o elemento já criado. Nos dois
     * casos o observador é instalado antes de o script inline da página
     * escrever o atributo.
     */
    if (document.documentElement !== null) {
      observar()
    } else {
      document.addEventListener('readystatechange', observar, { once: true })
    }
  })

  await page.goto('/')

  const registos = await page.evaluate(
    () => (window as unknown as { __temaRegistos?: (string | null)[] }).__temaRegistos ?? [],
  )

  /*
   * O atributo tem de estar presente, e tem de valer `comum`, desde a
   * primeira leitura. Uma leitura inicial nula significaria que o script
   * inline ainda não tinha escrito o tema, e que a página se pintaria sem
   * tema.
   */
  expect(registos.length).toBeGreaterThan(0)
  expect(registos[0]).toBe('comum')

  /*
   * E nenhuma escrita posterior pode mudar o tema. Um `useEffect` que
   * repusesse o atributo, ou um script que o reescrevesse depois, apareceria
   * aqui como uma segunda escrita, e o tema mudaria depois da primeira
   * pintura.
   *
   * A asserção é sobre a sequência inteira, e não sobre o primeiro registo:
   * o observador é instalado no `document-start`, e a primeira leitura pode
   * já apanhar uma escrita do script inline, o que não prova a ordem. O que
   * prova a ordem é não haver segunda escrita.
   */
  expect(registos).toEqual(['comum'])
})

test('um valor guardado como game não produz o tema Game', async ({ page }) => {
  await page.goto('/')

  await page.evaluate((key) => window.localStorage.setItem(key, 'game'), STORAGE_KEY)
  await page.reload()

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'comum')

  /*
   * O script inline de `index.html` aplica sempre `comum`, e não lê o
   * `localStorage`. Por isso todas as páginas mostram o mesmo resultado.
   */
  for (const route of PAGE_ROUTES) {
    await page.goto(route)

    const tema = await page.locator('html').getAttribute('data-theme')

    expect(tema, `data-theme em ${route} com game guardado`).toBe('comum')
  }
})

test('o valor guardado no localStorage não é apagado pelas visitas', async ({ page }) => {
  await page.goto('/')

  await page.evaluate((key) => window.localStorage.setItem(key, 'game'), STORAGE_KEY)

  /*
   * O script ignora o valor guardado, e não o apaga: a escolha que o
   * utilizador fez continua no seu lugar.
   */
  for (const route of PAGE_ROUTES) {
    await page.goto(route)

    const guardado = await page.evaluate((key) => window.localStorage.getItem(key), STORAGE_KEY)

    expect(guardado, `valor guardado depois de visitar ${route}`).toBe('game')
  }
})

test('a paleta do tema Comum aplica o grafite e o lima, e não tem textura de fundo', async ({
  page,
}) => {
  await page.goto('/')

  /*
   * Os valores vêm de `src/styles/themes/comum.css` (`#202020` e `#b2e204`),
   * e são medidos como o browser os calcula, porque é esse valor que se pinta.
   */
  expect(await computedStyle(page.locator('body'), 'background-color')).toBe('rgb(32, 32, 32)')
  expect(await resolvedColor(page, '--color-accent')).toBe('rgb(178, 226, 4)')

  expect(await computedStyle(page.locator('body'), 'background-image')).not.toContain('gradient')
  expect(await computedStyle(page.locator('aside'), 'background-image')).not.toContain('gradient')
})

test('a marca do tema Comum usa New Amsterdam no peso 400', async ({ page }) => {
  await page.goto('/')

  /*
   * A New Amsterdam só tem o peso 400. A marca é o `h1` da barra lateral, e
   * o `--heading-weight` do Comum tem de chegar ao valor calculado, para que
   * o browser não sintetize um negrito que a família não tem.
   */
  const brand = page.locator('aside h1')
  const name = page.locator('aside p[aria-hidden="true"]')
  const link = activeNavLink(page)

  expect(await computedStyle(brand, 'font-family')).toContain('New Amsterdam')
  expect(await computedStyle(brand, 'font-weight')).toBe('400')
  expect(await computedStyle(name, 'font-family')).toContain('New Amsterdam')
  expect(await computedStyle(name, 'font-weight')).toBe('400')

  /*
   * O tracking é lido como razão entre o espaço calculado e o tamanho da
   * letra, para não depender do tamanho de fonte em cada viewport.
   */
  const fontSize = parseFloat(await computedStyle(link, 'font-size'))
  const letterSpacing = parseFloat(await computedStyle(link, 'letter-spacing'))

  expect(letterSpacing / fontSize).toBeCloseTo(0.02, 3)
})

test('o item activo do tema Comum mantém a barra e o recorte originais', async ({ page }) => {
  await page.goto('/')

  const link = activeNavLink(page)

  await expect(link).toHaveCount(1)

  /*
   * A barra do item activo é o pseudo-elemento `::before`, recortada pelo
   * `--nav-shape` do Comum. As cores são `--color-accent-soft` e
   * `--color-accent`, e a cor calculada é a que o browser pinta.
   */
  const recorte = await resolvedValue(
    page,
    'clip-path',
    'polygon(0 0, 100% 18%, 100% 100%, 0 100%)',
  )

  expect(recorte).toContain('polygon(')
  expect(await computedStyle(link, 'clip-path', '::before')).toBe(recorte)
  expect(await computedStyle(link, 'clip-path')).toBe('none')
  expect(await computedStyle(link, 'background-color')).toBe('rgb(50, 56, 28)')
  expect(await computedStyle(link, 'color')).toBe('rgb(178, 226, 4)')
})

test('a barra lateral mantém a estrutura semântica da navegação', async ({ page }) => {
  await page.goto('/')

  const nav = page.locator('aside').getByRole('navigation', { name: NAVIGATION_NAME, exact: true })

  await expect(nav).toHaveCount(1)
  await expect(nav.getByRole('list')).toHaveCount(1)
  await expect(nav.getByRole('listitem')).toHaveCount(SIDEBAR_ROUTES.length)

  const links = nav.getByRole('link')
  const hrefs = await links.evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('href')),
  )

  expect(hrefs).toEqual(SIDEBAR_ROUTES)

  const atual = nav.locator('a[aria-current="page"]')

  await expect(atual).toHaveCount(1)
  await expect(atual).toHaveAttribute('href', '/')
})

test('as páginas não produzem erros na consola', async ({ page }) => {
  const errors: string[] = []

  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text())
    }
  })

  page.on('pageerror', (error) => {
    errors.push(error.message)
  })

  for (const route of PAGE_ROUTES) {
    await page.goto(route)
  }

  expect(errors).toEqual([])
})

/*
 * Os testes seguintes verificam o mecanismo com o tema Game aplicado à mão.
 * Os valores vêm de `src/styles/themes/game.css`. Garantem que os tokens do
 * Game continuam a aplicar-se, para que o tema possa voltar a ser escolhido.
 */

test('o mecanismo de temas aplica a paleta medida do Game', async ({ page }) => {
  await page.goto('/')

  await setThemeAttribute(page, 'game')

  expect(await computedStyle(page.locator('body'), 'background-color')).toBe('rgb(6, 5, 5)')
  expect(await resolvedColor(page, '--color-accent')).toBe('rgb(223, 154, 2)')
  expect(await resolvedColor(page, '--color-text')).toBe('rgb(229, 229, 229)')
})

test('o tema Game mantém o peso e o tracking da marca e da navegação', async ({ page }) => {
  await page.goto('/')

  await setThemeAttribute(page, 'game')

  const brand = page.locator('aside h1')
  const name = page.locator('aside p[aria-hidden="true"]')
  const link = navigation(page).getByRole('link').nth(1)

  expect(await computedStyle(brand, 'font-weight')).toBe('700')
  expect(await computedStyle(name, 'font-weight')).toBe('700')

  const fontSize = parseFloat(await computedStyle(link, 'font-size'))
  const letterSpacing = parseFloat(await computedStyle(link, 'letter-spacing'))

  expect(letterSpacing / fontSize).toBeCloseTo(0.09, 3)
})

test('o mecanismo de temas aplica os tokens de forma do Game', async ({ page }) => {
  test.skip(
    isBottomBarViewport(page),
    'O recorte é da barra lateral: na barra inferior, o item é um bloco recto',
  )

  await page.goto('/')

  const link = activeNavLink(page)

  /*
   * Sem o tema Game, o pseudo-elemento de painel não tem recorte, e o raio do
   * item é o `--button-radius` por omissão de `globals.css`, que é zero.
   */
  expect(await computedStyle(link, 'clip-path', '::after')).toBe('none')
  expect(await computedStyle(link, 'border-radius')).toBe('0px')

  await setThemeAttribute(page, 'game')

  /*
   * Com o tema Game, o recorte vem de `--nav-shape`, e o raio é zero, porque as
   * superfícies do Game são rectas.
   */
  const recorte = await computedStyle(link, 'clip-path', '::after')

  expect(recorte).toContain('polygon(')
  expect(recorte).toBe(await resolvedValue(page, 'clip-path', 'var(--nav-shape)'))
  expect(await computedStyle(link, 'border-radius')).toBe('0px')
})

test('o mecanismo de temas aplica as texturas do Game', async ({ page }) => {
  await page.goto('/')

  await setThemeAttribute(page, 'game')

  /*
   * Os longhands de `background` repetem a lista quando têm menos valores do
   * que camadas. Sem o valor certo em cada longhand, a camada seguinte herda o
   * tamanho e a repetição da granulação, e o passo das faixas deixa de ser o de
   * 26px.
   */
  for (const elemento of [page.locator('body'), page.locator('aside')]) {
    const estilo = await elemento.evaluate((node) => {
      const cs = getComputedStyle(node)

      return {
        imagem: cs.backgroundImage,
        repeticao: cs.backgroundRepeat,
        tamanho: cs.backgroundSize,
      }
    })

    const camadas = contarCamadas(estilo.imagem)

    expect(camadas).toBeGreaterThan(1)
    expect(contarCamadas(estilo.repeticao)).toBe(camadas)
    expect(contarCamadas(estilo.tamanho)).toBe(camadas)
  }
})

test('o mecanismo de temas inclina a navegação do Game por rotação', async ({ page }) => {
  test.skip(isBottomBarViewport(page), 'A inclinação é da barra lateral')

  await page.goto('/')

  await setThemeAttribute(page, 'game')

  const matriz = await activeNavLink(page).evaluate((element) => {
    const correspondencia = getComputedStyle(element).transform.match(/matrix\(([^)]+)\)/)

    if (correspondencia === null) {
      return null
    }

    const [a, b, c, d] = correspondencia[1].split(',').map(Number)

    return { a, b, c, d }
  })

  if (matriz === null) {
    throw new Error('O item activo não tem transformação')
  }

  /*
   * `--nav-skew` é -6,6°. Num `rotate()`, b e c são o seno e o seu simétrico,
   * e d é igual a a, que é o cosseno. Um `skewX()` teria b a zero.
   */
  expect(Math.abs(matriz.b)).toBeGreaterThan(0.1)
  expect(Math.abs(matriz.b)).toBeLessThan(0.14)
  expect(matriz.a).toBeGreaterThan(0.99)
  expect(Math.abs(matriz.b)).toBeCloseTo(Math.abs(matriz.c), 5)
  expect(matriz.d).toBeCloseTo(matriz.a, 5)
})

test('a fotografia mantém o mesmo ficheiro quando o tema muda', async ({ page }) => {
  await page.goto('/')

  const fotografia = page.getByRole('img', { name: /fotografia/i })
  const antes = await fotografia.getAttribute('src')

  expect(antes).not.toBeNull()

  /*
   * O tratamento do Game é feito com camadas de CSS sobre a mesma imagem, e
   * não com outro ficheiro. Por isso o `src` não muda com o tema.
   */
  await setThemeAttribute(page, 'game')

  expect(await fotografia.getAttribute('src')).toBe(antes)
})
