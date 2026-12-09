import { projects } from '../../data/projects'
import { EmptyState } from '../../components/EmptyState'
import { ProjectShowcase } from '../../components/ProjectShowcase'
import { Section } from '../../components/Section'
import styles from './Projects.module.css'

export function Projects() {
  return (
    <Section id="projetos" title="Projetos">
      {projects.length === 0 ? (
        <EmptyState />
      ) : (
        <ul className={styles.list} role="list">
          {projects.map((project, index) => (
            <li key={project.title} className={styles.item}>
              <ProjectShowcase project={project} index={index} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  )
}
