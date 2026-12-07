import { Outlet, createRootRoute, useRouterState } from '@tanstack/react-router'
import { SideNav } from '../components/SideNav'
import { SiteHeader } from '../components/SiteHeader'
import styles from './__root.module.css'

function RootLayout() {
  const isLanding = useRouterState({
    select: (state) => state.location.pathname === '/',
  })

  return (
    <div className={styles.shell}>
      <a href="#conteudo" className={styles.skipLink}>
        Saltar para o conteúdo
      </a>

      <SiteHeader />

      {/*
       * A navegação lateral só existe na landing. Nas restantes páginas
       * existe apenas a barra superior.
       */}
      {isLanding ? <SideNav /> : null}

      <main id="conteudo" className={styles.main} tabIndex={-1}>
        <Outlet />
      </main>
    </div>
  )
}

export const rootRoute = createRootRoute({
  component: RootLayout,
})
