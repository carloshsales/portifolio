import { useEffect, useId, useRef, useState } from 'react'
import styles from './ThemeSwitcher.module.css'

interface ThemeOption {
  id: string
  label: string
  implemented: boolean
}

/**
 * Os temas do portfólio, pela ordem de apresentação.
 *
 * `implemented` distingue os temas que existem dos temas anunciados.
 * Só um tema implementado pode ser escolhido: os restantes aparecem no
 * menu, desativados, e cada um é implementado numa task própria.
 */
const THEMES: readonly ThemeOption[] = [
  { id: 'comum', label: 'Comum', implemented: true },
  { id: 'game', label: 'Game', implemented: false },
  { id: 'quadrinhos-hq', label: 'Quadrinhos HQ', implemented: false },
  { id: 'vaporwave', label: 'Vaporwave', implemented: false },
  { id: 'blueprint', label: 'Blueprint', implemented: false },
]

const ACTIVE_THEME = THEMES[0]

interface ThemeSwitcherProps {
  className?: string
}

/**
 * O botão de selecção de tema, com o menu dos temas.
 *
 * O menu é um `ul` com `role="menu"`, e cada tema é um `button` com
 * `role="menuitem"`. Um tema por implementar recebe `disabled`: o browser
 * não dispara o clique, e o item sai da sequência de tabulação.
 */
export function ThemeSwitcher({ className }: ThemeSwitcherProps) {
  const [open, setOpen] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)
  const menuId = useId()

  useEffect(() => {
    if (!open) {
      return
    }

    function handlePointerDown(event: MouseEvent) {
      const container = containerRef.current

      if (container === null) {
        return
      }

      if (!container.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== 'Escape') {
        return
      }

      setOpen(false)
      buttonRef.current?.focus()
    }

    /*
     * O menu fecha quando o foco sai do componente. É o que fecha o menu
     * quando a navegação acontece pelo teclado: o `Sidebar` é renderizado
     * fora do `Outlet`, pelo que o componente não é remontado numa
     * mudança de rota, e o `mousedown` fora do componente não chega a
     * disparar quando a navegação é feita com `Enter` sobre um link.
     */
    function handleFocusIn(event: FocusEvent) {
      const container = containerRef.current

      if (container === null) {
        return
      }

      if (!container.contains(event.target as Node)) {
        setOpen(false)
      }
    }

    document.addEventListener('mousedown', handlePointerDown)
    document.addEventListener('keydown', handleKeyDown)
    document.addEventListener('focusin', handleFocusIn)

    return () => {
      document.removeEventListener('mousedown', handlePointerDown)
      document.removeEventListener('keydown', handleKeyDown)
      document.removeEventListener('focusin', handleFocusIn)
    }
  }, [open])

  return (
    <div ref={containerRef} className={className}>
      <button
        ref={buttonRef}
        type="button"
        className={styles.trigger}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-label={`Tema: ${ACTIVE_THEME.label}`}
        onClick={() => {
          setOpen((previous) => !previous)
        }}
      >
        <PaletteIcon className={styles.icon} />
        <span className={styles.triggerLabel}>Tema</span>
        <span className={styles.triggerValue}>{ACTIVE_THEME.label}</span>
      </button>

      {open ? (
        <ul id={menuId} role="menu" aria-label="Temas" className={styles.menu}>
          {THEMES.map((theme) => {
            const isActive = theme.id === ACTIVE_THEME.id

            return (
              <li key={theme.id} role="none" className={styles.menuItem}>
                <button
                  type="button"
                  role="menuitem"
                  className={styles.menuButton}
                  disabled={!theme.implemented}
                  aria-disabled={theme.implemented ? undefined : 'true'}
                  aria-current={isActive ? 'true' : undefined}
                  onClick={() => {
                    setOpen(false)
                  }}
                >
                  {isActive ? 'Tema atual' : theme.label}
                </button>
              </li>
            )
          })}
        </ul>
      ) : null}
    </div>
  )
}

function PaletteIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      width="1.25rem"
      height="1.25rem"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <circle cx="13.5" cy="6.5" r="1.5" />
      <circle cx="17.5" cy="10.5" r="1.5" />
      <circle cx="8.5" cy="7.5" r="1.5" />
      <circle cx="6.5" cy="12.5" r="1.5" />
      <path d="M12 2a10 10 0 1 0 0 20 2.5 2.5 0 0 0 1.8-4.2 2.5 2.5 0 0 1 1.8-4.3H18a4 4 0 0 0 4-4 10 10 0 0 0-10-7.5z" />
    </svg>
  )
}
