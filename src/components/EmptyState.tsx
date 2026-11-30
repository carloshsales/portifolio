import styles from './EmptyState.module.css'

/**
 * A mensagem partilhada de estado vazio.
 *
 * Todas as secções a presentá-la, para que a mensagem seja uniforme em
 * toda a aplicação. É um parágrafo, e não um cabeçalho: não introduz um
 * nível na hierarquia de títulos.
 */
export function EmptyState() {
  return <p className={styles.empty}>Em construção</p>
}
