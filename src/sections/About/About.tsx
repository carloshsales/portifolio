import { Button } from '../../components/Button'
import { Section } from '../../components/Section'
import { profile } from '../../data/profile'
import styles from './About.module.css'

export function About() {
  const hasSummary = profile.summary.trim() !== ''
  const hasRole = profile.role.trim() !== ''

  return (
    <Section id="sobre-mim" title="Sobre mim" headingLevel={1}>
      {hasRole ? <p className={styles.role}>{profile.role}</p> : null}
      {hasSummary ? <p className={styles.summary}>{profile.summary}</p> : null}
      <p className={styles.summary}>
        <Button href="/design-system" variant="discreet">
          Catálogo de componentes
        </Button>
      </p>
    </Section>
  )
}
