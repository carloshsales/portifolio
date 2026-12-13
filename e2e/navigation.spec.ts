import { expect, test } from '@playwright/test'
import type { Page } from '@playwright/test'

interface PageRoute {
  path: string
  id: string
  label: string
  heading?: string
  headingLevel?: 1 | 2
  /**
   * O título está escondido da vista.
   *
   * A tela inicial não mostra título: o `h1` continua na árvore de
   * acessibilidade, mas não é desenhado.
   */
  hiddenHeading?: boolean
}

const PAGES: readonly PageRoute[] = [
  { path: '/', id: 'inicio', label: 'INÍCIO', headingLevel: 1, hiddenHeading: true },
  { path: '/contato', id: 'contato', label: 'CONTATO', heading: 'Contato', headingLevel: 1 },
  {
    path: '/sobre-mim',
    id: 'sobre-mim',
    label: 'SOBRE MIM',
    heading: 'Sobre mim',
    headingLevel: 1,
  },
]

/**
 * As cinco secções da landing, por âncora.
 *
 * A navegação lateral aponta para a âncora de cada uma delas, e não para
 * uma rota: a rota continua a ser a da landing.
 */
const SECTIONS = [
  { id: 'inicio', label: 'INÍCIO' },
  { id: 'projetos', label: 'PROJETOS' },
  { id: 'jogos', label: 'JOGOS' },
  { id: 'artigos', label: 'ARTIGOS' },
  { id: 'experimentos', label: 'EXPERIMENTOS' },
] as const

/**
 * As oito secções do catálogo, pela ordem da secção 15.1 de `design.md`.
 *
 * A rota entra na barra superior, e não entra na navegação lateral: as
 * âncoras continuam a ser as cinco secções da landing.
 */
const CATALOG_SECTIONS = [
  'fundamentos',
  'tipografia',
  'espaco-e-forma',
  'primitivas',
  'navegacao',
  'movimento',
  'acessibilidade',
  'tokens',
] as const

const REDIRECTS = [
  { path: '/projetos', hash: '#projetos' },
  { path: '/jogos', hash: '#jogos' },
  { path: '/artigos', hash: '#artigos' },
  { path: '/experimentos', hash: '#experimentos' },
] as const

const SCROLL_TOLERANCE_PX = 1

/**
 * Abaixo deste valor a navegação por secções não é renderizada.
 *
 * No mobile, a navegação por secções passa a viver no menu em painel, e
 * as secções a uma lista vertical no hero. A secção 11.5 de `design.md`
 * descreve esse comportamento.
 */
const MOBILE_BREAKPOINT_PX = 768

function navigation(page: Page): Locator {
  return page.getByRole('navigation', { name: 'Navegação do site', exact: true })
}

function sideNavigation(page: Page): Locator {
  return page.getByRole('navigation', { name: 'Secções da página', exact: true })
}

function isMobileViewport(page: Page): boolean {
  return (page.viewportSize()?.width ?? 0) < MOBILE_BREAKPOINT_PX
}

/**
 * Aguarda que a rota termine de resolver.
 *
 * O router resolve a rota de forma assíncrona, e enquanto isso decorre o
 * documento ainda não tem conteúdo. Um `Tab` enviado antes da resolução
 * perde-se, porque o router repõe o foco quando a rota fica pronta. Por isso
 * os testes que interagem com o teclado esperam pelo título da secção, que
 * só existe depois da rota estar renderizada.
 */
async function waitForRoute(page: Page): Promise<void> {
  await expect(page.locator('main section').first()).toBeVisible()
}

for (const route of PAGES) {
  test(`carregamento direto de ${route.path} apresenta a seção e marca o link ativo`, async ({
    page,
  }) => {
    const response = await page.goto(route.path)

    expect(response?.status()).toBe(200)

    const section = page.locator(`main section#${route.id}`)
    const heading = section.getByRole('heading', { level: route.headingLevel ?? 2 })

    const headingId = (await heading.getAttribute('id')) ?? ''

    await expect(heading).toHaveCount(1)
    await expect(heading).not.toHaveText('')
    await expect(section).toHaveAttribute('aria-labelledby', headingId)

    if (route.hiddenHeading === true) {
      /*
       * O título está escondido da vista, mas continua a nomear a
       * secção para a acessibilidade.
       */
      await expect(heading).toBeHidden()
      await expect(heading).toHaveText(/\S/)
    } else {
      await expect(heading).toBeVisible()
    }

    if (route.heading !== undefined) {
      await expect(heading).toHaveText(route.heading)
    }

    const current = navigation(page).locator('a[aria-current="page"]')

    await expect(current).toHaveCount(1)
    await expect(current).toHaveAttribute('href', route.path)
  })
}

for (const route of REDIRECTS) {
  test(`carregamento direto de ${route.path} redirecciona para a âncora da página inicial`, async ({
    page,
  }) => {
    const response = await page.goto(route.path)

    expect(response?.status()).toBe(200)

    await expect.poll(() => new URL(page.url()).pathname).toBe('/')
    await expect.poll(() => new URL(page.url()).hash).toBe(route.hash)

    const heading = page.locator('main section#inicio h1')

    /*
     * O `h1` da tela inicial está escondido da vista, mas continua a
     * nomear a secção.
     */
    await expect(heading).toBeHidden()
    await expect(heading).not.toHaveText('')

    const current = navigation(page).locator('a[aria-current="page"]')

    await expect(current).toHaveCount(1)
    await expect(current).toHaveAttribute('href', '/')
  })
}

test('o menu lista as páginas pela ordem declarada', async ({ page }) => {
  await page.goto('/')

  const links = navigation(page).locator('a')
  const hrefs = await links.evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('href')),
  )

  expect(hrefs).toEqual([...PAGES.map((route) => route.path), '/design-system'])
})

test('a landing apresenta as cinco secções, cada uma com a sua âncora', async ({ page }) => {
  await page.goto('/')

  for (const section of SECTIONS) {
    const target = page.locator(`main section#${section.id}`)

    await expect(target).toHaveCount(1)
    await expect(target).toBeVisible()
  }
})

test('a navegação lateral lista as cinco secções pela ordem declarada', async ({ page }) => {
  test.skip(isMobileViewport(page), 'A navegação por secções não é renderizada no mobile')

  await page.goto('/')

  const menu = sideNavigation(page)

  await expect(menu).toHaveCount(1)

  const links = menu.getByRole('link')
  const hrefs = await links.evaluateAll((elements) =>
    elements.map((element) => element.getAttribute('href')),
  )

  expect(hrefs).toEqual(SECTIONS.map((section) => `#${section.id}`))
})

test('a navegação lateral só existe na landing', async ({ page }) => {
  for (const route of PAGES.filter((item) => item.path !== '/')) {
    await page.goto(route.path)

    await expect(sideNavigation(page)).toHaveCount(0)
  }
})

test('a navegação lateral usa o display XL e o passo medido na referência', async ({ page }) => {
  test.skip(isMobileViewport(page), 'A navegação por secções não é renderizada no mobile')
  test.skip(
    (page.viewportSize()?.width ?? 0) < 1200,
    'A navegação é uma faixa horizontal abaixo de 1200px',
  )

  await page.goto('/')

  const links = sideNavigation(page).getByRole('link')

  const first = await links.nth(0).evaluate((element) => {
    const style = window.getComputedStyle(element)

    return {
      fontFamily: style.fontFamily,
      fontSize: parseFloat(style.fontSize),
      top: element.getBoundingClientRect().top,
    }
  })

  const second = await links.nth(1).evaluate((element) => element.getBoundingClientRect().top)

  // 48 px em New Amsterdam, como na secção 7.4 de `design.md`.
  expect(first.fontFamily).toContain('New Amsterdam')
  expect(first.fontSize).toBe(48)

  // E o passo de 90 px entre os itens.
  expect(second - first.top).toBeCloseTo(90, 0)
})

for (const section of SECTIONS) {
  test(`clicar em ${section.label} leva à secção ${section.id} sem mudar de rota`, async ({
    page,
  }) => {
    test.skip(isMobileViewport(page), 'A navegação por secções não é renderizada no mobile')

    await page.goto('/')

    const menu = sideNavigation(page)

    await menu.getByRole('link', { name: section.label, exact: true }).click()

    await expect.poll(() => new URL(page.url()).hash).toBe(`#${section.id}`)
    expect(new URL(page.url()).pathname).toBe('/')

    /*
     * A área de conteúdo tem a sua própria barra de rolagem, e é ela que
     * se desloca. A secção fica logo abaixo do topo visível, com o
     * `scroll-margin-top` a separá-la.
     */
    const position = await page.evaluate((id) => {
      const content = document.getElementById('conteudo')
      const target = document.getElementById(id)

      if (content === null || target === null) {
        return null
      }

      return {
        contentTop: content.getBoundingClientRect().top,
        targetTop: target.getBoundingClientRect().top,
      }
    }, section.id)

    expect(position).not.toBeNull()
    // A secção para logo abaixo do topo da área de conteúdo, com o
    // `--space-6` de separação.
    expect(position?.targetTop).toBeCloseTo((position?.contentTop ?? 0) + 24, 0)
  })
}

test('o item activo acompanha a secção visível', async ({ page }) => {
  test.skip(isMobileViewport(page), 'A navegação por secções não é renderizada no mobile')

  await page.goto('/')

  const menu = sideNavigation(page)

  await expect(menu.locator('a[aria-current="true"]')).toHaveCount(1)
  await expect(menu.locator('a[aria-current="true"]')).toHaveAttribute('href', '#inicio')

  await menu.getByRole('link', { name: 'EXPERIMENTOS', exact: true }).click()

  await expect(menu.locator('a[aria-current="true"]')).toHaveCount(1)
  await expect(menu.locator('a[aria-current="true"]')).toHaveAttribute('href', '#experimentos')
})

test('o item activo acompanha o scroll da área de conteúdo', async ({ page }) => {
  test.skip(isMobileViewport(page), 'A navegação por secções não é renderizada no mobile')

  await page.goto('/')

  const menu = sideNavigation(page)

  /*
   * A área de conteúdo é o elemento com scroll próprio, e é ela que se
   * desloca. O item activo tem de seguir a secção que está a meio do que
   * o leitor está a ver.
   */
  for (const section of SECTIONS) {
    await page.evaluate((id) => {
      const content = document.getElementById('conteudo')
      const target = document.getElementById(id)

      if (content === null || target === null) {
        return
      }

      content.scrollTop = target.offsetTop - content.offsetTop
    }, section.id)

    await expect
      .poll(async () => await menu.locator('a[aria-current="true"]').first().getAttribute('href'), {
        timeout: 5000,
      })
      .toBe(`#${section.id}`)
  }
})

test('o estado activo da navegação lateral não depende só da cor', async ({ page }) => {
  test.skip(isMobileViewport(page), 'A navegação por secções não é renderizada no mobile')

  await page.goto('/')

  const active = sideNavigation(page).locator('a[aria-current="true"]')

  await expect(active).toHaveCount(1)

  // A régua de 2 px à esquerda acompanha o item activo.
  const rule = await active.evaluate((element) => {
    const style = window.getComputedStyle(element, '::before')

    return {
      content: style.content,
      width: parseFloat(style.width),
      background: style.backgroundColor,
    }
  })

  expect(rule.content).not.toBe('none')
  expect(rule.width).toBeGreaterThanOrEqual(2)
  expect(rule.background).not.toBe('rgba(0, 0, 0, 0)')
})

test('o rail de hard skills mostra os nomes no herói', async ({ page }) => {
  await page.goto('/')

  const rail = page.getByRole('complementary', { name: 'Hard skills' })

  await expect(rail).toBeVisible()
  await expect(rail.getByText('HARD SKILLS', { exact: true })).toBeVisible()
  await expect(rail.getByRole('listitem')).toHaveCount(16)
  await expect(rail.getByRole('listitem').first()).toHaveText('TypeScript')
  await expect(rail.getByRole('listitem').nth(15)).toHaveText('PostgreSQL')
})

test('o rail de hard skills não tem estrelas acima do título', async ({ page }) => {
  await page.goto('/')

  const rail = page.getByRole('complementary', { name: 'Hard skills' })

  /*
   * As estrelas ficam na camada de fundo decorativo, e não no rail: o
   * rail não desenha nenhum SVG.
   */
  await expect(rail.locator('svg')).toHaveCount(0)
})

test('o rail de hard skills usa duas colunas sem rolagem', async ({ page }) => {
  await page.goto('/')

  const rail = page.getByRole('complementary', { name: 'Hard skills' })

  const layout = await rail.locator('ul').evaluate((element) => {
    const styles = window.getComputedStyle(element)

    return {
      columns: styles.gridTemplateColumns.split(' ').length,
      overflowY: styles.overflowY,
      scrollHeight: element.scrollHeight,
      clientHeight: element.clientHeight,
    }
  })

  expect(layout.columns).toBe(2)
  expect(layout.overflowY).toBe('visible')
  expect(layout.scrollHeight).toBeLessThanOrEqual(layout.clientHeight)
})

test('clicar num item do menu muda de página sem deslocar o documento', async ({ page }) => {
  await page.goto('/')

  const menu = navigation(page)

  for (const route of PAGES.slice(1)) {
    const scrollBefore = await page.evaluate(() => window.scrollY)

    await menu.getByRole('link', { name: route.label, exact: true }).click()
    await expect.poll(() => new URL(page.url()).pathname).toBe(route.path)

    const current = menu.locator('a[aria-current="page"]')

    await expect(current).toHaveCount(1)
    await expect(current).toHaveAttribute('href', route.path)

    const scrollAfter = await page.evaluate(() => window.scrollY)

    expect(
      Math.abs(scrollAfter - scrollBefore),
      `deslocamento do documento ao ir para ${route.path}`,
    ).toBeLessThanOrEqual(SCROLL_TOLERANCE_PX)
  }
})

test('cada página tem a sua própria barra de rolagem e o documento não faz scroll', async ({
  page,
}) => {
  for (const route of PAGES) {
    await page.goto(route.path)

    const metrics = await page.evaluate(() => {
      const content = document.getElementById('conteudo')

      return {
        found: content !== null,
        overflowY: content === null ? '' : getComputedStyle(content).overflowY,
        contentHeight: content?.clientHeight ?? Number.POSITIVE_INFINITY,
        viewportHeight: window.innerHeight,
        documentHeight: document.documentElement.scrollHeight,
      }
    })

    expect(metrics.found, `área de conteúdo em ${route.path}`).toBe(true)
    expect(['auto', 'scroll'], `overflow-y da área de conteúdo em ${route.path}`).toContain(
      metrics.overflowY,
    )
    expect(
      metrics.contentHeight,
      `altura da área de conteúdo em ${route.path}`,
    ).toBeLessThanOrEqual(metrics.viewportHeight)
    expect(metrics.documentHeight, `altura do documento em ${route.path}`).toBeLessThanOrEqual(
      metrics.viewportHeight,
    )
  }
})

test('a barra de rolagem da página aparece quando o conteúdo excede a viewport', async ({
  page,
}, testInfo) => {
  const semConteudoExcedente: string[] = []

  for (const route of PAGES) {
    await page.goto(route.path)

    const excedeViewport = await page.evaluate(() => {
      const content = document.getElementById('conteudo')

      return content !== null && content.scrollHeight > content.clientHeight
    })

    if (!excedeViewport) {
      semConteudoExcedente.push(route.path)
      continue
    }

    const posicao = await page.evaluate(() => {
      const content = document.getElementById('conteudo')

      if (content === null) {
        return { scrollTop: 0, scrollY: window.scrollY }
      }

      content.scrollTop = content.scrollHeight

      return { scrollTop: content.scrollTop, scrollY: window.scrollY }
    })

    expect(posicao.scrollTop, `rolagem da área de conteúdo em ${route.path}`).toBeGreaterThan(0)
    expect(posicao.scrollY, `rolagem do documento em ${route.path}`).toBe(0)
  }

  if (semConteudoExcedente.length > 0) {
    const description = `${semConteudoExcedente.join(', ')}: o conteúdo atual não excede a viewport`

    testInfo.annotations.push({ type: 'condição de conteúdo não observada', description })
    console.log(`[${testInfo.project.name}] Condição de conteúdo não observada: ${description}`)
  }
})

test('o link de salto leva o foco ao conteúdo da página atual', async ({ page }) => {
  await page.goto('/sobre-mim')
  await waitForRoute(page)

  await page.keyboard.press('Tab')

  const skipLink = page.getByRole('link', { name: /saltar para o conteúdo/i })

  await expect(skipLink).toBeFocused()
  await page.keyboard.press('Enter')

  await expect(page.locator('main#conteudo')).toBeFocused()
  await expect.poll(() => new URL(page.url()).pathname).toBe('/sobre-mim')
})

test('o catálogo abre a partir da barra superior e não entra na navegação lateral', async ({
  page,
}) => {
  await page.goto('/sobre-mim')
  await waitForRoute(page)

  const link = navigation(page).getByRole('link', { name: 'CATÁLOGO DE COMPONENTES', exact: true })

  await expect(link).toBeVisible()
  await link.click()

  await expect.poll(() => new URL(page.url()).pathname).toBe('/design-system')

  await expect(page.getByRole('heading', { level: 1, name: 'DESIGN SYSTEM' })).toBeVisible()

  for (const id of CATALOG_SECTIONS) {
    const section = page.locator(`main section#${id}`)

    await expect(section, `secção #${id}`).toHaveCount(1)
    await expect(section, `secção #${id}`).toBeVisible()
  }

  await expect(navigation(page).locator('a[href="/design-system"]')).toHaveCount(1)
  await expect(sideNavigation(page)).toHaveCount(0)
})

test('a página Sobre mim já não tem ligação ao catálogo', async ({ page }) => {
  await page.goto('/sobre-mim')
  await waitForRoute(page)

  await expect(
    page.getByRole('link', { name: 'Catálogo de componentes', exact: true }),
  ).toHaveCount(0)
  await expect(page.locator('a[href="/design-system"]')).toHaveCount(0)
})

test('o botão da secção de movimento alterna a versão estática', async ({ page }) => {
  await page.goto('/design-system')

  const animada = page.getByRole('button', { name: 'Pausar movimento', exact: true })

  await expect(animada).toHaveAttribute('aria-pressed', 'false')
  await expect(page.getByText('Versão animada.', { exact: true })).toBeVisible()

  await animada.click()

  const estatica = page.getByRole('button', { name: 'Retomar movimento', exact: true })

  await expect(estatica).toHaveAttribute('aria-pressed', 'true')
  await expect(page.getByText('Versão estática.', { exact: true })).toBeVisible()
})
