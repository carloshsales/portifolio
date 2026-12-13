import { Link } from '@tanstack/react-router'
import styles from './TopNav.module.css'

const NAV_ITEMS = [
  { to: '/', label: 'INÍCIO' },
  { to: '/contato', label: 'CONTATO' },
  { to: '/sobre-mim', label: 'SOBRE MIM' },
  { to: '/design-system', label: 'DESIGN SYSTEM' },
] as const

export function TopNav() {
  return (
    <nav className={styles.nav} aria-label="Navegação do site">
      <ul className={styles.list} role="list">
        {NAV_ITEMS.map(({ to, label }) => (
          <li key={to}>
            <Link
              to={to}
              activeOptions={{ exact: true }}
              activeProps={{ className: styles.active }}
              className={styles.link}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </nav>
  )
}
