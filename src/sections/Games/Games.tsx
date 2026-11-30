import { games } from '../../data/games'
import { EmptyState } from '../../components/EmptyState'
import { Section } from '../../components/Section'
import { ExternalLinkIcon, GithubIcon } from '../../components/icons'
import styles from './Games.module.css'

export function Games() {
  return (
    <Section id="jogos" title="Jogos" subtitle="Jogos e protótipos que desenvolvi.">
      {games.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className={styles.list} role="list">
          {games.map((game) => (
            <li key={game.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{game.title}</h3>
              <p className={styles.cardDescription}>{game.description}</p>
              <p className={styles.status}>{game.status}</p>

              <ul className={styles.techList} role="list" aria-label="Tecnologias utilizadas">
                {game.technologies.map((technology) => (
                  <li key={technology} className={styles.tech}>
                    {technology}
                  </li>
                ))}
              </ul>

              <div className={styles.links}>
                {game.repositoryUrl ? (
                  <a
                    href={game.repositoryUrl}
                    className={styles.link}
                    target="_blank"
                    rel="noreferrer noopener"
                  >
                    <GithubIcon className={styles.linkIcon} />
                    Código
                  </a>
                ) : null}
                {game.liveUrl ? (
                  <a
                    href={game.liveUrl}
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
