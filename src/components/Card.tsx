import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Card.module.css'

interface CardProps extends HTMLAttributes<HTMLElement> {
  children: ReactNode
  disabled?: boolean
}

export function Card({ children, className, disabled = false, ...rest }: CardProps) {
  const classes = [styles.card, className].filter(Boolean).join(' ')

  return (
    <article
      className={classes}
      data-state={disabled ? 'disabled' : 'default'}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {children}
    </article>
  )
}
