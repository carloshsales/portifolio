import heroUrl from '../assets/hero.svg'
import styles from './IllustrationFrame.module.css'

interface IllustrationFrameProps {
  className?: string
}

/**
 * A ilustração do herói, dentro de um círculo com anel decorativo.
 *
 * A ilustração é um SVG fornecido pelo utilizador. É decorativa: não
 * acrescenta informação que o texto já não dê, e por isso fica oculta
 * da árvore de acessibilidade.
 */
export function IllustrationFrame({ className }: IllustrationFrameProps) {
  return (
    <div
      className={className === undefined ? styles.frame : `${styles.frame} ${className}`}
      aria-hidden="true"
    >
      <span className={styles.ring} />
      <div className={styles.circle}>
        <img src={heroUrl} alt="" className={styles.image} draggable={false} />
      </div>
    </div>
  )
}
