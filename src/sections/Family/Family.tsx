import type { ReactNode } from 'react'
import { EmptyState } from '../../components/EmptyState'
import { Section } from '../../components/Section'
import { family, familyMembers } from '../../data/family'
import type { FamilyMember } from '../../types'
import styles from './Family.module.css'

function renderDescription(member: FamilyMember): ReactNode {
  if (member.link === undefined) {
    return member.description
  }

  const start = member.description.indexOf(member.link.label)

  if (start === -1) {
    return member.description
  }

  const end = start + member.link.label.length

  return (
    <>
      {member.description.slice(0, start)}
      <a className={styles.link} href={member.link.url} target="_blank" rel="noreferrer noopener">
        {member.link.label}
      </a>
      {member.description.slice(end)}
    </>
  )
}

export function Family({
  width = 'narrow',
  minHeight = 'viewport',
  alignWithHeader = false,
}: {
  width?: 'narrow' | 'wide'
  minHeight?: 'viewport' | 'auto'
  alignWithHeader?: boolean
}) {
  return (
    <Section
      id="familia"
      title={family.title}
      subtitle={family.subtitle}
      width={width}
      minHeight={minHeight}
      alignWithHeader={alignWithHeader}
    >
      {familyMembers.length === 0 ? (
        <EmptyState />
      ) : (
        <>
          {family.description ? <p className={styles.description}>{family.description}</p> : null}

          <ul className={styles.list} role="list">
            {familyMembers.map((member) => (
              <li key={member.name} className={styles.card}>
                <figure className={styles.figure}>
                  <img
                    className={styles.photo}
                    src={member.imageUrl}
                    alt={`Foto de ${member.name}`}
                    loading="lazy"
                    decoding="async"
                  />
                </figure>

                <div className={styles.content}>
                  <p className={styles.relationship}>{member.relationship}</p>
                  <h3 className={styles.name}>{member.name}</h3>
                  {member.nickname ? <p className={styles.nickname}>“{member.nickname}”</p> : null}
                  <p className={styles.bio}>{renderDescription(member)}</p>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </Section>
  )
}
