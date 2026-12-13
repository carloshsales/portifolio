import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { familyMembers } from './data/family'
import { profile } from './data/profile'

const PAGE_ROUTES = [
  { path: '/', label: 'INÍCIO' },
  { path: '/contato', label: 'CONTATO' },
  { path: '/sobre-mim', label: 'SOBRE MIM' },
  { path: '/design-system', label: 'CATÁLOGO DE COMPONENTES' },
] as const

const SECTION_ROUTES = [
  { id: 'inicio', label: 'INÍCIO' },
  { id: 'projetos', label: 'PROJETOS' },
  { id: 'jogos', label: 'JOGOS' },
  { id: 'artigos', label: 'ARTIGOS' },
  { id: 'experimentos', label: 'EXPERIMENTOS' },
] as const

async function renderAt(path: string): Promise<ReturnType<typeof render>> {
  const { RouterProvider, createMemoryHistory, createRouter } =
    await import('@tanstack/react-router')
  const { routeTree } = await import('./router')
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  })

  await router.load()

  return render(<RouterProvider router={router} />)
}

function getNavigation(): HTMLElement {
  return screen.getByRole('navigation', { name: /navegação do site/i })
}

function getSideNavigation(): HTMLElement {
  return screen.getByRole('navigation', { name: /secções da página/i })
}

function getHomeSection(): HTMLElement {
  const section = document.querySelector<HTMLElement>('section#inicio')

  if (section === null) {
    throw new Error('Secção inicial não encontrada')
  }

  return section
}

beforeEach(() => {
  vi.resetModules()
})

afterEach(() => {
  vi.doUnmock('./data/profile')
  vi.doUnmock('./data/projects')
  vi.doUnmock('./data/skills')
})

describe('App', () => {
  it('renders the main heading', async () => {
    await renderAt('/')

    expect(screen.getByRole('heading', { level: 1 })).toBeInTheDocument()
  })

  it('renders the home section heading', async () => {
    await renderAt('/')

    /*
     * A secção Início é a identidade da landing, e por isso o seu título
     * é o `h1` da página. É o nome do perfil quando o perfil tem nome, e
     * "Início" quando não tem. Esta task preenche o perfil real, por isso
     * a asserção verifica o título que a secção apresenta de facto.
     *
     * O título não é desenhado: a identidade da tela inicial é o
     * conteúdo, e o `h1` fica escondido da vista, mas continua na
     * árvore de acessibilidade.
     */
    const section = getHomeSection()
    const heading = within(section).getByRole('heading', { level: 1 })

    expect(heading.textContent).toBe(profile.name)

    /*
     * O cabeçalho da secção é que fica escondido da vista, e é ele que
     * marca o título como não apresentado.
     */
    expect(heading.closest('header')).toHaveAttribute('data-hidden', 'true')
  })

  it('não apresenta título nem subtítulo na tela inicial', async () => {
    await renderAt('/')

    const section = getHomeSection()

    /*
     * O `h1` está no DOM, mas escondido da vista. O subtítulo — a função
     * do perfil — não é apresentado na landing.
     */
    const heading = within(section).getByRole('heading', { level: 1 })

    expect(heading).toBeInTheDocument()
    expect(within(section).queryByText(profile.role)).not.toBeInTheDocument()

    /*
     * O nome só aparece no `h1` escondido. Nenhum parágrafo da secção o
     * repete.
     */
    const paragrafos = Array.from(section.querySelectorAll('p')).filter(
      (element) => element.textContent?.trim() === profile.name,
    )

    expect(paragrafos).toHaveLength(0)
  })

  it.each([
    { path: '/contato', label: 'Contato' },
    { path: '/sobre-mim', label: 'Sobre mim' },
  ])('apresenta em $path um único h1, com o título $label', async ({ path, label }) => {
    await renderAt(path)

    const headings = screen.getAllByRole('heading', { level: 1 })

    expect(headings).toHaveLength(1)
    expect(headings[0].textContent).toBe(label)
  })

  it('apresenta um único h1 na landing', async () => {
    await renderAt('/')

    const headings = screen.getAllByRole('heading', { level: 1 })

    expect(headings).toHaveLength(1)
  })

  it('destaca tecnologias e palavras-chave no texto de Sobre mim', async () => {
    await renderAt('/sobre-mim')

    const section = screen.getByRole('region', { name: 'Sobre mim' })
    const keywords = section.querySelectorAll('mark')

    expect(keywords.length).toBeGreaterThan(0)
    expect(within(section).getAllByText('TypeScript', { selector: 'mark' })).toHaveLength(1)
  })

  it('apresenta a secção Família com a imagem e as informações de cada membro', async () => {
    await renderAt('/sobre-mim')

    const section = screen.getByRole('region', { name: 'Família' })
    const images = within(section).getAllByRole('img')
    const headings = within(section).getAllByRole('heading', { level: 3 })

    expect(images).toHaveLength(familyMembers.length)
    expect(Array.from(images, (image) => image.getAttribute('src'))).toEqual(
      familyMembers.map((member) => member.imageUrl),
    )
    expect(headings.map((heading) => heading.textContent)).toEqual(
      familyMembers.map((member) => member.name),
    )

    for (const member of familyMembers) {
      const card = within(section)
        .getByRole('heading', { level: 3, name: member.name })
        .closest('li')

      if (card === null) {
        throw new Error(`Cartão não encontrado: ${member.name}`)
      }

      expect(card.textContent).toContain(member.relationship)
      expect(card.textContent).toContain(member.description)

      if (member.link === undefined) {
        continue
      }

      const link = within(section).getByRole('link', { name: member.link.label })

      expect(link).toHaveAttribute('href', member.link.url)
      expect(link).toHaveAttribute('target', '_blank')
      expect(link).toHaveAttribute('rel', 'noreferrer noopener')
    }
  })

  it('apresenta cada card de projeto com título h3 dentro da secção Projetos', async () => {
    vi.doMock('./data/projects', () => ({
      projects: [
        {
          title: 'Primeiro projeto',
          description: 'Descrição do primeiro projeto.',
          technologies: ['React'],
        },
        {
          title: 'Segundo projeto',
          description: 'Descrição do segundo projeto.',
          technologies: ['TypeScript'],
        },
      ],
    }))

    const { Projects } = await import('./sections/Projects/Projects')
    render(<Projects />)

    const section = screen.getByRole('region', { name: 'Projetos' })
    const cardTitles = within(section).getAllByRole('heading', { level: 3 })

    expect(within(section).getByRole('heading', { level: 2, name: 'Projetos' })).toBeInTheDocument()
    expect(cardTitles.map((title) => title.textContent)).toEqual([
      'Primeiro projeto',
      'Segundo projeto',
    ])
  })

  it('apresenta o rail de hard skills com os nomes filtrados na secção Início', async () => {
    vi.doMock('./data/skills', () => ({
      skillGroups: [
        {
          title: 'Frontend',
          skills: [
            {
              name: 'TypeScript',
              description: 'Linguagem tipada.',
              usage: 'Em todo o código.',
              application: 'applied',
            },
            {
              name: 'React',
              description: 'Biblioteca de UI.',
              usage: 'Nos componentes.',
              application: 'applied',
            },
            {
              name: 'CSS Modules',
              description: 'Estilos com escopo.',
              usage: 'Nos módulos.',
              application: 'applied',
            },
          ],
        },
        {
          title: 'Processo e arquitetura',
          skills: [
            {
              name: 'Spec-Driven Design',
              description: 'Desenho por especificações.',
              usage: 'No projecto.',
              application: 'applied',
            },
          ],
        },
      ],
    }))

    await renderAt('/')

    const section = getHomeSection()
    const rail = within(section).getByRole('complementary', { name: 'Hard skills' })

    expect(within(rail).getByText('HARD SKILLS')).toBeInTheDocument()
    expect(
      within(rail)
        .getAllByRole('listitem')
        .map((item) => item.textContent),
    ).toEqual(['TypeScript', 'React', 'Spec-Driven Design'])
  })

  it('renders navigation links to each route', async () => {
    await renderAt('/')

    const navigation = getNavigation()

    for (const { path } of PAGE_ROUTES) {
      expect(navigation.querySelector(`a[href="${path}"]`)).not.toBeNull()
    }
  })

  it.each(PAGE_ROUTES)(
    'marca apenas o link de $path com aria-current="page" quando essa rota está visitada',
    async ({ path }) => {
      await renderAt(path)

      const current = getNavigation().querySelectorAll('a[aria-current="page"]')

      expect(current).toHaveLength(1)
      expect(current[0]).toHaveAttribute('href', path)
    },
  )

  it('keeps the link order of the routes in the navigation', async () => {
    await renderAt('/')

    const hrefs = Array.from(getNavigation().querySelectorAll('a')).map((link) =>
      link.getAttribute('href'),
    )

    expect(hrefs).toEqual(PAGE_ROUTES.map(({ path }) => path))
  })

  it('mantém as classes base no link activo, para que o item não perca o layout', async () => {
    await renderAt('/contato')

    const current = getNavigation().querySelector('a[aria-current="page"]')

    expect(current).not.toBeNull()

    // O `activeProps.className` é acrescentado ao `className` base pelo
    // router. Se deixasse de o ser, o item activo perdia o `display: inline-flex`,
    // a altura mínima e o espaçamento, e o alvo de toque encolhia.
    const className = current?.className ?? ''

    expect(className.split(/\s+/).filter(Boolean).length).toBeGreaterThanOrEqual(2)
  })

  it('apresenta as cinco secções da landing como âncoras na navegação lateral', async () => {
    await renderAt('/')

    const navigation = getSideNavigation()
    const links = Array.from(navigation.querySelectorAll('a'))

    expect(links).toHaveLength(SECTION_ROUTES.length)

    for (const [index, { id, label }] of SECTION_ROUTES.entries()) {
      const link = links[index]

      expect(link.getAttribute('href')).toBe(`#${id}`)
      expect(link.textContent).toBe(label)
    }
  })

  it('marca a secção visível com aria-current na navegação lateral', async () => {
    await renderAt('/')

    const navigation = getSideNavigation()
    const active = navigation.querySelectorAll('a[aria-current="true"]')

    expect(active).toHaveLength(1)
    expect(active[0].getAttribute('href')).toBe('#inicio')

    const section = document.getElementById('jogos')

    expect(section).not.toBeNull()

    // A notificação do observador actualiza o estado do React, e por isso
    // corre dentro de `act`.
    act(() => {
      window.__intersect__?.(section as Element)
    })

    const updated = getSideNavigation().querySelectorAll('a[aria-current="true"]')

    expect(updated).toHaveLength(1)
    expect(updated[0].getAttribute('href')).toBe('#jogos')
  })

  it('não renderiza a navegação lateral fora da landing', async () => {
    await renderAt('/contato')

    expect(screen.queryByRole('navigation', { name: /secções da página/i })).not.toBeInTheDocument()
  })

  it('renders a skip link pointing to the main content', async () => {
    await renderAt('/')

    const skipLink = screen.getByRole('link', { name: /saltar para o conteúdo/i })

    expect(skipLink).toHaveAttribute('href', '#conteudo')
    expect(document.querySelector('main#conteudo')).toBeInTheDocument()
  })

  it('não renderiza o selector de tema', async () => {
    /*
     * O selector foi retirado da barra lateral, por agora. O componente
     * continua no repositório, e `src/test/theme.test.tsx` continua a
     * testar o seu comportamento.
     */
    await renderAt('/')

    expect(screen.queryByRole('button', { name: /^Tema:/ })).not.toBeInTheDocument()
  })

  it('renderiza a ilustração decorativa do herói mesmo sem nome no perfil', async () => {
    vi.doMock('./data/profile', () => ({
      profile: {
        name: '',
        role: '',
        summary: '',
        photoUrl: '',
        location: '',
        social: [],
      },
    }))

    const { container } = await renderAt('/')

    const images = container.querySelectorAll('img')
    expect(images).toHaveLength(1)
    expect(images[0]).toHaveAttribute('alt', '')
    expect(screen.queryByRole('img')).toBeNull()
  })
})

describe('secção de contato', () => {
  it('apresenta a secção Contato com título h1 e um link por canal', async () => {
    vi.doMock('./data/profile', () => ({
      profile: {
        name: '',
        role: '',
        summary: '',
        photoUrl: '',
        location: '',
        social: [
          { label: 'GitHub', url: 'https://github.com/utilizador-teste', icon: 'github' },
          { label: 'Email', url: 'mailto:teste@exemplo.test', icon: 'email' },
        ],
      },
    }))

    await renderAt('/contato')

    const section = screen.getByRole('region', { name: 'Contato' })

    expect(within(section).getByRole('heading', { level: 1, name: 'Contato' })).toBeInTheDocument()
    expect(within(section).getAllByRole('link')).toHaveLength(2)
  })
})

describe('ações da secção inicial', () => {
  it('o CTA Ver projetos aponta para a rota antiga que redirecciona', async () => {
    vi.doMock('./data/projects', () => ({
      projects: [
        {
          title: 'Projeto de teste',
          description: 'Descrição de teste para o CTA.',
          technologies: ['React'],
        },
      ],
    }))

    await renderAt('/')

    const link = within(getHomeSection()).getByRole('link', { name: 'Ver projetos' })

    expect(link).toHaveAttribute('href', '/projetos')
  })

  it('o CTA Contato navega para a página de contato', async () => {
    vi.doMock('./data/profile', () => ({
      profile: {
        name: '',
        role: '',
        summary: '',
        photoUrl: '',
        location: '',
        social: [{ label: 'GitHub', url: 'https://github.com/utilizador-teste', icon: 'github' }],
      },
    }))

    await renderAt('/')

    const link = within(getHomeSection()).getByRole('link', { name: 'Contato' })

    expect(link).toHaveAttribute('href', '/contato')
    fireEvent.click(link)

    expect(await screen.findByRole('heading', { level: 1, name: 'Contato' })).toBeInTheDocument()
  })
})

describe('barra superior', () => {
  function getHeader(): HTMLElement {
    const navigation = screen.getByRole('navigation', { name: /navegação do site/i })
    const header = navigation.closest('header')

    if (header === null) {
      throw new Error('Barra superior não encontrada')
    }

    return header
  }

  function getContent(): HTMLElement {
    const content = document.querySelector<HTMLElement>('main#conteudo')

    if (content === null) {
      throw new Error('Contentor de conteúdo não encontrado')
    }

    return content
  }

  function scrollContentTo(scrollTop: number): void {
    const content = getContent()

    Object.defineProperty(content, 'scrollTop', {
      value: scrollTop,
      configurable: true,
      writable: true,
    })
    fireEvent.scroll(content)
  }

  it('na landing, oculta o nome do cabeçalho porque o h1 da secção #inicio já o anuncia', async () => {
    await renderAt('/')

    const header = getHeader()

    expect(within(header).getByText(profile.name)).toHaveAttribute('aria-hidden', 'true')
    expect(within(header).getByText('Online')).toBeInTheDocument()
  })

  it('fora da landing, anuncia o nome do cabeçalho', async () => {
    await renderAt('/sobre-mim')

    const name = within(getHeader()).getByText(profile.name)

    expect(name).not.toHaveAttribute('aria-hidden')
  })

  it('não mostra o estado Online quando o perfil não tem nome', async () => {
    vi.doMock('./data/profile', () => ({
      profile: {
        name: '',
        role: '',
        summary: '',
        photoUrl: '',
        location: '',
        social: [],
      },
    }))

    await renderAt('/')

    expect(within(getHeader()).queryByText('Online')).not.toBeInTheDocument()
  })

  it('mostra a divisória quando o conteúdo deixa o topo', async () => {
    await renderAt('/')

    const header = getHeader()

    expect(header).not.toHaveAttribute('data-scrolled')

    scrollContentTo(120)

    expect(header).toHaveAttribute('data-scrolled', 'true')

    scrollContentTo(0)

    expect(header).not.toHaveAttribute('data-scrolled')
  })

  it('reavalia a divisória quando muda de rota', async () => {
    await renderAt('/')

    const header = getHeader()

    scrollContentTo(120)

    expect(header).toHaveAttribute('data-scrolled', 'true')

    Object.defineProperty(getContent(), 'scrollTop', {
      value: 0,
      configurable: true,
      writable: true,
    })

    fireEvent.click(screen.getByRole('link', { name: 'CONTATO' }))

    await screen.findByRole('heading', { level: 1, name: 'Contato' })

    expect(header).not.toHaveAttribute('data-scrolled')
  })
})
