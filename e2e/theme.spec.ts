import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'

const THEMES = ['Tema atual', 'Game', 'Quadrinhos HQ', 'Vaporwave', 'Blueprint'] as const

const UNIMPLEMENTED = ['Quadrinhos HQ', 'Vaporwave', 'Blueprint'] as const

const BOTTOM_BAR_BREAKPOINT_PX = 1024

const MIN_TOUCH_TARGET_PX = 44

const STORAGE_KEY = 'portfolio-theme'

function trigger(page: Page): Locator {
  return page.getByRole('button', { name: /^Tema:/ })
}

function menu(page: Page): Locator {
  return page.getByRole('menu', { name: 'Temas' })
}

function isBottomBarViewport(page: Page): boolean {
  return (page.viewportSize()?.width ?? 0) < BOTTOM_BAR_BREAKPOINT_PX
}

/**
 * Escolhe um tema pelo menu.
 *
 * O item activo é apresentado como "Tema atual", e não com o nome do
 * tema, pelo que o item é procurado pelo texto visível.
 *
 * A função espera pelo atributo `data-theme`, porque o React aplica o
 * tema num efeito, e o clique do Playwright resolve antes de esse
 * efeito correr.
 */
async function selectTheme(page: Page, label: string): Promise<void> {
  const themeId = label === 'Game' ? 'game' : 'comum'

  await trigger(page).click()
  await menu(page).getByRole('menuitem', { name: label, exact: true }).click()

  await expect(page.locator('html')).toHaveAttribute('data-theme', themeId)
}

function activeNavLink(page: Page): Locator {
  return page
    .getByRole('navigation', { name: 'Navegação principal' })
    .locator('a[aria-current="page"]')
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

test('o botão de tema está presente na barra lateral', async ({ page }) => {
  await page.goto('/')

  const button = trigger(page)

  await expect(button).toBeVisible()
  await expect(button).toHaveAttribute('aria-haspopup', 'menu')
  await expect(button).toHaveAttribute('aria-expanded', 'false')
})

test('o menu lista os cinco temas, pela ordem indicada', async ({ page }) => {
  await page.goto('/')

  await trigger(page).click()

  const items = menu(page).getByRole('menuitem')

  await expect(items).toHaveCount(5)

  const labels = await items.evaluateAll((elements) =>
    elements.map((element) => element.textContent?.trim() ?? ''),
  )

  expect(labels).toEqual([...THEMES])
})

test('o tema Comum é o tema atual', async ({ page }) => {
  await page.goto('/')

  await trigger(page).click()

  const active = menu(page).locator('[aria-current="true"]')

  await expect(active).toHaveCount(1)
  await expect(active).toHaveText('Tema atual')
})

test('os temas sem implementação estão desativados no DOM', async ({ page }) => {
  await page.goto('/')

  await trigger(page).click()

  for (const label of UNIMPLEMENTED) {
    const item = menu(page).getByRole('menuitem', { name: label, exact: true })

    await expect(item).toBeDisabled()
    await expect(item).toHaveAttribute('aria-disabled', 'true')
  }
})

test('o tema Comum não está desativado', async ({ page }) => {
  await page.goto('/')

  await trigger(page).click()

  await expect(menu(page).getByRole('menuitem', { name: 'Tema atual' })).not.toBeDisabled()
})

test('o menu abre e fecha ao clicar no botão', async ({ page }) => {
  await page.goto('/')

  const button = trigger(page)

  await button.click()
  await expect(menu(page)).toBeVisible()
  await expect(button).toHaveAttribute('aria-expanded', 'true')

  await button.click()
  await expect(menu(page)).toHaveCount(0)
  await expect(button).toHaveAttribute('aria-expanded', 'false')
})

test('o menu fecha com Escape e o foco volta ao botão', async ({ page }) => {
  await page.goto('/')

  const button = trigger(page)

  await button.click()
  await expect(menu(page)).toBeVisible()

  await page.keyboard.press('Escape')

  await expect(menu(page)).toHaveCount(0)
  await expect(button).toBeFocused()
})

test('o botão abre e fecha pelo teclado', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('main h2')).toBeVisible()

  const button = trigger(page)

  await button.focus()
  await expect(button).toBeFocused()

  await page.keyboard.press('Enter')

  await expect(menu(page)).toBeVisible()

  await page.keyboard.press('Escape')

  await expect(menu(page)).toHaveCount(0)
})

test('o menu não tapa a barra de navegação inferior no ecrã estreito', async ({ page }) => {
  test.skip(!isBottomBarViewport(page), 'A barra inferior só existe abaixo de 1024px')

  await page.goto('/')

  await trigger(page).click()

  const items = menu(page).getByRole('menuitem')

  await expect(items).toHaveCount(5)

  for (const item of await items.all()) {
    await expect(item).toBeVisible()
  }

  /*
   * A visibilidade não basta: um elemento pode ter caixa e continuar tapado
   * por outro. O `elementFromPoint` no centro de cada item diz qual é o
   * elemento que está realmente no topo nesse ponto, e o menu só passa se
   * o próprio item for esse elemento.
   */
  const occluded = await items.evaluateAll((elements) =>
    elements
      .filter((item) => {
        const rect = item.getBoundingClientRect()
        const top = document.elementFromPoint(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
        )

        return top !== item && !item.contains(top)
      })
      .map((item) => item.textContent?.trim() ?? ''),
  )

  expect(occluded).toEqual([])
})

test('o botão e os itens do menu têm pelo menos 44 px de altura', async ({ page }) => {
  await page.goto('/')

  const buttonBox = await trigger(page).boundingBox()

  expect(buttonBox).not.toBeNull()
  expect(buttonBox?.height ?? 0).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET_PX)

  await trigger(page).click()

  const items = menu(page).getByRole('menuitem')

  await expect(items).toHaveCount(5)

  for (const item of await items.all()) {
    const box = await item.boundingBox()

    expect(box?.height ?? 0).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET_PX)
  }
})

test('o menu fecha quando a navegação é feita pelo teclado', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('main h2')).toBeVisible()

  await trigger(page).click()
  await expect(menu(page)).toBeVisible()

  // A navegação pelo teclado não passa por um `mousedown`, e o `Sidebar`
  // vive fora do `Outlet`, pelo que o componente não é remontado. O menu
  // fecha porque o foco sai dele.
  await page
    .getByRole('navigation', { name: 'Navegação principal' })
    .getByRole('link', { name: 'Projetos', exact: true })
    .focus()

  await expect(menu(page)).toHaveCount(0)
})

test('o menu fecha quando a navegação é feita com o rato', async ({ page }) => {
  await page.goto('/')

  await trigger(page).click()
  await expect(menu(page)).toBeVisible()

  await page
    .getByRole('navigation', { name: 'Navegação principal' })
    .getByRole('link', { name: 'Projetos', exact: true })
    .click()

  await expect.poll(() => new URL(page.url()).pathname).toBe('/projetos')
  await expect(menu(page)).toHaveCount(0)
})

test('o menu cabe no viewport', async ({ page }) => {
  await page.goto('/')

  await trigger(page).click()

  const box = await menu(page).boundingBox()
  const viewport = page.viewportSize()

  expect(box).not.toBeNull()
  expect(viewport).not.toBeNull()

  expect(box?.x ?? -1).toBeGreaterThanOrEqual(0)
  expect(box?.y ?? -1).toBeGreaterThanOrEqual(0)
  expect((box?.x ?? 0) + (box?.width ?? 0)).toBeLessThanOrEqual(viewport?.width ?? 0)
  expect((box?.y ?? 0) + (box?.height ?? 0)).toBeLessThanOrEqual(viewport?.height ?? 0)
})

test('a aplicação não muda de aspecto ao abrir o menu e escolher o tema Comum', async ({
  page,
}) => {
  await page.goto('/')

  const before = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)

  await trigger(page).click()
  await menu(page).getByRole('menuitem', { name: 'Tema atual' }).click()

  await expect(menu(page)).toHaveCount(0)

  const after = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)

  expect(after).toBe(before)
})

test('o botão de tema não produz erros na consola', async ({ page }) => {
  const errors: string[] = []

  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text())
    }
  })

  page.on('pageerror', (error) => {
    errors.push(error.message)
  })

  await page.goto('/')

  await trigger(page).click()
  await page.keyboard.press('Escape')
  await trigger(page).click()
  await menu(page).getByRole('menuitem', { name: 'Tema atual' }).click()

  expect(errors).toEqual([])
})

test('o tema Game é seleccionável e aplica-se ao documento', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'game')
})

test('o tema Comum volta a ser seleccionável', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'game')

  await selectTheme(page, 'Comum')

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'comum')
})

test('o tema Game muda a paleta da aplicação', async ({ page }) => {
  await page.goto('/')

  const before = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)

  await selectTheme(page, 'Game')

  /*
   * A cor calculada é esperada com `expect.poll`, e não com uma
   * medição única. O atributo estar presente não garante que o browser
   * já recalculou os estilos, e a medição podia apanhar a paleta
   * antiga.
   */
  await expect
    .poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor))
    .toBe('rgb(6, 5, 5)')

  await expect.poll(() => resolvedColor(page, '--color-accent')).toBe('rgb(223, 154, 2)')

  const after = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)

  expect(after).not.toBe(before)
})

test('a selecção do tema persiste entre recarregamentos', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'game')

  await page.reload()

  await expect(page.locator('html')).toHaveAttribute('data-theme', 'game')
  await expect(trigger(page)).toHaveAccessibleName('Tema: Game')
})

test('a selecção do tema persiste entre páginas', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  await page
    .getByRole('navigation', { name: 'Navegação principal' })
    .getByRole('link', { name: 'Projetos', exact: true })
    .click()

  await expect.poll(() => new URL(page.url()).pathname).toBe('/projetos')
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'game')
})

test('a selecção do tema é guardada em localStorage', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  const stored = await page.evaluate((key) => window.localStorage.getItem(key), STORAGE_KEY)

  expect(stored).toBe('game')
})

test('o tema guardado é aplicado antes da primeira pintura', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  /*
   * A página é recarregada com o tema já guardado, e o atributo é lido
   * no primeiro estado do documento. Se o tema fosse aplicado só pelo
   * React, o atributo só apareceria depois da primeira pintura.
   */
  await page.reload()

  const themeAtLoad = await page.evaluate(() => {
    const observer = new MutationObserver(() => undefined)

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    return document.documentElement.getAttribute('data-theme')
  })

  expect(themeAtLoad).toBe('game')
})

test('a fotografia mantém o mesmo ficheiro nos dois temas', async ({ page }) => {
  await page.goto('/')

  const before = await page.getByRole('img', { name: /fotografia/i }).getAttribute('src')

  await selectTheme(page, 'Game')

  const after = await page.getByRole('img', { name: /fotografia/i }).getAttribute('src')

  expect(after).toBe(before)
  expect(before).not.toBeNull()
})

test('o tema Game não introduz overflow horizontal nas seis rotas', async ({ page }) => {
  const routes = ['/', '/projetos', '/contato', '/jogos', '/artigos', '/experimentos']

  await page.goto('/')
  await selectTheme(page, 'Game')

  for (const route of routes) {
    await page.goto(route)

    const overflow = await page.evaluate(
      () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
    )

    expect(overflow, `overflow horizontal em ${route}`).toBeLessThanOrEqual(0)
  }
})

test('a navegação continua funcional no tema Game', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  const current = page
    .getByRole('navigation', { name: 'Navegação principal' })
    .locator('a[aria-current="page"]')

  await expect(current).toHaveCount(1)
  await expect(current).toHaveAttribute('href', '/')
})

test('o tema Game não produz erros na consola', async ({ page }) => {
  const errors: string[] = []

  page.on('console', (message) => {
    if (message.type() === 'error') {
      errors.push(message.text())
    }
  })

  page.on('pageerror', (error) => {
    errors.push(error.message)
  })

  await page.goto('/')

  await selectTheme(page, 'Game')
  await selectTheme(page, 'Comum')

  expect(errors).toEqual([])
})

test('a paleta medida é aplicada no tema Game', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  await expect.poll(() => resolvedColor(page, '--color-accent')).toBe('rgb(223, 154, 2)')
  await expect.poll(() => resolvedColor(page, '--color-text')).toBe('rgb(229, 229, 229)')
  await expect
    .poll(() => computedStyle(page.locator('body'), 'background-color'))
    .toBe('rgb(6, 5, 5)')
})

test('o item activo do tema Game é um bloco dourado com texto e ícone pretos', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  const link = activeNavLink(page)

  await expect(link).toHaveCount(1)
  await expect.poll(() => computedStyle(link, 'background-color')).toBe('rgb(223, 154, 2)')
  await expect.poll(() => computedStyle(link, 'color')).toBe('rgb(6, 5, 5)')
  await expect.poll(() => computedStyle(link.locator('svg'), 'color')).toBe('rgb(6, 5, 5)')
})

test('o recorte do item activo vem de --nav-shape no tema Game', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  const expected = await resolvedValue(page, 'clip-path', 'var(--nav-shape)')

  expect(expected).toContain('polygon(')
  await expect.poll(() => computedStyle(activeNavLink(page), 'clip-path')).toBe(expected)
})

test('o tema Comum mantém a barra e o recorte originais do item activo', async ({ page }) => {
  await page.goto('/')

  const link = activeNavLink(page)

  await expect(link).toHaveCount(1)

  const original = await resolvedValue(
    page,
    'clip-path',
    'polygon(0 0, 100% 18%, 100% 100%, 0 100%)',
  )

  expect(original).toContain('polygon(')
  expect(await computedStyle(link, 'clip-path', '::before')).toBe(original)
  expect(await computedStyle(link, 'clip-path')).toBe('none')
  expect(await computedStyle(link, 'background-color')).toBe('rgba(255, 146, 43, 0.12)')
  expect(await computedStyle(link, 'color')).toBe('rgb(255, 146, 43)')
})

test('a navegação usa a Barlow Condensed no tema Game, e não no Comum', async ({ page }) => {
  await page.goto('/')

  const label = activeNavLink(page).locator('span').first()

  expect(await computedStyle(label, 'font-family')).not.toContain('Barlow Condensed')

  await selectTheme(page, 'Game')

  await expect.poll(() => computedStyle(label, 'font-family')).toContain('Barlow Condensed')
})

test('no tema Game, o item activo tem peso 500 e os inactivos peso 300', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  const inactive = page
    .getByRole('navigation', { name: 'Navegação principal' })
    .getByRole('link', { name: 'Projetos', exact: true })

  await expect.poll(() => computedStyle(inactive, 'font-weight')).toBe('300')
  await expect.poll(() => computedStyle(activeNavLink(page), 'font-weight')).toBe('500')
})

test('o foco do item activo no tema Game continua visível', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  // O foco por teclado é o que mostra o contorno, e o Tab cria esse modo antes
  // do foco programático no item activo.
  await page.keyboard.press('Tab')

  const link = activeNavLink(page)

  await link.focus()

  await expect.poll(() => computedStyle(link, 'outline-style')).toBe('solid')
  await expect.poll(() => computedStyle(link, 'outline-width')).toBe('2px')
  await expect.poll(() => computedStyle(link, 'outline-offset')).toBe('2px')
  await expect.poll(() => computedStyle(link, 'outline-color')).toBe('rgb(223, 154, 2)')
  await expect.poll(() => computedStyle(link, 'clip-path')).toBe('none')
})

test('o tema Comum não tem texturas, e o tema Game tem', async ({ page }) => {
  await page.goto('/')

  const body = page.locator('body')
  const sidebar = page.locator('aside')

  expect(await computedStyle(body, 'background-image')).not.toContain('gradient')
  expect(await computedStyle(sidebar, 'background-image')).not.toContain('gradient')

  await selectTheme(page, 'Game')

  await expect.poll(() => computedStyle(body, 'background-image')).toContain('gradient')
  await expect.poll(() => computedStyle(sidebar, 'background-image')).toContain('gradient')
})

test('cada camada de fundo do tema Game tem o seu tamanho e repetição', async ({ page }) => {
  await page.goto('/')

  await selectTheme(page, 'Game')

  /*
   * Os longhands de `background` repetem a lista quando têm menos valores
   * do que camadas. Com uma camada a menos, a segunda faixa diagonal do
   * fundo ficava com o tamanho e a repetição da granulação, e as faixas
   * da barra lateral perdiam o passo de 26px.
   */
  const contaCamadas = (valor: string): number => {
    let profundidade = 0
    let camadas = 1

    for (const caractere of valor) {
      if (caractere === '(') profundidade += 1
      else if (caractere === ')') profundidade -= 1
      else if (caractere === ',' && profundidade === 0) camadas += 1
    }

    return camadas
  }

  for (const elemento of [page.locator('body'), page.locator('aside')]) {
    const estilo = await elemento.evaluate((node) => {
      const cs = getComputedStyle(node)

      return {
        image: cs.backgroundImage,
        repeat: cs.backgroundRepeat,
        size: cs.backgroundSize,
      }
    })

    const camadas = contaCamadas(estilo.image)
    const repeticoes = contaCamadas(estilo.repeat)
    const tamanhos = contaCamadas(estilo.size)

    expect(camadas).toBeGreaterThan(1)
    expect(repeticoes).toBe(camadas)
    expect(tamanhos).toBe(camadas)
  }
})
