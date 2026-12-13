import { Button } from '../../components/Button'
import { Section } from '../../components/Section'
import { profile } from '../../data/profile'
import styles from './About.module.css'

export function About() {
  const hasRole = profile.role.trim() !== ''
  const hasSummary = profile.summary.trim() !== ''
  const paragraphs = profile.about ?? []
  const hasAbout = paragraphs.length > 0

  return (
    <Section id="sobre-mim" title="Sobre mim" headingLevel={1}>
      {hasRole ? <p className={styles.role}>{profile.role}</p> : null}

      {hasAbout ? (
        <div className={styles.bio}>
          {paragraphs.map((paragraph, index) => {
            const isClosing = index === paragraphs.length - 1

            return (
              <p key={paragraph} className={styles.paragraph}>
                {isClosing ? <strong>{paragraph}</strong> : paragraph}
              </p>
            )
          })}
        </div>
      ) : hasSummary ? (
        <p className={styles.bio}>{profile.summary}</p>
      ) : null}

      <p className={styles.catalog}>
        <Button href="/design-system" variant="discreet">
          Catálogo de componentes
        </Button>
      </p>
    </Section>
  )
}
