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
  /**
   * A largura da coluna de conteúdo.
   *
   * `narrow` é a omissão, e é a medida da referência de 1440 px, que a
   * landing usa. `wide` abre a coluna para as páginas cujo conteúdo
   * precisa de mais espaço horizontal, como a Família, onde a grelha de
   * cartões fica com duas colunas em vez de quatro.
   */
  width?: 'narrow' | 'wide'
  /**
   * A altura mínima da secção.
   *
   * `viewport` é a omissão: cada secção ocupa pelo menos a altura da
   * janela, e é o que dá a cada uma o seu próprio ecrã. `auto` deixa a
   * secção ocupar apenas a altura do seu conteúdo, para que duas secções
   * consecutivas partilhem o mesmo ecrã.
   */
  minHeight?: 'viewport' | 'auto'
  /**
   * Alinha a secção com a barra superior.
   *
   * A secção passa a usar a mesma margem lateral do menu, e a mesma
   * medida no topo e na base. O conteúdo das páginas que não usam esta
   * opção mantém a banda de 64 rem, que é a medida da referência de
   * 1440 px.
   */
  alignWithHeader?: boolean
  children: ReactNode
}

export function Section({
  id,
  title,
  subtitle,
  headingLevel = 2,
  hideTitle = false,
  flushTop = false,
  width = 'narrow',
  minHeight = 'viewport',
  alignWithHeader = false,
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
      data-width={width}
      data-min-height={minHeight}
      data-align-with-header={alignWithHeader ? 'true' : undefined}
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
