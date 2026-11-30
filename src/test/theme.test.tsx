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
