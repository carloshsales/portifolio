import { skillGroups } from '../data/skills'
import { EmptyState } from './EmptyState'
import styles from './SkillRail.module.css'

interface SkillRailProps {
  className?: string
}

/**
 * Nomes de hard skills a mostrar neste rail.
 *
 * É um subconjunto explícito do conteúdo real de `src/data/skills.ts`.
 * Os restantes dados permanecem no projecto e não são mostrados aqui.
 */
const HARD_SKILL_NAMES = [
  'TypeScript',
  'React',
  'HTML semântico',
  'TanStack Router',
  'Acessibilidade (WCAG 2.2 AA)',
  'Vitest',
  'Testing Library',
  'Playwright',
  'Git',
  'GitHub',
  'Husky',
  'Node.js',
  'Spec-Driven Design',
  'Orquestração de agentes',
  'Desenvolvimento Assistido por IA',
  'PostgreSQL',
] as const

const VISIBLE_ROWS = 8

function readHardSkills(): string[] {
  const names = new Set<string>()

  for (const group of skillGroups) {
    for (const skill of group.skills) {
      names.add(skill.name)
    }
  }

  return HARD_SKILL_NAMES.filter((name) => names.has(name))
}

export function SkillRail({ className }: SkillRailProps) {
  const skills = readHardSkills()
  const hasOverflow = skills.length > VISIBLE_ROWS * 2

  return (
    <aside
      className={className === undefined ? styles.rail : `${styles.rail} ${className}`}
      aria-label="Hard skills"
    >
      <p className={styles.title}>HARD SKILLS</p>
      <span className={styles.rule} aria-hidden="true" />

      {skills.length === 0 ? (
        <EmptyState />
      ) : (
        <div
          className={styles.viewport}
          data-overflow={hasOverflow ? 'true' : 'false'}
          tabIndex={hasOverflow ? 0 : undefined}
          aria-label={hasOverflow ? 'Lista de hard skills' : undefined}
        >
          <ul className={styles.list} role="list">
            {skills.map((name) => (
              <li key={name} className={styles.item}>
                {name}
              </li>
            ))}
          </ul>
        </div>
      )}
    </aside>
  )
}
