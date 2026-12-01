import type { ComponentType } from 'react'
import { Link, useNavigate } from '@tanstack/react-router'
import { profile } from '../data/profile'
import { Logo } from './Logo'
import {
  ActiveArrowIcon,
  ArticlesIcon,
  ArticlesSolidIcon,
  ContactIcon,
  ContactSolidIcon,
  ExperimentsIcon,
  ExperimentsSolidIcon,
  GamesIcon,
  GamesSolidIcon,
  HomeIcon,
  HomeSolidIcon,
  ProjectsIcon,
  ProjectsSolidIcon,
} from './icons'
import styles from './Sidebar.module.css'

type SectionPath = '/' | '/projetos' | '/contato' | '/jogos' | '/artigos' | '/experimentos'

interface NavItem {
  to: SectionPath
  label: string
  icon: ComponentType<{ className?: string }>
  solidIcon: ComponentType<{ className?: string }>
}

/*
 * Cada item tem dois ícones: um de traço e um cheio.
 *
 * A referência usa pictogramas preenchidos, e o tema Comum usa ícones de
 * traço. Os dois estão no DOM, e o CSS escolhe qual mostrar, para que a
 * mudança de tema não dependa do JavaScript.
 */
const NAV_ITEMS: readonly NavItem[] = [
  { to: '/', label: 'Início', icon: HomeIcon, solidIcon: HomeSolidIcon },
  { to: '/projetos', label: 'Projetos', icon: ProjectsIcon, solidIcon: ProjectsSolidIcon },
  { to: '/contato', label: 'Contato', icon: ContactIcon, solidIcon: ContactSolidIcon },
  { to: '/jogos', label: 'Jogos', icon: GamesIcon, solidIcon: GamesSolidIcon },
  { to: '/artigos', label: 'Artigos', icon: ArticlesIcon, solidIcon: ArticlesSolidIcon },
  {
    to: '/experimentos',
    label: 'Experimentos',
    icon: ExperimentsIcon,
    solidIcon: ExperimentsSolidIcon,
  },
]

export function Sidebar() {
  const navigate = useNavigate()
  const hasName = profile.name.trim() !== ''
  const name = hasName ? profile.name : 'Início'

  return (
    <aside className={styles.sidebar}>
      <h1 className={styles.brand} aria-label={name}>
        {/*
         * A marca é um link para a raiz, mas não é um item de navegação.
         * Por isso não usa o `Link` do router: esse componente aplica
         * `aria-current="page"` automaticamente quando o link está
         * activo, e o `aria-current` identifica o item de menu da secção
         * actual. A âncora navega pelo router, para não recarregar o
         * documento, mas sem marcar o estado activo.
         */}
        <a
          href="/"
          className={styles.brandLink}
          aria-label={name}
          onClick={(event) => {
            // Com uma tecla modificadora, o clique mantém o comportamento
            // nativo do browser: abrir num novo separador.
            if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
              return
            }

            event.preventDefault()
            void navigate({ to: '/' })
          }}
        >
          {/*
           * O logo identifica a marca visualmente, e é decorativo: o
           * `aria-label` do link dá-lhe o nome, para que o leitor de ecrã
           * anuncie o nome completo e não as iniciais.
           */}
          <Logo className={styles.logo} />
        </a>
      </h1>

      {/*
       * O bloco de identidade repete visualmente o nome que a marca acima
       * já anuncia. Só o nome é oculto à acessibilidade, para que não
       * seja anunciado duas vezes na barra lateral. A função fica
       * acessível: é a única vez que é anunciada na barra lateral, e nas
       * páginas que não são a inicial não há outro sítio onde apareça.
       */}
      {hasName ? (
        <div className={styles.identity}>
          <p className={styles.name} aria-hidden="true">
            {profile.name}
          </p>
          <p className={styles.role}>{profile.role}</p>
        </div>
      ) : null}

      <nav className={styles.nav} aria-label="Navegação principal">
        <ul className={styles.navList} role="list">
          {NAV_ITEMS.map(({ to, label, icon: NavIcon, solidIcon: SolidIcon }) => (
            <li key={to} className={styles.navItem}>
              <Link
                to={to}
                activeOptions={{ exact: true }}
                activeProps={{ className: styles.navLinkActive }}
                className={styles.navLink}
                aria-label={label}
              >
                <span className={styles.navIcon}>
                  <NavIcon className={styles.iconStroke} />
                  <SolidIcon className={styles.iconSolid} />
                </span>
                <span className={styles.navLabel}>{label}</span>
                {/*
                 * A seta marca o item activo. Só o tema Game a mostra, e é
                 * decorativa: o `aria-label` do link já identifica o item.
                 *
                 * Fica no fim do link, para que o primeiro SVG continue a
                 * ser o pictograma, e não a seta.
                 */}
                <ActiveArrowIcon className={styles.navArrow} />
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
