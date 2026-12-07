import { useEffect, useState } from 'react'
import styles from './SideNav.module.css'

interface SectionLink {
  id: string
  label: string
}

const SECTION_LINKS: readonly SectionLink[] = [
  { id: 'inicio', label: 'INÍCIO' },
  { id: 'projetos', label: 'PROJETOS' },
  { id: 'jogos', label: 'JOGOS' },
  { id: 'artigos', label: 'ARTIGOS' },
  { id: 'experimentos', label: 'EXPERIMENTOS' },
]

/**
 * A faixa da área de conteúdo onde a secção visível é considerada activa.
 *
 * A margem superior de 40% e a inferior de 55% deixam uma faixa de 5% da
 * altura da área de conteúdo, a meio do que o leitor está a ver. A secção
 * que intersecta essa faixa é a que está a ser lida.
 */
const OBSERVER_ROOT_MARGIN = '-40% 0px -55% 0px'

export function SideNav() {
  const [activeId, setActiveId] = useState<string | null>(null)

  useEffect(() => {
    const observed = SECTION_LINKS.map(({ id }) => document.getElementById(id)).filter(
      (element): element is HTMLElement => element !== null,
    )

    /*
     * Sem observador não há estado activo: a navegação continua a
     * funcionar, e apenas o item activo deixa de acompanhar o scroll.
     */
    if (observed.length === 0 || typeof IntersectionObserver === 'undefined') {
      return
    }

    /*
     * As secções que intersectam a faixa activa, por id. O observador
     * notifica uma entrada de cada vez, e só das secções que mudaram de
     * estado. A lista guarda o estado de todas, para que a secção activa
     * possa ser escolhida entre elas a qualquer momento.
     */
    const intersecting = new Map<string, IntersectionObserverEntry>()

    /*
     * A raiz do observador é a área de conteúdo, e não a janela.
     *
     * A área de conteúdo tem a sua própria barra de rolagem, e é ela que
     * se desloca. A margem em percentagem é calculada sobre a janela, e
     * por isso a faixa activa ficaria deslocada para cima do ponto
     * pretendido. Com a área de conteúdo como raiz, a faixa fica a meio
     * do que o leitor está a ver.
     */
    const root = document.getElementById('conteudo')

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.set(entry.target.id, entry)
          } else {
            intersecting.delete(entry.target.id)
          }
        }

        /*
         * Fica a mais próxima do topo: é a que o leitor está a ler.
         */
        const first = Array.from(intersecting.values()).sort(
          (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
        )[0]

        if (first !== undefined) {
          setActiveId(first.target.id)
        }
      },
      { root, rootMargin: OBSERVER_ROOT_MARGIN },
    )

    for (const element of observed) {
      observer.observe(element)
    }

    return () => {
      observer.disconnect()
      intersecting.clear()
    }
  }, [])

  return (
    <nav className={styles.nav} aria-label="Secções da página">
      <ul className={styles.list} role="list">
        {SECTION_LINKS.map(({ id, label }) => {
          const isActive = id === activeId

          return (
            <li key={id} className={styles.item}>
              <a
                href={`#${id}`}
                className={isActive ? styles.active : styles.link}
                aria-current={isActive ? 'true' : undefined}
              >
                {label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
