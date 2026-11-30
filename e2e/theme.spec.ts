import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'

const THEMES = ['Tema atual', 'Game', 'Quadrinhos HQ', 'Vaporwave', 'Blueprint'] as const

const UNIMPLEMENTED = ['Game', 'Quadrinhos HQ', 'Vaporwave', 'Blueprint'] as const

const BOTTOM_BAR_BREAKPOINT_PX = 1024

const MIN_TOUCH_TARGET_PX = 44

function trigger(page: Page): Locator {
  return page.getByRole('button', { name: /^Tema:/ })
}

function menu(page: Page): Locator {
  return page.getByRole('menu', { name: 'Temas' })
}

function isBottomBarViewport(page: Page): boolean {
  return (page.viewportSize()?.width ?? 0) < BOTTOM_BAR_BREAKPOINT_PX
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
