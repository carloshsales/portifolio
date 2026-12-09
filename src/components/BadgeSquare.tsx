import type { HTMLAttributes, ReactNode } from 'react'
import styles from './BadgeSquare.module.css'

interface BadgeSquareProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  disabled?: boolean
}

export function BadgeSquare({ children, className, disabled = false, ...rest }: BadgeSquareProps) {
  const classes = [styles.badge, className].filter(Boolean).join(' ')

  return (
    <div
      className={classes}
      data-state={disabled ? 'disabled' : 'default'}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      <span className={styles.content}>{children}</span>
    </div>
  )
}
