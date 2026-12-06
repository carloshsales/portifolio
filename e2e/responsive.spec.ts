import { expect, test } from '@playwright/test'
import type { Locator, Page } from '@playwright/test'
import type { Profile } from '../src/types'

const SIDEBAR_ROUTES = [
  { path: '/', label: 'Início' },
  { path: '/projetos', label: 'Projetos' },
  { path: '/contato', label: 'Contato' },
  { path: '/jogos', label: 'Jogos' },
  { path: '/artigos', label: 'Artigos' },
  { path: '/experimentos', label: 'Experimentos' },
] as const

const PAGE_ROUTES = [
  { path: '/', label: 'INÍCIO' },
  { path: '/contato', label: 'CONTATO' },
  { path: '/sobre-mim', label: 'SOBRE MIM' },
] as const

const MIN_TOUCH_TARGET_PX = 44
const BOTTOM_BAR_BREAKPOINT_PX = 1024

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

async function setProfileOverride(page: Page, profile: Profile): Promise<void> {
  await page.addInitScript((value) => {
    ;(window as unknown as { __PORTFOLIO_PROFILE__?: Profile }).__PORTFOLIO_PROFILE__ = value
  }, profile)
}

function navigation(page: Page): Locator {
  return page.getByRole('navigation', { name: 'Navegação do site', exact: true })
}

function sidebarNavigation(page: Page): Locator {
  return page.getByRole('navigation', { name: 'Navegação principal', exact: true })
}

/**
 * Aguarda que a rota termine de resolver.
 *
 * O router resolve a rota de forma assíncrona, e enquanto isso decorre o
 * documento ainda não tem conteúdo. Um `Tab` enviado antes da resolução
 * perde-se, porque o router repõe o foco quando a rota fica pronta. Por isso
 * os testes que interagem com o teclado esperam pelo `h2` da secção, que só
 * existe depois da rota estar renderizada.
 */
async function waitForRoute(page: Page): Promise<void> {
  await expect(page.locator('main h2')).toBeVisible()
}

function isBottomBarViewport(page: Page): boolean {
  return (page.viewportSize()?.width ?? 0) < BOTTOM_BAR_BREAKPOINT_PX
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

test('a barra lateral mostra os seis links, visíveis e com o destino da rota', async ({ page }) => {
  await page.goto('/')

  const menu = sidebarNavigation(page)

  for (const route of SIDEBAR_ROUTES) {
    const link = menu.getByRole('link', { name: route.label, exact: true })

    await expect(link).toBeVisible()
    await expect(link).toHaveAttribute('href', route.path)
  }
})

test('abaixo de 1024px, cada link da barra lateral mostra só o ícone e mantém o rótulo no DOM', async ({
  page,
}) => {
  test.skip(!isBottomBarViewport(page), 'A barra inferior só existe abaixo de 1024px')

  await page.goto('/')

  const menu = sidebarNavigation(page)

  for (const route of SIDEBAR_ROUTES) {
    const link = menu.getByRole('link', { name: route.label, exact: true })

    /*
     * A navegação carrega os dois conjuntos de ícones, um de traço e um
     * cheio, e o CSS mostra só o do tema activo. A afirmação é que há um
     * ícone visível, e não que há um único ícone.
     *
     * O invólucro do ícone e o rótulo são ambos `span`, e por isso o
     * rótulo é procurado pelo texto.
     */
    const rotulo = link.getByText(route.label, { exact: true })

    await expect(link.locator('svg').first()).toBeVisible()
    await expect(rotulo).toHaveText(route.label)
    await expect(rotulo).toBeHidden()
  }
})

test('abaixo de 1024px, os alvos de toque têm pelo menos 44 × 44 px', async ({ page }) => {
  test.skip(!isBottomBarViewport(page), 'A barra inferior só existe abaixo de 1024px')

  await page.goto('/')

  const targets = page.locator('aside a[href]')

  /*
   * A barra lateral tem a marca e os seis links de navegação. O selector
   * de tema era um botão, e por isso nunca entrou nesta contagem: a remoção
   * não altera o número.
   */
  await expect(targets).toHaveCount(SIDEBAR_ROUTES.length + 1)

  for (const target of await targets.all()) {
    const href = (await target.getAttribute('href')) ?? ''
    const box = await target.boundingBox()

    expect(box?.width ?? 0, `largura de ${href}`).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET_PX)
    expect(box?.height ?? 0, `altura de ${href}`).toBeGreaterThanOrEqual(MIN_TOUCH_TARGET_PX)
  }
})

test('abaixo de 1024px, a barra inferior não cobre o fim do conteúdo', async ({ page }) => {
  test.skip(!isBottomBarViewport(page), 'A barra inferior só existe abaixo de 1024px')

  await page.goto('/')

  const layout = await page.evaluate(() => {
    const content = document.getElementById('conteudo')
    const bar = document.querySelector('nav')
    const section = content?.querySelector('section') ?? null

    if (content === null || bar === null || section === null) {
      return null
    }

    content.scrollTop = content.scrollHeight

    return {
      position: getComputedStyle(bar).position,
      barHeight: bar.getBoundingClientRect().height,
      barTop: bar.getBoundingClientRect().top,
      paddingBottom: parseFloat(getComputedStyle(content).paddingBottom),
      sectionBottom: section.getBoundingClientRect().bottom,
    }
  })

  if (layout === null) {
    throw new Error('Área de conteúdo, secção ou barra de navegação não encontradas')
  }

  expect(layout.position).toBe('fixed')
  expect(layout.paddingBottom).toBeGreaterThanOrEqual(layout.barHeight)
  expect(layout.sectionBottom).toBeLessThanOrEqual(layout.barTop)
})

test('o último elemento do conteúdo permanece acessível', async ({ page }) => {
  test.skip(!isBottomBarViewport(page), 'A barra inferior só existe abaixo de 1024px')

  await page.goto('/')

  const probe = await page.evaluate(() => {
    const content = document.getElementById('conteudo')
    const bar = document.querySelector('nav')
    const section = content?.querySelector('section:last-of-type') ?? null

    if (content === null || bar === null || section === null) {
      return null
    }

    // A área de conteúdo tem a sua própria barra de rolagem, pelo que é
    // ela que se desloca até ao fim, e não o documento.
    content.scrollTop = content.scrollHeight

    const barRect = bar.getBoundingClientRect()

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
    const visiveis = candidatos.filter((el) => {
      const r = el.getBoundingClientRect()

      return r.bottom > barRect.top
    })

    // Quando o conteúdo não transborda, nenhum elemento ultrapassa a barra
    // e a comparação seria trivialmente verdadeira para qualquer um deles.
    // Mede-se então o último elemento do DOM, que é o que a comparação
    // tem de proteger.
    const ultimo = visiveis[visiveis.length - 1] ?? candidatos[candidatos.length - 1] ?? null

    if (ultimo === null) {
      return null
    }

    const rect = ultimo.getBoundingClientRect()

    return {
      tag: ultimo.tagName,
      // O fundo do último elemento de conteúdo tem de ficar acima da barra
      // inferior. Se a barra cobrisse o conteúdo, o fundo ultrapassaria o
      // topo da barra e a asserção falharia.
      ultimoAcimaDaBarra: Math.round(rect.bottom) <= Math.round(barRect.top),
      ultimoBottom: Math.round(rect.bottom),
      barTop: Math.round(barRect.top),
      scrollTop: content.scrollTop,
      transborda: content.scrollHeight > content.clientHeight,
    }
  })

  expect(probe).not.toBeNull()
  expect(probe?.tag).not.toBeNull()

  // O último elemento de conteúdo tem de terminar acima da barra inferior.
  expect(probe?.ultimoAcimaDaBarra).toBe(true)

  // O scroll interno só pode ser observado quando o conteúdo excede a
  // viewport. Sem conteúdo real, a condição não é observada.
  if (probe?.transborda === true) {
    expect(probe?.scrollTop).toBeGreaterThan(0)
  } else {
    console.log('Condição de conteúdo não observada: /: o conteúdo atual não excede a viewport')
  }
})

test('o tabulador percorre o link de salto, a barra lateral e o menu do site', async ({ page }) => {
  await page.goto('/')
  await waitForRoute(page)

  const expected = [
    '#conteudo',
    '/',
    ...SIDEBAR_ROUTES.map((route) => route.path),
    ...PAGE_ROUTES.map((route) => route.path),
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

  const focusableCount = SIDEBAR_ROUTES.length + PAGE_ROUTES.length + 2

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

test('sem nome, não renderiza fotografia', async ({ page }) => {
  await setProfileOverride(page, emptyProfile)
  await page.goto('/')

  const images = await page.locator('img').count()
  expect(images).toBe(0)
})

test('sem nome, não renderiza texto alternativo vazio', async ({ page }) => {
  await setProfileOverride(page, emptyProfile)
  await page.goto('/')

  const emptyAltImages = await page.locator('img[alt=""]').count()
  expect(emptyAltImages).toBe(0)
})

test('com nome, renderiza fotografia com dimensões e estilo corretos em desktop', async ({
  page,
}) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await setProfileOverride(page, filledProfile)
  await page.goto('/')

  const photo = page.getByRole('img', { name: `Fotografia de ${filledProfile.name}` })
  await expect(photo).toBeVisible()

  const box = await photo.boundingBox()
  expect(box).not.toBeNull()
  expect(box?.width).toBe(240)
  expect(box?.height).toBe(240)

  const naturalWidth = await photo.evaluate((element) => (element as HTMLImageElement).naturalWidth)
  expect(naturalWidth).toBeGreaterThan(0)

  /*
   * A fotografia é renderizada pelo `PhotoFrame`, que é quem define a
   * moldura circular e o corte da imagem. A forma visível é a do
   * invólucro, e não a da imagem, que é rectangular por natureza.
   */
  const frame = photo.locator('..')
  const styles = await frame.evaluate((element) => {
    const computed = window.getComputedStyle(element)
    const image = element.querySelector('img')
    const imageStyles = image === null ? null : window.getComputedStyle(image)

    return {
      borderRadius: computed.borderRadius,
      overflow: computed.overflow,
      objectFit: imageStyles?.objectFit ?? null,
    }
  })

  expect(styles.borderRadius).toBe('50%')
  expect(styles.overflow).toBe('hidden')
  expect(styles.objectFit).toBe('cover')
})

test('com nome, renderiza fotografia com dimensões corretas em ecrãs até 767px', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await setProfileOverride(page, filledProfile)
  await page.goto('/')

  const photo = page.getByRole('img', { name: `Fotografia de ${filledProfile.name}` })
  await expect(photo).toBeVisible()

  const box = await photo.boundingBox()
  expect(box).not.toBeNull()
  expect(box?.width).toBe(180)
  expect(box?.height).toBe(180)
})

test('com nome, a barra lateral apresenta o logo, o nome e a identidade', async ({ page }) => {
  await page.setViewportSize({ width: 1280, height: 900 })
  await setProfileOverride(page, filledProfile)
  await page.goto('/')

  const brand = page.locator('aside h1')
  // A marca tem um logo SVG decorativo, e é nomeada pelo nome completo
  // do perfil. O bloco de identidade repete o nome visualmente, mas está
  // oculto à acessibilidade: o nome é anunciado uma só vez.
  await expect(brand.locator('svg')).toHaveCount(1)
  await expect(brand).toHaveAccessibleName(filledProfile.name)

  const identity = page.locator('aside p', { hasText: filledProfile.name })
  await expect(identity).toBeVisible()

  // O nome não aparece duas vezes na barra lateral.
  await expect(page.locator('aside p', { hasText: filledProfile.name })).toHaveCount(1)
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
