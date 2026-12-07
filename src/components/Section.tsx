import type { ReactNode } from 'react'
import styles from './Section.module.css'

interface SectionProps {
  id: string
  title: string
  subtitle?: string
  /**
   * O nível do título da secção.
   *
   * É `2` em todas as secções, menos na `#inicio`, que é a identidade da
   * landing e carrega o `h1` da página. A secção 13.2 de `design.md`
   * exige um único `h1` por página.
   */
  headingLevel?: 1 | 2
  children: ReactNode
}

export function Section({ id, title, subtitle, headingLevel = 2, children }: SectionProps) {
  const titleId = `${id}-title`
  const Heading = headingLevel === 1 ? 'h1' : 'h2'

  return (
    <section id={id} aria-labelledby={titleId} className={styles.section}>
      <div className={styles.inner}>
        <header className={styles.header}>
          <Heading id={titleId} className={styles.title}>
            {title}
          </Heading>
          {subtitle ? <p className={styles.subtitle}>{subtitle}</p> : null}
        </header>
        {children}
      </div>
    </section>
  )
}
