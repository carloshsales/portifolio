import type { Project } from '../types'
import { BadgeSquare } from './BadgeSquare'
import { Button } from './Button'
import { Chip } from './Chip'
import { MediaFrame } from './MediaFrame'
import styles from './ProjectShowcase.module.css'

interface ProjectShowcaseProps {
  project: Project
  index: number
}

export function ProjectShowcase({ project, index }: ProjectShowcaseProps) {
  return (
    <article className={styles.showcase} aria-label={project.title}>
      <div className={styles.mediaRow}>
        <div className={styles.media}>
          <MediaFrame alt={`Pré-visualização do projeto ${project.title}`} />
        </div>
        <div className={styles.badge}>
          <BadgeSquare>{index + 1}</BadgeSquare>
        </div>
      </div>

      <div className={styles.content}>
        <h3 className={styles.title}>{project.title}</h3>
        <p className={styles.description}>{project.description}</p>

        <ul className={styles.techList} role="list" aria-label="Tecnologias utilizadas">
          {project.technologies.map((technology) => (
            <li key={technology} className={styles.techItem}>
              <Chip>{technology}</Chip>
            </li>
          ))}
        </ul>

        {(project.repositoryUrl || project.liveUrl) && (
          <div className={styles.links}>
            {project.repositoryUrl ? (
              <Button href={project.repositoryUrl} variant="discreet">
                Código
              </Button>
            ) : null}
            {project.liveUrl ? (
              <Button href={project.liveUrl} variant="discreet">
                Demonstração
              </Button>
            ) : null}
          </div>
        )}
      </div>
    </article>
  )
}
