import type { ReactNode } from 'react'
import { Section } from './Section'
import styles from './CatalogSection.module.css'

interface CatalogSectionProps {
  id: string
  title: string
  description?: string
  children: ReactNode
}

export function CatalogSection({ id, title, description, children }: CatalogSectionProps) {
  return (
    <Section id={id} title={title} subtitle={description}>
      <div className={styles.content}>{children}</div>
    </Section>
  )
}

interface CatalogSampleProps {
  label: string
  token?: string
  children: ReactNode
}

export function CatalogSample({ label, token, children }: CatalogSampleProps) {
  return (
    <div className={styles.sample}>
      <div className={styles.header}>
        <span className={styles.label}>{label}</span>
        {token === undefined ? null : <code className={styles.token}>{token}</code>}
      </div>
      <div className={styles.body}>{children}</div>
    </div>
  )
}
