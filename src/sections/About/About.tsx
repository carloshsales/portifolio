import { Section } from '../../components/Section'
import { profile } from '../../data/profile'
import styles from './About.module.css'

export function About() {
  const hasSummary = profile.summary.trim() !== ''
  const hasRole = profile.role.trim() !== ''

  return (
    <Section id="sobre-mim" title="Sobre mim" subtitle={hasRole ? profile.role : undefined}>
      {hasSummary ? <p className={styles.summary}>{profile.summary}</p> : null}
    </Section>
  )
}
