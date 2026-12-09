import { render } from '@testing-library/react'
import { axe } from 'vitest-axe'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const PAGE_PATHS = ['/', '/contato', '/sobre-mim'] as const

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

type ReadFileSync = (caminho: URL, codificacao: 'utf8') => string

async function readSource(caminhoRelativo: string): Promise<string> {
  const { readFileSync } = await vi.importActual<{ readFileSync: ReadFileSync }>('node:fs')

  return readFileSync(new URL(caminhoRelativo, import.meta.url), 'utf8')
}

describe('acessibilidade', () => {
  it('não apresenta violações automáticas de acessibilidade', async () => {
    const { container } = await renderAt('/')

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas em cada secção', async () => {
    const { container } = await renderAt('/')
    const sections = Array.from(container.querySelectorAll('section'))

    expect(sections.length).toBeGreaterThan(0)

    for (const section of sections) {
      const results = await axe(section)

      expect(results.violations).toEqual([])
    }
  })

  it('não apresenta violações automáticas na navegação', async () => {
    const { container } = await renderAt('/')
    const navigation = container.querySelector('nav[aria-label="Navegação do site"]')

    expect(navigation).not.toBeNull()

    const results = await axe(navigation as HTMLElement)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas na navegação por secções', async () => {
    const { container } = await renderAt('/')
    const sideNav = container.querySelector('nav[aria-label="Secções da página"]')

    expect(sideNav).not.toBeNull()

    const results = await axe(sideNav as HTMLElement)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas na navegação por secções com a secção activa', async () => {
    const { container } = await renderAt('/')
    const sideNav = container.querySelector('nav[aria-label="Secções da página"]')
    const active = sideNav?.querySelector('a[aria-current="true"]')

    expect(active).not.toBeNull()

    const results = await axe(sideNav as HTMLElement)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas no link de salto', async () => {
    const { container } = await renderAt('/')
    const skipLink = container.querySelector('a[href="#conteudo"]')

    expect(skipLink).not.toBeNull()

    const results = await axe(skipLink as HTMLElement)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas na navegação com a rota ativa', async () => {
    const { container } = await renderAt('/')
    const navigation = container.querySelector('nav[aria-label="Navegação do site"]')
    const active = navigation?.querySelector('a[aria-current="page"]')

    expect(active).not.toBeNull()

    const results = await axe(navigation as HTMLElement)

    expect(results.violations).toEqual([])
  })
})

describe('acessibilidade em cada página', () => {
  it.each(PAGE_PATHS)('não apresenta violações automáticas na página %s', async (path) => {
    const { container } = await renderAt(path)

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })
})

describe('estrutura de cabeçalhos', () => {
  it.each(PAGE_PATHS)('apresenta um único h1 na página %s', async (path) => {
    const { container } = await renderAt(path)
    const headings = container.querySelectorAll('h1')

    expect(headings).toHaveLength(1)
    expect(headings[0].textContent?.trim()).not.toBe('')
  })
})

describe('alvos de toque', () => {
  it('os canais de contato têm altura mínima de 44 px', async () => {
    const css = await readSource('../sections/Contact/Contact.module.css')

    expect(css).toContain('min-height: var(--touch-target-min);')
  })
})

describe('acessibilidade com projetos preenchidos', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.doMock('../data/projects', () => ({
      projects: [
        {
          title: 'Projeto de teste',
          description: 'Descrição de teste para um projeto com links.',
          technologies: ['React', 'TypeScript'],
          repositoryUrl: 'https://repositorio.test/projeto-teste',
          liveUrl: 'https://demo.test/projeto-teste',
        },
      ],
    }))
  })

  afterEach(() => {
    vi.doUnmock('../data/projects')
  })

  it('não apresenta violações automáticas com projetos preenchidos', async () => {
    const { Projects } = await import('../sections/Projects/Projects')
    const { container } = render(<Projects />)

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas na secção de projetos preenchida', async () => {
    const { Projects } = await import('../sections/Projects/Projects')
    const { container } = render(<Projects />)
    const section = container.querySelector('section#projetos')

    expect(section).not.toBeNull()

    const results = await axe(section as HTMLElement)

    expect(results.violations).toEqual([])
  })
})

describe('acessibilidade com habilidades preenchidas', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.doMock('../data/skills', () => ({
      skillGroups: [
        {
          title: 'Categoria de teste',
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
              application: 'experienced',
            },
          ],
        },
        {
          title: 'Outra categoria de teste',
          skills: [
            {
              name: 'CSS',
              description: 'Folha de estilos.',
              usage: 'Nos módulos.',
              application: 'applied',
            },
          ],
        },
      ],
    }))
  })

  afterEach(() => {
    vi.doUnmock('../data/skills')
  })

  it('não apresenta violações automáticas com habilidades preenchidas', async () => {
    const { container } = await renderAt('/')

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas no bloco de habilidades preenchido', async () => {
    const { container } = await renderAt('/')
    const section = container.querySelector('section#inicio')

    expect(section).not.toBeNull()

    const results = await axe(section as HTMLElement)

    expect(results.violations).toEqual([])
  })
})

describe('acessibilidade com hard skills vazias', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.doMock('../data/skills', () => ({
      skillGroups: [],
    }))
  })

  afterEach(() => {
    vi.doUnmock('../data/skills')
  })

  it('não apresenta violações automáticas quando a lista está vazia', async () => {
    const { container } = await renderAt('/')
    const section = container.querySelector('section#inicio')

    expect(section).not.toBeNull()

    const results = await axe(section as HTMLElement)

    expect(results.violations).toEqual([])
  })
})

describe('acessibilidade com canais de contato preenchidos', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.doMock('../data/profile', () => ({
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
  })

  afterEach(() => {
    vi.doUnmock('../data/profile')
  })

  it('não apresenta violações automáticas com canais de contato preenchidos', async () => {
    const { container } = await renderAt('/contato')

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas na secção de contato preenchida', async () => {
    const { container } = await renderAt('/contato')
    const section = container.querySelector('section#contato')

    expect(section).not.toBeNull()

    const results = await axe(section as HTMLElement)

    expect(results.violations).toEqual([])
  })
})

describe('acessibilidade com jogos preenchidos', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.doMock('../data/games', () => ({
      games: [
        {
          title: 'Jogo de teste',
          description: 'Descrição de teste para um jogo com links.',
          technologies: ['Motor de teste', 'Linguagem de teste'],
          status: 'em desenvolvimento',
          repositoryUrl: 'https://repositorio.test/jogo-teste',
          liveUrl: 'https://demo.test/jogo-teste',
        },
      ],
    }))
  })

  afterEach(() => {
    vi.doUnmock('../data/games')
  })

  it('não apresenta violações automáticas com jogos preenchidos', async () => {
    const { Games } = await import('../sections/Games/Games')
    const { container } = render(<Games />)

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas na secção de jogos preenchida', async () => {
    const { Games } = await import('../sections/Games/Games')
    const { container } = render(<Games />)
    const section = container.querySelector('section#jogos')

    expect(section).not.toBeNull()

    const results = await axe(section as HTMLElement)

    expect(results.violations).toEqual([])
  })
})

describe('acessibilidade com artigos preenchidos', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.doMock('../data/articles', () => ({
      articles: [
        {
          title: 'Artigo de teste',
          description: 'Descrição de teste para um artigo.',
          technologies: ['Biblioteca de teste'],
          publishedAt: '2026-04',
          url: 'https://artigos.test/artigo-teste',
        },
      ],
    }))
  })

  afterEach(() => {
    vi.doUnmock('../data/articles')
  })

  it('não apresenta violações automáticas com artigos preenchidos', async () => {
    const { Articles } = await import('../sections/Articles/Articles')
    const { container } = render(<Articles />)

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas na secção de artigos preenchida', async () => {
    const { Articles } = await import('../sections/Articles/Articles')
    const { container } = render(<Articles />)
    const section = container.querySelector('section#artigos')

    expect(section).not.toBeNull()

    const results = await axe(section as HTMLElement)

    expect(results.violations).toEqual([])
  })
})

describe('acessibilidade com experimentos preenchidos', () => {
  beforeEach(() => {
    vi.resetModules()
    vi.doMock('../data/experiments', () => ({
      experiments: [
        {
          title: 'Experimento de teste',
          description: 'Descrição de teste para um experimento com links.',
          technologies: ['Linguagem de teste'],
          repositoryUrl: 'https://repositorio.test/experimento-teste',
          liveUrl: 'https://demo.test/experimento-teste',
        },
      ],
    }))
  })

  afterEach(() => {
    vi.doUnmock('../data/experiments')
  })

  it('não apresenta violações automáticas com experimentos preenchidos', async () => {
    const { Experiments } = await import('../sections/Experiments/Experiments')
    const { container } = render(<Experiments />)

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas na secção de experimentos preenchida', async () => {
    const { Experiments } = await import('../sections/Experiments/Experiments')
    const { container } = render(<Experiments />)
    const section = container.querySelector('section#experimentos')

    expect(section).not.toBeNull()

    const results = await axe(section as HTMLElement)

    expect(results.violations).toEqual([])
  })
})
