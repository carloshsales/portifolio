import { articles } from '../../data/articles'
import { EmptyState } from '../../components/EmptyState'
import { Section } from '../../components/Section'
import { ExternalLinkIcon } from '../../components/icons'
import styles from './Articles.module.css'

export function Articles() {
  return (
    <Section id="artigos" title="Artigos" subtitle="Artigos sobre desenvolvimento de software.">
      {articles.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className={styles.list} role="list">
          {articles.map((article) => (
            <li key={article.title} className={styles.card}>
              <h3 className={styles.cardTitle}>{article.title}</h3>
              <p className={styles.cardDescription}>{article.description}</p>
              <p className={styles.publishedAt}>{article.publishedAt}</p>

              <ul className={styles.techList} role="list" aria-label="Tecnologias utilizadas">
                {article.technologies.map((technology) => (
                  <li key={technology} className={styles.tech}>
                    {technology}
                  </li>
                ))}
              </ul>

              <div className={styles.links}>
                <a
                  href={article.url}
                  className={styles.link}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  <ExternalLinkIcon className={styles.linkIcon} />
                  Ler artigo
                </a>
              </div>
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
