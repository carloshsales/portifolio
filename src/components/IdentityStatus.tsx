import { profile } from '../data/profile'
import styles from './IdentityStatus.module.css'

interface IdentityStatusProps {
  /**
   * Oculta o nome à acessibilidade quando outra parte da página já o
   * anuncia, como o `h1` da secção `#inicio` na landing.
   */
  decorative?: boolean
}

export function IdentityStatus({ decorative = false }: IdentityStatusProps) {
  const name = profile.name.trim()

  if (name === '') {
    return null
  }

  return (
    <div className={styles.identity}>
      {/*
       * Na landing, o `h1` da secção `#inicio` já anuncia o nome, e por
       * isso o nome aqui fica fora da árvore de acessibilidade para não
       * ser anunciado duas vezes. Nas restantes páginas, é a única
       * ocorrência do nome.
       */}
      <span className={styles.name} aria-hidden={decorative ? 'true' : undefined}>
        {name}
      </span>
      <span className={styles.status}>
        <span className={styles.dot} aria-hidden="true" />
        Online
      </span>
    </div>
  )
}
