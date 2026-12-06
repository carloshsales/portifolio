import { profile } from '../data/profile'
import styles from './IdentityStatus.module.css'

export function IdentityStatus() {
  const name = profile.name.trim()

  if (name === '') {
    return null
  }

  return (
    <div className={styles.identity}>
      {/*
       * A marca da `Sidebar` já anuncia o nome. O nome aqui é a repetição
       * visual da identidade, e fica fora da árvore de acessibilidade para
       * não ser anunciado duas vezes.
       */}
      <span className={styles.name} aria-hidden="true">
        {name}
      </span>
      <span className={styles.status}>
        <span className={styles.dot} aria-hidden="true" />
        Online
      </span>
    </div>
  )
}
