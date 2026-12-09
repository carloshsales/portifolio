import styles from './EmptyState.module.css'

interface EmptyStateProps {
  title?: string
  description?: string
  className?: string
  disabled?: boolean
}

/**
 * Estado vazio partilhado.
 *
 * Mostra a estrela decorativa, o título e uma descrição opcional. O texto
 * por omissão mantém o significado de "sem conteúdo por agora" para os
 * consumidores que ainda não passam propriedades.
 */
export function EmptyState({
  title = 'Aguardando postagem',
  description,
  className,
  disabled = false,
}: EmptyStateProps) {
  const classes = [styles.empty, className].filter(Boolean).join(' ')

  return (
    <div
      className={classes}
      data-state={disabled ? 'disabled' : 'default'}
      aria-disabled={disabled || undefined}
    >
      <span className={styles.star} aria-hidden="true">
        ✦
      </span>
      <p className={styles.title}>{title}</p>
      {description ? <p className={styles.description}>{description}</p> : null}
    </div>
  )
}
