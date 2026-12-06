import { fireEvent, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { axe } from 'vitest-axe'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { ThemeSwitcher } from '../components/ThemeSwitcher'
import { THEME_STORAGE_KEY } from '../components/themes'

const THEMES = ['Tema atual', 'Game', 'Quadrinhos HQ', 'Vaporwave', 'Blueprint'] as const

const UNIMPLEMENTED = ['Quadrinhos HQ', 'Vaporwave', 'Blueprint'] as const

function getTrigger(): HTMLButtonElement {
  return screen.getByRole('button', { name: /^Tema:/ })
}

function getMenu(): HTMLElement {
  const menu = screen.getByRole('menu', { name: 'Temas' })

  return menu
}

function getItems(): HTMLElement[] {
  return Array.from(getMenu().querySelectorAll<HTMLElement>('[role="menuitem"]'))
}

function activeThemeId(): string | null {
  return document.documentElement.getAttribute('data-theme')
}

beforeEach(() => {
  window.localStorage.clear()
  document.documentElement.removeAttribute('data-theme')
})

afterEach(() => {
  vi.restoreAllMocks()
})

describe('selector de tema', () => {
  it('apresenta um botão que abre o menu', () => {
    render(<ThemeSwitcher />)

    const trigger = getTrigger()

    expect(trigger).toHaveAttribute('aria-haspopup', 'menu')
    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('abre e fecha o menu ao clicar no botão', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    const trigger = getTrigger()

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('menu')).toBeInTheDocument()

    await user.click(trigger)

    expect(trigger).toHaveAttribute('aria-expanded', 'false')
    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('lista os cinco temas, pela ordem indicada', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())

    const items = getItems()

    expect(items).toHaveLength(5)
    expect(items.map((item) => item.textContent)).toEqual([...THEMES])
  })

  it('marca o tema Comum como o tema atual', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())

    const active = getItems().filter((item) => item.getAttribute('aria-current') === 'true')

    expect(active).toHaveLength(1)
    expect(active[0]).toHaveTextContent('Tema atual')
  })

  it('desativa os temas que ainda não têm implementação', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())

    for (const label of UNIMPLEMENTED) {
      const item = screen.getByRole('menuitem', { name: label })

      expect(item).toBeDisabled()
      expect(item).toHaveAttribute('aria-disabled', 'true')
    }
  })

  it('deixa o tema Game activável', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())

    const game = screen.getByRole('menuitem', { name: 'Game' })

    expect(game).not.toBeDisabled()
    expect(game).not.toHaveAttribute('aria-disabled')
  })

  it('não deixa o tema Comum desativado', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())

    expect(screen.getByRole('menuitem', { name: 'Tema atual' })).not.toBeDisabled()
  })

  it('ignora o clique num tema desativado', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    const trigger = getTrigger()

    await user.click(trigger)

    const disabled = screen.getByRole('menuitem', { name: 'Vaporwave' })

    // O `disabled` nativo impede o browser de despachar o clique. O
    // `fireEvent` contorna essa protecção, e serve para confirmar que o
    // componente nao reage a um evento de clique num item desativado.
    fireEvent.click(disabled)

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(getItems()).toHaveLength(5)
    expect(activeThemeId()).toBe('comum')
  })

  it('fecha o menu ao carregar Escape e devolve o foco ao botão', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    const trigger = getTrigger()

    await user.click(trigger)
    expect(screen.getByRole('menu')).toBeInTheDocument()

    await user.keyboard('{Escape}')

    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
    expect(trigger).toHaveFocus()
  })

  it('fecha o menu ao clicar fora dele', async () => {
    const user = userEvent.setup()
    render(
      <div>
        <ThemeSwitcher />
        <button type="button">Outro controlo</button>
      </div>,
    )

    await user.click(getTrigger())
    expect(screen.getByRole('menu')).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Outro controlo' }))

    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('fecha o menu ao escolher um tema', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    const trigger = getTrigger()

    await user.click(trigger)
    await user.click(screen.getByRole('menuitem', { name: 'Tema atual' }))

    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('fecha o menu quando o foco sai do componente', async () => {
    const user = userEvent.setup()
    render(
      <div>
        <ThemeSwitcher />
        <button type="button">Outro controlo</button>
      </div>,
    )

    await user.click(getTrigger())
    expect(screen.getByRole('menu')).toBeInTheDocument()

    /*
     * A navegação pelo teclado leva o foco para fora do componente, e o
     * menu tem de fechar: o `Sidebar` vive fora do `Outlet`, e por isso o
     * componente não é remontado numa mudança de rota.
     *
     * Os dois primeiros `Tab` percorrem os dois itens activáveis do menu,
     * que estão dentro do componente. O terceiro sai do componente.
     */
    await user.tab()
    expect(screen.getByRole('menuitem', { name: 'Tema atual' })).toHaveFocus()
    expect(screen.getByRole('menu')).toBeInTheDocument()

    await user.tab()
    expect(screen.getByRole('menuitem', { name: 'Game' })).toHaveFocus()
    expect(screen.getByRole('menu')).toBeInTheDocument()

    await user.tab()

    expect(screen.queryByRole('menu')).not.toBeInTheDocument()
  })

  it('mantém o menu aberto enquanto o foco está dentro dele', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())

    const active = screen.getByRole('menuitem', { name: 'Tema atual' })

    active.focus()

    expect(active).toHaveFocus()
    expect(screen.getByRole('menu')).toBeInTheDocument()
  })

  it('nomeia o botão com o tema activo', async () => {
    render(<ThemeSwitcher />)

    expect(getTrigger()).toHaveAccessibleName('Tema: Comum')
  })

  it('esconde o ícone do botão à acessibilidade', () => {
    render(<ThemeSwitcher />)

    const icon = getTrigger().querySelector('svg')

    expect(icon).toHaveAttribute('aria-hidden', 'true')
    expect(icon).toHaveAttribute('focusable', 'false')
  })

  it('abre o menu pelo teclado', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.tab()

    const trigger = getTrigger()

    expect(trigger).toHaveFocus()

    await user.keyboard('{Enter}')

    expect(trigger).toHaveAttribute('aria-expanded', 'true')
    expect(screen.getByRole('menu')).toBeInTheDocument()
  })
})

describe('seleção de tema', () => {
  it('aplica o tema Comum por omissão', () => {
    render(<ThemeSwitcher />)

    expect(activeThemeId()).toBe('comum')
  })

  it('aplica o tema Game ao escolher o item', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())
    await user.click(screen.getByRole('menuitem', { name: 'Game' }))

    expect(activeThemeId()).toBe('game')
  })

  it('repõe o tema Comum ao escolher o item', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())
    await user.click(screen.getByRole('menuitem', { name: 'Game' }))
    expect(activeThemeId()).toBe('game')

    // Com o Game activo, o item do Comum volta ao rótulo do tema.
    await user.click(getTrigger())
    await user.click(screen.getByRole('menuitem', { name: 'Comum' }))

    expect(activeThemeId()).toBe('comum')
  })

  it('marca o tema activo no menu, e renomeia o anterior', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())
    await user.click(screen.getByRole('menuitem', { name: 'Game' }))

    await user.click(getTrigger())

    const active = getItems().filter((item) => item.getAttribute('aria-current') === 'true')

    expect(active).toHaveLength(1)
    expect(active[0]).toHaveTextContent('Tema atual')
    expect(screen.getByRole('menuitem', { name: 'Comum' })).toBeInTheDocument()
  })

  it('anuncia o tema activo no botão', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())
    await user.click(screen.getByRole('menuitem', { name: 'Game' }))

    expect(getTrigger()).toHaveAccessibleName('Tema: Game')
  })

  it('guarda a selecção em localStorage', async () => {
    const user = userEvent.setup()
    render(<ThemeSwitcher />)

    await user.click(getTrigger())
    await user.click(screen.getByRole('menuitem', { name: 'Game' }))

    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe('game')
  })

  it('repõe a selecção guardada no arranque', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'game')

    render(<ThemeSwitcher />)

    expect(activeThemeId()).toBe('game')
    expect(getTrigger()).toHaveAccessibleName('Tema: Game')
  })

  it('ignora um valor guardado que não é um tema implementado', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'vaporwave')

    render(<ThemeSwitcher />)

    expect(activeThemeId()).toBe('comum')
  })

  it('ignora um valor guardado corrompido', () => {
    window.localStorage.setItem(THEME_STORAGE_KEY, 'nao-existe')

    render(<ThemeSwitcher />)

    expect(activeThemeId()).toBe('comum')
  })

  it('não parte quando o localStorage está indisponível', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('acesso negado')
    })

    render(<ThemeSwitcher />)

    expect(activeThemeId()).toBe('comum')
  })

  it('não parte quando a escrita no localStorage falha', async () => {
    const user = userEvent.setup()

    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('acesso negado')
    })

    render(<ThemeSwitcher />)

    await user.click(getTrigger())
    await user.click(screen.getByRole('menuitem', { name: 'Game' }))

    expect(activeThemeId()).toBe('game')
  })
})

describe('acessibilidade do selector de tema', () => {
  it('não apresenta violações automáticas com o menu fechado', async () => {
    const { container } = render(<ThemeSwitcher />)

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas com o menu aberto', async () => {
    const user = userEvent.setup()
    const { container } = render(<ThemeSwitcher />)

    await user.click(getTrigger())

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })

  it('não apresenta violações automáticas no tema Game', async () => {
    const user = userEvent.setup()
    const { container } = render(<ThemeSwitcher />)

    await user.click(getTrigger())
    await user.click(screen.getByRole('menuitem', { name: 'Game' }))

    const results = await axe(container)

    expect(results.violations).toEqual([])
  })
})

type ReadFileSync = (caminho: URL, codificacao: 'utf8') => string

async function readSource(caminhoRelativo: string): Promise<string> {
  const { readFileSync } = await vi.importActual<{ readFileSync: ReadFileSync }>('node:fs')

  return readFileSync(new URL(caminhoRelativo, import.meta.url), 'utf8')
}

/*
 * Lê as propriedades personalizadas de um bloco do CSS, sem comentários.
 *
 * O Vitest não processa CSS: um `import` de `.css?raw` devolve uma string
 * vazia. E o jsdom não resolve `var()` nem as propriedades declaradas em
 * folhas de estilo. Por isso o teste lê o ficheiro e verifica o contrato
 * dos tokens. A cor e o recorte calculados pelo browser são medidos em
 * `e2e/theme.spec.ts`.
 */
function declarationsOf(css: string, seletor: string): Record<string, string> {
  const codigo = css.replace(/\/\*[\s\S]*?\*\//g, '')
  const marcador = `${seletor} {`
  const declaracoes: Record<string, string> = {}
  let inicio = codigo.indexOf(marcador)

  if (inicio === -1) {
    throw new Error(`Bloco não encontrado: ${seletor}`)
  }

  /*
   * Um seletor pode aparecer em mais do que um bloco, como o tema Comum,
   * que separa a identidade que não deve vazar para o Game. As declarações
   * dos blocos são fundidas.
   */
  while (inicio !== -1) {
    const abre = codigo.indexOf('{', inicio)
    const fecha = codigo.indexOf('}', abre)
    const corpo = codigo.slice(abre + 1, fecha)

    for (const [, nome, valor] of corpo.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
      declaracoes[nome] = valor.replace(/\s+/g, ' ').trim()
    }

    inicio = codigo.indexOf(marcador, fecha)
  }

  return declaracoes
}

describe('tokens dos temas', () => {
  it('o tema Game declara a paleta medida na referência', async () => {
    const game = declarationsOf(
      await readSource('../styles/themes/game.css'),
      "[data-theme='game']",
    )

    expect(game).toMatchObject({
      '--color-bg': '#060505',
      '--color-surface': '#0d0d0d',
      '--color-accent': '#df9a02',
      '--color-accent-muted': '#864e03',
      '--color-text': '#e5e5e5',
      '--color-text-muted': '#b8b8b8',
      '--color-danger': '#702d25',
      '--color-danger-strong': '#a83a34',
      '--color-on-accent': '#060505',
    })
  })

  it('o tema Game recalcula as transparências sobre o destaque medido', async () => {
    const game = declarationsOf(
      await readSource('../styles/themes/game.css'),
      "[data-theme='game']",
    )

    expect(game).toMatchObject({
      '--color-accent-soft': 'rgba(223, 154, 2, 0.14)',
      '--color-accent-border': 'rgba(223, 154, 2, 0.45)',
      '--color-accent-hover': 'rgba(223, 154, 2, 0.28)',
      '--color-accent-faint': 'rgba(223, 154, 2, 0.07)',
      '--color-accent-outline': 'rgba(223, 154, 2, 0.4)',
    })
  })

  it('o tema Comum usa a paleta e as famílias da nova identidade', async () => {
    const comum = declarationsOf(
      await readSource('../styles/themes/comum.css'),
      "[data-theme='comum']",
    )

    expect(comum).toMatchObject({
      '--color-bg': '#202020',
      '--color-surface': '#292929',
      '--color-surface-raised': '#323232',
      '--color-border': '#3c3c3c',
      '--color-line': '#575757',
      '--color-line-strong': '#737373',
      '--color-text': '#ffffff',
      '--color-text-muted': '#c7c7c7',
      '--color-text-subtle': '#8f8f8f',
      '--color-accent': '#b2e204',
      '--color-accent-bright': '#c8ff01',
      '--color-accent-muted': '#748f10',
      '--color-accent-soft': '#32381c',
      '--color-on-accent': '#202020',
      '--color-ink': '#141414',
      '--color-media-placeholder': '#d9d9d9',
      '--color-online': '#b2e204',
      '--color-star': '#c8ff01',
      '--font-display': "'New Amsterdam', 'Arial Narrow', sans-serif",
      '--font-heading': 'var(--font-display)',
      '--font-body': "'Barlow', system-ui, -apple-system, 'Segoe UI', sans-serif",
      '--font-mono': "ui-monospace, 'Cascadia Code', 'Courier New', monospace",
      '--heading-weight': 'var(--font-weight-regular)',
      '--heading-tracking': 'var(--tracking-display)',
      '--tracking-nav': '0.02em',
    })
    expect(comum).not.toHaveProperty('--color-danger')
    expect(comum).not.toHaveProperty('--font-nav')
  })

  it('o tema Comum deriva as transparências do lima', async () => {
    const comum = declarationsOf(
      await readSource('../styles/themes/comum.css'),
      "[data-theme='comum']",
    )

    expect(comum).toMatchObject({
      '--color-accent-soft-strong': 'rgba(178, 226, 4, 0.18)',
      '--color-accent-border': 'rgba(178, 226, 4, 0.55)',
      '--color-accent-faint': 'rgba(178, 226, 4, 0.08)',
      '--color-accent-glow': 'rgba(200, 255, 1, 0.35)',
    })
  })

  it('as famílias de letra descem dos tokens comuns para os temas', async () => {
    const tokens = declarationsOf(await readSource('../styles/tokens.css'), ':root')

    expect(tokens).not.toHaveProperty('--font-heading')
    expect(tokens).not.toHaveProperty('--font-body')
    expect(tokens).not.toHaveProperty('--font-mono')
  })

  it('os tokens estruturais acrescentam espaço, forma, movimento e camadas', async () => {
    const tokens = declarationsOf(await readSource('../styles/tokens.css'), ':root')

    expect(tokens).toMatchObject({
      '--space-5': '1.25rem',
      '--space-10': '2.5rem',
      '--space-20': '5rem',
      '--radius-none': '0',
      '--radius-circle': '50%',
      '--rule-thickness': '1px',
      '--rule-thickness-strong': '2px',
      '--duration-fast': '160ms',
      '--duration-base': '280ms',
      '--duration-slow': '700ms',
      '--ease-out': 'cubic-bezier(0.22, 1, 0.36, 1)',
      '--line-drift-duration': '60s',
      '--star-twinkle-duration': '4s',
      '--star-drift-duration': '120s',
      '--z-background': '0',
      '--z-content': '1',
      '--z-header': '10',
      '--z-menu': '20',
      '--leading-display-xl': '0.95',
      '--leading-display-lg': '1',
      '--leading-display-md': '1',
      '--leading-display-sm': '1.1',
      '--leading-body-lg': '1.5',
      '--leading-body': '1.5',
      '--leading-body-sm': '1.4',
      '--leading-label': '1.2',
    })
  })

  it('o tracking da navegação é redefinido pelo tema e herda o Game', async () => {
    const tokens = declarationsOf(await readSource('../styles/tokens.css'), ':root')
    const globals = declarationsOf(await readSource('../styles/globals.css'), ':where(:root)')
    const comum = declarationsOf(
      await readSource('../styles/themes/comum.css'),
      "[data-theme='comum']",
    )

    expect(tokens).not.toHaveProperty('--tracking-nav')
    expect(globals['--tracking-nav']).toBe('var(--tracking-wide)')
    expect(comum['--tracking-nav']).toBe('0.02em')
  })

  it('os textos em New Amsterdam herdam o peso do tema, sem negrito fixo', async () => {
    const sidebar = await readSource('../components/Sidebar.module.css')
    const switcher = await readSource('../components/ThemeSwitcher.module.css')

    expect(sidebar).toMatch(/\.brand\s*\{[^}]*font-weight:\s*var\(--heading-weight\)/)
    expect(sidebar).toMatch(/\.name\s*\{[^}]*font-weight:\s*var\(--heading-weight\)/)
    expect(switcher).toMatch(/\.triggerLabel\s*\{[^}]*font-weight:\s*var\(--heading-weight\)/)
    expect(sidebar).toMatch(/\.navLink\s*\{[^}]*letter-spacing:\s*var\(--tracking-nav\)/)
  })

  it('o tema Game usa as fontes da referência: pincel no activo e condensado na navegação', async () => {
    const game = declarationsOf(
      await readSource('../styles/themes/game.css'),
      "[data-theme='game']",
    )

    /*
     * A referência usa duas familias na navegação: o item activo tem o
     * texto de pincel, e os inactivos um condensado leve. As duas foram
     * escolhidas por comparação renderizada, e o condensado pela
     * medida da altura de maiúscula e do avanço.
     */
    expect(game['--font-display']).toContain('Knewave')
    expect(game['--font-nav']).toContain('Barlow Condensed')
    expect(game['--font-heading']).toBe('var(--font-nav)')
  })

  it('o --nav-shape tem por omissão o recorte actual, e o tema Game declara o seu', async () => {
    const globals = declarationsOf(await readSource('../styles/globals.css'), ':where(:root)')
    const game = declarationsOf(
      await readSource('../styles/themes/game.css'),
      "[data-theme='game']",
    )
    const comum = declarationsOf(
      await readSource('../styles/themes/comum.css'),
      "[data-theme='comum']",
    )

    expect(globals['--nav-shape']).toBe('polygon(0 0, 100% 18%, 100% 100%, 0 100%)')
    expect(game['--nav-shape']).toMatch(/^polygon\(/)
    expect(game['--nav-shape']).not.toBe(globals['--nav-shape'])
    expect(comum).not.toHaveProperty('--nav-shape')
  })

  it('a ordem de importação põe os temas depois dos tokens, e o Game depois do Comum', async () => {
    const globals = await readSource('../styles/globals.css')
    const themes = await readSource('../styles/themes/index.css')

    expect(globals).toMatch(/@import '\.\/tokens\.css';[\s\S]*@import '\.\/themes\/index\.css';/)
    expect(themes).toMatch(/@import '\.\/comum\.css';[\s\S]*@import '\.\/game\.css';/)
  })

  it('as fontes da nova identidade e do tema Game são carregadas em index.html', async () => {
    const html = await readSource('../../index.html')
    const padrao = /href="(https:\/\/fonts\.googleapis\.com\/css2\?[^"]+)"/
    const ligacao = html.match(padrao)?.[1] ?? ''

    expect(ligacao).toContain('family=New+Amsterdam')
    expect(ligacao).toContain('family=Barlow:wght@400;500;600')
    expect(ligacao).toContain('family=Barlow+Condensed:wght@300;400;500;600')
    expect(ligacao).toContain('family=Knewave:wght@400;700')
    expect(ligacao).toContain('family=Nunito+Sans')
    expect(ligacao).toContain('family=JetBrains+Mono')
    expect(ligacao).toContain('display=swap')
    expect(ligacao).not.toContain('Manrope')
  })
})

/*
 * As quatro familias de tokens que cada tema pode redefinir: superficie,
 * forma, disposicao e tipografia. Os valores por omissao sao os valores
 * actuais, para que um tema que nao declara nada mantenha o aspecto de
 * hoje.
 */
describe('familias de tokens por tema', () => {
  it('os valores por omissão são os valores actuais', async () => {
    const globals = declarationsOf(await readSource('../styles/globals.css'), ':where(:root)')

    expect(globals).toMatchObject({
      '--surface-radius': '0',
      '--surface-border': '1px solid var(--color-border)',
      '--surface-shadow': 'none',
      '--chip-radius': '0',
      '--button-radius': '0',
      '--panel-radius': '0',
      '--card-shape': 'none',
      '--panel-shape': 'none',
      '--chip-shape': 'none',
      '--sidebar-width': '300px',
      '--card-gap': 'var(--space-6)',
      '--panel-padding': 'var(--space-3)',
      '--nav-skew': '0deg',
      '--nav-skew-counter': '0deg',
      '--tracking-wide': 'normal',
      '--tracking-label': '0.12em',
      '--heading-weight': 'var(--font-weight-bold)',
      '--heading-tracking': 'normal',
    })
  })

  it('a largura da barra lateral por omissão é a que estava escrita à mão', async () => {
    const globals = declarationsOf(await readSource('../styles/globals.css'), ':where(:root)')

    expect(globals['--sidebar-width']).toBe('300px')
  })

  it('o tema Game declara as suas formas, de superfície, disposição e tipografia', async () => {
    const game = declarationsOf(
      await readSource('../styles/themes/game.css'),
      "[data-theme='game']",
    )

    expect(game).toMatchObject({
      '--surface-radius': '0',
      '--chip-radius': '0',
      '--button-radius': '0',
      '--panel-radius': '0',
      '--sidebar-width': '22rem',
      '--nav-skew': '-6.6deg',
      /*
       * O Game não desvia a inclinação: o texto e o pictograma estão
       * rodados com a lasca, como na referência.
       */
      '--nav-skew-counter': '0deg',
    })
    expect(game['--card-shape']).toMatch(/^polygon\(/)
    expect(game['--panel-shape']).toMatch(/^polygon\(/)
    expect(game['--chip-shape']).toMatch(/^polygon\(/)
  })

  it('o tema Game declara as medidas da navegação, medidas na referência', async () => {
    const globals = declarationsOf(await readSource('../styles/globals.css'), ':where(:root)')
    const game = declarationsOf(
      await readSource('../styles/themes/game.css'),
      "[data-theme='game']",
    )

    /*
     * A referência é um menu de 520px, e a nossa barra tem 352px. A
     * escala é de 0,677, e as medidas da referência são reduzidas por
     * esse factor:
     *
     *   caixa do pictograma  54px  ->  2,2875rem
     *   glifo               35px  ->  1,85625rem
     *   distância ao texto  53px  ->  2,24375rem
     *   margem à esquerda   51px  ->  2,15625rem
     *   altura de maiúsc.   18px  ->  0,7625rem
     *   pincel do activo    35px  ->  1,48125rem
     *   corpo da lasca      57px  ->  2,4125rem
     *   passo da pilha      66px  ->  2,79375rem
     *   faixa activa        75px  ->  3,175rem
     */
    expect(game).toMatchObject({
      '--nav-icon-size': '1.85625rem',
      '--nav-icon-box': '2.2875rem',
      '--nav-icon-gap': '2.24375rem',
      '--nav-icon-inset': '2.15625rem',
      '--nav-cap-height': '0.7625rem',
      '--nav-active-cap-height': '1.48125rem',
      '--nav-panel-height': '2.4125rem',
      '--nav-panel-pitch': '2.79375rem',
      '--nav-active-height': '3.175rem',
    })

    /*
     * O valor por omissão é o do tema Comum, para que um tema que não
     * declare nada mantenha o aspecto de hoje.
     */
    expect(globals).toMatchObject({
      '--nav-icon-size': '1.25rem',
      '--nav-icon-gap': 'var(--space-3)',
    })
  })

  it('o tema Game inclina a navegação com uma rotação, e não com um cisalhamento', async () => {
    const game = declarationsOf(
      await readSource('../styles/themes/game.css'),
      "[data-theme='game']",
    )
    const sidebar = await readSource('../components/Sidebar.module.css')

    /*
     * Na referência o texto está RODADO com a lasca: em "HABILIDADES" a
     * linha de base sobe para a direita e o travessão do A continua
     * horizontal. Com um `skew`, as letras ficariam deformadas.
     *
     * E a inclinação é de cada lasca, e não da pilha: a aresta superior
     * da faixa dourada sobe 0,1205px por cada px de horizontal, e o
     * centro dos pictogramas desce 0,054px por cada px de vertical, o
     * que uma pilha rígida rodada não dava ao mesmo tempo.
     */
    expect(game['--nav-skew']).toBe('-6.6deg')
    expect(game['--nav-skew-counter']).toBe('0deg')
    expect(sidebar).toContain('transform: rotate(var(--nav-skew))')
    expect(sidebar).not.toContain('transform: skew(var(--nav-skew))')
  })

  it('o tema Comum não declara as formas, e herda as por omissão', async () => {
    const comum = declarationsOf(
      await readSource('../styles/themes/comum.css'),
      "[data-theme='comum']",
    )

    expect(comum).not.toHaveProperty('--surface-radius')
    expect(comum).not.toHaveProperty('--card-shape')
    expect(comum).not.toHaveProperty('--sidebar-width')
  })

  it('a largura da barra lateral é lida do token, e não escrita à mão', async () => {
    const sidebar = await readSource('../components/Sidebar.module.css')
    const root = await readSource('../routes/__root.module.css')

    expect(sidebar).toContain('width: var(--sidebar-width)')
    expect(root).toContain('margin-left: var(--sidebar-width)')
    // O valor antigo, escrito à mão, não pode ficar em nenhum dos dois.
    expect(sidebar).not.toMatch(/width:\s*300px/)
    expect(root).not.toMatch(/margin-left:\s*300px/)
  })

  it('os componentes consomem os tokens, e não valores escritos à mão', async () => {
    const ficheiros = [
      '../components/Sidebar.module.css',
      '../components/ThemeSwitcher.module.css',
      '../components/Section.module.css',
      '../routes/__root.module.css',
      '../sections/Home/Home.module.css',
      '../sections/Projects/Projects.module.css',
      '../sections/Games/Games.module.css',
      '../sections/Articles/Articles.module.css',
      '../sections/Experiments/Experiments.module.css',
      '../sections/Skills/Skills.module.css',
      '../sections/Contact/Contact.module.css',
    ]

    for (const ficheiro of ficheiros) {
      const css = await readSource(ficheiro)

      // Nenhum raio escrito à mão: ou é token, ou é o 50% da moldura
      // circular da fotografia.
      const raios = css.match(/border-radius:\s*([^;]+);/g) ?? []

      for (const raio of raios) {
        const valor = raio
          .replace(/border-radius:\s*/, '')
          .replace(/;$/, '')
          .trim()

        expect(
          valor.startsWith('var(') || valor === '50%' || valor === '1px',
          `${ficheiro} tem um raio escrito à mão: ${valor}`,
        ).toBe(true)
      }
    }
  })
})
