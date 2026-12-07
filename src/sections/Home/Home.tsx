import { Link } from '@tanstack/react-router'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { DriftLines } from '../../components/DriftLines'
import { IllustrationFrame } from '../../components/IllustrationFrame'
import { Section } from '../../components/Section'
import { SkillRail } from '../../components/SkillRail'
import { Starfield } from '../../components/Starfield'
import styles from './Home.module.css'

export function Home() {
  const hasName = profile.name.trim() !== ''
  const hasSummary = profile.summary.trim() !== ''
  const hasProjects = projects.length > 0
  const hasContacts = profile.social.length > 0
  const title = hasName ? profile.name : 'Início'

  return (
    /*
     * A secção `#inicio` é a identidade da landing, e por isso o seu
     * título é o `h1` da página. A secção 13.2 de `design.md` exige um
     * único `h1` por página, e este é esse.
     */
    <Section id="inicio" title={title} subtitle={profile.role} headingLevel={1}>
      <div className={styles.scene} aria-hidden="true">
        <Starfield />
        <DriftLines />
      </div>

      <div className={styles.hero}>
        <IllustrationFrame className={styles.illustration} />

        <div className={styles.content}>
          {hasSummary ? <p className={styles.summary}>{profile.summary}</p> : null}

          {hasProjects || hasContacts ? (
            <div className={styles.actions}>
              {hasProjects ? (
                <Link to="/projetos" className={styles.primary}>
                  Ver projetos
                </Link>
              ) : null}
              {hasContacts ? (
                <Link to="/contato" className={styles.secondary}>
                  Contato
                </Link>
              ) : null}
            </div>
          ) : null}
        </div>

        <SkillRail className={styles.rail} />
      </div>
    </Section>
  )
}
