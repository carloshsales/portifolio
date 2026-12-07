import { useRouterState } from '@tanstack/react-router'
import { useEffect, useState } from 'react'
import { IdentityStatus } from './IdentityStatus'
import { TopNav } from './TopNav'
import styles from './SiteHeader.module.css'

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const locationKey = useRouterState({
    select: (state) => `${state.location.pathname}${state.location.hash}`,
  })
  const isLanding = useRouterState({
    select: (state) => state.location.pathname === '/',
  })

  useEffect(() => {
    const content = document.getElementById('conteudo')

    const update = () => {
      setScrolled((content?.scrollTop ?? 0) > 0 || window.scrollY > 0)
    }

    update()

    content?.addEventListener('scroll', update, { passive: true })
    window.addEventListener('scroll', update, { passive: true })

    return () => {
      content?.removeEventListener('scroll', update)
      window.removeEventListener('scroll', update)
    }
  }, [locationKey])

  return (
    <header className={styles.header} data-scrolled={scrolled ? 'true' : undefined}>
      <TopNav />
      <IdentityStatus decorative={isLanding} />
    </header>
  )
}
