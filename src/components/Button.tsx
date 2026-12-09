import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import styles from './Button.module.css'

type CommonProps = {
  variant?: 'primary' | 'secondary' | 'discreet'
  children: ReactNode
  className?: string
}

type ButtonAsButton = CommonProps &
  ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined
  }

type ButtonAsLink = CommonProps &
  AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string
  }

export type ButtonProps = ButtonAsButton | ButtonAsLink

function isExternalHref(href: string): boolean {
  return /^https?:\/\//i.test(href)
}

export function Button(props: ButtonProps) {
  const { variant = 'discreet', className, children, ...rest } = props
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ')

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, target, rel, ...anchorRest } = rest
    const external = isExternalHref(href)
    const resolvedTarget = target ?? (external ? '_blank' : undefined)
    const resolvedRel = rel ?? (resolvedTarget === '_blank' ? 'noreferrer noopener' : undefined)

    return (
      <a className={classes} href={href} target={resolvedTarget} rel={resolvedRel} {...anchorRest}>
        {children}
      </a>
    )
  }

  const { type = 'button', disabled, ...buttonRest } = rest as ButtonAsButton

  return (
    <button className={classes} type={type} disabled={disabled} {...buttonRest}>
      {children}
    </button>
  )
}
