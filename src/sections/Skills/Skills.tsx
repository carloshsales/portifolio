import { skillGroups } from '../../data/skills'
import { EmptyState } from '../../components/EmptyState'
import styles from './Skills.module.css'

export function Skills() {
  return (
    <div className={styles.skills}>
      {/*
       * O título da secção `#inicio` é o `h1` da identidade da landing, e
       * por isso este bloco é o `h2` e os grupos são `h3`. A ordem dos
       * títulos não salta um nível.
       */}
      <h2 className={styles.title}>Habilidades</h2>

      {skillGroups.length === 0 ? (
        <EmptyState />
      ) : (
        <div className={styles.groups}>
          {skillGroups.map((group) => (
            <div key={group.title} className={styles.group}>
              <h3 className={styles.groupTitle}>{group.title}</h3>
              <ul className={styles.skillList} role="list">
                {group.skills.map((skill) => (
                  <li key={skill.name} className={styles.skillItem}>
                    <details className={styles.details}>
                      <summary className={styles.summary}>
                        <span className={styles.skillName}>{skill.name}</span>
                        <span className={styles.indicator} aria-hidden="true" />
                      </summary>
                      <div className={styles.panel}>
                        <p className={styles.description}>{skill.description}</p>
                        <p className={styles.usage}>
                          {skill.application === 'applied' ? (
                            <span className={styles.usageLabel}>Aplicado nesse Portfólio</span>
                          ) : null}
                          {skill.usage}
                        </p>
                      </div>
                    </details>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
