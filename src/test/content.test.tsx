import type { ComponentType } from 'react'
import { fireEvent, render, screen, within } from '@testing-library/react'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { EmailIcon, GithubIcon, LinkedinIcon } from '../components/icons'
import type {
  Article,
  Experiment,
  Game,
  Profile,
  Project,
  Skill,
  SkillApplication,
  SkillGroup,
  SocialLink,
} from '../types'
import { articles as articlesFixture } from './fixtures/articles'
import { experiments as experimentsFixture } from './fixtures/experiments'
import { games as gamesFixture } from './fixtures/games'
import { profile as profileFixture } from './fixtures/profile'
import { projects as projectsFixture } from './fixtures/projects'
import { skillGroups as skillGroupsFixture } from './fixtures/skills'

const PLACEHOLDER_MARKERS = ['teu-utilizador', 'exemplo.com', 'teu@email.com']

// As fixtures são dados de teste escritos à mão, e não conteúdo real: o parêntese
// recto continua a ser proibido nelas, mesmo tendo saído dos marcadores de
// placeholder, para que nenhum texto de exemplo se esconda num valor.
const FIXTURE_FORBIDDEN_MARKERS = [...PLACEHOLDER_MARKERS, '[']

function iconMarkup(Icon: ComponentType<{ className?: string }>): string {
  const { container } = render(<Icon />)
  const svg = container.querySelector('svg')

  if (svg === null) {
    throw new Error('Ícone sem SVG')
  }

  return svg.innerHTML
}

async function renderAt(path: string): Promise<ReturnType<typeof render>> {
  const { RouterProvider, createMemoryHistory, createRouter } =
    await import('@tanstack/react-router')
  const { routeTree } = await import('../router')
  const router = createRouter({
    routeTree,
    history: createMemoryHistory({ initialEntries: [path] }),
  })

  await router.load()

  return render(<RouterProvider router={router} />)
}

const emptyProfile: Profile = {
  name: '',
  role: '',
  summary: '',
  photoUrl: '',
  location: '',
  social: [],
}

beforeEach(() => {
  vi.resetModules()
})

describe('estado sem nome', () => {
  beforeEach(() => {
    vi.doMock('../data/profile', () => ({ profile: emptyProfile }))
    vi.doMock('../data/projects', () => ({ projects: [] }))
    vi.doMock('../data/skills', () => ({ skillGroups: [] }))
  })

  afterEach(() => {
    vi.doUnmock('../data/profile')
    vi.doUnmock('../data/projects')
    vi.doUnmock('../data/skills')
  })

  it('não renderiza marcadores de placeholder', async () => {
    const { container } = await renderAt('/')
    const text = container.textContent ?? ''

    for (const marker of PLACEHOLDER_MARKERS) {
      expect(text).not.toContain(marker)
    }
  })

  it('não renderiza ligações com URL de exemplo', async () => {
    const { container } = await renderAt('/')
    const links = Array.from(container.querySelectorAll('a[href]'))

    for (const link of links) {
      const href = link.getAttribute('href') ?? ''
      expect(href).not.toContain('teu-utilizador')
      expect(href).not.toContain('exemplo.com')
      expect(href).not.toContain('teu@email.com')
    }
  })

  it('não renderiza fotografia nem texto alternativo vazio', async () => {
    const { container } = await renderAt('/')

    expect(container.querySelector('img')).toBeNull()
    expect(screen.queryByRole('img')).toBeNull()
  })

  it('apresenta a marca da barra lateral como Início', async () => {
    await renderAt('/')

    expect(screen.getByRole('heading', { name: 'Início', level: 1 })).toBeInTheDocument()
  })
})

describe('estado com nome', () => {
  beforeEach(() => {
    vi.doMock('../data/profile', () => ({ profile: profileFixture }))
    vi.doMock('../data/projects', () => ({ projects: [] }))
  })

  afterEach(() => {
    vi.doUnmock('../data/profile')
    vi.doUnmock('../data/projects')
  })

  it('renderiza a fotografia com texto alternativo', async () => {
    await renderAt('/')

    expect(
      screen.getByRole('img', { name: `Fotografia de ${profileFixture.name}` }),
    ).toBeInTheDocument()
  })

  it('renderiza o nome e a função na secção inicial', async () => {
    await renderAt('/')

    const home = screen.getByRole('region', { name: profileFixture.name })

    expect(
      within(home).getByRole('heading', { name: profileFixture.name, level: 2 }),
    ).toBeInTheDocument()
    expect(within(home).getByText(profileFixture.role)).toBeInTheDocument()
  })
})

describe('marca da barra lateral', () => {
  beforeEach(() => {
    vi.doMock('../data/profile', () => ({ profile: profileFixture }))
    vi.doMock('../data/projects', () => ({ projects: [] }))
  })

  afterEach(() => {
    vi.doUnmock('../data/profile')
    vi.doUnmock('../data/projects')
  })

  it('apresenta o logo SVG na marca', async () => {
    const { container } = await renderAt('/')

    const brand = container.querySelector('aside h1')
    const logo = brand?.querySelector('svg')

    expect(logo).not.toBeNull()
    expect(logo?.getAttribute('aria-hidden')).toBe('true')
    expect(logo?.getAttribute('focusable')).toBe('false')
  })

  it('nomeia a marca pelo nome completo, e não pelas iniciais', async () => {
    await renderAt('/')

    // O logo é decorativo: o nome acessível da marca é o nome completo,
    // e não as iniciais.
    const brand = screen.getByRole('heading', { level: 1 })

    expect(brand).toHaveAccessibleName(profileFixture.name)
    expect(brand).not.toHaveAccessibleName(/^\s*CH\s*$/)
  })

  it('anuncia o nome do perfil uma só vez na barra lateral', async () => {
    const { container } = await renderAt('/')

    const aside = container.querySelector('aside')

    // O bloco de identidade repete o nome visualmente, mas o nome em si
    // está oculto à acessibilidade: o nome é anunciado pela marca, uma
    // só vez. A função, essa, fica acessível — é a única vez que é
    // anunciada na barra lateral.
    expect(within(aside as HTMLElement).getByRole('heading', { level: 1 })).toHaveAccessibleName(
      profileFixture.name,
    )

    const identity = container.querySelector('aside div')
    const name = identity?.querySelector('p')
    const role = identity?.querySelectorAll('p')[1]

    expect(name?.getAttribute('aria-hidden')).toBe('true')
    expect(name?.textContent).toBe(profileFixture.name)
    expect(role?.getAttribute('aria-hidden')).toBeNull()
    expect(role?.textContent).toBe(profileFixture.role)
  })

  it('não repete o nome do perfil na marca nem no bloco de identidade', async () => {
    const { container } = await renderAt('/')

    const brand = container.querySelector('aside h1')
    const identity = container.querySelector('aside div')

    expect(brand?.querySelectorAll('svg')).toHaveLength(1)

    const visibleNames = Array.from(container.querySelectorAll('aside p')).filter(
      (element) => element.textContent?.trim() === profileFixture.name,
    )

    expect(visibleNames).toHaveLength(1)
    expect(identity?.textContent).toContain(profileFixture.role)
  })

  it('usa a cor do texto, para que o logo acompanhe o tema', async () => {
    const { container } = await renderAt('/')

    const logo = container.querySelector('aside h1 svg')

    // `currentColor` não fixa a cor: o SVG herda-a do texto que o rodeia,
    // e muda quando o token da cor mudar.
    expect(logo?.innerHTML).toContain('currentColor')
  })
})

describe('canalização de conteúdo com dados de teste completos', () => {
  beforeEach(() => {
    vi.doMock('../content/profile', () => ({ profile: profileFixture }))
    vi.doMock('../content/projects', () => ({ projects: projectsFixture }))
    vi.doMock('../content/skills', () => ({ skillGroups: skillGroupsFixture }))
  })

  afterEach(() => {
    vi.doUnmock('../content/profile')
    vi.doUnmock('../content/projects')
    vi.doUnmock('../content/skills')
  })

  async function renderApp(path: string): Promise<HTMLElement> {
    const { container } = await renderAt(path)

    return container
  }

  function projectCard(section: HTMLElement, title: string): HTMLElement {
    const card = within(section).getByRole('heading', { level: 3, name: title }).closest('li')

    if (card === null) {
      throw new Error(`Card não encontrado: ${title}`)
    }

    return card
  }

  it('apresenta a fotografia com o caminho e o texto alternativo do perfil', async () => {
    await renderApp('/')

    const photo = screen.getByRole('img', { name: `Fotografia de ${profileFixture.name}` })

    expect(photo).toHaveAttribute('src', profileFixture.photoUrl)
  })

  it('apresenta o nome, a função e o resumo na secção inicial', async () => {
    await renderApp('/')

    const home = screen.getByRole('region', { name: profileFixture.name })
    const projectsLink = within(home).getByRole('link', { name: 'Ver projetos' })
    const contactLink = within(home).getByRole('link', { name: 'Contato' })

    expect(
      within(home).getByRole('heading', { level: 2, name: profileFixture.name }),
    ).toBeInTheDocument()
    expect(within(home).getByText(profileFixture.role)).toBeInTheDocument()
    expect(within(home).getByText(profileFixture.summary)).toBeInTheDocument()
    expect(projectsLink).toHaveAttribute('href', '/projetos')
    expect(contactLink).toHaveAttribute('href', '/contato')
  })

  it('apresenta cada canal de contato com rótulo, destino e ícone da fixture', async () => {
    await renderApp('/contato')

    const section = screen.getByRole('region', { name: 'Contato' })
    const icons = {
      github: iconMarkup(GithubIcon),
      linkedin: iconMarkup(LinkedinIcon),
      email: iconMarkup(EmailIcon),
    }

    for (const channel of profileFixture.social) {
      const link = within(section).getByRole('link', { name: channel.label })

      expect(link).toHaveAttribute('href', channel.url)
      expect(link.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
      expect(link.querySelector('svg')?.innerHTML).toBe(icons[channel.icon])
    }
  })

  it('apresenta cada projeto com título, descrição, tecnologias e links', async () => {
    const { Projects } = await import('../sections/Projects/Projects')
    render(<Projects />)

    const section = screen.getByRole('region', { name: 'Projetos' })
    const titles = within(section).getAllByRole('heading', { level: 3 })
    const techLists = within(section).getAllByRole('list', { name: 'Tecnologias utilizadas' })
    const technologies = techLists.map((list) => {
      const items = within(list).getAllByRole('listitem')

      return items.map((item) => item.textContent)
    })

    expect(titles.map((title) => title.textContent)).toEqual(
      projectsFixture.map((project) => project.title),
    )
    expect(technologies).toEqual(projectsFixture.map((project) => project.technologies))

    for (const project of projectsFixture) {
      const card = projectCard(section, project.title)
      const urls = [project.repositoryUrl, project.liveUrl].filter((url) => url !== undefined)

      expect(within(card).getByText(project.description)).toBeInTheDocument()
      expect(within(card).queryAllByRole('link')).toHaveLength(urls.length)

      if (project.repositoryUrl !== undefined) {
        const repository = within(card).getByRole('link', { name: 'Código' })

        expect(repository).toHaveAttribute('href', project.repositoryUrl)
      }

      if (project.liveUrl !== undefined) {
        const demo = within(card).getByRole('link', { name: 'Demonstração' })

        expect(demo).toHaveAttribute('href', project.liveUrl)
      }
    }
  })

  it('apresenta cada grupo de habilidades com título e habilidades na secção inicial', async () => {
    await renderApp('/')

    const section = screen.getByRole('region', { name: profileFixture.name })
    const titles = within(section).getAllByRole('heading', { level: 4 })
    const lists = within(section).getAllByRole('list')
    const skills = lists.map((list) => {
      const items = within(list).getAllByRole('listitem')

      return items.map((item) => item.querySelector('summary')?.textContent ?? item.textContent)
    })

    expect(titles.map((title) => title.textContent)).toEqual(
      skillGroupsFixture.map((group) => group.title),
    )
    expect(skills).toEqual(
      skillGroupsFixture.map((group) => group.skills.map((skill) => skill.name)),
    )
  })

  it('não renderiza marcadores de placeholder nem ligações de exemplo', async () => {
    for (const path of ['/', '/contato', '/sobre-mim']) {
      const { container, unmount } = await renderAt(path)
      const text = container.textContent ?? ''

      for (const marker of PLACEHOLDER_MARKERS) {
        expect(text).not.toContain(marker)
      }

      for (const link of Array.from(container.querySelectorAll('a[href]'))) {
        const href = link.getAttribute('href') ?? ''

        for (const marker of PLACEHOLDER_MARKERS) {
          expect(href).not.toContain(marker)
        }
      }

      unmount()
    }
  })
})

describe('CTA Ver projetos', () => {
  afterEach(() => {
    vi.doUnmock('../data/profile')
    vi.doUnmock('../data/projects')
  })

  it('mostra o CTA quando existem projetos', async () => {
    vi.doMock('../data/profile', () => ({ profile: profileFixture }))
    vi.doMock('../data/projects', () => ({ projects: projectsFixture }))

    await renderAt('/')

    const home = screen.getByRole('region', { name: profileFixture.name })
    expect(within(home).getByRole('link', { name: /ver projetos/i })).toBeInTheDocument()
  })

  it('não mostra o CTA quando não existem projetos', async () => {
    vi.doMock('../data/profile', () => ({ profile: profileFixture }))
    vi.doMock('../data/projects', () => ({ projects: [] }))

    await renderAt('/')

    const home = screen.getByRole('region', { name: profileFixture.name })
    expect(within(home).queryByRole('link', { name: /ver projetos/i })).not.toBeInTheDocument()
  })
})

describe('CTA Contato', () => {
  afterEach(() => {
    vi.doUnmock('../data/profile')
    vi.doUnmock('../data/projects')
  })

  it('mostra o CTA quando existem canais de contato', async () => {
    vi.doMock('../data/profile', () => ({ profile: profileFixture }))
    vi.doMock('../data/projects', () => ({ projects: [] }))

    await renderAt('/')

    const home = screen.getByRole('region', { name: profileFixture.name })
    expect(within(home).getByRole('link', { name: /contato/i })).toBeInTheDocument()
  })

  it('não mostra o CTA quando não existem canais de contato', async () => {
    vi.doMock('../data/profile', () => ({
      profile: { ...profileFixture, social: [] },
    }))
    vi.doMock('../data/projects', () => ({ projects: [] }))

    await renderAt('/')

    const home = screen.getByRole('region', { name: profileFixture.name })
    expect(within(home).queryByRole('link', { name: /contato/i })).not.toBeInTheDocument()
  })
})

describe('secção de projetos', () => {
  const repositoryUrl = 'https://repositorio.test/projeto-teste'
  const liveUrl = 'https://demo.test/projeto-teste'

  const linkedProject: Project = {
    title: 'Projeto com links',
    description: 'Descrição de teste para um projeto com links.',
    technologies: ['React', 'TypeScript'],
    repositoryUrl,
    liveUrl,
  }

  const unlinkedProject: Project = {
    title: 'Projeto sem links',
    description: 'Descrição de teste para um projeto sem links.',
    technologies: ['CSS'],
  }

  afterEach(() => {
    vi.doUnmock('../content/projects')
  })

  function findCard(section: HTMLElement, title: string): HTMLElement {
    const card = within(section).getByRole('heading', { level: 3, name: title }).closest('li')

    if (card === null) {
      throw new Error(`Card não encontrado: ${title}`)
    }

    return card
  }

  it('apresenta o estado vazio e nenhum card quando não há projetos', async () => {
    vi.doMock('../content/projects', () => ({ projects: [] }))

    const { Projects } = await import('../sections/Projects/Projects')
    render(<Projects />)

    const section = screen.getByRole('region', { name: 'Projetos' })

    expect(within(section).getByText('Em construção')).toBeInTheDocument()
    expect(within(section).queryAllByRole('listitem')).toHaveLength(0)
    expect(within(section).queryByRole('heading', { level: 3 })).not.toBeInTheDocument()
  })

  it('apresenta cada projeto em card com links seguros', async () => {
    vi.doMock('../content/projects', () => ({ projects: [linkedProject] }))

    const { Projects } = await import('../sections/Projects/Projects')
    render(<Projects />)

    const section = screen.getByRole('region', { name: 'Projetos' })
    const card = findCard(section, linkedProject.title)

    expect(within(card).getByText(linkedProject.description)).toBeInTheDocument()

    const technologies = within(card).getByRole('list', { name: 'Tecnologias utilizadas' })
    const items = within(technologies).getAllByRole('listitem')

    expect(items.map((item) => item.textContent)).toEqual(linkedProject.technologies)

    const repository = within(card).getByRole('link', { name: 'Código' })
    const demo = within(card).getByRole('link', { name: 'Demonstração' })

    expect(repository).toHaveAttribute('href', repositoryUrl)
    expect(demo).toHaveAttribute('href', liveUrl)

    for (const link of [repository, demo]) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link.getAttribute('rel')?.split(' ')).toEqual(
        expect.arrayContaining(['noreferrer', 'noopener']),
      )
    }
  })

  it('não apresenta links quando o projeto não tem URLs', async () => {
    vi.doMock('../content/projects', () => ({ projects: [unlinkedProject] }))

    const { Projects } = await import('../sections/Projects/Projects')
    render(<Projects />)

    const section = screen.getByRole('region', { name: 'Projetos' })

    expect(findCard(section, unlinkedProject.title)).toBeInTheDocument()
    expect(within(section).queryAllByRole('link')).toHaveLength(0)
  })

  it('apresenta apenas o link cujo valor está preenchido', async () => {
    vi.doMock('../content/projects', () => ({ projects: [{ ...unlinkedProject, liveUrl }] }))

    const { Projects } = await import('../sections/Projects/Projects')
    render(<Projects />)

    const section = screen.getByRole('region', { name: 'Projetos' })
    const card = findCard(section, unlinkedProject.title)

    expect(within(card).getAllByRole('link')).toHaveLength(1)
    expect(within(card).queryByRole('link', { name: 'Código' })).not.toBeInTheDocument()
    expect(within(card).getByRole('link', { name: 'Demonstração' })).toHaveAttribute(
      'href',
      liveUrl,
    )
  })

  it('o conteúdo real não contém os projetos de teste', async () => {
    const actual = await vi.importActual<{ projects: Project[] }>('../content/projects')
    const { projects } = await import('../content/projects')

    expect(projects).toStrictEqual(actual.projects)
    expect(actual.projects).not.toContainEqual(linkedProject)
  })
})

describe('normalização dos projetos', () => {
  afterEach(() => {
    vi.doUnmock('../content/projects')
  })

  async function loadProjects(content: Project[]): Promise<Project[]> {
    vi.doMock('../content/projects', () => ({ projects: content }))

    const { projects } = await import('../data/projects')

    return projects
  }

  it('remove projetos sem título, sem descrição ou sem tecnologias', async () => {
    const valid: Project = {
      title: 'Projeto válido',
      description: 'Descrição de teste.',
      technologies: ['React'],
    }

    const projects = await loadProjects([
      { ...valid, title: '   ' },
      { ...valid, description: '' },
      { ...valid, technologies: [] },
      valid,
    ])

    expect(projects).toStrictEqual([valid])
  })

  it('remove as tecnologias vazias e o projeto quando a lista fica sem itens', async () => {
    const projects = await loadProjects([
      {
        title: 'Com tecnologias vazias',
        description: 'Descrição de teste.',
        technologies: ['React', '', '   '],
      },
      {
        title: 'Só com tecnologias vazias',
        description: 'Descrição de teste.',
        technologies: ['', '  '],
      },
    ])

    expect(projects).toStrictEqual([
      {
        title: 'Com tecnologias vazias',
        description: 'Descrição de teste.',
        technologies: ['React'],
      },
    ])
  })

  it('remove os campos de URL vazios ou sem protocolo http:// ou https://', async () => {
    const projects = await loadProjects([
      {
        title: 'URL vazia',
        description: 'Descrição de teste.',
        technologies: ['React'],
        repositoryUrl: '   ',
        liveUrl: '',
      },
      {
        title: 'URL sem protocolo',
        description: 'Descrição de teste.',
        technologies: ['React'],
        repositoryUrl: 'repositorio.test/projeto-teste',
        liveUrl: 'www.demo.test/projeto-teste',
      },
      {
        title: 'URL com outro protocolo',
        description: 'Descrição de teste.',
        technologies: ['React'],
        repositoryUrl: 'ftp://repositorio.test/projeto-teste',
        liveUrl: 'javascript:alert(1)',
      },
    ])

    expect(projects).toStrictEqual([
      {
        title: 'URL vazia',
        description: 'Descrição de teste.',
        technologies: ['React'],
      },
      {
        title: 'URL sem protocolo',
        description: 'Descrição de teste.',
        technologies: ['React'],
      },
      {
        title: 'URL com outro protocolo',
        description: 'Descrição de teste.',
        technologies: ['React'],
      },
    ])
  })

  it('mantém as URLs com protocolo http:// ou https:// sem espaços nas extremidades', async () => {
    const projects = await loadProjects([
      {
        title: 'URLs válidas',
        description: 'Descrição de teste.',
        technologies: ['React'],
        repositoryUrl: ' https://repositorio.test/projeto-teste ',
        liveUrl: 'http://demo.test/projeto-teste',
      },
    ])

    expect(projects).toStrictEqual([
      {
        title: 'URLs válidas',
        description: 'Descrição de teste.',
        technologies: ['React'],
        repositoryUrl: 'https://repositorio.test/projeto-teste',
        liveUrl: 'http://demo.test/projeto-teste',
      },
    ])
  })

  it('não altera os projetos da fixture', async () => {
    const projects = await loadProjects(projectsFixture)

    expect(projects).toStrictEqual(projectsFixture)
  })

  it('remove os espaços nas extremidades dos textos', async () => {
    const projects = await loadProjects([
      {
        title: '  Projeto  ',
        description: '  Descrição de teste.  ',
        technologies: [' React '],
      },
    ])

    expect(projects).toStrictEqual([
      {
        title: 'Projeto',
        description: 'Descrição de teste.',
        technologies: ['React'],
      },
    ])
  })
})

describe('bloco de habilidades', () => {
  afterEach(() => {
    vi.doUnmock('../content/skills')
  })

  function findGroup(block: HTMLElement, title: string): HTMLElement {
    const heading = within(block).getByRole('heading', { level: 4, name: title })
    const group = heading.closest('div')

    if (group === null) {
      throw new Error(`Grupo não encontrado: ${title}`)
    }

    return group
  }

  it('apresenta o estado vazio e nenhum grupo quando não há habilidades', async () => {
    vi.doMock('../content/skills', () => ({ skillGroups: [] }))

    const { Skills } = await import('../sections/Skills/Skills')
    const { container } = render(<Skills />)

    const block = container.querySelector<HTMLElement>('div') ?? container
    const emptyState = within(block).getByText('Em construção')

    expect(emptyState).toBeInTheDocument()
    expect(within(block).queryByRole('heading', { level: 4 })).not.toBeInTheDocument()
    expect(within(block).queryByRole('list')).not.toBeInTheDocument()
  })

  it('apresenta o título do bloco em h3 e cada grupo com título em h4', async () => {
    vi.doMock('../content/skills', () => ({ skillGroups: skillGroupsFixture }))

    const { Skills } = await import('../sections/Skills/Skills')
    const { container } = render(<Skills />)

    const block = container.querySelector<HTMLElement>('div') ?? container
    const titles = within(block).getAllByRole('heading', { level: 4 })
    const expectedTitles = skillGroupsFixture.map((group) => group.title)

    expect(
      within(block).getByRole('heading', { level: 3, name: 'Habilidades' }),
    ).toBeInTheDocument()
    expect(titles.map((title) => title.textContent)).toEqual(expectedTitles)

    for (const group of skillGroupsFixture) {
      const groupBlock = findGroup(block, group.title)
      const heading = within(groupBlock).getByRole('heading', { level: 4, name: group.title })
      const list = within(groupBlock).getByRole('list')
      const items = within(list).getAllByRole('listitem')

      expect(heading.nextElementSibling).toBe(list)
      expect(list).toHaveAttribute('role', 'list')
      expect(items.map((item) => item.querySelector('summary')?.textContent)).toEqual(
        group.skills.map((skill) => skill.name),
      )
    }
  })

  it('apresenta cada habilidade como um painel fechado com a descrição e o uso', async () => {
    vi.doMock('../content/skills', () => ({ skillGroups: skillGroupsFixture }))

    const { Skills } = await import('../sections/Skills/Skills')
    const { container } = render(<Skills />)

    const details = Array.from(container.querySelectorAll('details'))

    expect(details).toHaveLength(
      skillGroupsFixture.reduce((total, group) => total + group.skills.length, 0),
    )

    for (const element of details) {
      // Nenhum painel nasce aberto: o detalhe só aparece por acção do utilizador.
      expect(element).not.toHaveAttribute('open')

      const summary = element.querySelector('summary')
      const panel = element.querySelector('div')

      expect(summary).not.toBeNull()
      expect(panel).not.toBeNull()
      expect(panel?.textContent ?? '').not.toBe('')
    }
  })

  it('abre o painel da habilidade ao clicar no seu rótulo', async () => {
    vi.doMock('../content/skills', () => ({ skillGroups: skillGroupsFixture }))

    const { Skills } = await import('../sections/Skills/Skills')
    const { container } = render(<Skills />)

    const details = container.querySelector('details')
    const firstSkill = skillGroupsFixture[0].skills[0]

    expect(details).not.toBeNull()
    expect(details?.hasAttribute('open')).toBe(false)

    const summary = within(details as HTMLElement).getByText(firstSkill.name)

    fireEvent.click(summary)

    expect(details?.hasAttribute('open')).toBe(true)
  })

  it('marca "Aplicado nesse Portfólio" apenas nas habilidades aplicadas', async () => {
    vi.doMock('../content/skills', () => ({ skillGroups: skillGroupsFixture }))

    const { Skills } = await import('../sections/Skills/Skills')
    const { container } = render(<Skills />)

    const details = Array.from(container.querySelectorAll('details'))
    const skills = skillGroupsFixture.flatMap((group) => group.skills)

    expect(details).toHaveLength(skills.length)

    for (const [index, element] of details.entries()) {
      // O rótulo vive no painel. O `summary` também tem spans, e por isso
      // a busca tem de ser feita dentro do `div` do painel.
      const panel = element.querySelector('div')
      const label = panel?.querySelector('span')

      if (skills[index].application === 'applied') {
        expect(label?.textContent).toBe('Aplicado nesse Portfólio')
      } else {
        // Sem rótulo: a habilidade é conhecida, mas não é usada aqui.
        expect(label).toBeNull()
      }
    }
  })

  it('não deixa nenhum rótulo de Planejado no painel', async () => {
    vi.doMock('../content/skills', () => ({ skillGroups: skillGroupsFixture }))

    const { Skills } = await import('../sections/Skills/Skills')
    const { container } = render(<Skills />)

    expect(container.textContent).not.toContain('Planejado')
  })
})

describe('normalização das habilidades', () => {
  afterEach(() => {
    vi.doUnmock('../content/skills')
  })

  async function loadSkillGroups(content: SkillGroup[]): Promise<SkillGroup[]> {
    vi.doMock('../content/skills', () => ({ skillGroups: content }))

    const { skillGroups } = await import('../data/skills')

    return skillGroups
  }

  it('remove grupos sem título ou sem habilidades', async () => {
    const valid: SkillGroup = {
      title: 'Grupo válido',
      skills: [
        {
          name: 'TypeScript',
          description: 'Linguagem tipada.',
          usage: 'Em todo o código.',
          application: 'applied',
        },
      ],
    }
    const withoutTitle = { ...valid, title: '   ' }
    const withoutSkills = { ...valid, skills: [] }

    const groups = await loadSkillGroups([withoutTitle, withoutSkills, valid])

    expect(groups).toStrictEqual([valid])
  })

  it('remove as habilidades vazias e o grupo quando a lista fica sem itens', async () => {
    const skill: Skill = {
      name: 'TypeScript',
      description: 'Linguagem tipada.',
      usage: 'Em todo o código.',
      application: 'applied',
    }

    const groups = await loadSkillGroups([
      { title: 'Com habilidades vazias', skills: [skill, { ...skill, name: '' }] },
      { title: 'Só com habilidades vazias', skills: [{ ...skill, name: '' }] },
    ])

    expect(groups).toStrictEqual([{ title: 'Com habilidades vazias', skills: [skill] }])
  })

  it('remove as habilidades sem descrição ou sem uso', async () => {
    const skill: Skill = {
      name: 'TypeScript',
      description: 'Linguagem tipada.',
      usage: 'Em todo o código.',
      application: 'applied',
    }

    const groups = await loadSkillGroups([
      {
        title: 'Grupo',
        skills: [skill, { ...skill, description: '  ' }, { ...skill, usage: '' }],
      },
    ])

    expect(groups).toStrictEqual([{ title: 'Grupo', skills: [skill] }])
  })

  it('preserva o campo application e normaliza um valor inválido', async () => {
    const groups = await loadSkillGroups([
      {
        title: 'Grupo',
        skills: [
          {
            name: 'Aplicada',
            description: 'Aplicada de verdade.',
            usage: 'Em uso.',
            application: 'applied',
          },
          {
            name: 'Com experiência',
            description: 'Conhecida de outros contextos.',
            usage: 'Usada noutros projetos.',
            application: 'experienced',
          },
          {
            name: 'Valor inválido',
            description: 'Campo de aplicação desconhecido.',
            usage: 'Cai para o estado conservador.',
            application: 'desconhecido' as SkillApplication,
          },
        ],
      },
    ])

    expect(groups[0].skills.map((skill) => skill.application)).toEqual([
      'applied',
      'experienced',
      'experienced',
    ])
  })

  it('não altera os grupos da fixture', async () => {
    const groups = await loadSkillGroups(skillGroupsFixture)

    expect(groups).toStrictEqual(skillGroupsFixture)
  })

  it('apara o título, o nome, a descrição e o uso', async () => {
    const padded: SkillGroup = {
      title: '  Grupo  ',
      skills: [
        {
          name: ' TypeScript ',
          description: ' Linguagem tipada. ',
          usage: ' Em todo o código. ',
          application: 'applied',
        },
      ],
    }

    const groups = await loadSkillGroups([padded])

    expect(groups).toStrictEqual([
      {
        title: 'Grupo',
        skills: [
          {
            name: 'TypeScript',
            description: 'Linguagem tipada.',
            usage: 'Em todo o código.',
            application: 'applied',
          },
        ],
      },
    ])
  })
})

describe('secção de contato', () => {
  const contactChannels: SocialLink[] = [
    { label: 'GitHub', url: 'https://github.com/utilizador-teste', icon: 'github' },
    { label: 'Email', url: 'mailto:teste@exemplo.test', icon: 'email' },
  ]

  afterEach(() => {
    vi.doUnmock('../content/profile')
  })

  async function renderContact(social: SocialLink[]): Promise<HTMLElement> {
    vi.doMock('../content/profile', () => ({ profile: { ...emptyProfile, social } }))

    const { Contact } = await import('../sections/Contact/Contact')
    render(<Contact />)

    return screen.getByRole('region', { name: 'Contato' })
  }

  it('apresenta cada canal com ícone, rótulo e href correspondentes', async () => {
    const githubIcon = iconMarkup(GithubIcon)
    const emailIcon = iconMarkup(EmailIcon)

    const section = await renderContact(contactChannels)
    const list = within(section).getByRole('list')
    const github = within(list).getByRole('link', { name: 'GitHub' })
    const email = within(list).getByRole('link', { name: 'Email' })

    expect(list).toHaveAttribute('role', 'list')
    expect(within(list).getAllByRole('listitem')).toHaveLength(2)

    expect(github).toHaveAttribute('href', 'https://github.com/utilizador-teste')
    expect(email).toHaveAttribute('href', 'mailto:teste@exemplo.test')

    expect(github.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(github.querySelector('svg')?.innerHTML).toBe(githubIcon)
    expect(email.querySelector('svg')).toHaveAttribute('aria-hidden', 'true')
    expect(email.querySelector('svg')?.innerHTML).toBe(emailIcon)
  })

  it('abre os canais externos em nova janela e deixa o email sem target', async () => {
    const section = await renderContact(contactChannels)
    const github = within(section).getByRole('link', { name: 'GitHub' })
    const email = within(section).getByRole('link', { name: 'Email' })

    expect(github).toHaveAttribute('target', '_blank')
    expect(github).toHaveAttribute('rel', 'noreferrer noopener')
    expect(email).not.toHaveAttribute('target')
    expect(email).not.toHaveAttribute('rel')
  })

  it('deixa o email sem target quando o esquema mailto: está em maiúsculas', async () => {
    const section = await renderContact([
      { label: 'Email', url: 'Mailto:teste@exemplo.test', icon: 'email' },
    ])
    const email = within(section).getByRole('link', { name: 'Email' })

    expect(email).toHaveAttribute('href', 'Mailto:teste@exemplo.test')
    expect(email).not.toHaveAttribute('target')
    expect(email).not.toHaveAttribute('rel')
  })

  it('apresenta o estado vazio e nenhum canal quando não há canais', async () => {
    const section = await renderContact([])

    expect(within(section).getByText('Em construção')).toBeInTheDocument()
    expect(within(section).queryAllByRole('link')).toHaveLength(0)
    expect(within(section).queryByRole('list')).not.toBeInTheDocument()
  })

  it('o conteúdo real dos canais não tem placeholders nem emails fictícios', async () => {
    const actual = await vi.importActual<{ profile: Profile }>('../content/profile')

    for (const channel of actual.profile.social) {
      for (const marker of PLACEHOLDER_MARKERS) {
        expect(channel.label).not.toContain(marker)
        expect(channel.url).not.toContain(marker)
      }
    }
  })
})

describe('normalização dos canais de contato', () => {
  afterEach(() => {
    vi.doUnmock('../content/profile')
  })

  async function loadSocial(content: SocialLink[]): Promise<SocialLink[]> {
    vi.doMock('../content/profile', () => ({ profile: { ...emptyProfile, social: content } }))

    const { profile } = await import('../data/profile')

    return profile.social
  }

  it('remove canais sem rótulo ou sem URL', async () => {
    const valid: SocialLink = {
      label: 'GitHub',
      url: 'https://github.com/utilizador-teste',
      icon: 'github',
    }

    const social = await loadSocial([
      { ...valid, url: '' },
      { ...valid, url: '   ' },
      { ...valid, label: '   ' },
      valid,
    ])

    expect(social).toStrictEqual([valid])
  })

  it('remove canais cuja URL não tem protocolo válido', async () => {
    const social = await loadSocial([
      { label: 'Sem protocolo', url: 'github.com/utilizador-teste', icon: 'github' },
      { label: 'Script', url: 'javascript:alert(1)', icon: 'github' },
      { label: 'Email sem mailto', url: 'teste@exemplo.test', icon: 'email' },
      { label: 'Mailto fora do email', url: 'mailto:teste@exemplo.test', icon: 'github' },
    ])

    expect(social).toStrictEqual([])
  })

  it('mantém o canal de email com mailto:', async () => {
    const email: SocialLink = { label: 'Email', url: 'mailto:teste@exemplo.test', icon: 'email' }

    const social = await loadSocial([email])

    expect(social).toStrictEqual([email])
  })

  it('remove o canal de email sem endereço válido', async () => {
    const social = await loadSocial([
      { label: 'Email', url: 'mailto:', icon: 'email' },
      { label: 'Email', url: 'mailto:   ', icon: 'email' },
      { label: 'Email', url: 'mailto:teste', icon: 'email' },
    ])

    expect(social).toStrictEqual([])
  })

  it('remove as URLs com protocolo e sem host', async () => {
    const social = await loadSocial([
      { label: 'GitHub', url: 'https://', icon: 'github' },
      { label: 'LinkedIn', url: 'http://   ', icon: 'linkedin' },
    ])

    expect(social).toStrictEqual([])
  })

  it('aceita o protocolo em maiúsculas', async () => {
    const social = await loadSocial([
      { label: 'GitHub', url: 'HTTPS://github.com/utilizador-teste', icon: 'github' },
      { label: 'Email', url: 'Mailto:teste@exemplo.test', icon: 'email' },
    ])

    expect(social).toStrictEqual([
      { label: 'GitHub', url: 'HTTPS://github.com/utilizador-teste', icon: 'github' },
      { label: 'Email', url: 'Mailto:teste@exemplo.test', icon: 'email' },
    ])
  })

  it('não altera os canais da fixture', async () => {
    const social = await loadSocial(profileFixture.social)

    expect(social).toStrictEqual(profileFixture.social)
  })

  it('apara o rótulo e a URL', async () => {
    const social = await loadSocial([
      { label: '  GitHub  ', url: ' https://github.com/utilizador-teste ', icon: 'github' },
      { label: ' Email ', url: '  mailto:teste@exemplo.test  ', icon: 'email' },
    ])

    expect(social).toStrictEqual([
      { label: 'GitHub', url: 'https://github.com/utilizador-teste', icon: 'github' },
      { label: 'Email', url: 'mailto:teste@exemplo.test', icon: 'email' },
    ])
  })
})

describe('dados de teste das fixtures', () => {
  it('o perfil de teste está completo', () => {
    expect(profileFixture.name).not.toBe('')
    expect(profileFixture.role).not.toBe('')
    expect(profileFixture.summary).not.toBe('')
    expect(profileFixture.photoUrl).not.toBe('')
    expect(profileFixture.social.length).toBeGreaterThanOrEqual(2)
  })

  it('não repete títulos, habilidades, tecnologias nem rótulos', () => {
    const titles = projectsFixture.map((project) => project.title)
    const groupTitles = skillGroupsFixture.map((group) => group.title)
    const skills = skillGroupsFixture.flatMap((group) => group.skills.map((skill) => skill.name))
    const labels = profileFixture.social.map((channel) => channel.label)
    const gameTitles = gamesFixture.map((game) => game.title)
    const articleTitles = articlesFixture.map((article) => article.title)
    const experimentTitles = experimentsFixture.map((experiment) => experiment.title)

    for (const values of [
      titles,
      groupTitles,
      skills,
      labels,
      gameTitles,
      articleTitles,
      experimentTitles,
    ]) {
      expect(new Set(values).size).toBe(values.length)
    }

    for (const project of projectsFixture) {
      expect(new Set(project.technologies).size).toBe(project.technologies.length)
    }

    for (const game of gamesFixture) {
      expect(new Set(game.technologies).size).toBe(game.technologies.length)
    }

    for (const article of articlesFixture) {
      expect(new Set(article.technologies).size).toBe(article.technologies.length)
    }

    for (const experiment of experimentsFixture) {
      expect(new Set(experiment.technologies).size).toBe(experiment.technologies.length)
    }
  })

  it('não contém marcadores de placeholder', () => {
    const values = [
      profileFixture.name,
      profileFixture.role,
      profileFixture.summary,
      profileFixture.photoUrl,
      profileFixture.location,
      ...profileFixture.social.flatMap((channel) => [channel.label, channel.url]),
      ...projectsFixture.flatMap((project) => [
        project.title,
        project.description,
        ...project.technologies,
        ...(project.repositoryUrl === undefined ? [] : [project.repositoryUrl]),
        ...(project.liveUrl === undefined ? [] : [project.liveUrl]),
      ]),
      ...skillGroupsFixture.flatMap((group) => [
        group.title,
        ...group.skills.flatMap((skill) => [skill.name, skill.description, skill.usage]),
      ]),
      ...gamesFixture.flatMap((game) => [
        game.title,
        game.description,
        game.status,
        ...game.technologies,
        ...(game.repositoryUrl === undefined ? [] : [game.repositoryUrl]),
        ...(game.liveUrl === undefined ? [] : [game.liveUrl]),
      ]),
      ...articlesFixture.flatMap((article) => [
        article.title,
        article.description,
        article.publishedAt,
        article.url,
        ...article.technologies,
      ]),
      ...experimentsFixture.flatMap((experiment) => [
        experiment.title,
        experiment.description,
        ...experiment.technologies,
        ...(experiment.repositoryUrl === undefined ? [] : [experiment.repositoryUrl]),
        ...(experiment.liveUrl === undefined ? [] : [experiment.liveUrl]),
      ]),
    ]

    for (const value of values) {
      for (const marker of FIXTURE_FORBIDDEN_MARKERS) {
        expect(value).not.toContain(marker)
      }
    }
  })
})

interface RealContent {
  profile: Profile
  projects: Project[]
  skillGroups: SkillGroup[]
  games: Game[]
  articles: Article[]
  experiments: Experiment[]
}

async function importRealContent(): Promise<RealContent> {
  const { profile } = await vi.importActual<{ profile: Profile }>('../content/profile')
  const { projects } = await vi.importActual<{ projects: Project[] }>('../content/projects')
  const { skillGroups } = await vi.importActual<{ skillGroups: SkillGroup[] }>('../content/skills')
  const { games } = await vi.importActual<{ games: Game[] }>('../content/games')
  const { articles } = await vi.importActual<{ articles: Article[] }>('../content/articles')
  const { experiments } = await vi.importActual<{ experiments: Experiment[] }>(
    '../content/experiments',
  )

  return { profile, projects, skillGroups, games, articles, experiments }
}

describe('conteúdo real', () => {
  it('não tem marcadores em nenhuma das seis listas', async () => {
    const { profile, projects, skillGroups, games, articles, experiments } =
      await importRealContent()
    const values: string[] = [profile.name, profile.role, profile.summary]

    for (const project of projects) {
      values.push(project.title, project.description, ...project.technologies)
    }

    for (const group of skillGroups) {
      values.push(
        group.title,
        ...group.skills.flatMap((skill) => [skill.name, skill.description, skill.usage]),
      )
    }

    for (const game of games) {
      values.push(game.title, game.description, game.status, ...game.technologies)
    }

    for (const article of articles) {
      values.push(article.title, article.description, article.publishedAt, ...article.technologies)
    }

    for (const experiment of experiments) {
      values.push(experiment.title, experiment.description, ...experiment.technologies)
    }

    for (const value of values) {
      for (const marker of PLACEHOLDER_MARKERS) {
        expect(value).not.toContain(marker)
      }
    }
  })

  it('não contém os dados de teste das fixtures', async () => {
    const { profile, projects, skillGroups, games, articles, experiments } =
      await importRealContent()

    expect(profile.name).not.toBe(profileFixture.name)
    expect(profile.role).not.toBe(profileFixture.role)
    expect(profile.summary).not.toBe(profileFixture.summary)
    expect(profile.location).not.toBe(profileFixture.location)

    for (const channel of profileFixture.social) {
      expect(profile.social.map((link) => `${link.label} ${link.url}`)).not.toContain(
        `${channel.label} ${channel.url}`,
      )
    }

    for (const project of projectsFixture) {
      expect(projects.map((item) => `${item.title} ${item.description}`)).not.toContain(
        `${project.title} ${project.description}`,
      )
    }

    for (const group of skillGroupsFixture) {
      const realGroups = skillGroups.map(
        (item) => `${item.title} ${item.skills.map((s) => s.name).join(' ')}`,
      )

      expect(realGroups).not.toContain(
        `${group.title} ${group.skills.map((s) => s.name).join(' ')}`,
      )
    }

    for (const game of gamesFixture) {
      expect(games.map((item) => `${item.title} ${item.description}`)).not.toContain(
        `${game.title} ${game.description}`,
      )
    }

    for (const article of articlesFixture) {
      expect(articles.map((item) => `${item.title} ${item.description}`)).not.toContain(
        `${article.title} ${article.description}`,
      )
    }

    for (const experiment of experimentsFixture) {
      expect(experiments.map((item) => `${item.title} ${item.description}`)).not.toContain(
        `${experiment.title} ${experiment.description}`,
      )
    }
  })
})

describe('estado vazio uniforme', () => {
  const EMPTY_MESSAGE = 'Em construção'

  afterEach(() => {
    vi.doUnmock('../content/profile')
    vi.doUnmock('../content/projects')
    vi.doUnmock('../content/skills')
    vi.doUnmock('../content/games')
    vi.doUnmock('../content/articles')
    vi.doUnmock('../content/experiments')
  })

  it('apresenta a mesma mensagem nas sete secções, sem conteúdo', async () => {
    vi.doMock('../content/profile', () => ({ profile: emptyProfile }))
    vi.doMock('../content/projects', () => ({ projects: [] }))
    vi.doMock('../content/skills', () => ({ skillGroups: [] }))
    vi.doMock('../content/games', () => ({ games: [] }))
    vi.doMock('../content/articles', () => ({ articles: [] }))
    vi.doMock('../content/experiments', () => ({ experiments: [] }))

    const { Home } = await import('../sections/Home/Home')
    const { Projects } = await import('../sections/Projects/Projects')
    const { Skills } = await import('../sections/Skills/Skills')
    const { Contact } = await import('../sections/Contact/Contact')
    const { Games } = await import('../sections/Games/Games')
    const { Articles } = await import('../sections/Articles/Articles')
    const { Experiments } = await import('../sections/Experiments/Experiments')

    const messages: string[] = []

    for (const Section of [Home, Projects, Skills, Contact, Games, Articles, Experiments]) {
      const { container, unmount } = render(<Section />)

      // A mensagem é procurada pelo texto, e não por um fragmento do nome
      // da classe: o texto é o contrato do componente, e o nome da classe
      // é um detalhe da implementação.
      const matches = Array.from(container.querySelectorAll('p')).filter(
        (element) => element.textContent?.trim() === EMPTY_MESSAGE,
      )

      expect(matches).toHaveLength(1)
      messages.push(matches[0].textContent?.trim() ?? '')

      unmount()
    }

    expect(messages).toHaveLength(7)
    expect(new Set(messages).size).toBe(1)
    expect(messages[0]).toBe(EMPTY_MESSAGE)
  })

  it('não apresenta nenhum item de lista em nenhuma secção sem conteúdo', async () => {
    vi.doMock('../content/profile', () => ({ profile: emptyProfile }))
    vi.doMock('../content/projects', () => ({ projects: [] }))
    vi.doMock('../content/skills', () => ({ skillGroups: [] }))
    vi.doMock('../content/games', () => ({ games: [] }))
    vi.doMock('../content/articles', () => ({ articles: [] }))
    vi.doMock('../content/experiments', () => ({ experiments: [] }))

    const { Home } = await import('../sections/Home/Home')
    const { Projects } = await import('../sections/Projects/Projects')
    const { Skills } = await import('../sections/Skills/Skills')
    const { Contact } = await import('../sections/Contact/Contact')
    const { Games } = await import('../sections/Games/Games')
    const { Articles } = await import('../sections/Articles/Articles')
    const { Experiments } = await import('../sections/Experiments/Experiments')

    for (const Section of [Home, Projects, Skills, Contact, Games, Articles, Experiments]) {
      const { container, unmount } = render(<Section />)

      // O bloco de habilidades tem um `h3` estático com o seu próprio
      // título. O que não pode aparecer é o `h3` de um item de lista, nem
      // qualquer item de lista.
      expect(container.querySelectorAll('li')).toHaveLength(0)
      expect(container.querySelectorAll('h4')).toHaveLength(0)

      unmount()
    }
  })
})

describe('secção de jogos', () => {
  afterEach(() => {
    vi.doUnmock('../content/games')
  })

  async function renderGames(items: Game[]): Promise<HTMLElement> {
    vi.doMock('../content/games', () => ({ games: items }))

    const { Games } = await import('../sections/Games/Games')
    render(<Games />)

    return screen.getByRole('region', { name: 'Jogos' })
  }

  it('apresenta o estado vazio e nenhum card quando não há jogos', async () => {
    const section = await renderGames([])

    expect(within(section).getByText('Em construção')).toBeInTheDocument()
    expect(within(section).queryAllByRole('listitem')).toHaveLength(0)
    expect(within(section).queryByRole('heading', { level: 3 })).not.toBeInTheDocument()
  })

  it('apresenta cada jogo com título, descrição, estado e tecnologias', async () => {
    const section = await renderGames(gamesFixture)

    for (const game of gamesFixture) {
      const card = within(section)
        .getByRole('heading', { level: 3, name: game.title })
        .closest('li')

      if (card === null) {
        throw new Error(`Card não encontrado: ${game.title}`)
      }

      expect(within(card).getByText(game.description)).toBeInTheDocument()
      expect(within(card).getByText(game.status)).toBeInTheDocument()

      const technologies = within(card).getByRole('list', { name: 'Tecnologias utilizadas' })
      const items = within(technologies).getAllByRole('listitem')

      expect(items.map((item) => item.textContent)).toEqual(game.technologies)
    }
  })

  it('apresenta os links de código e de demonstração com segurança', async () => {
    const section = await renderGames(gamesFixture)
    const linked = gamesFixture[0]
    const card = within(section)
      .getByRole('heading', { level: 3, name: linked.title })
      .closest('li')

    if (card === null) {
      throw new Error(`Card não encontrado: ${linked.title}`)
    }

    const repository = within(card).getByRole('link', { name: 'Código' })
    const demo = within(card).getByRole('link', { name: 'Demonstração' })

    expect(repository).toHaveAttribute('href', linked.repositoryUrl)
    expect(demo).toHaveAttribute('href', linked.liveUrl)

    for (const link of [repository, demo]) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link.getAttribute('rel')?.split(' ')).toEqual(
        expect.arrayContaining(['noreferrer', 'noopener']),
      )
    }
  })

  it('não apresenta links quando o jogo não tem URLs', async () => {
    const section = await renderGames([gamesFixture[1]])
    const card = within(section)
      .getByRole('heading', { level: 3, name: gamesFixture[1].title })
      .closest('li')

    if (card === null) {
      throw new Error(`Card não encontrado: ${gamesFixture[1].title}`)
    }

    expect(within(card).queryAllByRole('link')).toHaveLength(0)
  })

  it('apresenta a ordem dos campos do jogo: título, descrição, estado, tecnologias e links', async () => {
    const section = await renderGames(gamesFixture)
    const card = within(section)
      .getByRole('heading', { level: 3, name: gamesFixture[0].title })
      .closest('li')

    if (card === null) {
      throw new Error(`Card não encontrado: ${gamesFixture[0].title}`)
    }

    const texts = Array.from(card.children).map((child) => child.tagName.toLowerCase())

    expect(texts).toEqual(['h3', 'p', 'p', 'ul', 'div'])
  })

  it('o conteúdo real não contém os jogos de teste', async () => {
    const actual = await vi.importActual<{ games: Game[] }>('../content/games')
    const { games } = await import('../content/games')

    expect(games).toStrictEqual(actual.games)
    expect(actual.games).not.toContainEqual(gamesFixture[0])
  })
})

describe('secção de artigos', () => {
  afterEach(() => {
    vi.doUnmock('../content/articles')
  })

  async function renderArticles(items: Article[]): Promise<HTMLElement> {
    vi.doMock('../content/articles', () => ({ articles: items }))

    const { Articles } = await import('../sections/Articles/Articles')
    render(<Articles />)

    return screen.getByRole('region', { name: 'Artigos' })
  }

  it('apresenta o estado vazio e nenhum card quando não há artigos', async () => {
    const section = await renderArticles([])

    expect(within(section).getByText('Em construção')).toBeInTheDocument()
    expect(within(section).queryAllByRole('listitem')).toHaveLength(0)
    expect(within(section).queryByRole('heading', { level: 3 })).not.toBeInTheDocument()
  })

  it('apresenta cada artigo com título, descrição, data e tecnologias', async () => {
    const section = await renderArticles(articlesFixture)

    for (const article of articlesFixture) {
      const card = within(section)
        .getByRole('heading', { level: 3, name: article.title })
        .closest('li')

      if (card === null) {
        throw new Error(`Card não encontrado: ${article.title}`)
      }

      expect(within(card).getByText(article.description)).toBeInTheDocument()
      expect(within(card).getByText(article.publishedAt)).toBeInTheDocument()

      const technologies = within(card).getByRole('list', { name: 'Tecnologias utilizadas' })
      const items = within(technologies).getAllByRole('listitem')

      expect(items.map((item) => item.textContent)).toEqual(article.technologies)
    }
  })

  it('apresenta o link do artigo com segurança', async () => {
    const section = await renderArticles(articlesFixture)
    const link = within(section).getAllByRole('link', { name: 'Ler artigo' })

    expect(link).toHaveLength(articlesFixture.length)
    expect(link[0]).toHaveAttribute('href', articlesFixture[0].url)
    expect(link[0]).toHaveAttribute('target', '_blank')
    expect(link[0].getAttribute('rel')?.split(' ')).toEqual(
      expect.arrayContaining(['noreferrer', 'noopener']),
    )
  })

  it('apresenta a ordem dos campos do artigo: título, descrição, data, tecnologias e links', async () => {
    const section = await renderArticles(articlesFixture)
    const card = within(section)
      .getByRole('heading', { level: 3, name: articlesFixture[0].title })
      .closest('li')

    if (card === null) {
      throw new Error(`Card não encontrado: ${articlesFixture[0].title}`)
    }

    const texts = Array.from(card.children).map((child) => child.tagName.toLowerCase())

    expect(texts).toEqual(['h3', 'p', 'p', 'ul', 'div'])
  })

  it('o conteúdo real não contém os artigos de teste', async () => {
    const actual = await vi.importActual<{ articles: Article[] }>('../content/articles')
    const { articles } = await import('../content/articles')

    expect(articles).toStrictEqual(actual.articles)
    expect(actual.articles).not.toContainEqual(articlesFixture[0])
  })
})

describe('secção de experimentos', () => {
  afterEach(() => {
    vi.doUnmock('../content/experiments')
  })

  async function renderExperiments(items: Experiment[]): Promise<HTMLElement> {
    vi.doMock('../content/experiments', () => ({ experiments: items }))

    const { Experiments } = await import('../sections/Experiments/Experiments')
    render(<Experiments />)

    return screen.getByRole('region', { name: 'Experimentos' })
  }

  it('apresenta o estado vazio e nenhum card quando não há experimentos', async () => {
    const section = await renderExperiments([])

    expect(within(section).getByText('Em construção')).toBeInTheDocument()
    expect(within(section).queryAllByRole('listitem')).toHaveLength(0)
    expect(within(section).queryByRole('heading', { level: 3 })).not.toBeInTheDocument()
  })

  it('apresenta cada experimento com título, descrição e tecnologias', async () => {
    const section = await renderExperiments(experimentsFixture)

    for (const experiment of experimentsFixture) {
      const card = within(section)
        .getByRole('heading', { level: 3, name: experiment.title })
        .closest('li')

      if (card === null) {
        throw new Error(`Card não encontrado: ${experiment.title}`)
      }

      expect(within(card).getByText(experiment.description)).toBeInTheDocument()

      const technologies = within(card).getByRole('list', { name: 'Tecnologias utilizadas' })
      const items = within(technologies).getAllByRole('listitem')

      expect(items.map((item) => item.textContent)).toEqual(experiment.technologies)
    }
  })

  it('apresenta os links de código e de demonstração com segurança', async () => {
    const section = await renderExperiments(experimentsFixture)
    const linked = experimentsFixture[0]
    const card = within(section)
      .getByRole('heading', { level: 3, name: linked.title })
      .closest('li')

    if (card === null) {
      throw new Error(`Card não encontrado: ${linked.title}`)
    }

    const repository = within(card).getByRole('link', { name: 'Código' })
    const demo = within(card).getByRole('link', { name: 'Demonstração' })

    expect(repository).toHaveAttribute('href', linked.repositoryUrl)
    expect(demo).toHaveAttribute('href', linked.liveUrl)

    for (const link of [repository, demo]) {
      expect(link).toHaveAttribute('target', '_blank')
      expect(link.getAttribute('rel')?.split(' ')).toEqual(
        expect.arrayContaining(['noreferrer', 'noopener']),
      )
    }
  })

  it('apresenta a ordem dos campos do experimento: título, descrição, tecnologias e links', async () => {
    const section = await renderExperiments(experimentsFixture)
    const card = within(section)
      .getByRole('heading', { level: 3, name: experimentsFixture[0].title })
      .closest('li')

    if (card === null) {
      throw new Error(`Card não encontrado: ${experimentsFixture[0].title}`)
    }

    const texts = Array.from(card.children).map((child) => child.tagName.toLowerCase())

    expect(texts).toEqual(['h3', 'p', 'ul', 'div'])
  })

  it('o conteúdo real não contém os experimentos de teste', async () => {
    const actual = await vi.importActual<{ experiments: Experiment[] }>('../content/experiments')
    const { experiments } = await import('../content/experiments')

    expect(experiments).toStrictEqual(actual.experiments)
    expect(actual.experiments).not.toContainEqual(experimentsFixture[0])
  })
})

describe('normalização dos jogos', () => {
  afterEach(() => {
    vi.doUnmock('../content/games')
  })

  async function loadGames(content: Game[]): Promise<Game[]> {
    vi.doMock('../content/games', () => ({ games: content }))

    const { games } = await import('../data/games')

    return games
  }

  it('remove jogos sem título, sem descrição, sem estado ou sem tecnologias', async () => {
    const valid: Game = {
      title: 'Jogo válido',
      description: 'Descrição de teste.',
      technologies: ['Motor de teste'],
      status: 'em desenvolvimento',
    }

    const games = await loadGames([
      { ...valid, title: '   ' },
      { ...valid, description: '' },
      { ...valid, status: '' },
      { ...valid, technologies: [] },
      valid,
    ])

    expect(games).toStrictEqual([valid])
  })

  it('remove as tecnologias vazias e o jogo quando a lista fica sem itens', async () => {
    const games = await loadGames([
      {
        title: 'Com tecnologias vazias',
        description: 'Descrição de teste.',
        technologies: ['Motor de teste', '', '   '],
        status: 'em desenvolvimento',
      },
      {
        title: 'Só com tecnologias vazias',
        description: 'Descrição de teste.',
        technologies: ['', '  '],
        status: 'em desenvolvimento',
      },
    ])

    expect(games).toStrictEqual([
      {
        title: 'Com tecnologias vazias',
        description: 'Descrição de teste.',
        technologies: ['Motor de teste'],
        status: 'em desenvolvimento',
      },
    ])
  })

  it('remove os campos de URL vazios ou sem protocolo http:// ou https://', async () => {
    const games = await loadGames([
      {
        title: 'URL vazia',
        description: 'Descrição de teste.',
        technologies: ['Motor de teste'],
        status: 'em desenvolvimento',
        repositoryUrl: '   ',
        liveUrl: '',
      },
      {
        title: 'URL sem protocolo',
        description: 'Descrição de teste.',
        technologies: ['Motor de teste'],
        status: 'em desenvolvimento',
        repositoryUrl: 'repositorio.test/jogo',
        liveUrl: 'www.demo.test/jogo',
      },
    ])

    expect(games).toStrictEqual([
      {
        title: 'URL vazia',
        description: 'Descrição de teste.',
        technologies: ['Motor de teste'],
        status: 'em desenvolvimento',
      },
      {
        title: 'URL sem protocolo',
        description: 'Descrição de teste.',
        technologies: ['Motor de teste'],
        status: 'em desenvolvimento',
      },
    ])
  })

  it('não altera os jogos da fixture', async () => {
    const games = await loadGames(gamesFixture)

    expect(games).toStrictEqual(gamesFixture)
  })
})

describe('normalização dos artigos', () => {
  afterEach(() => {
    vi.doUnmock('../content/articles')
  })

  async function loadArticles(content: Article[]): Promise<Article[]> {
    vi.doMock('../content/articles', () => ({ articles: content }))

    const { articles } = await import('../data/articles')

    return articles
  }

  it('remove artigos sem título, sem descrição, sem data, sem ligação ou sem tecnologias', async () => {
    const valid: Article = {
      title: 'Artigo válido',
      description: 'Descrição de teste.',
      technologies: ['Biblioteca de teste'],
      publishedAt: '2026-03',
      url: 'https://artigos.test/artigo-valido',
    }

    const articles = await loadArticles([
      { ...valid, title: '   ' },
      { ...valid, description: '' },
      { ...valid, publishedAt: '' },
      { ...valid, url: '' },
      { ...valid, technologies: [] },
      valid,
    ])

    expect(articles).toStrictEqual([valid])
  })

  it('remove o artigo cuja ligação não tem protocolo http:// ou https://', async () => {
    const valid: Article = {
      title: 'Artigo válido',
      description: 'Descrição de teste.',
      technologies: ['Biblioteca de teste'],
      publishedAt: '2026-03',
      url: 'https://artigos.test/artigo-valido',
    }

    const articles = await loadArticles([
      { ...valid, url: 'artigos.test/artigo-valido' },
      { ...valid, url: 'javascript:alert(1)' },
      valid,
    ])

    expect(articles).toStrictEqual([valid])
  })

  it('não altera os artigos da fixture', async () => {
    const articles = await loadArticles(articlesFixture)

    expect(articles).toStrictEqual(articlesFixture)
  })
})

describe('normalização dos experimentos', () => {
  afterEach(() => {
    vi.doUnmock('../content/experiments')
  })

  async function loadExperiments(content: Experiment[]): Promise<Experiment[]> {
    vi.doMock('../content/experiments', () => ({ experiments: content }))

    const { experiments } = await import('../data/experiments')

    return experiments
  }

  it('remove experimentos sem título, sem descrição ou sem tecnologias', async () => {
    const valid: Experiment = {
      title: 'Experimento válido',
      description: 'Descrição de teste.',
      technologies: ['Linguagem de teste'],
    }

    const experiments = await loadExperiments([
      { ...valid, title: '   ' },
      { ...valid, description: '' },
      { ...valid, technologies: [] },
      valid,
    ])

    expect(experiments).toStrictEqual([valid])
  })

  it('remove os campos de URL vazios ou sem protocolo http:// ou https://', async () => {
    const experiments = await loadExperiments([
      {
        title: 'URL vazia',
        description: 'Descrição de teste.',
        technologies: ['Linguagem de teste'],
        repositoryUrl: '   ',
        liveUrl: '',
      },
      {
        title: 'URL sem protocolo',
        description: 'Descrição de teste.',
        technologies: ['Linguagem de teste'],
        repositoryUrl: 'repositorio.test/experimento',
        liveUrl: 'www.demo.test/experimento',
      },
    ])

    expect(experiments).toStrictEqual([
      {
        title: 'URL vazia',
        description: 'Descrição de teste.',
        technologies: ['Linguagem de teste'],
      },
      {
        title: 'URL sem protocolo',
        description: 'Descrição de teste.',
        technologies: ['Linguagem de teste'],
      },
    ])
  })

  it('não altera os experimentos da fixture', async () => {
    const experiments = await loadExperiments(experimentsFixture)

    expect(experiments).toStrictEqual(experimentsFixture)
  })
})
