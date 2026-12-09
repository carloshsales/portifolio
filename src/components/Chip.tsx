import type { HTMLAttributes, ReactNode } from 'react'
import styles from './Chip.module.css'

interface ChipProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode
  disabled?: boolean
}

export function Chip({ children, className, disabled = false, ...rest }: ChipProps) {
  const classes = [styles.chip, className].filter(Boolean).join(' ')

  return (
    <span
      className={classes}
      data-state={disabled ? 'disabled' : 'default'}
      aria-disabled={disabled || undefined}
      {...rest}
    >
      {children}
    </span>
  )
}
