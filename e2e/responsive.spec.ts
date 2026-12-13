import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'
import type { Profile, Project } from '../src/types'

const SECTION_ROUTES = [
  { id: 'inicio', label: 'INÍCIO' },
  { id: 'projetos', label: 'PROJETOS' },
  { id: 'jogos', label: 'JOGOS' },
  { id: 'artigos', label: 'ARTIGOS' },
  { id: 'experimentos', label: 'EXPERIMENTOS' },
] as const

const PAGE_ROUTES = [
  { path: '/', label: 'INÍCIO' },
  { path: '/contato', label: 'CONTATO' },
  { path: '/sobre-mim', label: 'SOBRE MIM' },
  { path: '/design-system', label: 'CATÁLOGO DE COMPONENTES' },
] as const

const MIN_TOUCH_TARGET_PX = 44

/**
 * Abaixo deste valor a navegação por secções é uma faixa horizontal.
 *
 * A faixa substitui a navegação fixa da landing, e a medida vem da secção
 * 11.1 de `design.md`.
 */
const SIDE_NAV_BREAKPOINT_PX = 1200

/**
 * Abaixo deste valor a navegação por secções desaparece.
 *
 * No mobile, a navegação passa a viver no menu em painel, que é uma
 * tarefa posterior.
 */
const MOBILE_BREAKPOINT_PX = 768

const filledProfile: Profile = {
  name: 'Maria Silva',
  role: 'Engenheira de Software',
  summary: 'Resumo de teste para o perfil preenchido.',
  photoUrl: '/images/foto-perfil.jpg',
  location: 'Porto',
  social: [],
}

const contactProfile: Profile = {
  ...filledProfile,
  social: [
    { label: 'GitHub', url: 'https://github.com/utilizador-teste', icon: 'github' },
    { label: 'Email', url: 'mailto:teste@exemplo.test', icon: 'email' },
  ],
}

const emptyProfile: Profile = {
  name: '',
  role: '',
  summary: '',
  photoUrl: '',
  location: '',
  social: [],
}

const projectFixture: Project[] = [
  {
    title: 'Projeto de teste',
    description: 'Descrição curta para validar a vitrine de projetos.',
    technologies: ['React', 'TypeScript', 'CSS Modules'],
    repositoryUrl: 'https://github.com/exemplo/projeto-teste',
    liveUrl: 'https://exemplo.test/projeto-teste',
  },
]

async function setProfileOverride(page: Page, profile: Profile): Promise<void> {
  await page.addInitScript((value) => {
    ;(window as unknown as { __PORTFOLIO_PROFILE__?: Profile }).__PORTFOLIO_PROFILE__ = value
  }, profile)
}

async function setProjectsOverride(page: Page, projects: Project[]): Promise<void> {
  await page.addInitScript((value) => {
    ;(window as unknown as { __PORTFOLIO_PROJECTS__?: Project[] }).__PORTFOLIO_PROJECTS__ = value
  }, projects)
}

function navigation(page: Page): Locator {
  return page.getByRole('navigation', { name: 'Navegação do site', exact: true })
}

function sideNavigation(page: Page): Locator {
  return page.getByRole('navigation', { name: 'Secções da página', exact: true })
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

function isMobileViewport(page: Page): boolean {
  return (page.viewportSize()?.width ?? 0) < MOBILE_BREAKPOINT_PX
}

function isFixedSideNavViewport(page: Page): boolean {
  return (page.viewportSize()?.width ?? 0) >= SIDE_NAV_BREAKPOINT_PX
}

async function horizontalOverflow(page: Page): Promise<number> {
  return page.evaluate(
    () => document.documentElement.scrollWidth - document.documentElement.clientWidth,
  )
}

test('não tem overflow horizontal em nenhuma das páginas', async ({ page }) => {
  for (const route of PAGE_ROUTES) {
    await page.goto(route.path)

    const overflow = await horizontalOverflow(page)

    expect(overflow, `overflow horizontal em ${route.path}`).toBeLessThanOrEqual(0)
  }
})

test('não tem overflow horizontal durante a navegação por clique', async ({ page }) => {
  await page.goto('/')

  const menu = navigation(page)

  for (const route of PAGE_ROUTES.slice(1)) {
    await menu.getByRole('link', { name: route.label, exact: true }).click()
    await expect.poll(() => new URL(page.url()).pathname).toBe(route.path)

    const overflow = await horizontalOverflow(page)

    expect(overflow, `overflow horizontal em ${route.path}`).toBeLessThanOrEqual(0)
  }
})

test('a navegação por secções mostra as cinco âncoras da landing', async ({ page }) => {
  test.skip(isMobileViewport(page), 'A navegação por secções não é renderizada no mobile')

  await page.goto('/')

  const menu = sideNavigation(page)

  await expect(menu).toHaveCount(1)

  for (const section of SECTION_ROUTES) {
    const link = menu.getByRole('link', { name: section.label, exact: true })

    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('href', `#${section.id}`)
  }
})

test('no mobile, a navegação por secções desaparece', async ({ page }) => {
  test.skip(!isMobileViewport(page), 'A navegação por secções só desaparece abaixo de 768px')

  await page.goto('/')

  /*
   * A navegação é removida do fluxo com `display: none`, e por isso os
   * seus links não são focáveis nem anunciáveis.
   */
  await expect(sideNavigation(page)).toBeHidden()
})

test('no desktop, a navegação por secções é fixa ao lado do conteúdo', async ({ page }) => {
  test.skip(!isFixedSideNavViewport(page), 'A navegação fixa só existe a partir de 1200px')

  await page.goto('/')

  const menu = sideNavigation(page)

  await expect(menu).toBeVisible()

  const position = await menu.evaluate((element) => getComputedStyle(element).position)

  expect(position).toBe('fixed')
})

test('os alvos de toque da navegação por secções têm pelo menos 44 × 44 px', async ({ page }) => {
  test.skip(isMobileViewport(page), 'A navegação por secções não existe no mobile')

  await page.goto('/')

  const targets = sideNavigation(page).locator('a[href]')

  await expect(targets).toHaveCount(SECTION_ROUTES.length)

  for (const target of await targets.all()) {
    const href = (await target.getAttribute('href')) ?? ''
    const box = await target.boundingBox()

    expect(box?.width ?? 0, `largura de ${href}`).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET_PX)
    expect(box?.height ?? 0, `altura de ${href}`).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET_PX)
  }
})

test('a barra superior não cobre o conteúdo', async ({ page }) => {
  await page.goto('/')

  const layout = await page.evaluate(() => {
    const content = document.getElementById('conteudo')
    const header = document.querySelector('header')
    const section = content?.querySelector('section') ?? null

    if (content === null || header === null || section === null) {
      return null
    }

    /*
     * A barra superior é fixa, e o conteúdo começa abaixo dela. Ao rolar
     * até ao fundo, a última secção tem de continuar a ficar dentro da
     * área visível, e não debaixo da barra.
     */
    content.scrollTop = content.scrollHeight

    return {
      position: getComputedStyle(header).position,
      headerBottom: header.getBoundingClientRect().bottom,
      contentTop: content.getBoundingClientRect().top,
      sectionBottom: section.getBoundingClientRect().bottom,
    }
  })

  if (layout === null) {
    throw new Error('Área de conteúdo, secção ou barra superior não encontradas')
  }

  expect(layout.position).toBe('fixed')
  // A área de conteúdo começa abaixo da barra superior.
  expect(layout.contentTop).toBeGreaterThanOrEqual(layout.headerBottom - 1)
})

test('o último elemento do conteúdo permanece acessível', async ({ page }) => {
  await page.goto('/')

  const probe = await page.evaluate(() => {
    const content = document.getElementById('conteudo')
    const section = content?.querySelector('section:last-of-type') ?? null

    if (content === null || section === null) {
      return null
    }

    // A área de conteúdo tem a sua própria barra de rolagem, pelo que é
    // ela que se desloca até ao fim, e não o documento.
    content.scrollTop = content.scrollHeight

    // O último elemento de conteúdo que está visível no fundo da área de
    // conteúdo. Medir o último elemento do DOM não serve, porque pode ter
    // ficado acima da área visível e a comparação seria trivialmente
    // verdadeira. Os painéis das habilidades fechados continuam a ter
    // caixas de layout para os filhos, e por isso esses filhos não contam
    // como conteúdo visível.
    const estaVisivel = (el: Element): boolean => {
      if (el.getBoundingClientRect().height === 0) {
        return false
      }

      const details = el.closest('details')

      if (details !== null && !details.open) {
        const summary = details.querySelector('summary')

        if (summary === null || (el !== summary && !summary.contains(el))) {
          return false
        }
      }

      return true
    }

    const candidatos = Array.from(section.querySelectorAll('p, li, a, h3, img, ul, div')).filter(
      estaVisivel,
    )

    const ultimo = candidatos[candidatos.length - 1] ?? null

    if (ultimo === null) {
      return null
    }

    const rect = ultimo.getBoundingClientRect()

    return {
      tag: ultimo.tagName,
      scrollTop: content.scrollTop,
      transborda: content.scrollHeight > content.clientHeight,
      // O fundo do último elemento de conteúdo tem de ficar dentro da
      // área de conteúdo visível.
      dentroDaArea: rect.bottom <= content.getBoundingClientRect().bottom + 1,
    }
  })

  expect(probe).not.toBeNull()
  expect(probe?.tag).not.toBeNull()
  expect(probe?.dentroDaArea).toBe(true)

  // O scroll interno só pode ser observado quando o conteúdo excede a
  // viewport. Sem conteúdo real, a condição não é observada.
  if (probe?.transborda === true) {
    expect(probe?.scrollTop).toBeGreaterThan(0)
  } else {
    console.log('Condição de conteúdo não observada: /: o conteúdo atual não excede a viewport')
  }
})

test('o tabulador percorre o link de salto, a navegação por secções e o menu do site', async ({
  page,
}) => {
  await page.goto('/')
  await waitForRoute(page)

  /*
   * A ordem é a ordem do DOM: o link de salto vem primeiro, depois a
   * barra superior, e só depois a navegação por secções, que vive ao lado
   * do conteúdo.
   *
   * No mobile a navegação por secções está removida do fluxo, e por isso
   * os seus links não são focáveis.
   */
  const expected = [
    '#conteudo',
    ...PAGE_ROUTES.map((route) => route.path),
    ...(isMobileViewport(page) ? [] : SECTION_ROUTES.map((section) => `#${section.id}`)),
  ]
  const actual: string[] = []

  for (let index = 0; index < expected.length; index += 1) {
    await page.keyboard.press('Tab')

    actual.push(await page.evaluate(() => document.activeElement?.getAttribute('href') ?? ''))
  }

  expect(actual).toEqual(expected)
})

test('o foco é sempre visível durante a navegação por teclado', async ({ page }) => {
  await page.goto('/')
  await waitForRoute(page)

  const focusableCount =
    PAGE_ROUTES.length + (isMobileViewport(page) ? 0 : SECTION_ROUTES.length) + 1

  for (let index = 0; index < focusableCount; index += 1) {
    await page.keyboard.press('Tab')

    const outline = await page.evaluate(() => {
      const element = document.activeElement

      if (element === null) {
        return null
      }

      const style = getComputedStyle(element)

      return { width: style.outlineWidth, style: style.outlineStyle }
    })

    expect(outline, `foco no elemento ${index + 1}`).not.toBeNull()
    expect(outline?.style).not.toBe('none')
    expect(parseFloat(outline?.width ?? '0')).toBeGreaterThan(0)
  }
})

test('o link de salto fica visível quando recebe foco', async ({ page }) => {
  await page.goto('/')
  await waitForRoute(page)

  await page.keyboard.press('Tab')

  const skipLink = page.getByRole('link', { name: /saltar para o conteúdo/i })

  await expect(skipLink).toBeFocused()
  await expect.poll(async () => (await skipLink.boundingBox())?.y ?? -1).toBeGreaterThanOrEqual(0)
})

test('a ilustração do herói é decorativa', async ({ page }) => {
  await setProfileOverride(page, emptyProfile)
  await page.goto('/')

  const decorativeImages = page.locator('img[alt=""]')
  await expect(decorativeImages).toHaveCount(1)
  await expect(decorativeImages.first()).toHaveAttribute('alt', '')
})

test('renderiza a ilustração do herói sem moldura circular e com dimensões responsivas', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await setProfileOverride(page, filledProfile)
  await page.goto('/')

  const illustration = page.locator('section#inicio img[alt=""]')
  await expect(illustration).toHaveCount(1)

  const desktop = await illustration.evaluate((element) => {
    const frame = element.parentElement
    if (frame === null || frame === undefined) {
      return null
    }

    const frameRect = frame.getBoundingClientRect()
    const frameStyles = window.getComputedStyle(frame)
    const image = element as HTMLImageElement

    return {
      width: frameRect.width,
      height: frameRect.height,
      radius: frameStyles.borderRadius,
      background: frameStyles.backgroundColor,
      overflow: frameStyles.overflow,
      naturalWidth: image.naturalWidth,
      naturalHeight: image.naturalHeight,
    }
  })

  expect(desktop).not.toBeNull()
  expect((desktop?.naturalWidth ?? 0) > 0 || (desktop?.width ?? 0) > 0).toBe(true)
  expect(desktop?.width ?? 0).toBeGreaterThan(600)
  expect(desktop?.width ?? 0).toBeLessThanOrEqual(701)

  /*
   * A ilustração mantém a proporção do SVG fornecido, e o enquadramento
   * não a recorta nem a moldura em círculo. O fundo é transparente: quem
   * decide é a camada de fundo decorativo.
   */
  const naturalRatio = (desktop?.naturalWidth ?? 0) / (desktop?.naturalHeight ?? 1)
  const renderedRatio = (desktop?.width ?? 0) / (desktop?.height ?? 1)
  expect(Math.abs(naturalRatio - renderedRatio)).toBeLessThan(0.05)
  expect(desktop?.radius).not.toBe('50%')
  expect(desktop?.overflow).not.toBe('hidden')
  expect(desktop?.background).toBe('rgba(0, 0, 0, 0)')

  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')

  const mobileBox = await page.locator('section#inicio img[alt=""]').evaluate((element) => {
    const frame = element.parentElement
    if (frame === null || frame === undefined) {
      return null
    }

    const rect = frame.getBoundingClientRect()
    return { width: rect.width, height: rect.height }
  })

  expect(mobileBox).not.toBeNull()
  expect(mobileBox?.width ?? 0).toBeGreaterThan(200)
  expect(mobileBox?.width ?? 0).toBeLessThanOrEqual(263)
  expect((mobileBox?.height ?? 0) > (mobileBox?.width ?? 0)).toBe(true)
})

test('a secção inicial encosta ao topo da página, com margem mínima', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await setProfileOverride(page, filledProfile)
  await page.goto('/')

  /*
   * A área de conteúdo tem a sua própria barra de rolagem, e começa
   * abaixo da barra superior fixa. A secção inicial abre a página, e por
   * isso encosta ao topo dessa área com a margem mínima.
   */
  const gap = await page.evaluate(() => {
    const content = document.getElementById('conteudo')
    const section = document.getElementById('inicio')

    if (content === null || section === null) {
      return null
    }

    const contentRect = content.getBoundingClientRect()
    const sectionRect = section.getBoundingClientRect()

    return {
      top: sectionRect.top - contentRect.top,
      paddingTop: window.getComputedStyle(section).paddingTop,
    }
  })

  expect(gap).not.toBeNull()
  expect(gap?.top ?? 0).toBeGreaterThanOrEqual(0)
  expect(gap?.top ?? 0).toBeLessThanOrEqual(32)
  expect(gap?.paddingTop).toBe('16px')
})

test('com nome, a identidade da landing é nomeada pelo nome completo do perfil', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await setProfileOverride(page, filledProfile)
  await page.goto('/')

  /*
   * A identidade da landing é o `h1` da secção `#inicio`, e é nomeada pelo
   * nome completo do perfil. O logo foi retirado, e o nome não aparece
   * duas vezes.
   */
  const identity = page.locator('main section#inicio h1')

  await expect(identity).toHaveAccessibleName(filledProfile.name)

  // O nome não aparece duas vezes.
  await expect(page.locator('main p', { hasText: filledProfile.name })).toHaveCount(0)
})

test('o hero mostra a lista de hard skills sem scroll horizontal', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.goto('/')

  const rail = page.getByRole('complementary', { name: 'Hard skills' })
  await expect(rail).toBeVisible()
  await expect(rail.getByText('HARD SKILLS', { exact: true })).toBeVisible()
  await expect(rail.getByRole('listitem')).toHaveCount(16)
  await expect(rail.getByRole('listitem').first()).toHaveText('TypeScript')

  const overflow = await horizontalOverflow(page)
  expect(overflow).toBeLessThanOrEqual(0)
})

test('a vitrine de projetos mantém a proporção da média e o tamanho do selo no desktop', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await setProjectsOverride(page, projectFixture)
  await page.goto('/')

  const section = page.locator('section#projetos')
  const showcase = section.locator('article').first()
  const media = showcase.locator(
    '[role="img"][aria-label="Pré-visualização do projeto Projeto de teste"]',
  )
  // A moldura e o selo são os dois elementos com data-state="default"; o selo é o segundo.
  const badge = showcase.locator('div[data-state="default"]').nth(1)

  await expect(showcase).toBeVisible()
  await expect(media).toBeVisible()
  await expect(badge).toBeVisible()
  await expect(badge).toHaveText('1')

  const mediaBox = await media.boundingBox()
  const badgeBox = await badge.boundingBox()

  expect(mediaBox).not.toBeNull()
  expect(badgeBox).not.toBeNull()

  expect(mediaBox?.width ?? 0).toBeGreaterThan(740)
  expect(mediaBox?.width ?? 0).toBeLessThanOrEqual(756)
  expect((mediaBox?.width ?? 0) / (mediaBox?.height ?? 1)).toBeCloseTo(756 / 492, 2)

  expect(Math.abs((badgeBox?.width ?? 0) - 148)).toBeLessThanOrEqual(2)
  expect(Math.abs((badgeBox?.height ?? 0) - 148)).toBeLessThanOrEqual(2)
})

test('a vitrine de projetos adapta a média e o selo no mobile', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await setProjectsOverride(page, projectFixture)
  await page.goto('/')

  const section = page.locator('section#projetos')
  const showcase = section.locator('article').first()
  const media = showcase.locator(
    '[role="img"][aria-label="Pré-visualização do projeto Projeto de teste"]',
  )
  // A moldura e o selo são os dois elementos com data-state="default"; o selo é o segundo.
  const badge = showcase.locator('div[data-state="default"]').nth(1)

  await expect(showcase).toBeVisible()
  await expect(media).toBeVisible()
  await expect(badge).toBeVisible()
  await expect(badge).toHaveText('1')

  const mediaBox = await media.boundingBox()
  const badgeBox = await badge.boundingBox()

  expect(mediaBox).not.toBeNull()
  expect(badgeBox).not.toBeNull()

  expect(mediaBox?.width ?? 0).toBeGreaterThan(300)
  expect(mediaBox?.width ?? 0).toBeLessThanOrEqual(343)
  expect((mediaBox?.width ?? 0) / (mediaBox?.height ?? 1)).toBeCloseTo(756 / 492, 2)

  expect(Math.abs((badgeBox?.width ?? 0) - 96)).toBeLessThanOrEqual(2)
  expect(Math.abs((badgeBox?.height ?? 0) - 96)).toBeLessThanOrEqual(2)
})

test('os links da página e os canais de contacto têm destino válido', async ({ page }) => {
  await setProfileOverride(page, contactProfile)
  await page.goto('/contato')

  const hrefs = await page
    .locator('a[href]')
    .evaluateAll((links) => links.map((link) => link.getAttribute('href') ?? ''))

  for (const href of hrefs) {
    expect(href).not.toBe('')
    expect(href).not.toMatch(/^javascript:/i)
  }

  const channels = page.locator('section#contato a[href]')
  await expect(channels).toHaveCount(contactProfile.social.length)
})
