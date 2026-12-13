import { Link } from '@tanstack/react-router'
import { profile } from '../../data/profile'
import { projects } from '../../data/projects'
import { IllustrationFrame } from '../../components/IllustrationFrame'
import { Section } from '../../components/Section'
import { SkillRail } from '../../components/SkillRail'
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
     *
     * O título não é desenhado: a identidade é o conteúdo, e o `h1`
     * continua a nomear a página para quem a percorre com um leitor de
     * ecrã.
     */
    <Section id="inicio" title={title} headingLevel={1} hideTitle flushTop>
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
