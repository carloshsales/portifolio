import { Outlet, createRootRoute, useRouterState } from '@tanstack/react-router'
import { Background } from '../components/Background'
import { SideNav } from '../components/SideNav'
import { SiteHeader } from '../components/SiteHeader'
import styles from './__root.module.css'

function RootLayout() {
  const isLanding = useRouterState({
    select: (state) => state.location.pathname === '/',
  })

  return (
    <div className={styles.shell} data-landing={isLanding ? 'true' : undefined}>
      <a href="#conteudo" className={styles.skipLink}>
        Saltar para o conteúdo
      </a>

      {/*
       * O fundo decorativo só existe na landing.
       *
       * Vive por fora da área de conteúdo que rola, e por isso acompanha
       * o scroll em vez de ser arrastado com a secção. Como a barra
       * superior e a navegação lateral não têm fundo próprio, o desenho
       * passa por baixo delas.
       */}
      {isLanding ? <Background /> : null}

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
