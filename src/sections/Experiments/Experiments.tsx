import { experiments } from '../../data/experiments'
import { EmptyState } from '../../components/EmptyState'
import { Section } from '../../components/Section'
import { ExternalLinkIcon, GithubIcon } from '../../components/icons'
import styles from './Experiments.module.css'

export function Experiments() {
  return (
    <Section
      id="experimentos"
      title="Experimentos"
      subtitle="Provas de conceito e estudos técnicos."
    >
      {experiments.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className={styles.list} role="list">
          {experiments.map((experiment) => (
            <li key={experiment.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{experiment.title}</h3>
              <p className={styles.cardDescription}>{experiment.description}</p>

              <ul className={styles.techList} role="list" aria-label="Tecnologias utilizadas">
                {experiment.technologies.map((technology) => (
                  <li key={technology} className={styles.tech}>
                    {technology}
                  </li>
                ))}
              </ul>

              <div className={styles.links}>
                {experiment.repositoryUrl ? (
                  <a
                    href={experiment.repositoryUrl}
                    className={styles.link}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <GithubIcon className={styles.linkIcon} />
                    Código
                  </a>
                ) : null}
                {experiment.liveUrl ? (
                  <a
                    href={experiment.liveUrl}
                    className={styles.link}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <ExternalLinkIcon className={styles.linkIcon} />
                    Demonstração
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
