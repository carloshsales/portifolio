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
  /**
   * Esconde o título da vista, sem o retirar da árvore de acessibilidade.
   *
   * A secção `#inicio` não mostra título: a identidade é o conteúdo, e o
   * `h1` continua a nomear a página para quem a percorre com um leitor
   * de ecrã.
   */
  hideTitle?: boolean
  /**
   * Encolhe a margem superior da secção.
   *
   * A secção inicial `#inicio` abre a página e, por isso, encosta ao
   * topo com a margem mínima. As restantes mantêm o respiro vertical
   * das secções de ecrã inteiro.
   */
  flushTop?: boolean
  children: ReactNode
}

export function Section({
  id,
  title,
  subtitle,
  headingLevel = 2,
  hideTitle = false,
  flushTop = false,
  children,
}: SectionProps) {
  const titleId = `${id}-title`
  const Heading = headingLevel === 1 ? 'h1' : 'h2'

  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={styles.section}
      data-flush-top={flushTop ? 'true' : undefined}
    >
      <div className={styles.inner}>
        <header className={styles.header} data-hidden={hideTitle ? 'true' : undefined}>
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
